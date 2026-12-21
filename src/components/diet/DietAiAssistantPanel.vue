<script setup lang="ts">
import { computed, ref } from 'vue';
import { useDietStore } from '../../stores/dietStore';
import { useAppStore } from '../../stores/appStore';
import { MEAL_LABELS, type FoodItem, type MealSlot } from '../../data/foods';
import { buildDeficitCoachAdvice, parseMealTextOffline } from '../../utils/dietAssistant';
import {
  analyzeMealWithGemini,
  getStoredGeminiKey,
  getStoredGeminiModel,
  setStoredGeminiKey,
  setStoredGeminiModel
} from '../../utils/geminiDietService';

interface StagedAiItem {
  name: string;
  amount: number;
  unit: 'g' | 'ml' | 'un';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  food?: FoodItem;
}

const diet = useDietStore();
const appStore = useAppStore();

const mealInput = ref('');
const targetMeal = ref<MealSlot>('almoco');
const coachExpanded = ref(true);
const geminiConfigOpen = ref(false);

const apiKeyDraft = ref(getStoredGeminiKey());
const savedApiKey = ref(getStoredGeminiKey());
const geminiModel = ref(getStoredGeminiModel());

const isAnalyzingGemini = ref(false);
const aiError = ref('');
const aiTip = ref('');
const unmatchedNotes = ref<string[]>([]);
const stagedItems = ref<StagedAiItem[]>([]);
const selectedImagePreview = ref('');
const selectedImageBase64 = ref('');
const selectedImageMime = ref('');
const photoInputRef = ref<HTMLInputElement | null>(null);

const hasGeminiKey = computed(() => savedApiKey.value.trim().length > 10);

const coachAdvice = computed(() =>
  buildDeficitCoachAdvice({
    tdee: diet.tdee,
    targetCals: diet.targetCals,
    customDeficit: diet.def,
    dayTotals: diet.dayTotals,
    protTarget: diet.protGrams,
    weeklyAccumulatedBalance: diet.weeklyOverview.accumulatedBalance,
    weeklyLoggedDays: diet.weeklyOverview.loggedDaysCount
  })
);

const stagedTotals = computed(() =>
  stagedItems.value.reduce(
    (acc, it) => ({
      kcal: acc.kcal + it.kcal,
      protein: Math.round((acc.protein + it.protein) * 10) / 10,
      carbs: Math.round((acc.carbs + it.carbs) * 10) / 10,
      fat: Math.round((acc.fat + it.fat) * 10) / 10
    }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  )
);

const projectedRemainingAfterStage = computed(
  () => diet.targetCals - (diet.dayTotals.kcal + stagedTotals.value.kcal)
);

const quickExamples = [
  { label: '☀️ Café rápido', text: 'no café 3 ovos, 2 fatias de pão, 1 banana' },
  { label: '🍛 Almoço padrão', text: 'no almoço 150g frango, 200g arroz, 100g feijão, 1 colher azeite' },
  { label: '⚡ Shake pós-treino', text: 'no lanche 1 scoop whey, 30g aveia, 1 banana, 200ml leite desnatado' }
];

const mealSlots: MealSlot[] = ['cafe', 'almoco', 'lanche', 'janta'];

function saveGeminiSettings() {
  setStoredGeminiKey(apiKeyDraft.value);
  setStoredGeminiModel(geminiModel.value);
  savedApiKey.value = getStoredGeminiKey();
  geminiConfigOpen.value = false;
  appStore.showToast(
    savedApiKey.value
      ? '✨ Chave do Gemini salva só neste navegador!'
      : 'Chave do Gemini removida'
  );
}

function runOfflineParse() {
  aiError.value = '';
  aiTip.value = '';
  const text = mealInput.value.trim();
  if (!text) {
    appStore.showToast('Digite o que você comeu primeiro');
    return;
  }

  const parsed = parseMealTextOffline(text, diet.allFoods);
  if (parsed.detectedMeal) targetMeal.value = parsed.detectedMeal;
  unmatchedNotes.value = parsed.unmatched;
  stagedItems.value = parsed.matched.map((m) => ({
    name: m.food.name,
    amount: m.amount,
    unit: m.unit,
    kcal: m.kcal,
    protein: m.protein,
    carbs: m.carbs,
    fat: m.fat,
    food: m.food
  }));

  if (!stagedItems.value.length && unmatchedNotes.value.length) {
    aiTip.value = hasGeminiKey.value
      ? 'Não encontrei na tabela local. Toque em "✨ Analisar c/ Gemini" para estimar automaticamente!'
      : 'Não encontrei exatamente na lista local. Use "Outro / Rótulo" abaixo ou conecte uma Gemini Key gratuita.';
  } else if (stagedItems.value.length) {
    aiTip.value = `Identifiquei ${stagedItems.value.length} alimento(s) offline! Confira abaixo e confirme o lançamento.`;
  }
}

async function runGeminiAnalysis() {
  aiError.value = '';
  if (!hasGeminiKey.value) {
    geminiConfigOpen.value = true;
    appStore.showToast('Cole sua Gemini API Key gratuita para usar análise por IA/foto');
    return;
  }
  const text = mealInput.value.trim();
  if (!text && !selectedImageBase64.value) {
    appStore.showToast('Escreva uma refeição/pergunta ou selecione uma foto do prato');
    return;
  }

  isAnalyzingGemini.value = true;
  try {
    const result = await analyzeMealWithGemini({
      apiKey: savedApiKey.value,
      model: geminiModel.value,
      textPrompt: text,
      imageBase64: selectedImageBase64.value || undefined,
      imageMimeType: selectedImageMime.value || undefined,
      context: {
        tdee: diet.tdee,
        targetCals: diet.targetCals,
        consumedKcal: diet.dayTotals.kcal,
        consumedProt: diet.dayTotals.protein,
        targetProt: diet.protGrams,
        weekBalance: diet.weeklyOverview.accumulatedBalance
      }
    });

    if (result.meal) targetMeal.value = result.meal;
    aiTip.value = result.coachTip;
    unmatchedNotes.value = [];
    stagedItems.value = result.items.map((it) => ({
      name: it.name,
      amount: it.amount,
      unit: it.unit,
      kcal: it.kcal,
      protein: it.protein,
      carbs: it.carbs,
      fat: it.fat
    }));
  } catch (err) {
    aiError.value = err instanceof Error ? err.message : 'Erro ao consultar Gemini.';
  } finally {
    isAnalyzingGemini.value = false;
  }
}

function onPhotoSelected(e: Event) {
  const input = e.target as HTMLInputElement;
  const file = input.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result || '');
    const commaIdx = dataUrl.indexOf(',');
    if (commaIdx === -1) return;
    selectedImagePreview.value = dataUrl;
    selectedImageMime.value = file.type || 'image/jpeg';
    selectedImageBase64.value = dataUrl.slice(commaIdx + 1);
  };
  reader.readAsDataURL(file);
  input.value = '';
}

function clearPhoto() {
  selectedImagePreview.value = '';
  selectedImageBase64.value = '';
  selectedImageMime.value = '';
}

function removeStagedItem(idx: number) {
  stagedItems.value.splice(idx, 1);
}

function confirmStagedItems() {
  if (!stagedItems.value.length) return;
  const count = stagedItems.value.length;
  stagedItems.value.forEach((item) => {
    if (item.food) {
      diet.addFoodFromDb(item.food, item.amount, targetMeal.value);
    } else {
      diet.addCustomQuickEntry({
        name: item.name,
        meal: targetMeal.value,
        kcal: item.kcal,
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
        baseAmount: item.amount,
        unit: item.unit,
        saveToCatalog: false
      });
    }
  });
  stagedItems.value = [];
  unmatchedNotes.value = [];
  mealInput.value = '';
  clearPhoto();
  appStore.showToast(`🤖 ${count} item(ns) lançados em ${MEAL_LABELS[targetMeal.value]}!`);
}
</script>

<template>
  <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4 space-y-3">
    <!-- Cabeçalho -->
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <span class="text-sm font-extrabold text-[var(--ink)]">🤖 Assistente IA &amp; Coach de Déficit</span>
        <span
          class="rounded-full border px-2 py-0.5 text-[10px] font-bold"
          :class="
            hasGeminiKey
              ? 'border-purple-400/40 bg-purple-500/15 text-purple-300'
              : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
          "
        >
          {{ hasGeminiKey ? '✨ Gemini + Offline' : '⚡ Offline Grátis' }}
        </span>
      </div>

      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-dim)] hover:text-[var(--ink)]"
          @click="coachExpanded = !coachExpanded"
        >
          {{ coachExpanded ? 'Ocultar Coach ▴' : 'Ver Coach ▾' }}
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--ink-faint)]"
          @click="geminiConfigOpen = !geminiConfigOpen"
        >
          ⚙️ Gemini Key
        </button>
      </div>
    </div>

    <!-- Configuração Opcional de Chave Gemini -->
    <div
      v-if="geminiConfigOpen"
      class="rounded-xl border border-purple-500/35 bg-purple-500/10 p-3 space-y-2 text-xs"
    >
      <div class="font-bold text-[var(--ink)]">✨ Conectar Google Gemini (Opcional)</div>
      <p class="text-[11px] leading-relaxed text-[var(--ink-dim)]">
        Com uma chave gratuita do <b>Google AI Studio</b>, você pode descrever qualquer prato fora da tabela (ex.: marmita, lanche, bolo) ou enviar foto do prato. A chave fica salva <b>somente no navegador deste aparelho</b> e nunca vai para o GitHub.
      </p>
      <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <input
          v-model="apiKeyDraft"
          type="password"
          autocomplete="off"
          placeholder="Cole sua Gemini API Key aqui (AIza...)"
          class="sm:col-span-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none"
        />
        <select
          v-model="geminiModel"
          class="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none"
        >
          <option value="gemini-2.5-flash">gemini-2.5-flash (Rápido)</option>
          <option value="gemini-2.5-pro">gemini-2.5-pro (Avançado)</option>
        </select>
      </div>
      <div class="flex flex-wrap justify-end gap-2">
        <button
          v-if="hasGeminiKey"
          type="button"
          class="cursor-pointer rounded-lg border border-red-500/35 px-2.5 py-1 text-[11px] font-bold text-red-400"
          @click="
            apiKeyDraft = '';
            saveGeminiSettings();
          "
        >
          Remover chave
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-lg bg-purple-500 px-3 py-1 text-[11px] font-extrabold text-white hover:bg-purple-400"
          @click="saveGeminiSettings"
        >
          Salvar no aparelho
        </button>
      </div>
    </div>

    <!-- Coach Automático de Déficit (100% Offline) -->
    <div
      v-if="coachExpanded"
      class="rounded-xl border p-3 text-xs leading-relaxed"
      :class="{
        'border-emerald-500/35 bg-emerald-500/10': coachAdvice.tone === 'deficit',
        'border-amber-500/35 bg-amber-500/10': coachAdvice.tone === 'warning',
        'border-red-500/35 bg-red-500/10': coachAdvice.tone === 'surplus',
        'border-[var(--line)] bg-[var(--card2)]': coachAdvice.tone === 'neutral'
      }"
    >
      <div class="font-extrabold text-[var(--ink)]">🎯 {{ coachAdvice.headline }}</div>
      <p class="mt-1 text-[11.5px] text-[var(--ink-dim)]">{{ coachAdvice.dailyAnalysis }}</p>
      <p class="mt-1 text-[11.5px] font-semibold text-[var(--ink)]">💡 {{ coachAdvice.mealSuggestion }}</p>
      <p class="mt-1 text-[11px] text-[var(--ink-faint)]">📅 {{ coachAdvice.weeklyAnalysis }}</p>
    </div>

    <!-- Input por Texto Livre + Foto Opcional -->
    <div class="space-y-2">
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="ex in quickExamples"
          :key="ex.label"
          type="button"
          class="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[10.5px] font-semibold text-[var(--ink-dim)] hover:text-[var(--ink)]"
          @click="mealInput = ex.text"
        >
          {{ ex.label }}
        </button>
      </div>

      <textarea
        v-model="mealInput"
        rows="2"
        placeholder="Digite o que comeu como no WhatsApp: ex. 'no almoço 150g frango, 200g arroz, 2 ovos e 1 banana'…"
        class="w-full rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--ink-faint)]"
      ></textarea>

      <!-- Preview da foto selecionada -->
      <div v-if="selectedImagePreview" class="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-2">
        <img :src="selectedImagePreview" alt="Foto do prato" class="h-12 w-12 rounded-lg object-cover" />
        <span class="flex-1 text-[11px] text-[var(--ink-dim)]">Foto pronta para enviar ao Gemini</span>
        <button
          type="button"
          class="cursor-pointer rounded-lg px-2 py-1 text-xs text-red-400 hover:bg-red-500/15"
          @click="clearPhoto"
        >
          ✕ Remover
        </button>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            class="cursor-pointer rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-extrabold text-emerald-950 hover:bg-emerald-400"
            @click="runOfflineParse"
          >
            ⚡ Interpretar Offline
          </button>
          <button
            type="button"
            :disabled="isAnalyzingGemini"
            class="cursor-pointer rounded-xl border border-purple-400/45 bg-purple-500/15 px-3 py-1.5 text-xs font-bold text-purple-300 hover:bg-purple-500/25 disabled:opacity-50"
            @click="runGeminiAnalysis"
          >
            {{ isAnalyzingGemini ? '⏳ Analisando…' : '✨ Analisar c/ Gemini' }}
          </button>
          <button
            v-if="hasGeminiKey"
            type="button"
            class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink)]"
            @click="photoInputRef?.click()"
          >
            📷 Foto
          </button>
          <input
            ref="photoInputRef"
            type="file"
            accept="image/*"
            capture="environment"
            class="hidden"
            @change="onPhotoSelected"
          />
        </div>
      </div>

      <div v-if="aiError" class="rounded-xl border border-red-500/40 bg-red-500/10 p-2.5 text-xs text-red-300">
        ⚠️ {{ aiError }}
      </div>
      <div v-if="aiTip" class="rounded-xl border border-blue-500/30 bg-blue-500/10 p-2.5 text-xs text-[var(--ink)]">
        💬 {{ aiTip }}
      </div>
      <div
        v-if="unmatchedNotes.length"
        class="rounded-xl border border-amber-500/35 bg-amber-500/10 p-2.5 text-[11px] text-amber-300"
      >
        Não reconhecidos no catálogo offline: <b>{{ unmatchedNotes.join(', ') }}</b>
      </div>
    </div>

    <!-- Prévia dos Itens Interpretados -->
    <div
      v-if="stagedItems.length"
      class="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 space-y-2.5"
    >
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold text-[var(--ink)]">
          📋 Prévia para lançar ({{ stagedTotals.kcal }} kcal · P {{ stagedTotals.protein }}g · C {{ stagedTotals.carbs }}g · G {{ stagedTotals.fat }}g)
        </span>
        <select
          v-model="targetMeal"
          class="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2 py-1 text-[11px] font-bold text-[var(--ink)] outline-none"
        >
          <option v-for="ms in mealSlots" :key="ms" :value="ms">{{ MEAL_LABELS[ms] }}</option>
        </select>
      </div>

      <div class="space-y-1">
        <div
          v-for="(item, idx) in stagedItems"
          :key="idx"
          class="flex items-center justify-between gap-2 rounded-lg bg-black/25 px-2.5 py-1.5 text-xs"
        >
          <div class="min-w-0">
            <span class="font-bold text-[var(--ink)]">{{ item.name }}</span>
            <span class="ml-1 text-[var(--ink-dim)]">({{ item.amount }}{{ item.unit }})</span>
            <div class="text-[10.5px] text-[var(--ink-faint)]">
              {{ item.kcal }} kcal · P {{ item.protein }}g · C {{ item.carbs }}g · G {{ item.fat }}g
            </div>
          </div>
          <button
            type="button"
            class="cursor-pointer rounded-md px-1.5 py-0.5 text-xs text-[var(--ink-faint)] hover:text-red-400"
            @click="removeStagedItem(idx)"
          >
            ✕
          </button>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
        <span class="text-[11px] text-[var(--ink-dim)]">
          <template v-if="projectedRemainingAfterStage >= 0">
            Após lançar: ainda restam <b>{{ projectedRemainingAfterStage }} kcal</b> na meta de corte
          </template>
          <template v-else>
            Após lançar: passa <b>{{ Math.abs(projectedRemainingAfterStage) }} kcal</b> da meta de corte
          </template>
        </span>
        <button
          type="button"
          class="cursor-pointer rounded-xl bg-emerald-500 px-3.5 py-1.5 text-xs font-extrabold text-emerald-950 hover:bg-emerald-400"
          @click="confirmStagedItems"
        >
          + Lançar {{ stagedItems.length }} item(ns)
        </button>
      </div>
    </div>
  </div>
</template>

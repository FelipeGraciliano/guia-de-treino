<script setup lang="ts">
import { computed, ref } from 'vue';
import { formatIsoDate, shiftIsoDate, useDietStore } from '../../stores/dietStore';
import { useAppStore } from '../../stores/appStore';
import {
  MEAL_LABELS,
  MEAL_SLOT_ORDER,
  type FoodCategory,
  type FoodItem,
  type MealSlot
} from '../../data/foods';
import DietAiAssistantPanel from './DietAiAssistantPanel.vue';

const emit = defineEmits<{
  (e: 'open-goals'): void;
}>();

const diet = useDietStore();
const appStore = useAppStore();

const todayIso = formatIsoDate(new Date());
const yesterdayIso = shiftIsoDate(todayIso, -1);

const selectedDateLabel = computed(() => {
  if (diet.selectedDate === todayIso) return 'Hoje';
  if (diet.selectedDate === yesterdayIso) return 'Ontem';
  const [y, m, d] = diet.selectedDate.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: '2-digit',
    month: '2-digit'
  });
});

// ---- Modo de adição de alimento ----
const addMode = ref<'search' | 'combos' | 'custom'>('search');
const selectedMeal = ref<MealSlot>('almoco');

// ---- Combos salvos ----
const savingMealSlot = ref<MealSlot | null>(null);
const comboTitleDraft = ref('');

// ---- Edição inline da quantidade de alimento ----
const editingEntryId = ref<string | null>(null);
const editingEntryAmount = ref<number>(100);

function startEditEntry(entryId: string, currentAmount: number) {
  editingEntryId.value = entryId;
  editingEntryAmount.value = currentAmount;
}

function confirmEditEntry(entryId: string) {
  const ok = diet.updateEntryAmount(entryId, editingEntryAmount.value);
  editingEntryId.value = null;
  if (ok) appStore.showToast('✏️ Quantidade e macros recalculados');
}

function openSaveCombo(ms: MealSlot) {
  savingMealSlot.value = ms;
  comboTitleDraft.value = MEAL_LABELS[ms].replace(/^[^\p{L}\p{N}]+/u, '').trim() + ' Padrão';
}

function confirmSaveCombo() {
  if (!savingMealSlot.value) return;
  const ok = diet.saveMealAsCombo(savingMealSlot.value, comboTitleDraft.value);
  if (!ok) {
    appStore.showToast('Digite um nome para salvar o combo');
    return;
  }
  appStore.showToast(`⭐ Combo "${comboTitleDraft.value.trim()}" salvo!`);
  savingMealSlot.value = null;
  comboTitleDraft.value = '';
}

function handleApplyCombo(comboId: string, comboName: string) {
  const count = diet.applyComboToMeal(comboId, selectedMeal.value);
  if (!count) return;
  appStore.showToast(`⚡ ${comboName} lançado em ${MEAL_LABELS[selectedMeal.value]}`);
}
const foodSearch = ref('');
const catFilter = ref<'all' | FoodCategory>('all');
const pickedFood = ref<FoodItem | null>(null);
const pickedAmount = ref<number>(100);

// ---- Alimento personalizado ----
const customName = ref('');
const customKcal = ref<number>(200);
const customProt = ref<number>(15);
const customCarb = ref<number>(20);
const customFat = ref<number>(6);
const customSave = ref<boolean>(true);

const filteredFoods = computed(() => {
  const q = foodSearch.value.trim().toLowerCase();
  return diet.allFoods.filter((f) => {
    if (catFilter.value !== 'all' && f.category !== catFilter.value) return false;
    if (!q) return true;
    return f.name.toLowerCase().includes(q) || (f.note || '').toLowerCase().includes(q);
  });
});

function pickFood(f: FoodItem) {
  pickedFood.value = f;
  pickedAmount.value = f.baseAmount;
}

const livePreview = computed(() => {
  const f = pickedFood.value;
  if (!f) return null;
  const amt = Math.max(0, Number(pickedAmount.value) || 0);
  const ratio = amt / (f.baseAmount || 1);
  return {
    kcal: Math.round(f.kcal * ratio),
    protein: Math.round(f.protein * ratio * 10) / 10,
    carbs: Math.round(f.carbs * ratio * 10) / 10,
    fat: Math.round(f.fat * ratio * 10) / 10
  };
});

function confirmAddPicked() {
  if (!pickedFood.value) return;
  const amt = Math.max(0.1, Number(pickedAmount.value) || pickedFood.value.baseAmount);
  diet.addFoodFromDb(pickedFood.value, amt, selectedMeal.value);
  appStore.showToast(`➕ ${pickedFood.value.name} adicionado`);
  pickedFood.value = null;
}

function confirmAddCustom() {
  const name = customName.value.trim();
  if (!name) {
    appStore.showToast('Digite o nome do alimento');
    return;
  }
  diet.addCustomQuickEntry({
    name,
    meal: selectedMeal.value,
    kcal: Math.max(0, Number(customKcal.value) || 0),
    protein: Math.max(0, Number(customProt.value) || 0),
    carbs: Math.max(0, Number(customCarb.value) || 0),
    fat: Math.max(0, Number(customFat.value) || 0),
    saveToCatalog: customSave.value,
    baseAmount: 1,
    unit: 'un'
  });
  appStore.showToast(`➕ ${name} registrado`);
  customName.value = '';
}

function handleCopyYesterday() {
  const count = diet.copyPreviousDay();
  if (!count) {
    appStore.showToast('Nenhum registro encontrado no dia anterior');
    return;
  }
  appStore.showToast(`📋 ${count} item(ns) copiados do dia anterior`);
}

function handleClearDay() {
  if (!diet.dayEntries.length) return;
  if (!confirm('Apagar todas as refeições registradas neste dia?')) return;
  diet.clearSelectedDay();
  appStore.showToast('🗑️ Dia limpo');
}

// ---- Status de calorias e macros do dia ----
const calProgressPct = computed(() => {
  if (!diet.targetCals) return 0;
  return Math.min(100, Math.round((diet.dayTotals.kcal / diet.targetCals) * 100));
});

const calStatus = computed(() => {
  const kcal = diet.dayTotals.kcal;
  const bal = diet.dayBalanceVsMaintenance;
  if (kcal === 0) {
    return {
      label: 'Sem registros ainda hoje',
      badge: 'Aguardando refeições',
      tone: 'neutral'
    };
  }
  if (bal <= -150) {
    return {
      label: `Déficit real hoje: ${bal} kcal 🔥`,
      badge: kcal <= diet.targetCals + 60 ? 'Na meta de corte' : 'Em déficit',
      tone: 'deficit'
    };
  }
  if (bal <= 100) {
    return {
      label: `Perto da manutenção (${bal > 0 ? '+' : ''}${bal} kcal) 🛡️`,
      badge: 'Mantendo peso',
      tone: 'maintenance'
    };
  }
  return {
    label: `Superávit hoje: +${bal} kcal ⚠️`,
    badge: 'Acima do GCD',
    tone: 'surplus'
  };
});

const macroBars = computed(() => [
  {
    key: 'prot',
    label: '🥩 Proteína',
    current: diet.dayTotals.protein,
    target: diet.protGrams,
    color: '#ef4444'
  },
  {
    key: 'carb',
    label: '🍚 Carboidrato',
    current: diet.dayTotals.carbs,
    target: diet.carbGrams,
    color: '#3b82f6'
  },
  {
    key: 'fat',
    label: '🥑 Gordura',
    current: diet.dayTotals.fat,
    target: diet.fatGrams,
    color: '#eab308'
  }
]);

// ---- Barra máxima para gráfico semanal ----
const maxWeekKcal = computed(() => {
  const vals = diet.weeklyOverview.days.map((d) => d.kcal);
  return Math.max(diet.tdee + 200, ...vals, 2500);
});

const mealSlots = MEAL_SLOT_ORDER;
const showAllMeals = ref(false);
const visibleMealSlots = computed(() =>
  showAllMeals.value
    ? mealSlots
    : mealSlots.filter((ms) => diet.entriesByMeal(ms).length > 0)
);
const categoryChips: Array<{ id: 'all' | FoodCategory; label: string }> = [
  { id: 'all', label: 'Todos' },
  { id: 'proteina', label: '🥩 Proteínas' },
  { id: 'carbo', label: '🍚 Carbos' },
  { id: 'fruta', label: '🍌 Frutas' },
  { id: 'laticinio', label: '🥛 Laticínios' },
  { id: 'gordura', label: '🥑 Gorduras' },
  { id: 'custom', label: '⭐ Meus' }
];
</script>

<template>
  <div class="space-y-4">
    <!-- Barra de Seleção de Data + Ações Rápidas -->
    <div class="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3">
      <div class="flex items-center gap-1.5">
        <button
          type="button"
          class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
          @click="diet.selectedDate = shiftIsoDate(diet.selectedDate, -1)"
        >
          ◀
        </button>
        <div class="flex items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-1.5">
          <span class="text-xs font-extrabold text-[var(--ink)]">{{ selectedDateLabel }}</span>
          <input
            v-model="diet.selectedDate"
            type="date"
            class="bg-transparent text-xs text-[var(--ink-dim)] outline-none"
          />
        </div>
        <button
          type="button"
          class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink-faint)]"
          @click="diet.selectedDate = shiftIsoDate(diet.selectedDate, 1)"
        >
          ▶
        </button>
        <button
          v-if="diet.selectedDate !== todayIso"
          type="button"
          class="cursor-pointer rounded-xl border border-blue-500/40 bg-blue-500/15 px-2.5 py-1.5 text-[11px] font-bold text-blue-400"
          @click="diet.selectedDate = todayIso"
        >
          Ir para Hoje
        </button>
      </div>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-1.5 text-[11.5px] font-semibold text-[var(--ink)] hover:border-[var(--ink-faint)]"
          @click="handleCopyYesterday"
        >
          📋 Copiar dia anterior
        </button>
        <button
          v-if="diet.dayEntries.length"
          type="button"
          class="cursor-pointer rounded-xl border border-red-500/30 bg-red-500/10 px-2.5 py-1.5 text-[11.5px] font-semibold text-red-400"
          @click="handleClearDay"
        >
          🗑️ Limpar dia
        </button>
      </div>
    </div>

    <!-- Card Resumo do Dia: Consumido vs Meta vs Déficit Real -->
    <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
      <div class="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span class="text-[10.5px] font-extrabold uppercase tracking-wider text-[var(--ink-faint)]">
            CONSUMO DE {{ selectedDateLabel.toUpperCase() }}
          </span>
          <div class="mt-0.5 flex items-baseline gap-2">
            <span class="font-['Bebas_Neue'] text-3xl tracking-wide text-[var(--ink)]">
              {{ diet.dayTotals.kcal }} kcal
            </span>
            <span class="text-xs text-[var(--ink-dim)]">
              / {{ diet.targetCals }} kcal meta (GCD: {{ diet.tdee }} kcal)
            </span>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            class="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[10.5px] font-bold text-[var(--ink-dim)] hover:text-[var(--ink)]"
            title="Reajustar meta de calorias, déficit e proteína"
            @click="emit('open-goals')"
          >
            ⚙️ Reajustar meta
          </button>
          <span
            class="rounded-full px-3 py-1 text-[11px] font-bold"
            :class="{
              'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30': calStatus.tone === 'deficit',
              'bg-amber-500/15 text-amber-300 border border-amber-500/30': calStatus.tone === 'maintenance',
              'bg-red-500/15 text-red-400 border border-red-500/30': calStatus.tone === 'surplus',
              'bg-[var(--card2)] text-[var(--ink-dim)] border border-[var(--line)]': calStatus.tone === 'neutral'
            }"
          >
            {{ calStatus.badge }}
          </span>
        </div>
      </div>

      <!-- Barra Calórica -->
      <div class="mt-3 h-3 w-full overflow-hidden rounded-full bg-black/30">
        <div
          class="h-full rounded-full transition-all duration-300"
          :style="{
            width: calProgressPct + '%',
            background:
              calStatus.tone === 'surplus'
                ? '#ef4444'
                : calStatus.tone === 'maintenance'
                  ? '#eab308'
                  : '#22c55e'
          }"
        ></div>
      </div>

      <div class="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span class="font-semibold text-[var(--ink)]">{{ calStatus.label }}</span>
        <span class="text-[var(--ink-dim)]">
          <template v-if="diet.dayRemainingToTarget >= 0">
            Restam <b>{{ diet.dayRemainingToTarget }} kcal</b> para sua meta de hoje
          </template>
          <template v-else>
            Passou <b>{{ Math.abs(diet.dayRemainingToTarget) }} kcal</b> da meta de corte
          </template>
        </span>
      </div>

      <!-- Macros do Dia -->
      <div class="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div
          v-for="mb in macroBars"
          :key="mb.key"
          class="rounded-xl border border-[var(--line)] bg-[var(--card2)] p-2.5"
        >
          <div class="flex items-center justify-between text-xs">
            <span class="font-semibold text-[var(--ink)]">{{ mb.label }}</span>
            <span class="font-bold text-[var(--ink)]">
              {{ mb.current }}g <span class="font-normal text-[var(--ink-faint)]">/ {{ mb.target }}g</span>
            </span>
          </div>
          <div class="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-black/25">
            <div
              class="h-full rounded-full transition-all duration-300"
              :style="{
                width: Math.min(100, Math.round((mb.current / Math.max(1, mb.target)) * 100)) + '%',
                background: mb.color
              }"
            ></div>
          </div>
          <div class="mt-1 text-[10.5px] text-[var(--ink-faint)]">
            <template v-if="mb.target - mb.current > 0">
              Faltam {{ Math.round((mb.target - mb.current) * 10) / 10 }}g
            </template>
            <template v-else>Meta batida ✓</template>
          </div>
        </div>
      </div>

      <!-- Controle rápido de Hidratação -->
      <div class="mt-3 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs">
            <span class="font-bold text-[var(--ink)]">💧 Água hoje:</span>
            <span class="ml-1 font-extrabold text-cyan-400">{{ (diet.dayWaterMl / 1000).toFixed(2) }}L</span>
            <span class="text-[11px] text-[var(--ink-faint)]"> / {{ diet.waterLiters }}L</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-cyan-500/35 bg-cyan-500/15 px-2.5 py-1 text-[10.5px] font-bold text-cyan-300 hover:bg-cyan-500/25"
              @click="diet.addWaterMl(250)"
            >
              +250ml
            </button>
            <button
              type="button"
              class="cursor-pointer rounded-lg border border-cyan-500/35 bg-cyan-500/15 px-2.5 py-1 text-[10.5px] font-bold text-cyan-300 hover:bg-cyan-500/25"
              @click="diet.addWaterMl(500)"
            >
              +500ml
            </button>
            <button
              v-if="diet.dayWaterMl > 0"
              type="button"
              class="cursor-pointer rounded-lg border border-[var(--line)] px-2 py-1 text-[10.5px] text-[var(--ink-faint)] hover:text-[var(--ink)]"
              @click="diet.addWaterMl(-250)"
            >
              -250
            </button>
          </div>
        </div>
        <div class="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-black/25">
          <div
            class="h-full rounded-full bg-cyan-400 transition-all duration-300"
            :style="{
              width: Math.min(100, Math.round((diet.dayWaterMl / Math.max(1, diet.waterTargetMl)) * 100)) + '%'
            }"
          ></div>
        </div>
      </div>
    </div>

    <!-- Calculadora Rápida: O que você comeu? -->
    <DietAiAssistantPanel />

    <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <h3 class="text-sm font-bold text-[var(--ink)]">➕ Lançar Alimento do Dia</h3>
        <div class="flex gap-1.5">
          <button
            type="button"
            class="cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold"
            :class="
              addMode === 'search'
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-400'
                : 'border-[var(--line)] bg-[var(--card2)] text-[var(--ink-dim)]'
            "
            @click="addMode = 'search'"
          >
            🥗 Buscar da Lista
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold"
            :class="
              addMode === 'combos'
                ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                : 'border-[var(--line)] bg-[var(--card2)] text-[var(--ink-dim)]'
            "
            @click="addMode = 'combos'"
          >
            ⚡ Combos{{ diet.combos.length ? ` (${diet.combos.length})` : '' }}
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-semibold"
            :class="
              addMode === 'custom'
                ? 'border-blue-500/50 bg-blue-500/15 text-blue-400'
                : 'border-[var(--line)] bg-[var(--card2)] text-[var(--ink-dim)]'
            "
            @click="addMode = 'custom'"
          >
            ✏️ Outro / Rótulo
          </button>
        </div>
      </div>

      <!-- Escolha da refeição -->
      <div class="mt-3 flex flex-wrap gap-1.5">
        <button
          v-for="ms in mealSlots"
          :key="ms"
          type="button"
          class="cursor-pointer rounded-full border px-3 py-1 text-xs font-semibold transition"
          :class="
            selectedMeal === ms
              ? 'border-[var(--ink)] bg-[var(--card2)] text-[var(--ink)]'
              : 'border-[var(--line)] bg-transparent text-[var(--ink-dim)]'
          "
          @click="selectedMeal = ms"
        >
          {{ MEAL_LABELS[ms] }}
        </button>
      </div>

      <!-- MODO BUSCA -->
      <div v-if="addMode === 'search'" class="mt-3 space-y-2.5">
        <input
          v-model="foodSearch"
          type="search"
          placeholder="🔎 Buscar (ex.: frango, arroz, ovo, whey, batata, pão, azeite…)"
          class="w-full rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--ink-faint)]"
        />

        <div class="flex flex-wrap gap-1.5">
          <button
            v-for="c in categoryChips"
            :key="c.id"
            type="button"
            class="cursor-pointer rounded-full border px-2.5 py-1 text-[11px] font-semibold"
            :class="
              catFilter === c.id
                ? 'border-[var(--ink)] bg-[var(--card2)] text-[var(--ink)]'
                : 'border-[var(--line)] text-[var(--ink-faint)]'
            "
            @click="catFilter = c.id"
          >
            {{ c.label }}
          </button>
        </div>

        <!-- Preview de quantidade ao selecionar alimento -->
        <div
          v-if="pickedFood && livePreview"
          class="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3"
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="text-xs font-bold text-[var(--ink)]">{{ pickedFood.name }}</div>
              <div class="text-[11px] text-[var(--ink-dim)]">
                Base {{ pickedFood.baseAmount }}{{ pickedFood.unit }} = {{ pickedFood.kcal }} kcal
                <span v-if="pickedFood.note">· {{ pickedFood.note }}</span>
              </div>
            </div>
            <button
              type="button"
              class="cursor-pointer text-xs text-[var(--ink-faint)] hover:text-[var(--ink)]"
              @click="pickedFood = null"
            >
              ✕ Trocar
            </button>
          </div>

          <div class="mt-2.5 flex flex-wrap items-center gap-2">
            <label class="text-xs font-semibold text-[var(--ink)]">Quantidade ({{ pickedFood.unit }}):</label>
            <input
              v-model.number="pickedAmount"
              type="number"
              step="any"
              min="0"
              class="w-24 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-sm font-bold text-[var(--ink)] outline-none"
            />
            <div class="flex flex-wrap gap-1.5 text-[11px] font-semibold text-[var(--ink)]">
              <span class="rounded-md bg-black/25 px-2 py-1">{{ livePreview.kcal }} kcal</span>
              <span class="rounded-md bg-black/25 px-2 py-1 text-red-400">P: {{ livePreview.protein }}g</span>
              <span class="rounded-md bg-black/25 px-2 py-1 text-blue-400">C: {{ livePreview.carbs }}g</span>
              <span class="rounded-md bg-black/25 px-2 py-1 text-amber-300">G: {{ livePreview.fat }}g</span>
            </div>
            <button
              type="button"
              class="ml-auto cursor-pointer rounded-xl bg-emerald-500 px-4 py-1.5 text-xs font-extrabold text-emerald-950 hover:bg-emerald-400"
              @click="confirmAddPicked"
            >
              + Adicionar
            </button>
          </div>
        </div>

        <!-- Lista de alimentos -->
        <div class="grid max-h-56 grid-cols-1 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-2">
          <button
            v-for="f in filteredFoods"
            :key="f.id"
            type="button"
            class="flex cursor-pointer items-center justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-left transition hover:border-[var(--ink-faint)]"
            :class="{ 'border-emerald-500/60': pickedFood?.id === f.id }"
            @click="pickFood(f)"
          >
            <div class="min-w-0">
              <div class="truncate text-xs font-semibold text-[var(--ink)]">{{ f.name }}</div>
              <div class="text-[10.5px] text-[var(--ink-faint)]">
                {{ f.baseAmount }}{{ f.unit }} · P {{ f.protein }}g · C {{ f.carbs }}g · G {{ f.fat }}g
              </div>
            </div>
            <span class="shrink-0 text-xs font-bold text-emerald-400">{{ f.kcal }} kcal</span>
          </button>
        </div>
      </div>

      <!-- MODO COMBOS SALVOS -->
      <div v-else-if="addMode === 'combos'" class="mt-3 space-y-2.5">
        <div
          v-if="!diet.combos.length"
          class="rounded-xl border border-dashed border-[var(--line)] bg-[var(--card2)] p-4 text-center text-xs text-[var(--ink-dim)]"
        >
          Você ainda não salvou nenhum combo pronto. Adicione os alimentos de uma refeição abaixo (ex.: seu café da manhã) e toque em <b>⭐ Salvar combo</b> no cartão da refeição!
        </div>

        <div v-else class="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div
            v-for="cb in diet.combos"
            :key="cb.id"
            class="flex flex-col justify-between gap-2 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3"
          >
            <div>
              <div class="flex items-start justify-between gap-2">
                <div class="text-xs font-extrabold text-[var(--ink)]">⚡ {{ cb.name }}</div>
                <button
                  type="button"
                  class="cursor-pointer rounded-md px-1.5 py-0.5 text-[11px] text-[var(--ink-faint)] hover:bg-red-500/15 hover:text-red-400"
                  title="Excluir combo"
                  @click="diet.removeCombo(cb.id)"
                >
                  ✕
                </button>
              </div>
              <div class="mt-1 text-[11px] font-semibold text-emerald-400">
                {{ cb.totalKcal }} kcal · P {{ cb.totalProtein }}g · C {{ cb.totalCarbs }}g · G {{ cb.totalFat }}g
              </div>
              <div class="mt-1 line-clamp-2 text-[10.5px] text-[var(--ink-faint)]">
                {{ cb.items.map((it) => `${it.name} (${it.amount}${it.unit})`).join(', ') }}
              </div>
            </div>
            <button
              type="button"
              class="w-full cursor-pointer rounded-xl bg-amber-400/90 px-3 py-1.5 text-xs font-extrabold text-amber-950 transition hover:bg-amber-300"
              @click="handleApplyCombo(cb.id, cb.name)"
            >
              + Lançar em {{ MEAL_LABELS[selectedMeal] }}
            </button>
          </div>
        </div>
      </div>

      <!-- MODO PERSONALIZADO / RÓTULO -->
      <div v-else class="mt-3 space-y-2.5">
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div class="sm:col-span-2">
            <label class="mb-1 block text-[11px] font-semibold text-[var(--ink-dim)]">
              Nome do alimento / refeição
            </label>
            <input
              v-model="customName"
              type="text"
              placeholder="Ex.: Marmita almoço, Hambúrguer caseiro, Barra proteica…"
              class="w-full rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-xs text-[var(--ink)] outline-none"
            />
          </div>
          <div>
            <label class="mb-1 block text-[11px] font-semibold text-[var(--ink-dim)]">Calorias (kcal)</label>
            <input
              v-model.number="customKcal"
              type="number"
              class="w-full rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-xs font-bold text-[var(--ink)] outline-none"
            />
          </div>
          <div class="grid grid-cols-3 gap-1.5">
            <div>
              <label class="mb-1 block text-[10.5px] font-semibold text-red-400">Prot (g)</label>
              <input
                v-model.number="customProt"
                type="number"
                step="0.5"
                class="w-full rounded-xl border border-[var(--line)] bg-[var(--card2)] px-2 py-2 text-xs text-[var(--ink)] outline-none"
              />
            </div>
            <div>
              <label class="mb-1 block text-[10.5px] font-semibold text-blue-400">Carb (g)</label>
              <input
                v-model.number="customCarb"
                type="number"
                step="0.5"
                class="w-full rounded-xl border border-[var(--line)] bg-[var(--card2)] px-2 py-2 text-xs text-[var(--ink)] outline-none"
              />
            </div>
            <div>
              <label class="mb-1 block text-[10.5px] font-semibold text-amber-300">Gord (g)</label>
              <input
                v-model.number="customFat"
                type="number"
                step="0.5"
                class="w-full rounded-xl border border-[var(--line)] bg-[var(--card2)] px-2 py-2 text-xs text-[var(--ink)] outline-none"
              />
            </div>
          </div>
        </div>

        <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
          <label class="flex cursor-pointer items-center gap-2 text-xs text-[var(--ink-dim)]">
            <input v-model="customSave" type="checkbox" class="accent-emerald-500" />
            Salvar na minha lista (⭐ Meus) para usar depois
          </label>
          <button
            type="button"
            class="cursor-pointer rounded-xl bg-blue-500 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-blue-400"
            @click="confirmAddCustom"
          >
            + Lançar no dia
          </button>
        </div>
      </div>
    </div>

    <!-- Refeições Registradas do Dia (dinâmicas conforme você come) -->
    <div class="space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold text-[var(--ink)]">
          🍽️ Refeições de Hoje ({{ visibleMealSlots.length }} ativa{{ visibleMealSlots.length === 1 ? '' : 's' }})
        </span>
        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[11px] font-bold text-[var(--ink-dim)] hover:text-[var(--ink)]"
          @click="showAllMeals = !showAllMeals"
        >
          {{ showAllMeals ? 'Mostrar só as de hoje' : `Mostrar todas (${mealSlots.length})` }}
        </button>
      </div>

      <div
        v-if="!visibleMealSlots.length"
        class="rounded-2xl border border-dashed border-[var(--line)] bg-[var(--card)] p-4 text-center text-xs text-[var(--ink-dim)]"
      >
        Nenhuma refeição registrada hoje ainda. Pese os alimentos no <b>Coach IA</b> (ele já calcula e lança sozinho!) ou adicione acima no horário que preferir (Café, Almoço, Pré/Pós-Treino, Lanche ou Janta).
      </div>

      <div v-else class="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div
          v-for="ms in visibleMealSlots"
          :key="'meal-' + ms"
          class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3.5"
        >
        <div class="flex items-center justify-between gap-2 border-b border-[var(--line)] pb-2">
          <span class="text-xs font-bold text-[var(--ink)]">{{ MEAL_LABELS[ms] }}</span>
          <div class="flex items-center gap-2">
            <button
              v-if="diet.entriesByMeal(ms).length"
              type="button"
              class="cursor-pointer rounded-lg border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10.5px] font-bold text-amber-300 hover:bg-amber-500/20"
              title="Salvar esta refeição como combo reutilizável"
              @click="openSaveCombo(ms)"
            >
              ⭐ Salvar combo
            </button>
            <span class="text-xs font-extrabold text-[var(--ink-dim)]">{{ diet.mealKcal(ms) }} kcal</span>
          </div>
        </div>

        <div
          v-if="savingMealSlot === ms"
          class="mt-2 flex flex-wrap items-center gap-1.5 rounded-xl border border-amber-500/40 bg-amber-500/10 p-2"
        >
          <input
            v-model="comboTitleDraft"
            type="text"
            placeholder="Nome do combo (ex.: Café Padrão)"
            class="min-w-0 flex-1 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--ink)] outline-none"
            @keyup.enter="confirmSaveCombo"
          />
          <button
            type="button"
            class="cursor-pointer rounded-lg bg-amber-400 px-2.5 py-1 text-[11px] font-extrabold text-amber-950"
            @click="confirmSaveCombo"
          >
            Salvar
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg px-2 py-1 text-[11px] text-[var(--ink-dim)]"
            @click="savingMealSlot = null"
          >
            ✕
          </button>
        </div>

        <div v-if="!diet.entriesByMeal(ms).length" class="py-3 text-center text-[11.5px] text-[var(--ink-faint)]">
          Nenhum item registrado nesta refeição
        </div>

        <div v-else class="mt-2 space-y-1.5">
          <div
            v-for="entry in diet.entriesByMeal(ms)"
            :key="entry.id"
            class="flex items-center justify-between gap-2 rounded-xl bg-[var(--card2)] px-2.5 py-1.5 text-xs"
          >
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-1.5 font-semibold text-[var(--ink)]">
                <span class="truncate">{{ entry.name }}</span>
                <template v-if="editingEntryId === entry.id">
                  <input
                    v-model.number="editingEntryAmount"
                    type="number"
                    step="any"
                    min="0.1"
                    class="w-16 rounded-md border border-blue-400 bg-[var(--bg)] px-1.5 py-0.5 text-center text-[11px] font-extrabold text-[var(--ink)] outline-none"
                    @keyup.enter="confirmEditEntry(entry.id)"
                  />
                  <span class="text-[10.5px] text-[var(--ink-dim)]">{{ entry.unit }}</span>
                  <button
                    type="button"
                    class="cursor-pointer rounded bg-emerald-500 px-1.5 py-0.5 text-[10px] font-extrabold text-emerald-950"
                    @click="confirmEditEntry(entry.id)"
                  >
                    ✓
                  </button>
                </template>
                <button
                  v-else
                  type="button"
                  class="cursor-pointer rounded-md border border-[var(--line)] bg-[var(--card)] px-1.5 py-0.5 text-[10.5px] font-semibold text-[var(--ink-dim)] hover:border-blue-400 hover:text-[var(--ink)]"
                  title="Toque para ajustar o peso/quantidade"
                  @click="startEditEntry(entry.id, entry.amount)"
                >
                  {{ entry.amount }}{{ entry.unit }} ✏️
                </button>
              </div>
              <div class="text-[10.5px] text-[var(--ink-faint)]">
                {{ entry.kcal }} kcal · P {{ entry.protein }}g · C {{ entry.carbs }}g · G {{ entry.fat }}g
              </div>
            </div>
            <button
              type="button"
              class="shrink-0 cursor-pointer rounded-lg px-2 py-1 text-xs text-[var(--ink-faint)] hover:bg-red-500/15 hover:text-red-400"
              title="Remover item"
              @click="diet.removeEntry(entry.id)"
            >
              ✕
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>

    <!-- Painel Andamento da Semana (Déficit dos Últimos 7 Dias) -->
    <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-4">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span class="text-[10.5px] font-extrabold uppercase tracking-wider text-[var(--ink-faint)]">
            BALANÇO DOS ÚLTIMOS 7 DIAS
          </span>
          <h3 class="text-base font-extrabold text-[var(--ink)]">
            📅 Andamento do Déficit na Semana
          </h3>
        </div>
        <span class="rounded-full border border-[var(--line)] bg-[var(--card2)] px-3 py-1 text-[11px] font-semibold text-[var(--ink-dim)]">
          {{ diet.weeklyOverview.loggedDaysCount }}/7 dias preenchidos
        </span>
      </div>

      <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div class="rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3">
          <span class="text-[10px] font-bold uppercase text-[var(--ink-faint)]">Saldo Acumulado (Semana)</span>
          <div
            class="mt-0.5 font-['Bebas_Neue'] text-2xl"
            :class="diet.weeklyOverview.accumulatedBalance <= 0 ? 'text-emerald-400' : 'text-red-400'"
          >
            {{ diet.weeklyOverview.accumulatedBalance > 0 ? '+' : ''
            }}{{ diet.weeklyOverview.accumulatedBalance }} kcal
          </div>
          <span class="text-[11px] text-[var(--ink-dim)]">
            Meta semanal: {{ diet.weeklyOverview.expectedWeeklyDeficit }} kcal
          </span>
        </div>

        <div class="rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3">
          <span class="text-[10px] font-bold uppercase text-[var(--ink-faint)]">Média nos Dias Registrados</span>
          <div class="mt-0.5 font-['Bebas_Neue'] text-2xl text-[var(--ink)]">
            {{ diet.weeklyOverview.avgKcal }} kcal/dia
          </div>
          <span class="text-[11px] text-[var(--ink-dim)]">
            Média Proteína: <b>{{ diet.weeklyOverview.avgProtein }}g/dia</b>
          </span>
        </div>

        <div class="rounded-xl border border-[var(--line)] bg-[var(--card2)] p-3">
          <span class="text-[10px] font-bold uppercase text-[var(--ink-faint)]">Equivalente Teórico</span>
          <div class="mt-0.5 font-['Bebas_Neue'] text-2xl text-blue-400">
            {{ Number(diet.weeklyOverview.estimatedFatKg) >= 0 ? '-' : '+'
            }}{{ Math.abs(Number(diet.weeklyOverview.estimatedFatKg)).toFixed(2) }} kg
          </div>
          <span class="text-[11px] text-[var(--ink-dim)]">Estimativa energética (~7.700 kcal/kg)</span>
        </div>
      </div>

      <!-- Gráfico de Barras 7 dias (clique no dia para abrir!) -->
      <div class="mt-4 grid grid-cols-7 gap-2">
        <button
          v-for="wd in diet.weeklyOverview.days"
          :key="wd.date"
          type="button"
          class="flex cursor-pointer flex-col items-center rounded-xl border p-2 transition"
          :class="
            wd.date === diet.selectedDate
              ? 'border-[var(--ink)] bg-[var(--card2)]'
              : 'border-transparent bg-[var(--card2)]/60 hover:border-[var(--line)]'
          "
          @click="diet.selectedDate = wd.date"
        >
          <span class="text-[10px] font-bold text-[var(--ink-dim)]">
            {{ wd.hasLogs ? wd.kcal : '—' }}
          </span>
          <div class="my-1.5 flex h-24 w-full items-end justify-center overflow-hidden rounded-lg bg-black/25 p-1">
            <div
              class="w-full rounded-md transition-all duration-300"
              :style="{
                height: wd.hasLogs ? Math.max(8, Math.round((wd.kcal / maxWeekKcal) * 100)) + '%' : '4%',
                background:
                  wd.status === 'deficit'
                    ? '#22c55e'
                    : wd.status === 'maintenance'
                      ? '#eab308'
                      : wd.status === 'surplus'
                        ? '#ef4444'
                        : 'rgba(255,255,255,0.12)'
              }"
            ></div>
          </div>
          <span class="text-[10.5px] font-bold uppercase text-[var(--ink)]">{{ wd.shortLabel }}</span>
          <span
            v-if="wd.hasLogs"
            class="text-[9.5px] font-semibold"
            :class="wd.balanceVsTdee <= 0 ? 'text-emerald-400' : 'text-red-400'"
          >
            {{ wd.balanceVsTdee > 0 ? '+' : '' }}{{ wd.balanceVsTdee }}
          </span>
        </button>
      </div>

      <div
        v-if="diet.weeklyOverview.loggedDaysCount > 0"
        class="mt-3 rounded-xl border border-blue-500/25 bg-blue-500/10 p-3 text-xs leading-relaxed text-[var(--ink-dim)]"
      >
        <template v-if="diet.weeklyOverview.accumulatedBalance <= -500">
          🔥 <b>Excelente constância!</b> Você está com um déficit acumulado de
          <b>{{ diet.weeklyOverview.accumulatedBalance }} kcal</b> nos últimos 7 dias — mesmo se algum dia ficou um pouco acima, a semana inteira continua queimando gordura rumo aos {{ diet.targetW }} kg.
        </template>
        <template v-else-if="diet.weeklyOverview.accumulatedBalance <= 300">
          🛡️ <b>Semana em equilíbrio:</b> O saldo semanal está próximo da manutenção ({{
            diet.weeklyOverview.accumulatedBalance
          }}
          kcal). Ajuste pequenas porções (como azeite/arroz ou um cardio extra) para retomar o déficit de -{{ diet.def }} kcal/dia.
        </template>
        <template v-else>
          ⚠️ <b>Atenção no saldo semanal:</b> A soma dos últimos 7 dias está em +{{
            diet.weeklyOverview.accumulatedBalance
          }}
          kcal acima do seu GCD. Sem desespero e sem jejum punitivo — apenas volte às metas de proteína e calorias hoje.
        </template>
      </div>
    </div>
  </div>
</template>

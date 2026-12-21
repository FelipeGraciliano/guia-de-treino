<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import { useAppStore } from '../stores/appStore';
import { useDietStore } from '../stores/dietStore';
import {
  askCoachWithGemini,
  buildLiveWorkoutStats,
  buildOfflineCoachReply,
  getStoredGeminiKey,
  getStoredGeminiModel,
  setStoredGeminiKey,
  setStoredGeminiModel,
  type CoachChatMessage,
  type CoachDietSnapshot
} from '../utils/geminiCoachService';

const CHAT_STORAGE_KEY = 'coach_chat_history_felipe';

const appStore = useAppStore();
const diet = useDietStore();

function loadChatHistory(): CoachChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* ignore */
  }
  return [
    {
      id: 'welcome-coach',
      role: 'assistant',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      mode: 'offline',
      text:
        'E aí, Felipe! Eu já estou lendo em tempo real o seu **plano de treino ativo, cargas/PRs, TMB, GCD e déficit da dieta**.\n\nVocê pode me perguntar qualquer coisa (ex.: onde subir carga, troca de aparelho, execução, ou como fechar suas calorias e proteínas hoje). Para respostas livres completas ou analisar fotos de pratos e máquinas, conecte sua chave gratuita em **⚙️ Gemini Key**.'
    }
  ];
}

const messages = ref<CoachChatMessage[]>(loadChatHistory());
const draftText = ref('');
const isSending = ref(false);
const errorMsg = ref('');
const chatScrollRef = ref<HTMLElement | null>(null);

const configOpen = ref(false);
const apiKeyDraft = ref(getStoredGeminiKey());
const savedApiKey = ref(getStoredGeminiKey());
const geminiModel = ref(getStoredGeminiModel());

const photoInputRef = ref<HTMLInputElement | null>(null);
const photoPreview = ref('');
const photoBase64 = ref('');
const photoMime = ref('');

const hasGeminiKey = computed(() => savedApiKey.value.trim().length > 10);

watch(
  messages,
  (val) => {
    try {
      localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(val.slice(-30)));
    } catch {
      /* ignore */
    }
  },
  { deep: true }
);

const workoutSnapshot = computed(() => ({
  currentPlan: appStore.currentPlan,
  currentDay: appStore.currentDay,
  progress: appStore.progress
}));

const liveWorkout = computed(() => buildLiveWorkoutStats(workoutSnapshot.value));

const dietSnapshot = computed<CoachDietSnapshot>(() => ({
  weight: diet.w,
  targetWeight: diet.targetW,
  height: diet.h,
  bmr: diet.bmr,
  tdee: diet.tdee,
  targetCals: diet.targetCals,
  mode: diet.state.mode,
  customDeficit: diet.def,
  protTarget: diet.protGrams,
  carbTarget: diet.carbGrams,
  fatTarget: diet.fatGrams,
  dayTotals: diet.dayTotals,
  dayEntriesSummary: diet.dayEntries.map(
    (e) => `${e.name} (${e.amount}${e.unit} = ${e.kcal}kcal, P${e.protein}g)`
  ),
  weeklyAccumulatedBalance: diet.weeklyOverview.accumulatedBalance,
  weeklyLoggedDays: diet.weeklyOverview.loggedDaysCount,
  weeklyAvgKcal: diet.weeklyOverview.avgKcal,
  weeklyAvgProtein: diet.weeklyOverview.avgProtein
}));

const quickPrompts = [
  '🏋️ Analise meu treino de hoje e onde posso progredir carga',
  '🔥 Como está meu déficit de hoje e da semana?',
  '🍽️ Monte minha próxima refeição para bater proteína sem passar da meta',
  '🔁 Se algum aparelho de hoje estiver ocupado, o que usar no lugar?'
];

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderFormattedText(raw: string): string {
  return escapeHtml(raw)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
}

async function scrollToBottom() {
  await nextTick();
  if (chatScrollRef.value) {
    chatScrollRef.value.scrollTop = chatScrollRef.value.scrollHeight;
  }
}

function saveGeminiSettings() {
  setStoredGeminiKey(apiKeyDraft.value);
  setStoredGeminiModel(geminiModel.value);
  savedApiKey.value = getStoredGeminiKey();
  configOpen.value = false;
  appStore.showToast(
    savedApiKey.value
      ? '✨ Gemini conectado para Treino + Dieta!'
      : 'Chave do Gemini removida'
  );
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
    photoPreview.value = dataUrl;
    photoMime.value = file.type || 'image/jpeg';
    photoBase64.value = dataUrl.slice(commaIdx + 1);
  };
  reader.readAsDataURL(file);
  input.value = '';
}

function clearPhoto() {
  photoPreview.value = '';
  photoBase64.value = '';
  photoMime.value = '';
}

function clearChat() {
  messages.value = [
    {
      id: `reset-${Date.now()}`,
      role: 'assistant',
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      mode: hasGeminiKey.value ? 'gemini' : 'offline',
      text: 'Conversa limpa! Manda sua próxima dúvida de treino, carga, execução ou dieta.'
    }
  ];
}

async function sendMessage(overrideText?: string) {
  errorMsg.value = '';
  const text = (overrideText ?? draftText.value).trim();
  if (!text && !photoBase64.value) return;

  const userMsg: CoachChatMessage = {
    id: `u-${Date.now()}`,
    role: 'user',
    text: text || '📷 Imagem enviada para análise',
    timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
    hasImage: Boolean(photoBase64.value)
  };

  const historySnapshot = messages.value.slice(-10);
  messages.value.push(userMsg);
  if (!overrideText) draftText.value = '';
  const attachedBase64 = photoBase64.value;
  const attachedMime = photoMime.value;
  clearPhoto();
  await scrollToBottom();

  if (!hasGeminiKey.value) {
    const reply = buildOfflineCoachReply(userMsg.text, workoutSnapshot.value, dietSnapshot.value);
    messages.value.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: reply,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      mode: 'offline'
    });
    await scrollToBottom();
    return;
  }

  isSending.value = true;
  try {
    const reply = await askCoachWithGemini({
      apiKey: savedApiKey.value,
      model: geminiModel.value,
      history: historySnapshot,
      userText: userMsg.text,
      imageBase64: attachedBase64 || undefined,
      imageMimeType: attachedMime || undefined,
      workout: workoutSnapshot.value,
      diet: dietSnapshot.value
    });

    messages.value.push({
      id: `a-${Date.now()}`,
      role: 'assistant',
      text: reply,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      mode: 'gemini'
    });
    await scrollToBottom();
  } catch (err) {
    errorMsg.value = err instanceof Error ? err.message : 'Erro ao conversar com o Gemini.';
  } finally {
    isSending.value = false;
  }
}
</script>

<template>
  <main class="mx-auto max-w-[920px] space-y-3.5 px-4 pt-4">
    <!-- Status Ao Vivo lido pelo Coach -->
    <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
      <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3">
        <div class="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ink-faint)]">
          🏋️ CONTEXTO DO TREINO LIDO AGORA
        </div>
        <div class="mt-0.5 truncate text-sm font-extrabold text-[var(--ink)]">
          {{ liveWorkout.planLabel }} · {{ liveWorkout.dayLabel }}
        </div>
        <div class="mt-0.5 truncate text-[11.5px] text-[var(--ink-dim)]">
          {{ liveWorkout.dayTitle }} ({{ liveWorkout.doneSets }}/{{ liveWorkout.totalSets }} séries hoje)
        </div>
      </div>

      <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3">
        <div class="text-[10px] font-extrabold uppercase tracking-wider text-[var(--ink-faint)]">
          🥗 CONTEXTO DA DIETA LIDO AGORA
        </div>
        <div class="mt-0.5 text-sm font-extrabold text-[var(--ink)]">
          {{ diet.dayTotals.kcal }} / {{ diet.targetCals }} kcal · Prot {{ diet.dayTotals.protein }}/{{ diet.protGrams }}g
        </div>
        <div class="mt-0.5 text-[11.5px] text-[var(--ink-dim)]">
          Saldo 7 dias:
          <b :class="diet.weeklyOverview.accumulatedBalance <= 0 ? 'text-emerald-400' : 'text-red-400'">
            {{ diet.weeklyOverview.accumulatedBalance > 0 ? '+' : '' }}{{ diet.weeklyOverview.accumulatedBalance }} kcal
          </b>
          · Peso: {{ diet.w }} kg
        </div>
      </div>
    </div>

    <!-- Card Principal do Chat -->
    <div class="rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3.5 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-2.5">
        <div class="flex items-center gap-2">
          <span class="text-sm font-extrabold text-[var(--ink)]">✨ Coach Geral (Treino + Dieta)</span>
          <span
            class="rounded-full border px-2 py-0.5 text-[10px] font-bold"
            :class="
              hasGeminiKey
                ? 'border-purple-400/40 bg-purple-500/15 text-purple-300'
                : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
            "
          >
            {{ hasGeminiKey ? '✨ Gemini Conectado' : '⚡ Modo Offline' }}
          </span>
        </div>

        <div class="flex items-center gap-1.5">
          <button
            type="button"
            class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink)] hover:border-[var(--ink-faint)]"
            @click="configOpen = !configOpen"
          >
            ⚙️ Gemini Key
          </button>
          <button
            type="button"
            class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-dim)] hover:text-red-400"
            @click="clearChat"
          >
            🗑️ Limpar
          </button>
        </div>
      </div>

      <!-- Configuração da API Key do Gemini (compartilhada com Dieta) -->
      <div
        v-if="configOpen"
        class="rounded-xl border border-purple-500/35 bg-purple-500/10 p-3 space-y-2 text-xs"
      >
        <div class="font-bold text-[var(--ink)]">🔑 Conectar sua conta Google Gemini (Grátis)</div>
        <p class="text-[11px] leading-relaxed text-[var(--ink-dim)]">
          Gere sua chave gratuita em
          <a
            href="https://aistudio.google.com/apikey"
            target="_blank"
            rel="noopener"
            class="font-bold text-purple-300 underline"
          >
            Google AI Studio (aistudio.google.com/apikey)
          </a>
          e cole abaixo. A mesma chave funciona aqui e na calculadora da Dieta — salva <b>só no seu navegador</b>.
        </p>
        <div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <input
            v-model="apiKeyDraft"
            type="password"
            autocomplete="off"
            placeholder="Cole sua Gemini API Key (AIza...)"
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

      <!-- Perguntas rápidas -->
      <div class="flex flex-wrap gap-1.5">
        <button
          v-for="qp in quickPrompts"
          :key="qp"
          type="button"
          class="cursor-pointer rounded-full border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[11px] font-semibold text-[var(--ink-dim)] hover:border-[var(--ink-faint)] hover:text-[var(--ink)]"
          @click="sendMessage(qp)"
        >
          {{ qp }}
        </button>
      </div>

      <!-- Feed de mensagens -->
      <div
        ref="chatScrollRef"
        class="max-h-[420px] space-y-2.5 overflow-y-auto rounded-xl border border-[var(--line)] bg-black/20 p-3"
      >
        <div
          v-for="msg in messages"
          :key="msg.id"
          class="flex"
          :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
        >
          <div
            class="max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed"
            :class="
              msg.role === 'user'
                ? 'bg-blue-600/85 text-white'
                : 'border border-[var(--line)] bg-[var(--card2)] text-[var(--ink)]'
            "
          >
            <div class="mb-1 flex items-center justify-between gap-3 text-[10px] opacity-75">
              <b>{{ msg.role === 'user' ? 'Você' : msg.mode === 'gemini' ? '✨ Coach Gemini' : '⚡ Coach Offline' }}</b>
              <span>{{ msg.timestamp }}</span>
            </div>
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div v-html="renderFormattedText(msg.text)"></div>
          </div>
        </div>

        <div v-if="isSending" class="flex justify-start">
          <div class="rounded-2xl border border-[var(--line)] bg-[var(--card2)] px-3.5 py-2 text-xs text-[var(--ink-dim)]">
            ✨ Pensando com base no seu treino e dieta…
          </div>
        </div>
      </div>

      <div v-if="errorMsg" class="rounded-xl border border-red-500/40 bg-red-500/10 p-2.5 text-xs text-red-300">
        ⚠️ {{ errorMsg }}
      </div>

      <!-- Preview da foto selecionada -->
      <div
        v-if="photoPreview"
        class="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-2"
      >
        <img :src="photoPreview" alt="Imagem para o Coach" class="h-12 w-12 rounded-lg object-cover" />
        <span class="flex-1 text-[11px] text-[var(--ink-dim)]">Imagem pronta para o Gemini analisar</span>
        <button
          type="button"
          class="cursor-pointer rounded-lg px-2 py-1 text-xs text-red-400 hover:bg-red-500/15"
          @click="clearPhoto"
        >
          ✕ Remover
        </button>
      </div>

      <!-- Campo de envio -->
      <div class="flex flex-wrap items-end gap-2">
        <textarea
          v-model="draftText"
          rows="2"
          placeholder="Pergunte qualquer coisa sobre seu treino, cargas, substituições, execução ou dieta…"
          class="min-w-0 flex-1 rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-xs text-[var(--ink)] outline-none focus:border-[var(--ink-faint)]"
          @keydown.enter.exact.prevent="sendMessage()"
        ></textarea>

        <div class="flex items-center gap-1.5">
          <button
            v-if="hasGeminiKey"
            type="button"
            class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2.5 text-xs font-semibold text-[var(--ink)]"
            title="Enviar foto de prato ou aparelho"
            @click="photoInputRef?.click()"
          >
            📷
          </button>
          <input
            ref="photoInputRef"
            type="file"
            accept="image/*"
            capture="environment"
            class="hidden"
            @change="onPhotoSelected"
          />
          <button
            type="button"
            :disabled="isSending"
            class="cursor-pointer rounded-xl bg-purple-500 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-purple-400 disabled:opacity-50"
            @click="sendMessage()"
          >
            {{ isSending ? '⏳' : 'Enviar ➤' }}
          </button>
        </div>
      </div>
    </div>
  </main>
</template>

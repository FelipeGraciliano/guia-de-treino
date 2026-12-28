<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue';
import { useAppStore } from '../stores/appStore';
import { useCoachStore } from '../stores/coachStore';

const props = withDefaults(
  defineProps<{
    compact?: boolean;
    showExpandLink?: boolean;
  }>(),
  {
    compact: false,
    showExpandLink: false
  }
);

const emit = defineEmits<{
  (e: 'close'): void;
  (e: 'expand'): void;
}>();

const appStore = useAppStore();
const coach = useCoachStore();
const coachAvatarSrc = `${import.meta.env.BASE_URL}assets/coach-avatar.jpg`;

const chatScrollRef = ref<HTMLElement | null>(null);
const textareaRef = ref<HTMLTextAreaElement | null>(null);
const photoInputRef = ref<HTMLInputElement | null>(null);
const isScrolledUp = ref(false);
let settleTimer: ReturnType<typeof setTimeout> | null = null;
let userScrolledManually = false;

const configOpen = ref(false);
const apiKeyDraft = ref(coach.savedApiKey);
const modelDraft = ref(coach.geminiModel);

const photoPreview = ref('');
const photoBase64 = ref('');
const photoMime = ref('');

const quickPrompts = [
  '⚖️ Pesei minha refeição: calcule os macros e lance no diário',
  '🏋️ Analise meu treino de hoje e onde posso progredir carga',
  '🔥 Como está meu déficit de hoje e da semana?',
  '🍽️ Quanto falta de proteína e o que comer agora?',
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

function onChatScroll() {
  const el = chatScrollRef.value;
  if (!el) return;
  const distFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
  isScrolledUp.value = distFromBottom > 72;
  if (distFromBottom > 72) userScrolledManually = true;
  else userScrolledManually = false;
}

async function scrollToBottom(smooth = true) {
  await nextTick();
  const el = chatScrollRef.value;
  if (!el) return;
  if (smooth) {
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  } else {
    el.scrollTop = el.scrollHeight;
  }
  isScrolledUp.value = false;
}

onMounted(() => {
  userScrolledManually = false;
  scrollToBottom(false);
  // Garante ajuste final após transição da gaveta flutuante no celular
  requestAnimationFrame(() => scrollToBottom(false));
  settleTimer = setTimeout(() => {
    if (!userScrolledManually) scrollToBottom(false);
  }, 300);
});

onUnmounted(() => {
  if (settleTimer) clearTimeout(settleTimer);
});

watch(
  () => [
    coach.messages.length,
    coach.isSending,
    coach.messages.filter((m) => m.status === 'failed').length
  ],
  () => {
    userScrolledManually = false;
    scrollToBottom(true);
  }
);

watch(
  () => coach.savedApiKey,
  (val) => {
    apiKeyDraft.value = val;
  }
);

function openConfigPanel() {
  coach.refreshGeminiConfigFromStorage();
  apiKeyDraft.value = coach.savedApiKey;
  modelDraft.value = coach.geminiModel;
  configOpen.value = !configOpen.value;
}

function handleSaveConfig() {
  coach.saveGeminiConfig(apiKeyDraft.value, modelDraft.value);
  configOpen.value = false;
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

async function handleSend(overrideText?: string) {
  const imgB64 = overrideText ? undefined : photoBase64.value || undefined;
  const imgMime = overrideText ? undefined : photoMime.value || undefined;
  if (!overrideText) clearPhoto();
  await coach.sendMessage({
    text: overrideText,
    imageBase64: imgB64,
    imageMimeType: imgMime
  });
}

function handleEditFailed(msgId: string) {
  coach.loadMessageIntoDraft(msgId);
  nextTick(() => textareaRef.value?.focus());
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    appStore.showToast('📋 Copiado!');
  } catch {
    appStore.showToast('Não foi possível copiar automaticamente');
  }
}
</script>

<template>
  <div class="flex h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3.5 space-y-2.5">
    <!-- Cabeçalho -->
    <div class="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--line)] pb-2">
      <div class="flex items-center gap-2">
        <img
          :src="coachAvatarSrc"
          alt="Avatar do Coach"
          class="h-7 w-7 rounded-full object-cover object-top ring-1 ring-purple-400/60"
        />
        <span class="text-sm font-extrabold text-[var(--ink)]">Coach IA</span>
        <span
          class="rounded-full border px-2 py-0.5 text-[10px] font-bold"
          :class="
            coach.hasGeminiKey
              ? 'border-purple-400/40 bg-purple-500/15 text-purple-300'
              : 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400'
          "
        >
          {{ coach.hasGeminiKey ? '✨ Gemini Conectado' : '⚡ Modo Offline' }}
        </span>
      </div>

      <div class="flex items-center gap-1">
        <button
          type="button"
          class="cursor-pointer rounded-lg border px-2 py-1 text-[10px] font-bold transition"
          :class="
            coach.autoApplyMeals
              ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300'
              : 'border-[var(--line)] bg-[var(--card2)] text-[var(--ink-dim)]'
          "
          title="Quando ativo, alimentos pesados no chat já entram direto no Diário"
          @click="coach.setAutoApplyMeals(!coach.autoApplyMeals)"
        >
          {{ coach.autoApplyMeals ? '⚡ Auto Diário' : '✋ Manual' }}
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2 py-1 text-[10.5px] font-semibold text-[var(--ink)] hover:border-[var(--ink-faint)]"
          @click="openConfigPanel"
        >
          ⚙️ Key
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2 py-1 text-[10.5px] font-semibold text-[var(--ink-dim)] hover:text-red-400"
          title="Limpar histórico do chat"
          @click="coach.clearChat()"
        >
          🗑️
        </button>
        <button
          v-if="props.showExpandLink"
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2 py-1 text-[10.5px] font-semibold text-[var(--ink-dim)] hover:text-[var(--ink)]"
          title="Abrir aba completa do Coach"
          @click="emit('expand')"
        >
          ⤢
        </button>
        <button
          v-if="props.compact"
          type="button"
          class="cursor-pointer rounded-lg border border-[var(--line)] bg-[var(--card2)] px-2 py-1 text-[10.5px] font-bold text-[var(--ink-dim)] hover:text-[var(--ink)]"
          title="Minimizar balão"
          @click="emit('close')"
        >
          ✕
        </button>
      </div>
    </div>

    <!-- Config da API Key do Gemini -->
    <div
      v-if="configOpen"
      class="rounded-xl border border-purple-500/35 bg-purple-500/10 p-2.5 space-y-2 text-xs"
    >
      <div class="font-bold text-[var(--ink)]">🔑 Conectar Google Gemini (Grátis)</div>
      <p class="text-[11px] leading-relaxed text-[var(--ink-dim)]">
        Gere sua chave em
        <a
          href="https://aistudio.google.com/apikey"
          target="_blank"
          rel="noopener"
          class="font-bold text-purple-300 underline"
        >
          aistudio.google.com/apikey
        </a>
        e cole aqui (salva só no seu aparelho, compartilhada com a Dieta).
      </p>
      <div class="grid grid-cols-1 gap-1.5 sm:grid-cols-3">
        <input
          v-model="apiKeyDraft"
          type="password"
          autocomplete="off"
          placeholder="Cole sua Gemini API Key..."
          class="sm:col-span-2 rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2.5 py-1.5 text-xs text-[var(--ink)] outline-none"
        />
        <select
          v-model="modelDraft"
          class="rounded-lg border border-[var(--line)] bg-[var(--bg)] px-2 py-1.5 text-xs text-[var(--ink)] outline-none"
        >
          <option value="auto">Automático (melhor da conta)</option>
          <option value="gemini-3.5-flash-lite">gemini-3.5-flash-lite (Recomendado)</option>
          <option value="gemini-2.5-flash">gemini-2.5-flash</option>
          <option value="gemini-2.0-flash">gemini-2.0-flash</option>
        </select>
      </div>
      <div class="flex justify-end gap-2">
        <button
          v-if="coach.hasGeminiKey"
          type="button"
          class="cursor-pointer rounded-lg border border-red-500/35 px-2.5 py-1 text-[11px] font-bold text-red-400"
          @click="
            apiKeyDraft = '';
            handleSaveConfig();
          "
        >
          Remover
        </button>
        <button
          type="button"
          class="cursor-pointer rounded-lg bg-purple-500 px-3 py-1 text-[11px] font-extrabold text-white hover:bg-purple-400"
          @click="handleSaveConfig"
        >
          Salvar
        </button>
      </div>
    </div>

    <!-- Atalhos rápidos -->
    <div class="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
      <button
        v-for="qp in quickPrompts"
        :key="qp"
        type="button"
        class="shrink-0 cursor-pointer rounded-full border border-[var(--line)] bg-[var(--card2)] px-2.5 py-1 text-[10.5px] font-semibold text-[var(--ink-dim)] transition hover:border-[var(--ink-faint)] hover:text-[var(--ink)] active:scale-95"
        @click="handleSend(qp)"
      >
        {{ qp }}
      </button>
    </div>

    <!-- Feed de mensagens com animações -->
    <div class="relative flex-1 min-h-0">
      <div
        ref="chatScrollRef"
        class="h-full space-y-2.5 overflow-y-auto rounded-xl border border-[var(--line)] bg-black/20 p-3"
        :class="props.compact ? 'max-h-[300px] min-h-[190px]' : 'max-h-[430px] min-h-[260px]'"
        @scroll.passive="onChatScroll"
      >
      <TransitionGroup name="coach-msg" tag="div" class="space-y-2.5">
        <div
          v-for="msg in coach.messages"
          :key="msg.id"
          class="flex flex-col"
          :class="msg.role === 'user' ? 'items-end' : 'items-start'"
        >
          <div
            class="max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed transition-all"
            :class="
              msg.role === 'user'
                ? msg.status === 'failed'
                  ? 'border border-red-400/70 bg-red-950/65 text-red-50'
                  : 'bg-blue-600/90 text-white shadow-sm'
                : 'border border-[var(--line)] bg-[var(--card2)] text-[var(--ink)]'
            "
          >
            <div class="mb-1 flex items-center justify-between gap-3 text-[10px] opacity-80">
              <span class="inline-flex items-center gap-1.5 font-bold">
                <img
                  v-if="msg.role === 'assistant'"
                  :src="coachAvatarSrc"
                  alt=""
                  class="h-4 w-4 rounded-full object-cover object-top ring-1 ring-purple-400/50"
                />
                {{ msg.role === 'user' ? 'Você' : msg.mode === 'gemini' ? 'Coach Gemini' : 'Coach Offline' }}
              </span>
              <span>{{ msg.timestamp }}</span>
            </div>
            <!-- eslint-disable-next-line vue/no-v-html -->
            <div v-html="renderFormattedText(msg.text)"></div>

            <!-- Botões de Ação 1-toque do Coach IA -->
            <div v-if="msg.actions?.length" class="mt-2.5 flex flex-col gap-1.5 border-t border-[var(--line)] pt-2">
              <div
                v-for="(act, aIdx) in msg.actions"
                :key="aIdx"
                class="flex items-center gap-1.5"
              >
                <button
                  type="button"
                  :disabled="msg.appliedActionIndices?.includes(aIdx)"
                  class="flex flex-1 cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-left text-[11px] font-extrabold transition disabled:cursor-default"
                  :class="
                    msg.appliedActionIndices?.includes(aIdx)
                      ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'bg-emerald-500 text-emerald-950 hover:bg-emerald-400 active:scale-[0.98]'
                  "
                  @click="coach.executeCoachAction(msg.id, aIdx)"
                >
                  <span>{{ act.label }}</span>
                  <span>{{ msg.appliedActionIndices?.includes(aIdx) ? '✓ No Diário' : 'Aplicar →' }}</span>
                </button>
                <button
                  v-if="msg.appliedActionIndices?.includes(aIdx) && coach.canUndoAction(msg.id, aIdx)"
                  type="button"
                  class="shrink-0 cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card)] px-2.5 py-1.5 text-[10.5px] font-bold text-[var(--ink-dim)] hover:text-amber-300"
                  title="Desfazer lançamento automático no Diário"
                  @click="coach.undoCoachAction(msg.id, aIdx)"
                >
                  ↩️ Desfazer
                </button>
              </div>
            </div>

            <!-- Erro + Reenviar/Editar na mensagem com falha -->
            <div
              v-if="msg.status === 'failed'"
              class="mt-2 rounded-lg border border-red-400/40 bg-black/30 p-2 text-[11px] text-red-200"
            >
              <div>⚠️ {{ msg.errorDetail || 'Não foi possível enviar.' }}</div>
              <div class="mt-1.5 flex flex-wrap gap-1.5">
                <button
                  type="button"
                  :disabled="coach.isSending"
                  class="cursor-pointer rounded-md bg-emerald-500 px-2.5 py-1 text-[10.5px] font-extrabold text-emerald-950 hover:bg-emerald-400 disabled:opacity-50"
                  @click="coach.retryMessage(msg.id)"
                >
                  🔄 Reenviar agora
                </button>
                <button
                  type="button"
                  class="cursor-pointer rounded-md border border-white/20 bg-white/10 px-2 py-1 text-[10.5px] font-bold text-white hover:bg-white/20"
                  @click="handleEditFailed(msg.id)"
                >
                  ✏️ Editar
                </button>
                <button
                  type="button"
                  class="cursor-pointer rounded-md px-2 py-1 text-[10.5px] text-red-300 hover:bg-red-500/20"
                  @click="coach.removeMessage(msg.id)"
                >
                  Apagar
                </button>
              </div>
            </div>
          </div>

          <!-- Ações rápidas discretas em qualquer mensagem enviada -->
          <div
            v-if="msg.id !== 'welcome-coach' && msg.status !== 'failed'"
            class="mt-1 flex items-center gap-1.5 px-1 text-[10px] text-[var(--ink-faint)]"
          >
            <button
              type="button"
              class="cursor-pointer rounded px-1.5 py-0.5 transition hover:bg-[var(--card2)] hover:text-[var(--ink)]"
              @click="copyText(msg.text)"
            >
              📋 Copiar
            </button>
            <button
              v-if="msg.role === 'user'"
              type="button"
              :disabled="coach.isSending"
              class="cursor-pointer rounded px-1.5 py-0.5 transition hover:bg-[var(--card2)] hover:text-[var(--ink)] disabled:opacity-40"
              title="Reenviar esta pergunta novamente"
              @click="coach.retryMessage(msg.id)"
            >
              🔄 Reenviar
            </button>
          </div>
        </div>
      </TransitionGroup>

      <!-- Bolha animada de digitando -->
      <div v-if="coach.isSending" class="flex justify-start">
        <div class="flex items-center gap-2 rounded-2xl border border-[var(--line)] bg-[var(--card2)] px-3.5 py-2.5 text-xs text-[var(--ink-dim)]">
          <img
            :src="coachAvatarSrc"
            alt=""
            class="h-5 w-5 rounded-full object-cover object-top ring-1 ring-purple-400/60"
          />
          <span>Analisando</span>
          <span class="coach-typing-dots" aria-hidden="true">
            <i></i><i></i><i></i>
          </span>
        </div>
      </div>
      </div>

      <!-- Botão rápido para ir direto às últimas mensagens -->
      <button
        v-if="isScrolledUp"
        type="button"
        class="absolute bottom-2.5 right-3 z-10 cursor-pointer rounded-full border border-purple-400/60 bg-purple-600/95 px-3 py-1 text-[10.5px] font-extrabold text-white shadow-lg backdrop-blur-md transition hover:bg-purple-500 active:scale-95"
        @click="scrollToBottom(true)"
      >
        ↓ Últimas
      </button>
    </div>

    <!-- Preview da foto -->
    <div
      v-if="photoPreview"
      class="flex items-center gap-2.5 rounded-xl border border-[var(--line)] bg-[var(--card2)] p-2"
    >
      <img :src="photoPreview" alt="Imagem anexada" class="h-10 w-10 rounded-lg object-cover" />
      <span class="flex-1 text-[11px] text-[var(--ink-dim)]">Foto anexada para o Gemini</span>
      <button
        type="button"
        class="cursor-pointer rounded-lg px-2 py-1 text-xs text-red-400 hover:bg-red-500/15"
        @click="clearPhoto"
      >
        ✕
      </button>
    </div>

    <!-- Campo de envio -->
    <div class="flex items-end gap-1.5">
      <textarea
        ref="textareaRef"
        v-model="coach.draftText"
        rows="2"
        placeholder="Pergunte sobre treino, carga, substituição ou dieta…"
        class="min-w-0 flex-1 resize-none rounded-xl border border-[var(--line)] bg-[var(--card2)] px-3 py-2 text-xs text-[var(--ink)] outline-none transition focus:border-purple-400/60"
        @keydown.enter.exact.prevent="handleSend()"
      ></textarea>

      <div class="flex shrink-0 items-center gap-1.5">
        <button
          v-if="coach.hasGeminiKey"
          type="button"
          class="cursor-pointer rounded-xl border border-[var(--line)] bg-[var(--card2)] px-2.5 py-2.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--ink-faint)] active:scale-95"
          title="Enviar foto do prato ou aparelho"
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
          :disabled="coach.isSending"
          class="cursor-pointer rounded-xl bg-purple-500 px-3.5 py-2.5 text-xs font-extrabold text-white shadow-md transition hover:bg-purple-400 active:scale-95 disabled:opacity-50"
          @click="handleSend()"
        >
          {{ coach.isSending ? '⏳' : 'Enviar ➤' }}
        </button>
      </div>
    </div>
  </div>
</template>

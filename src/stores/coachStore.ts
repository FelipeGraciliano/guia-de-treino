import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import { useAppStore } from './appStore';
import { useDietStore } from './dietStore';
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

function nowTimeStr(): string {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function defaultWelcomeMessage(): CoachChatMessage {
  return {
    id: 'welcome-coach',
    role: 'assistant',
    timestamp: nowTimeStr(),
    mode: 'offline',
    status: 'sent',
    text:
      'E aí, Felipe! Eu já estou lendo em tempo real o seu **plano de treino ativo, cargas/PRs, TMB, GCD e déficit da dieta**.\n\nVocê pode me perguntar qualquer coisa (onde subir carga, troca de aparelho, execução, ou como fechar calorias e proteínas hoje).'
  };
}

function loadChatHistory(): CoachChatMessage[] {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch {
    /* ignore */
  }
  return [defaultWelcomeMessage()];
}

export const useCoachStore = defineStore('coach', () => {
  const appStore = useAppStore();
  const diet = useDietStore();

  const messages = ref<CoachChatMessage[]>(loadChatHistory());
  const draftText = ref('');
  const isSending = ref(false);
  const drawerOpen = ref(false);

  const savedApiKey = ref(getStoredGeminiKey());
  const geminiModel = ref(getStoredGeminiModel());

  // Guarda anexos em memória por id de mensagem para permitir Reenviar sem re-selecionar foto
  const pendingImages = new Map<string, { base64: string; mime: string }>();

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
    weeklyAvgProtein: diet.weeklyOverview.avgProtein,
    recentWeights: diet.weightTrend.entries,
    weightDeltaKg: diet.weightTrend.deltaKg
  }));

  function refreshGeminiConfigFromStorage() {
    savedApiKey.value = getStoredGeminiKey();
    geminiModel.value = getStoredGeminiModel();
  }

  function saveGeminiConfig(key: string, model: string) {
    setStoredGeminiKey(key);
    setStoredGeminiModel(model);
    refreshGeminiConfigFromStorage();
    appStore.showToast(
      hasGeminiKey.value
        ? '✨ Gemini conectado para Treino + Dieta!'
        : 'Chave do Gemini removida'
    );
  }

  async function processUserMessage(userMsg: CoachChatMessage) {
    const historySnapshot = messages.value
      .filter((m) => m.id !== userMsg.id && m.status !== 'failed')
      .slice(-10);

    if (!hasGeminiKey.value) {
      const reply = buildOfflineCoachReply(
        userMsg.text,
        workoutSnapshot.value,
        dietSnapshot.value,
        diet.allFoods
      );
      userMsg.status = 'sent';
      userMsg.errorDetail = undefined;
      messages.value.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: reply.text,
        actions: reply.actions.length ? reply.actions : undefined,
        appliedActionIndices: [],
        timestamp: nowTimeStr(),
        mode: 'offline',
        status: 'sent'
      });
      return;
    }

    const attachment = pendingImages.get(userMsg.id);
    isSending.value = true;
    try {
      const reply = await askCoachWithGemini({
        apiKey: savedApiKey.value,
        history: historySnapshot,
        userText: userMsg.text,
        imageBase64: attachment?.base64,
        imageMimeType: attachment?.mime,
        workout: workoutSnapshot.value,
        diet: dietSnapshot.value
      });

      userMsg.status = 'sent';
      userMsg.errorDetail = undefined;
      pendingImages.delete(userMsg.id);
      refreshGeminiConfigFromStorage();

      messages.value.push({
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: reply.text,
        actions: reply.actions.length ? reply.actions : undefined,
        appliedActionIndices: [],
        timestamp: nowTimeStr(),
        mode: 'gemini',
        status: 'sent'
      });
    } catch (err) {
      userMsg.status = 'failed';
      userMsg.errorDetail =
        err instanceof Error ? err.message : 'Falha ao enviar para o Gemini.';
    } finally {
      isSending.value = false;
    }
  }

  async function sendMessage(params: {
    text?: string;
    imageBase64?: string;
    imageMimeType?: string;
  }) {
    if (isSending.value) return;
    const text = (params.text ?? draftText.value).trim();
    if (!text && !params.imageBase64) return;

    const msgId = `u-${Date.now()}`;
    if (params.imageBase64 && params.imageMimeType) {
      pendingImages.set(msgId, {
        base64: params.imageBase64,
        mime: params.imageMimeType
      });
    }

    const userMsg: CoachChatMessage = {
      id: msgId,
      role: 'user',
      text: text || '📷 Imagem enviada para análise',
      timestamp: nowTimeStr(),
      hasImage: Boolean(params.imageBase64),
      status: 'sent'
    };

    messages.value.push(userMsg);
    if (params.text === undefined) draftText.value = '';
    await processUserMessage(userMsg);
  }

  async function retryMessage(msgId: string) {
    if (isSending.value) return;
    const target = messages.value.find((m) => m.id === msgId && m.role === 'user');
    if (!target) return;
    target.errorDetail = undefined;
    await processUserMessage(target);
  }

  function loadMessageIntoDraft(msgId: string) {
    const idx = messages.value.findIndex((m) => m.id === msgId && m.role === 'user');
    if (idx === -1) return;
    draftText.value = messages.value[idx].text;
    if (messages.value[idx].status === 'failed') {
      messages.value.splice(idx, 1);
    }
  }

  function removeMessage(msgId: string) {
    pendingImages.delete(msgId);
    messages.value = messages.value.filter((m) => m.id !== msgId);
  }

  function clearChat() {
    pendingImages.clear();
    messages.value = [
      {
        id: `reset-${Date.now()}`,
        role: 'assistant',
        timestamp: nowTimeStr(),
        mode: hasGeminiKey.value ? 'gemini' : 'offline',
        status: 'sent',
        text: 'Conversa limpa! Manda sua próxima dúvida de treino, carga, execução ou dieta.'
      }
    ];
  }

  function executeCoachAction(msgId: string, actionIndex: number) {
    const msg = messages.value.find((m) => m.id === msgId);
    const action = msg?.actions?.[actionIndex];
    if (!msg || !action) return;
    if (!msg.appliedActionIndices) msg.appliedActionIndices = [];
    if (msg.appliedActionIndices.includes(actionIndex)) return;

    if (action.type === 'log-meal') {
      action.items.forEach((item) => {
        diet.addCustomQuickEntry({
          name: item.name,
          meal: action.meal,
          kcal: item.kcal,
          protein: item.protein,
          carbs: item.carbs,
          fat: item.fat,
          baseAmount: item.amount,
          unit: item.unit,
          saveToCatalog: false
        });
      });
      appStore.showToast(`🍽️ ${action.items.length} item(ns) lançados no Diário!`);
    } else if (action.type === 'swap-exercise') {
      appStore.selectVariant(
        action.planKey,
        action.dayKey,
        action.gi,
        action.ei,
        action.variantIdx
      );
      appStore.showToast(`🔁 Substituído para ${action.variantName}!`);
    } else if (action.type === 'update-diet-goals') {
      diet.state.useManualTargets = true;
      diet.state.manualCalories = action.calories;
      diet.state.manualProtein = action.protein;
      appStore.showToast(`🎯 Meta atualizada: ${action.calories} kcal · ${action.protein}g P`);
    }

    msg.appliedActionIndices.push(actionIndex);
  }

  return {
    messages,
    draftText,
    isSending,
    drawerOpen,
    savedApiKey,
    geminiModel,
    hasGeminiKey,
    liveWorkout,
    refreshGeminiConfigFromStorage,
    saveGeminiConfig,
    sendMessage,
    retryMessage,
    loadMessageIntoDraft,
    removeMessage,
    clearChat,
    executeCoachAction
  };
});

import { computed, ref } from 'vue';
import { defineStore } from 'pinia';
import type { DayKey, MindMap, WeekSlotKey, WorkoutProgress } from '../types/workout';
import { PLANS } from '../data/plans';
import { findMindMap } from '../data/mindMaps';
import {
  exId,
  findPreviousExerciseSession,
  logId,
  setsCountFromScheme,
  todayStr
} from '../utils/exerciseHelpers';
import { useDietStore } from './dietStore';

const STORAGE_KEY = 'workout-progress';
const STORAGE_VERSION = 2;

export type AppModalType =
  | 'progress'
  | 'summary'
  | 'compare'
  | 'experiment'
  | 'tech-glossary'
  | 'tech-detail'
  | 'workout-finish'
  | 'weekly-checkin'
  | null;

function defaultWeekdayMap(): Partial<Record<DayKey, WeekSlotKey>> {
  return { seg: 'seg', ter: 'ter', qua: 'qua', qui: 'qui', sex: 'sex' };
}

function defaultProgress(): WorkoutProgress {
  return {
    version: STORAGE_VERSION,
    checks: {},
    selectedVariant: {},
    experiment: {},
    logs: {},
    history: {},
    lastPlan: null,
    lastDay: null,
    flexibleDayMode: false,
    weekdayMap: defaultWeekdayMap()
  };
}

function normalizeProgress(parsed: unknown): WorkoutProgress | null {
  if (!parsed || typeof parsed !== 'object') return null;
  const p = parsed as Partial<WorkoutProgress>;
  return {
    version: p.version || 1,
    checks: p.checks || {},
    selectedVariant: p.selectedVariant || {},
    experiment: p.experiment || {},
    logs: p.logs || {},
    history: p.history || {},
    lastPlan: p.lastPlan || null,
    lastDay: (p.lastDay as DayKey | null) || null,
    flexibleDayMode: Boolean(p.flexibleDayMode),
    weekdayMap: { ...defaultWeekdayMap(), ...(p.weekdayMap || {}) }
  };
}

function readLocalProgress(): WorkoutProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = normalizeProgress(JSON.parse(raw));
      if (parsed) return parsed;
    }
  } catch (e) {
    console.warn('LocalStorage indisponível:', e);
  }
  return defaultProgress();
}

function writeLocalProgress(payload: WorkoutProgress): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch (e) {
    console.warn('Falha ao salvar LocalStorage:', e);
    return false;
  }
}

export const useAppStore = defineStore('app', () => {
  const isLightMode = ref<boolean>(localStorage.getItem('theme') === 'light');
  if (isLightMode.value) {
    document.documentElement.classList.add('light-mode');
  }

  const progress = ref<WorkoutProgress>(readLocalProgress());

  const initialPlan =
    progress.value.lastPlan && PLANS[progress.value.lastPlan] ? progress.value.lastPlan : 'rec';
  const planDays = Object.keys(PLANS[initialPlan].days) as DayKey[];
  const initialDay: DayKey =
    progress.value.lastDay && PLANS[initialPlan].days[progress.value.lastDay]
      ? progress.value.lastDay
      : planDays[0] || 'seg';

  const currentPlan = ref<string>(initialPlan);
  const currentDay = ref<DayKey>(initialDay);

  const toastMessage = ref<string>('');
  const toastVisible = ref<boolean>(false);
  let toastTimer: ReturnType<typeof setTimeout> | null = null;

  // Modais gerais
  const activeModal = ref<AppModalType>(null);
  const activeTechString = ref<string>('');

  // Modal de Mapa Mental
  const activeMindMap = ref<MindMap | null>(null);
  const splitPhotoMode = ref<boolean>(
    (() => {
      try {
        return localStorage.getItem('mm-photo-split') === '1';
      } catch {
        return false;
      }
    })()
  );

  function toggleTheme() {
    isLightMode.value = !isLightMode.value;
    document.documentElement.classList.toggle('light-mode', isLightMode.value);
    try {
      localStorage.setItem('theme', isLightMode.value ? 'light' : 'dark');
    } catch {
      /* ignore */
    }
  }

  function showToast(message = 'Salvo') {
    toastMessage.value = message;
    toastVisible.value = true;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastVisible.value = false;
    }, 1500);
  }

  let saveTimer: ReturnType<typeof setTimeout> | null = null;
  function saveProgress() {
    writeLocalProgress(progress.value);
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(async () => {
      try {
        await fetch('/api/progress', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(progress.value)
        });
      } catch {
        /* fallback offline silenciado */
      }
    }, 1000);
  }

  function selectPlan(planKey: string) {
    if (!PLANS[planKey]) return;
    currentPlan.value = planKey;
    const keys = Object.keys(PLANS[planKey].days) as DayKey[];
    const nextDay = PLANS[planKey].days[currentDay.value] ? currentDay.value : keys[0] || 'seg';
    selectDay(planKey, nextDay);
  }

  function selectDay(planKey: string, dayKey: DayKey) {
    currentPlan.value = planKey;
    currentDay.value = dayKey;
    document.body.setAttribute('data-active', dayKey);
    progress.value.lastPlan = planKey;
    progress.value.lastDay = dayKey;
    saveProgress();
  }

  function getLog(planKey: string, dayKey: DayKey, gi: number, ei: number, si: number) {
    return progress.value.logs[logId(planKey, dayKey, gi, ei, si)] || { weight: '', reps: '' };
  }

  function addHistoryEntry(
    planKey: string,
    dayKey: DayKey,
    gi: number,
    ei: number,
    variantName: string
  ) {
    const ex = PLANS[planKey]?.days[dayKey]?.groups[gi]?.exercises[ei];
    if (!ex) return;
    const base = exId(planKey, dayKey, gi, ei);
    const sets = [];
    const count = setsCountFromScheme(ex.scheme);
    for (let si = 0; si < count; si++) {
      const log = getLog(planKey, dayKey, gi, ei, si);
      if (log.weight !== '' || log.reps !== '') {
        sets.push({
          set: si + 1,
          weight: log.weight,
          reps: log.reps,
          done: Boolean(progress.value.checks[base]?.sets?.[si])
        });
      }
    }
    if (!sets.length) return;
    if (!progress.value.history[base]) progress.value.history[base] = [];
    const date = todayStr();
    const existing = progress.value.history[base].find((h) => h.date === date);
    const entry = { date, exercise: variantName, sets };
    if (existing) Object.assign(existing, entry);
    else progress.value.history[base].unshift(entry);
    progress.value.history[base] = progress.value.history[base].slice(0, 10);
  }

  function toggleSet(
    planKey: string,
    dayKey: DayKey,
    gi: number,
    ei: number,
    si: number,
    total: number
  ): boolean {
    const id = exId(planKey, dayKey, gi, ei);
    const today = todayStr();
    const saved = progress.value.checks[id];
    const currentSets =
      saved && saved.date === today && Array.isArray(saved.sets)
        ? [...saved.sets]
        : Array.from({ length: total }, () => false);
    while (currentSets.length < total) currentSets.push(false);
    currentSets[si] = !currentSets[si];
    progress.value.checks[id] = { date: today, sets: currentSets };

    const ex = PLANS[planKey]?.days[dayKey]?.groups[gi]?.exercises[ei];
    if (ex) {
      const variants = [ex.name, ...(ex.alts || [])];
      const vIdx = progress.value.selectedVariant[id] || 0;
      addHistoryEntry(planKey, dayKey, gi, ei, variants[vIdx] || ex.name);
    }
    saveProgress();
    return Boolean(currentSets[si]);
  }

  function saveSetLog(
    planKey: string,
    dayKey: DayKey,
    gi: number,
    ei: number,
    si: number,
    field: 'weight' | 'reps',
    value: string
  ) {
    const id = logId(planKey, dayKey, gi, ei, si);
    if (!progress.value.logs[id]) progress.value.logs[id] = { weight: '', reps: '' };
    progress.value.logs[id][field] = value;

    const base = exId(planKey, dayKey, gi, ei);
    const ex = PLANS[planKey]?.days[dayKey]?.groups[gi]?.exercises[ei];
    if (ex) {
      const variants = [ex.name, ...(ex.alts || [])];
      const vIdx = progress.value.selectedVariant[base] || 0;
      addHistoryEntry(planKey, dayKey, gi, ei, variants[vIdx] || ex.name);
    }
    saveProgress();
  }

  function applyPreviousSets(
    planKey: string,
    dayKey: DayKey,
    gi: number,
    ei: number,
    variantName: string,
    totalSets: number,
    overrideWeightKg?: number
  ): boolean {
    const base = exId(planKey, dayKey, gi, ei);
    const prev = findPreviousExerciseSession(progress.value.history[base] || [], variantName);
    if (!prev || !prev.sets.length) {
      showToast('Sem treino anterior salvo para este exercício');
      return false;
    }
    for (let si = 0; si < totalSets; si++) {
      const source = prev.sets.find((s) => s.set === si + 1) || prev.sets[si];
      if (!source) continue;
      const lid = logId(planKey, dayKey, gi, ei, si);
      progress.value.logs[lid] = {
        weight: overrideWeightKg ? String(overrideWeightKg) : source.weight || '',
        reps: overrideWeightKg ? '' : source.reps || ''
      };
    }
    addHistoryEntry(planKey, dayKey, gi, ei, variantName);
    saveProgress();
    showToast(
      overrideWeightKg
        ? `📈 Carga atualizada para ${overrideWeightKg} kg!`
        : '↺ Cargas da última sessão aplicadas!'
    );
    return true;
  }

  function selectVariant(planKey: string, dayKey: DayKey, gi: number, ei: number, variantIdx: number) {
    const id = exId(planKey, dayKey, gi, ei);
    progress.value.selectedVariant[id] = variantIdx;
    const ex = PLANS[planKey]?.days[dayKey]?.groups[gi]?.exercises[ei];
    if (ex) {
      const variants = [ex.name, ...(ex.alts || [])];
      addHistoryEntry(planKey, dayKey, gi, ei, variants[variantIdx] || ex.name);
    }
    saveProgress();
  }

  function resetDay(planKey: string, dayKey: DayKey) {
    const day = PLANS[planKey]?.days[dayKey];
    if (!day) return;
    day.groups.forEach((g, gi) => {
      g.exercises.forEach((_, ei) => {
        delete progress.value.checks[exId(planKey, dayKey, gi, ei)];
      });
    });
    saveProgress();
    showToast('Dia desmarcado');
  }

  function setExperimentAnswer(planKey: string, qid: string, checked: boolean) {
    if (!progress.value.experiment[planKey]) progress.value.experiment[planKey] = {};
    progress.value.experiment[planKey][qid] = checked;
    progress.value.experiment[planKey].updatedAt = todayStr();
    saveProgress();
  }

  function isDayDoneToday(planKey: string, dayKey: DayKey): boolean {
    const day = PLANS[planKey]?.days[dayKey];
    if (!day) return false;
    let totalSets = 0;
    let doneSets = 0;
    const today = todayStr();
    day.groups.forEach((g, gi) => {
      g.exercises.forEach((ex, ei) => {
        const id = exId(planKey, dayKey, gi, ei);
        const total = setsCountFromScheme(ex.scheme);
        totalSets += total;
        const saved = progress.value.checks[id];
        if (saved && saved.date === today && Array.isArray(saved.sets)) {
          doneSets += saved.sets.filter(Boolean).length;
        }
      });
    });
    return totalSets > 0 && doneSets === totalSets;
  }

  function exportProgress() {
    const dietStore = useDietStore();
    const payload = {
      app: 'Treino Felipe — Hipertrofia & Deficit',
      version: STORAGE_VERSION,
      exportedAt: new Date().toISOString(),
      progress: progress.value,
      diet: dietStore.exportDietPayload()
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `treino-dieta-backup-${todayStr()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast('📤 Backup completo exportado (Treino + Dieta)');
  }

  async function importProgressFile(file: File): Promise<boolean> {
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const parsed = normalizeProgress(data.progress || data);
      if (!parsed) throw new Error('Formato inválido');
      progress.value = parsed;
      writeLocalProgress(progress.value);
      if (data.diet) {
        useDietStore().importDietPayload(data.diet);
      }
      if (parsed.lastPlan && PLANS[parsed.lastPlan]) {
        currentPlan.value = parsed.lastPlan;
        const keys = Object.keys(PLANS[parsed.lastPlan].days) as DayKey[];
        currentDay.value =
          parsed.lastDay && PLANS[parsed.lastPlan].days[parsed.lastDay]
            ? parsed.lastDay
            : keys[0] || 'seg';
      }
      showToast(data.diet ? '📥 Backup completo restaurado (Treino + Dieta)!' : '📥 Backup de treino restaurado!');
      return true;
    } catch (e) {
      console.error(e);
      showToast('⚠️ Arquivo de backup inválido');
      return false;
    }
  }

  function openModal(type: AppModalType, techString = '') {
    activeModal.value = type;
    activeTechString.value = techString;
  }

  function closeModal() {
    activeModal.value = null;
  }

  function openMindMap(nameOrId: string): boolean {
    const m = findMindMap(nameOrId);
    if (!m) return false;
    activeMindMap.value = m;
    return true;
  }

  function closeMindMap() {
    activeMindMap.value = null;
  }

  function setSplitPhotoMode(val: boolean) {
    splitPhotoMode.value = val;
    try {
      localStorage.setItem('mm-photo-split', val ? '1' : '0');
    } catch {
      /* ignore */
    }
  }

  function setFlexibleDayMode(val: boolean) {
    progress.value.flexibleDayMode = val;
    saveProgress();
  }

  function setWeekdayMapping(dayKey: DayKey, slot: WeekSlotKey) {
    if (!progress.value.weekdayMap) progress.value.weekdayMap = defaultWeekdayMap();
    progress.value.weekdayMap[dayKey] = slot;
    saveProgress();
  }

  function applyWeekdayPreset(preset: 'default' | 'weekend' | 'free') {
    if (preset === 'default') {
      progress.value.flexibleDayMode = false;
      progress.value.weekdayMap = defaultWeekdayMap();
    } else if (preset === 'weekend') {
      progress.value.flexibleDayMode = true;
      progress.value.weekdayMap = { seg: 'seg', ter: 'ter', qua: 'qui', qui: 'sab', sex: 'dom' };
    } else {
      progress.value.flexibleDayMode = true;
    }
    saveProgress();
    showToast(
      preset === 'default'
        ? '📅 Dias padrão Seg–Sex restaurados'
        : preset === 'weekend'
          ? '🌴 Folga Qua + Treinos no Sáb/Dom ativados!'
          : '🔢 Modo Treino 1..5 livre ativado!'
    );
  }

  const currentPlanObj = computed(() => PLANS[currentPlan.value] || PLANS.rec);

  return {
    isLightMode,
    progress,
    currentPlan,
    currentDay,
    currentPlanObj,
    toastMessage,
    toastVisible,
    activeModal,
    activeTechString,
    activeMindMap,
    splitPhotoMode,
    toggleTheme,
    showToast,
    selectPlan,
    selectDay,
    getLog,
    toggleSet,
    saveSetLog,
    applyPreviousSets,
    selectVariant,
    resetDay,
    setExperimentAnswer,
    isDayDoneToday,
    exportProgress,
    importProgressFile,
    openModal,
    closeModal,
    openMindMap,
    closeMindMap,
    setSplitPhotoMode,
    setFlexibleDayMode,
    setWeekdayMapping,
    applyWeekdayPreset
  };
});

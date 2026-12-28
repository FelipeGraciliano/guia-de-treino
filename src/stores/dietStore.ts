import { computed, ref, watch } from 'vue';
import { defineStore } from 'pinia';
import type { DietState, WeightLogEntry } from '../types/workout';
import {
  FOOD_DATABASE,
  type DietCombo,
  type FoodItem,
  type FoodLogEntry,
  type MealSlot
} from '../data/foods';

const DIET_STORAGE_KEY = 'diet_state_felipe';
const DIET_LOGS_KEY = 'diet_logs_felipe';
const DIET_CUSTOM_FOODS_KEY = 'diet_custom_foods_felipe';
const DIET_COMBOS_KEY = 'diet_combos_felipe';
const DIET_WEIGHTS_KEY = 'diet_weights_felipe';
const DIET_WATER_KEY = 'diet_water_felipe';

export function formatIsoDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function shiftIsoDate(isoDate: string, deltaDays: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, (m || 1) - 1, d || 1);
  dt.setDate(dt.getDate() + deltaDays);
  return formatIsoDate(dt);
}

function loadSavedDiet(): DietState {
  const defaults: DietState = {
    weight: 89.5,
    targetWeight: 80.0,
    height: 168,
    age: 29,
    activity: 1.45,
    mode: 'deficit',
    customDeficit: 450,
    useManualTargets: false,
    manualCalories: 1900,
    manualProtein: 145,
    manualTdee: null
  };
  try {
    const raw = localStorage.getItem(DIET_STORAGE_KEY);
    if (raw) {
      return { ...defaults, ...JSON.parse(raw) };
    }
  } catch {
    /* ignore */
  }
  return defaults;
}

function loadSavedLogs(): FoodLogEntry[] {
  try {
    const raw = localStorage.getItem(DIET_LOGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    /* ignore */
  }
  return [];
}

function loadCustomFoods(): FoodItem[] {
  try {
    const raw = localStorage.getItem(DIET_CUSTOM_FOODS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    /* ignore */
  }
  return [];
}

function loadSavedCombos(): DietCombo[] {
  try {
    const raw = localStorage.getItem(DIET_COMBOS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    /* ignore */
  }
  return [];
}

function loadWeightHistory(): WeightLogEntry[] {
  try {
    const raw = localStorage.getItem(DIET_WEIGHTS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    }
  } catch {
    /* ignore */
  }
  return [];
}

function loadWaterByDate(): Record<string, number> {
  try {
    const raw = localStorage.getItem(DIET_WATER_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    }
  } catch {
    /* ignore */
  }
  return {};
}

export const useDietStore = defineStore('diet', () => {
  const state = ref<DietState>(loadSavedDiet());
  const logs = ref<FoodLogEntry[]>(loadSavedLogs());
  const customFoods = ref<FoodItem[]>(loadCustomFoods());
  const combos = ref<DietCombo[]>(loadSavedCombos());
  const weightHistory = ref<WeightLogEntry[]>(loadWeightHistory());
  const waterByDate = ref<Record<string, number>>(loadWaterByDate());
  const selectedDate = ref<string>(formatIsoDate(new Date()));

  watch(
    state,
    (val) => {
      try {
        localStorage.setItem(DIET_STORAGE_KEY, JSON.stringify(val));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );

  watch(
    logs,
    (val) => {
      try {
        localStorage.setItem(DIET_LOGS_KEY, JSON.stringify(val));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );

  watch(
    customFoods,
    (val) => {
      try {
        localStorage.setItem(DIET_CUSTOM_FOODS_KEY, JSON.stringify(val));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );

  watch(
    combos,
    (val) => {
      try {
        localStorage.setItem(DIET_COMBOS_KEY, JSON.stringify(val));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );

  watch(
    weightHistory,
    (val) => {
      try {
        localStorage.setItem(DIET_WEIGHTS_KEY, JSON.stringify(val));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );

  watch(
    waterByDate,
    (val) => {
      try {
        localStorage.setItem(DIET_WATER_KEY, JSON.stringify(val));
      } catch {
        /* ignore */
      }
    },
    { deep: true }
  );

  // ---- Metas & TMB/GCD ----
  const w = computed(() => Number(state.value.weight) || 89.5);
  const targetW = computed(() => Number(state.value.targetWeight) || 80.0);
  const h = computed(() => Number(state.value.height) || 168);
  const a = computed(() => Number(state.value.age) || 29);
  const act = computed(() => Number(state.value.activity) || 1.45);
  const bmr = computed(() => Math.round(10 * w.value + 6.25 * h.value - 5 * a.value + 5));
  const estimatedTdee = computed(() => Math.round(bmr.value * act.value));
  const tdee = computed(() => {
    const manualGcd = Number(state.value.manualTdee);
    if (state.value.useManualTargets && Number.isFinite(manualGcd) && manualGcd >= 1200) {
      return Math.round(manualGcd);
    }
    return estimatedTdee.value;
  });

  const deficitCals = computed(() => {
    const manualCal = Number(state.value.manualCalories);
    if (state.value.useManualTargets && Number.isFinite(manualCal) && manualCal >= 1000) {
      return Math.round(manualCal);
    }
    return Math.max(1200, Math.round(tdee.value - (Number(state.value.customDeficit) || 450)));
  });

  const def = computed(() => {
    if (state.value.useManualTargets) {
      return Math.max(0, tdee.value - deficitCals.value);
    }
    return Number(state.value.customDeficit) || 450;
  });

  const targetCals = computed(() => (state.value.mode === 'deficit' ? deficitCals.value : tdee.value));

  const protGrams = computed(() => {
    const manualProt = Number(state.value.manualProtein);
    if (state.value.useManualTargets && Number.isFinite(manualProt) && manualProt >= 50) {
      return Math.round(manualProt);
    }
    const ratio = state.value.mode === 'deficit' ? 2.0 : 1.8;
    return Math.round(w.value * ratio);
  });
  const pPerKg = computed(() => Number((protGrams.value / Math.max(1, w.value)).toFixed(2)));
  const protCals = computed(() => protGrams.value * 4);

  const fPerKg = 0.75;
  const fatGrams = computed(() => Math.round(w.value * fPerKg));
  const fatCals = computed(() => fatGrams.value * 9);

  const remainingCals = computed(() => Math.max(0, targetCals.value - protCals.value - fatCals.value));
  const carbGrams = computed(() => Math.round(remainingCals.value / 4));
  const waterLiters = computed(() => ((w.value * 40) / 1000).toFixed(1));

  const startWeight = 104.0;
  const totalToLose = computed(() => Math.max(1, startWeight - targetW.value));
  const lostSoFar = computed(() => Math.max(0, startWeight - w.value));
  const progressPct = computed(() =>
    Math.min(100, Math.max(0, Math.round((lostSoFar.value / totalToLose.value) * 100)))
  );
  const toLoseRemaining = computed(() => Math.max(0, w.value - targetW.value).toFixed(1));

  // ---- Banco combinado de alimentos ----
  const allFoods = computed<FoodItem[]>(() => [...customFoods.value, ...FOOD_DATABASE]);

  // ---- Registros do dia selecionado ----
  const dayEntries = computed(() => logs.value.filter((e) => e.date === selectedDate.value));

  const dayTotals = computed(() => {
    const t = { kcal: 0, protein: 0, carbs: 0, fat: 0 };
    dayEntries.value.forEach((e) => {
      t.kcal += e.kcal;
      t.protein += e.protein;
      t.carbs += e.carbs;
      t.fat += e.fat;
    });
    return {
      kcal: Math.round(t.kcal),
      protein: Math.round(t.protein * 10) / 10,
      carbs: Math.round(t.carbs * 10) / 10,
      fat: Math.round(t.fat * 10) / 10
    };
  });

  const dayBalanceVsMaintenance = computed(() => dayTotals.value.kcal - tdee.value);
  const dayRemainingToTarget = computed(() => targetCals.value - dayTotals.value.kcal);

  function entriesByMeal(meal: MealSlot) {
    return dayEntries.value.filter((e) => e.meal === meal);
  }

  function mealKcal(meal: MealSlot) {
    return Math.round(entriesByMeal(meal).reduce((s, e) => s + e.kcal, 0));
  }

  function addFoodFromDb(food: FoodItem, amount: number, meal: MealSlot, date = selectedDate.value): string {
    const factor = amount / (food.baseAmount || 1);
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const entry: FoodLogEntry = {
      id,
      date,
      meal,
      foodId: food.id,
      name: food.name,
      amount,
      unit: food.unit,
      kcal: Math.round(food.kcal * factor),
      protein: Math.round(food.protein * factor * 10) / 10,
      carbs: Math.round(food.carbs * factor * 10) / 10,
      fat: Math.round(food.fat * factor * 10) / 10
    };
    logs.value.push(entry);
    return id;
  }

  function addCustomQuickEntry(params: {
    name: string;
    meal: MealSlot;
    kcal: number;
    protein: number;
    carbs: number;
    fat: number;
    saveToCatalog?: boolean;
    baseAmount?: number;
    unit?: 'g' | 'ml' | 'un';
    date?: string;
  }): string {
    const unit = params.unit || 'un';
    const amount = params.baseAmount || 1;
    const foodId = `custom-${Date.now()}`;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

    if (params.saveToCatalog) {
      customFoods.value.unshift({
        id: foodId,
        name: params.name,
        category: 'custom',
        baseAmount: amount,
        unit,
        kcal: params.kcal,
        protein: params.protein,
        carbs: params.carbs,
        fat: params.fat
      });
    }

    logs.value.push({
      id,
      date: params.date || selectedDate.value,
      meal: params.meal,
      foodId,
      name: params.name,
      amount,
      unit,
      kcal: Math.round(params.kcal),
      protein: Math.round(params.protein * 10) / 10,
      carbs: Math.round(params.carbs * 10) / 10,
      fat: Math.round(params.fat * 10) / 10
    });
    return id;
  }

  function removeEntriesByIds(ids: string[]): FoodLogEntry[] {
    if (!ids.length) return [];
    const idSet = new Set(ids);
    const removed = logs.value.filter((e) => idSet.has(e.id));
    logs.value = logs.value.filter((e) => !idSet.has(e.id));
    return removed;
  }

  function restoreEntries(entries: FoodLogEntry[]) {
    if (!entries.length) return;
    const existingIds = new Set(logs.value.map((e) => e.id));
    const toAdd = entries.filter((e) => !existingIds.has(e.id));
    logs.value.push(...toAdd);
  }

  function replaceMealSlot(
    meal: MealSlot,
    items: Array<{
      name: string;
      amount: number;
      unit: 'g' | 'ml' | 'un';
      kcal: number;
      protein: number;
      carbs: number;
      fat: number;
    }>,
    date = selectedDate.value
  ): { addedIds: string[]; previousEntries: FoodLogEntry[] } {
    const previousEntries = logs.value.filter((e) => e.date === date && e.meal === meal);
    logs.value = logs.value.filter((e) => !(e.date === date && e.meal === meal));
    const addedIds: string[] = [];
    items.forEach((item) => {
      const id = addCustomQuickEntry({
        name: item.name,
        meal,
        kcal: item.kcal,
        protein: item.protein,
        carbs: item.carbs,
        fat: item.fat,
        baseAmount: item.amount,
        unit: item.unit,
        saveToCatalog: false,
        date
      });
      addedIds.push(id);
    });
    return { addedIds, previousEntries };
  }

  function removeEntry(entryId: string) {
    logs.value = logs.value.filter((e) => e.id !== entryId);
  }

  function clearSelectedDay() {
    logs.value = logs.value.filter((e) => e.date !== selectedDate.value);
  }

  function copyPreviousDay(): number {
    const prevDate = shiftIsoDate(selectedDate.value, -1);
    const prevEntries = logs.value.filter((e) => e.date === prevDate);
    if (!prevEntries.length) return 0;
    const clones: FoodLogEntry[] = prevEntries.map((e, idx) => ({
      ...e,
      id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      date: selectedDate.value
    }));
    logs.value.push(...clones);
    return clones.length;
  }

  function removeCustomFood(foodId: string) {
    customFoods.value = customFoods.value.filter((f) => f.id !== foodId);
  }

  function saveMealAsCombo(meal: MealSlot, title: string): boolean {
    const items = entriesByMeal(meal);
    if (!items.length) return false;
    const cleanTitle = title.trim();
    if (!cleanTitle) return false;

    const totalKcal = Math.round(items.reduce((s, e) => s + e.kcal, 0));
    const totalProtein = Math.round(items.reduce((s, e) => s + e.protein, 0) * 10) / 10;
    const totalCarbs = Math.round(items.reduce((s, e) => s + e.carbs, 0) * 10) / 10;
    const totalFat = Math.round(items.reduce((s, e) => s + e.fat, 0) * 10) / 10;

    combos.value.unshift({
      id: `combo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: cleanTitle,
      defaultMeal: meal,
      totalKcal,
      totalProtein,
      totalCarbs,
      totalFat,
      items: items.map((e) => ({
        foodId: e.foodId,
        name: e.name,
        amount: e.amount,
        unit: e.unit,
        kcal: e.kcal,
        protein: e.protein,
        carbs: e.carbs,
        fat: e.fat
      }))
    });
    return true;
  }

  function applyComboToMeal(comboId: string, meal?: MealSlot, date = selectedDate.value): number {
    const combo = combos.value.find((c) => c.id === comboId);
    if (!combo || !combo.items.length) return 0;
    const targetMeal = meal || combo.defaultMeal;
    const entries: FoodLogEntry[] = combo.items.map((item, idx) => ({
      id: `${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      date,
      meal: targetMeal,
      foodId: item.foodId,
      name: item.name,
      amount: item.amount,
      unit: item.unit,
      kcal: item.kcal,
      protein: item.protein,
      carbs: item.carbs,
      fat: item.fat
    }));
    logs.value.push(...entries);
    return entries.length;
  }

  function removeCombo(comboId: string) {
    combos.value = combos.value.filter((c) => c.id !== comboId);
  }

  function logWeight(weightKg: number, date = formatIsoDate(new Date())) {
    const cleanW = Math.round(Number(weightKg) * 10) / 10;
    if (!Number.isFinite(cleanW) || cleanW < 35 || cleanW > 250) return false;
    const existing = weightHistory.value.find((e) => e.date === date);
    if (existing) existing.weight = cleanW;
    else weightHistory.value.push({ date, weight: cleanW });
    weightHistory.value.sort((a, b) => a.date.localeCompare(b.date));
    state.value.weight = cleanW;
    return true;
  }

  function removeWeightEntry(date: string) {
    weightHistory.value = weightHistory.value.filter((e) => e.date !== date);
  }

  const weightTrend = computed(() => {
    const sorted = [...weightHistory.value].sort((a, b) => a.date.localeCompare(b.date));
    if (!sorted.length) {
      return {
        entries: [] as WeightLogEntry[],
        recentDesc: [] as WeightLogEntry[],
        deltaKg: 0,
        latestWeight: w.value
      };
    }
    const first = sorted[0];
    const latest = sorted[sorted.length - 1];
    const deltaKg = Math.round((latest.weight - first.weight) * 10) / 10;
    return {
      entries: sorted.slice(-10),
      recentDesc: [...sorted].reverse().slice(0, 8),
      deltaKg,
      latestWeight: latest.weight
    };
  });

  function updateEntryAmount(entryId: string, newAmount: number): boolean {
    const entry = logs.value.find((e) => e.id === entryId);
    const cleanAmt = Math.round(Number(newAmount) * 10) / 10;
    if (!entry || !Number.isFinite(cleanAmt) || cleanAmt <= 0 || entry.amount <= 0) {
      return false;
    }
    const factor = cleanAmt / entry.amount;
    entry.amount = cleanAmt;
    entry.kcal = Math.round(entry.kcal * factor);
    entry.protein = Math.round(entry.protein * factor * 10) / 10;
    entry.carbs = Math.round(entry.carbs * factor * 10) / 10;
    entry.fat = Math.round(entry.fat * factor * 10) / 10;
    return true;
  }

  const dayWaterMl = computed(() => waterByDate.value[selectedDate.value] || 0);
  const waterTargetMl = computed(() => Math.round(Number(waterLiters.value) * 1000));

  function addWaterMl(deltaMl: number) {
    const cur = waterByDate.value[selectedDate.value] || 0;
    const next = Math.max(0, Math.round(cur + deltaMl));
    waterByDate.value = { ...waterByDate.value, [selectedDate.value]: next };
  }

  function exportDietPayload() {
    return {
      state: state.value,
      logs: logs.value,
      customFoods: customFoods.value,
      combos: combos.value,
      weightHistory: weightHistory.value,
      waterByDate: waterByDate.value
    };
  }

  function importDietPayload(raw: unknown): boolean {
    if (!raw || typeof raw !== 'object') return false;
    const payload = raw as {
      state?: Partial<DietState>;
      logs?: unknown;
      customFoods?: unknown;
      combos?: unknown;
      weightHistory?: unknown;
      waterByDate?: unknown;
    };
    if (payload.state && typeof payload.state === 'object') {
      state.value = { ...state.value, ...payload.state };
    }
    if (Array.isArray(payload.logs)) {
      logs.value = payload.logs as FoodLogEntry[];
    }
    if (Array.isArray(payload.customFoods)) {
      customFoods.value = payload.customFoods as FoodItem[];
    }
    if (Array.isArray(payload.combos)) {
      combos.value = payload.combos as DietCombo[];
    }
    if (Array.isArray(payload.weightHistory)) {
      weightHistory.value = payload.weightHistory as WeightLogEntry[];
    }
    if (payload.waterByDate && typeof payload.waterByDate === 'object') {
      waterByDate.value = payload.waterByDate as Record<string, number>;
    }
    return true;
  }

  const weeklyOverview = computed(() => {
    const today = formatIsoDate(new Date());
    const anchor = selectedDate.value > today ? selectedDate.value : today;
    const days: Array<{
      date: string;
      shortLabel: string;
      kcal: number;
      protein: number;
      hasLogs: boolean;
      balanceVsTdee: number;
      status: 'empty' | 'deficit' | 'maintenance' | 'surplus';
    }> = [];

    let loggedDaysCount = 0;
    let totalKcalLogged = 0;
    let totalProteinLogged = 0;
    let accumulatedBalance = 0;

    for (let i = 6; i >= 0; i--) {
      const iso = shiftIsoDate(anchor, -i);
      const [y, m, d] = iso.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      const shortLabel = dt
        .toLocaleDateString('pt-BR', { weekday: 'short' })
        .replace('.', '');
      const entries = logs.value.filter((e) => e.date === iso);
      const kcal = Math.round(entries.reduce((s, e) => s + e.kcal, 0));
      const protein = Math.round(entries.reduce((s, e) => s + e.protein, 0));
      const hasLogs = entries.length > 0;
      const balanceVsTdee = hasLogs ? kcal - tdee.value : 0;

      let status: 'empty' | 'deficit' | 'maintenance' | 'surplus' = 'empty';
      if (hasLogs) {
        loggedDaysCount++;
        totalKcalLogged += kcal;
        totalProteinLogged += protein;
        accumulatedBalance += balanceVsTdee;
        if (kcal <= targetCals.value + 75) status = 'deficit';
        else if (kcal <= tdee.value + 75) status = 'maintenance';
        else status = 'surplus';
      }

      days.push({
        date: iso,
        shortLabel,
        kcal,
        protein,
        hasLogs,
        balanceVsTdee,
        status
      });
    }

    const expectedWeeklyDeficit = -def.value * 7;
    const estimatedFatKg = (-accumulatedBalance / 7700).toFixed(2);
    const avgKcal = loggedDaysCount ? Math.round(totalKcalLogged / loggedDaysCount) : 0;
    const avgProtein = loggedDaysCount ? Math.round(totalProteinLogged / loggedDaysCount) : 0;

    return {
      days,
      loggedDaysCount,
      accumulatedBalance,
      expectedWeeklyDeficit,
      estimatedFatKg,
      avgKcal,
      avgProtein
    };
  });

  return {
    state,
    logs,
    customFoods,
    combos,
    weightHistory,
    weightTrend,
    waterByDate,
    dayWaterMl,
    waterTargetMl,
    selectedDate,
    w,
    targetW,
    h,
    a,
    act,
    def,
    bmr,
    estimatedTdee,
    tdee,
    targetCals,
    pPerKg,
    protGrams,
    protCals,
    fPerKg,
    fatGrams,
    fatCals,
    remainingCals,
    carbGrams,
    waterLiters,
    startWeight,
    lostSoFar,
    progressPct,
    toLoseRemaining,
    allFoods,
    dayEntries,
    dayTotals,
    dayBalanceVsMaintenance,
    dayRemainingToTarget,
    weeklyOverview,
    entriesByMeal,
    mealKcal,
    addFoodFromDb,
    addCustomQuickEntry,
    removeEntry,
    updateEntryAmount,
    addWaterMl,
    removeEntriesByIds,
    restoreEntries,
    replaceMealSlot,
    clearSelectedDay,
    copyPreviousDay,
    removeCustomFood,
    saveMealAsCombo,
    applyComboToMeal,
    removeCombo,
    logWeight,
    removeWeightEntry,
    exportDietPayload,
    importDietPayload
  };
});

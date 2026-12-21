import type {
  DayKey,
  Exercise,
  ExerciseHistoryEntry,
  ExerciseKnowledgeItem,
  SetLogEntry,
  WorkoutProgress
} from '../types/workout';
import { EXERCISE_KNOWLEDGE } from '../data/exerciseKnowledge';
import { PLANS } from '../data/plans';

export function todayStr(): string {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function dateKeyFromDate(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

const WEEKDAY_KEY = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'] as const;
export function todayDayKey(): string {
  return WEEKDAY_KEY[new Date().getDay()];
}

export function setsCountFromScheme(scheme: string): number {
  const n = parseInt(scheme.split('×')[0].trim(), 10);
  return Number.isNaN(n) ? 3 : n;
}

export function exId(planKey: string, dayKey: DayKey | string, gi: number, ei: number): string {
  return `${planKey}-${dayKey}-${gi}-${ei}`;
}

export function logId(planKey: string, dayKey: DayKey | string, gi: number, ei: number, si: number): string {
  return `${exId(planKey, dayKey, gi, ei)}-set-${si}`;
}

export function youtubeUrl(exerciseName: string): string {
  const query = encodeURIComponent(`${exerciseName} execução correta musculação`);
  return `https://www.youtube.com/results?search_query=${query}`;
}

export function googleGifUrl(exerciseName: string): string {
  const query = encodeURIComponent(`${exerciseName} exercício execução correta`);
  return `https://www.google.com/search?q=${query}&tbm=isch&tbs=itp:animated`;
}

export function getExerciseDetails(name: string, defaultEx?: Partial<Exercise>): ExerciseKnowledgeItem {
  if (EXERCISE_KNOWLEDGE[name]) {
    return EXERCISE_KNOWLEDGE[name];
  }
  const nlow = name.toLowerCase();
  for (const [k, v] of Object.entries(EXERCISE_KNOWLEDGE)) {
    const klow = k.toLowerCase();
    if (nlow.includes('máquina') && klow.includes('máquina') && (nlow.includes('inclinado') ? klow.includes('inclinado') : true)) return v;
    if (nlow.includes('smith') && klow.includes('smith') && (nlow.includes('inclinado') ? klow.includes('inclinado') : true)) return v;
    if (nlow.includes('polia') && klow.includes('polia')) return v;
    if (nlow.includes('cabo') && (klow.includes('polia') || klow.includes('cabo'))) return v;
  }

  const clean = name.replace(/\s*\([^)]*\)/g, '').replace(/articulad[oa]/gi, '').replace(/\s+/g, ' ').trim().toLowerCase();
  for (const [k, v] of Object.entries(EXERCISE_KNOWLEDGE)) {
    const kclean = k.replace(/\s*\([^)]*\)/g, '').replace(/articulad[oa]/gi, '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (kclean === clean || kclean.includes(clean) || clean.includes(kclean)) {
      return v;
    }
  }

  return {
    target: defaultEx?.target || 'Hipertrofia e força muscular',
    how: defaultEx?.how || 'Execute com cadência controlada (2 a 3 segundos na descida), mantendo as articulações alinhadas e contração voluntária no músculo alvo.',
    alts: defaultEx?.alts || []
  };
}

export function getExerciseMuscleGroup(name: string, target?: string, gname?: string): string {
  const str = `${name} ${target || ''} ${gname || ''}`.toLowerCase();
  if (/supino|peito|crucifixo(?! inverso)|pec deck|crossover|mergulho/i.test(name)) return 'Peito';
  if (/puxada|remada|pulldown|pullover|dorsal|costas|cavalinho|barra fixa/i.test(name)) return 'Costas';
  if (/desenvolvimento|elevação lateral|elevação frontal|crucifixo inverso|face pull|encolhimento|ombro|deltoide|trapézio/i.test(name)) return 'Ombro';
  if (/rosca|bíceps|biceps|braquial/i.test(name)) return 'Bíceps';
  if (/tríceps|triceps|testa|francês|pulley/i.test(name)) return 'Tríceps';
  if (/abdominal|elevação de pernas|prancha|core|abdômen/i.test(name)) return 'Abdômen';
  if (/agachamento|leg press|extensora|flexora|stiff|terra romeno|panturrilha|passada|hack|quadríceps|posterior|glúteo|perna|hip thrust|abdutora/i.test(name)) return 'Pernas';
  if (str.includes('peito') || str.includes('peitoral')) return 'Peito';
  if (str.includes('costas') || str.includes('dorsal')) return 'Costas';
  if (str.includes('tríceps') || str.includes('triceps')) return 'Tríceps';
  if (str.includes('bíceps') || str.includes('biceps')) return 'Bíceps';
  if (str.includes('ombro') || str.includes('deltoide')) return 'Ombro';
  if (str.includes('abdômen') || str.includes('abdominal') || str.includes('core')) return 'Abdômen';
  if (str.includes('perna') || str.includes('glúteo') || str.includes('panturrilha')) return 'Pernas';
  return 'Outros';
}

export function computeWeeklySummary(planKey: string): Record<string, number> {
  const totals: Record<string, number> = {};
  const plan = PLANS[planKey];
  if (!plan) return totals;
  Object.values(plan.days).forEach((day) => {
    if (!day) return;
    day.groups.forEach((g) => {
      g.exercises.forEach((ex) => {
        const muscle = getExerciseMuscleGroup(ex.name, ex.target, g.name);
        const sets = setsCountFromScheme(ex.scheme);
        totals[muscle] = (totals[muscle] || 0) + sets;
      });
    });
  });
  return totals;
}

export interface OverloadStats {
  hasPrevious: boolean;
  lastSummary: string;
  lastDate: string;
  lastSets: Array<{ set: number; weight: string; reps: string }>;
  bestPrevWeight: number;
  todayMaxWeight: number;
  isPR: boolean;
  prDeltaKg: number;
}

export function parseWeightKg(raw: string): number {
  if (!raw) return NaN;
  const normalized = raw.replace(',', '.').replace(/[^0-9.]/g, '');
  if (!normalized) return NaN;
  const val = parseFloat(normalized);
  return Number.isFinite(val) && val > 0 ? val : NaN;
}

export function findPreviousExerciseSession(
  historyEntries: ExerciseHistoryEntry[],
  variantName: string
): ExerciseHistoryEntry | null {
  const today = todayStr();
  const past = (historyEntries || []).filter((h) => h && h.date !== today && h.sets?.length);
  if (!past.length) return null;
  return past.find((h) => h.exercise === variantName) || past[0];
}

export function computeOverloadStats(
  historyEntries: ExerciseHistoryEntry[],
  variantName: string,
  todayLogs: SetLogEntry[]
): OverloadStats {
  const today = todayStr();
  const pastAll = (historyEntries || []).filter((h) => h && h.date !== today && h.sets?.length);
  const sameVariant = pastAll.filter((h) => h.exercise === variantName);
  const scopedPast = sameVariant.length ? sameVariant : pastAll;

  const lastEntry = scopedPast[0] || null;
  let lastSummary = '';
  const lastSets: Array<{ set: number; weight: string; reps: string }> = [];

  if (lastEntry) {
    lastEntry.sets.forEach((s) => {
      lastSets.push({ set: s.set, weight: s.weight || '', reps: s.reps || '' });
    });
    const bestSet =
      [...lastEntry.sets].sort((a, b) => (parseWeightKg(b.weight) || 0) - (parseWeightKg(a.weight) || 0))[0] ||
      lastEntry.sets[0];
    if (bestSet) {
      const wTxt = bestSet.weight ? `${bestSet.weight}kg` : '—';
      const rTxt = bestSet.reps ? `${bestSet.reps} reps` : '—';
      lastSummary = `${wTxt} × ${rTxt}`;
    }
  }

  let bestPrevWeight = 0;
  scopedPast.forEach((h) => {
    h.sets.forEach((s) => {
      const w = parseWeightKg(s.weight);
      if (!Number.isNaN(w) && w > bestPrevWeight) bestPrevWeight = w;
    });
  });

  let todayMaxWeight = 0;
  todayLogs.forEach((l) => {
    const w = parseWeightKg(l.weight);
    if (!Number.isNaN(w) && w > todayMaxWeight) todayMaxWeight = w;
  });

  const isPR = bestPrevWeight > 0 && todayMaxWeight > bestPrevWeight;
  const prDeltaKg = isPR ? Math.round((todayMaxWeight - bestPrevWeight) * 10) / 10 : 0;

  return {
    hasPrevious: Boolean(lastEntry && lastSummary),
    lastSummary,
    lastDate: lastEntry?.date || '',
    lastSets,
    bestPrevWeight,
    todayMaxWeight,
    isPR,
    prDeltaKg
  };
}

export interface RestRecommendation {
  seconds: number;
  label: string;
  reason: string;
}

function formatRestBadge(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  return s === 0 ? `${m}min (${seconds}s)` : `${m}m${s}s (${seconds}s)`;
}

export function recommendedRestForExercise(
  name: string,
  scheme: string,
  advanced?: string
): RestRecommendation {
  const lowReps = /\b([1-7]|8)\s*[–-]\s*(8|10)\b/.test(scheme);
  const highReps = /\b(15|18|20|25|30)\b/.test(scheme);

  let seconds = 90;
  let reason = 'Hipertrofia controlada · equilíbrio entre carga e pump';

  if (/(agachamento(?!.*búlgaro)|leg press|stiff|terra|rack pull|hack)/i.test(name)) {
    seconds = 150;
    reason = 'Composto pesado · recupera ATP e sistema nervoso';
  } else if (
    /(abdominal|elevação de pernas|prancha|panturrilha|gêmeos|ante[- ]?braço|punho|encolhimento|crucifixo inverso|face pull|elevação lateral|elevação frontal|rosca concentrada|rosca scott|rosca martelo|tríceps corda|tríceps polia)/i.test(
      name
    ) ||
    highReps
  ) {
    seconds = 60;
    reason = 'Isolador / core · mantém pump e densidade do treino';
  } else if (
    /(supino|desenvolvimento|puxada|pulldown|remada(?!.*alta)|barra fixa|mergulho|paralela|búlgaro|passada|afundo|hip thrust|elevação pélvica)/i.test(
      name
    )
  ) {
    seconds = lowReps ? 150 : 120;
    reason = 'Multiarticular · preserva força e progressão de carga';
  } else if (lowReps) {
    seconds = 120;
    reason = 'Faixa de força (reps baixas) · exige recuperação maior';
  }

  if (advanced && /drop/i.test(advanced) && seconds < 90) {
    seconds = 90;
    reason = 'Inclui Drop-set · recupere o fôlego entre séries';
  } else if (advanced && /rest[-\s]?pause/i.test(advanced)) {
    reason += ' · use 15s nas minisséries finais do Rest-Pause';
  }

  return {
    seconds,
    label: formatRestBadge(seconds),
    reason
  };
}

export interface DayWorkoutReport {
  dayLabel: string;
  dayTitle: string;
  doneSets: number;
  totalSets: number;
  totalVolumeKg: number;
  exercisesDone: number;
  totalExercises: number;
  prsToday: Array<{ name: string; weightKg: number; deltaKg: number }>;
}

export function isAnchorExercise(ex: Exercise, _gi: number, ei: number): boolean {
  if (typeof ex.anchor === 'boolean') return ex.anchor;
  const n = (ex.name || '').toLowerCase();
  if (/(ativação|peck deck|crossover|abdominal|elevação de pernas|prancha|panturrilha|gêmeos|encolhimento|face pull)/i.test(n)) {
    return false;
  }
  if (/^elevação lateral(?!.*inclinada)/i.test(n)) return true;
  if (ei !== 0) return false;
  return /(supino (inclinado|reto)|puxada (alta )?aberta|remada (curvada|cavalinho|baixa|na máquina)|desenvolvimento|agachamento|hack|leg press|stiff|terra romeno|mesa flexora)/i.test(
    n
  );
}

export function computeDayWorkoutReport(
  planKey: string,
  dayKey: DayKey,
  progress: WorkoutProgress
): DayWorkoutReport {
  const day = PLANS[planKey]?.days[dayKey];
  if (!day) {
    return {
      dayLabel: dayKey,
      dayTitle: '',
      doneSets: 0,
      totalSets: 0,
      totalVolumeKg: 0,
      exercisesDone: 0,
      totalExercises: 0,
      prsToday: []
    };
  }

  const today = todayStr();
  let doneSets = 0;
  let totalSets = 0;
  let totalVolumeKg = 0;
  let exercisesDone = 0;
  let totalExercises = 0;
  const prsToday: Array<{ name: string; weightKg: number; deltaKg: number }> = [];

  day.groups.forEach((g, gi) => {
    g.exercises.forEach((ex, ei) => {
      totalExercises++;
      const id = exId(planKey, dayKey, gi, ei);
      const variants = [ex.name, ...(ex.alts || [])];
      const vIdx = progress.selectedVariant[id] || 0;
      const activeName = variants[vIdx] || ex.name;
      const setsCount = setsCountFromScheme(ex.scheme);
      totalSets += setsCount;

      const savedCheck = progress.checks[id];
      const checkedArr =
        savedCheck && savedCheck.date === today && Array.isArray(savedCheck.sets)
          ? savedCheck.sets.slice(0, setsCount)
          : [];
      const doneForEx = checkedArr.filter(Boolean).length;
      doneSets += doneForEx;
      if (doneForEx > 0) exercisesDone++;

      const todayLogs: SetLogEntry[] = [];
      for (let si = 0; si < setsCount; si++) {
        const l = progress.logs[logId(planKey, dayKey, gi, ei, si)] || { weight: '', reps: '' };
        todayLogs.push(l);
        if (checkedArr[si] || doneForEx > 0) {
          const wKg = parseWeightKg(l.weight);
          const repsNum = parseInt(String(l.reps || '').replace(/[^0-9]/g, ''), 10);
          if (!Number.isNaN(wKg) && Number.isFinite(repsNum) && repsNum > 0) {
            totalVolumeKg += wKg * repsNum;
          }
        }
      }

      const overload = computeOverloadStats(
        progress.history[id] || [],
        activeName,
        todayLogs
      );
      if (overload.isPR) {
        prsToday.push({
          name: activeName,
          weightKg: overload.todayMaxWeight,
          deltaKg: overload.prDeltaKg
        });
      }
    });
  });

  return {
    dayLabel: day.label,
    dayTitle: day.title,
    doneSets,
    totalSets,
    totalVolumeKg: Math.round(totalVolumeKg),
    exercisesDone,
    totalExercises,
    prsToday
  };
}

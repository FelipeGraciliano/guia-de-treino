import type { DayKey, Exercise, ExerciseKnowledgeItem } from '../types/workout';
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

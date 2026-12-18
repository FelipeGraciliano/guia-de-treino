import type { DayKey, WorkoutPlan } from '../types/workout';
import { DIVISION_INFO } from './divisionInfo';
import { PLANS_PART as REC_PLANS } from './plans/recPlans';
import { PLANS_PART as CORE_PLANS } from './plans/corePlans';
import { PLANS_PART as UTILITY_PLANS } from './plans/utilityPlans';
import { PLANS_PART as ALT_PLANS } from './plans/altPlans';

export const PLANS: Record<string, WorkoutPlan> = {
  ...REC_PLANS,
  ...CORE_PLANS,
  ...UTILITY_PLANS,
  ...ALT_PLANS
};

export const WEEK_ORDER: DayKey[] = ['seg', 'ter', 'qua', 'qui', 'sex'];
export const WEEK_NAME: Record<DayKey, string> = {
  seg: 'Segunda',
  ter: 'Terça',
  qua: 'Quarta',
  qui: 'Quinta',
  sex: 'Sexta'
};

export const CATEGORY_LABELS: Record<string, string> = {
  all: 'Todas as Estratégias',
  REC: '⭐ Recomendado (Felipe)',
  A: '🎯 5 Dias (Foco Principal)',
  UTIL: '🚨 Pouco Tempo (3-4d)',
  ALT: '🔄 Divisões Alternativas'
};

function applyDivisionInfo() {
  const seenNames = <T extends { division?: string }>(arr: T[]) => {
    const s = new Set<string>();
    return arr.filter((d) => {
      if (!d.division || s.has(d.division)) return false;
      s.add(d.division);
      return true;
    });
  };

  Object.keys(PLANS).forEach((planKey) => {
    const p = PLANS[planKey];
    const info = DIVISION_INFO[planKey];
    if (info?.days) {
      (Object.keys(info.days) as DayKey[]).forEach((dayKey) => {
        const day = p.days[dayKey];
        const tuple = info.days?.[dayKey];
        if (day && tuple) {
          day.division = tuple[0];
          day.muscles = tuple[1];
        }
      });
    }
    const days = Object.values(p.days).filter((d): d is NonNullable<typeof d> => Boolean(d));
    const withDiv = days.filter((d) => d.division);
    const byName = seenNames(withDiv);
    const flowSeen = new Set<string>();
    const flow = withDiv.filter((d) => {
      const k = `${d.division}|${d.muscles}`;
      if (flowSeen.has(k)) return false;
      flowSeen.add(k);
      return true;
    });
    p.division = info?.division || byName.map((d) => d.division).join(' / ');
    p.divisionMuscles = info?.muscles || flow.map((d) => d.muscles).join(' → ');
    p.divisionDescription = info?.description || '';
  });
}

applyDivisionInfo();

export function normSearch(s: unknown): string {
  return String(s == null ? '' : s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s*\+\s*/g, '+')
    .replace(/\s+/g, ' ')
    .trim();
}

export function planMatchesFilter(planKey: string, filter: string): boolean {
  if (filter === 'all') return true;
  const p = PLANS[planKey];
  if (!p) return false;
  if (filter === 'REC') return planKey === 'rec' || planKey === 'rec_pump';
  if (filter === 'A') return planKey === 'rec' || planKey === 'rec_pump' || p.category === 'A';
  return p.category === filter;
}

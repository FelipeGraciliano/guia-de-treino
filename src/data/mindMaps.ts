import type { DayKey, MindMap, MindMapView } from '../types/workout';
import { PLANS } from './plans';
import { PATTERN_META, PHOTO_MAP, RAW_MIND_MAPS } from './mindMapsRaw';

export { PATTERN_META, PHOTO_MAP };

export const VIEW_NAME: Record<MindMapView, string> = {
  top: 'Superior (de cima)',
  front: 'Frontal (de frente)',
  back: 'Costas (de trás)',
  side: 'Lateral (de lado)'
};

export const DAY_LABEL: Record<DayKey, string> = {
  seg: 'Segunda',
  ter: 'Terça',
  qua: 'Quarta',
  qui: 'Quinta',
  sex: 'Sexta'
};

export function mmNorm(s: unknown): string {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/°/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

export const MIND_MAPS: MindMap[] = RAW_MIND_MAPS.map((r) => {
  const defaultDays = (r[2] ? r[2].split(' ').filter(Boolean) : []) as DayKey[];
  return {
    id: r[0],
    name: r[1],
    defaultDays,
    days: [...defaultDays],
    altDays: [],
    group: r[3],
    pattern: r[4],
    primary: r[5].split(';'),
    secondary: r[6].split(';'),
    stabilizers: r[7].split(';'),
    joint: r[8],
    plane: r[9],
    steps: r[10].split('|'),
    errors: r[11].split(';'),
    tip: r[12],
    change: r[13],
    aliases: (r[14] || '').split('|').filter(Boolean)
  };
});

export const BY_KEY: Record<string, MindMap> = {};
MIND_MAPS.forEach((m) => {
  BY_KEY[mmNorm(m.name)] = m;
  BY_KEY[m.id] = m;
  m.aliases.forEach((a) => {
    const key = mmNorm(a);
    if (!BY_KEY[key]) BY_KEY[key] = m;
  });
});

function conflictCheck(queryNorm: string, map: MindMap): boolean {
  if (queryNorm.includes('panturrilha') && map.group !== 'Pernas') return true;
  if (queryNorm.includes('panturrilha') && !map.id.includes('panturrilha')) return true;
  if (queryNorm.includes('crucifixo inverso') && map.id !== 'crucifixo-inverso') return true;
  if (queryNorm.includes('abdominal') && map.group !== 'Abdômen') return true;
  if (queryNorm.includes('triceps') && map.group !== 'Tríceps') return true;
  if (queryNorm.includes('rosca') && map.group !== 'Bíceps') return true;
  return false;
}

export function findMindMap(nameOrId: string): MindMap | null {
  if (!nameOrId) return null;
  if (BY_KEY[nameOrId]) return BY_KEY[nameOrId];
  const n = mmNorm(nameOrId);
  if (BY_KEY[n]) return BY_KEY[n];
  let best: { map: MindMap; len: number } | null = null;
  MIND_MAPS.forEach((m) => {
    if (conflictCheck(n, m)) return;
    [m.name, ...m.aliases].forEach((c) => {
      const cn = mmNorm(c);
      if (cn.split(' ').length >= 2 && (n.includes(cn) || cn.includes(n))) {
        if (!best || cn.length > best.len) best = { map: m, len: cn.length };
      }
    });
  });
  return best ? (best as { map: MindMap; len: number }).map : null;
}

export function photoPaths(m: MindMap): [string, string] | null {
  const folder = PHOTO_MAP[m.id];
  if (!folder) return null;
  const base = import.meta.env.BASE_URL || '/';
  return [`${base}assets/exercises/${folder}/0.jpg`, `${base}assets/exercises/${folder}/1.jpg`];
}

export function computeSyncedDays(planKey: string): Record<string, { days: DayKey[]; altDays: DayKey[] }> {
  const ORDER: DayKey[] = ['seg', 'ter', 'qua', 'qui', 'sex'];
  const result: Record<string, { days: DayKey[]; altDays: DayKey[] }> = {};
  MIND_MAPS.forEach((m) => {
    result[m.id] = { days: [], altDays: [] };
  });

  const plan = PLANS[planKey] || PLANS.rec;
  if (!plan) return result;

  (Object.keys(plan.days) as DayKey[]).forEach((dk) => {
    const day = plan.days[dk];
    if (!day) return;
    day.groups.forEach((g) => {
      g.exercises.forEach((ex) => {
        const mainMap = findMindMap(ex.name);
        if (mainMap && !result[mainMap.id].days.includes(dk)) {
          result[mainMap.id].days.push(dk);
        }
        (ex.alts || []).forEach((altName) => {
          const altMap = findMindMap(altName);
          if (
            altMap &&
            altMap !== mainMap &&
            !result[altMap.id].days.includes(dk) &&
            !result[altMap.id].altDays.includes(dk)
          ) {
            result[altMap.id].altDays.push(dk);
          }
        });
      });
    });
  });

  Object.values(result).forEach((entry) => {
    entry.days.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
    entry.altDays.sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  });

  return result;
}

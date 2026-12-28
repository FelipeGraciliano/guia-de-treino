import type { DayKey, WeightLogEntry, WorkoutProgress } from '../types/workout';
import { MEAL_LABELS, parseValidMealSlot, type FoodItem, type MealSlot } from '../data/foods';
import { PLANS } from '../data/plans';
import {
  computeOverloadStats,
  computeWeeklySummary,
  exId,
  isAnchorExercise,
  setsCountFromScheme,
  todayStr
} from './exerciseHelpers';
import { buildDeficitCoachAdvice, parseMealTextOffline } from './dietAssistant';

const GEMINI_KEY_STORAGE = 'diet_gemini_api_key';
const GEMINI_MODEL_STORAGE = 'diet_gemini_model';
const GEMINI_RESOLVED_MODEL_STORAGE = 'diet_gemini_resolved_model';
const DEFAULT_GEMINI_MODEL = 'auto';

export type CoachAction =
  | {
      type: 'log-meal';
      label: string;
      meal: MealSlot;
      items: Array<{
        name: string;
        amount: number;
        unit: 'g' | 'ml' | 'un';
        kcal: number;
        protein: number;
        carbs: number;
        fat: number;
      }>;
    }
  | {
      type: 'replace-meal-slot';
      label: string;
      meal: MealSlot;
      items: Array<{
        name: string;
        amount: number;
        unit: 'g' | 'ml' | 'un';
        kcal: number;
        protein: number;
        carbs: number;
        fat: number;
      }>;
    }
  | {
      type: 'remove-meal-entries';
      label: string;
      entryIds: string[];
    }
  | {
      type: 'swap-exercise';
      label: string;
      planKey: string;
      dayKey: DayKey;
      gi: number;
      ei: number;
      variantIdx: number;
      variantName: string;
    }
  | {
      type: 'update-diet-goals';
      label: string;
      calories: number;
      protein: number;
    };

export interface CoachChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  mode?: 'gemini' | 'offline';
  hasImage?: boolean;
  status?: 'sent' | 'failed';
  errorDetail?: string;
  actions?: CoachAction[];
  appliedActionIndices?: number[];
}

export interface CoachDietSnapshot {
  weight: number;
  targetWeight: number;
  height: number;
  bmr: number;
  tdee: number;
  targetCals: number;
  mode: 'deficit' | 'maintenance';
  customDeficit: number;
  protTarget: number;
  carbTarget: number;
  fatTarget: number;
  dayTotals: { kcal: number; protein: number; carbs: number; fat: number };
  dayEntriesSummary: string[];
  weeklyAccumulatedBalance: number;
  weeklyLoggedDays: number;
  weeklyAvgKcal: number;
  weeklyAvgProtein: number;
  recentWeights?: WeightLogEntry[];
  weightDeltaKg?: number;
  waterMl?: number;
  waterTargetMl?: number;
}

export interface CoachWorkoutSnapshot {
  currentPlan: string;
  currentDay: DayKey;
  progress: WorkoutProgress;
}

export function getStoredGeminiKey(): string {
  try {
    return localStorage.getItem(GEMINI_KEY_STORAGE) || '';
  } catch {
    return '';
  }
}

export function setStoredGeminiKey(key: string) {
  try {
    const clean = key.trim();
    if (clean) localStorage.setItem(GEMINI_KEY_STORAGE, clean);
    else localStorage.removeItem(GEMINI_KEY_STORAGE);
  } catch {
    /* ignore */
  }
}

export function getStoredGeminiModel(): string {
  try {
    return localStorage.getItem(GEMINI_MODEL_STORAGE) || DEFAULT_GEMINI_MODEL;
  } catch {
    return DEFAULT_GEMINI_MODEL;
  }
}

export function setStoredGeminiModel(model: string) {
  try {
    const clean = model.trim() || DEFAULT_GEMINI_MODEL;
    localStorage.setItem(GEMINI_MODEL_STORAGE, clean);
    localStorage.removeItem(GEMINI_RESOLVED_MODEL_STORAGE);
  } catch {
    /* ignore */
  }
}

function scoreGeminiModel(id: string): number {
  const lower = id.toLowerCase();
  if (/embed|imagen|veo|tts|audio|live|aqa|robotics|computer-use/i.test(lower)) return -1000;
  let score = 0;

  const verMatch = lower.match(/gemini-(\d+(?:\.\d+)?)/);
  if (verMatch) {
    score += Math.round(parseFloat(verMatch[1]) * 100);
  }
  if (lower.includes('flash')) score += 60;
  if (lower.includes('pro')) score += 30;
  if (lower.includes('lite')) score += 10;
  if (lower.includes('exp') || lower.includes('preview')) score -= 25;
  if (lower === 'gemini-3.5-flash-lite') score += 50;
  return score;
}

export async function discoverCandidateGeminiModels(apiKey: string): Promise<string[]> {
  const listUrl = `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(apiKey.trim())}`;
  const res = await fetch(listUrl);
  if (!res.ok) {
    let apiErr = '';
    try {
      const errJson = await res.json();
      apiErr = errJson?.error?.message || '';
    } catch {
      /* ignore */
    }
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      throw new Error('Chave do Gemini inválida ou sem permissão. Confira sua API Key.');
    }
    throw new Error(apiErr || `Não foi possível listar modelos Gemini (${res.status}).`);
  }

  const data = (await res.json()) as {
    models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
  };

  const candidates = (data.models || [])
    .filter(
      (m) =>
        m.name?.startsWith('models/gemini-') &&
        Array.isArray(m.supportedGenerationMethods) &&
        m.supportedGenerationMethods.includes('generateContent')
    )
    .map((m) => m.name!.replace(/^models\//, ''))
    .filter((id) => scoreGeminiModel(id) > 0)
    .sort((a, b) => scoreGeminiModel(b) - scoreGeminiModel(a));

  if (!candidates.length) {
    throw new Error('Nenhum modelo Gemini compatível foi encontrado para esta API Key.');
  }

  return candidates;
}

function extractSuggestedModelFromError(apiDetail: string): string | null {
  const match = apiDetail.match(/use\s+(?:models\/)?(gemini-[a-z0-9.-]+)/i);
  return match ? match[1] : null;
}

async function resolveTargetModel(apiKey: string, requested?: string): Promise<string> {
  const pref = requested && requested !== 'auto' ? requested : getStoredGeminiModel();
  if (pref && pref !== 'auto') return pref;

  try {
    const cached = localStorage.getItem(GEMINI_RESOLVED_MODEL_STORAGE);
    if (cached) return cached;
  } catch {
    /* ignore */
  }

  const candidates = await discoverCandidateGeminiModels(apiKey);
  const chosen = candidates[0];
  try {
    localStorage.setItem(GEMINI_RESOLVED_MODEL_STORAGE, chosen);
  } catch {
    /* ignore */
  }
  return chosen;
}

async function postGenerateContent(
  apiKey: string,
  model: string,
  body: Record<string, unknown>
): Promise<Response> {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
}

async function readApiErrorMessage(res: Response): Promise<string> {
  try {
    const errJson = await res.json();
    return errJson?.error?.message || '';
  } catch {
    return '';
  }
}

export async function callGeminiGenerateContent(params: {
  apiKey: string;
  model?: string;
  contents: Array<{
    role?: 'user' | 'model';
    parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }>;
  }>;
  systemInstruction?: string;
  responseMimeType?: string;
  temperature?: number;
}): Promise<string> {
  const body: Record<string, unknown> = {
    contents: params.contents,
    generationConfig: {
      temperature: params.temperature ?? 0.35,
      ...(params.responseMimeType ? { responseMimeType: params.responseMimeType } : {})
    }
  };

  if (params.systemInstruction) {
    body.systemInstruction = { parts: [{ text: params.systemInstruction }] };
  }

  let model = await resolveTargetModel(params.apiKey, params.model);
  let res = await postGenerateContent(params.apiKey, model, body);
  let apiDetail = '';

  // Se o modelo selecionado/antigo deu 404, usa a sugestão da própria API ou testa os candidatos ativos
  if (res.status === 404) {
    apiDetail = await readApiErrorMessage(res);
    try {
      localStorage.removeItem(GEMINI_RESOLVED_MODEL_STORAGE);
    } catch {
      /* ignore */
    }

    const tried = new Set<string>([model]);
    const hinted = extractSuggestedModelFromError(apiDetail);
    let listCandidates: string[] = [];
    try {
      listCandidates = await discoverCandidateGeminiModels(params.apiKey);
    } catch {
      /* ignore */
    }

    const retryQueue = [
      ...(hinted ? [hinted] : []),
      'gemini-3.5-flash-lite',
      ...listCandidates
    ].filter((c) => c && !tried.has(c));

    for (const candidate of retryQueue.slice(0, 4)) {
      tried.add(candidate);
      model = candidate;
      res = await postGenerateContent(params.apiKey, candidate, body);
      if (res.ok) {
        try {
          localStorage.setItem(GEMINI_RESOLVED_MODEL_STORAGE, candidate);
          localStorage.setItem(GEMINI_MODEL_STORAGE, candidate);
        } catch {
          /* ignore */
        }
        break;
      }
      if (res.status !== 404) break;
    }
  }

  if (!res.ok) {
    if (!apiDetail) apiDetail = await readApiErrorMessage(res);
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      throw new Error(
        apiDetail
          ? `Erro de chave/requisição Gemini: ${apiDetail}`
          : 'Chave do Gemini inválida ou sem permissão. Confira sua API Key.'
      );
    }
    if (res.status === 429) {
      throw new Error('Limite gratuito da API atingido temporariamente. Aguarde alguns segundos.');
    }
    throw new Error(
      apiDetail
        ? `Erro na API Gemini (${res.status} · modelo ${model}): ${apiDetail}`
        : `Erro na API Gemini (${res.status} · modelo ${model}).`
    );
  }

  const data = await res.json();
  const rawText: string | undefined = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText || !rawText.trim()) {
    throw new Error('A IA não retornou resposta legível. Tente reformular.');
  }
  return rawText.trim();
}

export function buildLiveWorkoutStats(workout: CoachWorkoutSnapshot) {
  const plan = PLANS[workout.currentPlan] || PLANS.rec;
  const dayKeys = Object.keys(plan.days) as DayKey[];
  const dayKey = plan.days[workout.currentDay] ? workout.currentDay : dayKeys[0] || 'seg';
  const day = plan.days[dayKey];
  const today = todayStr();

  let totalSets = 0;
  let doneSets = 0;
  const exerciseSummaries: Array<{
    gi: number;
    ei: number;
    activeVariantIdx: number;
    variants: string[];
    name: string;
    scheme: string;
    doneSets: number;
    totalSets: number;
    isAnchor: boolean;
    advanced?: string;
    todayLogsText: string;
    lastSummary: string;
    bestPrevWeight: number;
    isPR: boolean;
  }> = [];

  if (day) {
    day.groups.forEach((g, gi) => {
      g.exercises.forEach((ex, ei) => {
        const id = exId(workout.currentPlan, dayKey, gi, ei);
        const variants = [ex.name, ...(ex.alts || [])];
        const vIdx = workout.progress.selectedVariant[id] || 0;
        const activeName = variants[vIdx] || ex.name;
        const setsTotal = setsCountFromScheme(ex.scheme);
        const savedCheck = workout.progress.checks[id];
        const setsDone =
          savedCheck && savedCheck.date === today && Array.isArray(savedCheck.sets)
            ? savedCheck.sets.slice(0, setsTotal).filter(Boolean).length
            : 0;

        totalSets += setsTotal;
        doneSets += setsDone;

        const todayLogs = Array.from({ length: setsTotal }, (_, si) => {
          return workout.progress.logs[`${id}-set-${si}`] || { weight: '', reps: '' };
        });

        const logsFilled = todayLogs
          .map((l, idx) =>
            l.weight || l.reps ? `S${idx + 1}:${l.weight || '?'}kg×${l.reps || '?'}` : ''
          )
          .filter(Boolean)
          .join(', ');

        const overload = computeOverloadStats(
          workout.progress.history[id] || [],
          activeName,
          todayLogs
        );

        exerciseSummaries.push({
          gi,
          ei,
          activeVariantIdx: vIdx,
          variants,
          name: activeName,
          scheme: ex.scheme,
          doneSets: setsDone,
          totalSets: setsTotal,
          isAnchor: isAnchorExercise(ex, gi, ei),
          advanced: ex.advanced,
          todayLogsText: logsFilled,
          lastSummary: overload.hasPrevious ? `${overload.lastSummary} (${overload.lastDate})` : '',
          bestPrevWeight: overload.bestPrevWeight,
          isPR: overload.isPR
        });
      });
    });
  }

  const weeklyVolume = computeWeeklySummary(workout.currentPlan);

  return {
    planKey: workout.currentPlan,
    planLabel: plan.label,
    planDesc: plan.desc,
    division: plan.division || '',
    foco: plan.meta?.foco || '',
    dayKey,
    dayLabel: day?.label || dayKey,
    dayTitle: day?.title || '',
    dayMuscles: day?.muscles || '',
    totalSets,
    doneSets,
    exerciseSummaries,
    weeklyVolume
  };
}

export function buildLiveAppContextPrompt(
  workout: CoachWorkoutSnapshot,
  diet: CoachDietSnapshot
): string {
  const ws = buildLiveWorkoutStats(workout);
  const volumeStr = Object.entries(ws.weeklyVolume)
    .map(([m, s]) => `${m}: ${s} séries`)
    .join(' | ');

  const exercisesText = ws.exerciseSummaries.length
    ? ws.exerciseSummaries
        .map((e, idx) => {
          const altsStr = e.variants.map((v, vi) => `${vi}:${v}`).join(' | ');
          const parts = [
            `${idx + 1}. [gi=${e.gi}, ei=${e.ei}, ativo=${e.activeVariantIdx}] ${e.name} (${e.scheme}, ${e.doneSets}/${e.totalSets} feitas)`
          ];
          if (e.isAnchor) parts.push(`[📌 ÂNCORA 8sem]`);
          if (e.advanced) parts.push(`[Técnica: ${e.advanced}]`);
          if (e.todayLogsText) parts.push(`Hoje: ${e.todayLogsText}`);
          if (e.lastSummary) parts.push(`Última: ${e.lastSummary}`);
          if (e.bestPrevWeight > 0) parts.push(`Recorde anterior: ${e.bestPrevWeight}kg`);
          if (e.isPR) parts.push(`🏆 PR HOJE!`);
          parts.push(`Variações=[${altsStr}]`);
          return parts.join(' · ');
        })
        .join('\n')
    : 'Nenhum exercício carregado neste dia.';

  const dietItemsText = diet.dayEntriesSummary.length
    ? diet.dayEntriesSummary.join(' | ')
    : 'Nenhum alimento lançado ainda hoje.';

  const weightsText = diet.recentWeights?.length
    ? diet.recentWeights
        .slice(-5)
        .map((w) => `${w.date}:${w.weight}kg`)
        .join(', ') +
      (diet.recentWeights.length >= 2 ? ` (variação: ${diet.weightDeltaKg || 0} kg)` : '')
    : 'Sem pesagens históricas registradas ainda.';

  return `DADOS AO VIVO DO FELIPE NESTE MOMENTO:

[PERFIL & DIETA]
- Peso atual: ${diet.weight} kg | Altura: ${diet.height} cm | Peso alvo: ${diet.targetWeight} kg
- Histórico recente na balança: ${weightsText}
- TMB: ${diet.bmr} kcal | GCD (Manutenção): ${diet.tdee} kcal
- Modo atual: ${diet.mode === 'deficit' ? `Déficit (-${diet.customDeficit} kcal/dia)` : 'Manutenção'} -> Meta diária: ${diet.targetCals} kcal
- Metas de macros: Proteína ${diet.protTarget}g | Carboidrato ${diet.carbTarget}g | Gordura ${diet.fatTarget}g
- Consumido HOJE: ${diet.dayTotals.kcal} kcal (P: ${diet.dayTotals.protein}g, C: ${diet.dayTotals.carbs}g, G: ${diet.dayTotals.fat}g)
- Água hoje: ${((diet.waterMl || 0) / 1000).toFixed(2)}L / ${((diet.waterTargetMl || 3500) / 1000).toFixed(1)}L
- Saldo de hoje vs Manutenção (GCD): ${diet.dayTotals.kcal - diet.tdee} kcal | Restante para meta: ${diet.targetCals - diet.dayTotals.kcal} kcal
- Refeições de hoje: ${dietItemsText}
- Semana (últimos 7 dias, ${diet.weeklyLoggedDays}/7 preenchidos): saldo acumulado ${diet.weeklyAccumulatedBalance} kcal | média ${diet.weeklyAvgKcal} kcal/dia e ${diet.weeklyAvgProtein}g prot/dia

[TREINO ATUAL (planKey=${ws.planKey}, dayKey=${ws.dayKey})]
- Plano ativo: ${ws.planLabel} (${ws.division}) — ${ws.planDesc}
- Foco estético: ${ws.foco || 'Hipertrofia estética'}
- Volume semanal do plano: ${volumeStr}
- Dia aberto agora: ${ws.dayLabel} (${ws.dayTitle}) — Músculos: ${ws.dayMuscles}
- Progresso de hoje: ${ws.doneSets}/${ws.totalSets} séries concluídas
- Exercícios do dia:
${exercisesText}`;
}

function parseActionFoodItems(rawItems: unknown[]) {
  return rawItems
    .filter((it) => it && typeof (it as Record<string, unknown>).name === 'string')
    .map((it) => {
      const obj = it as Record<string, unknown>;
      return {
        name: String(obj.name).trim(),
        amount: Math.max(0.1, Number(obj.amount) || 1),
        unit: (obj.unit === 'ml' || obj.unit === 'un' ? obj.unit : 'g') as 'g' | 'ml' | 'un',
        kcal: Math.max(0, Math.round(Number(obj.kcal) || 0)),
        protein: Math.max(0, Math.round((Number(obj.protein) || 0) * 10) / 10),
        carbs: Math.max(0, Math.round((Number(obj.carbs) || 0) * 10) / 10),
        fat: Math.max(0, Math.round((Number(obj.fat) || 0) * 10) / 10)
      };
    });
}

function sanitizeCoachActions(rawList: unknown): CoachAction[] {
  if (!Array.isArray(rawList)) return [];
  const actions: CoachAction[] = [];

  for (const raw of rawList) {
    if (!raw || typeof raw !== 'object') continue;
    const item = raw as Record<string, unknown>;

    if (item.type === 'log-meal' && Array.isArray(item.items) && item.items.length) {
      const meal: MealSlot = parseValidMealSlot(item.meal) || 'almoco';
      const parsedItems = parseActionFoodItems(item.items);
      if (parsedItems.length) {
        actions.push({
          type: 'log-meal',
          label:
            typeof item.label === 'string' && item.label.trim()
              ? item.label.trim()
              : `+ Lançar em ${MEAL_LABELS[meal]}`,
          meal,
          items: parsedItems
        });
      }
    } else if (item.type === 'replace-meal-slot' && Array.isArray(item.items)) {
      const meal: MealSlot = parseValidMealSlot(item.meal) || 'janta';
      const parsedItems = parseActionFoodItems(item.items);
      actions.push({
        type: 'replace-meal-slot',
        label:
          typeof item.label === 'string' && item.label.trim()
            ? item.label.trim()
            : `✏️ Atualizar ${MEAL_LABELS[meal]}`,
        meal,
        items: parsedItems
      });
    } else if (item.type === 'remove-meal-entries' && Array.isArray(item.entryIds)) {
      const entryIds = item.entryIds.filter((id): id is string => typeof id === 'string' && Boolean(id));
      if (entryIds.length) {
        actions.push({
          type: 'remove-meal-entries',
          label:
            typeof item.label === 'string' && item.label.trim()
              ? item.label.trim()
              : `🗑️ Remover ${entryIds.length} item(ns) do Diário`,
          entryIds
        });
      }
    } else if (
      item.type === 'swap-exercise' &&
      typeof item.planKey === 'string' &&
      typeof item.dayKey === 'string'
    ) {
      const gi = Number(item.gi);
      const ei = Number(item.ei);
      const variantIdx = Number(item.variantIdx);
      if (Number.isInteger(gi) && Number.isInteger(ei) && Number.isInteger(variantIdx) && variantIdx >= 0) {
        actions.push({
          type: 'swap-exercise',
          label:
            typeof item.label === 'string' && item.label.trim()
              ? item.label.trim()
              : `🔁 Trocar para ${String(item.variantName || 'opção sugerida')}`,
          planKey: item.planKey,
          dayKey: item.dayKey as DayKey,
          gi,
          ei,
          variantIdx,
          variantName: String(item.variantName || 'Substituto')
        });
      }
    } else if (item.type === 'update-diet-goals') {
      const calories = Math.round(Number(item.calories) || 0);
      const protein = Math.round(Number(item.protein) || 0);
      if (calories >= 1200 && protein >= 60) {
        actions.push({
          type: 'update-diet-goals',
          label:
            typeof item.label === 'string' && item.label.trim()
              ? item.label.trim()
              : `🎯 Aplicar meta (${calories} kcal · ${protein}g P)`,
          calories,
          protein
        });
      }
    }
  }
  return actions.slice(0, 3);
}

export function extractCoachActions(rawText: string): { text: string; actions: CoachAction[] } {
  const regex = /```coach_action\s*([\s\S]*?)```/i;
  const match = rawText.match(regex);
  if (!match) return { text: rawText.trim(), actions: [] };

  let actions: CoachAction[] = [];
  try {
    actions = sanitizeCoachActions(JSON.parse(match[1].trim()));
  } catch {
    actions = [];
  }

  const cleanText = rawText.replace(regex, '').trim();
  return { text: cleanText, actions };
}

export async function askCoachWithGemini(params: {
  apiKey: string;
  model?: string;
  history: CoachChatMessage[];
  userText: string;
  imageBase64?: string;
  imageMimeType?: string;
  workout: CoachWorkoutSnapshot;
  diet: CoachDietSnapshot;
}): Promise<{ text: string; actions: CoachAction[] }> {
  const contextBlock = buildLiveAppContextPrompt(params.workout, params.diet);

  const systemInstruction = `Você é o Coach Pessoal completo do Felipe (Personal Trainer especialista em biomecânica/hipertrofia + Nutricionista Esportivo) integrado dentro do app dele.
Responda sempre em português brasileiro claro, direto, motivador e prático.
Use os dados reais abaixo (treinos, cargas, histórico, déficit calórico, macros e semana) para dar respostas personalizadas com números concretos.
IMPORTANTE SOBRE A DIETA E ROTINA DO FELIPE:
- Ele **treina de manhã**! Portanto a ordem natural do dia dele costuma começar com "pre_treino" / "cafe" / "pos_treino" antes do "almoco", seguindo para "lanche" (ex.: lanche proteico) e "janta" (opcional).
- A rotina de refeições dele NÃO é fixa: ele pode usar "pre_treino", "cafe", "pos_treino", "almoco", "lanche" e "janta" livremente.
- Muitas vezes ele bate a meta em 3 refeições, pula a janta fazendo um lanche proteico ou concentra mais carboidratos de manhã (pré/pós-treino). Nunca force 4 refeições se ele já bateu os macros.
- Ele costuma pesar cada alimento na balança e te passar os pesos aqui no chat para você calcular kcal/P/C/G e manter o Diário sincronizado!

AÇÕES EXECUTÁVEIS NO APP (OBRIGATÓRIO QUANDO HOUVER ALTERAÇÃO DE DIETA/TREINO):
Sempre que o Felipe:
1) Relatar ou pesar alimentos que comeu (ex.: "pesei 180g frango e 120g arroz", "no pós treino mandei whey...", "almocei..."): calcule os macros item a item e INCLUA \`\`\`coach_action com "log-meal" no final! (Se ele disse "pesei X" no contexto de lançamento real, gere o "log-meal"; só NÃO gere se ele perguntar hipoteticamente "e se eu comer...?").
2) Pedir para corrigir, substituir ou remover algo já lançado hoje (use os "id=..." listados em Refeições de hoje!): use "replace-meal-slot" (para trocar todos os itens de uma refeição) ou "remove-meal-entries" (para apagar itens específicos por id, podendo combinar com "log-meal" se mudou um peso).
3) Pedir para trocar variação de exercício do treino de hoje: use "swap-exercise".
4) Pedir para ajustar meta diária de kcal/proteína: use "update-diet-goals".

Formato exato do bloco final \`\`\`coach_action (array JSON):
- Adicionar refeição ("cafe" | "almoco" | "pre_treino" | "pos_treino" | "lanche" | "janta"): {"type":"log-meal","label":"+ Lançar no Pós-Treino","meal":"pos_treino","items":[{"name":"Frango grelhado","amount":180,"unit":"g","kcal":279,"protein":55.8,"carbs":0,"fat":5.4}]}
- Substituir uma refeição inteira (ex.: trocar janta por lanche proteico): {"type":"replace-meal-slot","label":"✏️ Atualizar Janta","meal":"janta","items":[...]}
- Remover itens lançados (use os IDs exatos listados em Refeições de hoje): {"type":"remove-meal-entries","label":"🗑️ Remover item","entryIds":["1766..."]}
- Trocar variação do exercício: {"type":"swap-exercise","label":"🔁 Trocar para Supino Reto Máquina","planKey":"rec","dayKey":"seg","gi":0,"ei":0,"variantIdx":1,"variantName":"Supino Reto Máquina"}
- Ajustar meta manual: {"type":"update-diet-goals","label":"🎯 Aplicar 1900 kcal · 150g P","calories":1900,"protein":150}

${contextBlock}`;

  const recent = params.history.slice(-8);
  const contents: Array<{
    role?: 'user' | 'model';
    parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }>;
  }> = recent.map((m) => ({
    role: m.role === 'user' ? 'user' : 'model',
    parts: [{ text: m.text }]
  }));

  const currentParts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [
    { text: params.userText.trim() || 'Analise esta imagem dentro do meu contexto atual de treino e dieta.' }
  ];
  if (params.imageBase64 && params.imageMimeType) {
    currentParts.push({
      inline_data: {
        mime_type: params.imageMimeType,
        data: params.imageBase64
      }
    });
  }
  contents.push({ role: 'user', parts: currentParts });

  const raw = await callGeminiGenerateContent({
    apiKey: params.apiKey,
    model: params.model,
    systemInstruction,
    contents,
    temperature: 0.45
  });
  return extractCoachActions(raw);
}

export function buildOfflineCoachReply(
  question: string,
  workout: CoachWorkoutSnapshot,
  diet: CoachDietSnapshot,
  allFoods: FoodItem[] = []
): { text: string; actions: CoachAction[] } {
  const q = question.toLowerCase();
  const ws = buildLiveWorkoutStats(workout);
  const dietAdvice = buildDeficitCoachAdvice({
    tdee: diet.tdee,
    targetCals: diet.targetCals,
    customDeficit: diet.customDeficit,
    dayTotals: diet.dayTotals,
    protTarget: diet.protTarget,
    weeklyAccumulatedBalance: diet.weeklyAccumulatedBalance,
    weeklyLoggedDays: diet.weeklyLoggedDays
  });

  const actions: CoachAction[] = [];
  if (allFoods.length) {
    const parsedFood = parseMealTextOffline(question, allFoods);
    if (parsedFood.matched.length) {
      const targetMeal = parsedFood.detectedMeal || 'almoco';
      actions.push({
        type: 'log-meal',
        label: `+ Lançar em ${MEAL_LABELS[targetMeal]} (${parsedFood.totals.kcal} kcal)`,
        meal: targetMeal,
        items: parsedFood.matched.map((m) => ({
          name: m.food.name,
          amount: m.amount,
          unit: m.unit,
          kcal: m.kcal,
          protein: m.protein,
          carbs: m.carbs,
          fat: m.fat
        }))
      });
    }
  }

  const asksDiet =
    /(dieta|deficit|déficit|caloria|kcal|comer|comida|proteina|proteína|carbo|macro|peso|emagrec|secar|semana|almoco|almoço|janta|cafe|café)/i.test(
      q
    );
  const asksWorkout =
    /(treino|serie|série|carga|peso|pr|recorde|exercicio|exercício|aparelho|substit|peito|costas|ombro|biceps|bíceps|triceps|tríceps|perna|descanso|volume)/i.test(
      q
    );

  const lines: string[] = [];

  if (actions.length && actions[0].type === 'log-meal') {
    const logAct = actions[0];
    lines.push(`🍽️ **Alimentos identificados no texto (${logAct.items.length}):**`);
    logAct.items.forEach((it) => {
      lines.push(`• ${it.name} (${it.amount}${it.unit}): ${it.kcal} kcal · P ${it.protein}g`);
    });
    lines.push(`Toque no botão abaixo para lançar direto no seu Diário!`);
    lines.push('');
  }

  if (asksWorkout || (!asksDiet && !actions.length)) {
    lines.push(`🏋️ **Resumo do Treino (${ws.planLabel} — ${ws.dayLabel}):**`);
    lines.push(
      `• Hoje: **${ws.dayTitle}** (${ws.doneSets}/${ws.totalSets} séries concluídas).`
    );

    const prs = ws.exerciseSummaries.filter((e) => e.isPR);
    if (prs.length) {
      lines.push(`• 🏆 **Recorde batido hoje:** ${prs.map((p) => p.name).join(', ')}!`);
    }

    const withHistory = ws.exerciseSummaries.filter((e) => e.lastSummary);
    if (withHistory.length) {
      lines.push(
        `• 📌 **Referências anteriores para progressão:**\n${withHistory
          .slice(0, 4)
          .map((e) => `  - ${e.name}: última ${e.lastSummary}${e.bestPrevWeight ? ` (PR: ${e.bestPrevWeight}kg)` : ''}`)
          .join('\n')}`
      );
      lines.push(
        `• 💡 Dica de sobrecarga: se bateu o teto de repetições em todas as séries da última sessão, suba 1–2 kg hoje (ou tente +1 repetição mantendo a cadência).`
      );
    } else {
      lines.push(
        `• 💡 Registre suas cargas e repetições nos cards de hoje para eu calcular seus próximos aumentos de peso e PRs!`
      );
    }
  }

  if (asksDiet || !asksWorkout) {
    if (lines.length) lines.push('');
    lines.push(`🥗 **Resumo de Dieta & Déficit:**`);
    lines.push(`• **${dietAdvice.headline}**`);
    lines.push(`• ${dietAdvice.dailyAnalysis}`);
    lines.push(`• 💡 ${dietAdvice.mealSuggestion}`);
    lines.push(`• 📅 ${dietAdvice.weeklyAnalysis}`);
  }

  lines.push(
    `\n✨ *Modo Offline ativo: conecte sua chave gratuita em **⚙️ Key** para estimar pratos livres, fotos e sugestões personalizadas de treino.*`
  );

  return { text: lines.join('\n'), actions };
}

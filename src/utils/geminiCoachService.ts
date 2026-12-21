import type { DayKey, WorkoutProgress } from '../types/workout';
import { PLANS } from '../data/plans';
import {
  computeOverloadStats,
  computeWeeklySummary,
  exId,
  setsCountFromScheme,
  todayStr
} from './exerciseHelpers';
import { buildDeficitCoachAdvice } from './dietAssistant';

const GEMINI_KEY_STORAGE = 'diet_gemini_api_key';
const GEMINI_MODEL_STORAGE = 'diet_gemini_model';
const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

export interface CoachChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  mode?: 'gemini' | 'offline';
  hasImage?: boolean;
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
    localStorage.setItem(GEMINI_MODEL_STORAGE, model.trim() || DEFAULT_GEMINI_MODEL);
  } catch {
    /* ignore */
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
  const model = params.model || getStoredGeminiModel();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(params.apiKey.trim())}`;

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

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });

  if (!res.ok) {
    if (res.status === 400 || res.status === 401 || res.status === 403) {
      throw new Error('Chave do Gemini inválida ou sem permissão. Confira sua API Key.');
    }
    if (res.status === 429) {
      throw new Error('Limite gratuito da API atingido temporariamente. Aguarde alguns segundos.');
    }
    throw new Error(`Erro na API Gemini (${res.status}).`);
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
    name: string;
    scheme: string;
    doneSets: number;
    totalSets: number;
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
          name: activeName,
          scheme: ex.scheme,
          doneSets: setsDone,
          totalSets: setsTotal,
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
          const parts = [
            `${idx + 1}. ${e.name} (${e.scheme}, ${e.doneSets}/${e.totalSets} feitas)`
          ];
          if (e.advanced) parts.push(`[Técnica: ${e.advanced}]`);
          if (e.todayLogsText) parts.push(`Hoje: ${e.todayLogsText}`);
          if (e.lastSummary) parts.push(`Última: ${e.lastSummary}`);
          if (e.bestPrevWeight > 0) parts.push(`Recorde anterior: ${e.bestPrevWeight}kg`);
          if (e.isPR) parts.push(`🏆 PR HOJE!`);
          return parts.join(' · ');
        })
        .join('\n')
    : 'Nenhum exercício carregado neste dia.';

  const dietItemsText = diet.dayEntriesSummary.length
    ? diet.dayEntriesSummary.join(' | ')
    : 'Nenhum alimento lançado ainda hoje.';

  return `DADOS AO VIVO DO FELIPE NESTE MOMENTO:

[PERFIL & DIETA]
- Peso atual: ${diet.weight} kg | Altura: ${diet.height} cm | Peso alvo: ${diet.targetWeight} kg
- TMB: ${diet.bmr} kcal | GCD (Manutenção): ${diet.tdee} kcal
- Modo atual: ${diet.mode === 'deficit' ? `Déficit (-${diet.customDeficit} kcal/dia)` : 'Manutenção'} -> Meta diária: ${diet.targetCals} kcal
- Metas de macros: Proteína ${diet.protTarget}g | Carboidrato ${diet.carbTarget}g | Gordura ${diet.fatTarget}g
- Consumido HOJE: ${diet.dayTotals.kcal} kcal (P: ${diet.dayTotals.protein}g, C: ${diet.dayTotals.carbs}g, G: ${diet.dayTotals.fat}g)
- Saldo de hoje vs Manutenção (GCD): ${diet.dayTotals.kcal - diet.tdee} kcal | Restante para meta: ${diet.targetCals - diet.dayTotals.kcal} kcal
- Refeições de hoje: ${dietItemsText}
- Semana (últimos 7 dias, ${diet.weeklyLoggedDays}/7 preenchidos): saldo acumulado ${diet.weeklyAccumulatedBalance} kcal | média ${diet.weeklyAvgKcal} kcal/dia e ${diet.weeklyAvgProtein}g prot/dia

[TREINO ATUAL]
- Plano ativo: ${ws.planLabel} (${ws.division}) — ${ws.planDesc}
- Foco estético: ${ws.foco || 'Hipertrofia estética'}
- Volume semanal do plano: ${volumeStr}
- Dia aberto agora: ${ws.dayLabel} (${ws.dayTitle}) — Músculos: ${ws.dayMuscles}
- Progresso de hoje: ${ws.doneSets}/${ws.totalSets} séries concluídas
- Exercícios do dia:
${exercisesText}`;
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
}): Promise<string> {
  const contextBlock = buildLiveAppContextPrompt(params.workout, params.diet);

  const systemInstruction = `Você é o Coach Pessoal completo do Felipe (Personal Trainer especialista em biomecânica/hipertrofia + Nutricionista Esportivo) integrado dentro do app dele.
Responda sempre em português brasileiro claro, direto, motivador e prático.
Use os dados reais abaixo (treinos, cargas, histórico, déficit calórico, macros e semana) para dar respostas personalizadas com números concretos.
Quando sugerir ajustes de carga, substituições de exercícios ou refeições, vá direto ao ponto em tópicos curtos fáceis de ler no celular.

${contextBlock}`;

  const recent = params.history.slice(-8);
  const contents: Array<{
    role: 'user' | 'model';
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

  return callGeminiGenerateContent({
    apiKey: params.apiKey,
    model: params.model,
    systemInstruction,
    contents,
    temperature: 0.45
  });
}

export function buildOfflineCoachReply(
  question: string,
  workout: CoachWorkoutSnapshot,
  diet: CoachDietSnapshot
): string {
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

  const asksDiet =
    /(dieta|deficit|déficit|caloria|kcal|comer|comida|proteina|proteína|carbo|macro|peso|emagrec|secar|semana|almoco|almoço|janta|cafe|café)/i.test(
      q
    );
  const asksWorkout =
    /(treino|serie|série|carga|peso|pr|recorde|exercicio|exercício|aparelho|substit|peito|costas|ombro|biceps|bíceps|triceps|tríceps|perna|descanso|volume)/i.test(
      q
    );

  const lines: string[] = [];

  if (asksWorkout || !asksDiet) {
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
    `\n✨ *Modo Offline ativo: para perguntas livres, planos de refeições personalizados ou análise de fotos, conecte sua chave gratuita do Google Gemini no botão **⚙️ Gemini Key** acima.*`
  );

  return lines.join('\n');
}

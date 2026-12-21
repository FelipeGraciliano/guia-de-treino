import type { MealSlot } from '../data/foods';

const GEMINI_KEY_STORAGE = 'diet_gemini_api_key';
const GEMINI_MODEL_STORAGE = 'diet_gemini_model';
const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

export interface GeminiAnalyzedItem {
  name: string;
  amount: number;
  unit: 'g' | 'ml' | 'un';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface GeminiMealResponse {
  meal?: MealSlot;
  items: GeminiAnalyzedItem[];
  coachTip: string;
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

export async function analyzeMealWithGemini(params: {
  apiKey: string;
  model?: string;
  textPrompt: string;
  imageBase64?: string;
  imageMimeType?: string;
  context: {
    tdee: number;
    targetCals: number;
    consumedKcal: number;
    consumedProt: number;
    targetProt: number;
    weekBalance: number;
  };
}): Promise<GeminiMealResponse> {
  const model = params.model || getStoredGeminiModel();
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(params.apiKey.trim())}`;

  const systemPrompt = `Você é um nutricionista esportivo prático em português brasileiro.
Contexto do usuário hoje:
- GCD (manutenção): ${params.context.tdee} kcal
- Meta de corte hoje: ${params.context.targetCals} kcal
- Já consumido hoje: ${params.context.consumedKcal} kcal e ${params.context.consumedProt}g de proteína (meta ${params.context.targetProt}g)
- Saldo acumulado dos últimos 7 dias: ${params.context.weekBalance} kcal

Tarefa: Analise a refeição descrita pelo usuário (texto e/ou foto do prato). Estime porções realistas em gramas, ml ou unidades e retorne SOMENTE JSON válido no formato:
{
  "meal": "cafe" | "almoco" | "lanche" | "janta" | null,
  "items": [
    { "name": "Nome do alimento em PT-BR", "amount": 150, "unit": "g", "kcal": 230, "protein": 45, "carbs": 0, "fat": 4 }
  ],
  "coachTip": "Dica curta (1-2 frases) explicando o impacto dessa refeição no déficit de hoje."
}
Se o usuário apenas fez uma pergunta de dieta sem citar alimentos para lançar, retorne "items": [] e responda diretamente em "coachTip".`;

  const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [
    {
      text: `${systemPrompt}\n\nEntrada do usuário: "${params.textPrompt.trim() || 'Analise a foto deste prato e estime calorias e macros.'}"`
    }
  ];

  if (params.imageBase64 && params.imageMimeType) {
    parts.push({
      inline_data: {
        mime_type: params.imageMimeType,
        data: params.imageBase64
      }
    });
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: 'application/json'
      }
    })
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
  if (!rawText) {
    throw new Error('A IA não retornou resposta legível. Tente reformular.');
  }

  const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
  const parsed = JSON.parse(cleaned) as Partial<GeminiMealResponse>;

  const safeItems: GeminiAnalyzedItem[] = Array.isArray(parsed.items)
    ? parsed.items
        .filter((it) => it && typeof it.name === 'string')
        .map((it) => ({
          name: it.name.trim(),
          amount: Math.max(0.1, Number(it.amount) || 1),
          unit: it.unit === 'ml' || it.unit === 'un' ? it.unit : 'g',
          kcal: Math.max(0, Math.round(Number(it.kcal) || 0)),
          protein: Math.max(0, Math.round((Number(it.protein) || 0) * 10) / 10),
          carbs: Math.max(0, Math.round((Number(it.carbs) || 0) * 10) / 10),
          fat: Math.max(0, Math.round((Number(it.fat) || 0) * 10) / 10)
        }))
    : [];

  const validMeal: MealSlot | undefined =
    parsed.meal === 'cafe' || parsed.meal === 'almoco' || parsed.meal === 'lanche' || parsed.meal === 'janta'
      ? parsed.meal
      : undefined;

  return {
    meal: validMeal,
    items: safeItems,
    coachTip:
      typeof parsed.coachTip === 'string' && parsed.coachTip.trim()
        ? parsed.coachTip.trim()
        : 'Estimativa gerada pelo Gemini.'
  };
}

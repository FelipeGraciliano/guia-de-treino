import type { MealSlot } from '../data/foods';
import {
  callGeminiGenerateContent,
  getStoredGeminiKey,
  getStoredGeminiModel,
  setStoredGeminiKey,
  setStoredGeminiModel
} from './geminiCoachService';

export {
  getStoredGeminiKey,
  setStoredGeminiKey,
  getStoredGeminiModel,
  setStoredGeminiModel
};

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

  const rawText = await callGeminiGenerateContent({
    apiKey: params.apiKey,
    model: params.model,
    contents: [{ role: 'user', parts }],
    responseMimeType: 'application/json',
    temperature: 0.2
  });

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

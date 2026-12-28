export type FoodCategory = 'proteina' | 'carbo' | 'gordura' | 'laticinio' | 'fruta' | 'custom';

export interface FoodItem {
  id: string;
  name: string;
  category: FoodCategory;
  /** Porção base (ex: 100 para g/ml, ou 1 para unidade) */
  baseAmount: number;
  unit: 'g' | 'ml' | 'un';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
  note?: string;
}

export type MealSlot =
  | 'cafe'
  | 'almoco'
  | 'pre_treino'
  | 'pos_treino'
  | 'lanche'
  | 'janta';

export const MEAL_SLOT_ORDER: MealSlot[] = [
  'pre_treino',
  'cafe',
  'pos_treino',
  'almoco',
  'lanche',
  'janta'
];

export const MEAL_LABELS: Record<MealSlot, string> = {
  cafe: '☀️ Café da Manhã',
  almoco: '🍛 Almoço',
  pre_treino: '⚡ Pré-Treino',
  pos_treino: '💪 Pós-Treino',
  lanche: '🥜 Lanche / Proteico',
  janta: '🌙 Janta / Ceia'
};

export function parseValidMealSlot(raw: unknown): MealSlot | undefined {
  if (typeof raw !== 'string') return undefined;
  return (MEAL_SLOT_ORDER as string[]).includes(raw) ? (raw as MealSlot) : undefined;
}

export interface FoodLogEntry {
  id: string;
  date: string; // YYYY-MM-DD
  meal: MealSlot;
  foodId: string;
  name: string;
  amount: number;
  unit: 'g' | 'ml' | 'un';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DietComboItem {
  foodId: string;
  name: string;
  amount: number;
  unit: 'g' | 'ml' | 'un';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface DietCombo {
  id: string;
  name: string;
  defaultMeal: MealSlot;
  items: DietComboItem[];
  totalKcal: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export const FOOD_DATABASE: FoodItem[] = [
  // PROTEÍNAS
  {
    id: 'frango-grelhado',
    name: 'Peito de frango (grelhado)',
    category: 'proteina',
    baseAmount: 100,
    unit: 'g',
    kcal: 155,
    protein: 31,
    carbs: 0,
    fat: 3,
    note: 'Pesado pronto na chapa'
  },
  {
    id: 'frango-cru',
    name: 'Peito de frango (cru)',
    category: 'proteina',
    baseAmount: 100,
    unit: 'g',
    kcal: 120,
    protein: 23,
    carbs: 0,
    fat: 2.5,
    note: 'Pesado antes de grelhar'
  },
  {
    id: 'patinho-grelhado',
    name: 'Patinho moído (grelhado)',
    category: 'proteina',
    baseAmount: 100,
    unit: 'g',
    kcal: 185,
    protein: 32,
    carbs: 0,
    fat: 6
  },
  {
    id: 'patinho-cru',
    name: 'Patinho moído (cru)',
    category: 'proteina',
    baseAmount: 100,
    unit: 'g',
    kcal: 140,
    protein: 22,
    carbs: 0,
    fat: 5
  },
  {
    id: 'ovo-inteiro',
    name: 'Ovo inteiro (médio)',
    category: 'proteina',
    baseAmount: 1,
    unit: 'un',
    kcal: 72,
    protein: 6.5,
    carbs: 0.5,
    fat: 5
  },
  {
    id: 'clara-ovo',
    name: 'Clara de ovo',
    category: 'proteina',
    baseAmount: 1,
    unit: 'un',
    kcal: 17,
    protein: 3.6,
    carbs: 0.2,
    fat: 0
  },
  {
    id: 'tilapia-grelhada',
    name: 'Filé de tilápia (grelhado)',
    category: 'proteina',
    baseAmount: 100,
    unit: 'g',
    kcal: 128,
    protein: 26,
    carbs: 0,
    fat: 2.5
  },
  {
    id: 'carne-bovina-magra',
    name: 'Alcatra / Coxão mole (grelhado)',
    category: 'proteina',
    baseAmount: 100,
    unit: 'g',
    kcal: 205,
    protein: 30,
    carbs: 0,
    fat: 9
  },
  {
    id: 'whey-concentrado',
    name: 'Whey Protein (1 scoop = 30g)',
    category: 'proteina',
    baseAmount: 30,
    unit: 'g',
    kcal: 120,
    protein: 24,
    carbs: 3,
    fat: 1.5
  },
  {
    id: 'atum-agua',
    name: 'Atum sólido em água (drenado)',
    category: 'proteina',
    baseAmount: 100,
    unit: 'g',
    kcal: 116,
    protein: 26,
    carbs: 0,
    fat: 1
  },

  // CARBOIDRATOS
  {
    id: 'arroz-cozido',
    name: 'Arroz branco (cozido)',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 130,
    protein: 2.5,
    carbs: 28,
    fat: 0.2
  },
  {
    id: 'feijao-cozido',
    name: 'Feijão carioca (cozido)',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 76,
    protein: 4.8,
    carbs: 13.6,
    fat: 0.5
  },
  {
    id: 'batata-inglesa',
    name: 'Batata inglesa (cozida)',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 85,
    protein: 2,
    carbs: 19,
    fat: 0.1,
    note: 'Baixa caloria & alta saciedade'
  },
  {
    id: 'batata-doce',
    name: 'Batata doce (cozida)',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 86,
    protein: 1.6,
    carbs: 20,
    fat: 0.1
  },
  {
    id: 'mandioca-cozida',
    name: 'Mandioca / Aipim (cozida)',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 125,
    protein: 0.6,
    carbs: 30,
    fat: 0.3
  },
  {
    id: 'macarrao-cozido',
    name: 'Macarrão (cozido)',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 131,
    protein: 4.5,
    carbs: 25,
    fat: 1
  },
  {
    id: 'pao-frances',
    name: 'Pão francês',
    category: 'carbo',
    baseAmount: 1,
    unit: 'un',
    kcal: 150,
    protein: 4.5,
    carbs: 29,
    fat: 1.5,
    note: '~50g por unidade'
  },
  {
    id: 'pao-forma',
    name: 'Pão de forma (1 fatia ~25g)',
    category: 'carbo',
    baseAmount: 1,
    unit: 'un',
    kcal: 63,
    protein: 2.3,
    carbs: 11,
    fat: 0.9
  },
  {
    id: 'aveia-flocos',
    name: 'Aveia em flocos',
    category: 'carbo',
    baseAmount: 30,
    unit: 'g',
    kcal: 115,
    protein: 4.2,
    carbs: 19,
    fat: 2.2
  },
  {
    id: 'tapioca-goma',
    name: 'Goma de tapioca',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 240,
    protein: 0,
    carbs: 60,
    fat: 0
  },
  {
    id: 'cuscuz-cozido',
    name: 'Cuscuz de milho (cozido)',
    category: 'carbo',
    baseAmount: 100,
    unit: 'g',
    kcal: 113,
    protein: 2.2,
    carbs: 25,
    fat: 0.4
  },

  // FRUTAS
  {
    id: 'banana-prata',
    name: 'Banana prata (média ~100g)',
    category: 'fruta',
    baseAmount: 100,
    unit: 'g',
    kcal: 90,
    protein: 1.2,
    carbs: 23,
    fat: 0.2
  },
  {
    id: 'maca',
    name: 'Maçã (média ~130g)',
    category: 'fruta',
    baseAmount: 100,
    unit: 'g',
    kcal: 54,
    protein: 0.3,
    carbs: 14,
    fat: 0.2
  },
  {
    id: 'mamao',
    name: 'Mamão papaia/formosa',
    category: 'fruta',
    baseAmount: 100,
    unit: 'g',
    kcal: 43,
    protein: 0.5,
    carbs: 11,
    fat: 0.1
  },
  {
    id: 'morango',
    name: 'Morango',
    category: 'fruta',
    baseAmount: 100,
    unit: 'g',
    kcal: 32,
    protein: 0.7,
    carbs: 7.7,
    fat: 0.3
  },

  // LATICÍNIOS
  {
    id: 'leite-desnatado',
    name: 'Leite desnatado',
    category: 'laticinio',
    baseAmount: 200,
    unit: 'ml',
    kcal: 70,
    protein: 6.5,
    carbs: 10,
    fat: 0.2
  },
  {
    id: 'leite-integral',
    name: 'Leite integral',
    category: 'laticinio',
    baseAmount: 200,
    unit: 'ml',
    kcal: 120,
    protein: 6,
    carbs: 9.5,
    fat: 6.5
  },
  {
    id: 'iogurte-natural-desnatado',
    name: 'Iogurte natural desnatado',
    category: 'laticinio',
    baseAmount: 170,
    unit: 'g',
    kcal: 75,
    protein: 6.5,
    carbs: 8,
    fat: 0.5
  },
  {
    id: 'mussarela-fatia',
    name: 'Queijo mussarela (1 fatia ~20g)',
    category: 'laticinio',
    baseAmount: 1,
    unit: 'un',
    kcal: 60,
    protein: 4.5,
    carbs: 0.5,
    fat: 4.5
  },
  {
    id: 'requeijao-light',
    name: 'Requeijão light (1 col. sopa ~20g)',
    category: 'laticinio',
    baseAmount: 20,
    unit: 'g',
    kcal: 36,
    protein: 2.2,
    carbs: 0.8,
    fat: 2.6
  },

  // GORDURAS BOAS & EXTRAS
  {
    id: 'azeite-oliva',
    name: 'Azeite de oliva (1 col. sopa = 10g)',
    category: 'gordura',
    baseAmount: 10,
    unit: 'g',
    kcal: 90,
    protein: 0,
    carbs: 0,
    fat: 10
  },
  {
    id: 'pasta-amendoim',
    name: 'Pasta de amendoim integral (1 col. = 15g)',
    category: 'gordura',
    baseAmount: 15,
    unit: 'g',
    kcal: 90,
    protein: 4,
    carbs: 3,
    fat: 7.5
  },
  {
    id: 'manteiga',
    name: 'Manteiga (10g)',
    category: 'gordura',
    baseAmount: 10,
    unit: 'g',
    kcal: 72,
    protein: 0.1,
    carbs: 0,
    fat: 8.1
  },
  {
    id: 'abacate',
    name: 'Abacate',
    category: 'gordura',
    baseAmount: 100,
    unit: 'g',
    kcal: 96,
    protein: 1.2,
    carbs: 6,
    fat: 8.4
  }
];

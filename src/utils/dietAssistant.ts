import type { FoodItem, MealSlot } from '../data/foods';

export interface ParsedFoodMatch {
  rawClause: string;
  food: FoodItem;
  amount: number;
  unit: 'g' | 'ml' | 'un';
  kcal: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface ParsedMealTextResult {
  detectedMeal: MealSlot | null;
  matched: ParsedFoodMatch[];
  unmatched: string[];
  totals: { kcal: number; protein: number; carbs: number; fat: number };
}

export interface DeficitCoachAdvice {
  headline: string;
  dailyAnalysis: string;
  mealSuggestion: string;
  weeklyAnalysis: string;
  tone: 'neutral' | 'deficit' | 'warning' | 'surplus';
}

function normText(str: string): string {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

const FOOD_SYNONYMS: Array<{ patterns: RegExp[]; foodId: string }> = [
  { patterns: [/\bfrango\s*cru\b/, /\bpeito\s*de\s*frango\s*cru\b/], foodId: 'frango-cru' },
  { patterns: [/\bfrango\b/, /\bpeito\s*de\s*frango\b/], foodId: 'frango-grelhado' },
  { patterns: [/\bpatinho\s*cru\b/], foodId: 'patinho-cru' },
  { patterns: [/\bpatinho\b/, /\bcarne\s*moida\b/], foodId: 'patinho-grelhado' },
  { patterns: [/\bclara(s)?(\s*de\s*ovo)?\b/], foodId: 'clara-ovo' },
  { patterns: [/\bovo(s)?\b/], foodId: 'ovo-inteiro' },
  { patterns: [/\btilapia\b/, /\bpeixe\b/, /\bfile\s*de\s*peixe\b/], foodId: 'tilapia-grelhada' },
  { patterns: [/\balcatra\b/, /\bcoxao\b/, /\bbife\b/, /\bcarne\b/], foodId: 'carne-bovina-magra' },
  { patterns: [/\bwhey\b/], foodId: 'whey-concentrado' },
  { patterns: [/\batum\b/], foodId: 'atum-agua' },
  { patterns: [/\barroz\b/], foodId: 'arroz-cozido' },
  { patterns: [/\bfeijao\b/], foodId: 'feijao-cozido' },
  { patterns: [/\bbatata\s*doce\b/], foodId: 'batata-doce' },
  { patterns: [/\bbatata\b/], foodId: 'batata-inglesa' },
  { patterns: [/\bmandioca\b/, /\baipim\b/, /\bmacaxeira\b/], foodId: 'mandioca-cozida' },
  { patterns: [/\bmacarrao\b/, /\bmassa\b/, /\bespaguete\b/], foodId: 'macarrao-cozido' },
  { patterns: [/\bpao\s*de\s*forma\b/, /\bfatia(s)?\s*de\s*pao\b/], foodId: 'pao-forma' },
  { patterns: [/\bpao\b/, /\bpao\s*frances\b/, /\bpaozinho\b/], foodId: 'pao-frances' },
  { patterns: [/\baveia\b/], foodId: 'aveia-flocos' },
  { patterns: [/\btapioca\b/], foodId: 'tapioca-goma' },
  { patterns: [/\bcuscuz\b/], foodId: 'cuscuz-cozido' },
  { patterns: [/\bbanana\b/], foodId: 'banana-prata' },
  { patterns: [/\bmaca(s)?\b/], foodId: 'maca' },
  { patterns: [/\bmamao\b/], foodId: 'mamao' },
  { patterns: [/\bmorango(s)?\b/], foodId: 'morango' },
  { patterns: [/\bleite\s*desnatado\b/], foodId: 'leite-desnatado' },
  { patterns: [/\bleite\b/], foodId: 'leite-integral' },
  { patterns: [/\biogurte\b/], foodId: 'iogurte-natural-desnatado' },
  { patterns: [/\bmussarela\b/, /\bqueijo\b/], foodId: 'mussarela-fatia' },
  { patterns: [/\brequeijao\b/], foodId: 'requeijao-light' },
  { patterns: [/\bazeite\b/], foodId: 'azeite' },
  { patterns: [/\bpasta\s*de\s*amendoim\b/, /\bamendoim\b/], foodId: 'pasta-amendoim' },
  { patterns: [/\bmanteiga\b/], foodId: 'manteiga' },
  { patterns: [/\babacate\b/], foodId: 'abacate' }
];

const SPOON_GRAMS_BY_FOOD: Record<string, number> = {
  azeite: 10,
  'pasta-amendoim': 15,
  'requeijao-light': 20,
  'aveia-flocos': 15,
  'arroz-cozido': 25,
  'feijao-cozido': 25,
  manteiga: 10,
  'tapioca-goma': 20
};

const UNIT_GRAMS_BY_FOOD: Record<string, number> = {
  'banana-prata': 100,
  maca: 130,
  'whey-concentrado': 30,
  'pao-frances': 1,
  'pao-forma': 1,
  'ovo-inteiro': 1,
  'clara-ovo': 1,
  'mussarela-fatia': 1
};

function detectMealFromText(norm: string): MealSlot | null {
  if (/\b(pre[\s-]?treino)\b/.test(norm)) return 'pre_treino';
  if (/\b(pos[\s-]?treino)\b/.test(norm)) return 'pos_treino';
  if (/\b(cafe\s*da\s*manha|no\s*cafe|pro\s*cafe|cafezinho)\b/.test(norm)) return 'cafe';
  if (/\b(almoco|no\s*almoco|almocar)\b/.test(norm)) return 'almoco';
  if (/\b(lanche|lanche\s*proteico|tarde|merenda)\b/.test(norm)) return 'lanche';
  if (/\b(janta|jantar|ceia|noite)\b/.test(norm)) return 'janta';
  return null;
}

function findFoodForClause(clauseNorm: string, allFoods: FoodItem[]): FoodItem | null {
  const byId = new Map(allFoods.map((f) => [f.id, f]));

  // Se mencionou fatias de pão sem especificar francês, prefere pão de forma
  if (/\bfatia(s)?\b/.test(clauseNorm) && /\bpao\b/.test(clauseNorm) && !/frances/.test(clauseNorm)) {
    const pf = byId.get('pao-forma');
    if (pf) return pf;
  }

  for (const rule of FOOD_SYNONYMS) {
    if (rule.patterns.some((re) => re.test(clauseNorm))) {
      const found = byId.get(rule.foodId);
      if (found) return found;
    }
  }

  // Fallback para alimentos personalizados ou nomes exatos
  const cleanWords = clauseNorm
    .replace(/\b\d+([.,]\d+)?\s*(kg|g|gr|gramas?|ml|un|unid|unidades?|colher(es)?(\s*de\s*sopa)?|scoop(s)?|fatia(s)?|copo(s)?|xicara(s)?)\b/g, '')
    .replace(/\b(comi|tomei|bebi|adicionei|coloquei|mais|com|de|da|do|no|na|para|pro)\b/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (cleanWords.length < 3) return null;
  for (const f of allFoods) {
    const fname = normText(f.name);
    if (fname.includes(cleanWords) || cleanWords.includes(fname)) {
      return f;
    }
  }
  return null;
}

function parseAmountForFood(clauseNorm: string, food: FoodItem): number {
  const numUnitMatch = clauseNorm.match(
    /(\d+(?:[.,]\d+)?)\s*(kg|gramas?|gr|g|ml|l|litros?|colher(?:es)?(?:\s*de\s*sopa)?|scoop(?:s)?|fatia(?:s)?|copo(?:s)?|xicara(?:s)?|un(?:idades?)?)?/
  );
  if (!numUnitMatch) return food.baseAmount;

  const rawNum = parseFloat(numUnitMatch[1].replace(',', '.'));
  if (!Number.isFinite(rawNum) || rawNum <= 0) return food.baseAmount;

  const unitToken = numUnitMatch[2] || '';
  if (/^kg$/.test(unitToken)) return Math.round(rawNum * 1000);
  if (/^(g|gr|gramas?)$/.test(unitToken)) return rawNum;
  if (/^(l|litros?)$/.test(unitToken)) return Math.round(rawNum * 1000);
  if (/^ml$/.test(unitToken)) return rawNum;
  if (/^scoop/.test(unitToken)) return rawNum * 30;
  if (/^colher/.test(unitToken)) {
    const perSpoon = SPOON_GRAMS_BY_FOOD[food.id] || 15;
    return rawNum * perSpoon;
  }
  if (/^copo|^xicara/.test(unitToken)) {
    return food.unit === 'ml' ? rawNum * 200 : rawNum * food.baseAmount;
  }
  if (/^fatia/.test(unitToken)) {
    return food.unit === 'un' ? rawNum : rawNum * 25;
  }

  // Número puro sem unidade explícita (ex.: "3 ovos", "2 bananas", "1 whey")
  if (food.unit === 'un') return rawNum;
  const unitFactor = UNIT_GRAMS_BY_FOOD[food.id];
  if (unitFactor) return rawNum * unitFactor;
  return rawNum;
}

export function parseMealTextOffline(inputText: string, allFoods: FoodItem[]): ParsedMealTextResult {
  const fullNorm = normText(inputText);
  const detectedMeal = detectMealFromText(fullNorm);

  // Limpa prefixos comuns de frase natural antes de quebrar por vírgula/"e"
  const stripped = inputText
    .replace(/\b(no\s+caf[eé](\s+da\s+manh[aã])?|no\s+almo[cç]o|no\s+lanche|no\s+pr[eé][\s-]?treino|no\s+p[oó]s[\s-]?treino|na\s+janta|no\s+jantar|na\s+ceia)\b/gi, ',')
    .replace(/^(comi|tomei|mandei|almocei|jantei|lanchei|hoje)\s+/i, '');

  const rawClauses = stripped
    .split(/(?:,|;|\n|\+|\s+e\s+)/gi)
    .map((c) => c.trim())
    .filter((c) => c.length >= 2);

  const matched: ParsedFoodMatch[] = [];
  const unmatched: string[] = [];

  for (const rawClause of rawClauses) {
    const cNorm = normText(rawClause);
    if (!cNorm || /^(hoje|ontem|agora|tudo|isso)$/.test(cNorm)) continue;

    const food = findFoodForClause(cNorm, allFoods);
    if (!food) {
      unmatched.push(rawClause);
      continue;
    }

    const amount = parseAmountForFood(cNorm, food);
    const factor = amount / (food.baseAmount || 1);
    matched.push({
      rawClause,
      food,
      amount: Math.round(amount * 10) / 10,
      unit: food.unit,
      kcal: Math.round(food.kcal * factor),
      protein: Math.round(food.protein * factor * 10) / 10,
      carbs: Math.round(food.carbs * factor * 10) / 10,
      fat: Math.round(food.fat * factor * 10) / 10
    });
  }

  const totals = matched.reduce(
    (acc, item) => ({
      kcal: acc.kcal + item.kcal,
      protein: Math.round((acc.protein + item.protein) * 10) / 10,
      carbs: Math.round((acc.carbs + item.carbs) * 10) / 10,
      fat: Math.round((acc.fat + item.fat) * 10) / 10
    }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  );

  return { detectedMeal, matched, unmatched, totals };
}

export function buildDeficitCoachAdvice(params: {
  tdee: number;
  targetCals: number;
  customDeficit: number;
  dayTotals: { kcal: number; protein: number; carbs: number; fat: number };
  protTarget: number;
  weeklyAccumulatedBalance: number;
  weeklyLoggedDays: number;
}): DeficitCoachAdvice {
  const {
    tdee,
    targetCals,
    customDeficit,
    dayTotals,
    protTarget,
    weeklyAccumulatedBalance,
    weeklyLoggedDays
  } = params;

  const remainingKcal = targetCals - dayTotals.kcal;
  const realDeficitToday = dayTotals.kcal - tdee;
  const protRemaining = Math.round((protTarget - dayTotals.protein) * 10) / 10;

  let tone: DeficitCoachAdvice['tone'] = 'deficit';
  let headline = '';
  let dailyAnalysis = '';
  let mealSuggestion = '';

  if (dayTotals.kcal === 0) {
    tone = 'neutral';
    headline = `Meta de hoje: ${targetCals} kcal (déficit de -${customDeficit} kcal)`;
    dailyAnalysis = `Seu gasto diário estimado (GCD) é ${tdee} kcal. Comece lançando suas refeições acima — digite livremente ou escolha um combo salvo.`;
    mealSuggestion = `Para preservar massa muscular no corte, mire em ~${protTarget}g de proteína distribuídas em 3 a 4 refeições (~${Math.round(protTarget / 4)}g por refeição).`;
  } else if (remainingKcal >= 180) {
    tone = 'deficit';
    headline = `Você ainda tem ${remainingKcal} kcal livres na meta de corte`;
    dailyAnalysis = `Consumido até agora: ${dayTotals.kcal} kcal (${realDeficitToday} kcal abaixo da manutenção). ${
      protRemaining > 0
        ? `Ainda faltam ${protRemaining}g de proteína.`
        : 'Meta de proteína do dia já batida!'
    }`;

    if (protRemaining >= 25 && remainingKcal >= 320) {
      const chickenGrams = Math.min(200, Math.max(100, Math.round((protRemaining / 0.31) / 10) * 10));
      const chickenKcal = Math.round((chickenGrams / 100) * 155);
      const kcalAfterProt = Math.max(0, remainingKcal - chickenKcal);
      const potatoGrams = Math.min(300, Math.round((kcalAfterProt / 85) * 10) * 10);
      mealSuggestion =
        potatoGrams >= 80
          ? `Sugestão para fechar o dia: ${chickenGrams}g de frango grelhado + ${potatoGrams}g de batata inglesa (~${chickenKcal + Math.round((potatoGrams / 100) * 85)} kcal, alta proteína e saciedade).`
          : `Sugestão rápida: ${chickenGrams}g de frango grelhado ou 1 scoop de whey + 2 claras (~${chickenKcal} kcal).`;
    } else if (protRemaining >= 15) {
      mealSuggestion = `Foque em proteína magra para fechar os ${protRemaining}g restantes: 1 scoop de whey (120 kcal / 24g P) ou 170g iogurte desnatado + clara.`;
    } else {
      const bananas = Math.max(1, Math.min(2, Math.floor(remainingKcal / 90)));
      mealSuggestion = `Proteína está encaminhada! Pode encaixar carbo de saciedade como ${bananas} banana(s) ou ~${Math.min(200, Math.round((remainingKcal / 130) * 100))}g de arroz dentro da sua meta.`;
    }
  } else if (remainingKcal >= -120) {
    tone = 'deficit';
    headline = 'Meta diária praticamente fechada com precisão!';
    dailyAnalysis = `Total de hoje: ${dayTotals.kcal} kcal (${realDeficitToday <= 0 ? realDeficitToday : '+' + realDeficitToday} kcal vs GCD).`;
    mealSuggestion =
      protRemaining > 12
        ? `Se sentir fome à noite, priorize apenas proteína pura/baixa caloria (ex.: claras ou 1 whey com água = 120 kcal) e evite gorduras extras.`
        : `Excelente! Feche a cozinha por hoje ou mantenha líquidos sem calorias (água, café/chá sem açúcar).`;
  } else if (dayTotals.kcal <= tdee + 80) {
    tone = 'warning';
    headline = `Dia em Manutenção (${Math.abs(remainingKcal)} kcal acima do corte)`;
    dailyAnalysis = `Você ingeriu ${dayTotals.kcal} kcal, mas como está perto do seu GCD (${tdee} kcal), você NÃO ganhou gordura hoje — apenas pausou o déficit de hoje.`;
    mealSuggestion = `Não faça jejum amanhã: basta seguir normalmente seus ${targetCals} kcal amanhã (ou tirar 150 kcal extras nos próximos 2 dias) para manter a média da semana negativa.`;
  } else {
    tone = 'surplus';
    const overMaintenance = dayTotals.kcal - tdee;
    headline = `Superávit de +${overMaintenance} kcal acima do GCD hoje`;
    dailyAnalysis = `Hoje passou da manutenção (${tdee} kcal). Lembre que o corpo responde ao saldo da SEMANA, não a um dia isolado.`;
    const dailyTrim = Math.min(200, Math.round(overMaintenance / 3));
    mealSuggestion = `Plano de correção leve: nos próximos 3 dias, coma ~${targetCals - dailyTrim} kcal (ou adicione 25–30 min de cardio moderado) e mantenha a proteína em ~${protTarget}g.`;
  }

  let weeklyAnalysis = 'Registre pelo menos 2 dias no diário para eu projetar sua tendência semanal.';
  if (weeklyLoggedDays >= 1) {
    const avgDailyDef = Math.round(weeklyAccumulatedBalance / weeklyLoggedDays);
    weeklyAnalysis =
      weeklyAccumulatedBalance <= 0
        ? `Nos últimos 7 dias (${weeklyLoggedDays} dia(s) preenchidos), seu saldo acumulado é de ${weeklyAccumulatedBalance} kcal (média de ${avgDailyDef} kcal/dia). Nesse ritmo você mantém a queima de gordura ativa.`
        : `Nos últimos 7 dias (${weeklyLoggedDays} dia(s)), o saldo acumulado está em +${weeklyAccumulatedBalance} kcal. Mire os próximos dias perto de ${targetCals} kcal para virar o saldo para o negativo.`;
  }

  return { headline, dailyAnalysis, mealSuggestion, weeklyAnalysis, tone };
}

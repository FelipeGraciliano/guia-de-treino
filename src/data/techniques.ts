import type { AdvancedTechInfo } from '../types/workout';

export const ADVANCED_TECHNIQUES_INFO: Record<string, AdvancedTechInfo> = {
  'drop-set': {
    badge: 'EXAUSTÃO METABÓLICA',
    title: '🔥 Drop-Set (Falha + Redução de Carga)',
    what: 'Técnica de alta intensidade onde você realiza a série normal até a falha, reduz a carga em cerca de 20% a 30% imediatamente (em menos de 5 segundos, sem descansar) e continua fazendo o máximo de repetições possíveis até uma nova falha.',
    steps: [
      'Execute a sua série com carga pesada até a falha técnica.',
      'Sem descansar, reduza cerca de 20% a 30% do peso (mude o pino da máquina ou pegue halteres mais leves).',
      'Continue o exercício imediatamente até não conseguir mais nenhuma repetição com boa postura.',
      '(Opcional): Em drop-sets duplos, reduza mais uma vez e esgote totalmente o músculo.'
    ],
    why: 'Recruta as fibras musculares remanescentes de contração rápida que sobreviveram à primeira série, gerando alto estresse metabólico e volume efetivo em tempo recorde.',
    note: 'Use APENAS na última série do exercício indicado. Fazer em todas as séries destrói a sua recuperação do treino.'
  },
  'rest-pause': {
    badge: 'ALTA TENSÃO MECÂNICA',
    title: '🔥 Rest-Pause (Pausa Curta de Respiro)',
    what: 'Técnica onde você atinge a falha com uma carga pesada, descansa apenas 10 a 15 segundos respirando fundo, e volta com a MESMA carga pesada para arrancar mais 2 a 4 repetições extras.',
    steps: [
      'Execute a série pesada até a falha técnica (ex: 8 a 10 repetições).',
      'Solte o peso e respire fundo contando de 10 a 15 segundos.',
      'Pegue a MESMA carga pesada e faça mais 2 a 4 repetições com esforço máximo.',
      'Descanse normalmente antes do próximo exercício.'
    ],
    why: 'Permite acumular repetições extras de altíssima tensão mecânica sem precisar diminuir o peso, estimulando grande hipertrofia miofibrilar.',
    note: "Mantenha a coluna e a postura travadas. Não balance o corpo para 'roubar' na pausa."
  },
  'pico de contração': {
    badge: 'CONEXÃO MENTE-MÚSCULO',
    title: '🔥 Pico de Contração (Pausa Isométrica no Topo)',
    what: 'Segurar a contração voluntária máxima por 1 a 2 segundos inteiros no ponto em que o músculo está completamente encurtado, antes de começar a descida.',
    steps: [
      'Puxe ou empurre o peso até o ponto de máxima contração (ex: topo da puxada alta ou da panturrilha).',
      'Congele a carga por 1 a 2 segundos completos, espremendo o músculo com força voluntária máxima.',
      'Inicie a fase excêntrica descendo de forma lenta e controlada (2 a 3 segundos).'
    ],
    why: "Elimina qualquer chance de embalo ou impulso do corpo ('roubo') e maximiza o recrutamento neuromuscular e densidade visual do músculo.",
    note: 'Se necessário, reduza levemente a carga para conseguir cravar a pausa de 2 segundos sem tremer a postura.'
  },
  segurar: {
    badge: 'CONTROLE ARTICULAR',
    title: '🔥 Isometria no Ponto Final',
    what: 'Pausa consciente de 1 segundo no final do movimento para garantir controle motor e proteção articular.',
    steps: [
      'No final do percurso concêntrico, pare o movimento conscientemente por 1 segundo.',
      'Sinta a contração pura antes de retornar lentamente.'
    ],
    why: 'Protege os tendões contra trancos balísticos e aumenta o tempo sob tensão.',
    note: 'Respire continuamente; não prenda a respiração durante a isometria.'
  },
  âncora: {
    badge: 'PROGRESSÃO DE 8 SEMANAS',
    title: '📌 Exercício Âncora (Base de Carga)',
    what: 'São os movimentos principais que permanecem FIXOS no seu plano por 8 semanas seguidas para medir evolução real de força e hipertrofia, enquanto acessórios podem girar a cada 4–6 semanas.',
    steps: [
      'Mantenha este exercício fixo no mesmo padrão por pelo menos 8 semanas.',
      'Pare com 1 a 3 repetições na reserva (técnica perfeita) na maioria das séries.',
      'Registre cargas e repetições aqui no app e busque subir peso a cada 2–3 semanas.',
      'Se dormir mal ou estiver muito cansado, faça a variação na Máquina ou Smith sem perder o padrão.'
    ],
    why: 'Trocar o exercício base toda semana impede adaptação neural e mascara se você está realmente ficando mais forte e musculoso.',
    note: 'A cada 4–6 semanas (ou se a força cair por 2 treinos seguidos), faça 1 semana de Deload reduzindo ~30% das séries.'
  }
};

export function getTechInfo(techString: string): AdvancedTechInfo {
  const s = (techString || '').toLowerCase();
  if (s.includes('âncora') || s.includes('ancora')) return ADVANCED_TECHNIQUES_INFO['âncora'];
  if (s.includes('drop-set') || s.includes('drop set')) return ADVANCED_TECHNIQUES_INFO['drop-set'];
  if (s.includes('rest-pause') || s.includes('rest pause')) return ADVANCED_TECHNIQUES_INFO['rest-pause'];
  if (s.includes('pico')) return ADVANCED_TECHNIQUES_INFO['pico de contração'];
  if (s.includes('segurar') || s.includes('isometria')) return ADVANCED_TECHNIQUES_INFO['segurar'];
  return ADVANCED_TECHNIQUES_INFO['drop-set'];
}

export const EXPERIMENT_QUESTIONS: Array<[string, string]> = [
  ['carga', 'A carga está progredindo nos exercícios principais?'],
  ['reps', 'As repetições estão aumentando dentro da faixa de hipertrofia?'],
  ['execucao', 'A técnica e cadência estão controladas (sem roubar com o corpo)?'],
  ['recuperacao', 'Você acorda recuperado e sem dores articulares anormais?'],
  ['desconforto', 'Sentiu desconforto articular no ombro ou joelho?'],
  ['sentindo', 'Sente o músculo-alvo queimar e com ótimo pump sanguíneo?'],
  ['cansativo', 'O volume total do treino está viável para sua rotina diária?'],
  ['manter', 'Quer continuar mantendo essa estratégia por mais 3-4 semanas?']
];

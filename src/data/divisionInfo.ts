import type { DivisionInfoItem } from '../types/workout';

export const DIVISION_INFO: Record<string, DivisionInfoItem> = {
  "a": {
    "description": "Divisão mista: cada dia agrupa músculos diferentes (peito + tríceps, costas + bíceps, pernas, ombros + braços e peito + costas), sem uma lógica única de agrupamento. Peito, costas, ombros e braços aparecem 2x na semana; pernas 1x.",
    "days": {
      "seg": [
        "Chest + Triceps + Lateral Delts",
        "Peito + Tríceps + Ombro lateral"
      ],
      "ter": [
        "Back + Biceps + Rear Delts",
        "Costas + Trapézio + Bíceps + Ombro posterior"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      ],
      "qui": [
        "Shoulders + Arms",
        "Ombros + Bíceps + Tríceps"
      ],
      "sex": [
        "Chest + Back",
        "Peito + Costas + Trapézio"
      ]
    }
  },
  "b": {
    "description": "Divisão por padrão de movimento: os dias de empurrar (peito + ombros + tríceps) e de puxar (costas + bíceps + ombro posterior) se repetem 2x na semana, com um único dia de pernas no meio.",
    "days": {
      "seg": [
        "Push",
        "Peito + Ombros + Tríceps"
      ],
      "ter": [
        "Pull",
        "Costas + Trapézio + Bíceps + Ombro posterior"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      ],
      "qui": [
        "Push",
        "Peito + Ombros + Tríceps"
      ],
      "sex": [
        "Pull",
        "Costas + Trapézio + Bíceps + Ombro posterior"
      ]
    }
  },
  "c": {
    "description": "Divisão por região do corpo: o tronco (peito + costas) e os membros superiores (ombros + bíceps + tríceps) ficam em dias separados e se repetem 2x na semana. Pernas têm um dia próprio.",
    "days": {
      "seg": [
        "Torso",
        "Peito + Costas + Trapézio"
      ],
      "ter": [
        "Limbs",
        "Ombros + Bíceps + Tríceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      ],
      "qui": [
        "Torso",
        "Peito + Costas + Trapézio"
      ],
      "sex": [
        "Limbs",
        "Ombros + Bíceps + Tríceps"
      ]
    }
  },
  "d": {
    "division": "Rotating Priority — Focus + Maintenance",
    "description": "Prioridade rotativa: em cada dia um grupo é o foco de volume (peito, costas, ombros e depois braços) enquanto outro entra só em manutenção. Pernas ficam em um dia próprio, sempre com volume alto.",
    "days": {
      "seg": [
        "Chest Focus + Triceps/Shoulders Maintenance",
        "Peito + Tríceps + Ombro lateral"
      ],
      "ter": [
        "Back Focus + Biceps Maintenance",
        "Costas + Trapézio + Bíceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      ],
      "qui": [
        "Shoulders Focus + Chest Maintenance",
        "Ombros + Peito"
      ],
      "sex": [
        "Arms Focus + Back Maintenance",
        "Bíceps + Tríceps + Costas + Trapézio"
      ]
    }
  },
  "em": {
    "description": "Semana apertada: 3 dias com Push, Legs + Core e Pull, cobrindo o corpo todo com cada grupo 1x. Pode ser feito em quaisquer 3 dias livres da semana.",
    "days": {
      "seg": [
        "Push",
        "Peito + Ombros + Tríceps"
      ],
      "qua": [
        "Legs + Core",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      ],
      "ter": [
        "Pull",
        "Costas + Ombro posterior + Bíceps"
      ]
    }
  },
  "em4": {
    "description": "Push, Pull e Legs em dias dedicados (1x cada), mais um Upper de manutenção no 4º dia que dá a segunda passada em peito, costas, ombros e braços.",
    "days": {
      "seg": [
        "Push",
        "Peito + Ombros + Tríceps"
      ],
      "ter": [
        "Pull",
        "Costas + Ombro posterior + Bíceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      ],
      "qui": [
        "Upper (Maintenance)",
        "Peito + Costas + Ombro lateral + Bíceps + Tríceps"
      ]
    }
  },
  "rec_pump": {
    "description": "Variação de choque com Costas divididas por vetor (Puxadas na Terça / Remadas na Sexta) e treino conjugado de Bíceps e Tríceps juntos na Sexta-feira para máximo pump vascular antes do final de semana.",
    "days": {
      "seg": [
        "Push A",
        "Peito + Ombro lateral + Tríceps"
      ],
      "ter": [
        "Pull A (Puxadas)",
        "Costas (Largura / Puxadas) + Bíceps + Ombro posterior"
      ],
      "qua": [
        "Legs & Core",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen Infra"
      ],
      "qui": [
        "Push B",
        "Peito Superior 2x + Ombro Lateral 3D + Abdômen"
      ],
      "sex": [
        "Pull B & Arms Pump",
        "Costas (Espessura / Remadas) + Bíceps & Tríceps Juntos"
      ]
    }
  },
  "rec": {
    "description": "Push / Pull / Legs com ângulos e equipamentos diferentes entre as duas sessões de cada padrão (A e B), incluindo técnicas de intensidade pontuais. Push trabalha peito + ombros + tríceps; Pull, costas + bíceps + ombro posterior; um único dia de pernas.",
    "days": {
      "seg": [
        "Push",
        "Peito + Ombros + Tríceps"
      ],
      "ter": [
        "Pull",
        "Costas + Trapézio + Bíceps + Ombro posterior"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      ],
      "qui": [
        "Push",
        "Peito + Ombros + Tríceps"
      ],
      "sex": [
        "Pull",
        "Costas + Trapézio + Bíceps + Ombro posterior"
      ]
    }
  },
  "fb": {
    "muscles": "Corpo todo em cada dia: pernas (quadríceps ou posteriores) + peito + costas + ombros, com braços, glúteos, panturrilhas ou abdômen conforme o dia",
    "description": "Full Body: toda sessão tem compostos para pernas, peito, costas e ombros, com poucas séries por músculo. O padrão principal muda entre os dias (A: agachamento, B: dobradiça de quadril, C: máquinas e unilateral) e a semana fecha repetindo A e B com exercícios diferentes.",
    "days": {
      "seg": [
        "Full Body",
        "Quadríceps + Peito + Costas + Ombros + Panturrilhas"
      ],
      "ter": [
        "Full Body",
        "Posteriores + Glúteos + Costas + Peito + Ombros + Bíceps + Tríceps"
      ],
      "qua": [
        "Full Body",
        "Quadríceps + Costas + Peito + Ombro posterior + Glúteos + Abdômen"
      ],
      "qui": [
        "Full Body",
        "Quadríceps + Peito + Costas + Ombros + Panturrilhas"
      ],
      "sex": [
        "Full Body",
        "Posteriores + Glúteos + Costas + Peito + Ombro lateral + Bíceps + Tríceps"
      ]
    }
  },
  "abc": {
    "description": "ABC clássico: A = peito + tríceps, B = costas + bíceps, C = pernas + ombros. A e B se repetem 2x na semana (A2 e B2 com exercícios diferentes); C aparece 1x.",
    "days": {
      "seg": [
        "Chest + Triceps",
        "Peito + Tríceps"
      ],
      "ter": [
        "Back + Biceps",
        "Costas + Bíceps"
      ],
      "qua": [
        "Legs + Shoulders",
        "Quadríceps + Posteriores + Panturrilhas + Ombros"
      ],
      "qui": [
        "Chest + Triceps",
        "Peito + Tríceps"
      ],
      "sex": [
        "Back + Biceps",
        "Costas + Bíceps"
      ]
    }
  },
  "pplul": {
    "description": "Push / Pull / Legs dedicados de segunda a quarta, seguidos de Upper e Lower na quinta e sexta, que funcionam como uma segunda passada mais leve em cada grupo.",
    "days": {
      "seg": [
        "Push",
        "Peito + Ombros + Tríceps"
      ],
      "ter": [
        "Pull",
        "Costas + Ombro posterior + Bíceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas"
      ],
      "qui": [
        "Upper",
        "Peito + Costas + Ombro lateral + Bíceps + Tríceps"
      ],
      "sex": [
        "Lower",
        "Posteriores + Quadríceps + Glúteos + Panturrilhas"
      ]
    }
  },
  "vtap": {
    "description": "V-Taper: costas e ombros são a prioridade (largura das costas e deltoides), com peito e braços como suporte e um único dia de pernas. Costas aparecem 2x e ombros 3x na semana.",
    "days": {
      "seg": [
        "Back + Shoulders + Biceps",
        "Costas + Ombros + Bíceps"
      ],
      "ter": [
        "Chest + Triceps",
        "Peito + Tríceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas"
      ],
      "qui": [
        "Back + Upper Chest + Shoulders",
        "Costas + Peito superior + Ombros"
      ],
      "sex": [
        "Arms + Shoulders",
        "Bíceps + Tríceps + Ombros"
      ]
    }
  },
  "chestsup": {
    "description": "Especialização em peito superior: o peito superior é treinado 2x (segunda e quinta), com costas, ombros e braços como suporte e um único dia de pernas.",
    "days": {
      "seg": [
        "Upper Chest + Shoulders + Triceps",
        "Peito superior + Ombros + Tríceps"
      ],
      "ter": [
        "Back + Biceps",
        "Costas + Bíceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas"
      ],
      "qui": [
        "Upper Chest + Back",
        "Peito superior + Costas"
      ],
      "sex": [
        "Shoulders + Arms",
        "Ombros + Bíceps + Tríceps"
      ]
    }
  },
  "armspec": {
    "description": "Especialização em braços: bíceps e tríceps são trabalhados em 3 dias cada, encaixados nos dias de peito e costas, com um dia dedicado a ombros + braços e um único dia de pernas.",
    "days": {
      "seg": [
        "Chest + Triceps + Lateral Delts",
        "Peito + Tríceps + Ombro lateral"
      ],
      "ter": [
        "Back + Biceps",
        "Costas + Bíceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas"
      ],
      "qui": [
        "Shoulders + Arms",
        "Ombros + Bíceps + Tríceps"
      ],
      "sex": [
        "Chest + Back + Arms",
        "Peito + Costas + Bíceps + Tríceps"
      ]
    }
  },
  "backsupp": {
    "description": "Especialização em costas: dois dias com foco em costas (largura na segunda, espessura na sexta), com peito, ombros e braços como suporte e um único dia de pernas.",
    "days": {
      "seg": [
        "Back + Biceps",
        "Costas + Bíceps"
      ],
      "ter": [
        "Chest + Shoulders + Triceps",
        "Peito + Ombro lateral + Tríceps"
      ],
      "qua": [
        "Legs",
        "Quadríceps + Posteriores + Glúteos + Panturrilhas"
      ],
      "qui": [
        "Chest + Arms",
        "Peito + Bíceps + Tríceps"
      ],
      "sex": [
        "Back",
        "Costas + Ombro posterior"
      ]
    }
  },
  "legs2future": {
    "description": "Pernas 2x: dois dias de pernas com ênfases diferentes (Legs A com quadríceps + panturrilhas, Legs B com posteriores + glúteos + panturrilhas) e o superior distribuído nos outros três dias.",
    "days": {
      "seg": [
        "Chest + Shoulders + Triceps",
        "Peito + Ombros + Tríceps"
      ],
      "ter": [
        "Back + Biceps",
        "Costas + Bíceps"
      ],
      "qua": [
        "Legs A (Quad Focus)",
        "Quadríceps + Panturrilhas + Posteriores (complementar)"
      ],
      "qui": [
        "Chest + Back + Arms",
        "Peito + Costas + Bíceps + Tríceps"
      ],
      "sex": [
        "Legs B (Hamstring + Glute Focus)",
        "Posteriores + Glúteos + Panturrilhas + Quadríceps (complementar)"
      ]
    }
  },
  "vanc": {
    "division": "Push / Pull / Legs / Chest+Back / Lateral Delts + 3D Arms",
    "description": "Estratégia V-Shape com ciclo de Âncoras fixas por 8 semanas, séries alternadas em Peito+Costas e dia de Pump focado em ombro lateral + 3 porções de braços. Ideal para 1.850–1.950 kcal com RIR 1–3 e ordem de prioridade pronta para semanas corridas/Natal.",
    "days": {
      "seg": [
        "Push (Ativação + Âncoras)",
        "Peito (Pré-exaustão + 3 exercícios) + Ombros + Tríceps 3 porções"
      ],
      "ter": [
        "Pull (Prioridade #1 V-Shape)",
        "Costas (Largura + Espessura) + Posterior + Bíceps 3 porções"
      ],
      "qua": [
        "Legs + Core",
        "Quadríceps + Posteriores + Glúteo Médio + Panturrilhas + Abdômen"
      ],
      "qui": [
        "Chest + Back (Alternado)",
        "Peito + Costas em séries alternadas + Posterior + Trapézio"
      ],
      "sex": [
        "Shoulders + Arms 3D (Pump)",
        "Deltoide Lateral + Multiarticulares + Superséries A, B e C de Braços"
      ]
    }
  }
};

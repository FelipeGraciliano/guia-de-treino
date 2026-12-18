import type { WorkoutPlan } from '../../types/workout';

export const PLANS_PART: Record<string, WorkoutPlan> = {
  "em": {
    "label": "Emergência 3D (3 Dias)",
    "desc": "3 dias — Semana corrida, viagem ou imprevistos. Mantém 100% da sua massa muscular e força sem regredir.",
    "category": "UTIL",
    "tags": [
      "EMERGÊNCIA",
      "3 DIAS",
      "MANUTENÇÃO"
    ],
    "meta": {
      "foco": "Preservação total de massa muscular com menor tempo",
      "frequencia": "3 dias na semana",
      "estilo": "Push / Legs / Pull condensado",
      "fase": "Manutenção / Sobrevivência"
    },
    "days": {
      "seg": {
        "label": "Dia 1",
        "color": "seg",
        "title": "Push — Peito + Ombro + Tríceps",
        "note": "Use em qualquer um dos 3 dias que sobrarem na semana, não precisa ser segunda de verdade. Cardio opcional: 20–30 min de bike depois do treino, se quiser.",
        "groups": [
          {
            "name": "Peito",
            "total": "11 séries",
            "split": [
              [
                "Médio",
                "ter",
                36
              ],
              [
                "Superior",
                "seg",
                36
              ],
              [
                "Inferior",
                "qua",
                28
              ]
            ],
            "exercises": [
              {
                "name": "Supino reto com barra",
                "scheme": "4×8–10",
                "target": "Peitoral geral (feixe esternocostal), deltoide anterior e tríceps — construtor de base de força e massa muscular.",
                "alts": [
                  "Supino reto com halteres",
                  "Supino reto articulado (Máquina)",
                  "Supino reto no Smith"
                ],
                "how": "Pegada um pouco além da largura dos ombros. Apoie pés, glúteos e escápulas com leve arco lombar natural. Desça a barra controlada até encostar suavemente na linha inferior dos mamilos, com cotovelos em ~70°. Empurre em linha reta/leve arco sem tirar as escápulas do banco."
              },
              {
                "name": "Supino inclinado com halteres",
                "scheme": "4×10–12",
                "target": "Peitoral superior",
                "alts": [
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa inclinado"
                ],
                "how": "Ajuste o banco em 30° a 40° (inclinação maior rouba trabalho para os ombros). Escápulas retraídas e travadas no banco. Desça os halteres em 2 a 3 segundos com os cotovelos a 45°–60° do tronco (nunca abertos a 90°). Empurre convergindo levemente no topo sem bater os halteres e sem perder a tensão nos cotovelos."
              },
              {
                "name": "Crossover na polia alta",
                "scheme": "3×12",
                "target": "Inferior / miolo",
                "alts": [
                  "Pec Deck (Peck Deck)",
                  "Mergulho nas paralelas ou máquina",
                  "Crucifixo declinado com halteres"
                ],
                "how": "Polias no ponto mais alto. Incline levemente o tronco à frente mantendo a coluna ereta. Puxe os cabos para baixo e para frente em direção ao umbigo/quadril, cruzando ligeiramente as mãos. Aperte o peitoral inferior por 1 segundo no ponto de pico."
              }
            ]
          },
          {
            "name": "Ombro",
            "total": "7 séries diretas",
            "exercises": [
              {
                "name": "Desenvolvimento com halteres",
                "scheme": "3×10",
                "target": "Deltoide anterior",
                "alts": [
                  "Desenvolvimento na máquina articulada",
                  "Desenvolvimento no Smith",
                  "Desenvolvimento Arnold"
                ],
                "how": "Sentado em banco com encosto a ~75°-80° (quase reto). Halteres na altura das orelhas com cotovelos a ~60° do tronco (não abertos a 90°). Empurre para cima até quase estender os braços, sem bater os halteres no topo. Desça até a linha do queixo."
              },
              {
                "name": "Elevação lateral",
                "scheme": "4×12–15",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral na máquina",
                  "Elevação lateral na polia",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Mantenha os cotovelos semi-flexionados fixos. Suba os braços no plano escapular (ligeiramente à frente da linha do corpo) até a horizontal. Congele meio segundo no topo e controle a fase excêntrica."
              }
            ]
          },
          {
            "name": "Tríceps",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Tríceps pulley com barra",
                "scheme": "4×10",
                "target": "Tríceps geral (cabeça lateral e medial) permitindo maior sobrecarga de peso.",
                "alts": [
                  "Tríceps pulley com corda",
                  "Tríceps na máquina articulada",
                  "Tríceps testa com barra W"
                ],
                "how": "Barra reta ou em V na polia alta. Pegada pronada. Cotovelos fixos ao lado das costelas. Empurre a barra para baixo até estender totalmente os cotovelos sem curvar os ombros para a frente."
              },
              {
                "name": "Tríceps testa",
                "scheme": "3×12",
                "target": "Cabeça longa e medial do tríceps — responsável pelo volume de braço visto de lado e de trás.",
                "alts": [
                  "Tríceps testa com halteres no banco",
                  "Tríceps testa na polia baixa com corda",
                  "Tríceps francês com halter"
                ],
                "how": "Deitado no banco reto, segure a barra W ou halteres acima do peito. Incline os braços ligeiramente para trás (em direção à cabeça). Flexione apenas os antebraços descendo a barra até a linha da testa/topo da cabeça e estenda sem mexer a posição do cotovelo."
              }
            ]
          },
          {
            "name": "Abdômen & Linha de Cintura",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação de pernas suspensa ou paralela",
                "scheme": "3×12–15",
                "target": "Reto abdominal porção inferior (infra) e iliopsoas — essencial para 'puxar' o abdômen inferior para dentro e fechar a linha de cintura.",
                "how": "Suspenso na barra ou apoiado no suporte de paralelas. Inicie o movimento fazendo uma báscula de quadril (enrolando a pelve para cima em direção ao umbigo), e não apenas levantando as pernas. Se estiver pesado, dobre os joelhos a 90°. Segure 1s no topo e desça controlando sem balançar o corpo.",
                "alts": [
                  "Abdominal infra no chão / banco declinado",
                  "Abdominal na polia alta com corda",
                  "Prancha abdominal com contração ativa"
                ]
              }
            ]
          }
        ],
        "division": "Push",
        "muscles": "Peito + Ombros + Tríceps"
      },
      "qua": {
        "label": "Dia 2",
        "color": "qua",
        "title": "Legs & Core — Pernas completo + Abdômen",
        "note": "Sem cardio nesse dia — poupe as pernas pro treino em si. Adicionei o hip thrust, que faltava pro glúteo receber trabalho direto.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Agachamento livre",
                "scheme": "4×8–10",
                "target": "Quadríceps geral",
                "alts": [
                  "Leg press 45°",
                  "Hack machine",
                  "Agachamento no Smith"
                ],
                "how": "Barra apoiada sobre o trapézio (não no pescoço). Pés na largura dos ombros levemente apontados para fora. Desça jogando o quadril para trás e joelhos acompanhando a ponta dos pés até as coxas ficarem paralelas ao chão. Suba com peito erguido."
              },
              {
                "name": "Cadeira extensora",
                "scheme": "4×12",
                "target": "Quadríceps isolado",
                "alts": [
                  "Leg press unilateral",
                  "Agachamento búlgaro com halteres",
                  "Passada (afundo) com halteres"
                ],
                "how": "Ajuste o encosto para o joelho ficar exatamente alinhado com o eixo giratório da máquina. Ajuste o rolo sobre o peito do pé. Estenda as pernas segurando 1 a 2 segundos no topo e desça em 3 segundos controlados sem deixar o peso bater."
              }
            ]
          },
          {
            "name": "Posterior",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Mesa flexora",
                "scheme": "4×10–12",
                "target": "Posterior de coxa",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              },
              {
                "name": "Stiff com halteres",
                "scheme": "3×10",
                "target": "Posterior, glúteo e lombar",
                "alts": [
                  "Stiff com barra",
                  "Levantamento terra romeno",
                  "Mesa flexora"
                ],
                "how": "Segure os halteres na frente das coxas. Coluna reta, peito estufado. Empurre o quadril para trás deixando os halteres descerem deslizando pelas pernas até a canela. Suba contraindo o glúteo."
              }
            ]
          },
          {
            "name": "Glúteos",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Hip thrust",
                "scheme": "3×10",
                "target": "Glúteo máximo com pico de tensão máxima no topo da extensão do quadril.",
                "alts": [
                  "Elevação pélvica na máquina articulada",
                  "Glúteo na polia baixa com caneleira",
                  "Stiff com barra"
                ],
                "how": "Apoie a parte superior das costas em um banco transversalmente. Barra acolchoada sobre o quadril. Pés na largura dos ombros. Empurre o quadril para cima até o tronco e coxas formarem uma linha horizontal reta, apertando o glúteo por 2 segundos."
              }
            ]
          },
          {
            "name": "Panturrilha",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha sentado",
                "scheme": "4×15",
                "target": "Músculo sóleo (músculo profundo da panturrilha que dá espessura e largura à perna).",
                "alts": [
                  "Panturrilha no leg press com joelhos flexionados",
                  "Panturrilha em pé na máquina",
                  "Panturrilha no Smith sentado com anilhas sob os pés"
                ],
                "how": "Sentado com joelhos a 90° e almofada sobre as coxas. Por estar com os joelhos dobrados, o gastrocnêmio fica encurtado e o sóleo assume quase todo o trabalho. Movimento lento: 2s subindo, 2s no pico e 3s descendo."
              }
            ]
          },
          {
            "name": "Abdômen",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Abdominal na polia",
                "scheme": "4×15–20",
                "target": "Reto abdominal superior e medial sob sobrecarga progressiva com cabo.",
                "alts": [
                  "Abdominal na máquina articulada de crunch",
                  "Abdominal no banco declinado com anilha",
                  "Elevação de pernas suspensa ou paralela"
                ],
                "how": "Ajoelhado de frente ou de costas para a polia alta, segure a corda atrás da nuca ou ao lado das orelhas. Trave o quadril imóvel e flexione o tronco enrolando as costelas em direção ao quadril (como se fosse se dobrar ao meio). NÃO puxe com os braços nem sente nos calcanhares. Aperte por 1s no fundo e suba controlado."
              }
            ]
          }
        ],
        "division": "Legs + Core",
        "muscles": "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      },
      "ter": {
        "label": "Dia 3",
        "color": "ter",
        "title": "Pull — Costas + Ombro posterior + Bíceps",
        "note": "Cardio opcional: 20–30 min de bike depois do treino, se quiser.",
        "groups": [
          {
            "name": "Costas",
            "total": "14 séries",
            "split": [
              [
                "Largura",
                "ter",
                50
              ],
              [
                "Espessura",
                "seg",
                50
              ]
            ],
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "4×10",
                "target": "Largura / dorsal",
                "alts": [
                  "Puxada na máquina articulada aberta",
                  "Puxada alta com triângulo",
                  "Barra fixa pronada (ou Graviton)"
                ],
                "how": "Pegada pronada cerca de 1,5x a largura dos ombros. Trave as coxas no apoio. Inicie o movimento deprimindo as escápulas e puxe a barra em direção ao queixo/peito superior, levando os cotovelos para baixo e para os bolsos de trás. Suba alongando totalmente os dorsais."
              },
              {
                "name": "Puxada alta com triângulo",
                "scheme": "3×11–12",
                "target": "Largura inferior",
                "alts": [
                  "Puxada alta neutra na máquina",
                  "Puxada alta aberta",
                  "Remada baixa com triângulo"
                ],
                "how": "Instale o triângulo na puxada alta. Segure na pegada neutra. Puxe levando o triângulo ao peito e jogando os cotovelos colados ao tronco. Mantenha o peito aberto e não balance a lombar para puxar."
              },
              {
                "name": "Remada baixa com triângulo",
                "scheme": "4×10",
                "target": "Espessura / miolo",
                "alts": [
                  "Remada articulada unilateral na máquina",
                  "Remada curvada com halteres",
                  "Remada baixa com barra pegada aberta"
                ],
                "how": "Sentado com os joelhos levemente destravados, coluna ereta e peito aberto. Puxe o triângulo até o umbigo, puxando os cotovelos para trás e aproximando as escápulas. Evite usar impulso do tronco balançando para frente e para trás."
              },
              {
                "name": "Remada curvada",
                "scheme": "3×10",
                "target": "Densidade geral",
                "alts": [
                  "Remada articulada na máquina (peito apoiado)",
                  "Remada cavalinho",
                  "Remada curvada com halteres"
                ],
                "how": "Pés na largura dos ombros, incline o tronco em ~45° com peito aberto e coluna neutra. Puxe a barra em direção ao umbigo rente às coxas, puxando com os cotovelos e fechando as escápulas. Controle a descida sem arredondar a lombar."
              }
            ]
          },
          {
            "name": "Ombro posterior",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Crucifixo inverso",
                "scheme": "4×12",
                "target": "Deltoide posterior",
                "alts": [
                  "Crucifixo inverso na máquina (Peck Deck inverso)",
                  "Face pull na polia com corda",
                  "Crucifixo inverso na polia cruzada"
                ],
                "how": "Tronco inclinado a ~45° ou deitado de bruços no banco inclinado. Com cotovelos semi-flexionados, abra os braços para os lados focando em contrair a parte de trás do ombro, e não apenas espremer as escápulas. Desça com controle."
              }
            ]
          },
          {
            "name": "Bíceps",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Rosca direta W",
                "scheme": "4×10",
                "target": "Massa e densidade do bíceps com conforto articular para os punhos.",
                "alts": [
                  "Rosca direta na polia baixa",
                  "Rosca direta com halteres",
                  "Rosca Scott com barra W"
                ],
                "how": "Segure nas curvas internas da barra W. Mantenha os ombros abaixados e trave os cotovelos no mesmo lugar. Suba concentrado e desça em 3 segundos sem usar embalo do quadril."
              },
              {
                "name": "Rosca martelo",
                "scheme": "3×12",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "alts": [
                  "Rosca martelo na polia com corda",
                  "Rosca martelo no banco Scott",
                  "Rosca martelo cross-body com halteres"
                ],
                "how": "Pegada neutra (palmas viradas uma para a outra o tempo todo). Suba os halteres em direção aos ombros mantendo os cotovelos fixos. Segure 1s no topo e desça em 3 segundos sentindo a lateral do braço e antebraço queimar."
              }
            ]
          }
        ],
        "division": "Pull",
        "muscles": "Costas + Ombro posterior + Bíceps"
      }
    },
    "division": "Push / Legs + Core / Pull",
    "divisionMuscles": "Peito + Ombros + Tríceps → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen → Costas + Ombro posterior + Bíceps",
    "divisionDescription": "Semana apertada: 3 dias com Push, Legs + Core e Pull, cobrindo o corpo todo com cada grupo 1x. Pode ser feito em quaisquer 3 dias livres da semana."
  },
  "em4": {
    "label": "Emergência 4D (4 Dias)",
    "desc": "4 dias — Para semanas curtas ou feriados. Push, Pull e Legs completos + 1 dia de Upper para fechar o corpo todo.",
    "category": "UTIL",
    "tags": [
      "EMERGÊNCIA",
      "4 DIAS",
      "COMPLETO"
    ],
    "meta": {
      "foco": "Treino completo e balanceado em 4 dias",
      "frequencia": "4 dias na semana",
      "estilo": "Push/Pull/Legs + Upper de reforço",
      "fase": "Adaptação de Rotina"
    },
    "days": {
      "seg": {
        "label": "Dia 1",
        "color": "seg",
        "title": "Push — Peito + Ombro + Tríceps",
        "note": "Recebe reforço no Dia 4, então o peito fecha a semana bem perto de 2x.",
        "groups": [
          {
            "name": "Peito",
            "total": "9 séries",
            "exercises": [
              {
                "name": "Supino reto com barra",
                "scheme": "4×8–10",
                "target": "Peitoral geral (feixe esternocostal), deltoide anterior e tríceps — construtor de base de força e massa muscular.",
                "alts": [
                  "Supino reto com halteres",
                  "Supino reto articulado (Máquina)",
                  "Supino reto no Smith"
                ],
                "how": "Pegada um pouco além da largura dos ombros. Apoie pés, glúteos e escápulas com leve arco lombar natural. Desça a barra controlada até encostar suavemente na linha inferior dos mamilos, com cotovelos em ~70°. Empurre em linha reta/leve arco sem tirar as escápulas do banco."
              },
              {
                "name": "Supino inclinado com halteres",
                "scheme": "3×10–12",
                "target": "Peitoral superior",
                "alts": [
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa inclinado"
                ],
                "how": "Ajuste o banco em 30° a 40° (inclinação maior rouba trabalho para os ombros). Escápulas retraídas e travadas no banco. Desça os halteres em 2 a 3 segundos com os cotovelos a 45°–60° do tronco (nunca abertos a 90°). Empurre convergindo levemente no topo sem bater os halteres e sem perder a tensão nos cotovelos."
              },
              {
                "name": "Crossover na polia alta",
                "scheme": "2×12",
                "target": "Inferior / miolo",
                "alts": [
                  "Pec Deck (Peck Deck)",
                  "Mergulho nas paralelas ou máquina",
                  "Crucifixo declinado com halteres"
                ],
                "how": "Polias no ponto mais alto. Incline levemente o tronco à frente mantendo a coluna ereta. Puxe os cabos para baixo e para frente em direção ao umbigo/quadril, cruzando ligeiramente as mãos. Aperte o peitoral inferior por 1 segundo no ponto de pico."
              }
            ]
          },
          {
            "name": "Ombro",
            "total": "6 séries diretas",
            "exercises": [
              {
                "name": "Desenvolvimento com halteres",
                "scheme": "3×10",
                "target": "Deltoide anterior",
                "alts": [
                  "Desenvolvimento na máquina articulada",
                  "Desenvolvimento no Smith",
                  "Desenvolvimento Arnold"
                ],
                "how": "Sentado em banco com encosto a ~75°-80° (quase reto). Halteres na altura das orelhas com cotovelos a ~60° do tronco (não abertos a 90°). Empurre para cima até quase estender os braços, sem bater os halteres no topo. Desça até a linha do queixo."
              },
              {
                "name": "Elevação lateral",
                "scheme": "3×12–15",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral na máquina",
                  "Elevação lateral na polia",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Mantenha os cotovelos semi-flexionados fixos. Suba os braços no plano escapular (ligeiramente à frente da linha do corpo) até a horizontal. Congele meio segundo no topo e controle a fase excêntrica."
              }
            ]
          },
          {
            "name": "Tríceps",
            "total": "5 séries",
            "exercises": [
              {
                "name": "Tríceps pulley com barra",
                "scheme": "3×10",
                "target": "Tríceps geral (cabeça lateral e medial) permitindo maior sobrecarga de peso.",
                "alts": [
                  "Tríceps pulley com corda",
                  "Tríceps na máquina articulada",
                  "Tríceps testa com barra W"
                ],
                "how": "Barra reta ou em V na polia alta. Pegada pronada. Cotovelos fixos ao lado das costelas. Empurre a barra para baixo até estender totalmente os cotovelos sem curvar os ombros para a frente."
              },
              {
                "name": "Tríceps testa",
                "scheme": "2×12",
                "target": "Cabeça longa e medial do tríceps — responsável pelo volume de braço visto de lado e de trás.",
                "alts": [
                  "Tríceps testa com halteres no banco",
                  "Tríceps testa na polia baixa com corda",
                  "Tríceps francês com halter"
                ],
                "how": "Deitado no banco reto, segure a barra W ou halteres acima do peito. Incline os braços ligeiramente para trás (em direção à cabeça). Flexione apenas os antebraços descendo a barra até a linha da testa/topo da cabeça e estenda sem mexer a posição do cotovelo."
              }
            ]
          }
        ],
        "division": "Push",
        "muscles": "Peito + Ombros + Tríceps"
      },
      "ter": {
        "label": "Dia 2",
        "color": "ter",
        "title": "Pull — Costas + Ombro posterior + Bíceps",
        "note": "Também recebe reforço no Dia 4 — costas fica perto de 2x na semana.",
        "groups": [
          {
            "name": "Costas",
            "total": "12 séries",
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "4×10",
                "target": "Largura / dorsal",
                "alts": [
                  "Puxada na máquina articulada aberta",
                  "Puxada alta com triângulo",
                  "Barra fixa pronada (ou Graviton)"
                ],
                "how": "Pegada pronada cerca de 1,5x a largura dos ombros. Trave as coxas no apoio. Inicie o movimento deprimindo as escápulas e puxe a barra em direção ao queixo/peito superior, levando os cotovelos para baixo e para os bolsos de trás. Suba alongando totalmente os dorsais."
              },
              {
                "name": "Remada curvada",
                "scheme": "3×10",
                "target": "Espessura de costas: trapézio médio/inferior, romboides e dorsal geral.",
                "alts": [
                  "Remada articulada na máquina (peito apoiado)",
                  "Remada cavalinho",
                  "Remada curvada com halteres"
                ],
                "how": "Pés na largura dos ombros, incline o tronco em ~45° com peito aberto e coluna neutra. Puxe a barra em direção ao umbigo rente às coxas, puxando com os cotovelos e fechando as escápulas. Controle a descida sem arredondar a lombar."
              },
              {
                "name": "Puxada alta com triângulo",
                "scheme": "3×11–12",
                "target": "Largura inferior",
                "alts": [
                  "Puxada alta neutra na máquina",
                  "Puxada alta aberta",
                  "Remada baixa com triângulo"
                ],
                "how": "Instale o triângulo na puxada alta. Segure na pegada neutra. Puxe levando o triângulo ao peito e jogando os cotovelos colados ao tronco. Mantenha o peito aberto e não balance a lombar para puxar."
              },
              {
                "name": "Remada baixa com triângulo",
                "scheme": "2×10",
                "target": "Romboides / trapézio",
                "alts": [
                  "Remada articulada unilateral na máquina",
                  "Remada curvada com halteres",
                  "Remada baixa com barra pegada aberta"
                ],
                "how": "Sentado com os joelhos levemente destravados, coluna ereta e peito aberto. Puxe o triângulo até o umbigo, puxando os cotovelos para trás e aproximando as escápulas. Evite usar impulso do tronco balançando para frente e para trás."
              }
            ]
          },
          {
            "name": "Ombro posterior",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Crucifixo inverso",
                "scheme": "3×12",
                "target": "Deltoide posterior",
                "alts": [
                  "Crucifixo inverso na máquina (Peck Deck inverso)",
                  "Face pull na polia com corda",
                  "Crucifixo inverso na polia cruzada"
                ],
                "how": "Tronco inclinado a ~45° ou deitado de bruços no banco inclinado. Com cotovelos semi-flexionados, abra os braços para os lados focando em contrair a parte de trás do ombro, e não apenas espremer as escápulas. Desça com controle."
              }
            ]
          },
          {
            "name": "Bíceps",
            "total": "5 séries",
            "exercises": [
              {
                "name": "Rosca direta W",
                "scheme": "3×10",
                "target": "Massa e densidade do bíceps com conforto articular para os punhos.",
                "alts": [
                  "Rosca direta na polia baixa",
                  "Rosca direta com halteres",
                  "Rosca Scott com barra W"
                ],
                "how": "Segure nas curvas internas da barra W. Mantenha os ombros abaixados e trave os cotovelos no mesmo lugar. Suba concentrado e desça em 3 segundos sem usar embalo do quadril."
              },
              {
                "name": "Rosca martelo",
                "scheme": "2×12",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "alts": [
                  "Rosca martelo na polia com corda",
                  "Rosca martelo no banco Scott",
                  "Rosca martelo cross-body com halteres"
                ],
                "how": "Pegada neutra (palmas viradas uma para a outra o tempo todo). Suba os halteres em direção aos ombros mantendo os cotovelos fixos. Segure 1s no topo e desça em 3 segundos sentindo a lateral do braço e antebraço queimar."
              }
            ]
          }
        ],
        "division": "Pull",
        "muscles": "Costas + Ombro posterior + Bíceps"
      },
      "qua": {
        "label": "Dia 3",
        "color": "qua",
        "title": "Pernas completas",
        "note": "Fica 1x mesmo — é a que mais pede recuperação, não compensa espremer 2x numa semana de 4 dias.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Agachamento livre",
                "scheme": "4×8–10",
                "target": "Quadríceps geral",
                "alts": [
                  "Leg press 45°",
                  "Hack machine",
                  "Agachamento no Smith"
                ],
                "how": "Barra apoiada sobre o trapézio (não no pescoço). Pés na largura dos ombros levemente apontados para fora. Desça jogando o quadril para trás e joelhos acompanhando a ponta dos pés até as coxas ficarem paralelas ao chão. Suba com peito erguido."
              },
              {
                "name": "Cadeira extensora",
                "scheme": "4×12",
                "target": "Quadríceps isolado",
                "alts": [
                  "Leg press unilateral",
                  "Agachamento búlgaro com halteres",
                  "Passada (afundo) com halteres"
                ],
                "how": "Ajuste o encosto para o joelho ficar exatamente alinhado com o eixo giratório da máquina. Ajuste o rolo sobre o peito do pé. Estenda as pernas segurando 1 a 2 segundos no topo e desça em 3 segundos controlados sem deixar o peso bater."
              }
            ]
          },
          {
            "name": "Posterior",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Mesa flexora",
                "scheme": "3×10–12",
                "target": "Posterior de coxa",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              },
              {
                "name": "Stiff com halteres",
                "scheme": "3×10",
                "target": "Posterior, glúteo e lombar",
                "alts": [
                  "Stiff com barra",
                  "Levantamento terra romeno",
                  "Mesa flexora"
                ],
                "how": "Segure os halteres na frente das coxas. Coluna reta, peito estufado. Empurre o quadril para trás deixando os halteres descerem deslizando pelas pernas até a canela. Suba contraindo o glúteo."
              }
            ]
          },
          {
            "name": "Glúteos",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Hip thrust",
                "scheme": "3×10",
                "target": "Glúteo máximo com pico de tensão máxima no topo da extensão do quadril.",
                "alts": [
                  "Elevação pélvica na máquina articulada",
                  "Glúteo na polia baixa com caneleira",
                  "Stiff com barra"
                ],
                "how": "Apoie a parte superior das costas em um banco transversalmente. Barra acolchoada sobre o quadril. Pés na largura dos ombros. Empurre o quadril para cima até o tronco e coxas formarem uma linha horizontal reta, apertando o glúteo por 2 segundos."
              }
            ]
          },
          {
            "name": "Panturrilha e abdômen",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Panturrilha em pé",
                "scheme": "3×15",
                "target": "Gastrocnêmio com joelhos estendidos para máximo recrutamento de fibras rápidas.",
                "alts": [
                  "Panturrilha no Leg Press 45°",
                  "Panturrilha sentado na máquina",
                  "Panturrilha unilateral com halter"
                ],
                "how": "Apoie as almofadas nos ombros. Joelhos quase esticados (ligeiramente destravados). Desça devagar até o calcanhar descer além da plataforma e suba com força máxima na ponta dos pés sem quicar."
              },
              {
                "name": "Abdominal na polia",
                "scheme": "3×15–20",
                "target": "Reto abdominal superior e medial sob sobrecarga progressiva com cabo.",
                "alts": [
                  "Abdominal na máquina articulada de crunch",
                  "Abdominal no banco declinado com anilha",
                  "Elevação de pernas suspensa ou paralela"
                ],
                "how": "Ajoelhado de frente ou de costas para a polia alta, segure a corda atrás da nuca ou ao lado das orelhas. Trave o quadril imóvel e flexione o tronco enrolando as costelas em direção ao quadril (como se fosse se dobrar ao meio). NÃO puxe com os braços nem sente nos calcanhares. Aperte por 1s no fundo e suba controlado."
              }
            ]
          }
        ],
        "division": "Legs",
        "muscles": "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      },
      "qui": {
        "label": "Dia 4",
        "color": "qui",
        "title": "Upper manutenção — Peito + Costas + Ombro + Braço",
        "note": "O dia que salva a semana: passa rápido por tudo de novo, com volume baixo, só pra dar a 2ª frequência e não perder o ganho.",
        "groups": [
          {
            "name": "Peito + Costas",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Supino inclinado na máquina",
                "scheme": "3×10–12",
                "target": "Peitoral, manutenção",
                "alts": [
                  "Supino inclinado com halteres",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa (de baixo pra cima)"
                ],
                "how": "Ajuste a altura do assento para que as manoplas fiquem na linha da clavícula/peito superior. Encoste a lombar e retraia as escápulas. Empurre com força controlada e segure 2 a 3 segundos na volta sem deixar as placas baterem no descanso."
              },
              {
                "name": "Remada cavalinho",
                "scheme": "3×10",
                "target": "Costas, manutenção",
                "alts": [
                  "Remada curvada com barra",
                  "Remada na máquina articulada (peito apoiado)",
                  "Remada baixa com triângulo"
                ],
                "how": "Posicione-se sobre a barra T ou no aparelho de remada cavalinho. Com peito aberto e lombar firme, puxe o pegador até tocar a parte inferior do abdômen. Puxe liderando pelos cotovelos e segure o pico de contração por 1 segundo."
              }
            ]
          },
          {
            "name": "Ombro",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação lateral na polia",
                "scheme": "3×12–15",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral com halteres",
                  "Elevação lateral na máquina",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Polia no ponto mais baixo ao lado ou atrás do corpo. Puxe o cabo suavemente cruzando o corpo até a linha do ombro. A polia garante tensão mecânica contínua mesmo na parte de baixo do movimento, onde o halter perde força."
              }
            ]
          },
          {
            "name": "Bíceps + Tríceps",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Rosca inclinada",
                "scheme": "2×10–12",
                "target": "Bíceps, manutenção",
                "alts": [
                  "Rosca alternada inclinada com halteres",
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca Scott com halteres"
                ],
                "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento."
              },
              {
                "name": "Tríceps corda",
                "scheme": "2×10–15",
                "target": "Tríceps, manutenção",
                "alts": [
                  "Tríceps pulley com barra",
                  "Tríceps unilateral na polia",
                  "Tríceps testa com halteres"
                ],
                "how": "Mantenha o peito estufado e ombros imóveis. Estenda os cotovelos empurrando o peso para baixo e abrindo a corda rente às coxas. Segure 1s na contração máxima."
              }
            ]
          },
          {
            "name": "Abdômen & Linha de Cintura",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação de pernas suspensa ou paralela",
                "scheme": "3×12–15",
                "target": "Reto abdominal porção inferior (infra) e iliopsoas — essencial para 'puxar' o abdômen inferior para dentro e fechar a linha de cintura.",
                "how": "Suspenso na barra ou apoiado no suporte de paralelas. Inicie o movimento fazendo uma báscula de quadril (enrolando a pelve para cima em direção ao umbigo), e não apenas levantando as pernas. Se estiver pesado, dobre os joelhos a 90°. Segure 1s no topo e desça controlando sem balançar o corpo.",
                "alts": [
                  "Abdominal infra no chão / banco declinado",
                  "Abdominal na polia alta com corda",
                  "Prancha abdominal com contração ativa"
                ]
              }
            ]
          }
        ],
        "division": "Upper (Maintenance)",
        "muscles": "Peito + Costas + Ombro lateral + Bíceps + Tríceps"
      }
    },
    "division": "Push / Pull / Legs / Upper (Maintenance)",
    "divisionMuscles": "Peito + Ombros + Tríceps → Costas + Ombro posterior + Bíceps → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen → Peito + Costas + Ombro lateral + Bíceps + Tríceps",
    "divisionDescription": "Push, Pull e Legs em dias dedicados (1x cada), mais um Upper de manutenção no 4º dia que dá a segunda passada em peito, costas, ombros e braços."
  }
};

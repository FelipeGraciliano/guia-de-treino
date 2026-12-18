import type { WorkoutPlan } from '../../types/workout';

export const PLANS_PART: Record<string, WorkoutPlan> = {
  "a": {
    "label": "Plano A · Misto 2x (5 Dias)",
    "desc": "5 dias — Membros superiores 2x na semana, pernas concentradas 1x. Ótimo equilíbrio para quem foca no tronco.",
    "category": "A",
    "tags": [
      "HIPERTROFIA",
      "5 DIAS",
      "TRONCO 2X",
      "PERNAS 1X"
    ],
    "meta": {
      "foco": "Peito/Costas/Ombro/Bíceps/Tríceps 2x na semana + Pernas 1x",
      "frequencia": "5 dias (Seg a Sex)",
      "estilo": "Divisão mista por grupamento",
      "fase": "Hipertrofia Geral de Tronco"
    },
    "division": "Chest + Triceps + Lateral Delts / Back + Biceps + Rear Delts / Legs / Shoulders + Arms / Chest + Back",
    "divisionMuscles": "Peito + Tríceps + Ombro lateral → Costas + Trapézio + Bíceps + Ombro posterior → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen → Ombros + Bíceps + Tríceps → Peito + Costas + Trapézio",
    "divisionDescription": "Divisão mista: cada dia agrupa músculos diferentes (peito + tríceps, costas + bíceps, pernas, ombros + braços e peito + costas), sem uma lógica única de agrupamento. Peito, costas, ombros e braços aparecem 2x na semana; pernas 1x.",
    "days": {
      "seg": {
        "label": "Segunda",
        "color": "seg",
        "title": "Peito + Tríceps + Ombro lateral",
        "groups": [
          {
            "name": "Peito",
            "total": "11 séries",
            "split": [
              [
                "Superior",
                "seg",
                40
              ],
              [
                "Médio",
                "ter",
                35
              ],
              [
                "Inferior",
                "qua",
                25
              ]
            ],
            "exercises": [
              {
                "name": "Supino inclinado com halteres",
                "scheme": "3×6–10",
                "target": "Peitoral superior",
                "alts": [
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa inclinado"
                ],
                "how": "Ajuste o banco em 30° a 40° (inclinação maior rouba trabalho para os ombros). Escápulas retraídas e travadas no banco. Desça os halteres em 2 a 3 segundos com os cotovelos a 45°–60° do tronco (nunca abertos a 90°). Empurre convergindo levemente no topo sem bater os halteres e sem perder a tensão nos cotovelos."
              },
              {
                "name": "Supino reto com barra",
                "scheme": "3×6–10",
                "target": "Peitoral geral (feixe esternocostal), deltoide anterior e tríceps — construtor de base de força e massa muscular.",
                "alts": [
                  "Supino reto com halteres",
                  "Supino reto articulado (Máquina)",
                  "Supino reto no Smith"
                ],
                "how": "Pegada um pouco além da largura dos ombros. Apoie pés, glúteos e escápulas com leve arco lombar natural. Desça a barra controlada até encostar suavemente na linha inferior dos mamilos, com cotovelos em ~70°. Empurre em linha reta/leve arco sem tirar as escápulas do banco."
              },
              {
                "name": "Crossover na polia alta",
                "scheme": "3×10–15",
                "target": "Ênfase na região inferior",
                "alts": [
                  "Pec Deck (Peck Deck)",
                  "Mergulho nas paralelas ou máquina",
                  "Crucifixo declinado com halteres"
                ],
                "how": "Polias no ponto mais alto. Incline levemente o tronco à frente mantendo a coluna ereta. Puxe os cabos para baixo e para frente em direção ao umbigo/quadril, cruzando ligeiramente as mãos. Aperte o peitoral inferior por 1 segundo no ponto de pico."
              },
              {
                "name": "Crucifixo / Pec Deck",
                "scheme": "2×10–15",
                "target": "Peitoral geral, encurtamento",
                "alts": [
                  "Crucifixo com halteres no banco reto",
                  "Crossover na polia média",
                  "Crucifixo na máquina articulada"
                ],
                "how": "Ajuste o assento para que as manoplas fiquem na altura do meio do peito. Mantenha peito estufado e escápulas apoiadas no encosto. Feche os braços em arco apertando o peito no centro e retorne alongando sem deixar os pesos encostarem."
              }
            ]
          },
          {
            "name": "Tríceps",
            "total": "8 séries diretas",
            "split": [
              [
                "Cabeça longa",
                "seg",
                50
              ],
              [
                "Lateral/medial",
                "ter",
                50
              ]
            ],
            "exercises": [
              {
                "name": "Tríceps testa",
                "scheme": "3×8–12",
                "target": "Cabeça longa e medial do tríceps — responsável pelo volume de braço visto de lado e de trás.",
                "alts": [
                  "Tríceps testa com halteres no banco",
                  "Tríceps testa na polia baixa com corda",
                  "Tríceps francês com halter"
                ],
                "how": "Deitado no banco reto, segure a barra W ou halteres acima do peito. Incline os braços ligeiramente para trás (em direção à cabeça). Flexione apenas os antebraços descendo a barra até a linha da testa/topo da cabeça e estenda sem mexer a posição do cotovelo."
              },
              {
                "name": "Tríceps pulley com barra",
                "scheme": "3×8–12",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com corda",
                  "Tríceps na máquina articulada",
                  "Tríceps testa com barra W"
                ],
                "how": "Barra reta ou em V na polia alta. Pegada pronada. Cotovelos fixos ao lado das costelas. Empurre a barra para baixo até estender totalmente os cotovelos sem curvar os ombros para a frente."
              },
              {
                "name": "Tríceps acima da cabeça na corda",
                "scheme": "2×10–15",
                "target": "Cabeça longa com tensão constante proporcionada pelo cabo no ponto de maior alongamento.",
                "alts": [
                  "Tríceps francês com halter",
                  "Tríceps testa na polia",
                  "Tríceps na máquina de extensão"
                ],
                "how": "De costas para a polia baixa ou média, segure a corda atrás da cabeça. Dê um passo à frente com tronco inclinado. Estenda os braços para frente e para cima abrindo as pontas da corda no final."
              }
            ]
          },
          {
            "name": "Ombro lateral",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação lateral",
                "scheme": "3×12–20",
                "target": "Deltoide lateral",
                "advanced": "🔥 Drop-set na última",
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
            "name": "Panturrilhas",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha sentado",
                "scheme": "4×12–20",
                "target": "Sóleo (2ª frequência da semana)",
                "alts": [
                  "Panturrilha no leg press com joelhos flexionados",
                  "Panturrilha em pé na máquina",
                  "Panturrilha no Smith sentado com anilhas sob os pés"
                ],
                "how": "Sentado com joelhos a 90° e almofada sobre as coxas. Por estar com os joelhos dobrados, o gastrocnêmio fica encurtado e o sóleo assume quase todo o trabalho. Movimento lento: 2s subindo, 2s no pico e 3s descendo."
              }
            ]
          }
        ],
        "division": "Chest + Triceps + Lateral Delts",
        "muscles": "Peito + Tríceps + Ombro lateral"
      },
      "ter": {
        "label": "Terça",
        "color": "ter",
        "title": "Costas + Bíceps + Ombro posterior",
        "groups": [
          {
            "name": "Costas",
            "total": "12 séries",
            "split": [
              [
                "Largura",
                "ter",
                50
              ],
              [
                "Espessura",
                "seg",
                25
              ],
              [
                "Detalhe",
                "qui",
                25
              ]
            ],
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "3×6–10",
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
                "scheme": "3×8–12",
                "target": "Dorsal, maior amplitude",
                "alts": [
                  "Puxada alta neutra na máquina",
                  "Puxada alta aberta",
                  "Remada baixa com triângulo"
                ],
                "how": "Instale o triângulo na puxada alta. Segure na pegada neutra. Puxe levando o triângulo ao peito e jogando os cotovelos colados ao tronco. Mantenha o peito aberto e não balance a lombar para puxar."
              },
              {
                "name": "Remada curvada",
                "scheme": "3×6–10",
                "target": "Espessura de costas: trapézio médio/inferior, romboides e dorsal geral.",
                "alts": [
                  "Remada articulada na máquina (peito apoiado)",
                  "Remada cavalinho",
                  "Remada curvada com halteres"
                ],
                "how": "Pés na largura dos ombros, incline o tronco em ~45° com peito aberto e coluna neutra. Puxe a barra em direção ao umbigo rente às coxas, puxando com os cotovelos e fechando as escápulas. Controle a descida sem arredondar a lombar."
              },
              {
                "name": "Remada baixa com triângulo",
                "scheme": "3×8–12",
                "target": "Romboides / trapézio médio",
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
            "name": "Trapézio",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Encolhimento com halteres",
                "scheme": "3×10–15",
                "target": "Trapézio superior",
                "alts": [
                  "Encolhimento na máquina articulada ou Smith",
                  "Encolhimento com barra pela frente",
                  "Encolhimento na polia baixa com barra"
                ],
                "how": "Halteres ao lado do corpo com pegada neutra. Eleve os ombros reto para cima em direção às orelhas (NUNCA faça giros com os ombros para não desgastar o manguito). Segure 2 segundos no topo e desça sentindo o peso alongar o trapézio."
              }
            ]
          },
          {
            "name": "Bíceps",
            "total": "8 séries diretas",
            "split": [
              [
                "Cabeça longa",
                "seg",
                47
              ],
              [
                "Cabeça curta",
                "ter",
                28
              ],
              [
                "Braquial",
                "qua",
                25
              ]
            ],
            "exercises": [
              {
                "name": "Rosca direta W",
                "scheme": "3×6–10",
                "target": "Massa e densidade do bíceps com conforto articular para os punhos.",
                "alts": [
                  "Rosca direta na polia baixa",
                  "Rosca direta com halteres",
                  "Rosca Scott com barra W"
                ],
                "how": "Segure nas curvas internas da barra W. Mantenha os ombros abaixados e trave os cotovelos no mesmo lugar. Suba concentrado e desça em 3 segundos sem usar embalo do quadril."
              },
              {
                "name": "Rosca inclinada",
                "scheme": "3×8–12",
                "target": "Cabeça longa do bíceps (pico do bíceps) através do alongamento máximo atrás do tronco.",
                "alts": [
                  "Rosca alternada inclinada com halteres",
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca Scott com halteres"
                ],
                "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento."
              },
              {
                "name": "Rosca martelo",
                "scheme": "2×10–15",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "alts": [
                  "Rosca martelo na polia com corda",
                  "Rosca martelo no banco Scott",
                  "Rosca martelo cross-body com halteres"
                ],
                "how": "Pegada neutra (palmas viradas uma para a outra o tempo todo). Suba os halteres em direção aos ombros mantendo os cotovelos fixos. Segure 1s no topo e desça em 3 segundos sentindo a lateral do braço e antebraço queimar."
              }
            ]
          },
          {
            "name": "Ombro posterior",
            "total": "",
            "exercises": [
              {
                "name": "Crucifixo inverso",
                "scheme": "2×12–20",
                "target": "Deltoide posterior",
                "alts": [
                  "Crucifixo inverso na máquina (Peck Deck inverso)",
                  "Face pull na polia com corda",
                  "Crucifixo inverso na polia cruzada"
                ],
                "how": "Tronco inclinado a ~45° ou deitado de bruços no banco inclinado. Com cotovelos semi-flexionados, abra os braços para os lados focando em contrair a parte de trás do ombro, e não apenas espremer as escápulas. Desça com controle."
              }
            ]
          }
        ],
        "division": "Back + Biceps + Rear Delts",
        "muscles": "Costas + Trapézio + Bíceps + Ombro posterior"
      },
      "qua": {
        "label": "Quarta",
        "color": "qua",
        "title": "Pernas completas",
        "note": "Treino pesado e completo — não empilha série em cima de série à toa em cada região.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "9 séries",
            "exercises": [
              {
                "name": "Agachamento livre",
                "scheme": "3×6–10",
                "target": "Quadríceps, glúteos e estabilização de core — o exercício composto número 1 para pernas.",
                "alts": [
                  "Leg press 45°",
                  "Hack machine",
                  "Agachamento no Smith"
                ],
                "how": "Barra apoiada sobre o trapézio (não no pescoço). Pés na largura dos ombros levemente apontados para fora. Desça jogando o quadril para trás e joelhos acompanhando a ponta dos pés até as coxas ficarem paralelas ao chão. Suba com peito erguido."
              },
              {
                "name": "Leg press 45°",
                "scheme": "3×8–12",
                "target": "Quadríceps geral, glúteos e adutores com segurança máxima para a coluna lombar.",
                "alts": [
                  "Agachamento livre com barra",
                  "Hack machine",
                  "Leg press horizontal (Máquina)"
                ],
                "how": "Pés na largura dos ombros no meio da plataforma. Desça a plataforma flexionando os joelhos até formar ~90° SEM descolar o quadril e a lombar do encosto. Empurre com os calcanhares sem hiperestender ou travar os joelhos no topo."
              },
              {
                "name": "Cadeira extensora",
                "scheme": "3×10–15",
                "target": "Isolamento do reto femoral e vastos do quadríceps — definição e queimação pura.",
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
            "name": "Posterior e Glúteos",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Stiff",
                "scheme": "3×8–12",
                "target": "Isquiotibiais (posteriores de coxa) e glúteos na posição de alongamento profundo.",
                "alts": [
                  "Stiff com halteres",
                  "Levantamento terra romeno no Smith",
                  "Mesa flexora"
                ],
                "how": "Pés na largura do quadril. Joelhos ligeiramente destravados (mas fixos durante o movimento). Projete o quadril para trás como se quisesse tocar a parede atrás de você, descendo a barra rente às pernas até sentir os posteriores esticarem. Suba empurrando com o quadril."
              },
              {
                "name": "Mesa flexora",
                "scheme": "3×8–12",
                "target": "Isolamento dos isquiotibiais (bíceps femoral, semitendíneo) em posição deitada.",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              },
              {
                "name": "Hip thrust",
                "scheme": "2×8–12",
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
            "name": "Panturrilhas",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha em pé",
                "scheme": "4×10–15",
                "target": "Gastrocnêmio com joelhos estendidos para máximo recrutamento de fibras rápidas.",
                "alts": [
                  "Panturrilha no Leg Press 45°",
                  "Panturrilha sentado na máquina",
                  "Panturrilha unilateral com halter"
                ],
                "how": "Apoie as almofadas nos ombros. Joelhos quase esticados (ligeiramente destravados). Desça devagar até o calcanhar descer além da plataforma e suba com força máxima na ponta dos pés sem quicar."
              }
            ]
          },
          {
            "name": "Abdômen & Linha de Cintura",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação de pernas",
                "scheme": "3×10–15",
                "target": "Abdômen inferior e transverso abdominal.",
                "alts": [
                  "Elevação de pernas suspensa na barra",
                  "Abdominal infra no banco declinado",
                  "Abdominal na polia com corda"
                ],
                "how": "Deitado no chão ou banco, mãos sob o quadril ou segurando a barra. Eleve as pernas enrolando a pelve e desça em 3 segundos sem deixar a lombar arquear descolando do chão."
              }
            ]
          }
        ],
        "division": "Legs",
        "muscles": "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      },
      "qui": {
        "label": "Quinta",
        "color": "qui",
        "title": "Ombros + Braços",
        "note": "Estímulo forte nos músculos que já trabalharam indiretamente no peito e nas costas.",
        "groups": [
          {
            "name": "Ombros",
            "total": "12 séries diretas",
            "split": [
              [
                "Lateral",
                "ter",
                50
              ],
              [
                "Posterior",
                "qua",
                33
              ],
              [
                "Anterior",
                "seg",
                17
              ]
            ],
            "exercises": [
              {
                "name": "Desenvolvimento com halteres",
                "scheme": "3×6–10",
                "target": "Deltoide anterior",
                "alts": [
                  "Desenvolvimento na máquina articulada",
                  "Desenvolvimento no Smith",
                  "Desenvolvimento Arnold"
                ],
                "how": "Sentado em banco com encosto a ~75°-80° (quase reto). Halteres na altura das orelhas com cotovelos a ~60° do tronco (não abertos a 90°). Empurre para cima até quase estender os braços, sem bater os halteres no topo. Desça até a linha do queixo."
              },
              {
                "name": "Elevação lateral na polia",
                "scheme": "4×10–20",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral com halteres",
                  "Elevação lateral na máquina",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Polia no ponto mais baixo ao lado ou atrás do corpo. Puxe o cabo suavemente cruzando o corpo até a linha do ombro. A polia garante tensão mecânica contínua mesmo na parte de baixo do movimento, onde o halter perde força."
              },
              {
                "name": "Elevação lateral inclinada no banco",
                "scheme": "2×12–20",
                "target": "Deltoide lateral, isolamento estrito",
                "alts": [
                  "Elevação lateral na polia",
                  "Elevação lateral na máquina",
                  "Elevação lateral com halteres em pé"
                ],
                "how": "Deite de lado em um banco inclinado a 45°-60°. Com o braço livre segurando o halter, eleve-o lateralmente até a altura do ombro. O apoio do banco isola o deltoide lateral completamente de compensações."
              },
              {
                "name": "Face pull na polia",
                "scheme": "2×12–20",
                "target": "Deltoide posterior e saúde articular dos ombros.",
                "alts": [
                  "Crucifixo inverso na máquina",
                  "Crucifixo inverso com halteres",
                  "Remada alta aberta na polia"
                ],
                "how": "Mesma execução: puxe a corda em direção ao nariz/olhos abrindo os cotovelos altos e girando as mãos para trás, ativando deltoide posterior e rotadores externos."
              }
            ]
          },
          {
            "name": "Bíceps",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Rosca Scott",
                "scheme": "3×8–12",
                "target": "Ênfase na cabeça curta",
                "alts": [
                  "Rosca Scott na máquina articulada",
                  "Rosca concentrada com halter",
                  "Rosca Scott unilateral com halter"
                ],
                "how": "Ajuste o assento para que o peito fique encostado e as axilas fiquem bem acomodadas no topo da almofada Scott. Desça o peso devagar até faltar cerca de 5° para esticar o cotovelo (não hiperextenda sob carga pesada) e suba contraindo o bíceps."
              },
              {
                "name": "Rosca alternada inclinada",
                "scheme": "3×8–12",
                "target": "Cabeça longa do bíceps unilateralmente com máxima supinação e foco individual.",
                "alts": [
                  "Rosca inclinada simultânea",
                  "Rosca unilateral na polia baixa",
                  "Rosca concentrada no banco"
                ],
                "how": "Deitado no banco inclinado, execute uma repetição completa com um braço e em seguida com o outro. Foque em girar o mindinho para cima no topo para obter máxima contração do bíceps."
              },
              {
                "name": "Rosca concentrada",
                "scheme": "2×10–15",
                "target": "Pico, cabeça longa",
                "alts": [
                  "Rosca Scott unilateral com halter",
                  "Rosca unilateral na polia alta (Hércules)",
                  "Rosca direta com halteres sentado"
                ],
                "how": "Sentado, apoie o cotovelo na parte interna da coxa. Deixe o braço estender quase por completo e flexione o peso em direção ao ombro, esmagando o bíceps no topo por 1 segundo."
              }
            ]
          },
          {
            "name": "Tríceps",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Tríceps corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com barra",
                  "Tríceps unilateral na polia",
                  "Tríceps testa com halteres"
                ],
                "how": "Mantenha o peito estufado e ombros imóveis. Estenda os cotovelos empurrando o peso para baixo e abrindo a corda rente às coxas. Segure 1s na contração máxima."
              },
              {
                "name": "Tríceps francês",
                "scheme": "3×8–12",
                "target": "Cabeça longa do tríceps em posição de alongamento profundo acima da cabeça.",
                "alts": [
                  "Tríceps acima da cabeça na corda (Polia)",
                  "Tríceps francês com halteres unilateral",
                  "Tríceps testa com barra W"
                ],
                "how": "Sentado ou em pé, segure um halter com as duas mãos acima da cabeça. Desça o peso por trás da nuca flexionando os cotovelos e mantendo-os o mais fechados possível. Suba estendendo os braços."
              },
              {
                "name": "Tríceps unilateral na polia",
                "scheme": "2×10–15",
                "target": "Lateral / medial, controle",
                "alts": [
                  "Tríceps pulley com corda",
                  "Tríceps francês unilateral",
                  "Tríceps coice com halter"
                ],
                "how": "Pegador individual na polia alta. Cotovelo firme ao lado do tronco. Estenda o antebraço até travar a contração do tríceps, sinta o pico de tensão e retorne controlado."
              }
            ]
          }
        ],
        "division": "Shoulders + Arms",
        "muscles": "Ombros + Bíceps + Tríceps"
      },
      "sex": {
        "label": "Sexta",
        "color": "sex",
        "title": "Peito + Costas",
        "note": "Dia que fecha a semana.",
        "groups": [
          {
            "name": "Peito",
            "total": "9 séries",
            "exercises": [
              {
                "name": "Supino inclinado na máquina",
                "scheme": "3×8–12",
                "target": "Peitoral superior com trajetória fixa e máxima estabilidade para levar as séries até a falha com segurança.",
                "alts": [
                  "Supino inclinado com halteres",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa (de baixo pra cima)"
                ],
                "how": "Ajuste a altura do assento para que as manoplas fiquem na linha da clavícula/peito superior. Encoste a lombar e retraia as escápulas. Empurre com força controlada e segure 2 a 3 segundos na volta sem deixar as placas baterem no descanso."
              },
              {
                "name": "Supino declinado ou mergulho assistido",
                "scheme": "2×8–12",
                "target": "Ênfase inferior",
                "alts": [
                  "Crossover na polia alta",
                  "Supino declinado com halteres",
                  "Mergulho livre nas paralelas"
                ],
                "how": "No Graviton ou declinado, mantenha os ombros deprimidos (longe das orelhas). Desça controlando o peso sem esticar demais a cápsula do ombro e suba empurrando com foco nas fibras inferiores do peito."
              },
              {
                "name": "Pec Deck",
                "scheme": "2×10–15",
                "target": "Peitoral geral com pico de contração guiado e estabilidade perfeita.",
                "alts": [
                  "Crossover na polia média",
                  "Crucifixo com halteres",
                  "Crucifixo na máquina articulada"
                ],
                "how": "Regule a altura do banco para as mãos ficarem no centro do tórax. Mantenha as escápulas coladas no banco. Feche as alavancas controlando o movimento com a força do peito, congele 1 segundo no pico e controle a descida em 3 segundos."
              },
              {
                "name": "Crossover na polia baixa",
                "scheme": "2×10–15",
                "target": "Ênfase superior",
                "alts": [
                  "Crucifixo inclinado com halteres",
                  "Crucifixo inclinado na polia",
                  "Supino inclinado articulado (Máquina)"
                ],
                "how": "Polias na base inferior. Puxe em arco de baixo para cima cruzando suavemente as mãos na linha do peito alto. Mantenha os ombros abaixados e trave a flexão de cotovelo constante durante todo o percurso."
              }
            ]
          },
          {
            "name": "Costas",
            "total": "5 séries",
            "exercises": [
              {
                "name": "Remada cavalinho",
                "scheme": "3×6–10",
                "target": "Espessura, ângulo diferente da remada curvada",
                "alts": [
                  "Remada curvada com barra",
                  "Remada na máquina articulada (peito apoiado)",
                  "Remada baixa com triângulo"
                ],
                "how": "Posicione-se sobre a barra T ou no aparelho de remada cavalinho. Com peito aberto e lombar firme, puxe o pegador até tocar a parte inferior do abdômen. Puxe liderando pelos cotovelos e segure o pico de contração por 1 segundo."
              },
              {
                "name": "Pullover na polia",
                "scheme": "2×10–15",
                "target": "Dorsal, posição alongada",
                "alts": [
                  "Pullover com halter no banco reto",
                  "Pulldown unilateral na polia",
                  "Puxada articulada na máquina"
                ],
                "how": "Em pé com afastamento da polia alta, barra reta ou corda. Tronco inclinado a 45°, braços semi-estendidos. Puxe a barra num arco amplo até encostar nas coxas sem dobrar os cotovelos. Segure 1s contraindo as asas das costas."
              }
            ]
          },
          {
            "name": "Trapézio",
            "total": "2 séries",
            "exercises": [
              {
                "name": "Encolhimento com barra",
                "scheme": "2×10–15",
                "target": "Trapézio superior, ângulo diferente da terça",
                "alts": [
                  "Encolhimento com halteres",
                  "Encolhimento no Smith",
                  "Encolhimento na máquina de panturrilha"
                ],
                "how": "Barra apoiada na frente das coxas. Pés na largura dos ombros. Suba os ombros o máximo possível para cima, congele por 2 segundos no ponto mais alto e desça em 3 segundos sem dobrar os braços."
              }
            ]
          },
          {
            "name": "Abdômen & Core",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Abdominal na polia",
                "scheme": "3×12–15",
                "target": "Reto abdominal superior e medial sob sobrecarga progressiva com cabo.",
                "how": "Ajoelhado de frente ou de costas para a polia alta, segure a corda atrás da nuca ou ao lado das orelhas. Trave o quadril imóvel e flexione o tronco enrolando as costelas em direção ao quadril (como se fosse se dobrar ao meio). NÃO puxe com os braços nem sente nos calcanhares. Aperte por 1s no fundo e suba controlado.",
                "alts": [
                  "Abdominal na máquina articulada de crunch",
                  "Abdominal no banco declinado com anilha",
                  "Elevação de pernas suspensa ou paralela"
                ]
              }
            ]
          }
        ],
        "division": "Chest + Back",
        "muscles": "Peito + Costas + Trapézio"
      }
    }
  },
  "b": {
    "label": "Plano B · PPL (5 Dias)",
    "desc": "5 dias — Push / Pull / Legs por padrão mecânico de empurrar e puxar. Divisão consagrada da musculação.",
    "category": "ALT",
    "tags": [
      "HIPERTROFIA",
      "PUSH/PULL",
      "PADRÃO MOVIMENTO"
    ],
    "meta": {
      "foco": "Push/Pull/Legs por padrão de movimento",
      "frequencia": "5 dias, cada grupo 2x (pernas 1x)",
      "estilo": "Agrupado por padrão mecânico (empurrar/puxar)",
      "fase": "Hipertrofia Geral"
    },
    "days": {
      "seg": {
        "label": "Segunda",
        "color": "seg",
        "title": "Push A — Peito + Ombro + Tríceps",
        "note": "Peito, ombro e tríceps trabalham juntos porque o ombro e o tríceps já ajudam de verdade em todo exercício de empurrar.",
        "groups": [
          {
            "name": "Peito",
            "total": "9 séries",
            "split": [
              [
                "Médio",
                "ter",
                44
              ],
              [
                "Superior",
                "seg",
                33
              ],
              [
                "Inferior",
                "qua",
                23
              ]
            ],
            "exercises": [
              {
                "name": "Supino reto com barra",
                "scheme": "4×6–10",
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
                "scheme": "3×8–12",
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
                "scheme": "2×10–15",
                "target": "Ênfase inferior",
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
                "scheme": "3×8–12",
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
                "scheme": "3×12–20",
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
            "total": "8 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                63
              ],
              [
                "Lateral/medial",
                "ter",
                37
              ]
            ],
            "exercises": [
              {
                "name": "Tríceps testa",
                "scheme": "3×8–12",
                "target": "Cabeça longa e medial do tríceps — responsável pelo volume de braço visto de lado e de trás.",
                "alts": [
                  "Tríceps testa com halteres no banco",
                  "Tríceps testa na polia baixa com corda",
                  "Tríceps francês com halter"
                ],
                "how": "Deitado no banco reto, segure a barra W ou halteres acima do peito. Incline os braços ligeiramente para trás (em direção à cabeça). Flexione apenas os antebraços descendo a barra até a linha da testa/topo da cabeça e estenda sem mexer a posição do cotovelo."
              },
              {
                "name": "Tríceps pulley com corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com barra reta/V",
                  "Tríceps na máquina articulada",
                  "Tríceps mergulho entre bancos"
                ],
                "how": "Polia alta com corda. Cotovelos colados ao tronco. Empurre a corda para baixo e, no final do percurso, abra as pontas da corda para os lados travando o tríceps por 1 segundo. Volte até os antebraços passarem de 90°."
              },
              {
                "name": "Tríceps francês unilateral",
                "scheme": "2×10–15",
                "target": "Isolamento da cabeça longa corrigindo assimetrias entre os braços.",
                "alts": [
                  "Tríceps francês com duas mãos",
                  "Tríceps unilateral na polia por cima da cabeça",
                  "Tríceps coice na polia"
                ],
                "how": "Um braço de cada vez, desça o halter por trás da cabeça mantendo o cotovelo apontado para o teto. Pode apoiar a mão livre no cotovelo ativo para garantir estabilização."
              }
            ]
          }
        ],
        "division": "Push",
        "muscles": "Peito + Ombros + Tríceps"
      },
      "ter": {
        "label": "Terça",
        "color": "ter",
        "title": "Pull A — Costas + Bíceps + Ombro posterior",
        "note": "Costas e bíceps na mesma sessão porque toda puxada já recruta o bíceps como auxiliar.",
        "groups": [
          {
            "name": "Costas",
            "total": "11 séries",
            "split": [
              [
                "Largura",
                "ter",
                64
              ],
              [
                "Espessura",
                "seg",
                36
              ]
            ],
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "4×6–10",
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
                "scheme": "4×6–10",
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
                "scheme": "3×8–12",
                "target": "Largura, maior amplitude",
                "alts": [
                  "Puxada alta neutra na máquina",
                  "Puxada alta aberta",
                  "Remada baixa com triângulo"
                ],
                "how": "Instale o triângulo na puxada alta. Segure na pegada neutra. Puxe levando o triângulo ao peito e jogando os cotovelos colados ao tronco. Mantenha o peito aberto e não balance a lombar para puxar."
              }
            ]
          },
          {
            "name": "Ombro posterior",
            "total": "",
            "exercises": [
              {
                "name": "Crucifixo inverso",
                "scheme": "3×12–20",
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
            "name": "Trapézio",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Encolhimento com halteres",
                "scheme": "3×10–15",
                "target": "Trapézio superior",
                "alts": [
                  "Encolhimento na máquina articulada ou Smith",
                  "Encolhimento com barra pela frente",
                  "Encolhimento na polia baixa com barra"
                ],
                "how": "Halteres ao lado do corpo com pegada neutra. Eleve os ombros reto para cima em direção às orelhas (NUNCA faça giros com os ombros para não desgastar o manguito). Segure 2 segundos no topo e desça sentindo o peso alongar o trapézio."
              }
            ]
          },
          {
            "name": "Bíceps",
            "total": "8 séries",
            "split": [
              [
                "Massa geral",
                "ter",
                38
              ],
              [
                "Braquial",
                "qua",
                25
              ],
              [
                "Cabeça longa",
                "seg",
                37
              ]
            ],
            "exercises": [
              {
                "name": "Rosca direta W",
                "scheme": "3×6–10",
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
                "scheme": "2×10–15",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "alts": [
                  "Rosca martelo na polia com corda",
                  "Rosca martelo no banco Scott",
                  "Rosca martelo cross-body com halteres"
                ],
                "how": "Pegada neutra (palmas viradas uma para a outra o tempo todo). Suba os halteres em direção aos ombros mantendo os cotovelos fixos. Segure 1s no topo e desça em 3 segundos sentindo a lateral do braço e antebraço queimar."
              },
              {
                "name": "Rosca concentrada",
                "scheme": "3×10–15",
                "target": "Cabeça longa, pico",
                "alts": [
                  "Rosca Scott unilateral com halter",
                  "Rosca unilateral na polia alta (Hércules)",
                  "Rosca direta com halteres sentado"
                ],
                "how": "Sentado, apoie o cotovelo na parte interna da coxa. Deixe o braço estender quase por completo e flexione o peso em direção ao ombro, esmagando o bíceps no topo por 1 segundo."
              }
            ]
          }
        ],
        "division": "Pull",
        "muscles": "Costas + Trapézio + Bíceps + Ombro posterior"
      },
      "qua": {
        "label": "Quarta",
        "color": "qua",
        "title": "Pernas completas",
        "note": "Igual ao dia de pernas do Plano A — treino pesado e completo, já resolve a semana toda.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "9 séries",
            "exercises": [
              {
                "name": "Agachamento livre",
                "scheme": "3×6–10",
                "target": "Quadríceps, glúteos e estabilização de core — o exercício composto número 1 para pernas.",
                "alts": [
                  "Leg press 45°",
                  "Hack machine",
                  "Agachamento no Smith"
                ],
                "how": "Barra apoiada sobre o trapézio (não no pescoço). Pés na largura dos ombros levemente apontados para fora. Desça jogando o quadril para trás e joelhos acompanhando a ponta dos pés até as coxas ficarem paralelas ao chão. Suba com peito erguido."
              },
              {
                "name": "Leg press 45°",
                "scheme": "3×8–12",
                "target": "Quadríceps geral, glúteos e adutores com segurança máxima para a coluna lombar.",
                "alts": [
                  "Agachamento livre com barra",
                  "Hack machine",
                  "Leg press horizontal (Máquina)"
                ],
                "how": "Pés na largura dos ombros no meio da plataforma. Desça a plataforma flexionando os joelhos até formar ~90° SEM descolar o quadril e a lombar do encosto. Empurre com os calcanhares sem hiperestender ou travar os joelhos no topo."
              },
              {
                "name": "Cadeira extensora",
                "scheme": "3×10–15",
                "target": "Isolamento do reto femoral e vastos do quadríceps — definição e queimação pura.",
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
            "name": "Posterior e Glúteos",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Stiff",
                "scheme": "3×8–12",
                "target": "Isquiotibiais (posteriores de coxa) e glúteos na posição de alongamento profundo.",
                "alts": [
                  "Stiff com halteres",
                  "Levantamento terra romeno no Smith",
                  "Mesa flexora"
                ],
                "how": "Pés na largura do quadril. Joelhos ligeiramente destravados (mas fixos durante o movimento). Projete o quadril para trás como se quisesse tocar a parede atrás de você, descendo a barra rente às pernas até sentir os posteriores esticarem. Suba empurrando com o quadril."
              },
              {
                "name": "Mesa flexora",
                "scheme": "3×8–12",
                "target": "Isolamento dos isquiotibiais (bíceps femoral, semitendíneo) em posição deitada.",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              },
              {
                "name": "Hip thrust",
                "scheme": "2×8–12",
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
            "name": "Panturrilhas",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha em pé",
                "scheme": "4×10–15",
                "target": "Gastrocnêmio com joelhos estendidos para máximo recrutamento de fibras rápidas.",
                "alts": [
                  "Panturrilha no Leg Press 45°",
                  "Panturrilha sentado na máquina",
                  "Panturrilha unilateral com halter"
                ],
                "how": "Apoie as almofadas nos ombros. Joelhos quase esticados (ligeiramente destravados). Desça devagar até o calcanhar descer além da plataforma e suba com força máxima na ponta dos pés sem quicar."
              }
            ]
          },
          {
            "name": "Abdômen & Linha de Cintura",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação de pernas",
                "scheme": "3×10–15",
                "target": "Abdômen inferior e transverso abdominal.",
                "alts": [
                  "Elevação de pernas suspensa na barra",
                  "Abdominal infra no banco declinado",
                  "Abdominal na polia com corda"
                ],
                "how": "Deitado no chão ou banco, mãos sob o quadril ou segurando a barra. Eleve as pernas enrolando a pelve e desça em 3 segundos sem deixar a lombar arquear descolando do chão."
              }
            ]
          }
        ],
        "division": "Legs",
        "muscles": "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      },
      "qui": {
        "label": "Quinta",
        "color": "qui",
        "title": "Push B — Peito + Ombro + Tríceps",
        "note": "Mesma lógica de segunda, com ângulos diferentes pra pegar o peito e o ombro de outro jeito.",
        "groups": [
          {
            "name": "Peito",
            "total": "8 séries",
            "split": [
              [
                "Superior",
                "seg",
                38
              ],
              [
                "Inferior",
                "qua",
                38
              ],
              [
                "Médio",
                "ter",
                24
              ]
            ],
            "exercises": [
              {
                "name": "Supino inclinado na máquina",
                "scheme": "3×8–12",
                "target": "Peitoral superior com trajetória fixa e máxima estabilidade para levar as séries até a falha com segurança.",
                "alts": [
                  "Supino inclinado com halteres",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa (de baixo pra cima)"
                ],
                "how": "Ajuste a altura do assento para que as manoplas fiquem na linha da clavícula/peito superior. Encoste a lombar e retraia as escápulas. Empurre com força controlada e segure 2 a 3 segundos na volta sem deixar as placas baterem no descanso."
              },
              {
                "name": "Supino declinado ou mergulho assistido",
                "scheme": "3×8–12",
                "target": "Ênfase inferior",
                "alts": [
                  "Crossover na polia alta",
                  "Supino declinado com halteres",
                  "Mergulho livre nas paralelas"
                ],
                "how": "No Graviton ou declinado, mantenha os ombros deprimidos (longe das orelhas). Desça controlando o peso sem esticar demais a cápsula do ombro e suba empurrando com foco nas fibras inferiores do peito."
              },
              {
                "name": "Pec Deck",
                "scheme": "2×10–15",
                "target": "Peitoral geral com pico de contração guiado e estabilidade perfeita.",
                "alts": [
                  "Crossover na polia média",
                  "Crucifixo com halteres",
                  "Crucifixo na máquina articulada"
                ],
                "how": "Regule a altura do banco para as mãos ficarem no centro do tórax. Mantenha as escápulas coladas no banco. Feche as alavancas controlando o movimento com a força do peito, congele 1 segundo no pico e controle a descida em 3 segundos."
              }
            ]
          },
          {
            "name": "Ombro",
            "total": "7 séries diretas",
            "exercises": [
              {
                "name": "Desenvolvimento Arnold",
                "scheme": "3×8–12",
                "target": "Deltoide anterior",
                "alts": [
                  "Desenvolvimento com halteres",
                  "Desenvolvimento na máquina",
                  "Elevação lateral combinada com desenvolvimento"
                ],
                "how": "Inicie com os halteres na frente do queixo, palmas voltadas para você. Ao empurrar para cima, gire os punhos para fora de forma que as palmas fiquem para a frente no topo. Desfaça a rotação na descida controlada."
              },
              {
                "name": "Elevação lateral na polia",
                "scheme": "4×10–20",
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
            "name": "Tríceps",
            "total": "8 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                63
              ],
              [
                "Lateral/medial",
                "ter",
                37
              ]
            ],
            "exercises": [
              {
                "name": "Tríceps francês",
                "scheme": "3×8–12",
                "target": "Cabeça longa do tríceps em posição de alongamento profundo acima da cabeça.",
                "alts": [
                  "Tríceps acima da cabeça na corda (Polia)",
                  "Tríceps francês com halteres unilateral",
                  "Tríceps testa com barra W"
                ],
                "how": "Sentado ou em pé, segure um halter com as duas mãos acima da cabeça. Desça o peso por trás da nuca flexionando os cotovelos e mantendo-os o mais fechados possível. Suba estendendo os braços."
              },
              {
                "name": "Tríceps corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com barra",
                  "Tríceps unilateral na polia",
                  "Tríceps testa com halteres"
                ],
                "how": "Mantenha o peito estufado e ombros imóveis. Estenda os cotovelos empurrando o peso para baixo e abrindo a corda rente às coxas. Segure 1s na contração máxima."
              },
              {
                "name": "Tríceps testa com halteres",
                "scheme": "2×10–15",
                "target": "Cabeça longa e lateral com trabalho independente e menor estresse nos punhos.",
                "alts": [
                  "Tríceps testa com barra W",
                  "Tríceps testa na polia",
                  "Tríceps francês unilateral"
                ],
                "how": "Deitado com halteres em pegada neutra. Desça os halteres nas laterais da cabeça mantendo os cotovelos apontados para o teto. Empurre até quase estender os braços."
              }
            ]
          }
        ],
        "division": "Push",
        "muscles": "Peito + Ombros + Tríceps"
      },
      "sex": {
        "label": "Sexta",
        "color": "sex",
        "title": "Pull B — Costas + Bíceps + Ombro posterior",
        "note": "Fecha a semana repetindo costas e bíceps com foco em espessura e detalhe.",
        "groups": [
          {
            "name": "Costas",
            "total": "8 séries",
            "split": [
              [
                "Espessura",
                "seg",
                38
              ],
              [
                "Largura",
                "ter",
                38
              ],
              [
                "Detalhe",
                "qui",
                24
              ]
            ],
            "exercises": [
              {
                "name": "Remada cavalinho",
                "scheme": "3×6–10",
                "target": "Espessura dorsal e romboides com maior estabilidade do que a remada livre.",
                "alts": [
                  "Remada curvada com barra",
                  "Remada na máquina articulada (peito apoiado)",
                  "Remada baixa com triângulo"
                ],
                "how": "Posicione-se sobre a barra T ou no aparelho de remada cavalinho. Com peito aberto e lombar firme, puxe o pegador até tocar a parte inferior do abdômen. Puxe liderando pelos cotovelos e segure o pico de contração por 1 segundo."
              },
              {
                "name": "Puxada supinada (pegada inversa)",
                "scheme": "3×8–12",
                "target": "Largura, ângulo diferente da terça",
                "alts": [
                  "Puxada supinada na máquina articulada",
                  "Barra fixa supinada (Chin-up)",
                  "Puxada alta com triângulo"
                ],
                "how": "Pegada na largura dos ombros com as palmas voltadas para você. Puxe a barra até a altura do peito mantendo os cotovelos fechados apontando para a frente. Sinta a contração na base da asa das costas."
              },
              {
                "name": "Remada baixa com triângulo",
                "scheme": "2×10–15",
                "target": "Romboides / trapézio médio",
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
            "total": "",
            "exercises": [
              {
                "name": "Face pull na polia",
                "scheme": "3×12–20",
                "target": "Deltoide posterior / rotadores",
                "alts": [
                  "Crucifixo inverso na máquina",
                  "Crucifixo inverso com halteres",
                  "Remada alta aberta na polia"
                ],
                "how": "Mesma execução: puxe a corda em direção ao nariz/olhos abrindo os cotovelos altos e girando as mãos para trás, ativando deltoide posterior e rotadores externos."
              }
            ]
          },
          {
            "name": "Trapézio",
            "total": "2 séries",
            "exercises": [
              {
                "name": "Encolhimento com barra",
                "scheme": "2×10–15",
                "target": "Trapézio superior, ângulo diferente da terça",
                "alts": [
                  "Encolhimento com halteres",
                  "Encolhimento no Smith",
                  "Encolhimento na máquina de panturrilha"
                ],
                "how": "Barra apoiada na frente das coxas. Pés na largura dos ombros. Suba os ombros o máximo possível para cima, congele por 2 segundos no ponto mais alto e desça em 3 segundos sem dobrar os braços."
              }
            ]
          },
          {
            "name": "Bíceps",
            "total": "8 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                63
              ],
              [
                "Cabeça curta",
                "ter",
                37
              ]
            ],
            "exercises": [
              {
                "name": "Rosca inclinada",
                "scheme": "3×8–12",
                "target": "Cabeça longa do bíceps (pico do bíceps) através do alongamento máximo atrás do tronco.",
                "alts": [
                  "Rosca alternada inclinada com halteres",
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca Scott com halteres"
                ],
                "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento."
              },
              {
                "name": "Rosca Scott",
                "scheme": "3×8–12",
                "target": "Ênfase cabeça curta",
                "alts": [
                  "Rosca Scott na máquina articulada",
                  "Rosca concentrada com halter",
                  "Rosca Scott unilateral com halter"
                ],
                "how": "Ajuste o assento para que o peito fique encostado e as axilas fiquem bem acomodadas no topo da almofada Scott. Desça o peso devagar até faltar cerca de 5° para esticar o cotovelo (não hiperextenda sob carga pesada) e suba contraindo o bíceps."
              },
              {
                "name": "Rosca martelo cross-body",
                "scheme": "2×10–15",
                "target": "Braquial e cabeça longa do bíceps em ângulo cruzado na frente do peito.",
                "alts": [
                  "Rosca martelo com halteres tradicional",
                  "Rosca martelo na polia com corda",
                  "Rosca inversa com barra W"
                ],
                "how": "Com pegada neutra, puxe o halter em direção ao ombro oposto mantendo o movimento rente ao peito. Essa trajetória foca diretamente no braquial e no relevo lateral do braço."
              }
            ]
          },
          {
            "name": "Abdômen & Core",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Abdominal na polia",
                "scheme": "3×12–15",
                "target": "Reto abdominal superior e medial sob sobrecarga progressiva com cabo.",
                "how": "Ajoelhado de frente ou de costas para a polia alta, segure a corda atrás da nuca ou ao lado das orelhas. Trave o quadril imóvel e flexione o tronco enrolando as costelas em direção ao quadril (como se fosse se dobrar ao meio). NÃO puxe com os braços nem sente nos calcanhares. Aperte por 1s no fundo e suba controlado.",
                "alts": [
                  "Abdominal na máquina articulada de crunch",
                  "Abdominal no banco declinado com anilha",
                  "Elevação de pernas suspensa ou paralela"
                ]
              }
            ]
          }
        ],
        "division": "Pull",
        "muscles": "Costas + Trapézio + Bíceps + Ombro posterior"
      }
    },
    "division": "Push / Pull / Legs",
    "divisionMuscles": "Peito + Ombros + Tríceps → Costas + Trapézio + Bíceps + Ombro posterior → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen",
    "divisionDescription": "Divisão por padrão de movimento: os dias de empurrar (peito + ombros + tríceps) e de puxar (costas + bíceps + ombro posterior) se repetem 2x na semana, com um único dia de pernas no meio."
  },
  "c": {
    "label": "Plano C · Torso / Limbs (4-5 Dias)",
    "desc": "Tronco (Peito e Costas) e Membros (Braços e Pernas) separados. Máximo foco em braços e pernas.",
    "category": "ALT",
    "tags": [
      "BRAÇOS & PERNAS",
      "TRONCO",
      "ESPECIALIZAÇÃO"
    ],
    "meta": {
      "foco": "Especialização em braços e pernas com tronco consolidado",
      "frequencia": "5 dias, cada grupo 2x (pernas 1x)",
      "estilo": "Agrupado por região do corpo (tronco/membros)",
      "fase": "Especialização de Membros"
    },
    "days": {
      "seg": {
        "label": "Segunda",
        "color": "seg",
        "title": "Torso A — Peito + Costas",
        "note": "Peito e costas na mesma sessão, antagonistas trabalhando juntos.",
        "groups": [
          {
            "name": "Peito",
            "total": "9 séries",
            "split": [
              [
                "Médio",
                "ter",
                44
              ],
              [
                "Superior",
                "seg",
                33
              ],
              [
                "Inferior",
                "qua",
                23
              ]
            ],
            "exercises": [
              {
                "name": "Supino reto com barra",
                "scheme": "4×6–10",
                "target": "Peitoral geral (feixe esternocostal), deltoide anterior e tríceps — construtor de base de força e massa muscular.",
                "advanced": "🔥 Bi-set com Remada",
                "alts": [
                  "Supino reto com halteres",
                  "Supino reto articulado (Máquina)",
                  "Supino reto no Smith"
                ],
                "how": "Pegada um pouco além da largura dos ombros. Apoie pés, glúteos e escápulas com leve arco lombar natural. Desça a barra controlada até encostar suavemente na linha inferior dos mamilos, com cotovelos em ~70°. Empurre em linha reta/leve arco sem tirar as escápulas do banco."
              },
              {
                "name": "Supino inclinado com halteres",
                "scheme": "3×8–12",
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
                "scheme": "2×10–15",
                "target": "Ênfase inferior",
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
            "name": "Costas",
            "total": "11 séries",
            "split": [
              [
                "Largura",
                "ter",
                64
              ],
              [
                "Espessura",
                "seg",
                36
              ]
            ],
            "exercises": [
              {
                "name": "Remada curvada",
                "scheme": "4×6–10",
                "target": "Espessura de costas: trapézio médio/inferior, romboides e dorsal geral.",
                "advanced": "🔥 Bi-set com Supino",
                "alts": [
                  "Remada articulada na máquina (peito apoiado)",
                  "Remada cavalinho",
                  "Remada curvada com halteres"
                ],
                "how": "Pés na largura dos ombros, incline o tronco em ~45° com peito aberto e coluna neutra. Puxe a barra em direção ao umbigo rente às coxas, puxando com os cotovelos e fechando as escápulas. Controle a descida sem arredondar a lombar."
              },
              {
                "name": "Puxada alta aberta",
                "scheme": "4×6–10",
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
                "scheme": "3×8–12",
                "target": "Largura, maior amplitude",
                "alts": [
                  "Puxada alta neutra na máquina",
                  "Puxada alta aberta",
                  "Remada baixa com triângulo"
                ],
                "how": "Instale o triângulo na puxada alta. Segure na pegada neutra. Puxe levando o triângulo ao peito e jogando os cotovelos colados ao tronco. Mantenha o peito aberto e não balance a lombar para puxar."
              }
            ]
          },
          {
            "name": "Trapézio",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Encolhimento com halteres",
                "scheme": "3×10–15",
                "target": "Trapézio superior",
                "alts": [
                  "Encolhimento na máquina articulada ou Smith",
                  "Encolhimento com barra pela frente",
                  "Encolhimento na polia baixa com barra"
                ],
                "how": "Halteres ao lado do corpo com pegada neutra. Eleve os ombros reto para cima em direção às orelhas (NUNCA faça giros com os ombros para não desgastar o manguito). Segure 2 segundos no topo e desça sentindo o peso alongar o trapézio."
              }
            ]
          }
        ],
        "division": "Torso",
        "muscles": "Peito + Costas + Trapézio"
      },
      "ter": {
        "label": "Terça",
        "color": "ter",
        "title": "Limbs A — Ombro + Bíceps + Tríceps",
        "note": "Todos os membros superiores numa sessão só, cada um com volume direto de verdade.",
        "groups": [
          {
            "name": "Ombro",
            "total": "9 séries diretas",
            "split": [
              [
                "Anterior",
                "seg",
                33
              ],
              [
                "Lateral",
                "ter",
                34
              ],
              [
                "Posterior",
                "qua",
                33
              ]
            ],
            "exercises": [
              {
                "name": "Desenvolvimento com halteres",
                "scheme": "3×8–12",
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
                "scheme": "3×12–20",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral na máquina",
                  "Elevação lateral na polia",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Mantenha os cotovelos semi-flexionados fixos. Suba os braços no plano escapular (ligeiramente à frente da linha do corpo) até a horizontal. Congele meio segundo no topo e controle a fase excêntrica."
              },
              {
                "name": "Crucifixo inverso",
                "scheme": "3×12–20",
                "target": "Deltoide posterior e romboides — cria o relevo 3D do ombro e previne rotação interna postural.",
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
            "split": [
              [
                "Massa geral",
                "ter",
                43
              ],
              [
                "Braquial",
                "qua",
                29
              ],
              [
                "Cabeça longa",
                "seg",
                28
              ]
            ],
            "exercises": [
              {
                "name": "Rosca direta W",
                "scheme": "3×6–10",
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
                "scheme": "2×10–15",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "alts": [
                  "Rosca martelo na polia com corda",
                  "Rosca martelo no banco Scott",
                  "Rosca martelo cross-body com halteres"
                ],
                "how": "Pegada neutra (palmas viradas uma para a outra o tempo todo). Suba os halteres em direção aos ombros mantendo os cotovelos fixos. Segure 1s no topo e desça em 3 segundos sentindo a lateral do braço e antebraço queimar."
              },
              {
                "name": "Rosca concentrada",
                "scheme": "2×10–15",
                "target": "Cabeça longa, pico",
                "alts": [
                  "Rosca Scott unilateral com halter",
                  "Rosca unilateral na polia alta (Hércules)",
                  "Rosca direta com halteres sentado"
                ],
                "how": "Sentado, apoie o cotovelo na parte interna da coxa. Deixe o braço estender quase por completo e flexione o peso em direção ao ombro, esmagando o bíceps no topo por 1 segundo."
              }
            ]
          },
          {
            "name": "Tríceps",
            "total": "8 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                50
              ],
              [
                "Lateral/medial",
                "ter",
                50
              ]
            ],
            "exercises": [
              {
                "name": "Tríceps testa",
                "scheme": "3×8–12",
                "target": "Cabeça longa e medial do tríceps — responsável pelo volume de braço visto de lado e de trás.",
                "alts": [
                  "Tríceps testa com halteres no banco",
                  "Tríceps testa na polia baixa com corda",
                  "Tríceps francês com halter"
                ],
                "how": "Deitado no banco reto, segure a barra W ou halteres acima do peito. Incline os braços ligeiramente para trás (em direção à cabeça). Flexione apenas os antebraços descendo a barra até a linha da testa/topo da cabeça e estenda sem mexer a posição do cotovelo."
              },
              {
                "name": "Tríceps pulley com corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com barra reta/V",
                  "Tríceps na máquina articulada",
                  "Tríceps mergulho entre bancos"
                ],
                "how": "Polia alta com corda. Cotovelos colados ao tronco. Empurre a corda para baixo e, no final do percurso, abra as pontas da corda para os lados travando o tríceps por 1 segundo. Volte até os antebraços passarem de 90°."
              },
              {
                "name": "Tríceps francês unilateral",
                "scheme": "2×10–15",
                "target": "Isolamento da cabeça longa corrigindo assimetrias entre os braços.",
                "alts": [
                  "Tríceps francês com duas mãos",
                  "Tríceps unilateral na polia por cima da cabeça",
                  "Tríceps coice na polia"
                ],
                "how": "Um braço de cada vez, desça o halter por trás da cabeça mantendo o cotovelo apontado para o teto. Pode apoiar a mão livre no cotovelo ativo para garantir estabilização."
              }
            ]
          }
        ],
        "division": "Limbs",
        "muscles": "Ombros + Bíceps + Tríceps"
      },
      "qua": {
        "label": "Quarta",
        "color": "qua",
        "title": "Pernas completas",
        "note": "Igual aos outros planos — treino pesado e completo, já resolve a semana toda.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "9 séries",
            "exercises": [
              {
                "name": "Agachamento livre",
                "scheme": "3×6–10",
                "target": "Quadríceps, glúteos e estabilização de core — o exercício composto número 1 para pernas.",
                "alts": [
                  "Leg press 45°",
                  "Hack machine",
                  "Agachamento no Smith"
                ],
                "how": "Barra apoiada sobre o trapézio (não no pescoço). Pés na largura dos ombros levemente apontados para fora. Desça jogando o quadril para trás e joelhos acompanhando a ponta dos pés até as coxas ficarem paralelas ao chão. Suba com peito erguido."
              },
              {
                "name": "Leg press 45°",
                "scheme": "3×8–12",
                "target": "Quadríceps geral, glúteos e adutores com segurança máxima para a coluna lombar.",
                "alts": [
                  "Agachamento livre com barra",
                  "Hack machine",
                  "Leg press horizontal (Máquina)"
                ],
                "how": "Pés na largura dos ombros no meio da plataforma. Desça a plataforma flexionando os joelhos até formar ~90° SEM descolar o quadril e a lombar do encosto. Empurre com os calcanhares sem hiperestender ou travar os joelhos no topo."
              },
              {
                "name": "Cadeira extensora",
                "scheme": "3×10–15",
                "target": "Isolamento do reto femoral e vastos do quadríceps — definição e queimação pura.",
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
            "name": "Posterior e Glúteos",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Stiff",
                "scheme": "3×8–12",
                "target": "Isquiotibiais (posteriores de coxa) e glúteos na posição de alongamento profundo.",
                "alts": [
                  "Stiff com halteres",
                  "Levantamento terra romeno no Smith",
                  "Mesa flexora"
                ],
                "how": "Pés na largura do quadril. Joelhos ligeiramente destravados (mas fixos durante o movimento). Projete o quadril para trás como se quisesse tocar a parede atrás de você, descendo a barra rente às pernas até sentir os posteriores esticarem. Suba empurrando com o quadril."
              },
              {
                "name": "Mesa flexora",
                "scheme": "3×8–12",
                "target": "Isolamento dos isquiotibiais (bíceps femoral, semitendíneo) em posição deitada.",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              },
              {
                "name": "Hip thrust",
                "scheme": "2×8–12",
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
            "name": "Panturrilhas",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha em pé",
                "scheme": "4×10–15",
                "target": "Gastrocnêmio com joelhos estendidos para máximo recrutamento de fibras rápidas.",
                "alts": [
                  "Panturrilha no Leg Press 45°",
                  "Panturrilha sentado na máquina",
                  "Panturrilha unilateral com halter"
                ],
                "how": "Apoie as almofadas nos ombros. Joelhos quase esticados (ligeiramente destravados). Desça devagar até o calcanhar descer além da plataforma e suba com força máxima na ponta dos pés sem quicar."
              }
            ]
          },
          {
            "name": "Abdômen & Linha de Cintura",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação de pernas",
                "scheme": "3×10–15",
                "target": "Abdômen inferior e transverso abdominal.",
                "alts": [
                  "Elevação de pernas suspensa na barra",
                  "Abdominal infra no banco declinado",
                  "Abdominal na polia com corda"
                ],
                "how": "Deitado no chão ou banco, mãos sob o quadril ou segurando a barra. Eleve as pernas enrolando a pelve e desça em 3 segundos sem deixar a lombar arquear descolando do chão."
              }
            ]
          }
        ],
        "division": "Legs",
        "muscles": "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      },
      "qui": {
        "label": "Quinta",
        "color": "qui",
        "title": "Torso B — Peito + Costas",
        "note": "Mesma lógica de segunda, com ângulos diferentes.",
        "groups": [
          {
            "name": "Peito",
            "total": "8 séries",
            "split": [
              [
                "Superior",
                "seg",
                38
              ],
              [
                "Inferior",
                "qua",
                38
              ],
              [
                "Médio",
                "ter",
                24
              ]
            ],
            "exercises": [
              {
                "name": "Supino inclinado na máquina",
                "scheme": "3×8–12",
                "target": "Peitoral superior com trajetória fixa e máxima estabilidade para levar as séries até a falha com segurança.",
                "advanced": "🔥 Bi-set com Puxada",
                "alts": [
                  "Supino inclinado com halteres",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa (de baixo pra cima)"
                ],
                "how": "Ajuste a altura do assento para que as manoplas fiquem na linha da clavícula/peito superior. Encoste a lombar e retraia as escápulas. Empurre com força controlada e segure 2 a 3 segundos na volta sem deixar as placas baterem no descanso."
              },
              {
                "name": "Supino declinado ou mergulho assistido",
                "scheme": "3×8–12",
                "target": "Ênfase inferior",
                "alts": [
                  "Crossover na polia alta",
                  "Supino declinado com halteres",
                  "Mergulho livre nas paralelas"
                ],
                "how": "No Graviton ou declinado, mantenha os ombros deprimidos (longe das orelhas). Desça controlando o peso sem esticar demais a cápsula do ombro e suba empurrando com foco nas fibras inferiores do peito."
              },
              {
                "name": "Pec Deck",
                "scheme": "2×10–15",
                "target": "Peitoral geral com pico de contração guiado e estabilidade perfeita.",
                "alts": [
                  "Crossover na polia média",
                  "Crucifixo com halteres",
                  "Crucifixo na máquina articulada"
                ],
                "how": "Regule a altura do banco para as mãos ficarem no centro do tórax. Mantenha as escápulas coladas no banco. Feche as alavancas controlando o movimento com a força do peito, congele 1 segundo no pico e controle a descida em 3 segundos."
              }
            ]
          },
          {
            "name": "Costas",
            "total": "9 séries",
            "split": [
              [
                "Espessura",
                "seg",
                33
              ],
              [
                "Largura",
                "ter",
                33
              ],
              [
                "Detalhe",
                "qui",
                34
              ]
            ],
            "exercises": [
              {
                "name": "Puxada supinada (pegada inversa)",
                "scheme": "3×8–12",
                "target": "Largura, ângulo diferente da segunda",
                "advanced": "🔥 Bi-set com Supino Incl.",
                "alts": [
                  "Puxada supinada na máquina articulada",
                  "Barra fixa supinada (Chin-up)",
                  "Puxada alta com triângulo"
                ],
                "how": "Pegada na largura dos ombros com as palmas voltadas para você. Puxe a barra até a altura do peito mantendo os cotovelos fechados apontando para a frente. Sinta a contração na base da asa das costas."
              },
              {
                "name": "Remada cavalinho",
                "scheme": "3×6–10",
                "target": "Espessura dorsal e romboides com maior estabilidade do que a remada livre.",
                "alts": [
                  "Remada curvada com barra",
                  "Remada na máquina articulada (peito apoiado)",
                  "Remada baixa com triângulo"
                ],
                "how": "Posicione-se sobre a barra T ou no aparelho de remada cavalinho. Com peito aberto e lombar firme, puxe o pegador até tocar a parte inferior do abdômen. Puxe liderando pelos cotovelos e segure o pico de contração por 1 segundo."
              },
              {
                "name": "Remada baixa com triângulo",
                "scheme": "3×8–12",
                "target": "Romboides / trapézio médio",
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
            "name": "Trapézio",
            "total": "2 séries",
            "exercises": [
              {
                "name": "Encolhimento com barra",
                "scheme": "2×10–15",
                "target": "Trapézio superior, ângulo diferente da segunda",
                "alts": [
                  "Encolhimento com halteres",
                  "Encolhimento no Smith",
                  "Encolhimento na máquina de panturrilha"
                ],
                "how": "Barra apoiada na frente das coxas. Pés na largura dos ombros. Suba os ombros o máximo possível para cima, congele por 2 segundos no ponto mais alto e desça em 3 segundos sem dobrar os braços."
              }
            ]
          }
        ],
        "division": "Torso",
        "muscles": "Peito + Costas + Trapézio"
      },
      "sex": {
        "label": "Sexta",
        "color": "sex",
        "title": "Limbs B — Ombro + Bíceps + Tríceps",
        "note": "Fecha a semana com os membros de novo, ângulos diferentes de terça.",
        "groups": [
          {
            "name": "Ombro",
            "total": "10 séries diretas",
            "split": [
              [
                "Lateral",
                "ter",
                40
              ],
              [
                "Anterior",
                "seg",
                30
              ],
              [
                "Posterior",
                "qua",
                30
              ]
            ],
            "exercises": [
              {
                "name": "Elevação lateral na polia",
                "scheme": "4×10–20",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral com halteres",
                  "Elevação lateral na máquina",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Polia no ponto mais baixo ao lado ou atrás do corpo. Puxe o cabo suavemente cruzando o corpo até a linha do ombro. A polia garante tensão mecânica contínua mesmo na parte de baixo do movimento, onde o halter perde força."
              },
              {
                "name": "Desenvolvimento Arnold",
                "scheme": "3×8–12",
                "target": "Deltoide anterior",
                "alts": [
                  "Desenvolvimento com halteres",
                  "Desenvolvimento na máquina",
                  "Elevação lateral combinada com desenvolvimento"
                ],
                "how": "Inicie com os halteres na frente do queixo, palmas voltadas para você. Ao empurrar para cima, gire os punhos para fora de forma que as palmas fiquem para a frente no topo. Desfaça a rotação na descida controlada."
              },
              {
                "name": "Face pull na polia",
                "scheme": "3×12–20",
                "target": "Deltoide posterior e saúde articular dos ombros.",
                "alts": [
                  "Crucifixo inverso na máquina",
                  "Crucifixo inverso com halteres",
                  "Remada alta aberta na polia"
                ],
                "how": "Mesma execução: puxe a corda em direção ao nariz/olhos abrindo os cotovelos altos e girando as mãos para trás, ativando deltoide posterior e rotadores externos."
              }
            ]
          },
          {
            "name": "Bíceps",
            "total": "7 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                43
              ],
              [
                "Cabeça curta",
                "ter",
                28
              ],
              [
                "Braquial",
                "qua",
                29
              ]
            ],
            "exercises": [
              {
                "name": "Rosca inclinada",
                "scheme": "3×8–12",
                "target": "Cabeça longa do bíceps (pico do bíceps) através do alongamento máximo atrás do tronco.",
                "alts": [
                  "Rosca alternada inclinada com halteres",
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca Scott com halteres"
                ],
                "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento."
              },
              {
                "name": "Rosca Scott",
                "scheme": "2×10–15",
                "target": "Ênfase cabeça curta",
                "alts": [
                  "Rosca Scott na máquina articulada",
                  "Rosca concentrada com halter",
                  "Rosca Scott unilateral com halter"
                ],
                "how": "Ajuste o assento para que o peito fique encostado e as axilas fiquem bem acomodadas no topo da almofada Scott. Desça o peso devagar até faltar cerca de 5° para esticar o cotovelo (não hiperextenda sob carga pesada) e suba contraindo o bíceps."
              },
              {
                "name": "Rosca martelo cross-body",
                "scheme": "2×10–15",
                "target": "Braquial e cabeça longa do bíceps em ângulo cruzado na frente do peito.",
                "alts": [
                  "Rosca martelo com halteres tradicional",
                  "Rosca martelo na polia com corda",
                  "Rosca inversa com barra W"
                ],
                "how": "Com pegada neutra, puxe o halter em direção ao ombro oposto mantendo o movimento rente ao peito. Essa trajetória foca diretamente no braquial e no relevo lateral do braço."
              }
            ]
          },
          {
            "name": "Tríceps",
            "total": "8 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                50
              ],
              [
                "Lateral/medial",
                "ter",
                50
              ]
            ],
            "exercises": [
              {
                "name": "Tríceps francês",
                "scheme": "3×8–12",
                "target": "Cabeça longa do tríceps em posição de alongamento profundo acima da cabeça.",
                "alts": [
                  "Tríceps acima da cabeça na corda (Polia)",
                  "Tríceps francês com halteres unilateral",
                  "Tríceps testa com barra W"
                ],
                "how": "Sentado ou em pé, segure um halter com as duas mãos acima da cabeça. Desça o peso por trás da nuca flexionando os cotovelos e mantendo-os o mais fechados possível. Suba estendendo os braços."
              },
              {
                "name": "Tríceps corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com barra",
                  "Tríceps unilateral na polia",
                  "Tríceps testa com halteres"
                ],
                "how": "Mantenha o peito estufado e ombros imóveis. Estenda os cotovelos empurrando o peso para baixo e abrindo a corda rente às coxas. Segure 1s na contração máxima."
              },
              {
                "name": "Tríceps testa com halteres",
                "scheme": "2×10–15",
                "target": "Cabeça longa e lateral com trabalho independente e menor estresse nos punhos.",
                "alts": [
                  "Tríceps testa com barra W",
                  "Tríceps testa na polia",
                  "Tríceps francês unilateral"
                ],
                "how": "Deitado com halteres em pegada neutra. Desça os halteres nas laterais da cabeça mantendo os cotovelos apontados para o teto. Empurre até quase estender os braços."
              }
            ]
          },
          {
            "name": "Abdômen & Core",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Abdominal na polia",
                "scheme": "3×12–15",
                "target": "Reto abdominal superior e medial sob sobrecarga progressiva com cabo.",
                "how": "Ajoelhado de frente ou de costas para a polia alta, segure a corda atrás da nuca ou ao lado das orelhas. Trave o quadril imóvel e flexione o tronco enrolando as costelas em direção ao quadril (como se fosse se dobrar ao meio). NÃO puxe com os braços nem sente nos calcanhares. Aperte por 1s no fundo e suba controlado.",
                "alts": [
                  "Abdominal na máquina articulada de crunch",
                  "Abdominal no banco declinado com anilha",
                  "Elevação de pernas suspensa ou paralela"
                ]
              }
            ]
          }
        ],
        "division": "Limbs",
        "muscles": "Ombros + Bíceps + Tríceps"
      }
    },
    "division": "Torso / Limbs / Legs",
    "divisionMuscles": "Peito + Costas + Trapézio → Ombros + Bíceps + Tríceps → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen",
    "divisionDescription": "Divisão por região do corpo: o tronco (peito + costas) e os membros superiores (ombros + bíceps + tríceps) ficam em dias separados e se repetem 2x na semana. Pernas têm um dia próprio."
  },
  "d": {
    "label": "Plano D · Prioridade Rotativa (5 Dias)",
    "desc": "5 dias — 1 grupo prioritário pesado por dia (Peito, Costas, Pernas, Ombros, Braços). Para choque muscular e quebra de platô.",
    "category": "ALT",
    "tags": [
      "CHOQUE",
      "FORÇA",
      "QUEBRA DE PLATÔ"
    ],
    "meta": {
      "foco": "Choque muscular com 1 grupo pesado por dia",
      "frequencia": "5 dias, cada grupo 2x com volume desigual",
      "estilo": "1 grupo em foco pesado + resto em manutenção",
      "fase": "Quebra de Platô"
    },
    "days": {
      "seg": {
        "label": "Segunda",
        "color": "seg",
        "title": "Peito (foco) + Tríceps e Ombro (manutenção)",
        "note": "Peito é o foco da semana — vem primeiro, com você mais descansado, e leva o volume mais alto.",
        "groups": [
          {
            "name": "Peito — foco principal",
            "total": "15 séries",
            "split": [
              [
                "Superior",
                "seg",
                27
              ],
              [
                "Médio",
                "ter",
                40
              ],
              [
                "Inferior",
                "qua",
                33
              ]
            ],
            "exercises": [
              {
                "name": "Supino reto com barra",
                "scheme": "4×6–10",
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
                "scheme": "4×6–10",
                "target": "Peitoral superior",
                "alts": [
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa inclinado"
                ],
                "how": "Ajuste o banco em 30° a 40° (inclinação maior rouba trabalho para os ombros). Escápulas retraídas e travadas no banco. Desça os halteres em 2 a 3 segundos com os cotovelos a 45°–60° do tronco (nunca abertos a 90°). Empurre convergindo levemente no topo sem bater os halteres e sem perder a tensão nos cotovelos."
              },
              {
                "name": "Supino declinado ou mergulho assistido",
                "scheme": "3×8–12",
                "target": "Ênfase inferior",
                "alts": [
                  "Crossover na polia alta",
                  "Supino declinado com halteres",
                  "Mergulho livre nas paralelas"
                ],
                "how": "No Graviton ou declinado, mantenha os ombros deprimidos (longe das orelhas). Desça controlando o peso sem esticar demais a cápsula do ombro e suba empurrando com foco nas fibras inferiores do peito."
              },
              {
                "name": "Crossover na polia alta",
                "scheme": "2×10–15",
                "target": "Ênfase inferior",
                "alts": [
                  "Pec Deck (Peck Deck)",
                  "Mergulho nas paralelas ou máquina",
                  "Crucifixo declinado com halteres"
                ],
                "how": "Polias no ponto mais alto. Incline levemente o tronco à frente mantendo a coluna ereta. Puxe os cabos para baixo e para frente em direção ao umbigo/quadril, cruzando ligeiramente as mãos. Aperte o peitoral inferior por 1 segundo no ponto de pico."
              },
              {
                "name": "Pec Deck",
                "scheme": "2×10–15",
                "target": "Peitoral geral com pico de contração guiado e estabilidade perfeita.",
                "alts": [
                  "Crossover na polia média",
                  "Crucifixo com halteres",
                  "Crucifixo na máquina articulada"
                ],
                "how": "Regule a altura do banco para as mãos ficarem no centro do tórax. Mantenha as escápulas coladas no banco. Feche as alavancas controlando o movimento com a força do peito, congele 1 segundo no pico e controle a descida em 3 segundos."
              }
            ]
          },
          {
            "name": "Tríceps — manutenção",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Tríceps testa",
                "scheme": "3×8–12",
                "target": "Cabeça longa e medial do tríceps — responsável pelo volume de braço visto de lado e de trás.",
                "alts": [
                  "Tríceps testa com halteres no banco",
                  "Tríceps testa na polia baixa com corda",
                  "Tríceps francês com halter"
                ],
                "how": "Deitado no banco reto, segure a barra W ou halteres acima do peito. Incline os braços ligeiramente para trás (em direção à cabeça). Flexione apenas os antebraços descendo a barra até a linha da testa/topo da cabeça e estenda sem mexer a posição do cotovelo."
              },
              {
                "name": "Tríceps pulley com barra",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com corda",
                  "Tríceps na máquina articulada",
                  "Tríceps testa com barra W"
                ],
                "how": "Barra reta ou em V na polia alta. Pegada pronada. Cotovelos fixos ao lado das costelas. Empurre a barra para baixo até estender totalmente os cotovelos sem curvar os ombros para a frente."
              }
            ]
          },
          {
            "name": "Ombro — manutenção",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação lateral",
                "scheme": "3×12–20",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral na máquina",
                  "Elevação lateral na polia",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Mantenha os cotovelos semi-flexionados fixos. Suba os braços no plano escapular (ligeiramente à frente da linha do corpo) até a horizontal. Congele meio segundo no topo e controle a fase excêntrica."
              }
            ]
          }
        ],
        "division": "Chest Focus + Triceps/Shoulders Maintenance",
        "muscles": "Peito + Tríceps + Ombro lateral"
      },
      "ter": {
        "label": "Terça",
        "color": "ter",
        "title": "Costas (foco) + Bíceps (manutenção)",
        "note": "Costas ainda pega você descansado — segundo dia da semana, foco total.",
        "groups": [
          {
            "name": "Costas — foco principal",
            "total": "16 séries",
            "split": [
              [
                "Largura",
                "ter",
                44
              ],
              [
                "Espessura",
                "seg",
                25
              ],
              [
                "Detalhe",
                "qui",
                31
              ]
            ],
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "4×6–10",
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
                "scheme": "4×6–10",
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
                "scheme": "3×8–12",
                "target": "Largura, maior amplitude",
                "alts": [
                  "Puxada alta neutra na máquina",
                  "Puxada alta aberta",
                  "Remada baixa com triângulo"
                ],
                "how": "Instale o triângulo na puxada alta. Segure na pegada neutra. Puxe levando o triângulo ao peito e jogando os cotovelos colados ao tronco. Mantenha o peito aberto e não balance a lombar para puxar."
              },
              {
                "name": "Remada baixa com triângulo",
                "scheme": "3×8–12",
                "target": "Romboides / trapézio médio",
                "alts": [
                  "Remada articulada unilateral na máquina",
                  "Remada curvada com halteres",
                  "Remada baixa com barra pegada aberta"
                ],
                "how": "Sentado com os joelhos levemente destravados, coluna ereta e peito aberto. Puxe o triângulo até o umbigo, puxando os cotovelos para trás e aproximando as escápulas. Evite usar impulso do tronco balançando para frente e para trás."
              },
              {
                "name": "Pulldown unilateral na polia",
                "scheme": "2×10–15",
                "target": "Dorsal / controle",
                "alts": [
                  "Pulldown unilateral na máquina articulada",
                  "Pullover na polia alta com corda",
                  "Remada serrote com halter"
                ],
                "how": "Em pé ou de joelhos diante da polia alta com pegador individual. Puxe o cabo trazendo o cotovelo rente à cintura em trajetória de arco. No final da descida, faça uma leve inclinação lateral do tronco para encurtar o dorsal ao máximo."
              }
            ]
          },
          {
            "name": "Trapézio",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Encolhimento com halteres",
                "scheme": "3×10–15",
                "target": "Trapézio superior",
                "alts": [
                  "Encolhimento na máquina articulada ou Smith",
                  "Encolhimento com barra pela frente",
                  "Encolhimento na polia baixa com barra"
                ],
                "how": "Halteres ao lado do corpo com pegada neutra. Eleve os ombros reto para cima em direção às orelhas (NUNCA faça giros com os ombros para não desgastar o manguito). Segure 2 segundos no topo e desça sentindo o peso alongar o trapézio."
              }
            ]
          },
          {
            "name": "Bíceps — manutenção",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Rosca direta W",
                "scheme": "3×6–10",
                "target": "Massa e densidade do bíceps com conforto articular para os punhos.",
                "alts": [
                  "Rosca direta na polia baixa",
                  "Rosca direta com halteres",
                  "Rosca Scott com barra W"
                ],
                "how": "Segure nas curvas internas da barra W. Mantenha os ombros abaixados e trave os cotovelos no mesmo lugar. Suba concentrado e desça em 3 segundos sem usar embalo do quadril."
              },
              {
                "name": "Rosca 21",
                "scheme": "3×10–15",
                "target": "Amplitude parcial, geral",
                "alts": [
                  "Rosca direta com barra W (drop-set)",
                  "Rosca direta na polia com corda (rest-pause)",
                  "Rosca Scott na máquina"
                ],
                "how": "Faça 7 repetições da parte de baixo até o meio do movimento (90°), 7 repetições do meio até o topo, e finalize com 7 repetições na amplitude completa, tudo sem pausa. Mantenha os cotovelos travados."
              }
            ]
          }
        ],
        "division": "Back Focus + Biceps Maintenance",
        "muscles": "Costas + Trapézio + Bíceps"
      },
      "qua": {
        "label": "Quarta",
        "color": "qua",
        "title": "Pernas completas",
        "note": "Não entra na lógica de prioridade — sempre o mesmo volume alto, o corpo todo depende dela.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "9 séries",
            "exercises": [
              {
                "name": "Agachamento livre",
                "scheme": "3×6–10",
                "target": "Quadríceps, glúteos e estabilização de core — o exercício composto número 1 para pernas.",
                "alts": [
                  "Leg press 45°",
                  "Hack machine",
                  "Agachamento no Smith"
                ],
                "how": "Barra apoiada sobre o trapézio (não no pescoço). Pés na largura dos ombros levemente apontados para fora. Desça jogando o quadril para trás e joelhos acompanhando a ponta dos pés até as coxas ficarem paralelas ao chão. Suba com peito erguido."
              },
              {
                "name": "Leg press 45°",
                "scheme": "3×8–12",
                "target": "Quadríceps geral, glúteos e adutores com segurança máxima para a coluna lombar.",
                "alts": [
                  "Agachamento livre com barra",
                  "Hack machine",
                  "Leg press horizontal (Máquina)"
                ],
                "how": "Pés na largura dos ombros no meio da plataforma. Desça a plataforma flexionando os joelhos até formar ~90° SEM descolar o quadril e a lombar do encosto. Empurre com os calcanhares sem hiperestender ou travar os joelhos no topo."
              },
              {
                "name": "Cadeira extensora",
                "scheme": "3×10–15",
                "target": "Isolamento do reto femoral e vastos do quadríceps — definição e queimação pura.",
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
            "name": "Posterior e Glúteos",
            "total": "8 séries",
            "exercises": [
              {
                "name": "Stiff",
                "scheme": "3×8–12",
                "target": "Isquiotibiais (posteriores de coxa) e glúteos na posição de alongamento profundo.",
                "alts": [
                  "Stiff com halteres",
                  "Levantamento terra romeno no Smith",
                  "Mesa flexora"
                ],
                "how": "Pés na largura do quadril. Joelhos ligeiramente destravados (mas fixos durante o movimento). Projete o quadril para trás como se quisesse tocar a parede atrás de você, descendo a barra rente às pernas até sentir os posteriores esticarem. Suba empurrando com o quadril."
              },
              {
                "name": "Mesa flexora",
                "scheme": "3×8–12",
                "target": "Isolamento dos isquiotibiais (bíceps femoral, semitendíneo) em posição deitada.",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              },
              {
                "name": "Hip thrust",
                "scheme": "2×8–12",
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
            "name": "Panturrilhas",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha em pé",
                "scheme": "4×10–15",
                "target": "Gastrocnêmio com joelhos estendidos para máximo recrutamento de fibras rápidas.",
                "alts": [
                  "Panturrilha no Leg Press 45°",
                  "Panturrilha sentado na máquina",
                  "Panturrilha unilateral com halter"
                ],
                "how": "Apoie as almofadas nos ombros. Joelhos quase esticados (ligeiramente destravados). Desça devagar até o calcanhar descer além da plataforma e suba com força máxima na ponta dos pés sem quicar."
              }
            ]
          },
          {
            "name": "Abdômen & Linha de Cintura",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Elevação de pernas",
                "scheme": "3×10–15",
                "target": "Abdômen inferior e transverso abdominal.",
                "alts": [
                  "Elevação de pernas suspensa na barra",
                  "Abdominal infra no banco declinado",
                  "Abdominal na polia com corda"
                ],
                "how": "Deitado no chão ou banco, mãos sob o quadril ou segurando a barra. Eleve as pernas enrolando a pelve e desça em 3 segundos sem deixar a lombar arquear descolando do chão."
              }
            ]
          }
        ],
        "division": "Legs",
        "muscles": "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen"
      },
      "qui": {
        "label": "Quinta",
        "color": "qui",
        "title": "Ombro (foco) + Peito (manutenção)",
        "note": "Segunda metade da semana: ombro vira prioridade, peito passa a ser só manutenção.",
        "groups": [
          {
            "name": "Ombro — foco principal",
            "total": "20 séries",
            "split": [
              [
                "Anterior",
                "seg",
                35
              ],
              [
                "Lateral",
                "ter",
                35
              ],
              [
                "Posterior",
                "qua",
                30
              ]
            ],
            "exercises": [
              {
                "name": "Desenvolvimento com halteres",
                "scheme": "4×6–10",
                "target": "Deltoide anterior, compound",
                "alts": [
                  "Desenvolvimento na máquina articulada",
                  "Desenvolvimento no Smith",
                  "Desenvolvimento Arnold"
                ],
                "how": "Sentado em banco com encosto a ~75°-80° (quase reto). Halteres na altura das orelhas com cotovelos a ~60° do tronco (não abertos a 90°). Empurre para cima até quase estender os braços, sem bater os halteres no topo. Desça até a linha do queixo."
              },
              {
                "name": "Elevação frontal com halteres",
                "scheme": "3×8–12",
                "target": "Deltoide anterior, isolamento",
                "alts": [
                  "Elevação frontal na polia com barra/corda",
                  "Elevação frontal com anilha",
                  "Desenvolvimento com halteres"
                ],
                "how": "Halteres na frente das coxas. Eleve um braço de cada vez (ou ambos) até a altura dos olhos com cotovelos levemente destravados. Desça devagar sem deixar o corpo balançar para trás."
              },
              {
                "name": "Elevação lateral na polia",
                "scheme": "4×10–20",
                "target": "Deltoide lateral",
                "alts": [
                  "Elevação lateral com halteres",
                  "Elevação lateral na máquina",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Polia no ponto mais baixo ao lado ou atrás do corpo. Puxe o cabo suavemente cruzando o corpo até a linha do ombro. A polia garante tensão mecânica contínua mesmo na parte de baixo do movimento, onde o halter perde força."
              },
              {
                "name": "Elevação lateral inclinada no banco",
                "scheme": "3×12–20",
                "target": "Deltoide lateral, isolamento estrito",
                "alts": [
                  "Elevação lateral na polia",
                  "Elevação lateral na máquina",
                  "Elevação lateral com halteres em pé"
                ],
                "how": "Deite de lado em um banco inclinado a 45°-60°. Com o braço livre segurando o halter, eleve-o lateralmente até a altura do ombro. O apoio do banco isola o deltoide lateral completamente de compensações."
              },
              {
                "name": "Crucifixo inverso",
                "scheme": "4×12–20",
                "target": "Deltoide posterior e romboides — cria o relevo 3D do ombro e previne rotação interna postural.",
                "alts": [
                  "Crucifixo inverso na máquina (Peck Deck inverso)",
                  "Face pull na polia com corda",
                  "Crucifixo inverso na polia cruzada"
                ],
                "how": "Tronco inclinado a ~45° ou deitado de bruços no banco inclinado. Com cotovelos semi-flexionados, abra os braços para os lados focando em contrair a parte de trás do ombro, e não apenas espremer as escápulas. Desça com controle."
              },
              {
                "name": "Face pull na polia",
                "scheme": "2×12–20",
                "target": "Deltoide posterior e saúde articular dos ombros.",
                "alts": [
                  "Crucifixo inverso na máquina",
                  "Crucifixo inverso com halteres",
                  "Remada alta aberta na polia"
                ],
                "how": "Mesma execução: puxe a corda em direção ao nariz/olhos abrindo os cotovelos altos e girando as mãos para trás, ativando deltoide posterior e rotadores externos."
              }
            ]
          },
          {
            "name": "Peito — manutenção",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Supino inclinado na máquina",
                "scheme": "3×8–12",
                "target": "Peitoral superior com trajetória fixa e máxima estabilidade para levar as séries até a falha com segurança.",
                "alts": [
                  "Supino inclinado com halteres",
                  "Supino inclinado no Smith",
                  "Crossover na polia baixa (de baixo pra cima)"
                ],
                "how": "Ajuste a altura do assento para que as manoplas fiquem na linha da clavícula/peito superior. Encoste a lombar e retraia as escápulas. Empurre com força controlada e segure 2 a 3 segundos na volta sem deixar as placas baterem no descanso."
              },
              {
                "name": "Crucifixo com halteres",
                "scheme": "3×10–15",
                "target": "Alongamento profundo das fibras esternocostais do peitoral e expansão torácica.",
                "alts": [
                  "Pec Deck (Crucifixo máquina)",
                  "Crossover na polia média",
                  "Crucifixo inclinado com halteres"
                ],
                "how": "Deitado no banco reto, halteres acima do peito. Mantenha uma leve flexão constante nos cotovelos (como se estivesse abraçando uma árvore). Abra os braços até sentir o alongamento do peito e suba no mesmo arco sem dobrar os braços."
              }
            ]
          }
        ],
        "division": "Shoulders Focus + Chest Maintenance",
        "muscles": "Ombros + Peito"
      },
      "sex": {
        "label": "Sexta",
        "color": "sex",
        "title": "Braços (foco) + Costas (manutenção)",
        "note": "Fecha a semana com braços recebendo o volume mais alto, já que ficaram só na manutenção o resto da semana.",
        "groups": [
          {
            "name": "Bíceps — foco principal",
            "total": "11 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                27
              ],
              [
                "Cabeça curta",
                "ter",
                27
              ],
              [
                "Braquial",
                "qua",
                18
              ],
              [
                "Pico",
                "qui",
                18
              ]
            ],
            "exercises": [
              {
                "name": "Rosca inclinada",
                "scheme": "3×8–12",
                "target": "Cabeça longa do bíceps (pico do bíceps) através do alongamento máximo atrás do tronco.",
                "alts": [
                  "Rosca alternada inclinada com halteres",
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca Scott com halteres"
                ],
                "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento."
              },
              {
                "name": "Rosca Scott",
                "scheme": "3×8–12",
                "target": "Ênfase cabeça curta",
                "alts": [
                  "Rosca Scott na máquina articulada",
                  "Rosca concentrada com halter",
                  "Rosca Scott unilateral com halter"
                ],
                "how": "Ajuste o assento para que o peito fique encostado e as axilas fiquem bem acomodadas no topo da almofada Scott. Desça o peso devagar até faltar cerca de 5° para esticar o cotovelo (não hiperextenda sob carga pesada) e suba contraindo o bíceps."
              },
              {
                "name": "Rosca martelo",
                "scheme": "3×10–15",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "alts": [
                  "Rosca martelo na polia com corda",
                  "Rosca martelo no banco Scott",
                  "Rosca martelo cross-body com halteres"
                ],
                "how": "Pegada neutra (palmas viradas uma para a outra o tempo todo). Suba os halteres em direção aos ombros mantendo os cotovelos fixos. Segure 1s no topo e desça em 3 segundos sentindo a lateral do braço e antebraço queimar."
              },
              {
                "name": "Rosca concentrada",
                "scheme": "2×10–15",
                "target": "Pico, cabeça longa",
                "alts": [
                  "Rosca Scott unilateral com halter",
                  "Rosca unilateral na polia alta (Hércules)",
                  "Rosca direta com halteres sentado"
                ],
                "how": "Sentado, apoie o cotovelo na parte interna da coxa. Deixe o braço estender quase por completo e flexione o peso em direção ao ombro, esmagando o bíceps no topo por 1 segundo."
              }
            ]
          },
          {
            "name": "Tríceps — foco principal",
            "total": "11 séries",
            "split": [
              [
                "Cabeça longa",
                "seg",
                55
              ],
              [
                "Lateral/medial",
                "ter",
                45
              ]
            ],
            "exercises": [
              {
                "name": "Tríceps francês",
                "scheme": "3×8–12",
                "target": "Cabeça longa do tríceps em posição de alongamento profundo acima da cabeça.",
                "alts": [
                  "Tríceps acima da cabeça na corda (Polia)",
                  "Tríceps francês com halteres unilateral",
                  "Tríceps testa com barra W"
                ],
                "how": "Sentado ou em pé, segure um halter com as duas mãos acima da cabeça. Desça o peso por trás da nuca flexionando os cotovelos e mantendo-os o mais fechados possível. Suba estendendo os braços."
              },
              {
                "name": "Tríceps pulley com corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "alts": [
                  "Tríceps pulley com barra reta/V",
                  "Tríceps na máquina articulada",
                  "Tríceps mergulho entre bancos"
                ],
                "how": "Polia alta com corda. Cotovelos colados ao tronco. Empurre a corda para baixo e, no final do percurso, abra as pontas da corda para os lados travando o tríceps por 1 segundo. Volte até os antebraços passarem de 90°."
              },
              {
                "name": "Tríceps testa com halteres",
                "scheme": "3×8–12",
                "target": "Cabeça longa e lateral com trabalho independente e menor estresse nos punhos.",
                "alts": [
                  "Tríceps testa com barra W",
                  "Tríceps testa na polia",
                  "Tríceps francês unilateral"
                ],
                "how": "Deitado com halteres em pegada neutra. Desça os halteres nas laterais da cabeça mantendo os cotovelos apontados para o teto. Empurre até quase estender os braços."
              },
              {
                "name": "Tríceps corda",
                "scheme": "2×10–15",
                "target": "Lateral / medial",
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
            "name": "Costas — manutenção",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Remada cavalinho",
                "scheme": "3×6–10",
                "target": "Espessura dorsal e romboides com maior estabilidade do que a remada livre.",
                "alts": [
                  "Remada curvada com barra",
                  "Remada na máquina articulada (peito apoiado)",
                  "Remada baixa com triângulo"
                ],
                "how": "Posicione-se sobre a barra T ou no aparelho de remada cavalinho. Com peito aberto e lombar firme, puxe o pegador até tocar a parte inferior do abdômen. Puxe liderando pelos cotovelos e segure o pico de contração por 1 segundo."
              },
              {
                "name": "Pullover na polia",
                "scheme": "3×10–15",
                "target": "Dorsal, posição alongada",
                "alts": [
                  "Pullover com halter no banco reto",
                  "Pulldown unilateral na polia",
                  "Puxada articulada na máquina"
                ],
                "how": "Em pé com afastamento da polia alta, barra reta ou corda. Tronco inclinado a 45°, braços semi-estendidos. Puxe a barra num arco amplo até encostar nas coxas sem dobrar os cotovelos. Segure 1s contraindo as asas das costas."
              }
            ]
          },
          {
            "name": "Trapézio — manutenção",
            "total": "2 séries",
            "exercises": [
              {
                "name": "Encolhimento com barra",
                "scheme": "2×10–15",
                "target": "Trapézio superior, manutenção",
                "alts": [
                  "Encolhimento com halteres",
                  "Encolhimento no Smith",
                  "Encolhimento na máquina de panturrilha"
                ],
                "how": "Barra apoiada na frente das coxas. Pés na largura dos ombros. Suba os ombros o máximo possível para cima, congele por 2 segundos no ponto mais alto e desça em 3 segundos sem dobrar os braços."
              }
            ]
          },
          {
            "name": "Abdômen & Core",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Abdominal na polia",
                "scheme": "3×12–15",
                "target": "Reto abdominal superior e medial sob sobrecarga progressiva com cabo.",
                "how": "Ajoelhado de frente ou de costas para a polia alta, segure a corda atrás da nuca ou ao lado das orelhas. Trave o quadril imóvel e flexione o tronco enrolando as costelas em direção ao quadril (como se fosse se dobrar ao meio). NÃO puxe com os braços nem sente nos calcanhares. Aperte por 1s no fundo e suba controlado.",
                "alts": [
                  "Abdominal na máquina articulada de crunch",
                  "Abdominal no banco declinado com anilha",
                  "Elevação de pernas suspensa ou paralela"
                ]
              }
            ]
          }
        ],
        "division": "Arms Focus + Back Maintenance",
        "muscles": "Bíceps + Tríceps + Costas + Trapézio"
      }
    },
    "division": "Rotating Priority — Focus + Maintenance",
    "divisionMuscles": "Peito + Tríceps + Ombro lateral → Costas + Trapézio + Bíceps → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen → Ombros + Peito → Bíceps + Tríceps + Costas + Trapézio",
    "divisionDescription": "Prioridade rotativa: em cada dia um grupo é o foco de volume (peito, costas, ombros e depois braços) enquanto outro entra só em manutenção. Pernas ficam em um dia próprio, sempre com volume alto."
  }
};

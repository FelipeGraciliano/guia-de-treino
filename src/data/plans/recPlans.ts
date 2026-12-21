import type { WorkoutPlan } from '../../types/workout';

export const PLANS_PART: Record<string, WorkoutPlan> = {
  "rec": {
    "label": "⭐ Felipe (Volume Otimizado)",
    "desc": "Plano principal personalizado: foco estético no V-Taper (costas/ombro lateral/peito superior), volume ótimo (10-18 séries) e técnicas de pump.",
    "category": "REC",
    "tags": [
      "RECOMENDADO",
      "HIPERTROFIA",
      "V-TAPER",
      "ESTÉTICA",
      "PUMP"
    ],
    "meta": {
      "foco": "Estética V-Taper, Peitoral Superior e Braços 3D",
      "frequencia": "5 dias (Push A/B, Pull A/B, Legs)",
      "estilo": "Volume Otimizado (10-18 séries) & Intensidade",
      "fase": "Felipe — Lapidação com Déficit Calórico"
    },
    "division": "Push / Pull / Legs",
    "divisionMuscles": "Peito + Ombros + Tríceps → Costas + Trapézio + Bíceps + Ombro posterior → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen",
    "divisionDescription": "Push / Pull / Legs com ângulos e equipamentos diferentes entre as duas sessões de cada padrão (A e B), incluindo técnicas de intensidade pontuais. Push trabalha peito + ombros + tríceps; Pull, costas + bíceps + ombro posterior; um único dia de pernas.",
    "days": {
      "seg": {
        "label": "Segunda",
        "color": "seg",
        "title": "Push A — Foco: Peito Superior + Ombro Lateral",
        "note": "O volume por sessão aqui é menor (cerca de 20 séries totais). O segredo é INTENSIDADE (chegar perto da falha) e não quantidade. Descanse 90-120s.",
        "groups": [
          {
            "name": "Peito",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Supino inclinado com halteres",
                "scheme": "4×8–12",
                "target": "Peitoral superior (ajuda na postura visual)",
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
                "target": "Peitoral médio/geral",
                "alts": [
                  "Supino reto com halteres",
                  "Supino reto articulado (Máquina)",
                  "Supino reto no Smith"
                ],
                "how": "Pegada um pouco além da largura dos ombros. Apoie pés, glúteos e escápulas com leve arco lombar natural. Desça a barra controlada até encostar suavemente na linha inferior dos mamilos, com cotovelos em ~70°. Empurre em linha reta/leve arco sem tirar as escápulas do banco."
              },
              {
                "name": "Crossover na polia baixa (de baixo pra cima)",
                "scheme": "3×10–15",
                "target": "Corte superior e miolo do peito",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Crucifixo inclinado com halteres",
                  "Supino inclinado articulado (Máquina)",
                  "Crucifixo inclinado na polia média"
                ],
                "how": "Posicione as polias no ponto mais baixo com pegadores em estribo. Dê um passo à frente, peito erguido. Com cotovelos levemente flexionados, puxe os cabos de baixo para cima convergindo as mãos na altura dos olhos/queixo. Segure 1s apertando o peito no topo."
              }
            ]
          },
          {
            "name": "Ombros",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Desenvolvimento militar",
                "scheme": "3×6–10",
                "target": "Deltoide anterior",
                "alts": [
                  "Desenvolvimento com halteres no banco 75°",
                  "Desenvolvimento na máquina articulada",
                  "Desenvolvimento no Smith"
                ],
                "how": "Em pé ou sentado, barra na altura das clavículas. Segure com pegada pouco além dos ombros e cotovelos sob os punhos. Empurre a barra acima da cabeça travando o abdômen e glúteos para não hiperestender a lombar. Desça controlado até o queixo/clavícula."
              },
              {
                "name": "Elevação lateral com halteres",
                "scheme": "4×10–15",
                "target": "Deltoide lateral (Essencial para o V-Taper)",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Elevação lateral na máquina articulada",
                  "Elevação lateral na polia baixa (cabo)",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Em pé ou sentado com leve inclinação do tronco à frente (10°). Halteres ao lado das coxas, cotovelos levemente destravados. Eleve os braços liderando pelo cotovelo (como se estivesse despejando uma jarra) até a altura dos ombros. Desça em 3s sem balançar o corpo."
              }
            ]
          },
          {
            "name": "Tríceps",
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
                "name": "Tríceps pulley com corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Tríceps pulley com barra reta/V",
                  "Tríceps na máquina articulada",
                  "Tríceps mergulho entre bancos"
                ],
                "how": "Polia alta com corda. Cotovelos colados ao tronco. Empurre a corda para baixo e, no final do percurso, abra as pontas da corda para os lados travando o tríceps por 1 segundo. Volte até os antebraços passarem de 90°."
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
        "title": "Pull A — Foco: Costas Largura + Bíceps",
        "note": "Descanse bem entre as puxadas (120s) para garantir que você consegue progredir carga. Bíceps precisa de 60-90s apenas.",
        "groups": [
          {
            "name": "Costas",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "4×8–12",
                "target": "Dorsal (Largura - Foco V-Taper)",
                "advanced": "🔥 Pico de contração",
                "alts": [
                  "Puxada na máquina articulada aberta",
                  "Puxada alta com triângulo",
                  "Barra fixa pronada (ou Graviton)"
                ],
                "how": "Pegada pronada cerca de 1,5x a largura dos ombros. Trave as coxas no apoio. Inicie o movimento deprimindo as escápulas e puxe a barra em direção ao queixo/peito superior, levando os cotovelos para baixo e para os bolsos de trás. Suba alongando totalmente os dorsais."
              },
              {
                "name": "Pulldown unilateral na polia",
                "scheme": "3×10–15",
                "target": "Dorsal (isolamento)",
                "alts": [
                  "Pulldown unilateral na máquina articulada",
                  "Pullover na polia alta com corda",
                  "Remada serrote com halter"
                ],
                "how": "Em pé ou de joelhos diante da polia alta com pegador individual. Puxe o cabo trazendo o cotovelo rente à cintura em trajetória de arco. No final da descida, faça uma leve inclinação lateral do tronco para encurtar o dorsal ao máximo."
              },
              {
                "name": "Remada curvada com barra",
                "scheme": "3×8–10",
                "target": "Espessura geral",
                "alts": [
                  "Remada cavalinho",
                  "Remada na máquina articulada",
                  "Remada com halteres apoiado no banco"
                ],
                "how": "Mesma postura rigorosa da remada curvada: coluna travada, joelhos semi-flexionados. Puxe a barra raspando pela coxa em direção ao abdômen, esmagando as costas no topo e descendo com controle excêntrico de 2 a 3 segundos."
              }
            ]
          },
          {
            "name": "Ombro Posterior",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Crucifixo inverso",
                "scheme": "3×12–15",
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
            "total": "6 séries",
            "exercises": [
              {
                "name": "Rosca direta com barra/W",
                "scheme": "3×8–10",
                "target": "Bíceps braquial geral (cabeça curta e longa) — construtor de volume e pico do braço.",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Rosca direta na polia baixa com barra",
                  "Rosca direta com halteres em pé",
                  "Rosca direta na máquina articulada"
                ],
                "how": "A barra W alivia a pressão nos punhos. Cotovelos colados ao lado do tronco. Flexione os braços até o peito sem jogar os cotovelos para frente e sem balançar a lombar. Desça controlando o peso até estender quase totalmente."
              },
              {
                "name": "Rosca Scott",
                "scheme": "3×10–12",
                "target": "Bíceps (Cabeça curta)",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Rosca Scott na máquina articulada",
                  "Rosca concentrada com halter",
                  "Rosca Scott unilateral com halter"
                ],
                "how": "Ajuste o assento para que o peito fique encostado e as axilas fiquem bem acomodadas no topo da almofada Scott. Desça o peso devagar até faltar cerca de 5° para esticar o cotovelo (não hiperextenda sob carga pesada) e suba contraindo o bíceps."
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
        "title": "Legs & Abdômen — Intensidade sem Exagero",
        "note": "O volume não é gigantesco, mas cada série precisa ser pesada de verdade. Descanse 2 a 3 minutos no Leg Press.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Leg press 45°",
                "scheme": "4×8–12",
                "target": "Quadríceps geral (seguro e pesado)",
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
                "target": "Quadríceps isolado",
                "advanced": "🔥 Drop-set nas duas últimas",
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
            "name": "Posteriores e Glúteos",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Stiff com halteres ou barra",
                "scheme": "4×8–12",
                "target": "Posterior + Glúteo",
                "alts": [
                  "Levantamento terra romeno com barra",
                  "Mesa flexora",
                  "Cadeira flexora"
                ],
                "how": "Mantenha a lordose lombar neutra o tempo todo. Desça em 3 segundos sentindo a musculatura posterior esticar sob carga. Pare antes da lombar arredondar e suba com força dos calcanhares e glúteos."
              },
              {
                "name": "Mesa flexora",
                "scheme": "3×10–15",
                "target": "Posterior isolado",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              }
            ]
          },
          {
            "name": "Panturrilhas",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha no leg press ou em pé",
                "scheme": "4×12–20",
                "target": "Gastrocnêmio (parte alta e visível da panturrilha) — exige grande amplitude e pausa na extensão.",
                "advanced": "🔥 Pico de contração de 2s",
                "alts": [
                  "Panturrilha em pé na máquina",
                  "Panturrilha sentado na máquina",
                  "Panturrilha unilateral com halter em degrau"
                ],
                "how": "Apoie apenas a ponta dos pés na borda da plataforma. Desça os calcanhares ao máximo sentindo o tendão e o músculo alongarem (segure 1s embaixo para tirar o reflexo elástico). Suba na ponta máxima dos pés e aperte por 2 segundos no topo."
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
                "target": "Abdômen infra / compactar cintura",
                "advanced": "🔥 Segurar 1s no topo",
                "alts": [
                  "Abdominal infra no chão / banco declinado",
                  "Abdominal na polia alta com corda",
                  "Prancha abdominal com contração ativa"
                ],
                "how": "Suspenso na barra ou apoiado no suporte de paralelas. Inicie o movimento fazendo uma báscula de quadril (enrolando a pelve para cima em direção ao umbigo), e não apenas levantando as pernas. Se estiver pesado, dobre os joelhos a 90°. Segure 1s no topo e desça controlando sem balançar o corpo."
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
        "title": "Push B — Foco: Peito Superior 2x + Tríceps",
        "note": "Treino denso (17 séries). Foco em encher a porção superior do peito com halteres e queimar o tríceps.",
        "groups": [
          {
            "name": "Peito",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Supino inclinado 30° com halteres",
                "scheme": "4×8–10",
                "target": "Peitoral superior (2ª frequência com carga máxima)",
                "alts": [
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado no Smith",
                  "Crucifixo inclinado com halteres"
                ],
                "how": "Banco exatamente a 30° para isolar a parte alta do peito. Mantenha os pés firmes no chão e glúteo apoiado. Desça sentindo o alongamento do peitoral superior, faça uma pausa de 1 segundo embaixo e empurre em trajetória ligeiramente arqueada sem encostar os halteres."
              },
              {
                "name": "Mergulho nas paralelas ou Supino declinado",
                "scheme": "3×8–12",
                "target": "Corte inferior do peito (a linha de baixo)",
                "alts": [
                  "Supino declinado articulado (Máquina)",
                  "Mergulho assistido na máquina (Graviton)",
                  "Crossover na polia alta"
                ],
                "how": "Nas paralelas, incline o tronco 30° à frente com cotovelos levemente abertos para direcionar ao peitoral. Desça até os cotovelos formarem ~90° e suba empurrando com o peito. Se fizer no supino declinado, desça a barra até a linha inferior do peito."
              },
              {
                "name": "Crossover na polia alta",
                "scheme": "3×10–15",
                "target": "Ênfase inferior e miolo",
                "advanced": "🔥 Rest-pause na última",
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
            "name": "Ombros",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Elevação lateral na polia (por trás)",
                "scheme": "4×12–20",
                "target": "Deltoide lateral (tensão constante)",
                "alts": [
                  "Elevação lateral na polia pela frente",
                  "Elevação lateral na máquina",
                  "Elevação lateral com halteres"
                ],
                "how": "Fique de costas para a polia baixa, segurando o estribo com a mão oposta. Eleve o braço lateralmente em arco suave até a altura do ombro, focando na contração pura sem balanço do quadril. Retorne em 3 segundos."
              }
            ]
          },
          {
            "name": "Tríceps",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Tríceps francês com halteres",
                "scheme": "3×8–12",
                "target": "Cabeça longa do tríceps e expansão do braço em posição elevada.",
                "alts": [
                  "Tríceps corda acima da cabeça na polia",
                  "Tríceps francês unilateral com halter",
                  "Tríceps testa com halteres"
                ],
                "how": "Sentado com apoio lombar, segure o halter pesado com as palmas unidas em concha sob a anilha superior. Desça devagar atrás do pescoço sentindo o alongamento do tríceps e empurre para cima."
              },
              {
                "name": "Tríceps pulley com barra",
                "scheme": "3×10–12",
                "target": "Lateral / medial",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Tríceps pulley com corda",
                  "Tríceps na máquina articulada",
                  "Tríceps testa com barra W"
                ],
                "how": "Barra reta ou em V na polia alta. Pegada pronada. Cotovelos fixos ao lado das costelas. Empurre a barra para baixo até estender totalmente os cotovelos sem curvar os ombros para a frente."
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
        "title": "Pull B — Foco: Costas Espessura + Deltoide 3D + Bíceps",
        "note": "Foco nas remadas pesadas, traseira do ombro e bíceps alongado. Treino denso e rápido.",
        "groups": [
          {
            "name": "Costas",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Remada cavalinho",
                "scheme": "4×6–10",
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
                "target": "Romboides / Trapézio médio",
                "alts": [
                  "Remada articulada unilateral na máquina",
                  "Remada curvada com halteres",
                  "Remada baixa com barra pegada aberta"
                ],
                "how": "Sentado com os joelhos levemente destravados, coluna ereta e peito aberto. Puxe o triângulo até o umbigo, puxando os cotovelos para trás e aproximando as escápulas. Evite usar impulso do tronco balançando para frente e para trás."
              },
              {
                "name": "Puxada supinada (pegada inversa)",
                "scheme": "3×8–12",
                "target": "Dorsal + Bíceps auxiliar",
                "alts": [
                  "Puxada supinada na máquina articulada",
                  "Barra fixa supinada (Chin-up)",
                  "Puxada alta com triângulo"
                ],
                "how": "Pegada na largura dos ombros com as palmas voltadas para você. Puxe a barra até a altura do peito mantendo os cotovelos fechados apontando para a frente. Sinta a contração na base da asa das costas."
              }
            ]
          },
          {
            "name": "Deltoide Posterior & Trapézio",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Face pull na polia com corda",
                "scheme": "3×12–15",
                "target": "Deltoide posterior e rotação externa (Ombro 3D)",
                "advanced": "🔥 Segurar 1s atrás",
                "alts": [
                  "Crucifixo inverso na máquina",
                  "Crucifixo inverso com halteres",
                  "Face pull com elástico (Superband)"
                ],
                "how": "Polia na altura dos olhos com corda dupla. Puxe em direção ao rosto, abrindo as pontas da corda para os lados das têmporas e girando os punhos para fora. Termine na posição de 'duplo bíceps' segurando 1s."
              },
              {
                "name": "Encolhimento com halteres",
                "scheme": "3×10–15",
                "target": "Trapézio superior",
                "advanced": "🔥 Pico de contração de 2s",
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
            "total": "6 séries",
            "exercises": [
              {
                "name": "Rosca inclinada",
                "scheme": "3×8–12",
                "target": "Cabeça longa (posição alongada)",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Rosca alternada inclinada com halteres",
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca Scott com halteres"
                ],
                "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento."
              },
              {
                "name": "Rosca martelo",
                "scheme": "3×10–12",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "advanced": "🔥 Drop-set na última",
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
    }
  },
  "rec_pump": {
    "label": "⭐ Felipe (Super Pump & Braços 3D)",
    "desc": "Variação de choque e especialização: Puxadas puras na Terça, Peito/Ombro isolado na Quinta e Super Bloco de Bíceps + Tríceps juntos na Sexta para pump máximo.",
    "category": "REC",
    "tags": [
      "RECOMENDADO",
      "FELIPE",
      "BRAÇOS 3D",
      "PUMP",
      "ESPECIALIZAÇÃO",
      "COSTAS DIVIDIDA"
    ],
    "meta": {
      "foco": "Super Pump de Braços (Bíceps + Tríceps juntos) e Costas Dividida (Puxadas vs Remadas)",
      "frequencia": "5 dias (Push A/B, Pull A/B, Legs)",
      "estilo": "Alta Densidade & Super Séries de Braço",
      "fase": "Variação Opcional / Bloco de Choque"
    },
    "division": "Push A / Pull A (Puxadas) / Legs & Core / Push B / Pull B & Arms Pump",
    "divisionMuscles": "Peito + Ombro lateral + Tríceps → Costas (Largura / Puxadas) + Bíceps + Ombro posterior → Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen Infra → Peito Superior 2x + Ombro Lateral 3D + Abdômen → Costas (Espessura / Remadas) + Bíceps & Tríceps Juntos",
    "divisionDescription": "Variação de choque com Costas divididas por vetor (Puxadas na Terça / Remadas na Sexta) e treino conjugado de Bíceps e Tríceps juntos na Sexta-feira para máximo pump vascular antes do final de semana.",
    "days": {
      "seg": {
        "label": "Segunda",
        "color": "seg",
        "title": "Push A — Foco: Peito Superior + Ombro Lateral",
        "note": "O volume por sessão aqui é menor (cerca de 20 séries totais). O segredo é INTENSIDADE (chegar perto da falha) e não quantidade. Descanse 90-120s.",
        "groups": [
          {
            "name": "Peito",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Supino inclinado com halteres",
                "scheme": "4×8–12",
                "target": "Peitoral superior (ajuda na postura visual)",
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
                "target": "Peitoral médio/geral",
                "alts": [
                  "Supino reto com halteres",
                  "Supino reto articulado (Máquina)",
                  "Supino reto no Smith"
                ],
                "how": "Pegada um pouco além da largura dos ombros. Apoie pés, glúteos e escápulas com leve arco lombar natural. Desça a barra controlada até encostar suavemente na linha inferior dos mamilos, com cotovelos em ~70°. Empurre em linha reta/leve arco sem tirar as escápulas do banco."
              },
              {
                "name": "Crossover na polia baixa (de baixo pra cima)",
                "scheme": "3×10–15",
                "target": "Corte superior e miolo do peito",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Crucifixo inclinado com halteres",
                  "Supino inclinado articulado (Máquina)",
                  "Crucifixo inclinado na polia média"
                ],
                "how": "Posicione as polias no ponto mais baixo com pegadores em estribo. Dê um passo à frente, peito erguido. Com cotovelos levemente flexionados, puxe os cabos de baixo para cima convergindo as mãos na altura dos olhos/queixo. Segure 1s apertando o peito no topo."
              }
            ]
          },
          {
            "name": "Ombros",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Desenvolvimento militar",
                "scheme": "3×6–10",
                "target": "Deltoide anterior",
                "alts": [
                  "Desenvolvimento com halteres no banco 75°",
                  "Desenvolvimento na máquina articulada",
                  "Desenvolvimento no Smith"
                ],
                "how": "Em pé ou sentado, barra na altura das clavículas. Segure com pegada pouco além dos ombros e cotovelos sob os punhos. Empurre a barra acima da cabeça travando o abdômen e glúteos para não hiperestender a lombar. Desça controlado até o queixo/clavícula."
              },
              {
                "name": "Elevação lateral com halteres",
                "scheme": "4×10–15",
                "target": "Deltoide lateral (Essencial para o V-Taper)",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Elevação lateral na máquina articulada",
                  "Elevação lateral na polia baixa (cabo)",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Em pé ou sentado com leve inclinação do tronco à frente (10°). Halteres ao lado das coxas, cotovelos levemente destravados. Eleve os braços liderando pelo cotovelo (como se estivesse despejando uma jarra) até a altura dos ombros. Desça em 3s sem balançar o corpo."
              }
            ]
          },
          {
            "name": "Tríceps",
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
                "name": "Tríceps pulley com corda",
                "scheme": "3×10–15",
                "target": "Lateral / medial",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Tríceps pulley com barra reta/V",
                  "Tríceps na máquina articulada",
                  "Tríceps mergulho entre bancos"
                ],
                "how": "Polia alta com corda. Cotovelos colados ao tronco. Empurre a corda para baixo e, no final do percurso, abra as pontas da corda para os lados travando o tríceps por 1 segundo. Volte até os antebraços passarem de 90°."
              }
            ]
          }
        ],
        "division": "Push A",
        "muscles": "Peito + Ombro lateral + Tríceps"
      },
      "ter": {
        "label": "Terça",
        "color": "ter",
        "title": "Pull A — Foco: Costas Puxadas (Largura V-Taper) + Bíceps",
        "note": "Dia de abrir a asa das costas! Todas as puxadas verticais para maximizar a largura e desenhar o V-Taper. Descanse 90-120s nas puxadas pesadas.",
        "groups": [
          {
            "name": "Costas",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "4×8–12",
                "target": "Grande dorsal e redondo maior (largura de costas) — pilar fundamental do formato V-Taper.",
                "advanced": "🔥 Pico de contração",
                "alts": [
                  "Puxada na máquina articulada aberta",
                  "Puxada alta com triângulo",
                  "Barra fixa pronada (ou Graviton)"
                ],
                "how": "Pegada pronada cerca de 1,5x a largura dos ombros. Trave as coxas no apoio. Inicie o movimento deprimindo as escápulas e puxe a barra em direção ao queixo/peito superior, levando os cotovelos para baixo e para os bolsos de trás. Suba alongando totalmente os dorsais."
              },
              {
                "name": "Pulldown unilateral na polia",
                "scheme": "3×10–15",
                "target": "Isolamento unilateral da grande dorsal — ativação pura sem fadiga de antebraço/bíceps.",
                "alts": [
                  "Pulldown unilateral na máquina articulada",
                  "Pullover na polia alta com corda",
                  "Remada serrote com halter"
                ],
                "how": "Em pé ou de joelhos diante da polia alta com pegador individual. Puxe o cabo trazendo o cotovelo rente à cintura em trajetória de arco. No final da descida, faça uma leve inclinação lateral do tronco para encurtar o dorsal ao máximo."
              },
              {
                "name": "Puxada alta com triângulo",
                "scheme": "3×8–12",
                "target": "Grande dorsal com pegada neutra e maior amplitude de alongamento.",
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
            "name": "Ombro Posterior",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Crucifixo inverso",
                "scheme": "3×12–15",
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
            "total": "6 séries",
            "exercises": [
              {
                "name": "Rosca direta com barra/W",
                "scheme": "3×8–10",
                "target": "Bíceps braquial geral (cabeça curta e longa) — construtor de volume e pico do braço.",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Rosca direta na polia baixa com barra",
                  "Rosca direta com halteres em pé",
                  "Rosca direta na máquina articulada"
                ],
                "how": "A barra W alivia a pressão nos punhos. Cotovelos colados ao lado do tronco. Flexione os braços até o peito sem jogar os cotovelos para frente e sem balançar a lombar. Desça controlando o peso até estender quase totalmente."
              },
              {
                "name": "Rosca Scott",
                "scheme": "3×10–12",
                "target": "Bíceps (Cabeça curta)",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Rosca Scott na máquina articulada",
                  "Rosca concentrada com halter",
                  "Rosca Scott unilateral com halter"
                ],
                "how": "Ajuste o assento para que o peito fique encostado e as axilas fiquem bem acomodadas no topo da almofada Scott. Desça o peso devagar até faltar cerca de 5° para esticar o cotovelo (não hiperextenda sob carga pesada) e suba contraindo o bíceps."
              }
            ]
          }
        ],
        "division": "Pull A (Puxadas)",
        "muscles": "Costas (Largura / Puxadas) + Bíceps + Ombro posterior"
      },
      "qua": {
        "label": "Quarta",
        "color": "qua",
        "title": "Legs & Abdômen — Intensidade sem Exagero",
        "note": "O volume não é gigantesco, mas cada série precisa ser pesada de verdade. Descanse 2 a 3 minutos no Leg Press.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Leg press 45°",
                "scheme": "4×8–12",
                "target": "Quadríceps geral (seguro e pesado)",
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
                "target": "Quadríceps isolado",
                "advanced": "🔥 Drop-set nas duas últimas",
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
            "name": "Posteriores e Glúteos",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Stiff com halteres ou barra",
                "scheme": "4×8–12",
                "target": "Posterior + Glúteo",
                "alts": [
                  "Levantamento terra romeno com barra",
                  "Mesa flexora",
                  "Cadeira flexora"
                ],
                "how": "Mantenha a lordose lombar neutra o tempo todo. Desça em 3 segundos sentindo a musculatura posterior esticar sob carga. Pare antes da lombar arredondar e suba com força dos calcanhares e glúteos."
              },
              {
                "name": "Mesa flexora",
                "scheme": "3×10–15",
                "target": "Posterior isolado",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Cadeira flexora sentada",
                  "Stiff com halteres",
                  "Flexora em pé unilateral na máquina"
                ],
                "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s."
              }
            ]
          },
          {
            "name": "Panturrilhas",
            "total": "4 séries",
            "exercises": [
              {
                "name": "Panturrilha no leg press ou em pé",
                "scheme": "4×12–20",
                "target": "Gastrocnêmio (parte alta e visível da panturrilha) — exige grande amplitude e pausa na extensão.",
                "advanced": "🔥 Pico de contração de 2s",
                "alts": [
                  "Panturrilha em pé na máquina",
                  "Panturrilha sentado na máquina",
                  "Panturrilha unilateral com halter em degrau"
                ],
                "how": "Apoie apenas a ponta dos pés na borda da plataforma. Desça os calcanhares ao máximo sentindo o tendão e o músculo alongarem (segure 1s embaixo para tirar o reflexo elástico). Suba na ponta máxima dos pés e aperte por 2 segundos no topo."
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
                "target": "Abdômen infra / compactar cintura",
                "advanced": "🔥 Segurar 1s no topo",
                "alts": [
                  "Abdominal infra no chão / banco declinado",
                  "Abdominal na polia alta com corda",
                  "Prancha abdominal com contração ativa"
                ],
                "how": "Suspenso na barra ou apoiado no suporte de paralelas. Inicie o movimento fazendo uma báscula de quadril (enrolando a pelve para cima em direção ao umbigo), e não apenas levantando as pernas. Se estiver pesado, dobre os joelhos a 90°. Segure 1s no topo e desça controlando sem balançar o corpo."
              }
            ]
          }
        ],
        "division": "Legs & Core",
        "muscles": "Quadríceps + Posteriores + Glúteos + Panturrilhas + Abdômen Infra"
      },
      "qui": {
        "label": "Quinta",
        "color": "qui",
        "title": "Push B — Foco: Peito Superior 2x + Ombro Lateral 3D",
        "note": "Foco total na porção clavicular do peitoral e deltoide lateral. Braços descansam hoje para chegarem 100% recuperados para o super-pump de amanhã!",
        "groups": [
          {
            "name": "Peito",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Supino inclinado 30° com halteres",
                "scheme": "4×8–10",
                "target": "Feixe clavicular do peitoral superior com foco na porção medial e alongamento profundo.",
                "alts": [
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado no Smith",
                  "Crucifixo inclinado com halteres"
                ],
                "how": "Banco exatamente a 30° para isolar a parte alta do peito. Mantenha os pés firmes no chão e glúteo apoiado. Desça sentindo o alongamento do peitoral superior, faça uma pausa de 1 segundo embaixo e empurre em trajetória ligeiramente arqueada sem encostar os halteres."
              },
              {
                "name": "Mergulho nas paralelas ou Supino declinado",
                "scheme": "3×8–12",
                "target": "Corte inferior do peito e deltoide anterior — cria a separação e relevo do tórax.",
                "alts": [
                  "Supino declinado articulado (Máquina)",
                  "Mergulho assistido na máquina (Graviton)",
                  "Crossover na polia alta"
                ],
                "how": "Nas paralelas, incline o tronco 30° à frente com cotovelos levemente abertos para direcionar ao peitoral. Desça até os cotovelos formarem ~90° e suba empurrando com o peito. Se fizer no supino declinado, desça a barra até a linha inferior do peito."
              },
              {
                "name": "Crossover na polia alta",
                "scheme": "3×10–15",
                "target": "Feixe costal (peitoral inferior) e contorno medial externo do tórax.",
                "advanced": "🔥 Rest-pause na última",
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
            "name": "Ombros",
            "total": "7 séries",
            "exercises": [
              {
                "name": "Elevação lateral na polia (por trás)",
                "scheme": "4×12–20",
                "target": "Deltoide lateral com trajeto por trás das costas para manter tensão pura no feixe médio.",
                "alts": [
                  "Elevação lateral na polia pela frente",
                  "Elevação lateral na máquina",
                  "Elevação lateral com halteres"
                ],
                "how": "Fique de costas para a polia baixa, segurando o estribo com a mão oposta. Eleve o braço lateralmente em arco suave até a altura do ombro, focando na contração pura sem balanço do quadril. Retorne em 3 segundos."
              },
              {
                "name": "Desenvolvimento na máquina",
                "scheme": "3×8–12",
                "target": "Deltoides com apoio dorsal estável para treinar próximo da falha com total segurança.",
                "alts": [
                  "Desenvolvimento com halteres",
                  "Desenvolvimento no Smith",
                  "Desenvolvimento militar com barra"
                ],
                "how": "Ajuste o banco para que as manoplas comecem na altura dos ombros. Apoie totalmente a coluna e cabeça. Empurre para cima com controle e segure a volta em 2 a 3 segundos sem deixar o bloco de peso tocar."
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
        "division": "Push B",
        "muscles": "Peito Superior 2x + Ombro Lateral 3D + Abdômen"
      },
      "sex": {
        "label": "Sexta",
        "color": "sex",
        "title": "Pull B + Braços 3D — Remadas (Espessura) + Bíceps & Tríceps Juntos",
        "note": "Remadas pesadas para densidade de costas + bloco completo de braços (Bíceps e Tríceps juntos em super-série). Saia da academia com o braço explodindo de pump para o fim de semana!",
        "groups": [
          {
            "name": "Costas",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Remada curvada com barra",
                "scheme": "4×6–10",
                "target": "Densidade e espessura dorsal completa com recrutamento de estabilizadores paravertebrais.",
                "alts": [
                  "Remada cavalinho",
                  "Remada na máquina articulada",
                  "Remada com halteres apoiado no banco"
                ],
                "how": "Mesma postura rigorosa da remada curvada: coluna travada, joelhos semi-flexionados. Puxe a barra raspando pela coxa em direção ao abdômen, esmagando as costas no topo e descendo com controle excêntrico de 2 a 3 segundos."
              },
              {
                "name": "Remada cavalinho",
                "scheme": "3×8–10",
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
                "target": "Dorsais mediais, trapézio e romboides com trajetória horizontal protegida.",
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
            "name": "Deltoide Posterior & Trapézio",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Face pull na polia com corda",
                "scheme": "3×12–15",
                "target": "Deltoide posterior e rotação externa (Ombro 3D)",
                "advanced": "🔥 Segurar 1s atrás",
                "alts": [
                  "Crucifixo inverso na máquina",
                  "Crucifixo inverso com halteres",
                  "Face pull com elástico (Superband)"
                ],
                "how": "Polia na altura dos olhos com corda dupla. Puxe em direção ao rosto, abrindo as pontas da corda para os lados das têmporas e girando os punhos para fora. Termine na posição de 'duplo bíceps' segurando 1s."
              },
              {
                "name": "Encolhimento com halteres",
                "scheme": "3×10–15",
                "target": "Trapézio superior",
                "advanced": "🔥 Pico de contração de 2s",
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
            "name": "Bíceps (Super Pump)",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Rosca inclinada",
                "scheme": "3×8–12",
                "target": "Cabeça longa do bíceps (pico do bíceps) através do alongamento máximo atrás do tronco.",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Rosca alternada inclinada com halteres",
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca Scott com halteres"
                ],
                "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento."
              },
              {
                "name": "Rosca martelo",
                "scheme": "3×10–12",
                "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
                "advanced": "🔥 Drop-set na última",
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
            "name": "Tríceps (Super Pump)",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Tríceps francês com halteres",
                "scheme": "3×8–12",
                "target": "Cabeça longa do tríceps e expansão do braço em posição elevada.",
                "alts": [
                  "Tríceps corda acima da cabeça na polia",
                  "Tríceps francês unilateral com halter",
                  "Tríceps testa com halteres"
                ],
                "how": "Sentado com apoio lombar, segure o halter pesado com as palmas unidas em concha sob a anilha superior. Desça devagar atrás do pescoço sentindo o alongamento do tríceps e empurre para cima."
              },
              {
                "name": "Tríceps pulley com barra",
                "scheme": "3×10–12",
                "target": "Tríceps geral (cabeça lateral e medial) permitindo maior sobrecarga de peso.",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Tríceps pulley com corda",
                  "Tríceps na máquina articulada",
                  "Tríceps testa com barra W"
                ],
                "how": "Barra reta ou em V na polia alta. Pegada pronada. Cotovelos fixos ao lado das costelas. Empurre a barra para baixo até estender totalmente os cotovelos sem curvar os ombros para a frente."
              }
            ]
          }
        ],
        "division": "Pull B & Arms Pump",
        "muscles": "Costas (Espessura / Remadas) + Bíceps & Tríceps Juntos"
      }
    }
  },
  "vanc": {
    "label": "🎯 V-Shape & Cintura (Âncoras + Pump)",
    "desc": "5 treinos — Push / Pull / Pernas / Peito+Costas alternados / Ombro+Braços 3D com ciclo de Âncoras (8 sem) e regra de prioridade para semana corrida.",
    "category": "A",
    "tags": [
      "5 DIAS",
      "V-SHAPE",
      "ÂNCORAS",
      "BRAÇOS 3D"
    ],
    "meta": {
      "foco": "Largura de costas (V), deltoide lateral, peito forte (~20s) e braços 3D sem sobrecarregar em déficit",
      "frequencia": "5 treinos (ou 3–4 dias na semana corrida: Pull → Push → Pernas → Ombro+Braços)",
      "estilo": "Âncoras fixas 8 sem (RIR 1–3) + séries alternadas + superséries de braço",
      "fase": "Definição / Recomposição (1.850–1.950 kcal · 135–155g Prot)"
    },
    "days": {
      "seg": {
        "label": "Treino 1",
        "color": "seg",
        "title": "Push — Peito + Ombro + Tríceps (3 Porções)",
        "note": "Semana corrida/Natal: se só puder treinar 3–4 dias, siga a ordem Pull → Push → Pernas → Ombro+Braços. Pare com 1–3 reps de reserva; em dias de sono ruim use máquina/Smith nas âncoras.",
        "groups": [
          {
            "name": "Peito (Ativação + Base)",
            "total": "11 séries",
            "split": [
              [
                "Superior",
                "seg",
                45
              ],
              [
                "Médio",
                "ter",
                36
              ],
              [
                "Inferior",
                "qua",
                19
              ]
            ],
            "exercises": [
              {
                "name": "Pec Deck (Voador)",
                "scheme": "2×12–15",
                "target": "Pré-exaustão controlada do peitoral — aquecer articulação e ativar conexão mente-músculo SEM ir até a falha.",
                "anchor": false,
                "alts": [
                  "Crossover na polia alta",
                  "Crucifixo com halteres no banco reto",
                  "Flexão de braço controlada"
                ],
                "how": "2 séries leves apenas para ativar e bombear sangue para o peitoral antes das âncoras pesadas. Não leve até a falha."
              },
              {
                "name": "Supino inclinado com halteres",
                "scheme": "4×6–10",
                "target": "Peitoral superior (feixe clavicular) — constrói o colo alto e cheio.",
                "anchor": true,
                "alts": [
                  "Supino inclinado no Smith",
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado com barra"
                ],
                "how": "Banco a 30°–40°, escápulas travadas. Desça em 2–3s com cotovelos a 45°–60°. Suba firme com pirâmide invertida ou séries pesadas controladas."
              },
              {
                "name": "Supino reto no Smith",
                "scheme": "3×8–10",
                "target": "Peitoral médio (esternocostal) com estabilidade máxima.",
                "anchor": false,
                "alts": [
                  "Supino reto com halteres",
                  "Supino reto articulado (Máquina)",
                  "Supino reto com barra"
                ],
                "how": "Barra guiada alinhada à linha inferior do peito/mamilos. Controle a descida e empurre mantendo as escápulas coladas ao banco."
              },
              {
                "name": "Crossover na polia alta",
                "scheme": "2×12–15",
                "target": "Peitoral inferior e miolo do peito.",
                "alts": [
                  "Mergulho nas paralelas ou máquina",
                  "Crucifixo declinado com halteres",
                  "Pec Deck (Voador)"
                ],
                "how": "Polias no topo, tronco levemente inclinado. Cruze as mãos à frente do umbigo segurando 1s no pico."
              }
            ]
          },
          {
            "name": "Ombros (Âncoras do V-Shape)",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Desenvolvimento com halteres",
                "scheme": "3×8–10",
                "target": "Deltoide anterior e ombro geral.",
                "anchor": true,
                "alts": [
                  "Desenvolvimento na máquina articulada",
                  "Desenvolvimento no Smith",
                  "Desenvolvimento militar com barra"
                ],
                "how": "Banco a ~75°–80°. Cotovelos levemente à frente do tronco (~60°). Empurre sem bater os halteres no topo."
              },
              {
                "name": "Elevação lateral",
                "scheme": "3×12–15",
                "target": "Deltoide lateral — principal responsável pela largura de ombros no shape em V.",
                "advanced": "🔥 Drop-set na última",
                "anchor": true,
                "alts": [
                  "Elevação lateral na polia",
                  "Elevação lateral na máquina",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Suba no plano escapular até a altura dos ombros, segure meio segundo e desça controlando. Faça drop-set apenas na última série."
              }
            ]
          },
          {
            "name": "Tríceps (3 Porções)",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Tríceps francês na polia com corda",
                "scheme": "2×10–12",
                "target": "Cabeça longa do tríceps (maior volume do braço).",
                "alts": [
                  "Tríceps francês com halteres",
                  "Tríceps testa com barra W",
                  "Tríceps francês unilateral com halter"
                ],
                "how": "De costas para a polia, braços acima da cabeça, estenda os cotovelos à frente mantendo os ombros estáveis."
              },
              {
                "name": "Tríceps pulley com corda",
                "scheme": "2×10–12",
                "target": "Cabeça lateral do tríceps (contorno externo em ferradura).",
                "alts": [
                  "Tríceps pulley com barra",
                  "Tríceps na máquina articulada",
                  "Tríceps coice na polia"
                ],
                "how": "Cotovelos colados ao tronco. Abra as pontas da corda na base espremendo por 1 segundo."
              },
              {
                "name": "Tríceps unilateral na polia",
                "scheme": "2×10–12",
                "target": "Cabeça medial e refinamento unilateral com pegada invertida/supinada.",
                "alts": [
                  "Tríceps pulley pegada invertida (barra)",
                  "Tríceps pulley com barra",
                  "Tríceps coice unilateral com halter"
                ],
                "how": "Segure o puxador com a palma para cima (pegada invertida). Estenda o braço até travar a contração sem mover o ombro."
              }
            ]
          }
        ]
      },
      "ter": {
        "label": "Treino 2",
        "color": "ter",
        "title": "Pull — Costas (V), Posterior & Bíceps (3 Porções)",
        "note": "Prioridade #1 na semana corrida/Natal! Puxada aberta + Remada curvada podem ser alternadas se precisar ganhar tempo.",
        "groups": [
          {
            "name": "Costas (Largura + Espessura)",
            "total": "14 séries",
            "split": [
              [
                "Largura (Lat)",
                "seg",
                50
              ],
              [
                "Espessura / Meio",
                "ter",
                50
              ]
            ],
            "exercises": [
              {
                "name": "Puxada alta aberta",
                "scheme": "4×8–12",
                "target": "Dorsal superior e redondos — abre as costas em V.",
                "anchor": true,
                "alts": [
                  "Barra fixa (ou no Graviton)",
                  "Puxada aberta na máquina articulada",
                  "Pulldown unilateral na polia"
                ],
                "how": "Abaixe os ombros antes de puxar os cotovelos rumo ao quadril até a barra passar o queixo."
              },
              {
                "name": "Remada curvada",
                "scheme": "4×6–10",
                "target": "Espessura geral de dorsal, romboides e trapézio médio.",
                "anchor": true,
                "alts": [
                  "Remada na máquina articulada (Peito apoiado)",
                  "Remada cavalinho",
                  "Remada baixa com triângulo"
                ],
                "how": "Coluna neutra inclinada a ~45°, abdômen travado. Puxe a barra até a linha do umbigo espremendo as escápulas."
              },
              {
                "name": "Puxada alta com triângulo",
                "scheme": "3×8–12",
                "target": "Dorsal baixa/média (feixe inferior) para profundidade de costas.",
                "advanced": "🔥 Rest-pause na última",
                "alts": [
                  "Puxada supinada",
                  "Pulldown unilateral na polia",
                  "Puxada neutra na máquina"
                ],
                "how": "Pegada neutra no triângulo. Puxe os cotovelos colados ao tronco até o peito alto e faça rest-pause apenas na última série."
              },
              {
                "name": "Pullover na polia",
                "scheme": "3×12–15",
                "target": "Isolamento puro de latíssimo para alongar e marcar a asa dorsal.",
                "anchor": true,
                "alts": [
                  "Pullover com barra reta na polia",
                  "Pullover com halter no banco",
                  "Pullover na máquina"
                ],
                "how": "Braços quase estendidos. Puxe com as dorsais em arco da altura da testa até as coxas sem usar tríceps."
              }
            ]
          },
          {
            "name": "Deltoide Posterior",
            "total": "3 séries",
            "exercises": [
              {
                "name": "Crucifixo inverso",
                "scheme": "3×12–15",
                "target": "Deltoide posterior (postura aberta e aspecto 3D de perfil/costas).",
                "alts": [
                  "Crucifixo inverso na máquina (Peck Deck invertido)",
                  "Face pull na polia",
                  "Crucifixo inverso na polia"
                ],
                "how": "Abra os braços para trás com cotovelos semiflexionados mantendo o trapézio relaxado longe das orelhas."
              }
            ]
          },
          {
            "name": "Bíceps (3 Porções)",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Rosca inclinada",
                "scheme": "2×10–12",
                "target": "Cabeça longa do bíceps (alongamento máximo e pico).",
                "alts": [
                  "Rosca no cabo atrás do corpo (Bayesian curl)",
                  "Rosca alternada inclinada com halteres",
                  "Rosca direta com barra W"
                ],
                "how": "Banco a 45°–60°, braços soltos atrás do tronco. Suba sem jogar os cotovelos para frente."
              },
              {
                "name": "Rosca Scott",
                "scheme": "2×10–12",
                "target": "Cabeça curta do bíceps (enchimento frontal do braço).",
                "alts": [
                  "Rosca concentrada com halter",
                  "Rosca Scott na máquina",
                  "Rosca direta na polia"
                ],
                "how": "Tríceps apoiado no banco Scott. Desça até quase estender sem dar tranco na base."
              },
              {
                "name": "Rosca martelo",
                "scheme": "2×10–12",
                "target": "Braquial e antebraço para braço largo visto de frente.",
                "alts": [
                  "Rosca martelo na polia com corda",
                  "Rosca martelo cross-body com halteres",
                  "Rosca inversa com barra W"
                ],
                "how": "Pegada neutra (polegar para cima) com controle na descida de 2–3 segundos."
              }
            ]
          }
        ]
      },
      "qua": {
        "label": "Treino 3",
        "color": "qua",
        "title": "Pernas Completo + Abdômen",
        "note": "Dia 4 da semana no papel é Descanso ativo (20–30 min caminhada/bike). Aqui focamos pernas 1x por semana com técnica limpa.",
        "groups": [
          {
            "name": "Quadríceps",
            "total": "10 séries",
            "exercises": [
              {
                "name": "Hack machine",
                "scheme": "4×8–12",
                "target": "Quadríceps geral com alta estabilidade de lombar e progressão segura.",
                "anchor": true,
                "alts": [
                  "Agachamento livre com barra",
                  "Agachamento no Smith",
                  "Leg press 45°"
                ],
                "how": "Pés na largura dos ombros alinhados com os joelhos. Desça fundo sem tirar a lombar do encosto."
              },
              {
                "name": "Leg press 45°",
                "scheme": "3×10–12",
                "target": "Quadríceps e glúteos com foco técnico e amplitude total.",
                "alts": [
                  "Passada / Afundo com halteres",
                  "Agachamento búlgaro com halteres",
                  "Agachamento no Smith"
                ],
                "how": "Calcanhares firmes na plataforma, não trave os joelhos no topo e não tire o quadril do banco embaixo."
              },
              {
                "name": "Cadeira extensora",
                "scheme": "3×12–15",
                "target": "Isolamento direto dos quatro feixes do quadríceps (recortes da coxa).",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Cadeira extensora unilateral",
                  "Sissy squat apoiado",
                  "Agachamento búlgaro com halteres"
                ],
                "how": "Segure 1s no topo da extensão completa e desça em 2–3 segundos. Drop-set só na última."
              }
            ]
          },
          {
            "name": "Posteriores, Glúteo & Panturrilha",
            "total": "12 séries",
            "exercises": [
              {
                "name": "Mesa flexora",
                "scheme": "4×10–12",
                "target": "Posterior de coxa (isquiotibiais) com quadril estendido.",
                "anchor": false,
                "alts": [
                  "Cadeira flexora (sentada)",
                  "Flexora unilateral em pé",
                  "Stiff com barra ou halteres"
                ],
                "how": "Quadril colado no banco sem levantar o bumbum ao puxar. Controle total na volta."
              },
              {
                "name": "Cadeira flexora (sentada)",
                "scheme": "3×10–12",
                "target": "Posterior de coxa (alongamento máximo) ou glúteo máximo.",
                "alts": [
                  "Hip thrust (Elevação pélvica)",
                  "Levantamento terra romeno (RDL)",
                  "Mesa flexora"
                ],
                "how": "Trave a almofada sobre as coxas, curve levemente o tronco à frente para aumentar a tensão nos posteriores."
              },
              {
                "name": "Cadeira abdutora",
                "scheme": "2×15",
                "target": "Glúteo médio (estabilidade pélvica e estética lateral do quadril).",
                "alts": [
                  "Abdução no cabo",
                  "Passada / Afundo com halteres",
                  "Hip thrust (Elevação pélvica)"
                ],
                "how": "Abra as pernas com força controlada sem usar impulso e segure 1s aberto."
              },
              {
                "name": "Panturrilha em pé",
                "scheme": "3×12–15",
                "target": "Gastrocnêmio (volume principal da panturrilha).",
                "alts": [
                  "Panturrilha no leg press",
                  "Panturrilha sentado",
                  "Panturrilha unilateral com halter"
                ],
                "how": "Alongue completo por 2s embaixo e suba máximo com pausa de 1s no topo."
              }
            ]
          },
          {
            "name": "Core / Abdômen",
            "total": "6 séries na semana (3 hoje + prancha/polia)",
            "exercises": [
              {
                "name": "Abdominal na polia",
                "scheme": "3×12–15",
                "target": "Reto abdominal com carga ajustável sem engrossar a cintura.",
                "alts": [
                  "Elevação de pernas",
                  "Abdominal infra no banco",
                  "Prancha abdominal com contração ativa"
                ],
                "how": "Flexione a coluna enrolando as costelas em direção ao umbigo mantendo o quadril imóvel."
              },
              {
                "name": "Elevação de pernas",
                "scheme": "3×12–15",
                "target": "Porção inferior do abdômen (infra).",
                "alts": [
                  "Prancha abdominal com contração ativa",
                  "Abdominal infra no banco",
                  "Abdominal na polia"
                ],
                "how": "Eleve os joelhos/pernas girando a pelve levemente para cima, descendo sem balançar."
              }
            ]
          }
        ]
      },
      "qui": {
        "label": "Treino 4",
        "color": "qui",
        "title": "Peito + Costas + Trapézio (Séries Alternadas)",
        "note": "Faça em SÉRIES ALTERNADAS (1 série de peito → 45–60s → 1 série de costas) para economizar tempo mantendo densidade alta com RIR 1–2.",
        "groups": [
          {
            "name": "Peito & Costas — Bloco 1 (Alternado)",
            "total": "6 + 6 séries",
            "exercises": [
              {
                "name": "Supino inclinado 30°",
                "scheme": "3×8–12",
                "target": "Peitoral superior com pausa de 1s embaixo para tensão pura.",
                "alts": [
                  "Supino inclinado no Smith",
                  "Supino inclinado articulado (Máquina)",
                  "Supino inclinado com halteres"
                ],
                "how": "Desça até a linha do peito alto, faça pausa curta (1s) sem perder postura e empurre firme. Alterne com a remada baixa."
              },
              {
                "name": "Remada baixa com triângulo",
                "scheme": "3×8–12",
                "target": "Espessura média das costas alternada com o supino inclinado.",
                "alts": [
                  "Remada na máquina articulada (Peito apoiado)",
                  "Remada curvada",
                  "Remada unilateral (Serrote)"
                ],
                "how": "Coluna ereta, puxe o triângulo até o umbigo espremendo as escápulas por 1s."
              }
            ]
          },
          {
            "name": "Peito & Costas — Bloco 2 (Alternado)",
            "total": "6 + 6 séries",
            "exercises": [
              {
                "name": "Supino reto articulado (Máquina)",
                "scheme": "3×8–12",
                "target": "Peitoral médio estável alternado com remada unilateral.",
                "alts": [
                  "Supino reto no Smith",
                  "Supino reto com halteres",
                  "Supino reto com barra"
                ],
                "how": "Empurre convergindo para o centro e volte em 2–3 segundos mantendo ombros para baixo."
              },
              {
                "name": "Remada unilateral (Serrote)",
                "scheme": "3×10–12",
                "target": "Latíssimo inferior e correção de assimetria esquerda/direita.",
                "alts": [
                  "Remada unilateral na polia baixa",
                  "Remada na máquina articulada (Peito apoiado)",
                  "Remada cavalinho"
                ],
                "how": "Puxe o halter em direção ao bolso/quadril (não vertical para cima) alongando bem na descida."
              }
            ]
          },
          {
            "name": "Acabamento Peito + Posterior + Trapézio",
            "total": "9 séries",
            "exercises": [
              {
                "name": "Crucifixo inclinado",
                "scheme": "3×12–15",
                "target": "Alongamento de peitoral superior (alterne com Face pull).",
                "alts": [
                  "Crossover na polia baixa",
                  "Pec Deck (Voador)",
                  "Crossover na polia alta"
                ],
                "how": "Braços abertos em arco, cotovelos fixos em leve flexão, desça alongando sem dor no ombro."
              },
              {
                "name": "Face pull",
                "scheme": "3×12–15",
                "target": "Deltoide posterior, manguito rotador e saúde escapular.",
                "alts": [
                  "Crucifixo inverso",
                  "Crucifixo inverso na máquina",
                  "Remada alta aberta na polia"
                ],
                "how": "Puxe a corda na direção da testa abrindo cotovelos e girando os polegares para trás."
              },
              {
                "name": "Encolhimento (Trapézio)",
                "scheme": "3×10–12",
                "target": "Trapézio superior sem perder controle escapular.",
                "alts": [
                  "Encolhimento com barra pela frente",
                  "Encolhimento na máquina articulada ou Smith",
                  "Encolhimento na polia baixa com barra"
                ],
                "how": "Suba os ombros reto rumo às orelhas, segure 2s e desça completo (nunca faça giros)."
              }
            ]
          }
        ]
      },
      "sex": {
        "label": "Treino 5",
        "color": "sex",
        "title": "Ombro Lateral & Braços 3D (Dia do Pump)",
        "note": "Dia feito para ombro largo + pump completo nas 3 porções de bíceps e tríceps usando superséries A, B e C.",
        "groups": [
          {
            "name": "Deltoide Lateral (Prioridade V-Shape)",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Elevação lateral na polia",
                "scheme": "3×12–15",
                "target": "Tensão contínua no deltoide lateral desde o início da subida.",
                "alts": [
                  "Elevação lateral",
                  "Elevação lateral na máquina",
                  "Elevação lateral inclinada no banco"
                ],
                "how": "Cabo passando por trás ou na frente do corpo na altura do punho. Suba no plano escapular até a linha do ombro."
              },
              {
                "name": "Elevação lateral",
                "scheme": "3×15–20",
                "target": "Estresse metabólico máximo do deltoide lateral (faça parciais no fim).",
                "advanced": "🔥 Parciais finais",
                "alts": [
                  "Elevação lateral na máquina",
                  "Elevação lateral na polia",
                  "Remada alta aberta na polia"
                ],
                "how": "Execute 15–20 reps limpas; ao chegar perto da falha, complete mais 5–8 repetições parciais no terço inferior sem balançar o tronco."
              }
            ]
          },
          {
            "name": "Multiarticulares de Braço (Alternados)",
            "total": "6 séries",
            "exercises": [
              {
                "name": "Puxada supinada",
                "scheme": "3×8–12",
                "target": "Carga pesada para bíceps com suporte da dorsal.",
                "alts": [
                  "Rosca direta",
                  "Rosca direta na polia",
                  "Barra fixa supinada (Chin-up)"
                ],
                "how": "Pegada supinada (palmas voltadas para você) na largura dos ombros. Puxe focando a flexão forte dos cotovelos."
              },
              {
                "name": "Mergulho nas paralelas / Supino declinado",
                "scheme": "3×8–12",
                "target": "Massa bruta de tríceps com tronco mais vertical (ou supino pegada fechada).",
                "alts": [
                  "Supino reto pegada fechada",
                  "Mergulho assistido na máquina (Graviton)",
                  "Tríceps pulley com barra"
                ],
                "how": "Tronco ereto e cotovelos próximos ao corpo para concentrar a carga pesada no tríceps."
              }
            ]
          },
          {
            "name": "Superséries A, B & C (Bíceps + Tríceps 3D)",
            "total": "12 séries (2× cada porção)",
            "exercises": [
              {
                "name": "Rosca Scott",
                "scheme": "2×10–12",
                "target": "Supersérie A (Cabeça curta do bíceps) + Francês unilateral na polia.",
                "alts": [
                  "Rosca concentrada",
                  "Rosca Scott na máquina",
                  "Rosca direta com barra W"
                ],
                "how": "Faça unilateral ou com barra W no banco Scott sem descansar ao ir para o Tríceps francês."
              },
              {
                "name": "Tríceps francês na polia com corda",
                "scheme": "2×10–12",
                "target": "Supersérie A (Cabeça longa do tríceps) após a Rosca Scott.",
                "alts": [
                  "Tríceps francês com halteres",
                  "Tríceps testa",
                  "Tríceps francês unilateral com halter"
                ],
                "how": "Execute logo após a Rosca Scott. Alongue bem atrás da cabeça e descanse 60–75s ao fechar o par."
              },
              {
                "name": "Rosca inclinada",
                "scheme": "2×10–12",
                "target": "Supersérie B (Cabeça longa do bíceps) + Tríceps pegada invertida.",
                "alts": [
                  "Rosca alternada inclinada",
                  "Rosca unilateral na polia (Hércules / Baixa)",
                  "Rosca direta"
                ],
                "how": "Braços atrás do tronco no banco inclinado; faça seguida do tríceps unilateral invertido."
              },
              {
                "name": "Tríceps unilateral na polia",
                "scheme": "2×10–12",
                "target": "Supersérie B (Cabeça medial) com pegada invertida.",
                "alts": [
                  "Tríceps pulley pegada invertida",
                  "Tríceps pulley com barra",
                  "Tríceps coice"
                ],
                "how": "Pegada invertida unilateral sem intervalo após a Rosca inclinada. Descanse 60–75s após fechar o par."
              },
              {
                "name": "Rosca martelo",
                "scheme": "2×12",
                "target": "Supersérie C (Braquial e antebraço) + Tríceps corda.",
                "alts": [
                  "Rosca martelo na polia",
                  "Rosca inversa com barra W",
                  "Rosca martelo cross-body"
                ],
                "how": "Execute 12 reps limpas com pegada neutra e passe direto para o Tríceps corda."
              },
              {
                "name": "Tríceps pulley com corda",
                "scheme": "2×12",
                "target": "Supersérie C (Cabeça lateral do tríceps) com drop-set na última.",
                "advanced": "🔥 Drop-set na última",
                "alts": [
                  "Tríceps pulley com barra",
                  "Tríceps na máquina articulada",
                  "Tríceps testa"
                ],
                "how": "Feche a supersérie abrindo bem a corda embaixo. Na última série, reduza a carga em 25–30% e vá até o pump total."
              }
            ]
          }
        ]
      }
    }
  }
};

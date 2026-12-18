import type { ExerciseKnowledgeItem } from '../types/workout';

export const EXERCISE_KNOWLEDGE: Record<string, ExerciseKnowledgeItem> = {
  "Supino inclinado com halteres": {
    "target": "Feixe clavicular do peitoral (peitoral superior) e deltoide anterior — constrói o 'tórax cheio' e preenchimento visual próximo ao pescoço.",
    "how": "Ajuste o banco em 30° a 40° (inclinação maior rouba trabalho para os ombros). Escápulas retraídas e travadas no banco. Desça os halteres em 2 a 3 segundos com os cotovelos a 45°–60° do tronco (nunca abertos a 90°). Empurre convergindo levemente no topo sem bater os halteres e sem perder a tensão nos cotovelos.",
    "alts": [
      "Supino inclinado articulado (Máquina)",
      "Supino inclinado no Smith",
      "Crossover na polia baixa inclinado"
    ]
  },
  "Supino inclinado 30° com halteres": {
    "target": "Feixe clavicular do peitoral superior com foco na porção medial e alongamento profundo.",
    "how": "Banco exatamente a 30° para isolar a parte alta do peito. Mantenha os pés firmes no chão e glúteo apoiado. Desça sentindo o alongamento do peitoral superior, faça uma pausa de 1 segundo embaixo e empurre em trajetória ligeiramente arqueada sem encostar os halteres.",
    "alts": [
      "Supino inclinado articulado (Máquina)",
      "Supino inclinado no Smith",
      "Crucifixo inclinado com halteres"
    ]
  },
  "Supino inclinado na máquina": {
    "target": "Peitoral superior com trajetória fixa e máxima estabilidade para levar as séries até a falha com segurança.",
    "how": "Ajuste a altura do assento para que as manoplas fiquem na linha da clavícula/peito superior. Encoste a lombar e retraia as escápulas. Empurre com força controlada e segure 2 a 3 segundos na volta sem deixar as placas baterem no descanso.",
    "alts": [
      "Supino inclinado com halteres",
      "Supino inclinado no Smith",
      "Crossover na polia baixa (de baixo pra cima)"
    ]
  },
  "Supino inclinado no Smith": {
    "target": "Peitoral superior com controle total de trajetória, permitindo foco puro na contração sem oscilação.",
    "how": "Posicione o banco a 30° centralizado sob a barra do Smith. Desça a barra até cerca de 2 dedos acima da clavícula. Mantenha os cotovelos sob os punhos e empurre com os calcanhares das mãos focando na contração da parte alta do peito.",
    "alts": [
      "Supino inclinado com halteres",
      "Supino inclinado articulado (Máquina)",
      "Crossover na polia baixa inclinado"
    ]
  },
  "Supino reto com barra": {
    "target": "Peitoral geral (feixe esternocostal), deltoide anterior e tríceps — construtor de base de força e massa muscular.",
    "how": "Pegada um pouco além da largura dos ombros. Apoie pés, glúteos e escápulas com leve arco lombar natural. Desça a barra controlada até encostar suavemente na linha inferior dos mamilos, com cotovelos em ~70°. Empurre em linha reta/leve arco sem tirar as escápulas do banco.",
    "alts": [
      "Supino reto com halteres",
      "Supino reto articulado (Máquina)",
      "Supino reto no Smith"
    ]
  },
  "Supino reto com halteres": {
    "target": "Peitoral geral com maior amplitude de movimento e trabalho equilibrado entre os dois lados.",
    "how": "Deite com os halteres alinhados ao peito. Desça abrindo os braços com cotovelos em 45°-60° até os halteres ficarem na altura do tórax. Suba empurrando com foco em aproximar os bíceps um do outro, gerando pico de contração no topo.",
    "alts": [
      "Supino reto com barra",
      "Supino reto articulado (Máquina)",
      "Supino reto no Smith"
    ]
  },
  "Supino reto no Smith": {
    "target": "Peitoral maior com estabilização guiada para isolar a contração sem risco de desequilíbrio.",
    "how": "Deite no centro da barra, alinhando-a à linha dos mamilos. Destrave a barra com punhos firmes. Desça em 3 segundos até 2cm do peito e suba explosivo sem hiperextender os cotovelos no final.",
    "alts": [
      "Supino reto articulado (Máquina)",
      "Supino reto com halteres",
      "Supino reto com barra"
    ]
  },
  "Crossover na polia baixa (de baixo pra cima)": {
    "target": "Feixe clavicular (peito superior) e linha medial do peitoral com tensão constante em todo o arco.",
    "how": "Posicione as polias no ponto mais baixo com pegadores em estribo. Dê um passo à frente, peito erguido. Com cotovelos levemente flexionados, puxe os cabos de baixo para cima convergindo as mãos na altura dos olhos/queixo. Segure 1s apertando o peito no topo.",
    "alts": [
      "Crucifixo inclinado com halteres",
      "Supino inclinado articulado (Máquina)",
      "Crucifixo inclinado na polia média"
    ]
  },
  "Crossover na polia baixa": {
    "target": "Peitoral superior e medial em arco ascendente.",
    "how": "Polias na base inferior. Puxe em arco de baixo para cima cruzando suavemente as mãos na linha do peito alto. Mantenha os ombros abaixados e trave a flexão de cotovelo constante durante todo o percurso.",
    "alts": [
      "Crucifixo inclinado com halteres",
      "Crucifixo inclinado na polia",
      "Supino inclinado articulado (Máquina)"
    ]
  },
  "Crossover na polia alta": {
    "target": "Feixe costal (peitoral inferior) e contorno medial externo do tórax.",
    "how": "Polias no ponto mais alto. Incline levemente o tronco à frente mantendo a coluna ereta. Puxe os cabos para baixo e para frente em direção ao umbigo/quadril, cruzando ligeiramente as mãos. Aperte o peitoral inferior por 1 segundo no ponto de pico.",
    "alts": [
      "Pec Deck (Peck Deck)",
      "Mergulho nas paralelas ou máquina",
      "Crucifixo declinado com halteres"
    ]
  },
  "Crucifixo / Pec Deck": {
    "target": "Isolamento do peitoral maior sem fadiga de tríceps, alongamento e contração concentrada.",
    "how": "Ajuste o assento para que as manoplas fiquem na altura do meio do peito. Mantenha peito estufado e escápulas apoiadas no encosto. Feche os braços em arco apertando o peito no centro e retorne alongando sem deixar os pesos encostarem.",
    "alts": [
      "Crucifixo com halteres no banco reto",
      "Crossover na polia média",
      "Crucifixo na máquina articulada"
    ]
  },
  "Crucifixo com halteres": {
    "target": "Alongamento profundo das fibras esternocostais do peitoral e expansão torácica.",
    "how": "Deitado no banco reto, halteres acima do peito. Mantenha uma leve flexão constante nos cotovelos (como se estivesse abraçando uma árvore). Abra os braços até sentir o alongamento do peito e suba no mesmo arco sem dobrar os braços.",
    "alts": [
      "Pec Deck (Crucifixo máquina)",
      "Crossover na polia média",
      "Crucifixo inclinado com halteres"
    ]
  },
  "Crucifixo inclinado com halteres": {
    "target": "Alongamento e isolamento do peitoral superior com halteres.",
    "how": "Banco a 30°-45°. Com cotovelos semi-flexionados fixos, abra os braços para os lados sentindo a tração nas fibras superiores do peitoral. Retorne fechando o arco em direção ao topo da cabeça/olhos sem bater os halteres.",
    "alts": [
      "Crossover na polia baixa (de baixo pra cima)",
      "Pec Deck com assento rebaixado",
      "Crucifixo inclinado na polia"
    ]
  },
  "Pec Deck": {
    "target": "Peitoral geral com pico de contração guiado e estabilidade perfeita.",
    "how": "Regule a altura do banco para as mãos ficarem no centro do tórax. Mantenha as escápulas coladas no banco. Feche as alavancas controlando o movimento com a força do peito, congele 1 segundo no pico e controle a descida em 3 segundos.",
    "alts": [
      "Crossover na polia média",
      "Crucifixo com halteres",
      "Crucifixo na máquina articulada"
    ]
  },
  "Mergulho nas paralelas ou Supino declinado": {
    "target": "Corte inferior do peito e deltoide anterior — cria a separação e relevo do tórax.",
    "how": "Nas paralelas, incline o tronco 30° à frente com cotovelos levemente abertos para direcionar ao peitoral. Desça até os cotovelos formarem ~90° e suba empurrando com o peito. Se fizer no supino declinado, desça a barra até a linha inferior do peito.",
    "alts": [
      "Supino declinado articulado (Máquina)",
      "Mergulho assistido na máquina (Graviton)",
      "Crossover na polia alta"
    ]
  },
  "Supino declinado ou mergulho assistido": {
    "target": "Porção inferior do peitoral para demarcação da linha do tórax.",
    "how": "No Graviton ou declinado, mantenha os ombros deprimidos (longe das orelhas). Desça controlando o peso sem esticar demais a cápsula do ombro e suba empurrando com foco nas fibras inferiores do peito.",
    "alts": [
      "Crossover na polia alta",
      "Supino declinado com halteres",
      "Mergulho livre nas paralelas"
    ]
  },
  "Puxada alta aberta": {
    "target": "Grande dorsal e redondo maior (largura de costas) — pilar fundamental do formato V-Taper.",
    "how": "Pegada pronada cerca de 1,5x a largura dos ombros. Trave as coxas no apoio. Inicie o movimento deprimindo as escápulas e puxe a barra em direção ao queixo/peito superior, levando os cotovelos para baixo e para os bolsos de trás. Suba alongando totalmente os dorsais.",
    "alts": [
      "Puxada na máquina articulada aberta",
      "Puxada alta com triângulo",
      "Barra fixa pronada (ou Graviton)"
    ]
  },
  "Puxada alta com triângulo": {
    "target": "Grande dorsal com pegada neutra e maior amplitude de alongamento.",
    "how": "Instale o triângulo na puxada alta. Segure na pegada neutra. Puxe levando o triângulo ao peito e jogando os cotovelos colados ao tronco. Mantenha o peito aberto e não balance a lombar para puxar.",
    "alts": [
      "Puxada alta neutra na máquina",
      "Puxada alta aberta",
      "Remada baixa com triângulo"
    ]
  },
  "Puxada alta neutra": {
    "target": "Grande dorsal com ênfase nas fibras mediais e dorsais baixas.",
    "how": "Com pegador duplo ou barra romana, puxe guiando os cotovelos direto para baixo ao lado das costelas. Aperte as costas no final e retorne em 3 segundos sentindo o alongamento do dorsal sob carga.",
    "alts": [
      "Puxada articulada neutra (Máquina)",
      "Puxada alta aberta",
      "Pulldown na polia"
    ]
  },
  "Puxada supinada (pegada inversa)": {
    "target": "Dorsal inferior com forte auxílio do bíceps e grande amplitude de flexão.",
    "how": "Pegada na largura dos ombros com as palmas voltadas para você. Puxe a barra até a altura do peito mantendo os cotovelos fechados apontando para a frente. Sinta a contração na base da asa das costas.",
    "alts": [
      "Puxada supinada na máquina articulada",
      "Barra fixa supinada (Chin-up)",
      "Puxada alta com triângulo"
    ]
  },
  "Pulldown unilateral na polia": {
    "target": "Isolamento unilateral da grande dorsal — ativação pura sem fadiga de antebraço/bíceps.",
    "how": "Em pé ou de joelhos diante da polia alta com pegador individual. Puxe o cabo trazendo o cotovelo rente à cintura em trajetória de arco. No final da descida, faça uma leve inclinação lateral do tronco para encurtar o dorsal ao máximo.",
    "alts": [
      "Pulldown unilateral na máquina articulada",
      "Pullover na polia alta com corda",
      "Remada serrote com halter"
    ]
  },
  "Pullover na polia": {
    "target": "Grande dorsal e serrátil anterior — isola a extensão do ombro em tensão contínua.",
    "how": "Em pé com afastamento da polia alta, barra reta ou corda. Tronco inclinado a 45°, braços semi-estendidos. Puxe a barra num arco amplo até encostar nas coxas sem dobrar os cotovelos. Segure 1s contraindo as asas das costas.",
    "alts": [
      "Pullover com halter no banco reto",
      "Pulldown unilateral na polia",
      "Puxada articulada na máquina"
    ]
  },
  "Remada curvada": {
    "target": "Espessura de costas: trapézio médio/inferior, romboides e dorsal geral.",
    "how": "Pés na largura dos ombros, incline o tronco em ~45° com peito aberto e coluna neutra. Puxe a barra em direção ao umbigo rente às coxas, puxando com os cotovelos e fechando as escápulas. Controle a descida sem arredondar a lombar.",
    "alts": [
      "Remada articulada na máquina (peito apoiado)",
      "Remada cavalinho",
      "Remada curvada com halteres"
    ]
  },
  "Remada curvada com barra": {
    "target": "Densidade e espessura dorsal completa com recrutamento de estabilizadores paravertebrais.",
    "how": "Mesma postura rigorosa da remada curvada: coluna travada, joelhos semi-flexionados. Puxe a barra raspando pela coxa em direção ao abdômen, esmagando as costas no topo e descendo com controle excêntrico de 2 a 3 segundos.",
    "alts": [
      "Remada cavalinho",
      "Remada na máquina articulada",
      "Remada com halteres apoiado no banco"
    ]
  },
  "Remada cavalinho": {
    "target": "Espessura dorsal e romboides com maior estabilidade do que a remada livre.",
    "how": "Posicione-se sobre a barra T ou no aparelho de remada cavalinho. Com peito aberto e lombar firme, puxe o pegador até tocar a parte inferior do abdômen. Puxe liderando pelos cotovelos e segure o pico de contração por 1 segundo.",
    "alts": [
      "Remada curvada com barra",
      "Remada na máquina articulada (peito apoiado)",
      "Remada baixa com triângulo"
    ]
  },
  "Remada baixa com triângulo": {
    "target": "Dorsais mediais, trapézio e romboides com trajetória horizontal protegida.",
    "how": "Sentado com os joelhos levemente destravados, coluna ereta e peito aberto. Puxe o triângulo até o umbigo, puxando os cotovelos para trás e aproximando as escápulas. Evite usar impulso do tronco balançando para frente e para trás.",
    "alts": [
      "Remada articulada unilateral na máquina",
      "Remada curvada com halteres",
      "Remada baixa com barra pegada aberta"
    ]
  },
  "Remada unilateral com halter (serrote)": {
    "target": "Grande dorsal e romboides unilateralmente com grande amplitude e sem sobrecarga lombar.",
    "how": "Apoie um joelho e uma mão no banco reto. Segure o halter com o braço estendido. Puxe o peso em direção ao quadril (não para o peito) levando o cotovelo para trás e para cima. Desça alongando completamente a dorsal.",
    "alts": [
      "Remada unilateral na máquina articulada",
      "Remada unilateral na polia baixa",
      "Remada baixa com triângulo"
    ]
  },
  "Desenvolvimento militar": {
    "target": "Deltoide anterior e lateral com construção de força vertical.",
    "how": "Em pé ou sentado, barra na altura das clavículas. Segure com pegada pouco além dos ombros e cotovelos sob os punhos. Empurre a barra acima da cabeça travando o abdômen e glúteos para não hiperestender a lombar. Desça controlado até o queixo/clavícula.",
    "alts": [
      "Desenvolvimento com halteres no banco 75°",
      "Desenvolvimento na máquina articulada",
      "Desenvolvimento no Smith"
    ]
  },
  "Desenvolvimento militar com barra": {
    "target": "Deltoides completos e força de empurrar vertical.",
    "how": "Postura sólida, core contraído. Empurre a barra verticalmente até estender os braços alinhados com as orelhas. Retorne em 3 segundos controlados sem despencar o peso sobre as clavículas.",
    "alts": [
      "Desenvolvimento na máquina articulada",
      "Desenvolvimento com halteres",
      "Desenvolvimento Arnold"
    ]
  },
  "Desenvolvimento com halteres": {
    "target": "Deltoide anterior e lateral com arco natural e trabalho equilibrado entre os dois lados.",
    "how": "Sentado em banco com encosto a ~75°-80° (quase reto). Halteres na altura das orelhas com cotovelos a ~60° do tronco (não abertos a 90°). Empurre para cima até quase estender os braços, sem bater os halteres no topo. Desça até a linha do queixo.",
    "alts": [
      "Desenvolvimento na máquina articulada",
      "Desenvolvimento no Smith",
      "Desenvolvimento Arnold"
    ]
  },
  "Desenvolvimento na máquina": {
    "target": "Deltoides com apoio dorsal estável para treinar próximo da falha com total segurança.",
    "how": "Ajuste o banco para que as manoplas comecem na altura dos ombros. Apoie totalmente a coluna e cabeça. Empurre para cima com controle e segure a volta em 2 a 3 segundos sem deixar o bloco de peso tocar.",
    "alts": [
      "Desenvolvimento com halteres",
      "Desenvolvimento no Smith",
      "Desenvolvimento militar com barra"
    ]
  },
  "Desenvolvimento Arnold": {
    "target": "Todas as porções do deltoide com rotação dinâmica durante a subida.",
    "how": "Inicie com os halteres na frente do queixo, palmas voltadas para você. Ao empurrar para cima, gire os punhos para fora de forma que as palmas fiquem para a frente no topo. Desfaça a rotação na descida controlada.",
    "alts": [
      "Desenvolvimento com halteres",
      "Desenvolvimento na máquina",
      "Elevação lateral combinada com desenvolvimento"
    ]
  },
  "Elevação lateral com halteres": {
    "target": "Deltoide lateral (Essencial para o V-Taper) — alarga os ombros e reduz visualmente a cintura.",
    "how": "Em pé ou sentado com leve inclinação do tronco à frente (10°). Halteres ao lado das coxas, cotovelos levemente destravados. Eleve os braços liderando pelo cotovelo (como se estivesse despejando uma jarra) até a altura dos ombros. Desça em 3s sem balançar o corpo.",
    "alts": [
      "Elevação lateral na máquina articulada",
      "Elevação lateral na polia baixa (cabo)",
      "Elevação lateral inclinada no banco"
    ]
  },
  "Elevação lateral": {
    "target": "Deltoide lateral para conferir o aspecto de ombros largos e tridimensionais.",
    "how": "Mantenha os cotovelos semi-flexionados fixos. Suba os braços no plano escapular (ligeiramente à frente da linha do corpo) até a horizontal. Congele meio segundo no topo e controle a fase excêntrica.",
    "alts": [
      "Elevação lateral na máquina",
      "Elevação lateral na polia",
      "Elevação lateral inclinada no banco"
    ]
  },
  "Elevação lateral na polia": {
    "target": "Deltoide lateral com tensão constante desde o início do movimento até o topo.",
    "how": "Polia no ponto mais baixo ao lado ou atrás do corpo. Puxe o cabo suavemente cruzando o corpo até a linha do ombro. A polia garante tensão mecânica contínua mesmo na parte de baixo do movimento, onde o halter perde força.",
    "alts": [
      "Elevação lateral com halteres",
      "Elevação lateral na máquina",
      "Elevação lateral inclinada no banco"
    ]
  },
  "Elevação lateral na polia (por trás)": {
    "target": "Deltoide lateral com trajeto por trás das costas para manter tensão pura no feixe médio.",
    "how": "Fique de costas para a polia baixa, segurando o estribo com a mão oposta. Eleve o braço lateralmente em arco suave até a altura do ombro, focando na contração pura sem balanço do quadril. Retorne em 3 segundos.",
    "alts": [
      "Elevação lateral na polia pela frente",
      "Elevação lateral na máquina",
      "Elevação lateral com halteres"
    ]
  },
  "Elevação lateral na máquina": {
    "target": "Deltoide lateral isolado com alavanca direta sobre os cotovelos sem sobrecarga nos punhos.",
    "how": "Ajuste a altura do banco para que o eixo da máquina coincida com as articulações dos ombros. Apoie os antebraços nas almofadas e empurre para cima usando apenas os deltoides laterais. Segure 1 segundo no topo.",
    "alts": [
      "Elevação lateral com halteres",
      "Elevação lateral na polia",
      "Elevação lateral inclinada no banco"
    ]
  },
  "Elevação lateral inclinada no banco": {
    "target": "Deltoide lateral sem qualquer possibilidade de impulso ou roubo corporal.",
    "how": "Deite de lado em um banco inclinado a 45°-60°. Com o braço livre segurando o halter, eleve-o lateralmente até a altura do ombro. O apoio do banco isola o deltoide lateral completamente de compensações.",
    "alts": [
      "Elevação lateral na polia",
      "Elevação lateral na máquina",
      "Elevação lateral com halteres em pé"
    ]
  },
  "Elevação frontal com halteres": {
    "target": "Deltoide anterior e porção superior do peitoral.",
    "how": "Halteres na frente das coxas. Eleve um braço de cada vez (ou ambos) até a altura dos olhos com cotovelos levemente destravados. Desça devagar sem deixar o corpo balançar para trás.",
    "alts": [
      "Elevação frontal na polia com barra/corda",
      "Elevação frontal com anilha",
      "Desenvolvimento com halteres"
    ]
  },
  "Crucifixo inverso": {
    "target": "Deltoide posterior e romboides — cria o relevo 3D do ombro e previne rotação interna postural.",
    "how": "Tronco inclinado a ~45° ou deitado de bruços no banco inclinado. Com cotovelos semi-flexionados, abra os braços para os lados focando em contrair a parte de trás do ombro, e não apenas espremer as escápulas. Desça com controle.",
    "alts": [
      "Crucifixo inverso na máquina (Peck Deck inverso)",
      "Face pull na polia com corda",
      "Crucifixo inverso na polia cruzada"
    ]
  },
  "Crucifixo inverso na máquina": {
    "target": "Deltoide posterior com trajetória estável e máxima conexão mente-músculo.",
    "how": "Sente de frente para o Peck Deck com o peito apoiado no encosto. Segure as manoplas na altura dos ombros. Abra os braços levando os cotovelos para trás até a linha do tronco, segure 1s e controle a volta.",
    "alts": [
      "Crucifixo inverso com halteres no banco inclinado",
      "Face pull na polia com corda",
      "Crucifixo inverso na polia"
    ]
  },
  "Crucifixo inverso no banco inclinado": {
    "target": "Deltoide posterior isolado com suporte total para o peito.",
    "how": "Deite de bruços no banco a 30°-45°. Halteres pendendo. Abra os braços na linha dos ombros focando na parte traseira do deltoide. Retorne em 3 segundos sem dar tranco no início.",
    "alts": [
      "Crucifixo inverso na máquina",
      "Face pull na polia com corda",
      "Crucifixo inverso com halteres em pé"
    ]
  },
  "Face pull na polia com corda": {
    "target": "Deltoide posterior, manguito rotador (rotação externa) e trapézio inferior — postura impecável.",
    "how": "Polia na altura dos olhos com corda dupla. Puxe em direção ao rosto, abrindo as pontas da corda para os lados das têmporas e girando os punhos para fora. Termine na posição de 'duplo bíceps' segurando 1s.",
    "alts": [
      "Crucifixo inverso na máquina",
      "Crucifixo inverso com halteres",
      "Face pull com elástico (Superband)"
    ]
  },
  "Face pull na polia": {
    "target": "Deltoide posterior e saúde articular dos ombros.",
    "how": "Mesma execução: puxe a corda em direção ao nariz/olhos abrindo os cotovelos altos e girando as mãos para trás, ativando deltoide posterior e rotadores externos.",
    "alts": [
      "Crucifixo inverso na máquina",
      "Crucifixo inverso com halteres",
      "Remada alta aberta na polia"
    ]
  },
  "Encolhimento com halteres": {
    "target": "Trapézio superior — eleva e densifica a linha dos ombros.",
    "how": "Halteres ao lado do corpo com pegada neutra. Eleve os ombros reto para cima em direção às orelhas (NUNCA faça giros com os ombros para não desgastar o manguito). Segure 2 segundos no topo e desça sentindo o peso alongar o trapézio.",
    "alts": [
      "Encolhimento na máquina articulada ou Smith",
      "Encolhimento com barra pela frente",
      "Encolhimento na polia baixa com barra"
    ]
  },
  "Encolhimento com barra": {
    "target": "Trapézio superior com carga progressiva e pegada pronada.",
    "how": "Barra apoiada na frente das coxas. Pés na largura dos ombros. Suba os ombros o máximo possível para cima, congele por 2 segundos no ponto mais alto e desça em 3 segundos sem dobrar os braços.",
    "alts": [
      "Encolhimento com halteres",
      "Encolhimento no Smith",
      "Encolhimento na máquina de panturrilha"
    ]
  },
  "Rosca direta com barra/W": {
    "target": "Bíceps braquial geral (cabeça curta e longa) — construtor de volume e pico do braço.",
    "how": "A barra W alivia a pressão nos punhos. Cotovelos colados ao lado do tronco. Flexione os braços até o peito sem jogar os cotovelos para frente e sem balançar a lombar. Desça controlando o peso até estender quase totalmente.",
    "alts": [
      "Rosca direta na polia baixa com barra",
      "Rosca direta com halteres em pé",
      "Rosca direta na máquina articulada"
    ]
  },
  "Rosca direta W": {
    "target": "Massa e densidade do bíceps com conforto articular para os punhos.",
    "how": "Segure nas curvas internas da barra W. Mantenha os ombros abaixados e trave os cotovelos no mesmo lugar. Suba concentrado e desça em 3 segundos sem usar embalo do quadril.",
    "alts": [
      "Rosca direta na polia baixa",
      "Rosca direta com halteres",
      "Rosca Scott com barra W"
    ]
  },
  "Rosca Scott": {
    "target": "Cabeça curta do bíceps com pico de contração e isolamento estrito sem roubo corporal.",
    "how": "Ajuste o assento para que o peito fique encostado e as axilas fiquem bem acomodadas no topo da almofada Scott. Desça o peso devagar até faltar cerca de 5° para esticar o cotovelo (não hiperextenda sob carga pesada) e suba contraindo o bíceps.",
    "alts": [
      "Rosca Scott na máquina articulada",
      "Rosca concentrada com halter",
      "Rosca Scott unilateral com halter"
    ]
  },
  "Rosca inclinada": {
    "target": "Cabeça longa do bíceps (pico do bíceps) através do alongamento máximo atrás do tronco.",
    "how": "Banco inclinado a 45°-60°. Deite com os braços soltos apontando para trás da linha do corpo. Flexione os cotovelos girando os punhos para cima (supinação) no terço final. O ponto de maior estímulo é o alongamento na base do movimento.",
    "alts": [
      "Rosca alternada inclinada com halteres",
      "Rosca no cabo atrás do corpo (Bayesian curl)",
      "Rosca Scott com halteres"
    ]
  },
  "Rosca alternada inclinada": {
    "target": "Cabeça longa do bíceps unilateralmente com máxima supinação e foco individual.",
    "how": "Deitado no banco inclinado, execute uma repetição completa com um braço e em seguida com o outro. Foque em girar o mindinho para cima no topo para obter máxima contração do bíceps.",
    "alts": [
      "Rosca inclinada simultânea",
      "Rosca unilateral na polia baixa",
      "Rosca concentrada no banco"
    ]
  },
  "Rosca martelo": {
    "target": "Músculo braquial e braquiorradial (antebraço) — 'empurra' o bíceps para cima deixando o braço mais largo e volumoso de frente.",
    "how": "Pegada neutra (palmas viradas uma para a outra o tempo todo). Suba os halteres em direção aos ombros mantendo os cotovelos fixos. Segure 1s no topo e desça em 3 segundos sentindo a lateral do braço e antebraço queimar.",
    "alts": [
      "Rosca martelo na polia com corda",
      "Rosca martelo no banco Scott",
      "Rosca martelo cross-body com halteres"
    ]
  },
  "Rosca martelo cross-body": {
    "target": "Braquial e cabeça longa do bíceps em ângulo cruzado na frente do peito.",
    "how": "Com pegada neutra, puxe o halter em direção ao ombro oposto mantendo o movimento rente ao peito. Essa trajetória foca diretamente no braquial e no relevo lateral do braço.",
    "alts": [
      "Rosca martelo com halteres tradicional",
      "Rosca martelo na polia com corda",
      "Rosca inversa com barra W"
    ]
  },
  "Rosca concentrada": {
    "target": "Isolamento do bíceps e conexão mente-músculo com o pico do músculo.",
    "how": "Sentado, apoie o cotovelo na parte interna da coxa. Deixe o braço estender quase por completo e flexione o peso em direção ao ombro, esmagando o bíceps no topo por 1 segundo.",
    "alts": [
      "Rosca Scott unilateral com halter",
      "Rosca unilateral na polia alta (Hércules)",
      "Rosca direta com halteres sentado"
    ]
  },
  "Rosca 21": {
    "target": "Exaustão metabólica e pump sanguíneo extremo no bíceps.",
    "how": "Faça 7 repetições da parte de baixo até o meio do movimento (90°), 7 repetições do meio até o topo, e finalize com 7 repetições na amplitude completa, tudo sem pausa. Mantenha os cotovelos travados.",
    "alts": [
      "Rosca direta com barra W (drop-set)",
      "Rosca direta na polia com corda (rest-pause)",
      "Rosca Scott na máquina"
    ]
  },
  "Tríceps testa": {
    "target": "Cabeça longa e medial do tríceps — responsável pelo volume de braço visto de lado e de trás.",
    "how": "Deitado no banco reto, segure a barra W ou halteres acima do peito. Incline os braços ligeiramente para trás (em direção à cabeça). Flexione apenas os antebraços descendo a barra até a linha da testa/topo da cabeça e estenda sem mexer a posição do cotovelo.",
    "alts": [
      "Tríceps testa com halteres no banco",
      "Tríceps testa na polia baixa com corda",
      "Tríceps francês com halter"
    ]
  },
  "Tríceps testa com halteres": {
    "target": "Cabeça longa e lateral com trabalho independente e menor estresse nos punhos.",
    "how": "Deitado com halteres em pegada neutra. Desça os halteres nas laterais da cabeça mantendo os cotovelos apontados para o teto. Empurre até quase estender os braços.",
    "alts": [
      "Tríceps testa com barra W",
      "Tríceps testa na polia",
      "Tríceps francês unilateral"
    ]
  },
  "Tríceps francês": {
    "target": "Cabeça longa do tríceps em posição de alongamento profundo acima da cabeça.",
    "how": "Sentado ou em pé, segure um halter com as duas mãos acima da cabeça. Desça o peso por trás da nuca flexionando os cotovelos e mantendo-os o mais fechados possível. Suba estendendo os braços.",
    "alts": [
      "Tríceps acima da cabeça na corda (Polia)",
      "Tríceps francês com halteres unilateral",
      "Tríceps testa com barra W"
    ]
  },
  "Tríceps francês com halteres": {
    "target": "Cabeça longa do tríceps e expansão do braço em posição elevada.",
    "how": "Sentado com apoio lombar, segure o halter pesado com as palmas unidas em concha sob a anilha superior. Desça devagar atrás do pescoço sentindo o alongamento do tríceps e empurre para cima.",
    "alts": [
      "Tríceps corda acima da cabeça na polia",
      "Tríceps francês unilateral com halter",
      "Tríceps testa com halteres"
    ]
  },
  "Tríceps francês unilateral": {
    "target": "Isolamento da cabeça longa corrigindo assimetrias entre os braços.",
    "how": "Um braço de cada vez, desça o halter por trás da cabeça mantendo o cotovelo apontado para o teto. Pode apoiar a mão livre no cotovelo ativo para garantir estabilização.",
    "alts": [
      "Tríceps francês com duas mãos",
      "Tríceps unilateral na polia por cima da cabeça",
      "Tríceps coice na polia"
    ]
  },
  "Tríceps acima da cabeça na corda": {
    "target": "Cabeça longa com tensão constante proporcionada pelo cabo no ponto de maior alongamento.",
    "how": "De costas para a polia baixa ou média, segure a corda atrás da cabeça. Dê um passo à frente com tronco inclinado. Estenda os braços para frente e para cima abrindo as pontas da corda no final.",
    "alts": [
      "Tríceps francês com halter",
      "Tríceps testa na polia",
      "Tríceps na máquina de extensão"
    ]
  },
  "Tríceps pulley com corda": {
    "target": "Cabeça lateral do tríceps (formato de ferradura) com pico de contração no final do movimento.",
    "how": "Polia alta com corda. Cotovelos colados ao tronco. Empurre a corda para baixo e, no final do percurso, abra as pontas da corda para os lados travando o tríceps por 1 segundo. Volte até os antebraços passarem de 90°.",
    "alts": [
      "Tríceps pulley com barra reta/V",
      "Tríceps na máquina articulada",
      "Tríceps mergulho entre bancos"
    ]
  },
  "Tríceps corda": {
    "target": "Cabeça lateral e medial do tríceps com abertura final para contração máxima.",
    "how": "Mantenha o peito estufado e ombros imóveis. Estenda os cotovelos empurrando o peso para baixo e abrindo a corda rente às coxas. Segure 1s na contração máxima.",
    "alts": [
      "Tríceps pulley com barra",
      "Tríceps unilateral na polia",
      "Tríceps testa com halteres"
    ]
  },
  "Tríceps pulley com barra": {
    "target": "Tríceps geral (cabeça lateral e medial) permitindo maior sobrecarga de peso.",
    "how": "Barra reta ou em V na polia alta. Pegada pronada. Cotovelos fixos ao lado das costelas. Empurre a barra para baixo até estender totalmente os cotovelos sem curvar os ombros para a frente.",
    "alts": [
      "Tríceps pulley com corda",
      "Tríceps na máquina articulada",
      "Tríceps testa com barra W"
    ]
  },
  "Tríceps unilateral na polia": {
    "target": "Isolamento de tríceps sem compensação do braço mais forte.",
    "how": "Pegador individual na polia alta. Cotovelo firme ao lado do tronco. Estenda o antebraço até travar a contração do tríceps, sinta o pico de tensão e retorne controlado.",
    "alts": [
      "Tríceps pulley com corda",
      "Tríceps francês unilateral",
      "Tríceps coice com halter"
    ]
  },
  "Leg press 45°": {
    "target": "Quadríceps geral, glúteos e adutores com segurança máxima para a coluna lombar.",
    "how": "Pés na largura dos ombros no meio da plataforma. Desça a plataforma flexionando os joelhos até formar ~90° SEM descolar o quadril e a lombar do encosto. Empurre com os calcanhares sem hiperestender ou travar os joelhos no topo.",
    "alts": [
      "Agachamento livre com barra",
      "Hack machine",
      "Leg press horizontal (Máquina)"
    ]
  },
  "Agachamento livre": {
    "target": "Quadríceps, glúteos e estabilização de core — o exercício composto número 1 para pernas.",
    "how": "Barra apoiada sobre o trapézio (não no pescoço). Pés na largura dos ombros levemente apontados para fora. Desça jogando o quadril para trás e joelhos acompanhando a ponta dos pés até as coxas ficarem paralelas ao chão. Suba com peito erguido.",
    "alts": [
      "Leg press 45°",
      "Hack machine",
      "Agachamento no Smith"
    ]
  },
  "Hack machine": {
    "target": "Quadríceps com foco no vasto lateral e reto femoral com apoio total nas costas.",
    "how": "Apoie as costas e ombros no encosto do Hack. Pés na largura dos ombros ligeiramente adiantados na plataforma. Desça controlado em 3 segundos até 90° e suba empurrando com as coxas sem dar tranco no joelho.",
    "alts": [
      "Leg press 45°",
      "Agachamento livre",
      "Agachamento frontal ou no Smith"
    ]
  },
  "Cadeira extensora": {
    "target": "Isolamento do reto femoral e vastos do quadríceps — definição e queimação pura.",
    "how": "Ajuste o encosto para o joelho ficar exatamente alinhado com o eixo giratório da máquina. Ajuste o rolo sobre o peito do pé. Estenda as pernas segurando 1 a 2 segundos no topo e desça em 3 segundos controlados sem deixar o peso bater.",
    "alts": [
      "Leg press unilateral",
      "Agachamento búlgaro com halteres",
      "Passada (afundo) com halteres"
    ]
  },
  "Passada (afundo)": {
    "target": "Quadríceps, glúteos e equilíbrio funcional unilateral.",
    "how": "Com halteres nas mãos, dê um passo à frente. Desça flexionando ambos os joelhos até o de trás quase tocar o chão (ambos a ~90°). Empurre com o calcanhar da perna da frente para avançar ou retornar.",
    "alts": [
      "Agachamento búlgaro no banco",
      "Leg press unilateral",
      "Cadeira extensora"
    ]
  },
  "Stiff": {
    "target": "Isquiotibiais (posteriores de coxa) e glúteos na posição de alongamento profundo.",
    "how": "Pés na largura do quadril. Joelhos ligeiramente destravados (mas fixos durante o movimento). Projete o quadril para trás como se quisesse tocar a parede atrás de você, descendo a barra rente às pernas até sentir os posteriores esticarem. Suba empurrando com o quadril.",
    "alts": [
      "Stiff com halteres",
      "Levantamento terra romeno no Smith",
      "Mesa flexora"
    ]
  },
  "Stiff com halteres": {
    "target": "Posteriores de coxa e glúteos com maior facilidade de manter os pesos rentes ao centro de massa.",
    "how": "Segure os halteres na frente das coxas. Coluna reta, peito estufado. Empurre o quadril para trás deixando os halteres descerem deslizando pelas pernas até a canela. Suba contraindo o glúteo.",
    "alts": [
      "Stiff com barra",
      "Levantamento terra romeno",
      "Mesa flexora"
    ]
  },
  "Stiff com halteres ou barra": {
    "target": "Posteriores de coxa e glúteo máximo com ênfase na fase excêntrica.",
    "how": "Mantenha a lordose lombar neutra o tempo todo. Desça em 3 segundos sentindo a musculatura posterior esticar sob carga. Pare antes da lombar arredondar e suba com força dos calcanhares e glúteos.",
    "alts": [
      "Levantamento terra romeno com barra",
      "Mesa flexora",
      "Cadeira flexora"
    ]
  },
  "Levantamento terra romeno com barra": {
    "target": "Cadeia posterior completa (isquiotibiais, glúteo máximo e eretores da espinha).",
    "how": "Similar ao stiff, mas com flexão de joelho um pouco mais acentuada permitindo mais sobrecarga. Inicie do topo, desça raspando a barra nas coxas até abaixo dos joelhos e suba estendendo o quadril com força.",
    "alts": [
      "Stiff com barra",
      "Stiff com halteres",
      "Mesa flexora"
    ]
  },
  "Mesa flexora": {
    "target": "Isolamento dos isquiotibiais (bíceps femoral, semitendíneo) em posição deitada.",
    "how": "Deitado de bruços, ajuste o rolo para ficar logo acima dos calcanhares. Segure as manoplas para travar o quadril contra o banco (não empine o glúteo durante a subida). Flexione os joelhos até o calcanhar aproximar do glúteo e desça em 3s.",
    "alts": [
      "Cadeira flexora sentada",
      "Stiff com halteres",
      "Flexora em pé unilateral na máquina"
    ]
  },
  "Cadeira flexora": {
    "target": "Isquiotibiais em posição sentada — onde o músculo já parte de uma posição mais alongada.",
    "how": "Ajuste a almofada de cima bem firme contra as coxas para não levantar o corpo. Flexione os joelhos puxando os calcanhares para baixo e para trás. Segure 1s e controle a subida sentindo o alongamento do posterior.",
    "alts": [
      "Mesa flexora deitada",
      "Stiff com halteres",
      "Flexora unilateral na polia"
    ]
  },
  "Cadeira abdutora": {
    "target": "Glúteo médio e mínimo — estabilização da pelve e desenho lateral do quadril.",
    "how": "Sentado ereto ou levemente inclinado à frente. Afaste as pernas empurrando com a lateral dos joelhos contra as almofadas. Segure 2 segundos na abertura máxima e controle o retorno sem deixar as placas baterem.",
    "alts": [
      "Abdução na polia baixa com caneleira",
      "Elevação pélvica (Hip thrust)",
      "Passada lateral com elástico (Miniband)"
    ]
  },
  "Hip thrust": {
    "target": "Glúteo máximo com pico de tensão máxima no topo da extensão do quadril.",
    "how": "Apoie a parte superior das costas em um banco transversalmente. Barra acolchoada sobre o quadril. Pés na largura dos ombros. Empurre o quadril para cima até o tronco e coxas formarem uma linha horizontal reta, apertando o glúteo por 2 segundos.",
    "alts": [
      "Elevação pélvica na máquina articulada",
      "Glúteo na polia baixa com caneleira",
      "Stiff com barra"
    ]
  },
  "Panturrilha no leg press ou em pé": {
    "target": "Gastrocnêmio (parte alta e visível da panturrilha) — exige grande amplitude e pausa na extensão.",
    "how": "Apoie apenas a ponta dos pés na borda da plataforma. Desça os calcanhares ao máximo sentindo o tendão e o músculo alongarem (segure 1s embaixo para tirar o reflexo elástico). Suba na ponta máxima dos pés e aperte por 2 segundos no topo.",
    "alts": [
      "Panturrilha em pé na máquina",
      "Panturrilha sentado na máquina",
      "Panturrilha unilateral com halter em degrau"
    ]
  },
  "Panturrilha em pé": {
    "target": "Gastrocnêmio com joelhos estendidos para máximo recrutamento de fibras rápidas.",
    "how": "Apoie as almofadas nos ombros. Joelhos quase esticados (ligeiramente destravados). Desça devagar até o calcanhar descer além da plataforma e suba com força máxima na ponta dos pés sem quicar.",
    "alts": [
      "Panturrilha no Leg Press 45°",
      "Panturrilha sentado na máquina",
      "Panturrilha unilateral com halter"
    ]
  },
  "Panturrilha sentado": {
    "target": "Músculo sóleo (músculo profundo da panturrilha que dá espessura e largura à perna).",
    "how": "Sentado com joelhos a 90° e almofada sobre as coxas. Por estar com os joelhos dobrados, o gastrocnêmio fica encurtado e o sóleo assume quase todo o trabalho. Movimento lento: 2s subindo, 2s no pico e 3s descendo.",
    "alts": [
      "Panturrilha no leg press com joelhos flexionados",
      "Panturrilha em pé na máquina",
      "Panturrilha no Smith sentado com anilhas sob os pés"
    ]
  },
  "Elevação de pernas suspensa ou paralela": {
    "target": "Reto abdominal porção inferior (infra) e iliopsoas — essencial para 'puxar' o abdômen inferior para dentro e fechar a linha de cintura.",
    "how": "Suspenso na barra ou apoiado no suporte de paralelas. Inicie o movimento fazendo uma báscula de quadril (enrolando a pelve para cima em direção ao umbigo), e não apenas levantando as pernas. Se estiver pesado, dobre os joelhos a 90°. Segure 1s no topo e desça controlando sem balançar o corpo.",
    "alts": [
      "Abdominal infra no chão / banco declinado",
      "Abdominal na polia alta com corda",
      "Prancha abdominal com contração ativa"
    ]
  },
  "Elevação de pernas": {
    "target": "Abdômen inferior e transverso abdominal.",
    "how": "Deitado no chão ou banco, mãos sob o quadril ou segurando a barra. Eleve as pernas enrolando a pelve e desça em 3 segundos sem deixar a lombar arquear descolando do chão.",
    "alts": [
      "Elevação de pernas suspensa na barra",
      "Abdominal infra no banco declinado",
      "Abdominal na polia com corda"
    ]
  },
  "Abdominal na polia": {
    "target": "Reto abdominal superior e medial sob sobrecarga progressiva com cabo.",
    "how": "Ajoelhado de frente ou de costas para a polia alta, segure a corda atrás da nuca ou ao lado das orelhas. Trave o quadril imóvel e flexione o tronco enrolando as costelas em direção ao quadril (como se fosse se dobrar ao meio). NÃO puxe com os braços nem sente nos calcanhares. Aperte por 1s no fundo e suba controlado.",
    "alts": [
      "Abdominal na máquina articulada de crunch",
      "Abdominal no banco declinado com anilha",
      "Elevação de pernas suspensa ou paralela"
    ]
  }
};

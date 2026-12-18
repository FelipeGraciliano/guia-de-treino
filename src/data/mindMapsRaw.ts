import type { PatternMeta } from '../types/workout';

export type RawMindMapTuple = [
  string, string, string, string, string,
  string, string, string, string, string,
  string, string, string, string, string
];

export const RAW_MIND_MAPS: RawMindMapTuple[] = [
  [
    "supino-inclinado-halteres",
    "Supino inclinado com halteres",
    "seg",
    "Peito",
    "press-incline",
    "Peitoral maior — feixe clavicular (parte alta);Deltoide anterior",
    "Tríceps braquial (cabeça lateral);Serrátil anterior",
    "Manguito rotador;Trapézio médio e romboides (escápulas fixas no banco);Core",
    "Flexão horizontal do ombro + extensão do cotovelo",
    "Sagital (empurrar) com componente transversal",
    "Banco a 30–40° e escápulas retraídas, travadas no encosto|Halteres na linha da clavícula, cotovelos a 45–60° do tronco|Desça em 2–3s sentindo alongar a parte alta do peito, inspirando|Empurre convergindo levemente, soltando o ar, sem bater os halteres no topo",
    "Inclinar o banco a 45°+ e transformar em treino de ombro;Abrir os cotovelos a 90° e sobrecarregar o ombro;Descer rápido e perder o alongamento do peitoral superior",
    "Pense em empurrar os halteres 'para cima e para dentro', como fechar um livro sobre o peito alto.",
    "Banco mais inclinado = mais deltoide anterior; banco a 15–20° = mais peitoral médio junto. Halteres permitem amplitude maior que a barra.",
    "Supino inclinado|Supino inclinado com halteres|Supino inclinado articulado (Máquina)|Supino inclinado na máquina|Supino inclinado no Smith"
  ],
  [
    "supino-inclinado-30",
    "Supino inclinado 30°",
    "qui",
    "Peito",
    "press-incline",
    "Peitoral maior — feixe clavicular (parte alta, com foco no alongamento)",
    "Deltoide anterior;Tríceps braquial",
    "Manguito rotador;Escápulas fixas no banco;Core",
    "Flexão horizontal do ombro + extensão do cotovelo",
    "Sagital / transversal",
    "Banco exatamente a 30° — protege o ombro e mira o peito alto|Desça os halteres até a linha da clavícula em 2–3s, inspirando|Pausa breve embaixo sentindo o feixe clavicular alongar por inteiro|Empurre soltando o ar, convergindo levemente sem perder a tensão",
    "Subir o banco para 45° e virar treino de ombro;Descer na direção do pescoço;Cotovelos abertos a 90°",
    "30° é o ponto doce do peito superior: acima disso o ombro assume, abaixo o peito médio domina.",
    "Com halteres o arco converge melhor no topo; no Smith ou articulado você pode focar 100% em sobrecarga perto da falha.",
    "Supino inclinado 30° com halteres|Supino inclinado trinta graus"
  ],
  [
    "supino-reto-barra",
    "Supino reto com barra",
    "seg",
    "Peito",
    "press-flat",
    "Peitoral maior — feixe esternocostal (parte média);Deltoide anterior",
    "Tríceps braquial (cabeças lateral e longa)",
    "Manguito rotador;Latíssimo do dorso (controla a descida);Glúteos e pernas (leg drive)",
    "Flexão horizontal do ombro + extensão do cotovelo",
    "Sagital",
    "Pés firmes no chão, escápulas retraídas e leve arco natural|Pegada um pouco além da largura dos ombros, punhos retos|Desça a barra em 2–3s até a linha dos mamilos, inspirando|Empurre soltando o ar, barra subindo levemente para trás, rumo aos ombros",
    "Quicar a barra no peito;Tirar o glúteo do banco para 'ajudar';Cotovelos totalmente abertos a 90°",
    "Aperte a barra como se quisesse quebrá-la ao meio: isso gira os cotovelos para dentro e protege o ombro.",
    "Pegada fechada desloca o trabalho para o tríceps; halteres aumentam a amplitude e a exigência de estabilização; no Smith a trajetória fica fixa.",
    "Supino reto|Supino reto com barra|Supino reto com halteres|Supino reto no Smith|Supino reto articulado (Máquina)"
  ],
  [
    "mergulho-paralelas",
    "Mergulho nas paralelas / Supino declinado",
    "qui",
    "Peito",
    "dip",
    "Peitoral maior — feixe esternal inferior (corte de baixo);Tríceps braquial",
    "Deltoide anterior;Serrátil anterior",
    "Trapézio inferior (ombros longe das orelhas);Core e glúteos (estabilização)",
    "Extensão do ombro + extensão do cotovelo",
    "Sagital",
    "Segure nas barras paralelas com ombros abaixados e peito aberto|Incline o tronco ~20–30° à frente e cruze levemente os pés atrás|Desça controlando em 2–3s até os ombros ficarem na linha dos cotovelos, inspirando|Empurre o chão longe sem travar os cotovelos com tranco no topo, soltando o ar",
    "Ficar com o tronco reto demais (rouba quase tudo para o tríceps);Deixar os ombros subirem rumo às orelhas;Descer além da mobilidade do ombro causando dor na frente",
    "Quanto mais inclinado o tronco à frente e mais abertos os cotovelos (~45°), maior a ênfase no corte inferior do peito.",
    "No Graviton você ajusta o peso para buscar 8–12 reps limpas; no supino declinado com halteres ou máquina, o ombro sofre menos estresse.",
    "Mergulho nas paralelas ou Supino declinado|Supino declinado ou mergulho assistido|Mergulho livre nas paralelas|Mergulho assistido na máquina (Graviton)|Mergulho nas paralelas ou máquina|Supino declinado articulado (Máquina)|Supino declinado com halteres|Crucifixo declinado com halteres"
  ],
  [
    "crossover-polia-baixa",
    "Crossover na polia baixa",
    "seg",
    "Peito",
    "fly-low",
    "Peitoral maior — feixe clavicular (parte alta)",
    "Deltoide anterior;Serrátil anterior",
    "Core (não girar o tronco);Manguito rotador",
    "Flexão horizontal do ombro (de baixo para cima)",
    "Transversal",
    "Polias embaixo, um passo à frente, tronco levemente inclinado|Cotovelos semiflexionados e travados nessa posição|Suba as mãos em arco até a altura do peito/queixo, soltando o ar|Volte devagar sentindo o peito alto alongar, inspirando",
    "Dobrar e estender o cotovelo (vira empurrar, não cruzar);Subir as mãos acima da cabeça;Usar o tronco balançando para puxar o cabo",
    "Imagine abraçar uma árvore bem larga de baixo para cima: o movimento é só do ombro, o cotovelo acompanha fixo.",
    "Polia baixa mira a parte alta do peito; polia média, o miolo; polia alta mira a parte baixa.",
    "Crossover na polia baixa (de baixo pra cima)|Crossover na polia baixa inclinado|Crucifixo na polia baixa"
  ],
  [
    "crossover-polia-alta",
    "Crossover na polia alta",
    "qui",
    "Peito",
    "fly-high",
    "Peitoral maior — feixe esternocostal e abdominal (parte média/baixa)",
    "Deltoide anterior;Serrátil anterior",
    "Core (não girar nem inclinar demais);Manguito rotador",
    "Flexão horizontal do ombro (de cima para baixo)",
    "Transversal",
    "Polias no alto, um passo à frente, tronco levemente inclinado|Cotovelos semiflexionados e travados|Desça as mãos em arco até se cruzarem à frente do quadril, soltando o ar|Volte devagar sentindo o peito alongar, inspirando, sem deixar o cabo puxar os ombros para trás",
    "Dobrar o cotovelo e transformar em empurrar;Inclinar o tronco e usar o peso do corpo;Parar antes de cruzar as mãos e perder a contração",
    "Cruzar uma mão sobre a outra no final espreme o contorno medial e o peitoral inferior como nenhum supino faz.",
    "Na polia média o veto fica horizontal (peito médio); na polia alta o foco cai no recorte inferior.",
    "Crossover polia alta|Crossover na polia alta|Crucifixo na polia alta|Crossover na polia média"
  ],
  [
    "crucifixo-pec-deck",
    "Crucifixo / Pec Deck (Voador)",
    "seg",
    "Peito",
    "pec-deck",
    "Peitoral maior — feixe esternocostal (miolo e contorno externo)",
    "Deltoide anterior",
    "Escápulas retraídas contra o encosto;Core",
    "Adução horizontal do ombro",
    "Transversal",
    "Ajuste o banco para que as mãos/cotovelos fiquem na linha do meio do peito|Encoste a coluna e abaixe os ombros antes de começar|Feche os braços em arco amplo até quase tocar à frente do peito, soltando o ar|Segure 1s apertando o miolo do peito e volte devagar até alongar bem, inspirando",
    "Subir os ombros para o trapézio ajudando na força;Descolar as costas do banco para fechar com carga alta;Dobrar demais os cotovelos transformando em supino",
    "Pense em aproximar os bíceps um do outro à frente do peito, e não só em bater as mãos.",
    "No Pec Deck a tensão é constante do início ao fim; com halteres no banco reto, o pico de peso ocorre no alongamento embaixo e zera no topo.",
    "Crucifixo / Pec Deck|Pec Deck|Pec Deck (Crucifixo máquina)|Pec Deck (Peck Deck)|Pec Deck com assento rebaixado|Crucifixo com halteres|Crucifixo com halteres no banco reto|Crucifixo na máquina articulada"
  ],
  [
    "crucifixo-inclinado",
    "Crucifixo inclinado",
    "seg",
    "Peito",
    "fly-incline",
    "Peitoral maior — feixe clavicular (alongamento amplo da parte alta)",
    "Deltoide anterior;Bíceps (isometria leve no cotovelo)",
    "Manguito rotador;Escápulas fixas no banco a 30°;Core",
    "Adução horizontal do ombro em plano inclinado",
    "Transversal / sagital",
    "Banco a 30°, costas firmes e halteres acima da linha do peito alto|Cotovelos semiflexionados fixos (ângulo ~150°)|Abra os braços em arco largo descendo até sentir o peitoral superior alongar, inspirando|Feche em arco trazendo os braços rumo ao centro sem bater os pesos, soltando o ar",
    "Descer os halteres além da linha dos ombros colocando estresse na cápsula anterior;Dobrar e estender o cotovelo como um supino;Inclinar o banco a 45°+ e jogar para o deltoide",
    "Não é exercício de recorde de peso: controle a abertura de 3 segundos embaixo que o peito superior cresce sem machucar o ombro.",
    "Na polia média no banco inclinado você ganha tensão contínua até o topo da contração, onde o halter normalmente perde peso.",
    "Crucifixo inclinado com halteres|Crucifixo inclinado na polia|Crucifixo inclinado na polia média"
  ],
  [
    "puxada-alta-aberta",
    "Puxada alta aberta",
    "ter",
    "Costas",
    "pulldown",
    "Latíssimo do dorso (dorsais — a largura das costas);Redondo maior",
    "Bíceps braquial;Trapézio inferior e romboides (juntam as escápulas)",
    "Core;Antebraço (pegada)",
    "Adução do ombro + flexão do cotovelo",
    "Frontal",
    "Pegada aberta pronada, peito estufado, tronco quase vertical|Comece baixando as escápulas, como guardar nos bolsos de trás|Puxe a barra até a parte alta do peito, cotovelos apontando para o chão, soltando o ar|Suba controlando até alongar as dorsais, inspirando, sem soltar os ombros de uma vez",
    "Puxar atrás da nuca;Balançar o tronco para trás usando embalo;Parar no meio e nunca alongar a dorsal em cima",
    "Cotovelos são o volante: aponte-os para baixo rumo à cintura e as dorsais fazem o trabalho, não os braços.",
    "Na barra fixa pronada o esforço é máximo de tronco; na máquina articulada aberta você isola a dorsal sem perder força na pegada.",
    "Puxada alta|Puxada alta aberta|Puxada aberta|Pulldown aberto|Puxada na máquina articulada aberta|Barra fixa pronada (ou Graviton)|Puxada articulada na máquina"
  ],
  [
    "puxada-triangulo",
    "Puxada alta com triângulo (Neutra)",
    "ter",
    "Costas",
    "pulldown-close",
    "Latíssimo do dorso (alongamento máximo e espessura lateral);Redondo maior",
    "Braquial e bíceps braquial;Trapézio médio e inferior",
    "Core;Antebraço (pegada neutra)",
    "Extensão e adução do ombro com pegada neutra",
    "Sagital / frontal",
    "Pegue o triângulo com palmas frente a frente e trave os joelhos no apoio|Estenda totalmente os braços no alto sentindo a dorsal abrir em V|Puxe o triângulo rumo ao centro do peito mantendo os cotovelos colados ao tronco, soltando o ar|Controle a subida por 2–3s até alongar de novo em cima, inspirando",
    "Jogar o tronco muito para trás e transformar em remada baixa;Deixar os ombros subirem para as orelhas ao puxar;Encurtar a subida no alto",
    "A pegada neutra fechada coloca o ombro no plano mais confortável possível e permite descer os cotovelos bem perto do quadril.",
    "Na máquina neutra o trajeto fica travado; na polia com triângulo você consegue inclinar ~15° para encaixar melhor a contração no peito.",
    "Puxada alta com triângulo|Puxada alta neutra|Puxada alta neutra na máquina|Puxada articulada neutra (Máquina)"
  ],
  [
    "puxada-supinada",
    "Puxada supinada",
    "sex",
    "Costas",
    "pulldown-sup",
    "Latíssimo do dorso (ênfase na parte baixa, perto da cintura);Bíceps braquial",
    "Redondo maior;Trapézio inferior",
    "Core;Antebraço (pegada supinada)",
    "Extensão do ombro + flexão do cotovelo",
    "Sagital",
    "Pegada supinada na largura dos ombros, palmas voltadas para você|Puxe a barra até a parte alta do peito, cotovelos apontando para frente e para baixo, soltando o ar|Aperte a base da dorsal 1s embaixo|Suba controlando até alongar por completo, inspirando",
    "Inclinar o tronco demais para trás e virar remada;Não alongar em cima;Usar embalo do corpo",
    "Supinada é a puxada que mais deixa sentir a dorsal 'descendo' até a cintura — e dá um bônus direto no bíceps.",
    "Na barra fixa supinada (Chin-up) a exigência do core e bíceps é altíssima; na máquina articulada você consegue focar só no dorsal com controle.",
    "Puxada supinada (pegada inversa)|Puxada supinada na máquina articulada|Puxada pegada inversa|Barra fixa supinada (Chin-up)"
  ],
  [
    "pulldown-unilateral",
    "Pulldown unilateral na polia",
    "ter",
    "Costas",
    "pulldown-uni",
    "Latíssimo do dorso (um lado por vez, com arco completo até a cintura)",
    "Redondo maior;Bíceps braquial",
    "Oblíquos (não girar o tronco);Core",
    "Adução / extensão unilateral do ombro",
    "Frontal / sagital",
    "Joelho no chão ou sentado de lado para a polia alta|Braço estendido acima da cabeça, dorsal totalmente alongada|Puxe o cotovelo rente à cintura em trajetória de arco, soltando o ar|Incline levemente o tronco para o lado no final para espremer a dorsal e volte devagar",
    "Girar o tronco para puxar com o corpo todo;Dobrar o cotovelo cedo e virar rosca;Encurtar a amplitude em cima",
    "Unilateral corrige diferença entre os dois lados da asa: comece sempre pelo lado mais fraco e iguale as repetições.",
    "Na máquina articulada o caminho é guiado; na polia livre o core segura a rotação e a curvatura da dorsal é ainda mais precisa.",
    "Pulldown unilateral na polia|Pulldown unilateral na máquina articulada|Pulldown na polia"
  ],
  [
    "pullover",
    "Pullover na polia / corda",
    "sex",
    "Costas",
    "pullover",
    "Latíssimo do dorso (isolamento puro sem auxílio de bíceps)",
    "Cabeça longa do tríceps;Peitoral maior (feixe esternal no banco);Serrátil anterior",
    "Core e glúteos (tronco inclinado firme)",
    "Extensão do ombro com cotovelos quase estendidos",
    "Sagital",
    "Em pé diante da polia alta, segure a barra reta ou corda com braços quase esticados|Incline o tronco ~30° à frente e trave os cotovelos nesse ângulo|Desça a barra em arco amplo até encostar na frente das coxas, soltando o ar|Volte devagar até os braços ficarem na linha das orelhas alongando a asa, inspirando",
    "Dobrar e estender os cotovelos (vira tríceps pulley);Subir o tronco durante a puxada;Deixar os ombros rolarem para frente no fundo",
    "Como o bíceps quase não dobra o cotovelo aqui, o pullover na polia é o melhor pré-exaustor ou finalizador puro de grande dorsal.",
    "Com corda a amplitude ao lado do quadril é maior; com halter deitado no banco reto o peitoral e o serrátil entram bem mais junto da dorsal.",
    "Pullover na polia|Pullover na polia alta com corda|Pullover com halter no banco reto"
  ],
  [
    "remada-curvada",
    "Remada curvada",
    "ter",
    "Costas",
    "row-bent",
    "Latíssimo do dorso;Trapézio médio e romboides (espessura do meio das costas)",
    "Deltoide posterior;Bíceps braquial",
    "Eretores da espinha e glúteos (seguram a posição inclinada);Core",
    "Extensão do ombro + retração escapular",
    "Sagital",
    "Tronco inclinado a ~45°, coluna neutra, joelhos semiflexionados|Barra pendurada na linha dos joelhos, pegada um pouco além dos ombros|Puxe a barra raspando as coxas rumo ao umbigo, soltando o ar|Desça controlando em 2–3s até alongar as escápulas, inspirando, sem arredondar a lombar",
    "Levantar o tronco a cada repetição (vira encolhimento);Arredondar a lombar com carga pesada;Puxar alto demais no peito sem intenção",
    "Se a lombar fadigar antes das costas, troque pela versão apoiada no banco ou cavalinho para manter a carga alta sem risco.",
    "Pegada supinada puxa mais dorsal baixa e bíceps; pronada aberta foca mais trapézio médio e deltoide posterior.",
    "Remada curvada|Remada curvada com barra|Remada curvada com halteres"
  ],
  [
    "remada-cavalinho",
    "Remada cavalinho",
    "sex",
    "Costas",
    "tbar-row",
    "Latíssimo do dorso;Trapézio médio e romboides (espessura bruta)",
    "Deltoide posterior;Bíceps braquial",
    "Eretores da espinha e glúteos;Core",
    "Extensão do ombro + retração escapular",
    "Sagital",
    "Peito apoiado ou tronco firme em 45°, pegada neutra fechada ou aberta|Inicie alongando bem as escápulas lá embaixo|Puxe a barra rumo ao umbigo jogando os cotovelos para trás, soltando o ar|Aperte o meio das costas por 1s no topo e desça em 2–3s, inspirando",
    "Dar trancos com a lombar para levantar a carga;Encurtar a descida no meio do caminho;Encolher o pescoço em vez de juntar as escápulas",
    "Pense em dar cotoveladas para trás e para cima — as mãos são só ganchos segurando a carga.",
    "Na versão com apoio no peito a lombar sai totalmente do jogo, permitindo chegar à falha muscular real com segurança.",
    "Remada cavalinho|Remada cavalinho apoiada|T-bar row"
  ],
  [
    "remada-baixa-triangulo",
    "Remada baixa com triângulo",
    "sex",
    "Costas",
    "row-cable",
    "Latíssimo do dorso (parte média e baixa);Trapézio médio e romboides",
    "Deltoide posterior;Bíceps braquial (pegada neutra ajuda)",
    "Eretores da espinha (tronco vertical estável);Core",
    "Extensão do ombro + retração escapular",
    "Sagital",
    "Sentado com joelhos semiflexionados, coluna ereta e peito aberto|Deixe o peso puxar as escápulas à frente para alongar sem dobrar a lombar|Puxe o triângulo até o umbigo levando os cotovelos rente às costelas, soltando o ar|Volte devagar até alongar de novo, inspirando, sem gangorrar o tronco",
    "Balançar o tronco para frente e para trás usando embalo;Encolher os ombros rumo às orelhas;Parar longe do abdômen por carga excessiva",
    "Tronco é poste, não gangorra: se ele balança para trás, a carga está pesada demais para as costas.",
    "Com triângulo (pegada neutra) o foco recai mais na dorsal baixa; com barra aberta pronada sobe para romboides, trapézio médio e deltoide posterior.",
    "Remada baixa|Remada baixa com triângulo|Remada baixa triângulo|Remada sentada triângulo|Remada baixa com barra pegada aberta"
  ],
  [
    "remada-maquina",
    "Remada na máquina articulada (Peito apoiado)",
    "sex",
    "Costas",
    "row-machine",
    "Trapézio médio e romboides;Latíssimo do dorso (espessura geral)",
    "Deltoide posterior;Bíceps braquial",
    "Core (peito colado no encosto elimina sobrecarga lombar)",
    "Extensão horizontal / sagital do ombro + retração escapular",
    "Sagital / transversal",
    "Ajuste o banco para o apoio ficar na altura do esterno e deixe o peito colado|Segure as manoplas e deixe os ombros avançarem à frente para alongar|Puxe levando os cotovelos bem atrás do tronco enquanto aperta as escápulas, soltando o ar|Controle a volta em 2–3s mantendo o peito encostado no suporte, inspirando",
    "Descolar o peito do encosto para puxar mais peso;Elevar os ombros rumo às orelhas;Não deixar as escápulas abrirem na volta",
    "Com o peito travado no encosto, é impossível roubar com a lombar — ótimo lugar para aplicar Drop-set ou Rest-pause.",
    "Pegada neutra (baixa) recruta mais dorsal lateral; pegada pronada alta foca diretamente o miolo das costas (romboides/trapézio) e ombro posterior.",
    "Remada na máquina articulada|Remada na máquina articulada (peito apoiado)|Remada articulada na máquina (peito apoiado)|Remada com halteres apoiado no banco"
  ],
  [
    "remada-unilateral",
    "Remada unilateral (Serrote)",
    "ter",
    "Costas",
    "row-uni",
    "Latíssimo do dorso (ênfase unilateral com máxima amplitude)",
    "Romboides;Deltoide posterior;Bíceps braquial",
    "Core e oblíquos (antirotação da coluna);Eretores da espinha",
    "Extensão do ombro unilateral + retração escapular",
    "Sagital",
    "Apoie joelho e mão do mesmo lado no banco, coluna paralela ao chão e reta|Segure o halter deixando o ombro descer um pouco para alongar a dorsal|Puxe o halter descrevendo um arco 'em J' rumo ao quadril (não ao peito), soltando o ar|Desça controlando em 2–3s sem girar os ombros para acompanhar o peso",
    "Puxar reto para cima rumo à axila (joga para ombro e bíceps);Girar o tronco inteiro para ajudar a subir o peso;Arredondar a lombar",
    "Não puxe para cima como um serrote reto — varra o halter para trás rumo ao seu bolso de trás!",
    "Na máquina articulada unilateral o trajeto fica estável para focar só em contrair; na polia baixa a tensão já começa puxando na diagonal.",
    "Remada unilateral com halter (serrote)|Remada serrote com halter|Remada unilateral na máquina articulada|Remada unilateral na polia baixa|Remada articulada unilateral na máquina"
  ],
  [
    "desenvolvimento-militar",
    "Desenvolvimento militar",
    "seg",
    "Ombros",
    "press-overhead",
    "Deltoide anterior e médio;Tríceps braquial",
    "Trapézio superior;Serrátil anterior (rotação da escápula no topo)",
    "Core e glúteos (não arquear a lombar);Manguito rotador",
    "Flexão / abdução do ombro + extensão do cotovelo",
    "Sagital / frontal",
    "Barra na altura da clavícula, pegada um pouco além dos ombros|Contraia glúteos e abdômen antes de empurrar (costelas para baixo)|Empurre a barra em linha reta passando a cabeça 'pela janela' no topo, soltando o ar|Desça controlando até a clavícula, inspirando, sem relaxar o tronco",
    "Arquear a lombar e transformar em supino inclinado em pé;Empurrar a barra para a frente do rosto;Usar impulso das pernas sem perceber (push press)",
    "Se a lombar arqueia no meio da série, o peso passou do ponto dos ombros — reduza e trave o abdômen.",
    "Em pé exige muita estabilidade do core; sentado com encosto permite isolar melhor os deltoides com carga maior.",
    "Desenvolvimento militar|Desenvolvimento militar com barra|Desenvolvimento militar em pé"
  ],
  [
    "desenvolvimento-halteres",
    "Desenvolvimento com halteres",
    "seg",
    "Ombros",
    "press-overhead",
    "Deltoide anterior e médio;Tríceps braquial",
    "Trapézio superior;Serrátil anterior",
    "Manguito rotador (cada braço se estabiliza sozinho);Core",
    "Flexão / abdução do ombro + extensão do cotovelo",
    "Frontal / sagital",
    "Sentado com encosto alto (75–85°), halteres na altura das orelhas|Cotovelos ~30° à frente do corpo (plano da escápula), punhos retos|Empurre para cima até quase unir os halteres, soltando o ar|Desça controlando até a linha do queixo/orelhas, inspirando, sem bater os pesos no topo",
    "Abrir os cotovelos totalmente para trás (sobrecarga articular no ombro);Descer além do ponto de conforto;Arquear a lombar saindo do encosto",
    "Cotovelos levemente à frente do tronco (plano escapular) dão muito mais segurança ao ombro que abertos em cruz.",
    "Banco a 75° ativa uma fração extra de peitoral superior; a 90° isola ainda mais o deltoide. Halteres corrigem diferença de força entre os lados.",
    "Desenvolvimento com halteres|Desenvolvimento com halteres no banco 75°|Desenvolvimento halteres sentado"
  ],
  [
    "desenvolvimento-maquina",
    "Desenvolvimento na máquina / Smith",
    "qui",
    "Ombros",
    "press-overhead-machine",
    "Deltoide anterior e médio",
    "Tríceps braquial;Trapézio superior",
    "Core e lombar apoiada no encosto",
    "Abdução / flexão do ombro + extensão do cotovelo guiados",
    "Frontal",
    "Ajuste o assento para as manoplas começarem na altura das orelhas/ombros|Apoie toda a coluna e cabeça no encosto, pés firmes no chão|Empurre para cima sem travar violentamente os cotovelos no topo, soltando o ar|Desça em 2–3s mantendo tensão constante sem deixar os blocos baterem, inspirando",
    "Levantar o quadril do assento na tentativa de subir carga;Bater as placas entre repetições;Estender os ombros à frente no final",
    "Por ser guiado e não gastar energia equilibrando halteres, é o melhor aparelho para treinar ombros bem próximo da falha.",
    "Na máquina articulada a convergência acompanha a anatomia natural do ombro; no Smith o trilho reto exige ajuste fino da posição do banco.",
    "Desenvolvimento na máquina|Desenvolvimento na máquina articulada|Desenvolvimento no Smith"
  ],
  [
    "desenvolvimento-arnold",
    "Desenvolvimento Arnold",
    "qui",
    "Ombros",
    "arnold-press",
    "Deltoide anterior e médio (recrutamento em rotação)",
    "Tríceps braquial;Feixe clavicular do peitoral (início);Trapézio superior",
    "Manguito rotador (rotação controlada);Core",
    "Rotação externa + abdução / flexão do ombro + extensão do cotovelo",
    "Multiplanar (transversal → frontal)",
    "Sentado, comece com halteres na frente do peito alto e palmas voltadas para você|Ao empurrar para cima, vá girando os cotovelos para fora e as palmas para frente|Finalize no topo acima da cabeça sem travar os cotovelos, soltando o ar|Retorne fazendo o giro inverso controlado até a posição inicial, inspirando",
    "Girar rápido demais dando tranco no ombro;Arquear a lombar ao subir os braços;Usar carga excessiva que impede a rotação limpa",
    "A fase inicial com os cotovelos à frente pré-alonga o deltoide anterior e engaja o feixe médio durante toda a rotação.",
    "Comparado ao desenvolvimento padrão, exige menos carga absoluta, porém aumenta o tempo sob tensão e o trabalho contínuo dos três feixes do deltoide.",
    "Desenvolvimento Arnold"
  ],
  [
    "elevacao-lateral",
    "Elevação lateral",
    "seg",
    "Ombros",
    "lateral",
    "Deltoide médio (lateral) — o músculo que dá largura aos ombros",
    "Trapézio superior (final da subida);Supraespinhal (inicia o movimento)",
    "Core;Antebraço (pegada)",
    "Abdução do ombro",
    "Frontal / escapular",
    "Em pé ou sentado, halteres ao lado do quadril e cotovelos semiflexionados|Suba liderando pelos cotovelos ~20° à frente do corpo (como despejar água)|Pare exatamente na linha dos ombros sem encolher o pescoço, soltando o ar|Desça em 2–3s resistindo até quase encostar nas coxas, inspirando",
    "Subir acima dos ombros jogando carga no trapézio;Balançar o tronco para lançar o peso;Girar polegares muito para baixo (impacto no ombro)",
    "Carga moderada com controle limpo vence qualquer carga pesada balançada: o deltoide lateral é pequeno e responde a tensão mecânica precisa.",
    "Na máquina articulada a carga pesa desde o início; com halteres o pico é no topo; inclinado no banco você muda o ponto mais difícil do arco.",
    "Elevação lateral|Elevação lateral com halteres|Elevação lateral com halteres em pé|Elevação lateral na máquina|Elevação lateral na máquina articulada|Elevação lateral inclinada no banco|Elevação lateral combinada com desenvolvimento"
  ],
  [
    "elevacao-lateral-polia",
    "Elevação lateral na polia",
    "qui",
    "Ombros",
    "cable-lateral",
    "Deltoide médio (lateral — tensão desde o ponto zero)",
    "Trapézio superior (no topo);Supraespinhal",
    "Core (não inclinar o tronco);Antebraço",
    "Abdução do ombro sob vetor oblíquo de cabo",
    "Frontal",
    "Polia baixa na altura do punho, cabo passando por trás ou pela frente|Deixe o braço cruzar levemente o corpo para alongar antes de subir|Eleve liderando pelo cotovelo até a linha do ombro, soltando o ar|Desça em 2–3s resistindo ao cabo sem deixar as placas baterem, inspirando",
    "Inclinar o corpo para longe usando o peso do tronco;Subir acima dos ombros chamando o trapézio;Soltar a volta sem frear",
    "Diferente do halter, o cabo puxa na lateral desde o primeiro centímetro — mantém o deltoide pegando fogo em toda a amplitude.",
    "Cabo passando por trás alonga mais a porção posterior/lateral; pela frente fica mais natural no plano da escápula.",
    "Elevação lateral na polia|Elevação lateral na polia baixa (cabo)|Elevação lateral na polia (por trás)|Elevação lateral na polia pela frente"
  ],
  [
    "elevacao-frontal",
    "Elevação frontal com halteres",
    "seg",
    "Ombros",
    "front-raise",
    "Deltoide anterior (frente do ombro)",
    "Feixe clavicular do peitoral superior;Trapézio superior e serrátil",
    "Core (evitar balanço da lombar)",
    "Flexão do ombro",
    "Sagital",
    "Em pé ou sentado, segure halteres/barra na frente das coxas com cotovelos quase estendidos|Abdômen travado e ombros encaixados para baixo|Eleve os braços à frente até a linha dos olhos/ombros, soltando o ar|Desça em 2–3s controlando o peso até quase tocar a coxa, inspirando",
    "Balançar o quadril para jogar o peso para cima;Subir muito acima da cabeça recrutando trapézio;Usar carga que obriga a dobrar os cotovelos",
    "Como o deltoide anterior já trabalha duro nos supinos, faça com controle rigoroso e sem embalo apenas para lapidar o contorno frontal.",
    "Na polia com corda ou barra a tensão não morre embaixo; com anilha (pegada neutra) é muito amigável às articulações dos punhos.",
    "Elevação frontal com halteres|Elevação frontal na polia com barra/corda|Elevação frontal com anilha"
  ],
  [
    "remada-alta",
    "Remada alta aberta na polia",
    "qui",
    "Ombros",
    "upright-row",
    "Deltoide lateral;Trapézio superior e médio",
    "Deltoide anterior;Bíceps e braquiorradial",
    "Core e glúteos (postura vertical)",
    "Abdução do ombro + flexão do cotovelo + elevação escapular",
    "Frontal",
    "Polia baixa com barra reta ou corda, pegada aberta (largura dos ombros ou maior)|Mantenha o tronco firme e puxe liderando pelos cotovelos para fora e para cima|Pare quando a barra chegar na altura da linha média do peito/esterno, soltando o ar|Desça controlando por 2–3s até quase estender os braços, inspirando",
    "Pegada muito fechada subindo até o queixo (comprime o tendão do supraespinhal);Dar trancos com a lombar;Subir as mãos acima dos cotovelos",
    "Pegada mais aberta (ombros ou mais) + subir apenas até o alto do peito transforma a remada alta num construtor seguro de ombro lateral.",
    "Na polia a resistência é uniforme em todo o trajeto; com corda os punhos giram livremente evitando desconforto articular.",
    "Remada alta aberta na polia"
  ],
  [
    "crucifixo-inverso",
    "Crucifixo inverso",
    "ter",
    "Ombros",
    "rear-delt",
    "Deltoide posterior (parte de trás do ombro — efeito 3D)",
    "Trapézio médio e romboides;Infraespinhal e redondo menor (manguito)",
    "Eretores da espinha (se inclinado);Core",
    "Abdução horizontal do ombro",
    "Transversal",
    "Peito apoiado no banco ou máquina (Peck Deck inverso), cotovelos semiflexionados|Mantenha o peito firme no apoio sem jogar os ombros para cima|Abra os braços em arco até a linha das costas, soltando o ar|Volte devagar sem bater os pesos e sem fechar demais as escápulas, inspirando",
    "Esmagar as escápulas com força e transformar em remada de trapézio;Usar carga pesada com balanço;Subir os cotovelos rumo às orelhas",
    "Pense em empurrar as paredes laterais para longe com as costas das mãos — isso desliga o trapézio e acende o deltoide posterior.",
    "Na máquina a estabilidade é total para ir à falha; na polia cruzada os cabos alinham perfeitamente as fibras posteriores em todo o arco.",
    "Crucifixo inverso|Crucifixo inverso na máquina|Crucifixo inverso na máquina (Peck Deck inverso)|Crucifixo inverso com halteres|Crucifixo inverso na polia|Crucifixo inverso na polia cruzada|Crucifixo inverso no banco inclinado|Crucifixo inverso com halteres no banco inclinado|Crucifixo inverso com halteres em pé"
  ],
  [
    "face-pull",
    "Face pull",
    "sex",
    "Ombros",
    "face-pull",
    "Deltoide posterior;Manguito rotador (rotação externa)",
    "Trapézio médio e romboides;Trapézio inferior",
    "Core e glúteos (não inclinar para trás);Antebraço",
    "Abdução horizontal do ombro + rotação externa",
    "Transversal",
    "Polia na altura do rosto, pegue a corda com polegares apontando para trás|Puxe a corda em direção à testa abrindo os cotovelos na altura dos ombros, soltando o ar|No final, gire os punhos para trás (posição de 'duplo bíceps') e segure 1s|Volte devagar estendendo os braços à frente sem deixar o peso puxar o tronco, inspirando",
    "Puxar para o peito com cotovelos baixos (vira remada);Inclinar o corpo todo para trás usando o peso;Esquecer a rotação externa no final",
    "Face pull é o 'antídoto' do excesso de supino: abre a postura, constrói ombro 3D visto de costas e protege os tendões.",
    "Com elástico (Superband) funciona igual e é excelente aquecimento antes de treinos pesados de peito; polia alta trabalha mais trapézio médio/inferior.",
    "Face pull|Face pull na polia|Face pull na polia com corda|Face pull com elástico (Superband)"
  ],
  [
    "encolhimento-halteres",
    "Encolhimento (Trapézio)",
    "sex",
    "Trapézio",
    "shrug",
    "Trapézio superior (o volume entre pescoço e ombros)",
    "Levantador da escápula",
    "Antebraço (pegada);Core",
    "Elevação escapular",
    "Frontal",
    "Halteres ao lado do corpo ou barra à frente, braços estendidos|Suba os ombros verticalmente rumo às orelhas sem dobrar os cotovelos, soltando o ar|Congele por 1–2s no pico apertando o trapézio|Desça devagar até sentir alongar completamente os ombros para baixo, inspirando",
    "Girar os ombros em círculo (não gera mais estímulo e desgasta o ombro);Dobrar os cotovelos virando remada;Quicar usando impulso dos joelhos",
    "O movimento é puramente vertical para cima e para baixo — segurar 1–2 segundos no topo é o segredo para hipertrofiar trapézio.",
    "No Smith ou na máquina o peso não esbarra nas coxas; na polia baixa você consegue uma leve inclinação alinhando ainda mais as fibras superiores.",
    "Encolhimento com halteres|Encolhimento com barra|Encolhimento no Smith|Encolhimento na polia baixa com barra|Encolhimento com barra pela frente|Encolhimento na máquina articulada ou Smith|Encolhimento na máquina de panturrilha"
  ],
  [
    "triceps-testa",
    "Tríceps testa",
    "seg",
    "Tríceps",
    "skullcrusher",
    "Tríceps braquial — cabeça longa e medial (máximo alongamento deitado)",
    "Tríceps — cabeça lateral;Ancôneo",
    "Peitoral e dorsal (seguram os braços estáveis);Punhos e core",
    "Extensão do cotovelo com ombro a ~90–110°",
    "Sagital",
    "Deitado no banco reto, barra W ou halteres erguidos e braços inclinados ~10° para trás|Trave os cotovelos no alto na largura dos ombros|Flexione só os cotovelos descendo o peso rumo à testa/atrás da cabeça em 2–3s, inspirando|Estenda os cotovelos voltando até o ângulo travado sem jogar os braços para frente, soltando o ar",
    "Abrir os cotovelos muito para fora aliviando o tríceps;Balançar os ombros virando pullover;Estender o peso totalmente à vertical perdendo tensão no topo",
    "Deixar o braço levemente inclinado para trás (não 90° reto) mantém tensão contínua no tríceps até mesmo quando o cotovelo está quase esticado!",
    "Com halteres reduz o estresse nos punhos e cotovelos; na polia baixa com corda a tensão fica uniforme do início ao fim da extensão.",
    "Tríceps testa|Tríceps testa com halteres|Tríceps testa com halteres no banco|Tríceps testa com barra W|Tríceps testa na polia|Tríceps testa na polia baixa com corda"
  ],
  [
    "triceps-frances",
    "Tríceps francês com halteres",
    "qui",
    "Tríceps",
    "triceps-over",
    "Tríceps braquial — cabeça longa (máxima expansão da parte de trás do braço)",
    "Tríceps — cabeças lateral e medial",
    "Deltoide (mantém o braço elevado);Core (lombar neutra)",
    "Extensão do cotovelo com o ombro totalmente flexionado",
    "Sagital",
    "Sentado com encosto ou em pé, segure o halter acima da cabeça com os cotovelos próximos às orelhas|Desça devagar atrás da nuca até sentir alongamento profundo do tríceps, inspirando|Empurre para cima estendendo os cotovelos sem abrir os braços para os lados, soltando o ar|Mantenha as costelas abaixadas sem arquear a lombar",
    "Abrir os cotovelos para os lados na subida;Descer curto sem alongar atrás do pescoço;Arquear excessivamente a lombar para empurrar peso demais",
    "Com o braço acima da cabeça, a cabeça longa (que forma 2/3 do volume do tríceps) é colocada no seu ponto máximo de alongamento.",
    "Com duas mãos permite carga maior; unilateral com halter corrige assimetrias e ajusta naturalmente a linha do cotovelo.",
    "Tríceps francês|Tríceps francês com halter|Tríceps francês com halteres|Tríceps francês unilateral|Tríceps francês unilateral com halter|Tríceps francês com duas mãos|Tríceps francês com halteres unilateral"
  ],
  [
    "triceps-frances-corda",
    "Tríceps francês / acima da cabeça na corda",
    "seg",
    "Tríceps",
    "triceps-over",
    "Tríceps braquial — cabeça longa (tensão contínua elevada)",
    "Tríceps — cabeças lateral e medial",
    "Deltoide;Core (base firme em passo à frente)",
    "Extensão do cotovelo com ombro flexionado sob tensão de cabo",
    "Sagital",
    "De costas para a polia, corda atrás da cabeça, um pé à frente para estabilidade|Cotovelos apontando para frente/cima e travados no lugar|Estenda os cotovelos à frente/cima até travar levemente, soltando o ar|Volte devagar deixando a corda puxar para alongar atrás da cabeça, inspirando",
    "Abrir os cotovelos para os lados;Mover o ombro junto (vira empurrar para a frente);Arquear a lombar para compensar carga pesada",
    "Diferente do halter, a polia mantém tensão constante exatamente no ponto mais alongado e também na contração final.",
    "Altura da polia na linha do quadril deixa o cabo alinhado ao ângulo do braço, tornando o movimento muito fluido.",
    "Tríceps francês com corda|Tríceps corda acima da cabeça na polia|Tríceps francês na polia|Tríceps acima da cabeça na corda|Tríceps acima da cabeça na corda (Polia)"
  ],
  [
    "triceps-corda",
    "Tríceps pulley com corda",
    "seg",
    "Tríceps",
    "pushdown",
    "Tríceps braquial — cabeça lateral (contorno externo do braço)",
    "Tríceps — cabeça medial",
    "Deltoide posterior e latíssimo (cotovelos fixos nas costelas);Core",
    "Extensão do cotovelo com ombro neutro",
    "Sagital",
    "Polia alta, cotovelos colados nas costelas e parados|Empurre a corda para baixo abrindo as pontas para os lados no final, soltando o ar|Trave 1s embaixo sentindo a parte externa do tríceps esmagada|Suba controlando até os antebraços passarem de 90°, inspirando",
    "Cotovelos indo para frente e para trás (vira puxada de ombro);Inclinar o tronco em cima da corda;Não abrir a corda no final perdendo a contração completa",
    "Pense em 'rasgar' a corda para os lados no final do percurso: é esse detalhe que ativa forte a cabeça lateral.",
    "A corda permite amplitude e contração final superior à barra reta, embora aceite um pouco menos de peso absoluto.",
    "Tríceps corda|Tríceps pulley com corda|Tríceps na polia alta|Tríceps polia alta|Tríceps pushdown|Pulley tríceps corda"
  ],
  [
    "triceps-pulley-barra",
    "Tríceps pulley com barra",
    "qui",
    "Tríceps",
    "pushdown-bar",
    "Tríceps braquial — cabeças lateral e medial (sobrecarga pesada)",
    "Tríceps — cabeça longa (auxiliar);Ancôneo",
    "Latíssimo do dorso (estabiliza ombros para baixo);Core",
    "Extensão do cotovelo com pegada pronada firme",
    "Sagital",
    "Polia alta com barra reta ou barra V, pegada pronada firme|Trave os cotovelos colados às costelas com tronco levemente inclinado (~10°)|Empurre a barra até estender totalmente os cotovelos sem curvar os ombros para frente, soltando o ar|Volte controlando em 2–3s até os antebraços passarem de 90°, inspirando",
    "Deixar os cotovelos subirem e irem à frente na volta;Arredondar os ombros em cima da barra para empurrar peso;Bater as placas entre repetições",
    "A barra rígida elimina a fuga dos punhos e permite progredir muito mais carga que a corda, sendo ótima para Rest-pause.",
    "Barra em V alivia tensão nos punhos; na máquina de extensão ou mergulho entre bancos, o estímulo na porção lateral/medial é similar.",
    "Tríceps pulley com barra|Tríceps pulley com barra reta/V|Tríceps na máquina articulada|Tríceps na máquina de extensão|Tríceps mergulho entre bancos"
  ],
  [
    "triceps-unilateral-polia",
    "Tríceps unilateral na polia",
    "qui",
    "Tríceps",
    "pushdown-uni",
    "Tríceps braquial — ênfase lateral e medial (correção de assimetria)",
    "Cabeça longa do tríceps",
    "Core;Ombro e dorsal (braço colado)",
    "Extensão unilateral do cotovelo",
    "Sagital",
    "Pegue o cabo diretamente (ou com estribo único) na polia alta em pegada supinada ou neutra|Mantenha o cotovelo travado ao lado do corpo|Estenda o braço até travar por completo, segurando 1s embaixo, soltando o ar|Suba devagar até o antebraço subir acima da paralela, inspirando",
    "Girar o tronco para ajudar a estender o cotovelo;Deixar o cotovelo descolar da costela;Apressar a volta perdendo o controle",
    "Comece sempre pelo braço mais fraco e nunca passe das repetições que ele conseguiu com o braço forte.",
    "Pegada neutra (estribo vertical) foca na cabeça lateral; pegada supinada (inversa) dá sensação forte na cabeça medial; por cima da cabeça alonga a longa.",
    "Tríceps unilateral na polia|Tríceps unilateral na polia por cima da cabeça"
  ],
  [
    "triceps-coice",
    "Tríceps coice",
    "qui",
    "Tríceps",
    "kickback",
    "Tríceps braquial — cabeça lateral e longa (pico em posição encurtada)",
    "Tríceps — cabeça medial",
    "Deltoide posterior (segura o braço alto atrás);Core",
    "Extensão do cotovelo com ombro estendido",
    "Sagital",
    "Tronco quase paralelo ao chão, braço colado ao lado e cotovelo apontando para trás|Estenda o cotovelo até o braço ficar totalmente alinhado atrás, soltando o ar|Segure 1–2s no topo apertando forte o tríceps|Volte devagar até o antebraço ficar vertical, inspirando, sem balançar o ombro",
    "Balançar o braço inteiro a partir do ombro;Deixar o cotovelo cair baixo;Não segurar a contração máxima no topo",
    "Coice não é exercício para carga bruta: é exercício de pico de contração, feito com peso leve e pausa consciente atrás.",
    "Na polia baixa sem apoio o cabo puxa já no início da extensão; com halter a força máxima ocorre exatamente quando o braço fica reto.",
    "Tríceps coice|Tríceps coice com halter|Tríceps coice na polia|Coice"
  ],
  [
    "rosca-direta",
    "Rosca direta",
    "ter",
    "Bíceps",
    "curl",
    "Bíceps braquial — cabeça curta e longa (construtor de massa geral)",
    "Braquial;Braquiorradial (antebraço)",
    "Deltoide anterior (cotovelo parado);Core (não balançar)",
    "Flexão do cotovelo com supinação",
    "Sagital",
    "Em pé, cotovelos colados ao lado das costelas e pegada supinada|Suba a barra ou halteres sem adiantar os cotovelos, soltando o ar|Aperte o bíceps 1s no topo sem descansar o peso em cima|Desça em 2–3s até quase estender completo, inspirando",
    "Balançar o tronco para lançar a barra;Adiantar os cotovelos no topo (rouba para o ombro);Descer apenas até a metade",
    "Cotovelo é dobradiça fixa, não trilho: se ele desliza para frente na subida, o deltoide está dividindo o trabalho.",
    "Barra W alivia o estresse nos punhos; halteres permitem supinar o dedo mínimo no topo; na polia a resistência continua forte no fundo.",
    "Rosca direta|Rosca direta com barra/W|Rosca direta W|Rosca direta com halteres|Rosca direta com halteres em pé|Rosca direta na polia baixa|Rosca direta na polia baixa com barra|Rosca direta na máquina articulada|Rosca direta com halteres sentado|Rosca direta com barra W (drop-set)|Rosca direta na polia com corda (rest-pause)"
  ],
  [
    "rosca-21",
    "Rosca 21 (Método de Bombeamento)",
    "ter",
    "Bíceps",
    "curl",
    "Bíceps braquial (estresse metabólico total nos 3 ângulos)",
    "Braquial;Braquiorradial e flexores do antebraço",
    "Core e deltoide anterior (postura imóvel durante as 21 reps)",
    "Flexão parcial inferior + parcial superior + completa do cotovelo",
    "Sagital",
    "Escolha uma carga ~30% menor que a sua rosca direta normal|Faça 7 reps só da extensão embaixo até 90° (metade inferior)|Sem descansar, faça 7 reps de 90° até a contração total no topo (metade superior)|Finalize imediatamente com 7 reps completas de baixo até em cima",
    "Usar carga alta e balançar as costas nas últimas 7 completas;Descansar entre as trocas de fase;Encurtar o alongamento embaixo",
    "O segredo da 21 é o acúmulo contínuo de sangue sem pausa — mantenha o cotovelo travado nas costelas mesmo quando o bíceps arder.",
    "Na barra W protege os punhos no alto número de repetições; com halteres garante simetria entre braços se um cansar antes.",
    "Rosca 21"
  ],
  [
    "rosca-scott",
    "Rosca Scott",
    "ter",
    "Bíceps",
    "scott",
    "Bíceps braquial — cabeça curta (parte interna, espessura frontal)",
    "Braquial (forte recrutamento com braço apoiado)",
    "Deltoide anterior (travado pelo banco)",
    "Flexão do cotovelo com ombro flexionado à frente",
    "Sagital",
    "Axilas bem encaixadas no topo da almofada, tríceps totalmente apoiado|Desça devagar em 2–3s até quase estender sem travar em hiperextensão, inspirando|Suba apertando o bíceps, soltando o ar, sem desencostar os cotovelos|Pare um pouco antes da vertical para não descansar a carga no topo",
    "Estender rápido demais até o fundo com carga pesada (risco ao tendão);Levantar o quadril do banco para ajudar;Descolar os cotovelos do apoio",
    "O Scott impede qualquer roubo com os ombros — por isso a carga é menor, mas cada repetição vai 100% para o bíceps.",
    "Enquanto a rosca inclinada alonga a cabeça longa, o Scott sobrecarrega o terço inicial e a cabeça curta, completando o braço.",
    "Rosca Scott|Rosca Scott na máquina|Rosca Scott na máquina articulada|Rosca Scott com barra W|Rosca Scott com halteres|Rosca Scott unilateral com halter"
  ],
  [
    "rosca-inclinada",
    "Rosca inclinada / Bayesian",
    "sex",
    "Bíceps",
    "incline-curl",
    "Bíceps braquial — cabeça longa (máximo alongamento para pico do braço)",
    "Braquial",
    "Deltoide anterior (braço atrás do tronco);Core",
    "Flexão do cotovelo com o ombro estendido atrás do corpo",
    "Sagital",
    "Banco inclinado a 45–60° (ou de frente longe da polia baixa), braços atrás do tronco|Suba mantendo os cotovelos apontando para o chão sem levá-los à frente, soltando o ar|Supine bem os punhos girando o dedinho para fora no topo e aperte 1s|Desça em 2–3s até estender totalmente atrás do tronco, inspirando",
    "Adiantar os cotovelos na subida tirando o alongamento da cabeça longa;Usar embalo para levantar halteres pesados;Não estender todo o braço embaixo",
    "A fase inferior com o braço esticado atrás do banco é o grande segredo da hipertrofia da cabeça longa — não pule essa parte.",
    "No cabo atrás do corpo (Bayesian curl) a tensão no ponto alongado embaixo é ainda maior que no halter por causa do ângulo do cabo.",
    "Rosca inclinada|Rosca inclinada simultânea|Rosca inclinada com halteres|Rosca no cabo atrás do corpo (Bayesian curl)"
  ],
  [
    "rosca-alternada-inclinada",
    "Rosca alternada inclinada",
    "sex",
    "Bíceps",
    "incline-curl",
    "Bíceps braquial — cabeça longa (alongada + rotação máxima unilateral)",
    "Braquial;Supinador do antebraço",
    "Core e ombro posterior (braços ancorados atrás)",
    "Flexão alternada com supinação completa no banco a 45°",
    "Sagital",
    "Deite no banco a 45–60° deixando ambos os braços alongados pendurados atrás|Suba um braço de cada vez girando a palma de neutra para supinada durante o trajeto, soltando o ar|Aperte o pico do bíceps 1s no alto sem mover o cotovelo para frente|Desça em 2–3s de forma controlada antes de iniciar o outro lado, inspirando",
    "Alternar com balanço lateral do tronco;Subir o cotovelo junto com a mão;Fazer o movimento rápido sem controlar a descida",
    "Ao alternar com o braço oposto descansando em alongamento estático, você gera maior pico de força neural em cada repetição.",
    "Comparada à simultânea, a alternada permite supinar mais forte e colocar 100% da atenção em um braço por vez.",
    "Rosca alternada inclinada|Rosca alternada inclinada com halteres"
  ],
  [
    "rosca-concentrada",
    "Rosca concentrada",
    "qui",
    "Bíceps",
    "conc-curl",
    "Bíceps braquial — pico do bíceps (isolamento máximo sem compensação)",
    "Braquial",
    "Tríceps/coxa (apoio físico trava qualquer movimento do ombro)",
    "Flexão unilateral pura do cotovelo",
    "Sagital",
    "Sentado na ponta do banco, pernas abertas e parte de trás do braço travada na face interna da coxa|Deixe o braço estender quase por completo rumo ao chão, inspirando|Suba o halter trazendo o dedinho em direção ao ombro oposto, soltando o ar|Segure 1–2s espremendo o pico no topo e desça em 2–3s",
    "Empurrar a coxa para ajudar a subir o peso;Balançar o tronco para trás;Fazer amplitude curta parando antes do alongamento",
    "Gire ligeiramente o dedo mínimo para cima no final da subida (supinação máxima) para ativar ao máximo as fibras do pico.",
    "A coxa elimina qualquer participação do ombro e lombar, sendo o melhor exercício de lapidação final quando o bíceps já está cansado.",
    "Rosca concentrada|Rosca concentrada com halter|Rosca concentrada no banco"
  ],
  [
    "rosca-martelo",
    "Rosca martelo",
    "sex",
    "Bíceps",
    "hammer",
    "Braquial (empurra o bíceps para cima);Braquiorradial (volume de antebraço)",
    "Bíceps braquial — cabeça longa",
    "Deltoide anterior (cotovelo parado);Core",
    "Flexão do cotovelo com pegada neutra",
    "Sagital",
    "Halteres ao lado do corpo, palmas viradas uma para a outra o tempo todo|Suba mantendo o polegar apontando para cima, sem girar o punho, soltando o ar|Aperte 1s no topo sem adiantar os cotovelos|Desça em 2–3s até quase estender completo, inspirando",
    "Supinar o punho no meio da subida;Balançar o tronco para impulsionar pesos altos;Deixar os cotovelos saírem para trás",
    "O braquial fica debaixo do bíceps: hipertrofiar ele empurra o bíceps para cima e dá aquela largura grossa no braço visto de frente.",
    "No estilo cross-body (cruzando à frente do peito) recruta ainda mais o braquiorradial; na polia com corda mantém tensão contínua embaixo.",
    "Rosca martelo|Rosca martelo com halteres tradicional|Rosca martelo na polia com corda|Rosca martelo cross-body|Rosca martelo cross-body com halteres|Rosca martelo no banco Scott"
  ],
  [
    "rosca-polia-alta",
    "Rosca unilateral na polia (Hércules / Baixa)",
    "ter",
    "Bíceps",
    "hercules-curl",
    "Bíceps braquial — pico em contração elevada e tensão contínua de cabo",
    "Braquial;Braquiorradial",
    "Core e ombros (estabilização horizontal ou vertical)",
    "Flexão unilateral do cotovelo na polia",
    "Frontal / sagital",
    "Na polia alta (Hércules), braço estendido ao lado na altura do ombro; na polia baixa, um passo à frente|Trave o cotovelo na posição alta/lateral (ou ao lado do tronco na baixa)|Puxe o estribo dobrando apenas o cotovelo até a mão aproximar da têmpora/ombro, soltando o ar|Segure 1s no pico de contração e volte devagar até estender o braço, inspirando",
    "Deixar o cotovelo cair durante a puxada (na Hércules);Inclinar o corpo para puxar com o peso;Dobrar o punho para dentro",
    "Na polia alta (pose Hércules) você treina exatamente o ângulo de contração do duplo bíceps, dando detalhe e densidade ao pico.",
    "Na polia baixa o foco cai mais no meio e fundo da amplitude; na polia alta o ombro fica abduzido enfatizando a contração de pico.",
    "Rosca unilateral na polia alta (Hércules)|Rosca unilateral na polia baixa"
  ],
  [
    "rosca-inversa",
    "Rosca inversa com barra W",
    "sex",
    "Bíceps",
    "curl-rev",
    "Braquiorradial (parte de cima do antebraço);Braquial",
    "Extensores do punho;Bíceps braquial (participação reduzida pela pronação)",
    "Core;Cotovelos fixos junto ao corpo",
    "Flexão do cotovelo com antebraço pronado",
    "Sagital",
    "Pegue a barra W com as palmas viradas para baixo (pegada pronada), cotovelos colados ao tronco|Suba mantendo os punhos firmes e retos sem deixá-los dobrar para trás, soltando o ar|Suba até pouco acima de 90° contraindo o antebraço e braquial|Desça controlando em 2–3s sem soltar os cotovelos à frente, inspirando",
    "Usar carga pesada e deixar o punho quebrar/dobrar para baixo;Abrir os cotovelos para os lados;Balançar as costas",
    "Com a palma para baixo o bíceps perde vantagem mecânica, obrigando o antebraço (braquiorradial) e o braquial a fazerem toda a força.",
    "A barra W reduz muito o desconforto nos punhos e cotovelos comparado à barra reta nessa pegada.",
    "Rosca inversa com barra W"
  ],
  [
    "agachamento-livre",
    "Agachamento livre",
    "qua",
    "Pernas",
    "squat",
    "Quadríceps (frente da coxa inteira);Glúteo máximo",
    "Adutores;Eretores da espinha",
    "Core (bracing 360°);Panturrilha e tornozelos",
    "Extensão simultânea de joelhos e quadris",
    "Sagital",
    "Barra apoiada nos trapézios, pés na largura dos ombros com pontas levemente para fora|Respire fundo travando o abdômen ('bracing') antes de começar a descer|Desça dobrando quadril e joelhos juntos até pelo menos 90° (paralelo) sem arredondar a lombar, inspirando|Empurre o chão com o pé inteiro subindo firme sem os joelhos entrarem, soltando o ar",
    "Joelhos caindo para dentro (valgo) na subida;Tirar o calcanhar do chão;Descer arredondando a base da lombar (butt wink excessivo)",
    "Pense em 'sentar entre os calcanhares' mantendo o peito orgulhoso e os joelhos apontando sempre na mesma direção dos dedos dos pés.",
    "No Smith você tira a demanda de equilíbrio e foca nos quadríceps; no agachamento frontal a verticalidade do tronco multiplica o trabalho de quadríceps.",
    "Agachamento livre|Agachamento livre com barra|Agachamento no Smith|Agachamento frontal ou no Smith"
  ],
  [
    "hack-machine",
    "Hack machine",
    "qua",
    "Pernas",
    "hack",
    "Quadríceps (ênfase gigante no vasto lateral e reto femoral)",
    "Glúteo máximo (no fundo da descida);Adutores",
    "Core (lombar pressionada o tempo todo contra o encosto)",
    "Extensão guiada de joelho e quadril em trilho inclinado",
    "Sagital",
    "Apoie totalmente lombar e ombros nas almofadas, pés na largura dos ombros mais para baixo na plataforma|Destrave a trava e desça controlando em 3s até a panturrilha quase encostar no posterior, inspirando|Mantenha o quadril sempre colado no encosto lá no fundo|Empurre com força pela base dos pés subindo sem bater/travar os joelhos no topo, soltando o ar",
    "Descolar a lombar do encosto quando chega embaixo;Tirar os calcanhares da plataforma na descida;Fazer meio movimento com carga excessiva",
    "Como o trilho elimina a necessidade de equilibrar a barra, você pode ir com segurança muito mais fundo e próximo da falha real do quadríceps.",
    "Pés mais baixos na plataforma maximizam a flexão do joelho (quadríceps puro); pés mais altos dividem mais carga com glúteo.",
    "Hack machine"
  ],
  [
    "leg-press-45",
    "Leg press 45°",
    "qua",
    "Pernas",
    "leg-press",
    "Quadríceps (reto femoral, vasto lateral e medial);Glúteo máximo",
    "Isquiotibiais (posterior de coxa);Adutores",
    "Core (lombar colada no encosto);Panturrilha",
    "Extensão do joelho + extensão do quadril",
    "Sagital",
    "Pés na largura dos ombros no centro da plataforma, pontas levemente para fora|Desça controlando em 2–3s até a coxa quase tocar o abdômen sem a lombar descolar, inspirando|Mantenha os joelhos alinhados com os dedos dos pés durante todo o trajeto|Empurre pela sola inteira do pé sem travar os joelhos com tranco no topo, soltando o ar",
    "Descer além da mobilidade fazendo o glúteo/lombar descolar do banco;Joelhos caindo para dentro;Travar os joelhos hiperestendidos para descansar",
    "Amplitude até onde o quadril fica colado no banco vale muito mais para hipertrofia que colocar peso absurdo e mexer só um palmo.",
    "Pés mais altos recrutam mais glúteo e posterior; pés mais baixos enfatizam quadríceps; unilateral corrige desequilíbrio entre pernas.",
    "Leg press|Leg press 45°|Leg press horizontal (Máquina)|Leg press unilateral"
  ],
  [
    "passada-afundo",
    "Passada / Afundo & Búlgaro",
    "qua",
    "Pernas",
    "lunge",
    "Quadríceps da perna da frente;Glúteo máximo (estiramento profundo)",
    "Adutores;Isquiotibiais (estabilizadores da passada)",
    "Glúteo médio (evita o joelho cair para dentro);Core",
    "Extensão unilateral do joelho e do quadril",
    "Sagital",
    "Dê um passo firme (ou apoie o peito do pé traseiro no banco no Búlgaro)|Desça verticalmente levando o joelho de trás rumo ao chão em 2–3s, inspirando|Mantenha o peso concentrado no pé da frente (calcanhar e meio do pé firmes)|Empurre com a perna da frente até quase estender sem perder o equilíbrio, soltando o ar",
    "Passo curto demais jogando o calcanhar da frente fora do chão;Joelho da frente caindo para dentro;Jogar o tronco para trás usando impulso",
    "No Búlgaro, tronco mais ereto foca em quadríceps; inclinar ~20° o tronco à frente joga carga pesada direto no glúteo máximo.",
    "Passada caminhando ativa ritmo e fôlego; Búlgaro no banco gera estabilidade máxima unilateral com o dobro de profundidade no glúteo.",
    "Passada (afundo)|Passada (afundo) com halteres|Agachamento búlgaro com halteres|Agachamento búlgaro no banco"
  ],
  [
    "cadeira-extensora",
    "Cadeira extensora",
    "qua",
    "Pernas",
    "knee-ext",
    "Quadríceps — ênfase no reto femoral e vasto medial (acima do joelho)",
    "— (isolador puro do quadríceps)",
    "Quadril e tronco fixos no banco (mãos firmes nas alças)",
    "Extensão do joelho",
    "Sagital",
    "Alinhe o eixo do joelho exatamente com o eixo de rotação da máquina e o rolo acima do tornozelo|Estenda os joelhos por completo, soltando o ar, e segure 1s contraindo forte a coxa|Desça em 2–3s até o fim do curso alongando a coxa, inspirando|Não deixe as placas baterem nem levante o quadril na saída",
    "Chutar o peso com impulso do quadril;Levantar o bumbum do assento;Encurtar os últimos 15° da subida onde o vasto medial trabalha mais",
    "O segredo da extensora é a pausa isométrica de 1 segundo no topo com os joelhos esticados apertando a coxa como pedra.",
    "A versão unilateral permite corrigir diferença de força entre perna esquerda e direita e manter concentração total.",
    "Cadeira extensora|Extensora|Cadeira extensora unilateral"
  ],
  [
    "stiff",
    "Stiff",
    "qua",
    "Pernas",
    "hinge",
    "Isquiotibiais (posterior de coxa em máximo estiramento);Glúteo máximo",
    "Eretores da espinha (mantêm a coluna neutra)",
    "Latíssimo do dorso (mantém barra colada nas pernas);Core e pegada",
    "Extensão do quadril (dobradiça) com joelhos quase estendidos",
    "Sagital",
    "Pés na largura do quadril, joelhos semiflexionados e travados nesse ângulo|Empurre o quadril para trás como fechar uma porta usando o bumbum|Desça a barra ou halteres colados às pernas até logo abaixo dos joelhos/alongamento máximo, inspirando|Suba empurrando o quadril para frente e contraindo glúteo/posterior, soltando o ar",
    "Dobrar mais os joelhos conforme desce (vira agachamento);Arredondar a lombar para tentar tocar o chão;Afastar a barra das canelas",
    "A coluna não desce dobrada — ela apenas acompanha o quadril que vai para trás; parou de alongar o posterior, é hora de subir.",
    "Com halteres ao lado ou à frente das pernas permite ajustar o centro de gravidade confortavelmente; com barra aguenta maior progressão de carga.",
    "Stiff|Stiff com barra|Stiff com halteres|Stiff com halteres ou barra"
  ],
  [
    "terra-romeno",
    "Levantamento terra romeno (RDL)",
    "qua",
    "Pernas",
    "rdl",
    "Isquiotibiais (posterior de coxa);Glúteo máximo",
    "Eretores da espinha;Adutor magno",
    "Latíssimo do dorso;Core e antebraço",
    "Flexão e extensão do quadril com ~15–20° de flexão de joelho",
    "Sagital",
    "Segure a barra na largura dos ombros, joelhos levemente destravados (~15–20°)|Mantendo as costas retas e escápulas firmes, empurre o quadril para trás|Desça a barra rente às coxas e canelas até meio da canela (sem bater no chão), inspirando|Volte explodindo o quadril à frente sem hiperestender a lombar no topo, soltando o ar",
    "Tocar o chão perdendo a tensão contínua do posterior;Arredondar a lombar para descer mais;Jogar a lombar para trás no final da subida",
    "Diferente do terra convencional que sai do chão com pernas dobradas, o RDL começa de cima e mantém tensão constante no posterior e glúteo.",
    "Comparado ao Stiff, o RDL dobra ligeiramente mais os joelhos, permitindo usar cargas maiores mantendo foco brutal em glúteo e isquiotibiais.",
    "Levantamento terra romeno|Levantamento terra romeno com barra|Levantamento terra romeno no Smith"
  ],
  [
    "hip-thrust",
    "Hip thrust (Elevação pélvica)",
    "qua",
    "Pernas",
    "hip-thrust",
    "Glúteo máximo (pico de tensão máxima no topo da extensão)",
    "Isquiotibiais (sinergistas);Quadríceps (estabilidade dos pés)",
    "Core (costelas para baixo para não hiperextender a lombar)",
    "Extensão do quadril com joelhos a ~90°",
    "Sagital",
    "Apoie a ponta inferior das escápulas no banco, barra almofadada sobre a dobra do quadril|Posicione os pés na largura dos ombros de modo que as canelas fiquem verticais no topo|Suba o quadril com força mantendo o queixo levemente para baixo (olhar à frente) até alinhar tronco e coxas, soltando o ar|Aperte forte o glúteo por 1–2s no topo e desça controlado sem bater as anilhas, inspirando",
    "Jogar a cabeça para trás e arquear a lombar no topo;Pés muito perto (joga pro quadríceps) ou muito longe (puxa câimbra no posterior);Subir usando balanço",
    "Olhar fixo para a frente (queixo guardado) garante que a pelve faça uma leve retroversão no topo e acende o glúteo máximo sem doer a lombar.",
    "Na máquina articulada a montagem é rápida e confortável; na polia baixa com caneleira (coice no cabo) você isola um glúteo por vez.",
    "Hip thrust|Elevação pélvica (Hip thrust)|Elevação pélvica na máquina articulada|Glúteo na polia baixa com caneleira"
  ],
  [
    "mesa-flexora",
    "Mesa flexora",
    "qua",
    "Pernas",
    "knee-flex",
    "Isquiotibiais (posterior de coxa — trabalho na posição encurtada)",
    "Gastrocnêmio (panturrilha ajuda a dobrar o joelho)",
    "Glúteos (quadril pressionado no banco);Core",
    "Flexão do joelho com quadril estendido",
    "Sagital",
    "Deitado de bruços, joelhos logo fora da borda do banco e rolo acima dos calcanhares|Pressione o osso do quadril contra o banco o tempo todo|Flexione os joelhos levando os calcanhares ao glúteo, soltando o ar, e pause 1s|Desça em 2–3s até quase estender sem soltar o peso de uma vez, inspirando",
    "Levantar o quadril do banco na subida (lombar rouba o movimento);Usar impulso jogando o peito para cima;Não estender quase todo embaixo",
    "Se o quadril levantar do estofado durante a força, abaixe um pino de peso: é o sinal claro de que o posterior pediu arrego.",
    "A mesa flexora (deitada) dá ênfase à porção curta e medial; a cadeira flexora (sentada) estica o quadril e gera hipertrofia superior — faça as duas quando possível.",
    "Mesa flexora|Mesa flexora deitada|Flexora deitada"
  ],
  [
    "cadeira-flexora",
    "Cadeira flexora (Sentada)",
    "qua",
    "Pernas",
    "seated-leg-curl",
    "Isquiotibiais (posterior de coxa em posição alongada — máxima hipertrofia)",
    "Gastrocnêmio",
    "Core e quadríceps (almofada superior trava as coxas)",
    "Flexão do joelho com o quadril flexionado a 90°",
    "Sagital",
    "Sentado com costas apoiadas, trave a almofada firme sobre as coxas e o rolo atrás dos tornozelos|Comece com as pernas bem estendidas à frente sentindo o posterior alongar|Puxe os calcanhares para baixo do assento até o limite da máquina, soltando o ar|Controle a volta em 3s mantendo as costas coladas no encosto, inspirando",
    "Inclinar o tronco muito para trás ou levantar da almofada;Voltar rápido batendo as placas;Deixar a trava sobre as coxas frouxa",
    "Estudos modernos mostram que a cadeira flexora sentada constrói mais massa muscular que a mesa deitada porque o posterior trabalha alongado.",
    "Na flexora em pé unilateral ou na polia, você trabalha correção de força individual de cada perna.",
    "Cadeira flexora|Cadeira flexora sentada|Flexora em pé unilateral na máquina|Flexora unilateral na polia"
  ],
  [
    "cadeira-abdutora",
    "Cadeira abdutora (Glúteo médio)",
    "qua",
    "Pernas",
    "abductor",
    "Glúteo médio e mínimo (preenche a lateral do quadril)",
    "Glúteo máximo (fibras superiores);Tensor da fáscia lata",
    "Core (postura do tronco)",
    "Abdução do quadril",
    "Transversal / frontal",
    "Sente-se firme no aparelho com os joelhos/coxas apoiados nas almofadas externas|Empurre as pernas para fora abrindo ao máximo sem tirar a lombar do lugar, soltando o ar|Pause 1s no ponto máximo de abertura sentindo a lateral alta do glúteo|Feche devagar em 2–3s sem bater os pesos, inspirando",
    "Usar os pés para empurrar e tirar o quadril do assento;Balançar o tronco para trás a cada abertura;Soltar rápido na volta",
    "Inclinar levemente o tronco à frente (sem curvar a lombar) coloca o glúteo médio e o feixe superior do glúteo máximo sob tensão ainda maior.",
    "Na polia baixa com caneleira em pé ou na passada lateral com elástico (Miniband), o recrutamento do glúteo médio é excelente para estabilizar joelhos.",
    "Cadeira abdutora|Abdução na polia baixa com caneleira|Passada lateral com elástico (Miniband)"
  ],
  [
    "panturrilha-em-pe",
    "Panturrilha em pé",
    "qua",
    "Pernas",
    "calf",
    "Gastrocnêmio (a parte alta e visível em 'coração' da panturrilha)",
    "Sóleo (por baixo do gastrocnêmio)",
    "Tornozelos e core;Quadríceps (joelho estendido)",
    "Flexão plantar do tornozelo com joelhos estendidos",
    "Sagital",
    "Apoie apenas as pontas dos pés no degrau/plataforma mantendo joelhos quase travados|Desça os calcanhares até o alongamento máximo e PAUSE 1–2s embaixo, inspirando|Suba o mais alto possível na ponta dos pés sem dobrar os joelhos, soltando o ar|Segure 1s no pico da contração em cima antes de descer devagar",
    "Quicar rápido usando o tendão de Aquiles como mola;Fazer amplitude curta só no meio;Dobrar os joelhos e tirar tensão do gastrocnêmio",
    "A pausa de 1–2s lá embaixo elimina o efeito mola do tendão de Aquiles e obriga as fibras musculares a trabalharem de verdade.",
    "No Leg Press 45° o princípio é idêntico (joelhos esticados sem travar); unilateral com halter no degrau corrige diferença de tamanho entre as duas panturrilhas.",
    "Panturrilha em pé|Panturrilha em pé na máquina|Panturrilha no Leg Press 45°|Panturrilha no leg press ou em pé|Panturrilha unilateral com halter|Panturrilha unilateral com halter em degrau"
  ],
  [
    "panturrilha-sentado",
    "Panturrilha sentado (Sóleo)",
    "qua",
    "Pernas",
    "calf-seated",
    "Sóleo (músculo profundo que dá largura e espessura lateral à perna)",
    "Gastrocnêmio (participação bem reduzida pelos joelhos a 90°)",
    "Tornozelos;Core (postura sentada ereta)",
    "Flexão plantar do tornozelo com joelhos flexionados a 90°",
    "Sagital",
    "Sentado com joelhos dobrados a 90° e almofada apoiada logo acima dos joelhos|Desça o calcanhar bem abaixo do degrau e pause 1–2s sentindo alongar, inspirando|Suba devagar pressionando pelo dedão e metade anterior do pé, soltando o ar|Trave 1–2s no pico em cima antes de iniciar descida controlada de 3s",
    "Balançar rápido com carga pesada demais;Não descer o calcanhar abaixo da linha horizontal;Deixar os tornozelos caírem para fora",
    "Com os joelhos dobrados a 90° o gastrocnêmio fica encurtado e fraco, jogando o trabalho pesado direto para o sóleo.",
    "Se a academia não tiver o aparelho sentado, faça sentado no Smith com anilhas sob os pés ou no Leg Press horizontal mantendo os joelhos dobrados.",
    "Panturrilha sentado|Panturrilha sentado na máquina|Panturrilha no Smith sentado com anilhas sob os pés|Panturrilha no leg press com joelhos flexionados"
  ],
  [
    "elevacao-de-pernas",
    "Elevação de pernas",
    "qua",
    "Abdômen",
    "leg-raise",
    "Reto abdominal (foco na porção infra);Oblíquos",
    "Iliopsoas e reto femoral (flexores do quadril)",
    "Antebraço e pegada (suspenso);Latíssimo (estabiliza ombros abaixo)",
    "Flexão do quadril + retroversão pélvica no topo",
    "Sagital",
    "Suspenso na barra ou apoiado nas paralelas, corpo imóvel|Suba as pernas sem usar balanço do corpo, soltando o ar|No ponto alto, ENROLE a pelve levando os joelhos/pés rumo ao peito|Desça devagar até estender sem deixar a lombar arquear, inspirando",
    "Balançar o tronco para frente e para trás;Subir só até 90° dobrando o quadril sem enrolar a pelve (vira treino de perna);Descer jogando as pernas",
    "Se o seu quadril não enrolar para cima no final, você só treinou os flexores da coxa — o abdômen entra de verdade na retroversão pélvica.",
    "Joelhos dobrados facilita o início; pernas esticadas multiplica a carga; no banco declinado o movimento permite foco controlado mesmo se a pegada cansar.",
    "Elevação de pernas|Elevação de pernas suspensa na barra|Elevação de pernas suspensa ou paralela|Elevação de pernas na paralela|Abdominal infra no chão / banco declinado|Abdominal infra no banco declinado"
  ],
  [
    "abdominal-polia",
    "Abdominal na polia",
    "sex",
    "Abdômen",
    "crunch",
    "Reto abdominal (porção superior e medial com carga progressiva)",
    "Oblíquos;Serrátil anterior",
    "Quadril fixo (glúteos);Pescoço neutro (mãos só seguram a corda)",
    "Flexão torácica e lombar da coluna (enrolar tronco)",
    "Sagital",
    "Ajoelhado de frente para a polia alta, corda encostada ao lado da cabeça/nuca|Trave o quadril imóvel e arredonde a coluna levando costelas rumo ao umbigo|Desça até os cotovelos apontarem para as coxas soltando TODO o ar, esmagando 1s|Volte controlando vértebra por vértebra sem sentar nos calcanhares, inspirando",
    "Dobrar apenas o quadril mantendo as costas retas (vira reverência);Puxar o pescoço com os braços;Sentar nos calcanhares na descida",
    "Imagine enrolar uma folha de papel: a distância entre o peito e o umbigo diminui, enquanto o quadril não sai do lugar.",
    "Na máquina de crunch ou no banco declinado com anilha no peito o padrão de flexão da coluna com sobrecarga progressiva é idêntico.",
    "Abdominal na polia|Abdominal na polia alta com corda|Abdominal na polia com corda|Abdominal ajoelhado na polia|Abdominal na máquina articulada de crunch|Abdominal no banco declinado com anilha"
  ],
  [
    "prancha-abdominal",
    "Prancha abdominal com contração ativa",
    "qua",
    "Abdômen",
    "plank",
    "Transverso abdominal (cinturão natural da cintura);Reto abdominal",
    "Oblíquos;Glúteo máximo e quadríceps",
    "Serrátil anterior e ombros (cotovelos empurram o chão)",
    "Estabilização isométrica antihiperextensão da coluna",
    "Sagital (isométrico)",
    "Apoie os antebraços no chão sob os ombros e pontas dos pés atrás|Contraia forte glúteos e abdômen fazendo uma leve retroversão pélvica ('rabo entre as pernas')|Puxe mentalmente os cotovelos em direção aos pés (sem movê-los) gerando contração brutal no core|Mantenha a respiração curta e firme sem deixar o quadril cair ou subir demais",
    "Deixar a lombar ceder em arco (dor lombar e zero abdômen);Subir o quadril formando uma tenda relaxada;Ficar prendendo a respiração",
    "Uma prancha de 30–40 segundos apertando glúteos e puxando cotovelos rumo aos pés gera muito mais resultado na linha de cintura do que 3 minutos relaxado.",
    "Para progredir sem aumentar tempo infinito, avance os cotovelos alguns centímetros à frente dos ombros (RKC Plank).",
    "Prancha abdominal com contração ativa"
  ]
];

export const PATTERN_META: Record<string, PatternMeta> = {
  "press-incline": {
    "views": [
      "side",
      "top"
    ],
    "amp": "Banco a 30°: desça os halteres até a linha da clavícula (alongamento total) e empurre sem bater no topo.",
    "bad": "Cotovelos abertos a 90° em cruz (estresse no ombro) ou descida curta sem alongar o peito superior."
  },
  "press-flat": {
    "views": [
      "side",
      "top"
    ],
    "amp": "Desça até encostar/chegar na linha dos mamilos com escápulas travadas e suba sem travar os cotovelos.",
    "bad": "Abrir os cotovelos a 90° na vista de cima ou quicar a barra no peito com amplitude curta."
  },
  "dip": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Tronco inclinado ~25° à frente: desça até os ombros alinharem com os cotovelos (~90°) e empurre firme.",
    "bad": "Ficar ereto com ombros encolhidos nas orelhas (sobrecarrega ombro e rouba do peito inferior)."
  },
  "press-overhead": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Da linha da clavícula/orelhas até estender acima da cabeça mantendo abdômen e glúteos travados.",
    "bad": "Arquear a lombar jogando o tronco para trás e empurrando o peso à frente do rosto."
  },
  "press-overhead-machine": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Das orelhas até quase estender completo sem bater as placas no fundo nem descolar a lombar.",
    "bad": "Descolar o quadril do banco e arquear a lombar para forçar carga pesada."
  },
  "arnold-press": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Comece com palmas para você à frente do peito alto, gire fluido até estender acima da cabeça.",
    "bad": "Girar os braços com tranco ou arquear a lombar na subida."
  },
  "fly-incline": {
    "views": [
      "top",
      "side"
    ],
    "amp": "Na vista de cima: abra em arco amplo até a linha dos ombros (~180°) com cotovelos semiflexionados fixos.",
    "bad": "Descer muito atrás da linha do banco (estresse articular) ou dobrar os cotovelos virando supino."
  },
  "pec-deck": {
    "views": [
      "top",
      "side"
    ],
    "amp": "Abra até sentir o peitoral alongar alinhado às costas (sem passar atrás dos ombros) e feche à frente.",
    "bad": "Deixar os braços passarem muito atrás dos ombros ou descolar as costas do encosto."
  },
  "fly-low": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Vista frontal: puxe em arco de baixo para cima unindo as mãos na altura do peito alto / queixo.",
    "bad": "Dobrar e estender os cotovelos empurrando reto para frente em vez de cruzar os braços."
  },
  "fly-high": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Vista frontal: desça os braços em arco amplo até cruzar as mãos à frente do quadril/umbigo.",
    "bad": "Inclinar o tronco em cima do cabo dobrando os cotovelos e encurtando antes de cruzar."
  },
  "pullover": {
    "views": [
      "side"
    ],
    "amp": "Braços quase estendidos: alongue atrás na linha das orelhas e puxe em arco até a frente das coxas.",
    "bad": "Dobrar os cotovelos no meio da descida transformando o movimento em tríceps pulley."
  },
  "lateral": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Vista frontal: suba apenas até a linha horizontal dos ombros (90°) liderando pelos cotovelos.",
    "bad": "Subir acima dos ombros jogando carga no trapézio e balançar o tronco para lançar os halteres."
  },
  "cable-lateral": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Cruze leve à frente da coxa no início e eleve na lateral até 90° (altura exata do ombro).",
    "bad": "Inclinar o corpo para longe do cabo e puxar acima da linha do ombro."
  },
  "front-raise": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Suba controlado à frente do corpo até a linha dos olhos/ombros (90°) e desça em 2–3s.",
    "bad": "Balançar o quadril para jogar o peso acima da cabeça."
  },
  "upright-row": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Pegada aberta: suba conduzindo pelos cotovelos apenas até a linha média/alta do peito.",
    "bad": "Pegada fechada puxando até o queixo e encolhendo os ombros (pinçamento articular)."
  },
  "rear-delt": {
    "views": [
      "top",
      "side"
    ],
    "amp": "Vista de cima: abra os braços até a linha das costas/ombros sem esmagar o trapézio no meio.",
    "bad": "Puxar os braços muito para trás juntando as escápulas e roubando com o trapézio."
  },
  "face-pull": {
    "views": [
      "back",
      "side"
    ],
    "amp": "Puxe rumo à testa abrindo os cotovelos altos e girando os punhos para trás no final (rotação externa).",
    "bad": "Puxar baixo rumo ao peito ou inclinar todo o corpo para trás."
  },
  "shrug": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Suba os ombros reto para cima rumo às orelhas, segure 1–2s e alongue por completo embaixo.",
    "bad": "Girar os ombros em círculos ou dobrar os cotovelos dando impulso com as pernas."
  },
  "triceps-over": {
    "views": [
      "side"
    ],
    "amp": "Cotovelos apontados para cima/frente e imóveis: desça atrás da nuca até alongar máximo e estenda.",
    "bad": "Abrir os cotovelos para os lados e empurrar com os ombros em vez de só estender o cotovelo."
  },
  "skullcrusher": {
    "views": [
      "side"
    ],
    "amp": "Braços levemente inclinados atrás (~10°): desça só o antebraço rumo à testa/atrás e estenda firme.",
    "bad": "Balançar os ombros para frente e para trás ou abrir demais os cotovelos."
  },
  "pushdown": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Cotovelos colados às costelas: estenda completo abrindo as pontas da corda para os lados no fundo.",
    "bad": "Descolar os cotovelos para frente na subida e empurrar com o peso do tronco."
  },
  "pushdown-bar": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Barra reta/V: cotovelos travados ao lado do tronco descendo até extensão total sem curvar ombros.",
    "bad": "Deixar os cotovelos subirem à frente do corpo e curvar os ombros sobre a barra."
  },
  "pushdown-uni": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Um braço colado à costela: estenda do ponto alto (>90° de flexão) até travar embaixo com controle.",
    "bad": "Girar os ombros ou mover o cotovelo para ajudar na saída."
  },
  "kickback": {
    "views": [
      "side"
    ],
    "amp": "Braço paralelo ao chão e travado: estenda o antebraço até alinhar reto atrás com pausa de 1–2s.",
    "bad": "Balançar todo o braço para baixo e para cima usando o ombro."
  },
  "pulldown": {
    "views": [
      "back",
      "side"
    ],
    "amp": "Vista de costas: estique completo em cima (abrindo a asa) e traga a barra até o alto do peito.",
    "bad": "Fazer repetições curtas na testa sem alongar em cima ou jogar o tronco todo para trás."
  },
  "pulldown-close": {
    "views": [
      "back",
      "side"
    ],
    "amp": "Triângulo neutro: alongue os braços ao máximo em cima e puxe cotovelos colados até o peito.",
    "bad": "Encurtar a subida no alto e jogar a lombar para trás como remada."
  },
  "pulldown-sup": {
    "views": [
      "back",
      "side"
    ],
    "amp": "Pegada inversa: alongue bem e puxe com cotovelos para frente/baixo espremendo a base da dorsal.",
    "bad": "Deitar o tronco para trás usando impulso."
  },
  "pulldown-uni": {
    "views": [
      "back",
      "side"
    ],
    "amp": "Braço estendido no alto: varra o cotovelo em arco até encostar rente à cintura.",
    "bad": "Girar a coluna ou dobrar só o bíceps parando antes de aproximar o cotovelo do quadril."
  },
  "row-bent": {
    "views": [
      "side",
      "back"
    ],
    "amp": "Tronco firme a ~45°: puxe raspando as coxas rumo ao umbigo e alongue controlado sem curvar a lombar.",
    "bad": "Levantar o tronco usando gangorra com a lombar ou arredondar as costas."
  },
  "tbar-row": {
    "views": [
      "side",
      "back"
    ],
    "amp": "Escápulas abrem embaixo no alongamento e esmagam o meio das costas na puxada ao abdômen.",
    "bad": "Dar trancos com a lombar e não completar a retração no topo."
  },
  "row-cable": {
    "views": [
      "side",
      "back"
    ],
    "amp": "Tronco vertical imóvel: puxe o triângulo até o umbigo e alongue à frente sem curvar a lombar.",
    "bad": "Balançar o tronco para frente e para trás feito pêndulo."
  },
  "row-machine": {
    "views": [
      "side",
      "back"
    ],
    "amp": "Peito sempre colado no apoio: puxe os cotovelos bem atrás do tronco apertando as escápulas 1s.",
    "bad": "Descolar o peito do encosto para puxar mais peso."
  },
  "row-uni": {
    "views": [
      "side",
      "back"
    ],
    "amp": "Coluna paralela ao chão: varra o halter em arco \"J\" rumo ao quadril (não reto para a axila).",
    "bad": "Girar os ombros para cima para arremessar o halter."
  },
  "curl": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Cotovelos colados ao tronco: suba até o pico sem avançar o cotovelo e estenda quase todo embaixo.",
    "bad": "Balançar a lombar para trás e empurrar os cotovelos para frente na subida."
  },
  "curl-rev": {
    "views": [
      "front",
      "side"
    ],
    "amp": "Palmas para baixo e punhos retos: suba até acima de 90° ativando braquiorradial sem quebrar o punho.",
    "bad": "Dobrar os punhos para trás/baixo e abrir os cotovelos."
  },
  "hammer": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Pegada neutra (polegar para cima) do início ao fim, sem girar o punho nem adiantar cotovelos.",
    "bad": "Girar a palma para cima no meio ou balançar o tronco."
  },
  "scott": {
    "views": [
      "side"
    ],
    "amp": "Braços colados no apoio: desça quase todo (sem hiperestender brusco) e suba antes da vertical.",
    "bad": "Descolar os cotovelos ou levantar o quadril do banco."
  },
  "conc-curl": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Tríceps travado na parte interna da coxa: estenda quase todo embaixo e gire o dedinho no pico.",
    "bad": "Usar a coxa ou balançar o ombro para empurrar o peso."
  },
  "incline-curl": {
    "views": [
      "side"
    ],
    "amp": "Cotovelos sempre apontando para o chão atrás do tronco — o alongamento embaixo é o segredo.",
    "bad": "Adiantar os cotovelos para frente na subida anulando o trabalho da cabeça longa."
  },
  "hercules-curl": {
    "views": [
      "front"
    ],
    "amp": "Polias altas laterais: braços paralelos ao chão, dobre apenas os cotovelos levando mãos às têmporas.",
    "bad": "Deixar os cotovelos caírem em direção às costelas durante a puxada."
  },
  "squat": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Desça até a coxa ficar paralela ao chão ou mais (90°+) com joelhos alinhados às pontas dos pés.",
    "bad": "Agachamento raso (meia descida) ou joelhos caindo para dentro (valgo) na subida."
  },
  "hack": {
    "views": [
      "side"
    ],
    "amp": "Quadril e lombar sempre colados no encosto: desça profundo até quase encostar panturrilha no posterior.",
    "bad": "Descolar o quadril/lombar do encosto no fundo ou tirar calcanhares da plataforma."
  },
  "leg-press": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Desça até ~90–105° mantendo a lombar 100% colada no banco; empurre sem travar joelhos no topo.",
    "bad": "Descer demais arredondando e tirando a lombar do encosto ou deixar os joelhos entrarem."
  },
  "lunge": {
    "views": [
      "side",
      "front"
    ],
    "amp": "Desça vertical até o joelho de trás quase tocar o chão (90°/90°) mantendo o pé da frente firme.",
    "bad": "Passo curto tirando calcanhar da frente ou joelho caindo para dentro."
  },
  "hinge": {
    "views": [
      "side"
    ],
    "amp": "Joelhos quase travados e coluna reta: empurre o quadril atrás até alongamento máximo do posterior.",
    "bad": "Arredondar a lombar para tentar tocar a barra no chão ou dobrar demais os joelhos."
  },
  "rdl": {
    "views": [
      "side"
    ],
    "amp": "Joelhos a ~15–20°: deslize a barra colada às coxas até meio da canela com coluna neutra.",
    "bad": "Curvar a lombar na descida ou jogar as costas para trás no topo."
  },
  "hip-thrust": {
    "views": [
      "side"
    ],
    "amp": "Olhar para frente, canelas verticais no topo: eleve até alinhar tronco e coxas na horizontal.",
    "bad": "Jogar a cabeça para trás e hiperextender a lombar acima da linha horizontal."
  },
  "knee-ext": {
    "views": [
      "side"
    ],
    "amp": "Estenda até 100% segurando 1s no topo e desça completo até o fim do curso.",
    "bad": "Chutar pela metade ou levantar o quadril do assento."
  },
  "knee-flex": {
    "views": [
      "side"
    ],
    "amp": "Quadril pressionado contra o banco: leve calcanhares rumo ao glúteo e desça devagar quase até estender.",
    "bad": "Levantar o quadril do estofado a cada repetição."
  },
  "seated-leg-curl": {
    "views": [
      "side"
    ],
    "amp": "Costas apoiadas e trava justa nas coxas: puxe o máximo para baixo do banco e alongue à frente.",
    "bad": "Soltar rápido batendo as placas ou inclinar o tronco."
  },
  "abductor": {
    "views": [
      "front"
    ],
    "amp": "Sentado firme: abra os joelhos até o limite da máquina segurando 1s fora sem tirar o quadril.",
    "bad": "Balançar o tronco para trás usando impulso para abrir."
  },
  "calf": {
    "views": [
      "side"
    ],
    "amp": "Joelhos quase travados: desça o calcanhar bem abaixo do degrau (pausa 1–2s) e suba ao máximo.",
    "bad": "Quicar rápido só no meio sem alongar embaixo (o tendão rouba todo o trabalho)."
  },
  "calf-seated": {
    "views": [
      "side"
    ],
    "amp": "Joelhos a 90°: desça completo abaixo do apoio, pause 1–2s e trave alto no topo.",
    "bad": "Fazer movimento curto rápido sem descer o calcanhar."
  },
  "leg-raise": {
    "views": [
      "side"
    ],
    "amp": "Suba as pernas sem balanço e ENROLE a pelve para cima no topo para ativar o infra de verdade.",
    "bad": "Balançar o corpo ou parar a 90° sem enrolar a pelve (trabalha só flexor de quadril)."
  },
  "crunch": {
    "views": [
      "side"
    ],
    "amp": "Quadril imóvel: enrole a coluna levando costelas rumo ao umbigo e soltando todo o ar.",
    "bad": "Dobrar apenas o quadril mantendo as costas retas (vira reverência, não abdominal)."
  },
  "plank": {
    "views": [
      "side"
    ],
    "amp": "Corpo reto da cabeça aos calcanhares, glúteos e abdômen travados puxando cotovelos rumo aos pés.",
    "bad": "Deixar a lombar ceder em arco para baixo ou subir o quadril relaxado."
  }
};

export const PHOTO_MAP: Record<string, string> = {
  "supino-inclinado-halteres": "Incline_Dumbbell_Press",
  "supino-inclinado-30": "Incline_Dumbbell_Press",
  "supino-reto-barra": "Barbell_Bench_Press_-_Medium_Grip",
  "mergulho-paralelas": "Dips_-_Chest_Version",
  "crossover-polia-baixa": "Low_Cable_Crossover",
  "crossover-polia-alta": "Cable_Crossover",
  "crucifixo-pec-deck": "Butterfly",
  "crucifixo-inclinado": "Incline_Dumbbell_Flyes",
  "puxada-alta-aberta": "Wide-Grip_Lat_Pulldown",
  "puxada-triangulo": "V-Bar_Pulldown",
  "puxada-supinada": "Underhand_Cable_Pulldowns",
  "pulldown-unilateral": "One_Arm_Lat_Pulldown",
  "pullover": "Straight-Arm_Pulldown",
  "remada-curvada": "Bent_Over_Barbell_Row",
  "remada-cavalinho": "T-Bar_Row_with_Handle",
  "remada-baixa-triangulo": "Seated_Cable_Rows",
  "remada-maquina": "Leverage_Iso_Row",
  "remada-unilateral": "One-Arm_Dumbbell_Row",
  "desenvolvimento-militar": "Standing_Military_Press",
  "desenvolvimento-halteres": "Dumbbell_Shoulder_Press",
  "desenvolvimento-maquina": "Machine_Shoulder_Military_Press",
  "desenvolvimento-arnold": "Arnold_Dumbbell_Press",
  "elevacao-lateral": "Side_Lateral_Raise",
  "elevacao-lateral-polia": "Standing_Low-Pulley_Deltoid_Raise",
  "elevacao-frontal": "Front_Dumbbell_Raise",
  "remada-alta": "Upright_Barbell_Row",
  "crucifixo-inverso": "Reverse_Flyes",
  "face-pull": "Face_Pull",
  "encolhimento-halteres": "Dumbbell_Shrug",
  "triceps-testa": "Lying_Triceps_Press",
  "triceps-frances": "Seated_Triceps_Press",
  "triceps-frances-corda": "Cable_Rope_Overhead_Triceps_Extension",
  "triceps-corda": "Triceps_Pushdown_-_Rope_Attachment",
  "triceps-pulley-barra": "Triceps_Pushdown",
  "triceps-unilateral-polia": "Cable_One_Arm_Tricep_Extension",
  "triceps-coice": "Tricep_Dumbbell_Kickback",
  "rosca-direta": "Barbell_Curl",
  "rosca-21": "Barbell_Curl",
  "rosca-scott": "Preacher_Curl",
  "rosca-inclinada": "Incline_Dumbbell_Curl",
  "rosca-alternada-inclinada": "Alternate_Incline_Dumbbell_Curl",
  "rosca-concentrada": "Concentration_Curls",
  "rosca-martelo": "Hammer_Curls",
  "rosca-polia-alta": "Overhead_Cable_Curl",
  "rosca-inversa": "Reverse_Barbell_Curl",
  "agachamento-livre": "Barbell_Squat",
  "hack-machine": "Hack_Squat",
  "leg-press-45": "Leg_Press",
  "passada-afundo": "Dumbbell_Lunges",
  "cadeira-extensora": "Leg_Extensions",
  "stiff": "Stiff-Legged_Barbell_Deadlift",
  "terra-romeno": "Romanian_Deadlift",
  "hip-thrust": "Barbell_Hip_Thrust",
  "mesa-flexora": "Lying_Leg_Curls",
  "cadeira-flexora": "Seated_Leg_Curl",
  "cadeira-abdutora": "Thigh_Abductor",
  "panturrilha-em-pe": "Standing_Calf_Raises",
  "panturrilha-sentado": "Seated_Calf_Raise",
  "elevacao-de-pernas": "Hanging_Leg_Raise",
  "abdominal-polia": "Cable_Crunch",
  "prancha-abdominal": "Plank"
};

export const ANCHOR: Record<string, [number, number, number, number]> = {
  "press-incline": [
    160,
    122,
    200,
    104
  ],
  "press-flat": [
    162,
    138,
    200,
    120
  ],
  "press-overhead": [
    196,
    98,
    206,
    72
  ],
  "press-overhead-machine": [
    198,
    96,
    204,
    70
  ],
  "arnold-press": [
    196,
    98,
    204,
    72
  ],
  "dip": [
    180,
    124,
    202,
    110
  ],
  "fly-low": [
    180,
    102,
    196,
    92
  ],
  "fly-high": [
    180,
    126,
    196,
    104
  ],
  "fly-incline": [
    180,
    114,
    204,
    102
  ],
  "pec-deck": [
    180,
    114,
    204,
    102
  ],
  "lateral": [
    196,
    96,
    180,
    74
  ],
  "cable-lateral": [
    196,
    96,
    180,
    74
  ],
  "front-raise": [
    188,
    98,
    168,
    118
  ],
  "upright-row": [
    200,
    96,
    180,
    76
  ],
  "rear-delt": [
    148,
    104,
    180,
    92
  ],
  "face-pull": [
    156,
    96,
    182,
    84
  ],
  "shrug": [
    180,
    84,
    202,
    98
  ],
  "triceps-over": [
    192,
    84,
    174,
    102
  ],
  "skullcrusher": [
    176,
    120,
    152,
    140
  ],
  "pushdown": [
    202,
    118,
    188,
    102
  ],
  "pushdown-bar": [
    202,
    114,
    188,
    98
  ],
  "pushdown-uni": [
    202,
    118,
    188,
    102
  ],
  "kickback": [
    196,
    112,
    172,
    102
  ],
  "pulldown": [
    176,
    126,
    216,
    104
  ],
  "pulldown-close": [
    176,
    126,
    216,
    104
  ],
  "pulldown-sup": [
    176,
    130,
    216,
    106
  ],
  "pulldown-uni": [
    176,
    126,
    216,
    104
  ],
  "pullover": [
    172,
    130,
    202,
    100
  ],
  "row-bent": [
    172,
    110,
    148,
    96
  ],
  "tbar-row": [
    172,
    110,
    148,
    96
  ],
  "row-cable": [
    168,
    122,
    144,
    102
  ],
  "row-machine": [
    168,
    120,
    146,
    102
  ],
  "row-uni": [
    172,
    112,
    148,
    96
  ],
  "curl": [
    208,
    128,
    224,
    148
  ],
  "curl-rev": [
    226,
    144,
    204,
    126
  ],
  "hammer": [
    224,
    140,
    206,
    124
  ],
  "scott": [
    212,
    136,
    226,
    154
  ],
  "conc-curl": [
    212,
    146,
    224,
    162
  ],
  "incline-curl": [
    164,
    132,
    184,
    150
  ],
  "hercules-curl": [
    214,
    100,
    236,
    102
  ],
  "squat": [
    182,
    158,
    156,
    146
  ],
  "hack": [
    190,
    150,
    154,
    146
  ],
  "leg-press": [
    196,
    128,
    150,
    150
  ],
  "lunge": [
    178,
    162,
    154,
    148
  ],
  "hinge": [
    186,
    150,
    204,
    122
  ],
  "rdl": [
    186,
    152,
    204,
    124
  ],
  "hip-thrust": [
    184,
    132,
    208,
    154
  ],
  "knee-ext": [
    196,
    142,
    158,
    142
  ],
  "knee-flex": [
    222,
    140,
    236,
    162
  ],
  "seated-leg-curl": [
    202,
    156,
    222,
    182
  ],
  "abductor": [
    144,
    148,
    180,
    144
  ],
  "calf": [
    190,
    168,
    196,
    192
  ],
  "calf-seated": [
    204,
    174,
    196,
    148
  ],
  "leg-raise": [
    196,
    132,
    222,
    158
  ],
  "crunch": [
    182,
    142,
    196,
    126
  ],
  "plank": [
    184,
    144,
    162,
    150
  ]
};

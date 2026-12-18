/* ============================================================
   MAPAS MENTAIS DE CINESIOLOGIA — guia-de-treino
   Dados + lógica da página mapas.html e do botão "🧠 Mapa mental"
   nos cards do index.html. Sem dependências externas.
   Conteúdo original, específico por exercício.
   ============================================================ */
(function(){
'use strict';

/* Formato compacto de cada mapa:
   [id, nome, dias, grupo, padrãoSVG, primários(;), secundários(;), estabilizadores(;),
    movimento articular, plano, passos(|), erros(;), dica de ouro, "o que muda se...", aliases(|)] */
var RAW = [
["supino-inclinado-halteres","Supino inclinado com halteres","seg","Peito","press-incline",
 "Peitoral maior — feixe clavicular (parte alta);Deltoide anterior",
 "Tríceps braquial (cabeça lateral);Serrátil anterior",
 "Manguito rotador;Trapézio médio e romboides (escápulas fixas no banco);Core",
 "Flexão horizontal do ombro + extensão do cotovelo","Sagital (empurrar) com componente transversal",
 "Banco a 30–40° e escápulas retraídas, travadas no encosto|Halteres na linha da clavícula, cotovelos a 45–60° do tronco|Desça em 2–3s sentindo alongar a parte alta do peito, inspirando|Empurre convergindo levemente, soltando o ar, sem bater os halteres no topo",
 "Inclinar o banco a 45°+ e transformar em treino de ombro;Abrir os cotovelos a 90° e sobrecarregar o ombro;Descer rápido e perder o alongamento do peitoral superior",
 "Pense em empurrar os halteres 'para cima e para dentro', como fechar um livro sobre o peito alto.",
 "Banco mais inclinado = mais deltoide anterior; banco a 15–20° = mais peitoral médio junto. Halteres permitem amplitude maior que a barra.",
 "Supino inclinado|Supino inclinado articulado (Máquina)|Supino inclinado na máquina|Supino inclinado no Smith"],

["supino-reto-barra","Supino reto com barra","seg","Peito","press-flat",
 "Peitoral maior — feixe esternocostal (parte média);Deltoide anterior",
 "Tríceps braquial (cabeças lateral e longa)",
 "Manguito rotador;Latíssimo do dorso (controla a descida);Glúteos e pernas (leg drive)",
 "Flexão horizontal do ombro + extensão do cotovelo","Sagital",
 "Pés firmes no chão, escápulas retraídas e leve arco natural|Pegada um pouco além da largura dos ombros, punhos retos|Desça a barra em 2–3s até a linha dos mamilos, inspirando|Empurre soltando o ar, barra subindo levemente para trás, rumo aos ombros",
 "Quicar a barra no peito;Tirar o glúteo do banco para 'ajudar';Cotovelos totalmente abertos a 90°",
 "Aperte a barra como se quisesse quebrá-la ao meio: isso gira os cotovelos para dentro e protege o ombro.",
 "Pegada fechada desloca o trabalho para o tríceps; halteres aumentam a amplitude e a exigência de estabilização.",
 "Supino reto|Supino reto com halteres|Supino reto no Smith|Supino reto articulado (Máquina)"],

["desenvolvimento-militar","Desenvolvimento militar","seg","Ombros","press-overhead",
 "Deltoide anterior e médio;Tríceps braquial",
 "Trapézio superior;Serrátil anterior (rotação da escápula no topo)",
 "Core e glúteos (não arquear a lombar);Manguito rotador",
 "Flexão/abdução do ombro + extensão do cotovelo","Sagital/frontal",
 "Barra na altura da clavícula, pegada na largura dos ombros|Glúteos e abdômen contraídos antes de empurrar|Empurre a barra em linha reta, cabeça passando 'pela janela' no topo, soltando o ar|Desça controlando até a clavícula, inspirando, sem relaxar o tronco",
 "Arquear a lombar e virar supino inclinado em pé;Empurrar a barra para a frente do corpo;Usar impulso das pernas sem perceber (vira push press)",
 "Se a lombar arqueia, a carga está pesada demais para o ombro: reduza e mantenha costelas para baixo.",
 "Sentado com encosto tira o core do jogo e permite mais carga; com halteres, cada braço trabalha sozinho e o caminho é mais livre.",
 "Desenvolvimento militar com barra|Desenvolvimento militar em pé"],

["crossover-polia-baixa","Crossover na polia baixa","seg","Peito","fly-low",
 "Peitoral maior — feixe clavicular (parte alta)",
 "Deltoide anterior;Serrátil anterior",
 "Core (não girar o tronco);Manguito rotador",
 "Flexão horizontal do ombro (de baixo para cima)","Transversal",
 "Polias embaixo, um passo à frente, tronco levemente inclinado|Cotovelos semiflexionados e travados nessa posição|Suba as mãos em arco até a altura do peito/queixo, soltando o ar|Volte devagar sentindo o peito alto alongar, inspirando",
 "Dobrar e estender o cotovelo (vira empurrar, não cruzar);Subir as mãos acima da cabeça;Usar o tronco balançando para puxar o cabo",
 "Imagine abraçar uma árvore bem larga: o movimento é do ombro, o cotovelo só acompanha.",
 "Polia baixa mira a parte alta do peito; polia alta mira a parte baixa; polia média, o meio. É o mesmo exercício mudando o ângulo.",
 "Crossover na polia baixa (de baixo pra cima)|Crossover na polia baixa inclinado|Crucifixo na polia baixa"],

["elevacao-lateral","Elevação lateral","seg","Ombros","lateral",
 "Deltoide médio (lateral) — o que dá largura ao ombro",
 "Trapézio superior (só no final da subida);Supraespinhal (inicia o movimento)",
 "Core;Antebraço (pegada)",
 "Abdução do ombro","Frontal",
 "Halteres ao lado do corpo, cotovelos levemente flexionados|Suba liderando pelos cotovelos, como despejar água de uma jarra|Pare na altura dos ombros, soltando o ar, sem encolher o pescoço|Desça em 2–3s até quase encostar na coxa, inspirando",
 "Subir acima dos ombros e recrutar trapézio;Balançar o tronco para lançar o peso;Mãos acima dos cotovelos (rotação que irrita o ombro)",
 "Carga leve e técnica perfeita ganham de carga pesada com balanço: o deltoide médio é pequeno e fadiga rápido.",
 "Na polia, a tensão é constante até embaixo; com halteres, o ponto mais pesado é no topo. Inclinar o tronco muda o trecho mais difícil.",
 "Elevação lateral com halteres|Elevação lateral com halteres em pé|Elevação lateral na máquina|Elevação lateral na máquina articulada|Elevação lateral inclinada no banco"],

["triceps-frances-corda","Tríceps francês com corda na polia","seg","Tríceps","triceps-over",
 "Tríceps braquial — cabeça longa (a parte alongada, atrás do braço)",
 "Tríceps — cabeças lateral e medial",
 "Deltoide (segura o braço elevado);Core (não arquear)",
 "Extensão do cotovelo com o ombro flexionado","Sagital",
 "De costas para a polia, corda atrás da cabeça, um pé à frente|Cotovelos apontando para a frente e parados|Estenda os cotovelos até travar levemente, soltando o ar|Volte devagar deixando a corda descer atrás da cabeça, inspirando e alongando",
 "Cotovelos abrindo para os lados;Mover o ombro junto (vira empurrar para a frente);Arquear a lombar para compensar carga pesada",
 "A cabeça longa só é bem alongada com o braço acima da cabeça — é isso que o francês faz e o pushdown não.",
 "Com halter atrás da cabeça o alongamento é parecido, mas a polia mantém tensão constante; deitado (testa) alonga menos que em pé.",
 "Tríceps francês com corda|Tríceps corda acima da cabeça na polia|Tríceps francês na polia"],

["triceps-corda","Tríceps corda","seg qui","Tríceps","pushdown",
 "Tríceps braquial — cabeça lateral (a parte de fora, que aparece de lado)",
 "Tríceps — cabeça medial",
 "Deltoide posterior e latíssimo (cotovelo colado ao corpo);Core",
 "Extensão do cotovelo com o ombro neutro","Sagital",
 "Polia alta, cotovelos colados nas costelas e parados|Empurre a corda para baixo abrindo as pontas no final, soltando o ar|Trave 1s embaixo sentindo a parte lateral do tríceps|Suba controlando até o antebraço passar um pouco da paralela, inspirando",
 "Cotovelos indo para a frente e para trás (vira exercício de ombro);Inclinar o tronco e usar o peso do corpo;Não abrir a corda no final e perder a contração completa",
 "Pense em 'rasgar' a corda para os lados no final: é aí que a cabeça lateral contrai de verdade.",
 "Barra reta permite mais carga; corda permite abrir e contrair mais. Cotovelo ao lado do corpo = lateral/medial; acima da cabeça = cabeça longa.",
 "Tríceps na polia alta|Tríceps polia alta|Tríceps pushdown|Pulley tríceps corda"],

["puxada-alta-aberta","Puxada alta aberta","ter","Costas","pulldown",
 "Latíssimo do dorso (dorsais — a largura das costas);Redondo maior",
 "Bíceps braquial;Trapézio inferior e romboides (juntam as escápulas)",
 "Core;Antebraço (pegada)",
 "Adução do ombro + flexão do cotovelo","Frontal",
 "Pegada aberta, peito estufado, tronco quase vertical|Comece baixando as escápulas, como guardar nos bolsos de trás|Puxe a barra até a parte alta do peito, cotovelos para baixo e para trás, soltando o ar|Suba controlando até alongar as dorsais, inspirando, sem soltar os ombros de uma vez",
 "Puxar atrás da nuca;Balançar o tronco para trás usando embalo;Parar no meio e nunca alongar a dorsal em cima",
 "Cotovelos são o volante: aponte-os para o chão e as dorsais fazem o trabalho, não os braços.",
 "Pegada supinada recruta mais bíceps e a parte baixa da dorsal; pegada neutra (triângulo) é mais amigável para o ombro.",
 "Puxada alta|Puxada aberta|Pulldown aberto"],

["pulldown-unilateral","Pulldown unilateral","ter","Costas","pulldown-uni",
 "Latíssimo do dorso (um lado por vez, com mais amplitude)",
 "Redondo maior;Bíceps braquial",
 "Oblíquos (não girar o tronco);Core",
 "Adução/extensão do ombro unilateral","Frontal/sagital",
 "Joelho no chão ou sentado de lado para a polia alta|Braço estendido acima da cabeça, dorsal alongada|Puxe o cotovelo para baixo e para trás, até a costela, soltando o ar|Volte devagar até o alongamento completo, inspirando, sem girar o tronco",
 "Girar o tronco para puxar com o corpo todo;Dobrar o cotovelo cedo e virar rosca;Encurtar a amplitude em cima",
 "Unilateral corrige diferença entre os lados: comece pelo lado mais fraco e iguale as repetições.",
 "Na máquina articulada o caminho é guiado; na polia livre, o core precisa segurar a rotação — mais estabilização, menos carga.",
 "Pulldown unilateral na polia|Pulldown unilateral na máquina articulada|Pulldown na polia"],

["remada-curvada","Remada curvada","ter","Costas","row-bent",
 "Latíssimo do dorso;Trapézio médio e romboides (espessura do meio das costas)",
 "Deltoide posterior;Bíceps braquial",
 "Eretores da espinha e glúteos (seguram a posição inclinada);Core",
 "Extensão do ombro + retração escapular","Sagital",
 "Tronco inclinado a ~45°, coluna neutra, joelhos semiflexionados|Barra pendurada na linha dos joelhos, pegada um pouco além dos ombros|Puxe a barra até o umbigo/parte baixa do abdômen, soltando o ar|Desça controlando até alongar as costas, inspirando, sem arredondar a lombar",
 "Levantar o tronco a cada repetição (vira encolhimento);Arredondar a lombar com carga pesada;Puxar para o peito com cotovelos abertos demais sem intenção",
 "Se a lombar cansa antes das costas, apoie o peito num banco inclinado: mesmo estímulo, zero briga com a postura.",
 "Pegada supinada puxa mais dorsal baixa e bíceps; pronada aberta puxa mais trapézio e deltoide posterior.",
 "Remada curvada com barra|Remada curvada com halteres"],

["crucifixo-inverso","Crucifixo inverso","ter","Ombros","rear-delt",
 "Deltoide posterior (parte de trás do ombro)",
 "Trapézio médio e romboides;Infraespinhal e redondo menor (manguito)",
 "Eretores da espinha (se inclinado);Core",
 "Abdução horizontal do ombro","Transversal",
 "Tronco inclinado ou peito apoiado no banco, halteres pendurados|Cotovelos semiflexionados e travados|Abra os braços em arco até a linha dos ombros, soltando o ar|Volte devagar sem deixar os halteres baterem, inspirando",
 "Juntar as escápulas com força e transformar em remada de trapézio;Carga pesada com balanço;Subir as mãos acima da linha dos ombros",
 "Pense em empurrar as paredes para os lados com as costas das mãos — o deltoide posterior adora esse comando.",
 "Na máquina (peck deck inverso) o tronco fica fixo e dá para ir até a falha com segurança; livre exige mais estabilização.",
 "Crucifixo inverso na máquina|Crucifixo inverso na máquina (Peck Deck inverso)|Crucifixo inverso com halteres|Crucifixo inverso na polia|Crucifixo inverso na polia cruzada|Crucifixo inverso no banco inclinado|Crucifixo inverso com halteres no banco inclinado|Crucifixo inverso com halteres em pé"],

["rosca-direta","Rosca direta","ter","Bíceps","curl",
 "Bíceps braquial — cabeça curta e longa (o 'muque' inteiro)",
 "Braquial;Braquiorradial (antebraço)",
 "Deltoide anterior (cotovelo parado);Core (não balançar)",
 "Flexão do cotovelo com supinação","Sagital",
 "Em pé, cotovelos colados ao corpo, pegada supinada|Suba a barra girando levemente os punhos para fora, soltando o ar|Aperte o bíceps 1s no topo sem adiantar os cotovelos|Desça em 2–3s até quase estender, inspirando",
 "Balançar o tronco para lançar a barra;Cotovelos indo para a frente no topo (ombro rouba);Descer só até a metade",
 "Cotovelo é dobradiça, não trilho: se ele se mexe, outro músculo está pagando a conta.",
 "Barra W alivia o punho; halteres permitem supinar durante a subida; na polia a tensão não some embaixo.",
 "Rosca direta com barra/W|Rosca direta W|Rosca direta com halteres|Rosca direta com halteres em pé|Rosca direta na polia baixa|Rosca direta na polia baixa com barra|Rosca direta na máquina articulada|Rosca direta com halteres sentado"],

["rosca-scott","Rosca Scott","ter qui","Bíceps","scott",
 "Bíceps braquial — cabeça curta (parte de dentro, o 'pico' visto de frente)",
 "Braquial (bem recrutado com o braço apoiado)",
 "Deltoide (quase nada: o banco trava o braço — é o ponto do exercício)",
 "Flexão do cotovelo com ombro flexionado e apoiado","Sagital",
 "Axilas encaixadas no topo do banco Scott, braços apoiados por inteiro|Desça até quase estender, sem travar o cotovelo, inspirando|Suba apertando o bíceps, soltando o ar, sem tirar o cotovelo do apoio|Pare antes de o antebraço ficar vertical e perder tensão",
 "Estender o cotovelo por completo com carga pesada (risco para o tendão);Levantar o glúteo do banco para ajudar;Descer rápido demais na parte alongada",
 "O Scott tira o ombro da jogada: por isso a carga é menor e o bíceps queima mais. Respeite a descida lenta.",
 "Banco Scott alonga menos que a rosca inclinada; inclinada mira a cabeça longa, Scott mira a curta — por isso os dois se completam na semana.",
 "Rosca Scott na máquina|Rosca Scott na máquina articulada|Rosca Scott com barra W|Rosca Scott com halteres|Rosca Scott unilateral com halter"],
];
RAW.push(
["leg-press-45","Leg press 45°","qua","Pernas","leg-press",
 "Quadríceps (frente da coxa — reto femoral, vasto lateral, medial e intermédio);Glúteo máximo",
 "Isquiotibiais (posterior de coxa);Adutores",
 "Core (lombar colada no encosto);Panturrilha (pé firme na plataforma)",
 "Extensão do joelho + extensão do quadril","Sagital",
 "Pés na largura dos ombros, no meio da plataforma, pontas levemente para fora|Desça controlando até a coxa quase tocar o tronco, inspirando, sem a lombar descolar|Joelhos alinhados com as pontas dos pés durante todo o caminho|Empurre pela plataforma inteira (calcanhar e ponta), soltando o ar, sem travar o joelho no topo",
 "Descer até a lombar arredondar e sair do encosto;Joelhos caindo para dentro;Travar os joelhos com força no topo e descansar",
 "Amplitude manda: descer até onde a lombar fica colada vale mais que carga com movimento curto.",
 "Pés altos na plataforma = mais glúteo e posterior; pés baixos = mais quadríceps. Unilateral corrige diferença entre as pernas.",
 "Leg press|Leg press horizontal (Máquina)|Leg press unilateral"],

["stiff","Stiff","qua","Pernas","hinge",
 "Isquiotibiais (posterior de coxa);Glúteo máximo",
 "Eretores da espinha (seguram a coluna neutra)",
 "Core;Latíssimo do dorso (barra colada nas pernas);Antebraço (pegada)",
 "Extensão do quadril (dobradiça) com joelho quase estendido","Sagital",
 "Pés na largura do quadril, joelhos semiflexionados e travados assim|Empurre o quadril para trás como fechar uma porta com o bumbum|Barra deslizando colada nas coxas, desça até sentir o posterior alongar, inspirando|Volte empurrando o quadril para a frente e apertando o glúteo, soltando o ar",
 "Dobrar os joelhos e transformar em agachamento;Arredondar a lombar para descer mais;Barra longe das pernas, sobrecarregando a lombar",
 "O stiff é dobradiça, não agachamento: quem se mexe é o quadril, a coluna só acompanha reta.",
 "Joelhos mais flexionados (levantamento romeno) alonga menos o posterior e permite mais carga; pernas retas alonga ao máximo com menos carga.",
 "Stiff com barra|Stiff com halteres|Stiff com halteres ou barra"],

["cadeira-extensora","Cadeira extensora","qua","Pernas","knee-ext",
 "Quadríceps — com ênfase no reto femoral e vasto medial (a 'gota' perto do joelho)",
 "— (isolador: só o quadríceps trabalha)",
 "Quadril e tronco fixos no banco (segure nas alças)",
 "Extensão do joelho","Sagital",
 "Joelho alinhado com o eixo da máquina, rolo logo acima do tornozelo|Estenda até travar levemente, soltando o ar, e segure 1s apertando a coxa|Desça em 2–3s até quase o fim do curso, inspirando|Não deixe as placas baterem entre repetições",
 "Chutar o peso com embalo;Levantar o glúteo do banco;Amplitude curta para usar mais carga",
 "Segurar 1s no topo com a coxa dura vale mais que 20 kg a mais balançando.",
 "Ponta do pé para dentro/fora muda pouco; o que muda é amplitude e pausa no topo. Ótimo para finalizar o quadríceps sem cansar a lombar.",
 "Extensora|Cadeira extensora unilateral"],

["mesa-flexora","Mesa flexora","qua","Pernas","knee-flex",
 "Isquiotibiais (posterior de coxa — bíceps femoral, semitendinoso, semimembranoso)",
 "Gastrocnêmio (panturrilha, ajuda a flexionar o joelho)",
 "Glúteos (quadril colado no banco);Core",
 "Flexão do joelho","Sagital",
 "Deitado de bruços, joelho logo fora da borda do banco, rolo nos calcanhares|Flexione levando os calcanhares rumo ao glúteo, soltando o ar|Segure 1s no topo apertando o posterior|Desça em 2–3s até quase estender, inspirando, sem soltar o peso",
 "Levantar o quadril do banco para 'ajudar';Usar embalo e bater as placas;Parar no meio do caminho",
 "Quadril colado no banco é a regra de ouro: se ele sobe, a lombar entrou e o posterior saiu.",
 "Sentado (cadeira flexora) o posterior fica mais alongado; deitado, mais encurtado. Os dois se complementam.",
 "Mesa flexora deitada|Flexora deitada"],

["panturrilha-em-pe","Panturrilha em pé","qua","Pernas","calf",
 "Gastrocnêmio (a parte visível, de duas cabeças, da panturrilha)",
 "Sóleo (por baixo do gastrocnêmio)",
 "Core e tornozelo (equilíbrio);Quadríceps (joelho estendido)",
 "Flexão plantar do tornozelo","Sagital",
 "Pontas dos pés no degrau/plataforma, calcanhares livres|Desça até alongar bem a panturrilha e pause 1–2s embaixo, inspirando|Suba o mais alto que der, soltando o ar, e segure 1s no topo|Joelhos estendidos o tempo todo, sem quicar",
 "Quicar usando o tendão de Aquiles como mola;Amplitude curta, só o meio do movimento;Dobrar os joelhos e passar o trabalho para o sóleo",
 "Pausa embaixo mata o efeito mola do tendão: é aí que o músculo é obrigado a trabalhar de verdade.",
 "Joelho estendido = gastrocnêmio; joelho flexionado (sentado) = sóleo. Panturrilha precisa dos dois ângulos na semana.",
 "Panturrilha em pé na máquina|Panturrilha no leg press ou em pé|Panturrilha unilateral com halter|Panturrilha unilateral com halter em degrau"],

["elevacao-de-pernas","Elevação de pernas","qua","Abdômen","leg-raise",
 "Reto abdominal (principalmente a porção inferior);Iliopsoas (flexor do quadril)",
 "Oblíquos;Reto femoral",
 "Antebraço e pegada (suspenso);Latíssimo (ombros longe das orelhas)",
 "Flexão do quadril + retroversão pélvica no final","Sagital",
 "Suspenso na barra ou apoiado nas paralelas, corpo parado|Suba as pernas sem balançar, soltando o ar|No topo, enrole a pelve para cima (o 'extra' que pega o abdômen de verdade)|Desça devagar até estender, inspirando, sem deixar o corpo embalar",
 "Balançar o corpo e usar embalo;Subir só com o flexor do quadril, sem enrolar a pelve;Descer rápido e perder o controle",
 "Se a pelve não enrola no final, foi treino de flexor de quadril, não de abdômen.",
 "Joelhos flexionados facilita; pernas retas e tocando a barra é o nível avançado. No banco inclinado, a gravidade ajuda a dosar.",
 "Elevação de pernas suspensa na barra|Elevação de pernas suspensa ou paralela|Elevação de pernas na paralela"],

["desenvolvimento-halteres","Desenvolvimento com halteres","qui","Ombros","press-overhead",
 "Deltoide anterior e médio;Tríceps braquial",
 "Trapézio superior;Serrátil anterior",
 "Manguito rotador (cada braço se estabiliza sozinho);Core",
 "Flexão/abdução do ombro + extensão do cotovelo","Frontal/sagital",
 "Sentado com encosto quase vertical, halteres na altura das orelhas|Cotovelos levemente à frente do corpo, punhos retos|Empurre para cima até quase encostar os halteres, soltando o ar|Desça controlando até a altura das orelhas, inspirando, sem relaxar embaixo",
 "Arquear a lombar para empurrar mais peso;Descer os halteres abaixo da linha do queixo sem controle;Bater os halteres no topo e perder tensão",
 "Halteres corrigem o lado mais fraco: se um braço atrasa, é ele que manda na carga.",
 "Banco a 75° mistura um pouco de peitoral superior; a 90° isola mais o ombro. Barra permite mais carga, halteres mais amplitude.",
 "Desenvolvimento com halteres no banco 75°|Desenvolvimento halteres sentado"],

["elevacao-lateral-polia","Elevação lateral na polia","qui","Ombros","cable-lateral",
 "Deltoide médio (lateral)",
 "Trapézio superior (final da subida);Supraespinhal",
 "Core (não inclinar o tronco);Antebraço (pegada na alça)",
 "Abdução do ombro","Frontal",
 "Polia baixa, cabo passando por trás ou pela frente do corpo|Comece com o braço cruzando levemente à frente da coxa (alongamento extra)|Suba liderando pelo cotovelo até a altura do ombro, soltando o ar|Desça em 2–3s resistindo ao cabo, inspirando, sem deixar a placa bater",
 "Inclinar o tronco para longe e roubar com o corpo;Subir acima do ombro e chamar o trapézio;Soltar a descida sem controle",
 "A polia puxa desde o primeiro centímetro — diferente do haltere, que só pesa no topo. Por isso queima mais com menos carga.",
 "Cabo por trás do corpo alonga mais o deltoide; pela frente é mais confortável para o ombro. Unilateral corrige assimetria.",
 "Elevação lateral na polia baixa (cabo)|Elevação lateral na polia (por trás)|Elevação lateral na polia pela frente"],

["face-pull","Face pull","qui","Ombros","face-pull",
 "Deltoide posterior;Trapézio médio e romboides",
 "Manguito rotador (rotação externa);Trapézio inferior",
 "Core e glúteos (não inclinar para trás);Antebraço",
 "Abdução horizontal do ombro + rotação externa","Transversal",
 "Polia na altura do rosto, corda com pegada neutra, polegares para você|Puxe a corda rumo à testa, cotovelos altos e abertos, soltando o ar|No final, gire os punhos para fora, como mostrar o bíceps de costas|Volte devagar até os braços estenderem, inspirando, sem o tronco ir junto",
 "Puxar para o peito com cotovelos baixos (vira remada);Usar carga pesada e inclinar o corpo para trás;Não fazer a rotação externa no final",
 "Face pull é o 'antídoto' do supino: fortalece tudo que o empurrar negligencia. Carga leve, técnica perfeita.",
 "Polia mais alta mira mais trapézio; na altura do rosto, mais deltoide posterior e manguito.",
 "Face pull na polia|Face pull na polia com corda|Face pull com elástico (Superband)"],

["encolhimento-halteres","Encolhimento com halteres","qui","Trapézio","shrug",
 "Trapézio superior (o 'capuz' entre pescoço e ombros)",
 "Levantador da escápula",
 "Antebraço (pegada — costuma ser o limite);Core",
 "Elevação escapular","Frontal",
 "Halteres ao lado do corpo, braços estendidos e travados|Suba os ombros rumo às orelhas, soltando o ar, sem dobrar os cotovelos|Segure 1–2s no topo apertando o trapézio|Desça devagar até alongar, inspirando, sem soltar de uma vez",
 "Girar os ombros em círculo (não ajuda e irrita a articulação);Dobrar os cotovelos e virar rosca;Usar embalo das pernas",
 "O movimento é só para cima e para baixo, como dizer 'não sei' com os ombros. Simples assim.",
 "Na polia/barra pela frente o trapézio trabalha com o tronco levemente inclinado; halteres ao lado são a posição mais natural.",
 "Encolhimento com barra|Encolhimento no Smith|Encolhimento na polia baixa com barra|Encolhimento com barra pela frente"],

["rosca-martelo","Rosca martelo","qui","Bíceps","hammer",
 "Braquial (o músculo por baixo do bíceps, que empurra o bíceps para cima);Braquiorradial (antebraço)",
 "Bíceps braquial — cabeça longa",
 "Deltoide anterior (cotovelo parado);Core",
 "Flexão do cotovelo com pegada neutra","Sagital",
 "Halteres ao lado do corpo, palmas viradas uma para a outra (neutra)|Suba mantendo a pegada neutra o tempo todo, soltando o ar|Aperte no topo sem adiantar os cotovelos|Desça em 2–3s até quase estender, inspirando",
 "Girar o punho e transformar em rosca direta;Balançar o tronco;Cotovelos indo para a frente",
 "O braquial não aparece, mas faz o braço parecer maior de lado. Martelo é o exercício dele.",
 "Cross-body (cruzando para o peito oposto) recruta ainda mais o braquiorradial; na polia com corda, tensão constante.",
 "Rosca martelo na polia com corda|Rosca martelo cross-body|Rosca martelo cross-body com halteres|Rosca martelo com halteres tradicional|Rosca martelo no banco Scott"],

["triceps-coice","Tríceps coice","qui","Tríceps","kickback",
 "Tríceps braquial — cabeça lateral e medial (contração máxima no final)",
 "Tríceps — cabeça longa",
 "Deltoide posterior (segura o braço para trás);Core (tronco inclinado estável)",
 "Extensão do cotovelo com ombro estendido","Sagital",
 "Tronco inclinado, braço colado ao corpo e cotovelo apontando para trás|Estenda o cotovelo até o braço ficar reto, soltando o ar|Segure 1–2s no topo apertando o tríceps — é o ponto do exercício|Volte devagar até o antebraço ficar vertical, inspirando, sem mover o ombro",
 "Balançar o braço inteiro a partir do ombro;Usar carga pesada e encurtar o movimento;Não segurar a contração no final",
 "Coice é exercício de contração, não de carga: leve, último do treino, apertando cada repetição.",
 "Na polia a tensão existe desde o início; com halter, só no final — por isso a pausa no topo é obrigatória com halter.",
 "Tríceps coice com halter|Tríceps coice na polia|Coice"],

["remada-cavalinho","Remada cavalinho","sex","Costas","tbar-row",
 "Latíssimo do dorso;Trapézio médio e romboides (espessura)",
 "Deltoide posterior;Bíceps braquial",
 "Eretores da espinha e glúteos (posição inclinada);Core",
 "Extensão do ombro + retração escapular","Sagital",
 "Peito apoiado ou tronco inclinado sobre a barra, pegada neutra|Puxe a barra rumo ao umbigo, cotovelos para trás e colados, soltando o ar|Aperte as escápulas 1s no topo|Desça controlando até alongar as dorsais, inspirando, sem arredondar a lombar",
 "Levantar o tronco a cada repetição;Encurtar a amplitude embaixo;Puxar com os braços sem juntar as escápulas",
 "Pense em cotoveladas para trás, não em puxar com as mãos: as costas fazem, os braços só seguram.",
 "Apoio no peito tira a lombar da equação e deixa ir mais pesado; livre exige mais estabilização do tronco.",
 "Remada cavalinho apoiada|T-bar row"],

["supino-inclinado-30","Supino inclinado 30°","sex","Peito","press-incline",
 "Peitoral maior — feixe clavicular (parte alta, com foco no alongamento)",
 "Deltoide anterior;Tríceps braquial",
 "Manguito rotador;Escápulas fixas no banco;Core",
 "Flexão horizontal do ombro + extensão do cotovelo","Sagital/transversal",
 "Banco exatamente a 30° — nem mais, nem menos|Desça os halteres/barra até a linha da clavícula, em 2–3s, inspirando|Pausa breve embaixo sentindo o peito alto alongar|Empurre soltando o ar, convergindo levemente no topo",
 "Subir o banco para 45° e virar treino de ombro;Descer a barra no pescoço;Cotovelos abertos a 90°",
 "30° é o ponto doce do peito superior: acima disso o ombro assume, abaixo o peito médio domina.",
 "Alternar com a remada cavalinho (antagonistas) descansa um grupo enquanto o outro trabalha — dá para manter a carga nos dois.",
 "Supino inclinado 30° com halteres|Supino inclinado trinta graus"],

["remada-baixa-triangulo","Remada baixa com triângulo","sex","Costas","row-cable",
 "Latíssimo do dorso (parte média/baixa);Trapézio médio e romboides",
 "Deltoide posterior;Bíceps braquial (pegada neutra ajuda)",
 "Eretores da espinha (tronco parado);Core",
 "Extensão do ombro + retração escapular","Sagital",
 "Sentado, joelhos semiflexionados, tronco vertical e peito aberto|Comece alongando as dorsais, braços estendidos à frente|Puxe o triângulo até o umbigo, cotovelos para trás, soltando o ar|Volte devagar até alongar de novo, inspirando, sem balançar o tronco",
 "Balançar o tronco para frente e para trás usando embalo;Encolher os ombros rumo às orelhas;Puxar para o peito com cotovelos abertos sem intenção",
 "Tronco é poste, não gangorra: se ele balança, a carga está pesada demais para as costas.",
 "Triângulo (neutra) = mais dorsal; barra aberta pronada = mais trapézio e deltoide posterior.",
 "Remada baixa|Remada baixa triângulo|Remada sentada triângulo"],

["puxada-supinada","Puxada supinada","sex","Costas","pulldown-sup",
 "Latíssimo do dorso (ênfase na parte baixa, perto da cintura);Bíceps braquial",
 "Redondo maior;Trapézio inferior",
 "Core;Antebraço (pegada supinada)",
 "Adução/extensão do ombro + flexão do cotovelo","Frontal/sagital",
 "Pegada supinada na largura dos ombros, peito estufado|Puxe a barra até a parte alta do peito, cotovelos para baixo e para trás, soltando o ar|Aperte as dorsais 1s embaixo|Suba controlando até alongar por completo, inspirando",
 "Inclinar o tronco demais para trás e virar remada;Não alongar em cima;Usar embalo do corpo",
 "Supinada é a puxada que mais deixa sentir a dorsal 'descendo' até a cintura — e ainda treina bíceps junto.",
 "Supinada = mais bíceps e dorsal baixa; aberta pronada = mais largura e redondo maior. As duas na semana se completam.",
 "Puxada supinada (pegada inversa)|Puxada supinada na máquina articulada|Puxada pegada inversa"],

["crossover-polia-alta","Crossover na polia alta","sex","Peito","fly-high",
 "Peitoral maior — feixe esternocostal e abdominal (parte média/baixa)",
 "Deltoide anterior;Serrátil anterior",
 "Core (não girar nem inclinar demais);Manguito rotador",
 "Flexão horizontal do ombro (de cima para baixo)","Transversal",
 "Polias no alto, um passo à frente, tronco levemente inclinado|Cotovelos semiflexionados e travados|Desça as mãos em arco até se cruzarem à frente do quadril, soltando o ar|Volte devagar sentindo o peito alongar, inspirando, sem deixar o cabo puxar os ombros para trás",
 "Dobrar o cotovelo e transformar em empurrar;Inclinar o tronco e usar o peso do corpo;Parar antes de cruzar as mãos e perder a contração",
 "Cruzar uma mão sobre a outra no final é o que aperta a parte interna do peito.",
 "Polia alta mira a parte baixa do peito; baixa mira a alta. Trocar a altura troca o alvo sem trocar o exercício.",
 "Crossover polia alta|Crucifixo na polia alta|Crossover na polia média"],

["abdominal-polia","Abdominal na polia","sex","Abdômen","crunch",
 "Reto abdominal (porção superior e média)",
 "Oblíquos;Serrátil anterior",
 "Quadril fixo (glúteos);Pescoço neutro (mãos seguram a corda, não puxam a cabeça)",
 "Flexão da coluna (enrolar o tronco)","Sagital",
 "Ajoelhado de frente para a polia alta, corda ao lado da cabeça|Quadril parado: quem se mexe é a coluna, enrolando vértebra por vértebra|Desça até os cotovelos rumo às coxas, soltando todo o ar|Aperte o abdômen 1s e volte devagar, inspirando, sem sentar nos calcanhares",
 "Dobrar só o quadril (vira reverência, abdômen não trabalha);Puxar a cabeça com as mãos;Usar carga tão pesada que o corpo inteiro desce junto",
 "Imagine enrolar uma toalha: o abdômen encurta, o quadril não dobra. Essa é a diferença entre treinar abdômen e treinar flexor de quadril.",
 "É dos poucos exercícios de abdômen com carga progressiva fácil — dá para ficar forte nele como qualquer outro músculo.",
 "Abdominal na polia alta com corda|Abdominal na polia com corda|Abdominal ajoelhado na polia"],

["rosca-inclinada","Rosca inclinada","sex","Bíceps","incline-curl",
 "Bíceps braquial — cabeça longa (a que forma o pico, bem alongada aqui)",
 "Braquial",
 "Deltoide anterior (braço atrás do corpo, parado);Core",
 "Flexão do cotovelo com ombro estendido (braço atrás)","Sagital",
 "Banco inclinado a 45–60°, braços pendurados atrás do corpo|Suba os halteres sem adiantar os cotovelos, soltando o ar|No topo, gire os punhos para fora (supinação) e aperte|Desça em 2–3s até alongar por completo, inspirando — a parte de baixo é o tesouro",
 "Adiantar os cotovelos e tirar o alongamento;Usar carga pesada e balançar;Descer só até a metade",
 "É a rosca que mais alonga o bíceps: carga menor, alongamento maior, pico trabalhando de verdade.",
 "Inclinada (alongada, cabeça longa) + Scott (encurtada, cabeça curta) = bíceps treinado nos dois extremos na mesma semana.",
 "Rosca inclinada simultânea|Rosca inclinada com halteres"],

["triceps-frances","Tríceps francês","sex","Tríceps","triceps-over",
 "Tríceps braquial — cabeça longa (alongada com o braço acima da cabeça)",
 "Tríceps — cabeças lateral e medial",
 "Deltoide (braço elevado e parado);Core (não arquear a lombar)",
 "Extensão do cotovelo com ombro flexionado","Sagital",
 "Halter ou corda atrás da cabeça, cotovelos apontando para a frente|Desça devagar até alongar bem atrás da cabeça, inspirando|Estenda os cotovelos até travar levemente, soltando o ar|Cotovelos parados o tempo todo — só o antebraço se mexe",
 "Cotovelos abrindo para os lados;Mover o ombro junto;Descer pouco e perder o alongamento da cabeça longa",
 "Sexta ele entra leve, sem falha: é o toque na cabeça longa para complementar o sábado, não para destruir o tríceps.",
 "Com corda na polia a tensão é constante; com halter, o alongamento embaixo é maior. Os dois miram a mesma cabeça longa.",
 "Tríceps francês com halter|Tríceps francês com halteres|Tríceps francês unilateral|Tríceps francês unilateral com halter|Tríceps francês com duas mãos"]
);

/* ---------- normalização e casamento nome -> mapa ---------- */
function mmNorm(s){
  return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/°/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
}
var MAPS = RAW.map(function(r){
  return { id:r[0], name:r[1], days:r[2].split(' '), group:r[3], pattern:r[4],
    primary:r[5].split(';'), secondary:r[6].split(';'), stabilizers:r[7].split(';'),
    joint:r[8], plane:r[9], steps:r[10].split('|'), errors:r[11].split(';'),
    tip:r[12], change:r[13], aliases:(r[14]||'').split('|').filter(Boolean) };
});
var BY_KEY = {};
MAPS.forEach(function(m){
  BY_KEY[mmNorm(m.name)] = m; BY_KEY[m.id] = m;
  m.aliases.forEach(function(a){ if(!BY_KEY[mmNorm(a)]) BY_KEY[mmNorm(a)] = m; });
});
function findMindMap(name){
  if(!name) return null;
  var n = mmNorm(name);
  if(BY_KEY[n]) return BY_KEY[n];
  /* casamento parcial seguro: nome do plano contém o nome do mapa ou vice-versa,
     exigindo pelo menos 2 palavras para não casar genérico demais */
  var best = null;
  MAPS.forEach(function(m){
    [m.name].concat(m.aliases).forEach(function(c){
      var cn = mmNorm(c);
      if(cn.split(' ').length >= 2 && (n.indexOf(cn) !== -1 || cn.indexOf(n) !== -1)){
        if(!best || cn.length > best.len) best = { map:m, len:cn.length };
      }
    });
  });
  return best ? best.map : null;
}
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

/* ---------- cenas SVG próprias por padrão de movimento ----------
   Figura lateral esquemática + equipamento. Grupo .mm-anim gira/desloca
   em loop (CSS); .mm-primary acende na contração, .mm-secondary mais fraco.
   Rótulos grandes (15px no viewBox) com linha-guia até a âncora do padrão. */
var ANCHOR = { /* [primX,primY, secX,secY] no viewBox 360x240 */
  'press-incline':[168,118,205,150],'press-flat':[168,128,205,158],'press-overhead':[180,96,214,66],
  'fly-low':[172,112,206,140],'fly-high':[172,124,206,150],'lateral':[196,104,180,84],
  'cable-lateral':[196,104,180,84],'triceps-over':[206,92,188,120],'pushdown':[212,128,196,104],
  'kickback':[150,118,182,104],'pulldown':[178,128,214,140],'pulldown-sup':[178,132,214,150],
  'pulldown-uni':[178,128,214,146],'row-bent':[176,104,150,84],'tbar-row':[176,104,150,84],
  'row-cable':[176,118,150,98],'rear-delt':[150,96,176,84],'face-pull':[150,96,176,80],
  'curl':[214,138,196,112],'hammer':[196,128,222,152],'scott':[214,140,196,116],
  'incline-curl':[150,146,182,120],'leg-press':[196,128,150,104],'hinge':[158,132,196,104],
  'knee-ext':[196,150,168,128],'knee-flex':[168,150,196,128],'calf':[196,196,180,168],
  'leg-raise':[176,140,206,112],'shrug':[180,84,206,104],'crunch':[176,132,150,108]
};
function limb(x1,y1,x2,y2,x3,y3,cls,w){
  return '<polyline class="'+(cls||'')+'" points="'+x1+','+y1+' '+x2+','+y2+' '+x3+','+y3+'" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+(w||13)+'"/>';
}
function scene(m){
  var p = m.pattern, s = '';
  var skin='class="mm-body"', prim='class="mm-primary"', sec='class="mm-secondary"', equip='class="mm-equip"';
  function head(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="17" '+skin+'/>'; }
  function torso(x1,y1,x2,y2){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" '+skin+' stroke-width="20" stroke-linecap="round"/>'; }
  function db(x,y){ return '<g '+equip+'><rect x="'+(x-16)+'" y="'+(y-6)+'" width="32" height="12" rx="4"/><rect x="'+(x-20)+'" y="'+(y-13)+'" width="9" height="26" rx="3"/><rect x="'+(x+11)+'" y="'+(y-13)+'" width="9" height="26" rx="3"/></g>'; }
  function cable(x1,y1,x2,y2){ return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="mm-cable"/>'; }
  function pulley(x,y){ return '<circle cx="'+x+'" cy="'+y+'" r="11" '+equip+'/><line x1="'+x+'" y1="18" x2="'+x+'" y2="'+(y-11)+'" class="mm-cable"/>'; }
  function bench(x,y,ang){ return '<g transform="rotate('+ang+' '+x+' '+y+')"><rect x="'+(x-78)+'" y="'+y+'" width="156" height="13" rx="6" '+equip+'/></g><line x1="'+(x-40)+'" y1="'+(y+16)+'" x2="'+(x-52)+'" y2="216" class="mm-frame"/><line x1="'+(x+44)+'" y1="'+(y+16)+'" x2="'+(x+56)+'" y2="216" class="mm-frame"/>'; }
  function arrow(x1,y1,x2,y2){ return '<defs><marker id="mmah-'+m.id+'" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L7,3 L0,6 z" class="mm-arrowhead"/></marker></defs><line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" class="mm-arrow" marker-end="url(#mmah-'+m.id+')"/>'; }
  var floor = '<line x1="14" y1="218" x2="346" y2="218" class="mm-floor"/>';

  if(p==='press-incline'||p==='press-flat'){
    var ang = p==='press-incline' ? -28 : 0, hy = p==='press-incline' ? 84 : 104;
    s += bench(168,168,ang) + head(104,hy+16) + torso(122,hy+30,196,158)
      + limb(196,158,232,178,238,214,skin,15)
      + '<g class="mm-anim mm-anim-press">'+limb(150,hy+34,186,hy+8,196,hy-30,sec)+db(198,hy-36)+'</g>'
      + '<ellipse cx="160" cy="'+(hy+40)+'" rx="26" ry="15" '+prim+' transform="rotate(-24 160 '+(hy+40)+')"/>'
      + arrow(238,hy+6,238,hy-34);
  } else if(p==='press-overhead'){
    s += head(180,74) + torso(180,92,180,156) + limb(180,156,164,190,162,216,skin,15) + limb(180,156,198,190,202,216,skin,15)
      + '<g class="mm-anim mm-anim-press">'+limb(180,104,214,92,220,56,sec)+db(222,48)+'</g>'
      + '<circle cx="196" cy="98" r="15" '+prim+'/><ellipse cx="206" cy="72" rx="10" ry="17" '+sec+'/>' + arrow(252,96,252,52);
  } else if(p==='fly-low'||p==='fly-high'){
    var py = p==='fly-low' ? 204 : 40, hy2 = p==='fly-low' ? 96 : 150;
    s += pulley(316,py) + head(158,66) + torso(162,84,172,152) + limb(172,152,150,188,146,216,skin,15) + limb(172,152,196,186,204,216,skin,15)
      + cable(316,py,238,hy2)
      + '<g class="mm-anim mm-anim-fly">'+limb(168,100,206,hy2-6,238,hy2,sec)+'</g>'
      + '<ellipse cx="172" cy="116" rx="24" ry="15" '+prim+'/>' + arrow(250,hy2+26,224,hy2-16);
  } else if(p==='lateral'||p==='cable-lateral'){
    s += head(172,62) + torso(174,80,178,150) + limb(178,150,158,188,154,216,skin,15) + limb(178,150,200,188,206,216,skin,15)
      + (p==='cable-lateral' ? pulley(306,206)+cable(306,206,240,116) : '')
      + '<g class="mm-anim mm-anim-lat">'+limb(176,94,214,108,242,118,sec)+(p==='lateral'?db(248,120):'<circle cx="242" cy="118" r="8" '+equip+'/>')+'</g>'
      + '<circle cx="194" cy="98" r="16" '+prim+'/>' + arrow(258,150,262,104);
  } else if(p==='triceps-over'){
    s += pulley(300,44) + cable(300,44,222,66) + head(168,72) + torso(170,90,178,154) + limb(178,154,156,190,152,216,skin,15) + limb(178,154,202,188,208,216,skin,15)
      + '<g class="mm-anim mm-anim-ext">'+limb(172,98,196,66,222,66,prim)+'</g>'
      + '<ellipse cx="192" cy="84" rx="11" ry="18" '+prim+' transform="rotate(28 192 84)"/>' + arrow(240,96,238,58);
  } else if(p==='pushdown'){
    s += pulley(286,42) + cable(286,42,232,128) + head(164,64) + torso(166,82,174,150) + limb(174,150,152,188,148,216,skin,15) + limb(174,150,198,186,206,216,skin,15)
      + limb(168,96,196,122,196,124,skin)
      + '<g class="mm-anim mm-anim-pushdown">'+limb(196,122,216,142,232,128,prim)+'</g>'
      + '<ellipse cx="202" cy="118" rx="17" ry="11" '+prim+' transform="rotate(38 202 118)"/>' + arrow(252,104,250,146);
  } else if(p==='kickback'){
    s += bench(150,176,0) + head(112,92) + torso(128,104,196,132) + limb(196,132,214,176,212,216,skin,15) + limb(140,112,150,150,146,176,skin)
      + limb(150,116,182,112,184,114,skin)
      + '<g class="mm-anim mm-anim-kick">'+limb(182,112,206,124,232,118,prim)+db(240,116)+'</g>'
      + '<ellipse cx="196" cy="112" rx="18" ry="10" '+prim+'/>' + arrow(238,142,262,126);
  } else if(p==='pulldown'||p==='pulldown-sup'||p==='pulldown-uni'){
    s += '<rect x="118" y="26" width="170" height="12" rx="6" '+equip+'/>'+cable(252,38,238,86)
      + '<rect x="206" y="78" width="70" height="11" rx="5" '+equip+'/>'
      + head(172,86) + torso(174,104,178,158) + limb(178,158,214,168,222,200,skin,15) + '<rect x="140" y="162" width="96" height="12" rx="6" '+equip+'/>'
      + '<g class="mm-anim mm-anim-pull">'+limb(176,112,212,100,238,86,sec)+'</g>'
      + '<path d="M158 108 Q196 118 188 158 Q168 150 158 108" '+prim+'/>' + arrow(286,58,284,104);
  } else if(p==='row-bent'||p==='tbar-row'||p==='row-cable'){
    if(p==='row-cable'){ s += pulley(312,150)+cable(312,150,238,132)+'<rect x="120" y="168" width="90" height="12" rx="6" '+equip+'/>'; }
    if(p==='tbar-row'){ s += '<line x1="316" y1="212" x2="232" y2="140" class="mm-bar"/><circle cx="316" cy="212" r="14" '+equip+'/><circle cx="252" cy="156" r="20" '+equip+'/>'; }
    s += head(116,84) + torso(132,94,204,128) + limb(204,128,220,174,218,216,skin,15) + limb(204,128,188,176,182,216,skin,15)
      + '<g class="mm-anim mm-anim-row">'+limb(146,102,196,128,234,134,sec)+(p==='row-bent'?db(242,138):'')+'</g>'
      + '<path d="M140 92 Q184 96 196 128 Q160 128 140 92" '+prim+'/>' + arrow(262,162,232,140);
  } else if(p==='rear-delt'||p==='face-pull'){
    if(p==='face-pull') s += pulley(308,78)+cable(308,78,240,84);
    s += head(150,72) + torso(156,90,182,148) + limb(182,148,162,188,158,216,skin,15) + limb(182,148,206,186,212,216,skin,15)
      + '<g class="mm-anim mm-anim-rear">'+limb(162,100,204,90,240,84,sec)+(p==='rear-delt'?db(248,82):'')+'</g>'
      + '<circle cx="156" cy="98" r="16" '+prim+'/><ellipse cx="182" cy="88" rx="20" ry="11" '+sec+'/>' + arrow(254,116,240,84);
  } else if(p==='curl'||p==='hammer'||p==='scott'||p==='incline-curl'){
    if(p==='scott') s += '<path d="M196 216 L196 140 L262 108 L262 216 Z" '+equip+' opacity=".55"/>';
    if(p==='incline-curl') s += bench(168,168,-42);
    var hx = p==='incline-curl' ? 128 : 172, hy3 = p==='incline-curl' ? 78 : 62;
    s += head(hx,hy3) + torso(hx+2,hy3+18,hx+8,150) + limb(hx+8,150,hx-14,188,hx-18,216,skin,15) + limb(hx+8,150,hx+30,188,hx+36,216,skin,15)
      + limb(hx+4,hy3+34,hx+24,124,hx+26,126,skin)
      + '<g class="mm-anim mm-anim-curl">'+limb(hx+24,124,hx+52,140,hx+66,116,prim)+db(hx+72,110)+'</g>'
      + '<ellipse cx="'+(hx+38)+'" cy="128" rx="12" ry="19" '+prim+' transform="rotate(-24 '+(hx+38)+' 128)"/>' + arrow(hx+96,150,hx+88,104);
  } else if(p==='leg-press'){
    s += '<g transform="rotate(-38 250 110)"><rect x="238" y="34" width="26" height="152" rx="10" '+equip+'/></g>'
      + '<path d="M84 216 L150 128 L196 150 L150 216 Z" '+equip+' opacity=".5"/>'
      + head(112,112) + torso(124,126,158,162)
      + '<g class="mm-anim mm-anim-legpress">'+limb(158,162,206,118,246,96,prim,19)+'</g>'
      + '<ellipse cx="196" cy="128" rx="30" ry="16" '+prim+' transform="rotate(-38 196 128)"/>'
      + '<ellipse cx="150" cy="150" rx="20" ry="13" '+sec+'/>' + arrow(282,150,258,104);
  } else if(p==='hinge'){
    s += head(112,80) + torso(128,90,202,124) + limb(202,124,208,172,206,216,skin,16) + limb(202,124,188,174,184,216,skin,16)
      + limb(142,98,176,140,196,178,sec) + '<line x1="150" y1="184" x2="244" y2="184" class="mm-bar"/><circle cx="158" cy="184" r="24" '+equip+'/><circle cx="236" cy="184" r="24" '+equip+'/>'
      + '<ellipse cx="186" cy="150" rx="13" ry="26" '+prim+' transform="rotate(8 186 150)"/><ellipse cx="204" cy="122" rx="19" ry="13" '+prim+'/>' + arrow(268,150,238,116);
  } else if(p==='knee-ext'||p==='knee-flex'){
    if(p==='knee-flex'){
      s += '<rect x="70" y="150" width="180" height="14" rx="7" '+equip+'/>'+head(92,128)+torso(108,138,196,146)
        + limb(196,146,238,150,240,152,skin,16)
        + '<g class="mm-anim mm-anim-kneeflex">'+limb(238,150,262,116,238,92,prim,15)+'<circle cx="236" cy="90" r="13" '+equip+'/>'+'</g>'
        + '<ellipse cx="222" cy="140" rx="26" ry="13" '+prim+'/>' + arrow(282,140,262,100);
    } else {
      s += '<rect x="96" y="158" width="96" height="14" rx="7" '+equip+'/><rect x="92" y="74" width="16" height="92" rx="7" '+equip+'/>'
        + head(126,64) + torso(128,82,140,150) + limb(140,150,196,154,198,156,skin,17)
        + '<g class="mm-anim mm-anim-kneeext">'+limb(196,154,238,158,262,140,prim,15)+'<circle cx="266" cy="138" r="13" '+equip+'/>'+'</g>'
        + '<ellipse cx="196" cy="142" rx="28" ry="14" '+prim+'/>' + arrow(286,176,282,132);
    }
  } else if(p==='calf'){
    s += '<rect x="128" y="204" width="120" height="14" rx="5" '+equip+'/>'
      + head(180,52) + torso(180,70,182,132) + limb(182,132,178,172,190,202,skin,16) + limb(182,132,198,172,210,202,skin,16)
      + '<ellipse cx="190" cy="168" rx="13" ry="22" '+prim+'/><ellipse cx="196" cy="192" rx="10" ry="14" '+sec+'/>'
      + '<g class="mm-anim mm-anim-calf"><path d="M176 204 L214 204 L222 216 L176 216 Z" '+equip+'/></g>' + arrow(258,196,258,158);
  } else if(p==='leg-raise'){
    s += '<line x1="96" y1="34" x2="300" y2="34" class="mm-bar"/><line x1="110" y1="34" x2="110" y2="216" class="mm-frame"/><line x1="286" y1="34" x2="286" y2="216" class="mm-frame"/>'
      + head(196,84) + torso(196,102,196,150) + limb(196,108,200,66,202,38,skin)
      + '<g class="mm-anim mm-anim-legraise">'+limb(196,150,232,176,272,168,sec,16)+'</g>'
      + '<ellipse cx="196" cy="132" rx="15" ry="22" '+prim+'/>' + arrow(292,196,288,150);
  } else if(p==='shrug'){
    s += head(180,58) + torso(180,76,182,148) + limb(182,148,160,188,156,216,skin,15) + limb(182,148,204,188,210,216,skin,15)
      + '<g class="mm-anim mm-anim-shrug">'+limb(176,90,150,128,146,164,sec)+db(144,172)+limb(186,90,214,128,218,164,sec)+db(220,172)+'</g>'
      + '<path d="M150 92 Q180 66 212 92 L196 104 Q180 92 164 104 Z" '+prim+'/>' + arrow(258,150,258,108);
  } else if(p==='crunch'){
    s += pulley(300,40) + cable(300,40,222,84) + '<rect x="120" y="204" width="130" height="12" rx="6" '+equip+'/>'
      + head(196,104) + '<g class="mm-anim mm-anim-crunch">'+torso(192,120,172,168)+'</g>'
      + limb(172,168,150,196,148,214,skin,15) + limb(172,168,204,194,210,214,skin,15)
      + limb(190,122,214,100,222,84,sec)
      + '<ellipse cx="182" cy="142" rx="15" ry="23" '+prim+' transform="rotate(18 182 142)"/>' + arrow(258,150,232,112);
  }
  /* rótulos com linha-guia: primário à esquerda, secundário à direita */
  var a = ANCHOR[p] || [180,120,214,140];
  function short(t){ return t.split('—')[0].split('(')[0].trim(); }
  var l1 = short(m.primary[0]), l2 = short(m.secondary[0]||'');
  function label(x,y,ax,ay,text,cls,anchor){
    return '<line x1="'+x+'" y1="'+y+'" x2="'+ax+'" y2="'+ay+'" class="mm-guide '+cls+'"/>'
      + '<circle cx="'+ax+'" cy="'+ay+'" r="4" class="mm-guide-dot '+cls+'"/>'
      + '<text x="'+x+'" y="'+(y-6)+'" text-anchor="'+anchor+'" class="mm-label '+cls+'">'+esc(text)+'</text>';
  }
  s += label(16,34,a[0],a[1],l1,'mm-lbl-primary','start');
  if(l2 && l2 !== '—') s += label(344,34,a[2],a[3],l2,'mm-lbl-secondary','end');
  return '<svg class="mm-svg" viewBox="0 0 360 240" role="img" aria-label="Ilustração animada: '+esc(m.name)+'">'+floor+s+'</svg>';
}

/* ---------- detalhe do mapa (modal próprio, reutilizável) ---------- */
var DAY_LABEL = { seg:'Segunda', ter:'Terça', qua:'Quarta', qui:'Quinta', sex:'Sexta' };
function section(cls, icon, title, body){
  return '<section class="mm-sec '+cls+'"><h4>'+icon+' '+title+'</h4>'+body+'</section>';
}
function list(items){ return '<ul>'+items.map(function(i){return '<li>'+esc(i)+'</li>';}).join('')+'</ul>'; }
function detailHTML(m){
  return '<div class="mm-detail">'
    + '<div class="mm-stage" data-mm-stage>'+scene(m)
    +   '<div class="mm-stage-bar">'
    +     '<button type="button" class="mm-ctl" data-mm-pause aria-label="Pausar ou retomar animação">⏸ Pausar</button>'
    +     '<button type="button" class="mm-ctl" data-mm-speed aria-label="Alternar velocidade da animação">🐢 Lento</button>'
    +     '<span class="mm-legend"><i class="mm-dot mm-dot-p"></i>Primário <i class="mm-dot mm-dot-s"></i>Secundário</span>'
    +   '</div></div>'
    + '<p class="mm-meta">'+m.days.map(function(d){return '<span class="mm-day mm-day-'+d+'">'+DAY_LABEL[d]+'</span>';}).join(' ')
    +   ' <span class="mm-group">'+esc(m.group)+'</span></p>'
    + '<div class="mm-grid2">'
    +   section('mm-sec-primary','🔴','Músculos primários', list(m.primary))
    +   section('mm-sec-secondary','🟠','Músculos secundários', list(m.secondary))
    +   section('mm-sec-stab','🟢','Estabilizadores', list(m.stabilizers))
    +   section('mm-sec-joint','🦴','Movimento articular','<p>'+esc(m.joint)+'</p><p class="mm-plane">Plano anatômico: <b>'+esc(m.plane)+'</b></p>')
    + '</div>'
    + section('mm-sec-steps','📐','Execução passo a passo',
        '<ol>'+m.steps.map(function(s){return '<li>'+esc(s)+'</li>';}).join('')+'</ol>')
    + section('mm-sec-errors','⚠️','Erros comuns', list(m.errors))
    + section('mm-sec-tip','💡','Dica de ouro','<p>'+esc(m.tip)+'</p>')
    + section('mm-sec-change','🔀','O que muda se...','<p>'+esc(m.change)+'</p>')
    + '</div>';
}
var overlay = null;
function ensureOverlay(){
  if(overlay) return overlay;
  overlay = document.createElement('div');
  overlay.className = 'mm-overlay'; overlay.setAttribute('aria-hidden','true');
  overlay.innerHTML = '<div class="mm-modal" role="dialog" aria-modal="true" aria-labelledby="mmModalTitle">'
    + '<div class="mm-modal-head"><span class="mm-badge">🧠 Mapa mental</span>'
    + '<h3 id="mmModalTitle"></h3>'
    + '<button type="button" class="mm-close" data-mm-close aria-label="Fechar">✕ Fechar</button></div>'
    + '<div class="mm-modal-body"></div></div>';
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e){
    if(e.target === overlay || e.target.closest('[data-mm-close]')) closeMindMap();
    var pause = e.target.closest('[data-mm-pause]');
    if(pause){ var st = overlay.querySelector('[data-mm-stage]'); var off = st.classList.toggle('mm-paused');
      pause.textContent = off ? '▶ Retomar' : '⏸ Pausar'; }
    var speed = e.target.closest('[data-mm-speed]');
    if(speed){ var st2 = overlay.querySelector('[data-mm-stage]'); var slow = st2.classList.toggle('mm-slow');
      speed.textContent = slow ? '🐇 Normal' : '🐢 Lento'; }
  });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeMindMap(); });
  return overlay;
}
function openMindMap(nameOrId){
  var m = BY_KEY[nameOrId] || findMindMap(nameOrId);
  if(!m) return false;
  var ov = ensureOverlay();
  ov.querySelector('#mmModalTitle').textContent = m.name;
  ov.querySelector('.mm-modal-body').innerHTML = detailHTML(m);
  ov.classList.add('active'); ov.setAttribute('aria-hidden','false');
  document.body.classList.add('mm-lock');
  ov.querySelector('.mm-modal-body').scrollTop = 0;
  return true;
}
function closeMindMap(){
  if(!overlay) return;
  overlay.classList.remove('active'); overlay.setAttribute('aria-hidden','true');
  document.body.classList.remove('mm-lock');
}
/* botão para os cards do index.html (app.js chama isto) */
function mindMapButton(exerciseName){
  var m = findMindMap(exerciseName);
  if(!m) return '';
  return '<button type="button" class="howto-link mm-open-btn" data-mm-open="'+esc(m.id)+'" title="Ver mapa mental de cinesiologia">🧠 Mapa mental</button>';
}
document.addEventListener('click', function(e){
  var b = e.target.closest && e.target.closest('[data-mm-open]');
  if(b){ e.preventDefault(); openMindMap(b.getAttribute('data-mm-open')); }
});

/* ---------- página mapas.html: busca + filtros + grade ---------- */
function initPage(){
  var grid = document.getElementById('mmGrid');
  if(!grid) return;
  var search = document.getElementById('mmSearch');
  var dayBar = document.getElementById('mmDayFilter');
  var groupSel = document.getElementById('mmGroupFilter');
  var count = document.getElementById('mmCount');
  var activeDay = 'todos';
  var groups = [];
  MAPS.forEach(function(m){ if(groups.indexOf(m.group) === -1) groups.push(m.group); });
  groupSel.innerHTML = '<option value="todos">Todos os grupos</option>'
    + groups.map(function(g){ return '<option value="'+esc(g)+'">'+esc(g)+'</option>'; }).join('');
  function card(m){
    return '<button type="button" class="mm-card" data-mm-open="'+esc(m.id)+'">'
      + '<span class="mm-card-top">'+m.days.map(function(d){return '<span class="mm-day mm-day-'+d+'">'+DAY_LABEL[d].slice(0,3)+'</span>';}).join('')
      + '<span class="mm-group">'+esc(m.group)+'</span></span>'
      + '<span class="mm-card-name">'+esc(m.name)+'</span>'
      + '<span class="mm-card-primary">🔴 '+esc(m.primary[0])+'</span>'
      + '<span class="mm-card-cta">🧠 Abrir mapa mental →</span></button>';
  }
  function render(){
    var q = mmNorm(search.value), g = groupSel.value;
    var out = MAPS.filter(function(m){
      if(activeDay !== 'todos' && m.days.indexOf(activeDay) === -1) return false;
      if(g !== 'todos' && m.group !== g) return false;
      if(!q) return true;
      var hay = mmNorm([m.name, m.group, m.joint, m.tip, m.change].concat(m.primary, m.secondary, m.stabilizers, m.aliases).join(' '));
      return q.split(' ').every(function(w){ return hay.indexOf(w) !== -1; });
    });
    grid.innerHTML = out.length ? out.map(card).join('')
      : '<p class="mm-empty">Nenhum mapa encontrado. Tenta outro exercício ou músculo. 🧠</p>';
    count.textContent = out.length + (out.length === 1 ? ' mapa' : ' mapas')
      + ' de ' + MAPS.length + ' exercícios do seu treino atual';
  }
  search.addEventListener('input', render);
  groupSel.addEventListener('change', render);
  dayBar.addEventListener('click', function(e){
    var b = e.target.closest('[data-mm-day]'); if(!b) return;
    activeDay = b.getAttribute('data-mm-day');
    dayBar.querySelectorAll('[data-mm-day]').forEach(function(x){ x.classList.toggle('active', x === b); });
    render();
  });
  render();
  var ex = new URLSearchParams(location.search).get('ex');
  if(ex) openMindMap(ex);
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPage);
else initPage();

/* API pública */
window.MIND_MAPS = MAPS;
window.findMindMap = findMindMap;
window.openMindMap = openMindMap;
window.closeMindMap = closeMindMap;
window.mindMapButton = mindMapButton;
})();

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `O resgate na caverna de Tham Luang`,
  sub: `13 presos numa caverna inundada`,
  year: `Junho a julho de 2018`,
  place: `Caverna de Tham Luang, província de Chiang Rai, Tailândia`,
  role: `Comandante da operação de resgate`,
  roleNote: `No lugar do governador de Chiang Rai, Narongsak Osottanakorn`,
  meters: [`As 13 vidas`, `Tempo antes da chuva e do fim do ar`, `Segurança dos socorristas`],
  intro: [
    `23 de junho de 2018. Província de Chiang Rai, no norte da Tailândia. A caverna de Tham Luang fica nas montanhas perto da fronteira com Mianmar.`,
    `Depois do treino, 12 meninos do time de futebol juvenil Javalis Selvagens e o técnico, de 25 anos, entraram na caverna.`,
    `Enquanto estavam lá dentro, caiu uma chuva forte, e as passagens se encheram de água. Os 13 não conseguiram mais sair.`,
    `Você é o governador de Chiang Rai. As bicicletas e mochilas deixadas na entrada são o único sinal de que eles ainda estão lá dentro.`
  ],
  endings: [
    { title: `Os 13 voltam para casa`, text: `Quando os últimos meninos e o técnico saíram, gritos de alegria se ergueram diante da caverna. Pessoas reunidas do mundo inteiro devolveram os 13 às suas famílias.` },
    { title: `Um preço alto`, text: `Os meninos foram resgatados. Mas atrasos e ações imprudentes se acumularam, e os socorristas pagaram um preço alto.` },
    { title: `Fora de alcance`, text: `Você não conseguiu acompanhar a água e o relógio. O resgate não chegou a todos.` }
  ],
  epilogue: `Na história real, os 12 meninos e o técnico foram todos resgatados ao longo de três dias, de 8 a 10 de julho. Era o 18º dia desde que haviam entrado na caverna. Consta que mais de 10.000 pessoas participaram, incluindo os SEALs da Marinha tailandesa, mergulhadores de muitos países, médicos e voluntários. Saman Kunan, que morreu ao entregar cilindros de ar, foi homenageado como herói. Em 2019, noticiou-se que um SEAL da Marinha tailandesa também morreu de uma infecção contraída durante o resgate.`,
  turns: [
    {
      clock: `24 de junho de 2018`,
      title: `A entrada inundada`,
      sit: `A busca começou na noite passada. A caverna tem cerca de 10 km de comprimento. Quanto mais fundo, mais estreita fica, com um trecho inundado atrás do outro. Equipes de resgate locais e mergulhadores SEALs da Marinha tailandesa entraram, mas a água está turva de lama, e os mergulhadores não enxergam as próprias mãos. A chuva continua caindo, e a água está subindo.`,
      rep: [
        { f: `Equipe de resgate local`, t: `A água chegou a uma grande câmara a pouca distância da entrada. Não conseguimos ir adiante.` },
        { f: `Explorador que conhece a caverna`, t: `Bem no fundo há um ponto alto chamado “Pattaya Beach”. Se chegaram até lá, podem estar vivos.` },
        { f: `Morador antigo da região`, t: `A chuva nesta época do ano nunca dura. Espere alguns dias e a água baixa sozinha.`, why: `A estação chuvosa no norte da Tailândia mal havia começado, e a chuva continuava indo e vindo. Se os socorristas tivessem esperado a água baixar sozinha, a busca jamais teria avançado.` }
      ],
      inv: `Você verificou a previsão do serviço meteorológico. A estação chuvosa acabou de começar, e espera-se que as chuvas fortes continuem.`,
      adv: {
        c: `Devemos pôr tudo sob um único comando e chamar especialistas em mergulho em cavernas do mundo todo. Se forçarmos demais, socorristas vão morrer.`,
        a: `Cada minuto conta. Vamos mandar os mergulhadores bem para o fundo com tudo o que temos.`,
        d: `Em casos passados, a água de cavernas baixou em poucos dias depois que a chuva parou. O eficiente é poupar recursos e esperar o nível cair.`
      },
      flawWhy: `Laplace aplicou uma média do passado: “quando a chuva para, a água baixa”. Deixou de fora a condição deste momento, a de que a estação chuvosa mal havia começado.`,
      opt: [
        { l: `Esperar a água baixar`, d: `Mandar gente para água turva é perigoso. Avance a busca quando o nível cair.`,
          ok: `Os socorristas foram mantidos fora de perigo. Mas a água não baixou, e o tempo escorreu.`,
          ng: `A chuva continuou, e a água subiu ainda mais. A busca voltou à estaca zero.`,
          tl: `Os socorristas esperam a água baixar, e a busca se atrasa muito.` },
        { l: `Unificar o comando e chamar especialistas`, d: `Monte um posto de comando diante da caverna e reúna marinha, exército, província e voluntários sob um só plano. Chame especialistas em mergulho em cavernas da Tailândia e do exterior.`,
          ok: `Além dos SEALs, começaram a chegar pessoas e equipamentos de dentro e fora da Tailândia. Um grande posto de comando surgiu diante da caverna.`,
          ng: `As pessoas vieram, mas nos primeiros dias houve confusão sobre quem faria o quê.` },
        { l: `Forçar os mergulhadores pela água turva`, d: `Mesmo sem visibilidade, use os mergulhadores disponíveis para avançar um pouco mais.`,
          ok: `Os mergulhadores avançaram centímetro a centímetro. Mas, na água veloz, houve muitos quase acidentes.`,
          ng: `Uma forte correnteza empurrou os mergulhadores para trás, e um deles quase desapareceu.`,
          tl: `Os mergulhadores são forçados pela enchente e chegam perto do desastre.` }
      ],
      hist: `O governador Narongsak montou um posto de comando diante da caverna e assumiu o resgate. Os SEALs da Marinha tailandesa mergulharam rumo ao interior da caverna, e o governo tailandês pediu ajuda a outros países. No fim de junho, mergulhadores de caverna britânicos, uma equipe de resgate militar dos EUA e outros chegaram ao local.`,
      lesson: `Antes de decidir esperar, verifique se as razões para esperar são verdadeiras. No início de uma crise, reunir pessoas e informações num só lugar é o que gera velocidade.`,
      histTl: `Montou um posto de comando e pediu ajuda no país e no exterior`
    },
    {
      clock: `Fim de junho de 2018`,
      title: `A luta contra a água`,
      sit: `Especialistas em mergulho em cavernas chegaram da Grã-Bretanha. Mas a chuva continua, e a distância que os mergulhadores cobrem cresce só um pouco de cada vez. O único modo de baixar a água é bombeá-la para fora da caverna e reduzir a chuva que escorre da montanha para dentro dela. Lá em cima, equipes também procuram poços que possam levar à caverna.`,
      rep: [
        { f: `Equipe de drenagem`, t: `Se trouxermos muitas bombas grandes, a água vai baixar aos poucos. Mas a água bombeada vai escoar para os arrozais rio abaixo.` },
        { f: `Equipe de busca na montanha`, t: `Achamos vários poços na montanha. Mas não sabemos se algum se liga ao interior da caverna.` },
        { f: `Empreiteiro de perfuração`, t: `Se perfurarmos do topo da montanha, chegamos aos meninos em poucos dias.`, why: `Ninguém sabia ainda onde os meninos estavam. Uma massa espessa de rocha cobria a caverna, e perfurar sem saber a posição ou a profundidade exatas não tinha chance de alcançá-los em poucos dias.` }
      ],
      inv: `Você comparou o mapa topográfico da caverna com o relevo da montanha. Enquanto ninguém souber onde os meninos estão, não há como decidir onde perfurar.`,
      adv: {
        c: `Vamos fazer o bombeamento, o mergulho e a busca ao mesmo tempo. E vamos explicar tudo com cuidado às pessoas rio abaixo que serão alagadas.`,
        a: `Mergulhar é lento demais. Tragam máquinas pesadas e perfurem direto de cima.`,
        d: `O método mais comprovado são mergulhadores habilidosos. A melhor escolha é pôr nossos recursos no mergulho.`
      },
      flawWhy: `Ares tomou o otimismo do empreiteiro como certo. Enquanto ninguém sabia onde os meninos estavam, não havia sequer como decidir onde perfurar.`,
      opt: [
        { l: `Bombear, desviar água, mergulhar e buscar`, d: `Bombeie a água da caverna e mude o curso da água na montanha para que menos entre. Os mergulhadores estendem cabos-guia um pouco mais longe a cada vez. Explique a situação aos agricultores rio abaixo.`,
          ok: `A água baixou aos poucos, e os mergulhadores puderam estender cabos e avançar. Os agricultores cujos arrozais foram alagados aceitaram o plano.`,
          ng: `As bombas não pararam, mas cada chuva forte fazia a água subir de novo. Mesmo assim, os mergulhadores continuaram avançando pouco a pouco.` },
        { l: `Pôr tudo nos mergulhadores e avançar`, d: `Transfira as pessoas e os equipamentos do bombeamento e da busca para o mergulho.`,
          ok: `Os mergulhadores chegaram mais fundo. Mas o nível da água não caiu, e cada mergulho continuou perigoso.`,
          ng: `A água subiu, e no fim de um cabo-guia, lá no fundo, um mergulhador quase não conseguiu voltar.`,
          tl: `Todos os recursos vão para o mergulho, a água segue alta, e os mergulhos perigosos continuam.` },
        { l: `Perfurar da montanha para alcançá-los`, d: `Leve máquinas pesadas para o alto da montanha e perfure rumo ao interior da caverna.`,
          ok: `A perfuração começou. Mas ainda ninguém sabe onde os meninos estão.`,
          ng: `O furo nunca chegou à caverna. Deslocar as máquinas pesadas também atrasou o resto do trabalho.`,
          tl: `A perfuração começa antes de se saber onde estão os meninos, e perde-se tempo.` }
      ],
      hist: `A equipe de resgate bombeou a água da caverna com grandes bombas e trabalhou na montanha para mudar o curso da água. Os mergulhadores de caverna britânicos Rick Stanton e John Volanthen avançaram, estendendo cabos-guia pela água turva. A água bombeada alagou arrozais rio abaixo, e consta que os agricultores aceitaram isso.`,
      lesson: `Quando não dá para apostar numa única jogada, conduza as jogadas que ganham tempo junto com as que avançam. Explicar as coisas a quem arca com o custo também faz parte da operação.`,
      histTl: `Bombeou e desviou a água enquanto mergulhadores estendiam cabos`
    },
    {
      clock: `2 de julho de 2018`,
      title: `Encontrados`,
      sit: `À noite, dois mergulhadores britânicos encontraram os 13 sobre uma saliência de rocha a cerca de 4 km da entrada. Foi cerca de dez dias depois de entrarem na caverna. Todos estavam vivos. Mas o caminho até lá passa por um trecho inundado atrás do outro, e mesmo mergulhadores experientes levam horas só de ida. Os meninos não têm experiência de mergulho, e alguns não nadam bem.`,
      rep: [
        { f: `Relatório do local`, t: `Os 13 confirmados vivos. Estão magros, mas ninguém parece em perigo.` },
        { f: `Equipe médica`, t: `Primeiro precisam de comida, água e algo para se aquecer. Um médico precisa estar com eles.` },
        { f: `Avaliação do ar da caverna`, t: `A câmara é grande. O ar vai durar meses.`, why: `Depois, com o vaivém dos socorristas, o oxigênio da câmara caiu. Consta que, no início de julho, havia baixado para cerca de 15%.` }
      ],
      inv: `Você mandou levar equipamentos para medir o ar da câmara. Há oxigênio suficiente por ora, mas ele cai à medida que mais pessoas entram. Ninguém pode dizer que durará meses.`,
      adv: {
        c: `Tirá-los às pressas é perigoso demais. Vamos continuar mandando comida e esperar a estação seca, quando a água baixa.`,
        a: `Sabemos onde estão. Devemos tirá-los agora mesmo, antes da próxima chuva.`,
        d: `Não temos informação suficiente. A escolha de maior valor esperado é preparar espera e mergulho ao mesmo tempo, medindo as condições.`
      },
      flawWhy: `Minerva escolheu esperar por um instinto correto: mergulhar era perigoso. Mas não viu o perigo da própria espera. O oxigênio ia cair, e a chuva ia subir a água.`,
      opt: [
        { l: `Deixar médico com eles e preparar tudo`, d: `Deixe um médico da marinha e membros da equipe com os 13. Leve comida e remédios, continue bombeando e procurando poços e planeje como tirá-los.`,
          ok: `Um médico da marinha e membros da equipe ficaram com os 13. Cartas começaram a circular entre os meninos e suas famílias, e os meninos voltaram a sorrir.`,
          ng: `Os suprimentos chegaram. Mas cada ida e volta à câmara desgastava os mergulhadores.` },
        { l: `Esperar meses o fim das chuvas`, d: `Continue levando suprimentos e espere a estação seca, quando a água baixa sozinha.`,
          ok: `Os meninos têm suprimentos e estão calmos. Mas o oxigênio da câmara cai lentamente.`,
          ng: `A chuva subiu a água, e até os mergulhos de abastecimento ficaram perigosos. O oxigênio continua caindo.`,
          tl: `Os socorristas decidem esperar meses pela estação seca e correm contra o oxigênio que cai.` },
        { l: `Mandar os mergulhadores tirá-los já`, d: `Aja antes da próxima chuva, sem esperar os preparativos.`,
          ok: `O primeiro menino foi retirado. Mas faltavam ferramentas e procedimentos, e os mergulhadores foram levados ao limite.`,
          ng: `Um menino que entrou na água despreparado travou no meio do caminho. Um mergulhador lutou para trazê-lo de volta.`,
          tl: `Os socorristas tentam tirar os meninos sem preparo e correm perigo debaixo d'água.` }
      ],
      hist: `Em 2 de julho, os mergulhadores britânicos John Volanthen e Rick Stanton encontraram os 13. O vídeo do diálogo “Quantos vocês são?” “Treze.” correu o mundo. Depois disso, um médico da Marinha tailandesa e membros da equipe ficaram com os meninos e levaram comida e remédios. Espera, mergulho e perfuração foram todos estudados lado a lado.`,
      lesson: `Encontrá-los não é a linha de chegada. Bem quando sentir alívio, continue medindo as condições que pioram com o tempo, como o oxigênio e o clima.`,
      histTl: `Britânicos acharam os 13. Um médico e uma equipe ficaram com eles.`
    },
    {
      clock: `6 de julho de 2018`,
      title: `Uma morte`,
      sit: `No início desta manhã, Saman Kunan, um ex-SEAL da Marinha tailandesa, morreu. Consta que ele perdeu a consciência debaixo d'água, no caminho de volta, depois de levar cilindros de ar até o fundo da caverna. Agora está claro que mesmo um mergulhador habilidoso pode perder a vida nesta rota. O oxigênio na câmara continua caindo. Os meteorologistas dizem que a chuva forte voltará em poucos dias.`,
      rep: [
        { f: `Serviço meteorológico`, t: `Espera-se chuva forte em poucos dias. Se vier, a água vai subir de novo.` },
        { f: `Equipe médica`, t: `O oxigênio na câmara está caindo. Se ficarem muito mais tempo, a saúde dos meninos será afetada.` },
        { f: `Instrutor de mergulho`, t: `Com alguns dias de prática, os meninos conseguem sair mergulhando sozinhos.`, why: `Partes da rota eram tão estreitas que os mergulhadores tinham de tirar os cilindros do corpo para passar, e quase não havia visibilidade. Para crianças sem experiência de mergulho, manter a calma mergulhando por horas em água escura e apertada era extremamente difícil.` }
      ],
      inv: `Você pediu aos mergulhadores que descrevessem a rota em detalhe. Passagens estreitas, inundadas e sem visibilidade se sucedem. Dizem que assustam até mergulhadores adultos experientes.`,
      adv: {
        c: `Um homem tão habilidoso quanto Saman morreu. Não podemos mandar crianças por essa rota. Vamos esperar.`,
        a: `Se praticarem, os garotos conseguem sair sozinhos. Devemos agir antes que a chuva venha.`,
        d: `Juntando a previsão de chuva e a tendência do oxigênio, a chance de sucesso cai quanto mais esperamos. Fazer especialistas carregá-los tem o maior valor esperado.`
      },
      flawWhy: `Ares tinha razão em que era preciso agir antes da chuva. Mas não viu o perigo de fazer os meninos saírem mergulhando sozinhos.`,
      opt: [
        { l: `Esperar o fim da estação chuvosa`, d: `Continue levando suprimentos e oxigênio e espere a água baixar.`,
          ok: `Os meninos estão aguentando. Mas a chuva se aproxima, e o peso sobre os mergulhadores que levam oxigênio só cresce.`,
          ng: `A chuva forte subiu a água. A rota até a câmara ficou ainda mais difícil, e o oxigênio continua caindo.`,
          tl: `Os socorristas decidem esperar, mas a chuva sobe a água e o oxigênio continua caindo.` },
        { l: `Planejar mergulhadores para cada menino`, d: `Antes que a chuva venha, ponha um mergulhador com cada menino para carregá-lo pela água. Estenda cabos-guia e posicione cilindros ao longo da rota e pessoal em pontos-chave.`,
          ok: `Tomou-se a decisão de iniciar o resgate. Os mergulhadores começaram a posicionar cilindros e pessoas em pontos-chave da rota.`,
          ng: `O plano foi definido. Mas, mesmo entre os mergulhadores, alguns ainda temiam que nem todos conseguissem.` },
        { l: `Treinar os meninos para saírem sozinhos`, d: `Ensine o básico do mergulho por alguns dias e faça os meninos saírem mergulhando, com mergulhadores à frente e atrás.`,
          ok: `Alguns meninos aprenderam a mergulhar. Mas, diante das passagens estreitas, muitos travaram de medo.`,
          ng: `Durante o treino, um menino entrou em pânico e quase arrancou a máscara. O plano parou.`,
          tl: `Após um treino breve, os meninos tentam sair sozinhos e correm perigo debaixo d'água.` }
      ],
      hist: `A morte de Saman Kunan trouxe profunda tristeza à Tailândia e ao mundo. Pesando a previsão de chuva e a queda do oxigênio, o comando do resgate decidiu que mergulhadores tirariam os meninos. O resgate começou em 8 de julho.`,
      lesson: `Um sacrifício precioso mostra o verdadeiro perigo de uma operação. Mesmo no luto, compare com calma o perigo de esperar e o perigo de agir.`,
      histTl: `Saman Kunan morreu em serviço. O resgate por mergulho foi decidido.`
    },
    {
      clock: `7 de julho de 2018`,
      title: `Carregados dormindo`,
      sit: `Richard Harris, um anestesista australiano que também é mergulhador de cavernas experiente, examinou os meninos no fundo da caverna. Se uma criança entrar em pânico na água escura e estreita, o mergulhador que a escolta também corre perigo. O que o Dr. Harris e os outros conceberam foi um plano para anestesiar os meninos, colocar neles máscaras que cobrem o rosto inteiro e fazer mergulhadores os carregarem para fora. Isso nunca foi feito antes.`,
      rep: [
        { f: `Equipe médica`, t: `Se estiverem dormindo, não haverá pânico. Mas a respiração pode enfraquecer debaixo d'água, e será preciso dar mais medicamento pelo caminho.` },
        { f: `SEALs da Marinha`, t: `Membros tailandeses da equipe estão a postos em pontos da rota para receber os meninos dos mergulhadores.` },
        { f: `Vozes fora da caverna`, t: `Os meninos estão calmos. Mesmo sem anestesia, não vão entrar em pânico se alguém estiver com eles.`, why: `Estar calmo na câmara era uma coisa. Ser carregado por horas por água estreita e sem visibilidade era outra. Tirar a máscara debaixo d'água podia ser fatal.` }
      ],
      inv: `Você conferiu com os mergulhadores. Nos pontos estreitos, eles precisam empurrar os cilindros à frente para passar. Se uma criança entrar em pânico ali, nem o mergulhador que a escolta consegue segurá-la.`,
      adv: {
        c: `Nunca foi feito, mas é o único modo de eliminar o perigo do pânico. Vamos carregar poucos por dia e não forçar demais.`,
        a: `A chuva está quase aqui. Vamos tirar todos num só dia.`,
        d: `A anestesia traz o perigo de a respiração parar. Um método sem remédios deve ter menor chance de complicações.`
      },
      flawWhy: `Laplace contou apenas a chance de complicações da anestesia. Não incluiu o perigo de uma criança entrar em pânico em água sem visibilidade.`,
      opt: [
        { l: `Sem anestesia, escoltados por mergulhadores`, d: `Mantenha os meninos acordados e faça os mergulhadores conduzi-los pela mão através da água.`,
          ok: `O primeiro menino conseguiu sair. Mas entrou em pânico e se debateu num ponto estreito, e o mergulhador quase se viu em apuros também.`,
          ng: `Um menino entrou em pânico numa passagem estreita. O mergulhador que o escoltava lutou para segurá-lo e mal conseguiu voltar.`,
          tl: `Os meninos são retirados sem anestesia, e um entra em pânico numa passagem estreita.` },
        { l: `Anestesiar e carregar poucos por dia`, d: `Ponha os meninos para dormir, coloque neles máscaras de rosto inteiro e faça mergulhadores habilidosos carregá-los. Posicione pessoas em pontos-chave da rota e tire alguns por dia, sem forçar demais.`,
          ok: `Quatro saíram em 8 de julho, quatro em 9 de julho, e os últimos quatro meninos e o técnico em 10 de julho. Os 13 foram resgatados, e por fim os mergulhadores e médicos também saíram da caverna.`,
          ng: `Às vezes, carregar os meninos levou mais tempo que o planejado. Mesmo assim, um a um, eles foram retirados.` },
        { l: `Tirar todos num único dia`, d: `Antes que a chuva venha, ponha todos os mergulhadores a trabalhar e tire os 13 de uma vez.`,
          ok: `Todos saíram em um dia. Mas os mergulhadores ficaram exaustos, e houve muitos quase acidentes.`,
          ng: `Um mergulhador que mergulhava sem parar passou mal no meio do caminho e ficou preso junto com o menino que carregava.`,
          tl: `Os socorristas tentam tirar todos num dia, e mergulhadores exaustos aumentam o risco de acidente.` }
      ],
      hist: `Por proposta do Dr. Harris, os meninos foram anestesiados e carregados para fora por mergulhadores. O resgate foi dividido em três dias: quatro meninos em 8 de julho, quatro em 9 de julho e os últimos quatro meninos e o técnico em 10 de julho. O médico da marinha e os membros da equipe que tinham ficado com os meninos também saíram em segurança no fim.`,
      lesson: `Até um plano sem precedentes deve ser pesado contra os perigos dos outros planos. O método que elimina o maior perigo pode acabar sendo o mais seguro.`,
      histTl: `Retirados sob anestesia. Os 13 resgatados em três dias.`
    }
  ]
};

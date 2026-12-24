window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Os Navios Negros`,
  sub: `Os navios que despertaram um país adormecido`,
  year: `1853 a 1854`,
  place: `Castelo de Edo, Uraga e Yokohama`,
  role: `Conselheiro sênior do xogunato Tokugawa`,
  roleNote: `No lugar de Abe Masahiro`,
  meters: [`Margem para evitar a guerra`, `Autoridade do xogunato`, `Defesa costeira`],
  intro: [
    `1853. Há mais de 200 anos, o Japão mantém contato com apenas alguns países estrangeiros.`,
    `O xogunato sabe que a China Qing perdeu a Guerra do Ópio para a Grã-Bretanha.`,
    `No ano anterior, a feitoria holandesa de Nagasaki avisou que uma frota americana rumava para o Japão.`,
    `Você é Abe Masahiro, o principal membro do conselho do xógum. Em 8 de julho de 1853, chega um relatório urgente: estranhos navios negros surgiram ao largo de Uraga.`
  ],
  endings: [
    { title: `Protegido sem um único tiro`, text: `Sem que um tiro fosse disparado, o país chegou à porta de uma nova era. Você ganhou tempo e o usou para se preparar.` },
    { title: `Autoridade abalada`, text: `A guerra foi evitada. Mas muitos passaram a duvidar do modo como o xogunato tomava suas decisões.` },
    { title: `Uma baía em chamas`, text: `O fogo dos canhões ecoou pela baía de Edo. Um conflito iniciado sem preparo deixou cicatrizes profundas no país.` }
  ],
  epilogue: `Na história real, depois do Tratado de Kanagawa, o Japão fez acordos semelhantes com a Grã-Bretanha, a Rússia e os Países Baixos. Abe Masahiro levou adiante as baterias costeiras de Shinagawa, a promoção de funcionários capazes e a fundação do Centro de Treinamento Naval de Nagasaki. Morreu em 1857, ainda na casa dos trinta anos. No ano seguinte, sob o ministro-chefe Ii Naosuke, o xogunato assinou com os Estados Unidos o Tratado de Amizade e Comércio, que permitiu o comércio.`,
  turns: [
    {
      clock: `8 de julho de 1853, noite`,
      title: `Navios negros ao largo de Uraga`,
      sit: `Quatro navios de guerra americanos lançaram âncora ao largo de Uraga. Dois deles são vapores, movendo-se sob a própria fumaça. A esquadra é liderada pelo comodoro Perry, comandante do Esquadrão das Índias Orientais. Ele diz trazer uma carta do presidente e rejeita os pedidos para ir a Nagasaki. O gabinete do magistrado de Uraga pede ordens. Há onze anos, o xogunato abandonou a ordem de expulsar navios estrangeiros. A política atual é dar-lhes lenha e água e mandá-los embora em paz.`,
      rep: [
        { f: `Magistratura de Uraga`, t: `Um dos nossos oficiais se aproximou da nau capitânia, mas Perry diz que só se reunirá com um alto funcionário.` },
        { f: `Domínio que guarda a baía`, t: `Enviamos tropas para guardar a costa, mas não temos canhões suficientes, e os que temos são fracos.` },
        { f: `Oficial de defesa costeira`, t: `Os canhões das nossas baterias na baía de Edo podem expulsá-los com facilidade. Não há nada a temer de navios estrangeiros.`, why: `As baterias da baía de Edo da época eram muito inferiores aos canhões dos navios americanos, tanto em alcance quanto em potência. Numa troca de tiros, as baterias e as vilas costeiras provavelmente teriam sofrido danos sem revidar à altura.` }
      ],
      inv: `Você mandou comparar os canhões das baterias de Uraga com os dos navios negros. Os canhões dos navios têm maior alcance e são muito mais numerosos. A resposta: num duelo de artilharia, não há chance de vitória.`,
      adv: {
        c: `Se houver guerra, as cidades da baía de Edo arderão primeiro. Devemos lidar com calma e ganhar tempo.`,
        a: `Ouvi dizer que nossas baterias podem expulsá-los facilmente. Se mostrarmos fraqueza agora, eles vão se aproveitar.`,
        d: `Pelos precedentes, navios estrangeiros obedeceram quando mandados a Nagasaki. Seguir as regras é o caminho mais seguro.`
      },
      flawWhy: `Ares confiou na afirmação de que as baterias poderiam “expulsá-los com facilidade”. Ninguém havia de fato comparado as baterias com os canhões dos navios negros.`,
      opt: [
        { l: `Ordenar a expulsão dos navios`, d: `Ordene que as baterias atirem nos navios negros e os obriguem a partir.`,
          ok: `Surpreendida pelos disparos, a esquadra recuou para o alto-mar por um tempo. Mas Perry anunciou que revidaria e levou os navios mais para dentro da baía de Edo.`,
          ng: `O fogo de resposta dos navios negros silenciou as baterias, e incêndios irromperam nas vilas costeiras.`,
          tl: `O xogunato atira nos navios negros. O revide americano danifica a costa.` },
        { l: `Agir com calma e reforçar a guarda costeira`, d: `Ordene que a magistratura evite qualquer choque e ganhe tempo para decidir sobre a carta. Faça os domínios reforçarem a guarda ao longo da baía de Edo.`,
          ok: `A magistratura lidou com os americanos com calma e ganhou tempo. Guardas se alinharam nas margens da baía de Edo.`,
          ng: `As conversas correram com calma, mas espalhou-se em Edo o boato de que “os navios estrangeiros vão atacar”, e a cidade entrou em alvoroço.` },
        { l: `Continuar insistindo que vão a Nagasaki`, d: `Explique que Nagasaki é o único porto para tratar com países estrangeiros e exija, segundo as regras, que vão para lá.`,
          ok: `A magistratura repetiu a exigência de que os navios fossem a Nagasaki. Perry recusou e mandou botes de sondagem mais para dentro da baía de Edo.`,
          ng: `Perry endureceu a posição, dando a entender que, se a carta não fosse aceita, ele mesmo a levaria a Edo.`,
          tl: `O xogunato insiste em Nagasaki. A esquadra americana avança mais na baía de Edo.` }
      ],
      hist: `Um oficial da magistratura de Uraga aproximou-se da nau capitânia Susquehanna, mas Perry só aceitava reunir-se com um alto funcionário e recusou-se a ir a Nagasaki. O xogunato optou por evitar o choque e ordenou que os domínios guardassem a costa.`,
      lesson: `Se você adota uma linha dura sem verificar a força do outro lado, pode acabar num ponto sem volta. Primeiro, meça a distância entre o poder dele e o seu.`,
      histTl: `Evitou o choque e reforçou a guarda na baía de Edo`
    },
    {
      clock: `Por volta de 11 de julho de 1853`,
      title: `Aceitar a carta?`,
      sit: `Perry dá a entender que, se a carta não for aceita, navegará até Edo e a entregará pessoalmente. Seus navios entraram fundo na baía de Edo e começaram a sondá-la. O xógum Tokugawa Ieyoshi está doente, acamado. Alguns no xogunato dizem que só aceitar a carta já significaria concordar em abrir o país.`,
      rep: [
        { f: `Magistratura de Uraga`, t: `Perry diz que a resposta não precisa vir de imediato. O que ele quer primeiro é que aceitemos a carta.` },
        { f: `Magistratura de Edo`, t: `Edo está em alvoroço. Algumas pessoas saem para ver os navios negros, e outras fogem da cidade.` },
        { f: `Estudioso dos precedentes`, t: `Há sete anos, os navios de Biddle simplesmente partiram quando nos recusamos a aceitar qualquer coisa. Se recusarmos com firmeza, este também partirá.`, why: `Ao contrário de Biddle, Perry estava pronto para ficar mesmo se fosse recusado. Veio com navios a vapor e sondou a baía de Edo até bem fundo. Se o xogunato continuasse recusando, um choque poderia ter eclodido bem diante de Edo.` }
      ],
      inv: `Você pediu à magistratura de Uraga detalhes sobre Perry. Ao contrário de Biddle, ele não dá sinal de que recuará se for recusado. Seus botes de sondagem continuam avançando pela baía de Edo.`,
      adv: {
        c: `Vamos aceitar a carta e dizer que responderemos sem pressa. Evitar um choque é a prioridade agora.`,
        a: `Se formos aceitá-la, vamos devolver as exigências na mesma hora. Devemos dizer claramente que não permitiremos nem comércio nem portos.`,
        d: `Pelo precedente, os navios de Biddle partiram quando recusados. Se respondermos da mesma forma, creio que essa é a maior probabilidade de partirem.`
      },
      flawWhy: `Laplace aplicou o último caso tal como foi. Desta vez, tanto a natureza da esquadra quanto a determinação do comandante eram diferentes.`,
      opt: [
        { l: `Aceitar a carta em Kurihama e responder no ano seguinte`, d: `Monte um local de encontro em Kurihama, perto de Uraga, e aceite a carta. Diga que a resposta virá depois e não prometa nada na hora.`,
          ok: `Em 14 de julho, o magistrado de Uraga aceitou a carta em Kurihama. Perry disse que voltaria no ano seguinte para buscar a resposta, e a esquadra zarpou.`,
          ng: `A carta foi aceita, mas em Edo se ergueram vozes clamando que “o xogunato se curvou aos estrangeiros”.` },
        { l: `Recusar a carta e mandá-los a Nagasaki`, d: `Cumpra as regras do país e recuse-se a aceitá-la aqui.`,
          ok: `Perry demonstrou desagrado, mas recuou para o alto-mar por ora. Não abandonou o plano de avançar mais na baía de Edo.`,
          ng: `A esquadra avançou pela baía, perto o bastante para ser vista de Edo. A cidade mergulhou no caos.`,
          tl: `O xogunato recusa a carta. A esquadra americana se aproxima de Edo.` },
        { l: `Aceitar e rejeitar as exigências na hora`, d: `Aceite a carta, mas diga ali mesmo que não permitirá nem comércio nem portos abertos.`,
          ok: `A posição do xogunato ficou clara. Mas Perry partiu dizendo: “Da próxima vez virei com uma frota maior.”`,
          ng: `Perry endureceu a atitude após a rejeição e ampliou a sondagem da baía de Edo.`,
          tl: `O xogunato rejeita as exigências ao aceitar a carta. Os americanos endurecem a posição.` }
      ],
      hist: `O xogunato decidiu aceitar a carta. Em 14 de julho, os magistrados de Uraga receberam em Kurihama a carta do presidente Fillmore. A resposta foi adiada para o ano seguinte, e Perry deixou a baía de Edo em 17 de julho. Pouco depois, em 27 de julho, o xógum Ieyoshi morreu.`,
      lesson: `O que funcionou antes nem sempre funcionará de novo. Antes de se apoiar num precedente, verifique se o outro lado e a situação são os mesmos da última vez.`,
      histTl: `Aceitou a carta em Kurihama e adiou a resposta para o ano seguinte`
    },
    {
      clock: `Agosto de 1853`,
      title: `Pedir opiniões?`,
      sit: `O xógum Ieyoshi morreu, e seu sucessor, Iesada, tem saúde frágil. Perry voltará no ano que vem para buscar uma resposta. O xogunato deve decidir sozinho ou pedir a opinião dos daimiôs e dos próprios funcionários? Até agora, o conselho do xógum cuidou dos assuntos externos. Consultar até os daimiôs de fora, os senhores que não pertencem ao círculo íntimo dos Tokugawa, seria algo inédito.`,
      rep: [
        { f: `Enviado do domínio de Mito`, t: `Tokugawa Nariaki, antigo senhor de Mito, defende uma posição firme contra os estrangeiros.` },
        { f: `Departamento de finanças`, t: `Construir baterias costeiras e grandes navios custará uma quantia enorme. Não se faz sem a ajuda dos domínios.` },
        { f: `Um dos seus auxiliares`, t: `A grande maioria dos daimiôs quer que os navios sejam expulsos no ano que vem. Essa é a vontade da nação.`, why: `As opiniões de fato recebidas foram variadas. Muitas diziam que o Japão devia evitar a guerra enquanto adiava a resposta, e só algumas pediam a expulsão imediata dos navios. Falar em “vontade da nação” antes mesmo de recolher as opiniões era precipitado.` }
      ],
      inv: `Você leu e comparou as cartas já enviadas pelos daimiôs. As posições estão dispersas, e poucas pedem claramente a expulsão dos navios.`,
      adv: {
        c: `É um assunto de importância nacional. Devemos pedir a opinião dos daimiôs e dos nossos funcionários. Se todos ajudarem a decidir, todos seguirão.`,
        a: `A grande maioria dos daimiôs quer os navios expulsos. Devemos seguir a vontade da nação e decidir expulsá-los no ano que vem.`,
        d: `Se a pergunta é vaga, as respostas tendem a ser vagas. É mais eficiente apresentar um esboço de política, pedir opiniões sobre ele e preparar as defesas ao mesmo tempo.`
      },
      flawWhy: `Ares tinha certeza de que opiniões ainda não recolhidas eram “a vontade da nação”. Uma política construída sobre essa suposição leva direto a um choque no ano seguinte.`,
      opt: [
        { l: `Pedir a opinião dos daimiôs e funcionários`, d: `Mostre-lhes uma tradução da carta e aceite pareceres escritos até dos daimiôs de fora e dos funcionários do xogunato.`,
          ok: `Chegaram várias centenas de pareceres. Ter voz num assunto nacional fez muitos quererem ajudar o xogunato.`,
          ng: `As opiniões se dividiram, e nenhum plano decisivo surgiu. Também abriu caminho para os daimiôs de fora terem voz na política do xogunato.` },
        { l: `Apresentar um esboço, ouvir opiniões e acelerar as defesas`, d: `Primeiro apresente o plano do xogunato: “evitar a guerra e adiar a resposta”. Peça opiniões sobre ele. Ao mesmo tempo, comece a construir baterias costeiras e grandes navios.`,
          ok: `Os daimiôs formaram suas posições em torno do plano do xogunato, e o debate convergiu com mais facilidade. Começaram as obras das baterias costeiras.`,
          ng: `Alguns daimiôs resmungaram que “a conclusão já estava decidida”. Mesmo assim, as defesas avançaram.`,
          tl: `O xogunato apresenta um esboço de política antes de pedir opiniões. O debate converge, e a defesa costeira avança.` },
        { l: `Declarar que os navios serão expulsos no ano que vem`, d: `Siga a vontade da nação e decida expulsar Perry quando ele voltar.`,
          ok: `Os partidários da expulsão dos estrangeiros saudaram a política firme. Mas os oficiais de defesa costeira sabiam melhor que ninguém que faltava força para cumpri-la.`,
          ng: `A notícia da política chegou aos americanos, e esperava-se uma frota maior na próxima visita.`,
          tl: `O xogunato declara que expulsará os navios no ano seguinte. O perigo de guerra cresce.` }
      ],
      hist: `Abe Masahiro mostrou uma tradução da carta aos daimiôs e pediu opiniões amplamente, até aos daimiôs de fora e aos funcionários do xogunato. Dizem que chegaram pareceres também de cidadãos comuns. A maioria das opiniões dizia que o Japão devia evitar a guerra enquanto adiava a resposta. Naquele mesmo ano, Abe começou a construir as baterias costeiras de Shinagawa e suspendeu a proibição de construir grandes navios. Consultar tanta gente fez a resposta parecer um esforço nacional. Alguns historiadores também veem isso como um ponto de virada que enfraqueceu o sistema em que só o xogunato decidia os assuntos nacionais.`,
      lesson: `Reunir opiniões amplamente é importante. Mas uma pergunta sem um esboço ao qual reagir pode simplesmente dispersar as respostas.`,
      histTl: `Pediu amplamente a opinião dos daimiôs e funcionários do xogunato`
    },
    {
      clock: `Fevereiro de 1854`,
      title: `Perry volta`,
      sit: `Perry voltou antes do que havia dito. Sua esquadra cresceu para sete navios, e depois nove. Desta vez, ancorou ao largo de Koshiba, mais perto de Edo que antes. O xogunato avisou que quer o encontro em Uraga, mas Perry insiste num lugar mais próximo de Edo.`,
      rep: [
        { f: `Comissários de recepção`, t: `Perry rejeita Uraga e quer negociar em algum lugar mais perto de Edo.` },
        { f: `Obras das baterias de Shinagawa`, t: `As obras das baterias costeiras avançam, mas ainda não estão concluídas.` },
        { f: `Oficial da magistratura de Uraga`, t: `Se mandarmos Perry com firmeza voltar a Uraga, ele obedecerá. Da última vez, no fim, entregou a carta em Kurihama, onde nós escolhemos.`, why: `Desta vez, Perry recusou-se a negociar em Uraga e continuou insistindo num lugar mais próximo de Edo. Se o xogunato tivesse batido o pé por Uraga, a esquadra poderia ter navegado até diante de Edo.` }
      ],
      inv: `Você mandou os comissários de recepção relatarem em detalhe as conversas com Perry. Perry disse categoricamente que não tem intenção de voltar a Uraga.`,
      adv: {
        c: `Da última vez, a entrega foi feita perto de Uraga. Devemos seguir o procedimento e continuar insistindo em Uraga.`,
        a: `Não há necessidade de lhes dar um lugar para negociar. Digamos que a resposta é “não” e mandemos que voltem já para casa.`,
        d: `Yokohama, uma vila entre Uraga e Edo, atende às condições dos dois lados. É o compromisso ótimo.`
      },
      flawWhy: `Minerva se apegou ao procedimento da última vez. Não verificou se o outro lado aceitaria o mesmo procedimento de novo.`,
      opt: [
        { l: `Erguer um pavilhão em Yokohama e negociar`, d: `Construa um pavilhão de recepção na vila de Yokohama, entre Uraga e Edo. Ponha Hayashi Fukusai, chefe da academia confucionista do xogunato, à frente das conversas.`,
          ok: `Um pavilhão de recepção foi erguido em Yokohama, e as conversas começaram em março. Hayashi encarou Perry com serenidade.`,
          ng: `As conversas começaram em Yokohama, mas houve duras críticas por deixar estrangeiros chegarem tão perto de Edo.` },
        { l: `Continuar insistindo no encontro em Uraga`, d: `Siga o mesmo procedimento da última vez e diga que só se reunirá em Uraga.`,
          ok: `Enquanto mensagens iam e vinham, a esquadra permaneceu ancorada. As conversas não começaram, e o tempo simplesmente passou.`,
          ng: `Perry perdeu a paciência e levou a esquadra até diante de Edo. A cidade entrou em tumulto.`,
          tl: `O xogunato insiste em Uraga. A esquadra americana se aproxima de Edo.` },
        { l: `Recusar negociar e entregar só uma carta de recusa`, d: `Entregue uma resposta escrita dizendo que não permitirá nem comércio nem portos abertos, e exija que partam.`,
          ok: `Você entregou a resposta, mas Perry se recusou a aceitá-la e levou a esquadra mais para dentro da baía de Edo.`,
          ng: `Perry sinalizou que poderia bloquear a baía de Edo. Se as rotas marítimas fossem cortadas, o arroz e as mercadorias deixariam de chegar a Edo.`,
          tl: `O xogunato recusa negociar. A esquadra americana aperta o cerco à baía de Edo.` }
      ],
      hist: `As conversas foram marcadas para a vila de Yokohama, entre Uraga e Edo. O xogunato nomeou uma equipe de comissários de recepção liderada por Hayashi Fukusai, e as negociações começaram em março.`,
      lesson: `Separe os limites que você não pode cruzar dos pontos que pode ceder. Não arrisque o que realmente quer proteger só para salvar as aparências em questões de lugar e procedimento.`,
      histTl: `Ergueu um pavilhão em Yokohama e aceitou negociar`
    },
    {
      clock: `Março de 1854`,
      title: `O que dirá o tratado`,
      sit: `As conversas em Yokohama prosseguem. Perry pede três coisas: proteção para marinheiros americanos náufragos, fornecimento de lenha, água, comida e carvão para os navios, e comércio. Hayashi, o negociador-chefe, quer manter a linha contra o comércio. Você precisa decidir quanto ceder.`,
      rep: [
        { f: `Comissários de recepção`, t: `Perry é muito firme quanto à proteção dos náufragos e ao fornecimento de suprimentos. Sobre o comércio, está ouvindo nossa explicação.` },
        { f: `Magistratura de Nagasaki`, t: `A China Qing perdeu a guerra contra a Grã-Bretanha, cedeu Hong Kong e foi forçada a abrir os portos.` },
        { f: `Oficial de defesa da baía`, t: `Se não permitirmos também o comércio, Perry planeja começar uma guerra imediatamente.`, why: `Quando Hayashi recusou o comércio durante as conversas, Perry não pressionou muito e aceitou um tratado sem comércio. Não havia necessidade de permitir o comércio de uma vez.` }
      ],
      inv: `Você releu os registros dos comissários de recepção. Mesmo depois de o comércio ser recusado, Perry não abandonou a mesa. Os suprimentos e a proteção dos náufragos parecem ser o que mais lhe importa.`,
      adv: {
        c: `Concedemos proteção aos náufragos e suprimentos por simples humanidade, e recusamos o comércio. Nessa linha, também podemos proteger o país.`,
        a: `Não precisamos conceder nada. Dê uma coisa a eles e exigirão uma atrás da outra.`,
        d: `No caso da China, o custo de recusar até o fim foi a guerra e a perda de território. Para reduzir a zero a probabilidade de conflito, o racional é permitir também o comércio.`
      },
      flawWhy: `Laplace inseriu direto nas probabilidades o relato de que “recusar o comércio significa guerra”. Nunca calculou do que o outro lado de fato não podia abrir mão.`,
      opt: [
        { l: `Abrir Shimoda e Hakodate e recusar o comércio`, d: `Aceite proteger os náufragos e fornecer lenha, água, comida e carvão. Abra os portos de Shimoda e Hakodate para isso. Não permita o comércio.`,
          ok: `Em 31 de março, o Tratado de Kanagawa foi assinado. Shimoda e Hakodate foram abertos, e o comércio ficou de fora.`,
          ng: `O tratado foi assinado. Mas os que queriam expulsar os estrangeiros culparam o xogunato por “abrir o país”.` },
        { l: `Permitir também o comércio`, d: `Para garantir que não haverá guerra, aceite todas as exigências, inclusive o comércio.`,
          ok: `A guerra foi evitada. Mas o comércio começou sem preparo, e os preços e a opinião pública no país ficaram gravemente abalados.`,
          ng: `Os daimiôs protestaram contra a decisão de permitir o comércio, e alguns domínios passaram a ignorar as ordens do xogunato.`,
          tl: `O xogunato permite também o comércio. Fortes protestos eclodem no país.` },
        { l: `Rejeitar todas as exigências`, d: `Dê uma coisa e exigirão outra. Não conceda nada.`,
          ok: `Perry rompeu as conversas e disse que pediria instruções ao governo. Da próxima vez, poderá vir preparado para a guerra.`,
          ng: `As conversas fracassaram. A esquadra avançou pela baía de Edo e voltou os canhões para a cidade.`,
          tl: `O xogunato rejeita todas as exigências, e as conversas fracassam.` }
      ],
      hist: `Em 31 de março de 1854, foi assinado em Yokohama o Tratado de Kanagawa, formalmente o Tratado de Paz e Amizade entre o Japão e os Estados Unidos. Ele abriu Shimoda e Hakodate para abastecer navios com lenha, água, comida, carvão e outros bens, e prometeu ajuda a marinheiros náufragos. O comércio não foi incluído. O tratado também permitiu que os Estados Unidos instalassem um cônsul em Shimoda, o que abriu caminho para um tratado comercial posterior.`,
      lesson: `Descubra o que o outro lado mais quer e o que você mais quer proteger. Não reduza tudo a uma escolha entre recusar tudo e aceitar tudo.`,
      histTl: `Assinou o Tratado de Kanagawa sem permitir o comércio`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `A rendição sem sangue do Castelo de Edo`,
  sub: `Salve da guerra uma cidade de um milhão`,
  year: `1868`,
  place: `Edo: o Castelo de Edo e a residência de Katsu`,
  role: `Comissário do Exército do antigo xogunato`,
  roleNote: `No lugar de Katsu Kaishū`,
  meters: [`A cidade e seu povo`, `Sobrevivência da casa Tokugawa`, `Margem de negociação`],
  intro: [
    `Janeiro de 1868. Em Toba-Fushimi, ao sul de Kyoto, o exército do xogunato foi derrotado pelas forças do novo governo imperial.`,
    `O antigo xógum, Tokugawa Yoshinobu, deixou o Castelo de Osaka e voltou a Edo num navio de guerra. O novo governo o declarou “inimigo da corte” e marcha para o leste.`,
    `Mais de um milhão de pessoas vivem em Edo. Se virar campo de batalha, a cidade vai arder.`,
    `Você é Katsu Kaishū, comissário do Exército do antigo xogunato. As datas seguem o antigo calendário lunar japonês da época.`
  ],
  endings: [
    { title: `Uma rendição sem sangue`, text: `O Castelo de Edo foi entregue sem um único tiro. A cidade de um milhão não ardeu, e a casa Tokugawa sobreviveu.` },
    { title: `A cidade poupada, a guerra continua`, text: `A maior parte de Edo escapou dos combates. Mas antigos vassalos sem nada a perder continuaram lutando pelo país por muito tempo.` },
    { title: `Edo em chamas`, text: `Decisão após decisão, você transformou Edo num campo de batalha. A cidade ardeu, e muitas vidas se perderam.` }
  ],
  epilogue: `Na história real, o Castelo de Edo foi entregue ao novo governo sem luta no 11º dia do 4º mês de 1868. No mesmo dia, Yoshinobu deixou Edo para ficar em reclusão em Mito. No 5º mês, o Shōgitai, entrincheirado em Ueno, foi derrotado, e a guerra seguiu para o nordeste e para Hakodate. Tayasu Kamenosuke, mais tarde Tokugawa Iesato, tornou-se chefe da casa Tokugawa, que sobreviveu como um domínio de 700.000 koku em Sunpu. Mais tarde naquele ano, Edo passou a se chamar Tóquio.`,
  turns: [
    {
      clock: `Fim do 1º mês de 1868`,
      title: `Lutar ou submeter-se?`,
      sit: `Dia após dia, há conselhos no Castelo de Edo. O comissário de finanças Oguri Tadamasa e outros defendem enfrentar o exército imperial em Hakone e encurralá-lo com a frota do xogunato a partir da baía de Suruga. Acredita-se que a marinha do xogunato seja mais forte que a do novo governo. Mas Yoshinobu diz que não deseja desafiar a corte, e Oguri foi demitido. Você acaba de se tornar comissário do Exército. Agora cabe a você definir o rumo.`,
      rep: [
        { f: `Um oficial da marinha`, t: `Com o Kaiyō Maru e os demais, nossos navios de guerra superam tudo o que o novo governo tem. No mar, não podemos perder.` },
        { f: `Um vassalo linha-dura`, t: `Todos os domínios do leste estão do lado dos Tokugawa. O exército imperial é só uma colcha de retalhos de homens de Satsuma e Chōshū. Não passa de Hakone.`, why: `Depois da derrota em Toba-Fushimi, muitos domínios passaram a apoiar o novo governo. O exército imperial avançou por três estradas principais, e a maioria dos domínios no caminho o deixou passar sem luta.` },
        { f: `Intérprete da legação francesa`, t: `O ministro Léon Roches diz que a França está pronta para ajudar se o xogunato lutar.` }
      ],
      inv: `Você mandou vigiar os domínios. A maioria dos domínios ao longo da Tōkaidō já se prepara para deixar o exército imperial passar. “O leste todo está conosco” não passava de ilusão.`,
      adv: {
        c: `Se lutarmos, Edo e seu povo serão os primeiros a arder. Demonstre submissão e abra caminho para conversas.`,
        a: `Os domínios do leste estão conosco, e dominamos o mar. Se os enfrentarmos em Hakone, ainda podemos vencer.`,
        d: `Comparando o armamento, o apoio francês aumentaria muito as chances de vitória do antigo xogunato.`
      },
      flawWhy: `Ares tomou como fato a afirmação do vassalo de que “o leste todo está conosco”. Na realidade, muitos domínios já apoiavam o novo governo.`,
      opt: [
        { l: `Aconselhar resistência total`, d: `O exército defende Hakone enquanto a frota ataca a partir da baía de Suruga.`,
          ok: `As defesas em Hakone estão montadas. Mas o novo governo chama isso de “rebelião de um inimigo da corte” e acelera os planos de um ataque geral.`,
          ng: `Um domínio após o outro se une ao novo governo, e a linha de Hakone é contornada pelo flanco. A guerra está se aproximando de Edo.`,
          tl: `O antigo xogunato resiste em Hakone. A Tōkaidō vira campo de batalha.` },
        { l: `Aconselhar submissão e buscar negociar`, d: `Torne pública a submissão de Yoshinobu e diga ao novo governo que ele não lutará. Depois, procure alguém com quem conversar.`,
          ok: `No 2º mês, Yoshinobu mudou-se para o templo Kan'ei-ji, em Ueno, e pôs-se em reclusão. Os linha-dura ferviam, mas um caminho para as conversas se abrira.`,
          ng: `Você mostrou que não vai lutar. Mas o exército imperial continua marchando, e os linha-dura o chamam de covarde pelas costas.` },
        { l: `Revidar com apoio francês`, d: `Aceite conselheiros militares e armas da França e enfrente o exército imperial.`,
          ok: `Você tem as armas. Mas a Grã-Bretanha pende cada vez mais para o novo governo, e a guerra civil vira uma disputa entre potências estrangeiras.`,
          ng: `Por depender de estrangeiros, o antigo xogunato perdeu apoio no país. O novo governo jurou esmagar “o inimigo da corte que se aliou a estrangeiros”.`,
          tl: `O antigo xogunato segue lutando com ajuda francesa. A rivalidade entre Grã-Bretanha e França transborda para a guerra civil.` }
      ],
      hist: `Yoshinobu rejeitou o apelo para lutar e demitiu Oguri Tadamasa. Diz-se também que recusou a oferta de ajuda do ministro francês Roches. No 2º mês, mudou-se para o Kan'ei-ji, em Ueno, e pôs-se em reclusão em sinal de submissão. Como comissário do Exército, Katsu passou a buscar um meio de negociar com o novo governo.`,
      lesson: `Ao contar seus aliados, separe a esperança dos fatos. Quanto mais alto alguém diz que “todos estão conosco”, mais vale a pena verificar.`,
      histTl: `Yoshinobu escolheu a submissão e recolheu-se ao Kan'ei-ji`
    },
    {
      clock: `Início do 3º mês de 1868`,
      title: `Um enviado a Sunpu`,
      sit: `O exército imperial chegou a Sunpu, a atual Shizuoka. Dizem que o ataque geral a Edo está marcado para o dia 15. Quem de fato conduz a campanha no quartel-general é Saigō Takamori, de Satsuma. Outros enviados já foram antes com apelos, mas nenhuma resposta clara voltou. Yamaoka Tetsutarō (Tesshū), um dos guardas de Yoshinobu, pediu para ser enviado a Sunpu. Em sua casa, você mantém detido Masumitsu Kyūnosuke, um samurai de Satsuma capturado no ano anterior.`,
      rep: [
        { f: `Do palácio interno`, t: `A princesa Kazu (Seikan'in-no-miya) também apela à corte para que a casa Tokugawa sobreviva.` },
        { f: `Um inspetor`, t: `Yamaoka é um ótimo espadachim, mas nunca negociou nada. Ninguém sabe se ele sequer consegue atravessar as linhas inimigas até Sunpu.` },
        { f: `Um capitão linha-dura`, t: `Saigō não vai parar até ter a cabeça do senhor Yoshinobu. Qualquer enviado nosso será simplesmente abatido.`, why: `Saigō reuniu-se com Yamaoka em Sunpu e apresentou condições para a rendição. Estava disposto a negociar. Recusar-se a mandar um enviado com base nessa suposição teria jogado fora a oportunidade.` }
      ],
      inv: `Você mandou sondar o clima em Sunpu. Alguns no quartel-general parecem querer tomar Edo sem luta, se as condições forem adequadas. Não há informação sólida de que Saigō se recuse a conversar.`,
      adv: {
        c: `A determinação de Yamaoka é real. Se Masumitsu, de Satsuma, for com ele, será mais fácil atravessar o acampamento inimigo.`,
        a: `Mande um enviado e eles só verão nossa fraqueza. Reforce as defesas e não lhes dê motivo para atacar.`,
        d: `Pela força do exército imperial e pela velocidade do avanço, a probabilidade de as conversas darem certo é baixa. Os recursos devem ir para a defesa.`
      },
      flawWhy: `Laplace calculou as chances das conversas apenas pela diferença de tropas. Deixou de fora que Saigō também tinha razões para tomar Edo sem luta.`,
      opt: [
        { l: `Enviar Yamaoka com uma carta, junto de Masumitsu`, d: `Escreva uma carta a Saigō e entregue-a a Yamaoka. Mande com ele o homem de Satsuma, Masumitsu, para ajudá-lo a atravessar as linhas inimigas.`,
          ok: `No dia 9, Yamaoka encontrou Saigō em Sunpu. Saigō apresentou condições para a rendição e mostrou-se disposto a se reunir com você.`,
          ng: `Yamaoka chegou a Sunpu, mas nada ficou totalmente acertado. Ainda assim, agora você tem um meio de falar diretamente com Saigō.` },
        { l: `Enviar uma missão formal de altos funcionários`, d: `Ponha funcionários de alto escalão à frente e envie-a ao quartel-general como missão oficial.`,
          ok: `A missão chegou ao quartel-general. Mas o tempo se gastou em questões de protocolo, e as condições em si não avançaram.`,
          ng: `A grande missão foi detida na estrada e perdeu dias antes de chegar a Sunpu.`,
          tl: `Uma missão formal é detida na estrada e perde um tempo precioso.` },
        { l: `Não mandar enviado e reforçar as defesas`, d: `Não espere nada das conversas. Fortifique Edo e aguarde o que o outro lado fará.`,
          ok: `As defesas de Edo estão mais fortes. Mas o quartel-general começa a achar que a submissão é só da boca para fora.`,
          ng: `A notícia das novas defesas chegou ao novo governo e endureceu sua decisão de atacar.`,
          tl: `Nenhum enviado é mandado, e Edo é fortificada. O novo governo fica ainda mais decidido a atacar.` }
      ],
      hist: `Katsu encontrou Yamaoka pela primeira vez e, confiando em sua determinação, entregou-lhe uma carta para Saigō. Com Masumitsu Kyūnosuke ao lado, Yamaoka atravessou os acampamentos do exército imperial e chegou a Sunpu. Segundo a tradição, ele se anunciou assim: “Yamaoka Tetsutarō, vassalo de Tokugawa Yoshinobu, inimigo da corte, pedindo passagem.” No dia 9, Yamaoka encontrou Saigō.`,
      lesson: `A negociação começa por descobrir se o outro lado está disposto a ouvir. Decidir que “não adianta” é, em si, uma aposta.`,
      histTl: `Yamaoka Tesshū encontrou Saigō em Sunpu`
    },
    {
      clock: `Por volta do 10º dia do 3º mês de 1868`,
      title: `Preparar-se para o fracasso`,
      sit: `Yamaoka está de volta. Saigō apresentou sete condições, entre elas entregar Yoshinobu ao domínio de Bizen, render o Castelo de Edo e ceder navios de guerra e armas. Yamaoka argumentou com firmeza que uma condição, entregar Yoshinobu a outro domínio, jamais poderia ser aceita. Saigō concordou em deixá-la em aberto e em reunir-se com você. O encontro é no dia 13. O ataque está marcado para o dia 15. Se as conversas fracassarem, Edo será um campo de batalha dois dias depois.`,
      rep: [
        { f: `Chefe de uma brigada de incêndio`, t: `As brigadas de incêndio de Edo se movem à palavra dos chefes. Diga o que precisa, e agimos na hora.` },
        { f: `Chefe dos barqueiros`, t: `Se reunirmos os barcos do porto e dos rios, podemos levar o povo da cidade através da baía até Bōsō.` },
        { f: `Um vassalo`, t: `O exército imperial prometeu não fazer mal ao povo de Edo. Não precisa se preocupar com a cidade.`, why: `Nenhuma promessa assim fora confirmada. Um ataque geral teria significado combates de rua e incêndios, com graves danos à população.` }
      ],
      inv: `Você mandou verificar as proclamações do novo governo. Em lugar nenhum há promessa de não fazer mal à população. O vassalo apenas ouvira um boato.`,
      adv: {
        c: `Ouvi dizer que o exército imperial não fará mal ao povo. Preparar incêndios só poria as pessoas em perigo. Apostemos tudo nas conversas.`,
        a: `Anuncie por toda Edo que estamos prontos para incendiá-la, e deixe que eles saibam. É a carta mais forte que podemos jogar.`,
        d: `A chance de as conversas fracassarem não é zero. Preparar-se para limitar os danos no pior caso também compensa em valor esperado.`
      },
      flawWhy: `Minerva confiou numa “promessa” que ninguém havia confirmado. Por zelo pelas vidas, estava disposta a abrir mão do único plano que protegeria a população se as conversas fracassassem.`,
      opt: [
        { l: `Preparar em sigilo a terra arrasada e a evacuação`, d: `Se as conversas fracassarem, barre o exército imperial com fogo e retire a população de barco. Inclua discretamente no plano os chefes das brigadas e os barqueiros.`,
          ok: `Os preparativos foram feitos sem que ninguém notasse. No encontro, você terá um último recurso.`,
          ng: `Os preparativos estão prontos, mas a notícia vazou em parte da cidade e a inquietação se espalha.` },
        { l: `Não preparar nada e apostar tudo nas conversas`, d: `Sem incêndios, sem barcos. Não tome nenhuma medida que ponha a cidade em risco.`,
          ok: `A cidade permaneceu calma. Mas você vai para o encontro com poucas cartas na mão.`,
          ng: `O novo governo percebeu que o antigo xogunato não tinha mais opções. Você está em desvantagem antes mesmo de as conversas começarem.`,
          tl: `Nenhum plano é feito para o fracasso, e Katsu perde poder de barganha nas conversas.` },
        { l: `Anunciar abertamente que vai incendiar a cidade`, d: `Proclame por toda Edo que a cidade arderá se as conversas fracassarem, para pressionar o novo governo.`,
          ok: `O novo governo ficou cauteloso. Mas a cidade mergulhou no caos, e as estradas se encheram de gente em fuga.`,
          ng: `A proclamação lançou a cidade em pânico, e incêndios irromperam na confusão. O novo governo acusou o antigo xogunato de fazer Edo de refém.`,
          tl: `O antigo xogunato anuncia que vai incendiar Edo. A cidade entra em pânico.` }
      ],
      hist: `Diz-se que Katsu preparou um plano para o caso de um ataque geral: atear fogo no caminho do exército imperial para deter seu avanço e levar a população de barco a um lugar seguro. Diz-se também que conversou com o chefe de brigada Shinmon Tatsugorō e outros. O plano nunca foi tornado público nem usado.`,
      lesson: `Entre numa negociação com um plano para o caso de ela fracassar. Com uma alternativa na mão, você não precisa aceitar condições insuportáveis.`,
      histTl: `Preparou em sigilo a terra arrasada e a evacuação caso as conversas fracassassem`
    },
    {
      clock: `14º dia do 3º mês de 1868`,
      title: `O encontro na residência de Satsuma`,
      sit: `Ontem, você se reuniu com Saigō na residência do domínio de Satsuma em Edo. Hoje é o segundo encontro. Você precisa dar sua resposta às sete condições. Muitos antigos vassalos dizem preferir lutar a entregar o castelo e os navios. O ataque está marcado para amanhã.`,
      rep: [
        { f: `Fonte próxima à legação britânica`, t: `Dizem que o ministro Harry Parkes é fortemente contra atacar um lado que já se submeteu. Parece que disse isso a um enviado do novo governo.` },
        { f: `Um dos seus assistentes no encontro`, t: `Saigō falou como se ainda houvesse espaço para discutir o tratamento a ser dado ao próprio senhor Yoshinobu.` },
        { f: `Um capitão linha-dura`, t: `Saigō não pode cancelar o ataque diante do seu exército. As conversas são uma armadilha para ganhar tempo. Só nos resta ameaçá-lo com o plano do fogo.`, why: `Depois deste encontro, Saigō suspendeu o ataque e voltou ele mesmo a Kyoto para discutir as condições. As conversas não eram armadilha. Uma ameaça poderia ter destruído um acordo quase fechado.` }
      ],
      inv: `Você sondou alguém que conhece os bastidores do quartel-general. Comenta-se que estão dispostos a suspender o ataque. Nada indica uma armadilha.`,
      adv: {
        c: `Não rompa a submissão. Peça com cortesia apenas os pontos de que não podemos abrir mão, como o tratamento do senhor Yoshinobu. Saigō deve ter as próprias razões para evitar a luta.`,
        a: `As conversas são uma armadilha. Revele o plano do fogo e faça-o retirar todas as condições.`,
        d: `Se aceitarmos todas as condições, a probabilidade de fracasso cai a zero. É a escolha mais segura.`
      },
      flawWhy: `Ares baseou seu conselho no relato de que as conversas eram uma armadilha. Saigō já estava disposto a suspender o ataque.`,
      opt: [
        { l: `Aceitar as sete condições como estão`, d: `Aceite tudo, inclusive a entrega de Yoshinobu ao domínio de Bizen.`,
          ok: `O ataque foi detido. Mas, quando os vassalos souberam que seu senhor seria entregue a outro domínio, ficaram furiosos, e muitos desertaram.`,
          ng: `A aceitação das condições incendiou os linha-dura, e brigas estouraram por toda Edo.`,
          tl: `O antigo xogunato aceita as sete condições. Vassalos desertam em grande número.` },
        { l: `Manter a submissão e pedir clemência para Yoshinobu`, d: `Mostre-se pronto a entregar o castelo e as armas. Depois peça clemência, como deixar Yoshinobu viver recluso em seu domínio natal de Mito.`,
          ok: `Saigō suspendeu o ataque do dia seguinte. Partiu para Kyoto com a sua resposta.`,
          ng: `Saigō adiou o ataque, mas o destino das condições agora depende de conversas em Kyoto. O desfecho ainda é incerto.` },
        { l: `Revelar o plano do fogo e exigir o fim das condições`, d: `Diga que está pronto para incendiar Edo e faça-o retirar todas as condições.`,
          ok: `Saigō adiou o ataque. Mas no novo governo cresceram as vozes de que não se deve ceder a ameaças.`,
          ng: `As conversas fracassaram. O ataque começou, e incêndios se ergueram por toda Edo.`,
          tl: `Katsu ameaça Saigō com o plano de terra arrasada. As conversas fracassam, e o ataque começa.` }
      ],
      hist: `Nos dias 13 e 14, Katsu e Saigō se reuniram nas residências de Satsuma em Edo. Diz-se que Katsu pediu um tratamento clemente, como deixar Yoshinobu viver recluso em Mito, e tratou de como o castelo e as armas seriam entregues. Saigō suspendeu o ataque do dia seguinte e voltou a Kyoto para consultas. Diz-se também que a notícia de que o ministro britânico Parkes se opunha ao ataque chegou a Saigō, mas os historiadores debatem o quanto isso pesou em sua decisão.`,
      lesson: `Reduza ao único ponto de que você não pode abrir mão e ceda no restante. Aceitar tudo e rejeitar tudo arruínam uma negociação.`,
      histTl: `Katsu e Saigō se reuniram. O ataque a Edo foi suspenso.`
    },
    {
      clock: `Início do 4º mês de 1868`,
      title: `O dia da entrega do castelo`,
      sit: `Depois das conversas em Kyoto, o novo governo anunciou suas condições. Yoshinobu viverá recluso em Mito. O Castelo de Edo será entregue no 11º dia do 4º mês. Os navios de guerra e as armas também serão entregues. Mas há boatos de que parte do exército planeja deixar o castelo e lutar em outro lugar. Enomoto Takeaki, da marinha, reluta em entregar os navios. Quanta terra a casa Tokugawa conservará ainda não foi decidido.`,
      rep: [
        { f: `Um oficial do exército`, t: `Soldados que querem lutar estão se reunindo em torno de Ōtori Keisuke, o comissário de infantaria.` },
        { f: `Um funcionário das finanças`, t: `Enquanto as terras dos Tokugawa e o futuro dos vassalos não forem definidos, dezenas de milhares de antigos vassalos não têm como ganhar a vida. Essa é a raiz da revolta.` },
        { f: `Um capitão linha-dura`, t: `Dê-me mais um mês antes da entrega, e eu convenço todos eles.`, why: `Esse capitão não tinha nenhum poder sobre as outras unidades. Na verdade, Ōtori Keisuke e outros tiraram suas tropas de Edo por volta da entrega. Um adiamento só teria mostrado ao novo governo que a promessa não seria cumprida.` }
      ],
      inv: `Você mandou vigiar as unidades. Os planos de deserção já estão bem adiantados, muito além do que um capitão poderia deter. Os soldados estão revoltados porque não veem futuro para a casa Tokugawa nem para si mesmos.`,
      adv: {
        c: `Cumpra a promessa da entrega e pressione o novo governo para definir logo o futuro da casa Tokugawa. Se os vassalos virem um caminho, a raiva esfriará.`,
        a: `Entregue o castelo como prometido. Deixe os linha-dura por conta própria.`,
        d: `Os linha-dura são muitos. Adiar a entrega até que sejam convencidos minimiza a probabilidade de um choque.`
      },
      flawWhy: `Laplace tratou como dado a promessa do capitão de que um adiamento convenceria a todos. Deixou de fora que o adiamento custaria a confiança do novo governo e que não havia meio real de convencê-los.`,
      opt: [
        { l: `Entregar o castelo e seguir dialogando com os linha-dura`, d: `Entregue o castelo no dia 11. Continue tentando convencer os linha-dura, mas sem forçá-los.`,
          ok: `O Castelo de Edo foi entregue sem derramamento de sangue. Mas Ōtori Keisuke e outros deixaram Edo com suas tropas, e a frota de Enomoto conservou a maior parte dos navios. A guerra continuará em outro lugar.`,
          ng: `O castelo foi entregue, mas o Shōgitai se reuniu em Ueno, e faíscas de conflito permaneceram dentro de Edo.` },
        { l: `Adiar a entrega e convencê-los antes`, d: `Peça que a data da entrega seja adiada até que os linha-dura sejam convencidos.`,
          ok: `O adiamento foi concedido, mas a desconfiança do novo governo se aprofundou. A persuasão dos linha-dura não leva a lugar nenhum.`,
          ng: `O novo governo viu o adiamento como quebra de promessa e voltou a preparar um ataque geral.`,
          tl: `Katsu pede o adiamento da entrega. O novo governo volta a preparar um ataque geral.` },
        { l: `Entregar o castelo e exigir rapidez sobre os Tokugawa`, d: `Cumpra a promessa da entrega. Ao mesmo tempo, pressione o novo governo a definir logo a sobrevivência e as terras da casa Tokugawa, e use isso para mostrar aos vassalos um modo de viver.`,
          ok: `O castelo foi entregue sem derramamento de sangue. Como o futuro da casa Tokugawa foi definido cedo, menos antigos vassalos aderiram à luta.`,
          ng: `O castelo foi entregue, mas o novo governo não teve pressa em decidir. Ainda assim, o caminho para a sobrevivência da casa Tokugawa foi traçado cedo.`,
          tl: `Entregue o castelo, o destino dos Tokugawa é decidido cedo, e menos vassalos pegam em armas.` }
      ],
      hist: `No 11º dia do 4º mês, o Castelo de Edo foi entregue ao novo governo, e Yoshinobu partiu para Mito. Mas, na mesma época, Ōtori Keisuke e outros tiraram suas tropas de Edo e continuaram lutando, do norte de Kantō até o nordeste. Enomoto Takeaki não entregou a maioria dos navios de guerra e mais tarde navegou para o norte. O Shōgitai, reunido em Ueno, foi atacado pelo exército imperial no 15º dia do 5º mês e derrotado num único dia. As terras dos Tokugawa só foram formalmente fixadas em 700.000 koku em Sunpu mais tarde, no fim do 5º mês.`,
      lesson: `Mesmo que você cumpra uma grande promessa, a inquietação permanece se os que ficaram não enxergam o futuro. Um acordo só está completo quando abrange como as pessoas viverão depois.`,
      histTl: `O Castelo de Edo foi entregue sem sangue. Alguns linha-dura deixaram Edo.`
    }
  ]
};

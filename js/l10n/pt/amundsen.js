window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `A corrida ao Polo Sul`,
  sub: `De trenó puxado por cães até o polo`,
  year: `1910 a 1912`,
  place: `Framheim, Baía das Baleias, Barreira de Gelo de Ross, Antártida`,
  role: `Líder da expedição antártica`,
  roleNote: `No lugar de Roald Amundsen`,
  meters: [`Vidas do grupo`, `Cães e suprimentos`, `Caminho até o polo`],
  intro: [
    `1909. Exploradores americanos anunciam, um após o outro, que chegaram ao Polo Norte.`,
    `O explorador norueguês Amundsen vinha se preparando para buscar o Polo Norte no Fram, um navio emprestado de Fridtjof Nansen.`,
    `Se o Polo Norte já não pode ser uma “primeira vez”, o único grande objetivo que resta é o Polo Sul. A expedição britânica de Robert Falcon Scott também está prestes a partir rumo a ele.`,
    `Você é o líder da expedição. O Fram deixou a Noruega e navega para o sul.`
  ],
  endings: [
    { title: `No polo, e todos em casa`, text: `Cinco homens estiveram no Polo Sul, e todos eles voltaram a Framheim. O planejamento cuidadoso manteve as pessoas vivas no continente mais frio.` },
    { title: `Uma chegada custosa`, text: `Você chegou ao polo. Mas perdeu a união do grupo e boa parte dos suprimentos, e ficaram lembranças amargas.` },
    { title: `Um sonho perdido no gelo`, text: `O grupo nunca chegou ao polo e não teve escolha senão voltar através do frio cortante.` }
  ],
  epilogue: `Na história real, Amundsen e quatro companheiros chegaram ao Polo Sul em 14 de dezembro de 1911, os primeiros seres humanos a fazê-lo. Depois de uma jornada de cerca de três meses, os cinco voltaram a Framheim em 25 de janeiro de 1912. O grupo de cinco de Scott chegou ao polo em 17 de janeiro de 1912 e encontrou a bandeira e a barraca norueguesas. Os cinco morreram no caminho de volta, e seus corpos foram achados em novembro daquele ano. Scott continuou escrevendo seu diário até os últimos dias.`,
  turns: [
    {
      clock: `Setembro de 1910, Madeira`,
      title: `Revelar o destino`,
      sit: `O Fram fez escala na Ilha da Madeira, no Atlântico. A maior parte da tripulação acredita que vai para o Ártico. Mas você decidiu em segredo ir para o Polo Sul. Só poucas pessoas conhecem o plano. O dinheiro arrecadado para uma expedição ártica e o navio emprestado de Nansen eram destinados ao Ártico. Na Antártida, a expedição britânica de Scott já está à frente nos preparativos.`,
      rep: [
        { f: `Imediato`, t: `Se continuarmos rumo ao sul, a tripulação vai perceber cedo ou tarde. Se continuarmos escondendo, não manteremos a confiança deles no gelo.` },
        { f: `Um tripulante`, t: `É só não dizer nada a Scott. Se ele não souber, não vai se apressar.`, why: `Buscar o mesmo objetivo sem avisar o outro lado seria depois denunciado como um ataque traiçoeiro. Que o Fram rumava para o sul acabaria vindo à tona.` },
        { f: `Contato na Noruega`, t: `Muitos dos que deram dinheiro acreditam que se trata de um plano para o Ártico.` }
      ],
      inv: `Você verificou o plano de suprimentos e portos. Ir para o sul significa fazer escala em portos da Austrália ou da Nova Zelândia, onde a notícia vai se espalhar. Não há como manter segredo.`,
      adv: {
        c: `Nossa promessa aos patrocinadores era o Ártico. Devemos avisar a Noruega primeiro e obter permissão antes de seguir.`,
        a: `Conte a toda a tripulação aqui mesmo, e conte a Scott também. Vamos competir às claras.`,
        d: `Quanto menos revelarmos, mais lenta será a reação do outro lado. Não avisar Scott aumenta nossas chances de chegar primeiro.`
      },
      flawWhy: `Laplace calculou apenas quanto o rival ficaria para trás. Deixou de fora a honra e o apoio que você perderia se depois isso fosse visto como um ataque traiçoeiro.`,
      opt: [
        { l: `Contar à tripulação e telegrafar a Scott`, d: `Na Madeira, diga a toda a tripulação que você vai para a Antártida e que quem quiser sair pode sair. Mande um telegrama curto a Scott.`,
          ok: `Todos os tripulantes concordaram em ir para a Antártida. O telegrama dizia apenas que o Fram seguia para a Antártida. A corrida agora era às claras.`,
          ng: `A tripulação concordou, mas em casa a mudança de planos causou surpresa e críticas.` },
        { l: `Seguir sem avisar Scott`, d: `Conte sobre a Antártida só à tripulação e esconda do mundo exterior.`,
          ok: `O plano ficou escondido enquanto vocês navegavam para o sul. Mas você teme a reação quando vier à tona.`,
          ng: `O plano vazou num porto pelo caminho. Na Grã-Bretanha, espalhou-se o grito de “ataque traiçoeiro”.`,
          tl: `Ruma à Antártida sem avisar Scott. Depois é denunciado como ataque traiçoeiro.` },
        { l: `Voltar à Noruega para pedir permissão`, d: `Explique a mudança de plano aos patrocinadores, obtenha o consentimento e parta de novo.`,
          ok: `A maioria dos patrocinadores concordou. Mas a partida atrasou um ano, e você perdeu um verão antártico inteiro.`,
          ng: `A forte oposição à mudança de plano fez parte do dinheiro ser retirada.`,
          tl: `Volta para explicar a mudança de plano. A ida à Antártida atrasa um ano.` }
      ],
      hist: `Na Madeira, Amundsen disse à tripulação que iam para a Antártida. Conta-se que todos concordaram. Ele mandou a Scott um telegrama curto: “Tenho a honra de informar que o Fram segue para a Antártida.” Scott o recebeu na Austrália.`,
      lesson: `Ser honesto com um rival também protege a sua própria honra. Se algo não pode ficar escondido, seja o primeiro a revelar.`,
      histTl: `Contou à tripulação sobre a Antártida e telegrafou a Scott`
    },
    {
      clock: `Janeiro de 1911, Baía das Baleias`,
      title: `Cães ou pôneis?`,
      sit: `O Fram chegou à Baía das Baleias, na Barreira de Gelo de Ross. Aqui você vai construir sua base de inverno, Framheim. O polo fica a mais de 1.300 km. Como transportar as cargas decidirá tudo. O navio trouxe cerca de 100 cães da Groenlândia. Consta que o grupo de Scott planeja uma mistura de pôneis, trenós motorizados e cães, com os homens puxando eles mesmos os trenós no final. Antes do inverno, você também precisa montar depósitos de suprimentos ao longo da rota para o polo.`,
      rep: [
        { f: `Condutor de cães`, t: `Os cães correm longe com pouca comida. Um cão que enfraquece também pode virar comida para os outros cães e para os homens.` },
        { f: `Um tripulante`, t: `Cães não aguentam longas distâncias na barreira de gelo. Pôneis, como os britânicos usam, puxam cargas mais pesadas.`, why: `Pôneis suam e sofrem no frio e na neve. E a forragem deles também precisa ser transportada. Na expedição pela Passagem do Noroeste, Amundsen aprendera com os povos do extremo norte a usar trenós puxados por cães.` },
        { f: `Agrimensor`, t: `Se marcarmos cada depósito com uma linha de bandeiras estendida por vários quilômetros para cada lado, poderemos achá-lo mesmo que desviemos um pouco do rumo.` }
      ],
      inv: `Você reexaminou os registros do Ártico. Os cães não se resfriam na neve e precisam de pouca comida. Os pôneis são fracos no frio e na neve funda.`,
      adv: {
        c: `O plano de usar os cães como alimento é duro, mas é para proteger vidas humanas. Vamos montar o plano com base nos números.`,
        a: `Aposte na velocidade com cães e esquis. Devemos montar depósitos o mais ao sul possível antes do inverno.`,
        d: `Em peso puxado por animal, os pôneis superam de longe os cães. Usar pôneis maximiza a carga.`
      },
      flawWhy: `Laplace comparou apenas quanto peso um animal podia puxar. Deixou de fora a resistência ao frio e o peso da forragem.`,
      opt: [
        { l: `Ir de trenó com cães e de esqui`, d: `Leve as cargas em trenós puxados por cães enquanto os homens vão de esqui. Com as cargas mais leves, reduza o número de cães e use-os como alimento. Monte depósitos antes do inverno.`,
          ok: `No outono, havia depósitos de 80 a 82 graus sul. As linhas de bandeiras marcariam o caminho de volta.`,
          ng: `Vários cães enfraqueceram enquanto montavam os depósitos. Mesmo assim, os depósitos ficaram prontos.` },
        { l: `Usar pôneis e trenós motorizados`, d: `Leve cargas pesadas de uma só vez, com os cães de apoio.`,
          ok: `Os pôneis puxaram cargas pesadas. Mas começam a enfraquecer no frio, e o peso do feno pesa.`,
          ng: `Os pôneis enfraqueceram um após outro no frio, e os trenós motorizados quebraram. Cargas ficaram abandonadas na barreira de gelo.`,
          tl: `Parte com pôneis e trenós motorizados. Os pôneis fraquejam no frio, e as cargas não podem ser movidas.` },
        { l: `Os próprios homens puxam os trenós`, d: `Confie na própria força, não nos animais.`,
          ok: `O grupo avançou pouco a pouco. Mas os homens estão muito desgastados.`,
          ng: `Puxando trenós pesados dia após dia, os homens quase sucumbiram à fome e às queimaduras de frio.`,
          tl: `Os homens puxam eles mesmos os trenós e se esgotam.` }
      ],
      hist: `Amundsen planejou viajar de trenó puxado por cães e de esqui. Desde o início, contava em reduzir o número de cães à medida que as cargas ficassem mais leves e usá-los como alimento. Antes do inverno, montou depósitos de 80 a 82 graus sul e os marcou com linhas de bandeiras.`,
      lesson: `Ao escolher suas ferramentas, olhe o que funciona no ambiente real, não o desempenho no papel. O saber de quem conhece a terra pode vencer os números.`,
      histTl: `Escolheu cães e esquis e montou depósitos até 82 graus sul`
    },
    {
      clock: `Início de setembro de 1911`,
      title: `Hora de partir`,
      sit: `O longo inverno está acabando. A primavera antártica ainda é recente, e há dias em que a temperatura cai para cerca de 50 graus Celsius negativos. Você não consegue parar de pensar nos trenós motorizados de Scott. Não quer ser derrotado. Os cães recuperaram as forças durante o inverno. Alguns homens dizem que ainda é cedo demais.`,
      rep: [
        { f: `Observador do tempo`, t: `Esquentou um pouco nos últimos dias. Mas o começo da primavera muitas vezes volta a esfriar de repente.` },
        { f: `Um tripulante`, t: `Agora está mais quente. A primavera chegou. Se partirmos já, com certeza venceremos Scott.`, why: `O calor era só temporário. Poucos dias depois da partida, o frio voltou, abaixo de 50 graus negativos, e cães e homens sofreram queimaduras de frio.` },
        { f: `Johansen`, t: `Nem cães nem homens vão longe com este frio. Devemos esperar um pouco mais.` }
      ],
      inv: `Você revisou os registros de temperatura do inverno. Em muitos anos, um período quente nesta época é logo seguido de frio intenso.`,
      adv: {
        c: `Não podemos mudar o que Scott faz. O que podemos mudar é o nosso preparo. Vamos esperar o frio ceder.`,
        a: `Está esquentando. Devemos partir agora, antes que os trenós motorizados passem à nossa frente.`,
        d: `Em vez de mandar todos, é mais eficiente enviar primeiro um pequeno grupo para verificar o tempo.`
      },
      flawWhy: `Ares só temia ser vencido por Scott. Confundiu um breve período quente com a chegada da primavera e ignorou o perigo da volta do frio.`,
      opt: [
        { l: `Partir agora com os oito homens`, d: `Agora que esquentou, o grupo inteiro segue para o polo.`,
          ok: `Logo depois da partida, o frio voltou. Cães e homens sofreram queimaduras de frio, e vocês deixaram as cargas no depósito dos 80 graus e voltaram.`,
          ng: `Vários cães caíram no frio. Na volta, a coluna se desfez, e os homens chegaram à base em grupos espalhados.` },
        { l: `Esperar o frio ceder`, d: `Espere até outubro, quando a primavera estiver firme, e proteja as forças dos cães e dos homens.`,
          ok: `Em outubro, o frio cedeu. Cães e homens estavam em ótima forma quando chegou a hora de partir.`,
          ng: `Durante a espera, a preocupação com Scott deixou o grupo tenso. Mesmo assim, tudo ficou pronto.`,
          tl: `Adia a partida para outubro e protege as forças de cães e homens.` },
        { l: `Mandar um pequeno grupo na frente`, d: `Envie só dois ou três homens ao depósito para verificar o tempo e a neve.`,
          ok: `O grupo avançado voltou, mas com queimaduras de frio. Só descobriu que ainda estava frio demais.`,
          ng: `O pequeno grupo avançado ficou preso pelo frio, e os homens enviados para resgatá-lo também sofreram queimaduras de frio.`,
          tl: `Um pequeno grupo avançado fica preso pelo frio.` }
      ],
      hist: `Amundsen partiu com oito homens por volta de 8 de setembro de 1911. Mas, em poucos dias, o frio voltou, abaixo de 50 graus negativos, e cães e homens sofreram queimaduras de frio. O grupo deixou as cargas no depósito dos 80 graus e voltou. No caminho para a base, a coluna se desfez, e Johansen e Prestrud chegaram bem depois dos outros.`,
      lesson: `A ansiedade por causa de um rival entorta o julgamento. Antes de olhar o que o outro lado faz, verifique se as suas próprias condições estão prontas.`,
      histTl: `Partiu cedo demais em setembro e voltou por causa do frio`
    },
    {
      clock: `Meados de setembro de 1911, Framheim`,
      title: `Conflito no grupo`,
      sit: `O grupo que voltou chegou à base em partes espalhadas. Johansen chegou por último, trazendo Prestrud, com queimaduras de frio, horas depois dos primeiros homens. Diante de todos, Johansen criticou duramente a partida precoce e a decisão do líder de seguir na frente e deixar os retardatários para trás. Johansen é um explorador experiente, que viajou pelo Ártico com Nansen. O clima no grupo está pesado.`,
      rep: [
        { f: `Um tripulante`, t: `Johansen tem certa razão. Mas, se a autoridade do líder desmoronar, a jornada ao polo não vai se sustentar.` },
        { f: `Responsável médico`, t: `Vários homens têm queimaduras de frio. Não podemos partir de novo antes que todos se recuperem.` },
        { f: `Outro tripulante`, t: `Se os oito forem, teremos braços de sobra e será seguro. É só recomeçar com o grupo como está.`, why: `Quanto mais gente, mais comida e cães são necessários. Com o conflito dentro do grupo, as decisões no frio extremo deixariam de estar alinhadas.` }
      ],
      inv: `Você recalculou a comida e o número de cães. O grupo que vai ao polo teria mais margem se fosse reduzido a cerca de cinco.`,
      adv: {
        c: `Reconheça o erro e converse também com Johansen. Depois divida em um grupo polar e um grupo de reconhecimento separado.`,
        a: `Você precisa mostrar autoridade. Tire Johansen do grupo polar e dê a ele outra tarefa.`,
        d: `Quanto mais gente, mais ajuda há num acidente. Levar os oito é a escolha segura.`
      },
      flawWhy: `Laplace viu um grupo maior apenas como “seguro”. Deixou de fora a comida e os cães extras necessários e o perigo de avançar sem resolver o conflito.`,
      opt: [
        { l: `Reconhecer o erro e dividir o grupo`, d: `Admita que a partida precoce foi erro seu. Ouça também Johansen, depois reduza o grupo polar a cinco e envie o resto para explorar as terras a leste.`,
          ok: `O grupo se dividiu, mas com pouco ressentimento. A equipe de reconhecimento partiu orgulhosa de sua própria missão.`,
          ng: `As conversas se arrastaram, mas no fim todos aceitaram o novo plano.`,
          tl: `O líder admite o erro, e o grupo é reorganizado após uma conversa franca.` },
        { l: `Dispensar Johansen e seguir com cinco`, d: `Tire Johansen do grupo polar e mande-o com Prestrud e outros explorar as terras a leste. Cinco homens irão ao polo.`,
          ok: `Com o grupo polar reduzido a cinco, ele avançou com mais leveza. Mas Johansen ficou profundamente ferido.`,
          ng: `O grupo se dividiu, mas um clima pesado permaneceu na base.` },
        { l: `Recomeçar com os oito`, d: `Deixe o conflito como está e siga de novo para o polo com todos.`,
          ok: `O grupo partiu outra vez. Mas, a cada decisão, o líder e Johansen discordavam.`,
          ng: `As opiniões se dividiram pelo caminho, e o grupo hesitou. A comida e os cães também se gastaram mais depressa.`,
          tl: `Parte de novo com oito homens e um conflito aberto. Comida e cães se esgotam mais rápido.` }
      ],
      hist: `Amundsen tirou Johansen do grupo polar. Johansen foi enviado com Prestrud e Stubberud para explorar a Terra do Rei Eduardo VII, a leste. Cinco homens iriam ao polo. Conta-se que esse tratamento deixou um ressentimento duradouro entre Johansen e Amundsen.`,
      lesson: `O verdadeiro valor de um líder aparece mais quando ele é criticado. Admitir um erro e unir a equipe é mais forte, a longo prazo, do que calar as pessoas com autoridade.`,
      histTl: `Dispensou Johansen. Cinco homens partiram para o polo.`
    },
    {
      clock: `Dezembro de 1911`,
      title: `O polo`,
      sit: `Por volta de 20 de outubro, cinco homens partiram com quatro trenós e 52 cães. Cruzaram a Barreira de Gelo de Ross, subiram uma geleira pelas montanhas e chegaram ao planalto polar. Ali, como planejado, mataram 24 cães e chamaram o lugar de “Açougue”. Agora é meados de dezembro, e pela navegação estimada o polo está logo adiante. Mas, se você não puder provar que este é mesmo o polo, sua conquista pode ser posta em dúvida depois, como aconteceu com o Polo Norte.`,
      rep: [
        { f: `Navegador`, t: `Se medirmos a altura do sol com um sextante várias vezes, podemos reduzir o erro na nossa posição. Se alguns homens esquiarem pela área ao redor, teremos certeza de cercar o polo.` },
        { f: `Um tripulante`, t: `Não precisamos de observações. A navegação estimada basta. Devemos voltar depressa e contar ao mundo.`, why: `Alegações de chegada ao Polo Norte tinham sido questionadas. Sem registro de observações, a alegação sobre o Polo Sul também poderia ser posta em dúvida.` },
        { f: `Condutor de cães`, t: `Os cães que restam estão em boa forma. Temos comida suficiente para alcançar os depósitos na volta.` }
      ],
      inv: `Você conferiu a comida e o combustível restantes. Mesmo depois de alguns dias de observações, há de sobra para alcançar os depósitos na volta.`,
      adv: {
        c: `Faça observações repetidas e deixe um registro sólido. Também devemos deixar uma barraca e uma carta para o grupo de Scott.`,
        a: `Alcançamos o objetivo. Vamos voltar já e levar a notícia um dia antes.`,
        d: `Para reduzir o erro ao mínimo absoluto, devemos esperar quantos dias forem precisos pelo melhor tempo e então observar.`
      },
      flawWhy: `Ares olhou apenas para a velocidade com que a notícia chegaria. Uma alegação sem prova não vale nada se for posta em dúvida depois.`,
      opt: [
        { l: `Observar várias vezes e deixar carta`, d: `Mande alguns homens esquiar pela área ao redor e repita as observações do sol. Arme uma barraca, hasteie a bandeira e deixe uma carta para Scott. Na volta, siga as bandeiras.`,
          ok: `Em 14 de dezembro, cinco homens estiveram no Polo Sul. Deixaram a bandeira e cartas na barraca “Polheim” e, na volta, acharam todos os depósitos sem falhar.`,
          ng: `As observações levaram mais tempo que o planejado. Mesmo assim, todos os depósitos na volta foram achados.` },
        { l: `Fincar a bandeira e voltar já`, d: `Pule as observações do ponto estimado e leve a notícia o mais rápido possível.`,
          ok: `O grupo voltou depressa. Mas havia pouca prova da chegada, e surgiram dúvidas.`,
          ng: `Depois do retorno, a falta de registros de observação virou problema. A própria chegada foi posta em dúvida.`,
          tl: `Pula as observações e volta. A chegada é posta em dúvida.` },
        { l: `Esperar o melhor tempo possível`, d: `Fique no polo quantos dias forem precisos para eliminar todo erro.`,
          ok: `O registro ficou perfeito. Mas a comida restante começou a parecer pouca.`,
          ng: `O tempo virou, e a comida e o combustível se esgotaram enquanto vocês esperavam. A volta virou uma luta contra a fome.`,
          tl: `Espera dias no polo, e a comida e o combustível quase acabam.` }
      ],
      hist: `Em 14 de dezembro de 1911, Amundsen e quatro companheiros chegaram ao Polo Sul. Os homens esquiaram pela área ao redor e repetiram as observações para confirmar a posição. Hastearam a bandeira na barraca “Polheim” e deixaram cartas para Scott e para o rei da Noruega. Em 25 de janeiro de 1912, os cinco voltaram juntos a Framheim. O grupo de cinco de Scott, que chegou ao polo cerca de um mês depois, morreu por inteiro no caminho de volta.`,
      lesson: `O momento em que você alcança o objetivo é quando precisa garantir a prova e o caminho de casa. O sucesso só se completa quando você volta vivo e a notícia pode ser acreditada.`,
      histTl: `Chegou ao Polo Sul em 14 de dezembro. Todos voltaram à base.`
    }
  ]
};

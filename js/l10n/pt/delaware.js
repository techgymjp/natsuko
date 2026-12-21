window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `A travessia do Delaware`,
  sub: `Através do rio congelado`,
  year: `dezembro de 1776`,
  place: `Margem oeste do rio Delaware, Pensilvânia`,
  role: `Comandante em Chefe do Exército Continental`,
  roleNote: `No lugar de George Washington`,
  meters: [`Exército preservado`, `Moral e opinião pública`, `Iniciativa`],
  intro: [
    `Dezembro de 1776. Seis meses depois da Declaração de Independência, o Exército Continental perdeu batalha após batalha.`,
    `Perdeu Nova York, foi expulso de Nova Jersey e escapou pelo rio Delaware para a Pensilvânia.`,
    `O alistamento de muitos soldados termina em 31 de dezembro. Quando chegar o ano novo, o próprio exército pode desaparecer.`,
    `Você é o Comandante em Chefe do Exército Continental. Do outro lado do rio, uma guarnição de soldados hessianos ocupa Trenton.`
  ],
  endings: [
    { title: `A chama da independência vive`, text: `Um único golpe através de um rio congelado acendeu o fogo num exército e num povo que estavam perto de desistir. A guerra continua, mas ninguém mais diz “acabou”.` },
    { title: `Um exército que aguentou`, text: `O exército sobreviveu ao inverno. Mas a notícia de vitória foi pequena, e a campanha da primavera parece difícil.` },
    { title: `À beira do rio congelado`, text: `Os soldados voltaram para casa, e o exército definhou. A esperança de independência congelou como o rio no inverno.` }
  ],
  epilogue: `Na história real, na Batalha de Trenton, na manhã de 26 de dezembro, o Exército Continental capturou cerca de 900 soldados hessianos. As perdas americanas foram muito leves. No fim do ano, Washington atravessou o rio de novo, prometeu uma gratificação e pediu aos seus homens que ficassem mais seis semanas. Muitos ficaram. Ele venceu depois em Assunpink Creek, em 2 de janeiro de 1777, e em Princeton, em 3 de janeiro, e o espírito da luta pela independência voltou à vida.`,
  turns: [
    {
      clock: `Meados de dezembro de 1776`,
      title: `Uma ofensiva de inverno`,
      sit: `Na margem da Pensilvânia, o Exército Continental está reduzido a poucos milhares de homens em condições de lutar. O inverno é a estação em que os exércitos descansam. A maior parte do exército britânico foi para os quartéis de inverno, deixando pequenas guarnições espalhadas por Nova Jersey. Do outro lado do rio, em Trenton, o coronel Johann Rall comanda cerca de 1.500 hessianos. O Congresso Continental deixou a Filadélfia. Os alistamentos estão prestes a terminar.`,
      rep: [
        { f: `Batedores da milícia`, t: `A milícia de Nova Jersey trava escaramuças em volta de Trenton quase toda noite. Os hessianos estão sempre em alerta e mal dormem.` },
        { f: `Ajudante de ordens`, t: `A maioria dos homens vai ficar até a primavera, mesmo depois de terminar o prazo. Não há pressa.`, why: `Os soldados da época davam como certo que voltariam para casa ao fim do prazo. Tinham poucos motivos para ficar num exército que só perdia. Na verdade, Washington só conseguiu manter muitos deles prometendo uma gratificação no fim do ano.` },
        { f: `Oficial de intendência`, t: `Alguns homens não têm sapatos. Também faltam cobertores.` }
      ],
      inv: `Você conversou com o comandante de cada regimento. Muitos soldados dizem abertamente: “Quando meu prazo acabar, vou para casa.” Quando chegar o ano novo, a maior parte do exército pode ter ido embora.`,
      adv: {
        c: `Os homens estão exaustos. Devemos descansar o exército nos quartéis de inverno e nos preparar para a primavera. A maioria vai ficar mesmo depois do fim do prazo.`,
        a: `Agora é a hora de atacar. Um inimigo em quartéis de inverno baixa a guarda. Vamos atacar Trenton, o alvo mais próximo.`,
        d: `Uma grande batalha tem baixa chance de sucesso. Mais pequenas incursões da milícia, enquanto esperamos o inimigo se desgastar, dão uma perda esperada menor.`
      },
      flawWhy: `Minerva confiou num relato otimista de que “os homens vão ficar”. Ela ignorou o prazo: depois do ano novo, talvez não sobrasse exército para descansar.`,
      opt: [
        { l: `Planejar um ataque surpresa de inverno a Trenton`, d: `Atravessar o rio em três pontos e atacar a guarnição de Trenton antes do amanhecer. Compartilhar o plano só com seus oficiais.`,
          ok: `Estava decidido: o exército atravessaria na noite de 25 de dezembro. A senha era “Vitória ou Morte”. O rosto dos homens mudou um pouco.`,
          ng: `O plano foi definido, mas a preparação dos barcos e canhões está atrasada. Mesmo assim, não há volta.` },
        { l: `Ir para os quartéis de inverno e esperar a primavera`, d: `Descansar os homens e refazer os suprimentos. Esperar o degelo para lutar de novo.`,
          ok: `Os homens descansaram um pouco. Mas o clima de derrota não mudou, e não vieram novos recrutas.`,
          ng: `Quando chegou o ano novo, os soldados cujo prazo tinha acabado foram para casa, um após o outro. O exército encolheu para cerca da metade.`,
          tl: `O Exército Continental vai para os quartéis de inverno. Muitos soldados partem no ano novo.` },
        { l: `Manter as incursões da milícia`, d: `Manter o exército principal parado e desgastar o inimigo com pequenas incursões da milícia.`,
          ok: `O inimigo se cansou, mas não houve notícia de uma grande vitória. Não foi suficiente para manter o ânimo dos homens.`,
          ng: `As incursões da milícia perderam força. Os britânicos preparam uma ofensiva de primavera.`,
          tl: `O exército principal fica parado. Só continuam pequenas escaramuças da milícia.` }
      ],
      hist: `Washington decidiu por uma ofensiva de inverno. O plano era atravessar o rio em três pontos e atacar a guarnição de Trenton. A senha era “Vitória ou Morte”. Por essa época, foi publicado “A Crise Americana”, de Thomas Paine. Conta-se que o trecho que começa com “Estes são os tempos que põem à prova a alma dos homens” foi lido em voz alta para as tropas.`,
      lesson: `“Descansar e se reconstruir” só funciona quando o tempo está do seu lado. Calcule primeiro o custo de esperar.`,
      histTl: `Decidiu por um ataque surpresa de inverno a Trenton`
    },
    {
      clock: `25 de dezembro, 23h00`,
      title: `O rio congelado`,
      sit: `Em McConkey's Ferry, a força principal de cerca de 2.400 homens começou a atravessar. Um regimento formado em grande parte por pescadores de Marblehead, Massachusetts, rema os grandes barcos Durham de fundo chato. Blocos de gelo descem o rio e, conforme a noite avança, chegam neve e granizo. O plano era terminar a travessia até a meia-noite, mas os 18 canhões e os cavalos estão atrasando tudo.`,
      rep: [
        { f: `Oficial de artilharia`, t: `Vai levar mais algumas horas para passar todos os canhões. Mas, se a neve molhar os mosquetes, os canhões serão a única coisa com que poderemos contar.` },
        { f: `Barqueiro`, t: `O gelo não para de bater nos barcos. Mesmo assim, ainda conseguimos fazê-los atravessar.` },
        { f: `Morador local`, t: `Dizem que o inimigo em Trenton sabe da travessia desta noite e está esperando vocês.`, why: `Os hessianos tinham sido postos em alerta várias vezes pelas incursões da milícia, mas não sabiam da travessia do exército principal. Mais cedo naquela noite, houve uma pequena incursão, e conta-se que os hessianos a tomaram pelo ataque anunciado nos boatos e relaxaram depois.` }
      ],
      inv: `Você mandou batedores à outra margem. Em volta de Trenton, não há sinal de que o inimigo esteja se preparando para uma grande força. A neve também dificulta a visão.`,
      adv: {
        c: `Deixe os canhões para trás. Só com os homens, atravessamos mais rápido e chegamos antes do amanhecer.`,
        a: `Devemos seguir mesmo atrasados. Com essa neve, os canhões são as únicas armas em que podemos confiar.`,
        d: `Há um relato de que o inimigo está nos esperando. Somado ao atraso, a chance de uma surpresa bem-sucedida cai abaixo de 30%. Recomendo cancelar esta noite.`
      },
      flawWhy: `Laplace colocou um boato não confirmado direto na sua estimativa de probabilidade. Também deixou de fora o custo de perder o exército no fim do ano.`,
      opt: [
        { l: `Terminar a travessia com os canhões, mesmo atrasado`, d: `O cronograma desandou, mas faça o exército inteiro e os canhões atravessarem antes de marchar.`,
          ok: `Por volta das 3h, o exército inteiro e seus 18 canhões estavam do outro lado. Eram cerca de três horas de atraso, mas a neve também cega o inimigo.`,
          ng: `Quando a travessia terminou, o amanhecer estava próximo. Os homens estavam congelados, e alguns quase caíram no rio.` },
        { l: `Cancelar esta noite e voltar`, d: `A surpresa depende de coisas que desandaram. Traga o exército de volta em segurança e espere outra chance.`,
          ok: `O exército voltou em segurança. Mas o fim do ano vai chegar antes de outra chance.`,
          ng: `Na volta, o gelo bloqueou os barcos, e o exército ficou dividido entre as duas margens.`,
          tl: `A travessia é cancelada no meio. A chance de um ataque surpresa se perde.` },
        { l: `Deixar os canhões e apressar os homens`, d: `Deixar para trás os canhões pesados e os cavalos e tentar chegar antes do amanhecer só com os homens.`,
          ok: `Os homens atravessaram rápido. Mas ninguém sabe quantos mosquetes encharcados de neve vão disparar.`,
          ng: `A neve encharcou os mosquetes, e muitos homens não conseguiam atirar. Os canhões com que poderiam contar ficaram do outro lado do rio.`,
          tl: `O exército atravessa sem os canhões. Mosquetes encharcados falham no combate.` }
      ],
      hist: `A travessia atrasou cerca de três horas. O exército inteiro estava do outro lado por volta das 3h e começou a marchar por volta das 4h. O regimento de Marblehead do coronel John Glover remou os barcos, e o coronel Henry Knox, da artilharia, dirigiu a travessia. Todos os 18 canhões chegaram à outra margem.`,
      lesson: `Quando o cronograma desandar, volte ao objetivo da missão. Às vezes, voltar atrás custa mais do que o próprio atraso.`,
      histTl: `Atravessou o Delaware com os canhões, cerca de três horas atrasado`
    },
    {
      clock: `26 de dezembro, 4h00`,
      title: `Não virá ajuda`,
      sit: `Logo depois do início da marcha, chegaram notícias. A força do general James Ewing, que devia atravessar em frente a Trenton, não conseguiu passar por causa do gelo. Mais ao sul, a força do coronel John Cadwalader também parece ter voltado depois de não conseguir passar seus canhões. Trenton fica a cerca de 14 km (9 milhas). O plano de chegar antes do amanhecer acabou. Você terá de atacar à luz do dia.`,
      rep: [
        { f: `Mensageiro da coluna direita`, t: `A neve e o granizo molharam a pólvora de muitos mosquetes.` },
        { f: `Batedor`, t: `Ontem à noite, outra patrulha nossa parece ter atacado um posto avançado na periferia de Trenton. O inimigo pode estar em alerta maior.` },
        { f: `Guia local`, t: `Os hessianos em Trenton estão caídos de bêbados por causa do Natal. Não vão acordar antes do meio-dia.`, why: `A história de que “os hessianos estavam bêbados” se espalhou anos depois, mas as provas são fracas. A maioria dos historiadores acredita que os soldados estavam esgotados por dias de alerta, não caídos de bêbados. Na verdade, os hessianos tentaram rapidamente formar fileiras e revidar.` }
      ],
      inv: `Você verificou com milicianos que tinham voltado de Trenton. Os hessianos estão cansados depois de dias de alerta, mas ninguém os viu caídos de bêbados. Há sentinelas postadas.`,
      adv: {
        c: `Não há reforços, os mosquetes estão molhados e o dia está nascendo. Se nos importamos com a vida dos homens, devemos voltar agora.`,
        a: `O inimigo está caído de bêbado. Esqueça as formações. Vamos todos invadir a cidade de uma vez.`,
        d: `Se nos dividirmos em duas colunas e bloquearmos as saídas da cidade, podemos cortar a fuga deles. Se os mosquetes não dispararem, contar com canhões e baionetas dá o maior valor esperado.`
      },
      flawWhy: `Ares baseou seu conselho na história do guia de que “o inimigo está caído de bêbado”. Essa lenda popular, que se espalhou depois, não tem provas sólidas.`,
      opt: [
        { l: `Avançar em duas colunas e atacar à baioneta`, d: `Dividir o exército entre a estrada do norte e a estrada do rio e cercar a cidade pelos dois lados. Se os mosquetes não dispararem, lutar com baionetas e canhões.`,
          ok: `As duas colunas marcharam em silêncio pela neve. Por volta das 8h, chegaram à periferia da cidade quase ao mesmo tempo.`,
          ng: `A marcha atrasou ainda mais, e alguns homens desabaram de frio. Mesmo assim, as colunas cercaram a cidade.` },
        { l: `Cancelar o ataque, já que não virá ajuda`, d: `Dois terços do plano desandaram. Levar os homens cansados de volta ao rio.`,
          ok: `O exército voltou ileso. Mas a marcha gelada não conseguiu nada.`,
          ng: `Na volta, a cavalaria inimiga avistou o exército numa estrada já clara com a luz do dia.`,
          tl: `O ataque é cancelado depois que as outras travessias falham. O exército cansado volta.` },
        { l: `Invadir a cidade com todos, sem formação`, d: `Atacar enquanto o inimigo está bêbado. Avançar de uma vez, sem parar para descansar.`,
          ok: `O exército entrou na cidade. Mas o inimigo não estava nada bêbado, e unidades americanas dispersas acabaram em tiroteios nos becos.`,
          ng: `Os hessianos formaram fileiras rapidamente. Os americanos desorganizados foram repelidos.`,
          tl: `O exército invade Trenton sem formação. Os hessianos contra-atacam.` }
      ],
      hist: `Washington dividiu o exército em dois. A coluna do general Nathanael Greene tomou a estrada do norte, e a coluna do general John Sullivan tomou a estrada do rio. Quando soube que os mosquetes estavam molhados, conta-se que Washington respondeu, em essência, que usassem a baioneta, pois estava decidido a tomar Trenton. Diz-se também que alguns soldados morreram de frio durante a marcha.`,
      lesson: `Quanto mais conveniente é um boato, mais vale a pena verificá-lo. Querer acreditar que o inimigo está fraco leva a atalhos no planejamento.`,
      histTl: `Marchou sobre Trenton em duas colunas, sem reforços`
    },
    {
      clock: `26 de dezembro, 8h00`,
      title: `Trenton`,
      sit: `Por volta das 8h, as duas colunas chegaram à periferia da cidade quase ao mesmo tempo. Sentinelas hessianas gritaram, e os tambores começaram a soar. Se você tomar o terreno alto ao norte da cidade, seus canhões poderão mirar direto ao longo da King Street e da Queen Street, as ruas principais. O coronel Rall está reunindo seus homens para contra-atacar.`,
      rep: [
        { f: `Oficial de artilharia`, t: `Se pusermos os canhões no terreno alto ao norte, podemos varrer as duas ruas de ponta a ponta.` },
        { f: `Batedor da esquerda`, t: `Uma grande força inimiga vem contra-atacar do outro lado da ponte, ao sul. Se abrirmos demais o cerco, seremos pegos numa pinça.`, why: `Como a força de Ewing não conseguiu atravessar, não havia reforços inimigos além da ponte. Os homens que seguiam para o sul eram hessianos tentando fugir da cidade.` },
        { f: `Capitão na linha de frente`, t: `Os hessianos estão saindo para as ruas e tentando formar fileiras.` }
      ],
      inv: `Você mandou um mensageiro a cavalo em direção à ponte ao sul. Não há reforços inimigos do outro lado. Só se veem pequenos grupos de hessianos fugindo.`,
      adv: {
        c: `Há um relato de que reforços inimigos vêm do sul. Não abra o cerco. Deixe o inimigo fugir e mantenha nossas perdas baixas.`,
        a: `Vamos invadir as casas uma por uma e expulsar até o último inimigo da cidade.`,
        d: `Disparar do terreno alto causa o maior dano a um inimigo parado nas ruas. Se também bloquearmos a saída leste, menos deles escaparão.`
      },
      flawWhy: `Minerva se deixou levar por um relato não confirmado de “reforços”. Todo inimigo que você deixar escapar aqui é um inimigo que você enfrentará de novo outro dia.`,
      opt: [
        { l: `Pôr canhões no alto e bloquear as saídas`, d: `Disparar ao longo das ruas a partir do terreno alto ao norte e mandar homens contornarem até a saída leste para cortar a fuga.`,
          ok: `O contra-ataque do coronel Rall se desfez sob o fogo dos canhões. Ele foi mortalmente ferido, e os hessianos se renderam num pomar a leste da cidade. O combate acabou em cerca de uma hora.`,
          ng: `Você tomou a cidade, mas várias centenas de hessianos fugiram pela ponte ao sul.` },
        { l: `Invadir e tomar as casas uma a uma`, d: `Tomar os prédios um de cada vez para expulsar todos os inimigos da cidade.`,
          ok: `Você tomou a cidade, mas perdeu muitos homens lutando nos becos estreitos.`,
          ng: `O combate de casa em casa se arrastou, e muitos hessianos fugiram para o sul.`,
          tl: `Combate de casa em casa. O Exército Continental sofre pesadas baixas.` },
        { l: `Afrouxar o cerco e deixar o inimigo fugir`, d: `Manter seus homens juntos para enfrentar reforços vindos do sul e se concentrar em tomar a cidade.`,
          ok: `Você tomou a cidade com poucas perdas. Mas muitos hessianos escaparam, e há poucos prisioneiros.`,
          ng: `Os hessianos que fugiram se juntaram aos britânicos em Princeton e se preparam para contra-atacar.`,
          tl: `A cidade é tomada com uma rota de fuga aberta. Muitos hessianos escapam.` }
      ],
      hist: `O Exército Continental posicionou seus canhões no terreno alto ao norte e desfez as fileiras que os hessianos tentavam formar nas ruas. O coronel Rall foi mortalmente ferido, e os hessianos se renderam a leste da cidade. Cerca de vinte hessianos foram mortos, e uns 900 foram feitos prisioneiros. As baixas americanas foram muito leves. Entre os feridos estava James Monroe, futuro presidente. Enquanto isso, várias centenas de hessianos fugiram pela ponte ao sul.`,
      lesson: `Não presuma o que o inimigo vai fazer. Bloqueie os movimentos que ele quer fazer antes que os faça. Usar o terreno e o poder de fogo pode manter suas próprias perdas baixas.`,
      histTl: `Desfez o contra-ataque com canhões no alto e fez cerca de 900 prisioneiros`
    },
    {
      clock: `26 de dezembro, meio-dia`,
      title: `Depois da vitória`,
      sit: `A cidade é sua. Você tem cerca de 900 prisioneiros, além de canhões e suprimentos. Mas os homens marcharam a noite toda, estão congelados e completamente esgotados. As outras duas forças nunca atravessaram, então o seu é o único exército deste lado do rio. Há tropas britânicas em Princeton. Você também precisa decidir como tratar os prisioneiros. Há relatos de que soldados continentais que se renderam antes foram tratados com dureza pelo inimigo.`,
      rep: [
        { f: `Oficial que guarda os prisioneiros`, t: `Alguns homens querem fazer os prisioneiros pagarem pelo que fizeram conosco.` },
        { f: `Cirurgião do exército`, t: `Muitos homens estão com os pés congelados. Se marcharem mais, alguns podem morrer.` },
        { f: `Mensageiro`, t: `Dizem que as forças do coronel Cadwalader e do general Ewing vão atravessar o rio e se juntar a nós hoje.`, why: `Nenhuma das duas forças tinha atravessado naquele dia. A força de Cadwalader atravessou no dia 27, quando o exército principal de Washington já estava de volta à Pensilvânia.` }
      ],
      inv: `Você verificou a origem da história do mensageiro. A notícia mais recente das forças do sul é que ainda não atravessaram. Não há esperança de se juntarem hoje.`,
      adv: {
        c: `Os homens estão no limite. Vamos levar os prisioneiros de volta à margem segura. Se tratarmos os prisioneiros com decência, o povo verá que nossa causa é justa.`,
        a: `Vamos tomar Princeton também, aproveitando o embalo. O inimigo ainda não sabe o que aconteceu.`,
        d: `Se os reforços se juntarem a nós hoje, nossa força quase dobra. Abrir mão de uma cidade que acabamos de tomar é ineficiente.`
      },
      flawWhy: `Laplace fez suas contas com base no relato de que “os reforços estão chegando”, sem verificá-lo. Também deixou de fora o estado dos homens exaustos e os movimentos das tropas britânicas próximas.`,
      opt: [
        { l: `Levar os prisioneiros de volta e tratá-los com humanidade`, d: `Recuar para a Pensilvânia no mesmo dia. Proibir qualquer vingança contra os prisioneiros.`,
          ok: `O exército atravessou o rio de novo com os prisioneiros. Eles foram conduzidos pelas ruas da Filadélfia, e o povo viu uma vitória pela primeira vez em muito tempo.`,
          ng: `A travessia de volta foi outra luta contra o gelo e o frio, e mais homens não conseguiam andar por causa do congelamento.` },
        { l: `Manter Trenton e esperar reforços`, d: `Usar a cidade capturada como base e esperar as outras forças se juntarem a você.`,
          ok: `Os reforços acabaram atravessando. Mas manter a cidade com homens exaustos foi andar na corda bamba.`,
          ng: `Nenhum reforço veio, e os britânicos avançaram a partir de Princeton. Os homens exaustos não conseguiram manter a cidade.`,
          tl: `O exército mantém Trenton, mas nenhum reforço chega e os britânicos avançam.` },
        { l: `Marchar direto para Princeton`, d: `Aproveitar o embalo e atacar também a próxima guarnição. Deixar os prisioneiros na retaguarda.`,
          ok: `O inimigo em Princeton também recuou. Mas os homens desabavam um após o outro, e o exército foi levado além do limite.`,
          ng: `Os homens exaustos não conseguiram ir adiante. Um contra-ataque britânico apagou os ganhos da vitória.`,
          tl: `O exército marcha sobre Princeton sem descanso. As tropas exaustas sofrem um contra-ataque.` }
      ],
      hist: `Washington levou os prisioneiros de volta à Pensilvânia no mesmo dia. Conta-se que ordenou que fossem tratados com humanidade. Os prisioneiros foram conduzidos pela Filadélfia, e alguns deles mais tarde se estabeleceram na América. No fim do ano, Washington atravessou o rio de novo e, em 3 de janeiro, venceu em Princeton.`,
      lesson: `Logo depois de uma vitória é quando você mais precisa calcular os seus próprios limites. O que garante uma vitória não é o próximo passo, mas não perder o que você conquistou.`,
      histTl: `Recuou com os prisioneiros e os tratou com humanidade`
    }
  ]
};

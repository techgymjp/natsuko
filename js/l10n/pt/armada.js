window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `A Invencível Armada`,
  sub: `Dez dias no Canal da Mancha`,
  year: `julho de 1588`,
  place: `De Plymouth, no sudoeste da Inglaterra, subindo o Canal da Mancha`,
  role: `Lorde Grande Almirante da Inglaterra`,
  roleNote: `No lugar de Lorde Howard de Effingham (Charles Howard)`,
  meters: [`Força da frota`, `Segurança da Inglaterra`, `Vidas e moral dos homens`],
  intro: [
    `1588. O rei Filipe II da Espanha decidiu invadir a Inglaterra.`,
    `Cerca de 130 navios da Armada, levando uns 30.000 soldados e marinheiros, seguem para o norte. O plano é se juntar ao exército do duque de Parma em Flandres e levá-lo através do Canal.`,
    `A frota inglesa é formada pelos navios de guerra da rainha Elizabeth I e por navios mercantes reunidos para a luta.`,
    `Você é Lorde Howard de Effingham, Lorde Grande Almirante da Inglaterra. As datas seguem o calendário juliano, usado na Inglaterra na época.`
  ],
  endings: [
    { title: `O Canal resistiu`, text: `A Armada nunca mais chegou perto da costa inglesa. Nenhum dos seus navios foi afundado, e nenhum soldado inimigo pisou em solo inglês.` },
    { title: `Uma defesa apertada`, text: `Você deteve a invasão. Mas sua frota saiu muito avariada, e boa parte da Armada escapou intacta. O medo de um novo ataque continua.` },
    { title: `Um exército atravessa o Canal`, text: `Decisão após decisão, você entregou o Canal ao inimigo. O exército do duque de Parma se aproxima da costa inglesa.` }
  ],
  epilogue: `Na história real, a Armada tentou voltar para casa contornando a Escócia e a Irlanda e perdeu muitos navios em tempestades e naufrágios. Diz-se que só cerca de metade dos navios que partiram conseguiu voltar à Espanha, e milhares de soldados e marinheiros morreram. Tirando os brulotes, a Inglaterra não perdeu nenhum navio nos combates. Mas, depois da batalha, muitos marinheiros ingleses morreram de doença e fome. Conta-se que Howard continuou pressionando o governo a tratar melhor os seus homens.`,
  turns: [
    {
      clock: `19 de julho, tarde`,
      title: `No porto de Plymouth`,
      sit: `Chegou a notícia de que a Armada apareceu ao largo do cabo Lizard, na Cornualha. Fogueiras de alerta se acendem uma após a outra ao longo da costa. Mas o grosso da frota inglesa está dentro do porto de Plymouth. O vento sopra de sudoeste direto para dentro do porto, e a maré está contra você. Se ficar, o inimigo pode prendê-lo lá dentro. Seu vice-almirante, Francis Drake, e os outros capitães aguardam suas ordens.`,
      rep: [
        { f: `Capitão de um navio de reconhecimento`, t: `A frota inimiga é enorme e navega para leste numa formação muito cerrada.` },
        { f: `Um prático do porto`, t: `Se rebocarmos os navios esta noite puxando pelas âncoras, dá para sair do porto mesmo contra o vento. Mas é um trabalho brutal.` },
        { f: `Um vigia da costa`, t: `O inimigo vem direto para Plymouth. Se sairmos, a grande frota vai nos cercar.`, why: `A frota espanhola manteve a formação e seguiu para leste, subindo o Canal. Juntar-se ao duque de Parma era sua prioridade máxima. Se a frota inglesa tivesse ficado no porto, teria ficado presa a sotavento e perdido a chance de perseguir o inimigo por trás.` }
      ],
      inv: `Você mandou outro posto de vigia confirmar. O inimigo não dá sinal de virar para o porto. Mantém a formação e segue para leste.`,
      adv: {
        c: `Se aquela grande frota nos cercar fora do porto, não temos como vencer. Devemos ficar aqui e lutar com o apoio dos canhões do porto.`,
        a: `Temos que sair esta noite e contornar até ficar a barlavento deles. Se ficarmos atrás deles, os atacantes seremos nós.`,
        d: `O inimigo supera em número nossa frota principal. Juntar-se primeiro à esquadra do leste dá uma probabilidade maior de vitória.`
      },
      flawWhy: `Minerva acreditou no vigia que disse que o inimigo atacaria o porto. Na verdade, o inimigo navegava para leste. Ficar no porto teria custado à frota sua posição de combate.`,
      opt: [
        { l: `Ficar no porto e defender com os canhões`, d: `Enfrentar o inimigo dentro da baía, sob a proteção dos canhões do porto.`,
          ok: `O inimigo nunca veio. Seguiu em formação para leste, e sua frota ficou muito para trás.`,
          ng: `Enquanto você ficava preso a sotavento no porto, o inimigo avançou fundo no Canal. Não há como alcançá-lo.`,
          tl: `A frota inglesa fica em Plymouth. A Armada segue para leste sem oposição.` },
        { l: `Sair esta noite e ganhar o barlavento`, d: `Rebocar os navios para fora do porto a noite toda. Virar no mar e surgir atrás do inimigo, a barlavento dele.`,
          ok: `Na manhã do dia 21, a maior parte da frota estava a barlavento do inimigo. Agora era a sua frota que dava caça.`,
          ng: `Alguns navios tiveram dificuldade para sair do porto. Mesmo assim, o grosso da frota contornou para trás do inimigo.` },
        { l: `Recuar para leste e juntar-se à outra esquadra`, d: `Juntar-se à esquadra que guarda o estreito de Dover e lutar com todas as forças.`,
          ok: `Seus números estão completos. Mas você entregou a metade ocidental do Canal ao inimigo.`,
          ng: `Na pressa de ir para leste, você acabou ficando à frente do inimigo. Ele lhe tomou o vento, e você ficou em má posição para lutar.`,
          tl: `A frota inglesa recua para leste. A Armada circula livremente pela parte ocidental do Canal.` }
      ],
      hist: `Os navios de Howard e Drake foram rebocados para fora do porto durante a noite do dia 19 e o dia seguinte. Fazendo uma ampla volta no mar, estavam a barlavento do inimigo na manhã do dia 21. Uma história famosa diz que, quando o inimigo foi avistado, Drake terminou sua partida de bocha antes de zarpar. Mas o relato se espalhou bem depois, e ninguém sabe se é verdade.`,
      lesson: `Ao saber o que o inimigo está fazendo, pense no que isso significa para a sua própria posição. Optar pela segurança pode significar abrir mão justamente do terreno de que você precisa para lutar.`,
      histTl: `Rebocou a frota para fora do porto à noite e ganhou o barlavento`
    },
    {
      clock: `23 de julho, ao largo de Portland Bill`,
      title: `Aproximar-se ou manter distância?`,
      sit: `Os combates no Canal continuam desde o dia 21. O inimigo não desfaz sua formação cerrada em meia-lua. Os grandes navios espanhóis têm bordas altas e levam muitos soldados. Se a luta chegar à abordagem, eles levam vantagem. Seus navios são menores e mais rápidos e podem disparar seus canhões de longe. Mas, à longa distância, seus canhões não causaram dano suficiente para afundar nada. A munição também está acabando.`,
      rep: [
        { f: `Mestre artilheiro`, t: `Desta distância as balas chegam, mas não furam aqueles cascos grossos. Precisamos chegar mais perto para funcionar.` },
        { f: `Um homem de Drake`, t: `Da noite do dia 21 até a manhã seguinte, tomamos o Rosario, um grande navio espanhol que ficou para trás da linha. Pegamos também a pólvora que ele levava.` },
        { f: `Capitão de um grupo de abordagem`, t: `Os navios espanhóis são lentos, e os soldados deles estão fracos de enjoo. É só abordar que são presas fáceis.`, why: `Os grandes navios espanhóis levavam muitos soldados acostumados a lutar em terra. A abordagem era exatamente o tipo de combate em que os espanhóis eram melhores.` }
      ],
      inv: `Você interrogou a tripulação do Rosario capturado. Dizem que cada grande navio leva centenas de soldados. Numa luta de abordagem, você estaria em desvantagem.`,
      adv: {
        c: `Estamos quase sem munição. Vamos recuar por ora e esperar suprimentos antes de lutar de novo.`,
        a: `O inimigo está fraco. Aproximem-se já, abordem e tomem a nau capitânia deles.`,
        d: `Manter distância minimiza as perdas esperadas. Se mirarmos só os navios que saem da linha, podemos reduzir os números deles aos poucos.`
      },
      flawWhy: `Ares aceitou sem questionar o relato de que "os soldados deles estão fracos". Nos conveses espanhóis, multidões de soldados esperavam por uma luta de abordagem.`,
      opt: [
        { l: `Aproximar-se rápido e abordar`, d: `Lançar arpéus e invadir os grandes navios inimigos para capturá-los.`,
          ok: `Você tomou um navio, mas muitos dos homens que abordaram foram mortos ou feridos. Você aprendeu da pior forma quantos soldados eles tinham.`,
          ng: `Os soldados inimigos invadiram de volta o seu navio. O navio foi tomado.`,
          tl: `A frota inglesa tenta a abordagem e perde navios para os espanhóis.` },
        { l: `Manter distância e caçar os retardatários`, d: `Usar a velocidade para ficar fora de alcance e concentrar o fogo nos navios que saem da linha.`,
          ok: `Você não sofreu perdas sérias. A formação inimiga se mantém, mas a invasão está perdendo ritmo.`,
          ng: `A formação inimiga está firme, e seus canhões fazem pouco efeito. Sua munição está ainda mais baixa.` },
        { l: `Recuar e esperar munição`, d: `Parar de lutar e esperar a pólvora e as balas virem de terra.`,
          ok: `A munição foi reposta. Mas, nesse meio-tempo, o inimigo avançou muito pelo Canal.`,
          ng: `Os suprimentos atrasaram, e você quase perdeu o inimigo de vista. Cresce o medo de que ele desembarque perto da ilha de Wight.`,
          tl: `A frota inglesa interrompe a perseguição. A Armada chega à ilha de Wight sem oposição.` }
      ],
      hist: `A frota inglesa combateu ao largo de Plymouth no dia 21, de Portland Bill no dia 23 e da ilha de Wight no dia 25. Continuou lutando à distância com seus canhões. Não conseguiu afundar os grandes navios inimigos, mas manteve pressão constante sobre a formação deles. Na noite do dia 21, Drake, que devia liderar a perseguição, deixou seu posto, e na manhã seguinte capturou o Rosario, que tinha ficado para trás.`,
      lesson: `Não lute no terreno que o adversário conhece melhor. Mantenha a distância em que os seus pontos fortes funcionam.`,
      histTl: `Manteve a pressão sobre o inimigo com tiros de longa distância`
    },
    {
      clock: `28 de julho, noite, ao largo de Calais`,
      title: `Brulotes`,
      sit: `No dia 27, a Armada ancorou ao largo de Calais, na França. Parece estar esperando ali o exército do duque de Parma. Se os homens de Parma terminarem de embarcar e se lançarem ao mar, vão atravessar o Canal. A frota inimiga está ancorada e bem apertada. Esta noite, o vento e a maré correm de você em direção ao inimigo.`,
      rep: [
        { f: `Drake`, t: `Encham uns navios velhos de coisas que queimam, ateiem fogo e deixem que derivem até eles. Eu dou um dos meus próprios navios.` },
        { f: `Notícias da Holanda`, t: `Uma frota de pequenos barcos holandeses vigia os baixios de Flandres e bloqueia a saída dos navios de Parma.` },
        { f: `Um espião`, t: `A frota espanhola alinhou pequenos barcos contra brulotes. Todo brulote será rebocado para longe. Enviá-los é inútil.`, why: `Os espanhóis de fato tentaram rebocar alguns brulotes com pequenos barcos, mas não conseguiram deter todos. Mais importante: a frota tinha tanto medo dos brulotes que os navios cortaram as amarras das âncoras e se dispersaram. A verdadeira força dos brulotes estava menos em incendiar navios do que em quebrar a formação.` }
      ],
      inv: `Você mandou um pequeno barco observar o inimigo. Eles têm barcos de guarda, sim, mas poucos. Comenta-se também que, lembrando dos navios que explodiram em Antuérpia poucos anos antes, os soldados espanhóis morrem de medo de brulotes.`,
      adv: {
        c: `Os brulotes não põem nenhum dos nossos homens em risco. Não devemos desperdiçar o vento desta noite.`,
        a: `Eles estão ancorados. Agora é a hora de atacar com todos os navios e decidir tudo aqui.`,
        d: `Segundo o espião, a probabilidade de os brulotes alcançarem o inimigo é baixa. Perderíamos mais queimando nossos próprios navios. Vigiar Parma é a jogada racional.`
      },
      flawWhy: `Laplace calculou apenas a chance de os brulotes incendiarem navios inimigos. Não contou o efeito de um inimigo com tanto medo deles que abandonaria as âncoras e quebraria a formação.`,
      opt: [
        { l: `Enviar brulotes esta noite`, d: `Encher cerca de oito navios de material inflamável e pólvora, atear fogo e deixar o vento e a maré levá-los.`,
          ok: `Quando os brulotes em chamas se aproximaram, a frota inimiga cortou as amarras e fugiu. Numa única noite, aquela formação cerrada se desfez.`,
          ng: `Alguns brulotes foram rebocados para longe. Mesmo assim, a frota inimiga entrou em confusão e sua formação se desfez.` },
        { l: `Atacar com todos os navios o inimigo ancorado`, d: `Atacar o inimigo enquanto está apertado e não pode manobrar.`,
          ok: `Você avariou vários navios, mas os canhões inimigos concentrados também lhe custaram caro.`,
          ng: `Os navios que atacaram foram cercados por grandes navios inimigos e abordados.`,
          tl: `A frota inglesa ataca o inimigo ao largo de Calais e sofre pesadas perdas.` },
        { l: `Guardar os brulotes e vigiar Parma`, d: `Não queimar nenhum navio. Esperar o inimigo se mexer.`,
          ok: `O exército de Parma não saiu. Mas, ao largo de Calais, a frota inimiga se reorganizou.`,
          ng: `A frota inimiga manteve a formação e continuou se preparando para receber o exército de Parma.`,
          tl: `Nenhum brulote é enviado, e a Armada mantém a formação ao largo de Calais.` }
      ],
      hist: `Na noite do dia 28, a frota inglesa lançou oito brulotes. Diz-se que Drake cedeu um dos seus próprios navios. Os espanhóis tentaram rebocar alguns, mas muitos navios cortaram as amarras e fugiram para o mar aberto, e a frota se dispersou. Acredita-se que o exército de Parma ainda não estava pronto para zarpar naquele momento.`,
      lesson: `Não julgue uma ferramenta só pelo dano direto que ela causa. Provocar medo e confusão no outro lado pode ser o seu maior efeito.`,
      histTl: `Ataque de brulotes ao largo de Calais quebrou a formação da Armada`
    },
    {
      clock: `29 de julho, amanhecer`,
      title: `A galeaça encalhada`,
      sit: `A noite dos brulotes acabou. A frota inimiga dispersa tenta se reagrupar ao largo de Gravelines. Se atacar agora, você pode atingi-la antes que se reorganize. Enquanto isso, diante do porto de Calais, a galeaça inimiga San Lorenzo perdeu o leme e encalhou nos baixios. É um navio grande, com remos enormes e velas, e dizem que leva muitos soldados e dinheiro. É o navio mais próximo da sua nau capitânia, a Ark Royal.`,
      rep: [
        { f: `Vigia`, t: `A frota principal inimiga segue para nordeste, rumo a Gravelines. Ainda não se reorganizou.` },
        { f: `Mestre artilheiro`, t: `Estamos com pouca munição. Há um limite para quanto podemos disparar.` },
        { f: `Um oficial da nau capitânia`, t: `Tome a galeaça e você derruba um pilar da frota deles. O resto vai perder o ânimo. Não haverá necessidade de perseguir a frota principal.`, why: `A San Lorenzo estava encalhada e já fora da luta. Tomá-la não fazia nada contra a frota principal inimiga. A única chance de atingir essa frota antes que se reorganizasse era aquela manhã.` }
      ],
      inv: `Você mandou um pequeno barco verificar a galeaça. Ela está muito adernada e não consegue se mover. Tomando-a ou não, ela nunca voltará à batalha.`,
      adv: {
        c: `Um navio encalhado é uma presa certa. Melhor um ganho garantido diante de nós do que perseguir um inimigo disperso.`,
        a: `Deixe a galeaça para os pequenos barcos e mande todos os navios, a nau capitânia inclusive, atrás da frota principal. Esta manhã é a nossa única chance.`,
        d: `Com base na munição que nos resta, uma perseguição afundaria poucos navios. Devemos nos reabastecer primeiro.`
      },
      flawWhy: `Minerva colocou um "ganho garantido" em primeiro lugar. Tomar um navio que já não podia se mover não mudaria o resultado. O perigo real era a frota principal inimiga se reorganizar.`,
      opt: [
        { l: `Levar sua esquadra para capturar a galeaça`, d: `Deixar a perseguição da frota principal com Drake e os outros e liderar a esquadra da sua nau capitânia para tomar a San Lorenzo.`,
          ok: `Você tomou a galeaça. Enquanto isso, Drake e os outros alcançaram a frota principal inimiga ao largo de Gravelines, e começou um duro duelo de artilharia. Você só entrou nele horas depois do início.`,
          ng: `Capturar a galeaça levou mais tempo do que o esperado e gerou problemas com os canhões franceses em terra. Você chegou muito atrasado à batalha principal.` },
        { l: `Deixar a galeaça aos barcos e perseguir a frota`, d: `Mandar alguns pequenos barcos vigiarem o navio imobilizado. Liderar todos os navios, sua esquadra inclusive, contra o inimigo ao largo de Gravelines.`,
          ok: `A frota inteira caiu sobre o inimigo enquanto ele tentava se reorganizar. Ainda mais navios inimigos foram empurrados para os baixios.`,
          ng: `A frota inteira deu caça, mas a munição acabou rápido. Mesmo assim, você causou grandes danos ao inimigo.`,
          tl: `A nau capitânia de Howard entra na perseguição desde o início, e as perdas espanholas em Gravelines aumentam.` },
        { l: `Parar a perseguição e esperar suprimentos`, d: `Não lutar com pouca munição. Reabastecer primeiro e depois dar caça.`,
          ok: `Os suprimentos chegaram. Mas a frota inimiga se reorganizou e está de novo pronta para esperar o exército de Parma.`,
          ng: `Enquanto você esperava suprimentos, o inimigo refez a formação. A formação que você tanto lutou para quebrar está inteira de novo.`,
          tl: `Não há perseguição em Gravelines. A Armada refaz sua formação.` }
      ],
      hist: `Howard primeiro atacou a San Lorenzo com a esquadra da sua nau capitânia e a capturou. Enquanto isso, Drake e os outros alcançaram a frota principal inimiga ao largo de Gravelines e abriram fogo a curta distância. Howard entrou na batalha várias horas depois. Vários navios inimigos foram afundados ou encalharam, mas o tempo mudou ao entardecer e o combate parou. Sua decisão de gastar tempo com a galeaça foi criticada mais tarde.`,
      lesson: `Uma presa certa diante de você é tentadora. Mas pergunte se ela decide o resultado. O momento decisivo costuma ser curto.`,
      histTl: `Capturou primeiro a galeaça e depois entrou na Batalha de Gravelines`
    },
    {
      clock: `2 de agosto, mar do Norte`,
      title: `Perseguir ou voltar?`,
      sit: `Depois de Gravelines, o vento mudou, e a Armada, que quase tinha sido empurrada para os baixios, escapou para o norte. Você manteve a perseguição pelo mar do Norte e agora está em algum ponto ao largo do estuário do Forth, na Escócia. O inimigo não dá sinal de voltar ao Canal e segue cada vez mais para o norte. Sua munição está quase no fim, e faltam comida e água. Doenças começaram a se espalhar pelos navios. O exército do duque de Parma continua em Flandres.`,
      rep: [
        { f: `Comissário de bordo`, t: `Só temos comida para poucos dias. A cerveja está começando a estragar.` },
        { f: `Cirurgião de bordo`, t: `Cada vez mais marinheiros caem com febre e disenteria. Desse jeito, vamos perder homens antes mesmo de lutar.` },
        { f: `Um jovem capitão`, t: `O inimigo está acabado. Persiga-os mais alguns dias e podemos afundar até o último.`, why: `A frota inglesa quase não tinha mais munição. Mesmo que alcançasse o inimigo, não tinha poder para afundar navios grandes. A maioria dos navios inimigos ainda podia lutar, e uma perseguição mais longa arriscava que a fome e as doenças derrubassem antes a frota inglesa.` }
      ],
      inv: `Você mandou cada navio contar sua munição e comida. Quase nenhum navio tem pólvora suficiente para uma luta de verdade. O inimigo continua navegando para o norte.`,
      adv: {
        c: `O inimigo não dá sinal de voltar ao Canal. Vamos parar a perseguição, voltar ao porto, descansar os homens e nos preparar para Parma.`,
        a: `O inimigo está acabado. Mais alguns dias de perseguição e podemos afundar o resto.`,
        d: `A escassez pode ser resolvida com suprimentos. Reabastecendo, podemos manter a perseguição. O lugar mais próximo é um porto escocês.`
      },
      flawWhy: `Ares acreditou no jovem capitão que disse que o inimigo estava acabado. A frota que de fato estava ficando sem forças era a sua, com pouca munição e comida.`,
      opt: [
        { l: `Juntar munição e continuar perseguindo`, d: `Persegui-los mais alguns dias e afundar o que restar.`,
          ok: `Você alcançou alguns navios, mas não tinha balas para disparar. Enquanto isso, mais homens adoeciam.`,
          ng: `A comida acabou e a doença se espalhou pela frota. Ela chegou ao porto se arrastando, sem condições de lutar.`,
          tl: `A frota inglesa continua perseguindo no mar do Norte e é desgastada pela doença e pela fome.` },
        { l: `Parar a perseguição e voltar ao porto`, d: `Interromper a perseguição ao largo do estuário do Forth e virar para o sul. Reconstruir a frota caso Parma se mova.`,
          ok: `A frota virou para o sul. A Armada contornou o norte da Escócia e nunca mais voltou ao Canal.`,
          ng: `A frota conseguiu voltar, mas muitos marinheiros adoeceram no porto. Comida e pagamento para os homens demoram a chegar.` },
        { l: `Reabastecer num porto escocês e seguir`, d: `Entrar num porto escocês para pegar comida e água, pôr a frota em ordem e depois ir atrás do inimigo.`,
          ok: `Você conseguiu água e comida. Mas, enquanto isso, o inimigo se afastou muito, e o Canal, ao sul, ficou mal guardado.`,
          ng: `O rei da Escócia não deu uma resposta clara, e os suprimentos não vieram. Mais homens adoeceram, e você estava longe do Canal.`,
          tl: `A frota inglesa tenta se reabastecer na Escócia e deixa o Canal desguarnecido por muito tempo.` }
      ],
      hist: `Por volta de 2 de agosto, Howard interrompeu a perseguição ao largo do estuário do Forth e virou para o sul. A Armada fez uma longa viagem contornando a Escócia e a Irlanda para voltar para casa, e muitos navios se perderam em tempestades e naufrágios pelo caminho. Por volta de 9 de agosto, a rainha Elizabeth I teria discursado às suas tropas em Tilbury: “Sei que tenho o corpo de uma mulher fraca e frágil; mas tenho o coração e o estômago de um rei, e de um rei da Inglaterra também.”`,
      lesson: `Quando a vitória está à vista, conte as suas próprias fraquezas. Saber quando parar a perseguição também é trabalho de um comandante.`,
      histTl: `Interrompeu a perseguição ao largo do estuário do Forth e virou para o sul`
    }
  ]
};

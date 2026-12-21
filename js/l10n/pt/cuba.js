window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Crise dos Mísseis de Cuba`,
  sub: `13 dias à beira da guerra nuclear`,
  year: `Outubro de 1962`,
  place: `Casa Branca, Washington, D.C.`,
  role: `Presidente dos Estados Unidos`,
  roleNote: `No lugar de John F. Kennedy`,
  meters: [`Margem para a paz`, `Apoio interno e externo`, `Margem de negociação`],
  intro: [
    `Outubro de 1962. A Guerra Fria entre os Estados Unidos e a União Soviética virou uma corrida para fabricar armas nucleares.`,
    `No ano anterior, uma invasão de exilados cubanos apoiada pelos Estados Unidos, a da Baía dos Porcos, terminou em fracasso.`,
    `O governo de Fidel Castro em Cuba se aproximou da União Soviética. Moscou afirma que está enviando apenas armas “defensivas”.`,
    `Você é o presidente dos Estados Unidos. Uma única foto de reconhecimento acaba de ser colocada sobre a sua mesa.`
  ],
  endings: [
    { title: `A crise passou`, text: `O mundo se afastou da beira da guerra nuclear. Suas decisões deixaram ao outro lado também um caminho para recuar.` },
    { title: `Uma paz frágil`, text: `O pior foi evitado. Mas o preço foi um dano profundo à confiança dos seus aliados e do seu próprio povo.` },
    { title: `Além do limite`, text: `Decisão após decisão, você empurrou o mundo até o limiar da guerra nuclear.` }
  ],
  epilogue: `Na história real, a União Soviética anunciou a retirada dos mísseis em 28 de outubro. No ano seguinte, 1963, os Estados Unidos retiraram seus mísseis Júpiter da Turquia. A crise levou à criação de uma linha direta entre os líderes americano e soviético, e o Tratado de Interdição Parcial de Testes Nucleares foi assinado naquele mesmo ano. Depois da Guerra Fria, veio à tona que muitas ogivas nucleares, incluindo armas nucleares táticas, haviam sido levadas para Cuba.`,
  turns: [
    {
      clock: `16 de outubro, 8h45`,
      title: `As fotos de reconhecimento`,
      sit: `Fotos tiradas por um avião espião U-2 mostram uma base de mísseis balísticos de médio alcance (MRBM) perto de San Cristóbal, no oeste de Cuba. O alcance é de cerca de 1.800 km. Grande parte do leste dos Estados Unidos, incluindo Washington, está ao alcance. Os soviéticos sempre insistiram que não levaram nenhuma arma ofensiva. As eleições de meio de mandato serão em três semanas.`,
      rep: [
        { f: `Centro de Interpretação Fotográfica da CIA`, t: `O que confirmamos são instalações de lançamento de mísseis SS-4. Elas podem estar prontas para disparar em apenas 10 dias a duas semanas. A localização das ogivas nucleares não está confirmada.` },
        { f: `Estado-Maior Conjunto`, t: `Um ataque aéreo surpresa pode eliminar com certeza todas as bases de mísseis confirmadas. Quanto antes, melhor.`, why: `O comandante do Comando Aéreo Tático da Força Aérea disse depois ao presidente: “Podemos ter certeza de destruir cerca de 90% dos mísseis conhecidos. Não podemos garantir todos.” Um único míssil que sobrevivesse ainda poderia ser lançado contra uma cidade americana.` },
        { f: `Departamento de Estado`, t: `O embaixador soviético Dobrynin ainda não parece perceber que temos as fotos.` }
      ],
      inv: `Você entrou em contato diretamente com o Comando Aéreo Tático da Força Aérea. A resposta: “Podemos destruir a maioria das bases confirmadas, mas não podemos garantir todas. Também pode haver bases que não encontramos.”`,
      adv: {
        c: `Eles ainda não sabem que temos as fotos. Esse silêncio é uma arma. Devemos usar alguns dias para examinar todas as opções.`,
        a: `Temos que atacar antes que os mísseis estejam operacionais. O Estado-Maior Conjunto diz que pode destruir todas as bases com certeza.`,
        d: `Em crises internacionais passadas, o lado que conquistou a opinião mundial cedo tendeu a negociar com mais sucesso. Recomendo tornar o caso público.`
      },
      flawWhy: `Ares baseou seu conselho justamente no relatório que prometia “eliminar todas as bases com certeza”. Esse relatório era otimista demais.`,
      opt: [
        { l: `Ordenar um ataque aéreo imediato`, d: `Lance um ataque surpresa contra as bases de mísseis, como o Estado-Maior Conjunto planejou.`,
          ok: `O ataque aéreo destruiu a maioria das bases. Mas os soviéticos insinuaram retaliação em Berlim, e o mundo ficou à beira de uma cadeia de represálias.`,
          ng: `O ataque aéreo não conseguiu destruir todas as bases. Muitos soldados soviéticos morreram, e Moscou jurou abertamente retaliar.`,
          tl: `Forças dos EUA bombardeiam sem aviso as bases de mísseis em Cuba. Soldados soviéticos morrem.` },
        { l: `Formar um grupo de trabalho secreto`, d: `Reúna cerca de uma dúzia de assessores de confiança para estudar as opções sem tornar o caso público nem atacar. Mantenha a agenda do presidente normal para que ninguém desconfie.`,
          ok: `O Comitê Executivo do Conselho de Segurança Nacional (ExComm) começou a se reunir em segredo. Ataque aéreo, bloqueio, invasão, diplomacia: agora havia tempo para debater todas as opções.`,
          ng: `O trabalho avançou, mas os jornalistas começaram a perceber que algo estava acontecendo. Não resta muito tempo.` },
        { l: `Tornar público agora e apelar à ONU`, d: `Mostre as fotos ao mundo e exponha a mentira soviética à comunidade internacional.`,
          ok: `A opinião mundial ficou do lado dos Estados Unidos. Mas, ao mostrar suas cartas, você levou os soviéticos a acelerar a instalação dos mísseis.`,
          ng: `Os soviéticos descartaram as fotos como “forjadas” e aceleraram a instalação. Suas opções para o próximo passo diminuíram.`,
          tl: `Os Estados Unidos divulgam as fotos imediatamente. Os soviéticos aceleram a instalação.` }
      ],
      hist: `Em 16 de outubro, Kennedy convocou em segredo o Comitê Executivo do Conselho de Segurança Nacional (ExComm). No início, muitos defendiam um ataque aéreo, mas o grupo passou cerca de uma semana avaliando as opções. Enquanto isso, o presidente manteve a campanha conforme a agenda para que ninguém desconfiasse.`,
      lesson: `Se você tiver pelo menos um pouco de tempo, use-o para ampliar suas opções antes de agir. A primeira ideia na mesa nem sempre é a melhor.`,
      histTl: `Criou o ExComm secreto para avaliar as opções`
    },
    {
      clock: `20 de outubro, 14h30`,
      title: `Ataque aéreo ou bloqueio?`,
      sit: `As opções se reduziram a duas: um ataque aéreo contra as bases de mísseis ou um bloqueio que pare no mar os navios com destino a Cuba. O Estado-Maior Conjunto também tem um plano de invasão em grande escala após o ataque aéreo. Novas fotos mostram que a construção nas bases de mísseis continua dia e noite.`,
      rep: [
        { f: `Consultor jurídico do Departamento de Estado`, t: `Pelo direito internacional, um “bloqueio” é um ato de guerra. Se o chamarmos de “quarentena” e pararmos apenas a entrega de armas ofensivas, podemos manter nossa posição jurídica e diplomática.` },
        { f: `CIA`, t: `Estimamos cerca de 10.000 soldados soviéticos em Cuba. Nenhuma arma nuclear tática foi encontrada. Uma invasão poderia ser concluída rapidamente.`, why: `Na verdade, havia cerca de 40.000 soldados soviéticos em Cuba. Armas nucleares táticas de curto alcance também tinham sido levadas para lá, e poderiam ter sido usadas se as forças dos EUA desembarcassem. Esses fatos só vieram à tona depois da Guerra Fria.` },
        { f: `Secretário de Defesa`, t: `Um bloqueio não vai remover os mísseis que já estão em Cuba. Mas dá ao outro lado tempo para pensar.` }
      ],
      inv: `Você mandou verificar as fontes de novo. A estimativa de tropas era um número aproximado calculado a partir das fotos de reconhecimento, sem confirmação em terra. Ninguém sabe a real extensão das armas levadas para lá.`,
      adv: {
        c: `Uma quarentena deixa a eles um caminho para recuar. Não os encurrale logo no seu primeiro movimento.`,
        a: `Só 10.000 soldados e nenhuma arma nuclear tática. É a nossa chance de invadir e arrancar o problema pela raiz.`,
        d: `Considerando apenas o efeito militar, um ataque aéreo tem a maior probabilidade de eliminar os mísseis.`
      },
      flawWhy: `Ares tomou a estimativa da CIA como fato. Na realidade, o quádruplo de soldados soviéticos e armas nucleares táticas estavam à espera.`,
      opt: [
        { l: `Declarar “quarentena” e manter os militares de prontidão`, d: `Pare apenas os navios que levam armas ofensivas. Continue preparando um ataque aéreo e uma invasão, e ganhe tempo para negociar.`,
          ok: `Em 22 de outubro, você anunciou a quarentena em um pronunciamento na TV. A Organização dos Estados Americanos a apoiou por unanimidade, e o mundo prendeu a respiração à espera do que viria.`,
          ng: `Você anunciou a quarentena, mas a linha-dura no país explodiu, chamando-a de “fraca”.` },
        { l: `Bombardear as bases de mísseis`, d: `Remova os mísseis com um ataque limitado a alvos militares.`,
          ok: `O ataque aéreo destruiu a maioria das bases. Os soviéticos insinuam retaliação contra bases dos EUA na Turquia.`,
          ng: `Algumas plataformas de lançamento sobreviveram ao ataque aéreo. Os soviéticos declararam que vão retaliar, e os militares dos EUA elevaram o nível de alerta.`,
          tl: `Forças dos EUA bombardeiam Cuba. Os soviéticos insinuam retaliação na Turquia.` },
        { l: `Seguir o ataque aéreo com uma invasão total`, d: `Remova de uma só vez os mísseis e o governo de Castro.`,
          ok: `O desembarque avançou, mas o quádruplo de soldados soviéticos esperados estava à espera. As baixas não param de crescer.`,
          ng: `Armas nucleares táticas que não deveriam existir foram usadas contra a força de desembarque. O mundo ficou no limiar da guerra nuclear.`,
          tl: `Forças dos EUA desembarcam em Cuba. Armas nucleares táticas soviéticas podem ser usadas.` }
      ],
      hist: `Kennedy escolheu a palavra “quarentena” em vez de “bloqueio” e a anunciou em um pronunciamento na TV em 22 de outubro. Manteve os militares prontos para atacar e invadir a qualquer momento, enquanto deixava ao outro lado tempo para pensar.`,
      lesson: `Antes de fazer um movimento forte, questione suas próprias suposições. Compare o melhor plano caso suas informações estejam certas com o dano caso estejam erradas.`,
      histTl: `Anunciou uma “quarentena” naval em pronunciamento na TV`
    },
    {
      clock: `25 de outubro, 7h00`,
      title: `A linha da quarentena`,
      sit: `A quarentena entrou em vigor no dia 24. A maioria dos cargueiros soviéticos parou antes da linha ou deu meia-volta. Mas o petroleiro MV Bucharest está se aproximando da linha da quarentena. A Marinha pede permissão para abordá-lo e revistá-lo.`,
      rep: [
        { f: `Gabinete de Operações Navais`, t: `O Bucharest parece ser um petroleiro carregando petróleo. Ele não tem porão grande o bastante para mísseis.` },
        { f: `Avião de patrulha`, t: `Há uma carga grande visível no convés do Bucharest. Parece que pode estar cobrindo mísseis.`, why: `Uma segunda verificação constatou que a carga no convés era frete comum. Relatos visuais feitos de longe costumam estar errados.` },
        { f: `Secretário-geral da ONU, U Thant`, t: `Ele pede aos Estados Unidos e à União Soviética que se contenham por um tempo e negociem.` }
      ],
      inv: `Você mandou outro avião de patrulha dar uma segunda olhada. A carga no convés é frete comum, e não se vê nada parecido com um míssil.`,
      adv: {
        c: `Não há nada a ganhar parando um navio sem armas. Mas ainda precisamos de algum outro gesto para mostrar que a quarentena é séria.`,
        a: `Há uma carga suspeita naquele convés. Se recuarmos agora, a quarentena vira um tigre de papel.`,
        d: `Aplicar as regras de forma coerente maximiza a credibilidade da quarentena. Recomendo a abordagem.`
      },
      flawWhy: `Laplace otimizou apenas a “coerência das regras”. Deixou de fora a variável mais importante de qualquer negociação: dar ao outro líder espaço para recuar.`,
      opt: [
        { l: `Abordar e revistar o Bucharest`, d: `Pare o navio conforme as regras, aborde-o e inspecione a carga.`,
          ok: `A carga era só petróleo. Os soviéticos denunciaram a ação como “pirataria”, mas não houve confronto.`,
          ng: `Houve uma briga com a tripulação durante a abordagem. Os soviéticos anunciaram que, daqui em diante, navios de guerra escoltarão seus navios.`,
          tl: `A Marinha dos EUA aborda um petroleiro soviético. Os soviéticos denunciam “pirataria”.` },
        { l: `Deixar passar e abordar outro navio para dar o recado`, d: `Identifique o petroleiro desarmado e deixe-o passar. No dia seguinte, escolha um cargueiro que não tenha bandeira soviética e aborde-o pacificamente para provar que a quarentena é real.`,
          ok: `No dia 26, o Marucla, de bandeira libanesa, foi abordado pacificamente. Você mostrou que a quarentena era séria sem fazer os soviéticos perderem a face.`,
          ng: `O Congresso atacou a resposta como “branda demais”. Mesmo assim, um confronto foi evitado.` },
        { l: `Disparar tiros de advertência se ele não parar`, d: `Mostre que nenhum navio que cruzar a linha da quarentena terá clemência.`,
          ok: `O petroleiro parou. Mas a raiva contra a “provocação americana” cresce dentro da União Soviética.`,
          ng: `Um tiro de advertência caiu perto do navio, e tripulantes ficaram feridos. A frota soviética começou a se mover.`,
          tl: `Um navio de guerra dos EUA dispara tiros de advertência contra um petroleiro soviético. Tripulantes ficam feridos.` }
      ],
      hist: `Kennedy deixou o Bucharest passar depois de identificá-lo. No dia seguinte, 26, escolheu o Marucla, um cargueiro de bandeira libanesa fretado pelos soviéticos, mandou abordá-lo, confirmou que não havia armas e o liberou. Isso mostrou que a quarentena era séria sem humilhar o outro lado.`,
      lesson: `Regras coerentes e uma saída para o outro lado podem andar juntas. Há mais de uma maneira de mandar um recado.`,
      histTl: `Abordou pacificamente o Marucla, de bandeira libanesa`
    },
    {
      clock: `27 de outubro, 16h00`,
      title: `Sábado Negro`,
      sit: `Este se tornou o pior dia até agora. A carta privada de Khrushchov ontem à noite dizia: “Se os Estados Unidos prometerem não invadir Cuba, retiraremos os mísseis.” Mas hoje de manhã a Rádio Moscou mudou os termos e passou a exigir também a retirada dos mísseis Júpiter americanos na Turquia. E, agora há pouco, um avião espião U-2 foi abatido sobre Cuba. O piloto, major Rudolf Anderson, morreu.`,
      rep: [
        { f: `Departamento de Defesa`, t: `A derrubada do U-2 é uma escalada deliberada ordenada pelo próprio Khrushchov.`, why: `O avião foi abatido por decisão das forças soviéticas em Cuba, sem aprovação de Moscou. O próprio Khrushchov ficou abalado com isso.` },
        { f: `Marinha`, t: `Perto da linha da quarentena, estamos lançando cargas de profundidade de treino sobre um submarino soviético para sinalizar que ele deve emergir.` },
        { f: `Departamento de Estado`, t: `Os mísseis Júpiter estão obsoletos, e sua retirada já estava em estudo. Mas, se isso virar um acordo público, nossos aliados da OTAN verão como “os Estados Unidos vendendo seus aliados para se salvar”.` }
      ],
      inv: `Você mandou os canais diplomáticos investigarem como o avião foi abatido. Há sinais de confusão também do lado soviético. Moscou muito provavelmente não aprovou a ação com antecedência.`,
      adv: {
        c: `Em público, responda apenas à primeira oferta e trate da Turquia por um canal que ninguém veja. Os dois lados precisam de uma forma de dizer que venceram.`,
        a: `A derrubada é Khrushchov mandando um recado. Devemos atacar as bases de mísseis terra-ar, exatamente como decidimos antes.`,
        d: `Os mísseis na Turquia estão obsoletos e quase não têm valor estratégico. Para minimizar as perdas esperadas, a escolha racional é aceitar a troca oficialmente.`
      },
      flawWhy: `Laplace contou apenas o valor militar das armas. Deixou de fora o que um acordo público custaria à unidade da OTAN e à política interna.`,
      opt: [
        { l: `Retaliar contra as bases de mísseis terra-ar`, d: `Você decidiu antes que retaliaria se um U-2 fosse abatido. Cumpra a decisão.`,
          ok: `As bases de mísseis terra-ar foram destruídas. Os soviéticos ainda não revidaram, mas a porta da negociação está se fechando.`,
          ng: `As forças soviéticas revidaram o ataque de retaliação. Chegou a notícia de que os comandantes locais estão em condições de usar armas nucleares táticas.`,
          tl: `Forças dos EUA bombardeiam bases de mísseis terra-ar em Cuba. As forças soviéticas revidam.` },
        { l: `Responder oficialmente só à primeira carta e prometer a Turquia em privado`, d: `Aceite oficialmente a “retirada em troca da promessa de não invadir”. Peça a seu irmão Robert que diga pessoalmente ao embaixador Dobrynin que os mísseis na Turquia serão retirados, com a condição de que isso nunca se torne público.`,
          ok: `Naquela noite, Robert Kennedy se encontrou com o embaixador Dobrynin. Agora só resta esperar a resposta de Moscou.`,
          ng: `A oferta foi entregue, mas não há resposta de Moscou. Os militares avançam com os preparativos para um ataque aéreo.` },
        { l: `Aceitar oficialmente a retirada da Turquia`, d: `Ponha na balança alguns mísseis obsoletos e evitar uma guerra nuclear, e a resposta é óbvia.`,
          ok: `A crise se acalmou. Mas a Turquia e os aliados da OTAN protestaram duramente, dizendo que “os Estados Unidos usaram seus aliados como moeda de troca”.`,
          ng: `No país, o acordo público foi atacado como “rendição”. A linha-dura no Congresso exige um ataque aéreo.`,
          tl: `Os Estados Unidos anunciam oficialmente a retirada dos mísseis na Turquia. A OTAN se divide.` }
      ],
      hist: `Kennedy, na prática, ignorou a segunda mensagem e respondeu à primeira. Naquela mesma noite, seu irmão Robert disse em privado ao embaixador Dobrynin que os mísseis na Turquia seriam retirados em poucos meses. No mesmo dia, a bordo do submarino soviético B-59, que estava sob cargas de profundidade de navios dos EUA, os oficiais discutiram usar um torpedo nuclear. Vasili Arkhipov, um oficial graduado a bordo, se opôs, e o torpedo não foi disparado.`,
      lesson: `Quando a informação está mais confusa, não suponha que tudo o que o outro lado faz é intencional. Considere que pessoas em campo na organização dele podem estar agindo por conta própria.`,
      histTl: `Respondeu à primeira carta. Prometeu em privado retirar os mísseis da Turquia.`
    },
    {
      clock: `28 de outubro, 9h00`,
      title: `O anúncio da retirada`,
      sit: `A Rádio Moscou leu uma declaração de Khrushchov. Os mísseis em Cuba serão desmontados e enviados de volta à União Soviética. O alívio se espalha pelo ExComm. Mas o chefe do Estado-Maior da Força Aérea, Curtis LeMay, insiste: “Esta é a maior derrota da nossa história. Devemos atacar hoje.”`,
      rep: [
        { f: `Chefe do Estado-Maior da Força Aérea`, t: `Os soviéticos só estão ganhando tempo. A retirada é mentira, e os mísseis continuam prontos para lançamento.`, why: `O reconhecimento posterior confirmou que os soviéticos estavam de fato desmontando as bases. Em novembro, mísseis também foram fotografados sendo embarcados.` },
        { f: `Departamento de Estado`, t: `Khrushchov pode enfrentar duras críticas da linha-dura em seu país.` },
        { f: `Nações Unidas`, t: `O primeiro-ministro de Cuba, Castro, recusa inspeções no local para verificar a retirada.` }
      ],
      inv: `Você verificou as fotos mais recentes dos aviões de reconhecimento. Em várias bases, a desmontagem já começou.`,
      adv: {
        c: `Se cantarmos vitória, Khrushchov ficará encurralado em casa. Proteger a dignidade dele é a melhor forma de garantir que ele cumpra o acordo.`,
        a: `Nossa vantagem agora é esmagadora. Vamos aproveitar a chance para resolver de vez o problema de Cuba.`,
        d: `Para maximizar os índices de aprovação, agora é a hora de declarar vitória com clareza. As eleições de meio de mandato serão em nove dias.`
      },
      flawWhy: `Laplace otimizou para a aprovação de curto prazo. Ignorou a variável de longo prazo: o motivo do outro lado para continuar cumprindo o acordo.`,
      opt: [
        { l: `Declarar vitória com um grande anúncio`, d: `Diga à nação que a firmeza americana obrigou os soviéticos a recuar.`,
          ok: `Os índices de aprovação dispararam. Mas, numa Moscou humilhada, a desmontagem começou a atrasar.`,
          ng: `A declaração de vitória deu força à linha-dura soviética. A promessa de retirar os mísseis começa a vacilar.`,
          tl: `Os Estados Unidos declaram “vitória”. A linha-dura ganha terreno na União Soviética.` },
        { l: `Não cantar vitória e focar na verificação da retirada`, d: `Ordene ao seu governo que não fale em “vitória” e emita uma declaração elogiando a decisão de Khrushchov como “digna de um estadista”.`,
          ok: `Os soviéticos seguiram com a retirada dos mísseis. No ano seguinte, foi criada uma linha direta entre os líderes americano e soviético, e o Tratado de Interdição Parcial de Testes Nucleares foi assinado.`,
          ng: `A retirada avançou, mas a linha-dura continuou chamando você de “fraco”. Mesmo assim, o acordo se manteve.` },
        { l: `Manter a pressão até Castro cair`, d: `Continue a quarentena e mantenha os preparativos de ataque.`,
          ok: `Os soviéticos continuaram retirando os mísseis, mas Cuba endureceu sua posição. A tensão na região vai durar muito tempo.`,
          ng: `Encurralados, os soviéticos suspenderam a retirada. A crise voltou à estaca zero.`,
          tl: `A quarentena continua. Os soviéticos suspendem a retirada, e a crise volta a se acender.` }
      ],
      hist: `Kennedy disse ao seu governo que não falasse em “vitória” e emitiu uma declaração elogiando a decisão de Khrushchov. Em novembro, os dois lados também concordaram com a retirada dos bombardeiros soviéticos Il-28, e a quarentena foi suspensa em 20 de novembro.`,
      lesson: `Quando você vence uma negociação, cuide especialmente para que o outro lado não perca feio demais em casa. Ele também precisa de um motivo para cumprir o acordo.`,
      histTl: `Khrushchov anunciou a retirada. Os Estados Unidos não cantaram vitória.`
    }
  ]
};

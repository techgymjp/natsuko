window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Ponte Aérea de Berlim`,
  sub: `Alimentar dois milhões pelo ar`,
  year: `1948 a 1949`,
  place: `Quartel-General do Governo Militar dos EUA, Berlim, Alemanha`,
  role: `Governador militar dos EUA na Alemanha`,
  roleNote: `No lugar do general Lucius D. Clay e do major-general William H. Tunner, que comandou a ponte aérea`,
  meters: [`Suprimentos em Berlim Ocidental`, `Confiança dos berlinenses`, `Margem para evitar a guerra`],
  intro: [
    `Em 1945, a Alemanha derrotada foi dividida em quatro zonas, ocupadas pelos Estados Unidos, pela Grã-Bretanha, pela França e pela União Soviética.`,
    `A capital, Berlim, ficava bem no interior da zona soviética, e a própria cidade foi repartida entre as quatro potências. Cerca de dois milhões de pessoas vivem em Berlim Ocidental, a parte controlada pelas três potências ocidentais.`,
    `Em junho de 1948, as potências ocidentais introduziram uma nova moeda em suas zonas. Os soviéticos reagiram com fúria.`,
    `Você é o governador militar dos EUA na Alemanha. Acaba de chegar a notícia de que a ferrovia para Berlim parou.`
  ],
  endings: [
    { title: `O bloqueio foi rompido`, text: `O bloqueio terminou sem um único tiro. Os dias sustentando uma cidade pelo ar uniram fortemente o povo de Berlim Ocidental e o Ocidente.` },
    { title: `Uma vitória congelada`, text: `Berlim Ocidental foi salva. Mas o inverno de escassez foi longo e deixou marcas profundas nas pessoas e em suas vidas.` },
    { title: `Uma cidade abandonada`, text: `Você não conseguiu sustentar Berlim Ocidental. Seu povo deixou de acreditar nas promessas do Ocidente.` }
  ],
  epilogue: `Na história real, a União Soviética suspendeu o bloqueio em 12 de maio de 1949. A ponte aérea continuou até o fim de setembro para formar estoques, e cerca de 2,3 milhões de toneladas de suprimentos foram transportadas ao todo. Cerca de 100 pessoas, entre tripulantes americanos e britânicos e trabalhadores alemães, morreram em acidentes ligados à ponte aérea. Ainda em 1949, o Ocidente fundou a Organização do Tratado do Atlântico Norte (OTAN), e a Alemanha foi dividida em dois Estados, Oriental e Ocidental.`,
  turns: [
    {
      clock: `24 de junho de 1948`,
      title: `O bloqueio`,
      sit: `Alegando “dificuldades técnicas”, os soviéticos cortaram todas as ferrovias, estradas e canais das zonas ocidentais até Berlim Ocidental. A eletricidade das usinas do setor soviético também foi cortada. Berlim Ocidental tem comida para apenas cerca de um mês e carvão para cerca de um mês e meio. Com as rotas terrestres fechadas, só restam três corredores aéreos ligando as zonas ocidentais a Berlim. Seu uso está registrado por escrito em um acordo que as quatro potências fizeram depois da guerra.`,
      rep: [
        { f: `Força Aérea dos EUA na Europa`, t: `Temos cerca de 100 aviões de transporte bimotores C-47 na Europa. Cada um leva cerca de 3 toneladas.` },
        { f: `Alto funcionário em Washington`, t: `Alimentar pelo ar uma cidade de dois milhões é impossível, por mais aviões que juntemos. Devemos sair de Berlim Ocidental enquanto podemos.`, why: `A ponte aérea trouxe grandes transportes C-54 e melhorou seus métodos. Na primavera seguinte, já levava em média cerca de 8.000 toneladas por dia. O funcionário julgou o limite apenas pela capacidade inicial.` },
        { f: `Governo municipal de Berlim Ocidental`, t: `A cidade precisa de vários milhares de toneladas de comida e carvão por dia.` }
      ],
      inv: `Você pediu a especialistas em transporte que refizessem as contas. Um grande C-54 quadrimotor pode levar cerca de 10 toneladas. Se aviões forem reunidos do mundo todo e voarem dia e noite, talvez seja possível chegar perto do que a cidade precisa.`,
      adv: {
        c: `Sair entrega dois milhões de pessoas aos soviéticos, e mandar tanques arrisca a guerra. No ar, não há choque a menos que eles abram fogo.`,
        a: `Temos o direito de usar as estradas. Force a passagem com um comboio armado e mostre que o bloqueio é inútil.`,
        d: `Comparada às necessidades da cidade, nossa capacidade atual cobre menos de 10% pelo ar. O racional é preparar a retirada.`
      },
      flawWhy: `Laplace usou o número de transportes disponíveis hoje. Não considerou que reunir aviões e mudar os métodos poderia multiplicar a capacidade várias vezes.`,
      opt: [
        { l: `Preparar a retirada de Berlim Ocidental`, d: `Uma ponte aérea não vai funcionar. Evite a guerra e retire o pessoal e os suprimentos ocidentais.`,
          ok: `Os combates foram evitados. Mas o povo de Berlim Ocidental se sentiu abandonado.`,
          ng: `Boatos de retirada se espalharam, e Berlim Ocidental mergulhou no caos. Países de toda a Europa Ocidental começaram a duvidar das promessas americanas.`,
          tl: `O Ocidente anuncia que deixará Berlim Ocidental. Berlim inteira passa ao controle soviético.` },
        { l: `Iniciar uma ponte aérea`, d: `Ponha no ar já os transportes disponíveis. Ao mesmo tempo, reúna aviões maiores do mundo todo.`,
          ok: `Em 26 de junho, os transportes americanos começaram a voar para Berlim. A Grã-Bretanha também iniciou sua própria ponte aérea. O ronco dos aviões sobre Berlim Ocidental não parava.`,
          ng: `A ponte aérea começou, mas nos primeiros dias levou apenas uma pequena parte do que a cidade precisava.` },
        { l: `Romper pela estrada com comboio armado`, d: `Envie uma coluna de caminhões pela estrada, protegida por tropas de combate.`,
          ok: `O comboio chegou a Berlim. Mas os soviéticos concentraram tropas na fronteira da zona e deixaram claro que o próximo não passaria.`,
          ng: `Tropas soviéticas bloquearam a estrada, e o comboio ficou preso, com armas apontadas de ambos os lados.`,
          tl: `Um comboio armado dos EUA entra na zona soviética. Depara-se com tropas soviéticas, e a tensão dispara.` }
      ],
      hist: `Clay decidiu começar a levar suprimentos pelo ar. Em 26 de junho, os transportes americanos começaram a voar para Berlim, e a Grã-Bretanha iniciou sua própria ponte aérea. Conta-se que, quando Clay telefonou ao general Curtis LeMay, da Força Aérea, e perguntou: “Vocês conseguem transportar carvão?”, LeMay respondeu: “Conseguimos transportar qualquer coisa.”`,
      lesson: `Não julgue apenas se suas forças atuais bastam. Primeiro pergunte se há um jeito de multiplicá-las.`,
      histTl: `Iniciou a ponte aérea para Berlim em 26 de junho`
    },
    {
      clock: `Julho de 1948`,
      title: `Tanques ou asas?`,
      sit: `A ponte aérea continua, mas ainda não consegue levar o que a cidade precisa. Há muito tempo Clay acreditava que, se um comboio descesse a estrada com tropas de combate como escolta, os soviéticos não interfeririam. Em Washington, segue o debate sobre tentar ou não. Uma reunião com o presidente se aproxima.`,
      rep: [
        { f: `Estado-Maior Conjunto`, t: `As forças soviéticas em torno da Alemanha superam em muito as ocidentais. Se houver um choque em terra, as forças dos EUA em Berlim não resistirão.` },
        { f: `Inteligência local`, t: `Os soviéticos jamais atirarão num comboio. Só vão bloquear a estrada um pouco, para aparentar.`, why: `Ninguém sabia até onde os soviéticos iriam. Um comboio parado numa ponte ou estrada bloqueada teria de escolher entre forçar a passagem e voltar. Forçar significava combate. Voltar mostraria a fraqueza do Ocidente.` },
        { f: `Força Aérea`, t: `Se trouxermos grandes C-54 do Pacífico e dos EUA, poderemos levar muito mais. Mas precisaremos ampliar as bases e achar as tripulações.` }
      ],
      inv: `Você mandou verificar os movimentos soviéticos. Há unidades de engenharia ao longo da estrada. Elas poderiam fechar uma ponte declarando-a “em reparos”. Ninguém sabe dizer com certeza se abririam fogo.`,
      adv: {
        c: `Uma vez que o comboio parta, não há volta. Uma ponte aérea pode ser mantida ou interrompida.`,
        a: `Mostre força e eles recuarão. Rompa o bloqueio com um comboio.`,
        d: `Pelas minhas estimativas, se reunirmos C-54, temos boa chance de nos aproximar da tonelagem necessária até o inverno.`
      },
      flawWhy: `Ares presumiu que os soviéticos não atirariam. Essa premissa era apenas uma esperança e, se estivesse errada, o preço seria a guerra.`,
      opt: [
        { l: `Pressionar Washington pelo comboio`, d: `Argumente que o comboio não substitui a ponte aérea. É um movimento para romper o bloqueio de frente.`,
          ok: `Na reunião em Washington, o presidente Truman rejeitou o comboio. Em vez disso, decidiu enviar mais grandes transportes C-54 e ampliar a ponte aérea a sério.`,
          ng: `O debate sobre o comboio desgastou as relações com Washington. Mesmo assim, a ampliação da ponte aérea foi aprovada.` },
        { l: `Ampliar a ponte aérea e pedir aviões`, d: `Abandone a ideia do comboio. Peça a Washington grandes quantidades de C-54 e bases maiores.`,
          ok: `Washington decidiu depressa enviar mais C-54. O tempo que teria sido gasto em debate foi usado para melhorar as bases.`,
          ng: `Mais aviões foram aprovados, mas as aeronaves e tripulações demoraram a chegar.`,
          tl: `O governador militar desiste do comboio e pede apenas mais transportes.` },
        { l: `Negociar e retirar a nova moeda`, d: `Elimine a causa do bloqueio e faça os soviéticos reabrirem as estradas. Retire a nova moeda de Berlim.`,
          ok: `Alguns suprimentos começaram a chegar por terra. Mas o povo de Berlim Ocidental viu nisso o Ocidente cedendo à pressão.`,
          ng: `Retirar a moeda não satisfez os soviéticos. Eles exigiram a suspensão total da criação de um Estado alemão ocidental.`,
          tl: `O Ocidente retira a nova moeda de Berlim. Os soviéticos fazem a exigência seguinte.` }
      ],
      hist: `Em julho, Clay pressionou Washington com insistência para enviar um comboio armado pela estrada. Numa reunião no fim de julho, o presidente Truman rejeitou a ideia. Em vez disso, decidiu mandar muito mais transportes grandes C-54 para a Europa e ampliar a ponte aérea a sério. A política de permanecer em Berlim não mudou.`,
      lesson: `Quanto mais forte o movimento, menos você deve presumir como o outro lado vai reagir. Compare se é possível voltar atrás caso esteja errado.`,
      histTl: `O comboio foi rejeitado, e a ponte aérea cresceu com mais C-54`
    },
    {
      clock: `13 de agosto de 1948`,
      title: `Sexta-feira Negra`,
      sit: `No fim de julho, o major-general William Tunner chegou para reorganizar a ponte aérea. Na guerra, ele havia comandado a ponte aérea sobre o Himalaia, conhecida como “the Hump” (a Corcova). Agora é sexta-feira, 13 de agosto. Nuvens baixas e chuva cobrem o aeroporto de Tempelhof. Um C-54 ultrapassou a pista e pegou fogo, e outro avião se acidentou no pouso. Mais transportes continuam chegando sobre Berlim, voando em círculos, uns acima dos outros, em altitudes diferentes. O próprio Tunner está a bordo de um deles.`,
      rep: [
        { f: `Controle de Tempelhof`, t: `Se os mantivermos no ar, as nuvens logo vão abrir. Podemos trazê-los um a um.`, why: `O tempo não melhorou logo. Transportes com combustível limitado, circulando empilhados num céu estreito, só tornavam mais provável uma colisão em voo.` },
        { f: `Serviço meteorológico`, t: `Espera-se que as nuvens baixas durem algum tempo.` },
        { f: `Um piloto de transporte`, t: `O céu está lotado. O rádio está cheio de aviões esperando instruções do controle.` }
      ],
      inv: `Você verificou os últimos boletins meteorológicos. Não há sinal de que as nuvens vão abrir. Os aviões à espera no ar têm combustível limitado.`,
      adv: {
        c: `Houve acidentes. Pare toda a ponte aérea até termos certeza de que é seguro.`,
        a: `Devemos pousar o maior número possível de aviões. Mantenha-os no ar e traga-os em ordem.`,
        d: `Quanto mais aviões esperando no ar, mais rápido cresce o risco de colisão. Mande todos de volta à base e refaça o fluxo.`
      },
      flawWhy: `Minerva se concentrou nos acidentes em si. O verdadeiro perigo era um sistema que deixava os transportes se acumularem no ar com mau tempo. Parar a ponte aérea deixaria Berlim sem suprimentos.`,
      opt: [
        { l: `Mantê-los no ar e pousar em ordem`, d: `Espere as nuvens abrirem e pouse um de cada vez.`,
          ok: `Alguns aviões desceram, mas o caos no ar continuou. Foi sorte não haver um grande acidente.`,
          ng: `Os quase acidentes se acumularam entre os aviões em espera, e os com pouco combustível tiveram de desviar para outros aeródromos.`,
          tl: `Os transportes se empilham sobre Berlim, e o risco de acidente chega ao limite.` },
        { l: `Mandar voltar todos e mudar as regras`, d: `Mande todo avião que não puder pousar de volta à base no Ocidente. De agora em diante, voe em intervalos fixos e nunca tente um segundo pouso. Quem não puder pousar volta direto para casa.`,
          ok: `Tunner mandou todos os aviões que esperavam de volta à base. A partir daí, os transportes voaram com poucos minutos de intervalo, na mesma velocidade, e pousaram por instrumentos com qualquer tempo. Durante a descarga, as tripulações ficavam junto aos aviões, e caminhões lhes levavam lanches.`,
          ng: `Até todos se acostumarem às novas regras, a tonelagem caiu por um tempo.` },
        { l: `Parar os voos em dias de mau tempo`, d: `A segurança vem primeiro. Transporte a carga nos dias claros.`,
          ok: `Houve menos acidentes. Mas só os dias claros não bastavam para levar o suficiente.`,
          ng: `No outono, os dias de neblina se sucederam, e os transportes ficaram dias sem voar.`,
          tl: `A ponte aérea para nos dias de mau tempo. A neblina de outono reduz drasticamente os dias de voo.` }
      ],
      hist: `Em 13 de agosto, Tunner mandou de volta à base todos os transportes que esperavam no ar. Depois estabeleceu a regra de que cada avião tentaria pousar uma única vez e voltaria à base se não conseguisse. Os transportes voavam num fluxo ininterrupto, em intervalos fixos, e pousavam por instrumentos com qualquer tempo. O tempo de descarga também foi reduzido, e a tonelagem subiu acentuadamente.`,
      lesson: `Quando ocorre um acidente, não pense só em parar ou continuar. Reconstrua o sistema que está gerando o perigo.`,
      histTl: `Mandou voltar os aviões em espera e refez os procedimentos`
    },
    {
      clock: `Novembro de 1948`,
      title: `Carvão para o inverno`,
      sit: `O inverno está chegando, e Berlim fica envolta em neblina densa cada vez com mais frequência. A tonelagem está caindo. A maior parte da carga da ponte aérea é carvão. Se não houver carvão suficiente para aquecimento, energia e fábricas, as pessoas não só passarão frio como também perderão seus empregos. Em setembro, o político de Berlim Ocidental Ernst Reuter falou a um comício de centenas de milhares de pessoas: “Povos do mundo, olhem para esta cidade.” Os soviéticos convidam os berlinenses do oeste a ir ao setor oriental retirar rações.`,
      rep: [
        { f: `Governo municipal de Berlim Ocidental`, t: `Estamos construindo um novo aeródromo em Tegel. Muitos cidadãos trabalham à mão, e ele deve ficar pronto em breve.` },
        { f: `Anúncio soviético`, t: `Grandes números de berlinenses ocidentais estão se inscrevendo para rações no Leste.`, why: `Só uma pequena parte dos berlinenses ocidentais se inscreveu para rações no Leste. A maioria preferiu suportar o frio e a pouca comida.` },
        { f: `Departamento de energia`, t: `Se o carvão faltar, teremos de limitar a eletricidade das casas a poucas horas por dia.` }
      ],
      inv: `Você conferiu com as autoridades de cada distrito. Só uma pequena parte dos berlinenses ocidentais se inscreveu para rações no Leste.`,
      adv: {
        c: `As pessoas começam a recorrer às rações soviéticas. Mesmo que só pelo inverno, devemos aceitar as condições soviéticas e reabrir as estradas.`,
        a: `Traga mais transportes, leve o carvão pelo ar, e atravessaremos o inverno. Não há motivo para recuar agora.`,
        d: `Por tonelada, a comida é o que mais mantém as pessoas vivas. Corte o carvão e priorize a comida.`
      },
      flawWhy: `Laplace comparou apenas as calorias da comida. Se o carvão parar, param também a energia, a água, o esgoto e as fábricas, e toda a vida da cidade desmorona.`,
      opt: [
        { l: `Priorizar a comida e reduzir o carvão`, d: `Garanta que ninguém passe fome. Peça que as pessoas suportem o frio.`,
          ok: `Havia comida suficiente. Mas os apagões aumentaram, as fábricas pararam, e mais pessoas perderam o emprego.`,
          ng: `As usinas quase ficaram sem carvão, e até hospitais e o sistema de água chegaram perto de parar.`,
          tl: `Os voos de carvão são cortados. A energia falha, e fábricas e hospitais sofrem no frio do inverno.` },
        { l: `Mais transportes e carvão primeiro`, d: `Peça a Washington ainda mais C-54. Dê a maior parte da carga ao carvão e limite a energia das casas a poucas horas por dia. Apresse a conclusão do novo aeródromo.`,
          ok: `O novo aeródromo de Tegel entrou em uso. As casas tinham energia só por poucas horas ao dia, mas as pessoas suportaram o frio e começaram a atravessar o inverno.`,
          ng: `Os dias de neblina continuaram, e a tonelagem ficou abaixo do plano. As pessoas vivem um inverno escuro e frio.` },
        { l: `Ceder e reabrir as estradas no inverno`, d: `Permita a moeda da zona soviética em Berlim Ocidental e consiga a reabertura das estradas.`,
          ok: `Os caminhões voltaram a circular. Mas a economia de Berlim Ocidental está escorregando para as mãos soviéticas.`,
          ng: `As estradas se abriram só um pouco, e os soviéticos restringiram severamente o tráfego. As pessoas sentiram que o Ocidente as traíra.`,
          tl: `O Ocidente aceita as condições soviéticas. A moeda da zona soviética se espalha por Berlim Ocidental.` }
      ],
      hist: `Durante o inverno, a maior parte da carga da ponte aérea foi carvão. A energia das casas foi limitada a poucas horas por dia, e as pessoas suportaram o frio com pouco aquecimento. Em Tegel, cidadãos construíram um novo aeródromo à mão e o aprontaram em cerca de três meses. O governo Truman aprovou ainda mais C-54. Só uma pequena parte dos berlinenses ocidentais se inscreveu para rações no Leste.`,
      lesson: `O que você precisa sustentar não é cada número isolado, mas todo o sistema da vida cotidiana. Primeiro ache a parte que derruba tudo quando para.`,
      histTl: `Priorizou o carvão e construiu um novo aeródromo em Tegel`
    },
    {
      clock: `Abril de 1949`,
      title: `O fim do bloqueio`,
      sit: `Na primavera, a ponte aérea leva em média cerca de 8.000 toneladas por dia. Em 16 de abril, levou cerca de 13.000 toneladas num único dia. O Ocidente também mantém um contrabloqueio que retém mercadorias destinadas à zona soviética. Nas Nações Unidas, o representante soviético começou a sugerir o fim do bloqueio. Alguns acham que os soviéticos vão exigir a suspensão dos planos ocidentais de um Estado alemão ocidental.`,
      rep: [
        { f: `Departamento de Estado`, t: `Parece que, em troca do fim do bloqueio, os soviéticos pedem apenas uma reunião dos quatro ministros do Exterior.` },
        { f: `Alto funcionário em Washington`, t: `Os soviéticos jamais suspenderão o bloqueio se não impedirmos a fundação de um Estado alemão ocidental.`, why: `No fim, os soviéticos suspenderam o bloqueio sem que a fundação da Alemanha Ocidental fosse impedida. O acordo foi que os dois lados suspenderiam os bloqueios e os ministros do Exterior se reuniriam.` },
        { f: `Força Aérea`, t: `Mesmo que o bloqueio seja suspenso, não há garantia de que as rotas terrestres funcionem normalmente de imediato.` }
      ],
      inv: `Você mandou sondar os soviéticos por canais diplomáticos. O representante deles não parece colocar a suspensão do Estado alemão ocidental como condição para o fim do bloqueio.`,
      adv: {
        c: `Eliminar o risco de guerra vem primeiro. Adie o Estado alemão ocidental se for preciso e garanta o fim do bloqueio.`,
        a: `A ponte aérea está vencendo. Não precisamos negociar. É só esperar o bloqueio ruir.`,
        d: `Pouco se perde negociando. Mas, caso as estradas voltem a parar, o melhor é manter a ponte aérea por algum tempo.`
      },
      flawWhy: `Minerva confiou no relatório de que “não haverá suspensão se o Estado não for impedido”. Na verdade, o bloqueio terminou com uma concessão muito menor.`,
      opt: [
        { l: `Adiar o Estado alemão ocidental`, d: `Faça uma grande concessão se necessário, mas garanta o fim do bloqueio.`,
          ok: `O bloqueio foi suspenso. Mas os alemães ocidentais viram nisso o Ocidente cedendo à pressão.`,
          ng: `Vendo a concessão, os soviéticos fizeram outra exigência. As conversas se arrastaram.`,
          tl: `O Ocidente adia o Estado alemão ocidental. Os soviéticos exigem mais, e as conversas se arrastam.` },
        { l: `Aceitar a reunião e manter os voos`, d: `Concorde que os dois lados suspendam os bloqueios e que os quatro ministros do Exterior se reúnam. Continue formando estoques pelo ar até as rotas terrestres funcionarem claramente.`,
          ok: `Logo após a meia-noite de 12 de maio, o bloqueio foi suspenso. Quando os primeiros veículos rumo a Berlim passaram pelo posto de controle, multidões aplaudiram. A ponte aérea continuou até o fim de setembro para formar estoques.`,
          ng: `O bloqueio foi suspenso, mas os soviéticos atrasavam o tráfego nas estradas com burocracias mesquinhas. Manter a ponte aérea valeu a pena.` },
        { l: `Recusar negociar e esperar o colapso`, d: `A ponte aérea vai bem o bastante. Não há por que encontrá-los no meio do caminho.`,
          ok: `A ponte aérea continuou. Mas ninguém mais sabia dizer quando o bloqueio terminaria.`,
          ng: `Para não perder prestígio, os soviéticos endureceram a posição. O bloqueio se arrastou ainda mais.`,
          tl: `O Ocidente recusa negociar. O bloqueio e a ponte aérea continuam por ainda mais tempo.` }
      ],
      hist: `No início de maio de 1949, os Estados Unidos e a União Soviética concordaram em encerrar o bloqueio. Em 12 de maio, os soviéticos suspenderam o bloqueio, e o Ocidente suspendeu o contrabloqueio. O acordo foi que os dois bloqueios terminariam e os quatro ministros do Exterior se reuniriam. A fundação da Alemanha Ocidental não foi impedida, e no fim de maio foi proclamada a Lei Fundamental da República Federal da Alemanha. A ponte aérea continuou até o fim de setembro para formar estoques. Clay deixou o cargo de governador militar pouco depois do fim do bloqueio.`,
      lesson: `Quando a vitória está à vista, é hora de oferecer ao outro lado uma saída que ele possa aceitar. Mas não confie totalmente no acordo. Mantenha a guarda.`,
      histTl: `O bloqueio foi suspenso em 12 de maio`
    }
  ]
};

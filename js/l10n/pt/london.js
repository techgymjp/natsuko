window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `O Grande Incêndio de Londres`,
  sub: `Quatro dias de fogo`,
  year: `Setembro de 1666`,
  place: `Palácio de Whitehall, Londres, Inglaterra`,
  role: `Rei da Inglaterra`,
  roleNote: `No lugar de Carlos II. Você também pode entregar o comando do combate ao fogo a seu irmão Jaime, duque de York.`,
  meters: [`Contenção dos danos`, `Segurança do povo`, `Ordem e confiança`],
  intro: [
    `Setembro de 1666. Londres mal se recupera da Grande Peste do ano anterior.`,
    `Dentro das antigas muralhas da City, casas de madeira e reboco se apinham ao longo de vielas estreitas. Depois de um verão seco, a cidade inteira está ressequida.`,
    `A Inglaterra está em guerra com os holandeses e os franceses, e os londrinos desconfiam cada vez mais dos estrangeiros.`,
    `Você é o rei Carlos II. No domingo, 2 de setembro, chega a notícia de que um incêndio começou no leste da City.`
  ],
  endings: [
    { title: `Renascida das cinzas`, text: `Muitas casas se perderam. Mas o fogo foi detido, e o povo, confiando na palavra do rei, começou a se reerguer das ruínas.` },
    { title: `Uma capital em cinzas`, text: `O fogo enfim se apagou. Mas as perdas são enormes, e o medo e a raiva do povo ainda ardem em brasa.` },
    { title: `Confiança em cinzas`, text: `O fogo reduziu a cidade a cinzas. Só restou no coração dos sobreviventes a desconfiança do rei e dos vizinhos.` }
  ],
  epilogue: `Na história real, o incêndio começou na madrugada de 2 de setembro e estava quase apagado por volta do dia 6. Cerca de 13.000 casas, 87 igrejas paroquiais e a Catedral de São Paulo arderam. Diz-se que cerca de 70.000 pessoas perderam suas casas. Pouquíssimas mortes foram registradas, mas as mortes dos pobres raramente eram anotadas, por isso o número real é desconhecido. Na reconstrução da cidade, novas regras exigiram casas de tijolo ou pedra. A Catedral de São Paulo foi reconstruída segundo um projeto de Christopher Wren.`,
  turns: [
    {
      clock: `Domingo, 2 de setembro, manhã`,
      title: `O fogo em Pudding Lane`,
      sit: `Por volta da 1h, um incêndio começou na padaria de Thomas Farriner, em Pudding Lane, perto da Ponte de Londres. O lorde prefeito, sir Thomas Bloodworth, foi ao local. Diz-se que ele menosprezou o fogo e relutou em derrubar casas para impedir que se alastrasse. Derrubar casas podia significar ter de pagar aos donos. Impelido por um forte vento leste, o fogo avança pelos armazéns ao longo do Tâmisa. Pelo costume, os incêndios na City são responsabilidade do lorde prefeito e das autoridades da City.`,
      rep: [
        { f: `Funcionário da Marinha`, t: `O fogo se espalhou quase até a Ponte de Londres. Se não derrubarem casas a favor do vento para cortar o caminho, ele não vai parar.` },
        { f: `Funcionário da City`, t: `O lorde prefeito diz que não é nada de mais. Deixem os assuntos da City com a City, e ao meio-dia estará apagado.`, why: `Diz-se que o lorde prefeito Bloodworth menosprezou o incêndio. Mas, entre casas de madeira secas e sob um forte vento leste, o fogo já era forte demais para ser detido por bombas manuais e baldes.` },
        { f: `Oficial da Guarda`, t: `Se o senhor enviar a Guarda, ela pode ajudar a derrubar casas. Mas isso significa passar por cima da autoridade da City.` }
      ],
      inv: `Você mandou alguém olhar o céu a leste de um ponto alto do palácio. A fumaça se estende ao longo do rio, e o fogo já tomou várias ruas. Não parece um incêndio que vá se apagar até o meio-dia.`,
      adv: {
        c: `Respeite a autoridade da City, mas, como rei, ordene a derrubada das casas. É prudente evitar um choque com a City.`,
        a: `Não se pode contar com o lorde prefeito. Ponha agora mesmo o duque de York e a Guarda no comando do combate ao fogo.`,
        d: `As autoridades no local esperam que o fogo se apague até o meio-dia. Não parece necessário que a Coroa intervenha.`
      },
      flawWhy: `Laplace usou o otimismo das autoridades como estimativa, sem questionar. Deixou de fora o que havia de especial neste incêndio: uma cidade de casas de madeira secas e um vento forte.`,
      opt: [
        { l: `Mandar o prefeito derrubar casas e oferecer soldados`, d: `Envie um mensageiro com ordem, em nome do rei, para derrubar as casas. Ofereça soldados para ajudar, mas deixe o comando com o lorde prefeito.`,
          ok: `A ordem do rei chegou ao lorde prefeito. As casas começaram a cair, mas faltavam braços, e o trabalho era lento demais.`,
          ng: `O lorde prefeito queixou-se de que não lhe obedeciam. A demolição não conseguiu acompanhar o fogo.` },
        { l: `Entregar já o comando a seu irmão, o duque de York`, d: `Envie a Guarda e faça-a derrubar as casas no caminho do fogo sob o comando do duque de York. Peça a cooperação das autoridades da City.`,
          ok: `A Guarda juntou-se à demolição, e o trabalho de cortar o caminho do fogo começou já no primeiro dia.`,
          ng: `As autoridades da City se ressentiram da interferência real. O comando se dividiu em dois, e houve confusão no local.`,
          tl: `O duque de York assume o comando no primeiro dia. A Guarda começa a derrubar casas.` },
        { l: `Deixar com a City e observar do palácio`, d: `Um incêndio na City é assunto da City. Espere os relatórios.`,
          ok: `O fogo ainda ardia depois do meio-dia. A Coroa só agiu quando ele já se havia alastrado.`,
          ng: `Durante a noite, o fogo engoliu a parte leste da City. As pessoas começaram a sussurrar: “O que o rei está fazendo?”`,
          tl: `O rei apenas observa a reação da City. O fogo se alastra durante a noite.` }
      ],
      hist: `Carlos II soube do incêndio por Samuel Pepys, funcionário da Marinha que foi ao palácio. Por meio de Pepys, o rei ordenou que o lorde prefeito derrubasse casas para deter o fogo e disse que enviaria soldados. Mas, no primeiro dia, a resposta ficou a cargo do lorde prefeito. Diz-se que ele se queixou de que não lhe obedeciam, e a demolição não conseguiu acompanhar o fogo.`,
      lesson: `Proteger território e precedentes pode atrasar a primeira resposta a uma crise. Que a velocidade do fogo, e não as linhas de autoridade, dite o ritmo.`,
      histTl: `Mandou o lorde prefeito derrubar casas, mas deixou o comando do primeiro dia com a City`
    },
    {
      clock: `Segunda-feira, 3 de setembro`,
      title: `Um só comando`,
      sit: `O fogo se alastrou durante a noite. Azeite, sebo e madeira nos armazéns ao longo do Tâmisa estão queimando, e o forte vento leste leva fagulhas para oeste. O comando do lorde prefeito ruiu, e as ruas estão entupidas de gente tentando salvar seus pertences. Você decidiu pôr seu irmão Jaime, duque de York, no comando do combate ao fogo. A questão é como detê-lo.`,
      rep: [
        { f: `Oficial da Guarda`, t: `As ruas estão cheias de carroças carregadas de pertences. Os homens que deviam estar derrubando casas não conseguem chegar ao local.` },
        { f: `Barqueiro`, t: `O rio está apinhado de barcos carregados com os bens das pessoas. O preço de um barco disparou.` },
        { f: `Porta-voz dos proprietários`, t: `Quem vai nos pagar pelas casas que vocês derrubarem? O fogo vai parar um pouco antes daqui. Derrubem só as casas que estiverem prestes a queimar.`, why: `O fogo saltava por cima das vielas estreitas. As brechas abertas bem na frente dele muitas vezes eram alcançadas antes de a demolição terminar.` }
      ],
      inv: `Você mandou verificar os lugares demolidos ontem. As brechas abertas logo à frente do fogo foram cruzadas por fagulhas antes de a demolição terminar.`,
      adv: {
        c: `Derrubar casas fará os moradores se ressentirem de nós. Vamos limitar a demolição às casas prestes a queimar.`,
        a: `Devemos unificar o comando sob o duque de York, reunir trabalhadores e derrubar casas de uma só vez.`,
        d: `As ruas abarrotadas estão atrapalhando o trabalho. Se retirarmos as pessoas primeiro, o trabalho também andará mais depressa.`
      },
      flawWhy: `Minerva pôs em primeiro lugar evitar a raiva dos proprietários. Não viu o perigo de a demolição não acompanhar a velocidade do fogo.`,
      opt: [
        { l: `Montar postos de incêndio e reunir trabalhadores`, d: `Sob o duque de York, monte postos de combate pela cidade. Ponha neles cortesãos e funcionários e atraia trabalhadores com comida e pagamento para derrubar casas.`,
          ok: `O duque de York não parava de cavalgar de posto em posto. Os esforços dispersos das pessoas começaram a se juntar.`,
          ng: `Os postos foram montados, mas o fogo era tão violento que saltava uma brecha após a outra.` },
        { l: `Derrubar só as casas prestes a queimar`, d: `Evite irritar os proprietários e limite o trabalho às casas logo à frente do fogo.`,
          ok: `As queixas dos proprietários foram contidas. Mas o fogo cruzou as brechas estreitas vez após vez.`,
          ng: `O fogo alcançou o local antes de as brechas ficarem prontas. Arderam tanto as casas derrubadas quanto as que ficaram de pé.`,
          tl: `A demolição é mantida no mínimo, mas o fogo salta uma brecha após a outra.` },
        { l: `Retirar as pessoas primeiro e demolir depois`, d: `Use soldados e funcionários para desimpedir as ruas e levar as pessoas e seus bens para fora das muralhas.`,
          ok: `Os engarrafamentos nas ruas se desfizeram, e muitos escaparam em segurança. Mas, enquanto isso, o fogo avançou para oeste.`,
          ng: `A retirada avançou, mas o atraso na demolição deixou o fogo ganhar força.`,
          tl: `A retirada vem primeiro, e a demolição atrasa. O fogo avança mais para oeste.` }
      ],
      hist: `Em 3 de setembro, Carlos II pôs Jaime, duque de York, no comando do combate ao fogo. Foram montados postos pela cidade e reunidos trabalhadores. Diz-se que o duque percorria pessoalmente os locais. Mesmo assim, o fogo não parou, e a Bolsa Real (Royal Exchange) ardeu naquele dia.`,
      lesson: `Quando o comando está dividido, unifique-o primeiro. Um sistema que atrai trabalhadores move as pessoas com mais força do que ordens.`,
      histTl: `O duque de York assumiu o combate ao fogo e montou postos de incêndio`
    },
    {
      clock: `Terça-feira, 4 de setembro`,
      title: `Pólvora`,
      sit: `O fogo avança para a parte oeste da City e ameaça chegar à Catedral de São Paulo. Derrubar casas à mão não é rápido o bastante. A leste, o fogo se aproxima da Torre de Londres, onde há um grande estoque de pólvora. Rio Tâmisa abaixo, os estaleiros da Marinha têm operários que sabem lidar com pólvora.`,
      rep: [
        { f: `Mestre do estaleiro da Marinha`, t: `Se explodirmos casas com pólvora, podemos abrir brechas largas muitas vezes mais depressa do que derrubando-as à mão.` },
        { f: `Guarnição da Torre de Londres`, t: `Se o fogo alcançar o paiol de pólvora da Torre, toda a área ao redor vai pelos ares.` },
        { f: `Vereador da City`, t: `Explodir casas destruirá lares que nem estão queimando. O custo das indenizações seria enorme. Continuem derrubando à mão, e o fogo logo parará.`, why: `Naquele dia, o fogo ganhou força no oeste da City, e à noite a Catedral de São Paulo ardeu. A demolição à mão já não conseguia acompanhar a velocidade do incêndio.` }
      ],
      inv: `Você mandou os operários do estaleiro explodirem uma casa como teste. Uma brecha que levaria meio dia para abrir à mão surgiu de uma só vez.`,
      adv: {
        c: `Talvez já não consigamos deter o fogo. Devemos concentrar todas as forças em tirar as pessoas.`,
        a: `Usem a pólvora. Se explodirmos primeiro a área em torno da Torre, protegemos também o paiol.`,
        d: `Calculando o custo das explosões e das indenizações, derrubar casas à mão dá uma perda menor.`
      },
      flawWhy: `Laplace comparou apenas o custo visível das indenizações. Não contou as casas que arderiam porque a demolição chegou tarde demais.`,
      opt: [
        { l: `Explodir casas com pólvora da Marinha e abrir aceiros`, d: `Chame operários e pólvora dos estaleiros da Marinha e exploda casas em volta da Torre de Londres e no caminho do fogo. O rei e o duque de York ficam no local.`,
          ok: `O fogo não conseguiu cruzar as largas brechas abertas pelas explosões. A Torre de Londres foi salva.`,
          ng: `As primeiras explosões deixaram brechas estreitas demais, e o fogo as cruzou. Mesmo assim, a área em torno da Torre resistiu.` },
        { l: `Continuar derrubando casas à mão`, d: `Mantenha o método usado até agora, para não destruir casas que não estão queimando.`,
          ok: `A demolição continuou, mas mal conseguia acompanhar o fogo.`,
          ng: `O fogo alcançou o local antes do fim da demolição, e as brechas foram rompidas uma após a outra.`,
          tl: `Nenhuma pólvora é usada, e a demolição à mão continua. O fogo segue avançando para oeste.` },
        { l: `Abandonar a cidade e tirar o povo das muralhas`, d: `Desista de deter o fogo e use soldados e funcionários para guiar a retirada.`,
          ok: `Muitos escaparam em segurança. Mas, sem ninguém para detê-lo, o fogo avançou fundo pela cidade.`,
          ng: `As filas de refugiados caíram em confusão, e enquanto isso o fogo chegou aos subúrbios a oeste.`,
          tl: `O combate ao fogo é abandonado em favor da retirada. O incêndio se espalha além da City.` }
      ],
      hist: `Por essa época, começou-se a usar pólvora para as demolições. Em volta da Torre de Londres, operários dos estaleiros da Marinha explodiram casas e salvaram o paiol. Diz-se que Carlos II e o duque de York foram ao local, passaram baldes com as próprias mãos e encorajaram os trabalhadores. Naquela noite, a Catedral de São Paulo ardeu. Depois o vento leste amainou, e os aceiros começaram a conter o fogo.`,
      lesson: `Se você compara só as perdas que vê, deixa de ver as perdas de não agir. Pese na mesma balança a dor de demolir e a dor de deixar queimar.`,
      histTl: `Explodiu casas com pólvora da Marinha para abrir aceiros`
    },
    {
      clock: `Quarta-feira, 5 de setembro`,
      title: `O povo nos campos`,
      sit: `O fogo começa a perder força. Mas dezenas de milhares de pessoas que perderam suas casas se amontoam em Moorfields, logo ao norte das muralhas, e nos campos mais ao norte, em Islington e Highgate. Não há tendas nem comida suficientes. Os fornos de pão e os mercados também queimaram. As noites de outono são frias.`,
      rep: [
        { f: `Juiz de paz`, t: `Se mandarmos trazer comida das aldeias e vilas vizinhas, podemos abrir mercados fora das muralhas.` },
        { f: `Pároco`, t: `As igrejas que sobreviveram se ofereceram para guardar os pertences das pessoas.` },
        { f: `Oficial da Guarda`, t: `As multidões nos campos estão à beira de um motim. O único jeito de contê-las é cercá-las com soldados.`, why: `A maioria das pessoas nos campos mal conseguia vigiar os pertences e se amontoar. Havia medo e raiva, mas quase tudo vinha de não ter o que comer nem onde dormir.` }
      ],
      inv: `Você mandou alguém aos campos ver a situação. As pessoas estão sentadas no chão, exaustas. Estão inquietas porque não têm comida nem onde dormir.`,
      adv: {
        c: `O que falta ao povo é comida. Vamos mandar trazer pão dos condados vizinhos e abrir mercados.`,
        a: `Uma multidão confusa pode ser a faísca do próximo desastre. Ponha primeiro soldados de vigia e mantenha a ordem.`,
        d: `Os armazéns reais têm o bastante para alguns dias. Distribuir diretamente é o modo mais rápido de levar comida a eles.`
      },
      opt: [
        { l: `Abrir mercados próximos e mandar trazer pão`, d: `Faça os condados vizinhos enviarem pão e abra mercados provisórios fora das muralhas. Ordene que outras cidades acolham os desabrigados e os deixem exercer seus ofícios.`,
          ok: `O pão chegou do campo, e formaram-se filas nos mercados. Um pouco de calma voltou ao rosto das pessoas.`,
          ng: `A comida chegou, mas o sistema de distribuição não deu conta, e houve briga por ela nos campos.` },
        { l: `Abrir os armazéns reais e distribuir comida`, d: `Faça funcionários distribuírem comida dos armazéns do palácio ao povo nos campos.`,
          ok: `O povo agradeceu a comida do rei. Mas ela é limitada e não vai durar muito.`,
          ng: `Multidões avançaram sobre os pontos de distribuição, e houve feridos. A raiva pela escassez permaneceu.`,
          tl: `A Coroa distribui comida diretamente, mas não há o bastante, e segue-se o caos.` },
        { l: `Cercar as multidões nos campos com soldados`, d: `Para evitar um motim, cerque os campos com soldados e restrinja a entrada e a saída das pessoas.`,
          ok: `Não houve motim. Mas, nos campos aonde a comida não chegava, as pessoas foram enfraquecendo.`,
          ng: `A raiva das pessoas cercadas por soldados transbordou, e brigas estouraram aqui e ali.`,
          tl: `Os desabrigados são cercados por soldados. A raiva e as doenças se espalham.` }
      ],
      hist: `O rei ordenou que os condados vizinhos enviassem pão e abrissem mercados fora das muralhas. Permitiu também que as pessoas guardassem seus pertences em igrejas e outros edifícios. Pediu a outras cidades que acolhessem os desabrigados e os deixassem exercer seus ofícios. Mesmo assim, muitos viveram por longo tempo nos campos ou em cabanas improvisadas.`,
      lesson: `Quando muita gente está em necessidade, entregue o que falta antes de tentar controlá-la. A maior parte da raiva nasce da escassez.`,
      histTl: `Mandou trazer pão do campo e abriu mercados provisórios`
    },
    {
      clock: `Quarta, 5, a quinta-feira, 6 de setembro`,
      title: `Boatos`,
      sit: `O fogo está quase apagado. Mas boatos correm pela cidade: “Os franceses e os holandeses atearam o fogo.” “É uma conspiração católica.” Estrangeiros estão sendo atacados por turbas nas ruas, e dizem que alguns quase foram mortos. Você está prestes a ir a Moorfields, onde se reuniram os desabrigados.`,
      rep: [
        { f: `Juiz de paz de Westminster`, t: `Estrangeiros estão sendo atacados por turbas. Autoridades puseram alguns sob custódia para protegê-los.` },
        { f: `Capitão da milícia`, t: `Há com certeza um bando de estrangeiros que ateou o fogo. Se prendermos todos os estrangeiros de uma vez, evitamos o próximo incêndio.`, why: `Não se encontrou nenhuma prova de incêndio criminoso. Um inquérito posterior do Parlamento também não achou prova de conspiração. Acredita-se que o fogo começou por acidente na padaria.` },
        { f: `Embaixada estrangeira`, t: `Nossos mercadores estão trancados em casa, tremendo de medo. Pedimos a proteção do rei.` }
      ],
      inv: `Você mandou examinar os interrogatórios das pessoas presas sob suspeita de incêndio. Em nenhum caso havia prova. Todas elas quase foram entregues às turbas.`,
      adv: {
        c: `O próprio rei deve se apresentar ao povo e dizer que não houve conspiração. Vamos proteger os estrangeiros atacados.`,
        a: `Vamos prender todos os estrangeiros de uma vez. Se houver um culpado, isso impedirá o próximo incêndio.`,
        d: `Boatos deixados em paz tendem a se dissipar em poucos dias. Se o rei agir, só dará mais peso a eles.`
      },
      flawWhy: `Ares tratou o “com certeza” do capitão da milícia como se fosse prova. Prender inocentes só daria aos boatos um selo oficial.`,
      opt: [
        { l: `Dizer aos desabrigados que não houve conspiração`, d: `Em Moorfields, diga à multidão que o fogo foi obra da mão de Deus, não uma conspiração. Prometa que o rei os protegerá e ponha sob proteção os estrangeiros atacados.`,
          ok: `As palavras do rei abrandaram o ânimo da multidão. Os ataques a estrangeiros foram cessando aos poucos.`,
          ng: `As palavras do rei foram ouvidas, mas os boatos não sumiram. Falou-se em conspiração durante anos.` },
        { l: `Prender todos os estrangeiros de uma vez`, d: `Para desentocar os incendiários, detenha e interrogue os estrangeiros da cidade.`,
          ok: `As multidões se acalmaram por um tempo. Mas inocentes foram jogados na prisão, e as relações com outros países esfriaram.`,
          ng: `As prisões deram aos boatos um selo oficial, e os ataques nas ruas chegaram a aumentar.`,
          tl: `Todos os estrangeiros são detidos de uma vez. Inocentes são presos.` },
        { l: `Ignorar os boatos e esperar que se apaguem`, d: `O rei se cala e se concentra no combate ao fogo e no abastecimento.`,
          ok: `Os boatos foram se apagando. Mas as feridas dos estrangeiros atacados permaneceram.`,
          ng: `O silêncio foi entendido como “esconder alguma coisa”, e os boatos cresceram ainda mais.`,
          tl: `O rei se cala. Os ataques a estrangeiros continuam.` }
      ],
      hist: `Em 5 de setembro, diz-se que Carlos II falou aos desabrigados em Moorfields e lhes disse que o fogo era obra da mão de Deus, não uma conspiração. Alguns dos estrangeiros atacados foram postos sob custódia pelas autoridades para sua própria proteção. Mesmo assim, a teoria da conspiração sobreviveu. Robert Hubert, um relojoeiro francês, confessou ter ateado o fogo e foi enforcado. Mais tarde descobriu-se que ele nem sequer havia chegado a Londres quando o incêndio começou.`,
      lesson: `Depois de uma crise, o povo clama por um culpado. Não dê um nome a uma raiva sem provas. Isso também é tarefa de um líder.`,
      histTl: `Falou aos desabrigados em Moorfields e negou a teoria da conspiração`
    }
  ]
};

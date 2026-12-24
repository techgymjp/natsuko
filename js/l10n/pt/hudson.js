window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: `Milagre no Hudson`,
  sub: `208 segundos até o pouso`,
  year: `Janeiro de 2009`,
  place: `Cabine do voo 1549 da US Airways`,
  role: `Comandante`,
  roleNote: `No lugar do comandante Chesley “Sully” Sullenberger`,
  meters: [`Margem de altitude e velocidade`, `Controle da aeronave`, `Sobrevivência de passageiros e tripulação`],
  intro: [
    `15 de janeiro de 2009, 15h25. Aeroporto LaGuardia, Nova York.`,
    `O voo 1549 da US Airways, um Airbus A320, decolou rumo a Charlotte, na Carolina do Norte.`,
    `O comandante é Chesley Sullenberger. O primeiro oficial é Jeffrey Skiles. Há 155 pessoas a bordo.`,
    `Você está na poltrona do comandante. Neste cenário, você tem apenas 30 segundos para cada decisão.`
  ],
  endings: [
    { title: `Milagre no Hudson`, text: `Todas as 155 pessoas foram retiradas do rio gelado. 208 segundos de decisões mantiveram cada uma delas viva.` },
    { title: `Sobrevivência, mas…`, text: `Muitas pessoas foram salvas. Mas não todas.` },
    { title: `O fim dos 208 segundos`, text: `A aeronave não chegou a um lugar onde pudesse pousar em segurança.` }
  ],
  epilogue: `Na história real, todos os 155 passageiros e tripulantes do voo 1549 sobreviveram. Passaram-se cerca de 208 segundos entre a falha dos motores e o pouso na água. O Conselho Nacional de Segurança nos Transportes dos EUA (NTSB) atribuiu o salvamento de todos às decisões e ao trabalho em equipe do comandante e do primeiro oficial, à atuação dos comissários e à rapidez do resgate.`,
  turns: [
    {
      clock: `15h27min11s`, title: `Colisão com pássaros`,
      sit: `Cerca de dois minutos após a decolagem, a cerca de 850 m (2.800 pés), o avião atravessa um bando de gansos-do-canadá. Depois de um baque surdo, os dois motores perdem empuxo. Um cheiro de queimado toma a cabine de passageiros. O primeiro oficial Skiles está pilotando o avião.`,
      rep: [
        { f: `Instrumentos dos motores`, t: `Os dois motores perdendo rotação rapidamente. O empuxo é quase zero.` },
        { f: `Lista de verificação`, t: `A lista para falha dos dois motores tem três páginas. Ela supõe que a falha ocorra em grande altitude.` },
        { f: `Alguns indicadores`, t: `Os motores ainda estão girando. Uma religação pode trazer o empuxo de volta.`, why: `Os motores haviam engolido muitos pássaros e estavam danificados por dentro. Só giravam com o fluxo de ar. As tentativas de religação falharam.` }
      ],
      inv: `Você verificou o som e a vibração dos motores. Eles estão apenas girando com o fluxo de ar. Não produzem empuxo algum.`,
      adv: {
        c: `Siga as funções do procedimento. Deixe-o continuar pilotando. O senhor cuida da lista, comandante.`,
        a: `O senhor tem a melhor visão do terreno lá fora, comandante. Assuma os comandos agora.`,
        d: `Recuperar o empuxo resolve todos os problemas. Religar é a prioridade máxima.`
      },
      flawWhy: `Laplace partiu de uma lógica sólida: “Se o empuxo voltar, o problema está resolvido.” Mas ele nunca verificou se a religação era de fato possível.`,
      opt: [
        { l: `Assumir os comandos e ligar o APU já`, d: `“O avião é meu.” Ligue a unidade auxiliar de potência (APU) sem esperar a lista, para garantir energia elétrica e comandos de voo. Deixe a lista com o primeiro oficial.`,
          ok: `O APU entrou em funcionamento, garantindo energia de reserva e comandos de voo. A aeronave está firme em suas mãos.`,
          ng: `A transferência custou alguns segundos. Mas o controle da aeronave está mantido.` },
        { l: `Deixá-lo pilotar e ler você a lista`, d: `Mantenha a divisão de funções para a qual vocês treinaram.`,
          ok: `O procedimento seguiu o manual. Mas a longa lista está consumindo tempo.`,
          ng: `No meio da lista, a altitude continua escapando.`,
          tl: `As funções continuam iguais e a lista vem primeiro. A margem de altitude se perde` },
        { l: `Apostar tudo em religar os motores`, d: `Se o empuxo voltar, dá para retornar ao aeroporto.`,
          ok: `A religação falhou. Mas você passou depressa para a próxima decisão.`,
          ng: `Após repetidas tentativas de religação, o avião desceu abaixo de 300 m (1.000 pés).`,
          tl: `Fixada em religar os motores, a tripulação perde altitude` }
      ],
      hist: `O comandante Sullenberger disse “O avião é meu” e assumiu os comandos imediatamente. Ele ligou a unidade auxiliar de potência (APU) sem esperar a lista de verificação. Mais tarde, isso foi considerado essencial para manter o controle da aeronave.`,
      lesson: `Os procedimentos são escritos para as situações que preveem. Quando as coisas vão além disso, é preciso voltar ao propósito do procedimento e estar disposto a mudar a ordem.`,
      histTl: `O comandante assume os comandos e liga o APU imediatamente`
    },
    {
      clock: `15h28min05s`, title: `Onde pousar?`,
      sit: `O controlador pergunta: “Vocês conseguem voltar para LaGuardia, pista 13?” Você está a cerca de 500 m (1.600 pés) e continua descendo. Lá embaixo estão os arranha-céus de Manhattan e o rio Hudson. O Aeroporto de Teterboro fica do lado de Nova Jersey.`,
      rep: [
        { f: `Controlador`, t: `A pista 13 de LaGuardia está disponível. A pista 1 de Teterboro também.` },
        { f: `Os olhos do comandante`, t: `LaGuardia está subindo no para-brisa. É sinal de que você não tem altitude suficiente.` },
        { f: `Gerenciamento de voo`, t: `Na altitude e velocidade atuais, os números dizem que dá para voltar a LaGuardia.`, why: `Em simulações após o acidente, os pilotos só conseguiram chegar a um aeroporto quando fizeram a volta no instante em que os motores falharam. Quando se somou o tempo para entender a situação (cerca de 35 segundos), todas as tentativas fracassaram.` }
      ],
      inv: `Você conferiu como o aeroporto aparece pela janela. A pista continua subindo no para-brisa. Você não vai chegar lá.`,
      adv: {
        c: `Não podemos arriscar cair na cidade. No rio, pelo menos não levaremos conosco gente que está em terra.`,
        a: `Uma pista nos dá a melhor chance de sobrevivência. Vamos voltar.`,
        d: `Segundo o sistema de gerenciamento de voo, o retorno a LaGuardia é possível.`
      },
      flawWhy: `O cálculo de Laplace supunha que decidir não leva tempo algum. Deixou de fora as dezenas de segundos de que um ser humano precisa para entender a situação.`,
      opt: [
        { l: `Voltar a LaGuardia`, d: `Numa pista, é onde se para com mais segurança.`,
          ok: `Você alcançou a cabeceira da pista sem nenhuma sobra. Foi um milagre.`,
          ng: `Altitude insuficiente. Antes da pista há casas e uma rodovia.`,
          tl: `Tenta-se voltar a LaGuardia. O avião fica sem altitude antes de chegar, sobre a cidade` },
        { l: `Rumar para Teterboro`, d: `Vire em direção ao aeroporto do lado de Nova Jersey.`,
          ok: `Por uma espécie de milagre, você alcançou a pista.`,
          ng: `Há bairros por todo o caminho até Teterboro. Altitude insuficiente.`,
          tl: `O avião segue para Teterboro e fica sem altitude sobre casas` },
        { l: `Pousar no Hudson`, d: `“Vamos acabar no Hudson.” Em vez de apostar numa pista inalcançável, escolha um lugar onde o pouso é possível.`,
          ok: `Você virou o nariz para o sul. O cinzento rio Hudson se estende à frente.`,
          ng: `Você decidiu pela água, mas é difícil avaliar a altura sobre o rio.` }
      ],
      hist: `O comandante disse ao controlador “Não conseguimos” e anunciou: “Vamos acabar no Hudson.” Em simulações feitas para a investigação do NTSB, os pilotos só chegaram a um aeroporto quando fizeram a volta no instante em que os motores falharam. Somados cerca de 35 segundos para a tomada de decisão, todas as tentativas fracassaram.`,
      lesson: `Algo possível no papel ainda exige, na realidade, o tempo de reação humano. Separe “sucesso em condições ideais” de “sucesso nas condições em que estou agora”.`,
      histTl: `“Vamos acabar no Hudson”`
    },
    {
      clock: `15h29`, title: `Uma palavra à cabine`,
      sit: `Cerca de 90 segundos para tocar a água. Os passageiros não sabem o que está acontecendo. Os comissários aguardam instruções do comandante. Há pouquíssimo tempo para dizer qualquer coisa.`,
      rep: [
        { f: `Primeiro oficial`, t: `Não há tempo de chegar à lista de pouso na água.` },
        { f: `Comissários`, t: `Podemos dar os comandos de posição de impacto do jeito curto que treinamos.` },
        { f: `Uma voz na cabeça`, t: `Se você explicar tudo em detalhes, os passageiros vão se acalmar.`, why: `Sob estresse extremo, explicações longas não são assimiladas. Comandos curtos e concretos movem passageiros e tripulantes com muito mais segurança.` }
      ],
      inv: `Você se lembrou do treinamento dos comissários. Um único comando basta para que comecem a colocar os passageiros na posição de impacto.`,
      adv: {
        c: `Os passageiros têm o direito de saber. Explique a situação com cuidado e tranquilize-os.`,
        a: `Cada segundo deve ir para a pilotagem. Deixe o aviso de lado.`,
        d: `Um comando treinado obtém o máximo de ação com o mínimo de palavras.`
      },
      flawWhy: `A preocupação de Minerva é justa. Mas, numa situação extrema, uma explicação longa não é assimilada e tira tempo da pilotagem.`,
      opt: [
        { l: `Dizer só “Preparar para o impacto”`, d: `“Aqui é o comandante. Preparem-se para o impacto.” Não diga mais nada.`,
          ok: `Os comissários repetem o comando em coro: “Cabeça baixa! Fiquem abaixados!”`,
          ng: `Alguns passageiros entraram em pânico, mas assumiram a posição quando a tripulação gritou os comandos.` },
        { l: `Explicar a situação em detalhes`, d: `Avise que os motores falharam e que você vai pousar no rio.`,
          ok: `Os passageiros entenderam. Mas, enquanto você falava, sua atenção na pilotagem diminuiu.`,
          ng: `A explicação se alongou, e sua comunicação com o primeiro oficial se interrompeu.`,
          tl: `Um aviso à cabine explica a situação, e o foco na pilotagem se perde` },
        { l: `Não dizer nada e só pilotar`, d: `Use cada segundo para pilotar.`,
          ok: `Os comissários perceberam que algo estava errado e colocaram os passageiros em posição por conta própria.`,
          ng: `A maioria dos passageiros vai receber o impacto sem estar preparada.`,
          tl: `Nenhum aviso. A maioria dos passageiros não está preparada para o impacto` }
      ],
      hist: `O comandante disse apenas: “Aqui é o comandante. Preparem-se para o impacto.” Os comissários começaram imediatamente a repetir: “Cabeça baixa, fiquem abaixados.”`,
      lesson: `Numa situação extrema, mantenha as mensagens curtas, concretas e diretamente ligadas à ação.`,
      histTl: `“Aqui é o comandante. Preparem-se para o impacto.”`
    },
    {
      clock: `15h30`, title: `Atitude de amerissagem`,
      sit: `O rio se aproxima depressa. Você precisa definir a velocidade e a atitude. Rápido demais, a aeronave se despedaça. Lento demais, ela estola e cai. Se as asas estiverem inclinadas, uma delas tocará a água primeiro e a aeronave vai capotar.`,
      rep: [
        { f: `Primeiro oficial`, t: `Os flapes estão baixados. Estou cantando a velocidade.` },
        { f: `Registros de treinamento`, t: `Quase não há casos de um avião de linha que tenha pousado na água com sucesso.` },
        { f: `Seu instinto`, t: `Baixe o nariz para ganhar velocidade, e o avião ficará mais estável.`, why: `Tocar a água com o nariz baixo pode fazê-lo mergulhar e despedaçar a aeronave. O ideal eram asas niveladas, nariz levemente erguido e a menor velocidade que evita o estol.` }
      ],
      inv: `Você conferiu a velocidade e a atitude que o primeiro oficial está cantando. Ainda há alguma margem acima do estol.`,
      adv: {
        c: `Asas niveladas. Nariz um pouco para cima, e o mais devagar que puder.`,
        a: `Acima de tudo, temos que evitar o estol. Mantenha a velocidade.`,
        d: `Uma atitude nivelada combinada à velocidade mínima reduz ao máximo o dano à aeronave no toque.`
      },
      flawWhy: ``,
      opt: [
        { l: `Asas niveladas, nariz erguido, velocidade mínima`, d: `Toque a água nivelado e o mais devagar possível sem estolar.`,
          ok: `Às 15h31, a aeronave deslizou sobre a água. Ficou inteira e está flutuando.`,
          ng: `O impacto danificou a traseira da aeronave, e a água começou a entrar. Ainda assim, ela flutua.` },
        { l: `Baixar o nariz e manter a velocidade`, d: `Faça de evitar o estol a prioridade máxima.`,
          ok: `A aeronave bateu na água com um solavanco violento. Está muito danificada, mas flutua.`,
          ng: `O nariz mergulhou na água, e a frente da aeronave ficou bastante destruída.`,
          tl: `O avião bate na água rápido demais e sofre sérios danos` },
        { l: `Tocar primeiro uma asa para frear`, d: `Use o arrasto da asa para perder velocidade.`,
          ok: `A aeronave girou com força, mas por uma espécie de milagre continuou flutuando.`,
          ng: `No instante em que uma asa tocou a água, a aeronave capotou e se despedaçou.`,
          tl: `Uma asa toca a água primeiro, e a aeronave capota` }
      ],
      hist: `O comandante manteve as asas niveladas, ergueu levemente o nariz e tocou a água na menor velocidade que evitava o estol. Eram 15h31, cerca de 208 segundos depois da falha dos motores.`,
      lesson: `Quando dois perigos (estol e impacto) puxam em direções opostas, não minimize apenas um. Procure o único ponto em que ambos ficam dentro dos limites.`,
      histTl: `Pouso no rio Hudson`
    },
    {
      clock: `15h31`, title: `Entrando água`,
      sit: `A aeronave está flutuando. Mas a água começou a entrar pela traseira. No inverno, o Hudson está a cerca de 2°C (36°F), e o ar está abaixo de zero. Você vê uma balsa de passageiros vindo na sua direção.`,
      rep: [
        { f: `Comissários`, t: `A evacuação começou pelas portas dianteiras e pelas saídas sobre as asas.` },
        { f: `Fundo da cabine`, t: `Está entrando água em volta das portas traseiras.` },
        { f: `Um passageiro`, t: `Se abrirmos as portas traseiras, todos conseguem sair mais rápido.`, why: `As portas traseiras estavam perto da linha-d’água. Abri-las deixaria entrar uma enxurrada. De fato, uma porta traseira foi parcialmente aberta, e a água entrou mais depressa.` }
      ],
      inv: `Você verificou o fundo da cabine. A borda inferior das portas traseiras está perto da linha-d’água. Se forem abertas, o alagamento vai acelerar depressa.`,
      adv: {
        c: `Garantir que todos saiam é responsabilidade do comandante.`,
        a: `Mais saídas significa uma evacuação mais rápida. Abra todas.`,
        d: `Coordenar os barcos de resgate é o que mais aumenta a sobrevivência geral. O lugar do comandante é do lado de fora.`
      },
      flawWhy: `Ares calculou o tempo de evacuação só pelo número de saídas. Ele não viu que as portas traseiras estavam perto da linha-d’água e que abri-las aceleraria o alagamento.`,
      opt: [
        { l: `Sair pela frente e asas; checar no fim`, d: `Mantenha as portas traseiras fechadas. Veja com os próprios olhos que todos saíram e só então deixe a aeronave, por último.`,
          ok: `O comandante percorreu duas vezes a cabine alagada para garantir que ninguém havia ficado, e só então saiu, por último. Todos os 155 passageiros e tripulantes foram resgatados.`,
          ng: `Algumas pessoas sofreram hipotermia. Mas todas foram resgatadas.` },
        { l: `Sair primeiro e dirigir os barcos`, d: `Assuma de fora o comando de toda a cena.`,
          ok: `O resgate correu bem. Mas ninguém fez uma última verificação de que todos haviam saído.`,
          ng: `Um passageiro que não conseguia se mover ficou para trás no fundo da cabine.`,
          tl: `O comandante sai primeiro, e ninguém faz uma última verificação da cabine` },
        { l: `Abrir também as portas traseiras`, d: `Mais saídas, para que todos saiam nem que seja um segundo antes.`,
          ok: `A evacuação foi mais rápida, mas o alagamento também.`,
          ng: `A água jorrou pelas portas traseiras, e o fundo da cabine encheu até a altura do peito.`,
          tl: `As portas traseiras são abertas, e a cabine alaga depressa` }
      ],
      hist: `O comandante fez as pessoas evacuarem pelas portas dianteiras e sobre as asas. Percorreu duas vezes a cabine alagada para garantir que ninguém havia ficado e só então deixou a aeronave, por último. Um passageiro abriu parcialmente uma porta traseira, o que acelerou o alagamento. Balsas de passageiros e outras embarcações correram ao local uma após a outra, e todas as 155 pessoas foram salvas.`,
      lesson: `Não baixe a guarda no último passo de uma crise. Sua responsabilidade dura até você confirmar que todos estão em segurança.`,
      histTl: `Todos os 155 resgatados. “Milagre no Hudson”`
    }
  ]
};

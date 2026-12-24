window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: `O desabamento da mina no Chile`,
  sub: `33 homens a 700 m de profundidade`,
  year: `Agosto de 2010`,
  place: `Mina San José, deserto do Atacama, Chile`,
  role: `Chefe da operação de resgate`,
  roleNote: `No lugar do ministro de Mineração Golborne e do comandante em campo Sougarret`,
  meters: [`Saúde dos mineiros`, `Velocidade do resgate`, `Confiança das famílias e do público`],
  intro: [
    `5 de agosto de 2010. O deserto do Atacama, no norte do Chile.`,
    `A mina San José extrai ouro e cobre. Há anos havia alertas sobre a sua segurança.`,
    `Naquela tarde, um enorme desabamento nas profundezas dos túneis fechou o caminho para a superfície.`,
    `Você está no comando da operação de resgate. Acaba de chegar ao local.`
  ],
  endings: [
    { title: `Os 33 voltam para casa`, text: `Quando o último homem pisou na superfície, gritos de comemoração ecoaram na entrada da mina. O mundo inteiro estava assistindo.` },
    { title: `Um longo caminho`, text: `Os mineiros foram resgatados. Mas demorou demais, e isso deixou marcas profundas em suas mentes e corpos.` },
    { title: `A ajuda que nunca chegou`, text: `No fim, o resgate não alcançou todos os homens presos no subsolo.` }
  ],
  epilogue: `Na história real, todos os 33 mineiros foram resgatados em 13 de outubro de 2010, no 69º dia desde que ficaram presos. O resgate foi transmitido ao vivo para o mundo inteiro, e há quem diga que mais de um bilhão de pessoas assistiram.`,
  turns: [
    {
      clock: `6 de agosto de 2010`, title: `O desabamento`,
      sit: `33 mineiros estão presos a cerca de 700 m de profundidade. Ninguém sabe se estão vivos. A empresa que opera a mina é pequena. Tem pouca tecnologia de resgate e pouco dinheiro. As famílias começaram a se reunir na entrada da mina.`,
      rep: [
        { f: `Mineradora`, t: `Queremos conduzir o resgate nós mesmos. Não há necessidade de o governo intervir.` },
        { f: `Especialista em mineração`, t: `Há um refúgio nas profundezas dos túneis com uma pequena reserva de comida de emergência. Se todos conseguiram chegar lá, podem estar vivos.` },
        { f: `Engenheiro local`, t: `Dada a dimensão do desabamento, a chance de sobrevivência é extremamente baixa.`, why: `Todos os 33 homens haviam chegado ao refúgio e aos túneis ao redor, e estavam vivos. Um pessimismo sem base sólida tira a velocidade e o ímpeto de um resgate.` }
      ],
      inv: `Você mandou trazer as plantas da mina. O refúgio fica abaixo do ponto do desabamento. Se os túneis até lá ainda estiverem intactos, há uma chance real de os homens estarem vivos.`,
      adv: {
        c: `Há vidas em jogo. Quem tem a responsabilidade e os recursos deve tomar a frente.`,
        a: `O Estado deve entrar com tudo. Vamos reunir toda a tecnologia que conseguirmos, no país e no exterior.`,
        d: `As estatísticas de desabamentos passados desta dimensão mostram uma taxa de sobrevivência muito baixa. Devemos ter cuidado ao alocar recursos.`
      },
      flawWhy: `Laplace aplicou a média de acidentes anteriores. Ele deixou de fora a condição exclusiva deste caso: o refúgio.`,
      opt: [
        { l: `Governo lidera o resgate`, d: `O ministro de Mineração vai ao local e entrega a operação a engenheiros da estatal do cobre, a Codelco. O Estado paga os custos.`,
          ok: `O engenheiro da Codelco André Sougarret assumiu o comando no local. O acampamento das famílias passou a ser chamado de “Camp Esperanza” (Acampamento Esperança).`,
          ng: `O governo tomou a frente, mas a cadeia de comando ficou confusa nos primeiros dias.` },
        { l: `Deixar com a empresa e apoiar`, d: `A empresa é responsável pelo acidente. O governo dá apoio nos bastidores.`,
          ok: `A empresa se esforçou, mas a falta de tecnologia e de dinheiro era evidente.`,
          ng: `A empresa demorou a agir, e a raiva das famílias transbordou.`,
          tl: `O resgate fica a cargo da mineradora, e a primeira resposta é lenta` },
        { l: `Avançar com cautela, esperando corpos`, d: `Perfure devagar para evitar um segundo desastre.`,
          ok: `O trabalho avançou com segurança, mas devagar demais. As famílias protestaram: “Vocês estão abandonando-os?”`,
          ng: `No subsolo, os mineiros perdiam a esperança enquanto a ajuda não chegava.`,
          tl: `O trabalho avança lentamente, supondo que se buscam corpos. O resgate começa muito tarde` }
      ],
      hist: `O presidente Piñera decidiu que o governo lideraria o resgate, e o ministro de Mineração Golborne foi ao local. O engenheiro da Codelco André Sougarret assumiu o comando em campo.`,
      lesson: `Estatísticas do passado são apenas um ponto de partida. Uma condição exclusiva do caso (o refúgio) pode derrubá-las.`,
      histTl: `O governo lidera o resgate. Um engenheiro da Codelco comanda o local`
    },
    {
      clock: `8 de agosto de 2010`, title: `Um segundo desabamento`,
      sit: `Uma equipe de resgate tentou descer por um duto de ventilação, mas um segundo desabamento o bloqueou. A rota pelos túneis acabou. A única opção é perfurar furos estreitos a partir da superfície para encontrar os 33 homens. Mas acertar com uma perfuração um refúgio a 700 m de profundidade é extremamente difícil.`,
      rep: [
        { f: `Perfurador A`, t: `Quanto mais fundo vai um furo de sondagem, mais ele se desvia do alvo. Um erro de poucos metros e não se chega ao refúgio.` },
        { f: `Planta topográfica da mina`, t: `As plantas que mostram o refúgio são antigas. Podem não ser precisas.` },
        { f: `Perfurador B`, t: `Coloquem toda a nossa tecnologia em um só furo e vamos acertar com certeza.`, why: `Na busca real, muitos furos erraram. As plantas também tinham erros. Se tivessem apostado em um único furo, cada erro teria custado dias.` }
      ],
      inv: `Você verificou registros de perfurações anteriores. Um desvio de alguns metros a 700 m é comum. O plano deve partir do princípio de que alguns furos vão errar.`,
      adv: {
        c: `Devemos supor que alguns vão errar e perfurar muitos furos ao mesmo tempo.`,
        a: `Esqueça os furos. Abra o túnel. Desobstruído, podemos salvar todos de uma vez.`,
        d: `O perfurador B está muito confiante. Se concentrarmos os recursos em um só furo, chegaremos a eles no menor tempo.`
      },
      flawWhy: `Laplace tratou a “confiança” do perfurador como se fosse uma probabilidade. Ele não contou o tempo perdido se o furo errasse.`,
      opt: [
        { l: `Perfurar vários furos de busca de uma vez`, d: `Suponha que alguns vão errar e perfure muitos furos em paralelo.`,
          ok: `Muitos furos erraram. Mas em 22 de agosto um deles finalmente alcançou um túnel perto do refúgio.`,
          ng: `Furo após furo errava, e o desespero começou a se espalhar entre as famílias. Ainda assim, a perfuração continuou.` },
        { l: `Concentrar em um furo preciso`, d: `Dê ao melhor perfurador o melhor equipamento e mande-o perfurar um único furo.`,
          ok: `Por uma espécie de milagre, o único furo acertou. A ideia de um erro ainda faz você suar frio.`,
          ng: `O furo passou a poucos metros do refúgio. Perfurar de novo custou uma semana.`,
          tl: `A busca se reduz a um furo, que erra. Uma semana é perdida` },
        { l: `Retomar a desobstrução do túnel`, d: `Se o túnel abrir, todos podem ser salvos de uma vez.`,
          ok: `A desobstrução avançou a passos lentos. Mas a rocha continua caindo, e o perigo é alto.`,
          ng: `Outro desabamento atingiu a desobstrução, e o trabalho foi suspenso.`,
          tl: `A desobstrução do túnel é retomada, mas os desabamentos continuam` }
      ],
      hist: `A equipe de resgate perfurou vários furos de busca ao mesmo tempo. A maioria errou, mas em 22 de agosto uma broca rompeu até um túnel. Quando foi puxada para cima, havia um bilhete em tinta vermelha amarrado a ela: “Estamos bien en el refugio los 33” (“Estamos bem no refúgio, os 33”).`,
      lesson: `Quando a incerteza é alta, fazer mais tentativas pode ser mais seguro do que tornar uma única tentativa mais precisa.`,
      histTl: `Um furo de busca chega lá. “Estamos bem no refúgio, os 33”`
    },
    {
      clock: `22 de agosto de 2010`, title: `Primeira refeição em 17 dias`,
      sit: `Está confirmado que os 33 homens estão vivos. O refúgio tinha comida de emergência para apenas alguns dias. Eles a fizeram durar 17 dias, dividindo algumas colheradas de atum em lata por vez. A única ligação com a superfície é um furo de pouco mais de 10 cm de largura. Suprimentos podem descer por ele em cápsulas longas e finas chamadas “palomas” (pombas).`,
      rep: [
        { f: `Equipe médica`, t: `Dar muita comida de repente após um longo jejum pode causar a “síndrome de realimentação”, que pode ser fatal.` },
        { f: `Famílias`, t: `Por favor, deixem que comam até se fartar, o mais rápido possível.` },
        { f: `Grupo que oferece ajuda`, t: `Mandem já bastante comida sólida e eles vão recuperar as forças rapidamente.`, why: `Uma nutrição pesada e repentina após a fome pode alterar os eletrólitos do sangue e causar insuficiência cardíaca e outros problemas. A equipe médica retomou a alimentação por etapas.` }
      ],
      inv: `Você também pediu conselho a especialistas da NASA (a NASA de fato ajudou com apoio médico e psicológico). Eles concordaram: a alimentação deve ser retomada por etapas.`,
      adv: {
        c: `Eles resistiram 17 dias. Como as famílias desejam, vamos mandar uma refeição de verdade já.`,
        a: `O resgate está longe. Poupe suprimentos e faça-os se virar com o mínimo.`,
        d: `A literatura médica mostra que uma retomada por etapas traz o menor risco de complicações.`
      },
      flawWhy: `Minerva colocou em primeiro lugar os sentimentos das famílias e as boas intenções. Ela não viu um perigo médico que só as boas intenções não enxergam.`,
      opt: [
        { l: `Recomeçar aos poucos com glicose e água`, d: `Comece com líquidos, solução de glicose e gel nutritivo. Passe para comida sólida ao longo de vários dias.`,
          ok: `Os mineiros começaram a recuperar peso lentamente. Ninguém teve complicações.`,
          ng: `A recuperação foi lenta, mas complicações graves foram evitadas.` },
        { l: `Mandar muita comida sólida já`, d: `Recompense-os por 17 dias de fome.`,
          ok: `A maioria se recuperou, mas alguns passaram mal, e a equipe médica correu para limitar a comida.`,
          ng: `Vários homens adoeceram gravemente. A causa foram as refeições repentinas.`,
          tl: `Uma enxurrada repentina de comida deixa vários homens gravemente doentes` },
        { l: `Manter ração mínima até o resgate`, d: `Os suprimentos são limitados. Poupe-os.`,
          ok: `Os mineiros aguentaram, mas demoram a recuperar as forças.`,
          ng: `Entre os mineiros enfraquecidos, espalharam-se doenças e irritação.`,
          tl: `Os suprimentos são mantidos no mínimo, e os mineiros não recuperam as forças` }
      ],
      hist: `A equipe médica primeiro deu solução de glicose e líquidos e depois passou para comida sólida ao longo de vários dias. Médicos e psicólogos da NASA contribuíram com orientações. As palomas levaram para o subsolo cartas, remédios e até pequenos aparelhos de vídeo.`,
      lesson: `Decisões tomadas por bondade são as que mais tendem a pular a verificação dos riscos apontados por especialistas.`,
      histTl: `A alimentação é retomada por etapas. A NASA ajuda na parte médica`
    },
    {
      clock: `Fim de agosto de 2010`, title: `Três planos de resgate`,
      sit: `Para tirar os homens, é preciso perfurar um buraco largo o bastante para uma pessoa. Há três opções. O Plano A usa uma perfuratriz de grande diâmetro para furar direto para baixo. É seguro, mas lento. O Plano B alarga um furo de busca existente com uma perfuratriz de martelo. Pode ser rápido. O Plano C usa uma enorme sonda de petróleo. Pode ser o mais rápido, mas leva tempo para montar. Todos custam somas enormes. As famílias querem saber: “Quando eles vão sair?”`,
      rep: [
        { f: `Equipe do Plano A`, t: `É confiável, mas só ficará pronto em novembro ou dezembro, na melhor das hipóteses.` },
        { f: `Equipe do Plano B`, t: `Se atingirmos os suportes de aço no subsolo, a perfuratriz pode quebrar.` },
        { f: `Diretor financeiro`, t: `Executar os três planos ao mesmo tempo triplica o custo. Um plano basta.`, why: `Na realidade, o Plano B chegou primeiro, mesmo depois de sua perfuratriz quebrar no caminho. Se tivessem escolhido apenas um plano, perdê-lo teria custado semanas ou meses.` }
      ],
      inv: `Você verificou a base da estimativa de cada equipe. Todo plano tem várias coisas que podem pará-lo no meio do caminho.`,
      adv: {
        c: `Ninguém sabe qual vai dar certo. Como preço de vidas, três vezes o custo não é demais.`,
        a: `Aposte tudo no plano mais rápido e tire-os de lá, nem que seja um dia antes.`,
        d: `Para a melhor relação custo-benefício, devemos nos concentrar no Plano A, que tem a maior chance de sucesso.`
      },
      flawWhy: `Laplace colocou o corte de custos em primeiro lugar. Ele não multiplicou a chance de cada plano emperrar pelo tempo que seria perdido se isso acontecesse.`,
      opt: [
        { l: `Focar no Plano A, o mais seguro`, d: `Mantenha os custos baixos e perfure pelo método confiável.`,
          ok: `O Plano A avançou com firmeza. Mas agora o resgate provavelmente vai ficar para dezembro.`,
          ng: `Até o Plano A encontrou rocha inesperadamente dura, causando mais atrasos.`,
          tl: `O resgate se reduz a um único plano e fica para o fim do ano` },
        { l: `Executar os três planos ao mesmo tempo`, d: `Triplica o custo, mas basta um dar certo. Diga às famílias com modéstia: “Pode levar até o Natal.”`,
          ok: `A perfuratriz do Plano B atingiu um suporte de aço e quebrou no meio do caminho. Foi consertada, seguiu em frente e rompeu até o fundo em 9 de outubro. Foi mais de dois meses antes da data modesta que você deu.`,
          ng: `Todos os planos tiveram problemas. Mas, como corriam em paralelo, o trabalho nunca parou.` },
        { l: `Apostar no Plano C, talvez o mais rápido`, d: `Aposte tudo em tirá-los de lá nem que seja um dia antes.`,
          ok: `O Plano C demorou muito para ser montado, mas, quando começou a perfurar, foi rápido.`,
          ng: `Montar a sonda gigante do Plano C levou muito mais tempo que o esperado.`,
          tl: `A aposta no Plano C sai pela culatra. Atrasos na montagem seguram o resgate` }
      ],
      hist: `O governo executou os três planos ao mesmo tempo. No início, disse às famílias que o resgate “poderia levar até o Natal”. A perfuratriz do Plano B quebrou no caminho, mas foi a primeira a romper até o fundo, em 9 de outubro.`,
      lesson: `Quando o fracasso não é uma opção, prefira reservas à eficiência. Dar uma previsão modesta também é uma escolha que protege a confiança.`,
      histTl: `Três planos em paralelo. O Plano B chega primeiro`
    },
    {
      clock: `12 de outubro de 2010`, title: `Quem sobe primeiro?`,
      sit: `A cápsula de resgate “Fénix” (Fênix) está pronta. Tem cerca de 53 cm de largura. Vai içar os homens um de cada vez, e cada viagem leva mais de dez minutos. Primeiro, um socorrista desce. A questão é a ordem em que os 33 vão subir. No subsolo, o chefe de turno Luis Urzúa manteve a comida racionada e o grupo em ordem durante 69 dias.`,
      rep: [
        { f: `Equipe médica`, t: `Se alguém passar mal dentro da cápsula, não há nada que possamos fazer. Os primeiros devem ser homens capazes de lidar com problemas.` },
        { f: `Equipe técnica`, t: `As primeiras viagens são as que mais podem revelar problemas na cápsula.` },
        { f: `Opinião pública`, t: `O mundo inteiro está vendo a transmissão. Muitos dizem que os mais fracos deveriam sair primeiro.`, why: `As primeiras viagens eram também testes da cápsula. Se algo desse errado, um homem debilitado não conseguiria lidar com isso. A equipe médica decidiu que os primeiros deveriam ser fortes e calmos.` }
      ],
      inv: `Você repassou o procedimento com a equipe técnica. Se algo falhar nas primeiras viagens, o que importa é se o homem lá dentro consegue relatar o que está acontecendo e lidar com isso sozinho.`,
      adv: {
        c: `Devemos salvar os mais fracos primeiro. É a ordem natural e humana.`,
        a: `As primeiras viagens servem de teste da cápsula. Mande primeiro os homens que ainda se movem bem.`,
        d: `Em termos de justiça, o sorteio é a opção com menos chance de gerar objeções.`
      },
      flawWhy: `O instinto de Minerva parece certo. Mas ela não viu o risco técnico: as primeiras viagens eram também testes da cápsula.`,
      opt: [
        { l: `Fortes e calmos primeiro, líder por último`, d: `Primeiro, homens em boa forma e capazes de relatar com clareza. Depois, os mais fracos. Urzúa, o líder, sobe por último.`,
          ok: `Florencio Ávalos foi o primeiro a chegar à superfície. Cerca de 22 horas depois, Urzúa, o último, pisou na superfície e abraçou o presidente. Todos os 33 homens foram resgatados.`,
          ng: `A cápsula precisou de ajustes no meio da operação. Mesmo assim, todos chegaram à superfície em segurança.` },
        { l: `Subir primeiro os mais fracos`, d: `Salve as vidas em maior risco, e salve-as com certeza.`,
          ok: `A cápsula funcionou sem problemas, e os homens mais fracos chegaram à superfície em segurança.`,
          ng: `Na primeira viagem, a cápsula parou no meio do caminho, e o mineiro lá dentro passou mal.`,
          tl: `Os mais fracos sobem primeiro, e uma falha na cápsula cria uma situação perigosa` },
        { l: `Sortear`, d: `Use um método justo, do qual ninguém possa reclamar.`,
          ok: `Ninguém reclamou da ordem. Todos chegaram à superfície.`,
          ng: `O mineiro sorteado primeiro estava indisposto e não conseguiu lidar com uma pequena falha na cápsula.`,
          tl: `A ordem do resgate é decidida por sorteio` }
      ],
      hist: `Tarde da noite de 12 de outubro, o socorrista Manuel González desceu primeiro. O primeiro mineiro trazido à superfície foi Florencio Ávalos, que estava em boa forma e calmo. O último foi o chefe de turno Luis Urzúa. Em 13 de outubro, todos os 33 homens foram resgatados em cerca de 22 horas. Era o 69º dia desde que ficaram presos.`,
      lesson: `A “ordem certa” não é decidida só por valores. Depende de qual é o maior risco naquele momento.`,
      histTl: `Dia 69: os 33 homens são resgatados`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Os envenenamentos do Tylenol`,
  sub: `A decisão dos 31 milhões de frascos`,
  year: `Setembro a novembro de 1982`,
  place: `Sede da Johnson & Johnson, New Brunswick, Nova Jersey`,
  role: `Presidente do conselho da Johnson & Johnson`,
  roleNote: `No lugar de James Burke`,
  meters: [`Segurança do consumidor`, `Confiança pública`, `Sobrevivência da empresa`],
  intro: [
    `1982. O analgésico Tylenol é um dos remédios mais usados nos lares americanos.`,
    `Ele detém mais de um terço do seu mercado e é um pilar dos lucros da empresa.`,
    `A empresa tem um documento chamado “Nosso Credo”, escrito por um membro da família fundadora. A primeira responsabilidade que ele cita é com as pessoas que usam seus produtos.`,
    `Você é o presidente do conselho. Uma notícia inacreditável acaba de chegar da região de Chicago.`
  ],
  endings: [
    { title: `Confiança restaurada`, text: `O Tylenol voltou às prateleiras, e os clientes voltaram. A forma como você conduziu a crise aprofundou a confiança do público na empresa.` },
    { title: `Um nome manchado`, text: `A empresa sobreviveu. Mas os consumidores se lembraram por muito tempo da sua hesitação.` },
    { title: `A confiança desaba`, text: `O nome Tylenol ficou associado a veneno até desaparecer.` }
  ],
  epilogue: `Na história real, ao longo de poucos dias a partir do fim de setembro de 1982, sete pessoas na região de Chicago morreram depois de tomar cápsulas de Tylenol adulteradas com cianeto. A empresa recolheu cerca de 31 milhões de frascos em todo o país, a um custo estimado de cerca de 100 milhões de dólares. Em novembro, relançou o Tylenol numa nova embalagem com três lacres, e sua participação de mercado se recuperou com força em cerca de um ano. O caso tornou as embalagens invioláveis o padrão do setor, e veio em seguida uma lei federal contra a adulteração de produtos. Quando ocorreu outro caso de adulteração em 1986, a empresa deixou de vender cápsulas de vez. O responsável pelos envenenamentos de 1982 nunca foi encontrado.`,
  turns: [
    {
      clock: `30 de setembro, 1982`,
      title: `O primeiro relato`,
      sit: `Nos últimos dois dias, mais ou menos, várias pessoas perto de Chicago morreram de repente. Entre elas estão uma menina de 12 anos e três membros de uma mesma família. As autoridades que investigam as mortes notaram que todas as vítimas tinham tomado cápsulas de Tylenol Extra Forte. Há relatos de que foi encontrado cianeto nas cápsulas. Os jornalistas não param de ligar.`,
      rep: [
        { f: `Relações públicas`, t: `As cápsulas em questão parecem vir do mesmo número de lote. Emissoras de TV de todo o país começaram a noticiar o caso.` },
        { f: `Vendas`, t: `Não está comprovado que o Tylenol causou essas mortes. O mais provável é que seja só coincidência. Fazer barulho só vai prejudicar as vendas.`, why: `Cápsulas com cianeto tinham sido encontradas nos frascos perto das vítimas. Já era tarde demais para explicar isso como coincidência.` },
        { f: `Assuntos médicos`, t: `Mesmo uma pequena quantidade de cianeto pode matar em minutos. Se as pessoas tomarem agora os frascos que têm em casa, mais gente vai morrer.` }
      ],
      inv: `Você confirmou diretamente com as autoridades de Chicago. Foram encontradas cápsulas com cianeto nos frascos de onde as vítimas tomaram. Não é coincidência.`,
      adv: {
        c: `Mesmo sem saber a causa, há pessoas morrendo. Primeiro, diga a todos que parem de tomar e recolha aquele lote.`,
        a: `Vamos agir primeiro. Se a própria empresa emitir o alerta, nós controlamos a narrativa.`,
        d: `Esse remédio vende dezenas de milhões de frascos por ano. Estatisticamente, um punhado de mortes pode muito bem ser coincidência. Devemos esperar até os fatos estarem firmes.`
      },
      flawWhy: `Laplace calculou as probabilidades a partir das vendas totais. Deixou de fora o que tornava este caso diferente: as vítimas tinham tomado o mesmo produto na mesma região.`,
      opt: [
        { l: `Emitir um alerta e recolher o lote`, d: `Formar um comitê de crise. Dizer aos consumidores que parem de tomar o produto, recolher o lote afetado e tirar os comerciais de TV do ar.`,
          ok: `A empresa emitiu o próprio alerta e abriu uma linha telefônica para dúvidas. A imprensa noticiou que a empresa não estava escondendo nada.`,
          ng: `O alerta saiu, mas as informações estavam confusas, e lojas em muitos lugares viraram um caos.` },
        { l: `Não dizer nada até os fatos estarem firmes`, d: `Esperar a investigação oficial e, até lá, responder apenas “em investigação”.`,
          ok: `A investigação avançou. Mas os frascos ficaram nas prateleiras das casas o tempo todo.`,
          ng: `O silêncio foi visto como sinal de que a empresa escondia algo. Os consumidores continuaram ansiosos, e os boatos se espalharam.`,
          tl: `A empresa fica em silêncio, e os frascos nas casas não são recolhidos.` },
        { l: `Anunciar que “não há nada de errado com o produto”`, d: `Enfatizar que o controle de qualidade nas fábricas é impecável e limitar o prejuízo às vendas.`,
          ok: `As vendas se sustentaram por um tempo. Mas reportagens posteriores criticaram a declaração como precipitada.`,
          ng: `Logo depois da declaração, uma nova vítima foi noticiada. A palavra da empresa perdeu toda a credibilidade.`,
          tl: `A empresa diz que o produto é seguro. Logo depois, uma nova vítima é noticiada.` }
      ],
      hist: `Burke montou um comitê de crise dentro da empresa. A empresa disse aos consumidores que parassem de tomar o produto, recolheu o lote afetado e tirou do ar a publicidade do Tylenol. Também respondeu às perguntas da imprensa e das autoridades.`,
      lesson: `Quando você ainda não sabe a causa, primeiro bloqueie os caminhos pelos quais o dano pode se espalhar. Há situações que não permitem confirmar primeiro e agir depois.`,
      histTl: `Emitiu um alerta, recolheu o lote e suspendeu os comerciais`
    },
    {
      clock: `Início de outubro de 1982`,
      title: `A fábrica ou a loja?`,
      sit: `O número de mortos chegou a sete. Todos os frascos encontrados com cápsulas envenenadas foram vendidos em lojas da região de Chicago. A grande pergunta é onde o veneno entrou. Se foi dentro de uma fábrica, frascos do país inteiro estão em perigo. Se foi depois de os frascos chegarem às lojas, alguém os comprou, colocou veneno e os devolveu às prateleiras. Uma entrevista coletiva está chegando.`,
      rep: [
        { f: `Produção`, t: `Os frascos com veneno incluem alguns feitos em duas fábricas diferentes, uma na Pensilvânia e outra no Texas.` },
        { f: `Gerente de fábrica`, t: `Não há cianeto nenhum nas nossas fábricas. Na coletiva, você pode afirmar categoricamente que o veneno entrou fora da fábrica.`, why: `Na verdade, uma pequena quantidade de cianeto era usada num laboratório de controle de qualidade da fábrica. Ficava longe da produção, mas a afirmação de “cianeto nenhum” estava errada, e a empresa depois teve de corrigi-la.` },
        { f: `Advogado externo`, t: `Evite dizer qualquer coisa que possa ser entendida como admissão de responsabilidade da empresa. Há risco de processos.` }
      ],
      inv: `Você mandou verificar os registros de estoque das fábricas um por um. O laboratório de controle de qualidade tinha uma pequena quantidade de cianeto para testes. Ele ficava longe da área de produção.`,
      adv: {
        c: `Diga só o que sabemos e corrija nós mesmos qualquer erro. Se uma única mentira for descoberta, cada palavra nossa será posta em dúvida.`,
        a: `O gerente da fábrica diz que não há nenhum. Faça uma declaração forte de que a fábrica não tem nada a ver com isso e proteja o nome da empresa.`,
        d: `Para minimizar o risco de processos, a escolha racional é falar menos. Devemos ficar em silêncio até a investigação terminar.`
      },
      flawWhy: `Ares quis usar as palavras do gerente da fábrica sem verificá-las. Se “nenhum” se revelasse falso, todas as outras declarações da empresa também seriam postas em dúvida.`,
      opt: [
        { l: `Declarar que a fábrica não teve nada a ver`, d: `Afirmar categoricamente na coletiva: “Não há cianeto nenhum nas nossas fábricas. O veneno entrou do lado de fora.”`,
          ok: `A coletiva pareceu firme. Mas os jornalistas querem ver o interior da fábrica com os próprios olhos.`,
          ng: `Alguns dias depois, foi noticiado que o laboratório da fábrica tinha cianeto. A empresa foi acusada de mentir.`,
          tl: `A empresa diz que não há cianeto em suas fábricas. Reportagens revelam depois que havia num laboratório.` },
        { l: `Divulgar os fatos e corrigir os próprios erros`, d: `Abrir as fábricas aos investigadores. Explicar que há produtos de duas fábricas envolvidos e anunciar você mesmo o cianeto do laboratório.`,
          ok: `Os produtos vinham de fábricas diferentes, e as vítimas estavam só na região de Chicago. A investigação passou a apontar para alguém que adulterou os frascos depois que chegaram às lojas. A imprensa elogiou a franqueza da empresa.`,
          ng: `A notícia do laboratório levantou suspeitas por um tempo. Mas, como a empresa anunciou primeiro, isso não virou uma desconfiança profunda.` },
        { l: `Ficar em silêncio até sair o resultado`, d: `Preparar-se para processos e reduzir as coletivas ao mínimo.`,
          ok: `Não houve deslizes jurídicos. Mas a imprensa começou a noticiar que a empresa tinha sumido.`,
          ng: `Durante o silêncio, espalhou-se o boato de que a culpa era da própria fábrica.`,
          tl: `A empresa evita a imprensa, e se espalha o boato de um acidente na fábrica.` }
      ],
      hist: `A empresa cooperou com a investigação. Os frascos envenenados tinham sido feitos em fábricas diferentes, e as vítimas estavam concentradas na região de Chicago. Isso indicava que alguém tinha adulterado os frascos depois que chegaram às lojas. Segundo relatos, a empresa corrigiu sua primeira declaração e revelou por conta própria que um laboratório da fábrica tinha uma pequena quantidade de cianeto.`,
      lesson: `No meio de uma crise, a precisão importa mais que a velocidade para conquistar confiança. Quando encontrar um erro, corrija-o você mesmo antes que outra pessoa o aponte.`,
      histTl: `Abriu as fábricas aos investigadores e corrigiu o próprio erro`
    },
    {
      clock: `5 de outubro, 1982`,
      title: `Um recall nacional`,
      sit: `A adulteração muito provavelmente ocorreu nas lojas. As vítimas estavam todas na região de Chicago. Mas na Califórnia foi relatado o que parece ser uma adulteração de Tylenol por imitação. Retirar as cápsulas de todas as lojas do país significaria cerca de 31 milhões de frascos e um custo da ordem de 100 milhões de dólares. Segundo relatos, algumas autoridades viam com cautela um recall nacional, dizendo que isso faria o envenenador sentir que tinha vencido.`,
      rep: [
        { f: `Finanças`, t: `Um recall nacional levaria uma grande fatia do lucro anual da empresa. Se o limitarmos a uma região, a perda seria uma fração disso.` },
        { f: `Relações governamentais`, t: `Um recall nacional é uma reação exagerada. Quase não há chance de acontecer o mesmo fora de Chicago.`, why: `O que parecia ser um caso de imitação já tinha sido relatado fora de Chicago. Depois que o método ficou conhecido pelo noticiário, podia acontecer em qualquer loja.` },
        { f: `Central do consumidor`, t: `Chovem ligações de todo o país perguntando se os frascos em casa são seguros. Muita gente quer trocar as cápsulas por comprimidos.` }
      ],
      inv: `Você mandou reunir relatos de todo o país. O caso da Califórnia parece ser uma imitação, e o método é amplamente conhecido pelo noticiário. Não há base para dizer que lugares fora de Chicago estão seguros.`,
      adv: {
        c: `As autoridades também estão cautelosas. Vamos recolher só na região de Chicago, onde estavam as vítimas, e manter os alertas no resto do país.`,
        a: `Recolha em todo o país e prometa trocar cápsulas por comprimidos. Uma meia medida vai nos custar ainda mais confiança.`,
        d: `Todas as vítimas estavam na região de Chicago. Em custo-benefício, um recall regional é o ideal.`
      },
      flawWhy: `Minerva achou que seguir a cautela das autoridades era a escolha prudente. Com imitadores surgindo, os frascos que restavam nas casas eram agora o maior perigo.`,
      opt: [
        { l: `Recolher as cápsulas em todo o país`, d: `Retirar as cápsulas de Tylenol de todas as lojas do país. Pedir às pessoas que troquem gratuitamente as cápsulas que têm em casa por comprimidos.`,
          ok: `Cerca de 31 milhões de frascos foram recolhidos. A perda foi enorme, mas a empresa foi vista como quem coloca o consumidor em primeiro lugar.`,
          ng: `O recall custou mais do que o previsto, e as ações caíram. Mesmo assim, os consumidores ficaram protegidos.` },
        { l: `Recolher só na região de Chicago`, d: `Retirar o produto das lojas da região afetada e manter os alertas no resto do país.`,
          ok: `A perda foi contida. Mas os consumidores de outras regiões olham com preocupação para os frascos em suas lojas.`,
          ng: `Uma adulteração foi encontrada em outro estado. A empresa foi duramente questionada por não ter feito o recall nacional.`,
          tl: `O recall se limita à região de Chicago. Uma adulteração é encontrada em outro estado.` },
        { l: `Dispensar o recall e confiar em alertas e inspeções`, d: `Reforçar as inspeções nas lojas e pedir aos consumidores que examinem bem seus frascos.`,
          ok: `Por sorte, não houve novas vítimas. Mas a postura da empresa foi duramente criticada.`,
          ng: `Um frasco escapou das inspeções nas lojas, e houve novos danos.`,
          tl: `Sem recall, só inspeções nas lojas. Há novos danos.` }
      ],
      hist: `Por volta de 5 de outubro, a empresa decidiu recolher as cápsulas de Tylenol em todo o país. Segundo relatos, o recall abrangeu cerca de 31 milhões de frascos, a um custo de cerca de 100 milhões de dólares. A empresa pediu às pessoas que trocassem as cápsulas que tinham em casa por comprimidos.`,
      lesson: `Quando você pesa vidas contra custos, compare o que perderia no pior cenário. Numa crise em que podem surgir imitadores, a área onde ocorreu o dano não é a única em risco.`,
      histTl: `Recolheu cerca de 31 milhões de frascos de cápsulas em todo o país`
    },
    {
      clock: `Meados de outubro de 1982`,
      title: `Abandonar a marca?`,
      sit: `O recall terminou. Mas, segundo relatos, a participação de mercado do Tylenol caiu de mais de um terço para menos de 10%. Muitos no ramo da publicidade dizem que o nome nunca mais vai vender. Você recomeça com um novo nome ou volta como Tylenol? O envenenador não foi pego.`,
      rep: [
        { f: `Agência de publicidade`, t: `Um nome associado a veneno nunca se recupera. Você deveria recomeçar com um novo nome.`, why: `A pesquisa da empresa mostrou que muitos consumidores não culpavam a empresa, e muitos disseram que voltariam quando o produto fosse seguro. De fato, o Tylenol recuperou boa parte de sua participação sem mudar de nome.` },
        { f: `Pesquisa de mercado`, t: `A maioria dos consumidores vê a empresa como vítima. Muitos dizem que vão voltar quando a segurança for demonstrada.` },
        { f: `Relações públicas`, t: `Telejornais estão pedindo que o próprio presidente do conselho apareça.` }
      ],
      inv: `Você examinou de perto a pesquisa de mercado. Muitos ex-usuários dizem que voltarão a comprar quando a embalagem for segura.`,
      adv: {
        c: `Manter o nome mostra que não estamos fugindo. Você deveria aparecer em público pessoalmente e explicar.`,
        a: `Se abandonarmos o nome agora, o envenenador vence. Vamos reconquistá-lo de frente.`,
        d: `A aceitação da marca caiu bruscamente. Dados históricos mostram que um nome novo se recupera mais rápido.`
      },
      flawWhy: `Laplace olhou só para a queda na aceitação. Deixou de fora a pesquisa que mostrava que os consumidores viam a empresa como vítima, não como culpada.`,
      opt: [
        { l: `Manter o nome Tylenol e falar em público`, d: `Ir você mesmo à TV e explicar o que aconteceu e como a empresa reagiu. Manter o nome e prometer que ele voltará numa forma segura.`,
          ok: `Burke apareceu em telejornais e falou com franqueza. Entre os consumidores, cresceu a sensação de que estavam esperando a volta do Tylenol.`,
          ng: `As aparições foram bem recebidas, mas as vendas não voltaram de imediato.` },
        { l: `Recomeçar com um novo nome`, d: `Abandonar um nome ligado à lembrança do veneno.`,
          ok: `O novo nome foi aceito sem confusão. Mas muitos clientes antigos se afastaram.`,
          ng: `Ninguém conhecia o novo nome, e só ficou a impressão de que a empresa mudou de nome para fugir.`,
          tl: `O nome Tylenol é abandonado em favor de uma nova marca.` },
        { l: `Sumir de vista até a poeira baixar`, d: `Esperar a imprensa esfriar e voltar discretamente com o tempo.`,
          ok: `A poeira baixou. Mas analgésicos concorrentes tinham tomado as prateleiras.`,
          ng: `Enquanto a empresa ficava em silêncio, os concorrentes levaram os clientes do Tylenol.`,
          tl: `A empresa fica em silêncio, e analgésicos concorrentes tomam as prateleiras.` }
      ],
      hist: `Burke não abriu mão do nome Tylenol. Ele apareceu em telejornais e em outros lugares para explicar a reação da empresa. A pesquisa da própria empresa também mostrou que muitos consumidores voltariam quando a segurança fosse demonstrada.`,
      lesson: `“Todo mundo diz isso” não é o mesmo que aquilo que os dados mostram. Antes de decidir, verifique o que os próprios clientes estão dizendo.`,
      histTl: `Manteve o nome Tylenol. O presidente do conselho explicou pessoalmente na TV.`
    },
    {
      clock: `Novembro de 1982`,
      title: `O relançamento`,
      sit: `Chegou a hora de colocar o Tylenol de volta nas lojas. A questão é se você consegue trazê-lo de volta numa forma que nunca mais permita o mesmo método. Tornar a embalagem inviolável vai exigir esforço e dinheiro. Enquanto isso, analgésicos concorrentes ganharam participação.`,
      rep: [
        { f: `Engenheiro de embalagens`, t: `Colar as abas da caixa, envolver o gargalo do frasco em plástico e selar a boca com papel-alumínio. Com três lacres, qualquer abertura sempre deixa marca.` },
        { f: `Vendas`, t: `Os consumidores já estão esquecendo o caso, mesmo sem embalagem nova. Volte com ele às prateleiras na forma antiga imediatamente, e as vendas vão voltar.`, why: `Os consumidores não tinham esquecido. Muitos disseram que não comprariam a menos que pudessem ver por si mesmos que era seguro.` },
        { f: `Autoridade do governo`, t: `A FDA, agência que regula alimentos e medicamentos, está preparando regras que exigiriam embalagens invioláveis.` }
      ],
      inv: `Você mandou entrevistar consumidores nas lojas. A maioria se lembra do caso e diz que não vai comprar a menos que a embalagem mostre se foi aberta.`,
      adv: {
        c: `Torne a segurança algo que as pessoas possam ver. Três lacres custam dinheiro, mas são o caminho mais rápido para reconquistar a confiança.`,
        a: `Os concorrentes estão tomando nossas prateleiras. Devemos voltar na forma antiga o quanto antes.`,
        d: `Devemos esperar as regras serem definidas. Se o setor inteiro arcar com o mesmo custo, nossa desvantagem competitiva é zero.`
      },
      flawWhy: `Ares olhou só para a rapidez em reconquistar as prateleiras. Deixou de fora o que a empresa perderia se o mesmo método fosse usado de novo.`,
      opt: [
        { l: `Relançar com embalagem de três lacres`, d: `Voltar em embalagem inviolável. Distribuir cupons de desconto e fazer a equipe de vendas explicar as mudanças diretamente a médicos e farmácias.`,
          ok: `O Tylenol na nova embalagem voltou às lojas, e sua participação se recuperou com força em cerca de um ano. Embalagens que mostram se foram abertas logo se tornaram o padrão do setor.`,
          ng: `A embalagem saiu cara, e a recuperação demorou. Mesmo assim, os clientes voltaram aos poucos.` },
        { l: `Voltar já com a embalagem antiga`, d: `Priorizar a reconquista das prateleiras.`,
          ok: `As prateleiras voltaram rápido. Mas muitos consumidores pegavam um frasco e o devolviam à prateleira.`,
          ng: `O que parecia ser outra adulteração por imitação atingiu um frasco na embalagem antiga.`,
          tl: `Relançado na embalagem antiga. Ocorre outra adulteração por imitação.` },
        { l: `Esperar as regras do governo`, d: `Voltar quando houver um padrão do setor, numa embalagem que o atenda.`,
          ok: `Voltou numa embalagem que atendia ao padrão. Mas agora estava em pé de igualdade com os concorrentes, e a largada tardia pesou.`,
          ng: `Enquanto você esperava, os concorrentes consolidaram sua participação, e o espaço do Tylenol nas prateleiras encolheu.`,
          tl: `Esperar as regras atrasa o relançamento. Os concorrentes tomam participação de mercado.` }
      ],
      hist: `Em novembro de 1982, a empresa relançou o Tylenol numa embalagem com três lacres: abas da caixa coladas, um lacre em volta do gargalo do frasco e um selo de alumínio sobre a boca. Distribuiu cupons de desconto, e sua equipe de vendas visitou profissionais de saúde para dar explicações. Segundo relatos, sua participação se recuperou com força em cerca de um ano.`,
      lesson: `Para reconquistar a confiança, tornar a segurança visível é mais forte do que dizer “é seguro”.`,
      histTl: `Relançou o produto em embalagem inviolável com três lacres`
    }
  ]
};

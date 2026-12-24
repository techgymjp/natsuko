window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: "O Endurance",
  sub: "Traga os 28 vivos para casa",
  year: "1915–1916",
  place: "Mar de Weddell, Antártida",
  role: "Líder da expedição",
  roleNote: "No lugar de Ernest Shackleton",
  meters: ["Moral da equipe", "Comida e suprimentos", "Força física"],
  intro: [
    "Em agosto de 1914, a Expedição Transantártica Imperial, liderada por Ernest Shackleton, partiu da Grã-Bretanha.",
    "O objetivo: a primeira travessia do continente antártico.",
    "Mas, antes de alcançar a terra, o navio da expedição, o Endurance, ficou preso no gelo compacto do mar de Weddell.",
    "Você é o líder de 28 homens. Não há contato com o mundo exterior. Ninguém virá ajudar."
  ],
  endings: [
    { title: "Todos em casa", text: "Todos os 28 homens voltaram para casa. Nenhum se perdeu. O objetivo não foi alcançado, mas você cumpriu seu dever de líder." },
    { title: "Em casa, mas a um preço", text: "Muitos dos homens voltaram vivos. Mas você deixou naquela terra gelada uma perda que jamais poderá ser desfeita." },
    { title: "Silêncio branco", text: "Quando o navio de resgate finalmente chegou, quase ninguém restava na ilha." }
  ],
  epilogue: "Na história real, todos os 28 homens do grupo do Endurance voltaram vivos para casa. Nenhum se perdeu. A travessia do continente nunca aconteceu, mas Shackleton ainda é lembrado como um modelo de liderança em condições extremas. Do outro lado do continente, porém, três homens do grupo do mar de Ross, que instalavam depósitos de suprimentos, perderam a vida.",
  turns: [
    {
      clock: "27 de outubro de 1915",
      title: "Abandonar o navio?",
      sit: "O Endurance está preso há nove meses no gelo compacto do mar de Weddell. A pressão do gelo está esmagando o casco, e a água finalmente começou a entrar. São 28 homens. A terra mais próxima fica a centenas de quilômetros. Não há como entrar em contato com o mundo exterior.",
      rep: [
        { f: "Capitão Frank Worsley", t: "A quilha está torcida, e a água não para de entrar pela popa. As bombas não dão conta." },
        { f: "Um tripulante", t: "Se escorarmos as anteparas, o navio aguenta mais um pouco.", why: "O navio estava sendo esmagado pela pressão do gelo. Cerca de um mês depois, em 21 de novembro, o Endurance afundou por completo." },
        { f: "Meteorologista", t: "A primavera chegou e o gelo está começando a se romper. Mas o gelo quebrado pressiona o navio com ainda mais força." }
      ],
      inv: "Você inspeciona o navio com o capitão Worsley. O casco está torcido pelo gelo. Nenhum escoramento vai bastar.",
      adv: {
        c: "O navio não vai aguentar. Devemos sair enquanto ainda dá para retirar os suprimentos e os botes.",
        a: "Ficar sentados no gelo não vai trazer resgate. Vamos começar a andar rumo à terra agora mesmo.",
        d: "O navio tem calor e um depósito de comida. O tempo de sobrevivência é maior a bordo."
      },
      flawWhy: "Laplace calculou o tempo de sobrevivência supondo que o navio continuaria como está. O tempo até o navio afundar ficou fora do modelo.",
      opt: [
        { l: "Abandonar o navio e levar tudo ao gelo", d: "Retire os três botes salva-vidas, a comida e as barracas, e monte acampamento sobre o gelo.", ok: "Os homens retiraram os suprimentos com rapidez e eficiência. Conta-se que Shackleton lhes disse: “O navio e os mantimentos se foram, então agora vamos para casa.”", ng: "Os suprimentos saíram a tempo. Mas os homens estão abatidos depois de perder o navio que era o seu lar." },
        { l: "Ficar a bordo, escorando e bombeando", d: "O navio ainda flutua. Resista o máximo possível.", ok: "O navio aguentou por um tempo, mas dias depois não houve escolha senão fugir. Poucos suprimentos foram salvos.", ng: "Durante a noite o casco cedeu de uma vez, e os homens fugiram para o gelo, deixando para trás a maior parte dos suprimentos.", tl: "Fica a bordo tempo demais e escapa depois de perder a maioria dos suprimentos" },
        { l: "Partir já pelo gelo rumo à terra", d: "Coloque os botes em trenós e comece a andar em direção à terra mais próxima.", ok: "A marcha começou, mas cristas de gelo amontoado bloqueavam o caminho. Em três dias, percorreram apenas alguns quilômetros.", ng: "Arrastar os botes pesados esgotou os homens em poucos dias. Suas forças se exauriram.", tl: "Força uma marcha pelo gelo rumo à terra e exaure os homens" }
      ],
      hist: "Shackleton abandonou o navio em 27 de outubro e montou acampamento sobre o gelo. O Endurance afundou em 21 de novembro. Ele também tentou uma marcha rumo à terra, mas desistiu quando as cristas de gelo bloquearam o caminho.",
      lesson: "Verifique se o seu motivo para pensar “ainda estamos bem” não se apoia apenas na suposição de que as coisas vão continuar como estão.",
      histTl: "Abandona o navio e monta acampamento no gelo"
    },
    {
      clock: "30 de outubro de 1915",
      title: "O que levar",
      sit: "Para avançar com os botes em trenós, é preciso reduzir a carga ao mínimo. Comida, barracas, utensílios de cozinha, botes. Os pertences pessoais dos homens também pesam.",
      rep: [
        { f: "Imediato Frank Wild", t: "Os pertences pessoais dos homens somam várias centenas de quilos." },
        { f: "Dr. Macklin", t: "Se a deriva se arrastar, um espírito abatido será mais perigoso que qualquer ferimento." },
        { f: "Um tripulante", t: "Luxos não mantêm ninguém vivo. Devemos jogar tudo fora.", why: "Em condições extremas, o moral estava diretamente ligado à sobrevivência. Shackleton mandou guardar o banjo como “remédio mental vital”." }
      ],
      inv: "Você conversa com o médico. Ele diz que, quando a monotonia e o desespero se arrastam, a insônia e as brigas se espalham com facilidade.",
      adv: {
        c: "Reduza o peso, mas não corte aquilo que mantém os homens unidos.",
        a: "Abra uma única exceção e a disciplina desmorona. A mesma regra para todos.",
        d: "O peso ideal para itens que não ajudam na sobrevivência é zero."
      },
      flawWhy: "Laplace definiu “o que ajuda na sobrevivência” apenas como necessidades físicas. Deixou de fora o moral, um recurso invisível.",
      opt: [
        { l: "Limitar os pertences a cerca de 2 libras, com exceções pelo moral", d: "O líder joga fora primeiro suas próprias moedas de ouro. Mas o banjo de Hussey vai junto como “remédio mental”.", ok: "Shackleton foi o primeiro a atirar suas moedas de ouro na neve. Os homens seguiram o exemplo. À noite, o som do banjo ecoava pelo acampamento.", ng: "Alguns resmungaram, mas, ao ver o líder jogar fora as próprias coisas, a maioria dos homens aceitou." },
        { l: "Deixar a critério de cada um", d: "Confie nos homens como adultos.", ok: "Há mais pertences pessoais, mas poucas queixas. A carga está pesada.", ng: "Cresceu um sentimento de injustiça entre os que levavam muita coisa e os que levavam pouco, e surgiram discussões.", tl: "Deixa a bagagem a critério de cada um e sofre com carga pesada e ressentimento" },
        { l: "Só o mínimo para todos, sem luxos", d: "Sem exceções. Seja rigoroso com a justiça e com a leveza da carga.", ok: "A carga ficou mais leve. Mas as longas noites no acampamento ficaram silenciosas, e os homens falavam cada vez menos.", ng: "Sem nada para se distrair, os homens ficaram mais irritadiços e brigaram mais.", tl: "Proíbe todos os luxos. O moral afunda durante a longa deriva" }
      ],
      hist: "Shackleton limitou os pertences pessoais a cerca de 2 libras (cerca de 900 g) e, para dar o exemplo, jogou fora suas próprias moedas de ouro e páginas de uma Bíblia. Mas fez com que o banjo do meteorologista Leonard Hussey fosse levado como “remédio mental vital”.",
      lesson: "Ao decidir, registre recursos invisíveis, como moral e confiança, na mesma conta dos visíveis.",
      histTl: "Limita os pertences a cerca de 2 libras. O banjo é a exceção"
    },
    {
      clock: "9 de abril de 1916",
      title: "O gelo se rompe",
      sit: "A deriva já dura cinco meses. O gelo sob o acampamento começou a se partir. Chegou a hora de ir ao mar nos três botes: o James Caird, o Dudley Docker e o Stancomb Wills. Você precisa decidir para qual ilha rumar.",
      rep: [
        { f: "Capitão Frank Worsley", t: "Considerando as correntes e os ventos, a ilha Elefante, ao norte, é a mais fácil de alcançar. Mas é desabitada, e navios de resgate quase nunca passam por lá." },
        { f: "Imediato Frank Wild", t: "A ilha Decepção, a oeste, talvez tenha um abrigo e suprimentos para baleeiros de passagem. Mas é longe." },
        { f: "Um tripulante", t: "No gelo, pelo menos não vamos afundar. Ir para o mar é mais perigoso.", why: "O gelo sob os pés se partia em pedaços cada vez menores. Ficar nele significava ser lançado ao mar mais cedo ou mais tarde." }
      ],
      inv: "Você e Worsley medem as correntes outra vez. A corrente para oeste é fraca. Chegar à ilha Decepção será muito difícil.",
      adv: {
        c: "Devemos ir para a terra que com certeza podemos alcançar. Depois pensamos no resgate.",
        a: "Chegar a uma ilha desabitada não vai nos salvar. Vamos apostar na ilha Decepção, onde talvez haja suprimentos.",
        d: "Levando em conta a chance de resgate, a ilha Decepção, onde os baleeiros fazem escala, tem o maior valor esperado."
      },
      flawWhy: "Laplace comparou apenas a chance de resgate caso os botes chegassem. Não multiplicou pela chance de os homens não aguentarem antes de chegar.",
      opt: [
        { l: "Rumar para a ilha Elefante, mais próxima", d: "Primeiro, pise em terra firme com certeza. O resgate se resolve a partir de lá.", ok: "Após sete dias no mar, o grupo desembarcou na ilha Elefante. Era a primeira terra em que pisavam em 497 dias.", ng: "Muitos homens sofreram queimaduras de frio na travessia gelada. Ainda assim, todos desembarcaram na ilha Elefante." },
        { l: "Rumar para a distante ilha Decepção", d: "Aposte nos suprimentos e na chance de resgate.", ok: "Após uma travessia brutal, chegaram à ilha. Mas havia pouca coisa no abrigo.", ng: "A corrente os empurrou de volta, e os botes vagaram dias pelo mar agitado. Os homens estão no limite.", tl: "Ruma para a ilha Decepção, mas a corrente o empurra de volta" },
        { l: "Permanecer no gelo", d: "Espere uma chance melhor no gelo em vez de ir para o mar.", ok: "O gelo aguentou por um tempo, mas no fim não houve escolha senão ir para o mar.", ng: "Durante a noite o gelo se rachou, e homens quase caíram no mar junto com a barraca.", tl: "Fica no gelo e mal escapa quando ele se parte" }
      ],
      hist: "O grupo embarcou nos botes em 9 de abril. Após sete dias no mar, desembarcou na ilha Elefante em 15 de abril. Era a primeira vez que pisavam em terra em 497 dias.",
      lesson: "Não compare apenas a chance do melhor resultado. Multiplique pela chance de fracassar antes de chegar lá.",
      histTl: "Desembarca na ilha Elefante. Primeira terra em 497 dias"
    },
    {
      clock: "24 de abril de 1916",
      title: "A escolha dos seis",
      sit: "Nenhum resgate virá à ilha Elefante. A cerca de 1.300 km, a Geórgia do Sul tem uma estação baleeira. O único caminho é cruzar o mar mais agitado do mundo no James Caird, um bote de cerca de 7 m. Você pode levar cinco homens. A vida dos 22 que ficarem também depende de quem você escolher.",
      rep: [
        { f: "Imediato Frank Wild", t: "Eu assumo o comando dos homens que ficarem." },
        { f: "Capitão Frank Worsley", t: "Sou o único que sabe navegar pelas estrelas." },
        { f: "Um tripulante", t: "McNish, o carpinteiro, já desafiou as ordens do chefe. Ele não deveria ir.", why: "McNish era um carpinteiro habilidoso e essencial para adaptar o bote. Acredita-se que Shackleton quis manter os descontentes onde pudesse vigiá-los, para evitar problemas entre os que ficassem." }
      ],
      inv: "Você avalia os homens que ficarão na ilha. Se os resmungões permanecerem juntos, parece que será difícil para Wild manter a ordem.",
      adv: {
        c: "Se o senhor ficar, os 22 na ilha se sentirão seguros. Deixe a travessia com Worsley, o especialista.",
        a: "É uma travessia brutal. Leve só homens fortes e que obedeçam.",
        d: "A combinação que maximiza tanto a chance de sucesso da travessia quanto a estabilidade dos que ficam é levar os descontentes."
      },
      flawWhy: "Minerva se concentrou na tranquilidade dos 22 na ilha. Mas minimizou o risco de o líder ficar de fora da travessia mais perigosa, a que exigia a vontade mais firme.",
      opt: [
        { l: "Levar os hábeis e os resmungões", d: "O navegador Worsley, o leal Tom Crean, o carpinteiro McNish, Vincent e McCarthy. Mantenha os descontentes onde possa vigiá-los.", ok: "McNish cobriu o bote com um convés e o adaptou para suportar o mar pesado. Na ilha, os 22 mantiveram a ordem sob o comando de Wild.", ng: "A travessia foi brutal além de qualquer palavra. Mesmo assim, os homens que vinham reclamando trabalharam tanto quanto qualquer um." },
        { l: "Escolher só os fortes e obedientes", d: "Numa travessia perigosa, o que mais importa é ser fácil de comandar.", ok: "A travessia começou bem. Mas os insatisfeitos deixados na ilha estão azedando o clima do grupo.", ng: "O bote não foi adaptado direito, e eles lutaram contra alagamentos constantes. Na ilha, estouraram brigas.", tl: "Parte só com os obedientes. A discórdia se espalha entre os que ficam na ilha" },
        { l: "Ficar na ilha e delegar a travessia", d: "Ter o líder ao lado será o maior apoio para os 22.", ok: "Worsley conduziu o bote com brilhantismo. Mas organizar um resgate exigia o poder de persuasão do líder.", ng: "O grupo do bote hesitou a cada decisão difícil e escolheu o ponto de desembarque errado.", tl: "O líder fica na ilha e confia a travessia aos seus homens" }
      ],
      hist: "Shackleton foi ele mesmo na travessia. Com ele foram Worsley, Crean, McNish, Vincent e McCarthy. Acredita-se que levar McNish e Vincent, que haviam demonstrado descontentamento, tenha tido em parte o objetivo de evitar discórdia na ilha. Na ilha, Wild manteve os 22 homens unidos.",
      lesson: "Ao escolher pessoas, olhe além da capacidade. Pense no que acontecerá com o grupo que fica se você tirar aquela pessoa.",
      histTl: "O James Caird zarpa. Seis homens iniciam uma travessia de cerca de 1.300 km"
    },
    {
      clock: "10 de maio de 1916",
      title: "O lado errado da ilha",
      sit: "Após uma travessia de 16 dias, chegaram à Geórgia do Sul. Mas desembarcaram na baía King Haakon, na costa sul, oposta à costa norte, onde ficam as estações baleeiras. O bote está avariado, e dois homens estão fracos demais para andar. Entre eles e a estação baleeira de Stromness erguem-se geleiras e montanhas que ninguém jamais cruzou.",
      rep: [
        { f: "Capitão Frank Worsley", t: "Contornar a ilha pelo mar são cerca de 240 km. Este bote já não aguenta." },
        { f: "Mapa", t: "O interior da ilha está quase em branco no mapa." },
        { f: "Um tripulante", t: "Os baleeiros devem entrar nesta baía também. Se esperarmos, eles nos acharão.", why: "A costa sul ficava fora das rotas dos baleeiros. O inverno se aproximava, e quase não havia chance de serem encontrados esperando." }
      ],
      inv: "Você explora os arredores da baía. Não há sinal de gente nem vestígio de que baleeiros algum dia tenham parado aqui.",
      adv: {
        c: "Encarar montanhas desconhecidas neste estado de exaustão é imprudente. Vamos recuperar as forças e esperar o resgate.",
        a: "Quem consegue andar terá de cruzar as montanhas. Não há outro jeito.",
        d: "A chance de cruzar montanhas desconhecidas não pode ser estimada. A rota marítima conhecida é um risco que podemos calcular."
      },
      flawWhy: "Laplace confundiu “um risco que se pode calcular” com “um risco pequeno”. Levar um bote avariado por 240 km ao redor da ilha em mar agitado podia ser calculado, mas era extremamente perigoso.",
      opt: [
        { l: "Cruzar as montanhas com três homens", d: "Você, Worsley e Crean partem levando só o equipamento essencial. Os enfraquecidos ficam na baía.", ok: "Após 36 horas de caminhada, ouviram o apito a vapor da estação baleeira de Stromness. Os três homens chegaram à estação.", ng: "No caminho, para descer antes de escurecer, os três se sentaram sobre uma corda enrolada e deslizaram encosta abaixo. Todos machucados, chegaram à estação." },
        { l: "Contornar a ilha pelo mar", d: "Remende o bote avariado e siga por mar até a estação baleeira.", ok: "Por milagre o tempo se manteve bom, e eles chegaram à estação baleeira em poucos dias.", ng: "Uma tempestade caiu assim que chegaram ao mar aberto, e tiveram de voltar à baía.", tl: "Tenta contornar a ilha no bote avariado e é detido por uma tempestade" },
        { l: "Esperar o resgate na baía", d: "Descanse e recupere-se enquanto espera um navio de passagem.", ok: "Semanas depois, um navio que passava por acaso os encontrou. Mas os 22 da ilha Elefante ficaram esperando durante o inverno.", ng: "Nenhum navio veio. O inverno está se fechando, e a comida está acabando.", tl: "Continua esperando o resgate na baía. O inverno se fecha" }
      ],
      hist: "Em 19 de maio, Shackleton, Worsley e Crean partiram para cruzar as montanhas. Caminharam 36 horas e chegaram à estação baleeira de Stromness em 20 de maio. O gelo compacto impediu o resgate dos 22 homens da ilha Elefante, e só a quarta tentativa teve sucesso. Em 30 de agosto de 1916, o Yelcho, da Marinha do Chile, tirou todos eles de lá.",
      lesson: "Ficar parado também é uma escolha. Meça as chances de esperar e as de agir com a mesma régua.",
      histTl: "O Yelcho resgata os 22 da ilha Elefante. Todos voltam vivos"
    }
  ]
};

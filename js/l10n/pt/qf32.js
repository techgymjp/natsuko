window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Voo Qantas 32`,
  sub: `Um gigante avariado e 469 pessoas`,
  year: `Novembro de 2010`,
  place: `Cabine de comando do voo Qantas 32 (Airbus A380)`,
  role: `Comandante`,
  roleNote: `No lugar do comandante Richard de Crespigny`,
  meters: [`Margem da aeronave`, `Trabalho em equipe na cabine`, `Segurança e calma dos passageiros`],
  intro: [
    `Manhã de 4 de novembro de 2010. Aeroporto de Changi, Singapura.`,
    `O voo Qantas 32, de Londres para Sydney, decola de Singapura. A aeronave é o maior avião de passageiros a jato do mundo, o Airbus A380.`,
    `Há 469 passageiros e tripulantes a bordo. Na cabine de comando há cinco pilotos, incluindo comandantes que embarcaram para uma verificação de rotina.`,
    `Você é o comandante. Poucos minutos após o início da subida, dois estrondos vêm da direção da asa esquerda.`
  ],
  endings: [
    { title: `Os 469 a salvo`, text: `Todos os passageiros e tripulantes desceram da aeronave com as próprias pernas. Uma decisão calma após a outra trouxe o gigante avariado de volta ao chão.` },
    { title: `Um pouso castigado`, text: `Todas as vidas foram salvas. Mas a hesitação corroeu suas margens, e as coisas chegaram perto do ponto sem volta.` },
    { title: `Sem margem`, text: `Decisão após decisão, você gastou as margens que lhe restavam. A aeronave e os passageiros terminaram à beira do desastre.` }
  ],
  epilogue: `Na história real, o voo 32 voltou ao aeroporto de Changi cerca de duas horas após a decolagem, e todos os 469 passageiros e tripulantes ficaram a salvo. O Departamento Australiano de Segurança nos Transportes (ATSB) concluiu que um fino duto de óleo dentro do motor tinha sido fabricado com a parede fina demais, por um erro de fabricação, e que havia rachado. O óleo vazado pegou fogo, e um disco de turbina se partiu e saiu voando do motor. A Qantas manteve sua frota de A380 em solo por algum tempo, e a fabricante do motor, a Rolls-Royce, inspecionou os motores do mesmo tipo e substituiu peças.`,
  turns: [
    {
      clock: `Cerca de 4 minutos após a decolagem`,
      title: `Dois estrondos`,
      sit: `Subindo por volta de 7.000 pés, dois estrondos vêm da direção da asa esquerda. Soa um alerta do motor nº 2 (o motor interno da asa esquerda), e outros alertas começam a surgir um após outro nas telas da cabine. A aeronave ainda voa normalmente. Ainda leva combustível suficiente para chegar a Sydney.`,
      rep: [
        { f: `Primeiro oficial`, t: `O motor nº 2 falhou. Os alertas de hidráulica, elétrica e combustível estão aparecendo um atrás do outro.` },
        { f: `Comissário de bordo`, t: `Um passageiro numa janela do lado esquerdo diz que há um buraco na asa e que algo está jorrando.` },
        { f: `Regra geral do manual de operações`, t: `O A380 é projetado para voar com segurança com os três motores restantes após perder um. Feito o procedimento de falha de motor, podemos voltar e pousar de imediato.`, why: `Destroços do motor tinham perfurado a asa esquerda e danificado os tanques de combustível, a hidráulica e a fiação elétrica. O dano ia muito além de um motor.` }
      ],
      inv: `Você mandou um tripulante à cabine de passageiros para olhar a asa esquerda por uma janela. Há um buraco no topo da asa, e algo que parece combustível está escorrendo em jatos. O dano não se limita ao motor.`,
      adv: {
        c: `A aeronave ainda está estável. Vamos manter a altitude, orbitar e fazer todos descobrirem o que está quebrado.`,
        a: `Se é só um motor, o melhor é voltar direto e pousar. Quanto mais tempo no ar, maior o perigo.`,
        d: `Nosso peso de pouso está muito acima do limite. Pelos números, o primeiro passo mais seguro é alijar combustível e reduzir o peso.`
      },
      flawWhy: `Ares presumiu que “só um motor está quebrado”. Na verdade, a asa, o combustível, a hidráulica e a elétrica estavam danificados. Pousar sem antes descobrir o que ainda funcionava era perigoso.`,
      opt: [
        { l: `Voltar e pousar imediatamente`, d: `Dê meia-volta, retorne ao aeroporto de Changi e pouse logo.`,
          ok: `A aeronave rumou para a pista. Mas a aproximação foi feita sem saber o que tinha parado de funcionar, e a cabine tateava o tempo todo.`,
          ng: `No meio da aproximação, a tripulação percebeu que contava com equipamentos que já não funcionavam. Tiveram de arremeter e perderam ainda mais margem.`,
          tl: `A tripulação volta sem verificar o dano e faz a aproximação às cegas sobre o estado da aeronave.` },
        { l: `Nivelar e verificar o dano em órbita`, d: `Pare a subida, nivele e informe ao controle de tráfego que há uma emergência. Voe em órbita de espera perto do aeroporto e trabalhe os alertas um a um.`,
          ok: `O controle de tráfego reservou um espaço aéreo para a sua espera. Com tempo em mãos, a cabine dividiu as funções e começou a trabalhar nos alertas.`,
          ng: `Você entrou em espera, mas os alertas continuaram aumentando. Com o combustível vazando, o tempo é limitado.` },
        { l: `Alijar combustível primeiro`, d: `Faça da redução do peso de pouso a prioridade e comece a despejar combustível.`,
          ok: `Parte do combustível foi alijada. Mas a visão completa do dano foi adiada.`,
          ng: `O sistema de combustível também estava danificado, e o alijamento não saiu como planejado. Você perdeu tempo.`,
          tl: `A tripulação começa a alijar combustível antes de verificar o dano e perde tempo.` }
      ],
      hist: `O comandante de Crespigny interrompeu a subida, nivelou e declarou “PAN PAN” (um chamado de urgência um degrau abaixo do de socorro) ao controle de tráfego. A aeronave entrou em órbita de espera perto de Singapura, e os cinco pilotos dividiram as funções para avaliar o dano.`,
      lesson: `O primeiro relato costuma mostrar só parte do dano. Se você tem tempo para agir, olhe primeiro o quadro inteiro.`,
      histTl: `Nivelou e começou a verificar o dano em órbita de espera`
    },
    {
      clock: `Cerca de 10 minutos após a decolagem`,
      title: `Alertas sem fim`,
      sit: `Listas de verificação continuam surgindo na tela da cabine (o ECAM). São dezenas. Vazamentos de combustível, perda de um sistema hidráulico, falha parcial do sistema elétrico, problemas nos freios e no trem de pouso. O primeiro oficial as lê em voz alta e trabalha uma de cada vez. Terminar todas parece que vai levar muito tempo.`,
      rep: [
        { f: `Primeiro oficial`, t: `Assim que termino uma lista, aparece outra. Não se vê o fim.` },
        { f: `Chefe de cabine`, t: `Os passageiros estão calmos. Mas quem viu a asa pelas janelas está ansioso.` },
        { f: `Alerta de desbalanceamento`, t: `Há um desequilíbrio de combustível entre os lados esquerdo e direito. Para corrigir, transfira combustível da asa direita para a esquerda.`, why: `Os tanques da asa esquerda tinham sido perfurados e vazavam. Mandar combustível para o lado que vazava podia significar perder ainda mais. As indicações e os procedimentos precisavam ser confrontados com o estado real da aeronave.` }
      ],
      inv: `Você verificou a velocidade com que os medidores de combustível caíam. O lado esquerdo cai claramente mais depressa. A explicação mais natural para o desequilíbrio é um vazamento na asa esquerda.`,
      adv: {
        c: `Não podemos pular procedimentos. Vamos fazer cada um com cuidado e confirmar juntos ao longo do caminho.`,
        a: `Não dá para esperar até o último item. Devemos verificar primeiro o que precisamos para pousar.`,
        d: `Se deixarmos o desequilíbrio, o centro de gravidade vai se deslocar. O melhor é transferir combustível como a tela diz e zerar o desequilíbrio.`
      },
      flawWhy: `Laplace otimizou apenas para “desequilíbrio zero”. Deixou de fora um fato que a tela não mostrava: o combustível vazava da asa esquerda.`,
      opt: [
        { l: `Transferir combustível como indicado`, d: `Para proteger o centro de gravidade, mande combustível da asa direita para a esquerda e corrija o desequilíbrio.`,
          ok: `O desequilíbrio diminuiu. Mas o vazamento na asa esquerda cresceu, e o combustível restante virou uma preocupação.`,
          ng: `O combustível que você enviou escorreu pelo buraco da asa esquerda. O desequilíbrio piorou ainda mais.`,
          tl: `A tripulação transfere combustível para a asa esquerda que vaza e perde ainda mais.` },
        { l: `Fazer todas as listas na ordem da tela`, d: `Não pule nada. Cumpra as instruções da tela em ordem e confirme cada uma.`,
          ok: `Depois de muito tempo, todas as listas foram concluídas. Os procedimentos foram seguidos, mas a tripulação ainda não tinha uma visão completa da aeronave.`,
          ng: `O trabalho avançou, mas o puro volume de alertas desgastou a cabine.` },
        { l: `Seguir as listas e montar o quadro geral`, d: `Deixe as listas com o primeiro oficial. Outro piloto faz um inventário do que funciona e do que não funciona e verifica primeiro o que importa para o pouso.`,
          ok: `Junto com as listas, começou a surgir um quadro completo da aeronave. As informações para planejar o pouso começaram a se juntar.`,
          ng: `Dividir as funções trouxe mais conferências. Mesmo assim, o quadro completo foi aparecendo.`,
          tl: `A tripulação começa uma lista dos sistemas em funcionamento enquanto trata os alertas.` }
      ],
      hist: `A tripulação fez as listas de verificação exibidas uma a uma. Consta que terminar todas levou cerca de 50 minutos. Os comandantes a bordo para a verificação também ajudaram, dividindo o trabalho de conferir e calcular.`,
      lesson: `Ser fiel ao procedimento é uma força. Mas, quando há procedimentos demais, dar a alguém a tarefa separada de olhar o todo traz mais cedo os fatos necessários.`,
      histTl: `Fez dezenas de listas de verificação uma a uma`
    },
    {
      clock: `Cerca de 1 hora após a decolagem`,
      title: `Contar o que resta`,
      sit: `As listas estão quase prontas. Mas a relação do que quebrou é tão longa que ninguém sabe como esta aeronave vai se comportar. Um sistema hidráulico, parte do sistema elétrico e alguns freios estão fora. Parte do trem de pouso terá de ser baixada por gravidade. O combustível continua vazando da asa esquerda.`,
      rep: [
        { f: `Primeiro oficial`, t: `Temos três motores. Mas os nº 1 e 4 também não respondem plenamente a alguns comandos.` },
        { f: `Controle de tráfego aéreo`, t: `Podem ficar em espera o quanto precisarem. Avisem quando estiverem prontos para pousar.` },
        { f: `Lista de falhas`, t: `Sistemas demais falharam. Quase não há chance de pilotar esta aeronave direito neste estado.`, why: `Contar o que estava quebrado fazia a aeronave parecer impilotável. Mas contar o que restava mostrava que tudo o que era preciso para voá-la continuava lá.` }
      ],
      inv: `Você mandou a tripulação anotar todos os sistemas que ainda funcionam. Motores em operação, o sistema hidráulico restante, os comandos de voo necessários para manobrar, parte dos freios. Quase tudo o que é preciso para voar e pousar está lá.`,
      adv: {
        c: `Há muita coisa quebrada. Sem pressa. Continuem em espera e conversem com os engenheiros em terra.`,
        a: `Cada minuto de espera vaza mais combustível. A aeronave ainda voa, então vamos logo pousar.`,
        d: `Contando os sistemas que restam, a maior parte do que precisamos para voar está intacta. Vale a pena confirmar isso no ar.`
      },
      flawWhy: `Minerva se deixou levar pelo tamanho do estrago. Subestimou o custo de esperar: o combustível continuava vazando e a tripulação ficava cada vez mais cansada.`,
      opt: [
        { l: `Seguir em espera e consultar a terra`, d: `Verifique o efeito de cada falha com os engenheiros em terra antes de pensar no pouso.`,
          ok: `As conversas revelaram alguns fatos úteis. Mas o combustível continuou caindo, e a cabine ficou mais cansada.`,
          ng: `Quanto mais conversavam, mais preocupações se acumulavam. A decisão só ficava mais distante.`,
          tl: `A tripulação fica tempo demais em espera e perde margem para o vazamento e o cansaço.` },
        { l: `Partir do que funciona e testar no ar`, d: `Mude o modo de pensar e reconstrua a aeronave a partir dos sistemas que funcionam. Antes de pousar, configure-a como para o pouso numa altitude segura e teste como responde.`,
          ok: `A aeronave estava pesada e lenta para responder, mas o teste provou que podia ser voada. Firmou-se na cabine a sensação de que dava para pousar.`,
          ng: `O teste mostrou que a aeronave respondia ainda mais devagar do que você pensava. Mesmo assim, ficou claro o que dava para fazer.` },
        { l: `Ir direto à aproximação, sem teste`, d: `Confie no piloto automático que resta e rume para a pista agora.`,
          ok: `A aproximação começou. Mas só em baixa altitude você notou como a aeronave respondia devagar.`,
          ng: `No meio da aproximação, a resposta ruim pegou você de surpresa, e foi preciso arremeter.`,
          tl: `A tripulação inicia a aproximação sem teste e descobre em baixa altitude a lentidão da aeronave.` }
      ],
      hist: `O comandante de Crespigny disse depois que mudou o modo de pensar. Parou de contar o que estava quebrado e passou a contar o que restava. Ele disse que, olhando apenas o que ainda funcionava, não era diferente de pilotar um pequeno Cessna. Antes de pousar, a tripulação configurou a aeronave como para o pouso, ainda bem alto, e testou como ela respondia.`,
      lesson: `Uma lista do que você perdeu pode paralisá-lo. Conte o que ainda tem, e as jogadas possíveis aparecem.`,
      histTl: `Recontou os sistemas ativos e testou o comportamento no ar`
    },
    {
      clock: `Cerca de 1 hora e 30 minutos após a decolagem`,
      title: `Pesado demais`,
      sit: `A aeronave ainda leva boa parte do combustível necessário para chegar a Sydney e está cerca de 50 toneladas acima do peso máximo de pouso. O cálculo de desempenho diz que, mesmo na pista mais longa de Changi, de cerca de 4.000 m, a margem para parar é de apenas uns 100 m. A velocidade no toque será muito maior que a normal.`,
      rep: [
        { f: `Cálculo de desempenho`, t: `No papel, dá para parar. Mas a margem é de uns 100 m. Algumas falhas não podem ser totalmente inseridas no cálculo.` },
        { f: `Controle de tráfego aéreo`, t: `A pista 20C está livre à espera de vocês. Os bombeiros ficarão a postos ao lado da pista.` },
        { f: `Estimativa de combustível`, t: `Se orbitarmos mais algumas horas queimando combustível, podemos chegar ao peso permitido. Seria mais seguro.`, why: `O combustível continuava vazando da asa esquerda, e o desequilíbrio entre os dois lados crescia. Mais sistemas podiam falhar. Voar por horas trazia perigos próprios, além do peso.` }
      ],
      inv: `Você verificou como os medidores de combustível estavam mudando. O vazamento na asa esquerda continua, e o desequilíbrio não para de crescer. Orbitar por horas será difícil.`,
      adv: {
        c: `Vamos pousar enquanto os números ainda nos dão margem. Quanto mais esperarmos, mais difícil fica ler o estado da aeronave.`,
        a: `Se reduzirmos a velocidade, a distância de parada encurta. O resto compensamos com perícia.`,
        d: `Ficar dentro do peso máximo de pouso é o caminho mais seguro. Em algumas horas, os números estarão dentro do limite.`
      },
      flawWhy: `Laplace só tentava cumprir um número: o limite de peso. Não levou em conta o perigo de o combustível continuar vazando e mais sistemas falharem enquanto a aeronave orbitava.`,
      opt: [
        { l: `Pousar pesado na pista mais longa`, d: `Faça a aproximação rápido, cerca de 50 toneladas acima do limite. Use os freios ao máximo para parar.`,
          ok: `A aeronave tocou o solo muito mais rápido que o normal. Com freio máximo, parou com cerca de 150 m de pista de sobra.`,
          ng: `O toque foi duro, e os freios esquentaram ao extremo. Mesmo assim, a aeronave parou na pista.` },
        { l: `Orbitar horas até baixar o peso`, d: `Pouse só depois que o peso estiver dentro do limite.`,
          ok: `O peso baixou. Mas, durante a órbita, o desequilíbrio de combustível cresceu, e a tripulação chegou perto do limite de suas forças.`,
          ng: `Um novo alerta surgiu durante a órbita. Com o combustível que vazou, a sua margem na verdade encolheu.`,
          tl: `A tripulação orbita por horas para chegar ao limite de peso e perde margem com o vazamento e o cansaço.` },
        { l: `Aproximar mais devagar que o cálculo`, d: `Reduza a velocidade para encurtar a distância de parada.`,
          ok: `A aeronave parou. Mas, durante a aproximação, o alerta de estol quase disparou.`,
          ng: `Lenta demais, a aeronave afundou, e o toque duro danificou o trem de pouso.`,
          tl: `A tripulação faz a aproximação devagar demais e chega perto de um estol.` }
      ],
      hist: `A tripulação optou por pousar pesada. A aeronave tocou a pista 20C muito mais rápido que o normal e parou com cerca de 150 m de pista restantes. Era cerca de duas horas após a decolagem.`,
      lesson: `Os números das regras são guias para manter a segurança num dia normal. Numa emergência, pese o perigo de esperar para cumprir as regras contra o perigo de agir além delas.`,
      histTl: `Pousou na pista mais longa com cerca de 50 toneladas a mais`
    },
    {
      clock: `Logo após o pouso`,
      title: `O motor que não para`,
      sit: `A aeronave parou. Mas o motor nº 1 (o motor externo da asa esquerda) continua funcionando mesmo após o comando de desligamento. Há combustível vazando da asa esquerda, e os freios estão extremamente quentes. Alguns pneus estouraram. Caminhões de bombeiros cercam a aeronave. Há 440 passageiros na cabine.`,
      rep: [
        { f: `Bombeiros`, t: `O vazamento de combustível é na asa esquerda. Estamos preocupados com o calor dos freios. Começamos a resfriar com espuma.` },
        { f: `Chefe de cabine`, t: `Os passageiros estão calmos. Usar as escorregadeiras de emergência, por si só, poderia ferir pessoas.` },
        { f: `Um passageiro`, t: `Antes que comece um incêndio, todos deveriam sair pelas escorregadeiras, por todas as portas ao mesmo tempo.`, why: `No lado esquerdo estavam o combustível vazando e o motor nº 1, ainda ligado. Abrir escorregadeiras ali poria os passageiros bem no meio do perigo. Evacuar por escorregadeiras também costuma causar ferimentos por si só.` }
      ],
      inv: `Você contatou os bombeiros para verificar a situação. Até agora não há fogo. O combustível vazando e o motor nº 1 estão do lado esquerdo. Dá para levar escadas até uma porta do lado direito.`,
      adv: {
        c: `Não há fogo. Manter os passageiros a bordo e descê-los pela escada do lado direito é o modo com menos feridos.`,
        a: `O combustível e os freios quentes estão logo ali. Devemos tirar todos por todas as portas. Cada segundo conta.`,
        d: `Se todos esperarem a bordo até o motor parar, a chance de um acidente lá fora é a menor possível.`
      },
      flawWhy: `Ares olhou apenas para a velocidade. Não percebeu que as escorregadeiras do lado esquerdo deixariam as pessoas bem ao lado do combustível vazando e do motor ligado, e que elas mesmas causam ferimentos.`,
      opt: [
        { l: `Evacuar pelas escorregadeiras`, d: `Tire todos da aeronave o mais rápido possível, por todas as portas, antes que comece um incêndio.`,
          ok: `Todos saíram em pouco tempo. Mas os passageiros do lado esquerdo correram junto ao combustível, e alguns se feriram nas escorregadeiras.`,
          ng: `Muitas pessoas se feriram nas escorregadeiras. No lado esquerdo, passageiros caíram bem ao lado do combustível vazando.`,
          tl: `Os passageiros evacuam pelas escorregadeiras de todas as portas, e alguns se ferem.` },
        { l: `Mantê-los a bordo e usar a escada`, d: `Não use as escorregadeiras. Com os bombeiros a postos, leve escadas a uma porta do lado direito, longe do vazamento, e desembarque os passageiros. Continue informando-os do que acontece.`,
          ok: `Os passageiros desceram pela escada do lado direito e foram de ônibus ao terminal. As 469 pessoas ficaram a salvo.`,
          ng: `Preparar a escada demorou, e os passageiros esperaram muito a bordo. A ansiedade se espalhou, mas ninguém se feriu.` },
        { l: `Esperar o motor nº 1 parar`, d: `Ninguém sai da aeronave até que a fonte do perigo desapareça.`,
          ok: `O perigo foi evitado. Mas os passageiros esperaram muito tempo na cabine apertada até o motor parar.`,
          ng: `Enquanto esperavam, o medo do combustível vazando e dos freios quentes se espalhou pela cabine.`,
          tl: `Os passageiros ficam a bordo por horas até o motor nº 1 parar.` }
      ],
      hist: `O comandante de Crespigny decidiu não fazer uma evacuação de emergência pelas escorregadeiras. Os passageiros deixaram a aeronave por escadas colocadas no lado direito. Consta que começaram a descer cerca de uma hora após o pouso. O comando de desligamento não conseguia chegar ao motor nº 1, e ele só parou horas depois do pouso, depois que os bombeiros despejaram nele enormes quantidades de água e espuma.`,
      lesson: `“Sair depressa” nem sempre é a escolha mais segura. Compare onde está o perigo com o perigo da própria fuga.`,
      histTl: `Todos saíram pela escada do lado direito, sem escorregadeiras`
    }
  ]
};

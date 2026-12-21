window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apollo 13`,
  sub: `A 320.000 km da Terra`,
  year: `Abril de 1970`,
  place: `Controle da Missão, Centro de Espaçonaves Tripuladas, Houston`,
  role: `Diretor de voo`,
  roleNote: `No lugar de Gene Kranz`,
  meters: [`Energia e suprimentos`, `Suporte de vida da tripulação`, `Trajetória de retorno`],
  intro: [
    `Em 11 de abril de 1970, a Apollo 13 foi lançada em uma missão para pousar na Lua.`,
    `A tripulação era de três homens: o comandante Jim Lovell, Fred Haise e Jack Swigert.`,
    `A Apollo 11 tinha pousado na Lua no ano anterior, e o interesse do público estava diminuindo. Poucas emissoras transmitiam as imagens.`,
    `Você é o diretor de voo que lidera a equipe no Controle da Missão, em Houston.`
  ],
  endings: [
    { title: `Um fracasso bem-sucedido`, text: `Os três voltaram vivos. Nunca pousaram na Lua, mas o Controle da Missão conseguiu um retorno que era quase impossível.` },
    { title: `De volta, por pouco`, text: `A tripulação conseguiu voltar. Mas quase não restou margem. Várias de suas decisões reduziram as chances de sobrevivência.` },
    { title: `Silêncio na linha`, text: `Depois da reentrada, nenhuma resposta chegou ao Controle da Missão.` }
  ],
  epilogue: `Na história real, a Apollo 13 amerissou no Pacífico Sul em 17 de abril, e os três tripulantes sobreviveram. O pouso na Lua foi perdido, mas a missão passou a ser chamada de “um fracasso bem-sucedido”. A causa do acidente foi a fiação ao redor de um aquecedor dentro de um tanque de oxigênio, danificada durante trabalhos antes do lançamento.`,
  turns: [
    {
      clock: `13 de abril, 21h08 (55 h 55 min de voo)`,
      title: `“Houston, tivemos um problema”`,
      sit: `A cerca de 320.000 km da Terra, com a Lua logo à frente, chega uma chamada da Apollo 13: “Houston, tivemos um problema.” Imediatamente, os indicadores do módulo de comando Odyssey começam a mostrar leituras anormais. O tanque de oxigênio 2 marca pressão zero. Duas das três células de combustível pararam.`,
      rep: [
        { f: `Elétrica e Ambiental (EECOM)`, t: `A pressão do tanque de oxigênio 2 está em zero. O tanque 1 continua caindo. As células de combustível 1 e 3 pararam.` },
        { f: `Instrumentação`, t: `Não é natural que tantas falhas apareçam ao mesmo tempo. O mais provável é que os próprios instrumentos tenham falhado.`, why: `No início, muitos no Controle da Missão suspeitaram de falha nos instrumentos. Mas o “gás escapando” que a tripulação viu era real, e um tanque de oxigênio tinha de fato estourado. Quando várias evidências independentes coincidem, a explicação de “instrumentos com defeito” deve ser a primeira a ser posta em dúvida.` },
        { f: `Comunicador da nave (CAPCOM)`, t: `Comandante Lovell: “Estamos vendo algo escapando pela janela. Algum tipo de gás está vazando para o espaço.”` }
      ],
      inv: `Você comparou as observações da própria tripulação, os registros de aceleração e vários medidores de pressão. Todos mudaram no mesmo instante. É um dano real, não uma falha de instrumentos.`,
      adv: {
        c: `Antes de procurar a causa, temos que garantir a sobrevivência da tripulação. Liguem o módulo lunar agora mesmo.`,
        a: `Não podemos jogar fora o pouso na Lua por causa de uma falha nos instrumentos. Mantenham a calma e continuem monitorando.`,
        d: `A fonte mais provável do vazamento é o sistema de células de combustível. Fechar as válvulas de reagentes vai testar isso.`
      },
      flawWhy: `Ares tomou o relatório de “falha nos instrumentos” como fato. Ignorou uma evidência independente: o que a tripulação viu com os próprios olhos.`,
      opt: [
        { l: `Tratar como falha de instrumentos e monitorar`, d: `Continue rumo à Lua como planejado até poder confirmar que as leituras anormais são reais.`,
          ok: `Os números pioraram mais devagar do que se temia. Mas um tempo precioso foi perdido.`,
          ng: `O oxigênio continuou se esvaindo. Quando alguém percebeu, a energia do módulo de comando estava quase no fim.`,
          tl: `O Controle da Missão conclui que é falha de instrumentos, e a reação atrasa muito.` },
        { l: `Fechar as válvulas de reagentes das células de combustível`, d: `Tente cortar a fonte do vazamento. Uma vez fechadas, as células de combustível nunca mais poderão ser usadas, e o pouso na Lua se torna impossível.`,
          ok: `Fechar as válvulas não parou o vazamento de oxigênio. Agora está claro que as células de combustível não eram a fonte. A seguir, o módulo lunar.`,
          ng: `Fechar as válvulas não parou o vazamento. Rastrear a causa levou tempo demais e consumiu a margem de energia.` },
        { l: `Ligar imediatamente o módulo lunar Aquarius`, d: `Deixe a causa para depois. Comece agora a preparar o módulo lunar como bote salva-vidas.`,
          ok: `O módulo lunar entrou em operação cedo, e houve tempo de sobra para transferir os dados de navegação do módulo de comando.`,
          ng: `Na pressa, etapas foram puladas, e parte do procedimento teve de ser refeita.`,
          tl: `Logo após a falha, o módulo lunar começa a ser ligado.` }
      ],
      hist: `No início, o Controle da Missão suspeitou de um problema nos instrumentos. Kranz disse à equipe: “Não vamos piorar as coisas tentando adivinhar”, e mandou confirmar a situação. As válvulas de reagentes das células de combustível foram fechadas para parar o vazamento, mas não funcionou, e nesse momento o pouso na Lua foi abandonado. A tripulação logo se mudou para o módulo lunar Aquarius.`,
      lesson: `Quando várias evidências independentes apontam na mesma direção, desconfie da esperança de que “são só os instrumentos”.`,
      histTl: `Um tanque de oxigênio estourou. Fechar as válvulas não parou o vazamento, e a tripulação se refugiou no módulo lunar.`
    },
    {
      clock: `13 de abril, 23h00 (57 horas de voo)`,
      title: `O caminho de volta`,
      sit: `Os três tripulantes se mudaram para o módulo lunar Aquarius. O módulo de comando Odyssey foi desligado para poupar as baterias para a reentrada. Agora a questão é como voltar para casa. Há dois planos. Um é um “retorno direto”: acionar o motor principal do módulo de comando (o motor SPS) para dar meia-volta antes de chegar à Lua. O outro é colocar a nave numa “trajetória de retorno livre” que contorna o lado oculto da Lua e volta à Terra.`,
      rep: [
        { f: `Dinâmica de voo (FIDO)`, t: `Um retorno direto anteciparia a amerissagem em cerca de um dia e meio.` },
        { f: `Propulsão`, t: `O motor principal está preso ao módulo de serviço, onde ocorreu a explosão. Não confirmamos se ele está danificado.` },
        { f: `Sala de Apoio de Engenharia`, t: `O sistema de pressão do motor principal mostra leituras normais. Acioná-lo não deve ser problema.`, why: `Ninguém conhecia a real extensão do dano ao módulo de serviço até ele ser descartado e fotografado pouco antes da reentrada. Um painel externo inteiro tinha sido arrancado. Acionar o motor poderia ter causado ainda mais danos.` }
      ],
      inv: `Alguns dos sensores ao redor do motor principal não estão enviando nenhum dado. As leituras normais vêm apenas dos sensores que ainda funcionam.`,
      adv: {
        c: `Não devemos apostar três vidas em um motor que pode estar danificado.`,
        a: `Precisamos trazê-los de volta à Terra o mais rápido possível. Um retorno direto poupa um dia e meio.`,
        d: `Com base no oxigênio e na energia restantes, um tempo de retorno menor dá a maior probabilidade de sobrevivência. O motor principal está com leituras normais.`
      },
      flawWhy: `O cálculo de Laplace supunha que o motor principal funcionaria normalmente. Ele tratou sensores que não enviavam dados como se indicassem “nenhum problema”.`,
      opt: [
        { l: `Usar o motor principal para um retorno direto`, d: `Volte à Terra pela rota mais rápida. Mas isso significa acionar o motor principal no módulo de serviço danificado.`,
          ok: `O motor principal aguentou. O retorno foi muito mais rápido, mas foi uma aposta em gelo muito fino.`,
          ng: `Logo após a ignição, o módulo de serviço tremeu violentamente e o motor desligou. A trajetória saiu muito do rumo.`,
          tl: `Tentam um retorno direto com o motor principal do módulo de serviço danificado.` },
        { l: `Contornar a Lua e corrigir o rumo com o motor do módulo lunar`, d: `Use o motor de descida do módulo lunar para voltar a uma trajetória de retorno livre. Depois de contornar o lado oculto da Lua, acione-o de novo (a queima PC+2) para acelerar o retorno.`,
          ok: `A queima do motor de descida funcionou. A segunda queima, após passar pelo lado oculto da Lua, antecipou a amerissagem em cerca de 10 horas.`,
          ng: `A queima funcionou, mas restou um pequeno erro na trajetória. Ele terá de ser corrigido depois.` },
        { l: `Entrar em órbita lunar e se reorganizar`, d: `Circule a Lua e use o tempo para elaborar um plano.`,
          ok: `A nave entrou em órbita, mas sair dela vai consumir combustível e energia preciosos.`,
          ng: `Não há combustível suficiente para sair da órbita lunar. A situação piorou.`,
          tl: `Entram em órbita lunar, mas não têm combustível para sair dela.` }
      ],
      hist: `Kranz decidiu não usar o motor principal, que poderia estar danificado. O motor de descida do módulo lunar recolocou a nave numa trajetória de retorno livre e, cerca de duas horas depois de passar pelo lado oculto da Lua, uma segunda queima (a queima PC+2) acelerou o retorno.`,
      lesson: `Saiba distinguir uma leitura “normal” que vem da confirmação real de que tudo está normal de outra que só significa que nenhum problema foi detectado.`,
      histTl: `Seguiu uma trajetória de retorno livre ao redor da Lua. A queima PC+2 encurtou o retorno.`
    },
    {
      clock: `14 de abril (80 horas de voo)`,
      title: `Racionando energia`,
      sit: `O módulo lunar Aquarius foi feito para duas pessoas por cerca de dois dias. Agora, três pessoas precisam viver nele por quase quatro dias. Não há nem de longe energia ou água de refrigeração suficientes. As baterias do módulo de comando são a única fonte de energia para a reentrada na atmosfera da Terra.`,
      rep: [
        { f: `Sistemas do módulo lunar (TELMU)`, t: `No ritmo atual, a energia acaba umas doze horas antes da amerissagem. Precisamos cortar o consumo drasticamente.` },
        { f: `Elétrica e Ambiental`, t: `As baterias do módulo de comando têm energia de sobra. Podemos passar um pouco para o módulo lunar e ainda ficar bem para a reentrada.`, why: `As baterias do módulo de comando mal davam para a reentrada. Na verdade, o necessário acabou sendo o oposto: um procedimento para recarregar as baterias do módulo de comando a partir do módulo lunar.` },
        { f: `Equipe médica`, t: `Se a cabine ficar fria demais, a resistência da tripulação vai cair e o discernimento deles vai sofrer.` }
      ],
      inv: `Você comparou o que resta nas baterias do módulo de comando com o que o procedimento de reentrada exige. Quase não há margem.`,
      adv: {
        c: `A resistência e o discernimento da tripulação também são recursos. Não podemos deixar o frio desgastá-los demais.`,
        a: `Se eles não conseguirem voltar, nada mais importa. Desliguem tudo o que não for necessário para sobreviver.`,
        d: `Se equilibrarmos a carga restante entre todas as fontes de energia, o tempo total de operação é maximizado.`
      },
      flawWhy: `Laplace otimizou a energia como uma simples “quantidade”. Deixou de fora a restrição de que as baterias do módulo de comando estavam reservadas para a reentrada e não podiam ser substituídas.`,
      opt: [
        { l: `Desligar todo sistema não essencial à sobrevivência`, d: `Desligue também o computador de navegação e os aquecedores. A cabine vai ficar gelada, mas a energia vai durar até o retorno.`,
          ok: `O consumo de energia caiu para cerca de um quinto do normal. A temperatura da cabine está em torno de 3 °C. A tripulação treme, mas resiste.`,
          ng: `Agora parece que a energia vai durar. Mas o frio e a falta de sono estão desgastando muito a tripulação.` },
        { l: `Poupar energia mantendo algum conforto`, d: `Deixe um mínimo de aquecedores ligados para proteger a resistência da tripulação.`,
          ok: `A tripulação ficou em boa forma, mas a margem de energia está perigosamente estreita.`,
          ng: `O consumo foi maior do que o calculado. Agora se prevê que a energia acabe antes da amerissagem.`,
          tl: `Alguns aquecedores ficam ligados, e prevê-se falta de energia.` },
        { l: `Passar energia das baterias do módulo de comando ao lunar`, d: `Divida a energia de sobra e dê um respiro ao módulo lunar.`,
          ok: `O módulo lunar agora tem alguma margem. Mas não resta energia suficiente para a reentrada.`,
          ng: `As baterias do módulo de comando caíram abaixo do nível necessário para a reentrada. A fase final do retorno está em perigo.`,
          tl: `A energia das baterias do módulo de comando é desviada, e sobra pouco para a reentrada.` }
      ],
      hist: `O Controle da Missão reduziu o consumo de energia do módulo lunar para cerca de um quinto do normal. A temperatura da cabine caiu para cerca de 3 °C, e a condensação congelou nas janelas. A tripulação quase não dormiu.`,
      lesson: `Primeiro identifique os recursos que não podem ser substituídos e não toque neles. Faça todos os outros ajustes depois disso.`,
      histTl: `Reduziu o consumo de energia para cerca de um quinto. A cabine caiu para cerca de 3 °C.`
    },
    {
      clock: `14 de abril (85 horas de voo)`,
      title: `Dióxido de carbono`,
      sit: `Agora o problema é o dióxido de carbono. O absorvente do módulo lunar (hidróxido de lítio) só basta para duas pessoas por dois dias. O nível está chegando ao perigo. O módulo de comando tem muitos cartuchos absorventes de reserva. Mas os cartuchos do módulo de comando são quadrados, e o sistema do módulo lunar só aceita redondos.`,
      rep: [
        { f: `Sistemas da tripulação`, t: `Nesse ritmo, o dióxido de carbono atingirá níveis perigosos em cerca de um dia.` },
        { f: `Engenharia`, t: `A bordo há sacos plásticos, fita adesiva, as capas de papelão do plano de voo, meias, mangueiras e assim por diante.` },
        { f: `Um membro da equipe médica`, t: `Elevar o limite permitido de dióxido de carbono não causará nenhum dano sério à saúde da tripulação.`, why: `Níveis mais altos de dióxido de carbono causam dor de cabeça, falhas de julgamento e confusão. Durante um retorno que exige trabalho manual e cálculos precisos, isso poderia ser fatal.` }
      ],
      inv: `Você consultou os dados de medicina aeroespacial. À medida que os níveis sobem, vêm dores de cabeça, falhas de julgamento e raciocínio turvo. É perigoso demais para uma tripulação prestes a fazer manobras precisas.`,
      adv: {
        c: `Reúnam em terra exatamente os mesmos itens que eles têm a bordo e deixem nossa equipe descobrir como montar alguma coisa.`,
        a: `Devemos encurtar o próprio problema. Reduzir o tempo de volta para casa.`,
        d: `Segundo os dados da equipe médica, elevar o limite traz pouco risco à saúde. E evita o risco de uma solução improvisada falhar.`
      },
      flawWhy: `Laplace colocou a declaração de um único membro da equipe médica direto no cálculo. Nunca a comparou com outros dados.`,
      opt: [
        { l: `Mandar montar um adaptador só com o que há a bordo`, d: `Reúna os mesmos itens em terra e peça aos engenheiros que descubram como ligar um cartucho quadrado ao sistema redondo. Transmita as etapas por rádio.`,
          ok: `Os engenheiros criaram um dispositivo chamado “caixa de correio”. Quando a tripulação o montou passo a passo, o nível de dióxido de carbono caiu rapidamente.`,
          ng: `A primeira tentativa falhou por causa de um vazamento de ar. Refazer custou tempo, mas no fim funcionou.` },
        { l: `Elevar o limite permitido e mandar aguentar`, d: `Evite o risco de uma solução falhar e faça a tripulação suportar níveis altos.`,
          ok: `A tripulação aguentou. Mas reclamou de dores de cabeça, e os erros de cálculo começaram a aumentar.`,
          ng: `O discernimento da tripulação caiu visivelmente, e houve um erro durante uma correção de rumo.`,
          tl: `O limite de dióxido de carbono é elevado, e o discernimento da tripulação sofre.` },
        { l: `Fazer uma queima não planejada para acelerar a volta`, d: `Encurte o tempo de volta para que o absorvente dure.`,
          ok: `O retorno chegou algumas horas antes. Mas gastou combustível e energia extras, e a trajetória saiu do rumo.`,
          ng: `Um erro na queima deixou o ângulo de reentrada raso demais. Agora há o risco de a nave ricochetear na atmosfera.`,
          tl: `É feita uma queima não planejada, e a trajetória de retorno sai do rumo.` }
      ],
      hist: `Usando apenas itens que também estavam a bordo, os engenheiros criaram a “caixa de correio”, que ligava os cartuchos quadrados ao sistema redondo. O Controle da Missão passou cerca de uma hora transmitindo as etapas para montá-la com sacos plásticos, papelão, fita adesiva e meias. O nível de dióxido de carbono começou a cair.`,
      lesson: `Quando você define suas restrições com precisão como “o que já está à mão”, a busca por uma solução fica mais clara. Recriar as mesmas condições em terra foi a chave.`,
      histTl: `Uma “caixa de correio” improvisada eliminou o dióxido de carbono`
    },
    {
      clock: `16 de abril (125 horas de voo)`,
      title: `O módulo de comando congelado`,
      sit: `Falta um dia para a reentrada. O gelado módulo de comando Odyssey precisa ser religado. Ninguém nunca reiniciou um módulo de comando depois de desligá-lo no espaço. O procedimento padrão de ativação exige mais energia do que resta nas baterias. E a umidade nos equipamentos pode causar curtos-circuitos.`,
      rep: [
        { f: `Equipe do simulador`, t: `O tripulante reserva Mattingly pode testar um novo procedimento de ativação no simulador em terra. Mas vai levar várias horas.` },
        { f: `Elétrica e Ambiental`, t: `Há risco de curto-circuito por condensação. Mas a maior parte dos equipamentos é à prova de umidade.` },
        { f: `Planejamento de voo`, t: `Enxugar um pouco o procedimento padrão será mais que suficiente. Não é preciso refazê-lo do zero.`, why: `O procedimento padrão de ativação foi escrito supondo que havia energia de sobra. Sem verificar uma a uma cada etapa a cortar, ninguém poderia saber onde a energia acabaria.` }
      ],
      inv: `Você somou a energia usada em cada etapa do procedimento padrão. Enxugá-lo um pouco não basta. As baterias acabariam antes da reentrada.`,
      adv: {
        c: `A tripulação está exausta. Deixem que descansem agora e façam toda a ativação no último momento.`,
        a: `Não há tempo. Enxugar o procedimento padrão será suficiente.`,
        d: `Não podemos estimar a probabilidade de falha de um procedimento não testado. Ele deve ser verificado no simulador.`
      },
      flawWhy: `Minerva pôs a preocupação com a tripulação em primeiro lugar e deixou passar o maior risco: uma tripulação exausta executando um procedimento não testado, com uma única chance de acertar.`,
      opt: [
        { l: `Enviar um novo procedimento verificado no simulador`, d: `Mattingly testa em terra cada etapa de um novo procedimento de ativação. Leva tempo, mas você só o envia depois de confirmar que cabe no orçamento de energia.`,
          ok: `O novo procedimento ficou dentro do orçamento de energia. O módulo de comando Odyssey voltou à vida, e seus indicadores se acenderam de novo.`,
          ng: `O procedimento funcionou, mas verificá-lo levou muito tempo, e a tripulação nunca conseguiu descansar.` },
        { l: `Enxugar o procedimento padrão e ativar cedo`, d: `Confie na experiência para cortar etapas desnecessárias e ative já.`,
          ok: `A ativação funcionou. Mas quase não resta energia. A reentrada será na base da oração.`,
          ng: `A energia faltou no meio da ativação, e configurar o computador de navegação foi uma luta.`,
          tl: `O módulo de comando é ativado com um procedimento encurtado. A pouca energia põe a reentrada em risco.` },
        { l: `Esperar até o último momento e ativar tudo de uma vez`, d: `Deixe a tripulação descansar e faça a ativação completa pouco antes da reentrada.`,
          ok: `A tripulação descansou um pouco. Mas não houve tempo para pegar erros no procedimento, e a reentrada foi angustiante.`,
          ng: `A ativação demorou mais do que o esperado, e os preparativos para a reentrada podem não terminar a tempo.`,
          tl: `A ativação do módulo de comando fica para o último minuto, e os preparativos atrasam.` }
      ],
      hist: `O tripulante reserva Ken Mattingly e outros testaram passo a passo um novo procedimento de ativação no simulador em terra. Ele ficou dentro do orçamento de energia, e o módulo de comando foi ativado com segurança. Em 17 de abril, a Odyssey amerissou no Pacífico Sul, e os três tripulantes sobreviveram.`,
      lesson: `Quanto menos tempo você tem, maior a tentação de cortar o tempo de verificação. Mas um procedimento que só pode ser tentado uma vez é justamente o que mais vale a pena testar antes.`,
      histTl: `Ativou o módulo de comando com um procedimento verificado. Amerissou no Pacífico Sul com os três vivos.`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `O giro que não parava`,
  year: `Março de 1966`,
  place: `Órbita da Terra, a bordo da Gemini 8`,
  role: `Comandante da Gemini 8`,
  roleNote: `No lugar de Neil Armstrong (com David Scott a bordo)`,
  meters: [`Segurança da tripulação`, `Controle da nave`, `Resultados da missão`],
  intro: [
    `Março de 1966. Rumo aos pousos lunares do programa Apollo, os Estados Unidos testam novas técnicas com a nave Gemini, de dois tripulantes.`,
    `Para chegar à Lua, duas naves precisam se unir no espaço. Isso se chama acoplagem. Ninguém fez isso ainda.`,
    `Em 16 de março, um veículo-alvo Agena não tripulado foi lançado primeiro. Cerca de 1 hora e 40 minutos depois, a Gemini 8 o seguiu até a órbita.`,
    `Você é o comandante Neil Armstrong. No assento ao lado está o seu piloto, David Scott.`
  ],
  endings: [
    { title: `Os dois voltam para casa`, text: `O giro parou, e vocês dois esperaram em segurança no mar pelo resgate. A missão acabou antes do tempo, mas você nunca errou a ordem das prioridades.` },
    { title: `Em casa, por um triz`, text: `Os dois voltaram. Mas atrasos e dúvidas levaram vocês várias vezes perto do limite.` },
    { title: `Ainda girando`, text: `O meio de parar o giro chegou tarde demais.` }
  ],
  epilogue: `Na história real, Armstrong e Scott voltaram em segurança. A Gemini 8 realizou a primeira acoplagem no espaço, mas o voo planejado de três dias foi encurtado após cerca de 10 horas e 40 minutos. Acredita-se que a causa da falha tenha sido um curto-circuito no sistema do propulsor nº 8. Três anos depois, Armstrong pisou na Lua como comandante da Apollo 11. Scott voou depois na Apollo 9 e na Apollo 15.`,
  turns: [
    {
      clock: `16 de março, cerca de 6 horas após o lançamento`,
      title: `A primeira acoplagem`,
      sit: `A Gemini 8 alcançou o veículo-alvo Agena não tripulado, que já estava em órbita. Ele está a uma curta distância. Nunca duas naves se uniram no espaço. O controle em terra autorizou a acoplagem. Mais tarde no voo, Scott deve fazer uma caminhada espacial.`,
      rep: [
        { f: `Estado do Agena`, t: `O Agena mantém uma atitude estável. As verificações feitas de terra não acharam problemas importantes.` },
        { f: `Plano de voo`, t: `Acople devagar. Bater com força pode danificar o anel de acoplagem.` },
        { f: `Oficial de propelente`, t: `Há muito combustível no OAMS. Se você se aproximar rápido e poupar tempo, o resto do cronograma fica mais fácil.`, why: `Aproximar-se rápido podia danificar o anel de acoplagem ou tirar a nave de posição numa colisão. O combustível de sobra era para o imprevisto. De fato, o problema que veio depois drenou pesadamente o combustível do OAMS.` }
      ],
      inv: `Você voou ao lado do Agena e o inspecionou. O anel de acoplagem está intacto, e a atitude está estável. Uma aproximação lenta deve dar certo.`,
      adv: {
        c: `É a primeira vez. Hoje poderíamos parar no voo lado a lado e deixar a acoplagem para outra ocasião.`,
        a: `Não podemos desperdiçar combustível nem tempo. Vá direto e acople. O cronograma está apertado.`,
        d: `Inspecionar primeiro e depois acoplar devagar dá o melhor equilíbrio entre chance de sucesso e gasto de combustível.`
      },
      flawWhy: `Ares só olhou o cronograma à sua frente. Apressar a primeira acoplagem arrisca danificar o anel e queima combustível que pode ser necessário numa emergência.`,
      opt: [
        { l: `Inspecionar e acoplar devagar`, d: `Passe algum tempo perto do Agena verificando seu estado e atitude. Depois aproxime-se devagar e acople.`,
          ok: `O nariz deslizou para dentro do anel de acoplagem do Agena, e os dois veículos se travaram. Foi a primeira acoplagem no espaço. Houve aplausos no Controle da Missão.`,
          ng: `A acoplagem deu certo. Mas o alinhamento demorou mais do que você esperava.` },
        { l: `Acoplar já para poupar tempo`, d: `Reduza as verificações ao mínimo e vá direto.`,
          ok: `Você acoplou. Mas bateu com força, e está preocupado com o anel de acoplagem.`,
          ng: `Você veio rápido demais e ricocheteou no anel. Gastou combustível para voltar à posição.`,
          tl: `Uma acoplagem apressada e sem verificações danifica o anel e desperdiça combustível.` },
        { l: `Só praticar o voo lado a lado`, d: `Não force uma primeira tentativa. Apenas teste o voo em formação.`,
          ok: `Vocês voaram lado a lado com segurança. Mas o maior objetivo, a acoplagem, não foi alcançado.`,
          ng: `O voo terminou só com a formação, e o controle em terra se preocupou com o atraso no cronograma.`,
          tl: `A acoplagem é deixada de lado, e a primeira união de naves no espaço é adiada.` }
      ],
      hist: `Armstrong voou um tempo ao lado do Agena e o inspecionou. Cerca de seis horas e meia após o lançamento, aproximou-se devagar e acoplou. Foi a primeira vez que duas naves se acoplaram no espaço.`,
      lesson: `Quanto mais nova for uma tarefa, mais você deve duvidar das razões para ter pressa. A margem que você guarda importa mais depois do que os minutos que poupa.`,
      histTl: `Realizou a primeira acoplagem no espaço`
    },
    {
      clock: `Cerca de 30 minutos após a acoplagem`,
      title: `A nave começa a girar`,
      sit: `Ainda acoplada ao Agena, a nave começou a rolar devagar. Vocês estão sem contato com as estações em terra. Quando você usa o OAMS (Sistema de Manobra e Atitude Orbital) para corrigir, a rolagem recomeça um pouco depois. Após a acoplagem, o controle em terra havia dito, em essência: “Se os controles do Agena derem problema, desliguem-nos e voem com a Gemini.”`,
      rep: [
        { f: `Indicador de atitude`, t: `A rolagem volta toda vez que você a para. Está ficando um pouco mais rápida.` },
        { f: `Comunicações`, t: `Vocês estão fora do alcance de terra. Não podem receber orientação até passar sobre a próxima estação.` },
        { f: `Primeira impressão`, t: `O sistema de comando do Agena enlouqueceu. Se não desacoplarmos agora, ele vai arremessar a nave inteira.`, why: `Naquele momento, não havia prova de que o Agena fosse a causa. A verdadeira causa era um propulsor da Gemini. Desacoplar às pressas girando, sem saber a causa, também arriscava uma colisão entre os dois veículos.` }
      ],
      inv: `Você verificou o painel de estado do Agena. Não há sinal claro de que o Agena esteja respondendo a comandos. Ainda não dá para saber qual veículo é a causa.`,
      adv: {
        c: `Primeiro, faça o que a terra disse e desligue os controles do Agena. Só desacople depois de sabermos a causa.`,
        a: `Cale o Agena e segure-o com os controles da Gemini. Quem manda somos nós.`,
        d: `Havia preocupações com o sistema de controle do Agena antes do voo. Como o Agena é a causa mais provável, o melhor é desacoplar agora.`
      },
      flawWhy: `Laplace confundiu “havia preocupações antes do voo” com “a probabilidade de ser a causa”. Pular as verificações significa uma grande perda se o palpite estiver errado.`,
      opt: [
        { l: `Desligar o Agena e recuperar com a Gemini`, d: `Como a terra aconselhou, desligue o controle de atitude do Agena. Use o OAMS da Gemini para anular a rolagem.`,
          ok: `Quando você desligou os controles do Agena, a rolagem começou a diminuir. Mas, depois de um tempo, recomeçou.`,
          ng: `Mesmo com o Agena desligado, a rolagem não para. Só o combustível do OAMS continua caindo.` },
        { l: `Desacoplar do Agena já`, d: `Trate o Agena como a causa e afaste-se o mais rápido possível.`,
          ok: `Você desacoplou em segurança. Mas ainda não sabe a causa, e a rolagem continua.`,
          ng: `Ao desacoplar girando, os dois veículos quase se tocaram. A rolagem ficou ainda mais rápida.`,
          tl: `A tripulação desacopla do Agena girando, com a causa ainda desconhecida.` },
        { l: `Esperar até falar com a terra`, d: `Não há orientação fora de alcance. Aguente com os controles até a próxima estação.`,
          ok: `Você conseguiu manter a atitude até se aproximar da próxima estação. Mas gastou muito combustível.`,
          ng: `Enquanto você esperava, a rolagem ficou mais rápida e o combustível continuou caindo.`,
          tl: `A rolagem acelera enquanto a tripulação espera instruções de terra.` }
      ],
      hist: `A tripulação desligou o controle de atitude do Agena e tentou estabilizar a nave com o OAMS da Gemini. A rolagem diminuiu por um momento, mas logo voltou a crescer.`,
      lesson: `Um aviso antecipado ajuda a decidir do que suspeitar primeiro. Mas, sozinho, não decide qual é a causa.`,
      histTl: `Desligou o Agena e tentou recuperar com a Gemini`
    },
    {
      clock: `Alguns minutos depois do início da rolagem`,
      title: `Desacoplar ou não?`,
      sit: `A rolagem não para. Os dois veículos acoplados estão sendo sacudidos, forçando o anel de acoplagem. O Agena carrega uma grande carga de combustível. Se ele se romper, ninguém sabe o que pode acontecer. Então você percebe que o combustível do OAMS da Gemini caiu para cerca de 30 por cento.`,
      rep: [
        { f: `Medidor do OAMS`, t: `Restam cerca de 30 por cento. Está caindo muito mais rápido que o previsto.` },
        { f: `Anel de acoplagem`, t: `As forças do giro podem danificar o anel ou a nave.` },
        { f: `Orientação de terra`, t: `Há preocupações com os controles do Agena. A causa deve ser o Agena. Desacople e a rolagem vai parar.`, why: `O jeito como o combustível caía mostrava que um propulsor da Gemini ainda estava disparando. A causa era o propulsor nº 8 da Gemini, travado aberto. Depois de desacoplar, a Gemini ficou mais leve e passou a girar ainda mais rápido.` }
      ],
      inv: `Com os controles do Agena ainda desligados, você observou o combustível. Só o da Gemini continua caindo. A causa está muito provavelmente na Gemini.`,
      adv: {
        c: `Devemos nos afastar antes que a nave se quebre. O Agena está cheio de combustível. Ganhar distância é o mais seguro.`,
        a: `Religue os controles do Agena e use os dois para forçar a rolagem a parar.`,
        d: `O gasto de combustível aponta para propulsores disparando na Gemini. Fique acoplado, desligue os nossos propulsores e verifique.`
      },
      flawWhy: `Minerva achou que afastar-se seria seguro. Mas as leituras de combustível mostravam que a causa era a própria Gemini. Desacoplar com o problema ainda a bordo não pararia a rolagem.`,
      opt: [
        { l: `Desacoplar e recuar do Agena`, d: `Afaste-se do Agena antes que a estrutura ceda.`,
          ok: `A desacoplagem funcionou, e os dois veículos não colidiram. Mas a Gemini agora estava mais leve e passou a girar ainda mais rápido.`,
          ng: `Logo depois de recuar, o giro acelerou de repente. Os instrumentos estão ficando difíceis de ler.` },
        { l: `Ficar acoplado e desligar o OAMS`, d: `Corte a energia dos propulsores da Gemini. Veja se a força que causa a rolagem desaparece.`,
          ok: `Com o OAMS desligado, a força que causava a rolagem sumiu. Você descobriu que a causa estava na Gemini, e os dois veículos foram se estabilizando.`,
          ng: `Com o OAMS desligado, a rolagem diminuiu. Mas o anel de acoplagem já havia sofrido muito esforço.`,
          tl: `O OAMS é desligado, revelando que a causa está na Gemini. A rolagem cede ainda acoplada.` },
        { l: `Religar o Agena e usar os dois`, d: `Use também o controle de atitude do Agena e anule a rolagem com os dois veículos.`,
          ok: `A rolagem diminuiu por um momento. Mas a causa continua lá, e o combustível segue caindo.`,
          ng: `Os dois sistemas de controle brigaram entre si, e a rolagem ficou ainda mais errática.`,
          tl: `A tripulação religa o Agena para forçar a rolagem a parar e fica sem combustível.` }
      ],
      hist: `Temendo que o giro despedaçasse a nave, Armstrong e Scott desacoplaram do Agena. Mas a Gemini agora estava mais leve, e o giro ficou ainda mais rápido.`,
      lesson: `Antes de se afastar de um perigo, certifique-se de saber onde o perigo está. Às vezes a pista está na velocidade com que um medidor cai.`,
      histTl: `Desacoplou do Agena. O giro ficou ainda mais rápido.`
    },
    {
      clock: `Logo após a desacoplagem`,
      title: `Uma volta por segundo`,
      sit: `A Gemini agora gira a quase uma volta por segundo. Sua visão está embaçando, e os instrumentos estão ficando impossíveis de ler. Se isso continuar, você pode desmaiar. O contato voltou por meio de um navio de rastreamento, e Scott informa: “Estamos com problemas sérios aqui.” A ferramenta ao alcance é o RCS (Sistema de Controle de Reentrada), feito para a reentrada. Mas, pelas regras, uma vez usado o RCS, a missão deve terminar e a tripulação deve voltar para casa o quanto antes.`,
      rep: [
        { f: `Indicador de giro`, t: `O giro está perto de uma volta por segundo. Continua acelerando.` },
        { f: `RCS`, t: `Os dois anéis de propulsores de reentrada ainda não foram usados. O combustível está cheio.` },
        { f: `Premissas do treinamento`, t: `Mesmo que um propulsor trave aberto, o resto do OAMS pode compensá-lo. Continue trabalhando no controle manual e você consegue parar.`, why: `O propulsor nº 8 travado continuava disparando, e restava pouco combustível no OAMS. O giro havia chegado a quase uma volta por segundo, além do ponto em que o controle manual podia compensá-lo.` }
      ],
      inv: `Você conferiu o medidor de combustível do OAMS. Resta muito pouco, e o giro não diminui nem com o controle manual todo de um lado. Já é tarde para parar o giro com o OAMS.`,
      adv: {
        c: `Use o que é certo enquanto os dois ainda estão conscientes. Não há problema em abrir mão da missão.`,
        a: `Se acharmos o propulsor defeituoso, podemos manter a missão. Desligue-os um por um.`,
        d: `Usar o RCS encerra a missão pelas regras. A chance esperada de continuar a missão é maior se você aguentar com o OAMS.`
      },
      flawWhy: `O único objetivo de Laplace era manter a missão. Deixou de fora a variável mais pesada de todas: a chance de a tripulação desmaiar.`,
      opt: [
        { l: `Desligar o OAMS e usar o RCS`, d: `Corte a energia do OAMS e ligue os propulsores de reentrada do RCS. Aceite que a missão vai acabar.`,
          ok: `Com o RCS ligado, o giro foi diminuindo pouco a pouco e parou. Testando os propulsores do OAMS um a um, você descobriu que o nº 8 estava travado disparando.`,
          ng: `O giro parou. Mas você usou uma grande parte do combustível do RCS.` },
        { l: `Aguentar com os controles do OAMS`, d: `Usar o RCS encerra a missão. Continue lutando contra o giro com o OAMS.`,
          ok: `O giro diminuiu um pouco. Mas o combustível do OAMS está quase no fim.`,
          ng: `Tudo está escurecendo. Você já não enxerga os interruptores à sua frente.`,
          tl: `Aguentando com o OAMS, o giro acelera e a tripulação quase desmaia.` },
        { l: `Desligar um a um para achar o defeito`, d: `Descubra qual propulsor está travado disparando e desligue só ele.`,
          ok: `Por sorte, você achou cedo o propulsor nº 8. Parou o giro sem usar o RCS.`,
          ng: `Enquanto você procurava o interruptor, o giro ficou ainda mais rápido, e você começou a perder a consciência.`,
          tl: `A tripulação procura o propulsor defeituoso girando e perde um tempo precioso.` }
      ],
      hist: `Armstrong desligou o OAMS e ligou os propulsores de reentrada do RCS para parar o giro. Depois testou os propulsores do OAMS um a um e descobriu que o nº 8 não havia parado de disparar. No ponto mais rápido do giro, conta-se que os dois estiveram perto de desmaiar.`,
      lesson: `Usar a ferramenta que salva vidas pode custar outro objetivo. Mesmo assim, mantenha as prioridades na ordem certa.`,
      histTl: `Parou o giro com o RCS e achou a falha no propulsor nº 8`
    },
    {
      clock: `Depois que o giro parou`,
      title: `Voltando mais cedo`,
      sit: `O giro parou. Mas boa parte do combustível do RCS se foi. As regras da missão dizem que, uma vez usado o RCS, a tripulação deve voltar o quanto antes. O plano era um voo de três dias, com a caminhada espacial de Scott ainda por fazer. Se você descer agora, pousará na área de resgate alternativa no Pacífico ocidental, e não na área principal no Atlântico.`,
      rep: [
        { f: `Controle da Missão`, t: `Confirmamos que o RCS foi usado. Segundo as regras, estamos preparando um retorno antecipado.` },
        { f: `Forças de resgate`, t: `Podemos enviar navios e aviões à área alternativa no Pacífico ocidental. Mas vai demorar mais do que na área principal.` },
        { f: `Planejador da caminhada espacial`, t: `Ainda há bastante combustível no RCS. Voe mais um pouco, faça a caminhada espacial e depois desça.`, why: `O RCS era a tábua de salvação para manter a atitude na reentrada. Grande parte do combustível se fora, e o OAMS havia falhado. Continuar voando sem reserva poderia ter levado a uma reentrada fracassada.` }
      ],
      inv: `Você conferiu o combustível do RCS com o Controle da Missão. É suficiente para a reentrada, mas quase não sobra nada. A causa da falha do OAMS ainda é desconhecida.`,
      adv: {
        c: `É exatamente para isso que existem as regras. Vamos descer agora.`,
        a: `Sabemos onde está a falha. Seria um desperdício desistir da caminhada espacial depois de chegar tão longe.`,
        d: `O resgate é mais confiável na área principal. Voe mais um pouco e pouse no Atlântico para reduzir o risco do resgate.`
      },
      flawWhy: `Ares não queria perder os resultados da missão. Deu pouca importância ao fato de o combustível do RCS para a reentrada estar baixo e o OAMS continuar com defeito.`,
      opt: [
        { l: `Seguir as regras e descer no Pacífico`, d: `Encerre a missão e reentre rumo à área de resgate alternativa na próxima oportunidade.`,
          ok: `A reentrada foi segura. Um avião de resgate sobrevoou a nave flutuante, e nadadores prenderam um colar de flutuação. Cerca de três horas depois, um contratorpedeiro recolheu os dois.`,
          ng: `O resgate demorou muito, e vocês dois esperaram, balançando nas ondas. Mas estavam a salvo.` },
        { l: `Voar até poder pousar no Atlântico`, d: `Mire a área de resgate principal, onde as forças de resgate estão prontas.`,
          ok: `Vocês pousaram em segurança no Atlântico. Mas seguir voando com uma falha a bordo manteve a terra em tensão por horas.`,
          ng: `Com o voo prolongado, o combustível do RCS caiu ainda mais. Quase não restou margem para a reentrada.`,
          tl: `A tripulação dispensa a área alternativa e segue voando com a falha a bordo.` },
        { l: `Isolar o defeito e fazer a caminhada`, d: `Você sabe qual propulsor falhou. Cumpra o máximo possível do plano restante.`,
          ok: `A caminhada espacial foi curta. Mas o Controle da Missão se opôs com força à quebra das regras.`,
          ng: `A atitude da nave se desviou durante a caminhada espacial. O combustível do RCS caiu a mal o suficiente para a reentrada.`,
          tl: `A tripulação segue com pouco combustível no RCS e força a caminhada espacial.` }
      ],
      hist: `O Controle da Missão decidiu pelo retorno antecipado. Cerca de 10 horas e 40 minutos após o lançamento, a Gemini 8 amerissou no Pacífico ocidental, a leste de Okinawa. Cerca de três horas depois, o contratorpedeiro USS Leonard F. Mason recolheu os dois. O voo planejado de três dias e a caminhada espacial foram cancelados.`,
      lesson: `Regras são decisões pensadas em tempos de calma. Logo depois do caos é quando mais vale a pena confiar nelas.`,
      histTl: `Voltou mais cedo pelas regras e amerissou no Pacífico ocidental`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `Acidente de Three Mile Island`,
  sub: `A válvula que deveria ter fechado`,
  year: `Março de 1979`,
  place: `Usina Nuclear de Three Mile Island, Unidade 2, Pensilvânia, EUA`,
  role: `Supervisor de turno da Unidade 2`,
  roleNote: `No lugar dos operadores de plantão. Depois, no lugar do governador Thornburgh e da Comissão Reguladora Nuclear (NRC)`,
  meters: [`Segurança do núcleo`, `Segurança pública`, `Confiança na informação`],
  intro: [
    `28 de março de 1979, 4h. Uma ilha no rio Susquehanna, perto de Harrisburg, a capital da Pensilvânia.`,
    `A Unidade 2 da usina de Three Mile Island é um reator de água pressurizada. Ela entrou em operação comercial há apenas cerca de três meses.`,
    `Na sala de controle, os operadores do turno da noite observam os instrumentos.`,
    `Você é o supervisor de turno da Unidade 2. A noite tranquila está prestes a ser despedaçada.`
  ],
  endings: [
    { title: `O pior foi evitado`, text: `O núcleo foi danificado, mas o edifício de contenção resistiu. Mesmo no caos, decisão após decisão, você protegeu as pessoas ao redor da usina.` },
    { title: `Confiança abalada`, text: `Uma grande liberação foi evitada. Mas o núcleo ficou gravemente danificado, e o medo e a desconfiança do público duraram anos.` },
    { title: `Fora de controle`, text: `Decisão após decisão, você expôs o núcleo e as pessoas ao redor a um perigo ainda maior.` }
  ],
  epilogue: `Na história real, cerca de metade do núcleo da Unidade 2 derreteu, mas o edifício de contenção não falhou, e o material radioativo que escapou foi limitado. Investigações oficiais, entre elas a da Comissão Presidencial (a Comissão Kemeny), concluíram que a dose média recebida pelas pessoas perto da usina foi muito pequena e que poucos efeitos à saúde eram esperados, se é que haveria algum. Estudos epidemiológicos posteriores não encontraram um aumento claro de câncer causado pelo acidente, embora alguns estudos tenham defendido o contrário. A comissão apontou o forte estresse mental sofrido pelos moradores como o maior efeito sobre a saúde. O acidente levou a grandes mudanças no treinamento de operadores, no projeto das salas de controle e no planejamento de emergência. A Unidade 2 nunca mais voltou a operar.`,
  turns: [
    {
      clock: `28 de março, por volta das 4h`,
      title: `As bombas de água de alimentação param`,
      sit: `As bombas principais de água de alimentação, no prédio da turbina, pararam. Sem água chegando aos geradores de vapor, a turbina desarmou. A pressão no refrigerante primário subiu, e a válvula de alívio operada por piloto do pressurizador abriu automaticamente. Instantes depois, o reator desligou automaticamente. Quando a pressão cair, a válvula de alívio deve fechar sozinha. A luz indicadora no painel de controle mostra “fechada”.`,
      rep: [
        { f: `Água de alimentação de emergência`, t: `As bombas de água de alimentação de emergência partiram. Mas nenhuma água está chegando aos geradores de vapor.` },
        { f: `Termômetro de saída da válvula`, t: `O tubo depois da válvula de alívio continua quente. Mas essa válvula já vazava um pouco havia algum tempo.` },
        { f: `Luz indicadora do painel`, t: `Válvula de alívio: fechada.`, why: `Essa luz só mostrava que um “comando” para fechar a válvula tinha sido enviado. Ela não media a posição real da válvula. Na verdade, a válvula estava travada aberta, e o refrigerante primário continuava saindo sem parar.` }
      ],
      inv: `Você verificou a temperatura depois da válvula de alívio e a pressão no tanque que recolhe a descarga dela. A temperatura continua alta e não cai. A pressão do tanque também está subindo. A válvula pode não ter fechado.`,
      adv: {
        c: `Me incomoda que o tubo depois de uma válvula fechada continue quente. Fechar a válvula de bloqueio nos custaria muito pouco.`,
        a: `Recuperar a água de alimentação perdida vem primeiro. Vamos restabelecer a água de alimentação de emergência.`,
        d: `A luz diz “fechada”. A temperatura depois da válvula pode ser explicada pelo vazamento antigo. Confiar no indicador é a escolha racional.`
      },
      flawWhy: `Laplace tratou a luz indicadora como se ela mostrasse a posição real da válvula. Ele nunca verificou o que a luz media e descartou a temperatura contraditória como “o vazamento antigo”.`,
      opt: [
        { l: `Confiar no indicador e cuidar dos outros problemas`, d: `Presumir que a válvula de alívio fechou e passar para os outros problemas, como a água de alimentação de emergência.`,
          ok: `Você percebeu que as válvulas da água de alimentação de emergência tinham ficado fechadas e as abriu. A água voltou a chegar aos geradores de vapor. Mas a verificação da válvula de alívio foi adiada.`,
          ng: `Enquanto você confiava no indicador, o refrigerante primário continuava saindo pela válvula aberta.` },
        { l: `Checar a temperatura e fechar a válvula de bloqueio`, d: `O indicador e a temperatura não batem. Por segurança, feche a válvula de bloqueio antes da válvula de alívio.`,
          ok: `Quando você fechou a válvula de bloqueio, a pressão parou de cair. A perda de refrigerante foi contida cedo.`,
          ng: `Levou um pouco de tempo para fechar a válvula de bloqueio. Mesmo assim, o vazamento foi contido cedo.`,
          tl: `A válvula de alívio travada aberta é descoberta cedo e a válvula de bloqueio é fechada. A perda de refrigerante para.` },
        { l: `O reator desligou. Continuar observando`, d: `O reator desligou automaticamente. Não se precipite. Fique de olho nos instrumentos.`,
          ok: `Os instrumentos pareciam calmos. Mas o refrigerante estava sendo perdido o tempo todo.`,
          ng: `Enquanto as verificações eram adiadas, o refrigerante primário continuava saindo.`,
          tl: `As verificações são adiadas, e o refrigerante continua saindo.` }
      ],
      hist: `Os operadores confiaram na luz indicadora e acreditaram que a válvula de alívio tinha fechado. Notaram que o tubo depois da válvula estava quente, mas atribuíram isso ao vazamento antigo. Cerca de oito minutos depois, perceberam que as válvulas da água de alimentação de emergência tinham ficado fechadas e as abriram. A válvula de alívio continuou aberta, e o refrigerante primário continuou saindo.`,
      lesson: `Saiba o que um indicador realmente mostra. “Um comando para fechar foi enviado” não é o mesmo que “fechou”.`,
      histTl: `Confiaram na luz indicadora e não perceberam a válvula de alívio travada aberta`
    },
    {
      clock: `Pouco depois das 4h`,
      title: `O nível do pressurizador`,
      sit: `Com a pressão do refrigerante primário caindo, a injeção de alta pressão do sistema de resfriamento de emergência do núcleo começou automaticamente. Mas o medidor de nível do pressurizador continua subindo e está quase no máximo. Os operadores foram rigorosamente treinados para impedir que o pressurizador se encha totalmente de água, o que se chama de “ficar sólido”. Se ficar sólido, perde-se o controle da pressão e a tubulação pode ser danificada.`,
      rep: [
        { f: `Manômetro do sistema primário`, t: `A pressão continua caindo. Se houvesse mais água, a pressão não deveria estar caindo.` },
        { f: `Termômetro do sistema primário`, t: `O refrigerante primário está se aproximando do ponto de ebulição para essa pressão.` },
        { f: `Medidor de nível do pressurizador`, t: `O nível continua subindo. Há bastante água no sistema primário. Se a injeção não for reduzida, ele vai ficar sólido.`, why: `O nível subiu porque o refrigerante estava fervendo perto do núcleo, e as bolhas de vapor empurravam a água para dentro do pressurizador. A água ainda estava sendo perdida pela válvula de alívio aberta. O medidor de nível não mostrava quanta água havia de fato no núcleo.` }
      ],
      inv: `Você comparou a pressão e a temperatura. O refrigerante primário está perto do ponto de ebulição para essa pressão. Pode estar havendo ebulição perto do núcleo. O nível subindo não significa necessariamente mais água.`,
      adv: {
        c: `O medidor de nível e o manômetro não batem. Quando não batem, devemos pender para manter o núcleo resfriado.`,
        a: `Se ficar sólido, perdemos o controle. Reduza a injeção, exatamente como fomos treinados.`,
        d: `Dividir a diferença entre os dois instrumentos minimiza o erro. Corte a injeção pela metade.`
      },
      flawWhy: `Ares só viu o perigo que tinha sido treinado para temer. Ele descartou, sem verificar, a contradição de que o medidor de nível e o manômetro se moviam em direções opostas.`,
      opt: [
        { l: `Reduzir a injeção de alta pressão para não ficar sólido`, d: `Como no treinamento, dar prioridade máxima a impedir que o pressurizador se encha.`,
          ok: `O nível do pressurizador subiu mais devagar. Mas a água no núcleo continuou caindo lentamente.`,
          ng: `Com a injeção reduzida, não chegava água suficiente ao núcleo.` },
        { l: `Manter a injeção de alta pressão no máximo`, d: `Confiar mais na pressão e na temperatura do que no medidor de nível. Aceitar o risco de ficar sólido e manter a água fluindo para o núcleo.`,
          ok: `O pressurizador chegou perto do máximo, mas o núcleo continuou coberto de água.`,
          ng: `O pressurizador ficou sólido, e o controle da pressão ficou mais difícil. Mesmo assim, o núcleo continuou resfriado.`,
          tl: `A injeção de alta pressão é mantida no máximo, e o núcleo continua resfriado.` },
        { l: `Cortar a injeção pela metade e observar`, d: `Não descartar nenhum dos instrumentos. Dividir a diferença.`,
          ok: `A água no núcleo caiu mais devagar. Mas o vazamento em si não foi contido.`,
          ng: `A água no núcleo continuou caindo lentamente.`,
          tl: `A injeção de alta pressão é cortada pela metade. A água no núcleo cai lentamente.` }
      ],
      hist: `Os operadores confiaram no medidor de nível do pressurizador e reduziram drasticamente a injeção de alta pressão para evitar que ele ficasse sólido. No núcleo, o refrigerante continuou caindo. A Comissão Presidencial (a Comissão Kemeny) apontou depois essa decisão como uma das principais razões para a gravidade do acidente. Mas a comissão também apontou problemas não só nos operadores, mas no treinamento deles, nos procedimentos e no projeto dos instrumentos.`,
      lesson: `Quando dois instrumentos se contradizem, procure uma explicação que torne os dois corretos antes de descartar um deles.`,
      histTl: `Confiaram no medidor de nível do pressurizador e reduziram a injeção de alta pressão`
    },
    {
      clock: `Por volta das 6h`,
      title: `Uma enxurrada de alarmes`,
      sit: `Desde o início do acidente, mais de cem alarmes soam na sala de controle, e as luzes indicadoras não param de piscar. A impressora que registra os alarmes ficou muito para trás. Entre 5h e 6h, as bombas de refrigerante do reator começaram a vibrar violentamente, e os operadores as desligaram. Ninguém sabe ao certo o que está acontecendo dentro do reator. Pouco depois das 6h, o supervisor do turno seguinte chega à sala de controle.`,
      rep: [
        { f: `Impressora de alarmes`, t: `A impressora não dá conta. Os registros que saem agora são de bastante tempo atrás.` },
        { f: `Edifício de contenção`, t: `A pressão e a temperatura dentro do edifício de contenção estão subindo um pouco.` },
        { f: `Operador de turno`, t: `A maioria desses alarmes é erro de instrumento. Se os resolvermos um por um, seguindo os procedimentos, as coisas vão se acalmar.`, why: `Os alarmes não eram erros. Eles mostravam que o refrigerante ainda estava sendo perdido. Correndo atrás de mais de cem alarmes um por um, a equipe tinha perdido a visão do todo.` }
      ],
      inv: `Você comparou a temperatura depois da válvula de alívio com as temperaturas nos tubos das válvulas de segurança próximas. Só o tubo da válvula de alívio está claramente quente. A válvula está aberta.`,
      adv: {
        c: `Devemos tratar cada alarme com cuidado, um de cada vez. Mexer nas válvulas às pressas pode criar novos problemas.`,
        a: `Religue as bombas e force água para dentro do núcleo.`,
        d: `A temperatura depois da válvula de alívio está alta desde o início do acidente. Esse único fato explica muitos dos outros problemas.`
      },
      flawWhy: `Minerva confundiu cautela com seguir os procedimentos passo a passo. Diante de mais de cem alarmes, dar um passo atrás e rever tudo desde o início era a escolha realmente cautelosa.`,
      opt: [
        { l: `Pedir olhos novos e fechar a válvula de bloqueio`, d: `Peça à equipe recém-chegada que olhe todos os instrumentos, não os alarmes. Suspeite da válvula de alívio e feche a válvula de bloqueio.`,
          ok: `Às 6h22, a válvula de bloqueio foi fechada. A perda de refrigerante finalmente parou. Mas o núcleo já estava gravemente danificado.`,
          ng: `Fechar a válvula de bloqueio conteve o vazamento. Mas a temperatura do núcleo demora a baixar.` },
        { l: `Resolver os alarmes um por um, seguindo os procedimentos`, d: `Verificar cada alarme que soa, em ordem, desde o primeiro.`,
          ok: `Alguns alarmes foram resolvidos. Mas a válvula de alívio continuou aberta.`,
          ng: `Enquanto a equipe se ocupava dos alarmes, a água no núcleo caiu ainda mais.`,
          tl: `Ocupada com os alarmes, a equipe deixa o tempo passar sem perceber a válvula de alívio travada aberta.` },
        { l: `Religar as bombas de refrigerante do reator`, d: `Ligar as bombas que foram desligadas e fazer a água circular pelo núcleo.`,
          ok: `As bombas movimentaram água por um tempo. Mas a causa do vazamento continua lá.`,
          ng: `As bombas vibraram violentamente, e você teve de desligá-las de novo imediatamente.`,
          tl: `As bombas de refrigerante do reator são religadas sem que a causa seja conhecida. A vibração violenta continua.` }
      ],
      hist: `Às 6h22, a válvula de bloqueio da válvula de alívio foi fechada. Diz-se que os supervisores que chegaram para o turno seguinte perceberam que a válvula de alívio podia estar travada aberta. Cerca de duas horas e vinte minutos tinham se passado desde o início do acidente. Investigações posteriores descobriram que cerca de metade do núcleo tinha derretido.`,
      lesson: `Quando há alarmes demais, cada um deixa de ser informação e vira ruído. Faça questão de trazer olhos que revisem tudo desde o início.`,
      histTl: `O turno seguinte detectou a válvula de alívio travada aberta e fechou a válvula de bloqueio`
    },
    {
      clock: `30 de março (sexta-feira), manhã`,
      title: `Grávidas e crianças`,
      sit: `É o terceiro dia do acidente. O reator ainda está sendo resfriado, mas não está estável. Nesta manhã, para baixar a pressão, gás radioativo de um tanque foi liberado para fora. Um helicóptero mediu um nível alto de radiação logo acima da chaminé de ventilação. Conforme o número se espalhou, cresceram os pedidos de evacuação dos moradores. A partir daqui, você decide no lugar do governador Thornburgh.`,
      rep: [
        { f: `Responsável estadual de radiação`, t: `Os níveis medidos fora da usina são muito mais baixos do que a leitura logo acima da chaminé.` },
        { f: `Especialista da NRC`, t: `Grávidas e crianças pequenas são mais sensíveis à radiação. Por precaução, seria bom que elas se afastassem da área.` },
        { f: `Sede da NRC`, t: `Com base na medição, os moradores num raio de 10 milhas (cerca de 16 km) da usina devem ser evacuados.`, why: `Aquela leitura foi feita logo acima da chaminé de ventilação. Não era a dose que as pessoas ao redor da usina receberiam. A recomendação foi feita sem verificar direito o que o número significava.` }
      ],
      inv: `Autoridades estaduais reuniram as leituras realmente medidas ao redor da usina. Os níveis fora da usina são muito mais baixos. A leitura do helicóptero foi feita logo acima da chaminé de ventilação.`,
      adv: {
        c: `Vamos proteger primeiro os mais vulneráveis. Isso causa muito menos confusão do que mover todo mundo.`,
        a: `A sede da NRC está recomendando a evacuação. Não há tempo para hesitar. Devemos nos antecipar e retirar a área inteira.`,
        d: `Os níveis medidos ao redor da usina são baixos. Estatisticamente, o risco de acidentes de trânsito durante uma evacuação é maior.`
      },
      flawWhy: `Na pressa de “se antecipar”, Ares nunca verificou onde o número tinha sido medido. Mover grandes multidões com base numa premissa falsa significa que a própria evacuação pode ferir pessoas.`,
      opt: [
        { l: `Grávidas e pré-escolares a 5 milhas saem; até 10 milhas, todos em casa`, d: `Pedir que só os mais sensíveis à radiação se afastem. Pedir aos demais moradores que fiquem em casa.`,
          ok: `Escolas próximas fecharam, e abrigos foram abertos. Muito mais moradores do que a recomendação abrangia deixaram a área por conta própria.`,
          ng: `A recomendação foi divulgada, mas pessoas que ela não abrangia também começaram a sair da cidade ao mesmo tempo. As estradas congestionaram, e o medo se espalhou.` },
        { l: `Ordenar a evacuação de todos num raio de 10 milhas`, d: `Seguir a recomendação da sede da NRC e retirar a área inteira de uma vez.`,
          ok: `A evacuação seguiu em frente. Mas quando se descobriu que o número por trás dela era um mal-entendido, a confiança no estado foi abalada.`,
          ng: `As estradas travaram. Algumas pessoas passaram mal ao serem transferidas de hospitais e casas de repouso.`,
          tl: `Uma ordem de evacuação cobre 10 milhas. O trânsito e a confusão dificultam a transferência de hospitais e casas de repouso.` },
        { l: `Dizer que não há perigo e não emitir recomendação`, d: `Os níveis medidos ao redor da usina são baixos. Esperar para ver, para não alimentar o medo.`,
          ok: `Não houve grande confusão. Mas, quando a liberação foi noticiada, ninguém acreditou nos comunicados do estado.`,
          ng: `A notícia da liberação se espalhou primeiro, e os moradores ficaram revoltados com o silêncio do estado.`,
          tl: `O estado não emite recomendação. Quando a liberação vem à tona, a confiança desaba.` }
      ],
      hist: `O governador Thornburgh recomendou que grávidas e crianças em idade pré-escolar num raio de 5 milhas (cerca de 8 km) da usina saíssem da área, e escolas próximas foram fechadas. Ele pediu aos moradores num raio de 10 milhas que ficassem em casa. A recomendação abrangia só um grupo pequeno, mas diz-se que bem mais de cem mil pessoas deixaram a área por conta própria.`,
      lesson: `Antes de usar um número, verifique onde ele foi medido e o que mediu. Uma decisão que define quem proteger pode proteger melhor as pessoas do que uma que move todo mundo.`,
      histTl: `O governador Thornburgh recomendou a saída de grávidas e crianças em idade pré-escolar`
    },
    {
      clock: `31 de março (sábado)`,
      title: `A bolha de hidrogênio`,
      sit: `Uma grande bolha de hidrogênio foi encontrada no topo do vaso do reator. Ela se formou quando o revestimento superaquecido do combustível reagiu com a água. Na tarde do primeiro dia, hidrogênio queimou dentro do edifício de contenção, e a pressão teve um pico momentâneo. Alguns especialistas da NRC temem que, se oxigênio se acumular na bolha, ela possa explodir. A imprensa está dando grande destaque a esse medo, e a ansiedade ao redor da usina está no auge.`,
      rep: [
        { f: `Engenheiros da usina`, t: `Se ajustarmos a pressão e o fluxo de água pouco a pouco, podemos encolher a bolha.` },
        { f: `Laboratório externo`, t: `Há cálculos mostrando que o hidrogênio dissolvido na água se combina com o oxigênio, então é improvável que oxigênio se acumule na bolha.` },
        { f: `Estimativa da NRC`, t: `O oxigênio na bolha continua aumentando. Em poucos dias, vai atingir uma concentração que pode explodir.`, why: `A água do reator continha uma grande quantidade de hidrogênio dissolvido, e qualquer oxigênio produzido pela radiação logo se combinava com ele, formando água de novo. Não havia como o oxigênio se acumular na bolha, e não havia perigo de explosão. Em poucos dias, a NRC chegou à mesma conclusão.` }
      ],
      inv: `Você pediu a várias organizações de pesquisa que conferissem os cálculos. Não há como o oxigênio se acumular na bolha. A conclusão delas é que quase não há perigo de explosão.`,
      adv: {
        c: `Devemos afastar os moradores, para o caso de ela explodir mesmo.`,
        a: `Precisamos eliminar a bolha agora. Quanto mais esperarmos, maior o perigo.`,
        d: `Segundo a estimativa, a concentração de oxigênio vai entrar na faixa explosiva em poucos dias. O movimento racional é acelerar os preparativos de evacuação.`
      },
      flawWhy: `A estimativa de Laplace deixou de fora um fato químico básico: o hidrogênio dissolvido na água se combina com o oxigênio. Mesmo que a conta esteja certa, uma premissa errada dá uma resposta errada.`,
      opt: [
        { l: `Conferir os cálculos e encolher a bolha aos poucos`, d: `Comparar os cálculos de várias organizações. Enquanto isso, encolher a bolha ajustando a pressão gradualmente. Manter um único ponto de contato para as informações.`,
          ok: `A conclusão chegou: não havia perigo de explosão. Em poucos dias, a bolha tinha encolhido bastante. Em 1º de abril, o presidente Carter visitou a usina.`,
          ng: `A bolha encolheu. Mas, até o medo ser descartado, as reportagens continuaram espalhando ansiedade.` },
        { l: `Anunciar risco de explosão e preparar evacuação de 20 milhas`, d: `Por via das dúvidas, agir supondo o pior.`,
          ok: `Os planos de evacuação ficaram prontos. Mas, quando ficou claro que não tinha havido perigo, o anúncio foi visto como alarme falso.`,
          ng: `Depois do anúncio, grandes multidões num raio de 20 milhas começaram a se deslocar ao mesmo tempo. A confusão se espalhou.`,
          tl: `O perigo de uma explosão de hidrogênio é anunciado. Começa uma evacuação em massa num raio de 20 milhas, e a confusão se espalha.` },
        { l: `Baixar a pressão rápido e eliminar a bolha de uma vez`, d: `Antes que a bolha cresça, baixar bruscamente a pressão para se livrar dela.`,
          ok: `A bolha diminuiu. Mas a queda rápida de pressão elevou momentaneamente a temperatura do núcleo.`,
          ng: `A queda rápida de pressão fez a bolha se expandir, e parte do núcleo ficou descoberta de novo.`,
          tl: `Uma queda rápida de pressão faz a bolha se expandir, e o núcleo fica descoberto de novo.` }
      ],
      hist: `Harold Denton, da NRC, foi ao local, e as informações da usina e do governo federal foram reunidas num único ponto de contato. Cálculos de várias organizações mostraram que não havia perigo de a bolha explodir. Em poucos dias, a bolha tinha encolhido bastante. Em 1º de abril, o presidente Carter visitou a usina.`,
      lesson: `Quanto mais assustador for um cálculo, mais você deve pedir a outra pessoa que confira as premissas dele. Enquanto isso, mantenha um único ponto de contato para as informações.`,
      histTl: `Constatou-se que a bolha de hidrogênio não oferecia risco de explosão. O presidente Carter visitou o local.`
    }
  ]
};

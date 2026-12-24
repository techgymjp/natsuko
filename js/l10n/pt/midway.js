window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: "A Batalha de Midway",
  sub: "A manhã decisiva",
  year: "Junho de 1942",
  place: "Pacífico Norte, ponte do porta-aviões Akagi",
  role: "Comandante da Primeira Frota Aérea",
  roleNote: "No lugar do vice-almirante Chuichi Nagumo",
  meters: ["Força dos porta-aviões", "Objetivos da missão", "Informação sobre o inimigo"],
  intro: [
    "Junho de 1942. Seis meses depois de Pearl Harbor, a Marinha Imperial Japonesa está em vantagem no Pacífico.",
    "A Frota Combinada elaborou um plano para tomar a ilha de Midway. O objetivo é atrair os porta-aviões americanos e destruí-los.",
    "A Kido Butai, uma força de ataque com quatro porta-aviões, deve atingir a base da ilha e também quaisquer porta-aviões americanos que aparecerem. Carrega dois objetivos ao mesmo tempo.",
    "Você é o comandante da Primeira Frota Aérea. Está na ponte do navio-capitânia Akagi. Todos os horários são locais."
  ],
  endings: [
    { title: "Força preservada", text: "Os objetivos da missão não foram cumpridos. Mas você trouxe de volta a maior parte dos porta-aviões e das tripulações aéreas veteranas. A guerra continua." },
    { title: "Um empate caro", text: "Você sofreu pesadas perdas, mas também golpeou duramente os americanos. Ainda assim, os veteranos perdidos não serão fáceis de substituir." },
    { title: "A força de porta-aviões destruída", text: "A força de porta-aviões sofreu um golpe esmagador. A partir deste dia, a maré da guerra no Pacífico começa a virar." }
  ],
  epilogue: "Na história real, a Marinha japonesa perdeu quatro porta-aviões (Akagi, Kaga, Soryu, Hiryu), um cruzador pesado e muitos aviadores e mecânicos veteranos. Os americanos perderam o porta-aviões Yorktown e um contratorpedeiro. Depois dessa batalha, a iniciativa na Guerra do Pacífico passou para os Estados Unidos.",
  turns: [
    {
      clock: "4 de junho, 4h30",
      title: "A rede de busca",
      sit: "Você comanda quatro porta-aviões (Akagi, Kaga, Hiryu, Soryu) no ataque a Midway. A primeira onda de ataque, com 108 aviões, começou a decolar. O quartel-general da Frota Combinada acredita que não há porta-aviões americanos perto de Midway. O plano é enviar um avião de reconhecimento por cada uma das sete linhas de busca. Mas o hidroavião nº 4 do cruzador pesado Tone está atrasado por uma falha na catapulta.",
      rep: [
        { f: "QG da Frota Combinada", t: "A força de porta-aviões americana está perto de Pearl Harbor e deve zarpar após o ataque a Midway.", why: "Os americanos haviam decifrado o código naval japonês, o JN-25, e conheciam o esboço do plano. Três porta-aviões americanos (Enterprise, Hornet, Yorktown) já esperavam emboscados a nordeste de Midway." },
        { f: "Oficial de Estado-Maior Aéreo", t: "Cada avião que colocamos na busca é um a menos no ataque a Midway." },
        { f: "Cruzador pesado Tone", t: "Hidroavião nº 4 atrasado cerca de 30 minutos por problema na catapulta." }
      ],
      inv: "Você manda verificar o tráfego de rádio do inimigo. O tráfego está mais intenso que o normal em torno de Midway e a nordeste.",
      adv: {
        c: "A rede de busca está rala demais. Mesmo com algum custo ao poder de ataque, devemos confirmar que não há porta-aviões inimigos.",
        a: "O quartel-general diz que não há porta-aviões inimigos. Devemos colocar tudo no ataque.",
        d: "O plano em vigor foi otimizado a partir de operações passadas. O custo da confusão ao mudá-lo é maior."
      },
      flawWhy: "Ares tratou a crença do quartel-general de que “não há porta-aviões inimigos” como um fato confirmado.",
      opt: [
        { l: "Lançar sete aviões como planejado", d: "Um avião por linha de busca. Espere o atraso do nº 4 do Tone.", ok: "Os aviões de busca partiram por suas linhas. A rede é rala, mas seu poder de ataque está intacto.", ng: "A rede de busca era rala, e o setor do nº 4 do Tone, atrasado, ficou em branco." },
        { l: "Lançar duas ondas para fechar a rede", d: "Tire alguns aviões da força de ataque e envie depois uma segunda onda de busca. Confirme que não há porta-aviões inimigos.", ok: "A segunda onda captou cedo sinais de uma frota americana a nordeste.", ng: "A rede ficou mais fechada, mas nuvens densas atrasaram qualquer avistamento. Ainda assim, você delimitou onde o inimigo não estava.", tl: "Uma busca em duas etapas encontra cedo a frota americana" },
        { l: "Reduzir a busca e reforçar o ataque", d: "Suponha que não há porta-aviões inimigos e lance tudo contra Midway.", ok: "O golpe à base de Midway foi mais pesado. Mas o mar ao seu redor está sem vigilância.", ng: "Aviões de ataque americanos surgiram pela brecha na busca.", tl: "Uma busca menor atrasa muito a descoberta da frota americana" }
      ],
      hist: "Nagumo lançou sete aviões de busca como planejado. O nº 4 do Tone decolou com cerca de 30 minutos de atraso. A força de porta-aviões americana estava no setor dele.",
      lesson: "Se você monta um plano supondo que “o inimigo não deve estar lá”, inclua um modo de perceber primeiro se essa suposição estiver errada.",
      histTl: "Sete aviões de busca lançados. O nº 4 do Tone atrasa cerca de 30 minutos"
    },
    {
      clock: "4 de junho, 7h00",
      title: "Segundo ataque necessário",
      sit: "O tenente Joichi Tomonaga, líder do ataque a Midway, sinalizou: “Segundo ataque necessário.” As pistas da ilha ainda estão utilizáveis. Aviões americanos da ilha não param de atacar. Nos seus conveses, aviões de ataque armados com torpedos e bombas perfurantes estão de prontidão caso surjam porta-aviões inimigos.",
      rep: [
        { f: "Ten. Tomonaga, líder do ataque", t: "“Segundo ataque necessário.”" },
        { f: "Vigias", t: "Aviões torpedeiros e bombardeiros americanos de Midway atacam a frota repetidamente. Nenhum impacto até agora." },
        { f: "Aviões de busca", t: "“Nenhum inimigo avistado em nenhuma linha de busca até agora.”", why: "“Não avistado” não significa “não está lá”. Neste momento, o nº 4 do Tone, lançado com atraso, ainda não havia chegado ao extremo do seu setor." }
      ],
      inv: "Você verifica a posição de cada avião de busca. O nº 4 do Tone ainda não chegou ao fim de sua linha de busca. O nordeste simplesmente ainda não foi examinado.",
      adv: {
        c: "Não devemos desfazer o armamento antinavio antes de a busca terminar. É o nosso trunfo se surgirem porta-aviões inimigos.",
        a: "Os ataques não vão parar até liquidarmos a base da ilha. Rearme agora e lance um segundo ataque.",
        d: "Quando a incerteza é alta, dividir a força é a escolha sensata em valor esperado."
      },
      flawWhy: "Laplace aplicou a regra geral de que “dividir reduz o risco”. Mas, na guerra de porta-aviões, um ataque pela metade não dá um golpe decisivo em nenhum dos alvos.",
      opt: [
        { l: "Rearmar a reserva com bombas terrestres", d: "Priorize um segundo ataque à base de Midway. O rearme vai levar mais de uma hora.", ok: "O rearme começou nos hangares. Abaixo do convés, há bombas e torpedos por toda parte.", ng: "Com o trabalho em andamento, a confusão começou a se espalhar pelos navios." },
        { l: "Manter o armamento antinavio", d: "Fique em guarda contra porta-aviões inimigos até chegarem os resultados da busca.", ok: "Quando chegou a notícia de uma frota inimiga, a força de ataque estava pronta para decolar imediatamente.", ng: "Os ataques vindos da ilha continuaram, mas sua força antinavio ainda está à mão.", tl: "Armamento antinavio mantido. Pronto para reagir assim que porta-aviões inimigos forem achados" },
        { l: "Rearmar só metade com bombas terrestres", d: "Prepare-se pela metade para cada possibilidade.", ok: "Você se preparou para os dois casos, mas cada grupo de ataque era pequeno demais para fazer diferença.", ng: "Na confusão do trabalho, nenhum dos grupos conseguiu decolar por muito tempo.", tl: "A força é dividida ao meio, e nenhum dos ataques é forte o bastante" }
      ],
      hist: "Por volta das 7h15, Nagumo ordenou que os aviões de ataque da reserva fossem rearmados com bombas terrestres.",
      lesson: "Separe “não encontrado” de “não está lá”. Saiba sempre quais lugares você ainda não terminou de procurar.",
      histTl: "Ordena rearmar os aviões da reserva com bombas terrestres"
    },
    {
      clock: "4 de junho, 7h40",
      title: "Dez navios inimigos",
      sit: "No meio do rearme, chega um relatório do nº 4 do Tone: “Avistados o que parecem ser dez navios inimigos.” Os tipos de navio são desconhecidos. Há porta-aviões ou não? O trabalho está pela metade. Os hangares são uma mistura de torpedos retirados e bombas terrestres.",
      rep: [
        { f: "Nº 4 do Tone", t: "“Avistados o que parecem ser dez navios inimigos. Marcação 10 graus a partir de Midway, 240 milhas.”" },
        { f: "Oficial de Estado-Maior Aéreo", t: "É difícil acreditar que uma frota de dez navios navegue sem um porta-aviões." },
        { f: "Oficial de Comunicações", t: "Deve ser uma força de superfície de cruzadores e contratorpedeiros. Se houvesse um porta-aviões, teriam informado isso primeiro.", why: "O avião de busca tinha dificuldade em identificar os tipos de navio. Cerca de 40 minutos depois, o relatório foi corrigido para “um navio que parece ser um porta-aviões”. Na verdade, havia três porta-aviões." }
      ],
      inv: "Você ordena ao nº 4 do Tone: “Confirme os tipos de navio e mantenha contato.” O tempo vai passando enquanto você espera a resposta.",
      adv: {
        c: "Devemos agir como se houvesse um porta-aviões. Se estivermos errados, perdemos só tempo. Se estivermos certos, salvamos a frota.",
        a: "Não devemos nos deixar desviar por uma força de superfície cujos tipos nem sabemos. Ataque a ilha como planejado.",
        d: "Decisões tomadas com pouca informação têm alta chance de erro. O racional é esperar por mais informação."
      },
      flawWhy: "Laplace deixou o custo de esperar fora do cálculo. Enquanto esperávamos, aviões de ataque americanos estavam a caminho.",
      opt: [
        { l: "Parar e voltar ao armamento antinavio", d: "Prepare-se para o pior caso, o de haver um porta-aviões. Recoloque os torpedos retirados.", ok: "O rearme para ataque antinavio começou. Seus preparativos agora encaram o pior caso.", ng: "A mudança de ordens lançou os hangares em confusão ainda maior. As bombas terrestres retiradas ficam largadas no convés." },
        { l: "Continuar o rearme e priorizar Midway", d: "Cuide da força não identificada depois.", ok: "Os preparativos para o ataque a Midway avançaram. Mas a frota a nordeste continua não identificada.", ng: "Você ignorou uma frota inimiga com porta-aviões, e sua força de ataque estava carregada apenas com bombas terrestres.", tl: "Descarta o aviso de frota inimiga e prioriza outro ataque a Midway" },
        { l: "Esperar até saber os tipos de navio", d: "Mudar de ordem repetidamente com informação incerta só aumenta a confusão. Espere a confirmação.", ok: "Cerca de 40 minutos depois veio o relatório: “um navio que parece ser um porta-aviões.” Mas o trabalho tinha ficado parado nesse intervalo.", ng: "O trabalho parou enquanto você esperava, e nenhum dos preparativos avançou.", tl: "Espera a confirmação dos tipos de navio. O trabalho para por 40 minutos" }
      ],
      hist: "Por volta das 7h45, Nagumo suspendeu o rearme e ordenou preparativos para um ataque antinavio. Por volta das 8h20, o nº 4 do Tone informou: “O inimigo vem acompanhado, à retaguarda, do que parece ser um porta-aviões.”",
      lesson: "Quando a informação está incompleta, prepare-se para a possibilidade que custa mais caro se você errar. Esperar também tem um custo.",
      histTl: "Rearme suspenso. Logo depois: “um navio que parece ser um porta-aviões”"
    },
    {
      clock: "4 de junho, 8h30",
      title: "Agora ou quando pronto?",
      sit: "Já não há dúvida de que há porta-aviões americanos por aí. Lá no alto, a força de ataque que voltou de Midway circula, quase sem combustível. Aviões americanos da ilha continuam atacando, e os caças que protegem a frota estão ficando sem combustível e munição. Chega um sinal do contra-almirante Tamon Yamaguchi, no Hiryu: “Considero aconselhável lançar imediatamente a força de ataque.”",
      sitIf: [
        "Seus preparativos deram resultado. Uma força armada para ataque antinavio está alinhada no convés. Mas, lá no alto, a força de ataque que voltou de Midway circula, quase sem combustível. Aviões americanos da ilha continuam atacando. Chega um sinal do contra-almirante Tamon Yamaguchi, no Hiryu: “Considero aconselhável lançar imediatamente a força de ataque.”"
      ],
      rep: [
        { f: "C.-alm. Tamon Yamaguchi (Hiryu)", t: "“Considero aconselhável lançar imediatamente a força de ataque.”" },
        { f: "Oficial de aviação", t: "Tudo o que podemos lançar agora é parte dos bombardeiros de mergulho. Quase não podemos dar a eles escolta de caças. A recuperação dos aviões que voltam vai atrasar, e alguns vão amerissar quando o combustível acabar." },
        { f: "Oficial de navegação", t: "Mesmo que os porta-aviões americanos lancem um ataque, ele ainda está a duas horas daqui.", why: "Os porta-aviões americanos já haviam lançado. Os grupos de ataque do Hornet e do Enterprise decolavam desde pouco depois das 7h00." }
      ],
      inv: "Você ordena aos vigias e às equipes de interceptação de rádio que redobrem a vigilância. Várias transmissões de aviões americanos estão chegando. É muito provável que os porta-aviões americanos já tenham lançado.",
      adv: {
        c: "Um ataque sem escolta pode ser aniquilado, como os aviões americanos esta manhã. Recupere os aviões primeiro e depois ataque de uma vez, com força total.",
        a: "O almirante Yamaguchi tem razão. Se esperarmos a situação perfeita, eles atacarão primeiro.",
        d: "O oficial de navegação estima que o ataque inimigo está a duas horas. O melhor é abrir distância e reorganizar."
      },
      flawWhy: "Laplace colocou a estimativa do oficial de navegação direto no cálculo. Nunca verificou a variável mais importante: se o inimigo já havia lançado.",
      opt: [
        { l: "Recuperar os aviões e atacar com tudo", d: "Recupere a força de ataque no alto e organize um ataque completo com escolta de caças.", ok: "A recuperação está concluída, e os preparativos do ataque avançam. Você ruma para o norte para se aproximar dos porta-aviões americanos.", ng: "Pouco depois das 10h20, bombardeiros de mergulho americanos surgiram por uma brecha nas nuvens. Akagi, Kaga e Soryu foram atingidos um após o outro e engolidos pelas chamas." },
        { l: "Lançar já o que você tem", d: "Tome a iniciativa mesmo com pouca escolta. Aceite que alguns aviões que voltam vão amerissar.", ok: "Uma força de ataque incompleta decolou. Agora há chance de acertar os porta-aviões americanos.", ng: "A pequena força de ataque foi barrada por caças americanos. No convés, as equipes estavam ocupadas recuperando aviões, e a frota ficou indefesa.", tl: "Lança imediatamente um ataque sem escolta" },
        { l: "Recuar para o norte e reagrupar", d: "Abra distância do inimigo e ganhe tempo para recuperar os aviões e reorganizar.", ok: "A primeira onda americana atingiu o mar vazio. Mas o cronograma de Midway desmoronou.", ng: "A retirada veio tarde demais. Bombardeiros de mergulho americanos pegaram a frota no meio da recuperação.", tl: "Leva a frota para o norte, e o cronograma da operação desmorona" }
      ],
      hist: "Nagumo escolheu primeiro recuperar os aviões e atacar quando estivesse pronto. Pouco depois das 10h20, bombardeiros de mergulho americanos atacaram Akagi, Kaga e Soryu, e os três estavam em chamas em poucos minutos. Isso é conhecido como os “cinco minutos fatídicos”, mas pesquisas recentes rejeitam a ideia de que a força de ataque estava prestes a decolar. Qualquer que fosse o caminho escolhido, suas chances talvez fossem pequenas.",
      lesson: "Algumas situações têm boas razões dos dois lados. O que importa, então, não é o resultado, mas se você consegue explicar o que supôs e o que colocou em primeiro lugar.",
      histTl: "Akagi, Kaga e Soryu são atingidos por bombardeiros de mergulho e pegam fogo"
    },
    {
      clock: "4 de junho, 11h00",
      title: "O último porta-aviões",
      sit: "Akagi, Kaga e Soryu estão em chamas. Só o Hiryu continua intacto. Você transferiu sua insígnia para o cruzador leve Nagara. O contra-almirante Yamaguchi, no Hiryu, sinaliza: “Assumo agora o comando das operações aéreas.”",
      sitIf: [
        "Bombardeiros de mergulho americanos incendiaram alguns de seus porta-aviões. Suas decisões mantiveram os danos abaixo do preço histórico, mas a frota está muito ferida. O contra-almirante Yamaguchi, no Hiryu, sinaliza: “Assumo agora o comando das operações aéreas.” Você contra-ataca com os porta-aviões que restam ou se retira?"
      ],
      rep: [
        { f: "C.-alm. Tamon Yamaguchi", t: "“Assumo agora o comando das operações aéreas.”" },
        { f: "Reconhecimento", t: "Pelo menos um porta-aviões americano. Pode haver outros." },
        { f: "Oficial de Estado-Maior da frota", t: "Os americanos só têm um porta-aviões restante. Um contra-ataque do Hiryu pode igualar o placar.", why: "Havia três porta-aviões americanos. Os grupos de ataque do Hiryu danificaram gravemente o Yorktown, mas depois o Hiryu foi perdido em ataques vindos do Enterprise e do Hornet." }
      ],
      inv: "Você verifica os depoimentos de aviadores americanos capturados. Eles dizem que há três porta-aviões americanos.",
      adv: {
        c: "Mais perdas vão pôr em risco a guerra inteira. Devemos trazer de volta os navios e os homens que nos restam.",
        a: "Resta apenas um porta-aviões inimigo. Se o Hiryu trocar golpes com ele, estaremos empatados de novo.",
        d: "Nossa marinha tem vantagem no combate noturno. Aproximar os navios de superfície à noite oferece o maior valor esperado."
      },
      flawWhy: "Ares presumiu como certo o relatório não confirmado de que “resta apenas um porta-aviões inimigo”. A ânsia de recuperar o que se perdera também turvava o julgamento.",
      opt: [
        { l: "Contra-atacar com o Hiryu", d: "Deixe as operações aéreas com o almirante Yamaguchi e revide contra os porta-aviões americanos com o que lhe resta.", ok: "A força de ataque do Hiryu acertou o Yorktown. Mas os porta-aviões americanos restantes estão intactos, e o Hiryu está sendo caçado.", ng: "A força de ataque do Hiryu danificou o Yorktown. Mas à tarde o Hiryu também foi atingido por bombardeiros de mergulho e pegou fogo." },
        { l: "Ordenar a retirada de todos os navios", d: "Traga de volta os navios e os homens que restam.", ok: "O Hiryu, muitos outros navios e suas tripulações aéreas voltaram para casa. Preservar esses veteranos fará grande diferença nas batalhas por vir.", ng: "Você foi perseguido durante a retirada, mas o grosso da força escapou.", tl: "Retira-se com o Hiryu. A maioria dos aviadores veteranos sobrevive" },
        { l: "Buscar combate noturno com os navios", d: "Aproxime-se dos porta-aviões americanos à noite e lute de perto.", ok: "O mar noturno não mostrava sinal da frota americana. Os americanos haviam mantido distância e evitado uma ação noturna.", ng: "Ao amanhecer, a frota havia chegado perto demais e ficou exposta ao ataque de aviões americanos.", tl: "Navios de superfície avançam em busca de combate noturno, mas a frota americana se afasta" }
      ],
      hist: "Os dois ataques do Hiryu deixaram o Yorktown gravemente danificado. Mas por volta das 17h00 o Hiryu também foi atingido por bombardeiros de mergulho e pegou fogo. O contra-almirante Yamaguchi afundou com seu navio. Antes do amanhecer do dia seguinte, o almirante Isoroku Yamamoto, comandante em chefe da Frota Combinada, cancelou a operação.",
      lesson: "Decisões voltadas a recuperar perdas tendem a torná-las maiores. Pense apenas no melhor próximo passo a partir daqui.",
      histTl: "O Hiryu também pega fogo. No dia seguinte, o almirante Yamamoto cancela a operação"
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `Batalha da Grã-Bretanha`,
  sub: `Defenda os céus da Grã-Bretanha`,
  year: `Maio a setembro de 1940`,
  place: `Quartel-General do Comando de Caça, Bentley Priory, Inglaterra`,
  role: `Comandante-chefe do Comando de Caça da RAF`,
  roleNote: `No lugar do marechal-chefe do ar Hugh Dowding`,
  meters: [`Caças e pilotos`, `Rede de defesa aérea`, `Confiança do governo e do povo`],
  intro: [
    `Maio de 1940. As forças alemãs invadiram a Holanda, a Bélgica e a França de uma só vez.`,
    `Os céus da Grã-Bretanha são defendidos pelo Comando de Caça da RAF. Seu comandante ocupa o cargo há cerca de quatro anos e construiu um sistema que guia os caças por radar e telefone.`,
    `Mas não há caças suficientes. Os novos Spitfires e Hurricanes chegam poucos de cada vez.`,
    `Você é o comandante-chefe do Comando de Caça. Uma convocação para uma reunião do Gabinete de Guerra acaba de chegar.`
  ],
  endings: [
    { title: `Os céus resistiram`, text: `A Luftwaffe não conseguiu tomar os céus da Grã-Bretanha. Os caças e pilotos que você preservou fecharam o caminho para a invasão.` },
    { title: `Uma defesa por um fio`, text: `Os céus da Grã-Bretanha foram defendidos, mas por muito pouco. O Comando de Caça saiu gravemente ferido, e a confiança do governo foi abalada.` },
    { title: `Os céus perdidos`, text: `O Comando de Caça esgotou suas forças. Os céus da Grã-Bretanha estão caindo nas mãos da Luftwaffe.` }
  ],
  epilogue: `Na história real, a Luftwaffe nunca conquistou o controle dos céus da Grã-Bretanha, e em 17 de setembro Hitler adiou a invasão do país por tempo indeterminado. Em agosto, o primeiro-ministro Churchill elogiou os pilotos de caça: “Nunca no campo dos conflitos humanos tantos deveram tanto a tão poucos.” Dowding deixou o comando em novembro, mas depois passou a ser reconhecido como o homem que venceu a batalha.`,
  turns: [
    {
      clock: `15 de maio de 1940`,
      title: `A França pede mais`,
      sit: `Em 10 de maio, as forças alemãs atacaram no oeste. Os tanques alemães atravessaram a floresta das Ardenas e romperam as defesas francesas. No dia 15, o primeiro-ministro francês Paul Reynaud telefonou ao primeiro-ministro Churchill e disse: “Fomos derrotados.” A França pede à Grã-Bretanha muito mais caças. Muitos Hurricanes já foram perdidos no continente. O Gabinete de Guerra está inclinado a dizer sim.`,
      rep: [
        { f: `Operações do Comando de Caça`, t: `Estima-se que a defesa do país precise de 52 esquadrões. Agora estamos reduzidos ao equivalente a 36.` },
        { f: `Oficial de ligação francês`, t: `Com mais 10 esquadrões de caça, podemos deter a ruptura alemã.`, why: `Os tanques alemães já tinham penetrado fundo nas linhas francesas e rumavam para o Canal da Mancha. Caças não podiam deter uma ruptura em terra. A França se rendeu em junho. Muitos dos caças que lutaram no continente nunca voltaram. Foram abatidos ou abandonados na retirada.` },
        { f: `Ministério do Exterior`, t: `Se recusarmos ajuda agora, a aliança com a França talvez não sobreviva.` }
      ],
      inv: `Você reuniu relatórios da frente. Os tanques alemães já cruzaram o rio Mosa e rumam para o Canal da Mancha. Nenhum número de esquadrões de caça parece capaz de deter a ruptura em terra.`,
      adv: {
        c: `Se enfraquecermos a defesa do país, este será o próximo. Mostre os números e impeça o envio de mais esquadrões.`,
        a: `Se a França cair, seremos os próximos. Dê tudo agora e detenha-os no continente.`,
        d: `Enviar metade do que pedem mantém baixas as perdas esperadas, tanto para a aliança quanto para a defesa do país.`
      },
      flawWhy: `Ares confiou no relatório que dizia que o envio de caças poderia deter a ruptura. A batalha em terra já estava quase decidida.`,
      opt: [
        { l: `Enviar os 10 esquadrões pedidos`, d: `Não abandone um aliado. Dê tudo no continente.`,
          ok: `A França ficou grata. Mas os esquadrões foram perdidos um após outro no continente, e a defesa do país ficou visivelmente mais fraca.`,
          ng: `Os esquadrões se perderam junto com os aeródromos no caos da retirada. O colapso da França não parou.`,
          tl: `A Grã-Bretanha envia mais 10 esquadrões de caça à França. A maioria é perdida no continente.` },
        { l: `Pôr os números no papel e pedir o fim dos envios`, d: `Registre quantos esquadrões a defesa do país precisa e quantos restam. Mostre o limite além do qual a defesa vai ruir. Mantenha os Spitfires fora da França.`,
          ok: `O Gabinete de Guerra reduziu os envios. Muitos dos caças que apoiavam a França passariam a cruzar o Canal a partir de bases na Inglaterra.`,
          ng: `O fluxo foi reduzido, mas os franceses ficaram furiosos, e restou algum atrito com o primeiro-ministro.` },
        { l: `Enviar metade do que a França pede`, d: `Preserve a imagem diante do aliado e mantenha alguma defesa em casa.`,
          ok: `A França aceitou a contragosto. Alguns dos esquadrões conseguiram voltar para casa durante a retirada.`,
          ng: `Os esquadrões não puderam salvar a França, e muitos nunca voltaram. A defesa do país também se enfraqueceu.`,
          tl: `A Grã-Bretanha envia mais 5 esquadrões de caça. A França não pode ser salva, e a defesa do país se enfraquece.` }
      ],
      hist: `Em 15 de maio, Dowding participou do Gabinete de Guerra e argumentou contra o envio de mais caças. No dia seguinte, 16, escreveu ao Ministério do Ar. Lembrou que se julgara necessários 52 esquadrões para a defesa do país e que ele estava reduzido ao equivalente a 36. Se mais fossem enviados, alertou, a defesa do país estaria perdida. Depois disso, menos caças novos foram para a França, e nenhum Spitfire foi enviado ao continente.`,
      lesson: `Separe o desejo de ajudar um aliado da linha que você precisa sustentar. Quando você mostra com números onde as coisas vão se romper, o debate deixa a emoção para trás.`,
      histTl: `Escreveu ao Ministério do Ar contra o envio de mais caças à França`
    },
    {
      clock: `Meados de julho de 1940`,
      title: `A rede invisível`,
      sit: `A França se rendeu em junho. Em julho, a Luftwaffe começou a atacar comboios que passam pelo Canal da Mancha. Estações de radar chamadas Chain Home se alinham na costa sul. Elas detectam formações a mais de 100 km, mas suas leituras de altitude e quantidade são incertas. Os relatórios chegam ao quartel-general em Bentley Priory, são organizados sobre um mapa e seguem para as salas de controle de grupo e de setor. Quando os aviões inimigos cruzam a costa, o Corpo de Observadores os acompanha pela vista e pelo ouvido. A Marinha quer caças sobre os comboios o tempo todo.`,
      rep: [
        { f: `Estação de radar`, t: `Vemos aviões inimigos se agrupando sobre a costa francesa. Isso nos dá tempo de pôr caças no ar.` },
        { f: `Marinha`, t: `Mantenham caças sobre os comboios o dia todo e o inimigo não os tocará. Vocês devem ter combustível e pilotos suficientes para isso.`, why: `Patrulhas constantes consomem combustível, aviões e, acima de tudo, os pilotos. O Comando de Caça tinha um número limitado de pilotos. O inimigo também podia esperar a patrulha ficar com pouco combustível e voltar à base.` },
        { f: `QG do Grupo 11`, t: `Se lutarmos sobre o Canal, os pilotos abatidos cairão no mar. Nosso resgate marítimo ainda é fraco.` }
      ],
      inv: `Você conferiu as escalas e as horas de voo dos pilotos. Se as patrulhas constantes continuarem, muitos esquadrões estarão esgotados em menos de um mês. Os novos pilotos que chegam não têm treinamento completo.`,
      adv: {
        c: `Pilotos jovens perdidos sobre o Canal não podem ser substituídos. Confie no radar e só os envie quando necessário.`,
        a: `Agora que o inimigo está saindo sobre o Canal, é hora de golpeá-lo com força.`,
        d: `Com patrulhas constantes, a chance de encontrar o inimigo sobre o comboio é próxima de 100%.`
      },
      flawWhy: `Laplace maximizou apenas a chance de encontrar o inimigo. Deixou de fora o combustível, os aviões e o cansaço dos pilotos, coisas que se desgastam um pouco mais a cada dia.`,
      opt: [
        { l: `Manter patrulhas permanentes`, d: `Voe os caças em turnos para que o céu sobre os comboios nunca fique vazio.`,
          ok: `As perdas dos comboios caíram, e a Marinha ficou satisfeita. Mas o cansaço dos pilotos se acumula à vista de todos.`,
          ng: `O inimigo atacou nas brechas entre as patrulhas. Os comboios foram atingidos, e você ficou com pilotos exaustos.`,
          tl: `O Comando de Caça começa patrulhas permanentes sobre os comboios. Os pilotos logo se esgotam.` },
        { l: `Confiar no radar e decolar só se preciso`, d: `Dê aos comboios apenas alguns caças. Decole depois que o radar achar o inimigo e poupe a força principal.`,
          ok: `Guiados por rádio das salas de controle, os caças surgiram repetidas vezes diante das formações inimigas. A força principal está sendo poupada.`,
          ng: `Alguns comboios sofreram perdas pesadas, e a Marinha protestou que “a RAF abandonou os navios”.` },
        { l: `Atacar sobre o Canal em grandes formações`, d: `Quando o inimigo sair sobre o Canal, golpeie-o com a força principal de uma só vez.`,
          ok: `Você infligiu um golpe ao inimigo sobre o Canal. Mas muitos dos seus pilotos abatidos nunca voltaram do mar.`,
          ng: `Os caças inimigos estavam à espera. Você perdeu muitos aviões e pilotos sobre o Canal.`,
          tl: `Uma grande formação da RAF busca uma batalha decisiva sobre o Canal. Muitos pilotos se perdem no mar.` }
      ],
      hist: `Dowding se recusou a empenhar sua força principal na guarda dos comboios do Canal. O radar, o Corpo de Observadores, a sala de operações do quartel-general e os controladores de setor foram todos ligados por telefone e rádio. Essa rede ficou conhecida mais tarde como o “Sistema Dowding”. Os caças só decolavam quando a posição do inimigo era conhecida, para que uma força limitada pudesse guardar um céu vasto.`,
      lesson: `Uma defesa que garante encontrar o inimigo desgasta você um pouco a cada dia. Se há um jeito de localizar o inimigo, guarde suas forças para o momento em que precisar delas.`,
      histTl: `Poupou a força principal interceptando com radar e controle em terra`
    },
    {
      clock: `Meados de agosto de 1940`,
      title: `A armadilha dos números`,
      sit: `Em agosto, a Luftwaffe intensificou os ataques a aeródromos e estações de radar no sul. Toda noite, os esquadrões enviam suas alegações de abates. Somadas, elas dizem que a Luftwaffe já deve ter sofrido perdas enormes. O Grupo 11, que guarda o sudeste, está exausto. Enquanto isso, o Grupo 13, que guarda o norte da Inglaterra e a Escócia, teve dias bastante calmos.`,
      rep: [
        { f: `QG do Grupo 11`, t: `Os combates estão pesados demais. Queremos trocar nossos esquadrões cansados por esquadrões de áreas calmas.` },
        { f: `Inteligência`, t: `Somando as alegações, pouco resta à Luftwaffe. Ela não tem força para atacar o norte. Podemos mandar todos os esquadrões do norte para o sul.`, why: `No combate aéreo, vários pilotos costumam reivindicar o mesmo avião inimigo. Os dois lados contaram muito mais abates do que houve de fato. Em 15 de agosto, a Luftwaffe atacou o nordeste da Inglaterra a partir de bases na Noruega e na Dinamarca.` },
        { f: `Defesa Aérea do Norte`, t: `Do outro lado do Mar do Norte, há unidades da Luftwaffe também na Noruega e na Dinamarca.` }
      ],
      inv: `Você comparou as alegações com o número de destroços inimigos encontrados em terra. Foram achados muito menos destroços do que o alegado. É muito provável que as alegações estejam altas demais.`,
      adv: {
        c: `Os pilotos jovens do sul estão no limite. Traga os esquadrões do norte, que está calmo, e deixe-os descansar.`,
        a: `O inimigo já está fraco. Faça mais saídas e resolva isso de um só golpe.`,
        d: `Comparando as alegações com os destroços, elas podem estar várias vezes acima do real. Devemos descontar os números.`
      },
      flawWhy: `Minerva se preocupou tanto com os pilotos do sul que aceitou sem questionar o relatório de que “o inimigo não tem força para atacar o norte”. Esse relatório se baseava em alegações infladas.`,
      opt: [
        { l: `Mandar todos os do norte para o sul`, d: `Tire forças do norte, que está calmo, e concentre-as no Grupo 11.`,
          ok: `Os esquadrões do sul ganharam fôlego. Mas o céu do norte ficou vazio, e você apenas teve sorte de o inimigo não aparecer.`,
          ng: `Em 15 de agosto, bombardeiros vindos da Noruega e da Dinamarca atingiram fábricas e aeródromos no nordeste mal defendido.`,
          tl: `Os esquadrões do norte vão para o sul. Em 15 de agosto, o nordeste mal defendido é bombardeado.` },
        { l: `Manter o norte e fazer rodízio`, d: `Deixe uma força fixa em cada região. Mande os esquadrões cansados para o norte e traga os do norte para o sul. Desconte os abates alegados.`,
          ok: `Em 15 de agosto, bombardeiros da Luftwaffe vieram da Noruega e da Dinamarca para o nordeste. Os esquadrões do norte os esperavam, e o inimigo recuou após pesadas perdas.`,
          ng: `A defesa do norte funcionou, mas o Grupo 11, no sul, ficou ainda mais exausto.` },
        { l: `Crer nos abates e atacar no sul`, d: `O inimigo já está fraco. Faça mais saídas e resolva isso de um só golpe.`,
          ok: `Você fez mais saídas e feriu o inimigo. Mas, no dia seguinte, as formações inimigas voltaram nos mesmos números.`,
          ng: `A força do inimigo não havia diminuído. Pilotos que voavam saída após saída foram se perdendo um a um.`,
          tl: `Confiando nos abates alegados, a RAF faz mais saídas. O inimigo não se esgota, e vira uma guerra de desgaste.` }
      ],
      hist: `Dowding manteve parte das forças no norte e trocou esquadrões cansados por esquadrões de áreas calmas. Em 15 de agosto, a Luftwaffe atacou o nordeste da Inglaterra a partir de bases na Noruega e na Dinamarca. Foi recebida no ar e sofreu pesadas perdas. Pelo resto da batalha, a Luftwaffe nunca mais fez um grande ataque diurno ao norte. Os dois lados haviam alegado muito mais abates do que houve de fato.`,
      lesson: `Quanto mais um número lhe agrada, mais você deve conferi-lo com outros números. Planeje como se os relatórios pudessem estar maiores que a realidade.`,
      histTl: `Manteve o norte defendido e repeliu o ataque de 15 de agosto ao nordeste`
    },
    {
      clock: `Início de setembro de 1940`,
      title: `Os aeródromos em chamas`,
      sit: `Desde o fim de agosto, a Luftwaffe vem martelando os aeródromos de setor do Grupo 11. Biggin Hill, Kenley, Hornchurch e outros foram bombardeados repetidas vezes, e salas de operações e linhas telefônicas foram danificadas. Aviões novos chegam das fábricas, mas faltam pilotos experientes. Muitos dos novos pilotos chegaram à frente depois de um treinamento curto.`,
      rep: [
        { f: `QG do Grupo 11`, t: `Os aeródromos estão castigados, mas estamos tapando as crateras nas pistas e trabalhando em salas de operações de emergência.` },
        { f: `Pessoal do Comando de Caça`, t: `Quanto menos experiente o piloto, maior a chance de ele ser abatido nas primeiras saídas.` },
        { f: `Um líder de esquadrão na frente`, t: `Até pilotos novatos podem lutar se tivermos o bastante. Encurtem o treinamento e mandem todos para o sul já.`, why: `No verão de 1940, pilotos novos com pouco treinamento eram com frequência abatidos nas primeiras saídas. Números sem experiência não formavam uma força de combate.` }
      ],
      inv: `Você conferiu as perdas esquadrão por esquadrão. A maior parte é de pilotos que acabaram de chegar à frente. Quanto mais curto o treinamento, mais se perdem.`,
      adv: {
        c: `Não podemos continuar perdendo jovens junto com os aeródromos. Recue para o norte do Tâmisa e reorganize-se.`,
        a: `Este é o momento decisivo. Mande para o sul todos que sabem voar, inclusive os que ainda estão em treinamento.`,
        d: `Comparando perdas e experiência por esquadrão, as perdas são menores quando os pilotos experientes se concentram na frente.`
      },
      flawWhy: `Ares mediu a força apenas em números. Pilotos inexperientes preenchiam a linha no papel, mas logo eram perdidos.`,
      opt: [
        { l: `Encurtar o treino e mandar todos ao sul`, d: `Reúna na frente sudeste todos que sabem voar, inclusive pilotos ainda em treinamento.`,
          ok: `Os esquadrões da linha de frente estão completos. Mas as perdas entre os pilotos novos não param de subir.`,
          ng: `Os novos pilotos foram abatidos um após outro. Perdeu-se até a próxima geração que deveria ter sido treinada.`,
          tl: `Pilotos ainda em treinamento são mandados às pressas à frente. As perdas disparam, e o Comando de Caça quase se rompe.` },
        { l: `Classificar esquadrões em três níveis`, d: `Esquadrões cheios de veteranos defendem o sudeste. Os de outras áreas treinam os novatos e os mandam à frente quando estiverem prontos.`,
          ok: `Os esquadrões da linha de frente resistiram. Em 7 de setembro, a Luftwaffe mudou o alvo principal para Londres, e os aeródromos ganharam tempo para se recuperar.`,
          ng: `O peso sobre os pilotos experientes ficou ainda maior. Mesmo assim, a frente não se rompeu.` },
        { l: `Recuar para o norte do Tâmisa`, d: `Deixe os aeródromos castigados do sul e reorganize-se no norte, onde os caças inimigos mal alcançam.`,
          ok: `Os pilotos descansaram um pouco. Mas, sobre o sudeste, agora leva mais tempo para alcançar os bombardeiros inimigos.`,
          ng: `Os aeródromos e as estações de radar do sudeste foram bombardeados quase sem defesa.`,
          tl: `O Grupo 11 recua para o norte do Tâmisa. Os céus e aeródromos do sudeste ficam entregues à Luftwaffe.` }
      ],
      hist: `No início de setembro, Dowding criou um esquema que classificava os esquadrões em três níveis: A, B e C. Os esquadrões A defendiam a frente sudeste. Os esquadrões C treinavam pilotos novos em áreas mais calmas, e seus pilotos experientes eram enviados à frente. Em 7 de setembro, a Luftwaffe mudou o alvo principal para Londres. Os londrinos pagaram um preço alto, mas os aeródromos do Grupo 11 ganharam tempo para se recuperar.`,
      lesson: `Quando faltam pessoas, pense menos em preencher os números e mais em onde colocar as experientes.`,
      histTl: `Classificou os esquadrões em A, B e C e pôs os veteranos na frente`
    },
    {
      clock: `Meados de setembro de 1940`,
      title: `A Grande Ala`,
      sit: `O bombardeio de Londres começou. O vice-marechal do ar Keith Park, do Grupo 11, envia rapidamente pequenas formações de um ou dois esquadrões para atingir o inimigo antes que as bombas caiam. O vice-marechal do ar Trafford Leigh-Mallory, do Grupo 12, logo ao norte, formou em Duxford uma grande ala de três a cinco esquadrões, a “Big Wing” (Grande Ala). Ele defende desferir um grande golpe de uma só vez. A Grande Ala demora a se formar e, quando o Grupo 11 pediu que ela guardasse seus aeródromos, às vezes chegou tarde demais. A briga entre os dois chegou ao Ministério do Ar. Continuam chegando relatórios de que os alemães preparam uma invasão nos portos do Canal.`,
      rep: [
        { f: `QG do Grupo 11`, t: `O inimigo alcança Londres a partir da costa francesa em pouco tempo. Não há tempo para formar uma grande ala.` },
        { f: `QG do Grupo 12`, t: `A Grande Ala está abatendo várias vezes mais aviões inimigos que as pequenas formações.`, why: `As alegações da Grande Ala eram especialmente sujeitas a inflação, pois muitos pilotos relatavam ter atingido o mesmo avião inimigo. Estudos posteriores mostraram que os resultados reais foram muito menores que o alegado.` },
        { f: `Ministério do Ar`, t: `Há quem diga no Ministério que o comandante-chefe está deixando a briga entre os dois se arrastar.` }
      ],
      inv: `Você comparou os relatórios de combate da Grande Ala com os destroços inimigos. Muitos dos abates alegados não puderam ser confirmados. A Grande Ala demorava muito para se formar e com frequência só alcançava o inimigo na volta, depois que as bombas já tinham caído.`,
      adv: {
        c: `O método do Grupo 11 está sustentando a frente. Você deve declarar com clareza que a tarefa da Grande Ala é guardar os lugares que o Grupo 11 pedir.`,
        a: `Um punho grande bate mais forte. Passe o Grupo 11 para as grandes alas também.`,
        d: `Os dois métodos estão dando resultado. Enquanto não tivermos dados para compará-los, o racional é não mudar nada.`
      },
      flawWhy: `Laplace tratou “esperar pelos dados” como algo neutro. Mas não decidir também é uma decisão, e a briga continuava prejudicando o trabalho conjunto na frente.`,
      opt: [
        { l: `Adotar a Grande Ala em todo lugar`, d: `Todos os caças, inclusive os do Grupo 11, formam grandes alas antes de entrar em combate.`,
          ok: `As grandes alas feriram o inimigo. Mas, enquanto se formavam, as bombas já haviam caído.`,
          ng: `Antes que as grandes alas se reunissem, os bombardeiros inimigos atingiram Londres e os aeródromos e voltaram para casa.`,
          tl: `O Comando de Caça adota só as grandes alas. As interceptações chegam tarde, e os bombardeiros alcançam Londres sem oposição.` },
        { l: `Chamar os dois e definir os papéis`, d: `As pequenas formações do Grupo 11 lideram as interceptações. A Grande Ala do Grupo 12 guarda os aeródromos e o norte de Londres quando o Grupo 11 pedir. Emita como ordem escrita.`,
          ok: `O Grupo 12 passou a guardar os céus sobre os aeródromos do Grupo 11. Em 15 de setembro, os dois grupos atuaram juntos contra o inimigo sobre Londres.`,
          ng: `Leigh-Mallory obedeceu à ordem, mas ressentido. As críticas ao comandante-chefe no Ministério do Ar ficaram mais fortes.`,
          tl: `O comandante-chefe define por ordem os papéis dos dois grupos. O trabalho conjunto melhora, e a briga se apaga.` },
        { l: `Deixar cada um com seu método`, d: `Cada comandante de grupo conhece sua própria frente. Deixe cada um lutar a seu modo.`,
          ok: `Em 15 de setembro, o Grupo 11 recebeu o inimigo com pequenas formações, uma após outra, e à tarde a Grande Ala de Duxford também surgiu sobre Londres. A Luftwaffe perdeu cerca de 60 aviões, e ficou claro que não conseguiria tomar os céus da Grã-Bretanha.`,
          ng: `A batalha de 15 de setembro foi vencida. Mas a briga continuou latente, e o Ministério do Ar começou a duvidar da liderança do comandante-chefe.` }
      ],
      hist: `Dowding não interveio com firmeza para resolver a briga. Em 15 de setembro, a Luftwaffe lançou dois grandes ataques diurnos contra Londres. As pequenas formações do Grupo 11 os enfrentaram repetidas vezes, e a Grande Ala de Duxford se juntou a elas. Na época, a Grã-Bretanha anunciou 185 abates, mas as perdas alemãs reais foram de cerca de 60 aviões. Ainda assim, ficou claro que a Luftwaffe não conseguiria tomar os céus da Grã-Bretanha. A data é hoje lembrada como o “Dia da Batalha da Grã-Bretanha”. A briga continuou, e Dowding deixou o comando em novembro. Park também deixou o Grupo 11 em dezembro.`,
      lesson: `Se você resolve uma briga entre subordinados “deixando a cargo da frente”, a organização sai marcada mesmo quando vence. Definir os papéis é tarefa do comandante.`,
      histTl: `Venceu a grande batalha aérea sobre Londres em 15 de setembro`
    }
  ]
};

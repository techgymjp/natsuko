window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Batalha de Okehazama`,
  sub: `Golpeie o coração do exército`,
  year: `1560`,
  place: `Do Castelo de Kiyosu a Okehazama, província de Owari`,
  role: `Senhor da guerra de Owari`,
  roleNote: `No lugar de Oda Nobunaga`,
  meters: [`Força do exército`, `Moral dos vassalos`, `Conhecimento do inimigo`],
  intro: [
    `5º mês de 1560. Imagawa Yoshimoto, senhor de Suruga, Tōtōmi e Mikawa, entrou em Owari com um grande exército.`,
    `Ninguém sabe o tamanho exato desse exército. As estimativas vão de 20.000 a 40.000. O lado Oda tem apenas uma fração disso.`,
    `No leste de Owari, fortes dos Oda cercam os castelos de Narumi e Ōdaka, em poder dos Imagawa.`,
    `Você é Oda Nobunaga, de Owari. No Castelo de Kiyosu, um relatório após o outro diz que o exército Imagawa está se aproximando.`
  ],
  endings: [
    { title: `A cabeça do general inimigo`, text: `A cabeça de Imagawa Yoshimoto foi trazida à sua presença. Em menor número, você apostou tudo no único ponto que decidia a batalha, e venceu.` },
    { title: `Owari resiste por pouco`, text: `Owari sobreviveu, mas por muito pouco. O grande exército Imagawa continua intacto, e a fronteira segue tensa.` },
    { title: `A queda de Owari`, text: `O grande exército Imagawa engoliu Owari. O nome do clã Oda fica como uma pequena nota nas margens da história.` }
  ],
  epilogue: `Na história real, Imagawa Yoshimoto foi morto nesta batalha. Matsudaira Motoyasu, que estava no Castelo de Ōdaka e mais tarde se tornaria Tokugawa Ieyasu, voltou ao Castelo de Okazaki e rompeu com os Imagawa. Por volta de 1562, formou uma aliança com Nobunaga, conhecida como Aliança de Kiyosu. O clã Imagawa perdeu poder rapidamente depois disso. A Batalha de Okehazama tornou o nome de Nobunaga amplamente conhecido. Os historiadores ainda divergem sobre os detalhes da batalha, especialmente o caminho que Nobunaga tomou para chegar ao quartel-general inimigo.`,
  turns: [
    {
      clock: `18º dia do 5º mês, noite`,
      title: `Noite no Castelo de Kiyosu`,
      sit: `O grande exército de Imagawa Yoshimoto entrou em Owari. As forças Imagawa já se posicionaram no Castelo de Kutsukake, e dizem que esta noite Matsudaira Motoyasu levou suprimentos para o Castelo de Ōdaka. Pela manhã, os fortes de Marune e Washizu, que vigiam Ōdaka, provavelmente serão atacados. O lado Oda pode pôr em campo, no máximo, alguns milhares de homens. Os vassalos mais antigos, reunidos no Castelo de Kiyosu, insistem para que você resista dentro do castelo.`,
      rep: [
        { f: `Vassalo veterano`, t: `Se defendermos o Castelo de Kiyosu, podemos aguentar por um tempo. O exército Imagawa é enorme. Não temos chance em campo aberto.` },
        { f: `Chefe dos batedores`, t: `Os Imagawa estão usando os castelos de Narumi e Ōdaka como base. Parece que já terminaram de levar suprimentos para Ōdaka.` },
        { f: `Um dos vassalos`, t: `Um exército tão longe de casa não consegue se alimentar. Se defendermos o castelo, voltarão para Suruga em poucos dias.`, why: `Os Imagawa tinham um ponto de apoio dentro de Owari, em Narumi e Ōdaka, e os suprimentos já haviam sido levados para Ōdaka. Se Nobunaga tivesse se trancado no castelo, não havia aliado para socorrê-lo. Ele provavelmente ficaria isolado enquanto os fortes caíam um a um.` }
      ],
      inv: `Você enviou batedores para observar Narumi e Ōdaka. Os dois castelos têm tropas e suprimentos Imagawa, prontos para uma longa permanência. Não há sinal de que algum senhor vizinho vá mandar ajuda.`,
      adv: {
        c: `Quando se está em menor número, o procedimento padrão é defender o castelo. Cedo ou tarde os Imagawa ficarão sem comida e recuarão.`,
        a: `Vamos marchar com tudo esta noite e enfrentá-los na fronteira. Se esperarmos, os fortes simplesmente cairão.`,
        d: `Eles nos superam várias vezes. Nossas chances são baixas em campo e baixas num cerco. O melhor valor esperado é esconder nosso jogo até o inimigo mostrar uma fraqueza.`
      },
      flawWhy: `Minerva presumiu que um exército longe de casa logo recuaria. Na verdade, os Imagawa tinham castelos e suprimentos dentro de Owari e podiam ficar por muito tempo.`,
      opt: [
        { l: `Resistir no Castelo de Kiyosu`, d: `Reforce as defesas do castelo e espere o exército Imagawa se retirar.`,
          ok: `As defesas do castelo estão sólidas. Mas os homens nos fortes começam a se sentir abandonados.`,
          ng: `O exército Imagawa tomou os fortes um a um e começou a fechar o cerco sobre Kiyosu. O moral dentro do castelo cai a cada dia.`,
          tl: `Nobunaga resiste no Castelo de Kiyosu. O exército Imagawa toma os fortes de Owari um após o outro.` },
        { l: `Não revelar nada e esperar a hora de atacar`, d: `Mande os vassalos para casa sem decidir nada. Fique pronto para agir no momento em que o plano do inimigo ficar claro.`,
          ok: `O conselho de guerra terminou em conversa fiada. Os vassalos veteranos saíram inquietos, mas nada do plano dos Oda chegou aos Imagawa.`,
          ng: `Os vassalos veteranos cochichavam: “Quando a sorte acaba, até o espelho da sabedoria se turva.” A inquietação se espalha pelo clã.` },
        { l: `Marchar com todo o exército esta noite`, d: `Reúna todos os homens que puder e marche durante a noite rumo aos fortes da fronteira.`,
          ok: `Os homens partiram animados, mas as fileiras se desfizeram nas estradas escuras. Você vai enfrentar o grande exército com soldados cansados.`,
          ng: `Batedores Imagawa perceberam a marcha noturna. O grande exército estava à espera, e você perdeu muitos homens.`,
          tl: `Nobunaga marcha à noite. O exército Imagawa, à espera, causa pesadas baixas.` }
      ],
      hist: `Segundo o Shinchō Kōki, a crônica da vida de Nobunaga, ele não falou sobre a guerra naquela noite. Conversou sobre amenidades e mandou os vassalos para casa. Dizem que os vassalos veteranos comentaram, consternados: “Quando a sorte acaba, até o espelho da sabedoria se turva.” Ninguém sabe o que Nobunaga pensava naquela noite sobre defender o castelo ou marchar.`,
      lesson: `Quando se está em menor número, esconda suas cartas para poder escolher o momento de agir. Mas o silêncio tem um preço: a inquietação de quem segue você.`,
      histTl: `Não revelou nenhum plano no conselho de guerra e mandou os vassalos para casa`
    },
    {
      clock: `19º dia do 5º mês, antes do amanhecer`,
      title: `Os fortes estão sob ataque`,
      sit: `Antes do amanhecer, mensageiros chegam dos fortes de Marune e Washizu. O ataque Imagawa começou. As tropas de Matsudaira Motoyasu estão atacando Marune. São cerca de 12 km de Kiyosu a Atsuta, e os fortes ficam ainda mais longe. Seus vassalos ainda não se reuniram todos no castelo.`,
      rep: [
        { f: `Mensageiro do forte de Marune`, t: `O inimigo ataca desde antes do amanhecer. Os homens do forte estão lutando com bravura.` },
        { f: `Oficial da guarda do castelo`, t: `Muitos vassalos ainda estão em casa. Vai levar tempo até que todos se reúnam.` },
        { f: `Um dos estafetas`, t: `Os fortes são resistentes. Vão aguentar pelo menos dois ou três dias. Não há necessidade de sair correndo.`, why: `Os fortes de Marune e Washizu caíram antes do meio-dia do dia 19. Sakuma Morishige e outros comandantes foram mortos. Esperar não os teria salvado. Teria custado a Nobunaga a própria chance de atacar.` }
      ],
      inv: `Você voltou a interrogar o mensageiro. O inimigo é muitas vezes mais numeroso que os homens do forte. A resposta dele: o forte não vai aguentar muito.`,
      adv: {
        c: `Não podemos abandonar os homens nos fortes. Vamos mandar uma força de socorro agora mesmo.`,
        a: `Se você sair em pessoa, os homens seguirão. Não há tempo para esperar que todos se reúnam.`,
        d: `Quanto mais homens tivermos, maiores as chances. Um relato diz que os fortes aguentam dois ou três dias. Devemos esperar até o exército inteiro estar pronto.`
      },
      flawWhy: `Laplace incluiu nos cálculos a afirmação sem fundamento de que “os fortes vão aguentar dias”. Cada momento de espera entrega a iniciativa ao inimigo.`,
      opt: [
        { l: `Sair com poucos homens e reunir o exército em Atsuta`, d: `Não espere por todos. Vá na frente. Marque Atsuta como ponto de encontro e reúna lá os homens que vierem atrás.`,
          ok: `Você dançou o Atsumori, engoliu uma tigela de arroz de pé e partiu a cavalo. Quando chegou a Atsuta, os homens chegavam um após o outro.`,
          ng: `Você partiu, mas os homens que vêm atrás demoram a alcançá-lo. A espera em Atsuta está ficando longa.` },
        { l: `Esperar em Kiyosu até o exército estar pronto`, d: `Parta só depois que todos se reunirem e as fileiras estiverem em ordem.`,
          ok: `O exército se reuniu, mas era quase meio-dia quando você partiu. Os fortes já haviam caído.`,
          ng: `Enquanto você esperava, os dois fortes caíram e o exército Imagawa fez o movimento seguinte. O boato correu pelo clã: “Nosso senhor não se mexe.”`,
          tl: `Nobunaga espera em Kiyosu que o exército se reúna. Os fortes caem, e ele perde a chance.` },
        { l: `Mandar os homens disponíveis socorrer os fortes`, d: `Envie à frente as tropas que já estão no castelo para ajudar a defender os fortes.`,
          ok: `A força de socorro chegou aos fortes, mas foi repelida pela superioridade numérica do inimigo.`,
          ng: `A pequena força de socorro foi cercada pelos Imagawa antes de chegar aos fortes.`,
          tl: `Nobunaga manda uma pequena força de socorro aos fortes. Os Imagawa a barram.` }
      ],
      hist: `Segundo o Shinchō Kōki, ao saber que os fortes estavam sob ataque, Nobunaga dançou um trecho da balada dramática Atsumori: “Cinquenta anos da vida de um homem, comparados ao reino dos céus, não passam de um sonho e uma ilusão.” Vestiu a armadura, comeu de pé e partiu a cavalo. Dizem que, a princípio, só um punhado de cavaleiros o acompanhou. Quando chegou a Atsuta, já subia fumaça dos lados de Marune e Washizu.`,
      lesson: `Esperar que todos se reúnam nem sempre é a melhor escolha. Se o líder avança, os outros seguem. Marcando um ponto de encontro, é possível ter velocidade e números.`,
      histTl: `Dançou o Atsumori e partiu. Reuniu o exército em Atsuta.`
    },
    {
      clock: `19º dia do 5º mês, manhã`,
      title: `Forte de Zenshōji`,
      sit: `De Atsuta, você passou pelo forte de Tange e entrou no forte de Zenshōji, que fica de frente para o Castelo de Narumi. Chegou a notícia de que Marune e Washizu caíram. Os homens que seguiram você estão se reunindo em Zenshōji. O Castelo de Narumi, bem à sua frente, está ocupado por tropas Imagawa. Onde está a força principal de Imagawa Yoshimoto, você ainda não sabe.`,
      rep: [
        { f: `Chefe dos batedores`, t: `A força principal dos Imagawa parece ter saído do Castelo de Kutsukake rumo ao oeste. Não está claro para onde vai.` },
        { f: `Comandante do forte`, t: `Ainda temos menos de 2.000 homens aqui.` },
        { f: `Um dos vassalos`, t: `O Castelo de Narumi está mal defendido. Um bom assalto e ele cai.`, why: `O Castelo de Narumi estava sob o comando de Okabe Motonobu, um comandante veterano dos Imagawa. Mesmo depois da morte de Yoshimoto, Okabe não desistiu do castelo. Dizem que só o entregou em troca da cabeça de Yoshimoto. Um ataque teria custado a Nobunaga seus poucos homens nas muralhas.` }
      ],
      inv: `Você enviou batedores para observar o Castelo de Narumi. As defesas são fortes, e o comandante é Okabe Motonobu, bem conhecido entre os Imagawa.`,
      adv: {
        c: `Enquanto somos poucos, devemos ficar onde estamos e reunir homens aqui. Vamos mandar batedores procurar a força principal.`,
        a: `O Castelo de Narumi está mal guarnecido. Tomando o castelo à nossa frente, quebramos o ponto de apoio do inimigo.`,
        d: `A maior variável, a posição da força principal, é desconhecida. Primeiro devemos melhorar a precisão das nossas informações.`
      },
      flawWhy: `Ares engoliu um relato não verificado de que Narumi estava “mal defendido”. Se os poucos homens que você tem forem gastos num cerco, não sobrará nada para enfrentar a força principal.`,
      opt: [
        { l: `Atacar o Castelo de Narumi`, d: `Tome o castelo Imagawa à sua frente e quebre o ponto de apoio do inimigo.`,
          ok: `Você rompeu as defesas externas, mas o castelo não caiu. Seus homens estão exaustos.`,
          ng: `Muitos homens caíram sob o fogo vindo do castelo. Não resta força para procurar a força principal dos Imagawa.`,
          tl: `Nobunaga ataca o Castelo de Narumi, não consegue tomá-lo, e seu exército fica desgastado.` },
        { l: `Reunir homens em Zenshōji e enviar batedores`, d: `Junte homens no forte para aumentar seus números. Ao mesmo tempo, mande batedores procurar a força principal dos Imagawa.`,
          ok: `Os homens se reuniram no forte de Zenshōji. Os batedores começaram a informar que a força principal dos Imagawa parecia ir na direção de Okehazama.`,
          ng: `Os homens se reuniram, mas os relatos dos batedores se contradizem. Você ainda não consegue localizar a força principal.` },
        { l: `Voltar a Kiyosu e defender o castelo`, d: `Os fortes caíram. Não corra riscos. Leve os homens de volta a Kiyosu.`,
          ok: `Os homens voltaram a Kiyosu em segurança. Mas um clima pesado paira sobre os vassalos que perderam os fortes.`,
          ng: `No caminho de volta, um boato se espalhou por Owari: “Nobunaga fugiu.” Alguns começam a pensar em mudar de lado.`,
          tl: `Nobunaga volta a Kiyosu. Os senhores locais de Owari começam a vacilar.` }
      ],
      hist: `Nobunaga foi de Atsuta, passando pelo forte de Tange, até o forte de Zenshōji e reuniu ali o seu exército. O Shinchō Kōki registra que ele tinha menos de 2.000 homens nesse momento. Os dois fortes já haviam caído, e Sakuma Morishige e outros comandantes tinham sido mortos.`,
      lesson: `Antes de agarrar o prêmio à sua frente, verifique onde está o verdadeiro objetivo. Guarde sua força limitada para o ponto que mais importa.`,
      histTl: `Reuniu o exército no forte de Zenshōji`
    },
    {
      clock: `19º dia do 5º mês, por volta do meio-dia`,
      title: `Rumo ao forte de Nakajima`,
      sit: `Sassa Masatsugu e Senshū Suetada atacaram a vanguarda Imagawa com cerca de 300 homens. Foram repelidos, e chegou a notícia de que os dois foram mortos. Você pensa em avançar até o forte de Nakajima. Os vassalos veteranos dizem: “O caminho para Nakajima é uma trilha única entre arrozais fundos. O inimigo vai ver como somos poucos.” Eles agarraram as rédeas do seu cavalo para detê-lo.`,
      rep: [
        { f: `Vassalo veterano`, t: `O caminho para o forte de Nakajima é uma trilha única entre arrozais fundos. Se avançarmos, o inimigo verá como temos poucos homens.` },
        { f: `Chefe dos batedores`, t: `A força principal dos Imagawa parece ter parado perto de Okehazama-yama.` },
        { f: `Soldado que fugiu de volta`, t: `As tropas Imagawa que mataram o senhor Sassa estão vindo contra nós com o exército inteiro!`, why: `Sassa e Senshū foram mortos por parte da vanguarda Imagawa. Diz-se que a força principal permaneceu nessa hora perto de Okehazama-yama. Para soldados derrotados, o inimigo sempre parece maior do que é.` }
      ],
      inv: `Você enviou outro batedor para conferir. Não há nenhum grande exército avançando sobre você. A força principal dos Imagawa parece continuar perto de Okehazama-yama.`,
      adv: {
        c: `O senhor Sassa e os outros foram mortos, e o inimigo está se aproximando. Devemos recuar e nos reagrupar em Kiyosu.`,
        a: `Quanto mais avançarmos, mais cedo chegamos à força principal. Se hesitarmos, a chance vai desaparecer.`,
        d: `Ir para Nakajima implica alta probabilidade de revelar nossos números. O racional é esperar aqui até termos certeza da posição da força principal.`
      },
      flawWhy: `Minerva acreditou no relato dos soldados derrotados tal como veio. Só parte da vanguarda avançava. A força principal não tinha se movido.`,
      opt: [
        { l: `Livrar-se dos vassalos e avançar até Nakajima`, d: `Afaste as mãos deles, siga pela trilha única entre os arrozais e entre no forte de Nakajima. Encurte de uma vez a distância até a força principal.`,
          ok: `Você entrou no forte de Nakajima. Os Imagawa não parecem se importar com o movimento de uma força tão pequena. Agora você está mais perto da força principal.`,
          ng: `Batedores Imagawa viram claramente sua coluna na trilha única. A vanguarda inimiga se virou e começou a se entrincheirar.` },
        { l: `Ficar em Zenshōji e localizar a força principal`, d: `Mantenha seus poucos homens escondidos e espere os batedores. Descubra onde está a força principal e como se move, e então ataque de uma vez.`,
          ok: `Os batedores voltaram um após o outro, e ficou claro que a força principal dos Imagawa descansava em Okehazama-yama. Você pode escolher a linha de ataque sem revelar seus números.`,
          ng: `O tempo escorreu enquanto você esperava. Os homens estão frustrados por não poder avançar.`,
          tl: `Nobunaga espera os batedores em Zenshōji e só avança depois de localizar a força principal dos Imagawa.` },
        { l: `Recuar e reagrupar em Kiyosu`, d: `Com Sassa e Senshū mortos, não há como lutar com os homens que você tem.`,
          ok: `Os homens voltaram a Kiyosu. Mas, perdidos os fortes e a vanguarda, um sentimento de derrota paira sobre o clã.`,
          ng: `A vanguarda Imagawa alcançou você no caminho de volta. A retaguarda foi abatida, e o resto dos homens se dispersou.`,
          tl: `Depois que Sassa e Senshū são mortos, Nobunaga recua com o exército.` }
      ],
      hist: `Segundo o Shinchō Kōki, os vassalos veteranos agarraram as rédeas do seu cavalo, mas Nobunaga se livrou deles e foi para o forte de Nakajima. Depois, tentou avançar também a partir de Nakajima. Diz-se que animou os homens com palavras no sentido de: “O inimigo passou a noite levando suprimentos para Ōdaka e está esgotado. Nós estamos descansados.” No fim, o avanço compensou, mas foi também um movimento arriscado, que mostrou ao inimigo como ele tinha poucos homens.`,
      lesson: `Um lance ousado que dá certo não foi necessariamente o melhor lance. Ao olhar para trás, julgue separadamente o resultado e a qualidade da decisão.`,
      histTl: `Livrou-se dos vassalos e avançou até o forte de Nakajima`
    },
    {
      clock: `19º dia do 5º mês, início da tarde`,
      title: `O aguaceiro`,
      sit: `O céu escurece de repente, e começa a cair uma chuva violenta, como se atirassem pedras e gelo. Na chuva e no vento, nenhum dos lados enxerga bem o outro. Os batedores informam que a força principal de Imagawa Yoshimoto está descansando perto de Okehazama-yama. Você tem menos de 2.000 homens. Quando a chuva parar, o inimigo também poderá vê-lo.`,
      rep: [
        { f: `Chefe dos batedores`, t: `A força principal dos Imagawa montou acampamento perto de Okehazama-yama e está descansando. Parecem relaxados.` },
        { f: `Um dos soldados`, t: `A chuva está batendo no rosto do inimigo. Eles não devem conseguir nos ver bem.` },
        { f: `Um dos vassalos`, t: `A força principal dos Imagawa já deixou Okehazama-yama e entrou no Castelo de Ōdaka. Se atacarmos agora, golpearemos o vazio.`, why: `Diz-se que a força principal de Yoshimoto ainda estava perto de Okehazama-yama nessa hora. Se Nobunaga tivesse acreditado nesse relato e recuado, teria perdido uma chance que jamais voltaria.` }
      ],
      inv: `Você mandou os batedores de volta para a chuva. Os estandartes da força principal dos Imagawa continuam perto de Okehazama-yama.`,
      adv: {
        c: `Ataque parte da vanguarda e se retire. Preservamos os homens e a honra. Avançar fundo até o quartel-general deles é perigoso demais.`,
        a: `No instante em que a chuva parar, devemos investir direto contra o quartel-general de Yoshimoto.`,
        d: `Eles nos superam em mais de dez para um. Há também um relato de que a força principal foi para Ōdaka. Pelo valor esperado, a retirada é a escolha racional.`
      },
      flawWhy: `Laplace comparou apenas o tamanho total dos exércitos. Os homens que guardavam Yoshimoto no quartel-general em descanso eram muito menos que o exército inteiro. E o relato de que a força principal havia se movido nunca foi verificado.`,
      opt: [
        { l: `Investir contra o quartel-general quando a chuva parar`, d: `Reúna todos os homens e, no instante em que a chuva passar, ataque o quartel-general e nada mais.`,
          ok: `Quando a chuva passou, seus homens investiram. O quartel-general Imagawa desmoronou, e Yoshimoto tentou escapar, protegido por algumas centenas de homens. Hattori Koheita o atacou com a lança, e Mōri Shinsuke cortou-lhe a cabeça.`,
          ng: `A carga chegou ao quartel-general, mas os homens que guardam Yoshimoto lutam ferozmente. Seus soldados estão caindo um após o outro.` },
        { l: `Atacar parte da vanguarda Imagawa e se retirar`, d: `Não avance fundo até o quartel-general. Derrote o inimigo mais próximo e preserve a honra.`,
          ok: `Você rompeu parte da vanguarda e se retirou. Mas o grande exército Imagawa permanece intocado.`,
          ng: `Enquanto você atacava a vanguarda, a chuva parou e a força principal dos Imagawa veio socorrer. Você se retirou depois de perder muitos homens.`,
          tl: `Nobunaga ataca apenas a vanguarda Imagawa e se retira. A força principal permanece intocada.` },
        { l: `Recuar e esperar outra chance`, d: `A força principal talvez já tenha ido para Ōdaka. Use a chuva para encobrir a retirada.`,
          ok: `Os homens voltaram em segurança. Mas o exército Imagawa avançou mais fundo em Owari, e uma chance como essa nunca mais apareceu.`,
          ng: `Depois de se retirar, você soube que a força principal ainda estava em Okehazama-yama. Seus vassalos estão profundamente desanimados.`,
          tl: `Nobunaga se retira encoberto pela chuva. O exército Imagawa avança mais fundo em Owari.` }
      ],
      hist: `Segundo o Shinchō Kōki, quando a chuva parou, Nobunaga empunhou ele mesmo uma lança e atacou com um grande brado. O quartel-general Imagawa desmoronou. Yoshimoto tentou escapar, protegido por cerca de 300 cavaleiros, mas Hattori Koheita o atacou com a lança e Mōri Shinsuke cortou-lhe a cabeça. Não está claro que caminho Nobunaga tomou para chegar ao quartel-general. A ideia de que contornou o morro para um ataque surpresa se difundiu por estudos da era Meiji. Nos últimos anos, também ganhou apoio a visão, baseada no Shinchō Kōki, de que ele atacou de frente, e as opiniões continuam divididas. Há ainda uma história de que Yanada Masatsuna recebeu a maior recompensa por informar onde estava a força principal dos Imagawa, mas ela só aparece em escritos posteriores.`,
      lesson: `Para vencer um grande exército, não lute contra o exército inteiro. Encontre o único ponto que decide a batalha e concentre ali toda a sua força.`,
      histTl: `Investiu contra o quartel-general depois do aguaceiro e matou Imagawa Yoshimoto`
    }
  ]
};

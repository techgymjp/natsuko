window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Los Barcos Negros`,
  sub: `Los barcos que despertaron a un país dormido`,
  year: `1853 a 1854`,
  place: `Castillo de Edo, Uraga y Yokohama`,
  role: `Consejero principal del shogunato Tokugawa`,
  roleNote: `En el lugar de Abe Masahiro`,
  meters: [`Margen para evitar la guerra`, `Autoridad del shogunato`, `Defensa costera`],
  intro: [
    `1853. Desde hace más de 200 años, Japón mantiene contacto solo con unos pocos países extranjeros.`,
    `El shogunato sabe que la China Qing perdió la Guerra del Opio contra Gran Bretaña.`,
    `El año anterior, el puesto comercial neerlandés en Nagasaki avisó que una flota estadounidense se dirigía a Japón.`,
    `Eres Abe Masahiro, el principal miembro del consejo del shogun. El 8 de julio de 1853 llega un informe urgente: unos extraños barcos negros han aparecido frente a Uraga.`
  ],
  endings: [
    { title: `Protegido sin un disparo`, text: `Sin disparar un solo tiro, el país quedó a las puertas de una nueva era. Ganaste tiempo y lo usaste para prepararte.` },
    { title: `Autoridad sacudida`, text: `Se evitó la guerra. Pero muchos empezaron a dudar de la forma en que el shogunato tomaba sus decisiones.` },
    { title: `Una bahía en llamas`, text: `El estruendo de los cañones resonó en la bahía de Edo. Un conflicto iniciado sin preparación dejó profundas cicatrices en el país.` }
  ],
  epilogue: `En la historia real, después del Tratado de Kanagawa, Japón firmó acuerdos similares con Gran Bretaña, Rusia y los Países Bajos. Abe Masahiro impulsó las baterías costeras de Shinagawa, el ascenso de funcionarios capaces y la fundación del Centro de Entrenamiento Naval de Nagasaki. Murió en 1857, todavía treintañero. Al año siguiente, bajo el primer ministro Ii Naosuke, el shogunato firmó con Estados Unidos el Tratado de Amistad y Comercio, que permitió el comercio.`,
  turns: [
    {
      clock: `8 de julio de 1853, noche`,
      title: `Barcos negros frente a Uraga`,
      sit: `Cuatro buques de guerra estadounidenses han echado anclas frente a Uraga. Dos de ellos son vapores que avanzan envueltos en su propio humo. La escuadra está al mando del comodoro Perry, comandante de la Escuadra de las Indias Orientales. Dice traer una carta del presidente y rechaza las peticiones de ir a Nagasaki. La magistratura de Uraga pide órdenes. Hace once años, el shogunato abandonó su orden de expulsar a los barcos extranjeros. La política actual es darles leña y agua y despedirlos pacíficamente.`,
      rep: [
        { f: `Magistratura de Uraga`, t: `Uno de nuestros oficiales se acercó al buque insignia, pero Perry dice que solo se reunirá con un funcionario de alto rango.` },
        { f: `Dominio que vigila la bahía de Edo`, t: `Enviamos tropas a vigilar la costa, pero no tenemos suficientes cañones, y los que tenemos son malos.` },
        { f: `Funcionario de defensa costera`, t: `Los cañones de nuestras baterías de la bahía de Edo pueden ahuyentarlos fácilmente. No hay nada que temer de los barcos extranjeros.`, why: `Las baterías de la bahía de Edo de la época eran muy inferiores a los cañones de los buques estadounidenses, en alcance y en potencia. En un intercambio de fuego, las baterías y los pueblos costeros probablemente habrían sufrido daños sin poder responder.` }
      ],
      inv: `Hiciste comparar los cañones de las baterías de Uraga con los de los barcos negros. Los de los barcos tienen mayor alcance y son muchísimos más. La respuesta: en un duelo de artillería no hay posibilidad de ganar.`,
      adv: {
        c: `Si estalla la guerra, los pueblos de la bahía de Edo arderán primero. Debemos manejar esto con calma y ganar tiempo.`,
        a: `Dicen que nuestras baterías pueden ahuyentarlos fácilmente. Si ahora mostramos debilidad, se aprovecharán.`,
        d: `Según los precedentes, los barcos extranjeros han obedecido cuando se les dijo que fueran a Nagasaki. Seguir las reglas es el camino más seguro.`
      },
      flawWhy: `Ares confió en la afirmación de que las baterías podían “ahuyentarlos fácilmente”. Nadie había comparado de verdad las baterías con los cañones de los barcos negros.`,
      opt: [
        { l: `Ordenar que expulsen a los barcos`, d: `Ordenar a las baterías que abran fuego contra los barcos negros y los obliguen a irse.`,
          ok: `Sorprendida por los disparos, la escuadra se retiró un tiempo mar adentro. Pero Perry anunció represalias y llevó sus barcos más adentro de la bahía de Edo.`,
          ng: `El fuego de respuesta de los barcos negros silenció las baterías, y estallaron incendios en las aldeas costeras.`,
          tl: `El shogunato dispara contra los barcos negros. La respuesta estadounidense daña la costa.` },
        { l: `Actuar con calma y reforzar la costa`, d: `Ordenar a la magistratura que evite todo choque y gane tiempo para decidir qué hacer con la carta. Que los dominios refuercen la guardia en la bahía de Edo.`,
          ok: `La magistratura trató con calma a los estadounidenses y ganó tiempo. Los guardias cubrieron las orillas de la bahía de Edo.`,
          ng: `Las conversaciones fueron tranquilas, pero corrió por Edo el rumor de que “los barcos extranjeros van a atacar”, y la ciudad se alborotó.` },
        { l: `Seguir insistiendo en que vayan a Nagasaki`, d: `Explicar que Nagasaki es el único puerto para tratar con países extranjeros y exigir, según las reglas, que vayan allí.`,
          ok: `La magistratura repitió su exigencia de que fueran a Nagasaki. Perry se negó y envió botes de sondeo más adentro de la bahía de Edo.`,
          ng: `Perry endureció su postura y dio a entender que, si no aceptaban la carta, la llevaría él mismo a Edo.`,
          tl: `El shogunato insiste en Nagasaki. La escuadra estadounidense se adentra en la bahía de Edo.` }
      ],
      hist: `Un oficial de la magistratura de Uraga se acercó al buque insignia Susquehanna, pero Perry solo aceptaba reunirse con un funcionario de alto rango y se negó a ir a Nagasaki. El shogunato optó por evitar un choque y ordenó a los dominios vigilar la costa.`,
      lesson: `Si adoptas una línea dura sin conocer la fuerza del otro, puedes llegar a un punto sin retorno. Primero mide la distancia entre su poder y el tuyo.`,
      histTl: `Evitó un choque y reforzó la guardia en la bahía de Edo`
    },
    {
      clock: `Hacia el 11 de julio de 1853`,
      title: `¿Aceptar la carta?`,
      sit: `Perry deja entrever que, si no aceptan la carta, navegará hacia Edo y la entregará él mismo. Sus barcos han entrado muy adentro de la bahía de Edo y han empezado a sondearla. El shogun Tokugawa Ieyoshi está enfermo en cama. Algunos en el shogunato dicen que el simple hecho de aceptar la carta equivaldría a acceder a abrir el país.`,
      rep: [
        { f: `Magistratura de Uraga`, t: `Perry dice que la respuesta no tiene que ser inmediata. Lo que quiere primero es que aceptemos la carta.` },
        { f: `Magistratura de la ciudad de Edo`, t: `Edo está alborotada. Algunos salen a ver los barcos negros y otros huyen de la ciudad.` },
        { f: `Funcionario que estudió los precedentes`, t: `Hace siete años, los barcos de Biddle simplemente se fueron cuando nos negamos a aceptar nada. Si nos negamos con firmeza, este también se irá.`, why: `A diferencia de Biddle, Perry estaba dispuesto a quedarse aunque lo rechazaran. Llegó con vapores y sondeó muy adentro de la bahía de Edo. Si el shogunato hubiera seguido negándose, podría haber estallado un choque a las puertas de Edo.` }
      ],
      inv: `Pediste a la magistratura de Uraga detalles sobre Perry. A diferencia de Biddle, no muestra señales de retroceder si lo rechazan. Sus botes de sondeo siguen adentrándose en la bahía de Edo.`,
      adv: {
        c: `Aceptemos la carta y digámosles que nos tomaremos tiempo para responder. Ahora lo primero es evitar un choque.`,
        a: `Si la aceptamos, rechacemos sus exigencias en el acto. Digamos claramente que no permitiremos ni comercio ni puertos.`,
        d: `Según el precedente, los barcos de Biddle se fueron al ser rechazados. Si respondemos igual, creo que eso da la mayor probabilidad de que se vayan.`
      },
      flawWhy: `Laplace aplicó el último caso tal cual. Esta vez, tanto la naturaleza de la escuadra como la determinación de su comandante eran distintas.`,
      opt: [
        { l: `Aceptar la carta y responder el año próximo`, d: `Preparar un lugar de reunión en Kurihama, cerca de Uraga, y aceptar la carta. Decir que la respuesta vendrá después y no prometer nada en el momento.`,
          ok: `El 14 de julio, el magistrado de Uraga recibió la carta en Kurihama. Perry dijo que volvería el año siguiente por la respuesta, y la escuadra zarpó.`,
          ng: `La carta fue aceptada, pero en Edo se alzaron voces gritando que “el shogunato se ha inclinado ante los extranjeros”.` },
        { l: `Rechazar la carta y enviarlos a Nagasaki`, d: `Atenerse a las reglas del país y negarse a aceptarla aquí.`,
          ok: `Perry mostró su disgusto, pero de momento se retiró mar adentro. No ha abandonado su plan de adentrarse en la bahía de Edo.`,
          ng: `La escuadra se adentró en la bahía, tan cerca que se veía desde Edo. La ciudad cayó en el caos.`,
          tl: `El shogunato rechaza la carta. La escuadra estadounidense se acerca a Edo.` },
        { l: `Aceptarla y rechazar las exigencias al instante`, d: `Aceptar la carta, pero decirles allí mismo que no se permitirá ni comercio ni puertos abiertos.`,
          ok: `La postura del shogunato quedó clara. Pero Perry se fue diciendo: “La próxima vez vendré con una flota mayor”.`,
          ng: `Perry endureció su actitud tras el rechazo y amplió el sondeo de la bahía de Edo.`,
          tl: `El shogunato rechaza las exigencias al recibir la carta. Los estadounidenses endurecen su postura.` }
      ],
      hist: `El shogunato decidió aceptar la carta. El 14 de julio, los magistrados de Uraga recibieron en Kurihama la carta del presidente Fillmore. La respuesta se aplazó hasta el año siguiente, y Perry dejó la bahía de Edo el 17 de julio. Poco después, el 27 de julio, murió el shogun Ieyoshi.`,
      lesson: `Lo que funcionó antes no siempre volverá a funcionar. Antes de apoyarte en un precedente, comprueba si el otro y la situación son los mismos de la vez anterior.`,
      histTl: `Aceptó la carta en Kurihama y aplazó la respuesta al año siguiente`
    },
    {
      clock: `Agosto de 1853`,
      title: `¿Pedir opiniones?`,
      sit: `El shogun Ieyoshi ha muerto, y su sucesor Iesada tiene mala salud. Perry volverá el año próximo por una respuesta. ¿Debe el shogunato decidir solo o pedir su parecer a los daimyo y a sus propios funcionarios? Hasta ahora, el consejo del shogun ha manejado los asuntos exteriores. Consultar incluso a los daimyo externos, los señores ajenos al círculo cercano de los Tokugawa, sería algo inaudito.`,
      rep: [
        { f: `Enviado del dominio de Mito`, t: `Tokugawa Nariaki, antiguo señor de Mito, pide una postura firme ante los extranjeros.` },
        { f: `Oficina de finanzas`, t: `Construir baterías costeras y grandes barcos costará una suma enorme. No se puede hacer sin la ayuda de los dominios.` },
        { f: `Uno de tus asistentes`, t: `La gran mayoría de los daimyo quiere que se expulse a los barcos el año próximo. Esa es la voluntad de la nación.`, why: `Las opiniones que de hecho llegaron fueron variadas. Muchas decían que Japón debía evitar la guerra mientras demoraba la respuesta, y solo algunas pedían expulsar los barcos de inmediato. Hablar de “la voluntad de la nación” antes de reunir las opiniones era prematuro.` }
      ],
      inv: `Leíste y comparaste las cartas que ya habían llegado de los daimyo. Sus pareceres están dispersos, y no muchos piden claramente expulsar los barcos.`,
      adv: {
        c: `Es un asunto de importancia nacional. Debemos pedir su parecer a los daimyo y a nuestros funcionarios. Si todos ayudan a decidir, todos seguirán.`,
        a: `La gran mayoría de los daimyo quiere expulsar a los barcos. Debemos seguir la voluntad de la nación y decidir expulsarlos el año próximo.`,
        d: `Si la pregunta es vaga, las respuestas suelen ser vagas también. Es más eficiente presentar un borrador de política, pedir opiniones sobre él y preparar las defensas a la vez.`
      },
      flawWhy: `Ares estaba seguro de que opiniones aún no reunidas eran “la voluntad de la nación”. Una política basada en ese supuesto lleva directo a un choque el año siguiente.`,
      opt: [
        { l: `Pedir opinión a daimyo y funcionarios`, d: `Mostrarles una traducción de la carta y aceptar opiniones escritas incluso de los daimyo externos y los funcionarios del shogunato.`,
          ok: `Llegaron varios cientos de opiniones escritas. Tener voz en un asunto nacional hizo que muchos quisieran ayudar al shogunato.`,
          ng: `Las opiniones se dividieron y no surgió ningún plan decisivo. También abrió la puerta a que los daimyo externos tuvieran voz en la política del shogunato.` },
        { l: `Proponer un borrador y acelerar las defensas`, d: `Primero presentar el plan del shogunato: “evitar la guerra y demorar la respuesta”. Pedir opiniones sobre él. A la vez, empezar a construir baterías costeras y grandes barcos.`,
          ok: `Los daimyo armaron sus opiniones en torno al plan del shogunato, y el debate convergió más fácilmente. Empezaron las obras de las baterías.`,
          ng: `Algunos daimyo refunfuñaron que “la conclusión estaba decidida de antemano”. Aun así, las defensas avanzaron.`,
          tl: `El shogunato presenta un borrador antes de consultar. El debate converge y la defensa costera avanza.` },
        { l: `Declarar la expulsión para el año próximo`, d: `Seguir la voluntad de la nación y decidir expulsar a Perry cuando vuelva.`,
          ok: `Quienes querían expulsar a los extranjeros celebraron la línea dura. Pero los funcionarios de defensa costera sabían mejor que nadie que faltaba fuerza para lograrlo.`,
          ng: `La noticia de la política llegó a los estadounidenses, y se esperaba una flota mayor en la siguiente visita.`,
          tl: `El shogunato declara que expulsará los barcos el año próximo. Aumenta el peligro de guerra.` }
      ],
      hist: `Abe Masahiro mostró a los daimyo una traducción de la carta y pidió opiniones ampliamente, incluso a los daimyo externos y a los funcionarios del shogunato. Se dice que también llegaron opiniones de gente del pueblo. La mayoría sostenía que Japón debía evitar la guerra mientras demoraba la respuesta. Ese mismo año, Abe empezó a construir las baterías costeras de Shinagawa y levantó la prohibición de construir grandes barcos. Consultar tan ampliamente hizo que la respuesta pareciera un esfuerzo nacional. Algunos historiadores lo ven también como un punto de inflexión que debilitó el sistema en el que solo el shogunato decidía los asuntos nacionales.`,
      lesson: `Reunir opiniones ampliamente importa. Pero una pregunta sin un borrador al cual reaccionar puede simplemente dispersar las respuestas.`,
      histTl: `Pidió ampliamente la opinión de daimyo y funcionarios del shogunato`
    },
    {
      clock: `Febrero de 1854`,
      title: `Perry regresa`,
      sit: `Perry ha regresado antes de lo anunciado. Su escuadra ha crecido a siete barcos, y más tarde a nueve. Esta vez ha fondeado frente a Koshiba, más cerca de Edo que antes. El shogunato le dijo que quiere reunirse en Uraga, pero Perry insiste en un lugar más cercano a Edo.`,
      rep: [
        { f: `Comisionados de recepción`, t: `Perry rechaza Uraga y quiere negociar en un lugar más cercano a Edo.` },
        { f: `Encargado de las obras de Shinagawa`, t: `Las obras de las baterías costeras avanzan, pero todavía no están terminadas.` },
        { f: `Funcionario de la magistratura de Uraga`, t: `Si le decimos con firmeza a Perry que vuelva a Uraga, obedecerá. La última vez, al final, entregó la carta en Kurihama, donde nosotros elegimos.`, why: `Esta vez Perry se negó a negociar en Uraga y siguió insistiendo en un lugar más cercano a Edo. Si el shogunato se hubiera empeñado en Uraga, la escuadra podría haber navegado hasta las puertas de Edo.` }
      ],
      inv: `Hiciste que los comisionados de recepción informaran en detalle sobre sus conversaciones con Perry. Perry ha dicho tajantemente que no piensa volver a Uraga.`,
      adv: {
        c: `La última vez, la entrega se hizo cerca de Uraga. Debemos seguir el procedimiento e insistir en Uraga.`,
        a: `No hay ninguna necesidad de darles un lugar para negociar. Digámosles que la respuesta es “no” y enviémoslos a casa de inmediato.`,
        d: `Yokohama, una aldea entre Uraga y Edo, cumple las condiciones de ambas partes. Es el punto medio óptimo.`
      },
      flawWhy: `Minerva se aferró al procedimiento de la vez anterior. Nunca verificó si el otro aceptaría de nuevo el mismo procedimiento.`,
      opt: [
        { l: `Levantar un salón en Yokohama y negociar`, d: `Construir un salón de recepción en la aldea de Yokohama, entre Uraga y Edo. Poner las conversaciones a cargo de Hayashi Fukusai, director de la academia confuciana del shogunato.`,
          ok: `Se levantó un salón de recepción en Yokohama, y las conversaciones empezaron en marzo. Hayashi enfrentó a Perry con calma.`,
          ng: `Las conversaciones empezaron en Yokohama, pero hubo duras críticas por dejar que los extranjeros se acercaran tanto a Edo.` },
        { l: `Seguir insistiendo en reunirse en Uraga`, d: `Seguir el mismo procedimiento que la última vez y decir que no habrá reunión en otro lugar que no sea Uraga.`,
          ok: `Mientras los mensajes iban y venían, la escuadra siguió fondeada. Las conversaciones no empezaron y el tiempo simplemente pasó.`,
          ng: `Perry perdió la paciencia y llevó la escuadra hasta las puertas de Edo. La ciudad entró en conmoción.`,
          tl: `El shogunato insiste en Uraga. La escuadra estadounidense se acerca a Edo.` },
        { l: `No negociar y entregar solo un rechazo`, d: `Entregarles una respuesta escrita que diga que no se permitirá ni comercio ni puertos abiertos, y exigir que se vayan.`,
          ok: `Entregaste la respuesta, pero Perry se negó a aceptarla y llevó la escuadra más adentro de la bahía de Edo.`,
          ng: `Perry dio a entender que podría cerrar la bahía de Edo. Si se cortaban las rutas marítimas, el arroz y las mercancías dejarían de llegar a Edo.`,
          tl: `El shogunato se niega a negociar. La escuadra estadounidense aprieta la presión sobre la bahía de Edo.` }
      ],
      hist: `Las conversaciones se fijaron en la aldea de Yokohama, entre Uraga y Edo. El shogunato nombró un equipo de comisionados de recepción encabezado por Hayashi Fukusai, y las negociaciones empezaron en marzo.`,
      lesson: `Separa las líneas que no puedes cruzar de los puntos que puedes ceder. No pongas en riesgo lo que de verdad quieres proteger solo por salvar las apariencias en lugares y procedimientos.`,
      histTl: `Levantó un salón de recepción en Yokohama y aceptó negociar`
    },
    {
      clock: `Marzo de 1854`,
      title: `Lo que dirá el tratado`,
      sit: `Las conversaciones en Yokohama continúan. Perry pide tres cosas: protección para los marineros estadounidenses náufragos, suministro de leña, agua, comida y carbón para sus barcos, y comercio. Hayashi, el negociador principal, quiere mantenerse firme contra el comercio. Debes decidir cuánto ceder.`,
      rep: [
        { f: `Comisionados de recepción`, t: `Perry es muy firme en cuanto a proteger a los náufragos y obtener suministros. Sobre el comercio, escucha nuestra explicación.` },
        { f: `Magistratura de Nagasaki`, t: `La China Qing perdió su guerra contra Gran Bretaña, entregó Hong Kong y fue obligada a abrir sus puertos.` },
        { f: `Oficial de defensa de la bahía de Edo`, t: `Si no permitimos también el comercio, Perry piensa iniciar una guerra de inmediato.`, why: `Cuando Hayashi rechazó el comercio durante las conversaciones, Perry no insistió demasiado y aceptó un tratado sin comercio. No había necesidad de permitirlo de golpe.` }
      ],
      inv: `Releíste las actas de los comisionados de recepción. Incluso después de que se rechazara el comercio, Perry no abandonó las conversaciones. Los suministros y la protección de los náufragos parecen ser lo que más le importa.`,
      adv: {
        c: `Concedemos protección a los náufragos y suministros por simple humanidad, y rechazamos el comercio. Con esa línea, también podemos proteger al país.`,
        a: `No hace falta conceder nada. Si les das una cosa, exigirán una tras otra.`,
        d: `En el caso de China, el costo de negarse hasta el final fue la guerra y la pérdida de territorio. Para reducir a cero la probabilidad de conflicto, lo racional es permitir también el comercio.`
      },
      flawWhy: `Laplace metió directamente en sus probabilidades el informe de que “negar el comercio significa guerra”. Nunca determinó qué era lo que el otro de verdad no podía ceder.`,
      opt: [
        { l: `Abrir Shimoda y Hakodate, sin comercio`, d: `Aceptar proteger a los náufragos y suministrar leña, agua, comida y carbón. Abrir los puertos de Shimoda y Hakodate con ese fin. No permitir el comercio.`,
          ok: `El 31 de marzo se firmó el Tratado de Kanagawa. Se abrieron Shimoda y Hakodate, y el comercio quedó fuera.`,
          ng: `El tratado se firmó. Pero quienes querían expulsar a los extranjeros culparon al shogunato de “abrir el país”.` },
        { l: `Permitir también el comercio`, d: `Para asegurarse de evitar la guerra, aceptar todas las exigencias, incluido el comercio.`,
          ok: `Se evitó la guerra. Pero el comercio empezó sin preparación, y los precios y la opinión pública interna se sacudieron con fuerza.`,
          ng: `Los daimyo protestaron contra la decisión de permitir el comercio, y algunos dominios empezaron a ignorar las órdenes del shogunato.`,
          tl: `El shogunato permite también el comercio. Estallan fuertes protestas en el país.` },
        { l: `Rechazar todas las exigencias`, d: `Si les das una cosa, exigirán otra. No conceder nada.`,
          ok: `Perry interrumpió las conversaciones y dijo que pediría instrucciones a su gobierno. La próxima vez quizá venga preparado para la guerra.`,
          ng: `Las conversaciones se derrumbaron. La escuadra se adentró en la bahía de Edo y apuntó sus cañones hacia Edo.`,
          tl: `El shogunato rechaza todas las exigencias y las conversaciones se derrumban.` }
      ],
      hist: `El 31 de marzo de 1854 se firmó en Yokohama el Tratado de Kanagawa, formalmente el Tratado de Paz y Amistad entre Japón y Estados Unidos. Abrió Shimoda y Hakodate para abastecer a los barcos de leña, agua, comida, carbón y otros bienes, y prometió ayuda a los marineros náufragos. El comercio no se incluyó. El tratado también permitió a Estados Unidos establecer un cónsul en Shimoda, lo que abrió el camino a un tratado comercial posterior.`,
      lesson: `Averigua qué es lo que más quiere el otro y qué es lo que más quieres proteger. No lo reduzcas a elegir entre rechazarlo todo o aceptarlo todo.`,
      histTl: `Firmó el Tratado de Kanagawa sin permitir el comercio`
    }
  ]
};

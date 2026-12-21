window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `El cruce del Delaware`,
  sub: `A través del río helado`,
  year: `Diciembre de 1776`,
  place: `Orilla oeste del río Delaware, Pensilvania`,
  role: `Comandante en jefe del Ejército Continental`,
  roleNote: `En el lugar de George Washington`,
  meters: [`Ejército preservado`, `Moral y opinión pública`, `Iniciativa`],
  intro: [
    `Diciembre de 1776. Seis meses después de la Declaración de Independencia, el Ejército Continental ha perdido batalla tras batalla.`,
    `Perdió Nueva York, fue expulsado de Nueva Jersey y escapó cruzando el río Delaware hacia Pensilvania.`,
    `El alistamiento de muchos soldados vence el 31 de diciembre. Cuando llegue el año nuevo, el propio ejército podría desaparecer.`,
    `Eres el comandante en jefe del Ejército Continental. Al otro lado del río, una guarnición de soldados hessianos ocupa Trenton.`
  ],
  endings: [
    { title: `La llama de la independencia sigue viva`, text: `Un solo golpe a través de un río helado encendió un fuego en un ejército y un pueblo que estaban a punto de rendirse. La guerra continúa, pero ya nadie dice «se acabó».` },
    { title: `Un ejército que resistió`, text: `El ejército sobrevivió al invierno. Pero la noticia de la victoria fue pequeña, y la campaña de primavera se ve difícil.` },
    { title: `Junto al río helado`, text: `Los soldados volvieron a casa y el ejército se fue extinguiendo. La esperanza de independencia se congeló como el río en invierno.` }
  ],
  epilogue: `En la historia real, en la batalla de Trenton, la mañana del 26 de diciembre, el Ejército Continental capturó a unos 900 soldados hessianos. Las bajas estadounidenses fueron muy pocas. A fin de año, Washington volvió a cruzar el río, prometió una prima y pidió a sus hombres que se quedaran seis semanas más. Muchos se quedaron. Después ganó en el arroyo Assunpink el 2 de enero de 1777 y en Princeton el 3 de enero, y el espíritu de la lucha por la independencia volvió a la vida.`,
  turns: [
    {
      clock: `Mediados de diciembre de 1776`,
      title: `Una ofensiva de invierno`,
      sit: `En la orilla de Pensilvania, al Ejército Continental le quedan apenas unos miles de hombres aptos para combatir. El invierno es la temporada en que los ejércitos descansan. La mayor parte del ejército británico se ha retirado a sus cuarteles de invierno y ha dejado pequeñas guarniciones repartidas por Nueva Jersey. Al otro lado del río, en Trenton, el coronel Johann Rall manda a unos 1.500 hessianos. El Congreso Continental abandonó Filadelfia. Los alistamientos están por vencer.`,
      rep: [
        { f: `Exploradores de la milicia`, t: `La milicia de Nueva Jersey escaramucea alrededor de Trenton casi todas las noches. Los hessianos están siempre en alerta y apenas duermen.` },
        { f: `Ayudante de campo`, t: `La mayoría de los hombres se quedará hasta la primavera aunque venza su plazo. No hay por qué apurarse.`, why: `Los soldados de la época daban por hecho que volverían a casa al terminar su plazo. Tenían pocas razones para quedarse en un ejército que no dejaba de perder. De hecho, Washington solo logró retener a muchos de ellos prometiendo una prima a fin de año.` },
        { f: `Oficial de intendencia`, t: `Algunos hombres no tienen zapatos. También nos faltan mantas.` }
      ],
      inv: `Hablaste con el comandante de cada regimiento. Muchos soldados dicen abiertamente: «Cuando se acabe mi plazo, me voy a casa». Al llegar el año nuevo, la mayor parte del ejército podría haberse ido.`,
      adv: {
        c: `Los hombres están agotados. Deberíamos dar descanso al ejército en cuarteles de invierno y prepararnos para la primavera. La mayoría se quedará aunque termine su plazo.`,
        a: `Ahora es el momento de atacar. Un enemigo en cuarteles de invierno baja la guardia. Golpeemos Trenton, el objetivo más cercano.`,
        d: `Una gran batalla tiene pocas probabilidades de éxito. Más incursiones pequeñas de la milicia, mientras esperamos a que el enemigo se desgaste, dan una pérdida esperada menor.`
      },
      flawWhy: `Minerva se apoyó en un informe optimista de que «los hombres se quedarán». No vio el plazo: después del año nuevo, quizá ya no quedaría ejército al que dar descanso.`,
      opt: [
        { l: `Planear un ataque sorpresa invernal sobre Trenton`, d: `Cruzar el río por tres puntos y golpear la guarnición de Trenton antes del amanecer. Compartir el plan solo con tus oficiales.`,
          ok: `Quedó decidido: el ejército cruzaría la noche del 25 de diciembre. La contraseña era «Victoria o muerte». Los rostros de los hombres cambiaron un poco.`,
          ng: `El plan está trazado, pero la preparación de botes y cañones va atrasada. Aun así, ya no hay vuelta atrás.` },
        { l: `Ir a cuarteles de invierno y esperar la primavera`, d: `Dar descanso a los hombres y reponer suministros. Esperar el deshielo para volver a combatir.`,
          ok: `Los hombres descansaron algo. Pero el ánimo de derrota no cambió y no llegaron nuevos reclutas.`,
          ng: `Al llegar el año nuevo, los soldados cuyo plazo había vencido se fueron a casa uno tras otro. El ejército se redujo a cerca de la mitad.`,
          tl: `El Ejército Continental entra en cuarteles de invierno. Muchos soldados se van con el año nuevo.` },
        { l: `Seguir con las incursiones de la milicia`, d: `Mantener al ejército principal en su sitio y desgastar al enemigo con pequeñas incursiones de la milicia.`,
          ok: `El enemigo se cansó, pero no hubo noticia de una gran victoria. No bastó para ganarse el corazón de los hombres.`,
          ng: `Las incursiones de la milicia se fueron apagando. Los británicos preparan una ofensiva de primavera.`,
          tl: `El ejército principal no se mueve. Solo continúan pequeñas escaramuzas de la milicia.` }
      ],
      hist: `Washington se decidió por una ofensiva de invierno. El plan era cruzar el río por tres puntos y atacar la guarnición de Trenton. La contraseña era «Victoria o muerte». Por esas fechas se publicó «La crisis americana» de Thomas Paine. Se dice que el pasaje que comienza «Estos son los tiempos que ponen a prueba el alma de los hombres» se leyó en voz alta a las tropas.`,
      lesson: `«Descansar y reconstruir» solo funciona cuando el tiempo juega a tu favor. Calcula primero el costo de esperar.`,
      histTl: `Decidió un ataque sorpresa invernal sobre Trenton`
    },
    {
      clock: `25 de diciembre, 23:00`,
      title: `El río helado`,
      sit: `En McConkey's Ferry, la fuerza principal de unos 2.400 hombres comenzó a cruzar. Un regimiento formado en gran parte por pescadores de Marblehead, Massachusetts, rema en las grandes barcas Durham de fondo plano. Bajan bloques de hielo por el río y, a medida que avanza la noche, llegan la nieve y el aguanieve. El plan era terminar el cruce para la medianoche, pero los 18 cañones y los caballos lo retrasan todo.`,
      rep: [
        { f: `Oficial de artillería`, t: `Llevará unas horas más pasar todos los cañones. Pero si la nieve moja los mosquetes, los cañones serán lo único con lo que podremos contar.` },
        { f: `Barquero`, t: `El hielo no deja de golpear las barcas. Aun así, todavía podemos cruzarlas.` },
        { f: `Vecino del lugar`, t: `Dicen que el enemigo en Trenton sabe del cruce de esta noche y los está esperando.`, why: `Las incursiones de la milicia habían puesto en alerta a los hessianos una y otra vez, pero no sabían del cruce del ejército principal. Esa misma noche, más temprano, hubo una pequeña incursión, y se dice que los hessianos la tomaron por el ataque del que se rumoreaba y luego se relajaron.` }
      ],
      inv: `Enviaste exploradores a la otra orilla. Alrededor de Trenton no hay señales de que el enemigo se prepare para una gran fuerza. Además, la nieve dificulta la visibilidad.`,
      adv: {
        c: `Dejemos los cañones. Los hombres solos pueden cruzar más rápido y llegar antes del amanecer.`,
        a: `Debemos seguir aunque vayamos tarde. Con esta nieve, los cañones son las únicas armas con las que podemos contar.`,
        d: `Hay un informe de que el enemigo nos espera. Sumado al retraso, la probabilidad de una sorpresa exitosa cae por debajo del 30%. Recomiendo suspender esta noche.`
      },
      flawWhy: `Laplace metió un rumor sin confirmar directamente en su estimación de probabilidades. Además, dejó fuera el costo de perder al ejército a fin de año.`,
      opt: [
        { l: `Terminar el cruce con los cañones, aunque tarde`, d: `El horario se vino abajo, pero hay que pasar a todo el ejército y los cañones antes de marchar.`,
          ok: `Hacia las 3 de la madrugada, todo el ejército y sus 18 cañones habían cruzado. Iba unas tres horas atrasado, pero la nieve también ciega al enemigo.`,
          ng: `Cuando terminó el cruce, ya casi amanecía. Los hombres estaban helados y algunos estuvieron a punto de caer al río.` },
        { l: `Suspender esta noche y regresar`, d: `La sorpresa depende de cosas que se vinieron abajo. Traer de vuelta al ejército a salvo y esperar otra oportunidad.`,
          ok: `El ejército regresó a salvo. Pero el fin de año llegará antes que otra oportunidad.`,
          ng: `En el regreso, el hielo bloqueó las barcas y el ejército quedó dividido entre las dos orillas.`,
          tl: `El cruce se suspende a medio camino. Se pierde la oportunidad de un ataque sorpresa.` },
        { l: `Dejar los cañones y cruzar rápido a los hombres`, d: `Dejar atrás los pesados cañones y los caballos e intentar llegar antes del amanecer solo con los hombres.`,
          ok: `Los hombres cruzaron rápido. Pero nadie sabe cuántos mosquetes empapados por la nieve dispararán.`,
          ng: `La nieve empapó los mosquetes y muchos hombres no pudieron disparar. Los cañones con los que habrían podido contar quedaron al otro lado del río.`,
          tl: `El ejército cruza sin sus cañones. Los mosquetes empapados fallan en el combate.` }
      ],
      hist: `El cruce se retrasó unas tres horas. Todo el ejército había cruzado hacia las 3 de la madrugada y empezó a marchar hacia las 4. El regimiento de Marblehead del coronel John Glover remó las barcas, y el coronel Henry Knox, de artillería, dirigió el cruce. Los 18 cañones llegaron a la otra orilla.`,
      lesson: `Cuando el horario se viene abajo, vuelve al propósito de la misión. A veces retroceder cuesta más que el propio retraso.`,
      histTl: `Cruzó el Delaware con los cañones, unas tres horas tarde`
    },
    {
      clock: `26 de diciembre, 4:00`,
      title: `No vendrá ayuda`,
      sit: `Poco después de iniciar la marcha llegó la noticia. La fuerza del general James Ewing, que debía cruzar frente a Trenton, no pudo pasar por el hielo. Más al sur, la fuerza del coronel John Cadwalader también parece haber regresado tras no lograr cruzar sus cañones. Trenton está a unos 14 km (9 millas). El plan de llegar antes del amanecer ya no es posible. Tendrás que atacar a plena luz del día.`,
      rep: [
        { f: `Mensajero de la columna derecha`, t: `La nieve y el aguanieve mojaron la pólvora de muchos mosquetes.` },
        { f: `Explorador`, t: `Anoche, al parecer otra de nuestras patrullas atacó un puesto avanzado en las afueras de Trenton. El enemigo podría estar más alerta.` },
        { f: `Guía local`, t: `Los hessianos de Trenton están tirados de borrachos por la Navidad. No se van a despertar hasta el mediodía.`, why: `La historia de que «los hessianos estaban borrachos» se difundió años después, pero las pruebas son débiles. La mayoría de los historiadores cree que los soldados estaban agotados por días de alertas, no tirados de borrachos. De hecho, los hessianos intentaron formar filas y contraatacar con rapidez.` }
      ],
      inv: `Lo consultaste con milicianos que habían vuelto de Trenton. Los hessianos están cansados por días de alertas, pero nadie los ha visto tirados de borrachos. Hay centinelas apostados.`,
      adv: {
        c: `No hay refuerzos, los mosquetes están mojados y se acerca el amanecer. Si nos importan las vidas de los hombres, debemos regresar ya.`,
        a: `El enemigo está tirado de borracho. Olvidemos las formaciones. Entremos todos al pueblo de una vez.`,
        d: `Si nos dividimos en dos columnas y bloqueamos las salidas del pueblo, podemos cortarles la huida. Si los mosquetes no disparan, confiar en cañones y bayonetas da el mayor valor esperado.`
      },
      flawWhy: `Ares basó su consejo en la historia del guía de que «el enemigo está tirado de borracho». Esta leyenda popular, que se difundió después, no tiene pruebas sólidas que la respalden.`,
      opt: [
        { l: `Avanzar en dos columnas y atacar a la bayoneta`, d: `Dividir el ejército entre el camino del norte y el camino del río y cerrar sobre el pueblo por ambos lados. Si los mosquetes no disparan, combatir con bayonetas y cañones.`,
          ok: `Las dos columnas avanzaron en silencio por la nieve. Hacia las 8 de la mañana, llegaron a las afueras del pueblo casi al mismo tiempo.`,
          ng: `La marcha se atrasó aún más y algunos hombres se desplomaron por el frío. Aun así, las columnas cerraron sobre el pueblo.` },
        { l: `Suspender el ataque porque no vendrá ayuda`, d: `Dos tercios del plan se vinieron abajo. Llevar de vuelta al río a los hombres cansados.`,
          ok: `El ejército regresó sin daños. Pero la marcha helada no logró nada.`,
          ng: `En el regreso, la caballería enemiga avistó al ejército en un camino ya iluminado por el día.`,
          tl: `Se suspende el ataque tras fallar los otros cruces. El ejército cansado se retira.` },
        { l: `Lanzarse al pueblo todos juntos, sin formación`, d: `Golpear mientras el enemigo está borracho. Cargar de inmediato sin detenerse a descansar.`,
          ok: `El ejército entró al pueblo. Pero el enemigo no estaba borracho en absoluto, y unidades estadounidenses dispersas acabaron en tiroteos por los callejones.`,
          ng: `Los hessianos formaron filas con rapidez. Los estadounidenses, desorganizados, fueron rechazados.`,
          tl: `El ejército carga sobre Trenton sin formar. Los hessianos contraatacan.` }
      ],
      hist: `Washington dividió el ejército en dos. La columna del general Nathanael Greene tomó el camino del norte, y la del general John Sullivan, el camino del río. Cuando le avisaron que los mosquetes estaban mojados, se dice que Washington respondió, en esencia, que usaran la bayoneta, porque estaba decidido a tomar Trenton. También se dice que algunos soldados murieron de frío durante la marcha.`,
      lesson: `Cuanto más conveniente es un rumor, más vale la pena verificarlo. Querer creer que el enemigo es débil lleva a tomar atajos al planear.`,
      histTl: `Marchó sobre Trenton en dos columnas y sin refuerzos`
    },
    {
      clock: `26 de diciembre, 8:00`,
      title: `Trenton`,
      sit: `Hacia las 8 de la mañana, las dos columnas llegaron a las afueras del pueblo casi al mismo tiempo. Los centinelas hessianos gritaron y empezaron a sonar los tambores. Si tomas la loma al norte del pueblo, tus cañones podrán barrer de punta a punta King Street y Queen Street, las calles principales. El coronel Rall está reuniendo a sus hombres para contraatacar.`,
      rep: [
        { f: `Oficial de artillería`, t: `Si ponemos los cañones en la loma del norte, podemos disparar a lo largo de ambas calles de punta a punta.` },
        { f: `Explorador de la izquierda`, t: `Una gran fuerza enemiga viene a contraatacar desde el otro lado del puente del sur. Si abrimos demasiado el cerco, nos van a atrapar en una pinza.`, why: `Como la fuerza de Ewing no pudo cruzar, no había refuerzos enemigos más allá del puente. Los hombres que iban hacia el sur eran hessianos que intentaban escapar del pueblo.` },
        { f: `Capitán del frente`, t: `Los hessianos salen a las calles e intentan formar filas.` }
      ],
      inv: `Enviaste un mensajero a caballo hacia el puente del sur. No hay refuerzos enemigos al otro lado. Solo se ven pequeños grupos de hessianos que huyen.`,
      adv: {
        c: `Hay un informe de que vienen refuerzos enemigos desde el sur. No abramos el cerco. Dejemos ir al enemigo que huye y mantengamos bajas nuestras pérdidas.`,
        a: `Asaltemos las casas una por una y saquemos del pueblo hasta al último enemigo.`,
        d: `Disparar desde la loma causa el mayor daño a un enemigo parado en las calles. Si además bloqueamos la salida del este, escaparán menos.`
      },
      flawWhy: `Minerva se dejó llevar por un informe sin confirmar de «refuerzos». Todo enemigo que dejes escapar aquí es un enemigo contra el que volverás a combatir otro día.`,
      opt: [
        { l: `Cañones en la loma y bloquear las salidas`, d: `Disparar a lo largo de las calles desde la loma del norte y mandar hombres a rodear la salida del este para cortar la huida.`,
          ok: `El contraataque del coronel Rall se deshizo bajo el fuego de los cañones. Fue herido de muerte, y los hessianos se rindieron en un huerto al este del pueblo. El combate terminó en cerca de una hora.`,
          ng: `Tomaste el pueblo, pero varios cientos de hessianos escaparon por el puente del sur.` },
        { l: `Asaltar las casas una por una`, d: `Tomar los edificios uno por uno para sacar del pueblo a todos los enemigos.`,
          ok: `Tomaste el pueblo, pero perdiste muchos hombres combatiendo en los callejones estrechos.`,
          ng: `El combate casa por casa se alargó y muchos hessianos escaparon hacia el sur.`,
          tl: `Combate casa por casa. El Ejército Continental sufre muchas bajas.` },
        { l: `Aflojar el cerco y dejar ir al enemigo`, d: `Mantener a tus hombres juntos para recibir refuerzos desde el sur y concentrarte en tomar el pueblo.`,
          ok: `Tomaste el pueblo con pocas pérdidas. Pero muchos hessianos se escaparon y hay pocos prisioneros.`,
          ng: `Los hessianos que escaparon se unieron a los británicos en Princeton y se preparan para contraatacar.`,
          tl: `Se toma el pueblo dejando una vía de escape abierta. Muchos hessianos se escapan.` }
      ],
      hist: `El Ejército Continental colocó sus cañones en la loma del norte y deshizo las filas que los hessianos intentaban formar en las calles. El coronel Rall fue herido de muerte, y los hessianos se rindieron al este del pueblo. Murieron unos veinte hessianos y cerca de 900 fueron tomados prisioneros. Las bajas estadounidenses fueron muy pocas. Entre los heridos estaba James Monroe, futuro presidente. Mientras tanto, varios cientos de hessianos escaparon por el puente del sur.`,
      lesson: `No supongas lo que hará el enemigo. Bloquea las jugadas que quiere hacer antes de que las haga. Aprovechar el terreno y la potencia de fuego puede mantener bajas tus propias pérdidas.`,
      histTl: `Deshizo el contraataque con cañones en la loma y tomó unos 900 prisioneros`
    },
    {
      clock: `26 de diciembre, mediodía`,
      title: `Después de la victoria`,
      sit: `El pueblo es tuyo. Tienes unos 900 prisioneros, además de cañones y suministros. Pero los hombres marcharon toda la noche, están helados y completamente agotados. Las otras dos fuerzas nunca cruzaron, así que el tuyo es el único ejército de este lado del río. Hay tropas británicas en Princeton. También tienes que decidir cómo tratar a los prisioneros. Se cuenta que el enemigo trató con dureza a soldados continentales que se rindieron antes.`,
      rep: [
        { f: `Oficial a cargo de los prisioneros`, t: `Algunos hombres quieren cobrarles a los prisioneros lo que nos han hecho.` },
        { f: `Cirujano del ejército`, t: `Muchos hombres tienen los pies congelados. Si marchan más lejos, algunos podrían morir.` },
        { f: `Mensajero`, t: `Dicen que las fuerzas del coronel Cadwalader y del general Ewing cruzarán el río y se nos unirán hoy.`, why: `Ninguna de las dos fuerzas había cruzado ese día. La fuerza de Cadwalader cruzó el 27, y para entonces el ejército principal de Washington ya estaba de vuelta en Pensilvania.` }
      ],
      inv: `Verificaste de dónde venía la historia del mensajero. Las últimas noticias de las fuerzas del sur dicen que todavía no han cruzado. No hay esperanza de reunirse hoy.`,
      adv: {
        c: `Los hombres están al límite. Llevemos a los prisioneros a la orilla segura. Si tratamos a los prisioneros con decencia, la gente verá que nuestra causa es justa.`,
        a: `Tomemos también Princeton aprovechando el impulso. El enemigo todavía no sabe lo que pasó.`,
        d: `Si los refuerzos se nos unen hoy, nuestra fuerza casi se duplicará. Abandonar un pueblo que acabamos de tomar es ineficiente.`
      },
      flawWhy: `Laplace hizo sus cálculos con el informe de que «vienen refuerzos» sin verificarlo. También dejó fuera el estado de los hombres agotados y los movimientos de las tropas británicas cercanas.`,
      opt: [
        { l: `Cruzar con los prisioneros y tratarlos con humanidad`, d: `Retirarse a Pensilvania el mismo día. Prohibir cualquier venganza contra los prisioneros.`,
          ok: `El ejército volvió a cruzar el río con sus prisioneros. Los prisioneros desfilaron por las calles de Filadelfia, y la gente vio una victoria por primera vez en mucho tiempo.`,
          ng: `El cruce de regreso fue otra lucha contra el hielo y el frío, y más hombres ya no podían caminar por la congelación.` },
        { l: `Mantener Trenton y esperar refuerzos`, d: `Usar el pueblo capturado como punto de apoyo y esperar a que se unan las otras fuerzas.`,
          ok: `Los refuerzos acabaron cruzando. Pero sostener el pueblo con hombres agotados fue caminar en la cuerda floja.`,
          ng: `No llegaron refuerzos y los británicos avanzaron desde Princeton. Los hombres agotados no pudieron sostener el pueblo.`,
          tl: `El ejército mantiene Trenton, pero no llegan refuerzos y los británicos se acercan.` },
        { l: `Marchar directo sobre Princeton`, d: `Aprovechar el impulso y golpear también la siguiente guarnición. Dejar a los prisioneros detrás de las líneas.`,
          ok: `El enemigo en Princeton también se replegó. Pero los hombres se desplomaron uno tras otro, y el ejército fue llevado más allá de su límite.`,
          ng: `Los hombres agotados no pudieron seguir. Un contraataque británico borró lo ganado con la victoria.`,
          tl: `El ejército marcha sobre Princeton sin descanso. Las tropas agotadas sufren un contraataque.` }
      ],
      hist: `Washington llevó a los prisioneros a Pensilvania el mismo día. Se dice que ordenó tratarlos con humanidad. Los prisioneros desfilaron por Filadelfia, y algunos de ellos se establecieron después en Estados Unidos. A fin de año, Washington volvió a cruzar el río, y el 3 de enero obtuvo una victoria en Princeton.`,
      lesson: `Justo después de una victoria es cuando más necesitas contar tus propios límites. Lo que asegura un triunfo no es la siguiente jugada, sino no perder lo ganado.`,
      histTl: `Se retiró con los prisioneros y los trató con humanidad`
    }
  ]
};

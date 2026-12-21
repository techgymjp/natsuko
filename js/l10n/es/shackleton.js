window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: `El Endurance`,
  sub: `Llevar de vuelta a casa a los 28, con vida`,
  year: `1915–1916`,
  place: `Mar de Weddell, Antártida`,
  role: `Jefe de la expedición`,
  roleNote: `En el lugar de Ernest Shackleton`,
  meters: [`Moral del grupo`, `Comida y suministros`, `Fuerza física`],
  intro: [
    `En agosto de 1914, la Expedición Imperial Transantártica, dirigida por Ernest Shackleton, zarpó de Gran Bretaña.`,
    `El objetivo: la primera travesía del continente antártico.`,
    `Pero antes de llegar a tierra, el barco de la expedición, el Endurance, quedó atrapado en el hielo marino del mar de Weddell.`,
    `Eres el jefe de 28 hombres. No hay contacto con el mundo exterior. Nadie vendrá a ayudar.`
  ],
  endings: [
    { title: `Todos a casa`, text: `Los 28 hombres volvieron a casa. No se perdió a ninguno. No se alcanzó el objetivo, pero cumpliste con tu deber como su jefe.` },
    { title: `A casa, pero con un costo`, text: `Muchos de los hombres volvieron con vida. Pero dejaste en esa tierra helada una pérdida que nunca podrá repararse.` },
    { title: `Silencio blanco`, text: `Cuando por fin llegó el barco de rescate, casi no quedaba nadie en la isla.` }
  ],
  epilogue: `En la historia real, los 28 hombres de la expedición del Endurance volvieron con vida. No se perdió a ninguno. La travesía del continente nunca se realizó, pero Shackleton sigue siendo recordado como modelo de liderazgo en condiciones extremas. Sin embargo, al otro lado del continente, tres hombres del grupo del mar de Ross, que instalaban depósitos de suministros, perdieron la vida.`,
  turns: [
    {
      clock: `27 de octubre de 1915`,
      title: `¿Abandonar el barco?`,
      sit: `El Endurance lleva nueve meses atrapado en el hielo del mar de Weddell. La presión del hielo aplasta el casco y, por fin, ha empezado a entrar agua. Son 28 hombres. La tierra más cercana está a cientos de kilómetros. No hay forma de contactar con el mundo exterior.`,
      rep: [
        { f: `Capitán Frank Worsley`, t: `La quilla está torcida y el agua sigue entrando por la popa. Las bombas no dan abasto.` },
        { f: `Un tripulante`, t: `Si reforzamos los mamparos, el barco puede resistir un poco más.`, why: `El barco estaba siendo aplastado por la presión del hielo. Aproximadamente un mes después, el 21 de noviembre, el Endurance se hundió por completo.` },
        { f: `Meteorólogo`, t: `Llegó la primavera y el hielo empieza a romperse. Pero el hielo roto presiona el barco aún con más fuerza.` }
      ],
      inv: `Inspeccionas el barco con el capitán Worsley. El casco está retorcido por el hielo. Ningún refuerzo alcanzará.`,
      adv: {
        c: `El barco no aguantará. Deberíamos irnos mientras aún podamos sacar los suministros y los botes.`,
        a: `Quedarnos sentados en el hielo no traerá un rescate. Empecemos a caminar hacia tierra ahora mismo.`,
        d: `El barco tiene calor y una reserva de comida. El tiempo de supervivencia es mayor a bordo.`
      },
      flawWhy: `Laplace calculó el tiempo de supervivencia suponiendo que el barco seguiría como está. Al modelo le faltaba el tiempo que falta para que el barco se hunda.`,
      opt: [
        { l: `Abandonar el barco y pasar suministros y botes al hielo`, d: `Saca los tres botes salvavidas, la comida y las tiendas, y monta el campamento sobre el hielo.`, ok: `Los hombres sacaron los suministros con rapidez y eficacia. Se dice que Shackleton les dijo: “El barco y las provisiones se han ido; ahora nos vamos a casa”.`, ng: `Los suministros salieron a tiempo. Pero los hombres están abatidos por haber perdido el barco que era su hogar.` },
        { l: `Quedarse a bordo y seguir reforzando y bombeando`, d: `El barco aún flota. Resiste todo lo que puedas.`, ok: `El barco aguantó un tiempo, pero unos días después no hubo más remedio que escapar. Se salvaron pocos suministros.`, ng: `Durante la noche el casco cedió de golpe y los hombres huyeron al hielo, dejando atrás casi todos los suministros.`, tl: `Se queda a bordo demasiado tiempo y escapa tras perder casi todos los suministros` },
        { l: `Salir de inmediato por el hielo hacia tierra`, d: `Carga los botes en trineos y echa a andar hacia la tierra más cercana.`, ok: `La marcha comenzó, pero el hielo de presión amontonado cerró el paso. En tres días avanzaron apenas unos kilómetros.`, ng: `Arrastrar los pesados botes agotó a los hombres en pocos días. Sus fuerzas quedaron muy mermadas.`, tl: `Fuerza una marcha por el hielo hacia tierra y agota a los hombres` }
      ],
      hist: `Shackleton abandonó el barco el 27 de octubre y montó un campamento sobre el hielo. El Endurance se hundió el 21 de noviembre. También intentó una marcha hacia tierra, pero la abandonó cuando el hielo de presión bloqueó el camino.`,
      lesson: `Revisa si tu razón para pensar “todavía estamos bien” descansa solo en el supuesto de que las cosas seguirán igual.`,
      histTl: `Abandona el barco y monta el campamento en el hielo`
    },
    {
      clock: `30 de octubre de 1915`,
      title: `Qué llevar`,
      sit: `Para avanzar con los botes en trineos, la carga debe reducirse al mínimo indispensable. Comida, tiendas, utensilios de cocina, botes. Las pertenencias personales de los hombres también suman peso.`,
      rep: [
        { f: `Segundo al mando Frank Wild`, t: `Las pertenencias personales de los hombres suman varios cientos de kilogramos.` },
        { f: `Dr. Macklin`, t: `Si la deriva se alarga, un espíritu quebrado será más peligroso que cualquier herida.` },
        { f: `Un tripulante`, t: `Los lujos no mantienen vivo a nadie. Deberíamos tirarlos todos.`, why: `En condiciones extremas, la moral estaba directamente ligada a la supervivencia. Shackleton hizo que se conservara el banjo como “medicina mental vital”.` }
      ],
      inv: `Lo hablas con el médico. Dice que cuando la monotonía y la desesperación se prolongan, el insomnio y las peleas se extienden con facilidad.`,
      adv: {
        c: `Reduce el peso, pero no cortes lo que mantiene unidos a los hombres.`,
        a: `Haz una sola excepción y la disciplina se vendrá abajo. La misma regla para todos.`,
        d: `El peso óptimo para lo que no ayuda a sobrevivir es cero.`
      },
      flawWhy: `Laplace definió “lo que ayuda a sobrevivir” solo como necesidades físicas. Dejó fuera la moral, un recurso invisible.`,
      opt: [
        { l: `Limitar los objetos personales a unas 2 libras, con excepciones por la moral`, d: `El jefe tira primero sus propias monedas de oro. Pero el banjo de Hussey va incluido como “medicina mental”.`, ok: `Shackleton fue el primero en arrojar sus monedas de oro a la nieve. Los hombres siguieron su ejemplo. Por la noche, el sonido del banjo resonaba en el campamento.`, ng: `Algunos refunfuñaron, pero al ver al jefe deshacerse de sus propias cosas, la mayoría de los hombres lo aceptó.` },
        { l: `Dejarlo a criterio de cada uno`, d: `Confía en los hombres como adultos.`, ok: `Hubo más objetos personales, pero pocas quejas. La carga es pesada.`, ng: `Creció una sensación de injusticia entre los que llevaban mucho equipo y los que llevaban poco, y estallaron discusiones.`, tl: `Deja el equipaje a cada uno y sufre una carga pesada y resentimiento` },
        { l: `Lo mínimo para todos. Ningún lujo`, d: `Sin excepciones. Sé estricto con la equidad y con mantener la carga ligera.`, ok: `La carga se aligeró. Pero las largas noches en el campamento se volvieron silenciosas y los hombres hablaban cada vez menos.`, ng: `Sin nada que los distrajera, los hombres se volvieron más irritables y discutían más.`, tl: `Prohíbe todo lujo. La moral se hunde durante la larga deriva` }
      ],
      hist: `Shackleton limitó los objetos personales a unas 2 libras (unos 900 g) y tiró sus propias monedas de oro y páginas de una Biblia para dar el ejemplo. Pero hizo llevar el banjo del meteorólogo Leonard Hussey como “medicina mental vital”.`,
      lesson: `Pon los recursos invisibles, como la moral y la confianza, en el mismo libro de cuentas que los visibles cuando decidas.`,
      histTl: `Limita los objetos personales a unas 2 libras. El banjo es la excepción`
    },
    {
      clock: `9 de abril de 1916`,
      title: `El hielo se rompe`,
      sit: `La deriva ha durado cinco meses. El hielo bajo el campamento ha empezado a resquebrajarse. Ha llegado la hora de echarse al mar en los tres botes: el James Caird, el Dudley Docker y el Stancomb Wills. Debes decidir hacia qué isla poner rumbo.`,
      rep: [
        { f: `Capitán Frank Worsley`, t: `Por las corrientes y los vientos, la isla Elefante, al norte, es la más fácil de alcanzar. Pero está deshabitada y casi nunca pasan barcos de rescate.` },
        { f: `Segundo al mando Frank Wild`, t: `La isla Decepción, al oeste, quizá tenga una cabaña y suministros para los balleneros que la visitan. Pero está lejos.` },
        { f: `Un tripulante`, t: `En el hielo, al menos no nos hundimos. Salir al mar es más peligroso.`, why: `El hielo bajo los pies se partía en trozos cada vez más pequeños. Quedarse en él significaba acabar en el mar tarde o temprano.` }
      ],
      inv: `Tú y Worsley miden de nuevo las corrientes. La corriente hacia el oeste es débil. Llegar a la isla Decepción será muy difícil.`,
      adv: {
        c: `Debemos ir a una tierra que podamos alcanzar con seguridad. Después podremos pensar en el rescate.`,
        a: `Llegar a una isla deshabitada no nos salvará. Apostemos por la isla Decepción, donde puede haber suministros.`,
        d: `Al contar la probabilidad de rescate, la isla Decepción, a la que llegan balleneros, tiene el mayor valor esperado.`
      },
      flawWhy: `Laplace comparó solo la probabilidad de rescate si los botes llegaban. No multiplicó la probabilidad de que los hombres cedieran antes de llegar.`,
      opt: [
        { l: `Poner rumbo a la cercana isla Elefante`, d: `Primero, llegar a tierra con seguridad. Desde allí, resolver el rescate.`, ok: `Tras siete días en el mar, el grupo desembarcó en la isla Elefante. Era la primera tierra que pisaban en 497 días.`, ng: `Muchos de los hombres sufrieron congelaciones en la helada travesía. Aun así, todos desembarcaron en la isla Elefante.` },
        { l: `Poner rumbo a la lejana isla Decepción`, d: `Apuesta por los suministros y la posibilidad de rescate.`, ok: `Tras una travesía brutal, llegaron a la isla. Pero había poco en la cabaña.`, ng: `La corriente los empujó hacia atrás y los botes vagaron por el mar agitado durante días. Los hombres están al límite.`, tl: `Se dirige a la isla Decepción, pero la corriente lo empuja hacia atrás` },
        { l: `Quedarse en el hielo`, d: `Espera una mejor oportunidad en el hielo en vez de salir al mar.`, ok: `El hielo resistió un tiempo, pero al final no hubo más remedio que salir al mar.`, ng: `Durante la noche el hielo se partió y los hombres casi cayeron al mar junto con su tienda.`, tl: `Se queda en el hielo y escapa por poco cuando se rompe` }
      ],
      hist: `El grupo se echó a los botes el 9 de abril. Tras siete días en el mar, desembarcaron en la isla Elefante el 15 de abril. Era la primera vez que pisaban tierra en 497 días.`,
      lesson: `No compares solo la probabilidad del mejor resultado. Multiplica también la probabilidad de fracasar antes de llegar.`,
      histTl: `Desembarca en la isla Elefante. Primera tierra en 497 días`
    },
    {
      clock: `24 de abril de 1916`,
      title: `Elegir a los seis`,
      sit: `A la isla Elefante no llegará ningún rescate. A unos 1,300 km, Georgia del Sur tiene una estación ballenera. La única vía es cruzar el mar más bravo del mundo en el James Caird, un bote de unos 7 m de largo. Puedes llevar a cinco hombres. La vida de los 22 que se quedan también depende de a quién elijas.`,
      rep: [
        { f: `Segundo al mando Frank Wild`, t: `Yo me haré cargo de los hombres que se queden.` },
        { f: `Capitán Frank Worsley`, t: `Soy el único que puede navegar por las estrellas.` },
        { f: `Un tripulante`, t: `McNish, el carpintero, una vez desafió las órdenes del Jefe. No debería ir.`, why: `McNish era un carpintero hábil y resultaba esencial para reacondicionar el bote. Se cree que Shackleton quería mantener a los descontentos donde pudiera vigilarlos, para evitar problemas entre los que se quedaban.` }
      ],
      inv: `Revisas cómo están los hombres que se quedarán en la isla. Si los refunfuñones se quedan juntos, parece que a Wild le costará mantener el orden.`,
      adv: {
        c: `Si te quedas, los 22 de la isla se sentirán seguros. Deja la travesía a Worsley, el experto.`,
        a: `Es una travesía brutal. Lleva solo hombres fuertes que obedezcan.`,
        d: `La combinación que maximiza tanto la probabilidad de éxito de la travesía como la estabilidad de los que se quedan es llevar a los descontentos.`
      },
      flawWhy: `Minerva se centró en la tranquilidad de los 22 de la isla. Pero restó importancia al riesgo de que el jefe se quedara fuera de la travesía más peligrosa, la que exigía la voluntad más firme.`,
      opt: [
        { l: `Llevar a los hábiles y a los refunfuñones`, d: `Worsley, el navegante; el leal Tom Crean; McNish, el carpintero; Vincent y McCarthy. Mantén a los descontentos donde puedas vigilarlos.`, ok: `McNish cubrió con cubierta el bote y lo reacondicionó para sobrevivir al mar grueso. En la isla, los 22 mantuvieron el orden bajo Wild.`, ng: `La travesía fue brutal más allá de las palabras. Aun así, los hombres que habían estado refunfuñando trabajaron tanto como cualquiera.` },
        { l: `Elegir solo hombres fuertes y obedientes`, d: `En una travesía peligrosa, lo más importante es que sean fáciles de dirigir.`, ok: `La travesía empezó bien. Pero los descontentos que quedaron en la isla están agriando el ánimo del grupo.`, ng: `El bote no se reacondicionó bien y lucharon contra inundaciones constantes. En la isla han estallado las peleas.`, tl: `Zarpa solo con hombres obedientes. La discordia se extiende entre los que quedan en la isla` },
        { l: `Quedarte en la isla y delegar la travesía`, d: `Tener al jefe a su lado será el mayor apoyo para los 22 hombres.`, ok: `Worsley guio el bote de forma brillante. Pero organizar un rescate requería el poder de persuasión del jefe.`, ng: `El grupo del bote dudó en cada decisión difícil y eligió mal el lugar de desembarco.`, tl: `El jefe se queda en la isla y confía la travesía a sus hombres` }
      ],
      hist: `Shackleton hizo la travesía en persona. Con él iban Worsley, Crean, McNish, Vincent y McCarthy. Se cree que llevar a McNish y a Vincent, que habían mostrado descontento, buscaba en parte evitar la discordia en la isla. En la isla, Wild mantuvo unidos a los 22 hombres.`,
      lesson: `Al elegir personas, mira más allá de la capacidad. Piensa en lo que le pasará al grupo que se queda si sacas a esa persona.`,
      histTl: `El James Caird zarpa. Seis hombres inician una travesía de unos 1,300 km`
    },
    {
      clock: `10 de mayo de 1916`,
      title: `El lado equivocado de la isla`,
      sit: `Tras 16 días de travesía, llegaron a Georgia del Sur. Pero desembarcaron en la bahía del Rey Haakon, en la costa sur, frente a la costa norte donde están las estaciones balleneras. El bote está maltrecho y dos hombres están demasiado débiles para moverse. Entre ellos y la estación ballenera de Stromness se alzan glaciares y montañas que nadie ha cruzado jamás.`,
      rep: [
        { f: `Capitán Frank Worsley`, t: `Rodear la isla por mar son unos 240 km. Este bote ya no puede con eso.` },
        { f: `Mapa`, t: `El interior de la isla está casi en blanco en el mapa.` },
        { f: `Un tripulante`, t: `Los balleneros también deben de entrar a esta bahía. Si esperamos, nos encontrarán.`, why: `La costa sur quedaba fuera de las rutas de los balleneros. Se acercaba el invierno y casi no había posibilidad de que los encontraran esperando.` }
      ],
      inv: `Inspeccionas los alrededores de la bahía. No hay señal de personas ni rastro de que los balleneros hayan pasado alguna vez por aquí.`,
      adv: {
        c: `Enfrentar montañas desconocidas en este estado de agotamiento es temerario. Recuperemos fuerzas y esperemos el rescate.`,
        a: `Los que puedan moverse tendrán que cruzar las montañas. No hay otra manera.`,
        d: `La probabilidad de cruzar montañas desconocidas no se puede estimar. La ruta marítima conocida es un riesgo que podemos calcular.`
      },
      flawWhy: `Laplace confundió “un riesgo que se puede calcular” con “un riesgo pequeño”. Navegar 240 km alrededor de la isla en un bote maltrecho, con mar gruesa, se podía calcular, pero era extremadamente peligroso.`,
      opt: [
        { l: `Cruzar las montañas con tres hombres`, d: `Tú, Worsley y Crean parten con el equipo mínimo. Los hombres debilitados se quedan en la bahía.`, ok: `Tras 36 horas de caminata, oyeron el silbato de vapor de la estación ballenera de Stromness. Los tres hombres llegaron a la estación.`, ng: `En el camino, para bajar antes del anochecer, los tres se sentaron sobre una cuerda enrollada y se deslizaron por una ladera. Magullados por todas partes, llegaron a la estación.` },
        { l: `Rodear la isla navegando`, d: `Repara como puedas el bote maltrecho y ve por mar a la estación ballenera.`, ok: `Por milagro el tiempo se mantuvo y llegaron a la estación ballenera en unos días.`, ng: `Una tormenta los golpeó apenas salieron a mar abierto y tuvieron que volver a la bahía.`, tl: `Intenta rodear la isla en el bote maltrecho y una tormenta lo detiene` },
        { l: `Esperar el rescate en la bahía`, d: `Descansa y recupérate mientras esperas un barco que pase.`, ok: `Unas semanas después, un barco que pasaba por casualidad los encontró. Pero los 22 de la isla Elefante quedaron esperando durante el invierno.`, ng: `No llegó ningún barco. El invierno se cierra y la comida se acaba.`, tl: `Sigue esperando el rescate en la bahía. El invierno se cierra` }
      ],
      hist: `El 19 de mayo, Shackleton, Worsley y Crean partieron a cruzar las montañas. Caminaron durante 36 horas y llegaron a la estación ballenera de Stromness el 20 de mayo. El hielo marino impidió el rescate de los 22 hombres de la isla Elefante y solo el cuarto intento tuvo éxito. El 30 de agosto de 1916, el Yelcho, de la Armada de Chile, los sacó a todos.`,
      lesson: `Quedarse quieto también es una decisión. Mide las probabilidades de esperar y las de moverte con la misma vara.`,
      histTl: `El Yelcho rescata a los 22 de la isla Elefante. Todos vuelven con vida`
    }
  ]
};

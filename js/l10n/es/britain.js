window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `Batalla de Inglaterra`,
  sub: `Defiende los cielos de Gran Bretaña`,
  year: `Mayo a septiembre de 1940`,
  place: `Cuartel General del Mando de Caza, Bentley Priory, Inglaterra`,
  role: `Comandante en jefe del Mando de Caza de la RAF`,
  roleNote: `En el lugar del mariscal jefe del aire Hugh Dowding`,
  meters: [`Cazas y pilotos`, `Red de defensa aérea`, `Confianza del gobierno y del pueblo`],
  intro: [
    `Mayo de 1940. Las fuerzas alemanas han invadido a la vez los Países Bajos, Bélgica y Francia.`,
    `Los cielos de Gran Bretaña están protegidos por el Mando de Caza de la RAF. Su comandante lleva unos cuatro años en el cargo y ha construido un sistema que guía a los cazas por radar y teléfono.`,
    `Pero no hay suficientes cazas. Los nuevos Spitfire y Hurricane llegan apenas de a pocos.`,
    `Eres el comandante en jefe del Mando de Caza. Acaba de llegar una convocatoria a una reunión del Gabinete de Guerra.`
  ],
  endings: [
    { title: `Los cielos resistieron`, text: `La Luftwaffe no pudo apoderarse de los cielos de Gran Bretaña. Los cazas y pilotos que preservaste cerraron el camino a la invasión.` },
    { title: `Una defensa al límite`, text: `Los cielos de Gran Bretaña se defendieron, apenas. Pero el Mando de Caza quedó muy herido y la confianza del gobierno se tambaleó.` },
    { title: `Los cielos perdidos`, text: `El Mando de Caza ha agotado sus fuerzas. Los cielos de Gran Bretaña están cayendo en manos de la Luftwaffe.` }
  ],
  epilogue: `En la historia real, la Luftwaffe nunca logró el control de los cielos sobre Gran Bretaña, y el 17 de septiembre Hitler pospuso indefinidamente la invasión. En agosto, el primer ministro Churchill elogió a los pilotos de caza: “Nunca en el terreno de los conflictos humanos tantos debieron tanto a tan pocos”. Dowding dejó su mando en noviembre, pero más tarde fue reconocido como el hombre que ganó la batalla.`,
  turns: [
    {
      clock: `15 de mayo de 1940`,
      title: `Francia pide más`,
      sit: `El 10 de mayo, las fuerzas alemanas atacaron en el oeste. Los tanques alemanes atravesaron el bosque de las Ardenas y rompieron las defensas francesas. El día 15, el primer ministro francés Paul Reynaud telefoneó al primer ministro Churchill y le dijo: “Estamos derrotados”. Francia pide a Gran Bretaña muchos más cazas. Ya se han perdido muchos Hurricane en el continente. El Gabinete de Guerra se inclina por decir que sí.`,
      rep: [
        { f: `Operaciones del Mando de Caza`, t: `Se calcula que la defensa del país necesita 52 escuadrones. Ahora nos queda el equivalente a 36.` },
        { f: `Oficial de enlace del ejército francés`, t: `Con 10 escuadrones de caza más, podemos detener la ruptura alemana.`, why: `Los tanques alemanes ya habían penetrado hondo en las líneas francesas y avanzaban hacia el Canal. Los cazas no podían detener una ruptura en tierra. Francia se rindió en junio. Muchos de los cazas que combatieron en el continente nunca regresaron. Fueron derribados o quedaron abandonados en la retirada.` },
        { f: `Ministerio de Exteriores`, t: `Si ahora nos negamos a ayudar, la alianza con Francia podría no sobrevivir.` }
      ],
      inv: `Reuniste informes del frente. Los tanques alemanes ya han cruzado el Mosa y avanzan hacia el Canal. Ninguna cantidad de escuadrones de caza parece capaz de detener la ruptura en tierra.`,
      adv: {
        c: `Si debilitamos la defensa del país, seremos los siguientes. Muestra las cifras e impide que salgan más escuadrones.`,
        a: `Si cae Francia, seguimos nosotros. Entrégalo todo aquí y deténlos en el continente.`,
        d: `Enviar la mitad de lo que piden mantiene bajas las pérdidas previstas, tanto para la alianza como para la defensa del país.`
      },
      flawWhy: `Ares confió en el informe de que enviar cazas podía detener la ruptura. La batalla en tierra ya estaba casi decidida.`,
      opt: [
        { l: `Envía los 10 escuadrones que pide Francia`, d: `No abandones a un aliado. Entrégalo todo en el continente.`,
          ok: `Francia lo agradeció. Pero los escuadrones se fueron perdiendo uno tras otro en el continente, y la defensa del país quedó visiblemente más débil.`,
          ng: `Los escuadrones se perdieron junto con sus aeródromos en el caos de la retirada. El derrumbe de Francia no se detuvo.`,
          tl: `Gran Bretaña envía 10 escuadrones de caza más a Francia. La mayoría se pierde en el continente.` },
        { l: `Pon las cifras por escrito y pide no enviar más cazas`, d: `Escribe cuántos escuadrones necesita la defensa del país y cuántos quedan. Muestra la línea a partir de la cual se romperá la defensa. Mantén los Spitfire fuera de Francia.`,
          ok: `El Gabinete de Guerra redujo los envíos. Muchos de los cazas que apoyaban a Francia volarían cruzando el Canal desde bases en Inglaterra.`,
          ng: `El flujo se redujo, pero los franceses se enfurecieron y quedó cierta fricción con el primer ministro.` },
        { l: `Envía la mitad de lo que pide Francia`, d: `Queda bien con el aliado y conserva algo de defensa en casa.`,
          ok: `Francia lo aceptó a regañadientes. Algunos escuadrones lograron volver a casa durante la retirada.`,
          ng: `Los escuadrones no pudieron salvar a Francia y muchos nunca regresaron. La defensa del país también se debilitó.`,
          tl: `Gran Bretaña envía 5 escuadrones de caza más. No es posible salvar a Francia y la defensa del país se debilita.` }
      ],
      hist: `El 15 de mayo, Dowding asistió al Gabinete de Guerra y se opuso a enviar más cazas. Al día siguiente, el 16, escribió al Ministerio del Aire. Señaló que se había estimado que la defensa del país necesitaba 52 escuadrones, y que le quedaba el equivalente a 36. Advirtió que, si se enviaban más, la defensa del país se perdería. Después de eso, fueron menos los cazas nuevos que se mandaron a Francia, y no se envió ningún Spitfire al continente.`,
      lesson: `Separa tu deseo de ayudar a un aliado de la línea que debes sostener. Cuando muestras con cifras dónde se romperá todo, el debate se aleja de la emoción.`,
      histTl: `Escribió al Ministerio del Aire en contra de enviar más cazas a Francia`
    },
    {
      clock: `Mediados de julio de 1940`,
      title: `La red invisible`,
      sit: `Francia se rindió en junio. En julio, la Luftwaffe empezó a atacar los convoyes que pasaban por el canal de la Mancha. Las estaciones de radar llamadas Chain Home bordean la costa sur. Pueden detectar formaciones a más de 100 km, pero sus lecturas de altura y número son inciertas. Los informes llegan al cuartel general de Bentley Priory, se ordenan sobre un mapa y se envían a las salas de control de grupo y de sector. Una vez que los aviones enemigos cruzan la costa, el Cuerpo de Observadores los sigue a simple vista y de oído. La Marina quiere cazas sobre los convoyes en todo momento.`,
      rep: [
        { f: `Estación de radar`, t: `Vemos aviones enemigos formándose sobre la costa francesa. Eso nos da tiempo para poner cazas en el aire.` },
        { f: `Marina`, t: `Mantengan cazas sobre los convoyes todo el día y el enemigo no podrá tocarlos. Deben tener combustible y pilotos suficientes para eso.`, why: `Las patrullas constantes desgastan el combustible, los aviones y, sobre todo, a los pilotos. El Mando de Caza solo tenía un número limitado de pilotos. El enemigo también podía esperar a que la patrulla se quedara con poco combustible y regresara.` },
        { f: `Cuartel general del Grupo n.º 11`, t: `Si combatimos sobre el Canal, los pilotos nuestros que sean derribados caerán al mar. Nuestro rescate marítimo aún es débil.` }
      ],
      inv: `Revisaste las listas de pilotos y las horas de vuelo. Si continúan las patrullas constantes, muchos escuadrones quedarán agotados en menos de un mes. Los pilotos nuevos que llegan no están completamente entrenados.`,
      adv: {
        c: `Los pilotos jóvenes perdidos sobre el Canal no se pueden reemplazar. Confía en el radar y hazlos despegar solo cuando haga falta.`,
        a: `Ahora que el enemigo sale sobre el Canal, es hora de golpearlo con fuerza.`,
        d: `Con patrullas constantes, la probabilidad de toparse con el enemigo sobre el convoy es de casi el 100%.`
      },
      flawWhy: `Laplace maximizó solo la probabilidad de toparse con el enemigo. Dejó fuera el combustible, los aviones y la fatiga de los pilotos, cosas que se desgastan un poco más cada día.`,
      opt: [
        { l: `Mantén patrullas permanentes sobre los convoyes`, d: `Haz volar los cazas por turnos para que el cielo sobre los convoyes nunca quede vacío.`,
          ok: `Las pérdidas de los convoyes bajaron y la Marina quedó satisfecha. Pero la fatiga de los pilotos se acumula a la vista de todos.`,
          ng: `El enemigo atacó en los huecos entre patrullas. Los convoyes fueron alcanzados y te quedaste con pilotos agotados.`,
          tl: `El Mando de Caza inicia patrullas permanentes sobre los convoyes. Los pilotos pronto quedan agotados.` },
        { l: `Confía en el radar y despega solo cuando haga falta`, d: `Asigna pocos cazas a los convoyes. Despega cuando el radar detecte al enemigo y reserva la fuerza principal.`,
          ok: `Guiados por radio desde las salas de control, los cazas aparecieron una y otra vez frente a las formaciones enemigas. La fuerza principal se está preservando.`,
          ng: `Algunos convoyes sufrieron grandes pérdidas, y la Marina protestó: “La RAF ha abandonado los barcos”.` },
        { l: `Sal al encuentro del enemigo sobre el Canal en masa`, d: `Cuando el enemigo salga sobre el Canal, golpéalo con la fuerza principal de una sola vez.`,
          ok: `Asestaste un golpe al enemigo sobre el Canal. Pero muchos de tus pilotos derribados nunca volvieron del mar.`,
          ng: `Los cazas enemigos estaban esperando. Perdiste muchos aviones y pilotos sobre el Canal.`,
          tl: `Una gran formación de la RAF busca una batalla decisiva sobre el Canal. Muchos pilotos se pierden en el mar.` }
      ],
      hist: `Dowding se negó a comprometer su fuerza principal en la protección de los convoyes del Canal. El radar, el Cuerpo de Observadores, la sala de operaciones del cuartel general y los controladores de sector estaban todos conectados por teléfono y radio. Esta red se conoció más tarde como el “sistema Dowding”. Los cazas despegaban solo cuando se conocía la posición del enemigo, así que una fuerza limitada podía proteger un cielo amplio.`,
      lesson: `Una defensa que garantiza encontrar al enemigo te desgasta un poco cada día. Si tienes cómo localizarlo, guarda tus fuerzas para el momento en que las necesites.`,
      histTl: `Preservó la fuerza principal interceptando con radar y control desde tierra`
    },
    {
      clock: `Mediados de agosto de 1940`,
      title: `La trampa de las cifras`,
      sit: `En agosto, la Luftwaffe intensificó sus ataques contra aeródromos y estaciones de radar en el sur. Cada noche, los escuadrones envían sus derribos declarados. Sumados, dicen que la Luftwaffe ya debe de haber sufrido pérdidas enormes. El Grupo n.º 11, que protege el sureste, está agotado. Mientras tanto, el Grupo n.º 13, que protege el norte de Inglaterra y Escocia, ha tenido días bastante tranquilos.`,
      rep: [
        { f: `Cuartel general del Grupo n.º 11`, t: `Los combates son demasiado intensos. Queremos cambiar nuestros escuadrones cansados por escuadrones de zonas tranquilas.` },
        { f: `Inteligencia`, t: `Sumando los derribos declarados, a la Luftwaffe le queda poco. No tiene fuerzas para atacar el norte. Podemos mandar al sur todos los escuadrones del norte.`, why: `En el combate aéreo, varios pilotos suelen reclamar el mismo avión enemigo. Ambos bandos contaron muchos más derribos de los que hubo en realidad. El 15 de agosto, la Luftwaffe atacó el noreste de Inglaterra desde bases en Noruega y Dinamarca.` },
        { f: `Defensa aérea del norte`, t: `Al otro lado del mar del Norte, en Noruega y Dinamarca, también hay unidades de la Luftwaffe.` }
      ],
      inv: `Comparaste los derribos declarados con la cantidad de restos de aviones enemigos hallados en tierra. Se han encontrado muchos menos restos que derribos reclamados. Es muy probable que las cifras estén infladas.`,
      adv: {
        c: `Los pilotos jóvenes del sur están al límite. Trae escuadrones del norte tranquilo y déjalos descansar.`,
        a: `El enemigo ya está débil. Haz más salidas y resuelve esto de un solo golpe.`,
        d: `Al comparar los derribos declarados con los restos, las cifras podrían estar varias veces infladas. Habría que descontarlas.`
      },
      flawWhy: `Minerva se preocupó tanto por los pilotos del sur que dio por bueno el informe de que “el enemigo no tiene fuerzas para atacar el norte”. Ese informe se basaba en cifras infladas.`,
      opt: [
        { l: `Manda al sur todos los escuadrones del norte`, d: `Saca fuerzas del norte tranquilo y concéntralas en el Grupo n.º 11.`,
          ok: `Los escuadrones del sur tuvieron un respiro. Pero el cielo del norte quedó vacío, y fue pura suerte que el enemigo no llegara.`,
          ng: `El 15 de agosto, bombarderos procedentes de Noruega y Dinamarca golpearon fábricas y aeródromos en el noreste, apenas defendido.`,
          tl: `Los escuadrones del norte se trasladan al sur. El 15 de agosto, el noreste apenas defendido es bombardeado.` },
        { l: `Mantén defendido el norte y rota los escuadrones`, d: `Deja una fuerza fija en cada región. Manda al norte los escuadrones cansados y trae al sur los del norte. Descuenta los derribos declarados.`,
          ok: `El 15 de agosto, bombarderos de la Luftwaffe llegaron al noreste desde Noruega y Dinamarca. Los escuadrones del norte los esperaban, y el enemigo se retiró tras sufrir grandes pérdidas.`,
          ng: `La defensa del norte funcionó, pero el Grupo n.º 11 en el sur quedó aún más agotado.` },
        { l: `Fíate de las cifras y pasa a la ofensiva en el sur`, d: `El enemigo ya está débil. Haz más salidas y resuélvelo de un solo golpe.`,
          ok: `Hiciste más salidas y dañaste al enemigo. Pero al día siguiente, las formaciones enemigas volvieron con los mismos números.`,
          ng: `La fuerza del enemigo no había menguado. Los pilotos que salían una y otra vez se fueron perdiendo uno a uno.`,
          tl: `Fiándose de los derribos declarados, la RAF hace más salidas. El enemigo no se desgasta y todo se vuelve una guerra de desgaste.` }
      ],
      hist: `Dowding mantuvo cierta fuerza en el norte y cambió escuadrones cansados por escuadrones de zonas tranquilas. El 15 de agosto, la Luftwaffe atacó el noreste de Inglaterra desde bases en Noruega y Dinamarca. Fue interceptada en el aire y sufrió grandes pérdidas. Durante el resto de la batalla, la Luftwaffe no volvió a lanzar un gran ataque diurno contra el norte. Ambos bandos habían declarado muchos más derribos de los que hubo en realidad.`,
      lesson: `Cuanto más te halaga una cifra, más deberías contrastarla con otras. Planifica como si los informes pudieran ser mayores que la realidad.`,
      histTl: `Mantuvo defendido el norte y rechazó el ataque del 15 de agosto contra el noreste`
    },
    {
      clock: `Principios de septiembre de 1940`,
      title: `Arden los aeródromos`,
      sit: `Desde fines de agosto, la Luftwaffe machaca los aeródromos de sector del Grupo n.º 11. Biggin Hill, Kenley, Hornchurch y otros han sido bombardeados una y otra vez, y las salas de operaciones y las líneas telefónicas han sufrido daños. De las fábricas salen aviones nuevos, pero no hay suficientes pilotos experimentados. Muchos de los nuevos llegaron al frente tras un entrenamiento breve.`,
      rep: [
        { f: `Cuartel general del Grupo n.º 11`, t: `Los aeródromos están maltrechos, pero estamos tapando los cráteres de las pistas y trabajando desde salas de operaciones de emergencia.` },
        { f: `Personal del Mando de Caza`, t: `Cuanto menos experimentado es un piloto, más probable es que lo derriben en sus primeras salidas.` },
        { f: `Un jefe de escuadrón en el frente`, t: `Hasta los pilotos nuevos pueden combatir si tenemos suficientes. Acorten el entrenamiento y mándenlos a todos al sur ya.`, why: `En el verano de 1940, los pilotos nuevos con poco entrenamiento eran derribados a menudo en sus primeras salidas. El número sin experiencia no hacía una fuerza de combate.` }
      ],
      inv: `Revisaste las pérdidas escuadrón por escuadrón. La mayoría son pilotos que acaban de llegar al frente. Cuanto más corto es el entrenamiento, más se pierden.`,
      adv: {
        c: `No podemos seguir perdiendo jóvenes junto con los aeródromos. Repliégate al norte del Támesis y reorganiza.`,
        a: `Este es el momento decisivo. Manda al sur a todo el que pueda volar, incluidos los que aún se entrenan.`,
        d: `Al comparar pérdidas y experiencia por escuadrón, las pérdidas son menores cuando los pilotos experimentados se concentran en el frente.`
      },
      flawWhy: `Ares midió la fuerza solo en números. Los pilotos sin experiencia llenaban la línea en el papel, pero se perdían rápidamente.`,
      opt: [
        { l: `Acorta el entrenamiento y manda a todos al sur`, d: `Reúne en el frente del sureste a todo el que pueda volar, incluidos los pilotos en formación.`,
          ok: `Los escuadrones de primera línea están completos. Pero las pérdidas entre los pilotos nuevos no dejan de subir.`,
          ng: `Los pilotos nuevos fueron derribados uno tras otro. Se perdió incluso la siguiente generación que debía haberse entrenado.`,
          tl: `Pilotos nuevos aún en formación son enviados a toda prisa al frente. Las pérdidas se disparan y el Mando de Caza casi se quiebra.` },
        { l: `Divide los escuadrones en tres grados y pon veteranos al frente`, d: `Los escuadrones llenos de pilotos experimentados defienden el sureste. Los de otras zonas entrenan a los nuevos y los envían al frente cuando estén listos.`,
          ok: `Los escuadrones de primera línea resistieron. El 7 de septiembre, la Luftwaffe cambió su objetivo principal a Londres, y los aeródromos ganaron tiempo para recuperarse.`,
          ng: `La carga sobre los pilotos experimentados se hizo aún más pesada. Aun así, el frente no se rompió.` },
        { l: `Repliégate a aeródromos al norte del Támesis`, d: `Abandona los maltrechos aeródromos del sur y reorganiza en el norte, donde los cazas enemigos apenas llegan.`,
          ok: `Los pilotos descansaron un poco. Pero sobre el sureste ahora se tardaba más en alcanzar a los bombarderos enemigos.`,
          ng: `Los aeródromos y estaciones de radar del sureste fueron bombardeados casi sin defensa.`,
          tl: `El Grupo n.º 11 se repliega al norte del Támesis. Los cielos y aeródromos del sureste quedan a merced de la Luftwaffe.` }
      ],
      hist: `A principios de septiembre, Dowding estableció un esquema que dividía los escuadrones en tres grados: A, B y C. Los escuadrones A defendían el frente del sureste. Los escuadrones C entrenaban pilotos nuevos en zonas más tranquilas, y sus pilotos experimentados se enviaban al frente. El 7 de septiembre, la Luftwaffe cambió su objetivo principal a Londres. Los londinenses pagaron un alto precio, pero los aeródromos del Grupo n.º 11 ganaron tiempo para recuperarse.`,
      lesson: `Cuando falta gente, piensa menos en completar las cifras y más en dónde colocar a los que tienen experiencia.`,
      histTl: `Dividió los escuadrones en A, B y C y puso pilotos experimentados en el frente`
    },
    {
      clock: `Mediados de septiembre de 1940`,
      title: `El Big Wing`,
      sit: `Ha comenzado el bombardeo de Londres. El vicemariscal del aire Keith Park, del Grupo n.º 11, envía con rapidez pequeñas formaciones de uno o dos escuadrones para golpear al enemigo antes de que caigan las bombas. El vicemariscal del aire Trafford Leigh-Mallory, del Grupo n.º 12, justo al norte, ha formado en Duxford una gran ala de tres a cinco escuadrones, el “Big Wing”. Defiende asestar un gran golpe de una sola vez. El Big Wing tarda en formarse, y cuando el Grupo n.º 11 le ha pedido proteger sus aeródromos, a veces ha llegado demasiado tarde. La disputa entre los dos hombres ha llegado al Ministerio del Aire. No dejan de llegar informes de que los alemanes preparan una invasión en los puertos del Canal.`,
      rep: [
        { f: `Cuartel general del Grupo n.º 11`, t: `El enemigo puede llegar a Londres desde la costa francesa en poco tiempo. No hay tiempo para formar una gran ala.` },
        { f: `Cuartel general del Grupo n.º 12`, t: `El Big Wing está derribando varias veces más aviones enemigos que las formaciones pequeñas.`, why: `Los derribos declarados por el Big Wing eran especialmente propensos a inflarse, porque muchos pilotos informaban haber alcanzado el mismo avión enemigo. Estudios posteriores hallaron que los resultados reales fueron mucho menores que los declarados.` },
        { f: `Ministerio del Aire`, t: `Algunos en el Ministerio dicen que el comandante en jefe está dejando que se prolongue la disputa entre los dos.` }
      ],
      inv: `Comparaste los informes de combate del Big Wing con los restos de aviones enemigos. Muchos de los derribos declarados no pudieron confirmarse. El Big Wing tardaba mucho en formarse y a menudo alcanzaba al enemigo solo de regreso, cuando las bombas ya habían caído.`,
      adv: {
        c: `El método del Grupo n.º 11 está sosteniendo el frente. Deja claro que la tarea del Big Wing es proteger los lugares que el Grupo n.º 11 le pida.`,
        a: `Un puño grande golpea más fuerte. Haz que el Grupo n.º 11 también use grandes alas.`,
        d: `Ambos métodos están dando resultados. Hasta tener datos para compararlos, lo racional es no cambiar nada.`
      },
      flawWhy: `Laplace trató el “esperar los datos” como algo neutral. Pero no decidir también es una decisión, y la disputa seguía dañando el trabajo en equipo en el frente.`,
      opt: [
        { l: `Adopta el Big Wing en todas partes`, d: `Todos los cazas, incluido el Grupo n.º 11, forman grandes alas antes de entrar en combate.`,
          ok: `Las grandes alas dañaron al enemigo. Pero mientras se formaban, las bombas ya habían caído.`,
          ng: `Antes de que las grandes alas pudieran reunirse, los bombarderos enemigos golpearon Londres y los aeródromos y volvieron a casa.`,
          tl: `El Mando de Caza pasa por completo a las grandes alas. Las intercepciones llegan tarde y los bombarderos alcanzan Londres sin oposición.` },
        { l: `Convoca a ambos y define con claridad sus funciones`, d: `Las formaciones pequeñas del Grupo n.º 11 dirigen las intercepciones. El Big Wing del Grupo n.º 12 protege los aeródromos y el norte de Londres cuando el Grupo n.º 11 lo pida. Emítelo como orden escrita.`,
          ok: `El Grupo n.º 12 empezó a proteger el cielo sobre los aeródromos del Grupo n.º 11. El 15 de septiembre, los dos grupos trabajaron juntos para enfrentar al enemigo sobre Londres.`,
          ng: `Leigh-Mallory obedeció la orden, pero a disgusto. Las críticas al comandante en jefe en el Ministerio del Aire se hicieron más fuertes.`,
          tl: `El comandante en jefe fija por orden las funciones de ambos grupos. El trabajo en equipo mejora y la disputa se apaga.` },
        { l: `Deja que cada uno use sus propios métodos`, d: `Cada comandante de grupo conoce su frente. Que cada uno combata a su manera.`,
          ok: `El 15 de septiembre, el Grupo n.º 11 enfrentó al enemigo con una pequeña formación tras otra, y por la tarde el Big Wing de Duxford también apareció sobre Londres. La Luftwaffe perdió unos 60 aviones, y quedó claro que no podía apoderarse de los cielos de Gran Bretaña.`,
          ng: `Se ganó la batalla del 15 de septiembre. Pero la disputa siguió ardiendo, y el Ministerio del Aire empezó a dudar del liderazgo del comandante en jefe.` }
      ],
      hist: `Dowding no intervino con firmeza para zanjar la disputa. El 15 de septiembre, la Luftwaffe lanzó dos grandes ataques diurnos contra Londres. Las formaciones pequeñas del Grupo n.º 11 los enfrentaron una y otra vez, y el Big Wing de Duxford se sumó. En su momento, Gran Bretaña anunció 185 derribos, pero las pérdidas alemanas reales fueron de unos 60 aviones. Aun así, quedó claro que la Luftwaffe no podía apoderarse de los cielos de Gran Bretaña. Hoy ese día se conmemora como el “Día de la Batalla de Inglaterra”. La disputa continuó, y Dowding dejó su mando en noviembre. Park también dejó el Grupo n.º 11 en diciembre.`,
      lesson: `Si zanjas una disputa entre subordinados “dejándosela al frente”, la organización queda marcada incluso cuando ganas. Definir las funciones es tarea del comandante.`,
      histTl: `Ganó la gran batalla aérea sobre Londres el 15 de septiembre`
    }
  ]
};

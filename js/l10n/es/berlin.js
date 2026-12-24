window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Puente aéreo de Berlín`,
  sub: `Alimentar a dos millones desde el aire`,
  year: `1948 a 1949`,
  place: `Cuartel General del Gobierno Militar de Estados Unidos, Berlín, Alemania`,
  role: `Gobernador militar de Estados Unidos en Alemania`,
  roleNote: `En el lugar del general Lucius D. Clay y del general de división William H. Tunner, que dirigió el puente aéreo`,
  meters: [`Suministros en Berlín Occidental`, `Confianza de los berlineses`, `Margen para evitar la guerra`],
  intro: [
    `En 1945, la Alemania derrotada quedó dividida en cuatro zonas, ocupadas por Estados Unidos, Gran Bretaña, Francia y la Unión Soviética.`,
    `La capital, Berlín, quedaba muy adentro de la zona soviética, y la propia ciudad estaba repartida entre las cuatro potencias. Unos dos millones de personas viven en Berlín Occidental, la parte en manos de las tres potencias occidentales.`,
    `En junio de 1948, las potencias occidentales introdujeron una nueva moneda en sus zonas. Los soviéticos reaccionaron con furia.`,
    `Eres el gobernador militar de Estados Unidos en Alemania. Acaba de llegar la noticia de que el ferrocarril a Berlín se ha detenido.`
  ],
  endings: [
    { title: `El bloqueo se ha roto`, text: `El bloqueo terminó sin un solo disparo. Los días de sostener una ciudad desde el aire unieron estrechamente a la gente de Berlín Occidental con Occidente.` },
    { title: `Una victoria helada`, text: `Berlín Occidental se salvó. Pero el invierno de escasez fue largo y dejó cicatrices profundas en la gente y en sus vidas.` },
    { title: `Una ciudad abandonada`, text: `No pudiste sostener Berlín Occidental. Su gente dejó de creer en las promesas de Occidente.` }
  ],
  epilogue: `En la historia real, la Unión Soviética levantó el bloqueo el 12 de mayo de 1949. El puente aéreo continuó hasta fines de septiembre para acumular reservas, y en total se transportaron por aire unos 2.3 millones de toneladas de suministros. Cerca de 100 personas, entre tripulantes estadounidenses y británicos y trabajadores alemanes, murieron en accidentes relacionados con el puente aéreo. En 1949, Occidente fundó la Organización del Tratado del Atlántico Norte (OTAN), y Alemania quedó dividida en dos estados, el oriental y el occidental.`,
  turns: [
    {
      clock: `24 de junio de 1948`,
      title: `El bloqueo`,
      sit: `Alegando “dificultades técnicas”, los soviéticos han cortado todos los ferrocarriles, carreteras y canales desde las zonas occidentales hasta Berlín Occidental. También se ha cortado la electricidad de las centrales del sector soviético. A Berlín Occidental le queda comida para apenas un mes y carbón para un mes y medio. Con las rutas terrestres cerradas, solo quedan tres corredores aéreos que unen las zonas occidentales con Berlín. Su uso consta por escrito en un acuerdo que las cuatro potencias firmaron después de la guerra.`,
      rep: [
        { f: `Fuerza Aérea de EE. UU. en Europa`, t: `Tenemos unos 100 transportes bimotores C-47 en Europa. Cada uno puede llevar unas 3 toneladas.` },
        { f: `Un alto funcionario en Washington`, t: `Alimentar por aire una ciudad de dos millones es imposible, por muchos aviones que reunamos. Deberíamos salir de Berlín Occidental mientras podamos.`, why: `El puente aéreo incorporó los grandes transportes C-54 y mejoró sus métodos. Para la primavera siguiente, llevaba en promedio unas 8,000 toneladas al día. El funcionario había juzgado el límite solo por la capacidad inicial.` },
        { f: `Gobierno municipal de Berlín Occidental`, t: `La ciudad necesita varios miles de toneladas de comida y carbón al día.` }
      ],
      inv: `Pediste a expertos en transporte que rehicieran los cálculos. Un gran C-54 de cuatro motores puede llevar unas 10 toneladas. Si se reúnen aviones de todo el mundo y vuelan día y noche, quizá sea posible acercarse a lo que necesita la ciudad.`,
      adv: {
        c: `Retirarse entrega dos millones de personas a los soviéticos, y enviar tanques arriesga una guerra. En el aire no hay choque a menos que ellos abran fuego.`,
        a: `Tenemos derecho a usar las carreteras. Abre paso con un convoy armado y demuestra que el bloqueo no sirve de nada.`,
        d: `Comparada con lo que la ciudad necesita, nuestra capacidad actual cubriría por aire menos del 10%. Lo racional es prepararse para la retirada.`
      },
      flawWhy: `Laplace introdujo en sus cálculos solo el número de transportes disponibles hoy. No consideró que reunir aviones y cambiar de método podía multiplicar la capacidad.`,
      opt: [
        { l: `Prepara la retirada de Berlín Occidental`, d: `Un puente aéreo no puede funcionar. Evita la guerra y saca al personal y los suministros occidentales.`,
          ok: `Se evitaron los combates. Pero la gente de Berlín Occidental se sintió abandonada.`,
          ng: `Se propagaron los rumores de retirada y Berlín Occidental cayó en el caos. Países de toda Europa Occidental empezaron a dudar de las promesas de Estados Unidos.`,
          tl: `Occidente anuncia que abandonará Berlín Occidental. Todo Berlín queda bajo control soviético.` },
        { l: `Inicia un puente aéreo`, d: `Haz volar de inmediato los transportes disponibles. Al mismo tiempo, reúne aviones más grandes de todo el mundo.`,
          ok: `El 26 de junio, los transportes estadounidenses empezaron a volar a Berlín. Gran Bretaña inició también su propio puente aéreo. El zumbido de los transportes sobre Berlín Occidental no cesó.`,
          ng: `El puente aéreo comenzó, pero en los primeros días solo llevó una pequeña parte de lo que la ciudad necesitaba.` },
        { l: `Abre paso por carretera con un convoy armado`, d: `Envía por la carretera una columna de camiones protegida por tropas de combate.`,
          ok: `El convoy llegó a Berlín. Pero los soviéticos concentraron tropas en el límite de la zona y dejaron claro que el próximo convoy no pasaría.`,
          ng: `Las tropas soviéticas bloquearon la carretera y el convoy quedó atascado, con armas apuntando de ambos lados.`,
          tl: `Un convoy armado de EE. UU. entra en la zona soviética. Se enfrenta a tropas soviéticas y la tensión se dispara.` }
      ],
      hist: `Clay decidió empezar a enviar suministros por aire. El 26 de junio, los transportes estadounidenses empezaron a volar a Berlín, y Gran Bretaña inició su propio puente aéreo. Se cuenta que, cuando Clay llamó al general Curtis LeMay, de la Fuerza Aérea, y le preguntó: “¿Puede transportar carbón?”, LeMay respondió: “Podemos transportar cualquier cosa”.`,
      lesson: `No juzgues solo por si tu fuerza actual alcanza. Pregunta primero si hay forma de multiplicarla.`,
      histTl: `Inició el puente aéreo a Berlín el 26 de junio`
    },
    {
      clock: `Julio de 1948`,
      title: `¿Tanques o alas?`,
      sit: `El puente aéreo sigue, pero aún no puede llevar lo que la ciudad necesita. Clay creía desde hacía tiempo que, si un convoy bajaba por la carretera escoltado por tropas de combate, los soviéticos no interferirían. En Washington continúa el debate sobre si intentarlo. Se acerca una reunión con el presidente.`,
      rep: [
        { f: `Estado Mayor Conjunto`, t: `Las fuerzas soviéticas en torno a Alemania superan con creces a las occidentales. Si hay un choque en tierra, las tropas de EE. UU. en Berlín no podrán resistir.` },
        { f: `Inteligencia local`, t: `Los soviéticos jamás dispararán contra un convoy. Solo bloquearán un poco la carretera para aparentar.`, why: `Nadie sabía hasta dónde llegarían los soviéticos. Un convoy detenido en un puente o carretera bloqueados tendría que elegir entre forzar el paso o dar la vuelta. Forzar el paso significaba combatir. Dar la vuelta mostraría la debilidad de Occidente.` },
        { f: `Fuerza Aérea`, t: `Si traemos grandes C-54 del Pacífico y de casa, podemos transportar mucho más. Pero habrá que ampliar las bases y encontrar tripulaciones.` }
      ],
      inv: `Mandaste revisar los movimientos soviéticos. Hay unidades de ingenieros a lo largo de la carretera. Podrían cerrar un puente declarándolo “en reparación”. Nadie puede asegurar si abrirían fuego.`,
      adv: {
        c: `Una vez que sale un convoy, no hay vuelta atrás. Un puente aéreo puede mantenerse o detenerse.`,
        a: `Muestra fuerza y retrocederán. Rompe el bloqueo con un convoy.`,
        d: `Según mis estimaciones, si reunimos C-54, tenemos buenas posibilidades de acercarnos al tonelaje necesario antes del invierno.`
      },
      flawWhy: `Ares dio por hecho que los soviéticos no dispararían. Esa suposición era solo una esperanza, y si era errónea, el precio era la guerra.`,
      opt: [
        { l: `Presiona a Washington para enviar un convoy armado`, d: `Argumenta que el convoy no sustituye al puente aéreo. Es una jugada para romper el bloqueo de frente.`,
          ok: `En la reunión en Washington, el presidente Truman rechazó el convoy. En cambio, decidió enviar más transportes grandes C-54 y ampliar en serio el puente aéreo.`,
          ng: `El debate sobre el convoy tensó las relaciones con Washington. Aun así, se aprobó la ampliación del puente aéreo.` },
        { l: `Concéntrate en ampliar el puente aéreo y pide aviones grandes`, d: `Descarta la idea del convoy. Pide a Washington gran cantidad de C-54 y bases más grandes.`,
          ok: `Washington decidió rápidamente enviar más C-54. El tiempo que se habría ido en debates se invirtió en mejorar las bases.`,
          ng: `Se aprobaron más aviones, pero los aparatos y las tripulaciones tardaron en llegar.`,
          tl: `El gobernador militar descarta el convoy y pide solo más transportes.` },
        { l: `Negocia con los soviéticos y retira la nueva moneda en Berlín`, d: `Elimina la causa del bloqueo y logra que reabran las carreteras.`,
          ok: `Empezaron a llegar algunos suministros por tierra. Pero la gente de Berlín Occidental lo vio como que Occidente cedía ante la presión.`,
          ng: `Retirar la moneda no satisfizo a los soviéticos. Exigieron detener por completo la creación de un Estado de Alemania Occidental.`,
          tl: `Occidente retira la nueva moneda en Berlín. Los soviéticos presentan su siguiente exigencia.` }
      ],
      hist: `En julio, Clay presionó con fuerza a Washington para enviar un convoy armado por la carretera. En una reunión a fines de julio, el presidente Truman lo rechazó. En cambio, decidió enviar muchos más transportes grandes C-54 a Europa y ampliar en serio el puente aéreo. La política de permanecer en Berlín no cambió.`,
      lesson: `Cuanto más fuerte es la jugada, menos debes dar por hecho cómo reaccionará el otro. Compara si puedes retroceder en caso de equivocarte.`,
      histTl: `El convoy fue rechazado y el puente aéreo se amplió con más C-54`
    },
    {
      clock: `13 de agosto de 1948`,
      title: `Viernes negro`,
      sit: `A fines de julio llegó el general de división William Tunner para reorganizar el puente aéreo. Durante la guerra había dirigido el puente aéreo sobre el Himalaya, conocido como “la Joroba”. Ahora es viernes 13 de agosto. Nubes bajas y lluvia cubren el aeropuerto de Tempelhof. Un C-54 se pasó de la pista y se incendió, y otro avión se estrelló al aterrizar. Siguen llegando transportes sobre Berlín y dan vueltas unos sobre otros a distintas alturas. El propio Tunner viaja a bordo de uno de ellos.`,
      rep: [
        { f: `Control de Tempelhof`, t: `Si los mantenemos en espera, las nubes pronto se abrirán. Podremos bajarlos uno por uno.`, why: `El tiempo no mejoró pronto. Transportes con combustible limitado, dando vueltas apilados en un cielo estrecho, solo aumentaban la probabilidad de un choque en el aire.` },
        { f: `Oficina meteorológica`, t: `Se espera que las nubes bajas duren un buen rato.` },
        { f: `Un piloto de transporte`, t: `El cielo está atestado. La radio está llena de aviones que esperan instrucciones del control.` }
      ],
      inv: `Revisaste los últimos informes del tiempo. No hay señales de que las nubes se abran. Los aviones que esperan arriba tienen combustible limitado.`,
      adv: {
        c: `Ha habido accidentes. Detén todo el puente aéreo hasta saber que es seguro.`,
        a: `Debemos aterrizar la mayor cantidad posible de aviones. Manténlos en espera y bájalos por turnos.`,
        d: `Cuantos más aviones esperan arriba, más rápido sube el riesgo de choque. Envíalos todos de regreso a la base y reorganiza el flujo.`
      },
      flawWhy: `Minerva se concentró en los accidentes en sí. El verdadero peligro era un sistema que dejaba acumular transportes en el aire con mal tiempo. Detener el puente aéreo dejaría a Berlín sin suministros.`,
      opt: [
        { l: `Manténlos en espera y aterrízalos por turnos`, d: `Espera a que las nubes se abran y bájalos uno por uno.`,
          ok: `Algunos aviones lograron bajar, pero el caos arriba continuó. Fue suerte que no hubiera un accidente grave.`,
          ng: `Se acumularon los casi choques entre los aviones en espera, y los que tenían poco combustible tuvieron que desviarse a otros aeródromos.`,
          tl: `Los transportes se amontonan sobre Berlín y el riesgo de accidente llega al límite.` },
        { l: `Devuelve los aviones en espera a la base y cambia las reglas`, d: `Envía de regreso a su base en el oeste a todo avión que no pueda aterrizar. En adelante, vuelen a intervalos fijos y nunca intenten un segundo aterrizaje. El avión que no pueda aterrizar vuelve directo a casa.`,
          ok: `Tunner envió a todos los aviones en espera de vuelta a la base. A partir de entonces, los transportes volaron separados por pocos minutos, a la misma velocidad, y aterrizaron por instrumentos con cualquier clima. Durante la descarga, las tripulaciones permanecían junto a sus aviones y los camiones les llevaban refrigerios.`,
          ng: `Hasta que todos se acostumbraron a las nuevas reglas, el tonelaje bajó por un tiempo.` },
        { l: `Detén el puente aéreo los días de mal tiempo`, d: `Pon la seguridad primero. Transporta la carga en los días despejados.`,
          ok: `Hubo menos accidentes. Pero con solo los días despejados no se podía llevar lo suficiente.`,
          ng: `En otoño, los días de niebla se sucedieron sin parar y los transportes no volaron durante días.`,
          tl: `El puente aéreo se detiene en días de mal tiempo. La niebla de otoño reduce drásticamente los días de vuelo.` }
      ],
      hist: `El 13 de agosto, Tunner envió de vuelta a la base a todos los transportes que esperaban en el aire. Después fijó una regla: cada avión intentaría aterrizar una sola vez y regresaría a la base si no podía. Los transportes volaron en un flujo ininterrumpido a intervalos fijos y aterrizaron por instrumentos con cualquier clima. También se acortaron los tiempos de descarga, y el tonelaje subió con fuerza.`,
      lesson: `Cuando ocurre un accidente, no pienses solo en detener o continuar. Reconstruye el sistema que está creando el peligro.`,
      histTl: `Devolvió los aviones en espera y rehízo los procedimientos del puente aéreo`
    },
    {
      clock: `Noviembre de 1948`,
      title: `Carbón para el invierno`,
      sit: `Se acerca el invierno, y la niebla espesa envuelve Berlín cada vez más a menudo. El tonelaje está cayendo. La mayor parte de lo que lleva el puente aéreo es carbón. Si no hay suficiente carbón para calefacción, energía y fábricas, la gente no solo pasará frío, sino que además perderá sus empleos. En septiembre, el político de Berlín Occidental Ernst Reuter dijo ante una concentración de cientos de miles: “Pueblos del mundo, miren a esta ciudad”. Los soviéticos instan a los berlineses occidentales a ir al sector oriental a recoger raciones.`,
      rep: [
        { f: `Gobierno municipal de Berlín Occidental`, t: `Estamos construyendo un nuevo aeródromo en Tegel. Muchos ciudadanos trabajan a mano, y debería estar listo pronto.` },
        { f: `Anuncio soviético`, t: `Un gran número de berlineses occidentales se están inscribiendo para recibir raciones en el este.`, why: `Solo una pequeña parte de los berlineses occidentales se inscribió para recibir raciones en el este. La mayoría prefirió soportar el frío y la escasa comida.` },
        { f: `Oficina de suministro eléctrico`, t: `Si escasea el carbón, tendremos que limitar la electricidad de los hogares a unas pocas horas al día.` }
      ],
      inv: `Consultaste a los funcionarios de cada distrito. Solo una pequeña parte de los berlineses occidentales se ha inscrito para recibir raciones en el este.`,
      adv: {
        c: `La gente empieza a recurrir a las raciones soviéticas. Aunque sea solo por el invierno, deberíamos aceptar las condiciones soviéticas y reabrir las carreteras.`,
        a: `Trae más transportes y lleva el carbón por aire, y pasaremos el invierno. No hay razón para retroceder ahora.`,
        d: `Por tonelada, la comida es lo que más ayuda a mantener viva a la gente. Recorta el carbón y prioriza la comida.`
      },
      flawWhy: `Laplace comparó solo las calorías de la comida. Si falta el carbón, también se detienen la energía, el agua, el alcantarillado y las fábricas, y toda la vida de la ciudad se derrumba.`,
      opt: [
        { l: `Prioriza la comida y reduce el carbón al mínimo`, d: `Asegura que nadie pase hambre. Pide a la gente que soporte el frío.`,
          ok: `Hubo suficiente comida. Pero aumentaron los apagones, las fábricas pararon y más gente perdió el empleo.`,
          ng: `Las centrales eléctricas casi se quedaron sin carbón, y hasta los hospitales y el sistema de agua estuvieron a punto de parar.`,
          tl: `Se recortan los vuelos de carbón. Falla la energía, y fábricas y hospitales sufren en el frío del invierno.` },
        { l: `Suma más transportes y lleva primero el carbón`, d: `Pide a Washington aún más C-54. Dedica la mayor parte de la carga al carbón y limita la electricidad de los hogares a unas pocas horas al día. Acelera la construcción del nuevo aeródromo.`,
          ok: `El nuevo aeródromo de Tegel entró en servicio. Los hogares tenían electricidad solo unas horas al día, pero la gente soportó el frío y empezó a salir adelante en el invierno.`,
          ng: `Los días de niebla se prolongaron y el tonelaje quedó por debajo de lo planeado. La gente vive un invierno oscuro y frío.` },
        { l: `Acepta las condiciones soviéticas y reabre las carreteras`, d: `Permite la moneda de la zona soviética en Berlín Occidental y consigue que se reabran las carreteras durante el invierno.`,
          ok: `Los camiones volvieron a circular. Pero la economía de Berlín Occidental está cayendo en manos soviéticas.`,
          ng: `Las carreteras se abrieron apenas un poco y los soviéticos restringieron estrictamente el tráfico. La gente sintió que Occidente la había traicionado.`,
          tl: `Occidente acepta las condiciones soviéticas. La moneda de la zona soviética se extiende por Berlín Occidental.` }
      ],
      hist: `Durante el invierno, la mayor parte de lo que transportó el puente aéreo fue carbón. La electricidad de los hogares se limitó a unas pocas horas al día, y la gente soportó el frío con poca calefacción. En Tegel, los ciudadanos construyeron a mano un nuevo aeródromo y lo tuvieron listo en unos tres meses. El gobierno de Truman aprobó todavía más C-54. Solo una pequeña parte de los berlineses occidentales se inscribió para recibir raciones en el este.`,
      lesson: `Lo que debes sostener no es cada cifra por separado, sino todo el sistema de la vida diaria. Busca primero la pieza que, al detenerse, derriba todo lo demás.`,
      histTl: `Priorizó el carbón y construyó un nuevo aeródromo en Tegel`
    },
    {
      clock: `Abril de 1949`,
      title: `El fin del bloqueo`,
      sit: `Para la primavera, el puente aéreo transporta en promedio unas 8,000 toneladas al día. El 16 de abril llevó unas 13,000 toneladas en un solo día. Occidente también mantiene un contrabloqueo que detiene las mercancías destinadas a la zona soviética. En las Naciones Unidas, el representante soviético ha empezado a insinuar que se podría levantar el bloqueo. Algunos creen que los soviéticos exigirán detener los planes occidentales para un Estado de Alemania Occidental.`,
      rep: [
        { f: `Departamento de Estado`, t: `Parece que, a cambio de levantar el bloqueo, los soviéticos solo piden una reunión de los cuatro ministros de Exteriores.` },
        { f: `Un alto funcionario en Washington`, t: `Los soviéticos jamás levantarán el bloqueo si no detenemos la fundación de un Estado de Alemania Occidental.`, why: `Al final, los soviéticos levantaron el bloqueo sin que se detuviera la fundación de Alemania Occidental. El acuerdo fue que ambas partes levantarían sus bloqueos y los ministros de Exteriores se reunirían.` },
        { f: `Fuerza Aérea`, t: `Aunque se levante el bloqueo, no hay garantía de que las rutas terrestres funcionen con normalidad de inmediato.` }
      ],
      inv: `Mandaste sondear a los soviéticos por canales diplomáticos. Su representante no parece poner como condición para levantar el bloqueo que se detenga el Estado de Alemania Occidental.`,
      adv: {
        c: `Lo primero es eliminar el riesgo de guerra. Si hace falta, retrasa el Estado de Alemania Occidental y asegura que termine el bloqueo.`,
        a: `El puente aéreo está ganando. No necesitamos negociar. Basta con esperar a que el bloqueo se derrumbe.`,
        d: `Poco se pierde negociando. Pero por si las carreteras vuelven a cerrarse, lo mejor es mantener el puente aéreo un tiempo más.`
      },
      flawWhy: `Minerva confió en el informe de que “no habrá levantamiento a menos que se detenga el Estado”. En realidad, el bloqueo terminó con una concesión mucho menor.`,
      opt: [
        { l: `Retrasa el Estado occidental para asegurar el fin del bloqueo`, d: `Haz una gran concesión si es necesario, pero asegúrate de poner fin al bloqueo.`,
          ok: `El bloqueo se levantó. Pero los alemanes occidentales lo vieron como que Occidente cedía ante la presión.`,
          ng: `Al ver la concesión, los soviéticos plantearon otra exigencia. Las conversaciones se alargaron.`,
          tl: `Occidente retrasa el Estado de Alemania Occidental. Los soviéticos exigen más y las conversaciones se alargan.` },
        { l: `Pacta levantar el bloqueo por una cumbre y sigue volando por ahora`, d: `Acuerda que ambas partes levanten sus bloqueos y que se reúnan los cuatro ministros de Exteriores. Sigue acumulando reservas por aire hasta que las rutas terrestres funcionen claramente.`,
          ok: `Poco después de la medianoche del 12 de mayo se levantó el bloqueo. Cuando los primeros vehículos rumbo a Berlín pasaron el puesto de control, las multitudes los aclamaron. El puente aéreo siguió hasta fines de septiembre para acumular reservas.`,
          ng: `El bloqueo se levantó, pero los soviéticos entorpecieron el tráfico por carretera con trámites menores. Mantener el puente aéreo valió la pena.` },
        { l: `Niégate a negociar y espera a que el bloqueo se derrumbe`, d: `El puente aéreo funciona lo bastante bien. No hay necesidad de ceder a medio camino.`,
          ok: `El puente aéreo continuó. Pero ya nadie podía decir cuándo terminaría el bloqueo.`,
          ng: `Para no perder prestigio, los soviéticos endurecieron su postura. El bloqueo se prolongó aún más.`,
          tl: `Occidente se niega a negociar. El bloqueo y el puente aéreo se prolongan todavía más.` }
      ],
      hist: `A principios de mayo de 1949, Estados Unidos y la Unión Soviética acordaron poner fin al bloqueo. El 12 de mayo, los soviéticos lo levantaron, y Occidente levantó su contrabloqueo. El acuerdo fue que terminarían ambos bloqueos y se reunirían los cuatro ministros de Exteriores. La fundación de Alemania Occidental no se detuvo, y a fines de mayo se proclamó la Ley Fundamental de la República Federal de Alemania. El puente aéreo siguió hasta fines de septiembre para acumular reservas. Clay dejó el cargo de gobernador militar poco después del fin del bloqueo.`,
      lesson: `Cuando la victoria está a la vista, es el momento de ofrecer al otro una salida que pueda aceptar. Pero no confíes del todo en el acuerdo. Mantén la guardia alta.`,
      histTl: `El bloqueo se levantó el 12 de mayo`
    }
  ]
};

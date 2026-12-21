window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apolo 13`,
  sub: `A 320,000 km de la Tierra`,
  year: `Abril de 1970`,
  place: `Control de Misión, Centro de Naves Espaciales Tripuladas, Houston`,
  role: `Director de vuelo`,
  roleNote: `En el lugar de Gene Kranz`,
  meters: [`Energía y suministros`, `Soporte vital de la tripulación`, `Trayectoria de regreso`],
  intro: [
    `El 11 de abril de 1970, el Apolo 13 despegó en una misión para alunizar.`,
    `La tripulación la formaban tres hombres: el comandante Jim Lovell, Fred Haise y Jack Swigert.`,
    `El Apolo 11 había llegado a la Luna el año anterior, y el interés del público se estaba apagando. Solo unas pocas cadenas transmitían las emisiones.`,
    `Eres el director de vuelo que dirige al equipo del Control de Misión en Houston.`
  ],
  endings: [
    { title: `Un fracaso exitoso`, text: `Los tres volvieron con vida. Nunca alunizaron, pero el Control de Misión logró un regreso que parecía casi imposible.` },
    { title: `De vuelta, por muy poco`, text: `La tripulación logró volver. Pero casi no quedaba margen. Varias de tus decisiones habían reducido sus probabilidades de sobrevivir.` },
    { title: `Silencio en la línea`, text: `Después de la reentrada, nunca llegó una respuesta al Control de Misión.` }
  ],
  epilogue: `En la historia real, el Apolo 13 amerizó en el Pacífico Sur el 17 de abril, y los tres tripulantes sobrevivieron. Se perdió el alunizaje, pero la misión ha sido llamada “un fracaso exitoso”. La causa del accidente fue el cableado de un calentador dentro de un tanque de oxígeno, dañado durante trabajos previos al lanzamiento.`,
  turns: [
    {
      clock: `13 de abril, 9:08 p. m. (55 h 55 min de vuelo)`,
      title: `“Houston, hemos tenido un problema”`,
      sit: `A unos 320,000 km de la Tierra, con la Luna justo enfrente, llega una llamada del Apolo 13: “Houston, hemos tenido un problema”. De inmediato, los indicadores del módulo de mando Odyssey empiezan a mostrar lecturas anómalas. El tanque de oxígeno 2 marca presión cero. Dos de las tres celdas de combustible se han detenido.`,
      rep: [
        { f: `Sistemas eléctricos y ambientales (EECOM)`, t: `La presión del tanque de oxígeno 2 es cero. El tanque 1 sigue bajando. Las celdas de combustible 1 y 3 están caídas.` },
        { f: `Instrumentación`, t: `No es normal que aparezcan tantas fallas a la vez. Lo más probable es que hayan fallado los propios instrumentos.`, why: `Al principio, muchos en el Control de Misión sospecharon de una falla de instrumentos. Pero la “fuga de gas” que vio la tripulación era real, y un tanque de oxígeno realmente había estallado. Cuando varias pruebas independientes coinciden, la explicación de los “instrumentos defectuosos” debe ser lo primero que pongas en duda.` },
        { f: `Comunicador con la nave (CAPCOM)`, t: `Comandante Lovell: “Vemos algo que sale por la ventana. Algún tipo de gas se está escapando al espacio”.` }
      ],
      inv: `Comparaste lo que observó la tripulación, los registros de aceleración y varios manómetros. Todos cambiaron en el mismo instante. Es un daño real, no una falla de instrumentos.`,
      adv: {
        c: `Antes de buscar la causa, tenemos que asegurar el salvavidas de la tripulación. Enciendan el módulo lunar ahora mismo.`,
        a: `No podemos tirar a la basura el alunizaje por una falla de instrumentos. Mantengan la calma y sigan vigilando.`,
        d: `La fuente más probable de la fuga es el sistema de celdas de combustible. Cerrar las válvulas de reactivos lo comprobará.`
      },
      flawWhy: `Ares tomó el informe de “falla de instrumentos” como un hecho. Ignoró una prueba independiente: lo que la tripulación vio con sus propios ojos.`,
      opt: [
        { l: `Tratarlo como falla de instrumentos y vigilar`, d: `Sigue hacia la Luna según lo previsto hasta confirmar que las lecturas anómalas son reales.`,
          ok: `Los números empeoraron más despacio de lo temido. Pero se perdió un tiempo valioso.`,
          ng: `El oxígeno siguió escapándose. Para cuando alguien se dio cuenta, la energía del módulo de mando casi se había agotado.`,
          tl: `El Control de Misión decide que es una falla de instrumentos, y la respuesta se retrasa gravemente.` },
        { l: `Cerrar las válvulas de reactivos para frenar la fuga`, d: `Intenta cortar la fuente de la fuga. Una vez cerradas, las celdas de combustible no se podrán volver a usar, y el alunizaje será imposible.`,
          ok: `Cerrar las válvulas no detuvo la fuga de oxígeno. Ahora está claro que las celdas de combustible no eran la fuente. Lo siguiente es el módulo lunar.`,
          ng: `Cerrar las válvulas no detuvo la fuga. Rastrear la causa tomó demasiado tiempo y redujo el margen de energía.` },
        { l: `Encender de inmediato el módulo lunar Aquarius`, d: `Deja la causa para después. Empieza ahora mismo a preparar el módulo lunar como bote salvavidas.`,
          ok: `El módulo lunar se activó pronto, y hubo tiempo de sobra para transferir los datos de guiado desde el módulo de mando.`,
          ng: `Con las prisas se saltaron pasos, y hubo que repetir parte del procedimiento.`,
          tl: `Poco después de la falla, se empieza a encender el módulo lunar.` }
      ],
      hist: `Al principio, el Control de Misión sospechó de un problema de instrumentos. Kranz le dijo a su equipo: “No empeoremos las cosas adivinando”, y pidió que confirmaran la situación. Se cerraron las válvulas de reactivos de las celdas de combustible para detener la fuga, pero no funcionó, y en ese momento se abandonó el alunizaje. La tripulación pronto se trasladó al módulo lunar Aquarius.`,
      lesson: `Cuando varias pruebas independientes apuntan en la misma dirección, desconfía de la esperanza de que “son solo los instrumentos”.`,
      histTl: `Estalló un tanque de oxígeno. Cerrar las válvulas de reactivos no detuvo la fuga, y la tripulación se refugió en el módulo lunar.`
    },
    {
      clock: `13 de abril, 11:00 p. m. (57 h de vuelo)`,
      title: `El camino a casa`,
      sit: `Los tres tripulantes se han trasladado al módulo lunar Aquarius. El módulo de mando Odyssey se ha apagado para reservar sus baterías para la reentrada. Ahora la pregunta es cómo volver. Hay dos planes. Uno es un “aborto directo”: encender el motor principal del módulo de servicio (el motor SPS) para dar la vuelta antes de llegar a la Luna. El otro es poner la nave en una “trayectoria de retorno libre” que rodee la cara oculta de la Luna y regrese a la Tierra.`,
      rep: [
        { f: `Dinámica de vuelo (FIDO)`, t: `Un aborto directo adelantaría el amerizaje cerca de un día y medio.` },
        { f: `Propulsión`, t: `El motor principal está unido al módulo de servicio, donde ocurrió la explosión. No hemos confirmado si está dañado.` },
        { f: `Sala de apoyo de ingeniería`, t: `El sistema de presión del motor principal muestra lecturas normales. Encenderlo no debería ser un problema.`, why: `Nadie conoció el alcance total del daño al módulo de servicio hasta que fue desacoplado y fotografiado justo antes de la reentrada. Un panel exterior entero había volado. Encender el motor podría haber causado aún más daño.` }
      ],
      inv: `Algunos de los sensores alrededor del motor principal no envían ningún dato. Las lecturas normales provienen solo de los sensores que aún funcionan.`,
      adv: {
        c: `No deberíamos apostar tres vidas a un motor que puede estar dañado.`,
        a: `Tenemos que traerlos de vuelta a la Tierra lo antes posible. Un aborto directo ahorra un día y medio.`,
        d: `Según el oxígeno y la energía restantes, un regreso más corto ofrece la mayor probabilidad de supervivencia. El motor principal marca normal.`
      },
      flawWhy: `El cálculo de Laplace suponía que el motor principal funcionaría con normalidad. Trató los sensores que no enviaban datos como si indicaran “ningún problema”.`,
      opt: [
        { l: `Usar el motor principal para un aborto directo`, d: `Vuelve a la Tierra por la ruta más rápida. Pero eso implica encender el motor principal del módulo de servicio dañado.`,
          ok: `El motor principal aguantó. El regreso fue mucho más rápido, pero fue una apuesta sobre hielo muy delgado.`,
          ng: `Justo después del encendido, el módulo de servicio se sacudió con violencia y el motor se apagó. La trayectoria se desvió gravemente.`,
          tl: `Intentan un aborto directo con el motor principal del módulo de servicio dañado.` },
        { l: `Rodear la Luna y corregir con el motor del módulo lunar`, d: `Usa el motor de descenso del módulo lunar para volver a una trayectoria de retorno libre. Tras rodear la cara oculta de la Luna, enciéndelo de nuevo (el encendido PC+2) para acelerar el regreso.`,
          ok: `El encendido del motor de descenso funcionó. El segundo encendido, tras pasar la cara oculta de la Luna, adelantó el amerizaje unas 10 horas.`,
          ng: `El encendido funcionó, pero quedó un pequeño error en la trayectoria. Habrá que corregirlo más adelante.` },
        { l: `Entrar en órbita lunar y reagruparse`, d: `Orbita la Luna y tómate tiempo para elaborar un plan.`,
          ok: `La nave logró entrar en órbita, pero salir de ella consumirá combustible y energía valiosos.`,
          ng: `No hay suficiente combustible para salir de la órbita lunar. La situación ha empeorado.`,
          tl: `Entran en órbita lunar, pero no tienen combustible para salir.` }
      ],
      hist: `Kranz decidió no usar el motor principal, que podía estar dañado. El motor de descenso del módulo lunar devolvió la nave a una trayectoria de retorno libre y, unas dos horas después de pasar la cara oculta de la Luna, un segundo encendido (el encendido PC+2) aceleró el regreso.`,
      lesson: `Distingue entre una lectura “normal” que viene de haber confirmado que todo está bien y otra que solo significa que no se ha detectado un problema.`,
      histTl: `Tomó una trayectoria de retorno libre alrededor de la Luna. El encendido PC+2 acortó el regreso.`
    },
    {
      clock: `14 de abril (80 h de vuelo)`,
      title: `Racionar la energía`,
      sit: `El módulo lunar Aquarius fue diseñado para dos personas durante unos dos días. Ahora tres personas deben vivir en él casi cuatro días. No hay ni de lejos suficiente energía ni agua de refrigeración. Las baterías del módulo de mando son la única fuente de energía para la reentrada en la atmósfera terrestre.`,
      rep: [
        { f: `Sistemas del módulo lunar (TELMU)`, t: `Al ritmo actual, la energía se agotará una docena de horas antes del amerizaje. Tenemos que reducir el consumo drásticamente.` },
        { f: `Sistemas eléctricos y ambientales`, t: `A las baterías del módulo de mando les sobra energía. Podemos pasar un poco al módulo lunar y seguir bien para la reentrada.`, why: `Las baterías del módulo de mando apenas alcanzaban para la reentrada. De hecho, resultó necesario lo contrario: un procedimiento para recargar las baterías del módulo de mando desde el módulo lunar.` },
        { f: `Equipo médico`, t: `Si la cabina se enfría demasiado, la tripulación perderá fuerzas y su juicio se verá afectado.` }
      ],
      inv: `Comparaste lo que queda en las baterías del módulo de mando con lo que necesita el procedimiento de reentrada. Casi no hay margen.`,
      adv: {
        c: `Las fuerzas y el juicio de la tripulación también son recursos. No podemos dejar que el frío los desgaste demasiado.`,
        a: `Si no pueden volver, nada más importa. Apaguen todo lo que no sea necesario para seguir vivos.`,
        d: `Si equilibramos la carga restante entre todas las fuentes de energía, se maximiza el tiempo total de funcionamiento.`
      },
      flawWhy: `Laplace optimizó la energía como una simple “cantidad”. Dejó fuera la restricción de que las baterías del módulo de mando estaban reservadas para la reentrada y no podían reemplazarse.`,
      opt: [
        { l: `Apagar todo lo no vital`, d: `Apaga también la computadora de guiado y los calentadores. La cabina se pondrá helada, pero la energía durará hasta el regreso.`,
          ok: `El consumo bajó a cerca de una quinta parte de lo normal. La temperatura de la cabina ronda los 3 °C. La tripulación tirita y resiste.`,
          ng: `Ahora parece que la energía alcanzará. Pero el frío y la falta de sueño están desgastando gravemente a la tripulación.` },
        { l: `Ahorrar energía con algo de comodidad`, d: `Deja encendido un mínimo de calentadores para proteger las fuerzas de la tripulación.`,
          ok: `La tripulación se mantuvo en buena forma, pero el margen de energía es peligrosamente estrecho.`,
          ng: `El consumo fue mayor de lo calculado. Ahora se prevé que la energía se agote antes del amerizaje.`,
          tl: `Algunos calentadores siguen encendidos, y se prevé que falte energía.` },
        { l: `Pasar energía del módulo de mando al lunar`, d: `Reparte la energía sobrante y dale algo de respiro al módulo lunar.`,
          ok: `El módulo lunar ahora tiene algo de margen. Pero no queda energía suficiente para la reentrada.`,
          ng: `Las baterías del módulo de mando bajaron del nivel necesario para la reentrada. La etapa final del regreso está en peligro.`,
          tl: `Se desvía energía de las baterías del módulo de mando, y queda muy poca para la reentrada.` }
      ],
      hist: `El Control de Misión redujo el consumo del módulo lunar a cerca de una quinta parte de lo normal. La temperatura de la cabina bajó a unos 3 °C, y la condensación se congeló en las ventanas. La tripulación apenas durmió.`,
      lesson: `Primero identifica los recursos que no se pueden reemplazar, y no los toques. Haz todos los demás ajustes después.`,
      histTl: `Redujo el consumo a cerca de una quinta parte. La cabina bajó a unos 3 °C.`
    },
    {
      clock: `14 de abril (85 h de vuelo)`,
      title: `Dióxido de carbono`,
      sit: `Ahora el problema es el dióxido de carbono. El absorbente del módulo lunar (hidróxido de litio) solo alcanza para dos personas durante dos días. El nivel se acerca al peligro. El módulo de mando tiene muchos cartuchos absorbentes de repuesto. Pero los cartuchos del módulo de mando son cuadrados, y el sistema del módulo lunar solo acepta redondos.`,
      rep: [
        { f: `Sistemas de la tripulación`, t: `A este ritmo, el dióxido de carbono llegará a niveles peligrosos en un día, más o menos.` },
        { f: `Ingeniería`, t: `A bordo hay bolsas de plástico, cinta adhesiva plateada, las tapas de cartón del plan de vuelo, calcetines, mangueras, etcétera.` },
        { f: `Un miembro del equipo médico`, t: `Subir el límite permitido de dióxido de carbono no causará ningún daño grave a la salud de la tripulación.`, why: `Los niveles más altos de dióxido de carbono provocan dolor de cabeza, mal juicio y confusión. Durante un regreso que exige trabajo manual y cálculos precisos, eso podría ser fatal.` }
      ],
      inv: `Revisaste los datos de medicina aeroespacial. Al subir los niveles, aparecen dolor de cabeza, mal juicio y pensamiento nublado. Es demasiado peligroso para una tripulación que está por realizar maniobras precisas.`,
      adv: {
        c: `Reúnan en tierra exactamente los mismos objetos que tienen a bordo, y que nuestra gente descubra cómo armar algo.`,
        a: `Deberíamos acortar el problema en sí. Reduzcan el tiempo de regreso.`,
        d: `Según los datos del equipo médico, subir el límite implica poco riesgo para la salud. Y evita el riesgo de que falle un arreglo improvisado.`
      },
      flawWhy: `Laplace metió la declaración de un solo miembro del equipo médico directamente en su cálculo. Nunca la contrastó con otros datos.`,
      opt: [
        { l: `Armar un adaptador solo con lo que hay a bordo`, d: `Reúne los mismos objetos en tierra y que los ingenieros descubran cómo conectar un cartucho cuadrado al sistema redondo. Dicta los pasos por radio.`,
          ok: `Los ingenieros idearon un dispositivo llamado el “buzón”. Cuando la tripulación lo armó paso a paso, el nivel de dióxido de carbono bajó rápidamente.`,
          ng: `El primer intento falló por una fuga de aire. Repetirlo costó tiempo, pero al final funcionó.` },
        { l: `Subir el límite permitido y aguantar`, d: `Evita el riesgo de un arreglo fallido y haz que la tripulación soporte niveles altos.`,
          ok: `La tripulación resistió. Pero se quejaron de dolor de cabeza, y los errores de cálculo empezaron a aumentar.`,
          ng: `El juicio de la tripulación decayó visiblemente, y se cometió un error durante una corrección de rumbo.`,
          tl: `Se sube el límite de dióxido de carbono, y el juicio de la tripulación se resiente.` },
        { l: `Hacer un encendido no previsto para acelerar`, d: `Acorta el tiempo de regreso para que el absorbente alcance.`,
          ok: `El regreso se adelantó unas horas. Pero consumió combustible y energía extra, y la trayectoria se desvió.`,
          ng: `Un error en el encendido dejó el ángulo de reentrada demasiado plano. Ahora existe el riesgo de rebotar en la atmósfera.`,
          tl: `Se hace un encendido no previsto, y la trayectoria de regreso se desvía.` }
      ],
      hist: `Usando solo objetos que también había a bordo, los ingenieros idearon el “buzón”, que conectaba los cartuchos cuadrados al sistema redondo. El Control de Misión pasó cerca de una hora dictando los pasos para armarlo con bolsas de plástico, cartón, cinta adhesiva plateada y calcetines. El nivel de dióxido de carbono empezó a bajar.`,
      lesson: `Cuando defines tus restricciones con precisión como “lo que ya está a mano”, la búsqueda de una solución se aclara. Recrear las mismas condiciones en tierra fue la clave.`,
      histTl: `Un “buzón” casero eliminó el dióxido de carbono`
    },
    {
      clock: `16 de abril (125 h de vuelo)`,
      title: `El módulo de mando congelado`,
      sit: `Falta un día para la reentrada. Hay que volver a encender el helado módulo de mando Odyssey. Nadie ha reiniciado jamás un módulo de mando después de apagarlo en el espacio. El procedimiento estándar de encendido necesita más energía de la que les queda a las baterías. Y la humedad en los equipos podría causar cortocircuitos.`,
      rep: [
        { f: `Equipo del simulador`, t: `El tripulante suplente Mattingly puede probar un nuevo procedimiento de encendido en el simulador en tierra. Pero tomará varias horas.` },
        { f: `Sistemas eléctricos y ambientales`, t: `Hay riesgo de cortocircuitos por la condensación. Pero la mayoría de los equipos están protegidos contra la humedad.` },
        { f: `Planificación de vuelo`, t: `Con recortar un poco el procedimiento estándar alcanza de sobra. No hace falta rehacerlo desde cero.`, why: `El procedimiento estándar de encendido se escribió suponiendo que sobraba energía. Si no se revisaba uno por uno cada paso a recortar, nadie podía saber dónde se agotaría la energía.` }
      ],
      inv: `Sumaste la energía que consume cada paso del procedimiento estándar. Recortarlo un poco no basta. Las baterías se agotarían antes de la reentrada.`,
      adv: {
        c: `La tripulación está agotada. Que descanse ahora, y hagamos todo el encendido al final.`,
        a: `No hay tiempo. Basta con recortar el procedimiento estándar.`,
        d: `No podemos estimar la probabilidad de falla de un procedimiento no probado. Debería verificarse en el simulador.`
      },
      flawWhy: `Minerva puso primero el bienestar de la tripulación y pasó por alto el mayor riesgo: una tripulación agotada ejecutando un procedimiento no probado con una sola oportunidad de hacerlo bien.`,
      opt: [
        { l: `Enviar un procedimiento nuevo verificado en el simulador`, d: `Mattingly prueba en tierra cada paso de un nuevo procedimiento de encendido. Toma tiempo, pero solo lo envías tras confirmar que cabe en el presupuesto de energía.`,
          ok: `El nuevo procedimiento se mantuvo dentro del presupuesto de energía. El módulo de mando Odyssey volvió a la vida, y sus indicadores se encendieron de nuevo.`,
          ng: `El procedimiento funcionó, pero verificarlo tomó mucho tiempo, y la tripulación nunca pudo descansar.` },
        { l: `Recortar el procedimiento y encender pronto`, d: `Confía en la experiencia para eliminar pasos innecesarios, y enciende de inmediato.`,
          ok: `El encendido funcionó. Pero casi no queda energía. La reentrada será una plegaria.`,
          ng: `La energía no alcanzó a mitad del encendido, y configurar la computadora de guiado fue una lucha.`,
          tl: `El módulo de mando se enciende con un procedimiento abreviado. La falta de energía pone en riesgo la reentrada.` },
        { l: `Esperar al último momento y encender todo`, d: `Deja descansar a la tripulación, y haz el encendido completo justo antes de la reentrada.`,
          ok: `La tripulación descansó un poco. Pero no hubo tiempo de detectar errores en el procedimiento, y la reentrada fue angustiante.`,
          ng: `El encendido tardó más de lo previsto, y los preparativos de reentrada podrían no terminarse a tiempo.`,
          tl: `El encendido del módulo de mando se deja para el último minuto, y los preparativos se retrasan.` }
      ],
      hist: `El tripulante suplente Ken Mattingly y otros probaron paso a paso un nuevo procedimiento de encendido en el simulador en tierra. Se mantuvo dentro del presupuesto de energía, y el módulo de mando se encendió sin problemas. El 17 de abril, el Odyssey amerizó en el Pacífico Sur, y los tres tripulantes sobrevivieron.`,
      lesson: `Cuanto menos tiempo tienes, más tentador es recortar el tiempo de verificación. Pero un procedimiento que solo tienes una oportunidad de ejecutar es justo el que más vale la pena probar de antemano.`,
      histTl: `Encendió el módulo de mando con un procedimiento verificado. Amerizó en el Pacífico Sur con los tres con vida.`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Vuelo 32 de Qantas`,
  sub: `Un gigante averiado y 469 personas`,
  year: `Noviembre de 2010`,
  place: `Cabina de mando del vuelo 32 de Qantas (Airbus A380)`,
  role: `Comandante`,
  roleNote: `En el lugar del comandante Richard de Crespigny`,
  meters: [`Margen del avión`, `Trabajo en equipo en la cabina`, `Seguridad y calma de los pasajeros`],
  intro: [
    `La mañana del 4 de noviembre de 2010. Aeropuerto de Changi, Singapur.`,
    `El vuelo 32 de Qantas, que va de Londres a Sídney, despega de Singapur. El avión es el reactor de pasajeros más grande del mundo, el Airbus A380.`,
    `A bordo van 469 pasajeros y tripulantes. En la cabina de mando hay cinco pilotos, incluidos comandantes que van a bordo para una evaluación de rutina.`,
    `Eres el comandante. A pocos minutos de iniciado el ascenso, se oyen dos fuertes estallidos desde el lado del ala izquierda.`
  ],
  endings: [
    { title: `Las 469 personas a salvo`, text: `Todos los pasajeros y tripulantes bajaron del avión por su propio pie. Una decisión serena tras otra llevó al gigante averiado de vuelta a tierra.` },
    { title: `Un aterrizaje maltrecho`, text: `Se salvaron todas las vidas. Pero las dudas consumieron tus márgenes y se estuvo muy cerca de pasar el punto sin retorno.` },
    { title: `Sin margen`, text: `Decisión tras decisión, agotaste los márgenes que te quedaban. El avión y sus pasajeros terminaron al borde del desastre.` }
  ],
  epilogue: `En la historia real, el vuelo 32 regresó al aeropuerto de Changi unas dos horas después del despegue, y los 469 pasajeros y tripulantes resultaron ilesos. La Oficina Australiana de Seguridad en el Transporte (ATSB) determinó que un delgado tubo de aceite dentro del motor se había fabricado con una pared demasiado delgada por un error de manufactura, y que se había agrietado. El aceite derramado se incendió, y un disco de turbina se rompió y salió despedido del motor. Qantas dejó en tierra su flota de A380 durante un tiempo, y el fabricante del motor, Rolls-Royce, inspeccionó los motores del mismo tipo y reemplazó piezas.`,
  turns: [
    {
      clock: `Unos 4 minutos después del despegue`,
      title: `Dos estallidos`,
      sit: `Al ascender por unos 7,000 pies, se oyen dos fuertes estallidos desde el lado del ala izquierda. Se activa una alerta del motor n.º 2 (el motor interior del ala izquierda), y en las pantallas de la cabina empiezan a aparecer otras alertas, una tras otra. El avión aún vuela con normalidad. Todavía lleva combustible suficiente para llegar a Sídney.`,
      rep: [
        { f: `Primer oficial`, t: `Falló el motor n.º 2. Están apareciendo alertas hidráulicas, eléctricas y de combustible una tras otra.` },
        { f: `Sobrecargo`, t: `Un pasajero junto a una ventanilla del lado izquierdo dice que hay un agujero en el ala y que algo está saliendo a chorros.` },
        { f: `Regla general del manual de operaciones`, t: `El A380 está diseñado para volar con seguridad con los tres motores restantes tras perder uno. Una vez hecho el procedimiento de falla de motor, podemos volver y aterrizar de inmediato.`, why: `Los fragmentos del motor habían perforado el ala izquierda y dañado los tanques de combustible, el sistema hidráulico y el cableado eléctrico. El daño iba mucho más allá de un motor.` }
      ],
      inv: `Enviaste a un tripulante a la cabina de pasajeros a mirar el ala izquierda por una ventanilla. Hay un agujero en la parte superior del ala, y algo que parece combustible sale a chorros. El daño no se limita al motor.`,
      adv: {
        c: `El avión sigue estable. Mantengamos la altitud, volemos en círculos y que todos averigüen qué está roto.`,
        a: `Si es solo un motor, lo mejor es volver directo y aterrizar. Cuanto más tiempo sigamos en el aire, mayor es el peligro.`,
        d: `Nuestro peso de aterrizaje supera con mucho el límite. Según los números, el primer paso más seguro es vaciar combustible y bajar el peso.`
      },
      flawWhy: `Ares dio por hecho que “solo hay un motor roto”. En realidad, el ala, el combustible, el sistema hidráulico y el eléctrico estaban dañados. Aterrizar sin averiguar antes qué funcionaba y qué no era peligroso.`,
      opt: [
        { l: `Vuelve y aterriza de inmediato`, d: `Da la vuelta, regresa al aeropuerto de Changi y aterriza enseguida.`,
          ok: `El avión puso rumbo a la pista. Pero la aproximación se hizo sin saber qué había dejado de funcionar, y en la cabina todo se hacía a tientas.`,
          ng: `A media aproximación, la tripulación se dio cuenta de que contaba con equipos que ya no funcionaban. Tuvo que irse al aire y perdió aún más margen.`,
          tl: `La tripulación regresa sin revisar los daños y hace una aproximación sin saber el estado del avión.` },
        { l: `Mantén altitud y revisa los daños en espera`, d: `Deja de ascender, nivela y avisa a control de tráfico aéreo que hay una emergencia. Vuela en patrón de espera cerca del aeropuerto y resuelve las alertas una por una.`,
          ok: `Control de tráfico aéreo te reservó espacio para esperar. Con tiempo disponible, en la cabina se repartieron las funciones y atacaron las alertas.`,
          ng: `Entraste en espera, pero las alertas no dejaban de aumentar. Con la fuga de combustible, tu tiempo es limitado.` },
        { l: `Vacía combustible primero y piensa después`, d: `Da máxima prioridad a reducir el peso de aterrizaje y empieza a arrojar combustible.`,
          ok: `Se vació algo de combustible. Pero se retrasó el panorama completo de los daños.`,
          ng: `El sistema de combustible también estaba dañado y el vaciado no salió como estaba previsto. Perdiste tiempo.`,
          tl: `La tripulación empieza a vaciar combustible antes de revisar los daños y pierde tiempo.` }
      ],
      hist: `El comandante De Crespigny detuvo el ascenso, niveló y declaró “PAN PAN” (una llamada de urgencia, un nivel por debajo de la de socorro) a control de tráfico aéreo. El avión entró en un patrón de espera cerca de Singapur, y los cinco pilotos se repartieron las tareas para averiguar los daños.`,
      lesson: `El primer informe suele mostrar solo una parte del daño. Si tienes tiempo para actuar, mira primero el panorama completo.`,
      histTl: `Niveló y empezó a revisar los daños en espera`
    },
    {
      clock: `Unos 10 minutos después del despegue`,
      title: `Alertas sin fin`,
      sit: `Las listas de verificación no dejan de aparecer en la pantalla de la cabina (el ECAM). Son decenas. Fugas de combustible, pérdida de un sistema hidráulico, falla parcial del sistema eléctrico, problemas con los frenos y el tren de aterrizaje. El primer oficial las lee y las resuelve una por una. Parece que terminarlas todas tomará mucho tiempo.`,
      rep: [
        { f: `Primer oficial`, t: `En cuanto termino una lista, aparece otra nueva. No se le ve el fin.` },
        { f: `Jefe de cabina`, t: `Los pasajeros están tranquilos. Pero quienes vieron el ala por las ventanillas están inquietos.` },
        { f: `Alerta de desbalance de combustible`, t: `Hay un desbalance de combustible entre el lado izquierdo y el derecho. Para corregirlo, transfiera combustible del ala derecha al ala izquierda.`, why: `Los tanques del ala izquierda estaban perforados y perdían combustible. Enviar combustible al lado con la fuga podía significar perder aún más. Había que contrastar las pantallas y los procedimientos con el estado real del avión.` }
      ],
      inv: `Revisaste a qué velocidad bajaban los indicadores de combustible. El lado izquierdo cae claramente más rápido. La explicación más natural del desbalance es una fuga en el ala izquierda.`,
      adv: {
        c: `No podemos saltarnos procedimientos. Resolvamos cada uno con cuidado y confirmémoslo juntos a medida que avanzamos.`,
        a: `No podemos esperar a terminar hasta el último. Debemos revisar primero lo que necesitamos para aterrizar.`,
        d: `Si dejamos el desbalance, el centro de gravedad se desplazará. Lo mejor es transferir combustible como indica la pantalla y llevar el desbalance a cero.`
      },
      flawWhy: `Laplace optimizó solo para “cero desbalance”. Dejó fuera un hecho que la pantalla no mostraba: el ala izquierda estaba perdiendo combustible.`,
      opt: [
        { l: `Transfiere combustible como indica la pantalla`, d: `Para proteger el centro de gravedad, envía combustible del ala derecha a la izquierda.`,
          ok: `El desbalance se redujo. Pero la fuga del ala izquierda creció, y el combustible restante empezó a preocupar.`,
          ng: `El combustible que enviaste se derramó por el agujero del ala izquierda. El desbalance empeoró aún más.`,
          tl: `La tripulación transfiere combustible al ala izquierda, que tiene una fuga, y pierde combustible de más.` },
        { l: `Resuelve todas las listas en el orden mostrado`, d: `No te saltes nada. Ejecuta en orden las instrucciones de la pantalla y confirma cada una.`,
          ok: `Después de mucho tiempo, se completaron todas las listas. Se siguieron los procedimientos, pero la tripulación aún no tenía el panorama completo del avión.`,
          ng: `El trabajo avanzó, pero la enorme cantidad de alertas agotó a la cabina.` },
        { l: `Sigue con las listas y que otro arme el panorama`, d: `Deja las listas al primer oficial. Otro piloto hace una relación de “qué funciona y qué no” y revisa primero lo que importa para aterrizar.`,
          ok: `Junto con las listas, empezó a surgir un panorama completo del avión. La información para planear el aterrizaje comenzó a tomar forma.`,
          ng: `Repartir las funciones sumó más verificaciones. Aun así, el panorama completo fue apareciendo poco a poco.`,
          tl: `La tripulación empieza una relación de los sistemas que funcionan mientras sigue procesando las alertas.` }
      ],
      hist: `La tripulación resolvió una por una las listas mostradas. Se informa que terminarlas todas tomó unos 50 minutos. Los comandantes que iban a bordo para la evaluación también ayudaron, compartiendo el trabajo de revisar y calcular.`,
      lesson: `Ser fiel al procedimiento es una fortaleza. Pero cuando hay demasiados procedimientos, asignar a alguien la tarea aparte de vigilar el panorama completo te da antes los datos que necesitas.`,
      histTl: `Resolvió una por una decenas de listas de verificación`
    },
    {
      clock: `Aproximadamente 1 hora después del despegue`,
      title: `Contar lo que queda`,
      sit: `Las listas están casi terminadas. Pero la relación de cosas averiadas es tan larga que nadie ve cómo se comportará este avión. Están fuera un sistema hidráulico, parte del sistema eléctrico y algunos de los frenos. Parte del tren de aterrizaje habrá que bajarlo por gravedad. El ala izquierda sigue perdiendo combustible.`,
      rep: [
        { f: `Primer oficial`, t: `Nos quedan tres motores. Pero los n.º 1 y 4 tampoco responden del todo a algunos de sus controles.` },
        { f: `Control de tráfico aéreo`, t: `Pueden permanecer en espera el tiempo que necesiten. Avísennos cuando estén listos para aterrizar.` },
        { f: `Lista de fallas`, t: `Han fallado demasiados sistemas. Casi no hay posibilidad de volar este avión como se debe en este estado.`, why: `Contar lo que estaba roto hacía parecer que el avión no se podía volar. Pero al contar lo que quedaba, se veía que todo lo necesario para volarlo seguía ahí.` }
      ],
      inv: `Hiciste que la tripulación anotara todos los sistemas que aún funcionaban. Motores operativos, el sistema hidráulico restante, los mandos de vuelo necesarios para maniobrar, algunos frenos. Casi todo lo necesario para volar y aterrizar está ahí.`,
      adv: {
        c: `Hay demasiadas cosas rotas. No nos apresuremos. Sigamos en espera y sigamos consultando con los ingenieros en tierra.`,
        a: `Cada minuto que esperamos se escapa más combustible. El avión todavía vuela, así que vayamos a aterrizar.`,
        d: `Contando los sistemas que aún tenemos, casi todo lo necesario para volar está intacto. Vale la pena confirmarlo en el aire.`
      },
      flawWhy: `Minerva se dejó llevar por la cantidad de averías. Subestimó el costo de esperar: el combustible seguía escapándose y la tripulación se cansaba cada vez más.`,
      opt: [
        { l: `Sigue en espera y consulta a los ingenieros`, d: `Revisa con tierra el efecto de cada falla antes de pensar en aterrizar.`,
          ok: `Las consultas aportaron datos útiles. Pero el combustible seguía bajando y la cabina se cansaba más.`,
          ng: `Cuanto más hablaban, más preocupaciones se acumulaban. La decisión solo se alejaba.`,
          tl: `La tripulación permanece demasiado en espera y pierde margen por la fuga de combustible y la fatiga.` },
        { l: `Parte de lo que funciona y prueba en el aire`, d: `Cambia tu forma de pensar y reconstruye el avión a partir de los sistemas que funcionan. Antes de aterrizar, configúralo como para aterrizar a una altitud segura y prueba cómo responde.`,
          ok: `El avión estaba pesado y respondía lento, pero la prueba demostró que se podía volar. En la cabina se afianzó la sensación de que podrían aterrizarlo.`,
          ng: `La prueba mostró que el avión respondía aún más lento de lo que pensabas. Aun así, quedó claro qué podías hacer.` },
        { l: `Omite la prueba y ve directo a la aproximación`, d: `Confía en el piloto automático que queda y dirígete ya a la pista.`,
          ok: `Comenzó la aproximación. Pero solo a baja altura notaste lo lento que respondía el avión.`,
          ng: `A media aproximación, la mala respuesta de los mandos te tomó por sorpresa y tuviste que irte al aire.`,
          tl: `La tripulación inicia la aproximación sin probar los mandos y descubre a baja altura lo lento que responde el avión.` }
      ],
      hist: `El comandante De Crespigny dijo después que cambió su forma de pensar. Dejó de contar lo que estaba roto y empezó a contar lo que quedaba. Ha contado que, mirando solo lo que aún funcionaba, no era distinto de volar una pequeña Cessna. Antes de aterrizar, la tripulación configuró el avión como para aterrizar cuando aún estaba a gran altura y probó cómo respondía.`,
      lesson: `Una relación de lo que has perdido puede paralizarte. Cuenta lo que aún tienes y aparecerán las jugadas a tu alcance.`,
      histTl: `Recontó los sistemas operativos y probó los mandos en el aire`
    },
    {
      clock: `Aproximadamente 1 hora y 30 minutos después del despegue`,
      title: `Demasiado pesado`,
      sit: `El avión aún lleva buena parte del combustible que necesitaba para llegar a Sídney y supera en unas 50 toneladas su peso máximo de aterrizaje. El cálculo de rendimiento de aterrizaje dice que, incluso en la pista más larga de Changi, de unos 4,000 m, el margen para detenerse es de apenas unos 100 m. La velocidad de toma de contacto será mucho mayor de lo normal.`,
      rep: [
        { f: `Cálculo de rendimiento`, t: `En el papel, podemos detenernos. Pero el margen es de unos 100 m. Algunas fallas no pueden introducirse por completo en el cálculo.` },
        { f: `Control de tráfico aéreo`, t: `La pista 20C está despejada y los espera. Los bomberos estarán apostados junto a la pista.` },
        { f: `Estimación de combustible`, t: `Si volamos en círculos unas horas más y quemamos combustible, podemos bajar al peso permitido. Sería más seguro.`, why: `El ala izquierda seguía perdiendo combustible y el desbalance entre ambos lados crecía. Podían fallar más sistemas. Seguir volando durante horas tenía sus propios peligros, aparte del peso.` }
      ],
      inv: `Revisaste cómo iban cambiando los indicadores de combustible. La fuga del ala izquierda continúa y el desbalance sigue creciendo. Volar en círculos durante horas será difícil.`,
      adv: {
        c: `Aterricemos mientras los números aún nos dan margen. Cuanto más esperemos, más difícil será interpretar el estado del avión.`,
        a: `Si reducimos la velocidad, la distancia de frenado se acorta. El resto lo compensamos con pericia.`,
        d: `Quedar dentro del peso máximo de aterrizaje es el camino más seguro. En unas horas, los números estarán dentro del límite.`
      },
      flawWhy: `Laplace solo intentaba cumplir un número: el límite de peso. No tomó en cuenta el peligro de que el combustible siguiera escapándose y fallaran más sistemas mientras el avión volaba en círculos.`,
      opt: [
        { l: `Aterriza con sobrepeso en la pista más larga`, d: `Haz la aproximación rápido, con unas 50 toneladas por encima del límite. Usa los frenos al máximo para detenerte.`,
          ok: `El avión tocó tierra mucho más rápido de lo normal. Con frenado máximo, se detuvo cuando quedaban unos 150 m de pista.`,
          ng: `La toma de contacto fue dura y los frenos se calentaron al extremo. Aun así, el avión se detuvo en la pista.` },
        { l: `Vuela horas en círculos hasta el peso permitido`, d: `Aterriza solo cuando el peso esté dentro del límite.`,
          ok: `El peso bajó. Pero mientras volaban en círculos, creció el desbalance de combustible y la tripulación llegó casi al límite de sus fuerzas.`,
          ng: `Apareció una nueva alerta mientras volaban en círculos. Con el combustible perdido, tu margen en realidad se redujo.`,
          tl: `La tripulación vuela horas en círculos para llegar al límite de peso y pierde margen por la fuga y la fatiga.` },
        { l: `Aproxímate más lento de lo calculado`, d: `Reduce la velocidad para acortar la distancia de frenado.`,
          ok: `El avión se detuvo. Pero durante la aproximación, la alerta de pérdida de sustentación estuvo a punto de sonar.`,
          ng: `A una velocidad demasiado baja, el avión se hundió, y la dura toma de contacto dañó el tren de aterrizaje.`,
          tl: `La tripulación se aproxima demasiado lento y queda cerca de entrar en pérdida.` }
      ],
      hist: `La tripulación decidió aterrizar con sobrepeso. El avión tocó la pista 20C mucho más rápido de lo normal y se detuvo cuando quedaban unos 150 m de pista. Habían pasado unas dos horas desde el despegue.`,
      lesson: `Los números de las reglas son guías para mantener la seguridad en un día normal. En una emergencia, sopesa el peligro de esperar para cumplirlas frente al peligro de actuar fuera de ellas.`,
      histTl: `Aterrizó en la pista más larga con unas 50 toneladas de sobrepeso`
    },
    {
      clock: `Justo después del aterrizaje`,
      title: `El motor que no se apaga`,
      sit: `El avión se ha detenido. Pero el motor n.º 1 (el motor exterior del ala izquierda) sigue funcionando incluso después de la orden de apagado. Hay fuga de combustible en el ala izquierda y los frenos están sumamente calientes. Algunas llantas reventaron. Los camiones de bomberos rodean el avión. Hay 440 pasajeros en la cabina.`,
      rep: [
        { f: `Bomberos`, t: `La fuga de combustible viene del ala izquierda. Nos preocupa el calor de los frenos. Estamos empezando a enfriar con espuma.` },
        { f: `Jefe de cabina`, t: `Los pasajeros están tranquilos. Usar los toboganes de evacuación podría causar heridos por sí mismo.` },
        { f: `Un pasajero`, t: `Antes de que empiece un incendio, todos deberían salir por los toboganes desde todas las puertas a la vez.`, why: `Del lado izquierdo estaban el combustible derramado y el motor n.º 1, todavía en marcha. Desplegar toboganes ahí pondría a los pasajeros justo en medio del peligro. Además, evacuar por toboganes suele causar lesiones.` }
      ],
      inv: `Te comunicaste con los bomberos para revisar la situación. Por ahora no hay fuego. El combustible derramado y el motor n.º 1 están del lado izquierdo. Se pueden acercar escaleras a una puerta del lado derecho.`,
      adv: {
        c: `No hay fuego. Mantener a los pasajeros a bordo y bajarlos por las escaleras del lado derecho es la forma con menos heridos.`,
        a: `El combustible y los frenos calientes están ahí mismo. Debemos sacar a todos por todas las puertas. Cada segundo cuenta.`,
        d: `Si todos esperan a bordo hasta que se detenga el motor, la probabilidad de un accidente afuera es la más baja.`
      },
      flawWhy: `Ares solo miró la rapidez. No vio que los toboganes del lado izquierdo dejarían a la gente junto al combustible derramado y al motor en marcha, ni que los propios toboganes causan lesiones.`,
      opt: [
        { l: `Evacúa por los toboganes de todas las puertas`, d: `Saca a todos del avión lo antes posible, antes de que empiece un incendio.`,
          ok: `Todos salieron en poco tiempo. Pero los pasajeros del lado izquierdo corrieron junto al combustible, y algunos se lastimaron en los toboganes.`,
          ng: `Muchas personas se lesionaron en los toboganes. Del lado izquierdo, los pasajeros cayeron junto al combustible derramado.`,
          tl: `Los pasajeros evacúan por los toboganes de todas las puertas y algunos resultan heridos.` },
        { l: `Retenlos y bájalos por escaleras a la derecha`, d: `No uses los toboganes. Con los bomberos en alerta, lleva escaleras a una puerta del lado derecho, lejos de la fuga, y que bajen los pasajeros. Sigue informándoles lo que pasa.`,
          ok: `Los pasajeros bajaron por las escaleras del lado derecho y fueron en autobuses a la terminal. Las 469 personas resultaron ilesas.`,
          ng: `Preparar las escaleras tomó tiempo, y los pasajeros esperaron mucho a bordo. Cundió la inquietud, pero nadie resultó herido.` },
        { l: `Que todos esperen a que pare el motor n.º 1`, d: `Nadie sale del avión hasta que desaparezca la fuente de peligro.`,
          ok: `Se evitó el peligro. Pero los pasajeros esperaron largo tiempo en la estrecha cabina hasta que se detuvo el motor.`,
          ng: `Mientras esperaban, el miedo al combustible derramado y a los frenos calientes se extendió por la cabina.`,
          tl: `Los pasajeros permanecen horas a bordo hasta que se detiene el motor n.º 1.` }
      ],
      hist: `El comandante De Crespigny decidió no hacer una evacuación de emergencia por los toboganes. Los pasajeros salieron del avión por escaleras colocadas del lado derecho. Se informa que empezaron a bajar cerca de una hora después del aterrizaje. La orden de apagado no podía llegar al motor n.º 1, que finalmente se detuvo horas después del aterrizaje, cuando los bomberos le arrojaron enormes cantidades de agua y espuma.`,
      lesson: `“Salir rápido” no siempre es la opción más segura. Compara dónde está el peligro con el peligro del propio escape.`,
      histTl: `Todos salieron por las escaleras del lado derecho, sin usar los toboganes`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: `El milagro del Hudson`,
  sub: `208 segundos hasta el amerizaje`,
  year: `Enero de 2009`,
  place: `Cabina del vuelo 1549 de US Airways`,
  role: `Capitán`,
  roleNote: `En el lugar del capitán Chesley “Sully” Sullenberger`,
  meters: [`Margen de altitud y velocidad`, `Control de la aeronave`, `Supervivencia de pasajeros y tripulación`],
  intro: [
    `15 de enero de 2009, 3:25 p. m. Aeropuerto LaGuardia, Nueva York.`,
    `El vuelo 1549 de US Airways, un Airbus A320, despegó rumbo a Charlotte, Carolina del Norte.`,
    `El capitán es Chesley Sullenberger. El primer oficial es Jeffrey Skiles. Hay 155 personas a bordo.`,
    `Estás en el asiento del capitán. En este escenario, tienes solo 30 segundos para cada decisión.`
  ],
  endings: [
    { title: `El milagro del Hudson`, text: `Las 155 personas fueron sacadas con vida del río helado. 208 segundos de decisiones mantuvieron a salvo a cada una de ellas.` },
    { title: `Sobrevivir, pero...`, text: `Se salvó a muchas personas. Pero no a todas.` },
    { title: `El final de los 208 segundos`, text: `La aeronave nunca llegó a un lugar donde pudiera descender con seguridad.` }
  ],
  epilogue: `En la historia real, sobrevivieron los 155 pasajeros y tripulantes del vuelo 1549. Pasaron unos 208 segundos desde la falla de los motores hasta el contacto con el agua. La Junta Nacional de Seguridad del Transporte de EE. UU. (NTSB) atribuyó que todos se salvaran a las decisiones y el trabajo en equipo del capitán y el primer oficial, a la labor de los sobrecargos y a la rápida operación de rescate.`,
  turns: [
    {
      clock: `3:27:11 p. m.`, title: `Impacto con aves`,
      sit: `Unos dos minutos después del despegue, a unos 850 m (2,800 pies), el avión entra en una bandada de gansos del Canadá. Tras un golpe sordo, ambos motores pierden empuje. Un olor a quemado llena la cabina. El primer oficial Skiles está al mando de los controles.`,
      rep: [
        { f: `Indicadores de motor`, t: `Los dos motores se apagan rápidamente. El empuje es casi nulo.` },
        { f: `Lista de verificación`, t: `La lista para falla de ambos motores ocupa tres páginas. Supone que la falla ocurre a gran altitud.` },
        { f: `Algunos indicadores de motor`, t: `Los motores siguen girando. Un reencendido podría devolver el empuje.`, why: `Los motores habían ingerido muchas aves y estaban dañados por dentro. Solo giraban por el flujo de aire. Los intentos de reencendido fallaron.` }
      ],
      inv: `Revisaste el sonido y la vibración de los motores. Solo giran por el flujo de aire. No producen empuje.`,
      adv: {
        c: `Respeta los roles del procedimiento. Deja que él siga pilotando. Tú encárgate de la lista de verificación, capitán.`,
        a: `Eres quien mejor ve el terreno afuera, capitán. Toma los controles ahora.`,
        d: `Recuperar el empuje resuelve todos los problemas. Reencender es la máxima prioridad.`
      },
      flawWhy: `Laplace partió de una lógica sólida: “Si vuelve el empuje, el problema se acaba”. Pero nunca comprobó si el reencendido era realmente posible.`,
      opt: [
        { l: `Tomar el control y encender la APU ya`, d: `“Mi avión”. Enciende la unidad de potencia auxiliar (APU) sin esperar la lista de verificación, para asegurar la energía eléctrica y los controles de vuelo. Deja la lista al primer oficial.`,
          ok: `La APU se encendió y aseguró la energía de respaldo y los controles de vuelo. La aeronave está firmemente en tus manos.`,
          ng: `El traspaso costó unos segundos. Pero el control de la aeronave se mantiene.` },
        { l: `Dejar que él pilotee y leer tú la lista`, d: `Mantén la división de roles para la que te entrenaste.`,
          ok: `El procedimiento se siguió al pie de la letra. Pero la larga lista se come el tiempo.`,
          ng: `A mitad de la lista, la altitud sigue escapándose.`,
          tl: `Los roles no cambian y la lista va primero. Se pierde el margen de altitud` },
        { l: `Volcarlo todo en reencender los motores`, d: `Si vuelve el empuje, puedes regresar al aeropuerto.`,
          ok: `El reencendido falló. Pero pasaste rápidamente a la siguiente decisión.`,
          ng: `Tras repetidos intentos de reencendido, el avión bajó de los 300 m (1,000 pies).`,
          tl: `Obsesionada con reencender los motores, la tripulación pierde altitud` }
      ],
      hist: `El capitán Sullenberger dijo “Mi avión” y tomó el control de inmediato. Encendió la unidad de potencia auxiliar (APU) sin esperar la lista de verificación. Más tarde se juzgó que esto fue clave para conservar el control de la aeronave.`,
      lesson: `Los procedimientos se escriben para las situaciones que prevén. Cuando las cosas van más allá, hay que volver al propósito del procedimiento y estar dispuesto a cambiar el orden.`,
      histTl: `El capitán toma el control y enciende la APU de inmediato`
    },
    {
      clock: `3:28:05 p. m.`, title: `¿Dónde aterrizar?`,
      sit: `El controlador pregunta: “¿Puede regresar a LaGuardia, pista 13?”. Estás a unos 500 m (1,600 pies) y sigues descendiendo. Abajo están los rascacielos de Manhattan y el río Hudson. El aeropuerto de Teterboro queda del lado de Nueva Jersey.`,
      rep: [
        { f: `Controlador`, t: `La pista 13 de LaGuardia está disponible. La pista 1 de Teterboro también.` },
        { f: `Los ojos del capitán`, t: `LaGuardia sube en el parabrisas. Es señal de que no tienes altitud suficiente.` },
        { f: `Sistema de gestión de vuelo`, t: `Con la altitud y la velocidad actuales, los números dicen que puedes regresar a LaGuardia.`, why: `En las simulaciones posteriores al accidente, los pilotos solo lograron volver a un aeropuerto si daban la vuelta en el instante en que fallaron los motores. Al sumar el tiempo para entender la situación (unos 35 segundos), todos los intentos fracasaron.` }
      ],
      inv: `Miraste cómo se ve el aeropuerto por la ventana. La pista sigue subiendo en el parabrisas. No llegarás.`,
      adv: {
        c: `No podemos arriesgarnos a caer sobre la ciudad. En el río, al menos no arrastraremos a gente en tierra.`,
        a: `Una pista nos da la mejor probabilidad de sobrevivir. Regresemos.`,
        d: `Según el sistema de gestión de vuelo, es posible volver a LaGuardia.`
      },
      flawWhy: `El cálculo de Laplace suponía que decidir no toma nada de tiempo. Dejó fuera las decenas de segundos que un humano necesita para entender la situación.`,
      opt: [
        { l: `Regresar a LaGuardia`, d: `En una pista puedes detenerte con la mayor seguridad.`,
          ok: `Te colaste en el extremo de la pista sin un metro de sobra. Fue un milagro.`,
          ng: `No hay altitud suficiente. Antes de la pista hay casas y una autopista.`,
          tl: `Se intenta regresar a LaGuardia. Al avión le falta altitud antes de llegar, sobre la ciudad` },
        { l: `Dirigirse a Teterboro`, d: `Vira hacia el aeropuerto del lado de Nueva Jersey.`,
          ok: `Por algún milagro, llegaste a la pista.`,
          ng: `Hay barrios enteros hasta Teterboro. No hay altitud suficiente.`,
          tl: `El avión se dirige a Teterboro y se queda sin altitud sobre viviendas` },
        { l: `Amerizar en el Hudson`, d: `“Vamos a caer en el Hudson”. En lugar de apostar por una pista a la que no llegarás, elige un lugar donde sí puedes aterrizar.`,
          ok: `Giraste el morro hacia el sur. El gris río Hudson se extiende adelante.`,
          ng: `Te has comprometido con el agua, pero es difícil calcular la altura sobre el río.` }
      ],
      hist: `El capitán le dijo al controlador “No podemos” y añadió: “Vamos a caer en el Hudson”. En las simulaciones realizadas para la investigación de la NTSB, los pilotos solo lograron volver a un aeropuerto si daban la vuelta en el instante en que fallaron los motores. Al añadir unos 35 segundos para tomar la decisión, todos los intentos fracasaron.`,
      lesson: `Algo posible sobre el papel exige, en la realidad, el tiempo de reacción humano. Distingue entre “éxito en condiciones ideales” y “éxito en las condiciones en que estoy ahora”.`,
      histTl: `“Vamos a caer en el Hudson”`
    },
    {
      clock: `3:29 p. m.`, title: `Unas palabras a la cabina`,
      sit: `Faltan unos 90 segundos para el contacto con el agua. Los pasajeros no saben qué está pasando. Los sobrecargos esperan las instrucciones del capitán. Queda muy poco tiempo para decir algo.`,
      rep: [
        { f: `Primer oficial`, t: `No hay tiempo de llegar a la lista de amerizaje forzoso.` },
        { f: `Sobrecargos`, t: `Podemos dar las órdenes de posición de impacto de forma breve, como entrenamos.` },
        { f: `Una voz en tu cabeza`, t: `Si explicas todo en detalle, los pasajeros se calmarán.`, why: `Bajo un estrés extremo, las explicaciones largas no se entienden. Las órdenes cortas y concretas mueven a pasajeros y tripulación con mucha más fiabilidad.` }
      ],
      inv: `Recordaste el entrenamiento de los sobrecargos. Una sola orden basta para que empiecen a poner a los pasajeros en posición de impacto.`,
      adv: {
        c: `Los pasajeros tienen derecho a saber. Explica la situación con cuidado y tranquilízalos.`,
        a: `Cada segundo debe dedicarse a pilotar. Omite el anuncio.`,
        d: `Una orden entrenada logra la mayor acción con las menos palabras.`
      },
      flawWhy: `La preocupación de Minerva es correcta. Pero en una situación extrema, una explicación larga no llega, y le quita tiempo al pilotaje.`,
      opt: [
        { l: `Decir solo “Prepárense para el impacto”`, d: `“Les habla el capitán. Prepárense para el impacto”. No digas nada más.`,
          ok: `Los sobrecargos repiten la orden a coro: “¡Cabezas abajo! ¡Agáchense!”.`,
          ng: `Algunos pasajeros entraron en pánico, pero adoptaron la posición cuando la tripulación gritó las órdenes.` },
        { l: `Explicar la situación en detalle`, d: `Diles que los motores fallaron y que aterrizarás en el río.`,
          ok: `Los pasajeros entendieron. Pero mientras hablabas, tu concentración en pilotar se resintió.`,
          ng: `La explicación se alargó y se cortó tu comunicación con el primer oficial.`,
          tl: `Un anuncio a la cabina explica la situación y se pierde concentración en el pilotaje` },
        { l: `No decir nada y solo pilotar`, d: `Usa cada segundo para pilotar.`,
          ok: `Los sobrecargos intuyeron que algo andaba mal y pusieron a los pasajeros en posición por su cuenta.`,
          ng: `La mayoría de los pasajeros recibirá el impacto sin estar preparada.`,
          tl: `Sin anuncio. La mayoría de los pasajeros no está preparada para el impacto` }
      ],
      hist: `El capitán dijo solamente: “Les habla el capitán. Prepárense para el impacto”. Los sobrecargos empezaron de inmediato a repetir: “Cabezas abajo, agáchense”.`,
      lesson: `En una situación extrema, mantén los mensajes cortos, concretos y ligados directamente a la acción.`,
      histTl: `“Les habla el capitán. Prepárense para el impacto”`
    },
    {
      clock: `3:30 p. m.`, title: `Actitud de amerizaje`,
      sit: `El río se viene encima. Debes fijar la velocidad y la actitud. Demasiado rápido, y la aeronave se desintegra. Demasiado lento, y entra en pérdida y cae. Si las alas están inclinadas, un ala tocará el agua primero y la aeronave dará vueltas de campana.`,
      rep: [
        { f: `Primer oficial`, t: `Los flaps están abajo. Estoy cantando la velocidad.` },
        { f: `Registros de entrenamiento`, t: `Casi no hay casos de un avión comercial que haya amerizado con éxito.` },
        { f: `Tu instinto`, t: `Baja el morro para ganar velocidad y el avión será más estable.`, why: `Tocar el agua con el morro bajo puede clavar la nariz y romper la aeronave. Lo ideal era alas niveladas, morro ligeramente arriba y la menor velocidad que evitara la pérdida.` }
      ],
      inv: `Revisaste la velocidad y la actitud que canta el primer oficial. Aún hay algo de margen sobre la pérdida.`,
      adv: {
        c: `Alas niveladas. Morro un poco arriba y lo más lento que puedas.`,
        a: `Sobre todo, hay que evitar una pérdida. Mantén la velocidad.`,
        d: `Una actitud nivelada con velocidad mínima mantiene al mínimo el daño a la aeronave en el contacto.`
      },
      flawWhy: ``,
      opt: [
        { l: `Alas niveladas, morro ligeramente arriba, velocidad mínima`, d: `Toca el agua nivelado y tan lento como puedas sin entrar en pérdida.`,
          ok: `A las 3:31 p. m., la aeronave se deslizó sobre el agua. Se mantuvo de una pieza y flota.`,
          ng: `El impacto dañó la parte trasera de la aeronave y empezó a entrar agua. Aun así, flota.` },
        { l: `Bajar el morro y mantener la velocidad`, d: `Haz de evitar la pérdida la máxima prioridad.`,
          ok: `La aeronave golpeó el agua con una violenta sacudida. Quedó muy dañada, pero flota.`,
          ng: `El morro se hundió en el agua y la parte delantera de la aeronave quedó muy destrozada.`,
          tl: `El avión toca el agua demasiado rápido y queda muy dañado` },
        { l: `Tocar el agua primero con un ala para frenar`, d: `Usa la resistencia del ala para perder velocidad.`,
          ok: `La aeronave giró con violencia, pero por algún milagro se mantuvo a flote.`,
          ng: `En cuanto un ala tocó el agua, la aeronave dio vueltas de campana y se partió.`,
          tl: `Un ala toca el agua primero y la aeronave da vueltas de campana` }
      ],
      hist: `El capitán mantuvo las alas niveladas, subió ligeramente el morro y tocó el agua a la menor velocidad que evitaba la pérdida. Eran las 3:31 p. m., unos 208 segundos después de la falla de los motores.`,
      lesson: `Cuando dos peligros (la pérdida y el impacto) tiran en sentidos opuestos, no minimices solo uno. Busca el único punto donde ambos queden dentro de los límites.`,
      histTl: `Contacto con el río Hudson`
    },
    {
      clock: `3:31 p. m.`, title: `Entra agua`,
      sit: `La aeronave flota. Pero ha empezado a entrar agua por atrás. El Hudson en invierno está a unos 2 °C (36 °F) y el aire está bajo cero. Ves un ferri de pasajeros que se dirige hacia ti.`,
      rep: [
        { f: `Sobrecargos`, t: `La evacuación ha comenzado por las puertas delanteras y las salidas sobre las alas.` },
        { f: `Parte trasera de la cabina`, t: `Entra agua alrededor de las puertas traseras.` },
        { f: `Un pasajero`, t: `Si abrimos las puertas traseras, todos pueden salir más rápido.`, why: `Las puertas traseras estaban cerca de la línea de flotación. Abrirlas dejaría entrar un torrente de agua. De hecho, una puerta trasera se abrió parcialmente y el agua entró más rápido.` }
      ],
      inv: `Revisaste la parte trasera de la cabina. El borde inferior de las puertas traseras está cerca de la línea de flotación. Si las abres, la inundación se acelerará rápidamente.`,
      adv: {
        c: `Asegurarse de que todos salgan es responsabilidad del capitán.`,
        a: `Más salidas significan una evacuación más rápida. Ábrelas todas.`,
        d: `Dirigir los botes de rescate es lo que más aumenta la supervivencia general. El capitán debe estar afuera.`
      },
      flawWhy: `Ares calculó el tiempo de evacuación solo por el número de salidas. Pasó por alto que las puertas traseras estaban cerca de la línea de flotación y que abrirlas aceleraría la inundación.`,
      opt: [
        { l: `Evacuar por delante y por las alas. Revisar la cabina al final`, d: `Mantén cerradas las puertas traseras. Comprueba con tus propios ojos que todos salieron y abandona la aeronave el último.`,
          ok: `El capitán recorrió dos veces la cabina inundada para asegurarse de que no quedaba nadie y salió el último. Los 155 pasajeros y tripulantes fueron rescatados.`,
          ng: `Algunas personas sufrieron hipotermia. Pero todos fueron rescatados.` },
        { l: `Salir primero y dirigir los botes de rescate`, d: `Toma el mando de toda la escena desde afuera.`,
          ok: `El rescate transcurrió sin contratiempos. Pero nadie hizo una revisión final para confirmar que todos habían salido.`,
          ng: `Un pasajero que no podía moverse quedó atrás, al fondo de la cabina.`,
          tl: `El capitán sale primero y nadie hace una revisión final de la cabina` },
        { l: `Abrir también las puertas traseras y apurar a todos`, d: `Más salidas, para que todos salgan aunque sea un segundo antes.`,
          ok: `La evacuación fue más rápida, pero la inundación también.`,
          ng: `El agua entró a raudales por las puertas traseras y el fondo de la cabina se llenó hasta el pecho.`,
          tl: `Se abren las puertas traseras y la cabina se inunda rápidamente` }
      ],
      hist: `El capitán hizo que la gente evacuara por las puertas delanteras y sobre las alas. Recorrió dos veces la cabina inundada para asegurarse de que no quedaba nadie y salió de la aeronave el último. Un pasajero abrió parcialmente una puerta trasera, lo que aceleró la inundación. Ferris de pasajeros y otras embarcaciones llegaron una tras otra al lugar, y las 155 personas se salvaron.`,
      lesson: `No bajes la guardia en el último paso de una crisis. Tu responsabilidad dura hasta que hayas confirmado que todos están a salvo.`,
      histTl: `Los 155 rescatados. “El milagro del Hudson”`
    }
  ]
};

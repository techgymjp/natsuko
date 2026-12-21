window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `El accidente de Three Mile Island`,
  sub: `La válvula que debió cerrarse`,
  year: `marzo de 1979`,
  place: `Central nuclear de Three Mile Island, Unidad 2, Pensilvania, EE. UU.`,
  role: `Supervisor de turno de la Unidad 2`,
  roleNote: `En el lugar de los operadores de turno. Después, en el lugar del gobernador Thornburgh y de la Comisión Reguladora Nuclear (NRC)`,
  meters: [`Seguridad del núcleo`, `Seguridad pública`, `Confianza en la información`],
  intro: [
    `28 de marzo de 1979, 4:00 a. m. Una isla en el río Susquehanna, cerca de Harrisburg, la capital de Pensilvania.`,
    `La Unidad 2 de la central de Three Mile Island es un reactor de agua a presión. Comenzó su operación comercial hace apenas unos tres meses.`,
    `En la sala de control, los operadores del turno de noche vigilan los indicadores.`,
    `Eres el supervisor de turno de la Unidad 2. La noche tranquila está a punto de hacerse pedazos.`
  ],
  endings: [
    { title: `Se evitó lo peor`, text: `El núcleo sufrió daños, pero el edificio de contención resistió. Aun en medio del caos, decisión tras decisión, protegiste a la gente que vive alrededor de la central.` },
    { title: `Confianza quebrantada`, text: `Se evitó una gran liberación. Pero el núcleo quedó gravemente dañado, y el miedo y la desconfianza de la población persistieron durante años.` },
    { title: `Fuera de control`, text: `Decisión tras decisión, expusiste el núcleo y a la población cercana a un peligro todavía mayor.` }
  ],
  epilogue: `En la historia real, cerca de la mitad del núcleo de la Unidad 2 se fundió, pero el edificio de contención no falló y el material radiactivo que escapó fue limitado. Las investigaciones oficiales, entre ellas la de la Comisión Presidencial (la Comisión Kemeny), concluyeron que la dosis promedio recibida por la población cercana fue muy pequeña y que se esperaban pocos efectos sobre la salud, o ninguno. Estudios epidemiológicos posteriores no han encontrado un aumento claro del cáncer causado por el accidente, aunque algunos estudios han sostenido lo contrario. La comisión señaló el fuerte estrés psicológico de los residentes como el mayor efecto sobre la salud. El accidente trajo grandes cambios en la capacitación de los operadores, el diseño de las salas de control y la planificación de emergencias. La Unidad 2 nunca volvió a operar.`,
  turns: [
    {
      clock: `28 de marzo, hacia las 4:00 a. m.`,
      title: `Se detienen las bombas de agua de alimentación`,
      sit: `Las bombas principales de agua de alimentación del edificio de turbinas se detuvieron. Sin agua hacia los generadores de vapor, la turbina se disparó. La presión del refrigerante primario subió, y la válvula de alivio operada por piloto del presurizador se abrió automáticamente. Momentos después, el reactor se apagó automáticamente. Cuando baje la presión, la válvula de alivio debería cerrarse sola. La luz indicadora del panel de control marca “cerrada”.`,
      rep: [
        { f: `Agua de alimentación de emergencia`, t: `Arrancaron las bombas de agua de alimentación de emergencia. Pero no llega agua a los generadores de vapor.` },
        { f: `Termómetro de salida de la válvula`, t: `La tubería aguas abajo de la válvula de alivio sigue caliente. Pero esta válvula lleva un tiempo con una pequeña fuga.` },
        { f: `Luz indicadora del panel`, t: `Válvula de alivio: cerrada.`, why: `Esta luz solo indicaba que se había enviado la “orden” de cerrar la válvula. No medía la posición real de la válvula. En realidad, la válvula estaba atascada abierta y el refrigerante primario seguía saliendo a chorros.` }
      ],
      inv: `Revisaste la temperatura aguas abajo de la válvula de alivio y la presión del tanque que recoge su descarga. La temperatura sigue alta y no baja. La presión del tanque también sube. Puede que la válvula no se haya cerrado.`,
      adv: {
        c: `Me preocupa que la tubería después de una válvula cerrada siga caliente. Cerrar la válvula de bloqueo nos costaría muy poco.`,
        a: `Lo primero es recuperar el agua de alimentación perdida. Restablezcamos el agua de alimentación de emergencia.`,
        d: `La luz dice “cerrada”. La temperatura aguas abajo se explica por la fuga de siempre. Confiar en el indicador es la opción racional.`
      },
      flawWhy: `Laplace trató la luz indicadora como si mostrara la posición real de la válvula. Nunca verificó qué medía la luz y descartó la temperatura contradictoria como “la fuga de siempre”.`,
      opt: [
        { l: `Confiar en el indicador y atender lo demás`, d: `Supón que la válvula de alivio se cerró y ocúpate de los otros problemas, como el agua de alimentación de emergencia.`,
          ok: `Notaste que las válvulas del agua de alimentación de emergencia habían quedado cerradas y las abriste. El agua volvió a llegar a los generadores de vapor. Pero la revisión de la válvula de alivio quedó pendiente.`,
          ng: `Mientras confiabas en el indicador, el refrigerante primario seguía saliendo a chorros por la válvula abierta.` },
        { l: `Revisar la temperatura y cerrar la válvula de bloqueo`, d: `El indicador y la temperatura no coinciden. Por seguridad, cierra la válvula de bloqueo situada antes de la válvula de alivio.`,
          ok: `Al cerrar la válvula de bloqueo, la presión dejó de caer. La pérdida de refrigerante se detuvo a tiempo.`,
          ng: `Cerrar la válvula de bloqueo tomó un poco de tiempo. Aun así, la fuga se detuvo a tiempo.`,
          tl: `Se detecta a tiempo la válvula de alivio atascada abierta y se cierra la válvula de bloqueo. La pérdida de refrigerante se detiene.` },
        { l: `El reactor está apagado. Seguir vigilando`, d: `El reactor se apagó automáticamente. No te precipites. Vigila los indicadores.`,
          ok: `Los indicadores parecían tranquilos. Pero todo ese tiempo se estaba perdiendo refrigerante.`,
          ng: `Mientras se postergaban las revisiones, el refrigerante primario seguía saliendo a chorros.`,
          tl: `Se postergan las revisiones y el refrigerante sigue saliendo a chorros.` }
      ],
      hist: `Los operadores confiaron en la luz indicadora y creyeron que la válvula de alivio se había cerrado. Notaron que la tubería aguas abajo estaba caliente, pero lo atribuyeron a la fuga de siempre. A los ocho minutos, más o menos, se dieron cuenta de que las válvulas del agua de alimentación de emergencia habían quedado cerradas y las abrieron. La válvula de alivio siguió abierta y el refrigerante primario siguió saliendo a chorros.`,
      lesson: `Entiende qué muestra realmente un indicador. “Se envió la orden de cerrar” no es lo mismo que “se cerró”.`,
      histTl: `Confiaron en la luz indicadora y no vieron la válvula de alivio atascada abierta`
    },
    {
      clock: `Poco después de las 4:00 a. m.`,
      title: `El nivel del presurizador`,
      sit: `Al caer la presión del refrigerante primario, arrancó automáticamente la inyección a alta presión del sistema de enfriamiento de emergencia del núcleo. Pero el indicador de nivel del presurizador sigue subiendo y está casi lleno. Los operadores fueron entrenados con rigor para impedir que el presurizador se llene por completo de agua, lo que se conoce como “quedar sólido”. Si queda sólido, se pierde el control de la presión y las tuberías podrían dañarse.`,
      rep: [
        { f: `Manómetro del sistema primario`, t: `La presión sigue cayendo. Si hubiera más agua, la presión no debería estar bajando.` },
        { f: `Termómetro del sistema primario`, t: `El refrigerante primario se acerca al punto de ebullición correspondiente a su presión.` },
        { f: `Nivel del presurizador`, t: `El nivel sigue subiendo. Hay agua de sobra en el sistema primario. Si no se reduce la inyección, quedará sólido.`, why: `El nivel subía porque el refrigerante hervía cerca del núcleo, y las burbujas de vapor empujaban el agua hacia el presurizador. Se seguía perdiendo agua por la válvula de alivio abierta. El indicador de nivel no mostraba cuánta agua había realmente en el núcleo.` }
      ],
      inv: `Comparaste la presión y la temperatura. El refrigerante primario está cerca del punto de ebullición para su presión. Puede haber ebullición cerca del núcleo. Que el nivel suba no significa necesariamente que haya más agua.`,
      adv: {
        c: `El indicador de nivel y el manómetro no coinciden. Cuando no coinciden, deberíamos inclinarnos por mantener frío el núcleo.`,
        a: `Si queda sólido, perdemos el control. Reduce la inyección, tal como nos entrenaron.`,
        d: `Tomar el punto medio entre los dos indicadores minimiza el error. Reduce la inyección a la mitad.`
      },
      flawWhy: `Ares solo vio el peligro que lo habían entrenado a temer. Descartó, sin verificarla, la contradicción de que el indicador de nivel y el manómetro se movían en sentidos opuestos.`,
      opt: [
        { l: `Reducir la inyección a alta presión para evitar que quede sólido`, d: `Como dice el entrenamiento, la máxima prioridad es impedir que el presurizador se llene.`,
          ok: `El nivel del presurizador subió más despacio. Pero el agua del núcleo siguió bajando poco a poco.`,
          ng: `Con la inyección reducida, no llegaba suficiente agua al núcleo.` },
        { l: `Mantener la inyección a alta presión al máximo`, d: `Confía en la presión y la temperatura más que en el indicador de nivel. Acepta el riesgo de que quede sólido y sigue enviando agua al núcleo.`,
          ok: `El presurizador estuvo a punto de llenarse, pero el núcleo siguió cubierto de agua.`,
          ng: `El presurizador quedó sólido y controlar la presión se volvió más difícil. Aun así, el núcleo siguió refrigerado.`,
          tl: `La inyección a alta presión se mantiene al máximo y el núcleo sigue refrigerado.` },
        { l: `Reducir la inyección a la mitad y observar`, d: `No descartes ninguno de los dos indicadores. Toma el punto medio.`,
          ok: `El agua del núcleo bajó más despacio. Pero la fuga en sí no se detuvo.`,
          ng: `El agua del núcleo siguió bajando poco a poco.`,
          tl: `La inyección a alta presión se reduce a la mitad. El agua del núcleo baja poco a poco.` }
      ],
      hist: `Los operadores confiaron en el indicador de nivel del presurizador y redujeron drásticamente la inyección a alta presión para que no quedara sólido. En el núcleo, el refrigerante siguió bajando. La Comisión Presidencial (la Comisión Kemeny) señaló después esta decisión como una de las razones principales de la gravedad del accidente. Pero la comisión también apuntó a problemas no solo de los operadores, sino de su capacitación, sus procedimientos y el diseño de los instrumentos.`,
      lesson: `Cuando dos indicadores se contradicen, busca una explicación que haga correctos a ambos antes de descartar uno.`,
      histTl: `Confiaron en el nivel del presurizador y redujeron la inyección a alta presión`
    },
    {
      clock: `Hacia las 6:00 a. m.`,
      title: `Una avalancha de alarmas`,
      sit: `Desde que empezó el accidente, más de cien alarmas suenan en la sala de control y las luces indicadoras no dejan de parpadear. La impresora que registra las alarmas lleva un gran retraso. Entre las 5 y las 6 a. m., las bombas de refrigerante del reactor empezaron a vibrar con violencia y los operadores las apagaron. Nadie sabe con certeza qué está pasando dentro del reactor. Poco después de las 6:00 a. m., llega a la sala de control el supervisor del siguiente turno.`,
      rep: [
        { f: `Impresora de alarmas`, t: `La impresora no da abasto. Los registros que salen ahora son de hace bastante rato.` },
        { f: `Edificio de contención`, t: `La presión y la temperatura dentro del edificio de contención suben un poco.` },
        { f: `Operador de turno`, t: `La mayoría de estas alarmas son errores de instrumentos. Si las despejamos una por una según los procedimientos, todo se calmará.`, why: `Las alarmas no eran errores. Mostraban que se seguía perdiendo refrigerante. Persiguiendo más de cien alarmas una por una, el equipo había perdido de vista el panorama completo.` }
      ],
      inv: `Comparaste la temperatura aguas abajo de la válvula de alivio con la de las tuberías de las válvulas de seguridad cercanas. Solo la tubería de la válvula de alivio está claramente caliente. La válvula está abierta.`,
      adv: {
        c: `Deberíamos atender cada alarma con cuidado, una a la vez. Apresurarnos a mover válvulas podría causar nuevos problemas.`,
        a: `Vuelve a arrancar las bombas y mete agua a la fuerza en el núcleo.`,
        d: `La temperatura aguas abajo de la válvula de alivio está alta desde el inicio del accidente. Ese solo dato explica muchos de los demás problemas.`
      },
      flawWhy: `Minerva confundió la prudencia con seguir los procedimientos paso a paso. Frente a más de cien alarmas, dar un paso atrás y revisar todo desde el principio era la opción verdaderamente prudente.`,
      opt: [
        { l: `Revisar todo con ojos nuevos y cerrar la válvula de bloqueo`, d: `Pide al personal recién llegado que mire todos los indicadores, no las alarmas. Sospecha de la válvula de alivio y cierra su válvula de bloqueo.`,
          ok: `A las 6:22 a. m. se cerró la válvula de bloqueo. Por fin se detuvo la pérdida de refrigerante. Pero el núcleo ya estaba gravemente dañado.`,
          ng: `Cerrar la válvula de bloqueo detuvo la fuga. Pero la temperatura del núcleo tarda en bajar.` },
        { l: `Atender las alarmas una por una según los procedimientos`, d: `Revisa en orden cada alarma que suena, de arriba abajo.`,
          ok: `Se despejaron algunas alarmas. Pero la válvula de alivio siguió abierta.`,
          ng: `Mientras el equipo estaba ocupado con las alarmas, el agua del núcleo bajó todavía más.`,
          tl: `Ocupado con las alarmas, el equipo deja pasar el tiempo sin notar la válvula de alivio atascada abierta.` },
        { l: `Volver a arrancar las bombas de refrigerante`, d: `Pon en marcha las bombas que apagaste y haz circular agua por el núcleo.`,
          ok: `Las bombas movieron agua durante un rato. Pero la causa de la fuga sigue ahí.`,
          ng: `Las bombas vibraron con violencia y tuviste que apagarlas de nuevo enseguida.`,
          tl: `Se vuelven a arrancar las bombas de refrigerante sin conocer la causa. La vibración violenta continúa.` }
      ],
      hist: `A las 6:22 a. m. se cerró la válvula de bloqueo de la válvula de alivio. Se dice que los supervisores que llegaron para el siguiente turno se dieron cuenta de que la válvula de alivio podía estar atascada abierta. Habían pasado unas dos horas y veinte minutos desde el inicio del accidente. Investigaciones posteriores determinaron que cerca de la mitad del núcleo se había fundido.`,
      lesson: `Cuando hay demasiadas alarmas, cada una deja de ser información y se vuelve ruido. Procura traer ojos que revisen todo desde el principio.`,
      histTl: `El siguiente turno detectó la válvula de alivio atascada abierta y cerró la válvula de bloqueo`
    },
    {
      clock: `30 de marzo (viernes), por la mañana`,
      title: `Embarazadas y niños`,
      sit: `Es el tercer día del accidente. El reactor sigue enfriándose, pero no está estable. Esta mañana, para bajar la presión, se liberó al exterior gas radiactivo de un tanque. Un helicóptero midió un nivel alto de radiación justo encima de la chimenea de ventilación. A medida que la cifra se difundía, crecieron los llamados a evacuar a los residentes. A partir de aquí, decides en el lugar del gobernador Thornburgh.`,
      rep: [
        { f: `Responsable estatal de radiación`, t: `Los niveles medidos fuera de la central son mucho más bajos que la lectura tomada justo encima de la chimenea.` },
        { f: `Experto de la NRC`, t: `Las embarazadas y los niños pequeños son más sensibles a la radiación. Como precaución, convendría que se alejaran de la zona.` },
        { f: `Funcionario de la sede de la NRC`, t: `Con base en la medición, hay que evacuar a los residentes en un radio de 10 millas (unos 16 km) de la central.`, why: `Esa lectura se tomó justo encima de la chimenea de ventilación. No era la dosis que recibiría la población alrededor de la central. La recomendación se hizo sin verificar bien qué significaba la cifra.` }
      ],
      inv: `Los funcionarios del estado reunieron las lecturas medidas realmente alrededor de la central. Los niveles fuera de la central son mucho más bajos. La lectura del helicóptero se tomó justo encima de la chimenea.`,
      adv: {
        c: `Protejamos primero a los más vulnerables. Eso causa mucha menos confusión que mover a todos.`,
        a: `La sede de la NRC recomienda evacuar. No hay tiempo para dudar. Hay que adelantarnos y mover a toda la zona.`,
        d: `Los niveles medidos alrededor de la central son bajos. Estadísticamente, el riesgo de accidentes de tránsito durante una evacuación es mayor.`
      },
      flawWhy: `Con la prisa por “adelantarse”, Ares nunca verificó dónde se había medido la cifra. Mover a una multitud con una premisa falsa significa que la propia evacuación puede hacer daño.`,
      opt: [
        { l: `Recomendar salir a embarazadas y niños, y pedir a los demás quedarse en casa`, d: `Pide que se alejen solo las embarazadas y los niños en edad preescolar dentro de 5 millas, los más sensibles a la radiación. Pide a los demás residentes dentro de 10 millas que se queden en casa.`,
          ok: `Las escuelas cercanas cerraron y se abrieron refugios. Muchos más residentes de los que cubría la recomendación se fueron de la zona por su cuenta.`,
          ng: `La recomendación se difundió, pero personas a las que no se aplicaba también empezaron a irse en masa. Las carreteras se saturaron y el miedo se propagó.` },
        { l: `Ordenar evacuar a todos dentro de 10 millas`, d: `Sigue la recomendación de la sede de la NRC y mueve de una vez a toda la zona.`,
          ok: `La evacuación siguió adelante. Pero cuando se supo que la cifra que la motivó era un malentendido, la confianza en el estado se tambaleó.`,
          ng: `Las carreteras se congestionaron. Algunas personas enfermaron al ser trasladadas desde hospitales y asilos.`,
          tl: `Una orden de evacuación cubre 10 millas. El tráfico y la confusión dificultan el traslado de hospitales y asilos.` },
        { l: `Decir que no hay peligro y no emitir recomendaciones`, d: `Los niveles medidos alrededor de la central son bajos. Espera y observa para no sembrar el miedo.`,
          ok: `No hubo gran confusión. Pero cuando se informó de la liberación, nadie creyó los anuncios del estado.`,
          ng: `La noticia de la liberación se difundió primero, y los residentes se indignaron por el silencio del estado.`,
          tl: `El estado no emite recomendaciones. Cuando después se conoce la liberación, la confianza se derrumba.` }
      ],
      hist: `El gobernador Thornburgh recomendó que las embarazadas y los niños en edad preescolar dentro de 5 millas (unos 8 km) de la central se fueran, y se cerraron las escuelas cercanas. Pidió a los residentes dentro de 10 millas que se quedaran en casa. La recomendación cubría solo a un grupo pequeño, pero se dice que bastante más de cien mil personas se fueron de la zona por su cuenta.`,
      lesson: `Antes de usar una cifra, verifica dónde se midió y qué midió. Una decisión que define a quién proteger puede proteger mejor a la gente que una que mueve a todos.`,
      histTl: `El gobernador Thornburgh recomendó salir a embarazadas y niños en edad preescolar`
    },
    {
      clock: `31 de marzo (sábado)`,
      title: `La burbuja de hidrógeno`,
      sit: `Se detectó una gran burbuja de hidrógeno en la parte superior de la vasija del reactor. Se formó cuando el revestimiento del combustible sobrecalentado reaccionó con el agua. En la tarde del primer día, hubo una combustión de hidrógeno dentro del edificio de contención y la presión se disparó por un momento. Algunos expertos de la NRC temen que, si se acumula oxígeno en la burbuja, esta pueda explotar. Los medios cubren ese temor con gran despliegue, y la ansiedad alrededor de la central está en su punto máximo.`,
      rep: [
        { f: `Ingenieros de la central`, t: `Si ajustamos poco a poco la presión y el flujo de agua, podemos reducir la burbuja.` },
        { f: `Laboratorio externo`, t: `Hay cálculos que muestran que el hidrógeno disuelto en el agua se combina con el oxígeno, así que es poco probable que se acumule oxígeno en la burbuja.` },
        { f: `Estimación de la NRC`, t: `El oxígeno de la burbuja sigue aumentando. En pocos días alcanzará una concentración que podría explotar.`, why: `El agua del reactor contenía una gran cantidad de hidrógeno disuelto, y el oxígeno que generaba la radiación se combinaba rápidamente con él para volver a formar agua. No había forma de que se acumulara oxígeno en la burbuja, ni peligro de explosión. En pocos días, la NRC llegó a la misma conclusión.` }
      ],
      inv: `Hiciste que varias instituciones de investigación revisaran los cálculos. No hay forma de que se acumule oxígeno en la burbuja. Su conclusión es que casi no hay peligro de explosión.`,
      adv: {
        c: `Deberíamos alejar a los residentes por si llega a explotar.`,
        a: `Hay que eliminar la burbuja ya. Cuanto más esperemos, mayor será el peligro.`,
        d: `Según la estimación, la concentración de oxígeno entrará en el rango explosivo en pocos días. Lo racional es apurar los preparativos de evacuación.`
      },
      flawWhy: `La estimación de Laplace omitió un hecho químico básico: el hidrógeno disuelto en el agua se combina con el oxígeno. Aunque las cuentas sean correctas, una premisa equivocada da una respuesta equivocada.`,
      opt: [
        { l: `Verificar los cálculos y reducir la burbuja poco a poco`, d: `Compara los cálculos de varias instituciones. Mientras tanto, reduce la burbuja ajustando la presión gradualmente. Mantén un único punto de contacto para la información.`,
          ok: `Llegó la conclusión: no había peligro de explosión. En pocos días, la burbuja se redujo mucho. El 1 de abril, el presidente Carter visitó la central.`,
          ng: `La burbuja se redujo. Pero hasta que se descartó el temor, las noticias siguieron propagando la ansiedad.` },
        { l: `Anunciar el peligro de explosión y preparar evacuación en 20 millas`, d: `Por si acaso, actúa suponiendo lo peor.`,
          ok: `Los planes de evacuación quedaron listos. Pero cuando quedó claro que no había habido peligro, el anuncio se vio como una falsa alarma.`,
          ng: `Tras el anuncio, una multitud dentro de 20 millas empezó a moverse al mismo tiempo. La confusión se extendió.`,
          tl: `Se anuncia el peligro de una explosión de hidrógeno. Comienza una evacuación masiva en 20 millas y la confusión se extiende.` },
        { l: `Bajar rápido la presión y eliminar la burbuja de golpe`, d: `Antes de que la burbuja crezca, baja la presión bruscamente para eliminarla.`,
          ok: `La burbuja se hizo más pequeña. Pero la caída rápida de presión elevó por un momento la temperatura del núcleo.`,
          ng: `La caída rápida de presión hizo que la burbuja se expandiera, y parte del núcleo volvió a quedar descubierta.`,
          tl: `Una caída rápida de presión expande la burbuja y el núcleo vuelve a quedar descubierto.` }
      ],
      hist: `Harold Denton, de la NRC, llegó al lugar, y la información de la central y del gobierno federal se canalizó a través de un único punto de contacto. Los cálculos de varias instituciones mostraron que no había peligro de que la burbuja explotara. En pocos días, la burbuja se redujo mucho. El 1 de abril, el presidente Carter visitó la central.`,
      lesson: `Cuanto más aterrador es un cálculo, más deberías pedir que otra persona revise sus premisas. Mientras se revisa, mantén un único punto de contacto para la información.`,
      histTl: `Se determinó que la burbuja de hidrógeno no podía explotar. El presidente Carter visitó la central.`
    }
  ]
};

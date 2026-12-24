window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `El giro que no se detenía`,
  year: `Marzo de 1966`,
  place: `Órbita terrestre, a bordo de la Gemini 8`,
  role: `Comandante de la Gemini 8`,
  roleNote: `En el lugar de Neil Armstrong (con David Scott a bordo)`,
  meters: [`Seguridad de la tripulación`, `Control de la nave`, `Resultados de la misión`],
  intro: [
    `Marzo de 1966. En el camino hacia los alunizajes de Apolo, Estados Unidos está probando nuevas técnicas con la nave biplaza Gemini.`,
    `Para llegar a la Luna, dos naves deben unirse en el espacio. Esto se llama acoplamiento. Nadie lo ha hecho todavía.`,
    `El 16 de marzo se lanzó primero un vehículo objetivo Agena no tripulado. Cerca de 1 hora y 40 minutos después, la Gemini 8 lo siguió a la órbita.`,
    `Eres el comandante Neil Armstrong. En el asiento de al lado va tu piloto, David Scott.`
  ],
  endings: [
    { title: `Los dos vuelven a casa`, text: `El giro se detuvo, y ambos esperaron a salvo en el mar a que los rescataran. La misión terminó antes de tiempo, pero nunca te equivocaste en el orden de las prioridades.` },
    { title: `De vuelta, apenas`, text: `Ambos lograron regresar. Pero las demoras y las dudas te llevaron al límite una y otra vez.` },
    { title: `Todavía girando`, text: `La forma de detener el giro llegó demasiado tarde.` }
  ],
  epilogue: `En la historia real, Armstrong y Scott regresaron sanos y salvos. La Gemini 8 logró el primer acoplamiento en el espacio, pero el vuelo previsto de tres días se acortó tras unas 10 horas y 40 minutos. Se cree que la causa de la falla fue un cortocircuito eléctrico en el sistema del propulsor n.º 8. Tres años después, Armstrong pisó la Luna como comandante del Apolo 11. Scott voló más tarde en el Apolo 9 y el Apolo 15.`,
  turns: [
    {
      clock: `16 de marzo, unas 6 horas tras el lanzamiento`,
      title: `El primer acoplamiento`,
      sit: `La Gemini 8 ha alcanzado al vehículo objetivo Agena no tripulado, que ya estaba en órbita. Está a muy poca distancia. Nunca antes se han unido dos naves en el espacio. Tierra te ha dado luz verde para acoplarte. Más adelante en el vuelo, está previsto que Scott haga una caminata espacial.`,
      rep: [
        { f: `Estado del Agena`, t: `El Agena mantiene una actitud estable. Las revisiones desde tierra no han encontrado problemas importantes.` },
        { f: `Plan de vuelo`, t: `Acóplense despacio. Un golpe fuerte podría dañar el collar de acoplamiento.` },
        { f: `Oficial de propelente`, t: `Hay combustible OAMS de sobra. Si se acercan rápido y ahorran tiempo, el resto del programa se hará más fácil.`, why: `Acercarse rápido podía dañar el collar de acoplamiento o sacar la nave de posición con un choque. El combustible sobrante era para imprevistos. De hecho, el problema que vino después consumiría gran parte del combustible OAMS.` }
      ],
      inv: `Volaste junto al Agena y lo inspeccionaste. El collar de acoplamiento está intacto y su actitud es estable. Un acercamiento lento debería ir bien.`,
      adv: {
        c: `Esto es inédito. Hoy podríamos limitarnos a volar a su lado y dejar el acoplamiento para otra ocasión.`,
        a: `No podemos desperdiciar combustible ni tiempo. Ve directo y acóplate. El programa está apretado.`,
        d: `Inspeccionar primero y luego acoplarse despacio ofrece el mejor equilibrio entre probabilidad de éxito y consumo de combustible.`
      },
      flawWhy: `Ares solo miró el programa que tenía delante. Apurar un primer acoplamiento arriesga dañar el collar y quema combustible que podrías necesitar en una emergencia.`,
      opt: [
        { l: `Vuela a su lado, inspecciona y acóplate despacio`, d: `Dedica un rato cerca del Agena a revisar su estado y actitud. Luego acércate lentamente y acóplate.`,
          ok: `La proa entró en el collar de acoplamiento del Agena, y los dos vehículos quedaron unidos. Fue el primer acoplamiento en el espacio. Estallaron los aplausos en el Control de Misión.`,
          ng: `El acoplamiento tuvo éxito. Pero alinearse tomó más tiempo del que esperabas.` },
        { l: `Acóplate de inmediato para ahorrar tiempo`, d: `Reduce las revisiones al mínimo y ve directo.`,
          ok: `Te acoplaste. Pero golpeaste fuerte, y te preocupa el collar de acoplamiento.`,
          ng: `Llegaste demasiado rápido y rebotaste en el collar. Costó combustible volver a colocarte.`,
          tl: `Un acoplamiento apresurado sin revisiones daña el collar y desperdicia combustible.` },
        { l: `No te acoples y solo practica el vuelo en formación`, d: `No fuerces un primer intento. Solo prueba volar en formación.`,
          ok: `Volaron a la par sin problemas. Pero no se logró el objetivo principal, el acoplamiento.`,
          ng: `El vuelo terminó solo con vuelo en formación, y a tierra le preocupó el retraso del programa.`,
          tl: `Se omite el acoplamiento y la primera unión de naves en el espacio se pospone.` }
      ],
      hist: `Armstrong voló junto al Agena un rato y lo inspeccionó. Unas seis horas y media después del lanzamiento, se acercó despacio y se acopló. Fue la primera vez que dos naves se acoplaban en el espacio.`,
      lesson: `Cuanto más nueva es una tarea, más debes dudar de las razones para apresurarte. El margen que conservas pesa más después que los minutos que ahorras.`,
      histTl: `Logró el primer acoplamiento en el espacio`
    },
    {
      clock: `Unos 30 minutos después del acoplamiento`,
      title: `La nave empieza a girar`,
      sit: `Aún acoplada al Agena, la nave ha empezado a rodar lentamente. No tienes contacto con las estaciones terrestres. Cuando usas el OAMS (sistema de actitud y maniobra en órbita) para corregirlo, el giro vuelve a empezar poco después. Tras el acoplamiento, tierra te había dicho, en esencia: “Si los controles del Agena fallan, apáguenlos y vuelen con la Gemini”.`,
      rep: [
        { f: `Indicador de actitud`, t: `El giro vuelve cada vez que lo detienes. Se está acelerando un poco.` },
        { f: `Comunicaciones`, t: `Están fuera del alcance de tierra. No podrán recibir consejo hasta que pasen sobre la próxima estación.` },
        { f: `Primera impresión`, t: `El sistema de mando del Agena se ha vuelto loco. Si no nos desacoplamos ya, zarandeará toda la nave.`, why: `En ese momento no había pruebas de que la causa fuera el Agena. La causa real era un propulsor de la Gemini. Desacoplarse a toda prisa mientras giraban, sin conocer la causa, también arriesgaba un choque entre los dos vehículos.` }
      ],
      inv: `Revisaste la pantalla de estado del Agena. No hay señales claras de que esté respondiendo a órdenes. Todavía no puedes saber qué vehículo es la causa.`,
      adv: {
        c: `Primero haz lo que dijo tierra y apaga los controles del Agena. Desacóplate solo cuando sepamos la causa.`,
        a: `Silencia el Agena y sujétalo con los controles de la Gemini. Nosotros mandamos.`,
        d: `Antes del vuelo había dudas sobre el sistema de control del Agena. Como el Agena es la causa más probable, lo mejor es desacoplarse ya.`
      },
      flawWhy: `Laplace confundió “había dudas antes del vuelo” con “la probabilidad de que sea la causa”. Saltarse las comprobaciones implica una gran pérdida si la conjetura es errónea.`,
      opt: [
        { l: `Apaga los controles del Agena y recupera con la Gemini`, d: `Como aconsejó tierra, apaga el control de actitud del Agena. Usa el OAMS de la Gemini para anular el giro.`,
          ok: `Al apagar los controles del Agena, el giro empezó a ceder. Pero al rato volvió a empezar.`,
          ng: `Aun con el Agena apagado, el giro no se detiene. Solo el combustible OAMS sigue bajando.` },
        { l: `Desacóplate del Agena de inmediato`, d: `Trata al Agena como la causa y aléjate lo más rápido posible.`,
          ok: `Te desacoplaste sin problemas. Pero sigues sin conocer la causa, y el giro continúa.`,
          ng: `Al desacoplarse girando, los dos vehículos casi se tocaron. El giro se hizo todavía más rápido.`,
          tl: `La tripulación se desacopla del Agena mientras gira, sin conocer aún la causa.` },
        { l: `Espera hasta poder hablar con tierra`, d: `Fuera de alcance no hay consejo. Aguanta con los controles hasta la próxima estación.`,
          ok: `Lograste mantener la actitud hasta acercarte a la próxima estación. Pero usaste mucho combustible.`,
          ng: `Mientras esperabas, el giro se aceleró y el combustible siguió bajando.`,
          tl: `El giro se acelera mientras la tripulación espera instrucciones de tierra.` }
      ],
      hist: `La tripulación apagó el control de actitud del Agena e intentó estabilizar la nave con el OAMS de la Gemini. El giro cedió por un momento, pero pronto volvió a intensificarse.`,
      lesson: `Una advertencia previa te ayuda a decidir qué sospechar primero. Pero por sí sola no determina la causa.`,
      histTl: `Apagó los controles del Agena e intentó recuperar con la Gemini`
    },
    {
      clock: `Unos minutos después de empezar el giro`,
      title: `¿Desacoplarse o no?`,
      sit: `El giro no se detiene. Los dos vehículos acoplados se sacuden con fuerza, lo que somete a tensión el collar de acoplamiento. El Agena lleva una gran carga de combustible. Si se rompe, nadie sabe qué puede pasar. Entonces notas que el combustible OAMS de la Gemini ha bajado a cerca del 30 por ciento.`,
      rep: [
        { f: `Indicador de combustible OAMS`, t: `Queda cerca del 30 por ciento. Se está gastando mucho más rápido de lo previsto.` },
        { f: `Collar de acoplamiento`, t: `Las fuerzas del giro podrían dañar el collar o la nave.` },
        { f: `Consejo de tierra`, t: `Hay dudas sobre los controles del Agena. La causa tiene que ser el Agena. Desacóplense y el giro se detendrá.`, why: `La forma en que bajaba el combustible mostraba que un propulsor de la Gemini seguía encendido. La causa era el propulsor n.º 8 de la Gemini, atascado en encendido. Tras desacoplarse, la Gemini quedó más liviana y empezó a girar aún más rápido.` }
      ],
      inv: `Con los controles del Agena aún apagados, observaste el combustible. Solo el de la Gemini sigue bajando. Lo más probable es que la causa esté en la Gemini.`,
      adv: {
        c: `Deberíamos alejarnos antes de que la nave se rompa. El Agena está lleno de combustible. Poner distancia es lo más seguro.`,
        a: `Vuelve a encender los controles del Agena y usa los dos para forzar el fin del giro.`,
        d: `El consumo de combustible apunta a que hay propulsores de la Gemini encendiéndose. Sigue acoplado, apaga nuestros propulsores y comprueba.`
      },
      flawWhy: `Minerva creyó que alejarse sería seguro. Pero las lecturas de combustible mostraban que la causa era la propia Gemini. Desacoplarse con el problema aún a bordo no detendría el giro.`,
      opt: [
        { l: `Desacóplate y aléjate del Agena`, d: `Aléjate del Agena antes de que falle la estructura.`,
          ok: `El desacoplamiento funcionó y los dos vehículos no chocaron. Pero la Gemini quedó más liviana y empezó a girar aún más rápido.`,
          ng: `Justo después de alejarte, el giro se aceleró de golpe. Cada vez cuesta más leer los instrumentos.` },
        { l: `Sigue acoplado y apaga el OAMS de la Gemini para comprobar`, d: `Corta la energía a los propulsores de la Gemini. Comprueba si desaparece la fuerza que impulsa el giro.`,
          ok: `Con el OAMS apagado, desapareció la fuerza que impulsaba el giro. Supiste que la causa estaba en la Gemini, y los dos vehículos se fueron calmando.`,
          ng: `Con el OAMS apagado, el giro cedió. Pero el collar de acoplamiento ya había sufrido mucha tensión.`,
          tl: `Se apaga el OAMS y queda claro que la causa está en la Gemini. El giro se calma aún acoplados.` },
        { l: `Reactiva el Agena y frena el giro con los dos`, d: `Usa también el control de actitud del Agena y anula el giro con ambos vehículos.`,
          ok: `El giro cedió por un momento. Pero la causa sigue ahí y el combustible no deja de bajar.`,
          ng: `Los dos sistemas de control lucharon entre sí, y el giro se volvió aún más errático.`,
          tl: `La tripulación reactiva los controles del Agena para forzar el fin del giro y se queda sin combustible.` }
      ],
      hist: `Temiendo que el giro destrozara la nave, Armstrong y Scott se desacoplaron del Agena. Pero la Gemini quedó más liviana y el giro se aceleró todavía más.`,
      lesson: `Antes de alejarte de un peligro, asegúrate de saber dónde está el peligro. A veces la pista está en lo rápido que baja un indicador.`,
      histTl: `Se desacopló del Agena. El giro se aceleró aún más.`
    },
    {
      clock: `Justo después del desacoplamiento`,
      title: `Una vuelta por segundo`,
      sit: `La Gemini gira ahora a casi una vuelta por segundo. Se te nubla la vista y los instrumentos se vuelven imposibles de leer. Si esto sigue, podrías perder el conocimiento. Se ha recuperado el contacto con un barco de rastreo, y Scott informa: “Tenemos problemas serios aquí”. La herramienta a tu alcance es el RCS (sistema de control de reentrada), pensado para la reentrada. Pero según las reglas, una vez usado el RCS, la misión debe terminar y la tripulación debe volver cuanto antes.`,
      rep: [
        { f: `Indicador de giro`, t: `El giro está cerca de una vuelta por segundo. Todavía se acelera.` },
        { f: `RCS`, t: `Los dos anillos de propulsores de reentrada aún no se han usado. Tienen el combustible completo.` },
        { f: `Supuestos de entrenamiento`, t: `Aunque un propulsor se quede atascado, el resto del OAMS puede contrarrestarlo. Sigan trabajando el mando manual y podrán detenerlo.`, why: `El propulsor n.º 8 atascado seguía encendido, y quedaba poco combustible OAMS. El giro había llegado a casi una vuelta por segundo, más allá del punto en que el mando manual podía contrarrestarlo.` }
      ],
      inv: `Revisaste el indicador de combustible OAMS. Queda muy poco, y el giro no disminuye ni con el mando manual al máximo. Es demasiado tarde para detenerlo con el OAMS.`,
      adv: {
        c: `Usa lo seguro mientras ambos sigan conscientes. Está bien renunciar a la misión.`,
        a: `Si encontramos el propulsor averiado, podemos seguir con la misión. Apágalos uno por uno.`,
        d: `Usar el RCS termina la misión según las reglas. La probabilidad esperada de continuarla es mayor si aguantas con el OAMS.`
      },
      flawWhy: `El único objetivo de Laplace era continuar la misión. Dejó fuera la variable más pesada de todas: la posibilidad de que la tripulación perdiera el conocimiento.`,
      opt: [
        { l: `Apaga el OAMS y detén el giro con el RCS`, d: `Corta la energía al OAMS y enciende los propulsores de reentrada del RCS. Acepta que la misión terminará.`,
          ok: `Con el RCS encendido, el giro fue disminuyendo poco a poco hasta detenerse. Al probar los propulsores del OAMS uno por uno, descubriste que el n.º 8 se había quedado encendido.`,
          ng: `El giro se detuvo. Pero gastaste gran parte del combustible del RCS.` },
        { l: `Aguanta con los controles del OAMS`, d: `Usar el RCS pone fin a la misión. Sigue combatiendo el giro con el OAMS.`,
          ok: `El giro disminuyó un poco. Pero el combustible OAMS casi se ha agotado.`,
          ng: `Todo se oscurece. Ya no ves los interruptores que tienes delante.`,
          tl: `Aguantando con el OAMS, el giro se acelera y la tripulación casi pierde el conocimiento.` },
        { l: `Apaga los propulsores uno a uno para hallar el averiado`, d: `Averigua qué propulsor se ha quedado encendido y apaga solo ese.`,
          ok: `Por suerte, encontraste pronto el propulsor n.º 8. Detuviste el giro sin usar el RCS.`,
          ng: `Mientras buscabas el interruptor, el giro se aceleró aún más y empezaste a perder el conocimiento.`,
          tl: `La tripulación busca el propulsor averiado mientras gira y pierde un tiempo precioso.` }
      ],
      hist: `Armstrong apagó el OAMS y encendió los propulsores de reentrada del RCS para detener el giro. Luego probó uno por uno los propulsores del OAMS y descubrió que el n.º 8 no había dejado de encenderse. Se dice que, en el punto más rápido del giro, ambos estuvieron a punto de perder el conocimiento.`,
      lesson: `Usar la herramienta que salva vidas puede costarte otro objetivo. Aun así, mantén las prioridades en el orden correcto.`,
      histTl: `Detuvo el giro con el RCS y halló el propulsor n.º 8 averiado`
    },
    {
      clock: `Después de detenerse el giro`,
      title: `Regreso anticipado`,
      sit: `El giro se ha detenido. Pero se ha gastado buena parte del combustible del RCS. Las reglas de la misión dicen que, una vez usado el RCS, la tripulación debe regresar cuanto antes. El plan era un vuelo de tres días, con una caminata espacial de Scott aún pendiente. Si bajas ahora, amerizarás en la zona de recuperación de reserva del Pacífico occidental, no en la zona principal del Atlántico.`,
      rep: [
        { f: `Control de Misión`, t: `Confirmamos que se ha usado el RCS. Según las reglas, estamos preparando un regreso anticipado.` },
        { f: `Fuerzas de recuperación`, t: `Podemos enviar barcos y aviones a la zona de reserva del Pacífico occidental. Pero tomará más tiempo que en la zona principal.` },
        { f: `Planificador de la caminata`, t: `Aún queda bastante combustible RCS. Vuelen un poco más, hagan la caminata espacial y luego bajen.`, why: `El RCS era la línea de vida para mantener la actitud durante la reentrada. Se había gastado gran parte de su combustible y el OAMS había fallado. Seguir volando sin respaldo podía haber llevado a una reentrada fallida.` }
      ],
      inv: `Revisaste el combustible del RCS con el Control de Misión. Alcanza para la reentrada, pero casi no sobra nada. La causa de la falla del OAMS aún se desconoce.`,
      adv: {
        c: `Para esto exactamente están las reglas. Bajemos ya.`,
        a: `Sabemos dónde está la falla. Sería un desperdicio renunciar a la caminata espacial después de llegar tan lejos.`,
        d: `La recuperación es más fiable en la zona principal. Vuela un poco más y ameriza en el Atlántico para reducir el riesgo de recuperación.`
      },
      flawWhy: `Ares no quería perder los resultados de la misión. Tomó demasiado a la ligera que quedaba poco combustible RCS para la reentrada y que el OAMS seguía averiado.`,
      opt: [
        { l: `Sigue las reglas y baja al Pacífico occidental cuanto antes`, d: `Termina la misión y haz la reentrada hacia la zona de recuperación de reserva.`,
          ok: `La reentrada fue segura. Un avión de rescate sobrevoló la nave flotante y unos nadadores le colocaron un collar de flotación. Unas tres horas después, un destructor recogió a ambos.`,
          ng: `La recuperación tardó mucho, y ambos esperaron meciéndose sobre las olas. Pero los dos estaban a salvo.` },
        { l: `Sigue volando hasta poder bajar al Atlántico`, d: `Apunta a la zona de recuperación principal, donde las fuerzas están listas.`,
          ok: `Amerizaste sin problemas en el Atlántico. Pero seguir volando con una falla a bordo tuvo a tierra en vilo durante horas.`,
          ng: `Al prolongarse el vuelo, el combustible del RCS bajó más. Casi no quedó margen para la reentrada.`,
          tl: `La tripulación descarta la zona de reserva y sigue volando con la falla a bordo.` },
        { l: `Deja apagado el propulsor averiado y haz la caminata espacial`, d: `Sabes qué propulsor falló. Cumple todo lo posible del plan restante.`,
          ok: `La caminata espacial fue corta. Pero el Control de Misión se opuso con firmeza a que se rompieran las reglas.`,
          ng: `La actitud de la nave se desvió durante la caminata. El combustible del RCS bajó hasta apenas alcanzar para la reentrada.`,
          tl: `La tripulación continúa con poco combustible RCS y fuerza la caminata espacial.` }
      ],
      hist: `El Control de Misión decidió un regreso anticipado. Unas 10 horas y 40 minutos después del lanzamiento, la Gemini 8 amerizó en el Pacífico occidental, al este de Okinawa. Unas tres horas después, el destructor USS Leonard F. Mason recogió a ambos. El vuelo previsto de tres días y la caminata espacial se cancelaron.`,
      lesson: `Las reglas son decisiones pensadas en momentos de calma. Justo después del caos es cuando más vale confiar en ellas.`,
      histTl: `Regresó antes según las reglas y amerizó en el Pacífico occidental`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `El rescate de la cueva Tham Luang`,
  sub: `13 atrapados en una cueva inundada`,
  year: `Junio a julio de 2018`,
  place: `Cueva Tham Luang, provincia de Chiang Rai, Tailandia`,
  role: `Comandante de la operación de rescate`,
  roleNote: `En el lugar de Narongsak Osottanakorn, gobernador de Chiang Rai`,
  meters: [`Las 13 vidas`, `Tiempo antes de la lluvia y sin aire`, `Seguridad de los rescatistas`],
  intro: [
    `23 de junio de 2018. Provincia de Chiang Rai, en el norte de Tailandia. La cueva Tham Luang está en las montañas cercanas a la frontera con Myanmar.`,
    `Después del entrenamiento, 12 niños del equipo de fútbol juvenil Jabalíes Salvajes y su entrenador de 25 años entraron en la cueva.`,
    `Mientras estaban dentro, cayó una fuerte lluvia y los pasajes se llenaron de agua. Los 13 ya no pudieron salir.`,
    `Eres el gobernador de Chiang Rai. Las bicicletas y mochilas que quedaron en la entrada son la única señal de que siguen dentro.`
  ],
  endings: [
    { title: `Los 13 vuelven a casa`, text: `Cuando salieron los últimos niños y su entrenador, estallaron los vítores frente a la cueva. Gente venida de todo el mundo devolvió a los 13 a sus familias.` },
    { title: `Un precio alto`, text: `Los niños fueron rescatados. Pero se acumularon demoras y maniobras temerarias, y los rescatistas pagaron un precio alto.` },
    { title: `Fuera de alcance`, text: `No pudiste seguirle el paso al agua y al reloj. El rescate no llegó a todos.` }
  ],
  epilogue: `En la historia real, los 12 niños y su entrenador fueron rescatados en tres días, del 8 al 10 de julio. Era el día 18 desde que habían entrado en la cueva. Se informa que participaron más de 10,000 personas, entre ellas los SEAL de la Armada tailandesa, buzos de muchos países, médicos y voluntarios. Saman Kunan, que murió mientras llevaba tanques de aire, fue honrado como héroe. En 2019 se informó que un SEAL de la Armada tailandesa también murió por una infección que contrajo durante el rescate.`,
  turns: [
    {
      clock: `24 de junio de 2018`,
      title: `La entrada inundada`,
      sit: `La búsqueda comenzó anoche. La cueva mide unos 10 km de largo. Cuanto más se avanza, más se estrecha, con un tramo inundado tras otro. Han entrado equipos de rescate locales y buzos SEAL de la Armada tailandesa, pero el agua está espesa de lodo y los buzos no se ven ni las manos. Sigue lloviendo y el agua sube.`,
      rep: [
        { f: `Equipo de rescate local`, t: `El agua llegó a una cámara grande a poca distancia de la entrada. No podemos ir más lejos.` },
        { f: `Explorador que conoce la cueva`, t: `Muy adentro hay un punto elevado llamado “playa Pattaya”. Si llegaron hasta allí, pueden estar vivos.` },
        { f: `Un vecino de toda la vida`, t: `La lluvia en esta época nunca dura. Esperen unos días y el agua bajará sola.`, why: `La temporada de lluvias en el norte de Tailandia apenas comenzaba, y la lluvia seguía cayendo de forma intermitente. Si los rescatistas hubieran esperado a que el agua bajara sola, la búsqueda nunca habría avanzado.` }
      ],
      inv: `Revisaste el pronóstico del servicio meteorológico. La temporada de lluvias acaba de empezar y se espera que continúen las lluvias fuertes.`,
      adv: {
        c: `Debemos poner todo bajo un solo mando y llamar a expertos en buceo en cuevas de todo el mundo. Si forzamos demasiado, morirán rescatistas.`,
        a: `Cada minuto cuenta. Enviemos a los buzos al fondo con todo lo que tenemos.`,
        d: `En casos anteriores, el agua de las cuevas bajó pocos días después de que paró la lluvia. Lo eficiente es ahorrar recursos y esperar a que baje el nivel.`
      },
      flawWhy: `Laplace aplicó un promedio del pasado: “cuando para la lluvia, el agua baja”. Dejó fuera la condición de este momento: la temporada de lluvias apenas había comenzado.`,
      opt: [
        { l: `Espera a que baje el agua`, d: `Enviar gente al agua turbia es peligroso. Impulsa la búsqueda cuando baje el nivel.`,
          ok: `Los rescatistas se mantuvieron fuera de peligro. Pero el agua no bajó y el tiempo se escurrió.`,
          ng: `La lluvia siguió y el agua subió aún más. La búsqueda volvió a cero.`,
          tl: `Los rescatistas esperan a que baje el agua y la búsqueda se atrasa mucho.` },
        { l: `Unifica el mando y llama expertos de todas partes`, d: `Instala un puesto de mando frente a la cueva y reúne a la marina, el ejército, la provincia y los voluntarios bajo un solo plan. Llama a expertos en buceo en cuevas de Tailandia y del extranjero.`,
          ok: `Además de los SEAL, empezaron a llegar personas y equipos de dentro y fuera de Tailandia. Frente a la cueva se levantó un gran puesto de mando.`,
          ng: `Llegó gente, pero en los primeros días hubo confusión sobre quién haría qué.` },
        { l: `Que los buzos navales sigan en el agua turbia`, d: `Aunque no haya visibilidad, usa a los buzos que tienes para entrar un poco más.`,
          ok: `Los buzos avanzaron poco a poco. Pero en el agua impetuosa estuvieron muchas veces al borde de un accidente.`,
          ng: `Una fuerte corriente empujó de vuelta a los buzos, y uno de ellos estuvo a punto de desaparecer.`,
          tl: `Se obliga a los buzos a avanzar en la inundación y quedan al borde del desastre.` }
      ],
      hist: `El gobernador Narongsak instaló un puesto de mando frente a la cueva y asumió la dirección del rescate. Los SEAL de la Armada tailandesa bucearon hacia el interior, y el gobierno de Tailandia pidió ayuda a otros países. A finales de junio llegaron al lugar buzos de cuevas británicos, un equipo de rescate militar estadounidense y otros.`,
      lesson: `Antes de decidir esperar, comprueba que las razones para esperar sean ciertas. Al inicio de una crisis, reunir personas e información en un solo lugar es lo que genera velocidad.`,
      histTl: `Instaló un puesto de mando en la cueva y pidió ayuda dentro y fuera del país`
    },
    {
      clock: `Fines de junio de 2018`,
      title: `La lucha contra el agua`,
      sit: `Llegaron expertos en buceo en cuevas desde Gran Bretaña. Pero la lluvia continúa, y la distancia que los buzos pueden cubrir crece apenas poco a poco. La única forma de bajar el agua es bombearla fuera de la cueva y reducir la lluvia que entra desde la montaña. En la montaña, además, hay equipos buscando chimeneas que puedan conducir al interior.`,
      rep: [
        { f: `Equipo de drenaje`, t: `Si traemos muchas bombas grandes, el agua bajará lentamente. Pero el agua que saquemos irá a parar a los arrozales río abajo.` },
        { f: `Equipo de búsqueda en la montaña`, t: `Encontramos varias chimeneas en la montaña. Pero no sabemos si alguna conecta con el interior de la cueva.` },
        { f: `Contratista de perforación`, t: `Si perforamos desde la cima de la montaña, podemos llegar a los niños en unos días.`, why: `Nadie sabía todavía dónde estaban los niños. Sobre la cueva había una gruesa masa de roca, y perforar sin conocer la posición ni la profundidad exactas no tenía posibilidad de alcanzarlos en pocos días.` }
      ],
      inv: `Comparaste el plano topográfico de la cueva con la forma de la montaña. Mientras nadie sepa dónde están los niños, no hay manera de decidir dónde perforar.`,
      adv: {
        c: `Hagamos el bombeo, el buceo y la búsqueda a la vez. Y expliquemos con cuidado a la gente río abajo que sus tierras se inundarán.`,
        a: `Bucear es demasiado lento. Traigan maquinaria pesada y perforen directo desde arriba.`,
        d: `El método más probado son los buzos expertos. Lo mejor es concentrar los recursos en el buceo.`
      },
      flawWhy: `Ares dio por sentado el optimismo del contratista. Mientras nadie sabía dónde estaban los niños, ni siquiera se podía decidir dónde perforar.`,
      opt: [
        { l: `Bombea, desvía agua, bucea y busca chimeneas`, d: `Saca agua de la cueva y cambia su curso en la montaña para que entre menos. Los buzos tienden líneas guía cada vez un poco más lejos. Explica la situación a los agricultores río abajo.`,
          ok: `El agua bajó lentamente y los buzos pudieron tender líneas y avanzar. Los agricultores cuyos arrozales se inundaron aceptaron el plan.`,
          ng: `Las bombas no paraban, pero cada lluvia fuerte hacía subir el agua. Aun así, los buzos siguieron avanzando poco a poco.` },
        { l: `Concentra todo en los buzos y llega hasta el fondo`, d: `Pasa a la gente y los equipos del bombeo y la búsqueda al buceo.`,
          ok: `Los buzos llegaron más adentro. Pero el nivel del agua no bajó, y cada inmersión siguió siendo peligrosa.`,
          ng: `El agua subió, y en el extremo de una línea guía, muy adentro, un buzo casi no logró regresar.`,
          tl: `Todos los recursos van al buceo, el agua sigue alta y continúan las inmersiones peligrosas.` },
        { l: `Perfora desde la montaña hasta llegar a ellos`, d: `Sube maquinaria pesada a la montaña y perfora hacia el interior de la cueva.`,
          ok: `La perforación comenzó. Pero todavía nadie sabe dónde están los niños.`,
          ng: `El pozo nunca llegó a la cueva. Mover la maquinaria pesada además frenó las otras tareas.`,
          tl: `Se empieza a perforar antes de saber dónde están los niños y se pierde tiempo.` }
      ],
      hist: `El equipo de rescate sacó agua de la cueva con bombas grandes y trabajó en la montaña para cambiar el curso del agua. Los buzos de cuevas británicos Rick Stanton y John Volanthen avanzaron tendiendo líneas guía por el agua turbia. El agua bombeada inundó arrozales río abajo, y se informa que los agricultores lo aceptaron.`,
      lesson: `Cuando no puedes apostar a una sola jugada, combina las que ganan tiempo con las que avanzan. Explicar las cosas a quienes pagan el costo también es parte de la operación.`,
      histTl: `Bombeó agua y desvió arroyos mientras los buzos tendían líneas cada vez más adentro`
    },
    {
      clock: `2 de julio de 2018`,
      title: `Encontrados`,
      sit: `Por la noche, dos buzos británicos encontraron a los 13 en una repisa de roca a unos 4 km de la entrada. Habían pasado unos diez días desde que entraron en la cueva. Todos estaban vivos. Pero el camino hasta allí atraviesa un tramo inundado tras otro, y hasta los buzos expertos necesitan horas para recorrerlo en un sentido. Los niños no tienen experiencia en buceo y algunos no nadan bien.`,
      rep: [
        { f: `Informe desde el lugar`, t: `Confirmado: los 13 están vivos. Están delgados, pero ninguno parece estar en peligro.` },
        { f: `Equipo médico`, t: `Primero necesitan comida, agua y algo que les dé calor. Debe haber un médico con ellos.` },
        { f: `Evaluación del aire de la cueva`, t: `La cámara es grande. El aire durará meses.`, why: `Más tarde, con las idas y venidas de los rescatistas, el oxígeno de la cámara disminuyó. Se informa que a principios de julio había caído a cerca del 15%.` }
      ],
      inv: `Hiciste llevar equipo para medir el aire de la cámara. Por ahora hay suficiente oxígeno, pero disminuye a medida que entra más gente. Nadie puede asegurar que durará meses.`,
      adv: {
        c: `Sacarlos a la carrera es demasiado peligroso. Sigamos enviando comida y esperemos a la temporada seca, cuando baje el agua.`,
        a: `Sabemos dónde están. Debemos sacarlos ahora mismo, antes de la próxima lluvia.`,
        d: `No tenemos información suficiente. La opción de mayor valor esperado es preparar la espera y el buceo a la vez, mientras medimos las condiciones.`
      },
      flawWhy: `Minerva eligió esperar por una intuición correcta: bucear era peligroso. Pero no vio el peligro de la espera misma. El oxígeno disminuiría y la lluvia haría subir el agua.`,
      opt: [
        { l: `Deja médico y equipo, y prepara todo en paralelo`, d: `Deja a un médico naval y a miembros del equipo con los 13. Lleva comida y medicinas, sigue bombeando y buscando chimeneas, y estudia cómo sacarlos.`,
          ok: `Un médico naval y miembros del equipo se quedaron con los 13. Empezaron a circular cartas entre los niños y sus familias, y los niños volvieron a sonreír.`,
          ng: `Las provisiones llegaron. Pero cada viaje de ida y vuelta a la cámara desgastaba a los buzos.` },
        { l: `Espera meses a que acabe la temporada de lluvias`, d: `Sigue llevando provisiones y espera a la temporada seca, cuando el agua baje sola.`,
          ok: `Los niños tienen provisiones y están tranquilos. Pero el oxígeno de la cámara va disminuyendo.`,
          ng: `La lluvia hizo subir el agua, y hasta las inmersiones para abastecerlos se volvieron peligrosas. El oxígeno sigue bajando.`,
          tl: `Los rescatistas deciden esperar meses a la temporada seca y compiten contra la caída del oxígeno.` },
        { l: `Que los buzos los saquen de inmediato`, d: `Actúa antes de la próxima lluvia, sin esperar los preparativos.`,
          ok: `Salió el primer niño. Pero faltaban herramientas y procedimientos, y los buzos fueron llevados al límite.`,
          ng: `Un niño que entró al agua sin preparación se paralizó a medio camino. Un buzo luchó por traerlo de vuelta.`,
          tl: `Los rescatistas intentan sacar a los niños sin preparación y corren peligro bajo el agua.` }
      ],
      hist: `El 2 de julio, los buzos británicos John Volanthen y Rick Stanton encontraron a los 13. El video del diálogo “¿Cuántos son?” “Trece” dio la vuelta al mundo. Después, un médico de la marina tailandesa y miembros del equipo se quedaron con los niños y les llevaron comida y medicinas. La espera, el buceo y la perforación se estudiaron en paralelo.`,
      lesson: `Encontrarlos no es la meta. Justo cuando sientas alivio, sigue midiendo las condiciones que empeoran con el tiempo, como el oxígeno y el clima.`,
      histTl: `Buzos británicos hallaron a los 13. Un médico y un equipo se quedaron con ellos.`
    },
    {
      clock: `6 de julio de 2018`,
      title: `Una muerte`,
      sit: `Esta madrugada murió Saman Kunan, un exmiembro de los SEAL de la Armada tailandesa. Se informa que perdió el conocimiento bajo el agua cuando regresaba tras llevar tanques de aire al fondo de la cueva. Ahora está claro que incluso un buzo experto puede perder la vida en esta ruta. El oxígeno de la cámara sigue bajando. Los meteorólogos dicen que en unos días volverá a llover con fuerza.`,
      rep: [
        { f: `Servicio meteorológico`, t: `Se espera lluvia fuerte en pocos días. Si llega, el agua volverá a subir.` },
        { f: `Equipo médico`, t: `El oxígeno de la cámara está disminuyendo. Si se quedan mucho más, afectará la salud de los niños.` },
        { f: `Instructor de buceo`, t: `Con unos días de práctica, los niños pueden salir buceando por su cuenta.`, why: `Algunas partes de la ruta eran tan estrechas que los buzos tenían que quitarse los tanques del cuerpo para pasar, y casi no había visibilidad. Para niños sin experiencia, mantener la calma buceando durante horas en aguas oscuras y angostas era extremadamente difícil.` }
      ],
      inv: `Pediste a los buzos que describieran la ruta en detalle. Se suceden pasajes inundados, angostos y sin visibilidad. Dicen que asusta incluso a buzos adultos expertos.`,
      adv: {
        c: `Murió un hombre tan capaz como Saman. No podemos mandar niños por esa ruta. Esperemos.`,
        a: `Si practican, los chicos pueden salir solos. Debemos movernos antes de que llegue la lluvia.`,
        d: `Al combinar el pronóstico de lluvia con la tendencia del oxígeno, la probabilidad de éxito cae cuanto más esperemos. Que los expertos los carguen tiene el mayor valor esperado.`
      },
      flawWhy: `Ares tenía razón en que había que actuar antes de la lluvia. Pero no vio el peligro de que los niños salieran buceando por su cuenta.`,
      opt: [
        { l: `Espera a que termine la temporada de lluvias`, d: `Sigue llevando provisiones y oxígeno, y espera a que baje el agua.`,
          ok: `Los niños resisten. Pero la lluvia se acerca y la carga sobre los buzos que llevan oxígeno no deja de crecer.`,
          ng: `La lluvia fuerte hizo subir el agua. La ruta a la cámara se volvió aún más difícil, y el oxígeno sigue bajando.`,
          tl: `Los rescatistas deciden esperar, pero la lluvia sube el agua y el oxígeno sigue bajando.` },
        { l: `Que buzos expertos escolten a cada niño`, d: `Antes de que llegue la lluvia, haz que un buzo acompañe a cada niño y lo lleve por el agua. Tiende líneas guía y tanques a lo largo de la ruta, y aposta gente en los puntos clave.`,
          ok: `Se tomó la decisión de iniciar el rescate. Los buzos empezaron a colocar tanques y gente en los puntos clave de la ruta.`,
          ng: `El plan quedó fijado. Pero incluso entre los buzos, algunos todavía temían que no todos lo lograran.` },
        { l: `Entrena a los niños y que salgan buceando solos`, d: `Enséñales lo básico del buceo y que los niños salgan buceando ellos mismos, con buzos adelante y atrás.`,
          ok: `Algunos niños aprendieron a bucear. Pero ante los pasajes angostos, muchos se paralizaron de miedo.`,
          ng: `Durante el entrenamiento, un niño entró en pánico y casi se arrancó la máscara. El plan se detuvo.`,
          tl: `Tras un breve entrenamiento, los niños intentan salir buceando solos y corren peligro bajo el agua.` }
      ],
      hist: `La muerte de Saman Kunan causó un profundo dolor en Tailandia y en el mundo. Sopesando el pronóstico de lluvia y la caída del oxígeno, el mando del rescate decidió que los buzos sacarían a los niños. El rescate comenzó el 8 de julio.`,
      lesson: `Un sacrificio valioso muestra el verdadero peligro de una operación. Aun en el duelo, compara con calma el peligro de esperar con el peligro de actuar.`,
      histTl: `Saman Kunan murió en cumplimiento del deber. Se decidió el rescate buceando.`
    },
    {
      clock: `7 de julio de 2018`,
      title: `Cargados mientras duermen`,
      sit: `Richard Harris, un anestesista australiano que además es un buzo de cuevas experimentado, ha examinado a los niños en lo profundo de la cueva. Si un niño entra en pánico en el agua oscura y angosta, el buzo que lo escolta también corre peligro. Lo que idearon el Dr. Harris y los demás fue un plan para anestesiar a los niños, ponerles máscaras que cubren toda la cara y que los buzos los saquen cargados. Nunca se ha hecho antes.`,
      rep: [
        { f: `Equipo médico`, t: `Si están dormidos, no habrá pánico. Pero su respiración podría debilitarse bajo el agua, y habrá que darles más medicamento en el camino.` },
        { f: `SEAL de la Armada`, t: `Miembros tailandeses del equipo están listos en puntos de la ruta para recibir a los niños de manos de los buzos.` },
        { f: `Voces fuera de la cueva`, t: `Los niños están tranquilos. Aun sin anestesia, no entrarán en pánico si alguien los acompaña.`, why: `Estar tranquilo en la cámara era una cosa. Ser llevado durante horas por aguas angostas y sin visibilidad era otra. Quitarse la máscara bajo el agua podía ser mortal.` }
      ],
      inv: `Lo consultaste con los buzos. En los puntos angostos tienen que empujar los tanques por delante para pasar. Si un niño entra en pánico ahí, ni el buzo que lo escolta puede sujetarlo.`,
      adv: {
        c: `Nunca se ha hecho, pero es la única forma de eliminar el peligro del pánico. Saquemos a unos pocos cada día y no forcemos demasiado.`,
        a: `La lluvia está casi encima. Saquemos a todos en un día.`,
        d: `La anestesia conlleva el peligro de que se detenga la respiración. Un método sin fármacos debería tener menor probabilidad de complicaciones.`
      },
      flawWhy: `Laplace solo contó la probabilidad de complicaciones por la anestesia. No incluyó el peligro de que un niño entrara en pánico en aguas sin visibilidad.`,
      opt: [
        { l: `Sácalos sin anestesia, escoltados por buzos`, d: `Mantén despiertos a los niños y que los buzos los guíen de la mano por el agua.`,
          ok: `El primer niño logró salir. Pero entró en pánico y se sacudió en un punto angosto, y el buzo también estuvo a punto de verse en apuros.`,
          ng: `Un niño entró en pánico en un pasaje angosto. El buzo que lo escoltaba apenas pudo sujetarlo y a duras penas regresó.`,
          tl: `Sacan a los niños sin anestesia y uno entra en pánico en un pasaje angosto.` },
        { l: `Anestésialos y sácalos, unos pocos cada día`, d: `Duerme a los niños, ponles máscaras de cara completa y que buzos expertos los lleven. Aposta gente en los puntos clave de la ruta y saca a unos pocos cada día sin forzar demasiado.`,
          ok: `Salieron cuatro el 8 de julio, cuatro el 9 y los últimos cuatro niños y el entrenador el 10. Los 13 fueron rescatados, y al final los buzos y médicos también salieron de la cueva.`,
          ng: `A veces, llevar a los niños tomó más de lo previsto. Aun así, uno por uno, fueron sacados.` },
        { l: `Saca a todos en un solo día`, d: `Antes de que llegue la lluvia, pon a trabajar a todos los buzos y saca a los 13 de una vez.`,
          ok: `Todos salieron en un día. Pero los buzos quedaron agotados y estuvieron muchas veces al borde de un accidente.`,
          ng: `Un buzo que llevaba buceando sin parar se sintió mal a medio camino y quedó atascado junto con el niño que llevaba.`,
          tl: `Los rescatistas intentan sacar a todos en un día, y los buzos exhaustos elevan el riesgo de accidente.` }
      ],
      hist: `A propuesta del Dr. Harris, los niños fueron anestesiados y sacados por los buzos. El rescate se repartió en tres días: cuatro niños el 8 de julio, cuatro el 9 y los últimos cuatro niños y el entrenador el 10. El médico naval y los miembros del equipo que se habían quedado con los niños también salieron a salvo al final.`,
      lesson: `Incluso un plan sin precedentes debe sopesarse frente a los peligros de los demás planes. El método que elimina el mayor peligro puede resultar el más seguro.`,
      histTl: `Sacados bajo anestesia. Los 13 rescatados en tres días.`
    }
  ]
};

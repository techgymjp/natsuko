window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `El Gran Incendio de Londres`,
  sub: `Cuatro días de fuego`,
  year: `Septiembre de 1666`,
  place: `Palacio de Whitehall, Londres, Inglaterra`,
  role: `Rey de Inglaterra`,
  roleNote: `En el lugar de Carlos II. También puedes ceder el mando de la extinción a tu hermano Jacobo, duque de York.`,
  meters: [`Contención de daños`, `Seguridad de la gente`, `Orden y confianza`],
  intro: [
    `Septiembre de 1666. Londres apenas se está recuperando de la Gran Peste del año anterior.`,
    `Dentro de las viejas murallas de la City, las casas de madera y yeso se apiñan a lo largo de callejones estrechos. Tras un verano seco, toda la ciudad está reseca.`,
    `Inglaterra está en guerra con los holandeses y los franceses, y los londinenses desconfían cada vez más de los extranjeros.`,
    `Eres el rey Carlos II. El domingo 2 de septiembre llega la noticia de que se ha declarado un incendio en el este de la City.`
  ],
  endings: [
    { title: `Renacer de las cenizas`, text: `Se perdieron muchos hogares. Pero el fuego fue detenido, y la gente, confiando en la palabra del rey, empezó a levantarse de entre las ruinas.` },
    { title: `Una capital en cenizas`, text: `El fuego por fin se ha apagado. Pero las pérdidas son enormes, y el miedo y la ira de la gente siguen ardiendo por dentro.` },
    { title: `La confianza hecha cenizas`, text: `El fuego arrasó la ciudad hasta los cimientos. En el corazón de los sobrevivientes solo quedó la desconfianza hacia su rey y sus vecinos.` }
  ],
  epilogue: `En la historia real, el incendio se declaró en la madrugada del 2 de septiembre y quedó apagado en su mayor parte hacia el día 6. Ardieron unas 13,000 casas, 87 iglesias parroquiales y la catedral de San Pablo. Se dice que unas 70,000 personas perdieron su hogar. Se registraron muy pocas muertes, pero las de la gente pobre rara vez se anotaban, así que no se conoce la cifra real. Al reconstruir la ciudad, nuevas normas exigieron que las casas fueran de ladrillo o piedra. La catedral de San Pablo se reconstruyó según un diseño de Christopher Wren.`,
  turns: [
    {
      clock: `Domingo 2 de septiembre, por la mañana`,
      title: `El fuego de Pudding Lane`,
      sit: `Hacia la 1 a. m., se declaró un incendio en el local del panadero Thomas Farriner, en Pudding Lane, cerca del Puente de Londres. El alcalde de Londres, sir Thomas Bloodworth, acudió al lugar. Se dice que le restó importancia al fuego y se resistió a derribar casas para frenar su avance. Derribar casas podía implicar pagárselas a sus dueños. Empujado por un fuerte viento del este, el fuego se extiende hacia los almacenes junto al Támesis. Por costumbre, los incendios de la City son tarea del alcalde y de los funcionarios de la City.`,
      rep: [
        { f: `Funcionario de la Marina`, t: `El fuego ha llegado casi hasta el Puente de Londres. Si no se derriban las casas a sotavento para cortarle el paso, no se detendrá.` },
        { f: `Funcionario de la City`, t: `El alcalde dice que no es gran cosa. Deje los asuntos de la City a la City, y estará apagado al mediodía.`, why: `Se dice que el alcalde Bloodworth le restó importancia al fuego. Pero entre casas de madera resecas y con un fuerte viento del este, el incendio ya era demasiado intenso para detenerlo con bombas de mano y cubetas.` },
        { f: `Oficial de la Guardia`, t: `Si envía a la Guardia, pueden ayudar a derribar casas. Pero eso significa pasar por encima de la autoridad de la City.` }
      ],
      inv: `Mandaste a alguien a observar el cielo del este desde un punto alto del palacio. El humo se extiende a lo largo del río, y el fuego ya abarca varias calles. No parece un incendio que vaya a estar apagado al mediodía.`,
      adv: {
        c: `Respeta la autoridad de la City, pero como rey, ordena derribar las casas. Conviene evitar un choque con la City.`,
        a: `No se puede contar con el alcalde. Pon al duque de York y a la Guardia a cargo de combatir el fuego ahora mismo.`,
        d: `Los funcionarios en el lugar esperan que esté apagado al mediodía. No parece necesario que la Corona intervenga.`
      },
      flawWhy: `Laplace tomó el optimismo de los funcionarios como su estimación sin cuestionarlo. Dejó fuera lo que tenía de especial este incendio: una ciudad de casas de madera resecas y un viento fuerte.`,
      opt: [
        { l: `Ordena al alcalde derribar casas y ofrécele soldados`, d: `Envía un mensajero para ordenar en nombre del rey el derribo de las casas. Ofrece soldados de ayuda, pero deja el mando al alcalde.`,
          ok: `La orden del rey llegó al alcalde. Las casas empezaron a caer, pero faltaban manos y el trabajo iba demasiado lento.`,
          ng: `El alcalde se quejó de que la gente no le obedecía. Los derribos no pudieron seguirle el paso al fuego.` },
        { l: `Que tu hermano, el duque de York, tome ya el mando`, d: `Envía a la Guardia y haz que derribe casas en el camino del fuego bajo el mando del duque de York. Pide a los funcionarios de la City que cooperen.`,
          ok: `La Guardia se sumó a los derribos, y el trabajo para cortar el paso al fuego empezó el mismo primer día.`,
          ng: `Los funcionarios de la City resintieron la intromisión real. El mando se partió en dos y hubo confusión en el lugar.`,
          tl: `El duque de York toma el mando el primer día. La Guardia empieza a derribar casas.` },
        { l: `Déjalo en manos de la City y observa desde el palacio`, d: `Un incendio en la City es asunto de la City. Espera informes.`,
          ok: `El fuego seguía ardiendo pasado el mediodía. La Corona solo actuó cuando ya se había extendido mucho.`,
          ng: `De la noche a la mañana, el fuego devoró la parte este de la City. La gente empezó a susurrar: “¿Qué está haciendo el rey?”.`,
          tl: `El rey solo observa la respuesta de la City. El fuego se extiende mucho durante la noche.` }
      ],
      hist: `Carlos II se enteró del incendio por Samuel Pepys, un funcionario de la Marina que acudió al palacio. Por medio de Pepys, el rey ordenó al alcalde derribar casas para detener el fuego y dijo que enviaría soldados. Pero el primer día, la respuesta quedó en manos del alcalde. Se dice que el alcalde se quejó de que la gente no le obedecía, y los derribos no pudieron seguirle el paso al fuego.`,
      lesson: `Proteger territorios y precedentes puede frenar la primera respuesta a una crisis. Que la velocidad del fuego, y no las líneas de autoridad, marque el ritmo.`,
      histTl: `Ordenó al alcalde derribar casas, pero dejó el mando del primer día en manos de la City`
    },
    {
      clock: `Lunes 3 de septiembre`,
      title: `Un solo mando`,
      sit: `El fuego se extendió durante la noche. El aceite, el sebo y la madera de los almacenes junto al Támesis están ardiendo, y el fuerte viento del este arrastra chispas hacia el oeste. El mando del alcalde se ha derrumbado, y las calles están atascadas de gente que intenta sacar sus pertenencias. Has decidido poner a tu hermano Jacobo, duque de York, a cargo de combatir el fuego. La cuestión es cómo detenerlo.`,
      rep: [
        { f: `Oficial de la Guardia`, t: `Las calles están llenas de carretas cargadas de pertenencias. Los hombres que deberían estar derribando casas no pueden llegar al lugar.` },
        { f: `Barquero`, t: `El río está repleto de barcas cargadas con los bienes de la gente. El precio de una barca se ha disparado.` },
        { f: `Portavoz de los propietarios`, t: `¿Quién nos pagará las casas que derriben? El fuego se detendrá justo antes de llegar aquí. Derriben solo las casas que estén a punto de arder.`, why: `El fuego saltaba los callejones estrechos. Los cortafuegos abiertos justo delante de las llamas a menudo eran alcanzados antes de terminar los derribos.` }
      ],
      inv: `Mandaste revisar los lugares donde ayer se derribaron casas. Las chispas habían cruzado los cortafuegos abiertos justo delante de las llamas antes de terminar los derribos.`,
      adv: {
        c: `Derribar hogares hará que quienes viven en ellos nos guarden rencor. Limitémoslo a las casas que estén a punto de arder.`,
        a: `Hay que unificar el mando bajo el duque de York, reunir trabajadores y derribar casas todas a la vez.`,
        d: `Las calles abarrotadas están frenando el trabajo. Si primero sacamos a la gente, el trabajo también irá más rápido.`
      },
      flawWhy: `Minerva puso por delante evitar la ira de los propietarios. No vio el peligro de que los derribos no pudieran seguir la velocidad del fuego.`,
      opt: [
        { l: `Instala puestos contra incendios y reúne trabajadores`, d: `Bajo el mando del duque de York, instala puestos contra incendios por la ciudad. Destina en ellos a cortesanos y funcionarios, y atrae trabajadores con comida y paga para derribar casas.`,
          ok: `El duque de York no dejó de cabalgar de puesto en puesto. Los esfuerzos dispersos de la gente empezaron a unirse.`,
          ng: `Se instalaron los puestos, pero el fuego era tan feroz que saltó un cortafuegos tras otro.` },
        { l: `Derriba solo las casas a punto de arder`, d: `Evita enfurecer a los propietarios y limita el trabajo a las casas que están justo delante del fuego.`,
          ok: `Las quejas de los propietarios se contuvieron. Pero el fuego cruzó una y otra vez los estrechos cortafuegos.`,
          ng: `El fuego llegó antes de terminar los cortafuegos. Ardieron tanto las casas derribadas como las que seguían en pie.`,
          tl: `Los derribos se reducen al mínimo, pero el fuego salta un cortafuegos tras otro.` },
        { l: `Evacúa primero y derriba casas después`, d: `Usa soldados y funcionarios para despejar las calles y sacar a la gente y sus bienes fuera de las murallas.`,
          ok: `Se despejaron los atascos en las calles y muchas personas escaparon a salvo. Pero mientras tanto, el fuego avanzó más al oeste.`,
          ng: `La evacuación avanzó, pero el retraso en los derribos dejó que el fuego cobrara fuerza.`,
          tl: `La evacuación va primero y los derribos se retrasan. El fuego se extiende más al oeste.` }
      ],
      hist: `El 3 de septiembre, Carlos II puso a Jacobo, duque de York, a cargo de combatir el fuego. Se instalaron puestos contra incendios por la ciudad y se reunieron trabajadores. Se dice que el duque recorrió personalmente el lugar. Aun así, el fuego no se detuvo, y ese día ardió la Bolsa Real (Royal Exchange).`,
      lesson: `Cuando el mando está dividido, unifícalo primero. Un sistema que incorpora trabajadores mueve a la gente con más fuerza que las órdenes.`,
      histTl: `El duque de York tomó el mando de la extinción e instaló puestos contra incendios`
    },
    {
      clock: `Martes 4 de septiembre`,
      title: `Pólvora`,
      sit: `El fuego avanza hacia la parte oeste de la City y amenaza con llegar a la catedral de San Pablo. Derribar casas a mano no es lo bastante rápido. Al este, el fuego se acerca a la Torre de Londres, donde se guarda un gran depósito de pólvora. Río abajo en el Támesis, los astilleros de la Marina tienen obreros que saben manejar pólvora.`,
      rep: [
        { f: `Capataz del astillero naval`, t: `Si volamos casas con pólvora, podemos abrir cortafuegos anchos muchas veces más rápido que derribándolas a mano.` },
        { f: `Guarnición de la Torre de Londres`, t: `Si el fuego alcanza el polvorín de la Torre, toda la zona de alrededor volará en pedazos.` },
        { f: `Concejal de la City`, t: `Volar casas destruirá hogares que ni siquiera están ardiendo. El costo de las indemnizaciones sería enorme. Sigan derribándolas a mano, y el fuego pronto se detendrá.`, why: `Ese día, el fuego se intensificó en el oeste de la City, y esa noche ardió la catedral de San Pablo. Derribar casas a mano ya no podía seguir la velocidad del fuego.` }
      ],
      inv: `Hiciste que los obreros del astillero volaran una casa como prueba. Se abrió de golpe un cortafuegos que a mano habría tomado medio día despejar.`,
      adv: {
        c: `Quizá ya no podamos detener el fuego. Deberíamos dedicar todas nuestras fuerzas a sacar a la gente.`,
        a: `Usa la pólvora. Si primero volamos la zona alrededor de la Torre, también protegeremos el polvorín.`,
        d: `Si se calcula el costo de las voladuras y las indemnizaciones, derribar casas a mano da una pérdida menor.`
      },
      flawWhy: `Laplace comparó solo el costo visible de las indemnizaciones. No contó las casas que arderían porque los derribos llegaban demasiado tarde.`,
      opt: [
        { l: `Vuela casas con la pólvora naval y abre anchos cortafuegos`, d: `Trae obreros y pólvora de los astilleros navales y vuela casas alrededor de la Torre de Londres y en el camino del fuego. El rey y el duque de York están en el lugar.`,
          ok: `El fuego no pudo cruzar los anchos espacios abiertos por las explosiones. La Torre de Londres se salvó.`,
          ng: `Las primeras voladuras dejaron espacios demasiado estrechos, y el fuego los cruzó. Aun así, la zona de la Torre resistió.` },
        { l: `Sigue derribando casas a mano`, d: `Mantén el método usado hasta ahora, para no destruir casas que no están ardiendo.`,
          ok: `Los derribos continuaron, pero apenas podían seguirle el paso al fuego.`,
          ng: `El fuego llegó antes de terminar los derribos, y los cortafuegos cayeron uno tras otro.`,
          tl: `No se usa pólvora y siguen los derribos a mano. El fuego continúa hacia el oeste.` },
        { l: `Abandona la ciudad y saca a la gente fuera de las murallas`, d: `Renuncia a detener el fuego y usa soldados y funcionarios para guiar la evacuación.`,
          ok: `Muchas personas escaparon a salvo. Pero sin nadie que lo detuviera, el fuego se adentró en la ciudad.`,
          ng: `Las filas de evacuados cayeron en la confusión, y mientras tanto el fuego llegó a los suburbios del oeste.`,
          tl: `Se abandona la extinción y solo se evacúa. El fuego se extiende más allá de la City.` }
      ],
      hist: `Por esas fechas empezaron a usarse las voladuras con pólvora. Alrededor de la Torre de Londres, obreros de los astilleros navales volaron casas y salvaron el polvorín. Se dice que Carlos II y el duque de York acudieron al lugar, pasaron cubetas de mano en mano y animaron a los trabajadores. Esa noche ardió la catedral de San Pablo. Luego amainó el viento del este, y los cortafuegos empezaron a contener el fuego.`,
      lesson: `Si comparas solo las pérdidas que ves, pasas por alto las de quedarte quieto. Pesa en la misma balanza el dolor de derribar y el dolor de arder.`,
      histTl: `Voló casas con la pólvora de la Marina para abrir cortafuegos`
    },
    {
      clock: `Miércoles 5 de septiembre`,
      title: `La gente en los campos`,
      sit: `El fuego empieza a debilitarse. Pero decenas de miles de personas que perdieron su hogar se hacinan en Moorfields, justo al norte de las murallas, y en los campos más al norte, en Islington y Highgate. No hay suficientes tiendas ni comida. Los hornos de pan y los mercados también se han quemado. Las noches de otoño son frías.`,
      rep: [
        { f: `Juez de paz`, t: `Si hacemos traer comida de los pueblos y aldeas cercanos, podemos abrir mercados fuera de las murallas.` },
        { f: `Párroco`, t: `Las iglesias que sobrevivieron se han ofrecido a guardar las pertenencias de la gente.` },
        { f: `Oficial de la Guardia`, t: `Las multitudes en los campos están a punto de amotinarse. La única forma de contenerlas es rodearlas con soldados.`, why: `La mayoría de la gente en los campos apenas lograba cuidar sus pertenencias y apiñarse. Había miedo e ira, pero en su mayor parte venían de no tener comida ni un lugar donde dormir.` }
      ],
      inv: `Enviaste a alguien a los campos a ver cómo estaban las cosas. La gente está sentada en el suelo, exhausta. Está inquieta porque no tiene comida ni un lugar donde dormir.`,
      adv: {
        c: `Lo que le falta a la gente es comida. Hagamos traer pan de los condados cercanos y abramos mercados.`,
        a: `Una multitud confundida podría ser la chispa del próximo desastre. Pon primero soldados a vigilar y mantén el orden.`,
        d: `Las reservas reales alcanzan para unos días. Repartirlas directamente es la forma más rápida de hacerles llegar comida.`
      },
      opt: [
        { l: `Abre mercados cercanos y haz traer pan`, d: `Haz que los condados cercanos envíen pan y abre mercados provisionales fuera de las murallas. Ordena a otras ciudades que acojan a quienes quedaron sin hogar y les permitan ejercer sus oficios.`,
          ok: `Llegó pan del campo y se formaron filas en los mercados. Los rostros de la gente recobraron algo de calma.`,
          ng: `Llegó la comida, pero el sistema para repartirla no dio abasto, y la gente se peleó por ella en los campos.` },
        { l: `Abre las reservas reales y reparte comida directamente`, d: `Haz que los funcionarios repartan comida de las reservas del palacio a la gente de los campos.`,
          ok: `La gente agradeció la comida del rey. Pero es limitada y no durará mucho.`,
          ng: `Las multitudes se abalanzaron sobre los puntos de reparto y hubo heridos. Quedó la ira por lo que no alcanzó.`,
          tl: `La Corona reparte comida directamente, pero no alcanza y sobreviene el caos.` },
        { l: `Rodea con soldados a las multitudes en los campos`, d: `Para evitar un motín, cerca los campos con soldados y limita las idas y venidas de la gente.`,
          ok: `No hubo motín. Pero en unos campos a los que no llegaba comida, la gente se fue debilitando.`,
          ng: `La ira de la gente rodeada por soldados se desbordó, y estallaron refriegas aquí y allá.`,
          tl: `Los sin hogar quedan cercados por soldados. Se propagan la ira y las enfermedades.` }
      ],
      hist: `El rey ordenó a los condados cercanos enviar pan y abrir mercados fuera de las murallas. También permitió que la gente guardara sus pertenencias en iglesias y otros edificios. Pidió a otras ciudades que acogieran a quienes habían quedado sin hogar y les permitieran ejercer sus oficios. Aun así, muchas personas vivieron mucho tiempo en los campos o en chozas improvisadas.`,
      lesson: `Cuando una gran multitud pasa necesidad, entrega lo que le falta antes de intentar controlarla. La mayor parte de la ira nace de la escasez.`,
      histTl: `Hizo enviar pan desde el campo y abrió mercados provisionales`
    },
    {
      clock: `Miércoles 5 a jueves 6 de septiembre`,
      title: `Rumores`,
      sit: `El fuego está casi apagado. Pero por la ciudad corren rumores: “Los franceses y los holandeses provocaron el incendio”. “Es un complot católico”. Turbas atacan a extranjeros en las calles, y se dice que algunos han estado a punto de morir. Estás por partir hacia Moorfields, donde se han reunido quienes quedaron sin hogar.`,
      rep: [
        { f: `Juez de paz de Westminster`, t: `Las turbas están atacando a extranjeros. Los funcionarios han puesto a algunos bajo custodia para protegerlos.` },
        { f: `Capitán de la milicia`, t: `Sin duda hay una banda de extranjeros que provocó el fuego. Si detenemos a todos los extranjeros de una vez, evitaremos el próximo incendio.`, why: `No se encontraron pruebas de que el incendio fuera provocado. Una investigación posterior del Parlamento tampoco halló pruebas de un complot. Se cree que el fuego empezó por accidente en la panadería.` },
        { f: `Embajada extranjera`, t: `Nuestros comerciantes están encerrados en sus casas, temblando de miedo. Pedimos la protección del rey.` }
      ],
      inv: `Mandaste revisar los interrogatorios de las personas arrestadas como sospechosas de incendiarias. En ningún caso había pruebas. Todas habían estado a punto de ser entregadas a las turbas.`,
      adv: {
        c: `El propio rey debería presentarse ante el pueblo y decirle que no hubo complot. Protejamos a los extranjeros atacados.`,
        a: `Detengamos a todos los extranjeros de una vez. Si hay un culpable, eso evitará el próximo incendio.`,
        d: `Los rumores suelen apagarse en pocos días si se los deja en paz. Si el rey actúa, solo les dará más peso.`
      },
      flawWhy: `Ares trató el “sin duda” del capitán de la milicia como si fuera una prueba. Arrestar a inocentes solo daría a los rumores un sello oficial.`,
      opt: [
        { l: `Preséntate ante los sin hogar y niega el complot`, d: `En Moorfields, di a la multitud que el incendio fue obra de la mano de Dios y no un complot. Promete que el rey los protegerá, y haz que los extranjeros atacados queden bajo protección.`,
          ok: `Las palabras del rey calmaron el ánimo de la multitud. Los ataques contra extranjeros fueron cesando poco a poco.`,
          ng: `Las palabras del rey se escucharon, pero los rumores no desaparecieron. Se habló de complot durante años.` },
        { l: `Detén a todos los extranjeros de una vez`, d: `Para descubrir a los incendiarios, detén e interroga a los extranjeros de la ciudad.`,
          ok: `Las multitudes se calmaron por un tiempo. Pero se encarceló a inocentes y las relaciones con otros países se enfriaron.`,
          ng: `Los arrestos dieron un sello oficial a los rumores, y los ataques en las calles incluso aumentaron.`,
          tl: `Se detiene a todos los extranjeros de una vez. Inocentes van a la cárcel.` },
        { l: `Ignora los rumores y espera a que se apaguen`, d: `El rey guarda silencio y se concentra en la extinción y el suministro de comida.`,
          ok: `Los rumores se fueron desvaneciendo. Pero las heridas de los extranjeros atacados quedaron.`,
          ng: `El silencio se interpretó como que “ocultaban algo”, y los rumores crecieron aún más.`,
          tl: `El rey guarda silencio. Los ataques contra extranjeros continúan.` }
      ],
      hist: `Se dice que el 5 de septiembre Carlos II habló a quienes habían quedado sin hogar en Moorfields y les dijo que el incendio fue obra de la mano de Dios, no un complot. Algunos de los extranjeros atacados fueron puestos bajo custodia por los funcionarios para protegerlos. Aun así, la teoría del complot sobrevivió. Robert Hubert, un relojero francés, confesó haber provocado el fuego y fue ahorcado. Más tarde se descubrió que ni siquiera había llegado a Londres cuando empezó el incendio.`,
      lesson: `Después de una crisis, la gente clama por alguien a quien culpar. No le pongas nombre a una ira que no tiene pruebas detrás. Eso también es tarea de un líder.`,
      histTl: `Habló a los sin hogar en Moorfields y negó la teoría del complot`
    }
  ]
};

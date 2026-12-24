window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Batalla de Okehazama`,
  sub: `Golpear el corazón del ejército`,
  year: `1560`,
  place: `Del castillo de Kiyosu a Okehazama, provincia de Owari`,
  role: `Señor de la guerra de Owari`,
  roleNote: `En el lugar de Oda Nobunaga`,
  meters: [`Fuerza del ejército`, `Moral de los vasallos`, `Conocimiento del enemigo`],
  intro: [
    `Quinto mes de 1560. Imagawa Yoshimoto, señor de Suruga, Tōtōmi y Mikawa, ha entrado en Owari con un gran ejército.`,
    `Nadie conoce el tamaño exacto de su ejército. Las estimaciones van de 20,000 a 40,000. El bando Oda tiene apenas una fracción de eso.`,
    `En el este de Owari, los fuertes de Oda rodean los castillos de Narumi y Ōdaka, en manos de los Imagawa.`,
    `Eres Oda Nobunaga de Owari. En el castillo de Kiyosu, un informe tras otro dice que el ejército Imagawa se acerca.`
  ],
  endings: [
    { title: `La cabeza del general enemigo`, text: `Te presentaron la cabeza de Imagawa Yoshimoto. En inferioridad numérica, apostaste todo al único punto que decidía la batalla, y ganaste.` },
    { title: `Owari apenas resiste`, text: `Owari sobrevivió, por muy poco. Pero el gran ejército Imagawa sigue intacto y la frontera continúa tensa.` },
    { title: `La caída de Owari`, text: `El gran ejército Imagawa se tragó Owari. El nombre del clan Oda queda como una pequeña nota al margen de la historia.` }
  ],
  epilogue: `En la historia real, Imagawa Yoshimoto murió en esta batalla. Matsudaira Motoyasu, que estaba en el castillo de Ōdaka y más tarde sería Tokugawa Ieyasu, regresó al castillo de Okazaki y rompió con los Imagawa. Hacia 1562 formó una alianza con Nobunaga, conocida como la alianza de Kiyosu. El clan Imagawa perdió poder rápidamente después. La batalla de Okehazama hizo ampliamente conocido el nombre de Nobunaga. Los historiadores aún discrepan sobre los detalles de la batalla, sobre todo sobre la ruta que Nobunaga siguió para llegar al cuartel enemigo.`,
  turns: [
    {
      clock: `18 del quinto mes, noche`,
      title: `Noche en el castillo de Kiyosu`,
      sit: `El gran ejército de Imagawa Yoshimoto ha entrado en Owari. Las fuerzas Imagawa ya ocupan posiciones en el castillo de Kutsukake, y se dice que esta noche Matsudaira Motoyasu llevó provisiones al castillo de Ōdaka. Al amanecer, es probable que ataquen los fuertes de Marune y Washizu, que vigilan Ōdaka. El bando Oda puede poner en el campo a unos pocos miles de hombres como máximo. Los principales vasallos, reunidos en el castillo de Kiyosu, te piden que resistas dentro del castillo.`,
      rep: [
        { f: `Vasallo principal`, t: `Si defendemos el castillo de Kiyosu, podemos aguantar un tiempo. El ejército Imagawa es enorme. No tenemos ninguna posibilidad en campo abierto.` },
        { f: `Jefe de exploradores`, t: `Los Imagawa usan los castillos de Narumi y Ōdaka como base. Parece que ya terminaron de meter provisiones en Ōdaka.` },
        { f: `Uno de los vasallos`, t: `Un ejército tan lejos de casa no puede alimentarse. Si defendemos el castillo, volverán a Suruga en unos días.`, why: `Los Imagawa tenían un punto de apoyo dentro de Owari en Narumi y Ōdaka, y ya habían metido provisiones en Ōdaka. Si Nobunaga se hubiera encerrado en su castillo, no había aliado que acudiera en su ayuda. Lo más probable era que quedara aislado a medida que los fuertes cayeran uno por uno.` }
      ],
      inv: `Enviaste exploradores a observar Narumi y Ōdaka. Ambos castillos tienen tropas y provisiones Imagawa, listas para una larga estancia. No hay señales de que algún señor vecino vaya a enviar ayuda.`,
      adv: {
        c: `En inferioridad numérica, lo habitual es defender el castillo. Tarde o temprano los Imagawa se quedarán sin comida y se retirarán.`,
        a: `Salgamos esta noche con todo y enfrentémoslos en la frontera. Si esperamos, los fuertes simplemente caerán.`,
        d: `Nos superan varias veces en número. Nuestras probabilidades son bajas en campo abierto y bajas en un asedio. El mejor valor esperado es ocultar nuestra jugada hasta que el enemigo muestre una debilidad.`
      },
      flawWhy: `Minerva dio por hecho que un ejército lejos de casa se retiraría pronto. En realidad, los Imagawa tenían castillos y provisiones dentro de Owari y podían quedarse mucho tiempo.`,
      opt: [
        { l: `Resistir en el castillo de Kiyosu`, d: `Reforzar las defensas del castillo y esperar a que el ejército Imagawa se retire.`,
          ok: `Las defensas del castillo son sólidas. Pero los hombres de los fuertes empiezan a sentirse abandonados.`,
          ng: `El ejército Imagawa tomó los fuertes uno por uno y empezó a cerrar el cerco sobre Kiyosu. La moral dentro del castillo cae día tras día.`,
          tl: `Nobunaga resiste en Kiyosu. El ejército Imagawa toma uno tras otro los fuertes de Owari.` },
        { l: `No revelar nada y esperar el momento`, d: `Despedir a los vasallos sin decidir nada. Mantenerse listo para actuar en cuanto se aclare el plan enemigo.`,
          ok: `El consejo de guerra terminó en charla trivial. Los principales vasallos se fueron inquietos, pero nada del plan Oda llegó a los Imagawa.`,
          ng: `Los principales vasallos murmuraron: “Cuando la suerte se acaba, hasta el espejo de la sabiduría se empaña”. La inquietud se extiende por el clan.` },
        { l: `Salir esta noche con todo el ejército`, d: `Reunir a todos los hombres posibles y marchar de noche hacia los fuertes fronterizos.`,
          ok: `Los hombres partieron con ánimo, pero las filas se deshicieron en los caminos oscuros. Enfrentarás al gran ejército con soldados cansados.`,
          ng: `Los exploradores Imagawa descubrieron la marcha nocturna. El gran ejército estaba esperando, y perdiste muchos hombres.`,
          tl: `Nobunaga sale de noche. El ejército Imagawa lo espera y le causa graves bajas.` }
      ],
      hist: `Según el Shinchō Kōki, la crónica de la vida de Nobunaga, esa noche Nobunaga no habló de la guerra. Charló de cosas triviales y mandó a sus vasallos a casa. Se dice que los principales vasallos comentaron consternados: “Cuando la suerte se acaba, hasta el espejo de la sabiduría se empaña”. Nadie sabe qué pensaba esa noche Nobunaga sobre defender el castillo o salir a combatir.`,
      lesson: `En inferioridad numérica, oculta tus cartas para poder elegir el momento de actuar. Pero el silencio tiene un precio: la inquietud de quienes te siguen.`,
      histTl: `No reveló ningún plan en el consejo de guerra y mandó a los vasallos a casa`
    },
    {
      clock: `19 del quinto mes, antes del amanecer`,
      title: `Los fuertes bajo ataque`,
      sit: `Antes del amanecer llegan mensajeros de los fuertes de Marune y Washizu. El ataque Imagawa ha comenzado. Las tropas de Matsudaira Motoyasu atacan Marune. De Kiyosu a Atsuta hay unos 12 km, y los fuertes están aún más lejos. Tus vasallos todavía no se han reunido todos en el castillo.`,
      rep: [
        { f: `Mensajero del fuerte de Marune`, t: `El enemigo ataca desde antes del amanecer. Los hombres del fuerte combaten con fiereza.` },
        { f: `Oficial de la guardia del castillo`, t: `Muchos vasallos siguen en sus casas. Tomará tiempo reunirlos a todos.` },
        { f: `Uno de los correos`, t: `Los fuertes son resistentes. Aguantarán por lo menos dos o tres días. No hace falta salir a toda prisa.`, why: `Los fuertes de Marune y Washizu cayeron antes del mediodía del 19. Sakuma Morishige y otros comandantes murieron. Esperar no los habría salvado. Le habría costado a Nobunaga toda oportunidad de atacar.` }
      ],
      inv: `Volviste a interrogar al mensajero. El enemigo supera muchas veces en número a los hombres del fuerte. Su respuesta: el fuerte no aguantará mucho.`,
      adv: {
        c: `No podemos abandonar a los hombres de los fuertes. Enviemos de inmediato una fuerza de socorro.`,
        a: `Si sales tú mismo, los hombres te seguirán. No hay tiempo de esperar a que todos se reúnan.`,
        d: `Cuantos más hombres tengamos, mayores serán nuestras probabilidades. Un informe dice que los fuertes aguantarán dos o tres días. Debemos esperar hasta que todo el ejército esté listo.`
      },
      flawWhy: `Laplace metió en sus cálculos la afirmación sin fundamento de que “los fuertes aguantarán varios días”. Cada momento de espera le entrega la iniciativa al enemigo.`,
      opt: [
        { l: `Salir con pocos y reunir el ejército en Atsuta`, d: `No esperar a todos. Ir primero tú. Fijar Atsuta como punto de reunión y juntar allí a quienes te sigan.`,
          ok: `Danzaste el Atsumori, engulliste de pie un tazón de arroz y saliste a caballo. Cuando llegaste a Atsuta, los hombres iban llegando uno tras otro.`,
          ng: `Saliste, pero los hombres que te siguen tardan en alcanzarte. La espera en Atsuta se alarga.` },
        { l: `Esperar en Kiyosu a todo el ejército`, d: `Partir solo cuando todos se hayan reunido y las filas estén en orden.`,
          ok: `El ejército se reunió, pero era casi mediodía cuando partiste. Los fuertes ya habían caído.`,
          ng: `Mientras esperabas, cayeron ambos fuertes y el ejército Imagawa hizo su siguiente jugada. Se corrió la voz en el clan: “Nuestro señor no se mueve”.`,
          tl: `Nobunaga espera en Kiyosu a su ejército. Los fuertes caen y pierde su oportunidad.` },
        { l: `Enviar a los hombres disponibles al socorro`, d: `Mandar por delante a las tropas que ya están en el castillo para ayudar a defender los fuertes.`,
          ok: `La fuerza de socorro llegó a los fuertes, pero la superioridad enemiga la hizo retroceder.`,
          ng: `La pequeña fuerza de socorro fue rodeada por los Imagawa antes de llegar a los fuertes.`,
          tl: `Nobunaga envía un pequeño socorro a los fuertes. Los Imagawa lo bloquean.` }
      ],
      hist: `Según el Shinchō Kōki, al enterarse de que atacaban los fuertes, Nobunaga danzó un pasaje de la balada Atsumori: “Cincuenta años de vida humana, comparados con el reino de los cielos, no son más que un sueño y una ilusión”. Se puso la armadura, comió de pie y salió a caballo. Se dice que al principio solo lo acompañó un puñado de jinetes. Cuando llegó a Atsuta, subía humo desde la dirección de Marune y Washizu.`,
      lesson: `Esperar a que todos se reúnan no siempre es lo mejor. Si el líder se mueve, otros lo seguirán. Si fijas un punto de reunión, puedes tener rapidez y números.`,
      histTl: `Danzó el Atsumori y salió. Reunió el ejército en Atsuta.`
    },
    {
      clock: `19 del quinto mes, por la mañana`,
      title: `El fuerte de Zenshōji`,
      sit: `Desde Atsuta pasaste por el fuerte de Tange y entraste en el fuerte de Zenshōji, frente al castillo de Narumi. Llegó la noticia de que Marune y Washizu han caído. Los hombres que te siguieron se reúnen en Zenshōji. El castillo de Narumi, justo enfrente, está en manos de tropas Imagawa. Todavía no sabes dónde está la fuerza principal de Imagawa Yoshimoto.`,
      rep: [
        { f: `Jefe de exploradores`, t: `La fuerza principal Imagawa parece haber avanzado al oeste desde el castillo de Kutsukake. No está claro hacia dónde va.` },
        { f: `Comandante del fuerte`, t: `Aquí todavía tenemos menos de 2,000 hombres.` },
        { f: `Uno de los vasallos`, t: `El castillo de Narumi está poco defendido. Un buen empujón y cae.`, why: `El castillo de Narumi lo defendía Okabe Motonobu, un destacado comandante Imagawa. Incluso tras la muerte de Yoshimoto, Okabe no entregó el castillo. Se dice que solo lo cedió a cambio de la cabeza de Yoshimoto. Atacarlo le habría costado a Nobunaga sus pocos hombres al pie de las murallas.` }
      ],
      inv: `Enviaste exploradores a observar el castillo de Narumi. Sus defensas son fuertes, y su comandante es Okabe Motonobu, muy conocido entre los Imagawa.`,
      adv: {
        c: `Mientras seamos pocos, debemos quedarnos aquí y reunir hombres. Enviemos exploradores a buscar la fuerza principal.`,
        a: `El castillo de Narumi está poco defendido. Tomemos el castillo que tenemos enfrente y romperemos el punto de apoyo enemigo.`,
        d: `La variable más importante, la ubicación de la fuerza principal, se desconoce. Primero debemos mejorar la precisión de nuestra información.`
      },
      flawWhy: `Ares se tragó un informe sin verificar de que Narumi estaba “poco defendido”. Si tus pocos hombres se gastan en un asedio, no quedará nada para combatir a la fuerza principal.`,
      opt: [
        { l: `Atacar el castillo de Narumi`, d: `Tomar el castillo Imagawa que tienes enfrente y romper el punto de apoyo enemigo.`,
          ok: `Rompiste las defensas exteriores, pero el castillo no cayó. Tus hombres están agotados.`,
          ng: `Muchos hombres cayeron bajo los disparos desde el castillo. Ya no quedan fuerzas para buscar a la fuerza principal Imagawa.`,
          tl: `Nobunaga ataca Narumi, no logra tomarlo y su ejército queda desgastado.` },
        { l: `Reunir hombres en Zenshōji y explorar`, d: `Juntar hombres en el fuerte para aumentar tus números. A la vez, enviar exploradores a buscar la fuerza principal Imagawa.`,
          ok: `Los hombres se reunieron en el fuerte de Zenshōji. Los exploradores empezaron a informar que la fuerza principal Imagawa parecía dirigirse a Okehazama.`,
          ng: `Los hombres se reunieron, pero los informes de los exploradores se contradicen. Aún no puedes ubicar la fuerza principal.` },
        { l: `Volver a Kiyosu y defender el castillo`, d: `Los fuertes han caído. No arriesgarse. Llevar a los hombres de vuelta a Kiyosu.`,
          ok: `Los hombres volvieron sanos y salvos a Kiyosu. Pero un ánimo sombrío pesa sobre los vasallos que perdieron los fuertes.`,
          ng: `En el camino de regreso corrió por Owari el rumor: “Nobunaga huyó”. Algunos empiezan a pensar en cambiar de bando.`,
          tl: `Nobunaga regresa a Kiyosu. Los señores locales de Owari empiezan a vacilar.` }
      ],
      hist: `Nobunaga fue de Atsuta, pasando por el fuerte de Tange, al fuerte de Zenshōji y allí reunió su ejército. El Shinchō Kōki registra que en ese momento tenía menos de 2,000 hombres. Ambos fuertes ya habían caído, y Sakuma Morishige y otros comandantes habían muerto.`,
      lesson: `Antes de agarrar el premio que tienes enfrente, verifica dónde está tu verdadero objetivo. Guarda tu fuerza limitada para el único punto que más importa.`,
      histTl: `Reunió el ejército en el fuerte de Zenshōji`
    },
    {
      clock: `19 del quinto mes, hacia el mediodía`,
      title: `Al fuerte de Nakajima`,
      sit: `Sassa Masatsugu y Senshū Suetada atacaron la vanguardia Imagawa con unos 300 hombres. Fueron rechazados, y llegó la noticia de que ambos murieron. Piensas avanzar hasta el fuerte de Nakajima. Tus principales vasallos dicen: “El camino a Nakajima es un solo sendero entre arrozales profundos. El enemigo verá lo pocos que somos”. Han sujetado las riendas de tu caballo para detenerte.`,
      rep: [
        { f: `Vasallo principal`, t: `El camino al fuerte de Nakajima es un solo sendero entre arrozales profundos. Si avanzamos, el enemigo verá lo pocos hombres que tenemos.` },
        { f: `Jefe de exploradores`, t: `La fuerza principal Imagawa parece haberse detenido cerca de Okehazama-yama.` },
        { f: `Soldado que huyó de regreso`, t: `¡Las tropas Imagawa que mataron al señor Sassa vienen contra nosotros con todo su ejército!`, why: `Sassa y Senshū murieron a manos de parte de la vanguardia Imagawa. Se dice que la fuerza principal Imagawa permanecía entonces cerca de Okehazama-yama. Para los soldados derrotados, el enemigo siempre parece más grande de lo que es.` }
      ],
      inv: `Enviaste otro explorador a comprobarlo. No hay ningún gran ejército viniendo sobre ti. La fuerza principal Imagawa parece seguir cerca de Okehazama-yama.`,
      adv: {
        c: `El señor Sassa y los demás han muerto, y el enemigo se acerca. Debemos retroceder y reagruparnos en Kiyosu.`,
        a: `Cuanto más avancemos, antes llegaremos a la fuerza principal. Si dudamos, la oportunidad se esfumará.`,
        d: `Avanzar a Nakajima tiene una alta probabilidad de revelar nuestros números. Lo racional es esperar aquí hasta tener certeza de la posición de la fuerza principal.`
      },
      flawWhy: `Minerva creyó tal cual el informe de los soldados derrotados. Solo avanzaba parte de la vanguardia. La fuerza principal no se había movido.`,
      opt: [
        { l: `Soltarte de los vasallos y avanzar a Nakajima`, d: `Apartar sus manos, tomar el sendero entre arrozales y entrar en el fuerte de Nakajima. Acortar de golpe la distancia con la fuerza principal.`,
          ok: `Entraste en el fuerte de Nakajima. A los Imagawa no parece importarles que se mueva una fuerza tan pequeña. Ahora estás más cerca de su fuerza principal.`,
          ng: `Los exploradores Imagawa vieron claramente tu columna en el sendero. La vanguardia enemiga dio la vuelta y empezó a atrincherarse.` },
        { l: `Quedarse en Zenshōji y ubicar al enemigo`, d: `Ocultar tus escasos números y esperar a los exploradores. Averiguar dónde está la fuerza principal y cómo se mueve, y golpear de una vez.`,
          ok: `Los exploradores regresaron uno tras otro y quedó claro que la fuerza principal Imagawa descansaba en Okehazama-yama. Puedes elegir tu línea de ataque sin revelar tus números.`,
          ng: `El tiempo se escurrió mientras esperabas. Los hombres se impacientan por no poder avanzar.`,
          tl: `Nobunaga espera a los exploradores en Zenshōji y solo actúa tras ubicar la fuerza principal.` },
        { l: `Retroceder y reagruparse en Kiyosu`, d: `Con Sassa y Senshū muertos, no hay manera de combatir con los hombres que tienes.`,
          ok: `Los hombres volvieron a Kiyosu. Pero con los fuertes y la vanguardia perdidos, un aire de derrota pesa sobre el clan.`,
          ng: `La vanguardia Imagawa te alcanzó en el camino de vuelta. La retaguardia fue destrozada y el resto de los hombres se dispersó.`,
          tl: `Tras la muerte de Sassa y Senshū, Nobunaga retira su ejército.` }
      ],
      hist: `Según el Shinchō Kōki, los principales vasallos sujetaron las riendas de su caballo, pero Nobunaga se soltó y avanzó al fuerte de Nakajima. Después intentó seguir adelante desde Nakajima. Se dice que animó a sus hombres con palabras como: “El enemigo pasó toda la noche acarreando provisiones a Ōdaka y está agotado. Nosotros estamos frescos”. Al final el avance dio resultado, pero también fue una jugada arriesgada que mostró al enemigo lo pocos hombres que tenía.`,
      lesson: `Una jugada audaz que sale bien no era necesariamente la mejor. Al mirar atrás, juzga por separado el resultado y la calidad de la decisión.`,
      histTl: `Se soltó de sus vasallos y avanzó al fuerte de Nakajima`
    },
    {
      clock: `19 del quinto mes, primeras horas de la tarde`,
      title: `El aguacero`,
      sit: `El cielo se oscurece de pronto y empieza a caer una lluvia violenta, como si arrojaran piedras y hielo. Entre la lluvia y el viento, ningún bando ve bien al otro. Los exploradores informan que la fuerza principal de Imagawa Yoshimoto descansa cerca de Okehazama-yama. Tienes menos de 2,000 hombres. Cuando pare la lluvia, el enemigo también podrá verte.`,
      rep: [
        { f: `Jefe de exploradores`, t: `La fuerza principal Imagawa acampó cerca de Okehazama-yama y está descansando. Se les ve relajados.` },
        { f: `Uno de los soldados`, t: `La lluvia les da de frente al enemigo. No deberían poder vernos bien.` },
        { f: `Uno de los vasallos`, t: `La fuerza principal Imagawa ya dejó Okehazama-yama y entró en el castillo de Ōdaka. Si atacamos ahora, no golpearemos nada.`, why: `Se dice que la fuerza principal de Yoshimoto seguía entonces cerca de Okehazama-yama. Si Nobunaga hubiera creído este informe y se hubiera retirado, habría perdido una oportunidad irrepetible.` }
      ],
      inv: `Volviste a enviar exploradores bajo la lluvia. Los estandartes de la fuerza principal Imagawa siguen cerca de Okehazama-yama.`,
      adv: {
        c: `Golpeemos parte de la vanguardia y retirémonos. Conservamos a nuestros hombres y salvamos el honor. Adentrarse hacia su cuartel es demasiado peligroso.`,
        a: `En cuanto pare la lluvia, debemos cargar directo contra el cuartel de Yoshimoto.`,
        d: `Nos superan más de diez a uno. Además, un informe dice que la fuerza principal se trasladó a Ōdaka. Según el valor esperado, retirarse es lo racional.`
      },
      flawWhy: `Laplace comparó solo el tamaño total de los ejércitos. Los hombres que protegían a Yoshimoto en su cuartel de descanso eran muchos menos que todo el ejército. Y el informe de que la fuerza principal se había movido nunca se verificó.`,
      opt: [
        { l: `Cargar contra el cuartel cuando escampe`, d: `Juntar a todos los hombres y, en el instante en que pare la lluvia, atacar el cuartel y nada más.`,
          ok: `Al escampar, tus hombres cargaron. El cuartel Imagawa se derrumbó, y Yoshimoto intentó escapar protegido por unos cientos de hombres. Hattori Koheita lo hirió con su lanza y Mōri Shinsuke le cortó la cabeza.`,
          ng: `La carga llegó al cuartel, pero los hombres que protegen a Yoshimoto combaten con fiereza. Tus soldados van cayendo uno tras otro.` },
        { l: `Golpear parte de la vanguardia y retirarse`, d: `No adentrarse hacia el cuartel. Derrotar al enemigo más cercano y salvar el honor.`,
          ok: `Rompiste parte de la vanguardia y te retiraste. Pero el gran ejército Imagawa sigue intacto.`,
          ng: `Mientras atacabas la vanguardia, paró la lluvia y la fuerza principal Imagawa acudió en su ayuda. Te retiraste tras perder muchos hombres.`,
          tl: `Nobunaga solo golpea la vanguardia Imagawa y se retira. La fuerza principal queda intacta.` },
        { l: `Retirarse y esperar otra oportunidad`, d: `La fuerza principal quizá ya se trasladó a Ōdaka. Usar la lluvia para cubrir la retirada.`,
          ok: `Los hombres regresaron a salvo. Pero el ejército Imagawa se adentró más en Owari y una oportunidad así nunca volvió.`,
          ng: `Tras retirarte, supiste que la fuerza principal seguía en Okehazama-yama. Tus vasallos están muy desanimados.`,
          tl: `Nobunaga se retira al amparo de la lluvia. El ejército Imagawa se adentra más en Owari.` }
      ],
      hist: `Según el Shinchō Kōki, cuando paró la lluvia, Nobunaga tomó él mismo una lanza y atacó con un gran grito. El cuartel Imagawa se derrumbó. Yoshimoto intentó escapar protegido por unos 300 jinetes, pero Hattori Koheita lo hirió con su lanza y Mōri Shinsuke le cortó la cabeza. No está claro qué ruta tomó Nobunaga para llegar al cuartel. La idea de que rodeó la colina para atacar por sorpresa se difundió en estudios de la era Meiji. En años recientes también ha ganado apoyo una interpretación basada en el Shinchō Kōki según la cual atacó de frente, y las opiniones siguen divididas. También se cuenta que Yanada Masatsuna recibió la mayor recompensa por informar dónde estaba la fuerza principal Imagawa, pero eso solo aparece en escritos posteriores.`,
      lesson: `Para vencer a un gran ejército, no combatas contra todo el ejército. Encuentra el único punto que decide la batalla y pon allí toda tu fuerza.`,
      histTl: `Cargó contra el cuartel tras el aguacero y mató a Imagawa Yoshimoto`
    }
  ]
};

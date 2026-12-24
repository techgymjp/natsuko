window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `La rendición sin sangre del castillo de Edo`,
  sub: `Salva de la guerra a una ciudad de un millón`,
  year: `1868`,
  place: `Edo: el castillo de Edo y la residencia de Katsu`,
  role: `Comisionado del ejército del antiguo shogunato`,
  roleNote: `En el lugar de Katsu Kaishū`,
  meters: [`La ciudad y su gente`, `Supervivencia de la casa Tokugawa`, `Margen de negociación`],
  intro: [
    `Enero de 1868. En Toba-Fushimi, al sur de Kioto, el ejército del shogunato fue derrotado por las fuerzas del nuevo gobierno imperial.`,
    `El antiguo shogun, Tokugawa Yoshinobu, dejó el castillo de Osaka y volvió a Edo en un buque de guerra. El nuevo gobierno lo ha declarado “enemigo de la corte” y avanza hacia el este.`,
    `Más de un millón de personas viven en Edo. Si se convierte en campo de batalla, la ciudad arderá.`,
    `Eres Katsu Kaishū, comisionado del ejército del antiguo shogunato. Las fechas siguen el antiguo calendario lunar japonés de la época.`
  ],
  endings: [
    { title: `Una rendición sin sangre`, text: `El castillo de Edo se entregó sin un solo disparo. La ciudad de un millón no ardió, y la casa Tokugawa sobrevivió.` },
    { title: `La ciudad a salvo, la guerra sigue`, text: `La mayor parte de Edo se libró de los combates. Pero antiguos vasallos sin nada que perder siguieron luchando por todo el país durante mucho tiempo.` },
    { title: `Edo en llamas`, text: `Decisión tras decisión, convertiste Edo en un campo de batalla. La ciudad ardió y se perdieron muchas vidas.` }
  ],
  epilogue: `En la historia real, el castillo de Edo se entregó al nuevo gobierno sin combate el día 11 del cuarto mes de 1868. Ese mismo día, Yoshinobu dejó Edo para quedar recluido en Mito. En el quinto mes, el Shōgitai, que se había atrincherado en Ueno, fue derrotado, y la guerra se trasladó al noreste y a Hakodate. Tayasu Kamenosuke, más tarde Tokugawa Iesato, pasó a encabezar la casa Tokugawa, que sobrevivió como un dominio de 700,000 koku en Sunpu. Más tarde ese año, Edo pasó a llamarse Tokio.`,
  turns: [
    {
      clock: `Finales del primer mes, 1868`,
      title: `¿Combatir o someterse?`,
      sit: `Día tras día se celebran consejos en el castillo de Edo. El comisionado de finanzas Oguri Tadamasa y otros proponen enfrentar al ejército imperial en Hakone y atraparlo con la flota del shogunato desde la bahía de Suruga. Se cree que la armada del shogunato es más fuerte que la del nuevo gobierno. Pero Yoshinobu dice que no desea desafiar a la corte, y Oguri ha sido destituido. Acabas de ser nombrado comisionado del ejército. Ahora te toca marcar el rumbo.`,
      rep: [
        { f: `Un oficial de marina`, t: `Con el Kaiyō Maru y los demás, nuestros buques de guerra superan a todo lo que tiene el nuevo gobierno. En el mar no podemos perder.` },
        { f: `Un vasallo de línea dura`, t: `Todos los dominios del este están del lado de los Tokugawa. El ejército imperial es apenas un remiendo de hombres de Satsuma y Chōshū. No puede pasar de Hakone.`, why: `Tras la derrota en Toba-Fushimi, muchos dominios se pasaron al lado del nuevo gobierno. El ejército imperial avanzó por tres caminos, y la mayoría de los dominios en su ruta lo dejaron pasar sin combatir.` },
        { f: `Un intérprete de la legación francesa`, t: `El ministro Léon Roches dice que Francia está dispuesta a ayudar si el shogunato combate.` }
      ],
      inv: `Hiciste vigilar los dominios. La mayoría de los que están a lo largo del Tōkaidō ya se preparan para dejar pasar al ejército imperial. “Todo el este está con nosotros” era solo un deseo.`,
      adv: {
        c: `Si combatimos, Edo y su gente serán los primeros en arder. Mostremos sumisión y abramos camino a las conversaciones.`,
        a: `Los dominios del este están con nosotros y dominamos el mar. Si los enfrentamos en Hakone, todavía podemos ganar.`,
        d: `Al comparar armamentos, el apoyo francés elevaría mucho las probabilidades de victoria del antiguo shogunato.`
      },
      flawWhy: `Ares dio por cierta la afirmación del vasallo de que “todo el este está con nosotros”. En realidad, muchos dominios ya se estaban pasando al nuevo gobierno.`,
      opt: [
        { l: `Aconsejar resistencia total`, d: `El ejército defiende Hakone mientras la flota golpea desde la bahía de Suruga.`,
          ok: `Las defensas de Hakone están en su sitio. Pero el nuevo gobierno lo llama “rebelión de un enemigo de la corte” y acelera sus planes de un ataque total.`,
          ng: `Un dominio tras otro se une al nuevo gobierno, y la línea de Hakone es rebasada por el flanco. La guerra se cierne sobre Edo.`,
          tl: `El antiguo shogunato resiste en Hakone. El Tōkaidō se vuelve un campo de batalla.` },
        { l: `Aconsejar sumisión y buscar negociar`, d: `Dar a conocer la sumisión de Yoshinobu y decir al nuevo gobierno que no combatirá. Luego buscar con quién hablar.`,
          ok: `En el segundo mes, Yoshinobu se trasladó al templo Kan'ei-ji en Ueno y se recluyó. La línea dura hervía de rabia, pero se había abierto un camino al diálogo.`,
          ng: `Has mostrado que no combatirás. Pero el ejército imperial sigue avanzando, y la línea dura te llama cobarde a tus espaldas.` },
        { l: `Contraatacar con apoyo francés`, d: `Aceptar asesores militares y armas de Francia y enfrentar al ejército imperial.`,
          ok: `Tienes las armas. Pero Gran Bretaña se inclina más hacia el nuevo gobierno, y la guerra civil se vuelve una pugna entre potencias extranjeras.`,
          ng: `Al depender de extranjeros, el antiguo shogunato perdió apoyo interno. El nuevo gobierno juró aplastar al “enemigo de la corte que se alió con extranjeros”.`,
          tl: `El antiguo shogunato sigue combatiendo con ayuda francesa. La rivalidad entre Gran Bretaña y Francia se cuela en la guerra civil.` }
      ],
      hist: `Yoshinobu rechazó el llamado a combatir y destituyó a Oguri Tadamasa. También se dice que rechazó la oferta de ayuda del ministro francés Roches. En el segundo mes se trasladó a Kan'ei-ji, en Ueno, y se recluyó en señal de sumisión. Como comisionado del ejército, Katsu se propuso encontrar la manera de negociar con el nuevo gobierno.`,
      lesson: `Al contar a tus aliados, separa la esperanza de los hechos. Cuanto más fuerte diga alguien “todos están con nosotros”, más vale comprobarlo.`,
      histTl: `Yoshinobu eligió la sumisión y se recluyó en Kan'ei-ji`
    },
    {
      clock: `Principios del tercer mes, 1868`,
      title: `Un enviado a Sunpu`,
      sit: `El ejército imperial ha llegado a Sunpu, la actual Shizuoka. Se dice que el ataque total contra Edo está fijado para el día 15. Quien de verdad dirige la campaña en el cuartel general es Saigō Takamori, de Satsuma. Otros enviados han ido antes con súplicas, pero no ha vuelto ninguna respuesta clara. Yamaoka Tetsutarō (Tesshū), uno de los guardias de Yoshinobu, ha pedido que lo envíen a Sunpu. En tu casa tienes bajo custodia a Masumitsu Kyūnosuke, un samurái de Satsuma capturado el año anterior.`,
      rep: [
        { f: `Desde el palacio interior`, t: `La princesa Kazu (Seikan'in-no-miya) también suplica a la corte que permita sobrevivir a la casa Tokugawa.` },
        { f: `Un inspector`, t: `Yamaoka es un excelente espadachín, pero nunca ha negociado nada. Nadie sabe si siquiera podrá cruzar las líneas enemigas hasta Sunpu.` },
        { f: `Un capitán de línea dura`, t: `Saigō no se detendrá hasta tener la cabeza del señor Yoshinobu. A cualquier enviado nuestro simplemente lo matarán.`, why: `Saigō recibió a Yamaoka en Sunpu y le expuso las condiciones de la rendición. Estaba dispuesto a negociar. Negarse a enviar a alguien por ese supuesto habría echado a perder la oportunidad.` }
      ],
      inv: `Hiciste averiguar el ambiente en Sunpu. Algunos en el cuartel general parecen querer tomar Edo sin combatir, si las condiciones son adecuadas. No hay información firme de que Saigō se niegue a hablar.`,
      adv: {
        c: `La determinación de Yamaoka es auténtica. Si Masumitsu, de Satsuma, va con él, le será más fácil cruzar el campamento enemigo.`,
        a: `Si envías a alguien, solo verán nuestra debilidad. Reforcemos las defensas y no les demos motivo para atacar.`,
        d: `Por la fuerza del ejército imperial y la velocidad de su avance, la probabilidad de que las conversaciones prosperen es baja. Los recursos deben ir a la defensa.`
      },
      flawWhy: `Laplace calculó las probabilidades de las conversaciones solo por la diferencia de tropas. Dejó fuera que Saigō también tenía razones para tomar Edo sin combatir.`,
      opt: [
        { l: `Enviar a Yamaoka con carta y a Masumitsu`, d: `Escribir una carta a Saigō y entregársela a Yamaoka. Enviar con él a Masumitsu, de Satsuma, para ayudarlo a cruzar las líneas enemigas.`,
          ok: `El día 9, Yamaoka se reunió con Saigō en Sunpu. Saigō expuso las condiciones de la rendición y mostró disposición a reunirse contigo.`,
          ng: `Yamaoka llegó a Sunpu, pero nada quedó resuelto del todo. Aun así, ahora tienes una vía para llegar directamente a Saigō.` },
        { l: `Enviar una misión formal de altos cargos`, d: `Poner a funcionarios de alto rango al frente y enviarla al cuartel general como misión oficial.`,
          ok: `La misión llegó al cuartel general. Pero el tiempo se fue en cuestiones de protocolo y las condiciones no avanzaron.`,
          ng: `La numerosa misión fue detenida en el camino y perdió días antes de llegar a Sunpu.`,
          tl: `Una misión formal es detenida en el camino y pierde un tiempo precioso.` },
        { l: `No enviar a nadie y reforzar las defensas`, d: `No esperar nada de las conversaciones. Fortificar Edo y ver qué hace el otro bando.`,
          ok: `Las defensas de Edo son más fuertes. Pero el cuartel general empieza a pensar que la sumisión es pura palabra.`,
          ng: `La noticia de las nuevas defensas llegó al nuevo gobierno y endureció su determinación de atacar.`,
          tl: `No se envía a nadie y Edo se fortifica. El nuevo gobierno se decide aún más a atacar.` }
      ],
      hist: `Katsu conoció a Yamaoka y, confiando en su determinación, le entregó una carta para Saigō. Con Masumitsu Kyūnosuke a su lado, Yamaoka atravesó los campamentos del ejército imperial y llegó a Sunpu. Según la tradición, se anunció así: “Yamaoka Tetsutarō, vasallo de Tokugawa Yoshinobu, enemigo de la corte, va a pasar”. El día 9, Yamaoka se reunió con Saigō.`,
      lesson: `La negociación empieza por averiguar si el otro está dispuesto a escuchar. Decidir que “no sirve de nada” es en sí una apuesta.`,
      histTl: `Yamaoka Tesshū se reunió con Saigō en Sunpu`
    },
    {
      clock: `Hacia el día 10 del tercer mes, 1868`,
      title: `Prepararse para el fracaso`,
      sit: `Yamaoka ha regresado. Saigō ha fijado siete condiciones, entre ellas entregar a Yoshinobu al dominio de Bizen, rendir el castillo de Edo y entregar los buques y las armas. Yamaoka sostuvo con firmeza que una condición, entregar a Yoshinobu a otro dominio, jamás podría aceptarse. Saigō accedió a dejarla pendiente y a reunirse contigo. La reunión es el día 13. El ataque está fijado para el 15. Si las conversaciones fracasan, Edo será un campo de batalla dos días después.`,
      rep: [
        { f: `Un jefe de bomberos`, t: `Las brigadas de bomberos de Edo se mueven a la orden de sus jefes. Díganos qué necesita y podemos actuar de inmediato.` },
        { f: `El jefe de los barqueros`, t: `Si reunimos los botes del puerto y de los ríos, podemos llevar a la gente del pueblo al otro lado de la bahía, hasta Bōsō.` },
        { f: `Un vasallo`, t: `El ejército imperial ha prometido no hacer daño a la gente de Edo. No hace falta preocuparse por la ciudad.`, why: `No se había confirmado ninguna promesa así. Un ataque total habría significado combates callejeros e incendios, con graves daños para la población.` }
      ],
      inv: `Hiciste revisar las proclamas del nuevo gobierno. En ningún lado hay promesa de no dañar a la población. El vasallo solo había oído un rumor.`,
      adv: {
        c: `Dicen que el ejército imperial no dañará a la población. Preparar incendios solo pondría a la gente en peligro. Apostemos todo a las conversaciones.`,
        a: `Anunciemos por todo Edo que estamos listos para quemarlo, y que ellos lo sepan. Es la carta más fuerte que podemos jugar.`,
        d: `La probabilidad de que las conversaciones fracasen no es cero. Prepararse para limitar el daño en el peor caso también conviene según el valor esperado.`
      },
      flawWhy: `Minerva confió en una “promesa” que nadie había confirmado. Por preocuparse por las vidas, estaba dispuesta a renunciar al único plan que protegería a la población si las conversaciones fracasaban.`,
      opt: [
        { l: `Preparar en secreto tierra quemada y huida`, d: `Si las conversaciones fracasan, cortar el paso al ejército imperial con fuego y sacar a la población en bote. Sumar en secreto al plan a los jefes de bomberos y barqueros.`,
          ok: `Los preparativos se hicieron sin que nadie lo notara. En la reunión tendrás un último recurso.`,
          ng: `Los preparativos están listos, pero la noticia se filtró a partes de la ciudad y la inquietud se extiende.` },
        { l: `No preparar nada y apostar a las charlas`, d: `Ni incendios ni botes. No dar ningún paso que ponga en riesgo la ciudad.`,
          ok: `La ciudad siguió en calma. Pero llegas a la reunión con pocas cartas.`,
          ng: `El nuevo gobierno vio que al antiguo shogunato no le quedaban opciones. Estás en desventaja antes de que empiecen las conversaciones.`,
          tl: `No hay plan para el fracaso, y Katsu pierde fuerza en las conversaciones.` },
        { l: `Anunciar que se está listo para quemar Edo`, d: `Proclamar por todo Edo que la ciudad arderá si las conversaciones fracasan, para presionar al nuevo gobierno.`,
          ok: `El nuevo gobierno se puso en guardia. Pero la ciudad cayó en el caos y los caminos se llenaron de gente que huía.`,
          ng: `La proclama sumió a la ciudad en el pánico y en la confusión estallaron incendios. El nuevo gobierno acusó al antiguo shogunato de tener a Edo de rehén.`,
          tl: `El antiguo shogunato anuncia que quemará Edo. La ciudad cae en el pánico.` }
      ],
      hist: `Se dice que Katsu preparó un plan por si había un ataque total: prender fuego en el camino del ejército imperial para frenar su avance y poner a salvo a la población en botes. También se dice que habló con el jefe de bomberos Shinmon Tatsugorō y otros. El plan nunca se hizo público ni se usó.`,
      lesson: `Entra en una negociación con un plan de lo que harás si fracasa. Con una alternativa en la mano, no tienes que aceptar condiciones con las que no puedas vivir.`,
      histTl: `Preparó en secreto un plan de tierra quemada y evacuación por si fracasaba el diálogo`
    },
    {
      clock: `Día 14 del tercer mes, 1868`,
      title: `La reunión en la residencia Satsuma`,
      sit: `Ayer te reuniste con Saigō en la residencia del dominio de Satsuma en Edo. Hoy es la segunda reunión. Debes dar tu respuesta a las siete condiciones. Muchos antiguos vasallos dicen que prefieren combatir antes que entregar el castillo y los buques. El ataque está fijado para mañana.`,
      rep: [
        { f: `Fuente cercana a la legación británica`, t: `Se dice que el ministro Harry Parkes se opone firmemente a atacar a un bando que ya se ha sometido. Parece haberle dicho algo así a un enviado del nuevo gobierno.` },
        { f: `Un asistente tuyo en la reunión`, t: `Saigō habló como si aún pudiera haber margen para discutir cómo se tratará al propio señor Yoshinobu.` },
        { f: `Un capitán de línea dura`, t: `Saigō no puede suspender el ataque delante de su ejército. Las conversaciones son una trampa para ganar tiempo. Nuestra única jugada es amenazarlo con el plan de fuego.`, why: `Después de esta reunión, Saigō suspendió el ataque y regresó él mismo a Kioto para discutir las condiciones. Las conversaciones no eran una trampa. Una amenaza podría haber arruinado un acuerdo casi cerrado.` }
      ],
      inv: `Sondeaste a alguien que conoce el interior del cuartel general. Se comenta que están preparados para aplazar el ataque. Nada sugiere una trampa.`,
      adv: {
        c: `No rompamos la sumisión. Pidamos con cortesía solo los puntos que no podemos ceder, como el trato al señor Yoshinobu. Saigō debe de tener sus propias razones para evitar el combate.`,
        a: `Las conversaciones son una trampa. Revelemos el plan de fuego y obliguémoslo a retirar todas las condiciones.`,
        d: `Si aceptamos todas las condiciones, la probabilidad de fracaso cae a cero. Es la opción más segura.`
      },
      flawWhy: `Ares basó su consejo en el informe de que las conversaciones eran una trampa. Saigō ya estaba preparado para suspender el ataque.`,
      opt: [
        { l: `Aceptar las siete condiciones tal cual`, d: `Aceptarlo todo, incluida la entrega de Yoshinobu al dominio de Bizen.`,
          ok: `El ataque se detuvo. Pero cuando los vasallos supieron que su señor sería entregado a otro dominio, se enfurecieron y muchos desertaron.`,
          ng: `Aceptar las condiciones encendió a la línea dura, y estallaron refriegas por todo Edo.`,
          tl: `El antiguo shogunato acepta las siete condiciones. Los vasallos desertan en masa.` },
        { l: `Someterse y pedir clemencia para Yoshinobu`, d: `Mostrar que se está listo para entregar el castillo y las armas. Luego pedir indulgencia, como dejar que Yoshinobu viva recluido en su dominio natal de Mito.`,
          ok: `Saigō suspendió el ataque del día siguiente. Partió hacia Kioto con tu respuesta.`,
          ng: `Saigō aplazó el ataque, pero el manejo de las condiciones depende ahora de las conversaciones en Kioto. El desenlace aún no está claro.` },
        { l: `Revelar el plan de fuego y exigir retiro`, d: `Decirle que estás listo para quemar Edo y obligarlo a retirar todas las condiciones.`,
          ok: `Saigō aplazó el ataque. Pero en el nuevo gobierno crecieron las voces de que no se debe ceder a las amenazas.`,
          ng: `Las conversaciones se rompieron. Empezó el ataque, y se alzaron incendios por todo Edo.`,
          tl: `Katsu amenaza a Saigō con el plan de tierra quemada. El diálogo se derrumba y empieza el ataque.` }
      ],
      hist: `Los días 13 y 14, Katsu y Saigō se reunieron en las residencias de Satsuma en Edo. Se dice que Katsu pidió un trato indulgente, como permitir que Yoshinobu viviera recluido en Mito, y planteó cómo se entregarían el castillo y las armas. Saigō suspendió el ataque del día siguiente y regresó a Kioto para consultar. También se dice que a Saigō le llegó la noticia de que el ministro británico Parkes se oponía al ataque, pero los historiadores debaten cuánto influyó en su decisión.`,
      lesson: `Reduce a un solo punto lo que no puedes ceder y cede en lo demás. Aceptarlo todo y rechazarlo todo arruinan una negociación por igual.`,
      histTl: `Katsu y Saigō se reunieron. Se suspendió el ataque contra Edo.`
    },
    {
      clock: `Principios del cuarto mes, 1868`,
      title: `El día de la entrega`,
      sit: `Tras las conversaciones en Kioto, el nuevo gobierno ha anunciado sus condiciones. Yoshinobu vivirá recluido en Mito. El castillo de Edo se entregará el día 11 del cuarto mes. También se entregarán los buques y las armas. Pero hay rumores de que parte del ejército planea salir del castillo y combatir en otra parte. Enomoto Takeaki, de la marina, se resiste a entregar los buques. Aún no se ha decidido cuántas tierras conservará la casa Tokugawa.`,
      rep: [
        { f: `Un oficial del ejército`, t: `Los soldados que quieren combatir se están juntando en torno a Ōtori Keisuke, el comisionado de infantería.` },
        { f: `Un funcionario de finanzas`, t: `Mientras no se decidan las tierras Tokugawa y el futuro de los vasallos, decenas de miles de antiguos vasallos no tienen de qué vivir. Esa es la raíz de la rabia.` },
        { f: `Un capitán de línea dura`, t: `Denme un mes más antes de la entrega y los convenceré a todos.`, why: `Este capitán no tenía autoridad sobre las demás unidades. De hecho, Ōtori Keisuke y otros sacaron sus tropas de Edo hacia la fecha de la entrega. Un aplazamiento solo le habría dicho al nuevo gobierno que la promesa no se cumpliría.` }
      ],
      inv: `Hiciste vigilar las unidades. Los planes de deserción ya están muy avanzados, mucho más de lo que un capitán podría frenar. Los soldados están furiosos porque no ven futuro para la casa Tokugawa ni para ellos.`,
      adv: {
        c: `Cumplamos la promesa de la entrega y presionemos con fuerza al nuevo gobierno para decidir pronto el futuro de la casa Tokugawa. Si los vasallos ven un camino, su rabia se enfriará.`,
        a: `Entreguemos el castillo como prometimos. Dejemos a la línea dura a su suerte.`,
        d: `Los de línea dura son muchos. Aplazar la entrega hasta convencerlos reduce al mínimo la probabilidad de un choque.`
      },
      flawWhy: `Laplace trató como si fuera un dato la promesa del capitán de que un aplazamiento convencería a todos. Dejó fuera que el aplazamiento costaría la confianza del nuevo gobierno y que no había una manera real de persuadirlos.`,
      opt: [
        { l: `Entregar el castillo y seguir dialogando`, d: `Entregar el castillo el día 11. Seguir intentando persuadir a la línea dura, sin forzarla.`,
          ok: `El castillo de Edo se entregó sin derramar sangre. Pero Ōtori Keisuke y otros salieron de Edo con sus tropas, y la flota de Enomoto conservó casi todos sus barcos. La guerra seguirá en otra parte.`,
          ng: `El castillo se entregó, pero el Shōgitai se juntó en Ueno y quedaron chispas de conflicto dentro de Edo.` },
        { l: `Aplazar la entrega y persuadirlos primero`, d: `Pedir que se posponga la fecha de la entrega hasta convencer a la línea dura.`,
          ok: `Se concedió el aplazamiento, pero la desconfianza del nuevo gobierno creció. La persuasión de la línea dura no avanza.`,
          ng: `El nuevo gobierno vio el aplazamiento como una promesa rota y volvió a preparar un ataque total.`,
          tl: `Katsu pide aplazar la entrega. El nuevo gobierno vuelve a preparar un ataque total.` },
        { l: `Entregar y exigir decidir sobre los Tokugawa`, d: `Cumplir la promesa de la entrega. A la vez, presionar al nuevo gobierno para decidir pronto la supervivencia y las tierras de la casa Tokugawa, y mostrar así a los vasallos cómo seguir viviendo.`,
          ok: `El castillo se entregó sin derramar sangre. Como el futuro de la casa Tokugawa se decidió pronto, menos antiguos vasallos se sumaron a los combates.`,
          ng: `El castillo se entregó, pero el nuevo gobierno no tenía prisa por decidir. Aun así, pronto quedó trazado un camino para que la casa Tokugawa sobreviviera.`,
          tl: `Entregado el castillo, el futuro Tokugawa se decide pronto y menos vasallos toman las armas.` }
      ],
      hist: `El día 11 del cuarto mes, el castillo de Edo se entregó al nuevo gobierno y Yoshinobu partió hacia Mito. Pero hacia la misma época, Ōtori Keisuke y otros sacaron sus tropas de Edo y siguieron combatiendo desde el norte de Kantō hacia el noreste. Enomoto Takeaki no entregó la mayor parte de los buques y más tarde navegó hacia el norte. El Shōgitai, que se había reunido en Ueno, fue atacado por el ejército imperial el día 15 del quinto mes y derrotado en un solo día. Las tierras Tokugawa solo se fijaron formalmente en 700,000 koku en Sunpu más tarde, a finales del quinto mes.`,
      lesson: `Aun cumpliendo una gran promesa, el descontento persiste si quienes quedan atrás no ven su futuro. Un acuerdo solo está completo cuando abarca cómo vivirá la gente después.`,
      histTl: `El castillo de Edo se entregó sin sangre. Parte de la línea dura salió de Edo.`
    }
  ]
};

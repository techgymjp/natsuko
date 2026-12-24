window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: `La batalla de Midway`,
  sub: `La mañana decisiva`,
  year: `Junio de 1942`,
  place: `Pacífico Norte, puente del portaaviones Akagi`,
  role: `Comandante de la Primera Flota Aérea`,
  roleNote: `En el lugar del vicealmirante Chuichi Nagumo`,
  meters: [`Poder de portaaviones`, `Objetivos de la misión`, `Conocimiento del enemigo`],
  intro: [
    `Junio de 1942. Seis meses después de Pearl Harbor, la Armada Imperial Japonesa lleva la ventaja en el Pacífico.`,
    `La Flota Combinada ha trazado un plan para tomar la isla de Midway. El objetivo es atraer a los portaaviones estadounidenses y destruirlos.`,
    `El Kido Butai, una fuerza de ataque de cuatro portaaviones, debe golpear la base de la isla y también atacar a cualquier portaaviones estadounidense que aparezca. Carga con dos objetivos a la vez.`,
    `Eres el comandante de la Primera Flota Aérea. Estás en el puente del buque insignia Akagi. Todas las horas son locales.`
  ],
  endings: [
    { title: `Fuerza preservada`, text: `No se cumplieron los objetivos de la misión. Pero trajiste de vuelta la mayoría de los portaaviones y a las tripulaciones aéreas veteranas. La guerra continúa.` },
    { title: `Un empate costoso`, text: `Sufriste pérdidas graves, pero también golpeaste duro a los estadounidenses. Aun así, no será fácil reemplazar a los veteranos que perdiste.` },
    { title: `La fuerza de portaaviones, destruida`, text: `La fuerza de portaaviones sufrió un golpe demoledor. A partir de este día, el rumbo de la guerra del Pacífico empieza a cambiar.` }
  ],
  epilogue: `En la historia real, la Armada japonesa perdió cuatro portaaviones (Akagi, Kaga, Soryu, Hiryu), un crucero pesado y muchos aviadores y mecánicos veteranos. Los estadounidenses perdieron el portaaviones Yorktown y un destructor. Después de esta batalla, la iniciativa en la guerra del Pacífico pasó a Estados Unidos.`,
  turns: [
    {
      clock: `4 de junio, 4:30 a. m.`,
      title: `La red de búsqueda`,
      sit: `Tienes bajo tu mando cuatro portaaviones (Akagi, Kaga, Hiryu, Soryu) para el ataque a Midway. La primera oleada de ataque, de 108 aviones, ha empezado a despegar. El cuartel general de la Flota Combinada cree que no hay portaaviones estadounidenses cerca de Midway. El plan es enviar un avión de exploración por cada una de las siete líneas de búsqueda. Pero el hidroavión número 4 del crucero pesado Tone está retrasado por una catapulta defectuosa.`,
      rep: [
        { f: `Flota Combinada`, t: `La fuerza de portaaviones estadounidense está cerca de Pearl Harbor y se espera que zarpe después del ataque a Midway.`, why: `Los estadounidenses habían descifrado el código naval japonés, JN-25, y conocían las líneas generales del plan. Tres portaaviones estadounidenses (Enterprise, Hornet, Yorktown) ya esperaban al acecho al noreste de Midway.` },
        { f: `Oficial de estado mayor aéreo`, t: `Cada avión que destinamos a la búsqueda es uno menos para el ataque a Midway.` },
        { f: `Crucero pesado Tone`, t: `El hidroavión número 4 se retrasa unos 30 minutos por fallas en la catapulta.` }
      ],
      inv: `Haces revisar el tráfico de radio del enemigo. Hay más actividad de lo habitual alrededor de Midway y hacia el noreste.`,
      adv: {
        c: `La red de búsqueda es demasiado débil. Aunque nos cueste algo de poder de ataque, debemos confirmar que no hay portaaviones enemigos.`,
        a: `El cuartel general dice que no hay portaaviones enemigos. Debemos volcar todo en el ataque.`,
        d: `El plan vigente está optimizado a partir de operaciones pasadas. El costo de la confusión por cambiarlo es mayor.`
      },
      flawWhy: `Ares trató como un hecho confirmado la creencia del cuartel general de que “no hay portaaviones enemigos”.`,
      opt: [
        { l: `Lanzar siete exploradores según el plan`, d: `Un avión por línea de búsqueda. Esperar a que despegue el número 4 del Tone.`, ok: `Los aviones de exploración parten por sus líneas asignadas. La red es débil, pero tu poder de ataque está intacto.`, ng: `La red de búsqueda era débil, y el sector asignado al retrasado número 4 del Tone quedó sin cubrir.` },
        { l: `Lanzar dos oleadas para cerrar la red`, d: `Tomar unos cuantos aviones de la fuerza de ataque y enviar más tarde una segunda oleada de exploración. Confirmar que no hay portaaviones enemigos.`, ok: `La segunda oleada detectó pronto indicios de una flota estadounidense al noreste.`, ng: `La red era más cerrada, pero las nubes densas retrasaron cualquier avistamiento. Aun así, redujiste las zonas donde el enemigo no estaba.`, tl: `Una búsqueda en dos fases halla pronto a la flota estadounidense` },
        { l: `Recortar la búsqueda y reforzar el ataque`, d: `Dar por hecho que no hay portaaviones enemigos y lanzar todo contra Midway.`, ok: `El golpe a la base de Midway fue más fuerte. Pero el mar a tu alrededor está sin vigilancia.`, ng: `Aviones de ataque estadounidenses aparecieron por el hueco de la búsqueda.`, tl: `Una búsqueda reducida retrasa gravemente el hallazgo de la flota enemiga` }
      ],
      hist: `Nagumo lanzó siete aviones de exploración según el plan. El número 4 del Tone despegó con unos 30 minutos de retraso. La fuerza de portaaviones estadounidense estaba en su sector.`,
      lesson: `Si armas un plan sobre el supuesto de que “el enemigo no debería estar ahí”, prevé una forma de ser el primero en notar si ese supuesto es falso.`,
      histTl: `Despegan siete exploradores. El número 4 del Tone sale unos 30 minutos tarde`
    },
    {
      clock: `4 de junio, 7:00 a. m.`,
      title: `Se necesita un segundo ataque`,
      sit: `El teniente Joichi Tomonaga, líder del ataque a Midway, ha transmitido: “Se necesita un segundo ataque”. Las pistas de la isla aún se pueden usar. Los aviones estadounidenses de la isla siguen atacando. En tus cubiertas, aviones de ataque armados con torpedos y bombas perforantes esperan por si aparecen portaaviones enemigos.`,
      rep: [
        { f: `Tte. Tomonaga, líder del ataque`, t: `“Se necesita un segundo ataque”.` },
        { f: `Vigías`, t: `Torpederos y bombarderos estadounidenses de Midway atacan la flota una y otra vez. Sin impactos hasta ahora.` },
        { f: `Aviones de exploración`, t: `“Hasta ahora no se ha avistado al enemigo en ninguna línea de búsqueda”.`, why: `“No avistado” no significa “no está”. En ese momento, el número 4 del Tone, que despegó tarde, aún no había llegado al extremo de su sector.` }
      ],
      inv: `Revisas la posición de cada avión de exploración. El número 4 del Tone todavía no llega al final de su línea de búsqueda. El noreste simplemente no se ha mirado aún.`,
      adv: {
        c: `No debemos retirar el armamento antibuque hasta que termine la búsqueda. Es nuestra carta de triunfo si aparecen portaaviones enemigos.`,
        a: `Los ataques no cesarán hasta que acabemos con la base de la isla. Rearmemos ya y lancemos un segundo ataque.`,
        d: `Cuando la incertidumbre es alta, dividir la fuerza es la opción sensata según el valor esperado.`
      },
      flawWhy: `Laplace aplicó la regla general de que “dividir reduce el riesgo”. Pero en la guerra de portaaviones, un ataque a la mitad de fuerza no da un golpe decisivo a ninguno de los dos blancos.`,
      opt: [
        { l: `Rearmar la reserva con bombas terrestres`, d: `Dar prioridad a un segundo ataque contra la base de Midway. Rearmar tomará más de una hora.`, ok: `Empezó el rearme en los hangares. Bajo cubierta hay bombas y torpedos por todas partes.`, ng: `A medida que avanzaba el trabajo, la confusión empezó a extenderse por los buques.` },
        { l: `Mantener el armamento antibuque`, d: `No bajar la guardia contra los portaaviones enemigos hasta tener los resultados de la búsqueda.`, ok: `Cuando llegó la noticia de una flota enemiga, la fuerza de ataque estaba lista para despegar de inmediato.`, ng: `Los ataques desde la isla continuaron, pero tu fuerza de ataque antibuque sigue disponible.`, tl: `Se mantiene el armamento antibuque. Listos para responder en cuanto aparezcan portaaviones` },
        { l: `Rearmar solo la mitad`, d: `Prepararse a medias para cada posibilidad.`, ok: `Te preparaste para ambas cosas, pero cada grupo de ataque era demasiado pequeño para pesar.`, ng: `En la confusión del trabajo, ninguno de los dos grupos pudo despegar durante mucho tiempo.`, tl: `La fuerza se divide en dos y ninguno de los ataques es lo bastante fuerte` }
      ],
      hist: `Hacia las 7:15 a. m., Nagumo ordenó rearmar los aviones de ataque de reserva con bombas terrestres.`,
      lesson: `Distingue “no se ha encontrado” de “no está”. Ten siempre claro qué lugares aún no has terminado de revisar.`,
      histTl: `Ordena rearmar los aviones de reserva con bombas terrestres`
    },
    {
      clock: `4 de junio, 7:40 a. m.`,
      title: `Diez buques enemigos`,
      sit: `En pleno rearme llega un informe del número 4 del Tone: “Avistados lo que parecen ser diez buques enemigos”. Se desconocen los tipos. ¿Hay portaaviones o no? El trabajo está a medias. Los hangares son un revoltijo de torpedos desmontados y bombas terrestres.`,
      rep: [
        { f: `Avión número 4 del Tone`, t: `“Avistados lo que parecen ser diez buques enemigos. Marcación 10 grados desde Midway, 240 millas”.` },
        { f: `Oficial de estado mayor aéreo`, t: `Cuesta creer que una flota de diez buques navegue sin un portaaviones.` },
        { f: `Oficial de comunicaciones`, t: `Debe de ser una fuerza de superficie de cruceros y destructores. Si hubiera un portaaviones, lo habrían informado primero.`, why: `Al avión de exploración le costaba identificar los tipos de buque. Unos 40 minutos después corrigió su informe: “un buque que parece ser un portaaviones”. En realidad había tres portaaviones.` }
      ],
      inv: `Ordenas al número 4 del Tone: “Confirme los tipos de buque y mantenga el contacto”. El tiempo sigue corriendo mientras esperas la respuesta.`,
      adv: {
        c: `Debemos actuar como si hubiera un portaaviones. Si nos equivocamos, solo perdemos tiempo. Si acertamos, salvamos la flota.`,
        a: `No debemos dejar que nos desvíe una fuerza de superficie cuyos tipos ni siquiera conocemos. Golpeemos la isla como estaba previsto.`,
        d: `Las decisiones tomadas con muy poca información tienen alta probabilidad de error. Lo racional es esperar más datos.`
      },
      flawWhy: `Laplace dejó fuera del cálculo el costo de esperar. Mientras esperábamos, los aviones de ataque estadounidenses venían en camino.`,
      opt: [
        { l: `Detener todo y volver al armamento antibuque`, d: `Prepararse para el peor caso: que haya un portaaviones. Volver a cargar los torpedos retirados.`, ok: `Empezó la recarga para atacar buques. Tus preparativos apuntan ahora al peor de los casos.`, ng: `El cambio de órdenes sumió los hangares en una confusión aún mayor. Las bombas terrestres retiradas quedaron tiradas en cubierta.` },
        { l: `Seguir rearmando y priorizar Midway`, d: `Ocuparse más tarde de la fuerza sin identificar.`, ok: `Avanzaron los preparativos para atacar Midway. Pero la flota del noreste sigue sin identificar.`, ng: `Pasaste por alto una flota enemiga con portaaviones, y tu fuerza de ataque solo llevaba bombas terrestres.`, tl: `Desestima el informe de la flota enemiga y prioriza otro ataque a Midway` },
        { l: `Esperar a saber los tipos de buque`, d: `Cambiar órdenes una y otra vez con datos inciertos solo genera confusión. Esperar la confirmación.`, ok: `Unos 40 minutos después llegó el informe: “un buque que parece ser un portaaviones”. Pero mientras tanto el trabajo se había detenido.`, ng: `El trabajo se detuvo mientras esperabas, y ninguno de los preparativos avanzó.`, tl: `Espera la confirmación de los tipos de buque. El trabajo se detiene 40 minutos` }
      ],
      hist: `Hacia las 7:45 a. m., Nagumo detuvo el rearme y ordenó preparar un ataque antibuque. Hacia las 8:20 a. m., el número 4 del Tone informó: “El enemigo va acompañado de lo que parece ser un portaaviones en la retaguardia”.`,
      lesson: `Cuando la información está incompleta, prepárate para la posibilidad que más cuesta si te equivocas. Esperar también tiene un costo.`,
      histTl: `Se detiene el rearme. Poco después: “un buque que parece ser un portaaviones”`
    },
    {
      clock: `4 de junio, 8:30 a. m.`,
      title: `¿Ahora o cuando esté listo?`,
      sit: `Ya no hay duda de que hay portaaviones estadounidenses ahí fuera. Sobre tu cabeza, la fuerza que regresa de Midway vuela en círculos, casi sin combustible. Los aviones estadounidenses de la isla siguen atacando, y los cazas que protegen la flota se están quedando sin combustible ni munición. Llega un mensaje del contraalmirante Tamon Yamaguchi desde el Hiryu: “Considero aconsejable lanzar de inmediato la fuerza de ataque”.`,
      sitIf: [
        `Tus preparativos dieron fruto. Una fuerza armada para atacar buques está alineada en cubierta. Pero sobre tu cabeza, la fuerza que regresa de Midway vuela en círculos, casi sin combustible. Los aviones estadounidenses de la isla siguen atacando. Llega un mensaje del contraalmirante Tamon Yamaguchi desde el Hiryu: “Considero aconsejable lanzar de inmediato la fuerza de ataque”.`
      ],
      rep: [
        { f: `Contraalm. Tamon Yamaguchi (Hiryu)`, t: `“Considero aconsejable lanzar de inmediato la fuerza de ataque”.` },
        { f: `Oficial aéreo`, t: `Ahora mismo solo podemos lanzar parte de los bombarderos en picada. Casi no podemos darles escolta de cazas. La recuperación de los aviones que regresan se retrasará, y algunos caerán al mar cuando se les acabe el combustible.` },
        { f: `Oficial de navegación`, t: `Aunque los portaaviones estadounidenses lancen un ataque, todavía está a dos horas.`, why: `Los portaaviones estadounidenses ya habían lanzado. Los grupos de ataque del Hornet y el Enterprise despegaban desde poco después de las 7:00 a. m.` }
      ],
      inv: `Ordenas a los vigías y a los equipos de escucha de radio redoblar la vigilancia. Están llegando varias transmisiones de aviones estadounidenses. Es muy probable que sus portaaviones ya hayan lanzado.`,
      adv: {
        c: `Un ataque sin escolta podría ser aniquilado, como los aviones estadounidenses de esta mañana. Recuperemos primero los aviones y luego golpeemos con toda la fuerza.`,
        a: `El almirante Yamaguchi tiene razón. Si esperamos la formación perfecta, ellos golpearán primero.`,
        d: `El oficial de navegación estima que el ataque enemigo está a dos horas. La mejor jugada es abrir distancia y reorganizarse.`
      },
      flawWhy: `Laplace metió la estimación del oficial de navegación directamente en el cálculo. Nunca verificó la variable más importante: si el enemigo ya había lanzado.`,
      opt: [
        { l: `Recuperar los aviones y atacar con todo`, d: `Recuperar la fuerza que está en el aire y organizar un ataque en regla con escolta de cazas.`, ok: `La recuperación se completa y avanzan los preparativos del ataque. Viras al norte para acercarte a los portaaviones estadounidenses.`, ng: `Poco después de las 10:20 a. m., bombarderos en picada estadounidenses aparecieron por un claro entre las nubes. El Akagi, el Kaga y el Soryu fueron alcanzados uno tras otro y envueltos en llamas.` },
        { l: `Lanzar lo que tienes, ya mismo`, d: `Tomar la iniciativa aun con poca escolta. Aceptar que algunos aviones que regresan caerán al mar.`, ok: `Despegó una fuerza de ataque incompleta. Ahora hay posibilidad de asestar un golpe a los portaaviones estadounidenses.`, ng: `La pequeña fuerza de ataque fue detenida por los cazas estadounidenses. En cubierta, las tripulaciones estaban ocupadas recuperando aviones, y la flota quedó indefensa.`, tl: `Lanza de inmediato un ataque sin escolta` },
        { l: `Retirarse al norte y reagruparse`, d: `Abrir distancia con el enemigo y ganar tiempo para recuperar aviones y reorganizarse.`, ok: `La primera oleada estadounidense golpeó un mar vacío. Pero el calendario de Midway se vino abajo.`, ng: `La retirada llegó demasiado tarde. Los bombarderos en picada estadounidenses sorprendieron a la flota en plena recuperación.`, tl: `Lleva la flota al norte y el calendario de la operación se derrumba` }
      ],
      hist: `Nagumo decidió recuperar primero sus aviones y atacar cuando estuviera listo. Poco después de las 10:20 a. m., bombarderos en picada estadounidenses atacaron el Akagi, el Kaga y el Soryu, y los tres ardían en cuestión de minutos. Esto se conoce como los “cinco minutos fatídicos”, pero investigaciones recientes rechazan que la fuerza de ataque estuviera a punto de despegar. Cualquiera que fuera el camino elegido, sus posibilidades quizá eran escasas.`,
      lesson: `Algunas situaciones tienen buenas razones de ambos lados. Entonces lo que importa no es el resultado, sino si puedes explicar qué diste por sentado y qué pusiste primero.`,
      histTl: `El Akagi, el Kaga y el Soryu arden tras ser alcanzados por bombarderos en picada`
    },
    {
      clock: `4 de junio, 11:00 a. m.`,
      title: `El último portaaviones`,
      sit: `El Akagi, el Kaga y el Soryu están ardiendo. Solo el Hiryu sigue intacto. Has trasladado tu insignia al crucero ligero Nagara. El contraalmirante Yamaguchi transmite desde el Hiryu: “Asumo ahora el mando de las operaciones aéreas”.`,
      sitIf: [
        `Los bombarderos en picada estadounidenses incendiaron algunos de tus portaaviones. Tus decisiones mantuvieron el daño por debajo del balance histórico, pero la flota está muy golpeada. El contraalmirante Yamaguchi transmite desde el Hiryu: “Asumo ahora el mando de las operaciones aéreas”. ¿Contraatacas con los portaaviones que te quedan o te retiras?`
      ],
      rep: [
        { f: `Contraalm. Tamon Yamaguchi`, t: `“Asumo ahora el mando de las operaciones aéreas”.` },
        { f: `Reconocimiento`, t: `Al menos un portaaviones estadounidense. Puede haber otros.` },
        { f: `Oficial de estado mayor de la flota`, t: `A los estadounidenses solo les queda un portaaviones. Un contraataque desde el Hiryu puede igualar el marcador.`, why: `Había tres portaaviones estadounidenses. Los grupos de ataque del Hiryu dañaron gravemente al Yorktown, pero luego el Hiryu se perdió por los ataques del Enterprise y el Hornet.` }
      ],
      inv: `Revisas las declaraciones de los aviadores estadounidenses capturados. Dicen que hay tres portaaviones estadounidenses.`,
      adv: {
        c: `Cualquier pérdida más pondrá en riesgo toda la guerra. Debemos traer de vuelta los buques y hombres que nos quedan.`,
        a: `Solo queda un portaaviones enemigo. Si el Hiryu intercambia golpes con él, quedamos parejos de nuevo.`,
        d: `Nuestra armada tiene ventaja en el combate nocturno. Cerrar de noche con buques de superficie ofrece el mayor valor esperado.`
      },
      flawWhy: `Ares dio por cierto el informe no confirmado de que “solo queda un portaaviones enemigo”. El afán de recuperar lo perdido también le nublaba el juicio.`,
      opt: [
        { l: `Contraatacar con el Hiryu`, d: `Dejar las operaciones aéreas al almirante Yamaguchi y devolver el golpe a los portaaviones estadounidenses con el portaaviones que te queda.`, ok: `La fuerza del Hiryu logró impactos en el Yorktown. Pero los demás portaaviones estadounidenses están intactos, y ahora persiguen al Hiryu.`, ng: `La fuerza del Hiryu dañó al Yorktown. Pero al atardecer, el Hiryu también fue alcanzado por bombarderos en picada e incendiado.` },
        { l: `Ordenar la retirada general`, d: `Traer a casa los buques y hombres restantes.`, ok: `El Hiryu, muchos otros buques y sus aviadores regresaron. Conservar a esos veteranos pesaría mucho en las batallas por venir.`, ng: `Te persiguieron durante la retirada, pero la fuerza principal escapó.`, tl: `Se retira con el Hiryu. Sobrevive la mayoría de los aviadores veteranos` },
        { l: `Buscar combate nocturno de superficie`, d: `Acercarse de noche a los portaaviones estadounidenses y combatir a corta distancia.`, ok: `El mar nocturno no mostró rastro de la flota estadounidense. Habían mantenido la distancia y evitado el combate nocturno.`, ng: `Al amanecer, la flota se había acercado demasiado y quedó expuesta al ataque de la aviación estadounidense.`, tl: `Los buques de superficie cargan en busca de combate nocturno, pero la flota enemiga se aleja` }
      ],
      hist: `Los dos ataques del Hiryu dejaron al Yorktown gravemente dañado. Pero hacia las 5:00 p. m., el Hiryu también fue alcanzado por bombarderos en picada e incendiado. El contraalmirante Yamaguchi se hundió con su buque. Antes del amanecer del día siguiente, el almirante Isoroku Yamamoto, comandante en jefe de la Flota Combinada, canceló la operación.`,
      lesson: `Las decisiones que buscan recuperar las pérdidas suelen agrandarlas. Piensa solo en la mejor jugada siguiente desde donde estás.`,
      histTl: `El Hiryu también arde. Al día siguiente, el almirante Yamamoto cancela la operación`
    }
  ]
};

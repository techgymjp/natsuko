window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `La Armada Invencible`,
  sub: `Diez días en el canal de la Mancha`,
  year: `Julio de 1588`,
  place: `De Plymouth, en el suroeste de Inglaterra, remontando el canal de la Mancha`,
  role: `Lord Gran Almirante de Inglaterra`,
  roleNote: `En el lugar de lord Howard de Effingham (Charles Howard)`,
  meters: [`Fuerza de la flota`, `Seguridad de Inglaterra`, `Vidas y moral de los hombres`],
  intro: [
    `1588. El rey Felipe II de España ha decidido invadir Inglaterra.`,
    `Unos 130 barcos de la Armada, con cerca de 30.000 soldados y marineros a bordo, navegan hacia el norte. El plan es reunirse con el ejército del duque de Parma en Flandes y cruzarlo por el canal de la Mancha.`,
    `La flota inglesa está formada por los buques de guerra de la reina Isabel I y por barcos mercantes reunidos para el combate.`,
    `Eres lord Howard de Effingham, Lord Gran Almirante de Inglaterra. Las fechas siguen el calendario juliano que se usaba entonces en Inglaterra.`
  ],
  endings: [
    { title: `El canal resistió`, text: `La Armada nunca volvió a acercarse a la costa inglesa. No se hundió ni uno solo de tus barcos y ningún soldado enemigo pisó suelo inglés.` },
    { title: `Una defensa por los pelos`, text: `Detuviste la invasión. Pero tu flota quedó maltrecha y buena parte de la Armada se alejó intacta. El miedo a otro ataque persiste.` },
    { title: `Un ejército cruza el canal`, text: `Decisión tras decisión, le entregaste el canal al enemigo. El ejército del duque de Parma se acerca a la costa inglesa.` }
  ],
  epilogue: `En la historia real, la Armada intentó volver a casa rodeando Escocia e Irlanda, y perdió muchos barcos por tormentas y naufragios. Se dice que solo cerca de la mitad de los barcos que zarparon lograron regresar a España, y murieron miles de soldados y marineros. Aparte de los brulotes, Inglaterra no perdió ningún barco en los combates. Pero después de la batalla, muchos marineros ingleses murieron de enfermedad y hambre. Se dice que Howard siguió presionando al gobierno para que tratara mejor a sus hombres.`,
  turns: [
    {
      clock: `19 de julio, por la tarde`,
      title: `En el puerto de Plymouth`,
      sit: `Llega la noticia de que la Armada apareció frente al cabo Lizard, en Cornualles. A lo largo de la costa se encienden almenaras una tras otra. Pero el grueso de la flota inglesa está dentro del puerto de Plymouth. El viento sopla del suroeste directo hacia el puerto, y la marea está en contra. Si te quedas, el enemigo podría encerrarte adentro. Tu vicealmirante, Francis Drake, y los demás capitanes esperan tus órdenes.`,
      rep: [
        { f: `Capitán de un barco explorador`, t: `La flota enemiga es enorme y navega hacia el este en una formación muy cerrada.` },
        { f: `Un práctico del puerto`, t: `Si esta noche sacamos los barcos a espía, tirando de las anclas, podemos salir del puerto aun contra el viento. Pero es un trabajo brutal.` },
        { f: `Un vigía de la costa`, t: `El enemigo viene directo hacia Plymouth. Si salimos, la gran flota nos va a rodear.`, why: `La flota española mantuvo su formación y siguió navegando hacia el este por el canal. Reunirse con el duque de Parma era su máxima prioridad. Si la flota inglesa se hubiera quedado en puerto, habría quedado atrapada a sotavento y habría perdido la oportunidad de perseguir al enemigo por detrás.` }
      ],
      inv: `Mandaste confirmar con otro puesto de vigía. El enemigo no da señales de girar hacia el puerto. Mantiene su formación y avanza hacia el este.`,
      adv: {
        c: `Si esa gran flota nos rodea fuera del puerto, no podemos ganar. Debemos quedarnos aquí y combatir junto a los cañones del puerto.`,
        a: `Hay que salir esta noche y ganarles el barlovento. Si nos ponemos detrás de ellos, los atacantes seremos nosotros.`,
        d: `El enemigo supera en número a nuestra flota principal. Unirnos primero a la escuadra del este da una mayor probabilidad de victoria.`
      },
      flawWhy: `Minerva creyó el informe del vigía de que el enemigo cargaría contra el puerto. En realidad, el enemigo navegaba hacia el este. Quedarse en puerto le habría costado a la flota su posición de combate.`,
      opt: [
        { l: `Quedarse y defender con los cañones del puerto`, d: `Recibir al enemigo dentro de la bahía, bajo la protección de los cañones del puerto.`,
          ok: `El enemigo nunca llegó. Navegó hacia el este en formación y tu flota quedó muy rezagada.`,
          ng: `Mientras seguías atrapado a sotavento en el puerto, el enemigo se adentró en el canal. No hay forma de alcanzarlo.`,
          tl: `La flota inglesa se queda en Plymouth. La Armada navega hacia el este sin oposición.` },
        { l: `Zarpar esta noche y ganar el barlovento`, d: `Sacar los barcos del puerto durante toda la noche. Virar en alta mar y aparecer detrás del enemigo, a barlovento.`,
          ok: `Para la mañana del 21, casi toda la flota estaba a barlovento del enemigo. Ahora era tu flota la que perseguía.`,
          ng: `A algunos barcos les costó salir del puerto. Aun así, el grueso de la flota logró ponerse detrás del enemigo.` },
        { l: `Replegarse al este y unirse a la otra escuadra`, d: `Unirse a la escuadra que vigila el estrecho de Dover y luego combatir con todas las fuerzas.`,
          ok: `Tienes todas tus fuerzas reunidas. Pero le entregaste al enemigo la mitad occidental del canal.`,
          ng: `Al correr hacia el este, quedaste delante del enemigo. Te quitó el viento y quedaste en mala posición para combatir.`,
          tl: `La flota inglesa se repliega al este. La Armada avanza libremente por el oeste del canal.` }
      ],
      hist: `Los barcos de Howard y Drake fueron sacados del puerto a espía durante la noche del 19 y el día siguiente. Tras un amplio giro en alta mar, para la mañana del 21 estaban a barlovento del enemigo. Una famosa anécdota cuenta que, cuando avistaron al enemigo, Drake terminó su partida de bolos antes de zarpar. Pero la historia se difundió mucho después y nadie sabe si es cierta.`,
      lesson: `Cuando te enteres de lo que hace el enemigo, piensa en lo que significa para tu propia posición. Elegir lo seguro puede implicar renunciar justo al terreno que necesitas para combatir.`,
      histTl: `Salió del puerto de noche y ganó el barlovento al enemigo`
    },
    {
      clock: `23 de julio, frente a Portland Bill`,
      title: `¿Acercarse o mantener distancia?`,
      sit: `Se combate en el canal desde el 21. El enemigo no rompe su formación cerrada en forma de media luna. Los grandes barcos españoles tienen el casco muy alto y llevan muchos soldados. Si se llega al abordaje, ellos tienen ventaja. Tus barcos son más pequeños y rápidos, y pueden disparar sus cañones desde lejos. Pero a larga distancia, tus cañones no han hecho daño suficiente para hundir nada. Además, la munición escasea.`,
      rep: [
        { f: `Maestro artillero`, t: `A esta distancia las balas los alcanzan, pero no atraviesan esos cascos tan gruesos. Hay que acercarse para que sirvan.` },
        { f: `Uno de los hombres de Drake`, t: `Entre la noche del 21 y la mañana siguiente capturamos el Rosario, un gran barco español que se quedó atrás de la línea. También nos quedamos con la pólvora que llevaba.` },
        { f: `Capitán de una partida de abordaje`, t: `Los barcos españoles son lentos y sus soldados están débiles por el mareo. Si los abordamos, son presa fácil.`, why: `Los grandes barcos españoles llevaban gran cantidad de soldados acostumbrados a combatir en tierra. El abordaje era justo el tipo de combate que mejor dominaban los españoles.` }
      ],
      inv: `Interrogaste a la tripulación del Rosario capturado. Dicen que cada uno de los grandes barcos lleva cientos de soldados. En un abordaje estarías en desventaja.`,
      adv: {
        c: `Casi no nos queda munición. Retirémonos por ahora y esperemos suministros antes de volver a combatir.`,
        a: `El enemigo está débil. Acerquémonos ya, abordémoslos y tomemos su buque insignia.`,
        d: `Mantener la distancia minimiza las pérdidas esperadas. Si atacamos solo a los barcos que se salen de la línea, podemos reducir su número poco a poco.`
      },
      flawWhy: `Ares tomó al pie de la letra el informe de que «sus soldados están débiles». En las cubiertas españolas, multitudes de soldados esperaban un abordaje.`,
      opt: [
        { l: `Acercarse rápido y abordar`, d: `Aferrar los barcos y lanzarse al abordaje para capturar los grandes barcos enemigos.`,
          ok: `Tomaste un barco, pero muchos de los hombres que abordaron murieron o quedaron heridos. Aprendiste por las malas cuántos soldados llevaban.`,
          ng: `Los soldados enemigos contraatacaron y saltaron a tu barco. El barco fue capturado.`,
          tl: `La flota inglesa intenta abordar y pierde barcos a manos de los españoles.` },
        { l: `Mantener distancia y cazar rezagados`, d: `Usar tu velocidad para quedar fuera de su alcance y concentrar el fuego en los barcos que se salgan de la línea.`,
          ok: `No has sufrido pérdidas graves. La formación enemiga se mantiene, pero la invasión pierde impulso.`,
          ng: `La formación enemiga es sólida y tus cañones hacen poco. Tu munición escasea aún más.` },
        { l: `Retirarse y esperar munición`, d: `Dejar de combatir y esperar a que llegue pólvora y balas desde tierra.`,
          ok: `Repusiste la munición. Pero mientras tanto, el enemigo avanzó mucho por el canal.`,
          ng: `Los suministros se retrasaron y casi pierdes de vista al enemigo. Crece el temor de que desembarque frente a la isla de Wight.`,
          tl: `La flota inglesa deja la persecución. La Armada llega a la isla de Wight sin oposición.` }
      ],
      hist: `La flota inglesa combatió frente a Plymouth el 21, frente a Portland Bill el 23 y frente a la isla de Wight el 25. Siguió combatiendo a distancia con sus cañones. No pudo hundir los grandes barcos enemigos, pero mantuvo una presión constante sobre su formación. La noche del 21, Drake, que debía encabezar la persecución, abandonó su puesto, y a la mañana siguiente capturó el Rosario, que se había quedado atrás.`,
      lesson: `No combatas en el terreno que tu rival mejor conoce. Mantén la distancia en la que tus propias fortalezas funcionan.`,
      histTl: `Mantuvo la presión sobre el enemigo con fuego de cañón a distancia`
    },
    {
      clock: `28 de julio, noche, frente a Calais`,
      title: `Brulotes`,
      sit: `El 27, la Armada echó anclas frente a Calais, en Francia. Parece estar esperando ahí al ejército del duque de Parma. Si los hombres de Parma terminan de embarcar y se hacen a la mar, cruzarán el canal. La flota enemiga está fondeada y muy apiñada. Esta noche el viento y la marea corren desde tu posición hacia el enemigo.`,
      rep: [
        { f: `Drake`, t: `Llenemos unos barcos viejos de cosas que ardan, prendámosles fuego y dejemos que vayan a la deriva hacia ellos. Yo pongo uno de mis propios barcos.` },
        { f: `Noticias de Holanda`, t: `Una flota de pequeñas embarcaciones holandesas vigila los bajíos de Flandes y bloquea la salida de los barcos de Parma.` },
        { f: `Un espía`, t: `La flota española ha alineado botes contra los brulotes. Remolcarán a todos y cada uno. Enviarlos no sirve de nada.`, why: `Los españoles sí intentaron remolcar algunos brulotes con botes, pero no pudieron detenerlos todos. Más importante aún, la flota temía tanto a los brulotes que los barcos cortaron sus cables de ancla y se dispersaron. El verdadero poder de los brulotes no estaba tanto en quemar barcos como en romper la formación.` }
      ],
      inv: `Enviaste un bote a vigilar al enemigo. Sí tienen botes de guardia, pero no muchos. También se dice que los soldados españoles, que recuerdan los barcos explosivos de Amberes de hace unos años, les tienen pavor a los brulotes.`,
      adv: {
        c: `Los brulotes no ponen en riesgo a ninguno de nuestros hombres. No debemos desperdiciar el viento de esta noche.`,
        a: `Están anclados. Es el momento de cargar con todos los barcos y decidir esto aquí.`,
        d: `Según el espía, la probabilidad de que los brulotes alcancen al enemigo es baja. Perderíamos más quemando nuestros propios barcos. Vigilar a Parma es lo racional.`
      },
      flawWhy: `Laplace calculó solo la probabilidad de que los brulotes incendiaran barcos enemigos. No contó el efecto de un enemigo tan asustado que abandonaría sus anclas y rompería la formación.`,
      opt: [
        { l: `Enviar brulotes esta noche`, d: `Llenar unos ocho barcos de material inflamable y pólvora, prenderles fuego y dejar que el viento y la marea los lleven.`,
          ok: `Al acercarse los brulotes en llamas, la flota enemiga cortó sus cables de ancla y huyó. En una sola noche, esa formación cerrada se deshizo.`,
          ng: `Algunos brulotes fueron remolcados. Aun así, la flota enemiga cayó en la confusión y su formación se rompió.` },
        { l: `Cargar contra el enemigo anclado con todos los barcos`, d: `Atacar al enemigo mientras está apiñado y no puede maniobrar.`,
          ok: `Dañaste varios barcos, pero los cañones enemigos concentrados también te causaron grandes pérdidas.`,
          ng: `Los barcos que cargaron quedaron rodeados por grandes barcos enemigos y fueron abordados.`,
          tl: `La flota inglesa carga contra el enemigo frente a Calais y sufre graves pérdidas.` },
        { l: `No enviar brulotes y vigilar a Parma`, d: `No quemar ningún barco. Esperar a que el enemigo se mueva.`,
          ok: `El ejército de Parma no salió. Pero frente a Calais, la flota enemiga se reagrupó.`,
          ng: `La flota enemiga mantuvo su formación y siguió preparándose para recibir al ejército de Parma.`,
          tl: `No se envían brulotes, y la Armada mantiene su formación frente a Calais.` }
      ],
      hist: `La noche del 28, la flota inglesa envió ocho brulotes. Se dice que Drake aportó uno de sus propios barcos. Los españoles intentaron remolcar algunos, pero muchos barcos cortaron sus cables de ancla y huyeron mar adentro, y la flota quedó dispersa. Se cree que en ese momento el ejército de Parma todavía no estaba listo para hacerse a la mar.`,
      lesson: `No juzgues una herramienta solo por el daño directo que causa. Provocar el miedo y la confusión del otro bando puede ser su mayor efecto.`,
      histTl: `El ataque con brulotes frente a Calais rompió la formación de la Armada`
    },
    {
      clock: `29 de julio, al amanecer`,
      title: `La galeaza encallada`,
      sit: `Terminó la noche de los brulotes. La flota enemiga dispersa intenta reagruparse frente a Gravelinas. Si atacas ahora, puedes golpearla antes de que se rehaga. Mientras tanto, frente al puerto de Calais, la galeaza enemiga San Lorenzo perdió el timón y encalló en los bajíos. Es un barco grande, con remos enormes y velas, y se dice que lleva muchos soldados y dinero. Es el barco más cercano a tu buque insignia, el Ark Royal.`,
      rep: [
        { f: `Vigía`, t: `El grueso de la flota enemiga se dirige al noreste, hacia Gravelinas. Todavía no se ha rehecho.` },
        { f: `Maestro artillero`, t: `Nos queda poca munición. Hay un límite a lo que podemos disparar.` },
        { f: `Un oficial del buque insignia`, t: `Tomen la galeaza y derribarán un pilar de su flota. Los demás se desanimarán. No hará falta perseguir al grueso de la flota.`, why: `La San Lorenzo estaba encallada y ya fuera del combate. Tomarla no afectaba en nada al grueso de la flota enemiga. La única oportunidad de golpear esa flota antes de que se rehiciera era esa mañana.` }
      ],
      inv: `Mandaste un bote a revisar la galeaza. Está muy escorada y no puede moverse. La tomes o no, nunca volverá a la batalla.`,
      adv: {
        c: `Un barco encallado es una presa segura. Mejor una ganancia cierta frente a nosotros que perseguir a un enemigo disperso.`,
        a: `Dejemos la galeaza a los botes y mandemos todos los barcos, incluido el buque insignia, tras el grueso de la flota. Esta mañana es nuestra única oportunidad.`,
        d: `Según la munición que nos queda, una persecución hundiría pocos barcos. Deberíamos reabastecernos primero.`
      },
      flawWhy: `Minerva puso primero una «ganancia cierta». Tomar un barco que ya no podía moverse no cambiaría el resultado. El verdadero peligro era que el grueso de la flota enemiga se rehiciera.`,
      opt: [
        { l: `Llevar tu escuadra a capturar la galeaza`, d: `Dejar la persecución del grueso de la flota a Drake y los demás, y encabezar la escuadra de tu buque insignia para tomar la San Lorenzo.`,
          ok: `Tomaste la galeaza. Mientras tanto, Drake y los demás alcanzaron al grueso de la flota enemiga frente a Gravelinas y comenzó un feroz duelo de artillería. Te uniste horas después de que empezara.`,
          ng: `Capturar la galeaza llevó más tiempo de lo previsto y causó problemas con los cañones franceses en la costa. Llegaste muy tarde a la batalla principal.` },
        { l: `Dejar la galeaza a los botes y perseguir a la flota`, d: `Que unos pocos botes vigilen el barco que no puede moverse. Lanzar todos los barcos, incluida tu propia escuadra, contra el enemigo frente a Gravelinas.`,
          ok: `Toda la flota cayó sobre el enemigo mientras intentaba rehacerse. Aún más barcos enemigos fueron empujados hacia los bajíos.`,
          ng: `Toda la flota salió en persecución, pero la munición se agotó rápido. Aun así, le causaste graves daños al enemigo.`,
          tl: `El buque insignia de Howard se suma a la persecución desde el principio, y aumentan las pérdidas españolas en Gravelinas.` },
        { l: `Detener la persecución y esperar suministros`, d: `No combatir con poca munición. Reabastecerse primero y luego perseguir.`,
          ok: `Llegaron los suministros. Pero la flota enemiga se rehízo y está otra vez lista para esperar al ejército de Parma.`,
          ng: `Mientras esperabas suministros, el enemigo reconstruyó su formación. La formación que tanto te costó romper está entera otra vez.`,
          tl: `No hay persecución en Gravelinas. La Armada reconstruye su formación.` }
      ],
      hist: `Howard atacó primero la San Lorenzo con la escuadra de su buque insignia y la capturó. Mientras tanto, Drake y los demás alcanzaron al grueso de la flota enemiga frente a Gravelinas y le dispararon a corta distancia. Howard se unió a la batalla varias horas después. Varios barcos enemigos fueron hundidos o encallaron, pero el tiempo empeoró al atardecer y el combate se detuvo. Su decisión de dedicar tiempo a la galeaza fue criticada después.`,
      lesson: `Una presa segura frente a ti es tentadora. Pero pregúntate si decide el resultado. El momento decisivo suele ser breve.`,
      histTl: `Capturó primero la galeaza y luego se unió a la batalla de Gravelinas`
    },
    {
      clock: `2 de agosto, mar del Norte`,
      title: `¿Perseguir o regresar?`,
      sit: `Después de Gravelinas, el viento cambió y la Armada, que casi había sido empujada a los bajíos, escapó hacia el norte. Has seguido la persecución por el mar del Norte y ahora estás en algún punto frente al estuario del Forth, en Escocia. El enemigo no da señales de volver al canal y se dirige más al norte. Casi no te queda munición, y faltan comida y agua. Las enfermedades empiezan a extenderse por los barcos. El ejército del duque de Parma sigue en Flandes.`,
      rep: [
        { f: `Contador`, t: `Solo nos quedan unos días de comida. La cerveza empieza a echarse a perder.` },
        { f: `Cirujano de a bordo`, t: `Cada vez más marineros caen con fiebre y disentería. A este paso perderemos hombres antes de volver a combatir.` },
        { f: `Un capitán joven`, t: `El enemigo está acabado. Persigámoslo unos días más y podremos hundir hasta el último barco.`, why: `A la flota inglesa casi no le quedaba munición. Aunque los alcanzara, no tenía poder para hundir barcos grandes. La mayoría de los barcos enemigos aún podían combatir, y una persecución más larga arriesgaba que el hambre y la enfermedad derrotaran primero a la flota inglesa.` }
      ],
      inv: `Hiciste que cada barco contara su munición y su comida. Casi ningún barco tiene pólvora suficiente para un verdadero combate. El enemigo sigue navegando hacia el norte.`,
      adv: {
        c: `El enemigo no da señales de volver al canal. Dejemos la persecución, volvamos a puerto, que descansen los hombres, y preparémonos para Parma.`,
        a: `El enemigo está acabado. Unos días más de persecución y podremos hundir el resto.`,
        d: `La escasez se resuelve con suministros. Si nos reabastecemos, podemos seguir la persecución. El lugar más cercano es un puerto escocés.`
      },
      flawWhy: `Ares le creyó al capitán joven que decía que el enemigo estaba acabado. La flota que de verdad se estaba quedando sin fuerzas era la tuya, corta de munición y comida.`,
      opt: [
        { l: `Juntar munición y seguir persiguiendo`, d: `Perseguirlos unos días más y hundir lo que quede.`,
          ok: `Alcanzaste algunos barcos, pero no tenías balas que disparar. Mientras tanto, más hombres enfermaban.`,
          ng: `Se acabó la comida y la enfermedad se extendió por la flota. Llegó a puerto a duras penas, incapaz de combatir.`,
          tl: `La flota inglesa sigue persiguiendo en el mar del Norte y se desgasta por la enfermedad y el hambre.` },
        { l: `Detener la persecución y volver a puerto`, d: `Interrumpir la persecución frente al estuario del Forth y virar al sur. Reconstruir la flota por si Parma se mueve.`,
          ok: `La flota viró al sur. La Armada rodeó el norte de Escocia y nunca regresó al canal.`,
          ng: `La flota logró volver, pero muchos marineros enfermaron en puerto. La comida y la paga de los hombres tardan en llegar.` },
        { l: `Reabastecerse en Escocia y seguir persiguiendo`, d: `Entrar en un puerto escocés por comida y agua, poner la flota en orden y luego ir tras el enemigo.`,
          ok: `Conseguiste agua y comida. Pero mientras tanto el enemigo se alejó mucho y el canal, al sur, quedó mal protegido.`,
          ng: `El rey de Escocia no dio una respuesta clara y los suministros no llegaron. Más hombres enfermaron y estabas lejos del canal.`,
          tl: `La flota inglesa intenta reabastecerse en Escocia y deja el canal sin protección por mucho tiempo.` }
      ],
      hist: `Hacia el 2 de agosto, Howard interrumpió la persecución frente al estuario del Forth y viró al sur. La Armada hizo un largo viaje rodeando Escocia e Irlanda para volver a casa, y muchos barcos se perdieron por tormentas y naufragios en el camino. Se dice que hacia el 9 de agosto, la reina Isabel I arengó a sus tropas en Tilbury: «Sé que tengo el cuerpo de una mujer débil y frágil, pero tengo el corazón y el valor de un rey, y además de un rey de Inglaterra».`,
      lesson: `Cuando la victoria está a la vista, cuenta tus propias debilidades. Saber cuándo detener la persecución también es tarea de un comandante.`,
      histTl: `Interrumpió la persecución frente al estuario del Forth y viró al sur`
    }
  ]
};

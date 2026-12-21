window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Crisis de los misiles en Cuba`,
  sub: `13 días al borde de la guerra nuclear`,
  year: `Octubre de 1962`,
  place: `La Casa Blanca, Washington D. C.`,
  role: `Presidente de los Estados Unidos`,
  roleNote: `En el lugar de John F. Kennedy`,
  meters: [`Margen para la paz`, `Apoyo dentro y fuera del país`, `Margen de negociación`],
  intro: [
    `Octubre de 1962. La Guerra Fría entre Estados Unidos y la Unión Soviética se ha convertido en una carrera por fabricar armas nucleares.`,
    `El año anterior fracasó la invasión de bahía de Cochinos, llevada a cabo por exiliados cubanos con el respaldo de Estados Unidos.`,
    `El gobierno de Fidel Castro en Cuba se ha acercado a la Unión Soviética. Moscú asegura que solo envía armas “defensivas”.`,
    `Eres el presidente de los Estados Unidos. Acaban de poner sobre tu escritorio una sola fotografía de reconocimiento.`
  ],
  endings: [
    { title: `La crisis ha pasado`, text: `El mundo se alejó del borde de la guerra nuclear. Tus decisiones también le dejaron al otro bando una salida para retroceder.` },
    { title: `Una paz frágil`, text: `Se evitó lo peor. Pero el precio fue un daño profundo a la confianza de tus aliados y de tu propio pueblo.` },
    { title: `Más allá del borde`, text: `Decisión tras decisión, llevaste al mundo hasta el umbral de la guerra nuclear.` }
  ],
  epilogue: `En la historia real, la Unión Soviética anunció el retiro de sus misiles el 28 de octubre. Al año siguiente, en 1963, Estados Unidos retiró sus misiles Júpiter de Turquía. La crisis dio origen a una línea directa entre los líderes estadounidense y soviético, y ese mismo año se firmó el Tratado de Prohibición Parcial de Ensayos Nucleares. Tras la Guerra Fría se supo que se habían llevado a Cuba muchas ojivas nucleares, incluidas armas nucleares tácticas.`,
  turns: [
    {
      clock: `16 de octubre, 8:45 a. m.`,
      title: `Las fotos de reconocimiento`,
      sit: `Unas fotos tomadas por un avión espía U-2 muestran una base de misiles balísticos de alcance medio (MRBM) cerca de San Cristóbal, en el occidente de Cuba. El alcance es de unos 1,800 km. Casi todo el este de Estados Unidos, incluida Washington, queda a su alcance. Los soviéticos han insistido todo el tiempo en que no han llevado armas ofensivas. Faltan tres semanas para las elecciones de medio término.`,
      rep: [
        { f: `Centro de Interpretación Fotográfica de la CIA`, t: `Lo que hemos confirmado son instalaciones de lanzamiento para misiles SS-4. Podrían estar listas para disparar en apenas 10 días a dos semanas. No está confirmado dónde están las ojivas nucleares.` },
        { f: `Estado Mayor Conjunto`, t: `Un ataque aéreo sorpresa puede eliminar con certeza todas las bases de misiles confirmadas. Cuanto antes, mejor.`, why: `El comandante del Mando Aéreo Táctico de la Fuerza Aérea le dijo después al presidente: “Podemos asegurar la destrucción de cerca del 90 % de los misiles conocidos. No podemos garantizarlos todos”. Un solo misil que sobreviviera aún podría haberse lanzado contra una ciudad estadounidense.` },
        { f: `Departamento de Estado`, t: `El embajador soviético Dobrynin todavía no parece darse cuenta de que tenemos las fotos.` }
      ],
      inv: `Contactaste directamente al Mando Aéreo Táctico de la Fuerza Aérea. La respuesta: “Podemos destruir la mayoría de las bases confirmadas, pero no podemos garantizarlas todas. Además, puede haber bases que no hemos encontrado”.`,
      adv: {
        c: `Todavía no saben que tenemos las fotos. Ese silencio es un arma. Deberíamos tomarnos unos días para analizar todas las opciones.`,
        a: `Hay que atacar antes de que los misiles estén operativos. El Estado Mayor Conjunto dice que puede destruir todas las bases con certeza.`,
        d: `En crisis internacionales anteriores, el bando que ganó pronto la opinión mundial tendió a negociar con más éxito. Recomiendo hacerlo público.`
      },
      flawWhy: `Ares basó su consejo justo en el informe que prometía “eliminar con certeza todas las bases”. Ese informe era demasiado optimista.`,
      opt: [
        { l: `Ordenar un ataque aéreo inmediato`, d: `Lanza un ataque sorpresa contra las bases de misiles, tal como lo planeó el Estado Mayor Conjunto.`,
          ok: `El ataque aéreo destruyó la mayoría de las bases. Pero los soviéticos insinuaron represalias en Berlín, y el mundo quedó al borde de una cadena de represalias.`,
          ng: `El ataque aéreo no logró destruir todas las bases. Murieron muchos soldados soviéticos, y Moscú juró abiertamente que tomaría represalias.`,
          tl: `Fuerzas de EE. UU. bombardean sin aviso las bases de misiles en Cuba. Mueren soldados soviéticos.` },
        { l: `Formar un grupo de trabajo secreto`, d: `Reúne a una docena de asesores de confianza para estudiar las opciones sin hacerlo público ni atacar. Mantén la agenda normal del presidente para que nadie sospeche nada.`,
          ok: `El Comité Ejecutivo del Consejo de Seguridad Nacional (ExComm) empezó a reunirse en secreto. Ataque aéreo, bloqueo, invasión, diplomacia: ahora había tiempo para debatir cada opción.`,
          ng: `El trabajo avanzó, pero los periodistas empezaron a intuir que algo estaba pasando. No queda mucho tiempo.` },
        { l: `Hacerlo público y acudir a la ONU`, d: `Muestra las fotos al mundo y expón la mentira soviética ante la comunidad internacional.`,
          ok: `La opinión mundial se puso del lado de Estados Unidos. Pero al mostrar tus cartas, empujaste a los soviéticos a instalar los misiles a toda prisa.`,
          ng: `Los soviéticos calificaron las fotos de “falsificadas” y aceleraron el despliegue. Tus opciones para el siguiente paso se han reducido.`,
          tl: `Estados Unidos publica las fotos de inmediato. Los soviéticos aceleran el despliegue.` }
      ],
      hist: `El 16 de octubre, Kennedy convocó en secreto al Comité Ejecutivo del Consejo de Seguridad Nacional (ExComm). Al principio, muchos estaban a favor de un ataque aéreo, pero el grupo pasó cerca de una semana sopesando las opciones. Mientras tanto, el presidente siguió con su campaña según lo previsto para que nadie sospechara nada.`,
      lesson: `Si tienes aunque sea un poco de tiempo, úsalo para ampliar tus opciones antes de actuar. La primera idea sobre la mesa no siempre es la mejor.`,
      histTl: `Creó el ExComm secreto para sopesar las opciones`
    },
    {
      clock: `20 de octubre, 2:30 p. m.`,
      title: `¿Ataque aéreo o bloqueo?`,
      sit: `Las opciones se han reducido a dos: un ataque aéreo contra las bases de misiles o un bloqueo que detenga en el mar a los barcos con rumbo a Cuba. El Estado Mayor Conjunto también tiene un plan de invasión a gran escala después del ataque aéreo. Nuevas fotos muestran que la construcción en las bases continúa día y noche.`,
      rep: [
        { f: `Asesor jurídico del Departamento de Estado`, t: `Según el derecho internacional, un “bloqueo” es un acto de guerra. Si lo llamamos “cuarentena” y solo detenemos la entrega de armas ofensivas, podemos mantener nuestra posición legal y diplomática.` },
        { f: `CIA`, t: `Estimamos unos 10,000 soldados soviéticos en Cuba. No se han encontrado armas nucleares tácticas. Una invasión podría completarse rápidamente.`, why: `En realidad, había unos 40,000 soldados soviéticos en Cuba. También se habían llevado armas nucleares tácticas de corto alcance, que podrían haberse usado si las fuerzas de EE. UU. desembarcaban. Estos hechos solo salieron a la luz después de la Guerra Fría.` },
        { f: `Secretario de Defensa`, t: `Un bloqueo no eliminará los misiles que ya están en Cuba. Pero le da tiempo al otro bando para pensar.` }
      ],
      inv: `Mandaste verificar de nuevo las fuentes. La estimación de tropas era una cifra aproximada calculada a partir de las fotos de reconocimiento, sin confirmación en el terreno. Nadie conoce el alcance total de las armas introducidas.`,
      adv: {
        c: `Una cuarentena les deja una salida para retroceder. No los acorrales con tu primer movimiento.`,
        a: `Solo 10,000 soldados y nada de armas nucleares tácticas. Es nuestra oportunidad de invadir y arrancar el problema de raíz.`,
        d: `Si se juzga solo por el efecto militar, un ataque aéreo tiene la mayor probabilidad de eliminar los misiles.`
      },
      flawWhy: `Ares tomó la estimación de la CIA como un hecho. En realidad, los esperaban cuatro veces más soldados soviéticos y armas nucleares tácticas.`,
      opt: [
        { l: `Declarar una “cuarentena” con el ejército en alerta`, d: `Detén solo los barcos que transporten armas ofensivas. Sigue preparando el ataque aéreo y la invasión, y gana tiempo para negociar.`,
          ok: `El 22 de octubre anunciaste la cuarentena en un mensaje televisado. La Organización de los Estados Americanos la respaldó por unanimidad, y el mundo contuvo el aliento ante lo que vendría.`,
          ng: `Anunciaste la cuarentena, pero los partidarios de la línea dura en el país estallaron y la calificaron de “débil”.` },
        { l: `Bombardear las bases de misiles`, d: `Elimina los misiles con un ataque limitado a objetivos militares.`,
          ok: `El ataque aéreo destruyó la mayoría de las bases. Los soviéticos insinúan represalias contra las bases de EE. UU. en Turquía.`,
          ng: `Algunas plataformas de lanzamiento sobrevivieron al ataque aéreo. Los soviéticos declararon que tomarían represalias, y el ejército de EE. UU. elevó su nivel de alerta.`,
          tl: `Fuerzas de EE. UU. bombardean Cuba. Los soviéticos insinúan represalias en Turquía.` },
        { l: `Atacar desde el aire e invadir`, d: `Elimina a la vez los misiles y al gobierno de Castro.`,
          ok: `El desembarco avanzó, pero los esperaban cuatro veces más soldados soviéticos de lo previsto. Las bajas no dejan de aumentar.`,
          ng: `Armas nucleares tácticas que supuestamente no existían se usaron contra la fuerza de desembarco. El mundo quedó en el umbral de la guerra nuclear.`,
          tl: `Fuerzas de EE. UU. desembarcan en Cuba. Podrían usarse armas nucleares tácticas soviéticas.` }
      ],
      hist: `Kennedy eligió la palabra “cuarentena” en lugar de “bloqueo” y la anunció en un mensaje televisado el 22 de octubre. Mantuvo al ejército listo para atacar e invadir en cualquier momento, mientras le dejaba al otro bando tiempo para pensar.`,
      lesson: `Antes de hacer un movimiento fuerte, cuestiona tus propias suposiciones. Compara el mejor plan si tu información es correcta con el daño si es errónea.`,
      histTl: `Anunció una “cuarentena” naval en un mensaje televisado`
    },
    {
      clock: `25 de octubre, 7:00 a. m.`,
      title: `La línea de cuarentena`,
      sit: `La cuarentena entró en vigor el día 24. La mayoría de los cargueros soviéticos se detuvieron antes de la línea o dieron media vuelta. Pero el petrolero Bucharest se acerca a la línea de cuarentena. La Armada pide permiso para abordarlo e inspeccionarlo.`,
      rep: [
        { f: `Oficina de Operaciones Navales`, t: `El Bucharest parece ser un petrolero que transporta crudo. No tiene una bodega lo bastante grande para misiles.` },
        { f: `Avión de patrulla`, t: `Se ve una carga grande en la cubierta del Bucharest. Parece que podría estar cubriendo misiles.`, why: `Una segunda revisión determinó que la carga en cubierta era mercancía común. Los informes visuales a distancia suelen equivocarse.` },
        { f: `Secretario general de la ONU, U Thant`, t: `Insta tanto a Estados Unidos como a la Unión Soviética a contenerse por un tiempo y negociar.` }
      ],
      inv: `Hiciste que otro avión de patrulla echara un segundo vistazo. La carga en cubierta es mercancía común, y no se ve nada que parezca un misil.`,
      adv: {
        c: `No se gana nada deteniendo un barco sin armas. Pero aún necesitamos algún otro gesto que demuestre que la cuarentena va en serio.`,
        a: `Hay una carga sospechosa en esa cubierta. Si retrocedemos ahora, la cuarentena es un tigre de papel.`,
        d: `Aplicar las reglas de forma coherente maximiza la credibilidad de la cuarentena. Recomiendo el abordaje.`
      },
      flawWhy: `Laplace optimizó solo la “coherencia de las reglas”. Dejó fuera la variable más importante de toda negociación: darle al otro líder margen para retroceder.`,
      opt: [
        { l: `Abordar e inspeccionar el Bucharest`, d: `Detén el barco según el reglamento, abórdalo e inspecciona la carga.`,
          ok: `La carga no era más que petróleo. Los soviéticos lo denunciaron como “piratería”, pero no hubo enfrentamiento.`,
          ng: `Durante el abordaje hubo un forcejeo con la tripulación. Los soviéticos anunciaron que, en adelante, buques de guerra escoltarían a sus barcos.`,
          tl: `La Armada de EE. UU. aborda un petrolero soviético. Los soviéticos lo denuncian como “piratería”.` },
        { l: `Dejarlo pasar y abordar otro barco a la vista de todos`, d: `Identifica el petrolero desarmado y déjalo pasar. Al día siguiente, elige un carguero que no tenga bandera soviética y abórdalo pacíficamente para demostrar que la cuarentena es real.`,
          ok: `El día 26, el Marucla, con bandera libanesa, fue abordado pacíficamente. Demostraste que la cuarentena iba en serio sin hacer quedar mal a los soviéticos.`,
          ng: `El Congreso criticó la respuesta por “demasiado blanda”. Aun así, se evitó un enfrentamiento.` },
        { l: `Disparar advertencias si no se detiene`, d: `Demuestra que no habrá piedad para ningún barco que cruce la línea de cuarentena.`,
          ok: `El petrolero se detuvo. Pero crece en la Unión Soviética la indignación por la “provocación estadounidense”.`,
          ng: `Un disparo de advertencia cayó cerca del barco y hubo tripulantes heridos. La flota soviética empezó a moverse.`,
          tl: `Un buque de guerra de EE. UU. dispara advertencias contra un petrolero soviético. Hay tripulantes heridos.` }
      ],
      hist: `Kennedy dejó pasar el Bucharest tras identificarlo. Al día siguiente, el 26, eligió el Marucla, un carguero con bandera libanesa fletado por los soviéticos, ordenó abordarlo, confirmó que no llevaba armas y lo dejó ir. Así demostró que la cuarentena iba en serio sin humillar al otro bando.`,
      lesson: `Las reglas coherentes y una salida para el otro bando pueden ir de la mano. Hay más de una forma de enviar un mensaje.`,
      histTl: `Abordó pacíficamente el Marucla, con bandera libanesa`
    },
    {
      clock: `27 de octubre, 4:00 p. m.`,
      title: `Sábado negro`,
      sit: `Este se ha convertido en el peor día hasta ahora. Anoche, la carta privada de Jruschov decía: “Si Estados Unidos promete no invadir Cuba, retiraremos los misiles”. Pero esta mañana, Radio Moscú cambió las condiciones y exigió además el retiro de los misiles Júpiter estadounidenses en Turquía. Y hace un momento derribaron un avión espía U-2 sobre Cuba. El piloto, el mayor Rudolf Anderson, murió.`,
      rep: [
        { f: `Departamento de Defensa`, t: `El derribo del U-2 es una escalada deliberada ordenada por el propio Jruschov.`, why: `El avión fue derribado por decisión de las fuerzas soviéticas en Cuba, sin aprobación de Moscú. El propio Jruschov quedó conmocionado.` },
        { f: `Armada`, t: `Cerca de la línea de cuarentena estamos lanzando cargas de profundidad de práctica sobre un submarino soviético para indicarle que salga a la superficie.` },
        { f: `Departamento de Estado`, t: `Los misiles Júpiter son obsoletos y ya se estaba considerando retirarlos. Pero si se convierte en un acuerdo público, nuestros aliados de la OTAN lo verán como “Estados Unidos vendiendo a sus aliados para salvarse”.` }
      ],
      inv: `Pediste a los canales diplomáticos que averiguaran cómo fue derribado el avión. También hay señales de confusión del lado soviético. Lo más probable es que Moscú no lo aprobara de antemano.`,
      adv: {
        c: `En público, responde solo a la primera oferta, y resuelve lo de Turquía por un canal que nadie vea. Ambos bandos necesitan poder decir que ganaron.`,
        a: `El derribo es un mensaje de Jruschov. Debemos atacar las bases de misiles tierra-aire, tal como lo decidimos de antemano.`,
        d: `Los misiles en Turquía son obsoletos y casi no tienen valor estratégico. Para minimizar las pérdidas esperadas, lo racional es aceptar el intercambio oficialmente.`
      },
      flawWhy: `Laplace solo contó el valor militar de las armas. Dejó fuera lo que un acuerdo público costaría en unidad de la OTAN y en política interna.`,
      opt: [
        { l: `Atacar las bases de misiles tierra-aire`, d: `Decidiste de antemano tomar represalias si derribaban un U-2. Cúmplelo.`,
          ok: `Las bases de misiles tierra-aire fueron destruidas. Los soviéticos aún no han respondido, pero la puerta de la negociación se está cerrando.`,
          ng: `Las fuerzas soviéticas respondieron al ataque de represalia. Llegó información de que los comandantes locales están en posición de usar armas nucleares tácticas.`,
          tl: `Fuerzas de EE. UU. bombardean bases de misiles tierra-aire en Cuba. Las fuerzas soviéticas responden al fuego.` },
        { l: `Responder solo a la primera carta y prometer lo de Turquía en privado`, d: `Acepta oficialmente “el retiro a cambio de la promesa de no invadir”. Haz que tu hermano Robert le diga en persona al embajador Dobrynin que los misiles en Turquía serán retirados, con la condición de que nunca se haga público.`,
          ok: `Esa noche, Robert Kennedy se reunió con el embajador Dobrynin. Ahora solo puedes esperar la respuesta de Moscú.`,
          ng: `La oferta fue entregada, pero Moscú no responde. El ejército sigue adelante con los preparativos de un ataque aéreo.` },
        { l: `Aceptar oficialmente el retiro de Turquía`, d: `Si comparas unos misiles obsoletos con evitar una guerra nuclear, la respuesta es obvia.`,
          ok: `La crisis se calmó. Pero Turquía y los aliados de la OTAN protestaron con fuerza porque “Estados Unidos usó a sus aliados como moneda de cambio”.`,
          ng: `En el país, el acuerdo público fue atacado como una “rendición”. Los partidarios de la línea dura en el Congreso exigen un ataque aéreo.`,
          tl: `Estados Unidos anuncia oficialmente el retiro de los misiles en Turquía. La OTAN se divide.` }
      ],
      hist: `Kennedy ignoró en la práctica el segundo mensaje y respondió al primero. Esa misma noche, su hermano Robert le dijo en privado al embajador Dobrynin que los misiles en Turquía serían retirados en unos meses. Ese mismo día, a bordo del submarino soviético B-59, que recibía cargas de profundidad de buques estadounidenses, los oficiales discutieron usar un torpedo nuclear. Vasili Arjípov, un oficial de alto rango a bordo, se opuso, y el torpedo no se disparó.`,
      lesson: `Cuando la información es más confusa, no supongas que todo lo que hace el otro bando es intencional. Considera que el personal en el terreno de su organización puede estar actuando por su cuenta.`,
      histTl: `Respondió a la primera carta. Prometió en privado el retiro de los misiles en Turquía.`
    },
    {
      clock: `28 de octubre, 9:00 a. m.`,
      title: `El anuncio del retiro`,
      sit: `Radio Moscú ha leído una declaración de Jruschov. Los misiles en Cuba serán desmantelados y enviados de vuelta a la Unión Soviética. El alivio se extiende por el ExComm. Pero el jefe del Estado Mayor de la Fuerza Aérea, Curtis LeMay, insiste: “Es la mayor derrota de nuestra historia. Deberíamos atacar hoy”.`,
      rep: [
        { f: `Jefe del Estado Mayor de la Fuerza Aérea`, t: `Los soviéticos solo están ganando tiempo. El retiro es una mentira, y los misiles siguen listos para lanzarse.`, why: `Reconocimientos posteriores confirmaron que los soviéticos sí estaban desmantelando las bases. En noviembre también se fotografiaron misiles siendo embarcados.` },
        { f: `Departamento de Estado`, t: `Jruschov podría enfrentar duras críticas de los partidarios de la línea dura en su país.` },
        { f: `Naciones Unidas`, t: `El primer ministro de Cuba, Castro, rechaza las inspecciones en el terreno para verificar el retiro.` }
      ],
      inv: `Revisaste las fotos más recientes de los aviones de reconocimiento. En varias bases ya comenzó el desmantelamiento.`,
      adv: {
        c: `Si presumimos, Jruschov quedará acorralado en su país. Proteger su dignidad es la mejor forma de asegurar que cumpla el acuerdo.`,
        a: `Nuestra ventaja ahora es abrumadora. Aprovechemos para resolver el problema de Cuba de una vez por todas.`,
        d: `Para maximizar la aprobación, este es el momento de proclamar la victoria con claridad. Faltan nueve días para las elecciones de medio término.`
      },
      flawWhy: `Laplace optimizó la aprobación a corto plazo. Pasó por alto la variable de largo plazo: el motivo del otro bando para seguir cumpliendo el acuerdo.`,
      opt: [
        { l: `Proclamar la victoria con un gran anuncio`, d: `Dile a la nación que la firmeza estadounidense obligó a los soviéticos a retroceder.`,
          ok: `La aprobación se disparó. Pero en un Moscú humillado, el desmantelamiento empezó a retrasarse.`,
          ng: `La proclamación de victoria envalentonó a la línea dura soviética. La promesa de retirar los misiles empieza a tambalearse.`,
          tl: `Estados Unidos proclama la “victoria”. La línea dura gana terreno en la Unión Soviética.` },
        { l: `No presumir y centrarse en verificar el retiro`, d: `Ordena a tu gobierno no hablar de “victoria” y emite una declaración que elogie la decisión de Jruschov como la de un “estadista”.`,
          ok: `Los soviéticos siguieron adelante con el retiro de los misiles. Al año siguiente se estableció una línea directa entre los líderes estadounidense y soviético, y se firmó el Tratado de Prohibición Parcial de Ensayos Nucleares.`,
          ng: `El retiro avanzó, pero los partidarios de la línea dura siguieron llamándote “débil”. Aun así, el acuerdo se mantuvo.` },
        { l: `Mantener la presión hasta que caiga Castro`, d: `Continúa la cuarentena y mantén los preparativos de ataque.`,
          ok: `Los soviéticos siguieron retirando los misiles, pero Cuba endureció su postura. La tensión en la región durará mucho tiempo.`,
          ng: `Acorralados, los soviéticos detuvieron el retiro. La crisis volvió al punto de partida.`,
          tl: `La cuarentena continúa. Los soviéticos detienen el retiro, y la crisis estalla de nuevo.` }
      ],
      hist: `Kennedy le pidió a su gobierno no hablar de “victoria” y emitió una declaración que elogiaba la decisión de Jruschov. En noviembre, ambas partes también acordaron retirar los bombarderos soviéticos IL-28, y la cuarentena se levantó el 20 de noviembre.`,
      lesson: `Cuando ganes una negociación, cuida especialmente que el otro bando no pierda demasiado en su propio país. También necesita una razón para cumplir el acuerdo.`,
      histTl: `Jruschov anunció el retiro. Estados Unidos no presumió.`
    }
  ]
};

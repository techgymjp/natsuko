window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: 'El derrumbe de la mina en Chile',
  sub: '33 hombres a 700 m bajo tierra',
  year: 'Agosto de 2010',
  place: 'Mina San José, desierto de Atacama, Chile',
  role: 'Jefe de la operación de rescate',
  roleNote: 'En el lugar del ministro de Minería Golborne y del jefe de operaciones en terreno Sougarret',
  meters: ['Salud de los mineros', 'Rapidez del rescate', 'Confianza de las familias y la opinión pública'],
  intro: [
    '5 de agosto de 2010. Desierto de Atacama, norte de Chile.',
    'La mina San José extrae oro y cobre. Desde hacía años se advertía sobre su seguridad.',
    'Esa tarde, un derrumbe masivo en lo profundo de los túneles selló el camino a la superficie.',
    'Estás a cargo de la operación de rescate. Acabas de llegar al lugar.'
  ],
  endings: [
    { title: 'Los 33 vuelven a casa', text: 'Cuando el último hombre pisó la superficie, los vítores resonaron en la entrada de la mina. El mundo entero estaba mirando.' },
    { title: 'Un largo camino', text: 'Los mineros fueron rescatados. Pero tomó demasiado tiempo y dejó profundas cicatrices en su mente y su cuerpo.' },
    { title: 'La ayuda que nunca llegó', text: 'Al final, el rescate nunca alcanzó a todos los hombres bajo tierra.' }
  ],
  epilogue: 'En la historia real, los 33 mineros fueron rescatados el 13 de octubre de 2010, el día 69 desde que quedaron atrapados. El rescate se transmitió en vivo a todo el mundo, y hay quien dice que lo vieron más de mil millones de personas.',
  turns: [
    {
      clock: '6 de agosto, 2010', title: 'El derrumbe',
      sit: '33 mineros están atrapados a unos 700 m bajo tierra. Nadie sabe si están vivos. La empresa que opera la mina es pequeña. Tiene poca tecnología de rescate y poco dinero. Las familias han comenzado a reunirse en la entrada de la mina.',
      rep: [
        { f: 'Empresa minera', t: 'Queremos dirigir el rescate nosotros mismos. No hace falta que intervenga el gobierno.' },
        { f: 'Experto en minería', t: 'Hay un refugio en lo profundo de los túneles con una pequeña reserva de alimentos de emergencia. Si todos llegaron ahí, puede que estén vivos.' },
        { f: 'Ingeniero local', t: 'Dada la magnitud del derrumbe, la probabilidad de supervivencia es extremadamente baja.', why: 'Los 33 hombres habían llegado al refugio y a los túneles cercanos, y estaban vivos. El pesimismo sin bases sólidas le quita velocidad y empuje a un rescate.' }
      ],
      inv: 'Pediste que trajeran los planos de la mina. El refugio está más abajo que el punto del derrumbe. Si los túneles hasta él siguen intactos, hay una posibilidad real de que los hombres estén vivos.',
      adv: {
        c: 'Hay vidas en juego. Quienes tienen la responsabilidad y los recursos deben dar un paso al frente.',
        a: 'El Estado debe ir con todo. Reunamos toda la tecnología que podamos encontrar, dentro y fuera del país.',
        d: 'Las estadísticas de derrumbes pasados de esta magnitud muestran una tasa de supervivencia muy baja. Debemos tener cuidado con cómo asignamos los recursos.'
      },
      flawWhy: 'Laplace aplicó el promedio de accidentes pasados. Dejó fuera la condición propia de este caso: el refugio.',
      opt: [
        { l: 'Que el gobierno dirija el rescate', d: 'El ministro de Minería va al lugar y entrega la operación a ingenieros de la estatal del cobre, Codelco. El Estado paga los costos.',
          ok: 'El ingeniero de Codelco André Sougarret tomó el mando en terreno. El campamento de carpas de las familias empezó a llamarse «Campamento Esperanza».',
          ng: 'El gobierno dio un paso al frente, pero la cadena de mando fue confusa durante los primeros días.' },
        { l: 'Dejarlo a la empresa y apoyarla', d: 'La empresa es responsable del accidente. El gobierno la respalda desde atrás.',
          ok: 'La empresa se esforzó, pero su falta de tecnología y de dinero era evidente.',
          ng: 'La empresa tardó en actuar, y la ira de las familias se desbordó.',
          tl: 'El rescate queda en manos de la empresa minera, y la primera respuesta es lenta' },
        { l: 'Avanzar con cautela, esperando recuperar cuerpos', d: 'Excavar despacio para evitar un segundo desastre.',
          ok: 'El trabajo avanzó con seguridad, pero demasiado lento. Las familias protestaron: «¿Los están abandonando?».',
          ng: 'Bajo tierra, los mineros perdían la esperanza mientras la ayuda no llegaba.',
          tl: 'El trabajo avanza despacio suponiendo que se recuperarán cuerpos. El rescate empieza muy tarde' }
      ],
      hist: 'El presidente Piñera decidió que el gobierno dirigiera el rescate, y el ministro de Minería Golborne fue al lugar. El ingeniero de Codelco André Sougarret tomó el mando en terreno.',
      lesson: 'Las estadísticas pasadas son solo un punto de partida. Una condición propia de este caso (el refugio) puede echarlas por tierra.',
      histTl: 'El gobierno dirige el rescate. Un ingeniero de Codelco manda en terreno'
    },
    {
      clock: '8 de agosto, 2010', title: 'Un segundo derrumbe',
      sit: 'Un equipo de rescate intentó bajar por una chimenea de ventilación, pero un segundo derrumbe la bloqueó. La ruta por los túneles ya no existe. La única opción es perforar sondajes estrechos desde la superficie para encontrar a los 33 hombres. Pero acertar a un refugio a 700 m de profundidad con una perforación es extremadamente difícil.',
      rep: [
        { f: 'Perforista A', t: 'Cuanto más profundo va un sondaje, más se desvía del objetivo. Si fallamos por unos metros, no llegará al refugio.' },
        { f: 'Plano de la mina', t: 'Los planos que muestran el refugio son antiguos. Puede que no sean exactos.' },
        { f: 'Perforista B', t: 'Pongamos toda nuestra tecnología en un solo sondaje y acertaremos seguro.', why: 'En la búsqueda real, muchos sondajes fallaron. Los planos también tenían errores. Si hubieran apostado por un solo sondaje, cada fallo habría costado días.' }
      ],
      inv: 'Revisaste registros de perforaciones anteriores. Desviarse unos metros a 700 m es habitual. El plan debe suponer que habrá sondajes que fallen.',
      adv: {
        c: 'Debemos suponer que algunos fallarán y perforar muchos sondajes a la vez.',
        a: 'Olvídense de los sondajes. Abramos el túnel. Una vez despejado, podremos salvarlos a todos de una vez.',
        d: 'El perforista B está muy seguro. Si concentramos los recursos en un sondaje, llegamos a ellos en el menor tiempo.'
      },
      flawWhy: 'Laplace trató la «seguridad» del perforista como si fuera una probabilidad. No contó el tiempo perdido si el sondaje fallaba.',
      opt: [
        { l: 'Perforar muchos sondajes a la vez', d: 'Suponer que algunos fallarán y perforar muchos en paralelo.',
          ok: 'Muchos sondajes fallaron. Pero el 22 de agosto, uno por fin llegó a un túnel cerca del refugio.',
          ng: 'Un sondaje tras otro falló, y la desesperación empezó a extenderse entre las familias. Aun así, la perforación siguió.' },
        { l: 'Concentrarse en un sondaje preciso', d: 'Darle al mejor perforista el mejor equipo y que perfore un solo sondaje.',
          ok: 'Por milagro, el único sondaje acertó. Pensar en un fallo todavía te hace sudar.',
          ng: 'El sondaje erró el refugio por unos metros. Volver a perforar costó una semana.',
          tl: 'La búsqueda se reduce a un sondaje, que falla. Se pierde una semana' },
        { l: 'Retomar el despeje del túnel derrumbado', d: 'Si el túnel se abre, todos pueden salvarse a la vez.',
          ok: 'El despeje avanzó poco a poco. Pero la roca sigue cayendo y el peligro es alto.',
          ng: 'Otro derrumbe ocurrió durante el despeje, y se suspendió el trabajo.',
          tl: 'Se retoma el despeje del túnel, pero los derrumbes continúan' }
      ],
      hist: 'El equipo de rescate perforó muchos sondajes a la vez. La mayoría falló, pero el 22 de agosto una perforadora irrumpió en un túnel. Al sacarla, traía atada a la broca una nota escrita con tinta roja: «Estamos bien en el refugio los 33».',
      lesson: 'Cuando la incertidumbre es alta, hacer más intentos puede ser más seguro que hacer uno solo más preciso.',
      histTl: 'Un sondaje llega al túnel. «Estamos bien en el refugio los 33»'
    },
    {
      clock: '22 de agosto, 2010', title: 'La primera comida en 17 días',
      sit: 'Se confirma que los 33 hombres están vivos. El refugio solo tenía alimentos de emergencia para unos pocos días. Los hicieron durar 17 días, repartiendo unas cucharadas de atún en lata cada vez. Su único vínculo con la superficie es un sondaje de poco más de 10 cm de ancho. Por él pueden bajar suministros en cápsulas largas y delgadas llamadas «palomas».',
      rep: [
        { f: 'Equipo médico', t: 'Dar mucha comida de golpe tras una larga inanición puede causar el «síndrome de realimentación», que puede ser mortal.' },
        { f: 'Familias', t: 'Por favor, que coman hasta saciarse, lo antes posible.' },
        { f: 'Grupo que ofrece ayuda', t: 'Envíen mucha comida sólida de inmediato y recuperarán fuerzas rápido.', why: 'Una nutrición abundante y repentina tras la inanición puede alterar los electrolitos de la sangre y causar insuficiencia cardíaca y otros problemas. El equipo médico reanudó la alimentación por etapas.' }
      ],
      inv: 'También pediste consejo a expertos de la NASA (la NASA realmente ayudó con apoyo médico y psicológico). Coincidieron: la alimentación debía reanudarse por etapas.',
      adv: {
        c: 'Resistieron 17 días. Como desean las familias, enviémosles una comida como corresponde de inmediato.',
        a: 'El rescate está lejos. Ahorremos suministros y que se las arreglen con lo mínimo.',
        d: 'La literatura médica muestra que una reanudación por etapas tiene el menor riesgo de complicaciones.'
      },
      flawWhy: 'Minerva antepuso los sentimientos y las buenas intenciones de las familias. Pasó por alto un peligro médico que las buenas intenciones por sí solas no ven.',
      opt: [
        { l: 'Reanudar despacio con glucosa y agua', d: 'Empezar con líquidos, solución de glucosa y gel nutritivo. Pasar a comida sólida en varios días.',
          ok: 'Los mineros empezaron a recuperar peso poco a poco. Nadie sufrió complicaciones.',
          ng: 'La recuperación fue lenta, pero se evitaron complicaciones graves.' },
        { l: 'Enviar mucha comida sólida ya', d: 'Recompensarlos por 17 días de hambre.',
          ok: 'La mayoría se recuperó, pero algunos enfermaron, y el equipo médico se apresuró a limitarles la comida.',
          ng: 'Varios hombres enfermaron gravemente. Las comidas repentinas fueron la causa.',
          tl: 'Una avalancha repentina de comida deja a varios hombres gravemente enfermos' },
        { l: 'Mantener raciones mínimas hasta el rescate', d: 'Los suministros son limitados. Hay que ahorrarlos.',
          ok: 'Los mineros resistieron, pero sus fuerzas tardan en volver.',
          ng: 'Entre los mineros debilitados se extendieron las enfermedades y la irritación.',
          tl: 'Los suministros se mantienen al mínimo y los mineros no recuperan fuerzas' }
      ],
      hist: 'El equipo médico dio primero solución de glucosa y líquidos, y luego pasó a comida sólida en varios días. Médicos y psicólogos de la NASA se sumaron con sus consejos. Las palomas llevaron cartas, medicamentos e incluso pequeños dispositivos de video bajo tierra.',
      lesson: 'Las decisiones tomadas por bondad son las que más fácilmente omiten revisar los riesgos que ven los expertos.',
      histTl: 'La alimentación se reanuda por etapas. La NASA ayuda en lo médico'
    },
    {
      clock: 'Fines de agosto de 2010', title: 'Tres planes de rescate',
      sit: 'Para sacar a los hombres, hay que perforar un agujero lo bastante ancho para una persona. Hay tres opciones. El Plan A usa una perforadora de gran diámetro para bajar en línea recta. Es seguro pero lento. El Plan B ensancha un sondaje existente con un martillo perforador. Podría ser rápido. El Plan C usa un enorme equipo de perforación petrolera. Podría ser el más rápido, pero tarda en montarse. Todos cuestan sumas enormes. Las familias quieren saber: «¿Cuándo van a salir?».',
      rep: [
        { f: 'Equipo del Plan A', t: 'Es confiable, pero estará terminado en noviembre o diciembre como pronto.' },
        { f: 'Equipo del Plan B', t: 'Si chocamos con los soportes de acero bajo tierra, la perforadora podría romperse.' },
        { f: 'Responsable de finanzas', t: 'Ejecutar los tres planes a la vez triplica el costo. Con un plan basta.', why: 'En realidad, el Plan B llegó primero, incluso después de que su perforadora se rompiera en el camino. Si hubieran elegido un solo plan, perderlo habría costado semanas o meses.' }
      ],
      inv: 'Revisaste en qué se basa la estimación de cada equipo. Cada plan tiene varias cosas que podrían detenerlo a mitad de camino.',
      adv: {
        c: 'Nadie sabe cuál tendrá éxito. Como precio de unas vidas, el triple del costo no es demasiado.',
        a: 'Pongamos todo en el plan más rápido y saquémoslos aunque sea un día antes.',
        d: 'Para la mejor relación costo-beneficio, debemos concentrarnos en el Plan A, que tiene la mayor probabilidad de éxito.'
      },
      flawWhy: 'Laplace antepuso recortar costos. No multiplicó la probabilidad de que cada plan se estancara por el tiempo que se perdería si ocurría.',
      opt: [
        { l: 'Concentrarse en el Plan A, el más seguro', d: 'Contener los costos y perforar de la forma confiable.',
          ok: 'El Plan A avanzó de forma constante. Pero ahora parece que el rescate se irá a diciembre.',
          ng: 'Incluso el Plan A encontró roca inesperadamente dura, lo que causó más retrasos.',
          tl: 'El rescate se reduce a un plan y se retrasa hasta fin de año' },
        { l: 'Ejecutar los tres planes a la vez', d: 'Triplica el costo, pero basta con que uno tenga éxito. Diles a las familias con prudencia: «Puede tardar hasta Navidad».',
          ok: 'La perforadora del Plan B chocó con un soporte de acero y se rompió a mitad de camino. La repararon, siguió adelante y llegó al refugio el 9 de octubre. Fue más de dos meses antes de la fecha prudente que diste.',
          ng: 'Todos los planes tuvieron problemas. Pero como avanzaban en paralelo, el trabajo nunca se detuvo.' },
        { l: 'Apostar por el Plan C, quizá el más rápido', d: 'Ponerlo todo en sacarlos aunque sea un día antes.',
          ok: 'El Plan C tardó mucho en montarse, pero una vez que empezó a perforar, fue rápido.',
          ng: 'Montar el gigantesco equipo del Plan C tomó mucho más de lo previsto.',
          tl: 'La apuesta por el Plan C sale mal. Los retrasos de montaje frenan el rescate' }
      ],
      hist: 'El gobierno ejecutó los tres planes a la vez. Al principio les dijo a las familias que el rescate «podría tardar hasta Navidad». La perforadora del Plan B se rompió en el camino, pero fue la primera en llegar, el 9 de octubre.',
      lesson: 'Cuando el fracaso no es una opción, elige respaldos antes que eficiencia. Dar un pronóstico prudente también es una decisión que protege la confianza.',
      histTl: 'Tres planes en paralelo. El Plan B llega primero'
    },
    {
      clock: '12 de octubre, 2010', title: '¿Quién sube primero?',
      sit: 'La cápsula de rescate «Fénix» está lista. Mide unos 53 cm de ancho. Subirá a los hombres de uno en uno, y cada viaje tomará más de diez minutos. Primero baja un rescatista. La pregunta es en qué orden subir a los 33. Bajo tierra, el jefe de turno Luis Urzúa ha mantenido la comida racionada y al grupo en orden durante 69 días.',
      rep: [
        { f: 'Equipo médico', t: 'Si alguien se descompensa dentro de la cápsula, no podremos hacer nada. Los primeros deben ser hombres capaces de manejar problemas.' },
        { f: 'Equipo técnico', t: 'Los primeros viajes son los que más probablemente revelen problemas en la cápsula.' },
        { f: 'Opinión pública', t: 'El mundo entero sigue la transmisión. Muchos dicen que los más débiles deben salir primero.', why: 'Los primeros viajes también eran pruebas de la cápsula. Si algo fallaba, un hombre debilitado no podría manejarlo. El equipo médico decidió que los primeros fueran fuertes y serenos.' }
      ],
      inv: 'Repasaste el procedimiento con el equipo técnico. Si algo falla en los primeros viajes, lo importante es que el hombre de adentro pueda informar qué ocurre y resolverlo por sí mismo.',
      adv: {
        c: 'Debemos salvar primero a los más débiles. Es el orden natural y humano.',
        a: 'Los primeros viajes sirven también como prueba de la cápsula. Enviemos primero a los hombres que aún pueden moverse bien.',
        d: 'En términos de equidad, un sorteo es la opción con menos probabilidades de generar objeciones.'
      },
      flawWhy: 'El instinto de Minerva parece correcto. Pero pasó por alto el riesgo técnico: los primeros viajes también eran pruebas de la cápsula.',
      opt: [
        { l: 'Fuertes y serenos primero; el líder al final', d: 'Primero, hombres en forma que puedan informar con claridad. Luego, los más débiles. Urzúa, el líder, sube al final.',
          ok: 'Florencio Ávalos fue el primero en llegar a la superficie. Unas 22 horas después, Urzúa, el último, pisó la superficie y abrazó al presidente. Los 33 hombres fueron rescatados.',
          ng: 'La cápsula necesitó ajustes a mitad de la operación. Aun así, todos llegaron a salvo a la superficie.' },
        { l: 'Subir primero a los más débiles', d: 'Salvar las vidas en mayor riesgo, y salvarlas con seguridad.',
          ok: 'La cápsula funcionó sin problemas, y los hombres más débiles llegaron a salvo a la superficie.',
          ng: 'En el primer viaje, la cápsula se detuvo a mitad de camino, y el minero que iba adentro se descompensó.',
          tl: 'Los más débiles suben primero, y una falla de la cápsula crea una situación peligrosa' },
        { l: 'Hacer un sorteo', d: 'Usar un método justo del que nadie pueda quejarse.',
          ok: 'Nadie se quejó del orden. Todos llegaron a la superficie.',
          ng: 'El minero que salió primero en el sorteo no se encontraba bien y no pudo manejar una pequeña falla de la cápsula.',
          tl: 'El orden del rescate se decide por sorteo' }
      ],
      hist: 'En la noche del 12 de octubre, el rescatista Manuel González bajó primero. El primer minero en subir fue Florencio Ávalos, que estaba en forma y sereno. El último fue el jefe de turno Luis Urzúa. El 13 de octubre, los 33 hombres fueron rescatados en unas 22 horas. Era el día 69 desde que quedaron atrapados.',
      lesson: 'El «orden correcto» no se decide solo por valores. Depende de cuál sea el mayor riesgo en ese momento.',
      histTl: 'Día 69: los 33 hombres rescatados'
    }
  ]
};

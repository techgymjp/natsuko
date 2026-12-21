window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Los envenenamientos con Tylenol`,
  sub: `La decisión de 31 millones de frascos`,
  year: `septiembre a noviembre de 1982`,
  place: `Sede de Johnson & Johnson, New Brunswick, Nueva Jersey`,
  role: `Presidente de Johnson & Johnson`,
  roleNote: `En el lugar de James Burke`,
  meters: [`Seguridad del consumidor`, `Confianza pública`, `Supervivencia de la empresa`],
  intro: [
    `1982. El analgésico Tylenol es uno de los medicamentos más usados en los hogares de Estados Unidos.`,
    `Tiene más de un tercio de su mercado y es un pilar de las ganancias de la empresa.`,
    `La empresa tiene un documento llamado “Nuestro Credo”, escrito por un miembro de la familia fundadora. La primera responsabilidad que menciona es hacia las personas que usan sus productos.`,
    `Eres el presidente de la empresa. Acaba de llegar una noticia increíble desde la zona de Chicago.`
  ],
  endings: [
    { title: `Confianza recuperada`, text: `Tylenol volvió a los estantes de las tiendas y los clientes regresaron. Tu manera de manejar la crisis aumentó la confianza del público en la empresa.` },
    { title: `Un nombre dañado`, text: `La empresa sobrevivió. Pero los consumidores recordaron por mucho tiempo tus titubeos.` },
    { title: `La confianza se derrumba`, text: `El nombre Tylenol quedó asociado al veneno hasta desaparecer.` }
  ],
  epilogue: `En la historia real, durante unos días a partir de finales de septiembre de 1982, siete personas de la zona de Chicago murieron tras tomar cápsulas de Tylenol adulteradas con cianuro. La empresa retiró unos 31 millones de frascos en todo el país, con un costo que se calcula en unos 100 millones de dólares. En noviembre relanzó Tylenol en un nuevo empaque con tres sellos, y su participación de mercado se recuperó con fuerza en cerca de un año. El caso convirtió los empaques a prueba de manipulación en el estándar de la industria, y después llegó una ley federal contra la manipulación de productos. Cuando ocurrió otro caso de manipulación en 1986, la empresa dejó de vender cápsulas por completo. El responsable de los envenenamientos de 1982 nunca fue encontrado.`,
  turns: [
    {
      clock: `30 de septiembre de 1982`,
      title: `El primer informe`,
      sit: `En los últimos dos días, más o menos, varias personas cerca de Chicago han muerto de repente. Entre ellas hay una niña de 12 años y tres miembros de una misma familia. Las autoridades que investigan las muertes notaron que todas las víctimas habían tomado cápsulas de Tylenol Extra Fuerte. Según informes, se encontró cianuro en las cápsulas. Los periodistas no dejan de llamar.`,
      rep: [
        { f: `Relaciones públicas`, t: `Las cápsulas en cuestión parecen venir del mismo número de lote. Canales de televisión de todo el país empezaron a difundir la noticia.` },
        { f: `Ventas`, t: `No está comprobado que Tylenol haya causado estas muertes. Lo más probable es que sea una coincidencia. Hacer ruido solo dañará las ventas.`, why: `Ya se habían encontrado cápsulas con cianuro en los frascos que estaban junto a las víctimas. Era demasiado tarde para explicarlo como una coincidencia.` },
        { f: `Asuntos médicos`, t: `Incluso una pequeña cantidad de cianuro puede matar en minutos. Si la gente toma ahora los frascos que tiene en casa, morirán más.` }
      ],
      inv: `Confirmaste directamente con las autoridades de Chicago. Se encontraron cápsulas con cianuro en los frascos de los que tomaron las víctimas. No es una coincidencia.`,
      adv: {
        c: `Aunque no sepamos la causa, está muriendo gente. Primero pidamos a todos que dejen de tomarlo y retiremos ese lote.`,
        a: `Movámonos primero. Si la empresa emite su propia advertencia, controlamos la narrativa.`,
        d: `Este medicamento vende decenas de millones de frascos al año. Estadísticamente, unas cuantas muertes bien podrían ser una coincidencia. Deberíamos esperar a tener los hechos confirmados.`
      },
      flawWhy: `Laplace calculó las probabilidades a partir de las ventas totales. Omitió lo que hacía distinto este caso: las víctimas habían tomado el mismo producto en la misma zona.`,
      opt: [
        { l: `Emitir una advertencia y retirar el lote`, d: `Forma un equipo de crisis. Pide a los consumidores que dejen de tomar el producto, retira el lote afectado y suspende los anuncios de televisión.`,
          ok: `La empresa emitió su propia advertencia y abrió una línea telefónica para consultas. La prensa informó que la empresa no ocultaba nada.`,
          ng: `La advertencia salió, pero la información era confusa y las tiendas de muchos lugares cayeron en el desorden.` },
        { l: `Callar hasta confirmar los hechos`, d: `Espera la investigación oficial y responde solo “en investigación” hasta entonces.`,
          ok: `La investigación avanzó. Pero todo ese tiempo los frascos siguieron en los estantes de los hogares.`,
          ng: `El silencio se interpretó como señal de que la empresa ocultaba algo. Los consumidores siguieron inquietos y los rumores se propagaron.`,
          tl: `La empresa guarda silencio y no se retiran los frascos que quedan en los hogares.` },
        { l: `Anunciar que “el producto no tiene ningún problema”`, d: `Destaca que el control de calidad en las plantas es impecable y limita el daño a las ventas.`,
          ok: `Las ventas se sostuvieron un tiempo. Pero informes posteriores criticaron la declaración por prematura.`,
          ng: `Justo después de la declaración, se informó de una nueva víctima. La palabra de la empresa perdió toda credibilidad.`,
          tl: `La empresa dice que el producto es seguro. Justo después se informa de una nueva víctima.` }
      ],
      hist: `Burke creó un equipo de crisis dentro de la empresa. La empresa pidió a los consumidores que dejaran de tomar el producto, retiró el lote afectado y suspendió su publicidad de Tylenol. También respondió a las preguntas de la prensa y las autoridades.`,
      lesson: `Cuando aún no conoces la causa, primero bloquea las vías por las que el daño se propaga. Hay situaciones que no permiten confirmar primero y actuar después.`,
      histTl: `Emitió una advertencia, retiró el lote y suspendió los anuncios`
    },
    {
      clock: `Principios de octubre de 1982`,
      title: `¿La planta o la tienda?`,
      sit: `El número de muertos llegó a siete. Todos los frascos con cápsulas envenenadas se vendieron en tiendas de los alrededores de Chicago. La gran pregunta es dónde entró el veneno. Si fue dentro de una planta, los frascos de todo el país están en peligro. Si fue después de que los frascos llegaran a las tiendas, alguien los compró, les puso veneno y los devolvió a los estantes. Se acerca una conferencia de prensa.`,
      rep: [
        { f: `Manufactura`, t: `Entre los frascos con veneno hay algunos fabricados en dos plantas distintas, una en Pensilvania y otra en Texas.` },
        { f: `Gerente de planta`, t: `En nuestras plantas no hay nada de cianuro. En la conferencia de prensa puedes afirmar rotundamente que el veneno entró fuera de la planta.`, why: `En realidad, en un laboratorio de control de calidad de la planta se usaba una pequeña cantidad de cianuro. Se mantenía lejos de la producción, pero la afirmación de que no había “nada de cianuro” era falsa, y la empresa tuvo que corregirla después.` },
        { f: `Abogados externos`, t: `Evita decir cualquier cosa que pueda interpretarse como que la empresa admite su responsabilidad. Hay riesgo de demandas.` }
      ],
      inv: `Hiciste revisar uno por uno los registros de inventario de las plantas. El laboratorio de control de calidad tenía una pequeña cantidad de cianuro para pruebas. Se mantenía lejos del área de producción.`,
      adv: {
        c: `Digamos solo lo que sabemos y corrijamos nosotros mismos cualquier error. Si descubren una sola mentira, se dudará de cada palabra que digamos.`,
        a: `El gerente de planta dice que no hay nada. Declaremos con fuerza que la planta no tiene nada que ver y protejamos el nombre de la empresa.`,
        d: `Para minimizar el riesgo de demandas, lo racional es hablar menos. Deberíamos guardar silencio hasta que termine la investigación.`
      },
      flawWhy: `Ares quería usar las palabras del gerente de planta sin verificarlas. Si “nada de cianuro” resultaba falso, también se dudaría de cualquier otra declaración de la empresa.`,
      opt: [
        { l: `Declarar que la planta no tuvo nada que ver`, d: `Afirma rotundamente en la conferencia de prensa: “En nuestras plantas no hay nada de cianuro. El veneno entró afuera”.`,
          ok: `La conferencia de prensa se vio firme. Pero los periodistas quieren ver el interior de la planta con sus propios ojos.`,
          ng: `Unos días después, se informó que el laboratorio de la planta tenía cianuro. Acusaron a la empresa de mentir.`,
          tl: `La empresa dice que no hay cianuro en sus plantas. Después se revela que lo guardaban en un laboratorio.` },
        { l: `Revelar los hechos y corregir tus errores`, d: `Abre las plantas a los investigadores. Explica que hay productos de dos plantas implicados y anuncia tú mismo el cianuro del laboratorio.`,
          ok: `Los productos venían de plantas distintas y las víctimas estaban solo en la zona de Chicago. La investigación se inclinó por alguien que manipuló los frascos después de que llegaran a las tiendas. La prensa elogió la franqueza de la empresa.`,
          ng: `Lo del laboratorio despertó sospechas por un tiempo. Pero como la empresa lo anunció primero, no se convirtió en una desconfianza profunda.` },
        { l: `Callar hasta tener resultados`, d: `Prepárate para las demandas y reduce al mínimo las conferencias de prensa.`,
          ok: `No hubo errores legales. Pero la prensa empezó a informar que la empresa no daba la cara.`,
          ng: `Durante el silencio, se propagó el rumor de que la culpa era de la propia planta.`,
          tl: `La empresa evita a la prensa y se propaga el rumor de un accidente en la planta.` }
      ],
      hist: `La empresa cooperó con la investigación. Los frascos envenenados se habían fabricado en plantas distintas, y las víctimas se concentraban alrededor de Chicago. Esto apuntaba a alguien que manipuló los frascos después de que llegaran a las tiendas. Según informes, la empresa corrigió su primera declaración y reveló por su cuenta que un laboratorio de una planta tenía una pequeña cantidad de cianuro.`,
      lesson: `En plena crisis, para ganar confianza importa más la exactitud que la rapidez. Cuando encuentres un error, corrígelo tú antes de que otro lo señale.`,
      histTl: `Abrió las plantas a los investigadores y corrigió su propio error`
    },
    {
      clock: `5 de octubre de 1982`,
      title: `Un retiro nacional`,
      sit: `Lo más probable es que la manipulación ocurriera en las tiendas. Todas las víctimas estaban en la zona de Chicago. Pero en California se informó de lo que parece una manipulación de Tylenol por imitación. Retirar las cápsulas de todas las tiendas del país significaría unos 31 millones de frascos y un costo del orden de 100 millones de dólares. Según informes, algunas autoridades veían con recelo un retiro nacional, porque le haría sentir al envenenador que había ganado.`,
      rep: [
        { f: `Finanzas`, t: `Un retiro nacional se comería buena parte de la ganancia anual de la empresa. Si lo limitamos a una región, la pérdida sería una fracción de eso.` },
        { f: `Enlace con el gobierno`, t: `Un retiro nacional es una reacción exagerada. Casi no hay posibilidad de que pase lo mismo fuera de Chicago.`, why: `Ya se había informado de lo que parecía un caso por imitación fuera de Chicago. Una vez que el método se conoció por las noticias, podía ocurrir en cualquier tienda.` },
        { f: `Línea de atención al consumidor`, t: `Llueven llamadas de todo el país preguntando si los frascos que tienen en casa son seguros. Mucha gente quiere cambiar sus cápsulas por tabletas.` }
      ],
      inv: `Hiciste reunir informes de todo el país. El caso de California parece ser una imitación, y el método es ampliamente conocido por las noticias. No hay base para decir que fuera de Chicago no hay peligro.`,
      adv: {
        c: `Las autoridades también son cautelosas. Retiremos solo en la zona de Chicago, donde estaban las víctimas, y mantengamos las advertencias en el resto.`,
        a: `Retira en todo el país y promete cambiar las cápsulas por tabletas. Una medida a medias nos costará todavía más confianza.`,
        d: `Todas las víctimas estaban en la zona de Chicago. En términos de costo y beneficio, un retiro regional es lo óptimo.`
      },
      flawWhy: `Minerva creyó que seguir la cautela de las autoridades era la opción prudente. Con imitadores apareciendo, los frascos que quedaban en los hogares ya eran el mayor peligro.`,
      opt: [
        { l: `Retirar las cápsulas en todo el país`, d: `Retira las cápsulas de Tylenol de todas las tiendas del país. Pide a la gente que cambie gratis las cápsulas que tenga en casa por tabletas.`,
          ok: `Se retiraron unos 31 millones de frascos. La pérdida fue enorme, pero se vio que la empresa ponía primero a los consumidores.`,
          ng: `El retiro costó más de lo previsto y el precio de la acción cayó. Aun así, los consumidores quedaron protegidos.` },
        { l: `Retirar solo en la zona de Chicago`, d: `Retira el producto de las tiendas de la región afectada y mantén las advertencias en el resto.`,
          ok: `La pérdida se contuvo. Pero en otras regiones los consumidores miran con inquietud los frascos de sus tiendas.`,
          ng: `Se encontró una manipulación en otro estado. A la empresa le preguntaron con dureza por qué no había retirado en todo el país.`,
          tl: `El retiro se limita a la zona de Chicago. Se encuentra una manipulación en otro estado.` },
        { l: `No retirar y confiar en advertencias y controles`, d: `Refuerza las inspecciones en las tiendas y pide a los consumidores que revisen con cuidado sus frascos.`,
          ok: `Por suerte, no hubo nuevas víctimas. Pero la postura de la empresa recibió duras críticas.`,
          ng: `Un frasco pasó los controles de las tiendas y hubo nuevos daños.`,
          tl: `No hay retiro, solo controles en tiendas. Hay nuevos daños.` }
      ],
      hist: `Hacia el 5 de octubre, la empresa decidió retirar las cápsulas de Tylenol en todo el país. Según informes, el retiro abarcó unos 31 millones de frascos con un costo de unos 100 millones de dólares. La empresa pidió a la gente que cambiara las cápsulas que tenía en casa por tabletas.`,
      lesson: `Cuando pongas vidas en la balanza contra costos, compara lo que perderías en el peor caso. En una crisis donde pueden surgir imitadores, la zona donde ocurrió el daño no es la única en riesgo.`,
      histTl: `Retiró unos 31 millones de frascos de cápsulas en todo el país`
    },
    {
      clock: `Mediados de octubre de 1982`,
      title: `¿Abandonar la marca?`,
      sit: `El retiro terminó. Pero según informes, la participación de mercado de Tylenol cayó de más de un tercio a menos del 10 por ciento. Muchos en el mundo de la publicidad dicen que el nombre nunca volverá a vender. ¿Empiezas de cero con un nombre nuevo o vuelves como Tylenol? El envenenador no ha sido atrapado.`,
      rep: [
        { f: `Agencia de publicidad`, t: `Un nombre ligado al veneno nunca se recupera. Deberías empezar de cero con un nombre nuevo.`, why: `La investigación de la empresa mostró que muchos consumidores no culpaban a la empresa, y muchos dijeron que volverían cuando el producto fuera seguro. De hecho, Tylenol recuperó gran parte de su participación sin cambiar de nombre.` },
        { f: `Investigación de mercado`, t: `La mayoría de los consumidores ve a la empresa como una víctima. Muchos dicen que volverán cuando se demuestre que es seguro.` },
        { f: `Relaciones públicas`, t: `Los noticieros de televisión piden que el propio presidente de la empresa se presente.` }
      ],
      inv: `Examinaste con detalle la investigación de mercado. Muchos antiguos usuarios dicen que volverán a comprar cuando el empaque sea seguro.`,
      adv: {
        c: `Conservar el nombre demuestra que no huimos. Deberías dar la cara en público y explicar.`,
        a: `Si dejamos el nombre ahora, gana el envenenador. Recuperémoslo de frente.`,
        d: `La imagen favorable de la marca cayó en picada. Los datos históricos muestran que un nombre nuevo se recupera más rápido.`
      },
      flawWhy: `Laplace solo miró la caída de la imagen favorable. Omitió la investigación que mostraba que los consumidores veían a la empresa como víctima, no como culpable.`,
      opt: [
        { l: `Conservar el nombre Tylenol y hablar en público`, d: `Sal tú mismo en televisión y explica lo que pasó y cómo respondió la empresa. Conserva el nombre y promete que volverá en una forma segura.`,
          ok: `Burke apareció en noticieros y habló con franqueza. Entre los consumidores creció la sensación de que esperaban el regreso de Tylenol.`,
          ng: `Sus apariciones fueron bien recibidas, pero las ventas no se recuperaron de inmediato.` },
        { l: `Empezar de cero con un nombre nuevo`, d: `Deja un nombre ligado al recuerdo del veneno.`,
          ok: `El nombre nuevo se aceptó sin confusión. Pero muchos clientes de toda la vida se alejaron.`,
          ng: `Nadie conocía el nombre nuevo, y solo quedó la impresión de que la empresa cambió de nombre para huir.`,
          tl: `Se abandona el nombre Tylenol por una marca nueva.` },
        { l: `Desaparecer hasta que pase el escándalo`, d: `Espera a que la prensa se calme y vuelve discretamente con el tiempo.`,
          ok: `El escándalo se calmó. Pero los analgésicos rivales habían llenado los estantes.`,
          ng: `Mientras la empresa callaba, los rivales se quedaron con los clientes de Tylenol.`,
          tl: `La empresa guarda silencio y los analgésicos rivales se adueñan de los estantes.` }
      ],
      hist: `Burke no renunció al nombre Tylenol. Apareció en noticieros de televisión y en otros espacios para explicar la respuesta de la empresa. La investigación de la propia empresa también mostró que muchos consumidores volverían cuando se demostrara que era seguro.`,
      lesson: `“Todos lo dicen” no es lo mismo que lo que muestran los datos. Antes de decidir, verifica qué dicen los propios clientes.`,
      histTl: `Conservó el nombre Tylenol. El presidente dio explicaciones en televisión en persona.`
    },
    {
      clock: `Noviembre de 1982`,
      title: `El relanzamiento`,
      sit: `Llegó el momento de volver a poner Tylenol en las tiendas. La cuestión es si puedes traerlo de vuelta en una forma que nunca más permita el mismo método. Hacer el empaque a prueba de manipulación costará esfuerzo y dinero. Mientras tanto, los analgésicos rivales ganaron participación.`,
      rep: [
        { f: `Ingeniero de empaque`, t: `Pegamos las solapas de la caja, envolvemos el cuello del frasco con plástico y sellamos la boca con papel de aluminio. Con tres sellos, cualquier apertura siempre deja huella.` },
        { f: `Ventas`, t: `Los consumidores ya están olvidando el caso, incluso sin empaque nuevo. Vuelve a ponerlo en los estantes con su forma anterior ya mismo, y las ventas regresarán.`, why: `Los consumidores no lo habían olvidado. Muchos dijeron que no comprarían a menos que pudieran ver por sí mismos que era seguro.` },
        { f: `Funcionario del gobierno`, t: `La Administración de Alimentos y Medicamentos (FDA) prepara normas que exigirían empaques a prueba de manipulación.` }
      ],
      inv: `Hiciste entrevistar a compradores en las tiendas. La mayoría recuerda el caso y dice que no comprará a menos que el empaque muestre si fue abierto.`,
      adv: {
        c: `Hagamos que la seguridad se vea. Tres sellos cuestan dinero, pero son la forma más rápida de recuperar la confianza.`,
        a: `Los rivales nos están quitando los estantes. Deberíamos volver con la forma anterior lo antes posible.`,
        d: `Deberíamos esperar a que se fijen las normas. Si toda la industria asume el mismo costo, nuestra desventaja competitiva es cero.`
      },
      flawWhy: `Ares solo miró qué tan rápido recuperar los estantes. Omitió lo que perdería la empresa si se volviera a usar el mismo método.`,
      opt: [
        { l: `Relanzar con empaque de triple sello`, d: `Vuelve con un empaque a prueba de manipulación. Reparte cupones de descuento y haz que la fuerza de ventas explique los cambios directamente a médicos y farmacias.`,
          ok: `Tylenol volvió a las tiendas con su nuevo empaque, y su participación se recuperó con fuerza en cerca de un año. Los empaques que muestran si fueron abiertos pronto se volvieron el estándar de la industria.`,
          ng: `El empaque era caro y la recuperación llevó tiempo. Aun así, los clientes volvieron poco a poco.` },
        { l: `Volver de inmediato con el empaque anterior`, d: `Prioriza recuperar los estantes.`,
          ok: `Los estantes se recuperaron rápido. Pero muchos compradores tomaban un frasco y lo volvían a dejar.`,
          ng: `Lo que parecía otra manipulación por imitación afectó un frasco con el empaque anterior.`,
          tl: `Se relanza con el empaque anterior. Ocurre otra manipulación por imitación.` },
        { l: `Esperar las normas del gobierno`, d: `Vuelve cuando exista el estándar de la industria, con un empaque que lo cumpla.`,
          ok: `Volvió con un empaque que cumplía el estándar. Pero ya estaba a la par de sus rivales, y la salida tardía le pasó factura.`,
          ng: `Mientras esperabas, los rivales afianzaron su participación y el espacio de Tylenol en los estantes se redujo.`,
          tl: `Esperar las normas retrasa el relanzamiento. Los rivales ganan participación de mercado.` }
      ],
      hist: `En noviembre de 1982, la empresa relanzó Tylenol en un empaque con tres sellos: solapas de caja pegadas, un sello alrededor del cuello del frasco y un sello de aluminio sobre la boca. Repartió cupones de descuento, y su fuerza de ventas visitó a profesionales de la salud para dar explicaciones. Según informes, su participación se recuperó con fuerza en cerca de un año.`,
      lesson: `Para recuperar la confianza, hacer visible la seguridad es más poderoso que decir “es seguro”.`,
      histTl: `Relanzó Tylenol con un empaque de triple sello a prueba de manipulación`
    }
  ]
};

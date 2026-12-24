window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `La carrera al Polo Sur`,
  sub: `En trineo de perros hasta el polo`,
  year: `1910 a 1912`,
  place: `Framheim, bahía de las Ballenas, barrera de hielo de Ross, Antártida`,
  role: `Jefe de la expedición antártica`,
  roleNote: `En el lugar de Roald Amundsen`,
  meters: [`Vidas de la expedición`, `Perros y provisiones`, `Camino al polo`],
  intro: [
    `1909. Exploradores estadounidenses anuncian, uno tras otro, que han llegado al Polo Norte.`,
    `El explorador noruego Amundsen se preparaba para ir al Polo Norte a bordo del Fram, un barco que le prestó Fridtjof Nansen.`,
    `Si el Polo Norte ya no puede ser una “primicia”, la única gran meta que queda es el Polo Sur. La expedición británica de Robert Falcon Scott también está por partir hacia allá.`,
    `Eres el jefe de la expedición. El Fram ya salió de Noruega y navega hacia el sur.`
  ],
  endings: [
    { title: `En el polo, y todos a casa`, text: `Cinco hombres pisaron el Polo Sur, y todos ellos regresaron a Framheim. Una planificación cuidadosa mantuvo con vida a la gente en el continente más frío.` },
    { title: `Una llegada costosa`, text: `Llegaste al polo. Pero perdiste la unidad de tu expedición y buena parte de las provisiones, y quedaron recuerdos amargos.` },
    { title: `Un sueño perdido en el hielo`, text: `La expedición nunca llegó al polo y no tuvo más remedio que dar la vuelta en medio de un frío atroz.` }
  ],
  epilogue: `En la historia real, Amundsen y cuatro compañeros llegaron al Polo Sur el 14 de diciembre de 1911; fueron las primeras personas en lograrlo. Tras un viaje de unos tres meses, los cinco regresaron a Framheim el 25 de enero de 1912. El grupo de cinco de Scott llegó al polo el 17 de enero de 1912 y encontró la bandera y la tienda noruegas. Los cinco murieron en el regreso, y sus cuerpos fueron hallados en noviembre de ese año. Scott siguió escribiendo en su diario hasta sus últimos días.`,
  turns: [
    {
      clock: `Septiembre de 1910, Madeira`,
      title: `Revelar el destino`,
      sit: `El Fram ha hecho escala en Madeira, en el Atlántico. La mayoría de la tripulación cree que se dirige al Ártico. Pero tú has decidido en secreto ir al Polo Sur. Muy pocos conocen el plan. El dinero reunido para una expedición ártica y el barco prestado por Nansen estaban destinados al Ártico. En la Antártida, la expedición británica de Scott ya lleva ventaja en sus preparativos.`,
      rep: [
        { f: `Segundo al mando`, t: `Si seguimos hacia el sur, tarde o temprano la tripulación se dará cuenta. Si seguimos ocultándolo, no conservaremos su confianza en el hielo.` },
        { f: `Un tripulante`, t: `Simplemente no le digamos nada a Scott. Si no lo sabe, no se apurará.`, why: `Perseguir la misma meta sin avisar al otro sería denunciado después como un ataque a traición. Tarde o temprano se iba a saber que el Fram navegaba hacia el sur.` },
        { f: `Enlace en Noruega`, t: `Muchos de los que aportaron dinero creen que este es un plan para el Ártico.` }
      ],
      inv: `Revisaste los planes de abastecimiento y de puertos. Ir al sur implica hacer escala en puertos de Australia o Nueva Zelanda, donde se correrá la voz. No hay forma de mantenerlo oculto.`,
      adv: {
        c: `A quienes nos apoyan les prometimos el Ártico. Primero debemos avisar a Noruega y obtener permiso antes de seguir.`,
        a: `Díselo aquí mismo a toda la tripulación, y avísale también a Scott. Compitamos a cara descubierta.`,
        d: `Cuanto menos revelemos, más tardará el otro en reaccionar. No avisarle a Scott aumenta nuestras probabilidades de llegar primero.`
      },
      flawWhy: `Laplace solo calculó cuánto se retrasaría el rival. Dejó fuera el honor y el apoyo que perderías si después se viera como un ataque a traición.`,
      opt: [
        { l: `Avisa a la tripulación y telegrafía a Scott`, d: `En Madeira, di a toda la tripulación que van a la Antártida y que quien quiera irse puede hacerlo. Envía a Scott un telegrama breve.`,
          ok: `Todos los tripulantes aceptaron ir a la Antártida. El telegrama solo decía que el Fram se dirigía al Antártico. La carrera ya era pública.`,
          ng: `La tripulación aceptó, pero en casa el cambio de plan provocó sorpresa y críticas.` },
        { l: `Sigue sin avisar a Scott`, d: `Habla de la Antártida solo con la tripulación y ocúltalo al mundo exterior.`,
          ok: `El plan siguió oculto mientras navegabas al sur. Pero te preocupa la reacción cuando salga a la luz.`,
          ng: `El plan se filtró en un puerto del camino. En Gran Bretaña se extendió el grito de “¡ataque a traición!”.`,
          tl: `Pone rumbo a la Antártida sin avisar a Scott. Luego lo denuncian como un ataque a traición.` },
        { l: `Vuelve a Noruega a pedir permiso`, d: `Explica el cambio de plan a quienes aportan, obtén su consentimiento y vuelve a zarpar.`,
          ok: `La mayoría de quienes aportaban aceptó. Pero la partida se retrasó un año y perdiste todo un verano antártico.`,
          ng: `La fuerte oposición al cambio de plan hizo que se retirara parte del dinero.`,
          tl: `Regresa a casa para explicar el cambio de plan. El viaje a la Antártida se retrasa un año.` }
      ],
      hist: `En Madeira, Amundsen dijo a la tripulación que iban a la Antártida. Se dice que todos aceptaron. Envió a Scott un telegrama breve: “Me permito informarle que el Fram se dirige al Antártico”. Scott lo recibió en Australia.`,
      lesson: `Ser honesto con un rival también protege tu propio honor. Si algo no puede mantenerse oculto, sé el primero en revelarlo.`,
      histTl: `Habló de la Antártida a la tripulación y telegrafió a Scott`
    },
    {
      clock: `Enero de 1911, bahía de las Ballenas`,
      title: `¿Perros o ponis?`,
      sit: `El Fram ha llegado a la bahía de las Ballenas, en la barrera de hielo de Ross. Aquí construirás tu base de invierno, Framheim. El polo está a más de 1,300 km. La forma de transportar la carga lo decidirá todo. El barco trajo unos 100 perros de Groenlandia. Se informa que el grupo de Scott planea combinar ponis, trineos motorizados y perros, y que al final los hombres tirarán de los trineos. Antes del invierno, además, debes instalar depósitos de provisiones a lo largo de la ruta al polo.`,
      rep: [
        { f: `Encargado de los perros`, t: `Los perros pueden correr mucho con poca comida. Un perro que se debilita también puede servir de alimento para los demás perros y para los hombres.` },
        { f: `Un tripulante`, t: `Los perros no pueden recorrer largas distancias sobre la barrera de hielo. Los ponis, como los que usan los británicos, pueden arrastrar cargas más pesadas.`, why: `Los ponis sudan y sufren con el frío y la nieve. Además, hay que transportar su forraje. En su expedición por el Paso del Noroeste, Amundsen había aprendido de los pueblos del extremo norte a usar trineos de perros.` },
        { f: `Topógrafo`, t: `Si marcamos cada depósito con una línea de banderas que se extienda varios kilómetros a cada lado, podremos encontrarlo aunque nos desviemos un poco del rumbo.` }
      ],
      inv: `Repasaste los registros del Ártico. Los perros no se enfrían sobre la nieve y necesitan poca comida. Los ponis soportan mal el frío y la nieve profunda.`,
      adv: {
        c: `El plan de usar los perros como alimento es duro, pero es para proteger vidas humanas. Armemos el plan con base en los números.`,
        a: `Apuesta por la velocidad con perros y esquís. Debemos instalar depósitos lo más al sur posible antes del invierno.`,
        d: `En peso arrastrado por animal, los ponis superan por mucho a los perros. Con ponis se maximiza la carga.`
      },
      flawWhy: `Laplace solo comparó cuánto peso podía arrastrar un animal. Dejó fuera la resistencia al frío y el peso del forraje.`,
      opt: [
        { l: `Usa trineos de perros y esquís, y come perros`, d: `Lleva la carga en trineos de perros mientras los hombres van en esquís. A medida que la carga se aligere, reduce el número de perros y úsalos como alimento. Instala depósitos antes del invierno.`,
          ok: `Para el otoño, había depósitos desde los 80 hasta los 82 grados de latitud sur. Las líneas de banderas marcarían el camino de regreso.`,
          ng: `Varios perros se debilitaron al instalar los depósitos. Aun así, los depósitos quedaron en su lugar.` },
        { l: `Usa ponis y trineos motorizados`, d: `Transporta cargas pesadas de una sola vez, con los perros como apoyo.`,
          ok: `Los ponis arrastraron cargas pesadas. Pero empiezan a debilitarse con el frío, y el peso del heno se hace sentir.`,
          ng: `Los ponis se debilitaron uno tras otro con el frío y los trineos motorizados se averiaron. La carga quedó abandonada sobre la barrera de hielo.`,
          tl: `Parte con ponis y trineos motorizados. Los ponis se debilitan con el frío y la carga no se puede mover.` },
        { l: `Que los hombres tiren de los trineos`, d: `Confía en tus propias fuerzas, no en los animales.`,
          ok: `La expedición avanzó poco a poco. Pero los hombres están muy agotados.`,
          ng: `Arrastrando trineos pesados día tras día, los hombres casi se desplomaron de hambre y congelaciones.`,
          tl: `Los hombres tiran ellos mismos de los trineos y quedan agotados.` }
      ],
      hist: `Amundsen planeó viajar con trineos de perros y esquís. Desde el principio contaba con reducir el número de perros a medida que la carga se aligerara y usarlos como alimento. Antes del invierno instaló depósitos desde los 80 hasta los 82 grados sur y los marcó con líneas de banderas.`,
      lesson: `Al elegir tus herramientas, mira lo que funciona en el terreno real, no el rendimiento en el papel. El saber de quienes conocen la tierra puede superar a los números.`,
      histTl: `Eligió trineos de perros y esquís, e instaló depósitos hasta los 82 grados sur`
    },
    {
      clock: `Principios de septiembre de 1911`,
      title: `Hora de partir`,
      sit: `El largo invierno termina. La primavera antártica apenas comienza, y algunos días la temperatura baja a unos 50 grados Celsius bajo cero. No puedes dejar de pensar en los trineos motorizados de Scott. No quieres que te ganen. Los perros han recuperado fuerzas durante el invierno. Algunos hombres dicen que aún es muy pronto.`,
      rep: [
        { f: `Observador meteorológico`, t: `En los últimos días ha subido un poco la temperatura. Pero a principios de la primavera el frío suele volver de golpe.` },
        { f: `Un tripulante`, t: `Ya hace menos frío. Llegó la primavera. Si salimos enseguida, seguro le ganamos a Scott.`, why: `El tiempo templado fue solo temporal. Pocos días después de partir, el frío volvió, por debajo de los 50 grados bajo cero, y tanto perros como hombres sufrieron congelaciones.` },
        { f: `Johansen`, t: `Ni los perros ni los hombres pueden llegar lejos con este frío. Debemos esperar un poco más.` }
      ],
      inv: `Revisaste los registros de temperatura del invierno. En muchos años, a un periodo templado en esta época le sigue pronto un frío severo.`,
      adv: {
        c: `No podemos cambiar lo que haga Scott. Lo que sí podemos cambiar es nuestra propia preparación. Esperemos a que ceda el frío.`,
        a: `Está haciendo menos frío. Debemos salir ya, antes de que los trineos motorizados nos saquen ventaja.`,
        d: `En vez de enviar a todos, es más eficiente mandar primero a un grupo pequeño a comprobar el clima.`
      },
      flawWhy: `Ares solo temía que Scott te ganara. Confundió un breve periodo templado con la llegada de la primavera e ignoró el peligro de que volviera el frío.`,
      opt: [
        { l: `Parte ya con los ocho hombres`, d: `Ahora que hace menos frío, todo el grupo sale hacia el polo.`,
          ok: `Poco después de partir, volvió el frío. Perros y hombres sufrieron congelaciones; dejaste la carga en el depósito de los 80 grados y diste la vuelta.`,
          ng: `Varios perros cayeron por el frío. En el regreso la columna se desbandó, y los hombres llegaron a la base en grupos dispersos.` },
        { l: `Espera a que ceda el frío`, d: `Espera hasta octubre, cuando la primavera esté plenamente instalada, y cuida las fuerzas de perros y hombres.`,
          ok: `En octubre el frío cedió. Perros y hombres estaban en excelente forma cuando llegó la hora de partir.`,
          ng: `Mientras esperabas, la inquietud por Scott puso nervioso al grupo. Aun así, todo quedó listo.`,
          tl: `Retrasa la partida hasta octubre y cuida las fuerzas de perros y hombres.` },
        { l: `Envía un grupo pequeño a comprobar`, d: `Manda solo a dos o tres hombres al depósito para revisar el clima y la nieve.`,
          ok: `El grupo de avanzada volvió, pero con congelaciones. Solo averiguaron que todavía hacía demasiado frío.`,
          ng: `El pequeño grupo de avanzada quedó varado por el frío, y quienes fueron a rescatarlo también sufrieron congelaciones.`,
          tl: `Un pequeño grupo de avanzada queda varado por el frío.` }
      ],
      hist: `Amundsen partió con ocho hombres hacia el 8 de septiembre de 1911. Pero a los pocos días volvió el frío, por debajo de los 50 grados bajo cero, y perros y hombres sufrieron congelaciones. El grupo dejó la carga en el depósito de los 80 grados y dio la vuelta. En el camino a la base la columna se desbandó, y Johansen y Prestrud llegaron muy detrás de los demás.`,
      lesson: `La ansiedad por un rival nubla el juicio. Antes de mirar lo que hace la otra parte, comprueba si tus propias condiciones están listas.`,
      histTl: `Partió demasiado pronto en septiembre y regresó por el frío`
    },
    {
      clock: `Mediados de septiembre de 1911, Framheim`,
      title: `Conflicto en la expedición`,
      sit: `El grupo que dio la vuelta llegó a la base disperso. Johansen fue el último en llegar, trayendo a Prestrud, que sufría congelaciones, horas después de los primeros. Delante de todos, Johansen criticó con dureza la partida prematura y la decisión del jefe de adelantarse y dejar atrás a los rezagados. Johansen es un explorador experimentado que recorrió el Ártico con Nansen. El ambiente en el grupo está cargado.`,
      rep: [
        { f: `Un tripulante`, t: `Johansen tiene parte de razón. Pero si la autoridad del jefe se derrumba, el viaje al polo no se sostendrá.` },
        { f: `Oficial médico`, t: `Varios hombres tienen congelaciones. No podemos volver a partir hasta que todos se recuperen.` },
        { f: `Otro tripulante`, t: `Si vamos los ocho, habrá muchas manos y será seguro. Simplemente volvamos a empezar con el grupo tal como está.`, why: `Cuanta más gente, más comida y perros se necesitan. Con un conflicto dentro del grupo, las decisiones en el frío extremo ya no coincidirían.` }
      ],
      inv: `Volviste a calcular la comida y el número de perros. El grupo que vaya al polo tendría más margen si se redujera a unos cinco.`,
      adv: {
        c: `Reconoce el error y habla también con Johansen. Luego divídanse en un grupo polar y otro de exploración.`,
        a: `Tienes que mostrar tu autoridad. Saca a Johansen del grupo polar y dale otra tarea.`,
        d: `Cuanta más gente, más ayuda habrá en caso de accidente. Llevar a los ocho es la opción segura.`
      },
      flawWhy: `Laplace solo vio un grupo más grande como algo “seguro”. Dejó fuera la comida y los perros adicionales que exigía, y el peligro de avanzar con el conflicto sin resolver.`,
      opt: [
        { l: `Reconoce el error, dialoga y divide el grupo`, d: `Admite que la partida prematura fue un error tuyo. Escucha también a Johansen; luego reduce el grupo polar a cinco y envía al resto a explorar las tierras del este.`,
          ok: `El grupo se dividió, pero con poco resentimiento. El equipo de exploración partió orgulloso de su propia misión.`,
          ng: `Las conversaciones se alargaron, pero al final todos aceptaron el nuevo plan.`,
          tl: `El jefe reconoce su error y el grupo se reorganiza tras una charla franca.` },
        { l: `Excluye a Johansen y ve al polo con cinco`, d: `Saca a Johansen del grupo polar y envíalo con Prestrud y otros a explorar las tierras del este. Cinco hombres irán al polo.`,
          ok: `Reducido a cinco, el grupo polar avanzó con más ligereza. Pero Johansen quedó profundamente herido.`,
          ng: `El grupo se dividió, pero en la base persistió un ambiente cargado.` },
        { l: `Vuelve a empezar con los ocho`, d: `Deja el conflicto como está y parte de nuevo al polo con todos.`,
          ok: `El grupo volvió a partir. Pero en cada decisión, el jefe y Johansen discrepaban.`,
          ng: `Las opiniones se dividieron en el camino y el grupo titubeó. Además, la comida y los perros se agotaron más rápido.`,
          tl: `Parte de nuevo con ocho hombres y un conflicto abierto. La comida y los perros se agotan más rápido.` }
      ],
      hist: `Amundsen sacó a Johansen del grupo polar. Johansen fue enviado con Prestrud y Stubberud a explorar la Tierra del Rey Eduardo VII, al este. Cinco hombres irían al polo. Se dice que este trato dejó un rencor duradero entre Johansen y Amundsen.`,
      lesson: `El verdadero valor de un líder se ve sobre todo cuando lo critican. Reconocer un error y unir al equipo es, a la larga, más fuerte que acallar a la gente con autoridad.`,
      histTl: `Excluyó a Johansen. Cinco hombres partieron hacia el polo.`
    },
    {
      clock: `Diciembre de 1911`,
      title: `El polo`,
      sit: `Hacia el 20 de octubre, cinco hombres partieron con cuatro trineos y 52 perros. Cruzaron la barrera de hielo de Ross, subieron por un glaciar entre las montañas y llegaron a la meseta polar. Allí, como estaba planeado, sacrificaron 24 perros y llamaron al lugar “la Carnicería”. Es mediados de diciembre y, según la navegación por estima, el polo está justo adelante. Pero si no puedes demostrar que ese es de verdad el polo, tu logro podría ponerse en duda después, como pasó con el Polo Norte.`,
      rep: [
        { f: `Navegante`, t: `Si medimos varias veces la altura del sol con un sextante, podemos reducir el error de nuestra posición. Si algunos hombres esquían por los alrededores, habremos rodeado el polo con seguridad.` },
        { f: `Un tripulante`, t: `No necesitamos observaciones. Basta con la estima. Debemos volver pronto y contárselo al mundo.`, why: `Los anuncios de llegada al Polo Norte habían sido cuestionados. Sin un registro de observaciones, también se podría dudar de la llegada al Polo Sur.` },
        { f: `Encargado de los perros`, t: `Los perros que quedan están en buena forma. Tenemos comida suficiente para llegar a los depósitos en el regreso.` }
      ],
      inv: `Revisaste la comida y el combustible que quedan. Incluso tras unos días de observaciones, hay de sobra para llegar a los depósitos en el regreso.`,
      adv: {
        c: `Haz observaciones repetidas y deja un registro sólido. También debemos dejar una tienda y una carta para el grupo de Scott.`,
        a: `Llegamos a la meta. Volvamos de inmediato y demos la noticia un día antes.`,
        d: `Para reducir el error al mínimo absoluto, debemos esperar los días que haga falta hasta tener el mejor clima y observar entonces.`
      },
      flawWhy: `Ares solo miró lo rápido que viajaría la noticia. Un logro sin pruebas no significa nada si después se pone en duda.`,
      opt: [
        { l: `Observa varias veces, deja tienda y carta, y vuelve`, d: `Haz que algunos hombres esquíen por los alrededores y repite las observaciones del sol. Monta una tienda, iza la bandera y deja una carta para Scott. En el regreso, sigue las banderas.`,
          ok: `El 14 de diciembre, cinco hombres pisaron el Polo Sur. Dejaron la bandera y cartas en la tienda “Polheim”, y en el regreso encontraron todos los depósitos sin falta.`,
          ng: `Las observaciones tardaron más de lo previsto. Aun así, en el regreso se hallaron todos los depósitos.` },
        { l: `Planta la bandera en el punto estimado y vuelve`, d: `Omite las observaciones y da la noticia lo antes posible.`,
          ok: `El grupo volvió rápido. Pero había pocas pruebas de la llegada y surgieron dudas.`,
          ng: `Tras el regreso, la falta de registros de observación se volvió un problema. La llegada misma fue puesta en duda.`,
          tl: `Omite las observaciones y da la vuelta. Se duda de su llegada.` },
        { l: `Espera el mejor clima posible`, d: `Quédate en el polo los días que haga falta para eliminar todo error.`,
          ok: `El registro fue perfecto. Pero la comida que quedaba empezó a escasear.`,
          ng: `El clima empeoró, y la comida y el combustible se gastaron durante la espera. El regreso se volvió una lucha contra el hambre.`,
          tl: `Espera días en el polo, y la comida y el combustible casi se agotan.` }
      ],
      hist: `El 14 de diciembre de 1911, Amundsen y cuatro compañeros llegaron al Polo Sur. Los hombres esquiaron por los alrededores y repitieron las observaciones para confirmar la posición. Izaron la bandera sobre la tienda “Polheim” y dejaron cartas para Scott y para el rey de Noruega. El 25 de enero de 1912, los cinco regresaron juntos a Framheim. El grupo de cinco de Scott, que llegó al polo cerca de un mes después, murió entero en el regreso.`,
      lesson: `El momento en que llegas a la meta es cuando debes asegurar las pruebas y el camino de vuelta. El éxito solo está completo cuando regresas con vida y la noticia se puede creer.`,
      histTl: `Llegó al Polo Sur el 14 de diciembre. Todos volvieron a la base.`
    }
  ]
};

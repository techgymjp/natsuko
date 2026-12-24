window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Gli avvelenamenti da Tylenol`,
  sub: `La decisione dei 31 milioni di flaconi`,
  year: `Da settembre a novembre 1982`,
  place: `Sede di Johnson & Johnson, New Brunswick, New Jersey`,
  role: `Presidente di Johnson & Johnson`,
  roleNote: `Al posto di James Burke`,
  meters: [`Sicurezza dei consumatori`, `Fiducia del pubblico`, `Sopravvivenza dell'azienda`],
  intro: [
    `1982. L'antidolorifico Tylenol è uno dei farmaci più usati nelle case americane.`,
    `Detiene più di un terzo del suo mercato ed è un pilastro dei profitti dell'azienda.`,
    `L'azienda ha un documento chiamato «Il nostro Credo», scritto da un membro della famiglia fondatrice. La prima responsabilità che indica è verso le persone che usano i suoi prodotti.`,
    `Sei il presidente. Dall'area di Chicago è appena arrivata una notizia incredibile.`
  ],
  endings: [
    { title: `Fiducia ritrovata`, text: `Il Tylenol è tornato sugli scaffali e i clienti sono tornati. Il modo in cui hai gestito la crisi ha rafforzato la fiducia del pubblico nell'azienda.` },
    { title: `Un nome ferito`, text: `L'azienda è sopravvissuta. Ma i consumatori hanno ricordato a lungo le tue esitazioni.` },
    { title: `La fiducia crolla`, text: `Il nome Tylenol è rimasto legato al veleno finché non è scomparso.` }
  ],
  epilogue: `Nella storia, nell'arco di pochi giorni a partire dalla fine di settembre 1982, sette persone nell'area di Chicago morirono dopo aver assunto capsule di Tylenol contaminate con cianuro. L'azienda ritirò circa 31 milioni di flaconi in tutto il paese, con un costo riportato di circa 100 milioni di dollari. A novembre rilanciò il Tylenol in una nuova confezione con tre sigilli, e la sua quota di mercato si riprese con forza in circa un anno. L'episodio rese le confezioni a prova di manomissione lo standard del settore, e seguì una legge federale contro la manomissione dei prodotti. Quando nel 1986 si verificò un altro caso di manomissione, l'azienda smise del tutto di vendere capsule. Il responsabile degli avvelenamenti del 1982 non è mai stato trovato.`,
  turns: [
    {
      clock: `30 settembre 1982`,
      title: `La prima segnalazione`,
      sit: `Negli ultimi due giorni circa, diverse persone vicino a Chicago sono morte all'improvviso. Tra loro una bambina di 12 anni e tre membri di una stessa famiglia. I funzionari che indagano sui decessi hanno notato che tutte le vittime avevano assunto capsule di Extra-Strength Tylenol. Nelle capsule sarebbe stato trovato del cianuro. I giornalisti non smettono di chiamare.`,
      rep: [
        { f: `Pubbliche relazioni`, t: `Le capsule in questione sembrano provenire dallo stesso numero di lotto. Le TV di tutto il paese hanno iniziato a dare la notizia.` },
        { f: `Vendite`, t: `Non è accertato che sia stato il Tylenol a causare queste morti. Molto probabilmente è solo una coincidenza. Fare rumore danneggerà soltanto le vendite.`, why: `Nei flaconi trovati presso le vittime c'erano capsule contenenti cianuro. Era decisamente troppo tardi per spiegarlo come una coincidenza.` },
        { f: `Affari medici`, t: `Anche una piccola quantità di cianuro può uccidere in pochi minuti. Se le persone prendono ora le capsule che hanno in casa, moriranno altri.` }
      ],
      inv: `Hai verificato direttamente con i funzionari di Chicago. Nei flaconi da cui le vittime avevano preso le capsule c'erano capsule con cianuro. Non è una coincidenza.`,
      adv: {
        c: `Anche se non conosciamo la causa, le persone stanno morendo. Prima diciamo a tutti di smettere di prenderlo e ritiriamo quel lotto.`,
        a: `Muoviamoci per primi. Se è l'azienda a lanciare l'allarme, controlliamo noi la storia.`,
        d: `Questo farmaco vende decine di milioni di flaconi all'anno. Statisticamente, una manciata di decessi potrebbe benissimo essere una coincidenza. Dovremmo aspettare che i fatti siano certi.`
      },
      flawWhy: `Laplace ha calcolato le probabilità in base alle vendite totali. Ha tralasciato ciò che rendeva diverso questo caso: le vittime avevano preso lo stesso prodotto nella stessa zona.`,
      opt: [
        { l: `Lancia l'allarme e ritira il lotto`, d: `Forma un'unità di crisi. Di' ai consumatori di smettere di prendere il prodotto, ritira il lotto coinvolto e sospendi gli spot TV.`,
          ok: `L'azienda ha lanciato l'allarme di persona e aperto una linea telefonica per le domande. La stampa ha scritto che l'azienda non nascondeva nulla.`,
          ng: `L'allarme è partito, ma le informazioni erano confuse e in molti luoghi i negozi sono finiti nel caos.` },
        { l: `Taci finché i fatti non sono certi`, d: `Aspetta l'indagine ufficiale e fino ad allora rispondi solo «indagini in corso».`,
          ok: `L'indagine è andata avanti. Ma per tutto quel tempo i flaconi sono rimasti negli armadietti delle case.`,
          ng: `Il silenzio è stato preso come segno che l'azienda nascondesse qualcosa. I consumatori sono rimasti in ansia e le voci si sono diffuse.`,
          tl: `L'azienda tace e i flaconi rimasti nelle case non vengono ritirati.` },
        { l: `Annuncia che il prodotto è a posto`, d: `Sottolinea che il controllo qualità negli stabilimenti è impeccabile e limita il danno alle vendite.`,
          ok: `Le vendite hanno retto per un po'. Ma in seguito le cronache hanno criticato la dichiarazione come prematura.`,
          ng: `Subito dopo la dichiarazione è stata segnalata una nuova vittima. La parola dell'azienda ha perso ogni credibilità.`,
          tl: `L'azienda dichiara il prodotto sicuro. Subito dopo viene segnalata una nuova vittima.` }
      ],
      hist: `Burke istituì un'unità di crisi all'interno dell'azienda. La società disse ai consumatori di smettere di prendere il prodotto, ritirò il lotto coinvolto e sospese la pubblicità del Tylenol. Rispose inoltre alle domande della stampa e delle autorità.`,
      lesson: `Quando non conosci ancora la causa, blocca prima le vie che permettono al danno di diffondersi. Ci sono situazioni che non consentono di confermare prima e agire poi.`,
      histTl: `Lanciò l'allarme, ritirò il lotto e fermò gli spot`
    },
    {
      clock: `Inizio ottobre 1982`,
      title: `Stabilimento o negozio?`,
      sit: `I morti sono arrivati a sette. Tutti i flaconi trovati con capsule avvelenate erano stati venduti in negozi dell'area di Chicago. La domanda più grande è dove sia entrato il veleno. Se è successo in uno stabilimento, sono a rischio i flaconi di tutto il paese. Se è successo dopo l'arrivo nei negozi, qualcuno li ha comprati, vi ha aggiunto il veleno e li ha rimessi sugli scaffali. Sta per esserci una conferenza stampa.`,
      rep: [
        { f: `Produzione`, t: `Tra i flaconi avvelenati ce ne sono di prodotti in due stabilimenti diversi, uno in Pennsylvania e uno in Texas.` },
        { f: `Direttore di stabilimento`, t: `Nei nostri stabilimenti non c'è assolutamente cianuro. Alla conferenza stampa puoi affermare senza riserve che il veleno è entrato fuori dalla fabbrica.`, why: `In realtà, una piccola quantità di cianuro veniva usata in un laboratorio di controllo qualità dello stabilimento. Era tenuta lontana dalla produzione, ma l'affermazione «niente cianuro» era falsa e l'azienda dovette poi correggerla.` },
        { f: `Legale esterno`, t: `Evita di dire qualsiasi cosa che possa sembrare un'ammissione di responsabilità dell'azienda. C'è il rischio di cause.` }
      ],
      inv: `Hai fatto controllare uno per uno i registri d'inventario dello stabilimento. Il laboratorio di controllo qualità aveva una piccola quantità di cianuro per le analisi. Era tenuta lontana dall'area di produzione.`,
      adv: {
        c: `Diciamo solo ciò che sappiamo e correggiamo noi ogni errore. Se viene scoperta anche una sola bugia, ogni nostra parola sarà messa in dubbio.`,
        a: `Il direttore dice che non ce n'è affatto. Dichiariamo con forza che la fabbrica non c'entra e proteggiamo il nome dell'azienda.`,
        d: `Per ridurre al minimo il rischio di cause, la scelta razionale è dire meno. Dovremmo tacere finché l'indagine non è conclusa.`
      },
      flawWhy: `Ares voleva usare le parole del direttore senza verificarle. Se «nessun cianuro» si fosse rivelato falso, anche ogni altra dichiarazione dell'azienda sarebbe stata messa in dubbio.`,
      opt: [
        { l: `Dichiara che la fabbrica non c'entra`, d: `Afferma senza riserve in conferenza stampa: «Nei nostri stabilimenti non c'è assolutamente cianuro. Il veleno è entrato all'esterno».`,
          ok: `La conferenza stampa è apparsa solida. Ma i giornalisti vogliono vedere con i loro occhi l'interno dello stabilimento.`,
          ng: `Pochi giorni dopo è stato riferito che il laboratorio della fabbrica aveva del cianuro. L'azienda è stata accusata di mentire.`,
          tl: `L'azienda dice che nei suoi stabilimenti non c'è cianuro. Poi si scopre che era custodito in un laboratorio.` },
        { l: `Rivela i fatti e correggi tu gli errori`, d: `Apri gli stabilimenti agli investigatori. Spiega che sono coinvolti prodotti di due fabbriche e annuncia tu stesso il cianuro nel laboratorio.`,
          ok: `I prodotti venivano da stabilimenti diversi e le vittime erano solo nell'area di Chicago. L'indagine ha propeso per una manomissione dopo l'arrivo nei negozi. La stampa ha elogiato la franchezza dell'azienda.`,
          ng: `La notizia del laboratorio ha suscitato sospetti per un po'. Ma poiché l'azienda l'ha annunciata per prima, non si è trasformata in sfiducia profonda.` },
        { l: `Resta in silenzio fino ai risultati`, d: `Preparati alle cause e riduci al minimo le conferenze stampa.`,
          ok: `Non ci sono stati passi falsi legali. Ma la stampa ha cominciato a scrivere che l'azienda era introvabile.`,
          ng: `Durante il silenzio si è diffusa la voce che la colpa fosse proprio della fabbrica.`,
          tl: `L'azienda evita la stampa e si diffonde la voce di un incidente nello stabilimento.` }
      ],
      hist: `L'azienda collaborò alle indagini. I flaconi avvelenati erano stati prodotti in stabilimenti diversi e le vittime erano concentrate intorno a Chicago. Ciò indicava una manomissione dei flaconi dopo il loro arrivo nei negozi. Si riferisce che l'azienda corresse la sua prima dichiarazione e rivelò di sua iniziativa che un laboratorio dello stabilimento aveva una piccola quantità di cianuro.`,
      lesson: `Nel pieno di una crisi, per conquistare fiducia l'accuratezza conta più della rapidità. Quando trovi un errore, correggilo tu prima che lo segnali qualcun altro.`,
      histTl: `Aprì gli stabilimenti agli investigatori e corresse il proprio errore`
    },
    {
      clock: `5 ottobre 1982`,
      title: `Ritiro nazionale`,
      sit: `Con ogni probabilità la manomissione è avvenuta nei negozi. Le vittime erano tutte nell'area di Chicago. Ma in California è stata segnalata quella che sembra una manomissione imitativa del Tylenol. Togliere le capsule da tutti i negozi del paese significherebbe circa 31 milioni di flaconi e un costo dell'ordine di 100 milioni di dollari. Alcuni funzionari sarebbero stati cauti su un ritiro nazionale, perché avrebbe fatto sentire vincitore l'avvelenatore.`,
      rep: [
        { f: `Finanza`, t: `Un ritiro nazionale intaccherebbe pesantemente l'utile annuale dell'azienda. Se lo limitiamo a una regione, la perdita sarebbe una frazione.` },
        { f: `Relazioni con il governo`, t: `Un ritiro nazionale è una reazione eccessiva. Non c'è quasi nessuna possibilità che accada lo stesso fuori da Chicago.`, why: `Fuori da Chicago era già stato segnalato quello che sembrava un caso imitativo. Una volta noto il metodo dalle notizie, poteva succedere in qualunque negozio.` },
        { f: `Linea consumatori`, t: `Arrivano chiamate da tutto il paese per sapere se i flaconi in casa sono sicuri. Molti vogliono scambiare le capsule con compresse.` }
      ],
      inv: `Hai fatto raccogliere segnalazioni da tutto il paese. Il caso in California sembra un'imitazione, e il metodo è ampiamente noto dalle notizie. Non c'è alcuna base per dire che fuori da Chicago si è al sicuro.`,
      adv: {
        c: `Anche le autorità sono caute. Ritiriamo solo nell'area di Chicago dov'erano le vittime e manteniamo gli avvisi altrove.`,
        a: `Ritiriamo in tutto il paese e promettiamo di cambiare le capsule con compresse. Una mezza misura ci costerà ancora più fiducia.`,
        d: `Tutte le vittime erano nell'area di Chicago. In termini di costi e benefici, il ritiro regionale è ottimale.`
      },
      flawWhy: `Minerva pensava che seguire la cautela delle autorità fosse la scelta prudente. Con le imitazioni in arrivo, i flaconi rimasti nelle case erano ormai il pericolo più grande.`,
      opt: [
        { l: `Ritira le capsule in tutto il paese`, d: `Togli le capsule di Tylenol da tutti i negozi del paese. Chiedi di scambiare gratis quelle in casa con compresse.`,
          ok: `Sono stati ritirati circa 31 milioni di flaconi. La perdita è stata enorme, ma l'azienda è stata vista come una che mette i consumatori al primo posto.`,
          ng: `Il ritiro è costato più del previsto e il titolo in borsa è sceso. Anche così, i consumatori sono stati protetti.` },
        { l: `Ritira solo nell'area di Chicago`, d: `Togli il prodotto dai negozi della regione colpita e mantieni gli avvisi altrove.`,
          ok: `La perdita è stata contenuta. Ma i consumatori di altre regioni guardano con ansia i flaconi nei loro negozi.`,
          ng: `È stata scoperta una manomissione in un altro stato. All'azienda è stato chiesto con durezza perché non avesse ritirato ovunque.`,
          tl: `Il ritiro è limitato all'area di Chicago. Una manomissione viene scoperta in un altro stato.` },
        { l: `Niente ritiro, solo avvisi e controlli`, d: `Intensifica le ispezioni nei negozi e di' ai consumatori di esaminare bene i flaconi.`,
          ok: `Per fortuna non ci sono state nuove vittime. Ma la posizione dell'azienda ha suscitato dure critiche.`,
          ng: `Un flacone è sfuggito ai controlli nei negozi e ne è seguito un nuovo danno.`,
          tl: `Nessun ritiro, solo controlli nei negozi. Seguono nuovi danni.` }
      ],
      hist: `Intorno al 5 ottobre l'azienda decise di ritirare le capsule di Tylenol in tutto il paese. Si riferisce che il ritiro abbia riguardato circa 31 milioni di flaconi, con un costo di circa 100 milioni di dollari. L'azienda chiese di scambiare le capsule in casa con compresse.`,
      lesson: `Quando metti sulla bilancia vite e costi, confronta ciò che perderesti nel caso peggiore. In una crisi in cui possono nascere imitatori, la zona colpita non è l'unica a rischio.`,
      histTl: `Ritirò in tutto il paese circa 31 milioni di flaconi di capsule`
    },
    {
      clock: `Metà ottobre 1982`,
      title: `Abbandonare il marchio?`,
      sit: `Il ritiro è concluso. Ma si riferisce che la quota di mercato del Tylenol sia crollata da più di un terzo a meno del 10 per cento. Molti nella pubblicità dicono che quel nome non venderà mai più. Ricominci con un nome nuovo o torni come Tylenol? L'avvelenatore non è stato preso.`,
      rep: [
        { f: `Agenzia pubblicitaria`, t: `Un nome legato al veleno non si riprende mai. Dovreste ripartire con un nome nuovo.`, why: `Le ricerche dell'azienda mostravano che molti consumatori non la ritenevano colpevole, e molti dicevano che sarebbero tornati una volta reso sicuro il prodotto. In effetti, il Tylenol riconquistò gran parte della sua quota senza cambiare nome.` },
        { f: `Ricerche di mercato`, t: `La maggior parte dei consumatori vede l'azienda come una vittima. Molti dicono che torneranno quando la sicurezza sarà dimostrata.` },
        { f: `Pubbliche relazioni`, t: `I notiziari TV chiedono che sia il presidente in persona a intervenire.` }
      ],
      inv: `Hai esaminato con attenzione le ricerche di mercato. Molti ex utilizzatori dicono che ricompreranno quando la confezione sarà sicura.`,
      adv: {
        c: `Mantenere il nome mostra che non stiamo scappando. Dovresti presentarti in pubblico e spiegare di persona.`,
        a: `Se molliamo il nome adesso, vince l'avvelenatore. Riconquistiamolo a viso aperto.`,
        d: `Il gradimento del marchio è crollato. I dati passati mostrano che un nome nuovo si riprende più in fretta.`
      },
      flawWhy: `Laplace ha guardato solo il calo di gradimento. Ha tralasciato la ricerca che mostrava che i consumatori vedevano l'azienda come vittima, non come colpevole.`,
      opt: [
        { l: `Tieni il nome Tylenol e parla in pubblico`, d: `Vai in TV di persona e spiega cos'è successo e come ha reagito l'azienda. Mantieni il nome e prometti che tornerà in forma sicura.`,
          ok: `Burke è apparso nei notiziari e ha parlato con franchezza. Tra i consumatori è cresciuta l'attesa per il ritorno del Tylenol.`,
          ng: `Le sue apparizioni sono state ben accolte, ma le vendite non sono tornate subito.` },
        { l: `Ricomincia con un nome nuovo`, d: `Abbandona un nome legato al ricordo del veleno.`,
          ok: `Il nuovo nome è stato accolto senza confusione. Ma molti clienti di lunga data si sono allontanati.`,
          ng: `Nessuno conosceva il nuovo nome, e rimase solo l'impressione di un'azienda che l'aveva cambiato per scappare.`,
          tl: `Il nome Tylenol viene abbandonato per un nuovo marchio.` },
        { l: `Sparisci finché il clamore non si placa`, d: `Aspetta che la stampa si raffreddi e torna in sordina col tempo.`,
          ok: `Il clamore si è spento. Ma gli antidolorifici rivali avevano già riempito gli scaffali.`,
          ng: `Mentre l'azienda taceva, i rivali si sono presi i clienti del Tylenol.`,
          tl: `L'azienda tace e gli antidolorifici rivali occupano gli scaffali.` }
      ],
      hist: `Burke non rinunciò al nome Tylenol. Apparve nei notiziari TV e altrove per spiegare la risposta dell'azienda. Anche le ricerche della società mostravano che molti consumatori sarebbero tornati una volta dimostrata la sicurezza.`,
      lesson: `«Lo dicono tutti» non è lo stesso che mostrano i dati. Prima di decidere, verifica cosa dicono i clienti stessi.`,
      histTl: `Tenne il nome Tylenol. Il presidente spiegò di persona in TV.`
    },
    {
      clock: `Novembre 1982`,
      title: `Il rilancio`,
      sit: `È il momento di rimettere il Tylenol nei negozi. La domanda è se riuscirai a riportarlo in una forma che non consenta mai più lo stesso metodo. Rendere la confezione a prova di manomissione richiederà impegno e denaro. Intanto gli antidolorifici rivali hanno guadagnato quote.`,
      rep: [
        { f: `Ingegnere confezioni`, t: `Incolliamo le alette della scatola, avvolgiamo il collo del flacone nella plastica e sigilliamo l'imboccatura con un foglio di alluminio. Con tre sigilli, ogni apertura lascia sempre una traccia.` },
        { f: `Vendite`, t: `I consumatori stanno già dimenticando l'episodio, anche senza nuova confezione. Rimettetelo subito sugli scaffali nella vecchia forma e le vendite torneranno.`, why: `I consumatori non avevano dimenticato. Molti dicevano che non avrebbero comprato senza poter vedere con i propri occhi che era sicuro.` },
        { f: `Funzionario governativo`, t: `La Food and Drug Administration sta preparando norme che imporranno confezioni a prova di manomissione.` }
      ],
      inv: `Hai fatto intervistare i clienti nei negozi. La maggior parte ricorda l'episodio e dice che non comprerà se la confezione non mostra se è stata aperta.`,
      adv: {
        c: `Rendiamo la sicurezza qualcosa che si vede. Tre sigilli costano, ma sono la via più rapida per riconquistare la fiducia.`,
        a: `I rivali ci stanno prendendo gli scaffali. Dobbiamo tornare nella vecchia forma il prima possibile.`,
        d: `Dovremmo aspettare che le norme siano fissate. Se tutto il settore sostiene lo stesso costo, il nostro svantaggio competitivo è zero.`
      },
      flawWhy: `Ares ha guardato solo la rapidità con cui riprendersi gli scaffali. Ha tralasciato ciò che l'azienda avrebbe perso se lo stesso metodo fosse stato usato di nuovo.`,
      opt: [
        { l: `Rilancia con confezione a triplo sigillo`, d: `Torna in una confezione a prova di manomissione. Distribuisci buoni sconto e fai spiegare le novità dai venditori direttamente a medici e farmacie.`,
          ok: `Il Tylenol nella nuova confezione è tornato nei negozi e la sua quota si è ripresa con forza in circa un anno. Le confezioni che mostrano se sono state aperte sono presto diventate lo standard del settore.`,
          ng: `La confezione è costata cara e la ripresa ha richiesto tempo. Anche così, i clienti sono tornati a poco a poco.` },
        { l: `Rimettilo subito nella vecchia confezione`, d: `Metti al primo posto la riconquista degli scaffali.`,
          ok: `Gli scaffali sono tornati in fretta. Ma molti clienti prendevano il flacone e lo rimettevano giù.`,
          ng: `Quella che sembra un'altra manomissione imitativa ha colpito un flacone nella vecchia confezione.`,
          tl: `Rilanciato nella vecchia confezione. Avviene un'altra manomissione imitativa.` },
        { l: `Aspetta le norme del governo`, d: `Torna quando esisterà lo standard di settore, con una confezione che lo rispetti.`,
          ok: `È tornato in una confezione conforme allo standard. Ma ormai era alla pari con i rivali, e il ritardo ha pesato.`,
          ng: `Mentre aspettavi, i rivali hanno consolidato la loro quota e lo spazio del Tylenol sugli scaffali si è ridotto.`,
          tl: `L'attesa delle norme ritarda il rilancio. I rivali conquistano quote di mercato.` }
      ],
      hist: `Nel novembre 1982 l'azienda rilanciò il Tylenol in una confezione con tre sigilli: alette della scatola incollate, un sigillo attorno al collo del flacone e uno di alluminio sull'imboccatura. Distribuì buoni sconto e i suoi venditori visitarono gli operatori sanitari per spiegare. Si riferisce che la quota si riprese con forza in circa un anno.`,
      lesson: `Per riconquistare la fiducia, rendere visibile la sicurezza è più efficace che dire «è sicuro».`,
      histTl: `Rilanciò in confezione a triplo sigillo a prova di manomissione`
    }
  ]
};

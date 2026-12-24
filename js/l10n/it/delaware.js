window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `La traversata del Delaware`,
  sub: `Oltre il fiume ghiacciato`,
  year: `Dicembre 1776`,
  place: `Riva occidentale del fiume Delaware, Pennsylvania`,
  role: `Comandante in capo dell'Esercito continentale`,
  roleNote: `Al posto di George Washington`,
  meters: [`Esercito preservato`, `Morale e opinione pubblica`, `Iniziativa`],
  intro: [
    `Dicembre 1776. Sei mesi dopo la Dichiarazione d'indipendenza, l'Esercito continentale ha perso una battaglia dopo l'altra.`,
    `Ha perso New York, è stato cacciato dal New Jersey ed è fuggito in Pennsylvania attraversando il fiume Delaware.`,
    `La ferma di molti soldati scade il 31 dicembre. Con l'anno nuovo, l'esercito stesso potrebbe scomparire.`,
    `Sei il comandante in capo dell'Esercito continentale. Dall'altra parte del fiume, una guarnigione di soldati assiani tiene Trenton.`
  ],
  endings: [
    { title: `La fiamma dell'indipendenza vive`, text: `Un solo colpo al di là di un fiume ghiacciato ha acceso un fuoco in un esercito e in un popolo che stavano per arrendersi. La guerra continua, ma nessuno dice più «è finita».` },
    { title: `Un esercito che ha resistito`, text: `L'esercito è sopravvissuto all'inverno. Ma la notizia della vittoria è stata modesta, e la campagna di primavera si annuncia dura.` },
    { title: `Sul fiume ghiacciato`, text: `I soldati sono tornati a casa e l'esercito si è dissolto. La speranza dell'indipendenza si è gelata come il fiume d'inverno.` }
  ],
  epilogue: `Nella storia, nella battaglia di Trenton del mattino del 26 dicembre, l'Esercito continentale catturò circa 900 soldati assiani. Le perdite americane furono molto lievi. Alla fine dell'anno Washington riattraversò il fiume, promise un premio e chiese ai suoi uomini di restare altre sei settimane. Molti restarono. Poi vinse ad Assunpink Creek il 2 gennaio 1777 e a Princeton il 3 gennaio, e lo spirito della lotta per l'indipendenza tornò a vivere.`,
  turns: [
    {
      clock: `Metà dicembre 1776`,
      title: `Un'offensiva d'inverno`,
      sit: `Sulla riva della Pennsylvania, l'Esercito continentale è ridotto a poche migliaia di uomini in grado di combattere. L'inverno è la stagione in cui gli eserciti riposano. La maggior parte dell'esercito britannico si è ritirata nei quartieri d'inverno, lasciando piccole guarnigioni sparse per il New Jersey. Oltre il fiume, a Trenton, il colonnello Johann Rall comanda circa 1.500 assiani. Il Congresso continentale ha lasciato Filadelfia. Le ferme stanno per scadere.`,
      rep: [
        { f: `Esploratori della milizia`, t: `La milizia del New Jersey ingaggia scaramucce intorno a Trenton quasi ogni notte. Gli assiani sono sempre in allerta e dormono a malapena.` },
        { f: `Aiutante di campo`, t: `La maggior parte degli uomini resterà fino a primavera anche dopo la scadenza della ferma. Non c'è fretta.`, why: `Per i soldati dell'epoca era scontato tornare a casa allo scadere della ferma. Avevano pochi motivi per restare in un esercito che continuava a perdere. Infatti Washington riuscì a trattenerne molti solo promettendo un premio alla fine dell'anno.` },
        { f: `Ufficiale ai rifornimenti`, t: `Alcuni uomini non hanno scarpe. Scarseggiano anche le coperte.` }
      ],
      inv: `Hai parlato con il comandante di ogni reggimento. Molti soldati dicono apertamente: «Quando scade la ferma, me ne vado a casa». Con l'anno nuovo, gran parte dell'esercito potrebbe essere sparita.`,
      adv: {
        c: `Gli uomini sono sfiniti. Facciamo riposare l'esercito nei quartieri d'inverno e prepariamoci per la primavera. La maggior parte resterà anche dopo la scadenza della ferma.`,
        a: `È il momento di attaccare. Un nemico nei quartieri d'inverno abbassa la guardia. Colpiamo Trenton, il bersaglio più vicino.`,
        d: `Una grande battaglia ha poche probabilità di successo. Intensificare le piccole incursioni della milizia, aspettando che il nemico si logori, comporta una perdita attesa minore.`
      },
      flawWhy: `Minerva si è affidata al rapporto ottimista secondo cui «gli uomini resteranno». Le è sfuggita la scadenza: dopo il nuovo anno, potrebbe non esserci più un esercito da far riposare.`,
      opt: [
        { l: `Prepara un attacco invernale a sorpresa a Trenton`, d: `Attraversa il fiume in tre punti e colpisci la guarnigione di Trenton prima dell'alba. Condividi il piano solo con i tuoi ufficiali.`,
          ok: `È deciso: l'esercito attraverserà la notte del 25 dicembre. La parola d'ordine è «Vittoria o morte». I volti degli uomini sono un po' cambiati.`,
          ng: `Il piano è fissato, ma la preparazione di barche e cannoni è in ritardo. Eppure non si torna indietro.` },
        { l: `Ritirati nei quartieri d'inverno`, d: `Fai riposare gli uomini e ricostituisci le scorte. Aspetta il disgelo prima di combattere di nuovo.`,
          ok: `Gli uomini hanno riposato un po'. Ma l'aria di sconfitta non è cambiata e non sono arrivate nuove reclute.`,
          ng: `Con l'anno nuovo, i soldati a ferma scaduta sono tornati a casa uno dopo l'altro. L'esercito si è ridotto di circa la metà.`,
          tl: `L'Esercito continentale si ritira nei quartieri d'inverno. Con il nuovo anno molti soldati se ne vanno.` },
        { l: `Continua le incursioni della milizia`, d: `Tieni il grosso dell'esercito dov'è e logora il nemico con piccole incursioni della milizia.`,
          ok: `Il nemico si è stancato, ma non c'è stata notizia di una grande vittoria. Non è bastato a trattenere il cuore degli uomini.`,
          ng: `Le incursioni della milizia si sono spente. I britannici stanno preparando l'offensiva di primavera.`,
          tl: `Il grosso dell'esercito resta fermo. Continuano solo piccole scaramucce della milizia.` }
      ],
      hist: `Washington decise per un'offensiva d'inverno. Il piano era attraversare il fiume in tre punti e attaccare la guarnigione di Trenton. La parola d'ordine era «Vittoria o morte». In quel periodo fu pubblicata «La crisi americana» di Thomas Paine. Si dice che il passo che comincia con «Questi sono i tempi che mettono alla prova l'animo degli uomini» sia stato letto ad alta voce alle truppe.`,
      lesson: `«Riposare e riorganizzarsi» funziona solo quando il tempo è dalla tua parte. Prima calcola il costo dell'attesa.`,
      histTl: `Decise un attacco invernale a sorpresa a Trenton`
    },
    {
      clock: `25 dicembre, ore 23:00`,
      title: `Il fiume ghiacciato`,
      sit: `Al traghetto di McConkey il grosso dell'esercito, circa 2.400 uomini, ha cominciato a passare. Un reggimento composto in gran parte da pescatori di Marblehead, nel Massachusetts, manovra a remi le grandi barche Durham a fondo piatto. Blocchi di ghiaccio scendono lungo il fiume e, con l'avanzare della notte, arrivano neve e nevischio. Il piano era finire la traversata entro mezzanotte, ma i 18 cannoni e i cavalli rallentano tutto.`,
      rep: [
        { f: `Ufficiale di artiglieria`, t: `Ci vorranno ancora alcune ore per portare di là tutti i cannoni. Ma se la neve bagna i moschetti, potremo contare solo sui cannoni.` },
        { f: `Barcaiolo`, t: `Il ghiaccio continua a sbattere contro le barche. Ciononostante, possiamo ancora portarli di là.` },
        { f: `Abitante del posto`, t: `Dicono che il nemico a Trenton sappia della traversata di stanotte e vi stia aspettando.`, why: `Gli assiani erano stati messi in allerta più e più volte dalle incursioni della milizia, ma non sapevano della traversata del grosso dell'esercito. Quella sera, poco prima, ci fu una piccola incursione, e si dice che gli assiani l'abbiano scambiata per l'attacco annunciato e si siano poi rilassati.` }
      ],
      inv: `Hai mandato esploratori sull'altra riva. Intorno a Trenton non c'è segno che il nemico si prepari a ricevere una grande forza. La neve rende anche difficile vedere.`,
      adv: {
        c: `Lasciamo indietro i cannoni. Gli uomini da soli passano più in fretta e arriveranno prima dell'alba.`,
        a: `Dobbiamo andare avanti anche se siamo in ritardo. Con questa neve, i cannoni sono le uniche armi su cui possiamo contare.`,
        d: `C'è un rapporto secondo cui il nemico ci aspetta. Sommato al ritardo, la probabilità di riuscita della sorpresa scende sotto il 30%. Raccomando di annullare per stanotte.`
      },
      flawWhy: `Laplace ha inserito direttamente nella stima una voce non confermata. Ha anche tralasciato il costo di perdere l'esercito a fine anno.`,
      opt: [
        { l: `Completa la traversata con i cannoni`, d: `La tabella di marcia è saltata, ma porta di là tutto l'esercito e i cannoni prima di marciare.`,
          ok: `Verso le 3 del mattino tutto l'esercito e i suoi 18 cannoni erano dall'altra parte. Si è in ritardo di circa tre ore, ma la neve acceca anche il nemico.`,
          ng: `Quando la traversata è finita, l'alba era vicina. Gli uomini erano congelati e alcuni sono quasi caduti nel fiume.` },
        { l: `Annulla per stanotte e torna indietro`, d: `La sorpresa dipende da cose ormai saltate. Riporta l'esercito al sicuro e aspetta un'altra occasione.`,
          ok: `L'esercito è rientrato sano e salvo. Ma la fine dell'anno arriverà prima di un'altra occasione.`,
          ng: `Nel ritorno il ghiaccio ha bloccato le barche e l'esercito è rimasto diviso tra le due rive.`,
          tl: `La traversata viene annullata a metà. L'occasione per un attacco a sorpresa è persa.` },
        { l: `Lascia i cannoni e fai passare in fretta gli uomini`, d: `Lascia indietro i cannoni pesanti e i cavalli e cerca di arrivare prima dell'alba con i soli uomini.`,
          ok: `Gli uomini sono passati in fretta. Ma nessuno sa quanti moschetti bagnati dalla neve spareranno.`,
          ng: `La neve ha bagnato i moschetti e molti uomini non sono riusciti a sparare. I cannoni su cui avrebbero potuto contare sono rimasti oltre il fiume.`,
          tl: `L'esercito attraversa senza cannoni. In combattimento i moschetti bagnati dalla neve fanno cilecca.` }
      ],
      hist: `La traversata accumulò circa tre ore di ritardo. Tutto l'esercito era passato verso le 3 del mattino e si mise in marcia verso le 4. Il reggimento di Marblehead del colonnello John Glover era ai remi, e il colonnello d'artiglieria Henry Knox diresse la traversata. Tutti i 18 cannoni raggiunsero l'altra riva.`,
      lesson: `Quando la tabella di marcia salta, torna allo scopo della missione. A volte tornare indietro costa più del ritardo stesso.`,
      histTl: `Attraversò il Delaware con i cannoni, con circa tre ore di ritardo`
    },
    {
      clock: `26 dicembre, ore 4:00`,
      title: `Nessun aiuto in arrivo`,
      sit: `Poco dopo l'inizio della marcia arrivano notizie. Le forze del generale James Ewing, che dovevano attraversare di fronte a Trenton, non sono riuscite a passare per il ghiaccio. Più a sud, anche le forze del colonnello John Cadwalader sembrano essere tornate indietro, non essendo riuscite a portare di là i cannoni. Trenton dista circa 14 km (9 miglia). Il piano di arrivare prima dell'alba è sfumato. Dovrai attaccare alla luce del giorno.`,
      rep: [
        { f: `Messaggero della colonna di destra`, t: `La neve e il nevischio hanno bagnato la polvere in molti dei moschetti.` },
        { f: `Esploratore`, t: `Ieri sera pare che un'altra nostra pattuglia abbia attaccato un avamposto ai margini di Trenton. Il nemico potrebbe essere più in guardia.` },
        { f: `Guida del posto`, t: `Gli assiani di Trenton sono ubriachi fradici per il Natale. Non si sveglieranno prima di mezzogiorno.`, why: `La storia secondo cui «gli assiani erano ubriachi» si diffuse negli anni successivi, ma le prove sono deboli. La maggior parte degli storici ritiene che i soldati fossero sfiniti da giorni di allarmi, non ubriachi fradici. Infatti gli assiani cercarono subito di schierarsi e reagire.` }
      ],
      inv: `Hai sentito alcuni miliziani tornati da Trenton. Gli assiani sono stanchi per giorni di allarmi, ma nessuno li ha visti ubriachi fradici. Ci sono sentinelle.`,
      adv: {
        c: `Non ci sono rinforzi, i moschetti sono bagnati e sta per fare giorno. Se teniamo alla vita degli uomini, dobbiamo tornare indietro ora.`,
        a: `Il nemico è ubriaco fradicio. Lasciamo perdere le formazioni. Piombiamo tutti insieme in città.`,
        d: `Se ci dividiamo in due colonne e blocchiamo le uscite della città, possiamo tagliare loro la fuga. Se i moschetti non sparano, contare su cannoni e baionette dà il valore atteso più alto.`
      },
      flawWhy: `Ares ha fondato il suo consiglio sul racconto della guida secondo cui «il nemico è ubriaco fradicio». Questa leggenda popolare, diffusa in seguito, non ha prove solide.`,
      opt: [
        { l: `Avanza su due colonne e attacca alla baionetta`, d: `Dividi l'esercito tra la strada settentrionale e quella lungo il fiume e stringi la città dai due lati. Se i moschetti non sparano, combatti con baionette e cannoni.`,
          ok: `Le due colonne hanno marciato in silenzio nella neve. Verso le 8 del mattino hanno raggiunto i margini della città quasi nello stesso momento.`,
          ng: `La marcia ha accumulato altro ritardo e alcuni uomini sono crollati per il freddo. Eppure le colonne hanno stretto la città.` },
        { l: `Annulla l'attacco: nessun aiuto arriverà`, d: `Due terzi del piano sono falliti. Riporta al fiume gli uomini stanchi.`,
          ok: `L'esercito è tornato senza danni. Ma la marcia nel gelo non ha ottenuto nulla.`,
          ng: `Sulla via del ritorno, la cavalleria nemica ha avvistato l'esercito su una strada ormai illuminata dal giorno.`,
          tl: `L'attacco viene annullato dopo il fallimento delle altre traversate. L'esercito stanco torna indietro.` },
        { l: `Lanciatevi tutti in città senza formazione`, d: `Colpisci mentre il nemico è ubriaco. Carica subito, senza fermarti a riposare.`,
          ok: `L'esercito è entrato in città. Ma il nemico non era affatto ubriaco, e reparti americani sparpagliati si sono ritrovati a sparare nei vicoli.`,
          ng: `Gli assiani si sono schierati in fretta. Gli americani in disordine sono stati respinti.`,
          tl: `L'esercito carica Trenton senza schierarsi. Gli assiani contrattaccano.` }
      ],
      hist: `Washington divise l'esercito in due. La colonna del generale Nathanael Greene prese la strada settentrionale e quella del generale John Sullivan la strada lungo il fiume. Quando gli riferirono che i moschetti erano bagnati, si dice che Washington abbia risposto, in sostanza, che dovevano usare la baionetta, perché era deciso a prendere Trenton. Si dice anche che durante la marcia alcuni soldati siano morti di freddo.`,
      lesson: `Più una voce ti fa comodo, più vale la pena verificarla. Voler credere che il nemico sia debole porta a scorciatoie nella pianificazione.`,
      histTl: `Marciò su Trenton in due colonne senza rinforzi`
    },
    {
      clock: `26 dicembre, ore 8:00`,
      title: `Trenton`,
      sit: `Verso le 8 le due colonne hanno raggiunto i margini della città quasi nello stesso momento. Le sentinelle assiane gridano e i tamburi cominciano a battere. Se occupi le alture a nord della città, i tuoi cannoni possono battere in infilata King Street e Queen Street, le strade principali. Il colonnello Rall sta radunando i suoi uomini per contrattaccare.`,
      rep: [
        { f: `Ufficiale di artiglieria`, t: `Se mettiamo i cannoni sulle alture a nord, possiamo spazzare entrambe le strade da un capo all'altro.` },
        { f: `Esploratore sulla sinistra`, t: `Una grande forza nemica sta arrivando a contrattaccare oltre il ponte a sud. Se allarghiamo troppo l'accerchiamento, finiremo presi a tenaglia.`, why: `Poiché le forze di Ewing non erano riuscite ad attraversare, oltre il ponte non c'erano rinforzi nemici. Gli uomini diretti a sud erano alcuni assiani che cercavano di fuggire dalla città.` },
        { f: `Capitano in prima linea`, t: `Gli assiani stanno uscendo nelle strade e cercano di schierarsi.` }
      ],
      inv: `Hai mandato un messaggero a cavallo verso il ponte a sud. Oltre il ponte non ci sono rinforzi nemici. Si vedono solo piccoli gruppi di assiani in fuga.`,
      adv: {
        c: `Un rapporto dice che da sud arrivano rinforzi nemici. Non allarghiamo l'accerchiamento. Lasciamo andare chi fugge e limitiamo le perdite.`,
        a: `Prendiamo d'assalto le case una per una e cacciamo dalla città fino all'ultimo nemico.`,
        d: `Il fuoco dalle alture infligge i danni maggiori a un nemico allo scoperto nelle strade. Se blocchiamo anche l'uscita orientale, ne scapperanno di meno.`
      },
      flawWhy: `Minerva si è lasciata condizionare da un rapporto non confermato di «rinforzi». Ogni nemico che lasci scappare qui è un nemico che dovrai combattere un altro giorno.`,
      opt: [
        { l: `Metti i cannoni sulle alture e blocca le uscite`, d: `Spara lungo le strade dalle alture a nord e manda uomini verso l'uscita orientale per tagliare la fuga.`,
          ok: `Il contrattacco del colonnello Rall si è infranto sotto il fuoco dei cannoni. Lui è stato ferito a morte e gli assiani si sono arresi in un frutteto a est della città. I combattimenti sono finiti in circa un'ora.`,
          ng: `Hai preso la città, ma diverse centinaia di assiani sono fuggiti attraverso il ponte a sud.` },
        { l: `Assalta le case e prendile una per una`, d: `Conquista gli edifici uno alla volta per cacciare dalla città ogni nemico.`,
          ok: `Hai preso la città, ma hai perso molti uomini combattendo nei vicoli stretti.`,
          ng: `I combattimenti casa per casa si sono trascinati e molti assiani sono fuggiti verso sud.`,
          tl: `Si combatte casa per casa. L'Esercito continentale subisce gravi perdite.` },
        { l: `Allenta l'anello e lascia fuggire il nemico`, d: `Tieni gli uomini compatti per affrontare i rinforzi da sud e concentrati sulla presa della città.`,
          ok: `Hai preso la città con poche perdite. Ma molti assiani sono scappati e i prigionieri sono pochi.`,
          ng: `Gli assiani fuggiti si sono uniti ai britannici a Princeton e si preparano a contrattaccare.`,
          tl: `La città viene presa lasciando una via di fuga. Molti assiani scappano.` }
      ],
      hist: `L'Esercito continentale piazzò i cannoni sulle alture a nord e scompaginò le file che gli assiani cercavano di formare nelle strade. Il colonnello Rall fu ferito a morte e gli assiani si arresero a est della città. Una ventina di assiani furono uccisi e circa 900 fatti prigionieri. Le perdite americane furono molto lievi. Tra i feriti c'era James Monroe, futuro presidente. Intanto diverse centinaia di assiani fuggirono attraverso il ponte a sud.`,
      lesson: `Non dare per scontato ciò che farà il nemico. Blocca le mosse che vuole fare prima che le faccia. Sfruttare il terreno e la potenza di fuoco può contenere le tue perdite.`,
      histTl: `Spezzò il contrattacco con i cannoni dalle alture e catturò circa 900 prigionieri`
    },
    {
      clock: `26 dicembre, mezzogiorno`,
      title: `Dopo la vittoria`,
      sit: `La città è tua. Hai circa 900 prigionieri, oltre a cannoni e rifornimenti. Ma gli uomini hanno marciato tutta la notte, sono congelati e completamente sfiniti. Le altre due forze non hanno mai attraversato, quindi il tuo è l'unico esercito su questa sponda del fiume. A Princeton ci sono truppe britanniche. Devi anche decidere come trattare i prigionieri. Si racconta che i soldati continentali arresisi in precedenza siano stati trattati duramente dal nemico.`,
      rep: [
        { f: `Ufficiale di guardia ai prigionieri`, t: `Alcuni uomini vogliono far pagare ai prigionieri ciò che abbiamo subito.` },
        { f: `Chirurgo dell'esercito`, t: `Molti uomini hanno i piedi congelati. Se marciano ancora, alcuni potrebbero morire.` },
        { f: `Messaggero`, t: `Dicono che le forze del colonnello Cadwalader e del generale Ewing attraverseranno il fiume e ci raggiungeranno oggi.`, why: `Quel giorno nessuna delle due forze aveva ancora attraversato. Le forze di Cadwalader passarono il 27, e a quel punto il grosso di Washington era già tornato in Pennsylvania.` }
      ],
      inv: `Hai verificato da dove venisse la storia del messaggero. Le ultime notizie dalle forze a sud sono che non hanno ancora attraversato. Non c'è speranza di riunirsi oggi.`,
      adv: {
        c: `Gli uomini sono allo stremo. Riportiamo i prigionieri sulla riva sicura. Se li trattiamo con dignità, la gente vedrà che la nostra causa è giusta.`,
        a: `Prendiamo anche Princeton finché abbiamo slancio. Il nemico non sa ancora cosa è successo.`,
        d: `Se i rinforzi ci raggiungono oggi, la nostra forza quasi raddoppia. Abbandonare una città appena presa è inefficiente.`
      },
      flawWhy: `Laplace ha fatto i suoi calcoli sul rapporto secondo cui «arrivano rinforzi» senza verificarlo. Ha anche tralasciato le condizioni degli uomini esausti e i movimenti delle truppe britanniche vicine.`,
      opt: [
        { l: `Ripassa il fiume coi prigionieri, senza vendette`, d: `Ritirati in Pennsylvania lo stesso giorno. Vieta qualsiasi vendetta sui prigionieri.`,
          ok: `L'esercito ha riattraversato il fiume con i prigionieri. Sono stati fatti sfilare per le strade di Filadelfia, e la gente ha visto una vittoria per la prima volta dopo tanto tempo.`,
          ng: `La traversata di ritorno è stata un'altra lotta contro il ghiaccio e il freddo, e altri uomini non riuscivano più a camminare per i congelamenti.` },
        { l: `Tieni Trenton e aspetta i rinforzi`, d: `Usa la città conquistata come punto d'appoggio e aspetta che le altre forze ti raggiungano.`,
          ok: `I rinforzi alla fine sono passati. Ma tenere la città con uomini esausti è stato come camminare sul filo.`,
          ng: `Nessun rinforzo è arrivato e i britannici hanno stretto da Princeton. Gli uomini esausti non sono riusciti a tenere la città.`,
          tl: `L'esercito tiene Trenton, ma non arrivano rinforzi e i britannici si avvicinano.` },
        { l: `Marcia subito su Princeton`, d: `Cavalca lo slancio e colpisci anche la guarnigione successiva. Lascia i prigionieri nelle retrovie.`,
          ok: `Anche il nemico a Princeton ha ripiegato. Ma gli uomini sono crollati uno dopo l'altro e l'esercito è stato spinto oltre il limite.`,
          ng: `Gli uomini esausti non riuscivano più ad avanzare. Un contrattacco britannico ha cancellato i frutti della vittoria.`,
          tl: `L'esercito marcia su Princeton senza riposo. Le truppe esauste vengono contrattaccate.` }
      ],
      hist: `Washington riportò i prigionieri in Pennsylvania lo stesso giorno. Si dice che abbia ordinato di trattarli con umanità. I prigionieri sfilarono per Filadelfia e alcuni di loro in seguito si stabilirono in America. Alla fine dell'anno Washington riattraversò il fiume e il 3 gennaio ottenne una vittoria a Princeton.`,
      lesson: `Subito dopo una vittoria è quando più devi fare i conti con i tuoi limiti. A consolidare un successo non è la mossa successiva, ma il non perdere ciò che hai guadagnato.`,
      histTl: `Si ritirò con i prigionieri e li trattò con umanità`
    }
  ]
};

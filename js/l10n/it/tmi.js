window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `Incidente di Three Mile Island`,
  sub: `La valvola che doveva chiudersi`,
  year: `marzo 1979`,
  place: `Centrale nucleare di Three Mile Island, Unità 2, Pennsylvania, USA`,
  role: `Capoturno dell'Unità 2`,
  roleNote: `Nei panni degli operatori di turno. Poi nei panni del governatore Thornburgh e della Nuclear Regulatory Commission (NRC)`,
  meters: [`Sicurezza del nocciolo`, `Sicurezza pubblica`, `Fiducia nelle informazioni`],
  intro: [
    `28 marzo 1979, ore 4:00. Un'isola sul fiume Susquehanna, vicino a Harrisburg, capitale della Pennsylvania.`,
    `L'Unità 2 della centrale di Three Mile Island è un reattore ad acqua pressurizzata. È entrata in esercizio commerciale solo da circa tre mesi.`,
    `In sala controllo, gli operatori del turno di notte sorvegliano gli strumenti.`,
    `Sei il capoturno dell'Unità 2. La notte tranquilla sta per andare in frantumi.`
  ],
  endings: [
    { title: `Il peggio è stato evitato`, text: `Il nocciolo è stato danneggiato, ma l'edificio di contenimento ha retto. Anche nel caos, decisione dopo decisione, hai protetto le persone che vivono intorno alla centrale.` },
    { title: `Fiducia incrinata`, text: `Un grande rilascio è stato evitato. Ma il nocciolo è stato gravemente danneggiato, e la paura e la sfiducia della popolazione sono durate per anni.` },
    { title: `Fuori controllo`, text: `Decisione dopo decisione, hai esposto il nocciolo e le persone intorno alla centrale a un pericolo ancora maggiore.` }
  ],
  epilogue: `Nella storia, circa metà del nocciolo dell'Unità 2 si fuse, ma l'edificio di contenimento non cedette e il materiale radioattivo fuoriuscito fu limitato. Le indagini ufficiali, tra cui quella della Commissione presidenziale (la Commissione Kemeny), conclusero che la dose media ricevuta dalla popolazione vicina era molto bassa e che ci si dovevano attendere pochi effetti sanitari, o nessuno. Gli studi epidemiologici successivi non hanno trovato un chiaro aumento dei tumori dovuto all'incidente, anche se alcuni studi hanno sostenuto il contrario. La commissione indicò il forte stress psicologico vissuto dai residenti come il principale effetto sulla salute. L'incidente portò a grandi cambiamenti nella formazione degli operatori, nella progettazione delle sale controllo e nella pianificazione delle emergenze. L'Unità 2 non tornò mai più in funzione.`,
  turns: [
    {
      clock: `28 marzo, verso le 4:00`,
      title: `Si fermano le pompe dell'acqua di alimento`,
      sit: `Le pompe principali dell'acqua di alimento, nell'edificio turbina, si sono fermate. Senza acqua verso i generatori di vapore, la turbina è scattata. La pressione del refrigerante primario è salita e la valvola di sfiato pilotata sul pressurizzatore si è aperta automaticamente. Pochi istanti dopo, il reattore si è spento in automatico. Quando la pressione scende, la valvola di sfiato dovrebbe richiudersi da sola. La spia sul quadro di controllo indica «chiusa».`,
      rep: [
        { f: `Alimento di emergenza`, t: `Le pompe dell'acqua di alimento di emergenza sono partite. Ma ai generatori di vapore non arriva acqua.` },
        { f: `Termometro a valle della valvola`, t: `Il tubo a valle della valvola di sfiato è ancora caldo. Ma questa valvola perde un po' già da tempo.` },
        { f: `Spia del quadro di controllo`, t: `Valvola di sfiato: chiusa.`, why: `Questa spia indicava solo che era stato inviato un «comando» di chiusura. Non misurava la posizione reale della valvola. In realtà la valvola era bloccata aperta e il refrigerante primario continuava a fuoriuscire.` }
      ],
      inv: `Hai controllato la temperatura a valle della valvola di sfiato e la pressione nel serbatoio che ne raccoglie lo scarico. La temperatura resta alta e non scende. Anche la pressione nel serbatoio sta salendo. La valvola potrebbe non essersi chiusa.`,
      adv: {
        c: `Non mi convince che il tubo dopo una valvola chiusa sia ancora caldo. Chiudere la valvola di intercettazione ci costerebbe pochissimo.`,
        a: `La priorità è recuperare l'acqua di alimento persa. Ripristiniamo l'alimento di emergenza.`,
        d: `La spia dice «chiusa». La temperatura a valle si spiega con la vecchia perdita. Fidarsi dell'indicatore è la scelta razionale.`
      },
      flawWhy: `Laplace ha trattato la spia come se mostrasse la posizione reale della valvola. Non ha mai verificato che cosa misurasse la spia e ha liquidato la temperatura discordante come «la vecchia perdita».`,
      opt: [
        { l: `Fidati della spia e affronta gli altri problemi`, d: `Dai per chiusa la valvola di sfiato e passa agli altri problemi, come l'alimento di emergenza.`,
          ok: `Hai notato che le valvole dell'alimento di emergenza erano rimaste chiuse e le hai aperte. L'acqua è tornata ai generatori di vapore. Ma il controllo della valvola di sfiato è stato rimandato.`,
          ng: `Mentre ti fidavi della spia, il refrigerante primario continuava a fuoriuscire dalla valvola aperta.` },
        { l: `Verifica la temperatura a valle e chiudi la valvola di intercettazione`, d: `Spia e temperatura non concordano. Per sicurezza, chiudi la valvola di intercettazione a monte della valvola di sfiato.`,
          ok: `Chiusa la valvola di intercettazione, la pressione ha smesso di scendere. La perdita di refrigerante è stata fermata presto.`,
          ng: `Ci è voluto un po' per chiudere la valvola di intercettazione. Ma la perdita è stata comunque fermata presto.`,
          tl: `La valvola di sfiato bloccata aperta viene scoperta presto e la valvola di intercettazione viene chiusa. La perdita di refrigerante si ferma.` },
        { l: `Il reattore è spento. Continua a osservare`, d: `Il reattore si è spento in automatico. Non avere fretta. Tieni d'occhio gli strumenti.`,
          ok: `Gli strumenti sembravano tranquilli. Ma per tutto il tempo si perdeva refrigerante.`,
          ng: `Mentre i controlli venivano rimandati, il refrigerante primario continuava a fuoriuscire.`,
          tl: `I controlli vengono rimandati e il refrigerante continua a fuoriuscire.` }
      ],
      hist: `Gli operatori si fidarono della spia e credettero che la valvola di sfiato si fosse chiusa. Notarono che il tubo a valle era caldo, ma lo attribuirono alla vecchia perdita. Dopo circa otto minuti si accorsero che le valvole dell'alimento di emergenza erano rimaste chiuse e le aprirono. La valvola di sfiato rimase aperta e il refrigerante primario continuò a fuoriuscire.`,
      lesson: `Sappi che cosa mostra davvero un indicatore. «È stato inviato un comando di chiusura» non equivale a «si è chiusa».`,
      histTl: `Si fidarono della spia e non videro la valvola di sfiato bloccata aperta`
    },
    {
      clock: `Poco dopo le 4:00`,
      title: `Il livello del pressurizzatore`,
      sit: `Con la pressione del refrigerante primario in calo, l'iniezione ad alta pressione del sistema di raffreddamento di emergenza del nocciolo è partita automaticamente. Ma l'indicatore di livello del pressurizzatore continua a salire ed è quasi al massimo. Gli operatori sono stati addestrati rigorosamente a evitare che il pressurizzatore si riempia del tutto d'acqua, il cosiddetto «andare in pieno». Se va in pieno, si perde il controllo della pressione e le tubazioni potrebbero danneggiarsi.`,
      rep: [
        { f: `Manometro del primario`, t: `La pressione continua a scendere. Se ci fosse più acqua, la pressione non dovrebbe calare.` },
        { f: `Termometro del primario`, t: `Il refrigerante primario si sta avvicinando al punto di ebollizione per la sua pressione.` },
        { f: `Livello del pressurizzatore`, t: `Il livello continua a salire. Nel primario c'è acqua in abbondanza. Se non si riduce l'iniezione, andrà in pieno.`, why: `Il livello saliva perché il refrigerante bolliva vicino al nocciolo e le bolle di vapore spingevano l'acqua nel pressurizzatore. L'acqua continuava a uscire dalla valvola di sfiato aperta. L'indicatore di livello non mostrava quanta acqua ci fosse davvero nel nocciolo.` }
      ],
      inv: `Hai confrontato pressione e temperatura. Il refrigerante primario è vicino al punto di ebollizione per la sua pressione. Potrebbe esserci ebollizione vicino al nocciolo. Il livello in aumento non significa per forza più acqua.`,
      adv: {
        c: `L'indicatore di livello e il manometro non concordano. Quando non concordano, dovremmo privilegiare il raffreddamento del nocciolo.`,
        a: `Se va in pieno, perdiamo il controllo. Riduci l'iniezione, come ci hanno addestrati.`,
        d: `Una via di mezzo tra i due strumenti minimizza l'errore. Dimezza l'iniezione.`
      },
      flawWhy: `Ares ha visto solo il pericolo che era stato addestrato a temere. Ha scartato senza verificarla la contraddizione tra l'indicatore di livello e il manometro, che si muovevano in direzioni opposte.`,
      opt: [
        { l: `Riduci l'iniezione ad alta pressione per non andare in pieno`, d: `Come da addestramento, la priorità assoluta è evitare che il pressurizzatore si riempia.`,
          ok: `Il livello del pressurizzatore è salito più lentamente. Ma l'acqua nel nocciolo continuava a calare lentamente.`,
          ng: `Con l'iniezione ridotta, al nocciolo non arrivava abbastanza acqua.` },
        { l: `Mantieni l'iniezione ad alta pressione al massimo`, d: `Fidati di pressione e temperatura più che dell'indicatore di livello. Accetta il rischio di andare in pieno e continua a mandare acqua al nocciolo.`,
          ok: `Il pressurizzatore è arrivato quasi al massimo, ma il nocciolo è rimasto coperto d'acqua.`,
          ng: `Il pressurizzatore è andato in pieno e il controllo della pressione è diventato più difficile. Ma il nocciolo è rimasto raffreddato.`,
          tl: `L'iniezione ad alta pressione resta al massimo e il nocciolo rimane raffreddato.` },
        { l: `Dimezza l'iniezione e osserva`, d: `Non scartare nessuno dei due strumenti. Scegli una via di mezzo.`,
          ok: `L'acqua nel nocciolo è calata più lentamente. Ma la perdita in sé non è stata fermata.`,
          ng: `L'acqua nel nocciolo continuava a calare lentamente.`,
          tl: `L'iniezione ad alta pressione viene dimezzata. L'acqua nel nocciolo cala lentamente.` }
      ],
      hist: `Gli operatori si fidarono dell'indicatore di livello del pressurizzatore e ridussero drasticamente l'iniezione ad alta pressione per evitare di andare in pieno. Nel nocciolo, il refrigerante continuò a calare. La Commissione presidenziale (la Commissione Kemeny) indicò poi questa decisione come una delle cause principali della gravità dell'incidente. Ma la commissione segnalò anche problemi non solo negli operatori, ma nella loro formazione, nelle procedure e nella progettazione degli strumenti.`,
      lesson: `Quando due strumenti si contraddicono, cerca una spiegazione che li renda veri entrambi prima di scartarne uno.`,
      histTl: `Si fidarono del livello del pressurizzatore e ridussero l'iniezione ad alta pressione`
    },
    {
      clock: `Verso le 6:00`,
      title: `Una valanga di allarmi`,
      sit: `Dall'inizio dell'incidente, in sala controllo suonano più di cento allarmi e le spie continuano a lampeggiare. La stampante che registra gli allarmi è rimasta molto indietro. Tra le 5 e le 6 le pompe del refrigerante del reattore hanno cominciato a vibrare violentemente e gli operatori le hanno spente. Nessuno sa con certezza che cosa stia succedendo dentro il reattore. Poco dopo le 6:00, il capoturno del turno successivo arriva in sala controllo.`,
      rep: [
        { f: `Stampante allarmi`, t: `La stampante non tiene il passo. I dati che escono ora risalgono a parecchio tempo fa.` },
        { f: `Edificio di contenimento`, t: `Pressione e temperatura all'interno dell'edificio di contenimento stanno salendo leggermente.` },
        { f: `Operatore di turno`, t: `Quasi tutti questi allarmi sono errori degli strumenti. Se li risolviamo uno per uno seguendo le procedure, la situazione si calmerà.`, why: `Gli allarmi non erano errori. Indicavano che si stava ancora perdendo refrigerante. Inseguendo più di cento allarmi uno per uno, la squadra aveva perso di vista il quadro complessivo.` }
      ],
      inv: `Hai confrontato la temperatura a valle della valvola di sfiato con quelle dei tubi delle valvole di sicurezza vicine. Solo il tubo della valvola di sfiato è nettamente caldo. La valvola è aperta.`,
      adv: {
        c: `Dovremmo gestire ogni allarme con attenzione, uno alla volta. Manovrare le valvole in fretta potrebbe creare nuovi problemi.`,
        a: `Riavvia le pompe e spingi a forza l'acqua nel nocciolo.`,
        d: `La temperatura a valle della valvola di sfiato è alta dall'inizio dell'incidente. Quel solo dato spiega molti degli altri problemi.`
      },
      flawWhy: `Minerva ha confuso la prudenza con l'eseguire le procedure un passo alla volta. Davanti a più di cento allarmi, la scelta davvero prudente era fare un passo indietro e riesaminare tutto da capo.`,
      opt: [
        { l: `Fai riesaminare tutto da occhi nuovi e chiudi la valvola di intercettazione`, d: `Chiedi al personale appena arrivato di guardare tutti gli strumenti, non gli allarmi. Sospetta la valvola di sfiato e chiudi la sua valvola di intercettazione.`,
          ok: `Alle 6:22 la valvola di intercettazione è stata chiusa. La perdita di refrigerante si è finalmente fermata. Ma il nocciolo era già gravemente danneggiato.`,
          ng: `Chiudere la valvola di intercettazione ha fermato la perdita. Ma la temperatura del nocciolo scende lentamente.` },
        { l: `Risolvi gli allarmi uno per uno seguendo le procedure`, d: `Controlla in ordine ogni allarme che suona, dall'alto.`,
          ok: `Alcuni allarmi sono stati risolti. Ma la valvola di sfiato è rimasta aperta.`,
          ng: `Mentre la squadra era occupata con gli allarmi, l'acqua nel nocciolo è calata ancora.`,
          tl: `Occupata con gli allarmi, la squadra lascia passare il tempo senza accorgersi della valvola di sfiato bloccata aperta.` },
        { l: `Riavvia le pompe del refrigerante del reattore`, d: `Rimetti in funzione le pompe spente e fai circolare acqua nel nocciolo.`,
          ok: `Le pompe hanno fatto circolare acqua per un po'. Ma la causa della perdita è ancora lì.`,
          ng: `Le pompe hanno vibrato violentemente e hai dovuto spegnerle di nuovo subito.`,
          tl: `Le pompe del refrigerante vengono riavviate senza conoscere la causa. Le violente vibrazioni continuano.` }
      ],
      hist: `Alle 6:22 la valvola di intercettazione della valvola di sfiato fu chiusa. Si dice che i capoturno arrivati per il turno successivo avessero intuito che la valvola di sfiato poteva essere bloccata aperta. Dall'inizio dell'incidente erano passate circa due ore e venti minuti. Le indagini successive accertarono che circa metà del nocciolo si era fusa.`,
      lesson: `Quando gli allarmi sono troppi, ognuno diventa rumore anziché informazione. Fai in modo di coinvolgere occhi che riesaminino tutto da capo.`,
      histTl: `Il turno successivo scoprì la valvola di sfiato bloccata aperta e chiuse la valvola di intercettazione`
    },
    {
      clock: `30 marzo (venerdì), mattina`,
      title: `Donne incinte e bambini`,
      sit: `È il terzo giorno dell'incidente. Il reattore viene ancora raffreddato, ma non è stabile. Stamattina, per abbassare la pressione, è stato scaricato all'esterno gas radioattivo da un serbatoio. Un elicottero ha misurato un livello di radiazioni elevato proprio sopra il camino di scarico. Mentre il dato si diffonde, crescono le richieste di evacuare i residenti. Da qui in poi decidi nei panni del governatore Thornburgh.`,
      rep: [
        { f: `Responsabile radiazioni dello Stato`, t: `I livelli misurati fuori dalla centrale sono molto più bassi del valore registrato sopra il camino.` },
        { f: `Esperto della NRC`, t: `Le donne incinte e i bambini piccoli sono più sensibili alle radiazioni. Per precauzione, sarebbe bene che si allontanassero dalla zona.` },
        { f: `Funzionario della sede NRC`, t: `In base alla misurazione, i residenti entro 10 miglia (circa 16 km) dalla centrale dovrebbero essere evacuati.`, why: `Quel valore era stato misurato proprio sopra il camino di scarico. Non era la dose che avrebbero ricevuto le persone intorno alla centrale. La raccomandazione fu fatta senza verificare a fondo il significato del dato.` }
      ],
      inv: `I funzionari dello Stato hanno raccolto i valori effettivamente misurati intorno alla centrale. I livelli fuori dalla centrale sono molto più bassi. Il dato dell'elicottero era stato rilevato proprio sopra il camino di scarico.`,
      adv: {
        c: `Proteggiamo prima i più vulnerabili. Crea molta meno confusione che spostare tutti.`,
        a: `La sede della NRC raccomanda l'evacuazione. Non c'è tempo per esitare. Dobbiamo anticipare e spostare l'intera zona.`,
        d: `I livelli misurati intorno alla centrale sono bassi. Statisticamente, il rischio di incidenti stradali durante un'evacuazione è maggiore.`
      },
      flawWhy: `Nella fretta di «anticipare», Ares non ha mai verificato dove fosse stato misurato il dato. Spostare moltissime persone su una premessa falsa significa che l'evacuazione stessa può fare vittime.`,
      opt: [
        { l: `Consiglia a incinte e bambini entro 5 miglia di partire, e a chi è entro 10 miglia di restare in casa`, d: `Chiedi di allontanarsi solo a chi è più sensibile alle radiazioni. Chiedi agli altri residenti di restare al chiuso.`,
          ok: `Le scuole vicine hanno chiuso e sono stati aperti dei centri di accoglienza. Molti più residenti di quelli coperti dal consiglio hanno lasciato la zona di propria iniziativa.`,
          ng: `Il consiglio è stato diffuso, ma anche chi non era coinvolto ha cominciato a lasciare la città tutto insieme. Le strade si sono intasate e la paura si è diffusa.` },
        { l: `Ordina l'evacuazione di tutti entro 10 miglia`, d: `Segui la raccomandazione della sede NRC e sposta l'intera zona in una volta.`,
          ok: `L'evacuazione è andata avanti. Ma quando il dato alla base si è rivelato un equivoco, la fiducia nello Stato ne è uscita scossa.`,
          ng: `Le strade si sono bloccate. Alcune persone si sono sentite male durante il trasferimento da ospedali e case di riposo.`,
          tl: `Un ordine di evacuazione copre 10 miglia. Traffico e confusione rendono difficile spostare ospedali e case di riposo.` },
        { l: `Dichiara che non c'è pericolo e non dare indicazioni`, d: `I livelli misurati intorno alla centrale sono bassi. Aspetta e osserva, per non alimentare la paura.`,
          ok: `Non c'è stata grande confusione. Ma quando il rilascio è stato reso noto, nessuno ha più creduto agli annunci dello Stato.`,
          ng: `La notizia del rilascio si è diffusa per prima e i residenti si sono infuriati per il silenzio dello Stato.`,
          tl: `Lo Stato non dà indicazioni. Quando il rilascio viene a galla, la fiducia crolla.` }
      ],
      hist: `Il governatore Thornburgh consigliò alle donne incinte e ai bambini in età prescolare entro 5 miglia (circa 8 km) dalla centrale di allontanarsi, e le scuole vicine furono chiuse. Chiese ai residenti entro 10 miglia di restare in casa. Il consiglio riguardava solo un piccolo gruppo, ma si dice che ben oltre centomila persone lasciarono la zona di propria iniziativa.`,
      lesson: `Prima di usare un dato, verifica dove è stato misurato e che cosa misurava. Una decisione che individua chi proteggere può proteggere meglio di una che sposta tutti.`,
      histTl: `Il governatore Thornburgh consigliò a donne incinte e bambini in età prescolare di allontanarsi`
    },
    {
      clock: `31 marzo (sabato)`,
      title: `La bolla di idrogeno`,
      sit: `Nella parte alta del recipiente del reattore è stata scoperta una grande bolla di idrogeno. Si è formata quando la guaina surriscaldata del combustibile ha reagito con l'acqua. Il pomeriggio del primo giorno, l'idrogeno è bruciato dentro l'edificio di contenimento e la pressione ha avuto un picco momentaneo. Alcuni esperti della NRC temono che, se nella bolla si accumula ossigeno, possa esplodere. I media danno grande spazio a questo timore e l'ansia intorno alla centrale è al culmine.`,
      rep: [
        { f: `Ingegneri della centrale`, t: `Se regoliamo pressione e portata d'acqua poco alla volta, possiamo ridurre la bolla.` },
        { f: `Laboratorio esterno`, t: `Ci sono calcoli che mostrano che l'idrogeno disciolto nell'acqua si combina con l'ossigeno, quindi è improbabile che l'ossigeno si accumuli nella bolla.` },
        { f: `Stima della NRC`, t: `L'ossigeno nella bolla continua ad aumentare. Entro pochi giorni raggiungerà una concentrazione esplosiva.`, why: `L'acqua del reattore conteneva una grande quantità di idrogeno disciolto, e l'ossigeno prodotto dalle radiazioni si ricombinava rapidamente con esso tornando acqua. L'ossigeno non poteva accumularsi nella bolla e non c'era pericolo di esplosione. Nel giro di pochi giorni la NRC giunse alla stessa conclusione.` }
      ],
      inv: `Hai fatto verificare i calcoli da diversi istituti di ricerca. L'ossigeno non può accumularsi nella bolla. La loro conclusione è che il pericolo di esplosione è quasi nullo.`,
      adv: {
        c: `Dovremmo allontanare i residenti nel caso esploda davvero.`,
        a: `Dobbiamo eliminare la bolla subito. Più aspettiamo, più cresce il pericolo.`,
        d: `Secondo la stima, la concentrazione di ossigeno entrerà nella fascia esplosiva entro pochi giorni. La mossa razionale è accelerare i preparativi per l'evacuazione.`
      },
      flawWhy: `La stima di Laplace ignorava un fatto chimico basilare: l'idrogeno disciolto nell'acqua si combina con l'ossigeno. Anche se i calcoli sono giusti, una premessa sbagliata dà una risposta sbagliata.`,
      opt: [
        { l: `Fai verificare i calcoli e riduci la bolla poco alla volta`, d: `Confronta i calcoli di più istituti. Intanto riduci la bolla regolando gradualmente la pressione. Mantieni un unico canale per le informazioni.`,
          ok: `È arrivata la conclusione: non c'era pericolo di esplosione. In pochi giorni la bolla si è ridotta molto. Il 1º aprile il presidente Carter ha visitato la centrale.`,
          ng: `La bolla si è ridotta. Ma finché il timore non è stato escluso, i notiziari hanno continuato a diffondere ansia.` },
        { l: `Annuncia il pericolo di esplosione e prepara l'evacuazione entro 20 miglia`, d: `Per sicurezza, agisci partendo dall'ipotesi peggiore.`,
          ok: `I piani di evacuazione erano pronti. Ma quando è stato chiaro che non c'era alcun pericolo, l'annuncio è stato visto come un falso allarme.`,
          ng: `Dopo l'annuncio, moltissime persone entro 20 miglia si sono messe in movimento tutte insieme. La confusione si è diffusa.`,
          tl: `Viene annunciato il pericolo di un'esplosione di idrogeno. Inizia un'evacuazione di massa entro 20 miglia e la confusione si diffonde.` },
        { l: `Abbassa in fretta la pressione ed elimina la bolla in un colpo`, d: `Prima che la bolla cresca, fai calare bruscamente la pressione per eliminarla.`,
          ok: `La bolla si è ridotta. Ma il rapido calo di pressione ha fatto salire per breve tempo la temperatura del nocciolo.`,
          ng: `Il rapido calo di pressione ha fatto espandere la bolla e parte del nocciolo è rimasta di nuovo scoperta.`,
          tl: `Un rapido calo di pressione fa espandere la bolla e il nocciolo resta di nuovo scoperto.` }
      ],
      hist: `Harold Denton della NRC giunse sul posto e le informazioni della centrale e del governo federale furono riunite in un unico canale. I calcoli di diversi istituti mostrarono che la bolla non rischiava di esplodere. In pochi giorni la bolla si ridusse molto. Il 1º aprile il presidente Carter visitò la centrale.`,
      lesson: `Più un calcolo fa paura, più dovresti farne verificare le premesse a qualcun altro. Mentre viene verificato, mantieni un unico canale per le informazioni.`,
      histTl: `Si accertò che la bolla di idrogeno non rischiava di esplodere. Il presidente Carter visitò il sito.`
    }
  ]
};

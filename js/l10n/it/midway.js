window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: "La battaglia delle Midway",
  sub: "La mattina fatale",
  year: "Giugno 1942",
  place: "Pacifico settentrionale, ponte di comando della portaerei Akagi",
  role: "Comandante della Prima flotta aerea",
  roleNote: "Al posto del viceammiraglio Chuichi Nagumo",
  meters: ["Forza delle portaerei", "Obiettivi della missione", "Conoscenza del nemico"],
  intro: [
    "Giugno 1942. Sei mesi dopo Pearl Harbor, la Marina imperiale giapponese domina il Pacifico.",
    "La Flotta combinata ha preparato un piano per conquistare l'atollo di Midway. Lo scopo è attirare le portaerei americane e distruggerle.",
    "Il Kido Butai, la forza d'attacco di quattro portaerei, deve colpire la base dell'isola e anche le eventuali portaerei americane. Ha due obiettivi insieme.",
    "Sei il comandante della Prima flotta aerea. Sei sul ponte di comando dell'ammiraglia Akagi. Tutti gli orari sono locali."
  ],
  endings: [
    { title: "Forze preservate", text: "Gli obiettivi della missione non sono stati raggiunti. Ma hai riportato a casa gran parte delle portaerei e degli equipaggi di volo veterani. La guerra continua." },
    { title: "Un pareggio a caro prezzo", text: "Hai subito perdite pesanti, ma hai anche colpito duramente gli americani. I veterani perduti, però, non saranno facili da rimpiazzare." },
    { title: "La forza portaerei distrutta", text: "La forza portaerei ha subito un colpo devastante. Da questo giorno le sorti della guerra del Pacifico cominciano a cambiare." }
  ],
  epilogue: "Storicamente, la Marina giapponese perse quattro portaerei (Akagi, Kaga, Soryu, Hiryu), un incrociatore pesante e molti aviatori e meccanici veterani. Gli americani persero la portaerei Yorktown e un cacciatorpediniere. Dopo questa battaglia, l'iniziativa nella guerra del Pacifico passò agli Stati Uniti.",
  turns: [
    {
      clock: "4 giugno, ore 4:30",
      title: "La rete di ricognizione",
      sit: "Comandi quattro portaerei (Akagi, Kaga, Hiryu, Soryu) per l'attacco a Midway. La prima ondata d'attacco, di 108 aerei, ha cominciato a decollare. Il comando della Flotta combinata ritiene che non ci siano portaerei americane vicino a Midway. Il piano è inviare un ricognitore lungo ciascuna di sette linee di ricerca. Ma l'idrovolante n. 4 dell'incrociatore pesante Tone è in ritardo per un guasto alla catapulta.",
      rep: [
        { f: "Comando Flotta combinata", t: "La forza portaerei americana è vicino a Pearl Harbor e si prevede che prenda il mare dopo l'attacco a Midway.", why: "Gli americani avevano decifrato il codice navale giapponese, JN-25, e conoscevano le linee generali del piano. Tre portaerei americane (Enterprise, Hornet, Yorktown) erano già in agguato a nord-est di Midway." },
        { f: "Ufficiale d'aviazione di Stato maggiore", t: "Ogni aereo che destiniamo alla ricognizione è uno in meno per l'attacco a Midway." },
        { f: "Incrociatore pesante Tone", t: "Idrovolante n. 4 in ritardo di circa 30 minuti per un guasto alla catapulta." }
      ],
      inv: "Fai controllare le comunicazioni radio del nemico. Il traffico è più intenso del solito intorno a Midway e a nord-est.",
      adv: {
        c: "La rete di ricognizione è troppo rada. Anche a costo di un po' di potenza d'attacco, dobbiamo accertare che non ci siano portaerei nemiche.",
        a: "Il comando dice che non ci sono portaerei nemiche. Mettiamo tutto nell'attacco.",
        d: "Il piano in vigore è ottimizzato sulle operazioni passate. Il costo della confusione provocata da un cambiamento è maggiore."
      },
      flawWhy: "Ares ha trattato la convinzione del comando, «non ci sono portaerei nemiche», come un fatto accertato.",
      opt: [
        { l: "Lancia sette ricognitori come previsto", d: "Un aereo per linea di ricerca. Aspetta il ritardo del n. 4 della Tone.", ok: "I ricognitori sono partiti lungo le rotte assegnate. La rete è rada, ma la tua potenza d'attacco è intatta.", ng: "La rete era rada, e il settore assegnato al n. 4 della Tone, in ritardo, è rimasto scoperto." },
        { l: "Due ondate sfalsate per una rete più fitta", d: "Togli qualche aereo alla forza d'attacco e invia più tardi una seconda ondata di ricognitori. Accerta che non ci siano portaerei nemiche.", ok: "La seconda ondata ha colto presto i segni di una flotta americana a nord-est.", ng: "La rete era più fitta, ma le dense nubi hanno ritardato ogni avvistamento. Hai comunque ristretto le zone in cui il nemico non c'era.", tl: "Una ricerca in due fasi individua presto la flotta americana" },
        { l: "Riduci la ricerca e rinforza l'attacco", d: "Dai per scontato che non ci siano portaerei nemiche e scaglia tutto su Midway.", ok: "Il colpo alla base di Midway è stato più duro. Ma il mare intorno a voi è senza sorveglianza.", ng: "Gli aerei d'attacco americani sono spuntati dal vuoto della ricerca.", tl: "Una ricerca ridotta ritarda gravemente l'individuazione della flotta americana" }
      ],
      hist: "Nagumo lanciò sette ricognitori come previsto. Il n. 4 della Tone decollò con circa 30 minuti di ritardo. La forza portaerei americana era nel suo settore.",
      lesson: "Se costruisci un piano sull'ipotesi che «il nemico non dovrebbe esserci», prevedi un modo per accorgerti per primo se l'ipotesi è sbagliata.",
      histTl: "Lanciati sette ricognitori. Il n. 4 della Tone è in ritardo di circa 30 minuti"
    },
    {
      clock: "4 giugno, ore 7:00",
      title: "Serve un secondo attacco",
      sit: "Il tenente di vascello Joichi Tomonaga, capo dell'attacco a Midway, ha segnalato: «Serve un secondo attacco». Le piste dell'isola sono ancora utilizzabili. Gli aerei americani dall'isola continuano ad attaccare. Sui vostri ponti, gli aerei d'attacco armati di siluri e bombe perforanti sono pronti nel caso compaiano portaerei nemiche.",
      rep: [
        { f: "Ten. v. Tomonaga, capo dell'attacco", t: "«Serve un secondo attacco.»" },
        { f: "Vedette", t: "Aerosiluranti e bombardieri americani da Midway attaccano la flotta a ripetizione. Finora nessun colpo a segno." },
        { f: "Ricognitori", t: "«Finora nessun nemico avvistato su alcuna linea di ricerca.»", why: "«Non avvistato» non significa «non c'è». In quel momento il n. 4 della Tone, decollato in ritardo, non aveva ancora raggiunto il limite del suo settore." }
      ],
      inv: "Controlli la posizione di ogni ricognitore. Il n. 4 della Tone non ha ancora raggiunto la fine della sua linea di ricerca. Il nord-est, semplicemente, non è ancora stato esplorato.",
      adv: {
        c: "Non dobbiamo smontare l'armamento antinave finché la ricerca non è completa. È la nostra carta vincente se compaiono portaerei nemiche.",
        a: "Gli attacchi non finiranno finché non liquidiamo la base sull'isola. Riarmiamo subito e lanciamo un secondo attacco.",
        d: "Quando l'incertezza è alta, dividere le forze è la scelta solida in termini di valore atteso."
      },
      flawWhy: "Laplace ha applicato la regola generale «dividere riduce il rischio». Ma nella guerra tra portaerei un attacco a metà forza non infligge un colpo decisivo a nessuno dei due bersagli.",
      opt: [
        { l: "Riarma la riserva con bombe terrestri", d: "Dai priorità a un secondo attacco alla base di Midway. Il riarmo richiederà più di un'ora.", ok: "Il riarmo è cominciato negli hangar. Sottocoperta bombe e siluri sono ovunque.", ng: "Mentre il lavoro andava avanti, sulle navi ha cominciato a diffondersi la confusione." },
        { l: "Mantieni l'armamento antinave", d: "Resta in guardia contro le portaerei nemiche finché non arrivano i risultati della ricerca.", ok: "Quando è giunta notizia di una flotta nemica, la forza d'attacco era pronta a decollare subito.", ng: "Gli attacchi dall'isola sono continuati, ma la tua forza antinave è ancora disponibile.", tl: "Armamento antinave mantenuto. Pronto a reagire appena si trovano portaerei nemiche" },
        { l: "Riarma solo metà con bombe terrestri", d: "Preparati a metà per ciascuna eventualità.", ok: "Ti sei preparato a entrambe, ma ogni gruppo d'attacco era troppo piccolo per contare.", ng: "Nella confusione del lavoro, nessuno dei due gruppi è potuto decollare per molto tempo.", tl: "La forza viene divisa a metà, e nessuno dei due attacchi è abbastanza forte" }
      ],
      hist: "Verso le 7:15 Nagumo ordinò di riarmare gli aerei d'attacco di riserva con bombe terrestri.",
      lesson: "Distingui «non trovato» da «non c'è». Sappi sempre quali luoghi non hai ancora finito di esplorare.",
      histTl: "Ordina di riarmare la riserva con bombe terrestri"
    },
    {
      clock: "4 giugno, ore 7:40",
      title: "Dieci navi nemiche",
      sit: "Nel pieno del riarmo arriva un rapporto dal n. 4 della Tone: «Avvistate quelle che sembrano dieci navi nemiche». I tipi di nave sono ignoti. Ci sono portaerei o no? Il lavoro è a metà. Gli hangar sono un ammasso di siluri rimossi e bombe terrestri.",
      rep: [
        { f: "Ricognitore n. 4 Tone", t: "«Avvistate quelle che sembrano dieci navi nemiche. Rilevamento 10 gradi da Midway, 240 miglia.»" },
        { f: "Ufficiale d'aviazione di Stato maggiore", t: "È difficile credere che una flotta di dieci navi navighi senza una portaerei." },
        { f: "Ufficiale alle comunicazioni", t: "Dev'essere una forza di superficie di incrociatori e cacciatorpediniere. Se ci fosse una portaerei, l'avrebbero segnalata subito.", why: "Il ricognitore faticava a identificare i tipi di nave. Circa 40 minuti dopo, il rapporto fu corretto in «una nave che sembra una portaerei». In realtà le portaerei erano tre." }
      ],
      inv: "Ordini al n. 4 della Tone: «Confermare i tipi di nave e mantenere il contatto». Il tempo continua a passare in attesa della risposta.",
      adv: {
        c: "Dobbiamo agire come se ci fosse una portaerei. Se sbagliamo, perdiamo solo tempo. Se abbiamo ragione, salviamo la flotta.",
        a: "Non dobbiamo farci sviare da una forza di superficie di cui non conosciamo nemmeno i tipi. Colpiamo l'isola come previsto.",
        d: "Le decisioni prese con troppo poche informazioni hanno un'alta probabilità di errore. La condotta razionale è attendere altri dati."
      },
      flawWhy: "Laplace ha lasciato fuori dal calcolo il costo dell'attesa. Mentre aspettavamo, gli aerei d'attacco americani erano già in volo.",
      opt: [
        { l: "Ferma i lavori e torna all'armamento antinave", d: "Preparati al caso peggiore, cioè che ci sia una portaerei. Ricarica i siluri rimossi.", ok: "È cominciato il riarmo per l'attacco antinave. Ora i tuoi preparativi fronteggiano il caso peggiore.", ng: "Il cambio di ordini ha gettato gli hangar in una confusione ancora maggiore. Le bombe terrestri rimosse restano abbandonate sul ponte." },
        { l: "Continua il riarmo e dai priorità a Midway", d: "Della forza non identificata ti occuperai dopo.", ok: "I preparativi per l'attacco a Midway sono andati avanti. Ma la flotta a nord-est è ancora non identificata.", ng: "Ti è sfuggita una flotta nemica con portaerei, e la tua forza d'attacco era carica solo di bombe terrestri.", tl: "Accantona il rapporto sulla flotta nemica e dà priorità a un nuovo attacco a Midway" },
        { l: "Aspetta di conoscere i tipi di nave", d: "Cambiare continuamente ordini su informazioni incerte aumenta solo la confusione. Attendi la conferma.", ok: "Circa 40 minuti dopo è arrivato il rapporto: «una nave che sembra una portaerei». Ma nel frattempo i lavori si erano fermati.", ng: "I lavori si sono fermati durante l'attesa, e nessuno dei due preparativi è avanzato.", tl: "Attende la conferma dei tipi di nave. I lavori si fermano per 40 minuti" }
      ],
      hist: "Verso le 7:45 Nagumo sospese il riarmo e ordinò i preparativi per un attacco antinave. Verso le 8:20 il n. 4 della Tone riferì: «Il nemico è accompagnato da quella che sembra una portaerei in posizione arretrata».",
      lesson: "Quando le informazioni sono incomplete, preparati all'eventualità che costa di più se ti sbagli. Anche aspettare ha un costo.",
      histTl: "Riarmo sospeso. Poco dopo: «una nave che sembra una portaerei»"
    },
    {
      clock: "4 giugno, ore 8:30",
      title: "Subito o quando è pronto?",
      sit: "Non c'è più alcun dubbio: le portaerei americane ci sono. Sopra di voi, la forza d'attacco di ritorno da Midway gira in cerchio, quasi senza carburante. Gli aerei americani dall'isola attaccano ancora, e i caccia a difesa della flotta stanno finendo carburante e munizioni. Arriva un segnale del contrammiraglio Tamon Yamaguchi sulla Hiryu: «Ritengo opportuno lanciare subito la forza d'attacco».",
      sitIf: [
        "I tuoi preparativi hanno dato frutto. Sul ponte è schierata una forza d'attacco armata per colpire le navi. Ma sopra di voi la forza di ritorno da Midway gira in cerchio, quasi senza carburante. Gli aerei americani dall'isola attaccano ancora. Arriva un segnale del contrammiraglio Tamon Yamaguchi sulla Hiryu: «Ritengo opportuno lanciare subito la forza d'attacco»."
      ],
      rep: [
        { f: "C.amm. Tamon Yamaguchi (Hiryu)", t: "«Ritengo opportuno lanciare subito la forza d'attacco.»" },
        { f: "Ufficiale di volo", t: "Ora possiamo lanciare solo una parte dei bombardieri in picchiata. Di scorta di caccia possiamo dargliene quasi nessuna. Il recupero degli aerei di ritorno sarà ritardato, e alcuni finiranno in mare senza carburante." },
        { f: "Ufficiale di rotta", t: "Anche se le portaerei americane lanciassero un attacco, è ancora a due ore di distanza.", why: "Le portaerei americane avevano già lanciato. I gruppi d'attacco di Hornet ed Enterprise decollavano da poco dopo le 7:00." }
      ],
      inv: "Ordini alle vedette e agli intercettatori radio di intensificare la sorveglianza. Arrivano diverse trasmissioni di aerei americani. Molto probabilmente le portaerei americane hanno già lanciato.",
      adv: {
        c: "Un attacco senza scorta potrebbe essere annientato, come gli aerei americani di stamattina. Prima recuperiamo gli aerei, poi colpiamo tutti insieme a piena forza.",
        a: "L'ammiraglio Yamaguchi ha ragione. Se aspettiamo la disposizione perfetta, colpiranno prima loro.",
        d: "L'ufficiale di rotta stima che l'attacco nemico sia a due ore. La mossa migliore è aumentare la distanza e riorganizzarsi."
      },
      flawWhy: "Laplace ha inserito direttamente nel calcolo la stima dell'ufficiale di rotta. Non ha mai verificato la variabile più importante: se il nemico avesse già lanciato.",
      opt: [
        { l: "Recupera gli aerei, poi attacca in forze", d: "Recupera la forza d'attacco in volo e organizza un attacco vero e proprio con la scorta di caccia.", ok: "Il recupero è completato e i preparativi per l'attacco vanno avanti. Vira a nord per avvicinarti alle portaerei americane.", ng: "Poco dopo le 10:20, i bombardieri in picchiata americani sono sbucati da uno squarcio tra le nubi. Akagi, Kaga e Soryu sono state colpite una dopo l'altra e avvolte dalle fiamme." },
        { l: "Lancia subito quello che hai", d: "Prendi l'iniziativa anche con poca scorta. Accetta che alcuni aerei di ritorno finiranno in mare.", ok: "È decollata una forza d'attacco incompleta. Ora c'è la possibilità di colpire le portaerei americane.", ng: "La piccola forza d'attacco è stata fermata dai caccia americani. Sul ponte gli equipaggi erano occupati a recuperare gli aerei, e la flotta è rimasta indifesa.", tl: "Lancia subito un attacco senza scorta" },
        { l: "Ripiega a nord e riorganizzati", d: "Aumenta la distanza dal nemico e guadagna tempo per recuperare e riorganizzare.", ok: "La prima ondata americana ha colpito il mare vuoto. Ma la tabella di marcia per Midway è saltata.", ng: "Il ripiegamento è arrivato troppo tardi. I bombardieri in picchiata americani hanno sorpreso la flotta in pieno recupero.", tl: "Porta la flotta a nord, e la tabella di marcia dell'operazione salta" }
      ],
      hist: "Nagumo scelse di recuperare prima gli aerei e attaccare una volta pronto. Poco dopo le 10:20 i bombardieri in picchiata americani attaccarono Akagi, Kaga e Soryu, e in pochi minuti tutte e tre erano in fiamme. L'episodio è noto come i «cinque minuti fatali», ma le ricerche recenti respingono la tesi che la forza d'attacco stesse per decollare. Qualunque strada avesse scelto, le sue possibilità erano forse esigue.",
      lesson: "Certe situazioni hanno buone ragioni da entrambe le parti. Allora ciò che conta non è il risultato, ma saper spiegare che cosa hai presupposto e a che cosa hai dato la precedenza.",
      histTl: "Akagi, Kaga e Soryu sono colpite dai bombardieri in picchiata e incendiate"
    },
    {
      clock: "4 giugno, ore 11:00",
      title: "L'ultima portaerei",
      sit: "Akagi, Kaga e Soryu bruciano. Solo la Hiryu è rimasta intatta. Hai trasferito la tua insegna sull'incrociatore leggero Nagara. Il contrammiraglio Yamaguchi sulla Hiryu segnala: «Assumo ora il comando delle operazioni aeree».",
      sitIf: [
        "I bombardieri in picchiata americani hanno incendiato alcune delle tue portaerei. Le tue decisioni hanno contenuto i danni sotto il bilancio storico, ma la flotta è gravemente ferita. Il contrammiraglio Yamaguchi sulla Hiryu segnala: «Assumo ora il comando delle operazioni aeree». Contrattacchi con le portaerei rimaste o ti ritiri?"
      ],
      rep: [
        { f: "C.amm. Tamon Yamaguchi", t: "«Assumo ora il comando delle operazioni aeree.»" },
        { f: "Ricognizione", t: "Almeno una portaerei americana. Potrebbero essercene altre." },
        { f: "Ufficiale di Stato maggiore della flotta", t: "Agli americani resta una sola portaerei. Un contrattacco dalla Hiryu può pareggiare i conti.", why: "Le portaerei americane erano tre. I gruppi d'attacco della Hiryu danneggiarono gravemente la Yorktown, ma la Hiryu fu poi perduta per gli attacchi di Enterprise e Hornet." }
      ],
      inv: "Controlli le dichiarazioni degli aviatori americani catturati. Dicono che le portaerei americane sono tre.",
      adv: {
        c: "Altre perdite metterebbero a rischio l'intera guerra. Riportiamo a casa le navi e gli uomini rimasti.",
        a: "Resta una sola portaerei nemica. Se la Hiryu scambia colpi con lei, siamo di nuovo alla pari.",
        d: "La nostra Marina è superiore nel combattimento notturno. Avvicinarsi di notte con le navi di superficie offre il valore atteso più alto."
      },
      flawWhy: "Ares ha preso per vera la notizia non confermata che «resta una sola portaerei nemica». Anche la smania di recuperare ciò che era andato perduto offuscava il suo giudizio.",
      opt: [
        { l: "Contrattacca con la Hiryu", d: "Lascia le operazioni aeree all'ammiraglio Yamaguchi e colpisci le portaerei americane con quella che ti resta.", ok: "La forza d'attacco della Hiryu ha colpito la Yorktown. Ma le altre portaerei americane sono intatte, e la Hiryu è braccata.", ng: "La forza della Hiryu ha danneggiato la Yorktown. Ma in serata anche la Hiryu è stata colpita dai bombardieri in picchiata e incendiata." },
        { l: "Ordina il ritiro di tutte le navi", d: "Riporta a casa le navi e gli uomini rimasti.", ok: "La Hiryu, molte altre navi e i loro equipaggi di volo sono tornati a casa. Conservare questi veterani conterà molto nelle battaglie future.", ng: "Sei stato inseguito durante il ritiro, ma il grosso della flotta si è salvato.", tl: "Si ritira con la Hiryu. La maggior parte degli aviatori veterani sopravvive" },
        { l: "Cerca la battaglia notturna di superficie", d: "Avvicinati di notte alle portaerei americane e combatti a distanza ravvicinata.", ok: "Nel mare notturno non c'era traccia della flotta americana. Gli americani avevano mantenuto le distanze, evitando lo scontro di notte.", ng: "All'alba la flotta si era avvicinata troppo ed è stata esposta agli attacchi degli aerei americani.", tl: "Le navi di superficie avanzano cercando la battaglia notturna, ma la flotta americana si allontana" }
      ],
      hist: "I due attacchi della Hiryu lasciarono la Yorktown gravemente danneggiata. Ma verso le 17:00 anche la Hiryu fu colpita dai bombardieri in picchiata e incendiata. Il contrammiraglio Yamaguchi affondò con la sua nave. Prima dell'alba del giorno dopo, l'ammiraglio Isoroku Yamamoto, comandante in capo della Flotta combinata, annullò l'operazione.",
      lesson: "Le decisioni che mirano a recuperare le perdite tendono ad accrescerle. Pensa solo alla migliore mossa successiva a partire da qui.",
      histTl: "Anche la Hiryu è incendiata. Il giorno dopo l'ammiraglio Yamamoto annulla l'operazione"
    }
  ]
};

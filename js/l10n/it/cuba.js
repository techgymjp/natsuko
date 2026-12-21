window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Crisi dei missili di Cuba`,
  sub: `13 giorni dalla guerra nucleare`,
  year: `Ottobre 1962`,
  place: `Casa Bianca, Washington`,
  role: `Presidente degli Stati Uniti`,
  roleNote: `Al posto di John F. Kennedy`,
  meters: [`Margine per la pace`, `Sostegno in patria e all'estero`, `Margine di trattativa`],
  intro: [
    `Ottobre 1962. La Guerra fredda tra Stati Uniti e Unione Sovietica è diventata una corsa agli armamenti nucleari.`,
    `L'anno prima, lo sbarco nella Baia dei Porci, un'invasione di esuli cubani sostenuta dagli Stati Uniti, è finito in un fallimento.`,
    `Il governo di Fidel Castro a Cuba si è avvicinato all'Unione Sovietica. Mosca sostiene di inviare solo armi «difensive».`,
    `Sei il presidente degli Stati Uniti. Sulla tua scrivania è appena arrivata una singola foto di ricognizione.`
  ],
  endings: [
    { title: `La crisi è superata`, text: `Il mondo si è allontanato dall'orlo della guerra nucleare. Le tue decisioni hanno lasciato anche all'altra parte una via per fare un passo indietro.` },
    { title: `Una pace fragile`, text: `Il peggio è stato evitato. Ma il prezzo è stato un duro colpo alla fiducia dei tuoi alleati e del tuo stesso popolo.` },
    { title: `Oltre il limite`, text: `Una decisione dopo l'altra, hai spinto il mondo sulla soglia della guerra nucleare.` }
  ],
  epilogue: `Nella storia, l'Unione Sovietica annunciò il ritiro dei missili il 28 ottobre. L'anno seguente, il 1963, gli Stati Uniti ritirarono i missili Jupiter dalla Turchia. La crisi portò all'istituzione di una linea diretta tra i leader americano e sovietico, e nello stesso anno fu firmato il Trattato sulla messa al bando parziale degli esperimenti nucleari. Dopo la Guerra fredda emerse che a Cuba erano state portate molte testate nucleari, comprese armi nucleari tattiche.`,
  turns: [
    {
      clock: `16 ottobre, ore 8:45`,
      title: `Le foto di ricognizione`,
      sit: `Le foto scattate da un aereo spia U-2 mostrano una base di missili balistici a medio raggio (MRBM) vicino a San Cristóbal, nella parte occidentale di Cuba. La gittata è di circa 1.800 km. Gran parte degli Stati Uniti orientali, Washington compresa, è a portata di tiro. I sovietici hanno sempre sostenuto di non aver portato armi offensive. Le elezioni di metà mandato sono tra tre settimane.`,
      rep: [
        { f: `Centro di interpretazione fotografica della CIA`, t: `Abbiamo confermato installazioni di lancio per missili SS-4. Potrebbero essere pronte al lancio in appena 10 giorni-due settimane. La posizione delle testate nucleari non è confermata.` },
        { f: `Stato maggiore congiunto`, t: `Un attacco aereo a sorpresa può distruggere con certezza tutte le basi missilistiche confermate. Prima è, meglio è.`, why: `Il comandante del Tactical Air Command dell'Aeronautica disse in seguito al presidente: «Possiamo essere sicuri di distruggere circa il 90% dei missili noti. Non possiamo garantirli tutti». Un solo missile sopravvissuto avrebbe potuto comunque essere lanciato contro una città americana.` },
        { f: `Dipartimento di Stato`, t: `L'ambasciatore sovietico Dobrynin non sembra ancora rendersi conto che abbiamo le foto.` }
      ],
      inv: `Hai contattato direttamente il Tactical Air Command dell'Aeronautica. La risposta: «Possiamo distruggere la maggior parte delle basi confermate, ma non possiamo garantirle tutte. Potrebbero esserci anche basi che non abbiamo trovato».`,
      adv: {
        c: `Non sanno ancora che abbiamo le foto. Quel silenzio è un'arma. Prendiamoci qualche giorno per esaminare ogni opzione.`,
        a: `Dobbiamo colpire prima che i missili siano operativi. Lo Stato maggiore congiunto dice di poter distruggere ogni base con certezza.`,
        d: `Nelle crisi internazionali passate, la parte che conquistava presto l'opinione pubblica mondiale tendeva a negoziare con più successo. Raccomando di rendere pubblica la notizia.`
      },
      flawWhy: `Ares ha basato il suo consiglio proprio sul rapporto che prometteva di «distruggere con certezza ogni base». Quel rapporto era fin troppo ottimista.`,
      opt: [
        { l: `Ordina un attacco aereo immediato`, d: `Lancia un attacco a sorpresa sulle basi missilistiche, come pianificato dallo Stato maggiore congiunto.`,
          ok: `L'attacco aereo ha distrutto la maggior parte delle basi. Ma i sovietici hanno lasciato intendere una rappresaglia su Berlino, e il mondo si è trovato sull'orlo di una catena di ritorsioni.`,
          ng: `L'attacco aereo non è riuscito a distruggere tutte le basi. Molti soldati sovietici sono stati uccisi e Mosca ha giurato apertamente vendetta.`,
          tl: `Le forze USA bombardano senza preavviso le basi missilistiche a Cuba. Muoiono soldati sovietici.` },
        { l: `Forma un gruppo di lavoro segreto`, d: `Riunisci una dozzina di consiglieri fidati per studiare le opzioni senza rendere pubblica la notizia né attaccare. Mantieni normale l'agenda del presidente perché nessuno sospetti nulla.`,
          ok: `Il Comitato esecutivo del Consiglio di sicurezza nazionale (ExComm) ha iniziato a riunirsi in segreto. Attacco aereo, blocco, invasione, diplomazia: ora c'era tempo per discutere ogni opzione.`,
          ng: `Il lavoro è andato avanti, ma i giornalisti hanno cominciato a fiutare che stava succedendo qualcosa. Non resta molto tempo.` },
        { l: `Rendi tutto pubblico e appellati all'ONU`, d: `Mostra le foto al mondo e smaschera la menzogna sovietica davanti alla comunità internazionale.`,
          ok: `L'opinione pubblica mondiale si è schierata con gli Stati Uniti. Ma scoprendo le tue carte hai spinto i sovietici ad accelerare l'installazione dei missili.`,
          ng: `I sovietici hanno liquidato le foto come «falsificate» e hanno accelerato lo schieramento. Le tue opzioni per la prossima mossa si sono ridotte.`,
          tl: `Gli Stati Uniti diffondono subito le foto. I sovietici accelerano lo schieramento.` }
      ],
      hist: `Il 16 ottobre Kennedy convocò in segreto il Comitato esecutivo del Consiglio di sicurezza nazionale (ExComm). All'inizio molti erano favorevoli a un attacco aereo, ma il gruppo passò circa una settimana a valutare le opzioni. Nel frattempo il presidente continuò la campagna elettorale come previsto, perché nessuno sospettasse nulla.`,
      lesson: `Se hai anche solo un po' di tempo, usalo per ampliare le opzioni prima di agire. La prima idea sul tavolo non è sempre la migliore.`,
      histTl: `Istituì l'ExComm segreto per valutare le opzioni`
    },
    {
      clock: `20 ottobre, ore 14:30`,
      title: `Attacco aereo o blocco?`,
      sit: `Le opzioni si sono ridotte a due: un attacco aereo sulle basi missilistiche, oppure un blocco che fermi in mare le navi dirette a Cuba. Lo Stato maggiore congiunto ha anche un piano per un'invasione su vasta scala dopo l'attacco aereo. Le nuove foto mostrano che i lavori alle basi missilistiche proseguono giorno e notte.`,
      rep: [
        { f: `Consulente legale del Dipartimento di Stato`, t: `Per il diritto internazionale, un «blocco» è un atto di guerra. Se lo chiamiamo «quarantena» e fermiamo solo la consegna di armi offensive, possiamo mantenere la nostra posizione legale e diplomatica.` },
        { f: `CIA`, t: `Stimiamo circa 10.000 soldati sovietici a Cuba. Non sono state trovate armi nucleari tattiche. Un'invasione potrebbe concludersi rapidamente.`, why: `In realtà a Cuba c'erano circa 40.000 soldati sovietici. Erano state portate anche armi nucleari tattiche a corto raggio, che avrebbero potuto essere usate in caso di sbarco delle forze USA. Questi fatti sono emersi solo dopo la Guerra fredda.` },
        { f: `Segretario della Difesa`, t: `Un blocco non eliminerà i missili già presenti a Cuba. Ma dà all'altra parte il tempo di riflettere.` }
      ],
      inv: `Hai fatto ricontrollare le fonti. La stima delle truppe era una cifra approssimativa ricavata dalle foto di ricognizione, senza conferme sul terreno. Nessuno conosce la reale entità delle armi portate sull'isola.`,
      adv: {
        c: `Una quarantena lascia loro una via per tirarsi indietro. Non metterli all'angolo con la tua prima mossa.`,
        a: `Solo 10.000 soldati e nessuna atomica tattica. È la nostra occasione per invadere e sradicare il problema.`,
        d: `A giudicare dal solo effetto militare, un attacco aereo ha la più alta probabilità di eliminare i missili.`
      },
      flawWhy: `Ares ha preso la stima della CIA per un fatto. In realtà lo aspettavano quattro volte più soldati sovietici e armi nucleari tattiche.`,
      opt: [
        { l: `Dichiara la «quarantena» e tieni pronte le forze armate`, d: `Ferma solo le navi che trasportano armi offensive. Continua a preparare attacco aereo e invasione, e guadagna tempo per negoziare.`,
          ok: `Il 22 ottobre hai annunciato la quarantena in un discorso televisivo. L'Organizzazione degli Stati americani l'ha appoggiata all'unanimità, e il mondo ha trattenuto il fiato in attesa degli sviluppi.`,
          ng: `Hai annunciato la quarantena, ma in patria i falchi sono insorti, definendola una mossa «debole».` },
        { l: `Bombarda le basi missilistiche`, d: `Elimina i missili con un attacco limitato agli obiettivi militari.`,
          ok: `L'attacco aereo ha distrutto la maggior parte delle basi. I sovietici lasciano intendere una rappresaglia contro le basi USA in Turchia.`,
          ng: `Alcune rampe di lancio sono sopravvissute all'attacco aereo. I sovietici hanno annunciato una rappresaglia e le forze armate USA hanno alzato il livello di allerta.`,
          tl: `Le forze USA bombardano Cuba. I sovietici minacciano una rappresaglia in Turchia.` },
        { l: `Fai seguire all'attacco un'invasione completa`, d: `Elimina insieme i missili e il governo di Castro.`,
          ok: `Lo sbarco è andato avanti, ma ad attendere c'erano quattro volte più soldati sovietici del previsto. Le perdite continuano a crescere.`,
          ng: `Armi nucleari tattiche che non avrebbero dovuto esistere sono state usate contro la forza di sbarco. Il mondo si è trovato sulla soglia della guerra nucleare.`,
          tl: `Le forze USA sbarcano a Cuba. Potrebbero essere usate armi nucleari tattiche sovietiche.` }
      ],
      hist: `Kennedy scelse la parola «quarantena» invece di «blocco» e la annunciò in un discorso televisivo il 22 ottobre. Tenne le forze armate pronte ad attaccare e invadere in qualsiasi momento, lasciando però all'altra parte il tempo di riflettere.`,
      lesson: `Prima di una mossa di forza, metti in dubbio le tue stesse ipotesi. Confronta il piano migliore se le tue informazioni sono giuste con i danni se sono sbagliate.`,
      histTl: `Annunciò una «quarantena» navale in un discorso televisivo`
    },
    {
      clock: `25 ottobre, ore 7:00`,
      title: `La linea di quarantena`,
      sit: `La quarantena è entrata in vigore il 24. La maggior parte dei mercantili sovietici si è fermata prima della linea o ha invertito la rotta. Ma la petroliera Bucharest si sta avvicinando alla linea di quarantena. La Marina chiede l'autorizzazione ad abbordarla e perquisirla.`,
      rep: [
        { f: `Ufficio operazioni navali`, t: `La Bucharest sembra una petroliera che trasporta greggio. Non ha una stiva abbastanza grande per dei missili.` },
        { f: `Aereo di pattuglia`, t: `Sul ponte della Bucharest è visibile un grosso carico. Potrebbe nascondere dei missili.`, why: `Un secondo controllo ha accertato che il carico sul ponte era merce ordinaria. Le segnalazioni visive da lontano sono spesso sbagliate.` },
        { f: `Segretario generale dell'ONU U Thant`, t: `Esorta Stati Uniti e Unione Sovietica a trattenersi per un po' e a negoziare.` }
      ],
      inv: `Hai mandato un altro aereo di pattuglia a dare una seconda occhiata. Il carico sul ponte è merce ordinaria e non si vede nulla che somigli a un missile.`,
      adv: {
        c: `Non c'è nulla da guadagnare fermando una nave senza armi. Ma ci serve comunque un'altra mossa per dimostrare che la quarantena è seria.`,
        a: `C'è un carico sospetto su quel ponte. Se ci tiriamo indietro adesso, la quarantena è una tigre di carta.`,
        d: `Applicare le regole in modo coerente massimizza la credibilità della quarantena. Raccomando l'abbordaggio.`
      },
      flawWhy: `Laplace ha ottimizzato solo la «coerenza delle regole». Ha trascurato la variabile più importante di qualsiasi negoziato: lasciare all'altro leader lo spazio per tirarsi indietro.`,
      opt: [
        { l: `Abborda e perquisisci la Bucharest`, d: `Ferma la nave secondo le regole, abbordala e ispeziona il carico.`,
          ok: `Il carico era soltanto petrolio. I sovietici l'hanno denunciato come «pirateria», ma non c'è stato alcuno scontro.`,
          ng: `Durante l'abbordaggio è scoppiata una colluttazione con l'equipaggio. I sovietici hanno annunciato che d'ora in poi navi da guerra scorteranno le loro navi.`,
          tl: `La Marina USA abborda una petroliera sovietica. I sovietici denunciano un atto di «pirateria».` },
        { l: `Lasciala passare e abborda in modo plateale un'altra nave`, d: `Identifica la petroliera disarmata e lasciala passare. Il giorno dopo scegli un mercantile non battente bandiera sovietica e abbordalo pacificamente per dimostrare che la quarantena è reale.`,
          ok: `Il 26 la Marucla, battente bandiera libanese, è stata abbordata pacificamente. Hai dimostrato che la quarantena era seria senza far perdere la faccia ai sovietici.`,
          ng: `Il Congresso ha attaccato la risposta come «troppo morbida». Ma almeno uno scontro è stato evitato.` },
        { l: `Spara colpi di avvertimento se non si ferma`, d: `Dimostra che nessuna nave che attraversi la linea di quarantena avrà clemenza.`,
          ok: `La petroliera si è fermata. Ma in Unione Sovietica cresce la rabbia per la «provocazione americana».`,
          ng: `Un colpo di avvertimento è caduto vicino alla nave e alcuni membri dell'equipaggio sono rimasti feriti. La flotta sovietica ha cominciato a muoversi.`,
          tl: `Una nave da guerra USA spara colpi di avvertimento contro una petroliera sovietica. Ci sono feriti tra l'equipaggio.` }
      ],
      hist: `Kennedy lasciò passare la Bucharest dopo averla identificata. Il giorno seguente, il 26, scelse la Marucla, un mercantile battente bandiera libanese noleggiato dai sovietici, la fece abbordare, verificò che non c'erano armi e la lasciò andare. Dimostrò così che la quarantena era seria senza umiliare l'altra parte.`,
      lesson: `Regole coerenti e una via d'uscita per l'altra parte possono andare insieme. C'è più di un modo per mandare un messaggio.`,
      histTl: `Fece abbordare pacificamente la Marucla, battente bandiera libanese`
    },
    {
      clock: `27 ottobre, ore 16:00`,
      title: `Il sabato nero`,
      sit: `È diventato il giorno peggiore finora. Ieri sera la lettera privata di Chruščëv diceva: «Se gli Stati Uniti promettono di non invadere Cuba, ritireremo i missili». Ma stamattina Radio Mosca ha cambiato le condizioni, chiedendo anche il ritiro dei missili americani Jupiter in Turchia. Poi, poco fa, un aereo spia U-2 è stato abbattuto sopra Cuba. Il pilota, il maggiore Rudolf Anderson, è morto.`,
      rep: [
        { f: `Dipartimento della Difesa`, t: `L'abbattimento dell'U-2 è un'escalation deliberata ordinata da Chruščëv in persona.`, why: `L'aereo fu abbattuto per decisione delle forze sovietiche a Cuba, senza l'approvazione di Mosca. Lo stesso Chruščëv ne fu scosso.` },
        { f: `Marina`, t: `Vicino alla linea di quarantena stiamo sganciando bombe di profondità da esercitazione su un sottomarino sovietico per segnalargli di emergere.` },
        { f: `Dipartimento di Stato`, t: `I missili Jupiter sono obsoleti e il loro ritiro era già allo studio. Ma se diventa un accordo pubblico, gli alleati della NATO lo vedranno come «l'America che svende gli alleati per salvare sé stessa».` }
      ],
      inv: `Hai fatto verificare attraverso i canali diplomatici come è stato abbattuto l'aereo. Ci sono segnali di confusione anche da parte sovietica. Molto probabilmente Mosca non l'aveva approvato in anticipo.`,
      adv: {
        c: `In pubblico rispondi solo alla prima offerta, e gestisci la Turchia attraverso un canale che nessuno vede. Entrambe le parti hanno bisogno di poter dire di aver vinto.`,
        a: `L'abbattimento è un messaggio di Chruščëv. Dobbiamo colpire le basi di missili terra-aria, come deciso in anticipo.`,
        d: `I missili in Turchia sono obsoleti e non hanno quasi alcun valore strategico. Per ridurre al minimo le perdite attese, la scelta razionale è accettare ufficialmente lo scambio.`
      },
      flawWhy: `Laplace ha considerato solo il valore militare delle armi. Ha trascurato quanto un accordo pubblico sarebbe costato in termini di unità della NATO e di politica interna.`,
      opt: [
        { l: `Colpisci le basi di missili terra-aria`, d: `Avevi deciso in anticipo di reagire se un U-2 fosse stato abbattuto. Esegui.`,
          ok: `Le basi di missili terra-aria sono state distrutte. I sovietici non hanno ancora risposto, ma la porta dei negoziati si sta chiudendo.`,
          ng: `Le forze sovietiche hanno risposto al fuoco dell'attacco di rappresaglia. È giunta notizia che i comandanti locali sono in grado di usare armi nucleari tattiche.`,
          tl: `Le forze USA bombardano le basi di missili terra-aria a Cuba. Le forze sovietiche rispondono al fuoco.` },
        { l: `Rispondi ufficialmente solo alla prima lettera e prometti la Turchia in privato`, d: `Accetta ufficialmente il «ritiro in cambio della promessa di non invadere». Fai dire di persona da tuo fratello Robert all'ambasciatore Dobrynin che i missili in Turchia saranno ritirati, a condizione che la cosa non sia mai resa pubblica.`,
          ok: `Quella notte Robert Kennedy ha incontrato l'ambasciatore Dobrynin. Ora non puoi che attendere la risposta di Mosca.`,
          ng: `L'offerta è stata consegnata, ma da Mosca non arriva risposta. Le forze armate vanno avanti con i preparativi per un attacco aereo.` },
        { l: `Accetta ufficialmente il ritiro dalla Turchia`, d: `Metti sulla bilancia qualche missile obsoleto e la possibilità di evitare la guerra nucleare: la risposta è ovvia.`,
          ok: `La crisi si è allentata. Ma la Turchia e gli alleati della NATO hanno protestato duramente: «L'America ha usato i suoi alleati come merce di scambio».`,
          ng: `In patria l'accordo pubblico è stato attaccato come una «resa». I falchi del Congresso chiedono un attacco aereo.`,
          tl: `Gli Stati Uniti annunciano ufficialmente il ritiro dei missili dalla Turchia. La NATO è divisa.` }
      ],
      hist: `Kennedy di fatto ignorò il secondo messaggio e rispose al primo. Quella stessa notte, suo fratello Robert disse in privato all'ambasciatore Dobrynin che i missili in Turchia sarebbero stati ritirati entro pochi mesi. Lo stesso giorno, a bordo del sottomarino sovietico B-59, bersagliato dalle bombe di profondità delle navi USA, gli ufficiali discussero l'uso di un siluro nucleare. Vasilij Archipov, alto ufficiale a bordo, si oppose, e il siluro non fu lanciato.`,
      lesson: `Quando le informazioni sono più confuse, non dare per scontato che tutto ciò che fa l'altra parte sia intenzionale. Considera che chi è sul campo nella loro organizzazione possa agire di propria iniziativa.`,
      histTl: `Rispose alla prima lettera. Promise in privato il ritiro dei missili dalla Turchia.`
    },
    {
      clock: `28 ottobre, ore 9:00`,
      title: `L'annuncio del ritiro`,
      sit: `Radio Mosca ha letto una dichiarazione di Chruščëv. I missili a Cuba saranno smantellati e rispediti in Unione Sovietica. Nell'ExComm si diffonde il sollievo. Ma il capo di stato maggiore dell'Aeronautica Curtis LeMay insiste: «È la più grande sconfitta della nostra storia. Dovremmo attaccare oggi stesso».`,
      rep: [
        { f: `Capo di stato maggiore dell'Aeronautica`, t: `I sovietici stanno solo prendendo tempo. Il ritiro è una menzogna e i missili sono ancora pronti al lancio.`, why: `Le ricognizioni successive confermarono che i sovietici stavano davvero smantellando le basi. A novembre furono fotografati anche i missili mentre venivano imbarcati.` },
        { f: `Dipartimento di Stato`, t: `Chruščëv potrebbe subire dure critiche dai falchi in patria.` },
        { f: `Nazioni Unite`, t: `Il primo ministro cubano Castro rifiuta le ispezioni sul posto per verificare il ritiro.` }
      ],
      inv: `Hai controllato le ultime foto degli aerei da ricognizione. In diverse basi lo smantellamento è già iniziato.`,
      adv: {
        c: `Se ci vantiamo, Chruščëv sarà messo all'angolo in patria. Proteggere la sua dignità è il modo migliore per assicurarci che rispetti l'accordo.`,
        a: `In questo momento il nostro vantaggio è schiacciante. Approfittiamone per risolvere una volta per tutte il problema di Cuba.`,
        d: `Per massimizzare il gradimento, è il momento di rivendicare chiaramente la vittoria. Le elezioni di metà mandato sono tra nove giorni.`
      },
      flawWhy: `Laplace ha ottimizzato il gradimento a breve termine. Gli è sfuggita la variabile a lungo termine: il motivo dell'altra parte per continuare a rispettare l'accordo.`,
      opt: [
        { l: `Proclama la vittoria con un grande annuncio`, d: `Annuncia alla nazione che la fermezza americana ha costretto i sovietici a fare marcia indietro.`,
          ok: `Il gradimento è salito alle stelle. Ma in una Mosca umiliata lo smantellamento ha cominciato a rallentare.`,
          ng: `La rivendicazione della vittoria ha rafforzato i falchi sovietici. La promessa di ritirare i missili comincia a vacillare.`,
          tl: `Gli Stati Uniti proclamano la «vittoria». I falchi guadagnano terreno in Unione Sovietica.` },
        { l: `Non vantarti e concentrati sulla verifica del ritiro`, d: `Ordina alla tua amministrazione di non parlare di «vittoria» e diffondi una dichiarazione che elogia la decisione di Chruščëv come «da statista».`,
          ok: `I sovietici hanno proseguito con il ritiro dei missili. L'anno seguente è stata istituita una linea diretta tra i leader americano e sovietico ed è stato firmato il Trattato sulla messa al bando parziale degli esperimenti nucleari.`,
          ng: `Il ritiro è andato avanti, ma i falchi hanno continuato a darti del «debole». Tuttavia l'accordo ha retto.` },
        { l: `Mantieni la pressione finché Castro non cade`, d: `Prosegui la quarantena e mantieni pronti i preparativi d'attacco.`,
          ok: `I sovietici hanno continuato a ritirare i missili, ma Cuba ha irrigidito la propria posizione. La tensione nella regione durerà a lungo.`,
          ng: `Messi all'angolo, i sovietici hanno sospeso il ritiro. La crisi è tornata al punto di partenza.`,
          tl: `La quarantena continua. I sovietici sospendono il ritiro e la crisi si riaccende.` }
      ],
      hist: `Kennedy disse alla sua amministrazione di non parlare di «vittoria» e diffuse una dichiarazione che elogiava la decisione di Chruščëv. A novembre le due parti concordarono anche il ritiro dei bombardieri sovietici IL-28, e la quarantena fu revocata il 20 novembre.`,
      lesson: `Quando vinci un negoziato, fai particolare attenzione che l'altra parte non perda troppo in casa propria. Anche lei ha bisogno di un motivo per rispettare l'accordo.`,
      histTl: `Chruščëv annunciò il ritiro. Gli Stati Uniti non si vantarono.`
    }
  ]
};

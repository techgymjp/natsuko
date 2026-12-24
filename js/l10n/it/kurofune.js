window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Le navi nere`,
  sub: `Le navi che svegliarono un regno addormentato`,
  year: `Dal 1853 al 1854`,
  place: `Castello di Edo, Uraga e Yokohama`,
  role: `Consigliere anziano dello shogunato Tokugawa`,
  roleNote: `Al posto di Abe Masahiro`,
  meters: [`Margine per evitare la guerra`, `Autorità dello shogunato`, `Difesa costiera`],
  intro: [
    `1853. Da più di 200 anni il Giappone mantiene contatti solo con pochi paesi stranieri.`,
    `Lo shogunato sa che la Cina dei Qing ha perso la guerra dell'oppio contro la Gran Bretagna.`,
    `L'anno scorso la stazione commerciale olandese di Nagasaki ha fatto sapere che una flotta americana era diretta in Giappone.`,
    `Sei Abe Masahiro, il membro più autorevole del consiglio dello shogun. L'8 luglio 1853 arriva un dispaccio urgente: al largo di Uraga sono comparse strane navi nere.`
  ],
  endings: [
    { title: `Protetti senza sparare un colpo`, text: `Senza che sia stato sparato un solo colpo, il paese si è affacciato sulla soglia di una nuova era. Hai guadagnato tempo e lo hai usato per prepararti.` },
    { title: `Un'autorità scossa`, text: `La guerra è stata evitata. Ma molti hanno cominciato a dubitare del modo in cui lo shogunato prende le decisioni.` },
    { title: `Una baia in fiamme`, text: `Il fragore dei cannoni è riecheggiato nella baia di Edo. Un conflitto iniziato senza alcuna preparazione ha lasciato profonde ferite nel paese.` }
  ],
  epilogue: `Nella storia, dopo il Trattato di Kanagawa il Giappone concluse accordi simili con la Gran Bretagna, la Russia e i Paesi Bassi. Abe Masahiro portò avanti le batterie costiere di Shinagawa, la promozione di funzionari capaci e la fondazione del Centro di addestramento navale di Nagasaki. Morì nel 1857, non ancora quarantenne. L'anno seguente, sotto il capo del governo Ii Naosuke, lo shogunato firmò con gli Stati Uniti il Trattato di amicizia e commercio, che autorizzava gli scambi commerciali.`,
  turns: [
    {
      clock: `8 luglio 1853, notte`,
      title: `Navi nere al largo di Uraga`,
      sit: `Quattro navi da guerra americane hanno gettato l'ancora al largo di Uraga. Due sono navi a vapore, che si muovono sbuffando fumo. La squadra è guidata dal commodoro Perry, comandante della squadra delle Indie Orientali. Dice di portare una lettera del presidente e rifiuta la richiesta di andare a Nagasaki. L'ufficio del magistrato di Uraga chiede istruzioni. Undici anni fa lo shogunato ha revocato l'ordine di scacciare le navi straniere. La politica attuale è rifornirle di legna e acqua e farle ripartire pacificamente.`,
      rep: [
        { f: `Ufficio del magistrato di Uraga`, t: `Un nostro funzionario si è avvicinato all'ammiraglia, ma Perry dice che incontrerà solo un alto dignitario.` },
        { f: `Feudo a guardia della baia`, t: `Abbiamo inviato truppe a sorvegliare la costa, ma non abbiamo abbastanza cannoni, e quelli che abbiamo sono scadenti.` },
        { f: `Funzionario della difesa costiera`, t: `I cannoni delle nostre batterie nella baia di Edo possono scacciarli facilmente. Dalle navi straniere non c'è nulla da temere.`, why: `Le batterie della baia di Edo di allora erano molto più deboli dei cannoni delle navi americane, sia per gittata sia per potenza. In uno scontro a fuoco, probabilmente le batterie e i paesi costieri avrebbero subito danni senza poterne infliggere.` }
      ],
      inv: `Hai fatto confrontare i cannoni delle batterie di Uraga con quelli delle navi nere. I cannoni delle navi hanno una gittata maggiore e sono molto più numerosi. La risposta: in uno scontro a fuoco non c'è alcuna possibilità di vincere.`,
      adv: {
        c: `Se si arriva alla guerra, i primi a bruciare saranno i paesi sulla baia di Edo. Dobbiamo gestire la cosa con calma e guadagnare tempo.`,
        a: `Mi dicono che le nostre batterie possono scacciarli facilmente. Se ora mostriamo debolezza, ne approfitteranno.`,
        d: `Secondo i precedenti, le navi straniere hanno obbedito quando è stato detto loro di andare a Nagasaki. Seguire le regole è la via più sicura.`
      },
      flawWhy: `Ares si è fidato dell'affermazione che le batterie potessero «scacciarli facilmente». Nessuno aveva davvero confrontato le batterie con i cannoni delle navi nere.`,
      opt: [
        { l: `Ordina di scacciare le navi`, d: `Ordina alle batterie di aprire il fuoco sulle navi nere e costringile ad andarsene.`,
          ok: `Sorpresa dal fuoco, la squadra si è ritirata per un po' al largo. Ma Perry ha annunciato che risponderà e ha spinto le navi più a fondo nella baia di Edo.`,
          ng: `Il fuoco di risposta delle navi nere ha ridotto al silenzio le batterie e nei villaggi costieri sono scoppiati incendi.`,
          tl: `Lo shogunato apre il fuoco sulle navi nere. La risposta americana danneggia la costa.` },
        { l: `Agisci con calma e rafforza la guardia`, d: `Ordina all'ufficio del magistrato di evitare scontri e guadagna tempo per decidere cosa fare della lettera. Fai rafforzare dai feudi la guardia lungo la baia di Edo.`,
          ok: `L'ufficio del magistrato ha trattato con gli americani con calma e ha guadagnato tempo. Le guardie si sono schierate lungo le rive della baia di Edo.`,
          ng: `I colloqui sono andati avanti con calma, ma a Edo si è diffusa la voce che «le navi straniere stanno per attaccare», e la città è in subbuglio.` },
        { l: `Insisti che vadano a Nagasaki`, d: `Spiega che Nagasaki è l'unico porto per trattare con i paesi stranieri ed esigi, secondo le regole, che vadano lì.`,
          ok: `L'ufficio del magistrato ha ripetuto la richiesta di andare a Nagasaki. Perry ha rifiutato e ha mandato lance a rilevare i fondali più all'interno della baia di Edo.`,
          ng: `Perry ha irrigidito la sua posizione, lasciando intendere che, se la lettera non sarà accettata, la porterà lui stesso a Edo.`,
          tl: `Lo shogunato continua a insistere su Nagasaki. La squadra americana si spinge più a fondo nella baia di Edo.` }
      ],
      hist: `Un funzionario dell'ufficio del magistrato di Uraga si avvicinò all'ammiraglia Susquehanna, ma Perry era disposto a incontrare solo un alto dignitario e rifiutò di andare a Nagasaki. Lo shogunato scelse di evitare lo scontro e ordinò ai feudi di sorvegliare la costa.`,
      lesson: `Se adotti la linea dura senza verificare la forza dell'altra parte, puoi ritrovarti dove non si torna più indietro. Prima misura il divario tra la loro potenza e la tua.`,
      histTl: `Evitò lo scontro e rafforzò la guardia sulla baia di Edo`
    },
    {
      clock: `Intorno all'11 luglio 1853`,
      title: `Accettare la lettera?`,
      sit: `Perry lascia intendere che, se la lettera non sarà accettata, farà rotta verso Edo e la consegnerà di persona. Le sue navi sono entrate in profondità nella baia di Edo e hanno iniziato a rilevarne i fondali. Lo shogun Tokugawa Ieyoshi è a letto malato. Alcuni nello shogunato dicono che il solo accettare la lettera significherebbe acconsentire ad aprire il paese.`,
      rep: [
        { f: `Ufficio del magistrato di Uraga`, t: `Perry dice che la risposta non deve arrivare subito. Prima di tutto vuole che accettiamo la lettera.` },
        { f: `Ufficio del magistrato di Edo`, t: `Edo è in subbuglio. Alcuni escono a vedere le navi nere, altri fuggono dalla città.` },
        { f: `Funzionario esperto di precedenti`, t: `Sette anni fa le navi di Biddle se ne andarono e basta quando rifiutammo di accettare qualsiasi cosa. Se rifiutiamo con fermezza, anche questo se ne andrà.`, why: `A differenza di Biddle, Perry era pronto a restare anche di fronte a un rifiuto. Era arrivato con navi a vapore e aveva rilevato i fondali in profondità nella baia di Edo. Se lo shogunato avesse continuato a rifiutare, poteva scoppiare uno scontro proprio davanti a Edo.` }
      ],
      inv: `Hai chiesto all'ufficio del magistrato di Uraga notizie precise su Perry. A differenza di Biddle, non mostra alcun segno di voler cedere di fronte a un rifiuto. Le sue lance continuano ad addentrarsi nella baia di Edo.`,
      adv: {
        c: `Accettiamo la lettera e diciamo che ci prenderemo il tempo necessario per rispondere. Ora la priorità è evitare uno scontro.`,
        a: `Se l'accettiamo, rigettiamo le loro richieste seduta stante. Dobbiamo dire chiaramente che non concederemo né commercio né porti.`,
        d: `Secondo i precedenti, le navi di Biddle se ne andarono dopo il rifiuto. Se rispondiamo allo stesso modo, ritengo che sia massima la probabilità che se ne vadano.`
      },
      flawWhy: `Laplace ha applicato l'ultimo caso tale e quale. Questa volta erano diverse sia la natura della squadra sia la determinazione del suo comandante.`,
      opt: [
        { l: `Ricevi la lettera a Kurihama e rimanda`, d: `Allestisci un luogo d'incontro a Kurihama, vicino a Uraga, e accetta la lettera. Di' che la risposta arriverà più avanti, l'anno prossimo, e non promettere nulla sul momento.`,
          ok: `Il 14 luglio il magistrato di Uraga ha ricevuto la lettera a Kurihama. Perry ha detto che tornerà l'anno prossimo per la risposta, e la squadra è salpata.`,
          ng: `La lettera è stata accettata, ma a Edo si levano voci che gridano: «Lo shogunato si è inchinato agli stranieri».` },
        { l: `Rifiuta la lettera e mandali a Nagasaki`, d: `Attieniti alle regole del paese e rifiuta di accettarla qui.`,
          ok: `Perry ha mostrato il suo disappunto, ma per ora si è ritirato al largo. Non ha rinunciato al piano di addentrarsi nella baia di Edo.`,
          ng: `La squadra si è addentrata nella baia fino a essere visibile da Edo. La città è piombata nel caos.`,
          tl: `Lo shogunato rifiuta la lettera. La squadra americana si avvicina a Edo.` },
        { l: `Accettala e respingi subito le richieste`, d: `Accetta la lettera, ma di' loro seduta stante che non concederai né commercio né porti aperti.`,
          ok: `La posizione dello shogunato è chiara. Ma Perry è ripartito dicendo: «La prossima volta verrò con una flotta più grande».`,
          ng: `Dopo il rifiuto Perry ha indurito il suo atteggiamento e ha esteso i rilievi nella baia di Edo.`,
          tl: `Lo shogunato respinge le richieste mentre accetta la lettera. Gli americani irrigidiscono la loro posizione.` }
      ],
      hist: `Lo shogunato decise di accettare la lettera. Il 14 luglio i magistrati di Uraga ricevettero a Kurihama la lettera del presidente Fillmore. La risposta fu rimandata all'anno seguente e Perry lasciò la baia di Edo il 17 luglio. Poco dopo, il 27 luglio, lo shogun Ieyoshi morì.`,
      lesson: `Ciò che ha funzionato una volta non funziona sempre. Prima di affidarti a un precedente, verifica che l'altra parte e la situazione siano le stesse di allora.`,
      histTl: `Accettò la lettera a Kurihama e rimandò la risposta all'anno seguente`
    },
    {
      clock: `Agosto 1853`,
      title: `Chiedere pareri?`,
      sit: `Lo shogun Ieyoshi è morto e il suo successore Iesada è di salute cagionevole. Perry tornerà l'anno prossimo per avere una risposta. Lo shogunato deve decidere da solo, o chiedere il parere dei daimyō e dei propri funzionari? Finora gli affari esteri li ha gestiti il consiglio dello shogun. Consultare perfino i daimyō tozama, i signori esterni alla cerchia dei Tokugawa, sarebbe una cosa inaudita.`,
      rep: [
        { f: `Inviato del feudo di Mito`, t: `Tokugawa Nariaki, l'ex signore di Mito, sollecita una linea ferma contro gli stranieri.` },
        { f: `Ufficio delle finanze`, t: `Costruire batterie costiere e grandi navi costerà una somma enorme. Non si può fare senza l'aiuto dei feudi.` },
        { f: `Uno dei tuoi assistenti`, t: `La grande maggioranza dei daimyō vuole che le navi siano scacciate l'anno prossimo. È la volontà della nazione.`, why: `I pareri effettivamente ricevuti furono vari. Molti dicevano che il Giappone doveva evitare la guerra rinviando la risposta, e solo alcuni chiedevano di scacciare subito le navi. Parlare di «volontà della nazione» prima ancora di aver raccolto i pareri era prematuro.` }
      ],
      inv: `Hai letto e confrontato le lettere già arrivate dai daimyō. Le opinioni sono disparate e non sono molti quelli che chiedono chiaramente di scacciare le navi.`,
      adv: {
        c: `È una questione di importanza nazionale. Dobbiamo chiedere il parere dei daimyō e dei nostri funzionari. Se tutti contribuiscono a decidere, tutti seguiranno.`,
        a: `La grande maggioranza dei daimyō vuole che le navi siano scacciate. Seguiamo la volontà della nazione e decidiamo di scacciarle l'anno prossimo.`,
        d: `Se la domanda è vaga, anche le risposte tendono a esserlo. È più efficiente presentare una bozza di linea politica, chiedere pareri su di essa e intanto preparare le difese.`
      },
      flawWhy: `Ares era certo che pareri non ancora raccolti fossero «la volontà della nazione». Una politica costruita su questo presupposto porta dritta a uno scontro l'anno prossimo.`,
      opt: [
        { l: `Chiedi il parere di daimyō e funzionari`, d: `Mostra loro una traduzione della lettera e accetta pareri scritti anche dai daimyō tozama e dai funzionari dello shogunato.`,
          ok: `Sono arrivate diverse centinaia di pareri scritti. Aver voce in capitolo su una questione nazionale ha spinto molti a voler aiutare lo shogunato.`,
          ng: `Le opinioni sono divise e non è emerso un piano risolutivo. Si è anche aperta la strada perché i daimyō tozama abbiano voce nella politica dello shogunato.` },
        { l: `Presenta una bozza, poi chiedi pareri`, d: `Presenta prima il piano dello shogunato: «evitare la guerra e rinviare la risposta». Chiedi pareri su di esso. Intanto avvia la costruzione di batterie costiere e grandi navi.`,
          ok: `I daimyō hanno formulato i loro pareri a partire dal piano dello shogunato, e il dibattito si è composto più facilmente. I lavori alle batterie costiere sono iniziati.`,
          ng: `Alcuni daimyō hanno brontolato che «la conclusione era già decisa». Ciò nonostante, le difese sono andate avanti.`,
          tl: `Lo shogunato presenta una bozza prima di chiedere pareri. Il dibattito si compone e la difesa costiera avanza.` },
        { l: `Annuncia che le navi saranno scacciate`, d: `Segui la volontà della nazione e decidi di scacciare Perry quando tornerà l'anno prossimo.`,
          ok: `Chi voleva scacciare gli stranieri ha accolto con favore la linea dura. Ma i funzionari della difesa costiera sapevano meglio di tutti che mancava la forza per attuarla.`,
          ng: `La notizia della decisione è giunta agli americani, e alla prossima visita ci si attende una flotta più grande.`,
          tl: `Lo shogunato dichiara che scaccerà le navi l'anno prossimo. Il pericolo di guerra aumenta.` }
      ],
      hist: `Abe Masahiro mostrò una traduzione della lettera ai daimyō e chiese pareri ad ampio raggio, anche ai daimyō tozama e ai funzionari dello shogunato. Si dice che siano arrivati pareri anche da cittadini comuni. La maggior parte sosteneva che il Giappone dovesse evitare la guerra rinviando la risposta. Quello stesso anno Abe iniziò a costruire le batterie costiere di Shinagawa e revocò il divieto di costruire grandi navi. Chiedere pareri in modo così ampio fece apparire la risposta come uno sforzo nazionale. Alcuni storici lo considerano anche una svolta che indebolì il sistema in cui lo shogunato decideva da solo gli affari della nazione.`,
      lesson: `Raccogliere molti pareri è importante. Ma una domanda senza una bozza su cui reagire può semplicemente disperdere le risposte.`,
      histTl: `Chiese ampiamente il parere dei daimyō e dei funzionari`
    },
    {
      clock: `Febbraio 1854`,
      title: `Perry ritorna`,
      sit: `Perry è tornato prima di quanto aveva detto. La sua squadra è salita a sette navi, e poi a nove. Questa volta ha gettato l'ancora al largo di Koshiba, più vicino a Edo di prima. Lo shogunato gli ha fatto sapere che vuole incontrarlo a Uraga, ma Perry insiste per un luogo più vicino a Edo.`,
      rep: [
        { f: `Commissari per l'accoglienza`, t: `Perry respinge Uraga e vuole negoziare in un luogo più vicino a Edo.` },
        { f: `Cantiere delle batterie di Shinagawa`, t: `I lavori alle batterie costiere procedono, ma non sono ancora finite.` },
        { f: `Funzionario del magistrato di Uraga`, t: `Se diciamo con fermezza a Perry di tornare a Uraga, obbedirà. L'ultima volta, alla fine, ha consegnato la lettera a Kurihama, dove abbiamo scelto noi.`, why: `Questa volta Perry rifiutò di negoziare a Uraga e continuò a insistere per un luogo più vicino a Edo. Se lo shogunato si fosse ostinato su Uraga, la squadra avrebbe potuto spingersi fino a Edo.` }
      ],
      inv: `Hai fatto riferire in dettaglio dai commissari sui loro colloqui con Perry. Perry ha detto chiaramente che non ha alcuna intenzione di tornare a Uraga.`,
      adv: {
        c: `L'ultima volta la consegna è avvenuta vicino a Uraga. Dobbiamo seguire la procedura e continuare a insistere su Uraga.`,
        a: `Non c'è bisogno di concedere loro nemmeno un luogo per negoziare. Diciamo che la risposta è «no» e rimandiamoli subito a casa.`,
        d: `Yokohama, un villaggio tra Uraga ed Edo, soddisfa le condizioni di entrambe le parti. È il compromesso ottimale.`
      },
      flawWhy: `Minerva si è aggrappata alla procedura dell'ultima volta. Non ha mai verificato se l'altra parte avrebbe accettato di nuovo la stessa procedura.`,
      opt: [
        { l: `Costruisci una sala a Yokohama e negozia`, d: `Fai costruire una sala di ricevimento nel villaggio di Yokohama, tra Uraga ed Edo. Affida i colloqui a Hayashi Fukusai, capo dell'accademia confuciana dello shogunato.`,
          ok: `A Yokohama è stata costruita una sala di ricevimento e a marzo sono iniziati i colloqui. Hayashi ha affrontato Perry con calma.`,
          ng: `A Yokohama i colloqui sono iniziati, ma sono piovute dure critiche per aver lasciato avvicinare tanto gli stranieri a Edo.` },
        { l: `Insisti per incontrarvi a Uraga`, d: `Segui la stessa procedura dell'ultima volta e di' che vi incontrerete solo a Uraga.`,
          ok: `Mentre i messaggi andavano avanti e indietro, la squadra è rimasta all'ancora. I colloqui non sono iniziati e il tempo è semplicemente passato.`,
          ng: `Perry ha perso la pazienza e ha portato la squadra fin sotto Edo. La città è sprofondata nello scompiglio.`,
          tl: `Lo shogunato insiste su Uraga. La squadra americana si avvicina a Edo.` },
        { l: `Non negoziare: consegna solo un rifiuto`, d: `Consegna una risposta scritta in cui dichiari che non concederai né commercio né porti aperti, ed esigi che se ne vadano.`,
          ok: `Hai consegnato la risposta, ma Perry ha rifiutato di accettarla e ha spinto la squadra più a fondo nella baia di Edo.`,
          ng: `Perry ha lasciato intendere che potrebbe chiudere la baia di Edo. Se le rotte venissero tagliate, riso e merci smetterebbero di arrivare in città.`,
          tl: `Lo shogunato rifiuta di negoziare. La squadra americana aumenta la pressione sulla baia di Edo.` }
      ],
      hist: `Per i colloqui fu scelto il villaggio di Yokohama, tra Uraga ed Edo. Lo shogunato nominò una delegazione di commissari per l'accoglienza guidata da Hayashi Fukusai, e le trattative iniziarono a marzo.`,
      lesson: `Distingui i limiti che non puoi superare dai punti su cui puoi cedere. Non mettere a rischio ciò che vuoi davvero proteggere solo per salvare la faccia su luoghi e procedure.`,
      histTl: `Costruì una sala di ricevimento a Yokohama e accettò di negoziare`
    },
    {
      clock: `Marzo 1854`,
      title: `Cosa dirà il trattato`,
      sit: `I colloqui di Yokohama continuano. Perry chiede tre cose: protezione per i marinai americani naufraghi, rifornimenti di legna, acqua, viveri e carbone per le sue navi, e libertà di commercio. Hayashi, il capo negoziatore, vuole tenere duro sul commercio. Devi decidere quanto concedere.`,
      rep: [
        { f: `Commissari per l'accoglienza`, t: `Perry è molto fermo sulla protezione dei naufraghi e sui rifornimenti. Sul commercio, sta ascoltando le nostre spiegazioni.` },
        { f: `Magistrato di Nagasaki`, t: `La Cina dei Qing ha perso la guerra con la Gran Bretagna, ha ceduto Hong Kong ed è stata costretta ad aprire i suoi porti.` },
        { f: `Ufficiale di difesa della baia`, t: `Se non concediamo anche il commercio, Perry intende scatenare subito una guerra.`, why: `Quando Hayashi rifiutò il commercio durante i colloqui, Perry non insistette molto e accettò un trattato senza scambi commerciali. Non c'era bisogno di concedere il commercio tutto in una volta.` }
      ],
      inv: `Hai riletto i verbali dei commissari. Anche dopo il rifiuto sul commercio, Perry non ha abbandonato il tavolo. Sembra che i rifornimenti e la protezione dei naufraghi siano ciò che gli sta più a cuore.`,
      adv: {
        c: `Concediamo protezione ai naufraghi e rifornimenti per semplice umanità, e rifiutiamo il commercio. Su questa linea possiamo proteggere anche il paese.`,
        a: `Non dobbiamo concedere nulla. Se diamo loro una cosa, ne pretenderanno una dopo l'altra.`,
        d: `Nel caso della Cina, il costo del rifiuto a oltranza è stato la guerra e la perdita di territorio. Per azzerare la probabilità di un conflitto, la scelta razionale è concedere anche il commercio.`
      },
      flawWhy: `Laplace ha inserito tale e quale nei suoi calcoli il rapporto secondo cui «rifiutare il commercio significa guerra». Non ha mai cercato di capire a che cosa l'altra parte non potesse davvero rinunciare.`,
      opt: [
        { l: `Apri Shimoda e Hakodate, niente commercio`, d: `Accetta di proteggere i naufraghi e di fornire legna, acqua, viveri e carbone. Apri a tale scopo i porti di Shimoda e Hakodate. Non autorizzare il commercio.`,
          ok: `Il 31 marzo è stato firmato il Trattato di Kanagawa. Shimoda e Hakodate sono stati aperti e il commercio non è incluso.`,
          ng: `Il trattato è stato firmato. Ma chi voleva cacciare gli stranieri ha accusato lo shogunato di aver «aperto il paese».` },
        { l: `Concedi anche il commercio`, d: `Per essere sicuro di evitare la guerra, accetta tutte le richieste, commercio compreso.`,
          ok: `La guerra è stata evitata. Ma il commercio è iniziato senza alcuna preparazione, e prezzi e opinione pubblica interna sono stati gravemente scossi.`,
          ng: `I daimyō hanno protestato contro l'apertura al commercio e alcuni feudi hanno cominciato a ignorare gli ordini dello shogunato.`,
          tl: `Lo shogunato concede anche il commercio. In patria scoppiano forti proteste.` },
        { l: `Respingi ogni richiesta`, d: `Se concedi una cosa, ne chiederanno un'altra. Non concedere nulla.`,
          ok: `Perry ha interrotto i colloqui e ha detto che chiederà istruzioni al suo governo. La prossima volta potrebbe arrivare pronto alla guerra.`,
          ng: `I colloqui sono falliti. La squadra si è addentrata nella baia di Edo e ha puntato i cannoni verso la città.`,
          tl: `Lo shogunato respinge ogni richiesta e i colloqui falliscono.` }
      ],
      hist: `Il 31 marzo 1854 fu firmato a Yokohama il Trattato di Kanagawa, ufficialmente Trattato di pace e amicizia tra il Giappone e gli Stati Uniti. Apriva Shimoda e Hakodate per rifornire le navi di legna, acqua, viveri, carbone e altri beni, e prometteva aiuto ai marinai naufraghi. Il commercio non era incluso. Il trattato consentiva inoltre agli Stati Uniti di stabilire un console a Shimoda, aprendo la strada a un successivo trattato commerciale.`,
      lesson: `Individua ciò che l'altra parte desidera di più e ciò che tu vuoi proteggere di più. Non ridurre tutto alla scelta tra rifiutare tutto e accettare tutto.`,
      histTl: `Firmò il Trattato di Kanagawa senza concedere il commercio`
    }
  ]
};

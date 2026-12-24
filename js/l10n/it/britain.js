window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `Battaglia d'Inghilterra`,
  sub: `Difendi i cieli della Gran Bretagna`,
  year: `Da maggio a settembre 1940`,
  place: `Quartier generale del Fighter Command, Bentley Priory, Inghilterra`,
  role: `Comandante in capo del Fighter Command della RAF`,
  roleNote: `Al posto del maresciallo capo dell'aria Hugh Dowding`,
  meters: [`Caccia e piloti`, `Rete di difesa aerea`, `Fiducia di governo e popolo`],
  intro: [
    `Maggio 1940. Le forze tedesche hanno invaso contemporaneamente Paesi Bassi, Belgio e Francia.`,
    `I cieli britannici sono difesi dal Fighter Command della RAF. Il suo comandante ricopre l'incarico da circa quattro anni e ha costruito un sistema che guida i caccia con radar e telefono.`,
    `Ma i caccia non bastano. I nuovi Spitfire e Hurricane arrivano solo pochi alla volta.`,
    `Sei il comandante in capo del Fighter Command. È appena arrivata la convocazione a una riunione del Gabinetto di guerra.`
  ],
  endings: [
    { title: `I cieli hanno retto`, text: `La Luftwaffe non è riuscita a prendere i cieli della Gran Bretagna. I caccia e i piloti che hai preservato hanno sbarrato la strada all'invasione.` },
    { title: `Una difesa di misura`, text: `I cieli britannici sono stati difesi, per un soffio. Ma il Fighter Command è gravemente ferito e la fiducia del governo è scossa.` },
    { title: `I cieli perduti`, text: `Il Fighter Command ha esaurito le sue forze. I cieli della Gran Bretagna stanno cadendo in mano alla Luftwaffe.` }
  ],
  epilogue: `Nella storia, la Luftwaffe non conquistò mai il controllo dei cieli britannici, e il 17 settembre Hitler rinviò a tempo indeterminato l'invasione della Gran Bretagna. In agosto il primo ministro Churchill aveva elogiato i piloti da caccia: «Mai nel campo dei conflitti umani così tanti dovettero così tanto a così pochi». Dowding lasciò il comando a novembre, ma in seguito fu riconosciuto come l'uomo che vinse la battaglia.`,
  turns: [
    {
      clock: `15 maggio 1940`,
      title: `La Francia chiede di più`,
      sit: `Il 10 maggio le forze tedesche hanno attaccato a ovest. I carri armati tedeschi hanno attraversato la foresta delle Ardenne e sfondato le difese francesi. Il 15 il primo ministro francese Paul Reynaud ha telefonato al primo ministro Churchill e ha detto: «Siamo sconfitti». La Francia chiede alla Gran Bretagna molti altri caccia. Molti Hurricane sono già andati perduti sul continente. Il Gabinetto di guerra è orientato a dire di sì.`,
      rep: [
        { f: `Sezione operativa del Fighter Command`, t: `Si stima che per la difesa del paese servano 52 squadriglie. Ora siamo scesi all'equivalente di 36.` },
        { f: `Ufficiale di collegamento francese`, t: `Con altre 10 squadriglie da caccia possiamo fermare lo sfondamento tedesco.`, why: `I carri tedeschi avevano già sfondato in profondità le linee francesi e puntavano verso la Manica. I caccia non potevano fermare uno sfondamento a terra. La Francia si arrese a giugno. Molti caccia che combatterono sul continente non tornarono più: furono abbattuti o abbandonati nella ritirata.` },
        { f: `Foreign Office`, t: `Se rifiutiamo di aiutare adesso, l'alleanza con la Francia potrebbe non sopravvivere.` }
      ],
      inv: `Hai raccolto i rapporti dal fronte. I carri armati tedeschi hanno già attraversato la Mosa e puntano verso la Manica. Nessun numero di squadriglie da caccia sembra in grado di fermare lo sfondamento a terra.`,
      adv: {
        c: `Se indeboliamo la difesa di casa, il prossimo a cadere è questo paese. Mostra le cifre e ferma l'invio di altre squadriglie.`,
        a: `Se cade la Francia, i prossimi siamo noi. Diamo tutto adesso e fermiamoli sul continente.`,
        d: `Inviare la metà di quanto chiedono contiene le perdite attese sia per l'alleanza sia per la difesa di casa.`
      },
      flawWhy: `Ares si è affidato al rapporto secondo cui l'invio di caccia avrebbe potuto fermare lo sfondamento. La battaglia a terra era ormai quasi decisa.`,
      opt: [
        { l: `Invia le 10 squadriglie chieste dalla Francia`, d: `Non abbandonare un alleato. Impegna tutto sul continente.`,
          ok: `La Francia è grata. Ma le squadriglie sono andate perdute una dopo l'altra sul continente e la difesa di casa si è visibilmente assottigliata.`,
          ng: `Le squadriglie sono andate perdute insieme ai loro aeroporti nel caos della ritirata. Il crollo della Francia non si è fermato.`,
          tl: `La Gran Bretagna invia in Francia altre 10 squadriglie da caccia. La maggior parte va perduta sul continente.` },
        { l: `Metti le cifre per iscritto e ferma gli invii`, d: `Scrivi quante squadriglie servono alla difesa di casa e quante ne restano. Mostra la soglia oltre la quale la difesa cederà. Tieni gli Spitfire fuori dalla Francia.`,
          ok: `Il Gabinetto di guerra ha ridotto gli invii. Molti dei caccia a sostegno della Francia voleranno oltre la Manica da basi in Inghilterra.`,
          ng: `Il flusso è stato ridotto, ma i francesi sono furiosi ed è rimasto qualche attrito con il primo ministro.` },
        { l: `Invia la metà di quanto chiede la Francia`, d: `Salva la faccia con l'alleato mantenendo una parte della difesa in patria.`,
          ok: `La Francia ha accettato a malincuore. Alcune delle squadriglie sono riuscite a tornare in patria durante la ritirata.`,
          ng: `Le squadriglie non sono riuscite a salvare la Francia e molte non sono mai tornate. Anche la difesa di casa si è indebolita.`,
          tl: `La Gran Bretagna invia altre 5 squadriglie da caccia. La Francia non si può salvare e la difesa di casa si indebolisce.` }
      ],
      hist: `Il 15 maggio Dowding partecipò al Gabinetto di guerra e si oppose all'invio di altri caccia. Il giorno seguente, il 16, scrisse al ministero dell'Aeronautica. Ricordò che per la difesa del paese erano state ritenute necessarie 52 squadriglie e che lui era sceso all'equivalente di 36. Se ne fossero state inviate altre, avvertì, la difesa della nazione sarebbe andata perduta. Dopo di allora andarono in Francia meno caccia nuovi, e nessuno Spitfire fu inviato sul continente.`,
      lesson: `Tieni distinto il desiderio di aiutare un alleato dalla linea che devi difendere. Quando mostri con i numeri dove si spezzerà tutto, il dibattito si allontana dalle emozioni.`,
      histTl: `Scrisse al ministero dell'Aeronautica contro l'invio di altri caccia in Francia`
    },
    {
      clock: `Metà luglio 1940`,
      title: `La rete invisibile`,
      sit: `La Francia si è arresa a giugno. A luglio la Luftwaffe ha cominciato ad attaccare i convogli che attraversano la Manica. Le stazioni radar chiamate Chain Home costellano la costa meridionale. Individuano formazioni a oltre 100 km, ma le loro misure di quota e numero sono incerte. I rapporti affluiscono al quartier generale di Bentley Priory, vengono ordinati su una mappa e trasmessi alle sale di controllo di gruppo e di settore. Quando gli aerei nemici superano la costa, il Royal Observer Corps li segue a vista e a orecchio. La Marina vuole caccia sempre sopra i convogli.`,
      rep: [
        { f: `Stazione radar`, t: `Vediamo gli aerei nemici radunarsi sopra la costa francese. Questo ci dà il tempo di far decollare i caccia.` },
        { f: `Marina`, t: `Tenete i caccia sopra i convogli tutto il giorno e il nemico non potrà toccarli. Dovete avere abbastanza carburante e piloti per farlo.`, why: `Il pattugliamento continuo consuma carburante, aerei e soprattutto piloti. Il Fighter Command ne aveva solo un certo numero. Inoltre il nemico poteva aspettare che la pattuglia restasse a corto di carburante e rientrasse.` },
        { f: `Quartier generale dell'11° Group`, t: `Se combattiamo sopra la Manica, i nostri piloti abbattuti finiranno in mare. Il soccorso in mare è ancora carente.` }
      ],
      inv: `Hai controllato i ruoli dei piloti e le ore di volo. Se il pattugliamento continuo prosegue, molte squadriglie saranno sfinite in meno di un mese. I nuovi piloti in arrivo non sono addestrati a fondo.`,
      adv: {
        c: `I giovani piloti persi sopra la Manica non si possono sostituire. Fidati del radar e falli decollare solo quando serve.`,
        a: `Ora che il nemico esce allo scoperto sopra la Manica, è il momento di colpirlo in forze.`,
        d: `Con il pattugliamento continuo, la probabilità di incontrare il nemico sopra il convoglio è quasi del 100%.`
      },
      flawWhy: `Laplace ha massimizzato solo la probabilità di incontrare il nemico. Ha tralasciato carburante, aerei e stanchezza dei piloti, le cose che si consumano un po' di più ogni giorno.`,
      opt: [
        { l: `Mantieni pattuglie fisse sopra i convogli`, d: `Fai volare i caccia a turni perché il cielo sopra i convogli non sia mai vuoto.`,
          ok: `Le perdite dei convogli sono calate e la Marina è soddisfatta. Ma la stanchezza dei piloti si accumula sotto gli occhi di tutti.`,
          ng: `Il nemico ha colpito nei vuoti tra una pattuglia e l'altra. I convogli sono stati centrati e ti sono rimasti piloti esausti.`,
          tl: `Il Fighter Command avvia pattuglie fisse sopra i convogli. I piloti sono presto sfiniti.` },
        { l: `Affidati al radar e decolla solo se serve`, d: `Dai ai convogli solo pochi caccia. Decolla dopo che il radar ha trovato il nemico e risparmia il grosso delle forze.`,
          ok: `Guidati via radio dalle sale di controllo, i caccia sono comparsi più e più volte davanti alle formazioni nemiche. Il grosso delle forze viene risparmiato.`,
          ng: `Alcuni convogli hanno subito gravi perdite e la Marina ha protestato che «la RAF ha abbandonato le navi».` },
        { l: `Affronta il nemico sulla Manica in grandi formazioni`, d: `Quando il nemico esce sopra la Manica, colpiscilo con il grosso delle forze tutto insieme.`,
          ok: `Hai inferto un colpo al nemico sopra la Manica. Ma molti dei tuoi piloti abbattuti non sono mai tornati dal mare.`,
          ng: `I caccia nemici vi aspettavano. Hai perso molti aerei e piloti sopra la Manica.`,
          tl: `Una grande formazione della RAF cerca la battaglia decisiva sopra la Manica. Molti piloti scompaiono in mare.` }
      ],
      hist: `Dowding rifiutò di impegnare il grosso delle sue forze nella protezione dei convogli nella Manica. Radar, Royal Observer Corps, sala operativa del quartier generale e controllori di settore erano tutti collegati per telefono e radio. Questa rete fu poi nota come «sistema Dowding». I caccia decollavano solo quando la posizione del nemico era conosciuta, così che una forza limitata potesse difendere un cielo vasto.`,
      lesson: `Una difesa che incontra sicuramente il nemico ti logora un po' ogni giorno. Se hai modo di trovare il nemico, risparmia le forze per il momento in cui ti servono.`,
      histTl: `Risparmiò il grosso delle forze intercettando con radar e controllo da terra`
    },
    {
      clock: `Metà agosto 1940`,
      title: `La trappola dei numeri`,
      sit: `In agosto la Luftwaffe ha intensificato gli attacchi contro aeroporti e stazioni radar del sud. Ogni sera le squadriglie inviano le loro rivendicazioni. Sommate, dicono che la Luftwaffe dovrebbe avere già subito perdite enormi. L'11° Group, che difende il sud-est, è sfinito. Intanto il 13° Group, che difende il nord dell'Inghilterra e la Scozia, ha avuto giornate abbastanza tranquille.`,
      rep: [
        { f: `Quartier generale dell'11° Group`, t: `I combattimenti sono troppo duri. Vogliamo scambiare le nostre squadriglie stanche con quelle delle zone tranquille.` },
        { f: `Servizio informazioni`, t: `Sommando le rivendicazioni, alla Luftwaffe resta ben poco. Non ha la forza di attaccare il nord. Possiamo mandare a sud tutte le squadriglie settentrionali.`, why: `Nei combattimenti aerei spesso più piloti rivendicano lo stesso aereo nemico. Entrambe le parti contarono abbattimenti molto superiori a quelli reali. Il 15 agosto la Luftwaffe attaccò il nord-est dell'Inghilterra da basi in Norvegia e Danimarca.` },
        { f: `Difesa aerea del nord`, t: `Al di là del Mare del Nord, ci sono reparti della Luftwaffe anche in Norvegia e Danimarca.` }
      ],
      inv: `Hai confrontato le rivendicazioni con il numero di relitti nemici trovati a terra. I relitti sono molti meno degli abbattimenti rivendicati. Con ogni probabilità le cifre sono troppo alte.`,
      adv: {
        c: `I giovani piloti del sud sono allo stremo. Fai scendere le squadriglie dal nord tranquillo e lasciali riposare.`,
        a: `Il nemico è già debole. Facciamo più sortite e chiudiamo la partita in un colpo solo.`,
        d: `Confrontando rivendicazioni e relitti, le cifre potrebbero essere gonfiate di diverse volte. Dobbiamo ridimensionarle.`
      },
      flawWhy: `Minerva teneva tanto ai piloti del sud da prendere per buono il rapporto secondo cui «il nemico non ha la forza di attaccare il nord». Quel rapporto si basava su rivendicazioni gonfiate.`,
      opt: [
        { l: `Manda a sud tutte le squadriglie del nord`, d: `Togli forze dal nord tranquillo e concentrale nell'11° Group.`,
          ok: `Le squadriglie del sud hanno avuto respiro. Ma il cielo del nord è rimasto vuoto, ed è stata solo fortuna che il nemico non sia venuto.`,
          ng: `Il 15 agosto bombardieri dalla Norvegia e dalla Danimarca hanno colpito fabbriche e aeroporti nel nord-est poco difeso.`,
          tl: `Le squadriglie del nord vengono spostate a sud. Il 15 agosto il nord-est poco difeso viene bombardato.` },
        { l: `Difendi il nord e fai ruotare le squadriglie`, d: `Lascia una forza stabile in ogni regione. Manda a nord le squadriglie stanche e porta a sud quelle del nord. Ridimensiona le rivendicazioni.`,
          ok: `Il 15 agosto i bombardieri della Luftwaffe sono arrivati dalla Norvegia e dalla Danimarca sul nord-est. Le squadriglie settentrionali li aspettavano, e il nemico è tornato indietro dopo gravi perdite.`,
          ng: `La difesa del nord ha funzionato, ma l'11° Group a sud si è sfinito ancora di più.` },
        { l: `Credi alle cifre e passa all'offensiva`, d: `Il nemico è già debole. Fai più sortite nel sud e chiudi la partita in un colpo solo.`,
          ok: `Hai fatto più sortite e hai colpito il nemico. Ma il giorno dopo le formazioni nemiche sono tornate numerose come prima.`,
          ng: `La forza del nemico non si era affievolita. I piloti che volavano sortita dopo sortita sono andati perduti uno a uno.`,
          tl: `Fidandosi delle rivendicazioni, la RAF moltiplica le sortite. Il nemico non si logora e diventa una guerra d'attrito.` }
      ],
      hist: `Dowding mantenne una parte delle forze al nord e scambiò le squadriglie stanche con quelle delle zone tranquille. Il 15 agosto la Luftwaffe attaccò il nord-est dell'Inghilterra da basi in Norvegia e Danimarca. Fu intercettata e subì gravi perdite. Per il resto della battaglia la Luftwaffe non compì più grandi incursioni diurne sul nord. Entrambe le parti avevano rivendicato abbattimenti molto superiori a quelli reali.`,
      lesson: `Più un numero ti lusinga, più devi verificarlo con altri numeri. Pianifica come se i rapporti potessero essere più grandi della realtà.`,
      histTl: `Tenne difeso il nord e respinse l'incursione del 15 agosto sul nord-est`
    },
    {
      clock: `Inizio settembre 1940`,
      title: `Gli aeroporti in fiamme`,
      sit: `Dalla fine di agosto la Luftwaffe martella gli aeroporti di settore dell'11° Group. Biggin Hill, Kenley, Hornchurch e altri sono stati bombardati ripetutamente, e sale operative e linee telefoniche hanno subito danni. Dalle fabbriche arrivano nuovi aerei, ma non ci sono abbastanza piloti esperti. Molti dei nuovi piloti sono arrivati al fronte dopo un addestramento breve.`,
      rep: [
        { f: `Quartier generale dell'11° Group`, t: `Gli aeroporti sono malridotti, ma stiamo riempiendo i crateri sulle piste e operiamo da sale operative di emergenza.` },
        { f: `Ufficio personale del Fighter Command`, t: `Meno un pilota è esperto, più è probabile che venga abbattuto nelle prime sortite.` },
        { f: `Comandante di squadriglia al fronte`, t: `Anche i piloti nuovi possono combattere, se ne abbiamo abbastanza. Accorciate l'addestramento e mandateli subito tutti a sud.`, why: `Nell'estate del 1940 i piloti nuovi e poco addestrati venivano spesso abbattuti nelle prime sortite. Il numero senza esperienza non faceva una forza combattente.` }
      ],
      inv: `Hai controllato le perdite squadriglia per squadriglia. La maggior parte riguarda piloti appena arrivati al fronte. Più breve è stato l'addestramento, più se ne perdono.`,
      adv: {
        c: `Non possiamo continuare a perdere giovani insieme agli aeroporti. Ripieghiamo a nord del Tamigi e riorganizziamoci.`,
        a: `È il momento decisivo. Mandiamo a sud chiunque sappia volare, compresi quelli ancora in addestramento.`,
        d: `Confrontando perdite ed esperienza per squadriglia, le perdite sono minime quando i piloti esperti sono concentrati al fronte.`
      },
      flawWhy: `Ares ha misurato la forza solo in numeri. I piloti inesperti riempivano i ranghi sulla carta, ma andavano presto perduti.`,
      opt: [
        { l: `Accorcia l'addestramento e manda tutti a sud`, d: `Raduna sul fronte sud-orientale chiunque sappia volare, compresi i piloti ancora in addestramento.`,
          ok: `Le squadriglie in prima linea sono a ranghi pieni. Ma le perdite tra i piloti nuovi continuano a crescere.`,
          ng: `I piloti nuovi sono stati abbattuti uno dopo l'altro. È andata perduta perfino la generazione successiva che andava addestrata.`,
          tl: `Piloti ancora in addestramento vengono spediti al fronte. Le perdite esplodono e il Fighter Command quasi si spezza.` },
        { l: `Dividi le squadriglie in tre livelli`, d: `Le squadriglie ricche di piloti esperti tengono il sud-est. Quelle delle altre zone addestrano i nuovi piloti e li mandano avanti quando sono pronti.`,
          ok: `Le squadriglie in prima linea hanno tenuto. Il 7 settembre la Luftwaffe ha spostato il bersaglio principale su Londra e gli aeroporti hanno avuto il tempo di riprendersi.`,
          ng: `Il peso sui piloti esperti è diventato ancora più gravoso. Eppure il fronte non ha ceduto.` },
        { l: `Ripiega sugli aeroporti a nord del Tamigi`, d: `Abbandona gli aeroporti meridionali martoriati e riorganizzati a nord, dove i caccia nemici arrivano a malapena.`,
          ok: `I piloti hanno riposato un po'. Ma sul sud-est ora serviva più tempo per raggiungere i bombardieri nemici.`,
          ng: `Aeroporti e stazioni radar del sud-est sono stati bombardati quasi senza difesa.`,
          tl: `L'11° Group ripiega a nord del Tamigi. I cieli e gli aeroporti del sud-est restano in balia della Luftwaffe.` }
      ],
      hist: `All'inizio di settembre Dowding istituì un sistema che divideva le squadriglie in tre livelli: A, B e C. Le squadriglie A tenevano il fronte sud-orientale. Le squadriglie C addestravano i nuovi piloti in zone più tranquille, e i loro piloti esperti venivano mandati al fronte. Il 7 settembre la Luftwaffe spostò il bersaglio principale su Londra. I londinesi pagarono un prezzo pesante, ma gli aeroporti dell'11° Group ebbero il tempo di riprendersi.`,
      lesson: `Quando mancano le persone, pensa meno a riempire i numeri e più a dove collocare gli esperti.`,
      histTl: `Divise le squadriglie in A, B e C e mise i piloti esperti al fronte`
    },
    {
      clock: `Metà settembre 1940`,
      title: `La Big Wing`,
      sit: `È iniziato il bombardamento di Londra. Il vice maresciallo dell'aria Keith Park, dell'11° Group, manda in volo rapidamente piccole formazioni di una o due squadriglie, per colpire il nemico prima che cadano le bombe. Il vice maresciallo dell'aria Trafford Leigh-Mallory, del 12° Group appena a nord, ha formato a Duxford una grande formazione da tre a cinque squadriglie, la «Big Wing». Sostiene che bisogna sferrare un gran colpo tutto insieme. La Big Wing impiega tempo a radunarsi, e quando l'11° Group le ha chiesto di proteggere i suoi aeroporti, talvolta è arrivata troppo tardi. La lite tra i due è giunta al ministero dell'Aeronautica. Continuano ad arrivare rapporti secondo cui i tedeschi preparano un'invasione nei porti della Manica.`,
      rep: [
        { f: `Quartier generale dell'11° Group`, t: `Dalla costa francese il nemico può raggiungere Londra in poco tempo. Non c'è tempo per formare una grande formazione.` },
        { f: `Quartier generale del 12° Group`, t: `La Big Wing abbatte molte volte più aerei nemici delle piccole formazioni.`, why: `Le rivendicazioni della Big Wing erano particolarmente soggette a essere gonfiate, perché molti piloti dichiaravano di aver colpito lo stesso aereo nemico. Studi successivi hanno rivelato che i risultati reali erano molto inferiori a quanto dichiarato.` },
        { f: `Ministero dell'Aeronautica`, t: `Alcuni al ministero dicono che il comandante in capo lascia che la lite tra i due si trascini.` }
      ],
      inv: `Hai confrontato i rapporti di combattimento della Big Wing con i relitti nemici. Molti degli abbattimenti rivendicati non si sono potuti confermare. La Big Wing impiegava molto a radunarsi e spesso raggiungeva il nemico solo sulla via del ritorno, a bombe ormai cadute.`,
      adv: {
        c: `Il metodo dell'11° Group sta tenendo il fronte. Devi dire chiaramente che il compito della Big Wing è proteggere i luoghi che l'11° Group le indica.`,
        a: `Un pugno grosso colpisce più forte. Passiamo alle grandi formazioni anche nell'11° Group.`,
        d: `Entrambi i metodi stanno dando risultati. Finché non abbiamo i dati per confrontarli, la scelta razionale è non cambiare nulla.`
      },
      flawWhy: `Laplace ha considerato neutrale l'«aspettare i dati». Ma anche non decidere è una decisione, e la lite continuava a danneggiare il gioco di squadra al fronte.`,
      opt: [
        { l: `Adotta la Big Wing ovunque`, d: `Tutti i caccia, compresi quelli dell'11° Group, formano grandi formazioni prima di ingaggiare.`,
          ok: `Le grandi formazioni hanno colpito il nemico. Ma mentre si radunavano, le bombe erano già cadute.`,
          ng: `Prima che le grandi formazioni si radunassero, i bombardieri nemici hanno colpito Londra e gli aeroporti e sono tornati a casa.`,
          tl: `Il Fighter Command passa interamente alle grandi formazioni. Le intercettazioni arrivano tardi e i bombardieri raggiungono Londra indisturbati.` },
        { l: `Convoca entrambi e fissa i ruoli`, d: `Le piccole formazioni dell'11° Group guidano le intercettazioni. La Big Wing del 12° Group protegge gli aeroporti e il nord di Londra quando l'11° Group lo chiede. Mettilo per iscritto come ordine.`,
          ok: `Il 12° Group ha cominciato a proteggere i cieli sopra gli aeroporti dell'11° Group. Il 15 settembre i due Group hanno collaborato per affrontare il nemico sopra Londra.`,
          ng: `Leigh-Mallory ha obbedito all'ordine, ma con risentimento. Le critiche al comandante in capo al ministero dell'Aeronautica si sono inasprite.`,
          tl: `Il comandante in capo fissa per ordine i ruoli dei due Group. La collaborazione migliora e la lite si spegne.` },
        { l: `Lascia a ciascuno i propri metodi`, d: `Ogni comandante di Group conosce il proprio fronte. Lascia che ognuno combatta a modo suo.`,
          ok: `Il 15 settembre l'11° Group ha affrontato il nemico con una piccola formazione dopo l'altra, e nel pomeriggio è comparsa sopra Londra anche la Big Wing di Duxford. La Luftwaffe ha perso circa 60 aerei, ed è apparso chiaro che non avrebbe potuto prendere i cieli britannici.`,
          ng: `La battaglia del 15 settembre è stata vinta. Ma la lite ha continuato a covare, e il ministero dell'Aeronautica ha cominciato a dubitare della guida del comandante in capo.` }
      ],
      hist: `Dowding non intervenne con fermezza per risolvere la lite. Il 15 settembre la Luftwaffe lanciò due grandi attacchi diurni su Londra. Le piccole formazioni dell'11° Group li affrontarono più volte, e la Big Wing di Duxford si unì. All'epoca la Gran Bretagna annunciò 185 abbattimenti, ma le perdite tedesche reali furono di circa 60 aerei. Ciononostante, era chiaro che la Luftwaffe non poteva prendere i cieli britannici. Oggi quel giorno è celebrato come il «Battle of Britain Day». La lite continuò e Dowding lasciò il comando a novembre. A dicembre anche Park lasciò l'11° Group.`,
      lesson: `Se risolvi un conflitto tra subordinati «lasciando fare al fronte», l'organizzazione ne esce ferita anche quando vinci. Stabilire i ruoli è compito del comandante.`,
      histTl: `Vinse la grande battaglia aerea su Londra del 15 settembre`
    }
  ]
};

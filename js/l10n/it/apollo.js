window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apollo 13`,
  sub: `A 320.000 km dalla Terra`,
  year: `Aprile 1970`,
  place: `Centro di controllo missione, Manned Spacecraft Center, Houston`,
  role: `Direttore di volo`,
  roleNote: `Al posto di Gene Kranz`,
  meters: [`Energia e scorte`, `Supporto vitale dell'equipaggio`, `Traiettoria di rientro`],
  intro: [
    `L'11 aprile 1970 l'Apollo 13 è partito per una missione di sbarco sulla Luna.`,
    `L'equipaggio era di tre uomini: il comandante Jim Lovell, Fred Haise e Jack Swigert.`,
    `L'anno prima l'Apollo 11 era atterrato sulla Luna, e l'interesse del pubblico stava calando. Solo poche reti trasmettevano i collegamenti.`,
    `Sei il direttore di volo che guida la squadra del Centro di controllo missione a Houston.`
  ],
  endings: [
    { title: `Un fallimento di successo`, text: `Tutti e tre sono tornati a casa vivi. Non sono mai atterrati sulla Luna, ma il Centro di controllo ha portato a termine un rientro quasi impossibile.` },
    { title: `A casa per un soffio`, text: `L'equipaggio ce l'ha fatta. Ma non restava quasi alcun margine. Diverse tue decisioni avevano ridotto le loro probabilità di sopravvivenza.` },
    { title: `Silenzio in linea`, text: `Dopo il rientro in atmosfera, al Centro di controllo non è mai arrivata alcuna risposta.` }
  ],
  epilogue: `Nella storia, l'Apollo 13 ammarò nel Pacifico meridionale il 17 aprile, e tutti e tre i membri dell'equipaggio sopravvissero. Lo sbarco sulla Luna andò perduto, ma la missione è stata definita «un fallimento di successo». La causa dell'incidente fu il cablaggio attorno a un riscaldatore dentro un serbatoio di ossigeno, danneggiato durante lavori precedenti al lancio.`,
  turns: [
    {
      clock: `13 aprile, ore 21:08 (a 55 h 55 min dal lancio)`,
      title: `«Houston, abbiamo avuto un problema»`,
      sit: `A circa 320.000 km dalla Terra, con la Luna poco più avanti, arriva una chiamata dall'Apollo 13: «Houston, abbiamo avuto un problema». Subito gli strumenti del modulo di comando Odyssey cominciano a mostrare valori anomali. Il serbatoio di ossigeno 2 segna pressione zero. Due delle tre celle a combustibile si sono fermate.`,
      rep: [
        { f: `Impianti elettrici e ambientali (EECOM)`, t: `La pressione del serbatoio di ossigeno 2 è zero. Il serbatoio 1 continua a calare. Le celle a combustibile 1 e 3 sono fuori uso.` },
        { f: `Strumentazione`, t: `Non è naturale che compaiano tanti guasti in una volta. Molto probabilmente sono gli strumenti stessi a essere guasti.`, why: `All'inizio molti al Centro di controllo sospettarono un guasto degli strumenti. Ma il «gas che usciva» visto dall'equipaggio era reale, e un serbatoio di ossigeno era davvero scoppiato. Quando più prove indipendenti concordano, la spiegazione «strumenti difettosi» dev'essere la prima di cui dubitare.` },
        { f: `Comunicatore con la capsula (CAPCOM)`, t: `Il comandante Lovell: «Vediamo qualcosa che esce, fuori dal finestrino. Una specie di gas sta fuggendo nello spazio».` }
      ],
      inv: `Hai confrontato le osservazioni dell'equipaggio, le registrazioni dell'accelerazione e diversi manometri. Tutti sono cambiati nello stesso istante. È un danno reale, non un guasto degli strumenti.`,
      adv: {
        c: `Prima di cercare la causa, dobbiamo garantire il filo di sopravvivenza dell'equipaggio. Attiviamo subito il modulo lunare.`,
        a: `Non possiamo buttare via lo sbarco sulla Luna per un'anomalia degli strumenti. Manteniamo la calma e continuiamo a monitorare.`,
        d: `La fonte più probabile della perdita è il sistema delle celle a combustibile. Chiudere le valvole dei reagenti permetterà di verificarlo.`
      },
      flawWhy: `Ares ha preso per un fatto il rapporto sul «guasto degli strumenti». Ha ignorato una prova indipendente: ciò che l'equipaggio vedeva con i propri occhi.`,
      opt: [
        { l: `Trattalo come guasto strumentale e monitora`, d: `Prosegui verso la Luna come previsto finché non puoi confermare che i valori anomali sono reali.`,
          ok: `I valori sono peggiorati più lentamente del temuto. Ma si è perso tempo prezioso.`,
          ng: `L'ossigeno ha continuato a fuoriuscire. Quando qualcuno se n'è accorto, l'energia del modulo di comando era quasi esaurita.`,
          tl: `Il Centro di controllo decide che è un guasto strumentale, e la risposta arriva con grave ritardo.` },
        { l: `Chiudi le valvole delle celle a combustibile`, d: `Prova a fermare la perdita alla fonte. Una volta chiuse, le celle non potranno più essere usate e lo sbarco sulla Luna diventa impossibile.`,
          ok: `Chiudere le valvole non ha fermato la perdita di ossigeno. Ora è chiaro che le celle non erano la causa. Tocca al modulo lunare.`,
          ng: `Chiudere le valvole non ha fermato la perdita. Individuare la causa ha richiesto troppo tempo e ha eroso il margine di energia.` },
        { l: `Attiva subito il modulo lunare Aquarius`, d: `La causa può aspettare. Comincia subito a preparare il modulo lunare come scialuppa di salvataggio.`,
          ok: `Il modulo lunare è entrato in funzione presto, e c'è stato tutto il tempo per trasferire i dati di navigazione dal modulo di comando.`,
          ng: `Nella fretta si sono saltati dei passaggi, e parte della procedura è stata rifatta.`,
          tl: `Poco dopo il guasto, si comincia ad attivare il modulo lunare.` }
      ],
      hist: `All'inizio il Centro di controllo sospettò un problema agli strumenti. Kranz disse alla squadra: «Non peggioriamo le cose tirando a indovinare», e fece verificare la situazione. Le valvole dei reagenti delle celle a combustibile furono chiuse per fermare la perdita, ma non funzionò, e a quel punto si rinunciò allo sbarco sulla Luna. L'equipaggio si trasferì presto nel modulo lunare Aquarius.`,
      lesson: `Quando più prove indipendenti puntano nella stessa direzione, diffida della speranza che «siano solo gli strumenti».`,
      histTl: `Era scoppiato un serbatoio di ossigeno. Chiudere le valvole non fermò la perdita, e l'equipaggio riparò nel modulo lunare.`
    },
    {
      clock: `13 aprile, ore 23:00 (a 57 h dal lancio)`,
      title: `La via di casa`,
      sit: `I tre membri dell'equipaggio si sono trasferiti nel modulo lunare Aquarius. Il modulo di comando Odyssey è stato spento per conservare le batterie per il rientro. Ora il problema è come tornare. Ci sono due piani. Uno è l'«interruzione diretta»: accendere il motore principale del modulo di comando (motore SPS) per tornare indietro prima di raggiungere la Luna. L'altro è mettere la navetta su una «traiettoria di ritorno libero» che gira attorno alla faccia nascosta della Luna e riporta sulla Terra.`,
      rep: [
        { f: `Dinamica di volo (FIDO)`, t: `Un'interruzione diretta anticiperebbe l'ammaraggio di circa un giorno e mezzo.` },
        { f: `Propulsione`, t: `Il motore principale è fissato al modulo di servizio, dove è avvenuta l'esplosione. Non abbiamo confermato se sia danneggiato.` },
        { f: `Sala di supporto tecnico`, t: `L'impianto di pressurizzazione del motore principale dà valori normali. Accenderlo non dovrebbe essere un problema.`, why: `Nessuno conobbe l'intera entità dei danni al modulo di servizio finché non fu sganciato e fotografato poco prima del rientro. Un intero pannello esterno era stato strappato via. Accendere il motore avrebbe potuto causare danni ancora maggiori.` }
      ],
      inv: `Alcuni sensori attorno al motore principale non restituiscono alcun dato. I valori normali vengono solo dai sensori che funzionano ancora.`,
      adv: {
        c: `Non dobbiamo scommettere tre vite su un motore che potrebbe essere danneggiato.`,
        a: `Dobbiamo riportarli sulla Terra il più in fretta possibile. L'interruzione diretta fa risparmiare un giorno e mezzo.`,
        d: `In base all'ossigeno e all'energia rimasti, un rientro più breve dà la massima probabilità di sopravvivenza. Il motore principale risulta normale.`
      },
      flawWhy: `Il calcolo di Laplace presumeva che il motore principale funzionasse normalmente. Ha trattato i sensori che non davano dati come se indicassero «nessun problema».`,
      opt: [
        { l: `Interruzione diretta col motore principale`, d: `Torna sulla Terra per la via più rapida. Ma significa accendere il motore principale del modulo di servizio danneggiato.`,
          ok: `Il motore principale ha retto. Il ritorno è stato molto più rapido, ma è stata una scommessa sul filo del rasoio.`,
          ng: `Subito dopo l'accensione il modulo di servizio ha tremato violentemente e il motore si è spento. La traiettoria è andata gravemente fuori rotta.`,
          tl: `Si tenta l'interruzione diretta con il motore principale del modulo di servizio danneggiato.` },
        { l: `Gira attorno alla Luna col motore del LEM`, d: `Usa il motore di discesa del modulo lunare per tornare su una traiettoria di ritorno libero. Superata la faccia nascosta della Luna, accendi di nuovo (manovra PC+2) per accelerare il rientro.`,
          ok: `L'accensione del motore di discesa è riuscita. La seconda accensione, dopo il passaggio dietro la Luna, ha anticipato l'ammaraggio di circa 10 ore.`,
          ng: `L'accensione è riuscita, ma è rimasto un piccolo errore di traiettoria. Andrà corretto più avanti.` },
        { l: `Entra in orbita lunare e riorganizzati`, d: `Orbita attorno alla Luna e prenditi il tempo di elaborare un piano.`,
          ok: `La navetta è entrata in orbita, ma uscirne consumerà prezioso carburante ed energia.`,
          ng: `Non c'è abbastanza carburante per lasciare l'orbita lunare. La situazione è peggiorata.`,
          tl: `Si entra in orbita lunare, ma manca il carburante per lasciarla.` }
      ],
      hist: `Kranz decise di non usare il motore principale, che poteva essere danneggiato. Il motore di discesa del modulo lunare riportò la navetta su una traiettoria di ritorno libero, e circa due ore dopo il passaggio dietro la Luna una seconda accensione (manovra PC+2) accelerò il rientro.`,
      lesson: `Distingui un valore «normale» che nasce da una verifica effettiva da uno che significa solo che il problema non è stato rilevato.`,
      histTl: `Scelse la traiettoria di ritorno libero attorno alla Luna. La manovra PC+2 abbreviò il rientro.`
    },
    {
      clock: `14 aprile (a 80 h dal lancio)`,
      title: `Razionare l'energia`,
      sit: `Il modulo lunare Aquarius è stato costruito per due persone per circa due giorni. Ora tre persone devono viverci per quasi quattro giorni. Energia e acqua di raffreddamento sono di gran lunga insufficienti. Le batterie del modulo di comando sono l'unica fonte di energia per il rientro nell'atmosfera terrestre.`,
      rep: [
        { f: `Sistemi del modulo lunare (TELMU)`, t: `Al ritmo attuale, l'energia finirà una dozzina di ore o più prima dell'ammaraggio. Dobbiamo ridurre drasticamente i consumi.` },
        { f: `Impianti elettrici e ambientali`, t: `Le batterie del modulo di comando hanno energia in abbondanza. Possiamo trasferirne un po' al modulo lunare e averne ancora abbastanza per il rientro.`, why: `Le batterie del modulo di comando bastavano a malapena per il rientro. In realtà servì l'opposto: una procedura per ricaricare le batterie del modulo di comando dal modulo lunare.` },
        { f: `Équipe medica`, t: `Se in cabina fa troppo freddo, le forze dell'equipaggio caleranno e la loro capacità di giudizio ne soffrirà.` }
      ],
      inv: `Hai confrontato ciò che resta nelle batterie del modulo di comando con ciò che richiede la procedura di rientro. Non c'è quasi margine.`,
      adv: {
        c: `Anche le forze e il giudizio dell'equipaggio sono risorse. Non possiamo lasciare che il freddo li logori troppo.`,
        a: `Se non riescono a tornare, nient'altro conta. Spegni tutto ciò che non serve per restare vivi.`,
        d: `Se riequilibriamo la carica rimanente tra tutte le fonti di energia, il tempo totale di funzionamento è massimo.`
      },
      flawWhy: `Laplace ha ottimizzato l'energia come semplice «quantità». Ha tralasciato il vincolo che le batterie del modulo di comando erano riservate al rientro e non potevano essere sostituite.`,
      opt: [
        { l: `Spegni tutto ciò che non serve a sopravvivere`, d: `Spegni anche il computer di guida e i riscaldatori. In cabina farà un freddo gelido, ma l'energia basterà fino al rientro.`,
          ok: `I consumi sono scesi a circa un quinto del normale. La temperatura in cabina è di circa 3 °C. L'equipaggio trema e resiste.`,
          ng: `Ora l'energia sembra bastare. Ma il freddo e la mancanza di sonno stanno sfiancando l'equipaggio.` },
        { l: `Risparmia mantenendo un po' di comfort`, d: `Lascia accesi i riscaldatori al minimo per proteggere le forze dell'equipaggio.`,
          ok: `L'equipaggio è rimasto in buone condizioni, ma il margine di energia è pericolosamente sottile.`,
          ng: `Il consumo è stato più alto del calcolato. Ora si prevede che l'energia finisca prima dell'ammaraggio.`,
          tl: `Alcuni riscaldatori restano accesi e si prevede una carenza di energia.` },
        { l: `Passa energia del modulo di comando al LEM`, d: `Condividi l'energia in eccesso e dai respiro al modulo lunare.`,
          ok: `Il modulo lunare ora ha un po' di margine. Ma non resta abbastanza energia per il rientro.`,
          ng: `Le batterie del modulo di comando sono scese sotto il livello necessario per il rientro. La fase finale del ritorno è in pericolo.`,
          tl: `L'energia delle batterie del modulo di comando viene dirottata, e per il rientro ne resta troppo poca.` }
      ],
      hist: `Il Centro di controllo ridusse i consumi elettrici del modulo lunare a circa un quinto del normale. La temperatura in cabina scese a circa 3 °C, e la condensa gelò sui finestrini. L'equipaggio dormì pochissimo.`,
      lesson: `Individua prima le risorse che non si possono sostituire, e non toccarle. Ogni altro aggiustamento viene dopo.`,
      histTl: `Ridusse i consumi a circa un quinto. In cabina si scese a circa 3 °C.`
    },
    {
      clock: `14 aprile (a 85 h dal lancio)`,
      title: `Anidride carbonica`,
      sit: `Ora il problema è l'anidride carbonica. L'assorbente del modulo lunare (idrossido di litio) basta solo per due persone per due giorni. Il livello si avvicina alla soglia di pericolo. Il modulo di comando ha molte cartucce assorbenti di riserva. Ma le cartucce del modulo di comando sono quadrate, e l'impianto del modulo lunare accetta solo quelle rotonde.`,
      rep: [
        { f: `Sistemi per l'equipaggio`, t: `A questo ritmo l'anidride carbonica raggiungerà livelli pericolosi in circa un giorno.` },
        { f: `Ingegneria`, t: `A bordo ci sono sacchetti di plastica, nastro adesivo telato, le copertine di cartoncino del piano di volo, calzini, tubi e così via.` },
        { f: `Un membro dell'équipe medica`, t: `Alzare il limite tollerato di anidride carbonica non causerà danni seri alla salute dell'equipaggio.`, why: `Livelli elevati di anidride carbonica causano mal di testa, giudizio alterato e confusione. Durante un rientro che richiede manualità e calcoli precisi, potrebbe essere fatale.` }
      ],
      inv: `Hai controllato i dati della medicina aerospaziale. Con l'aumento dei livelli seguono mal di testa, giudizio alterato e mente annebbiata. È troppo pericoloso per un equipaggio che sta per eseguire manovre di precisione.`,
      adv: {
        c: `Raduniamo a terra gli stessi identici oggetti che hanno a bordo e facciamo trovare ai nostri un modo per costruire qualcosa.`,
        a: `Dobbiamo accorciare il problema stesso. Riduciamo il tempo per tornare a casa.`,
        d: `Secondo i dati dell'équipe medica, alzare il limite comporta pochi rischi per la salute. Ed evita il rischio di una riparazione improvvisata che fallisca.`
      },
      flawWhy: `Laplace ha inserito direttamente nel calcolo l'affermazione di un solo membro dell'équipe medica. Non l'ha mai confrontata con altri dati.`,
      opt: [
        { l: `Fai costruire un adattatore con ciò che c'è`, d: `Raduna a terra gli stessi oggetti e fai studiare agli ingegneri come collegare una cartuccia quadrata all'impianto rotondo. Detta i passaggi via radio.`,
          ok: `Gli ingegneri hanno ideato un dispositivo detto «la cassetta delle lettere». Quando l'equipaggio l'ha costruito passo dopo passo, il livello di anidride carbonica è sceso in fretta.`,
          ng: `Il primo tentativo è fallito per una perdita d'aria. Rifarlo è costato tempo, ma alla fine ha funzionato.` },
        { l: `Alza il limite e falli resistere`, d: `Evita il rischio di una riparazione fallita e fai sopportare all'equipaggio livelli elevati.`,
          ok: `L'equipaggio ha resistito. Ma lamentava mal di testa, e gli errori di calcolo hanno cominciato ad aumentare.`,
          ng: `La capacità di giudizio dell'equipaggio è calata visibilmente, ed è stato commesso un errore in una correzione di rotta.`,
          tl: `Il limite di anidride carbonica viene alzato, e la capacità di giudizio dell'equipaggio ne soffre.` },
        { l: `Accendi i motori per anticipare il rientro`, d: `Accorcia il tempo del ritorno così che l'assorbente basti.`,
          ok: `Il rientro è arrivato qualche ora prima. Ma ha consumato carburante ed energia in più, e la traiettoria è andata fuori rotta.`,
          ng: `Un errore nell'accensione ha reso l'angolo di rientro troppo basso. Ora c'è il rischio di rimbalzare sull'atmosfera.`,
          tl: `Viene eseguita un'accensione non prevista, e la traiettoria di rientro va fuori rotta.` }
      ],
      hist: `Usando solo oggetti presenti anche a bordo, gli ingegneri idearono la «cassetta delle lettere», che collegava le cartucce quadrate all'impianto rotondo. Il Centro di controllo impiegò circa un'ora a dettare i passaggi per costruirla con sacchetti di plastica, cartoncino, nastro adesivo e calzini. Il livello di anidride carbonica cominciò a scendere.`,
      lesson: `Quando definisci con precisione i vincoli come «ciò che è già a disposizione», la ricerca di una soluzione si fa più chiara. Ricreare a terra le stesse condizioni fu la chiave.`,
      histTl: `Una «cassetta delle lettere» fatta in casa rimosse l'anidride carbonica`
    },
    {
      clock: `16 aprile (a 125 h dal lancio)`,
      title: `Il modulo di comando gelato`,
      sit: `Manca un giorno al rientro. Il modulo di comando Odyssey, gelido, va riacceso. Nessuno ha mai riavviato un modulo di comando dopo averlo spento nello spazio. La procedura di avvio standard richiede più energia di quanta ne resti nelle batterie. E l'umidità sugli apparati potrebbe causare cortocircuiti.`,
      rep: [
        { f: `Squadra del simulatore`, t: `L'astronauta di riserva Mattingly può provare a terra, nel simulatore, una nuova procedura di avvio. Ma ci vorranno diverse ore.` },
        { f: `Impianti elettrici e ambientali`, t: `C'è il rischio di cortocircuiti per la condensa. Ma la maggior parte degli apparati è protetta dall'umidità.` },
        { f: `Pianificazione di volo`, t: `Basterà sfoltire un po' la procedura standard. Non serve rifarla da zero.`, why: `La procedura di avvio standard era scritta presumendo energia in abbondanza. Senza verificare uno per uno i passaggi da tagliare, nessuno poteva sapere dove l'energia sarebbe finita.` }
      ],
      inv: `Hai sommato l'energia usata da ogni passaggio della procedura standard. Sfoltirla un po' non basta. Le batterie si esaurirebbero prima del rientro.`,
      adv: {
        c: `L'equipaggio è sfinito. Lasciamolo riposare ora e facciamo tutto l'avvio alla fine.`,
        a: `Non c'è tempo. Basterà sfoltire la procedura standard.`,
        d: `Non possiamo stimare la probabilità di fallimento di una procedura mai testata. Va verificata nel simulatore.`
      },
      flawWhy: `Minerva ha messo al primo posto la premura per l'equipaggio e le è sfuggito il rischio maggiore: uomini sfiniti che eseguono una procedura mai provata con una sola possibilità di farla bene.`,
      opt: [
        { l: `Invia una procedura verificata al simulatore`, d: `Mattingly prova a terra ogni passaggio di una nuova procedura di avvio. Ci vuole tempo, ma la trasmetti solo dopo aver verificato che rientra nel budget di energia.`,
          ok: `La nuova procedura è rimasta entro il budget di energia. Il modulo di comando Odyssey è tornato in vita, e i suoi strumenti si sono riaccesi.`,
          ng: `La procedura ha funzionato, ma verificarla ha richiesto molto tempo, e l'equipaggio non è riuscito a riposare.` },
        { l: `Sfoltisci la procedura e accendi presto`, d: `Affidati all'esperienza per tagliare i passaggi superflui e avvia subito.`,
          ok: `L'avvio è riuscito. Ma non resta quasi energia. Il rientro sarà una preghiera.`,
          ng: `L'energia è venuta a mancare a metà avvio, e configurare il computer di guida è stata una lotta.`,
          tl: `Il modulo di comando viene avviato con una procedura abbreviata. La poca energia mette a rischio il rientro.` },
        { l: `Aspetta l'ultimo momento e accendi tutto`, d: `Lascia riposare l'equipaggio ed esegui l'avvio completo poco prima del rientro.`,
          ok: `L'equipaggio ha riposato un po'. Ma non c'è stato tempo per individuare errori nella procedura, e il rientro è stato da cardiopalma.`,
          ng: `L'avvio ha richiesto più del previsto, e i preparativi per il rientro potrebbero non essere completati in tempo.`,
          tl: `L'avvio del modulo di comando viene rimandato all'ultimo minuto, e i preparativi restano indietro.` }
      ],
      hist: `L'astronauta di riserva Ken Mattingly e altri provarono passo dopo passo nel simulatore a terra una nuova procedura di avvio. Restava entro il budget di energia, e il modulo di comando si riaccese senza problemi. Il 17 aprile l'Odyssey ammarò nel Pacifico meridionale, e tutti e tre i membri dell'equipaggio sopravvissero.`,
      lesson: `Meno tempo hai, più sei tentato di tagliare il tempo delle verifiche. Ma una procedura che si può eseguire una volta sola è proprio quella che più vale la pena testare in anticipo.`,
      histTl: `Riaccese il modulo di comando con una procedura verificata. Ammaraggio nel Pacifico meridionale con tutti e tre vivi.`
    }
  ]
};

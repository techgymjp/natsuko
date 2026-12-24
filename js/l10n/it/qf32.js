window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Volo Qantas 32`,
  sub: `Un gigante ferito e 469 persone`,
  year: `Novembre 2010`,
  place: `Cabina di pilotaggio del volo Qantas 32 (Airbus A380)`,
  role: `Comandante`,
  roleNote: `Al posto del comandante Richard de Crespigny`,
  meters: [`Margine dell'aereo`, `Intesa in cabina di pilotaggio`, `Sicurezza e calma dei passeggeri`],
  intro: [
    `La mattina del 4 novembre 2010. Aeroporto Changi di Singapore.`,
    `Il volo Qantas 32, in viaggio da Londra a Sydney, decolla da Singapore. L'aereo è il più grande aereo passeggeri del mondo, l'Airbus A380.`,
    `A bordo ci sono 469 persone tra passeggeri ed equipaggio. In cabina di pilotaggio siedono cinque piloti, tra cui comandanti a bordo per un controllo di routine.`,
    `Sei il comandante. Pochi minuti dopo l'inizio della salita, due forti botti risuonano dalla direzione dell'ala sinistra.`
  ],
  endings: [
    { title: `Tutti i 469 salvi`, text: `Ogni passeggero e membro dell'equipaggio è sceso dall'aereo con le proprie gambe. Una decisione calma dopo l'altra ha riportato a terra il gigante ferito.` },
    { title: `Un atterraggio sofferto`, text: `Tutte le vite sono state salvate. Ma le esitazioni hanno eroso i margini, e si è arrivati vicino al punto di non ritorno.` },
    { title: `Nessun margine rimasto`, text: `Decisione dopo decisione, hai consumato i margini che restavano. L'aereo e i passeggeri sono finiti sull'orlo del disastro.` }
  ],
  epilogue: `Nella storia, il volo 32 rientrò all'aeroporto Changi circa due ore dopo il decollo, e tutte le 469 persone a bordo furono salve. L'Australian Transport Safety Bureau (ATSB) accertò che un sottile tubo dell'olio all'interno del motore era stato costruito con una parete troppo sottile a causa di un errore di fabbricazione, e che si era incrinato. L'olio fuoriuscito prese fuoco e un disco di turbina si spezzò ed eruppe dal motore. Qantas tenne a terra per un periodo la sua flotta di A380, e il costruttore del motore, Rolls-Royce, ispezionò i motori dello stesso tipo e sostituì dei componenti.`,
  turns: [
    {
      clock: `Circa 4 minuti dopo il decollo`,
      title: `Due botti`,
      sit: `Durante la salita intorno ai 7.000 piedi, due forti botti risuonano dalla direzione dell'ala sinistra. Scatta un allarme per il motore n. 2 (quello interno dell'ala sinistra) e sugli schermi della cabina cominciano a comparire altri avvisi, uno dopo l'altro. L'aereo vola ancora normalmente. Ha ancora abbastanza carburante per arrivare a Sydney.`,
      rep: [
        { f: `Primo ufficiale`, t: `Il motore n. 2 è in avaria. Arrivano uno dopo l'altro avvisi idraulici, elettrici e del carburante.` },
        { f: `Assistente di volo`, t: `Un passeggero seduto a un finestrino di sinistra dice che c'è un buco nell'ala e che ne esce qualcosa.` },
        { f: `Regola generale del manuale operativo`, t: `L'A380 è progettato per volare in sicurezza con i tre motori restanti dopo averne perso uno. Fatta la procedura di avaria motore, possiamo tornare e atterrare subito.`, why: `I detriti del motore avevano trapassato l'ala sinistra danneggiando serbatoi, impianto idraulico e cablaggi elettrici. Il danno andava ben oltre un motore.` }
      ],
      inv: `Hai mandato un membro dell'equipaggio in cabina passeggeri a guardare l'ala sinistra da un finestrino. C'è un foro sul dorso dell'ala e ne esce a fiotti qualcosa che sembra carburante. Il danno non riguarda solo il motore.`,
      adv: {
        c: `L'aereo è ancora stabile. Manteniamo la quota, giriamo in circuito e lasciamo che tutti capiscano cosa è rotto.`,
        a: `Se è solo un motore, la cosa migliore è tornare subito e atterrare. Più restiamo in aria, più aumenta il pericolo.`,
        d: `Il peso è molto oltre il limite di atterraggio. Secondo i numeri, il primo passo più sicuro è scaricare carburante e ridurre il peso.`
      },
      flawWhy: `Ares ha dato per scontato che «fosse rotto un solo motore». In realtà erano danneggiati ala, carburante, idraulica ed elettrica. Atterrare senza prima capire cosa funzionasse ancora e cosa no era pericoloso.`,
      opt: [
        { l: `Torna indietro e atterra subito`, d: `Vira, rientra all'aeroporto Changi e atterra immediatamente.`,
          ok: `L'aereo si è diretto verso la pista. Ma l'avvicinamento è stato condotto senza sapere cosa avesse smesso di funzionare, e in cabina si è andati a tentoni per tutto il tempo.`,
          ng: `A metà avvicinamento l'equipaggio ha capito di aver contato su apparati che non funzionavano più. Hanno dovuto riattaccare, perdendo altro margine.`,
          tl: `L'equipaggio torna senza controllare i danni e affronta l'avvicinamento ignorando le condizioni dell'aereo.` },
        { l: `Mantieni la quota e controlla i danni in attesa`, d: `Interrompi la salita, livella e dichiara l'emergenza al controllo del traffico aereo. Entra in un circuito di attesa vicino all'aeroporto e affronta gli avvisi uno a uno.`,
          ok: `Il controllo del traffico aereo ha riservato uno spazio per la tua attesa. Con del tempo a disposizione, in cabina si sono divisi i compiti e hanno affrontato gli avvisi.`,
          ng: `Sei entrato in attesa, ma gli avvisi continuavano ad aumentare. Con il carburante che perde, il tempo a disposizione è limitato.` },
        { l: `Scarica prima carburante, poi si pensa`, d: `Dai la priorità assoluta alla riduzione del peso di atterraggio e inizia lo scarico.`,
          ok: `Un po' di carburante è stato scaricato. Ma il quadro completo dei danni è arrivato in ritardo.`,
          ng: `Anche l'impianto carburante era danneggiato e lo scarico non è andato come previsto. Hai perso tempo.`,
          tl: `L'equipaggio inizia a scaricare carburante prima di controllare i danni e perde tempo.` }
      ],
      hist: `Il comandante de Crespigny interruppe la salita, livellò e dichiarò «PAN PAN» (una chiamata di urgenza, un gradino sotto quella di soccorso) al controllo del traffico aereo. L'aereo entrò in attesa vicino a Singapore, e i cinque piloti si divisero i compiti per ricostruire i danni.`,
      lesson: `La prima segnalazione di solito mostra solo una parte del danno. Se hai tempo per agire, guarda prima il quadro completo.`,
      histTl: `Livellò e iniziò a controllare i danni in attesa`
    },
    {
      clock: `Circa 10 minuti dopo il decollo`,
      title: `Avvisi senza fine`,
      sit: `Sullo schermo della cabina (l'ECAM) continuano a comparire checklist. Sono decine. Perdite di carburante, perdita di un impianto idraulico, avaria parziale dell'impianto elettrico, problemi a freni e carrello. Il primo ufficiale le legge e le affronta una alla volta. Finirle tutte sembra che richiederà molto tempo.`,
      rep: [
        { f: `Primo ufficiale`, t: `Appena chiudo una checklist ne compare una nuova. Non se ne vede la fine.` },
        { f: `Responsabile di cabina`, t: `I passeggeri sono calmi. Ma chi ha visto l'ala dai finestrini è in ansia.` },
        { f: `Avviso squilibrio carburante`, t: `C'è uno squilibrio di carburante tra il lato sinistro e il destro. Per correggerlo, trasferisci carburante dall'ala destra alla sinistra.`, why: `I serbatoi dell'ala sinistra erano bucati e perdevano. Mandare carburante sul lato che perde poteva significare perderne ancora di più. Schermi e procedure andavano confrontati con lo stato reale dell'aereo.` }
      ],
      inv: `Hai controllato la velocità di discesa degli indicatori del carburante. Il lato sinistro cala chiaramente più in fretta. La spiegazione più naturale dello squilibrio è una perdita dall'ala sinistra.`,
      adv: {
        c: `Non possiamo saltare le procedure. Facciamole con cura una per una, confermando insieme.`,
        a: `Non possiamo aspettare che siano finite fino all'ultima. Controlliamo prima ciò che serve per atterrare.`,
        d: `Se lasciamo lo squilibrio, il baricentro si sposterà. La mossa migliore è trasferire carburante come dice lo schermo e azzerare lo squilibrio.`
      },
      flawWhy: `Laplace ha ottimizzato solo «squilibrio zero». Ha tralasciato un fatto che lo schermo non mostrava: dall'ala sinistra perdeva carburante.`,
      opt: [
        { l: `Trasferisci carburante come indicato`, d: `Per proteggere il baricentro, manda carburante dall'ala destra alla sinistra.`,
          ok: `Lo squilibrio si è ridotto. Ma la perdita dall'ala sinistra è aumentata e il carburante rimasto è diventato una preoccupazione.`,
          ng: `Il carburante trasferito è colato dal foro dell'ala sinistra. Lo squilibrio è peggiorato ancora.`,
          tl: `L'equipaggio trasferisce carburante nell'ala sinistra che perde e ne spreca altro.` },
        { l: `Segui tutte le checklist nell'ordine dato`, d: `Non saltare nulla. Esegui le istruzioni sullo schermo in ordine e conferma ciascuna.`,
          ok: `Dopo molto tempo tutte le checklist erano concluse. Le procedure erano state rispettate, ma l'equipaggio non aveva ancora un quadro completo dell'aereo.`,
          ng: `Il lavoro è andato avanti, ma la mole di avvisi ha logorato la cabina.` },
        { l: `Checklist a uno, quadro d'insieme a un altro`, d: `Lascia le checklist al primo ufficiale. Un altro pilota elenca «cosa funziona e cosa no» e controlla per primi gli elementi che contano per l'atterraggio.`,
          ok: `Accanto alle checklist ha cominciato a emergere un quadro completo dell'aereo. Le informazioni per pianificare l'atterraggio hanno iniziato a comporsi.`,
          ng: `Dividere i compiti ha aggiunto verifiche. Anche così, il quadro completo è emerso piano piano.`,
          tl: `L'equipaggio inizia a elencare i sistemi funzionanti mentre continua a gestire gli avvisi.` }
      ],
      hist: `L'equipaggio affrontò una per una le checklist visualizzate. Si riferisce che per finirle tutte siano serviti circa 50 minuti. Anche i comandanti a bordo per il controllo aiutarono dividendosi verifiche e calcoli.`,
      lesson: `Essere fedeli alle procedure è un punto di forza. Ma quando sono troppe, affidare a qualcuno il compito separato di guardare l'insieme ti dà prima i fatti che ti servono.`,
      histTl: `Affrontò una per una decine di checklist`
    },
    {
      clock: `Circa 1 ora dopo il decollo`,
      title: `Contare ciò che resta`,
      sit: `Le checklist sono quasi finite. Ma l'elenco delle cose rotte è così lungo che nessuno riesce a capire come si comporterà questo aereo. Un impianto idraulico, parte dell'impianto elettrico e alcuni freni sono fuori uso. Parte del carrello dovrà scendere per gravità. Il carburante continua a perdere dall'ala sinistra.`,
      rep: [
        { f: `Primo ufficiale`, t: `Ci restano tre motori. Ma anche il n. 1 e il n. 4 non rispondono del tutto ad alcuni comandi.` },
        { f: `Controllo del traffico aereo`, t: `Potete restare in attesa quanto vi serve. Avvisateci quando siete pronti ad atterrare.` },
        { f: `Elenco guasti`, t: `Troppi sistemi sono guasti. Non c'è quasi nessuna possibilità di pilotare come si deve l'aereo in queste condizioni.`, why: `Contando ciò che era rotto, l'aereo sembrava ingovernabile. Ma contando ciò che restava, c'era ancora tutto il necessario per pilotarlo.` }
      ],
      inv: `Hai fatto annotare all'equipaggio ogni sistema ancora funzionante. Motori attivi, l'impianto idraulico rimasto, i comandi di volo necessari per manovrare, alcuni freni. C'è quasi tutto ciò che serve per volare e atterrare.`,
      adv: {
        c: `Si è rotto così tanto. Non affrettiamoci. Restiamo in attesa e continuiamo a discuterne con i tecnici a terra.`,
        a: `Ogni minuto che aspettiamo perdiamo altro carburante. L'aereo vola ancora, quindi andiamo ad atterrare.`,
        d: `Contando i sistemi che abbiamo ancora, la maggior parte di ciò che serve per volare è intatta. Vale la pena verificarlo in aria.`
      },
      flawWhy: `Minerva si è lasciata impressionare da quanto era rotto. Ha sottovalutato il costo dell'attesa: il carburante continuava a perdere e l'equipaggio a stancarsi.`,
      opt: [
        { l: `Resta in attesa e consulta i tecnici a terra`, d: `Verifica con terra l'effetto di ogni guasto prima di pensare all'atterraggio.`,
          ok: `I colloqui hanno dato alcune informazioni utili. Ma il carburante continuava a calare e la cabina si stancava.`,
          ng: `Più parlavate, più si accumulavano le preoccupazioni. La decisione si allontanava.`,
          tl: `L'equipaggio resta troppo in attesa e perde margine per la perdita di carburante e la stanchezza.` },
        { l: `Riparti da ciò che funziona e prova i comandi`, d: `Cambia modo di pensare e ricostruisci l'aereo a partire dai sistemi che funzionano. Prima di atterrare, configuralo come per l'atterraggio a quota di sicurezza e prova come risponde.`,
          ok: `L'aereo era pesante e lento a rispondere, ma la prova ha dimostrato che si poteva pilotare. In cabina si è fatta strada la sensazione di poterlo portare a terra.`,
          ng: `La prova ha mostrato che l'aereo rispondeva ancora più lentamente del previsto. Anche così, è diventato chiaro cosa si poteva fare.` },
        { l: `Salta la prova e inizia subito l'avvicinamento`, d: `Fidati dell'autopilota rimasto e punta ora sulla pista.`,
          ok: `L'avvicinamento è iniziato. Ma solo a bassa quota ti sei accorto di quanto l'aereo rispondesse lentamente.`,
          ng: `A metà avvicinamento la scarsa risposta ai comandi ti ha colto di sorpresa e hai dovuto riattaccare.`,
          tl: `L'equipaggio inizia l'avvicinamento senza prova di manovrabilità e scopre a bassa quota quanto l'aereo sia lento a rispondere.` }
      ],
      hist: `Il comandante de Crespigny disse in seguito di aver cambiato modo di pensare. Smise di contare ciò che era rotto e cominciò a contare ciò che restava. Ha detto che, guardando solo ciò che funzionava ancora, non era diverso dal pilotare un piccolo Cessna. Prima di atterrare, l'equipaggio configurò l'aereo come per l'atterraggio mentre era ancora alto e ne provò la risposta.`,
      lesson: `L'elenco di ciò che hai perso può paralizzarti. Conta ciò che hai ancora, e appaiono le mosse possibili.`,
      histTl: `Ricontò i sistemi funzionanti e provò i comandi in volo`
    },
    {
      clock: `Circa 1 ora e 30 minuti dopo il decollo`,
      title: `Troppo pesante`,
      sit: `L'aereo ha ancora gran parte del carburante necessario per arrivare a Sydney, ed è circa 50 tonnellate oltre il peso massimo di atterraggio. Il calcolo delle prestazioni di atterraggio dice che anche sulla pista più lunga di Changi, circa 4.000 m, il margine per fermarsi è di soli 100 m circa. La velocità al contatto sarà molto più alta del normale.`,
      rep: [
        { f: `Calcolo prestazioni`, t: `Sulla carta riusciamo a fermarci. Ma il margine è di circa 100 m. Alcuni guasti non si possono inserire del tutto nel calcolo.` },
        { f: `Controllo del traffico aereo`, t: `La pista 20C è libera e vi aspetta. I vigili del fuoco si terranno accanto alla pista.` },
        { f: `Stima carburante`, t: `Se giriamo per qualche altra ora bruciando carburante, possiamo scendere al peso consentito. Sarebbe più sicuro.`, why: `Il carburante continuava a perdere dall'ala sinistra e lo squilibrio tra i due lati cresceva. Altri sistemi potevano guastarsi. Volare per ore aveva pericoli propri, distinti dal peso.` }
      ],
      inv: `Hai controllato come cambiano gli indicatori del carburante. La perdita dall'ala sinistra continua e lo squilibrio aumenta. Girare per ore sarà difficile.`,
      adv: {
        c: `Atterriamo finché i numeri ci danno ancora un margine. Più aspettiamo, più è difficile leggere le condizioni dell'aereo.`,
        a: `Se rallentiamo, lo spazio di arresto si accorcia. Il resto lo recuperiamo con la tecnica.`,
        d: `Restare entro il peso massimo di atterraggio è la via più sicura. In poche ore i numeri rientreranno nel limite.`
      },
      flawWhy: `Laplace cercava solo di rispettare un numero: il limite di peso. Non ha considerato il pericolo che il carburante continuasse a perdere e che altri sistemi si guastassero mentre l'aereo girava.`,
      opt: [
        { l: `Atterra pesante sulla pista più lunga`, d: `Avvicinati veloce, circa 50 tonnellate oltre il limite. Usa i freni al massimo per fermarti.`,
          ok: `L'aereo ha toccato molto più veloce del normale. Frenando al massimo, si è fermato con circa 150 m di pista ancora disponibili.`,
          ng: `Il contatto è stato duro e i freni si sono scaldati al limite. Anche così, l'aereo si è fermato sulla pista.` },
        { l: `Gira per ore fino al peso consentito`, d: `Atterra solo quando il peso è entro il limite.`,
          ok: `Il peso è sceso. Ma girando, lo squilibrio di carburante è cresciuto e l'equipaggio è arrivato quasi allo stremo.`,
          ng: `Mentre giravate è comparso un nuovo avviso. Con il carburante perso, il margine si è addirittura ridotto.`,
          tl: `L'equipaggio gira per ore per raggiungere il limite di peso e perde margine per la perdita e la stanchezza.` },
        { l: `Avvicinati più lento di quanto calcolato`, d: `Rallenta per accorciare lo spazio di arresto.`,
          ok: `L'aereo si è fermato. Ma durante l'avvicinamento l'allarme di stallo è quasi scattato.`,
          ng: `A velocità troppo bassa l'aereo è sprofondato e il contatto duro ha danneggiato il carrello.`,
          tl: `L'equipaggio si avvicina troppo lentamente e sfiora lo stallo.` }
      ],
      hist: `L'equipaggio scelse di atterrare pesante. L'aereo toccò la pista 20C molto più veloce del normale e si fermò con circa 150 m di pista rimasti. Erano circa due ore dal decollo.`,
      lesson: `I numeri delle regole sono guide per restare al sicuro in un giorno normale. In emergenza, pesa il pericolo di aspettare per rispettarle contro quello di agire oltre.`,
      histTl: `Atterrò sulla pista più lunga con circa 50 tonnellate di troppo`
    },
    {
      clock: `Subito dopo l'atterraggio`,
      title: `Il motore che non si spegne`,
      sit: `L'aereo si è fermato. Ma il motore n. 1 (quello esterno dell'ala sinistra) continua a girare anche dopo il comando di spegnimento. Dall'ala sinistra perde carburante e i freni sono rovventi. Alcuni pneumatici sono scoppiati. Le autopompe circondano l'aereo. In cabina ci sono 440 passeggeri.`,
      rep: [
        { f: `Vigili del fuoco`, t: `La perdita di carburante è dall'ala sinistra. Ci preoccupa il calore dei freni. Iniziamo a raffreddare con la schiuma.` },
        { f: `Responsabile di cabina`, t: `I passeggeri sono calmi. Usare gli scivoli di emergenza può da solo causare feriti.` },
        { f: `Un passeggero`, t: `Prima che scoppi un incendio, tutti dovrebbero uscire subito dagli scivoli di tutte le porte.`, why: `Sul lato sinistro c'erano il carburante che perdeva e il motore n. 1 ancora acceso. Aprire lì gli scivoli avrebbe messo i passeggeri nel mezzo del pericolo. Inoltre l'evacuazione dagli scivoli tende di per sé a causare feriti.` }
      ],
      inv: `Hai contattato i vigili del fuoco per verificare la situazione. Finora non c'è incendio. Il carburante che perde e il motore n. 1 sono sul lato sinistro. Si può portare una scala a una porta sul lato destro.`,
      adv: {
        c: `Non c'è incendio. Tenere i passeggeri a bordo e farli scendere dalla scala a destra è il modo con meno feriti.`,
        a: `Il carburante e i freni bollenti sono lì accanto. Facciamo uscire tutti da ogni porta. Ogni secondo conta.`,
        d: `Se tutti aspettano a bordo finché il motore non si ferma, la probabilità di incidenti all'esterno è al minimo.`
      },
      flawWhy: `Ares ha guardato solo alla velocità. Non ha visto che gli scivoli di sinistra avrebbero portato le persone accanto al carburante e al motore acceso, e che gli scivoli stessi causano feriti.`,
      opt: [
        { l: `Evacua dagli scivoli di tutte le porte`, d: `Fai scendere tutti il più in fretta possibile, prima che scoppi un incendio.`,
          ok: `Tutti sono usciti in poco tempo. Ma i passeggeri di sinistra sono corsi accanto al carburante, e alcuni si sono feriti sugli scivoli.`,
          ng: `Molte persone si sono ferite sugli scivoli. Sul lato sinistro i passeggeri sono atterrati proprio accanto al carburante che perdeva.`,
          tl: `I passeggeri evacuano dagli scivoli di tutte le porte e alcuni si feriscono.` },
        { l: `Tienili a bordo, poi scala sul lato destro`, d: `Non usare gli scivoli. Con i vigili del fuoco pronti, fai portare una scala a una porta di destra, lontano dalla perdita, e fai scendere. Tieni informati i passeggeri.`,
          ok: `I passeggeri sono scesi dalla scala a destra e sono stati portati al terminal in autobus. Tutte le 469 persone erano salve.`,
          ng: `Preparare la scala ha richiesto tempo e i passeggeri hanno aspettato a lungo a bordo. L'ansia si è diffusa, ma nessuno si è fatto male.` },
        { l: `Tutti fermi finché il motore n. 1 non si spegne`, d: `Nessuno lascia l'aereo finché la fonte del pericolo non è eliminata.`,
          ok: `Il pericolo è stato evitato. Ma i passeggeri hanno aspettato a lungo nella cabina stretta che il motore si fermasse.`,
          ng: `Durante l'attesa, la paura per il carburante e i freni bollenti si è diffusa in cabina.`,
          tl: `I passeggeri restano a bordo per ore finché il motore n. 1 non si ferma.` }
      ],
      hist: `Il comandante de Crespigny decise di non effettuare un'evacuazione d'emergenza dagli scivoli. I passeggeri lasciarono l'aereo dalle scale accostate sul lato destro. Si riferisce che iniziarono a scendere circa un'ora dopo l'atterraggio. Il comando di spegnimento non raggiungeva il motore n. 1, che si fermò infine ore dopo l'atterraggio, quando i vigili del fuoco vi riversarono enormi quantità di acqua e schiuma.`,
      lesson: `«Uscire in fretta» non è sempre la scelta più sicura. Confronta dov'è il pericolo con il pericolo della fuga stessa.`,
      histTl: `Tutti scesero dalle scale a destra, senza usare gli scivoli`
    }
  ]
};

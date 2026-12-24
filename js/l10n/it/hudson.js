window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: `Miracolo sull'Hudson`,
  sub: `208 secondi all'impatto`,
  year: `Gennaio 2009`,
  place: `Cabina di pilotaggio del volo US Airways 1549`,
  role: `Comandante`,
  roleNote: `Al posto del comandante Chesley «Sully» Sullenberger`,
  meters: [`Margine di quota e velocità`, `Controllo dell'aereo`, `Sopravvivenza di passeggeri ed equipaggio`],
  intro: [
    `15 gennaio 2009, ore 15:25. Aeroporto LaGuardia, New York.`,
    `Il volo US Airways 1549, un Airbus A320, è decollato diretto a Charlotte, in Carolina del Nord.`,
    `Il comandante è Chesley Sullenberger. Il primo ufficiale è Jeffrey Skiles. A bordo ci sono 155 persone.`,
    `Sei sul sedile del comandante. In questo scenario hai solo 30 secondi per ogni decisione.`
  ],
  endings: [
    { title: `Miracolo sull'Hudson`, text: `Tutte le 155 persone sono state tratte in salvo dal fiume gelido. 208 secondi di decisioni le hanno tenute tutte in vita.` },
    { title: `Sopravvissuti, ma...`, text: `Molte persone sono state salvate. Ma non tutte.` },
    { title: `La fine dei 208 secondi`, text: `L'aereo non ha mai raggiunto un luogo dove poter scendere in sicurezza.` }
  ],
  epilogue: `Nella storia, tutti i 155 passeggeri e membri dell'equipaggio del volo 1549 sopravvissero. Tra la perdita dei motori e l'ammaraggio passarono circa 208 secondi. L'ente statunitense per la sicurezza dei trasporti (NTSB) attribuì la salvezza di tutti alle decisioni e al lavoro di squadra di comandante e primo ufficiale, al lavoro degli assistenti di volo e alla rapidità dei soccorsi.`,
  turns: [
    {
      clock: `Ore 15:27:11`, title: `Impatto con uccelli`,
      sit: `Circa due minuti dopo il decollo, a circa 850 m (2.800 piedi), l'aereo finisce in uno stormo di oche canadesi. Dopo un tonfo sordo, entrambi i motori perdono spinta. In cabina si diffonde odore di bruciato. Ai comandi c'è il primo ufficiale Skiles.`,
      rep: [
        { f: `Strumenti motore`, t: `Entrambi i motori stanno perdendo giri rapidamente. La spinta è quasi nulla.` },
        { f: `Checklist`, t: `La checklist per l'avaria di entrambi i motori è di tre pagine. Presuppone che l'avaria avvenga ad alta quota.` },
        { f: `Alcuni strumenti motore`, t: `I motori girano ancora. Una riaccensione potrebbe restituire spinta.`, why: `I motori avevano ingerito molti uccelli ed erano danneggiati all'interno. Giravano solo per effetto del flusso d'aria. I tentativi di riaccensione fallirono.` }
      ],
      inv: `Hai controllato il suono e le vibrazioni dei motori. Stanno solo girando a mulinello nel flusso d'aria. Non producono alcuna spinta.`,
      adv: {
        c: `Rispetta i ruoli previsti dalla procedura. Lascia che continui a pilotare lui. Tu, comandante, occupati della checklist.`,
        a: `Sei tu, comandante, ad avere la visuale migliore del terreno. Prendi subito i comandi.`,
        d: `Ripristinare la spinta risolve ogni problema. La riaccensione ha la massima priorità.`
      },
      flawWhy: `Laplace è partito da una logica corretta: «Se torna la spinta, il problema è risolto». Ma non ha mai verificato se la riaccensione fosse davvero possibile.`,
      opt: [
        { l: `Prendi i comandi e avvia subito l'APU`, d: `«I miei comandi.» Avvia l'unità di potenza ausiliaria (APU) senza aspettare la checklist, per assicurare corrente e comandi di volo. Lascia la checklist al primo ufficiale.`,
          ok: `L'APU si è avviata, assicurando l'alimentazione di riserva e i comandi di volo. L'aereo è saldamente nelle tue mani.`,
          ng: `Il passaggio dei comandi è costato qualche secondo. Ma il controllo dell'aereo è mantenuto.` },
        { l: `Lascia pilotare lui e leggi tu la checklist`, d: `Mantieni la divisione dei ruoli per cui vi siete addestrati.`,
          ok: `La procedura è andata come da manuale. Ma la lunga checklist sta divorando il tempo.`,
          ng: `A metà checklist la quota continua a scendere.`,
          tl: `I ruoli restano invariati e la checklist viene prima. Si perde il margine di quota` },
        { l: `Punta tutto sulla riaccensione dei motori`, d: `Se torna la spinta, puoi rientrare all'aeroporto.`,
          ok: `La riaccensione è fallita. Ma sei passato in fretta alla decisione successiva.`,
          ng: `Dopo ripetuti tentativi di riaccensione, l'aereo è sceso sotto i 300 m (1.000 piedi).`,
          tl: `Fissato sulla riaccensione dei motori, l'equipaggio perde quota` }
      ],
      hist: `Il comandante Sullenberger disse «My aircraft» («I miei comandi») e prese subito il controllo. Avviò l'unità di potenza ausiliaria (APU) senza aspettare la checklist. In seguito questa mossa fu giudicata decisiva per mantenere il controllo dell'aereo.`,
      lesson: `Le procedure sono scritte per le situazioni che prevedono. Quando si va oltre, bisogna tornare allo scopo della procedura ed essere disposti a cambiarne l'ordine.`,
      histTl: `Il comandante prende i comandi e avvia subito l'APU`
    },
    {
      clock: `Ore 15:28:05`, title: `Dove atterrare?`,
      sit: `Il controllore chiede: «Riuscite a tornare a LaGuardia, pista 13?». Siete a circa 500 m (1.600 piedi) e continuate a scendere. Sotto di voi ci sono i grattacieli di Manhattan e il fiume Hudson. Sul lato del New Jersey c'è l'aeroporto di Teterboro.`,
      rep: [
        { f: `Controllore di volo`, t: `La pista 13 di LaGuardia è disponibile. È disponibile anche la pista 1 di Teterboro.` },
        { f: `Gli occhi del comandante`, t: `LaGuardia sale nel parabrezza. È il segno che non avete abbastanza quota.` },
        { f: `Sistema di gestione del volo`, t: `Con la quota e la velocità attuali, i numeri dicono che potete tornare a LaGuardia.`, why: `Nelle simulazioni dopo l'incidente, i piloti riuscivano a raggiungere un aeroporto solo se invertivano la rotta nell'istante in cui i motori si fermavano. Aggiungendo il tempo per capire la situazione (circa 35 secondi), tutti i tentativi fallivano.` }
      ],
      inv: `Hai controllato come appare l'aeroporto dal finestrino. La pista continua a salire nel parabrezza. Non ci arriverete.`,
      adv: {
        c: `Non possiamo rischiare di schiantarci sulla città. Nel fiume, almeno, non coinvolgeremo nessuno a terra.`,
        a: `Una pista ci dà le migliori probabilità di sopravvivenza. Torniamo indietro.`,
        d: `Secondo il sistema di gestione del volo, il rientro a LaGuardia è possibile.`
      },
      flawWhy: `Il calcolo di Laplace presumeva che decidere non richiedesse alcun tempo. Ha lasciato fuori le decine di secondi che servono a un essere umano per capire la situazione.`,
      opt: [
        { l: `Torna a LaGuardia`, d: `Su una pista puoi fermarti nel modo più sicuro.`,
          ok: `Sei scivolato sul finale della pista senza alcun margine. È stato un miracolo.`,
          ng: `Quota insufficiente. Prima della pista ci sono case e un'autostrada.`,
          tl: `Si tenta il rientro a LaGuardia. L'aereo resta senza quota prima della pista, sopra la città` },
        { l: `Dirigiti verso Teterboro`, d: `Vira verso l'aeroporto sul lato del New Jersey.`,
          ok: `Per una sorta di miracolo, hai raggiunto la pista.`,
          ng: `I quartieri abitati si estendono fino a Teterboro. Quota insufficiente.`,
          tl: `L'aereo punta su Teterboro e resta senza quota sopra le case` },
        { l: `Ammara nell'Hudson`, d: `«We're gonna be in the Hudson» («Finiremo nell'Hudson»). Invece di scommettere su una pista irraggiungibile, scegli un posto dove puoi arrivare di sicuro.`,
          ok: `Hai puntato il muso a sud. Davanti a te si apre il grigio fiume Hudson.`,
          ng: `Hai scelto l'acqua, ma è difficile valutare l'altezza sul fiume.` }
      ],
      hist: `Il comandante disse al controllore «We're unable» («Non possiamo») e poi «We're gonna be in the Hudson» («Finiremo nell'Hudson»). Nelle simulazioni per l'indagine dell'NTSB, i piloti riuscivano a raggiungere un aeroporto solo se invertivano la rotta nell'istante in cui i motori si fermavano. Aggiungendo circa 35 secondi per decidere, tutti i tentativi fallivano.`,
      lesson: `Ciò che è possibile sulla carta richiede comunque, nella realtà, il tempo di reazione umano. Distingui il «successo in condizioni ideali» dal «successo nelle condizioni in cui mi trovo ora».`,
      histTl: `«We're gonna be in the Hudson»`
    },
    {
      clock: `Ore 15:29`, title: `Una parola alla cabina`,
      sit: `Circa 90 secondi all'impatto. I passeggeri non sanno cosa sta succedendo. Gli assistenti di volo aspettano le istruzioni del comandante. C'è pochissimo tempo per dire qualcosa.`,
      rep: [
        { f: `Primo ufficiale`, t: `Non c'è tempo di arrivare alla checklist di ammaraggio.` },
        { f: `Assistenti di volo`, t: `Possiamo dare i comandi di protezione nella forma breve per cui siamo addestrati.` },
        { f: `Una voce nella tua testa`, t: `Se spieghi le cose nei dettagli, i passeggeri si calmeranno.`, why: `Sotto stress estremo, le spiegazioni lunghe non passano. Comandi brevi e concreti fanno agire passeggeri ed equipaggio in modo molto più affidabile.` }
      ],
      inv: `Hai ripensato all'addestramento degli assistenti di volo. Basta un solo comando perché comincino a far assumere ai passeggeri la posizione di protezione.`,
      adv: {
        c: `I passeggeri hanno il diritto di sapere. Spiega con cura la situazione e rassicurali.`,
        a: `Ogni secondo deve andare al pilotaggio. Salta l'annuncio.`,
        d: `Un comando per cui ci si è addestrati ottiene la massima azione con il minimo di parole.`
      },
      flawWhy: `La preoccupazione di Minerva è giusta. Ma in una situazione estrema una lunga spiegazione non passa, e toglie tempo al pilotaggio.`,
      opt: [
        { l: `Di' solo «Brace for impact»`, d: `«Parla il comandante. Prepararsi all'impatto.» Non dire altro.`,
          ok: `Gli assistenti di volo ripetono in coro il comando: «Testa giù! Restate giù!»`,
          ng: `Alcuni passeggeri sono andati nel panico, ma hanno assunto la posizione quando l'equipaggio ha gridato i comandi.` },
        { l: `Spiega la situazione nei dettagli`, d: `Di' che i motori sono in avaria e che ammarerai nel fiume.`,
          ok: `I passeggeri hanno capito. Ma mentre parlavi, la concentrazione sul pilotaggio è calata.`,
          ng: `La spiegazione si è dilungata, e il dialogo con il primo ufficiale si è interrotto.`,
          tl: `Un annuncio in cabina spiega la situazione, e la concentrazione sul pilotaggio cala` },
        { l: `Non dire nulla e pensa a volare`, d: `Usa ogni secondo per pilotare.`,
          ok: `Gli assistenti di volo hanno intuito che qualcosa non andava e hanno fatto mettere i passeggeri in posizione di propria iniziativa.`,
          ng: `La maggior parte dei passeggeri subirà l'impatto senza essersi preparata.`,
          tl: `Nessun annuncio. La maggior parte dei passeggeri non è pronta all'impatto` }
      ],
      hist: `Il comandante disse soltanto: «This is the captain. Brace for impact» («Parla il comandante. Prepararsi all'impatto»). Gli assistenti di volo cominciarono subito a ripetere: «Heads down, stay down» («Testa giù, restate giù»).`,
      lesson: `In una situazione estrema, tieni i messaggi brevi, concreti e direttamente legati all'azione.`,
      histTl: `«Parla il comandante. Prepararsi all'impatto.»`
    },
    {
      clock: `Ore 15:30`, title: `Assetto di ammaraggio`,
      sit: `Il fiume si avvicina di corsa. Devi scegliere velocità e assetto. Troppo veloce, e l'aereo si spezza. Troppo lento, e va in stallo e precipita. Se le ali sono inclinate, una toccherà l'acqua per prima e l'aereo si capovolgerà.`,
      rep: [
        { f: `Primo ufficiale`, t: `I flap sono estesi. Sto chiamando la velocità.` },
        { f: `Dati di addestramento`, t: `Quasi non esistono casi di aerei di linea ammarati con successo.` },
        { f: `Il tuo istinto`, t: `Abbassa il muso per guadagnare velocità e l'aereo sarà più stabile.`, why: `Toccare l'acqua con il muso basso può farlo sprofondare e spezzare l'aereo. L'ideale era: ali livellate, muso leggermente alzato, alla velocità più bassa che evita lo stallo.` }
      ],
      inv: `Hai controllato la velocità e l'assetto che il primo ufficiale sta chiamando. C'è ancora un certo margine sopra lo stallo.`,
      adv: {
        c: `Ali livellate. Muso un po' alto, e il più lentamente possibile.`,
        a: `Prima di tutto dobbiamo evitare lo stallo. Mantieni la velocità.`,
        d: `Un assetto livellato unito alla velocità minima riduce al minimo i danni all'aereo al momento del contatto.`
      },
      flawWhy: ``,
      opt: [
        { l: `Ali livellate, muso un po' alto, velocità minima`, d: `Tocca l'acqua livellato e il più lentamente possibile senza stallare.`,
          ok: `Alle 15:31 l'aereo è scivolato sull'acqua. È rimasto intero e galleggia.`,
          ng: `L'impatto ha danneggiato la parte posteriore e l'acqua ha cominciato a entrare. Ma galleggia ancora.` },
        { l: `Abbassa il muso e mantieni la velocità`, d: `Fai di tutto per evitare lo stallo.`,
          ok: `L'aereo ha colpito l'acqua con uno scossone violento. È molto danneggiato, ma galleggia.`,
          ng: `Il muso si è piantato nell'acqua, e la parte anteriore dell'aereo si è gravemente spezzata.`,
          tl: `L'aereo colpisce l'acqua troppo veloce e subisce gravi danni` },
        { l: `Tocca prima con un'ala per rallentare`, d: `Usa la resistenza dell'ala per smaltire velocità.`,
          ok: `L'aereo ha girato su se stesso con violenza, ma per miracolo è rimasto a galla.`,
          ng: `Nell'istante in cui un'ala ha toccato l'acqua, l'aereo si è capovolto e spezzato.`,
          tl: `Un'ala tocca l'acqua per prima, e l'aereo si capovolge` }
      ],
      hist: `Il comandante tenne le ali livellate, alzò leggermente il muso e toccò l'acqua alla velocità più bassa che evitava lo stallo. Erano le 15:31, circa 208 secondi dopo l'avaria dei motori.`,
      lesson: `Quando due pericoli (stallo e impatto) tirano in direzioni opposte, non ridurne al minimo uno solo. Cerca il punto in cui entrambi restano entro i limiti.`,
      histTl: `Ammaraggio sul fiume Hudson`
    },
    {
      clock: `Ore 15:31`, title: `L'aereo imbarca acqua`,
      sit: `L'aereo galleggia. Ma dalla parte posteriore ha cominciato a entrare acqua. L'Hudson d'inverno è a circa 2 °C (36 °F) e l'aria è sotto zero. Vedi un traghetto per pendolari che viene verso di voi.`,
      rep: [
        { f: `Assistenti di volo`, t: `L'evacuazione è iniziata dalle porte anteriori e dalle uscite sulle ali.` },
        { f: `Coda della cabina`, t: `L'acqua entra intorno alle porte posteriori.` },
        { f: `Un passeggero`, t: `Se apriamo le porte posteriori, usciremo tutti più in fretta.`, why: `Le porte posteriori erano vicine alla linea di galleggiamento. Aprirle avrebbe fatto entrare un fiume d'acqua. In effetti una fu aperta parzialmente, e l'acqua entrò più in fretta.` }
      ],
      inv: `Hai controllato la coda della cabina. Il bordo inferiore delle porte posteriori è vicino alla linea di galleggiamento. Aprendole, l'allagamento accelererà di colpo.`,
      adv: {
        c: `Assicurarsi che siano usciti tutti è responsabilità del comandante.`,
        a: `Più uscite significano un'evacuazione più rapida. Apriamole tutte.`,
        d: `Dirigere le imbarcazioni di soccorso aumenta più di ogni altra cosa la sopravvivenza complessiva. Il posto del comandante è fuori.`
      },
      flawWhy: `Ares ha calcolato il tempo di evacuazione solo in base al numero di uscite. Gli è sfuggito che le porte posteriori erano vicine alla linea di galleggiamento e che aprirle avrebbe accelerato l'allagamento.`,
      opt: [
        { l: `Evacua davanti e dalle ali. Controlla la cabina`, d: `Tieni chiuse le porte posteriori. Verifica con i tuoi occhi che siano usciti tutti, poi lascia l'aereo per ultimo.`,
          ok: `Il comandante ha percorso due volte la cabina allagata per assicurarsi che non fosse rimasto nessuno, poi ha lasciato l'aereo per ultimo. Tutti i 155 passeggeri e membri dell'equipaggio sono stati salvati.`,
          ng: `Alcune persone hanno sofferto di ipotermia. Ma sono state salvate tutte.` },
        { l: `Esci per primo e dirigi i soccorsi`, d: `Prendi il comando dell'intera scena dall'esterno.`,
          ok: `I soccorsi sono andati bene. Ma nessuno ha fatto un ultimo controllo che fossero usciti tutti.`,
          ng: `Un passeggero che non riusciva a muoversi è rimasto in fondo alla cabina.`,
          tl: `Il comandante esce per primo e nessuno fa un ultimo controllo della cabina` },
        { l: `Apri anche le porte posteriori e fai presto`, d: `Più uscite, così tutti escono anche un solo secondo prima.`,
          ok: `L'evacuazione è stata più rapida, ma lo è stato anche l'allagamento.`,
          ng: `L'acqua è irrotta dalle porte posteriori, e il fondo della cabina si è riempito fino all'altezza del petto.`,
          tl: `Si aprono le porte posteriori e la cabina si allaga rapidamente` }
      ],
      hist: `Il comandante fece evacuare dalle porte anteriori e dalle ali. Percorse due volte la cabina allagata per assicurarsi che non fosse rimasto nessuno, poi lasciò l'aereo per ultimo. Un passeggero aprì parzialmente una porta posteriore, accelerando l'allagamento. Traghetti e altre imbarcazioni accorsero uno dopo l'altro, e tutte le 155 persone furono salvate.`,
      lesson: `Non abbassare la guardia all'ultimo passo di una crisi. La tua responsabilità dura finché non hai verificato che tutti sono al sicuro.`,
      histTl: `Salvati tutti i 155. Il «miracolo sull'Hudson»`
    }
  ]
};

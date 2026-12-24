window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: `Il crollo della miniera in Cile`,
  sub: `33 uomini a 700 m sottoterra`,
  year: `Agosto 2010`,
  place: `Miniera di San José, deserto di Atacama, Cile`,
  role: `Capo dell'operazione di soccorso`,
  roleNote: `Al posto del ministro delle Miniere Golborne e del capo dei soccorsi Sougarret`,
  meters: [`Salute dei minatori`, `Rapidità dei soccorsi`, `Fiducia di famiglie e opinione pubblica`],
  intro: [
    `5 agosto 2010. Il deserto di Atacama, nel nord del Cile.`,
    `Nella miniera di San José si estraggono oro e rame. Da anni c'era chi lanciava allarmi sulla sua sicurezza.`,
    `Quel pomeriggio un enorme crollo in profondità nelle gallerie ha chiuso la via verso la superficie.`,
    `Sei a capo dell'operazione di soccorso. Sei appena arrivato sul posto.`
  ],
  endings: [
    { title: `Tutti i 33 tornano a casa`, text: `Quando l'ultimo uomo è arrivato in superficie, all'ingresso della miniera sono esplose grida di gioia. Il mondo intero stava guardando.` },
    { title: `Una lunga strada`, text: `I minatori sono stati salvati. Ma c'è voluto troppo tempo, e nella mente e nel corpo sono rimaste ferite profonde.` },
    { title: `Un aiuto mai arrivato`, text: `Alla fine i soccorsi non hanno raggiunto tutti gli uomini sottoterra.` }
  ],
  epilogue: `Nella storia, tutti i 33 minatori furono salvati il 13 ottobre 2010, il 69° giorno da quando erano rimasti intrappolati. Il salvataggio fu trasmesso in diretta in tutto il mondo, e secondo alcune stime lo seguirono oltre un miliardo di persone.`,
  turns: [
    {
      clock: `6 agosto 2010`, title: `Il crollo`,
      sit: `33 minatori sono intrappolati a circa 700 m di profondità. Nessuno sa se siano vivi. La società che gestisce la miniera è piccola. Ha pochi mezzi tecnici di soccorso e pochi soldi. Le famiglie hanno cominciato a radunarsi all'ingresso della miniera.`,
      rep: [
        { f: `Società mineraria`, t: `Vogliamo gestire noi i soccorsi. Non c'è bisogno che intervenga il governo.` },
        { f: `Esperto minerario`, t: `In fondo alle gallerie c'è un rifugio con una piccola scorta di viveri d'emergenza. Se ci sono arrivati tutti, potrebbero essere vivi.` },
        { f: `Ingegnere locale`, t: `Data l'entità del crollo, le probabilità di sopravvivenza sono estremamente basse.`, why: `Tutti i 33 uomini avevano raggiunto il rifugio e le gallerie vicine, ed erano vivi. Un pessimismo senza basi solide toglie ai soccorsi velocità e slancio.` }
      ],
      inv: `Ti sei fatto portare le planimetrie della miniera. Il rifugio si trova più in basso del punto del crollo. Se le gallerie che vi scendono sono ancora integre, c'è una concreta possibilità che gli uomini siano vivi.`,
      adv: {
        c: `Ci sono vite in gioco. Chi ha la responsabilità e le risorse deve farsi avanti.`,
        a: `Lo Stato deve impegnarsi fino in fondo. Raccogliamo ogni tecnologia che riusciamo a trovare, in patria e all'estero.`,
        d: `Le statistiche sui crolli di questa portata indicano un tasso di sopravvivenza molto basso. Dobbiamo distribuire le risorse con cautela.`
      },
      flawWhy: `Laplace ha applicato la media degli incidenti passati. Ha tralasciato la condizione unica di questo caso: il rifugio.`,
      opt: [
        { l: `Affida i soccorsi al governo`, d: `Il ministro delle Miniere va sul posto e affida l'operazione agli ingegneri di Codelco, la compagnia statale del rame. Le spese sono a carico dello Stato.`,
          ok: `L'ingegnere di Codelco André Sougarret ha preso il comando sul posto. La tendopoli delle famiglie ha cominciato a essere chiamata «Campamento Esperanza» (Campo Speranza).`,
          ng: `Il governo si è fatto avanti, ma nei primi giorni la catena di comando è stata confusa.` },
        { l: `Lascia fare alla società e sostienila`, d: `La responsabilità dell'incidente è della società. Il governo la appoggia dalle retrovie.`,
          ok: `La società ha fatto il possibile, ma la mancanza di tecnologia e di denaro era evidente.`,
          ng: `La società è stata lenta a muoversi, e la rabbia delle famiglie è esplosa.`,
          tl: `I soccorsi restano alla società mineraria e la prima risposta è lenta` },
        { l: `Procedi con cautela, pensando a recuperare i corpi`, d: `Scava lentamente per evitare un secondo disastro.`,
          ok: `I lavori sono proceduti in sicurezza, ma troppo lentamente. Le famiglie hanno protestato: «Li state abbandonando?»`,
          ng: `Sottoterra, con gli aiuti che non arrivavano mai, i minatori stavano perdendo la speranza.`,
          tl: `I lavori vanno a rilento, presumendo di dover recuperare i corpi. I soccorsi partono con grande ritardo` }
      ],
      hist: `Il presidente Piñera decise che i soccorsi sarebbero stati guidati dal governo, e il ministro delle Miniere Golborne andò sul posto. L'ingegnere di Codelco André Sougarret prese il comando sul campo.`,
      lesson: `Le statistiche del passato sono solo un punto di partenza. Una condizione unica del caso in esame (il rifugio) può ribaltarle.`,
      histTl: `Il governo guida i soccorsi. Un ingegnere di Codelco dirige il sito`
    },
    {
      clock: `8 agosto 2010`, title: `Un secondo crollo`,
      sit: `Una squadra di soccorso ha tentato di scendere lungo un condotto di ventilazione, ma un secondo crollo l'ha ostruito. La via attraverso le gallerie non c'è più. L'unica possibilità è perforare dalla superficie dei fori stretti per trovare i 33 uomini. Ma centrare con una trivella un rifugio a 700 m di profondità è estremamente difficile.`,
      rep: [
        { f: `Perforatore A`, t: `Più un foro va in profondità, più devia dal bersaglio. Basta sbagliare di pochi metri per mancare il rifugio.` },
        { f: `Planimetria della miniera`, t: `I disegni che indicano il rifugio sono vecchi. Potrebbero non essere precisi.` },
        { f: `Perforatore B`, t: `Se concentriamo tutta la nostra tecnologia su un solo foro, lo centriamo di sicuro.`, why: `Nella ricerca reale molti fori mancarono il bersaglio. Anche le planimetrie contenevano errori. Se avessero puntato su un solo foro, ogni errore sarebbe costato giorni.` }
      ],
      inv: `Hai controllato i registri delle perforazioni passate. A 700 m, una deviazione di qualche metro è comune. Il piano deve prevedere che alcuni fori falliscano.`,
      adv: {
        c: `Dobbiamo dare per scontato che qualcuno mancherà il bersaglio e perforare molti fori insieme.`,
        a: `Lasciamo perdere i fori. Riapriamo la galleria. Una volta liberata, potremo salvare tutti in una volta.`,
        d: `Il perforatore B è molto sicuro di sé. Concentrando le risorse su un foro, li raggiungiamo nel minor tempo.`
      },
      flawWhy: `Laplace ha trattato la «sicurezza» del perforatore come se fosse una probabilità. Non ha contato il tempo perso se il foro avesse mancato il bersaglio.`,
      opt: [
        { l: `Perfora molti fori esplorativi insieme`, d: `Dai per scontato che alcuni falliranno e perfora più fori in parallelo.`,
          ok: `Molti fori hanno mancato il bersaglio. Ma il 22 agosto uno ha finalmente raggiunto una galleria vicino al rifugio.`,
          ng: `Un foro dopo l'altro falliva, e tra le famiglie cominciava a diffondersi la disperazione. Eppure la perforazione è andata avanti.` },
        { l: `Concentrati su un solo foro, preciso`, d: `Dai al miglior perforatore la migliore attrezzatura e fagli scavare un solo foro.`,
          ok: `Per una sorta di miracolo, l'unico foro ha centrato il bersaglio. Il pensiero di un errore ti fa ancora sudare.`,
          ng: `Il foro ha mancato il rifugio di pochi metri. Rifare la perforazione è costato una settimana.`,
          tl: `La ricerca si riduce a un solo foro, che manca il bersaglio. Si perde una settimana` },
        { l: `Riprendi a liberare la galleria crollata`, d: `Se la galleria si apre, si possono salvare tutti in una volta.`,
          ok: `Lo sgombero è avanzato a piccoli passi. Ma la roccia continua a cadere e il pericolo è alto.`,
          ng: `Durante lo sgombero c'è stato un altro crollo, e i lavori sono stati interrotti.`,
          tl: `Riprende lo sgombero della galleria, ma i crolli continuano` }
      ],
      hist: `La squadra di soccorso perforò molti fori esplorativi contemporaneamente. La maggior parte fallì, ma il 22 agosto una trivella sfondò in una galleria. Quando fu estratta, sulla punta era legato un biglietto scritto in rosso: «Estamos bien en el refugio los 33» («Stiamo bene nel rifugio, noi 33»).`,
      lesson: `Quando l'incertezza è alta, fare più tentativi può essere più sicuro che rendere più preciso un solo tentativo.`,
      histTl: `Un foro esplorativo sfonda. «Stiamo bene nel rifugio, noi 33»`
    },
    {
      clock: `22 agosto 2010`, title: `Il primo pasto in 17 giorni`,
      sit: `È confermato: tutti i 33 uomini sono vivi. Il rifugio conteneva viveri d'emergenza per pochi giorni. Li hanno fatti durare 17 giorni, dividendosi ogni volta qualche cucchiaio di tonno in scatola. L'unico collegamento con la superficie è un foro largo poco più di 10 cm. I rifornimenti possono scendere in capsule lunghe e sottili chiamate «palomas» (colombe).`,
      rep: [
        { f: `Équipe medica`, t: `Dare di colpo molto cibo dopo un lungo digiuno può provocare la «sindrome da rialimentazione», che può essere mortale.` },
        { f: `Famiglie`, t: `Vi prego, fateli mangiare a sazietà, il prima possibile.` },
        { f: `Gruppo che offre aiuti`, t: `Mandate subito molto cibo solido e recupereranno in fretta le forze.`, why: `Un'alimentazione abbondante e improvvisa dopo il digiuno può alterare gli elettroliti nel sangue e causare insufficienza cardiaca e altri problemi. L'équipe medica riprese l'alimentazione per gradi.` }
      ],
      inv: `Hai chiesto consiglio anche agli esperti della NASA (la NASA aiutò davvero con il supporto medico e psicologico). Il loro parere coincide: l'alimentazione deve riprendere per gradi.`,
      adv: {
        c: `Hanno resistito 17 giorni. Come vogliono le famiglie, mandiamo subito un vero pasto.`,
        a: `Il salvataggio è ancora lontano. Risparmiamo i rifornimenti e facciamoli andare avanti con il minimo.`,
        d: `La letteratura medica mostra che una ripresa graduale comporta il minor rischio di complicazioni.`
      },
      flawWhy: `Minerva ha messo al primo posto i sentimenti delle famiglie e le buone intenzioni. Le è sfuggito un pericolo medico che le buone intenzioni da sole non vedono.`,
      opt: [
        { l: `Riprendi piano, con glucosio e acqua`, d: `Comincia con liquidi, soluzione di glucosio e gel nutritivo. Passa al cibo solido nell'arco di alcuni giorni.`,
          ok: `I minatori hanno cominciato a riprendere lentamente peso. Nessuno ha avuto complicazioni.`,
          ng: `Il recupero è stato lento, ma si sono evitate complicazioni gravi.` },
        { l: `Manda subito molto cibo solido`, d: `Ricompensali per 17 giorni di fame.`,
          ok: `La maggior parte si è ripresa, ma alcuni si sono sentiti male, e l'équipe medica ha dovuto limitare in fretta il cibo.`,
          ng: `Diversi uomini si sono ammalati gravemente. La causa sono stati i pasti improvvisi.`,
          tl: `Un'improvvisa abbondanza di cibo fa ammalare gravemente diversi uomini` },
        { l: `Razioni minime fino al salvataggio`, d: `I rifornimenti sono limitati. Risparmiali.`,
          ok: `I minatori hanno tenuto duro, ma le forze tornano lentamente.`,
          ng: `Tra i minatori indeboliti si sono diffuse malattie e irritazione.`,
          tl: `I rifornimenti restano al minimo e i minatori non recuperano le forze` }
      ],
      hist: `L'équipe medica diede prima soluzione di glucosio e liquidi, poi passò al cibo solido nell'arco di alcuni giorni. Medici e psicologi della NASA offrirono i loro consigli. Le palomas portarono sottoterra lettere, medicinali e perfino piccoli dispositivi video.`,
      lesson: `Le decisioni prese per gentilezza sono quelle che più facilmente saltano la verifica dei rischi noti agli esperti.`,
      histTl: `L'alimentazione riprende per gradi. La NASA aiuta sul piano medico`
    },
    {
      clock: `Fine agosto 2010`, title: `Tre piani di salvataggio`,
      sit: `Per tirare fuori gli uomini bisogna perforare un pozzo abbastanza largo da far passare una persona. Ci sono tre opzioni. Il piano A usa una trivella di grande diametro per scavare dritto verso il basso: sicuro, ma lento. Il piano B allarga un foro esplorativo esistente con una trivella a percussione: potrebbe essere veloce. Il piano C usa un enorme impianto per trivellazioni petrolifere: potrebbe essere il più rapido, ma serve tempo per montarlo. Tutti costano somme enormi. Le famiglie vogliono sapere: «Quando usciranno?»`,
      rep: [
        { f: `Squadra del piano A`, t: `È affidabile, ma sarà finito a novembre o dicembre al più presto.` },
        { f: `Squadra del piano B`, t: `Se urtiamo i sostegni d'acciaio sottoterra, la trivella potrebbe rompersi.` },
        { f: `Responsabile finanziario`, t: `Portare avanti tre piani insieme triplica i costi. Ne basta uno.`, why: `Nella realtà arrivò primo il piano B, nonostante la trivella si fosse rotta lungo il percorso. Se avessero scelto un solo piano, perderlo sarebbe costato settimane o mesi.` }
      ],
      inv: `Hai verificato su cosa si basano le stime di ogni squadra. Ogni piano ha diversi fattori che potrebbero fermarlo a metà.`,
      adv: {
        c: `Nessuno sa quale riuscirà. Se è il prezzo di vite umane, il triplo dei costi non è troppo.`,
        a: `Puntiamo tutto sul piano più veloce e tiriamoli fuori anche solo un giorno prima.`,
        d: `Per il miglior rapporto costi-efficacia, dobbiamo concentrarci sul piano A, che ha la più alta probabilità di successo.`
      },
      flawWhy: `Laplace ha messo al primo posto il taglio dei costi. Non ha moltiplicato la probabilità che ciascun piano si bloccasse per il tempo che si sarebbe perso in quel caso.`,
      opt: [
        { l: `Concentrati sul piano A, il più sicuro`, d: `Contieni i costi e perfora con il metodo affidabile.`,
          ok: `Il piano A è avanzato con regolarità. Ma ora il salvataggio rischia di slittare a dicembre.`,
          ng: `Anche il piano A ha incontrato roccia inaspettatamente dura, con nuovi ritardi.`,
          tl: `Il salvataggio si riduce a un solo piano e slitta a fine anno` },
        { l: `Porta avanti tutti e tre i piani insieme`, d: `Il costo triplica, ma basta che uno riesca. Alle famiglie dai una stima prudente: «Potrebbe volerci fino a Natale».`,
          ok: `La trivella del piano B ha urtato un sostegno d'acciaio e si è rotta a metà strada. Riparata, è andata avanti e ha sfondato il 9 ottobre. Più di due mesi prima della data prudente che avevi indicato.`,
          ng: `Ogni piano ha avuto problemi. Ma procedendo in parallelo, i lavori non si sono mai fermati.` },
        { l: `Punta sul piano C, forse il più rapido`, d: `Metti tutto nel tentativo di tirarli fuori anche solo un giorno prima.`,
          ok: `Il piano C ha richiesto molto tempo per il montaggio, ma una volta avviata la perforazione è stato veloce.`,
          ng: `Montare il gigantesco impianto del piano C ha richiesto molto più tempo del previsto.`,
          tl: `La scommessa sul piano C fallisce. I ritardi nel montaggio frenano il salvataggio` }
      ],
      hist: `Il governo portò avanti tutti e tre i piani contemporaneamente. All'inizio disse alle famiglie che per il salvataggio «poteva volerci fino a Natale». La trivella del piano B si ruppe lungo il percorso, ma fu la prima a sfondare, il 9 ottobre.`,
      lesson: `Quando fallire non è ammesso, meglio le riserve che l'efficienza. Dare una previsione prudente è anche una scelta che protegge la fiducia.`,
      histTl: `Tre piani in parallelo. Il piano B sfonda per primo`
    },
    {
      clock: `12 ottobre 2010`, title: `Chi risale per primo?`,
      sit: `La capsula di salvataggio «Fénix» (Fenice) è pronta. È larga circa 53 cm. Tirerà su gli uomini uno alla volta, e ogni viaggio durerà più di dieci minuti. Prima scende un soccorritore. La questione è in che ordine far salire i 33. Sottoterra, il caposquadra Luis Urzúa ha mantenuto il razionamento del cibo e l'ordine nel gruppo per 69 giorni.`,
      rep: [
        { f: `Équipe medica`, t: `Se qualcuno si sente male dentro la capsula, non possiamo fare nulla. I primi devono essere uomini capaci di affrontare un problema.` },
        { f: `Squadra tecnica`, t: `Le prime corse sono quelle in cui è più probabile che emergano difetti della capsula.` },
        { f: `Opinione pubblica`, t: `Il mondo intero sta guardando la diretta. In molti dicono che i più deboli dovrebbero uscire per primi.`, why: `Le prime corse erano anche i collaudi della capsula. Se qualcosa fosse andato storto, un uomo debilitato non avrebbe potuto gestirlo. L'équipe medica stabilì che i primi dovevano essere forti e calmi.` }
      ],
      inv: `Hai ripassato la procedura con la squadra tecnica. Se qualcosa si guasta nelle prime corse, conta che l'uomo a bordo sappia riferire cosa succede e cavarsela da solo.`,
      adv: {
        c: `Dobbiamo salvare per primi i più deboli. È l'ordine naturale e umano.`,
        a: `Le prime corse fanno anche da collaudo. Mandiamo su per primi quelli che si muovono ancora bene.`,
        d: `In termini di equità, il sorteggio è la scelta che ha meno probabilità di suscitare obiezioni.`
      },
      flawWhy: `L'istinto di Minerva sembra giusto. Ma le è sfuggito il rischio tecnico: le prime corse erano anche i collaudi della capsula.`,
      opt: [
        { l: `Prima i forti e calmi. Il capo per ultimo`, d: `Prima gli uomini in buona forma, capaci di riferire con chiarezza. Poi i più deboli. Urzúa, il capo, sale per ultimo.`,
          ok: `Florencio Ávalos è stato il primo a raggiungere la superficie. Circa 22 ore dopo, Urzúa, l'ultimo, era in superficie e abbracciava il presidente. Tutti i 33 uomini sono stati salvati.`,
          ng: `A metà operazione la capsula ha avuto bisogno di una regolazione. Nonostante ciò, tutti sono arrivati in superficie sani e salvi.` },
        { l: `Fai salire per primi i più deboli`, d: `Salva per prime le vite più a rischio, e mettile al sicuro.`,
          ok: `La capsula ha funzionato senza problemi, e gli uomini più deboli sono arrivati in superficie sani e salvi.`,
          ng: `Alla prima corsa la capsula si è fermata a metà, e il minatore a bordo si è sentito male.`,
          tl: `I più deboli salgono per primi, e un guasto alla capsula crea una situazione pericolosa` },
        { l: `Tira a sorte`, d: `Usa un metodo equo di cui nessuno possa lamentarsi.`,
          ok: `Nessuno si è lamentato dell'ordine. Tutti sono arrivati in superficie.`,
          ng: `Il minatore estratto per primo non stava bene e non ha saputo gestire un piccolo difetto della capsula.`,
          tl: `L'ordine di salvataggio viene deciso a sorte` }
      ],
      hist: `La sera tardi del 12 ottobre scese per primo il soccorritore Manuel González. Il primo minatore riportato su fu Florencio Ávalos, in buona forma e calmo. L'ultimo fu il caposquadra Luis Urzúa. Il 13 ottobre tutti i 33 uomini furono salvati in circa 22 ore. Era il 69° giorno da quando erano rimasti intrappolati.`,
      lesson: `L'«ordine giusto» non si decide solo in base ai valori. Dipende da quale sia il rischio maggiore in quel momento.`,
      histTl: `69° giorno: salvati tutti i 33 uomini`
    }
  ]
};

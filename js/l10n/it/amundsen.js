window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `La corsa al Polo Sud`,
  sub: `In slitta trainata dai cani fino al polo`,
  year: `Dal 1910 al 1912`,
  place: `Framheim, Baia delle Balene, barriera di Ross, Antartide`,
  role: `Capo della spedizione antartica`,
  roleNote: `Al posto di Roald Amundsen`,
  meters: [`Vite della squadra`, `Cani e provviste`, `Via per il polo`],
  intro: [
    `1909. Esploratori americani annunciano, uno dopo l'altro, di aver raggiunto il Polo Nord.`,
    `L'esploratore norvegese Amundsen si preparava a puntare al Polo Nord con la Fram, una nave avuta in prestito da Fridtjof Nansen.`,
    `Se il Polo Nord non può più essere un «primato», l'unico grande traguardo rimasto è il Polo Sud. Anche la spedizione britannica di Robert Falcon Scott sta per partire per raggiungerlo.`,
    `Sei il capo della spedizione. La Fram ha lasciato la Norvegia e fa rotta verso sud.`
  ],
  endings: [
    { title: `Al polo, e tutti a casa`, text: `Cinque uomini hanno raggiunto il Polo Sud e tutti sono tornati a Framheim. Una pianificazione accurata ha tenuto in vita le persone sul continente più freddo.` },
    { title: `Un arrivo pagato caro`, text: `Hai raggiunto il polo. Ma hai perso l'unità della squadra e gran parte delle provviste, e restano ricordi amari.` },
    { title: `Un sogno perso nel ghiaccio`, text: `La squadra non ha mai raggiunto il polo e non ha avuto altra scelta che tornare indietro nel gelo.` }
  ],
  epilogue: `Nella storia, Amundsen e quattro compagni raggiunsero il Polo Sud il 14 dicembre 1911, i primi esseri umani a riuscirci. Dopo un viaggio di circa tre mesi, tutti e cinque tornarono a Framheim il 25 gennaio 1912. La squadra di cinque uomini di Scott raggiunse il polo il 17 gennaio 1912 e trovò la bandiera e la tenda norvegesi. Tutti e cinque morirono sulla via del ritorno, e i loro corpi furono trovati nel novembre di quell'anno. Scott continuò a scrivere il suo diario fino agli ultimi giorni.`,
  turns: [
    {
      clock: `Settembre 1910, Madera`,
      title: `Rivelare la meta`,
      sit: `La Fram ha fatto scalo a Madera, nell'Atlantico. La maggior parte dell'equipaggio crede di essere diretta nell'Artico. Ma tu hai deciso in segreto di puntare al Polo Sud. Solo poche persone conoscono il piano. I fondi raccolti per una spedizione artica e la nave prestata da Nansen erano destinati all'Artico. In Antartide, la spedizione britannica di Scott è già più avanti nei preparativi.`,
      rep: [
        { f: `Comandante in seconda`, t: `Se continuiamo verso sud, prima o poi l'equipaggio lo capirà. Se continuiamo a nasconderlo, sul ghiaccio non potremo contare sulla sua fiducia.` },
        { f: `Un membro dell'equipaggio`, t: `Basta non dire niente a Scott. Se non lo sa, non si affretterà.`, why: `Inseguire lo stesso traguardo senza avvisare l'altra parte sarebbe stato poi denunciato come un colpo a tradimento. Che la Fram andasse a sud sarebbe comunque saltato fuori, prima o poi.` },
        { f: `Referente in Norvegia`, t: `Molti dei finanziatori credono che il piano riguardi l'Artico.` }
      ],
      inv: `Hai controllato i piani per rifornimenti e scali. Andare a sud significa fare scalo in porti australiani o neozelandesi, dove la notizia circolerà. Non c'è modo di tenerlo nascosto.`,
      adv: {
        c: `La nostra promessa ai finanziatori era l'Artico. Dovremmo avvisare prima la Norvegia e ottenere il permesso prima di proseguire.`,
        a: `Diciamolo subito a tutto l'equipaggio, e anche a Scott. Gareggiamo a viso aperto.`,
        d: `Meno riveliamo, più lentamente reagirà l'altra parte. Non avvisare Scott aumenta le nostre possibilità di arrivare primi.`
      },
      flawWhy: `Laplace ha calcolato solo quanto indietro sarebbe rimasto il rivale. Ha tralasciato l'onore e il sostegno che perderesti se in seguito venisse visto come un colpo a tradimento.`,
      opt: [
        { l: `Informa l'equipaggio e telegrafa a Scott`, d: `A Madera, di' a tutto l'equipaggio che andate in Antartide e che chi vuole andarsene può farlo. Invia a Scott un breve telegramma.`,
          ok: `Tutti i membri dell'equipaggio hanno accettato di andare in Antartide. Il telegramma diceva solo che la Fram procedeva verso l'Antartico. La gara ora è allo scoperto.`,
          ng: `L'equipaggio ha accettato, ma in patria il cambio di piano ha suscitato sorpresa e critiche.` },
        { l: `Prosegui senza avvisare Scott`, d: `Parla dell'Antartide solo all'equipaggio e tienilo nascosto al resto del mondo.`,
          ok: `Il piano è rimasto segreto mentre navigavate a sud. Ma ti preoccupa la reazione quando verrà fuori.`,
          ng: `Il piano è trapelato in un porto lungo la rotta. In Gran Bretagna si è levato il grido: «Colpo a tradimento».`,
          tl: `Punta sull'Antartide senza avvisare Scott. Verrà poi accusato di colpo a tradimento.` },
        { l: `Torna in Norvegia a chiedere il permesso`, d: `Spiega il cambio di piano ai finanziatori, ottieni il loro consenso e riparti.`,
          ok: `La maggior parte dei finanziatori ha accettato. Ma la partenza è slittata di un anno e hai perso un'intera estate antartica.`,
          ng: `La forte opposizione al cambio di piano ha portato al ritiro di parte dei fondi.`,
          tl: `Torna in patria a spiegare il cambio di piano. Il viaggio in Antartide slitta di un anno.` }
      ],
      hist: `A Madera, Amundsen disse all'equipaggio che andavano in Antartide. Si dice che tutti abbiano accettato. Inviò a Scott un breve telegramma: «Mi permetto di informarla che la Fram procede verso l'Antartico». Scott lo ricevette in Australia.`,
      lesson: `Essere onesti con un rivale protegge anche il tuo onore. Se qualcosa non può restare nascosto, sii tu a rivelarlo per primo.`,
      histTl: `Parlò dell'Antartide all'equipaggio e telegrafò a Scott`
    },
    {
      clock: `Gennaio 1911, Baia delle Balene`,
      title: `Cani o pony?`,
      sit: `La Fram ha raggiunto la Baia delle Balene, sulla barriera di Ross. Qui costruirete la base invernale, Framheim. Il polo dista oltre 1.300 km. Come trasporterete i carichi deciderà tutto. La nave ha portato circa 100 cani groenlandesi. Si riferisce che Scott intenda usare un misto di pony, motoslitte e cani, con gli uomini a trainare le slitte nell'ultimo tratto. Prima dell'inverno devi anche disporre depositi di viveri lungo la via per il polo.`,
      rep: [
        { f: `Conduttore dei cani`, t: `I cani percorrono lunghe distanze con poco cibo. Un cane che si indebolisce può anche diventare cibo per gli altri cani e per gli uomini.` },
        { f: `Un membro dell'equipaggio`, t: `I cani non reggono lunghe distanze sulla barriera di ghiaccio. I pony, come quelli dei britannici, trainano carichi più pesanti.`, why: `I pony sudano e soffrono nel freddo e nella neve. Anche il loro foraggio va trasportato. Nella spedizione al Passaggio a Nord-Ovest, Amundsen aveva imparato dai popoli dell'estremo nord a usare le slitte trainate dai cani.` },
        { f: `Rilevatore`, t: `Se segniamo ogni deposito con una fila di bandierine per diversi chilometri da entrambi i lati, lo troviamo anche se usciamo un po' di rotta.` }
      ],
      inv: `Hai ripreso in mano le annotazioni dell'Artico. I cani non si raffreddano sulla neve e hanno bisogno di poco cibo. I pony sono deboli nel freddo e nella neve alta.`,
      adv: {
        c: `Usare i cani come cibo è duro, ma serve a proteggere vite umane. Costruiamo il piano sui numeri.`,
        a: `Puntiamo sulla velocità con cani e sci. Dovremmo disporre depositi il più a sud possibile prima dell'inverno.`,
        d: `Per peso trainato a testa, i pony superano di gran lunga i cani. Con i pony si massimizza il carico.`
      },
      flawWhy: `Laplace ha confrontato solo il peso che un singolo animale può trainare. Ha tralasciato la resistenza al freddo e il peso del foraggio.`,
      opt: [
        { l: `Usa cani da slitta e sci, e mangia i cani`, d: `Trasporta i carichi con le slitte dei cani mentre gli uomini procedono sugli sci. Man mano che i carichi si alleggeriscono, riduci i cani e usali come cibo. Disponi i depositi prima dell'inverno.`,
          ok: `In autunno i depositi erano disposti dagli 80 agli 82 gradi sud. Le file di bandierine indicheranno la strada del ritorno.`,
          ng: `Diversi cani si sono indeboliti mentre disponevate i depositi. Anche così, i depositi sono al loro posto.` },
        { l: `Usa pony e motoslitte`, d: `Trasporta carichi pesanti in un colpo solo, con i cani di supporto.`,
          ok: `I pony hanno trainato carichi pesanti. Ma cominciano a indebolirsi nel freddo, e il peso del fieno si fa sentire.`,
          ng: `I pony si sono indeboliti uno dopo l'altro nel freddo e le motoslitte si sono guastate. I carichi sono rimasti sulla barriera di ghiaccio.`,
          tl: `Parte con pony e motoslitte. I pony cedono al freddo e i carichi non si muovono.` },
        { l: `Fai trainare le slitte agli uomini`, d: `Affidati alle vostre forze, non agli animali.`,
          ok: `La squadra è avanzata a poco a poco. Ma gli uomini sono molto logorati.`,
          ng: `Trainando slitte pesanti giorno dopo giorno, gli uomini sono quasi crollati per fame e congelamenti.`,
          tl: `Gli uomini trainano le slitte da sé e si logorano.` }
      ],
      hist: `Amundsen prevedeva di viaggiare con slitte trainate da cani e sugli sci. Fin dall'inizio contava di ridurre i cani man mano che i carichi si alleggerivano e di usarli come cibo. Prima dell'inverno dispose depositi dagli 80 agli 82 gradi sud e li segnò con file di bandierine.`,
      lesson: `Quando scegli gli strumenti, guarda cosa funziona nell'ambiente reale, non le prestazioni sulla carta. Il sapere di chi conosce la terra può battere i numeri.`,
      histTl: `Scelse cani e sci, e dispose depositi fino a 82 gradi sud`
    },
    {
      clock: `Inizio settembre 1911`,
      title: `È ora di partire`,
      sit: `Il lungo inverno sta finendo. La primavera antartica è appena iniziata, e in certi giorni la temperatura scende a circa meno 50 gradi Celsius. Non riesci a smettere di pensare alle motoslitte di Scott. Non vuoi farti battere. I cani hanno recuperato le forze durante l'inverno. Alcuni uomini dicono che è ancora troppo presto.`,
      rep: [
        { f: `Osservatore meteo`, t: `Negli ultimi giorni si è scaldato un po'. Ma a inizio primavera spesso torna all'improvviso il freddo.` },
        { f: `Un membro dell'equipaggio`, t: `Ora fa più caldo. La primavera è arrivata. Se partiamo subito, battiamo Scott di sicuro.`, why: `Il tepore era solo temporaneo. Pochi giorni dopo la partenza il freddo tornò, sotto i meno 50 gradi, e sia i cani sia gli uomini subirono congelamenti.` },
        { f: `Johansen`, t: `Né i cani né gli uomini vanno lontano con questo freddo. Dovremmo aspettare ancora un po'.` }
      ],
      inv: `Hai rivisto le registrazioni delle temperature dell'inverno. In molti anni, un periodo caldo in questa stagione è presto seguito da un freddo severo.`,
      adv: {
        c: `Non possiamo cambiare ciò che fa Scott. Possiamo cambiare quanto siamo pronti noi. Aspettiamo che il freddo si attenui.`,
        a: `Si sta scaldando. Dovremmo partire ora, prima che le motoslitte ci superino.`,
        d: `Invece di mandare tutti, è più efficiente mandare prima un piccolo gruppo a controllare il tempo.`
      },
      flawWhy: `Ares temeva solo di essere battuto da Scott. Ha scambiato un breve tepore per l'arrivo della primavera e ignorato il pericolo del ritorno del freddo.`,
      opt: [
        { l: `Parti subito con tutti gli otto uomini`, d: `Ora che fa più caldo, tutta la squadra punta al polo.`,
          ok: `Poco dopo la partenza il freddo è tornato. Cani e uomini hanno subito congelamenti, e avete lasciato i carichi al deposito degli 80 gradi tornando indietro.`,
          ng: `Diversi cani sono crollati nel freddo. Al ritorno la colonna si è spezzata e gli uomini sono arrivati alla base in gruppi sparsi.` },
        { l: `Aspetta che il freddo si attenui`, d: `Aspetta ottobre, quando la primavera è piena, e risparmia le forze di cani e uomini.`,
          ok: `In ottobre il freddo si è attenuato. Cani e uomini erano in ottima forma al momento di partire.`,
          ng: `Durante l'attesa, la preoccupazione per Scott ha innervosito la squadra. Anche così, tutto era pronto.`,
          tl: `Rinvia la partenza a ottobre e risparmia le forze di cani e uomini.` },
        { l: `Manda avanti un piccolo gruppo`, d: `Manda solo due o tre uomini al deposito per controllare il tempo e la neve.`,
          ok: `L'avanguardia è tornata, ma con congelamenti. Hanno imparato solo che faceva ancora troppo freddo.`,
          ng: `Il piccolo gruppo avanzato è rimasto bloccato dal freddo, e anche i soccorritori hanno subito congelamenti.`,
          tl: `Un piccolo gruppo avanzato resta bloccato dal freddo.` }
      ],
      hist: `Amundsen partì con otto uomini intorno all'8 settembre 1911. Ma in pochi giorni il freddo tornò, sotto i meno 50 gradi, e cani e uomini subirono congelamenti. La squadra lasciò i carichi al deposito degli 80 gradi e tornò indietro. Sulla via per la base la colonna si spezzò, e Johansen e Prestrud arrivarono molto dopo gli altri.`,
      lesson: `L'ansia per un rivale piega il tuo giudizio. Prima di guardare cosa fa l'altro, controlla se le tue condizioni sono pronte.`,
      histTl: `Partì troppo presto a settembre e tornò indietro per il freddo`
    },
    {
      clock: `Metà settembre 1911, Framheim`,
      title: `Contrasti nella squadra`,
      sit: `Il gruppo tornato indietro è arrivato alla base sparpagliato. Johansen è giunto per ultimo, riportando Prestrud congelato, ore dopo l'arrivo dei primi. Davanti a tutti, Johansen ha criticato duramente la partenza anticipata e la scelta del capo di andare avanti lasciando indietro i ritardatari. Johansen è un esploratore esperto, che ha viaggiato nell'Artico con Nansen. L'aria nella squadra è pesante.`,
      rep: [
        { f: `Un membro dell'equipaggio`, t: `Johansen ha ragione in parte. Ma se crolla l'autorità del capo, il viaggio al polo non starà in piedi.` },
        { f: `Ufficiale medico`, t: `Diversi uomini hanno congelamenti. Non possiamo ripartire finché non si sono ripresi tutti.` },
        { f: `Un altro membro dell'equipaggio`, t: `Se andiamo tutti e otto avremo molte braccia e saremo al sicuro. Ripartite con la squadra così com'è.`, why: `Più persone significano più cibo e più cani. Con i contrasti dentro la squadra, i giudizi nel freddo estremo non sarebbero più stati allineati.` }
      ],
      inv: `Hai ricalcolato il cibo e il numero di cani. La squadra diretta al polo avrebbe più margine se ridotta a circa cinque uomini.`,
      adv: {
        c: `Ammetti l'errore e parla anche con Johansen. Poi dividiamoci in una squadra polare e una di ricognizione.`,
        a: `Devi mostrare la tua autorità. Escludi Johansen dalla squadra polare e affidagli un altro compito.`,
        d: `Più uomini ci sono, più aiuto c'è in caso di incidente. Portarli tutti e otto è la scelta sicura.`
      },
      flawWhy: `Laplace ha visto una squadra più grande solo come «sicura». Ha tralasciato il cibo e i cani in più che richiedeva, e il pericolo di avanzare con il conflitto irrisolto.`,
      opt: [
        { l: `Ammetti l'errore, chiarisci e dividi la squadra`, d: `Ammetti che la partenza anticipata è stata un tuo errore. Ascolta anche Johansen, poi riduci a cinque la squadra polare e manda gli altri a esplorare le terre a est.`,
          ok: `La squadra si è divisa, ma con poco rancore. Il gruppo di ricognizione è partito fiero della propria missione.`,
          ng: `I colloqui si sono trascinati, ma alla fine tutti hanno accettato il nuovo piano.`,
          tl: `Il capo ammette l'errore e la squadra si riorganizza dopo un confronto franco.` },
        { l: `Escludi Johansen e punta al polo in cinque`, d: `Togli Johansen dalla squadra polare e mandalo con Prestrud e altri a esplorare le terre a est. Cinque uomini andranno al polo.`,
          ok: `Ridotta a cinque, la squadra polare si è mossa più leggera. Ma Johansen è rimasto profondamente ferito.`,
          ng: `La squadra si è divisa, ma alla base è rimasto un clima pesante.` },
        { l: `Riparti con tutti gli otto`, d: `Lascia stare il conflitto e punta di nuovo al polo con tutti.`,
          ok: `La squadra è ripartita. Ma a ogni decisione il capo e Johansen erano in disaccordo.`,
          ng: `Lungo la strada le opinioni si sono divise e la squadra ha esitato. Anche cibo e cani si sono consumati più in fretta.`,
          tl: `Riparte in otto con un conflitto aperto. Cibo e cani si consumano più in fretta.` }
      ],
      hist: `Amundsen escluse Johansen dalla squadra polare. Johansen fu mandato con Prestrud e Stubberud a esplorare la Terra di re Edoardo VII a est. Cinque uomini sarebbero andati al polo. Si dice che questo trattamento abbia lasciato un rancore duraturo tra Johansen e Amundsen.`,
      lesson: `Il vero valore di un capo si vede soprattutto quando viene criticato. Ammettere un errore e ricompattare la squadra è più forte, a lungo andare, che zittire le persone con l'autorità.`,
      histTl: `Escluse Johansen. Cinque uomini partirono per il polo.`
    },
    {
      clock: `Dicembre 1911`,
      title: `Il polo`,
      sit: `Intorno al 20 ottobre, cinque uomini sono partiti con quattro slitte e 52 cani. Hanno attraversato la barriera di Ross, risalito un ghiacciaio tra le montagne e raggiunto l'altopiano polare. Lì, come previsto, hanno ucciso 24 cani e chiamato il luogo «la Macelleria». Ora è metà dicembre e, secondo la navigazione stimata, il polo è proprio davanti. Ma se non riesci a dimostrare che è davvero il polo, il tuo annuncio potrà essere messo in dubbio, come è successo con il Polo Nord.`,
      rep: [
        { f: `Ufficiale di rotta`, t: `Se misuriamo più volte l'altezza del sole con il sestante, possiamo ridurre l'errore di posizione. Se alcuni uomini sciano tutt'intorno, saremo certi di aver racchiuso il polo.` },
        { f: `Un membro dell'equipaggio`, t: `Le osservazioni non servono. La stima basta. Torniamo in fretta e diciamolo al mondo.`, why: `Le rivendicazioni del Polo Nord erano state messe in discussione. Senza registrazioni delle osservazioni, anche quella del Polo Sud poteva essere dubitata.` },
        { f: `Conduttore dei cani`, t: `I cani rimasti sono in buone condizioni. Abbiamo cibo a sufficienza per raggiungere i depositi al ritorno.` }
      ],
      inv: `Hai controllato cibo e combustibile rimasti. Anche dopo alcuni giorni di osservazioni, ce n'è in abbondanza per raggiungere i depositi al ritorno.`,
      adv: {
        c: `Facciamo osservazioni ripetute e lasciamo una prova solida. Dovremmo anche lasciare una tenda e una lettera per la squadra di Scott.`,
        a: `Abbiamo raggiunto il traguardo. Torniamo subito e diffondiamo la notizia un giorno prima.`,
        d: `Per ridurre l'errore al minimo assoluto, dovremmo aspettare tutti i giorni necessari il tempo migliore e osservare allora.`
      },
      flawWhy: `Ares ha guardato solo alla velocità con cui diffondere la notizia. Un annuncio senza prove non vale nulla se poi viene messo in dubbio.`,
      opt: [
        { l: `Osserva più volte, lascia tenda e lettera, torna`, d: `Fai sciare alcuni uomini tutt'intorno e ripeti le osservazioni del sole. Pianta una tenda, alza la bandiera e lascia una lettera per Scott. Al ritorno segui le bandierine.`,
          ok: `Il 14 dicembre cinque uomini erano al Polo Sud. Hanno lasciato la bandiera e le lettere nella tenda «Polheim», e al ritorno hanno trovato senza errori ogni deposito.`,
          ng: `Le osservazioni hanno richiesto più tempo del previsto. Anche così, ogni deposito sulla via del ritorno è stato trovato.` },
        { l: `Pianta la bandiera al punto stimato e rientra`, d: `Salta le osservazioni e diffondi la notizia il più in fretta possibile.`,
          ok: `La squadra è tornata presto. Ma le prove dell'arrivo erano poche e sono sorti dubbi.`,
          ng: `Dopo il rientro, la mancanza di registrazioni delle osservazioni è diventata un problema. L'arrivo stesso è stato messo in dubbio.`,
          tl: `Salta le osservazioni e rientra. L'arrivo viene messo in dubbio.` },
        { l: `Aspetta il tempo migliore possibile`, d: `Resta al polo tutti i giorni necessari per eliminare ogni errore.`,
          ok: `La documentazione era perfetta. Ma il cibo rimasto cominciava a sembrare scarso.`,
          ng: `Il tempo è peggiorato e durante l'attesa cibo e combustibile si sono assottigliati. Il ritorno è diventato una lotta contro la fame.`,
          tl: `Aspetta al polo per giorni, e cibo e combustibile quasi finiscono.` }
      ],
      hist: `Il 14 dicembre 1911, Amundsen e quattro compagni raggiunsero il Polo Sud. Gli uomini sciarono tutt'intorno e ripeterono le osservazioni per confermare la posizione. Alzarono la bandiera presso la tenda «Polheim» e lasciarono lettere per Scott e per il re di Norvegia. Il 25 gennaio 1912 tutti e cinque tornarono insieme a Framheim. La squadra di cinque uomini di Scott, che raggiunse il polo circa un mese dopo, morì tutta sulla via del ritorno.`,
      lesson: `Il momento in cui raggiungi il traguardo è quello in cui devi assicurarti la prova e la via di casa. Il successo è completo solo quando torni vivo e la notizia può essere creduta.`,
      histTl: `Raggiunse il Polo Sud il 14 dicembre. Tutti tornarono alla base.`
    }
  ]
};

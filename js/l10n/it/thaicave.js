window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `Il salvataggio nella grotta di Tham Luang`,
  sub: `13 intrappolati in una grotta allagata`,
  year: `Da giugno a luglio 2018`,
  place: `Grotta di Tham Luang, provincia di Chiang Rai, Thailandia`,
  role: `Comandante dell'operazione di soccorso`,
  roleNote: `Al posto del governatore di Chiang Rai Narongsak Osottanakorn`,
  meters: [`Le 13 vite`, `Tempo prima che pioggia e aria finiscano`, `Sicurezza dei soccorritori`],
  intro: [
    `23 giugno 2018. Provincia di Chiang Rai, nel nord della Thailandia. La grotta di Tham Luang si trova tra i monti vicino al confine con il Myanmar.`,
    `Dopo l'allenamento, 12 ragazzi della squadra giovanile di calcio Wild Boars e il loro allenatore di 25 anni sono entrati nella grotta.`,
    `Mentre erano dentro è caduta una forte pioggia e i passaggi si sono riempiti d'acqua. I 13 non potevano più uscire.`,
    `Sei il governatore di Chiang Rai. Le biciclette e le borse lasciate all'ingresso sono l'unico segno che sono ancora dentro.`
  ],
  endings: [
    { title: `Tutti i 13 a casa`, text: `Quando gli ultimi ragazzi e il loro allenatore sono usciti, davanti alla grotta si sono levati applausi. Persone arrivate da tutto il mondo hanno riportato i 13 alle loro famiglie.` },
    { title: `Un prezzo pesante`, text: `I ragazzi sono stati salvati. Ma si sono accumulati ritardi e mosse avventate, e i soccorritori hanno pagato un prezzo pesante.` },
    { title: `Fuori portata`, text: `Non sei riuscito a tenere il passo con l'acqua e con il tempo. Il soccorso non ha raggiunto tutti.` }
  ],
  epilogue: `Nella storia, tutti i 12 ragazzi e il loro allenatore furono tratti in salvo in tre giorni, dall'8 al 10 luglio. Era il diciottesimo giorno da quando erano entrati nella grotta. Si riferisce che parteciparono più di 10.000 persone, tra cui Navy SEAL thailandesi, sommozzatori di molti paesi, medici e volontari. Saman Kunan, morto mentre portava bombole d'aria, fu onorato come un eroe. Nel 2019 fu riportato che anche un Navy SEAL thailandese era morto per un'infezione contratta durante il soccorso.`,
  turns: [
    {
      clock: `24 giugno 2018`,
      title: `L'ingresso allagato`,
      sit: `Le ricerche sono iniziate ieri sera. La grotta è lunga circa 10 km. Più si va in profondità, più si restringe, con un sifone allagato dopo l'altro. Sono entrate squadre di soccorso locali e sommozzatori dei Navy SEAL thailandesi, ma l'acqua è densa di fango e i sommozzatori non vedono nemmeno le proprie mani. Continua a piovere e l'acqua sale.`,
      rep: [
        { f: `Squadra di soccorso locale`, t: `L'acqua ha raggiunto una grande sala poco oltre l'ingresso. Non possiamo andare più avanti.` },
        { f: `Esploratore che conosce la grotta`, t: `In fondo c'è un punto rialzato chiamato «Pattaya Beach». Se sono arrivati lì, potrebbero essere vivi.` },
        { f: `Un residente di lunga data`, t: `La pioggia in questo periodo non dura mai. Aspettate qualche giorno e l'acqua calerà da sola.`, why: `La stagione delle piogge nel nord della Thailandia era appena cominciata e la pioggia continuava a tratti. Se i soccorritori avessero aspettato che l'acqua calasse da sé, le ricerche non sarebbero mai andate avanti.` }
      ],
      inv: `Hai controllato le previsioni del servizio meteorologico. La stagione delle piogge è appena iniziata e sono previste forti piogge ancora a lungo.`,
      adv: {
        c: `Dovremmo riunire tutto sotto un unico comando e chiamare esperti di speleosubacquea da tutto il mondo. Se forziamo troppo, moriranno dei soccorritori.`,
        a: `Ogni minuto conta. Mandiamo i sommozzatori in fondo con tutto quello che abbiamo.`,
        d: `In casi passati l'acqua nelle grotte è calata in pochi giorni dopo la fine delle piogge. La scelta efficiente è risparmiare risorse e aspettare che il livello scenda.`
      },
      flawWhy: `Laplace ha applicato una media del passato: «quando smette di piovere, l'acqua cala». Ha tralasciato la condizione del momento: la stagione delle piogge era appena iniziata.`,
      opt: [
        { l: `Aspetta che l'acqua cali`, d: `Mandare persone in acque torbide è pericoloso. Riprendi le ricerche quando il livello sarà sceso.`,
          ok: `I soccorritori sono stati tenuti lontani dal pericolo. Ma l'acqua non è calata e il tempo è volato via.`,
          ng: `La pioggia è continuata e l'acqua è salita ancora. Le ricerche sono tornate al punto di partenza.`,
          tl: `I soccorritori aspettano che l'acqua cali e le ricerche restano molto indietro.` },
        { l: `Unifica il comando e chiama esperti da ogni dove`, d: `Allestisci un posto di comando davanti alla grotta e riunisci marina, esercito, provincia e volontari in un unico piano. Chiama esperti di speleosubacquea dalla Thailandia e dall'estero.`,
          ok: `Oltre ai Navy SEAL, hanno cominciato ad arrivare persone e attrezzature dalla Thailandia e dall'estero. Davanti alla grotta è sorto un grande posto di comando.`,
          ng: `Sono arrivate persone, ma nei primi giorni c'è stata confusione su chi dovesse fare cosa.` },
        { l: `Spingi i sommozzatori nell'acqua torbida`, d: `Anche senza visibilità, usa i sommozzatori che hai per andare un po' più avanti.`,
          ok: `I sommozzatori sono avanzati poco a poco. Ma nell'acqua impetuosa ci sono stati molti momenti critici.`,
          ng: `Una forte corrente ha respinto i sommozzatori e uno di loro ha rischiato di sparire.`,
          tl: `I sommozzatori vengono spinti nella piena e sfiorano il disastro.` }
      ],
      hist: `Il governatore Narongsak allestì un posto di comando davanti alla grotta e assunse la direzione dei soccorsi. I Navy SEAL thailandesi si immersero verso la parte interna, e il governo thailandese chiese aiuto ad altri paesi. A fine giugno arrivarono sul posto speleosubacquei britannici, una squadra di soccorso militare statunitense e altri.`,
      lesson: `Prima di decidere di aspettare, controlla che le ragioni per aspettare siano vere. All'inizio di una crisi, radunare persone e informazioni in un unico posto è ciò che crea velocità.`,
      histTl: `Allestì un posto di comando alla grotta e chiese aiuto in patria e all'estero`
    },
    {
      clock: `Fine giugno 2018`,
      title: `La lotta contro l'acqua`,
      sit: `Dalla Gran Bretagna sono arrivati esperti di speleosubacquea. Ma la pioggia continua e la distanza che i sommozzatori riescono a coprire cresce solo di poco per volta. L'unico modo per abbassare l'acqua è pomparla fuori dalla grotta e ridurre la pioggia che vi entra dalla montagna. Sul monte, altre squadre cercano anche pozzi che possano portare nella grotta.`,
      rep: [
        { f: `Squadra di drenaggio`, t: `Se portiamo molte grosse pompe, l'acqua calerà lentamente. Ma l'acqua pompata fuori finirà nelle risaie a valle.` },
        { f: `Squadra di ricerca in montagna`, t: `Abbiamo trovato diversi pozzi sul monte. Ma non sappiamo se qualcuno raggiunge la parte interna della grotta.` },
        { f: `Ditta di trivellazione`, t: `Se trivelliamo dalla cima della montagna, possiamo raggiungere i ragazzi in pochi giorni.`, why: `Nessuno sapeva ancora dove fossero i ragazzi. Sopra la grotta c'era una spessa massa di roccia, e trivellare senza conoscere posizione e profondità esatte non aveva alcuna possibilità di raggiungerli in pochi giorni.` }
      ],
      inv: `Hai confrontato la mappa del rilievo della grotta con la forma della montagna. Finché nessuno sa dove sono i ragazzi, non c'è modo di decidere dove trivellare.`,
      adv: {
        c: `Portiamo avanti insieme pompaggio, immersioni e ricerche. E spieghiamo con cura la situazione a chi, a valle, sarà allagato.`,
        a: `Le immersioni sono troppo lente. Portiamo macchinari pesanti e trivelliamo dritto dall'alto.`,
        d: `Il metodo più collaudato sono i sommozzatori esperti. La scelta migliore è concentrare le risorse sulle immersioni.`
      },
      flawWhy: `Ares ha preso per scontato l'ottimismo della ditta di trivellazione. Finché nessuno sapeva dove fossero i ragazzi, non si poteva nemmeno decidere dove trivellare.`,
      opt: [
        { l: `Pompa, devia, immergiti e cerca pozzi insieme`, d: `Pompa l'acqua fuori dalla grotta e devia i corsi sul monte perché ne entri meno. I sommozzatori stendono cavi guida ogni volta un po' più in là. Spiega la situazione ai contadini a valle.`,
          ok: `L'acqua è calata lentamente e i sommozzatori hanno potuto stendere cavi e avanzare. I contadini con le risaie allagate hanno accettato il piano.`,
          ng: `Le pompe hanno continuato a lavorare, ma ogni forte pioggia faceva risalire l'acqua. Anche così, i sommozzatori avanzavano poco a poco.` },
        { l: `Concentra tutto sui sommozzatori`, d: `Sposta persone e attrezzature da pompaggio e ricerche alle immersioni.`,
          ok: `I sommozzatori sono andati più in fondo. Ma il livello dell'acqua non è sceso e ogni immersione è rimasta pericolosa.`,
          ng: `L'acqua è salita e, in fondo a un cavo guida, un sommozzatore ha rischiato di non riuscire a tornare.`,
          tl: `Tutte le risorse vanno alle immersioni, l'acqua resta alta e le immersioni rischiose continuano.` },
        { l: `Trivella dal monte per raggiungerli`, d: `Porta macchinari pesanti sulla montagna e trivella verso la parte interna della grotta.`,
          ok: `La trivellazione è iniziata. Ma ancora nessuno sa dove siano i ragazzi.`,
          ng: `Il foro non ha mai raggiunto la grotta. Spostare i macchinari pesanti ha anche rallentato il resto del lavoro.`,
          tl: `La trivellazione inizia prima di sapere dove siano i ragazzi, e si perde tempo.` }
      ],
      hist: `La squadra di soccorso pompò l'acqua fuori dalla grotta con grosse pompe e intervenne sul monte per deviare i corsi d'acqua. Gli speleosubacquei britannici Rick Stanton e John Volanthen avanzarono stendendo cavi guida nell'acqua torbida. L'acqua pompata allagò risaie a valle, e si riferisce che i contadini lo accettarono.`,
      lesson: `Quando non puoi puntare tutto su una sola mossa, affianca quelle che guadagnano tempo a quelle che fanno avanzare. Spiegare a chi ne paga il prezzo fa parte dell'operazione.`,
      histTl: `Pompò l'acqua e deviò i torrenti mentre i sommozzatori stendevano cavi`
    },
    {
      clock: `2 luglio 2018`,
      title: `Ritrovati`,
      sit: `Di sera, due sommozzatori britannici hanno trovato i 13 su una sporgenza di roccia a circa 4 km dall'ingresso. Erano circa dieci giorni da quando erano entrati nella grotta. Sono tutti vivi. Ma la via per arrivarci attraversa un sifone allagato dopo l'altro, e anche i sommozzatori esperti impiegano ore in una sola direzione. I ragazzi non hanno esperienza di immersioni e alcuni non sanno nuotare bene.`,
      rep: [
        { f: `Rapporto dal posto`, t: `Confermati vivi tutti i 13. Sono dimagriti, ma nessuno sembra in pericolo.` },
        { f: `Équipe medica`, t: `Prima servono cibo, acqua e qualcosa per tenerli al caldo. Occorre un medico con loro.` },
        { f: `Valutazione dell'aria nella grotta`, t: `La sala è grande. L'aria basterà per mesi.`, why: `In seguito, con il via vai dei soccorritori, l'ossigeno nella sala calò. Si riferisce che all'inizio di luglio fosse sceso a circa il 15%.` }
      ],
      inv: `Hai fatto portare strumenti per misurare l'aria nella sala. Per ora l'ossigeno basta, ma cala man mano che entrano altre persone. Nessuno può dire che durerà mesi.`,
      adv: {
        c: `Farli uscire in fretta è troppo pericoloso. Continuiamo a mandare cibo e aspettiamo la stagione secca, quando l'acqua calerà.`,
        a: `Sappiamo dove sono. Dovremmo portarli fuori subito, prima della prossima pioggia.`,
        d: `Non abbiamo abbastanza informazioni. La scelta con il valore atteso più alto è preparare insieme attesa e immersioni, misurando le condizioni.`
      },
      flawWhy: `Minerva ha scelto di aspettare per un istinto giusto: immergersi era pericoloso. Ma non ha visto il pericolo dell'attesa. L'ossigeno sarebbe calato e la pioggia avrebbe alzato l'acqua.`,
      opt: [
        { l: `Lascia medico e squadra, prepara ogni opzione`, d: `Lascia con i 13 un medico della marina e dei membri della squadra. Porta cibo e medicine, continua a pompare e cercare pozzi, e studia come farli uscire.`,
          ok: `Un medico della marina e dei membri della squadra sono rimasti con i 13. Hanno cominciato a circolare lettere tra i ragazzi e le famiglie, e i ragazzi hanno ricominciato a sorridere.`,
          ng: `I rifornimenti sono arrivati. Ma ogni andata e ritorno fino alla sala logorava i sommozzatori.` },
        { l: `Aspetta mesi la fine delle piogge`, d: `Continua a portare rifornimenti e aspetta la stagione secca, quando l'acqua calerà da sola.`,
          ok: `I ragazzi hanno i rifornimenti e sono calmi. Ma l'ossigeno nella sala sta calando lentamente.`,
          ng: `La pioggia ha alzato l'acqua, e anche le immersioni di rifornimento sono diventate pericolose. L'ossigeno continua a calare.`,
          tl: `I soccorritori decidono di aspettare mesi la stagione secca e sfidano il calo dell'ossigeno.` },
        { l: `Falli portare fuori subito dai sommozzatori`, d: `Muoviti prima della prossima pioggia, senza aspettare i preparativi.`,
          ok: `Il primo ragazzo è stato portato fuori. Ma mancavano attrezzi e procedure, e i sommozzatori sono arrivati al limite.`,
          ng: `Un ragazzo entrato in acqua impreparato si è bloccato a metà. Un sommozzatore ha lottato per riportarlo indietro.`,
          tl: `I soccorritori tentano di far uscire i ragazzi senza preparazione e si trovano in pericolo sott'acqua.` }
      ],
      hist: `Il 2 luglio i sommozzatori britannici John Volanthen e Rick Stanton trovarono i 13. Il video dello scambio «Quanti siete?» «Tredici» fece il giro del mondo. Da allora un medico della marina thailandese e membri della squadra restarono con i ragazzi e portarono cibo e medicine. Attesa, immersioni e trivellazione furono studiate in parallelo.`,
      lesson: `Trovarli non è il traguardo. Proprio quando provi sollievo, continua a misurare le condizioni che peggiorano col tempo, come ossigeno e meteo.`,
      histTl: `Sommozzatori britannici trovarono i 13. Un medico e una squadra restarono con loro.`
    },
    {
      clock: `6 luglio 2018`,
      title: `Una morte`,
      sit: `Stamattina presto è morto Saman Kunan, un ex Navy SEAL thailandese. Si riferisce che abbia perso conoscenza sott'acqua mentre tornava dopo aver portato bombole in fondo alla grotta. Ora è chiaro che su questo percorso anche un sommozzatore esperto può perdere la vita. L'ossigeno nella sala continua a calare. I meteorologi dicono che tra pochi giorni tornerà la pioggia forte.`,
      rep: [
        { f: `Servizio meteorologico`, t: `Forti piogge previste entro pochi giorni. Se arrivano, l'acqua salirà di nuovo.` },
        { f: `Équipe medica`, t: `L'ossigeno nella sala sta calando. Se restano ancora a lungo, ne risentirà la salute dei ragazzi.` },
        { f: `Istruttore subacqueo`, t: `Con qualche giorno di pratica, i ragazzi possono uscire immergendosi da soli.`, why: `In alcuni tratti il passaggio era così stretto che i sommozzatori dovevano togliersi le bombole per passare, e la visibilità era quasi nulla. Per bambini senza esperienza, restare calmi immergendosi per ore nell'acqua buia e stretta era estremamente difficile.` }
      ],
      inv: `Hai chiesto ai sommozzatori di descrivere il percorso nei dettagli. Si susseguono passaggi allagati, stretti e senza visibilità. Dicono che spaventa anche sommozzatori adulti esperti.`,
      adv: {
        c: `È morto un uomo esperto come Saman. Non possiamo mandare dei bambini su quel percorso. Aspettiamo.`,
        a: `Se si allenano, i ragazzi possono uscire da soli. Dobbiamo muoverci prima della pioggia.`,
        d: `Unendo le previsioni di pioggia all'andamento dell'ossigeno, le probabilità di successo calano più si aspetta. Farli trasportare da esperti ha il valore atteso più alto.`
      },
      flawWhy: `Ares aveva ragione: bisognava muoversi prima della pioggia. Ma non ha visto il pericolo di far immergere i ragazzi da soli.`,
      opt: [
        { l: `Aspetta la fine della stagione delle piogge`, d: `Continua a portare rifornimenti e ossigeno e aspetta che l'acqua cali.`,
          ok: `I ragazzi resistono. Ma la pioggia si avvicina e il peso sui sommozzatori che portano ossigeno cresce.`,
          ng: `La forte pioggia ha alzato l'acqua. La via per la sala è diventata ancora più dura, e l'ossigeno continua a calare.`,
          tl: `I soccorritori decidono di aspettare, ma la pioggia alza l'acqua e l'ossigeno continua a calare.` },
        { l: `Ogni ragazzo scortato fuori da sommozzatori`, d: `Prima della pioggia, fai accompagnare ogni ragazzo da un sommozzatore che lo trasporti nell'acqua. Stendi cavi guida e bombole lungo il percorso e posiziona uomini nei punti chiave.`,
          ok: `È stata presa la decisione di avviare il soccorso. I sommozzatori hanno iniziato a disporre bombole e uomini nei punti chiave del percorso.`,
          ng: `Il piano è stato deciso. Ma anche tra i sommozzatori alcuni temevano ancora che non tutti ce l'avrebbero fatta.` },
        { l: `Addestrali e falli immergere da soli`, d: `Insegna loro le basi dell'immersione e falli uscire da soli, con sommozzatori davanti e dietro.`,
          ok: `Alcuni ragazzi hanno imparato a immergersi. Ma davanti ai passaggi stretti molti si sono paralizzati dalla paura.`,
          ng: `Durante l'addestramento un ragazzo è andato nel panico e si è quasi strappato la maschera. Il piano si è fermato.`,
          tl: `Dopo un breve addestramento, i ragazzi tentano di uscire da soli e si trovano in pericolo sott'acqua.` }
      ],
      hist: `La morte di Saman Kunan portò profondo dolore in Thailandia e nel mondo. Valutando le previsioni di pioggia e il calo dell'ossigeno, il comando dei soccorsi decise che sarebbero stati i sommozzatori a portare fuori i ragazzi. Il soccorso iniziò l'8 luglio.`,
      lesson: `Un sacrificio prezioso mostra il vero pericolo di un'operazione. Anche nel dolore, confronta con calma il pericolo di aspettare con quello di muoversi.`,
      histTl: `Saman Kunan morì in servizio. Fu deciso il soccorso in immersione.`
    },
    {
      clock: `7 luglio 2018`,
      title: `Trasportati nel sonno`,
      sit: `Richard Harris, un anestesista australiano che è anche un esperto speleosubacqueo, ha visitato i ragazzi in fondo alla grotta. Se un bambino va nel panico nell'acqua buia e stretta, è in pericolo anche il sommozzatore che lo scorta. Il piano ideato dal dottor Harris e dagli altri è anestetizzare i ragazzi, applicare loro maschere che coprono l'intero viso e farli trasportare fuori dai sommozzatori. Non è mai stato fatto prima.`,
      rep: [
        { f: `Équipe medica`, t: `Se dormono, non ci sarà panico. Ma sott'acqua il respiro potrebbe indebolirsi, e lungo il percorso andranno date altre dosi.` },
        { f: `Navy SEAL`, t: `I membri thailandesi sono pronti in vari punti del percorso per prendere in consegna i ragazzi dai sommozzatori.` },
        { f: `Voci fuori dalla grotta`, t: `I ragazzi sono calmi. Anche senza anestesia non andranno nel panico se c'è qualcuno con loro.`, why: `Essere calmi nella sala era una cosa. Essere trasportati per ore nell'acqua stretta e senza visibilità era un'altra. Togliersi la maschera sott'acqua poteva essere fatale.` }
      ],
      inv: `Hai verificato con i sommozzatori. Nei punti stretti devono spingere le bombole davanti a sé per passare. Se un bambino va nel panico lì, nemmeno il sommozzatore che lo scorta può trattenerlo.`,
      adv: {
        c: `Non è mai stato fatto, ma è l'unico modo per eliminare il pericolo del panico. Portiamone fuori pochi al giorno senza forzare.`,
        a: `La pioggia sta per arrivare. Facciamo uscire tutti in un giorno solo.`,
        d: `L'anestesia comporta il pericolo che il respiro si fermi. Un metodo senza farmaci dovrebbe avere meno probabilità di complicazioni.`
      },
      flawWhy: `Laplace ha contato solo la probabilità di complicazioni dell'anestesia. Non ha incluso il pericolo che un bambino andasse nel panico in acqua senza visibilità.`,
      opt: [
        { l: `Falli uscire svegli, scortati dai sommozzatori`, d: `Tieni svegli i ragazzi e falli guidare per mano nell'acqua dai sommozzatori.`,
          ok: `Il primo ragazzo ce l'ha fatta. Ma in un punto stretto è andato nel panico e si è dibattuto, e anche il sommozzatore ha rischiato grosso.`,
          ng: `Un ragazzo è andato nel panico in un passaggio stretto. Il sommozzatore ha faticato a trattenerlo ed è tornato a stento.`,
          tl: `I ragazzi vengono portati fuori svegli, e uno va nel panico in un passaggio stretto.` },
        { l: `Anestetizzali e portane fuori pochi al giorno`, d: `Addormenta i ragazzi, applica maschere integrali e falli trasportare da sommozzatori esperti. Posiziona uomini nei punti chiave e portane fuori pochi al giorno senza forzare.`,
          ok: `Quattro sono usciti l'8 luglio, quattro il 9 e gli ultimi quattro ragazzi con l'allenatore il 10. Tutti i 13 sono salvi, e infine sono usciti dalla grotta anche i sommozzatori e i medici.`,
          ng: `A volte il trasporto dei ragazzi ha richiesto più tempo del previsto. Anche così, uno dopo l'altro, sono stati portati fuori.` },
        { l: `Porta fuori tutti in un solo giorno`, d: `Prima che arrivi la pioggia, metti al lavoro ogni sommozzatore e porta fuori tutti i 13 insieme.`,
          ok: `Tutti sono usciti in un giorno. Ma i sommozzatori erano esausti e ci sono stati molti momenti critici.`,
          ng: `Un sommozzatore che si immergeva senza sosta si è sentito male a metà strada ed è rimasto bloccato con il ragazzo che trasportava.`,
          tl: `I soccorritori tentano di portare tutti fuori in un giorno, e i sommozzatori esausti aumentano il rischio di incidenti.` }
      ],
      hist: `Su proposta del dottor Harris, i ragazzi furono anestetizzati e trasportati fuori dai sommozzatori. Il soccorso fu diviso in tre giorni: quattro ragazzi l'8 luglio, quattro il 9 e gli ultimi quattro con l'allenatore il 10. Anche il medico della marina e i membri della squadra rimasti con i ragazzi uscirono infine sani e salvi.`,
      lesson: `Anche un piano senza precedenti va soppesato rispetto ai pericoli degli altri piani. Il metodo che elimina il pericolo più grande può rivelarsi il più sicuro.`,
      histTl: `Portati fuori sotto anestesia. Tutti i 13 salvati in tre giorni.`
    }
  ]
};

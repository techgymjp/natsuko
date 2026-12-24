window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `La resa incruenta del castello di Edo`,
  sub: `Salva dalla guerra una città di un milione di abitanti`,
  year: `1868`,
  place: `Edo: il castello di Edo e la residenza di Katsu`,
  role: `Commissario dell'esercito dell'ex shogunato`,
  roleNote: `Al posto di Katsu Kaishū`,
  meters: [`La città e la sua gente`, `Sopravvivenza della casa Tokugawa`, `Margine di trattativa`],
  intro: [
    `Gennaio 1868. A Toba-Fushimi, a sud di Kyoto, l'esercito dello shogunato è stato sconfitto dalle forze del nuovo governo imperiale.`,
    `L'ex shogun Tokugawa Yoshinobu ha lasciato il castello di Osaka ed è tornato a Edo su una nave da guerra. Il nuovo governo lo ha bollato come «nemico della corte» e sta marciando verso est.`,
    `A Edo vivono più di un milione di persone. Se diventerà un campo di battaglia, la città brucerà.`,
    `Sei Katsu Kaishū, commissario dell'esercito dell'ex shogunato. Le date seguono l'antico calendario lunare giapponese dell'epoca.`
  ],
  endings: [
    { title: `Una resa senza sangue`, text: `Il castello di Edo è stato consegnato senza sparare un colpo. La città di un milione di abitanti non è bruciata e la casa Tokugawa è sopravvissuta.` },
    { title: `Città salva, la guerra continua`, text: `Gran parte di Edo è scampata ai combattimenti. Ma gli ex vassalli che non avevano più nulla da perdere hanno continuato a lungo a combattere in tutto il paese.` },
    { title: `Edo in fiamme`, text: `Una decisione dopo l'altra, hai trasformato Edo in un campo di battaglia. La città è bruciata e molte vite sono andate perdute.` }
  ],
  epilogue: `Nella storia, il castello di Edo fu consegnato al nuovo governo senza combattere l'11° giorno del 4° mese del 1868. Quello stesso giorno Yoshinobu lasciò Edo per andare in reclusione a Mito. Nel 5° mese lo Shōgitai, che si era asserragliato a Ueno, fu sconfitto, e la guerra si spostò nel nord-est e a Hakodate. Tayasu Kamenosuke, in seguito Tokugawa Iesato, divenne capo della casa Tokugawa, che sopravvisse come feudo di 700.000 koku a Sunpu. Più tardi, nello stesso anno, Edo fu ribattezzata Tokyo.`,
  turns: [
    {
      clock: `Fine del 1° mese 1868`,
      title: `Combattere o sottomettersi?`,
      sit: `Giorno dopo giorno si tengono consigli nel castello di Edo. Il commissario alle finanze Oguri Tadamasa e altri sostengono di affrontare l'esercito imperiale a Hakone e intrappolarlo con la flotta dello shogunato dalla baia di Suruga. Si ritiene che la marina dello shogunato sia più forte di quella del nuovo governo. Ma Yoshinobu dice di non voler sfidare la corte, e Oguri è stato destituito. Sei appena diventato commissario dell'esercito. Ora tocca a te tracciare la rotta.`,
      rep: [
        { f: `Un ufficiale di marina`, t: `Con la Kaiyō Maru e le altre, le nostre navi da guerra superano tutto ciò che ha il nuovo governo. In mare non possiamo perdere.` },
        { f: `Un vassallo oltranzista`, t: `Tutti i feudi dell'est stanno con i Tokugawa. L'esercito imperiale è solo un'accozzaglia di uomini di Satsuma e Chōshū. Non può superare Hakone.`, why: `Dopo la sconfitta di Toba-Fushimi, molti feudi passarono dalla parte del nuovo governo. L'esercito imperiale avanzò lungo tre grandi strade, e la maggior parte dei feudi sul percorso lo lasciò passare senza combattere.` },
        { f: `Interprete della legazione francese`, t: `Il ministro Léon Roches dice che la Francia è pronta ad aiutare, se lo shogunato combatterà.` }
      ],
      inv: `Hai fatto sorvegliare i feudi. La maggior parte di quelli lungo il Tōkaidō si sta già preparando a lasciar passare l'esercito imperiale. «L'est è tutto dalla nostra parte» era solo una pia illusione.`,
      adv: {
        c: `Se combattiamo, Edo e la sua gente saranno i primi a bruciare. Mostra sottomissione e apri la strada ai colloqui.`,
        a: `I feudi dell'est sono con noi e dominiamo il mare. Se li affrontiamo a Hakone, possiamo ancora vincere.`,
        d: `Confrontando gli armamenti, l'appoggio francese aumenterebbe molto le probabilità di vittoria dell'ex shogunato.`
      },
      flawWhy: `Ares ha preso per un fatto l'affermazione del vassallo secondo cui «l'est è tutto dalla nostra parte». In realtà molti feudi si stavano già schierando con il nuovo governo.`,
      opt: [
        { l: `Consiglia la resistenza a oltranza`, d: `L'esercito tiene Hakone mentre la flotta colpisce dalla baia di Suruga.`,
          ok: `Le difese di Hakone sono pronte. Ma il nuovo governo la definisce «ribellione di un nemico della corte» e accelera i piani per un attacco generale.`,
          ng: `Un feudo dopo l'altro passa al nuovo governo e la linea di Hakone viene aggirata sul fianco. La guerra si avvicina a Edo.`,
          tl: `L'ex shogunato resiste a Hakone. Il Tōkaidō diventa un campo di battaglia.` },
        { l: `Consiglia la sottomissione e cerca il dialogo`, d: `Rendi nota la sottomissione di Yoshinobu e comunica al nuovo governo che non combatterà. Poi cerca qualcuno con cui parlare.`,
          ok: `Nel 2° mese Yoshinobu si è trasferito al tempio Kan'ei-ji di Ueno e si è messo in reclusione. Gli oltranzisti fremono, ma si è aperta una via per i colloqui.`,
          ng: `Hai mostrato che non combatterai. Ma l'esercito imperiale continua a marciare e gli oltranzisti ti danno del vigliacco alle spalle.` },
        { l: `Combatti con l'appoggio francese`, d: `Accetta consiglieri militari e armi dalla Francia e affronta l'esercito imperiale.`,
          ok: `Le armi ci sono. Ma la Gran Bretagna si sbilancia sempre più verso il nuovo governo, e la guerra civile si sta trasformando in una contesa tra potenze straniere.`,
          ng: `Affidandosi agli stranieri, l'ex shogunato ha perso consensi in patria. Il nuovo governo ha giurato di schiacciare «il nemico della corte che si è alleato con gli stranieri».`,
          tl: `L'ex shogunato continua a combattere con l'aiuto francese. La rivalità tra Gran Bretagna e Francia si riversa nella guerra civile.` }
      ],
      hist: `Yoshinobu respinse l'appello a combattere e destituì Oguri Tadamasa. Si dice anche che abbia rifiutato l'offerta di aiuto del ministro francese Roches. Nel 2° mese si trasferì al Kan'ei-ji di Ueno e si mise in reclusione in segno di sottomissione. Come commissario dell'esercito, Katsu si mise in cerca di un modo per negoziare con il nuovo governo.`,
      lesson: `Quando conti i tuoi alleati, separa le speranze dai fatti. Più qualcuno grida «sono tutti con noi», più vale la pena verificarlo.`,
      histTl: `Yoshinobu scelse la sottomissione e si ritirò in reclusione al Kan'ei-ji`
    },
    {
      clock: `Inizio del 3° mese 1868`,
      title: `Un inviato a Sunpu`,
      sit: `L'esercito imperiale ha raggiunto Sunpu, l'odierna Shizuoka. L'attacco generale a Edo sarebbe fissato per il 15. A dirigere davvero la campagna al quartier generale è Saigō Takamori di Satsuma. Altri inviati sono già partiti con suppliche, ma non è tornata alcuna risposta chiara. Yamaoka Tetsutarō (Tesshū), una delle guardie di Yoshinobu, ha chiesto di essere mandato a Sunpu. In casa tua tieni Masumitsu Kyūnosuke, un samurai di Satsuma catturato l'anno scorso.`,
      rep: [
        { f: `Dal palazzo interno`, t: `Anche la principessa Kazu (Seikan'in-no-miya) sta supplicando la corte di lasciar sopravvivere la casa Tokugawa.` },
        { f: `Un ispettore`, t: `Yamaoka è un ottimo spadaccino, ma non ha mai negoziato nulla. Nessuno sa se riuscirà anche solo ad attraversare le linee nemiche fino a Sunpu.` },
        { f: `Un capitano oltranzista`, t: `Saigō non si fermerà finché non avrà la testa del signore Yoshinobu. Qualsiasi inviato mandiamo verrà semplicemente ucciso.`, why: `Saigō ricevette Yamaoka a Sunpu e gli espose le condizioni per la resa. Era pronto a negoziare. Rinunciare a mandare un inviato per quel presupposto avrebbe fatto sfumare l'occasione.` }
      ],
      inv: `Hai fatto sondare l'atmosfera a Sunpu. Alcuni al quartier generale sembrano voler prendere Edo senza combattere, se le condizioni saranno giuste. Non ci sono notizie certe che Saigō rifiuti di parlare.`,
      adv: {
        c: `La determinazione di Yamaoka è autentica. Se Masumitsu di Satsuma va con lui, sarà più facile attraversare il campo nemico.`,
        a: `Se mandi un inviato, vedranno solo la nostra debolezza. Rafforziamo le difese e non diamo loro motivo di attaccare.`,
        d: `In base alla forza e alla velocità di avanzata dell'esercito imperiale, la probabilità che i colloqui riescano è bassa. Le risorse vanno destinate alla difesa.`
      },
      flawWhy: `Laplace ha calcolato le probabilità dei colloqui solo in base alla differenza di truppe. Ha tralasciato che anche Saigō aveva ragioni per prendere Edo senza combattere.`,
      opt: [
        { l: `Manda Yamaoka con una lettera e Masumitsu`, d: `Scrivi una lettera a Saigō e affidala a Yamaoka. Mandagli accanto Masumitsu, uomo di Satsuma, per aiutarlo ad attraversare le linee nemiche.`,
          ok: `Il 9 Yamaoka ha incontrato Saigō a Sunpu. Saigō ha esposto le condizioni per la resa e si è mostrato disposto a incontrarti.`,
          ng: `Yamaoka ha raggiunto Sunpu, ma nulla è stato del tutto stabilito. Tuttavia ora hai un canale per arrivare direttamente a Saigō.` },
        { l: `Invia una delegazione di alti funzionari`, d: `Mettici a capo funzionari di alto rango e mandala al quartier generale come missione ufficiale.`,
          ok: `La delegazione ha raggiunto il quartier generale. Ma il tempo se n'è andato in questioni di protocollo e le condizioni non hanno fatto progressi.`,
          ng: `La grande delegazione è stata fermata per strada e ha perso giorni prima di raggiungere Sunpu.`,
          tl: `Una delegazione ufficiale viene fermata per strada e perde tempo prezioso.` },
        { l: `Non inviare nessuno e rafforza le difese`, d: `Non aspettarti nulla dai colloqui. Fortifica Edo e attendi le mosse dell'altra parte.`,
          ok: `Le difese di Edo sono più solide. Ma al quartier generale cominciano a pensare che la sottomissione sia solo a parole.`,
          ng: `La notizia delle nuove difese è giunta al nuovo governo e ne ha rafforzato la volontà di attaccare.`,
          tl: `Nessun inviato parte ed Edo viene fortificata. Il nuovo governo è sempre più deciso ad attaccare.` }
      ],
      hist: `Katsu incontrò Yamaoka per la prima volta e, fidandosi della sua determinazione, gli affidò una lettera per Saigō. Con Masumitsu Kyūnosuke al fianco, Yamaoka attraversò gli accampamenti dell'esercito imperiale e raggiunse Sunpu. Secondo la tradizione, si annunciò così: «Passa Yamaoka Tetsutarō, vassallo di Tokugawa Yoshinobu, nemico della corte». Il 9 Yamaoka incontrò Saigō.`,
      lesson: `Il negoziato comincia scoprendo se l'altra parte è disposta ad ascoltare. Decidere che «è inutile» è di per sé una scommessa.`,
      histTl: `Yamaoka Tesshū incontrò Saigō a Sunpu`
    },
    {
      clock: `Intorno al 10° giorno del 3° mese 1868`,
      title: `Prepararsi al fallimento`,
      sit: `Yamaoka è tornato. Saigō ha posto sette condizioni, tra cui la consegna di Yoshinobu al feudo di Bizen, la resa del castello di Edo e la consegna di navi da guerra e armi. Yamaoka ha sostenuto con forza che una condizione, consegnare Yoshinobu a un altro feudo, non potrà mai essere accettata. Saigō ha accettato di lasciarla in sospeso e di incontrarti. L'incontro è il 13. L'attacco è fissato per il 15. Se i colloqui falliscono, due giorni dopo Edo sarà un campo di battaglia.`,
      rep: [
        { f: `Capo di una squadra antincendio`, t: `Le squadre antincendio di Edo si muovono alla parola dei loro capi. Diteci cosa vi serve e possiamo muoverci subito.` },
        { f: `Capo dei barcaioli`, t: `Se raduniamo le barche del porto e dei fiumi, possiamo portare i cittadini dall'altra parte della baia, a Bōsō.` },
        { f: `Un vassallo`, t: `L'esercito imperiale ha promesso di non fare del male ai cittadini di Edo. Non c'è bisogno di preoccuparsi per la città.`, why: `Nessuna promessa del genere era stata confermata. Un attacco generale avrebbe significato combattimenti strada per strada e incendi, con gravi danni per i cittadini.` }
      ],
      inv: `Hai fatto controllare i proclami del nuovo governo. Non c'è da nessuna parte la promessa di risparmiare i cittadini. Il vassallo aveva solo sentito una diceria.`,
      adv: {
        c: `Mi dicono che l'esercito imperiale non farà del male ai cittadini. Preparare incendi metterebbe solo in pericolo la gente. Puntiamo tutto sui colloqui.`,
        a: `Annuncia in tutta Edo che siamo pronti a bruciarla, e fallo sapere a loro. È la carta più forte che possiamo giocare.`,
        d: `La probabilità che i colloqui falliscano non è zero. Prepararsi a limitare i danni nel caso peggiore rende anche in termini di valore atteso.`
      },
      flawWhy: `Minerva si è fidata di una «promessa» che nessuno aveva confermato. Per riguardo alle vite, era pronta a rinunciare all'unico piano che avrebbe protetto i cittadini se i colloqui fossero falliti.`,
      opt: [
        { l: `Prepara in segreto incendi ed evacuazione`, d: `Se i colloqui falliscono, sbarra la strada all'esercito imperiale con il fuoco e porta via i cittadini in barca. Coinvolgi con discrezione nel piano i capi delle squadre antincendio e i barcaioli.`,
          ok: `I preparativi sono stati fatti senza che nessuno se ne accorgesse. All'incontro avrai un'ultima risorsa.`,
          ng: `I preparativi sono pronti, ma la voce è trapelata in alcune zone della città e l'inquietudine si diffonde.` },
        { l: `Nessun preparativo: punta tutto sui colloqui`, d: `Niente incendi, niente barche. Non fare nulla che metta a rischio la città.`,
          ok: `La città è rimasta calma. Ma vai all'incontro con poche carte da giocare.`,
          ng: `Il nuovo governo ha capito che l'ex shogunato non ha più alternative. Sei in svantaggio ancora prima di cominciare a parlare.`,
          tl: `Nessun piano per il caso di fallimento: Katsu perde forza contrattuale nei colloqui.` },
        { l: `Annuncia che sei pronto a bruciare la città`, d: `Proclama in tutta Edo che la città brucerà se i colloqui falliscono, per fare pressione sul nuovo governo.`,
          ok: `Il nuovo governo si è fatto guardingo. Ma la città è piombata nel caos e le strade si sono riempite di gente in fuga.`,
          ng: `Il proclama ha gettato la città nel panico, e nella confusione sono scoppiati incendi. Il nuovo governo accusa l'ex shogunato di tenere Edo in ostaggio.`,
          tl: `L'ex shogunato annuncia che brucerà Edo. La città cade nel panico.` }
      ],
      hist: `Si dice che Katsu abbia preparato un piano per il caso di un attacco generale: appiccare il fuoco sul cammino dell'esercito imperiale per fermarne l'avanzata e portare in salvo i cittadini in barca. Si dice anche che ne abbia parlato con il capo dei pompieri Shinmon Tatsugorō e altri. Il piano non fu mai reso pubblico né usato.`,
      lesson: `Vai a un negoziato con un piano per il caso in cui fallisca. Con una via di ripiego in mano, non sei costretto ad accettare condizioni che non puoi sopportare.`,
      histTl: `Preparò in segreto incendi ed evacuazione nel caso i colloqui fallissero`
    },
    {
      clock: `14° giorno del 3° mese 1868`,
      title: `L'incontro nella residenza di Satsuma`,
      sit: `Ieri hai incontrato Saigō nella residenza del feudo di Satsuma a Edo. Oggi è il secondo incontro. Devi dare la tua risposta alle sette condizioni. Molti ex vassalli dicono che preferirebbero combattere piuttosto che cedere il castello e le navi da guerra. L'attacco è fissato per domani.`,
      rep: [
        { f: `Fonte vicina alla legazione britannica`, t: `Il ministro Harry Parkes sarebbe fortemente contrario ad attaccare una parte che si è già sottomessa. Pare che lo abbia detto a un inviato del nuovo governo.` },
        { f: `Un tuo accompagnatore all'incontro`, t: `Saigō ha parlato come se ci fosse ancora spazio per discutere il trattamento da riservare al signore Yoshinobu.` },
        { f: `Un capitano oltranzista`, t: `Saigō non può annullare l'attacco davanti al suo esercito. I colloqui sono una trappola per prendere tempo. L'unica mossa è minacciarlo con il piano degli incendi.`, why: `Dopo quell'incontro, Saigō annullò l'attacco e tornò di persona a Kyoto per discutere le condizioni. I colloqui non erano una trappola. Una minaccia avrebbe potuto mandare a monte un accordo quasi concluso.` }
      ],
      inv: `Hai sondato qualcuno che conosce l'interno del quartier generale. Si parla della disponibilità a sospendere l'attacco. Nulla fa pensare a una trappola.`,
      adv: {
        c: `Non abbandonare la linea della sottomissione. Chiedi con garbo solo i punti a cui non possiamo rinunciare, come il trattamento del signore Yoshinobu. Anche Saigō avrà le sue ragioni per evitare uno scontro.`,
        a: `I colloqui sono una trappola. Rivela il piano degli incendi e costringilo a ritirare tutte le condizioni.`,
        d: `Se accettiamo tutte le condizioni, la probabilità di fallimento scende a zero. È la scelta più sicura.`
      },
      flawWhy: `Ares ha costruito il suo consiglio sul rapporto secondo cui i colloqui erano una trappola. Saigō era già pronto ad annullare l'attacco.`,
      opt: [
        { l: `Accetta tutte e sette le condizioni`, d: `Accetta tutto, compresa la consegna di Yoshinobu al feudo di Bizen.`,
          ok: `L'attacco è stato fermato. Ma quando i vassalli hanno saputo che il loro signore sarebbe stato consegnato a un altro feudo, si sono infuriati, e molti hanno disertato.`,
          ng: `L'accettazione delle condizioni ha scatenato gli oltranzisti e in tutta Edo sono scoppiati tafferugli.`,
          tl: `L'ex shogunato accetta tutte e sette le condizioni. I vassalli disertano in massa.` },
        { l: `Sottomettiti e chiedi clemenza per Yoshinobu`, d: `Mostra che sei pronto a consegnare il castello e le armi. Poi chiedi indulgenza, per esempio che Yoshinobu possa vivere in reclusione a Mito, il suo feudo d'origine.`,
          ok: `Saigō ha annullato l'attacco del giorno dopo. È partito per Kyoto con la tua risposta.`,
          ng: `Saigō ha rinviato l'attacco, ma il destino delle condizioni dipende ora dai colloqui di Kyoto. L'esito è ancora incerto.` },
        { l: `Rivela gli incendi ed esigi il ritiro di tutto`, d: `Digli che sei pronto a bruciare Edo e costringilo a ritirare ogni condizione.`,
          ok: `Saigō ha rinviato l'attacco. Ma nel nuovo governo si levano voci sempre più forti: non bisogna cedere alle minacce.`,
          ng: `I colloqui sono saltati. L'attacco è iniziato e in tutta Edo si sono levate le fiamme.`,
          tl: `Katsu minaccia Saigō con il piano degli incendi. I colloqui crollano e inizia l'attacco.` }
      ],
      hist: `Il 13 e il 14 Katsu e Saigō si incontrarono nelle residenze di Satsuma a Edo. Si dice che Katsu abbia chiesto un trattamento clemente, come permettere a Yoshinobu di vivere in reclusione a Mito, e abbia affrontato le modalità di consegna del castello e delle armi. Saigō annullò l'attacco del giorno seguente e tornò a Kyoto per consultarsi. Si dice anche che gli fosse giunta notizia dell'opposizione all'attacco del ministro britannico Parkes, ma gli storici discutono su quanto abbia influito sulla sua decisione.`,
      lesson: `Restringi il campo all'unico punto a cui non puoi rinunciare e cedi sul resto. Accettare tutto e rifiutare tutto rovinano entrambi un negoziato.`,
      histTl: `Katsu e Saigō si incontrarono. L'attacco a Edo fu annullato.`
    },
    {
      clock: `Inizio del 4° mese 1868`,
      title: `Il giorno della consegna del castello`,
      sit: `Dopo i colloqui di Kyoto, il nuovo governo ha annunciato le sue condizioni. Yoshinobu vivrà in reclusione a Mito. Il castello di Edo sarà consegnato l'11 del 4° mese. Saranno consegnate anche le navi da guerra e le armi. Ma corre voce che parte dell'esercito intenda lasciare il castello e combattere altrove. Enomoto Takeaki, della marina, è restio a cedere le navi. Non è ancora stato deciso quante terre conserverà la casa Tokugawa.`,
      rep: [
        { f: `Un ufficiale dell'esercito`, t: `I soldati che vogliono combattere si stanno radunando intorno a Ōtori Keisuke, il commissario della fanteria.` },
        { f: `Un funzionario delle finanze`, t: `Finché non saranno decise le terre dei Tokugawa e il futuro dei vassalli, decine di migliaia di ex vassalli non avranno di che vivere. È questa la radice della rabbia.` },
        { f: `Un capitano oltranzista`, t: `Datemi ancora un mese prima della consegna e li convincerò tutti, uno per uno.`, why: `Quel capitano non aveva alcun potere sugli altri reparti. Infatti Ōtori Keisuke e altri condussero le loro truppe fuori da Edo all'incirca al momento della consegna. Un rinvio avrebbe solo fatto capire al nuovo governo che la promessa non sarebbe stata mantenuta.` }
      ],
      inv: `Hai fatto sorvegliare i reparti. I piani di diserzione sono già molto avanzati, ben oltre ciò che un solo capitano potrebbe fermare. I soldati sono furiosi perché non vedono un futuro né per la casa Tokugawa né per sé stessi.`,
      adv: {
        c: `Mantieni la promessa sulla consegna e incalza il nuovo governo perché decida presto il futuro della casa Tokugawa. Se i vassalli vedranno una via d'uscita, la rabbia si raffredderà.`,
        a: `Consegna il castello come promesso. Lascia gli oltranzisti al loro destino.`,
        d: `Gli oltranzisti sono molti. Rinviare la consegna finché non saranno persuasi riduce al minimo la probabilità di uno scontro.`
      },
      flawWhy: `Laplace ha trattato come un dato la promessa del capitano che un rinvio avrebbe convinto tutti. Ha tralasciato che il rinvio sarebbe costato la fiducia del nuovo governo e che non esisteva un modo reale per persuaderli.`,
      opt: [
        { l: `Consegna il castello e tratta con gli oltranzisti`, d: `Consegna il castello l'11. Continua a cercare di persuadere gli oltranzisti, ma senza costringerli.`,
          ok: `Il castello di Edo è stato consegnato senza spargimento di sangue. Ma Ōtori Keisuke e altri hanno lasciato Edo con le loro truppe, e la flotta di Enomoto ha tenuto gran parte delle navi. La guerra continuerà altrove.`,
          ng: `Il castello è stato consegnato, ma lo Shōgitai si è radunato a Ueno e dentro Edo restano focolai di conflitto.` },
        { l: `Rinvia la consegna e persuadili prima`, d: `Chiedi di rimandare la data della consegna finché gli oltranzisti non saranno convinti.`,
          ok: `Il rinvio è stato concesso, ma la diffidenza del nuovo governo è cresciuta. La persuasione degli oltranzisti non fa passi avanti.`,
          ng: `Il nuovo governo ha considerato il rinvio una promessa infranta e ha ripreso a preparare un attacco generale.`,
          tl: `Katsu chiede di rinviare la consegna. Il nuovo governo ricomincia a preparare un attacco generale.` },
        { l: `Consegna e chiedi presto una decisione sulla casa`, d: `Mantieni la promessa sulla consegna. Intanto incalza il nuovo governo perché decida presto la sopravvivenza e le terre della casa Tokugawa, e usa questa decisione per mostrare ai vassalli una via per vivere.`,
          ok: `Il castello è stato consegnato senza spargimento di sangue. Poiché il futuro della casa Tokugawa è stato deciso presto, meno ex vassalli si sono uniti ai combattimenti.`,
          ng: `Il castello è stato consegnato, ma il nuovo governo non ha avuto fretta di decidere. Tuttavia la via per la sopravvivenza della casa Tokugawa è stata tracciata presto.`,
          tl: `Consegnato il castello, la sistemazione dei Tokugawa viene decisa presto e meno vassalli prendono le armi.` }
      ],
      hist: `L'11 del 4° mese il castello di Edo fu consegnato al nuovo governo e Yoshinobu partì per Mito. Ma all'incirca nello stesso periodo Ōtori Keisuke e altri condussero le loro truppe fuori da Edo e continuarono a combattere dal Kantō settentrionale fino al nord-est. Enomoto Takeaki non consegnò la maggior parte delle navi da guerra e in seguito fece rotta verso nord. Lo Shōgitai, radunatosi a Ueno, fu attaccato dall'esercito imperiale il 15 del 5° mese e sconfitto in un solo giorno. Le terre dei Tokugawa furono fissate ufficialmente a 700.000 koku a Sunpu solo più tardi, alla fine del 5° mese.`,
      lesson: `Anche quando mantieni una grande promessa, l'inquietudine rimane se chi resta indietro non vede il proprio futuro. Un accordo è completo solo quando dice come le persone vivranno dopo.`,
      histTl: `Il castello di Edo fu consegnato senza sangue. Alcuni oltranzisti lasciarono Edo.`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `Il grande incendio di Londra`,
  sub: `Quattro giorni di fuoco`,
  year: `Settembre 1666`,
  place: `Palazzo di Whitehall, Londra, Inghilterra`,
  role: `Re d'Inghilterra`,
  roleNote: `Al posto di Carlo II. Puoi anche affidare la lotta all'incendio a tuo fratello Giacomo, duca di York.`,
  meters: [`Contenimento dei danni`, `Sicurezza della popolazione`, `Ordine e fiducia`],
  intro: [
    `Settembre 1666. Londra si sta appena riprendendo dalla grande peste dell'anno precedente.`,
    `Entro le antiche mura della City, case di legno e intonaco si ammassano lungo vicoli stretti. Dopo un'estate secca, tutta la città è arida come paglia.`,
    `L'Inghilterra è in guerra con gli olandesi e i francesi, e i londinesi diventano sempre più diffidenti verso gli stranieri.`,
    `Sei re Carlo II. Domenica 2 settembre arriva la notizia: è scoppiato un incendio nella parte orientale della City.`
  ],
  endings: [
    { title: `La rinascita dalle ceneri`, text: `Molte case sono andate perdute. Ma l'incendio è stato fermato e il popolo, fidandosi della parola del re, ha cominciato a risollevarsi dalle rovine.` },
    { title: `Una capitale in cenere`, text: `L'incendio è finalmente spento. Ma le perdite sono enormi, e la paura e la rabbia della gente covano ancora.` },
    { title: `La fiducia in fumo`, text: `L'incendio ha raso al suolo la città. Nel cuore dei superstiti è rimasto solo il sospetto verso il loro re e i loro vicini.` }
  ],
  epilogue: `Nella storia, l'incendio scoppiò nelle prime ore del 2 settembre e fu in gran parte spento intorno al 6. Bruciarono circa 13.000 case, 87 chiese parrocchiali e la cattedrale di San Paolo. Si dice che circa 70.000 persone persero la casa. I morti registrati furono pochissimi, ma la morte dei poveri raramente veniva annotata, quindi il numero reale non si conosce. Quando la città fu ricostruita, nuove regole imposero che le case fossero di mattoni o di pietra. La cattedrale di San Paolo fu ricostruita su progetto di Christopher Wren.`,
  turns: [
    {
      clock: `Domenica 2 settembre, mattina`,
      title: `L'incendio di Pudding Lane`,
      sit: `Verso l'1 di notte è scoppiato un incendio nella bottega del fornaio Thomas Farriner in Pudding Lane, vicino al London Bridge. Il Lord Mayor, Sir Thomas Bloodworth, si è recato sul posto. Si dice che abbia minimizzato l'incendio e fosse restio ad abbattere case per fermarne la propagazione. Abbattere case può voler dire risarcire i proprietari. Spinto da un forte vento di levante, il fuoco si sta estendendo ai magazzini lungo il Tamigi. Per consuetudine, gli incendi nella City sono compito del Lord Mayor e dei funzionari della City.`,
      rep: [
        { f: `Funzionario del Navy Board`, t: `Il fuoco è arrivato quasi al London Bridge. Se non si abbattono le case sottovento per tagliargli la strada, non si fermerà.` },
        { f: `Funzionario della City`, t: `Il Lord Mayor dice che non è niente di grave. Lasciate alla City le faccende della City, e per mezzogiorno sarà spento.`, why: `Si dice che il Lord Mayor Bloodworth abbia preso l'incendio alla leggera. Ma tra case di legno secche e con un forte vento di levante, il fuoco era già troppo potente per essere fermato con pompe a mano e secchi.` },
        { f: `Ufficiale delle Guardie`, t: `Se mandate le Guardie, possono aiutare ad abbattere le case. Ma significa calpestare l'autorità della City.` }
      ],
      inv: `Hai fatto osservare il cielo a est da un punto elevato del palazzo. Il fumo si estende lontano lungo il fiume e il fuoco si è propagato in diverse strade. Non sembra un incendio che si spegnerà entro mezzogiorno.`,
      adv: {
        c: `Rispetta l'autorità della City, ma come re ordina di abbattere le case. È saggio evitare uno scontro con la City.`,
        a: `Sul Lord Mayor non si può contare. Affida subito la lotta all'incendio al duca di York e alle Guardie.`,
        d: `I funzionari sul posto prevedono che sarà spento entro mezzogiorno. Non sembra necessario che la Corona intervenga.`
      },
      flawWhy: `Laplace ha usato l'ottimismo dei funzionari come sua stima senza metterlo in discussione. Ha tralasciato ciò che rendeva speciale questo incendio: una città di case di legno secche e un vento forte.`,
      opt: [
        { l: `Ordina al Lord Mayor di abbattere le case`, d: `Manda un messaggero a ordinare l'abbattimento delle case in nome del re. Offri soldati in aiuto, ma lascia il comando al Lord Mayor.`,
          ok: `L'ordine del re è arrivato al Lord Mayor. Le case hanno cominciato a cadere, ma mancavano le braccia e il lavoro era troppo lento.`,
          ng: `Il Lord Mayor si è lamentato che la gente non gli obbediva. Le demolizioni non riuscivano a tenere il passo del fuoco.` },
        { l: `Affida subito il comando al duca di York`, d: `Manda le Guardie e falle abbattere le case sulla strada del fuoco agli ordini del duca di York. Chiedi ai funzionari della City di collaborare.`,
          ok: `Le Guardie si sono unite alle demolizioni, e i lavori per tagliare la strada al fuoco sono iniziati il primo giorno stesso.`,
          ng: `I funzionari della City hanno mal digerito l'interferenza reale. Il comando si è spaccato in due e sul posto regna la confusione.`,
          tl: `Il duca di York assume il comando il primo giorno. Le Guardie cominciano ad abbattere le case.` },
        { l: `Lascia fare alla City e osserva dal palazzo`, d: `Un incendio nella City è compito della City. Aspetta i rapporti.`,
          ok: `A mezzogiorno passato l'incendio bruciava ancora. La Corona è intervenuta solo dopo che si era esteso largamente.`,
          ng: `Nella notte il fuoco ha inghiottito la parte orientale della City. La gente ha cominciato a mormorare: «Cosa fa il re?».`,
          tl: `Il re si limita a osservare la risposta della City. Nella notte l'incendio si estende largamente.` }
      ],
      hist: `Carlo II seppe dell'incendio da Samuel Pepys, un funzionario del Navy Board giunto a palazzo. Tramite Pepys il re ordinò al Lord Mayor di abbattere le case per fermare il fuoco e disse che avrebbe mandato soldati. Ma il primo giorno la gestione fu lasciata al Lord Mayor. Si dice che il Lord Mayor si sia lamentato che la gente non gli obbediva, e le demolizioni non riuscirono a tenere il passo del fuoco.`,
      lesson: `Difendere competenze e precedenti può rallentare la prima risposta a una crisi. Sia la velocità del fuoco, non la gerarchia dei poteri, a dettare il ritmo.`,
      histTl: `Ordinò al Lord Mayor di abbattere le case, ma lasciò il primo giorno il comando alla City`
    },
    {
      clock: `Lunedì 3 settembre`,
      title: `Un solo comando`,
      sit: `Nella notte l'incendio si è esteso. L'olio, il sego e il legname dei magazzini lungo il Tamigi stanno bruciando, e il forte vento di levante porta le scintille verso ovest. Il comando del Lord Mayor è crollato e le strade sono intasate di gente che cerca di portare via i propri averi. Hai deciso di affidare la lotta all'incendio a tuo fratello Giacomo, duca di York. La questione è come fermarlo.`,
      rep: [
        { f: `Ufficiale delle Guardie`, t: `Le strade sono piene di carri carichi di masserizie. Gli uomini che dovrebbero abbattere le case non riescono ad arrivare sul posto.` },
        { f: `Barcaiolo`, t: `Il fiume è affollato di barche cariche della roba della gente. Il prezzo di una barca è schizzato alle stelle.` },
        { f: `Portavoce dei capifamiglia`, t: `Chi ci pagherà le case che abbattete? Il fuoco si fermerà poco prima di qui. Abbattete solo le case che stanno per bruciare.`, why: `Il fuoco scavalcava i vicoli stretti. I varchi aperti proprio davanti alle fiamme venivano spesso raggiunti prima che la demolizione fosse finita.` }
      ],
      inv: `Hai fatto controllare i punti demoliti ieri. I varchi aperti proprio davanti al fuoco erano stati superati dalle scintille prima che la demolizione fosse finita.`,
      adv: {
        c: `Abbattere le case farà nascere rancore in chi ci abita. Limitiamoci a quelle che stanno per bruciare.`,
        a: `Uniamo il comando sotto il duca di York, raduniamo manodopera e abbattiamo le case tutte insieme.`,
        d: `Le strade affollate bloccano i lavori. Se prima facciamo uscire la gente, anche i lavori andranno più veloci.`
      },
      flawWhy: `Minerva ha messo al primo posto l'evitare la rabbia dei capifamiglia. Le è sfuggito il pericolo che le demolizioni non reggessero la velocità del fuoco.`,
      opt: [
        { l: `Crea posti antincendio e raduna manodopera`, d: `Agli ordini del duca di York, allestisci posti antincendio intorno alla città. Mettici cortigiani e funzionari e attira lavoratori con cibo e paga per abbattere le case.`,
          ok: `Il duca di York ha continuato a cavalcare da un posto all'altro. Gli sforzi sparsi della gente hanno cominciato a coordinarsi.`,
          ng: `I posti sono stati allestiti, ma il fuoco era così violento da scavalcare i varchi uno dopo l'altro.` },
        { l: `Abbatti solo le case che stanno per bruciare`, d: `Evita di irritare i capifamiglia e limita i lavori alle case proprio davanti al fuoco.`,
          ok: `Le proteste dei capifamiglia sono state contenute. Ma il fuoco ha superato più e più volte i varchi stretti.`,
          ng: `Il fuoco è arrivato prima che i varchi fossero finiti. Sono bruciate sia le case abbattute sia quelle lasciate in piedi.`,
          tl: `Le demolizioni sono ridotte al minimo, ma il fuoco scavalca un varco dopo l'altro.` },
        { l: `Prima evacua, poi abbatti le case`, d: `Usa soldati e funzionari per sgombrare le strade e portare persone e beni fuori dalle mura.`,
          ok: `Gli ingorghi nelle strade si sono sciolti e molti sono fuggiti al sicuro. Ma intanto il fuoco è avanzato ancora verso ovest.`,
          ng: `L'evacuazione è andata avanti, ma il ritardo nelle demolizioni ha permesso al fuoco di rafforzarsi.`,
          tl: `L'evacuazione ha la precedenza e le demolizioni slittano. L'incendio si estende più a ovest.` }
      ],
      hist: `Il 3 settembre Carlo II affidò a Giacomo, duca di York, la lotta all'incendio. Intorno alla città furono allestiti posti antincendio e si radunò manodopera. Si dice che il duca percorresse di persona i luoghi del disastro. Ciononostante il fuoco non si fermò, e quel giorno bruciò il Royal Exchange.`,
      lesson: `Quando il comando è diviso, prima unificalo. Un sistema che coinvolge chi lavora muove le persone più degli ordini.`,
      histTl: `Il duca di York prese il comando della lotta all'incendio e allestì posti antincendio`
    },
    {
      clock: `Martedì 4 settembre`,
      title: `Polvere da sparo`,
      sit: `Il fuoco sta avanzando nella parte occidentale della City e minaccia di raggiungere la cattedrale di San Paolo. Abbattere le case a mano non è abbastanza rapido. A est le fiamme si avvicinano alla Torre di Londra, dove è custodita una grande scorta di polvere da sparo. Più giù lungo il Tamigi, gli arsenali della Marina hanno operai che sanno maneggiare la polvere da sparo.`,
      rep: [
        { f: `Caposquadra dell'arsenale navale`, t: `Se facciamo saltare le case con la polvere da sparo, possiamo aprire larghi varchi molte volte più in fretta che abbattendole a mano.` },
        { f: `Guarnigione della Torre di Londra`, t: `Se il fuoco raggiunge la polveriera della Torre, tutta la zona circostante salterà in aria.` },
        { f: `Consigliere comunale della City`, t: `Far saltare le case distruggerà abitazioni che non stanno nemmeno bruciando. I risarcimenti costerebbero una cifra enorme. Continuate ad abbatterle a mano, e il fuoco si fermerà presto.`, why: `Quel giorno il fuoco si rafforzò nella parte occidentale della City, e quella notte bruciò la cattedrale di San Paolo. Le demolizioni a mano non riuscivano più a tenere il passo delle fiamme.` }
      ],
      inv: `Hai fatto far saltare una casa agli operai dell'arsenale, come prova. Un varco che a mano avrebbe richiesto mezza giornata si è aperto in un colpo solo.`,
      adv: {
        c: `Forse non riusciremo più a fermare il fuoco. Dobbiamo impegnare tutte le forze per mettere in salvo la gente.`,
        a: `Usiamo la polvere da sparo. Se prima facciamo saltare la zona intorno alla Torre, proteggiamo anche la polveriera.`,
        d: `Calcolando il costo delle esplosioni e dei risarcimenti, abbattere le case a mano comporta una perdita minore.`
      },
      flawWhy: `Laplace ha confrontato solo il costo visibile dei risarcimenti. Non ha contato le case che sarebbero bruciate perché la demolizione arrivava troppo tardi.`,
      opt: [
        { l: `Apri tagliafuoco con la polvere da sparo`, d: `Chiama dagli arsenali della Marina operai e polvere da sparo e fai saltare le case intorno alla Torre di Londra e sulla strada del fuoco. Il re e il duca di York restano sul posto.`,
          ok: `Il fuoco non è riuscito a superare i larghi varchi aperti dalle esplosioni. La Torre di Londra è salva.`,
          ng: `Le prime esplosioni hanno lasciato varchi troppo stretti e il fuoco li ha superati. Ciononostante, la zona intorno alla Torre ha tenuto.` },
        { l: `Continua ad abbattere le case a mano`, d: `Resta al metodo usato finora, per non distruggere case che non stanno bruciando.`,
          ok: `Le demolizioni sono continuate, ma riuscivano a malapena a tenere il passo del fuoco.`,
          ng: `Il fuoco è arrivato prima che le demolizioni fossero finite e i varchi sono stati superati uno dopo l'altro.`,
          tl: `Niente polvere da sparo: si continua a demolire a mano. Il fuoco avanza ancora verso ovest.` },
        { l: `Abbandona la città e porta tutti fuori le mura`, d: `Rinuncia a fermare l'incendio e usa soldati e funzionari per guidare l'evacuazione.`,
          ok: `Molti sono fuggiti al sicuro. Ma senza nessuno a fermarlo, il fuoco è penetrato in profondità nella città.`,
          ng: `Le colonne di sfollati sono cadute nel caos, e intanto il fuoco ha raggiunto i sobborghi occidentali.`,
          tl: `Si abbandona la lotta all'incendio per la sola evacuazione. Il fuoco si estende oltre la City.` }
      ],
      hist: `In quei giorni si cominciò a usare la polvere da sparo per le demolizioni. Intorno alla Torre di Londra, operai degli arsenali della Marina fecero saltare le case e salvarono la polveriera. Si dice che Carlo II e il duca di York si siano recati sul posto, abbiano passato secchi a mano e incoraggiato gli uomini al lavoro. Quella notte bruciò la cattedrale di San Paolo. Poi il vento di levante calò e i tagliafuoco cominciarono a contenere le fiamme.`,
      lesson: `Se confronti solo le perdite che vedi, ti sfuggono quelle del restare a guardare. Pesa sulla stessa bilancia il dolore di demolire e quello di lasciar bruciare.`,
      histTl: `Fece saltare case con la polvere da sparo della Marina per creare tagliafuoco`
    },
    {
      clock: `Mercoledì 5 settembre`,
      title: `La gente nei campi`,
      sit: `L'incendio comincia a perdere forza. Ma decine di migliaia di persone che hanno perso la casa si ammassano a Moorfields, appena a nord delle mura, e nei campi più a nord a Islington e Highgate. Non ci sono abbastanza tende né cibo. Sono bruciati anche i forni del pane e i mercati. Le notti d'autunno sono fredde.`,
      rep: [
        { f: `Giudice di pace`, t: `Se facciamo portare viveri dai villaggi e dalle città vicine, possiamo aprire mercati fuori le mura.` },
        { f: `Parroco`, t: `Le chiese scampate si sono offerte di custodire le cose della gente.` },
        { f: `Ufficiale delle Guardie`, t: `Le folle nei campi stanno per insorgere. L'unico modo per tenerle a bada è circondarle con i soldati.`, why: `La maggior parte della gente nei campi riusciva a stento a custodire i propri averi e a stringersi insieme. C'erano paura e rabbia, ma venivano soprattutto dal non avere cibo né un posto dove dormire.` }
      ],
      inv: `Hai mandato qualcuno nei campi a vedere com'è la situazione. La gente siede a terra, sfinita. È inquieta perché non ha cibo né un posto dove dormire.`,
      adv: {
        c: `Alla gente manca il cibo. Facciamo arrivare pane dalle contee vicine e apriamo mercati.`,
        a: `Una folla confusa può essere la scintilla del prossimo disastro. Prima mettiamo soldati di guardia e manteniamo l'ordine.`,
        d: `I magazzini reali hanno scorte per qualche giorno. Distribuirle direttamente è il modo più rapido per far arrivare il cibo.`
      },
      opt: [
        { l: `Apri mercati e fai arrivare il pane`, d: `Fai mandare pane dalle contee vicine e apri mercati provvisori fuori le mura. Ordina alle altre città di accogliere i senzatetto e di lasciarli esercitare il loro mestiere.`,
          ok: `Il pane è arrivato dalle campagne e ai mercati si sono formate le code. Sui volti è tornata un po' di calma.`,
          ng: `I viveri sono arrivati, ma la distribuzione non riusciva a reggere e nei campi la gente se li contendeva.` },
        { l: `Apri i magazzini reali e distribuisci cibo`, d: `Fai distribuire dai funzionari il cibo dei magazzini del palazzo alla gente nei campi.`,
          ok: `La gente è grata per il cibo del re. Ma ce n'è solo una certa quantità, e non durerà a lungo.`,
          ng: `La folla si è accalcata nei punti di distribuzione e ci sono stati feriti. È rimasta la rabbia per ciò che non bastava.`,
          tl: `La Corona distribuisce cibo direttamente, ma non basta e ne segue il caos.` },
        { l: `Circonda i campi con i soldati`, d: `Per prevenire una rivolta, stringi i campi con un cordone di soldati e limita gli spostamenti delle persone.`,
          ok: `Non c'è stata alcuna rivolta. Ma nei campi dove il cibo non arrivava, la gente si è indebolita.`,
          ng: `La rabbia di chi era circondato dai soldati è esplosa e qua e là sono scoppiati tafferugli.`,
          tl: `I senzatetto sono recintati dai soldati. Si diffondono rabbia e malattie.` }
      ],
      hist: `Il re ordinò alle contee vicine di mandare pane e di aprire mercati fuori le mura. Permise anche di depositare i propri beni nelle chiese e in altri edifici. Chiese alle altre città di accogliere i senzatetto e di lasciarli esercitare il loro mestiere. Ciononostante, molti vissero a lungo nei campi o in baracche di fortuna.`,
      lesson: `Quando una moltitudine è nel bisogno, portale ciò che le manca prima di cercare di controllarla. La maggior parte della rabbia nasce dalla penuria.`,
      histTl: `Fece arrivare il pane dalle campagne e aprì mercati provvisori`
    },
    {
      clock: `Da mercoledì 5 a giovedì 6 settembre`,
      title: `Le voci`,
      sit: `L'incendio è quasi spento. Ma in città si diffondono voci: «Il fuoco l'hanno appiccato francesi e olandesi». «È un complotto cattolico». Gli stranieri vengono aggrediti dalla folla per le strade, e si dice che alcuni siano stati quasi uccisi. Stai per recarti a Moorfields, dove si sono radunati i senzatetto.`,
      rep: [
        { f: `Giudice di pace di Westminster`, t: `Gli stranieri vengono aggrediti dalla folla. I funzionari ne hanno presi alcuni in custodia per proteggerli.` },
        { f: `Capitano della milizia`, t: `C'è sicuramente una banda di stranieri che ha appiccato il fuoco. Se li arrestiamo tutti in una volta, possiamo fermare il prossimo incendio.`, why: `Non fu trovata alcuna prova di incendio doloso. Anche una successiva inchiesta del Parlamento non trovò prove di un complotto. Si ritiene che il fuoco sia partito per caso nella panetteria.` },
        { f: `Ambasciata straniera`, t: `I nostri mercanti sono chiusi nelle loro case e tremano di paura. Chiediamo la protezione del re.` }
      ],
      inv: `Hai fatto verificare gli interrogatori di chi era stato arrestato con l'accusa di incendio doloso. In nessun caso c'erano prove. Tutti erano stati quasi consegnati alla folla.`,
      adv: {
        c: `Il re in persona deve presentarsi al popolo e dire che non c'è stato alcun complotto. Proteggiamo gli stranieri aggrediti.`,
        a: `Arrestiamo tutti gli stranieri in una volta. Se c'è un colpevole, questo fermerà il prossimo incendio.`,
        d: `Le voci tendono a spegnersi in pochi giorni se lasciate a sé stesse. Se interviene il re, darà solo più peso alle voci.`
      },
      flawWhy: `Ares ha trattato quel «sicuramente» del capitano della milizia come se fosse una prova. Arrestare innocenti avrebbe solo dato alle voci un sigillo ufficiale.`,
      opt: [
        { l: `Parla ai senzatetto: non fu un complotto`, d: `A Moorfields, di' alla folla che l'incendio è stato la mano di Dio e non un complotto. Prometti che il re li proteggerà e fai mettere sotto protezione gli stranieri aggrediti.`,
          ok: `Le parole del re hanno addolcito l'umore della folla. Le aggressioni agli stranieri si sono pian piano spente.`,
          ng: `Le parole del re sono state ascoltate, ma le voci non sono sparite. Si è parlato di complotto per anni.` },
        { l: `Arresta tutti gli stranieri in una volta`, d: `Per stanare gli incendiari, arresta e interroga gli stranieri in città.`,
          ok: `Le folle si sono calmate per un po'. Ma degli innocenti sono finiti in prigione e i rapporti con i paesi stranieri si sono raffreddati.`,
          ng: `Gli arresti hanno dato alle voci un sigillo ufficiale, e le aggressioni per le strade sono addirittura aumentate.`,
          tl: `Tutti gli stranieri vengono arrestati in una volta. Gli innocenti finiscono in carcere.` },
        { l: `Ignora le voci e aspetta che si spengano`, d: `Il re tace e si concentra sulla lotta all'incendio e sui viveri.`,
          ok: `Le voci si sono lentamente affievolite. Ma sono rimaste le ferite degli stranieri aggrediti.`,
          ng: `Il silenzio è stato preso per «qualcosa da nascondere», e le voci sono cresciute ancora.`,
          tl: `Il re resta in silenzio. Le aggressioni agli stranieri continuano.` }
      ],
      hist: `Si dice che il 5 settembre Carlo II abbia parlato ai senzatetto a Moorfields, dicendo loro che l'incendio era stato la mano di Dio e non un complotto. Alcuni degli stranieri aggrediti furono presi in custodia dai funzionari per la loro stessa protezione. Ciononostante, la teoria del complotto sopravvisse. Robert Hubert, un orologiaio francese, confessò di aver appiccato il fuoco e fu impiccato. In seguito si scoprì che quando l'incendio scoppiò non era nemmeno ancora arrivato a Londra.`,
      lesson: `Dopo una crisi, la gente invoca qualcuno da incolpare. Non dare un nome a una rabbia senza prove. Anche questo è compito di chi guida.`,
      histTl: `Parlò ai senzatetto a Moorfields e smentì la teoria del complotto`
    }
  ]
};

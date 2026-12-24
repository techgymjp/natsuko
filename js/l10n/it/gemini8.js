window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `La rotazione che non si fermava`,
  year: `Marzo 1966`,
  place: `Orbita terrestre, a bordo di Gemini 8`,
  role: `Comandante di Gemini 8`,
  roleNote: `Al posto di Neil Armstrong (con David Scott a bordo)`,
  meters: [`Sicurezza dell'equipaggio`, `Controllo della navicella`, `Risultati della missione`],
  intro: [
    `Marzo 1966. Sulla strada che porta agli sbarchi lunari di Apollo, gli Stati Uniti stanno sperimentando nuove tecniche con le navicelle biposto Gemini.`,
    `Per raggiungere la Luna, due veicoli spaziali devono unirsi nello spazio. Si chiama aggancio. Nessuno lo ha ancora fatto.`,
    `Il 16 marzo è stato lanciato per primo il bersaglio Agena, senza equipaggio. Circa 1 ora e 40 minuti dopo, Gemini 8 lo ha seguito in orbita.`,
    `Sei il comandante Neil Armstrong. Sul sedile accanto al tuo c'è il tuo pilota, David Scott.`
  ],
  endings: [
    { title: `Tornano entrambi`, text: `La rotazione si è fermata e voi due avete atteso i soccorsi al sicuro in mare. La missione è finita in anticipo, ma non hai mai sbagliato l'ordine delle priorità.` },
    { title: `A casa per un soffio`, text: `Ce l'avete fatta entrambi a tornare. Ma ritardi ed esitazioni vi hanno spinti più volte vicino al limite.` },
    { title: `Ancora in rotazione`, text: `Il modo di fermare la rotazione è arrivato troppo tardi.` }
  ],
  epilogue: `Nella storia, Armstrong e Scott tornarono sani e salvi. Gemini 8 realizzò il primo aggancio nello spazio, ma il volo previsto di tre giorni fu interrotto dopo circa 10 ore e 40 minuti. Si ritiene che la causa del guasto sia stata un cortocircuito elettrico nel sistema del propulsore n. 8. Tre anni dopo, Armstrong mise piede sulla Luna come comandante di Apollo 11. Scott volò in seguito con Apollo 9 e Apollo 15.`,
  turns: [
    {
      clock: `16 marzo, circa 6 ore dopo il lancio`,
      title: `Il primo aggancio`,
      sit: `Gemini 8 ha raggiunto il bersaglio Agena, senza equipaggio, già in orbita. È a breve distanza. Mai due veicoli spaziali si sono uniti nello spazio. Da terra ti hanno dato il via libera all'aggancio. Più avanti nel volo, Scott dovrà compiere una passeggiata spaziale.`,
      rep: [
        { f: `Stato dell'Agena`, t: `L'Agena mantiene un assetto stabile. I controlli da terra non hanno rilevato problemi gravi.` },
        { f: `Piano di volo`, t: `Aggancia lentamente. Un urto violento potrebbe danneggiare il collare di aggancio.` },
        { f: `Responsabile propellente`, t: `C'è molto carburante OAMS. Se ti avvicini in fretta e risparmi tempo, il resto del programma diventa più facile.`, why: `Avvicinarsi in fretta poteva danneggiare il collare di aggancio o far perdere la posizione alla navicella in un urto. Il carburante in più serviva per gli imprevisti. In effetti, il guaio successivo avrebbe consumato molto carburante OAMS.` }
      ],
      inv: `Hai affiancato l'Agena e l'hai ispezionata. Il collare di aggancio è intatto e l'assetto è stabile. Un avvicinamento lento non dovrebbe dare problemi.`,
      adv: {
        c: `È una prima assoluta. Per oggi potremmo limitarci a volare affiancati e rimandare l'aggancio.`,
        a: `Non possiamo sprecare carburante né tempo. Andiamo dritti e agganciamo. Il programma è serrato.`,
        d: `Ispezionare prima e poi agganciare lentamente offre il miglior equilibrio tra probabilità di successo e consumo di carburante.`
      },
      flawWhy: `Ares ha guardato solo il programma immediato. Affrettare un primo aggancio rischia di danneggiare il collare e brucia carburante che potrebbe servire in un'emergenza.`,
      opt: [
        { l: `Affianca, ispeziona, poi aggancia piano`, d: `Passa un po' di tempo vicino all'Agena per controllarne condizioni e assetto. Poi avvicinati lentamente e aggancia.`,
          ok: `Il muso è scivolato nel collare dell'Agena e i due veicoli si sono bloccati insieme. È il primo aggancio nello spazio. Al Centro di controllo scoppiano gli applausi.`,
          ng: `L'aggancio è riuscito. Ma l'allineamento ha richiesto più tempo del previsto.` },
        { l: `Aggancia subito per risparmiare tempo`, d: `Riduci i controlli al minimo e vai dritto.`,
          ok: `Hai agganciato. Ma l'urto è stato forte e ora ti preoccupa il collare.`,
          ng: `Sei arrivato troppo veloce e sei rimbalzato sul collare. Ci è voluto carburante per tornare in posizione.`,
          tl: `Un aggancio affrettato senza controlli danneggia il collare e spreca carburante.` },
        { l: `Rinuncia all'aggancio, vola solo affiancato`, d: `Non forzare il primo tentativo. Prova soltanto il volo in formazione.`,
          ok: `Avete volato affiancati in sicurezza. Ma l'obiettivo principale, l'aggancio, non è stato raggiunto.`,
          ng: `Il volo si è concluso con la sola formazione, e a terra temono di restare indietro sul programma.`,
          tl: `L'aggancio viene saltato e la prima unione di veicoli nello spazio è rinviata.` }
      ],
      hist: `Armstrong volò per un po' accanto all'Agena e la ispezionò. Circa sei ore e mezza dopo il lancio, si avvicinò lentamente e agganciò. Era la prima volta che due veicoli spaziali si agganciavano nello spazio.`,
      lesson: `Più un compito è nuovo, più devi dubitare delle ragioni per affrettarti. Il margine che conservi conta, più avanti, più dei minuti che risparmi.`,
      histTl: `Realizzò il primo aggancio nello spazio`
    },
    {
      clock: `Circa 30 minuti dopo l'aggancio`,
      title: `La navicella comincia a girare`,
      sit: `Ancora agganciata all'Agena, la navicella ha iniziato lentamente a rollare. Non hai contatto con le stazioni di terra. Quando usi l'OAMS (sistema di manovra e assetto orbitale) per correggere, dopo un po' il rollio ricomincia. Dopo l'aggancio, da terra ti avevano detto in sostanza: «Se i comandi dell'Agena fanno i capricci, spegneteli e volate con la Gemini».`,
      rep: [
        { f: `Indicatore di assetto`, t: `Il rollio torna ogni volta che lo fermi. Sta diventando un po' più veloce.` },
        { f: `Comunicazioni`, t: `Sei fuori portata da terra. Non puoi chiedere consiglio finché non sorvoli la prossima stazione.` },
        { f: `Prima impressione`, t: `Il sistema di comando dell'Agena è impazzito. Se non ci sganciamo ora, sballotterà tutta la navicella.`, why: `In quel momento non c'era alcuna prova che la causa fosse l'Agena. La vera causa era un propulsore della Gemini. Sganciarsi in fretta mentre si ruota, senza conoscere la causa, rischiava anche una collisione tra i due veicoli.` }
      ],
      inv: `Hai controllato il pannello di stato dell'Agena. Non c'è alcun chiaro segno che l'Agena stia eseguendo comandi. Non puoi ancora dire quale dei due veicoli sia la causa.`,
      adv: {
        c: `Prima facciamo come ha detto terra e spegniamo i comandi dell'Agena. Ci sganciamo solo quando conosciamo la causa.`,
        a: `Zittiamo l'Agena e teniamola ferma con i comandi della Gemini. Comandiamo noi.`,
        d: `Prima del volo c'erano dubbi sul sistema di controllo dell'Agena. Poiché l'Agena è la causa più probabile, la mossa migliore è sganciarsi ora.`
      },
      flawWhy: `Laplace ha confuso «prima del volo c'erano dubbi» con «la probabilità che sia la causa». Saltare le verifiche significa una grave perdita se l'ipotesi è sbagliata.`,
      opt: [
        { l: `Spegni i comandi Agena e recupera con la Gemini`, d: `Come consigliato da terra, disattiva il controllo d'assetto dell'Agena. Usa l'OAMS della Gemini per annullare il rollio.`,
          ok: `Spenti i comandi dell'Agena, il rollio ha cominciato a calare. Ma dopo un po' è ripreso.`,
          ng: `Anche con l'Agena spenta, il rollio non si ferma. Cala solo il carburante OAMS.` },
        { l: `Sganciati subito dall'Agena`, d: `Considera l'Agena la causa e allontanati il più in fretta possibile.`,
          ok: `Ti sei sganciato in sicurezza. Ma non conosci ancora la causa, e il rollio continua.`,
          ng: `Sganciandoti mentre ruotavi, i due veicoli si sono quasi toccati. Il rollio è diventato ancora più rapido.`,
          tl: `L'equipaggio si sgancia dall'Agena in piena rotazione, con la causa ancora ignota.` },
        { l: `Aspetta di poter parlare con terra`, d: `Fuori portata non puoi avere consigli. Resisti con i comandi fino alla prossima stazione.`,
          ok: `Sei riuscito a tenere l'assetto fino ad avvicinarti alla stazione successiva. Ma hai usato molto carburante.`,
          ng: `Mentre aspettavi, il rollio è accelerato e il carburante ha continuato a scendere.`,
          tl: `Il rollio accelera mentre l'equipaggio aspetta istruzioni da terra.` }
      ],
      hist: `L'equipaggio spense il controllo d'assetto dell'Agena e tentò di stabilizzare la navicella con l'OAMS della Gemini. Il rollio si attenuò per un momento, ma presto tornò più forte.`,
      lesson: `Un avvertimento ricevuto in anticipo ti aiuta a decidere di cosa sospettare per primo. Ma non stabilisce da solo la causa.`,
      histTl: `Spense i comandi dell'Agena e tentò il recupero con la Gemini`
    },
    {
      clock: `Pochi minuti dopo l'inizio del rollio`,
      title: `Sganciarsi o no?`,
      sit: `Il rollio non si ferma. I due veicoli agganciati vengono sballottati, sforzando il collare di aggancio. L'Agena porta un grosso carico di carburante. Se si rompe, nessuno sa cosa può succedere. Poi ti accorgi che il carburante OAMS della Gemini è sceso a circa il 30 per cento.`,
      rep: [
        { f: `Indicatore carburante OAMS`, t: `Resta circa il 30 per cento. Si consuma molto più in fretta del previsto.` },
        { f: `Collare di aggancio`, t: `Le forze della rotazione potrebbero danneggiare il collare o la navicella.` },
        { f: `Consiglio di terra`, t: `Ci sono dubbi sui comandi dell'Agena. La causa dev'essere l'Agena. Sganciati e il rollio si fermerà.`, why: `Il modo in cui calava il carburante mostrava che un propulsore della Gemini stava ancora sparando. La causa era il propulsore n. 8 della Gemini, bloccato in accensione. Dopo lo sgancio la Gemini era più leggera e cominciò a ruotare ancora più in fretta.` }
      ],
      inv: `Con i comandi dell'Agena ancora spenti, hai tenuto d'occhio il carburante. Continua a calare solo quello della Gemini. La causa è molto probabilmente sulla Gemini.`,
      adv: {
        c: `Dovremmo allontanarci prima che la navicella si rompa. L'Agena è piena di carburante. Mettere distanza è la mossa più sicura.`,
        a: `Riaccendiamo i comandi dell'Agena e usiamo entrambi per forzare il rollio a fermarsi.`,
        d: `Il consumo di carburante indica propulsori accesi sulla Gemini. Restiamo agganciati, spegniamo i nostri propulsori e verifichiamo.`
      },
      flawWhy: `Minerva pensava che allontanarsi fosse sicuro. Ma il carburante mostrava che la causa era la Gemini stessa. Sganciarsi con il problema ancora a bordo non avrebbe fermato il rollio.`,
      opt: [
        { l: `Sganciati e allontanati dall'Agena`, d: `Allontanati dall'Agena prima che la struttura ceda.`,
          ok: `Lo sgancio è riuscito e i due veicoli non si sono urtati. Ma la Gemini, ora più leggera, ha preso a ruotare ancora più in fretta.`,
          ng: `Appena ti sei allontanato, la rotazione è accelerata di colpo. Gli strumenti sono sempre più difficili da leggere.` },
        { l: `Resta agganciato e spegni l'OAMS per verificare`, d: `Togli alimentazione ai propulsori della Gemini. Guarda se la spinta che alimenta il rollio scompare.`,
          ok: `Con l'OAMS spento, la spinta che alimentava il rollio è scomparsa. Hai capito che la causa era sulla Gemini, e i due veicoli si sono lentamente calmati.`,
          ng: `Con l'OAMS spento, il rollio è calato. Ma il collare di aggancio aveva già subito forti sollecitazioni.`,
          tl: `L'OAMS viene spento e la causa risulta essere sulla Gemini. Il rollio si placa con i veicoli ancora agganciati.` },
        { l: `Riaccendi l'Agena e forza il rollio con entrambi`, d: `Usa anche il controllo d'assetto dell'Agena e annulla il rollio con i due veicoli.`,
          ok: `Il rollio si è attenuato per un momento. Ma la causa resta e il carburante continua a calare.`,
          ng: `I due sistemi di controllo si sono contrastati e il rollio è diventato ancora più irregolare.`,
          tl: `L'equipaggio riaccende i comandi dell'Agena per forzare il rollio e finisce il carburante.` }
      ],
      hist: `Temendo che la rotazione spezzasse il veicolo, Armstrong e Scott si sganciarono dall'Agena. Ma la Gemini era ora più leggera, e la rotazione divenne ancora più veloce.`,
      lesson: `Prima di allontanarti da un pericolo, accertati di sapere dov'è. A volte l'indizio sta nella velocità con cui scende uno strumento.`,
      histTl: `Si sganciò dall'Agena. La rotazione accelerò ancora.`
    },
    {
      clock: `Subito dopo lo sgancio`,
      title: `Un giro al secondo`,
      sit: `La Gemini ora ruota a quasi un giro al secondo. La vista ti si annebbia e gli strumenti diventano illeggibili. Se continua così, potresti perdere conoscenza. È tornato il contatto con una nave di tracciamento e Scott riferisce: «Abbiamo seri problemi qui». Lo strumento a portata di mano è l'RCS (sistema di controllo di rientro), destinato al rientro. Ma per regolamento, una volta usato l'RCS, la missione deve terminare e l'equipaggio deve tornare il prima possibile.`,
      rep: [
        { f: `Indicatore di velocità angolare`, t: `La rotazione è vicina a un giro al secondo. Sta ancora accelerando.` },
        { f: `RCS`, t: `I due anelli di propulsori di rientro non sono ancora stati usati. I serbatoi sono pieni.` },
        { f: `Ipotesi di addestramento`, t: `Anche se un propulsore resta acceso, il resto dell'OAMS può compensarlo. Continua a lavorare sulla cloche e lo fermerai.`, why: `Il propulsore n. 8 bloccato continuava a sparare e restava poco carburante OAMS. La rotazione era arrivata quasi a un giro al secondo, oltre il punto in cui la cloche poteva compensarla.` }
      ],
      inv: `Hai controllato l'indicatore del carburante OAMS. Ne resta pochissimo e la rotazione non rallenta nemmeno con la cloche a fondo corsa. È troppo tardi per fermarla con l'OAMS.`,
      adv: {
        c: `Usiamo la soluzione sicura finché siete entrambi coscienti. Si può rinunciare alla missione.`,
        a: `Basta trovare il propulsore guasto e la missione può continuare. Spegniamoli uno alla volta.`,
        d: `Usare l'RCS chiude la missione per regolamento. La probabilità attesa di proseguirla è più alta se si resiste con l'OAMS.`
      },
      flawWhy: `L'unico obiettivo di Laplace era continuare la missione. Ha tralasciato la variabile più pesante di tutte: la possibilità che l'equipaggio perdesse conoscenza.`,
      opt: [
        { l: `Spegni l'OAMS e ferma la rotazione con l'RCS`, d: `Togli alimentazione all'OAMS e accendi i propulsori di rientro RCS. Accetta che la missione finisca.`,
          ok: `Acceso l'RCS, la rotazione è rallentata a poco a poco, poi si è fermata. Provando i propulsori OAMS uno alla volta, hai scoperto che il n. 8 era bloccato in accensione.`,
          ng: `La rotazione si è fermata. Ma hai usato gran parte del carburante RCS.` },
        { l: `Resisti con i comandi OAMS`, d: `Usare l'RCS chiude la missione. Continua a combattere la rotazione con l'OAMS.`,
          ok: `La rotazione è rallentata un poco. Ma il carburante OAMS è quasi finito.`,
          ng: `Si fa tutto buio. Non riesci più a vedere gli interruttori davanti a te.`,
          tl: `Resistendo con l'OAMS, la rotazione accelera e l'equipaggio rischia di svenire.` },
        { l: `Spegni i propulsori uno a uno per trovare il guasto`, d: `Individua il propulsore bloccato in accensione e spegni solo quello.`,
          ok: `Per fortuna hai trovato presto il propulsore n. 8. Hai fermato la rotazione senza usare l'RCS.`,
          ng: `Mentre cercavi l'interruttore, la rotazione è accelerata ancora e hai cominciato a perdere conoscenza.`,
          tl: `L'equipaggio cerca il propulsore guasto in piena rotazione e perde tempo prezioso.` }
      ],
      hist: `Armstrong spense l'OAMS e accese i propulsori di rientro RCS per fermare la rotazione. Poi provò i propulsori OAMS uno a uno e scoprì che il n. 8 non aveva smesso di sparare. Nel momento di massima rotazione, si dice che i due uomini fossero vicini a perdere i sensi.`,
      lesson: `Usare lo strumento che salva le vite può costarti un altro obiettivo. Anche così, mantieni le priorità nel giusto ordine.`,
      histTl: `Fermò la rotazione con l'RCS e trovò il propulsore n. 8 guasto`
    },
    {
      clock: `Dopo l'arresto della rotazione`,
      title: `Rientro anticipato`,
      sit: `La rotazione si è fermata. Ma gran parte del carburante RCS è andata. Le regole di missione dicono che, una volta usato l'RCS, l'equipaggio deve rientrare il prima possibile. Il piano prevedeva tre giorni di volo, con la passeggiata spaziale di Scott ancora da fare. Se scendi ora, ammarerai nella zona di recupero di riserva nel Pacifico occidentale, non in quella principale nell'Atlantico.`,
      rep: [
        { f: `Centro di controllo`, t: `Confermiamo che l'RCS è stato usato. Secondo le regole, stiamo preparando un rientro anticipato.` },
        { f: `Forze di recupero`, t: `Possiamo inviare navi e aerei nella zona di riserva nel Pacifico occidentale. Ma ci vorrà più tempo che nella zona principale.` },
        { f: `Responsabile passeggiata spaziale`, t: `C'è ancora molto carburante RCS. Volate ancora un po', fate la passeggiata e poi scendete.`, why: `L'RCS era l'ancora di salvezza per mantenere l'assetto durante il rientro. Gran parte del suo carburante era andata e l'OAMS era fuori uso. Continuare a volare senza riserva poteva portare a un rientro fallito.` }
      ],
      inv: `Hai controllato il carburante RCS con il Centro di controllo. Basta per il rientro, ma non c'è quasi nulla di riserva. La causa del guasto all'OAMS è ancora ignota.`,
      adv: {
        c: `Le regole esistono proprio per questo. Scendiamo ora.`,
        a: `Sappiamo dov'è il guasto. Sarebbe un peccato rinunciare alla passeggiata spaziale dopo essere arrivati fin qui.`,
        d: `Il recupero è più affidabile nella zona principale. Volare ancora un po' e ammarare nell'Atlantico riduce il rischio di recupero.`
      },
      flawWhy: `Ares non voleva perdere i risultati della missione. Ha preso troppo alla leggera il fatto che il carburante RCS per il rientro era scarso e l'OAMS ancora guasto.`,
      opt: [
        { l: `Segui le regole: ammara subito nel Pacifico`, d: `Termina la missione e rientra verso la zona di recupero di riserva.`,
          ok: `Il rientro è andato bene. Un aereo di soccorso ha sorvolato la capsula che galleggiava e i sommozzatori hanno fissato un collare di galleggiamento. Circa tre ore dopo, un cacciatorpediniere ha raccolto entrambi.`,
          ng: `Il recupero ha richiesto molto tempo e voi due avete aspettato, dondolati dalle onde. Ma eravate entrambi salvi.` },
        { l: `Continua a volare fino all'Atlantico`, d: `Punta sulla zona di recupero principale, dove le forze di soccorso sono pronte.`,
          ok: `Sei ammarato in sicurezza nell'Atlantico. Ma volare con un guasto a bordo ha tenuto terra col fiato sospeso per ore.`,
          ng: `Con il prolungarsi del volo, il carburante RCS è sceso ancora. Non resta quasi margine per il rientro.`,
          tl: `L'equipaggio rinuncia alla zona di riserva e continua a volare con il guasto a bordo.` },
        { l: `Tieni spento il guasto e fai la passeggiata`, d: `Sai quale propulsore ha ceduto. Porta a termine quanto più possibile del piano rimanente.`,
          ok: `La passeggiata spaziale è stata breve. Ma il Centro di controllo si è opposto con forza alla violazione delle regole.`,
          ng: `Durante la passeggiata l'assetto della navicella si è perso. Il carburante RCS è sceso appena al minimo per il rientro.`,
          tl: `L'equipaggio va avanti con poco carburante RCS e forza la passeggiata spaziale.` }
      ],
      hist: `Il Centro di controllo decise per un rientro anticipato. Circa 10 ore e 40 minuti dopo il lancio, Gemini 8 ammarò nel Pacifico occidentale, a est di Okinawa. Circa tre ore dopo, il cacciatorpediniere USS Leonard F. Mason raccolse entrambi. Il volo previsto di tre giorni e la passeggiata spaziale furono annullati.`,
      lesson: `Le regole sono decisioni ragionate in tempi di calma. Subito dopo il caos è quando conviene di più fidarsene.`,
      histTl: `Rientrò in anticipo secondo le regole e ammarò nel Pacifico occidentale`
    }
  ]
};

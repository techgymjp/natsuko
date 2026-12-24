window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Il ponte aereo di Berlino`,
  sub: `Sfamare due milioni di persone dal cielo`,
  year: `Dal 1948 al 1949`,
  place: `Quartier generale del governo militare USA, Berlino, Germania`,
  role: `Governatore militare degli Stati Uniti in Germania`,
  roleNote: `Al posto del generale Lucius D. Clay e del maggior generale William H. Tunner, che diresse il ponte aereo`,
  meters: [`Scorte a Berlino Ovest`, `Fiducia dei berlinesi`, `Margine per evitare la guerra`],
  intro: [
    `Nel 1945 la Germania sconfitta fu divisa in quattro zone, occupate da Stati Uniti, Gran Bretagna, Francia e Unione Sovietica.`,
    `La capitale, Berlino, si trovava in profondità nella zona sovietica, e la città stessa era divisa tra le quattro potenze. A Berlino Ovest, la parte controllata dalle tre potenze occidentali, vivono circa due milioni di persone.`,
    `Nel giugno 1948 le potenze occidentali hanno introdotto una nuova moneta nelle loro zone. I sovietici hanno reagito con furia.`,
    `Sei il governatore militare degli Stati Uniti in Germania. È appena arrivata la notizia che la ferrovia per Berlino è ferma.`
  ],
  endings: [
    { title: `Il blocco è spezzato`, text: `Il blocco è finito senza sparare un solo colpo. I giorni passati a tenere in vita una città dal cielo hanno legato strettamente la gente di Berlino Ovest e l'Occidente.` },
    { title: `Una vittoria gelata`, text: `Berlino Ovest è salva. Ma l'inverno di scarsità è stato lungo e ha lasciato profonde ferite nelle persone e nelle loro vite.` },
    { title: `Una città abbandonata`, text: `Non sei riuscito a sostenere Berlino Ovest. La sua gente ha smesso di credere alle promesse dell'Occidente.` }
  ],
  epilogue: `Nella storia, l'Unione Sovietica revocò il blocco il 12 maggio 1949. Il ponte aereo continuò fino alla fine di settembre per accumulare scorte, e in tutto furono trasportati circa 2,3 milioni di tonnellate di rifornimenti. Circa 100 persone, tra cui equipaggi americani e britannici e lavoratori tedeschi, morirono in incidenti legati al ponte aereo. Nel corso del 1949 l'Occidente fondò l'Organizzazione del Trattato dell'Atlantico del Nord (NATO), e la Germania fu divisa in due Stati, Est e Ovest.`,
  turns: [
    {
      clock: `24 giugno 1948`,
      title: `Il blocco`,
      sit: `Adducendo «difficoltà tecniche», i sovietici hanno interrotto ogni ferrovia, strada e canale dalle zone occidentali a Berlino Ovest. È stata tagliata anche l'elettricità delle centrali del settore sovietico. Berlino Ovest ha viveri per appena un mese circa e carbone per circa un mese e mezzo. Con le vie di terra chiuse, restano solo i tre corridoi aerei che collegano le zone occidentali a Berlino. Il loro uso è stabilito per iscritto in un accordo che le quattro potenze hanno firmato dopo la guerra.`,
      rep: [
        { f: `Forze aeree USA in Europa`, t: `In Europa abbiamo circa 100 aerei da trasporto bimotori C-47. Ognuno può portare circa 3 tonnellate.` },
        { f: `Alto funzionario a Washington`, t: `Sfamare dal cielo una città di due milioni di abitanti è impossibile, per quanti aerei si radunino. Dobbiamo ritirarci da Berlino Ovest finché possiamo.`, why: `Il ponte aereo impiegò grandi aerei da trasporto C-54 e migliorò i suoi metodi. Nella primavera successiva portava in media circa 8.000 tonnellate al giorno. Il funzionario aveva giudicato il limite dalla sola capacità iniziale.` },
        { f: `Amministrazione di Berlino Ovest`, t: `La città ha bisogno di diverse migliaia di tonnellate di viveri e carbone al giorno.` }
      ],
      inv: `Hai fatto rifare i conti a esperti di trasporti. Un grande C-54 quadrimotore può portare circa 10 tonnellate. Se si radunano aerei da tutto il mondo e si vola giorno e notte, forse si può arrivare vicino a ciò che serve alla città.`,
      adv: {
        c: `Ritirarsi significa consegnare due milioni di persone ai sovietici, e mandare i carri armati rischia la guerra. In aria non c'è scontro, a meno che non aprano il fuoco.`,
        a: `Abbiamo il diritto di usare le strade. Passiamo con un convoglio armato e dimostriamo che il blocco è inutile.`,
        d: `Rispetto al fabbisogno della città, la nostra capacità attuale può coprire per via aerea meno del 10%. La scelta razionale è prepararsi al ritiro.`
      },
      flawWhy: `Laplace ha inserito il numero di aerei disponibili oggi. Non ha considerato che radunare aerei e cambiare metodi poteva moltiplicare di molte volte la capacità.`,
      opt: [
        { l: `Prepara il ritiro da Berlino Ovest`, d: `Un ponte aereo non può funzionare. Evita la guerra e porta via il personale e le scorte occidentali.`,
          ok: `I combattimenti sono stati evitati. Ma la gente di Berlino Ovest si è sentita abbandonata.`,
          ng: `Si sono diffuse voci di ritiro e Berlino Ovest è precipitata nel caos. I paesi dell'Europa occidentale hanno cominciato a dubitare delle promesse americane.`,
          tl: `L'Occidente annuncia che lascerà Berlino Ovest. Tutta Berlino passa sotto controllo sovietico.` },
        { l: `Avvia un ponte aereo`, d: `Fai volare subito gli aerei disponibili. Intanto raduna aerei più grandi da tutto il mondo.`,
          ok: `Il 26 giugno gli aerei da trasporto americani hanno cominciato a volare verso Berlino. Anche la Gran Bretagna ha avviato il suo ponte aereo. Il rombo degli aerei da trasporto sopra Berlino Ovest non si è più fermato.`,
          ng: `Il ponte aereo è partito, ma nei primi giorni ha portato solo una piccola parte di ciò che serviva alla città.` },
        { l: `Forza il blocco con un convoglio armato`, d: `Manda lungo la strada una colonna di camion scortata da truppe da combattimento.`,
          ok: `Il convoglio ha raggiunto Berlino. Ma i sovietici hanno ammassato truppe al confine di zona e chiarito che il convoglio successivo non passerà.`,
          ng: `Le truppe sovietiche hanno sbarrato la strada e il convoglio è rimasto bloccato, con le armi puntate da entrambe le parti.`,
          tl: `Un convoglio armato americano entra nella zona sovietica. Si trova di fronte le truppe sovietiche e la tensione schizza alle stelle.` }
      ],
      hist: `Clay decise di cominciare a portare i rifornimenti per via aerea. Il 26 giugno gli aerei da trasporto americani iniziarono a volare verso Berlino, e la Gran Bretagna avviò un proprio ponte aereo. Si racconta che quando Clay telefonò al generale Curtis LeMay dell'Aeronautica e chiese: «Potete trasportare carbone?», LeMay rispose: «Possiamo trasportare qualsiasi cosa».`,
      lesson: `Non giudicare solo se la tua forza attuale basta. Chiediti prima se c'è un modo per moltiplicarla.`,
      histTl: `Avviò il ponte aereo per Berlino il 26 giugno`
    },
    {
      clock: `Luglio 1948`,
      title: `Carri armati o ali?`,
      sit: `Il ponte aereo continua, ma ancora non riesce a portare ciò che serve alla città. Clay era da tempo convinto che, se un convoglio avesse percorso la strada con truppe da combattimento di scorta, i sovietici non sarebbero intervenuti. A Washington continua il dibattito se tentare. Si avvicina una riunione con il presidente.`,
      rep: [
        { f: `Stato maggiore congiunto`, t: `Le forze sovietiche intorno alla Germania superano di gran lunga quelle occidentali. In caso di scontro a terra, le forze USA a Berlino non possono resistere.` },
        { f: `Servizio informazioni locale`, t: `I sovietici non spareranno mai su un convoglio. Si limiteranno a bloccare un po' la strada per scena.`, why: `Nessuno sapeva fin dove si sarebbero spinti i sovietici. Un convoglio fermo davanti a un ponte o a una strada bloccati avrebbe dovuto scegliere tra forzare e tornare indietro. Forzare significava combattere. Tornare indietro avrebbe mostrato la debolezza dell'Occidente.` },
        { f: `Aeronautica`, t: `Se facciamo venire grandi C-54 dal Pacifico e dalla patria, possiamo portare molto di più. Ma dovremo ampliare le basi e trovare gli equipaggi.` }
      ],
      inv: `Hai fatto controllare i movimenti sovietici. Lungo la strada ci sono reparti del genio. Potrebbero chiudere un ponte dichiarandolo «in riparazione». Nessuno può dire con certezza se aprirebbero il fuoco.`,
      adv: {
        c: `Una volta partito un convoglio, non si torna indietro. Un ponte aereo si può continuare o interrompere.`,
        a: `Mostra la forza e faranno marcia indietro. Spezziamo il blocco con un convoglio.`,
        d: `Secondo le mie stime, se raduniamo i C-54, abbiamo buone probabilità di avvicinarci al tonnellaggio richiesto entro l'inverno.`
      },
      flawWhy: `Ares ha dato per scontato che i sovietici non avrebbero sparato. Quel presupposto era solo una speranza, e se era sbagliato, il prezzo era la guerra.`,
      opt: [
        { l: `Premi su Washington per un convoglio armato`, d: `Sostieni che il convoglio non sostituisce il ponte aereo. È una mossa per spezzare il blocco di petto.`,
          ok: `Alla riunione di Washington il presidente Truman ha bocciato il convoglio. Ha deciso invece di inviare altri grandi aerei da trasporto C-54 e di ampliare sul serio il ponte aereo.`,
          ng: `Il dibattito sul convoglio ha incrinato i rapporti con Washington. Ciononostante, l'ampliamento del ponte aereo è stato approvato.` },
        { l: `Punta sul ponte aereo e chiedi grandi aerei`, d: `Abbandona l'idea del convoglio. Chiedi a Washington grandi quantità di C-54 e basi più grandi.`,
          ok: `Washington ha deciso rapidamente di inviare altri C-54. Il tempo che se ne sarebbe andato in dibattiti è servito a migliorare le basi.`,
          ng: `Altri aerei sono stati approvati, ma c'è voluto tempo perché arrivassero velivoli ed equipaggi.`,
          tl: `Il governatore militare abbandona il convoglio e chiede solo altri aerei da trasporto.` },
        { l: `Tratta e ritira la nuova moneta da Berlino`, d: `Elimina la causa del blocco e fai riaprire le strade ai sovietici.`,
          ok: `Via terra ha cominciato ad arrivare qualche rifornimento. Ma la gente di Berlino Ovest l'ha visto come un cedimento dell'Occidente alle pressioni.`,
          ng: `Il ritiro della moneta non ha soddisfatto i sovietici. Hanno preteso che si fermasse del tutto la creazione di uno Stato tedesco occidentale.`,
          tl: `L'Occidente ritira la nuova moneta da Berlino. I sovietici avanzano la richiesta successiva.` }
      ],
      hist: `A luglio Clay premette con forza su Washington perché mandasse un convoglio armato lungo la strada. In una riunione a fine luglio il presidente Truman lo bocciò. Decise invece di inviare in Europa molti altri grandi aerei da trasporto C-54 e di ampliare sul serio il ponte aereo. La linea di restare a Berlino non cambiò.`,
      lesson: `Più la mossa è forte, meno devi dare per scontata la reazione dell'altra parte. Chiediti se, nel caso ti sbagli, potrai tornare indietro.`,
      histTl: `Il convoglio fu respinto e il ponte aereo ampliato con altri C-54`
    },
    {
      clock: `13 agosto 1948`,
      title: `Il venerdì nero`,
      sit: `A fine luglio è arrivato il maggior generale William Tunner per riorganizzare il ponte aereo. In guerra aveva diretto il ponte aereo sull'Himalaya, noto come «la Gobba». Ora è venerdì 13 agosto. Nuvole basse e pioggia coprono l'aeroporto di Tempelhof. Un C-54 è uscito dalla pista e ha preso fuoco, e un altro aereo si è schiantato in atterraggio. Continuano ad arrivare aerei da trasporto sopra Berlino, che girano in tondo uno sopra l'altro a quote diverse. A bordo di uno di essi c'è lo stesso Tunner.`,
      rep: [
        { f: `Torre di controllo di Tempelhof`, t: `Se li teniamo in attesa in quota, presto le nuvole si apriranno. Possiamo farli scendere uno alla volta.`, why: `Il tempo non migliorò presto. Aerei con carburante limitato, impilati a girare in un cielo stretto, non facevano che aumentare il rischio di una collisione in volo.` },
        { f: `Ufficio meteorologico`, t: `Si prevede che le nuvole basse persistano per un po'.` },
        { f: `Un pilota da trasporto`, t: `Il cielo è affollato. La radio è piena di aerei che aspettano istruzioni dalla torre.` }
      ],
      inv: `Hai controllato gli ultimi bollettini meteo. Non c'è segno che le nuvole si aprano. Gli aerei in attesa hanno solo una certa quantità di carburante.`,
      adv: {
        c: `Ci sono stati incidenti. Fermiamo l'intero ponte aereo finché non sappiamo che è sicuro.`,
        a: `Dobbiamo far atterrare più aerei possibile. Teniamoli in quota e facciamoli scendere a turno.`,
        d: `Più aerei aspettano in quota, più rapidamente cresce il rischio di collisione. Rimandiamoli tutti alla base e ricostruiamo il flusso.`
      },
      flawWhy: `Minerva si è concentrata sugli incidenti in sé. Il vero pericolo era un sistema che lasciava gli aerei accumularsi in quota con il maltempo. Fermare il ponte aereo avrebbe lasciato Berlino senza rifornimenti.`,
      opt: [
        { l: `Tienili in quota e falli atterrare a turno`, d: `Aspetta che le nuvole si aprano, poi falli scendere uno alla volta.`,
          ok: `Alcuni aerei sono scesi, ma il caos in quota è continuato. Solo per fortuna non c'è stato un incidente grave.`,
          ng: `Tra gli aerei in attesa si sono moltiplicate le mancate collisioni, e quelli a corto di carburante hanno dovuto dirottare su altri aeroporti.`,
          tl: `Gli aerei si accumulano sopra Berlino e il rischio di un incidente arriva al limite.` },
        { l: `Rimandali tutti alla base e cambia le regole`, d: `Rimanda ogni aereo che non può atterrare alla sua base in Occidente. D'ora in poi si vola a intervalli fissi e non si tenta mai un secondo atterraggio. Chi non riesce ad atterrare torna dritto a casa.`,
          ok: `Tunner ha rimandato alla base ogni aereo in quota. Da allora gli aerei volano a pochi minuti l'uno dall'altro alla stessa velocità e atterrano strumentalmente con qualsiasi tempo. Durante lo scarico gli equipaggi restano accanto agli aerei, e i camion portano loro gli spuntini.`,
          ng: `Finché tutti non si sono abituati alle nuove regole, il tonnellaggio è calato per un po'.` },
        { l: `Sospendi il ponte aereo col maltempo`, d: `Metti la sicurezza al primo posto. Trasporta il carico nelle giornate serene.`,
          ok: `Gli incidenti sono diminuiti. Ma le sole giornate serene non bastavano a trasportare abbastanza.`,
          ng: `In autunno i giorni di nebbia si sono susseguiti e gli aerei non hanno volato per giorni.`,
          tl: `Il ponte aereo si ferma nelle giornate di maltempo. La nebbia autunnale taglia drasticamente i giorni di volo.` }
      ],
      hist: `Il 13 agosto Tunner rimandò alla base tutti gli aerei in attesa in quota. Poi stabilì che ogni aereo avrebbe tentato di atterrare una sola volta e, se non ci fosse riuscito, sarebbe rientrato. Gli aerei volavano in un flusso ininterrotto a intervalli fissi e atterravano strumentalmente con qualsiasi tempo. Furono ridotti anche i tempi di scarico, e il tonnellaggio aumentò nettamente.`,
      lesson: `Quando succede un incidente, non pensare solo in termini di fermare o continuare. Ricostruisci il sistema che sta creando il pericolo.`,
      histTl: `Rimandò alla base gli aerei in attesa e riscrisse le procedure del ponte aereo`
    },
    {
      clock: `Novembre 1948`,
      title: `Carbone per l'inverno`,
      sit: `L'inverno è alle porte e Berlino è avvolta sempre più spesso da una fitta nebbia. Il tonnellaggio sta calando. La maggior parte di ciò che porta il ponte aereo è carbone. Se non ce n'è abbastanza per riscaldamento, elettricità e fabbriche, la gente non solo gelerà ma perderà anche il lavoro. A settembre il politico di Berlino Ovest Ernst Reuter ha parlato a un raduno di centinaia di migliaia di persone: «Popoli del mondo, guardate questa città». I sovietici invitano i berlinesi dell'Ovest a ritirare le razioni nel settore orientale.`,
      rep: [
        { f: `Amministrazione di Berlino Ovest`, t: `Stiamo costruendo un nuovo aeroporto a Tegel. Molti cittadini vi lavorano a mano, e dovrebbe essere presto pronto.` },
        { f: `Annuncio sovietico`, t: `Grandi numeri di berlinesi dell'Ovest si stanno iscrivendo per le razioni a Est.`, why: `Solo una piccola parte dei berlinesi dell'Ovest si iscrisse per le razioni a Est. La maggior parte scelse di sopportare il freddo e il poco cibo.` },
        { f: `Ufficio per l'energia elettrica`, t: `Se il carbone scarseggia, dovremo limitare l'elettricità nelle case a poche ore al giorno.` }
      ],
      inv: `Hai verificato con i funzionari di ogni distretto. Solo una piccola parte dei berlinesi dell'Ovest si è iscritta per le razioni a Est.`,
      adv: {
        c: `La gente comincia a rivolgersi alle razioni sovietiche. Anche solo per l'inverno, dovremmo accettare le condizioni sovietiche e riaprire le strade.`,
        a: `Facciamo venire altri aerei e portiamo il carbone, e supereremo l'inverno. Non c'è ragione di cedere adesso.`,
        d: `A parità di peso, il cibo è ciò che più mantiene in vita le persone. Tagliamo il carbone e diamo la priorità ai viveri.`
      },
      flawWhy: `Laplace ha confrontato solo le calorie degli alimenti. Se il carbone si ferma, si fermano anche elettricità, acqua, fogne e fabbriche, e tutta la vita della città crolla.`,
      opt: [
        { l: `Priorità al cibo, carbone al minimo`, d: `Assicurati che nessuno patisca la fame. Chiedi alla gente di sopportare il freddo.`,
          ok: `Il cibo è bastato. Ma i blackout si sono moltiplicati, le fabbriche si sono fermate e altre persone hanno perso il lavoro.`,
          ng: `Le centrali sono rimaste quasi senza carbone, e perfino gli ospedali e l'acquedotto hanno rischiato di fermarsi.`,
          tl: `I voli di carbone vengono ridotti. L'elettricità viene a mancare, e fabbriche e ospedali soffrono nel freddo invernale.` },
        { l: `Aggiungi aerei e porta prima il carbone`, d: `Chiedi a Washington ancora più C-54. Destina la maggior parte del carico al carbone e limita l'elettricità nelle case a poche ore al giorno. Affretta il completamento del nuovo aeroporto.`,
          ok: `Il nuovo aeroporto di Tegel è entrato in servizio. Le case avevano elettricità solo poche ore al giorno, ma la gente ha sopportato il freddo e ha cominciato a superare l'inverno.`,
          ng: `I giorni di nebbia sono continuati e il tonnellaggio è rimasto sotto il piano. La gente sta vivendo un inverno buio e freddo.` },
        { l: `Accetta le condizioni e riapri le strade`, d: `Consenti la moneta della zona sovietica a Berlino Ovest e ottieni la riapertura delle strade per l'inverno.`,
          ok: `I camion hanno ripreso a circolare. Ma l'economia di Berlino Ovest sta scivolando in mani sovietiche.`,
          ng: `Le strade si sono aperte solo in parte e i sovietici hanno limitato severamente il traffico. La gente si è sentita tradita dall'Occidente.`,
          tl: `L'Occidente accetta le condizioni sovietiche. La moneta della zona sovietica si diffonde a Berlino Ovest.` }
      ],
      hist: `Per tutto l'inverno la maggior parte del carico del ponte aereo fu carbone. L'elettricità nelle case fu limitata a poche ore al giorno, e la gente sopportò il freddo con poco riscaldamento. A Tegel i cittadini costruirono a mano un nuovo aeroporto, pronto in circa tre mesi. L'amministrazione Truman approvò l'invio di altri C-54. Solo una piccola parte dei berlinesi dell'Ovest si iscrisse per le razioni a Est.`,
      lesson: `Ciò che devi sostenere non è ogni singola cifra, ma l'intero sistema della vita quotidiana. Trova prima la parte che, fermandosi, fa crollare tutto.`,
      histTl: `Diede la priorità al carbone e costruì un nuovo aeroporto a Tegel`
    },
    {
      clock: `Aprile 1949`,
      title: `La fine del blocco`,
      sit: `In primavera il ponte aereo porta in media circa 8.000 tonnellate al giorno. Il 16 aprile ne ha trasportate circa 13.000 in un solo giorno. L'Occidente mantiene anche un controblocco che ferma le merci dirette nella zona sovietica. Alle Nazioni Unite il rappresentante sovietico ha cominciato a lasciar intendere una revoca del blocco. Alcuni pensano che i sovietici pretenderanno l'abbandono del progetto occidentale di uno Stato tedesco occidentale.`,
      rep: [
        { f: `Dipartimento di Stato`, t: `Sembra che in cambio della revoca del blocco i sovietici chiedano solo una riunione dei quattro ministri degli Esteri.` },
        { f: `Alto funzionario a Washington`, t: `I sovietici non toglieranno mai il blocco se non fermiamo la nascita di uno Stato tedesco occidentale.`, why: `Alla fine i sovietici revocarono il blocco senza che la nascita della Germania Ovest venisse fermata. L'intesa fu che entrambe le parti avrebbero tolto i loro blocchi e che i ministri degli Esteri si sarebbero riuniti.` },
        { f: `Aeronautica`, t: `Anche se il blocco viene tolto, non c'è garanzia che le vie di terra funzionino subito normalmente.` }
      ],
      inv: `Hai fatto sondare i sovietici per via diplomatica. Il loro rappresentante non sembra porre come condizione per la revoca l'arresto dello Stato tedesco occidentale.`,
      adv: {
        c: `La priorità è eliminare il rischio di guerra. Se necessario rinviamo lo Stato tedesco occidentale e assicuriamoci che il blocco finisca.`,
        a: `Il ponte aereo sta vincendo. Non dobbiamo trattare. Aspettiamo che il blocco crolli.`,
        d: `Trattando si perde poco. Ma nel caso le strade si fermino di nuovo, la cosa migliore è tenere in funzione il ponte aereo per un po'.`
      },
      flawWhy: `Minerva si è affidata al rapporto secondo cui «non ci sarà revoca se non si ferma lo Stato». In realtà il blocco finì con una concessione molto più piccola.`,
      opt: [
        { l: `Rinvia lo Stato tedesco per chiudere il blocco`, d: `Fai una grande concessione se serve, ma assicurati di porre fine al blocco.`,
          ok: `Il blocco è stato revocato. Ma i tedeschi occidentali l'hanno visto come un cedimento dell'Occidente alle pressioni.`,
          ng: `Vista la concessione, i sovietici hanno avanzato un'altra richiesta. I colloqui si sono trascinati.`,
          tl: `L'Occidente rinvia lo Stato tedesco occidentale. I sovietici chiedono di più e i colloqui si trascinano.` },
        { l: `Accetta i colloqui e continua il ponte aereo`, d: `Concorda che entrambe le parti tolgano i blocchi e che i quattro ministri degli Esteri si riuniscano. Continua ad accumulare scorte per via aerea finché le vie di terra non funzionano chiaramente.`,
          ok: `Poco dopo la mezzanotte del 12 maggio il blocco è stato tolto. Quando i primi veicoli diretti a Berlino hanno superato il posto di controllo, la folla ha esultato. Il ponte aereo è continuato fino alla fine di settembre per accumulare scorte.`,
          ng: `Il blocco è stato tolto, ma i sovietici hanno rallentato il traffico stradale con meschine procedure. Aver mantenuto il ponte aereo si è rivelato utile.` },
        { l: `Non trattare e aspetta che il blocco crolli`, d: `Il ponte aereo funziona abbastanza bene. Non c'è bisogno di andare loro incontro.`,
          ok: `Il ponte aereo è continuato. Ma nessuno poteva più dire quando il blocco sarebbe finito.`,
          ng: `Non volendo perdere la faccia, i sovietici hanno irrigidito la loro posizione. Il blocco si è trascinato ancora più a lungo.`,
          tl: `L'Occidente rifiuta di trattare. Il blocco e il ponte aereo continuano ancora più a lungo.` }
      ],
      hist: `All'inizio di maggio 1949 Stati Uniti e Unione Sovietica concordarono la fine del blocco. Il 12 maggio i sovietici tolsero il blocco e l'Occidente il suo controblocco. L'intesa prevedeva la fine di entrambi i blocchi e una riunione dei quattro ministri degli Esteri. La nascita della Germania Ovest non fu fermata, e a fine maggio fu proclamata la Legge fondamentale della Repubblica Federale di Germania. Il ponte aereo continuò fino alla fine di settembre per accumulare scorte. Clay lasciò la carica di governatore militare poco dopo la fine del blocco.`,
      lesson: `Quando la vittoria è in vista, è il momento di offrire all'altra parte un'uscita che possa accettare. Ma non fidarti completamente dell'accordo. Resta in guardia.`,
      histTl: `Il blocco fu tolto il 12 maggio`
    }
  ]
};

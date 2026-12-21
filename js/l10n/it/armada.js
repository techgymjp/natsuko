window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `L'Invincibile Armata`,
  sub: `Dieci giorni nella Manica`,
  year: `luglio 1588`,
  place: `Da Plymouth, nel sud-ovest dell'Inghilterra, risalendo la Manica`,
  role: `Lord Grande Ammiraglio d'Inghilterra`,
  roleNote: `Nei panni di Lord Howard di Effingham (Charles Howard)`,
  meters: [`Forza della flotta`, `Sicurezza dell'Inghilterra`, `Vite e morale degli uomini`],
  intro: [
    `1588. Il re Filippo II di Spagna ha deciso di invadere l'Inghilterra.`,
    `Circa 130 navi dell'Armata, con a bordo circa 30.000 soldati e marinai, fanno rotta verso nord. Il piano è ricongiungersi con l'esercito del duca di Parma nelle Fiandre e trasportarlo oltre la Manica.`,
    `La flotta inglese è composta dalle navi da guerra della regina Elisabetta I e da navi mercantili radunate per lo scontro.`,
    `Sei Lord Howard di Effingham, Lord Grande Ammiraglio d'Inghilterra. Le date seguono il calendario giuliano, in uso in Inghilterra all'epoca.`
  ],
  endings: [
    { title: `La Manica è salva`, text: `L'Armata non si avvicinò mai più alle coste inglesi. Nessuna delle tue navi fu affondata e nessun soldato nemico mise piede sul suolo inglese.` },
    { title: `Una difesa sul filo`, text: `Hai fermato l'invasione. Ma la tua flotta è malconcia e gran parte dell'Armata si è allontanata intatta. La paura di un nuovo attacco resta.` },
    { title: `Un esercito attraversa la Manica`, text: `Decisione dopo decisione, hai consegnato la Manica al nemico. L'esercito del duca di Parma si avvicina alle coste inglesi.` }
  ],
  epilogue: `Nella realtà, l'Armata tentò di tornare in patria circumnavigando la Scozia e l'Irlanda, e perse molte navi per tempeste e naufragi. Si dice che solo circa metà delle navi partite sia rientrata in Spagna, e migliaia di soldati e marinai morirono. A parte i brulotti, l'Inghilterra non perse nessuna nave in combattimento. Ma dopo la battaglia molti marinai inglesi morirono di malattie e di fame. Si racconta che Howard continuò a fare pressione sul governo perché i suoi uomini fossero trattati meglio.`,
  turns: [
    {
      clock: `19 luglio, pomeriggio`,
      title: `Nel porto di Plymouth`,
      sit: `È giunta notizia che l'Armata è comparsa al largo di Lizard, in Cornovaglia. Lungo la costa si accendono i fuochi di segnalazione uno dopo l'altro. Ma il grosso della flotta inglese è dentro il porto di Plymouth. Il vento soffia da sud-ovest dritto nel porto e la marea è contraria. Se resti, il nemico potrebbe intrappolarti all'interno. Il tuo viceammiraglio, Francis Drake, e gli altri capitani attendono i tuoi ordini.`,
      rep: [
        { f: `Capitano di una nave esploratrice`, t: `La flotta nemica è enorme e naviga verso est in una formazione serratissima.` },
        { f: `Un pilota del porto`, t: `Se stanotte tonneggiamo le navi fuori, tirandole sulle ancore, possiamo uscire dal porto anche controvento. Ma è un lavoro massacrante.` },
        { f: `Una vedetta costiera`, t: `Il nemico punta dritto su Plymouth. Se usciamo, la grande flotta ci circonderà.`, why: `La flotta spagnola mantenne la formazione e continuò a risalire la Manica verso est. Ricongiungersi con il duca di Parma era la sua priorità assoluta. Se la flotta inglese fosse rimasta in porto, sarebbe rimasta intrappolata sottovento e avrebbe perso l'occasione di inseguire il nemico da dietro.` }
      ],
      inv: `Hai fatto verificare da un'altra postazione di vedetta. Il nemico non mostra alcun segno di voler virare verso il porto. Mantiene la formazione e procede verso est.`,
      adv: {
        c: `Se quella grande flotta ci circonda fuori dal porto, non possiamo vincere. Dovremmo restare qui e combattere con l'appoggio dei cannoni del porto.`,
        a: `Dobbiamo uscire stanotte e portarci sopravvento. Se arriviamo alle loro spalle, gli attaccanti saremo noi.`,
        d: `Il nemico supera in numero la nostra flotta principale. Unirsi prima alla squadra orientale offre una probabilità di vittoria più alta.`
      },
      flawWhy: `Minerva ha creduto alla vedetta secondo cui il nemico si sarebbe lanciato nel porto. In realtà il nemico navigava verso est. Restare in porto sarebbe costato alla flotta la sua posizione di combattimento.`,
      opt: [
        { l: `Resta in porto e difenditi con i cannoni`, d: `Affronta il nemico dentro la baia, coperto dai cannoni del porto.`,
          ok: `Il nemico non è mai arrivato. Ha navigato verso est in formazione e la tua flotta è rimasta molto indietro.`,
          ng: `Mentre eri bloccato sottovento in porto, il nemico si è spinto in profondità nella Manica. Non hai modo di raggiungerlo.`,
          tl: `La flotta inglese resta a Plymouth. L'Armata naviga verso est senza opposizione.` },
        { l: `Esci stanotte e portati sopravvento`, d: `Tonneggia le navi fuori dal porto per tutta la notte. Vira in mare aperto e sbuca alle spalle del nemico, sopravvento.`,
          ok: `Al mattino del 21 gran parte della flotta era sopravvento al nemico. Ora era la tua flotta a dare la caccia.`,
          ng: `Alcune navi hanno faticato a uscire dal porto. Comunque il grosso della flotta è riuscito a portarsi alle spalle del nemico.` },
        { l: `Ripiega a est e unisciti all'altra squadra`, d: `Unisciti alla squadra che sorveglia lo Stretto di Dover, poi combatti con tutte le forze.`,
          ok: `Le tue forze sono al completo. Ma hai consegnato al nemico la metà occidentale della Manica.`,
          ng: `Nella fretta di andare a est, ti sei ritrovato davanti al nemico. Ti ha tolto il vento e sei rimasto in una cattiva posizione per combattere.`,
          tl: `La flotta inglese ripiega a est. L'Armata si muove liberamente nella Manica occidentale.` }
      ],
      hist: `Le navi di Howard e Drake furono tonneggiate fuori dal porto nella notte del 19 e il giorno seguente. Con un'ampia virata in mare aperto, al mattino del 21 erano sopravvento al nemico. Un famoso aneddoto racconta che, all'avvistamento del nemico, Drake finì la sua partita di bocce prima di salpare. Ma la storia si diffuse in epoca successiva e nessuno sa se sia vera.`,
      lesson: `Quando senti cosa sta facendo il nemico, pensa a cosa significa per la tua posizione. Scegliere la prudenza può voler dire rinunciare proprio al terreno da cui devi combattere.`,
      histTl: `Tonneggiate fuori dal porto di notte, le navi si portarono sopravvento al nemico`
    },
    {
      clock: `23 luglio, al largo di Portland Bill`,
      title: `Avvicinarsi o tenersi a distanza?`,
      sit: `Si combatte nella Manica dal 21. Il nemico non rompe la sua formazione serrata a mezzaluna. Le grandi navi spagnole sono alte sull'acqua e portano molti soldati. Se si arriva all'arrembaggio, il vantaggio è loro. Le tue navi sono più piccole e veloci e possono sparare da lontano. Ma a lunga distanza i tuoi cannoni non hanno fatto abbastanza danni da affondare nulla. Anche le munizioni scarseggiano.`,
      rep: [
        { f: `Capo cannoniere`, t: `A questa distanza i colpi li raggiungono, ma non riescono a sfondare quegli scafi spessi. Dobbiamo avvicinarci perché funzionino.` },
        { f: `Uno degli uomini di Drake`, t: `Tra la notte del 21 e il mattino seguente abbiamo preso il Rosario, una grande nave spagnola rimasta indietro. Abbiamo preso anche la polvere da sparo che aveva a bordo.` },
        { f: `Capitano di una squadra d'abbordaggio`, t: `Le navi spagnole sono lente e i loro soldati sono indeboliti dal mal di mare. Abbordiamole e saranno prede facili.`, why: `Le grandi navi spagnole trasportavano moltissimi soldati abituati a combattere a terra. L'arrembaggio era proprio il tipo di scontro in cui gli spagnoli eccellevano.` }
      ],
      inv: `Hai interrogato l'equipaggio del Rosario catturato. Dicono che ciascuna delle grandi navi porti centinaia di soldati. In un arrembaggio saresti in svantaggio.`,
      adv: {
        c: `Siamo quasi senza munizioni. Ritiriamoci per ora e aspettiamo i rifornimenti prima di combattere di nuovo.`,
        a: `Il nemico è debole. Avviciniamoci subito, abbordiamoli e prendiamo la loro ammiraglia.`,
        d: `Mantenere la distanza riduce al minimo le perdite attese. Se colpiamo solo le navi che escono dalla linea, possiamo ridurre il loro numero con costanza.`
      },
      flawWhy: `Ares ha preso per buono il rapporto secondo cui «i loro soldati sono deboli». Sui ponti spagnoli, folle di soldati aspettavano un arrembaggio.`,
      opt: [
        { l: `Avvicinati in fretta e abborda`, d: `Aggancia e prendi d'assalto le grandi navi nemiche per catturarle.`,
          ok: `Hai preso una nave, ma molti degli uomini saliti a bordo sono stati uccisi o feriti. Hai imparato a caro prezzo quanti soldati avessero.`,
          ng: `I soldati nemici sono passati in massa sulla tua nave. La nave è stata presa.`,
          tl: `La flotta inglese tenta l'arrembaggio e perde navi a favore degli spagnoli.` },
        { l: `Tieni la distanza e colpisci i ritardatari`, d: `Sfrutta la velocità per restare fuori portata e concentra il fuoco sulle navi che escono dalla linea.`,
          ok: `Non hai subito perdite gravi. La formazione nemica regge, ma l'invasione sta rallentando.`,
          ng: `La formazione nemica è solida e i tuoi cannoni fanno poco. Le munizioni sono ancora più scarse.` },
        { l: `Ritirati e aspetta le munizioni`, d: `Smetti di combattere e aspetta che polvere e palle arrivino da terra.`,
          ok: `Le munizioni sono state rifornite. Ma nel frattempo il nemico ha risalito di molto la Manica.`,
          ng: `I rifornimenti sono arrivati in ritardo e hai quasi perso di vista il nemico. Si diffonde il timore che sbarchi presso l'Isola di Wight.`,
          tl: `La flotta inglese interrompe l'inseguimento. L'Armata raggiunge l'Isola di Wight senza opposizione.` }
      ],
      hist: `La flotta inglese combatté al largo di Plymouth il 21, al largo di Portland Bill il 23 e al largo dell'Isola di Wight il 25. Continuò a combattere a distanza con i cannoni. Non riuscì ad affondare le grandi navi nemiche, ma mantenne una pressione costante sulla loro formazione. Nella notte del 21 Drake, che avrebbe dovuto guidare l'inseguimento, lasciò il suo posto e il mattino seguente catturò il Rosario, rimasto indietro.`,
      lesson: `Non combattere sul terreno che l'avversario conosce meglio. Mantieni la distanza in cui funzionano i tuoi punti di forza.`,
      histTl: `Mantenne la pressione sul nemico con il fuoco a lunga distanza`
    },
    {
      clock: `28 luglio, notte, al largo di Calais`,
      title: `Brulotti`,
      sit: `Il 27 l'Armata ha gettato l'ancora al largo di Calais, in Francia. Sembra che stia aspettando lì l'esercito del duca di Parma. Se gli uomini di Parma finiscono di imbarcarsi e prendono il mare, attraverseranno la Manica. La flotta nemica è all'ancora, ammassata. Stanotte vento e marea vanno da te verso il nemico.`,
      rep: [
        { f: `Drake`, t: `Riempiamo qualche nave logora di materiale infiammabile, diamole fuoco e lasciamola andare alla deriva verso di loro. Darò una delle mie navi.` },
        { f: `Notizie dall'Olanda`, t: `Una flotta di piccole imbarcazioni olandesi sorveglia i bassifondi delle Fiandre e sbarra l'uscita alle navi di Parma.` },
        { f: `Una spia`, t: `La flotta spagnola ha schierato piccole imbarcazioni contro i brulotti. Ogni brulotto verrà rimorchiato via. Mandarli è inutile.`, why: `Gli spagnoli tentarono davvero di rimorchiare via alcuni brulotti con piccole imbarcazioni, ma non riuscirono a fermarli tutti. Soprattutto, la flotta temeva così tanto i brulotti che le navi tagliarono le gomene delle ancore e si dispersero. La vera forza dei brulotti non stava tanto nel bruciare navi quanto nello spezzare la formazione.` }
      ],
      inv: `Hai mandato una piccola imbarcazione a osservare il nemico. Hanno davvero barche di guardia, ma poche. Si dice anche che i soldati spagnoli, ricordando le navi esplosive di Anversa di qualche anno prima, siano terrorizzati dai brulotti.`,
      adv: {
        c: `I brulotti non mettono a rischio nessuno dei nostri uomini. Non dovremmo sprecare il vento di stanotte.`,
        a: `Sono all'ancora. È il momento di lanciarci con tutte le navi e chiudere la partita qui.`,
        d: `Secondo la spia, la probabilità che i brulotti raggiungano il nemico è bassa. Bruciando le nostre navi perderemmo di più. Sorvegliare Parma è la mossa razionale.`
      },
      flawWhy: `Laplace ha calcolato solo la probabilità che i brulotti incendiassero le navi nemiche. Non ha considerato l'effetto di un nemico tanto spaventato da abbandonare le ancore e rompere la formazione.`,
      opt: [
        { l: `Lancia i brulotti stanotte`, d: `Riempi circa otto navi di materiale infiammabile e polvere da sparo, dai loro fuoco e lascia che vento e marea le portino verso il nemico.`,
          ok: `Mentre i brulotti in fiamme si avvicinavano, la flotta nemica ha tagliato le gomene ed è fuggita. In una sola notte quella formazione serrata è andata in pezzi.`,
          ng: `Alcuni brulotti sono stati rimorchiati via. Eppure la flotta nemica è stata gettata nella confusione e la sua formazione si è sfaldata.` },
        { l: `Attacca il nemico all'ancora con tutte le navi`, d: `Attacca il nemico mentre è ammassato e non può manovrare.`,
          ok: `Hai danneggiato diverse navi, ma anche a te il fuoco concentrato dei cannoni nemici è costato caro.`,
          ng: `Le navi lanciate all'attacco sono state circondate dalle grandi navi nemiche e abbordate.`,
          tl: `La flotta inglese attacca il nemico al largo di Calais e subisce gravi perdite.` },
        { l: `Trattieni i brulotti e sorveglia Parma`, d: `Non bruciare nessuna nave. Aspetta che il nemico si muova.`,
          ok: `L'esercito di Parma non è uscito. Ma al largo di Calais la flotta nemica si è riorganizzata.`,
          ng: `La flotta nemica ha mantenuto la formazione e ha continuato a prepararsi a ricevere l'esercito di Parma.`,
          tl: `Nessun brulotto viene lanciato e l'Armata mantiene la formazione al largo di Calais.` }
      ],
      hist: `Nella notte del 28 la flotta inglese lanciò otto brulotti. Si dice che Drake abbia dato una delle proprie navi. Gli spagnoli tentarono di rimorchiarne via alcuni, ma molte navi tagliarono le gomene delle ancore e fuggirono al largo, e la flotta si disperse. Si ritiene che a quel punto l'esercito di Parma non fosse ancora pronto a prendere il mare.`,
      lesson: `Non giudicare uno strumento solo dal danno diretto che provoca. Suscitare paura e confusione nell'avversario può essere il suo effetto più grande.`,
      histTl: `L'attacco dei brulotti al largo di Calais spezzò la formazione dell'Armata`
    },
    {
      clock: `29 luglio, alba`,
      title: `La galeazza incagliata`,
      sit: `La notte dei brulotti è finita. La flotta nemica, dispersa, cerca di riorganizzarsi al largo di Gravelines. Se colpisci ora, puoi attaccarla prima che si ricomponga. Intanto, davanti al porto di Calais, la galeazza nemica San Lorenzo ha perso il timone e si è incagliata nei bassifondi. È una grande nave con grandi remi e vele, e si dice che porti molti soldati e denaro. È la nave più vicina alla tua ammiraglia, l'Ark Royal.`,
      rep: [
        { f: `Vedetta`, t: `Il grosso della flotta nemica punta a nord-est verso Gravelines. Non si è ancora ricomposto.` },
        { f: `Capo cannoniere`, t: `Siamo a corto di munizioni. C'è un limite a quanto possiamo sparare.` },
        { f: `Un ufficiale dell'ammiraglia`, t: `Prendi la galeazza e abbatti un pilastro della loro flotta. Gli altri si perderanno d'animo. Non servirà inseguire il grosso della flotta.`, why: `La San Lorenzo era incagliata e già fuori combattimento. Prenderla non toglieva nulla al grosso della flotta nemica. L'unica occasione per colpire quella flotta prima che si ricomponesse era quella mattina.` }
      ],
      inv: `Hai fatto controllare la galeazza da una piccola imbarcazione. È fortemente sbandata e non può muoversi. Che tu la prenda o no, non tornerà mai in battaglia.`,
      adv: {
        c: `Una nave incagliata è una preda sicura. Meglio un guadagno certo davanti a noi che inseguire un nemico disperso.`,
        a: `Lascia la galeazza alle piccole imbarcazioni e manda tutte le navi, ammiraglia compresa, dietro al grosso della flotta. Stamattina è la nostra unica occasione.`,
        d: `In base alle munizioni rimaste, un inseguimento affonderebbe poche navi. Dovremmo prima rifornirci.`
      },
      flawWhy: `Minerva ha messo al primo posto un «guadagno certo». Prendere una nave che non poteva più muoversi non avrebbe cambiato l'esito. Il vero pericolo era che il grosso della flotta nemica si ricomponesse.`,
      opt: [
        { l: `Cattura la galeazza con la tua squadra`, d: `Lascia l'inseguimento del grosso della flotta a Drake e agli altri e guida la squadra della tua ammiraglia a prendere la San Lorenzo.`,
          ok: `Hai preso la galeazza. Intanto Drake e gli altri hanno raggiunto il grosso della flotta nemica al largo di Gravelines ed è iniziato un furioso duello di artiglieria. Ti sei unito solo ore dopo l'inizio.`,
          ng: `La cattura della galeazza ha richiesto più tempo del previsto e ha causato problemi con i cannoni francesi a terra. Sei arrivato molto tardi alla battaglia principale.` },
        { l: `Lascia la galeazza e insegui la flotta`, d: `Fai sorvegliare la nave immobile da poche piccole imbarcazioni. Guida tutte le navi, compresa la tua squadra, contro il nemico al largo di Gravelines.`,
          ok: `L'intera flotta si è abbattuta sul nemico mentre cercava di ricomporsi. Ancora più navi nemiche sono state spinte sui bassifondi.`,
          ng: `L'intera flotta ha dato la caccia, ma le munizioni si sono esaurite in fretta. Comunque hai inflitto gravi danni al nemico.`,
          tl: `L'ammiraglia di Howard partecipa all'inseguimento fin dall'inizio e le perdite spagnole a Gravelines aumentano.` },
        { l: `Ferma l'inseguimento e aspetta i rifornimenti`, d: `Non combattere con le munizioni scarse. Prima riforniscidi, poi dai la caccia.`,
          ok: `I rifornimenti sono arrivati. Ma la flotta nemica si è ricomposta ed è di nuovo pronta ad aspettare l'esercito di Parma.`,
          ng: `Mentre aspettavi i rifornimenti, il nemico ha ricostruito la sua formazione. La formazione che avevi faticato tanto a spezzare è di nuovo intera.`,
          tl: `Nessun inseguimento a Gravelines. L'Armata ricostruisce la formazione.` }
      ],
      hist: `Howard attaccò prima la San Lorenzo con la squadra della sua ammiraglia e la catturò. Intanto Drake e gli altri raggiunsero il grosso della flotta nemica al largo di Gravelines e aprirono il fuoco a distanza ravvicinata. Howard si unì alla battaglia diverse ore dopo. Diverse navi nemiche furono affondate o spinte in secca, ma verso sera il tempo cambiò e i combattimenti cessarono. La sua decisione di perdere tempo con la galeazza fu in seguito criticata.`,
      lesson: `Una preda sicura davanti a te è allettante. Ma chiediti se decide l'esito. Il momento decisivo di solito è breve.`,
      histTl: `Catturò prima la galeazza, poi si unì alla battaglia di Gravelines`
    },
    {
      clock: `2 agosto, Mare del Nord`,
      title: `Inseguire o tornare indietro?`,
      sit: `Dopo Gravelines il vento è girato e l'Armata, che era stata quasi spinta sui bassifondi, è fuggita a nord. Hai proseguito l'inseguimento attraverso il Mare del Nord e ora sei da qualche parte al largo del Firth of Forth, in Scozia. Il nemico non mostra alcun segno di tornare nella Manica e si dirige ancora più a nord. Le munizioni sono quasi finite, cibo e acqua scarseggiano. Le malattie hanno cominciato a diffondersi sulle navi. L'esercito del duca di Parma è ancora nelle Fiandre.`,
      rep: [
        { f: `Commissario di bordo`, t: `Ci restano viveri solo per pochi giorni. La birra comincia a guastarsi.` },
        { f: `Chirurgo di bordo`, t: `Sempre più marinai si ammalano di febbre e dissenteria. Di questo passo perderemo uomini prima ancora di combattere.` },
        { f: `Un giovane capitano`, t: `Il nemico è finito. Inseguiamoli ancora qualche giorno e potremo affondarli fino all'ultimo.`, why: `Alla flotta inglese non restavano quasi più munizioni. Anche se li avesse raggiunti, non aveva la forza di affondare grandi navi. Gran parte delle navi nemiche poteva ancora combattere, e un inseguimento più lungo rischiava che fame e malattie abbattessero prima la flotta inglese.` }
      ],
      inv: `Hai fatto contare munizioni e viveri a ogni nave. Quasi nessuna ha polvere a sufficienza per un vero combattimento. Il nemico continua a navigare verso nord.`,
      adv: {
        c: `Il nemico non mostra segni di voler tornare nella Manica. Fermiamo l'inseguimento, torniamo in porto, facciamo riposare gli uomini e prepariamoci per Parma.`,
        a: `Il nemico è finito. Ancora qualche giorno di inseguimento e potremo affondare il resto.`,
        d: `Le carenze si risolvono con i rifornimenti. Riforniamoci e potremo continuare l'inseguimento. Il luogo più vicino è un porto scozzese.`
      },
      flawWhy: `Ares ha creduto al giovane capitano secondo cui il nemico era finito. La flotta che stava davvero esaurendo le forze era la tua, a corto di munizioni e viveri.`,
      opt: [
        { l: `Raccogli munizioni e continua l'inseguimento`, d: `Inseguili ancora qualche giorno e affonda ciò che resta.`,
          ok: `Hai raggiunto alcune navi, ma non avevi palle da sparare. E intanto sempre più uomini si ammalavano.`,
          ng: `I viveri sono finiti e le malattie si sono diffuse nella flotta, che è rientrata in porto a fatica, incapace di combattere.`,
          tl: `La flotta inglese continua l'inseguimento nel Mare del Nord ed è logorata da malattie e fame.` },
        { l: `Ferma l'inseguimento e torna in porto`, d: `Interrompi l'inseguimento al largo del Firth of Forth e vira a sud. Ricostruisci la flotta nel caso Parma si muova.`,
          ok: `La flotta ha virato a sud. L'Armata ha circumnavigato il nord della Scozia e non è mai tornata nella Manica.`,
          ng: `La flotta è rientrata, ma molti marinai si sono ammalati in porto. Viveri e paghe per gli uomini tardano ad arrivare.` },
        { l: `Riforniscidi in Scozia e continua a inseguire`, d: `Fai scalo in un porto scozzese per viveri e acqua, riordina la flotta, poi riprendi la caccia al nemico.`,
          ok: `Hai ottenuto acqua e viveri. Ma intanto il nemico si è allontanato molto e la Manica, a sud, è rimasta poco sorvegliata.`,
          ng: `Il re di Scozia non ha dato una risposta chiara e i rifornimenti non sono arrivati. Altri uomini si sono ammalati ed eri lontano dalla Manica.`,
          tl: `La flotta inglese tenta di rifornirsi in Scozia e lascia la Manica sguarnita a lungo.` }
      ],
      hist: `Intorno al 2 agosto Howard interruppe l'inseguimento al largo del Firth of Forth e virò a sud. L'Armata compì un lungo viaggio attorno alla Scozia e all'Irlanda per tornare in patria, e lungo la rotta molte navi andarono perdute per tempeste e naufragi. Intorno al 9 agosto, si dice, la regina Elisabetta I si rivolse alle sue truppe a Tilbury: «So di avere il corpo di una donna debole e fragile; ma ho il cuore e lo stomaco di un re, e per di più di un re d'Inghilterra».`,
      lesson: `Quando la vittoria è in vista, conta le tue debolezze. Sapere quando fermare l'inseguimento è anch'esso compito di un comandante.`,
      histTl: `Interruppe l'inseguimento al largo del Firth of Forth e virò a sud`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: "L'Endurance",
  sub: "Riportali a casa vivi, tutti e 28",
  year: "1915–1916",
  place: "Mare di Weddell, Antartide",
  role: "Capo della spedizione",
  roleNote: "Al posto di Ernest Shackleton",
  meters: ["Morale della squadra", "Viveri e rifornimenti", "Forze fisiche"],
  intro: [
    "Nell'agosto 1914 la Spedizione transantartica imperiale, guidata da Ernest Shackleton, lasciò la Gran Bretagna.",
    "L'obiettivo: la prima traversata del continente antartico.",
    "Ma prima di poter toccare terra, la nave Endurance è rimasta intrappolata nella banchisa del mare di Weddell.",
    "Sei il capo di 28 uomini. Non c'è alcun contatto con il mondo esterno. Nessuno verrà ad aiutarvi."
  ],
  endings: [
    { title: "Tutti a casa", text: "Tutti i 28 uomini sono tornati a casa. Nessuno è andato perduto. L'obiettivo non è stato raggiunto, ma hai fatto il tuo dovere di capo." },
    { title: "A casa, ma a caro prezzo", text: "Molti uomini sono tornati a casa vivi. Ma in quella terra gelata hai lasciato una perdita che non si potrà mai rimediare." },
    { title: "Silenzio bianco", text: "Quando finalmente è arrivata la nave di soccorso, sull'isola non era rimasto quasi nessuno." }
  ],
  epilogue: "Storicamente, tutti i 28 uomini del gruppo dell'Endurance tornarono a casa vivi. Nessuno andò perduto. La traversata del continente non avvenne mai, ma Shackleton è ancora ricordato come un modello di guida in condizioni estreme. Dall'altra parte del continente, però, tre uomini del gruppo del mare di Ross, che stava allestendo depositi di rifornimenti, persero la vita.",
  turns: [
    {
      clock: "27 ottobre 1915",
      title: "Abbandonare la nave?",
      sit: "L'Endurance è intrappolata da nove mesi nella banchisa del mare di Weddell. La pressione del ghiaccio sta stritolando lo scafo, e l'acqua ha finalmente cominciato a entrare. Ci sono 28 uomini. La terra più vicina è a centinaia di chilometri. Non c'è modo di contattare il mondo esterno.",
      rep: [
        { f: "Capitano Frank Worsley", t: "La chiglia è storta e l'acqua continua a entrare a poppa. Le pompe non ce la fanno." },
        { f: "Un membro dell'equipaggio", t: "Se puntelliamo le paratie, la nave può reggere ancora un po'.", why: "La nave veniva stritolata dalla pressione del ghiaccio. Circa un mese dopo, il 21 novembre, l'Endurance affondò del tutto." },
        { f: "Meteorologo", t: "È arrivata la primavera e il ghiaccio comincia a rompersi. Ma i blocchi spezzati premono ancora più forte sulla nave." }
      ],
      inv: "Ispezioni la nave con il capitano Worsley. Lo scafo è deformato dal ghiaccio. Nessun puntello può bastare.",
      adv: {
        c: "La nave non reggerà. Dobbiamo lasciarla finché possiamo ancora portare via rifornimenti e scialuppe.",
        a: "Restare seduti sul ghiaccio non porterà soccorsi. Mettiamoci subito in marcia verso terra.",
        d: "La nave offre calore e una scorta di viveri. A bordo il tempo di sopravvivenza è il più lungo."
      },
      flawWhy: "Laplace ha calcolato il tempo di sopravvivenza presumendo che la nave restasse com'è. Nel modello mancava il tempo che resta prima che affondi.",
      opt: [
        { l: "Abbandona la nave e porta tutto sul ghiaccio", d: "Porta fuori le tre scialuppe, i viveri e le tende, e allestisci un campo sul ghiaccio.", ok: "Gli uomini hanno trasportato i rifornimenti con rapidità ed efficienza. Si dice che Shackleton abbia detto loro: «La nave e le scorte se ne sono andate, quindi ora andiamo a casa».", ng: "I rifornimenti sono stati salvati in tempo. Ma gli uomini sono abbattuti per la perdita della nave che era la loro casa." },
        { l: "Resta a bordo a puntellare e pompare", d: "La nave galleggia ancora. Resisti il più a lungo possibile.", ok: "La nave ha retto per un po', ma pochi giorni dopo non c'era altra scelta che fuggire. Si sono salvati pochi rifornimenti.", ng: "Nella notte lo scafo è crollato di colpo, e gli uomini sono fuggiti sul ghiaccio lasciando indietro la maggior parte dei rifornimenti.", tl: "Resta troppo a bordo e fugge dopo aver perso gran parte dei rifornimenti" },
        { l: "Parti subito sul ghiaccio verso terra", d: "Carica le scialuppe sulle slitte e incamminati verso la terra più vicina.", ok: "La marcia è iniziata, ma i cumuli di ghiaccio da pressione sbarravano la strada. In tre giorni hanno percorso solo pochi chilometri.", ng: "Trascinare le pesanti scialuppe ha sfinito gli uomini in pochi giorni. Le forze sono quasi esaurite.", tl: "Forza una marcia sul ghiaccio verso terra e sfinisce gli uomini" }
      ],
      hist: "Shackleton abbandonò la nave il 27 ottobre e allestì un campo sul ghiaccio. L'Endurance affondò il 21 novembre. Tentò anche una marcia verso terra, ma vi rinunciò quando i cumuli di ghiaccio sbarrarono la strada.",
      lesson: "Controlla se il motivo per cui pensi «va ancora bene» non si regga solo sull'ipotesi che le cose restino come sono.",
      histTl: "Abbandona la nave e si accampa sul ghiaccio"
    },
    {
      clock: "30 ottobre 1915",
      title: "Cosa portare",
      sit: "Per muoversi con le scialuppe sulle slitte, il carico va ridotto al minimo indispensabile. Viveri, tende, attrezzi da cucina, scialuppe. Anche gli effetti personali degli uomini pesano.",
      rep: [
        { f: "Vicecomandante Frank Wild", t: "Gli effetti personali degli uomini pesano in tutto diverse centinaia di chili." },
        { f: "Dottor Macklin", t: "Se la deriva si prolunga, uno spirito abbattuto sarà più pericoloso di qualsiasi ferita." },
        { f: "Un membro dell'equipaggio", t: "Le cose superflue non tengono in vita nessuno. Dobbiamo buttarle tutte.", why: "In condizioni estreme il morale era direttamente legato alla sopravvivenza. Shackleton fece conservare il banjo come «medicina vitale per la mente»." }
      ],
      inv: "Ne parli con il medico. Dice che, quando monotonia e disperazione si trascinano, insonnia e litigi si diffondono facilmente.",
      adv: {
        c: "Riduci il peso, ma non tagliare ciò che tiene uniti gli uomini.",
        a: "Se fai anche una sola eccezione, la disciplina crollerà. La stessa regola per tutti.",
        d: "Il peso ottimale degli oggetti che non aiutano a sopravvivere è zero."
      },
      flawWhy: "Laplace ha definito «ciò che aiuta a sopravvivere» solo come beni fisici. Ha escluso il morale, una risorsa invisibile.",
      opt: [
        { l: "Circa 2 libbre a testa, con eccezioni per il morale", d: "Il capo getta per primo le sue monete d'oro. Ma il banjo di Hussey viene con voi come «medicina per la mente».", ok: "Shackleton è stato il primo a gettare le monete d'oro nella neve. Gli uomini ne hanno seguito l'esempio. La notte, il suono del banjo risuonava nel campo.", ng: "Qualcuno ha brontolato, ma vedendo il capo buttare le proprie cose, la maggior parte si è adeguata." },
        { l: "Lascia decidere a ciascuno", d: "Fidati degli uomini come adulti.", ok: "Gli effetti personali erano di più, ma le lamentele poche. Il carico è pesante.", ng: "Tra chi ha molta roba e chi ne ha poca è cresciuto un senso di ingiustizia, e sono scoppiate discussioni.", tl: "Lascia il bagaglio alla scelta di ciascuno e soffre carico pesante e risentimento" },
        { l: "Il minimo per tutti. Niente superfluo", d: "Nessuna eccezione. Sii rigido sull'equità e sulla leggerezza del carico.", ok: "Il carico si è alleggerito. Ma le lunghe notti al campo si sono fatte silenziose, e gli uomini parlavano sempre meno.", ng: "Senza nulla con cui svagarsi, gli uomini sono diventati più irritabili e litigavano di più.", tl: "Vieta ogni oggetto superfluo. Il morale crolla durante la lunga deriva" }
      ],
      hist: "Shackleton limitò gli effetti personali a circa 2 libbre (circa 900 g) e, per dare l'esempio, gettò le proprie monete d'oro e le pagine di una Bibbia. Ma fece portare il banjo del meteorologo Leonard Hussey come «medicina vitale per la mente».",
      lesson: "Quando decidi, metti le risorse invisibili, come morale e fiducia, sullo stesso registro di quelle visibili.",
      histTl: "Limita gli effetti a circa 2 libbre. L'eccezione è il banjo"
    },
    {
      clock: "9 aprile 1916",
      title: "Il ghiaccio si spezza",
      sit: "La deriva dura da cinque mesi. Il ghiaccio sotto il campo ha cominciato a spaccarsi. È arrivato il momento di prendere il mare con le tre scialuppe: la James Caird, la Dudley Docker e la Stancomb Wills. Devi decidere verso quale isola dirigerti.",
      rep: [
        { f: "Capitano Frank Worsley", t: "Con queste correnti e questi venti, l'isola Elephant, a nord, è la più facile da raggiungere. Ma è disabitata e le navi di soccorso non ci passano quasi mai." },
        { f: "Vicecomandante Frank Wild", t: "L'isola Deception, a ovest, potrebbe avere una capanna e provviste per i balenieri di passaggio. Ma è lontana." },
        { f: "Un membro dell'equipaggio", t: "Sul ghiaccio, almeno, non affonderemo. Prendere il mare è più pericoloso.", why: "Il ghiaccio sotto i piedi continuava a spezzarsi in pezzi sempre più piccoli. Restarci significava finire prima o poi in mare." }
      ],
      inv: "Tu e Worsley misurate di nuovo le correnti. La corrente verso ovest è debole. Raggiungere l'isola Deception sarà molto difficile.",
      adv: {
        c: "Dobbiamo puntare a una terra che possiamo raggiungere di sicuro. Ai soccorsi penseremo dopo.",
        a: "Arrivare su un'isola disabitata non ci salverà. Scommettiamo sull'isola Deception, dove forse ci sono provviste.",
        d: "Tenendo conto delle probabilità di essere soccorsi, l'isola Deception, dove approdano i balenieri, ha il valore atteso più alto."
      },
      flawWhy: "Laplace ha confrontato solo le probabilità di soccorso una volta arrivate le scialuppe. Non ha moltiplicato per la probabilità che gli uomini cedessero prima di arrivarci.",
      opt: [
        { l: "Punta sulla vicina isola Elephant", d: "Prima di tutto, tocca terra con certezza. Ai soccorsi penserai da lì.", ok: "Dopo sette giorni in mare, il gruppo è sbarcato sull'isola Elephant. Era la prima terra che calpestavano da 497 giorni.", ng: "Molti uomini hanno riportato congelamenti nella traversata gelida. Ma tutti, senza eccezione, sono sbarcati sull'isola Elephant." },
        { l: "Punta sulla lontana isola Deception", d: "Scommetti sulle provviste e sulla possibilità di soccorso.", ok: "Dopo una traversata brutale, hanno raggiunto l'isola. Ma nella capanna c'era ben poco.", ng: "La corrente li ha respinti, e le scialuppe hanno vagato per giorni nel mare in tempesta. Gli uomini sono allo stremo.", tl: "Punta sull'isola Deception ma è respinto dalla corrente" },
        { l: "Resta sul ghiaccio", d: "Aspetta sul ghiaccio un'occasione migliore invece di prendere il mare.", ok: "Il ghiaccio ha retto per un po', ma alla fine non c'è stata altra scelta che prendere il mare.", ng: "Nella notte il ghiaccio si è spaccato, e alcuni uomini sono quasi finiti in mare con la tenda.", tl: "Resta sul ghiaccio e si salva a stento quando si spezza" }
      ],
      hist: "Il gruppo salì sulle scialuppe il 9 aprile. Dopo sette giorni in mare sbarcò sull'isola Elephant il 15 aprile. Era la prima volta che toccava terra da 497 giorni.",
      lesson: "Non confrontare solo le probabilità dell'esito migliore. Moltiplicale per la probabilità di fallire prima di arrivarci.",
      histTl: "Sbarco sull'isola Elephant. La prima terra in 497 giorni"
    },
    {
      clock: "24 aprile 1916",
      title: "La scelta dei sei",
      sit: "Sull'isola Elephant non arriveranno soccorsi. A circa 1.300 km, la Georgia del Sud ha una stazione baleniera. L'unico modo è attraversare il mare più burrascoso del mondo sulla James Caird, una barca lunga circa 7 m. Puoi portare cinque uomini. La vita dei 22 che restano dipende anche da chi sceglierai.",
      rep: [
        { f: "Vicecomandante Frank Wild", t: "Penserò io agli uomini che restano." },
        { f: "Capitano Frank Worsley", t: "Sono l'unico che sa navigare orientandosi con le stelle." },
        { f: "Un membro dell'equipaggio", t: "Il carpentiere McNish una volta ha disobbedito agli ordini del capo. Non dovrebbe venire.", why: "McNish era un abile carpentiere, indispensabile per modificare la barca. Si ritiene che Shackleton volesse tenere d'occhio i malcontenti, per evitare guai tra chi restava." }
      ],
      inv: "Osservi gli uomini che resteranno sull'isola. Se i brontoloni restano insieme, per Wild sarà difficile mantenere l'ordine.",
      adv: {
        c: "Se resti, i 22 sull'isola si sentiranno al sicuro. Lascia la traversata a Worsley, l'esperto.",
        a: "È una traversata brutale. Porta solo uomini forti che obbediscono agli ordini.",
        d: "La combinazione che massimizza insieme le probabilità di riuscita e la stabilità di chi resta è portare con sé i malcontenti."
      },
      flawWhy: "Minerva si è concentrata sulla serenità dei 22 sull'isola. Ma ha sottovalutato il rischio che il capo rinunci alla traversata più pericolosa, quella che richiedeva la volontà più forte.",
      opt: [
        { l: "Porta gli esperti e i brontoloni", d: "Il navigatore Worsley, il leale Tom Crean, il carpentiere McNish, Vincent e McCarthy. Tieni i malcontenti dove puoi controllarli.", ok: "McNish ha coperto la barca con un ponte e l'ha adattata per resistere al mare grosso. Sull'isola i 22 hanno mantenuto l'ordine sotto Wild.", ng: "La traversata è stata brutale oltre ogni parola. Eppure gli uomini che brontolavano hanno lavorato quanto chiunque altro." },
        { l: "Scegli solo uomini forti e obbedienti", d: "In una traversata pericolosa conta soprattutto che siano facili da guidare.", ok: "La traversata è partita bene. Ma i malcontenti rimasti sull'isola stanno guastando l'umore del gruppo.", ng: "La barca non era stata adattata bene, e hanno lottato senza sosta contro l'acqua. Sull'isola sono scoppiati litigi.", tl: "Salpa solo con uomini obbedienti. La discordia si diffonde tra chi resta sull'isola" },
        { l: "Resta sull'isola e affida la traversata", d: "Avere il capo al loro fianco sarà il più grande sostegno per i 22.", ok: "Worsley ha guidato la barca in modo magistrale. Ma per organizzare i soccorsi serviva la capacità di persuasione del capo.", ng: "Il gruppo in barca ha esitato a ogni decisione difficile e ha scelto il punto d'approdo sbagliato.", tl: "Il capo resta sull'isola e affida la traversata ai suoi uomini" }
      ],
      hist: "Shackleton partì di persona. Con lui c'erano Worsley, Crean, McNish, Vincent e McCarthy. Si ritiene che portare McNish e Vincent, che avevano mostrato malcontento, servisse in parte a evitare discordie sull'isola. Sull'isola Wild tenne uniti i 22 uomini.",
      lesson: "Quando scegli le persone, guarda oltre le capacità. Pensa a che cosa succederà al gruppo che resta se togli quella persona.",
      histTl: "La James Caird salpa. Sei uomini affrontano circa 1.300 km"
    },
    {
      clock: "10 maggio 1916",
      title: "Il lato sbagliato dell'isola",
      sit: "Dopo 16 giorni di navigazione hanno raggiunto la Georgia del Sud. Ma sono approdati nella baia King Haakon, sulla costa meridionale, opposta a quella settentrionale dove si trovano le stazioni baleniere. La barca è malridotta e due uomini sono troppo deboli per muoversi. Tra loro e la stazione baleniera di Stromness si alzano ghiacciai e montagne che nessuno ha mai attraversato.",
      rep: [
        { f: "Capitano Frank Worsley", t: "Girare intorno all'isola via mare sono circa 240 km. Questa barca non può più farcela." },
        { f: "Carta geografica", t: "L'interno dell'isola sulla carta è quasi bianco." },
        { f: "Un membro dell'equipaggio", t: "I balenieri passeranno pure da questa baia. Se aspettiamo, ci troveranno.", why: "La costa meridionale era fuori dalle rotte dei balenieri. L'inverno era alle porte, e aspettando non c'era quasi nessuna possibilità di essere trovati." }
      ],
      inv: "Perlustri la baia. Non c'è segno di persone, né traccia che i balenieri siano mai passati di qui.",
      adv: {
        c: "Affrontare montagne sconosciute in queste condizioni di sfinimento è imprudente. Recuperiamo le forze e aspettiamo i soccorsi.",
        a: "Chi può muoversi dovrà attraversare le montagne. Non c'è altra strada.",
        d: "La probabilità di attraversare montagne sconosciute non si può stimare. La rotta via mare, nota, è un rischio calcolabile."
      },
      flawWhy: "Laplace ha scambiato «un rischio che si può calcolare» per «un rischio piccolo». Fare 240 km intorno all'isola in un mare agitato con una barca malridotta si poteva calcolare, ma era estremamente pericoloso.",
      opt: [
        { l: "Attraversa le montagne in tre", d: "Tu, Worsley e Crean partite con l'attrezzatura più essenziale. Gli uomini indeboliti restano nella baia.", ok: "Dopo 36 ore di cammino hanno sentito il fischio a vapore della stazione baleniera di Stromness. I tre sono arrivati alla stazione.", ng: "Lungo la strada, per scendere prima del buio, i tre si sono seduti su una corda arrotolata e sono scivolati giù per un pendio. Pieni di lividi, hanno raggiunto la stazione." },
        { l: "Gira intorno all'isola via mare", d: "Rattoppa la barca malridotta e raggiungi la stazione baleniera via mare.", ok: "Per miracolo il tempo ha retto, e in pochi giorni hanno raggiunto la stazione baleniera.", ng: "Appena al largo li ha colpiti una tempesta, e sono dovuti tornare nella baia.", tl: "Tenta di girare l'isola con la barca malridotta ed è fermato da una tempesta" },
        { l: "Aspetta i soccorsi nella baia", d: "Riposa e recupera le forze in attesa di una nave di passaggio.", ok: "Qualche settimana dopo, una nave di passaggio li ha trovati per caso. Ma i 22 sull'isola Elephant hanno dovuto aspettare tutto l'inverno.", ng: "Non è arrivata nessuna nave. L'inverno incombe e i viveri stanno finendo.", tl: "Continua ad aspettare i soccorsi nella baia. L'inverno incombe" }
      ],
      hist: "Il 19 maggio Shackleton, Worsley e Crean partirono per attraversare le montagne. Camminarono per 36 ore e raggiunsero la stazione baleniera di Stromness il 20 maggio. La banchisa ostacolò il salvataggio dei 22 uomini sull'isola Elephant, e riuscì solo il quarto tentativo. Il 30 agosto 1916 la Yelcho della Marina cilena li portò via tutti.",
      lesson: "Anche restare fermi è una scelta. Misura con lo stesso metro le probabilità dell'attesa e quelle del muoversi.",
      histTl: "La Yelcho salva i 22 sull'isola Elephant. Tutti tornano a casa vivi"
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Battaglia di Okehazama`,
  sub: `Colpisci il cuore dell'esercito`,
  year: `1560`,
  place: `Dal castello di Kiyosu a Okehazama, provincia di Owari`,
  role: `Signore della guerra di Owari`,
  roleNote: `Al posto di Oda Nobunaga`,
  meters: [`Forza dell'esercito`, `Morale dei vassalli`, `Conoscenza del nemico`],
  intro: [
    `Quinto mese del 1560. Imagawa Yoshimoto, signore di Suruga, Tōtōmi e Mikawa, ha portato un grande esercito in Owari.`,
    `Nessuno conosce l'esatta consistenza delle sue forze. Le stime vanno da 20.000 a 40.000 uomini. Gli Oda ne hanno solo una frazione.`,
    `Nell'Owari orientale i forti degli Oda circondano i castelli di Narumi e Ōdaka, in mano agli Imagawa.`,
    `Sei Oda Nobunaga di Owari. Al castello di Kiyosu, un rapporto dopo l'altro dice che l'esercito Imagawa si sta avvicinando.`
  ],
  endings: [
    { title: `La testa del generale nemico`, text: `La testa di Imagawa Yoshimoto è stata portata davanti a te. In inferiorità numerica, hai puntato tutto sull'unico punto che decideva la battaglia, e hai vinto.` },
    { title: `Owari resiste a stento`, text: `Owari è sopravvissuta, a malapena. Ma il grande esercito Imagawa è ancora intatto, e il confine resta teso.` },
    { title: `La caduta di Owari`, text: `Il grande esercito Imagawa ha inghiottito Owari. Il nome del clan Oda resta una piccola nota a margine della storia.` }
  ],
  epilogue: `Nella storia, Imagawa Yoshimoto fu ucciso in questa battaglia. Matsudaira Motoyasu, che era al castello di Ōdaka e in seguito divenne Tokugawa Ieyasu, tornò al castello di Okazaki e ruppe con gli Imagawa. Intorno al 1562 strinse con Nobunaga l'alleanza nota come Alleanza di Kiyosu. Dopo questi eventi il clan Imagawa perse rapidamente potere. La battaglia di Okehazama rese celebre il nome di Nobunaga. Gli storici discutono ancora sui dettagli della battaglia, soprattutto sul percorso seguito da Nobunaga per raggiungere il quartier generale nemico.`,
  turns: [
    {
      clock: `18° giorno del 5° mese, notte`,
      title: `Notte al castello di Kiyosu`,
      sit: `Il grande esercito di Imagawa Yoshimoto è entrato in Owari. Le forze Imagawa hanno già preso posizione al castello di Kutsukake, e si dice che stanotte Matsudaira Motoyasu abbia portato rifornimenti nel castello di Ōdaka. Entro il mattino i forti di Marune e Washizu, che sorvegliano Ōdaka, saranno probabilmente attaccati. Gli Oda possono schierare al massimo poche migliaia di uomini. I vassalli anziani riuniti al castello di Kiyosu ti esortano a resistere dentro le mura.`,
      rep: [
        { f: `Vassallo anziano`, t: `Se teniamo il castello di Kiyosu, possiamo resistere per un po'. L'esercito Imagawa è enorme. In campo aperto non abbiamo speranze.` },
        { f: `Capo degli esploratori`, t: `Gli Imagawa usano i castelli di Narumi e Ōdaka come base. Sembra che abbiano finito di portare rifornimenti a Ōdaka.` },
        { f: `Uno dei vassalli`, t: `Un esercito così lontano da casa non riesce a sfamarsi. Se teniamo il castello, torneranno a Suruga in pochi giorni.`, why: `Gli Imagawa avevano un appoggio dentro Owari, a Narumi e Ōdaka, e i rifornimenti erano già arrivati a Ōdaka. Se Nobunaga si fosse chiuso nel castello, non c'era alcun alleato che venisse in suo soccorso. Probabilmente sarebbe rimasto isolato mentre i forti cadevano uno dopo l'altro.` }
      ],
      inv: `Hai mandato esploratori a osservare Narumi e Ōdaka. Entrambi i castelli hanno truppe e scorte Imagawa, pronte per una lunga permanenza. Non c'è segno che qualche signore vicino stia per inviare aiuti.`,
      adv: {
        c: `In inferiorità numerica, la mossa classica è tenere il castello. Prima o poi gli Imagawa finiranno il cibo e si ritireranno.`,
        a: `Usciamo stanotte con tutte le forze e affrontiamoli al confine. Se aspettiamo, i forti cadranno e basta.`,
        d: `Ci superano di diverse volte. Le nostre probabilità sono basse in campo aperto e basse in un assedio. Il miglior valore atteso è tenere nascoste le carte finché il nemico non mostra un punto debole.`
      },
      flawWhy: `Minerva ha presunto che un esercito lontano da casa si sarebbe presto ritirato. In realtà gli Imagawa avevano castelli e scorte dentro Owari e potevano restare a lungo.`,
      opt: [
        { l: `Resisti nel castello di Kiyosu`, d: `Rinforza le difese del castello e aspetta che l'esercito Imagawa si ritiri.`,
          ok: `Le difese del castello sono solide. Ma gli uomini nei forti cominciano a sentirsi abbandonati.`,
          ng: `L'esercito Imagawa ha preso i forti uno a uno e ha cominciato a stringersi attorno a Kiyosu. Il morale nel castello cala di giorno in giorno.`,
          tl: `Nobunaga si chiude nel castello di Kiyosu. L'esercito Imagawa prende i forti di Owari uno dopo l'altro.` },
        { l: `Non svelare nulla e attendi il momento`, d: `Congeda i vassalli senza una decisione. Tieniti pronto a muoverti appena il piano del nemico sarà chiaro.`,
          ok: `Il consiglio di guerra è finito in chiacchiere. I vassalli anziani se ne sono andati inquieti, ma nulla del piano degli Oda è giunto agli Imagawa.`,
          ng: `I vassalli anziani sussurravano: «Quando la fortuna si esaurisce, anche lo specchio della saggezza si appanna». L'inquietudine si diffonde nel clan.` },
        { l: `Esci stanotte con tutto l'esercito`, d: `Raduna tutti gli uomini che puoi e marcia nella notte verso i forti di confine.`,
          ok: `Gli uomini sono partiti con slancio, ma le file si sono sfaldate sulle strade buie. Affronterai il grande esercito con soldati stanchi.`,
          ng: `Gli esploratori Imagawa hanno avvistato la marcia notturna. Il grande esercito vi aspettava, e hai perso molti uomini.`,
          tl: `Nobunaga esce di notte. L'esercito Imagawa in attesa gli infligge pesanti perdite.` }
      ],
      hist: `Secondo lo Shinchō Kōki, la cronaca della vita di Nobunaga, quella notte Nobunaga non parlò della guerra. Chiacchierò di cose di poco conto e rimandò a casa i vassalli. Si dice che i vassalli anziani abbiano commentato sgomenti: «Quando la fortuna si esaurisce, anche lo specchio della saggezza si appanna». Nessuno sa che cosa pensasse Nobunaga quella notte, se resistere nel castello o uscire in campo.`,
      lesson: `Quando sei in inferiorità numerica, tieni nascoste le carte per poter scegliere il momento di agire. Ma il silenzio ha un prezzo: l'inquietudine di chi ti segue.`,
      histTl: `Non svelò alcun piano al consiglio di guerra e congedò i vassalli`
    },
    {
      clock: `19° giorno del 5° mese, prima dell'alba`,
      title: `I forti sotto attacco`,
      sit: `Prima dell'alba arrivano messaggeri dai forti di Marune e Washizu. L'attacco degli Imagawa è cominciato. Le truppe di Matsudaira Motoyasu stanno assaltando Marune. Da Kiyosu ad Atsuta ci sono circa 12 km, e i forti sono ancora più lontani. I tuoi vassalli non sono ancora tutti radunati al castello.`,
      rep: [
        { f: `Messaggero del forte di Marune`, t: `Il nemico attacca da prima dell'alba. Gli uomini nel forte combattono duramente.` },
        { f: `Ufficiale della guardia del castello`, t: `Molti vassalli sono ancora nelle loro case. Ci vorrà tempo perché si radunino tutti.` },
        { f: `Uno dei corrieri`, t: `I forti sono robusti. Reggeranno almeno due o tre giorni. Non c'è bisogno di precipitarsi fuori.`, why: `Sia il forte di Marune sia quello di Washizu caddero prima di mezzogiorno del 19. Sakuma Morishige e altri comandanti furono uccisi. Aspettare non li avrebbe salvati. Avrebbe fatto perdere a Nobunaga ogni occasione di colpire.` }
      ],
      inv: `Hai interrogato di nuovo il messaggero. Il nemico supera di molte volte gli uomini nel forte. La sua risposta: il forte non reggerà a lungo.`,
      adv: {
        c: `Non possiamo abbandonare gli uomini nei forti. Mandiamo subito una forza di soccorso.`,
        a: `Se esci a cavallo tu stesso, gli uomini ti seguiranno. Non c'è tempo di aspettare che si radunino tutti.`,
        d: `Più uomini abbiamo, più alte sono le probabilità. Un rapporto dice che i forti reggeranno due o tre giorni. Aspettiamo che tutto l'esercito sia pronto.`
      },
      flawWhy: `Laplace ha inserito nei suoi calcoli l'affermazione infondata che «i forti reggeranno per giorni». Ogni momento di attesa consegna l'iniziativa al nemico.`,
      opt: [
        { l: `Parti con pochi e raduna l'esercito ad Atsuta`, d: `Non aspettare tutti. Va' per primo. Indica Atsuta come punto di raccolta e riunisci là chi ti segue.`,
          ok: `Hai danzato l'Atsumori, ingoiato in piedi una ciotola di riso e sei partito. Quando hai raggiunto Atsuta, gli uomini arrivavano uno dopo l'altro.`,
          ng: `Sei partito, ma gli uomini dietro di te tardano a raggiungerti. L'attesa ad Atsuta si fa lunga.` },
        { l: `Aspetta a Kiyosu che l'esercito sia pronto`, d: `Parti solo dopo che tutti si sono radunati e le file sono in ordine.`,
          ok: `L'esercito si è radunato, ma quando sei partito era quasi mezzogiorno. I forti erano già caduti.`,
          ng: `Mentre aspettavi, entrambi i forti sono caduti e l'esercito Imagawa ha fatto la sua mossa successiva. Nel clan si è sparsa la voce: «Il nostro signore non si muove».`,
          tl: `Nobunaga aspetta a Kiyosu che l'esercito si raduni. I forti cadono e l'occasione sfuma.` },
        { l: `Manda i presenti a soccorrere i forti`, d: `Invia avanti le truppe già al castello per aiutare a difendere i forti.`,
          ok: `La forza di soccorso ha raggiunto i forti ma è stata respinta dalla superiorità numerica del nemico.`,
          ng: `La piccola forza di soccorso è stata circondata dagli Imagawa prima di arrivare ai forti.`,
          tl: `Nobunaga manda una piccola forza di soccorso ai forti. Gli Imagawa la bloccano.` }
      ],
      hist: `Secondo lo Shinchō Kōki, quando Nobunaga seppe che i forti erano sotto attacco, danzò un passo del dramma-ballata Atsumori: «Cinquant'anni di vita d'un uomo, paragonati al regno dei cieli, non sono che sogno e illusione». Indossò l'armatura, mangiò in piedi e partì a cavallo. Si dice che all'inizio lo seguisse solo un pugno di cavalieri. Quando giunse ad Atsuta, del fumo si levava in direzione di Marune e Washizu.`,
      lesson: `Aspettare che tutti siano radunati non è sempre la scelta migliore. Se il capo si muove, gli altri lo seguono. Fissando un punto di raccolta puoi avere sia la velocità sia il numero.`,
      histTl: `Danzò l'Atsumori e partì. Radunò l'esercito ad Atsuta.`
    },
    {
      clock: `19° giorno del 5° mese, mattina`,
      title: `Il forte di Zenshōji`,
      sit: `Da Atsuta sei passato per il forte di Tange e sei entrato nel forte di Zenshōji, di fronte al castello di Narumi. È giunta notizia che sia Marune sia Washizu sono caduti. Gli uomini che ti hanno seguito si stanno radunando a Zenshōji. Il castello di Narumi, proprio davanti a te, è presidiato dagli Imagawa. Dove sia il grosso di Imagawa Yoshimoto, ancora non lo sai.`,
      rep: [
        { f: `Capo degli esploratori`, t: `Il grosso degli Imagawa sembra essersi mosso a ovest dal castello di Kutsukake. Non è chiaro dove sia diretto.` },
        { f: `Comandante del forte`, t: `Qui abbiamo ancora meno di 2.000 uomini.` },
        { f: `Uno dei vassalli`, t: `Il castello di Narumi è poco difeso. Un assalto deciso e cadrà.`, why: `Il castello di Narumi era tenuto da Okabe Motonobu, un alto comandante Imagawa. Anche dopo l'uccisione di Yoshimoto, Okabe non abbandonò il castello. Si dice che lo abbia consegnato solo in cambio della testa di Yoshimoto. Un assalto sarebbe costato a Nobunaga i suoi pochi uomini sotto le mura.` }
      ],
      inv: `Hai mandato esploratori a osservare il castello di Narumi. Le difese sono solide, e il comandante è Okabe Motonobu, ben noto tra gli Imagawa.`,
      adv: {
        c: `Finché siamo pochi, restiamo qui e raduniamo uomini. Mandiamo esploratori a cercare il grosso nemico.`,
        a: `Il castello di Narumi è poco presidiato. Prendiamo il castello davanti a noi e spezziamo l'appoggio del nemico.`,
        d: `La variabile più importante, la posizione del grosso nemico, è ignota. Prima dobbiamo migliorare la precisione delle informazioni.`
      },
      flawWhy: `Ares ha preso per buona una notizia non verificata secondo cui Narumi era «poco difeso». Se i pochi uomini che hai si consumano in un assedio, non ne resterà nessuno per affrontare il grosso nemico.`,
      opt: [
        { l: `Attacca il castello di Narumi`, d: `Prendi il castello degli Imagawa davanti a te e spezza l'appoggio del nemico.`,
          ok: `Hai sfondato le difese esterne, ma il castello non è caduto. I tuoi uomini sono esausti.`,
          ng: `Molti uomini sono caduti sotto il tiro dal castello. Non restano forze per cercare il grosso degli Imagawa.`,
          tl: `Nobunaga attacca il castello di Narumi ma non riesce a prenderlo, e il suo esercito si logora.` },
        { l: `Raduna uomini a Zenshōji e manda esploratori`, d: `Raccogli uomini al forte per ingrossare le file. Nel frattempo manda esploratori a trovare il grosso degli Imagawa.`,
          ok: `Gli uomini si sono radunati al forte di Zenshōji. Gli esploratori hanno cominciato a riferire che il grosso degli Imagawa sembrava dirigersi verso Okehazama.`,
          ng: `Gli uomini si sono radunati, ma i rapporti degli esploratori si contraddicono. Non sai ancora dove collocare il grosso nemico.` },
        { l: `Torna a Kiyosu e difendi il castello`, d: `I forti sono caduti. Non correre rischi. Riporta gli uomini a Kiyosu.`,
          ok: `Gli uomini sono tornati sani e salvi a Kiyosu. Ma tra i vassalli, che hanno perso i forti, grava un clima pesante.`,
          ng: `Lungo la strada del ritorno in tutto Owari si è sparsa la voce: «Nobunaga è scappato». Qualcuno comincia a pensare di cambiare bandiera.`,
          tl: `Nobunaga torna a Kiyosu. I signori locali di Owari cominciano a vacillare.` }
      ],
      hist: `Nobunaga andò da Atsuta, passando per il forte di Tange, al forte di Zenshōji e vi radunò l'esercito. Lo Shinchō Kōki riporta che a quel punto aveva meno di 2.000 uomini. Entrambi i forti erano già caduti, e Sakuma Morishige e altri comandanti erano stati uccisi.`,
      lesson: `Prima di afferrare il premio che hai davanti, controlla dove si trova il tuo vero obiettivo. Conserva le forze limitate per il punto che conta di più.`,
      histTl: `Radunò l'esercito al forte di Zenshōji`
    },
    {
      clock: `19° giorno del 5° mese, verso mezzogiorno`,
      title: `Verso il forte di Nakajima`,
      sit: `Sassa Masatsugu e Senshū Suetada hanno attaccato l'avanguardia Imagawa con circa 300 uomini. Sono stati respinti, ed è giunta notizia che entrambi sono caduti. Stai pensando di avanzare fino al forte di Nakajima. I vassalli anziani dicono: «La strada per Nakajima è un unico sentiero tra risaie profonde. Il nemico vedrà quanto siamo pochi». Hanno afferrato le redini del tuo cavallo per fermarti.`,
      rep: [
        { f: `Vassallo anziano`, t: `La strada per il forte di Nakajima è un unico sentiero tra risaie profonde. Se ci muoviamo, il nemico vedrà quanto siamo pochi.` },
        { f: `Capo degli esploratori`, t: `Il grosso degli Imagawa sembra essersi fermato nei dintorni di Okehazama-yama.` },
        { f: `Soldato tornato in fuga`, t: `Le truppe Imagawa che hanno ucciso il signor Sassa ci stanno venendo addosso con tutto l'esercito!`, why: `Sassa e Senshū furono uccisi da una parte dell'avanguardia Imagawa. Si ritiene che in quel momento il grosso degli Imagawa fosse rimasto nei dintorni di Okehazama-yama. A un soldato sconfitto il nemico sembra sempre più grande di quanto è.` }
      ],
      inv: `Hai mandato un altro esploratore a controllare. Nessun grande esercito sta piombando su di te. Il grosso degli Imagawa sembra ancora nei dintorni di Okehazama-yama.`,
      adv: {
        c: `Il signor Sassa e gli altri sono caduti, e il nemico si avvicina. Dobbiamo ripiegare e riorganizzarci a Kiyosu.`,
        a: `Più avanziamo, prima raggiungiamo il grosso nemico. Se esitiamo, l'occasione svanirà.`,
        d: `Muovere verso Nakajima comporta un'alta probabilità di rivelare i nostri numeri. La scelta razionale è aspettare qui finché la posizione del grosso nemico non è certa.`
      },
      flawWhy: `Minerva ha creduto al rapporto dei soldati sconfitti così com'era. Solo una parte dell'avanguardia stava avanzando. Il grosso non si era mosso.`,
      opt: [
        { l: `Scrollati i vassalli e avanza a Nakajima`, d: `Allontana le loro mani, imbocca l'unico sentiero tra le risaie ed entra nel forte di Nakajima. Accorcia in un solo balzo la distanza dal grosso nemico.`,
          ok: `Sei entrato nel forte di Nakajima. Gli Imagawa non sembrano curarsi dei movimenti di una forza così piccola. Ora sei più vicino al grosso nemico.`,
          ng: `Gli esploratori Imagawa hanno visto chiaramente la tua colonna sul sentiero. L'avanguardia nemica si è voltata e ha cominciato a trincerarsi.` },
        { l: `Resta a Zenshōji e individua il grosso nemico`, d: `Tieni nascosta la tua piccola forza e aspetta gli esploratori. Scopri dov'è il grosso e come si muove, poi colpisci tutto in una volta.`,
          ok: `Gli esploratori sono tornati uno dopo l'altro, ed è risultato chiaro che il grosso degli Imagawa stava riposando a Okehazama-yama. Puoi scegliere la linea d'attacco senza rivelare i tuoi numeri.`,
          ng: `Il tempo è volato mentre aspettavi. Gli uomini sono frustrati di non poter avanzare.`,
          tl: `Nobunaga attende gli esploratori a Zenshōji e si muove solo dopo aver individuato il grosso degli Imagawa.` },
        { l: `Ripiega e riorganizzati a Kiyosu`, d: `Con Sassa e Senshū morti, non c'è modo di combattere con gli uomini che hai.`,
          ok: `Gli uomini sono tornati a Kiyosu. Ma, persi i forti e l'avanguardia, sul clan grava un senso di sconfitta.`,
          ng: `L'avanguardia Imagawa vi ha raggiunti sulla via del ritorno. La retroguardia è stata falciata, e gli altri si sono dispersi.`,
          tl: `Dopo la morte di Sassa e Senshū, Nobunaga ritira l'esercito.` }
      ],
      hist: `Secondo lo Shinchō Kōki, i vassalli anziani afferrarono le redini del suo cavallo, ma Nobunaga si liberò di loro e passò al forte di Nakajima. Poi tentò di spingersi oltre anche da Nakajima. Si dice che abbia incoraggiato gli uomini con parole di questo tenore: «Il nemico ha passato la notte a trasportare rifornimenti a Ōdaka ed è sfinito. Noi siamo freschi». Alla fine l'avanzata diede frutto, ma fu anche una mossa rischiosa, che mostrò al nemico quanto pochi fossero i suoi uomini.`,
      lesson: `Una mossa audace che riesce non era per forza la mossa migliore. Quando ripensi a una scelta, giudica separatamente l'esito e la qualità della decisione.`,
      histTl: `Si liberò dei vassalli e avanzò al forte di Nakajima`
    },
    {
      clock: `19° giorno del 5° mese, primo pomeriggio`,
      title: `Il nubifragio`,
      sit: `Il cielo si fa buio all'improvviso, e comincia a cadere una pioggia violenta, come se scagliassero pietre e ghiaccio. Sotto pioggia e vento, nessuna delle due parti vede bene l'altra. Gli esploratori riferiscono che il grosso di Imagawa Yoshimoto sta riposando nei dintorni di Okehazama-yama. Hai meno di 2.000 uomini. Quando la pioggia cesserà, anche il nemico potrà vederti.`,
      rep: [
        { f: `Capo degli esploratori`, t: `Il grosso degli Imagawa si è accampato nei dintorni di Okehazama-yama e sta riposando. Sembrano rilassati.` },
        { f: `Uno dei soldati`, t: `La pioggia batte in faccia al nemico. Non dovrebbe riuscire a vederci bene.` },
        { f: `Uno dei vassalli`, t: `Il grosso degli Imagawa ha già lasciato Okehazama-yama ed è entrato nel castello di Ōdaka. Se attacchiamo ora, colpiremo il vuoto.`, why: `Si ritiene che in quel momento il grosso di Yoshimoto fosse ancora nei dintorni di Okehazama-yama. Se Nobunaga avesse creduto a questo rapporto e si fosse ritirato, avrebbe perso un'occasione irripetibile.` }
      ],
      inv: `Hai rimandato fuori gli esploratori sotto la pioggia. Gli stendardi del grosso degli Imagawa sono ancora nei dintorni di Okehazama-yama.`,
      adv: {
        c: `Colpiamo una parte dell'avanguardia e ritiriamoci. Conserviamo gli uomini e salviamo l'onore. Spingersi fino al quartier generale è troppo pericoloso.`,
        a: `Appena smette di piovere, dobbiamo caricare dritti sul quartier generale di Yoshimoto.`,
        d: `Ci superano di oltre dieci a uno. C'è anche un rapporto secondo cui il grosso si è spostato a Ōdaka. In termini di valore atteso, la scelta razionale è ritirarsi.`
      },
      flawWhy: `Laplace ha confrontato solo la consistenza totale degli eserciti. Gli uomini a guardia di Yoshimoto, nel suo quartier generale a riposo, erano molti meno dell'intero esercito. E il rapporto sullo spostamento del grosso non fu mai verificato.`,
      opt: [
        { l: `Carica su Yoshimoto appena smette di piovere`, d: `Riunisci tutti gli uomini e, nell'istante in cui la pioggia cessa, attacca il quartier generale e nient'altro.`,
          ok: `Mentre la pioggia si diradava, i tuoi uomini hanno caricato. Il quartier generale Imagawa è crollato, e Yoshimoto ha cercato di fuggire scortato da poche centinaia di uomini. Hattori Koheita lo ha colpito con la lancia, e Mōri Shinsuke gli ha preso la testa.`,
          ng: `La carica ha raggiunto il quartier generale, ma la guardia di Yoshimoto combatte con furia. I tuoi soldati cadono uno dopo l'altro.` },
        { l: `Colpisci parte dell'avanguardia e ritirati`, d: `Non spingerti verso il quartier generale. Sconfiggi il nemico più vicino e salva l'onore.`,
          ok: `Hai sbaragliato parte dell'avanguardia e ti sei ritirato. Ma il grande esercito Imagawa resta intatto.`,
          ng: `Mentre attaccavi l'avanguardia la pioggia è cessata e il grosso degli Imagawa è accorso in aiuto. Ti sei ritirato dopo aver perso molti uomini.`,
          tl: `Nobunaga colpisce solo l'avanguardia Imagawa e si ritira. Il grosso resta intatto.` },
        { l: `Ritirati e aspetta un'altra occasione`, d: `Il grosso potrebbe essersi già spostato a Ōdaka. Usa la pioggia per coprire la ritirata.`,
          ok: `Gli uomini sono rientrati sani e salvi. Ma l'esercito Imagawa è penetrato più a fondo in Owari, e un'occasione simile non si è più presentata.`,
          ng: `Dopo la ritirata hai saputo che il grosso era ancora a Okehazama-yama. I tuoi vassalli sono profondamente scoraggiati.`,
          tl: `Nobunaga si ritira al riparo della pioggia. L'esercito Imagawa penetra più a fondo in Owari.` }
      ],
      hist: `Secondo lo Shinchō Kōki, quando la pioggia cessò, Nobunaga impugnò egli stesso una lancia e attaccò con un gran grido. Il quartier generale Imagawa crollò. Yoshimoto cercò di fuggire scortato da circa 300 cavalieri, ma Hattori Koheita lo colpì con la lancia e Mōri Shinsuke gli prese la testa. Non è chiaro quale percorso abbia seguito Nobunaga per raggiungere il quartier generale. L'idea che abbia aggirato la collina per un attacco di sorpresa si diffuse con gli studi dell'epoca Meiji. Negli ultimi anni ha guadagnato consensi anche la tesi, basata sullo Shinchō Kōki, di un attacco frontale, e le opinioni restano divise. C'è anche il racconto secondo cui Yanada Masatsuna ricevette la ricompensa più alta per aver segnalato dove si trovava il grosso degli Imagawa, ma compare solo in scritti posteriori.`,
      lesson: `Per battere un grande esercito, non combattere l'intero esercito. Trova l'unico punto che decide la battaglia e mettici tutta la tua forza.`,
      histTl: `Dopo il nubifragio caricò il quartier generale e uccise Imagawa Yoshimoto`
    }
  ]
};

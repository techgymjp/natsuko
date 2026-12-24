window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Schlacht von Okehazama`,
  sub: `Stoß ins Herz des Heeres`,
  year: `1560`,
  place: `Von der Burg Kiyosu nach Okehazama, Provinz Owari`,
  role: `Kriegsherr von Owari`,
  roleNote: `An der Stelle von Oda Nobunaga`,
  meters: [`Stärke des Heeres`, `Moral der Gefolgsleute`, `Wissen über den Feind`],
  intro: [
    `Der 5. Monat des Jahres 1560. Imagawa Yoshimoto, Herr über Suruga, Tōtōmi und Mikawa, ist mit einem großen Heer in Owari einmarschiert.`,
    `Niemand kennt die genaue Stärke seines Heeres. Die Schätzungen reichen von 20.000 bis 40.000 Mann. Die Seite der Oda hat nur einen Bruchteil davon.`,
    `Im Osten Owaris umstellen Forts der Oda die von den Imagawa gehaltenen Burgen Narumi und Ōdaka.`,
    `Du bist Oda Nobunaga von Owari. In der Burg Kiyosu melden Berichte um Berichte, dass das Heer der Imagawa näher rückt.`
  ],
  endings: [
    { title: `Der Kopf des feindlichen Feldherrn`, text: `Man hat dir den Kopf von Imagawa Yoshimoto vorgelegt. In der Unterzahl hast du alles auf den einen Punkt gesetzt, der die Schlacht entschied, und gewonnen.` },
    { title: `Owari hält mit knapper Not`, text: `Owari hat überlebt, gerade noch. Doch das große Heer der Imagawa ist unversehrt, und an der Grenze bleibt die Lage angespannt.` },
    { title: `Der Fall Owaris`, text: `Das große Heer der Imagawa hat Owari verschlungen. Der Name des Hauses Oda bleibt als kleine Randnotiz der Geschichte zurück.` }
  ],
  epilogue: `In der Geschichte fiel Imagawa Yoshimoto in dieser Schlacht. Matsudaira Motoyasu, der in der Burg Ōdaka stand und später zu Tokugawa Ieyasu wurde, kehrte zur Burg Okazaki zurück und sagte sich von den Imagawa los. Um 1562 schloss er mit Nobunaga ein Bündnis, bekannt als das Kiyosu-Bündnis. Danach verlor der Clan der Imagawa rasch an Macht. Die Schlacht von Okehazama machte Nobunagas Namen weithin bekannt. Über die Einzelheiten der Schlacht, besonders über den Weg, auf dem Nobunaga das feindliche Hauptquartier erreichte, streiten Historiker bis heute.`,
  turns: [
    {
      clock: `18. Tag des 5. Monats, nachts`,
      title: `Nacht in der Burg Kiyosu`,
      sit: `Das große Heer von Imagawa Yoshimoto ist in Owari eingedrungen. Die Truppen der Imagawa haben bereits in der Burg Kutsukake Stellung bezogen, und heute Nacht soll Matsudaira Motoyasu Nachschub in die Burg Ōdaka gebracht haben. Bis zum Morgen werden die Forts Marune und Washizu, die Ōdaka bewachen, wahrscheinlich angegriffen. Die Seite der Oda kann höchstens einige tausend Mann aufbieten. Die in der Burg Kiyosu versammelten Ältesten drängen dich, in der Burg auszuharren.`,
      rep: [
        { f: `Ältester Gefolgsmann`, t: `Wenn wir die Burg Kiyosu halten, können wir eine Weile durchhalten. Das Heer der Imagawa ist riesig. In offener Schlacht haben wir keine Chance.` },
        { f: `Hauptmann der Späher`, t: `Die Imagawa nutzen die Burgen Narumi und Ōdaka als Stützpunkte. Den Nachschub haben sie offenbar schon nach Ōdaka geschafft.` },
        { f: `Ein Gefolgsmann`, t: `Ein Heer so fern der Heimat kann sich nicht ernähren. Halten wir die Burg, ziehen sie in wenigen Tagen nach Suruga zurück.`, why: `Die Imagawa hatten mit Narumi und Ōdaka Stützpunkte mitten in Owari, und der Nachschub war bereits nach Ōdaka gebracht worden. Hätte sich Nobunaga in seiner Burg eingeschlossen, wäre kein Verbündeter zu Hilfe gekommen. Wahrscheinlich wäre er abgeschnitten worden, während die Forts eines nach dem anderen fielen.` }
      ],
      inv: `Du hast Späher nach Narumi und Ōdaka geschickt. In beiden Burgen liegen Truppen und Vorräte der Imagawa, bereit für einen langen Aufenthalt. Nichts deutet darauf hin, dass ein Nachbarfürst Hilfe schickt.`,
      adv: {
        c: `In der Unterzahl ist es der übliche Zug, die Burg zu halten. Den Imagawa geht früher oder später die Verpflegung aus, und sie ziehen ab.`,
        a: `Lass uns noch heute Nacht mit allem ausrücken und sie an der Grenze stellen. Wenn wir warten, fallen die Forts einfach.`,
        d: `Sie sind uns um ein Vielfaches überlegen. Unsere Chancen sind im Feld gering und bei einer Belagerung ebenso. Den besten Erwartungswert hat es, unsere Karten verdeckt zu halten, bis der Feind eine Schwäche zeigt.`
      },
      flawWhy: `Minerva nahm an, ein Heer fern der Heimat werde bald abziehen. Tatsächlich hielten die Imagawa Burgen und Vorräte in Owari und konnten lange bleiben.`,
      opt: [
        { l: `In der Burg Kiyosu ausharren`, d: `Verstärke die Verteidigung der Burg und warte, bis das Heer der Imagawa abzieht.`,
          ok: `Die Verteidigung der Burg steht fest. Doch die Männer in den Forts fühlen sich allmählich im Stich gelassen.`,
          ng: `Das Heer der Imagawa nahm die Forts eines nach dem anderen und schloss den Ring um Kiyosu. In der Burg sinkt die Moral von Tag zu Tag.`,
          tl: `Nobunaga harrt in der Burg Kiyosu aus. Das Heer der Imagawa nimmt die Forts Owaris eines nach dem anderen.` },
        { l: `Nichts verraten, den Moment abwarten`, d: `Schicke die Gefolgsleute ohne Entscheidung heim. Halte dich bereit, loszuschlagen, sobald der Plan des Feindes klar wird.`,
          ok: `Der Kriegsrat endete in Plaudereien. Die Ältesten gingen beunruhigt, doch nichts vom Plan der Oda drang zu den Imagawa.`,
          ng: `Die Ältesten flüsterten: „Wenn das Glück versiegt, trübt sich selbst der Spiegel der Weisheit.“ Im Clan macht sich Unruhe breit.` },
        { l: `Noch heute Nacht mit allen ausrücken`, d: `Sammle jeden Mann, den du bekommen kannst, und marschiere durch die Nacht zu den Grenzforts.`,
          ok: `Die Männer brachen voller Eifer auf, doch auf den dunklen Straßen lösten sich die Reihen auf. Du wirst dem großen Heer mit erschöpften Soldaten entgegentreten.`,
          ng: `Späher der Imagawa entdeckten den Nachtmarsch. Das große Heer wartete schon, und du hast viele Männer verloren.`,
          tl: `Nobunaga rückt bei Nacht aus. Das wartende Heer der Imagawa fügt ihm schwere Verluste zu.` }
      ],
      hist: `Laut dem Shinchō Kōki, der Chronik von Nobunagas Leben, sprach Nobunaga in jener Nacht nicht über den Krieg. Er plauderte und schickte seine Gefolgsleute heim. Die Ältesten sollen bestürzt bemerkt haben: „Wenn das Glück versiegt, trübt sich selbst der Spiegel der Weisheit.“ Niemand weiß, was Nobunaga in jener Nacht darüber dachte, die Burg zu halten oder auszurücken.`,
      lesson: `Bist du in der Unterzahl, halte deine Karten verdeckt, damit du den Zeitpunkt des Handelns selbst wählen kannst. Doch Schweigen hat seinen Preis: die Unruhe derer, die dir folgen.`,
      histTl: `Verriet im Kriegsrat keinen Plan und schickte die Gefolgsleute heim`
    },
    {
      clock: `19. Tag des 5. Monats, vor Tagesanbruch`,
      title: `Die Forts werden angegriffen`,
      sit: `Vor Tagesanbruch treffen Boten aus den Forts Marune und Washizu ein. Der Angriff der Imagawa hat begonnen. Die Truppen von Matsudaira Motoyasu greifen Marune an. Von Kiyosu nach Atsuta sind es etwa 12 km, und die Forts liegen noch weiter. Deine Gefolgsleute sind noch nicht alle in der Burg versammelt.`,
      rep: [
        { f: `Bote aus Fort Marune`, t: `Der Feind greift seit vor Tagesanbruch an. Die Männer im Fort kämpfen erbittert.` },
        { f: `Offizier der Burgwache`, t: `Viele Gefolgsleute sind noch in ihren Häusern. Es wird dauern, bis alle beisammen sind.` },
        { f: `Ein Kurier`, t: `Die Forts sind stark. Sie halten mindestens zwei oder drei Tage. Es besteht kein Grund zur Eile.`, why: `Beide Forts, Marune und Washizu, fielen noch vor dem Mittag des 19. Sakuma Morishige und andere Befehlshaber wurden getötet. Abwarten hätte sie nicht gerettet. Es hätte Nobunaga jede Chance zum Zuschlagen gekostet.` }
      ],
      inv: `Du hast den Boten noch einmal befragt. Der Feind ist den Männern im Fort um ein Vielfaches überlegen. Seine Antwort: Das Fort hält nicht mehr lange.`,
      adv: {
        c: `Wir dürfen die Männer in den Forts nicht im Stich lassen. Schicken wir ihnen sofort Entsatz.`,
        a: `Wenn du selbst ausreitest, folgen die Männer. Zum Warten auf alle ist keine Zeit.`,
        d: `Je mehr Männer wir haben, desto höher unsere Chancen. Einem Bericht zufolge halten die Forts zwei oder drei Tage. Wir sollten warten, bis das ganze Heer bereit ist.`
      },
      flawWhy: `Laplace baute die haltlose Behauptung, „die Forts halten tagelang“, in seine Rechnung ein. Jeder Augenblick des Wartens überlässt dem Feind die Initiative.`,
      opt: [
        { l: `Mit wenigen ausreiten, in Atsuta sammeln`, d: `Warte nicht auf alle. Brich selbst als Erster auf. Bestimme Atsuta als Treffpunkt und sammle dort die Männer, die nachfolgen.`,
          ok: `Du hast Atsumori getanzt, im Stehen eine Schale Reis hinuntergeschlungen und bist ausgeritten. Als du Atsuta erreichtest, trafen die Männer einer nach dem anderen ein.`,
          ng: `Du bist ausgeritten, doch die Männer hinter dir holen nur langsam auf. Das Warten in Atsuta zieht sich.` },
        { l: `In Kiyosu auf das ganze Heer warten`, d: `Brich erst auf, wenn alle versammelt und die Reihen geordnet sind.`,
          ok: `Das Heer sammelte sich, doch es war fast Mittag, als du aufbrachst. Die Forts waren bereits gefallen.`,
          ng: `Während du gewartet hast, fielen beide Forts, und das Heer der Imagawa tat seinen nächsten Zug. Im Clan machte das Wort die Runde: „Unser Herr rührt sich nicht.“`,
          tl: `Nobunaga wartet in Kiyosu auf sein Heer. Die Forts fallen, und er verpasst seine Chance.` },
        { l: `Verfügbare Männer zum Entsatz schicken`, d: `Schicke die Truppen, die schon in der Burg sind, voraus, um die Forts zu verteidigen.`,
          ok: `Der Entsatz erreichte die Forts, wurde aber von der feindlichen Übermacht zurückgedrängt.`,
          ng: `Der kleine Entsatz wurde von den Imagawa umzingelt, bevor er die Forts erreichte.`,
          tl: `Nobunaga schickt einen kleinen Entsatz zu den Forts. Die Imagawa versperren ihm den Weg.` }
      ],
      hist: `Laut dem Shinchō Kōki tanzte Nobunaga, als er vom Angriff auf die Forts hörte, eine Passage aus dem Balladendrama Atsumori: „Fünfzig Jahre eines Menschenlebens sind, verglichen mit dem Reich des Himmels, nur ein Traum und ein Trugbild.“ Er legte die Rüstung an, aß im Stehen und ritt aus. Anfangs soll ihn nur eine Handvoll Reiter begleitet haben. Als er Atsuta erreichte, stieg aus der Richtung von Marune und Washizu Rauch auf.`,
      lesson: `Auf alle zu warten ist nicht immer die beste Wahl. Setzt sich der Anführer in Bewegung, folgen die anderen. Mit einem Treffpunkt bekommst du Tempo und Zahl zugleich.`,
      histTl: `Tanzte Atsumori und ritt aus. Sammelte das Heer in Atsuta.`
    },
    {
      clock: `19. Tag des 5. Monats, morgens`,
      title: `Fort Zenshōji`,
      sit: `Von Atsuta bist du über Fort Tange ins Fort Zenshōji gezogen, das der Burg Narumi gegenüberliegt. Die Nachricht ist eingetroffen, dass Marune und Washizu gefallen sind. Die Männer, die dir gefolgt sind, sammeln sich in Zenshōji. Die Burg Narumi direkt vor dir halten Truppen der Imagawa. Wo die Hauptmacht von Imagawa Yoshimoto steht, weißt du noch immer nicht.`,
      rep: [
        { f: `Hauptmann der Späher`, t: `Die Hauptmacht der Imagawa ist offenbar von der Burg Kutsukake nach Westen gezogen. Wohin sie will, ist unklar.` },
        { f: `Fortkommandant`, t: `Wir haben hier noch immer weniger als 2.000 Mann.` },
        { f: `Ein Gefolgsmann`, t: `Die Burg Narumi ist schwach besetzt. Ein kräftiger Stoß, und sie fällt.`, why: `Die Burg Narumi hielt Okabe Motonobu, ein hoher Befehlshaber der Imagawa. Selbst nach Yoshimotos Tod gab Okabe die Burg nicht auf. Er soll sie erst im Tausch gegen Yoshimotos Kopf übergeben haben. Ein Angriff hätte Nobunaga seine wenigen Männer an den Mauern gekostet.` }
      ],
      inv: `Du hast Späher zur Burg Narumi geschickt. Ihre Verteidigung ist stark, und ihr Kommandant ist Okabe Motonobu, bei den Imagawa hoch angesehen.`,
      adv: {
        c: `Solange wir wenige sind, sollten wir bleiben und hier Männer sammeln. Schicken wir Späher aus, um die Hauptmacht zu finden.`,
        a: `Die Burg Narumi ist schwach besetzt. Nehmen wir die Burg vor unserer Nase, brechen wir dem Feind den Stützpunkt.`,
        d: `Die größte Variable, der Standort der Hauptmacht, ist unbekannt. Wir sollten zuerst die Genauigkeit unserer Informationen verbessern.`
      },
      flawWhy: `Ares schluckte den ungeprüften Bericht, Narumi sei „schwach besetzt“. Werden deine wenigen Männer für eine Belagerung verbraucht, bleibt nichts für den Kampf gegen die Hauptmacht.`,
      opt: [
        { l: `Die Burg Narumi angreifen`, d: `Nimm die Burg der Imagawa vor dir und brich dem Feind den Stützpunkt.`,
          ok: `Du hast die äußeren Befestigungen durchbrochen, doch die Burg fiel nicht. Deine Männer sind erschöpft.`,
          ng: `Viele Männer fielen im Feuer aus der Burg. Für die Suche nach der Hauptmacht der Imagawa bleibt keine Kraft.`,
          tl: `Nobunaga greift die Burg Narumi an, kann sie aber nicht nehmen, und sein Heer wird zermürbt.` },
        { l: `In Zenshōji sammeln, Späher aussenden`, d: `Ziehe im Fort Männer zusammen, um deine Zahl zu erhöhen. Schicke zugleich Späher aus, die die Hauptmacht der Imagawa finden.`,
          ok: `In Fort Zenshōji sammelten sich die Männer. Die Späher meldeten nach und nach, dass die Hauptmacht der Imagawa offenbar Richtung Okehazama zieht.`,
          ng: `Die Männer haben sich gesammelt, doch die Spähberichte widersprechen sich. Du kannst die Hauptmacht noch immer nicht verorten.` },
        { l: `Nach Kiyosu zurück, die Burg verteidigen`, d: `Die Forts sind gefallen. Geh kein Risiko ein. Führe die Männer zurück nach Kiyosu.`,
          ok: `Die Männer kamen sicher nach Kiyosu zurück. Doch auf den Gefolgsleuten, die die Forts verloren haben, liegt eine schwere Stimmung.`,
          ng: `Auf dem Rückweg verbreitete sich in Owari das Gerücht: „Nobunaga ist davongelaufen.“ Manche erwägen schon, die Seiten zu wechseln.`,
          tl: `Nobunaga kehrt nach Kiyosu zurück. Die Herren in Owari beginnen zu wanken.` }
      ],
      hist: `Nobunaga zog von Atsuta über Fort Tange zum Fort Zenshōji und sammelte dort sein Heer. Das Shinchō Kōki hält fest, dass er zu diesem Zeitpunkt weniger als 2.000 Mann hatte. Beide Forts waren bereits gefallen, und Sakuma Morishige und andere Befehlshaber waren getötet worden.`,
      lesson: `Bevor du nach der Beute direkt vor dir greifst, prüfe, wo dein wahres Ziel liegt. Spare deine begrenzte Kraft für den einen Punkt, auf den es am meisten ankommt.`,
      histTl: `Sammelte das Heer im Fort Zenshōji`
    },
    {
      clock: `19. Tag des 5. Monats, gegen Mittag`,
      title: `Weiter nach Fort Nakajima`,
      sit: `Sassa Masatsugu und Senshū Suetada haben mit etwa 300 Mann die Vorhut der Imagawa angegriffen. Sie wurden zurückgeschlagen, und es heißt, beide seien gefallen. Du willst nach Fort Nakajima vorrücken. Deine Ältesten sagen: „Nach Nakajima führt nur ein einziger Pfad durch tiefe Reisfelder. Der Feind wird sehen, wie wenige wir sind.“ Sie haben die Zügel deines Pferdes gepackt, um dich aufzuhalten.`,
      rep: [
        { f: `Ältester Gefolgsmann`, t: `Nach Fort Nakajima führt nur ein Pfad zwischen tiefen Reisfeldern. Rücken wir vor, sieht der Feind, wie wenige Männer wir haben.` },
        { f: `Hauptmann der Späher`, t: `Die Hauptmacht der Imagawa hat offenbar rund um den Okehazama-yama haltgemacht.` },
        { f: `Zurückgeflohener Soldat`, t: `Die Imagawa-Truppen, die Herrn Sassa getötet haben, kommen mit ihrem ganzen Heer auf uns zu!`, why: `Sassa und Senshū wurden von einem Teil der Vorhut der Imagawa getötet. Die Hauptmacht soll zu dieser Zeit am Okehazama-yama geblieben sein. Geschlagenen Soldaten erscheint der Feind immer größer, als er ist.` }
      ],
      inv: `Du hast einen weiteren Späher ausgeschickt. Kein großes Heer rückt auf dich zu. Die Hauptmacht der Imagawa steht offenbar noch immer rund um den Okehazama-yama.`,
      adv: {
        c: `Herr Sassa und die anderen sind gefallen, und der Feind rückt näher. Wir sollten uns zurückziehen und in Kiyosu neu formieren.`,
        a: `Je weiter wir vorrücken, desto eher erreichen wir die Hauptmacht. Wenn wir zögern, ist die Chance dahin.`,
        d: `Ein Vorrücken nach Nakajima verrät mit hoher Wahrscheinlichkeit unsere Stärke. Rational ist es, hier zu warten, bis der Standort der Hauptmacht sicher ist.`
      },
      flawWhy: `Minerva glaubte den Bericht der geschlagenen Soldaten, wie er war. Nur ein Teil der Vorhut rückte vor. Die Hauptmacht hatte sich nicht bewegt.`,
      opt: [
        { l: `Die Gefolgsleute abschütteln, nach Nakajima`, d: `Stoße ihre Hände weg, nimm den einzigen Pfad durch die Reisfelder und zieh in Fort Nakajima ein. Verkürze den Abstand zur Hauptmacht in einem Zug.`,
          ok: `Du bist in Fort Nakajima eingezogen. Die Imagawa scheint eine so kleine Truppe nicht zu kümmern. Du bist der Hauptmacht nun näher.`,
          ng: `Späher der Imagawa haben deine Kolonne auf dem schmalen Pfad deutlich gesehen. Die feindliche Vorhut schwenkte ein und begann, sich zu verschanzen.` },
        { l: `In Zenshōji bleiben, Hauptmacht orten`, d: `Halte deine geringe Zahl verborgen und warte auf die Späher. Finde heraus, wo die Hauptmacht steht und wie sie sich bewegt, und schlage dann mit einem Mal zu.`,
          ok: `Die Späher kehrten einer nach dem anderen zurück, und es wurde klar, dass die Hauptmacht der Imagawa am Okehazama-yama rastet. Du kannst deine Angriffslinie wählen, ohne deine Zahl zu verraten.`,
          ng: `Beim Warten verrann die Zeit. Die Männer sind verdrossen, dass es nicht vorwärtsgeht.`,
          tl: `Nobunaga wartet in Zenshōji auf Späher und rückt erst aus, als die Hauptmacht der Imagawa geortet ist.` },
        { l: `Zurückziehen und in Kiyosu neu formieren`, d: `Sassa und Senshū sind tot; mit deinen jetzigen Männern ist nicht zu kämpfen.`,
          ok: `Die Männer kehrten nach Kiyosu zurück. Doch nach dem Verlust der Forts und der Vorhut hängt ein Gefühl der Niederlage über dem Clan.`,
          ng: `Die Vorhut der Imagawa holte dich auf dem Rückweg ein. Die Nachhut wurde niedergehauen, und die übrigen Männer zerstreuten sich.`,
          tl: `Nach dem Tod von Sassa und Senshū zieht Nobunaga sein Heer zurück.` }
      ],
      hist: `Laut dem Shinchō Kōki packten die Ältesten die Zügel seines Pferdes, doch Nobunaga schüttelte sie ab und zog nach Fort Nakajima. Danach wollte er auch von Nakajima aus weiter vorstoßen. Er soll seine Männer mit Worten dieses Sinns angefeuert haben: „Der Feind hat die ganze Nacht Nachschub nach Ōdaka geschleppt und ist ausgelaugt. Wir sind frisch.“ Am Ende zahlte sich der Vormarsch aus, doch er war auch ein riskanter Zug, der dem Feind zeigte, wie wenige Männer er hatte.`,
      lesson: `Ein kühner Zug, der gelingt, war nicht unbedingt der beste Zug. Wenn du zurückblickst, beurteile das Ergebnis und die Güte der Entscheidung getrennt.`,
      histTl: `Schüttelte die Gefolgsleute ab und rückte nach Fort Nakajima vor`
    },
    {
      clock: `19. Tag des 5. Monats, früher Nachmittag`,
      title: `Der Wolkenbruch`,
      sit: `Plötzlich verdunkelt sich der Himmel, und ein heftiger Regen bricht los, als würden Steine und Eis herabgeschleudert. In Regen und Wind kann keine Seite die andere gut sehen. Späher melden, dass die Hauptmacht von Imagawa Yoshimoto rund um den Okehazama-yama rastet. Du hast weniger als 2.000 Mann. Sobald der Regen aufhört, kann der Feind auch dich sehen.`,
      rep: [
        { f: `Hauptmann der Späher`, t: `Die Hauptmacht der Imagawa hat rund um den Okehazama-yama ihr Lager aufgeschlagen und rastet. Sie wirken sorglos.` },
        { f: `Ein Soldat`, t: `Der Regen peitscht dem Feind ins Gesicht. Sie dürften uns kaum sehen können.` },
        { f: `Ein Gefolgsmann`, t: `Die Hauptmacht der Imagawa hat den Okehazama-yama schon verlassen und ist in die Burg Ōdaka eingezogen. Greifen wir jetzt an, treffen wir ins Leere.`, why: `Yoshimotos Hauptmacht soll zu dieser Zeit noch am Okehazama-yama gestanden haben. Hätte Nobunaga diesem Bericht geglaubt und sich zurückgezogen, hätte er eine Chance verpasst, die nie wiedergekommen wäre.` }
      ],
      inv: `Du hast die Späher erneut in den Regen geschickt. Die Banner der Hauptmacht der Imagawa stehen noch immer rund um den Okehazama-yama.`,
      adv: {
        c: `Schlagen wir einen Teil der Vorhut und ziehen uns zurück. So bewahren wir unsere Männer und unser Gesicht. Tief zum Hauptquartier vorzudringen ist zu gefährlich.`,
        a: `Sobald der Regen aufhört, sollten wir geradewegs auf Yoshimotos Hauptquartier losstürmen.`,
        d: `Sie sind uns mehr als zehn zu eins überlegen. Zudem gibt es eine Meldung, die Hauptmacht sei nach Ōdaka gezogen. Nach dem Erwartungswert ist der Rückzug die rationale Wahl.`
      },
      flawWhy: `Laplace verglich nur die Gesamtstärke der Heere. Die Männer, die Yoshimoto in seinem rastenden Hauptquartier bewachten, waren weit weniger als das ganze Heer. Und die Meldung, die Hauptmacht sei abgezogen, wurde nie geprüft.`,
      opt: [
        { l: `Nach dem Regen das Hauptquartier stürmen`, d: `Halte alle Männer beisammen und greife in dem Augenblick, in dem der Regen nachlässt, das Hauptquartier an und nichts anderes.`,
          ok: `Als der Regen nachließ, stürmten deine Männer los. Das Hauptquartier der Imagawa brach zusammen, und Yoshimoto versuchte, von einigen hundert Mann gedeckt, zu entkommen. Hattori Koheita stieß mit dem Speer nach ihm, und Mōri Shinsuke nahm ihm den Kopf.`,
          ng: `Der Sturm erreichte das Hauptquartier, doch Yoshimotos Wachen kämpfen erbittert. Deine Soldaten fallen einer nach dem anderen.` },
        { l: `Einen Teil der Vorhut schlagen, dann abziehen`, d: `Dringe nicht tief zum Hauptquartier vor. Besiege den nächsten Feind und wahre dein Gesicht.`,
          ok: `Du hast einen Teil der Vorhut zerschlagen und dich zurückgezogen. Doch das große Heer der Imagawa bleibt unberührt.`,
          ng: `Während du die Vorhut angriffst, hörte der Regen auf, und die Hauptmacht der Imagawa kam zu Hilfe. Du hast dich nach schweren Verlusten zurückgezogen.`,
          tl: `Nobunaga trifft nur die Vorhut der Imagawa und zieht ab. Die Hauptmacht bleibt unberührt.` },
        { l: `Zurückziehen, auf neue Chance warten`, d: `Die Hauptmacht ist vielleicht schon nach Ōdaka gezogen. Nutze den Regen, um deinen Rückzug zu decken.`,
          ok: `Die Männer kamen sicher zurück. Doch das Heer der Imagawa stieß tiefer nach Owari vor, und eine solche Chance kam nie wieder.`,
          ng: `Nach deinem Rückzug erfuhrst du, dass die Hauptmacht noch am Okehazama-yama gestanden hatte. Deine Gefolgsleute sind tief entmutigt.`,
          tl: `Nobunaga zieht im Schutz des Regens ab. Das Heer der Imagawa stößt tiefer nach Owari vor.` }
      ],
      hist: `Laut dem Shinchō Kōki ergriff Nobunaga, als der Regen aufhörte, selbst einen Speer und griff mit lautem Ruf an. Das Hauptquartier der Imagawa brach zusammen. Yoshimoto versuchte, von etwa 300 Reitern gedeckt, zu entkommen, doch Hattori Koheita stieß mit dem Speer nach ihm, und Mōri Shinsuke nahm ihm den Kopf. Welchen Weg Nobunaga zum Hauptquartier nahm, ist unklar. Die Vorstellung, er habe den Hügel für einen Überraschungsangriff umgangen, verbreitete sich durch Studien der Meiji-Zeit. In den letzten Jahren findet auch die auf dem Shinchō Kōki beruhende Ansicht Zuspruch, er habe frontal angegriffen, und die Meinungen sind weiterhin geteilt. Es gibt auch die Erzählung, Yanada Masatsuna habe die höchste Belohnung erhalten, weil er den Standort der Hauptmacht meldete, doch sie findet sich nur in späteren Schriften.`,
      lesson: `Um ein großes Heer zu schlagen, bekämpfe nicht das ganze Heer. Finde den einen Punkt, der die Schlacht entscheidet, und setze dort deine ganze Kraft ein.`,
      histTl: `Stürmte nach dem Wolkenbruch das Hauptquartier und tötete Imagawa Yoshimoto`
    }
  ]
};

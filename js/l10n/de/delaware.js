window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `Die Überquerung des Delaware`,
  sub: `Über den vereisten Fluss`,
  year: `Dezember 1776`,
  place: `Westufer des Delaware, Pennsylvania`,
  role: `Oberbefehlshaber der Kontinentalarmee`,
  roleNote: `An der Stelle von George Washington`,
  meters: [`Bestand der Armee`, `Moral und öffentliche Meinung`, `Initiative`],
  intro: [
    `Dezember 1776. Sechs Monate nach der Unabhängigkeitserklärung hat die Kontinentalarmee Schlacht um Schlacht verloren.`,
    `Sie hat New York verloren, wurde aus New Jersey vertrieben und hat sich über den Delaware nach Pennsylvania gerettet.`,
    `Die Dienstzeit vieler Soldaten endet am 31. Dezember. Mit dem neuen Jahr könnte die Armee selbst verschwinden.`,
    `Du bist der Oberbefehlshaber der Kontinentalarmee. Jenseits des Flusses hält eine Garnison hessischer Soldaten Trenton.`
  ],
  endings: [
    { title: `Die Flamme der Unabhängigkeit lebt`, text: `Ein einziger Schlag über einen vereisten Fluss entfachte ein Feuer in einer Armee und einem Volk, die kurz vor dem Aufgeben standen. Der Krieg geht weiter, doch niemand sagt mehr: „Es ist vorbei.“` },
    { title: `Eine Armee, die durchhielt`, text: `Die Armee hat den Winter überlebt. Doch die Siegesnachricht war klein, und der Frühjahrsfeldzug sieht schwer aus.` },
    { title: `Am vereisten Fluss`, text: `Die Soldaten gingen heim, und die Armee schwand dahin. Die Hoffnung auf Unabhängigkeit erstarrte wie der winterliche Fluss.` }
  ],
  epilogue: `In der Geschichte nahm die Kontinentalarmee in der Schlacht von Trenton am Morgen des 26. Dezember etwa 900 hessische Soldaten gefangen. Die amerikanischen Verluste waren sehr gering. Zum Jahresende setzte Washington erneut über den Fluss, versprach eine Prämie und bat seine Männer, noch sechs Wochen zu bleiben. Viele blieben. Er siegte am 2. Januar 1777 am Assunpink Creek und am 3. Januar bei Princeton, und der Geist des Unabhängigkeitskampfes erwachte neu.`,
  turns: [
    {
      clock: `Mitte Dezember 1776`,
      title: `Eine Winteroffensive`,
      sit: `Am Ufer in Pennsylvania ist die Kontinentalarmee auf wenige tausend kampffähige Männer geschrumpft. Im Winter ruhen die Armeen. Der größte Teil der britischen Armee ist ins Winterquartier gegangen und hat kleine Garnisonen über New Jersey verstreut. Jenseits des Flusses, in Trenton, befehligt Oberst Johann Rall etwa 1.500 Hessen. Der Kontinentalkongress hat Philadelphia verlassen. Die Dienstzeiten laufen bald aus.`,
      rep: [
        { f: `Kundschafter der Miliz`, t: `Die Miliz von New Jersey liefert sich fast jede Nacht Gefechte rund um Trenton. Die Hessen sind ständig in Alarmbereitschaft und schlafen kaum.` },
        { f: `Adjutant`, t: `Die meisten Männer werden bis zum Frühjahr bleiben, auch wenn ihre Dienstzeit endet. Es besteht keine Eile.`, why: `Für die Soldaten jener Zeit war es selbstverständlich, bei Ende ihrer Dienstzeit heimzugehen. Sie hatten wenig Grund, bei einer Armee zu bleiben, die immer wieder verlor. Tatsächlich hielt Washington viele von ihnen nur, indem er zum Jahresende eine Prämie versprach.` },
        { f: `Versorgungsoffizier`, t: `Manche Männer haben keine Schuhe. Auch an Decken fehlt es uns.` }
      ],
      inv: `Du hast mit dem Kommandeur jedes Regiments gesprochen. Viele Soldaten sagen offen: „Wenn meine Zeit um ist, gehe ich heim.“ Mit dem neuen Jahr könnte der größte Teil der Armee fort sein.`,
      adv: {
        c: `Die Männer sind erschöpft. Wir sollten die Armee im Winterquartier ruhen lassen und uns auf das Frühjahr vorbereiten. Die meisten werden auch nach Ende ihrer Dienstzeit bleiben.`,
        a: `Jetzt ist die Zeit zum Angriff. Ein Feind im Winterquartier wird unachtsam. Schlagen wir Trenton, das nächste Ziel.`,
        d: `Eine große Schlacht hat geringe Erfolgsaussichten. Mehr kleine Milizüberfälle, während wir die Zermürbung des Feindes abwarten, bedeuten einen kleineren erwarteten Verlust.`
      },
      flawWhy: `Minerva stützte sich auf den optimistischen Bericht, „die Männer werden bleiben“. Ihr entging die Frist: Nach Neujahr gäbe es vielleicht keine Armee mehr, die man ruhen lassen könnte.`,
      opt: [
        { l: `Winterüberfall auf Trenton planen`, d: `Überquere den Fluss an drei Stellen und schlage vor Tagesanbruch gegen die Garnison von Trenton los. Weihe nur deine Offiziere in den Plan ein.`,
          ok: `Es war beschlossen: Die Armee setzt in der Nacht des 25. Dezember über. Die Parole lautete „Sieg oder Tod“. Die Gesichter der Männer veränderten sich ein wenig.`,
          ng: `Der Plan steht, doch die Vorbereitung der Boote und Kanonen hinkt hinterher. Dennoch gibt es kein Zurück.` },
        { l: `Ins Winterquartier gehen, Frühjahr abwarten`, d: `Lass die Männer ruhen und fülle die Vorräte auf. Warte mit dem Kämpfen bis zum Tauwetter.`,
          ok: `Die Männer fanden etwas Ruhe. Doch die Stimmung der Niederlage blieb, und keine neuen Rekruten kamen.`,
          ng: `Mit dem neuen Jahr gingen die Soldaten, deren Dienstzeit um war, einer nach dem anderen heim. Die Armee schrumpfte auf etwa die Hälfte.`,
          tl: `Die Kontinentalarmee geht ins Winterquartier. Im neuen Jahr gehen viele Soldaten fort.` },
        { l: `Die Miliz weiter Überfälle führen lassen`, d: `Halte die Hauptarmee, wo sie ist, und zermürbe den Feind mit kleinen Milizüberfällen.`,
          ok: `Der Feind ermüdete, doch es gab keine Nachricht von einem großen Sieg. Das reichte nicht, um die Herzen der Männer zu halten.`,
          ng: `Die Milizüberfälle verpufften. Die Briten bereiten eine Frühjahrsoffensive vor.`,
          tl: `Die Hauptarmee rührt sich nicht. Nur kleine Milizgefechte gehen weiter.` }
      ],
      hist: `Washington entschied sich für eine Winteroffensive. Der Plan sah vor, den Fluss an drei Stellen zu überqueren und die Garnison von Trenton anzugreifen. Die Parole lautete „Sieg oder Tod“. Um diese Zeit erschien Thomas Paines „The American Crisis“. Es heißt, die Passage, die mit „Dies sind die Zeiten, die die Seelen der Menschen prüfen“ beginnt, sei den Truppen vorgelesen worden.`,
      lesson: `„Ausruhen und neu aufbauen“ funktioniert nur, wenn die Zeit für dich arbeitet. Zähle zuerst die Kosten des Wartens.`,
      histTl: `Beschloss einen winterlichen Überraschungsangriff auf Trenton`
    },
    {
      clock: `25. Dezember, 23:00 Uhr`,
      title: `Der vereiste Fluss`,
      sit: `An McConkey's Ferry hat die Hauptmacht von etwa 2.400 Mann mit dem Übersetzen begonnen. Ein Regiment, das großenteils aus Fischern aus Marblehead in Massachusetts besteht, rudert die großen, flachbodigen Durham-Boote. Eisschollen treiben den Fluss hinab, und im Lauf der Nacht ziehen Schnee und Graupel auf. Bis Mitternacht sollte alles drüben sein, doch die 18 Kanonen und die Pferde halten alles auf.`,
      rep: [
        { f: `Artillerieoffizier`, t: `Es wird noch einige Stunden dauern, alle Kanonen hinüberzubringen. Doch wenn der Schnee die Musketen durchnässt, können wir nur noch auf die Kanonen zählen.` },
        { f: `Bootsmann`, t: `Das Eis kracht immer wieder gegen die Boote. Trotzdem bringen wir sie noch hinüber.` },
        { f: `Einheimischer`, t: `Es heißt, der Feind in Trenton wisse von der Überfahrt heute Nacht und erwarte euch.`, why: `Die Hessen waren durch Milizüberfälle immer wieder alarmiert worden, doch von der Überquerung der Hauptarmee wussten sie nichts. Früher in jener Nacht gab es einen kleinen Überfall, und es heißt, die Hessen hätten ihn für den angekündigten Angriff gehalten und sich danach entspannt.` }
      ],
      inv: `Du hast Kundschafter ans andere Ufer geschickt. Rund um Trenton deutet nichts darauf hin, dass sich der Feind auf eine große Streitmacht vorbereitet. Der Schnee erschwert auch die Sicht.`,
      adv: {
        c: `Lass die Kanonen zurück. Die Männer allein kommen schneller hinüber und treffen vor Tagesanbruch ein.`,
        a: `Wir sollten weitermachen, auch wenn wir spät dran sind. Bei diesem Schnee sind die Kanonen die einzigen Waffen, auf die wir uns verlassen können.`,
        d: `Einem Bericht zufolge erwartet uns der Feind. Zusammen mit der Verspätung sinkt die Chance einer gelungenen Überraschung unter 30 %. Ich empfehle, für heute Nacht abzubrechen.`
      },
      flawWhy: `Laplace setzte ein unbestätigtes Gerücht direkt in seine Wahrscheinlichkeitsschätzung ein. Er ließ auch die Kosten außer Acht, die Armee zum Jahresende zu verlieren.`,
      opt: [
        { l: `Mit Kanonen übersetzen, auch wenn's spät wird`, d: `Der Zeitplan ist zerfallen, aber bringe die ganze Armee samt Kanonen hinüber, bevor du marschierst.`,
          ok: `Gegen 3 Uhr morgens waren die ganze Armee und ihre 18 Kanonen drüben. Sie lag etwa drei Stunden hinter dem Plan, doch der Schnee nimmt auch dem Feind die Sicht.`,
          ng: `Als das Übersetzen geschafft war, nahte der Morgen. Die Männer waren durchgefroren, und einige wären beinahe in den Fluss gefallen.` },
        { l: `Für heute Nacht abbrechen und umkehren`, d: `Die Überraschung hängt an Dingen, die zerfallen sind. Bring die Armee sicher zurück und warte auf eine neue Gelegenheit.`,
          ok: `Die Armee kam sicher zurück. Doch das Jahresende kommt früher als eine neue Gelegenheit.`,
          ng: `Auf dem Rückweg versperrte das Eis den Booten den Weg, und die Armee war auf beide Ufer verteilt.`,
          tl: `Die Überquerung wird auf halbem Weg abgebrochen. Die Chance zum Überraschungsangriff ist vertan.` },
        { l: `Kanonen zurücklassen, Männer rasch übersetzen`, d: `Lass die schweren Kanonen und die Pferde zurück und versuche, nur mit den Männern vor Tagesanbruch anzukommen.`,
          ok: `Die Männer setzten rasch über. Doch niemand weiß, wie viele der schneenassen Musketen feuern werden.`,
          ng: `Der Schnee durchnässte die Musketen, und viele Männer konnten nicht feuern. Die Kanonen, auf die sie hätten bauen können, blieben am anderen Ufer.`,
          tl: `Die Armee setzt ohne Kanonen über. Schneenasse Musketen versagen im Gefecht.` }
      ],
      hist: `Die Überquerung verzögerte sich um etwa drei Stunden. Die ganze Armee war gegen 3 Uhr morgens drüben und begann gegen 4 Uhr zu marschieren. Das Marblehead-Regiment von Oberst John Glover ruderte die Boote, und Oberst Henry Knox von der Artillerie leitete das Übersetzen. Alle 18 Kanonen erreichten das andere Ufer.`,
      lesson: `Wenn der Zeitplan zerfällt, geh zurück zum Zweck des Auftrags. Manchmal kostet das Umkehren mehr als die Verspätung selbst.`,
      histTl: `Überquerte den Delaware mit den Kanonen, etwa drei Stunden verspätet`
    },
    {
      clock: `26. Dezember, 4:00 Uhr`,
      title: `Keine Hilfe in Sicht`,
      sit: `Kurz nach Beginn des Marsches trafen Nachrichten ein. Die Truppe von General James Ewing, die gegenüber von Trenton übersetzen sollte, kam wegen des Eises nicht hinüber. Weiter südlich ist offenbar auch die Truppe von Oberst John Cadwalader umgekehrt, weil sie ihre Kanonen nicht hinüberbrachte. Trenton ist etwa 14 km (9 Meilen) entfernt. Der Plan, vor Tagesanbruch anzukommen, ist dahin. Du wirst bei Tageslicht angreifen müssen.`,
      rep: [
        { f: `Bote der rechten Kolonne`, t: `Schnee und Graupel haben das Pulver in vielen Musketen durchnässt.` },
        { f: `Kundschafter`, t: `Gestern Abend hat offenbar eine andere unserer Patrouillen einen Vorposten am Rand von Trenton angegriffen. Der Feind könnte wachsamer sein.` },
        { f: `Ortskundiger Führer`, t: `Die Hessen in Trenton liegen nach Weihnachten sturzbetrunken danieder. Vor Mittag wachen die nicht auf.`, why: `Die Geschichte, „die Hessen seien betrunken gewesen“, verbreitete sich in späteren Jahren, doch die Belege dafür sind schwach. Die meisten Historiker meinen, die Soldaten seien von tagelangem Alarm erschöpft gewesen, nicht sinnlos betrunken. Tatsächlich versuchten die Hessen rasch, sich zu formieren und zu kämpfen.` }
      ],
      inv: `Du hast Milizionäre befragt, die aus Trenton zurückgekommen sind. Die Hessen sind vom tagelangen Alarm müde, doch niemand hat sie sturzbetrunken gesehen. Wachposten sind aufgestellt.`,
      adv: {
        c: `Es gibt keine Verstärkung, die Musketen sind nass, und der Morgen graut. Wenn uns das Leben der Männer wichtig ist, sollten wir jetzt umkehren.`,
        a: `Der Feind ist sturzbetrunken. Vergiss die Formationen. Stürmen wir alle zugleich in die Stadt.`,
        d: `Teilen wir uns in zwei Kolonnen und sperren die Ausgänge der Stadt, können wir ihnen den Fluchtweg abschneiden. Feuern die Musketen nicht, haben Kanonen und Bajonette den höchsten Erwartungswert.`
      },
      flawWhy: `Ares stützte seinen Rat auf die Geschichte des Führers, „der Feind ist sturzbetrunken“. Für diese beliebte Legende, die sich später verbreitete, gibt es keine soliden Belege.`,
      opt: [
        { l: `In zwei Kolonnen mit Bajonetten angreifen`, d: `Teile die Armee auf die nördliche Straße und die Flussstraße auf und rücke von beiden Seiten auf die Stadt vor. Feuern die Musketen nicht, kämpfe mit Bajonetten und Kanonen.`,
          ok: `Die beiden Kolonnen marschierten schweigend durch den Schnee. Gegen 8 Uhr erreichten sie fast gleichzeitig den Stadtrand.`,
          ng: `Der Marsch geriet noch weiter in Verzug, und manche Männer brachen vor Kälte zusammen. Dennoch rückten die Kolonnen auf die Stadt vor.` },
        { l: `Angriff abblasen, da keine Hilfe kommt`, d: `Zwei Drittel des Plans sind zerfallen. Führe die müden Männer zurück zum Fluss.`,
          ok: `Die Armee kehrte unversehrt zurück. Doch der eisige Marsch hat nichts erreicht.`,
          ng: `Auf dem Rückweg entdeckte feindliche Reiterei die Armee auf der nun taghellen Straße.`,
          tl: `Nach dem Scheitern der anderen Übergänge wird der Angriff abgeblasen. Die müde Armee kehrt um.` },
        { l: `Alle ohne Formation in die Stadt stürmen`, d: `Schlag zu, solange der Feind betrunken ist. Stürme sofort hinein, ohne zu rasten.`,
          ok: `Die Armee drang in die Stadt ein. Doch der Feind war keineswegs betrunken, und versprengte amerikanische Einheiten gerieten in den Gassen in Feuergefechte.`,
          ng: `Die Hessen formierten sich rasch. Die ungeordneten Amerikaner wurden zurückgedrängt.`,
          tl: `Die Armee stürmt ungeordnet nach Trenton. Die Hessen schlagen zurück.` }
      ],
      hist: `Washington teilte die Armee. Die Kolonne von General Nathanael Greene nahm die nördliche Straße, die von General John Sullivan die Flussstraße. Als die Meldung kam, die Musketen seien nass, soll Washington sinngemäß geantwortet haben, man solle das Bajonett benutzen, denn er sei entschlossen, Trenton zu nehmen. Es heißt auch, einige Soldaten seien während des Marsches an der Kälte gestorben.`,
      lesson: `Je gelegener ein Gerücht kommt, desto mehr lohnt es sich, es zu prüfen. Wer glauben will, der Feind sei schwach, spart an der Planung.`,
      histTl: `Marschierte ohne Verstärkung in zwei Kolonnen auf Trenton`
    },
    {
      clock: `26. Dezember, 8:00 Uhr`,
      title: `Trenton`,
      sit: `Gegen 8 Uhr erreichten die beiden Kolonnen fast gleichzeitig den Stadtrand. Hessische Wachposten riefen, und Trommeln begannen zu schlagen. Nimmst du die Anhöhe nördlich der Stadt, können deine Kanonen die King Street und die Queen Street, die Hauptstraßen der Stadt, geradewegs hinabschießen. Oberst Rall sammelt seine Männer zum Gegenangriff.`,
      rep: [
        { f: `Artillerieoffizier`, t: `Stellen wir die Kanonen auf die Anhöhe im Norden, können wir beide Straßen von einem Ende zum anderen bestreichen.` },
        { f: `Kundschafter auf der Linken`, t: `Von jenseits der Brücke im Süden kommt eine große feindliche Truppe zum Gegenangriff. Ziehen wir den Ring zu weit, geraten wir in die Zange.`, why: `Weil Ewings Truppe nicht übersetzen konnte, gab es jenseits der Brücke keine feindliche Verstärkung. Die Männer, die nach Süden zogen, waren Hessen, die aus der Stadt zu fliehen versuchten.` },
        { f: `Hauptmann an der Spitze`, t: `Die Hessen kommen auf die Straßen und versuchen, sich zu formieren.` }
      ],
      inv: `Du hast einen berittenen Boten zur Brücke im Süden geschickt. Jenseits davon gibt es keine feindliche Verstärkung. Zu sehen sind nur kleine Gruppen fliehender Hessen.`,
      adv: {
        c: `Es gibt eine Meldung, dass feindliche Verstärkung aus dem Süden kommt. Zieh den Ring nicht auseinander. Lass den fliehenden Feind ziehen und halte unsere Verluste niedrig.`,
        a: `Stürmen wir die Häuser eines nach dem anderen und treiben jeden Feind aus der Stadt.`,
        d: `Feuer von der Anhöhe richtet bei einem Feind, der auf den Straßen steht, den größten Schaden an. Sperren wir auch den östlichen Ausgang, entkommen weniger von ihnen.`
      },
      flawWhy: `Minerva ließ sich von einer unbestätigten Meldung über „Verstärkung“ leiten. Jeder Feind, den du hier entkommen lässt, ist ein Feind, gegen den du ein andermal wieder kämpfst.`,
      opt: [
        { l: `Kanonen auf die Höhe, Ausgänge sperren`, d: `Beschieße die Straßen von der Anhöhe im Norden aus und schicke Männer zum östlichen Ausgang, um die Flucht abzuschneiden.`,
          ok: `Oberst Ralls Gegenangriff zerbrach im Kanonenfeuer. Er wurde tödlich verwundet, und die Hessen ergaben sich in einem Obstgarten östlich der Stadt. Nach etwa einer Stunde war der Kampf vorbei.`,
          ng: `Du hast die Stadt genommen, doch mehrere Hundert Hessen entkamen über die Brücke nach Süden.` },
        { l: `Haus um Haus stürmen`, d: `Nimm die Gebäude eines nach dem anderen, um jeden Feind aus der Stadt zu treiben.`,
          ok: `Du hast die Stadt genommen, aber in den engen Gassen viele Männer verloren.`,
          ng: `Der Häuserkampf zog sich hin, und viele Hessen entkamen nach Süden.`,
          tl: `Häuserkampf. Die Kontinentalarmee erleidet schwere Verluste.` },
        { l: `Ring lockern und Fliehende ziehen lassen`, d: `Halte deine Männer beisammen, um Verstärkung aus dem Süden zu begegnen, und konzentriere dich auf die Einnahme der Stadt.`,
          ok: `Du hast die Stadt mit geringen Verlusten genommen. Doch viele Hessen sind entkommen, und es gibt wenige Gefangene.`,
          ng: `Die entkommenen Hessen haben sich den Briten in Princeton angeschlossen und rüsten zum Gegenangriff.`,
          tl: `Die Stadt wird genommen, ein Fluchtweg bleibt offen. Viele Hessen entkommen.` }
      ],
      hist: `Die Kontinentalarmee stellte ihre Kanonen auf die Anhöhe im Norden und zersprengte die Reihen, die die Hessen in den Straßen zu bilden versuchten. Oberst Rall wurde tödlich verwundet, und die Hessen ergaben sich östlich der Stadt. Etwa zwanzig Hessen fielen, und rund 900 gerieten in Gefangenschaft. Die amerikanischen Verluste waren sehr gering. Unter den Verwundeten war James Monroe, ein späterer Präsident. Unterdessen entkamen mehrere Hundert Hessen über die Brücke nach Süden.`,
      lesson: `Nimm nicht einfach an, was der Feind tun wird. Versperre ihm die Züge, die er machen will, bevor er sie macht. Gelände und Feuerkraft zu nutzen, kann deine eigenen Verluste niedrig halten.`,
      histTl: `Brach den Gegenangriff mit Kanonen auf der Anhöhe und nahm etwa 900 Gefangene`
    },
    {
      clock: `26. Dezember, mittags`,
      title: `Nach dem Sieg`,
      sit: `Die Stadt gehört dir. Du hast etwa 900 Gefangene, dazu Kanonen und Vorräte. Doch die Männer sind die ganze Nacht marschiert, durchgefroren und völlig erschöpft. Die beiden anderen Truppen sind nie übergesetzt, also steht nur deine Armee auf dieser Seite des Flusses. In Princeton liegen britische Truppen. Du musst auch entscheiden, wie mit den Gefangenen umzugehen ist. Es heißt, Kontinentalsoldaten, die sich früher ergeben hatten, seien vom Feind hart behandelt worden.`,
      rep: [
        { f: `Offizier der Gefangenenwache`, t: `Einige der Männer wollen den Gefangenen heimzahlen, was man uns angetan hat.` },
        { f: `Feldarzt`, t: `Viele Männer haben erfrorene Füße. Marschieren sie noch weiter, könnten einige sterben.` },
        { f: `Bote`, t: `Es heißt, die Truppen von Oberst Cadwalader und General Ewing setzen heute über den Fluss und stoßen zu uns.`, why: `Beide Truppen waren an jenem Tag noch nicht übergesetzt. Cadwaladers Truppe setzte am 27. über, und da war Washingtons Hauptarmee bereits wieder in Pennsylvania.` }
      ],
      inv: `Du hast nachgeprüft, woher die Meldung des Boten stammt. Die neueste Nachricht von den südlichen Truppen lautet, dass sie noch immer nicht übergesetzt sind. Auf eine Vereinigung heute besteht keine Hoffnung.`,
      adv: {
        c: `Die Männer sind am Ende. Bringen wir die Gefangenen ans sichere Ufer zurück. Behandeln wir sie anständig, werden die Menschen sehen, dass unsere Sache gerecht ist.`,
        a: `Nehmen wir auch Princeton, solange wir den Schwung haben. Der Feind weiß noch nicht, was geschehen ist.`,
        d: `Stößt die Verstärkung heute zu uns, verdoppelt sich unsere Stärke fast. Eine eben genommene Stadt aufzugeben ist ineffizient.`
      },
      flawWhy: `Laplace rechnete mit der Meldung „Verstärkung kommt“, ohne sie zu prüfen. Er ließ auch den Zustand der erschöpften Männer und die Bewegungen der nahen britischen Truppen außer Acht.`,
      opt: [
        { l: `Zurücksetzen, Gefangene menschlich behandeln`, d: `Zieh dich noch am selben Tag nach Pennsylvania zurück. Verbiete jede Rache an den Gefangenen.`,
          ok: `Die Armee setzte mit ihren Gefangenen erneut über den Fluss. Die Gefangenen wurden durch die Straßen von Philadelphia geführt, und die Menschen sahen zum ersten Mal seit Langem einen Sieg.`,
          ng: `Die Rückfahrt war ein neuer Kampf gegen Eis und Kälte, und noch mehr Männer konnten wegen Erfrierungen nicht mehr gehen.` },
        { l: `Trenton halten und auf Verstärkung warten`, d: `Nutze die eroberte Stadt als Stützpunkt und warte, bis die anderen Truppen zu dir stoßen.`,
          ok: `Die Verstärkung kam schließlich herüber. Doch die Stadt mit erschöpften Männern zu halten, war ein Drahtseilakt.`,
          ng: `Keine Verstärkung kam, und die Briten rückten von Princeton heran. Die erschöpften Männer konnten die Stadt nicht halten.`,
          tl: `Die Armee hält Trenton, doch keine Verstärkung trifft ein, und die Briten rücken heran.` },
        { l: `Geradewegs weiter nach Princeton`, d: `Nutze den Schwung und schlag auch die nächste Garnison. Lass die Gefangenen hinter den Linien.`,
          ok: `Auch der Feind in Princeton wich zurück. Doch Männer brachen einer nach dem anderen zusammen, und die Armee wurde über ihre Grenze hinaus getrieben.`,
          ng: `Die erschöpften Männer konnten nicht weiter. Ein britischer Gegenangriff machte die Früchte des Sieges zunichte.`,
          tl: `Die Armee marschiert ohne Rast auf Princeton. Die erschöpften Truppen werden im Gegenzug angegriffen.` }
      ],
      hist: `Washington brachte die Gefangenen noch am selben Tag nach Pennsylvania zurück. Er soll befohlen haben, sie menschlich zu behandeln. Die Gefangenen wurden durch Philadelphia geführt, und manche von ihnen ließen sich später in Amerika nieder. Zum Jahresende setzte Washington erneut über den Fluss, und am 3. Januar errang er einen Sieg bei Princeton.`,
      lesson: `Gleich nach einem Sieg musst du am dringendsten deine eigenen Grenzen zählen. Einen Sieg sichert nicht der nächste Zug, sondern das Bewahren des Gewonnenen.`,
      histTl: `Zog sich mit den Gefangenen zurück und behandelte sie menschlich`
    }
  ]
};

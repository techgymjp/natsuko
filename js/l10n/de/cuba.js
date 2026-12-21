window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Kubakrise`,
  sub: `13 Tage vor dem Atomkrieg`,
  year: `Oktober 1962`,
  place: `Weißes Haus, Washington, D.C.`,
  role: `Präsident der Vereinigten Staaten`,
  roleNote: `An der Stelle von John F. Kennedy`,
  meters: [`Spielraum für Frieden`, `Rückhalt im In- und Ausland`, `Verhandlungsspielraum`],
  intro: [
    `Oktober 1962. Der Kalte Krieg zwischen den Vereinigten Staaten und der Sowjetunion ist zu einem Wettrüsten mit Atomwaffen geworden.`,
    `Im Vorjahr ist eine von den USA unterstützte Invasion kubanischer Exilanten in der Schweinebucht gescheitert.`,
    `Die Regierung Fidel Castros in Kuba hat sich der Sowjetunion angenähert. Moskau behauptet, es liefere nur „defensive“ Waffen.`,
    `Du bist der Präsident der Vereinigten Staaten. Soeben wurde dir ein einziges Aufklärungsfoto auf den Schreibtisch gelegt.`
  ],
  endings: [
    { title: `Die Krise ist überstanden`, text: `Die Welt ist vom Rand des Atomkriegs zurückgetreten. Deine Entscheidungen haben auch der Gegenseite einen Weg zum Rückzug gelassen.` },
    { title: `Ein brüchiger Frieden`, text: `Das Schlimmste wurde verhindert. Doch der Preis war ein schwerer Vertrauensverlust bei deinen Verbündeten und deinem eigenen Volk.` },
    { title: `Über die Schwelle`, text: `Entscheidung um Entscheidung hast du die Welt bis an die Schwelle des Atomkriegs getrieben.` }
  ],
  epilogue: `In der Geschichte verkündete die Sowjetunion am 28. Oktober den Abzug ihrer Raketen. Im folgenden Jahr, 1963, zogen die Vereinigten Staaten ihre Jupiter-Raketen aus der Türkei ab. Die Krise führte zu einem „heißen Draht“ zwischen den Staatschefs der USA und der Sowjetunion, und im selben Jahr wurde der Vertrag über das teilweise Verbot von Kernwaffentests unterzeichnet. Nach dem Kalten Krieg wurde bekannt, dass zahlreiche Atomsprengköpfe, darunter taktische Atomwaffen, nach Kuba gebracht worden waren.`,
  turns: [
    {
      clock: `16. Oktober, 8:45 Uhr`,
      title: `Die Aufklärungsfotos`,
      sit: `Fotos eines U-2-Spionageflugzeugs zeigen eine Stellung für Mittelstreckenraketen (MRBM) bei San Cristóbal im Westen Kubas. Die Reichweite beträgt etwa 1.800 km. Der größte Teil des Ostens der USA, einschließlich Washington, liegt in Reichweite. Die Sowjets haben stets beteuert, keine Angriffswaffen nach Kuba gebracht zu haben. Die Zwischenwahlen sind in drei Wochen.`,
      rep: [
        { f: `CIA-Fotoauswertungszentrum`, t: `Bestätigt haben wir Abschussanlagen für SS-4-Raketen. Sie könnten in nur 10 Tagen bis zwei Wochen feuerbereit sein. Wo sich die Atomsprengköpfe befinden, ist unbestätigt.` },
        { f: `Vereinigte Stabschefs`, t: `Ein überraschender Luftangriff kann jede bestätigte Raketenstellung mit Sicherheit ausschalten. Je früher, desto besser.`, why: `Der Befehlshaber des Tactical Air Command der Luftwaffe sagte dem Präsidenten später: „Wir können sicher etwa 90 % der bekannten Raketen zerstören. Alle können wir nicht garantieren.“ Eine einzige überlebende Rakete hätte noch auf eine amerikanische Stadt abgefeuert werden können.` },
        { f: `Außenministerium`, t: `Der sowjetische Botschafter Dobrynin scheint noch nicht zu ahnen, dass wir die Fotos haben.` }
      ],
      inv: `Du hast direkt beim Tactical Air Command der Luftwaffe nachgefragt. Die Antwort: „Wir können die meisten bestätigten Stellungen zerstören, aber nicht alle garantieren. Es könnte auch Stellungen geben, die wir nicht gefunden haben.“`,
      adv: {
        c: `Sie wissen noch nicht, dass wir die Fotos haben. Dieses Schweigen ist eine Waffe. Wir sollten uns ein paar Tage nehmen, um jede Option durchzugehen.`,
        a: `Wir müssen zuschlagen, bevor die Raketen einsatzbereit sind. Die Stabschefs sagen, sie können jede Stellung mit Sicherheit zerstören.`,
        d: `In früheren internationalen Krisen verhandelte die Seite, die früh die Weltöffentlichkeit gewann, meist erfolgreicher. Ich empfehle, an die Öffentlichkeit zu gehen.`
      },
      flawWhy: `Ares stützte seinen Rat genau auf den Bericht, der versprach, „jede Stellung mit Sicherheit auszuschalten“. Dieser Bericht war viel zu optimistisch.`,
      opt: [
        { l: `Sofortigen Luftangriff befehlen`, d: `Greife die Raketenstellungen überraschend an, wie es die Stabschefs geplant haben.`,
          ok: `Der Luftangriff zerstörte die meisten Stellungen. Doch die Sowjets deuteten Vergeltung in Berlin an, und die Welt stand am Rand einer Kette von Gegenschlägen.`,
          ng: `Der Luftangriff konnte nicht alle Stellungen zerstören. Viele sowjetische Soldaten wurden getötet, und Moskau schwor offen Vergeltung.`,
          tl: `US-Streitkräfte bombardieren ohne Vorwarnung die Raketenstellungen auf Kuba. Sowjetische Soldaten werden getötet.` },
        { l: `Geheimen Krisenstab bilden`, d: `Versammle ein Dutzend vertrauter Berater, um die Optionen ohne Öffentlichkeit und ohne Angriff zu prüfen. Halte den Terminplan des Präsidenten normal, damit niemand Verdacht schöpft.`,
          ok: `Das Exekutivkomitee des Nationalen Sicherheitsrats (ExComm) begann geheim zu tagen. Luftangriff, Blockade, Invasion, Diplomatie: Jetzt war Zeit, jede Option zu erörtern.`,
          ng: `Die Arbeit kam voran, doch Reporter begannen zu spüren, dass etwas im Gange war. Viel Zeit bleibt nicht mehr.` },
        { l: `Jetzt öffentlich machen und die UNO anrufen`, d: `Zeige der Welt die Fotos und entlarve die sowjetische Lüge vor der Völkergemeinschaft.`,
          ok: `Die Weltöffentlichkeit stellte sich auf die Seite der USA. Doch indem du deine Karten aufgedeckt hast, hast du die Sowjets dazu gebracht, die Raketen schneller in Stellung zu bringen.`,
          ng: `Die Sowjets taten die Fotos als „Fälschung“ ab und beschleunigten die Stationierung. Deine Möglichkeiten für den nächsten Zug sind geschrumpft.`,
          tl: `Die USA veröffentlichen die Fotos sofort. Die Sowjets beschleunigen die Stationierung.` }
      ],
      hist: `Am 16. Oktober berief Kennedy im Geheimen das Exekutivkomitee des Nationalen Sicherheitsrats (ExComm) ein. Anfangs waren viele für einen Luftangriff, doch die Gruppe wog etwa eine Woche lang die Optionen ab. Unterdessen setzte der Präsident seinen Wahlkampf planmäßig fort, damit niemand Verdacht schöpfte.`,
      lesson: `Wenn du auch nur ein wenig Zeit hast, nutze sie, um deine Optionen zu erweitern, bevor du handelst. Die erste Idee auf dem Tisch ist nicht immer die beste.`,
      histTl: `Bildete das geheime ExComm, um die Optionen abzuwägen`
    },
    {
      clock: `20. Oktober, 14:30 Uhr`,
      title: `Luftangriff oder Blockade?`,
      sit: `Die Optionen haben sich auf zwei verengt: ein Luftangriff auf die Raketenstellungen oder eine Blockade, die Schiffe mit Kurs auf Kuba auf See stoppt. Die Stabschefs haben außerdem einen Plan für eine umfassende Invasion nach dem Luftangriff. Neue Fotos zeigen, dass an den Raketenstellungen Tag und Nacht gebaut wird.`,
      rep: [
        { f: `Rechtsberater des Außenministeriums`, t: `Nach Völkerrecht ist eine „Blockade“ eine kriegerische Handlung. Wenn wir es „Quarantäne“ nennen und nur die Lieferung von Angriffswaffen stoppen, wahren wir unsere rechtliche und diplomatische Position.` },
        { f: `CIA`, t: `Wir schätzen etwa 10.000 sowjetische Soldaten auf Kuba. Taktische Atomwaffen wurden nicht gefunden. Eine Invasion ließe sich schnell abschließen.`, why: `Tatsächlich waren etwa 40.000 sowjetische Soldaten auf Kuba. Auch taktische Kurzstrecken-Atomwaffen waren dorthin gebracht worden und wären bei einer Landung von US-Truppen womöglich eingesetzt worden. Diese Tatsachen wurden erst nach dem Kalten Krieg bekannt.` },
        { f: `Verteidigungsminister`, t: `Eine Blockade entfernt nicht die Raketen, die bereits auf Kuba sind. Aber sie gibt der Gegenseite Zeit zum Nachdenken.` }
      ],
      inv: `Du hast die Quellen erneut prüfen lassen. Die Truppenschätzung war eine grobe Zahl, abgeleitet aus den Aufklärungsfotos, ohne Bestätigung vor Ort. Niemand kennt den vollen Umfang der gelieferten Waffen.`,
      adv: {
        c: `Eine Quarantäne lässt ihnen einen Weg zum Einlenken. Dräng sie nicht gleich mit deinem ersten Zug in die Ecke.`,
        a: `Nur 10.000 Soldaten und keine taktischen Atomwaffen. Das ist unsere Chance, einzumarschieren und das Problem an der Wurzel zu packen.`,
        d: `Allein nach militärischer Wirkung beurteilt, hat ein Luftangriff die höchste Wahrscheinlichkeit, die Raketen auszuschalten.`
      },
      flawWhy: `Ares hielt die CIA-Schätzung für eine Tatsache. In Wirklichkeit warteten viermal so viele sowjetische Soldaten und taktische Atomwaffen.`,
      opt: [
        { l: `„Quarantäne“ erklären, Militär in Bereitschaft`, d: `Stoppe nur Schiffe mit Angriffswaffen. Bereite weiter Luftangriff und Invasion vor und gewinne Zeit für Verhandlungen.`,
          ok: `Am 22. Oktober hast du die Quarantäne in einer Fernsehansprache verkündet. Die Organisation Amerikanischer Staaten unterstützte sie einstimmig, und die Welt hielt den Atem an.`,
          ng: `Du hast die Quarantäne verkündet, doch die Hardliner im eigenen Land schäumten und nannten sie „schwach“.` },
        { l: `Die Raketenstellungen bombardieren`, d: `Beseitige die Raketen mit einem Angriff, der sich auf militärische Ziele beschränkt.`,
          ok: `Der Luftangriff zerstörte die meisten Stellungen. Die Sowjets deuten Vergeltung gegen US-Stützpunkte in der Türkei an.`,
          ng: `Einige Startrampen überstanden den Luftangriff. Die Sowjets kündigten Vergeltung an, und das US-Militär erhöhte seine Alarmstufe.`,
          tl: `US-Streitkräfte bombardieren Kuba. Die Sowjets deuten Vergeltung in der Türkei an.` },
        { l: `Nach dem Luftangriff voll einmarschieren`, d: `Beseitige die Raketen und die Regierung Castro zugleich.`,
          ok: `Die Landung lief, doch es warteten viermal so viele sowjetische Soldaten wie erwartet. Die Verluste steigen immer weiter.`,
          ng: `Taktische Atomwaffen, die es angeblich nicht gab, wurden gegen die Landungstruppen eingesetzt. Die Welt stand an der Schwelle zum Atomkrieg.`,
          tl: `US-Streitkräfte landen auf Kuba. Sowjetische taktische Atomwaffen könnten eingesetzt werden.` }
      ],
      hist: `Kennedy wählte das Wort „Quarantäne“ statt „Blockade“ und verkündete sie am 22. Oktober in einer Fernsehansprache. Er hielt das Militär jederzeit für Angriff und Invasion bereit und ließ der Gegenseite zugleich Zeit zum Nachdenken.`,
      lesson: `Bevor du einen harten Zug machst, hinterfrage deine eigenen Annahmen. Wäge den besten Plan für den Fall, dass deine Informationen stimmen, gegen den Schaden ab, falls sie falsch sind.`,
      histTl: `Verkündete in einer Fernsehansprache eine „Quarantäne“ zur See`
    },
    {
      clock: `25. Oktober, 7:00 Uhr`,
      title: `Die Quarantänelinie`,
      sit: `Die Quarantäne trat am 24. in Kraft. Die meisten sowjetischen Frachter stoppten vor der Linie oder drehten ab. Doch der Tanker Bucharest nähert sich der Quarantänelinie. Die Marine bittet um die Erlaubnis, ihn zu entern und zu durchsuchen.`,
      rep: [
        { f: `Büro für Marineoperationen`, t: `Die Bucharest scheint ein Öltanker zu sein. Sie hat keinen Laderaum, der groß genug für Raketen wäre.` },
        { f: `Patrouillenflugzeug`, t: `Auf dem Deck der Bucharest ist große Fracht zu sehen. Es sieht aus, als könnte sie Raketen verdecken.`, why: `Eine zweite Prüfung ergab, dass die Deckfracht gewöhnliches Frachtgut war. Sichtmeldungen aus der Ferne sind oft falsch.` },
        { f: `UN-Generalsekretär U Thant`, t: `Er drängt die USA und die Sowjetunion, sich eine Zeit lang zurückzuhalten und zu verhandeln.` }
      ],
      inv: `Du hast ein weiteres Patrouillenflugzeug ein zweites Mal nachsehen lassen. Die Deckfracht ist gewöhnliches Frachtgut, nichts, was nach einer Rakete aussieht.`,
      adv: {
        c: `Ein Schiff ohne Waffen zu stoppen bringt nichts. Aber wir brauchen trotzdem einen anderen Zug, der zeigt, dass die Quarantäne ernst gemeint ist.`,
        a: `Auf dem Deck ist verdächtige Fracht. Wenn wir jetzt zurückweichen, ist die Quarantäne ein Papiertiger.`,
        d: `Die konsequente Anwendung der Regeln maximiert die Glaubwürdigkeit der Quarantäne. Ich empfehle das Entern.`
      },
      flawWhy: `Laplace optimierte nur auf die „Konsequenz der Regeln“. Er ließ die wichtigste Variable jeder Verhandlung weg: dem anderen Staatschef Raum zum Einlenken zu geben.`,
      opt: [
        { l: `Die Bucharest entern und durchsuchen`, d: `Stoppe das Schiff nach Vorschrift, gehe an Bord und prüfe die Ladung.`,
          ok: `Die Ladung war nichts als Öl. Die Sowjets prangerten es als „Piraterie“ an, aber es kam zu keinem Zusammenstoß.`,
          ng: `Beim Entern kam es zu einem Handgemenge mit der Besatzung. Die Sowjets kündigten an, ihre Schiffe künftig von Kriegsschiffen eskortieren zu lassen.`,
          tl: `Die US-Marine entert einen sowjetischen Tanker. Die Sowjets prangern es als „Piraterie“ an.` },
        { l: `Passieren lassen, ein anderes Schiff demonstrativ entern`, d: `Identifiziere den unbewaffneten Tanker und lass ihn durch. Wähle am nächsten Tag einen Frachter, der nicht unter sowjetischer Flagge fährt, und entere ihn friedlich, um zu beweisen, dass die Quarantäne echt ist.`,
          ok: `Am 26. wurde die Marucla unter libanesischer Flagge friedlich geentert. Du hast gezeigt, dass die Quarantäne ernst ist, ohne die Sowjets das Gesicht verlieren zu lassen.`,
          ng: `Der Kongress kritisierte die Reaktion als „zu weich“. Ein Zusammenstoß wurde dennoch vermieden.` },
        { l: `Warnschüsse, falls es nicht stoppt`, d: `Zeige, dass jedes Schiff, das die Quarantänelinie überquert, keine Gnade zu erwarten hat.`,
          ok: `Der Tanker stoppte. Doch in der Sowjetunion wächst die Wut über die „amerikanische Provokation“.`,
          ng: `Ein Warnschuss schlug dicht neben dem Schiff ein, und Besatzungsmitglieder wurden verletzt. Die sowjetische Flotte setzte sich in Bewegung.`,
          tl: `Ein US-Kriegsschiff gibt Warnschüsse auf einen sowjetischen Tanker ab. Besatzungsmitglieder werden verletzt.` }
      ],
      hist: `Kennedy ließ die Bucharest nach ihrer Identifizierung passieren. Am nächsten Tag, dem 26., wählte er die Marucla, einen von den Sowjets gecharterten Frachter unter libanesischer Flagge, ließ sie entern, stellte fest, dass keine Waffen an Bord waren, und ließ sie weiterfahren. So zeigte er, dass die Quarantäne ernst war, ohne die Gegenseite zu demütigen.`,
      lesson: `Konsequente Regeln und ein Ausweg für die Gegenseite schließen sich nicht aus. Es gibt mehr als einen Weg, eine Botschaft zu senden.`,
      histTl: `Ließ die Marucla unter libanesischer Flagge friedlich entern`
    },
    {
      clock: `27. Oktober, 16:00 Uhr`,
      title: `Der Schwarze Samstag`,
      sit: `Dies ist der bislang schlimmste Tag. Chruschtschows privater Brief von gestern Abend lautete: „Wenn die Vereinigten Staaten versprechen, nicht in Kuba einzumarschieren, ziehen wir die Raketen ab.“ Doch heute Morgen änderte Radio Moskau die Bedingungen und forderte zusätzlich den Abzug der amerikanischen Jupiter-Raketen aus der Türkei. Und gerade eben wurde ein U-2-Spionageflugzeug über Kuba abgeschossen. Der Pilot, Major Rudolf Anderson, kam ums Leben.`,
      rep: [
        { f: `Verteidigungsministerium`, t: `Der Abschuss der U-2 ist eine gezielte Eskalation, die Chruschtschow persönlich angeordnet hat.`, why: `Das Flugzeug wurde auf Entscheidung der sowjetischen Streitkräfte auf Kuba abgeschossen, ohne Zustimmung Moskaus. Chruschtschow selbst war davon erschüttert.` },
        { f: `Marine`, t: `Nahe der Quarantänelinie werfen wir Übungswasserbomben auf ein sowjetisches U-Boot, um ihm das Signal zum Auftauchen zu geben.` },
        { f: `Außenministerium`, t: `Die Jupiter-Raketen sind veraltet, ihr Abzug wurde bereits erwogen. Doch wenn daraus ein öffentlicher Handel wird, sehen unsere NATO-Verbündeten darin „Amerika, das seine Verbündeten verkauft, um sich selbst zu retten“.` }
      ],
      inv: `Du hast über diplomatische Kanäle klären lassen, wie es zum Abschuss kam. Auch auf sowjetischer Seite gibt es Anzeichen von Verwirrung. Moskau hat ihn höchstwahrscheinlich nicht vorab gebilligt.`,
      adv: {
        c: `Antworte öffentlich nur auf das erste Angebot und regle die Türkei über einen Kanal, den niemand sieht. Beide Seiten brauchen einen Weg, um sagen zu können, dass sie gewonnen haben.`,
        a: `Der Abschuss ist Chruschtschows Botschaft an uns. Wir sollten die Flugabwehrraketenstellungen angreifen, genau wie vorab beschlossen.`,
        d: `Die Raketen in der Türkei sind veraltet und haben fast keinen strategischen Wert. Um die erwarteten Verluste zu minimieren, ist es rational, den Tausch offiziell anzunehmen.`
      },
      flawWhy: `Laplace zählte nur den militärischen Wert der Waffen. Er ließ außer Acht, was ein öffentlicher Handel die Einheit der NATO und die Innenpolitik kosten würde.`,
      opt: [
        { l: `Vergeltung gegen die Flugabwehrstellungen`, d: `Du hast vorab beschlossen, beim Abschuss einer U-2 zurückzuschlagen. Setze es um.`,
          ok: `Die Flugabwehrraketenstellungen wurden zerstört. Die Sowjets haben noch nicht zurückgeschlagen, aber die Tür zu Verhandlungen schließt sich.`,
          ng: `Die sowjetischen Streitkräfte erwiderten den Vergeltungsschlag. Es wird gemeldet, dass die Kommandeure vor Ort in der Lage sind, taktische Atomwaffen einzusetzen.`,
          tl: `US-Streitkräfte bombardieren Flugabwehrraketenstellungen auf Kuba. Sowjetische Streitkräfte schlagen zurück.` },
        { l: `Offiziell nur den ersten Brief beantworten, Türkei geheim zusagen`, d: `Nimm offiziell „Abzug gegen das Versprechen, nicht einzumarschieren“ an. Lass deinen Bruder Robert Botschafter Dobrynin persönlich sagen, dass die Raketen in der Türkei abgezogen werden, unter der Bedingung, dass dies nie öffentlich wird.`,
          ok: `In dieser Nacht traf Robert Kennedy Botschafter Dobrynin. Jetzt bleibt dir nur, auf Moskaus Antwort zu warten.`,
          ng: `Das Angebot wurde übermittelt, doch aus Moskau kommt keine Antwort. Das Militär treibt die Vorbereitungen für einen Luftangriff voran.` },
        { l: `Abzug aus der Türkei offiziell zusagen`, d: `Wäge ein paar veraltete Raketen gegen die Vermeidung eines Atomkriegs ab, und die Antwort ist klar.`,
          ok: `Die Krise entspannte sich. Doch die Türkei und die NATO-Verbündeten protestierten scharf, „Amerika hat seine Verbündeten als Verhandlungsmasse benutzt“.`,
          ng: `Im eigenen Land wurde der öffentliche Handel als „Kapitulation“ angegriffen. Hardliner im Kongress fordern einen Luftangriff.`,
          tl: `Die USA verkünden offiziell den Abzug der Raketen aus der Türkei. Die NATO ist gespalten.` }
      ],
      hist: `Kennedy ignorierte die zweite Botschaft praktisch und antwortete auf die erste. Noch in derselben Nacht teilte sein Bruder Robert Botschafter Dobrynin vertraulich mit, dass die Raketen in der Türkei binnen weniger Monate abgezogen würden. Am selben Tag erörterten Offiziere an Bord des sowjetischen U-Boots B-59, das von US-Schiffen mit Wasserbomben belegt wurde, den Einsatz eines Atomtorpedos. Wassili Archipow, ein ranghoher Offizier an Bord, widersprach, und der Torpedo wurde nicht abgefeuert.`,
      lesson: `Wenn die Lage am unübersichtlichsten ist, unterstelle nicht, dass alles, was die Gegenseite tut, Absicht ist. Bedenke, dass Leute vor Ort in ihrer Organisation auf eigene Faust handeln könnten.`,
      histTl: `Antwortete auf den ersten Brief. Sagte den Abzug der Raketen aus der Türkei vertraulich zu.`
    },
    {
      clock: `28. Oktober, 9:00 Uhr`,
      title: `Die Abzugserklärung`,
      sit: `Radio Moskau hat eine Erklärung Chruschtschows verlesen. Die Raketen auf Kuba werden abgebaut und in die Sowjetunion zurückgebracht. Im ExComm macht sich Erleichterung breit. Doch Luftwaffen-Stabschef Curtis LeMay beharrt: „Das ist die größte Niederlage unserer Geschichte. Wir sollten heute angreifen.“`,
      rep: [
        { f: `Stabschef der Luftwaffe`, t: `Die Sowjets spielen nur auf Zeit. Der Abzug ist eine Lüge, und die Raketen sind noch startbereit.`, why: `Spätere Aufklärung bestätigte, dass die Sowjets die Stellungen tatsächlich abbauten. Im November wurde auch der Abtransport von Raketen fotografiert.` },
        { f: `Außenministerium`, t: `Chruschtschow könnte im eigenen Land scharfe Kritik von Hardlinern drohen.` },
        { f: `Vereinte Nationen`, t: `Kubas Ministerpräsident Castro verweigert Inspektionen vor Ort zur Überprüfung des Abzugs.` }
      ],
      inv: `Du hast die neuesten Fotos der Aufklärungsflugzeuge geprüft. An mehreren Stellungen hat der Abbau bereits begonnen.`,
      adv: {
        c: `Wenn wir triumphieren, gerät Chruschtschow zu Hause in die Enge. Seine Würde zu schützen ist der beste Weg, damit er die Vereinbarung einhält.`,
        a: `Unser Vorteil ist gerade überwältigend. Nutzen wir die Chance, das Kuba-Problem endgültig zu lösen.`,
        d: `Um die Zustimmungswerte zu maximieren, ist jetzt der Moment, klar den Sieg zu beanspruchen. Die Zwischenwahlen sind in neun Tagen.`
      },
      flawWhy: `Laplace optimierte auf kurzfristige Zustimmungswerte. Er übersah die langfristige Variable: den Grund der Gegenseite, die Vereinbarung weiter einzuhalten.`,
      opt: [
        { l: `Mit großer Rede den Sieg verkünden`, d: `Sag der Nation, dass Amerikas Entschlossenheit die Sowjets zum Rückzug gezwungen hat.`,
          ok: `Die Zustimmungswerte schossen in die Höhe. Doch im gedemütigten Moskau geriet der Abbau in Verzug.`,
          ng: `Die Siegesmeldung ermutigte die sowjetischen Hardliner. Das Versprechen, die Raketen abzuziehen, beginnt zu wanken.`,
          tl: `Die USA erklären den „Sieg“. Hardliner gewinnen in der Sowjetunion an Boden.` },
        { l: `Nicht triumphieren, Abzug überprüfen`, d: `Weise deine Regierung an, nicht von „Sieg“ zu sprechen, und gib eine Erklärung ab, die Chruschtschows Entscheidung als „staatsmännisch“ würdigt.`,
          ok: `Die Sowjets setzten den Abzug der Raketen fort. Im Jahr darauf wurde ein „heißer Draht“ zwischen den Staatschefs der USA und der Sowjetunion eingerichtet und der Vertrag über das teilweise Verbot von Kernwaffentests unterzeichnet.`,
          ng: `Der Abzug ging voran, doch Hardliner nannten dich weiterhin „schwach“. Die Vereinbarung hielt trotzdem.` },
        { l: `Druck halten, bis Castro fällt`, d: `Setze die Quarantäne fort und halte die Angriffsvorbereitungen aufrecht.`,
          ok: `Die Sowjets zogen die Raketen weiter ab, doch Kuba verhärtete seine Haltung. Die Spannungen in der Region werden lange anhalten.`,
          ng: `In die Enge getrieben, stoppten die Sowjets den Abzug. Die Krise ist wieder am Anfang.`,
          tl: `Die Quarantäne geht weiter. Die Sowjets stoppen den Abzug, und die Krise flammt erneut auf.` }
      ],
      hist: `Kennedy wies seine Regierung an, nicht von „Sieg“ zu sprechen, und gab eine Erklärung ab, die Chruschtschows Entscheidung würdigte. Im November einigten sich beide Seiten auch auf den Abzug der sowjetischen Il-28-Bomber, und am 20. November wurde die Quarantäne aufgehoben.`,
      lesson: `Wenn du eine Verhandlung gewinnst, achte besonders darauf, dass die Gegenseite zu Hause nicht zu viel verliert. Auch sie braucht einen Grund, die Vereinbarung einzuhalten.`,
      histTl: `Chruschtschow verkündete den Abzug. Die USA triumphierten nicht.`
    }
  ]
};

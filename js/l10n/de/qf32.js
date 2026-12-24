window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Qantas-Flug 32`,
  sub: `Ein beschädigter Riese und 469 Menschen`,
  year: `November 2010`,
  place: `Cockpit von Qantas-Flug 32 (Airbus A380)`,
  role: `Kapitän`,
  roleNote: `An der Stelle von Kapitän Richard de Crespigny`,
  meters: [`Reserven des Flugzeugs`, `Teamarbeit im Cockpit`, `Sicherheit und Ruhe der Passagiere`],
  intro: [
    `Der Morgen des 4. November 2010. Flughafen Changi, Singapur.`,
    `Qantas-Flug 32 von London nach Sydney startet in Singapur. Das Flugzeug ist der größte Passagierjet der Welt, der Airbus A380.`,
    `An Bord sind 469 Passagiere und Crewmitglieder. Im Cockpit sitzen fünf Piloten, darunter Kapitäne, die zu einer Routineprüfung mitfliegen.`,
    `Du bist der Kapitän. Wenige Minuten nach Beginn des Steigflugs ertönen zwei laute Schläge aus Richtung des linken Flügels.`
  ],
  endings: [
    { title: `Alle 469 in Sicherheit`, text: `Jeder Passagier und jedes Crewmitglied verließ das Flugzeug auf eigenen Beinen. Eine ruhige Entscheidung nach der anderen brachte den beschädigten Riesen zurück auf den Boden.` },
    { title: `Eine hart erkämpfte Landung`, text: `Alle Leben wurden gerettet. Doch das Zögern zehrte an deinen Reserven, und beinahe wäre der Punkt ohne Wiederkehr überschritten worden.` },
    { title: `Keine Reserve mehr`, text: `Entscheidung um Entscheidung hast du die verbliebenen Reserven aufgebraucht. Flugzeug und Passagiere standen schließlich am Rand einer Katastrophe.` }
  ],
  epilogue: `In der Geschichte kehrte Flug 32 etwa zwei Stunden nach dem Start zum Flughafen Changi zurück, und alle 469 Passagiere und Crewmitglieder waren unverletzt. Die australische Verkehrssicherheitsbehörde (ATSB) stellte fest, dass ein dünnes Ölrohr im Triebwerk durch einen Fertigungsfehler eine zu dünne Wand hatte und gerissen war. Das austretende Öl fing Feuer, und eine Turbinenscheibe zerbrach und wurde aus dem Triebwerk geschleudert. Qantas ließ seine A380-Flotte zeitweise am Boden, und der Triebwerkshersteller Rolls-Royce untersuchte Triebwerke desselben Typs und tauschte Teile aus.`,
  turns: [
    {
      clock: `Etwa 4 Minuten nach dem Start`,
      title: `Zwei Schläge`,
      sit: `Beim Steigflug durch etwa 7.000 Fuß ertönen zwei laute Schläge aus Richtung des linken Flügels. Eine Warnung für Triebwerk Nr. 2 (das innere Triebwerk am linken Flügel) wird ausgelöst, und auf den Bildschirmen im Cockpit erscheinen nacheinander weitere Warnungen. Das Flugzeug fliegt noch normal. Es hat noch genug Treibstoff bis Sydney an Bord.`,
      rep: [
        { f: `Erster Offizier`, t: `Triebwerk Nr. 2 ist ausgefallen. Warnungen für Hydraulik, Elektrik und Treibstoff kommen eine nach der anderen.` },
        { f: `Flugbegleiter`, t: `Ein Passagier an einem Fensterplatz links sagt, im Flügel sei ein Loch und etwas strömt heraus.` },
        { f: `Grundregel im Betriebshandbuch`, t: `Die A380 ist dafür ausgelegt, nach Ausfall eines Triebwerks sicher mit den übrigen drei zu fliegen. Ist das Verfahren für den Triebwerksausfall abgearbeitet, können wir umkehren und sofort landen.`, why: `Trümmer des Triebwerks hatten den linken Flügel durchschlagen und Treibstofftanks, Hydraulik und Kabel beschädigt. Der Schaden ging weit über ein Triebwerk hinaus.` }
      ],
      inv: `Du hast ein Crewmitglied in die Kabine geschickt, um den linken Flügel durch ein Fenster anzusehen. In der Oberseite des Flügels ist ein Loch, und etwas, das wie Treibstoff aussieht, strömt heraus. Der Schaden beschränkt sich nicht auf das Triebwerk.`,
      adv: {
        c: `Das Flugzeug ist noch stabil. Halten wir die Höhe, kreisen wir und lassen alle herausfinden, was kaputt ist.`,
        a: `Wenn es nur ein Triebwerk ist, fliegen wir am besten direkt zurück und landen. Je länger wir in der Luft sind, desto größer die Gefahr.`,
        d: `Unser Landegewicht liegt weit über dem Limit. Rein nach Zahlen ist der sicherste erste Schritt, Treibstoff abzulassen und das Gewicht zu senken.`
      },
      flawWhy: `Ares ging davon aus, dass „nur ein Triebwerk kaputt“ sei. Tatsächlich waren Flügel, Treibstoffsystem, Hydraulik und Elektrik beschädigt. Zu landen, ohne erst herauszufinden, was noch funktionierte und was nicht, war gefährlich.`,
      opt: [
        { l: `Umkehren und sofort landen`, d: `Dreh um, flieg zurück zum Flughafen Changi und lande direkt.`,
          ok: `Das Flugzeug nahm Kurs auf die Landebahn. Doch der Anflug erfolgte, ohne zu wissen, was ausgefallen war, und das Cockpit tastete sich die ganze Zeit vor.`,
          ng: `Mitten im Anflug merkte die Crew, dass sie auf Systeme gesetzt hatte, die nicht mehr funktionierten. Sie musste durchstarten und verlor noch mehr Reserven.`,
          tl: `Die Crew kehrt um, ohne die Schäden zu prüfen, und fliegt den Anflug im Dunkeln über den Zustand des Flugzeugs.` },
        { l: `Höhe halten und in der Warteschleife Schäden prüfen`, d: `Brich den Steigflug ab, geh in den Horizontalflug und melde der Flugsicherung eine Notlage. Flieg eine Warteschleife nahe dem Flughafen und arbeite die Warnungen einzeln ab.`,
          ok: `Die Flugsicherung reservierte Luftraum für deine Warteschleife. Mit Zeit in der Hand verteilte das Cockpit die Rollen und machte sich an die Warnungen.`,
          ng: `Du bist in die Warteschleife gegangen, doch die Warnungen nahmen weiter zu. Da Treibstoff ausläuft, ist deine Zeit begrenzt.` },
        { l: `Erst Treibstoff ablassen, dann nachdenken`, d: `Mach die Senkung des Landegewichts zur obersten Priorität und beginne mit dem Treibstoffablass.`,
          ok: `Etwas Treibstoff wurde abgelassen. Doch das volle Bild des Schadens verzögerte sich.`,
          ng: `Auch das Treibstoffsystem war beschädigt, und das Ablassen lief nicht wie geplant. Du hast Zeit verloren.`,
          tl: `Die Crew beginnt Treibstoff abzulassen, bevor sie den Schaden prüft, und verliert Zeit.` }
      ],
      hist: `Kapitän de Crespigny brach den Steigflug ab, ging in den Horizontalflug und erklärte der Flugsicherung „PAN PAN“ (ein Dringlichkeitsruf eine Stufe unter dem Notruf). Das Flugzeug flog eine Warteschleife nahe Singapur, und die fünf Piloten teilten die Rollen auf, um den Schaden zu ergründen.`,
      lesson: `Die erste Meldung zeigt meist nur einen Teil des Schadens. Wenn du Zeit zum Handeln hast, sieh dir zuerst das ganze Bild an.`,
      histTl: `Ging in den Horizontalflug und prüfte die Schäden in der Warteschleife`
    },
    {
      clock: `Etwa 10 Minuten nach dem Start`,
      title: `Warnungen ohne Ende`,
      sit: `Auf dem Cockpitbildschirm (dem ECAM) erscheinen immer neue Checklisten. Es sind Dutzende. Treibstofflecks, Ausfall eines Hydrauliksystems, Teilausfall der Elektrik, Probleme mit Bremsen und Fahrwerk. Der Erste Offizier liest sie vor und arbeitet sie nacheinander ab. Alle abzuschließen wird offenbar lange dauern.`,
      rep: [
        { f: `Erster Offizier`, t: `Kaum habe ich eine Checkliste erledigt, erscheint eine neue. Ein Ende ist nicht in Sicht.` },
        { f: `Kabinenchef`, t: `Die Passagiere sind ruhig. Aber wer den Flügel durch die Fenster gesehen hat, ist beunruhigt.` },
        { f: `Warnung Treibstoffungleichgewicht`, t: `Es besteht ein Treibstoffungleichgewicht zwischen linker und rechter Seite. Zur Behebung Treibstoff vom rechten in den linken Flügel umpumpen.`, why: `Die Tanks im linken Flügel waren durchlöchert und verloren Treibstoff. Treibstoff auf die leckende Seite zu pumpen konnte noch mehr Verlust bedeuten. Anzeigen und Verfahren mussten mit dem wirklichen Zustand des Flugzeugs abgeglichen werden.` }
      ],
      inv: `Du hast geprüft, wie schnell die Tankanzeigen fallen. Die linke Seite sinkt deutlich schneller. Die naheliegendste Erklärung für das Ungleichgewicht ist ein Leck im linken Flügel.`,
      adv: {
        c: `Wir dürfen keine Verfahren überspringen. Arbeiten wir jedes sorgfältig ab und bestätigen es gemeinsam.`,
        a: `Wir können nicht warten, bis das Letzte erledigt ist. Prüfen wir zuerst, was wir zum Landen brauchen.`,
        d: `Lassen wir das Ungleichgewicht, verschiebt sich der Schwerpunkt. Am besten pumpen wir wie angezeigt um und bringen das Ungleichgewicht auf null.`
      },
      flawWhy: `Laplace optimierte nur auf „null Ungleichgewicht“. Außen vor blieb eine Tatsache, die der Bildschirm nicht zeigte: Aus dem linken Flügel lief Treibstoff aus.`,
      opt: [
        { l: `Wie angezeigt umpumpen und Ungleichgewicht beheben`, d: `Pumpe zum Schutz des Schwerpunkts Treibstoff vom rechten in den linken Flügel.`,
          ok: `Das Ungleichgewicht wurde kleiner. Doch das Leck im linken Flügel wuchs, und der Restvorrat wurde zur Sorge.`,
          ng: `Der umgepumpte Treibstoff strömte durch das Loch im linken Flügel hinaus. Das Ungleichgewicht wurde noch schlimmer.`,
          tl: `Die Crew pumpt Treibstoff in den leckenden linken Flügel und verliert zusätzlichen Treibstoff.` },
        { l: `Alle Checklisten in der angezeigten Reihenfolge abarbeiten`, d: `Überspring nichts. Führe die Anweisungen auf dem Bildschirm der Reihe nach aus und bestätige jede.`,
          ok: `Nach langer Zeit war jede Checkliste erledigt. Die Verfahren waren befolgt, doch ein vollständiges Bild des Flugzeugs hatte die Crew noch immer nicht.`,
          ng: `Die Arbeit kam voran, doch die schiere Zahl der Warnungen zermürbte das Cockpit.` },
        { l: `Checklisten weiterarbeiten, jemand anderes schafft den Überblick`, d: `Überlass die Checklisten dem Ersten Offizier. Ein anderer Pilot listet auf, „was funktioniert und was nicht“, und prüft zuerst, was für die Landung wichtig ist.`,
          ok: `Neben den Checklisten entstand allmählich ein vollständiges Bild des Flugzeugs. Die Informationen für die Landeplanung fügten sich zusammen.`,
          ng: `Die Aufteilung brachte zusätzliche Prüfungen. Trotzdem wurde das Gesamtbild langsam sichtbar.`,
          tl: `Die Crew beginnt eine Liste funktionierender Systeme, während sie noch die Warnungen abarbeitet.` }
      ],
      hist: `Die Crew arbeitete die angezeigten Checklisten eine nach der anderen ab. Alle abzuschließen soll etwa 50 Minuten gedauert haben. Auch die mitfliegenden Prüfkapitäne halfen, indem sie Prüfungen und Berechnungen übernahmen.`,
      lesson: `Verfahrenstreue ist eine Stärke. Doch wenn es zu viele Verfahren sind, bringt dir die gesonderte Aufgabe, das ganze Bild im Blick zu behalten, die nötigen Fakten früher.`,
      histTl: `Arbeitete Dutzende Checklisten nacheinander ab`
    },
    {
      clock: `Etwa 1 Stunde nach dem Start`,
      title: `Zählen, was bleibt`,
      sit: `Die Checklisten sind fast erledigt. Doch die Liste der Ausfälle ist so lang, dass niemand sehen kann, wie sich dieses Flugzeug verhalten wird. Ein Hydrauliksystem, ein Teil der Elektrik und einige Bremsen sind ausgefallen. Ein Teil des Fahrwerks muss durch die Schwerkraft ausgefahren werden. Aus dem linken Flügel läuft noch immer Treibstoff aus.`,
      rep: [
        { f: `Erster Offizier`, t: `Uns bleiben drei Triebwerke. Aber Nr. 1 und Nr. 4 reagieren auf manche Steuerbefehle auch nicht vollständig.` },
        { f: `Flugsicherung`, t: `Ihr könnt kreisen, solange ihr müsst. Meldet euch, wenn ihr zur Landung bereit seid.` },
        { f: `Ausfallliste`, t: `Zu viele Systeme sind ausgefallen. Es besteht fast keine Chance, das Flugzeug in diesem Zustand ordentlich zu fliegen.`, why: `Nach den Ausfällen gezählt, schien das Flugzeug unfliegbar. Doch zählte man, was übrig war, zeigte sich, dass alles Nötige zum Fliegen noch da war.` }
      ],
      inv: `Du hast die Crew jedes noch funktionierende System aufschreiben lassen. Arbeitende Triebwerke, das verbliebene Hydrauliksystem, die zum Steuern nötigen Flugsteuerungen, einige Bremsen. Fast alles, was man zum Fliegen und Landen braucht, ist da.`,
      adv: {
        c: `So viel ist kaputt. Überstürzen wir nichts. Kreisen wir weiter und sprechen wir es mit den Technikern am Boden durch.`,
        a: `Jede Minute, die wir warten, läuft mehr Treibstoff aus. Das Flugzeug fliegt noch, also landen wir einfach.`,
        d: `Zählt man die verbliebenen Systeme, ist das meiste, was wir zum Fliegen brauchen, intakt. Es lohnt sich, das in der Luft zu bestätigen.`
      },
      flawWhy: `Minerva ließ sich davon beeindrucken, wie viel kaputt war. Die Kosten des Wartens wurden unterschätzt: Treibstoff lief weiter aus, und die Crew wurde immer müder.`,
      opt: [
        { l: `Weiter kreisen und Techniker am Boden befragen`, d: `Kläre die Folgen jedes Ausfalls mit dem Boden, bevor du an die Landung denkst.`,
          ok: `Die Gespräche brachten einige nützliche Fakten. Doch der Treibstoff nahm ab, und das Cockpit wurde müder.`,
          ng: `Je länger gesprochen wurde, desto mehr Sorgen türmten sich auf. Eine Entscheidung rückte nur weiter weg.`,
          tl: `Die Crew bleibt zu lange in der Warteschleife und verliert Reserven durch Leck und Erschöpfung.` },
        { l: `Vom Funktionierenden ausgehen und Steuerung erproben`, d: `Ändere deine Denkweise und setze das Flugzeug aus den funktionierenden Systemen neu zusammen. Richte es vor der Landung in sicherer Höhe wie zur Landung ein und erprobe, wie es sich steuert.`,
          ok: `Das Flugzeug war schwer und reagierte träge, doch der Test bewies, dass es zu fliegen war. Im Cockpit setzte sich das Gefühl durch, dass du es landen kannst.`,
          ng: `Der Test zeigte, dass das Flugzeug noch träger reagierte als gedacht. Trotzdem wurde klar, was du tun konntest.` },
        { l: `Test auslassen und direkt anfliegen`, d: `Vertraue auf den verbliebenen Autopiloten und flieg jetzt die Landebahn an.`,
          ok: `Der Anflug begann. Doch erst in niedriger Höhe merktest du, wie träge das Flugzeug reagierte.`,
          ng: `Mitten im Anflug überraschte dich die schlechte Steuerbarkeit, und du musstest durchstarten.`,
          tl: `Die Crew beginnt den Anflug ohne Steuertest und merkt erst in niedriger Höhe, wie träge das Flugzeug reagiert.` }
      ],
      hist: `Kapitän de Crespigny sagte später, die Denkweise sei umgestellt worden. Statt zu zählen, was kaputt war, zählte der Kapitän, was übrig war. Mit Blick nur auf das, was noch funktionierte, sei es nicht anders gewesen, als eine kleine Cessna zu fliegen. Vor der Landung richtete die Crew das Flugzeug noch in großer Höhe wie zur Landung ein und erprobte, wie es sich steuerte.`,
      lesson: `Eine Liste dessen, was du verloren hast, kann dich lähmen. Zähle, was du noch hast, und deine Möglichkeiten werden sichtbar.`,
      histTl: `Zählte die funktionierenden Systeme neu und erprobte die Steuerung in der Luft`
    },
    {
      clock: `Etwa 1 Stunde 30 Minuten nach dem Start`,
      title: `Viel zu schwer`,
      sit: `Das Flugzeug hat noch einen Großteil des Treibstoffs für Sydney an Bord und liegt etwa 50 Tonnen über seinem maximalen Landegewicht. Laut Landeleistungsberechnung bleiben selbst auf der längsten Bahn in Changi, rund 4.000 m, nur etwa 100 m Bremsreserve. Die Aufsetzgeschwindigkeit wird weit höher sein als normal.`,
      rep: [
        { f: `Leistungsberechnung`, t: `Auf dem Papier kommen wir zum Stehen. Aber die Reserve beträgt rund 100 m. Manche Ausfälle lassen sich nicht vollständig in die Berechnung eingeben.` },
        { f: `Flugsicherung`, t: `Bahn 20C ist frei und wartet auf euch. Die Feuerwehr steht neben der Bahn bereit.` },
        { f: `Treibstoffschätzung`, t: `Kreisen wir noch ein paar Stunden und verbrennen Treibstoff, kommen wir auf das zulässige Gewicht. Das wäre sicherer.`, why: `Aus dem linken Flügel lief weiter Treibstoff aus, und das Ungleichgewicht zwischen beiden Seiten wuchs. Weitere Systeme konnten ausfallen. Stundenlang weiterzufliegen barg, unabhängig vom Gewicht, eigene Gefahren.` }
      ],
      inv: `Du hast geprüft, wie sich die Tankanzeigen verändern. Das Leck im linken Flügel hält an, und das Ungleichgewicht wächst weiter. Stundenlang zu kreisen wird schwierig.`,
      adv: {
        c: `Landen wir, solange die Zahlen uns noch eine Reserve lassen. Je länger wir warten, desto schwerer lässt sich der Zustand des Flugzeugs einschätzen.`,
        a: `Fliegen wir langsamer, wird die Bremsstrecke kürzer. Den Rest machen wir mit Können wett.`,
        d: `Innerhalb des maximalen Landegewichts zu bleiben ist der sicherste Weg. In ein paar Stunden liegen die Werte im Limit.`
      },
      flawWhy: `Laplace wollte nur eine einzige Zahl erfüllen: das Gewichtslimit. Nicht berücksichtigt wurde die Gefahr, dass beim Kreisen weiter Treibstoff ausläuft und weitere Systeme versagen.`,
      opt: [
        { l: `Mit Übergewicht auf der längsten Bahn landen`, d: `Flieg den Anflug schnell, rund 50 Tonnen über dem Limit. Bremse so hart wie möglich, um zum Stehen zu kommen.`,
          ok: `Das Flugzeug setzte weit schneller als normal auf. Mit maximaler Bremsleistung kam es etwa 150 m vor Bahnende zum Stehen.`,
          ng: `Das Aufsetzen war hart, und die Bremsen wurden so heiß, wie sie werden konnten. Trotzdem blieb das Flugzeug auf der Bahn stehen.` },
        { l: `Stundenlang kreisen, bis das Gewicht passt`, d: `Lande erst, wenn das Gewicht innerhalb des Limits liegt.`,
          ok: `Das Gewicht sank. Doch beim Kreisen wuchs das Treibstoffungleichgewicht, und die Crew kam an die Grenze ihrer Kräfte.`,
          ng: `Beim Kreisen erschien eine neue Warnung. Durch den ausgelaufenen Treibstoff ist deine Reserve sogar geschrumpft.`,
          tl: `Die Crew kreist stundenlang bis zum Gewichtslimit und verliert Reserven durch Leck und Erschöpfung.` },
        { l: `Langsamer anfliegen als berechnet`, d: `Fliege langsamer, um die Bremsstrecke zu verkürzen.`,
          ok: `Das Flugzeug kam zum Stehen. Doch im Anflug wäre fast die Überziehwarnung ausgelöst worden.`,
          ng: `Bei zu niedriger Geschwindigkeit sackte das Flugzeug durch, und das harte Aufsetzen beschädigte das Fahrwerk.`,
          tl: `Die Crew fliegt den Anflug zu langsam und gerät an den Rand eines Strömungsabrisses.` }
      ],
      hist: `Die Crew entschied sich für die Landung mit Übergewicht. Das Flugzeug setzte auf Bahn 20C weit schneller als normal auf und kam mit etwa 150 m Restbahn zum Stehen. Es war rund zwei Stunden nach dem Start.`,
      lesson: `Die Zahlen in den Vorschriften sind Richtwerte für die Sicherheit an normalen Tagen. Im Notfall wäge die Gefahr des Wartens, um die Regeln einzuhalten, gegen die Gefahr ab, sie zu überschreiten.`,
      histTl: `Landete mit rund 50 Tonnen Übergewicht auf der längsten Bahn`
    },
    {
      clock: `Kurz nach der Landung`,
      title: `Das Triebwerk, das nicht stoppt`,
      sit: `Das Flugzeug steht. Doch Triebwerk Nr. 1 (das äußere Triebwerk am linken Flügel) läuft trotz Abstellbefehl weiter. Aus dem linken Flügel läuft Treibstoff aus, und die Bremsen sind extrem heiß. Einige Reifen sind geplatzt. Feuerwehrfahrzeuge umstellen das Flugzeug. In der Kabine sind 440 Passagiere.`,
      rep: [
        { f: `Feuerwehr`, t: `Das Treibstoffleck kommt aus dem linken Flügel. Die Hitze der Bremsen macht uns Sorgen. Wir beginnen mit Schaum zu kühlen.` },
        { f: `Kabinenchef`, t: `Die Passagiere sind ruhig. Schon die Notrutschen zu benutzen, könnte Menschen verletzen.` },
        { f: `Passagier`, t: `Bevor ein Feuer ausbricht, sollten alle aus jeder Tür gleichzeitig über die Rutschen raus.`, why: `Auf der linken Seite waren der auslaufende Treibstoff und das noch laufende Triebwerk Nr. 1. Dort Rutschen auszulösen hätte Passagiere mitten in die Gefahr gebracht. Evakuierungen über Rutschen führen zudem oft schon selbst zu Verletzungen.` }
      ],
      inv: `Du hast Kontakt zur Feuerwehr aufgenommen, um die Lage zu prüfen. Bisher gibt es kein Feuer. Der auslaufende Treibstoff und Triebwerk Nr. 1 sind links. An eine Tür rechts können Treppen gebracht werden.`,
      adv: {
        c: `Es brennt nicht. Die Passagiere an Bord zu halten und rechts über die Treppe aussteigen zu lassen, verursacht die wenigsten Verletzungen.`,
        a: `Der Treibstoff und die heißen Bremsen sind gleich nebenan. Wir sollten alle durch jede Tür hinausbringen. Jede Sekunde zählt.`,
        d: `Warten alle an Bord, bis das Triebwerk steht, ist die Unfallwahrscheinlichkeit draußen am geringsten.`
      },
      flawWhy: `Ares sah nur das Tempo. Übersehen wurde, dass die linken Rutschen Menschen direkt neben den auslaufenden Treibstoff und das laufende Triebwerk brächten und dass die Rutschen selbst Verletzungen verursachen.`,
      opt: [
        { l: `Über die Rutschen aus allen Türen evakuieren`, d: `Bring alle so schnell wie möglich aus dem Flugzeug, bevor ein Feuer ausbricht.`,
          ok: `Alle waren in kurzer Zeit draußen. Doch Passagiere auf der linken Seite liefen am Treibstoff vorbei, und manche wurden auf den Rutschen verletzt.`,
          ng: `Viele Menschen wurden auf den Rutschen verletzt. Links landeten Passagiere direkt neben dem auslaufenden Treibstoff.`,
          tl: `Die Passagiere evakuieren über die Rutschen aus allen Türen, und einige werden verletzt.` },
        { l: `An Bord halten, dann rechts über die Treppe`, d: `Benutze die Rutschen nicht. Lass bei bereitstehender Feuerwehr Treppen an eine Tür rechts bringen, weg vom Leck, und die Passagiere aussteigen. Informiere sie laufend über das Geschehen.`,
          ok: `Die Passagiere stiegen rechts über die Treppe aus und fuhren mit Bussen zum Terminal. Alle 469 Menschen waren in Sicherheit.`,
          ng: `Die Treppen bereitzustellen dauerte, und die Passagiere warteten lange an Bord. Unruhe machte sich breit, doch niemand wurde verletzt.` },
        { l: `Alle warten lassen, bis Triebwerk Nr. 1 steht`, d: `Niemand verlässt das Flugzeug, bis die Gefahrenquelle beseitigt ist.`,
          ok: `Die Gefahr wurde vermieden. Doch die Passagiere warteten lange in der engen Kabine, bis das Triebwerk stand.`,
          ng: `Während des Wartens verbreitete sich in der Kabine die Angst vor dem auslaufenden Treibstoff und den heißen Bremsen.`,
          tl: `Die Passagiere werden stundenlang an Bord gehalten, bis Triebwerk Nr. 1 steht.` }
      ],
      hist: `Kapitän de Crespigny entschied, keine Notevakuierung über die Rutschen durchzuführen. Die Passagiere verließen das Flugzeug über Treppen an der rechten Seite. Etwa eine Stunde nach der Landung sollen sie auszusteigen begonnen haben. Der Abstellbefehl erreichte Triebwerk Nr. 1 nicht, und es kam erst Stunden nach der Landung zum Stillstand, nachdem die Feuerwehr gewaltige Mengen Wasser und Schaum hineingespritzt hatte.`,
      lesson: `„Schnell raus“ ist nicht immer die sicherste Wahl. Vergleiche, wo die Gefahr liegt, mit der Gefahr der Flucht selbst.`,
      histTl: `Alle stiegen rechts über die Treppe aus, ohne die Rutschen zu benutzen`
    }
  ]
};

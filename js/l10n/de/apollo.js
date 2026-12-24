window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apollo 13`,
  sub: `320.000 km von der Erde entfernt`,
  year: `April 1970`,
  place: `Kontrollzentrum, Manned Spacecraft Center, Houston`,
  role: `Flugdirektor`,
  roleNote: `An der Stelle von Gene Kranz`,
  meters: [`Strom und Vorräte`, `Lebenserhaltung der Crew`, `Rückflugbahn`],
  intro: [
    `Am 11. April 1970 startete Apollo 13 zu einer Mondlandung.`,
    `Die Besatzung bestand aus drei Männern: Kommandant Jim Lovell, Fred Haise und Jack Swigert.`,
    `Apollo 11 war im Jahr zuvor auf dem Mond gelandet, und das öffentliche Interesse ließ nach. Nur wenige Sender übertrugen die Sendungen.`,
    `Du bist der Flugdirektor, der das Team im Kontrollzentrum in Houston führt.`
  ],
  endings: [
    { title: `Ein erfolgreicher Fehlschlag`, text: `Alle drei kamen lebend heim. Sie landeten nie auf dem Mond, doch das Kontrollzentrum vollbrachte eine Rückkehr, die fast unmöglich war.` },
    { title: `Gerade so zu Hause`, text: `Die Crew hat es zurück geschafft. Doch es blieb so gut wie keine Reserve. Mehrere deiner Entscheidungen hatten ihre Überlebenschancen geschmälert.` },
    { title: `Stille in der Leitung`, text: `Nach dem Wiedereintritt kam nie wieder eine Antwort im Kontrollzentrum an.` }
  ],
  epilogue: `In der Geschichte wasserte Apollo 13 am 17. April im Südpazifik, und alle drei Besatzungsmitglieder überlebten. Die Mondlandung ging verloren, doch die Mission wird „ein erfolgreicher Fehlschlag“ genannt. Ursache des Unfalls war die Verkabelung an einem Heizelement in einem Sauerstofftank, die bei Arbeiten vor dem Start beschädigt worden war.`,
  turns: [
    {
      clock: `13. April, 21:08 Uhr (55 Std. 55 Min. nach dem Start)`,
      title: `„Houston, wir hatten ein Problem“`,
      sit: `Etwa 320.000 km von der Erde entfernt, den Mond direkt voraus, kommt ein Funkspruch von Apollo 13: „Houston, wir hatten ein Problem.“ Sofort zeigen die Instrumente der Kommandokapsel Odyssey ungewöhnliche Werte. Sauerstofftank 2 meldet null Druck. Zwei der drei Brennstoffzellen sind ausgefallen.`,
      rep: [
        { f: `Strom und Umwelt (EECOM)`, t: `Druck in Sauerstofftank 2 ist null. Tank 1 fällt weiter. Brennstoffzellen 1 und 3 sind ausgefallen.` },
        { f: `Messtechnik`, t: `Es ist unnatürlich, dass so viele Ausfälle gleichzeitig auftreten. Höchstwahrscheinlich sind die Instrumente selbst defekt.`, why: `Anfangs vermuteten viele im Kontrollzentrum einen Instrumentenfehler. Doch das „entweichende Gas“, das die Crew sah, war echt, und tatsächlich war ein Sauerstofftank geborsten. Stimmen mehrere unabhängige Belege überein, sollte man zuerst an der Erklärung „defekte Instrumente“ zweifeln.` },
        { f: `Funkkontakt (CAPCOM)`, t: `Kommandant Lovell: „Wir sehen aus dem Fenster etwas entweichen. Irgendein Gas tritt ins All aus.“` }
      ],
      inv: `Du hast die Beobachtungen der Crew, die Beschleunigungsaufzeichnungen und mehrere Druckmesser verglichen. Alle änderten sich im selben Moment. Das ist ein echter Schaden, kein Instrumentenfehler.`,
      adv: {
        c: `Bevor wir die Ursache suchen, müssen wir die Lebensader der Crew sichern. Fahrt jetzt sofort die Mondfähre hoch.`,
        a: `Wir dürfen die Mondlandung nicht wegen einer Instrumentenstörung aufgeben. Ruhe bewahren und weiter beobachten.`,
        d: `Die wahrscheinlichste Ursache des Lecks ist das Brennstoffzellensystem. Das Schließen der Reaktantenventile wird das prüfen.`
      },
      flawWhy: `Ares nahm die Meldung vom „Instrumentenfehler“ für bare Münze. Er ignorierte unabhängige Belege: was die Crew mit eigenen Augen sah.`,
      opt: [
        { l: `Als Messfehler werten und weiter beobachten`, d: `Fliegt wie geplant weiter zum Mond, bis ihr sicher seid, dass die abnormen Werte echt sind.`,
          ok: `Die Werte verschlechterten sich langsamer als befürchtet. Doch wertvolle Zeit ging verloren.`,
          ng: `Der Sauerstoff strömte weiter aus. Als es jemand merkte, war der Strom der Kommandokapsel fast aufgebraucht.`,
          tl: `Das Kontrollzentrum hält es für einen Instrumentenfehler, die Reaktion verzögert sich stark.` },
        { l: `Ventile der Brennstoffzellen schließen`, d: `Versucht, die Quelle des Lecks abzusperren. Einmal geschlossen, sind die Brennstoffzellen nie wieder nutzbar, und die Mondlandung wird unmöglich.`,
          ok: `Das Schließen der Ventile stoppte das Sauerstoffleck nicht. Nun ist klar, dass die Brennstoffzellen nicht die Ursache waren. Als Nächstes kommt die Mondfähre.`,
          ng: `Das Schließen der Ventile stoppte das Leck nicht. Die Suche nach der Ursache dauerte zu lange und zehrte an der Stromreserve.` },
        { l: `Mondfähre Aquarius sofort hochfahren`, d: `Die Ursache kommt später. Bereitet sofort die Mondfähre als Rettungsboot vor.`,
          ok: `Die Mondfähre ging früh in Betrieb, und es blieb reichlich Zeit, die Navigationsdaten aus der Kommandokapsel zu übertragen.`,
          ng: `In der Eile wurden Schritte ausgelassen, und ein Teil des Verfahrens musste wiederholt werden.`,
          tl: `Kurz nach dem Ausfall wird die Mondfähre hochgefahren.` }
      ],
      hist: `Zunächst vermutete das Kontrollzentrum ein Instrumentenproblem. Kranz sagte seinem Team: „Lasst uns die Sache nicht durch Raten verschlimmern“, und ließ die Lage bestätigen. Die Reaktantenventile der Brennstoffzellen wurden geschlossen, um das Leck zu stoppen, doch es half nicht, und damit war die Mondlandung aufgegeben. Die Crew zog bald in die Mondfähre Aquarius um.`,
      lesson: `Weisen mehrere unabhängige Belege in dieselbe Richtung, misstraue der Hoffnung, „es sind nur die Instrumente“.`,
      histTl: `Ein Sauerstofftank barst. Das Schließen der Ventile half nicht, die Crew zog sich in die Mondfähre zurück.`
    },
    {
      clock: `13. April, 23:00 Uhr (57 Std. nach dem Start)`,
      title: `Der Weg nach Hause`,
      sit: `Die drei Astronauten sind in die Mondfähre Aquarius umgezogen. Die Kommandokapsel Odyssey wurde abgeschaltet, um ihre Batterien für den Wiedereintritt zu schonen. Nun stellt sich die Frage, wie sie heimkommen. Es gibt zwei Pläne. Der eine ist ein „direkter Abbruch“: das Haupttriebwerk der Kommandokapsel (das SPS-Triebwerk) zünden und noch vor dem Mond umkehren. Der andere bringt das Schiff auf eine „freie Rückkehrbahn“, die um die Rückseite des Mondes zur Erde zurückführt.`,
      rep: [
        { f: `Flugbahnkontrolle (FIDO)`, t: `Ein direkter Abbruch würde die Wasserung etwa anderthalb Tage früher bringen.` },
        { f: `Antrieb`, t: `Das Haupttriebwerk sitzt am Servicemodul, wo die Explosion geschah. Ob es beschädigt ist, haben wir nicht geklärt.` },
        { f: `Technischer Stab`, t: `Das Drucksystem des Haupttriebwerks zeigt normale Werte. Eine Zündung sollte kein Problem sein.`, why: `Das volle Ausmaß der Schäden am Servicemodul kannte niemand, bis es kurz vor dem Wiedereintritt abgeworfen und fotografiert wurde. Eine ganze Außenwand war weggesprengt. Eine Zündung hätte noch größeren Schaden anrichten können.` }
      ],
      inv: `Einige Sensoren am Haupttriebwerk liefern keinerlei Daten. Die normalen Werte stammen nur von den noch funktionierenden Sensoren.`,
      adv: {
        c: `Wir sollten nicht drei Leben auf ein Triebwerk setzen, das beschädigt sein könnte.`,
        a: `Wir müssen sie so schnell wie möglich zur Erde bringen. Ein direkter Abbruch spart anderthalb Tage.`,
        d: `Gemessen an Sauerstoff- und Stromvorrat bietet die kürzere Rückflugzeit die höchste Überlebenswahrscheinlichkeit. Das Haupttriebwerk zeigt Normalwerte.`
      },
      flawWhy: `Laplaces Rechnung setzte voraus, dass das Haupttriebwerk normal arbeitet. Er behandelte Sensoren ohne Daten, als meldeten sie „kein Problem“.`,
      opt: [
        { l: `Direkter Abbruch mit dem Haupttriebwerk`, d: `Kehrt auf dem schnellsten Weg zur Erde zurück. Dafür muss aber das Haupttriebwerk am beschädigten Servicemodul zünden.`,
          ok: `Das Haupttriebwerk hielt. Die Rückkehr war viel schneller, aber es war ein Spiel auf sehr dünnem Eis.`,
          ng: `Gleich nach der Zündung bebte das Servicemodul heftig, und das Triebwerk schaltete ab. Die Flugbahn wurde weit abgelenkt.`,
          tl: `Man versucht einen direkten Abbruch mit dem Triebwerk des beschädigten Servicemoduls.` },
        { l: `Um den Mond, Korrektur mit der Mondfähre`, d: `Nutzt das Abstiegstriebwerk der Mondfähre, um auf eine freie Rückkehrbahn zu gelangen. Nach der Umrundung der Mondrückseite erneut zünden (die PC+2-Zündung), um die Rückkehr zu beschleunigen.`,
          ok: `Die Zündung des Abstiegstriebwerks gelang. Die zweite Zündung nach der Mondrückseite zog die Wasserung um etwa 10 Stunden vor.`,
          ng: `Die Zündung gelang, doch ein kleiner Bahnfehler blieb. Er muss später korrigiert werden.` },
        { l: `In die Mondumlaufbahn und neu sammeln`, d: `Umkreist den Mond und nehmt euch Zeit für einen Plan.`,
          ok: `Das Schiff schaffte es in den Orbit, doch wieder herauszukommen wird kostbaren Treibstoff und Strom verbrauchen.`,
          ng: `Der Treibstoff reicht nicht, um die Mondumlaufbahn zu verlassen. Die Lage hat sich verschlimmert.`,
          tl: `Sie schwenken in die Mondumlaufbahn ein, haben aber zu wenig Treibstoff, um sie zu verlassen.` }
      ],
      hist: `Kranz entschied, das möglicherweise beschädigte Haupttriebwerk nicht zu benutzen. Das Abstiegstriebwerk der Mondfähre brachte das Schiff wieder auf eine freie Rückkehrbahn, und etwa zwei Stunden nach Passieren der Mondrückseite beschleunigte eine zweite Zündung (die PC+2-Zündung) die Rückkehr.`,
      lesson: `Unterscheide ein „normal“, das wirklich bestätigt wurde, von einem, das nur bedeutet, dass noch kein Problem entdeckt wurde.`,
      histTl: `Freie Rückkehrbahn um den Mond. Die PC+2-Zündung verkürzte die Rückkehr.`
    },
    {
      clock: `14. April (80 Std. nach dem Start)`,
      title: `Strom rationieren`,
      sit: `Die Mondfähre Aquarius war für zwei Personen für etwa zwei Tage gebaut. Nun müssen drei Menschen fast vier Tage darin leben. Strom und Kühlwasser reichen bei Weitem nicht. Die Batterien der Kommandokapsel sind die einzige Stromquelle für den Wiedereintritt in die Erdatmosphäre.`,
      rep: [
        { f: `Mondfähren-Systeme (TELMU)`, t: `Bei diesem Verbrauch geht der Strom gut ein Dutzend Stunden vor der Wasserung aus. Wir müssen den Verbrauch drastisch senken.` },
        { f: `Strom und Umwelt`, t: `Die Batterien der Kommandokapsel haben Reserven. Wir können etwas in die Mondfähre umleiten und sind beim Wiedereintritt trotzdem sicher.`, why: `Die Batterien der Kommandokapsel reichten kaum für den Wiedereintritt. Tatsächlich war das Gegenteil nötig: ein Verfahren, um sie aus der Mondfähre nachzuladen.` },
        { f: `Ärzteteam`, t: `Wird es in der Kabine zu kalt, sinken die Kräfte der Crew, und ihr Urteilsvermögen leidet.` }
      ],
      inv: `Du hast den Rest in den Batterien der Kommandokapsel mit dem Bedarf des Wiedereintrittsverfahrens verglichen. Es gibt kaum Reserve.`,
      adv: {
        c: `Kraft und Urteilsvermögen der Crew sind auch Ressourcen. Wir dürfen die Kälte sie nicht zu sehr zermürben lassen.`,
        a: `Kommen sie nicht heim, zählt nichts anderes. Schaltet alles ab, was nicht zum Überleben nötig ist.`,
        d: `Verteilen wir die verbleibende Ladung gleichmäßig auf alle Stromquellen, wird die Gesamtbetriebsdauer maximal.`
      },
      flawWhy: `Laplace optimierte den Strom als bloße „Menge“. Er ließ die Bedingung aus, dass die Batterien der Kommandokapsel für den Wiedereintritt reserviert waren und nicht ersetzt werden konnten.`,
      opt: [
        { l: `Alles Überflüssige abschalten`, d: `Schaltet auch den Bordcomputer und die Heizungen ab. Die Kabine wird eiskalt, aber der Strom reicht bis zur Rückkehr.`,
          ok: `Der Stromverbrauch sank auf etwa ein Fünftel. Die Kabinentemperatur liegt bei rund 3 °C. Die Crew zittert und hält durch.`,
          ng: `Der Strom scheint nun zu reichen. Doch Kälte und Schlafmangel zermürben die Crew schwer.` },
        { l: `Strom sparen, etwas Komfort behalten`, d: `Lasst ein Minimum an Heizung an, um die Kräfte der Crew zu schonen.`,
          ok: `Die Crew blieb in guter Verfassung, doch die Stromreserve ist gefährlich dünn.`,
          ng: `Der Verbrauch lag über den Berechnungen. Nun dürfte der Strom vor der Wasserung ausgehen.`,
          tl: `Einige Heizungen bleiben an, und ein Strommangel ist zu erwarten.` },
        { l: `Strom der Kommandokapsel in die Fähre leiten`, d: `Teilt die Reserve und verschafft der Mondfähre etwas Luft.`,
          ok: `Die Mondfähre hat nun etwas Spielraum. Doch für den Wiedereintritt reicht der Strom nicht mehr.`,
          ng: `Die Batterien der Kommandokapsel sanken unter das für den Wiedereintritt nötige Niveau. Die letzte Etappe der Rückkehr ist in Gefahr.`,
          tl: `Strom aus den Batterien der Kommandokapsel wird umgeleitet, für den Wiedereintritt bleibt zu wenig.` }
      ],
      hist: `Das Kontrollzentrum senkte den Stromverbrauch der Mondfähre auf etwa ein Fünftel des Normalen. Die Kabinentemperatur fiel auf rund 3 °C, und Kondenswasser gefror an den Fenstern. Die Crew schlief kaum.`,
      lesson: `Bestimme zuerst die Ressourcen, die nicht ersetzbar sind, und rühre sie nicht an. Alle anderen Anpassungen kommen danach.`,
      histTl: `Verbrauch auf etwa ein Fünftel gesenkt. Die Kabine kühlte auf rund 3 °C ab.`
    },
    {
      clock: `14. April (85 Std. nach dem Start)`,
      title: `Kohlendioxid`,
      sit: `Nun ist Kohlendioxid das Problem. Der Absorber der Mondfähre (Lithiumhydroxid) reicht nur für zwei Personen für zwei Tage. Der Pegel nähert sich dem Gefahrenbereich. Die Kommandokapsel hat reichlich Ersatzkartuschen. Aber ihre Kartuschen sind eckig, und das System der Mondfähre nimmt nur runde.`,
      rep: [
        { f: `Bordsysteme der Crew`, t: `Bei diesem Verlauf erreicht das Kohlendioxid in etwa einem Tag gefährliche Werte.` },
        { f: `Technik`, t: `An Bord gibt es Plastiktüten, Panzerband, die Pappeinbände des Flugplans, Socken, Schläuche und so weiter.` },
        { f: `Ein Mitglied des Ärzteteams`, t: `Den zulässigen Kohlendioxid-Grenzwert anzuheben, schadet der Gesundheit der Crew nicht ernsthaft.`, why: `Höhere Kohlendioxidwerte verursachen Kopfschmerzen, schlechtes Urteilsvermögen und Verwirrung. Bei einer Rückkehr, die präzise Handgriffe und Berechnungen verlangt, könnte das tödlich sein.` }
      ],
      inv: `Du hast die Daten der Luft- und Raumfahrtmedizin geprüft. Steigen die Werte, folgen Kopfschmerzen, schlechtes Urteil und getrübtes Denken. Für eine Crew, die gleich präzise Manöver fliegen muss, ist das zu gefährlich.`,
      adv: {
        c: `Sammelt am Boden genau die Gegenstände, die sie an Bord haben, und lasst unsere Leute herausfinden, wie man etwas baut.`,
        a: `Wir sollten das Problem selbst verkürzen. Verkürzt die Zeit bis zur Heimkehr.`,
        d: `Laut Daten des Ärzteteams birgt ein höherer Grenzwert kaum Gesundheitsrisiken. Und er vermeidet das Risiko eines gescheiterten Behelfs.`
      },
      flawWhy: `Laplace speiste die Aussage eines einzigen Mitglieds des Ärzteteams direkt in seine Rechnung ein. Er prüfte sie nie gegen andere Daten.`,
      opt: [
        { l: `Adapter aus Bordmaterial bauen lassen`, d: `Sammelt die gleichen Gegenstände am Boden und lasst Ingenieure herausfinden, wie eine eckige Kartusche ins runde System passt. Lest die Schritte per Funk hoch.`,
          ok: `Die Ingenieure ersannen ein Gerät namens „Briefkasten“. Als die Crew es Schritt für Schritt baute, sank der Kohlendioxidwert rasch.`,
          ng: `Der erste Versuch scheiterte an einem Luftleck. Die Wiederholung kostete Zeit, doch am Ende klappte es.` },
        { l: `Grenzwert anheben und durchhalten lassen`, d: `Vermeidet das Risiko eines gescheiterten Behelfs und lasst die Crew hohe Werte ertragen.`,
          ok: `Die Crew hielt durch. Doch sie klagte über Kopfschmerzen, und Rechenfehler häuften sich.`,
          ng: `Das Urteilsvermögen der Crew ließ sichtlich nach, und bei einer Kurskorrektur passierte ein Fehler.`,
          tl: `Der Kohlendioxid-Grenzwert wird angehoben, und das Urteilsvermögen der Crew leidet.` },
        { l: `Außerplanmäßig zünden, schneller heim`, d: `Verkürzt die Heimreise, damit der Absorber reicht.`,
          ok: `Die Rückkehr rückte einige Stunden vor. Doch das kostete zusätzlichen Treibstoff und Strom, und die Bahn driftete vom Kurs ab.`,
          ng: `Ein Fehler bei der Zündung machte den Wiedereintrittswinkel zu flach. Nun droht das Schiff von der Atmosphäre abzuprallen.`,
          tl: `Eine außerplanmäßige Zündung erfolgt, und die Rückflugbahn gerät aus dem Kurs.` }
      ],
      hist: `Nur mit Gegenständen, die auch an Bord waren, entwickelten die Ingenieure den „Briefkasten“, der die eckigen Kartuschen mit dem runden System verband. Das Kontrollzentrum las etwa eine Stunde lang die Bauschritte hoch, aus Plastiktüten, Pappe, Panzerband und Socken. Der Kohlendioxidwert begann zu sinken.`,
      lesson: `Wenn du deine Grenzen präzise als „was schon da ist“ bestimmst, wird die Lösungssuche klarer. Die gleichen Bedingungen am Boden nachzustellen, war der Schlüssel.`,
      histTl: `Ein selbstgebauter „Briefkasten“ entfernte das Kohlendioxid`
    },
    {
      clock: `16. April (125 Std. nach dem Start)`,
      title: `Die vereiste Kommandokapsel`,
      sit: `Noch ein Tag bis zum Wiedereintritt. Die eiskalte Kommandokapsel Odyssey muss wieder hochgefahren werden. Noch nie hat jemand eine Kommandokapsel neu gestartet, nachdem sie im All abgeschaltet war. Das Standardverfahren braucht mehr Strom, als die Batterien noch haben. Und Feuchtigkeit auf den Geräten könnte Kurzschlüsse auslösen.`,
      rep: [
        { f: `Simulatorteam`, t: `Ersatzastronaut Mattingly kann ein neues Startverfahren am Boden im Simulator testen. Es wird aber mehrere Stunden dauern.` },
        { f: `Strom und Umwelt`, t: `Durch Kondenswasser besteht Kurzschlussgefahr. Die meisten Geräte sind jedoch gegen Feuchtigkeit geschützt.` },
        { f: `Flugplanung`, t: `Das Standardverfahren ein wenig zu kürzen, reicht völlig. Es muss nicht von Grund auf neu entwickelt werden.`, why: `Das Standardverfahren setzte voraus, dass Strom im Überfluss vorhanden ist. Ohne jeden Schritt, der entfallen sollte, einzeln zu prüfen, konnte niemand wissen, wo der Strom ausgehen würde.` }
      ],
      inv: `Du hast den Stromverbrauch jedes Schritts im Standardverfahren addiert. Ein bisschen Kürzen reicht nicht. Die Batterien wären vor dem Wiedereintritt leer.`,
      adv: {
        c: `Die Crew ist erschöpft. Lasst sie jetzt ruhen und fahrt erst ganz am Schluss alles hoch.`,
        a: `Es ist keine Zeit. Das Standardverfahren zu kürzen, genügt.`,
        d: `Die Ausfallwahrscheinlichkeit eines ungetesteten Verfahrens können wir nicht schätzen. Es sollte im Simulator überprüft werden.`
      },
      flawWhy: `Minerva stellte die Sorge um die Crew voran und übersah das größte Risiko: eine erschöpfte Crew, die ein ungetestetes Verfahren mit nur einem Versuch ausführt.`,
      opt: [
        { l: `Im Simulator geprüftes Verfahren hochfunken`, d: `Mattingly testet am Boden jeden Schritt eines neuen Startverfahrens. Es kostet Zeit, doch ihr funkt es erst hoch, wenn feststeht, dass es ins Strombudget passt.`,
          ok: `Das neue Verfahren blieb im Strombudget. Die Kommandokapsel Odyssey erwachte wieder zum Leben, und ihre Anzeigen leuchteten auf.`,
          ng: `Das Verfahren funktionierte, doch die Prüfung dauerte lange, und die Crew kam nicht zur Ruhe.` },
        { l: `Standardverfahren kürzen und früh starten`, d: `Verlasst euch auf Erfahrung, streicht unnötige Schritte und startet sofort.`,
          ok: `Der Start gelang. Doch es ist kaum Strom übrig. Der Wiedereintritt wird zum Stoßgebet.`,
          ng: `Mitten im Start wurde der Strom knapp, und das Einrichten des Bordcomputers war ein Kampf.`,
          tl: `Die Kommandokapsel wird mit gekürztem Verfahren gestartet. Wenig Strom gefährdet den Wiedereintritt.` },
        { l: `Bis zuletzt warten, dann alles starten`, d: `Lasst die Crew ruhen und fahrt kurz vor dem Wiedereintritt alles auf einmal hoch.`,
          ok: `Die Crew kam ein wenig zur Ruhe. Doch für das Aufspüren von Fehlern blieb keine Zeit, und der Wiedereintritt war nervenaufreibend.`,
          ng: `Der Start dauerte länger als erwartet, und die Vorbereitungen auf den Wiedereintritt werden womöglich nicht rechtzeitig fertig.`,
          tl: `Der Start der Kommandokapsel wird bis zuletzt aufgeschoben, die Vorbereitungen geraten in Verzug.` }
      ],
      hist: `Ersatzastronaut Ken Mattingly und andere testeten am Boden im Simulator Schritt für Schritt ein neues Startverfahren. Es blieb im Strombudget, und die Kommandokapsel startete sicher. Am 17. April wasserte die Odyssey im Südpazifik, und alle drei Besatzungsmitglieder überlebten.`,
      lesson: `Je weniger Zeit du hast, desto verlockender ist es, an der Prüfung zu sparen. Doch gerade ein Verfahren, für das du nur einen Versuch hast, sollte man vorher testen.`,
      histTl: `Kommandokapsel mit geprüftem Verfahren gestartet. Mit allen drei lebend im Südpazifik gewassert.`
    }
  ]
};

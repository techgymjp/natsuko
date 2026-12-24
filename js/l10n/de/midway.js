window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: "Die Schlacht um Midway",
  sub: "Der schicksalhafte Morgen",
  year: "Juni 1942",
  place: "Nordpazifik, Brücke des Trägers Akagi",
  role: "Befehlshaber der 1. Luftflotte",
  roleNote: "An der Stelle von Vizeadmiral Chūichi Nagumo",
  meters: ["Trägerstärke", "Missionsziele", "Kenntnis des Feindes"],
  intro: [
    "Juni 1942. Sechs Monate nach Pearl Harbor hat die Kaiserlich Japanische Marine im Pazifik die Oberhand.",
    "Die Vereinigte Flotte hat einen Plan zur Einnahme der Insel Midway entworfen. Ziel ist es, die amerikanischen Träger herauszulocken und zu vernichten.",
    "Die Kidō Butai, ein Angriffsverband aus vier Trägern, soll den Stützpunkt der Insel treffen und zugleich jeden amerikanischen Träger angreifen, der auftaucht. Sie verfolgt zwei Ziele auf einmal.",
    "Du bist der Befehlshaber der 1. Luftflotte. Du stehst auf der Brücke des Flaggschiffs Akagi. Alle Zeiten sind Ortszeit."
  ],
  endings: [
    { title: "Die Flotte bleibt erhalten", text: "Die Missionsziele wurden nicht erreicht. Doch du hast die meisten Träger und die erfahrenen Besatzungen heimgebracht. Der Krieg geht weiter." },
    { title: "Ein teures Unentschieden", text: "Du hast schwere Verluste erlitten, aber auch die Amerikaner hart getroffen. Dennoch werden die verlorenen Veteranen nicht leicht zu ersetzen sein." },
    { title: "Die Trägerflotte vernichtet", text: "Die Trägerflotte erlitt einen vernichtenden Schlag. Von diesem Tag an beginnt sich das Blatt im Pazifikkrieg zu wenden." }
  ],
  epilogue: "In der Geschichte verlor die japanische Marine vier Träger (Akagi, Kaga, Soryu, Hiryu), einen Schweren Kreuzer und viele erfahrene Flugzeugbesatzungen und Mechaniker. Die Amerikaner verloren den Träger Yorktown und einen Zerstörer. Nach dieser Schlacht ging die Initiative im Pazifikkrieg an die Vereinigten Staaten über.",
  turns: [
    {
      clock: "4. Juni, 4:30 Uhr",
      title: "Das Suchnetz",
      sit: "Du befehligst vier Träger (Akagi, Kaga, Hiryu, Soryu) für den Angriff auf Midway. Die erste Angriffswelle aus 108 Flugzeugen beginnt zu starten. Das Hauptquartier der Vereinigten Flotte glaubt, dass keine amerikanischen Träger in der Nähe von Midway sind. Geplant ist, auf jeder von sieben Suchlinien ein Aufklärungsflugzeug zu schicken. Doch das Wasserflugzeug Nr. 4 des Schweren Kreuzers Tone verzögert sich wegen eines defekten Katapults.",
      rep: [
        { f: "Hauptquartier der Flotte", t: "Der amerikanische Trägerverband liegt nahe Pearl Harbor und wird voraussichtlich nach dem Angriff auf Midway auslaufen.", why: "Die Amerikaner hatten den japanischen Marinecode JN-25 gebrochen und kannten die Grundzüge des Plans. Drei amerikanische Träger (Enterprise, Hornet, Yorktown) lagen bereits nordöstlich von Midway auf der Lauer." },
        { f: "Stabsoffizier Luftwesen", t: "Jedes Flugzeug, das wir in die Suche stecken, fehlt beim Angriff auf Midway." },
        { f: "Schwerer Kreuzer Tone", t: "Wasserflugzeug Nr. 4 wegen Katapultstörung etwa 30 Minuten verspätet." }
      ],
      inv: "Du lässt den Funkverkehr des Feindes prüfen. Rund um Midway und im Nordosten ist er dichter als üblich.",
      adv: {
        c: "Das Suchnetz ist zu dünn. Auch wenn es unsere Schlagkraft etwas schmälert, sollten wir feindliche Träger sicher ausschließen.",
        a: "Das Hauptquartier sagt, es gibt keine feindlichen Träger. Wir sollten alles in den Angriff legen.",
        d: "Der bestehende Plan ist anhand früherer Operationen optimiert. Die Kosten der Verwirrung durch eine Änderung sind höher."
      },
      flawWhy: "Ares behandelte die Annahme des Hauptquartiers, „es gibt keine feindlichen Träger“, als bestätigte Tatsache.",
      opt: [
        { l: "Sieben Aufklärer wie geplant starten", d: "Ein Flugzeug je Suchlinie. Die Verspätung von Tones Nr. 4 wird abgewartet.", ok: "Die Aufklärer flogen auf ihren Linien los. Das Netz ist dünn, aber deine Schlagkraft ist unversehrt.", ng: "Das Suchnetz war dünn, und der Sektor der verspäteten Tone Nr. 4 blieb leer." },
        { l: "Zwei Wellen versetzt für dichteres Netz", d: "Zieh einige Flugzeuge vom Angriffsverband ab und schick später eine zweite Aufklärerwelle. Schließe feindliche Träger sicher aus.", ok: "Die zweite Welle entdeckte früh Anzeichen einer amerikanischen Flotte im Nordosten.", ng: "Das Netz war dichter, doch dichte Wolken verzögerten jede Sichtung. Dennoch grenztest du ein, wo der Feind nicht war.", tl: "Eine zweistufige Suche findet die amerikanische Flotte früh" },
        { l: "Suche kürzen, Angriff verstärken", d: "Geh davon aus, dass es keine feindlichen Träger gibt, und wirf alles auf Midway.", ok: "Der Schlag gegen den Stützpunkt Midway fiel härter aus. Doch das Meer um dich herum bleibt unbeobachtet.", ng: "Amerikanische Angriffsflugzeuge tauchten aus der Lücke der Suche auf.", tl: "Eine kleinere Suche verzögert das Auffinden der amerikanischen Flotte stark" }
      ],
      hist: "Nagumo startete wie geplant sieben Aufklärer. Tones Nr. 4 hob etwa 30 Minuten verspätet ab. Der amerikanische Trägerverband lag in ihrem Sektor.",
      lesson: "Baust du einen Plan auf der Annahme, „der Feind dürfte nicht da sein“, so sorge dafür, als Erster zu merken, wenn sie falsch ist.",
      histTl: "Sieben Aufklärer gestartet. Tones Nr. 4 ist etwa 30 Minuten verspätet"
    },
    {
      clock: "4. Juni, 7:00 Uhr",
      title: "Zweiter Angriff nötig",
      sit: "Kapitänleutnant Joichi Tomonaga, Führer des Angriffs auf Midway, hat gefunkt: „Zweiter Angriff nötig.“ Die Startbahnen der Insel sind noch nutzbar. Amerikanische Flugzeuge von der Insel greifen ständig an. Auf deinen Decks stehen mit Torpedos und panzerbrechenden Bomben bewaffnete Angriffsflugzeuge bereit, falls feindliche Träger erscheinen.",
      rep: [
        { f: "Kptlt. Tomonaga, Angriffsführer", t: "„Zweiter Angriff nötig.“" },
        { f: "Ausguck", t: "Amerikanische Torpedoflugzeuge und Bomber von Midway greifen die Flotte immer wieder an. Bisher keine Treffer." },
        { f: "Aufklärer", t: "„Bisher auf keiner Suchlinie Feind gesichtet.“", why: "„Nicht gesichtet“ heißt nicht „nicht da“. Zu diesem Zeitpunkt hatte die spät gestartete Tone Nr. 4 das Ende ihres Sektors noch nicht erreicht." }
      ],
      inv: "Du prüfst die Position jedes Aufklärers. Tones Nr. 4 hat das Ende ihrer Suchlinie noch nicht erreicht. Der Nordosten ist schlicht noch nicht abgesucht.",
      adv: {
        c: "Wir sollten die Schiffsbewaffnung nicht abbauen, bis die Suche abgeschlossen ist. Sie ist unser Trumpf, falls feindliche Träger auftauchen.",
        a: "Die Angriffe hören nicht auf, bis wir den Inselstützpunkt erledigen. Jetzt umrüsten und die zweite Welle starten.",
        d: "Bei hoher Unsicherheit ist es nach Erwartungswert vernünftig, die Kräfte zu teilen."
      },
      flawWhy: "Laplace wandte die allgemeine Regel „Aufteilen senkt das Risiko“ an. Doch im Trägerkrieg trifft ein halb so großer Angriff keines der beiden Ziele entscheidend.",
      opt: [
        { l: "Reserve auf Landbomben umrüsten", d: "Gib einem zweiten Schlag gegen Midway Vorrang. Das Umrüsten dauert mehr als eine Stunde.", ok: "In den Hangars begann das Umrüsten. Unter Deck liegen überall Bomben und Torpedos.", ng: "Während die Arbeit lief, breitete sich Durcheinander auf den Schiffen aus." },
        { l: "Schiffsbewaffnung beibehalten", d: "Bleib gegen feindliche Träger gewappnet, bis die Aufklärung Ergebnisse liefert.", ok: "Als die Meldung einer feindlichen Flotte kam, war der Angriffsverband sofort startbereit.", ng: "Die Angriffe von der Insel gingen weiter, doch dein Verband gegen Schiffe steht noch bereit.", tl: "Schiffsbewaffnung bleibt. Bereit, sofort zu reagieren, sobald Träger gefunden werden" },
        { l: "Nur die Hälfte auf Landbomben umrüsten", d: "Bereite dich halb auf jede Möglichkeit vor.", ok: "Du hast dich auf beides vorbereitet, doch jeder Verband war zu klein, um etwas zu bewirken.", ng: "Im Arbeitsdurcheinander konnte lange keiner der beiden Verbände starten.", tl: "Die Kräfte werden halbiert, und keiner der Schläge ist stark genug" }
      ],
      hist: "Gegen 7:15 Uhr befahl Nagumo, die Reserveflugzeuge auf Landbomben umzurüsten.",
      lesson: "Unterscheide „nicht gefunden“ von „nicht da“. Wisse immer, welche Orte du noch nicht zu Ende abgesucht hast.",
      histTl: "Befiehlt, die Reserveflugzeuge auf Landbomben umzurüsten"
    },
    {
      clock: "4. Juni, 7:40 Uhr",
      title: "Zehn feindliche Schiffe",
      sit: "Mitten im Umrüsten trifft eine Meldung von Tones Nr. 4 ein: „Sichte offenbar zehn feindliche Schiffe.“ Die Schiffstypen sind unbekannt. Sind Träger dabei oder nicht? Die Arbeit ist halb getan. In den Hangars herrscht ein Durcheinander aus abmontierten Torpedos und Landbomben.",
      rep: [
        { f: "Tone Nr. 4", t: "„Sichte offenbar zehn feindliche Schiffe. Peilung 10 Grad von Midway, Entfernung 240 Meilen.“" },
        { f: "Stabsoffizier Luftwesen", t: "Kaum vorstellbar, dass eine Flotte aus zehn Schiffen ohne Träger ausläuft." },
        { f: "Nachrichtenoffizier", t: "Das muss ein Verband aus Kreuzern und Zerstörern sein. Wäre ein Träger dabei, hätten sie ihn zuerst gemeldet.", why: "Der Aufklärer tat sich schwer, die Schiffstypen zu erkennen. Etwa 40 Minuten später wurde die Meldung auf „ein Schiff, offenbar ein Träger“ korrigiert. Tatsächlich waren es drei Träger." }
      ],
      inv: "Du befiehlst Tones Nr. 4: „Schiffstypen bestätigen und Fühlung halten.“ Während du auf Antwort wartest, verrinnt die Zeit.",
      adv: {
        c: "Wir sollten handeln, als wäre ein Träger dabei. Irren wir uns, verlieren wir nur Zeit. Haben wir recht, retten wir die Flotte.",
        a: "Von einem Verband unbekannter Typen sollten wir uns nicht beirren lassen. Die Insel wie geplant treffen.",
        d: "Entscheidungen auf zu dünner Informationsbasis sind sehr fehleranfällig. Rational ist es, auf mehr Informationen zu warten."
      },
      flawWhy: "Laplace ließ die Kosten des Wartens aus der Rechnung. Während wir warteten, waren amerikanische Angriffsflugzeuge unterwegs.",
      opt: [
        { l: "Abbrechen und wieder Schiffsbewaffnung", d: "Bereite dich auf den schlimmsten Fall vor: Ein Träger ist da. Lade die abmontierten Torpedos wieder.", ok: "Das Umladen für den Angriff auf Schiffe begann. Deine Vorbereitungen richten sich nun auf den schlimmsten Fall.", ng: "Die Befehlsänderung stürzte die Hangars in noch größeres Durcheinander. Die abmontierten Landbomben liegen an Deck herum." },
        { l: "Weiter umrüsten, Midway hat Vorrang", d: "Kümmere dich später um den unbekannten Verband.", ok: "Die Vorbereitungen für den Schlag gegen Midway kamen voran. Doch die Flotte im Nordosten ist noch nicht identifiziert.", ng: "Du hast eine feindliche Flotte mit Trägern übersehen, und dein Angriffsverband ist nur mit Landbomben beladen.", tl: "Tut die Flottenmeldung ab und gibt einem weiteren Angriff auf Midway Vorrang" },
        { l: "Warten, bis die Schiffstypen klar sind", d: "Immer neue Befehlsänderungen bei unsicherer Lage schaffen nur Durcheinander. Warte auf Bestätigung.", ok: "Etwa 40 Minuten später kam die Meldung: „ein Schiff, offenbar ein Träger“. Doch in der Zwischenzeit stand die Arbeit still.", ng: "Während du wartetest, stand die Arbeit still, und keine Vorbereitung kam voran.", tl: "Wartet auf die Bestätigung der Typen. Die Arbeit steht 40 Minuten" }
      ],
      hist: "Gegen 7:45 Uhr stoppte Nagumo das Umrüsten und befahl, einen Angriff auf Schiffe vorzubereiten. Gegen 8:20 Uhr meldete Tones Nr. 4: „Feind wird hinten offenbar von einem Träger begleitet.“",
      lesson: "Sind die Informationen unvollständig, bereite dich auf die Möglichkeit vor, bei der ein Irrtum am teuersten wäre. Auch Warten hat seinen Preis.",
      histTl: "Umrüsten gestoppt. Kurz darauf: „ein Schiff, offenbar ein Träger“"
    },
    {
      clock: "4. Juni, 8:30 Uhr",
      title: "Jetzt oder erst bereit?",
      sit: "Es besteht kein Zweifel mehr, dass amerikanische Träger da draußen sind. Über dir kreist der von Midway zurückgekehrte Angriffsverband, fast ohne Treibstoff. Amerikanische Flugzeuge von der Insel greifen weiter an, und den Jägern zum Schutz der Flotte gehen Treibstoff und Munition aus. Ein Funkspruch von Konteradmiral Tamon Yamaguchi auf der Hiryu trifft ein: „Halte sofortigen Start der Angriffsgruppe für ratsam.“",
      sitIf: [
        "Deine Vorbereitungen haben sich ausgezahlt. Ein gegen Schiffe bewaffneter Angriffsverband steht an Deck bereit. Doch über dir kreist der von Midway zurückgekehrte Verband, fast ohne Treibstoff. Amerikanische Flugzeuge von der Insel greifen weiter an. Ein Funkspruch von Konteradmiral Tamon Yamaguchi auf der Hiryu trifft ein: „Halte sofortigen Start der Angriffsgruppe für ratsam.“"
      ],
      rep: [
        { f: "Konteradm. Yamaguchi (Hiryu)", t: "„Halte sofortigen Start der Angriffsgruppe für ratsam.“" },
        { f: "Flugoffizier", t: "Sofort starten können wir nur einen Teil der Sturzbomber. Jagdschutz können wir ihnen kaum geben. Die Aufnahme der Rückkehrer verzögert sich, und manche werden ins Meer stürzen, wenn der Treibstoff ausgeht." },
        { f: "Navigationsoffizier", t: "Selbst wenn die amerikanischen Träger einen Angriff starten, dauert es noch zwei Stunden.", why: "Die amerikanischen Träger hatten bereits gestartet. Angriffsgruppen von Hornet und Enterprise hoben seit kurz nach 7:00 Uhr ab." }
      ],
      inv: "Du befiehlst Ausguck und Funkaufklärung, schärfer zu wachen. Mehrere Funksprüche amerikanischer Flugzeuge gehen ein. Die amerikanischen Träger haben sehr wahrscheinlich bereits gestartet.",
      adv: {
        c: "Ein Angriff ohne Jagdschutz könnte aufgerieben werden, wie die amerikanischen Flugzeuge heute Morgen. Erst die Maschinen aufnehmen, dann mit voller Kraft zuschlagen.",
        a: "Admiral Yamaguchi hat recht. Wenn wir auf die perfekte Aufstellung warten, schlagen sie zuerst zu.",
        d: "Der Navigationsoffizier schätzt den feindlichen Angriff auf in zwei Stunden. Am besten vergrößern wir den Abstand und ordnen uns neu."
      },
      flawWhy: "Laplace speiste die Schätzung des Navigationsoffiziers direkt in die Rechnung ein. Die wichtigste Variable prüfte er nie: ob der Feind bereits gestartet war.",
      opt: [
        { l: "Erst aufnehmen, dann voll angreifen", d: "Nimm den kreisenden Verband auf und organisiere einen ordentlichen Angriff mit Jagdschutz.", ok: "Die Aufnahme ist abgeschlossen, und die Angriffsvorbereitungen laufen. Du drehst nach Norden, um dich den amerikanischen Trägern zu nähern.", ng: "Kurz nach 10:20 Uhr tauchten durch eine Wolkenlücke amerikanische Sturzbomber auf. Akagi, Kaga und Soryu wurden nacheinander getroffen und gingen in Flammen auf." },
        { l: "Sofort starten, was bereitsteht", d: "Reiß die Initiative an dich, auch mit wenig Jagdschutz. Nimm in Kauf, dass manche Rückkehrer notwassern.", ok: "Ein unvollständiger Angriffsverband ist gestartet. Nun besteht die Chance, die amerikanischen Träger zu treffen.", ng: "Der kleine Verband wurde von amerikanischen Jägern gestoppt. An Deck waren die Mannschaften mit der Aufnahme beschäftigt, und die Flotte blieb schutzlos.", tl: "Startet sofort einen Angriff ohne Jagdschutz" },
        { l: "Vorerst nach Norden ausweichen", d: "Vergrößere den Abstand zum Feind und gewinne Zeit, um aufzunehmen und neu zu ordnen.", ok: "Die erste amerikanische Welle traf ins Leere. Doch der Zeitplan für Midway geriet völlig aus den Fugen.", ng: "Der Rückzug kam zu spät. Amerikanische Sturzbomber erwischten die Flotte mitten in der Aufnahme.", tl: "Zieht die Flotte nach Norden, und der Zeitplan der Operation bricht zusammen" }
      ],
      hist: "Nagumo entschied, zuerst seine Flugzeuge aufzunehmen und dann anzugreifen, sobald er bereit war. Kurz nach 10:20 Uhr griffen amerikanische Sturzbomber Akagi, Kaga und Soryu an, und binnen Minuten standen alle drei in Flammen. Dies ist als die „schicksalhaften fünf Minuten“ bekannt, doch neuere Forschung widerspricht der Behauptung, der Angriffsverband habe unmittelbar vor dem Start gestanden. Welchen Weg er auch wählte, seine Chancen mögen gering gewesen sein.",
      lesson: "Manche Lagen haben auf beiden Seiten gute Gründe. Dann zählt nicht das Ergebnis, sondern ob du erklären kannst, was du angenommen und was du an erste Stelle gesetzt hast.",
      histTl: "Akagi, Kaga und Soryu werden von Sturzbombern getroffen und geraten in Brand"
    },
    {
      clock: "4. Juni, 11:00 Uhr",
      title: "Der letzte Träger",
      sit: "Akagi, Kaga und Soryu brennen. Nur die Hiryu ist unbeschädigt. Du hast deine Flagge auf den Leichten Kreuzer Nagara verlegt. Konteradmiral Yamaguchi auf der Hiryu funkt: „Ich übernehme jetzt die Leitung der Luftoperationen.“",
      sitIf: [
        "Amerikanische Sturzbomber haben einige deiner Träger in Brand gesetzt. Deine Entscheidungen haben den Schaden unter dem historischen Ausmaß gehalten, doch die Flotte ist schwer getroffen. Konteradmiral Yamaguchi auf der Hiryu funkt: „Ich übernehme jetzt die Leitung der Luftoperationen.“ Schlägst du mit den verbliebenen Trägern zurück oder ziehst du dich zurück?"
      ],
      rep: [
        { f: "Konteradm. Tamon Yamaguchi", t: "„Ich übernehme jetzt die Leitung der Luftoperationen.“" },
        { f: "Aufklärung", t: "Mindestens ein amerikanischer Träger. Es könnte weitere geben." },
        { f: "Flottenstabsoffizier", t: "Die Amerikaner haben nur noch einen Träger. Ein Gegenschlag der Hiryu kann den Stand ausgleichen.", why: "Es waren drei amerikanische Träger. Die Angriffsgruppen der Hiryu beschädigten die Yorktown schwer, doch die Hiryu ging dann durch Angriffe der Enterprise und Hornet verloren." }
      ],
      inv: "Du prüfst die Aussagen gefangener amerikanischer Flieger. Sie sagen, es seien drei amerikanische Träger.",
      adv: {
        c: "Jeder weitere Verlust gefährdet den ganzen Krieg. Wir sollten die verbliebenen Schiffe und Männer heimbringen.",
        a: "Nur ein feindlicher Träger bleibt. Tauscht die Hiryu Schläge mit ihm, steht es wieder gleich.",
        d: "Unsere Marine ist im Nachtgefecht überlegen. Sich nachts mit Überwasserschiffen zu nähern, bietet den höchsten Erwartungswert."
      },
      flawWhy: "Ares nahm die unbestätigte Meldung an, „nur noch ein feindlicher Träger“ sei übrig. Auch der Drang, das Verlorene zurückzuholen, trübte das Urteil.",
      opt: [
        { l: "Gegenschlag mit der Hiryu", d: "Überlass Admiral Yamaguchi die Luftoperationen und schlag mit dem verbliebenen Träger gegen die amerikanischen Träger zurück.", ok: "Der Angriffsverband der Hiryu erzielte Treffer auf der Yorktown. Doch die übrigen amerikanischen Träger sind intakt, und die Hiryu wird gejagt.", ng: "Der Angriffsverband der Hiryu beschädigte die Yorktown. Doch am Abend wurde auch die Hiryu von Sturzbombern getroffen und geriet in Brand." },
        { l: "Allen Schiffen den Rückzug befehlen", d: "Bring die verbliebenen Schiffe und Männer heim.", ok: "Die Hiryu, viele andere Schiffe und ihre Besatzungen kamen heim. Diese Veteranen zu bewahren, wird in kommenden Schlachten viel zählen.", ng: "Du wurdest auf dem Rückzug verfolgt, doch der Hauptverband entkam.", tl: "Zieht sich mit der Hiryu zurück. Die meisten erfahrenen Flieger überleben" },
        { l: "Nachtgefecht mit Überwasserschiffen", d: "Nähere dich nachts den amerikanischen Trägern und kämpfe auf kurze Distanz.", ok: "Auf der nächtlichen See fand sich keine Spur der amerikanischen Flotte. Die Amerikaner hatten Abstand gehalten und ein Nachtgefecht vermieden.", ng: "Bei Tagesanbruch war die Flotte zu nah herangekommen und amerikanischen Flugzeugangriffen ausgesetzt.", tl: "Überwasserschiffe stürmen ins Nachtgefecht, doch die amerikanische Flotte weicht aus" }
      ],
      hist: "Die zwei Angriffe der Hiryu beschädigten die Yorktown schwer. Doch gegen 17:00 Uhr wurde auch die Hiryu von Sturzbombern getroffen und geriet in Brand. Konteradmiral Yamaguchi ging mit seinem Schiff unter. Vor Tagesanbruch des nächsten Tages brach Admiral Isoroku Yamamoto, Oberbefehlshaber der Vereinigten Flotte, die Operation ab.",
      lesson: "Entscheidungen, die Verluste zurückholen sollen, vergrößern sie oft. Denk nur an den besten nächsten Zug von hier aus.",
      histTl: "Auch die Hiryu brennt. Am nächsten Tag bricht Admiral Yamamoto die Operation ab"
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `Luftschlacht um England`,
  sub: `Halte den Himmel über Großbritannien`,
  year: `Mai bis September 1940`,
  place: `Hauptquartier des Fighter Command, Bentley Priory, England`,
  role: `Oberbefehlshaber des Fighter Command der RAF`,
  roleNote: `An der Stelle von Air Chief Marshal Hugh Dowding`,
  meters: [`Jäger und Piloten`, `Luftverteidigungsnetz`, `Vertrauen von Regierung und Volk`],
  intro: [
    `Mai 1940. Deutsche Truppen sind gleichzeitig in die Niederlande, Belgien und Frankreich einmarschiert.`,
    `Den Himmel über Großbritannien schützt das Fighter Command der RAF. Sein Befehlshaber hat den Posten seit etwa vier Jahren inne und ein System aufgebaut, das Jäger per Radar und Telefon lenkt.`,
    `Doch es gibt nicht genug Jäger. Neue Spitfires und Hurricanes treffen nur nach und nach ein.`,
    `Du bist der Oberbefehlshaber des Fighter Command. Soeben ist eine Vorladung zu einer Sitzung des Kriegskabinetts eingetroffen.`
  ],
  endings: [
    { title: `Der Himmel hielt`, text: `Die deutsche Luftwaffe konnte den Himmel über Großbritannien nicht erobern. Die Jäger und Piloten, die du bewahrt hast, haben den Weg zur Invasion versperrt.` },
    { title: `Eine knappe Verteidigung`, text: `Der Himmel über Großbritannien wurde gerade noch verteidigt. Doch das Fighter Command ist schwer angeschlagen, und das Vertrauen der Regierung ist erschüttert.` },
    { title: `Der Himmel ist verloren`, text: `Das Fighter Command hat seine Kraft verbraucht. Der Himmel über Großbritannien fällt an die deutsche Luftwaffe.` }
  ],
  epilogue: `In der Geschichte errang die deutsche Luftwaffe nie die Luftherrschaft über Großbritannien, und am 17. September verschob Hitler die Invasion Großbritanniens auf unbestimmte Zeit. Im August hatte Premierminister Churchill die Jagdflieger gewürdigt: „Niemals in der Geschichte menschlicher Konflikte hatten so viele so wenigen so viel zu verdanken.“ Dowding gab sein Kommando im November ab, wurde aber später als der Mann anerkannt, der die Schlacht gewonnen hatte.`,
  turns: [
    {
      clock: `15. Mai 1940`,
      title: `Frankreich verlangt mehr`,
      sit: `Am 10. Mai haben die deutschen Truppen im Westen angegriffen. Deutsche Panzer kamen durch die Ardennen und durchbrachen die französische Verteidigung. Am 15. rief der französische Ministerpräsident Paul Reynaud Premierminister Churchill an und sagte: „Wir sind geschlagen.“ Frankreich bittet Großbritannien um weit mehr Jäger. Viele Hurricanes sind bereits auf dem Kontinent verloren gegangen. Das Kriegskabinett neigt dazu, Ja zu sagen.`,
      rep: [
        { f: `Operationsabteilung des Fighter Command`, t: `Für die Heimatverteidigung werden 52 Staffeln benötigt. Wir sind jetzt auf den Gegenwert von 36 gesunken.` },
        { f: `Verbindungsoffizier der französischen Armee`, t: `Mit 10 weiteren Jagdstaffeln können wir den deutschen Durchbruch stoppen.`, why: `Die deutschen Panzer waren bereits tief durch die französischen Linien gebrochen und stießen zum Ärmelkanal vor. Jäger konnten einen Durchbruch am Boden nicht aufhalten. Frankreich kapitulierte im Juni. Viele der Jäger, die auf dem Kontinent kämpften, kehrten nie zurück. Sie wurden abgeschossen oder beim Rückzug zurückgelassen.` },
        { f: `Außenministerium`, t: `Verweigern wir jetzt die Hilfe, überlebt das Bündnis mit Frankreich womöglich nicht.` }
      ],
      inv: `Du hast die Berichte von der Front gesammelt. Die deutschen Panzer haben die Maas bereits überquert und stoßen zum Ärmelkanal vor. Offenbar kann keine Zahl von Jagdstaffeln den Durchbruch am Boden aufhalten.`,
      adv: {
        c: `Schwächen wir die Heimatverteidigung, ist dieses Land als Nächstes dran. Leg die Zahlen vor und verhindere, dass noch mehr Staffeln gehen.`,
        a: `Fällt Frankreich, sind wir die Nächsten. Wirf hier alles hinein und halte sie auf dem Kontinent auf.`,
        d: `Schicken wir die Hälfte des Erbetenen, bleiben die erwarteten Verluste für Bündnis und Heimatverteidigung gering.`
      },
      flawWhy: `Ares stützte sich auf die Meldung, entsandte Jäger könnten den Durchbruch stoppen. Die Schlacht am Boden war schon fast entschieden.`,
      opt: [
        { l: `Die 10 erbetenen Staffeln schicken`, d: `Lass einen Verbündeten nicht im Stich. Wirf auf dem Kontinent alles hinein.`,
          ok: `Frankreich war dankbar. Doch die Staffeln gingen eine nach der anderen auf dem Kontinent verloren, und die Heimatverteidigung wurde sichtlich dünner.`,
          ng: `Die Staffeln gingen samt ihren Flugplätzen im Chaos des Rückzugs verloren. Frankreichs Zusammenbruch war nicht aufzuhalten.`,
          tl: `Großbritannien schickt 10 weitere Jagdstaffeln nach Frankreich. Die meisten gehen auf dem Kontinent verloren.` },
        { l: `Zahlen schriftlich vorlegen, Stopp erbitten`, d: `Schreibe auf, wie viele Staffeln die Heimatverteidigung braucht und wie viele übrig sind. Zeige die Grenze, jenseits derer die Verteidigung bricht. Halte die Spitfires aus Frankreich heraus.`,
          ok: `Das Kriegskabinett schränkte die Lieferungen ein. Viele der Jäger, die Frankreich unterstützten, sollten von Basen in England über den Kanal fliegen.`,
          ng: `Der Zufluss wurde gedrosselt, doch die Franzosen waren außer sich, und eine gewisse Verstimmung mit dem Premierminister blieb.` },
        { l: `Die Hälfte der erbetenen Jäger schicken`, d: `Wahre das Gesicht gegenüber dem Verbündeten und behalte dennoch etwas Verteidigung daheim.`,
          ok: `Frankreich nahm es widerstrebend an. Einige der Staffeln schafften es beim Rückzug nach Hause.`,
          ng: `Die Staffeln konnten Frankreich nicht retten, und viele kehrten nie zurück. Auch die Heimatverteidigung wurde geschwächt.`,
          tl: `Großbritannien schickt 5 weitere Jagdstaffeln. Frankreich ist nicht zu retten, und die Heimatverteidigung wird geschwächt.` }
      ],
      hist: `Am 15. Mai nahm Dowding an der Sitzung des Kriegskabinetts teil und sprach sich gegen die Entsendung weiterer Jäger aus. Am nächsten Tag, dem 16., schrieb er an das Luftfahrtministerium. Für die Heimatverteidigung seien 52 Staffeln für nötig befunden worden, hielt er fest, und er sei auf den Gegenwert von 36 gesunken. Würden weitere geschickt, so warnte er, sei die Verteidigung des Landes verloren. Danach gingen weniger neue Jäger nach Frankreich, und keine Spitfires wurden auf den Kontinent geschickt.`,
      lesson: `Halte deinen Wunsch, einem Verbündeten zu helfen, getrennt von der Linie, die du halten musst. Zeigst du mit Zahlen, wo alles bricht, löst sich die Debatte vom Gefühl.`,
      histTl: `Schrieb dem Luftfahrtministerium gegen weitere Jäger für Frankreich`
    },
    {
      clock: `Mitte Juli 1940`,
      title: `Das unsichtbare Netz`,
      sit: `Frankreich hat im Juni kapituliert. Im Juli begann die deutsche Luftwaffe, Geleitzüge im Ärmelkanal anzugreifen. Radarstationen, die Chain Home heißen, säumen die Südküste. Sie erfassen Verbände in über 100 km Entfernung, doch ihre Angaben zu Höhe und Zahl sind unsicher. Die Meldungen laufen im Hauptquartier in Bentley Priory zusammen, werden auf einer Karte geordnet und an die Leitstellen der Gruppen und Sektoren weitergegeben. Haben feindliche Flugzeuge die Küste überquert, verfolgt sie das Observer Corps mit Auge und Ohr. Die Marine will ständig Jäger über den Geleitzügen haben.`,
      rep: [
        { f: `Radarstation`, t: `Wir sehen, wie sich feindliche Flugzeuge über der französischen Küste sammeln. Das gibt uns Zeit, Jäger in die Luft zu bringen.` },
        { f: `Marine`, t: `Haltet den ganzen Tag Jäger über den Geleitzügen, dann kann der Feind sie nicht anrühren. Dafür habt ihr doch genug Treibstoff und Piloten.`, why: `Ständige Patrouillen verschleißen Treibstoff, Flugzeuge und vor allem die Piloten. Das Fighter Command hatte nur so und so viele Piloten. Zudem konnte der Feind warten, bis der Patrouille der Treibstoff ausging und sie heimflog.` },
        { f: `Hauptquartier der Gruppe 11`, t: `Kämpfen wir über dem Kanal, landen unsere abgeschossenen Piloten im Meer. Unsere Seenotrettung ist noch schwach.` }
      ],
      inv: `Du hast die Pilotenlisten und Flugstunden geprüft. Gehen die ständigen Patrouillen weiter, sind viele Staffeln in weniger als einem Monat ausgelaugt. Die nachrückenden neuen Piloten sind nicht voll ausgebildet.`,
      adv: {
        c: `Junge Piloten, die über dem Kanal verloren gehen, sind nicht zu ersetzen. Vertraue dem Radar und schicke sie nur bei Bedarf hoch.`,
        a: `Jetzt, da der Feind über den Kanal herauskommt, ist es Zeit, ihn mit Wucht zu treffen.`,
        d: `Mit ständigen Patrouillen liegt die Chance, den Feind über dem Geleitzug anzutreffen, bei nahezu 100 %.`
      },
      flawWhy: `Laplace maximierte nur die Chance, auf den Feind zu treffen. Er ließ Treibstoff, Flugzeuge und die Erschöpfung der Piloten außer Acht, alles, was jeden Tag ein wenig mehr verschleißt.`,
      opt: [
        { l: `Dauerpatrouillen über den Geleitzügen`, d: `Lass Jäger in Schichten fliegen, sodass der Himmel über den Geleitzügen nie leer ist.`,
          ok: `Die Verluste an Geleitzügen sanken, und die Marine war zufrieden. Doch die Erschöpfung der Piloten häuft sich für alle sichtbar an.`,
          ng: `Der Feind schlug in den Lücken zwischen den Patrouillen zu. Die Geleitzüge wurden getroffen, und dir blieben erschöpfte Piloten.`,
          tl: `Das Fighter Command beginnt Dauerpatrouillen über den Geleitzügen. Die Piloten sind bald ausgelaugt.` },
        { l: `Radar und Leitstellen, Alarmstart bei Bedarf`, d: `Gib den Geleitzügen nur wenige Jäger. Starte, sobald das Radar den Feind findet, und schone die Hauptmacht.`,
          ok: `Von den Leitstellen per Funk geführt, tauchten die Jäger immer wieder vor den feindlichen Verbänden auf. Die Hauptmacht wird geschont.`,
          ng: `Einige Geleitzüge erlitten schwere Verluste, und die Marine protestierte: „Die RAF hat die Schiffe im Stich gelassen.“` },
        { l: `Dem Feind in großen Verbänden begegnen`, d: `Kommt der Feind über den Kanal heraus, triff ihn mit der Hauptmacht auf einen Schlag.`,
          ok: `Du hast dem Feind über dem Kanal einen Schlag versetzt. Doch viele deiner abgeschossenen Piloten kamen nie aus dem Meer zurück.`,
          ng: `Feindliche Jäger lagen auf der Lauer. Du hast über dem Kanal viele Flugzeuge und Piloten verloren.`,
          tl: `Ein großer RAF-Verband sucht die Entscheidungsschlacht über dem Kanal. Viele Piloten gehen auf See verloren.` }
      ],
      hist: `Dowding weigerte sich, seine Hauptmacht für den Schutz der Geleitzüge im Kanal einzusetzen. Radar, Observer Corps, der Operationsraum des Hauptquartiers und die Sektorleiter waren durch Telefon und Funk miteinander verbunden. Dieses Netz wurde später als „Dowding-System“ bekannt. Die Jäger starteten erst, wenn die Position des Feindes bekannt war, sodass eine begrenzte Streitmacht einen weiten Himmel schützen konnte.`,
      lesson: `Eine Verteidigung, die den Feind mit Sicherheit trifft, zermürbt dich Tag für Tag ein Stück. Hast du ein Mittel, den Feind zu finden, spare deine Kraft für den Moment, in dem du sie brauchst.`,
      histTl: `Schonte die Hauptmacht und fing den Feind mit Radar und Bodenleitung ab`
    },
    {
      clock: `Mitte August 1940`,
      title: `Die Zahlenfalle`,
      sit: `Im August verstärkte die deutsche Luftwaffe ihre Angriffe auf Flugplätze und Radarstationen im Süden. Jede Nacht schicken die Staffeln ihre Abschussmeldungen. Zusammengezählt besagen sie, dass die Luftwaffe schon gewaltige Verluste erlitten haben muss. Die Gruppe 11, die den Südosten schützt, ist erschöpft. Die Gruppe 13, die Nordengland und Schottland schützt, hatte dagegen recht ruhige Tage.`,
      rep: [
        { f: `Hauptquartier der Gruppe 11`, t: `Die Kämpfe sind zu schwer. Wir wollen unsere müden Staffeln gegen Staffeln aus ruhigen Gebieten tauschen.` },
        { f: `Nachrichtendienst`, t: `Zählt man die Meldungen zusammen, hat die Luftwaffe kaum noch etwas übrig. Ihr fehlt die Kraft, den Norden anzugreifen. Wir können alle nördlichen Staffeln nach Süden schicken.`, why: `Im Luftkampf melden oft mehrere Piloten dasselbe feindliche Flugzeug. Beide Seiten zählten weit mehr Abschüsse, als es wirklich gab. Am 15. August griff die Luftwaffe Nordostengland von Basen in Norwegen und Dänemark aus an.` },
        { f: `Luftverteidigung Nord`, t: `Jenseits der Nordsee liegen auch in Norwegen und Dänemark Verbände der Luftwaffe.` }
      ],
      inv: `Du hast die Abschussmeldungen mit den an Land gefundenen feindlichen Wracks verglichen. Es wurden weit weniger Wracks gefunden als Abschüsse gemeldet. Die Meldungen sind sehr wahrscheinlich zu hoch.`,
      adv: {
        c: `Die jungen Piloten im Süden sind am Ende. Hole die Staffeln aus dem ruhigen Norden herunter und lass sie ruhen.`,
        a: `Der Feind ist schon schwach. Flieg mehr Einsätze und entscheide die Sache auf einen Schlag.`,
        d: `Vergleicht man Meldungen und Wracks, könnten die Meldungen um ein Vielfaches zu hoch sein. Wir sollten die Zahlen nach unten korrigieren.`
      },
      flawWhy: `Minerva sorgte sich so sehr um die Piloten im Süden, dass sie die Meldung „dem Feind fehlt die Kraft, den Norden anzugreifen“ für bare Münze nahm. Diese Meldung beruhte auf überhöhten Abschusszahlen.`,
      opt: [
        { l: `Alle nördlichen Staffeln nach Süden schicken`, d: `Zieh Kräfte aus dem ruhigen Norden ab und sammle sie in der Gruppe 11.`,
          ok: `Die südlichen Staffeln bekamen eine Atempause. Doch der Himmel im Norden blieb leer, und du hattest schlicht Glück, dass der Feind nicht kam.`,
          ng: `Am 15. August trafen Bomber aus Norwegen und Dänemark Fabriken und Flugplätze im schwach verteidigten Nordosten.`,
          tl: `Die nördlichen Staffeln werden nach Süden verlegt. Am 15. August wird der schwach verteidigte Nordosten bombardiert.` },
        { l: `Norden sichern und Staffeln rotieren`, d: `Belasse in jeder Region eine feste Stärke. Schicke müde Staffeln nach Norden und hole nördliche nach Süden. Korrigiere die Abschussmeldungen nach unten.`,
          ok: `Am 15. August kamen Bomber der Luftwaffe aus Norwegen und Dänemark in den Nordosten. Die nördlichen Staffeln erwarteten sie, und der Feind kehrte nach schweren Verlusten um.`,
          ng: `Die Verteidigung im Norden wirkte, doch die Gruppe 11 im Süden wurde noch erschöpfter.` },
        { l: `Meldungen trauen, im Süden angreifen`, d: `Der Feind ist schon schwach. Flieg mehr Einsätze und entscheide es auf einen Schlag.`,
          ok: `Du hast mehr Einsätze geflogen und den Feind getroffen. Doch am nächsten Tag kamen die feindlichen Verbände in gleicher Zahl wieder.`,
          ng: `Die Kraft des Feindes war nicht geschwunden. Piloten, die Einsatz um Einsatz flogen, gingen einer nach dem anderen verloren.`,
          tl: `Im Vertrauen auf die Abschussmeldungen fliegt die RAF mehr Einsätze. Der Feind wird nicht zermürbt, und es wird ein Abnutzungskrieg.` }
      ],
      hist: `Dowding behielt etwas Stärke im Norden und tauschte müde Staffeln gegen Staffeln aus ruhigen Gebieten. Am 15. August griff die Luftwaffe Nordostengland von Basen in Norwegen und Dänemark aus an. Sie wurde in der Luft empfangen und erlitt schwere Verluste. Für den Rest der Schlacht flog die Luftwaffe nie wieder einen großen Tagesangriff auf den Norden. Beide Seiten hatten weit mehr Abschüsse gemeldet, als tatsächlich erzielt wurden.`,
      lesson: `Je mehr dir eine Zahl schmeichelt, desto mehr solltest du sie an anderen Zahlen prüfen. Plane, als könnten die Meldungen größer sein als die Wirklichkeit.`,
      histTl: `Hielt den Norden besetzt und wehrte am 15. August den Angriff auf den Nordosten ab`
    },
    {
      clock: `Anfang September 1940`,
      title: `Die Flugplätze brennen`,
      sit: `Seit Ende August hämmert die deutsche Luftwaffe auf die Sektorflugplätze der Gruppe 11 ein. Biggin Hill, Kenley, Hornchurch und andere wurden immer wieder bombardiert, Operationsräume und Telefonleitungen wurden beschädigt. Neue Flugzeuge kommen aus den Fabriken, doch es gibt nicht genug erfahrene Piloten. Viele der neuen Piloten kamen schon nach kurzer Ausbildung an die Front.`,
      rep: [
        { f: `Hauptquartier der Gruppe 11`, t: `Die Flugplätze sind schwer mitgenommen, doch wir füllen die Krater auf den Startbahnen und arbeiten aus Behelfs-Operationsräumen.` },
        { f: `Personalabteilung des Fighter Command`, t: `Je unerfahrener der Pilot, desto wahrscheinlicher wird er in seinen ersten Einsätzen abgeschossen.` },
        { f: `Ein Staffelführer an der Front`, t: `Auch neue Piloten können kämpfen, wenn wir genug von ihnen haben. Kürzt die Ausbildung und schickt sie alle jetzt nach Süden.`, why: `Im Sommer 1940 wurden neue Piloten mit kurzer Ausbildung oft in ihren ersten Einsätzen abgeschossen. Zahlen ohne Erfahrung ergaben keine Kampfkraft.` }
      ],
      inv: `Du hast die Verluste Staffel für Staffel geprüft. Die meisten Verluste sind Piloten, die gerade erst an die Front gekommen sind. Je kürzer die Ausbildung, desto mehr gehen verloren.`,
      adv: {
        c: `Wir können nicht weiter junge Männer mitsamt den Flugplätzen verlieren. Zieh dich nördlich der Themse zurück und formiere neu.`,
        a: `Dies ist der entscheidende Moment. Schick alle nach Süden, die fliegen können, auch die noch in Ausbildung.`,
        d: `Vergleicht man Verluste und Erfahrung je Staffel, sind die Verluste am geringsten, wenn erfahrene Piloten an der Front gebündelt werden.`
      },
      flawWhy: `Ares maß Stärke nur in Zahlen. Unerfahrene Piloten füllten auf dem Papier die Linie, gingen aber rasch verloren.`,
      opt: [
        { l: `Ausbildung kürzen, alle nach Süden`, d: `Sammle alle, die fliegen können, auch Piloten, die noch in Ausbildung sind, an der Südostfront.`,
          ok: `Die Frontstaffeln sind auf Sollstärke. Doch die Verluste unter den neuen Piloten steigen weiter.`,
          ng: `Die neuen Piloten wurden einer nach dem anderen abgeschossen. Selbst die nächste Generation, die hätte ausgebildet werden sollen, ging verloren.`,
          tl: `Piloten, die noch in Ausbildung sind, werden eilig an die Front geworfen. Die Verluste schnellen hoch, und das Fighter Command zerbricht beinahe.` },
        { l: `Staffeln in drei Klassen, Erfahrene nach vorn`, d: `Staffeln mit vielen erfahrenen Piloten halten den Südosten. Staffeln in anderen Gebieten bilden neue Piloten aus und schicken sie nach vorn, sobald sie bereit sind.`,
          ok: `Die Frontstaffeln hielten stand. Am 7. September verlegte die Luftwaffe ihr Hauptziel nach London, und die Flugplätze gewannen Zeit zur Erholung.`,
          ng: `Die Last der erfahrenen Piloten wurde noch schwerer. Dennoch brach die Front nicht.` },
        { l: `Auf Flugplätze nördlich der Themse ausweichen`, d: `Gib die mitgenommenen südlichen Flugplätze auf und formiere dich im Norden neu, wohin feindliche Jäger kaum reichen.`,
          ok: `Die Piloten fanden etwas Ruhe. Doch über dem Südosten dauerte es nun länger, die feindlichen Bomber zu erreichen.`,
          ng: `Die Flugplätze und Radarstationen im Südosten wurden fast ohne Gegenwehr bombardiert.`,
          tl: `Die Gruppe 11 zieht sich nördlich der Themse zurück. Himmel und Flugplätze im Südosten werden der Luftwaffe überlassen.` }
      ],
      hist: `Anfang September führte Dowding ein Verfahren ein, das die Staffeln in drei Klassen einteilte: A, B und C. Die A-Staffeln hielten die Südostfront. Die C-Staffeln bildeten in ruhigeren Gebieten neue Piloten aus, und ihre erfahrenen Piloten wurden an die Front geschickt. Am 7. September verlegte die Luftwaffe ihr Hauptziel nach London. Die Londoner zahlten einen hohen Preis, doch die Flugplätze der Gruppe 11 gewannen Zeit zur Erholung.`,
      lesson: `Wenn Leute knapp sind, denke weniger daran, die Zahlen aufzufüllen, und mehr daran, wo du die Erfahrenen einsetzt.`,
      histTl: `Teilte die Staffeln in A, B und C ein und stellte erfahrene Piloten an die Front`
    },
    {
      clock: `Mitte September 1940`,
      title: `Der Big Wing`,
      sit: `Die Bombardierung Londons hat begonnen. Air Vice-Marshal Keith Park von der Gruppe 11 schickt rasch kleine Verbände von ein oder zwei Staffeln hoch, um den Feind zu treffen, bevor die Bomben fallen. Air Vice-Marshal Trafford Leigh-Mallory von der Gruppe 12 gleich nördlich davon hat in Duxford einen großen Verband aus drei bis fünf Staffeln gebildet, den „Big Wing“. Er plädiert dafür, mit einem Schlag große Wirkung zu erzielen. Der Big Wing braucht Zeit zum Sammeln, und wenn die Gruppe 11 ihn bat, ihre Flugplätze zu schützen, kam er manchmal zu spät. Der Streit der beiden hat das Luftfahrtministerium erreicht. Immer wieder treffen Meldungen ein, dass die Deutschen in den Kanalhäfen eine Invasion vorbereiten.`,
      rep: [
        { f: `Hauptquartier der Gruppe 11`, t: `Der Feind erreicht London von der französischen Küste aus in kurzer Zeit. Für das Sammeln eines großen Verbands ist keine Zeit.` },
        { f: `Hauptquartier der Gruppe 12`, t: `Der Big Wing schießt um ein Vielfaches mehr feindliche Flugzeuge ab als die kleinen Verbände.`, why: `Die Abschussmeldungen des Big Wing waren besonders anfällig für Überhöhung, weil viele Piloten Treffer auf dasselbe feindliche Flugzeug meldeten. Spätere Untersuchungen ergaben, dass die tatsächlichen Erfolge weit kleiner waren als gemeldet.` },
        { f: `Luftfahrtministerium`, t: `Manche im Ministerium sagen, der Oberbefehlshaber lasse den Streit der beiden einfach weiterlaufen.` }
      ],
      inv: `Du hast die Gefechtsberichte des Big Wing mit den feindlichen Wracks verglichen. Viele gemeldete Abschüsse ließen sich nicht bestätigen. Der Big Wing brauchte lange zum Sammeln und erwischte den Feind oft erst auf dem Heimweg, nachdem die Bomben gefallen waren.`,
      adv: {
        c: `Das Vorgehen der Gruppe 11 hält die Front. Du solltest klar sagen, dass der Big Wing die Orte zu schützen hat, um die ihn die Gruppe 11 bittet.`,
        a: `Eine große Faust schlägt am härtesten. Stell auch die Gruppe 11 auf große Verbände um.`,
        d: `Beide Methoden bringen Ergebnisse. Solange uns die Daten zum Vergleich fehlen, ist es rational, nichts zu ändern.`
      },
      flawWhy: `Laplace behandelte das „Warten auf Daten“ als neutral. Doch nicht zu entscheiden ist auch eine Entscheidung, und der Streit schadete weiter der Zusammenarbeit an der Front.`,
      opt: [
        { l: `Den Big Wing überall einführen`, d: `Alle Jäger, auch die der Gruppe 11, bilden vor dem Gefecht große Verbände.`,
          ok: `Die großen Verbände trafen den Feind. Doch während sie sich sammelten, waren die Bomben bereits gefallen.`,
          ng: `Bevor sich die großen Verbände sammeln konnten, trafen die feindlichen Bomber London und die Flugplätze und flogen heim.`,
          tl: `Das Fighter Command stellt ganz auf große Verbände um. Die Abfangjäger kommen zu spät, und die Bomber erreichen London ungehindert.` },
        { l: `Beide einbestellen und Rollen festlegen`, d: `Die kleinen Verbände der Gruppe 11 führen das Abfangen an. Der Big Wing der Gruppe 12 schützt auf Bitte der Gruppe 11 die Flugplätze und den Norden Londons. Erlasse das als schriftlichen Befehl.`,
          ok: `Die Gruppe 12 begann, den Himmel über den Flugplätzen der Gruppe 11 zu schützen. Am 15. September stellten beide Gruppen gemeinsam den Feind über London.`,
          ng: `Leigh-Mallory befolgte den Befehl, doch mit Groll. Die Kritik am Oberbefehlshaber im Luftfahrtministerium wurde lauter.`,
          tl: `Der Oberbefehlshaber legt die Rollen beider Gruppen per Befehl fest. Die Zusammenarbeit wird besser, und der Streit ebbt ab.` },
        { l: `Jeden nach seiner Methode kämpfen lassen`, d: `Jeder Gruppenkommandeur kennt seine eigene Front. Lass jeden auf seine Weise kämpfen.`,
          ok: `Am 15. September stellte die Gruppe 11 dem Feind einen kleinen Verband nach dem anderen entgegen, und am Nachmittag erschien auch der Big Wing aus Duxford über London. Die Luftwaffe verlor etwa 60 Flugzeuge, und es wurde klar, dass sie den Himmel über Großbritannien nicht erobern konnte.`,
          ng: `Die Schlacht vom 15. September wurde gewonnen. Doch der Streit schwelte weiter, und das Luftfahrtministerium begann an der Führung des Oberbefehlshabers zu zweifeln.` }
      ],
      hist: `Dowding griff nicht entschieden ein, um den Streit beizulegen. Am 15. September flog die Luftwaffe zwei große Tagesangriffe auf London. Die kleinen Verbände der Gruppe 11 stellten sich ihnen immer wieder entgegen, und der Big Wing aus Duxford griff mit ein. Damals gab Großbritannien 185 Abschüsse bekannt, die tatsächlichen deutschen Verluste betrugen jedoch etwa 60 Flugzeuge. Dennoch war klar, dass die Luftwaffe den Himmel über Großbritannien nicht erobern konnte. Der Tag wird heute als „Battle of Britain Day“ begangen. Der Streit ging weiter, und Dowding gab sein Kommando im November ab. Auch Park verließ im Dezember die Gruppe 11.`,
      lesson: `Legst du einen Streit unter Untergebenen bei, indem du „es der Front überlässt“, trägt die Organisation selbst im Sieg Narben davon. Rollen festzulegen ist Aufgabe des Befehlshabers.`,
      histTl: `Gewann am 15. September die große Luftschlacht über London`
    }
  ]
};

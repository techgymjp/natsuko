window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `Die Drehung, die nicht aufhören wollte`,
  year: `März 1966`,
  place: `Erdumlaufbahn, an Bord von Gemini 8`,
  role: `Kommandant von Gemini 8`,
  roleNote: `An der Stelle von Neil Armstrong (mit David Scott an Bord)`,
  meters: [`Sicherheit der Crew`, `Kontrolle über das Raumschiff`, `Ergebnisse der Mission`],
  intro: [
    `März 1966. Auf dem Weg zu den Apollo-Mondlandungen erproben die Vereinigten Staaten mit den zweisitzigen Gemini-Raumschiffen neue Techniken.`,
    `Um den Mond zu erreichen, müssen sich zwei Raumfahrzeuge im Weltraum verbinden. Das nennt man Andocken. Noch niemand hat es geschafft.`,
    `Am 16. März startete zuerst ein unbemannter Agena-Zielsatellit. Etwa 1 Stunde und 40 Minuten später folgte Gemini 8 in die Umlaufbahn.`,
    `Du bist Kommandant Neil Armstrong. Auf dem Sitz neben dir ist dein Pilot David Scott.`
  ],
  endings: [
    { title: `Beide Männer kehren heim`, text: `Die Drehung hörte auf, und ihr beide habt sicher auf dem Meer auf die Bergung gewartet. Die Mission endete früher als geplant, doch bei der Reihenfolge der Prioritäten hast du dich nie geirrt.` },
    { title: `Gerade noch heimgekehrt`, text: `Ihr habt es beide zurückgeschafft. Doch Verzögerungen und Zweifel haben euch immer wieder an die Grenze gebracht.` },
    { title: `Noch immer im Trudeln`, text: `Das Mittel, die Drehung zu stoppen, kam zu spät.` }
  ],
  epilogue: `In der Geschichte kehrten Armstrong und Scott sicher zurück. Gemini 8 gelang das erste Andocken im Weltraum, doch der geplante dreitägige Flug wurde nach etwa 10 Stunden und 40 Minuten abgebrochen. Als Ursache des Defekts gilt ein elektrischer Kurzschluss im System der Steuerdüse Nr. 8. Drei Jahre später betrat Armstrong als Kommandant von Apollo 11 den Mond. Scott flog später mit Apollo 9 und Apollo 15.`,
  turns: [
    {
      clock: `16. März, etwa 6 Stunden nach dem Start`,
      title: `Das erste Andocken`,
      sit: `Gemini 8 hat den unbemannten Agena-Zielsatelliten eingeholt, der bereits in der Umlaufbahn war. Er ist nur noch ein kurzes Stück entfernt. Noch nie haben sich zwei Raumfahrzeuge im Weltraum verbunden. Die Bodenstation hat grünes Licht zum Andocken gegeben. Später im Flug soll Scott einen Weltraumausstieg machen.`,
      rep: [
        { f: `Agena-Status`, t: `Die Agena hält eine stabile Lage. Prüfungen vom Boden aus haben keine größeren Probleme ergeben.` },
        { f: `Flugplan`, t: `Langsam andocken. Ein harter Stoß könnte den Andockkragen beschädigen.` },
        { f: `Treibstoffoffizier`, t: `Das OAMS hat reichlich Treibstoff. Wenn ihr schnell heranfliegt und Zeit spart, wird der restliche Zeitplan leichter.`, why: `Ein schnelles Heranfliegen konnte den Andockkragen beschädigen oder das Raumschiff bei einem Zusammenstoß aus der Position werfen. Der Reservetreibstoff war für das Unerwartete gedacht. Tatsächlich sollten die folgenden Probleme den OAMS-Treibstoff stark aufzehren.` }
      ],
      inv: `Du bist neben der Agena hergeflogen und hast sie inspiziert. Der Andockkragen ist unbeschädigt, ihre Lage ist stabil. Eine langsame Annäherung sollte problemlos sein.`,
      adv: {
        c: `Das ist eine Premiere. Wir könnten heute beim Formationsflug Seite an Seite bleiben und das Andocken ein anderes Mal machen.`,
        a: `Wir dürfen weder Treibstoff noch Zeit verschwenden. Flieg direkt ran und docke an. Der Zeitplan ist eng.`,
        d: `Erst inspizieren und dann langsam andocken bietet das beste Verhältnis von Erfolgschance und Treibstoffverbrauch.`
      },
      flawWhy: `Ares sah nur den Zeitplan vor sich. Ein erstes Andocken zu überstürzen riskiert Schäden am Kragen und verbraucht Treibstoff, den du im Notfall brauchen könntest.`,
      opt: [
        { l: `Inspizieren, dann langsam andocken`, d: `Nimm dir in der Nähe der Agena Zeit, ihren Zustand und ihre Lage zu prüfen. Nähere dich dann langsam und docke an.`,
          ok: `Die Nase glitt in den Andockkragen der Agena, und die beiden Fahrzeuge rasteten ein. Es war das erste Andocken im Weltraum. Im Kontrollzentrum brach Jubel aus.`,
          ng: `Das Andocken gelang. Doch das Ausrichten dauerte länger, als du erwartet hattest.` },
        { l: `Sofort andocken, um Zeit zu sparen`, d: `Halte die Prüfungen minimal und flieg direkt ran.`,
          ok: `Du hast angedockt. Aber der Aufprall war hart, und du sorgst dich um den Andockkragen.`,
          ng: `Du kamst zu schnell herein und bist vom Kragen abgeprallt. Zurück in Position zu kommen kostete Treibstoff.`,
          tl: `Ein überstürztes Andocken ohne Prüfungen beschädigt den Kragen und verschwendet Treibstoff.` },
        { l: `Nicht andocken, nur Formationsflug üben`, d: `Forciere beim ersten Versuch nichts. Teste nur den Formationsflug.`,
          ok: `Ihr seid sicher Seite an Seite geflogen. Doch das größte Ziel, das Andocken, wurde nicht erreicht.`,
          ng: `Der Flug endete mit dem Formationsflug allein, und am Boden sorgte man sich um den Rückstand im Zeitplan.`,
          tl: `Das Andocken wird ausgelassen, und die erste Verbindung zweier Raumfahrzeuge im Weltraum wird verschoben.` }
      ],
      hist: `Armstrong flog eine Weile neben der Agena her und inspizierte sie. Etwa sechseinhalb Stunden nach dem Start näherte er sich langsam und dockte an. Es war das erste Mal, dass zwei Raumfahrzeuge im Weltraum aneinander andockten.`,
      lesson: `Je neuer eine Aufgabe ist, desto mehr solltest du die Gründe zur Eile anzweifeln. Die Reserve, die du behältst, zählt später mehr als die gesparten Minuten.`,
      histTl: `Gelang das erste Andocken im Weltraum`
    },
    {
      clock: `Etwa 30 Minuten nach dem Andocken`,
      title: `Das Raumschiff beginnt sich zu drehen`,
      sit: `Noch an die Agena gekoppelt, hat das Raumschiff langsam zu rollen begonnen. Ihr habt keinen Kontakt zu den Bodenstationen. Wenn du mit dem OAMS (Orbit Attitude and Maneuvering System, Lage- und Manövriersystem) korrigierst, setzt das Rollen kurz darauf wieder ein. Nach dem Andocken hatte die Bodenstation sinngemäß gesagt: „Wenn die Steuerung der Agena verrücktspielt, schaltet sie ab und fliegt mit der Gemini.“`,
      rep: [
        { f: `Lageanzeige`, t: `Das Rollen kommt jedes Mal wieder, wenn du es stoppst. Es wird etwas schneller.` },
        { f: `Funk`, t: `Ihr seid außer Reichweite der Bodenstationen. Rat bekommt ihr erst, wenn ihr die nächste Station überfliegt.` },
        { f: `Erster Eindruck`, t: `Das Steuersystem der Agena ist durchgedreht. Wenn wir jetzt nicht abdocken, schleudert es das ganze Raumschiff herum.`, why: `Zu diesem Zeitpunkt gab es keinen Beweis, dass die Agena die Ursache war. Die wahre Ursache war eine Steuerdüse an der Gemini. Hastig im Drehen abzudocken, ohne die Ursache zu kennen, barg zudem die Gefahr eines Zusammenstoßes der beiden Fahrzeuge.` }
      ],
      inv: `Du hast die Statusanzeige der Agena geprüft. Es gibt kein klares Zeichen, dass die Agena auf Befehle reagiert. Welches Fahrzeug die Ursache ist, lässt sich noch nicht sagen.`,
      adv: {
        c: `Tu zuerst, was die Bodenstation gesagt hat, und schalte die Steuerung der Agena ab. Abdocken erst, wenn wir die Ursache kennen.`,
        a: `Bring die Agena zum Schweigen und halt sie mit der Steuerung der Gemini nieder. Wir haben das Kommando.`,
        d: `Schon vor dem Flug gab es Bedenken wegen des Steuersystems der Agena. Da die Agena die wahrscheinlichste Ursache ist, ist sofortiges Abdocken der beste Zug.`
      },
      flawWhy: `Laplace verwechselte „vor dem Flug gab es Bedenken“ mit „die Wahrscheinlichkeit, dass sie die Ursache ist“. Die Prüfungen auszulassen bedeutet großen Schaden, falls die Vermutung falsch ist.`,
      opt: [
        { l: `Agena-Steuerung abschalten, mit der Gemini abfangen`, d: `Schalte wie von der Bodenstation geraten die Lageregelung der Agena ab. Gleiche das Rollen mit dem OAMS der Gemini aus.`,
          ok: `Als du die Steuerung der Agena abschaltetest, ließ das Rollen nach. Doch nach einer Weile begann es wieder.`,
          ng: `Auch mit abgeschalteter Agena hört das Rollen nicht auf. Nur der OAMS-Treibstoff nimmt weiter ab.` },
        { l: `Sofort von der Agena abdocken`, d: `Behandle die Agena als Ursache und entferne dich so schnell wie möglich.`,
          ok: `Du hast sicher abgedockt. Aber die Ursache kennst du noch nicht, und das Rollen geht weiter.`,
          ng: `Beim Abdocken im Drehen berührten sich die beiden Fahrzeuge beinahe. Das Rollen wurde noch schneller.`,
          tl: `Die Crew dockt im Drehen von der Agena ab, ohne die Ursache zu kennen.` },
        { l: `Warten, bis du mit der Bodenstation sprechen kannst`, d: `Außer Reichweite gibt es keinen Rat. Halte mit der Steuerung durch bis zur nächsten Station.`,
          ok: `Du hast die Lage gehalten, bis ihr euch der nächsten Station nähertet. Aber du hast viel Treibstoff verbraucht.`,
          ng: `Während du gewartet hast, wurde das Rollen schneller und der Treibstoff weniger.`,
          tl: `Das Rollen beschleunigt sich, während die Crew auf Anweisungen vom Boden wartet.` }
      ],
      hist: `Die Crew schaltete die Lageregelung der Agena ab und versuchte, das Raumschiff mit dem OAMS der Gemini zu stabilisieren. Das Rollen ließ kurz nach, wurde aber bald wieder stärker.`,
      lesson: `Eine Vorwarnung hilft dir zu entscheiden, was du zuerst verdächtigen solltest. Aber sie allein bestimmt die Ursache nicht.`,
      histTl: `Schaltete die Agena-Steuerung ab und versuchte, mit der Gemini abzufangen`
    },
    {
      clock: `Wenige Minuten nach Beginn des Rollens`,
      title: `Abdocken oder nicht?`,
      sit: `Das Rollen hört nicht auf. Die beiden gekoppelten Fahrzeuge werden herumgeschleudert, was den Andockkragen belastet. Die Agena trägt eine große Menge Treibstoff. Wenn sie bricht, weiß niemand, was geschehen könnte. Dann bemerkst du, dass der OAMS-Treibstoff der Gemini auf etwa 30 Prozent gefallen ist.`,
      rep: [
        { f: `OAMS-Tankanzeige`, t: `Noch etwa 30 Prozent. Das ist viel schneller als geplant.` },
        { f: `Andockkragen`, t: `Die Kräfte der Drehung könnten den Kragen oder das Raumschiff beschädigen.` },
        { f: `Rat vom Boden`, t: `Es gibt Bedenken wegen der Agena-Steuerung. Die Ursache muss die Agena sein. Dockt ab, und das Rollen hört auf.`, why: `Wie der Treibstoff abnahm, zeigte, dass noch eine Steuerdüse der Gemini feuerte. Ursache war die Düse Nr. 8 der Gemini, die im Dauerfeuer hing. Nach dem Abdocken war die Gemini leichter und begann sich noch schneller zu drehen.` }
      ],
      inv: `Bei weiterhin abgeschalteter Agena-Steuerung hast du den Treibstoff beobachtet. Nur der Treibstoff der Gemini nimmt weiter ab. Die Ursache liegt höchstwahrscheinlich bei der Gemini.`,
      adv: {
        c: `Wir sollten weg, bevor das Raumschiff bricht. Die Agena ist voller Treibstoff. Abstand zu gewinnen ist am sichersten.`,
        a: `Schalte die Agena-Steuerung wieder ein und zwing das Rollen mit beiden nieder.`,
        d: `Der Treibstoffverbrauch deutet auf feuernde Düsen an der Gemini. Angedockt bleiben, unsere Düsen abschalten und prüfen.`
      },
      flawWhy: `Minerva hielt das Wegfliegen für sicher. Doch die Treibstoffwerte zeigten, dass die Gemini selbst die Ursache war. Abzudocken, während das Problem an Bord bleibt, hätte das Rollen nicht gestoppt.`,
      opt: [
        { l: `Abdocken und von der Agena zurückweichen`, d: `Entferne dich von der Agena, bevor die Struktur versagt.`,
          ok: `Das Abdocken klappte, und die beiden Fahrzeuge stießen nicht zusammen. Doch die Gemini war nun leichter und begann sich noch schneller zu drehen.`,
          ng: `Kaum warst du zurückgewichen, beschleunigte sich die Drehung schlagartig. Die Instrumente sind kaum noch abzulesen.` },
        { l: `Angedockt bleiben, das OAMS der Gemini abschalten und prüfen`, d: `Kappe den Strom zu den Düsen der Gemini. Sieh nach, ob die Kraft, die das Rollen antreibt, verschwindet.`,
          ok: `Mit abgeschaltetem OAMS verschwand die antreibende Kraft. Du wusstest nun, dass die Ursache bei der Gemini lag, und die beiden Fahrzeuge beruhigten sich langsam.`,
          ng: `Mit abgeschaltetem OAMS ließ das Rollen nach. Doch der Andockkragen hatte schon starke Belastung abbekommen.`,
          tl: `Das OAMS wird abgeschaltet und zeigt, dass die Ursache bei der Gemini liegt. Das Rollen beruhigt sich im angedockten Zustand.` },
        { l: `Agena wieder einschalten und mit beiden das Rollen niederzwingen`, d: `Nutze auch die Lageregelung der Agena und gleiche das Rollen mit beiden Fahrzeugen aus.`,
          ok: `Das Rollen ließ kurz nach. Doch die Ursache ist noch da, und der Treibstoff nimmt weiter ab.`,
          ng: `Die beiden Steuersysteme arbeiteten gegeneinander, und das Rollen wurde noch unberechenbarer.`,
          tl: `Die Crew schaltet die Agena-Steuerung wieder ein, um das Rollen niederzuzwingen, und der Treibstoff geht aus.` }
      ],
      hist: `Aus Furcht, die Drehung könnte das Raumschiff zerreißen, dockten Armstrong und Scott von der Agena ab. Doch die Gemini war nun leichter, und die Drehung wurde noch schneller.`,
      lesson: `Bevor du dich von einer Gefahr entfernst, vergewissere dich, wo die Gefahr ist. Manchmal liegt der Hinweis darin, wie schnell eine Anzeige fällt.`,
      histTl: `Dockte von der Agena ab. Die Drehung wurde noch schneller.`
    },
    {
      clock: `Kurz nach dem Abdocken`,
      title: `Eine Umdrehung pro Sekunde`,
      sit: `Die Gemini dreht sich jetzt mit fast einer Umdrehung pro Sekunde. Deine Sicht verschwimmt, die Instrumente sind kaum noch abzulesen. Geht es so weiter, könntest du das Bewusstsein verlieren. Der Kontakt zu einem Bahnverfolgungsschiff steht wieder, und Scott meldet: „Wir haben hier ernste Probleme.“ Das Mittel in Reichweite ist das RCS (Reentry Control System), das für den Wiedereintritt gedacht ist. Doch laut Vorschrift muss die Mission beendet werden, sobald das RCS benutzt wird, und die Crew muss so bald wie möglich heimkehren.`,
      rep: [
        { f: `Drehratenanzeige`, t: `Die Drehung liegt bei fast einer Umdrehung pro Sekunde. Sie beschleunigt sich weiter.` },
        { f: `RCS`, t: `Die beiden Ringe der Wiedereintrittsdüsen wurden noch nicht benutzt. Ihre Tanks sind voll.` },
        { f: `Trainingsannahmen`, t: `Selbst wenn eine Düse klemmt, kann der Rest des OAMS sie ausgleichen. Arbeite weiter mit dem Steuergriff, dann kannst du es stoppen.`, why: `Die klemmende Düse Nr. 8 feuerte weiter, und es war kaum noch OAMS-Treibstoff übrig. Die Drehung hatte fast eine Umdrehung pro Sekunde erreicht und lag jenseits dessen, was der Steuergriff ausgleichen konnte.` }
      ],
      inv: `Du hast die OAMS-Tankanzeige geprüft. Es ist kaum noch etwas übrig, und die Drehung wird selbst bei voll ausgeschlagenem Steuergriff nicht langsamer. Es ist zu spät, sie mit dem OAMS zu stoppen.`,
      adv: {
        c: `Nimm das sichere Mittel, solange ihr beide noch bei Bewusstsein seid. Es ist in Ordnung, die Mission aufzugeben.`,
        a: `Wenn wir nur die defekte Düse finden, kann die Mission weitergehen. Schalte sie eine nach der anderen ab.`,
        d: `Wer das RCS benutzt, beendet laut Vorschrift die Mission. Die erwartete Chance, die Mission fortzusetzen, ist höher, wenn du mit dem OAMS durchhältst.`
      },
      flawWhy: `Laplaces einziges Ziel war, die Mission fortzusetzen. Die schwerwiegendste Variable fehlte: die Chance, dass die Crew das Bewusstsein verliert.`,
      opt: [
        { l: `OAMS abschalten, Drehung mit dem RCS stoppen`, d: `Kappe den Strom zum OAMS und schalte die Wiedereintrittsdüsen des RCS ein. Akzeptiere, dass die Mission endet.`,
          ok: `Mit eingeschaltetem RCS wurde die Drehung nach und nach langsamer und hörte dann auf. Beim einzelnen Testen der OAMS-Düsen fandest du heraus, dass Düse Nr. 8 im Dauerfeuer gehangen hatte.`,
          ng: `Die Drehung hörte auf. Aber du hast einen großen Teil des RCS-Treibstoffs verbraucht.` },
        { l: `Mit der OAMS-Steuerung durchhalten`, d: `Das RCS zu benutzen beendet die Mission. Kämpfe weiter mit dem OAMS gegen die Drehung.`,
          ok: `Die Drehung wurde etwas langsamer. Doch der OAMS-Treibstoff ist fast aufgebraucht.`,
          ng: `Alles wird dunkel. Du erkennst die Schalter vor dir nicht mehr.`,
          tl: `Während mit dem OAMS durchgehalten wird, beschleunigt sich die Drehung, und die Crew verliert beinahe das Bewusstsein.` },
        { l: `Düsen einzeln abschalten, um die defekte zu finden`, d: `Finde heraus, welche Düse im Dauerfeuer hängt, und schalte nur diese ab.`,
          ok: `Mit Glück hast du Düse Nr. 8 früh gefunden. Du hast die Drehung gestoppt, ohne das RCS zu benutzen.`,
          ng: `Während du nach dem Schalter suchtest, wurde die Drehung noch schneller, und du begannst das Bewusstsein zu verlieren.`,
          tl: `Die Crew sucht im Trudeln nach der defekten Düse und verliert kostbare Zeit.` }
      ],
      hist: `Armstrong schaltete das OAMS ab und die Wiedereintrittsdüsen des RCS ein, um die Drehung zu stoppen. Dann testete er die OAMS-Düsen einzeln und fand heraus, dass Düse Nr. 8 nicht aufgehört hatte zu feuern. Am schnellsten Punkt der Drehung sollen die beiden Männer kurz davor gewesen sein, das Bewusstsein zu verlieren.`,
      lesson: `Das Mittel, das Leben rettet, kann dich ein anderes Ziel kosten. Halte trotzdem die Prioritäten in der richtigen Reihenfolge.`,
      histTl: `Stoppte die Drehung mit dem RCS und fand die defekte Düse Nr. 8`
    },
    {
      clock: `Nach dem Ende der Drehung`,
      title: `Vorzeitige Heimkehr`,
      sit: `Die Drehung hat aufgehört. Doch ein großer Teil des RCS-Treibstoffs ist verbraucht. Die Missionsregeln besagen: Ist das RCS einmal benutzt, muss die Crew so bald wie möglich zurückkehren. Geplant war ein dreitägiger Flug, und Scotts Weltraumausstieg steht noch aus. Wenn ihr jetzt heruntergeht, wassert ihr im Ausweich-Bergungsgebiet im Westpazifik, nicht im Hauptbergungsgebiet im Atlantik.`,
      rep: [
        { f: `Mission Control`, t: `Wir bestätigen, dass das RCS benutzt wurde. Gemäß den Regeln bereiten wir eine vorzeitige Rückkehr vor.` },
        { f: `Bergungskräfte`, t: `Wir können Schiffe und Flugzeuge ins Ausweichgebiet im Westpazifik schicken. Es wird aber länger dauern als im Hauptbergungsgebiet.` },
        { f: `Planer des Ausstiegs`, t: `Es ist noch reichlich RCS-Treibstoff da. Fliegt noch etwas weiter, macht den Ausstieg und kommt dann herunter.`, why: `Das RCS war die Lebensversicherung für die Lageregelung beim Wiedereintritt. Ein großer Teil seines Treibstoffs war weg, und das OAMS war ausgefallen. Ohne Reserve weiterzufliegen hätte zu einem gescheiterten Wiedereintritt führen können.` }
      ],
      inv: `Du hast mit Mission Control den RCS-Treibstoff geprüft. Er reicht für den Wiedereintritt, aber es bleibt fast nichts übrig. Die Ursache des OAMS-Ausfalls ist noch unbekannt.`,
      adv: {
        c: `Genau dafür gibt es die Regeln. Lass uns jetzt runtergehen.`,
        a: `Wir wissen, wo der Fehler liegt. Nach all dem den Ausstieg aufzugeben wäre eine Verschwendung.`,
        d: `Im Hauptgebiet ist die Bergung verlässlicher. Flieg noch etwas weiter und wassere im Atlantik, um das Bergungsrisiko zu senken.`
      },
      flawWhy: `Ares wollte die Ergebnisse der Mission nicht verlieren. Dabei wurde zu leicht genommen, dass der für den Wiedereintritt nötige RCS-Treibstoff knapp und das OAMS noch immer defekt war.`,
      opt: [
        { l: `Regeln befolgen, bei nächster Gelegenheit im Westpazifik wassern`, d: `Beende die Mission und tritt in Richtung des Ausweich-Bergungsgebiets wieder ein.`,
          ok: `Der Wiedereintritt verlief sicher. Ein Rettungsflugzeug überflog die treibende Kapsel, und Taucher legten einen Schwimmkragen an. Etwa drei Stunden später nahm ein Zerstörer beide Männer auf.`,
          ng: `Die Bergung dauerte lange, und ihr beide habt auf den Wellen schaukelnd gewartet. Aber ihr wart beide in Sicherheit.` },
        { l: `Weiterfliegen, bis eine Landung im Atlantik möglich ist`, d: `Ziele auf das Hauptbergungsgebiet, wo die Bergungskräfte bereitstehen.`,
          ok: `Du bist sicher im Atlantik gewassert. Doch der Weiterflug mit einem Defekt an Bord hielt die Bodenstation stundenlang in Atem.`,
          ng: `Je länger der Flug dauerte, desto weiter sank der RCS-Treibstoff. Für den Wiedereintritt blieb fast keine Reserve.`,
          tl: `Die Crew lässt das Ausweichgebiet aus und fliegt mit dem Defekt an Bord weiter.` },
        { l: `Defekte Düse ausgeschaltet lassen und Ausstieg durchführen`, d: `Du weißt, welche Düse ausgefallen ist. Setze so viel vom restlichen Plan um wie möglich.`,
          ok: `Der Ausstieg war kurz. Doch Mission Control protestierte heftig gegen den Regelbruch.`,
          ng: `Während des Ausstiegs verrutschte die Lage des Raumschiffs. Der RCS-Treibstoff fiel auf kaum genug für den Wiedereintritt.`,
          tl: `Die Crew macht mit wenig RCS-Treibstoff weiter und erzwingt den Ausstieg.` }
      ],
      hist: `Mission Control entschied sich für die vorzeitige Rückkehr. Etwa 10 Stunden und 40 Minuten nach dem Start wasserte Gemini 8 im Westpazifik östlich von Okinawa. Etwa drei Stunden später nahm der Zerstörer USS Leonard F. Mason beide Männer auf. Der geplante dreitägige Flug und der Weltraumausstieg wurden gestrichen.`,
      lesson: `Regeln sind Entscheidungen, die in ruhigen Zeiten durchdacht wurden. Gleich nach dem Chaos sind sie am meisten Vertrauen wert.`,
      histTl: `Kehrte regelgemäß vorzeitig zurück und wasserte im Westpazifik`
    }
  ]
};

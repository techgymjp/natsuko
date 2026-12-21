window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `Unfall von Three Mile Island`,
  sub: `Das Ventil, das hätte schließen sollen`,
  year: `März 1979`,
  place: `Kernkraftwerk Three Mile Island, Block 2, Pennsylvania, USA`,
  role: `Schichtleiter von Block 2`,
  roleNote: `In der Rolle der Bedienmannschaft im Dienst. Später in der Rolle von Gouverneur Thornburgh und der Nuclear Regulatory Commission (NRC)`,
  meters: [`Kernsicherheit`, `Sicherheit der Bevölkerung`, `Vertrauen in Informationen`],
  intro: [
    `28. März 1979, 4:00 Uhr. Eine Insel im Susquehanna River, nahe Harrisburg, der Hauptstadt Pennsylvanias.`,
    `Block 2 des Kraftwerks Three Mile Island ist ein Druckwasserreaktor. Er ist erst seit etwa drei Monaten im kommerziellen Betrieb.`,
    `Im Kontrollraum behält die Nachtschicht die Anzeigen im Blick.`,
    `Du bist der Schichtleiter von Block 2. Die ruhige Nacht wird gleich zerbrechen.`
  ],
  endings: [
    { title: `Das Schlimmste verhindert`, text: `Der Kern wurde beschädigt, doch das Containment hielt. Selbst im Chaos hast du Entscheidung für Entscheidung die Menschen rund um das Kraftwerk geschützt.` },
    { title: `Erschüttertes Vertrauen`, text: `Eine große Freisetzung wurde verhindert. Doch der Kern war schwer beschädigt, und Angst und Misstrauen in der Bevölkerung hielten jahrelang an.` },
    { title: `Außer Kontrolle`, text: `Entscheidung für Entscheidung hast du den Kern und die Menschen in der Umgebung einer noch größeren Gefahr ausgesetzt.` }
  ],
  epilogue: `In der Geschichte schmolz etwa die Hälfte des Kerns von Block 2, doch das Containment versagte nicht, und die entwichene Menge radioaktiven Materials blieb begrenzt. Offizielle Untersuchungen, darunter die Kommission des Präsidenten (Kemeny-Kommission), kamen zu dem Schluss, dass die durchschnittliche Dosis der Menschen in der Nähe des Kraftwerks sehr gering war und kaum oder gar keine gesundheitlichen Folgen zu erwarten seien. Spätere epidemiologische Studien fanden keinen eindeutigen Anstieg von Krebserkrankungen durch den Unfall, auch wenn einige Studien das Gegenteil vertraten. Als größte gesundheitliche Folge nannte die Kommission die schwere psychische Belastung der Anwohner. Der Unfall führte zu grundlegenden Änderungen bei der Ausbildung der Bedienmannschaften, der Gestaltung von Kontrollräumen und der Notfallplanung. Block 2 ging nie wieder in Betrieb.`,
  turns: [
    {
      clock: `28. März, gegen 4:00 Uhr`,
      title: `Die Speisewasserpumpen fallen aus`,
      sit: `Die Hauptspeisewasserpumpen im Turbinengebäude sind ausgefallen. Da kein Wasser mehr in die Dampferzeuger gelangt, ist die Turbine abgeschaltet worden. Der Druck im Primärkreislauf stieg, und das vorgesteuerte Abblaseventil am Druckhalter öffnete sich automatisch. Kurz darauf schaltete sich der Reaktor automatisch ab. Sobald der Druck sinkt, sollte das Abblaseventil von selbst schließen. Die Anzeigelampe am Steuerpult zeigt „geschlossen“.`,
      rep: [
        { f: `Notspeisewassersystem`, t: `Die Notspeisewasserpumpen sind angelaufen. Aber bei den Dampferzeugern kommt kein Wasser an.` },
        { f: `Thermometer hinter dem Abblaseventil`, t: `Die Leitung hinter dem Abblaseventil ist immer noch heiß. Allerdings ist dieses Ventil schon länger leicht undicht.` },
        { f: `Anzeigelampe am Steuerpult`, t: `Abblaseventil: geschlossen.`, why: `Diese Lampe zeigte nur an, dass ein „Befehl“ zum Schließen gesendet worden war. Die tatsächliche Stellung des Ventils erfasste sie nicht. In Wirklichkeit klemmte das Ventil offen, und Kühlmittel des Primärkreislaufs strömte weiter aus.` }
      ],
      inv: `Du hast die Temperatur hinter dem Abblaseventil und den Druck im Tank geprüft, der das abgeblasene Kühlmittel auffängt. Die Temperatur bleibt hoch und sinkt nicht. Auch der Tankdruck steigt. Das Ventil hat womöglich nicht geschlossen.`,
      adv: {
        c: `Mich stört, dass die Leitung hinter einem geschlossenen Ventil noch heiß ist. Das Absperrventil zu schließen, würde uns kaum etwas kosten.`,
        a: `Zuerst muss das ausgefallene Speisewasser wieder her. Stellen wir das Notspeisewasser wieder her.`,
        d: `Die Lampe zeigt „geschlossen“. Die Temperatur dahinter lässt sich mit der alten Undichtigkeit erklären. Der Anzeige zu vertrauen, ist die rationale Wahl.`
      },
      flawWhy: `Laplace behandelte die Anzeigelampe, als würde sie die tatsächliche Ventilstellung zeigen. Er prüfte nie, was die Lampe eigentlich erfasste, und tat die widersprüchliche Temperatur als „die alte Undichtigkeit“ ab.`,
      opt: [
        { l: `Der Anzeige vertrauen und andere Probleme angehen`, d: `Geh davon aus, dass das Abblaseventil geschlossen hat, und kümmere dich um die anderen Probleme, etwa das Notspeisewasser.`,
          ok: `Du hast bemerkt, dass die Ventile des Notspeisewassers geschlossen geblieben waren, und sie geöffnet. Wasser erreichte wieder die Dampferzeuger. Doch die Prüfung des Abblaseventils wurde aufgeschoben.`,
          ng: `Während du der Anzeige vertraut hast, strömte Kühlmittel des Primärkreislaufs weiter durch das offene Ventil aus.` },
        { l: `Temperatur prüfen und Absperrventil schließen`, d: `Anzeige und Temperatur widersprechen sich. Schließe sicherheitshalber das Absperrventil vor dem Abblaseventil.`,
          ok: `Als du das Absperrventil geschlossen hast, hörte der Druck auf zu fallen. Der Kühlmittelverlust wurde früh gestoppt.`,
          ng: `Es dauerte eine Weile, das Absperrventil zu schließen. Trotzdem wurde das Leck früh gestoppt.`,
          tl: `Das offen klemmende Abblaseventil wird früh erkannt und das Absperrventil geschlossen. Der Kühlmittelverlust endet.` },
        { l: `Reaktor ist abgeschaltet. Weiter beobachten`, d: `Der Reaktor hat sich automatisch abgeschaltet. Nichts überstürzen. Behalte die Anzeigen im Auge.`,
          ok: `Die Anzeigen wirkten ruhig. Doch die ganze Zeit ging Kühlmittel verloren.`,
          ng: `Während die Prüfungen aufgeschoben wurden, strömte Kühlmittel des Primärkreislaufs weiter aus.`,
          tl: `Die Prüfungen werden aufgeschoben, und Kühlmittel strömt weiter aus.` }
      ],
      hist: `Die Bedienmannschaft vertraute der Anzeigelampe und glaubte, das Abblaseventil habe geschlossen. Sie bemerkte zwar, dass die Leitung dahinter heiß war, schob das aber auf die alte Undichtigkeit. Nach etwa acht Minuten fiel auf, dass die Ventile des Notspeisewassers geschlossen geblieben waren, und sie wurden geöffnet. Das Abblaseventil blieb offen, und Kühlmittel des Primärkreislaufs strömte weiter aus.`,
      lesson: `Wisse, was eine Anzeige tatsächlich zeigt. „Ein Schließbefehl wurde gesendet“ ist nicht dasselbe wie „es ist geschlossen“.`,
      histTl: `Vertraute der Anzeigelampe und übersah das offen klemmende Abblaseventil`
    },
    {
      clock: `Kurz nach 4:00 Uhr`,
      title: `Der Füllstand im Druckhalter`,
      sit: `Da der Druck im Primärkreislauf sinkt, hat die Hochdruckeinspeisung des Notkühlsystems automatisch begonnen. Doch die Füllstandsanzeige des Druckhalters steigt weiter und zeigt fast voll. Die Bedienmannschaft wurde streng darauf gedrillt, ein vollständiges Volllaufen des Druckhalters mit Wasser zu verhindern, genannt „going solid“. Läuft er voll, geht die Druckregelung verloren, und die Rohrleitungen könnten beschädigt werden.`,
      rep: [
        { f: `Druckanzeige Primärkreislauf`, t: `Der Druck fällt weiter. Wäre mehr Wasser da, dürfte der Druck nicht sinken.` },
        { f: `Thermometer Primärkreislauf`, t: `Das Kühlmittel des Primärkreislaufs nähert sich dem Siedepunkt für seinen Druck.` },
        { f: `Füllstandsanzeige Druckhalter`, t: `Der Füllstand steigt weiter. Im Primärkreislauf ist reichlich Wasser. Wird die Einspeisung nicht gedrosselt, läuft er voll.`, why: `Der Füllstand stieg, weil das Kühlmittel nahe dem Kern siedete und die Dampfblasen Wasser in den Druckhalter drückten. Über das offene Abblaseventil ging weiterhin Wasser verloren. Die Füllstandsanzeige zeigte nicht, wie viel Wasser wirklich im Kern war.` }
      ],
      inv: `Du hast Druck und Temperatur verglichen. Das Kühlmittel des Primärkreislaufs liegt nahe am Siedepunkt für seinen Druck. Nahe dem Kern könnte es sieden. Ein steigender Füllstand muss nicht mehr Wasser bedeuten.`,
      adv: {
        c: `Füllstandsanzeige und Druckanzeige widersprechen sich. In so einem Fall sollten wir eher darauf setzen, den Kern zu kühlen.`,
        a: `Läuft er voll, verlieren wir die Kontrolle. Drossle die Einspeisung, genau wie wir es trainiert haben.`,
        d: `Wenn wir den Mittelweg zwischen beiden Anzeigen wählen, minimieren wir den Fehler. Halbiere die Einspeisung.`
      },
      flawWhy: `Ares sah nur die Gefahr, vor der man ihn trainiert hatte. Den Widerspruch, dass sich Füllstand und Druck in entgegengesetzte Richtungen bewegten, wischte er ungeprüft beiseite.`,
      opt: [
        { l: `Hochdruckeinspeisung drosseln, um Volllaufen zu vermeiden`, d: `Wie trainiert: Oberste Priorität ist, dass der Druckhalter nicht vollläuft.`,
          ok: `Der Füllstand im Druckhalter stieg langsamer. Doch das Wasser im Kern sank weiter langsam ab.`,
          ng: `Mit gedrosselter Einspeisung gelangte nicht genug Wasser zum Kern.` },
        { l: `Hochdruckeinspeisung voll weiterlaufen lassen`, d: `Vertraue Druck und Temperatur mehr als der Füllstandsanzeige. Nimm das Risiko des Volllaufens in Kauf und halte den Wasserstrom zum Kern aufrecht.`,
          ok: `Der Druckhalter war fast voll, aber der Kern blieb mit Wasser bedeckt.`,
          ng: `Der Druckhalter lief voll, und die Druckregelung wurde schwieriger. Trotzdem blieb der Kern gekühlt.`,
          tl: `Die Hochdruckeinspeisung läuft voll weiter, und der Kern bleibt gekühlt.` },
        { l: `Einspeisung halbieren und beobachten`, d: `Verwirf keine der beiden Anzeigen. Wähle den Mittelweg.`,
          ok: `Das Wasser im Kern sank langsamer. Doch das Leck selbst wurde nicht gestoppt.`,
          ng: `Das Wasser im Kern sank weiter langsam ab.`,
          tl: `Die Hochdruckeinspeisung wird halbiert. Das Wasser im Kern sinkt langsam ab.` }
      ],
      hist: `Die Bedienmannschaft vertraute der Füllstandsanzeige des Druckhalters und drosselte die Hochdruckeinspeisung stark, um ein Volllaufen zu verhindern. Im Kern sank das Kühlmittel weiter. Die Kommission des Präsidenten (Kemeny-Kommission) nannte diese Entscheidung später als einen der Hauptgründe, warum der Unfall so schwer wurde. Sie wies aber auch auf Probleme hin, die nicht nur bei der Bedienmannschaft lagen, sondern auch bei deren Ausbildung, den Vorschriften und der Gestaltung der Instrumente.`,
      lesson: `Wenn sich zwei Anzeigen widersprechen, such nach einer Erklärung, bei der beide stimmen, bevor du eine verwirfst.`,
      histTl: `Vertraute der Füllstandsanzeige des Druckhalters und drosselte die Hochdruckeinspeisung`
    },
    {
      clock: `Gegen 6:00 Uhr`,
      title: `Eine Flut von Alarmen`,
      sit: `Seit Beginn des Unfalls schrillen im Kontrollraum über hundert Alarme, und Anzeigelampen blinken unablässig. Der Drucker, der die Alarme protokolliert, hinkt weit hinterher. Zwischen 5 und 6 Uhr begannen die Hauptkühlmittelpumpen heftig zu vibrieren, und die Bedienmannschaft schaltete sie ab. Niemand weiß sicher, was im Reaktor vor sich geht. Kurz nach 6:00 Uhr trifft der Schichtleiter der nächsten Schicht im Kontrollraum ein.`,
      rep: [
        { f: `Alarmdrucker`, t: `Der Drucker kommt nicht hinterher. Was jetzt ausgedruckt wird, ist schon eine ganze Weile alt.` },
        { f: `Containment`, t: `Druck und Temperatur im Containment steigen leicht an.` },
        { f: `Schichtpersonal`, t: `Die meisten dieser Alarme sind Messfehler. Wenn wir sie nach Vorschrift einzeln abarbeiten, beruhigt sich die Lage.`, why: `Die Alarme waren keine Fehler. Sie zeigten, dass weiterhin Kühlmittel verloren ging. Beim Abarbeiten von über hundert Alarmen hatte die Mannschaft das Gesamtbild aus den Augen verloren.` }
      ],
      inv: `Du hast die Temperatur hinter dem Abblaseventil mit den Temperaturen in den Leitungen der benachbarten Sicherheitsventile verglichen. Nur die Leitung des Abblaseventils ist deutlich heiß. Das Ventil ist offen.`,
      adv: {
        c: `Wir sollten jeden Alarm sorgfältig einzeln abarbeiten. Ventile überstürzt zu betätigen, könnte neue Probleme schaffen.`,
        a: `Startet die Pumpen neu und presst Wasser in den Kern.`,
        d: `Die Temperatur hinter dem Abblaseventil ist seit Beginn des Unfalls hoch. Diese eine Tatsache erklärt viele der anderen Probleme.`
      },
      flawWhy: `Minerva verwechselte Vorsicht mit dem schrittweisen Abarbeiten der Vorschriften. Bei über hundert Alarmen wäre es die wirklich vorsichtige Wahl gewesen, einen Schritt zurückzutreten und alles von vorn zu prüfen.`,
      opt: [
        { l: `Mit frischem Blick alles prüfen und Absperrventil schließen`, d: `Bitte das neu eingetroffene Personal, sich alle Anzeigen anzusehen, nicht die Alarme. Verdächtige das Abblaseventil und schließe sein Absperrventil.`,
          ok: `Um 6:22 Uhr wurde das Absperrventil geschlossen. Der Kühlmittelverlust endete endlich. Doch der Kern war bereits schwer beschädigt.`,
          ng: `Das Schließen des Absperrventils stoppte das Leck. Doch die Kerntemperatur sinkt nur langsam.` },
        { l: `Alarme nach Vorschrift einzeln abarbeiten`, d: `Prüfe jeden laufenden Alarm der Reihe nach, von oben an.`,
          ok: `Einige Alarme wurden quittiert. Doch das Abblaseventil blieb offen.`,
          ng: `Während die Mannschaft mit den Alarmen beschäftigt war, sank das Wasser im Kern weiter.`,
          tl: `Mit den Alarmen beschäftigt, lässt die Mannschaft Zeit verstreichen, ohne das offen klemmende Abblaseventil zu bemerken.` },
        { l: `Hauptkühlmittelpumpen neu starten`, d: `Starte die abgeschalteten Pumpen und lass Wasser durch den Kern zirkulieren.`,
          ok: `Die Pumpen bewegten eine Weile Wasser. Doch die Ursache des Lecks besteht weiter.`,
          ng: `Die Pumpen vibrierten heftig, und du musstest sie sofort wieder abschalten.`,
          tl: `Die Hauptkühlmittelpumpen werden neu gestartet, obwohl die Ursache unbekannt ist. Die heftigen Vibrationen halten an.` }
      ],
      hist: `Um 6:22 Uhr wurde das Absperrventil des Abblaseventils geschlossen. Die Schichtleiter, die zur nächsten Schicht eintrafen, sollen erkannt haben, dass das Abblaseventil offen klemmen könnte. Seit Beginn des Unfalls waren etwa zwei Stunden und zwanzig Minuten vergangen. Spätere Untersuchungen ergaben, dass etwa die Hälfte des Kerns geschmolzen war.`,
      lesson: `Wenn es zu viele Alarme gibt, wird jeder einzelne zu Rauschen statt zu Information. Hol gezielt Leute hinzu, die alles von vorn prüfen.`,
      histTl: `Die nächste Schicht erkannte das offen klemmende Abblaseventil und schloss das Absperrventil`
    },
    {
      clock: `30. März (Freitag), morgens`,
      title: `Schwangere und Kinder`,
      sit: `Es ist der dritte Tag des Unfalls. Der Reaktor wird noch gekühlt, ist aber nicht stabil. Heute Morgen wurde zur Druckentlastung radioaktives Gas aus einem Tank ins Freie abgelassen. Ein Hubschrauber maß direkt über dem Abluftkamin eine hohe Strahlung. Als sich die Zahl verbreitete, wurden die Rufe nach einer Evakuierung der Anwohner lauter. Ab jetzt entscheidest du in der Rolle von Gouverneur Thornburgh.`,
      rep: [
        { f: `Strahlenschutzbeauftragter des Bundesstaats`, t: `Die außerhalb des Kraftwerks gemessenen Werte sind viel niedriger als der Wert direkt über dem Kamin.` },
        { f: `NRC-Experte`, t: `Schwangere und kleine Kinder reagieren empfindlicher auf Strahlung. Vorsorglich wäre es gut, wenn sie das Gebiet verlassen.` },
        { f: `NRC-Zentrale`, t: `Auf Grundlage der Messung sollten die Anwohner im Umkreis von 10 Meilen (etwa 16 km) um das Kraftwerk evakuiert werden.`, why: `Dieser Wert wurde direkt über dem Abluftkamin gemessen. Es war nicht die Dosis, die Menschen rund um das Kraftwerk erhalten würden. Die Empfehlung wurde ausgesprochen, ohne genau zu prüfen, was die Zahl bedeutete.` }
      ],
      inv: `Beamte des Bundesstaats haben die tatsächlich rund um das Kraftwerk gemessenen Werte gesammelt. Außerhalb des Kraftwerks sind die Werte viel niedriger. Der Hubschrauber hatte direkt über dem Abluftkamin gemessen.`,
      adv: {
        c: `Schützen wir zuerst die Verwundbarsten. Das sorgt für weit weniger Chaos, als alle umzusiedeln.`,
        a: `Die NRC-Zentrale empfiehlt die Evakuierung. Keine Zeit zu zögern. Wir sollten handeln, bevor es zu spät ist, und das ganze Gebiet räumen.`,
        d: `Die gemessenen Werte rund um das Kraftwerk sind niedrig. Statistisch ist das Risiko von Verkehrsunfällen bei einer Evakuierung größer.`
      },
      flawWhy: `In seiner Eile, „zuvorzukommen“, prüfte Ares nie, wo die Zahl gemessen worden war. Große Menschenmengen auf falscher Grundlage zu bewegen, bedeutet, dass schon die Evakuierung selbst Menschen schaden kann.`,
      opt: [
        { l: `Schwangeren und Kleinkindern im 5-Meilen-Umkreis zum Verlassen raten, im 10-Meilen-Umkreis zum Bleiben im Haus`, d: `Bitte nur die strahlenempfindlichsten Menschen, das Gebiet zu verlassen. Bitte die übrigen Anwohner, im Haus zu bleiben.`,
          ok: `Schulen in der Nähe schlossen, Notunterkünfte wurden geöffnet. Weit mehr Anwohner, als die Empfehlung betraf, verließen das Gebiet von sich aus.`,
          ng: `Die Empfehlung ging hinaus, doch auch Menschen, die sie nicht betraf, verließen auf einmal die Stadt. Die Straßen verstopften, und Angst breitete sich aus.` },
        { l: `Evakuierung im 10-Meilen-Umkreis anordnen`, d: `Folge der Empfehlung der NRC-Zentrale und räume das gesamte Gebiet auf einmal.`,
          ok: `Die Evakuierung lief. Doch als sich die zugrunde liegende Zahl als Missverständnis herausstellte, war das Vertrauen in den Bundesstaat erschüttert.`,
          ng: `Die Straßen waren verstopft. Einige Menschen erkrankten, als sie aus Krankenhäusern und Pflegeheimen verlegt wurden.`,
          tl: `Eine Evakuierungsanordnung gilt für 10 Meilen. Verkehr und Chaos erschweren die Verlegung von Krankenhäusern und Pflegeheimen.` },
        { l: `Keine Gefahr verkünden, keine Empfehlung geben`, d: `Die gemessenen Werte rund um das Kraftwerk sind niedrig. Abwarten, um keine Angst zu schüren.`,
          ok: `Es gab kein großes Chaos. Doch als über die Freisetzung berichtet wurde, glaubte niemand mehr den Mitteilungen des Bundesstaats.`,
          ng: `Die Nachricht von der Freisetzung verbreitete sich zuerst, und die Anwohner waren wütend über das Schweigen des Bundesstaats.`,
          tl: `Der Bundesstaat gibt keine Empfehlung. Als die Freisetzung später bekannt wird, bricht das Vertrauen zusammen.` }
      ],
      hist: `Gouverneur Thornburgh riet Schwangeren und Kindern im Vorschulalter im Umkreis von 5 Meilen (etwa 8 km) um das Kraftwerk, das Gebiet zu verlassen, und Schulen in der Nähe wurden geschlossen. Die Anwohner im Umkreis von 10 Meilen bat er, im Haus zu bleiben. Die Empfehlung betraf nur eine kleine Gruppe, doch weit über hunderttausend Menschen sollen das Gebiet von sich aus verlassen haben.`,
      lesson: `Bevor du eine Zahl verwendest, prüfe, wo und was gemessen wurde. Eine Entscheidung, die gezielt festlegt, wen sie schützt, kann Menschen besser schützen als eine, die alle umsiedelt.`,
      histTl: `Gouverneur Thornburgh riet Schwangeren und Kindern im Vorschulalter, das Gebiet zu verlassen`
    },
    {
      clock: `31. März (Samstag)`,
      title: `Die Wasserstoffblase`,
      sit: `Oben im Reaktordruckbehälter wurde eine große Wasserstoffblase entdeckt. Sie entstand, als die überhitzten Brennstabhüllen mit Wasser reagierten. Am Nachmittag des ersten Tages verbrannte Wasserstoff im Containment, und der Druck stieg kurzzeitig sprunghaft an. Einige NRC-Experten befürchten, dass die Blase explodieren könnte, wenn sich darin Sauerstoff ansammelt. Die Medien berichten ausführlich über diese Befürchtung, und die Angst rund um das Kraftwerk erreicht ihren Höhepunkt.`,
      rep: [
        { f: `Kraftwerksingenieure`, t: `Wenn wir Druck und Wasserdurchfluss nach und nach anpassen, können wir die Blase verkleinern.` },
        { f: `Externes Forschungslabor`, t: `Es gibt Berechnungen, nach denen sich im Wasser gelöster Wasserstoff mit Sauerstoff verbindet. Dass sich Sauerstoff in der Blase ansammelt, ist daher unwahrscheinlich.` },
        { f: `NRC-Schätzung`, t: `Der Sauerstoff in der Blase nimmt weiter zu. In wenigen Tagen erreicht er eine Konzentration, die explodieren könnte.`, why: `Das Reaktorwasser enthielt große Mengen gelösten Wasserstoffs, und jeder durch Strahlung gebildete Sauerstoff verband sich damit rasch wieder zu Wasser. Sauerstoff konnte sich in der Blase gar nicht ansammeln, und es bestand keine Explosionsgefahr. Innerhalb weniger Tage kam die NRC zum selben Schluss.` }
      ],
      inv: `Du hast mehrere Forschungseinrichtungen die Berechnungen prüfen lassen. Sauerstoff kann sich in der Blase nicht ansammeln. Ihr Fazit: Es besteht so gut wie keine Explosionsgefahr.`,
      adv: {
        c: `Wir sollten die Anwohner in Sicherheit bringen, falls sie doch explodiert.`,
        a: `Wir müssen die Blase sofort loswerden. Je länger wir warten, desto größer die Gefahr.`,
        d: `Laut Schätzung erreicht die Sauerstoffkonzentration in wenigen Tagen den explosiven Bereich. Rational ist es, die Evakuierungsvorbereitungen zu beschleunigen.`
      },
      flawWhy: `Laplaces Schätzung ließ eine grundlegende chemische Tatsache außer Acht: Im Wasser gelöster Wasserstoff verbindet sich mit Sauerstoff. Selbst wenn die Rechnung stimmt, führt eine falsche Annahme zu einem falschen Ergebnis.`,
      opt: [
        { l: `Berechnungen prüfen lassen und Blase schrittweise verkleinern`, d: `Vergleiche Berechnungen mehrerer Einrichtungen. Verkleinere die Blase währenddessen durch schrittweise Druckanpassung. Bündle die Informationen bei einer einzigen Anlaufstelle.`,
          ok: `Das Ergebnis kam: Es bestand keine Explosionsgefahr. Innerhalb weniger Tage war die Blase stark geschrumpft. Am 1. April besuchte Präsident Carter das Kraftwerk.`,
          ng: `Die Blase schrumpfte. Doch bis die Befürchtung ausgeräumt war, schürten Nachrichtenberichte weiter die Angst.` },
        { l: `Explosionsgefahr verkünden und Evakuierung im 20-Meilen-Umkreis vorbereiten`, d: `Geh sicherheitshalber vom schlimmsten Fall aus.`,
          ok: `Die Evakuierungspläne standen bereit. Doch als klar war, dass nie Gefahr bestanden hatte, galt die Verkündung als Fehlalarm.`,
          ng: `Nach der Verkündung setzten sich große Menschenmengen im 20-Meilen-Umkreis auf einmal in Bewegung. Chaos breitete sich aus.`,
          tl: `Die Gefahr einer Wasserstoffexplosion wird verkündet. Eine Massenevakuierung im 20-Meilen-Umkreis beginnt, und Chaos breitet sich aus.` },
        { l: `Druck schnell senken und Blase auf einmal beseitigen`, d: `Bevor die Blase wächst, senke den Druck stark, um sie loszuwerden.`,
          ok: `Die Blase wurde kleiner. Doch der schnelle Druckabfall ließ die Kerntemperatur kurzzeitig steigen.`,
          ng: `Durch den schnellen Druckabfall dehnte sich die Blase aus, und ein Teil des Kerns lag wieder frei.`,
          tl: `Ein schneller Druckabfall lässt die Blase anschwellen, und der Kern liegt wieder frei.` }
      ],
      hist: `Harold Denton von der NRC kam zum Kraftwerk, und die Informationen des Betreibers und der Bundesregierung wurden über eine einzige Anlaufstelle gebündelt. Berechnungen mehrerer Einrichtungen zeigten, dass keine Gefahr einer Explosion der Blase bestand. Innerhalb weniger Tage war die Blase stark geschrumpft. Am 1. April besuchte Präsident Carter das Kraftwerk.`,
      lesson: `Je beängstigender eine Berechnung ist, desto eher solltest du ihre Annahmen von jemand anderem prüfen lassen. Bündle die Informationen bei einer einzigen Anlaufstelle, solange die Prüfung läuft.`,
      histTl: `Die Wasserstoffblase erwies sich als ungefährlich. Präsident Carter besuchte den Ort.`
    }
  ]
};

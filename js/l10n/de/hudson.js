window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: 'Das Wunder vom Hudson',
  sub: '208 Sekunden bis zum Aufsetzen',
  year: 'Januar 2009',
  place: 'Cockpit von US-Airways-Flug 1549',
  role: 'Flugkapitän',
  roleNote: 'An der Stelle von Kapitän Chesley „Sully“ Sullenberger',
  meters: ['Höhen- und Tempo-Reserve', 'Kontrolle über das Flugzeug', 'Überleben von Passagieren und Crew'],
  intro: [
    '15. Januar 2009, 15:25 Uhr. Flughafen LaGuardia, New York.',
    'US-Airways-Flug 1549, ein Airbus A320, ist nach Charlotte in North Carolina gestartet.',
    'Der Kapitän ist Chesley Sullenberger. Der Erste Offizier ist Jeffrey Skiles. An Bord sind 155 Menschen.',
    'Du sitzt auf dem Platz des Kapitäns. In diesem Szenario hast du für jede Entscheidung nur 30 Sekunden.'
  ],
  endings: [
    { title: 'Das Wunder vom Hudson', text: 'Alle 155 Menschen wurden aus dem kalten Fluss gerettet. 208 Sekunden voller Entscheidungen haben jeden einzelnen am Leben gehalten.' },
    { title: 'Überlebt, aber ...', text: 'Viele Menschen wurden gerettet. Aber nicht alle.' },
    { title: 'Das Ende der 208 Sekunden', text: 'Das Flugzeug erreichte nie einen Ort, an dem es sicher niedergehen konnte.' }
  ],
  epilogue: 'In der Geschichte überlebten alle 155 Passagiere und Besatzungsmitglieder von Flug 1549. Vom Triebwerksausfall bis zum Aufsetzen auf dem Wasser vergingen etwa 208 Sekunden. Die US-Verkehrssicherheitsbehörde NTSB schrieb die Rettung aller den Entscheidungen und der Teamarbeit von Kapitän und Erstem Offizier, der Arbeit der Flugbegleiterinnen und der raschen Rettung zu.',
  turns: [
    {
      clock: '15:27:11 Uhr', title: 'Vogelschlag',
      sit: 'Etwa zwei Minuten nach dem Start fliegt die Maschine in etwa 850 m (2.800 ft) Höhe in einen Schwarm Kanadagänse. Nach einem dumpfen Schlag verlieren beide Triebwerke den Schub. Brandgeruch erfüllt die Kabine. Der Erste Offizier Skiles steuert das Flugzeug.',
      rep: [
        { f: 'Triebwerksanzeigen', t: 'Beide Triebwerke drehen rasch herunter. Der Schub ist fast null.' },
        { f: 'Checkliste', t: 'Die Checkliste für den Ausfall beider Triebwerke ist drei Seiten lang. Sie geht davon aus, dass der Ausfall in großer Höhe passiert.' },
        { f: 'Einige Anzeigen', t: 'Die Triebwerke drehen noch. Ein Neustart könnte den Schub zurückbringen.', why: 'Die Triebwerke hatten viele Vögel angesaugt und waren innen beschädigt. Sie drehten sich nur im Fahrtwind. Die Neustartversuche scheiterten.' }
      ],
      inv: 'Du hast Triebwerksgeräusch und Vibration geprüft. Die Triebwerke drehen sich nur im Fahrtwind. Sie erzeugen keinen Schub.',
      adv: {
        c: 'Haltet euch an die Rollenverteilung im Verfahren. Lass ihn weiterfliegen. Du nimmst die Checkliste, Kapitän.',
        a: 'Du hast die beste Sicht auf den Boden, Kapitän. Übernimm jetzt das Steuer.',
        d: 'Den Schub wiederherzustellen löst jedes Problem. Ein Neustart hat oberste Priorität.'
      },
      flawWhy: 'Laplace ging von einer schlüssigen Logik aus: „Kommt der Schub zurück, ist das Problem gelöst.“ Doch er prüfte nie, ob ein Neustart überhaupt möglich war.',
      opt: [
        { l: 'Steuer übernehmen und sofort APU starten', d: '„Mein Flugzeug.“ Starte das Hilfstriebwerk (APU), ohne auf die Checkliste zu warten, um Strom und Flugsteuerung zu sichern. Überlass die Checkliste dem Ersten Offizier.',
          ok: 'Die APU sprang an und sicherte Ersatzstrom und Flugsteuerung. Das Flugzeug ist fest in deiner Hand.',
          ng: 'Die Übergabe kostete einige Sekunden. Doch die Kontrolle über das Flugzeug bleibt erhalten.' },
        { l: 'Ihn fliegen lassen, selbst Checkliste lesen', d: 'Halte dich an die eingeübte Rollenverteilung.',
          ok: 'Das Verfahren lief nach Vorschrift. Doch die lange Checkliste frisst Zeit.',
          ng: 'Mitten in der Checkliste geht immer mehr Höhe verloren.',
          tl: 'Die Rollen bleiben, die Checkliste hat Vorrang. Die Höhenreserve ist dahin' },
        { l: 'Alles auf den Neustart setzen', d: 'Kommt der Schub zurück, kannst du zum Flughafen zurückkehren.',
          ok: 'Der Neustart scheiterte. Doch du bist rasch zur nächsten Entscheidung übergegangen.',
          ng: 'Nach wiederholten Neustartversuchen sank das Flugzeug unter 300 m (1.000 ft).',
          tl: 'Die Crew verbeißt sich in den Neustart und verliert Höhe' }
      ],
      hist: 'Kapitän Sullenberger sagte „Mein Flugzeug“ und übernahm sofort das Steuer. Er startete das Hilfstriebwerk (APU), ohne auf die Checkliste zu warten. Dies wurde später als entscheidend dafür bewertet, dass das Flugzeug steuerbar blieb.',
      lesson: 'Verfahren sind für die Lagen geschrieben, mit denen sie rechnen. Geht es darüber hinaus, musst du zum Zweck des Verfahrens zurückkehren und bereit sein, die Reihenfolge zu ändern.',
      histTl: 'Der Kapitän übernimmt das Steuer und startet sofort die APU'
    },
    {
      clock: '15:28:05 Uhr', title: 'Wo landen?',
      sit: 'Der Fluglotse fragt: „Schafft ihr es zurück nach LaGuardia, Piste 13?“ Du bist in etwa 500 m (1.600 ft) Höhe und sinkst weiter. Unter dir liegen die Hochhäuser Manhattans und der Hudson River. Auf der Seite von New Jersey liegt der Flughafen Teterboro.',
      rep: [
        { f: 'Fluglotse', t: 'LaGuardia, Piste 13, ist verfügbar. Teterboro, Piste 1, ist ebenfalls verfügbar.' },
        { f: 'Blick des Kapitäns', t: 'LaGuardia steigt in der Windschutzscheibe nach oben. Das ist ein Zeichen, dass die Höhe nicht reicht.' },
        { f: 'Flugmanagementsystem', t: 'Bei jetziger Höhe und Geschwindigkeit zeigen die Zahlen, dass ihr es zurück nach LaGuardia schafft.', why: 'In Simulationen nach dem Unfall erreichten Piloten nur dann einen Flughafen, wenn sie im Moment des Triebwerksausfalls umkehrten. Sobald die Zeit zum Erfassen der Lage (etwa 35 Sekunden) hinzukam, scheiterte jeder Versuch.' }
      ],
      inv: 'Du hast geprüft, wie der Flughafen durchs Fenster aussieht. Die Piste steigt in der Windschutzscheibe immer höher. Du wirst es nicht schaffen.',
      adv: {
        c: 'Wir dürfen keinen Absturz in die Stadt riskieren. Im Fluss reißen wir wenigstens keine Menschen am Boden mit.',
        a: 'Eine Piste gibt uns die beste Überlebenschance. Kehren wir um.',
        d: 'Laut Flugmanagementsystem ist eine Rückkehr nach LaGuardia möglich.'
      },
      flawWhy: 'Laplaces Rechnung setzte voraus, dass das Entscheiden keinerlei Zeit kostet. Sie ließ die Dutzende Sekunden aus, die ein Mensch braucht, um die Lage zu erfassen.',
      opt: [
        { l: 'Nach LaGuardia zurückkehren', d: 'Auf einer Piste kannst du am sichersten zum Stehen kommen.',
          ok: 'Du bist ohne jede Reserve gerade noch auf das Ende der Piste geglitten. Ein Wunder.',
          ng: 'Die Höhe reicht nicht. Vor der Piste liegen Häuser und eine Schnellstraße.',
          tl: 'Die Rückkehr nach LaGuardia wird versucht. Vor dem Ziel, über der Stadt, geht die Höhe aus' },
        { l: 'Kurs auf Teterboro', d: 'Dreh zum Flughafen auf der Seite von New Jersey ab.',
          ok: 'Wie durch ein Wunder hast du die Piste erreicht.',
          ng: 'Bis nach Teterboro erstrecken sich Wohngebiete. Die Höhe reicht nicht.',
          tl: 'Das Flugzeug nimmt Kurs auf Teterboro, und über Wohnhäusern geht die Höhe aus' },
        { l: 'Auf dem Hudson notwassern', d: '„Wir gehen in den Hudson.“ Statt auf eine unerreichbare Piste zu setzen, wähle einen Ort, an dem du sicher landen kannst.',
          ok: 'Du hast die Nase nach Süden gedreht. Vor dir breitet sich der graue Hudson River aus.',
          ng: 'Du hast dich für das Wasser entschieden, doch die Höhe über dem Fluss ist schwer zu schätzen.' }
      ],
      hist: 'Der Kapitän meldete dem Lotsen „Wir schaffen es nicht“ und sagte: „Wir gehen in den Hudson.“ In Simulationen für die NTSB-Untersuchung erreichten Piloten nur dann einen Flughafen, wenn sie im Moment des Triebwerksausfalls umkehrten. Sobald etwa 35 Sekunden für die Entscheidungsfindung hinzukamen, scheiterte jeder Versuch.',
      lesson: 'Was auf dem Papier möglich ist, braucht in Wirklichkeit noch die Reaktionszeit eines Menschen. Unterscheide „Erfolg unter Idealbedingungen“ von „Erfolg unter den Bedingungen, in denen ich jetzt stecke“.',
      histTl: '„Wir gehen in den Hudson“'
    },
    {
      clock: '15:29 Uhr', title: 'Ein Wort an die Kabine',
      sit: 'Noch etwa 90 Sekunden bis zum Aufsetzen. Die Passagiere wissen nicht, was passiert. Die Flugbegleiterinnen warten auf die Anweisung des Kapitäns. Für Worte bleibt sehr wenig Zeit.',
      rep: [
        { f: 'Erster Offizier', t: 'Für die Notwasserungs-Checkliste reicht die Zeit nicht.' },
        { f: 'Flugbegleiterinnen', t: 'Wir können die Schutzhaltung in der kurzen Form ansagen, die wir trainiert haben.' },
        { f: 'Stimme im Kopf', t: 'Wenn du alles genau erklärst, beruhigen sich die Passagiere.', why: 'Unter extremem Stress kommen lange Erklärungen nicht an. Kurze, konkrete Befehle bewegen Passagiere und Crew weit zuverlässiger.' }
      ],
      inv: 'Du hast dir das Training der Flugbegleiterinnen ins Gedächtnis gerufen. Ein einziger Befehl genügt, damit sie die Passagiere in die Schutzhaltung bringen.',
      adv: {
        c: 'Die Passagiere haben ein Recht auf Information. Erkläre die Lage sorgfältig und beruhige sie.',
        a: 'Jede Sekunde gehört dem Fliegen. Spar dir die Durchsage.',
        d: 'Ein eingeübter Befehl erzielt mit den wenigsten Worten die größte Wirkung.'
      },
      flawWhy: 'Minervas Sorge ist berechtigt. Doch in einer Extremlage kommt eine lange Erklärung nicht an und nimmt Zeit vom Fliegen.',
      opt: [
        { l: 'Nur „Auf Aufprall vorbereiten“ sagen', d: '„Hier spricht der Kapitän. Auf Aufprall vorbereiten.“ Sag nichts weiter.',
          ok: 'Die Flugbegleiterinnen wiederholen den Befehl im Chor: „Köpfe runter! Unten bleiben!“',
          ng: 'Einige Passagiere gerieten in Panik, nahmen aber die Haltung ein, als die Crew die Befehle rief.' },
        { l: 'Die Lage ausführlich erklären', d: 'Sag ihnen, dass die Triebwerke ausgefallen sind und du im Fluss landen wirst.',
          ok: 'Die Passagiere verstanden. Doch während du sprachst, ließ deine Konzentration aufs Fliegen nach.',
          ng: 'Die Erklärung geriet lang, und der Austausch mit dem Ersten Offizier riss ab.',
          tl: 'Eine Durchsage erklärt die Lage, und die Konzentration aufs Fliegen lässt nach' },
        { l: 'Nichts sagen und nur fliegen', d: 'Nutze jede Sekunde zum Fliegen.',
          ok: 'Die Flugbegleiterinnen spürten, dass etwas nicht stimmte, und brachten die Passagiere von sich aus in Position.',
          ng: 'Die meisten Passagiere werden den Aufprall ungeschützt erleben.',
          tl: 'Keine Durchsage. Die meisten Passagiere sind nicht auf den Aufprall vorbereitet' }
      ],
      hist: 'Der Kapitän sagte nur: „Hier spricht der Kapitän. Auf Aufprall vorbereiten.“ Die Flugbegleiterinnen begannen sofort zu wiederholen: „Köpfe runter, unten bleiben.“',
      lesson: 'In einer Extremlage: Halte Botschaften kurz, konkret und direkt an eine Handlung gebunden.',
      histTl: '„Hier spricht der Kapitän. Auf Aufprall vorbereiten.“'
    },
    {
      clock: '15:30 Uhr', title: 'Fluglage beim Wassern',
      sit: 'Der Fluss rast näher. Du musst Geschwindigkeit und Fluglage festlegen. Zu schnell, und das Flugzeug zerbricht. Zu langsam, und es gerät in den Strömungsabriss und stürzt. Sind die Flügel geneigt, taucht einer zuerst ins Wasser, und das Flugzeug überschlägt sich.',
      rep: [
        { f: 'Erster Offizier', t: 'Die Klappen sind ausgefahren. Ich rufe die Geschwindigkeit aus.' },
        { f: 'Trainingsunterlagen', t: 'Es gibt fast keine Fälle, in denen ein Verkehrsflugzeug erfolgreich notgewassert hat.' },
        { f: 'Bauchgefühl', t: 'Drück die Nase nach unten, um Fahrt aufzunehmen, dann liegt die Maschine stabiler.', why: 'Mit tiefer Nase aufzusetzen kann die Nase ins Wasser bohren und das Flugzeug zerreißen. Ideal war: Flügel waagerecht, Nase leicht oben, mit der geringsten Geschwindigkeit, die einen Strömungsabriss vermeidet.' }
      ],
      inv: 'Du hast die Geschwindigkeit und Fluglage geprüft, die der Erste Offizier ausruft. Bis zum Strömungsabriss bleibt noch etwas Reserve.',
      adv: {
        c: 'Flügel waagerecht. Nase etwas hoch, und so langsam wie möglich.',
        a: 'Vor allem müssen wir einen Strömungsabriss vermeiden. Halte die Geschwindigkeit.',
        d: 'Waagerechte Lage bei minimaler Geschwindigkeit hält den Schaden beim Aufsetzen am geringsten.'
      },
      flawWhy: '',
      opt: [
        { l: 'Flügel gerade, Nase leicht hoch, langsam', d: 'Setze waagerecht und so langsam auf, wie es ohne Strömungsabriss geht.',
          ok: 'Um 15:31 Uhr glitt das Flugzeug auf das Wasser. Es blieb in einem Stück und schwimmt.',
          ng: 'Der Aufprall beschädigte das Heck, und Wasser begann einzudringen. Trotzdem schwimmt die Maschine.' },
        { l: 'Nase senken und Geschwindigkeit halten', d: 'Mach das Vermeiden eines Strömungsabrisses zur obersten Priorität.',
          ok: 'Das Flugzeug schlug mit heftigem Ruck auf. Es ist schwer beschädigt, aber es schwimmt.',
          ng: 'Die Nase bohrte sich ins Wasser, und der Bug wurde schwer zertrümmert.',
          tl: 'Das Flugzeug trifft zu schnell auf und wird schwer beschädigt' },
        { l: 'Einen Flügel zuerst eintauchen und bremsen', d: 'Nutze den Widerstand des Flügels, um Fahrt abzubauen.',
          ok: 'Das Flugzeug drehte sich heftig, blieb aber wie durch ein Wunder schwimmfähig.',
          ng: 'Als ein Flügel das Wasser erfasste, überschlug sich das Flugzeug und zerbrach.',
          tl: 'Ein Flügel trifft zuerst aufs Wasser, und das Flugzeug überschlägt sich' }
      ],
      hist: 'Der Kapitän hielt die Flügel waagerecht, hob die Nase leicht an und setzte mit der niedrigsten Geschwindigkeit auf, die einen Strömungsabriss vermied. Es war 15:31 Uhr, etwa 208 Sekunden nach dem Triebwerksausfall.',
      lesson: 'Ziehen zwei Gefahren (Strömungsabriss und Aufprall) in entgegengesetzte Richtungen, minimiere nicht nur eine. Suche den einen Punkt, an dem beide in Grenzen bleiben.',
      histTl: 'Aufsetzen auf dem Hudson River'
    },
    {
      clock: '15:31 Uhr', title: 'Wassereinbruch',
      sit: 'Das Flugzeug schwimmt. Doch im Heck dringt Wasser ein. Der Hudson ist im Winter etwa 2 °C (36 °F) kalt, und die Luft liegt unter dem Gefrierpunkt. Du siehst eine Pendlerfähre auf dich zukommen.',
      rep: [
        { f: 'Flugbegleiterinnen', t: 'Die Evakuierung läuft über die vorderen Türen und die Notausgänge über den Tragflächen.' },
        { f: 'Hinterer Kabinenteil', t: 'An den hinteren Türen dringt Wasser ein.' },
        { f: 'Ein Passagier', t: 'Wenn wir die hinteren Türen öffnen, kommen alle schneller raus.', why: 'Die hinteren Türen lagen nahe an der Wasserlinie. Sie zu öffnen hätte eine Flut hereingelassen. Tatsächlich wurde eine hintere Tür teilweise geöffnet, und das Wasser drang schneller ein.' }
      ],
      inv: 'Du hast den hinteren Kabinenteil geprüft. Die Unterkante der hinteren Türen liegt nahe an der Wasserlinie. Werden sie geöffnet, läuft die Kabine rasch voll.',
      adv: {
        c: 'Dafür zu sorgen, dass alle draußen sind, ist die Verantwortung des Kapitäns.',
        a: 'Mehr Ausgänge bedeuten eine schnellere Evakuierung. Öffnet sie alle.',
        d: 'Die Rettungsboote zu lenken erhöht die Überlebenschance insgesamt am meisten. Der Kapitän gehört nach draußen.'
      },
      flawWhy: 'Ares berechnete die Evakuierungszeit nur nach der Zahl der Ausgänge. Er übersah, dass die hinteren Türen nahe an der Wasserlinie lagen und ihr Öffnen den Wassereinbruch beschleunigt hätte.',
      opt: [
        { l: 'Vorn und über Flügel raus, zuletzt prüfen', d: 'Lass die hinteren Türen zu. Überzeuge dich selbst, dass alle draußen sind, und verlasse dann als Letzter das Flugzeug.',
          ok: 'Der Kapitän ging zweimal durch die überflutete Kabine, um sicherzugehen, dass niemand zurückgeblieben war, und verließ dann als Letzter die Maschine. Alle 155 Passagiere und Besatzungsmitglieder wurden gerettet.',
          ng: 'Einige Menschen erlitten eine Unterkühlung. Doch alle wurden gerettet.' },
        { l: 'Zuerst raus und die Boote lenken', d: 'Übernimm von außen die Leitung der ganzen Szene.',
          ok: 'Die Rettung lief glatt. Doch niemand prüfte am Ende, ob alle draußen waren.',
          ng: 'Ein Passagier, der sich nicht bewegen konnte, blieb hinten in der Kabine zurück.',
          tl: 'Der Kapitän geht zuerst, und niemand prüft die Kabine ein letztes Mal' },
        { l: 'Auch hintere Türen auf, alle schnell raus', d: 'Mehr Ausgänge, damit alle auch nur eine Sekunde früher draußen sind.',
          ok: 'Die Evakuierung ging schneller, der Wassereinbruch aber auch.',
          ng: 'Wasser schoss durch die hinteren Türen, und der hintere Kabinenteil lief bis zur Brusthöhe voll.',
          tl: 'Die hinteren Türen werden geöffnet, und die Kabine läuft rasch voll' }
      ],
      hist: 'Der Kapitän ließ die Menschen über die vorderen Türen und die Tragflächen evakuieren. Er ging zweimal durch die überflutete Kabine, um sicherzugehen, dass niemand zurückgeblieben war, und verließ dann als Letzter die Maschine. Ein Passagier öffnete teilweise eine hintere Tür, was den Wassereinbruch beschleunigte. Pendlerfähren und andere Boote eilten nacheinander herbei, und alle 155 Menschen wurden gerettet.',
      lesson: 'Lass im letzten Schritt einer Krise nicht nach. Deine Verantwortung dauert, bis du dich vergewissert hast, dass alle in Sicherheit sind.',
      histTl: 'Alle 155 gerettet. „Das Wunder vom Hudson“'
    }
  ]
};

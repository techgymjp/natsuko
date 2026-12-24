window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Die Tylenol-Vergiftungen`,
  sub: `Die Entscheidung über 31 Millionen Flaschen`,
  year: `September bis November 1982`,
  place: `Zentrale von Johnson & Johnson, New Brunswick, New Jersey`,
  role: `Vorstandschef von Johnson & Johnson`,
  roleNote: `An der Stelle von James Burke`,
  meters: [`Sicherheit der Verbraucher`, `Vertrauen der Öffentlichkeit`, `Überleben der Firma`],
  intro: [
    `1982. Das Schmerzmittel Tylenol ist eines der meistgebrauchten Medikamente in amerikanischen Haushalten.`,
    `Es hält mehr als ein Drittel seines Marktes und ist eine Säule der Gewinne des Konzerns.`,
    `Die Firma hat ein Dokument namens „Our Credo“, verfasst von einem Mitglied der Gründerfamilie. Als erste Verantwortung nennt es die gegenüber den Menschen, die ihre Produkte verwenden.`,
    `Du bist der Vorstandschef. Soeben ist eine unglaubliche Nachricht aus dem Raum Chicago eingetroffen.`
  ],
  endings: [
    { title: `Vertrauen zurückgewonnen`, text: `Tylenol kehrte in die Regale zurück, und die Kunden kamen wieder. Wie du die Krise gemeistert hast, hat das Vertrauen der Öffentlichkeit in die Firma vertieft.` },
    { title: `Ein beschädigter Name`, text: `Die Firma hat überlebt. Doch die Verbraucher haben lange nicht vergessen, wie du gezögert hast.` },
    { title: `Das Vertrauen bricht zusammen`, text: `Der Name Tylenol blieb mit Gift verbunden, bis er verschwand.` }
  ],
  epilogue: `In der Geschichte starben ab Ende September 1982 innerhalb weniger Tage sieben Menschen im Raum Chicago, nachdem sie mit Zyanid versetzte Tylenol-Kapseln eingenommen hatten. Die Firma rief landesweit etwa 31 Millionen Flaschen zurück, zu Kosten von berichteten rund 100 Millionen Dollar. Im November brachte sie Tylenol in einer neuen Verpackung mit drei Versiegelungen wieder auf den Markt, und der Marktanteil erholte sich binnen etwa eines Jahres kräftig. Der Fall machte manipulationssichere Verpackungen zum Branchenstandard, und es folgte ein Bundesgesetz gegen Produktmanipulation. Als 1986 ein weiterer Manipulationsfall auftrat, stellte die Firma den Verkauf von Kapseln ganz ein. Wer für die Vergiftungen von 1982 verantwortlich ist, wurde nie ermittelt.`,
  turns: [
    {
      clock: `30. September 1982`,
      title: `Die erste Meldung`,
      sit: `In den letzten rund zwei Tagen sind mehrere Menschen in der Nähe von Chicago plötzlich gestorben. Darunter sind ein 12-jähriges Mädchen und drei Mitglieder einer Familie. Die Behörden, die den Todesfällen nachgehen, haben bemerkt, dass alle Opfer Tylenol-Kapseln in extra starker Dosierung eingenommen hatten. In den Kapseln soll Zyanid gefunden worden sein. Die Reporter rufen unablässig an.`,
      rep: [
        { f: `Pressestelle`, t: `Die betreffenden Kapseln stammen offenbar aus derselben Chargennummer. Fernsehsender im ganzen Land haben begonnen, darüber zu berichten.` },
        { f: `Vertrieb`, t: `Es steht nicht fest, dass Tylenol diese Todesfälle verursacht hat. Wahrscheinlich ist es nur Zufall. Wenn wir Lärm darum machen, schadet das nur dem Absatz.`, why: `In den Flaschen bei den Opfern waren Kapseln mit Zyanid gefunden worden. Das noch als Zufall zu erklären, war viel zu spät.` },
        { f: `Medizinische Abteilung`, t: `Schon eine kleine Menge Zyanid kann innerhalb von Minuten töten. Wenn Menschen jetzt aus den Flaschen zu Hause nehmen, werden noch mehr sterben.` }
      ],
      inv: `Du hast direkt bei den Behörden in Chicago nachgefragt. In den Flaschen, aus denen die Opfer genommen hatten, wurden Kapseln mit Zyanid gefunden. Das ist kein Zufall.`,
      adv: {
        c: `Auch wenn wir die Ursache nicht kennen: Menschen sterben. Sag zuerst allen, sie sollen es nicht mehr einnehmen, und ruf diese Charge zurück.`,
        a: `Handeln wir als Erste. Wenn die Firma selbst warnt, bestimmen wir, wie die Geschichte erzählt wird.`,
        d: `Dieses Medikament verkauft sich zig Millionen Mal im Jahr. Statistisch könnte eine Handvoll Todesfälle leicht Zufall sein. Wir sollten warten, bis die Fakten feststehen.`
      },
      flawWhy: `Laplace berechnete die Wahrscheinlichkeit aus den Gesamtverkäufen. Außen vor blieb, was diesen Fall besonders machte: Die Opfer hatten im selben Gebiet dasselbe Produkt genommen.`,
      opt: [
        { l: `Warnung herausgeben und Charge zurückrufen`, d: `Bilde einen Krisenstab. Fordere die Verbraucher auf, das Mittel nicht mehr zu nehmen, ruf die betroffene Charge zurück und stoppe die Fernsehwerbung.`,
          ok: `Die Firma gab selbst eine Warnung heraus und richtete eine Telefonleitung für Fragen ein. Die Presse berichtete, dass die Firma nichts verberge.`,
          ng: `Die Warnung ging hinaus, doch die Informationen waren verworren, und in vielen Orten gerieten die Geschäfte in Unordnung.` },
        { l: `Schweigen, bis die Fakten feststehen`, d: `Warte die amtliche Untersuchung ab und antworte bis dahin nur „wird untersucht“.`,
          ok: `Die Untersuchung kam voran. Doch die Flaschen blieben die ganze Zeit in den Schränken der Menschen.`,
          ng: `Das Schweigen wurde als Zeichen gedeutet, dass die Firma etwas verbirgt. Die Verbraucher blieben verängstigt, und Gerüchte verbreiteten sich.`,
          tl: `Die Firma schweigt, und die Flaschen in den Haushalten werden nicht zurückgerufen.` },
        { l: `Erklären, „am Produkt sei nichts auszusetzen“`, d: `Betone, dass die Qualitätskontrolle in den Werken tadellos ist, und begrenze den Absatzschaden.`,
          ok: `Der Absatz hielt sich eine Weile. Doch spätere Berichte kritisierten die Erklärung als voreilig.`,
          ng: `Kurz nach der Erklärung wurde ein neues Opfer gemeldet. Das Wort der Firma verlor jede Glaubwürdigkeit.`,
          tl: `Die Firma erklärt das Produkt für sicher. Gleich darauf wird ein neues Opfer gemeldet.` }
      ],
      hist: `Burke richtete im Unternehmen einen Krisenstab ein. Die Firma forderte die Verbraucher auf, das Mittel nicht mehr zu nehmen, rief die betroffene Charge zurück und stoppte die Tylenol-Werbung. Außerdem beantwortete sie Fragen von Presse und Behörden.`,
      lesson: `Wenn du die Ursache noch nicht kennst, versperre zuerst die Wege, auf denen sich der Schaden ausbreiten kann. Manche Lagen erlauben nicht, erst zu bestätigen und dann zu handeln.`,
      histTl: `Gab eine Warnung heraus, rief die Charge zurück und stoppte die Werbung`
    },
    {
      clock: `Anfang Oktober 1982`,
      title: `Im Werk oder im Laden?`,
      sit: `Die Zahl der Toten ist auf sieben gestiegen. Alle Flaschen mit vergifteten Kapseln wurden in Geschäften rund um Chicago verkauft. Die größte Frage ist, wo das Gift hineingelangte. Geschah es in einem Werk, sind Flaschen im ganzen Land gefährlich. Geschah es erst, nachdem die Flaschen in den Läden angekommen waren, hat jemand sie gekauft, Gift hineingetan und sie wieder ins Regal gestellt. Eine Pressekonferenz steht bevor.`,
      rep: [
        { f: `Produktion`, t: `Unter den vergifteten Flaschen sind welche aus zwei verschiedenen Werken, eines in Pennsylvania und eines in Texas.` },
        { f: `Werksleiter`, t: `In unseren Werken gibt es überhaupt kein Zyanid. Auf der Pressekonferenz können Sie klar erklären, dass das Gift außerhalb des Werks hineinkam.`, why: `Tatsächlich wurde im Qualitätskontrolllabor des Werks eine kleine Menge Zyanid verwendet. Es wurde von der Produktion ferngehalten, doch die Behauptung „überhaupt kein Zyanid“ war falsch, und die Firma musste sie später korrigieren.` },
        { f: `Externer Anwalt`, t: `Vermeiden Sie alles, was als Eingeständnis einer Verantwortung der Firma gelten könnte. Es drohen Klagen.` }
      ],
      inv: `Du hast die Lagerbücher des Werks Posten für Posten prüfen lassen. Das Qualitätskontrolllabor hatte eine kleine Menge Zyanid für Tests. Es wurde getrennt vom Produktionsbereich aufbewahrt.`,
      adv: {
        c: `Sag nur, was wir wissen, und berichtige jeden Fehler selbst. Wird auch nur eine Lüge entdeckt, wird jedes unserer Worte angezweifelt.`,
        a: `Der Werksleiter sagt, da ist gar nichts. Erkläre entschieden, dass das Werk nichts damit zu tun hat, und schütze den Namen der Firma.`,
        d: `Um das Klagerisiko zu minimieren, ist es vernünftig, weniger zu sagen. Wir sollten schweigen, bis die Untersuchung abgeschlossen ist.`
      },
      flawWhy: `Ares wollte die Worte des Werksleiters ungeprüft verwenden. Wäre „gar nichts“ falsch, würde auch jede andere Aussage der Firma angezweifelt.`,
      opt: [
        { l: `Erklären, das Werk habe nichts damit zu tun`, d: `Erkläre auf der Pressekonferenz kategorisch: „In unseren Werken gibt es überhaupt kein Zyanid. Das Gift kam von außen hinein.“`,
          ok: `Die Pressekonferenz wirkte entschlossen. Doch die Reporter wollen das Werk selbst von innen sehen.`,
          ng: `Wenige Tage später wurde berichtet, dass das Werkslabor Zyanid hatte. Der Firma wurde Lüge vorgeworfen.`,
          tl: `Die Firma erklärt, in ihren Werken gebe es kein Zyanid. Später enthüllen Berichte, dass es in einem Labor lagerte.` },
        { l: `Fakten offenlegen und Fehler selbst berichtigen`, d: `Öffne die Werke für die Ermittler. Erkläre, dass Produkte aus zwei Werken betroffen sind, und gib das Zyanid im Labor selbst bekannt.`,
          ok: `Die Produkte stammten aus verschiedenen Werken, und die Opfer gab es nur im Raum Chicago. Die Ermittlungen neigten dazu, dass jemand die Flaschen erst in den Läden manipuliert hatte. Die Presse lobte die Offenheit der Firma.`,
          ng: `Die Meldung vom Labor weckte zeitweise Verdacht. Doch weil die Firma sie selbst bekannt gab, wurde daraus kein tiefes Misstrauen.` },
        { l: `Schweigen, bis die Ergebnisse vorliegen`, d: `Bereite dich auf Klagen vor und halte Pressekonferenzen auf ein Minimum.`,
          ok: `Rechtliche Fehltritte gab es keine. Doch die Presse begann zu berichten, von der Firma sei nichts zu sehen.`,
          ng: `Während des Schweigens verbreitete sich das Gerücht, das Werk selbst sei schuld.`,
          tl: `Die Firma meidet die Presse, und ein Gerücht über einen Unfall im Werk verbreitet sich.` }
      ],
      hist: `Die Firma kooperierte mit den Ermittlern. Die vergifteten Flaschen waren in verschiedenen Werken hergestellt worden, und die Opfer konzentrierten sich rund um Chicago. Das sprach dafür, dass jemand die Flaschen nach der Ankunft in den Läden manipuliert hatte. Berichten zufolge korrigierte die Firma ihre erste Aussage und gab selbst bekannt, dass ein Werkslabor eine kleine Menge Zyanid hatte.`,
      lesson: `Mitten in einer Krise gewinnt Genauigkeit mehr Vertrauen als Schnelligkeit. Wenn du einen Fehler findest, berichtige ihn selbst, bevor jemand anderes darauf hinweist.`,
      histTl: `Öffnete die Werke für Ermittler und berichtigte den eigenen Fehler`
    },
    {
      clock: `5. Oktober 1982`,
      title: `Ein landesweiter Rückruf`,
      sit: `Die Manipulation geschah höchstwahrscheinlich in den Läden. Alle Opfer waren im Raum Chicago. Doch in Kalifornien wurde eine offenbar nachgeahmte Manipulation an Tylenol gemeldet. Die Kapseln aus jedem Geschäft des Landes zu nehmen, hieße etwa 31 Millionen Flaschen und Kosten in der Größenordnung von 100 Millionen Dollar. Manche Behördenvertreter sollen einem landesweiten Rückruf skeptisch gegenübergestanden haben, weil der Giftmörder sich dann als Sieger fühlen würde.`,
      rep: [
        { f: `Finanzabteilung`, t: `Ein landesweiter Rückruf würde ein großes Loch in den Jahresgewinn reißen. Beschränken wir ihn auf eine Region, wäre der Verlust nur ein Bruchteil davon.` },
        { f: `Behördenkontakt`, t: `Ein landesweiter Rückruf ist überzogen. Dass dasselbe außerhalb Chicagos geschieht, ist so gut wie ausgeschlossen.`, why: `Ein offenbarer Nachahmerfall war bereits außerhalb Chicagos gemeldet worden. Sobald die Methode aus den Nachrichten bekannt war, konnte es in jedem Laden geschehen.` },
        { f: `Verbraucherhotline`, t: `Aus dem ganzen Land strömen Anrufe ein, ob die Flaschen zu Hause sicher sind. Viele wollen ihre Kapseln gegen Tabletten tauschen.` }
      ],
      inv: `Du hast Berichte aus dem ganzen Land sammeln lassen. Der Fall in Kalifornien ist offenbar eine Nachahmung, und die Methode ist durch die Nachrichten weithin bekannt. Es gibt keine Grundlage zu sagen, Orte außerhalb Chicagos seien sicher.`,
      adv: {
        c: `Auch die Behörden sind vorsichtig. Rufen wir nur im Raum Chicago zurück, wo die Opfer waren, und warnen wir anderswo weiter.`,
        a: `Ruf landesweit zurück und versprich, Kapseln gegen Tabletten zu tauschen. Eine halbe Maßnahme kostet uns noch mehr Vertrauen.`,
        d: `Alle Opfer waren im Raum Chicago. Nach Kosten und Nutzen ist ein regionaler Rückruf optimal.`
      },
      flawWhy: `Minerva hielt es für die vorsichtige Wahl, der Zurückhaltung der Behörden zu folgen. Da Nachahmer auftauchten, waren die Flaschen in den Haushalten nun die größte Gefahr.`,
      opt: [
        { l: `Die Kapseln landesweit zurückrufen`, d: `Nimm die Tylenol-Kapseln aus jedem Laden des Landes. Bitte die Menschen, die Kapseln zu Hause kostenlos gegen Tabletten zu tauschen.`,
          ok: `Etwa 31 Millionen Flaschen wurden zurückgerufen. Der Verlust war gewaltig, doch man sah, dass die Firma die Verbraucher an die erste Stelle setzte.`,
          ng: `Der Rückruf kostete mehr als erwartet, und der Aktienkurs fiel. Trotzdem blieben die Verbraucher geschützt.` },
        { l: `Nur im Raum Chicago zurückrufen`, d: `Nimm das Produkt aus den Läden der betroffenen Region und warne anderswo weiter.`,
          ok: `Der Verlust blieb begrenzt. Doch Verbraucher in anderen Regionen mustern die Flaschen in ihren Läden mit Sorge.`,
          ng: `In einem anderen Bundesstaat wurde eine Manipulation entdeckt. Die Firma wurde scharf gefragt, warum sie nicht landesweit zurückgerufen habe.`,
          tl: `Der Rückruf bleibt auf den Raum Chicago beschränkt. In einem anderen Bundesstaat wird eine Manipulation entdeckt.` },
        { l: `Kein Rückruf, nur Warnungen und Kontrollen`, d: `Verschärfe die Kontrollen in den Läden und rate den Verbrauchern, ihre Flaschen genau anzusehen.`,
          ok: `Zum Glück gab es keine neuen Opfer. Doch die Haltung der Firma wurde heftig kritisiert.`,
          ng: `Eine Flasche schlüpfte durch die Ladenkontrollen, und es kam zu neuem Schaden.`,
          tl: `Kein Rückruf, nur Ladenkontrollen. Es kommt zu neuem Schaden.` }
      ],
      hist: `Um den 5. Oktober beschloss die Firma, die Tylenol-Kapseln landesweit zurückzurufen. Der Rückruf soll etwa 31 Millionen Flaschen umfasst und rund 100 Millionen Dollar gekostet haben. Die Firma bat die Menschen, die Kapseln zu Hause gegen Tabletten zu tauschen.`,
      lesson: `Wenn du Leben gegen Kosten abwägst, vergleiche, was du im schlimmsten Fall verlieren würdest. In einer Krise, in der Nachahmer auftreten können, ist nicht nur das Gebiet mit Schäden gefährdet.`,
      histTl: `Rief landesweit etwa 31 Millionen Flaschen Kapseln zurück`
    },
    {
      clock: `Mitte Oktober 1982`,
      title: `Die Marke aufgeben?`,
      sit: `Der Rückruf ist abgeschlossen. Doch der Marktanteil von Tylenol soll von mehr als einem Drittel auf unter 10 Prozent gefallen sein. Viele in der Werbebranche sagen, der Name werde sich nie wieder verkaufen. Fängst du mit einem neuen Namen an oder kehrst du als Tylenol zurück? Der Giftmörder ist nicht gefasst.`,
      rep: [
        { f: `Werbeagentur`, t: `Ein Name, der mit Gift verbunden ist, erholt sich nie. Ihr solltet mit einem neuen Namen von vorn beginnen.`, why: `Die Untersuchungen der Firma zeigten, dass viele Verbraucher ihr keine Schuld gaben, und viele sagten, sie kämen zurück, sobald das Produkt sicher sei. Tatsächlich gewann Tylenol ohne Namensänderung einen großen Teil seines Anteils zurück.` },
        { f: `Marktforschung`, t: `Die meisten Verbraucher sehen die Firma als Opfer. Viele sagen, sie kommen zurück, sobald die Sicherheit bewiesen ist.` },
        { f: `Pressestelle`, t: `Die Nachrichtensendungen im Fernsehen bitten den Vorstandschef persönlich um einen Auftritt.` }
      ],
      inv: `Du hast dir die Marktforschung genau angesehen. Viele frühere Kunden sagen, sie würden wieder kaufen, sobald die Verpackung sicher ist.`,
      adv: {
        c: `Den Namen zu behalten zeigt, dass wir nicht davonlaufen. Du solltest selbst öffentlich auftreten und erklären.`,
        a: `Geben wir den Namen jetzt auf, hat der Giftmörder gewonnen. Holen wir ihn frontal zurück.`,
        d: `Die Beliebtheit der Marke ist stark gefallen. Frühere Daten zeigen, dass sich ein neuer Name schneller erholt.`
      },
      flawWhy: `Laplace sah nur den Rückgang der Beliebtheit. Außen vor blieben die Untersuchungen, wonach die Verbraucher die Firma als Opfer sahen, nicht als Täter.`,
      opt: [
        { l: `Den Namen Tylenol behalten und öffentlich reden`, d: `Geh selbst ins Fernsehen und erkläre, was geschah und wie die Firma reagiert hat. Behalte den Namen und versprich, dass er in sicherer Form zurückkehrt.`,
          ok: `Burke trat in Nachrichtensendungen auf und sprach offen. Unter den Verbrauchern wuchs das Gefühl, auf die Rückkehr von Tylenol zu warten.`,
          ng: `Die Auftritte kamen gut an, doch der Absatz kehrte nicht sofort zurück.` },
        { l: `Mit neuem Namen von vorn beginnen`, d: `Gib einen Namen auf, der an Gift erinnert.`,
          ok: `Der neue Name wurde ohne Verwirrung angenommen. Doch viele Stammkunden wanderten ab.`,
          ng: `Niemand kannte den neuen Namen, und zurück blieb nur der Eindruck, die Firma habe sich umbenannt, um davonzulaufen.`,
          tl: `Der Name Tylenol wird zugunsten einer neuen Marke aufgegeben.` },
        { l: `Abtauchen, bis sich die Aufregung legt`, d: `Warte, bis sich die Presse beruhigt, und kehre mit der Zeit still zurück.`,
          ok: `Die Aufregung legte sich. Doch konkurrierende Schmerzmittel hatten die Regale gefüllt.`,
          ng: `Während die Firma schwieg, nahmen ihr die Konkurrenten die Tylenol-Kunden ab.`,
          tl: `Die Firma schweigt, und konkurrierende Schmerzmittel erobern die Regale.` }
      ],
      hist: `Burke gab den Namen Tylenol nicht auf. In Nachrichtensendungen und anderswo erklärte Burke, wie die Firma reagiert hatte. Auch die firmeneigene Forschung zeigte, dass viele Verbraucher zurückkehren würden, sobald die Sicherheit bewiesen war.`,
      lesson: `„Alle sagen das“ ist nicht dasselbe wie das, was die Daten zeigen. Prüfe vor deiner Entscheidung, was die Kunden selbst sagen.`,
      histTl: `Behielt den Namen Tylenol. Der Vorstandschef erklärte sich selbst im Fernsehen.`
    },
    {
      clock: `November 1982`,
      title: `Die Rückkehr`,
      sit: `Es ist Zeit, Tylenol wieder in die Läden zu bringen. Die Frage ist, ob du es so zurückbringen kannst, dass dieselbe Methode nie wieder möglich ist. Eine manipulationssichere Verpackung kostet Mühe und Geld. Konkurrierende Schmerzmittel haben in der Zwischenzeit Anteile gewonnen.`,
      rep: [
        { f: `Verpackungsingenieur`, t: `Die Schachtellaschen verkleben, den Flaschenhals mit Kunststoff umschließen und die Öffnung mit Folie versiegeln. Bei drei Versiegelungen hinterlässt jedes Öffnen eine Spur.` },
        { f: `Vertrieb`, t: `Die Verbraucher vergessen den Vorfall schon, auch ohne neue Verpackung. Stellt es sofort in alter Form ins Regal, und der Absatz kommt zurück.`, why: `Die Verbraucher hatten nichts vergessen. Viele sagten, sie würden nur kaufen, wenn sie selbst sehen könnten, dass es sicher ist.` },
        { f: `Behördenvertreter`, t: `Die Arzneimittelbehörde FDA bereitet Vorschriften vor, die manipulationssichere Verpackungen verlangen.` }
      ],
      inv: `Du hast Kunden in Läden befragen lassen. Die meisten erinnern sich an den Vorfall und sagen, sie kaufen nur, wenn an der Verpackung zu erkennen ist, ob sie geöffnet wurde.`,
      adv: {
        c: `Mach Sicherheit zu etwas Sichtbarem. Drei Versiegelungen kosten Geld, aber sie gewinnen Vertrauen am schnellsten zurück.`,
        a: `Die Konkurrenz nimmt uns die Regale weg. Wir sollten so schnell wie möglich in der alten Form zurückkehren.`,
        d: `Wir sollten warten, bis die Vorschriften feststehen. Tragen alle in der Branche dieselben Kosten, ist unser Wettbewerbsnachteil null.`
      },
      flawWhy: `Ares sah nur, wie schnell die Regale zurückzuerobern sind. Außen vor blieb, was die Firma verlieren würde, falls dieselbe Methode erneut angewandt wird.`,
      opt: [
        { l: `Mit dreifach versiegelter Verpackung zurückkehren`, d: `Kehre in manipulationssicherer Verpackung zurück. Verteile Rabattgutscheine und lass den Außendienst Ärzten und Apotheken die Änderungen persönlich erklären.`,
          ok: `Tylenol in neuer Verpackung kehrte in die Läden zurück, und der Anteil erholte sich binnen etwa eines Jahres kräftig. Verpackungen, die ein Öffnen sichtbar machen, wurden bald Branchenstandard.`,
          ng: `Die Verpackung war teuer, und die Erholung brauchte Zeit. Trotzdem kamen die Kunden nach und nach zurück.` },
        { l: `Sofort in der alten Verpackung zurückbringen`, d: `Die Rückeroberung der Regale hat Vorrang.`,
          ok: `Die Regale waren schnell zurückgewonnen. Doch viele Kunden nahmen eine Flasche in die Hand und stellten sie wieder hin.`,
          ng: `Eine offenbar weitere Nachahmertat traf eine Flasche in der alten Verpackung.`,
          tl: `Rückkehr in alter Verpackung. Es kommt zu einer weiteren Nachahmertat.` },
        { l: `Auf die staatlichen Vorschriften warten`, d: `Kehre zurück, sobald es den Branchenstandard gibt, in einer Verpackung, die ihn erfüllt.`,
          ok: `Es kehrte in normgerechter Verpackung zurück. Doch nun lag es nur gleichauf mit der Konkurrenz, und der späte Start schmerzte.`,
          ng: `Während du gewartet hast, sicherten sich die Konkurrenten ihre Anteile, und Tylenols Regalfläche schrumpfte.`,
          tl: `Das Warten auf Vorschriften verzögert die Rückkehr. Konkurrenten gewinnen Marktanteile.` }
      ],
      hist: `Im November 1982 brachte die Firma Tylenol in einer Verpackung mit drei Versiegelungen zurück: verklebte Schachtellaschen, eine Versiegelung um den Flaschenhals und eine Foliensiegelung über der Öffnung. Sie verteilte Rabattgutscheine, und ihr Außendienst besuchte Ärzte und Fachpersonal, um zu erklären. Der Marktanteil soll sich binnen etwa eines Jahres kräftig erholt haben.`,
      lesson: `Um Vertrauen zurückzugewinnen, ist sichtbar gemachte Sicherheit stärker als der Satz „Es ist sicher“.`,
      histTl: `Kehrte in dreifach versiegelter, manipulationssicherer Verpackung zurück`
    }
  ]
};

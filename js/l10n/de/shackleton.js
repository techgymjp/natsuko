window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: "Die Endurance",
  sub: "Alle 28 lebend nach Hause",
  year: "1915–1916",
  place: "Weddell-Meer, Antarktis",
  role: "Expeditionsleiter",
  roleNote: "An der Stelle von Ernest Shackleton",
  meters: ["Moral der Mannschaft", "Proviant und Vorräte", "Körperliche Kraft"],
  intro: [
    "Im August 1914 verließ die Imperial Trans-Antarctic Expedition unter Ernest Shackleton Großbritannien.",
    "Das Ziel: die erste Durchquerung des antarktischen Kontinents.",
    "Doch bevor das Expeditionsschiff Endurance Land erreichen konnte, wurde es im Packeis des Weddell-Meers eingeschlossen.",
    "Du führst 28 Männer. Es gibt keinen Kontakt zur Außenwelt. Niemand kommt zu Hilfe."
  ],
  endings: [
    { title: "Alle Männer zu Hause", text: "Alle 28 Männer kehrten heim. Kein einziger ging verloren. Das Ziel wurde nicht erreicht, doch du hast deine Pflicht als ihr Anführer erfüllt." },
    { title: "Heimgekehrt, aber mit Verlusten", text: "Viele der Männer kamen lebend nach Hause. Doch in jenem gefrorenen Land hast du einen Verlust zurückgelassen, der nie wieder gutzumachen ist." },
    { title: "Weiße Stille", text: "Als das Rettungsschiff endlich eintraf, war kaum noch jemand auf der Insel." }
  ],
  epilogue: "In der Geschichte kamen alle 28 Männer der Endurance-Gruppe lebend nach Hause. Kein einziger ging verloren. Die Durchquerung des Kontinents fand nie statt, doch Shackleton gilt bis heute als Vorbild für Führung unter Extrembedingungen. Auf der anderen Seite des Kontinents verloren jedoch drei Männer der Ross-Meer-Gruppe, die Vorratsdepots anlegte, ihr Leben.",
  turns: [
    {
      clock: "27. Oktober 1915",
      title: "Schiff aufgeben?",
      sit: "Die Endurance sitzt seit neun Monaten im Packeis des Weddell-Meers fest. Der Druck des Eises zermalmt den Rumpf, und nun dringt endlich Wasser ein. Es sind 28 Männer. Das nächste Land ist Hunderte Kilometer entfernt. Es gibt keine Möglichkeit, die Außenwelt zu erreichen.",
      rep: [
        { f: "Kapitän Frank Worsley", t: "Der Kiel ist verzogen, und am Heck strömt ständig Wasser herein. Die Pumpen kommen nicht nach." },
        { f: "Ein Besatzungsmitglied", t: "Wenn wir die Schotten abstützen, hält das Schiff noch etwas länger.", why: "Das Schiff wurde vom Eisdruck zermalmt. Etwa einen Monat später, am 21. November, sank die Endurance vollständig." },
        { f: "Meteorologe", t: "Der Frühling ist da, und das Eis beginnt aufzubrechen. Aber das gebrochene Eis drückt noch stärker gegen das Schiff." }
      ],
      inv: "Du untersuchst das Schiff mit Kapitän Worsley. Der Rumpf ist vom Eis verzogen. Kein Abstützen kann da noch mithalten.",
      adv: {
        c: "Das Schiff hält nicht durch. Wir sollten von Bord gehen, solange wir Vorräte und Boote noch retten können.",
        a: "Auf dem Eis herumzusitzen bringt keine Rettung. Lasst uns sofort zu Fuß Richtung Land aufbrechen.",
        d: "Das Schiff bietet Wärme und ein Vorratslager. An Bord ist die Überlebenszeit am längsten."
      },
      flawWhy: "Laplace berechnete die Überlebenszeit unter der Annahme, das Schiff bleibe, wie es ist. Die Zeit bis zum Sinken fehlte im Modell.",
      opt: [
        { l: "Schiff aufgeben, Vorräte und Boote aufs Eis", d: "Bringt die drei Rettungsboote, Proviant und Zelte heraus und errichtet ein Lager auf dem Eis.", ok: "Die Männer schafften die Vorräte rasch und geschickt heraus. Shackleton soll ihnen gesagt haben: „Schiff und Vorräte sind weg, also fahren wir jetzt nach Hause.“", ng: "Die Vorräte wurden rechtzeitig gerettet. Doch die Männer sind niedergeschlagen, weil sie das Schiff verloren haben, das ihr Zuhause war." },
        { l: "An Bord bleiben, abstützen und pumpen", d: "Das Schiff schwimmt noch. Haltet so lange wie möglich durch.", ok: "Das Schiff hielt noch eine Weile, doch wenige Tage später blieb nur die Flucht. Nur wenige Vorräte wurden gerettet.", ng: "In der Nacht brach der Rumpf auf einmal ein, und die Männer flohen aufs Eis, wobei sie die meisten Vorräte zurückließen.", tl: "Bleibt zu lange an Bord und flieht, nachdem die meisten Vorräte verloren sind" },
        { l: "Sofort übers Eis zum Land aufbrechen", d: "Ladet die Boote auf Schlitten und marschiert zum nächsten Land.", ok: "Der Marsch begann, doch aufgetürmtes Presseis versperrte den Weg. In drei Tagen kamen sie nur wenige Kilometer weit.", ng: "Das Ziehen der schweren Boote zermürbte die Männer binnen Tagen. Ihre Kräfte sind stark erschöpft.", tl: "Erzwingt einen Marsch übers Eis zum Land und erschöpft die Männer" }
      ],
      hist: "Shackleton gab das Schiff am 27. Oktober auf und errichtete ein Lager auf dem Eis. Die Endurance sank am 21. November. Er versuchte auch einen Marsch zum Land, gab ihn aber auf, als das Presseis den Weg versperrte.",
      lesson: "Prüfe, ob dein „Uns geht es noch gut“ nur auf der Annahme beruht, dass alles so bleibt, wie es ist.",
      histTl: "Gibt das Schiff auf und errichtet ein Lager auf dem Eis"
    },
    {
      clock: "30. Oktober 1915",
      title: "Was mitnehmen?",
      sit: "Um mit den Booten auf Schlitten weiterzuziehen, muss die Last auf das Allernötigste gekürzt werden. Proviant, Zelte, Kochgeschirr, Boote. Auch die persönlichen Sachen der Männer bringen Gewicht.",
      rep: [
        { f: "Stellvertreter Frank Wild", t: "Die persönlichen Sachen der Männer summieren sich auf mehrere hundert Kilogramm." },
        { f: "Dr. Macklin", t: "Zieht sich die Drift hin, ist ein gebrochener Geist gefährlicher als jede Verletzung." },
        { f: "Ein Besatzungsmitglied", t: "Luxusdinge halten niemanden am Leben. Wir sollten alles wegwerfen.", why: "Unter Extrembedingungen war die Moral unmittelbar mit dem Überleben verknüpft. Shackleton ließ das Banjo als „lebenswichtige Seelenmedizin“ behalten." }
      ],
      inv: "Du besprichst es mit dem Arzt. Er sagt: Wenn Eintönigkeit und Verzweiflung andauern, breiten sich Schlaflosigkeit und Streit leicht aus.",
      adv: {
        c: "Kürzt das Gewicht, aber kappt nicht, was die Männer zusammenhält.",
        a: "Macht auch nur eine Ausnahme, und die Disziplin zerbricht. Dieselbe Regel für alle.",
        d: "Das optimale Gewicht für Gegenstände, die nicht dem Überleben dienen, ist null."
      },
      flawWhy: "Laplace verstand unter „dem, was dem Überleben dient“ nur körperliche Bedürfnisse. Er ließ die Moral aus, eine unsichtbare Ressource.",
      opt: [
        { l: "Persönliches auf 2 engl. Pfund, mit Ausnahmen", d: "Zuerst wirft der Anführer seine eigenen Goldmünzen weg. Doch Husseys Banjo kommt als „Seelenmedizin“ mit.", ok: "Shackleton warf als Erster seine Goldmünzen in den Schnee. Die Männer folgten seinem Beispiel. Abends klang das Banjo durchs Lager.", ng: "Manche murrten, doch als sie sahen, wie der Anführer seine eigenen Sachen wegwarf, machten die meisten mit." },
        { l: "Jedem selbst überlassen", d: "Vertraue den Männern als Erwachsenen.", ok: "Es gab mehr persönliche Sachen, aber wenig Klagen. Die Last ist schwer.", ng: "Zwischen Männern mit viel und mit wenig Gepäck wuchs ein Gefühl der Ungerechtigkeit, und es kam zu Streit.", tl: "Überlässt das Packen jedem selbst und trägt an schwerer Last und Groll" },
        { l: "Nur das Nötigste. Keinerlei Luxus", d: "Keine Ausnahmen. Sei streng bei Fairness und leichtem Gepäck.", ok: "Die Last wurde leichter. Doch die langen Nächte im Lager wurden still, und die Männer sprachen immer weniger.", ng: "Ohne jede Freude wurden die Männer reizbarer und stritten häufiger.", tl: "Verbietet allen Luxus. Die Moral sinkt während der langen Drift" }
      ],
      hist: "Shackleton begrenzte die persönlichen Sachen auf etwa 2 englische Pfund (rund 900 g) und warf als Vorbild seine eigenen Goldmünzen und Seiten aus einer Bibel weg. Das Banjo des Meteorologen Leonard Hussey ließ er jedoch als „lebenswichtige Seelenmedizin“ mitnehmen.",
      lesson: "Setze unsichtbare Ressourcen wie Moral und Vertrauen bei deinen Entscheidungen auf dieselbe Rechnung wie die sichtbaren.",
      histTl: "Begrenzt persönliche Sachen auf etwa 2 englische Pfund. Das Banjo ist die Ausnahme"
    },
    {
      clock: "9. April 1916",
      title: "Das Eis bricht auf",
      sit: "Die Drift dauert nun fünf Monate. Das Eis unter dem Lager beginnt auseinanderzubrechen. Es ist Zeit, mit den drei Booten in See zu stechen: der James Caird, der Dudley Docker und der Stancomb Wills. Du musst entscheiden, welche Insel angesteuert wird.",
      rep: [
        { f: "Kapitän Frank Worsley", t: "Bei Strömung und Wind ist Elephant Island im Norden am leichtesten zu erreichen. Aber sie ist unbewohnt, und Rettungsschiffe kommen fast nie vorbei." },
        { f: "Stellvertreter Frank Wild", t: "Auf Deception Island im Westen gibt es vielleicht eine Hütte und Vorräte für Walfänger. Aber sie ist weit." },
        { f: "Ein Besatzungsmitglied", t: "Auf dem Eis gehen wir wenigstens nicht unter. Auf See ist es gefährlicher.", why: "Das Eis unter den Füßen brach in immer kleinere Stücke. Wer blieb, wäre früher oder später ins Meer geworfen worden." }
      ],
      inv: "Du misst mit Worsley erneut die Strömung. Die Strömung nach Westen ist schwach. Deception Island zu erreichen, wird sehr schwer.",
      adv: {
        c: "Wir sollten Land ansteuern, das wir sicher erreichen. Über die Rettung können wir danach nachdenken.",
        a: "Eine unbewohnte Insel zu erreichen, rettet uns nicht. Setzen wir auf Deception Island, wo es vielleicht Vorräte gibt.",
        d: "Bezieht man die Rettungschance ein, hat Deception Island, das Walfänger anlaufen, den höheren Erwartungswert."
      },
      flawWhy: "Laplace verglich nur die Rettungschance, falls die Boote ankommen. Er rechnete nicht ein, wie wahrscheinlich die Männer vorher aufgeben müssten.",
      opt: [
        { l: "Die nahe Elephant Island ansteuern", d: "Zuerst sicher an Land kommen. Die Rettung wird von dort aus geplant.", ok: "Nach sieben Tagen auf See landete die Gruppe auf Elephant Island. Es war das erste Land, auf dem sie seit 497 Tagen standen.", ng: "Viele Männer erlitten auf der eisigen Fahrt Erfrierungen. Dennoch landeten alle auf Elephant Island." },
        { l: "Die ferne Deception Island ansteuern", d: "Setze auf die Vorräte und die Rettungschance.", ok: "Nach einer brutalen Fahrt erreichten sie die Insel. Doch in der Hütte gab es wenig.", ng: "Die Strömung trieb sie zurück, und die Boote irrten tagelang über die raue See. Die Männer sind fast am Ende.", tl: "Steuert Deception Island an, wird aber von der Strömung zurückgetrieben" },
        { l: "Auf dem Eis bleiben", d: "Warte auf dem Eis auf eine bessere Gelegenheit, statt in See zu stechen.", ok: "Das Eis hielt eine Weile, doch am Ende blieb nur die Fahrt aufs Meer.", ng: "In der Nacht spaltete sich das Eis, und Männer wären beinahe samt Zelt ins Meer gestürzt.", tl: "Bleibt auf dem Eis und entkommt nur knapp, als es zerbricht" }
      ],
      hist: "Die Gruppe ging am 9. April in die Boote. Nach sieben Tagen auf See landete sie am 15. April auf Elephant Island. Zum ersten Mal seit 497 Tagen standen die Männer wieder auf festem Land.",
      lesson: "Vergleiche nicht nur die Chance auf das beste Ergebnis. Rechne die Chance ein, schon vorher zu scheitern.",
      histTl: "Landung auf Elephant Island. Erstes Land seit 497 Tagen"
    },
    {
      clock: "24. April 1916",
      title: "Die Wahl der sechs",
      sit: "Nach Elephant Island kommt keine Rettung. Etwa 1.300 km entfernt, auf Südgeorgien, gibt es eine Walfangstation. Der einzige Weg führt in der James Caird, einem rund 7 m langen Boot, über das rauste Meer der Welt. Du kannst fünf Männer mitnehmen. Auch das Leben der 22 Zurückbleibenden hängt davon ab, wen du wählst.",
      rep: [
        { f: "Stellvertreter Frank Wild", t: "Ich übernehme die Führung der Zurückbleibenden." },
        { f: "Kapitän Frank Worsley", t: "Ich bin der Einzige, der nach den Sternen navigieren kann." },
        { f: "Ein Besatzungsmitglied", t: "McNish, der Zimmermann, hat sich einmal dem Befehl des Chefs widersetzt. Er sollte nicht mit.", why: "McNish war ein geschickter Zimmermann und für den Umbau des Boots unverzichtbar. Vermutlich wollte Shackleton die Unzufriedenen dort haben, wo er sie im Auge behalten konnte, um Ärger unter den Zurückbleibenden zu verhindern." }
      ],
      inv: "Du siehst dir die Männer an, die auf der Insel bleiben. Bleiben die Nörgler zusammen, dürfte Wild die Ordnung kaum halten können.",
      adv: {
        c: "Wenn du bleibst, fühlen sich die 22 auf der Insel sicher. Überlass die Fahrt Worsley, dem Experten.",
        a: "Die Fahrt ist brutal. Nimm nur starke Männer mit, die Befehle befolgen.",
        d: "Die Kombination, die sowohl den Erfolg der Fahrt als auch die Stabilität der Zurückbleibenden maximiert, ist, die Unzufriedenen mitzunehmen."
      },
      flawWhy: "Minerva dachte an die Beruhigung der 22 auf der Insel. Doch sie unterschätzte das Risiko, dass der Anführer die gefährlichste Fahrt aussitzt, die den stärksten Willen verlangt.",
      opt: [
        { l: "Fachleute und Nörgler mitnehmen", d: "Worsley, der Navigator, der treue Tom Crean, Zimmermann McNish, Vincent und McCarthy. Behalte die Unzufriedenen im Auge.", ok: "McNish deckte das Boot ein und baute es so um, dass es die schwere See überstand. Auf der Insel hielten die 22 unter Wild Ordnung.", ng: "Die Fahrt war unbeschreiblich brutal. Trotzdem arbeiteten die Männer, die gemurrt hatten, so hart wie alle anderen." },
        { l: "Nur starke, gehorsame Männer wählen", d: "Auf einer gefährlichen Fahrt zählt vor allem, dass sie leicht zu führen sind.", ok: "Die Fahrt begann gut. Doch die auf der Insel gebliebenen Unzufriedenen vergiften die Stimmung der Gruppe.", ng: "Das Boot war nicht richtig umgebaut, und sie kämpften ständig gegen eindringendes Wasser. Auf der Insel ist Streit ausgebrochen.", tl: "Segelt nur mit gehorsamen Männern. Unter den Zurückbleibenden breitet sich Zwietracht aus" },
        { l: "Auf der Insel bleiben, Fahrt abgeben", d: "Den Anführer bei sich zu haben, ist für die 22 Männer die größte Stütze.", ok: "Worsley führte das Boot brillant. Doch um eine Rettung zu organisieren, brauchte es die Überzeugungskraft des Anführers.", ng: "Die Bootsbesatzung zögerte bei jeder schweren Entscheidung und wählte die falsche Landestelle.", tl: "Der Anführer bleibt auf der Insel und vertraut die Fahrt seinen Männern an" }
      ],
      hist: "Shackleton fuhr selbst mit. Bei ihm waren Worsley, Crean, McNish, Vincent und McCarthy. Dass er McNish und Vincent mitnahm, die Unmut gezeigt hatten, sollte vermutlich auch Zwietracht auf der Insel verhindern. Auf der Insel hielt Wild die 22 Männer zusammen.",
      lesson: "Schau bei der Auswahl von Menschen über die Fähigkeiten hinaus. Bedenke, was mit der zurückbleibenden Gruppe geschieht, wenn du diese Person herausnimmst.",
      histTl: "Die James Caird legt ab. Sechs Männer beginnen eine Fahrt von etwa 1.300 km"
    },
    {
      clock: "10. Mai 1916",
      title: "Die falsche Seite der Insel",
      sit: "Nach 16 Tagen Fahrt haben sie Südgeorgien erreicht. Doch sie sind in der King-Haakon-Bucht an der Südküste gelandet, gegenüber der Nordküste, wo die Walfangstationen liegen. Das Boot ist angeschlagen, und zwei Männer sind zu schwach, um sich zu bewegen. Zwischen ihnen und der Walfangstation Stromness ragen Gletscher und Berge auf, die noch nie jemand überquert hat.",
      rep: [
        { f: "Kapitän Frank Worsley", t: "Um die Insel herum sind es zur See etwa 240 km. Das schafft dieses Boot nicht mehr." },
        { f: "Karte", t: "Das Innere der Insel ist auf der Karte fast leer." },
        { f: "Ein Besatzungsmitglied", t: "Auch in diese Bucht müssen Walfänger kommen. Wenn wir warten, finden sie uns.", why: "Die Südküste lag abseits der Routen der Walfänger. Der Winter nahte, und durch Warten gefunden zu werden, war fast ausgeschlossen." }
      ],
      inv: "Du suchst die Umgebung der Bucht ab. Keine Spur von Menschen, und nichts deutet darauf hin, dass hier je Walfänger anlegen.",
      adv: {
        c: "In diesem erschöpften Zustand unbekannte Berge anzugehen, ist leichtsinnig. Lasst uns Kräfte sammeln und auf Rettung warten.",
        a: "Wer sich bewegen kann, muss über die Berge. Es gibt keinen anderen Weg.",
        d: "Die Chance, unbekannte Berge zu überqueren, lässt sich nicht schätzen. Der bekannte Seeweg ist ein Risiko, das wir berechnen können."
      },
      flawWhy: "Laplace verwechselte „ein Risiko, das man berechnen kann“ mit „einem kleinen Risiko“. Ein angeschlagenes Boot 240 km durch raue See um die Insel zu segeln, ließ sich berechnen, war aber äußerst gefährlich.",
      opt: [
        { l: "Zu dritt die Berge überqueren", d: "Du, Worsley und Crean brecht nur mit dem Allernötigsten auf. Die Geschwächten bleiben in der Bucht.", ok: "Nach 36 Stunden Marsch hörten sie die Dampfpfeife der Walfangstation Stromness. Die drei Männer erreichten die Station.", ng: "Um vor Einbruch der Dunkelheit hinabzukommen, setzten sich die drei unterwegs auf ein zusammengerolltes Seil und rutschten einen Hang hinunter. Völlig zerschunden erreichten sie die Station." },
        { l: "Um die Insel segeln", d: "Flickt das angeschlagene Boot und fahrt auf dem Seeweg zur Walfangstation.", ok: "Wie durch ein Wunder hielt das Wetter, und sie erreichten die Station in wenigen Tagen.", ng: "Kaum im offenen Wasser, traf sie ein Sturm, und sie mussten in die Bucht zurückkehren.", tl: "Versucht, mit dem angeschlagenen Boot um die Insel zu segeln, und wird vom Sturm gestoppt" },
        { l: "In der Bucht auf Rettung warten", d: "Ruht euch aus und wartet auf ein vorbeifahrendes Schiff.", ok: "Wochen später fand sie zufällig ein vorbeifahrendes Schiff. Doch die 22 auf Elephant Island mussten den Winter über warten.", ng: "Kein Schiff kam. Der Winter bricht herein, und die Vorräte gehen zur Neige.", tl: "Wartet weiter in der Bucht auf Rettung. Der Winter bricht herein" }
      ],
      hist: "Am 19. Mai brachen Shackleton, Worsley und Crean auf, um die Berge zu überqueren. Sie marschierten 36 Stunden und erreichten am 20. Mai die Walfangstation Stromness. Packeis vereitelte die Rettung der 22 Männer auf Elephant Island, und erst der vierte Versuch gelang. Am 30. August 1916 holte die Yelcho der chilenischen Marine alle Männer ab.",
      lesson: "Stillhalten ist auch eine Entscheidung. Miss die Chancen des Wartens und die des Handelns mit demselben Maßstab.",
      histTl: "Die Yelcho rettet die 22 auf Elephant Island. Alle kommen lebend heim"
    }
  ]
};

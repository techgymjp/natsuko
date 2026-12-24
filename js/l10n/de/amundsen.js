window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `Wettlauf zum Südpol`,
  sub: `Mit Hundeschlitten zum Pol`,
  year: `1910 bis 1912`,
  place: `Framheim, Walbucht, Ross-Schelfeis, Antarktis`,
  role: `Leiter der Antarktis-Expedition`,
  roleNote: `An der Stelle von Roald Amundsen`,
  meters: [`Leben der Mannschaft`, `Hunde und Vorräte`, `Weg zum Pol`],
  intro: [
    `1909. Amerikanische Entdecker verkünden nacheinander, sie hätten den Nordpol erreicht.`,
    `Der norwegische Entdecker Amundsen hat sich darauf vorbereitet, mit der Fram, einem von Fridtjof Nansen geliehenen Schiff, zum Nordpol aufzubrechen.`,
    `Kann der Nordpol kein „Erstes“ mehr sein, bleibt als einziges großes Ziel der Südpol. Auch die britische Expedition unter Robert Falcon Scott steht kurz vor dem Aufbruch dorthin.`,
    `Du bist der Expeditionsleiter. Die Fram hat Norwegen verlassen und fährt nach Süden.`
  ],
  endings: [
    { title: `Am Pol, und alle daheim`, text: `Fünf Männer standen am Südpol, und jeder von ihnen kehrte nach Framheim zurück. Sorgfältige Planung hat Menschen auf dem kältesten Kontinent am Leben erhalten.` },
    { title: `Teuer erkauftes Ziel`, text: `Du hast den Pol erreicht. Doch die Einigkeit deiner Mannschaft und viele Vorräte gingen verloren, und bittere Erinnerungen blieben.` },
    { title: `Ein Traum, im Eis verloren`, text: `Die Mannschaft erreichte den Pol nie und musste durch die bittere Kälte umkehren.` }
  ],
  epilogue: `In der Geschichte erreichten Amundsen und vier Gefährten am 14. Dezember 1911 als erste Menschen überhaupt den Südpol. Nach einer Reise von etwa drei Monaten kehrten alle fünf am 25. Januar 1912 nach Framheim zurück. Scotts Fünfergruppe erreichte den Pol am 17. Januar 1912 und fand die norwegische Flagge und das Zelt vor. Alle fünf starben auf dem Rückweg, und ihre Leichen wurden im November desselben Jahres gefunden. Scott führte sein Tagebuch bis in die letzten Tage.`,
  turns: [
    {
      clock: `September 1910, Madeira`,
      title: `Das Ziel offenbaren`,
      sit: `Die Fram hat in Madeira im Atlantik angelegt. Die meisten Männer glauben, es gehe in die Arktis. Doch du hast heimlich beschlossen, zum Südpol zu fahren. Nur wenige kennen den Plan. Das für eine Arktisexpedition gesammelte Geld und das von Nansen geliehene Schiff waren beide für die Arktis bestimmt. In der Antarktis ist Scotts britische Expedition in ihren Vorbereitungen bereits voraus.`,
      rep: [
        { f: `Stellvertreter`, t: `Fahren wir weiter nach Süden, wird die Mannschaft es früher oder später merken. Wenn wir es weiter verbergen, können wir auf dem Eis ihr Vertrauen nicht halten.` },
        { f: `Mannschaftsmitglied`, t: `Sagt Scott einfach nichts. Wenn er es nicht weiß, beeilt er sich nicht.`, why: `Dasselbe Ziel zu verfolgen, ohne es der anderen Seite zu sagen, wäre später als Überrumpelung angeprangert worden. Dass die Fram nach Süden fuhr, musste irgendwann herauskommen.` },
        { f: `Verbindungsmann in Norwegen`, t: `Viele Geldgeber glauben, es gehe um einen Plan für die Arktis.` }
      ],
      inv: `Du hast die Versorgungs- und Hafenpläne geprüft. Wer nach Süden fährt, muss Häfen in Australien oder Neuseeland anlaufen, und dort spricht es sich herum. Geheim halten lässt es sich nicht.`,
      adv: {
        c: `Den Geldgebern haben wir die Arktis versprochen. Wir sollten es zuerst Norwegen sagen und die Erlaubnis einholen, bevor wir weiterfahren.`,
        a: `Sag es hier der ganzen Mannschaft und auch Scott. Messen wir uns offen.`,
        d: `Je weniger wir preisgeben, desto langsamer reagiert die Gegenseite. Scott nichts zu sagen erhöht unsere Chance, zuerst da zu sein.`
      },
      flawWhy: `Laplace berechnete nur, wie weit der Rivale zurückfallen würde. Außen vor blieben Ehre und Unterstützung, die du verlieren würdest, sähe man es später als Überrumpelung.`,
      opt: [
        { l: `Mannschaft einweihen und Scott telegrafieren`, d: `Sag in Madeira der ganzen Mannschaft, dass es in die Antarktis geht, und dass gehen darf, wer will. Schick Scott ein kurzes Telegramm.`,
          ok: `Jedes Mannschaftsmitglied stimmte der Fahrt in die Antarktis zu. Das Telegramm sagte nur, dass die Fram in die Antarktis weiterfahre. Der Wettlauf war nun offen.`,
          ng: `Die Mannschaft stimmte zu, doch in der Heimat stieß die Planänderung auf Überraschung und Kritik.` },
        { l: `Weiterfahren, ohne Scott zu informieren`, d: `Weihe nur die Mannschaft ein und halte es vor der Außenwelt geheim.`,
          ok: `Der Plan blieb auf der Fahrt nach Süden verborgen. Doch du sorgst dich um die Gegenreaktion, wenn er herauskommt.`,
          ng: `Der Plan sickerte in einem Hafen unterwegs durch. In Großbritannien wurde der Ruf „Überrumpelung“ laut.`,
          tl: `Fährt in die Antarktis, ohne Scott zu informieren. Später als Überrumpelung angeprangert.` },
        { l: `Nach Norwegen zurückkehren und Erlaubnis holen`, d: `Erkläre den Geldgebern die Planänderung, hole ihre Zustimmung ein und brich dann erneut auf.`,
          ok: `Die meisten Geldgeber stimmten zu. Doch der Aufbruch verschob sich um ein Jahr, und du hast einen ganzen antarktischen Sommer verloren.`,
          ng: `Heftiger Widerstand gegen die Planänderung führte dazu, dass ein Teil des Geldes zurückgezogen wurde.`,
          tl: `Kehrt heim, um die Planänderung zu erklären. Die Fahrt in die Antarktis verzögert sich um ein Jahr.` }
      ],
      hist: `In Madeira sagte Amundsen der Mannschaft, dass es in die Antarktis gehe. Alle sollen zugestimmt haben. Er schickte Scott ein kurzes Telegramm: „Beg to inform you Fram proceeding Antarctic“ („Teile mit, dass die Fram in die Antarktis fährt“). Scott erhielt es in Australien.`,
      lesson: `Ehrlichkeit gegenüber einem Rivalen schützt auch deine eigene Ehre. Lässt sich etwas nicht verbergen, sei der Erste, der es offenlegt.`,
      histTl: `Weihte die Mannschaft ein und telegrafierte Scott`
    },
    {
      clock: `Januar 1911, Walbucht`,
      title: `Hunde oder Ponys?`,
      sit: `Die Fram hat die Walbucht am Ross-Schelfeis erreicht. Hier wirst du dein Winterlager Framheim errichten. Der Pol ist mehr als 1.300 km entfernt. Wie du deine Lasten ziehst, entscheidet alles. Das Schiff brachte etwa 100 Grönlandhunde mit. Scotts Gruppe soll eine Mischung aus Ponys, Motorschlitten und Hunden planen, am Ende sollen die Männer die Schlitten selbst ziehen. Vor dem Winter musst du außerdem Vorratsdepots entlang der Route zum Pol anlegen.`,
      rep: [
        { f: `Hundeführer`, t: `Hunde können mit wenig Futter weit laufen. Ein Hund, der schwach wird, kann auch zu Nahrung für die anderen Hunde und die Männer werden.` },
        { f: `Mannschaftsmitglied`, t: `Auf dem Schelfeis schaffen Hunde keine langen Strecken. Ponys, wie die Briten sie nehmen, ziehen schwerere Lasten.`, why: `Ponys schwitzen und leiden in Kälte und Schnee. Auch ihr Futter muss mitgeschleppt werden. Auf seiner Expedition durch die Nordwestpassage hatte Amundsen von den Völkern des hohen Nordens gelernt, wie man Hundeschlitten einsetzt.` },
        { f: `Vermesser`, t: `Markieren wir jedes Depot mit einer Flaggenlinie, die sich nach beiden Seiten mehrere Kilometer erstreckt, finden wir es auch, wenn wir etwas vom Kurs abkommen.` }
      ],
      inv: `Du hast die Aufzeichnungen aus der Arktis noch einmal durchgesehen. Hunde kühlen auf Schnee nicht aus und brauchen wenig Futter. Ponys sind in der Kälte und im tiefen Schnee schwach.`,
      adv: {
        c: `Die Hunde als Nahrung einzuplanen ist hart, aber es geschieht, um Menschenleben zu schützen. Bauen wir den Plan auf den Zahlen auf.`,
        a: `Setz mit Hunden und Skiern auf Tempo. Vor dem Winter sollten wir die Depots so weit südlich wie möglich anlegen.`,
        d: `Beim gezogenen Gewicht pro Tier übertreffen Ponys die Hunde bei Weitem. Mit Ponys maximieren wir die Last.`
      },
      flawWhy: `Laplace verglich nur, wie viel Gewicht ein Tier ziehen kann. Außen vor blieben die Kälteresistenz und das Gewicht des Futters.`,
      opt: [
        { l: `Mit Hundeschlitten und Ski, Hunde als Nahrung`, d: `Zieh die Lasten mit Hundeschlitten, während die Männer auf Skiern laufen. Werden die Lasten leichter, verringere die Zahl der Hunde und nutze sie als Nahrung. Lege vor dem Winter Depots an.`,
          ok: `Bis zum Herbst waren Depots von 80 bis 82 Grad Süd angelegt. Die Flaggenlinien würden den Heimweg weisen.`,
          ng: `Beim Anlegen der Depots wurden mehrere Hunde schwach. Trotzdem standen die Depots.` },
        { l: `Ponys und Motorschlitten verwenden`, d: `Zieh schwere Lasten auf einmal, mit Hunden zur Unterstützung.`,
          ok: `Die Ponys zogen schwere Lasten. Doch in der Kälte beginnen sie zu schwächeln, und das Gewicht des Heus macht sich bemerkbar.`,
          ng: `Die Ponys brachen in der Kälte nacheinander ein, und die Motorschlitten gingen kaputt. Lasten blieben auf dem Schelfeis zurück.`,
          tl: `Bricht mit Ponys und Motorschlitten auf. Die Ponys schwächeln in der Kälte, und die Lasten lassen sich nicht bewegen.` },
        { l: `Die Männer die Schlitten ziehen lassen`, d: `Verlass dich auf die eigene Kraft, nicht auf Tiere.`,
          ok: `Die Mannschaft kam Stück für Stück voran. Doch die Männer sind schwer erschöpft.`,
          ng: `Tag um Tag schwere Schlitten ziehend, brachen die Männer vor Hunger und Erfrierungen beinahe zusammen.`,
          tl: `Die Männer ziehen die Schlitten selbst und zehren sich auf.` }
      ],
      hist: `Amundsen plante, mit Hundeschlitten und Skiern zu reisen. Von Anfang an rechnete er damit, die Zahl der Hunde zu verringern, wenn die Lasten leichter würden, und sie als Nahrung zu nutzen. Vor dem Winter legte er Depots von 80 bis 82 Grad Süd an und markierte sie mit Flaggenlinien.`,
      lesson: `Wenn du dein Werkzeug wählst, sieh darauf, was in der wirklichen Umgebung funktioniert, nicht auf die Leistung auf dem Papier. Das Wissen derer, die das Land kennen, kann die Zahlen schlagen.`,
      histTl: `Wählte Hundeschlitten und Ski und legte Depots bis 82 Grad Süd an`
    },
    {
      clock: `Anfang September 1911`,
      title: `Zeit zum Aufbruch`,
      sit: `Der lange Winter geht zu Ende. Der antarktische Frühling ist noch jung, und an manchen Tagen fällt die Temperatur auf etwa minus 50 Grad Celsius. Scotts Motorschlitten gehen dir nicht aus dem Kopf. Du willst nicht geschlagen werden. Die Hunde sind über den Winter zu Kräften gekommen. Einige Männer sagen, es sei noch zu früh.`,
      rep: [
        { f: `Wetterbeobachter`, t: `In den letzten Tagen ist es etwas wärmer geworden. Doch im frühen Frühjahr wird es oft plötzlich wieder kalt.` },
        { f: `Mannschaftsmitglied`, t: `Es ist wärmer geworden. Der Frühling ist da. Brechen wir sofort auf, schlagen wir Scott sicher.`, why: `Das Tauwetter war nur vorübergehend. Wenige Tage nach dem Aufbruch kehrte die Kälte zurück, unter minus 50 Grad, und Hunde wie Männer erlitten Erfrierungen.` },
        { f: `Johansen`, t: `Weder Hunde noch Männer kommen in dieser Kälte weit. Wir sollten noch etwas warten.` }
      ],
      inv: `Du hast die Temperaturaufzeichnungen des Winters durchgesehen. In vielen Jahren folgt auf ein Tauwetter um diese Zeit schnell strenge Kälte.`,
      adv: {
        c: `Was Scott tut, können wir nicht ändern. Was wir ändern können, ist unsere Bereitschaft. Warten wir, bis die Kälte nachlässt.`,
        a: `Es wird wärmer. Wir sollten jetzt aufbrechen, bevor uns die Motorschlitten überholen.`,
        d: `Statt alle zu schicken, ist es effizienter, zuerst eine kleine Gruppe zur Wetterprüfung zu senden.`
      },
      flawWhy: `Ares fürchtete nur, von Scott geschlagen zu werden. Ein kurzes Tauwetter wurde für den Frühlingsbeginn gehalten und die Gefahr der zurückkehrenden Kälte ignoriert.`,
      opt: [
        { l: `Jetzt mit allen acht Mann aufbrechen`, d: `Da es wärmer ist, zieht die ganze Gruppe zum Pol.`,
          ok: `Kurz nach dem Aufbruch kehrte die Kälte zurück. Hunde und Männer erlitten Erfrierungen, und ihr habt die Lasten am 80-Grad-Depot zurückgelassen und seid umgekehrt.`,
          ng: `Mehrere Hunde brachen in der Kälte zusammen. Auf dem Rückweg riss die Kolonne auseinander, und die Männer erreichten das Lager in verstreuten Gruppen.` },
        { l: `Warten, bis die Kälte nachlässt`, d: `Warte bis Oktober, wenn der Frühling wirklich da ist, und schone die Kräfte von Hunden und Männern.`,
          ok: `Im Oktober ließ die Kälte nach. Als der Aufbruch kam, waren Hunde und Männer in Bestform.`,
          ng: `Während du gewartet hast, machte die Sorge um Scott die Mannschaft nervös. Trotzdem war alles bereit.`,
          tl: `Verschiebt den Start auf Oktober und schont die Kräfte von Hunden und Männern.` },
        { l: `Eine kleine Gruppe zur Prüfung vorausschicken`, d: `Schick nur zwei oder drei Männer zum Depot, um Wetter und Schnee zu prüfen.`,
          ok: `Die Vorausgruppe kam zurück, aber mit Erfrierungen. Erfahren hatten sie nur, dass es noch zu kalt war.`,
          ng: `Die kleine Vorausgruppe wurde von der Kälte festgesetzt, und auch die zur Rettung geschickten Männer erlitten Erfrierungen.`,
          tl: `Eine kleine Vorausgruppe sitzt in der Kälte fest.` }
      ],
      hist: `Amundsen brach um den 8. September 1911 mit acht Mann auf. Doch binnen weniger Tage kehrte die Kälte zurück, unter minus 50 Grad, und Hunde und Männer erlitten Erfrierungen. Die Gruppe ließ ihre Lasten am 80-Grad-Depot zurück und kehrte um. Auf dem Weg zum Lager riss die Kolonne auseinander, und Johansen und Prestrud trafen weit nach den anderen ein.`,
      lesson: `Die Sorge um den Rivalen verzerrt dein Urteil. Bevor du darauf schaust, was die andere Seite tut, prüfe, ob deine eigenen Bedingungen stimmen.`,
      histTl: `Brach im September zu früh auf und kehrte in der Kälte um`
    },
    {
      clock: `Mitte September 1911, Framheim`,
      title: `Streit in der Mannschaft`,
      sit: `Die umgekehrte Gruppe erreichte das Lager in verstreuten Teilen. Johansen kam als Letzter an und brachte den von Erfrierungen geplagten Prestrud mit, Stunden nach den ersten Männern. Vor allen Leuten kritisierte Johansen scharf den verfrühten Aufbruch und die Entscheidung des Leiters, vorauszuziehen und die Nachzügler zurückzulassen. Johansen ist ein erfahrener Entdecker, der mit Nansen in der Arktis unterwegs war. Die Stimmung in der Mannschaft ist gedrückt.`,
      rep: [
        { f: `Mannschaftsmitglied`, t: `Johansen hat nicht unrecht. Doch bricht die Autorität des Leiters zusammen, hält die Reise zum Pol nicht zusammen.` },
        { f: `Sanitätsoffizier`, t: `Mehrere Männer haben Erfrierungen. Wir können erst wieder aufbrechen, wenn sich alle erholt haben.` },
        { f: `Weiteres Mannschaftsmitglied`, t: `Gehen wir alle acht, haben wir viele Hände, und es ist sicher. Fangen wir einfach mit der Gruppe, wie sie ist, von vorn an.`, why: `Je mehr Menschen, desto mehr Proviant und Hunde braucht man. Bei einem Konflikt in der Gruppe würden die Urteile in extremer Kälte nicht mehr übereinstimmen.` }
      ],
      inv: `Du hast Proviant und Hundezahl neu berechnet. Die Polgruppe hätte mehr Reserve, wenn sie auf etwa fünf verkleinert würde.`,
      adv: {
        c: `Gib den Fehler zu und sprich auch mit Johansen. Teile dann in eine Polgruppe und eine eigene Erkundungsgruppe.`,
        a: `Du musst deine Autorität zeigen. Nimm Johansen aus der Polgruppe und gib ihm eine andere Aufgabe.`,
        d: `Je mehr Leute, desto mehr Hilfe bei einem Unfall. Alle acht mitzunehmen ist die sichere Wahl.`
      },
      flawWhy: `Laplace sah eine größere Gruppe nur als „sicher“. Außen vor blieben der zusätzliche Proviant und die Hunde, die sie braucht, und die Gefahr, mit ungelöstem Konflikt weiterzuziehen.`,
      opt: [
        { l: `Fehler eingestehen, aussprechen, Gruppe teilen`, d: `Gib zu, dass der frühe Aufbruch dein Fehler war. Hör auch Johansen an, verkleinere dann die Polgruppe auf fünf und schick die übrigen zur Erkundung des Landes im Osten.`,
          ok: `Die Gruppe teilte sich, doch mit wenig Groll. Das Erkundungsteam brach stolz auf seine eigene Mission auf.`,
          ng: `Die Gespräche zogen sich hin, doch am Ende akzeptierten alle den neuen Plan.`,
          tl: `Der Leiter gesteht seinen Fehler ein, und nach offenem Gespräch wird die Mannschaft neu aufgestellt.` },
        { l: `Johansen ausschließen und zu fünft zum Pol`, d: `Nimm Johansen aus der Polgruppe und schick ihn mit Prestrud und anderen zur Erkundung des Landes im Osten. Fünf Männer gehen zum Pol.`,
          ok: `Mit auf fünf verkleinerter Polgruppe ging es leichter voran. Doch Johansen blieb tief verletzt zurück.`,
          ng: `Die Gruppe teilte sich, doch im Lager hing eine gedrückte Stimmung.` },
        { l: `Mit allen acht von vorn beginnen`, d: `Lass den Konflikt ruhen und zieh mit allen erneut zum Pol.`,
          ok: `Die Gruppe brach erneut auf. Doch bei jeder Entscheidung waren sich Leiter und Johansen uneins.`,
          ng: `Unterwegs spalteten sich die Meinungen, und die Gruppe zögerte. Proviant und Hunde wurden auch schneller verbraucht.`,
          tl: `Bricht mit acht Mann und offenem Konflikt erneut auf. Proviant und Hunde schwinden schneller.` }
      ],
      hist: `Amundsen nahm Johansen aus der Polgruppe. Johansen wurde mit Prestrud und Stubberud losgeschickt, um König-Eduard-VII.-Land im Osten zu erkunden. Fünf Männer sollten zum Pol gehen. Diese Behandlung soll zwischen Johansen und Amundsen dauerhaft böses Blut hinterlassen haben.`,
      lesson: `Der wahre Wert eines Anführers zeigt sich am meisten, wenn er kritisiert wird. Einen Fehler einzugestehen und das Team zusammenzuführen ist auf Dauer stärker, als Menschen mit Autorität zum Schweigen zu bringen.`,
      histTl: `Schloss Johansen aus. Fünf Männer brachen zum Pol auf.`
    },
    {
      clock: `Dezember 1911`,
      title: `Der Pol`,
      sit: `Um den 20. Oktober brachen fünf Männer mit vier Schlitten und 52 Hunden auf. Sie überquerten das Ross-Schelfeis, stiegen über einen Gletscher durch die Berge und erreichten das Polarplateau. Dort töteten sie wie geplant 24 Hunde und nannten den Ort „die Schlachterei“. Jetzt ist Mitte Dezember, und nach Koppelnavigation liegt der Pol direkt voraus. Doch wenn du nicht beweisen kannst, dass dies wirklich der Pol ist, könnte dein Anspruch später angezweifelt werden, wie beim Nordpol.`,
      rep: [
        { f: `Navigator`, t: `Messen wir die Sonnenhöhe mehrmals mit dem Sextanten, verkleinern wir den Fehler unserer Position. Laufen einige Männer auf Skiern die Umgebung ab, haben wir den Pol sicher eingekreist.` },
        { f: `Mannschaftsmitglied`, t: `Wir brauchen keine Messungen. Koppelnavigation reicht. Wir sollten rasch zurück und es der Welt verkünden.`, why: `Die Behauptungen, den Nordpol erreicht zu haben, waren in Zweifel gezogen worden. Ohne Aufzeichnung der Messungen könnte auch der Anspruch auf den Südpol angezweifelt werden.` },
        { f: `Hundeführer`, t: `Die verbliebenen Hunde sind in guter Verfassung. Wir haben genug Proviant, um die Depots auf dem Rückweg zu erreichen.` }
      ],
      inv: `Du hast den restlichen Proviant und Brennstoff geprüft. Selbst nach einigen Tagen Messungen reicht es reichlich bis zu den Depots auf dem Rückweg.`,
      adv: {
        c: `Miss wiederholt und hinterlasse eine solide Aufzeichnung. Wir sollten auch ein Zelt und einen Brief für Scotts Gruppe zurücklassen.`,
        a: `Wir sind am Ziel. Kehren wir sofort um und bringen die Nachricht einen Tag früher hinaus.`,
        d: `Um den Fehler auf das absolute Minimum zu senken, sollten wir so viele Tage auf das beste Wetter warten wie nötig und dann messen.`
      },
      flawWhy: `Ares sah nur, wie schnell sich die Nachricht verbreiten würde. Ein Anspruch ohne Beweis bedeutet nichts, wenn er später angezweifelt wird.`,
      opt: [
        { l: `Wiederholt messen, Zelt und Brief lassen, heimkehren`, d: `Lass einige Männer die Umgebung auf Skiern abfahren und wiederhole die Sonnenmessungen. Stell ein Zelt auf, hisse die Flagge und hinterlasse einen Brief für Scott. Auf dem Rückweg folge den Flaggenmarken.`,
          ok: `Am 14. Dezember standen fünf Männer am Südpol. Sie ließen die Flagge und Briefe im Zelt „Polheim“ zurück und fanden auf dem Rückweg ausnahmslos jedes Depot.`,
          ng: `Die Messungen dauerten länger als geplant. Trotzdem wurde jedes Depot auf dem Rückweg gefunden.` },
        { l: `Flagge am Koppelpunkt setzen und umkehren`, d: `Lass die Messungen aus und bring die Nachricht so schnell wie möglich hinaus.`,
          ok: `Die Gruppe kehrte rasch zurück. Doch es gab wenig Beweise für die Ankunft, und Zweifel wurden laut.`,
          ng: `Nach der Heimkehr wurde das Fehlen von Messaufzeichnungen zum Thema. Die Ankunft selbst wurde in Zweifel gezogen.`,
          tl: `Lässt die Messungen aus und kehrt um. Die Ankunft wird angezweifelt.` },
        { l: `Auf das bestmögliche Wetter warten`, d: `Bleib so viele Tage am Pol, wie nötig sind, um jeden Fehler auszuschließen.`,
          ok: `Die Aufzeichnung war perfekt. Doch der restliche Proviant begann knapp zu werden.`,
          ng: `Das Wetter schlug um, und beim Warten schwanden Proviant und Brennstoff. Der Rückweg wurde zum Kampf gegen den Hunger.`,
          tl: `Wartet tagelang am Pol, und Proviant und Brennstoff gehen fast aus.` }
      ],
      hist: `Am 14. Dezember 1911 erreichten Amundsen und vier Gefährten den Südpol. Die Männer fuhren die Umgebung auf Skiern ab und wiederholten ihre Messungen, um die Position zu bestätigen. Sie hissten die Flagge am Zelt „Polheim“ und hinterließen Briefe an Scott und an den König von Norwegen. Am 25. Januar 1912 kehrten alle fünf gemeinsam nach Framheim zurück. Scotts Fünfergruppe, die den Pol etwa einen Monat später erreichte, starb vollständig auf dem Rückweg.`,
      lesson: `In dem Moment, in dem du das Ziel erreichst, musst du den Beweis und den Heimweg sichern. Ein Erfolg ist erst vollkommen, wenn du lebend zurückkehrst und man der Nachricht glaubt.`,
      histTl: `Erreichte am 14. Dezember den Südpol. Alle kehrten ins Lager zurück.`
    }
  ]
};

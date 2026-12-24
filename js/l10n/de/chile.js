window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: 'Das Grubenunglück in Chile',
  sub: '33 Männer, 700 m unter Tage',
  year: 'August 2010',
  place: 'Mine San José, Atacama-Wüste, Chile',
  role: 'Leiter der Rettungsaktion',
  roleNote: 'An der Stelle von Bergbauminister Golborne und Einsatzleiter Sougarret',
  meters: ['Gesundheit der Kumpel', 'Tempo der Rettung', 'Vertrauen von Familien und Öffentlichkeit'],
  intro: [
    '5. August 2010. Die Atacama-Wüste im Norden Chiles.',
    'In der Mine San José werden Gold und Kupfer abgebaut. Seit Jahren gab es Warnungen wegen der Sicherheit.',
    'An jenem Nachmittag versperrte ein gewaltiger Einsturz tief in den Stollen den Weg an die Oberfläche.',
    'Du leitest die Rettungsaktion. Gerade bist du am Unglücksort angekommen.'
  ],
  endings: [
    { title: 'Alle 33 kommen heim', text: 'Als der letzte Mann an der Oberfläche stand, brandete am Eingang der Mine Jubel auf. Die ganze Welt sah zu.' },
    { title: 'Ein langer Weg', text: 'Die Kumpel wurden gerettet. Doch es dauerte viel zu lange und hinterließ tiefe Narben an Seele und Körper.' },
    { title: 'Hilfe, die nie ankam', text: 'Am Ende erreichte die Rettung nicht jeden Mann unter Tage.' }
  ],
  epilogue: 'In der Geschichte wurden alle 33 Kumpel am 13. Oktober 2010 gerettet, am 69. Tag, nachdem sie verschüttet worden waren. Die Rettung wurde live in alle Welt übertragen, und manche sagen, mehr als eine Milliarde Menschen hätten zugesehen.',
  turns: [
    {
      clock: '6. August 2010', title: 'Der Einsturz',
      sit: '33 Bergleute sind etwa 700 m unter Tage eingeschlossen. Niemand weiß, ob sie leben. Das Unternehmen, das die Mine betreibt, ist klein. Es hat wenig Rettungstechnik und wenig Geld. Am Eingang der Mine versammeln sich die ersten Familien.',
      rep: [
        { f: 'Bergbaufirma', t: 'Wir wollen die Rettung selbst leiten. Der Staat braucht sich nicht einzuschalten.' },
        { f: 'Bergbauexperte', t: 'Tief in den Stollen gibt es einen Schutzraum mit einem kleinen Notvorrat an Essen. Wenn es alle dorthin geschafft haben, könnten sie am Leben sein.' },
        { f: 'Ortsansässiger Ingenieur', t: 'Bei diesem Ausmaß des Einsturzes ist die Überlebenschance äußerst gering.', why: 'Alle 33 Männer hatten den Schutzraum und die umliegenden Stollen erreicht, und sie lebten. Pessimismus ohne solide Grundlage nimmt einer Rettung Tempo und Antrieb.' }
      ],
      inv: 'Du hast die Grubenpläne kommen lassen. Der Schutzraum liegt tiefer als die Einsturzstelle. Sind die Stollen dorthin noch intakt, besteht eine echte Chance, dass die Männer leben.',
      adv: {
        c: 'Es geht um Menschenleben. Wer die Verantwortung und die Mittel hat, sollte vortreten.',
        a: 'Der Staat sollte alles aufbieten. Sammeln wir jede Technik, die wir finden können, im In- und Ausland.',
        d: 'Statistiken über frühere Einstürze dieser Größe zeigen eine sehr niedrige Überlebensrate. Wir sollten die Mittel mit Bedacht einsetzen.'
      },
      flawWhy: 'Laplace wandte den Durchschnitt früherer Unfälle an. Er ließ die Besonderheit dieses Falls außer Acht: den Schutzraum.',
      opt: [
        { l: 'Der Staat leitet die Rettung', d: 'Der Bergbauminister fährt an den Unglücksort und überträgt den Einsatz Ingenieuren des staatlichen Kupferkonzerns Codelco. Der Staat trägt die Kosten.',
          ok: 'Der Codelco-Ingenieur André Sougarret übernahm vor Ort das Kommando. Das Zeltdorf der Familien wurde bald „Camp Esperanza“ (Lager Hoffnung) genannt.',
          ng: 'Der Staat trat vor, doch in den ersten Tagen war die Befehlskette unklar.' },
        { l: 'Der Firma überlassen und helfen', d: 'Das Unternehmen ist für den Unfall verantwortlich. Die Regierung unterstützt es aus dem Hintergrund.',
          ok: 'Die Firma gab sich Mühe, doch ihr Mangel an Technik und Geld war offensichtlich.',
          ng: 'Die Firma handelte zögerlich, und die Wut der Familien kochte über.',
          tl: 'Die Rettung bleibt der Bergbaufirma überlassen, die erste Reaktion ist langsam' },
        { l: 'Vorsichtig graben, auf Leichenbergung gefasst', d: 'Grabe langsam, um ein zweites Unglück zu vermeiden.',
          ok: 'Die Arbeiten verliefen sicher, aber viel zu langsam. Die Familien protestierten: „Gebt ihr sie auf?“',
          ng: 'Unter Tage verloren die Kumpel die Hoffnung, weil keine Hilfe kam.',
          tl: 'Man arbeitet langsam und rechnet mit Leichenbergung. Die Rettung beginnt sehr spät' }
      ],
      hist: 'Präsident Piñera entschied, dass die Regierung die Rettung leiten werde, und Bergbauminister Golborne fuhr an den Unglücksort. Der Codelco-Ingenieur André Sougarret übernahm das Kommando vor Ort.',
      lesson: 'Statistiken aus der Vergangenheit sind nur ein Ausgangspunkt. Eine Besonderheit des Einzelfalls (der Schutzraum) kann sie umstoßen.',
      histTl: 'Der Staat leitet die Rettung. Ein Codelco-Ingenieur führt vor Ort das Kommando'
    },
    {
      clock: '8. August 2010', title: 'Ein zweiter Einsturz',
      sit: 'Ein Rettungstrupp versuchte, durch einen Lüftungsschacht hinabzusteigen, doch ein zweiter Einsturz versperrte ihn. Der Weg durch die Stollen ist verloren. Es bleibt nur, von der Oberfläche aus schmale Löcher zu bohren, um die 33 Männer zu finden. Doch mit einem Bohrloch einen Schutzraum in 700 m Tiefe zu treffen, ist extrem schwer.',
      rep: [
        { f: 'Bohrmeister A', t: 'Je tiefer ein Bohrloch reicht, desto weiter weicht es vom Ziel ab. Schon ein paar Meter daneben, und es erreicht den Schutzraum nicht.' },
        { f: 'Grubenvermessungsplan', t: 'Die Pläne, die den Schutzraum zeigen, sind alt. Sie sind womöglich nicht genau.' },
        { f: 'Bohrmeister B', t: 'Stecken wir unsere gesamte Technik in ein einziges Loch, dann treffen wir mit Sicherheit.', why: 'Bei der echten Suche gingen viele Bohrungen daneben. Auch die Pläne enthielten Fehler. Hätte man auf ein einziges Loch gesetzt, hätte jeder Fehlschlag Tage gekostet.' }
      ],
      inv: 'Du hast frühere Bohrprotokolle geprüft. Bei 700 m ist eine Abweichung von einigen Metern normal. Der Plan sollte damit rechnen, dass Bohrungen danebengehen.',
      adv: {
        c: 'Wir sollten davon ausgehen, dass manche danebengehen, und viele Löcher gleichzeitig bohren.',
        a: 'Vergesst die Löcher. Räumt den Stollen frei. Ist er offen, retten wir alle auf einmal.',
        d: 'Bohrmeister B ist sehr zuversichtlich. Bündeln wir die Mittel auf ein Loch, erreichen wir sie in kürzester Zeit.'
      },
      flawWhy: 'Laplace behandelte die „Zuversicht“ des Bohrmeisters, als wäre sie eine Wahrscheinlichkeit. Die verlorene Zeit bei einem Fehlschlag rechnete er nicht ein.',
      opt: [
        { l: 'Viele Suchbohrungen gleichzeitig starten', d: 'Rechne damit, dass manche danebengehen, und bohre viele Löcher parallel.',
          ok: 'Viele Bohrungen gingen daneben. Doch am 22. August erreichte eine endlich einen Stollen nahe dem Schutzraum.',
          ng: 'Loch um Loch ging daneben, und unter den Familien machte sich Verzweiflung breit. Trotzdem wurde weitergebohrt.' },
        { l: 'Ein einziges Loch präzise bohren', d: 'Gib dem besten Bohrmeister die beste Ausrüstung und lass ihn ein Loch bohren.',
          ok: 'Wie durch ein Wunder traf das einzige Loch. Beim Gedanken an einen Fehlschlag bricht dir noch immer der Schweiß aus.',
          ng: 'Das Loch verfehlte den Schutzraum um einige Meter. Das erneute Bohren kostete eine Woche.',
          tl: 'Die Suche beschränkt sich auf ein Loch, das danebengeht. Eine Woche geht verloren' },
        { l: 'Eingestürzten Stollen weiter räumen', d: 'Öffnet sich der Stollen, können alle auf einmal gerettet werden.',
          ok: 'Die Räumung kam zentimeterweise voran. Doch noch immer fällt Gestein, und die Gefahr ist groß.',
          ng: 'Während der Räumung kam es zu einem weiteren Einsturz, und die Arbeiten wurden abgebrochen.',
          tl: 'Die Räumung des Stollens geht weiter, doch die Einstürze halten an' }
      ],
      hist: 'Das Rettungsteam bohrte viele Suchlöcher gleichzeitig. Die meisten gingen daneben, doch am 22. August stieß ein Bohrer in einen Stollen durch. Als er heraufgezogen wurde, war ein mit roter Tinte geschriebener Zettel an den Bohrkopf gebunden: „Estamos bien en el refugio los 33“ („Uns 33 im Schutzraum geht es gut“).',
      lesson: 'Ist die Unsicherheit groß, kann es sicherer sein, öfter zu versuchen, als einen einzigen Versuch zu verfeinern.',
      histTl: 'Eine Suchbohrung bricht durch. „Uns 33 im Schutzraum geht es gut“'
    },
    {
      clock: '22. August 2010', title: 'Erste Mahlzeit seit 17 Tagen',
      sit: 'Alle 33 Männer sind nachweislich am Leben. Der Schutzraum enthielt nur Notvorräte für wenige Tage. Sie haben sie 17 Tage lang gestreckt und jeweils ein paar Löffel Thunfisch aus der Dose geteilt. Ihre einzige Verbindung nach oben ist ein Loch von knapp über 10 cm Breite. Versorgung kann darin in langen, dünnen Kapseln namens „Palomas“ (Tauben) hinabgeschickt werden.',
      rep: [
        { f: 'Ärzteteam', t: 'Plötzlich viel Essen nach langem Hungern kann das „Refeeding-Syndrom“ auslösen, das tödlich sein kann.' },
        { f: 'Familien', t: 'Bitte lasst sie sich so bald wie möglich satt essen.' },
        { f: 'Hilfsanbieter', t: 'Schickt sofort reichlich feste Nahrung, dann kommen sie schnell wieder zu Kräften.', why: 'Plötzliche reichliche Ernährung nach dem Hungern kann die Elektrolyte im Blut verschieben und Herzversagen und andere Probleme verursachen. Das Ärzteteam begann die Ernährung wieder schrittweise.' }
      ],
      inv: 'Du hast auch Experten der NASA um Rat gefragt (die NASA half tatsächlich bei der medizinischen und psychologischen Betreuung). Sie stimmten zu: Die Ernährung sollte schrittweise wieder beginnen.',
      adv: {
        c: 'Sie haben 17 Tage durchgehalten. Schicken wir ihnen, wie die Familien es wünschen, sofort eine richtige Mahlzeit.',
        a: 'Die Rettung ist noch weit. Spart Vorräte und lasst sie mit dem Nötigsten auskommen.',
        d: 'Die medizinische Fachliteratur zeigt, dass ein stufenweiser Neubeginn das geringste Komplikationsrisiko birgt.'
      },
      flawWhy: 'Minerva stellte die Gefühle der Familien und gute Absichten an erste Stelle. Sie übersah eine medizinische Gefahr, die man mit guten Absichten allein nicht erkennt.',
      opt: [
        { l: 'Langsam mit Glukose und Wasser beginnen', d: 'Beginne mit Flüssigkeit, Glukoselösung und Nährgel. Gehe über mehrere Tage zu fester Nahrung über.',
          ok: 'Die Kumpel nahmen allmählich wieder zu. Niemand erlitt Komplikationen.',
          ng: 'Die Erholung verlief langsam, doch ernste Komplikationen blieben aus.' },
        { l: 'Sofort reichlich feste Nahrung schicken', d: 'Belohne sie für 17 Tage Hunger.',
          ok: 'Die meisten erholten sich, doch einige erkrankten, und das Ärzteteam schränkte eilig ihr Essen ein.',
          ng: 'Mehrere Männer erkrankten schwer. Ursache waren die plötzlichen Mahlzeiten.',
          tl: 'Eine plötzliche Essensflut macht mehrere Männer schwer krank' },
        { l: 'Bis zur Rettung nur Minimalrationen', d: 'Die Vorräte sind begrenzt. Spare sie.',
          ok: 'Die Kumpel hielten durch, doch ihre Kräfte kehren nur langsam zurück.',
          ng: 'Unter den geschwächten Kumpeln breiteten sich Krankheit und Gereiztheit aus.',
          tl: 'Die Versorgung bleibt minimal, und die Kumpel kommen nicht zu Kräften' }
      ],
      hist: 'Das Ärzteteam gab zuerst Glukoselösung und Flüssigkeit und ging dann über mehrere Tage zu fester Nahrung über. Ärzte und Psychologen der NASA standen beratend zur Seite. Die Palomas brachten Briefe, Medikamente und sogar kleine Videogeräte unter Tage.',
      lesson: 'Gerade bei Entscheidungen aus Mitgefühl wird die Prüfung der Fachrisiken am ehesten übersprungen.',
      histTl: 'Die Ernährung beginnt schrittweise. Die NASA hilft bei der medizinischen Betreuung'
    },
    {
      clock: 'Ende August 2010', title: 'Drei Rettungspläne',
      sit: 'Um die Männer heraufzuholen, musst du ein Loch bohren, das breit genug für einen Menschen ist. Es gibt drei Möglichkeiten. Plan A bohrt mit einem Großlochbohrer senkrecht nach unten. Er ist sicher, aber langsam. Plan B weitet ein vorhandenes Suchloch mit einem Bohrhammer auf. Er könnte schnell sein. Plan C nutzt eine riesige Ölbohranlage. Er könnte der schnellste sein, doch der Aufbau braucht Zeit. Alle kosten enorme Summen. Die Familien wollen wissen: „Wann kommen sie heraus?“',
      rep: [
        { f: 'Team Plan A', t: 'Er ist zuverlässig, aber frühestens im November oder Dezember fertig.' },
        { f: 'Team Plan B', t: 'Wenn wir unter Tage auf die Stahlstützen treffen, könnte der Bohrer brechen.' },
        { f: 'Finanzbeauftragter', t: 'Alle drei Pläne gleichzeitig verdreifachen die Kosten. Ein Plan genügt.', why: 'In Wirklichkeit kam Plan B zuerst an, obwohl sein Bohrer unterwegs brach. Hätte man nur einen Plan gewählt, hätte dessen Ausfall Wochen oder Monate gekostet.' }
      ],
      inv: 'Du hast die Grundlagen jeder Schätzung geprüft. Bei jedem Plan gibt es mehrere Dinge, die ihn mittendrin stoppen könnten.',
      adv: {
        c: 'Niemand weiß, welcher gelingt. Als Preis für Menschenleben sind dreifache Kosten nicht zu viel.',
        a: 'Setzt alles auf den schnellsten Plan und holt sie auch nur einen Tag früher heraus.',
        d: 'Für das beste Kosten-Nutzen-Verhältnis sollten wir uns auf Plan A konzentrieren, der die höchste Erfolgschance hat.'
      },
      flawWhy: 'Laplace stellte das Kostensparen an erste Stelle. Er multiplizierte nicht die Wahrscheinlichkeit, dass ein Plan stockt, mit der Zeit, die dann verloren ginge.',
      opt: [
        { l: 'Auf den sichersten Plan A setzen', d: 'Halte die Kosten niedrig und bohre auf die bewährte Art.',
          ok: 'Plan A kam stetig voran. Doch die Rettung dürfte sich nun in den Dezember verschieben.',
          ng: 'Selbst Plan A traf auf unerwartet hartes Gestein, was weitere Verzögerungen brachte.',
          tl: 'Die Rettung stützt sich auf nur einen Plan und verschiebt sich ans Jahresende' },
        { l: 'Alle drei Pläne gleichzeitig starten', d: 'Das verdreifacht die Kosten, aber nur einer muss gelingen. Sag den Familien zurückhaltend: „Es kann bis Weihnachten dauern.“',
          ok: 'Der Bohrer von Plan B traf eine Stahlstütze und brach unterwegs. Er wurde repariert, bohrte weiter und brach am 9. Oktober durch. Das war mehr als zwei Monate früher als dein vorsichtig genannter Termin.',
          ng: 'Jeder Plan hatte Probleme. Doch weil sie parallel liefen, stand die Arbeit nie still.' },
        { l: 'Auf Plan C setzen, evtl. am schnellsten', d: 'Setze alles daran, sie auch nur einen Tag früher herauszuholen.',
          ok: 'Der Aufbau von Plan C dauerte lange, doch als die Bohrung lief, ging es schnell.',
          ng: 'Der Aufbau der Riesenanlage von Plan C dauerte weit länger als erwartet.',
          tl: 'Die Wette auf Plan C rächt sich. Verzögerungen beim Aufbau halten die Rettung auf' }
      ],
      hist: 'Die Regierung verfolgte alle drei Pläne gleichzeitig. Zunächst sagte sie den Familien, die Rettung „könnte bis Weihnachten dauern“. Der Bohrer von Plan B brach unterwegs, doch er war der erste, der am 9. Oktober durchbrach.',
      lesson: 'Wenn ein Scheitern nicht infrage kommt, wähle Reserven statt Effizienz. Auch eine zurückhaltende Prognose ist eine Entscheidung, die Vertrauen schützt.',
      histTl: 'Drei Pläne parallel. Plan B bricht als Erster durch'
    },
    {
      clock: '12. Oktober 2010', title: 'Wer kommt zuerst nach oben?',
      sit: 'Die Rettungskapsel „Fénix“ (Phönix) ist bereit. Sie ist etwa 53 cm breit. Sie wird die Männer einzeln heraufholen, jede Fahrt dauert mehr als zehn Minuten. Zuerst fährt ein Retter hinab. Die Frage ist, in welcher Reihenfolge die 33 heraufgeholt werden. Unter Tage hat Schichtführer Luis Urzúa 69 Tage lang die Rationen verwaltet und die Gruppe zusammengehalten.',
      rep: [
        { f: 'Ärzteteam', t: 'Wird jemandem in der Kapsel schlecht, können wir nichts tun. Die ersten sollten Männer sein, die mit Problemen fertigwerden.' },
        { f: 'Technikteam', t: 'Bei den ersten Fahrten zeigen sich Probleme der Kapsel am wahrscheinlichsten.' },
        { f: 'Öffentliche Meinung', t: 'Die ganze Welt verfolgt die Übertragung. Viele sagen, die Schwächsten sollten zuerst heraus.', why: 'Die ersten Fahrten waren zugleich Testfahrten der Kapsel. Ging etwas schief, hätte ein geschwächter Mann nicht damit umgehen können. Das Ärzteteam entschied, dass die ersten Männer stark und besonnen sein sollten.' }
      ],
      inv: 'Du hast den Ablauf mit dem Technikteam durchgesprochen. Versagt bei den ersten Fahrten etwas, kommt es darauf an, ob der Mann in der Kapsel melden kann, was geschieht, und selbst damit fertigwird.',
      adv: {
        c: 'Wir sollten zuerst die Schwächsten retten. Das ist die natürliche, menschliche Reihenfolge.',
        a: 'Die ersten Fahrten sind zugleich Kapseltests. Schickt zuerst die Männer, die noch gut beweglich sind.',
        d: 'In puncto Fairness ruft das Losen am wenigsten Einwände hervor.'
      },
      flawWhy: 'Minervas Instinkt fühlt sich richtig an. Doch sie übersah das technische Risiko: Die ersten Fahrten waren auch Testfahrten der Kapsel.',
      opt: [
        { l: 'Erst Starke und Besonnene, Anführer zuletzt', d: 'Zuerst Männer, die fit sind und klar berichten können. Dann die Schwächeren. Urzúa, der Anführer, kommt als Letzter herauf.',
          ok: 'Florencio Ávalos erreichte als Erster die Oberfläche. Etwa 22 Stunden später stand Urzúa als Letzter oben und umarmte den Präsidenten. Alle 33 Männer wurden gerettet.',
          ng: 'Unterwegs musste die Kapsel nachjustiert werden. Trotzdem erreichten alle sicher die Oberfläche.' },
        { l: 'Zuerst die Schwächsten heraufholen', d: 'Rette die am stärksten gefährdeten Leben, und rette sie sicher.',
          ok: 'Die Kapsel arbeitete problemlos, und die schwächeren Männer erreichten sicher die Oberfläche.',
          ng: 'Bei der ersten Fahrt blieb die Kapsel auf halbem Weg stecken, und dem Kumpel darin wurde schlecht.',
          tl: 'Die Schwächsten kommen zuerst, und ein Kapseldefekt führt zu einer gefährlichen Lage' },
        { l: 'Das Los ziehen lassen', d: 'Nutze ein faires Verfahren, über das sich niemand beschweren kann.',
          ok: 'Niemand beschwerte sich über die Reihenfolge. Alle erreichten die Oberfläche.',
          ng: 'Der Kumpel, der das erste Los zog, war unwohl und wurde mit einer kleinen Störung der Kapsel nicht fertig.',
          tl: 'Die Reihenfolge der Rettung wird ausgelost' }
      ],
      hist: 'Spät in der Nacht des 12. Oktober fuhr der Retter Manuel González als Erster hinab. Der erste heraufgeholte Kumpel war Florencio Ávalos, der fit und besonnen war. Der letzte war Schichtführer Luis Urzúa. Am 13. Oktober wurden alle 33 Männer in etwa 22 Stunden gerettet. Es war der 69. Tag seit der Verschüttung.',
      lesson: 'Die „richtige Reihenfolge“ wird nicht allein durch Werte bestimmt. Sie hängt davon ab, was in diesem Moment das größte Risiko ist.',
      histTl: 'Tag 69: Alle 33 Männer gerettet'
    }
  ]
};

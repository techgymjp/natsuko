window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `Der Große Brand von London`,
  sub: `Vier Tage Feuer`,
  year: `September 1666`,
  place: `Whitehall Palace, London, England`,
  role: `König von England`,
  roleNote: `An der Stelle von Karl II. Du kannst die Brandbekämpfung auch deinem Bruder Jakob, Herzog von York, übertragen.`,
  meters: [`Schadensbegrenzung`, `Sicherheit der Menschen`, `Ordnung und Vertrauen`],
  intro: [
    `September 1666. London erholt sich erst allmählich von der Großen Pest des Vorjahres.`,
    `Innerhalb der alten Mauern der City drängen sich Häuser aus Holz und Lehmputz an engen Gassen. Nach einem trockenen Sommer ist die ganze Stadt knochentrocken.`,
    `England liegt im Krieg mit den Niederländern und den Franzosen, und die Londoner werden Fremden gegenüber immer argwöhnischer.`,
    `Du bist König Karl II. Am Sonntag, dem 2. September, trifft die Nachricht ein, dass im Osten der City ein Feuer ausgebrochen ist.`
  ],
  endings: [
    { title: `Aus der Asche`, text: `Viele Häuser gingen verloren. Doch das Feuer wurde aufgehalten, und die Menschen begannen, dem Wort des Königs vertrauend, sich aus den Trümmern zu erheben.` },
    { title: `Eine Hauptstadt in Asche`, text: `Das Feuer ist endlich aus. Doch die Verluste sind gewaltig, und Angst und Zorn der Menschen schwelen weiter.` },
    { title: `Verbranntes Vertrauen`, text: `Das Feuer brannte die Stadt bis auf den Grund nieder. In den Herzen der Überlebenden blieb nur Misstrauen gegen ihren König und ihre Nachbarn.` }
  ],
  epilogue: `In der Geschichte brach das Feuer in den frühen Stunden des 2. September aus und war um den 6. herum größtenteils gelöscht. Etwa 13.000 Häuser, 87 Pfarrkirchen und die St.-Paul's-Kathedrale verbrannten. Rund 70.000 Menschen sollen ihr Zuhause verloren haben. Nur sehr wenige Todesfälle wurden verzeichnet, doch der Tod armer Menschen wurde selten aufgeschrieben, sodass die wahre Zahl unbekannt ist. Beim Wiederaufbau verlangten neue Vorschriften, Häuser aus Ziegel oder Stein zu bauen. Die St.-Paul's-Kathedrale wurde nach einem Entwurf von Christopher Wren neu errichtet.`,
  turns: [
    {
      clock: `Sonntag 2. September, morgens`,
      title: `Das Feuer in der Pudding Lane`,
      sit: `Gegen 1 Uhr nachts brach in der Bäckerei von Thomas Farriner in der Pudding Lane nahe der London Bridge ein Feuer aus. Der Lord Mayor, Sir Thomas Bloodworth, kam zum Brandort. Er soll das Feuer heruntergespielt und gezögert haben, Häuser einreißen zu lassen, um die Ausbreitung zu stoppen. Häuser einzureißen könnte bedeuten, die Eigentümer dafür entschädigen zu müssen. Von starkem Ostwind getrieben, greift das Feuer auf die Lagerhäuser an der Themse über. Nach altem Brauch sind Brände in der City Sache des Lord Mayor und der Beamten der City.`,
      rep: [
        { f: `Beamter des Navy Board`, t: `Das Feuer hat sich fast bis zur London Bridge ausgebreitet. Werden nicht Häuser in Windrichtung eingerissen, um ihm den Weg abzuschneiden, hört es nicht auf.` },
        { f: `Beamter der City`, t: `Der Lord Mayor sagt, es sei nichts Großes. Überlasst die Angelegenheiten der City der City, und bis Mittag ist es aus.`, why: `Lord Mayor Bloodworth soll das Feuer heruntergespielt haben. Doch zwischen trockenen Holzhäusern und bei starkem Ostwind war der Brand für Handspritzen und Eimer bereits zu stark.` },
        { f: `Offizier der Garde`, t: `Schickt ihr die Garde, kann sie beim Einreißen helfen. Doch das hieße, in die Rechte der City einzugreifen.` }
      ],
      inv: `Du hast von einem hohen Punkt im Palast nach Osten schauen lassen. Der Rauch zieht sich weit den Fluss entlang, und das Feuer hat mehrere Straßen erfasst. Das sieht nicht nach einem Brand aus, der bis Mittag gelöscht ist.`,
      adv: {
        c: `Achte die Rechte der City, aber befiehl als König, die Häuser einzureißen. Es ist klug, einen Zusammenstoß mit der City zu vermeiden.`,
        a: `Auf den Lord Mayor ist kein Verlass. Übertrage jetzt sofort dem Herzog von York und der Garde die Brandbekämpfung.`,
        d: `Die Beamten vor Ort erwarten, dass es bis Mittag aus ist. Ein Eingreifen der Krone scheint nicht nötig.`
      },
      flawWhy: `Laplace übernahm den Optimismus der Beamten ungeprüft als Schätzung. Er ließ außer Acht, was an diesem Feuer besonders war: eine Stadt aus trockenen Holzhäusern und ein starker Wind.`,
      opt: [
        { l: `Abriss befehlen, Soldaten anbieten`, d: `Schicke einen Boten mit dem Befehl, im Namen des Königs Häuser einzureißen. Biete Soldaten zur Hilfe an, lass das Kommando aber beim Lord Mayor.`,
          ok: `Der Befehl des Königs erreichte den Lord Mayor. Die ersten Häuser fielen, doch es fehlte an Händen, und die Arbeit ging zu langsam.`,
          ng: `Der Lord Mayor klagte, die Leute gehorchten ihm nicht. Der Abriss konnte mit dem Feuer nicht Schritt halten.` },
        { l: `Sofort dem Herzog von York übergeben`, d: `Schicke die Garde und lass sie unter dem Kommando des Herzogs von York Häuser im Weg des Feuers einreißen. Bitte die Beamten der City um Mitarbeit.`,
          ok: `Die Garde half beim Abriss, und schon am ersten Tag begann man, dem Feuer den Weg abzuschneiden.`,
          ng: `Die Beamten der City verübelten die königliche Einmischung. Das Kommando zerfiel in zwei Teile, und am Brandort herrschte Verwirrung.`,
          tl: `Der Herzog von York übernimmt am ersten Tag das Kommando. Die Garde beginnt, Häuser einzureißen.` },
        { l: `Der City überlassen und im Palast warten`, d: `Ein Brand in der City ist Sache der City. Warte auf Berichte.`,
          ok: `Das Feuer brannte auch nach Mittag weiter. Die Krone handelte erst, als es sich weit ausgebreitet hatte.`,
          ng: `Über Nacht verschlang das Feuer den Osten der City. Die Menschen begannen zu flüstern: „Was tut der König?“`,
          tl: `Der König schaut der Reaktion der City nur zu. Das Feuer breitet sich über Nacht weit aus.` }
      ],
      hist: `Karl II. erfuhr von dem Feuer durch Samuel Pepys, einen Beamten des Navy Board, der in den Palast kam. Über Pepys befahl der König dem Lord Mayor, Häuser einzureißen, um das Feuer zu stoppen, und kündigte Soldaten an. Am ersten Tag blieb die Bekämpfung jedoch dem Lord Mayor überlassen. Er soll geklagt haben, die Leute gehorchten ihm nicht, und der Abriss konnte mit dem Feuer nicht Schritt halten.`,
      lesson: `Zuständigkeiten und Herkommen zu schonen, kann die erste Reaktion auf eine Krise lähmen. Das Tempo soll die Geschwindigkeit des Feuers vorgeben, nicht die Grenzen der Befugnisse.`,
      histTl: `Befahl dem Lord Mayor den Abriss, ließ das Kommando am ersten Tag aber bei der City`
    },
    {
      clock: `Montag 3. September`,
      title: `Ein einziges Kommando`,
      sit: `Das Feuer hat sich über Nacht ausgebreitet. Öl, Talg und Holz in den Lagerhäusern an der Themse brennen, und der starke Ostwind trägt Funken nach Westen. Das Kommando des Lord Mayor ist zusammengebrochen, und die Straßen sind verstopft von Menschen, die ihre Habe hinaustragen wollen. Du hast beschlossen, deinem Bruder Jakob, Herzog von York, die Brandbekämpfung zu übertragen. Die Frage ist, wie das Feuer zu stoppen ist.`,
      rep: [
        { f: `Offizier der Garde`, t: `Die Straßen sind voll von Karren mit Hausrat. Die Männer, die Häuser einreißen sollen, kommen nicht zum Brandort durch.` },
        { f: `Fährmann`, t: `Der Fluss ist überfüllt mit Booten voller Habe. Der Preis für ein Boot ist in die Höhe geschossen.` },
        { f: `Sprecher der Hausbesitzer`, t: `Wer bezahlt uns die Häuser, die ihr einreißt? Kurz vor hier wird das Feuer haltmachen. Reißt nur die Häuser ein, die gleich brennen.`, why: `Das Feuer sprang über die engen Gassen. Lücken, die erst dicht vor den Flammen geschlagen wurden, wurden oft eingeholt, bevor der Abriss fertig war.` }
      ],
      inv: `Du hast die gestern eingerissenen Stellen prüfen lassen. Die dicht vor dem Feuer geschlagenen Lücken waren von Funken übersprungen worden, bevor der Abriss beendet war.`,
      adv: {
        c: `Wer Häuser einreißt, zieht den Groll ihrer Bewohner auf sich. Beschränken wir uns auf die Häuser, die gleich brennen.`,
        a: `Wir sollten das Kommando beim Herzog von York bündeln, Arbeiter sammeln und Häuser auf einen Schlag einreißen.`,
        d: `Die verstopften Straßen halten die Arbeit auf. Bringen wir erst die Menschen hinaus, geht auch die Arbeit schneller.`
      },
      flawWhy: `Minerva stellte es an erste Stelle, den Zorn der Hausbesitzer zu meiden. Ihr entging die Gefahr, dass der Abriss mit dem Tempo des Feuers nicht Schritt halten konnte.`,
      opt: [
        { l: `Feuerposten einrichten, Arbeiter anwerben`, d: `Richte unter dem Herzog von York Feuerposten in der Stadt ein. Besetze sie mit Höflingen und Beamten und gewinne Arbeiter mit Essen und Lohn.`,
          ok: `Der Herzog von York ritt unablässig von Posten zu Posten. Die verstreuten Anstrengungen der Menschen fanden allmählich zusammen.`,
          ng: `Die Posten standen, doch das Feuer war so wild, dass es eine Lücke nach der anderen übersprang.` },
        { l: `Nur gleich brennende Häuser einreißen`, d: `Verärgere die Hausbesitzer nicht und beschränke die Arbeit auf die Häuser dicht vor dem Feuer.`,
          ok: `Die Klagen der Hausbesitzer blieben klein. Doch das Feuer übersprang die schmalen Lücken immer wieder.`,
          ng: `Das Feuer holte die Arbeit ein, bevor die Lücken fertig waren. Die eingerissenen wie die stehenden Häuser brannten.`,
          tl: `Der Abriss bleibt minimal, doch das Feuer springt über eine Lücke nach der anderen.` },
        { l: `Erst evakuieren, später einreißen`, d: `Lass Soldaten und Beamte die Straßen räumen und Menschen samt Habe vor die Mauern bringen.`,
          ok: `Die Staus in den Straßen lösten sich, und viele entkamen sicher. Doch unterdessen rückte das Feuer weiter nach Westen.`,
          ng: `Die Evakuierung kam voran, doch der verzögerte Abriss ließ das Feuer stärker werden.`,
          tl: `Die Evakuierung geht vor, der Abriss wird verschoben. Das Feuer breitet sich weiter nach Westen aus.` }
      ],
      hist: `Am 3. September übertrug Karl II. Jakob, dem Herzog von York, die Brandbekämpfung. In der Stadt wurden Feuerposten eingerichtet und Arbeiter gesammelt. Der Herzog soll selbst an den Brandstellen unterwegs gewesen sein. Dennoch war das Feuer nicht zu stoppen, und noch am selben Tag brannte die Royal Exchange nieder.`,
      lesson: `Ist das Kommando gespalten, vereine es zuerst. Ein System, das Arbeiter gewinnt, bewegt Menschen stärker als Befehle.`,
      histTl: `Der Herzog von York übernahm die Brandbekämpfung und richtete Feuerposten ein`
    },
    {
      clock: `Dienstag 4. September`,
      title: `Schießpulver`,
      sit: `Das Feuer dringt in den Westen der City vor und droht die St.-Paul's-Kathedrale zu erreichen. Häuser von Hand einzureißen geht nicht schnell genug. Im Osten nähern sich die Flammen dem Tower of London, wo große Mengen Schießpulver lagern. Weiter unten an der Themse haben die Werften der Marine Arbeiter, die mit Schießpulver umzugehen wissen.`,
      rep: [
        { f: `Vorarbeiter der Marinewerft`, t: `Sprengen wir Häuser mit Schießpulver, schlagen wir um ein Vielfaches schneller breite Lücken als beim Einreißen von Hand.` },
        { f: `Besatzung des Tower of London`, t: `Erreicht das Feuer das Pulvermagazin des Tower, fliegt das ganze Viertel darum in die Luft.` },
        { f: `Ratsherr der City`, t: `Häuser zu sprengen, zerstört Heime, die noch gar nicht brennen. Die Entschädigung wäre ungeheuer teuer. Reißt weiter von Hand ein, dann hört das Feuer bald auf.`, why: `An jenem Tag wurde das Feuer im Westen der City stärker, und in der Nacht brannte die St.-Paul's-Kathedrale nieder. Das Einreißen von Hand konnte mit dem Tempo des Feuers nicht mehr Schritt halten.` }
      ],
      inv: `Du hast die Werftarbeiter zur Probe ein Haus sprengen lassen. Eine Lücke, für die man von Hand einen halben Tag bräuchte, tat sich mit einem Schlag auf.`,
      adv: {
        c: `Vielleicht können wir das Feuer nicht mehr stoppen. Wir sollten all unsere Kraft darauf richten, die Menschen hinauszubringen.`,
        a: `Nutze das Schießpulver. Sprengen wir zuerst die Umgebung des Tower, schützen wir auch das Magazin.`,
        d: `Rechnet man Sprengkosten und Entschädigung ein, ist der Verlust beim Einreißen von Hand geringer.`
      },
      flawWhy: `Laplace verglich nur die sichtbaren Kosten der Entschädigung. Er zählte die Häuser nicht mit, die verbrennen würden, weil der Abriss zu spät kam.`,
      opt: [
        { l: `Mit Marinepulver breite Schneisen sprengen`, d: `Rufe Arbeiter und Pulver von den Marinewerften und sprenge Häuser rund um den Tower of London und im Weg des Feuers. Der König und der Herzog von York stehen am Brandort.`,
          ok: `Das Feuer konnte die breiten Sprenglücken nicht überwinden. Der Tower of London war gerettet.`,
          ng: `Die ersten Sprengungen ließen zu schmale Lücken, und das Feuer sprang hinüber. Dennoch hielt das Gebiet um den Tower.` },
        { l: `Weiter von Hand einreißen`, d: `Bleib bei der bisherigen Methode, damit keine Häuser zerstört werden, die nicht brennen.`,
          ok: `Der Abriss ging weiter, konnte mit dem Feuer aber kaum mithalten.`,
          ng: `Das Feuer holte den Abriss ein, und eine Lücke nach der anderen wurde durchbrochen.`,
          tl: `Kein Schießpulver, es wird weiter von Hand eingerissen. Das Feuer breitet sich weiter nach Westen aus.` },
        { l: `Stadt aufgeben, Menschen vor die Mauern`, d: `Gib es auf, das Feuer zu stoppen, und lass Soldaten und Beamte die Evakuierung leiten.`,
          ok: `Viele Menschen entkamen sicher. Doch da niemand es aufhielt, drang das Feuer tief in die Stadt vor.`,
          ng: `Die Flüchtlingszüge gerieten in Verwirrung, und unterdessen erreichte das Feuer die westlichen Vororte.`,
          tl: `Die Brandbekämpfung wird zugunsten der Evakuierung aufgegeben. Das Feuer greift über die City hinaus.` }
      ],
      hist: `Um diese Zeit begann man, mit Schießpulver zu sprengen. Rund um den Tower of London sprengten Arbeiter der Marinewerften Häuser und retteten das Pulvermagazin. Karl II. und der Herzog von York sollen zum Brandort gegangen sein, eigenhändig Eimer weitergereicht und die Arbeiter angefeuert haben. In jener Nacht brannte die St.-Paul's-Kathedrale nieder. Dann legte sich der Ostwind, und die Schneisen begannen das Feuer aufzuhalten.`,
      lesson: `Wer nur die sichtbaren Verluste vergleicht, übersieht die Verluste des Nichtstuns. Wäge den Schmerz des Einreißens und den des Verbrennens auf derselben Waage.`,
      histTl: `Ließ mit Marinepulver Häuser sprengen, um Schneisen zu schlagen`
    },
    {
      clock: `Mittwoch 5. September`,
      title: `Die Menschen auf den Feldern`,
      sit: `Das Feuer wird allmählich schwächer. Doch Zehntausende, die ihr Zuhause verloren haben, drängen sich in Moorfields gleich nördlich der Mauern und auf den weiter nördlich gelegenen Feldern von Islington und Highgate. Es fehlt an Zelten und Essen. Auch die Backöfen und Märkte sind verbrannt. Die Herbstnächte sind kalt.`,
      rep: [
        { f: `Friedensrichter`, t: `Lassen wir Lebensmittel aus den nahen Dörfern und Städten bringen, können wir Märkte vor den Mauern eröffnen.` },
        { f: `Gemeindepfarrer`, t: `Die verschonten Kirchen haben angeboten, die Habe der Menschen aufzubewahren.` },
        { f: `Offizier der Garde`, t: `Die Menschenmengen auf den Feldern stehen kurz vor dem Aufruhr. Man hält sie nur nieder, wenn man sie mit Soldaten umstellt.`, why: `Die meisten auf den Feldern brachten es gerade noch fertig, ihre Habe zu hüten und zusammenzurücken. Es gab Angst und Zorn, doch das meiste kam daher, dass sie weder Essen noch Schlafplatz hatten.` }
      ],
      inv: `Du hast jemanden auf die Felder geschickt, um nachzusehen. Die Menschen sitzen erschöpft auf dem Boden. Sie sind unruhig, weil sie weder Essen noch einen Schlafplatz haben.`,
      adv: {
        c: `Was den Menschen fehlt, ist Essen. Lassen wir Brot aus den Nachbargrafschaften bringen und eröffnen Märkte.`,
        a: `Eine verstörte Menge könnte der Funke für das nächste Unheil sein. Stell zuerst Soldaten zur Wache auf und halte Ordnung.`,
        d: `Die königlichen Vorräte reichen für ein paar Tage. Sie direkt auszugeben, ist der schnellste Weg, Essen zu den Menschen zu bringen.`
      },
      opt: [
        { l: `Märkte eröffnen, Brot heranschaffen`, d: `Lass die Nachbargrafschaften Brot schicken und eröffne vorläufige Märkte vor den Mauern. Befiehl anderen Städten, die Obdachlosen aufzunehmen und sie ihr Gewerbe ausüben zu lassen.`,
          ok: `Brot kam vom Land, und an den Märkten bildeten sich Schlangen. Ein wenig Ruhe kehrte in die Gesichter zurück.`,
          ng: `Das Essen kam an, doch die Verteilung konnte nicht mithalten, und auf den Feldern prügelte man sich darum.` },
        { l: `Königliche Vorräte direkt verteilen`, d: `Lass Beamte Essen aus den Palastvorräten an die Menschen auf den Feldern ausgeben.`,
          ok: `Die Menschen waren dankbar für das Essen des Königs. Doch es gibt nur so viel, und es reicht nicht lange.`,
          ng: `Die Menge stürmte die Ausgabestellen, und Menschen wurden verletzt. Der Zorn über den Mangel blieb.`,
          tl: `Die Krone verteilt selbst Essen, doch es reicht nicht, und es kommt zum Chaos.` },
        { l: `Die Menschen mit Soldaten umstellen`, d: `Umstelle die Felder mit Soldaten, um einen Aufruhr zu verhindern, und beschränke Kommen und Gehen.`,
          ok: `Es gab keinen Aufruhr. Doch auf Feldern, die kein Essen erreichte, wurden die Menschen schwächer.`,
          ng: `Der Zorn der von Soldaten umstellten Menschen kochte über, und hier und da brachen Handgemenge aus.`,
          tl: `Die Obdachlosen werden von Soldaten eingezäunt. Zorn und Krankheit breiten sich aus.` }
      ],
      hist: `Der König befahl den Nachbargrafschaften, Brot zu schicken und Märkte vor den Mauern zu eröffnen. Er erlaubte den Menschen auch, ihre Habe in Kirchen und anderen Gebäuden unterzubringen. Andere Städte bat er, die Obdachlosen aufzunehmen und sie ihr Gewerbe ausüben zu lassen. Dennoch lebten viele noch lange auf den Feldern oder in notdürftigen Hütten.`,
      lesson: `Wenn viele Menschen in Not sind, liefere ihnen, was ihnen fehlt, bevor du versuchst, sie zu bändigen. Der meiste Zorn entsteht aus Mangel.`,
      histTl: `Ließ Brot vom Land schicken und eröffnete vorläufige Märkte`
    },
    {
      clock: `Mittwoch 5. bis Donnerstag 6. September`,
      title: `Gerüchte`,
      sit: `Das Feuer ist fast gelöscht. Doch in der Stadt verbreiten sich Gerüchte: „Franzosen und Niederländer haben den Brand gelegt.“ „Es ist eine katholische Verschwörung.“ Fremde werden auf den Straßen von Mobs angegriffen, und manche sollen beinahe getötet worden sein. Du willst gerade nach Moorfields aufbrechen, wo sich die Obdachlosen gesammelt haben.`,
      rep: [
        { f: `Friedensrichter von Westminster`, t: `Fremde werden von Mobs angegriffen. Beamte haben einige von ihnen zu ihrem Schutz in Gewahrsam genommen.` },
        { f: `Hauptmann der Miliz`, t: `Es gibt ganz bestimmt eine Bande von Ausländern, die das Feuer gelegt hat. Sperren wir alle Fremden auf einmal ein, können wir den nächsten Brand verhindern.`, why: `Es fand sich kein Beweis für Brandstiftung. Auch eine spätere Untersuchung des Parlaments fand keinen Beleg für eine Verschwörung. Man nimmt an, dass der Brand durch einen Unfall in der Bäckerei entstand.` },
        { f: `Eine ausländische Gesandtschaft`, t: `Unsere Kaufleute haben sich in ihren Häusern eingeschlossen und zittern vor Angst. Wir bitten um den Schutz des Königs.` }
      ],
      inv: `Du hast die Verhöre der wegen Brandstiftungsverdachts Festgenommenen prüfen lassen. In keinem Fall gab es Beweise. Alle wären beinahe Mobs ausgeliefert worden.`,
      adv: {
        c: `Der König selbst sollte vor das Volk treten und sagen, dass es keine Verschwörung war. Schützen wir die angegriffenen Fremden.`,
        a: `Sperren wir alle Fremden auf einmal ein. Gibt es einen Täter, verhindert das den nächsten Brand.`,
        d: `Gerüchte verblassen meist binnen weniger Tage, wenn man sie in Ruhe lässt. Handelt der König, gibt er ihnen nur mehr Gewicht.`
      },
      flawWhy: `Ares behandelte das „ganz bestimmt“ des Milizhauptmanns wie einen Beweis. Unschuldige zu verhaften, würde den Gerüchten nur ein amtliches Siegel geben.`,
      opt: [
        { l: `Vor die Obdachlosen treten und widerlegen`, d: `Sag der Menge in Moorfields, dass das Feuer Gottes Hand war und keine Verschwörung. Versprich, dass der König sie schützt, und lass die angegriffenen Fremden unter Schutz stellen.`,
          ok: `Die Worte des Königs besänftigten die Stimmung der Menge. Die Angriffe auf Fremde ebbten allmählich ab.`,
          ng: `Die Worte des Königs wurden gehört, doch die Gerüchte verschwanden nicht. Jahrelang redete man von einer Verschwörung.` },
        { l: `Alle Ausländer auf einmal festnehmen`, d: `Um die Brandstifter aufzuspüren, nimm die Fremden in der Stadt fest und verhöre sie.`,
          ok: `Die Menge beruhigte sich für eine Weile. Doch Unschuldige wurden eingekerkert, und die Beziehungen zu fremden Ländern kühlten ab.`,
          ng: `Die Festnahmen gaben den Gerüchten ein amtliches Siegel, und die Angriffe auf den Straßen nahmen sogar zu.`,
          tl: `Alle Ausländer werden auf einmal festgesetzt. Unschuldige sitzen im Kerker.` },
        { l: `Gerüchte ignorieren und abwarten`, d: `Der König schweigt und kümmert sich um Brandbekämpfung und Versorgung.`,
          ok: `Die Gerüchte verblassten langsam. Doch die Wunden der angegriffenen Fremden blieben.`,
          ng: `Das Schweigen wurde als „etwas verbergen“ ausgelegt, und die Gerüchte wurden noch größer.`,
          tl: `Der König schweigt. Die Angriffe auf Fremde gehen weiter.` }
      ],
      hist: `Am 5. September soll Karl II. in Moorfields zu den Obdachlosen gesprochen und ihnen gesagt haben, das Feuer sei Gottes Hand gewesen, keine Verschwörung. Einige der angegriffenen Fremden wurden zu ihrem eigenen Schutz von Beamten in Gewahrsam genommen. Dennoch lebte die Verschwörungstheorie weiter. Robert Hubert, ein französischer Uhrmacher, gestand, das Feuer gelegt zu haben, und wurde gehängt. Später stellte sich heraus, dass er beim Ausbruch des Brandes noch gar nicht in London eingetroffen war.`,
      lesson: `Nach einer Krise rufen die Menschen nach einem Schuldigen. Gib einem Zorn ohne Beweise keinen Namen. Auch das ist Aufgabe der Führung.`,
      histTl: `Sprach in Moorfields zu den Obdachlosen und widersprach der Verschwörungstheorie`
    }
  ]
};

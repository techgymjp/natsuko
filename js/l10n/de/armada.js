window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `Die Spanische Armada`,
  sub: `Zehn Tage im Ärmelkanal`,
  year: `Juli 1588`,
  place: `Von Plymouth im Südwesten Englands den Ärmelkanal hinauf`,
  role: `Lord High Admiral von England`,
  roleNote: `In der Rolle von Lord Howard of Effingham (Charles Howard)`,
  meters: [`Flottenstärke`, `Sicherheit Englands`, `Leben und Moral der Männer`],
  intro: [
    `1588. König Philipp II. von Spanien hat beschlossen, in England einzufallen.`,
    `Rund 130 Schiffe der Armada mit etwa 30.000 Soldaten und Seeleuten an Bord segeln nach Norden. Der Plan: sich mit dem Heer des Herzogs von Parma in Flandern vereinigen und es über den Kanal bringen.`,
    `Englands Flotte besteht aus den Kriegsschiffen Königin Elisabeths I. und aus Handelsschiffen, die für den Kampf zusammengezogen wurden.`,
    `Du bist Lord Howard of Effingham, Lord High Admiral von England. Die Daten folgen dem damals in England gültigen julianischen Kalender.`
  ],
  endings: [
    { title: `Der Kanal hält`, text: `Die Armada kam der englischen Küste nie wieder nahe. Keines deiner Schiffe wurde versenkt, und kein feindlicher Soldat betrat englischen Boden.` },
    { title: `Knapp verteidigt`, text: `Du hast die Invasion verhindert. Doch deine Flotte ist schwer angeschlagen, und ein Großteil der Armada ist unversehrt davongesegelt. Die Angst vor einem neuen Angriff bleibt.` },
    { title: `Ein Heer überquert den Kanal`, text: `Entscheidung um Entscheidung hast du dem Feind den Kanal überlassen. Das Heer des Herzogs von Parma rückt auf die englische Küste vor.` }
  ],
  epilogue: `Historisch versuchte die Armada, um Schottland und Irland herum heimzusegeln, und verlor dabei viele Schiffe durch Stürme und Schiffbruch. Nur etwa die Hälfte der ausgelaufenen Schiffe soll Spanien wieder erreicht haben, und Tausende Soldaten und Seeleute starben. Abgesehen von den Brandern verlor England im Kampf kein einziges Schiff. Nach der Schlacht aber starben viele englische Seeleute an Krankheit und Hunger. Howard soll die Regierung immer wieder gedrängt haben, seine Männer besser zu behandeln.`,
  turns: [
    {
      clock: `19. Juli, nachmittags`,
      title: `Im Hafen von Plymouth`,
      sit: `Die Nachricht ist eingetroffen: Die Armada ist vor Kap Lizard in Cornwall aufgetaucht. Entlang der Küste werden die Leuchtfeuer eines nach dem anderen entzündet. Doch die englische Hauptflotte liegt im Hafen von Plymouth. Der Wind weht aus Südwest direkt in den Hafen, und die Gezeiten sind gegen dich. Bleibst du, kann der Feind dich im Hafen einschließen. Dein Vizeadmiral Francis Drake und die anderen Kapitäne warten auf deine Befehle.`,
      rep: [
        { f: `Kapitän eines Spähschiffs`, t: `Die feindliche Flotte ist riesig und segelt in sehr enger Formation nach Osten.` },
        { f: `Ein Hafenlotse`, t: `Wenn wir die Schiffe heute Nacht an den Ankern hinausverholen, kommen wir auch gegen den Wind aus dem Hafen. Aber es ist eine Schinderei.` },
        { f: `Ein Küstenposten`, t: `Der Feind hält direkt auf Plymouth zu. Wenn wir auslaufen, wird uns die große Flotte umzingeln.`, why: `Die spanische Flotte hielt ihre Formation und segelte weiter nach Osten den Kanal hinauf. Die Vereinigung mit dem Herzog von Parma hatte für sie oberste Priorität. Wäre die englische Flotte im Hafen geblieben, hätte sie in Lee festgesessen und die Chance verloren, den Feind von hinten zu verfolgen.` }
      ],
      inv: `Du hast einen weiteren Beobachtungsposten nachsehen lassen. Der Feind zeigt keinerlei Anzeichen, auf den Hafen zuzudrehen. Er hält seine Formation und läuft nach Osten.`,
      adv: {
        c: `Wenn uns diese große Flotte vor dem Hafen umzingelt, können wir nicht gewinnen. Wir sollten hierbleiben und an der Seite der Hafengeschütze kämpfen.`,
        a: `Wir müssen heute Nacht hinaus und uns in Luv des Feindes bringen. Sind wir erst hinter ihm, sind wir die Angreifer.`,
        d: `Der Feind ist unserer Hauptflotte zahlenmäßig überlegen. Eine Vereinigung mit dem östlichen Geschwader vorab ergibt eine höhere Siegwahrscheinlichkeit.`
      },
      flawWhy: `Minerva glaubte dem Küstenposten, der Feind werde in den Hafen stürmen. Tatsächlich segelte der Feind nach Osten. Im Hafen zu bleiben hätte die Flotte ihre Kampfposition gekostet.`,
      opt: [
        { l: `Im Hafen bleiben und mit den Hafengeschützen verteidigen`, d: `Den Feind in der Bucht stellen, gedeckt von den Geschützen des Hafens.`,
          ok: `Der Feind kam nie. Er segelte in Formation nach Osten, und deine Flotte fiel weit zurück.`,
          ng: `Während du in Lee im Hafen festsaßt, drang der Feind tief in den Kanal vor. Du kannst ihn nicht mehr einholen.`,
          tl: `Die englische Flotte bleibt in Plymouth. Die Armada segelt ungehindert nach Osten.` },
        { l: `Heute Nacht auslaufen und nach Luv kommen`, d: `Die Schiffe die ganze Nacht aus dem Hafen verholen. Auf See wenden und hinter dem Feind herauskommen, in Luv von ihm.`,
          ok: `Am Morgen des 21. lag der Großteil der Flotte in Luv des Feindes. Nun war deine Flotte die Jägerin.`,
          ng: `Einige Schiffe kamen nur mühsam aus dem Hafen. Dennoch arbeitete sich die Hauptflotte hinter den Feind.` },
        { l: `Nach Osten zurückweichen und sich mit dem anderen Geschwader vereinigen`, d: `Sich mit dem Geschwader vereinigen, das die Straße von Dover bewacht, und dann mit voller Stärke kämpfen.`,
          ok: `Deine Flotte ist vollzählig. Doch die westliche Hälfte des Kanals hast du dem Feind überlassen.`,
          ng: `In der Eile nach Osten gerietst du vor den Feind. Er nahm dir den Wind, und du standst für den Kampf schlecht da.`,
          tl: `Die englische Flotte weicht nach Osten zurück. Die Armada bewegt sich frei durch den westlichen Kanal.` }
      ],
      hist: `Howards und Drakes Schiffe wurden in der Nacht des 19. und am folgenden Tag aus dem Hafen verholt. In einem weiten Bogen auf See gelangten sie bis zum Morgen des 21. in Luv des Feindes. Eine berühmte Geschichte erzählt, Drake habe beim Auftauchen des Feindes erst seine Partie Bowls zu Ende gespielt, bevor er in See stach. Doch die Anekdote verbreitete sich erst später, und niemand weiß, ob sie stimmt.`,
      lesson: `Wenn du hörst, was der Feind tut, überlege, was es für deine eigene Lage bedeutet. Auf Nummer sicher zu gehen kann heißen, genau die Stellung aufzugeben, aus der du kämpfen musst.`,
      histTl: `Über Nacht aus dem Hafen verholt und in Luv des Feindes gelangt`
    },
    {
      clock: `23. Juli, vor Portland Bill`,
      title: `Heran oder auf Abstand?`,
      sit: `Seit dem 21. wird im Kanal gekämpft. Der Feind gibt seine enge, halbmondartige Formation nicht auf. Die großen spanischen Schiffe ragen hoch aus dem Wasser und haben viele Soldaten an Bord. Kommt es zum Entern, sind sie im Vorteil. Deine Schiffe sind kleiner und schneller und können ihre Geschütze aus der Distanz abfeuern. Doch auf große Entfernung haben deine Kanonen nicht genug Schaden angerichtet, um ein Schiff zu versenken. Auch die Munition wird knapp.`,
      rep: [
        { f: `Oberkanonier`, t: `Auf diese Entfernung treffen wir sie zwar, aber die Kugeln schlagen nicht durch diese dicken Rümpfe. Wir müssen näher heran, damit es wirkt.` },
        { f: `Einer von Drakes Männern`, t: `Von der Nacht des 21. bis zum nächsten Morgen haben wir die Rosario genommen, ein großes spanisches Schiff, das hinter die Linie zurückgefallen war. Auch das Schießpulver an Bord haben wir erbeutet.` },
        { f: `Hauptmann eines Enterkommandos`, t: `Die spanischen Schiffe sind langsam, und ihre Soldaten sind von der Seekrankheit geschwächt. Entern wir sie, sind sie leichte Beute.`, why: `Die großen spanischen Schiffe hatten zahlreiche landkampferprobte Soldaten an Bord. Ein Enterkampf war genau die Art Gefecht, in der die Spanier am stärksten waren.` }
      ],
      inv: `Du hast die Besatzung der erbeuteten Rosario verhört. Laut ihr hat jedes der großen Schiffe Hunderte Soldaten an Bord. Im Enterkampf wärst du im Nachteil.`,
      adv: {
        c: `Unsere Munition ist fast aufgebraucht. Ziehen wir uns vorerst zurück und warten auf Nachschub, bevor wir wieder kämpfen.`,
        a: `Der Feind ist schwach. Sofort heran, entern und ihr Flaggschiff nehmen.`,
        d: `Abstand zu halten minimiert die erwarteten Verluste. Greifen wir nur Schiffe an, die aus der Linie fallen, können wir ihre Zahl stetig verringern.`
      },
      flawWhy: `Ares nahm die Meldung, „ihre Soldaten sind geschwächt“, für bare Münze. Auf den spanischen Decks warteten Scharen von Soldaten auf einen Enterkampf.`,
      opt: [
        { l: `Schnell heran und entern`, d: `Mit Enterhaken festmachen und die großen feindlichen Schiffe stürmen.`,
          ok: `Du hast ein Schiff genommen, doch viele der Enterer wurden getötet oder verwundet. Du hast auf die harte Tour gelernt, wie viele Soldaten sie hatten.`,
          ng: `Feindliche Soldaten strömten zurück auf dein Schiff. Das Schiff ging verloren.`,
          tl: `Die englische Flotte versucht zu entern und verliert Schiffe an die Spanier.` },
        { l: `Abstand halten und Nachzügler abfangen`, d: `Mit deiner Schnelligkeit außer Reichweite bleiben und das Feuer auf Schiffe konzentrieren, die aus der Linie fallen.`,
          ok: `Du hast keine ernsten Verluste erlitten. Die feindliche Formation hält, aber die Invasion kommt ins Stocken.`,
          ng: `Die feindliche Formation steht fest, und deine Geschütze richten wenig aus. Deine Munition wird noch knapper.` },
        { l: `Zurückziehen und auf Munition warten`, d: `Den Kampf einstellen und warten, bis Pulver und Kugeln von Land eintreffen.`,
          ok: `Deine Munition wurde aufgefüllt. Doch inzwischen ist der Feind weit den Kanal hinaufgesegelt.`,
          ng: `Der Nachschub kam spät, und beinahe hättest du den Feind aus den Augen verloren. Die Angst wächst, er könne vor der Isle of Wight landen.`,
          tl: `Die englische Flotte bricht die Verfolgung ab. Die Armada erreicht ungehindert die Isle of Wight.` }
      ],
      hist: `Die englische Flotte kämpfte am 21. vor Plymouth, am 23. vor Portland Bill und am 25. vor der Isle of Wight. Sie focht weiter mit ihren Geschützen aus der Distanz. Die großen feindlichen Schiffe konnte sie nicht versenken, doch sie hielt die Formation unter stetigem Druck. In der Nacht des 21. verließ Drake, der die Verfolgung anführen sollte, seinen Posten und kaperte am nächsten Morgen die zurückgefallene Rosario.`,
      lesson: `Kämpfe nicht auf dem Terrain, das dein Gegner am besten kennt. Halte die Distanz, auf der deine eigenen Stärken wirken.`,
      histTl: `Den Feind mit Geschützfeuer auf Distanz unter Druck gehalten`
    },
    {
      clock: `28. Juli, nachts vor Calais`,
      title: `Brander`,
      sit: `Am 27. ging die Armada vor Calais in Frankreich vor Anker. Dort scheint sie auf das Heer des Herzogs von Parma zu warten. Sobald Parmas Männer eingeschifft sind und in See stechen, werden sie den Kanal überqueren. Die feindliche Flotte liegt dicht gedrängt vor Anker. Heute Nacht laufen Wind und Strömung von dir aus auf den Feind zu.`,
      rep: [
        { f: `Drake`, t: `Wir füllen ein paar ausgediente Schiffe mit Brennbarem, zünden sie an und lassen sie hineintreiben. Ich gebe eines meiner eigenen Schiffe.` },
        { f: `Nachricht aus Holland`, t: `Eine Flotte kleiner holländischer Boote überwacht die flämischen Untiefen und versperrt Parmas Schiffen den Weg hinaus.` },
        { f: `Ein Spion`, t: `Die spanische Flotte hat kleine Boote gegen Brander aufgestellt. Jeder Brander wird weggeschleppt. Sie loszuschicken ist sinnlos.`, why: `Die Spanier versuchten tatsächlich, einige Brander mit kleinen Booten wegzuschleppen, konnten aber nicht alle aufhalten. Wichtiger noch: Die Flotte fürchtete die Brander so sehr, dass Schiffe ihre Ankertaue kappten und sich zerstreuten. Die eigentliche Wirkung der Brander lag weniger im Verbrennen von Schiffen als im Aufbrechen der Formation.` }
      ],
      inv: `Du hast ein kleines Boot ausgeschickt, um den Feind zu beobachten. Sie haben zwar Wachboote, aber nicht viele. Außerdem heißt es, die spanischen Soldaten hätten in Erinnerung an die explodierenden Schiffe von Antwerpen vor einigen Jahren panische Angst vor Brandern.`,
      adv: {
        c: `Brander bringen keinen unserer Männer in Gefahr. Wir sollten den Wind dieser Nacht nicht ungenutzt lassen.`,
        a: `Sie liegen vor Anker. Jetzt ist die Zeit, mit allen Schiffen anzugreifen und es hier zu entscheiden.`,
        d: `Laut dem Spion ist die Wahrscheinlichkeit gering, dass die Brander den Feind erreichen. Durch das Verbrennen eigener Schiffe würden wir mehr verlieren. Parma zu beobachten ist der rationale Zug.`
      },
      flawWhy: `Laplace berechnete nur die Wahrscheinlichkeit, dass die Brander feindliche Schiffe in Brand setzen. Er bezog nicht ein, dass ein Feind, der sie so sehr fürchtet, seine Anker aufgeben und die Formation auflösen würde.`,
      opt: [
        { l: `Heute Nacht Brander losschicken`, d: `Etwa acht Schiffe mit Brennbarem und Schießpulver füllen, anzünden und von Wind und Strömung hineintreiben lassen.`,
          ok: `Als die lodernden Brander näher kamen, kappte die feindliche Flotte ihre Ankertaue und floh. In einer einzigen Nacht zerfiel die enge Formation.`,
          ng: `Einige Brander wurden weggeschleppt. Dennoch geriet die feindliche Flotte in Verwirrung, und ihre Formation löste sich auf.` },
        { l: `Mit allen Schiffen den ankernden Feind angreifen`, d: `Den Feind angreifen, solange er dicht gedrängt liegt und nicht manövrieren kann.`,
          ok: `Du hast mehrere Schiffe beschädigt, doch das gebündelte feindliche Feuer kostete auch dich schwer.`,
          ng: `Die angreifenden Schiffe wurden von großen feindlichen Schiffen umringt und geentert.`,
          tl: `Die englische Flotte greift den Feind vor Calais an und erleidet schwere Verluste.` },
        { l: `Brander zurückhalten und Parma beobachten`, d: `Keine Schiffe verbrennen. Abwarten, bis der Feind sich bewegt.`,
          ok: `Parmas Heer kam nicht heraus. Doch vor Calais formierte sich die feindliche Flotte neu.`,
          ng: `Die feindliche Flotte hielt ihre Formation und bereitete weiter die Aufnahme von Parmas Heer vor.`,
          tl: `Es werden keine Brander geschickt, und die Armada hält ihre Formation vor Calais.` }
      ],
      hist: `In der Nacht des 28. schickte die englische Flotte acht Brander los. Drake soll eines seiner eigenen Schiffe gegeben haben. Die Spanier versuchten, einige wegzuschleppen, doch viele Schiffe kappten ihre Ankertaue und flohen auf See hinaus, und die Flotte wurde zerstreut. Parmas Heer war zu diesem Zeitpunkt vermutlich noch nicht bereit, in See zu stechen.`,
      lesson: `Beurteile ein Mittel nicht nur nach dem direkten Schaden, den es anrichtet. Angst und Verwirrung auf der Gegenseite auszulösen kann seine größte Wirkung sein.`,
      histTl: `Branderangriff vor Calais sprengte die Formation der Armada`
    },
    {
      clock: `29. Juli, Morgengrauen`,
      title: `Die gestrandete Galeasse`,
      sit: `Die Nacht der Brander ist vorüber. Die zerstreute feindliche Flotte versucht, sich vor Gravelines neu zu sammeln. Schlägst du jetzt zu, triffst du sie, bevor sie sich neu formiert. Unterdessen hat vor dem Hafen von Calais die feindliche Galeasse San Lorenzo ihr Ruder verloren und ist in den Untiefen auf Grund gelaufen. Sie ist ein großes Schiff mit mächtigen Riemen und Segeln und soll viele Soldaten und Geld an Bord haben. Sie liegt deinem Flaggschiff, der Ark Royal, am nächsten.`,
      rep: [
        { f: `Ausguck`, t: `Die feindliche Hauptflotte hält nach Nordosten auf Gravelines zu. Sie hat sich noch nicht neu formiert.` },
        { f: `Oberkanonier`, t: `Unsere Munition ist knapp. Wir können nur begrenzt feuern.` },
        { f: `Ein Offizier auf dem Flaggschiff`, t: `Nimm die Galeasse, und du brichst eine Säule ihrer Flotte. Der Rest wird den Mut verlieren. Die Hauptflotte zu verfolgen ist dann unnötig.`, why: `Die San Lorenzo saß auf Grund und war bereits aus dem Kampf. Sie zu nehmen schadete der feindlichen Hauptflotte nicht. Die einzige Chance, diese Flotte vor ihrer Neuformierung zu treffen, war dieser Morgen.` }
      ],
      inv: `Du hast die Galeasse von einem kleinen Boot überprüfen lassen. Sie hat schwere Schlagseite und kann sich nicht bewegen. Ob du sie nimmst oder nicht, sie wird nie wieder in die Schlacht eingreifen.`,
      adv: {
        c: `Ein gestrandetes Schiff ist sichere Beute. Lieber ein gewisser Gewinn vor uns als die Jagd auf einen zerstreuten Feind.`,
        a: `Überlass die Galeasse den kleinen Booten und schick alle Schiffe, das Flaggschiff eingeschlossen, hinter der Hauptflotte her. Dieser Morgen ist unsere einzige Chance.`,
        d: `Gemessen an der verbleibenden Munition würde eine Verfolgung nur wenige Schiffe versenken. Wir sollten zuerst nachladen und Vorräte ergänzen.`
      },
      flawWhy: `Minerva stellte einen „sicheren Gewinn“ an erste Stelle. Ein Schiff zu nehmen, das sich nicht mehr bewegen konnte, änderte nichts am Ausgang. Die wahre Gefahr war, dass sich die feindliche Hauptflotte neu formierte.`,
      opt: [
        { l: `Mit dem Flaggschiff-Geschwader die Galeasse kapern`, d: `Die Verfolgung der Hauptflotte Drake und den anderen überlassen und das Geschwader deines Flaggschiffs gegen die San Lorenzo führen.`,
          ok: `Du hast die Galeasse genommen. Unterdessen stellten Drake und die anderen die feindliche Hauptflotte vor Gravelines, und ein heftiges Artilleriegefecht begann. Du bist erst Stunden nach Beginn dazugestoßen.`,
          ng: `Die Eroberung der Galeasse dauerte länger als erwartet und führte zu Ärger mit den französischen Geschützen an Land. Du kamst sehr spät zur Hauptschlacht.` },
        { l: `Galeasse den Booten überlassen und die Hauptflotte jagen`, d: `Ein paar kleine Boote das bewegungsunfähige Schiff bewachen lassen. Alle Schiffe, auch dein eigenes Geschwader, gegen den Feind vor Gravelines führen.`,
          ok: `Die ganze Flotte fiel über den Feind her, als er sich neu formieren wollte. Noch mehr feindliche Schiffe wurden auf die Untiefen getrieben.`,
          ng: `Die ganze Flotte nahm die Verfolgung auf, doch die Munition ging schnell zur Neige. Trotzdem hast du dem Feind schweren Schaden zugefügt.`,
          tl: `Howards Flaggschiff ist von Anfang an bei der Verfolgung dabei, und die spanischen Verluste bei Gravelines steigen.` },
        { l: `Verfolgung stoppen und auf Nachschub warten`, d: `Nicht kämpfen, solange die Munition knapp ist. Erst auffüllen, dann die Verfolgung aufnehmen.`,
          ok: `Der Nachschub ist eingetroffen. Doch die feindliche Flotte hat sich neu formiert und ist wieder bereit, auf Parmas Heer zu warten.`,
          ng: `Während du auf Nachschub gewartet hast, hat der Feind seine Formation wiederhergestellt. Die Formation, die du so mühsam gesprengt hast, ist wieder intakt.`,
          tl: `Keine Verfolgung bei Gravelines. Die Armada stellt ihre Formation wieder her.` }
      ],
      hist: `Howard griff zunächst mit dem Geschwader seines Flaggschiffs die San Lorenzo an und kaperte sie. Unterdessen stellten Drake und die anderen die feindliche Hauptflotte vor Gravelines und beschossen sie aus nächster Nähe. Howard stieß einige Stunden später zur Schlacht. Mehrere feindliche Schiffe wurden versenkt oder auf Grund getrieben, doch gegen Abend schlug das Wetter um, und die Kämpfe endeten. Seine Entscheidung, Zeit auf die Galeasse zu verwenden, wurde später kritisiert.`,
      lesson: `Sichere Beute direkt vor dir ist verlockend. Doch frag dich, ob sie über den Ausgang entscheidet. Der entscheidende Moment ist meist kurz.`,
      histTl: `Erst die Galeasse gekapert, dann in die Schlacht bei Gravelines eingegriffen`
    },
    {
      clock: `2. August, Nordsee`,
      title: `Verfolgen oder umkehren?`,
      sit: `Nach Gravelines drehte der Wind, und die Armada, die beinahe auf die Untiefen getrieben worden wäre, entkam nach Norden. Du hast die Verfolgung über die Nordsee fortgesetzt und befindest dich nun etwa vor dem Firth of Forth in Schottland. Der Feind zeigt keine Anzeichen, in den Kanal zurückzukehren, und segelt weiter nach Norden. Deine Munition ist fast verbraucht, Nahrung und Wasser sind knapp. Auf den Schiffen beginnen sich Krankheiten auszubreiten. Das Heer des Herzogs von Parma steht noch in Flandern.`,
      rep: [
        { f: `Zahlmeister`, t: `Wir haben nur noch für wenige Tage Proviant. Das Bier beginnt zu verderben.` },
        { f: `Schiffsarzt`, t: `Immer mehr Seeleute erkranken an Fieber und Ruhr. So verlieren wir Männer, bevor wir überhaupt kämpfen.` },
        { f: `Ein junger Kapitän`, t: `Der Feind ist erledigt. Noch ein paar Tage Verfolgung, und wir können jedes einzelne Schiff versenken.`, why: `Die englische Flotte hatte kaum noch Munition. Selbst wenn sie aufschloss, fehlte ihr die Kraft, große Schiffe zu versenken. Die meisten feindlichen Schiffe waren noch kampffähig, und eine längere Verfolgung barg die Gefahr, dass Hunger und Krankheit zuerst die englische Flotte zermürbten.` }
      ],
      inv: `Du hast auf jedem Schiff Munition und Proviant zählen lassen. Kaum ein Schiff hat genug Pulver für ein echtes Gefecht. Der Feind segelt weiter nach Norden.`,
      adv: {
        c: `Der Feind zeigt keine Anzeichen, in den Kanal zurückzukehren. Brechen wir die Verfolgung ab, kehren in den Hafen zurück, lassen die Männer ruhen und bereiten uns auf Parma vor.`,
        a: `Der Feind ist erledigt. Noch ein paar Tage Verfolgung, und wir versenken den Rest.`,
        d: `Die Engpässe lassen sich durch Nachschub beheben. Mit neuen Vorräten können wir die Verfolgung fortsetzen. Der nächste Ort ist ein schottischer Hafen.`
      },
      flawWhy: `Ares glaubte dem jungen Kapitän, der Feind sei erledigt. Die Flotte, der wirklich die Kraft ausging, war deine – knapp an Munition und Proviant.`,
      opt: [
        { l: `Munition zusammenkratzen und weiter verfolgen`, d: `Noch ein paar Tage verfolgen und versenken, was übrig ist.`,
          ok: `Du hast ein paar Schiffe eingeholt, hattest aber keine Kugeln zum Feuern. Währenddessen erkrankten immer mehr Männer.`,
          ng: `Der Proviant ging aus, und Krankheiten breiteten sich in der Flotte aus. Sie schleppte sich kampfunfähig in den Hafen.`,
          tl: `Die englische Flotte setzt die Verfolgung in der Nordsee fort und wird von Krankheit und Hunger aufgerieben.` },
        { l: `Verfolgung abbrechen und in den Hafen zurückkehren`, d: `Die Verfolgung vor dem Firth of Forth abbrechen und nach Süden drehen. Die Flotte für den Fall wiederaufbauen, dass Parma sich bewegt.`,
          ok: `Die Flotte drehte nach Süden. Die Armada segelte um den Norden Schottlands und kehrte nie in den Kanal zurück.`,
          ng: `Die Flotte kam zurück, doch viele Seeleute erkrankten im Hafen. Proviant und Sold für die Männer lassen auf sich warten.` },
        { l: `In einem schottischen Hafen auffüllen und weiter verfolgen`, d: `Einen schottischen Hafen für Proviant und Wasser anlaufen, die Flotte ordnen und dann dem Feind nachsetzen.`,
          ok: `Du hast Wasser und Proviant bekommen. Doch inzwischen ist der Feind weit entkommen, und der Kanal im Süden blieb nur schwach bewacht.`,
          ng: `Der schottische König gab keine klare Antwort, und der Nachschub kam nicht. Mehr Männer erkrankten, und du warst weit vom Kanal entfernt.`,
          tl: `Die englische Flotte versucht, sich in Schottland zu versorgen, und lässt den Kanal lange unbewacht.` }
      ],
      hist: `Um den 2. August brach Howard die Verfolgung vor dem Firth of Forth ab und drehte nach Süden. Die Armada trat eine lange Heimreise um Schottland und Irland an, und unterwegs gingen viele Schiffe durch Stürme und Schiffbruch verloren. Um den 9. August soll Königin Elisabeth I. in Tilbury zu ihren Truppen gesprochen haben: „Ich weiß, ich habe den Leib einer schwachen und kraftlosen Frau; aber ich habe das Herz und den Mut eines Königs, und zwar eines Königs von England.“`,
      lesson: `Wenn der Sieg in Sicht ist, zähle deine eigenen Schwächen. Zu wissen, wann man die Verfolgung beendet, gehört ebenfalls zur Aufgabe eines Befehlshabers.`,
      histTl: `Verfolgung vor dem Firth of Forth abgebrochen und nach Süden gedreht`
    }
  ]
};

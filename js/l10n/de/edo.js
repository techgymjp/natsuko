window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `Die kampflose Übergabe der Burg Edo`,
  sub: `Bewahre eine Millionenstadt vor dem Krieg`,
  year: `1868`,
  place: `Edo: Burg Edo und Katsus Wohnsitz`,
  role: `Heereskommissar des früheren Shogunats`,
  roleNote: `An der Stelle von Katsu Kaishū`,
  meters: [`Die Stadt und ihre Menschen`, `Fortbestand des Hauses Tokugawa`, `Verhandlungsspielraum`],
  intro: [
    `Januar 1868. Bei Toba-Fushimi südlich von Kyōto wurde das Heer des Shogunats von den Truppen der neuen kaiserlichen Regierung geschlagen.`,
    `Der frühere Shogun Tokugawa Yoshinobu verließ die Burg Osaka und kehrte per Kriegsschiff nach Edo zurück. Die neue Regierung hat ihn zum „Feind des Hofes“ erklärt und marschiert ostwärts.`,
    `In Edo leben mehr als eine Million Menschen. Wird es zum Schlachtfeld, brennt die Stadt.`,
    `Du bist Katsu Kaishū, Heereskommissar des früheren Shogunats. Die Daten folgen dem damaligen alten japanischen Mondkalender.`
  ],
  endings: [
    { title: `Eine unblutige Übergabe`, text: `Die Burg Edo wurde ohne einen einzigen Schuss übergeben. Die Millionenstadt brannte nicht, und das Haus Tokugawa bestand fort.` },
    { title: `Die Stadt verschont, der Krieg geht weiter`, text: `Der größte Teil Edos entging den Kämpfen. Doch frühere Gefolgsleute, die nichts mehr zu verlieren hatten, kämpften noch lange im ganzen Land weiter.` },
    { title: `Edo in Flammen`, text: `Entscheidung um Entscheidung hast du Edo zum Schlachtfeld gemacht. Die Stadt brannte, und viele Menschen verloren ihr Leben.` }
  ],
  epilogue: `In der Geschichte wurde die Burg Edo am 11. Tag des 4. Monats 1868 kampflos an die neue Regierung übergeben. Noch am selben Tag verließ Yoshinobu Edo, um sich in Mito unter Hausarrest zu begeben. Im 5. Monat wurden die Shōgitai, die sich in Ueno verschanzt hatten, besiegt, und der Krieg verlagerte sich in den Nordosten und nach Hakodate. Tayasu Kamenosuke, später Tokugawa Iesato, wurde Oberhaupt des Hauses Tokugawa, das als Lehen von 700.000 Koku in Sunpu fortbestand. Später im selben Jahr wurde Edo in Tōkyō umbenannt.`,
  turns: [
    {
      clock: `Ende des 1. Monats 1868`,
      title: `Kämpfen oder sich fügen?`,
      sit: `Tag für Tag wird in der Burg Edo beraten. Finanzkommissar Oguri Tadamasa und andere wollen dem kaiserlichen Heer in Hakone entgegentreten und es mit der Flotte des Shogunats von der Suruga-Bucht aus in die Falle nehmen. Die Marine des Shogunats gilt als stärker als die der neuen Regierung. Doch Yoshinobu sagt, er wolle dem Hof nicht trotzen, und Oguri wurde entlassen. Du bist gerade Heereskommissar geworden. Nun liegt es an dir, den Kurs zu bestimmen.`,
      rep: [
        { f: `Ein Marineoffizier`, t: `Mit der Kaiyō Maru und den übrigen Schiffen sind unsere Kriegsschiffe allem überlegen, was die neue Regierung hat. Zur See können wir nicht verlieren.` },
        { f: `Ein Hardliner unter den Gefolgsleuten`, t: `Jedes Lehen im Osten steht auf der Seite der Tokugawa. Das kaiserliche Heer ist nur ein Flickwerk aus Männern aus Satsuma und Chōshū. Über Hakone kommt es nicht hinaus.`, why: `Nach der Niederlage von Toba-Fushimi gingen viele Lehen zur neuen Regierung über. Das kaiserliche Heer rückte auf drei Fernstraßen vor, und die meisten Lehen am Weg ließen es kampflos passieren.` },
        { f: `Ein Dolmetscher der französischen Gesandtschaft`, t: `Der Gesandte Léon Roches sagt, Frankreich sei bereit zu helfen, falls das Shogunat kämpft.` }
      ],
      inv: `Du hast die Lehen beobachten lassen. Die meisten Lehen am Tōkaidō bereiten sich bereits darauf vor, das kaiserliche Heer durchzulassen. „Der ganze Osten steht zu uns“ war nur Wunschdenken.`,
      adv: {
        c: `Wenn wir kämpfen, brennen zuerst Edo und seine Menschen. Zeige Unterwerfung und öffne den Weg zu Gesprächen.`,
        a: `Die östlichen Lehen stehen zu uns, und wir beherrschen das Meer. Stellen wir sie in Hakone, können wir noch siegen.`,
        d: `Im Waffenvergleich würde französische Unterstützung die Siegchancen des früheren Shogunats stark erhöhen.`
      },
      flawWhy: `Ares nahm die Behauptung des Gefolgsmanns, „der ganze Osten steht zu uns“, als Tatsache. In Wirklichkeit gingen viele Lehen bereits zur neuen Regierung über.`,
      opt: [
        { l: `Zum Widerstand mit aller Kraft raten`, d: `Das Heer hält Hakone, während die Flotte von der Suruga-Bucht aus zuschlägt.`,
          ok: `Die Stellungen in Hakone stehen. Doch die neue Regierung nennt es „Rebellion eines Feindes des Hofes“ und beschleunigt die Pläne für einen Großangriff.`,
          ng: `Lehen um Lehen schließt sich der neuen Regierung an, und die Linie bei Hakone wird von der Flanke umgangen. Der Krieg rückt auf Edo zu.`,
          tl: `Das frühere Shogunat stellt sich bei Hakone. Der Tōkaidō wird zum Schlachtfeld.` },
        { l: `Zur Unterwerfung raten, Gespräche suchen`, d: `Mach Yoshinobus Unterwerfung bekannt und lass die neue Regierung wissen, dass er nicht kämpfen wird. Suche dann jemanden, mit dem man reden kann.`,
          ok: `Im 2. Monat zog Yoshinobu in den Tempel Kan'ei-ji in Ueno und stellte sich selbst unter Arrest. Die Hardliner kochten vor Wut, doch ein Weg zu Gesprächen war offen.`,
          ng: `Du hast gezeigt, dass du nicht kämpfen wirst. Doch das kaiserliche Heer marschiert weiter, und die Hardliner nennen dich hinter deinem Rücken einen Feigling.` },
        { l: `Mit französischer Hilfe zurückschlagen`, d: `Nimm französische Militärberater und Waffen an und stelle dich dem kaiserlichen Heer.`,
          ok: `Du hast die Waffen. Doch Großbritannien neigt sich stärker der neuen Regierung zu, und der Bürgerkrieg wird zum Wettstreit fremder Mächte.`,
          ng: `Indem es sich auf Fremde stützte, verlor das frühere Shogunat den Rückhalt im Land. Die neue Regierung schwor, „den Feind des Hofes, der sich mit Fremden verbündet hat“, zu zerschmettern.`,
          tl: `Das frühere Shogunat kämpft mit französischer Hilfe weiter. Die Rivalität zwischen Großbritannien und Frankreich greift auf den Bürgerkrieg über.` }
      ],
      hist: `Yoshinobu verwarf den Ruf nach Kampf und entließ Oguri Tadamasa. Er soll auch das Hilfsangebot des französischen Gesandten Roches abgelehnt haben. Im 2. Monat zog er in den Kan'ei-ji in Ueno und stellte sich als Zeichen der Unterwerfung selbst unter Arrest. Katsu machte sich als Heereskommissar daran, einen Weg zu Verhandlungen mit der neuen Regierung zu finden.`,
      lesson: `Wenn du deine Verbündeten zählst, trenne Hoffnung von Tatsachen. Je lauter jemand sagt „alle stehen zu uns“, desto mehr lohnt es sich, das zu prüfen.`,
      histTl: `Yoshinobu wählte die Unterwerfung und begab sich im Kan'ei-ji unter Arrest`
    },
    {
      clock: `Anfang des 3. Monats 1868`,
      title: `Ein Gesandter nach Sunpu`,
      sit: `Das kaiserliche Heer hat Sunpu, das heutige Shizuoka, erreicht. Der Großangriff auf Edo soll auf den 15. angesetzt sein. Der Mann, der den Feldzug im Hauptquartier wirklich führt, ist Saigō Takamori aus Satsuma. Schon andere Gesandte sind mit Bittschriften vorausgegangen, doch keine klare Antwort kam zurück. Yamaoka Tetsutarō (Tesshū), einer von Yoshinobus Leibwächtern, bittet darum, nach Sunpu geschickt zu werden. In deinem Haus hältst du Masumitsu Kyūnosuke fest, einen im Vorjahr gefangenen Samurai aus Satsuma.`,
      rep: [
        { f: `Aus den inneren Gemächern`, t: `Auch Prinzessin Kazu (Seikan'in-no-miya) bittet den Hof, das Haus Tokugawa bestehen zu lassen.` },
        { f: `Ein Inspektor`, t: `Yamaoka ist ein hervorragender Schwertkämpfer, aber er hat nie etwas verhandelt. Niemand weiß, ob er überhaupt durch die feindlichen Linien bis Sunpu kommt.` },
        { f: `Ein Hauptmann der Hardliner`, t: `Saigō wird nicht ruhen, bis er den Kopf von Herrn Yoshinobu hat. Jeder Gesandte, den wir schicken, wird einfach niedergemacht.`, why: `Saigō traf Yamaoka in Sunpu und nannte Bedingungen für die Übergabe. Er war bereit zu verhandeln. Hätte man aufgrund dieser Annahme keinen Gesandten geschickt, wäre die Chance vertan gewesen.` }
      ],
      inv: `Du hast die Stimmung in Sunpu erkunden lassen. Manche im Hauptquartier wollen Edo offenbar kampflos nehmen, wenn die Bedingungen stimmen. Es gibt keine gesicherte Nachricht, dass Saigō Gespräche verweigert.`,
      adv: {
        c: `Yamaokas Entschlossenheit ist echt. Geht Masumitsu aus Satsuma mit ihm, kommt er leichter durch das feindliche Lager.`,
        a: `Schicken wir einen Gesandten, sehen sie nur unsere Schwäche. Stärke die Verteidigung und gib ihnen keinen Grund zum Angriff.`,
        d: `Nach Stärke und Vormarschtempo des kaiserlichen Heeres ist die Erfolgswahrscheinlichkeit von Gesprächen gering. Die Mittel sollten in die Verteidigung fließen.`
      },
      flawWhy: `Laplace berechnete die Gesprächschancen allein aus dem Truppenunterschied. Er ließ außer Acht, dass auch Saigō Gründe hatte, Edo kampflos zu nehmen.`,
      opt: [
        { l: `Yamaoka mit Brief und Masumitsu schicken`, d: `Schreibe einen Brief an Saigō und gib ihn Yamaoka. Schicke Masumitsu aus Satsuma mit, damit er ihm durch die feindlichen Linien hilft.`,
          ok: `Am 9. traf Yamaoka in Sunpu auf Saigō. Saigō nannte Bedingungen für die Übergabe und zeigte sich bereit, dich zu treffen.`,
          ng: `Yamaoka erreichte Sunpu, doch nichts wurde endgültig geklärt. Immerhin hast du nun einen direkten Weg zu Saigō.` },
        { l: `Offizielle Delegation hoher Beamter senden`, d: `Stelle hochrangige Beamte an die Spitze und schicke sie als offizielle Abordnung ins Hauptquartier.`,
          ok: `Die Delegation erreichte das Hauptquartier. Doch die Zeit verging mit Fragen des Protokolls, und bei den Bedingungen selbst ging nichts voran.`,
          ng: `Die große Delegation wurde unterwegs angehalten und verlor Tage, bevor sie Sunpu erreichte.`,
          tl: `Eine offizielle Delegation wird unterwegs aufgehalten und verliert kostbare Zeit.` },
        { l: `Niemanden schicken, Verteidigung stärken`, d: `Erwarte nichts von Gesprächen. Befestige Edo und warte ab, was die Gegenseite tut.`,
          ok: `Edos Verteidigung ist stärker. Doch das Hauptquartier hält die Unterwerfung allmählich für bloße Worte.`,
          ng: `Die Nachricht von den neuen Befestigungen erreichte die neue Regierung und verhärtete ihren Angriffswillen.`,
          tl: `Kein Gesandter wird geschickt, Edo wird befestigt. Die neue Regierung ist umso entschlossener anzugreifen.` }
      ],
      hist: `Katsu traf Yamaoka zum ersten Mal und gab ihm, im Vertrauen auf seine Entschlossenheit, einen Brief an Saigō. Mit Masumitsu Kyūnosuke an seiner Seite durchquerte Yamaoka die Lager des kaiserlichen Heeres und erreichte Sunpu. Der Überlieferung nach meldete er sich mit den Worten: „Yamaoka Tetsutarō, Gefolgsmann des Tokugawa Yoshinobu, Feind des Hofes, kommt durch.“ Am 9. traf Yamaoka Saigō.`,
      lesson: `Verhandeln beginnt damit, herauszufinden, ob die Gegenseite zuhören will. Zu entscheiden „es ist zwecklos“ ist selbst ein Glücksspiel.`,
      histTl: `Yamaoka Tesshū traf Saigō in Sunpu`
    },
    {
      clock: `Um den 10. Tag des 3. Monats 1868`,
      title: `Für das Scheitern vorsorgen`,
      sit: `Yamaoka ist zurück. Saigō hat sieben Bedingungen gestellt, darunter die Auslieferung Yoshinobus an das Lehen Bizen, die Übergabe der Burg Edo und die Abgabe der Kriegsschiffe und Waffen. Yamaoka hielt hartnäckig dagegen, dass eine Bedingung, die Übergabe Yoshinobus an ein anderes Lehen, niemals annehmbar sei. Saigō willigte ein, diesen Punkt offenzulassen und dich zu treffen. Das Treffen ist am 13. Der Angriff ist für den 15. angesetzt. Scheitern die Gespräche, ist Edo zwei Tage später ein Schlachtfeld.`,
      rep: [
        { f: `Ein Anführer der Feuerwehr`, t: `Die Löschbrigaden von Edo rücken auf das Wort ihrer Anführer aus. Sag uns, was du brauchst, und wir handeln sofort.` },
        { f: `Der Obmann der Bootsleute`, t: `Sammeln wir die Boote im Hafen und an den Flüssen, können wir die Stadtbewohner über die Bucht nach Bōsō bringen.` },
        { f: `Ein Gefolgsmann`, t: `Das kaiserliche Heer hat versprochen, den Bewohnern Edos nichts anzutun. Um die Stadt musst du dich nicht sorgen.`, why: `Kein solches Versprechen war bestätigt. Ein Großangriff hätte Straßenkämpfe und Brände bedeutet, mit schwerem Schaden für die Stadtbewohner.` }
      ],
      inv: `Du hast die Proklamationen der neuen Regierung prüfen lassen. Nirgends steht ein Versprechen, die Stadtbewohner zu verschonen. Der Gefolgsmann hatte nur ein Gerücht gehört.`,
      adv: {
        c: `Ich höre, das kaiserliche Heer wird den Stadtbewohnern nichts tun. Brände vorzubereiten brächte nur Menschen in Gefahr. Setzen wir alles auf die Gespräche.`,
        a: `Verkünde in ganz Edo, dass wir bereit sind, es niederzubrennen, und lass sie es wissen. Das ist die stärkste Karte, die wir spielen können.`,
        d: `Die Wahrscheinlichkeit, dass die Gespräche scheitern, ist nicht null. Vorsorge zur Schadensbegrenzung im schlimmsten Fall lohnt sich auch im Erwartungswert.`
      },
      flawWhy: `Minerva vertraute einem „Versprechen“, das niemand bestätigt hatte. Aus Sorge um Menschenleben war sie bereit, den einzigen Plan aufzugeben, der die Stadtbewohner bei einem Scheitern der Gespräche schützen würde.`,
      opt: [
        { l: `Heimlich Brandplan und Evakuierung vorbereiten`, d: `Scheitern die Gespräche, versperre dem kaiserlichen Heer mit Feuer den Weg und bringe die Stadtbewohner per Boot fort. Weihe die Anführer der Feuerwehr und die Bootsleute still ein.`,
          ok: `Die Vorbereitungen gelangen unbemerkt. Beim Treffen hast du ein letztes Mittel in der Hand.`,
          ng: `Die Vorbereitungen stehen, doch etwas davon ist in Teile der Stadt gedrungen, und Unruhe breitet sich aus.` },
        { l: `Nichts vorbereiten, alles auf Gespräche`, d: `Kein Feuer, keine Boote. Unternimm nichts, was die Stadt gefährdet.`,
          ok: `Die Stadt blieb ruhig. Doch du gehst mit wenigen Karten in das Treffen.`,
          ng: `Die neue Regierung erkannte, dass dem früheren Shogunat keine Wahl mehr blieb. Du bist schon vor Beginn der Gespräche im Nachteil.`,
          tl: `Für ein Scheitern wird nicht vorgesorgt, und Katsu verliert seinen Hebel in den Gesprächen.` },
        { l: `Offen drohen, die Stadt niederzubrennen`, d: `Verkünde in ganz Edo, dass die Stadt brennen wird, falls die Gespräche scheitern, um die neue Regierung unter Druck zu setzen.`,
          ok: `Die neue Regierung wurde vorsichtig. Doch die Stadt versank im Chaos, und die Straßen füllten sich mit Fliehenden.`,
          ng: `Die Ankündigung versetzte die Stadt in Panik, und im Durcheinander brachen Brände aus. Die neue Regierung warf dem früheren Shogunat vor, Edo als Geisel zu nehmen.`,
          tl: `Das frühere Shogunat kündigt an, Edo niederzubrennen. Die Stadt gerät in Panik.` }
      ],
      hist: `Katsu soll für den Fall eines Großangriffs einen Plan vorbereitet haben: Feuer auf dem Weg des kaiserlichen Heeres legen, um seinen Vormarsch aufzuhalten, und die Stadtbewohner per Boot in Sicherheit bringen. Er soll auch mit dem Feuerwehrführer Shinmon Tatsugorō und anderen gesprochen haben. Der Plan wurde nie öffentlich und nie ausgeführt.`,
      lesson: `Geh in eine Verhandlung mit einem Plan dafür, was du tust, wenn sie scheitert. Mit einem Rückfallplan in der Hand musst du keine Bedingungen annehmen, mit denen du nicht leben kannst.`,
      histTl: `Bereitete für ein Scheitern heimlich Brandplan und Evakuierung vor`
    },
    {
      clock: `14. Tag des 3. Monats 1868`,
      title: `Das Treffen in der Satsuma-Residenz`,
      sit: `Gestern hast du Saigō in der Residenz des Lehens Satsuma in Edo getroffen. Heute ist das zweite Treffen. Du musst deine Antwort auf die sieben Bedingungen geben. Viele frühere Gefolgsleute sagen, sie kämpften lieber, als Burg und Kriegsschiffe aufzugeben. Der Angriff ist für morgen angesetzt.`,
      rep: [
        { f: `Eine Quelle nahe der britischen Gesandtschaft`, t: `Der Gesandte Harry Parkes soll entschieden dagegen sein, eine Seite anzugreifen, die sich bereits unterworfen hat. Er soll das einem Abgesandten der neuen Regierung auch gesagt haben.` },
        { f: `Einer deiner Begleiter beim Treffen`, t: `Saigō sprach, als gäbe es womöglich noch Spielraum, darüber zu reden, wie mit Herrn Yoshinobu selbst verfahren wird.` },
        { f: `Ein Hauptmann der Hardliner`, t: `Saigō kann den Angriff vor seinem Heer nicht abblasen. Die Gespräche sind eine Falle, um Zeit zu schinden. Uns bleibt nur, ihm mit dem Brandplan zu drohen.`, why: `Nach diesem Treffen blies Saigō den Angriff ab und reiste selbst nach Kyōto zurück, um die Bedingungen zu erörtern. Die Gespräche waren keine Falle. Eine Drohung hätte eine fast fertige Einigung zerstören können.` }
      ],
      inv: `Du hast jemanden ausgehorcht, der das Hauptquartier von innen kennt. Es heißt, man sei bereit, den Angriff auszusetzen. Nichts deutet auf eine Falle.`,
      adv: {
        c: `Weiche nicht von der Unterwerfung ab. Bitte höflich nur um die Punkte, die wir nicht aufgeben können, etwa wie mit Herrn Yoshinobu verfahren wird. Saigō hat sicher eigene Gründe, einen Kampf zu vermeiden.`,
        a: `Die Gespräche sind eine Falle. Enthülle den Brandplan und zwing ihn, jede Bedingung zurückzuziehen.`,
        d: `Nehmen wir jede Bedingung an, sinkt die Wahrscheinlichkeit des Scheiterns auf null. Es ist die sicherste Wahl.`
      },
      flawWhy: `Ares baute seinen Rat auf die Meldung, die Gespräche seien eine Falle. Saigō war bereits bereit, den Angriff abzublasen.`,
      opt: [
        { l: `Alle sieben Bedingungen unverändert annehmen`, d: `Nimm alles an, auch die Auslieferung Yoshinobus an das Lehen Bizen.`,
          ok: `Der Angriff wurde gestoppt. Doch als die Gefolgsleute erfuhren, dass ihr Herr einem anderen Lehen ausgeliefert werden sollte, waren sie außer sich, und viele desertierten.`,
          ng: `Die Annahme der Bedingungen brachte die Hardliner auf, und in ganz Edo kam es zu Handgemengen.`,
          tl: `Das frühere Shogunat nimmt alle sieben Bedingungen an. Gefolgsleute desertieren in großer Zahl.` },
        { l: `Unterwerfung, aber Milde für Yoshinobu erbitten`, d: `Zeige, dass du Burg und Waffen übergeben wirst. Bitte dann um Nachsicht, etwa dass Yoshinobu in seinem Heimatlehen Mito unter Arrest leben darf.`,
          ok: `Saigō blies den Angriff des nächsten Tages ab. Er brach mit deiner Antwort nach Kyōto auf.`,
          ng: `Saigō verschob den Angriff, doch wie es mit den Bedingungen weitergeht, hängt nun von den Gesprächen in Kyōto ab. Der Ausgang ist noch offen.` },
        { l: `Mit Brandplan Rücknahme der Forderungen erzwingen`, d: `Sag ihm, dass du bereit bist, Edo niederzubrennen, und zwing ihn, jede Bedingung zurückzunehmen.`,
          ok: `Saigō verschob den Angriff. Doch in der neuen Regierung wurden die Stimmen lauter, man dürfe Drohungen nicht nachgeben.`,
          ng: `Die Gespräche brachen ab. Der Angriff begann, und überall in Edo loderten Brände auf.`,
          tl: `Katsu droht Saigō mit dem Brandplan. Die Gespräche scheitern, und der Angriff beginnt.` }
      ],
      hist: `Am 13. und 14. trafen sich Katsu und Saigō in den Residenzen von Satsuma in Edo. Katsu soll um milde Behandlung gebeten haben, etwa dass Yoshinobu in Mito unter Arrest leben dürfe, und zur Sprache gebracht haben, wie Burg und Waffen übergeben würden. Saigō blies den Angriff des nächsten Tages ab und kehrte zur Beratung nach Kyōto zurück. Auch die Nachricht, dass der britische Gesandte Parkes den Angriff ablehnte, soll Saigō erreicht haben, doch wie sehr sie seine Entscheidung beeinflusste, ist unter Historikern umstritten.`,
      lesson: `Grenze den einen Punkt ein, den du nicht aufgeben kannst, und gib beim Rest nach. Alles anzunehmen und alles abzulehnen ruiniert gleichermaßen eine Verhandlung.`,
      histTl: `Katsu und Saigō trafen sich. Der Angriff auf Edo wurde abgeblasen.`
    },
    {
      clock: `Anfang des 4. Monats 1868`,
      title: `Der Tag der Burgübergabe`,
      sit: `Nach den Beratungen in Kyōto hat die neue Regierung ihre Bedingungen verkündet. Yoshinobu wird in Mito unter Arrest leben. Die Burg Edo wird am 11. des 4. Monats übergeben. Auch Kriegsschiffe und Waffen werden übergeben. Doch es gibt Gerüchte, ein Teil des Heeres wolle die Burg verlassen und anderswo weiterkämpfen. Enomoto Takeaki von der Marine sträubt sich, die Kriegsschiffe abzugeben. Wie viel Land das Haus Tokugawa behält, ist nicht entschieden.`,
      rep: [
        { f: `Ein Heeresoffizier`, t: `Soldaten, die kämpfen wollen, scharen sich um Ōtori Keisuke, den Kommissar der Infanterie.` },
        { f: `Ein Finanzbeamter`, t: `Solange die Ländereien der Tokugawa und die Zukunft der Gefolgsleute nicht geklärt sind, haben Zehntausende frühere Gefolgsleute kein Auskommen. Das ist die Wurzel des Zorns.` },
        { f: `Ein Hauptmann der Hardliner`, t: `Gib mir noch einen Monat vor der Übergabe, und ich gewinne jeden Einzelnen von ihnen.`, why: `Dieser Hauptmann hatte keine Macht über die anderen Einheiten. Tatsächlich führten Ōtori Keisuke und andere ihre Truppen um die Zeit der Übergabe aus Edo hinaus. Ein Aufschub hätte der neuen Regierung nur gezeigt, dass das Versprechen nicht gehalten würde.` }
      ],
      inv: `Du hast die Einheiten beobachten lassen. Die Pläne zur Fahnenflucht sind schon weit gediehen, weit mehr, als ein einzelner Hauptmann aufhalten könnte. Die Soldaten sind zornig, weil sie weder für das Haus Tokugawa noch für sich selbst eine Zukunft sehen.`,
      adv: {
        c: `Halte das Versprechen zur Übergabe und dränge die neue Regierung hart, die Zukunft des Hauses Tokugawa bald zu klären. Sehen die Gefolgsleute einen Weg nach vorn, kühlt ihr Zorn ab.`,
        a: `Übergib die Burg wie versprochen. Überlass die Hardliner sich selbst.`,
        d: `Die Hardliner sind zahlreich. Die Übergabe zu verschieben, bis sie überzeugt sind, minimiert die Wahrscheinlichkeit eines Zusammenstoßes.`
      },
      flawWhy: `Laplace behandelte das Versprechen des Hauptmanns, ein Aufschub werde alle umstimmen, wie Daten. Er ließ außer Acht, dass ein Aufschub das Vertrauen der neuen Regierung kosten würde und dass es keinen echten Weg gab, die Männer zu überzeugen.`,
      opt: [
        { l: `Burg übergeben, weiter mit Hardlinern reden`, d: `Übergib die Burg am 11. Versuche weiter, die Hardliner zu überzeugen, aber zwinge sie nicht.`,
          ok: `Die Burg Edo wurde ohne Blutvergießen übergeben. Doch Ōtori Keisuke und andere verließen Edo mit ihren Truppen, und Enomotos Flotte behielt die meisten ihrer Schiffe. Der Krieg geht anderswo weiter.`,
          ng: `Die Burg wurde übergeben, doch die Shōgitai sammelten sich in Ueno, und in Edo blieb Zündstoff für Kämpfe.` },
        { l: `Übergabe verschieben und erst überzeugen`, d: `Bitte darum, den Übergabetermin zu verschieben, bis die Hardliner gewonnen sind.`,
          ok: `Der Aufschub wurde gewährt, doch das Misstrauen der neuen Regierung wuchs. Die Hardliner zu überzeugen, führt zu nichts.`,
          ng: `Die neue Regierung sah in dem Aufschub einen Wortbruch und rüstete erneut zum Großangriff.`,
          tl: `Katsu bittet um Aufschub der Übergabe. Die neue Regierung rüstet erneut zum Großangriff.` },
        { l: `Burg übergeben, auf rasche Klärung dringen`, d: `Halte das Versprechen zur Übergabe. Dränge zugleich die neue Regierung, Fortbestand und Ländereien des Hauses Tokugawa bald festzulegen, und zeige den Gefolgsleuten so einen Weg zum Leben.`,
          ok: `Die Burg wurde ohne Blutvergießen übergeben. Weil die Zukunft des Hauses Tokugawa früh geklärt war, schlossen sich weniger frühere Gefolgsleute den Kämpfen an.`,
          ng: `Die Burg wurde übergeben, doch die neue Regierung hatte es mit der Entscheidung nicht eilig. Dennoch wurde früh ein Weg für den Fortbestand des Hauses Tokugawa festgelegt.`,
          tl: `Nach der Burgübergabe wird die Tokugawa-Frage früh entschieden, und weniger Gefolgsleute greifen zu den Waffen.` }
      ],
      hist: `Am 11. Tag des 4. Monats wurde die Burg Edo an die neue Regierung übergeben, und Yoshinobu brach nach Mito auf. Doch etwa zur selben Zeit führten Ōtori Keisuke und andere ihre Truppen aus Edo hinaus und kämpften vom nördlichen Kantō bis in den Nordosten weiter. Enomoto Takeaki gab die meisten Kriegsschiffe nicht ab und segelte später nach Norden. Die Shōgitai, die sich in Ueno gesammelt hatten, wurden am 15. des 5. Monats vom kaiserlichen Heer angegriffen und an einem einzigen Tag besiegt. Die Ländereien der Tokugawa wurden erst später, Ende des 5. Monats, förmlich auf 700.000 Koku in Sunpu festgelegt.`,
      lesson: `Selbst wenn du ein großes Versprechen hältst, bleibt Unruhe, wenn die Zurückbleibenden keine Zukunft sehen. Eine Einigung ist erst vollständig, wenn sie regelt, wie die Menschen danach leben.`,
      histTl: `Die Burg Edo wurde ohne Blutvergießen übergeben. Einige Hardliner verließen Edo.`
    }
  ]
};

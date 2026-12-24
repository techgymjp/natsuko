window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Die Schwarzen Schiffe`,
  sub: `Die Schiffe, die ein schlafendes Reich weckten`,
  year: `1853 bis 1854`,
  place: `Burg Edo, Uraga und Yokohama`,
  role: `Ältestenrat des Tokugawa-Shogunats`,
  roleNote: `An der Stelle von Abe Masahiro`,
  meters: [`Spielraum gegen den Krieg`, `Autorität des Shogunats`, `Küstenverteidigung`],
  intro: [
    `1853. Seit mehr als 200 Jahren unterhält Japan nur mit wenigen fremden Ländern Kontakt.`,
    `Das Shogunat weiß, dass das China der Qing den Opiumkrieg gegen Großbritannien verloren hat.`,
    `Im Vorjahr hat der niederländische Handelsposten in Nagasaki gemeldet, dass eine amerikanische Flotte auf dem Weg nach Japan ist.`,
    `Du bist Abe Masahiro, das führende Mitglied im Rat des Shogun. Am 8. Juli 1853 trifft eine Eilmeldung ein: Vor Uraga sind fremdartige schwarze Schiffe erschienen.`
  ],
  endings: [
    { title: `Geschützt ohne einen Schuss`, text: `Ohne dass ein einziger Schuss fiel, stand das Land an der Schwelle eines neuen Zeitalters. Du hast Zeit gewonnen und sie genutzt, um dich vorzubereiten.` },
    { title: `Erschütterte Autorität`, text: `Der Krieg wurde vermieden. Doch viele begannen daran zu zweifeln, wie das Shogunat seine Entscheidungen traf.` },
    { title: `Eine Bucht in Flammen`, text: `Kanonendonner hallte über die Bucht von Edo. Ein Konflikt, der ohne jede Vorbereitung begann, hinterließ tiefe Narben im Land.` }
  ],
  epilogue: `In der Geschichte schloss Japan nach dem Vertrag von Kanagawa ähnliche Abkommen mit Großbritannien, Russland und den Niederlanden. Abe Masahiro trieb die Seebatterien von Shinagawa, die Förderung fähiger Beamter und die Gründung der Marineschule von Nagasaki voran. Er starb 1857, noch keine vierzig Jahre alt. Im folgenden Jahr unterzeichnete das Shogunat unter dem Großkanzler Ii Naosuke den Freundschafts- und Handelsvertrag mit den Vereinigten Staaten, der den Handel erlaubte.`,
  turns: [
    {
      clock: `8. Juli 1853, nachts`,
      title: `Schwarze Schiffe vor Uraga`,
      sit: `Vier amerikanische Kriegsschiffe sind vor Uraga vor Anker gegangen. Zwei davon sind Dampfschiffe, die sich unter eigenem Rauch bewegen. Das Geschwader führt Commodore Perry, Befehlshaber des Ostindiengeschwaders. Er sagt, er überbringe ein Schreiben des Präsidenten, und lehnt Aufforderungen ab, nach Nagasaki zu fahren. Das Amt des Magistrats von Uraga bittet um Befehle. Vor elf Jahren hat das Shogunat seinen Befehl zur Vertreibung fremder Schiffe aufgegeben. Die geltende Politik ist, ihnen Brennholz und Wasser zu geben und sie friedlich fortzuschicken.`,
      rep: [
        { f: `Amt des Magistrats von Uraga`, t: `Einer unserer Beamten hat sich dem Flaggschiff genähert, doch Perry sagt, er werde nur mit einem hohen Würdenträger sprechen.` },
        { f: `Wachlehen der Bucht von Edo`, t: `Wir haben Truppen zur Küstenwache entsandt, doch wir haben nicht genug Kanonen, und die vorhandenen sind schlecht.` },
        { f: `Beamter für Küstenverteidigung`, t: `Die Geschütze unserer Batterien an der Bucht von Edo können sie leicht vertreiben. Von fremden Schiffen ist nichts zu befürchten.`, why: `Die damaligen Batterien an der Bucht von Edo waren den Geschützen der amerikanischen Schiffe in Reichweite und Feuerkraft weit unterlegen. Bei einem Schusswechsel hätten wohl nur die Batterien und die Küstenorte Schaden erlitten.` }
      ],
      inv: `Du hast die Geschütze der Batterien von Uraga mit denen der Schwarzen Schiffe vergleichen lassen. Die Schiffsgeschütze reichen weiter und sind weit zahlreicher. Die Antwort: In einem Geschützduell gibt es keine Aussicht auf Sieg.`,
      adv: {
        c: `Kommt es zum Krieg, brennen zuerst die Orte an der Bucht von Edo. Wir sollten besonnen handeln und Zeit gewinnen.`,
        a: `Ich höre, unsere Batterien können sie leicht vertreiben. Zeigen wir jetzt Schwäche, werden sie das ausnutzen.`,
        d: `Nach dem Präzedenzfall haben fremde Schiffe gehorcht, wenn man sie nach Nagasaki verwies. Den Regeln zu folgen ist der sicherste Weg.`
      },
      flawWhy: `Ares vertraute der Behauptung, die Batterien könnten sie „leicht vertreiben“. Niemand hatte die Batterien wirklich mit den Geschützen der Schwarzen Schiffe verglichen.`,
      opt: [
        { l: `Vertreibung der Schiffe befehlen`, d: `Befiehl den Batterien, auf die Schwarzen Schiffe zu feuern und sie zum Abzug zu zwingen.`,
          ok: `Vom Geschützfeuer überrascht, zog sich das Geschwader eine Weile aufs Meer zurück. Doch Perry kündigte Vergeltung an und verlegte seine Schiffe tiefer in die Bucht von Edo.`,
          ng: `Das Gegenfeuer der Schwarzen Schiffe brachte die Batterien zum Schweigen, und in den Küstendörfern brachen Brände aus.`,
          tl: `Das Shogunat feuert auf die Schwarzen Schiffe. Das amerikanische Gegenfeuer verwüstet die Küste.` },
        { l: `Ruhig handeln, Küstenwache verstärken`, d: `Weise das Magistratsamt an, jeden Zusammenstoß zu vermeiden, und gewinne Zeit, um über das Schreiben zu entscheiden. Lass die Lehen die Wachen an der Bucht von Edo verstärken.`,
          ok: `Das Magistratsamt ging ruhig mit den Amerikanern um und gewann Zeit. Wachen säumten die Ufer der Bucht von Edo.`,
          ng: `Die Gespräche verliefen ruhig, doch in Edo verbreitete sich das Gerücht, „fremde Schiffe werden angreifen“, und die Stadt war in Aufruhr.` },
        { l: `Auf Fahrt nach Nagasaki beharren`, d: `Erkläre, dass Nagasaki der einzige Hafen für den Umgang mit fremden Ländern ist, und verlange nach den Regeln, dass sie dorthin fahren.`,
          ok: `Das Magistratsamt wiederholte die Forderung, die Schiffe sollten nach Nagasaki fahren. Perry lehnte ab und schickte Vermessungsboote tiefer in die Bucht von Edo.`,
          ng: `Perry verhärtete seine Haltung und gab zu verstehen, er werde das Schreiben selbst nach Edo bringen, falls man es nicht annehme.`,
          tl: `Das Shogunat beharrt auf Nagasaki. Das amerikanische Geschwader dringt tiefer in die Bucht von Edo vor.` }
      ],
      hist: `Ein Beamter des Magistrats von Uraga näherte sich dem Flaggschiff Susquehanna, doch Perry wollte nur einen hohen Würdenträger empfangen und weigerte sich, nach Nagasaki zu fahren. Das Shogunat entschied sich, einen Zusammenstoß zu vermeiden, und befahl den Lehen, die Küste zu bewachen.`,
      lesson: `Wer hart auftritt, ohne die Stärke der Gegenseite zu prüfen, kann dort landen, wo es kein Zurück gibt. Miss zuerst den Abstand zwischen ihrer Macht und deiner.`,
      histTl: `Vermied einen Zusammenstoß und verstärkte die Wachen an der Bucht von Edo`
    },
    {
      clock: `Um den 11. Juli 1853`,
      title: `Das Schreiben annehmen?`,
      sit: `Perry gibt zu verstehen, dass er nach Edo segeln und das Schreiben selbst überbringen wird, falls man es nicht annimmt. Seine Schiffe sind tief in die Bucht von Edo eingedrungen und haben mit Vermessungen begonnen. Shogun Tokugawa Ieyoshi liegt krank darnieder. Manche im Shogunat sagen, schon die bloße Annahme des Schreibens bedeute, der Öffnung des Landes zuzustimmen.`,
      rep: [
        { f: `Amt des Magistrats von Uraga`, t: `Perry sagt, die Antwort müsse nicht sofort kommen. Zuerst will er, dass wir das Schreiben annehmen.` },
        { f: `Stadtmagistrat von Edo`, t: `Edo ist in Aufruhr. Manche ziehen hinaus, um die Schwarzen Schiffe zu sehen, andere fliehen aus der Stadt.` },
        { f: `Beamter, der die Präzedenzfälle studiert hat`, t: `Vor sieben Jahren sind Biddles Schiffe einfach abgefahren, als wir nichts annehmen wollten. Lehnen wir fest ab, fährt auch dieser ab.`, why: `Anders als Biddle war Perry bereit zu bleiben, auch wenn man ihn abwies. Er kam mit Dampfschiffen und vermaß die Bucht von Edo bis tief hinein. Hätte das Shogunat weiter abgelehnt, hätte es direkt vor Edo zum Zusammenstoß kommen können.` }
      ],
      inv: `Du hast beim Magistratsamt von Uraga Näheres über Perry erfragt. Anders als Biddle zeigt er kein Zeichen, bei Ablehnung zurückzuweichen. Seine Vermessungsboote dringen immer tiefer in die Bucht von Edo vor.`,
      adv: {
        c: `Nehmen wir das Schreiben an und sagen ihnen, dass wir uns mit der Antwort Zeit lassen. Jetzt geht es vor allem darum, einen Zusammenstoß zu vermeiden.`,
        a: `Wenn wir es annehmen, werfen wir ihnen ihre Forderungen gleich zurück. Wir sollten klar sagen, dass wir weder Handel noch Häfen erlauben.`,
        d: `Nach dem Präzedenzfall fuhren Biddles Schiffe ab, als man ablehnte. Reagieren wir genauso, ist die Wahrscheinlichkeit, dass sie abfahren, meines Erachtens am höchsten.`
      },
      flawWhy: `Laplace übertrug den letzten Fall unverändert. Die Art des Geschwaders und die Entschlossenheit seines Befehlshabers waren diesmal anders.`,
      opt: [
        { l: `In Kurihama annehmen, Antwort nächstes Jahr`, d: `Richte in Kurihama bei Uraga einen Treffpunkt ein und nimm das Schreiben an. Sage, die Antwort komme später, und versprich nichts auf der Stelle.`,
          ok: `Am 14. Juli nahm der Magistrat von Uraga das Schreiben in Kurihama an. Perry sagte, er werde nächstes Jahr wegen der Antwort zurückkommen, und das Geschwader segelte davon.`,
          ng: `Das Schreiben wurde angenommen, doch in Edo wurden Stimmen laut: „Das Shogunat hat sich den Fremden gebeugt.“` },
        { l: `Ablehnen und nach Nagasaki verweisen`, d: `Halte an den Regeln des Landes fest und verweigere die Annahme an diesem Ort.`,
          ok: `Perry zeigte sein Missfallen, zog sich aber vorerst aufs Meer zurück. Seinen Plan, tiefer in die Bucht von Edo vorzustoßen, hat er nicht aufgegeben.`,
          ng: `Das Geschwader rückte tiefer in die Bucht vor, so nah, dass man es von Edo aus sah. Die Stadt versank im Chaos.`,
          tl: `Das Shogunat lehnt das Schreiben ab. Das amerikanische Geschwader rückt auf Edo vor.` },
        { l: `Annehmen, Forderungen sofort ablehnen`, d: `Nimm das Schreiben an, sage ihnen aber an Ort und Stelle, dass du weder Handel noch offene Häfen erlaubst.`,
          ok: `Die Position des Shogunats war klar. Doch Perry ging mit den Worten: „Nächstes Mal komme ich mit einer größeren Flotte.“`,
          ng: `Perry verhärtete nach der Abfuhr seine Haltung und weitete die Vermessung der Bucht von Edo aus.`,
          tl: `Das Shogunat nimmt das Schreiben an und weist zugleich die Forderungen zurück. Die Amerikaner verhärten ihre Haltung.` }
      ],
      hist: `Das Shogunat beschloss, das Schreiben anzunehmen. Am 14. Juli empfingen die Magistrate von Uraga in Kurihama den Brief von Präsident Fillmore. Die Antwort wurde auf das nächste Jahr verschoben, und Perry verließ am 17. Juli die Bucht von Edo. Kurz darauf, am 27. Juli, starb Shogun Ieyoshi.`,
      lesson: `Was früher funktioniert hat, funktioniert nicht immer wieder. Bevor du dich auf einen Präzedenzfall stützt, prüfe, ob Gegenüber und Lage dieselben sind wie beim letzten Mal.`,
      histTl: `Nahm das Schreiben in Kurihama an und vertagte die Antwort auf das nächste Jahr`
    },
    {
      clock: `August 1853`,
      title: `Meinungen einholen?`,
      sit: `Shogun Ieyoshi ist tot, und sein Nachfolger Iesada ist von schwacher Gesundheit. Perry kommt nächstes Jahr zurück, um eine Antwort zu holen. Soll das Shogunat allein entscheiden oder die Daimyō und die eigenen Beamten um ihre Ansicht bitten? Bisher hat der Rat des Shogun die auswärtigen Angelegenheiten geführt. Selbst die äußeren Daimyō zu fragen, die Fürsten außerhalb des inneren Kreises der Tokugawa, wäre unerhört.`,
      rep: [
        { f: `Gesandter des Lehens Mito`, t: `Tokugawa Nariaki, der frühere Fürst von Mito, drängt auf eine harte Haltung gegenüber den Fremden.` },
        { f: `Finanzamt`, t: `Seebatterien und große Schiffe zu bauen wird ungeheuer viel kosten. Ohne die Hilfe der Lehen ist es nicht zu schaffen.` },
        { f: `Einer deiner Berater`, t: `Die große Mehrheit der Daimyō will die Schiffe nächstes Jahr vertrieben sehen. Das ist der Wille der Nation.`, why: `Die tatsächlich eingegangenen Meinungen waren vielfältig. Viele meinten, Japan solle den Krieg meiden und die Antwort hinauszögern, nur manche verlangten die sofortige Vertreibung der Schiffe. Vom „Willen der Nation“ zu sprechen, noch bevor die Meinungen eingeholt waren, war voreilig.` }
      ],
      inv: `Du hast die bereits eingegangenen Schreiben der Daimyō gelesen und verglichen. Ihre Ansichten gehen auseinander, und nicht viele verlangen klar die Vertreibung der Schiffe.`,
      adv: {
        c: `Dies ist eine Sache von nationaler Bedeutung. Wir sollten die Daimyō und unsere Beamten um ihre Ansicht bitten. Wenn alle mitentscheiden, werden alle folgen.`,
        a: `Die große Mehrheit der Daimyō will die Schiffe vertrieben sehen. Wir sollten dem Willen der Nation folgen und beschließen, sie nächstes Jahr zu vertreiben.`,
        d: `Ist die Frage vage, sind es meist auch die Antworten. Effizienter ist es, einen Entwurf der Politik vorzulegen, dazu Ansichten einzuholen und zugleich die Verteidigung vorzubereiten.`
      },
      flawWhy: `Ares war sich sicher, dass noch gar nicht eingeholte Meinungen „der Wille der Nation“ seien. Eine auf dieser Annahme gebaute Politik führt geradewegs in den Zusammenstoß im nächsten Jahr.`,
      opt: [
        { l: `Daimyō und Beamte um Ansichten bitten`, d: `Zeige ihnen eine Übersetzung des Schreibens und nimm schriftliche Meinungen selbst von den äußeren Daimyō und Beamten des Shogunats an.`,
          ok: `Mehrere Hundert schriftliche Meinungen gingen ein. In einer nationalen Frage mitreden zu dürfen, weckte bei vielen den Wunsch, dem Shogunat zu helfen.`,
          ng: `Die Meinungen waren gespalten, und kein entschlossener Plan kam zustande. Zudem öffnete sich den äußeren Daimyō der Weg zu einer Stimme in der Politik des Shogunats.` },
        { l: `Entwurf vorlegen, fragen, rasch rüsten`, d: `Lege zuerst den Plan des Shogunats vor: „Krieg vermeiden und die Antwort hinauszögern.“ Hole dazu Ansichten ein. Beginne zugleich mit dem Bau von Seebatterien und großen Schiffen.`,
          ok: `Die Daimyō bauten ihre Ansichten um den Plan des Shogunats herum, und die Debatte fand leichter zusammen. Die Arbeit an den Seebatterien begann.`,
          ng: `Einige Daimyō murrten, „das Ergebnis stand von vornherein fest“. Dennoch kam die Verteidigung voran.`,
          tl: `Das Shogunat legt vor der Befragung einen Entwurf vor. Die Debatte findet zusammen, und die Küstenverteidigung kommt voran.` },
        { l: `Vertreibung im nächsten Jahr verkünden`, d: `Folge dem Willen der Nation und beschließe, Perry bei seiner Rückkehr zu vertreiben.`,
          ok: `Wer die Fremden vertreiben wollte, begrüßte den harten Kurs. Doch die Beamten der Küstenverteidigung wussten am besten, dass dafür die Kraft fehlte.`,
          ng: `Die Kunde von diesem Kurs erreichte die Amerikaner, und beim nächsten Besuch war mit einer größeren Flotte zu rechnen.`,
          tl: `Das Shogunat verkündet, die Schiffe im nächsten Jahr zu vertreiben. Die Kriegsgefahr steigt.` }
      ],
      hist: `Abe Masahiro zeigte den Daimyō eine Übersetzung des Schreibens und holte breit Ansichten ein, selbst von den äußeren Daimyō und Beamten des Shogunats. Auch von Stadtbewohnern sollen Meinungen eingegangen sein. Die meisten rieten, Japan solle den Krieg meiden und die Antwort hinauszögern. Noch im selben Jahr begann Abe mit dem Bau der Seebatterien von Shinagawa und hob das Verbot des Baus großer Schiffe auf. Die breite Befragung ließ die Reaktion wie eine nationale Anstrengung wirken. Manche Historiker sehen darin auch einen Wendepunkt, der das System schwächte, in dem allein das Shogunat über die Staatsangelegenheiten entschied.`,
      lesson: `Ansichten breit einzuholen ist wichtig. Doch eine Frage ohne Entwurf, an dem man sich abarbeiten kann, zerstreut die Antworten womöglich nur.`,
      histTl: `Bat die Daimyō und Beamten des Shogunats breit um ihre Ansichten`
    },
    {
      clock: `Februar 1854`,
      title: `Perry kehrt zurück`,
      sit: `Perry ist früher zurückgekommen als angekündigt. Sein Geschwader ist auf sieben, später neun Schiffe angewachsen. Diesmal ankert er vor Koshiba, näher an Edo als zuvor. Das Shogunat hat ihm mitgeteilt, dass es sich in Uraga treffen will, doch Perry besteht auf einem Ort näher an Edo.`,
      rep: [
        { f: `Empfangskommissare`, t: `Perry lehnt Uraga ab und will an einem Ort näher an Edo verhandeln.` },
        { f: `Beamter des Batteriebaus von Shinagawa`, t: `Die Arbeit an den Seebatterien kommt voran, doch sie sind noch nicht fertig.` },
        { f: `Beamter des Magistrats von Uraga`, t: `Sagen wir Perry fest, er solle nach Uraga zurück, wird er gehorchen. Letztes Mal hat er das Schreiben am Ende in Kurihama übergeben, das wir gewählt hatten.`, why: `Diesmal weigerte sich Perry, in Uraga zu verhandeln, und bestand beharrlich auf einem Ort näher an Edo. Hätte das Shogunat auf Uraga beharrt, wäre das Geschwader womöglich bis vor Edo gesegelt.` }
      ],
      inv: `Du hast die Empfangskommissare genau über ihre Gespräche mit Perry berichten lassen. Perry hat rundheraus erklärt, er habe nicht die Absicht, nach Uraga zurückzukehren.`,
      adv: {
        c: `Letztes Mal fand die Übergabe nahe Uraga statt. Wir sollten dem Verfahren folgen und weiter auf Uraga bestehen.`,
        a: `Wir brauchen ihnen gar keinen Verhandlungsort zu geben. Sagt ihnen, die Antwort sei „nein“, und schickt sie sofort heim.`,
        d: `Yokohama, ein Dorf zwischen Uraga und Edo, erfüllt die Bedingungen beider Seiten. Es ist der optimale Kompromiss.`
      },
      flawWhy: `Minerva klammerte sich an das Verfahren vom letzten Mal. Sie prüfte nie, ob die Gegenseite dasselbe Verfahren erneut akzeptieren würde.`,
      opt: [
        { l: `In Yokohama verhandeln`, d: `Errichte im Dorf Yokohama zwischen Uraga und Edo eine Empfangshalle. Übertrage die Gespräche Hayashi Fukusai, dem Leiter der konfuzianischen Akademie des Shogunats.`,
          ok: `In Yokohama entstand eine Empfangshalle, und im März begannen die Gespräche. Hayashi trat Perry gelassen gegenüber.`,
          ng: `Die Gespräche in Yokohama begannen, doch es gab scharfe Kritik, dass man Fremde so nah an Edo heranließ.` },
        { l: `Auf einem Treffen in Uraga bestehen`, d: `Folge demselben Verfahren wie letztes Mal und erkläre, du triffst dich nirgends als in Uraga.`,
          ok: `Während Botschaften hin- und hergingen, blieb das Geschwader vor Anker. Die Gespräche begannen nicht, und die Zeit verstrich einfach.`,
          ng: `Perry verlor die Geduld und verlegte das Geschwader bis vor Edo. Die Stadt geriet in Aufruhr.`,
          tl: `Das Shogunat besteht auf Uraga. Das amerikanische Geschwader rückt auf Edo vor.` },
        { l: `Nicht verhandeln, nur Absage übergeben`, d: `Gib ihnen eine schriftliche Antwort, dass du weder Handel noch offene Häfen erlaubst, und fordere sie zum Abzug auf.`,
          ok: `Du hast die Antwort überreicht, doch Perry nahm sie nicht an und verlegte das Geschwader tiefer in die Bucht von Edo.`,
          ng: `Perry gab zu verstehen, er könne die Bucht von Edo abriegeln. Würden die Seewege gekappt, kämen weder Reis noch Waren nach Edo.`,
          tl: `Das Shogunat verweigert Verhandlungen. Das amerikanische Geschwader erhöht den Druck auf die Bucht von Edo.` }
      ],
      hist: `Als Verhandlungsort wurde das Dorf Yokohama zwischen Uraga und Edo festgelegt. Das Shogunat ernannte eine Gruppe von Empfangskommissaren unter Hayashi Fukusai, und im März begannen die Verhandlungen.`,
      lesson: `Trenne die Linien, die du nicht überschreiten darfst, von den Punkten, die du aufgeben kannst. Setze nicht, was du wirklich schützen willst, aufs Spiel, nur um bei Orten und Verfahren das Gesicht zu wahren.`,
      histTl: `Errichtete in Yokohama eine Empfangshalle und willigte in Verhandlungen ein`
    },
    {
      clock: `März 1854`,
      title: `Was im Vertrag stehen wird`,
      sit: `Die Gespräche in Yokohama dauern an. Perry verlangt dreierlei: Schutz für schiffbrüchige amerikanische Seeleute, Brennholz, Wasser, Lebensmittel und Kohle für seine Schiffe und Handel. Hayashi, der Verhandlungsführer, will beim Handel hart bleiben. Du musst entscheiden, wie viel du gibst.`,
      rep: [
        { f: `Empfangskommissare`, t: `Perry ist beim Schutz Schiffbrüchiger und bei der Versorgung sehr bestimmt. Beim Handel hört er sich unsere Erklärung an.` },
        { f: `Amt des Magistrats von Nagasaki`, t: `Das China der Qing verlor den Krieg gegen Großbritannien, gab Hongkong ab und musste seine Häfen öffnen.` },
        { f: `Offizier der Verteidigung der Bucht von Edo`, t: `Erlauben wir nicht auch den Handel, will Perry sofort einen Krieg beginnen.`, why: `Als Hayashi in den Gesprächen den Handel ablehnte, drängte Perry nicht stark und stimmte einem Vertrag ohne Handel zu. Es bestand kein Grund, den Handel auf einen Schlag zu erlauben.` }
      ],
      inv: `Du hast die Protokolle der Empfangskommissare erneut gelesen. Selbst nach der Absage beim Handel ging Perry nicht. Versorgung und Schutz Schiffbrüchiger scheinen ihm am wichtigsten zu sein.`,
      adv: {
        c: `Schutz für Schiffbrüchige und Versorgung gewähren wir aus schlichter Menschlichkeit, den Handel lehnen wir ab. Auf dieser Linie können wir auch das Land schützen.`,
        a: `Wir brauchen nichts zu gewähren. Gibst du ihnen eines, verlangen sie eines nach dem anderen.`,
        d: `In Chinas Fall kostete die Weigerung bis zum Äußersten Krieg und Gebietsverlust. Um die Wahrscheinlichkeit eines Konflikts auf null zu senken, ist es rational, auch den Handel zu erlauben.`
      },
      flawWhy: `Laplace speiste den Bericht „Handel ablehnen heißt Krieg“ direkt in seine Wahrscheinlichkeiten ein. Er ermittelte nie, was die Gegenseite wirklich nicht aufgeben konnte.`,
      opt: [
        { l: `Shimoda und Hakodate öffnen, Handel ablehnen`, d: `Sage den Schutz Schiffbrüchiger und die Lieferung von Brennholz, Wasser, Lebensmitteln und Kohle zu. Öffne dafür die Häfen Shimoda und Hakodate. Erlaube keinen Handel.`,
          ok: `Am 31. März wurde der Vertrag von Kanagawa unterzeichnet. Shimoda und Hakodate wurden geöffnet, Handel war nicht enthalten.`,
          ng: `Der Vertrag wurde unterzeichnet. Doch wer die Fremden vertreiben wollte, warf dem Shogunat die „Öffnung des Landes“ vor.` },
        { l: `Auch den Handel erlauben`, d: `Um den Krieg sicher zu vermeiden, akzeptiere jede Forderung, auch den Handel.`,
          ok: `Der Krieg wurde vermieden. Doch der Handel begann ohne jede Vorbereitung, und Preise und öffentliche Meinung im Land gerieten schwer ins Wanken.`,
          ng: `Die Daimyō protestierten gegen die Zulassung des Handels, und manche Lehen begannen, die Befehle des Shogunats zu missachten.`,
          tl: `Das Shogunat erlaubt auch den Handel. Im Land bricht heftiger Protest aus.` },
        { l: `Jede Forderung ablehnen`, d: `Gibst du ihnen eines, verlangen sie das nächste. Gewähre nichts.`,
          ok: `Perry brach die Gespräche ab und sagte, er werde bei seiner Regierung Weisungen einholen. Nächstes Mal kommt er vielleicht kriegsbereit.`,
          ng: `Die Gespräche scheiterten. Das Geschwader drang tiefer in die Bucht von Edo vor und richtete seine Geschütze auf Edo.`,
          tl: `Das Shogunat lehnt jede Forderung ab, und die Gespräche scheitern.` }
      ],
      hist: `Am 31. März 1854 wurde in Yokohama der Vertrag von Kanagawa, förmlich der Friedens- und Freundschaftsvertrag zwischen Japan und den Vereinigten Staaten, unterzeichnet. Er öffnete Shimoda und Hakodate, um Schiffe mit Brennholz, Wasser, Lebensmitteln, Kohle und anderen Gütern zu versorgen, und sagte Schiffbrüchigen Hilfe zu. Handel war nicht enthalten. Der Vertrag erlaubte den Vereinigten Staaten außerdem, in Shimoda einen Konsul zu stationieren, was den Weg zu einem späteren Handelsvertrag ebnete.`,
      lesson: `Finde heraus, was die Gegenseite am meisten will und was du am meisten schützen willst. Mach daraus nicht die Wahl zwischen alles ablehnen und alles annehmen.`,
      histTl: `Unterzeichnete den Vertrag von Kanagawa, ohne den Handel zu erlauben`
    }
  ]
};

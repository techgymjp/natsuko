window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `Die Höhlenrettung von Tham Luang`,
  sub: `13 in einer gefluteten Höhle eingeschlossen`,
  year: `Juni bis Juli 2018`,
  place: `Höhle Tham Luang, Provinz Chiang Rai, Thailand`,
  role: `Leiter der Rettungsaktion`,
  roleNote: `An der Stelle von Narongsak Osottanakorn, Gouverneur von Chiang Rai`,
  meters: [`Die 13 Leben`, `Zeit, bis Regen und Luft knapp werden`, `Sicherheit der Retter`],
  intro: [
    `23. Juni 2018. Provinz Chiang Rai im Norden Thailands. Die Höhle Tham Luang liegt in den Bergen nahe der Grenze zu Myanmar.`,
    `Nach dem Training gingen 12 Jungen des Jugendfußballteams Wild Boars und ihr 25-jähriger Trainer in die Höhle.`,
    `Während sie drinnen waren, fiel starker Regen, und die Gänge liefen voll Wasser. Die 13 kamen nicht mehr heraus.`,
    `Du bist der Gouverneur von Chiang Rai. Die am Eingang zurückgelassenen Fahrräder und Taschen sind das einzige Zeichen, dass sie noch drinnen sind.`
  ],
  endings: [
    { title: `Alle 13 kommen heim`, text: `Als die letzten Jungen und ihr Trainer herauskamen, brandete vor der Höhle Jubel auf. Menschen, die aus aller Welt zusammengekommen waren, brachten die 13 zu ihren Familien zurück.` },
    { title: `Ein hoher Preis`, text: `Die Jungen wurden gerettet. Doch Verzögerungen und waghalsige Schritte häuften sich, und die Retter zahlten einen hohen Preis.` },
    { title: `Außer Reichweite`, text: `Du konntest mit dem Wasser und der Uhr nicht Schritt halten. Die Rettung erreichte nicht alle.` }
  ],
  epilogue: `In der Geschichte wurden alle 12 Jungen und ihr Trainer in drei Tagen, vom 8. bis 10. Juli, gerettet. Es war der 18. Tag, seit sie die Höhle betreten hatten. Mehr als 10.000 Menschen sollen beteiligt gewesen sein, darunter Navy SEALs der thailändischen Marine, Taucher aus vielen Ländern, Ärzte und Freiwillige. Saman Kunan, der beim Liefern von Luftflaschen starb, wurde als Held geehrt. 2019 wurde berichtet, dass auch ein Navy SEAL der thailändischen Marine an einer bei der Rettung zugezogenen Infektion gestorben sei.`,
  turns: [
    {
      clock: `24. Juni 2018`,
      title: `Der geflutete Eingang`,
      sit: `Die Suche begann gestern Abend. Die Höhle ist etwa 10 km lang. Je tiefer man vordringt, desto enger wird sie, mit einem gefluteten Abschnitt nach dem anderen. Örtliche Rettungsteams und Taucher der Navy SEALs sind hineingegangen, doch das Wasser ist dick von Schlamm, und die Taucher sehen die eigene Hand nicht. Es regnet weiter, und das Wasser steigt.`,
      rep: [
        { f: `Örtliches Rettungsteam`, t: `Das Wasser hat eine große Kammer kurz hinter dem Eingang erreicht. Wir kommen nicht weiter.` },
        { f: `Höhlenkenner`, t: `Tief drinnen gibt es eine erhöhte Stelle namens „Pattaya Beach“. Haben sie es dorthin geschafft, leben sie vielleicht.` },
        { f: `Alteingesessener Anwohner`, t: `Um diese Jahreszeit hält der Regen nie lange an. Wartet ein paar Tage, und das Wasser sinkt von selbst.`, why: `Die Regenzeit im Norden Thailands hatte gerade erst begonnen, und der Regen kam immer wieder. Hätten die Retter darauf gewartet, dass das Wasser von selbst sinkt, wäre die Suche nie vorangekommen.` }
      ],
      inv: `Du hast die Prognose des Wetterdienstes geprüft. Die Regenzeit hat gerade erst begonnen, und es wird weiter starker Regen erwartet.`,
      adv: {
        c: `Wir sollten alles unter ein Kommando bringen und Höhlentauchexperten aus aller Welt rufen. Drängen wir zu sehr, werden Retter sterben.`,
        a: `Jede Minute zählt. Schicken wir die Taucher mit allem, was wir haben, tief hinein.`,
        d: `In früheren Fällen sank das Höhlenwasser wenige Tage nach Ende des Regens. Effizient ist es, unsere Kräfte zu schonen und auf das Sinken des Pegels zu warten.`
      },
      flawWhy: `Laplace wandte einen Erfahrungswert an: „Hört der Regen auf, sinkt das Wasser.“ Außen vor blieb die aktuelle Lage: Die Regenzeit hatte gerade erst begonnen.`,
      opt: [
        { l: `Warten, bis das Wasser sinkt`, d: `Menschen in trübes Wasser zu schicken ist gefährlich. Treib die Suche voran, wenn der Pegel fällt.`,
          ok: `Die Retter blieben außer Gefahr. Doch das Wasser sank nicht, und die Zeit verrann.`,
          ng: `Der Regen hielt an, und das Wasser stieg noch höher. Die Suche stand wieder am Anfang.`,
          tl: `Die Retter warten auf sinkendes Wasser, und die Suche gerät weit in Rückstand.` },
        { l: `Kommando bündeln, Experten aus In- und Ausland rufen`, d: `Richte vor der Höhle einen Befehlsstand ein und bring Marine, Armee, Provinz und Freiwillige unter einen Plan. Ruf Höhlentauchexperten aus Thailand und dem Ausland.`,
          ok: `Zusätzlich zu den Navy SEALs trafen Menschen und Material aus dem In- und Ausland ein. Vor der Höhle wuchs ein großer Befehlsstand.`,
          ng: `Die Menschen kamen, doch in den ersten Tagen herrschte Verwirrung darüber, wer was tut.` },
        { l: `Marinetaucher weiter ins Schlammwasser drängen`, d: `Nutze auch ohne Sicht die vorhandenen Taucher, um ein Stück weiter hineinzukommen.`,
          ok: `Die Taucher schoben sich tiefer. Doch im reißenden Wasser gab es viele Beinahe-Unfälle.`,
          ng: `Eine starke Strömung drückte die Taucher zurück, und einer wäre beinahe verschollen.`,
          tl: `Die Taucher werden durch die Flut vorwärtsgetrieben und entgehen knapp einer Katastrophe.` }
      ],
      hist: `Gouverneur Narongsak richtete vor der Höhle einen Befehlsstand ein und übernahm die Leitung der Rettung. Navy SEALs tauchten zum inneren Teil der Höhle vor, und die thailändische Regierung bat andere Länder um Hilfe. Ende Juni trafen britische Höhlentaucher, ein Rettungsteam des US-Militärs und weitere Kräfte ein.`,
      lesson: `Bevor du beschließt zu warten, prüfe, ob die Gründe dafür stimmen. Früh in einer Krise entsteht Tempo dadurch, dass Menschen und Informationen an einem Ort zusammenkommen.`,
      histTl: `Richtete einen Befehlsstand an der Höhle ein und bat im In- und Ausland um Hilfe`
    },
    {
      clock: `Ende Juni 2018`,
      title: `Der Kampf gegen das Wasser`,
      sit: `Höhlentauchexperten aus Großbritannien sind eingetroffen. Doch es regnet weiter, und die Strecke, die die Taucher schaffen, wächst nur Stück für Stück. Den Pegel senken kann man nur, indem man Wasser aus der Höhle pumpt und den Regenzufluss vom Berg verringert. Oben auf dem Berg suchen Teams zudem nach Schächten, die in die Höhle führen könnten.`,
      rep: [
        { f: `Pumpteam`, t: `Holen wir viele große Pumpen, sinkt das Wasser langsam. Aber das abgepumpte Wasser fließt in die Reisfelder flussabwärts.` },
        { f: `Suchtrupp am Berg`, t: `Wir haben auf dem Berg mehrere Schächte gefunden. Doch wir wissen nicht, ob einer mit dem inneren Teil der Höhle verbunden ist.` },
        { f: `Bohrunternehmer`, t: `Bohren wir vom Gipfel aus, erreichen wir die Jungen in wenigen Tagen.`, why: `Noch wusste niemand, wo die Jungen waren. Über der Höhle lag eine dicke Gesteinsschicht, und ohne genaue Position und Tiefe zu bohren, hatte keine Chance, sie in wenigen Tagen zu erreichen.` }
      ],
      inv: `Du hast die Vermessungskarte der Höhle mit der Form des Berges verglichen. Solange niemand weiß, wo die Jungen sind, lässt sich nicht entscheiden, wo man bohren soll.`,
      adv: {
        c: `Führen wir Pumpen, Tauchen und Suchen gleichzeitig. Und erklären wir den Menschen flussabwärts, deren Felder geflutet werden, alles sorgfältig.`,
        a: `Tauchen geht zu langsam. Holt schweres Gerät und bohrt senkrecht von oben.`,
        d: `Die bewährteste Methode sind geübte Taucher. Am besten stecken wir unsere Mittel ins Tauchen.`
      },
      flawWhy: `Ares nahm den Optimismus des Bohrunternehmers für bare Münze. Solange niemand wusste, wo die Jungen waren, ließ sich nicht einmal entscheiden, wo man bohren sollte.`,
      opt: [
        { l: `Pumpen, Umleiten, Tauchen und Schachtsuche gleichzeitig`, d: `Pumpe Wasser aus der Höhle und lenke die Wasserläufe am Berg um, damit weniger hineinfließt. Die Taucher verlegen die Führungsleinen jedes Mal ein Stück weiter. Erkläre den Bauern flussabwärts die Lage.`,
          ok: `Das Wasser sank langsam, und die Taucher konnten Leinen verlegen und tiefer vordringen. Die Bauern, deren Reisfelder überflutet wurden, akzeptierten den Plan.`,
          ng: `Die Pumpen liefen weiter, doch jeder starke Regen ließ das Wasser wieder steigen. Trotzdem kamen die Taucher Stück für Stück voran.` },
        { l: `Alles auf die Taucher setzen und ganz vordringen`, d: `Zieh Menschen und Material vom Pumpen und Suchen ab und setz sie beim Tauchen ein.`,
          ok: `Die Taucher kamen tiefer. Doch der Pegel fiel nicht, und jeder Tauchgang blieb gefährlich.`,
          ng: `Das Wasser stieg, und am Ende einer Führungsleine tief drinnen wäre ein Taucher beinahe nicht zurückgekommen.`,
          tl: `Alle Mittel gehen ins Tauchen, das Wasser bleibt hoch, und die gefährlichen Tauchgänge gehen weiter.` },
        { l: `Vom Berg hinabbohren, um sie direkt zu erreichen`, d: `Schaff schweres Gerät den Berg hinauf und bohre zum inneren Teil der Höhle.`,
          ok: `Die Bohrung begann. Doch noch immer weiß niemand, wo die Jungen sind.`,
          ng: `Das Loch erreichte die Höhle nie. Der Transport des schweren Geräts bremste auch die übrigen Arbeiten.`,
          tl: `Die Bohrung beginnt, bevor jemand weiß, wo die Jungen sind, und Zeit geht verloren.` }
      ],
      hist: `Das Rettungsteam pumpte mit großen Pumpen Wasser aus der Höhle und arbeitete am Berg daran, die Wasserläufe umzulenken. Die britischen Höhlentaucher Rick Stanton und John Volanthen drangen tiefer vor und verlegten Führungsleinen durch das trübe Wasser. Das abgepumpte Wasser überflutete Reisfelder flussabwärts, und die Bauern sollen dies akzeptiert haben.`,
      lesson: `Wenn du nicht alles auf einen Zug setzen kannst, führe die Züge, die Zeit kaufen, neben den Zügen, die vorwärtsbringen. Denen, die die Kosten tragen, die Lage zu erklären, gehört ebenfalls zur Operation.`,
      histTl: `Pumpte Wasser ab und lenkte Bäche um, während Taucher Leinen tiefer verlegten`
    },
    {
      clock: `2. Juli 2018`,
      title: `Gefunden`,
      sit: `Am Abend fanden zwei britische Taucher die 13 auf einem Felsvorsprung etwa 4 km vom Eingang entfernt. Es war rund zehn Tage nach dem Betreten der Höhle. Alle waren am Leben. Doch der Weg dorthin führt durch einen gefluteten Abschnitt nach dem anderen, und selbst geübte Taucher brauchen Stunden für eine Strecke. Die Jungen haben keine Taucherfahrung, und manche sind keine guten Schwimmer.`,
      rep: [
        { f: `Meldung vom Einsatzort`, t: `Alle 13 leben, bestätigt. Sie sind abgemagert, aber keiner scheint in Gefahr zu sein.` },
        { f: `Ärzteteam`, t: `Zuerst brauchen sie Essen, Wasser und etwas, das sie warm hält. Ein Arzt muss bei ihnen sein.` },
        { f: `Beurteilung der Höhlenluft`, t: `Die Kammer ist groß. Die Luft reicht monatelang.`, why: `Als später Retter kamen und gingen, sank der Sauerstoff in der Kammer. Bis Anfang Juli soll er auf etwa 15 % gefallen sein.` }
      ],
      inv: `Du hast Messgeräte für die Luft in der Kammer hineinbringen lassen. Vorerst gibt es genug Sauerstoff, doch er sinkt, je mehr Menschen hineingehen. Dass er monatelang reicht, kann niemand sagen.`,
      adv: {
        c: `Sie überstürzt herauszuholen ist viel zu gefährlich. Schicken wir weiter Essen und warten wir auf die Trockenzeit, wenn das Wasser sinkt.`,
        a: `Wir wissen, wo sie sind. Wir sollten sie sofort herausholen, vor dem nächsten Regen.`,
        d: `Uns fehlen Informationen. Den höchsten Erwartungswert hat, Warten und Tauchen gleichzeitig vorzubereiten und dabei die Bedingungen zu messen.`
      },
      flawWhy: `Minerva wählte das Warten aus einem richtigen Instinkt: Tauchen war gefährlich. Übersehen wurde jedoch die Gefahr des Wartens selbst. Der Sauerstoff würde sinken und der Regen das Wasser steigen lassen.`,
      opt: [
        { l: `Arzt und Team dalassen, alle Optionen parallel vorbereiten`, d: `Lass einen Marinearzt und Teammitglieder bei den 13. Bring Essen und Medizin hinein, pumpe weiter, suche nach Schächten und arbeite aus, wie man sie herausbekommt.`,
          ok: `Ein Marinearzt und Teammitglieder blieben bei den 13. Zwischen den Jungen und ihren Familien gingen nun Briefe hin und her, und die Jungen begannen wieder zu lächeln.`,
          ng: `Die Vorräte kamen an. Doch jede Hin- und Rückreise zur Kammer zehrte an den Tauchern.` },
        { l: `Monate warten, bis die Regenzeit endet`, d: `Bring weiter Vorräte hinein und warte auf die Trockenzeit, wenn das Wasser von selbst sinkt.`,
          ok: `Die Jungen sind versorgt und ruhig. Doch der Sauerstoff in der Kammer sinkt langsam.`,
          ng: `Der Regen ließ das Wasser steigen, und selbst die Versorgungstauchgänge wurden gefährlich. Der Sauerstoff sinkt weiter.`,
          tl: `Die Retter beschließen, Monate auf die Trockenzeit zu warten, und kämpfen gegen sinkenden Sauerstoff.` },
        { l: `Taucher sollen sie sofort herausholen`, d: `Handle vor dem nächsten Regen, ohne auf Vorbereitungen zu warten.`,
          ok: `Der erste Junge wurde herausgebracht. Doch es fehlte an Geräten und Verfahren, und die Taucher gerieten an ihre Grenzen.`,
          ng: `Ein unvorbereitet ins Wasser gegangener Junge erstarrte unterwegs. Ein Taucher kämpfte darum, ihn zurückzubringen.`,
          tl: `Die Retter versuchen, die Jungen unvorbereitet herauszuholen, und geraten unter Wasser in Gefahr.` }
      ],
      hist: `Am 2. Juli fanden die britischen Taucher John Volanthen und Rick Stanton die 13. Das Video des Wortwechsels „Wie viele seid ihr?“ „Dreizehn.“ ging um die Welt. Danach blieben ein Arzt der thailändischen Marine und Teammitglieder bei den Jungen und lieferten Essen und Medizin. Warten, Tauchen und Bohren wurden parallel geprüft.`,
      lesson: `Sie zu finden ist nicht die Ziellinie. Gerade wenn du erleichtert bist, miss weiter die Bedingungen, die sich mit der Zeit verschlechtern, wie Sauerstoff und Wetter.`,
      histTl: `Britische Taucher fanden die 13. Ein Arzt und ein Team blieben bei ihnen.`
    },
    {
      clock: `6. Juli 2018`,
      title: `Ein Todesfall`,
      sit: `Am frühen Morgen starb Saman Kunan, ein ehemaliger Navy SEAL der thailändischen Marine. Er soll auf dem Rückweg, nachdem er Luftflaschen tief in die Höhle gebracht hatte, unter Wasser das Bewusstsein verloren haben. Nun ist klar, dass selbst ein erfahrener Taucher auf dieser Route sein Leben verlieren kann. Der Sauerstoff in der Kammer sinkt weiter. Meteorologen sagen, in wenigen Tagen komme wieder starker Regen.`,
      rep: [
        { f: `Wetterdienst`, t: `Innerhalb weniger Tage wird starker Regen erwartet. Kommt er, steigt das Wasser wieder.` },
        { f: `Ärzteteam`, t: `Der Sauerstoff in der Kammer sinkt. Bleiben sie viel länger, schadet es der Gesundheit der Jungen.` },
        { f: `Tauchlehrer`, t: `Mit ein paar Tagen Übung können die Jungen selbst hinaustauchen.`, why: `Manche Stellen waren so eng, dass Taucher ihre Flaschen vom Körper nehmen mussten, um durchzukommen, und die Sicht war fast null. Für Kinder ohne Taucherfahrung war es äußerst schwer, beim stundenlangen Tauchen in dunklem, engem Wasser ruhig zu bleiben.` }
      ],
      inv: `Du hast die Taucher gebeten, die Route genau zu beschreiben. Enge geflutete Gänge ohne Sicht folgen aufeinander. Sie sagen, selbst geübte erwachsene Taucher mache das Angst.`,
      adv: {
        c: `Ein so erfahrener Mann wie Saman ist gestorben. Wir können Kinder nicht durch diese Route schicken. Warten wir.`,
        a: `Wenn sie üben, können die Kinder allein hinaus. Wir sollten handeln, bevor der Regen kommt.`,
        d: `Regenprognose und Sauerstoffverlauf zusammen ergeben: Je länger wir warten, desto geringer die Erfolgschance. Von Experten tragen zu lassen hat den höchsten Erwartungswert.`
      },
      flawWhy: `Ares hatte recht, dass vor dem Regen gehandelt werden musste. Übersehen wurde aber die Gefahr, die Jungen allein hinaustauchen zu lassen.`,
      opt: [
        { l: `Warten, bis die Regenzeit endet`, d: `Bring weiter Vorräte und Sauerstoff hinein und warte, dass das Wasser sinkt.`,
          ok: `Die Jungen halten durch. Doch der Regen rückt näher, und die Last für die Taucher, die Sauerstoff bringen, wächst weiter.`,
          ng: `Starker Regen ließ das Wasser steigen. Der Weg zur Kammer wurde noch schwerer, und der Sauerstoff sinkt weiter.`,
          tl: `Die Retter beschließen zu warten, doch Regen lässt das Wasser steigen, und der Sauerstoff sinkt weiter.` },
        { l: `Jeden Jungen von geübten Tauchern hinausbringen lassen`, d: `Lass noch vor dem Regen mit jedem Jungen einen Taucher gehen und ihn durchs Wasser tragen. Verlege Führungsleinen und Flaschen entlang der Route und postiere Leute an Schlüsselpunkten.`,
          ok: `Die Entscheidung, die Rettung zu beginnen, fiel. Die Taucher begannen, Flaschen und Leute an Schlüsselpunkten entlang der Route zu platzieren.`,
          ng: `Der Plan stand. Doch selbst unter den Tauchern fürchteten einige noch, dass es nicht alle schaffen könnten.` },
        { l: `Jungen kurz trainieren und allein hinaustauchen lassen`, d: `Bring ihnen die Grundlagen des Tauchens bei und lass die Jungen selbst hinaustauchen, mit Tauchern davor und dahinter.`,
          ok: `Einige Jungen lernten zu tauchen. Doch vor den engen Gängen erstarrten viele vor Angst.`,
          ng: `Beim Training geriet ein Junge in Panik und riss sich fast die Maske ab. Der Plan kam zum Stillstand.`,
          tl: `Nach kurzem Training versuchen die Jungen allein hinauszutauchen und geraten unter Wasser in Gefahr.` }
      ],
      hist: `Saman Kunans Tod löste in Thailand und der Welt tiefe Trauer aus. Nach Abwägen der Regenprognose und des sinkenden Sauerstoffs beschloss die Rettungsleitung, dass Taucher die Jungen hinausbringen. Die Rettung begann am 8. Juli.`,
      lesson: `Ein kostbares Opfer zeigt die wahre Gefahr einer Operation. Vergleiche auch in der Trauer ruhig die Gefahr des Wartens mit der Gefahr des Handelns.`,
      histTl: `Saman Kunan starb im Dienst. Die Rettung durch Taucher wurde beschlossen.`
    },
    {
      clock: `7. Juli 2018`,
      title: `Im Schlaf getragen`,
      sit: `Richard Harris, ein australischer Anästhesist und zugleich erfahrener Höhlentaucher, hat die Jungen tief in der Höhle untersucht. Gerät ein Kind im dunklen, engen Wasser in Panik, ist auch der begleitende Taucher in Gefahr. Dr. Harris und andere entwickelten einen Plan: die Jungen unter Narkose setzen, ihnen Vollgesichtsmasken anlegen und von Tauchern hinaustragen lassen. So etwas wurde noch nie gemacht.`,
      rep: [
        { f: `Ärzteteam`, t: `Schlafen sie, gibt es keine Panik. Aber ihre Atmung könnte unter Wasser schwächer werden, und unterwegs muss Narkosemittel nachgegeben werden.` },
        { f: `Navy SEALs`, t: `Thailändische Teammitglieder stehen entlang der Route bereit, um die Jungen von den Tauchern zu übernehmen.` },
        { f: `Stimmen vor der Höhle`, t: `Die Jungen sind ruhig. Auch ohne Narkose geraten sie nicht in Panik, wenn jemand bei ihnen ist.`, why: `In der Kammer ruhig zu sein war das eine. Stundenlang durch enges Wasser ohne Sicht getragen zu werden das andere. Unter Wasser die Maske abzunehmen, konnte tödlich sein.` }
      ],
      inv: `Du hast bei den Tauchern nachgefragt. An den engen Stellen müssen sie ihre Flaschen vor sich herschieben, um durchzukommen. Gerät ein Kind dort in Panik, kann es selbst der begleitende Taucher nicht halten.`,
      adv: {
        c: `Es wurde noch nie gemacht, aber nur so lässt sich die Gefahr der Panik ausschalten. Tragen wir jeden Tag nur einige hinaus und übertreiben wir es nicht.`,
        a: `Der Regen ist fast da. Holen wir alle an einem Tag heraus.`,
        d: `Die Narkose birgt die Gefahr eines Atemstillstands. Eine Methode ohne Medikamente dürfte ein geringeres Komplikationsrisiko haben.`
      },
      flawWhy: `Laplace zählte nur das Komplikationsrisiko der Narkose. Nicht eingerechnet war die Gefahr, dass ein Kind im Wasser ohne Sicht in Panik gerät.`,
      opt: [
        { l: `Ohne Narkose, von Tauchern begleitet, hinausbringen`, d: `Lass die Jungen wach und von Tauchern an der Hand durchs Wasser führen.`,
          ok: `Der erste Junge kam heraus. Doch an einer engen Stelle geriet er in Panik und schlug um sich, und auch der Taucher war fast in Not.`,
          ng: `Ein Junge geriet in einem engen Gang in Panik. Der begleitende Taucher mühte sich, ihn zu halten, und schaffte es nur knapp zurück.`,
          tl: `Die Jungen werden ohne Narkose hinausgebracht, und einer gerät in einem engen Gang in Panik.` },
        { l: `Narkose, Taucher tragen jeden Tag einige hinaus`, d: `Versetze die Jungen in Schlaf, leg ihnen Vollgesichtsmasken an und lass sie von geübten Tauchern tragen. Postiere Leute an Schlüsselpunkten und hole jeden Tag einige heraus, ohne zu übertreiben.`,
          ok: `Am 8. Juli kamen vier heraus, am 9. Juli vier und am 10. Juli die letzten vier Jungen und der Trainer. Alle 13 wurden gerettet, und schließlich kamen auch die Taucher und Ärzte aus der Höhle.`,
          ng: `Manchmal dauerte der Transport länger als geplant. Trotzdem wurden sie einer nach dem anderen herausgebracht.` },
        { l: `Alle an einem einzigen Tag hinaustragen`, d: `Setz vor dem Regen jeden Taucher ein und hole alle 13 auf einmal heraus.`,
          ok: `Alle waren an einem Tag draußen. Doch die Taucher waren erschöpft, und es gab viele Beinahe-Unfälle.`,
          ng: `Ein Taucher, der ohne Pause getaucht war, wurde unterwegs krank und blieb samt dem Jungen, den er trug, stecken.`,
          tl: `Die Retter versuchen, alle an einem Tag herauszuholen, und erschöpfte Taucher erhöhen das Unfallrisiko.` }
      ],
      hist: `Auf Vorschlag von Dr. Harris wurden die Jungen unter Narkose gesetzt und von Tauchern hinausgetragen. Die Rettung wurde auf drei Tage verteilt: vier Jungen am 8. Juli, vier am 9. Juli und die letzten vier Jungen samt Trainer am 10. Juli. Auch der Marinearzt und die Teammitglieder, die bei den Jungen geblieben waren, kamen am Ende sicher heraus.`,
      lesson: `Auch ein Plan ohne Vorbild sollte gegen die Gefahren der anderen Pläne abgewogen werden. Die Methode, die die größte Gefahr beseitigt, kann sich als die sicherste erweisen.`,
      histTl: `Unter Narkose hinausgetragen. Alle 13 in drei Tagen gerettet.`
    }
  ]
};

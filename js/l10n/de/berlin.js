window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Die Berliner Luftbrücke`,
  sub: `Zwei Millionen Menschen aus der Luft versorgen`,
  year: `1948 bis 1949`,
  place: `Hauptquartier der US-Militärregierung, Berlin, Deutschland`,
  role: `US-Militärgouverneur in Deutschland`,
  roleNote: `An der Stelle von General Lucius D. Clay und Generalmajor William H. Tunner, der die Luftbrücke leitete`,
  meters: [`Versorgung West-Berlins`, `Vertrauen der Berliner`, `Spielraum gegen einen Krieg`],
  intro: [
    `1945 wurde das besiegte Deutschland in vier Zonen aufgeteilt, besetzt von den Vereinigten Staaten, Großbritannien, Frankreich und der Sowjetunion.`,
    `Die Hauptstadt Berlin lag tief in der sowjetischen Zone, und die Stadt selbst war unter den vier Mächten aufgeteilt. Etwa zwei Millionen Menschen leben in West-Berlin, dem Teil unter den drei Westmächten.`,
    `Im Juni 1948 führten die Westmächte in ihren Zonen eine neue Währung ein. Die Sowjets reagierten mit Wut.`,
    `Du bist der US-Militärgouverneur in Deutschland. Soeben ist die Meldung eingegangen, dass die Eisenbahn nach Berlin stillsteht.`
  ],
  endings: [
    { title: `Die Blockade ist gebrochen`, text: `Die Blockade endete ohne einen einzigen Schuss. Die Tage, in denen eine Stadt aus der Luft am Leben gehalten wurde, haben die Menschen in West-Berlin und den Westen eng zusammengeschweißt.` },
    { title: `Ein eisiger Sieg`, text: `West-Berlin wurde gerettet. Doch der Winter der knappen Versorgung war lang und hat tiefe Narben bei den Menschen und in ihrem Leben hinterlassen.` },
    { title: `Eine aufgegebene Stadt`, text: `Du konntest West-Berlin nicht halten. Seine Menschen haben aufgehört, den Versprechen des Westens zu glauben.` }
  ],
  epilogue: `In der Geschichte hob die Sowjetunion die Blockade am 12. Mai 1949 auf. Die Luftbrücke lief bis Ende September weiter, um Vorräte anzulegen, und insgesamt wurden etwa 2,3 Millionen Tonnen Güter eingeflogen. Rund 100 Menschen, darunter amerikanische und britische Flugzeugbesatzungen und deutsche Arbeiter, starben bei Unfällen im Zusammenhang mit der Luftbrücke. Noch 1949 gründete der Westen die Nordatlantikpakt-Organisation (NATO), und Deutschland wurde in zwei Staaten geteilt, Ost und West.`,
  turns: [
    {
      clock: `24. Juni 1948`,
      title: `Die Blockade`,
      sit: `Unter Berufung auf „technische Schwierigkeiten“ haben die Sowjets jede Eisenbahnlinie, Straße und Wasserstraße von den Westzonen nach West-Berlin unterbrochen. Auch der Strom aus Kraftwerken im sowjetischen Sektor wurde abgeschaltet. West-Berlin hat nur noch Lebensmittel für etwa einen Monat und Kohle für etwa anderthalb Monate. Da die Landwege gesperrt sind, bleiben nur drei Luftkorridore, die die Westzonen mit Berlin verbinden. Ihre Nutzung ist in einem Abkommen schriftlich festgehalten, das die vier Mächte nach dem Krieg geschlossen haben.`,
      rep: [
        { f: `US-Luftwaffe in Europa`, t: `Wir haben etwa 100 zweimotorige C-47-Transporter in Europa. Jeder kann rund 3 Tonnen laden.` },
        { f: `Hoher Beamter in Washington`, t: `Eine Zwei-Millionen-Stadt aus der Luft zu versorgen ist unmöglich, egal wie viele Flugzeuge wir zusammenziehen. Wir sollten West-Berlin räumen, solange wir noch können.`, why: `Die Luftbrücke brachte große C-54-Transporter und verbesserte ihre Verfahren. Bis zum nächsten Frühjahr flog sie im Schnitt etwa 8.000 Tonnen am Tag ein. Der Beamte hatte die Grenze allein nach der Anfangskapazität beurteilt.` },
        { f: `West-Berliner Magistrat`, t: `Die Stadt braucht mehrere tausend Tonnen Lebensmittel und Kohle am Tag.` }
      ],
      inv: `Du hast Transportexperten die Zahlen neu berechnen lassen. Eine große viermotorige C-54 kann etwa 10 Tonnen laden. Wenn Flugzeuge aus aller Welt zusammengezogen und Tag und Nacht geflogen werden, lässt sich der Bedarf der Stadt womöglich annähernd decken.`,
      adv: {
        c: `Ein Rückzug liefert zwei Millionen Menschen den Sowjets aus, und Panzer zu schicken riskiert Krieg. In der Luft gibt es keinen Zusammenstoß, solange sie nicht das Feuer eröffnen.`,
        a: `Wir haben das Recht, die Straßen zu benutzen. Stoß mit einem bewaffneten Konvoi durch und zeig, dass die Blockade sinnlos ist.`,
        d: `Gemessen am Bedarf der Stadt kann unsere jetzige Kapazität aus der Luft weniger als 10 % decken. Vernünftig ist es, den Rückzug vorzubereiten.`
      },
      flawWhy: `Laplace hat mit der Zahl der heute verfügbaren Transporter gerechnet. Nicht bedacht wurde, dass zusätzliche Flugzeuge und neue Verfahren die Kapazität vervielfachen können.`,
      opt: [
        { l: `Rückzug aus West-Berlin vorbereiten`, d: `Eine Luftbrücke kann nicht gelingen. Vermeide den Krieg und zieh westliches Personal und Material ab.`,
          ok: `Ein Kampf wurde vermieden. Doch die Menschen in West-Berlin fühlten sich im Stich gelassen.`,
          ng: `Gerüchte vom Rückzug verbreiteten sich, und West-Berlin versank im Chaos. In ganz Westeuropa begann man, an Amerikas Versprechen zu zweifeln.`,
          tl: `Der Westen kündigt an, West-Berlin zu verlassen. Ganz Berlin gerät unter sowjetische Kontrolle.` },
        { l: `Luftbrücke starten`, d: `Lass die vorhandenen Transporter sofort fliegen. Zieh zugleich größere Flugzeuge aus aller Welt zusammen.`,
          ok: `Am 26. Juni begannen amerikanische Transporter, nach Berlin zu fliegen. Auch Großbritannien startete seine eigene Luftbrücke. Das Dröhnen der Transportflugzeuge über West-Berlin riss nicht mehr ab.`,
          ng: `Die Luftbrücke begann, doch in den ersten Tagen brachte sie nur einen kleinen Teil dessen, was die Stadt brauchte.` },
        { l: `Mit bewaffnetem Konvoi auf der Straße durchbrechen`, d: `Schick eine Lastwagenkolonne unter dem Schutz von Kampftruppen über die Straße.`,
          ok: `Der Konvoi erreichte Berlin. Doch die Sowjets zogen Truppen an der Zonengrenze zusammen und machten klar, dass der nächste Konvoi nicht durchkommen werde.`,
          ng: `Sowjetische Truppen sperrten die Straße, und der Konvoi saß fest, während beide Seiten die Waffen aufeinander richteten.`,
          tl: `Ein bewaffneter US-Konvoi fährt in die sowjetische Zone. Er steht sowjetischen Truppen gegenüber, und die Spannung steigt steil an.` }
      ],
      hist: `Clay entschied, die Versorgung auf dem Luftweg zu beginnen. Am 26. Juni flogen erstmals amerikanische Transporter nach Berlin, und Großbritannien startete seine eigene Luftbrücke. Es heißt, als Clay den Luftwaffengeneral Curtis LeMay anrief und fragte: „Können Sie Kohle transportieren?“, habe LeMay geantwortet: „Wir können alles transportieren.“`,
      lesson: `Urteile nicht nur danach, ob deine jetzige Kraft ausreicht. Frage zuerst, ob es einen Weg gibt, sie zu vervielfachen.`,
      histTl: `Startete am 26. Juni die Luftbrücke nach Berlin`
    },
    {
      clock: `Juli 1948`,
      title: `Panzer oder Flügel?`,
      sit: `Die Luftbrücke läuft, doch sie kann noch immer nicht liefern, was die Stadt braucht. Clay ist seit Langem überzeugt: Fährt ein Konvoi mit Kampftruppen als Eskorte über die Straße, werden die Sowjets nicht eingreifen. In Washington wird weiter darüber gestritten, ob man es versuchen soll. Ein Treffen mit dem Präsidenten steht bevor.`,
      rep: [
        { f: `Vereinigte Stabschefs`, t: `Die sowjetischen Truppen rund um Deutschland sind den westlichen weit überlegen. Kommt es am Boden zum Gefecht, können sich die US-Truppen in Berlin nicht halten.` },
        { f: `Örtlicher Nachrichtendienst`, t: `Die Sowjets werden niemals auf einen Konvoi feuern. Sie werden nur zum Schein die Straße ein wenig sperren.`, why: `Niemand wusste, wie weit die Sowjets gehen würden. Ein Konvoi vor einer gesperrten Brücke oder Straße hätte zwischen Durchbrechen und Umkehren wählen müssen. Durchbrechen hieß Kampf. Umkehren hätte die Schwäche des Westens gezeigt.` },
        { f: `Luftwaffe`, t: `Wenn wir große C-54 aus dem Pazifik und aus der Heimat holen, können wir weit mehr transportieren. Aber wir müssen die Stützpunkte ausbauen und Besatzungen finden.` }
      ],
      inv: `Du hast die sowjetischen Bewegungen prüfen lassen. Entlang der Straße stehen Pioniereinheiten. Sie könnten eine Brücke sperren, indem sie sie für „reparaturbedürftig“ erklären. Ob sie das Feuer eröffnen würden, kann niemand sicher sagen.`,
      adv: {
        c: `Ist ein Konvoi erst einmal unterwegs, gibt es kein Zurück. Eine Luftbrücke kann man weiterführen oder einstellen.`,
        a: `Zeig Stärke, und sie werden zurückweichen. Brich die Blockade mit einem Konvoi.`,
        d: `Nach meinen Schätzungen haben wir gute Chancen, bis zum Winter nahe an die nötige Tonnage zu kommen, wenn wir C-54 zusammenziehen.`
      },
      flawWhy: `Ares setzte voraus, dass die Sowjets nicht schießen würden. Diese Annahme war nur eine Hoffnung, und wäre sie falsch gewesen, hätte der Preis Krieg geheißen.`,
      opt: [
        { l: `Washington zu einem bewaffneten Konvoi drängen`, d: `Argumentiere, dass der Konvoi die Luftbrücke nicht ersetzt. Er ist ein Schritt, um die Blockade frontal zu brechen.`,
          ok: `Beim Treffen in Washington lehnte Präsident Truman den Konvoi ab. Stattdessen beschloss er, mehr große C-54-Transporter zu schicken und die Luftbrücke ernsthaft auszubauen.`,
          ng: `Die Konvoi-Debatte belastete das Verhältnis zu Washington. Dennoch wurde der Ausbau der Luftbrücke genehmigt.` },
        { l: `Luftbrücke ausbauen und große Flugzeuge anfordern`, d: `Lass die Konvoi-Idee fallen. Fordere von Washington viele C-54 und größere Stützpunkte.`,
          ok: `Washington beschloss rasch, mehr C-54 zu schicken. Die Zeit, die in Debatten geflossen wäre, floss in den Ausbau der Stützpunkte.`,
          ng: `Mehr Flugzeuge wurden bewilligt, doch es dauerte, bis Maschinen und Besatzungen eintrafen.`,
          tl: `Der Militärgouverneur lässt die Konvoi-Idee fallen und fordert nur mehr Transporter.` },
        { l: `Mit den Sowjets verhandeln und die neue Währung in Berlin zurückziehen`, d: `Beseitige den Anlass der Blockade und bring sie dazu, die Straßen wieder zu öffnen.`,
          ok: `Ein Teil der Güter kam wieder auf dem Landweg an. Doch die Menschen in West-Berlin sahen darin ein Einknicken des Westens unter Druck.`,
          ng: `Der Rückzug der Währung stellte die Sowjets nicht zufrieden. Sie forderten, den Aufbau eines westdeutschen Staates ganz einzustellen.`,
          tl: `Der Westen zieht die neue Währung in Berlin zurück. Die Sowjets stellen die nächste Forderung.` }
      ],
      hist: `Im Juli drängte Clay Washington nachdrücklich, einen bewaffneten Konvoi über die Straße zu schicken. Bei einem Treffen Ende Juli lehnte Präsident Truman dies ab. Stattdessen beschloss er, viele weitere große C-54-Transporter nach Europa zu schicken und die Luftbrücke ernsthaft auszubauen. An der Politik, in Berlin zu bleiben, änderte sich nichts.`,
      lesson: `Je härter der Zug, desto weniger solltest du voraussetzen, wie die Gegenseite reagiert. Vergleiche, ob du umkehren kannst, falls du dich irrst.`,
      histTl: `Der Konvoi wurde abgelehnt, die Luftbrücke mit mehr C-54 ausgebaut`
    },
    {
      clock: `13. August 1948`,
      title: `Schwarzer Freitag`,
      sit: `Ende Juli traf Generalmajor William Tunner ein, um die Luftbrücke neu aufzubauen. Im Krieg hatte er die Luftbrücke über den Himalaya geleitet, bekannt als „the Hump“. Jetzt ist Freitag, der 13. August. Tiefe Wolken und Regen liegen über dem Flughafen Tempelhof. Eine C-54 schoss über die Landebahn hinaus und ging in Flammen auf, eine weitere Maschine verunglückte bei der Landung. Immer mehr Transporter treffen über Berlin ein und kreisen in verschiedenen Höhen übereinander. Tunner selbst sitzt in einem von ihnen.`,
      rep: [
        { f: `Kontrollturm Tempelhof`, t: `Wenn wir sie oben halten, reißt die Wolkendecke bald auf. Wir können sie einzeln herunterholen.`, why: `Das Wetter besserte sich nicht so bald. Transporter mit begrenztem Treibstoff, die übereinander gestapelt in engem Luftraum kreisten, machten einen Zusammenstoß in der Luft nur wahrscheinlicher.` },
        { f: `Wetterdienst`, t: `Die tiefen Wolken dürften noch eine Weile anhalten.` },
        { f: `Transportpilot`, t: `Der Himmel ist überfüllt. Im Funk drängen sich die Maschinen, die auf Anweisungen der Flugsicherung warten.` }
      ],
      inv: `Du hast die neuesten Wetterberichte geprüft. Nichts deutet darauf hin, dass die Wolken aufreißen. Die wartenden Maschinen haben nur begrenzt Treibstoff.`,
      adv: {
        c: `Es hat Unfälle gegeben. Stell die ganze Luftbrücke ein, bis wir wissen, dass sie sicher ist.`,
        a: `Wir sollten so viele Maschinen landen wie möglich. Halte sie oben und hol sie der Reihe nach herunter.`,
        d: `Je mehr Maschinen oben warten, desto schneller steigt das Kollisionsrisiko. Schick alle zum Stützpunkt zurück und baue den Fluss neu auf.`
      },
      flawWhy: `Minerva richtete den Blick auf die Unfälle selbst. Die eigentliche Gefahr war ein System, bei dem sich Transporter bei schlechtem Wetter in der Luft stauen. Ein Stopp der Luftbrücke ließe Berlin die Vorräte ausgehen.`,
      opt: [
        { l: `Oben halten und der Reihe nach landen`, d: `Warte, bis die Wolken aufreißen, und lass dann eine Maschine nach der anderen landen.`,
          ok: `Einige Maschinen kamen herunter, doch das Chaos in der Luft ging weiter. Dass kein schwerer Unfall geschah, war Glück.`,
          ng: `Unter den wartenden Maschinen häuften sich Beinahezusammenstöße, und Flugzeuge mit knappem Treibstoff mussten auf andere Flugplätze ausweichen.`,
          tl: `Die Transporter stauen sich über Berlin, und die Unfallgefahr erreicht die Grenze.` },
        { l: `Alle Wartenden zurückschicken, Flugregeln neu schreiben`, d: `Schick jede Maschine, die nicht landen kann, zu ihrem Stützpunkt im Westen zurück. Ab jetzt wird in festen Abständen geflogen und nie ein zweiter Landeanflug versucht. Wer nicht landen kann, fliegt direkt heim.`,
          ok: `Tunner schickte alle wartenden Maschinen zum Stützpunkt zurück. Von da an flogen die Transporter im Abstand weniger Minuten mit gleicher Geschwindigkeit und landeten bei jedem Wetter nach Instrumenten. Beim Entladen blieben die Besatzungen bei ihren Maschinen, und Lastwagen brachten ihnen Imbisse.`,
          ng: `Bis sich alle an die neuen Regeln gewöhnt hatten, sank die Tonnage eine Zeit lang.` },
        { l: `An Schlechtwettertagen die Luftbrücke aussetzen`, d: `Sicherheit geht vor. Flieg die Fracht an klaren Tagen.`,
          ok: `Es gab weniger Unfälle. Doch klare Tage allein reichten nicht, um genug zu transportieren.`,
          ng: `Im Herbst folgte ein Nebeltag auf den anderen, und die Transporter flogen tagelang nicht.`,
          tl: `Die Luftbrücke ruht an Schlechtwettertagen. Der Herbstnebel lässt die Flugtage drastisch schrumpfen.` }
      ],
      hist: `Am 13. August schickte Tunner alle in der Luft wartenden Transporter zum Stützpunkt zurück. Dann legte er fest, dass jede Maschine nur einmal zu landen versucht und umkehrt, wenn es nicht gelingt. Die Transporter flogen in ununterbrochener Folge in festen Abständen und landeten bei jedem Wetter nach Instrumenten. Auch die Entladezeiten wurden verkürzt, und die Tonnage stieg stark an.`,
      lesson: `Wenn ein Unfall passiert, denke nicht nur an Aufhören oder Weitermachen. Baue das System um, das die Gefahr erzeugt.`,
      histTl: `Schickte alle wartenden Maschinen zurück und erneuerte die Verfahren der Luftbrücke`
    },
    {
      clock: `November 1948`,
      title: `Kohle für den Winter`,
      sit: `Der Winter naht, und Berlin liegt immer öfter in dichtem Nebel. Die Tonnage sinkt. Den größten Teil der Luftbrückenfracht macht Kohle aus. Reicht die Kohle für Heizung, Strom und Fabriken nicht, werden die Menschen nicht nur frieren, sondern auch ihre Arbeit verlieren. Im September rief der West-Berliner Politiker Ernst Reuter vor Hunderttausenden: „Ihr Völker der Welt, schaut auf diese Stadt.“ Die Sowjets drängen die West-Berliner, sich im Ostsektor Rationen zu holen.`,
      rep: [
        { f: `West-Berliner Magistrat`, t: `Wir bauen in Tegel einen neuen Flugplatz. Viele Bürger arbeiten von Hand mit, bald dürfte er fertig sein.` },
        { f: `Sowjetische Verlautbarung`, t: `Zahlreiche West-Berliner lassen sich für Rationen im Osten registrieren.`, why: `Nur ein kleiner Teil der West-Berliner ließ sich für Rationen im Osten registrieren. Die meisten nahmen lieber Kälte und karges Essen in Kauf.` },
        { f: `Stromversorgungsamt`, t: `Wird die Kohle knapp, müssen wir den Strom für Haushalte auf wenige Stunden am Tag begrenzen.` }
      ],
      inv: `Du hast bei den Verantwortlichen in jedem Bezirk nachgefragt. Nur ein kleiner Teil der West-Berliner hat sich für Rationen im Osten registriert.`,
      adv: {
        c: `Die Menschen beginnen, auf sowjetische Rationen auszuweichen. Wenigstens für den Winter sollten wir die sowjetischen Bedingungen annehmen und die Straßen wieder öffnen.`,
        a: `Hol mehr Transporter und flieg die Kohle ein, dann überstehen wir den Winter. Es gibt keinen Grund, jetzt zurückzuweichen.`,
        d: `Pro Tonne trägt Nahrung am meisten dazu bei, Menschen am Leben zu halten. Kürz die Kohle und gib Lebensmitteln Vorrang.`
      },
      flawWhy: `Laplace verglich nur die Kalorien der Lebensmittel. Bleibt die Kohle aus, fallen auch Strom, Wasser, Abwasser und Fabriken aus, und das ganze Leben der Stadt bricht zusammen.`,
      opt: [
        { l: `Lebensmittel zuerst, Kohle auf ein Minimum`, d: `Sorge dafür, dass niemand hungert. Bitte die Menschen, die Kälte zu ertragen.`,
          ok: `Es gab genug zu essen. Doch die Stromausfälle nahmen zu, Fabriken standen still, und mehr Menschen verloren ihre Arbeit.`,
          ng: `Den Kraftwerken ging fast die Kohle aus, und selbst Krankenhäuser und Wasserversorgung standen kurz vor dem Ausfall.`,
          tl: `Die Kohleflüge werden gekürzt. Der Strom fällt aus, und Fabriken und Krankenhäuser leiden in der Winterkälte.` },
        { l: `Mehr Transporter holen und zuerst Kohle einfliegen`, d: `Fordere von Washington noch mehr C-54. Gib den größten Teil der Fracht der Kohle und begrenze den Haushaltsstrom auf wenige Stunden am Tag. Treib den neuen Flugplatz zur Fertigstellung.`,
          ok: `Der neue Flugplatz in Tegel ging in Betrieb. Die Haushalte hatten nur wenige Stunden am Tag Strom, doch die Menschen ertrugen die Kälte und kamen allmählich durch den Winter.`,
          ng: `Der Nebel hielt an, und die Tonnage blieb hinter dem Plan zurück. Die Menschen durchleben einen dunklen, kalten Winter.` },
        { l: `Sowjetische Bedingungen annehmen, Straßen für den Winter öffnen`, d: `Lass das Geld der sowjetischen Zone in West-Berlin zu und erreiche, dass die Straßen wieder geöffnet werden.`,
          ok: `Die Lastwagen rollen wieder. Doch West-Berlins Wirtschaft gleitet in sowjetische Hände.`,
          ng: `Die Straßen öffneten sich nur einen Spalt, und die Sowjets schränkten den Verkehr streng ein. Die Menschen fühlten sich vom Westen verraten.`,
          tl: `Der Westen nimmt die sowjetischen Bedingungen an. Das Geld der Sowjetzone breitet sich in West-Berlin aus.` }
      ],
      hist: `Den Winter über bestand der größte Teil der Luftbrückenfracht aus Kohle. Der Haushaltsstrom war auf wenige Stunden am Tag begrenzt, und die Menschen ertrugen die Kälte mit wenig Heizung. In Tegel bauten Bürger von Hand einen neuen Flugplatz, der in etwa drei Monaten fertig war. Die Regierung Truman bewilligte noch mehr C-54. Nur ein kleiner Teil der West-Berliner ließ sich für Rationen im Osten registrieren.`,
      lesson: `Was du aufrechterhalten musst, ist nicht jede Zahl für sich, sondern das ganze System des Alltags. Finde zuerst den Teil, dessen Ausfall alles andere mitreißt.`,
      histTl: `Gab der Kohle Vorrang und baute in Tegel einen neuen Flugplatz`
    },
    {
      clock: `April 1949`,
      title: `Das Ende der Blockade`,
      sit: `Im Frühjahr bringt die Luftbrücke im Schnitt etwa 8.000 Tonnen am Tag. Am 16. April flog sie an einem einzigen Tag etwa 13.000 Tonnen ein. Der Westen hält zudem eine Gegenblockade aufrecht, die Waren in die Sowjetzone stoppt. Bei den Vereinten Nationen hat der sowjetische Vertreter begonnen, eine Aufhebung der Blockade anzudeuten. Manche glauben, die Sowjets würden verlangen, die Pläne des Westens für einen westdeutschen Staat zu stoppen.`,
      rep: [
        { f: `Außenministerium`, t: `Offenbar verlangen die Sowjets für die Aufhebung der Blockade nur ein Treffen der vier Außenminister.` },
        { f: `Hoher Beamter in Washington`, t: `Die Sowjets werden die Blockade nie aufheben, solange wir die Gründung eines westdeutschen Staates nicht stoppen.`, why: `Am Ende hoben die Sowjets die Blockade auf, ohne dass die Gründung Westdeutschlands gestoppt wurde. Vereinbart war, dass beide Seiten ihre Blockaden aufheben und die Außenminister sich treffen.` },
        { f: `Luftwaffe`, t: `Selbst wenn die Blockade aufgehoben wird, ist nicht garantiert, dass die Landwege sofort normal funktionieren.` }
      ],
      inv: `Du hast die Sowjets über diplomatische Kanäle sondieren lassen. Ihr Vertreter scheint den Stopp des westdeutschen Staates nicht zur Bedingung für die Aufhebung der Blockade zu machen.`,
      adv: {
        c: `Die Kriegsgefahr zu beseitigen hat Vorrang. Verschieb notfalls den westdeutschen Staat und sorge dafür, dass die Blockade endet.`,
        a: `Die Luftbrücke gewinnt. Wir müssen nicht verhandeln. Warte einfach, bis die Blockade zusammenbricht.`,
        d: `Durch Verhandeln geht wenig verloren. Für den Fall, dass die Straßen erneut gesperrt werden, sollte die Luftbrücke aber noch eine Weile weiterlaufen.`
      },
      flawWhy: `Minerva stützte sich auf den Bericht, es werde „keine Aufhebung ohne Stopp des Staates“ geben. Tatsächlich endete die Blockade mit einem weit kleineren Zugeständnis.`,
      opt: [
        { l: `Weststaat verschieben, um das Blockadeende zu sichern`, d: `Mach notfalls ein großes Zugeständnis, aber beende die Blockade auf jeden Fall.`,
          ok: `Die Blockade wurde aufgehoben. Doch die Westdeutschen sahen darin ein Einknicken des Westens unter Druck.`,
          ng: `Als die Sowjets das Zugeständnis sahen, stellten sie eine weitere Forderung. Die Gespräche zogen sich hin.`,
          tl: `Der Westen verschiebt den westdeutschen Staat. Die Sowjets fordern mehr, und die Gespräche ziehen sich hin.` },
        { l: `Blockadeende gegen Außenministertreffen, Luftbrücke vorerst weiter`, d: `Stimme zu, dass beide Seiten ihre Blockaden aufheben und die vier Außenminister sich treffen. Lege weiter Vorräte aus der Luft an, bis die Landwege verlässlich funktionieren.`,
          ok: `Kurz nach Mitternacht am 12. Mai wurde die Blockade aufgehoben. Als die ersten Fahrzeuge nach Berlin den Kontrollpunkt passierten, jubelten die Menschen. Die Luftbrücke lief bis Ende September weiter, um Vorräte anzulegen.`,
          ng: `Die Blockade wurde aufgehoben, doch die Sowjets bremsten den Straßenverkehr mit kleinlichen Verfahren. Es zahlte sich aus, die Luftbrücke weiterlaufen zu lassen.` },
        { l: `Verhandlungen ablehnen und auf den Zusammenbruch warten`, d: `Die Luftbrücke läuft gut genug. Es gibt keinen Grund, ihnen entgegenzukommen.`,
          ok: `Die Luftbrücke ging weiter. Doch niemand konnte mehr sagen, wann die Blockade enden würde.`,
          ng: `Um das Gesicht nicht zu verlieren, verhärteten die Sowjets ihre Haltung. Die Blockade zog sich noch länger hin.`,
          tl: `Der Westen lehnt Verhandlungen ab. Blockade und Luftbrücke dauern noch länger an.` }
      ],
      hist: `Anfang Mai 1949 einigten sich die Vereinigten Staaten und die Sowjetunion darauf, die Blockade zu beenden. Am 12. Mai hoben die Sowjets die Blockade auf und der Westen seine Gegenblockade. Vereinbart war, dass beide Blockaden enden und die vier Außenminister sich treffen. Die Gründung Westdeutschlands wurde nicht gestoppt, und Ende Mai wurde das Grundgesetz der Bundesrepublik Deutschland verkündet. Die Luftbrücke lief bis Ende September weiter, um Vorräte anzulegen. Clay legte bald nach dem Ende der Blockade sein Amt als Militärgouverneur nieder.`,
      lesson: `Wenn der Sieg in Sicht ist, ist es Zeit, der Gegenseite einen Ausweg anzubieten, den sie annehmen kann. Aber vertraue der Abmachung nicht völlig. Bleib auf der Hut.`,
      histTl: `Die Blockade wurde am 12. Mai aufgehoben`
    }
  ]
};

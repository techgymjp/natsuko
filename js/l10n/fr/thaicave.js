window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.thaicave = {
  title: `Le sauvetage de la grotte de Tham Luang`,
  sub: `13 prisonniers d'une grotte inondée`,
  year: `Juin à juillet 2018`,
  place: `Grotte de Tham Luang, province de Chiang Rai, Thaïlande`,
  role: `Commandant de l'opération de secours`,
  roleNote: `À la place de Narongsak Osottanakorn, gouverneur de Chiang Rai`,
  meters: [`Les 13 vies`, `Temps avant la pluie et l'asphyxie`, `Sécurité des sauveteurs`],
  intro: [
    `23 juin 2018. Province de Chiang Rai, dans le nord de la Thaïlande. La grotte de Tham Luang se trouve dans les montagnes proches de la frontière birmane.`,
    `Après l'entraînement, 12 garçons de l'équipe de football junior des Sangliers sauvages et leur entraîneur de 25 ans sont entrés dans la grotte.`,
    `Pendant qu'ils étaient à l'intérieur, de fortes pluies sont tombées et les galeries se sont remplies d'eau. Les 13 ne pouvaient plus sortir.`,
    `Vous êtes le gouverneur de Chiang Rai. Les vélos et les sacs laissés à l'entrée sont le seul signe qu'ils sont encore à l'intérieur.`
  ],
  endings: [
    { title: `Les 13 sont rentrés`, text: `Quand les derniers garçons et leur entraîneur sont sortis, des acclamations ont éclaté devant la grotte. Des gens venus du monde entier ont rendu les 13 à leurs familles.` },
    { title: `Un lourd tribut`, text: `Les garçons ont été sauvés. Mais les retards et les gestes téméraires se sont accumulés, et les sauveteurs ont payé un lourd tribut.` },
    { title: `Hors d'atteinte`, text: `Vous n'avez pas pu suivre le rythme de l'eau et de l'horloge. Les secours n'ont pas atteint tout le monde.` }
  ],
  epilogue: `Dans l'histoire, les 12 garçons et leur entraîneur ont tous été secourus en trois jours, du 8 au 10 juillet. C'était le 18e jour depuis leur entrée dans la grotte. Plus de 10 000 personnes auraient participé, dont des SEAL de la marine thaïlandaise, des plongeurs de nombreux pays, des médecins et des bénévoles. Saman Kunan, mort en livrant des bouteilles d'air, a été honoré comme un héros. En 2019, on a appris qu'un SEAL de la marine thaïlandaise était lui aussi mort d'une infection contractée pendant le sauvetage.`,
  turns: [
    {
      clock: `24 juin 2018`,
      title: `L'entrée inondée`,
      sit: `Les recherches ont commencé hier soir. La grotte fait environ 10 km de long. Plus on s'enfonce, plus elle se resserre, avec une succession de siphons. Des équipes de secours locales et des plongeurs SEAL de la marine thaïlandaise y sont entrés, mais l'eau est chargée de boue et les plongeurs ne voient pas leurs propres mains. La pluie continue de tomber et l'eau monte.`,
      rep: [
        { f: `Secours locaux`, t: `L'eau a atteint une grande salle peu après l'entrée. Nous ne pouvons pas aller plus loin.` },
        { f: `Explorateur connaissant la grotte`, t: `Au fond, il y a un endroit surélevé appelé « Pattaya Beach ». S'ils l'ont atteint, ils sont peut-être en vie.` },
        { f: `Habitant de longue date`, t: `La pluie de cette saison ne dure jamais. Attendez quelques jours et l'eau baissera d'elle-même.`, why: `La saison des pluies dans le nord de la Thaïlande ne faisait que commencer, et la pluie revenait sans cesse. Si les sauveteurs avaient attendu que l'eau baisse seule, les recherches n'auraient jamais avancé.` }
      ],
      inv: `Vous avez consulté les prévisions du service météo. La saison des pluies vient de commencer, et de fortes pluies devraient continuer.`,
      adv: {
        c: `Plaçons tout sous un commandement unique et faisons venir des spécialistes de la plongée souterraine du monde entier. Si nous forçons trop, des sauveteurs mourront.`,
        a: `Chaque minute compte. Envoyons les plongeurs au plus profond avec tout ce que nous avons.`,
        d: `Dans les cas passés, l'eau des grottes a baissé quelques jours après l'arrêt de la pluie. Le choix efficace est d'économiser nos moyens et d'attendre la décrue.`
      },
      flawWhy: `Laplace a appliqué une moyenne du passé : « quand la pluie cesse, l'eau baisse ». Il a omis la situation présente : la saison des pluies ne faisait que commencer.`,
      opt: [
        { l: `Attendre que l'eau baisse`, d: `Envoyer des gens dans une eau boueuse est dangereux. Relancer les recherches une fois le niveau descendu.`,
          ok: `Les sauveteurs sont restés à l'abri. Mais l'eau n'a pas baissé et le temps a filé.`,
          ng: `La pluie a continué et l'eau est montée encore. Les recherches sont revenues à leur point de départ.`,
          tl: `Les sauveteurs attendent la décrue, et les recherches prennent un grand retard.` },
        { l: `Unifier le commandement, appeler des experts`, d: `Établir un poste de commandement devant la grotte et réunir marine, armée, province et bénévoles sous un même plan. Faire venir des spécialistes de la plongée souterraine de Thaïlande et de l'étranger.`,
          ok: `En plus des SEAL, hommes et matériel ont commencé à arriver de Thaïlande et de l'étranger. Un grand poste de commandement a surgi devant la grotte.`,
          ng: `Des renforts sont arrivés, mais les premiers jours, la répartition des tâches est restée confuse.` },
        { l: `Pousser les plongeurs de la marine`, d: `Même sans visibilité, utiliser les plongeurs disponibles pour avancer un peu plus dans l'eau boueuse.`,
          ok: `Les plongeurs ont gagné un peu de terrain. Mais dans le courant, ils ont frôlé plusieurs fois l'accident.`,
          ng: `Un fort courant a repoussé les plongeurs, et l'un d'eux a failli disparaître.`,
          tl: `Des plongeurs sont forcés d'avancer dans la crue et frôlent le drame.` }
      ],
      hist: `Le gouverneur Narongsak a installé un poste de commandement devant la grotte et pris la tête des secours. Les SEAL thaïlandais ont plongé vers le fond de la grotte, et le gouvernement thaïlandais a demandé l'aide d'autres pays. Fin juin, des plongeurs souterrains britanniques, une équipe de sauvetage militaire américaine et d'autres sont arrivés sur place.`,
      lesson: `Avant de décider d'attendre, vérifiez que les raisons d'attendre sont vraies. Au début d'une crise, réunir les gens et l'information au même endroit, c'est ce qui crée la vitesse.`,
      histTl: `Poste de commandement à la grotte et appel à l'aide en Thaïlande et à l'étranger`
    },
    {
      clock: `Fin juin 2018`,
      title: `La lutte contre l'eau`,
      sit: `Des spécialistes britanniques de la plongée souterraine sont arrivés. Mais la pluie continue, et la distance que les plongeurs parviennent à couvrir n'augmente que peu à peu. Le seul moyen de faire baisser l'eau est de la pomper hors de la grotte et de réduire la pluie qui s'y infiltre depuis la montagne. Au-dessus, des équipes cherchent aussi des puits qui pourraient mener dans la grotte.`,
      rep: [
        { f: `Équipe de pompage`, t: `Si nous installons de nombreuses grosses pompes, l'eau baissera lentement. Mais l'eau pompée se déversera dans les rizières en aval.` },
        { f: `Équipe de prospection`, t: `Nous avons trouvé plusieurs puits sur la montagne. Mais nous ignorons si l'un d'eux communique avec le fond de la grotte.` },
        { f: `Entreprise de forage`, t: `En forant depuis le sommet, nous pouvons atteindre les garçons en quelques jours.`, why: `Personne ne savait encore où étaient les garçons. Une épaisse masse rocheuse recouvrait la grotte, et forer sans connaître la position ni la profondeur exactes n'avait aucune chance de les atteindre en quelques jours.` }
      ],
      inv: `Vous avez comparé le relevé de la grotte avec le relief de la montagne. Tant que personne ne sait où sont les garçons, impossible de décider où forer.`,
      adv: {
        c: `Menons de front pompage, plongée et recherche. Et expliquons avec soin aux gens d'aval qui seront inondés.`,
        a: `La plongée est trop lente. Amenez des engins lourds et forez tout droit par le dessus.`,
        d: `La méthode la mieux éprouvée, ce sont les plongeurs expérimentés. Le meilleur choix est de concentrer nos moyens sur la plongée.`
      },
      flawWhy: `Ares a tenu l'optimisme de l'entreprise de forage pour acquis. Tant que personne ne savait où étaient les garçons, on ne pouvait même pas décider où forer.`,
      opt: [
        { l: `Mener de front pompage, dérivation, plongée et recherche`, d: `Pomper l'eau de la grotte et détourner l'écoulement sur la montagne pour qu'il en entre moins. Les plongeurs tirent leurs fils d'Ariane un peu plus loin à chaque fois. Expliquer la situation aux agriculteurs d'aval.`,
          ok: `L'eau a lentement baissé et les plongeurs ont pu poser des fils et s'enfoncer. Les agriculteurs aux rizières inondées ont accepté le plan.`,
          ng: `Les pompes ont tourné sans relâche, mais chaque grosse pluie faisait remonter l'eau. Les plongeurs ont tout de même avancé peu à peu.` },
        { l: `Tout miser sur les plongeurs et foncer`, d: `Affecter à la plongée les hommes et le matériel du pompage et des recherches.`,
          ok: `Les plongeurs sont allés plus loin. Mais le niveau n'a pas baissé, et chaque plongée est restée dangereuse.`,
          ng: `L'eau est montée et, au bout d'un fil d'Ariane loin à l'intérieur, un plongeur a failli ne pas revenir.`,
          tl: `Tous les moyens vont à la plongée, l'eau reste haute et les plongées périlleuses se poursuivent.` },
        { l: `Forer depuis la montagne pour les atteindre`, d: `Hisser des engins lourds sur la montagne et forer vers le fond de la grotte.`,
          ok: `Le forage a commencé. Mais personne ne sait toujours où sont les garçons.`,
          ng: `Le trou n'a jamais atteint la grotte. Le transport des engins a aussi ralenti les autres travaux.`,
          tl: `Le forage commence avant qu'on sache où sont les garçons, et du temps est perdu.` }
      ],
      hist: `L'équipe de secours a pompé l'eau de la grotte avec de grosses pompes et travaillé sur la montagne pour détourner l'écoulement. Les plongeurs souterrains britanniques Rick Stanton et John Volanthen ont avancé plus loin, posant des fils d'Ariane dans l'eau boueuse. L'eau pompée a inondé des rizières en aval, et les agriculteurs l'auraient accepté.`,
      lesson: `Quand vous ne pouvez pas parier sur un seul coup, menez de front ceux qui font gagner du temps et ceux qui font avancer. Expliquer à ceux qui en paient le prix fait aussi partie de l'opération.`,
      histTl: `Pompage et dérivation pendant que les plongeurs posent des fils plus loin`
    },
    {
      clock: `2 juillet 2018`,
      title: `Retrouvés`,
      sit: `Dans la nuit, deux plongeurs britanniques ont trouvé les 13 sur une corniche rocheuse à environ 4 km de l'entrée. C'était une dizaine de jours après leur entrée dans la grotte. Tous étaient vivants. Mais le chemin qui mène à eux enchaîne les siphons, et même des plongeurs aguerris mettent des heures pour un aller. Les garçons n'ont aucune expérience de la plongée, et certains ne sont pas bons nageurs.`,
      rep: [
        { f: `Rapport du terrain`, t: `Les 13 sont confirmés vivants. Ils sont amaigris, mais aucun ne semble en danger.` },
        { f: `Équipe médicale`, t: `Il leur faut d'abord de la nourriture, de l'eau et de quoi se réchauffer. Un médecin doit être auprès d'eux.` },
        { f: `Évaluation de l'air de la grotte`, t: `La salle est grande. L'air suffira pour des mois.`, why: `Plus tard, avec le va-et-vient des sauveteurs, l'oxygène de la salle a diminué. Début juillet, il serait tombé à environ 15 %.` }
      ],
      inv: `Vous avez fait apporter un appareil pour mesurer l'air de la salle. Il y a assez d'oxygène pour l'instant, mais il diminue à mesure que des gens entrent. Personne ne peut dire qu'il durera des mois.`,
      adv: {
        c: `Les sortir à la hâte est bien trop dangereux. Continuons d'envoyer des vivres et attendons la saison sèche, quand l'eau baissera.`,
        a: `Nous savons où ils sont. Sortons-les tout de suite, avant la prochaine pluie.`,
        d: `Nous manquons d'informations. Le choix à la plus forte valeur attendue est de préparer à la fois l'attente et la plongée, tout en mesurant les conditions.`
      },
      flawWhy: `Minerva a choisi d'attendre sur une intuition juste : la plongée était dangereuse. Mais elle a manqué le danger de l'attente elle-même. L'oxygène allait baisser et la pluie faire monter l'eau.`,
      opt: [
        { l: `Médecin sur place et toutes les options en parallèle`, d: `Laisser un médecin de la marine et des équipiers avec les 13. Apporter vivres et médicaments, poursuivre le pompage et la recherche de puits, et étudier comment les sortir.`,
          ok: `Un médecin de la marine et des équipiers sont restés avec les 13. Des lettres ont circulé entre les garçons et leurs familles, et les enfants ont retrouvé le sourire.`,
          ng: `Les vivres sont passés. Mais chaque aller-retour jusqu'à la salle épuisait les plongeurs.` },
        { l: `Attendre des mois la fin de la mousson`, d: `Continuer le ravitaillement et attendre la saison sèche, quand l'eau baisse d'elle-même.`,
          ok: `Les garçons ont leurs vivres et sont calmes. Mais l'oxygène de la salle diminue lentement.`,
          ng: `La pluie a fait monter l'eau, et même les plongées de ravitaillement sont devenues dangereuses. L'oxygène continue de baisser.`,
          tl: `Les secours choisissent d'attendre des mois la saison sèche et font la course contre la baisse d'oxygène.` },
        { l: `Les faire sortir aussitôt par les plongeurs`, d: `Agir avant la prochaine pluie, sans attendre les préparatifs.`,
          ok: `Le premier garçon a été sorti. Mais les moyens et les procédures manquaient, et les plongeurs ont été poussés à leurs limites.`,
          ng: `Un garçon mis à l'eau sans préparation s'est figé à mi-chemin. Un plongeur s'est battu pour le ramener.`,
          tl: `Les sauveteurs tentent de sortir les garçons sans préparation et se mettent en danger sous l'eau.` }
      ],
      hist: `Le 2 juillet, les plongeurs britanniques John Volanthen et Rick Stanton ont trouvé les 13. La vidéo de l'échange « Combien êtes-vous ? » « Treize. » a fait le tour du monde. Ensuite, un médecin de la marine thaïlandaise et des équipiers sont restés avec les garçons et leur ont apporté vivres et médicaments. Attente, plongée et forage ont tous été étudiés de front.`,
      lesson: `Les retrouver n'est pas la ligne d'arrivée. Au moment même du soulagement, continuez de mesurer les conditions qui se dégradent avec le temps, comme l'oxygène et la météo.`,
      histTl: `Des plongeurs britanniques trouvent les 13. Un médecin reste avec eux.`
    },
    {
      clock: `6 juillet 2018`,
      title: `Un mort`,
      sit: `Tôt ce matin, Saman Kunan, ancien SEAL de la marine thaïlandaise, est mort. Il aurait perdu connaissance sous l'eau au retour, après avoir porté des bouteilles d'air au fond de la grotte. Il est désormais clair que même un plongeur aguerri peut perdre la vie sur ce parcours. L'oxygène de la salle continue de baisser. Les météorologues annoncent le retour de fortes pluies dans quelques jours.`,
      rep: [
        { f: `Service météo`, t: `De fortes pluies sont attendues dans quelques jours. Si elles arrivent, l'eau remontera.` },
        { f: `Équipe médicale`, t: `L'oxygène de la salle diminue. S'ils restent beaucoup plus longtemps, la santé des garçons en souffrira.` },
        { f: `Instructeur de plongée`, t: `Avec quelques jours d'entraînement, les garçons pourront sortir en plongeant seuls.`, why: `Certains passages étaient si étroits que les plongeurs devaient détacher leurs bouteilles pour passer, et la visibilité était presque nulle. Pour des enfants sans expérience, garder son calme des heures sous l'eau, dans le noir et à l'étroit, était extrêmement difficile.` }
      ],
      inv: `Vous avez demandé aux plongeurs de décrire le parcours en détail. Des siphons étroits sans visibilité s'enchaînent. Ils disent qu'il effraie même des plongeurs adultes aguerris.`,
      adv: {
        c: `Un homme aussi expérimenté que Saman est mort. Nous ne pouvons pas envoyer des enfants sur ce parcours. Attendons.`,
        a: `En s'entraînant, les gamins peuvent sortir par eux-mêmes. Agissons avant la pluie.`,
        d: `En combinant la prévision de pluie et la courbe de l'oxygène, les chances de succès baissent avec l'attente. Les faire porter dehors par des experts a la plus forte valeur attendue.`
      },
      flawWhy: `Ares avait raison : il fallait agir avant la pluie. Mais il a manqué le danger de laisser les garçons sortir en plongeant seuls.`,
      opt: [
        { l: `Attendre la fin de la saison des pluies`, d: `Continuer d'apporter vivres et oxygène, et attendre la décrue.`,
          ok: `Les garçons tiennent bon. Mais la pluie approche, et la charge des plongeurs qui portent l'oxygène s'alourdit.`,
          ng: `De fortes pluies ont fait monter l'eau. Le chemin vers la salle est devenu encore plus dur, et l'oxygène continue de baisser.`,
          tl: `Les secours choisissent d'attendre, mais la pluie fait monter l'eau et l'oxygène continue de baisser.` },
        { l: `Faire escorter chaque garçon par des experts`, d: `Avant la pluie, confier chaque garçon à un plongeur qui le transporte dans l'eau. Poser fils et bouteilles le long du parcours et placer des hommes aux points clés.`,
          ok: `La décision de lancer le sauvetage a été prise. Les plongeurs ont commencé à placer bouteilles et hommes aux points clés du parcours.`,
          ng: `Le plan était arrêté. Mais même parmi les plongeurs, certains craignaient encore que tous ne puissent pas s'en sortir.` },
        { l: `Former les garçons à plonger seuls`, d: `Leur apprendre les bases de la plongée en quelques jours et les faire sortir par eux-mêmes, encadrés de plongeurs devant et derrière.`,
          ok: `Certains garçons ont appris à plonger. Mais face aux passages étroits, beaucoup se sont figés de peur.`,
          ng: `À l'entraînement, un garçon a paniqué et a failli arracher son masque. Le plan s'est arrêté.`,
          tl: `Après une brève formation, les garçons tentent de sortir en plongeant seuls et se mettent en danger sous l'eau.` }
      ],
      hist: `La mort de Saman Kunan a plongé la Thaïlande et le monde dans une profonde tristesse. Au vu des prévisions de pluie et de la baisse de l'oxygène, le commandement a décidé que des plongeurs sortiraient les garçons. Le sauvetage a commencé le 8 juillet.`,
      lesson: `Un sacrifice précieux révèle le vrai danger d'une opération. Même dans le deuil, comparez avec calme le danger d'attendre et celui d'agir.`,
      histTl: `Saman Kunan meurt en mission. Le sauvetage en plongée est décidé.`
    },
    {
      clock: `7 juillet 2018`,
      title: `Portés endormis`,
      sit: `Richard Harris, anesthésiste australien et plongeur souterrain expérimenté, a examiné les garçons au fond de la grotte. Si un enfant panique dans l'eau sombre et étroite, le plongeur qui l'escorte est lui aussi en danger. Le plan conçu par le Dr Harris et d'autres : anesthésier les garçons, les équiper de masques couvrant tout le visage et les faire porter dehors par des plongeurs. Cela n'a jamais été fait.`,
      rep: [
        { f: `Équipe médicale`, t: `Endormis, ils ne paniqueront pas. Mais leur respiration pourrait faiblir sous l'eau, et il faudra leur redonner du produit en route.` },
        { f: `SEAL de la marine`, t: `Des équipiers thaïlandais sont prêts, en des points du parcours, à prendre le relais des plongeurs.` },
        { f: `Voix hors de la grotte`, t: `Les garçons sont calmes. Même sans anesthésie, ils ne paniqueront pas si quelqu'un est avec eux.`, why: `Être calme dans la salle était une chose. Être transporté des heures dans une eau étroite et sans visibilité en était une autre. Ôter son masque sous l'eau pouvait être fatal.` }
      ],
      inv: `Vous avez vérifié auprès des plongeurs. Dans les étroitures, ils doivent pousser leurs bouteilles devant eux pour passer. Si un enfant y panique, même le plongeur qui l'escorte ne pourra pas le retenir.`,
      adv: {
        c: `Cela n'a jamais été fait, mais c'est le seul moyen d'écarter le danger de la panique. Sortons-en quelques-uns par jour sans forcer.`,
        a: `La pluie est presque là. Faisons sortir tout le monde en un jour.`,
        d: `L'anesthésie comporte un risque d'arrêt respiratoire. Une méthode sans produits devrait présenter un moindre risque de complications.`
      },
      flawWhy: `Laplace n'a compté que le risque de complications dû à l'anesthésie. Il n'a pas inclus le danger qu'un enfant panique dans une eau sans visibilité.`,
      opt: [
        { l: `Sans anesthésie, escortés par les plongeurs`, d: `Garder les garçons éveillés et les faire guider par la main dans l'eau par des plongeurs.`,
          ok: `Le premier garçon est sorti. Mais il a paniqué et s'est débattu dans une étroiture, et le plongeur a failli lui aussi être en difficulté.`,
          ng: `Un garçon a paniqué dans un passage étroit. Le plongeur qui l'escortait a eu du mal à le retenir et est revenu de justesse.`,
          tl: `Les garçons sont sortis sans anesthésie, et l'un d'eux panique dans un passage étroit.` },
        { l: `Anesthésiés et portés, quelques-uns par jour`, d: `Endormir les garçons, leur mettre un masque intégral et les confier à des plongeurs aguerris. Placer des hommes aux points clés et en sortir quelques-uns chaque jour sans forcer.`,
          ok: `Quatre sont sortis le 8 juillet, quatre le 9, et les quatre derniers garçons et l'entraîneur le 10. Les 13 ont été sauvés, puis les plongeurs et les médecins sont à leur tour sortis de la grotte.`,
          ng: `Par moments, le transport des garçons a pris plus de temps que prévu. Un à un, ils ont pourtant été sortis.` },
        { l: `Sortir tout le monde en une seule journée`, d: `Avant la pluie, mobiliser tous les plongeurs et sortir les 13 d'un coup.`,
          ok: `Tout le monde est sorti en un jour. Mais les plongeurs étaient épuisés et l'on a souvent frôlé l'accident.`,
          ng: `Un plongeur qui enchaînait sans répit s'est senti mal en route et s'est retrouvé bloqué avec le garçon qu'il portait.`,
          tl: `Les sauveteurs tentent de sortir tout le monde en un jour, et l'épuisement des plongeurs accroît le risque d'accident.` }
      ],
      hist: `Sur proposition du Dr Harris, les garçons ont été anesthésiés et portés dehors par des plongeurs. Le sauvetage s'est étalé sur trois jours : quatre garçons le 8 juillet, quatre le 9, et les quatre derniers garçons et l'entraîneur le 10. Le médecin de la marine et les équipiers restés auprès d'eux sont eux aussi sortis sains et saufs à la fin.`,
      lesson: `Même un plan sans précédent doit être pesé face aux dangers des autres plans. La méthode qui élimine le plus grand danger peut se révéler la plus sûre.`,
      histTl: `Portés dehors sous anesthésie. Les 13 sauvés en trois jours.`
    }
  ]
};

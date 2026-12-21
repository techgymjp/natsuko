window.DAILY_L10N = Object.assign(window.DAILY_L10N || {}, {
  dday: {
    year: '4 juin 1944', title: 'La météo du Jour J', role: 'Commandant suprême allié', roleNote: 'À la place d’Eisenhower',
    sit: 'Une tempête a déjà imposé un report d’un jour du débarquement en Normandie. Au quartier général, dans le sud de l’Angleterre, le météorologue en chef, le group captain James Stagg, annonce : « Nous prévoyons une courte accalmie le 6. » Les marées et le clair de lune ne concordent que du 5 au 7 juin. Si cette fenêtre est manquée, la prochaine occasion est dans deux semaines environ. Plus de 150 000 soldats attendent sur leurs navires.',
    opt: [
      { l: 'Lancer l’opération le 6', d: 'Parier sur la brève accalmie.' },
      { l: 'Reporter encore et attendre', d: 'Attendre un temps fiable. Le risque de fuite du plan augmente.' },
      { l: 'Repenser toute l’opération', d: 'Élaborer un nouveau plan qui ne dépende pas de la météo.' }
    ],
    hist: 'Eisenhower choisit de lancer l’opération le 6. Vers le 19 juin, date possible suivante, la pire tempête depuis des décennies frappa la Manche.',
    lesson: 'Attendre des conditions parfaites comporte aussi un risque. La « prochaine occasion » n’est pas toujours meilleure que celle-ci.'
  },
  petrov: {
    year: '26 septembre 1983', title: 'Cinq missiles', role: 'Officier de permanence de la défense antiaérienne soviétique', roleNote: 'À la place de Stanislav Petrov',
    sit: 'Peu après minuit, le système satellite d’alerte avancée déclenche une alarme : « ICBM lancé depuis les États-Unis. Un… puis quatre autres. » Si vous le signalez à la hiérarchie, une riposte nucléaire peut suivre. Le système est tout neuf. Les radars au sol n’ont encore rien confirmé. Vous avez quelques minutes pour décider.',
    opt: [
      { l: 'Signaler une attaque', d: 'Rapporter exactement ce qu’indique le système.' },
      { l: 'Signaler une panne du système', d: 'Trop peu de missiles pour une première frappe. Les radars au sol ne montrent rien.' },
      { l: 'Transmettre les données brutes', d: 'Ne pas trancher vous-même. Laisser vos supérieurs décider.' }
    ],
    hist: 'Petrov signala une panne. Il estima qu’une véritable première frappe n’utiliserait pas seulement cinq missiles, et les radars au sol n’avaient rien détecté. La cause s’avéra être le reflet du soleil sur des nuages, que les capteurs avaient pris pour des lancements.',
    lesson: 'Confrontez les systèmes automatisés à des preuves indépendantes. Demandez-vous comment un événement réel se déroulerait : les anomalies sautent alors aux yeux.'
  },
  snow: {
    year: 'août 1854', title: 'La pompe de Broad Street', role: 'Médecin londonien', roleNote: 'À la place de John Snow',
    sit: 'Le choléra s’est déclaré dans le quartier de Soho, à Londres. Des centaines de personnes sont mortes en quelques jours. La théorie admise veut que la maladie se propage par le « mauvais air », ou miasme. En reportant les domiciles des morts sur une carte, vous remarquez qu’ils se regroupent autour de la pompe publique de Broad Street.',
    opt: [
      { l: 'Faire retirer le levier de la pompe', d: 'Présenter la carte comme preuve et désigner une cause contraire à la théorie admise.' },
      { l: 'Assainir les sources de mauvaises odeurs', d: 'Agir conformément à la théorie admise.' },
      { l: 'Évacuer les habitants du quartier', d: 'Quelle que soit la cause, éloigner la population.' }
    ],
    hist: 'Snow convainquit le conseil local de retirer le levier de la pompe. L’épidémie reculait déjà, mais son analyse est considérée comme l’un des points de départ de l’épidémiologie moderne.',
    lesson: 'Parfois, ce que montrent les données mène à une autre réponse que celle qui est admise.'
  },
  ookaeshi: {
    year: 'juin 1582', title: 'Nouvelles du Honnō-ji', role: 'Général du clan Oda', roleNote: 'À la place de Toyotomi Hideyoshi (alors Hashiba Hideyoshi)',
    sit: 'Vous assiégez le château de Takamatsu, dans la province de Bitchū, en l’inondant. On vous apprend que votre seigneur, Oda Nobunaga, a été tué à Kyoto par Akechi Mitsuhide. Une grande armée Mōri se trouve à proximité. Les Mōri ignorent encore la mort de Nobunaga.',
    opt: [
      { l: 'Cacher sa mort, traiter et rentrer', d: 'Mettre fin aux combats avant que l’ennemi ne l’apprenne, puis ramener toute l’armée à marche forcée.' },
      { l: 'Prendre le château, puis rentrer', d: 'Consolider les gains à portée de main avant de bouger.' },
      { l: 'Attendre la confirmation', d: 'La nouvelle pourrait être fausse.' }
    ],
    hist: 'Hideyoshi garda secrète la mort de Nobunaga et fit la paix avec les Mōri. Il parcourut ensuite environ 200 km en une dizaine de jours, exploit connu sous le nom de « Grand retour du Chūgoku ». Il vainquit Mitsuhide à la bataille de Yamazaki et s’ouvrit la voie vers le pouvoir sur le Japon.',
    lesson: 'Un avantage d’information est temporaire. Agir avant que l’autre camp ne sache détermine le nombre d’options qui vous restent.'
  },
  togo: {
    year: 'mai 1905', title: 'Quel détroit ?', role: 'Commandant de la Flotte combinée', roleNote: 'À la place de l’amiral Tōgō Heihachirō',
    sit: 'La flotte russe de la Baltique fait route vers Vladivostok. Passera-t-elle par le détroit de Tsushima, ou contournera-t-elle par le Pacifique vers les détroits de Tsugaru ou de La Pérouse (Sōya) ? La Flotte combinée attend dans la baie de Chinhae, au sud de la Corée. Mais l’ennemi tarde plus que prévu. De plus en plus d’officiers affirment : « Ils sont forcément passés par le nord. »',
    opt: [
      { l: 'Continuer d’attendre à Tsushima', d: 'Parier qu’ils prendront la route la plus courte et tenir la position.' },
      { l: 'Déplacer la flotte vers le nord', d: 'Les devancer près du détroit de Tsugaru.' },
      { l: 'Diviser la flotte en deux', d: 'Être prêt quel que soit leur itinéraire.' }
    ],
    hist: 'La Flotte combinée envisagea sérieusement de remonter vers le nord, mais resta finalement à Tsushima. Tôt le 27 mai, le croiseur auxiliaire Shinano Maru repéra la flotte de la Baltique. Les Japonais remportèrent une victoire décisive à la bataille de Tsushima.',
    lesson: 'En divisant vos forces, vous pouvez perdre sur les deux fronts. Il faut parfois s’engager sur une analyse bien fondée, même sans certitude.'
  },
  challenger: {
    year: '27 janvier 1986', title: 'Un lancement glacial', role: 'Responsable de lancement de la NASA', roleNote: 'À la place des responsables qui décidaient du lancement',
    sit: 'La navette spatiale Challenger doit décoller demain matin. Les prévisions annoncent des températures sous zéro. Les ingénieurs de Morton Thiokol, fabricant des propulseurs d’appoint à poudre, avertissent que les joints toriques pourraient ne plus assurer l’étanchéité par ce froid. Mais ils n’ont aucune donnée concluante pour le prouver. Le lancement a déjà été reporté plusieurs fois.',
    opt: [
      { l: 'Reporter le lancement', d: 'Si la sécurité n’est pas démontrée, on ne vole pas.' },
      { l: 'Lancer comme prévu', d: 'De nouveaux reports nuiraient à tout le programme.' },
      { l: 'Exiger la preuve du danger, ou lancer', d: 'Sans données solides, ne pas considérer l’inquiétude comme fondée.' }
    ],
    hist: 'Les inquiétudes des ingénieurs furent écartées, et Challenger décolla le 28 janvier. Soixante-treize secondes après le décollage, la défaillance d’un joint torique provoqua la désintégration de la navette. Les sept membres d’équipage périrent. L’enquête établit que la charge de la preuve était passée de la démonstration de la sécurité à celle du danger.',
    lesson: 'L’endroit où l’on place la charge de la preuve change la décision. Quand des vies sont en jeu, exigez la preuve de la sécurité.'
  },
  philly: {
    year: 'septembre 1918', title: 'Annuler le défilé ?', role: 'Responsable municipal de la santé', roleNote: 'À la place des autorités sanitaires de Philadelphie',
    sit: 'La grippe espagnole commence à se propager du port vers la ville. Dans quelques jours, le défilé du Liberty Loan de Philadelphie doit inciter la population à acheter des bons de guerre. Environ 200 000 personnes sont attendues. L’annuler vous vaudra des critiques pour avoir nui à l’effort de guerre. Les médecins réclament son annulation.',
    opt: [
      { l: 'Maintenir le défilé', d: 'Privilégier l’unité en temps de guerre.' },
      { l: 'Annuler et interdire les rassemblements', d: 'Accepter les critiques et freiner la propagation.' },
      { l: 'Organiser un défilé réduit', d: 'Choisir la voie médiane.' }
    ],
    hist: 'Philadelphie organisa le défilé le 28 septembre. En quelques jours, les cas explosèrent. Au cours des semaines suivantes, plus de 10 000 habitants moururent. Saint-Louis, qui avait interdit tôt les rassemblements, maintint un taux de mortalité bien plus bas.',
    lesson: 'Face à une crise à croissance exponentielle, comme une épidémie, agir tôt vaut énormément.'
  },
  carpathia: {
    year: '15 avril 1912', title: 'Détresse à minuit', role: 'Capitaine du paquebot Carpathia', roleNote: 'À la place du capitaine Arthur Rostron',
    sit: 'Vers 0 h 30, votre opérateur radio capte un appel de détresse. Le Titanic a heurté un iceberg et sombre. Il se trouve à environ 58 milles (93 km). Ces eaux sont pleines d’icebergs, et la nuit est noire. La vitesse maximale de votre navire est d’environ 14 nœuds.',
    opt: [
      { l: 'Pleine vitesse, vigies doublées', d: 'Envoyer même la vapeur du chauffage aux machines. Accepter le danger et le compenser par des vigies supplémentaires.' },
      { l: 'Attendre l’aube, puis partir', d: 'Une mer noire pleine d’icebergs est trop dangereuse.' },
      { l: 'Avancer prudemment, à vitesse sûre', d: 'Protéger aussi vos propres passagers.' }
    ],
    hist: 'Le capitaine Rostron envoya aux machines jusqu’à la vapeur du chauffage et de l’eau chaude. Il poussa le navire à environ 17 nœuds, au-delà de sa vitesse maximale nominale, et se faufila entre les glaces. Il ajouta des vigies et prépara le sauvetage. Il arriva environ une heure et demie après le naufrage du Titanic, mais recueillit plus de 700 personnes dans les canots.',
    lesson: 'Quand vous prenez un risque, prenez en même temps des mesures pour le réduire, comme ajouter des vigies.'
  },
  dunkirk: {
    year: 'mai 1940', title: 'Les plages de Dunkerque', role: 'Commandant de la Royal Navy à Douvres', roleNote: 'À la place du vice-amiral Bertram Ramsay',
    sit: 'La guerre éclair allemande a piégé des centaines de milliers de soldats britanniques et français sur les plages de Dunkerque, dans le nord de la France. Les bombardements ont dévasté le port. Les grands navires de guerre ne peuvent pas approcher des plages peu profondes. Les premières estimations indiquent qu’environ 45 000 hommes seulement pourront être sauvés.',
    opt: [
      { l: 'Réquisitionner tous les petits bateaux civils', d: 'Rassembler bateaux de pêche et de plaisance pour transporter les troupes des hauts-fonds jusqu’aux navires de guerre au large.' },
      { l: 'Évacuer en ordre, navires de guerre seuls', d: 'Préserver la chaîne de commandement et éviter le chaos.' },
      { l: 'Sauver d’abord les meilleures unités', d: 'Avec peu de navires, choisir les forces nécessaires à la reconstruction.' }
    ],
    hist: 'L’opération Dynamo mobilisa des centaines de petites embarcations civiles, dont des bateaux de pêche et de plaisance. Elles transportèrent les troupes des hauts-fonds jusqu’aux navires de guerre au large. En neuf jours environ, quelque 338 000 hommes furent secourus.',
    lesson: 'Ne vous limitez pas aux ressources de votre propre organisation. Votre capacité à mobiliser des ressources extérieures fixe la taille des problèmes que vous pouvez résoudre.'
  },
  alarm1202: {
    year: '20 juillet 1969', title: 'Alarme 1202', role: 'Officier de guidage du contrôle de mission', roleNote: 'À la place de Steve Bales',
    sit: 'Le module lunaire d’Apollo 11, Eagle, a entamé sa descente finale. Soudain, son ordinateur affiche une alarme inconnue : « 1202 ». L’équipage demande : « Donnez-nous une explication sur la 1202. » Interrompre, c’est renoncer à l’alunissage. Continuer, c’est risquer une défaillance de l’ordinateur. Derrière vous, un jeune ingénieur assure que tout va bien tant qu’elle ne se répète pas sans cesse. Vous avez quelques secondes pour répondre.',
    opt: [
      { l: 'Poursuivre l’alunissage (Go)', d: 'Faire confiance à ce que vous avez clarifié à l’entraînement et au jugement de l’ingénieur.' },
      { l: 'Interrompre l’alunissage', d: 'Ne pas risquer des vies sur une alarme que vous ne comprenez pas.' },
      { l: 'Laisser l’équipage décider', d: 'Ceux qui sont sur place savent mieux que quiconque.' }
    ],
    hist: 'Bales fit confiance au jeune ingénieur, Jack Garman, et annonça « Go ». L’alarme 1202 signifiait que l’ordinateur était surchargé, mais il continuait d’exécuter en priorité ses tâches les plus importantes. Quelques minutes plus tard, Eagle se posa sur la Lune.',
    lesson: 'Les décisions prises en une fraction de seconde reposent sur la préparation faite en amont. C’est parce que l’équipe avait déterminé à l’entraînement quelles alarmes permettaient de continuer que cette décision a été possible.'
  }
});

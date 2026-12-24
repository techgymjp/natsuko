window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.london = {
  title: `Le grand incendie de Londres`,
  sub: `Quatre jours de feu`,
  year: `Septembre 1666`,
  place: `Palais de Whitehall, Londres, Angleterre`,
  role: `Roi d'Angleterre`,
  roleNote: `À la place de Charles II. Vous pouvez aussi confier la lutte contre le feu à votre frère Jacques, duc d'York.`,
  meters: [`Limitation des dégâts`, `Sécurité de la population`, `Ordre et confiance`],
  intro: [
    `Septembre 1666. Londres se remet à peine de la Grande Peste de l'année précédente.`,
    `Derrière les vieux murs de la City, des maisons de bois et de plâtre s'entassent le long de ruelles étroites. Après un été sec, toute la ville est desséchée.`,
    `L'Angleterre est en guerre contre les Hollandais et les Français, et les Londoniens se méfient de plus en plus des étrangers.`,
    `Vous êtes le roi Charles II. Le dimanche 2 septembre, on vous apprend qu'un incendie a éclaté dans l'est de la City.`
  ],
  endings: [
    { title: `Renaître de ses cendres`, text: `Beaucoup de foyers ont été perdus. Mais le feu a été arrêté, et le peuple, confiant en la parole du roi, a commencé à se relever des ruines.` },
    { title: `Une capitale en cendres`, text: `L'incendie est enfin éteint. Mais les pertes sont immenses, et la peur et la colère du peuple couvent toujours.` },
    { title: `La confiance consumée`, text: `Le feu a rasé la ville. Il ne restait au cœur des survivants que la méfiance envers leur roi et leurs voisins.` }
  ],
  epilogue: `Dans l'histoire, le feu éclata dans les premières heures du 2 septembre et fut en grande partie éteint vers le 6. Environ 13 000 maisons, 87 églises paroissiales et la cathédrale Saint-Paul brûlèrent. On estime qu'environ 70 000 personnes perdirent leur logis. Très peu de morts furent enregistrées, mais la mort des pauvres était rarement notée, et le chiffre réel reste inconnu. À la reconstruction, de nouvelles règles imposèrent de bâtir les maisons en brique ou en pierre. La cathédrale Saint-Paul fut reconstruite d'après les plans de Christopher Wren.`,
  turns: [
    {
      clock: `Dimanche 2 septembre, matin`,
      title: `Le feu de Pudding Lane`,
      sit: `Vers 1 heure du matin, un incendie s'est déclaré dans la boutique du boulanger Thomas Farriner, à Pudding Lane, près du pont de Londres. Le lord-maire, Sir Thomas Bloodworth, s'est rendu sur place. On dit qu'il a pris le feu à la légère et rechigné à faire abattre des maisons pour l'empêcher de s'étendre. En abattre pouvait obliger à indemniser les propriétaires. Poussé par un fort vent d'est, le feu gagne les entrepôts le long de la Tamise. Par coutume, les incendies de la City relèvent du lord-maire et des magistrats de la City.`,
      rep: [
        { f: `Fonctionnaire du Conseil de la Marine`, t: `Le feu s'est étendu presque jusqu'au pont de Londres. Si l'on n'abat pas des maisons sous le vent pour lui couper la route, il ne s'arrêtera pas.` },
        { f: `Magistrat de la City`, t: `Le lord-maire dit que ce n'est pas grand-chose. Laissez les affaires de la City à la City, et le feu sera éteint à midi.`, why: `Le lord-maire Bloodworth aurait pris l'incendie à la légère. Mais au milieu de maisons de bois desséchées et sous un fort vent d'est, le feu était déjà trop puissant pour les pompes à bras et les seaux.` },
        { f: `Officier des Gardes`, t: `Si vous envoyez les Gardes, ils peuvent aider à abattre des maisons. Mais ce serait empiéter sur l'autorité de la City.` }
      ],
      inv: `Vous avez fait observer le ciel à l'est depuis un point élevé du palais. La fumée s'étire loin le long du fleuve, et le feu a gagné plusieurs rues. Ce n'est pas un incendie qui sera éteint à midi.`,
      adv: {
        c: `Respectez l'autorité de la City, mais, en tant que roi, ordonnez d'abattre les maisons. Il est sage d'éviter un conflit avec la City.`,
        a: `On ne peut pas compter sur le lord-maire. Confiez tout de suite la lutte contre le feu au duc d'York et aux Gardes.`,
        d: `Les magistrats sur place s'attendent à ce qu'il soit éteint à midi. La Couronne ne semble pas avoir besoin d'intervenir.`
      },
      flawWhy: `Laplace a repris sans le questionner l'optimisme des magistrats comme estimation. Il a omis ce qui rendait cet incendie particulier : une ville de maisons de bois sèches et un vent violent.`,
      opt: [
        { l: `Ordonner au lord-maire d'abattre et lui offrir des soldats`, d: `Envoyer un messager ordonner, au nom du roi, d'abattre les maisons. Offrir des soldats en renfort, mais laisser le commandement au lord-maire.`,
          ok: `L'ordre du roi est parvenu au lord-maire. On a commencé à abattre des maisons, mais les bras manquaient et le travail avançait trop lentement.`,
          ng: `Le lord-maire s'est plaint qu'on ne lui obéissait pas. La démolition n'a pas pu suivre le feu.` },
        { l: `Confier aussitôt le commandement au duc d'York`, d: `Envoyer les Gardes et leur faire abattre les maisons sur le passage du feu, sous les ordres du duc d'York. Demander aux magistrats de la City de coopérer.`,
          ok: `Les Gardes se sont joints à la démolition, et l'on a commencé dès le premier jour à couper la route du feu.`,
          ng: `Les magistrats de la City ont mal pris l'ingérence royale. Le commandement s'est scindé en deux, et la confusion a régné sur place.`,
          tl: `Le duc d'York prend le commandement dès le premier jour. Les Gardes commencent à abattre des maisons.` },
        { l: `Laisser faire la City et observer du palais`, d: `Un incendie dans la City est l'affaire de la City. Attendre les rapports.`,
          ok: `Le feu brûlait encore après midi. La Couronne n'a agi qu'après qu'il se fut largement étendu.`,
          ng: `Pendant la nuit, le feu a englouti l'est de la City. On commence à murmurer : « Que fait le roi ? »`,
          tl: `Le roi se contente de regarder la City agir. Le feu s'étend largement dans la nuit.` }
      ],
      hist: `Charles II apprit l'incendie par Samuel Pepys, un fonctionnaire du Conseil de la Marine venu au palais. Par l'intermédiaire de Pepys, le roi ordonna au lord-maire d'abattre des maisons pour arrêter le feu et annonça qu'il enverrait des soldats. Mais le premier jour, la réponse resta entre les mains du lord-maire. On dit qu'il se plaignit de ne pas être obéi, et la démolition ne put suivre le feu.`,
      lesson: `Protéger son pré carré et les précédents peut ralentir la première réponse à une crise. Que la vitesse du feu, et non les lignes d'autorité, dicte le rythme.`,
      histTl: `A ordonné d'abattre, mais laissé à la City le premier jour`
    },
    {
      clock: `Lundi 3 septembre`,
      title: `Un seul commandement`,
      sit: `Le feu s'est étendu pendant la nuit. L'huile, le suif et le bois des entrepôts le long de la Tamise brûlent, et le fort vent d'est emporte des étincelles vers l'ouest. Le commandement du lord-maire s'est effondré, et les rues sont engorgées de gens qui tentent de sauver leurs biens. Vous avez décidé de confier la lutte contre le feu à votre frère Jacques, duc d'York. Reste à savoir comment l'arrêter.`,
      rep: [
        { f: `Officier des Gardes`, t: `Les rues sont pleines de charrettes chargées d'effets. Ceux qui devraient abattre les maisons ne peuvent pas arriver sur place.` },
        { f: `Batelier`, t: `Le fleuve est encombré de barques chargées des biens des gens. Le prix d'une barque a flambé.` },
        { f: `Porte-parole des propriétaires`, t: `Qui nous paiera les maisons que vous abattez ? Le feu s'arrêtera avant d'ici. N'abattez que les maisons sur le point de brûler.`, why: `Le feu franchissait d'un bond les ruelles étroites. Les brèches ouvertes juste devant lui étaient souvent rattrapées avant la fin de la démolition.` }
      ],
      inv: `Vous avez fait vérifier les endroits démolis hier. Les brèches ouvertes juste devant le feu avaient été franchies par les étincelles avant la fin des travaux.`,
      adv: {
        c: `Abattre des maisons nous attirera la rancune de ceux qui y vivent. Limitons-nous aux maisons sur le point de brûler.`,
        a: `Unifions le commandement sous le duc d'York, rassemblons des ouvriers et abattons les maisons d'un seul élan.`,
        d: `Les rues encombrées freinent le travail. Si nous évacuons d'abord les habitants, il ira aussi plus vite.`
      },
      flawWhy: `Minerva a placé avant tout le souci d'éviter la colère des propriétaires. Elle n'a pas vu le danger que la démolition ne suive pas la vitesse du feu.`,
      opt: [
        { l: `Créer des postes d'incendie et recruter des ouvriers`, d: `Sous le duc d'York, installer des postes d'incendie autour de la ville. Y placer courtisans et magistrats et attirer des ouvriers avec des vivres et un salaire.`,
          ok: `Le duc d'York n'a cessé de galoper d'un poste à l'autre. Les efforts dispersés des habitants ont commencé à se rejoindre.`,
          ng: `Les postes ont été installés, mais le feu était si violent qu'il franchissait les brèches les unes après les autres.` },
        { l: `N'abattre que les maisons près de brûler`, d: `Éviter de fâcher les propriétaires et limiter le travail aux maisons juste devant le feu.`,
          ok: `Les plaintes des propriétaires ont été contenues. Mais le feu a franchi les étroites brèches à plusieurs reprises.`,
          ng: `Le feu a rattrapé les ouvriers avant que les brèches soient finies. Les maisons abattues comme les maisons debout ont brûlé.`,
          tl: `La démolition est réduite au minimum, mais le feu franchit une brèche après l'autre.` },
        { l: `Évacuer d'abord, abattre ensuite`, d: `Se servir des soldats et des magistrats pour dégager les rues et faire sortir les gens et leurs biens hors des murs.`,
          ok: `Les rues se sont désengorgées, et beaucoup ont pu s'échapper sains et saufs. Mais pendant ce temps, le feu a avancé vers l'ouest.`,
          ng: `L'évacuation a progressé, mais le retard de la démolition a laissé le feu se renforcer.`,
          tl: `L'évacuation passe en premier et la démolition est retardée. Le feu gagne encore vers l'ouest.` }
      ],
      hist: `Le 3 septembre, Charles II confia la lutte contre l'incendie à Jacques, duc d'York. Des postes d'incendie furent installés autour de la ville et des ouvriers rassemblés. On dit que le duc parcourut lui-même les lieux. Le feu ne s'arrêta pourtant pas, et la Bourse royale (Royal Exchange) brûla ce jour-là.`,
      lesson: `Quand le commandement est divisé, unifiez-le d'abord. Un système qui attire des bras mobilise plus fortement que des ordres.`,
      histTl: `Le duc d'York a pris le commandement et créé des postes d'incendie`
    },
    {
      clock: `Mardi 4 septembre`,
      title: `La poudre`,
      sit: `Le feu gagne l'ouest de la City et menace d'atteindre la cathédrale Saint-Paul. Abattre les maisons à la main n'est pas assez rapide. À l'est, le feu se rapproche de la Tour de Londres, où est entreposée une grande quantité de poudre. En aval de la Tamise, les arsenaux de la marine emploient des ouvriers qui savent manier la poudre.`,
      rep: [
        { f: `Contremaître de l'arsenal`, t: `Si nous faisons sauter les maisons à la poudre, nous ouvrirons de larges brèches bien plus vite qu'à la main.` },
        { f: `Garnison de la Tour de Londres`, t: `Si le feu atteint le magasin à poudre de la Tour, tout le quartier alentour volera en éclats.` },
        { f: `Échevin de la City`, t: `Faire sauter des maisons détruira des foyers qui ne brûlent même pas. Les indemnités seraient énormes. Continuez à les abattre à la main, et le feu s'arrêtera bientôt.`, why: `Ce jour-là, le feu gagna en force dans l'ouest de la City, et la nuit la cathédrale Saint-Paul brûla. La démolition à la main ne pouvait plus suivre la vitesse du feu.` }
      ],
      inv: `Vous avez fait sauter une maison à titre d'essai par les ouvriers de l'arsenal. Une brèche qui aurait demandé une demi-journée à la main s'est ouverte d'un coup.`,
      adv: {
        c: `Nous ne pouvons peut-être plus arrêter le feu. Mettons toutes nos forces à faire sortir les gens.`,
        a: `Utilisez la poudre. Si nous faisons sauter d'abord les abords de la Tour, nous protégeons aussi le magasin.`,
        d: `En calculant le coût du dynamitage et des indemnités, l'abattage à la main donne la perte la plus faible.`
      },
      flawWhy: `Laplace n'a comparé que le coût visible des indemnités. Il n'a pas compté les maisons qui brûleraient parce que la démolition arriverait trop tard.`,
      opt: [
        { l: `Ouvrir des coupe-feu à la poudre de la marine`, d: `Faire venir des ouvriers et de la poudre des arsenaux et faire sauter les maisons autour de la Tour et sur le passage du feu. Le roi et le duc d'York sont sur les lieux.`,
          ok: `Le feu n'a pas pu franchir les larges brèches ouvertes par les explosions. La Tour de Londres a été sauvée.`,
          ng: `Les premières explosions ont laissé des brèches trop étroites, et le feu les a franchies. Malgré tout, les abords de la Tour ont tenu.` },
        { l: `Continuer d'abattre les maisons à la main`, d: `S'en tenir à la méthode actuelle, pour ne pas détruire de maisons qui ne brûlent pas.`,
          ok: `La démolition s'est poursuivie, mais elle peinait à suivre le feu.`,
          ng: `Le feu a rattrapé les ouvriers avant la fin, et les brèches ont été franchies l'une après l'autre.`,
          tl: `Aucune poudre n'est utilisée et l'abattage à la main continue. Le feu continue de gagner vers l'ouest.` },
        { l: `Abandonner la ville et évacuer la population`, d: `Renoncer à arrêter le feu et employer soldats et magistrats à guider l'évacuation.`,
          ok: `Beaucoup se sont échappés sains et saufs. Mais sans personne pour l'arrêter, le feu a pénétré au cœur de la ville.`,
          ng: `Les files de réfugiés ont sombré dans la confusion, et pendant ce temps le feu a atteint les faubourgs ouest.`,
          tl: `La lutte contre le feu est abandonnée au profit de l'évacuation. L'incendie déborde de la City.` }
      ],
      hist: `C'est vers cette époque que le dynamitage à la poudre fut employé. Autour de la Tour de Londres, des ouvriers des arsenaux de la marine firent sauter des maisons et sauvèrent le magasin à poudre. On dit que Charles II et le duc d'York se rendirent sur place, passèrent des seaux de main en main et encouragèrent les ouvriers. Cette nuit-là, la cathédrale Saint-Paul brûla. Puis le vent d'est tomba, et les coupe-feu commencèrent à contenir l'incendie.`,
      lesson: `À ne comparer que les pertes visibles, on manque celles de l'inaction. Pesez la douleur d'abattre et celle de brûler sur la même balance.`,
      histTl: `A fait sauter des maisons à la poudre pour créer des coupe-feu`
    },
    {
      clock: `Mercredi 5 septembre`,
      title: `Les réfugiés des champs`,
      sit: `Le feu commence à faiblir. Mais des dizaines de milliers de personnes ayant perdu leur maison s'entassent à Moorfields, juste au nord des murs, et dans les champs plus au nord, à Islington et à Highgate. Les tentes et la nourriture manquent. Les fours à pain et les marchés ont brûlé eux aussi. Les nuits d'automne sont froides.`,
      rep: [
        { f: `Juge de paix`, t: `Si nous faisons venir des vivres des villages et des bourgs voisins, nous pouvons ouvrir des marchés hors des murs.` },
        { f: `Curé`, t: `Les églises épargnées ont proposé d'entreposer les effets des habitants.` },
        { f: `Officier des Gardes`, t: `Les foules dans les champs sont au bord de l'émeute. La seule façon de les contenir est de les encercler de soldats.`, why: `La plupart des gens dans les champs parvenaient à peine à veiller sur leurs biens et à se serrer les uns contre les autres. Il y avait de la peur et de la colère, mais elles venaient surtout du manque de nourriture et d'un lieu où dormir.` }
      ],
      inv: `Vous avez envoyé quelqu'un voir la situation dans les champs. Les gens sont assis par terre, épuisés. Ils sont agités parce qu'ils n'ont rien à manger ni d'endroit où dormir.`,
      adv: {
        c: `Ce qui manque au peuple, c'est de la nourriture. Faisons venir du pain des comtés voisins et ouvrons des marchés.`,
        a: `Une foule désorientée peut être l'étincelle du prochain désastre. Placez d'abord des soldats en surveillance et maintenez l'ordre.`,
        d: `Les réserves royales suffisent pour quelques jours. Les distribuer directement est le moyen le plus rapide de les nourrir.`
      },
      opt: [
        { l: `Ouvrir des marchés et faire venir du pain`, d: `Faire envoyer du pain par les comtés voisins et ouvrir des marchés provisoires hors des murs. Ordonner à d'autres villes d'accueillir les sinistrés et de les laisser exercer leur métier.`,
          ok: `Le pain est arrivé de la campagne, et des files se sont formées aux marchés. Un peu de calme est revenu sur les visages.`,
          ng: `Les vivres sont arrivés, mais la distribution n'a pas suivi, et l'on s'est battu pour eux dans les champs.` },
        { l: `Ouvrir les réserves royales et distribuer`, d: `Faire distribuer par les officiers des vivres des réserves du palais aux gens dans les champs.`,
          ok: `Les gens ont été reconnaissants de la nourriture du roi. Mais elle est limitée et ne durera pas.`,
          ng: `La foule s'est ruée sur les points de distribution, et des gens ont été blessés. La colère devant le manque est restée.`,
          tl: `La Couronne distribue des vivres, mais il n'y en a pas assez, et le chaos s'ensuit.` },
        { l: `Encercler les champs avec des soldats`, d: `Pour prévenir une émeute, ceinturer les champs de soldats et limiter les allées et venues.`,
          ok: `Il n'y a pas eu d'émeute. Mais dans des champs où aucun vivre n'arrivait, les gens se sont affaiblis.`,
          ng: `La colère des gens encerclés a débordé, et des échauffourées ont éclaté çà et là.`,
          tl: `Les sinistrés sont parqués par les soldats. La colère et la maladie se répandent.` }
      ],
      hist: `Le roi ordonna aux comtés voisins d'envoyer du pain et d'ouvrir des marchés hors des murs. Il permit aussi d'entreposer les biens dans les églises et d'autres bâtiments. Il demanda à d'autres villes d'accueillir les sinistrés et de les laisser exercer leur métier. Beaucoup vécurent pourtant longtemps dans les champs ou dans des cabanes de fortune.`,
      lesson: `Quand une foule est dans le besoin, apportez ce qui lui manque avant d'essayer de la contrôler. La plupart des colères naissent de la pénurie.`,
      histTl: `A fait venir du pain de la campagne et ouvert des marchés provisoires`
    },
    {
      clock: `Du mercredi 5 au jeudi 6 septembre`,
      title: `Les rumeurs`,
      sit: `Le feu est presque éteint. Mais des rumeurs courent la ville : « Ce sont les Français et les Hollandais qui ont allumé le feu. » « C'est un complot catholique. » Des étrangers sont agressés par la foule dans les rues, et certains auraient failli être tués. Vous vous apprêtez à vous rendre à Moorfields, où se sont rassemblés les sinistrés.`,
      rep: [
        { f: `Juge de paix de Westminster`, t: `Des étrangers sont agressés par la foule. Des officiers en ont placé certains en garde à vue pour les protéger.` },
        { f: `Capitaine de la milice`, t: `Il y a à coup sûr une bande d'étrangers qui a allumé le feu. Si nous arrêtons tous les étrangers d'un coup, nous empêcherons le prochain incendie.`, why: `Aucune preuve d'incendie volontaire ne fut trouvée. Une enquête ultérieure du Parlement ne découvrit pas non plus de preuve d'un complot. On pense que le feu partit accidentellement de la boulangerie.` },
        { f: `Ambassade étrangère`, t: `Nos marchands sont enfermés chez eux, tremblants de peur. Nous demandons la protection du roi.` }
      ],
      inv: `Vous avez fait vérifier les interrogatoires des personnes arrêtées pour incendie volontaire. Dans aucun cas il n'y avait de preuve. Toutes avaient failli être livrées à la foule.`,
      adv: {
        c: `Que le roi lui-même se présente devant le peuple et dise qu'il n'y a pas de complot. Protégeons les étrangers agressés.`,
        a: `Arrêtons tous les étrangers d'un coup. S'il y a un coupable, cela empêchera le prochain incendie.`,
        d: `Les rumeurs tendent à s'éteindre en quelques jours si on les laisse. Si le roi agit, il ne fera que leur donner plus de poids.`
      },
      flawWhy: `Ares a traité le « à coup sûr » du capitaine de la milice comme une preuve. Arrêter des innocents ne ferait que donner aux rumeurs un sceau officiel.`,
      opt: [
        { l: `Aller aux sinistrés dire qu'il n'y a pas de complot`, d: `À Moorfields, dire à la foule que le feu est la main de Dieu et non un complot. Promettre que le roi les protégera, et faire mettre à l'abri les étrangers agressés.`,
          ok: `Les paroles du roi ont apaisé l'humeur de la foule. Les agressions contre les étrangers ont peu à peu cessé.`,
          ng: `On a entendu le roi, mais les rumeurs n'ont pas disparu. On a parlé de complot pendant des années.` },
        { l: `Arrêter tous les étrangers d'un coup`, d: `Pour débusquer les incendiaires, détenir et interroger les étrangers de la ville.`,
          ok: `La foule s'est calmée un temps. Mais des innocents ont été jetés en prison, et les relations avec les pays étrangers se sont refroidies.`,
          ng: `Les arrestations ont donné aux rumeurs un sceau officiel, et les agressions dans les rues ont même augmenté.`,
          tl: `Tous les étrangers sont détenus d'un coup. Des innocents sont emprisonnés.` },
        { l: `Ignorer les rumeurs et attendre qu'elles passent`, d: `Le roi garde le silence et se consacre à la lutte contre le feu et au ravitaillement.`,
          ok: `Les rumeurs se sont lentement estompées. Mais les blessures des étrangers agressés sont restées.`,
          ng: `Le silence a été interprété comme « on cache quelque chose », et les rumeurs ont encore grossi.`,
          tl: `Le roi reste silencieux. Les agressions contre les étrangers continuent.` }
      ],
      hist: `Le 5 septembre, Charles II se serait adressé aux sinistrés à Moorfields pour leur dire que le feu était la main de Dieu et non un complot. Certains étrangers agressés furent placés en détention par des officiers pour leur propre protection. La théorie du complot survécut pourtant. Robert Hubert, un horloger français, avoua avoir allumé le feu et fut pendu. On découvrit plus tard qu'il n'était même pas encore arrivé à Londres quand l'incendie avait commencé.`,
      lesson: `Après une crise, les gens réclament un coupable. Ne mettez pas un nom sur une colère sans preuve. Cela aussi, c'est le travail d'un chef.`,
      histTl: `A parlé aux sinistrés de Moorfields et démenti la thèse du complot`
    }
  ]
};

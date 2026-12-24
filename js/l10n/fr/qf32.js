window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.qf32 = {
  title: `Vol Qantas 32`,
  sub: `Un géant blessé et 469 personnes`,
  year: `Novembre 2010`,
  place: `Cockpit du vol Qantas 32 (Airbus A380)`,
  role: `Commandant de bord`,
  roleNote: `À la place du commandant Richard de Crespigny`,
  meters: [`Marge de l'appareil`, `Travail d'équipe au cockpit`, `Sécurité et calme des passagers`],
  intro: [
    `Le matin du 4 novembre 2010. Aéroport de Changi, Singapour.`,
    `Le vol Qantas 32, qui relie Londres à Sydney, décolle de Singapour. L'appareil est le plus gros avion de ligne du monde, l'Airbus A380.`,
    `Il y a 469 passagers et membres d'équipage à bord. Cinq pilotes sont au cockpit, dont des commandants présents pour un contrôle de routine.`,
    `Vous êtes le commandant de bord. Quelques minutes après le début de la montée, deux fortes détonations retentissent du côté de l'aile gauche.`
  ],
  endings: [
    { title: `Les 469 sont sains et saufs`, text: `Chaque passager et membre d'équipage a quitté l'avion sur ses deux jambes. Une décision calme après l'autre a ramené au sol le géant blessé.` },
    { title: `Un atterrissage meurtri`, text: `Toutes les vies ont été sauvées. Mais les hésitations ont rongé vos marges, et l'on a frôlé le point de non-retour.` },
    { title: `Plus aucune marge`, text: `Décision après décision, vous avez épuisé les marges qui vous restaient. L'avion et ses passagers se sont retrouvés au bord de la catastrophe.` }
  ],
  epilogue: `Dans l'histoire, le vol 32 est revenu à l'aéroport de Changi environ deux heures après le décollage, et les 469 passagers et membres d'équipage étaient indemnes. Le bureau australien de la sécurité des transports (ATSB) a établi qu'un fin tuyau d'huile à l'intérieur du moteur avait une paroi trop mince à cause d'un défaut de fabrication, et qu'il s'était fissuré. L'huile échappée a pris feu, et un disque de turbine s'est brisé et a jailli hors du moteur. Qantas a immobilisé un temps sa flotte d'A380, et le motoriste Rolls-Royce a inspecté les moteurs du même type et remplacé des pièces.`,
  turns: [
    {
      clock: `Environ 4 minutes après le décollage`,
      title: `Deux détonations`,
      sit: `En montant vers 7 000 pieds, deux fortes détonations retentissent du côté de l'aile gauche. Une alarme du moteur n° 2 (le moteur intérieur de l'aile gauche) se déclenche, et d'autres alertes apparaissent les unes après les autres sur les écrans. L'avion vole encore normalement. Il a encore assez de carburant pour atteindre Sydney.`,
      rep: [
        { f: `Copilote`, t: `Le moteur n° 2 est en panne. Des alarmes hydrauliques, électriques et carburant s'enchaînent.` },
        { f: `Personnel de cabine`, t: `Une personne assise près d'un hublot à gauche dit qu'il y a un trou dans l'aile et que quelque chose s'en écoule.` },
        { f: `Règle générale du manuel d'exploitation`, t: `L'A380 est conçu pour voler en sécurité sur trois moteurs après la perte d'un seul. Une fois la procédure de panne moteur terminée, nous pouvons faire demi-tour et atterrir aussitôt.`, why: `Des débris du moteur avaient perforé l'aile gauche et endommagé les réservoirs, l'hydraulique et le câblage électrique. Les dégâts dépassaient largement un seul moteur.` }
      ],
      inv: `Vous avez envoyé un membre d'équipage en cabine regarder l'aile gauche par un hublot. Il y a un trou sur le dessus de l'aile, et ce qui ressemble à du carburant s'en échappe à flots. Les dégâts ne se limitent pas au moteur.`,
      adv: {
        c: `L'avion reste stable. Gardons l'altitude, tournons et que chacun cherche ce qui est cassé.`,
        a: `S'il n'y a qu'un moteur, le mieux est de rentrer tout droit et d'atterrir. Plus nous restons en l'air, plus le danger grandit.`,
        d: `Notre masse dépasse de loin la limite d'atterrissage. D'après les chiffres, la première mesure la plus sûre est de vidanger du carburant pour alléger.`
      },
      flawWhy: `Ares supposait qu'« un seul moteur est en panne ». En réalité, l'aile, le carburant, l'hydraulique et l'électricité étaient tous touchés. Atterrir sans savoir d'abord ce qui fonctionnait encore était dangereux.`,
      opt: [
        { l: `Faire demi-tour et atterrir tout de suite`, d: `Virer, revenir à l'aéroport de Changi et atterrir immédiatement.`,
          ok: `L'avion s'est dirigé vers la piste. Mais l'approche s'est faite sans savoir ce qui ne fonctionnait plus, et le cockpit a tâtonné tout du long.`,
          ng: `En pleine approche, l'équipage a compris qu'il comptait sur des équipements hors service. Il a fallu remettre les gaz, au prix d'une marge encore réduite.`,
          tl: `L'équipage fait demi-tour sans vérifier les dégâts et mène l'approche dans l'ignorance de l'état de l'avion.` },
        { l: `Tenir l'altitude et vérifier en attente`, d: `Cesser de monter, se mettre en palier et signaler l'urgence au contrôle aérien. Voler en circuit d'attente près de l'aéroport et traiter les alertes une à une.`,
          ok: `Le contrôle aérien vous a réservé un espace d'attente. Avec du temps devant lui, le cockpit s'est réparti les rôles et s'est attaqué aux alertes.`,
          ng: `Vous êtes en attente, mais les alertes continuent de s'accumuler. Avec la fuite de carburant, votre temps est compté.` },
        { l: `Vidanger du carburant d'abord`, d: `Faire de la réduction de la masse à l'atterrissage la priorité et commencer à larguer du carburant.`,
          ok: `Une partie du carburant a été larguée. Mais le tableau complet des dégâts a tardé.`,
          ng: `Le circuit carburant était lui aussi endommagé, et la vidange ne s'est pas déroulée comme prévu. Vous avez perdu du temps.`,
          tl: `L'équipage commence à vidanger avant d'avoir vérifié les dégâts et perd du temps.` }
      ],
      hist: `Le commandant de Crespigny a interrompu la montée, s'est mis en palier et a annoncé « PAN PAN » (un message d'urgence, un cran sous la détresse) au contrôle aérien. L'avion est entré dans un circuit d'attente près de Singapour, et les cinq pilotes se sont réparti les rôles pour cerner les dégâts.`,
      lesson: `La première alerte ne montre généralement qu'une partie des dégâts. Si vous avez le temps d'agir, regardez d'abord l'ensemble.`,
      histTl: `Mise en palier et vérification des dégâts en attente`
    },
    {
      clock: `Environ 10 minutes après le décollage`,
      title: `Des alertes sans fin`,
      sit: `Les listes de vérification s'affichent sans cesse sur l'écran du cockpit (l'ECAM). Il y en a des dizaines. Fuites de carburant, perte d'un circuit hydraulique, panne partielle du système électrique, problèmes de freins et de train d'atterrissage. Le copilote les lit et les traite une par une. Tout terminer semble devoir prendre longtemps.`,
      rep: [
        { f: `Copilote`, t: `Dès que j'ai fini une liste, une autre apparaît. On n'en voit pas la fin.` },
        { f: `Chef de cabine`, t: `Les passagers sont calmes. Mais ceux qui ont vu l'aile par les hublots sont inquiets.` },
        { f: `Alarme de déséquilibre carburant`, t: `Il y a un déséquilibre de carburant entre la gauche et la droite. Pour le corriger, transférez du carburant de l'aile droite vers l'aile gauche.`, why: `Les réservoirs de l'aile gauche étaient percés et fuyaient. Envoyer du carburant du côté qui fuit risquait d'en perdre davantage. Les affichages et les procédures devaient être confrontés à l'état réel de l'avion.` }
      ],
      inv: `Vous avez vérifié à quelle vitesse les jauges de carburant baissaient. Le côté gauche baisse nettement plus vite. L'explication la plus naturelle du déséquilibre est une fuite de l'aile gauche.`,
      adv: {
        c: `Nous ne pouvons pas sauter de procédures. Traitons chacune avec soin et confirmons-la ensemble au fur et à mesure.`,
        a: `On ne peut pas attendre d'avoir tout fini. Vérifions d'abord ce qu'il nous faut pour atterrir.`,
        d: `Si nous laissons le déséquilibre, le centre de gravité se déplacera. Le mieux est de transférer le carburant comme l'indique l'écran et de ramener le déséquilibre à zéro.`
      },
      flawWhy: `Laplace n'a optimisé que pour un « déséquilibre nul ». Il a omis un fait que l'écran ne montrait pas : l'aile gauche perdait du carburant.`,
      opt: [
        { l: `Transférer le carburant comme affiché`, d: `Pour protéger le centre de gravité, envoyer du carburant de l'aile droite vers la gauche.`,
          ok: `Le déséquilibre a diminué. Mais la fuite de l'aile gauche s'est accrue, et le carburant restant est devenu un souci.`,
          ng: `Le carburant transféré s'est écoulé par le trou de l'aile gauche. Le déséquilibre s'est encore aggravé.`,
          tl: `L'équipage transfère du carburant dans l'aile gauche qui fuit et en perd davantage.` },
        { l: `Traiter toutes les listes dans l'ordre`, d: `Ne rien sauter. Exécuter dans l'ordre les instructions à l'écran et confirmer chacune.`,
          ok: `Après un long moment, toutes les listes étaient faites. Les procédures avaient été suivies, mais l'équipage n'avait toujours pas de vue d'ensemble de l'avion.`,
          ng: `Le travail a avancé, mais la masse des alertes a épuisé le cockpit.` },
        { l: `Poursuivre les listes et charger un autre de la vue d'ensemble`, d: `Laisser les listes au copilote. Un autre pilote dresse l'inventaire de « ce qui marche et ne marche pas » et vérifie d'abord ce qui compte pour l'atterrissage.`,
          ok: `En parallèle des listes, une vue d'ensemble de l'avion a commencé à se dessiner. Les informations nécessaires pour préparer l'atterrissage se sont rassemblées.`,
          ng: `La répartition des rôles a ajouté des vérifications. La vue d'ensemble s'est pourtant dessinée peu à peu.`,
          tl: `L'équipage commence l'inventaire des systèmes en état tout en traitant les alertes.` }
      ],
      hist: `L'équipage a traité une à une les listes affichées. Tout terminer aurait pris environ 50 minutes. Les commandants présents pour le contrôle ont aussi aidé en se partageant les vérifications et les calculs.`,
      lesson: `La fidélité aux procédures est une force. Mais quand elles sont trop nombreuses, confier à quelqu'un la tâche distincte de surveiller l'ensemble vous donne plus tôt les faits nécessaires.`,
      histTl: `Des dizaines de listes de vérification traitées une à une`
    },
    {
      clock: `Environ 1 heure après le décollage`,
      title: `Compter ce qui reste`,
      sit: `Les listes sont presque terminées. Mais celle des pannes est si longue que personne ne voit comment l'avion se comportera. Un circuit hydraulique, une partie de l'électricité et une partie des freins sont hors service. Une partie du train devra sortir par gravité. L'aile gauche fuit toujours.`,
      rep: [
        { f: `Copilote`, t: `Il nous reste trois moteurs. Mais les n° 1 et 4 ne répondent pas non plus entièrement à certaines commandes.` },
        { f: `Contrôle aérien`, t: `Vous pouvez attendre aussi longtemps que nécessaire. Prévenez-nous quand vous serez prêts à atterrir.` },
        { f: `Liste des pannes`, t: `Trop de systèmes sont tombés en panne. Il n'y a presque aucune chance de piloter correctement cet avion dans cet état.`, why: `En comptant ce qui était cassé, l'avion semblait impossible à piloter. Mais en comptant ce qui restait, on voyait que tout le nécessaire pour le faire voler était encore là.` }
      ],
      inv: `Vous avez fait noter tous les systèmes encore en état. Des moteurs qui tournent, le circuit hydraulique restant, les commandes de vol pour diriger, une partie des freins. Presque tout ce qu'il faut pour voler et atterrir est là.`,
      adv: {
        c: `Tant de choses sont cassées. Ne nous précipitons pas. Restons en attente et continuons d'en parler avec les ingénieurs au sol.`,
        a: `Chaque minute d'attente fait fuir du carburant. L'avion vole encore, alors allons atterrir.`,
        d: `En comptant les systèmes restants, l'essentiel de ce qu'il faut pour voler est intact. Cela vaut la peine de le vérifier en vol.`
      },
      flawWhy: `Minerva s'est laissé impressionner par l'ampleur des pannes. Elle a sous-estimé le coût de l'attente : la fuite de carburant continuait et l'équipage se fatiguait.`,
      opt: [
        { l: `Rester en attente et consulter le sol`, d: `Vérifier avec le sol l'effet de chaque panne avant de penser à atterrir.`,
          ok: `Les échanges ont apporté quelques faits utiles. Mais le carburant baissait toujours, et le cockpit se fatiguait.`,
          ng: `Plus vous discutiez, plus les soucis s'accumulaient. La décision ne faisait que s'éloigner.`,
          tl: `L'équipage reste trop longtemps en attente et perd de la marge à cause de la fuite et de la fatigue.` },
        { l: `Partir de ce qui marche et tester l'avion en vol`, d: `Changer de raisonnement et reconstruire l'avion à partir des systèmes qui fonctionnent. Avant d'atterrir, le configurer comme pour l'atterrissage à une altitude sûre et tester son comportement.`,
          ok: `L'avion était lourd et lent à répondre, mais l'essai a prouvé qu'on pouvait le piloter. La conviction de pouvoir le poser s'est installée au cockpit.`,
          ng: `L'essai a montré que l'avion répondait encore plus lentement que prévu. Il a pourtant montré clairement ce que vous pouviez faire.` },
        { l: `Sauter l'essai et entamer l'approche`, d: `Se fier au pilote automatique restant et filer vers la piste.`,
          ok: `L'approche a commencé. Mais ce n'est qu'à basse altitude que vous avez remarqué la lenteur des réactions de l'avion.`,
          ng: `En pleine approche, la mauvaise maniabilité vous a surpris, et il a fallu remettre les gaz.`,
          tl: `L'équipage entame l'approche sans essai et découvre à basse altitude la lenteur des réactions de l'avion.` }
      ],
      hist: `Le commandant de Crespigny a expliqué plus tard avoir changé sa façon de penser. Il a cessé de compter ce qui était cassé pour compter ce qui restait. Il a dit qu'en ne regardant que ce qui fonctionnait encore, cela revenait à piloter un petit Cessna. Avant d'atterrir, l'équipage a configuré l'avion comme pour l'atterrissage, encore haut dans le ciel, et testé son comportement.`,
      lesson: `La liste de ce que vous avez perdu peut vous paralyser. Comptez ce qui vous reste, et les manœuvres possibles apparaissent.`,
      histTl: `Systèmes en état recensés et comportement testé en vol`
    },
    {
      clock: `Environ 1 heure 30 après le décollage`,
      title: `Bien trop lourd`,
      sit: `L'avion porte encore une grande part du carburant prévu pour atteindre Sydney et dépasse d'environ 50 tonnes sa masse maximale à l'atterrissage. Le calcul de performance indique que même sur la plus longue piste de Changi, d'environ 4 000 m, la marge d'arrêt n'est que d'environ 100 m. La vitesse au toucher sera bien plus élevée que la normale.`,
      rep: [
        { f: `Calcul de performance`, t: `Sur le papier, nous pouvons nous arrêter. Mais la marge est d'environ 100 m. Certaines pannes ne peuvent pas être entièrement intégrées au calcul.` },
        { f: `Contrôle aérien`, t: `La piste 20C est dégagée et vous attend. Les pompiers se tiendront au bord de la piste.` },
        { f: `Estimation carburant`, t: `En tournant quelques heures de plus pour consommer le carburant, nous descendrons à la masse autorisée. Ce serait plus sûr.`, why: `L'aile gauche fuyait toujours et le déséquilibre entre les deux côtés augmentait. D'autres systèmes pouvaient lâcher. Continuer à voler des heures comportait ses propres dangers, indépendamment de la masse.` }
      ],
      inv: `Vous avez vérifié l'évolution des jauges. La fuite de l'aile gauche continue et le déséquilibre ne cesse de croître. Tourner des heures sera difficile.`,
      adv: {
        c: `Atterrissons tant que les chiffres nous laissent une marge. Plus nous attendons, plus l'état de l'avion sera difficile à lire.`,
        a: `En ralentissant, la distance d'arrêt diminue. Le reste, le pilotage s'en chargera.`,
        d: `Respecter la masse maximale à l'atterrissage est la voie la plus sûre. Dans quelques heures, les chiffres seront dans les limites.`
      },
      flawWhy: `Laplace ne cherchait qu'à respecter un chiffre : la limite de masse. Il n'a pas tenu compte du risque que la fuite continue et que d'autres systèmes lâchent pendant que l'avion tournait.`,
      opt: [
        { l: `Atterrir lourd sur la plus longue piste`, d: `Mener l'approche vite, environ 50 tonnes au-dessus de la limite. Freiner aussi fort que possible pour s'arrêter.`,
          ok: `L'avion a touché le sol bien plus vite que la normale. Freins au maximum, il s'est arrêté avec environ 150 m de piste en réserve.`,
          ng: `Le toucher a été brutal et les freins ont chauffé au maximum. L'avion s'est pourtant arrêté sur la piste.` },
        { l: `Tourner des heures pour s'alléger`, d: `N'atterrir qu'une fois la masse revenue dans la limite.`,
          ok: `La masse a diminué. Mais pendant l'attente, le déséquilibre a augmenté et l'équipage a presque atteint ses limites.`,
          ng: `Une nouvelle alerte est apparue en attente. Avec le carburant perdu par la fuite, votre marge a en fait rétréci.`,
          tl: `L'équipage tourne des heures pour atteindre la masse limite et perd de la marge à cause de la fuite et de la fatigue.` },
        { l: `Approcher plus lentement que calculé`, d: `Ralentir pour raccourcir la distance d'arrêt.`,
          ok: `L'avion s'est arrêté. Mais pendant l'approche, l'alarme de décrochage a failli se déclencher.`,
          ng: `À une vitesse trop faible, l'avion s'est enfoncé, et le toucher brutal a endommagé le train.`,
          tl: `L'équipage approche trop lentement et frôle le décrochage.` }
      ],
      hist: `L'équipage a choisi d'atterrir lourd. L'avion a touché la piste 20C bien plus vite que la normale et s'est arrêté avec environ 150 m de piste restants. C'était environ deux heures après le décollage.`,
      lesson: `Les chiffres des règlements sont des repères de sécurité pour les jours ordinaires. En urgence, mettez en balance le danger d'attendre pour les respecter et celui d'agir au-delà.`,
      histTl: `Atterrissage sur la plus longue piste avec environ 50 tonnes de trop`
    },
    {
      clock: `Juste après l'atterrissage`,
      title: `Le moteur qui ne s'arrête pas`,
      sit: `L'avion est immobile. Mais le moteur n° 1 (le moteur extérieur de l'aile gauche) continue de tourner malgré l'ordre d'arrêt. L'aile gauche perd du carburant et les freins sont extrêmement chauds. Certains pneus ont éclaté. Des camions de pompiers entourent l'avion. Il y a 440 passagers en cabine.`,
      rep: [
        { f: `Pompiers`, t: `La fuite de carburant vient de l'aile gauche. La chaleur des freins nous inquiète. Nous commençons à refroidir avec de la mousse.` },
        { f: `Chef de cabine`, t: `Les passagers sont calmes. L'usage des toboggans pourrait à lui seul faire des blessés.` },
        { f: `Une personne à bord`, t: `Avant qu'un incendie se déclare, tout le monde devrait sortir par les toboggans de toutes les portes à la fois.`, why: `À gauche se trouvaient la fuite de carburant et le moteur n° 1, toujours en marche. Y déployer des toboggans aurait mis les passagers en plein danger. Une évacuation par toboggans fait aussi souvent des blessés.` }
      ],
      inv: `Vous avez contacté les pompiers pour faire le point. Pour l'instant, il n'y a pas d'incendie. La fuite et le moteur n° 1 sont à gauche. Un escalier peut être amené à une porte de droite.`,
      adv: {
        c: `Il n'y a pas d'incendie. Garder les passagers à bord et les faire descendre par un escalier à droite fera le moins de blessés.`,
        a: `Le carburant et les freins brûlants sont juste là. Faisons sortir tout le monde par toutes les portes. Chaque seconde compte.`,
        d: `Si tout le monde attend à bord l'arrêt du moteur, le risque d'accident à l'extérieur est au plus bas.`
      },
      flawWhy: `Ares n'a regardé que la rapidité. Il n'a pas vu que les toboggans de gauche déposeraient les gens tout près du carburant et du moteur en marche, et qu'ils blessent à eux seuls.`,
      opt: [
        { l: `Évacuer par les toboggans de toutes les portes`, d: `Faire sortir tout le monde au plus vite, avant tout départ de feu.`,
          ok: `Tout le monde est sorti en peu de temps. Mais à gauche, des passagers ont couru près du carburant, et certains se sont blessés sur les toboggans.`,
          ng: `Les toboggans ont fait de nombreux blessés. À gauche, des passagers ont atterri tout près du carburant répandu.`,
          tl: `Les passagers évacuent par les toboggans de toutes les portes, et certains sont blessés.` },
        { l: `Garder à bord, puis descendre par l'escalier à droite`, d: `Ne pas utiliser les toboggans. Les pompiers en alerte, amener un escalier à une porte de droite, loin de la fuite, et débarquer les passagers. Les tenir informés.`,
          ok: `Les passagers sont descendus par l'escalier de droite et ont gagné le terminal en bus. Les 469 personnes étaient saines et sauves.`,
          ng: `La mise en place de l'escalier a pris du temps et les passagers ont longtemps attendu à bord. L'inquiétude s'est répandue, mais personne n'a été blessé.` },
        { l: `Attendre l'arrêt du moteur n° 1`, d: `Personne ne quitte l'avion tant que la source du danger est là.`,
          ok: `Le danger a été évité. Mais les passagers ont attendu longtemps dans la cabine exiguë l'arrêt du moteur.`,
          ng: `Pendant l'attente, la peur du carburant répandu et des freins brûlants a gagné la cabine.`,
          tl: `Les passagers sont retenus à bord des heures, jusqu'à l'arrêt du moteur n° 1.` }
      ],
      hist: `Le commandant de Crespigny a décidé de ne pas lancer d'évacuation d'urgence par les toboggans. Les passagers ont quitté l'avion par un escalier placé à droite. Le débarquement aurait commencé environ une heure après l'atterrissage. L'ordre d'arrêt ne pouvait pas atteindre le moteur n° 1, qui ne s'est finalement arrêté que des heures après l'atterrissage, une fois que les pompiers y eurent déversé d'énormes quantités d'eau et de mousse.`,
      lesson: `« Sortir vite » n'est pas toujours le choix le plus sûr. Comparez l'endroit du danger avec le danger de la fuite elle-même.`,
      histTl: `Tous descendus par l'escalier de droite, sans les toboggans`
    }
  ]
};

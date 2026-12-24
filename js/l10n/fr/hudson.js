window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.hudson = {
  title: `Le miracle de l'Hudson`,
  sub: `208 secondes avant de toucher l'eau`,
  year: `Janvier 2009`,
  place: `Cockpit du vol US Airways 1549`,
  role: `Commandant de bord`,
  roleNote: `À la place du commandant Chesley « Sully » Sullenberger`,
  meters: [`Marge d'altitude et de vitesse`, `Contrôle de l'appareil`, `Survie des passagers et de l'équipage`],
  intro: [
    `15 janvier 2009, 15 h 25. Aéroport LaGuardia, New York.`,
    `Le vol US Airways 1549, un Airbus A320, a décollé pour Charlotte, en Caroline du Nord.`,
    `Le commandant de bord est Chesley Sullenberger. Le copilote est Jeffrey Skiles. Il y a 155 personnes à bord.`,
    `Vous êtes dans le siège du commandant. Dans ce scénario, vous n'avez que 30 secondes pour chaque décision.`
  ],
  endings: [
    { title: `Le miracle de l'Hudson`, text: `Les 155 personnes ont toutes été tirées du fleuve glacé. 208 secondes de décisions les ont toutes gardées en vie.` },
    { title: `Survivre, mais…`, text: `Beaucoup de personnes ont été sauvées. Mais pas toutes.` },
    { title: `La fin des 208 secondes`, text: `L'appareil n'a jamais atteint un endroit où il pouvait se poser en sécurité.` }
  ],
  epilogue: `Dans l'histoire, les 155 passagers et membres d'équipage du vol 1549 survécurent tous. Environ 208 secondes s'écoulèrent entre la panne des moteurs et l'amerrissage. Le Bureau national de la sécurité des transports des États-Unis (NTSB) attribua ce sauvetage aux décisions et au travail d'équipe du commandant et du copilote, à l'action du personnel de cabine et à la rapidité des secours.`,
  turns: [
    {
      clock: `15 h 27 min 11 s`, title: `Collision aviaire`,
      sit: `Environ deux minutes après le décollage, à quelque 850 m (2 800 ft), l'avion traverse un vol de bernaches du Canada. Après un choc sourd, les deux moteurs perdent leur poussée. Une odeur de brûlé envahit la cabine. C'est le copilote Skiles qui pilote.`,
      rep: [
        { f: `Instruments moteurs`, t: `Les deux moteurs perdent rapidement leur régime. La poussée est presque nulle.` },
        { f: `Check-list`, t: `La check-list de panne des deux moteurs compte trois pages. Elle suppose que la panne survient à haute altitude.` },
        { f: `Certains instruments`, t: `Les moteurs tournent encore. Un redémarrage pourrait rendre la poussée.`, why: `Les moteurs avaient avalé de nombreux oiseaux et étaient endommagés à l'intérieur. Ils ne faisaient que tourner sous l'effet de l'air. Les tentatives de redémarrage échouèrent.` }
      ],
      inv: `Vous avez vérifié le bruit et les vibrations des moteurs. Ils ne font que tourner sous l'effet de l'air. Ils ne produisent aucune poussée.`,
      adv: {
        c: `Respectez la répartition des rôles prévue. Laissez-le piloter. Prenez la check-list, commandant.`,
        a: `C'est vous qui avez la meilleure vue sur le sol, commandant. Prenez les commandes maintenant.`,
        d: `Rétablir la poussée résout tous les problèmes. Le redémarrage est la priorité absolue.`
      },
      flawWhy: `Laplace est parti d'une logique solide : « Si la poussée revient, le problème est réglé. » Mais il n'a jamais vérifié si un redémarrage était réellement possible.`,
      opt: [
        { l: `Prendre les commandes et lancer l'APU`, d: `« J'ai les commandes. » Démarrer le groupe auxiliaire de puissance (APU) sans attendre la check-list, pour assurer l'alimentation électrique et les commandes de vol. Laisser la check-list au copilote.`,
          ok: `L'APU s'est mis en route, assurant une alimentation de secours et les commandes de vol. L'appareil est bien en main.`,
          ng: `Le transfert des commandes a coûté quelques secondes. Mais le contrôle de l'appareil est maintenu.` },
        { l: `Le laisser piloter, lire la check-list`, d: `Garder la répartition des rôles apprise à l'entraînement.`,
          ok: `La procédure s'est déroulée selon le manuel. Mais la longue check-list dévore le temps.`,
          ng: `Au milieu de la check-list, l'altitude continue de filer.`,
          tl: `Les rôles restent les mêmes et la check-list passe d'abord. La marge d'altitude est perdue` },
        { l: `Tout miser sur le redémarrage`, d: `Si la poussée revient, vous pourrez rentrer à l'aéroport.`,
          ok: `Le redémarrage a échoué. Mais vous êtes vite passé à la décision suivante.`,
          ng: `Après plusieurs tentatives de redémarrage, l'avion est descendu sous les 300 m (1 000 ft).`,
          tl: `Obnubilé par le redémarrage des moteurs, l'équipage perd de l'altitude` }
      ],
      hist: `Le commandant Sullenberger dit « J'ai les commandes » et prit aussitôt le contrôle. Il démarra le groupe auxiliaire de puissance (APU) sans attendre la check-list. Ce geste fut ensuite jugé essentiel pour garder le contrôle de l'appareil.`,
      lesson: `Les procédures sont écrites pour les situations qu'elles prévoient. Quand on en sort, il faut revenir à leur but et accepter d'en changer l'ordre.`,
      histTl: `Le commandant prend les commandes et lance aussitôt l'APU`
    },
    {
      clock: `15 h 28 min 05 s`, title: `Où se poser ?`,
      sit: `Le contrôleur demande : « Pouvez-vous revenir à LaGuardia, piste 13 ? » Vous êtes à environ 500 m (1 600 ft) et vous descendez toujours. En dessous, les tours de Manhattan et le fleuve Hudson. L'aéroport de Teterboro est du côté du New Jersey.`,
      rep: [
        { f: `Contrôleur`, t: `La piste 13 de LaGuardia est disponible. La piste 1 de Teterboro aussi.` },
        { f: `Les yeux du commandant`, t: `LaGuardia monte dans le pare-brise. C'est le signe que vous n'avez pas assez d'altitude.` },
        { f: `Système de gestion de vol`, t: `À l'altitude et à la vitesse actuelles, les chiffres indiquent que vous pouvez regagner LaGuardia.`, why: `Dans les simulations menées après l'accident, les pilotes n'atteignaient un aéroport que s'ils faisaient demi-tour à l'instant même de la panne. Quand on ajoutait le temps de comprendre la situation (environ 35 secondes), toutes les tentatives échouaient.` }
      ],
      inv: `Vous avez regardé comment l'aéroport apparaît à travers le pare-brise. La piste ne cesse de monter. Vous n'y arriverez pas.`,
      adv: {
        c: `Nous ne pouvons pas risquer de nous écraser sur la ville. Dans le fleuve, au moins, nous n'entraînerons personne au sol.`,
        a: `Une piste nous donne les meilleures chances de survie. Faisons demi-tour.`,
        d: `D'après le système de gestion de vol, un retour à LaGuardia est possible.`
      },
      flawWhy: `Le calcul de Laplace supposait qu'une décision ne prend aucun temps. Il oubliait les dizaines de secondes dont un humain a besoin pour comprendre la situation.`,
      opt: [
        { l: `Revenir à LaGuardia`, d: `Sur une piste, l'arrêt est le plus sûr.`,
          ok: `Vous vous êtes glissé sur le bout de la piste sans la moindre marge. Un miracle.`,
          ng: `Pas assez d'altitude. Avant la piste s'étendent des habitations et une autoroute.`,
          tl: `Un retour à LaGuardia est tenté. L'avion manque d'altitude avant l'arrivée, au-dessus de la ville` },
        { l: `Mettre le cap sur Teterboro`, d: `Virer vers l'aéroport du côté du New Jersey.`,
          ok: `Par miracle, vous avez atteint la piste.`,
          ng: `Les quartiers s'étendent jusqu'à Teterboro. Pas assez d'altitude.`,
          tl: `L'avion file vers Teterboro et manque d'altitude au-dessus des habitations` },
        { l: `Amerrir sur l'Hudson`, d: `« On va finir dans l'Hudson. » Plutôt que de parier sur une piste hors d'atteinte, choisir un endroit où vous pouvez vous poser à coup sûr.`,
          ok: `Vous avez tourné le nez vers le sud. L'Hudson gris s'étire devant vous.`,
          ng: `Vous avez choisi l'eau, mais il est difficile d'estimer la hauteur au-dessus du fleuve.` }
      ],
      hist: `Le commandant répondit au contrôleur « Impossible » et annonça : « On va finir dans l'Hudson. » Dans les simulations menées pour l'enquête du NTSB, les pilotes n'atteignaient un aéroport que s'ils faisaient demi-tour à l'instant même de la panne. Dès qu'on ajoutait environ 35 secondes pour la prise de décision, toutes les tentatives échouaient.`,
      lesson: `Ce qui est possible sur le papier exige en réalité un temps de réaction humain. Distinguez « la réussite en conditions idéales » de « la réussite dans les conditions où je me trouve maintenant ».`,
      histTl: `« On va finir dans l'Hudson »`
    },
    {
      clock: `15 h 29`, title: `Un mot à la cabine`,
      sit: `Environ 90 secondes avant de toucher l'eau. Les passagers ignorent ce qui se passe. Le personnel de cabine attend les consignes du commandant. Il reste très peu de temps pour parler.`,
      rep: [
        { f: `Copilote`, t: `Nous n'avons pas le temps d'arriver à la check-list d'amerrissage.` },
        { f: `Personnel de cabine`, t: `Nous pouvons donner les consignes de protection sous la forme courte apprise à l'entraînement.` },
        { f: `Une voix intérieure`, t: `Si vous expliquez les choses en détail, les passagers se calmeront.`, why: `Sous un stress extrême, les longues explications ne passent pas. Des ordres courts et concrets mobilisent les passagers et l'équipage bien plus sûrement.` }
      ],
      inv: `Vous vous êtes rappelé la formation du personnel de cabine. Un seul ordre leur suffit pour commencer à mettre les passagers en position de protection.`,
      adv: {
        c: `Les passagers ont le droit de savoir. Expliquez la situation avec soin et rassurez-les.`,
        a: `Chaque seconde doit servir au pilotage. Pas d'annonce.`,
        d: `Un ordre connu de l'équipage obtient le plus d'action avec le moins de mots.`
      },
      flawWhy: `Le souci de Minerva est juste. Mais dans une situation extrême, une longue explication ne passe pas, et elle prend du temps au pilotage.`,
      opt: [
        { l: `Dire seulement « Préparez-vous à l'impact »`, d: `« Ici le commandant. Préparez-vous à l'impact. » Ne rien ajouter.`,
          ok: `Le personnel de cabine répète l'ordre à l'unisson : « Tête baissée ! Restez baissés ! »`,
          ng: `Certains passagers ont paniqué, mais ils ont pris la position quand l'équipage a crié les ordres.` },
        { l: `Expliquer la situation en détail`, d: `Leur dire que les moteurs sont en panne et que vous allez vous poser sur le fleuve.`,
          ok: `Les passagers ont compris. Mais pendant que vous parliez, votre attention au pilotage a faibli.`,
          ng: `L'explication a traîné, et l'échange avec le copilote s'est interrompu.`,
          tl: `Une annonce en cabine explique la situation, et l'attention au pilotage faiblit` },
        { l: `Ne rien dire et piloter`, d: `Consacrer chaque seconde au pilotage.`,
          ok: `Le personnel de cabine a senti que quelque chose n'allait pas et a mis de lui-même les passagers en position.`,
          ng: `La plupart des passagers subiront l'impact sans s'être protégés.`,
          tl: `Aucune annonce. La plupart des passagers ne sont pas préparés à l'impact` }
      ],
      hist: `Le commandant dit seulement : « Ici le commandant. Préparez-vous à l'impact. » Le personnel de cabine se mit aussitôt à répéter : « Tête baissée, restez baissés. »`,
      lesson: `Dans une situation extrême, les messages doivent être courts, concrets et directement liés à l'action.`,
      histTl: `« Ici le commandant. Préparez-vous à l'impact. »`
    },
    {
      clock: `15 h 30`, title: `L'assiette d'amerrissage`,
      sit: `Le fleuve se rapproche à toute allure. Vous devez régler votre vitesse et votre assiette. Trop vite, l'appareil se disloque. Trop lentement, il décroche et tombe. Si les ailes sont inclinées, l'une d'elles touchera l'eau la première et l'avion fera la roue.`,
      rep: [
        { f: `Copilote`, t: `Les volets sont sortis. J'annonce la vitesse.` },
        { f: `Archives d'entraînement`, t: `Il n'existe presque aucun cas d'amerrissage réussi d'un avion de ligne.` },
        { f: `Votre instinct`, t: `Baissez le nez pour prendre de la vitesse, et l'avion sera plus stable.`, why: `Toucher l'eau le nez bas peut faire plonger l'avant et disloquer l'appareil. L'idéal était : ailes à plat, nez légèrement levé, à la vitesse la plus basse évitant le décrochage.` }
      ],
      inv: `Vous avez vérifié la vitesse et l'assiette annoncées par le copilote. Il reste un peu de marge avant le décrochage.`,
      adv: {
        c: `Ailes à plat. Le nez un peu levé, et aussi lentement que possible.`,
        a: `Avant tout, il faut éviter le décrochage. Gardez votre vitesse.`,
        d: `Une assiette à plat alliée à la vitesse minimale limite au mieux les dégâts à l'amerrissage.`
      },
      flawWhy: ``,
      opt: [
        { l: `Ailes à plat, nez levé, vitesse minimale`, d: `Toucher l'eau à plat et aussi lentement que possible sans décrocher.`,
          ok: `À 15 h 31, l'appareil a glissé sur l'eau. Il est resté d'un seul tenant et il flotte.`,
          ng: `Le choc a endommagé l'arrière de l'appareil, et l'eau commence à entrer. Il flotte tout de même.` },
        { l: `Baisser le nez et garder la vitesse`, d: `Faire de l'évitement du décrochage la priorité absolue.`,
          ok: `L'appareil a heurté l'eau dans une violente secousse. Il est gravement endommagé, mais il flotte.`,
          ng: `Le nez s'est enfoncé dans l'eau, et l'avant de l'appareil est gravement brisé.`,
          tl: `L'avion heurte l'eau trop vite et subit de gros dégâts` },
        { l: `Freiner en touchant d'abord d'une aile`, d: `Utiliser la traînée de l'aile pour perdre de la vitesse.`,
          ok: `L'appareil a violemment pivoté, mais par miracle il est resté à flot.`,
          ng: `Dès qu'une aile a accroché l'eau, l'appareil a fait la roue et s'est disloqué.`,
          tl: `Une aile touche l'eau la première, et l'appareil fait la roue` }
      ],
      hist: `Le commandant garda les ailes à plat, releva légèrement le nez et toucha l'eau à la vitesse la plus basse évitant le décrochage. Il était 15 h 31, environ 208 secondes après la panne des moteurs.`,
      lesson: `Quand deux dangers (décrochage et impact) tirent en sens opposés, ne réduisez pas un seul d'entre eux. Cherchez le point où les deux restent dans les limites.`,
      histTl: `Amerrissage sur l'Hudson`
    },
    {
      clock: `15 h 31`, title: `L'eau entre`,
      sit: `L'appareil flotte. Mais l'eau commence à entrer à l'arrière. En hiver, l'Hudson est à environ 2 °C (36 °F), et l'air est sous zéro. Vous voyez un ferry de banlieue venir vers vous.`,
      rep: [
        { f: `Personnel de cabine`, t: `L'évacuation a commencé par les portes avant et les issues d'ailes.` },
        { f: `Arrière de la cabine`, t: `De l'eau entre autour des portes arrière.` },
        { f: `Un passager`, t: `Si nous ouvrons les portes arrière, tout le monde sortira plus vite.`, why: `Les portes arrière étaient proches de la ligne de flottaison. Les ouvrir laissait entrer un flot d'eau. De fait, une porte arrière fut entrouverte, et l'eau entra plus vite.` }
      ],
      inv: `Vous avez inspecté l'arrière de la cabine. Le bas des portes arrière est proche de la ligne de flottaison. Si on les ouvre, l'envahissement par l'eau s'accélérera brutalement.`,
      adv: {
        c: `S'assurer que tout le monde est sorti est la responsabilité du commandant.`,
        a: `Plus d'issues, c'est une évacuation plus rapide. Ouvrez-les toutes.`,
        d: `Diriger les bateaux de secours augmente le plus la survie globale. La place du commandant est dehors.`
      },
      flawWhy: `Ares a calculé le temps d'évacuation d'après le seul nombre d'issues. Il n'a pas vu que les portes arrière étaient proches de la ligne de flottaison, et que les ouvrir accélérerait l'envahissement.`,
      opt: [
        { l: `Évacuer par l'avant, vérifier la cabine`, d: `Garder les portes arrière fermées. Évacuer par l'avant et les ailes, constater de vos yeux que tout le monde est sorti, puis quitter l'appareil en dernier.`,
          ok: `Le commandant a parcouru deux fois la cabine inondée pour s'assurer qu'il ne restait personne, puis a quitté l'appareil en dernier. Les 155 passagers et membres d'équipage ont été secourus.`,
          ng: `Certaines personnes ont souffert d'hypothermie. Mais tout le monde a été secouru.` },
        { l: `Sortir d'abord et diriger les secours`, d: `Prendre le commandement de toute la scène depuis l'extérieur.`,
          ok: `Le sauvetage s'est bien déroulé. Mais personne n'a fait une dernière vérification pour s'assurer que tous étaient sortis.`,
          ng: `Un passager incapable de bouger a été laissé au fond de la cabine.`,
          tl: `Le commandant sort le premier, et personne ne vérifie une dernière fois la cabine` },
        { l: `Ouvrir aussi les portes arrière`, d: `Plus d'issues pour que tout le monde sorte ne serait-ce qu'une seconde plus tôt.`,
          ok: `L'évacuation s'est accélérée, mais l'envahissement aussi.`,
          ng: `L'eau s'est engouffrée par les portes arrière, et le fond de la cabine s'est rempli jusqu'à la poitrine.`,
          tl: `Les portes arrière sont ouvertes, et la cabine est vite inondée` }
      ],
      hist: `Le commandant fit évacuer par les portes avant et par les ailes. Il parcourut deux fois la cabine inondée pour s'assurer qu'il ne restait personne, puis quitta l'appareil en dernier. Un passager entrouvrit une porte arrière, ce qui accéléra l'envahissement. Des ferries et d'autres bateaux accoururent les uns après les autres, et les 155 personnes furent sauvées.`,
      lesson: `Ne baissez pas la garde à la dernière étape d'une crise. Votre responsabilité dure jusqu'à ce que vous ayez confirmé que tout le monde est en sécurité.`,
      histTl: `Les 155 sont sauvés. « Le miracle de l'Hudson »`
    }
  ]
};

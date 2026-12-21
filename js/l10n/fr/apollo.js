window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.apollo = {
  title: `Apollo 13`,
  sub: `À 320 000 km de la Terre`,
  year: `Avril 1970`,
  place: `Centre de contrôle de mission, Manned Spacecraft Center, Houston`,
  role: `Directeur de vol`,
  roleNote: `À la place de Gene Kranz`,
  meters: [`Énergie et ressources`, `Survie de l'équipage`, `Trajectoire de retour`],
  intro: [
    `Le 11 avril 1970, Apollo 13 décolle pour une mission d'alunissage.`,
    `L'équipage compte trois hommes : le commandant Jim Lovell, Fred Haise et Jack Swigert.`,
    `Apollo 11 s'est posé sur la Lune l'année précédente, et l'intérêt du public s'essouffle. Seules quelques chaînes retransmettent les émissions.`,
    `Vous êtes le directeur de vol à la tête de l'équipe du centre de contrôle de mission, à Houston.`
  ],
  endings: [
    { title: `Un échec réussi`, text: `Les trois hommes sont rentrés vivants. Ils ne se sont jamais posés sur la Lune, mais le contrôle de mission a réussi un retour presque impossible.` },
    { title: `Rentrés de justesse`, text: `L'équipage est revenu. Mais il ne restait presque aucune marge. Plusieurs de vos décisions avaient réduit leurs chances de survie.` },
    { title: `Silence sur la ligne`, text: `Après la rentrée atmosphérique, aucune réponse ne parvint jamais au contrôle de mission.` }
  ],
  epilogue: `Dans l'histoire, Apollo 13 amerrit dans le Pacifique Sud le 17 avril, et les trois membres d'équipage survécurent. L'alunissage fut perdu, mais la mission a été qualifiée d'« échec réussi ». L'accident était dû au câblage d'un réchauffeur à l'intérieur d'un réservoir d'oxygène, endommagé lors de travaux avant le lancement.`,
  turns: [
    {
      clock: `13 avril, 21 h 08 (55 h 55 min de vol)`,
      title: `« Houston, nous avons eu un problème »`,
      sit: `À environ 320 000 km de la Terre, la Lune droit devant, un appel arrive d'Apollo 13 : « Houston, nous avons eu un problème. » Aussitôt, les instruments du module de commande Odyssey affichent des valeurs anormales. Le réservoir d'oxygène n° 2 indique une pression nulle. Deux des trois piles à combustible se sont arrêtées.`,
      rep: [
        { f: `Électricité et environnement (EECOM)`, t: `Pression du réservoir d'oxygène n° 2 : zéro. Le réservoir n° 1 continue de baisser. Les piles à combustible 1 et 3 sont hors service.` },
        { f: `Instrumentation`, t: `Il n'est pas normal que tant de pannes apparaissent en même temps. Ce sont très probablement les instruments eux-mêmes qui sont défaillants.`, why: `Au début, beaucoup au contrôle de mission soupçonnèrent une panne d'instruments. Mais le « dégazage » observé par l'équipage était réel, et un réservoir d'oxygène avait bel et bien explosé. Quand plusieurs indices indépendants concordent, l'explication des « instruments défaillants » est la première dont il faut douter.` },
        { f: `Communicateur (CAPCOM)`, t: `Commandant Lovell : « On voit quelque chose s'échapper par le hublot. Une sorte de gaz fuit dans l'espace. »` }
      ],
      inv: `Vous avez comparé les observations de l'équipage, les enregistrements d'accélération et plusieurs manomètres. Tous ont varié au même instant. Il s'agit de dégâts réels, pas d'une panne d'instruments.`,
      adv: {
        c: `Avant de chercher la cause, nous devons assurer la survie de l'équipage. Activez le module lunaire tout de suite.`,
        a: `On ne peut pas sacrifier l'alunissage pour un simple bug d'instruments. Restons calmes et continuons à surveiller.`,
        d: `La source la plus probable de la fuite est le circuit des piles à combustible. Fermer les vannes de réactifs permettra de le vérifier.`
      },
      flawWhy: `Ares a pris le rapport de « panne d'instruments » pour un fait. Il a ignoré une preuve indépendante : ce que l'équipage voyait de ses propres yeux.`,
      opt: [
        { l: `Conclure à une panne d'instruments et surveiller`, d: `Continuer vers la Lune comme prévu tant que les valeurs anormales ne sont pas confirmées.`,
          ok: `Les chiffres se sont dégradés moins vite que redouté. Mais un temps précieux a été perdu.`,
          ng: `L'oxygène a continué de s'échapper. Quand on s'en est rendu compte, l'énergie du module de commande était presque épuisée.`,
          tl: `Le contrôle de mission conclut à une panne d'instruments, et la réaction prend un retard considérable.` },
        { l: `Fermer les vannes de réactifs des piles`, d: `Tenter de couper la source de la fuite. Une fois fermées, les piles à combustible ne pourront plus jamais servir, et l'alunissage deviendra impossible.`,
          ok: `La fermeture des vannes n'a pas arrêté la fuite d'oxygène. Il est désormais clair que les piles n'en étaient pas la source. Place au module lunaire.`,
          ng: `La fermeture des vannes n'a pas arrêté la fuite. La recherche de la cause a pris trop de temps et entamé la marge d'énergie.` },
        { l: `Activer immédiatement le module lunaire Aquarius`, d: `La cause attendra. Préparer dès maintenant le module lunaire comme canot de sauvetage.`,
          ok: `Le module lunaire a été activé tôt, et il restait largement le temps de transférer les données de guidage depuis le module de commande.`,
          ng: `Dans la précipitation, des étapes ont été sautées, et une partie de la procédure a dû être refaite.`,
          tl: `Peu après la panne, l'activation du module lunaire commence.` }
      ],
      hist: `Au début, le contrôle de mission soupçonna un problème d'instruments. Kranz dit à son équipe : « N'aggravons pas les choses en devinant », et fit confirmer la situation. Les vannes de réactifs des piles à combustible furent fermées pour stopper la fuite, en vain, et l'alunissage fut alors abandonné. L'équipage passa bientôt dans le module lunaire Aquarius.`,
      lesson: `Quand plusieurs indices indépendants vont dans le même sens, méfiez-vous de l'espoir que « ce ne sont que les instruments ».`,
      histTl: `Un réservoir d'oxygène a explosé. La fermeture des vannes n'a pas stoppé la fuite, et l'équipage s'est replié dans le module lunaire.`
    },
    {
      clock: `13 avril, 23 h 00 (57 h de vol)`,
      title: `Le chemin du retour`,
      sit: `Les trois hommes sont passés dans le module lunaire Aquarius. Le module de commande Odyssey a été mis hors tension pour préserver ses batteries en vue de la rentrée. Reste à savoir comment rentrer. Deux plans s'affrontent. Le premier est un « retour direct » : allumer le moteur principal du module de commande (le moteur SPS) pour faire demi-tour avant d'atteindre la Lune. Le second consiste à placer le vaisseau sur une « trajectoire de retour libre » qui contourne la face cachée de la Lune avant de revenir vers la Terre.`,
      rep: [
        { f: `Dynamique de vol (FIDO)`, t: `Un retour direct avancerait l'amerrissage d'environ un jour et demi.` },
        { f: `Propulsion`, t: `Le moteur principal est fixé au module de service, là où l'explosion s'est produite. Nous n'avons pas confirmé s'il est endommagé.` },
        { f: `Salle de soutien technique`, t: `Le circuit de pression du moteur principal affiche des valeurs normales. L'allumer ne devrait poser aucun problème.`, why: `Personne ne connut l'étendue des dégâts du module de service avant qu'il soit largué et photographié juste avant la rentrée. Un panneau extérieur entier avait été arraché. Allumer le moteur aurait pu causer des dégâts encore plus graves.` }
      ],
      inv: `Certains capteurs autour du moteur principal ne renvoient aucune donnée. Les valeurs normales proviennent uniquement des capteurs encore en état de marche.`,
      adv: {
        c: `Nous ne devons pas parier trois vies sur un moteur peut-être endommagé.`,
        a: `Il faut les ramener sur Terre le plus vite possible. Un retour direct fait gagner un jour et demi.`,
        d: `D'après l'oxygène et l'énergie restants, un retour plus court offre la plus forte probabilité de survie. Le moteur principal affiche des valeurs normales.`
      },
      flawWhy: `Le calcul de Laplace supposait que le moteur principal fonctionnerait normalement. Il a traité des capteurs muets comme s'ils indiquaient « aucun problème ».`,
      opt: [
        { l: `Retour direct avec le moteur principal`, d: `Rentrer sur Terre par la voie la plus rapide. Mais cela implique d'allumer le moteur principal du module de service endommagé.`,
          ok: `Le moteur principal a tenu. Le retour a été bien plus rapide, mais c'était un pari sur une glace très mince.`,
          ng: `Juste après l'allumage, le module de service a violemment vibré et le moteur s'est coupé. La trajectoire a été gravement déviée.`,
          tl: `Ils tentent un retour direct avec le moteur principal du module de service endommagé.` },
        { l: `Contourner la Lune, corriger avec le module lunaire`, d: `Utiliser le moteur de descente du module lunaire pour revenir sur une trajectoire de retour libre. Après avoir contourné la face cachée de la Lune, allumer à nouveau (la poussée PC+2) pour accélérer le retour.`,
          ok: `L'allumage du moteur de descente a réussi. La seconde poussée après la face cachée a avancé l'amerrissage d'environ 10 heures.`,
          ng: `L'allumage a réussi, mais une légère erreur de trajectoire subsiste. Il faudra la corriger plus tard.` },
        { l: `Se placer en orbite lunaire et se réorganiser`, d: `Tourner autour de la Lune et prendre le temps d'établir un plan.`,
          ok: `Le vaisseau s'est mis en orbite, mais en sortir consommera un carburant et une énergie précieux.`,
          ng: `Il n'y a pas assez de carburant pour quitter l'orbite lunaire. La situation s'est aggravée.`,
          tl: `Ils se placent en orbite lunaire mais manquent de carburant pour en sortir.` }
      ],
      hist: `Kranz décida de ne pas utiliser le moteur principal, peut-être endommagé. Le moteur de descente du module lunaire replaça le vaisseau sur une trajectoire de retour libre, et environ deux heures après le passage derrière la Lune, une seconde poussée (la poussée PC+2) accéléra le retour.`,
      lesson: `Distinguez une valeur « normale » qui vient d'une vérification réelle de celle qui signifie seulement qu'aucun problème n'a été détecté.`,
      histTl: `A choisi une trajectoire de retour libre autour de la Lune. La poussée PC+2 a raccourci le retour.`
    },
    {
      clock: `14 avril (80 h de vol)`,
      title: `Rationner l'énergie`,
      sit: `Le module lunaire Aquarius a été conçu pour deux personnes pendant environ deux jours. Trois hommes doivent désormais y vivre près de quatre jours. L'énergie et l'eau de refroidissement sont loin de suffire. Les batteries du module de commande sont la seule source d'énergie pour la rentrée dans l'atmosphère terrestre.`,
      rep: [
        { f: `Systèmes du module lunaire (TELMU)`, t: `Au rythme actuel, l'énergie sera épuisée une douzaine d'heures avant l'amerrissage. Il faut réduire drastiquement la consommation.` },
        { f: `Électricité et environnement`, t: `Les batteries du module de commande ont de l'énergie en réserve. On peut en transférer un peu vers le module lunaire sans compromettre la rentrée.`, why: `Les batteries du module de commande suffisaient à peine pour la rentrée. En réalité, c'est l'inverse qui s'avéra nécessaire : une procédure pour recharger les batteries du module de commande à partir du module lunaire.` },
        { f: `Équipe médicale`, t: `Si la cabine devient trop froide, les forces de l'équipage déclineront et son jugement en pâtira.` }
      ],
      inv: `Vous avez comparé la charge restante des batteries du module de commande aux besoins de la procédure de rentrée. Il n'y a presque aucune marge.`,
      adv: {
        c: `Les forces et le jugement de l'équipage sont aussi des ressources. Nous ne pouvons pas laisser le froid les épuiser.`,
        a: `S'ils ne peuvent pas rentrer, rien d'autre ne compte. Coupez tout ce qui n'est pas indispensable à la survie.`,
        d: `En répartissant la charge restante entre toutes les sources d'énergie, on maximise la durée totale de fonctionnement.`
      },
      flawWhy: `Laplace a optimisé l'énergie comme une simple « quantité ». Il a omis une contrainte : les batteries du module de commande étaient réservées à la rentrée et irremplaçables.`,
      opt: [
        { l: `Couper tout ce qui n'est pas vital`, d: `Éteindre aussi l'ordinateur de guidage et les réchauffeurs. La cabine deviendra glaciale, mais l'énergie tiendra jusqu'au retour.`,
          ok: `La consommation est tombée à environ un cinquième de la normale. La cabine est à environ 3 °C. L'équipage grelotte mais tient bon.`,
          ng: `L'énergie semble désormais devoir tenir. Mais le froid et le manque de sommeil épuisent gravement l'équipage.` },
        { l: `Économiser en gardant un peu de confort`, d: `Laisser un minimum de réchauffeurs allumés pour préserver les forces de l'équipage.`,
          ok: `L'équipage est resté en forme, mais la marge d'énergie est dangereusement mince.`,
          ng: `La consommation a dépassé les calculs. L'énergie devrait désormais s'épuiser avant l'amerrissage.`,
          tl: `Quelques réchauffeurs restent allumés, et l'énergie risque de manquer.` },
        { l: `Transférer l'énergie du module de commande`, d: `Partager l'énergie en réserve et donner un peu d'air au module lunaire.`,
          ok: `Le module lunaire dispose maintenant d'une certaine marge. Mais il ne reste plus assez d'énergie pour la rentrée.`,
          ng: `Les batteries du module de commande sont tombées sous le niveau requis pour la rentrée. La dernière phase du retour est compromise.`,
          tl: `L'énergie des batteries du module de commande est détournée, et il n'en reste pas assez pour la rentrée.` }
      ],
      hist: `Le contrôle de mission réduisit la consommation du module lunaire à environ un cinquième de la normale. La température de la cabine tomba à environ 3 °C, et la condensation gela sur les hublots. L'équipage dormit à peine.`,
      lesson: `Identifiez d'abord les ressources irremplaçables, et n'y touchez pas. Faites tous les autres ajustements ensuite.`,
      histTl: `A réduit la consommation à environ un cinquième. La cabine est tombée à environ 3 °C.`
    },
    {
      clock: `14 avril (85 h de vol)`,
      title: `Le dioxyde de carbone`,
      sit: `Le problème est désormais le dioxyde de carbone. L'absorbant du module lunaire (hydroxyde de lithium) ne suffit que pour deux personnes pendant deux jours. Le niveau approche du seuil dangereux. Le module de commande dispose de nombreuses cartouches d'absorbant de rechange. Mais ses cartouches sont carrées, et le système du module lunaire n'accepte que des rondes.`,
      rep: [
        { f: `Systèmes équipage`, t: `À ce rythme, le dioxyde de carbone atteindra un niveau dangereux d'ici environ un jour.` },
        { f: `Ingénierie`, t: `À bord, il y a des sacs en plastique, du ruban adhésif, les couvertures cartonnées du plan de vol, des chaussettes, des tuyaux, etc.` },
        { f: `Un membre de l'équipe médicale`, t: `Relever la limite admissible de dioxyde de carbone ne nuira pas gravement à la santé de l'équipage.`, why: `Un taux élevé de dioxyde de carbone provoque maux de tête, erreurs de jugement et confusion. Pendant un retour exigeant des manipulations et des calculs précis, cela pouvait être fatal.` }
      ],
      inv: `Vous avez consulté les données de médecine aérospatiale. Quand le taux monte, maux de tête, erreurs de jugement et confusion s'ensuivent. C'est trop dangereux pour un équipage sur le point d'effectuer des manœuvres précises.`,
      adv: {
        c: `Rassemblons au sol exactement les mêmes objets qu'à bord, et demandons à nos équipes de trouver comment fabriquer quelque chose.`,
        a: `Il faut raccourcir le problème lui-même. Réduisons le temps de retour.`,
        d: `D'après les données de l'équipe médicale, relever la limite présente peu de risques pour la santé. Et cela évite le risque d'un bricolage raté.`
      },
      flawWhy: `Laplace a injecté directement dans son calcul la déclaration d'un seul membre de l'équipe médicale. Il ne l'a jamais confrontée à d'autres données.`,
      opt: [
        { l: `Fabriquer un adaptateur avec ce qu'il y a à bord`, d: `Rassembler les mêmes objets au sol et faire trouver aux ingénieurs comment raccorder une cartouche carrée au système rond. Transmettre les étapes par radio.`,
          ok: `Les ingénieurs ont conçu un dispositif baptisé la « boîte aux lettres ». Quand l'équipage l'a assemblé étape par étape, le taux de dioxyde de carbone a chuté rapidement.`,
          ng: `Le premier essai a échoué à cause d'une fuite d'air. Le recommencer a pris du temps, mais au final cela a fonctionné.` },
        { l: `Relever la limite et faire tenir l'équipage`, d: `Éviter le risque d'un bricolage raté et faire supporter à l'équipage des taux élevés.`,
          ok: `L'équipage a tenu. Mais les maux de tête sont apparus, et les erreurs de calcul ont commencé à se multiplier.`,
          ng: `Le jugement de l'équipage s'est nettement dégradé, et une erreur a été commise lors d'une correction de trajectoire.`,
          tl: `La limite de dioxyde de carbone est relevée, et le jugement de l'équipage en pâtit.` },
        { l: `Allumer le moteur pour accélérer le retour`, d: `Raccourcir le temps de retour pour que l'absorbant suffise.`,
          ok: `Le retour a été avancé de quelques heures. Mais cela a consommé du carburant et de l'énergie en plus, et la trajectoire a dévié.`,
          ng: `Une erreur lors de la poussée a rendu l'angle de rentrée trop faible. Le vaisseau risque désormais de rebondir sur l'atmosphère.`,
          tl: `Une poussée imprévue est effectuée, et la trajectoire de retour dévie.` }
      ],
      hist: `Avec uniquement des objets présents à bord, les ingénieurs conçurent la « boîte aux lettres », qui raccordait les cartouches carrées au système rond. Le contrôle de mission passa environ une heure à dicter les étapes de sa fabrication à partir de sacs en plastique, de carton, de ruban adhésif et de chaussettes. Le taux de dioxyde de carbone commença à baisser.`,
      lesson: `Quand vous définissez précisément vos contraintes comme « ce qui est déjà disponible », la recherche d'une solution devient plus claire. Reproduire les mêmes conditions au sol a été la clé.`,
      histTl: `Une « boîte aux lettres » bricolée a éliminé le dioxyde de carbone`
    },
    {
      clock: `16 avril (125 h de vol)`,
      title: `Le module de commande gelé`,
      sit: `Plus qu'un jour avant la rentrée. Le module de commande Odyssey, glacé, doit être remis sous tension. Personne n'a jamais redémarré un module de commande après l'avoir éteint dans l'espace. La procédure de démarrage standard exige plus d'énergie qu'il n'en reste dans les batteries. Et l'humidité sur les équipements pourrait provoquer des courts-circuits.`,
      rep: [
        { f: `Équipe du simulateur`, t: `Mattingly, membre de l'équipage de réserve, peut tester une nouvelle procédure de démarrage au simulateur, au sol. Mais cela prendra plusieurs heures.` },
        { f: `Électricité et environnement`, t: `La condensation présente un risque de court-circuit. Mais la plupart des équipements sont protégés contre l'humidité.` },
        { f: `Planification de vol`, t: `Alléger un peu la procédure standard suffira largement. Inutile de tout reconstruire.`, why: `La procédure de démarrage standard avait été rédigée en supposant une énergie abondante. Sans vérifier une à une chaque étape à supprimer, personne ne pouvait savoir où l'énergie viendrait à manquer.` }
      ],
      inv: `Vous avez additionné l'énergie consommée par chaque étape de la procédure standard. L'alléger un peu ne suffit pas. Les batteries seraient à plat avant la rentrée.`,
      adv: {
        c: `L'équipage est épuisé. Laissons-le se reposer maintenant, et faisons tout le démarrage au tout dernier moment.`,
        a: `Pas le temps. Alléger la procédure standard suffira.`,
        d: `Nous ne pouvons pas estimer la probabilité d'échec d'une procédure non testée. Elle doit être vérifiée au simulateur.`
      },
      flawWhy: `Minerva a fait passer le souci de l'équipage en premier et a manqué le plus grand risque : un équipage épuisé appliquant une procédure non testée, sans droit à l'erreur.`,
      opt: [
        { l: `Transmettre une procédure validée au simulateur`, d: `Mattingly teste au sol chaque étape d'une nouvelle procédure de démarrage. Cela prend du temps, mais vous ne la transmettez qu'après avoir confirmé qu'elle respecte le budget d'énergie.`,
          ok: `La nouvelle procédure a respecté le budget d'énergie. Le module de commande Odyssey a repris vie, et ses instruments se sont rallumés.`,
          ng: `La procédure a fonctionné, mais sa vérification a pris longtemps, et l'équipage n'a jamais pu se reposer.` },
        { l: `Alléger la procédure et démarrer tôt`, d: `Se fier à l'expérience pour supprimer les étapes inutiles, et démarrer tout de suite.`,
          ok: `Le démarrage a réussi. Mais il ne reste presque plus d'énergie. La rentrée se fera en priant.`,
          ng: `L'énergie a manqué en plein démarrage, et la configuration de l'ordinateur de guidage a été laborieuse.`,
          tl: `Le module de commande est démarré avec une procédure abrégée. Le manque d'énergie menace la rentrée.` },
        { l: `Attendre le dernier moment, puis tout démarrer`, d: `Laisser l'équipage se reposer et effectuer le démarrage complet juste avant la rentrée.`,
          ok: `L'équipage a pu se reposer un peu. Mais il n'y avait pas le temps de repérer les erreurs de procédure, et la rentrée a été éprouvante pour les nerfs.`,
          ng: `Le démarrage a pris plus de temps que prévu, et les préparatifs de rentrée risquent de ne pas être terminés à temps.`,
          tl: `Le démarrage du module de commande est repoussé à la dernière minute, et les préparatifs prennent du retard.` }
      ],
      hist: `Ken Mattingly, membre de l'équipage de réserve, et d'autres testèrent étape par étape une nouvelle procédure de démarrage au simulateur, au sol. Elle respecta le budget d'énergie, et le module de commande redémarra sans encombre. Le 17 avril, Odyssey amerrit dans le Pacifique Sud, et les trois membres d'équipage survécurent.`,
      lesson: `Moins vous avez de temps, plus il est tentant de rogner sur les vérifications. Mais une procédure qu'on n'a qu'une seule chance de réussir est justement celle qui mérite le plus d'être testée à l'avance.`,
      histTl: `A démarré le module de commande avec une procédure validée. Amerrissage dans le Pacifique Sud, les trois hommes en vie.`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.chile = {
  title: `L'effondrement de la mine au Chili`,
  sub: `33 hommes à 700 m sous terre`,
  year: `Août 2010`,
  place: `Mine San José, désert d'Atacama, Chili`,
  role: `Chef de l'opération de sauvetage`,
  roleNote: `À la place du ministre des Mines Golborne et du chef des secours Sougarret`,
  meters: [`Santé des mineurs`, `Rapidité du sauvetage`, `Confiance des familles et du public`],
  intro: [
    `5 août 2010. Le désert d'Atacama, dans le nord du Chili.`,
    `La mine San José extrait de l'or et du cuivre. Depuis des années, on alertait sur sa sécurité.`,
    `Cet après-midi-là, un énorme éboulement au fond des galeries a coupé la route vers la surface.`,
    `Vous dirigez l'opération de sauvetage. Vous venez d'arriver sur place.`
  ],
  endings: [
    { title: `Les 33 sont rentrés`, text: `Quand le dernier homme a foulé la surface, des acclamations ont éclaté à l'entrée de la mine. Le monde entier regardait.` },
    { title: `Un long chemin`, text: `Les mineurs ont été sauvés. Mais cela a pris beaucoup trop de temps, et leurs esprits comme leurs corps en gardent de profondes cicatrices.` },
    { title: `Des secours jamais arrivés`, text: `Au bout du compte, les secours n'ont pas atteint tous les hommes restés sous terre.` }
  ],
  epilogue: `Dans l'histoire, les 33 mineurs furent tous sauvés le 13 octobre 2010, au 69e jour de leur enfermement. Le sauvetage fut retransmis en direct dans le monde entier, et certains affirment que plus d'un milliard de personnes le regardèrent.`,
  turns: [
    {
      clock: `6 août 2010`, title: `L'éboulement`,
      sit: `33 mineurs sont bloqués à environ 700 m sous terre. Personne ne sait s'ils sont vivants. La société qui exploite la mine est petite. Elle a peu de technologie de sauvetage et peu d'argent. Les familles commencent à se rassembler à l'entrée de la mine.`,
      rep: [
        { f: `Société minière`, t: `Nous voulons mener le sauvetage nous-mêmes. Le gouvernement n'a pas besoin d'intervenir.` },
        { f: `Expert minier`, t: `Il y a au fond des galeries un refuge avec une petite réserve de vivres d'urgence. Si tous l'ont atteint, ils sont peut-être vivants.` },
        { f: `Ingénieur local`, t: `Vu l'ampleur de l'éboulement, les chances de survie sont extrêmement faibles.`, why: `Les 33 hommes avaient gagné le refuge et les galeries environnantes, et ils étaient vivants. Un pessimisme sans base solide ôte au sauvetage sa rapidité et son élan.` }
      ],
      inv: `Vous avez fait apporter les plans de la mine. Le refuge se trouve plus bas que le point d'éboulement. Si les galeries qui y mènent sont encore intactes, il y a une réelle chance que les hommes soient en vie.`,
      adv: {
        c: `Des vies sont en jeu. Ceux qui ont la responsabilité et les moyens doivent s'avancer.`,
        a: `L'État doit s'engager à fond. Rassemblons toutes les technologies disponibles, au pays comme à l'étranger.`,
        d: `Les statistiques des éboulements passés de cette ampleur montrent un taux de survie très faible. Soyons prudents dans l'allocation des ressources.`
      },
      flawWhy: `Laplace a appliqué la moyenne des accidents passés. Il a omis la condition propre à celui-ci : le refuge.`,
      opt: [
        { l: `Confier le sauvetage à l'État`, d: `Le ministre des Mines se rend sur place et confie l'opération aux ingénieurs de la compagnie publique du cuivre, la Codelco. L'État prend les frais à sa charge.`,
          ok: `L'ingénieur de la Codelco André Sougarret a pris le commandement sur place. Le village de tentes des familles a reçu le nom de « Campamento Esperanza » (camp de l'Espoir).`,
          ng: `Le gouvernement s'est avancé, mais la chaîne de commandement est restée confuse les premiers jours.` },
        { l: `Laisser agir la société et l'aider`, d: `La société est responsable de l'accident. Le gouvernement la soutient en retrait.`,
          ok: `La société a fait de gros efforts, mais son manque de technologie et d'argent était flagrant.`,
          ng: `La société a tardé à agir, et la colère des familles a débordé.`,
          tl: `Le sauvetage est laissé à la société minière, et la première réponse est lente` },
        { l: `Avancer prudemment, en vue des corps`, d: `Creuser lentement pour éviter une seconde catastrophe.`,
          ok: `Les travaux se sont déroulés sans accident, mais bien trop lentement. Les familles ont protesté : « Vous les abandonnez ? »`,
          ng: `Sous terre, les mineurs perdaient espoir, les secours n'arrivant jamais.`,
          tl: `Les travaux avancent lentement, comme pour récupérer des corps. Le sauvetage commence très tard` }
      ],
      hist: `Le président Piñera décida que le gouvernement mènerait le sauvetage, et le ministre des Mines Golborne se rendit sur place. L'ingénieur de la Codelco André Sougarret prit le commandement sur le terrain.`,
      lesson: `Les statistiques passées ne sont qu'un point de départ. Une condition propre au cas présent (le refuge) peut les renverser.`,
      histTl: `Le gouvernement mène le sauvetage. Un ingénieur de la Codelco commande sur place`
    },
    {
      clock: `8 août 2010`, title: `Un second éboulement`,
      sit: `Une équipe de secours a tenté de descendre par un puits d'aérage, mais un second éboulement l'a obstrué. La voie par les galeries est perdue. La seule solution est de forer des trous étroits depuis la surface pour trouver les 33 hommes. Mais atteindre un refuge à 700 m de profondeur avec un forage est extrêmement difficile.`,
      rep: [
        { f: `Foreur A`, t: `Plus un forage est profond, plus il dévie de sa cible. À quelques mètres près, il manquera le refuge.` },
        { f: `Plan de la mine`, t: `Les plans qui montrent le refuge sont anciens. Ils ne sont peut-être pas exacts.` },
        { f: `Foreur B`, t: `Mettons toute notre technologie dans un seul trou, et nous toucherons à coup sûr.`, why: `Lors de la vraie recherche, de nombreux trous ont manqué leur cible. Les plans contenaient aussi des erreurs. S'ils avaient misé sur un seul trou, chaque échec aurait coûté des jours.` }
      ],
      inv: `Vous avez vérifié les relevés de forages passés. Dévier de quelques mètres à 700 m est courant. Le plan doit supposer que des trous manqueront.`,
      adv: {
        c: `Partons du principe que certains manqueront, et forons de nombreux trous à la fois.`,
        a: `Oubliez les trous. Rouvrez la galerie. Une fois dégagée, nous pourrons sauver tout le monde d'un coup.`,
        d: `Le foreur B est très confiant. En concentrant nos ressources sur un seul trou, nous les atteindrons au plus vite.`
      },
      flawWhy: `Laplace a traité l'« assurance » du foreur comme une probabilité. Il n'a pas compté le temps perdu si le trou manquait sa cible.`,
      opt: [
        { l: `Forer de nombreux trous à la fois`, d: `Supposer que certains manqueront, et forer de nombreux trous en parallèle.`,
          ok: `Beaucoup de trous ont manqué. Mais le 22 août, l'un d'eux a enfin atteint une galerie près du refuge.`,
          ng: `Les trous ont manqué les uns après les autres, et le désespoir a commencé à gagner les familles. Le forage a pourtant continué.` },
        { l: `Tout miser sur un trou précis`, d: `Donner au meilleur foreur le meilleur matériel et lui faire percer un seul trou.`,
          ok: `Par miracle, l'unique trou a touché au but. La pensée d'un échec vous donne encore des sueurs froides.`,
          ng: `Le trou a manqué le refuge de quelques mètres. Reforer a coûté une semaine.`,
          tl: `La recherche se réduit à un seul trou, qui manque sa cible. Une semaine est perdue` },
        { l: `Reprendre le déblaiement de la galerie`, d: `Si la galerie s'ouvre, tout le monde pourra être sauvé d'un coup.`,
          ok: `Le déblaiement a avancé pas à pas. Mais des roches tombent encore, et le danger est grand.`,
          ng: `Un nouvel éboulement s'est produit pendant le déblaiement, et les travaux ont été abandonnés.`,
          tl: `Le déblaiement de la galerie reprend, mais les éboulements continuent` }
      ],
      hist: `L'équipe de secours fora de nombreux trous de recherche à la fois. La plupart manquèrent, mais le 22 août, une foreuse déboucha dans une galerie. Quand on la remonta, un message à l'encre rouge était attaché au trépan : « Estamos bien en el refugio los 33 » (« Nous allons bien, dans le refuge, les 33 »).`,
      lesson: `Quand l'incertitude est grande, multiplier les essais peut être plus sûr que rendre un seul essai plus précis.`,
      histTl: `Un forage débouche. « Nous allons bien, dans le refuge, les 33 »`
    },
    {
      clock: `22 août 2010`, title: `Premier repas en 17 jours`,
      sit: `Les 33 hommes sont tous confirmés vivants. Le refuge ne contenait que quelques jours de vivres d'urgence. Ils les ont fait durer 17 jours, se partageant quelques cuillerées de thon en boîte à la fois. Leur seul lien avec la surface est un trou d'un peu plus de 10 cm de large. Le ravitaillement peut y descendre dans de longues et fines capsules appelées « palomas » (colombes).`,
      rep: [
        { f: `Équipe médicale`, t: `Donner brusquement beaucoup à manger après un long jeûne peut provoquer un « syndrome de renutrition », parfois mortel.` },
        { f: `Familles`, t: `S'il vous plaît, laissez-les manger à leur faim, le plus tôt possible.` },
        { f: `Groupe proposant son aide`, t: `Envoyez tout de suite beaucoup de nourriture solide, et ils reprendront vite des forces.`, why: `Une alimentation abondante et soudaine après la famine peut bouleverser les électrolytes du sang et provoquer une insuffisance cardiaque et d'autres troubles. L'équipe médicale a repris l'alimentation par étapes.` }
      ],
      inv: `Vous avez aussi demandé l'avis d'experts de la NASA (la NASA a bel et bien apporté un soutien médical et psychologique). Ils sont d'accord : l'alimentation doit reprendre par étapes.`,
      adv: {
        c: `Ils ont tenu 17 jours. Comme le souhaitent les familles, envoyons-leur tout de suite un vrai repas.`,
        a: `Le sauvetage est encore loin. Économisez les vivres et qu'ils se contentent du minimum.`,
        d: `La littérature médicale montre qu'une reprise progressive présente le plus faible risque de complications.`
      },
      flawWhy: `Minerva a fait passer les sentiments des familles et les bonnes intentions en premier. Elle n'a pas vu un danger médical que les bonnes intentions seules ne peuvent voir.`,
      opt: [
        { l: `Reprendre doucement : glucose et eau`, d: `Commencer par des liquides, une solution de glucose et du gel nutritif. Passer aux aliments solides sur plusieurs jours.`,
          ok: `Les mineurs ont commencé à reprendre lentement du poids. Personne n'a eu de complications.`,
          ng: `La récupération a été lente, mais les complications graves ont été évitées.` },
        { l: `Envoyer beaucoup de solide maintenant`, d: `Les récompenser de 17 jours de faim.`,
          ok: `La plupart se sont rétablis, mais quelques-uns sont tombés malades, et l'équipe médicale s'est empressée de limiter leur nourriture.`,
          ng: `Plusieurs hommes sont tombés gravement malades. Les repas soudains en étaient la cause.`,
          tl: `Un afflux soudain de nourriture rend plusieurs hommes gravement malades` },
        { l: `Rations minimales jusqu'au sauvetage`, d: `Les vivres sont limités. Les économiser.`,
          ok: `Les mineurs ont tenu, mais leurs forces tardent à revenir.`,
          ng: `Chez les mineurs affaiblis, la maladie et l'irritation se sont répandues.`,
          tl: `Les vivres sont réduits au minimum, et les mineurs ne reprennent pas de forces` }
      ],
      hist: `L'équipe médicale donna d'abord une solution de glucose et des liquides, puis passa aux aliments solides sur plusieurs jours. Des médecins et des psychologues de la NASA apportèrent leurs conseils. Les palomas acheminaient sous terre des lettres, des médicaments et même de petits appareils vidéo.`,
      lesson: `Les décisions prises par bonté sont les plus susceptibles de faire l'impasse sur la vérification des risques connus des experts.`,
      histTl: `L'alimentation reprend par étapes. La NASA aide sur le plan médical`
    },
    {
      clock: `Fin août 2010`, title: `Trois plans de sauvetage`,
      sit: `Pour remonter les hommes, il faut forer un trou assez large pour une personne. Il y a trois options. Le plan A utilise une foreuse de grand diamètre pour percer tout droit. C'est sûr mais lent. Le plan B élargit un trou de recherche existant avec un marteau fond de trou. Il pourrait être rapide. Le plan C utilise un énorme appareil de forage pétrolier. Il pourrait être le plus rapide, mais il faut du temps pour le monter. Tous coûtent des sommes énormes. Les familles veulent savoir : « Quand sortiront-ils ? »`,
      rep: [
        { f: `Équipe du plan A`, t: `C'est fiable, mais le forage sera terminé au plus tôt en novembre ou en décembre.` },
        { f: `Équipe du plan B`, t: `Si nous heurtons les renforts en acier sous terre, la foreuse pourrait casser.` },
        { f: `Responsable financier`, t: `Mener les trois plans à la fois triple le coût. Un seul plan suffit.`, why: `En réalité, le plan B est arrivé le premier, même après que sa foreuse a cassé en route. S'ils n'avaient choisi qu'un plan, le perdre aurait coûté des semaines ou des mois.` }
      ],
      inv: `Vous avez vérifié sur quoi reposent les estimations de chaque équipe. Chaque plan comporte plusieurs risques d'arrêt en cours de route.`,
      adv: {
        c: `Personne ne sait lequel réussira. Pour le prix de vies humaines, tripler le coût n'est pas trop.`,
        a: `Misez tout sur le plan le plus rapide, et sortez-les ne serait-ce qu'un jour plus tôt.`,
        d: `Pour le meilleur rapport coût-efficacité, concentrons-nous sur le plan A, qui a les plus fortes chances de réussite.`
      },
      flawWhy: `Laplace a fait passer la réduction des coûts en premier. Il n'a pas multiplié le risque de blocage de chaque plan par le temps que ce blocage ferait perdre.`,
      opt: [
        { l: `Miser sur le plan A, le plus sûr`, d: `Limiter les coûts et forer de la manière fiable.`,
          ok: `Le plan A a avancé régulièrement. Mais le sauvetage risque désormais de glisser jusqu'en décembre.`,
          ng: `Même le plan A a rencontré une roche d'une dureté inattendue, ce qui a causé de nouveaux retards.`,
          tl: `Le sauvetage se réduit à un seul plan et glisse jusqu'à la fin de l'année` },
        { l: `Mener les trois plans à la fois`, d: `Le coût triple, mais il suffit qu'un seul réussisse. Dire aux familles avec prudence : « Cela pourrait prendre jusqu'à Noël. »`,
          ok: `La foreuse du plan B a heurté un renfort en acier et s'est brisée à mi-chemin. Réparée, elle a poursuivi et a percé le 9 octobre. C'était plus de deux mois avant la date prudente que vous aviez annoncée.`,
          ng: `Chaque plan a connu des difficultés. Mais comme ils avançaient en parallèle, les travaux ne se sont jamais arrêtés.` },
        { l: `Parier sur le plan C, peut-être rapide`, d: `Tout mettre en œuvre pour les sortir ne serait-ce qu'un jour plus tôt.`,
          ok: `Le plan C a été long à monter, mais une fois le forage lancé, il a été rapide.`,
          ng: `Le montage de l'appareil géant du plan C a pris bien plus de temps que prévu.`,
          tl: `Le pari sur le plan C se retourne. Les retards de montage bloquent le sauvetage` }
      ],
      hist: `Le gouvernement mena les trois plans à la fois. Il annonça d'abord aux familles que le sauvetage « pourrait prendre jusqu'à Noël ». La foreuse du plan B cassa en route, mais elle fut la première à percer, le 9 octobre.`,
      lesson: `Quand l'échec n'est pas permis, préférez les solutions de secours à l'efficacité. Annoncer une prévision prudente est aussi un choix qui protège la confiance.`,
      histTl: `Trois plans en parallèle. Le plan B perce le premier`
    },
    {
      clock: `12 octobre 2010`, title: `Qui remonte en premier ?`,
      sit: `La capsule de sauvetage « Fénix » (Phénix) est prête. Elle mesure environ 53 cm de large. Elle remontera les hommes un par un, chaque trajet prenant plus de dix minutes. D'abord, un secouriste descend. La question est l'ordre dans lequel remonter les 33. Sous terre, le chef d'équipe Luis Urzúa a rationné la nourriture et maintenu l'ordre dans le groupe pendant 69 jours.`,
      rep: [
        { f: `Équipe médicale`, t: `Si quelqu'un se sent mal dans la capsule, nous ne pouvons rien faire. Les premiers devraient être des hommes capables de gérer un incident.` },
        { f: `Équipe technique`, t: `Les premiers trajets sont les plus susceptibles de révéler des problèmes avec la capsule.` },
        { f: `Opinion publique`, t: `Le monde entier suit la retransmission. Beaucoup disent que les plus faibles doivent sortir en premier.`, why: `Les premiers trajets servaient aussi d'essais de la capsule. En cas de problème, un homme affaibli n'aurait pas pu le gérer. L'équipe médicale a décidé que les premiers devaient être robustes et calmes.` }
      ],
      inv: `Vous avez revu la procédure avec l'équipe technique. Si quelque chose tombe en panne lors des premiers trajets, l'essentiel est que l'homme à bord puisse signaler ce qui se passe et y faire face lui-même.`,
      adv: {
        c: `Nous devons sauver les plus faibles en premier. C'est l'ordre naturel et humain.`,
        a: `Les premiers trajets servent aussi d'essais de la capsule. Envoyez d'abord ceux qui sont encore bien mobiles.`,
        d: `En matière d'équité, le tirage au sort est le choix le moins susceptible de susciter des objections.`
      },
      flawWhy: `L'instinct de Minerva paraît juste. Mais elle n'a pas vu le risque technique : les premiers trajets servaient aussi d'essais de la capsule.`,
      opt: [
        { l: `Les solides d'abord, le chef en dernier`, d: `D'abord des hommes en forme, capables de rendre compte clairement. Puis les plus faibles. Urzúa, le chef, remonte en dernier.`,
          ok: `Florencio Ávalos a été le premier à atteindre la surface. Environ 22 heures plus tard, Urzúa, le dernier, a posé le pied à la surface et embrassé le président. Les 33 hommes ont été sauvés.`,
          ng: `Il a fallu régler la capsule en cours de route. Malgré tout, tous ont atteint la surface sains et saufs.` },
        { l: `Remonter les plus faibles d'abord`, d: `Sauver les vies les plus menacées, et les sauver à coup sûr.`,
          ok: `La capsule a fonctionné sans problème, et les plus faibles ont atteint la surface sains et saufs.`,
          ng: `Au premier trajet, la capsule s'est arrêtée à mi-hauteur, et le mineur à bord s'est senti mal.`,
          tl: `Les plus faibles remontent d'abord, et une panne de capsule crée une situation dangereuse` },
        { l: `Tirer au sort`, d: `Utiliser une méthode équitable dont personne ne pourra se plaindre.`,
          ok: `Personne ne s'est plaint de l'ordre. Tous ont atteint la surface.`,
          ng: `Le mineur tiré en premier était souffrant et n'a pas pu gérer un petit incident dans la capsule.`,
          tl: `L'ordre de sauvetage est décidé par tirage au sort` }
      ],
      hist: `Tard dans la nuit du 12 octobre, le secouriste Manuel González descendit le premier. Le premier mineur remonté fut Florencio Ávalos, en forme et calme. Le dernier fut le chef d'équipe Luis Urzúa. Le 13 octobre, les 33 hommes avaient tous été sauvés en environ 22 heures. C'était le 69e jour depuis leur enfermement.`,
      lesson: `Le « bon ordre » ne se décide pas sur les seules valeurs. Il dépend du plus grand risque du moment.`,
      histTl: `Jour 69 : les 33 hommes sont sauvés`
    }
  ]
};

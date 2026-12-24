window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.berlin = {
  title: `Le pont aérien de Berlin`,
  sub: `Nourrir deux millions de personnes par les airs`,
  year: `1948 à 1949`,
  place: `Quartier général du gouvernement militaire américain, Berlin, Allemagne`,
  role: `Gouverneur militaire américain en Allemagne`,
  roleNote: `À la place du général Lucius D. Clay et du général de division William H. Tunner, qui dirigea le pont aérien`,
  meters: [`Vivres à Berlin-Ouest`, `Confiance des Berlinois`, `Marge pour éviter la guerre`],
  intro: [
    `En 1945, l'Allemagne vaincue a été divisée en quatre zones, occupées par les États-Unis, la Grande-Bretagne, la France et l'Union soviétique.`,
    `La capitale, Berlin, se trouvait au cœur de la zone soviétique, et la ville elle-même était partagée entre les quatre puissances. Environ deux millions de personnes vivent à Berlin-Ouest, la partie tenue par les trois puissances occidentales.`,
    `En juin 1948, les puissances occidentales ont introduit une nouvelle monnaie dans leurs zones. Les Soviétiques ont réagi avec fureur.`,
    `Vous êtes le gouverneur militaire américain en Allemagne. On vient de vous apprendre que le train vers Berlin s'est arrêté.`
  ],
  endings: [
    { title: `Le blocus est brisé`, text: `Le blocus a pris fin sans un seul coup de feu. Les jours passés à faire vivre une ville par les airs ont lié étroitement les Berlinois de l'Ouest et l'Occident.` },
    { title: `Une victoire gelée`, text: `Berlin-Ouest a été sauvée. Mais l'hiver de pénurie a été long, et il a laissé de profondes cicatrices dans la population et sa vie.` },
    { title: `Une ville abandonnée`, text: `Vous n'avez pas pu soutenir Berlin-Ouest. Ses habitants ont cessé de croire aux promesses de l'Occident.` }
  ],
  epilogue: `Dans l'histoire, l'Union soviétique leva le blocus le 12 mai 1949. Le pont aérien continua jusqu'à la fin septembre pour constituer des réserves, et environ 2,3 millions de tonnes de ravitaillement furent acheminées au total. Une centaine de personnes, dont des aviateurs américains et britanniques et des ouvriers allemands, moururent dans des accidents liés au pont aérien. En 1949, l'Occident fonda l'Organisation du traité de l'Atlantique nord (OTAN), et l'Allemagne fut divisée en deux États, à l'est et à l'ouest.`,
  turns: [
    {
      clock: `24 juin 1948`,
      title: `Le blocus`,
      sit: `Invoquant des « difficultés techniques », les Soviétiques ont coupé toutes les voies ferrées, les routes et les canaux reliant les zones occidentales à Berlin-Ouest. L'électricité des centrales du secteur soviétique a aussi été coupée. Berlin-Ouest n'a qu'environ un mois de vivres et un mois et demi de charbon. Les voies terrestres fermées, il ne reste que trois couloirs aériens entre les zones occidentales et Berlin. Leur usage est consigné par écrit dans un accord conclu par les quatre puissances après la guerre.`,
      rep: [
        { f: `Forces aériennes américaines en Europe`, t: `Nous avons en Europe une centaine de bimoteurs de transport C-47. Chacun peut emporter environ 3 tonnes.` },
        { f: `Un haut fonctionnaire de Washington`, t: `Nourrir par les airs une ville de deux millions d'habitants est impossible, quel que soit le nombre d'avions réunis. Retirons-nous de Berlin-Ouest tant que nous le pouvons.`, why: `Le pont aérien fit venir de gros transports C-54 et améliora ses méthodes. Au printemps suivant, il acheminait en moyenne environ 8 000 tonnes par jour. Le fonctionnaire avait jugé la limite d'après la seule capacité de départ.` },
        { f: `Municipalité de Berlin-Ouest`, t: `La ville a besoin de plusieurs milliers de tonnes de vivres et de charbon par jour.` }
      ],
      inv: `Vous avez fait refaire les calculs par des experts des transports. Un gros quadrimoteur C-54 peut emporter environ 10 tonnes. Si l'on rassemble des avions du monde entier et qu'on vole jour et nuit, il serait possible d'approcher les besoins de la ville.`,
      adv: {
        c: `Se retirer livre deux millions de personnes aux Soviétiques, et envoyer des chars risque la guerre. Dans les airs, pas d'affrontement, à moins qu'ils n'ouvrent le feu.`,
        a: `Nous avons le droit d'emprunter les routes. Passons en force avec un convoi armé et montrons que le blocus ne sert à rien.`,
        d: `Au regard des besoins de la ville, notre capacité actuelle en couvre moins de 10 % par les airs. Le choix rationnel est de préparer le retrait.`
      },
      flawWhy: `Laplace a introduit le nombre d'avions disponibles aujourd'hui. Il n'a pas envisagé que rassembler des appareils et changer de méthode pouvait multiplier la capacité.`,
      opt: [
        { l: `Préparer le retrait de Berlin-Ouest`, d: `Un pont aérien ne peut pas marcher. Éviter la guerre et retirer personnel et matériel occidentaux.`,
          ok: `Les combats ont été évités. Mais les Berlinois de l'Ouest se sont sentis abandonnés.`,
          ng: `Des rumeurs de retrait se sont répandues, et Berlin-Ouest a sombré dans le chaos. Dans toute l'Europe occidentale, on s'est mis à douter des promesses américaines.`,
          tl: `L'Occident annonce qu'il quittera Berlin-Ouest. Tout Berlin passe sous contrôle soviétique.` },
        { l: `Lancer un pont aérien`, d: `Faire voler aussitôt les avions disponibles. En même temps, rassembler de plus gros appareils du monde entier.`,
          ok: `Le 26 juin, des transports américains ont commencé à voler vers Berlin. La Grande-Bretagne a lancé elle aussi son pont aérien. Le vrombissement des avions au-dessus de Berlin-Ouest n'a plus cessé.`,
          ng: `Le pont aérien a commencé, mais les premiers jours il n'a acheminé qu'une petite partie des besoins de la ville.` },
        { l: `Forcer la route avec un convoi armé`, d: `Envoyer sur la route une colonne de camions protégée par des troupes de combat.`,
          ok: `Le convoi a atteint Berlin. Mais les Soviétiques ont massé des troupes à la limite de la zone et fait savoir que le prochain ne passerait pas.`,
          ng: `Des troupes soviétiques ont barré la route, et le convoi est resté bloqué, les armes braquées de part et d'autre.`,
          tl: `Un convoi armé américain entre en zone soviétique. Il fait face aux troupes soviétiques, et la tension monte en flèche.` }
      ],
      hist: `Clay décida de commencer à ravitailler par les airs. Le 26 juin, des transports américains se mirent à voler vers Berlin, et la Grande-Bretagne lança son propre pont aérien. On raconte que Clay, appelant le général Curtis LeMay de l'armée de l'air, demanda : « Pouvez-vous transporter du charbon ? », et que LeMay répondit : « Nous pouvons transporter n'importe quoi. »`,
      lesson: `Ne jugez pas seulement si vos forces actuelles suffisent. Demandez d'abord s'il existe un moyen de les multiplier.`,
      histTl: `A lancé le pont aérien vers Berlin le 26 juin`
    },
    {
      clock: `Juillet 1948`,
      title: `Des chars ou des ailes ?`,
      sit: `Le pont aérien continue, mais il n'achemine pas encore ce dont la ville a besoin. Clay est convaincu depuis longtemps que si un convoi descendait la route escorté de troupes de combat, les Soviétiques n'interviendraient pas. À Washington, le débat sur cette tentative se poursuit. Une réunion avec le président approche.`,
      rep: [
        { f: `Comité des chefs d'état-major`, t: `Les forces soviétiques autour de l'Allemagne sont bien plus nombreuses que les forces occidentales. En cas d'affrontement au sol, les troupes américaines de Berlin ne tiendront pas.` },
        { f: `Renseignement local`, t: `Les Soviétiques ne tireront jamais sur un convoi. Ils bloqueront seulement un peu la route pour la forme.`, why: `Nul ne savait jusqu'où iraient les Soviétiques. Un convoi arrêté à un pont ou à une route barrés aurait dû choisir entre passer en force et faire demi-tour. Forcer, c'était combattre. Reculer, c'était montrer la faiblesse de l'Occident.` },
        { f: `Armée de l'air`, t: `Si nous faisons venir de gros C-54 du Pacifique et des États-Unis, nous pouvons transporter bien plus. Mais il faudra agrandir les bases et trouver les équipages.` }
      ],
      inv: `Vous avez fait vérifier les mouvements soviétiques. Il y a des unités du génie le long de la route. Elles pourraient fermer un pont en le déclarant « en réparation ». Personne ne peut dire avec certitude si elles ouvriraient le feu.`,
      adv: {
        c: `Une fois le convoi parti, il n'y a plus de retour. Un pont aérien, on peut le poursuivre ou l'arrêter.`,
        a: `Montrez votre force et ils reculeront. Brisez le blocus avec un convoi.`,
        d: `D'après mes estimations, si nous rassemblons des C-54, nous avons de bonnes chances d'approcher le tonnage requis d'ici l'hiver.`
      },
      flawWhy: `Ares a supposé que les Soviétiques ne tireraient pas. Cette supposition n'était qu'un espoir et, si elle était fausse, le prix était la guerre.`,
      opt: [
        { l: `Pousser Washington au convoi armé`, d: `Soutenir que le convoi ne remplace pas le pont aérien. C'est un coup pour briser le blocus de front.`,
          ok: `À la réunion de Washington, le président Truman a rejeté le convoi. Il a plutôt décidé d'envoyer davantage de gros transports C-54 et d'élargir sérieusement le pont aérien.`,
          ng: `Le débat sur le convoi a tendu les relations avec Washington. Malgré tout, l'élargissement du pont aérien a été approuvé.` },
        { l: `Miser sur le pont aérien et de gros avions`, d: `Abandonner l'idée du convoi. Demander à Washington de nombreux C-54 et des bases plus grandes.`,
          ok: `Washington a vite décidé d'envoyer davantage de C-54. Le temps qu'aurait pris le débat a servi à améliorer les bases.`,
          ng: `Des avions supplémentaires ont été approuvés, mais les appareils et les équipages ont mis du temps à arriver.`,
          tl: `Le gouverneur militaire renonce au convoi et demande seulement davantage d'avions.` },
        { l: `Négocier et retirer la nouvelle monnaie`, d: `Supprimer la cause du blocus et obtenir la réouverture des routes.`,
          ok: `Quelques vivres ont commencé à arriver par la terre. Mais les Berlinois de l'Ouest y ont vu un recul de l'Occident sous la pression.`,
          ng: `Le retrait de la monnaie n'a pas satisfait les Soviétiques. Ils ont exigé l'arrêt pur et simple de la création d'un État ouest-allemand.`,
          tl: `L'Occident retire la nouvelle monnaie à Berlin. Les Soviétiques formulent leur prochaine exigence.` }
      ],
      hist: `En juillet, Clay pressa fortement Washington d'envoyer un convoi armé sur la route. Lors d'une réunion fin juillet, le président Truman le rejeta. Il décida plutôt d'envoyer en Europe beaucoup plus de gros transports C-54 et d'élargir sérieusement le pont aérien. La politique consistant à rester à Berlin ne changea pas.`,
      lesson: `Plus le geste est fort, moins il faut présumer de la réaction adverse. Voyez si vous pourriez faire demi-tour au cas où vous vous tromperiez.`,
      histTl: `Le convoi a été rejeté, et le pont aérien élargi avec plus de C-54`
    },
    {
      clock: `13 août 1948`,
      title: `Le vendredi noir`,
      sit: `Fin juillet, le général de division William Tunner est arrivé pour réorganiser le pont aérien. Pendant la guerre, il avait dirigé le pont aérien au-dessus de l'Himalaya, surnommé « la Bosse ». Nous sommes le vendredi 13 août. Des nuages bas et la pluie couvrent l'aéroport de Tempelhof. Un C-54 a dépassé la piste et s'est embrasé, et un autre avion s'est écrasé à l'atterrissage. De nouveaux transports ne cessent d'arriver au-dessus de Berlin et tournent les uns au-dessus des autres à différentes altitudes. Tunner lui-même est à bord de l'un d'eux.`,
      rep: [
        { f: `Contrôle de Tempelhof`, t: `Si nous les gardons en attente, les nuages vont bientôt se dégager. Nous pourrons les faire descendre un par un.`, why: `Le temps ne s'améliora pas vite. Des transports au carburant limité, tournant empilés dans un ciel étroit, ne faisaient qu'accroître le risque de collision en vol.` },
        { f: `Service météo`, t: `Les nuages bas devraient persister un certain temps.` },
        { f: `Un pilote de transport`, t: `Le ciel est encombré. La radio est pleine d'avions qui attendent les instructions du contrôle.` }
      ],
      inv: `Vous avez consulté les derniers bulletins météo. Rien n'indique que les nuages vont se dégager. Les avions en attente n'ont qu'une réserve limitée de carburant.`,
      adv: {
        c: `Il y a eu des accidents. Arrêtons tout le pont aérien tant que la sécurité n'est pas assurée.`,
        a: `Posons le plus d'avions possible. Gardons-les en attente et faisons-les descendre à tour de rôle.`,
        d: `Plus il y a d'avions en attente, plus le risque de collision croît vite. Renvoyez-les tous à leur base et reconstruisez le flux.`
      },
      flawWhy: `Minerva s'est focalisée sur les accidents eux-mêmes. Le vrai danger était un système qui laissait les transports s'empiler par mauvais temps. Arrêter le pont aérien aurait laissé Berlin à court de vivres.`,
      opt: [
        { l: `Les garder en attente et les poser à tour de rôle`, d: `Attendre que les nuages se dégagent, puis les faire atterrir un par un.`,
          ok: `Quelques avions se sont posés, mais le chaos en altitude a continué. L'absence d'accident majeur a tenu de la chance.`,
          ng: `Les quasi-collisions se sont multipliées parmi les avions en attente, et ceux à court de carburant ont dû se dérouter.`,
          tl: `Les transports s'empilent au-dessus de Berlin, et le risque d'accident atteint sa limite.` },
        { l: `Renvoyer les avions et refaire les règles de vol`, d: `Renvoyer à sa base de l'Ouest tout avion qui ne peut atterrir. Désormais, voler à intervalles fixes et ne jamais tenter un second atterrissage. Un avion qui ne peut se poser rentre directement.`,
          ok: `Tunner a renvoyé tous les avions en attente à leur base. Dès lors, les transports ont volé à quelques minutes d'intervalle, à la même vitesse, et se sont posés aux instruments par tous les temps. Pendant le déchargement, les équipages restaient près de leur avion, et des camions leur apportaient des collations.`,
          ng: `Le temps que chacun s'habitue aux nouvelles règles, le tonnage a baissé.` },
        { l: `Suspendre les vols par mauvais temps`, d: `Privilégier la sécurité. Acheminer la cargaison les jours dégagés.`,
          ok: `Les accidents ont diminué. Mais les seuls jours dégagés ne permettaient pas de transporter assez.`,
          ng: `À l'automne, les jours de brouillard se sont enchaînés, et les transports n'ont pas volé pendant des jours.`,
          tl: `Le pont aérien s'arrête par mauvais temps. Le brouillard d'automne réduit fortement les jours de vol.` }
      ],
      hist: `Le 13 août, Tunner renvoya à leur base tous les transports en attente. Il instaura ensuite la règle que chaque avion ne tenterait d'atterrir qu'une fois et rentrerait à sa base s'il n'y parvenait pas. Les transports volèrent en un flux ininterrompu à intervalles fixes et se posèrent aux instruments par tous les temps. Les temps de déchargement furent aussi réduits, et le tonnage monta en flèche.`,
      lesson: `Quand un accident survient, ne pensez pas seulement « arrêter » ou « continuer ». Reconstruisez le système qui crée le danger.`,
      histTl: `A renvoyé les avions en attente et refondu les procédures du pont aérien`
    },
    {
      clock: `Novembre 1948`,
      title: `Du charbon pour l'hiver`,
      sit: `L'hiver approche, et Berlin est de plus en plus souvent plongée dans un épais brouillard. Le tonnage baisse. L'essentiel de la cargaison du pont aérien est du charbon. S'il en manque pour le chauffage, l'électricité et les usines, les gens auront froid et perdront aussi leur emploi. En septembre, l'homme politique de Berlin-Ouest Ernst Reuter a lancé à un rassemblement de centaines de milliers de personnes : « Peuples du monde, regardez cette ville ! » Les Soviétiques pressent les Berlinois de l'Ouest de venir chercher leurs rations dans le secteur est.`,
      rep: [
        { f: `Municipalité de Berlin-Ouest`, t: `Nous construisons un nouvel aérodrome à Tegel. De nombreux citoyens y travaillent à la main, et il devrait bientôt être prêt.` },
        { f: `Annonce soviétique`, t: `De nombreux Berlinois de l'Ouest s'inscrivent pour recevoir des rations à l'Est.`, why: `Seule une petite partie des Berlinois de l'Ouest s'inscrivit pour recevoir des rations à l'Est. La plupart choisirent d'endurer le froid et la maigre nourriture.` },
        { f: `Service de l'électricité`, t: `Si le charbon vient à manquer, nous devrons limiter l'électricité des foyers à quelques heures par jour.` }
      ],
      inv: `Vous avez vérifié auprès des responsables de chaque arrondissement. Seule une petite partie des Berlinois de l'Ouest s'est inscrite pour des rations à l'Est.`,
      adv: {
        c: `Les gens commencent à se tourner vers les rations soviétiques. Ne serait-ce que pour l'hiver, acceptons les conditions soviétiques et rouvrons les routes.`,
        a: `Faites venir plus d'avions et le charbon par les airs, et nous passerons l'hiver. Aucune raison de reculer maintenant.`,
        d: `À la tonne, c'est la nourriture qui maintient le mieux les gens en vie. Réduisez le charbon et donnez la priorité aux vivres.`
      },
      flawWhy: `Laplace n'a comparé que les calories des vivres. Si le charbon s'arrête, l'électricité, l'eau, les égouts et les usines s'arrêtent aussi, et toute la vie de la ville s'effondre.`,
      opt: [
        { l: `Priorité aux vivres, charbon au minimum`, d: `Veiller à ce que personne n'ait faim. Demander aux gens d'endurer le froid.`,
          ok: `Les vivres suffisaient. Mais les coupures de courant se sont multipliées, des usines se sont arrêtées et le chômage a monté.`,
          ng: `Les centrales ont presque manqué de charbon, et même les hôpitaux et le réseau d'eau ont failli s'arrêter.`,
          tl: `Les vols de charbon sont réduits. Le courant manque, et usines et hôpitaux souffrent dans le froid.` },
        { l: `Plus d'avions et le charbon d'abord`, d: `Demander à Washington encore plus de C-54. Réserver l'essentiel de la cargaison au charbon et limiter le courant des foyers à quelques heures par jour. Hâter l'achèvement du nouvel aérodrome.`,
          ok: `Le nouvel aérodrome de Tegel est entré en service. Les foyers n'avaient du courant que quelques heures par jour, mais les gens ont supporté le froid et ont commencé à passer l'hiver.`,
          ng: `Le brouillard a persisté, et le tonnage est resté sous l'objectif. Les gens traversent un hiver sombre et froid.` },
        { l: `Accepter les conditions soviétiques pour l'hiver`, d: `Autoriser la monnaie de la zone soviétique à Berlin-Ouest et obtenir la réouverture des routes.`,
          ok: `Les camions ont recommencé à rouler. Mais l'économie de Berlin-Ouest glisse aux mains des Soviétiques.`,
          ng: `Les routes ne se sont qu'entrouvertes, et les Soviétiques ont sévèrement restreint le trafic. Les gens se sont sentis trahis par l'Occident.`,
          tl: `L'Occident accepte les conditions soviétiques. La monnaie de la zone soviétique se répand à Berlin-Ouest.` }
      ],
      hist: `Tout l'hiver, l'essentiel de la cargaison du pont aérien fut du charbon. Le courant des foyers fut limité à quelques heures par jour, et les gens endurèrent le froid avec peu de chauffage. À Tegel, les citoyens bâtirent à la main un nouvel aérodrome, prêt en environ trois mois. L'administration Truman approuva encore davantage de C-54. Seule une petite partie des Berlinois de l'Ouest s'inscrivit pour des rations à l'Est.`,
      lesson: `Ce qu'il faut soutenir, ce n'est pas chaque chiffre isolé, mais tout le système de la vie quotidienne. Trouvez d'abord l'élément dont l'arrêt entraîne tout le reste.`,
      histTl: `A donné la priorité au charbon et bâti un aérodrome à Tegel`
    },
    {
      clock: `Avril 1949`,
      title: `La fin du blocus`,
      sit: `Au printemps, le pont aérien achemine en moyenne environ 8 000 tonnes par jour. Le 16 avril, il a fait passer environ 13 000 tonnes en une seule journée. L'Occident maintient aussi un contre-blocus qui arrête les marchandises destinées à la zone soviétique. Aux Nations unies, le représentant soviétique commence à laisser entendre que le blocus pourrait être levé. Certains pensent que les Soviétiques exigeront l'abandon du projet occidental d'État ouest-allemand.`,
      rep: [
        { f: `Département d'État`, t: `Il semble qu'en échange de la levée du blocus, les Soviétiques demandent seulement une réunion des quatre ministres des Affaires étrangères.` },
        { f: `Un haut fonctionnaire de Washington`, t: `Les Soviétiques ne lèveront jamais le blocus si nous n'arrêtons pas la fondation d'un État ouest-allemand.`, why: `Finalement, les Soviétiques levèrent le blocus sans que la fondation de l'Allemagne de l'Ouest soit arrêtée. L'accord prévoyait que les deux camps lèveraient leurs blocus et que les ministres des Affaires étrangères se réuniraient.` },
        { f: `Armée de l'air`, t: `Même si le blocus est levé, rien ne garantit que les voies terrestres fonctionneront normalement tout de suite.` }
      ],
      inv: `Vous avez fait sonder les Soviétiques par la voie diplomatique. Leur représentant ne semble pas faire de l'arrêt de l'État ouest-allemand une condition de la levée du blocus.`,
      adv: {
        c: `Écarter le risque de guerre passe avant tout. Retardez l'État ouest-allemand s'il le faut, et assurez-vous que le blocus prenne fin.`,
        a: `Le pont aérien est en train de gagner. Inutile de négocier. Attendez simplement que le blocus s'effondre.`,
        d: `On perd peu à négocier. Mais au cas où les routes se refermeraient, mieux vaut poursuivre le pont aérien quelque temps.`
      },
      flawWhy: `Minerva s'est fiée au rapport selon lequel « il n'y aura pas de levée sans abandon de l'État ». En fait, le blocus prit fin avec une concession bien moindre.`,
      opt: [
        { l: `Retarder l'État ouest-allemand`, d: `Faire au besoin une grosse concession, mais être sûr de mettre fin au blocus.`,
          ok: `Le blocus a été levé. Mais les Allemands de l'Ouest y ont vu un recul de l'Occident sous la pression.`,
          ng: `Voyant la concession, les Soviétiques ont formulé une autre exigence. Les pourparlers ont traîné.`,
          tl: `L'Occident retarde l'État ouest-allemand. Les Soviétiques en demandent plus, et les pourparlers traînent.` },
        { l: `Accepter la réunion et garder le pont aérien`, d: `Convenir que les deux camps lèvent leurs blocus et que les quatre ministres des Affaires étrangères se réunissent. Continuer à stocker par les airs tant que les voies terrestres ne fonctionnent pas clairement.`,
          ok: `Juste après minuit le 12 mai, le blocus a été levé. Quand les premiers véhicules pour Berlin ont franchi le poste de contrôle, la foule a acclamé. Le pont aérien a continué jusqu'à la fin septembre pour constituer des réserves.`,
          ng: `Le blocus a été levé, mais les Soviétiques ont ralenti la circulation par des tracasseries. Poursuivre le pont aérien a payé.` },
        { l: `Refuser de négocier et attendre l'effondrement`, d: `Le pont aérien fonctionne assez bien. Inutile de faire un pas vers eux.`,
          ok: `Le pont aérien a continué. Mais plus personne ne pouvait dire quand le blocus finirait.`,
          ng: `Ne voulant pas perdre la face, les Soviétiques ont durci leur position. Le blocus s'est encore éternisé.`,
          tl: `L'Occident refuse de négocier. Le blocus et le pont aérien se prolongent encore.` }
      ],
      hist: `Début mai 1949, les États-Unis et l'Union soviétique convinrent de mettre fin au blocus. Le 12 mai, les Soviétiques levèrent le blocus, et l'Occident son contre-blocus. L'accord prévoyait la fin des deux blocus et une réunion des quatre ministres des Affaires étrangères. La fondation de l'Allemagne de l'Ouest ne fut pas arrêtée, et fin mai la Loi fondamentale de la République fédérale d'Allemagne fut proclamée. Le pont aérien continua jusqu'à la fin septembre pour constituer des réserves. Clay quitta ses fonctions de gouverneur militaire peu après la fin du blocus.`,
      lesson: `Quand la victoire est en vue, c'est le moment d'offrir à l'adversaire une sortie acceptable. Mais ne vous fiez pas entièrement à l'accord. Restez sur vos gardes.`,
      histTl: `Le blocus a été levé le 12 mai`
    }
  ]
};

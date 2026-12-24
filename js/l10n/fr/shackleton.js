window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.shackleton = {
  title: "L'Endurance",
  sub: "Ramenez les 28 hommes vivants",
  year: "1915–1916",
  place: "Mer de Weddell, Antarctique",
  role: "Chef de l'expédition",
  roleNote: "À la place d'Ernest Shackleton",
  meters: ["Moral de l'équipe", "Vivres et matériel", "Forces physiques"],
  intro: [
    "En août 1914, l'Expédition impériale transantarctique, dirigée par Ernest Shackleton, a quitté la Grande-Bretagne.",
    "L'objectif : la première traversée du continent antarctique.",
    "Mais avant d'atteindre la terre, le navire de l'expédition, l'Endurance, a été pris dans la banquise de la mer de Weddell.",
    "Vous êtes le chef de 28 hommes. Aucun contact avec le monde extérieur. Personne ne viendra vous aider."
  ],
  endings: [
    { title: "Tous les hommes rentrés", text: "Les 28 hommes sont rentrés. Aucun n'a été perdu. L'objectif n'a pas été atteint, mais vous avez accompli votre devoir de chef." },
    { title: "Rentrés, mais à quel prix", text: "Beaucoup d'hommes sont rentrés vivants. Mais vous avez laissé dans ce pays de glace une perte irréparable." },
    { title: "Silence blanc", text: "Quand le navire de secours est enfin arrivé, il ne restait presque plus personne sur l'île." }
  ],
  epilogue: "Dans l'histoire, les 28 hommes de l'équipage de l'Endurance rentrèrent tous vivants. Aucun ne fut perdu. La traversée du continent n'eut jamais lieu, mais Shackleton reste cité comme un modèle de commandement dans des conditions extrêmes. De l'autre côté du continent, cependant, trois hommes du groupe de la mer de Ross, qui installaient des dépôts de vivres, perdirent la vie.",
  turns: [
    {
      clock: "27 octobre 1915",
      title: "Abandonner le navire ?",
      sit: "L'Endurance est prisonnière de la banquise de la mer de Weddell depuis neuf mois. La pression des glaces broie la coque, et l'eau a fini par entrer. Il y a 28 hommes. La terre la plus proche est à des centaines de kilomètres. Il n'y a aucun moyen de contacter le monde extérieur.",
      rep: [
        { f: "Capitaine Frank Worsley", t: "La quille est tordue, et l'eau ne cesse d'entrer à l'arrière. Les pompes ne suffisent plus." },
        { f: "Un membre d'équipage", t: "Si nous étayons les cloisons, le navire tiendra encore un peu.", why: "Le navire était broyé par la pression des glaces. Environ un mois plus tard, le 21 novembre, l'Endurance sombra complètement." },
        { f: "Météorologue", t: "Le printemps est là et la banquise commence à se rompre. Mais la glace brisée presse encore plus fort sur le navire." }
      ],
      inv: "Vous inspectez le navire avec le capitaine Worsley. La coque est tordue par les glaces. Aucun étayage ne suffira.",
      adv: {
        c: "Le navire ne tiendra pas. Partons tant que nous pouvons encore débarquer les vivres et les canots.",
        a: "Attendre sur la glace n'amènera aucun secours. Mettons-nous en marche vers la terre dès maintenant.",
        d: "Le navire offre de la chaleur et une réserve de vivres. C'est à bord que la durée de survie est la plus longue."
      },
      flawWhy: "Laplace a calculé la durée de survie en supposant que le navire resterait tel quel. Le temps restant avant son naufrage manquait dans le modèle.",
      opt: [
        { l: "Abandonner le navire et camper sur la glace", d: "Sortir les trois canots, les vivres et les tentes, et installer un camp sur la banquise.", ok: "Les hommes ont débarqué le matériel vite et bien. Shackleton leur aurait dit : « Le navire et les réserves sont perdus, alors maintenant nous rentrons à la maison. »", ng: "Le matériel a été sorti à temps. Mais les hommes sont abattus d'avoir perdu le navire qui était leur foyer." },
        { l: "Rester à bord, étayer et pomper", d: "Le navire flotte encore. Tenir aussi longtemps que possible.", ok: "Le navire a tenu quelque temps, mais quelques jours plus tard il a fallu fuir. Peu de vivres ont été sauvés.", ng: "Dans la nuit, la coque a cédé d'un coup, et les hommes ont fui sur la glace en laissant la plupart des vivres.", tl: "Reste trop longtemps à bord et s'enfuit après avoir perdu la plupart des vivres" },
        { l: "Partir aussitôt vers la terre par la glace", d: "Charger les canots sur des traîneaux et marcher vers la terre la plus proche.", ok: "La marche a commencé, mais un chaos de glaces comprimées barrait la route. En trois jours, ils n'ont parcouru que quelques kilomètres.", ng: "Haler les lourds canots a épuisé les hommes en quelques jours. Leurs forces sont gravement entamées.", tl: "Impose une marche sur la glace vers la terre et épuise les hommes" }
      ],
      hist: "Shackleton abandonna le navire le 27 octobre et établit un camp sur la glace. L'Endurance sombra le 21 novembre. Il tenta aussi une marche vers la terre, mais y renonça quand les glaces comprimées lui barrèrent la route.",
      lesson: "Vérifiez si votre raison de croire que « tout va encore bien » ne repose que sur l'idée que rien ne changera.",
      histTl: "Abandonne le navire et installe un camp sur la glace"
    },
    {
      clock: "30 octobre 1915",
      title: "Que faut-il emporter ?",
      sit: "Pour se déplacer avec les canots sur des traîneaux, la charge doit être réduite au strict minimum. Vivres, tentes, ustensiles de cuisine, canots. Les affaires personnelles des hommes pèsent aussi.",
      rep: [
        { f: "Commandant en second Frank Wild", t: "Les affaires personnelles des hommes totalisent plusieurs centaines de kilos." },
        { f: "Docteur Macklin", t: "Si la dérive s'éternise, un moral brisé sera plus dangereux que n'importe quelle blessure." },
        { f: "Un membre d'équipage", t: "Aucun superflu ne gardera quelqu'un en vie. Jetons tout.", why: "Dans des conditions extrêmes, le moral était directement lié à la survie. Shackleton fit garder le banjo comme un « médicament moral vital »." }
      ],
      inv: "Vous en discutez avec le médecin. Selon lui, quand la monotonie et le désespoir s'installent, l'insomnie et les querelles se propagent facilement.",
      adv: {
        c: "Réduisez le poids, mais ne supprimez pas ce qui soude les hommes.",
        a: "Faites une seule exception et la discipline s'effondrera. La même règle pour tous.",
        d: "Le poids optimal des objets qui n'aident pas à survivre est de zéro."
      },
      flawWhy: "Laplace ne comptait comme « utile à la survie » que les nécessités physiques. Il a laissé de côté le moral, une ressource invisible.",
      opt: [
        { l: "Limiter à 2 livres, avec des exceptions", d: "Le chef jette d'abord ses propres pièces d'or. Mais le banjo de Hussey est emporté comme « remède moral ».", ok: "Shackleton a été le premier à jeter ses pièces d'or dans la neige. Les hommes ont suivi son exemple. Le soir, le son du banjo résonnait dans le camp.", ng: "Quelques-uns ont grommelé, mais en voyant le chef jeter ses propres affaires, la plupart des hommes ont suivi." },
        { l: "Laisser chacun décider", d: "Faire confiance aux hommes en tant qu'adultes.", ok: "Il y a eu plus d'affaires personnelles, mais peu de plaintes. La charge est lourde.", ng: "Un sentiment d'injustice a grandi entre ceux qui avaient beaucoup d'affaires et ceux qui en avaient peu, et des disputes ont éclaté.", tl: "Laisse chacun faire son paquetage et subit une lourde charge et des rancœurs" },
        { l: "Le strict minimum, aucun superflu", d: "Aucune exception. Être strict sur l'équité et sur le poids.", ok: "La charge s'est allégée. Mais les longues nuits au camp sont devenues silencieuses, et les hommes parlaient de moins en moins.", ng: "Sans rien pour se distraire, les hommes sont devenus plus irritables et se sont querellés davantage.", tl: "Interdit tout superflu. Le moral sombre pendant la longue dérive" }
      ],
      hist: "Shackleton limita les affaires personnelles à environ 2 livres (environ 900 g), et jeta ses propres pièces d'or et des pages d'une bible pour donner l'exemple. Mais il fit emporter le banjo du météorologue Leonard Hussey comme un « médicament moral vital ».",
      lesson: "Au moment de décider, inscrivez les ressources invisibles comme le moral et la confiance dans les mêmes comptes que les visibles.",
      histTl: "Limite les affaires à environ 2 livres. Le banjo fait exception"
    },
    {
      clock: "9 avril 1916",
      title: "La banquise se disloque",
      sit: "La dérive dure depuis cinq mois. La glace sous le camp commence à se briser. L'heure est venue de prendre la mer dans les trois canots : le James Caird, le Dudley Docker et le Stancomb Wills. Vous devez choisir vers quelle île vous diriger.",
      rep: [
        { f: "Capitaine Frank Worsley", t: "Vu les courants et les vents, l'île de l'Éléphant, au nord, est la plus facile à atteindre. Mais elle est déserte, et les navires de secours n'y passent presque jamais." },
        { f: "Commandant en second Frank Wild", t: "L'île de la Déception, à l'ouest, abrite peut-être une cabane et des vivres pour les baleiniers de passage. Mais elle est loin." },
        { f: "Un membre d'équipage", t: "Sur la glace, au moins, nous ne coulerons pas. Prendre la mer est plus dangereux.", why: "La glace sous leurs pieds se brisait en morceaux de plus en plus petits. Y rester, c'était finir tôt ou tard à la mer." }
      ],
      inv: "Vous mesurez à nouveau les courants avec Worsley. Le courant vers l'ouest est faible. Atteindre l'île de la Déception sera très difficile.",
      adv: {
        c: "Allons vers une terre que nous pouvons atteindre à coup sûr. Nous penserons au secours ensuite.",
        a: "Atteindre une île déserte ne nous sauvera pas. Misons sur l'île de la Déception, où il y a peut-être des vivres.",
        d: "En tenant compte des chances de secours, l'île de la Déception, où passent des baleiniers, a l'espérance la plus élevée."
      },
      flawWhy: "Laplace n'a comparé que les chances de secours si les canots arrivaient. Il ne les a pas multipliées par le risque que les hommes lâchent avant d'y parvenir.",
      opt: [
        { l: "Gagner l'île de l'Éléphant, toute proche", d: "D'abord toucher terre à coup sûr. Préparer le secours à partir de là.", ok: "Après sept jours en mer, le groupe a débarqué sur l'île de l'Éléphant. C'était la première terre ferme depuis 497 jours.", ng: "Beaucoup d'hommes ont eu des gelures pendant la traversée glaciale. Tous ont néanmoins débarqué sur l'île de l'Éléphant." },
        { l: "Gagner la lointaine île de la Déception", d: "Miser sur les vivres et les chances de secours.", ok: "Après une traversée éprouvante, ils ont atteint l'île. Mais la cabane ne contenait pas grand-chose.", ng: "Le courant les a repoussés, et les canots ont erré des jours sur une mer démontée. Les hommes sont à bout.", tl: "Met le cap sur l'île de la Déception mais est repoussé par le courant" },
        { l: "Rester sur la glace", d: "Attendre sur la glace une meilleure occasion plutôt que de prendre la mer.", ok: "La glace a tenu un temps, mais il a finalement fallu prendre la mer.", ng: "Dans la nuit, la glace s'est fendue, et des hommes ont failli tomber à la mer avec leur tente.", tl: "Reste sur la glace et en réchappe de justesse quand elle se brise" }
      ],
      hist: "Le groupe embarqua dans les canots le 9 avril. Après sept jours en mer, il débarqua sur l'île de l'Éléphant le 15 avril. C'était la première fois en 497 jours que les hommes foulaient la terre ferme.",
      lesson: "Ne comparez pas seulement les chances du meilleur résultat. Multipliez-les par le risque d'échouer avant d'y arriver.",
      histTl: "Débarque sur l'île de l'Éléphant. Première terre depuis 497 jours"
    },
    {
      clock: "24 avril 1916",
      title: "Choisir les six",
      sit: "Aucun secours ne viendra à l'île de l'Éléphant. À environ 1 300 km, la Géorgie du Sud compte une station baleinière. La seule solution est de traverser la mer la plus rude du monde à bord du James Caird, un canot d'environ 7 m. Vous pouvez emmener cinq hommes. La vie des 22 qui resteront dépend aussi de votre choix.",
      rep: [
        { f: "Commandant en second Frank Wild", t: "Je prendrai en charge les hommes qui restent." },
        { f: "Capitaine Frank Worsley", t: "Je suis le seul à savoir naviguer aux étoiles." },
        { f: "Un membre d'équipage", t: "McNish, le charpentier, a un jour défié les ordres du patron. Il ne devrait pas partir.", why: "McNish était un charpentier habile, indispensable pour réaménager le canot. On pense que Shackleton voulait garder les mécontents sous ses yeux pour éviter des troubles parmi ceux qui restaient." }
      ],
      inv: "Vous observez les hommes qui resteront sur l'île. Si les râleurs restent ensemble, Wild aura sans doute du mal à maintenir l'ordre.",
      adv: {
        c: "Si vous restez, les 22 hommes de l'île se sentiront en sécurité. Confiez la traversée à Worsley, l'expert.",
        a: "La traversée sera brutale. N'emmenez que des hommes solides qui obéissent.",
        d: "La combinaison qui maximise à la fois les chances de la traversée et la stabilité de ceux qui restent consiste à emmener les mécontents."
      },
      flawWhy: "Minerva s'est concentrée sur la tranquillité des 22 hommes de l'île. Mais elle a minimisé le risque que le chef reste à l'écart de la traversée la plus dangereuse, celle qui exigeait la volonté la plus forte.",
      opt: [
        { l: "Emmener les experts et les râleurs", d: "Worsley le navigateur, le fidèle Tom Crean, le charpentier McNish, Vincent et McCarthy. Garder les mécontents sous les yeux.", ok: "McNish a ponté le canot et l'a réaménagé pour affronter la grosse mer. Sur l'île, les 22 sont restés disciplinés sous les ordres de Wild.", ng: "La traversée a été d'une brutalité indicible. Même ainsi, ceux qui râlaient ont travaillé aussi dur que les autres." },
        { l: "Ne choisir que des hommes dociles", d: "Sur une traversée dangereuse, la facilité à commander compte avant tout.", ok: "La traversée a bien commencé. Mais les mécontents restés sur l'île empoisonnent l'ambiance du groupe.", ng: "Le canot n'a pas été bien réaménagé, et ils ont lutté contre des voies d'eau incessantes. Sur l'île, des querelles ont éclaté.", tl: "Part avec les seuls dociles. La discorde gagne ceux restés sur l'île" },
        { l: "Rester et confier la traversée", d: "La présence du chef sera le meilleur soutien des 22 hommes.", ok: "Worsley a guidé le canot brillamment. Mais pour organiser un secours, il fallait la force de persuasion du chef.", ng: "L'équipage du canot a hésité à chaque décision difficile et a choisi le mauvais point de débarquement.", tl: "Le chef reste sur l'île et confie la traversée à ses hommes" }
      ],
      hist: "Shackleton fit lui-même la traversée. Avec lui partirent Worsley, Crean, McNish, Vincent et McCarthy. Emmener McNish et Vincent, qui avaient manifesté leur mécontentement, aurait en partie visé à éviter la discorde sur l'île. Sur l'île, Wild garda les 22 hommes unis.",
      lesson: "Quand vous choisissez des personnes, regardez au-delà des compétences. Demandez-vous ce que deviendra le groupe resté sans elles.",
      histTl: "Le James Caird prend la mer. Six hommes, environ 1 300 km à parcourir"
    },
    {
      clock: "10 mai 1916",
      title: "Le mauvais côté de l'île",
      sit: "Après 16 jours de mer, ils ont atteint la Géorgie du Sud. Mais ils ont débarqué dans la baie du Roi-Haakon, sur la côte sud, à l'opposé de la côte nord où se trouvent les stations baleinières. Le canot est abîmé, et deux hommes sont trop faibles pour bouger. Entre eux et la station baleinière de Stromness se dressent des glaciers et des montagnes que personne n'a jamais franchis.",
      rep: [
        { f: "Capitaine Frank Worsley", t: "Contourner l'île par la mer représente environ 240 km. Ce canot ne le peut plus." },
        { f: "Carte", t: "L'intérieur de l'île est presque vierge sur la carte." },
        { f: "Un membre d'équipage", t: "Des baleiniers doivent bien venir dans cette baie. Si nous attendons, ils nous trouveront.", why: "La côte sud était en dehors des routes des baleiniers. L'hiver arrivait, et il n'y avait presque aucune chance d'être découvert en attendant." }
      ],
      inv: "Vous explorez les abords de la baie. Aucun signe de présence humaine, aucune trace du passage de baleiniers.",
      adv: {
        c: "Affronter des montagnes inconnues dans cet état d'épuisement est téméraire. Reprenons des forces et attendons les secours.",
        a: "Ceux qui peuvent marcher devront franchir les montagnes. Il n'y a pas d'autre voie.",
        d: "La probabilité de franchir des montagnes inconnues ne peut être estimée. La route maritime, connue, présente un risque calculable."
      },
      flawWhy: "Laplace a confondu « un risque que l'on peut calculer » avec « un petit risque ». Faire 240 km autour de l'île sur une mer agitée avec un canot abîmé se calculait, mais c'était extrêmement dangereux.",
      opt: [
        { l: "Franchir les montagnes à trois", d: "Vous, Worsley et Crean partez avec le strict minimum. Les hommes affaiblis restent dans la baie.", ok: "Après 36 heures de marche, ils ont entendu le sifflet à vapeur de la station baleinière de Stromness. Les trois hommes ont atteint la station.", ng: "En chemin, pour redescendre avant la nuit, les trois hommes se sont assis sur un cordage enroulé et ont glissé sur une pente. Couverts de coups, ils ont atteint la station." },
        { l: "Contourner l'île à la voile", d: "Rafistoler le canot abîmé et gagner la station baleinière par la mer.", ok: "Par miracle, le temps s'est maintenu, et ils ont atteint la station en quelques jours.", ng: "Une tempête a éclaté dès qu'ils ont gagné le large, et ils ont dû regagner la baie.", tl: "Tente de contourner l'île avec le canot abîmé et est arrêté par une tempête" },
        { l: "Attendre les secours dans la baie", d: "Se reposer et reprendre des forces en attendant qu'un navire passe.", ok: "Quelques semaines plus tard, un navire de passage les a trouvés. Mais les 22 hommes de l'île de l'Éléphant ont dû attendre tout l'hiver.", ng: "Aucun navire n'est venu. L'hiver se referme, et les vivres s'épuisent.", tl: "Continue d'attendre les secours dans la baie. L'hiver se referme" }
      ],
      hist: "Le 19 mai, Shackleton, Worsley et Crean partirent franchir les montagnes. Ils marchèrent 36 heures et atteignirent la station baleinière de Stromness le 20 mai. La banquise bloqua le secours des 22 hommes de l'île de l'Éléphant, et seule la quatrième tentative réussit. Le 30 août 1916, le Yelcho de la marine chilienne les ramena tous.",
      lesson: "Rester sur place est aussi un choix. Mesurez les chances de l'attente et celles de l'action avec la même règle.",
      histTl: "Le Yelcho sauve les 22 de l'île de l'Éléphant. Tous rentrent vivants"
    }
  ]
};

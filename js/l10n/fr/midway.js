window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.midway = {
  title: "La bataille de Midway",
  sub: "Le matin décisif",
  year: "Juin 1942",
  place: "Pacifique Nord, passerelle du porte-avions Akagi",
  role: "Commandant de la 1re flotte aérienne",
  roleNote: "À la place du vice-amiral Chuichi Nagumo",
  meters: ["Puissance aéronavale", "Objectifs de la mission", "Connaissance de l'ennemi"],
  intro: [
    "Juin 1942. Six mois après Pearl Harbor, la Marine impériale japonaise a l'avantage dans le Pacifique.",
    "La Flotte combinée a dressé un plan pour s'emparer de l'atoll de Midway. Le but est d'attirer les porte-avions américains et de les détruire.",
    "Le Kido Butai, force de frappe de quatre porte-avions, doit frapper la base de l'île et aussi tout porte-avions américain qui se montrerait. Il porte deux objectifs à la fois.",
    "Vous commandez la 1re flotte aérienne. Vous êtes sur la passerelle du navire amiral Akagi. Toutes les heures sont locales."
  ],
  endings: [
    { title: "Des forces préservées", text: "Les objectifs de la mission n'ont pas été atteints. Mais vous avez ramené la plupart des porte-avions et des équipages aguerris. La guerre continue." },
    { title: "Un match nul coûteux", text: "Vous avez subi de lourdes pertes, mais vous avez aussi durement frappé les Américains. Les vétérans perdus seront pourtant difficiles à remplacer." },
    { title: "La force aéronavale détruite", text: "La force de porte-avions a subi un coup écrasant. À partir de ce jour, le cours de la guerre du Pacifique commence à tourner." }
  ],
  epilogue: "Dans l'histoire, la marine japonaise perdit quatre porte-avions (Akagi, Kaga, Soryu, Hiryu), un croiseur lourd et de nombreux aviateurs et mécaniciens aguerris. Les Américains perdirent le porte-avions Yorktown et un destroyer. Après cette bataille, l'initiative dans la guerre du Pacifique passa aux États-Unis.",
  turns: [
    {
      clock: "4 juin, 4 h 30",
      title: "Le filet de reconnaissance",
      sit: "Vous commandez quatre porte-avions (Akagi, Kaga, Hiryu, Soryu) pour l'attaque de Midway. La première vague, de 108 appareils, commence à décoller. L'état-major de la Flotte combinée estime qu'il n'y a pas de porte-avions américains près de Midway. Le plan est d'envoyer un avion de reconnaissance sur chacune des sept lignes de recherche. Mais l'hydravion n° 4 du croiseur lourd Tone est retardé par une catapulte défaillante.",
      rep: [
        { f: "État-major de la Flotte combinée", t: "La force aéronavale américaine est près de Pearl Harbor et devrait appareiller après l'attaque de Midway.", why: "Les Américains avaient percé le code naval japonais, le JN-25, et connaissaient les grandes lignes du plan. Trois porte-avions américains (Enterprise, Hornet, Yorktown) étaient déjà en embuscade au nord-est de Midway." },
        { f: "Officier d'état-major aviation", t: "Chaque avion consacré à la reconnaissance, c'est un de moins pour l'attaque de Midway." },
        { f: "Croiseur lourd Tone", t: "Hydravion n° 4 retardé d'environ 30 minutes par une panne de catapulte." }
      ],
      inv: "Vous faites vérifier le trafic radio ennemi. Il est plus dense que d'habitude autour de Midway et au nord-est.",
      adv: {
        c: "Le filet de recherche est trop lâche. Même au prix d'un peu de puissance de frappe, assurons-nous qu'il n'y a pas de porte-avions ennemis.",
        a: "L'état-major dit qu'il n'y a pas de porte-avions ennemis. Mettons tout dans l'attaque.",
        d: "Le plan établi est optimisé à partir des opérations passées. Le coût de la confusion créée en le modifiant est plus élevé."
      },
      flawWhy: "Ares a traité la conviction de l'état-major qu'« il n'y a pas de porte-avions ennemis » comme un fait confirmé.",
      opt: [
        { l: "Lancer sept avions comme prévu", d: "Un avion par ligne de recherche. Attendre que le n° 4 du Tone parte avec son retard.", ok: "Les avions de reconnaissance sont partis sur leurs lignes. Le filet est lâche, mais votre puissance de frappe est intacte.", ng: "Le filet de recherche était lâche, et le secteur confié au n° 4 du Tone, retardé, est resté vide." },
        { l: "Envoyer deux vagues décalées", d: "Prélever quelques appareils sur la force de frappe et lancer plus tard une seconde vague de reconnaissance. Confirmer l'absence de porte-avions ennemis.", ok: "La seconde vague a repéré tôt des signes d'une flotte américaine au nord-est.", ng: "Le filet était plus serré, mais d'épais nuages ont retardé tout repérage. Vous avez tout de même délimité où l'ennemi n'était pas.", tl: "Une recherche en deux temps trouve tôt la flotte américaine" },
        { l: "Réduire la recherche, renforcer la frappe", d: "Supposer qu'il n'y a pas de porte-avions ennemis et tout jeter sur Midway.", ok: "Le coup porté à la base de Midway a été plus lourd. Mais la mer autour de vous n'est pas surveillée.", ng: "Des avions d'attaque américains ont surgi par le trou dans la recherche.", tl: "Une recherche réduite retarde beaucoup la découverte de la flotte américaine" }
      ],
      hist: "Nagumo lança sept avions de reconnaissance comme prévu. Le n° 4 du Tone décolla avec environ 30 minutes de retard. La force aéronavale américaine se trouvait dans son secteur.",
      lesson: "Si vous bâtissez un plan sur l'idée que « l'ennemi ne devrait pas être là », prévoyez le moyen de savoir d'abord si cette idée est fausse.",
      histTl: "Sept avions de reconnaissance lancés. Le n° 4 du Tone a environ 30 minutes de retard"
    },
    {
      clock: "4 juin, 7 h 00",
      title: "Seconde attaque nécessaire",
      sit: "Le lieutenant de vaisseau Joichi Tomonaga, chef du raid sur Midway, a signalé : « Seconde attaque nécessaire. » Les pistes de l'île sont encore utilisables. Des avions américains de l'île ne cessent d'attaquer. Sur vos ponts, des appareils armés de torpilles et de bombes perforantes attendent au cas où des porte-avions ennemis apparaîtraient.",
      rep: [
        { f: "LV Tomonaga, chef du raid", t: "« Seconde attaque nécessaire. »" },
        { f: "Vigies", t: "Des avions torpilleurs et des bombardiers américains de Midway attaquent la flotte à répétition. Aucun coup au but pour l'instant." },
        { f: "Avions de reconnaissance", t: "« Aucun ennemi aperçu sur aucune ligne de recherche jusqu'ici. »", why: "« Pas aperçu » ne veut pas dire « pas là ». À ce moment, le n° 4 du Tone, parti en retard, n'avait pas encore atteint l'extrémité de son secteur." }
      ],
      inv: "Vous vérifiez la position de chaque avion de reconnaissance. Le n° 4 du Tone n'a pas encore atteint le bout de sa ligne. Le nord-est n'a tout simplement pas encore été observé.",
      adv: {
        c: "Ne retirez pas l'armement antinavire avant la fin de la recherche. C'est notre atout si des porte-avions ennemis apparaissent.",
        a: "Les attaques ne cesseront pas tant que la base de l'île ne sera pas achevée. Réarmez maintenant et lancez un second raid.",
        d: "Quand l'incertitude est grande, diviser la force est le choix raisonnable en espérance de gain."
      },
      flawWhy: "Laplace a appliqué la règle générale selon laquelle « diviser réduit le risque ». Mais dans la guerre aéronavale, une frappe de moitié ne porte un coup décisif à aucune des deux cibles.",
      opt: [
        { l: "Réarmer la réserve en bombes terrestres", d: "Donner la priorité à un second raid sur la base de Midway. Le réarmement prendra plus d'une heure.", ok: "Le réarmement a commencé dans les hangars. Sous le pont, des bombes et des torpilles sont partout.", ng: "À mesure que le travail avançait, la confusion a commencé à se répandre dans les navires." },
        { l: "Garder l'armement antinavire", d: "Rester en garde contre les porte-avions ennemis jusqu'aux résultats de la recherche.", ok: "Quand la nouvelle d'une flotte ennemie est arrivée, la force de frappe était prête à décoller aussitôt.", ng: "Les attaques venues de l'île ont continué, mais votre force de frappe antinavire est toujours disponible.", tl: "Armement antinavire conservé. Prêt à riposter dès que les porte-avions sont repérés" },
        { l: "N'en réarmer que la moitié", d: "Se préparer à moitié pour chaque éventualité.", ok: "Vous vous êtes préparé aux deux, mais chaque groupe d'attaque était trop petit pour compter.", ng: "Dans la confusion des travaux, aucun des deux groupes n'a pu décoller pendant longtemps.", tl: "La force est coupée en deux, et aucune frappe n'est assez puissante" }
      ],
      hist: "Vers 7 h 15, Nagumo ordonna de réarmer les avions d'attaque en réserve avec des bombes terrestres.",
      lesson: "Distinguez « pas trouvé » de « pas là ». Sachez toujours quelles zones vous n'avez pas fini de fouiller.",
      histTl: "Ordre de réarmer la réserve avec des bombes terrestres"
    },
    {
      clock: "4 juin, 7 h 40",
      title: "Dix navires ennemis",
      sit: "En plein réarmement, un message arrive du n° 4 du Tone : « Aperçu ce qui semble être dix navires ennemis. » Les types de navires sont inconnus. Y a-t-il des porte-avions ou non ? Le travail est à moitié fait. Les hangars sont un fouillis de torpilles démontées et de bombes terrestres.",
      rep: [
        { f: "Avion n° 4 du Tone", t: "« Aperçu ce qui semble être dix navires ennemis. Relèvement 10 degrés depuis Midway, à 240 milles. »" },
        { f: "Officier d'état-major aviation", t: "Il est difficile de croire qu'une flotte de dix navires prenne la mer sans porte-avions." },
        { f: "Officier des transmissions", t: "Ce doit être une force de surface, croiseurs et destroyers. S'il y avait un porte-avions, ils l'auraient signalé en premier.", why: "L'avion de reconnaissance peinait à identifier les types de navires. Environ 40 minutes plus tard, son rapport fut corrigé en « un navire qui semble être un porte-avions ». En réalité, il y avait trois porte-avions." }
      ],
      inv: "Vous ordonnez au n° 4 du Tone : « Confirmez les types de navires et maintenez le contact. » Le temps continue de passer pendant que vous attendez la réponse.",
      adv: {
        c: "Agissons comme s'il y avait un porte-avions. Si nous avons tort, nous ne perdons que du temps. Si nous avons raison, nous sauvons la flotte.",
        a: "Ne nous laissons pas désarçonner par une force de surface dont nous ignorons même les types. Frappez l'île comme prévu.",
        d: "Les décisions prises avec trop peu d'informations risquent fort d'être erronées. La voie rationnelle est d'attendre d'en savoir plus."
      },
      flawWhy: "Laplace a exclu du calcul le coût de l'attente. Pendant que nous attendions, les avions d'attaque américains étaient en route.",
      opt: [
        { l: "Revenir à l'armement antinavire", d: "Se préparer au pire, la présence d'un porte-avions. Recharger les torpilles retirées.", ok: "Le rechargement pour une attaque antinavire a commencé. Vos préparatifs répondent désormais au pire des cas.", ng: "Le changement d'ordre a plongé les hangars dans une confusion encore plus grande. Les bombes terrestres retirées traînent sur le pont." },
        { l: "Continuer et privilégier Midway", d: "S'occuper plus tard de la force non identifiée.", ok: "Les préparatifs du raid sur Midway ont avancé. Mais la flotte au nord-est reste non identifiée.", ng: "Vous avez négligé une flotte ennemie avec des porte-avions, et votre force de frappe n'était chargée que de bombes terrestres.", tl: "Écarte le signalement de la flotte ennemie et privilégie un nouveau raid sur Midway" },
        { l: "Attendre de connaître les types de navires", d: "Changer sans cesse d'ordres sur des informations incertaines ne fait qu'ajouter à la confusion. Attendre confirmation.", ok: "Environ 40 minutes plus tard est arrivé le rapport : « un navire qui semble être un porte-avions ». Mais entre-temps, le travail s'était arrêté.", ng: "Le travail s'est arrêté pendant l'attente, et aucun des deux préparatifs n'a avancé.", tl: "Attend la confirmation des types de navires. Le travail s'arrête 40 minutes" }
      ],
      hist: "Vers 7 h 45, Nagumo arrêta le réarmement et ordonna de préparer une attaque antinavire. Vers 8 h 20, le n° 4 du Tone signala : « L'ennemi est accompagné, en arrière, de ce qui semble être un porte-avions. »",
      lesson: "Quand l'information est incomplète, préparez-vous à l'éventualité qui coûtera le plus cher si vous vous trompez. L'attente aussi a un coût.",
      histTl: "Réarmement arrêté. Peu après : « un navire qui semble être un porte-avions »"
    },
    {
      clock: "4 juin, 8 h 30",
      title: "Maintenant, ou une fois prêts ?",
      sit: "Il n'y a plus aucun doute : des porte-avions américains sont là. Au-dessus, le raid revenu de Midway tourne en rond, presque à court de carburant. Des avions américains de l'île attaquent toujours, et les chasseurs qui protègent la flotte manquent de carburant et de munitions. Un message arrive du contre-amiral Tamon Yamaguchi, sur le Hiryu : « J'estime souhaitable de lancer la force d'attaque immédiatement. »",
      sitIf: [
        "Vos préparatifs ont payé. Une force de frappe armée contre les navires est alignée sur le pont. Mais au-dessus, le raid revenu de Midway tourne en rond, presque à court de carburant. Des avions américains de l'île attaquent toujours. Un message arrive du contre-amiral Tamon Yamaguchi, sur le Hiryu : « J'estime souhaitable de lancer la force d'attaque immédiatement. »"
      ],
      rep: [
        { f: "CA Tamon Yamaguchi (Hiryu)", t: "« J'estime souhaitable de lancer la force d'attaque immédiatement. »" },
        { f: "Chef des opérations aériennes", t: "Tout ce que nous pouvons lancer maintenant, c'est une partie des bombardiers en piqué. Presque aucune escorte de chasse possible. La récupération des avions de retour sera retardée, et certains devront amerrir, à court de carburant." },
        { f: "Officier de navigation", t: "Même si les porte-avions américains lancent une frappe, elle est encore à deux heures.", why: "Les porte-avions américains avaient déjà lancé leurs avions. Les groupes du Hornet et de l'Enterprise décollaient depuis un peu après 7 h 00." }
      ],
      inv: "Vous ordonnez aux vigies et aux services d'écoute de redoubler d'attention. Plusieurs émissions d'avions américains sont captées. Les porte-avions américains ont très probablement déjà lancé.",
      adv: {
        c: "Un raid sans escorte pourrait être anéanti, comme les avions américains ce matin. Récupérez d'abord les appareils, puis frappez d'un coup avec toute la force.",
        a: "L'amiral Yamaguchi a raison. Si nous attendons un dispositif parfait, ils frapperont les premiers.",
        d: "L'officier de navigation estime la frappe ennemie à deux heures. La meilleure option est de prendre de la distance et de se réorganiser."
      },
      flawWhy: "Laplace a injecté tel quel l'estimation de l'officier de navigation dans son calcul. Il n'a jamais vérifié la variable la plus importante : l'ennemi avait-il déjà lancé ?",
      opt: [
        { l: "Récupérer, puis frapper en force", d: "Récupérer le raid en vol et organiser une frappe en règle avec escorte de chasse.", ok: "La récupération est terminée, et les préparatifs de la frappe avancent. Vous virez au nord pour vous rapprocher des porte-avions américains.", ng: "Peu après 10 h 20, des bombardiers en piqué américains ont surgi d'une trouée dans les nuages. L'Akagi, le Kaga et le Soryu ont été touchés l'un après l'autre et engloutis par les flammes." },
        { l: "Lancer tout de suite ce qui est prêt", d: "Prendre l'initiative même avec peu d'escorte. Accepter que certains avions de retour amerrissent.", ok: "Une force de frappe incomplète a décollé. Il y a maintenant une chance de frapper les porte-avions américains.", ng: "La petite force de frappe a été arrêtée par les chasseurs américains. Sur le pont, les équipages récupéraient les avions, et la flotte était sans défense.", tl: "Lance aussitôt une frappe sans escorte" },
        { l: "Se replier au nord et se regrouper", d: "S'éloigner de l'ennemi et gagner du temps pour récupérer et se réorganiser.", ok: "La première vague américaine a frappé une mer vide. Mais le calendrier de Midway s'est complètement effondré.", ng: "Le repli est venu trop tard. Les bombardiers en piqué américains ont surpris la flotte en pleine récupération.", tl: "Replie la flotte au nord, et le calendrier de l'opération s'effondre" }
      ],
      hist: "Nagumo choisit de récupérer d'abord ses avions et de frapper une fois prêt. Peu après 10 h 20, des bombardiers en piqué américains attaquèrent l'Akagi, le Kaga et le Soryu, et les trois furent en flammes en quelques minutes. On parle des « cinq minutes fatidiques », mais des recherches récentes rejettent l'idée que la force de frappe était sur le point de décoller. Quelle que fût la voie choisie, ses chances étaient peut-être minces.",
      lesson: "Certaines situations offrent de bonnes raisons des deux côtés. L'important n'est alors pas le résultat, mais de pouvoir expliquer vos hypothèses et vos priorités.",
      histTl: "L'Akagi, le Kaga et le Soryu, touchés par les bombardiers en piqué, sont en flammes"
    },
    {
      clock: "4 juin, 11 h 00",
      title: "Le dernier porte-avions",
      sit: "L'Akagi, le Kaga et le Soryu brûlent. Seul le Hiryu reste intact. Vous avez transféré votre marque sur le croiseur léger Nagara. Le contre-amiral Yamaguchi, sur le Hiryu, signale : « Je prends désormais le commandement des opérations aériennes. »",
      sitIf: [
        "Les bombardiers en piqué américains ont incendié certains de vos porte-avions. Vos décisions ont limité les dégâts par rapport au bilan historique, mais la flotte est durement touchée. Le contre-amiral Yamaguchi, sur le Hiryu, signale : « Je prends désormais le commandement des opérations aériennes. » Contre-attaquez-vous avec les porte-avions qui restent, ou vous repliez-vous ?"
      ],
      rep: [
        { f: "CA Tamon Yamaguchi", t: "« Je prends désormais le commandement des opérations aériennes. »" },
        { f: "Reconnaissance", t: "Au moins un porte-avions américain. Il peut y en avoir d'autres." },
        { f: "Officier d'état-major de la flotte", t: "Il ne reste aux Américains qu'un porte-avions. Une contre-attaque du Hiryu peut égaliser.", why: "Il y avait trois porte-avions américains. Les avions du Hiryu endommagèrent gravement le Yorktown, mais le Hiryu fut ensuite perdu sous les attaques de l'Enterprise et du Hornet." }
      ],
      inv: "Vous consultez les déclarations d'aviateurs américains capturés. Ils disent qu'il y a trois porte-avions américains.",
      adv: {
        c: "Toute nouvelle perte mettra en péril la guerre entière. Ramenons les navires et les hommes qui restent.",
        a: "Il ne reste qu'un porte-avions ennemi. Si le Hiryu échange des coups avec lui, nous sommes à égalité.",
        d: "Notre marine a l'avantage du combat de nuit. Se rapprocher de nuit avec les navires de surface offre l'espérance la plus élevée."
      },
      flawWhy: "Ares a tenu pour acquis le rapport non confirmé selon lequel « il ne reste qu'un porte-avions ennemi ». L'envie de reprendre ce qui était perdu brouillait aussi son jugement.",
      opt: [
        { l: "Contre-attaquer avec le Hiryu", d: "Laisser les opérations aériennes à l'amiral Yamaguchi et riposter contre les porte-avions américains avec le porte-avions restant.", ok: "La force du Hiryu a touché le Yorktown. Mais les autres porte-avions américains sont intacts, et le Hiryu est traqué.", ng: "La force du Hiryu a endommagé le Yorktown. Mais dans la soirée, le Hiryu a lui aussi été touché par des bombardiers en piqué et incendié." },
        { l: "Ordonner le repli général", d: "Ramener les navires et les hommes qui restent.", ok: "Le Hiryu, de nombreux autres navires et leurs aviateurs sont rentrés. Conserver ces vétérans pèsera lourd dans les batailles à venir.", ng: "Vous avez été poursuivi pendant le repli, mais le gros de la flotte s'est échappé.", tl: "Se replie avec le Hiryu. La plupart des aviateurs aguerris survivent" },
        { l: "Chercher un combat de nuit en surface", d: "Se rapprocher de nuit des porte-avions américains et combattre de près.", ok: "La mer nocturne n'a livré aucune trace de la flotte américaine. Les Américains avaient gardé leurs distances et évité un combat de nuit.", ng: "À l'aube, la flotte s'était trop approchée et se trouvait exposée aux avions américains.", tl: "Les navires de surface foncent vers un combat de nuit, mais la flotte américaine s'éloigne" }
      ],
      hist: "Les deux raids du Hiryu laissèrent le Yorktown gravement endommagé. Mais vers 17 h 00, le Hiryu fut lui aussi touché par des bombardiers en piqué et incendié. Le contre-amiral Yamaguchi disparut avec son navire. Le lendemain avant l'aube, l'amiral Isoroku Yamamoto, commandant en chef de la Flotte combinée, annula l'opération.",
      lesson: "Les décisions visant à récupérer des pertes tendent à les aggraver. Ne pensez qu'au meilleur prochain coup à partir d'ici.",
      histTl: "Le Hiryu est lui aussi incendié. Le lendemain, l'amiral Yamamoto annule l'opération"
    }
  ]
};

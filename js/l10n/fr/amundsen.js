window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.amundsen = {
  title: `La course au pôle Sud`,
  sub: `En traîneau à chiens jusqu'au pôle`,
  year: `1910 à 1912`,
  place: `Framheim, baie des Baleines, barrière de Ross, Antarctique`,
  role: `Chef de l'expédition antarctique`,
  roleNote: `À la place de Roald Amundsen`,
  meters: [`Vie des hommes`, `Chiens et vivres`, `Route vers le pôle`],
  intro: [
    `1909. Des explorateurs américains annoncent, l'un après l'autre, avoir atteint le pôle Nord.`,
    `L'explorateur norvégien Amundsen se préparait à viser le pôle Nord à bord du Fram, un navire prêté par Fridtjof Nansen.`,
    `Si le pôle Nord ne peut plus être une « première », le seul grand but restant est le pôle Sud. L'expédition britannique de Robert Falcon Scott s'apprête elle aussi à partir.`,
    `Vous êtes le chef de l'expédition. Le Fram a quitté la Norvège et fait route vers le sud.`
  ],
  endings: [
    { title: `Au pôle, et tous rentrés`, text: `Cinq hommes se sont tenus au pôle Sud, et tous sont revenus à Framheim. Une préparation minutieuse a gardé des hommes en vie sur le continent le plus froid.` },
    { title: `Une arrivée chèrement payée`, text: `Vous avez atteint le pôle. Mais vous avez perdu la cohésion de votre équipe et une grande partie des vivres, et d'amers souvenirs sont restés.` },
    { title: `Un rêve perdu sur la glace`, text: `L'expédition n'a jamais atteint le pôle et a dû rebrousser chemin dans un froid cruel.` }
  ],
  epilogue: `Dans l'histoire, Amundsen et quatre compagnons ont atteint le pôle Sud le 14 décembre 1911, les premiers êtres humains à y parvenir. Après un voyage d'environ trois mois, tous les cinq sont revenus à Framheim le 25 janvier 1912. Le groupe de cinq de Scott a atteint le pôle le 17 janvier 1912 et y a trouvé le drapeau et la tente norvégiens. Tous les cinq sont morts au retour, et leurs corps ont été retrouvés en novembre de la même année. Scott a tenu son journal jusqu'à ses derniers jours.`,
  turns: [
    {
      clock: `Septembre 1910, Madère`,
      title: `Révéler la destination`,
      sit: `Le Fram a fait escale à Madère, dans l'Atlantique. La plupart des hommes croient aller vers l'Arctique. Mais vous avez décidé en secret de viser le pôle Sud. Seules quelques personnes connaissent le projet. Les fonds réunis pour une expédition arctique et le navire prêté par Nansen étaient destinés à l'Arctique. En Antarctique, l'expédition britannique de Scott a déjà de l'avance dans ses préparatifs.`,
      rep: [
        { f: `Commandant en second`, t: `Si nous continuons vers le sud, l'équipage comprendra tôt ou tard. Si nous continuons à le cacher, nous ne garderons pas sa confiance sur la glace.` },
        { f: `Un membre d'équipage`, t: `Ne dites simplement rien à Scott. S'il ne sait pas, il ne se pressera pas.`, why: `Viser le même but sans prévenir l'autre camp serait plus tard dénoncé comme une attaque en traître. Que le Fram faisait route au sud finirait forcément par se savoir.` },
        { f: `Correspondant en Norvège`, t: `Beaucoup de donateurs croient financer un projet pour l'Arctique.` }
      ],
      inv: `Vous avez vérifié les plans de ravitaillement et d'escales. Aller vers le sud impose de relâcher dans des ports d'Australie ou de Nouvelle-Zélande, où la nouvelle se répandra. Impossible de le garder caché.`,
      adv: {
        c: `Nous avons promis l'Arctique aux donateurs. Prévenons d'abord la Norvège et obtenons son accord avant de continuer.`,
        a: `Dites-le ici même à tout l'équipage, et à Scott aussi. Mesurons-nous à visage découvert.`,
        d: `Moins nous en révélons, plus l'adversaire réagira lentement. Ne rien dire à Scott augmente nos chances d'arriver les premiers.`
      },
      flawWhy: `Laplace n'a calculé que le retard que prendrait le rival. Il a omis l'honneur et le soutien que vous perdriez si cela passait ensuite pour une attaque en traître.`,
      opt: [
        { l: `Informer l'équipage et télégraphier à Scott`, d: `À Madère, annoncer à tout l'équipage que vous allez en Antarctique, chacun étant libre de partir. Envoyer à Scott un court télégramme.`,
          ok: `Tous les hommes ont accepté d'aller en Antarctique. Le télégramme disait seulement que le Fram faisait route vers l'Antarctique. La course était désormais ouverte.`,
          ng: `L'équipage a accepté, mais au pays le changement de plan a suscité surprise et critiques.` },
        { l: `Continuer sans prévenir Scott`, d: `Ne parler de l'Antarctique qu'à l'équipage et le taire au monde extérieur.`,
          ok: `Le projet est resté secret pendant que vous faisiez route au sud. Mais vous redoutez la réaction quand il sera connu.`,
          ng: `Le projet a fuité dans un port en chemin. En Grande-Bretagne, on a crié à l'attaque en traître.`,
          tl: `Cap sur l'Antarctique sans prévenir Scott. Dénoncé plus tard comme une attaque en traître.` },
        { l: `Rentrer en Norvège demander l'accord`, d: `Expliquer le changement de plan aux donateurs, obtenir leur consentement, puis repartir.`,
          ok: `La plupart des donateurs ont accepté. Mais le départ a glissé d'un an, et vous avez perdu tout un été antarctique.`,
          ng: `La forte opposition au changement de plan a entraîné le retrait d'une partie des fonds.`,
          tl: `Retour au pays pour expliquer le changement de plan. Le voyage en Antarctique est retardé d'un an.` }
      ],
      hist: `À Madère, Amundsen a annoncé à l'équipage qu'ils allaient en Antarctique. Tous auraient accepté. Il a envoyé à Scott un court télégramme : « Me permets de vous informer que le Fram fait route vers l'Antarctique. » Scott l'a reçu en Australie.`,
      lesson: `Être honnête avec un rival protège aussi votre propre honneur. Si une chose ne peut rester cachée, soyez le premier à la révéler.`,
      histTl: `Équipage informé de l'Antarctique et télégramme envoyé à Scott`
    },
    {
      clock: `Janvier 1911, baie des Baleines`,
      title: `Chiens ou poneys ?`,
      sit: `Le Fram a atteint la baie des Baleines, sur la barrière de Ross. Vous y construirez votre base d'hivernage, Framheim. Le pôle est à plus de 1 300 km. La façon de transporter les charges décidera de tout. Le navire a amené environ 100 chiens du Groenland. L'équipe de Scott compterait sur un mélange de poneys, de traîneaux à moteur et de chiens, les hommes tirant eux-mêmes les traîneaux à la fin. Avant l'hiver, il faut aussi établir des dépôts de vivres sur la route du pôle.`,
      rep: [
        { f: `Maître-chien`, t: `Les chiens peuvent courir longtemps avec peu de nourriture. Un chien qui faiblit peut aussi nourrir les autres chiens et les hommes.` },
        { f: `Un membre d'équipage`, t: `Les chiens ne peuvent pas couvrir de longues distances sur la barrière de glace. Les poneys, comme chez les Britanniques, tirent des charges plus lourdes.`, why: `Les poneys transpirent et souffrent dans le froid et la neige. Il faut aussi transporter leur fourrage. Lors de son expédition du passage du Nord-Ouest, Amundsen avait appris des peuples du Grand Nord à se servir des traîneaux à chiens.` },
        { f: `Géomètre`, t: `Si nous balisons chaque dépôt d'une ligne de fanions de plusieurs kilomètres de chaque côté, nous le retrouverons même en déviant un peu.` }
      ],
      inv: `Vous avez repris les notes de l'Arctique. Les chiens ne se refroidissent pas dans la neige et mangent peu. Les poneys résistent mal au froid et à la neige profonde.`,
      adv: {
        c: `Le plan consistant à manger les chiens est rude, mais il protège des vies humaines. Bâtissons le plan sur les chiffres.`,
        a: `Misez sur la vitesse, avec les chiens et les skis. Posons des dépôts le plus au sud possible avant l'hiver.`,
        d: `En poids tiré par animal, les poneys surpassent de loin les chiens. Les utiliser maximise la charge.`
      },
      flawWhy: `Laplace n'a comparé que le poids qu'un animal peut tirer. Il a omis la résistance au froid et le poids du fourrage.`,
      opt: [
        { l: `Chiens et skis, les chiens servant de vivres`, d: `Transporter les charges en traîneau à chiens, les hommes à skis. À mesure que les charges s'allègent, réduire le nombre de chiens et s'en nourrir. Poser des dépôts avant l'hiver.`,
          ok: `À l'automne, des dépôts étaient en place de 80 à 82 degrés sud. Les lignes de fanions marqueraient le chemin du retour.`,
          ng: `Plusieurs chiens se sont affaiblis pendant la pose des dépôts. Les dépôts étaient pourtant en place.` },
        { l: `Utiliser poneys et traîneaux à moteur`, d: `Tirer de lourdes charges d'un coup, avec l'appui des chiens.`,
          ok: `Les poneys ont tiré de lourdes charges. Mais ils commencent à faiblir dans le froid, et le poids du foin se fait sentir.`,
          ng: `Les poneys ont faibli les uns après les autres dans le froid et les traîneaux à moteur sont tombés en panne. Des charges sont restées sur la barrière de glace.`,
          tl: `Départ avec poneys et traîneaux à moteur. Les poneys faiblissent dans le froid et les charges ne peuvent plus avancer.` },
        { l: `Faire tirer les traîneaux par les hommes`, d: `Compter sur vos propres forces, pas sur les animaux.`,
          ok: `Le groupe a avancé petit à petit. Mais les hommes sont durement éprouvés.`,
          ng: `À tirer de lourds traîneaux jour après jour, les hommes ont failli s'effondrer de faim et d'engelures.`,
          tl: `Les hommes tirent eux-mêmes les traîneaux et s'épuisent.` }
      ],
      hist: `Amundsen avait prévu de voyager en traîneau à chiens et à skis. Dès le départ, il comptait réduire le nombre de chiens à mesure que les charges s'allégeaient et les utiliser comme nourriture. Avant l'hiver, il a posé des dépôts de 80 à 82 degrés sud et les a balisés de lignes de fanions.`,
      lesson: `Quand vous choisissez vos outils, regardez ce qui marche dans le milieu réel, pas les performances sur le papier. Le savoir de ceux qui connaissent le terrain peut l'emporter sur les chiffres.`,
      histTl: `Choix des chiens et des skis, dépôts posés jusqu'à 82 degrés sud`
    },
    {
      clock: `Début septembre 1911`,
      title: `L'heure du départ`,
      sit: `Le long hiver s'achève. Le printemps antarctique est encore jeune, et certains jours la température descend vers moins 50 degrés Celsius. Vous ne cessez de penser aux traîneaux à moteur de Scott. Vous ne voulez pas être battu. Les chiens ont repris des forces pendant l'hiver. Certains hommes disent qu'il est encore trop tôt.`,
      rep: [
        { f: `Observateur météo`, t: `Le temps s'est un peu radouci ces derniers jours. Mais au début du printemps, le froid revient souvent brutalement.` },
        { f: `Un membre d'équipage`, t: `Il fait plus doux maintenant. Le printemps est là. Si nous partons tout de suite, nous battrons Scott à coup sûr.`, why: `Le redoux n'était que passager. Quelques jours après le départ, le froid est revenu, sous les moins 50 degrés, et chiens comme hommes ont souffert d'engelures.` },
        { f: `Johansen`, t: `Ni les chiens ni les hommes ne peuvent aller loin par ce froid. Nous devrions attendre encore un peu.` }
      ],
      inv: `Vous avez repassé les relevés de température de l'hiver. Bien souvent, un redoux à cette saison est vite suivi d'un froid intense.`,
      adv: {
        c: `Nous ne pouvons pas changer ce que fait Scott. Nous pouvons changer notre préparation. Attendons que le froid cède.`,
        a: `Il fait plus doux. Partons maintenant, avant que les traîneaux à moteur ne nous devancent.`,
        d: `Plutôt que d'envoyer tout le monde, il est plus efficace d'envoyer d'abord un petit groupe vérifier le temps.`
      },
      flawWhy: `Ares ne craignait que d'être battu par Scott. Il a pris un bref redoux pour l'arrivée du printemps et ignoré le danger d'un retour du froid.`,
      opt: [
        { l: `Partir maintenant avec les huit hommes`, d: `Puisqu'il fait plus doux, tout le groupe part vers le pôle.`,
          ok: `Peu après le départ, le froid est revenu. Chiens et hommes ont eu des engelures, et vous avez laissé les charges au dépôt du 80e parallèle avant de rebrousser chemin.`,
          ng: `Plusieurs chiens se sont effondrés dans le froid. Au retour, la colonne s'est disloquée et les hommes sont arrivés à la base en groupes dispersés.` },
        { l: `Attendre que le froid cède`, d: `Attendre octobre, quand le printemps sera bien là, et préserver les forces des chiens et des hommes.`,
          ok: `En octobre, le froid a cédé. Chiens et hommes étaient en pleine forme au moment de partir.`,
          ng: `Pendant l'attente, l'inquiétude au sujet de Scott a tendu les hommes. Tout était pourtant prêt.`,
          tl: `Départ repoussé à octobre, les forces des chiens et des hommes sont préservées.` },
        { l: `Envoyer un petit groupe en éclaireur`, d: `N'envoyer que deux ou trois hommes au dépôt vérifier le temps et la neige.`,
          ok: `Les éclaireurs sont revenus, mais avec des engelures. Ils ont seulement appris qu'il faisait encore trop froid.`,
          ng: `Le petit groupe a été bloqué par le froid, et les hommes envoyés à son secours ont eux aussi eu des engelures.`,
          tl: `Un petit groupe d'éclaireurs est bloqué par le froid.` }
      ],
      hist: `Amundsen est parti avec huit hommes vers le 8 septembre 1911. Mais en quelques jours le froid est revenu, sous les moins 50 degrés, et chiens et hommes ont souffert d'engelures. Le groupe a laissé ses charges au dépôt du 80e parallèle et a rebroussé chemin. Sur la route de la base, la colonne s'est disloquée, et Johansen et Prestrud sont arrivés bien après les autres.`,
      lesson: `L'inquiétude face à un rival fausse le jugement. Avant de regarder ce que fait l'autre, vérifiez que vos propres conditions sont réunies.`,
      histTl: `Départ trop précoce en septembre et demi-tour dans le froid`
    },
    {
      clock: `Mi-septembre 1911, Framheim`,
      title: `Conflit dans l'équipe`,
      sit: `Le groupe qui a fait demi-tour a rejoint la base en ordre dispersé. Johansen est rentré le dernier, ramenant Prestrud atteint d'engelures, des heures après les premiers. Devant tout le monde, Johansen a durement critiqué le départ précoce et la décision du chef de filer en laissant les retardataires. Johansen est un explorateur chevronné qui a voyagé dans l'Arctique avec Nansen. L'ambiance est lourde.`,
      rep: [
        { f: `Un membre d'équipage`, t: `Johansen n'a pas tort. Mais si l'autorité du chef s'effondre, le voyage vers le pôle ne tiendra pas.` },
        { f: `Responsable médical`, t: `Plusieurs hommes ont des engelures. Nous ne pouvons pas repartir avant que tous soient rétablis.` },
        { f: `Un autre membre`, t: `Si nous partons tous les huit, nous aurons plein de bras et ce sera sûr. Repartez simplement avec l'équipe telle quelle.`, why: `Plus on est nombreux, plus il faut de vivres et de chiens. Avec un conflit dans l'équipe, les décisions par grand froid n'auraient plus été accordées.` }
      ],
      inv: `Vous avez recalculé les vivres et le nombre de chiens. Le groupe du pôle aurait plus de marge s'il était ramené à environ cinq.`,
      adv: {
        c: `Reconnaissez l'erreur et parlez aussi avec Johansen. Puis séparez un groupe pour le pôle et un autre d'exploration.`,
        a: `Vous devez montrer votre autorité. Écartez Johansen du groupe du pôle et confiez-lui une autre tâche.`,
        d: `Plus on est nombreux, plus il y a d'aide en cas d'accident. Emmener les huit est le choix sûr.`
      },
      flawWhy: `Laplace n'a vu dans un groupe plus grand que de la « sécurité ». Il a omis les vivres et les chiens supplémentaires qu'il exigeait, et le danger d'avancer sans avoir réglé le conflit.`,
      opt: [
        { l: `Reconnaître l'erreur, discuter et scinder`, d: `Admettre que le départ précoce était votre erreur. Écouter aussi Johansen, puis réduire le groupe du pôle à cinq et envoyer les autres explorer les terres à l'est.`,
          ok: `L'équipe s'est scindée avec peu de rancœur. Le groupe d'exploration est parti fier de sa propre mission.`,
          ng: `Les discussions ont traîné, mais à la fin tous ont accepté le nouveau plan.`,
          tl: `Le chef reconnaît son erreur, et l'équipe est réorganisée après une franche discussion.` },
        { l: `Écarter Johansen et partir à cinq`, d: `Retirer Johansen du groupe du pôle et l'envoyer avec Prestrud et d'autres explorer les terres à l'est. Cinq hommes iront au pôle.`,
          ok: `Réduit à cinq, le groupe du pôle s'est déplacé plus lestement. Mais Johansen en est resté profondément blessé.`,
          ng: `L'équipe s'est scindée, mais une ambiance lourde a persisté à la base.` },
        { l: `Repartir avec les huit`, d: `Laisser le conflit tel quel et repartir vers le pôle avec tout le monde.`,
          ok: `Le groupe est reparti. Mais à chaque décision, le chef et Johansen étaient en désaccord.`,
          ng: `Les avis se sont divisés en route et le groupe a hésité. Vivres et chiens se sont aussi épuisés plus vite.`,
          tl: `Nouveau départ à huit en plein conflit. Vivres et chiens s'épuisent plus vite.` }
      ],
      hist: `Amundsen a écarté Johansen du groupe du pôle. Johansen a été envoyé avec Prestrud et Stubberud explorer la terre du Roi-Édouard-VII, à l'est. Cinq hommes iraient au pôle. Ce traitement aurait laissé une rancune durable entre Johansen et Amundsen.`,
      lesson: `La vraie valeur d'un chef se voit surtout quand on le critique. Reconnaître une erreur et ressouder l'équipe est plus solide à la longue que faire taire les gens par l'autorité.`,
      histTl: `Johansen écarté. Cinq hommes partent pour le pôle.`
    },
    {
      clock: `Décembre 1911`,
      title: `Le pôle`,
      sit: `Vers le 20 octobre, cinq hommes sont partis avec quatre traîneaux et 52 chiens. Ils ont traversé la barrière de Ross, gravi un glacier à travers les montagnes et atteint le plateau polaire. Là, comme prévu, ils ont abattu 24 chiens et nommé l'endroit « la Boucherie ». Nous sommes à la mi-décembre et, à l'estime, le pôle est tout proche. Mais si vous ne pouvez prouver que c'est bien le pôle, votre exploit pourra être mis en doute, comme ce fut le cas au pôle Nord.`,
      rep: [
        { f: `Navigateur`, t: `En mesurant plusieurs fois la hauteur du soleil au sextant, nous réduirons l'erreur sur notre position. Si quelques hommes parcourent les alentours à skis, nous serons sûrs d'encercler le pôle.` },
        { f: `Un membre d'équipage`, t: `Pas besoin d'observations. L'estime suffit. Rentrons vite l'annoncer au monde.`, why: `Les annonces de conquête du pôle Nord avaient été contestées. Sans relevés d'observation, celle du pôle Sud risquait aussi d'être mise en doute.` },
        { f: `Maître-chien`, t: `Les chiens restants sont en bon état. Nous avons assez de vivres pour atteindre les dépôts au retour.` }
      ],
      inv: `Vous avez vérifié les vivres et le combustible restants. Même après quelques jours d'observations, il y a largement de quoi atteindre les dépôts au retour.`,
      adv: {
        c: `Multipliez les observations et laissez des relevés solides. Laissons aussi une tente et une lettre pour l'équipe de Scott.`,
        a: `Nous avons atteint le but. Faites demi-tour tout de suite et annoncez la nouvelle un jour plus tôt.`,
        d: `Pour réduire l'erreur au strict minimum, attendons autant de jours qu'il faut le meilleur temps avant d'observer.`
      },
      flawWhy: `Ares n'a regardé que la vitesse à laquelle la nouvelle se répandrait. Une annonce sans preuve ne vaut rien si elle est ensuite contestée.`,
      opt: [
        { l: `Observer, laisser tente et lettre, rentrer`, d: `Faire parcourir les alentours à skis par quelques hommes et répéter les visées du soleil. Dresser une tente, hisser le drapeau et laisser une lettre à Scott. Au retour, suivre les fanions.`,
          ok: `Le 14 décembre, cinq hommes se tenaient au pôle Sud. Ils ont laissé le drapeau et des lettres dans la tente « Polheim », et au retour ont retrouvé tous les dépôts sans exception.`,
          ng: `Les observations ont pris plus de temps que prévu. Tous les dépôts du retour ont pourtant été retrouvés.` },
        { l: `Planter le drapeau à l'estime et repartir`, d: `Se passer d'observations et annoncer la nouvelle au plus vite.`,
          ok: `Le groupe est rentré rapidement. Mais les preuves de l'arrivée étaient minces, et des doutes ont été soulevés.`,
          ng: `Après le retour, l'absence de relevés est devenue un problème. L'arrivée elle-même a été mise en doute.`,
          tl: `Demi-tour sans observations. L'arrivée est mise en doute.` },
        { l: `Attendre le meilleur temps possible`, d: `Rester au pôle autant de jours qu'il faut pour éliminer toute erreur.`,
          ok: `Les relevés étaient parfaits. Mais les vivres restants commençaient à paraître justes.`,
          ng: `Le temps s'est gâté, et vivres et combustible ont fondu pendant l'attente. Le retour est devenu un combat contre la faim.`,
          tl: `Des jours d'attente au pôle : vivres et combustible sont presque épuisés.` }
      ],
      hist: `Le 14 décembre 1911, Amundsen et quatre compagnons ont atteint le pôle Sud. Les hommes ont parcouru les alentours à skis et répété leurs observations pour confirmer la position. Ils ont hissé le drapeau sur la tente « Polheim » et laissé des lettres pour Scott et pour le roi de Norvège. Le 25 janvier 1912, tous les cinq sont revenus ensemble à Framheim. Le groupe de cinq de Scott, arrivé au pôle environ un mois plus tard, a péri tout entier au retour.`,
      lesson: `C'est au moment d'atteindre le but qu'il faut assurer la preuve et le chemin du retour. Le succès n'est complet que si vous rentrez vivant et que la nouvelle est crédible.`,
      histTl: `Pôle Sud atteint le 14 décembre. Tous rentrent à la base.`
    }
  ]
};

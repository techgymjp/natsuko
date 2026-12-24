window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.okehazama = {
  title: `Bataille d'Okehazama`,
  sub: `Frapper le cœur de l'armée`,
  year: `1560`,
  place: `Du château de Kiyosu à Okehazama, province d'Owari`,
  role: `Seigneur de guerre d'Owari`,
  roleNote: `À la place d'Oda Nobunaga`,
  meters: [`Force de l'armée`, `Moral des vassaux`, `Connaissance de l'ennemi`],
  intro: [
    `Le 5e mois de 1560. Imagawa Yoshimoto, seigneur de Suruga, de Tōtōmi et de Mikawa, a fait entrer une grande armée en Owari.`,
    `Personne ne connaît la taille exacte de son armée. Les estimations vont de 20 000 à 40 000 hommes. Le camp Oda n'en a qu'une fraction.`,
    `Dans l'est d'Owari, des fortins Oda encerclent les châteaux de Narumi et d'Ōdaka, tenus par les Imagawa.`,
    `Vous êtes Oda Nobunaga, d'Owari. Au château de Kiyosu, rapport après rapport annonce que l'armée Imagawa approche.`
  ],
  endings: [
    { title: `La tête du général ennemi`, text: `La tête d'Imagawa Yoshimoto vous a été apportée. En infériorité numérique, vous avez tout misé sur le seul point qui décidait de la bataille, et vous avez gagné.` },
    { title: `Owari tient de justesse`, text: `Owari a survécu, de justesse. Mais la grande armée Imagawa reste intacte, et la frontière demeure tendue.` },
    { title: `La chute d'Owari`, text: `La grande armée Imagawa a englouti Owari. Le nom du clan Oda ne reste qu'une petite note en marge de l'histoire.` }
  ],
  epilogue: `Dans l'histoire, Imagawa Yoshimoto fut tué au cours de cette bataille. Matsudaira Motoyasu, qui se trouvait au château d'Ōdaka et devint plus tard Tokugawa Ieyasu, regagna le château d'Okazaki et rompit avec les Imagawa. Vers 1562, il conclut avec Nobunaga une alliance, connue sous le nom d'alliance de Kiyosu. Le clan Imagawa perdit rapidement sa puissance. La bataille d'Okehazama fit connaître le nom de Nobunaga. Les historiens débattent toujours des détails de la bataille, surtout de l'itinéraire suivi par Nobunaga pour atteindre le quartier général ennemi.`,
  turns: [
    {
      clock: `18e jour du 5e mois, nuit`,
      title: `Nuit au château de Kiyosu`,
      sit: `La grande armée d'Imagawa Yoshimoto est entrée en Owari. Les forces Imagawa ont déjà pris position au château de Kutsukake, et ce soir Matsudaira Motoyasu aurait fait entrer du ravitaillement dans le château d'Ōdaka. Au matin, les fortins de Marune et de Washizu, qui surveillent Ōdaka, seront sans doute attaqués. Le camp Oda ne peut aligner que quelques milliers d'hommes au plus. Les anciens réunis au château de Kiyosu vous pressent de tenir à l'intérieur des murs.`,
      rep: [
        { f: `Vassal ancien`, t: `Si nous tenons le château de Kiyosu, nous pouvons durer un moment. L'armée Imagawa est immense. En bataille rangée, nous n'avons aucune chance.` },
        { f: `Chef des éclaireurs`, t: `Les Imagawa se servent des châteaux de Narumi et d'Ōdaka comme bases. Ils semblent avoir fini d'acheminer le ravitaillement à Ōdaka.` },
        { f: `Un des vassaux`, t: `Une armée si loin de chez elle ne peut pas se nourrir. Si nous tenons le château, ils repartiront vers Suruga dans quelques jours.`, why: `Les Imagawa avaient un point d'appui en Owari à Narumi et à Ōdaka, et le ravitaillement était déjà entré à Ōdaka. Si Nobunaga s'était enfermé dans son château, aucun allié ne serait venu à son secours. Il risquait fort d'être isolé à mesure que les fortins tombaient un à un.` }
      ],
      inv: `Vous avez envoyé des éclaireurs observer Narumi et Ōdaka. Les deux châteaux ont des troupes et des vivres Imagawa, prêts pour un long séjour. Rien n'indique qu'un seigneur voisin enverra de l'aide.`,
      adv: {
        c: `En infériorité numérique, la règle est de tenir le château. Les Imagawa manqueront de vivres et se retireront tôt ou tard.`,
        a: `Sortons avec toutes nos forces cette nuit et affrontons-les à la frontière. Si nous attendons, les fortins tomberont.`,
        d: `Ils sont plusieurs fois plus nombreux. Nos chances sont faibles en campagne comme en siège. La meilleure espérance est de cacher notre jeu jusqu'à ce que l'ennemi montre une faiblesse.`
      },
      flawWhy: `Minerva a supposé qu'une armée loin de chez elle se retirerait bientôt. En réalité, les Imagawa tenaient des châteaux et des vivres en Owari et pouvaient rester longtemps.`,
      opt: [
        { l: `Tenir dans le château de Kiyosu`, d: `Renforcer les défenses du château et attendre le retrait de l'armée Imagawa.`,
          ok: `Les défenses du château sont solides. Mais les hommes des fortins commencent à se sentir abandonnés.`,
          ng: `L'armée Imagawa a pris les fortins un à un et commencé à se refermer sur Kiyosu. Le moral baisse de jour en jour.`,
          tl: `Nobunaga tient le château de Kiyosu. L'armée Imagawa prend les fortins d'Owari l'un après l'autre.` },
        { l: `Ne rien révéler et guetter le moment`, d: `Renvoyer les vassaux chez eux sans décision. Rester prêt à agir dès que le plan ennemi sera clair.`,
          ok: `Le conseil de guerre s'est terminé en propos anodins. Les anciens sont partis inquiets, mais rien du plan Oda n'est parvenu aux Imagawa.`,
          ng: `Les anciens ont chuchoté : « Quand la chance s'épuise, même le miroir de la sagesse se voile. » L'inquiétude gagne le clan.` },
        { l: `Sortir avec toute l'armée cette nuit`, d: `Rassembler tous les hommes possibles et marcher de nuit vers les fortins de la frontière.`,
          ok: `Les hommes sont partis avec ardeur, mais les rangs se sont disloqués sur les routes obscures. Vous affronterez la grande armée avec des soldats épuisés.`,
          ng: `Des éclaireurs Imagawa ont repéré la marche de nuit. La grande armée attendait, et vous avez perdu beaucoup d'hommes.`,
          tl: `Nobunaga sort de nuit. L'armée Imagawa, qui l'attendait, lui inflige de lourdes pertes.` }
      ],
      hist: `Selon le Shinchō Kōki, la chronique de la vie de Nobunaga, celui-ci ne parla pas de la guerre ce soir-là. Il tint des propos anodins et renvoya ses vassaux chez eux. Les anciens auraient remarqué, consternés : « Quand la chance s'épuise, même le miroir de la sagesse se voile. » Personne ne sait ce que Nobunaga pensait cette nuit-là : tenir le château ou sortir.`,
      lesson: `En infériorité numérique, cachez votre jeu pour pouvoir choisir le moment d'agir. Mais le silence a un prix : l'inquiétude de ceux qui vous suivent.`,
      histTl: `N'a rien révélé au conseil de guerre et a renvoyé les vassaux chez eux`
    },
    {
      clock: `19e jour du 5e mois, avant l'aube`,
      title: `Les fortins sont attaqués`,
      sit: `Avant l'aube, des messagers arrivent des fortins de Marune et de Washizu. L'attaque Imagawa a commencé. Les troupes de Matsudaira Motoyasu assaillent Marune. Il y a environ 12 km de Kiyosu à Atsuta, et les fortins sont plus loin encore. Vos vassaux ne sont pas tous arrivés au château.`,
      rep: [
        { f: `Messager du fortin de Marune`, t: `L'ennemi attaque depuis avant l'aube. Les hommes du fortin se battent avec acharnement.` },
        { f: `Officier de la garde du château`, t: `Beaucoup de vassaux sont encore chez eux. Il faudra du temps pour rassembler tout le monde.` },
        { f: `Un des courriers`, t: `Les fortins sont solides. Ils tiendront au moins deux ou trois jours. Inutile de se précipiter.`, why: `Les fortins de Marune et de Washizu tombèrent tous deux avant midi le 19. Sakuma Morishige et d'autres commandants furent tués. Attendre ne les aurait pas sauvés. Cela aurait coûté à Nobunaga sa chance de frapper.` }
      ],
      inv: `Vous avez réinterrogé le messager. L'ennemi est bien des fois plus nombreux que la garnison. Sa réponse : le fortin ne tiendra pas longtemps.`,
      adv: {
        c: `Nous ne pouvons pas abandonner les hommes des fortins. Envoyons-leur tout de suite des secours.`,
        a: `Si vous partez vous-même, les hommes suivront. Pas le temps d'attendre que tous soient là.`,
        d: `Plus nous avons d'hommes, plus nos chances sont grandes. Un rapport dit que les fortins tiendront deux ou trois jours. Attendons que toute l'armée soit prête.`
      },
      flawWhy: `Laplace a intégré à ses calculs une affirmation sans fondement : « les fortins tiendront des jours ». Chaque instant passé à attendre cède l'initiative à l'ennemi.`,
      opt: [
        { l: `Partir avec peu, rallier à Atsuta`, d: `Ne pas attendre tout le monde. Partir le premier. Fixer le rendez-vous à Atsuta et y rassembler ceux qui suivent.`,
          ok: `Vous avez dansé l'Atsumori, avalé un bol de riz debout et pris la route. Arrivé à Atsuta, vous avez vu les hommes affluer les uns après les autres.`,
          ng: `Vous êtes parti, mais les hommes derrière vous tardent à rejoindre. L'attente à Atsuta se prolonge.` },
        { l: `Attendre toute l'armée à Kiyosu`, d: `Ne partir qu'une fois tous rassemblés et les rangs formés.`,
          ok: `L'armée s'est rassemblée, mais il était près de midi quand vous êtes parti. Les fortins étaient déjà tombés.`,
          ng: `Pendant que vous attendiez, les deux fortins sont tombés et l'armée Imagawa a avancé son pion suivant. La rumeur s'est répandue : « Notre seigneur ne bouge pas. »`,
          tl: `Nobunaga attend son armée à Kiyosu. Les fortins tombent, et il manque sa chance.` },
        { l: `Envoyer les hommes présents au secours`, d: `Envoyer en avant les troupes déjà au château pour aider à défendre les fortins.`,
          ok: `Les renforts ont atteint les fortins mais ont été repoussés par le nombre.`,
          ng: `La petite troupe de secours a été encerclée par les Imagawa avant d'atteindre les fortins.`,
          tl: `Nobunaga envoie une petite troupe au secours des fortins. Les Imagawa la bloquent.` }
      ],
      hist: `Selon le Shinchō Kōki, en apprenant que les fortins étaient attaqués, Nobunaga dansa un passage de la ballade dramatique Atsumori : « Les cinquante ans d'une vie d'homme, comparés au royaume des cieux, ne sont qu'un rêve et une illusion. » Il revêtit son armure, mangea debout et partit. On dit que seule une poignée de cavaliers l'accompagna d'abord. Quand il atteignit Atsuta, de la fumée montait du côté de Marune et de Washizu.`,
      lesson: `Attendre que tout le monde soit là n'est pas toujours le meilleur choix. Si le chef bouge, les autres suivront. Fixez un rendez-vous, et vous aurez la vitesse et le nombre.`,
      histTl: `A dansé l'Atsumori et est parti. A rassemblé l'armée à Atsuta.`
    },
    {
      clock: `19e jour du 5e mois, matin`,
      title: `Le fortin de Zenshōji`,
      sit: `D'Atsuta, vous êtes passé par le fortin de Tange et entré dans le fortin de Zenshōji, face au château de Narumi. La nouvelle est arrivée : Marune et Washizu sont tous deux tombés. Les hommes qui vous ont suivi se rassemblent à Zenshōji. Le château de Narumi, juste devant vous, est tenu par les troupes Imagawa. Vous ignorez toujours où se trouve le gros de l'armée d'Imagawa Yoshimoto.`,
      rep: [
        { f: `Chef des éclaireurs`, t: `Le gros des Imagawa semble avoir quitté le château de Kutsukake vers l'ouest. Sa destination n'est pas claire.` },
        { f: `Commandant du fortin`, t: `Nous avons encore moins de 2 000 hommes ici.` },
        { f: `Un des vassaux`, t: `Le château de Narumi est peu défendu. Un assaut vigoureux et il tombera.`, why: `Le château de Narumi était tenu par Okabe Motonobu, un commandant de premier plan des Imagawa. Même après la mort de Yoshimoto, Okabe ne céda pas le château. On dit qu'il ne le remit qu'en échange de la tête de Yoshimoto. Une attaque aurait coûté à Nobunaga ses rares hommes au pied des murailles.` }
      ],
      inv: `Vous avez envoyé des éclaireurs observer le château de Narumi. Ses défenses sont solides, et son commandant est Okabe Motonobu, bien connu chez les Imagawa.`,
      adv: {
        c: `Tant que nous sommes peu nombreux, restons ici et rassemblons des hommes. Envoyons des éclaireurs trouver le gros de l'ennemi.`,
        a: `Le château de Narumi est peu tenu. Prenons le château devant nous et brisons le point d'appui ennemi.`,
        d: `La plus grande inconnue, la position du gros de l'armée, reste à établir. Améliorons d'abord la précision de nos renseignements.`
      },
      flawWhy: `Ares a gobé un rapport non vérifié selon lequel Narumi était « peu défendu ». Si vos rares hommes s'épuisent dans un siège, il ne restera rien pour combattre le gros de l'armée.`,
      opt: [
        { l: `Attaquer le château de Narumi`, d: `Prendre le château Imagawa devant vous et briser le point d'appui ennemi.`,
          ok: `Vous avez percé les défenses extérieures, mais le château n'est pas tombé. Vos hommes sont épuisés.`,
          ng: `Beaucoup d'hommes sont tombés sous les tirs du château. Il ne reste plus de forces pour chercher le gros des Imagawa.`,
          tl: `Nobunaga attaque le château de Narumi sans pouvoir le prendre, et son armée s'use.` },
        { l: `Rassembler à Zenshōji, envoyer des éclaireurs`, d: `Regrouper des hommes au fortin pour grossir vos rangs. En même temps, lancer des éclaireurs à la recherche du gros des Imagawa.`,
          ok: `Les hommes se sont rassemblés au fortin de Zenshōji. Les éclaireurs ont commencé à signaler que le gros des Imagawa semblait se diriger vers Okehazama.`,
          ng: `Les hommes se sont rassemblés, mais les rapports des éclaireurs se contredisent. Vous ne situez toujours pas le gros de l'armée.` },
        { l: `Rentrer défendre Kiyosu`, d: `Les fortins sont tombés. Ne prendre aucun risque. Ramener les hommes à Kiyosu.`,
          ok: `Les hommes sont rentrés sains et saufs à Kiyosu. Mais une ambiance pesante règne chez les vassaux qui ont perdu les fortins.`,
          ng: `Sur le chemin du retour, une rumeur a couru dans tout Owari : « Nobunaga s'est enfui. » Certains songent à changer de camp.`,
          tl: `Nobunaga rentre à Kiyosu. Les seigneurs locaux d'Owari commencent à vaciller.` }
      ],
      hist: `Nobunaga alla d'Atsuta au fortin de Zenshōji en passant par le fortin de Tange, et y rassembla son armée. Le Shinchō Kōki rapporte qu'il avait alors moins de 2 000 hommes. Les deux fortins étaient déjà tombés, et Sakuma Morishige et d'autres commandants avaient été tués.`,
      lesson: `Avant de saisir la proie devant vous, vérifiez où se trouve votre véritable objectif. Réservez vos forces limitées au seul point qui compte le plus.`,
      histTl: `A rassemblé l'armée au fortin de Zenshōji`
    },
    {
      clock: `19e jour du 5e mois, vers midi`,
      title: `Vers le fortin de Nakajima`,
      sit: `Sassa Masatsugu et Senshū Suetada ont attaqué l'avant-garde Imagawa avec environ 300 hommes. Ils ont été repoussés, et la nouvelle est arrivée que tous deux ont été tués. Vous songez à avancer jusqu'au fortin de Nakajima. Vos anciens disent : « La route de Nakajima est un sentier unique à travers des rizières profondes. L'ennemi verra combien nous sommes peu. » Ils ont saisi la bride de votre cheval pour vous arrêter.`,
      rep: [
        { f: `Vassal ancien`, t: `La route du fortin de Nakajima est un sentier unique entre des rizières profondes. Si nous bougeons, l'ennemi verra combien nous avons peu d'hommes.` },
        { f: `Chef des éclaireurs`, t: `Le gros des Imagawa semble s'être arrêté près de la colline d'Okehazama-yama.` },
        { f: `Soldat revenu en fuyant`, t: `Les troupes Imagawa qui ont tué le seigneur Sassa foncent sur nous avec toute leur armée !`, why: `Sassa et Senshū furent tués par une partie de l'avant-garde Imagawa. Le gros des Imagawa serait resté à ce moment près d'Okehazama-yama. Aux yeux de soldats battus, l'ennemi paraît toujours plus nombreux qu'il ne l'est.` }
      ],
      inv: `Vous avez envoyé un autre éclaireur vérifier. Aucune grande armée ne fond sur vous. Le gros des Imagawa semble toujours près d'Okehazama-yama.`,
      adv: {
        c: `Le seigneur Sassa et les autres ont été tués, et l'ennemi approche. Replions-nous et regroupons-nous à Kiyosu.`,
        a: `Plus nous avançons, plus vite nous atteindrons le gros de l'armée. Si nous hésitons, l'occasion s'évanouira.`,
        d: `Aller à Nakajima a une forte probabilité de révéler nos effectifs. Le choix rationnel est d'attendre ici que la position du gros soit certaine.`
      },
      flawWhy: `Minerva a cru tel quel le rapport des soldats battus. Seule une partie de l'avant-garde avançait. Le gros de l'armée n'avait pas bougé.`,
      opt: [
        { l: `Écarter les vassaux, gagner Nakajima`, d: `Repousser leurs mains, prendre le sentier unique à travers les rizières et entrer dans le fortin de Nakajima. Réduire d'un coup la distance avec le gros ennemi.`,
          ok: `Vous êtes entré dans le fortin de Nakajima. Les Imagawa ne semblent pas se soucier d'une si petite troupe. Vous êtes maintenant plus près du gros de l'armée.`,
          ng: `Des éclaireurs Imagawa ont clairement vu votre colonne sur le sentier. L'avant-garde ennemie s'est retournée et commence à se retrancher.` },
        { l: `Rester à Zenshōji et situer l'ennemi`, d: `Cacher vos faibles effectifs et attendre les éclaireurs. Découvrir où est le gros et comment il bouge, puis frapper d'un seul coup.`,
          ok: `Les éclaireurs sont revenus l'un après l'autre : le gros des Imagawa se reposait à Okehazama-yama. Vous pouvez choisir votre axe d'attaque sans révéler vos effectifs.`,
          ng: `Le temps a filé pendant l'attente. Les hommes s'agacent de ne pas pouvoir avancer.`,
          tl: `Nobunaga attend ses éclaireurs à Zenshōji et ne bouge qu'après avoir situé le gros des Imagawa.` },
        { l: `Se replier et se regrouper à Kiyosu`, d: `Sassa et Senshū morts, impossible de combattre avec les hommes que vous avez.`,
          ok: `Les hommes sont rentrés à Kiyosu. Mais avec la perte des fortins et de l'avant-garde, un sentiment de défaite pèse sur le clan.`,
          ng: `L'avant-garde Imagawa vous a rattrapé sur le chemin du retour. L'arrière-garde a été taillée en pièces, et le reste des hommes s'est dispersé.`,
          tl: `Après la mort de Sassa et de Senshū, Nobunaga replie son armée.` }
      ],
      hist: `Selon le Shinchō Kōki, les anciens saisirent la bride de son cheval, mais Nobunaga les écarta et gagna le fortin de Nakajima. Il voulut ensuite pousser plus loin depuis Nakajima. Il aurait encouragé ses hommes en disant à peu près : « L'ennemi a passé la nuit à porter du ravitaillement à Ōdaka et il est épuisé. Nous sommes frais. » L'avance finit par payer, mais c'était aussi une manœuvre risquée qui montrait à l'ennemi combien il avait peu d'hommes.`,
      lesson: `Un coup audacieux qui réussit n'était pas forcément le meilleur. Avec le recul, jugez séparément le résultat et la qualité de la décision.`,
      histTl: `A écarté ses vassaux et avancé jusqu'au fortin de Nakajima`
    },
    {
      clock: `19e jour du 5e mois, début d'après-midi`,
      title: `L'averse`,
      sit: `Le ciel s'assombrit soudain, et une pluie violente se met à tomber, comme si l'on jetait des pierres et de la glace. Dans la pluie et le vent, les deux camps se distinguent mal. Les éclaireurs signalent que le gros d'Imagawa Yoshimoto se repose près d'Okehazama-yama. Vous avez moins de 2 000 hommes. Quand la pluie cessera, l'ennemi pourra aussi vous voir.`,
      rep: [
        { f: `Chef des éclaireurs`, t: `Le gros des Imagawa a établi son camp près d'Okehazama-yama et se repose. Ils semblent détendus.` },
        { f: `Un des soldats`, t: `La pluie fouette le visage de l'ennemi. Il ne doit pas bien nous voir.` },
        { f: `Un des vassaux`, t: `Le gros des Imagawa a déjà quitté Okehazama-yama et est entré au château d'Ōdaka. Si nous attaquons maintenant, nous frapperons dans le vide.`, why: `Le gros de Yoshimoto se serait encore trouvé près d'Okehazama-yama à ce moment. Si Nobunaga avait cru ce rapport et s'était replié, il aurait manqué une chance qui ne se serait jamais représentée.` }
      ],
      inv: `Vous avez renvoyé des éclaireurs sous la pluie. Les bannières du gros des Imagawa sont toujours près d'Okehazama-yama.`,
      adv: {
        c: `Frappez une partie de l'avant-garde et retirez-vous. Nous gardons nos hommes et sauvons la face. S'enfoncer vers leur quartier général est trop dangereux.`,
        a: `Dès que la pluie cesse, chargeons droit sur le quartier général de Yoshimoto.`,
        d: `Ils sont plus de dix fois plus nombreux. Un rapport signale en outre que le gros est parti pour Ōdaka. En espérance de gain, le retrait est le choix rationnel.`
      },
      flawWhy: `Laplace n'a comparé que la taille totale des armées. Les hommes gardant Yoshimoto à son quartier général au repos étaient bien moins nombreux que l'armée entière. Et le rapport sur le départ du gros n'a jamais été vérifié.`,
      opt: [
        { l: `Charger Yoshimoto dès la fin de la pluie`, d: `Réunir tous les hommes et, dès que la pluie cesse, attaquer le quartier général et rien d'autre.`,
          ok: `La pluie cessant, vos hommes ont chargé. Le quartier général Imagawa s'est effondré, et Yoshimoto a tenté de fuir, gardé par quelques centaines d'hommes. Hattori Koheita l'a frappé de sa lance, et Mōri Shinsuke a pris sa tête.`,
          ng: `La charge a atteint le quartier général, mais les gardes de Yoshimoto se battent avec fureur. Vos soldats tombent les uns après les autres.` },
        { l: `Frapper l'avant-garde puis se retirer`, d: `Ne pas s'enfoncer vers le quartier général. Battre l'ennemi le plus proche et sauver la face.`,
          ok: `Vous avez entamé une partie de l'avant-garde et vous êtes retiré. Mais la grande armée Imagawa reste intacte.`,
          ng: `Pendant que vous attaquiez l'avant-garde, la pluie a cessé et le gros des Imagawa est venu à son secours. Vous vous êtes retiré après de lourdes pertes.`,
          tl: `Nobunaga ne frappe que l'avant-garde Imagawa et se retire. Le gros de l'armée reste intact.` },
        { l: `Se replier et attendre une autre chance`, d: `Le gros est peut-être déjà parti pour Ōdaka. Profiter de la pluie pour couvrir le repli.`,
          ok: `Les hommes sont rentrés sains et saufs. Mais l'armée Imagawa s'est enfoncée plus avant en Owari, et une telle occasion ne s'est jamais représentée.`,
          ng: `Après le repli, vous avez appris que le gros était encore à Okehazama-yama. Vos vassaux sont profondément découragés.`,
          tl: `Nobunaga se retire à la faveur de la pluie. L'armée Imagawa s'enfonce plus avant en Owari.` }
      ],
      hist: `Selon le Shinchō Kōki, quand la pluie cessa, Nobunaga saisit lui-même une lance et attaqua en poussant un grand cri. Le quartier général Imagawa s'effondra. Yoshimoto tenta de fuir, gardé par environ 300 cavaliers, mais Hattori Koheita le frappa de sa lance et Mōri Shinsuke prit sa tête. On ne sait pas clairement quel itinéraire Nobunaga suivit pour atteindre le quartier général. L'idée qu'il contourna la colline pour une attaque surprise s'est répandue par des études de l'ère Meiji. Ces dernières années, la thèse d'une attaque frontale, fondée sur le Shinchō Kōki, a aussi gagné du terrain, et les avis restent partagés. On raconte également que Yanada Masatsuna reçut la plus haute récompense pour avoir signalé la position du gros des Imagawa, mais ce récit n'apparaît que dans des écrits postérieurs.`,
      lesson: `Pour vaincre une grande armée, ne combattez pas l'armée entière. Trouvez le seul point qui décide de la bataille et mettez-y toute votre force.`,
      histTl: `A chargé le quartier général après l'averse et tué Imagawa Yoshimoto`
    }
  ]
};

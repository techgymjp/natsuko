window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tylenol = {
  title: `Les empoisonnements au Tylenol`,
  sub: `La décision des 31 millions de flacons`,
  year: `Septembre à novembre 1982`,
  place: `Siège de Johnson & Johnson, New Brunswick, New Jersey`,
  role: `Président de Johnson & Johnson`,
  roleNote: `À la place de James Burke`,
  meters: [`Sécurité des consommateurs`, `Confiance du public`, `Survie de l'entreprise`],
  intro: [
    `1982. L'antalgique Tylenol est l'un des médicaments les plus utilisés dans les foyers américains.`,
    `Il détient plus d'un tiers de son marché et constitue un pilier des bénéfices de l'entreprise.`,
    `L'entreprise possède un texte intitulé « Notre Credo », rédigé par un membre de la famille fondatrice. La première responsabilité qu'il cite concerne les personnes qui utilisent ses produits.`,
    `Vous en êtes le président. Une nouvelle incroyable vient d'arriver de la région de Chicago.`
  ],
  endings: [
    { title: `La confiance retrouvée`, text: `Le Tylenol est revenu dans les rayons et les clients sont revenus. Votre gestion de la crise a renforcé la confiance du public dans l'entreprise.` },
    { title: `Un nom abîmé`, text: `L'entreprise a survécu. Mais les consommateurs se sont longtemps souvenus de vos hésitations.` },
    { title: `La confiance s'effondre`, text: `Le nom Tylenol est resté associé au poison jusqu'à sa disparition.` }
  ],
  epilogue: `Dans l'histoire, en quelques jours à partir de la fin septembre 1982, sept personnes sont mortes dans la région de Chicago après avoir pris des gélules de Tylenol contenant du cyanure. L'entreprise a rappelé environ 31 millions de flacons dans tout le pays, pour un coût évalué à environ 100 millions de dollars. En novembre, elle a relancé le Tylenol dans un nouvel emballage à trois scellés, et sa part de marché s'est nettement redressée en un an environ. L'affaire a fait de l'emballage inviolable la norme du secteur, et une loi fédérale contre l'altération des produits a suivi. Lorsqu'un autre cas d'altération s'est produit en 1986, l'entreprise a cessé définitivement de vendre des gélules. L'auteur des empoisonnements de 1982 n'a jamais été identifié.`,
  turns: [
    {
      clock: `30 septembre 1982`,
      title: `La première alerte`,
      sit: `Depuis environ deux jours, plusieurs personnes sont mortes subitement près de Chicago. Parmi elles, une fillette de 12 ans et trois membres d'une même famille. Les autorités chargées de ces décès ont remarqué que toutes les victimes avaient pris des gélules de Tylenol Extra-Fort. On aurait trouvé du cyanure dans les gélules. Les journalistes n'arrêtent pas d'appeler.`,
      rep: [
        { f: `Relations publiques`, t: `Les gélules en cause semblent provenir d'un même numéro de lot. Des chaînes de télévision de tout le pays commencent à diffuser la nouvelle.` },
        { f: `Service commercial`, t: `Il n'est pas établi que le Tylenol ait causé ces morts. Ce n'est très probablement qu'une coïncidence. Faire du bruit ne fera que nuire aux ventes.`, why: `Des gélules contenant du cyanure avaient été trouvées dans les flacons près des victimes. Il était bien trop tard pour parler de coïncidence.` },
        { f: `Affaires médicales`, t: `Même une faible quantité de cyanure peut tuer en quelques minutes. Si les gens prennent les flacons qu'ils ont chez eux, il y aura d'autres morts.` }
      ],
      inv: `Vous avez vérifié directement auprès des autorités de Chicago. Des gélules au cyanure ont été trouvées dans les flacons utilisés par les victimes. Ce n'est pas une coïncidence.`,
      adv: {
        c: `Même sans connaître la cause, des gens meurent. Dites d'abord à tous d'arrêter d'en prendre et rappelez ce lot.`,
        a: `Agissons les premiers. Si l'entreprise lance elle-même l'alerte, c'est nous qui maîtrisons le récit.`,
        d: `Ce médicament se vend à des dizaines de millions de flacons par an. Statistiquement, une poignée de morts peut très bien être une coïncidence. Attendons que les faits soient établis.`
      },
      flawWhy: `Laplace a calculé les probabilités à partir des ventes totales. Il a omis ce qui distinguait ce cas : les victimes avaient pris le même produit dans la même région.`,
      opt: [
        { l: `Lancer l'alerte et rappeler le lot`, d: `Former une cellule de crise. Demander aux consommateurs de ne plus prendre le produit, rappeler le lot concerné et retirer les publicités télévisées.`,
          ok: `L'entreprise a lancé elle-même l'alerte et ouvert une ligne téléphonique. La presse a rapporté qu'elle ne cachait rien.`,
          ng: `L'alerte a été lancée, mais les informations étaient confuses, et de nombreux magasins ont été plongés dans le désordre.` },
        { l: `Se taire tant que les faits sont incertains`, d: `Attendre l'enquête officielle et répondre seulement « enquête en cours » d'ici là.`,
          ok: `L'enquête a avancé. Mais pendant tout ce temps, les flacons sont restés sur les étagères des foyers.`,
          ng: `Le silence a été pris pour une dissimulation. L'inquiétude des consommateurs a persisté et les rumeurs se sont répandues.`,
          tl: `L'entreprise garde le silence, et les flacons restés dans les foyers ne sont pas rappelés.` },
        { l: `Affirmer que « le produit n'a aucun défaut »`, d: `Souligner que le contrôle qualité des usines est irréprochable et limiter les pertes de ventes.`,
          ok: `Les ventes ont tenu un temps. Mais des articles ont ensuite jugé cette déclaration prématurée.`,
          ng: `Juste après la déclaration, une nouvelle victime a été signalée. La parole de l'entreprise a perdu toute crédibilité.`,
          tl: `L'entreprise affirme que le produit est sûr. Une nouvelle victime est signalée aussitôt après.` }
      ],
      hist: `Burke a créé une cellule de crise au sein de l'entreprise. Celle-ci a demandé aux consommateurs de ne plus prendre le produit, rappelé le lot concerné et retiré ses publicités pour le Tylenol. Elle a aussi répondu aux questions de la presse et des autorités.`,
      lesson: `Tant que la cause est inconnue, bloquez d'abord les voies par lesquelles le mal peut se propager. Certaines situations ne permettent pas de confirmer d'abord et d'agir ensuite.`,
      histTl: `Alerte lancée, lot rappelé et publicités arrêtées`
    },
    {
      clock: `Début octobre 1982`,
      title: `L'usine ou le magasin ?`,
      sit: `Le bilan atteint sept morts. Tous les flacons contenant des gélules empoisonnées ont été vendus dans des magasins autour de Chicago. La grande question est de savoir où le poison a été introduit. Si c'est à l'intérieur d'une usine, des flacons dans tout le pays sont dangereux. Si c'est après leur arrivée en magasin, quelqu'un les a achetés, y a ajouté du poison et les a remis en rayon. Une conférence de presse approche.`,
      rep: [
        { f: `Production`, t: `Les flacons empoisonnés comprennent des produits de deux usines distinctes, l'une en Pennsylvanie et l'autre au Texas.` },
        { f: `Directeur d'usine`, t: `Il n'y a pas le moindre cyanure dans nos usines. À la conférence de presse, vous pouvez affirmer catégoriquement que le poison a été introduit hors de l'usine.`, why: `En réalité, une petite quantité de cyanure était utilisée dans un laboratoire de contrôle qualité de l'usine. Elle était tenue à l'écart de la production, mais l'affirmation « aucun cyanure » était fausse, et l'entreprise dut ensuite la corriger.` },
        { f: `Avocat-conseil`, t: `Évitez tout propos pouvant passer pour une reconnaissance de responsabilité de l'entreprise. Il y a un risque de procès.` }
      ],
      inv: `Vous avez fait vérifier un à un les registres de stock de l'usine. Le laboratoire de contrôle qualité détenait une petite quantité de cyanure pour des analyses. Elle était conservée loin de la zone de production.`,
      adv: {
        c: `Ne dites que ce que nous savons, et corrigeons nous-mêmes toute erreur. Si l'on découvre un seul mensonge, chacun de nos mots sera mis en doute.`,
        a: `Le directeur d'usine dit qu'il n'y en a aucun. Déclarez avec force que l'usine n'y est pour rien et protégez le nom de l'entreprise.`,
        d: `Pour réduire au minimum le risque de procès, il est rationnel d'en dire moins. Gardons le silence jusqu'à la fin de l'enquête.`
      },
      flawWhy: `Ares voulait reprendre les propos du directeur d'usine sans les vérifier. Si « aucun cyanure » se révélait faux, toutes les autres déclarations de l'entreprise seraient mises en doute.`,
      opt: [
        { l: `Déclarer que l'usine n'y est pour rien`, d: `Affirmer catégoriquement en conférence de presse : « Il n'y a pas le moindre cyanure dans nos usines. Le poison a été introduit à l'extérieur. »`,
          ok: `La conférence de presse a fait forte impression. Mais les journalistes veulent voir eux-mêmes l'intérieur de l'usine.`,
          ng: `Quelques jours plus tard, on a appris que le laboratoire de l'usine détenait du cyanure. L'entreprise a été accusée de mentir.`,
          tl: `L'entreprise affirme qu'il n'y a pas de cyanure dans ses usines. On révèle ensuite qu'un laboratoire en détenait.` },
        { l: `Dire les faits et corriger soi-même ses erreurs`, d: `Ouvrir les usines aux enquêteurs. Expliquer que des produits de deux usines sont concernés et annoncer soi-même la présence de cyanure au laboratoire.`,
          ok: `Les produits venaient d'usines distinctes et les victimes se trouvaient uniquement dans la région de Chicago. L'enquête a penché pour une altération après l'arrivée en magasin. La presse a salué la franchise de l'entreprise.`,
          ng: `La nouvelle du laboratoire a un temps éveillé les soupçons. Mais comme l'entreprise l'avait annoncée elle-même, cela n'a pas tourné à la défiance profonde.` },
        { l: `Se taire jusqu'aux résultats`, d: `Se préparer aux procès et limiter les conférences de presse au strict minimum.`,
          ok: `Aucun faux pas juridique. Mais la presse a commencé à écrire que l'entreprise restait introuvable.`,
          ng: `Pendant ce silence, la rumeur s'est répandue que l'usine elle-même était en cause.`,
          tl: `L'entreprise fuit la presse, et la rumeur d'un accident à l'usine se répand.` }
      ],
      hist: `L'entreprise a coopéré à l'enquête. Les flacons empoisonnés venaient d'usines distinctes, et les victimes étaient concentrées autour de Chicago. Cela désignait une altération des flacons après leur arrivée en magasin. L'entreprise aurait corrigé sa première déclaration et révélé d'elle-même qu'un laboratoire d'usine détenait une petite quantité de cyanure.`,
      lesson: `En pleine crise, l'exactitude compte plus que la rapidité pour gagner la confiance. Quand vous découvrez une erreur, corrigez-la vous-même avant que quelqu'un d'autre ne la signale.`,
      histTl: `Usines ouvertes aux enquêteurs et erreur corrigée par l'entreprise`
    },
    {
      clock: `5 octobre 1982`,
      title: `Un rappel national`,
      sit: `L'altération a très probablement eu lieu en magasin. Toutes les victimes étaient dans la région de Chicago. Mais en Californie, ce qui semble être une altération de Tylenol par imitation a été signalé. Retirer les gélules de tous les magasins du pays représenterait environ 31 millions de flacons et un coût de l'ordre de 100 millions de dollars. Certains responsables publics se seraient méfiés d'un rappel national, estimant qu'il donnerait à l'empoisonneur le sentiment d'avoir gagné.`,
      rep: [
        { f: `Finances`, t: `Un rappel national amputerait lourdement le bénéfice annuel. En le limitant à une région, la perte ne serait qu'une fraction de cela.` },
        { f: `Relations avec l'État`, t: `Un rappel national est une réaction excessive. Il n'y a presque aucune chance que la même chose se produise hors de Chicago.`, why: `Un cas qui semblait être une imitation avait déjà été signalé hors de Chicago. La méthode étant connue par les médias, cela pouvait arriver dans n'importe quel magasin.` },
        { f: `Ligne consommateurs`, t: `Des appels affluent de tout le pays pour demander si les flacons à la maison sont sûrs. Beaucoup veulent échanger leurs gélules contre des comprimés.` }
      ],
      inv: `Vous avez fait rassembler des rapports de tout le pays. Le cas de Californie semble être une imitation, et la méthode est largement connue par les médias. Rien ne permet d'affirmer que les régions hors de Chicago sont sûres.`,
      adv: {
        c: `Les autorités aussi sont prudentes. Limitons le rappel à la région de Chicago, où se trouvaient les victimes, et maintenons les mises en garde ailleurs.`,
        a: `Rappelez partout et promettez d'échanger les gélules contre des comprimés. Une demi-mesure nous coûtera encore plus de confiance.`,
        d: `Toutes les victimes étaient dans la région de Chicago. Au vu des coûts et des bénéfices, un rappel régional est optimal.`
      },
      flawWhy: `Minerva pensait que suivre la prudence des autorités était le choix avisé. Avec l'apparition d'imitateurs, les flacons restés dans les foyers devenaient le plus grand danger.`,
      opt: [
        { l: `Rappeler les gélules dans tout le pays`, d: `Retirer les gélules de Tylenol de tous les magasins du pays. Proposer d'échanger gratuitement contre des comprimés les gélules conservées chez soi.`,
          ok: `Environ 31 millions de flacons ont été rappelés. La perte a été énorme, mais on a vu que l'entreprise faisait passer les consommateurs d'abord.`,
          ng: `Le rappel a coûté plus cher que prévu et l'action a chuté. Les consommateurs ont pourtant été protégés.` },
        { l: `Ne rappeler que dans la région de Chicago`, d: `Retirer le produit des magasins de la région touchée et maintenir les mises en garde ailleurs.`,
          ok: `La perte a été contenue. Mais ailleurs, les consommateurs regardent avec inquiétude les flacons en magasin.`,
          ng: `Une altération a été découverte dans un autre État. On a vivement demandé à l'entreprise pourquoi elle n'avait pas rappelé partout.`,
          tl: `Le rappel est limité à la région de Chicago. Une altération est découverte dans un autre État.` },
        { l: `Pas de rappel : alertes et contrôles`, d: `Renforcer les inspections en magasin et demander aux consommateurs d'examiner leurs flacons.`,
          ok: `Par chance, il n'y a pas eu de nouvelles victimes. Mais l'attitude de l'entreprise a été très critiquée.`,
          ng: `Un flacon a échappé aux contrôles en magasin, et de nouvelles victimes ont suivi.`,
          tl: `Pas de rappel, seulement des contrôles en magasin. De nouvelles victimes suivent.` }
      ],
      hist: `Vers le 5 octobre, l'entreprise a décidé de rappeler les gélules de Tylenol dans tout le pays. Le rappel aurait porté sur environ 31 millions de flacons, pour un coût d'environ 100 millions de dollars. L'entreprise a proposé d'échanger contre des comprimés les gélules conservées à la maison.`,
      lesson: `Quand vous mettez en balance des vies et des coûts, comparez ce que vous perdriez dans le pire des cas. Dans une crise où des imitateurs peuvent surgir, la zone déjà frappée n'est pas la seule menacée.`,
      histTl: `Rappel national d'environ 31 millions de flacons de gélules`
    },
    {
      clock: `Mi-octobre 1982`,
      title: `Abandonner la marque ?`,
      sit: `Le rappel est terminé. Mais la part de marché du Tylenol serait tombée de plus d'un tiers à moins de 10 %. Beaucoup de publicitaires affirment que ce nom ne se vendra plus jamais. Repartir avec un nouveau nom ou revenir sous celui de Tylenol ? L'empoisonneur n'a pas été arrêté.`,
      rep: [
        { f: `Agence de publicité`, t: `Un nom associé au poison ne s'en remet jamais. Vous devriez repartir avec un nouveau nom.`, why: `Les études de l'entreprise montraient que beaucoup de consommateurs ne la tenaient pas pour responsable, et beaucoup disaient qu'ils reviendraient une fois le produit sûr. De fait, le Tylenol a reconquis une grande partie de sa part sans changer de nom.` },
        { f: `Études de marché`, t: `La plupart des consommateurs voient l'entreprise comme une victime. Beaucoup disent qu'ils reviendront une fois la sécurité démontrée.` },
        { f: `Relations publiques`, t: `Des journaux télévisés demandent que le président vienne en personne.` }
      ],
      inv: `Vous avez examiné de près les études de marché. Beaucoup d'anciens utilisateurs disent qu'ils rachèteront une fois l'emballage sûr.`,
      adv: {
        c: `Garder le nom montre que nous ne fuyons pas. Vous devriez paraître en public et vous expliquer vous-même.`,
        a: `Abandonner ce nom maintenant, c'est offrir la victoire à l'empoisonneur. Reconquérons-le de front.`,
        d: `L'image favorable de la marque a fortement chuté. Les données passées montrent qu'un nouveau nom se rétablit plus vite.`
      },
      flawWhy: `Laplace n'a regardé que la chute de l'image de marque. Il a omis les études montrant que les consommateurs voyaient l'entreprise comme une victime, non comme une coupable.`,
      opt: [
        { l: `Garder le nom et s'expliquer en public`, d: `Aller vous-même à la télévision expliquer les faits et la réaction de l'entreprise. Garder le nom et promettre son retour sous une forme sûre.`,
          ok: `Burke est passé dans les journaux télévisés et a parlé avec franchise. Chez les consommateurs est née l'idée qu'ils attendaient le retour du Tylenol.`,
          ng: `Ses apparitions ont été bien accueillies, mais les ventes ne sont pas revenues tout de suite.` },
        { l: `Repartir avec un nouveau nom`, d: `Abandonner un nom lié au souvenir du poison.`,
          ok: `Le nouveau nom a été accepté sans confusion. Mais beaucoup de clients fidèles se sont éloignés.`,
          ng: `Personne ne connaissait le nouveau nom, et il n'est resté que l'impression d'une entreprise qui avait changé de nom pour fuir.`,
          tl: `Le nom Tylenol est abandonné au profit d'une nouvelle marque.` },
        { l: `Se faire oublier jusqu'au calme`, d: `Attendre que la presse se lasse, puis revenir discrètement avec le temps.`,
          ok: `Le tumulte s'est apaisé. Mais les antalgiques concurrents avaient rempli les rayons.`,
          ng: `Pendant que l'entreprise se taisait, les concurrents ont pris les clients du Tylenol.`,
          tl: `L'entreprise garde le silence, et les antalgiques concurrents envahissent les rayons.` }
      ],
      hist: `Burke n'a pas renoncé au nom Tylenol. Il est apparu dans des journaux télévisés et ailleurs pour expliquer la réaction de l'entreprise. Les études de celle-ci montraient aussi que beaucoup de consommateurs reviendraient une fois la sécurité démontrée.`,
      lesson: `« Tout le monde le dit » n'est pas la même chose que ce que montrent les données. Avant de décider, vérifiez ce que disent les clients eux-mêmes.`,
      histTl: `Nom Tylenol conservé, le président s'explique lui-même à la télévision`
    },
    {
      clock: `Novembre 1982`,
      title: `La relance`,
      sit: `Le moment est venu de remettre le Tylenol en magasin. La question est de savoir si vous pouvez le ramener sous une forme qui ne permette plus jamais la même méthode. Rendre l'emballage inviolable demandera des efforts et de l'argent. Entre-temps, les antalgiques concurrents ont gagné des parts.`,
      rep: [
        { f: `Ingénieur emballage`, t: `Collez les rabats de la boîte, entourez le col du flacon de plastique et scellez l'ouverture avec de l'aluminium. Avec trois scellés, toute ouverture laisse forcément une trace.` },
        { f: `Service commercial`, t: `Les consommateurs oublient déjà l'affaire, même sans nouvel emballage. Remettez-le tout de suite en rayon sous son ancienne forme, et les ventes reviendront.`, why: `Les consommateurs n'avaient pas oublié. Beaucoup disaient qu'ils n'achèteraient pas sans pouvoir constater eux-mêmes que le produit était sûr.` },
        { f: `Représentant des autorités`, t: `La Food and Drug Administration prépare des règles qui imposeraient des emballages inviolables.` }
      ],
      inv: `Vous avez fait interroger des clients en magasin. La plupart se souviennent de l'affaire et disent qu'ils n'achèteront pas si l'emballage ne montre pas qu'il a été ouvert.`,
      adv: {
        c: `Rendez la sécurité visible. Trois scellés coûtent cher, mais c'est le moyen le plus rapide de regagner la confiance.`,
        a: `Les concurrents prennent nos rayons. Revenons au plus vite sous l'ancienne forme.`,
        d: `Attendons que les règles soient fixées. Si tout le secteur supporte le même coût, notre désavantage concurrentiel est nul.`
      },
      flawWhy: `Ares ne regardait que la vitesse de reconquête des rayons. Il a omis ce que l'entreprise perdrait si la même méthode était de nouveau employée.`,
      opt: [
        { l: `Relancer avec un emballage à trois scellés`, d: `Revenir avec un emballage inviolable. Distribuer des bons de réduction et envoyer les commerciaux expliquer les changements aux médecins et aux pharmacies.`,
          ok: `Le Tylenol est revenu en magasin dans son nouvel emballage, et sa part s'est nettement redressée en un an environ. L'emballage révélant toute ouverture est vite devenu la norme du secteur.`,
          ng: `L'emballage a coûté cher et le redressement a pris du temps. Les clients sont pourtant revenus peu à peu.` },
        { l: `Revenir tout de suite avec l'ancien emballage`, d: `Donner la priorité à la reconquête des rayons.`,
          ok: `Les rayons ont été vite reconquis. Mais beaucoup de clients prenaient un flacon puis le reposaient.`,
          ng: `Ce qui semble être une nouvelle altération par imitation a touché un flacon à l'ancien emballage.`,
          tl: `Relance avec l'ancien emballage. Une nouvelle altération par imitation se produit.` },
        { l: `Attendre les règles publiques`, d: `Revenir une fois la norme du secteur fixée, avec un emballage conforme.`,
          ok: `Il est revenu avec un emballage conforme. Mais il était désormais à égalité avec ses rivaux, et ce départ tardif a coûté.`,
          ng: `Pendant votre attente, les concurrents ont verrouillé leurs parts et la place du Tylenol en rayon a rétréci.`,
          tl: `L'attente des règles retarde la relance. Les concurrents prennent des parts de marché.` }
      ],
      hist: `En novembre 1982, l'entreprise a relancé le Tylenol dans un emballage à trois scellés : rabats de boîte collés, bande autour du col du flacon et opercule en aluminium sur l'ouverture. Elle a distribué des bons de réduction, et ses commerciaux sont allés s'expliquer auprès des professionnels de santé. Sa part se serait nettement redressée en un an environ.`,
      lesson: `Pour regagner la confiance, rendre la sécurité visible est plus fort que dire « c'est sûr ».`,
      histTl: `Relance dans un emballage inviolable à trois scellés`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.kurofune = {
  title: `Les Vaisseaux noirs`,
  sub: `Les navires qui réveillèrent un royaume endormi`,
  year: `1853 à 1854`,
  place: `Château d'Edo, Uraga et Yokohama`,
  role: `Conseiller principal du shogunat Tokugawa`,
  roleNote: `À la place d'Abe Masahiro`,
  meters: [`Marge pour éviter la guerre`, `Autorité du shogunat`, `Défense des côtes`],
  intro: [
    `1853. Depuis plus de 200 ans, le Japon n'entretient de relations qu'avec quelques pays étrangers.`,
    `Le shogunat sait que la Chine des Qing a perdu la guerre de l'Opium contre la Grande-Bretagne.`,
    `L'année précédente, le comptoir hollandais de Nagasaki a fait savoir qu'une flotte américaine faisait route vers le Japon.`,
    `Vous êtes Abe Masahiro, le doyen du conseil du shogun. Le 8 juillet 1853, un rapport urgent arrive : d'étranges vaisseaux noirs sont apparus au large d'Uraga.`
  ],
  endings: [
    { title: `Protégé sans un coup de feu`, text: `Sans qu'un seul coup de feu ait été tiré, le pays s'est tenu au seuil d'une ère nouvelle. Vous avez gagné du temps, et vous l'avez mis à profit pour vous préparer.` },
    { title: `Une autorité ébranlée`, text: `La guerre a été évitée. Mais beaucoup ont commencé à douter de la manière dont le shogunat prenait ses décisions.` },
    { title: `Une baie en feu`, text: `Le canon a tonné sur la baie d'Edo. Un conflit engagé sans préparation a laissé de profondes blessures au pays.` }
  ],
  epilogue: `Dans l'histoire, après la convention de Kanagawa, le Japon conclut des accords semblables avec la Grande-Bretagne, la Russie et les Pays-Bas. Abe Masahiro fit avancer les batteries côtières de Shinagawa, la promotion de fonctionnaires compétents et la fondation de l'école navale de Nagasaki. Il mourut en 1857, avant ses quarante ans. L'année suivante, sous le grand conseiller Ii Naosuke, le shogunat signa avec les États-Unis le traité d'amitié et de commerce, qui autorisait les échanges commerciaux.`,
  turns: [
    {
      clock: `8 juillet 1853, la nuit`,
      title: `Des vaisseaux noirs devant Uraga`,
      sit: `Quatre navires de guerre américains ont jeté l'ancre au large d'Uraga. Deux d'entre eux sont des vapeurs, qui avancent en crachant leur propre fumée. L'escadre est commandée par le commodore Perry, chef de l'escadre des Indes orientales. Il dit porter une lettre du président et refuse de se rendre à Nagasaki comme on le lui demande. Le bureau du magistrat d'Uraga réclame des ordres. Il y a onze ans, le shogunat a abandonné son ordre de chasser les navires étrangers. La politique actuelle consiste à leur donner du bois et de l'eau, puis à les renvoyer pacifiquement.`,
      rep: [
        { f: `Magistrat d'Uraga`, t: `L'un de nos officiers s'est approché du navire amiral, mais Perry dit qu'il ne recevra qu'un haut dignitaire.` },
        { f: `Fief chargé de la baie d'Edo`, t: `Nous avons envoyé des troupes garder la côte, mais nous manquons de canons, et ceux que nous avons sont médiocres.` },
        { f: `Responsable de la défense côtière`, t: `Les canons de nos batteries de la baie d'Edo peuvent les chasser sans peine. Il n'y a rien à craindre des navires étrangers.`, why: `Les batteries de la baie d'Edo de l'époque étaient bien plus faibles que les canons des navires américains, en portée comme en puissance. Dans un échange de tirs, les batteries et les villes côtières auraient probablement subi des dégâts à sens unique.` }
      ],
      inv: `Vous avez fait comparer les canons des batteries d'Uraga à ceux des vaisseaux noirs. Les canons des navires portent plus loin et sont bien plus nombreux. La réponse : dans un duel d'artillerie, il n'y a aucune chance de l'emporter.`,
      adv: {
        c: `Si la guerre éclate, les villes de la baie d'Edo brûleront les premières. Il faut traiter l'affaire avec calme et gagner du temps.`,
        a: `On m'assure que nos batteries peuvent les chasser sans peine. Si nous montrons de la faiblesse maintenant, ils en profiteront.`,
        d: `D'après les précédents, les navires étrangers ont obéi quand on leur a dit d'aller à Nagasaki. Suivre les règles est la voie la plus sûre.`
      },
      flawWhy: `Ares a cru l'affirmation selon laquelle les batteries pouvaient « les chasser sans peine ». Personne n'avait réellement comparé les batteries aux canons des vaisseaux noirs.`,
      opt: [
        { l: `Ordonner de chasser les navires`, d: `Ordonner aux batteries d'ouvrir le feu sur les vaisseaux noirs pour les forcer à partir.`,
          ok: `Surprise par les tirs, l'escadre s'est repliée un temps vers le large. Mais Perry a annoncé des représailles et a enfoncé ses navires plus avant dans la baie d'Edo.`,
          ng: `La riposte des vaisseaux noirs a réduit les batteries au silence, et des incendies ont éclaté dans les villages côtiers.`,
          tl: `Le shogunat tire sur les vaisseaux noirs. La riposte américaine ravage la côte.` },
        { l: `Agir avec calme et renforcer la garde côtière`, d: `Ordonner au magistrat d'éviter tout affrontement et de gagner du temps pour décider du sort de la lettre. Faire renforcer la garde de la baie d'Edo par les fiefs.`,
          ok: `Le magistrat a traité les Américains avec calme et gagné du temps. Des gardes ont bordé les rivages de la baie d'Edo.`,
          ng: `Les pourparlers se sont déroulés calmement, mais la rumeur que « les navires étrangers vont attaquer » s'est répandue dans Edo, et la ville est en émoi.` },
        { l: `Exiger encore qu'ils aillent à Nagasaki`, d: `Expliquer que Nagasaki est le seul port pour traiter avec les pays étrangers, et exiger, selon les règles, qu'ils s'y rendent.`,
          ok: `Le magistrat a réitéré sa demande que les navires aillent à Nagasaki. Perry a refusé et envoyé des canots de reconnaissance plus avant dans la baie d'Edo.`,
          ng: `Perry a durci sa position et fait savoir que, si la lettre n'était pas acceptée, il la porterait lui-même à Edo.`,
          tl: `Le shogunat persiste à exiger Nagasaki. L'escadre américaine s'enfonce dans la baie d'Edo.` }
      ],
      hist: `Un officier du magistrat d'Uraga s'approcha du navire amiral Susquehanna, mais Perry ne voulut recevoir qu'un haut dignitaire et refusa d'aller à Nagasaki. Le shogunat choisit d'éviter l'affrontement et ordonna aux fiefs de garder la côte.`,
      lesson: `Si vous adoptez la manière forte sans mesurer la puissance adverse, vous risquez d'arriver à un point de non-retour. Mesurez d'abord l'écart entre ses forces et les vôtres.`,
      histTl: `A évité l'affrontement et renforcé la garde de la baie d'Edo`
    },
    {
      clock: `Vers le 11 juillet 1853`,
      title: `Accepter la lettre ?`,
      sit: `Perry fait savoir que, si la lettre n'est pas acceptée, il fera voile vers Edo pour la remettre lui-même. Ses navires ont pénétré profondément dans la baie d'Edo et ont commencé à la sonder. Le shogun Tokugawa Ieyoshi est alité, malade. Certains au sein du shogunat disent qu'accepter simplement la lettre reviendrait à consentir à l'ouverture du pays.`,
      rep: [
        { f: `Magistrat d'Uraga`, t: `Perry dit que la réponse n'a pas à venir tout de suite. Ce qu'il veut d'abord, c'est que nous acceptions la lettre.` },
        { f: `Magistrat de la ville d'Edo`, t: `Edo est en émoi. Certains sortent voir les vaisseaux noirs, d'autres fuient la ville.` },
        { f: `Spécialiste des précédents`, t: `Il y a sept ans, les navires de Biddle sont simplement repartis quand nous avons refusé de rien accepter. Si nous refusons fermement, celui-ci partira aussi.`, why: `Contrairement à Biddle, Perry était prêt à rester même en cas de refus. Il était venu avec des vapeurs et sondait profondément la baie d'Edo. Si le shogunat avait persisté à refuser, un affrontement aurait pu éclater juste devant Edo.` }
      ],
      inv: `Vous avez demandé au magistrat d'Uraga des détails sur Perry. Contrairement à Biddle, il ne montre aucun signe de vouloir reculer en cas de refus. Ses canots de reconnaissance s'enfoncent toujours plus dans la baie d'Edo.`,
      adv: {
        c: `Acceptons la lettre et disons-leur que nous prendrons notre temps pour répondre. Éviter l'affrontement passe avant tout.`,
        a: `Si nous l'acceptons, renvoyons-leur aussitôt leurs exigences. Disons clairement que nous n'autoriserons ni commerce ni ports.`,
        d: `D'après les précédents, les navires de Biddle sont partis après un refus. En répondant de la même façon, je pense que nous avons la plus forte probabilité qu'ils s'en aillent.`
      },
      flawWhy: `Laplace a appliqué tel quel le dernier précédent. Cette fois, la nature de l'escadre et la détermination de son chef étaient toutes deux différentes.`,
      opt: [
        { l: `Accepter la lettre à Kurihama, répondre l'an prochain`, d: `Organiser un lieu de rencontre à Kurihama, près d'Uraga, et recevoir la lettre. Dire que la réponse viendra plus tard, sans rien promettre sur place.`,
          ok: `Le 14 juillet, le magistrat d'Uraga a reçu la lettre à Kurihama. Perry a dit qu'il reviendrait l'année suivante chercher la réponse, et l'escadre a repris la mer.`,
          ng: `La lettre a été acceptée, mais dans Edo des voix crient que « le shogunat s'est incliné devant les étrangers ».` },
        { l: `Refuser la lettre, les envoyer à Nagasaki`, d: `Respecter les règles du pays et refuser de la recevoir ici.`,
          ok: `Perry a marqué son mécontentement, mais s'est retiré vers le large pour l'instant. Il n'a pas renoncé à s'enfoncer dans la baie d'Edo.`,
          ng: `L'escadre s'est enfoncée dans la baie, assez près pour être vue d'Edo. La ville a sombré dans le chaos.`,
          tl: `Le shogunat refuse la lettre. L'escadre américaine se rapproche d'Edo.` },
        { l: `L'accepter, puis rejeter net les exigences`, d: `Recevoir la lettre, mais leur dire sur-le-champ que vous n'autoriserez ni commerce ni ouverture de ports.`,
          ok: `La position du shogunat était claire. Mais Perry est parti en disant : « La prochaine fois, je viendrai avec une flotte plus grande. »`,
          ng: `Perry a durci son attitude après le rejet et étendu ses relevés de la baie d'Edo.`,
          tl: `Le shogunat rejette les exigences en recevant la lettre. Les Américains durcissent leur position.` }
      ],
      hist: `Le shogunat décida d'accepter la lettre. Le 14 juillet, les magistrats d'Uraga reçurent à Kurihama la lettre du président Fillmore. La réponse fut remise à l'année suivante, et Perry quitta la baie d'Edo le 17 juillet. Peu après, le 27 juillet, le shogun Ieyoshi mourut.`,
      lesson: `Ce qui a marché hier ne marchera pas toujours. Avant de vous fier à un précédent, vérifiez que l'adversaire et la situation sont les mêmes que la dernière fois.`,
      histTl: `A reçu la lettre à Kurihama et remis la réponse à l'année suivante`
    },
    {
      clock: `Août 1853`,
      title: `Demander des avis ?`,
      sit: `Le shogun Ieyoshi est mort, et son successeur Iesada est de santé fragile. Perry reviendra l'an prochain chercher une réponse. Le shogunat doit-il décider seul, ou consulter les daimyos et ses propres fonctionnaires ? Jusqu'ici, le conseil du shogun gérait seul les affaires étrangères. Consulter même les daimyos « extérieurs », ces seigneurs hors du premier cercle des Tokugawa, serait du jamais-vu.`,
      rep: [
        { f: `Émissaire du fief de Mito`, t: `Tokugawa Nariaki, l'ancien seigneur de Mito, réclame la fermeté envers les étrangers.` },
        { f: `Bureau des finances`, t: `Construire des batteries côtières et de grands navires coûtera une somme énorme. C'est impossible sans l'aide des fiefs.` },
        { f: `L'un de vos conseillers`, t: `La grande majorité des daimyos veulent qu'on chasse les navires l'an prochain. Telle est la volonté de la nation.`, why: `Les avis réellement reçus furent variés. Beaucoup estimaient que le Japon devait éviter la guerre tout en retardant sa réponse, et seuls quelques-uns appelaient à chasser aussitôt les navires. Parler de « volonté de la nation » avant même d'avoir recueilli les avis était prématuré.` }
      ],
      inv: `Vous avez lu et comparé les lettres déjà reçues des daimyos. Leurs points de vue sont dispersés, et peu d'entre eux appellent clairement à chasser les navires.`,
      adv: {
        c: `C'est une affaire d'importance nationale. Consultons les daimyos et nos fonctionnaires. Si tous aident à décider, tous suivront.`,
        a: `La grande majorité des daimyos veulent qu'on chasse les navires. Suivons la volonté de la nation et décidons de les chasser l'an prochain.`,
        d: `Si la question est vague, les réponses le seront aussi. Il est plus efficace de présenter un projet de politique, de demander des avis dessus et de préparer en même temps nos défenses.`
      },
      flawWhy: `Ares tenait des avis pas encore recueillis pour « la volonté de la nation ». Une politique bâtie sur cette hypothèse mène droit à un affrontement l'an prochain.`,
      opt: [
        { l: `Consulter les daimyos et les fonctionnaires`, d: `Leur montrer une traduction de la lettre et accepter des avis écrits, même des daimyos extérieurs et des fonctionnaires du shogunat.`,
          ok: `Plusieurs centaines d'avis écrits sont arrivés. Avoir voix au chapitre sur une affaire nationale a donné à beaucoup l'envie d'aider le shogunat.`,
          ng: `Les avis étaient partagés, et aucun plan décisif n'a émergé. Cela a aussi ouvert aux daimyos extérieurs la possibilité de peser sur la politique du shogunat.` },
        { l: `Présenter un projet puis consulter, et hâter les défenses`, d: `Présenter d'abord le plan du shogunat : « éviter la guerre et retarder la réponse ». Demander des avis dessus. En même temps, commencer à construire batteries côtières et grands navires.`,
          ok: `Les daimyos ont formé leur avis autour du plan du shogunat, et le débat a convergé plus facilement. Les travaux des batteries ont commencé.`,
          ng: `Certains daimyos ont grommelé que « la conclusion était arrêtée d'avance ». Malgré tout, les défenses ont progressé.`,
          tl: `Le shogunat présente un projet avant de consulter. Le débat converge et la défense côtière progresse.` },
        { l: `Déclarer qu'on chassera les navires l'an prochain`, d: `Suivre la volonté de la nation et décider de chasser Perry à son retour.`,
          ok: `Les partisans de l'expulsion des étrangers ont salué cette politique ferme. Mais les responsables de la défense côtière savaient mieux que quiconque que la force manquait pour l'appliquer.`,
          ng: `La nouvelle est parvenue aux Américains, et l'on s'attend à une flotte plus grande à leur prochaine visite.`,
          tl: `Le shogunat déclare qu'il chassera les navires l'an prochain. Le risque de guerre monte.` }
      ],
      hist: `Abe Masahiro montra une traduction de la lettre aux daimyos et sollicita largement les avis, même auprès des daimyos extérieurs et des fonctionnaires du shogunat. On dit que des avis vinrent aussi de gens de la ville. La plupart estimaient que le Japon devait éviter la guerre tout en retardant sa réponse. La même année, Abe lança la construction des batteries de Shinagawa et leva l'interdiction de construire de grands navires. Cette large consultation fit de la réponse un effort national. Certains historiens y voient aussi un tournant qui affaiblit le système où le shogunat décidait seul des affaires du pays.`,
      lesson: `Recueillir largement les avis est important. Mais une question sans projet auquel réagir risque simplement de disperser les réponses.`,
      histTl: `A largement consulté les daimyos et les fonctionnaires du shogunat`
    },
    {
      clock: `Février 1854`,
      title: `Le retour de Perry`,
      sit: `Perry est revenu plus tôt qu'annoncé. Son escadre compte désormais sept navires, puis neuf. Cette fois, il a mouillé au large de Koshiba, plus près d'Edo qu'auparavant. Le shogunat lui a dit vouloir le rencontrer à Uraga, mais Perry exige un lieu plus proche d'Edo.`,
      rep: [
        { f: `Commissaires à la réception`, t: `Perry rejette Uraga et veut négocier plus près d'Edo.` },
        { f: `Chantier des batteries de Shinagawa`, t: `Les travaux des batteries côtières avancent, mais elles ne sont pas encore achevées.` },
        { f: `Officier du magistrat d'Uraga`, t: `Si nous disons fermement à Perry de retourner à Uraga, il obéira. La dernière fois, il a fini par remettre la lettre à Kurihama, là où nous l'avions choisi.`, why: `Cette fois, Perry refusa de négocier à Uraga et continua d'exiger un lieu plus proche d'Edo. Si le shogunat s'était accroché à Uraga, l'escadre aurait pu remonter jusqu'à Edo.` }
      ],
      inv: `Vous avez demandé aux commissaires à la réception un compte rendu détaillé de leurs échanges avec Perry. Perry a déclaré tout net qu'il n'avait aucune intention de retourner à Uraga.`,
      adv: {
        c: `La dernière fois, la remise s'est faite près d'Uraga. Suivons la procédure et continuons d'exiger Uraga.`,
        a: `Il n'y a aucune raison de leur offrir un lieu pour négocier. Disons que la réponse est « non » et renvoyons-les aussitôt.`,
        d: `Yokohama, un village entre Uraga et Edo, remplit les conditions des deux parties. C'est le compromis optimal.`
      },
      flawWhy: `Minerva s'est accrochée à la procédure de la dernière fois. Elle n'a jamais vérifié si l'autre camp accepterait à nouveau la même.`,
      opt: [
        { l: `Bâtir une salle à Yokohama et négocier`, d: `Construire une salle de réception au village de Yokohama, entre Uraga et Edo. Confier les pourparlers à Hayashi Fukusai, chef de l'académie confucéenne du shogunat.`,
          ok: `Une salle de réception a été bâtie à Yokohama, et les pourparlers ont commencé en mars. Hayashi a fait face à Perry avec calme.`,
          ng: `Les pourparlers ont commencé à Yokohama, mais on a vivement reproché d'avoir laissé des étrangers approcher si près d'Edo.` },
        { l: `Exiger encore une rencontre à Uraga`, d: `Suivre la même procédure que la dernière fois et déclarer que la rencontre n'aura lieu qu'à Uraga.`,
          ok: `Pendant que les messages allaient et venaient, l'escadre est restée à l'ancre. Les pourparlers n'ont pas commencé, et le temps a simplement passé.`,
          ng: `Perry a perdu patience et a conduit l'escadre jusqu'aux abords d'Edo. La ville est en plein tumulte.`,
          tl: `Le shogunat exige Uraga. L'escadre américaine se rapproche d'Edo.` },
        { l: `Refuser de négocier, remettre une lettre de refus`, d: `Leur remettre une réponse écrite disant que vous n'autoriserez ni commerce ni ouverture de ports, et exiger leur départ.`,
          ok: `Vous avez remis la réponse, mais Perry a refusé de l'accepter et a enfoncé l'escadre dans la baie d'Edo.`,
          ng: `Perry a laissé entendre qu'il pourrait fermer la baie d'Edo. Si les voies maritimes étaient coupées, le riz et les marchandises n'arriveraient plus à Edo.`,
          tl: `Le shogunat refuse de négocier. L'escadre américaine accentue la pression sur la baie d'Edo.` }
      ],
      hist: `On fixa les pourparlers au village de Yokohama, entre Uraga et Edo. Le shogunat nomma une équipe de commissaires à la réception menée par Hayashi Fukusai, et les négociations commencèrent en mars.`,
      lesson: `Distinguez les lignes que vous ne pouvez pas franchir des points que vous pouvez céder. Ne mettez pas en péril ce que vous voulez vraiment protéger pour sauver la face sur un lieu ou une procédure.`,
      histTl: `A bâti une salle de réception à Yokohama et accepté de négocier`
    },
    {
      clock: `Mars 1854`,
      title: `Le contenu du traité`,
      sit: `Les pourparlers de Yokohama se poursuivent. Perry demande trois choses : la protection des marins américains naufragés, l'approvisionnement de ses navires en bois, eau, vivres et charbon, et le commerce. Hayashi, le négociateur en chef, veut tenir bon sur le commerce. Vous devez décider jusqu'où céder.`,
      rep: [
        { f: `Commissaires à la réception`, t: `Perry est très ferme sur la protection des naufragés et le ravitaillement. Sur le commerce, il écoute nos explications.` },
        { f: `Magistrat de Nagasaki`, t: `La Chine des Qing a perdu sa guerre contre la Grande-Bretagne, cédé Hong Kong et été contrainte d'ouvrir ses ports.` },
        { f: `Officier de défense de la baie d'Edo`, t: `Si nous n'autorisons pas aussi le commerce, Perry compte déclencher la guerre sur-le-champ.`, why: `Quand Hayashi refusa le commerce au cours des pourparlers, Perry n'insista pas beaucoup et accepta un traité sans commerce. Il n'était pas nécessaire d'autoriser le commerce d'un seul coup.` }
      ],
      inv: `Vous avez relu les comptes rendus des commissaires. Même après le refus du commerce, Perry n'a pas quitté la table. Le ravitaillement et la protection des naufragés semblent lui tenir le plus à cœur.`,
      adv: {
        c: `Accordons la protection des naufragés et le ravitaillement par simple humanité, et refusons le commerce. Sur cette ligne, nous protégeons aussi le pays.`,
        a: `Nous n'avons rien à accorder. Cédez une chose, et ils en exigeront une autre, puis une autre.`,
        d: `Dans le cas de la Chine, refuser jusqu'au bout a coûté la guerre et des pertes de territoire. Pour réduire à zéro la probabilité d'un conflit, le choix rationnel est d'autoriser aussi le commerce.`
      },
      flawWhy: `Laplace a injecté tel quel dans ses probabilités le rapport selon lequel « refuser le commerce, c'est la guerre ». Il n'a jamais cherché ce que l'autre camp ne pouvait vraiment pas céder.`,
      opt: [
        { l: `Ouvrir Shimoda et Hakodate, refuser le commerce`, d: `Accepter de protéger les naufragés et de fournir bois, eau, vivres et charbon. Ouvrir à cette fin les ports de Shimoda et de Hakodate. Ne pas autoriser le commerce.`,
          ok: `Le 31 mars, la convention de Kanagawa a été signée. Shimoda et Hakodate ont été ouverts, sans que le commerce soit inclus.`,
          ng: `Le traité a été signé. Mais les partisans de l'expulsion des étrangers reprochent au shogunat d'« ouvrir le pays ».` },
        { l: `Autoriser aussi le commerce`, d: `Pour être sûr d'éviter la guerre, accepter toutes les exigences, y compris le commerce.`,
          ok: `La guerre a été évitée. Mais le commerce a commencé sans préparation, et les prix comme l'opinion intérieure ont été fortement secoués.`,
          ng: `Les daimyos ont protesté contre l'autorisation du commerce, et certains fiefs ont commencé à ignorer les ordres du shogunat.`,
          tl: `Le shogunat autorise aussi le commerce. De vives protestations éclatent dans le pays.` },
        { l: `Rejeter toutes les exigences`, d: `Cédez une chose, et ils en exigeront une autre. N'accorder rien.`,
          ok: `Perry a rompu les pourparlers et dit qu'il demanderait des instructions à son gouvernement. La prochaine fois, il pourrait venir prêt à la guerre.`,
          ng: `Les pourparlers ont échoué. L'escadre s'est enfoncée dans la baie d'Edo et a pointé ses canons vers la ville.`,
          tl: `Le shogunat rejette toutes les exigences, et les pourparlers échouent.` }
      ],
      hist: `Le 31 mars 1854, la convention de Kanagawa, officiellement le traité de paix et d'amitié entre le Japon et les États-Unis, fut signée à Yokohama. Elle ouvrait Shimoda et Hakodate pour fournir aux navires bois, eau, vivres, charbon et autres biens, et promettait assistance aux marins naufragés. Le commerce n'y figurait pas. Le traité permettait aussi aux États-Unis d'installer un consul à Shimoda, ce qui ouvrit la voie à un traité de commerce ultérieur.`,
      lesson: `Cherchez ce que l'autre veut le plus et ce que vous voulez le plus protéger. Ne réduisez pas tout à un choix entre tout refuser et tout accepter.`,
      histTl: `A signé la convention de Kanagawa sans autoriser le commerce`
    }
  ]
};

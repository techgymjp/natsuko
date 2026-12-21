window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.armada = {
  title: `L'Invincible Armada`,
  sub: `Dix jours dans la Manche`,
  year: `juillet 1588`,
  place: `De Plymouth, au sud-ouest de l'Angleterre, jusqu'au fond de la Manche`,
  role: `Lord-grand-amiral d'Angleterre`,
  roleNote: `À la place de Lord Howard d'Effingham (Charles Howard)`,
  meters: [`Puissance de la flotte`, `Sécurité de l'Angleterre`, `Vies et moral des hommes`],
  intro: [
    `1588. Le roi Philippe II d'Espagne a décidé d'envahir l'Angleterre.`,
    `Environ 130 navires de l'Armada, avec quelque 30 000 soldats et marins à bord, font route vers le nord. Le plan : rejoindre l'armée du duc de Parme en Flandre et lui faire traverser la Manche.`,
    `La flotte anglaise se compose des navires de guerre de la reine Élisabeth Iʳᵉ et de navires marchands réunis pour le combat.`,
    `Vous êtes Lord Howard d'Effingham, lord-grand-amiral d'Angleterre. Les dates suivent le calendrier julien alors en usage en Angleterre.`
  ],
  endings: [
    { title: `La Manche tient bon`, text: `L'Armada ne s'est plus jamais approchée des côtes anglaises. Aucun de vos navires n'a été coulé, et aucun soldat ennemi n'a posé le pied sur le sol anglais.` },
    { title: `Une défense de justesse`, text: `Vous avez arrêté l'invasion. Mais votre flotte est malmenée, et une grande partie de l'Armada s'est éloignée intacte. La crainte d'une nouvelle attaque demeure.` },
    { title: `Une armée traverse la Manche`, text: `Décision après décision, vous avez livré la Manche à l'ennemi. L'armée du duc de Parme approche des côtes anglaises.` }
  ],
  epilogue: `Dans l'histoire, l'Armada tenta de rentrer en contournant l'Écosse et l'Irlande et perdit de nombreux navires dans les tempêtes et les naufrages. On dit qu'environ la moitié seulement des navires partis regagnèrent l'Espagne, et des milliers de soldats et de marins périrent. Hormis les brûlots, l'Angleterre ne perdit aucun navire au combat. Mais après la bataille, de nombreux marins anglais moururent de maladie et de faim. Howard aurait continué à presser le gouvernement de mieux traiter ses hommes.`,
  turns: [
    {
      clock: `19 juillet, après-midi`,
      title: `Dans le port de Plymouth`,
      sit: `On annonce que l'Armada est apparue au large du cap Lizard, en Cornouailles. Les feux d'alerte s'allument les uns après les autres le long de la côte. Mais le gros de la flotte anglaise est au mouillage dans le port de Plymouth. Le vent souffle du sud-ouest droit dans le port, et la marée vous est contraire. Si vous restez, l'ennemi pourrait vous enfermer à l'intérieur. Votre vice-amiral, Francis Drake, et les autres capitaines attendent vos ordres.`,
      rep: [
        { f: `Capitaine d'un éclaireur`, t: `La flotte ennemie est immense, et elle fait route vers l'est en formation très serrée.` },
        { f: `Un pilote du port`, t: `Si nous touons les navires cette nuit en halant sur les ancres, nous pourrons sortir du port même contre le vent. Mais c'est un travail épuisant.` },
        { f: `Une vigie côtière`, t: `L'ennemi fonce droit sur Plymouth. Si nous sortons, la grande flotte nous encerclera.`, why: `La flotte espagnole garda sa formation et continua de remonter la Manche vers l'est. Rejoindre le duc de Parme était sa priorité absolue. Si la flotte anglaise était restée au port, elle se serait retrouvée piégée sous le vent et aurait perdu l'occasion de poursuivre l'ennemi par l'arrière.` }
      ],
      inv: `Vous avez fait vérifier par un autre poste de guet. L'ennemi ne montre aucun signe de virer vers le port. Il garde sa formation et file vers l'est.`,
      adv: {
        c: `Si cette grande flotte nous encercle hors du port, nous ne pouvons pas gagner. Restons ici et combattons avec l'appui des canons du port.`,
        a: `Nous devons sortir cette nuit et gagner le vent sur eux. Si nous passons derrière eux, c'est nous qui deviendrons les assaillants.`,
        d: `L'ennemi est plus nombreux que notre flotte principale. Rejoindre d'abord l'escadre de l'est offre une probabilité de victoire plus élevée.`
      },
      flawWhy: `Minerva a cru la vigie qui annonçait que l'ennemi allait foncer sur le port. En réalité, l'ennemi faisait route vers l'est. Rester au port aurait coûté à la flotte sa position de combat.`,
      opt: [
        { l: `Rester au port, sous ses canons`, d: `Attendre l'ennemi dans la baie, sous la protection des canons du port.`,
          ok: `L'ennemi n'est jamais venu. Il a filé vers l'est en formation, et votre flotte est restée loin derrière.`,
          ng: `Pendant que vous restiez piégé sous le vent au port, l'ennemi s'est enfoncé dans la Manche. Impossible de le rattraper.`,
          tl: `La flotte anglaise reste à Plymouth. L'Armada remonte la Manche sans rencontrer d'opposition.` },
        { l: `Sortir cette nuit et gagner le vent`, d: `Touer les navires hors du port toute la nuit. Virer en mer et ressortir derrière l'ennemi, au vent de lui.`,
          ok: `Au matin du 21, la plus grande partie de la flotte était au vent de l'ennemi. C'est désormais votre flotte qui menait la chasse.`,
          ng: `Certains navires ont eu du mal à sortir du port. Le gros de la flotte a tout de même réussi à passer derrière l'ennemi.` },
        { l: `Se replier à l'est et rejoindre l'autre escadre`, d: `Rejoindre l'escadre qui garde le pas de Calais, puis combattre avec toutes vos forces.`,
          ok: `Vos forces sont au complet. Mais vous avez abandonné la moitié ouest de la Manche à l'ennemi.`,
          ng: `En vous hâtant vers l'est, vous vous êtes retrouvé devant l'ennemi. Il vous a pris le vent, et vous voilà mal placé pour combattre.`,
          tl: `La flotte anglaise se replie vers l'est. L'Armada circule librement dans l'ouest de la Manche.` }
      ],
      hist: `Les navires de Howard et de Drake furent toués hors du port durant la nuit du 19 et la journée suivante. Après un large détour en mer, ils se trouvaient au vent de l'ennemi au matin du 21. Selon une anecdote célèbre, quand l'ennemi fut signalé, Drake termina sa partie de boules avant d'appareiller. Mais l'histoire s'est répandue plus tard, et nul ne sait si elle est vraie.`,
      lesson: `Quand vous apprenez ce que fait l'ennemi, demandez-vous ce que cela signifie pour votre propre position. Jouer la prudence peut revenir à abandonner le terrain même dont vous avez besoin pour combattre.`,
      histTl: `Touée hors du port de nuit, la flotte a gagné le vent sur l'ennemi`
    },
    {
      clock: `23 juillet, au large de Portland Bill`,
      title: `Serrer l'ennemi ou garder ses distances ?`,
      sit: `Les combats durent dans la Manche depuis le 21. L'ennemi refuse de rompre sa formation serrée en croissant. Les grands navires espagnols ont des flancs très hauts et transportent de nombreux soldats. S'il faut en venir au grappin et à l'abordage, ils ont l'avantage. Vos navires sont plus petits, plus rapides, et peuvent tirer de loin. Mais à longue distance, vos canons n'ont pas fait assez de dégâts pour couler quoi que ce soit. Les munitions commencent aussi à manquer.`,
      rep: [
        { f: `Maître canonnier`, t: `À cette distance, les boulets les atteignent, mais ils ne percent pas ces coques épaisses. Il faut nous rapprocher pour que ça porte.` },
        { f: `Un homme de Drake`, t: `Entre la nuit du 21 et le lendemain matin, nous avons pris le Rosario, un grand navire espagnol resté à la traîne. Nous avons aussi récupéré la poudre qu'il transportait.` },
        { f: `Capitaine d'abordage`, t: `Les navires espagnols sont lents, et leurs soldats sont affaiblis par le mal de mer. Abordons-les : ce sont des proies faciles.`, why: `Les grands navires espagnols transportaient de nombreux soldats habitués aux combats terrestres. L'abordage était précisément le combat où les Espagnols excellaient.` }
      ],
      inv: `Vous avez interrogé l'équipage du Rosario capturé. Selon eux, chaque grand navire transporte des centaines de soldats. Dans un combat d'abordage, vous seriez désavantagé.`,
      adv: {
        c: `Nous sommes presque à court de munitions. Retirons-nous pour l'instant et attendons le ravitaillement avant de reprendre le combat.`,
        a: `L'ennemi est affaibli. Serrons-le immédiatement, abordons et prenons son vaisseau amiral.`,
        d: `Garder nos distances minimise les pertes attendues. En ne visant que les navires qui sortent de la ligne, nous pouvons réduire leur nombre régulièrement.`
      },
      flawWhy: `Ares a pris au pied de la lettre le rapport selon lequel « leurs soldats sont affaiblis ». Sur les ponts espagnols, des foules de soldats attendaient un combat d'abordage.`,
      opt: [
        { l: `Serrer l'ennemi et l'aborder`, d: `Lancer les grappins et prendre d'assaut les grands navires ennemis.`,
          ok: `Vous avez pris un navire, mais beaucoup des hommes montés à l'abordage ont été tués ou blessés. Vous avez appris à vos dépens combien ils avaient de soldats.`,
          ng: `Les soldats ennemis ont déferlé en retour sur votre navire. Le navire a été pris.`,
          tl: `La flotte anglaise tente l'abordage et perd des navires face aux Espagnols.` },
        { l: `Garder ses distances, harceler les traînards`, d: `Profiter de votre vitesse pour rester hors de portée et concentrer le feu sur les navires qui sortent de la ligne.`,
          ok: `Vous n'avez subi aucune perte sérieuse. La formation ennemie tient, mais l'invasion ralentit.`,
          ng: `La formation ennemie est solide et vos canons font peu d'effet. Vos munitions baissent encore.` },
        { l: `Se retirer et attendre les munitions`, d: `Cesser le combat et attendre la poudre et les boulets venus de la côte.`,
          ok: `Vos munitions ont été reconstituées. Mais entre-temps, l'ennemi a remonté loin dans la Manche.`,
          ng: `Le ravitaillement a pris du retard, et vous avez failli perdre l'ennemi de vue. On craint de plus en plus un débarquement près de l'île de Wight.`,
          tl: `La flotte anglaise cesse la poursuite. L'Armada atteint l'île de Wight sans opposition.` }
      ],
      hist: `La flotte anglaise combattit au large de Plymouth le 21, de Portland Bill le 23 et de l'île de Wight le 25. Elle continua de se battre à distance avec ses canons. Elle ne put couler les grands navires ennemis, mais maintint une pression constante sur leur formation. Dans la nuit du 21, Drake, qui devait mener la poursuite, quitta son poste, et le lendemain matin il captura le Rosario, resté à la traîne.`,
      lesson: `Ne combattez pas sur le terrain que votre adversaire connaît le mieux. Tenez la distance où vos propres forces font effet.`,
      histTl: `Pression maintenue sur l'ennemi par le tir à longue distance`
    },
    {
      clock: `28 juillet, nuit, au large de Calais`,
      title: `Les brûlots`,
      sit: `Le 27, l'Armada a jeté l'ancre au large de Calais, en France. Elle semble y attendre l'armée du duc de Parme. Si les hommes de Parme achèvent l'embarquement et prennent la mer, ils traverseront la Manche. La flotte ennemie est au mouillage, les navires serrés les uns contre les autres. Cette nuit, le vent et la marée portent de vous vers l'ennemi.`,
      rep: [
        { f: `Drake`, t: `Remplissons de vieux navires de matières inflammables, mettons-y le feu et laissons-les dériver sur eux. Je donnerai l'un de mes propres navires.` },
        { f: `Nouvelles de Hollande`, t: `Une flotte de petites embarcations hollandaises surveille les hauts-fonds de Flandre et bloque la sortie aux navires de Parme.` },
        { f: `Un espion`, t: `La flotte espagnole a disposé des chaloupes contre les brûlots. Chaque brûlot sera remorqué au loin. Les envoyer ne sert à rien.`, why: `Les Espagnols tentèrent bien de détourner certains brûlots avec des chaloupes, mais ne purent les arrêter tous. Surtout, la flotte avait tellement peur des brûlots que les navires coupèrent leurs câbles d'ancre et se dispersèrent. La vraie force des brûlots tenait moins aux navires incendiés qu'à la formation brisée.` }
      ],
      inv: `Vous avez envoyé une chaloupe observer l'ennemi. Ils ont bien des embarcations de garde, mais peu nombreuses. On dit aussi que les soldats espagnols, qui se souviennent des navires explosifs d'Anvers quelques années plus tôt, sont terrifiés par les brûlots.`,
      adv: {
        c: `Les brûlots ne mettent aucun de nos hommes en danger. Ne gaspillons pas le vent de cette nuit.`,
        a: `Ils sont au mouillage. C'est le moment de foncer avec tous nos navires et d'en finir ici.`,
        d: `D'après l'espion, la probabilité que les brûlots atteignent l'ennemi est faible. Nous perdrions davantage en brûlant nos propres navires. Surveiller Parme est le choix rationnel.`
      },
      flawWhy: `Laplace n'a calculé que les chances que les brûlots incendient des navires ennemis. Il n'a pas compté l'effet d'un ennemi si effrayé qu'il abandonnerait ses ancres et romprait sa formation.`,
      opt: [
        { l: `Lancer les brûlots cette nuit`, d: `Charger environ huit navires de matières inflammables et de poudre, y mettre le feu et laisser le vent et la marée les porter sur l'ennemi.`,
          ok: `À l'approche des brûlots en flammes, la flotte ennemie a coupé ses câbles d'ancre et pris la fuite. En une seule nuit, cette formation serrée s'est désagrégée.`,
          ng: `Certains brûlots ont été remorqués au loin. La flotte ennemie a tout de même été jetée dans la confusion et sa formation s'est rompue.` },
        { l: `Charger l'ennemi au mouillage avec toute la flotte`, d: `Attaquer l'ennemi tant qu'il est entassé et ne peut pas manœuvrer.`,
          ok: `Vous avez endommagé plusieurs navires, mais le feu massé de l'ennemi vous a aussi coûté cher.`,
          ng: `Les navires lancés à l'assaut ont été encerclés par de grands navires ennemis et abordés.`,
          tl: `La flotte anglaise charge l'ennemi au large de Calais et subit de lourdes pertes.` },
        { l: `Garder les brûlots et surveiller Parme`, d: `Ne brûler aucun navire. Attendre que l'ennemi bouge.`,
          ok: `L'armée de Parme n'est pas sortie. Mais au large de Calais, la flotte ennemie s'est regroupée.`,
          ng: `La flotte ennemie a gardé sa formation et continué de se préparer à recevoir l'armée de Parme.`,
          tl: `Aucun brûlot n'est lancé, et l'Armada garde sa formation au large de Calais.` }
      ],
      hist: `Dans la nuit du 28, la flotte anglaise lança huit brûlots. Drake aurait donné l'un de ses propres navires. Les Espagnols tentèrent d'en détourner certains, mais de nombreux navires coupèrent leurs câbles d'ancre et s'enfuirent au large, et la flotte fut dispersée. On pense que l'armée de Parme n'était alors pas encore prête à prendre la mer.`,
      lesson: `Ne jugez pas un outil aux seuls dégâts directs qu'il cause. Provoquer la peur et la confusion chez l'adversaire peut être son effet le plus puissant.`,
      histTl: `L'attaque des brûlots au large de Calais brise la formation de l'Armada`
    },
    {
      clock: `29 juillet, aube`,
      title: `La galéasse échouée`,
      sit: `La nuit des brûlots est passée. La flotte ennemie dispersée tente de se regrouper au large de Gravelines. Si vous frappez maintenant, vous pouvez l'atteindre avant qu'elle se reforme. Pendant ce temps, devant le port de Calais, la galéasse ennemie San Lorenzo a perdu son gouvernail et s'est échouée sur les hauts-fonds. C'est un grand navire à rames et à voiles, qui transporterait de nombreux soldats et de l'argent. C'est le navire le plus proche de votre vaisseau amiral, l'Ark Royal.`,
      rep: [
        { f: `Vigie`, t: `Le gros de la flotte ennemie fait route au nord-est vers Gravelines. Elle ne s'est pas encore reformée.` },
        { f: `Maître canonnier`, t: `Nous manquons de munitions. Nous ne pourrons pas tirer indéfiniment.` },
        { f: `Un officier du vaisseau amiral`, t: `Prenez la galéasse et vous abattez un pilier de leur flotte. Les autres perdront courage. Inutile de poursuivre le gros de la flotte.`, why: `Le San Lorenzo était échoué et déjà hors de combat. Le prendre ne changeait rien pour le gros de la flotte ennemie. La seule occasion de frapper cette flotte avant qu'elle se reforme, c'était ce matin.` }
      ],
      inv: `Vous avez fait inspecter la galéasse par une chaloupe. Elle gîte fortement et ne peut plus bouger. Que vous la preniez ou non, elle ne reviendra jamais au combat.`,
      adv: {
        c: `Un navire échoué est une prise assurée. Mieux vaut un gain certain sous nos yeux que la poursuite d'un ennemi dispersé.`,
        a: `Laissons la galéasse aux chaloupes et lançons tous les navires, vaisseau amiral compris, après le gros de la flotte. Ce matin est notre seule chance.`,
        d: `Au vu des munitions restantes, une poursuite coulerait peu de navires. Ravitaillons-nous d'abord.`
      },
      flawWhy: `Minerva a privilégié un « gain certain ». Prendre un navire qui ne pouvait plus bouger ne changerait pas l'issue. Le vrai danger, c'était que le gros de la flotte ennemie se reforme.`,
      opt: [
        { l: `Prendre la galéasse avec l'escadre amirale`, d: `Laisser à Drake et aux autres la poursuite du gros de la flotte, et mener l'escadre de votre vaisseau amiral à la prise du San Lorenzo.`,
          ok: `Vous avez pris la galéasse. Pendant ce temps, Drake et les autres ont rattrapé le gros de la flotte ennemie au large de Gravelines, et une violente canonnade a commencé. Vous ne l'avez rejointe que des heures plus tard.`,
          ng: `La prise de la galéasse a pris plus de temps que prévu et a provoqué des démêlés avec les canons français à terre. Vous êtes arrivé très en retard à la bataille principale.` },
        { l: `Laisser la galéasse, poursuivre le gros de la flotte`, d: `Confier à quelques chaloupes la surveillance du navire immobilisé. Mener tous les navires, votre escadre comprise, contre l'ennemi au large de Gravelines.`,
          ok: `Toute la flotte s'est abattue sur l'ennemi pendant qu'il tentait de se reformer. Plus de navires ennemis encore ont été poussés sur les hauts-fonds.`,
          ng: `Toute la flotte s'est lancée à la poursuite, mais les munitions se sont vite épuisées. Vous avez tout de même infligé de lourds dégâts à l'ennemi.`,
          tl: `Le vaisseau amiral de Howard se joint à la poursuite dès le début, et les pertes espagnoles à Gravelines augmentent.` },
        { l: `Cesser la poursuite et attendre le ravitaillement`, d: `Ne pas combattre tant que les munitions manquent. Se ravitailler d'abord, puis poursuivre.`,
          ok: `Le ravitaillement est arrivé. Mais la flotte ennemie s'est reformée et se tient de nouveau prête à attendre l'armée de Parme.`,
          ng: `Pendant que vous attendiez le ravitaillement, l'ennemi a reconstitué sa formation. La formation que vous aviez eu tant de mal à briser est de nouveau intacte.`,
          tl: `Pas de poursuite à Gravelines. L'Armada reconstitue sa formation.` }
      ],
      hist: `Howard attaqua d'abord le San Lorenzo avec l'escadre de son vaisseau amiral et s'en empara. Pendant ce temps, Drake et les autres rattrapèrent le gros de la flotte ennemie au large de Gravelines et le canonnèrent à courte portée. Howard rejoignit la bataille plusieurs heures plus tard. Plusieurs navires ennemis furent coulés ou jetés à la côte, mais le temps se gâta vers le soir et le combat cessa. Sa décision de s'attarder sur la galéasse fut critiquée par la suite.`,
      lesson: `Une prise assurée sous vos yeux est tentante. Mais demandez-vous si elle décide de l'issue. Le moment décisif est généralement bref.`,
      histTl: `Prise de la galéasse d'abord, puis entrée dans la bataille de Gravelines`
    },
    {
      clock: `2 août, mer du Nord`,
      title: `Poursuivre ou rentrer ?`,
      sit: `Après Gravelines, le vent a tourné, et l'Armada, qui avait failli être jetée sur les hauts-fonds, s'est échappée vers le nord. Vous avez poursuivi la chasse à travers la mer du Nord et vous trouvez maintenant quelque part au large du Firth of Forth, en Écosse. L'ennemi ne montre aucun signe de retour vers la Manche et file toujours plus au nord. Vos munitions sont presque épuisées, et les vivres et l'eau manquent. La maladie commence à se répandre à bord. L'armée du duc de Parme est toujours en Flandre.`,
      rep: [
        { f: `Commissaire de bord`, t: `Il ne nous reste que quelques jours de vivres. La bière commence à tourner.` },
        { f: `Chirurgien de bord`, t: `De plus en plus de marins tombent malades de fièvre et de dysenterie. À ce rythme, nous perdrons des hommes avant même de combattre.` },
        { f: `Un jeune capitaine`, t: `L'ennemi est fini. Poursuivons-le encore quelques jours et nous pourrons les couler jusqu'au dernier.`, why: `La flotte anglaise n'avait presque plus de munitions. Même si elle les rattrapait, elle n'avait pas les moyens de couler de grands navires. La plupart des navires ennemis pouvaient encore combattre, et une poursuite prolongée risquait de voir la faim et la maladie abattre d'abord la flotte anglaise.` }
      ],
      inv: `Vous avez fait compter munitions et vivres sur chaque navire. Presque aucun n'a assez de poudre pour un vrai combat. L'ennemi continue vers le nord.`,
      adv: {
        c: `L'ennemi ne montre aucun signe de retour vers la Manche. Cessons la poursuite, rentrons au port, reposons les hommes et préparons-nous face à Parme.`,
        a: `L'ennemi est fini. Encore quelques jours de poursuite et nous coulerons le reste.`,
        d: `Les pénuries peuvent être comblées par un ravitaillement. Ravitaillons-nous et nous pourrons continuer la poursuite. Le lieu le plus proche est un port écossais.`
      },
      flawWhy: `Ares a cru le jeune capitaine qui affirmait que l'ennemi était fini. La flotte qui était vraiment à bout de forces, c'était la vôtre, à court de munitions et de vivres.`,
      opt: [
        { l: `Racler les munitions et poursuivre`, d: `Les poursuivre encore quelques jours et couler ce qui reste.`,
          ok: `Vous avez rattrapé quelques navires, mais vous n'aviez plus de boulets à tirer. Pendant ce temps, de plus en plus d'hommes tombaient malades.`,
          ng: `Les vivres se sont épuisés et la maladie s'est propagée dans la flotte. Elle est rentrée au port en piteux état, incapable de combattre.`,
          tl: `La flotte anglaise poursuit la chasse en mer du Nord et s'épuise sous l'effet de la maladie et de la faim.` },
        { l: `Cesser la poursuite et rentrer au port`, d: `Rompre la poursuite au large du Firth of Forth et virer vers le sud. Reconstituer la flotte au cas où Parme bougerait.`,
          ok: `La flotte a viré vers le sud. L'Armada a contourné le nord de l'Écosse et n'est jamais revenue dans la Manche.`,
          ng: `La flotte est rentrée, mais beaucoup de marins sont tombés malades au port. Les vivres et la solde des hommes tardent à venir.` },
        { l: `Se ravitailler en Écosse et poursuivre`, d: `Faire escale dans un port écossais pour les vivres et l'eau, remettre la flotte en ordre, puis reprendre la poursuite.`,
          ok: `Vous avez obtenu eau et vivres. Mais entre-temps l'ennemi s'est éloigné, et la Manche, au sud, est restée mal gardée.`,
          ng: `Le roi d'Écosse n'a pas donné de réponse claire, et le ravitaillement n'est pas venu. Davantage d'hommes sont tombés malades, et vous étiez loin de la Manche.`,
          tl: `La flotte anglaise tente de se ravitailler en Écosse et laisse longtemps la Manche sans protection.` }
      ],
      hist: `Vers le 2 août, Howard rompit la poursuite au large du Firth of Forth et vira vers le sud. L'Armada entreprit un long voyage autour de l'Écosse et de l'Irlande pour rentrer, et de nombreux navires furent perdus en route dans les tempêtes et les naufrages. Vers le 9 août, la reine Élisabeth Iʳᵉ se serait adressée à ses troupes à Tilbury : « Je sais que j'ai le corps d'une femme faible et frêle, mais j'ai le cœur et l'estomac d'un roi, et d'un roi d'Angleterre de surcroît. »`,
      lesson: `Quand la victoire est en vue, comptez vos propres faiblesses. Savoir quand cesser la poursuite fait aussi partie du rôle d'un commandant.`,
      histTl: `Poursuite rompue au large du Firth of Forth, retour vers le sud`
    }
  ]
};

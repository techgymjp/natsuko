window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.tmi = {
  title: `L'accident de Three Mile Island`,
  sub: `La vanne qui aurait dû se fermer`,
  year: `mars 1979`,
  place: `Centrale nucléaire de Three Mile Island, réacteur 2, Pennsylvanie, États-Unis`,
  role: `Chef de quart du réacteur 2`,
  roleNote: `À la place des opérateurs de quart. Puis à la place du gouverneur Thornburgh et de la Commission de réglementation nucléaire (NRC)`,
  meters: [`Sûreté du cœur`, `Sécurité publique`, `Confiance dans l'information`],
  intro: [
    `28 mars 1979, 4 h 00. Une île sur la Susquehanna, près de Harrisburg, capitale de la Pennsylvanie.`,
    `Le réacteur 2 de la centrale de Three Mile Island est un réacteur à eau pressurisée. Il n'est en exploitation commerciale que depuis trois mois environ.`,
    `Dans la salle de commande, les opérateurs de l'équipe de nuit surveillent les instruments.`,
    `Vous êtes le chef de quart du réacteur 2. La nuit calme est sur le point de voler en éclats.`
  ],
  endings: [
    { title: `Le pire a été évité`, text: `Le cœur a été endommagé, mais l'enceinte de confinement a tenu. Même dans le chaos, décision après décision, vous avez protégé les habitants autour de la centrale.` },
    { title: `Une confiance ébranlée`, text: `Un rejet massif a été évité. Mais le cœur a été gravement endommagé, et la peur et la méfiance du public ont persisté pendant des années.` },
    { title: `Hors de contrôle`, text: `Décision après décision, vous avez exposé le cœur et la population alentour à un danger encore plus grand.` }
  ],
  epilogue: `Dans l'histoire réelle, environ la moitié du cœur du réacteur 2 a fondu, mais l'enceinte de confinement n'a pas cédé et les rejets radioactifs sont restés limités. Les enquêtes officielles, dont celle de la commission présidentielle (la commission Kemeny), ont conclu que la dose moyenne reçue par les riverains était très faible et que les effets sur la santé seraient nuls ou presque. Les études épidémiologiques ultérieures n'ont pas mis en évidence de hausse nette des cancers due à l'accident, même si certaines études ont soutenu le contraire. La commission a désigné le stress psychologique intense subi par les habitants comme le principal effet sanitaire. L'accident a entraîné de profonds changements dans la formation des opérateurs, la conception des salles de commande et la planification des situations d'urgence. Le réacteur 2 n'a plus jamais fonctionné.`,
  turns: [
    {
      clock: `28 mars, vers 4 h 00`,
      title: `Les pompes alimentaires s'arrêtent`,
      sit: `Les pompes d'alimentation principales du bâtiment de la turbine se sont arrêtées. Sans eau envoyée aux générateurs de vapeur, la turbine a déclenché. La pression du circuit primaire a augmenté et la vanne de décharge pilotée du pressuriseur s'est ouverte automatiquement. Quelques instants plus tard, le réacteur s'est arrêté automatiquement. Une fois la pression retombée, la vanne de décharge devrait se refermer d'elle-même. Le voyant du pupitre de commande indique « fermée ».`,
      rep: [
        { f: `Alimentation de secours`, t: `Les pompes d'alimentation de secours ont démarré. Mais aucune eau n'atteint les générateurs de vapeur.` },
        { f: `Thermomètre aval de la vanne`, t: `La tuyauterie en aval de la vanne de décharge est toujours chaude. Mais cette vanne fuit légèrement depuis un moment.` },
        { f: `Voyant du pupitre`, t: `Vanne de décharge : fermée.`, why: `Ce voyant indiquait seulement qu'un « ordre » de fermeture avait été envoyé. Il ne mesurait pas la position réelle de la vanne. En fait, la vanne était bloquée en position ouverte, et le fluide primaire continuait de s'échapper.` }
      ],
      inv: `Vous avez vérifié la température en aval de la vanne de décharge et la pression du réservoir qui recueille ses rejets. La température reste élevée et ne baisse pas. La pression du réservoir monte elle aussi. La vanne ne s'est peut-être pas fermée.`,
      adv: {
        c: `Cela me gêne que la tuyauterie derrière une vanne fermée soit encore chaude. Fermer la vanne d'isolement ne nous coûterait presque rien.`,
        a: `Rétablir l'alimentation en eau perdue passe avant tout. Remettons en service l'alimentation de secours.`,
        d: `Le voyant indique « fermée ». La température en aval s'explique par l'ancienne fuite. Se fier à l'indicateur est le choix rationnel.`
      },
      flawWhy: `Laplace a traité le voyant comme s'il indiquait la position réelle de la vanne. Il n'a jamais vérifié ce que mesurait ce voyant, et il a balayé la température contradictoire en invoquant « l'ancienne fuite ».`,
      opt: [
        { l: `Se fier au voyant et traiter les autres problèmes`, d: `Considérer que la vanne de décharge est fermée et passer aux autres problèmes, comme l'alimentation de secours.`,
          ok: `Vous avez remarqué que les vannes de l'alimentation de secours étaient restées fermées, et vous les avez ouvertes. L'eau atteint de nouveau les générateurs de vapeur. Mais la vérification de la vanne de décharge a été remise à plus tard.`,
          ng: `Pendant que vous vous fiiez au voyant, le fluide primaire continuait de s'échapper par la vanne ouverte.` },
        { l: `Vérifier la température aval et fermer la vanne d'isolement`, d: `Le voyant et la température se contredisent. Par précaution, fermer la vanne d'isolement située en amont de la vanne de décharge.`,
          ok: `Dès la fermeture de la vanne d'isolement, la pression a cessé de chuter. La perte de réfrigérant a été stoppée tôt.`,
          ng: `Il a fallu un peu de temps pour fermer la vanne d'isolement. La fuite a malgré tout été stoppée tôt.`,
          tl: `La vanne de décharge bloquée ouverte est repérée tôt et la vanne d'isolement est fermée. La perte de réfrigérant s'arrête.` },
        { l: `Le réacteur est arrêté. Continuer à surveiller`, d: `Le réacteur s'est arrêté automatiquement. Ne rien précipiter. Garder un œil sur les instruments.`,
          ok: `Les instruments semblaient calmes. Mais le réfrigérant s'échappait pendant tout ce temps.`,
          ng: `Pendant que les vérifications étaient repoussées, le fluide primaire continuait de s'échapper.`,
          tl: `Les vérifications sont repoussées et le réfrigérant continue de s'échapper.` }
      ],
      hist: `Les opérateurs se sont fiés au voyant et ont cru la vanne de décharge fermée. Ils ont remarqué que la tuyauterie aval était chaude, mais l'ont attribué à l'ancienne fuite. Au bout d'environ huit minutes, ils se sont aperçus que les vannes de l'alimentation de secours étaient restées fermées, et les ont ouvertes. La vanne de décharge est restée ouverte, et le fluide primaire a continué de s'échapper.`,
      lesson: `Sachez ce qu'un indicateur montre réellement. « Un ordre de fermeture a été envoyé » ne veut pas dire « c'est fermé ».`,
      histTl: `Confiance dans le voyant ; la vanne de décharge bloquée ouverte passe inaperçue`
    },
    {
      clock: `Peu après 4 h 00`,
      title: `Le niveau du pressuriseur`,
      sit: `La pression du circuit primaire baissant, l'injection à haute pression du système de refroidissement de secours du cœur a démarré automatiquement. Mais l'indicateur de niveau du pressuriseur ne cesse de monter et approche du maximum. Les opérateurs ont été rigoureusement formés pour empêcher le pressuriseur de se remplir entièrement d'eau, ce qu'on appelle « passer en plein ». S'il passe en plein, on perd le contrôle de la pression et la tuyauterie risque d'être endommagée.`,
      rep: [
        { f: `Manomètre du circuit primaire`, t: `La pression continue de baisser. S'il y avait davantage d'eau, la pression ne devrait pas chuter.` },
        { f: `Thermomètre du circuit primaire`, t: `Le fluide primaire approche du point d'ébullition correspondant à sa pression.` },
        { f: `Niveau du pressuriseur`, t: `Le niveau continue de monter. Le circuit primaire contient beaucoup d'eau. Si l'on ne réduit pas l'injection, il va passer en plein.`, why: `Le niveau montait parce que le réfrigérant bouillait près du cœur et que les bulles de vapeur repoussaient l'eau vers le pressuriseur. L'eau continuait de s'échapper par la vanne de décharge ouverte. L'indicateur de niveau ne reflétait pas la quantité d'eau réellement présente dans le cœur.` }
      ],
      inv: `Vous avez comparé la pression et la température. Le fluide primaire est proche du point d'ébullition pour sa pression. Il y a peut-être ébullition près du cœur. La montée du niveau ne signifie pas forcément qu'il y a plus d'eau.`,
      adv: {
        c: `L'indicateur de niveau et le manomètre se contredisent. Dans ce cas, nous devrions privilégier le refroidissement du cœur.`,
        a: `S'il passe en plein, nous perdons le contrôle. Réduisez l'injection, comme on nous l'a appris.`,
        d: `Couper la poire en deux entre les deux instruments minimise l'erreur. Réduisez l'injection de moitié.`
      },
      flawWhy: `Arès ne voyait que le danger qu'on lui avait appris à craindre. Il a écarté, sans vérifier, la contradiction entre l'indicateur de niveau et le manomètre qui évoluaient en sens opposés.`,
      opt: [
        { l: `Réduire l'injection haute pression pour éviter le plein`, d: `Comme à l'entraînement, faire de la prévention du remplissage du pressuriseur la priorité absolue.`,
          ok: `Le niveau du pressuriseur a monté plus lentement. Mais l'eau du cœur a continué de baisser lentement.`,
          ng: `L'injection réduite, le cœur ne recevait plus assez d'eau.` },
        { l: `Maintenir l'injection haute pression au maximum`, d: `Se fier à la pression et à la température plutôt qu'au niveau. Accepter le risque du plein et continuer d'envoyer de l'eau au cœur.`,
          ok: `Le pressuriseur a frôlé le plein, mais le cœur est resté sous l'eau.`,
          ng: `Le pressuriseur est passé en plein et le contrôle de la pression est devenu plus difficile. Le cœur est malgré tout resté refroidi.`,
          tl: `L'injection haute pression est maintenue au maximum et le cœur reste refroidi.` },
        { l: `Réduire l'injection de moitié et observer`, d: `N'écarter aucun des deux instruments. Couper la poire en deux.`,
          ok: `L'eau du cœur a baissé plus lentement. Mais la fuite elle-même n'a pas été stoppée.`,
          ng: `L'eau du cœur a continué de baisser lentement.`,
          tl: `L'injection haute pression est réduite de moitié. L'eau du cœur baisse lentement.` }
      ],
      hist: `Les opérateurs se sont fiés à l'indicateur de niveau du pressuriseur et ont fortement réduit l'injection à haute pression pour éviter le plein. Dans le cœur, le réfrigérant a continué de baisser. La commission présidentielle (la commission Kemeny) a ensuite désigné cette décision comme l'une des principales raisons de la gravité de l'accident. Mais elle a aussi pointé des problèmes ne relevant pas seulement des opérateurs : leur formation, les procédures et la conception des instruments.`,
      lesson: `Quand deux instruments se contredisent, cherchez une explication qui les rende tous deux justes avant d'en écarter un.`,
      histTl: `Confiance dans le niveau du pressuriseur ; l'injection haute pression est réduite`
    },
    {
      clock: `Vers 6 h 00`,
      title: `Un déluge d'alarmes`,
      sit: `Depuis le début de l'accident, plus d'une centaine d'alarmes retentissent dans la salle de commande, et les voyants ne cessent de clignoter. L'imprimante qui consigne les alarmes a pris un retard considérable. Entre 5 h et 6 h, les pompes primaires se sont mises à vibrer violemment, et les opérateurs les ont arrêtées. Personne ne sait vraiment ce qui se passe dans le réacteur. Peu après 6 h, le chef de l'équipe suivante arrive dans la salle de commande.`,
      rep: [
        { f: `Imprimante des alarmes`, t: `L'imprimante n'arrive pas à suivre. Ce qui sort maintenant date d'il y a un bon moment.` },
        { f: `Enceinte de confinement`, t: `La pression et la température dans l'enceinte de confinement augmentent légèrement.` },
        { f: `Opérateur de quart`, t: `La plupart de ces alarmes sont des erreurs d'instruments. Si on les traite une par une selon les procédures, les choses vont se calmer.`, why: `Les alarmes n'étaient pas des erreurs. Elles montraient que le réfrigérant continuait de s'échapper. À courir après plus d'une centaine d'alarmes une par une, l'équipe avait perdu la vue d'ensemble.` }
      ],
      inv: `Vous avez comparé la température en aval de la vanne de décharge avec celle des tuyauteries des soupapes de sûreté voisines. Seule la tuyauterie de la vanne de décharge est nettement chaude. La vanne est ouverte.`,
      adv: {
        c: `Nous devrions traiter chaque alarme avec soin, une à la fois. Manœuvrer des vannes dans la précipitation pourrait créer de nouveaux problèmes.`,
        a: `Redémarrez les pompes et forcez l'eau dans le cœur.`,
        d: `La température en aval de la vanne de décharge est élevée depuis le début de l'accident. Ce seul fait explique une bonne partie des autres problèmes.`
      },
      flawWhy: `Minerva a confondu prudence et application des procédures étape par étape. Face à plus d'une centaine d'alarmes, prendre du recul pour tout reprendre depuis le début était le choix vraiment prudent.`,
      opt: [
        { l: `Faire tout revoir par un regard neuf et fermer la vanne d'isolement`, d: `Demander aux nouveaux arrivants d'examiner tous les instruments, pas les alarmes. Soupçonner la vanne de décharge et fermer sa vanne d'isolement.`,
          ok: `À 6 h 22, la vanne d'isolement a été fermée. La perte de réfrigérant s'est enfin arrêtée. Mais le cœur était déjà gravement endommagé.`,
          ng: `La fermeture de la vanne d'isolement a stoppé la fuite. Mais la température du cœur tarde à baisser.` },
        { l: `Traiter les alarmes une par une selon les procédures`, d: `Vérifier chaque alarme en cours, dans l'ordre, depuis le haut de la liste.`,
          ok: `Certaines alarmes ont été acquittées. Mais la vanne de décharge est restée ouverte.`,
          ng: `Pendant que l'équipe s'occupait des alarmes, l'eau du cœur a encore baissé.`,
          tl: `Absorbée par les alarmes, l'équipe laisse passer le temps sans repérer la vanne de décharge bloquée ouverte.` },
        { l: `Redémarrer les pompes primaires`, d: `Remettre en marche les pompes arrêtées et faire circuler l'eau dans le cœur.`,
          ok: `Les pompes ont fait circuler l'eau un moment. Mais la cause de la fuite est toujours là.`,
          ng: `Les pompes ont vibré violemment, et vous avez dû les arrêter de nouveau aussitôt.`,
          tl: `Les pompes primaires sont redémarrées sans que la cause soit connue. Les violentes vibrations continuent.` }
      ],
      hist: `À 6 h 22, la vanne d'isolement de la vanne de décharge a été fermée. Les chefs arrivés pour l'équipe suivante auraient compris que la vanne de décharge était peut-être bloquée ouverte. Environ deux heures vingt s'étaient écoulées depuis le début de l'accident. Les enquêtes ultérieures ont établi qu'environ la moitié du cœur avait fondu.`,
      lesson: `Quand les alarmes sont trop nombreuses, chacune devient du bruit plutôt qu'une information. Faites systématiquement appel à un regard qui reprendra tout depuis le début.`,
      histTl: `L'équipe suivante repère la vanne de décharge bloquée ouverte et ferme la vanne d'isolement`
    },
    {
      clock: `30 mars (vendredi), matin`,
      title: `Femmes enceintes et enfants`,
      sit: `C'est le troisième jour de l'accident. Le réacteur est toujours refroidi, mais il n'est pas stabilisé. Ce matin, pour faire baisser la pression, du gaz radioactif provenant d'un réservoir a été rejeté à l'extérieur. Un hélicoptère a mesuré un niveau de radiation élevé juste au-dessus de la cheminée. À mesure que le chiffre circule, les appels à évacuer les habitants se multiplient. Désormais, vous décidez à la place du gouverneur Thornburgh.`,
      rep: [
        { f: `Responsable radioprotection de l'État`, t: `Les niveaux mesurés à l'extérieur de la centrale sont bien plus bas que la valeur relevée juste au-dessus de la cheminée.` },
        { f: `Expert de la NRC`, t: `Les femmes enceintes et les jeunes enfants sont plus sensibles aux radiations. Par précaution, il serait bon qu'ils s'éloignent de la zone.` },
        { f: `Siège de la NRC`, t: `Sur la base de cette mesure, les habitants dans un rayon de 10 miles (environ 16 km) autour de la centrale doivent être évacués.`, why: `Cette valeur avait été relevée juste au-dessus de la cheminée. Ce n'était pas la dose que recevraient les riverains. La recommandation a été faite sans vérifier pleinement ce que signifiait ce chiffre.` }
      ],
      inv: `Les responsables de l'État ont rassemblé les valeurs réellement mesurées autour de la centrale. Les niveaux à l'extérieur sont bien plus bas. La mesure de l'hélicoptère a été prise juste au-dessus de la cheminée.`,
      adv: {
        c: `Protégeons d'abord les plus vulnérables. Cela crée bien moins de désordre que de déplacer tout le monde.`,
        a: `Le siège de la NRC recommande l'évacuation. Pas le temps d'hésiter. Prenons les devants et évacuons toute la zone.`,
        d: `Les niveaux mesurés autour de la centrale sont faibles. Statistiquement, le risque d'accidents de la route pendant une évacuation est plus grand.`
      },
      flawWhy: `Pressé de « prendre les devants », Arès n'a jamais vérifié où le chiffre avait été mesuré. Déplacer un grand nombre de personnes sur une fausse prémisse, c'est risquer que l'évacuation elle-même fasse des victimes.`,
      opt: [
        { l: `Conseiller aux femmes enceintes et jeunes enfants à moins de 5 miles de partir, et confiner à 10 miles`, d: `Ne demander qu'aux personnes les plus sensibles aux radiations de s'éloigner. Demander aux autres habitants de rester chez eux.`,
          ok: `Les écoles voisines ont fermé et des centres d'accueil ont ouvert. Bien plus d'habitants que ceux visés par la recommandation ont quitté la zone d'eux-mêmes.`,
          ng: `La recommandation a été diffusée, mais des personnes non concernées ont aussi commencé à quitter la ville en masse. Les routes se sont engorgées et la peur s'est répandue.` },
        { l: `Ordonner l'évacuation dans un rayon de 10 miles`, d: `Suivre la recommandation du siège de la NRC et évacuer toute la zone d'un coup.`,
          ok: `L'évacuation a eu lieu. Mais quand il s'est avéré que le chiffre à son origine était un malentendu, la confiance dans l'État a été ébranlée.`,
          ng: `Les routes ont été saturées. Certaines personnes sont tombées malades pendant leur transfert depuis des hôpitaux et des maisons de retraite.`,
          tl: `Un ordre d'évacuation couvre 10 miles. Embouteillages et confusion compliquent le transfert des hôpitaux et maisons de retraite.` },
        { l: `Déclarer qu'il n'y a aucun danger et ne rien recommander`, d: `Les niveaux mesurés autour de la centrale sont faibles. Attendre, pour ne pas attiser la peur.`,
          ok: `Il n'y a pas eu de désordre majeur. Mais une fois le rejet rendu public, plus personne n'a cru les annonces de l'État.`,
          ng: `La nouvelle du rejet s'est répandue la première, et les habitants ont été furieux du silence de l'État.`,
          tl: `L'État ne fait aucune recommandation. Quand le rejet est révélé, la confiance s'effondre.` }
      ],
      hist: `Le gouverneur Thornburgh a conseillé aux femmes enceintes et aux enfants d'âge préscolaire vivant à moins de 5 miles (environ 8 km) de la centrale de partir, et les écoles voisines ont été fermées. Il a demandé aux habitants dans un rayon de 10 miles de rester chez eux. La recommandation ne concernait qu'un petit groupe, mais bien plus de cent mille personnes auraient quitté la zone d'elles-mêmes.`,
      lesson: `Avant d'utiliser un chiffre, vérifiez où il a été mesuré et ce qu'il mesure. Une décision qui cible qui protéger peut mieux protéger qu'une décision qui déplace tout le monde.`,
      histTl: `Le gouverneur Thornburgh conseille aux femmes enceintes et jeunes enfants de partir`
    },
    {
      clock: `31 mars (samedi)`,
      title: `La bulle d'hydrogène`,
      sit: `Une grosse bulle d'hydrogène a été découverte au sommet de la cuve du réacteur. Elle s'est formée lorsque les gaines de combustible surchauffées ont réagi avec l'eau. L'après-midi du premier jour, de l'hydrogène a brûlé dans l'enceinte de confinement, et la pression a brièvement grimpé. Certains experts de la NRC craignent que, si de l'oxygène s'accumule dans la bulle, elle n'explose. Les médias relaient largement cette crainte, et l'angoisse autour de la centrale est à son comble.`,
      rep: [
        { f: `Ingénieurs de la centrale`, t: `En ajustant peu à peu la pression et le débit d'eau, nous pouvons réduire la bulle.` },
        { f: `Laboratoire extérieur`, t: `Des calculs montrent que l'hydrogène dissous dans l'eau se combine avec l'oxygène ; l'oxygène a donc peu de chances de s'accumuler dans la bulle.` },
        { f: `Estimation de la NRC`, t: `L'oxygène dans la bulle ne cesse d'augmenter. D'ici quelques jours, il atteindra une concentration explosive.`, why: `L'eau du réacteur contenait une grande quantité d'hydrogène dissous, et tout oxygène produit par les radiations se recombinait rapidement avec lui pour reformer de l'eau. L'oxygène ne pouvait pas s'accumuler dans la bulle, et il n'y avait aucun risque d'explosion. En quelques jours, la NRC est arrivée à la même conclusion.` }
      ],
      inv: `Vous avez fait vérifier les calculs par plusieurs organismes de recherche. L'oxygène ne peut pas s'accumuler dans la bulle. Leur conclusion : le risque d'explosion est quasi nul.`,
      adv: {
        c: `Nous devrions éloigner les habitants au cas où elle exploserait.`,
        a: `Il faut se débarrasser de la bulle maintenant. Plus on attend, plus le danger grandit.`,
        d: `D'après l'estimation, la concentration en oxygène entrera dans la zone explosive d'ici quelques jours. Le choix rationnel est d'accélérer les préparatifs d'évacuation.`
      },
      flawWhy: `L'estimation de Laplace négligeait un fait chimique élémentaire : l'hydrogène dissous dans l'eau se combine avec l'oxygène. Même si le calcul est juste, une prémisse fausse donne une réponse fausse.`,
      opt: [
        { l: `Faire vérifier les calculs et réduire la bulle peu à peu`, d: `Comparer les calculs de plusieurs organismes. En parallèle, réduire la bulle en ajustant progressivement la pression. Centraliser l'information en un seul point de contact.`,
          ok: `La conclusion est tombée : il n'y avait aucun risque d'explosion. En quelques jours, la bulle a fortement diminué. Le 1er avril, le président Carter a visité la centrale.`,
          ng: `La bulle a diminué. Mais tant que la crainte n'était pas écartée, les médias ont continué de propager l'angoisse.` },
        { l: `Annoncer un risque d'explosion et préparer l'évacuation à 20 miles`, d: `Par précaution, agir en supposant le pire.`,
          ok: `Les plans d'évacuation étaient prêts. Mais quand il est apparu qu'il n'y avait jamais eu de danger, l'annonce a été perçue comme une fausse alerte.`,
          ng: `Après l'annonce, une foule de gens dans un rayon de 20 miles s'est mise en route d'un coup. La confusion s'est répandue.`,
          tl: `Un risque d'explosion d'hydrogène est annoncé. Une évacuation massive à 20 miles commence et la confusion se répand.` },
        { l: `Baisser vite la pression et éliminer la bulle d'un coup`, d: `Avant que la bulle ne grossisse, faire chuter brutalement la pression pour s'en débarrasser.`,
          ok: `La bulle a diminué. Mais la chute rapide de pression a fait monter brièvement la température du cœur.`,
          ng: `La chute rapide de pression a fait gonfler la bulle, et une partie du cœur s'est de nouveau retrouvée à découvert.`,
          tl: `Une chute rapide de pression fait gonfler la bulle, et le cœur est de nouveau découvert.` }
      ],
      hist: `Harold Denton, de la NRC, s'est rendu sur place, et les informations de la centrale et du gouvernement fédéral ont été centralisées en un seul point de contact. Les calculs de plusieurs organismes ont montré que la bulle ne risquait pas d'exploser. En quelques jours, la bulle a fortement diminué. Le 1er avril, le président Carter a visité la centrale.`,
      lesson: `Plus un calcul est effrayant, plus il faut en faire vérifier les prémisses par quelqu'un d'autre. Pendant la vérification, centralisez l'information en un seul point de contact.`,
      histTl: `La bulle d'hydrogène ne présentait aucun risque d'explosion. Le président Carter s'est rendu sur le site.`
    }
  ]
};

window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.gemini8 = {
  title: `Gemini 8`,
  sub: `La vrille qui ne voulait pas s'arrêter`,
  year: `Mars 1966`,
  place: `En orbite terrestre, à bord de Gemini 8`,
  role: `Commandant de Gemini 8`,
  roleNote: `À la place de Neil Armstrong (avec David Scott à bord)`,
  meters: [`Sécurité de l'équipage`, `Contrôle du vaisseau`, `Résultats de la mission`],
  intro: [
    `Mars 1966. Sur la route des alunissages Apollo, les États-Unis testent de nouvelles techniques avec le vaisseau biplace Gemini.`,
    `Pour atteindre la Lune, deux vaisseaux doivent s'unir dans l'espace. C'est l'amarrage. Personne ne l'a encore fait.`,
    `Le 16 mars, un véhicule cible Agena sans équipage a décollé le premier. Environ 1 heure et 40 minutes plus tard, Gemini 8 l'a suivi en orbite.`,
    `Vous êtes le commandant Neil Armstrong. Sur le siège voisin se trouve votre pilote, David Scott.`
  ],
  endings: [
    { title: `Les deux hommes rentrent`, text: `La vrille s'est arrêtée, et vous avez attendu tous les deux les secours en sécurité sur la mer. La mission s'est achevée tôt, mais vous ne vous êtes jamais trompé sur l'ordre des priorités.` },
    { title: `Rentrés, de justesse`, text: `Vous êtes revenus tous les deux. Mais les retards et les hésitations vous ont plusieurs fois poussés près de la limite.` },
    { title: `Toujours en vrille`, text: `Le moyen d'arrêter la vrille est arrivé trop tard.` }
  ],
  epilogue: `Dans l'histoire, Armstrong et Scott sont rentrés sains et saufs. Gemini 8 a réalisé le premier amarrage dans l'espace, mais le vol prévu de trois jours a été écourté après environ 10 heures et 40 minutes. On pense que la panne venait d'un court-circuit électrique dans le système du propulseur n° 8. Trois ans plus tard, Armstrong a posé le pied sur la Lune en tant que commandant d'Apollo 11. Scott a ensuite volé sur Apollo 9 et Apollo 15.`,
  turns: [
    {
      clock: `16 mars, environ 6 heures après le lancement`,
      title: `Le premier amarrage`,
      sit: `Gemini 8 a rattrapé le véhicule cible Agena sans équipage, déjà en orbite. Il n'est plus qu'à courte distance. Jamais deux vaisseaux ne se sont unis dans l'espace. Le sol vous a donné le feu vert pour l'amarrage. Plus tard dans le vol, Scott doit effectuer une sortie dans l'espace.`,
      rep: [
        { f: `État de l'Agena`, t: `L'Agena garde une attitude stable. Les vérifications menées depuis le sol n'ont révélé aucun problème majeur.` },
        { f: `Plan de vol`, t: `Amarrez-vous lentement. Un choc violent pourrait endommager le collier d'amarrage.` },
        { f: `Officier des ergols`, t: `Le carburant OAMS ne manque pas. Si vous approchez vite et gagnez du temps, la suite du programme sera plus facile.`, why: `Une approche rapide risquait d'endommager le collier d'amarrage ou de dévier le vaisseau lors d'une collision. Le carburant en réserve était destiné aux imprévus. De fait, les ennuis qui suivirent allaient largement vider les réservoirs de l'OAMS.` }
      ],
      inv: `Vous avez volé à côté de l'Agena et l'avez inspecté. Le collier d'amarrage est intact et son attitude est stable. Une approche lente devrait bien se passer.`,
      adv: {
        c: `C'est une première. Nous pourrions nous en tenir aujourd'hui à un vol côte à côte et garder l'amarrage pour une autre fois.`,
        a: `Nous ne pouvons gaspiller ni carburant ni temps. Foncez et amarrez-vous. Le programme est serré.`,
        d: `Inspecter d'abord puis s'amarrer lentement offre le meilleur équilibre entre chances de succès et consommation de carburant.`
      },
      flawWhy: `Ares n'a regardé que le programme immédiat. Précipiter un premier amarrage risque d'endommager le collier et brûle un carburant dont vous pourriez avoir besoin en cas d'urgence.`,
      opt: [
        { l: `Inspecter en vol, puis s'amarrer lentement`, d: `Passer un moment près de l'Agena pour vérifier son état et son attitude. Puis approcher lentement et s'amarrer.`,
          ok: `Le nez a glissé dans le collier d'amarrage de l'Agena et les deux véhicules se sont verrouillés. C'est le premier amarrage dans l'espace. Des acclamations ont éclaté au centre de contrôle.`,
          ng: `L'amarrage a réussi. Mais l'alignement a pris plus de temps que prévu.` },
        { l: `S'amarrer tout de suite pour gagner du temps`, d: `Réduire les vérifications au minimum et foncer.`,
          ok: `Vous êtes amarrés. Mais le choc a été rude et vous vous inquiétez pour le collier d'amarrage.`,
          ng: `Vous êtes arrivés trop vite et avez rebondi sur le collier. Il a fallu du carburant pour vous replacer.`,
          tl: `Un amarrage précipité sans vérification endommage le collier et gaspille du carburant.` },
        { l: `Renoncer à l'amarrage et voler côte à côte`, d: `Ne pas forcer une première tentative. Tester seulement le vol en formation.`,
          ok: `Vous avez volé côte à côte en sécurité. Mais le plus grand objectif, l'amarrage, n'a pas été atteint.`,
          ng: `Le vol s'est limité à la formation, et le sol s'inquiète du retard pris sur le programme.`,
          tl: `L'amarrage est abandonné, et la première union de vaisseaux dans l'espace est repoussée.` }
      ],
      hist: `Armstrong a volé un moment à côté de l'Agena et l'a inspecté. Environ six heures et demie après le lancement, il s'est approché lentement et s'est amarré. C'était la première fois que deux vaisseaux s'amarraient dans l'espace.`,
      lesson: `Plus une tâche est nouvelle, plus il faut douter des raisons de se presser. La marge que vous conservez compte ensuite davantage que les minutes gagnées.`,
      histTl: `Réalisation du premier amarrage dans l'espace`
    },
    {
      clock: `Environ 30 minutes après l'amarrage`,
      title: `Le vaisseau se met à tourner`,
      sit: `Toujours amarré à l'Agena, le vaisseau s'est mis lentement en roulis. Vous n'avez plus de contact avec les stations au sol. Quand vous le corrigez avec l'OAMS (système de manœuvre et de contrôle d'attitude en orbite), le roulis reprend un peu plus tard. Après l'amarrage, le sol vous avait dit en substance : « Si les commandes de l'Agena font des siennes, coupez-les et pilotez avec Gemini. »`,
      rep: [
        { f: `Indicateur d'attitude`, t: `Le roulis revient chaque fois que vous l'arrêtez. Il s'accélère un peu.` },
        { f: `Communications`, t: `Vous êtes hors de portée du sol. Vous ne pourrez pas demander conseil avant de survoler la prochaine station.` },
        { f: `Première impression`, t: `Le système de commande de l'Agena s'est emballé. Si nous ne nous désamarrons pas tout de suite, il va secouer tout le vaisseau.`, why: `À ce stade, rien ne prouvait que l'Agena était en cause. La vraie cause était un propulseur de Gemini. Se désamarrer à la hâte en pleine rotation, sans connaître la cause, risquait aussi une collision entre les deux véhicules.` }
      ],
      inv: `Vous avez vérifié l'affichage d'état de l'Agena. Rien n'indique clairement que l'Agena réagit à des ordres. Impossible encore de dire quel véhicule est en cause.`,
      adv: {
        c: `D'abord, faites ce que le sol a dit et coupez les commandes de l'Agena. Ne vous désamarrez qu'une fois la cause connue.`,
        a: `Faites taire l'Agena et maîtrisez-le avec les commandes de Gemini. C'est nous qui commandons.`,
        d: `Le système de commande de l'Agena suscitait des inquiétudes avant le vol. L'Agena étant la cause la plus probable, mieux vaut se désamarrer maintenant.`
      },
      flawWhy: `Laplace a confondu « il y avait des inquiétudes avant le vol » avec « la probabilité qu'il soit en cause ». Sauter les vérifications coûte cher si l'hypothèse est fausse.`,
      opt: [
        { l: `Couper les commandes de l'Agena et corriger avec Gemini`, d: `Comme le sol l'a conseillé, couper le contrôle d'attitude de l'Agena. Annuler le roulis avec l'OAMS de Gemini.`,
          ok: `Quand vous avez coupé les commandes de l'Agena, le roulis a commencé à faiblir. Mais au bout d'un moment, il a repris.`,
          ng: `Même avec l'Agena coupé, le roulis ne cesse pas. Seul le carburant de l'OAMS continue de baisser.` },
        { l: `Se désamarrer aussitôt de l'Agena`, d: `Considérer l'Agena comme la cause et s'en éloigner au plus vite.`,
          ok: `Le désamarrage s'est fait sans dommage. Mais vous ignorez toujours la cause, et le roulis continue.`,
          ng: `Au désamarrage en pleine rotation, les deux véhicules ont failli se toucher. Le roulis s'est encore accéléré.`,
          tl: `L'équipage se désamarre de l'Agena en pleine rotation, sans connaître la cause.` },
        { l: `Attendre de pouvoir parler au sol`, d: `Aucun conseil possible hors de portée. Tenir avec les commandes jusqu'à la prochaine station.`,
          ok: `Vous avez réussi à tenir votre attitude jusqu'à l'approche de la station suivante. Mais vous avez consommé beaucoup de carburant.`,
          ng: `Pendant votre attente, le roulis s'est accéléré et le carburant a continué de baisser.`,
          tl: `Le roulis s'accélère pendant que l'équipage attend les instructions du sol.` }
      ],
      hist: `L'équipage a coupé le contrôle d'attitude de l'Agena et tenté de stabiliser le vaisseau avec l'OAMS de Gemini. Le roulis a faibli un instant, mais s'est bientôt renforcé.`,
      lesson: `Un avertissement préalable aide à choisir ce qu'il faut soupçonner en premier. Mais il ne désigne pas à lui seul la cause.`,
      histTl: `Commandes de l'Agena coupées et tentative de correction avec Gemini`
    },
    {
      clock: `Quelques minutes après le début du roulis`,
      title: `Se désamarrer ou non ?`,
      sit: `Le roulis ne s'arrête pas. Les deux véhicules amarrés sont violemment secoués, ce qui met à rude épreuve le collier d'amarrage. L'Agena transporte une grande quantité de carburant. S'il se brise, nul ne sait ce qui peut arriver. Puis vous remarquez que le carburant OAMS de Gemini est tombé à environ 30 %.`,
      rep: [
        { f: `Jauge de carburant OAMS`, t: `Il reste environ 30 %. La baisse est bien plus rapide que prévu.` },
        { f: `Collier d'amarrage`, t: `Les forces dues à la rotation pourraient endommager le collier ou le vaisseau.` },
        { f: `Avis du sol`, t: `Les commandes de l'Agena suscitaient des inquiétudes. La cause est forcément l'Agena. Désamarrez-vous et le roulis cessera.`, why: `La façon dont le carburant baissait montrait qu'un propulseur de Gemini tirait toujours. La cause était le propulseur n° 8 de Gemini, bloqué en poussée. Après le désamarrage, Gemini, plus léger, se mit à tourner encore plus vite.` }
      ],
      inv: `Les commandes de l'Agena toujours coupées, vous avez surveillé le carburant. Seul celui de Gemini continue de baisser. La cause est très probablement sur Gemini.`,
      adv: {
        c: `Nous devrions nous éloigner avant que le vaisseau se brise. L'Agena est plein de carburant. Mettre de la distance est le plus sûr.`,
        a: `Réactivez les commandes de l'Agena et utilisez les deux pour écraser le roulis.`,
        d: `La consommation de carburant désigne des propulseurs qui tirent sur Gemini. Restez amarrés, coupez nos propulseurs et vérifiez.`
      },
      flawWhy: `Minerva pensait que s'éloigner serait sûr. Mais les jauges montraient que la cause était Gemini lui-même. Se désamarrer avec le problème toujours à bord n'arrêterait pas le roulis.`,
      opt: [
        { l: `Se désamarrer et s'écarter de l'Agena`, d: `S'éloigner de l'Agena avant que la structure ne cède.`,
          ok: `Le désamarrage a réussi et les deux véhicules ne se sont pas heurtés. Mais Gemini, désormais plus léger, s'est mis à tourner encore plus vite.`,
          ng: `Juste après votre recul, la vrille s'est brusquement accélérée. Les instruments deviennent difficiles à lire.` },
        { l: `Rester amarrés et couper l'OAMS pour vérifier`, d: `Couper l'alimentation des propulseurs de Gemini. Voir si la force qui entretient le roulis disparaît.`,
          ok: `L'OAMS coupé, la force qui entretenait le roulis a disparu. Vous avez appris que la cause était sur Gemini, et les deux véhicules se sont lentement calmés.`,
          ng: `L'OAMS coupé, le roulis a faibli. Mais le collier d'amarrage avait déjà beaucoup souffert.`,
          tl: `L'OAMS est coupé, prouvant que la cause est sur Gemini. Le roulis se calme sans désamarrage.` },
        { l: `Réactiver l'Agena et forcer avec les deux`, d: `Utiliser aussi le contrôle d'attitude de l'Agena et annuler le roulis avec les deux véhicules.`,
          ok: `Le roulis a faibli un instant. Mais la cause est toujours là, et le carburant continue de baisser.`,
          ng: `Les deux systèmes de commande se sont contrariés, et le roulis est devenu encore plus erratique.`,
          tl: `L'équipage réactive les commandes de l'Agena pour forcer l'arrêt du roulis et épuise le carburant.` }
      ],
      hist: `Craignant que la rotation ne disloque le vaisseau, Armstrong et Scott se sont désamarrés de l'Agena. Mais Gemini était désormais plus léger, et la vrille s'est encore accélérée.`,
      lesson: `Avant de vous éloigner d'un danger, assurez-vous de savoir où il se trouve. L'indice est parfois dans la vitesse à laquelle une jauge baisse.`,
      histTl: `Désamarrage de l'Agena. La vrille s'est encore accélérée.`
    },
    {
      clock: `Juste après le désamarrage`,
      title: `Un tour par seconde`,
      sit: `Gemini tourne maintenant à près d'un tour par seconde. Votre vue se brouille et les instruments deviennent illisibles. Si cela continue, vous pourriez perdre connaissance. Le contact est rétabli avec un navire de poursuite, et Scott signale : « Nous avons de sérieux problèmes ici. » L'outil à portée de main est le RCS (système de contrôle de rentrée), réservé au retour dans l'atmosphère. Mais selon les règles, une fois le RCS utilisé, la mission doit s'arrêter et l'équipage rentrer au plus vite.`,
      rep: [
        { f: `Indicateur de rotation`, t: `La vrille approche un tour par seconde. Elle s'accélère encore.` },
        { f: `RCS`, t: `Les deux anneaux de propulseurs de rentrée n'ont pas encore servi. Leurs réservoirs sont pleins.` },
        { f: `Hypothèses d'entraînement`, t: `Même si un propulseur reste bloqué, le reste de l'OAMS peut le compenser. Continuez à actionner le manche et vous l'arrêterez.`, why: `Le propulseur n° 8, bloqué, continuait de tirer, et il restait peu de carburant OAMS. La vrille atteignait près d'un tour par seconde, au-delà de ce que le manche pouvait compenser.` }
      ],
      inv: `Vous avez vérifié la jauge de carburant OAMS. Il en reste très peu, et la vrille ne ralentit pas, même avec le manche à fond. Il est trop tard pour l'arrêter avec l'OAMS.`,
      adv: {
        c: `Utilisez le moyen sûr tant que vous êtes encore tous les deux conscients. Il est permis d'abandonner la mission.`,
        a: `Il suffit de trouver le propulseur défaillant pour poursuivre la mission. Coupez-les un par un.`,
        d: `Utiliser le RCS met fin à la mission, selon les règles. Les chances de la poursuivre sont plus élevées si vous tenez avec l'OAMS.`
      },
      flawWhy: `Laplace n'avait qu'un but : poursuivre la mission. Il a laissé de côté la variable la plus lourde de toutes : le risque que l'équipage perde connaissance.`,
      opt: [
        { l: `Couper l'OAMS et stopper la vrille avec le RCS`, d: `Couper l'alimentation de l'OAMS et activer les propulseurs de rentrée du RCS. Accepter la fin de la mission.`,
          ok: `Avec le RCS, la vrille a ralenti peu à peu, puis s'est arrêtée. En testant les propulseurs OAMS un par un, vous avez découvert que le n° 8 était resté bloqué en poussée.`,
          ng: `La vrille s'est arrêtée. Mais vous avez consommé une grande part du carburant RCS.` },
        { l: `Tenir avec les commandes de l'OAMS`, d: `Utiliser le RCS met fin à la mission. Continuer à lutter contre la vrille avec l'OAMS.`,
          ok: `La vrille a un peu ralenti. Mais le carburant OAMS est presque épuisé.`,
          ng: `Tout devient noir. Vous ne distinguez plus les interrupteurs devant vous.`,
          tl: `En s'obstinant avec l'OAMS, l'équipage voit la vrille s'accélérer et manque de perdre connaissance.` },
        { l: `Couper les propulseurs un par un`, d: `Trouver quel propulseur est bloqué en poussée et ne couper que celui-là.`,
          ok: `Par chance, vous avez vite trouvé le propulseur n° 8. Vous avez stoppé la vrille sans utiliser le RCS.`,
          ng: `Pendant que vous cherchiez l'interrupteur, la vrille s'est encore accélérée, et vous avez commencé à perdre connaissance.`,
          tl: `L'équipage cherche le propulseur défaillant en pleine vrille et perd un temps précieux.` }
      ],
      hist: `Armstrong a coupé l'OAMS et activé les propulseurs de rentrée du RCS pour arrêter la vrille. Il a ensuite testé les propulseurs OAMS un par un et découvert que le n° 8 n'avait pas cessé de tirer. Au plus fort de la rotation, les deux hommes auraient été près de perdre connaissance.`,
      lesson: `Utiliser l'outil qui sauve des vies peut vous coûter un autre objectif. Gardez malgré tout vos priorités dans le bon ordre.`,
      histTl: `Vrille stoppée avec le RCS et propulseur n° 8 défaillant identifié`
    },
    {
      clock: `Après l'arrêt de la vrille`,
      title: `Un retour anticipé`,
      sit: `La vrille s'est arrêtée. Mais une bonne partie du carburant RCS est partie. Les règles de mission imposent, une fois le RCS utilisé, un retour au plus vite. Le plan prévoyait un vol de trois jours, avec encore une sortie de Scott dans l'espace. Si vous descendez maintenant, vous amerrirez dans la zone de récupération de secours du Pacifique occidental, et non dans la zone principale de l'Atlantique.`,
      rep: [
        { f: `Centre de contrôle`, t: `Nous confirmons l'utilisation du RCS. Conformément aux règles, nous préparons un retour anticipé.` },
        { f: `Forces de récupération`, t: `Nous pouvons envoyer navires et avions dans la zone de secours du Pacifique occidental. Mais ce sera plus long que dans la zone principale.` },
        { f: `Responsable de la sortie`, t: `Il reste beaucoup de carburant RCS. Volez encore un peu, faites la sortie, puis redescendez.`, why: `Le RCS était le cordon de survie pour tenir l'attitude pendant la rentrée. Une grande part de son carburant était partie, et l'OAMS était en panne. Continuer sans secours aurait pu mener à une rentrée ratée.` }
      ],
      inv: `Vous avez vérifié le carburant RCS avec le centre de contrôle. Il suffit pour la rentrée, mais il n'y a presque aucune marge. La cause de la panne de l'OAMS reste inconnue.`,
      adv: {
        c: `Les règles sont faites exactement pour cela. Redescendons maintenant.`,
        a: `Nous savons où est la panne. Ce serait du gâchis d'abandonner la sortie après être allés si loin.`,
        d: `La récupération est plus sûre dans la zone principale. Volez encore un peu et amerrissez dans l'Atlantique pour réduire le risque.`
      },
      flawWhy: `Ares ne voulait pas perdre les résultats de la mission. Il a trop négligé le fait que le carburant RCS nécessaire à la rentrée était bas et que l'OAMS restait en panne.`,
      opt: [
        { l: `Suivre les règles et descendre dans le Pacifique`, d: `Mettre fin à la mission et rentrer dès que possible vers la zone de récupération de secours.`,
          ok: `La rentrée s'est bien passée. Un avion de secours a survolé le vaisseau à flot, et des nageurs ont fixé un collier de flottaison. Environ trois heures plus tard, un destroyer a recueilli les deux hommes.`,
          ng: `La récupération a été longue, et vous avez attendu tous les deux, ballottés par les vagues. Mais vous étiez sains et saufs.` },
        { l: `Voler jusqu'à pouvoir amerrir dans l'Atlantique`, d: `Viser la zone principale, où les forces de récupération sont prêtes.`,
          ok: `Vous avez amerri sans encombre dans l'Atlantique. Mais poursuivre avec une panne à bord a tenu le sol sur des charbons ardents pendant des heures.`,
          ng: `Au fil du vol, le carburant RCS a encore baissé. Il ne restait presque plus de marge pour la rentrée.`,
          tl: `L'équipage laisse passer la zone de secours et continue de voler avec la panne à bord.` },
        { l: `Garder le propulseur coupé et faire la sortie`, d: `Vous savez quel propulseur est en panne. Réaliser le plus possible du plan restant.`,
          ok: `La sortie a été brève. Mais le centre de contrôle a vivement protesté contre cette violation des règles.`,
          ng: `L'attitude du vaisseau a dérivé pendant la sortie. Le carburant RCS est tombé au strict minimum pour la rentrée.`,
          tl: `L'équipage continue avec peu de carburant RCS et force la sortie dans l'espace.` }
      ],
      hist: `Le centre de contrôle a décidé un retour anticipé. Environ 10 heures et 40 minutes après le lancement, Gemini 8 a amerri dans le Pacifique occidental, à l'est d'Okinawa. Environ trois heures plus tard, le destroyer USS Leonard F. Mason a recueilli les deux hommes. Le vol de trois jours prévu et la sortie dans l'espace ont été annulés.`,
      lesson: `Les règles sont des décisions réfléchies au calme. C'est juste après le chaos qu'elles méritent le plus qu'on leur fasse confiance.`,
      histTl: `Retour anticipé selon les règles et amerrissage dans le Pacifique occidental`
    }
  ]
};

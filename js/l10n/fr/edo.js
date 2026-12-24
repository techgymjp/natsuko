window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.edo = {
  title: `La reddition sans effusion de sang du château d'Edo`,
  sub: `Sauvez de la guerre une ville d'un million d'âmes`,
  year: `1868`,
  place: `Edo : le château d'Edo et la demeure de Katsu`,
  role: `Commissaire de l'armée de l'ancien shogunat`,
  roleNote: `À la place de Katsu Kaishū`,
  meters: [`La ville et ses habitants`, `Survie de la maison Tokugawa`, `Marge de négociation`],
  intro: [
    `Janvier 1868. À Toba-Fushimi, au sud de Kyoto, l'armée du shogunat a été battue par les forces du nouveau gouvernement impérial.`,
    `L'ancien shogun, Tokugawa Yoshinobu, a quitté le château d'Osaka et regagné Edo à bord d'un navire de guerre. Le nouveau gouvernement l'a déclaré « ennemi de la cour » et marche vers l'est.`,
    `Plus d'un million de personnes vivent à Edo. Si elle devient un champ de bataille, la ville brûlera.`,
    `Vous êtes Katsu Kaishū, commissaire de l'armée de l'ancien shogunat. Les dates suivent l'ancien calendrier lunaire japonais de l'époque.`
  ],
  endings: [
    { title: `Une reddition sans effusion de sang`, text: `Le château d'Edo a été remis sans un seul coup de feu. La ville d'un million d'habitants n'a pas brûlé, et la maison Tokugawa a survécu.` },
    { title: `La ville épargnée, la guerre continue`, text: `La majeure partie d'Edo a échappé aux combats. Mais d'anciens vassaux qui n'avaient plus rien à perdre ont longtemps continué à se battre à travers le pays.` },
    { title: `Edo en flammes`, text: `Décision après décision, vous avez fait d'Edo un champ de bataille. La ville a brûlé, et de nombreuses vies ont été perdues.` }
  ],
  epilogue: `Dans l'histoire, le château d'Edo fut remis sans combat au nouveau gouvernement le 11e jour du 4e mois de 1868. Le même jour, Yoshinobu quitta Edo pour vivre en résidence surveillée à Mito. Au 5e mois, les Shōgitai, retranchés à Ueno, furent vaincus, et la guerre se déplaça vers le nord-est puis à Hakodate. Tayasu Kamenosuke, le futur Tokugawa Iesato, devint le chef de la maison Tokugawa, qui survécut comme fief de 700 000 koku à Sunpu. Plus tard dans l'année, Edo fut rebaptisée Tokyo.`,
  turns: [
    {
      clock: `Fin du 1er mois 1868`,
      title: `Combattre ou se soumettre ?`,
      sit: `Jour après jour, on tient conseil au château d'Edo. Le commissaire aux finances Oguri Tadamasa et d'autres veulent affronter l'armée impériale à Hakone et la prendre au piège avec la flotte du shogunat depuis la baie de Suruga. La marine du shogunat passe pour plus forte que celle du nouveau gouvernement. Mais Yoshinobu dit ne pas vouloir défier la cour, et Oguri a été démis. Vous venez d'être nommé commissaire de l'armée. C'est désormais à vous de fixer le cap.`,
      rep: [
        { f: `Un officier de marine`, t: `Avec le Kaiyō Maru et les autres, nos navires surclassent tout ce que possède le nouveau gouvernement. En mer, nous ne pouvons pas perdre.` },
        { f: `Un vassal partisan de la guerre`, t: `Tous les fiefs de l'est sont du côté des Tokugawa. L'armée impériale n'est qu'un assemblage d'hommes de Satsuma et de Chōshū. Elle ne passera pas Hakone.`, why: `Après la défaite de Toba-Fushimi, de nombreux fiefs se rallièrent au nouveau gouvernement. L'armée impériale avança par trois grandes routes, et la plupart des fiefs sur son chemin la laissèrent passer sans combattre.` },
        { f: `Un interprète de la légation de France`, t: `Le ministre Léon Roches dit que la France est prête à aider le shogunat s'il se bat.` }
      ],
      inv: `Vous avez fait surveiller les fiefs. La plupart de ceux qui bordent le Tōkaidō se préparent déjà à laisser passer l'armée impériale. « L'est est tout entier avec nous » n'était qu'un vœu pieux.`,
      adv: {
        c: `Si nous combattons, Edo et ses habitants brûleront les premiers. Montrez votre soumission et ouvrez la voie aux pourparlers.`,
        a: `Les fiefs de l'est sont avec nous, et la mer est à nous. Si nous les affrontons à Hakone, nous pouvons encore gagner.`,
        d: `À comparer les armements, le soutien français augmenterait fortement les chances de victoire de l'ancien shogunat.`
      },
      flawWhy: `Ares a pris pour un fait l'affirmation du vassal selon laquelle « l'est est tout entier avec nous ». En réalité, de nombreux fiefs se ralliaient déjà au nouveau gouvernement.`,
      opt: [
        { l: `Conseiller une résistance totale`, d: `L'armée tient Hakone tandis que la flotte frappe depuis la baie de Suruga.`,
          ok: `Les défenses de Hakone sont en place. Mais le nouveau gouvernement y voit la « rébellion d'un ennemi de la cour » et accélère ses plans d'offensive générale.`,
          ng: `Les fiefs rejoignent l'un après l'autre le nouveau gouvernement, et la ligne de Hakone est prise à revers. La guerre se rapproche d'Edo.`,
          tl: `L'ancien shogunat résiste à Hakone. Le Tōkaidō devient un champ de bataille.` },
        { l: `Conseiller la soumission et chercher à négocier`, d: `Faire connaître la soumission de Yoshinobu et dire au nouveau gouvernement qu'il ne combattra pas. Puis chercher un interlocuteur.`,
          ok: `Au 2e mois, Yoshinobu s'est installé au temple Kan'ei-ji, à Ueno, et s'est placé en réclusion. Les partisans de la guerre fulminent, mais une voie vers les pourparlers s'est ouverte.`,
          ng: `Vous avez montré que vous ne combattriez pas. Mais l'armée impériale continue d'avancer, et les partisans de la guerre vous traitent de lâche dans votre dos.` },
        { l: `Riposter avec le soutien de la France`, d: `Accepter des conseillers militaires et des armes français et affronter l'armée impériale.`,
          ok: `Vous avez les armes. Mais la Grande-Bretagne penche de plus en plus vers le nouveau gouvernement, et la guerre civile devient un bras de fer entre puissances étrangères.`,
          ng: `En s'appuyant sur des étrangers, l'ancien shogunat a perdu le soutien du pays. Le nouveau gouvernement a juré d'écraser « l'ennemi de la cour qui s'est rangé avec les étrangers ».`,
          tl: `L'ancien shogunat continue la lutte avec l'aide française. La rivalité entre la Grande-Bretagne et la France déborde dans la guerre civile.` }
      ],
      hist: `Yoshinobu rejeta l'appel aux armes et démit Oguri Tadamasa. On dit aussi qu'il déclina l'offre d'aide du ministre français Roches. Au 2e mois, il se retira au Kan'ei-ji, à Ueno, et se plaça en réclusion en signe de soumission. En tant que commissaire de l'armée, Katsu s'employa à trouver un moyen de négocier avec le nouveau gouvernement.`,
      lesson: `Quand vous comptez vos alliés, séparez l'espoir des faits. Plus quelqu'un affirme fort que « tout le monde est avec nous », plus cela mérite vérification.`,
      histTl: `Yoshinobu a choisi la soumission et s'est retiré au Kan'ei-ji`
    },
    {
      clock: `Début du 3e mois 1868`,
      title: `Un émissaire à Sunpu`,
      sit: `L'armée impériale a atteint Sunpu, l'actuelle Shizuoka. L'assaut général contre Edo serait fixé au 15. L'homme qui dirige réellement la campagne au quartier général est Saigō Takamori, de Satsuma. D'autres émissaires sont partis avant avec des suppliques, mais aucune réponse claire n'est revenue. Yamaoka Tetsutarō (Tesshū), l'un des gardes de Yoshinobu, demande à être envoyé à Sunpu. Chez vous, vous détenez Masumitsu Kyūnosuke, un samouraï de Satsuma capturé l'année précédente.`,
      rep: [
        { f: `Du palais intérieur`, t: `La princesse Kazu (Seikan'in-no-miya) supplie elle aussi la cour de laisser survivre la maison Tokugawa.` },
        { f: `Un inspecteur`, t: `Yamaoka est une fine lame, mais il n'a jamais rien négocié. Nul ne sait s'il pourra même traverser les lignes ennemies jusqu'à Sunpu.` },
        { f: `Un capitaine va-t-en-guerre`, t: `Saigō ne s'arrêtera qu'avec la tête du seigneur Yoshinobu. Tout émissaire que nous enverrons sera simplement abattu.`, why: `Saigō reçut Yamaoka à Sunpu et posa des conditions de reddition. Il était prêt à négocier. Refuser d'envoyer un émissaire sur cette hypothèse aurait gâché l'occasion.` }
      ],
      inv: `Vous avez fait sonder l'ambiance à Sunpu. Certains, au quartier général, semblent vouloir prendre Edo sans combat si les conditions sont bonnes. Rien de solide n'indique que Saigō refuse de parler.`,
      adv: {
        c: `La détermination de Yamaoka est réelle. Si Masumitsu de Satsuma l'accompagne, il traversera plus facilement le camp ennemi.`,
        a: `Envoyez un émissaire et ils ne verront que notre faiblesse. Renforcez nos défenses et ne leur donnez aucune raison d'attaquer.`,
        d: `Vu la force et la vitesse d'avance de l'armée impériale, la probabilité que des pourparlers aboutissent est faible. Les ressources doivent aller à la défense.`
      },
      flawWhy: `Laplace a calculé les chances de la négociation d'après le seul écart des effectifs. Il a omis que Saigō avait lui aussi des raisons de prendre Edo sans combat.`,
      opt: [
        { l: `Envoyer Yamaoka avec une lettre, et Masumitsu`, d: `Écrire une lettre à Saigō et la confier à Yamaoka. Lui adjoindre Masumitsu, l'homme de Satsuma, pour l'aider à traverser les lignes ennemies.`,
          ok: `Le 9, Yamaoka a rencontré Saigō à Sunpu. Saigō a posé des conditions de reddition et s'est montré disposé à vous rencontrer.`,
          ng: `Yamaoka a atteint Sunpu, mais rien n'est entièrement réglé. Vous avez toutefois désormais un moyen d'atteindre Saigō directement.` },
        { l: `Envoyer une délégation officielle de hauts dignitaires`, d: `Placer à sa tête de hauts fonctionnaires et l'envoyer au quartier général en mission officielle.`,
          ok: `La délégation a atteint le quartier général. Mais le temps est passé en questions de protocole, et les conditions elles-mêmes n'ont pas avancé.`,
          ng: `La nombreuse délégation a été arrêtée en route et a perdu des jours avant d'atteindre Sunpu.`,
          tl: `Une délégation officielle est arrêtée en route et perd un temps précieux.` },
        { l: `N'envoyer personne et renforcer les défenses`, d: `Ne rien attendre des pourparlers. Fortifier Edo et attendre de voir ce que fera l'adversaire.`,
          ok: `Les défenses d'Edo sont renforcées. Mais au quartier général, on commence à croire que la soumission n'est qu'un mot.`,
          ng: `La nouvelle des fortifications est parvenue au nouveau gouvernement et a durci sa résolution d'attaquer.`,
          tl: `Aucun émissaire n'est envoyé et Edo est fortifiée. Le nouveau gouvernement est plus décidé que jamais à attaquer.` }
      ],
      hist: `Katsu rencontra Yamaoka pour la première fois et, confiant en sa détermination, lui remit une lettre pour Saigō. Avec Masumitsu Kyūnosuke à ses côtés, Yamaoka traversa les camps de l'armée impériale et atteignit Sunpu. Selon la tradition, il s'annonça ainsi : « Yamaoka Tetsutarō, vassal de Tokugawa Yoshinobu, ennemi de la cour, je passe ! » Le 9, Yamaoka rencontra Saigō.`,
      lesson: `La négociation commence par vérifier si l'autre est prêt à écouter. Décider que « c'est inutile » est en soi un pari.`,
      histTl: `Yamaoka Tesshū a rencontré Saigō à Sunpu`
    },
    {
      clock: `Vers le 10e jour du 3e mois 1868`,
      title: `Se préparer à l'échec`,
      sit: `Yamaoka est de retour. Saigō a posé sept conditions, dont la remise de Yoshinobu au fief de Bizen, la reddition du château d'Edo et celle des navires et des armes. Yamaoka a plaidé avec force qu'une condition, livrer Yoshinobu à un autre fief, ne pourrait jamais être acceptée. Saigō a consenti à la laisser en suspens et à vous rencontrer. La réunion aura lieu le 13. L'assaut est fixé au 15. Si les pourparlers échouent, Edo sera un champ de bataille deux jours plus tard.`,
      rep: [
        { f: `Un chef de pompiers`, t: `Les brigades de pompiers d'Edo obéissent à la parole de leurs chefs. Dites-nous ce qu'il vous faut, et nous pouvons agir aussitôt.` },
        { f: `Le chef des bateliers`, t: `Si nous rassemblons les barques du port et des rivières, nous pouvons transporter les habitants à travers la baie jusqu'à Bōsō.` },
        { f: `Un vassal`, t: `L'armée impériale a promis de ne pas toucher aux habitants d'Edo. Vous n'avez pas à vous inquiéter pour la ville.`, why: `Aucune promesse de ce genre n'avait été confirmée. Un assaut général aurait entraîné des combats de rue et des incendies, au grand dam des habitants.` }
      ],
      inv: `Vous avez fait vérifier les proclamations du nouveau gouvernement. Nulle part il n'est promis d'épargner les habitants. Le vassal n'avait entendu qu'une rumeur.`,
      adv: {
        c: `On me dit que l'armée impériale ne touchera pas aux habitants. Préparer des incendies ne ferait que mettre des gens en danger. Misons tout sur les pourparlers.`,
        a: `Annoncez dans tout Edo que nous sommes prêts à la brûler, et qu'ils le sachent. C'est notre carte la plus forte.`,
        d: `La probabilité que les pourparlers échouent n'est pas nulle. Se préparer à limiter les dégâts dans le pire des cas est aussi payant en espérance.`
      },
      flawWhy: `Minerva a fait confiance à une « promesse » que personne n'avait confirmée. Soucieuse des vies, elle était prête à renoncer au seul plan qui protégerait les habitants si les pourparlers échouaient.`,
      opt: [
        { l: `Préparer en secret terre brûlée et évacuation`, d: `Si les pourparlers échouent, barrer la route de l'armée impériale par le feu et évacuer les habitants par bateau. Mettre discrètement dans la confidence les chefs de pompiers et les bateliers.`,
          ok: `Les préparatifs ont été faits sans que personne le remarque. À la réunion, vous aurez un dernier recours.`,
          ng: `Les préparatifs sont prêts, mais l'affaire a fuité dans certains quartiers et l'inquiétude se répand.` },
        { l: `Ne rien préparer et tout miser sur les pourparlers`, d: `Ni feu, ni barques. Ne rien faire qui mette la ville en danger.`,
          ok: `La ville est restée calme. Mais vous entrez dans la réunion avec peu de cartes en main.`,
          ng: `Le nouveau gouvernement a vu que l'ancien shogunat n'avait plus d'options. Vous êtes désavantagé avant même le début des pourparlers.`,
          tl: `Aucun plan n'est prévu en cas d'échec, et Katsu perd son levier dans les pourparlers.` },
        { l: `Annoncer que vous êtes prêt à brûler la ville`, d: `Proclamer dans tout Edo que la ville brûlera si les pourparlers échouent, pour faire pression sur le nouveau gouvernement.`,
          ok: `Le nouveau gouvernement est devenu méfiant. Mais la ville a sombré dans le chaos, et les routes se sont remplies de fuyards.`,
          ng: `La proclamation a semé la panique, et des incendies ont éclaté dans la confusion. Le nouveau gouvernement accuse l'ancien shogunat de prendre Edo en otage.`,
          tl: `L'ancien shogunat annonce qu'il brûlera Edo. La ville cède à la panique.` }
      ],
      hist: `On dit que Katsu avait préparé un plan en cas d'assaut général : allumer des incendies sur la route de l'armée impériale pour stopper son avance et mettre les habitants à l'abri par bateau. Il en aurait aussi parlé avec le chef de pompiers Shinmon Tatsugorō et d'autres. Le plan ne fut jamais rendu public ni utilisé.`,
      lesson: `Entrez dans une négociation avec un plan en cas d'échec. Avec une solution de repli en main, vous n'êtes pas obligé d'accepter des conditions intenables.`,
      histTl: `A préparé en secret terre brûlée et évacuation en cas d'échec`
    },
    {
      clock: `14e jour du 3e mois 1868`,
      title: `La rencontre à la résidence de Satsuma`,
      sit: `Hier, vous avez rencontré Saigō à la résidence du fief de Satsuma, à Edo. C'est aujourd'hui la seconde réunion. Vous devez répondre aux sept conditions. Beaucoup d'anciens vassaux disent préférer combattre que de livrer le château et les navires. L'assaut est fixé à demain.`,
      rep: [
        { f: `Une source proche de la légation britannique`, t: `Le ministre Harry Parkes serait fermement opposé à l'attaque d'un adversaire qui s'est déjà soumis. Il semble l'avoir dit à un envoyé du nouveau gouvernement.` },
        { f: `L'un de vos accompagnateurs à la réunion`, t: `Saigō a parlé comme s'il restait peut-être une marge pour discuter du sort réservé au seigneur Yoshinobu lui-même.` },
        { f: `Un capitaine va-t-en-guerre`, t: `Saigō ne peut pas annuler l'assaut devant son armée. Les pourparlers sont un piège pour gagner du temps. Notre seule issue est de le menacer avec le plan d'incendie.`, why: `Après cette réunion, Saigō annula l'assaut et retourna lui-même à Kyoto discuter des conditions. Les pourparlers n'étaient pas un piège. Une menace aurait pu détruire un accord presque conclu.` }
      ],
      inv: `Vous avez sondé quelqu'un qui connaît l'intérieur du quartier général. Il se dit qu'ils sont prêts à suspendre l'assaut. Rien ne suggère un piège.`,
      adv: {
        c: `Ne rompez pas avec la soumission. Demandez poliment seulement les points que nous ne pouvons pas céder, comme le traitement du seigneur Yoshinobu. Saigō doit avoir ses propres raisons d'éviter le combat.`,
        a: `Les pourparlers sont un piège. Révélez le plan d'incendie et forcez-le à retirer toutes les conditions.`,
        d: `Si nous acceptons toutes les conditions, la probabilité d'échec tombe à zéro. C'est le choix le plus sûr.`
      },
      flawWhy: `Ares a fondé son conseil sur le rapport selon lequel les pourparlers étaient un piège. Saigō était déjà prêt à annuler l'assaut.`,
      opt: [
        { l: `Accepter les sept conditions telles quelles`, d: `Tout accepter, y compris la remise de Yoshinobu au fief de Bizen.`,
          ok: `L'assaut a été arrêté. Mais quand les vassaux ont appris que leur seigneur serait livré à un autre fief, ils sont entrés en fureur, et beaucoup ont déserté.`,
          ng: `L'acceptation des conditions a déchaîné les va-t-en-guerre, et des échauffourées ont éclaté dans tout Edo.`,
          tl: `L'ancien shogunat accepte les sept conditions. Les vassaux désertent en masse.` },
        { l: `Rester soumis, demander la clémence pour Yoshinobu`, d: `Montrer que vous êtes prêt à remettre le château et les armes. Puis demander de l'indulgence, par exemple que Yoshinobu vive en réclusion dans son fief natal de Mito.`,
          ok: `Saigō a annulé l'assaut du lendemain. Il est parti pour Kyoto avec votre réponse.`,
          ng: `Saigō a repoussé l'assaut, mais le traitement des conditions dépend désormais des discussions à Kyoto. L'issue reste incertaine.` },
        { l: `Révéler le plan d'incendie, exiger leur retrait`, d: `Lui dire que vous êtes prêt à brûler Edo et l'obliger à retirer toutes les conditions.`,
          ok: `Saigō a repoussé l'assaut. Mais au nouveau gouvernement, des voix de plus en plus fortes disent qu'il ne faut pas céder aux menaces.`,
          ng: `Les pourparlers ont échoué. L'assaut a commencé, et les incendies se sont élevés dans tout Edo.`,
          tl: `Katsu menace Saigō avec le plan de terre brûlée. Les pourparlers échouent, et l'assaut commence.` }
      ],
      hist: `Les 13 et 14, Katsu et Saigō se rencontrèrent dans les résidences de Satsuma à Edo. Katsu aurait demandé un traitement indulgent, par exemple que Yoshinobu vive en réclusion à Mito, et soulevé la question des modalités de remise du château et des armes. Saigō annula l'assaut du lendemain et retourna à Kyoto pour se concerter. L'opposition du ministre britannique Parkes serait aussi parvenue aux oreilles de Saigō, mais les historiens débattent du poids qu'elle eut sur sa décision.`,
      lesson: `Resserrez-vous sur le seul point que vous ne pouvez céder, et lâchez du terrain sur le reste. Tout accepter et tout rejeter ruinent l'un comme l'autre une négociation.`,
      histTl: `Katsu et Saigō se sont rencontrés. L'assaut contre Edo a été annulé.`
    },
    {
      clock: `Début du 4e mois 1868`,
      title: `Le jour de la remise du château`,
      sit: `Après les discussions de Kyoto, le nouveau gouvernement a annoncé ses conditions. Yoshinobu vivra en réclusion à Mito. Le château d'Edo sera remis le 11 du 4e mois. Les navires de guerre et les armes seront livrés aussi. Mais des rumeurs disent qu'une partie de l'armée compte quitter le château pour combattre ailleurs. Enomoto Takeaki, de la marine, rechigne à livrer les navires. La superficie des terres que conservera la maison Tokugawa n'a pas été décidée.`,
      rep: [
        { f: `Un officier de l'armée`, t: `Les soldats qui veulent se battre se rassemblent autour d'Ōtori Keisuke, le commissaire de l'infanterie.` },
        { f: `Un fonctionnaire des finances`, t: `Tant que les terres des Tokugawa et l'avenir des vassaux ne sont pas réglés, des dizaines de milliers d'anciens vassaux n'ont aucun moyen de vivre. C'est la racine de la colère.` },
        { f: `Un capitaine va-t-en-guerre`, t: `Accordez-moi un mois de plus avant la remise, et je les rallierai tous jusqu'au dernier.`, why: `Ce capitaine n'avait aucun pouvoir sur les autres unités. En fait, Ōtori Keisuke et d'autres firent sortir leurs troupes d'Edo vers l'époque de la remise. Un report n'aurait fait que dire au nouveau gouvernement que la promesse ne serait pas tenue.` }
      ],
      inv: `Vous avez fait surveiller les unités. Les projets de désertion sont déjà très avancés, bien au-delà de ce qu'un seul capitaine pourrait arrêter. Les soldats sont en colère parce qu'ils ne voient aucun avenir pour la maison Tokugawa ni pour eux-mêmes.`,
      adv: {
        c: `Tenez la promesse de remise et pressez fortement le nouveau gouvernement de régler vite l'avenir de la maison Tokugawa. Si les vassaux voient une issue, leur colère retombera.`,
        a: `Remettez le château comme promis. Laissez les va-t-en-guerre à eux-mêmes.`,
        d: `Les va-t-en-guerre sont nombreux. Retarder la remise jusqu'à les avoir persuadés minimise la probabilité d'un affrontement.`
      },
      flawWhy: `Laplace a traité comme une donnée la promesse du capitaine qu'un report rallierait tout le monde. Il a omis que ce report coûterait la confiance du nouveau gouvernement et qu'il n'existait aucun moyen réel de les persuader.`,
      opt: [
        { l: `Remettre le château et poursuivre le dialogue`, d: `Remettre le château le 11. Continuer d'essayer de persuader les va-t-en-guerre, sans les contraindre.`,
          ok: `Le château d'Edo a été remis sans effusion de sang. Mais Ōtori Keisuke et d'autres ont quitté Edo avec leurs troupes, et la flotte d'Enomoto a gardé la plupart de ses navires. La guerre continuera ailleurs.`,
          ng: `Le château a été remis, mais les Shōgitai se sont rassemblés à Ueno, et des braises de conflit couvent encore dans Edo.` },
        { l: `Retarder la remise et les persuader d'abord`, d: `Demander que la date de remise soit repoussée le temps de rallier les va-t-en-guerre.`,
          ok: `Le délai a été accordé, mais la méfiance du nouveau gouvernement s'est aggravée. La persuasion des va-t-en-guerre n'avance pas.`,
          ng: `Le nouveau gouvernement a vu dans le report une promesse rompue et s'est de nouveau préparé à un assaut général.`,
          tl: `Katsu demande de retarder la remise. Le nouveau gouvernement prépare à nouveau un assaut général.` },
        { l: `Remettre le château et presser de fixer le sort des Tokugawa`, d: `Tenir la promesse de remise. En même temps, presser le nouveau gouvernement de régler vite la survie et les terres de la maison Tokugawa, et s'en servir pour montrer aux vassaux comment vivre.`,
          ok: `Le château a été remis sans effusion de sang. L'avenir de la maison Tokugawa ayant été réglé tôt, moins d'anciens vassaux ont rejoint les combats.`,
          ng: `Le château a été remis, mais le nouveau gouvernement ne s'est pas pressé de décider. Malgré tout, une voie pour la survie de la maison Tokugawa a été tracée tôt.`,
          tl: `Le château remis, le règlement des Tokugawa est décidé tôt, et moins de vassaux prennent les armes.` }
      ],
      hist: `Le 11 du 4e mois, le château d'Edo fut remis au nouveau gouvernement, et Yoshinobu partit pour Mito. Mais vers la même époque, Ōtori Keisuke et d'autres firent sortir leurs troupes d'Edo et poursuivirent la lutte du nord du Kantō jusqu'au nord-est. Enomoto Takeaki ne livra pas la plupart des navires de guerre et fit plus tard voile vers le nord. Les Shōgitai, rassemblés à Ueno, furent attaqués par l'armée impériale le 15 du 5e mois et vaincus en une seule journée. Les terres des Tokugawa ne furent officiellement fixées à 700 000 koku à Sunpu que plus tard, à la fin du 5e mois.`,
      lesson: `Même en tenant une grande promesse, l'agitation demeure si ceux qui restent ne voient pas leur avenir. Un accord n'est complet que s'il dit comment les gens vivront ensuite.`,
      histTl: `Le château d'Edo a été remis sans effusion de sang. Des va-t-en-guerre ont quitté Edo.`
    }
  ]
};

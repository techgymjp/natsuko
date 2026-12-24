window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.britain = {
  title: `La bataille d'Angleterre`,
  sub: `Tenez le ciel britannique`,
  year: `Mai à septembre 1940`,
  place: `Quartier général du Fighter Command, Bentley Priory, Angleterre`,
  role: `Commandant en chef du Fighter Command de la RAF`,
  roleNote: `À la place de l'Air Chief Marshal Hugh Dowding`,
  meters: [`Chasseurs et pilotes`, `Réseau de défense aérienne`, `Confiance du gouvernement et du public`],
  intro: [
    `Mai 1940. Les forces allemandes ont envahi en même temps les Pays-Bas, la Belgique et la France.`,
    `Le ciel britannique est gardé par le Fighter Command de la RAF. Son commandant occupe le poste depuis environ quatre ans et a bâti un système qui guide les chasseurs par radar et téléphone.`,
    `Mais les chasseurs manquent. Les nouveaux Spitfire et Hurricane n'arrivent qu'au compte-gouttes.`,
    `Vous êtes le commandant en chef du Fighter Command. Une convocation à une réunion du Cabinet de guerre vient d'arriver.`
  ],
  endings: [
    { title: `Le ciel a tenu`, text: `La Luftwaffe n'a pas pu s'emparer du ciel britannique. Les chasseurs et les pilotes que vous avez préservés ont fermé la route de l'invasion.` },
    { title: `Une défense de justesse`, text: `Le ciel britannique a été défendu, mais de justesse. Le Fighter Command est gravement blessé, et la confiance du gouvernement est ébranlée.` },
    { title: `Le ciel perdu`, text: `Le Fighter Command a épuisé ses forces. Le ciel britannique tombe aux mains de la Luftwaffe.` }
  ],
  epilogue: `Dans l'histoire, la Luftwaffe ne conquit jamais la maîtrise du ciel britannique et, le 17 septembre, Hitler reporta indéfiniment l'invasion de la Grande-Bretagne. En août, le Premier ministre Churchill avait salué les pilotes de chasse : « Jamais, dans l'histoire des conflits humains, tant de gens n'ont dû autant à si peu. » Dowding quitta son commandement en novembre, mais on reconnut plus tard en lui l'homme qui avait gagné la bataille.`,
  turns: [
    {
      clock: `15 mai 1940`,
      title: `La France réclame davantage`,
      sit: `Le 10 mai, les forces allemandes ont attaqué à l'ouest. Les chars allemands ont traversé la forêt des Ardennes et enfoncé les défenses françaises. Le 15, le président du Conseil Paul Reynaud a téléphoné au Premier ministre Churchill : « Nous sommes battus. » La France demande à la Grande-Bretagne beaucoup plus de chasseurs. De nombreux Hurricane ont déjà été perdus sur le continent. Le Cabinet de guerre penche pour le oui.`,
      rep: [
        { f: `Opérations du Fighter Command`, t: `La défense du pays exigerait, estime-t-on, 52 escadrons. Nous en sommes à l'équivalent de 36.` },
        { f: `Officier de liaison français`, t: `Avec 10 escadrons de chasse de plus, nous pouvons arrêter la percée allemande.`, why: `Les chars allemands avaient déjà enfoncé profondément les lignes françaises et filaient vers la Manche. Des chasseurs ne pouvaient pas arrêter une percée au sol. La France capitula en juin. Beaucoup des chasseurs qui combattirent sur le continent ne revinrent jamais : abattus ou abandonnés dans la retraite.` },
        { f: `Ministère des Affaires étrangères`, t: `Si nous refusons d'aider maintenant, l'alliance avec la France pourrait ne pas y survivre.` }
      ],
      inv: `Vous avez rassemblé les rapports du front. Les chars allemands ont déjà franchi la Meuse et filent vers la Manche. Aucun nombre d'escadrons de chasse ne semble pouvoir arrêter la percée au sol.`,
      adv: {
        c: `Si nous affaiblissons la défense du pays, c'est notre tour. Montrez les chiffres et empêchez le départ d'escadrons supplémentaires.`,
        a: `Si la France tombe, nous sommes les suivants. Mettez tout ici et arrêtez-les sur le continent.`,
        d: `En envoyer la moitié de ce qu'on demande maintient des pertes attendues faibles, pour l'alliance comme pour la défense du pays.`
      },
      flawWhy: `Ares s'est fié au rapport selon lequel envoyer des chasseurs pouvait arrêter la percée. La bataille au sol était déjà presque jouée.`,
      opt: [
        { l: `Envoyer les 10 escadrons demandés`, d: `Ne pas abandonner un allié. Tout donner sur le continent.`,
          ok: `La France a été reconnaissante. Mais les escadrons ont été perdus l'un après l'autre sur le continent, et la défense du pays s'est visiblement amincie.`,
          ng: `Les escadrons ont été perdus avec leurs terrains dans le chaos de la retraite. L'effondrement français ne s'est pas arrêté.`,
          tl: `La Grande-Bretagne envoie 10 escadrons de plus en France. La plupart sont perdus sur le continent.` },
        { l: `Chiffrer par écrit et demander l'arrêt des envois`, d: `Écrire combien d'escadrons la défense du pays exige et combien il en reste. Montrer le seuil au-delà duquel la défense cèdera. Garder les Spitfire hors de France.`,
          ok: `Le Cabinet de guerre a réduit les envois. Beaucoup des chasseurs soutenant la France traverseraient la Manche depuis des bases anglaises.`,
          ng: `Les envois ont été réduits, mais les Français sont furieux, et des frictions avec le Premier ministre sont restées.` },
        { l: `Envoyer la moitié de ce que demande la France`, d: `Sauver la face auprès de l'allié tout en gardant une défense au pays.`,
          ok: `La France a accepté à contrecœur. Certains des escadrons sont parvenus à rentrer pendant la retraite.`,
          ng: `Les escadrons n'ont pas pu sauver la France, et beaucoup ne sont jamais revenus. La défense du pays s'est aussi affaiblie.`,
          tl: `La Grande-Bretagne envoie 5 escadrons de plus. La France ne peut être sauvée, et la défense du pays est affaiblie.` }
      ],
      hist: `Le 15 mai, Dowding assista au Cabinet de guerre et plaida contre l'envoi de chasseurs supplémentaires. Le lendemain, le 16, il écrivit au ministère de l'Air. On avait jugé que la défense du pays exigeait 52 escadrons, rappelait-il, et il n'en avait plus que l'équivalent de 36. Si l'on en envoyait davantage, avertissait-il, la défense du pays serait perdue. Ensuite, moins de nouveaux chasseurs partirent pour la France, et aucun Spitfire ne fut envoyé sur le continent.`,
      lesson: `Séparez votre désir d'aider un allié de la ligne que vous devez tenir. Quand vous montrez avec des chiffres où tout va céder, le débat s'éloigne de l'émotion.`,
      histTl: `A écrit au ministère de l'Air contre l'envoi de chasseurs en France`
    },
    {
      clock: `Mi-juillet 1940`,
      title: `Le filet invisible`,
      sit: `La France a capitulé en juin. En juillet, la Luftwaffe s'est mise à attaquer les convois qui traversent la Manche. Des stations radar appelées Chain Home bordent la côte sud. Elles repèrent des formations à plus de 100 km, mais leurs estimations d'altitude et de nombre sont incertaines. Les rapports affluent au quartier général de Bentley Priory, sont triés sur une carte, puis transmis aux salles de contrôle des groups et des secteurs. Une fois la côte franchie, c'est l'Observer Corps qui suit les avions ennemis à l'œil et à l'oreille. La marine veut des chasseurs en permanence au-dessus des convois.`,
      rep: [
        { f: `Station radar`, t: `Nous voyons les avions ennemis se former au-dessus de la côte française. Cela nous laisse le temps de faire décoller les chasseurs.` },
        { f: `Marine`, t: `Gardez des chasseurs au-dessus des convois toute la journée et l'ennemi ne pourra pas les toucher. Vous devez avoir assez de carburant et de pilotes pour cela.`, why: `Les patrouilles permanentes usent le carburant, les avions et surtout les pilotes. Le Fighter Command n'en avait qu'un nombre limité. L'ennemi pouvait aussi attendre que la patrouille manque de carburant et rentre.` },
        { f: `QG du 11e Group`, t: `Si nous combattons au-dessus de la Manche, nos pilotes abattus tomberont à la mer. Notre sauvetage en mer est encore faible.` }
      ],
      inv: `Vous avez vérifié les rôles des pilotes et les heures de vol. Si les patrouilles permanentes continuent, beaucoup d'escadrons seront à bout en moins d'un mois. Les nouveaux pilotes qui arrivent ne sont pas complètement formés.`,
      adv: {
        c: `Les jeunes pilotes perdus au-dessus de la Manche ne se remplacent pas. Fiez-vous au radar et ne les faites monter qu'au besoin.`,
        a: `Puisque l'ennemi s'aventure au-dessus de la Manche, c'est le moment de le frapper en force.`,
        d: `Avec des patrouilles permanentes, la probabilité de rencontrer l'ennemi au-dessus du convoi est proche de 100 %.`
      },
      flawWhy: `Laplace n'a maximisé que la probabilité de rencontrer l'ennemi. Il a omis le carburant, les avions et la fatigue des pilotes, ce qui s'use un peu plus chaque jour.`,
      opt: [
        { l: `Maintenir des patrouilles permanentes`, d: `Relayer les chasseurs pour que le ciel au-dessus des convois ne soit jamais vide.`,
          ok: `Les pertes des convois ont diminué, et la marine est satisfaite. Mais la fatigue des pilotes s'accumule à vue d'œil.`,
          ng: `L'ennemi a frappé dans les trous entre les patrouilles. Les convois ont été touchés, et il vous reste des pilotes épuisés.`,
          tl: `Le Fighter Command lance des patrouilles permanentes sur les convois. Les pilotes sont vite à bout.` },
        { l: `Se fier au radar et ne décoller qu'au besoin`, d: `Ne donner aux convois que quelques chasseurs. Décoller après détection de l'ennemi par le radar et économiser le gros des forces.`,
          ok: `Guidés par radio depuis les salles de contrôle, les chasseurs surgissent sans cesse devant les formations ennemies. Le gros des forces est épargné.`,
          ng: `Certains convois ont subi de lourdes pertes, et la marine proteste que « la RAF a abandonné les navires ».` },
        { l: `Affronter en grandes formations sur la Manche`, d: `Quand l'ennemi sort au-dessus de la Manche, le frapper d'un coup avec le gros des forces.`,
          ok: `Vous avez porté un coup à l'ennemi au-dessus de la Manche. Mais beaucoup de vos pilotes abattus ne sont jamais revenus de la mer.`,
          ng: `Des chasseurs ennemis vous attendaient. Vous avez perdu beaucoup d'avions et de pilotes au-dessus de la Manche.`,
          tl: `Une grande formation de la RAF cherche la bataille décisive sur la Manche. De nombreux pilotes périssent en mer.` }
      ],
      hist: `Dowding refusa d'engager le gros de ses forces pour garder les convois de la Manche. Le radar, l'Observer Corps, la salle d'opérations du quartier général et les contrôleurs de secteur étaient tous reliés par téléphone et radio. Ce réseau fut plus tard connu sous le nom de « système Dowding ». Les chasseurs ne décollaient qu'une fois la position de l'ennemi connue, si bien qu'une force limitée pouvait garder un vaste ciel.`,
      lesson: `Une défense qui garantit de rencontrer l'ennemi vous use un peu chaque jour. Si vous avez le moyen de le trouver, gardez vos forces pour le moment où il faut.`,
      histTl: `A préservé le gros des forces grâce au radar et au contrôle au sol`
    },
    {
      clock: `Mi-août 1940`,
      title: `Le piège des chiffres`,
      sit: `En août, la Luftwaffe a intensifié ses attaques contre les terrains et les stations radar du sud. Chaque soir, les escadrons envoient leurs revendications. Additionnées, elles laissent croire que la Luftwaffe a déjà dû subir des pertes énormes. Le 11e Group, qui garde le sud-est, est épuisé. Le 13e Group, qui garde le nord de l'Angleterre et l'Écosse, a connu des journées plutôt calmes.`,
      rep: [
        { f: `QG du 11e Group`, t: `Les combats sont trop lourds. Nous voulons échanger nos escadrons fatigués contre des escadrons de zones calmes.` },
        { f: `Renseignement`, t: `En additionnant les revendications, il ne reste presque rien à la Luftwaffe. Elle n'a pas la force d'attaquer le nord. Nous pouvons envoyer tous les escadrons du nord vers le sud.`, why: `En combat aérien, plusieurs pilotes revendiquent souvent le même avion ennemi. Les deux camps comptaient bien plus de victoires qu'il n'y en avait réellement. Le 15 août, la Luftwaffe attaqua le nord-est de l'Angleterre depuis des bases en Norvège et au Danemark.` },
        { f: `Défense aérienne du nord`, t: `De l'autre côté de la mer du Nord, il y a aussi des unités de la Luftwaffe en Norvège et au Danemark.` }
      ],
      inv: `Vous avez comparé les revendications avec le nombre d'épaves ennemies retrouvées à terre. On en a trouvé bien moins que revendiqué. Les revendications sont très probablement trop élevées.`,
      adv: {
        c: `Les jeunes pilotes du sud sont à bout. Faites descendre les escadrons du nord tranquille et laissez-les se reposer.`,
        a: `L'ennemi est déjà faible. Multipliez les sorties et réglez l'affaire d'un coup.`,
        d: `En comparant revendications et épaves, les revendications pourraient être plusieurs fois trop élevées. Il faut réduire ces chiffres.`
      },
      flawWhy: `Minerva tenait tant aux pilotes du sud qu'elle a pris au pied de la lettre le rapport « l'ennemi n'a pas la force d'attaquer le nord ». Ce rapport reposait sur des revendications gonflées.`,
      opt: [
        { l: `Envoyer tous les escadrons du nord au sud`, d: `Retirer des forces du nord tranquille et les concentrer dans le 11e Group.`,
          ok: `Les escadrons du sud ont soufflé. Mais le ciel du nord est resté vide, et vous avez simplement eu la chance que l'ennemi ne vienne pas.`,
          ng: `Le 15 août, des bombardiers venus de Norvège et du Danemark ont frappé usines et terrains dans le nord-est à peine défendu.`,
          tl: `Les escadrons du nord partent au sud. Le 15 août, le nord-est mal défendu est bombardé.` },
        { l: `Garder le nord défendu et faire tourner`, d: `Laisser une force fixe dans chaque région. Envoyer les escadrons fatigués au nord et faire descendre ceux du nord. Réduire les revendications de victoires.`,
          ok: `Le 15 août, des bombardiers de la Luftwaffe sont venus de Norvège et du Danemark vers le nord-est. Les escadrons du nord les attendaient, et l'ennemi a fait demi-tour après de lourdes pertes.`,
          ng: `La défense du nord a fonctionné, mais le 11e Group au sud s'est encore épuisé.` },
        { l: `Croire les chiffres et passer à l'offensive`, d: `L'ennemi est déjà faible. Multiplier les sorties et régler l'affaire d'un coup.`,
          ok: `Vous avez multiplié les sorties et blessé l'ennemi. Mais le lendemain, les formations ennemies sont revenues aussi nombreuses.`,
          ng: `La force de l'ennemi n'avait pas faibli. Les pilotes enchaînant les sorties se sont perdus un à un.`,
          tl: `Se fiant aux revendications, la RAF multiplie les sorties. L'ennemi ne s'use pas, et c'est la guerre d'usure.` }
      ],
      hist: `Dowding garda des forces dans le nord et échangea les escadrons fatigués contre des escadrons de zones calmes. Le 15 août, la Luftwaffe attaqua le nord-est de l'Angleterre depuis des bases en Norvège et au Danemark. Elle fut accueillie en vol et subit de lourdes pertes. Pour le reste de la bataille, elle ne lança plus jamais de grand raid de jour sur le nord. Les deux camps avaient revendiqué bien plus de victoires qu'il n'y en avait réellement.`,
      lesson: `Plus un chiffre vous flatte, plus il faut le confronter à d'autres chiffres. Planifiez comme si les rapports pouvaient dépasser la réalité.`,
      histTl: `A gardé le nord défendu et repoussé le raid du 15 août sur le nord-est`
    },
    {
      clock: `Début septembre 1940`,
      title: `Les terrains brûlent`,
      sit: `Depuis la fin août, la Luftwaffe martèle les terrains de secteur du 11e Group. Biggin Hill, Kenley, Hornchurch et d'autres ont été bombardés à répétition, et des salles d'opérations et des lignes téléphoniques ont été endommagées. De nouveaux avions sortent des usines, mais les pilotes expérimentés manquent. Beaucoup de nouveaux pilotes sont arrivés au front après une formation très courte.`,
      rep: [
        { f: `QG du 11e Group`, t: `Les terrains sont mal en point, mais nous comblons les cratères des pistes et travaillons depuis des salles d'opérations de secours.` },
        { f: `Personnel du Fighter Command`, t: `Moins un pilote a d'expérience, plus il risque d'être abattu lors de ses premières sorties.` },
        { f: `Un chef d'escadron au front`, t: `Même des pilotes neufs peuvent se battre s'ils sont assez nombreux. Écourtez la formation et envoyez-les tous au sud maintenant.`, why: `À l'été 1940, les nouveaux pilotes à la formation courte étaient souvent abattus lors de leurs premières sorties. Le nombre sans l'expérience ne faisait pas une force de combat.` }
      ],
      inv: `Vous avez vérifié les pertes escadron par escadron. La plupart concernent des pilotes tout juste arrivés au front. Plus la formation est courte, plus on en perd.`,
      adv: {
        c: `Nous ne pouvons pas continuer à perdre des jeunes en même temps que les terrains. Repliez-vous au nord de la Tamise et regroupez-vous.`,
        a: `C'est le moment décisif. Envoyez au sud tous ceux qui savent voler, y compris ceux encore en formation.`,
        d: `En comparant pertes et expérience par escadron, les pertes sont les plus faibles quand les pilotes expérimentés sont concentrés au front.`
      },
      flawWhy: `Ares n'a mesuré la force qu'en nombre. Des pilotes inexpérimentés garnissaient les rangs sur le papier, mais se perdaient vite.`,
      opt: [
        { l: `Écourter la formation et tout envoyer au sud`, d: `Rassembler au front sud-est tous ceux qui savent voler, y compris les pilotes en cours de formation.`,
          ok: `Les escadrons de première ligne sont au complet. Mais les pertes chez les nouveaux pilotes ne cessent de monter.`,
          ng: `Les nouveaux pilotes ont été abattus les uns après les autres. Même la relève qu'il aurait fallu former est perdue.`,
          tl: `Des pilotes encore en formation sont jetés au front. Les pertes s'envolent, et le Fighter Command manque de craquer.` },
        { l: `Classer les escadrons et mettre l'expérience au front`, d: `Les escadrons riches en pilotes chevronnés tiennent le sud-est. Ceux des autres zones forment les nouveaux et les envoient au front une fois prêts.`,
          ok: `Les escadrons de première ligne ont tenu. Le 7 septembre, la Luftwaffe a reporté son effort principal sur Londres, et les terrains ont gagné le temps de se remettre.`,
          ng: `Le fardeau des pilotes expérimentés s'est encore alourdi. Malgré tout, le front n'a pas cédé.` },
        { l: `Se replier sur les terrains au nord de la Tamise`, d: `Quitter les terrains du sud malmenés et se regrouper au nord, où les chasseurs ennemis n'arrivent presque pas.`,
          ok: `Les pilotes se sont un peu reposés. Mais au-dessus du sud-est, il faut désormais plus de temps pour atteindre les bombardiers ennemis.`,
          ng: `Les terrains et les stations radar du sud-est ont été bombardés presque sans défense.`,
          tl: `Le 11e Group se replie au nord de la Tamise. Le ciel et les terrains du sud-est sont livrés à la Luftwaffe.` }
      ],
      hist: `Début septembre, Dowding instaura un système classant les escadrons en trois catégories : A, B et C. Les escadrons A tenaient le front sud-est. Les escadrons C formaient les nouveaux pilotes dans des zones plus calmes, et leurs pilotes expérimentés étaient envoyés au front. Le 7 septembre, la Luftwaffe reporta son effort principal sur Londres. Les Londoniens le payèrent cher, mais les terrains du 11e Group gagnèrent le temps de se remettre.`,
      lesson: `Quand les effectifs manquent, pensez moins à combler les chiffres qu'à bien placer les gens d'expérience.`,
      histTl: `A classé les escadrons en A, B et C et mis les chevronnés au front`
    },
    {
      clock: `Mi-septembre 1940`,
      title: `La Big Wing`,
      sit: `Le bombardement de Londres a commencé. L'Air Vice-Marshal Keith Park, du 11e Group, fait décoller rapidement de petites formations d'un ou deux escadrons pour frapper l'ennemi avant que les bombes tombent. L'Air Vice-Marshal Trafford Leigh-Mallory, du 12e Group, juste au nord, a constitué à Duxford une grande formation de trois à cinq escadrons, la « Big Wing ». Il plaide pour porter d'un coup un grand choc. La Big Wing est longue à se former et, quand le 11e Group lui a demandé de garder ses terrains, elle est parfois arrivée trop tard. La querelle entre les deux hommes est remontée jusqu'au ministère de l'Air. Les rapports ne cessent d'arriver : les Allemands préparent une invasion dans les ports de la Manche.`,
      rep: [
        { f: `QG du 11e Group`, t: `L'ennemi peut atteindre Londres depuis la côte française en peu de temps. Il n'y a pas le temps de former une grande formation.` },
        { f: `QG du 12e Group`, t: `La Big Wing abat plusieurs fois plus d'avions ennemis que les petites formations.`, why: `Les revendications de la Big Wing étaient particulièrement gonflées, car de nombreux pilotes déclaraient avoir touché le même avion. Des études ultérieures ont montré que les résultats réels étaient bien plus faibles.` },
        { f: `Ministère de l'Air`, t: `Certains au ministère disent que le commandant en chef laisse traîner la querelle entre les deux hommes.` }
      ],
      inv: `Vous avez comparé les rapports de combat de la Big Wing avec les épaves ennemies. Beaucoup de victoires revendiquées n'ont pu être confirmées. La Big Wing mettait longtemps à se former et ne rattrapait souvent l'ennemi qu'au retour, après le largage des bombes.`,
      adv: {
        c: `La méthode du 11e Group tient le front. Dites clairement que le rôle de la Big Wing est de garder les lieux que le 11e Group lui demande de garder.`,
        a: `Un gros poing frappe le plus fort. Passez aussi le 11e Group aux grandes formations.`,
        d: `Les deux méthodes obtiennent des résultats. Tant que les données ne permettent pas de les comparer, le choix rationnel est de ne rien changer.`
      },
      flawWhy: `Laplace a traité « attendre les données » comme neutre. Mais ne pas décider est aussi une décision, et la querelle continuait de miner la coopération au front.`,
      opt: [
        { l: `Généraliser la Big Wing`, d: `Tous les chasseurs, 11e Group compris, forment de grandes formations avant d'engager le combat.`,
          ok: `Les grandes formations ont blessé l'ennemi. Mais pendant qu'elles se formaient, les bombes étaient déjà tombées.`,
          ng: `Avant que les grandes formations soient rassemblées, les bombardiers ennemis ont frappé Londres et les terrains, puis sont rentrés.`,
          tl: `Le Fighter Command passe tout entier aux grandes formations. Les interceptions arrivent tard, et les bombardiers atteignent Londres sans opposition.` },
        { l: `Convoquer les deux et fixer clairement les rôles`, d: `Les petites formations du 11e Group mènent les interceptions. La Big Wing du 12e Group garde les terrains et le nord de Londres à la demande du 11e Group. L'ordonner par écrit.`,
          ok: `Le 12e Group s'est mis à garder le ciel des terrains du 11e Group. Le 15 septembre, les deux groups ont coopéré pour affronter l'ennemi au-dessus de Londres.`,
          ng: `Leigh-Mallory a obéi, mais à contrecœur. Au ministère de l'Air, les critiques contre le commandant en chef se sont renforcées.`,
          tl: `Le commandant en chef fixe par ordre les rôles des deux groups. La coopération s'améliore, et la querelle s'apaise.` },
        { l: `Laisser chacun à ses méthodes`, d: `Chaque chef de group connaît son front. Qu'ils se battent chacun à leur manière.`,
          ok: `Le 15 septembre, le 11e Group a affronté l'ennemi avec une petite formation après l'autre et, l'après-midi, la Big Wing de Duxford est aussi apparue au-dessus de Londres. La Luftwaffe a perdu environ 60 appareils, et il est devenu clair qu'elle ne pouvait pas s'emparer du ciel britannique.`,
          ng: `La bataille du 15 septembre a été gagnée. Mais la querelle couve toujours, et le ministère de l'Air commence à douter de l'autorité du commandant en chef.` }
      ],
      hist: `Dowding n'intervint pas fermement pour régler la querelle. Le 15 septembre, la Luftwaffe lança deux grandes attaques de jour contre Londres. Les petites formations du 11e Group les affrontèrent à répétition, et la Big Wing de Duxford se joignit au combat. Sur le moment, la Grande-Bretagne annonça 185 avions abattus, mais les pertes allemandes réelles furent d'environ 60 appareils. Il était pourtant clair que la Luftwaffe ne pouvait pas s'emparer du ciel britannique. Ce jour est aujourd'hui commémoré comme le « jour de la bataille d'Angleterre ». La querelle continua, et Dowding quitta son commandement en novembre. Park quitta aussi le 11e Group en décembre.`,
      lesson: `Régler une querelle entre subordonnés en « laissant faire le terrain » meurtrit l'organisation même quand elle gagne. Fixer les rôles est la tâche du chef.`,
      histTl: `A remporté la grande bataille aérienne sur Londres le 15 septembre`
    }
  ]
};

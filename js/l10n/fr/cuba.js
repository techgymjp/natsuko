window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.cuba = {
  title: `Crise des missiles de Cuba`,
  sub: `13 jours au bord de la guerre nucléaire`,
  year: `Octobre 1962`,
  place: `La Maison-Blanche, Washington`,
  role: `Président des États-Unis`,
  roleNote: `À la place de John F. Kennedy`,
  meters: [`Marge pour la paix`, `Soutien intérieur et international`, `Marge de négociation`],
  intro: [
    `Octobre 1962. La guerre froide entre les États-Unis et l'Union soviétique est devenue une course aux armes nucléaires.`,
    `L'année précédente, l'invasion de la baie des Cochons, menée par des exilés cubains soutenus par les États-Unis, s'est soldée par un échec.`,
    `Le gouvernement de Fidel Castro à Cuba s'est rapproché de l'Union soviétique. Moscou affirme n'envoyer que des armes « défensives ».`,
    `Vous êtes le président des États-Unis. Une simple photo de reconnaissance vient d'être posée sur votre bureau.`
  ],
  endings: [
    { title: `La crise est passée`, text: `Le monde a reculé au bord du gouffre nucléaire. Vos décisions ont laissé à l'adversaire, lui aussi, une porte de sortie.` },
    { title: `Une paix fragile`, text: `Le pire a été évité. Mais au prix d'une profonde perte de confiance chez vos alliés et dans votre propre population.` },
    { title: `Au-delà du gouffre`, text: `Décision après décision, vous avez poussé le monde jusqu'au seuil de la guerre nucléaire.` }
  ],
  epilogue: `Dans l'histoire, l'Union soviétique annonça le retrait de ses missiles le 28 octobre. L'année suivante, en 1963, les États-Unis retirèrent leurs missiles Jupiter de Turquie. La crise conduisit à l'installation d'une ligne directe entre les dirigeants américain et soviétique, et le traité d'interdiction partielle des essais nucléaires fut signé la même année. Après la guerre froide, on apprit que de nombreuses ogives nucléaires, y compris des armes nucléaires tactiques, avaient été introduites à Cuba.`,
  turns: [
    {
      clock: `16 octobre, 8 h 45`,
      title: `Les photos de reconnaissance`,
      sit: `Des photos prises par un avion espion U-2 révèlent un site de missiles balistiques à moyenne portée (MRBM) près de San Cristóbal, dans l'ouest de Cuba. Portée : environ 1 800 km. La majeure partie de l'est des États-Unis, Washington compris, est à leur portée. Les Soviétiques ont toujours affirmé n'avoir introduit aucune arme offensive. Les élections de mi-mandat ont lieu dans trois semaines.`,
      rep: [
        { f: `Centre d'interprétation photo de la CIA`, t: `Nous avons confirmé des installations de lancement pour missiles SS-4. Elles pourraient être prêtes à tirer d'ici 10 jours à deux semaines. L'emplacement des ogives nucléaires n'est pas confirmé.` },
        { f: `Comité des chefs d'état-major`, t: `Une frappe aérienne surprise peut anéantir avec certitude tous les sites de missiles confirmés. Le plus tôt sera le mieux.`, why: `Le commandant du Tactical Air Command de l'US Air Force déclara plus tard au président : « Nous pouvons être sûrs de détruire environ 90 % des missiles connus. Nous ne pouvons pas les garantir tous. » Un seul missile rescapé aurait encore pu être lancé sur une ville américaine.` },
        { f: `Département d'État`, t: `L'ambassadeur soviétique Dobrynine ne semble pas encore savoir que nous avons les photos.` }
      ],
      inv: `Vous avez contacté directement le Tactical Air Command. Réponse : « Nous pouvons détruire la plupart des sites confirmés, mais nous ne pouvons pas les garantir tous. Il peut aussi exister des sites que nous n'avons pas trouvés. »`,
      adv: {
        c: `Ils ne savent pas encore que nous avons les photos. Ce silence est une arme. Prenons quelques jours pour examiner toutes les options.`,
        a: `Nous devons frapper avant que les missiles soient opérationnels. Les chefs d'état-major disent pouvoir détruire chaque site avec certitude.`,
        d: `Lors des crises internationales passées, le camp qui gagnait tôt l'opinion mondiale négociait généralement avec plus de succès. Je recommande de rendre l'affaire publique.`
      },
      flawWhy: `Ares a fondé son conseil sur le rapport même qui promettait d'« anéantir chaque site avec certitude ». Ce rapport était bien trop optimiste.`,
      opt: [
        { l: `Ordonner une frappe aérienne immédiate`, d: `Lancer une attaque surprise sur les sites de missiles, comme l'ont prévu les chefs d'état-major.`,
          ok: `La frappe a détruit la plupart des sites. Mais les Soviétiques ont laissé entendre des représailles à Berlin, et le monde s'est retrouvé au bord d'un engrenage de ripostes.`,
          ng: `La frappe n'a pas détruit tous les sites. De nombreux soldats soviétiques ont été tués, et Moscou a ouvertement juré de riposter.`,
          tl: `Les forces américaines bombardent sans préavis les sites de missiles à Cuba. Des soldats soviétiques sont tués.` },
        { l: `Former un groupe de travail secret`, d: `Réunir une douzaine de conseillers de confiance pour étudier les options, sans rien rendre public ni attaquer. Maintenir l'agenda normal du président pour n'éveiller aucun soupçon.`,
          ok: `Le Comité exécutif du Conseil de sécurité nationale (ExComm) a commencé à se réunir en secret. Frappe aérienne, blocus, invasion, diplomatie : il y avait désormais le temps de débattre de chaque option.`,
          ng: `Le travail a avancé, mais des journalistes ont commencé à sentir que quelque chose se tramait. Il ne reste plus beaucoup de temps.` },
        { l: `Tout révéler et saisir l'ONU`, d: `Montrer les photos au monde et dénoncer le mensonge soviétique devant la communauté internationale.`,
          ok: `L'opinion mondiale s'est rangée du côté des États-Unis. Mais en dévoilant votre jeu, vous avez poussé les Soviétiques à accélérer la mise en place des missiles.`,
          ng: `Les Soviétiques ont qualifié les photos de « falsifiées » et accéléré le déploiement. Vos options pour la suite se sont réduites.`,
          tl: `Les États-Unis publient aussitôt les photos. Les Soviétiques accélèrent le déploiement.` }
      ],
      hist: `Le 16 octobre, Kennedy réunit en secret le Comité exécutif du Conseil de sécurité nationale (ExComm). Au départ, beaucoup étaient favorables à une frappe aérienne, mais le groupe passa environ une semaine à peser les options. Pendant ce temps, le président poursuivit sa campagne comme prévu pour n'éveiller aucun soupçon.`,
      lesson: `Si vous disposez d'un peu de temps, utilisez-le pour élargir vos options avant d'agir. La première idée sur la table n'est pas toujours la meilleure.`,
      histTl: `A créé l'ExComm secret pour peser les options`
    },
    {
      clock: `20 octobre, 14 h 30`,
      title: `Frappe aérienne ou blocus ?`,
      sit: `Il ne reste que deux options : une frappe aérienne sur les sites de missiles, ou un blocus qui arrête en mer les navires à destination de Cuba. Les chefs d'état-major ont aussi un plan d'invasion à grande échelle après la frappe. De nouvelles photos montrent que les travaux sur les sites de missiles se poursuivent jour et nuit.`,
      rep: [
        { f: `Conseiller juridique du Département d'État`, t: `En droit international, un « blocus » est un acte de guerre. Si nous parlons de « quarantaine » et n'arrêtons que les livraisons d'armes offensives, nous pouvons préserver notre position juridique et diplomatique.` },
        { f: `CIA`, t: `Nous estimons à environ 10 000 le nombre de soldats soviétiques à Cuba. Aucune arme nucléaire tactique n'a été repérée. Une invasion pourrait être menée rapidement.`, why: `En réalité, il y avait environ 40 000 soldats soviétiques à Cuba. Des armes nucléaires tactiques à courte portée avaient aussi été introduites, et elles auraient pu être utilisées en cas de débarquement américain. Ces faits ne furent connus qu'après la guerre froide.` },
        { f: `Secrétaire à la Défense`, t: `Un blocus ne retirera pas les missiles déjà présents à Cuba. Mais il laisse à l'adversaire le temps de réfléchir.` }
      ],
      inv: `Vous avez fait revérifier les sources. L'estimation des effectifs n'est qu'un chiffre approximatif tiré des photos de reconnaissance, sans confirmation sur le terrain. Personne ne connaît l'étendue réelle des armes introduites.`,
      adv: {
        c: `Une quarantaine leur laisse une porte de sortie. Ne les acculez pas dès votre premier geste.`,
        a: `Seulement 10 000 soldats et pas d'armes nucléaires tactiques. C'est notre chance d'envahir et d'arracher le problème à la racine.`,
        d: `Du seul point de vue de l'efficacité militaire, la frappe aérienne offre la plus forte probabilité d'éliminer les missiles.`
      },
      flawWhy: `Ares a pris l'estimation de la CIA pour un fait. En réalité, quatre fois plus de soldats soviétiques et des armes nucléaires tactiques attendaient.`,
      opt: [
        { l: `Décréter une « quarantaine », armée en alerte`, d: `N'arrêter que les navires transportant des armes offensives. Continuer à préparer frappe et invasion, et gagner du temps pour négocier.`,
          ok: `Le 22 octobre, vous avez annoncé la quarantaine dans une allocution télévisée. L'Organisation des États américains l'a soutenue à l'unanimité, et le monde a retenu son souffle.`,
          ng: `Vous avez annoncé la quarantaine, mais les partisans de la ligne dure ont explosé, la jugeant « faible ».` },
        { l: `Bombarder les sites de missiles`, d: `Éliminer les missiles par une attaque limitée aux cibles militaires.`,
          ok: `La frappe a détruit la plupart des sites. Les Soviétiques laissent entendre des représailles contre les bases américaines en Turquie.`,
          ng: `Certaines rampes de lancement ont survécu à la frappe. Les Soviétiques ont annoncé des représailles, et l'armée américaine a relevé son niveau d'alerte.`,
          tl: `Les forces américaines bombardent Cuba. Les Soviétiques évoquent des représailles en Turquie.` },
        { l: `Frapper puis envahir l'île`, d: `Éliminer à la fois les missiles et le gouvernement Castro.`,
          ok: `Le débarquement a eu lieu, mais quatre fois plus de soldats soviétiques que prévu attendaient. Les pertes ne cessent d'augmenter.`,
          ng: `Des armes nucléaires tactiques censées ne pas exister ont été utilisées contre la force de débarquement. Le monde est au seuil de la guerre nucléaire.`,
          tl: `Les forces américaines débarquent à Cuba. Des armes nucléaires tactiques soviétiques pourraient être utilisées.` }
      ],
      hist: `Kennedy choisit le mot « quarantaine » plutôt que « blocus » et l'annonça dans une allocution télévisée le 22 octobre. Il garda l'armée prête à frapper et à envahir à tout moment, tout en laissant à l'adversaire le temps de réfléchir.`,
      lesson: `Avant un geste fort, remettez en question vos propres hypothèses. Comparez le meilleur plan si vos informations sont justes aux dégâts si elles sont fausses.`,
      histTl: `A annoncé une « quarantaine » navale à la télévision`
    },
    {
      clock: `25 octobre, 7 h 00`,
      title: `La ligne de quarantaine`,
      sit: `La quarantaine est entrée en vigueur le 24. La plupart des cargos soviétiques se sont arrêtés avant la ligne ou ont fait demi-tour. Mais le pétrolier Bucharest approche de la ligne de quarantaine. La Navy demande l'autorisation de l'arraisonner et de le fouiller.`,
      rep: [
        { f: `État-major de la Navy`, t: `Le Bucharest semble être un pétrolier chargé de pétrole. Il n'a aucune cale assez grande pour des missiles.` },
        { f: `Avion de patrouille`, t: `Une cargaison volumineuse est visible sur le pont du Bucharest. On dirait qu'elle pourrait dissimuler des missiles.`, why: `Une seconde vérification montra que la cargaison du pont était du fret ordinaire. Les observations visuelles à distance sont souvent erronées.` },
        { f: `U Thant, secrétaire général de l'ONU`, t: `Il exhorte les États-Unis et l'Union soviétique à faire preuve de retenue quelque temps et à négocier.` }
      ],
      inv: `Vous avez envoyé un autre avion de patrouille vérifier. La cargaison du pont est du fret ordinaire, et rien ne ressemble à un missile.`,
      adv: {
        c: `Arrêter un navire sans armes ne rapporte rien. Mais il nous faut un autre geste pour montrer que la quarantaine est sérieuse.`,
        a: `Il y a une cargaison suspecte sur ce pont. Si nous reculons maintenant, la quarantaine n'est qu'un tigre de papier.`,
        d: `Appliquer les règles de façon cohérente maximise la crédibilité de la quarantaine. Je recommande l'arraisonnement.`
      },
      flawWhy: `Laplace n'a optimisé que la « cohérence des règles ». Il a omis la variable la plus importante de toute négociation : laisser à l'autre dirigeant une marge pour reculer.`,
      opt: [
        { l: `Arraisonner et fouiller le Bucharest`, d: `Arrêter le navire dans les règles, monter à bord et inspecter la cargaison.`,
          ok: `La cargaison n'était que du pétrole. Les Soviétiques ont dénoncé un acte de « piraterie », mais il n'y a pas eu d'affrontement.`,
          ng: `Une échauffourée a éclaté avec l'équipage lors de l'arraisonnement. Les Soviétiques ont annoncé que des navires de guerre escorteraient désormais leurs bâtiments.`,
          tl: `L'US Navy arraisonne un pétrolier soviétique. Les Soviétiques dénoncent un acte de « piraterie ».` },
        { l: `Le laisser passer, arraisonner un autre navire`, d: `Identifier le pétrolier non armé et le laisser passer. Le lendemain, choisir un cargo ne battant pas pavillon soviétique et l'arraisonner pacifiquement pour prouver que la quarantaine est réelle.`,
          ok: `Le 26, le Marucla, battant pavillon libanais, a été arraisonné pacifiquement. Vous avez montré le sérieux de la quarantaine sans faire perdre la face aux Soviétiques.`,
          ng: `Le Congrès a jugé la réaction « trop molle ». Malgré tout, un affrontement a été évité.` },
        { l: `Tirer des coups de semonce s'il ne s'arrête pas`, d: `Montrer qu'aucun navire franchissant la ligne de quarantaine ne bénéficiera de clémence.`,
          ok: `Le pétrolier s'est arrêté. Mais la colère contre la « provocation américaine » grandit en Union soviétique.`,
          ng: `Un coup de semonce est tombé près du navire, et des membres d'équipage ont été blessés. La flotte soviétique s'est mise en mouvement.`,
          tl: `Un navire de guerre américain tire des coups de semonce sur un pétrolier soviétique. Des membres d'équipage sont blessés.` }
      ],
      hist: `Kennedy laissa passer le Bucharest après l'avoir identifié. Le lendemain, le 26, il choisit le Marucla, un cargo battant pavillon libanais affrété par les Soviétiques, le fit arraisonner, constata l'absence d'armes et le laissa repartir. Il montra ainsi le sérieux de la quarantaine sans humilier l'adversaire.`,
      lesson: `Des règles cohérentes et une porte de sortie pour l'adversaire peuvent aller de pair. Il y a plus d'une façon de faire passer un message.`,
      histTl: `A arraisonné pacifiquement le Marucla, sous pavillon libanais`
    },
    {
      clock: `27 octobre, 16 h 00`,
      title: `Le samedi noir`,
      sit: `C'est devenu la pire journée de la crise. Dans sa lettre privée d'hier soir, Khrouchtchev écrivait : « Si les États-Unis promettent de ne pas envahir Cuba, nous retirerons les missiles. » Mais ce matin, Radio Moscou a changé les conditions et exige aussi le retrait des missiles américains Jupiter en Turquie. Puis, à l'instant, un avion espion U-2 a été abattu au-dessus de Cuba. Le pilote, le major Rudolf Anderson, a été tué.`,
      rep: [
        { f: `Département de la Défense`, t: `La destruction du U-2 est une escalade délibérée ordonnée par Khrouchtchev lui-même.`, why: `L'avion fut abattu sur décision des forces soviétiques à Cuba, sans l'accord de Moscou. Khrouchtchev lui-même en fut ébranlé.` },
        { f: `Navy`, t: `Près de la ligne de quarantaine, nous larguons des grenades sous-marines d'exercice sur un sous-marin soviétique pour lui signaler de faire surface.` },
        { f: `Département d'État`, t: `Les missiles Jupiter sont dépassés, et leur retrait était déjà envisagé. Mais si cela devient un marché public, nos alliés de l'OTAN y verront « l'Amérique qui vend ses alliés pour se sauver elle-même ».` }
      ],
      inv: `Vous avez fait enquêter par les canaux diplomatiques sur la destruction de l'avion. On observe des signes de confusion côté soviétique aussi. Moscou ne l'avait très probablement pas approuvée à l'avance.`,
      adv: {
        c: `En public, ne répondez qu'à la première offre, et réglez la question turque par un canal invisible. Les deux camps doivent pouvoir dire qu'ils ont gagné.`,
        a: `Cette destruction, c'est Khrouchtchev qui envoie un message. Nous devons frapper les sites de missiles sol-air, comme nous l'avions décidé à l'avance.`,
        d: `Les missiles en Turquie sont dépassés et n'ont presque aucune valeur stratégique. Pour minimiser les pertes attendues, le choix rationnel est d'accepter l'échange officiellement.`
      },
      flawWhy: `Laplace n'a compté que la valeur militaire des armes. Il a omis ce qu'un marché public coûterait à l'unité de l'OTAN et en politique intérieure.`,
      opt: [
        { l: `Riposter contre les sites sol-air`, d: `Vous aviez décidé à l'avance de riposter si un U-2 était abattu. Exécutez cette décision.`,
          ok: `Les sites de missiles sol-air ont été détruits. Les Soviétiques n'ont pas encore riposté, mais la porte des négociations se referme.`,
          ng: `Les forces soviétiques ont répliqué à la frappe de représailles. On apprend que des commandants locaux sont en mesure d'utiliser des armes nucléaires tactiques.`,
          tl: `Les forces américaines bombardent les sites sol-air à Cuba. Les forces soviétiques ripostent.` },
        { l: `Répondre à la 1re lettre, promettre la Turquie en privé`, d: `Accepter officiellement « le retrait en échange d'une promesse de non-invasion ». Faire dire en personne par votre frère Robert à l'ambassadeur Dobrynine que les missiles en Turquie seront retirés, à condition que cela ne soit jamais rendu public.`,
          ok: `Ce soir-là, Robert Kennedy a rencontré l'ambassadeur Dobrynine. Il ne vous reste plus qu'à attendre la réponse de Moscou.`,
          ng: `L'offre a été transmise, mais Moscou ne répond pas. L'armée poursuit ses préparatifs de frappe aérienne.` },
        { l: `Accepter officiellement le retrait de Turquie`, d: `Entre quelques missiles dépassés et l'évitement d'une guerre nucléaire, la réponse est évidente.`,
          ok: `La crise s'est apaisée. Mais la Turquie et les alliés de l'OTAN ont vivement protesté : « L'Amérique s'est servie de ses alliés comme monnaie d'échange. »`,
          ng: `Aux États-Unis, ce marché public a été dénoncé comme une « capitulation ». Les partisans de la ligne dure au Congrès réclament une frappe aérienne.`,
          tl: `Les États-Unis annoncent officiellement le retrait des missiles de Turquie. L'OTAN est divisée.` }
      ],
      hist: `Kennedy ignora de fait le second message et répondit au premier. Le soir même, son frère Robert informa en privé l'ambassadeur Dobrynine que les missiles en Turquie seraient retirés d'ici quelques mois. Le même jour, à bord du sous-marin soviétique B-59, visé par des grenades sous-marines de navires américains, des officiers discutèrent de l'emploi d'une torpille nucléaire. Vassili Arkhipov, officier supérieur à bord, s'y opposa, et la torpille ne fut pas tirée.`,
      lesson: `Quand l'information est la plus confuse, ne supposez pas que tout ce que fait l'adversaire est intentionnel. Envisagez que des acteurs de terrain de son organisation agissent de leur propre chef.`,
      histTl: `A répondu à la 1re lettre. A promis en privé le retrait des missiles de Turquie.`
    },
    {
      clock: `28 octobre, 9 h 00`,
      title: `L'annonce du retrait`,
      sit: `Radio Moscou a lu une déclaration de Khrouchtchev. Les missiles à Cuba seront démantelés et renvoyés en Union soviétique. Le soulagement gagne l'ExComm. Mais le chef d'état-major de l'Air Force, Curtis LeMay, insiste : « C'est la plus grande défaite de notre histoire. Nous devrions attaquer aujourd'hui. »`,
      rep: [
        { f: `Chef d'état-major de l'Air Force`, t: `Les Soviétiques gagnent du temps. Le retrait est un mensonge, et les missiles sont toujours prêts à être lancés.`, why: `Des reconnaissances ultérieures confirmèrent que les Soviétiques démantelaient bien les sites. En novembre, des missiles furent aussi photographiés pendant leur réexpédition.` },
        { f: `Département d'État`, t: `Khrouchtchev risque de vives critiques de la part des partisans de la ligne dure dans son pays.` },
        { f: `Nations unies`, t: `Le Premier ministre cubain Castro refuse toute inspection sur place pour vérifier le retrait.` }
      ],
      inv: `Vous avez examiné les dernières photos des avions de reconnaissance. Sur plusieurs sites, le démantèlement a déjà commencé.`,
      adv: {
        c: `Si nous pavoisons, Khrouchtchev sera acculé chez lui. Préserver sa dignité est le meilleur moyen de garantir qu'il tienne parole.`,
        a: `Notre avantage est écrasant en ce moment. Profitons-en pour régler le problème cubain une bonne fois pour toutes.`,
        d: `Pour maximiser la cote de popularité, c'est le moment de revendiquer clairement la victoire. Les élections de mi-mandat ont lieu dans neuf jours.`
      },
      flawWhy: `Laplace a optimisé la popularité à court terme. Il a négligé la variable de long terme : la raison qu'a l'adversaire de continuer à respecter l'accord.`,
      opt: [
        { l: `Proclamer la victoire en grande pompe`, d: `Annoncer à la nation que la détermination américaine a forcé les Soviétiques à reculer.`,
          ok: `La popularité s'est envolée. Mais dans un Moscou humilié, le démantèlement a commencé à prendre du retard.`,
          ng: `La proclamation de victoire a enhardi les durs soviétiques. La promesse de retirer les missiles commence à vaciller.`,
          tl: `Les États-Unis proclament la « victoire ». Les durs gagnent du terrain en Union soviétique.` },
        { l: `Ne pas pavoiser, vérifier le retrait`, d: `Ordonner à votre administration de ne pas parler de « victoire », et publier une déclaration saluant la décision de Khrouchtchev comme celle d'un « homme d'État ».`,
          ok: `Les Soviétiques ont poursuivi le retrait des missiles. L'année suivante, une ligne directe entre les dirigeants américain et soviétique a été établie, et le traité d'interdiction partielle des essais nucléaires a été signé.`,
          ng: `Le retrait a avancé, mais les partisans de la ligne dure ont continué à vous traiter de « faible ». L'accord a tout de même tenu.` },
        { l: `Maintenir la pression jusqu'à la chute de Castro`, d: `Poursuivre la quarantaine et maintenir les préparatifs d'attaque.`,
          ok: `Les Soviétiques ont continué à retirer les missiles, mais Cuba a durci sa position. La tension dans la région durera longtemps.`,
          ng: `Acculés, les Soviétiques ont suspendu le retrait. La crise revient à son point de départ.`,
          tl: `La quarantaine continue. Les Soviétiques suspendent le retrait, et la crise se ravive.` }
      ],
      hist: `Kennedy demanda à son administration de ne pas parler de « victoire » et publia une déclaration saluant la décision de Khrouchtchev. En novembre, les deux camps s'accordèrent aussi sur le retrait des bombardiers soviétiques Il-28, et la quarantaine fut levée le 20 novembre.`,
      lesson: `Quand vous gagnez une négociation, veillez tout particulièrement à ce que l'adversaire ne perde pas trop gros chez lui. Lui aussi a besoin d'une raison de respecter l'accord.`,
      histTl: `Khrouchtchev a annoncé le retrait. Les États-Unis n'ont pas pavoisé.`
    }
  ]
};

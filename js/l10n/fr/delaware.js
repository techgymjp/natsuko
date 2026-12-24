window.SCENARIOS_L10N = window.SCENARIOS_L10N || {};
window.SCENARIOS_L10N.delaware = {
  title: `La traversée du Delaware`,
  sub: `À travers le fleuve gelé`,
  year: `Décembre 1776`,
  place: `Rive ouest du Delaware, Pennsylvanie`,
  role: `Commandant en chef de l'Armée continentale`,
  roleNote: `À la place de George Washington`,
  meters: [`Armée préservée`, `Moral et opinion publique`, `Initiative`],
  intro: [
    `Décembre 1776. Six mois après la Déclaration d'indépendance, l'Armée continentale enchaîne les défaites.`,
    `Elle a perdu New York, a été chassée du New Jersey et s'est réfugiée en Pennsylvanie, de l'autre côté du Delaware.`,
    `L'engagement de beaucoup de soldats expire le 31 décembre. Au nouvel an, l'armée elle-même pourrait disparaître.`,
    `Vous êtes le commandant en chef de l'Armée continentale. De l'autre côté du fleuve, une garnison de soldats hessois tient Trenton.`
  ],
  endings: [
    { title: `La flamme de l'indépendance brûle`, text: `Un seul coup porté à travers un fleuve gelé a rallumé une armée et un peuple près de renoncer. La guerre continue, mais plus personne ne dit que « c'est fini ».` },
    { title: `Une armée qui a tenu`, text: `L'armée a survécu à l'hiver. Mais la nouvelle de la victoire a eu peu d'écho, et la campagne de printemps s'annonce rude.` },
    { title: `Au bord du fleuve gelé`, text: `Les soldats sont rentrés chez eux, et l'armée s'est étiolée. L'espoir de l'indépendance a gelé comme le fleuve en hiver.` }
  ],
  epilogue: `Dans l'histoire, à la bataille de Trenton, au matin du 26 décembre, l'Armée continentale captura environ 900 soldats hessois. Les pertes américaines furent très faibles. À la fin de l'année, Washington retraversa le fleuve, promit une prime et demanda à ses hommes de rester six semaines de plus. Beaucoup restèrent. Il l'emporta ensuite à Assunpink Creek le 2 janvier 1777 et à Princeton le 3 janvier, et l'esprit du combat pour l'indépendance revint à la vie.`,
  turns: [
    {
      clock: `Mi-décembre 1776`,
      title: `Une offensive d'hiver`,
      sit: `Sur la rive de Pennsylvanie, l'Armée continentale est réduite à quelques milliers d'hommes en état de combattre. L'hiver est la saison où les armées se reposent. La majeure partie de l'armée britannique a pris ses quartiers d'hiver, laissant de petites garnisons dispersées dans le New Jersey. De l'autre côté du fleuve, à Trenton, le colonel Johann Rall commande environ 1 500 Hessois. Le Congrès continental a quitté Philadelphie. Les engagements vont expirer.`,
      rep: [
        { f: `Éclaireurs de la milice`, t: `La milice du New Jersey escarmouche presque chaque nuit autour de Trenton. Les Hessois sont en alerte permanente et dorment à peine.` },
        { f: `Aide de camp`, t: `La plupart des hommes resteront jusqu'au printemps, même après la fin de leur engagement. Inutile de se presser.`, why: `Les soldats de l'époque tenaient pour acquis qu'ils rentreraient chez eux à la fin de leur engagement. Ils n'avaient guère de raisons de rester dans une armée qui perdait sans cesse. En réalité, Washington n'en retint beaucoup qu'en promettant une prime à la fin de l'année.` },
        { f: `Intendant`, t: `Certains hommes n'ont pas de chaussures. Nous manquons aussi de couvertures.` }
      ],
      inv: `Vous avez parlé avec le commandant de chaque régiment. Beaucoup de soldats disent ouvertement : « À la fin de mon engagement, je rentre. » Au nouvel an, la majeure partie de l'armée pourrait avoir disparu.`,
      adv: {
        c: `Les hommes sont épuisés. Mettons l'armée en quartiers d'hiver et préparons le printemps. La plupart resteront même après la fin de leur engagement.`,
        a: `C'est maintenant qu'il faut attaquer. Un ennemi en quartiers d'hiver baisse sa garde. Frappons Trenton, la cible la plus proche.`,
        d: `Une grande bataille a peu de chances de réussir. Davantage de petits raids de milice, en attendant que l'ennemi s'use, donnent une perte attendue plus faible.`
      },
      flawWhy: `Minerva s'est fiée à un rapport optimiste selon lequel « les hommes resteront ». Elle a manqué l'échéance : après le nouvel an, il pourrait ne plus y avoir d'armée à reposer.`,
      opt: [
        { l: `Préparer une attaque-surprise sur Trenton`, d: `Traverser le fleuve en trois points et frapper la garnison de Trenton avant l'aube. Ne partager le plan qu'avec vos officiers.`,
          ok: `C'est décidé : l'armée traversera la nuit du 25 décembre. Le mot de passe était « La victoire ou la mort ». Les visages des hommes ont un peu changé.`,
          ng: `Le plan est fixé, mais la préparation des bateaux et des canons prend du retard. Il n'y a pourtant plus de retour en arrière.` },
        { l: `Prendre les quartiers d'hiver`, d: `Reposer les hommes et reconstituer les réserves. Attendre le dégel avant de reprendre le combat.`,
          ok: `Les hommes ont pu se reposer un peu. Mais le climat de défaite n'a pas changé, et aucune nouvelle recrue n'est venue.`,
          ng: `Au nouvel an, les soldats arrivés au terme de leur engagement sont rentrés chez eux les uns après les autres. L'armée a fondu de moitié environ.`,
          tl: `L'Armée continentale prend ses quartiers d'hiver. Beaucoup de soldats partent au nouvel an.` },
        { l: `Poursuivre les raids de la milice`, d: `Garder l'armée principale en place et user l'ennemi par de petits raids de milice.`,
          ok: `L'ennemi s'est fatigué, mais aucune grande victoire à annoncer. Cela n'a pas suffi à retenir le cœur des hommes.`,
          ng: `Les raids de la milice ont fait long feu. Les Britanniques préparent une offensive de printemps.`,
          tl: `L'armée principale ne bouge pas. Seules de petites escarmouches de milice se poursuivent.` }
      ],
      hist: `Washington opta pour une offensive d'hiver. Le plan était de traverser le fleuve en trois points et d'attaquer la garnison de Trenton. Le mot de passe était « La victoire ou la mort ». Vers la même époque parut « La Crise américaine » de Thomas Paine. On dit que le passage commençant par « Voici des temps qui mettent à l'épreuve l'âme des hommes » fut lu à voix haute aux troupes.`,
      lesson: `« Se reposer et se refaire » ne marche que si le temps joue pour vous. Calculez d'abord le coût de l'attente.`,
      histTl: `A décidé une attaque-surprise d'hiver sur Trenton`
    },
    {
      clock: `25 décembre, 23 h 00`,
      title: `Le fleuve gelé`,
      sit: `À McConkey's Ferry, le gros des forces, environ 2 400 hommes, a commencé à traverser. Un régiment composé en grande partie de pêcheurs de Marblehead, dans le Massachusetts, manœuvre à la rame les grands bateaux Durham à fond plat. Des blocs de glace dérivent sur le fleuve et, à mesure que la nuit avance, la neige et le grésil s'abattent. La traversée devait être terminée à minuit, mais les 18 canons et les chevaux ralentissent tout.`,
      rep: [
        { f: `Officier d'artillerie`, t: `Il faudra encore quelques heures pour faire passer tous les canons. Mais si la neige trempe les mousquets, nous ne pourrons compter que sur eux.` },
        { f: `Batelier`, t: `La glace heurte sans cesse les bateaux. Nous pouvons tout de même les faire passer.` },
        { f: `Habitant du coin`, t: `On dit que l'ennemi à Trenton est au courant de la traversée de cette nuit et vous attend.`, why: `Les raids de la milice avaient sans cesse mis les Hessois en alerte, mais ils ignoraient la traversée de l'armée principale. Plus tôt cette nuit-là, un petit raid avait eu lieu, et l'on dit que les Hessois le prirent pour l'attaque annoncée et se détendirent ensuite.` }
      ],
      inv: `Vous avez envoyé des éclaireurs sur l'autre rive. Autour de Trenton, rien n'indique que l'ennemi se prépare à affronter une force importante. La neige gêne aussi la vue.`,
      adv: {
        c: `Laissez les canons. Les hommes seuls traverseront plus vite et arriveront avant l'aube.`,
        a: `Continuons, même en retard. Sous cette neige, les canons sont les seules armes sur lesquelles compter.`,
        d: `Un rapport dit que l'ennemi nous attend. Avec le retard, la probabilité d'une surprise réussie tombe sous 30 %. Je recommande d'annuler pour cette nuit.`
      },
      flawWhy: `Laplace a injecté une rumeur non confirmée dans son estimation de probabilité. Il a aussi omis le coût de perdre l'armée à la fin de l'année.`,
      opt: [
        { l: `Terminer la traversée avec les canons`, d: `Le calendrier est bouleversé, mais faire passer toute l'armée et les canons avant de marcher.`,
          ok: `Vers 3 heures du matin, toute l'armée et ses 18 canons avaient traversé. Le retard est d'environ trois heures, mais la neige aveugle aussi l'ennemi.`,
          ng: `Quand la traversée s'est achevée, l'aube était proche. Les hommes sont gelés, et certains ont failli tomber dans le fleuve.` },
        { l: `Annuler pour cette nuit et rentrer`, d: `La surprise repose sur des éléments qui se sont effondrés. Ramener l'armée saine et sauve et attendre une autre occasion.`,
          ok: `L'armée est rentrée sans dommage. Mais la fin de l'année arrivera avant qu'une autre occasion se présente.`,
          ng: `Au retour, la glace a bloqué les bateaux, et l'armée s'est retrouvée coupée entre les deux rives.`,
          tl: `La traversée est annulée à mi-chemin. L'occasion d'une attaque-surprise est perdue.` },
        { l: `Laisser les canons et presser les hommes`, d: `Abandonner les lourds canons et les chevaux et tenter d'arriver avant l'aube avec les hommes seuls.`,
          ok: `Les hommes ont vite traversé. Mais nul ne sait combien de mousquets trempés par la neige feront feu.`,
          ng: `La neige a trempé les mousquets, et beaucoup d'hommes n'ont pas pu tirer. Les canons sur lesquels ils auraient pu compter sont restés de l'autre côté.`,
          tl: `L'armée traverse sans ses canons. Les mousquets trempés par la neige font défaut au combat.` }
      ],
      hist: `La traversée prit environ trois heures de retard. Toute l'armée avait traversé vers 3 heures et se mit en marche vers 4 heures. Le régiment de Marblehead du colonel John Glover maniait les rames, et le colonel Henry Knox, de l'artillerie, dirigeait la traversée. Les 18 canons atteignirent tous l'autre rive.`,
      lesson: `Quand le calendrier s'effondre, revenez au but de la mission. Parfois, faire demi-tour coûte plus que le retard lui-même.`,
      histTl: `A traversé le Delaware avec les canons, avec trois heures de retard`
    },
    {
      clock: `26 décembre, 4 h 00`,
      title: `Aucun renfort ne viendra`,
      sit: `Peu après le début de la marche, des nouvelles arrivent. La force du général James Ewing, qui devait traverser face à Trenton, n'a pas pu passer à cause de la glace. Plus au sud, celle du colonel John Cadwalader semble aussi avoir fait demi-tour, faute d'avoir pu faire passer ses canons. Trenton est à environ 14 km (9 miles). Il n'est plus question d'arriver avant l'aube. Il faudra attaquer en plein jour.`,
      rep: [
        { f: `Messager de la colonne de droite`, t: `La neige et le grésil ont mouillé la poudre de beaucoup de mousquets.` },
        { f: `Éclaireur`, t: `Cette nuit, une autre de nos patrouilles aurait attaqué un avant-poste aux abords de Trenton. L'ennemi est peut-être en alerte renforcée.` },
        { f: `Guide local`, t: `Les Hessois de Trenton sont ivres morts après Noël. Ils ne se réveilleront pas avant midi.`, why: `L'histoire selon laquelle « les Hessois étaient ivres » se répandit plus tard, mais les preuves sont faibles. La plupart des historiens estiment que les soldats étaient épuisés par des jours d'alerte, et non ivres morts. En fait, les Hessois tentèrent vite de se mettre en rangs et de riposter.` }
      ],
      inv: `Vous avez vérifié auprès de miliciens revenus de Trenton. Les Hessois sont fatigués par des jours d'alerte, mais personne ne les a vus ivres morts. Des sentinelles sont postées.`,
      adv: {
        c: `Pas de renforts, des mousquets mouillés et l'aube qui approche. Si nous tenons à la vie des hommes, faisons demi-tour maintenant.`,
        a: `L'ennemi est ivre mort. Oubliez les formations. Ruons-nous tous ensemble dans la ville.`,
        d: `En nous divisant en deux colonnes et en bouchant les issues de la ville, nous leur coupons la retraite. Si les mousquets ne tirent pas, miser sur les canons et les baïonnettes donne la meilleure espérance.`
      },
      flawWhy: `Ares a fondé son conseil sur l'histoire du guide selon laquelle « l'ennemi est ivre mort ». Cette légende populaire, répandue plus tard, ne repose sur aucune preuve solide.`,
      opt: [
        { l: `Avancer en deux colonnes, à la baïonnette`, d: `Répartir l'armée entre la route du nord et la route du fleuve et refermer l'étau sur la ville des deux côtés. Si les mousquets ne tirent pas, combattre à la baïonnette et au canon.`,
          ok: `Les deux colonnes ont marché en silence dans la neige. Vers 8 heures, elles ont atteint les abords de la ville presque en même temps.`,
          ng: `La marche a pris encore du retard, et des hommes se sont effondrés de froid. Les colonnes se sont tout de même approchées de la ville.` },
        { l: `Annuler l'attaque faute de renforts`, d: `Les deux tiers du plan se sont effondrés. Ramener les hommes fatigués au fleuve.`,
          ok: `L'armée est revenue sans dommage. Mais la marche glaciale n'a rien donné.`,
          ng: `Au retour, la cavalerie ennemie a repéré l'armée sur une route désormais éclairée par le jour.`,
          tl: `L'attaque est annulée après l'échec des autres traversées. L'armée fatiguée rebrousse chemin.` },
        { l: `Se ruer sur la ville, sans formation`, d: `Frapper tant que l'ennemi est ivre. Charger tout de suite, sans s'arrêter pour souffler.`,
          ok: `L'armée est entrée dans la ville. Mais l'ennemi n'était pas ivre du tout, et des unités américaines éparpillées se sont retrouvées à échanger des tirs dans les ruelles.`,
          ng: `Les Hessois se sont vite mis en rangs. Les Américains désorganisés ont été repoussés.`,
          tl: `L'armée charge Trenton sans se former. Les Hessois contre-attaquent.` }
      ],
      hist: `Washington divisa l'armée en deux. La colonne du général Nathanael Greene prit la route du nord, celle du général John Sullivan la route du fleuve. Quand on lui annonça que les mousquets étaient mouillés, Washington aurait répondu, en substance, qu'il fallait se servir de la baïonnette, car il était résolu à prendre Trenton. On dit aussi que des soldats moururent de froid pendant la marche.`,
      lesson: `Plus une rumeur est commode, plus elle mérite vérification. Vouloir croire l'ennemi faible mène à bâcler le plan.`,
      histTl: `A marché sur Trenton en deux colonnes, sans renforts`
    },
    {
      clock: `26 décembre, 8 h 00`,
      title: `Trenton`,
      sit: `Vers 8 heures, les deux colonnes ont atteint les abords de la ville presque en même temps. Des sentinelles hessoises ont crié, et les tambours se sont mis à battre. Si vous occupez les hauteurs au nord de la ville, vos canons pourront prendre en enfilade King Street et Queen Street, les deux rues principales. Le colonel Rall rassemble ses hommes pour contre-attaquer.`,
      rep: [
        { f: `Officier d'artillerie`, t: `Si nous mettons les canons sur les hauteurs au nord, nous pouvons balayer les deux rues d'un bout à l'autre.` },
        { f: `Éclaireur de gauche`, t: `Une grande force ennemie arrive du pont au sud pour contre-attaquer. Si nous élargissons trop l'encerclement, nous serons pris en tenaille.`, why: `La force d'Ewing n'ayant pu traverser, aucun renfort ennemi ne venait d'au-delà du pont. Les hommes qui descendaient vers le sud étaient des Hessois qui cherchaient à fuir la ville.` },
        { f: `Capitaine en première ligne`, t: `Les Hessois sortent dans les rues et tentent de se mettre en rangs.` }
      ],
      inv: `Vous avez envoyé un messager à cheval vers le pont du sud. Aucun renfort ennemi de l'autre côté. On ne voit que de petits groupes de Hessois en fuite.`,
      adv: {
        c: `Un rapport signale des renforts ennemis venant du sud. N'élargissez pas l'encerclement. Laissez fuir l'ennemi et limitons nos pertes.`,
        a: `Prenons les maisons une à une et chassons jusqu'au dernier ennemi de la ville.`,
        d: `Tirer depuis les hauteurs fait le plus de dégâts à un ennemi posté dans les rues. Si nous bouchons aussi la sortie est, moins d'entre eux s'échapperont.`
      },
      flawWhy: `Minerva s'est laissé ébranler par un rapport non confirmé de « renforts ». Tout ennemi que vous laissez fuir ici, vous le combattrez un autre jour.`,
      opt: [
        { l: `Canons sur les hauteurs et issues bloquées`, d: `Balayer les rues depuis les hauteurs au nord, et envoyer des hommes vers la sortie est pour couper la retraite.`,
          ok: `La contre-attaque du colonel Rall s'est brisée sous le feu des canons. Il a été mortellement blessé, et les Hessois se sont rendus dans un verger à l'est de la ville. Les combats ont pris fin en une heure environ.`,
          ng: `Vous avez pris la ville, mais plusieurs centaines de Hessois se sont enfuis par le pont du sud.` },
        { l: `Prendre les maisons une à une`, d: `S'emparer des bâtiments un par un pour chasser tous les ennemis de la ville.`,
          ok: `Vous avez pris la ville, mais perdu beaucoup d'hommes dans les combats des ruelles étroites.`,
          ng: `Les combats de maison en maison se sont éternisés, et beaucoup de Hessois ont fui vers le sud.`,
          tl: `Combats de maison en maison. L'Armée continentale subit de lourdes pertes.` },
        { l: `Desserrer l'étau et laisser fuir l'ennemi`, d: `Garder vos hommes groupés pour faire face à des renforts venus du sud, et vous concentrer sur la prise de la ville.`,
          ok: `Vous avez pris la ville avec peu de pertes. Mais beaucoup de Hessois ont échappé, et les prisonniers sont rares.`,
          ng: `Les Hessois échappés ont rejoint les Britanniques à Princeton et préparent une contre-attaque.`,
          tl: `La ville est prise en laissant une issue ouverte. Beaucoup de Hessois s'échappent.` }
      ],
      hist: `L'Armée continentale plaça ses canons sur les hauteurs au nord et disloqua les rangs que les Hessois tentaient de former dans les rues. Le colonel Rall fut mortellement blessé, et les Hessois se rendirent à l'est de la ville. Une vingtaine de Hessois furent tués et environ 900 faits prisonniers. Les pertes américaines furent très légères. Parmi les blessés figurait James Monroe, futur président. Pendant ce temps, plusieurs centaines de Hessois s'enfuirent par le pont du sud.`,
      lesson: `Ne présumez pas de ce que fera l'ennemi. Bloquez les mouvements qu'il veut faire avant qu'il les fasse. Exploiter le terrain et la puissance de feu peut limiter vos propres pertes.`,
      histTl: `A brisé la contre-attaque et fait environ 900 prisonniers`
    },
    {
      clock: `26 décembre, midi`,
      title: `Après la victoire`,
      sit: `La ville est à vous. Vous avez environ 900 prisonniers, ainsi que des canons et des vivres. Mais les hommes ont marché toute la nuit, ils sont gelés et à bout de forces. Les deux autres colonnes n'ont pas traversé : la vôtre est la seule armée de ce côté du fleuve. Des troupes britanniques sont à Princeton. Il faut aussi décider du sort des prisonniers. On raconte que des soldats continentaux qui s'étaient rendus auparavant ont été durement traités par l'ennemi.`,
      rep: [
        { f: `Officier chargé des prisonniers`, t: `Certains hommes veulent faire payer aux prisonniers ce qu'on nous a fait.` },
        { f: `Chirurgien militaire`, t: `Beaucoup d'hommes ont les pieds gelés. S'ils marchent plus loin, certains pourraient mourir.` },
        { f: `Messager`, t: `On dit que les forces du colonel Cadwalader et du général Ewing traverseront le fleuve et nous rejoindront aujourd'hui.`, why: `Ni l'une ni l'autre n'avait encore traversé ce jour-là. La force de Cadwalader passa le 27, et à ce moment-là l'armée principale de Washington était déjà rentrée en Pennsylvanie.` }
      ],
      inv: `Vous avez vérifié d'où venait le récit du messager. Les dernières nouvelles des forces du sud sont qu'elles n'ont toujours pas traversé. Aucun espoir de jonction aujourd'hui.`,
      adv: {
        c: `Les hommes sont à bout. Ramenons les prisonniers sur la rive sûre. Si nous les traitons correctement, on verra que notre cause est juste.`,
        a: `Prenons aussi Princeton tant que nous avons l'élan. L'ennemi ignore encore ce qui s'est passé.`,
        d: `Si les renforts nous rejoignent aujourd'hui, nos forces doubleront presque. Abandonner une ville tout juste prise est inefficace.`
      },
      flawWhy: `Laplace a fait ses calculs sur le rapport « des renforts arrivent » sans le vérifier. Il a aussi omis l'état des hommes épuisés et les mouvements des troupes britanniques toutes proches.`,
      opt: [
        { l: `Ramener les prisonniers et les traiter humainement`, d: `Se replier en Pennsylvanie le jour même. Interdire toute vengeance contre les prisonniers.`,
          ok: `L'armée a retraversé le fleuve avec ses prisonniers. On les a fait défiler dans les rues de Philadelphie, et les gens ont vu une victoire pour la première fois depuis longtemps.`,
          ng: `La retraversée a été une nouvelle lutte contre la glace et le froid, et d'autres hommes aux pieds gelés ne pouvaient plus marcher.` },
        { l: `Tenir Trenton et attendre des renforts`, d: `Faire de la ville prise un point d'appui et attendre que les autres forces vous rejoignent.`,
          ok: `Les renforts ont fini par traverser. Mais tenir la ville avec des hommes épuisés a été un exercice de funambule.`,
          ng: `Aucun renfort n'est venu, et les Britanniques se sont approchés depuis Princeton. Les hommes épuisés n'ont pas pu tenir la ville.`,
          tl: `L'armée tient Trenton, mais aucun renfort n'arrive et les Britanniques se rapprochent.` },
        { l: `Marcher tout droit sur Princeton`, d: `Profiter de l'élan et frapper aussi la garnison suivante. Laisser les prisonniers à l'arrière.`,
          ok: `L'ennemi à Princeton a aussi reculé. Mais les hommes se sont effondrés les uns après les autres, et l'armée a été poussée au-delà de ses limites.`,
          ng: `Les hommes épuisés n'ont pas pu aller plus loin. Une contre-attaque britannique a effacé les gains de la victoire.`,
          tl: `L'armée marche sur Princeton sans repos. Les troupes épuisées sont contre-attaquées.` }
      ],
      hist: `Washington ramena les prisonniers en Pennsylvanie le jour même. Il aurait ordonné qu'ils soient traités avec humanité. On les fit défiler dans Philadelphie, et certains s'établirent plus tard en Amérique. À la fin de l'année, Washington retraversa le fleuve et, le 3 janvier, il remporta une victoire à Princeton.`,
      lesson: `C'est juste après une victoire qu'il faut le plus mesurer ses propres limites. Ce qui assure un succès n'est pas le coup suivant, mais de ne pas perdre ce que l'on a gagné.`,
      histTl: `S'est replié avec les prisonniers et les a traités humainement`
    }
  ]
};

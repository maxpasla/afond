// =====================================================================
//  AFOND — toutes les cartes du jeu
//  Pour ajouter une carte : copie une ligne, change le texte, garde les
//  guillemets et la virgule à la fin.
//  Dans les duels, {a} et {b} sont remplacés par les prénoms des joueurs.
// =====================================================================

const CARDS = {

  // ---------------------------------------------------------------
  //  JE N'AI JAMAIS…  (le texte suit « Je n'ai jamais »)
  // ---------------------------------------------------------------
  jamais: {
    soft: [
      "raté un avion ou un train",
      "fait semblant de connaître une chanson en soirée",
      "envoyé un message à la mauvaise personne",
      "mangé un truc tombé par terre",
      "oublié l'anniversaire d'un pote",
      "pleuré devant un dessin animé",
      "menti sur mon âge",
      "fait une sieste de plus de 3 heures",
      "regardé une saison entière d'une série en un week-end",
      "eu un fou rire nerveux au pire moment possible",
      "stalké un ex sur Instagram",
      "appelé un prof « maman » ou « papa »",
      "dansé seul(e) devant mon miroir",
      "liké une vieille photo par erreur en stalkant quelqu'un",
      "répondu « vous aussi » au serveur qui m'a dit « bon appétit »",
      "dormi en cours ou au boulot",
      "fait semblant d'être au téléphone pour éviter quelqu'un",
      "perdu mes clés plus de 3 fois dans l'année",
      "parlé tout(e) seul(e) dans la rue",
      "fait un selfie avec un(e) inconnu(e)",
      "relu un message 10 fois avant de l'envoyer"
    ],
    medium: [
      "vomi à cause de l'alcool",
      "embrassé quelqu'un dont je ne connaissais pas le prénom",
      "menti pour écourter un date",
      "ghosté quelqu'un",
      "été refoulé(e) d'une boîte",
      "inventé une excuse bidon pour ne pas venir à une soirée",
      "envoyé un message bourré(e) que j'ai regretté le lendemain",
      "dragué le/la pote d'un(e) pote",
      "fait un date catastrophique sur une appli",
      "volé un verre dans un bar",
      "dormi quelque part sans me souvenir comment j'y étais arrivé(e)",
      "fait semblant d'être malade pour sécher",
      "appelé mon ex en pleine soirée",
      "menti dans ce jeu ce soir",
      "eu un crush sur un prof",
      "terminé une soirée chez des gens que je ne connaissais pas",
      "perdu mon téléphone en soirée",
      "caché un date à mes potes",
      "fait pipi dans la rue",
      "commandé à manger à 4h du matin",
      "embrassé quelqu'un juste pour rendre une autre personne jalouse"
    ],
    hard: [
      "trompé quelqu'un",
      "installé une appli de rencontre en étant en couple",
      "embrassé deux personnes dans la même soirée",
      "couché avec quelqu'un le premier soir",
      "fini aux urgences après une soirée",
      "passé une nuit en garde à vue",
      "menti à mes parents sur l'endroit où je dormais",
      "eu un plan cul régulier",
      "embrassé quelqu'un du même sexe",
      "recouché avec un(e) ex après la rupture",
      "été surpris(e) en pleine action",
      "envoyé une photo coquine",
      "enchaîné une soirée sans dormir jusqu'au soir suivant",
      "dit « je t'aime » sans le penser",
      "fouillé le téléphone de mon/ma partenaire",
      "craqué pour le/la partenaire d'un pote",
      "eu une histoire avec un(e) collègue",
      "volé dans un magasin",
      "menti sur mon nombre de partenaires",
      "couché avec quelqu'un qui avait plus de 10 ans d'écart avec moi",
      "été viré(e) d'un boulot"
    ],
    potes: [
      "dit du mal de quelqu'un présent ici",
      "eu un crush sur quelqu'un dans cette pièce",
      "menti à quelqu'un ici pour éviter une soirée",
      "lu les messages de quelqu'un ici sans son accord",
      "été jaloux(se) de quelqu'un ici",
      "emprunté un truc à quelqu'un ici sans jamais le rendre",
      "parlé de la vie amoureuse de quelqu'un ici dans son dos",
      "embrassé quelqu'un dans cette pièce",
      "eu envie de partir d'une soirée avec vous",
      "révélé un secret que quelqu'un ici m'avait confié",
      "envoyé une capture d'écran d'une conv avec quelqu'un ici à quelqu'un d'autre",
      "fait semblant d'aimer un cadeau de quelqu'un ici",
      "rêvé de quelqu'un ici",
      "mis en sourdine quelqu'un ici",
      "trouvé quelqu'un ici insupportable quand il/elle est bourré(e)",
      "dragué l'ex de quelqu'un ici",
      "créé un groupe sans quelqu'un ici pour parler de lui/elle",
      "inventé une excuse pour ne pas prêter de thunes à quelqu'un ici",
      "pensé que j'étais le/la plus drôle du groupe",
      "oublié le prénom du/de la partenaire de quelqu'un ici",
      "été à une soirée où quelqu'un ici n'était pas invité"
    ],
    couple: [
      "fait l'amour dans une voiture",
      "simulé un orgasme",
      "regardé du porno avec mon/ma partenaire",
      "utilisé un sextoy à deux",
      "fait l'amour dans un lieu public",
      "envoyé un sexto à mon/ma partenaire pendant qu'il/elle bossait",
      "fait un jeu de rôle au lit",
      "pensé à quelqu'un d'autre pendant l'amour",
      "fait l'amour chez mes parents",
      "utilisé des menottes ou un bandeau",
      "fait l'amour plus de 3 fois dans la même nuit",
      "dit le mauvais prénom au lit",
      "offert de la lingerie",
      "eu une dispute qui s'est terminée au lit",
      "fait l'amour sous la douche",
      "filmé un moment intime",
      "eu un fou rire en plein câlin",
      "fait un strip-tease",
      "dormi sur le canapé après une dispute",
      "fait l'amour au travail",
      "acheté un truc dans un sex-shop"
    ],
    hardcore: [
      "couché avec deux personnes différentes dans la même semaine",
      "fait l'amour avec quelqu'un sans connaître son prénom",
      "mis les pieds dans un club libertin",
      "participé à un plan à trois",
      "participé à un plan à plus de trois",
      "envoyé un nude à quelqu'un que je n'avais jamais vu en vrai",
      "fait l'amour dans les toilettes d'un bar ou d'une boîte",
      "eu une IST",
      "couché avec quelqu'un qui était en couple",
      "fait l'amour dans un avion ou un train",
      "payé pour du contenu coquin",
      "testé la sodomie",
      "fait l'amour dehors en plein jour",
      "été attaché(e) au lit",
      "couché avec un(e) pote puis fait comme si de rien n'était",
      "fait un walk of shame en plein jour",
      "été surpris(e) par un coloc ou un parent",
      "eu un coup d'un soir en vacances",
      "regardé du porno aujourd'hui",
      "fait un suçon visible exprès",
      "couché avec quelqu'un que j'avais rencontré le jour même"
    ]
  },

  // ---------------------------------------------------------------
  //  QUI POURRAIT…  (le texte suit « Qui pourrait », puis « ? »)
  // ---------------------------------------------------------------
  quipourrait: {
    soft: [
      "devenir célèbre sur TikTok",
      "mourir en premier dans un film d'horreur",
      "se perdre même avec un GPS",
      "adopter 10 chats",
      "oublier son propre anniversaire",
      "pleurer devant une pub",
      "devenir président(e)",
      "rire au pire moment possible",
      "manger une pizza XXL tout(e) seul(e)",
      "arriver en retard à son propre mariage",
      "tout plaquer pour partir vivre à l'autre bout du monde",
      "gagner une émission de télé-réalité",
      "parler à ses plantes",
      "se faire arnaquer en vacances",
      "dormir n'importe où, n'importe quand",
      "ouvrir son propre resto",
      "tomber dans la rue en se regardant dans une vitrine",
      "courir un marathon",
      "survivre à une apocalypse zombie",
      "devenir millionnaire",
      "rester bloqué(e) dans un ascenseur"
    ],
    medium: [
      "finir la soirée en pleurant",
      "envoyer un message à son ex ce soir",
      "se faire virer d'une boîte",
      "s'endormir en premier ce soir",
      "draguer le serveur ou la serveuse",
      "mentir sur son CV",
      "se marier à Las Vegas bourré(e)",
      "perdre son téléphone ce soir",
      "claquer tout son salaire en un week-end",
      "avoir un compte secret sur les réseaux",
      "vomir ce soir",
      "refaire le monde à 4h du mat",
      "ne plus se souvenir de rien demain",
      "s'embrouiller avec un videur",
      "appeler sa mère en étant bourré(e)",
      "danser sur une table",
      "ghoster tout le monde pendant une semaine",
      "se faire un tatouage regrettable",
      "chanter faux au karaoké en y croyant à fond",
      "tomber amoureux(se) en une seule soirée",
      "rentrer avec une seule chaussure"
    ],
    hard: [
      "finir dans le lit d'un(e) inconnu(e) ce soir",
      "tromper son/sa partenaire",
      "avoir un casier judiciaire",
      "se remettre avec son ex pour la 5e fois",
      "coucher avec un(e) collègue",
      "vendre un pote pour 1 000 €",
      "faire de la télé-réalité",
      "ouvrir un OnlyFans",
      "mentir à la police les yeux dans les yeux",
      "faire un plan à trois",
      "mener une double vie",
      "partir du resto sans payer",
      "se réveiller dans un autre pays après une soirée",
      "finir en garde à vue",
      "avoir le plus gros body count ici",
      "faire un strip-tease ce soir",
      "se faire tatouer le prénom de quelqu'un",
      "se faire virer pour une connerie",
      "garder un énorme secret toute sa vie",
      "sortir avec quelqu'un uniquement pour son argent",
      "draguer quelqu'un de déjà pris"
    ],
    potes: [
      "trahir un secret du groupe",
      "lâcher le groupe pour un date",
      "être le/la dernier(e) du groupe à se caser",
      "organiser la prochaine soirée",
      "être le/la plus gros(se) mytho du groupe",
      "appeler les potes à 3h du mat pour qu'on vienne le/la chercher",
      "partir de la soirée sans dire au revoir",
      "se marier en premier",
      "avoir le premier bébé du groupe",
      "aider à cacher un corps sans poser de questions",
      "dire du mal du groupe dans son dos",
      "être le/la meilleur(e) confident(e)",
      "rester pote avec les ex de tout le monde",
      "ne jamais rembourser ce qu'il/elle doit",
      "avoir un crush secret sur quelqu'un du groupe",
      "poster une photo honteuse de quelqu'un ici",
      "survivre seul(e) sur une île déserte",
      "devenir riche et oublier ses potes",
      "arriver en retard à toutes les soirées",
      "pleurer au mariage de quelqu'un ici",
      "écrire un livre sur tous les dossiers du groupe"
    ],
    couple: [
      "faire une crise de jalousie",
      "faire sa demande en mariage en premier",
      "oublier un anniversaire de couple",
      "faire l'amour dans un lieu complètement insolite",
      "avoir la plus grosse libido",
      "envoyer un nude au mauvais contact",
      "s'endormir pendant les préliminaires",
      "avoir le plus d'ex",
      "avoir un fétiche secret",
      "fouiller le téléphone de son/sa partenaire",
      "faire le premier pas",
      "larguer quelqu'un par SMS",
      "dire « je t'aime » dès le premier date",
      "avoir un plan cul secret",
      "être le/la meilleur(e) au lit",
      "faire un strip-tease surprise",
      "garder les cadeaux de ses ex",
      "se mettre en couple avec quelqu'un ici",
      "être le/la plus romantique",
      "écrire un sexto avec des fautes d'orthographe",
      "acheter un sextoy en cachette"
    ],
    hardcore: [
      "avoir couché avec le plus de monde ici",
      "l'avoir fait dans le lieu le plus improbable",
      "être déjà allé(e) dans un club libertin",
      "avoir un sextoy dans son sac en ce moment",
      "coucher avec quelqu'un ici ce soir",
      "faire un plan à plusieurs",
      "avoir l'historique porno le plus chelou",
      "envoyer un nude ce soir",
      "tromper sans le moindre remords",
      "faire du sexe par téléphone",
      "faire l'amour dans un ascenseur",
      "être le/la plus bruyant(e) au lit",
      "se faire surprendre par ses parents",
      "tout tester au moins une fois au lit",
      "avoir un coup d'un soir avec une célébrité",
      "coucher avec son/sa boss",
      "avoir une collection de sextoys",
      "coucher avec deux potes du même groupe",
      "accepter un plan à trois ce soir",
      "avoir le plus de photos coquines dans son téléphone",
      "faire l'amour à la plage"
    ]
  },

  // ---------------------------------------------------------------
  //  DUELS  ({a} et {b} = les deux joueurs tirés au sort)
  // ---------------------------------------------------------------
  duel: {
    soft: [
      "Pierre-feuille-ciseaux en 2 manches gagnantes.",
      "Concours de regard : le premier qui cligne des yeux ou rigole a perdu.",
      "Citez des marques de voitures chacun votre tour. Le premier qui sèche a perdu. {a} commence.",
      "Bataille de pouces ! Le premier qui bloque le pouce de l'autre 3 secondes gagne.",
      "Le premier qui trouve 5 pays commençant par M gagne.",
      "Meilleure imitation d'un animal : le groupe vote.",
      "Qui tient le plus longtemps sur un pied, les yeux fermés ?",
      "Citez des fruits chacun votre tour, sans répéter ni hésiter. {b} commence.",
      "Chacun chante le début d'une chanson. Le groupe vote pour la meilleure.",
      "{a} a 30 secondes pour faire rire {b}. Puis on inverse. Celui qui craque le plus vite a perdu.",
      "Calcul mental : le groupe donne une multiplication, le premier qui répond juste gagne.",
      "Citez des super-héros chacun votre tour. {a} commence.",
      "Battle d'air guitar ! Le groupe vote.",
      "La plus belle grimace gagne (le groupe vote).",
      "Écrivez votre prénom avec votre mauvaise main. Le plus rapide ET lisible gagne.",
      "Citez des capitales chacun votre tour. Le premier qui sèche a perdu.",
      "Mimez un film. Le premier qui fait deviner le sien au groupe gagne.",
      "Chacun dit l'heure qu'il est sans regarder. Le plus loin de la vérité a perdu.",
      "Citez des Pokémon chacun votre tour. {b} commence.",
      "Qui fait le meilleur beatbox ? Le groupe vote.",
      "Le premier qui trouve un objet rouge et le ramène gagne."
    ],
    medium: [
      "Citez des marques d'alcool chacun votre tour. Le premier qui sèche a perdu.",
      "Meilleur pas de danse : le groupe vote.",
      "Gardez une gorgée d'eau en bouche pendant que le groupe essaie de vous faire rire. Le premier qui recrache a perdu.",
      "Chacun raconte sa pire honte en 20 secondes. Le groupe désigne la moins honteuse : son auteur a perdu.",
      "Le plus de pompes en 30 secondes gagne.",
      "Meilleur cri de guerre : le groupe vote.",
      "Imitez quelqu'un du groupe. La meilleure imitation gagne.",
      "Citez des noms de cocktails chacun votre tour. {a} commence.",
      "Qui retient sa respiration le plus longtemps ?",
      "Chaise contre le mur : le premier qui se relève a perdu.",
      "Battle de rap : 4 rimes chacun sur l'autre. Le groupe vote.",
      "Le premier qui trouve 3 mots qui riment avec « verre » gagne.",
      "Chacun a 15 secondes pour vendre son verre au groupe. Le meilleur vendeur gagne.",
      "Faites la déclaration d'amour la plus intense possible… à une chaise. Le groupe vote.",
      "Bras de fer !",
      "Comparez vos batteries de téléphone : la plus faible a perdu.",
      "Celui qui a le plus de notifications non lues a perdu.",
      "Montrez votre dernière photo prise. La plus gênante a perdu.",
      "Citez des séries chacun votre tour. {b} commence.",
      "Citez des chanteurs ou chanteuses français(es) chacun votre tour. {a} commence.",
      "Chacun fait le tour de la pièce à cloche-pied. Le plus rapide gagne."
    ],
    hard: [
      "Montrez votre dernier message envoyé. Le plus gênant a perdu.",
      "Le groupe lit vos 3 dernières recherches Google. Les plus honteuses ont perdu.",
      "Chacun envoie « tu me manques » au 5e contact de son répertoire. Celui qui refuse a perdu (et boit double).",
      "Celui qui a le plus d'ex a perdu.",
      "Meilleur twerk ! Le groupe vote.",
      "Chacun avoue un secret. Le groupe choisit le plus croustillant : l'autre a perdu.",
      "Le groupe poste une story sur votre compte. Celui qui refuse boit double.",
      "Celui qui a la conversation la plus ancienne sans réponse a perdu.",
      "Celui qui a le plus dépensé en soirées ce mois-ci a perdu.",
      "Le groupe scrolle votre galerie photo 10 secondes. Le premier qui crie « stop » a perdu.",
      "Chacun appelle un contact au hasard et lui chante joyeux anniversaire. Celui qui refuse a perdu.",
      "Regardez-vous à 10 cm du visage. Le premier qui rigole ou détourne les yeux a perdu.",
      "Chacun donne son body count au groupe en chuchotant. Le plus élevé a perdu.",
      "Je n'ai jamais en face à face : 3 phrases chacun. Celui qui a le plus bu a perdu.",
      "Montrez votre temps d'écran de la semaine. Le plus élevé a perdu.",
      "Échangez un vêtement pour le reste de la partie. Celui qui refuse a perdu.",
      "Chacun lit à voix haute le dernier message de son/sa crush ou ex. Celui qui refuse a perdu.",
      "Imitez votre tête au réveil après une grosse soirée. La plus réaliste gagne.",
      "Celui qui s'est fait recaler le plus de fois en boîte a perdu.",
      "Montrez votre dernier vocal envoyé. Le plus gênant a perdu.",
      "Chacun raconte son pire date. Le groupe vote : le pire a perdu."
    ],
    potes: [
      "Le groupe pose 3 questions sur les autres joueurs. Celui qui a le moins de bonnes réponses a perdu.",
      "Chacun imite un autre joueur. Le premier dont l'imitation est devinée gagne.",
      "Racontez votre première rencontre avec le groupe. Le récit le plus fidèle gagne.",
      "Citez les ex des joueurs ici chacun votre tour. Le premier qui sèche a perdu.",
      "Chacun raconte la pire connerie qu'il a faite avec quelqu'un d'ici. Le groupe vote.",
      "Trouvez dans votre galerie la photo la plus dossier de quelqu'un ici. La meilleure gagne.",
      "Décrivez un joueur en 3 mots. Le premier à le faire deviner gagne.",
      "Mimez un souvenir commun du groupe. Le premier deviné gagne.",
      "Qui connaît le plus de numéros de téléphone des joueurs par cœur ?",
      "Donnez-vous un surnom l'un à l'autre. Le plus drôle gagne (le groupe vote).",
      "Qui connaît le plat préféré du plus de joueurs ?",
      "Le premier qui retrouve le plus vieux message de votre conv de groupe gagne.",
      "Chacun raconte une anecdote sur l'autre. Le groupe vote pour la meilleure.",
      "Imitez le rire de quelqu'un ici. Le meilleur gagne.",
      "Le groupe choisit un joueur : devinez sa date de naissance exacte. Le plus proche gagne.",
      "Qui a le plus de photos avec des gens d'ici dans sa galerie ?",
      "Faites une déclaration d'amitié à un joueur. La plus touchante gagne.",
      "Le premier qui fait rire tout le groupe gagne.",
      "Qui se souvient de la soirée la plus ancienne avec le groupe ? Le groupe vérifie.",
      "Chacun cite un défaut du groupe. Le plus vrai gagne… et tout le monde boit.",
      "Chacun nomme le joueur avec qui il partirait sur une île déserte. Celui qui hésite a perdu."
    ],
    couple: [
      "Meilleur regard séducteur : le groupe vote.",
      "Chacun décrit son date idéal en 20 secondes. Le groupe vote pour le plus tentant.",
      "Massage des épaules de 30 secondes sur un volontaire. Il/elle désigne le meilleur.",
      "Chacun sort sa meilleure phrase de drague à l'autre. Le groupe vote.",
      "Mimez votre premier baiser (sur votre main). Le plus crédible gagne.",
      "Slow langoureux avec un coussin. Le groupe vote.",
      "Retirez une chaussette sans les mains. Le plus rapide gagne.",
      "Faites passer un glaçon de l'un à l'autre sans les mains. S'il tombe, vous buvez tous les deux.",
      "Chacun murmure un truc coquin à l'oreille de l'autre. Celui qui rougit le plus a perdu.",
      "Bisous esquimaux : le premier qui rigole a perdu.",
      "Regardez-vous à 5 cm sans vous embrasser. Le premier qui craque a perdu.",
      "Décrivez votre fantasme en un seul mot. Le groupe vote pour le plus original.",
      "Citez 5 zones érogènes en 10 secondes. Celui qui n'y arrive pas a perdu.",
      "Danse sensuelle de 20 secondes. Le groupe vote.",
      "Chacun raconte son date le plus gênant. Le pire a perdu.",
      "Écrivez un mot avec le doigt dans le dos de l'autre. Le premier qui devine gagne.",
      "Le meilleur bruit de bisou gagne.",
      "Chacun fait le plus beau compliment possible sur le physique de l'autre. Le groupe vote.",
      "Faites un câlin de 20 secondes. Le premier qui rigole a perdu.",
      "Chacun dit ce qu'il trouve le plus sexy chez l'autre. Celui qui hésite a perdu.",
      "Mimez la position dans laquelle vous dormez avec quelqu'un. Le plus crédible gagne."
    ],
    hardcore: [
      "Mimez une position du Kamasutra. Le premier deviné par le groupe gagne.",
      "Simulez un orgasme. Le groupe vote pour le plus crédible.",
      "Strip pierre-feuille-ciseaux en 3 manches : le perdant de chaque manche retire un vêtement (ou boit).",
      "Chacun donne son body count. Le plus élevé ET le plus bas boivent.",
      "Chacun lit à voix haute son dernier sexto. Celui qui refuse boit double.",
      "Lap dance sur une chaise vide, 20 secondes. Le groupe vote.",
      "Le groupe vous pose une question très intime. Le premier qui refuse de répondre a perdu.",
      "Embrassez un joueur choisi par le groupe (s'il/elle est OK). Celui qui refuse a perdu.",
      "Montrez votre profil d'appli de rencontre. Le plus gênant a perdu.",
      "Décrivez votre meilleure nuit en 3 mots. Le groupe vote.",
      "Échangez vos hauts jusqu'à la fin du tour. Celui qui refuse a perdu.",
      "Retirez un vêtement de la façon la plus sexy possible. Le groupe vote.",
      "Imitez votre tête pendant l'amour. Le groupe vote pour la plus réaliste.",
      "Chacun donne le lieu le plus fou où il l'a fait. Le groupe vote.",
      "Citez des positions chacun votre tour. Le premier qui sèche a perdu.",
      "Envoyez un message coquin à la personne de votre choix. Celui qui refuse boit 4.",
      "Faites un bisou dans le cou de l'autre. Le premier qui recule a perdu.",
      "Chacun raconte son pire coup d'un soir. Le pire a perdu.",
      "Chacun montre sa dernière recherche coquine. Celui qui refuse a perdu.",
      "Décrivez votre fantasme le plus inavouable en 10 secondes. Le groupe vote.",
      "Le groupe choisit un mot. Faites-le deviner en ne faisant que des gémissements."
    ]
  },

  // ---------------------------------------------------------------
  //  DÉFIS  ({a} = le joueur visé). Refuser = boire le double.
  // ---------------------------------------------------------------
  defi: {
    soft: [
      "{a}, imite un animal jusqu'à ce que quelqu'un devine lequel.",
      "{a}, parle avec un accent jusqu'à ton prochain défi.",
      "{a}, fais un compliment sincère à chaque joueur.",
      "{a}, chante le refrain de la dernière chanson que tu as écoutée.",
      "{a}, raconte une blague. Si personne ne rit, tu bois.",
      "{a}, fais 10 squats, maintenant.",
      "{a}, échange ta place avec le joueur de ton choix.",
      "{a}, montre la dernière photo de ta galerie.",
      "{a}, parle de toi à la troisième personne jusqu'à ton prochain défi.",
      "{a}, donne un surnom à chaque joueur. Ils le gardent toute la partie.",
      "{a}, fais le tour de la table en marchant comme un pingouin.",
      "{a}, mime ton métier de rêve, le groupe doit deviner.",
      "{a}, récite l'alphabet à l'envers. Tu bois à la première erreur.",
      "{a}, tu es le serveur : tu remplis les verres jusqu'à ton prochain défi.",
      "{a}, garde les yeux fermés jusqu'à la prochaine carte."
    ],
    medium: [
      "{a}, envoie un vocal où tu chantes à la dernière personne de tes conversations.",
      "{a}, raconte ton pire râteau.",
      "{a}, appelle un(e) pote et dis-lui « je t'aime », sans explication.",
      "{a}, laisse le joueur à ta gauche te coiffer comme il veut.",
      "{a}, danse 20 secondes sans musique.",
      "{a}, fais un discours de mariage pour deux joueurs choisis par le groupe.",
      "{a}, imite un joueur jusqu'à ce que le groupe devine qui.",
      "{a}, raconte ta soirée la plus honteuse en 30 secondes.",
      "{a}, laisse le groupe choisir ta photo de profil pour 24 h.",
      "{a}, parle en rimes jusqu'à ton prochain défi.",
      "{a}, fais une déclaration d'amour dramatique au joueur de ton choix.",
      "{a}, lis à voix haute ton dernier message envoyé.",
      "{a}, fais une pompe par joueur autour de la table.",
      "{a}, interdit de dire « oui » ou « non » jusqu'à ton prochain défi. Chaque faute = 1 gorgée.",
      "{a}, laisse le groupe te dessiner quelque chose sur la main."
    ],
    hard: [
      "{a}, laisse le groupe poster une story sur ton compte.",
      "{a}, envoie « je pense à toi » à ton ex.",
      "{a}, montre tes 5 dernières recherches Google.",
      "{a}, laisse le joueur de ton choix lire tes 3 dernières conversations.",
      "{a}, révèle ton plus gros crush de l'année.",
      "{a}, avoue la pire chose que tu as faite à quelqu'un ici.",
      "{a}, laisse le groupe envoyer le message de son choix à un de tes contacts tiré au hasard.",
      "{a}, échange ton haut avec le joueur à ta droite jusqu'à la fin de la partie.",
      "{a}, montre ta dernière conversation de drague.",
      "{a}, raconte ta pire cuite en détail.",
      "{a}, donne une note sur 10 au physique de chaque joueur.",
      "{a}, avoue un secret que personne ici ne connaît.",
      "{a}, like 3 photos de ton crush datant de plus d'un an.",
      "{a}, donne ton téléphone déverrouillé au groupe pendant 30 secondes.",
      "{a}, appelle un(e) ex et demande-lui comment il/elle va."
    ],
    potes: [
      "{a}, dis à chaque joueur ce que tu as pensé de lui/elle la première fois.",
      "{a}, raconte ton meilleur souvenir avec le joueur à ta gauche.",
      "{a}, désigne le plus gros mytho du groupe. Il/elle boit avec toi.",
      "{a}, imite le joueur le plus bourré ce soir.",
      "{a}, balance un dossier sur le joueur de ton choix.",
      "{a}, classe les joueurs du plus drôle au moins drôle.",
      "{a}, désigne la personne que tu appellerais en premier en cas de galère.",
      "{a}, raconte comment tu as rencontré le joueur assis le plus loin de toi.",
      "{a}, porte un toast en l'honneur du groupe.",
      "{a}, dis quel joueur tu trouves le/la plus beau/belle.",
      "{a}, désigne le futur couple du groupe.",
      "{a}, dis ce que tu changerais chez chaque joueur.",
      "{a}, montre la photo la plus gênante que tu as d'un joueur ici.",
      "{a}, imite la façon de danser de chaque joueur.",
      "{a}, désigne qui ici finira seul(e) avec 12 chats."
    ],
    couple: [
      "{a}, masse les épaules du joueur de ton choix pendant 30 secondes.",
      "{a}, murmure un truc coquin à l'oreille du joueur à ta droite.",
      "{a}, fais un bisou dans le cou du joueur de ton choix (s'il/elle est OK).",
      "{a}, décris ton fantasme en 3 mots.",
      "{a}, enlève un vêtement (les chaussettes comptent).",
      "{a}, fais ton meilleur regard de séduction à chaque joueur.",
      "{a}, assieds-toi sur les genoux du joueur de ton choix jusqu'à la prochaine carte.",
      "{a}, raconte ton premier baiser en détail.",
      "{a}, fais une danse sensuelle de 15 secondes.",
      "{a}, dis quelle partie du corps tu préfères chez ton/ta partenaire ou ton crush.",
      "{a}, fais un baisemain au joueur de ton choix, comme dans un film.",
      "{a}, décris ton date parfait. Le groupe le note sur 10.",
      "{a}, envoie un message coquin à ton/ta partenaire ou crush (le groupe valide).",
      "{a}, dis le meilleur endroit où tu l'as fait.",
      "{a}, fais un câlin de 10 secondes au joueur de ton choix."
    ],
    hardcore: [
      "{a}, enlève un vêtement choisi par le groupe.",
      "{a}, lap dance de 20 secondes pour le joueur de ton choix (s'il/elle est OK).",
      "{a}, donne ton body count exact.",
      "{a}, embrasse le joueur de ton choix (s'il/elle est OK).",
      "{a}, raconte ton coup d'un soir le plus fou.",
      "{a}, montre la dernière photo coquine de ton téléphone… ou bois 5.",
      "{a}, mime ta position préférée.",
      "{a}, simule un orgasme pendant 10 secondes.",
      "{a}, fais un suçon au joueur de ton choix (s'il/elle est OK).",
      "{a}, révèle ton fantasme le plus inavouable.",
      "{a}, dis avec qui ici tu coucherais si tu devais choisir.",
      "{a}, fais un body shot sur le joueur de ton choix (s'il/elle est OK).",
      "{a}, retire ton haut jusqu'à ton prochain défi.",
      "{a}, envoie un message coquin à la 3e personne de tes conversations.",
      "{a}, décris ta meilleure nuit pendant 30 secondes."
    ]
  },

  // ---------------------------------------------------------------
  //  ACTION OU VÉRITÉ  (le joueur désigné choisit)
  // ---------------------------------------------------------------
  av: {
    soft: {
      verite: [
        "Quel est ton plus grand complexe ?",
        "Quelle est la chose la plus bête que tu aies faite pour impressionner quelqu'un ?",
        "Quel est ton plaisir coupable musical ?",
        "Qui est ton/ta préféré(e) ici ?",
        "Quelle est ta pire honte à l'école ?",
        "Quel métier voulais-tu faire enfant ?",
        "Quel est le dernier mensonge que tu as dit ?",
        "Quelle célébrité épouserais-tu ?",
        "Quelle est ta plus grosse peur ?",
        "Que ferais-tu avec un million d'euros ?"
      ],
      action: [
        "Imite un prof que tu avais.",
        "Chante une comptine avec une voix d'opéra.",
        "Fais 15 secondes de danse de la victoire.",
        "Parle sans fermer la bouche jusqu'à la prochaine carte.",
        "Construis une tour avec 5 objets de la pièce en 30 secondes.",
        "Fais rire le joueur de ton choix en moins de 30 secondes.",
        "Tiens une cuillère en équilibre sur ton nez pendant 10 secondes.",
        "Fais un tour de magie (même raté).",
        "Raconte ta journée façon reportage animalier.",
        "Fais une interview de toi-même, avec deux voix différentes."
      ]
    },
    medium: {
      verite: [
        "Quel est ton pire date ?",
        "As-tu déjà menti à quelqu'un ici ? À propos de quoi ?",
        "Quelle est la chose la plus folle que tu aies faite bourré(e) ?",
        "Qui est la dernière personne que tu as stalkée ?",
        "Quel est ton plus gros râteau ?",
        "Quel est ton pire souvenir de soirée ?",
        "Quel joueur ici serait le pire coloc ?",
        "Quelle est la chose la plus chère que tu aies cassée ?",
        "As-tu déjà eu un crush sur le/la partenaire d'un pote ?",
        "Quel message regrettes-tu le plus d'avoir envoyé ?"
      ],
      action: [
        "Laisse le joueur de ton choix envoyer un emoji à ton dernier contact.",
        "Bois une gorgée sans les mains.",
        "Danse un slow avec un coussin ou une chaise.",
        "Imite le joueur à ta droite pendant 30 secondes.",
        "Montre la dernière photo de ta galerie.",
        "Fais 20 pompes ou 30 squats.",
        "Envoie un vocal où tu chantes à quelqu'un choisi par le groupe.",
        "Laisse le groupe te dessiner une moustache.",
        "Lis à voix haute ton dernier message reçu.",
        "Fais une déclaration d'amour au joueur à ta gauche."
      ]
    },
    hard: {
      verite: [
        "As-tu déjà trompé quelqu'un ?",
        "Quel est ton body count ?",
        "Qui trouves-tu le/la plus attirant(e) ici ?",
        "Quel secret n'as-tu jamais dit à personne ici ?",
        "Quelle est la pire chose que tu aies faite à un(e) ex ?",
        "As-tu déjà couché avec quelqu'un sans connaître son prénom ?",
        "Avec qui ici ne pourrais-tu jamais sortir, et pourquoi ?",
        "Quel est ton plus gros regret amoureux ?",
        "As-tu déjà fouillé le téléphone de quelqu'un ?",
        "Quelle est la chose la plus illégale que tu aies faite ?"
      ],
      action: [
        "Laisse le groupe poster une story sur ton compte.",
        "Envoie « tu me manques » à ton ex, ou bois double.",
        "Montre tes 5 dernières recherches Google.",
        "Laisse le joueur de ton choix lire ta dernière conversation.",
        "Appelle un contact au hasard et chante-lui joyeux anniversaire.",
        "Échange ton haut avec le joueur à ta droite.",
        "Like une photo de ton crush datant de plus d'un an.",
        "Laisse le groupe écrire ta bio Instagram pour 24 h.",
        "Fais un twerk de 15 secondes.",
        "Donne ton téléphone déverrouillé au groupe pendant 30 secondes."
      ]
    },
    potes: {
      verite: [
        "Qui est ton/ta meilleur(e) pote ici ?",
        "Quel joueur te saoule le plus en soirée ?",
        "Quel est le pire truc que tu as dit sur quelqu'un ici ?",
        "Qui ici t'a déjà déçu(e) ?",
        "Si tu devais virer quelqu'un du groupe, ce serait qui ?",
        "Quel joueur te connaît le mieux ?",
        "Quel est ton meilleur souvenir avec le groupe ?",
        "Quel secret de quelqu'un ici as-tu failli balancer ?",
        "Qui ici finira le/la plus riche ?",
        "Avec qui ici partirais-tu en vacances, et avec qui jamais ?"
      ],
      action: [
        "Lance un câlin collectif d'au moins 10 secondes.",
        "Imite chaque joueur en une phrase.",
        "Porte un toast émouvant pour le groupe.",
        "Envoie un message gênant dans la conv de groupe.",
        "Balance un dossier sur le joueur de ton choix.",
        "Laisse le joueur à ta gauche choisir ta prochaine boisson.",
        "Donne un surnom à chaque joueur.",
        "Mime un souvenir commun, le groupe doit deviner.",
        "Fais un compliment différent à chaque joueur.",
        "Fais un selfie de groupe ridicule et poste-le."
      ]
    },
    couple: {
      verite: [
        "Quel est ton fantasme le plus secret ?",
        "Quel est le lieu le plus fou où tu l'as fait ?",
        "Qu'est-ce qui t'excite le plus chez quelqu'un ?",
        "As-tu déjà simulé ?",
        "Quelle est ta position préférée ?",
        "Quel est ton pire moment au lit ?",
        "As-tu déjà envoyé une photo coquine ?",
        "Préliminaires ou direct au but ?",
        "Combien de temps a duré ta plus longue nuit ?",
        "Qui ici embrasse le mieux, selon toi ?"
      ],
      action: [
        "Masse le joueur de ton choix pendant 30 secondes.",
        "Murmure un mot coquin à l'oreille du joueur à ta droite.",
        "Fais un strip-tease d'un vêtement.",
        "Fais un bisou dans le cou du joueur de ton choix (s'il/elle est OK).",
        "Danse un slow langoureux avec le joueur de ton choix.",
        "Mime ton premier baiser.",
        "Fais ta meilleure imitation de gémissement.",
        "Assieds-toi sur les genoux de quelqu'un jusqu'à la prochaine carte.",
        "Mordille l'oreille du joueur de ton choix (s'il/elle est OK).",
        "Fais passer un glaçon de ta bouche à celle de quelqu'un (s'il/elle est OK)."
      ]
    },
    hardcore: {
      verite: [
        "Quel est ton body count exact ?",
        "Quel est le truc le plus chelou que tu aies fait au lit ?",
        "Avec qui ici coucherais-tu ?",
        "Quelle a été ta dernière recherche coquine ?",
        "Quel est ton pire coup d'un soir ?",
        "Plan à trois : déjà fait, ou envie ?",
        "As-tu déjà couché avec quelqu'un qui était en couple ?",
        "Quel est le lieu le plus risqué où tu l'as fait ?",
        "Quel est ton fantasme le plus inavouable ?",
        "Qu'est-ce que tu n'as jamais osé demander au lit ?"
      ],
      action: [
        "Enlève deux vêtements.",
        "Lap dance de 20 secondes pour quelqu'un (s'il/elle est OK).",
        "Embrasse quelqu'un choisi par le groupe (s'il/elle est OK).",
        "Simule ta position préférée avec un coussin.",
        "Montre ta dernière photo coquine, ou bois 5.",
        "Fais un suçon à quelqu'un (s'il/elle est OK).",
        "Fais un body shot sur le joueur de ton choix (s'il/elle est OK).",
        "Reste en sous-vêtements jusqu'à ton prochain tour.",
        "Lis ton dernier sexto à voix haute.",
        "Envoie un message très coquin à ton/ta partenaire ou crush."
      ]
    }
  },

  // ---------------------------------------------------------------
  //  RÈGLES  (actives pendant 10 cartes). {a} / {b} = joueurs tirés au sort.
  // ---------------------------------------------------------------
  regle: {
    soft: [
      "Interdit de dire « boire » ou « bois ». Chaque faute = 1 gorgée.",
      "Interdit de pointer quelqu'un du doigt.",
      "Tout le monde boit avec la main gauche.",
      "Avant de boire, dis « santé » en regardant quelqu'un dans les yeux.",
      "Interdit d'appeler quelqu'un par son prénom.",
      "Il faut lever la main avant de parler."
    ],
    medium: [
      "Interdit de dire « oui » ou « non ».",
      "{a} est le roi/la reine : tout le monde l'appelle « Majesté ».",
      "{a} est le maître des questions : quiconque répond à une de ses questions boit.",
      "Interdit de toucher son téléphone.",
      "Quand {a} lève la main, le dernier à lever la main boit.",
      "Chaque juron = 1 gorgée."
    ],
    hard: [
      "{a} et {b} sont liés : quand l'un boit, l'autre aussi.",
      "Interdit de montrer les dents en souriant.",
      "Chaque phrase doit finir par « bébé ».",
      "Chaque juron coûte 2 gorgées.",
      "Quand {a} touche son nez, le dernier à faire pareil boit.",
      "Interdit de dire le prénom d'un joueur."
    ],
    potes: [
      "{a} doit parler comme le joueur à sa droite.",
      "Chaque anecdote doit commencer par « Il était une fois ».",
      "Tout le monde se vouvoie.",
      "{a} est le photographe : la personne qu'il/elle prend en photo boit.",
      "Celui qui sort son téléphone boit.",
      "Interdit de dire « je »."
    ],
    couple: [
      "{a} et {b} doivent se tenir la main.",
      "Chaque gorgée doit être précédée d'un clin d'œil à quelqu'un.",
      "Interdit de croiser les jambes.",
      "{a} fait un compliment à chaque personne qui boit.",
      "Il faut appeler tout le monde « mon cœur ».",
      "{a} s'assoit sur les genoux de {b}."
    ],
    hardcore: [
      "Celui qui doit boire peut retirer un vêtement à la place.",
      "{a} et {b} sont liés : quand l'un boit, l'autre lui fait un bisou sur la joue.",
      "Chaque « non » coûte un accessoire ou un vêtement.",
      "{a} doit chuchoter tout ce qu'il/elle dit.",
      "Interdit de remettre un vêtement retiré.",
      "Chaque phrase doit contenir un sous-entendu."
    ]
  }
};

// =====================================================================
//  CARTES BONUS — elles s'ajoutent automatiquement aux listes au-dessus.
//  Tu peux aussi ajouter tes propres cartes ici, même format.
// =====================================================================
const CARTES_BONUS = {
  jamais: {
    soft: [
      "chanté une chanson en inventant toutes les paroles",
      "fait semblant de rire à une blague que je n'avais pas comprise",
      "envoyé un vocal de plus de 5 minutes",
      "dit « je suis en bas » alors que j'étais encore chez moi",
      "pleuré devant une émission de télé-réalité",
      "mangé des céréales pour le dîner",
      "regardé la fin d'un film avant le début",
      "eu peur du noir après mes 18 ans",
      "porté un vêtement avec l'étiquette pour pouvoir le rendre après",
      "parlé à mon animal comme à un humain",
      "tapé mon propre nom sur Google",
      "pris un fou rire en plein cours ou en pleine réunion",
      "oublié pourquoi j'étais entré(e) dans une pièce",
      "porté le même t-shirt trois jours de suite",
      "dit « on se fait ça bientôt » sans jamais le faire"
    ],
    medium: [
      "fait semblant d'avoir vu un film pour suivre la conversation",
      "commencé une soirée « tranquille » qui a fini à 6h du matin",
      "pris le mauvais bus ou le mauvais train en étant bourré(e)",
      "annulé un date en prétextant être malade",
      "utilisé le wifi des voisins sans demander",
      "relu toutes mes anciennes conversations avec un ex",
      "posté une story pour qu'une personne précise la voie",
      "dansé sur un bar",
      "perdu une chaussure en soirée",
      "accepté un date juste pour le resto gratuit",
      "inventé un copain ou une copine pour me débarrasser de quelqu'un",
      "créé un faux compte pour stalker quelqu'un",
      "fait un selfie dans les toilettes d'une boîte",
      "oublié le prénom de quelqu'un juste après qu'il me l'a dit",
      "ronflé en plein milieu d'une soirée"
    ],
    hard: [
      "embrassé quelqu'un juste pour gagner un pari",
      "ghosté quelqu'un après avoir couché avec",
      "planté quelqu'un en plein date pour partir",
      "dragué quelqu'un de 15 ans de plus que moi",
      "eu une histoire avec deux personnes du même groupe de potes",
      "envoyé un message coquin à la mauvaise personne",
      "fini une soirée sans aucun souvenir",
      "embrassé quelqu'un qui était en couple",
      "menti à la police",
      "été viré(e) d'un avion, d'un train ou d'un bus",
      "fait le mur pour aller en soirée",
      "pleuré pour échapper à une amende",
      "fait semblant d'être célibataire en soirée",
      "lu le journal intime de quelqu'un",
      "eu deux dates le même jour"
    ],
    potes: [
      "pensé que quelqu'un ici allait se remettre avec son ex",
      "imité quelqu'un ici dans son dos",
      "raconté une anecdote de quelqu'un ici comme si elle m'était arrivée",
      "été déçu(e) par un cadeau de quelqu'un ici",
      "envoyé dans la conv de groupe un message qui était pour une seule personne",
      "voulu être à la place de quelqu'un ici",
      "gardé une photo dossier de quelqu'un ici « au cas où »",
      "trouvé que quelqu'un ici avait mal choisi son/sa partenaire",
      "inventé une excuse pour ne pas aider quelqu'un ici à déménager",
      "eu une embrouille avec quelqu'un ici dont personne n'est au courant",
      "fait semblant de dormir pour ne pas parler à quelqu'un ici",
      "mangé la dernière part en sachant que quelqu'un ici la voulait",
      "laissé quelqu'un ici en vu exprès",
      "pensé que j'étais le/la plus beau/belle du groupe",
      "été vexé(e) de ne pas être invité(e) par quelqu'un ici"
    ],
    couple: [
      "fait l'amour dans une cabine d'essayage",
      "porté de la lingerie juste pour me sentir sexy",
      "envoyé une photo sexy que j'ai regrettée",
      "eu un moment chaud dans un ascenseur",
      "eu envie de quelqu'un en plein repas de famille",
      "donné des notes à mes ex",
      "fait l'amour en pleine nature",
      "réservé un hôtel juste pour une nuit coquine",
      "réveillé mon/ma partenaire en pleine nuit pour un câlin coquin",
      "testé une position trouvée sur internet",
      "rougi en lisant une scène de livre",
      "embrassé quelqu'un plus de 10 minutes sans m'arrêter",
      "fait l'amour dans un lit superposé",
      "joué à un jeu coquin à deux",
      "fait l'amour sur la plage"
    ],
    hardcore: [
      "fait l'amour dans un endroit où on pouvait nous voir",
      "envoyé une vidéo coquine",
      "fait l'amour plus de 5 fois dans la même journée",
      "couché avec quelqu'un rencontré le soir même",
      "utilisé de la nourriture au lit",
      "couché avec l'ex d'un pote",
      "fait l'amour en appel vidéo",
      "été à une soirée qui a fini en orgie",
      "couché avec quelqu'un qui avait plus de 15 ans d'écart avec moi",
      "fait l'amour dans un jacuzzi ou un sauna",
      "eu un plan cul avec un(e) collègue",
      "fait l'amour dans la voiture de quelqu'un d'autre",
      "acheté un sextoy pour quelqu'un d'autre",
      "oublié avec qui j'avais couché la veille",
      "fait l'amour alors qu'il y avait du monde dans la pièce d'à côté"
    ]
  },

  quipourrait: {
    soft: [
      "parler à un pigeon comme à un vieux pote",
      "se perdre dans un IKEA",
      "rire de sa propre blague avant de la finir",
      "devenir youtubeur ou youtubeuse",
      "manger des pâtes tous les jours pendant un an",
      "se faire adopter par une meute de loups",
      "vivre dans une cabane au fond des bois",
      "pleurer à la fin d'un Disney",
      "avoir 50 onglets ouverts sur son téléphone",
      "faire 3 heures de queue pour un croissant à la mode",
      "se teindre les cheveux en rose demain",
      "gagner au loto et tout perdre en un an",
      "devenir prof de yoga",
      "s'endormir au cinéma",
      "acheter un truc inutile en ligne à 3h du mat"
    ],
    medium: [
      "commander un kebab à 5h du matin ce soir",
      "faire un discours bourré(e) au mariage d'un pote",
      "se battre avec une porte automatique",
      "oublier où il/elle habite en rentrant ce soir",
      "chanter du Céline Dion à fond au karaoké",
      "s'endormir dans la baignoire",
      "envoyer un vocal de 10 minutes à 4h du mat",
      "draguer quelqu'un avec la phrase la plus nulle du monde",
      "pleurer sur une chanson triste ce soir",
      "rejoindre une secte par erreur",
      "se perdre dans sa propre ville",
      "flirter avec le livreur",
      "se tromper de prénom en pleine conversation",
      "finir la soirée en sous-vêtements",
      "se faire un piercing sur un coup de tête"
    ],
    hard: [
      "se marier avec quelqu'un rencontré la veille",
      "avoir un(e) ex dans chaque ville",
      "draguer le/la partenaire d'un pote",
      "finir la soirée dans une fontaine",
      "claquer 500 € en une seule soirée",
      "se faire virer d'un mariage",
      "voler un panneau de signalisation",
      "partir en vacances avec un(e) inconnu(e)",
      "faire un bébé par accident",
      "larguer quelqu'un par message en étant bourré(e)",
      "se faire tatouer en pleine soirée",
      "dormir au commissariat",
      "avoir un compte secret pour stalker ses ex",
      "mentir sur son âge sur une appli de rencontre",
      "se réveiller à côté d'un(e) inconnu(e) demain matin"
    ],
    potes: [
      "oublier l'anniversaire de tout le monde ici",
      "organiser un voyage du groupe… puis l'annuler",
      "sortir avec le frère ou la sœur de quelqu'un ici",
      "être celui/celle qui finit toujours par vomir",
      "partir vivre à l'étranger et ne plus donner de nouvelles",
      "être le/la témoin de mariage de tout le monde",
      "toujours prendre la dernière part de pizza",
      "monter un business avec quelqu'un ici et se fâcher",
      "se fâcher avec tout le monde pour un jeu de société",
      "squatter le canapé de quelqu'un ici pendant un mois",
      "ressortir un vieux dossier au pire moment",
      "devenir le/la plus célèbre du groupe",
      "arriver en retard à son propre enterrement de vie de garçon/jeune fille",
      "créer une conv de groupe sans quelqu'un d'ici",
      "pleurer en regardant de vieilles photos du groupe"
    ],
    couple: [
      "envoyer un sexto dans la conv de groupe par erreur",
      "être le/la plus jaloux(se)",
      "se mettre en couple pendant des vacances",
      "tomber amoureux(se) de son/sa meilleur(e) pote",
      "oublier le prénom de son date",
      "craquer pour les uniformes",
      "faire une demande en mariage en public",
      "se réconcilier avec son ex au lit",
      "écrire des poèmes d'amour",
      "avoir le plus de matchs sur les applis",
      "faire une scène de jalousie en public",
      "se faire larguer par message vocal",
      "dire « je t'aime » en premier",
      "tester un jeu de rôle ce soir",
      "rester en couple juste par confort"
    ],
    hardcore: [
      "avoir le fantasme le plus bizarre",
      "l'avoir fait dans un lieu public cette année",
      "avoir eu un coup d'un soir cet été",
      "avoir déjà testé le BDSM",
      "être le/la plus doué(e) avec sa bouche",
      "le faire dans les toilettes de cette soirée",
      "envoyer une vidéo coquine à son ex",
      "faire un strip-tease complet ce soir",
      "avoir un coup d'un soir avec quelqu'un d'ici",
      "avoir déjà couché avec un(e) prof ou un(e) boss",
      "avoir un compte coquin secret",
      "réussir à séduire n'importe qui ici",
      "l'avoir fait le plus récemment",
      "accepter un plan à trois avec son/sa partenaire",
      "faire l'amour sous la pluie"
    ]
  },

  duel: {
    soft: [
      "Citez des animaux qui commencent par la première lettre de votre prénom. Le premier qui sèche a perdu.",
      "Dessinez un chat en 20 secondes. Le groupe vote pour le plus beau.",
      "Meilleure imitation d'un bébé qui pleure. Le groupe vote.",
      "Citez des parfums de glace chacun votre tour. {a} commence.",
      "Le groupe raconte des blagues : le premier qui rit a perdu.",
      "Le premier qui trouve un mot de 10 lettres ou plus gagne.",
      "Citez des dessins animés chacun votre tour. {b} commence.",
      "Faites un bruit d'animal. Le premier dont l'animal est deviné gagne.",
      "Pile ou face en 3 manches.",
      "Faites-vous un compliment sans rire. Le premier qui rit a perdu."
    ],
    medium: [
      "Citez des marques de bière chacun votre tour. Le premier qui sèche a perdu.",
      "Twerk ou moonwalk : chacun choisit, le groupe vote pour le meilleur.",
      "Discours de remerciement aux Oscars en 20 secondes. Le groupe vote.",
      "Chantez une chanson avec « amour » dans le titre, chacun votre tour. Le premier qui sèche a perdu.",
      "Le plus long « aaaah » sur une seule respiration gagne.",
      "Celui qui a le plus d'applis sur son téléphone a perdu.",
      "Mimez une émotion choisie par le groupe. Le premier deviné gagne.",
      "Celui qui a la photo de profil la plus ancienne a perdu.",
      "Battle de pas de danse des années 2000. Le groupe vote.",
      "Citez des émissions de télé-réalité chacun votre tour. {a} commence."
    ],
    hard: [
      "Celui qui a le plus de matchs sur une appli de rencontre a perdu.",
      "Lisez à voix haute le dernier message reçu d'un(e) ex. Celui qui refuse a perdu.",
      "Le groupe choisit une photo dans la galerie de chacun. La plus gênante a perdu.",
      "Appelez votre mère et dites-lui « je suis amoureux(se) ». Le premier qui craque a perdu.",
      "Celui qui a le plus de conversations non lues a perdu.",
      "Avouez votre plus gros mensonge à quelqu'un ici. Le pire a perdu.",
      "Imitez votre ex. La meilleure imitation gagne.",
      "Celui qui a le moins dormi la nuit dernière a perdu.",
      "Montrez votre historique YouTube. Le plus honteux a perdu.",
      "Concours de pompes : celui qui en fait le moins boit double."
    ],
    potes: [
      "Citez le surnom de chaque joueur. Le premier qui sèche a perdu.",
      "Racontez la soirée la plus mythique du groupe. Le groupe vote.",
      "Devinez la boisson préférée de chaque joueur. Le moins bon a perdu.",
      "Imitez la façon de parler d'un joueur choisi par le groupe. Le groupe vote.",
      "Dites qui vous appelleriez pour cacher un corps. Celui qui hésite a perdu.",
      "Qui connaît la date d'anniversaire du plus de joueurs ?",
      "Décrivez le groupe en un mot. Le plus juste gagne.",
      "Le premier qui retrouve une photo du groupe de plus de 3 ans gagne.",
      "Balancez un dossier l'un sur l'autre. Le plus croustillant gagne.",
      "Qui connaît le prénom des parents du plus de joueurs ?"
    ],
    couple: [
      "Racontez votre plus beau souvenir romantique. Le groupe vote.",
      "Meilleur clin d'œil séducteur : le groupe vote.",
      "Dites à l'oreille de l'autre ce que vous trouvez sexy chez lui/elle. Le premier qui rougit a perdu.",
      "Slow de 20 secondes ensemble. Le premier qui rigole a perdu.",
      "Donnez le prénom de votre premier baiser. Celui qui hésite a perdu.",
      "Meilleure voix de radio coquine de fin de soirée. Le groupe vote.",
      "Décrivez votre tenue la plus sexy. Le groupe vote.",
      "Le plus long bisou sur la joue sans rire gagne.",
      "Racontez le pire râteau que vous avez mis. Le pire a perdu.",
      "Massage des mains de 30 secondes sur un volontaire. Il/elle désigne le meilleur."
    ],
    hardcore: [
      "Avouez le lieu le plus fou où vous avez eu envie de le faire. Le groupe vote.",
      "Racontez votre dernier rêve coquin. Le premier qui rougit a perdu.",
      "Dites combien de temps a duré votre plus longue nuit. La plus courte a perdu.",
      "Mimez votre façon d'embrasser sur votre main. Le groupe vote.",
      "Retirez chacun un vêtement. Le premier qui refuse a perdu.",
      "Votre fantasme le plus fou en 5 mots. Le plus osé gagne.",
      "Faites deviner une position avec seulement vos mains. Le premier deviné gagne.",
      "Dites quand a eu lieu votre dernière fois. La plus ancienne a perdu.",
      "Concours de gémissements discrets. Le groupe vote.",
      "Dites avec qui ici vous passeriez une nuit. Celui qui refuse a perdu."
    ]
  },

  defi: {
    soft: [
      "{a}, parle comme un robot jusqu'à ton prochain défi.",
      "{a}, fais la statue pendant 30 secondes sans bouger ni rire.",
      "{a}, invente une chanson sur le joueur à ta droite.",
      "{a}, fais une pub télé pour ton verre.",
      "{a}, dis 5 choses que tu aimes chez toi.",
      "{a}, imite ton prof préféré.",
      "{a}, fais le tour de la pièce à cloche-pied.",
      "{a}, raconte ta journée en la mimant.",
      "{a}, finis chaque phrase par « comme dirait ma grand-mère » jusqu'à la prochaine carte.",
      "{a}, joue 3 personnages différents en 30 secondes."
    ],
    medium: [
      "{a}, laisse le joueur de ton choix envoyer un emoji à ta mère.",
      "{a}, fais une déclaration d'amour à ton verre.",
      "{a}, raconte une histoire drôle avec l'accent marseillais.",
      "{a}, échange ta place avec le joueur le plus loin de toi.",
      "{a}, envoie « tu dors ? » au 3e contact de ta liste.",
      "{a}, chante le refrain d'un dessin animé à fond.",
      "{a}, bois ta prochaine gorgée sans les mains.",
      "{a}, laisse le groupe changer ton fond d'écran.",
      "{a}, imite chaque joueur en une phrase.",
      "{a}, raconte ton premier baiser comme un commentateur sportif."
    ],
    hard: [
      "{a}, appelle un(e) ex et chante-lui une chanson d'amour.",
      "{a}, montre ton dossier photo caché, ou bois 4.",
      "{a}, fais écouter au groupe ton dernier vocal envoyé.",
      "{a}, envoie « il faut qu'on parle » à quelqu'un choisi par le groupe, et attends 2 minutes avant d'expliquer.",
      "{a}, laisse le groupe envoyer un message à ton crush.",
      "{a}, raconte ton date le plus gênant en détail.",
      "{a}, poste une story de 10 secondes où tu chantes faux.",
      "{a}, avoue qui ici tu as déjà stalké.",
      "{a}, laisse le groupe changer ton nom sur Instagram pendant 24 h.",
      "{a}, laisse le groupe choisir ta photo de profil pour une semaine."
    ],
    potes: [
      "{a}, désigne le plus gros menteur du groupe. Il/elle boit avec toi.",
      "{a}, raconte un moment où un joueur ici t'a sauvé la mise.",
      "{a}, désigne le joueur qui ferait le pire président.",
      "{a}, imite le rire de chaque joueur.",
      "{a}, choisis un joueur : il/elle est ton serviteur jusqu'à la prochaine carte.",
      "{a}, désigne qui ici a le pire goût en matière d'ex.",
      "{a}, raconte le pire cadeau qu'un joueur ici t'a fait.",
      "{a}, fais un compliment sincère au joueur avec qui tu parles le moins.",
      "{a}, désigne qui ici se mariera en dernier.",
      "{a}, envoie une photo dossier d'un joueur ici dans la conv de groupe."
    ],
    couple: [
      "{a}, fais un bisou sur la joue du joueur de ton choix.",
      "{a}, décris ta première fois en 3 mots.",
      "{a}, fais une déclaration d'amour digne d'un film au joueur de ton choix.",
      "{a}, murmure le prénom de ton crush à l'oreille du joueur à ta gauche.",
      "{a}, montre la tête que tu fais quand tu dragues.",
      "{a}, partage ton verre avec quelqu'un jusqu'à la fin du tour.",
      "{a}, envoie un cœur à la dernière personne avec qui tu as flirté.",
      "{a}, fais un regard langoureux au joueur à ta droite pendant 10 secondes.",
      "{a}, raconte ton date le plus romantique.",
      "{a}, fais un câlin par derrière au joueur de ton choix (s'il/elle est OK)."
    ],
    hardcore: [
      "{a}, enlève ton haut ou bois 5.",
      "{a}, embrasse le cou du joueur choisi par le groupe (s'il/elle est OK).",
      "{a}, raconte ta nuit la plus folle avec tous les détails.",
      "{a}, mime ta position préférée avec un coussin.",
      "{a}, dis qui ici serait le meilleur au lit selon toi.",
      "{a}, échange un vêtement avec le joueur de ton choix.",
      "{a}, fais une lap dance à une chaise pendant 20 secondes.",
      "{a}, avoue un fantasme qui implique quelqu'un ici… ou bois 5.",
      "{a}, lis à voix haute ta dernière recherche coquine.",
      "{a}, fais un bisou sur le ventre du joueur de ton choix (s'il/elle est OK)."
    ]
  },

  av: {
    soft: {
      verite: [
        "Quelle chanson écoutes-tu en boucle en secret ?",
        "Quel est ton surnom le plus gênant ?",
        "Quel est le cadeau le plus nul que tu aies reçu ?",
        "Qu'est-ce que tu ne prêterais jamais ?",
        "Quelle est la pire coupe de cheveux que tu aies eue ?",
        "Qui ici te fait le plus rire ?"
      ],
      action: [
        "Fais le cri de ton animal préféré.",
        "Danse la macarena en entier.",
        "Fais 10 secondes de beatbox.",
        "Présente la météo comme à la télé.",
        "Parle avec l'accent anglais jusqu'à la prochaine carte.",
        "Fais une révérence à chaque joueur."
      ]
    },
    medium: {
      verite: [
        "Quel est le pire mensonge que tu aies dit à tes parents ?",
        "Avec qui ici échangerais-tu ta vie pendant une semaine ?",
        "Quelle est ta plus grosse honte sur les réseaux ?",
        "As-tu déjà été jaloux(se) de quelqu'un ici ?",
        "Quelle est la chose la plus folle que tu aies faite pour quelqu'un ?",
        "Quelle est la dernière chose que tu as cherchée sur Google ?"
      ],
      action: [
        "Défile dans la pièce comme un mannequin.",
        "Envoie un selfie grimace à la 3e personne de tes conversations.",
        "Raconte une blague. Si personne ne rit, tu bois.",
        "Laisse le joueur à ta droite te dessiner un tatouage au stylo.",
        "Fais une danse TikTok.",
        "Chante le refrain de ta chanson honteuse préférée."
      ]
    },
    hard: {
      verite: [
        "Qui ici as-tu déjà trouvé attirant(e) ?",
        "Quelle est la pire chose que tu aies dite sur quelqu'un ici ?",
        "Quelle relation regrettes-tu ?",
        "Quel est le plus gros secret de ta famille ?",
        "Qu'as-tu déjà volé ?",
        "As-tu menti depuis le début de ce jeu ?"
      ],
      action: [
        "Envoie « je t'aime » à la 5e personne de tes contacts.",
        "Laisse le joueur de ton choix lire ton dernier SMS à voix haute.",
        "Poste en story une photo de toi au réveil.",
        "Appelle un(e) ex et souhaite-lui bonne nuit.",
        "Fais un strip-tease de ta veste ou de ton pull.",
        "Montre les 10 dernières photos de ta galerie."
      ]
    },
    potes: {
      verite: [
        "Qui ici t'a le plus fait changer ?",
        "Quel joueur ici a le plus de dossiers sur toi ?",
        "Quelle a été la plus grosse embrouille du groupe ?",
        "Qui ici prendrais-tu comme coloc ?",
        "Quel joueur ici admires-tu en secret ?",
        "Qui ici a le pire style vestimentaire ?"
      ],
      action: [
        "Imite le groupe un lendemain de soirée.",
        "Raconte la première fois que tu as vu le joueur à ta gauche.",
        "Fais un discours de président du groupe.",
        "Donne un conseil de vie à chaque joueur.",
        "Lance un cri de guerre du groupe, tout le monde le répète.",
        "Invente un check secret avec le joueur de ton choix."
      ]
    },
    couple: {
      verite: [
        "Quel est le compliment le plus sexy qu'on t'ait fait ?",
        "Où rêves-tu de le faire ?",
        "As-tu déjà eu un crush sur quelqu'un ici ?",
        "Quelle tenue te fait craquer ?",
        "Quel est ton meilleur souvenir coquin ?",
        "T'es-tu déjà fait surprendre en plein câlin ?"
      ],
      action: [
        "Fais un bisou sur le front du joueur de ton choix.",
        "Danse collé-serré 15 secondes avec quelqu'un (s'il/elle est OK).",
        "Écris un mot doux sur la main de quelqu'un.",
        "Fais ton plus beau regard de braise au groupe.",
        "Mime ton date parfait.",
        "Envoie un vocal enflammé à ton/ta partenaire ou crush."
      ]
    },
    hardcore: {
      verite: [
        "Quelle est la chose la plus coquine que tu aies faite en public ?",
        "Combien de partenaires as-tu eu cette année ?",
        "Quelle est ta zone la plus sensible ?",
        "As-tu déjà eu un coup d'un soir dont tu ne te souviens plus ?",
        "Quel est le pire endroit où tu l'aies fait ?",
        "Qui ici a le plus de chances de te séduire ce soir ?"
      ],
      action: [
        "Enlève un vêtement choisi par le joueur à ta gauche.",
        "Fais un bisou dans le cou de quelqu'un (s'il/elle est OK).",
        "Mime ta dernière nuit coquine.",
        "Lis le dernier message coquin que tu as reçu.",
        "Masse les épaules de quelqu'un de façon sensuelle (s'il/elle est OK).",
        "Fais deviner ta position préférée sans parler."
      ]
    }
  },

  regle: {
    soft: [
      "Tout le monde parle en chuchotant.",
      "Avant de boire, il faut dire « tchin » à voix haute.",
      "Interdit de rire. Chaque rire = 1 gorgée.",
      "Chaque phrase doit finir par « … et voilà »."
    ],
    medium: [
      "{a} est le DJ : celui qui se plaint de la musique boit.",
      "Interdit de dire le mot « verre ».",
      "Quand quelqu'un crie « sol ! », le dernier à toucher le sol boit.",
      "{a} doit répondre à toutes les questions par une question."
    ],
    hard: [
      "{a} est le serveur de tout le monde.",
      "Interdit de boire avec sa main habituelle. Chaque faute = 2 gorgées.",
      "Chaque phrase commence par « Votre honneur ».",
      "{a} et {b} doivent parler en même temps."
    ],
    potes: [
      "Tout le monde s'appelle par son surnom.",
      "Interdit de parler de boulot ou d'études.",
      "{a} raconte une anecdote du groupe chaque fois que quelqu'un boit.",
      "Chaque « mec » ou « meuf » = 1 gorgée."
    ],
    couple: [
      "Avant de boire, on fait un compliment à son voisin.",
      "{a} fait un clin d'œil à chaque personne qui lui parle.",
      "Interdit de lâcher la main de son voisin de droite.",
      "{a} et {b} boivent en même temps, bras entrelacés."
    ],
    hardcore: [
      "Chaque gage refusé coûte un vêtement.",
      "{a} répond à tout avec un sous-entendu.",
      "Tout le monde boit chaque fois qu'un vêtement tombe.",
      "{a} peut, une seule fois, ordonner à quelqu'un de retirer un accessoire."
    ]
  }
};

// fusion des cartes bonus dans les listes principales
(function () {
  for (const mode in CARTES_BONUS) for (const lvl in CARTES_BONUS[mode]) {
    const add = CARTES_BONUS[mode][lvl], dest = CARDS[mode][lvl];
    if (Array.isArray(add)) dest.push(...add);
    else for (const k in add) dest[k].push(...add[k]);
  }
})();

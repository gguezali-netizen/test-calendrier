/* ============================================================================
   FICHIER DE CONFIGURATION — NOTRE CALENDRIER DE L'AVENT ❤️
   ============================================================================
   C'est le SEUL fichier que tu dois modifier pour personnaliser tout ton
   calendrier ! Les mécaniques des 25 jeux sont isolées dans "app.js".

   Chaque section ci-dessous correspond à une case précise du calendrier.
   ============================================================================ */

window.CALENDRIER_CONFIG = {

  /* ==========================================================================
     0. RÉGLAGES GÉNÉRAUX
     - modeTest : laisse sur true pendant tes essais (toutes les cases s'ouvrent).
                  Passe sur false juste avant de l'offrir !
  ========================================================================== */
  reglages: {
    modeTest: true,
    year: 2026,
    bingoDay: 6,          // Case qui ouvre le bingo (entre 6 et 25, différent de 9)
    nomLui: "Gabriel",
    nomElle: "Lucile"
  },

  /* ==========================================================================
     CASE 1 : LETTRE DE BIENVENUE
     -> Remplace les paragraphes et ta signature, puis passe placeholder à false.
  ========================================================================== */
  case1_bienvenue: {
    placeholder: true,
    greeting: "Mon amour,",
    paragraphs: [
      "✏️ [Ici viendra ta lettre de bienvenue : comment tu te sens, ce que ce calendrier représente pour toi, ce que tu lui souhaites pour ce mois de décembre…]",
      "[Un deuxième paragraphe si tu veux]"
    ],
    closing: "Avec tout mon amour,",
    signature: "[Ta signature]"
  },

  /* ==========================================================================
     CASE 5 : NOTRE PUZZLE
     -> Ta photo est déjà extraite dans "assets/puzzle.jpg".
  ========================================================================== */
  case5_puzzle: {
    photo: "assets/puzzle.jpg"
  },

  /* ==========================================================================
     CASE 8 : PHOTO MYSTÈRE
     -> Les 6 photos sont déjà extraites dans "assets/mystere-1.jpg" à "6.jpg".
     -> Tu peux ajouter un indice (hint) ou un titre de souvenir (souvenir),
        et personnaliser le message final ci-dessous.
  ========================================================================== */
  case8_photoMystere: {
    photos: [
      {
        image: "assets/mystere-1.jpg",
        answers: ["Plopsaland", "Plopsaland De Panne", "De Panne"],
        hint: "",
        souvenir: ""
      },
      {
        image: "assets/mystere-2.jpg",
        answers: ["La plage", "Plage", "Mer"],
        hint: "",
        souvenir: ""
      },
      {
        image: "assets/mystere-3.jpg",
        answers: ["Cinéma", "Au cinéma", "Ciné", "Séance ciné", "Film"],
        hint: "",
        souvenir: ""
      },
      {
        image: "assets/mystere-4.jpg",
        answers: ["Bisou", "Un bisou", "Bisous"],
        hint: "",
        souvenir: ""
      },
      {
        image: "assets/mystere-5.jpg",
        answers: ["Karaoké", "Karaoke"],
        hint: "",
        souvenir: ""
      },
      {
        image: "assets/mystere-6.jpg",
        answers: ["La plage", "Plage", "Mer", "Balade à la plage"],
        hint: "",
        souvenir: ""
      }
    ],
    messagesSucces: [
      "Bravo mon amour, tu me connais par cœur ! 💕",
      "Exactement ! Tu as l'œil pour nos plus beaux souvenirs ✨",
      "Oui ! Rien que de revoir ce moment, j'ai le cœur qui fond ❤️",
      "Bien joué, toi ! Je t'aime un peu plus à chaque photo 💗",
      "Gagné ! Avec toi, chaque souvenir est un trésor 🌹",
      "Parfait ! Et ce n'est que le début de nos souvenirs ✨"
    ],
    messagesErreur: [
      "Hmm, pas tout à fait… mais je crois en toi ! 💕",
      "Pas encore ! Dévoile une case de plus et réessaie 🌸",
      "Ce n'est pas ça, mais ton sourire me suffit déjà 😘",
      "Courage mon cœur, tu vas trouver ! ✨",
      "Presque ? Regarde bien les détails… 💫"
    ],
    messageFinal:
      "Six photos, six souvenirs… et tellement d'autres encore à créer ensemble.\n" +
      "Merci d'être mon plus beau souvenir. Je t'aime ❤️"
  },

  /* ==========================================================================
     CASE 9 : À LA RECHERCHE DE NOTRE TRÉSOR
     -> Personnalise la surprise finale révélée dans le coffre.
  ========================================================================== */
  case9_tresor: {
    mois: "quatre", // durée des échanges avant la rencontre, en lettres
    surprise: {
      titre: "Ta surprise",
      texte: "Ta surprise arrive très bientôt…",
      image: "",    // facultatif : ex. "assets/surprise-tresor.jpg"
      alt: ""
    }
  },

  /* ==========================================================================
     CASE 12 : LA LETTRE À OUVRIR (SOUS SCEAU DE CIRE)
     -> Remplace les paragraphes et ta signature, puis passe placeholder à false.
  ========================================================================== */
  case12_lettre: {
    placeholder: true,
    salutation: "Mon amour,",
    paragraphes: [
      "✏️ [Ici viendra ta lettre d'amour : les mots que tu ne lui dis pas forcément tous les jours, ce que tu ressens, ce qu'il change dans ta vie, vos souvenirs, ce que tu veux lui dire du fond du cœur…]",
      "[Un deuxième paragraphe si tu veux]",
      "[Un troisième paragraphe si tu veux]"
    ],
    fin: "Je t'aime,",
    signature: "[Ta signature]"
  },

  /* ==========================================================================
     CASE 13 : TICKET À GRATTER
     -> Décris le cadeau caché sous la surface à gratter.
  ========================================================================== */
  case13_ticket: {
    message: "FÉLICITATIONS ! ❤️ TU AS GAGNÉ UNE SURPRISE DE LA PART DE TA CHÉRIE !",
    nom: "Un vrai petit cadeau à te remettre.",
    description: "Ici, une petite description de ta surprise.",
    cadeau: "",     // ligne finale facultative (laisse "" pour l'enlever)
    image: "",      // photo ou illustration facultative (ex. "assets/ticket.jpg")
    alt: ""
  },

  /* ==========================================================================
     CASE 14 : QUI DE NOUS DEUX ?
     -> Option A : Laisse mesReponses: [] et remplis tes réponses directement
        dans le calendrier en cliquant sur « Préparer mes réponses ❤️ ».
     -> Option B (si tu lui envoies le dossier sur son téléphone/PC) :
        Inscris tes 35 réponses ci-dessous parmi "moi" (Lucile), "toi" (Gabriel)
        ou "les deux".
  ========================================================================== */
  case14_quiDeNous: {
    codePreparation: "", // code secret facultatif (ex. "1412"), laisse "" sinon
    mesReponses: [
      // Exemple : "moi", "toi", "les deux", ... (35 réponses au total)
    ]
  },

  /* ==========================================================================
     CASE 16 : LES 10 RAISONS POUR LESQUELLES JE T'AIME
     -> Remplace chaque "[À COMPLÉTER]" par ta raison.
  ========================================================================== */
  case16_dixRaisons: {
    raisons: [
      "[Ton sourire, parce qu’il suffit de le voir pour que le mien apparaisse aussi.]", // Raison 1
      "[Ta façon de me faire rire. Même avec les choses les plus simples, tu arrives à me faire sourire.]", // Raison 2
      "[Ta personnalité. Pour la personne que tu es, avec tes qualités, tes défauts et toutes ces petites choses qui te rendent unique.]", // Raison 3
      "[Ta voix, parce que j’aime l’entendre, particulièrement lorsque tu me racontes ta journée.]", // Raison 4
      "[Ta présence, parce que même à distance, tu arrives à avoir une place importante dans mon quotidien.]", // Raison 5
      "[Nos conversations, parce que j’aime pouvoir parler de tout et de rien avec toi, sans voir le temps passer.]", // Raison 6
      "[Ta tendresse. Pour toutes ces petites attentions et ces moments où tu me montres que tu tiens à moi.]", // Raison 7
      "[La complicité que nous partageons. Pour nos délires, nos blagues et toutes ces petites choses que nous seuls pouvons comprendre.]", // Raison 8
      "[La personne que je suis à tes côtés, parce qu’avec toi, je peux être moi-même et partager aussi bien mes joies que mes petits tracas.]", // Raison 9
      "[Notre histoire, parce que j’aime ce que nous construisons ensemble et que j’ai envie de continuer à créer plein de souvenirs avec toi.]"  // Raison 10
    ],
    messageFinal:
      "Dix petites raisons parmi des milliers d'autres… Et même si je pouvais en trouver encore beaucoup, je voulais simplement te rappeler à quel point tu comptes pour moi. Je t'aime. ❤️"
  },

  /* ==========================================================================
     CASE 21 : DEVINE MES RÉPONSES
     -> Pour chaque question, remplace bonne: null par le numéro de ta réponse :
        0 = 1er choix | 1 = 2e choix | 2 = 3e choix | 3 = 4e choix
     -> Tu peux aussi ajouter un petit mot dans commentaire: "...".
  ========================================================================== */
  case21_devineMesReponses: [
    /* 🌸 Mes goûts */
    { cat: "🌸 Mes goûts", q: "Quelle est ma destination de voyage rêvée ?", options: ["Japon", "Italie", "États-Unis", "Corée du Sud"], bonne: null, commentaire: "" },
    { cat: "🌸 Mes goûts", q: "Quel genre de soirée je préfère ?", options: ["Cinéma à la maison", "Sortie au restaurant", "Concert", "Promenade à deux"], bonne: null, commentaire: "" },
    { cat: "🌸 Mes goûts", q: "Quel type de film je préfère ?", options: ["Comédie romantique", "Horreur", "Action", "Fantastique"], bonne: null, commentaire: "" },
    { cat: "🌸 Mes goûts", q: "Quel est mon plaisir préféré ?", options: ["Faire du shopping", "Regarder une série", "Écouter de la musique", "Dormir"], bonne: null, commentaire: "" },
    /* 💗 Ma personnalité */
    { cat: "💗 Ma personnalité", q: "Suis-je plutôt organisée ou spontanée ?", options: ["Organisée", "Spontanée"], bonne: null, commentaire: "" },
    { cat: "💗 Ma personnalité", q: "Est-ce que je suis plutôt timide ou extravertie ?", options: ["Timide", "Extravertie"], bonne: null, commentaire: "" },
    { cat: "💗 Ma personnalité", q: "Est-ce que je préfère parler de mes émotions ou les garder pour moi ?", options: ["En parler", "Les garder pour moi"], bonne: null, commentaire: "" },
    { cat: "💗 Ma personnalité", q: "Est-ce que je suis plutôt rancunière ou je pardonne facilement ?", options: ["Rancunière", "Je pardonne facilement"], bonne: null, commentaire: "" },
    { cat: "💗 Ma personnalité", q: "Qu'est-ce qui me fait le plus plaisir ?", options: ["Les mots doux", "Les cadeaux", "Les moments ensemble", "Les petites attentions"], bonne: null, commentaire: "" },
    /* 🧸 Mes habitudes */
    { cat: "🧸 Mes habitudes", q: "Qu'est-ce que je pourrais faire pendant des heures ?", options: ["Regarder des séries", "Écouter de la musique", "Discuter avec toi", "Dormir"], bonne: null, commentaire: "" },
    { cat: "🧸 Mes habitudes", q: "Suis-je plutôt du matin ou du soir ?", options: ["Du matin", "Du soir"], bonne: null, commentaire: "" },
    { cat: "🧸 Mes habitudes", q: "Qu'est-ce que je fais lorsque je m'ennuie ?", options: ["Je traîne sur mon téléphone", "Je regarde une série", "Je dors", "Je t'envoie un message"], bonne: null, commentaire: "" },
    { cat: "🧸 Mes habitudes", q: "Est-ce que je préfère prévoir les choses ou improviser ?", options: ["Prévoir", "Improviser"], bonne: null, commentaire: "" },
    { cat: "🧸 Mes habitudes", q: "Qu'est-ce qui me met le plus facilement de bonne humeur ?", options: ["Un bon repas", "De la musique", "Un câlin", "Un message de toi"], bonne: null, commentaire: "" },
    /* ❤️ Notre couple */
    { cat: "❤️ Notre couple", q: "Quel est mon souvenir préféré avec toi ?", options: ["La patinoire", "Plopsaland", "La plage de Dunkerque", "Le cinéma"], bonne: null, commentaire: "" },
    { cat: "❤️ Notre couple", q: "Quelle activité aimerais-je refaire avec toi ?", options: ["La patinoire", "Plopsaland", "Une balade à la plage", "Une soirée cinéma"], bonne: null, commentaire: "" },
    { cat: "❤️ Notre couple", q: "Qu'est-ce que je préfère lorsque nous sommes ensemble ?", options: ["Les câlins", "Les fous rires", "Les discussions", "Les sorties"], bonne: null, commentaire: "" },
    { cat: "❤️ Notre couple", q: "Qu'est-ce qui me manque le plus lorsque nous sommes loin ?", options: ["Tes câlins", "Ta voix", "Nos fous rires", "Simplement ta présence"], bonne: null, commentaire: "" },
    { cat: "❤️ Notre couple", q: "Quel projet aimerais-je réaliser en premier avec toi ?", options: ["Visiter le Japon", "Un week-end à deux", "Partir en vacances ensemble", "Adopter un animal"], bonne: null, commentaire: "" }
  ],

  /* ==========================================================================
     CASE 23 : PETITE SURPRISE VIDÉO
     -> Dépose ta vidéo dans le dossier "assets/" sous le nom "ma-video.mp4"
        (ou modifie le chemin ci-dessous).
  ========================================================================== */
  case23_video: {
    videoSrc: "assets/ma-video.mp4",
    videoPoster: "" // facultatif : image affichée avant lecture (ex. "assets/puzzle.jpg")
  },

  /* ==========================================================================
     CASE 25 : LE LABORATOIRE DE NOTRE COUPLE
     -> Remplace null par ta dose (de 0 à 6) pour chaque ingrédient :
        0 = Une petite goutte      1 = Une cuillère à café   2 = Une cuillère à soupe
        3 = Un grand verre         4 = Une louche            5 = Un flacon entier
        6 = Une quantité illimitée
  ========================================================================== */
  case25_laboratoire: {
    mesDosages: {
      "Amour": null,
      "Rires": null,
      "Complicité": null,
      "Folie": null,
      "Confiance": null,
      "Tendresse": null,
      "Aventure": null,
      "Communication": null,
      "Respect": null,
      "Liberté": null,
      "Soutien": null,
      "Douceur": null
    },
    titreMystere: "L'ingrédient mystère : toi et moi ❤️",
    texteMystere:
      "Il y a un ingrédient que nous ne pouvons pas mesurer, ni remplacer, ni fabriquer séparément. C'est simplement toi et moi. Parce qu'au fond, même avec toutes les meilleures doses du monde, c'est notre rencontre qui rend cette recette unique."
  }

};

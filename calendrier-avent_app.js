/* =====================================================
   RÉGLAGES
   MODE_TEST = true  -> toutes les cases s'ouvrent (pour tester)
   MODE_TEST = false -> seulement les cases du jour (en décembre 2026)
   Pense à le mettre sur false avant de l'offrir !
===================================================== */
const CFG_ROOT = window.CALENDRIER_CONFIG || {};
const CFG_REG = CFG_ROOT.reglages || {};
const MODE_TEST = CFG_REG.modeTest !== undefined ? CFG_REG.modeTest : true;
const YEAR = CFG_REG.year || 2026;
const BINGO_DAY = CFG_REG.bingoDay || 6;

const activities = [
  "Bienvenue dans ton calendrier de l'Avent ! ❤️ Chaque jour, une nouvelle surprise t'attend. Je t'aime !",
  "", // case 2 : méli-mélo
  "Un petit souvenir de nous : raconte-moi ton moment préféré depuis notre rencontre.",
  "Petit quiz : quel jour nous sommes-nous rencontrés ?",
  "Une surprise t'attend : reconstitue notre puzzle !",
  "Défi photo : envoie-moi une photo de ton moment préféré de la journée.",
  "", // case 7 : labyrinthe du cœur
  "", // case 8 : photo mystère
  "", // case 9 : chasse au trésor
  "", // case 10 : roues du rendez-vous
  "", // case 11 : menu de la soirée
  "", // case 12 : lettre à ouvrir
  "", // case 13 : ticket à gratter
  "", // case 14 : qui de nous deux ?
  "", // case 15 : tu préfères ?
  "", // case 16 : les 10 raisons
  "", // case 17 : mots croisés
  "", // case 18 : bucket list
  "", // case 19 : questions sans filtre
  "", // case 20 : quiz du couple
  "", // case 21 : devine mes réponses
  "", // case 22 : défi des 5 secondes
  "", // case 23 : petite surprise vidéo
  "", // case 24 : mission spéciale Noël
  "" // case 25 : le laboratoire de notre couple
];

/* =====================================================
   CASE 1 : LETTRE DE BIENVENUE
   -> Remplace le texte ci-dessous par le tien.
   Chaque élément de "paragraphs" est un paragraphe.
   Tant que "placeholder" est true, le texte s'affiche en gris italique.
===================================================== */
const WELCOME_LETTER = Object.assign({
  greeting: "Mon amour,",
  placeholder: true,
  paragraphs: [],
  closing: "Avec tout mon amour,",
  signature: "[Ta signature]"
}, CFG_ROOT.case1_bienvenue || {});

function showWelcomeLetter() {
  const body = document.getElementById("modal-body");
  body.innerHTML = "";

  const letter = document.createElement("div");
  letter.className = "love-letter";

  const greeting = document.createElement("div");
  greeting.className = "letter-greeting";
  greeting.textContent = WELCOME_LETTER.greeting;
  letter.appendChild(greeting);

  WELCOME_LETTER.paragraphs.forEach(text => {
    const p = document.createElement("p");
    if (WELCOME_LETTER.placeholder) p.className = "letter-placeholder";
    p.textContent = text;
    letter.appendChild(p);
  });

  const closing = document.createElement("div");
  closing.className = "letter-signature";
  closing.textContent = `${WELCOME_LETTER.closing}\n${WELCOME_LETTER.signature}`;
  closing.style.whiteSpace = "pre-line";
  letter.appendChild(closing);

  body.appendChild(letter);
}

/* ---------- Petit stockage sécurisé ---------- */
function store(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) { return fallback; }
}

const calendar = document.getElementById("calendar");
let openedDays = load("advent-opened", []);

function getToday() {
  if (MODE_TEST) return 25;
  const now = new Date();
  return now.getFullYear() === YEAR && now.getMonth() === 11 ? Math.min(now.getDate(), 25) : 0;
}

function updateCountdown() {
  const now = new Date();
  const christmas = new Date(YEAR, 11, 25);
  const days = Math.ceil((christmas - now) / 86400000);
  document.getElementById("countdown").textContent =
    days > 1 ? `Encore ${days} jours avant Noël 🎅`
    : days === 1 ? "Plus qu'un jour avant Noël 🎅"
    : "Joyeux Noël ! 🎄";
}

function openDay(day) {
  const modalContent = document.getElementById("modal-content");
  const title = document.getElementById("modal-title");
  const body = document.getElementById("modal-body");

  modalContent.classList.remove("wide", "xwide", "notitle");

  if (day > getToday()) {
    title.textContent = `Case n° ${day} 🎁`;
    body.innerHTML = "<p>Encore un peu de patience... 🎁<br>Cette case s'ouvrira le " + day + " décembre.</p>";
    document.getElementById("modal").classList.add("show");
    return;
  }

  if (day === 1) {
    title.textContent = "Bienvenue ❤️";
    modalContent.classList.add("wide");
    showWelcomeLetter();
  } else if (day === 2) {
    title.textContent = "Notre méli-mélo amoureux ❤️";
    modalContent.classList.add("wide");
    showMelimelo();
  } else if (day === BINGO_DAY) {
    title.textContent = "Le bingo de notre couple ❤️";
    modalContent.classList.add("wide");
    showBingo();
  } else if (day === 7) {
    title.textContent = "Le labyrinthe de notre amour ❤️";
    modalContent.classList.add("wide");
    showMaze();
  } else if (day === 23) {
    title.textContent = "Une petite surprise rien que pour toi ❤️";
    modalContent.classList.add("wide", "notitle");
    showSurprise();
  } else if (day === 25) {
    title.textContent = "Le laboratoire de notre couple ❤️";
    modalContent.classList.add("wide", "notitle");
    showLaboratoire();
  } else if (day === 24) {
    title.textContent = "Mission spéciale : Noël approche ! 🎅";
    modalContent.classList.add("wide", "notitle");
    showMissionNoel();
  } else if (day === 22) {
    title.textContent = "Le défi des 5 secondes ⏱️❤️";
    modalContent.classList.add("wide", "notitle");
    showDefi5s();
  } else if (day === 21) {
    title.textContent = "Devine mes réponses ❤️";
    modalContent.classList.add("wide", "notitle");
    showDevineReponses();
  } else if (day === 20) {
    title.textContent = "Quel genre de couple sommes-nous ? ❤️";
    modalContent.classList.add("wide", "notitle");
    showQuizCouple();
  } else if (day === 19) {
    title.textContent = "Nos questions sans filtre ❤️";
    modalContent.classList.add("wide", "notitle");
    showQuestions();
  } else if (day === 18) {
    title.textContent = "Notre Bucket List ❤️";
    modalContent.classList.add("wide", "notitle");
    showBucketList();
  } else if (day === 17) {
    title.textContent = "Notre histoire en mots croisés ❤️";
    modalContent.classList.add("xwide", "notitle");
    showMotsCroises();
  } else if (day === 16) {
    title.textContent = "Les 10 raisons pour lesquelles je t'aime ❤️";
    modalContent.classList.add("wide", "notitle");
    showRaisons();
  } else if (day === 15) {
    title.textContent = "Tu préfères ? ❤️";
    modalContent.classList.add("wide", "notitle");
    showTuPreferes();
  } else if (day === 14) {
    title.textContent = "Qui de nous deux ? ❤️";
    modalContent.classList.add("wide", "notitle");
    showQuiDeNous();
  } else if (day === 13) {
    title.textContent = "Gratte et découvre ta surprise ! ❤️";
    modalContent.classList.add("wide");
    showTicket();
  } else if (day === 12) {
    title.textContent = "Une lettre pour toi ❤️";
    modalContent.classList.add("wide");
    showLettre();
  } else if (day === 11) {
    title.textContent = "Au menu de notre soirée ❤️";
    modalContent.classList.add("wide");
    showMenuSoiree();
  } else if (day === 10) {
    title.textContent = "Notre prochain rendez-vous ❤️";
    modalContent.classList.add("xwide");
    showRendezVous();
  } else if (day === 9) {
    title.textContent = "À la recherche de notre trésor ❤️";
    modalContent.classList.add("wide");
    showTresor();
  } else if (day === 8) {
    title.textContent = "Photo mystère ❤️";
    modalContent.classList.add("wide");
    showPhotoMystere();
  } else if (day === 5) {
    title.textContent = "Notre puzzle ❤️";
    modalContent.classList.add("wide");
    showPuzzle();
  } else if (day === 4) {
    title.textContent = "Le pendu amoureux ❤️";
    modalContent.classList.add("wide");
    showHangMenu();
  } else if (day === 3) {
    title.textContent = "Me connais-tu vraiment ? ❤️";
    modalContent.classList.add("wide");
    showQuizMenu();
  } else {
    title.textContent = `Case n° ${day} 🎄`;
    body.innerHTML = "";
    const p = document.createElement("p");
    p.textContent = activities[day - 1];
    body.appendChild(p);
  }

  if (!openedDays.includes(day)) {
    openedDays.push(day);
    store("advent-opened", openedDays);
  }
  document.querySelector(`.day[data-day="${day}"]`).classList.add("opened");
  document.getElementById("modal").classList.add("show");
}

function closeModal() {
  if (typeof hang !== "undefined") hang.active = false;
  document.getElementById("modal").classList.remove("show");
}

for (let day = 1; day <= 25; day++) {
  const button = document.createElement("button");
  button.className = "day";
  button.dataset.day = day;
  if (day > getToday()) button.classList.add("locked");
  if (openedDays.includes(day) && day <= getToday()) button.classList.add("opened");
  button.innerHTML = `
    <span class="day-number">${day}</span>
    <span class="day-label">Décembre</span>
  `;
  button.addEventListener("click", () => openDay(day));
  calendar.appendChild(button);
}

document.getElementById("modal").addEventListener("click", (event) => {
  if (event.target.id === "modal") closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

updateCountdown();

/* =====================================================
   MÉLI-MÉLO AMOUREUX ❤️
===================================================== */
const hiddenWords = [
  { word: "LUCILE", label: "Lucile" },
  { word: "GABRIEL", label: "Gabriel" },
  { word: "PAU", label: "Pau" },
  { word: "BRAYDUNES", label: "Bray-Dunes" },
  { word: "AOUT", label: "Août" },
  { word: "VISIO", label: "Visio" },
  { word: "RETROUVAILLE", label: "Retrouvaille" },
  { word: "VACANCES", label: "Vacances" },
  { word: "DISTANCE", label: "Distance" },
  { word: "TRAIN", label: "Train" },
  { word: "AMOUR", label: "Amour" }
];

const gridSize = 15;
const GAME_KEY = "advent-melimelo-v2";
let gameBoard = [];
let foundWords = [];
let firstLetter = null;

const directions = [
  [0, 1], [1, 0], [1, 1], [-1, 1],
  [0, -1], [-1, 0], [-1, -1], [1, -1]
];

function tryPlaceWord(board, word) {
  for (let attempts = 0; attempts < 1000; attempts++) {
    const [dr, dc] = directions[Math.floor(Math.random() * directions.length)];
    const row = Math.floor(Math.random() * gridSize);
    const col = Math.floor(Math.random() * gridSize);
    const endRow = row + (word.length - 1) * dr;
    const endCol = col + (word.length - 1) * dc;

    if (endRow < 0 || endRow >= gridSize || endCol < 0 || endCol >= gridSize) continue;

    let fits = true;
    for (let i = 0; i < word.length; i++) {
      const cell = board[row + i * dr][col + i * dc];
      if (cell !== "" && cell !== word[i]) { fits = false; break; }
    }
    if (!fits) continue;

    for (let i = 0; i < word.length; i++) {
      board[row + i * dr][col + i * dc] = word[i];
    }
    return true;
  }
  return false;
}

function generateBoard() {
  // On relance toute la génération tant qu'un mot n'a pas pu être placé.
  for (let tries = 0; tries < 100; tries++) {
    const board = Array.from({ length: gridSize }, () => Array(gridSize).fill(""));
    // Les mots longs d'abord : bien plus facile à placer.
    const sorted = [...hiddenWords].sort((a, b) => b.word.length - a.word.length);
    if (sorted.every(w => tryPlaceWord(board, w.word))) {
      const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
      for (let r = 0; r < gridSize; r++) {
        for (let c = 0; c < gridSize; c++) {
          if (board[r][c] === "") {
            board[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
          }
        }
      }
      return board;
    }
  }
  console.warn("Impossible de placer tous les mots.");
  return null;
}

function boardIsValid(board) {
  return Array.isArray(board) && board.length === gridSize &&
    board.every(row => Array.isArray(row) && row.length === gridSize);
}

function initGame(forceNew) {
  const saved = load(GAME_KEY, null);
  if (!forceNew && saved && boardIsValid(saved.board)) {
    gameBoard = saved.board;
    foundWords = (saved.found || []).filter(w => hiddenWords.some(h => h.word === w));
  } else {
    gameBoard = generateBoard();
    foundWords = [];
    saveGame();
  }
  firstLetter = null;
}

function saveGame() {
  store(GAME_KEY, { board: gameBoard, found: foundWords });
}

function showMelimelo(forceNew) {
  initGame(forceNew);
  const body = document.getElementById("modal-body");

  if (!gameBoard) {
    body.innerHTML = "<p>Oups, la grille n'a pas pu être créée. Recharge la page ! ❤️</p>";
    return;
  }

  body.innerHTML = `
    <p class="game-intro">
      Retrouve les ${hiddenWords.length} mots cachés qui racontent notre histoire.
      Ils peuvent être écrits horizontalement, verticalement
      ou en diagonale, à l'endroit ou à l'envers. ❤️
    </p>
    <p class="game-progress" id="game-progress"></p>
    <div class="game-bar"><div class="game-fill" id="game-fill"></div></div>
    <div class="word-grid" id="word-grid"></div>
    <div class="word-list" id="word-list"></div>
    <p class="game-message" id="game-message">
      Clique sur la première lettre puis sur la dernière lettre d'un mot.
    </p>
    <div class="victory-message" id="victory-message">
      ❤️ Bravo mon cœur ! ❤️<br>
      Tu as retrouvé tous les mots qui racontent notre histoire.
      Chaque mot représente un petit souvenir de nous.
      Je t'aime ! ❤️
    </div>
    <button class="link-btn" id="new-grid">Nouvelle grille</button>
  `;

  const grid = document.getElementById("word-grid");
  gameBoard.forEach((row, r) => {
    row.forEach((letter, c) => {
      const cell = document.createElement("button");
      cell.className = "letter";
      cell.textContent = letter;
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.addEventListener("click", () => selectGameLetter(r, c));
      grid.appendChild(cell);
    });
  });

  const list = document.getElementById("word-list");
  hiddenWords.forEach(({ word, label }) => {
    const item = document.createElement("span");
    item.className = "word-item";
    item.id = "word-" + word;
    item.textContent = label;
    list.appendChild(item);
  });

  document.getElementById("new-grid").addEventListener("click", () => {
    if (confirm("Recommencer avec une nouvelle grille ?")) showMelimelo(true);
  });

  // Restaure les mots déjà trouvés
  foundWords.forEach(word => markWordFound(word, true));
  updateProgress();
}

function getGameCell(row, col) {
  return document.querySelector(`.letter[data-row="${row}"][data-col="${col}"]`);
}

function findWordCells(word) {
  // Retrouve l'emplacement d'un mot dans la grille (pour restaurer l'affichage).
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      for (const [dr, dc] of directions) {
        const endR = r + (word.length - 1) * dr;
        const endC = c + (word.length - 1) * dc;
        if (endR < 0 || endR >= gridSize || endC < 0 || endC >= gridSize) continue;
        let ok = true;
        for (let i = 0; i < word.length; i++) {
          if (gameBoard[r + i * dr][c + i * dc] !== word[i]) { ok = false; break; }
        }
        if (ok) return Array.from({ length: word.length }, (_, i) => [r + i * dr, c + i * dc]);
      }
    }
  }
  return [];
}

function markWordFound(word, fromSave, cells) {
  const positions = cells || findWordCells(word);
  positions.forEach(([r, c]) => {
    const cell = getGameCell(r, c);
    if (cell) {
      cell.classList.remove("selected");
      cell.classList.add("found");
    }
  });
  const item = document.getElementById("word-" + word);
  if (item) item.classList.add("found");
}

function updateProgress() {
  document.getElementById("game-progress").textContent =
    `${foundWords.length} / ${hiddenWords.length} mots trouvés`;
  document.getElementById("game-fill").style.width =
    `${foundWords.length / hiddenWords.length * 100}%`;
  if (foundWords.length === hiddenWords.length) {
    document.getElementById("victory-message").style.display = "block";
    document.getElementById("game-message").textContent = "Tous les mots ont été trouvés ! ❤️";
  }
}

function selectGameLetter(row, col) {
  const message = document.getElementById("game-message");

  if (!firstLetter) {
    firstLetter = { row, col };
    getGameCell(row, col).classList.add("selected");
    message.textContent = "Maintenant, clique sur la dernière lettre !";
    return;
  }

  const start = firstLetter;

  // Même case cliquée deux fois : on annule simplement.
  if (start.row === row && start.col === col) {
    resetGameSelection();
    message.textContent = "Sélection annulée. Choisis une première lettre !";
    return;
  }

  const dr = row - start.row;
  const dc = col - start.col;
  const isStraight = dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc);

  if (!isStraight) {
    resetGameSelection();
    message.textContent = "Essaie de sélectionner un mot en ligne droite !";
    return;
  }

  const stepRow = Math.sign(dr);
  const stepCol = Math.sign(dc);
  const length = Math.max(Math.abs(dr), Math.abs(dc)) + 1;

  let selectedWord = "";
  const cells = [];
  for (let i = 0; i < length; i++) {
    const r = start.row + i * stepRow;
    const c = start.col + i * stepCol;
    selectedWord += gameBoard[r][c];
    cells.push([r, c]);
  }

  const reverseWord = selectedWord.split("").reverse().join("");
  const entry = hiddenWords.find(h => h.word === selectedWord || h.word === reverseWord);

  if (entry && !foundWords.includes(entry.word)) {
    foundWords.push(entry.word);
    saveGame();
    markWordFound(entry.word, false, cells);
    message.textContent = `Bravo ! Tu as trouvé ${entry.label} ❤️`;
    updateProgress();
    if (foundWords.length === hiddenWords.length) {
      message.textContent = "Tous les mots ont été trouvés ! ❤️";
    }
  } else {
    message.textContent = entry
      ? "Tu as déjà trouvé ce mot !"
      : "Ce n'est pas un mot de la liste. Réessaie !";
  }

  resetGameSelection();
}

function resetGameSelection() {
  document.querySelectorAll(".letter.selected").forEach(cell => cell.classList.remove("selected"));
  firstLetter = null;
}

/* =====================================================
   CASE 3 : ME CONNAIS-TU VRAIMENT ?
   type "choice" : boutons, "answer" = le bon bouton
   type "text"   : réponse libre, "answers" = mots acceptés
                   (sans accents, majuscules ignorées),
                   "display" = ce qui s'affiche comme correction
===================================================== */
const QUIZ_KEY = "advent-quiz-v1";
const YES_NO = ["Oui 😅", "Non"];

const quizCategories = [
  {
    id: "gouts", icon: "💛", title: "Mes goûts",
    questions: [
      { q: "Quel est mon plat préféré ?", type: "text", answers: ["sushi"], display: "Les sushis 🍣" },
      { q: "Quelle est ma boisson préférée ?", type: "text", answers: ["cherry", "cerise"], display: "Le Coca cherry 🍒" },
      { q: "Suis-je plutôt sucré ou salé ?", type: "choice", options: ["Sucré", "Salé"], answer: "Sucré", display: "Sucré 🍬" },
      { q: "Quelle est ma couleur préférée ?", type: "text", answers: ["vert"], display: "Le vert 💚" },
      { q: "Quel est mon groupe de musique préféré ?", type: "text", answers: ["ateez"], display: "ATEEZ" },
      { q: "Quel genre de musique j'écoute le plus ?", type: "text", answers: ["kpop"], display: "La K-pop 🎤" },
      { q: "Quel est mon film préféré ?", type: "text", answers: ["showman"], display: "The Greatest Showman 🎪" },
      { q: "Quel pays aimerais-je visiter ?", type: "text", answers: ["coree", "korea"], display: "La Corée du Sud 🇰🇷" }
    ]
  },
  {
    id: "habitudes", icon: "⏰", title: "Mes petites habitudes",
    questions: [
      { q: "Quelle est la première chose que je fais en me réveillant ?", type: "text", answers: ["telephone", "portable", "phone"], display: "Regarder mon téléphone 📱" },
      { q: "Est-ce que je suis plutôt du matin ou du soir ?", type: "choice", options: ["Du matin", "Du soir"], answer: "Du matin", display: "Du matin ☀️" },
      { q: "Est-ce que je préfère prendre une douche le matin ou le soir ?", type: "choice", options: ["Le matin", "Le soir"], answer: "Le soir", display: "Le soir 🚿" },
      { q: "Est-ce que je suis plutôt organisée ou désorganisée ?", type: "choice", options: ["Organisée", "Désorganisée"], answer: "Organisée", display: "Organisée 📋" },
      { q: "Quelle est ma petite habitude avant de dormir ?", type: "text", answers: ["tiktok"], display: "Scroller sur TikTok 📱" },
      { q: "Est-ce que je préfère rester chez moi ou sortir ?", type: "choice", options: ["Rester chez moi", "Sortir"], answer: "Rester chez moi", display: "Rester chez moi 🏠" }
    ]
  },
  {
    id: "caractere", icon: "😂", title: "Mon caractère",
    questions: [
      { q: "Est-ce que je suis facilement impatiente ?", type: "choice", options: YES_NO, answer: YES_NO[0], display: "Oui 😅" },
      { q: "Est-ce que je réfléchis trop aux choses ?", type: "choice", options: YES_NO, answer: YES_NO[0], display: "Oui 😅" },
      { q: "Est-ce que je suis du genre à changer d'avis souvent ?", type: "choice", options: YES_NO, answer: YES_NO[0], display: "Oui 😅" },
      { q: "Est-ce que je boude facilement ?", type: "choice", options: YES_NO, answer: YES_NO[0], display: "Oui 😅" },
      { q: "Est-ce que je suis mauvaise perdante ?", type: "choice", options: YES_NO, answer: YES_NO[0], display: "Oui 😅" }
    ]
  },
  {
    id: "couple", icon: "❤️", title: "Nous deux",
    questions: [
      { q: "Quelle est ma façon préférée de recevoir de l'affection ?", type: "text", answers: ["contact", "message"], display: "Le contact et les messages 💌" },
      { q: "Est-ce que je préfère les câlins ou les bisous ?", type: "choice", options: ["Les câlins", "Les bisous"], answer: "Les bisous", display: "Les bisous 😘" },
      { q: "Quel est mon souvenir préféré de nous deux ?", type: "text", answers: ["vacances"], display: "Nos premières vacances 🏖️" },
      { q: "Quelle est ma plus grande peur dans une relation ?", type: "text", answers: ["perdre", "perte"], display: "Te perdre 🥺" },
      { q: "Est-ce que je préfère les cadeaux ou les petites attentions ?", type: "choice", options: ["Les cadeaux", "Les petites attentions"], answer: "Les petites attentions", display: "Les petites attentions 🎁" },
      { q: "Est-ce que je préfère les sorties improvisées ou organisées ?", type: "choice", options: ["Improvisées", "Organisées", "Les deux"], answer: "Les deux", display: "Les deux ✨" },
      { q: "Quelle est ma chose préférée chez toi ?", type: "text", answers: ["sourire"], display: "Ton sourire 😊" },
      { q: "Quelle est ma réaction quand tu me manques ?", type: "text", answers: ["triste"], display: "Je suis triste 🥺" },
      { q: "Quelle activité aimerais-je faire davantage avec toi ?", type: "text", answers: ["presentiel", "presence", "envrai"], display: "Passer du temps en présentiel 🤍" },
      { q: "Quelle serait ma destination idéale pour un voyage en amoureux ?", type: "text", answers: ["japon", "grece"], display: "Le Japon ou la Grèce ✈️" }
    ]
  },
  {
    id: "pieges", icon: "🤔", title: "Les questions pièges",
    questions: [
      { q: "Si je gagnais 10 000 €, quelle serait la première chose que j'achèterais ?", type: "text", answers: ["train", "billet"], display: "Un billet de train pour te voir 🚆" },
      { q: "Si je pouvais manger un seul plat pendant une semaine, lequel choisirais-je ?", type: "text", answers: ["sushi"], display: "Des sushis 🍣" },
      { q: "Si je devais partir demain sans rien prévoir, qu'est-ce que j'emporterais absolument ?", type: "text", answers: ["telephone", "portable", "phone"], display: "Mon téléphone 📱" },
      { q: "Si je pouvais avoir un super-pouvoir, lequel choisirais-je ?", type: "text", answers: ["pensee", "telepathie"], display: "Lire dans les pensées 🔮" },
      { q: "Si je devais choisir entre dormir, manger et faire du shopping, que choisirais-je ?", type: "choice", options: ["Dormir", "Manger", "Faire du shopping"], answer: "Manger", display: "Manger 🍽️" },
      { q: "Si je pouvais changer une chose chez moi, laquelle serait-ce ?", type: "text", answers: ["corps", "physique"], display: "Mon corps" }
    ]
  },
  {
    id: "loisirs", icon: "🛍️", title: "Shopping, loisirs et petits plaisirs",
    questions: [
      { q: "Qu'est-ce que je préfère acheter : vêtements, chaussures, maquillage ou accessoires ?", type: "text", answers: ["vetement", "chaussure"], display: "Les vêtements et les chaussures 👟" },
      { q: "Est-ce que je préfère faire du shopping seule ou accompagnée ?", type: "choice", options: ["Seule", "Accompagnée"], answer: "Accompagnée", display: "Accompagnée 🛍️" },
      { q: "Quel est mon loisir préféré ?", type: "text", answers: ["concert", "film", "serie"], display: "Les concerts, et regarder des films et séries 🎬" },
      { q: "Est-ce que je préfère regarder un film ou une série ?", type: "choice", options: ["Un film", "Une série", "Les deux"], answer: "Les deux", display: "Les deux 🍿" },
      { q: "Est-ce que je préfère les concerts ou les festivals ?", type: "choice", options: ["Les concerts", "Les festivals"], answer: "Les concerts", display: "Les concerts 🎶" },
      { q: "Quelle activité pourrais-je faire pendant des heures sans me lasser ?", type: "text", answers: ["telephone", "portable", "phone"], display: "Être sur mon téléphone 📱" },
      { q: "Quel est mon petit plaisir quand j'ai passé une mauvaise journée ?", type: "text", answers: ["chocolat", "bonbon"], display: "Du chocolat ou des bonbons 🍫" },
      { q: "Si je devais dépenser 100 € immédiatement, dans quoi les dépenserais-je ?", type: "text", answers: ["train", "billet"], display: "Un billet de train 🚆" }
    ]
  }
];

let quizState = { cat: 0, i: 0, score: 0 };

function normText(s) {
  return String(s).toLowerCase().normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]/g, "");
}

function isQuizCorrect(q, value) {
  if (q.type === "choice") return value === q.answer;
  const v = normText(value);
  return q.answers.some(a => v.includes(normText(a)));
}

function qEl(tag, cls, text) {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text !== undefined) e.textContent = text;
  return e;
}

function showQuizMenu() {
  const body = document.getElementById("modal-body");
  body.innerHTML = "";
  const scores = load(QUIZ_KEY, {});

  body.appendChild(qEl("p", "", "Voyons si tu connais vraiment tous mes petits secrets ! Choisis une catégorie. ❤️"));

  const list = qEl("div", "quiz-cats");
  let total = 0, max = 0;
  quizCategories.forEach((cat, index) => {
    const n = cat.questions.length;
    max += n;
    const best = scores[cat.id];
    if (best !== undefined) total += best;
    const btn = qEl("button", "quiz-cat" + (best !== undefined ? " done" : ""));
    btn.appendChild(qEl("span", "", `${cat.icon} ${cat.title}`));
    btn.appendChild(qEl("span", "score", best !== undefined ? `${best} / ${n}` : `${n} questions`));
    btn.addEventListener("click", () => startQuizCategory(index));
    list.appendChild(btn);
  });
  body.appendChild(list);

  if (Object.keys(scores).length) {
    body.appendChild(qEl("p", "quiz-meta", `Score total : ${total} / ${max}`));
  }
}

function startQuizCategory(index) {
  quizState = { cat: index, i: 0, score: 0 };
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const cat = quizCategories[quizState.cat];
  const q = cat.questions[quizState.i];
  const n = cat.questions.length;
  const body = document.getElementById("modal-body");
  body.innerHTML = "";

  body.appendChild(qEl("p", "quiz-meta", `${cat.icon} ${cat.title} · ${quizState.i + 1} / ${n}`));
  body.appendChild(qEl("p", "quiz-question", q.q));

  const feedback = qEl("p", "quiz-feedback");
  const next = qEl("button", "close", quizState.i === n - 1 ? "Voir mon score ❤️" : "Suivant →");
  next.style.display = "none";
  next.addEventListener("click", () => {
    quizState.i++;
    if (quizState.i >= n) showQuizResult(); else renderQuizQuestion();
  });

  let answered = false;
  function finish(ok, onLock) {
    if (answered) return;
    answered = true;
    if (ok) quizState.score++;
    onLock();
    feedback.className = "quiz-feedback " + (ok ? "good" : "bad");
    feedback.textContent = ok
      ? ["Bravo ! 💚", "Exact ! ❤️", "Tu me connais bien 😍"][Math.floor(Math.random() * 3)]
      : `Pas tout à fait... La réponse : ${q.display}`;
    next.style.display = "inline-block";
    next.focus();
  }

  if (q.type === "choice") {
    const box = qEl("div", "quiz-options");
    const buttons = q.options.map(opt => {
      const b = qEl("button", "quiz-option", opt);
      b.addEventListener("click", () => {
        const ok = isQuizCorrect(q, opt);
        finish(ok, () => {
          buttons.forEach(x => {
            x.disabled = true;
            if (x.textContent === q.answer) x.classList.add("correct");
          });
          if (!ok) b.classList.add("wrong");
        });
      });
      box.appendChild(b);
      return b;
    });
    body.appendChild(box);
  } else {
    const input = qEl("input", "quiz-input");
    input.type = "text";
    input.placeholder = "Ta réponse...";
    input.autocomplete = "off";
    const submit = qEl("button", "quiz-submit", "Valider");
    const skip = qEl("button", "quiz-skip", "Je sèche 🙈");

    const lock = () => { input.disabled = true; submit.disabled = true; skip.disabled = true; };
    const validate = () => {
      if (normText(input.value).length < 2) return;
      finish(isQuizCorrect(q, input.value), lock);
    };
    submit.addEventListener("click", validate);
    skip.addEventListener("click", () => finish(false, lock));
    input.addEventListener("keydown", e => { if (e.key === "Enter") validate(); });

    body.appendChild(input);
    const actions = qEl("div", "quiz-actions");
    actions.appendChild(submit);
    actions.appendChild(skip);
    body.appendChild(actions);
    setTimeout(() => input.focus(), 50);
  }

  body.appendChild(feedback);
  body.appendChild(next);
}

function showQuizResult() {
  const cat = quizCategories[quizState.cat];
  const n = cat.questions.length;
  const score = quizState.score;
  const scores = load(QUIZ_KEY, {});
  scores[cat.id] = scores[cat.id] === undefined ? score : Math.max(scores[cat.id], score);
  store(QUIZ_KEY, scores);

  const ratio = score / n;
  const msg = ratio >= 0.8 ? "Tu me connais par cœur ! 😍"
    : ratio >= 0.5 ? "Pas mal du tout, mon cœur ! 💕"
    : "Il va falloir qu'on rattrape ça ensemble 😘";

  const body = document.getElementById("modal-body");
  body.innerHTML = "";
  body.appendChild(qEl("p", "quiz-meta", `${cat.icon} ${cat.title}`));
  body.appendChild(qEl("div", "quiz-big-score", `${score} / ${n}`));
  body.appendChild(qEl("p", "", msg));

  const actions = qEl("div", "quiz-actions");
  const again = qEl("button", "quiz-submit", "Rejouer");
  again.addEventListener("click", () => startQuizCategory(quizState.cat));
  const back = qEl("button", "quiz-option", "Autres catégories");
  back.addEventListener("click", showQuizMenu);
  actions.appendChild(again);
  actions.appendChild(back);
  body.appendChild(actions);
}

/* =====================================================
   CASE 4 : LE PENDU AMOUREUX
   Pour changer un mot, modifie "w" (avec accents, espaces
   et / autorisés : seuls les lettres et chiffres sont à deviner)
   et "hint" (l'indice affiché).
===================================================== */
const HANG_KEY = "advent-pendu-v1";
const HANG_LIVES = 7;

const hangCategories = [
  {
    id: "couple", icon: "🥰", title: "Les mots de notre couple",
    words: [
      { w: "COMPLICITÉ", hint: "Ce regard qui en dit long, rien qu'entre nous" },
      { w: "SOUVENIR", hint: "Ce qu'on construit ensemble, jour après jour" }
    ]
  },
  {
    id: "souvenirs", icon: "🏖️", title: "Nos souvenirs à deux",
    words: [
      { w: "PREMIÈRE VACANCE", hint: "Notre premier voyage ensemble" },
      { w: "CINÉMA", hint: "Une sortie qu'on aime partager" }
    ]
  },
  {
    id: "habitudes", icon: "📱", title: "Nos petites habitudes",
    words: [
      { w: "MESSAGE", hint: "Ce qu'on s'envoie tous les jours" },
      { w: "VISIO", hint: "Quand la distance nous sépare, on se retrouve comme ça" }
    ]
  },
  {
    id: "mysteres", icon: "🔮", title: "Les mots mystères",
    words: [
      { w: "GABRIEL", hint: "Mon prénom" },
      { w: "LUCILE", hint: "Ton prénom" },
      { w: "07/05/2026", hint: "Le jour de notre rencontre (jj/mm/aaaa)" },
      { w: "DUNKERQUE", hint: "La ville de notre rencontre" },
      { w: "THOUSAND YEARS", hint: "Notre chanson" }
    ]
  }
];

let hang = { cat: 0, i: 0, solved: 0, guessed: [], wrong: 0, done: false, active: false, guess: null };

function hBase(c) {
  return c.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
}

function showHangMenu() {
  hang.active = false;
  const body = document.getElementById("modal-body");
  body.innerHTML = "";
  const scores = load(HANG_KEY, {});

  body.appendChild(qEl("p", "",
    `Devine les mots qui racontent notre histoire ! Tu as ${HANG_LIVES} cœurs : chaque mauvaise lettre en fait perdre un 💔. Tu peux cliquer sur les lettres ou taper au clavier.`));

  const list = qEl("div", "quiz-cats");
  let total = 0, max = 0;
  hangCategories.forEach((cat, index) => {
    const n = cat.words.length;
    max += n;
    const best = scores[cat.id];
    if (best !== undefined) total += best;
    const btn = qEl("button", "quiz-cat" + (best !== undefined ? " done" : ""));
    btn.appendChild(qEl("span", "", `${cat.icon} ${cat.title}`));
    btn.appendChild(qEl("span", "score", best !== undefined ? `${best} / ${n}` : `${n} mots`));
    btn.addEventListener("click", () => startHangCategory(index));
    list.appendChild(btn);
  });
  body.appendChild(list);

  if (Object.keys(scores).length) {
    body.appendChild(qEl("p", "quiz-meta", `Mots devinés : ${total} / ${max}`));
  }
}

function startHangCategory(index) {
  hang.cat = index;
  hang.i = 0;
  hang.solved = 0;
  renderHangWord();
}

function renderHangWord() {
  const cat = hangCategories[hang.cat];
  const item = cat.words[hang.i];
  const n = cat.words.length;
  const body = document.getElementById("modal-body");

  hang.guessed = [];
  hang.wrong = 0;
  hang.done = false;
  hang.active = true;

  const chars = Array.from(item.w);
  const baseChars = chars.map(hBase);
  const isPlayable = b => /^[A-Z0-9]$/.test(b);
  const letters = [...new Set(baseChars.filter(isPlayable))];
  const hasDigits = letters.some(l => /[0-9]/.test(l));

  body.innerHTML = "";
  body.appendChild(qEl("p", "quiz-meta", `${cat.icon} ${cat.title} · ${hang.i + 1} / ${n}`));

  const lives = qEl("div", "hang-lives");
  body.appendChild(lives);
  body.appendChild(qEl("p", "hang-hint", item.hint));

  const wordBox = qEl("div", "hang-word-box");
  body.appendChild(wordBox);

  const kb = qEl("div", "hang-kb");
  const keys = {};
  const rows = ["AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"];
  if (hasDigits) rows.push("0123456789");
  rows.forEach(row => {
    Array.from(row).forEach(k => {
      const b = qEl("button", "hang-key", k);
      b.addEventListener("click", () => guess(k));
      keys[k] = b;
      kb.appendChild(b);
    });
    kb.appendChild(qEl("div", "hang-row-break"));
  });
  body.appendChild(kb);

  const feedback = qEl("p", "quiz-feedback");
  body.appendChild(feedback);
  const next = qEl("button", "close", hang.i === n - 1 ? "Voir mon score ❤️" : "Mot suivant →");
  next.style.display = "none";
  next.addEventListener("click", () => {
    hang.i++;
    if (hang.i >= n) showHangResult(); else renderHangWord();
  });
  body.appendChild(next);

  function drawLives() {
    lives.textContent = "❤️".repeat(HANG_LIVES - hang.wrong) + "🤍".repeat(hang.wrong);
  }

  function drawWord(reveal) {
    wordBox.innerHTML = "";
    let group = null;
    chars.forEach((c, idx) => {
      const b = baseChars[idx];
      if (c === " ") { group = null; return; }
      if (!group) {
        group = qEl("div", "hang-word");
        wordBox.appendChild(group);
      }
      if (!isPlayable(b)) {
        group.appendChild(qEl("span", "hang-slot sep", c));
      } else if (hang.guessed.includes(b)) {
        group.appendChild(qEl("span", "hang-slot", c));
      } else if (reveal) {
        group.appendChild(qEl("span", "hang-slot missed", c));
      } else {
        group.appendChild(qEl("span", "hang-slot", ""));
      }
    });
  }

  function end(win) {
    hang.done = true;
    if (win) hang.solved++;
    drawWord(!win);
    Object.values(keys).forEach(k => { k.disabled = true; });
    feedback.className = "quiz-feedback " + (win ? "good" : "bad");
    feedback.textContent = win
      ? ["Bravo ! 💚", "Tu l'as trouvé ! ❤️", "Tu me connais bien 😍"][Math.floor(Math.random() * 3)]
      : "Oh non, plus de cœurs... Voici le mot 💔";
    next.style.display = "inline-block";
    next.focus();
  }

  function guess(k) {
    if (hang.done || !keys[k] || hang.guessed.includes(k)) return;
    hang.guessed.push(k);
    const good = letters.includes(k);
    keys[k].disabled = true;
    keys[k].classList.add(good ? "good" : "bad");
    if (!good) hang.wrong++;
    drawLives();
    drawWord(false);
    if (letters.every(l => hang.guessed.includes(l))) end(true);
    else if (hang.wrong >= HANG_LIVES) end(false);
  }

  hang.guess = guess;
  drawLives();
  drawWord(false);
}

function showHangResult() {
  hang.active = false;
  const cat = hangCategories[hang.cat];
  const n = cat.words.length;
  const score = hang.solved;
  const scores = load(HANG_KEY, {});
  scores[cat.id] = scores[cat.id] === undefined ? score : Math.max(scores[cat.id], score);
  store(HANG_KEY, scores);

  const ratio = score / n;
  const msg = ratio === 1 ? "Parfait, tous les mots trouvés ! 😍"
    : ratio >= 0.5 ? "Pas mal du tout, mon cœur ! 💕"
    : "On rejoue pour se rattraper ? 😘";

  const body = document.getElementById("modal-body");
  body.innerHTML = "";
  body.appendChild(qEl("p", "quiz-meta", `${cat.icon} ${cat.title}`));
  body.appendChild(qEl("div", "quiz-big-score", `${score} / ${n}`));
  body.appendChild(qEl("p", "", msg));

  const actions = qEl("div", "quiz-actions");
  const again = qEl("button", "quiz-submit", "Rejouer");
  again.addEventListener("click", () => startHangCategory(hang.cat));
  const back = qEl("button", "quiz-option", "Autres catégories");
  back.addEventListener("click", showHangMenu);
  actions.appendChild(again);
  actions.appendChild(back);
  body.appendChild(actions);
}

document.addEventListener("keydown", (e) => {
  if (!hang.active || !hang.guess || e.ctrlKey || e.metaKey || e.altKey) return;
  if (!document.getElementById("modal").classList.contains("show")) return;
  const k = hBase(e.key);
  if (/^[A-Z0-9]$/.test(k)) hang.guess(k);
});

/* =====================================================
   CASE 5 : PUZZLE PHOTO (vrai puzzle à glisser)
   La photo est intégrée dans le fichier (PUZZLE_PHOTO).
   Pour la changer, remplace tout le texte entre les
   guillemets par une autre image convertie en base64,
   ou mets simplement "photo.jpg" (fichier à côté du HTML).
   Format idéal : paysage 4:3.
===================================================== */
const PUZZLE_PHOTO = (CFG_ROOT.case5_puzzle && CFG_ROOT.case5_puzzle.photo) || "assets/puzzle.jpg";
const PUZZLE_KEY = "advent-puzzle-v2";

// c = colonnes, r = lignes : plus il y a de pièces, plus c'est difficile.
const PUZZLE_LEVELS = [
  { c: 3, r: 2, label: "6 pièces" },
  { c: 4, r: 3, label: "12 pièces" },
  { c: 6, r: 4, label: "24 pièces" }
];

let puzzle = { lv: 1, token: 0, img: null, pieces: [] };

function fmtTime(ms) {
  const s = Math.round(ms / 1000);
  return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}

// Formes d'emboîtement : 1 = ergot vers l'extérieur, -1 = creux, 0 = bord du puzzle.
function jigsawEdges(C, R) {
  const rnd = () => (Math.random() < 0.5 ? 1 : -1);
  const h = [], v = [];
  for (let j = 0; j <= R; j++) {
    h[j] = [];
    for (let i = 0; i < C; i++) h[j][i] = (j === 0 || j === R) ? 0 : rnd();
  }
  for (let j = 0; j < R; j++) {
    v[j] = [];
    for (let i = 0; i <= C; i++) v[j][i] = (i === 0 || i === C) ? 0 : rnd();
  }
  return { h, v };
}

// Trace le contour d'une pièce (sens horaire) avec ses ergots et ses creux.
function jigsawPath(ctx, x0, y0, w, h, base, s) {
  function edge(ax, ay, ux, uy, nx, ny, len, sign) {
    const pt = (a, b) => [
      ax + ux * a * len + nx * b * base * sign,
      ay + uy * a * len + ny * b * base * sign
    ];
    const end = [ax + ux * len, ay + uy * len];
    if (!sign) { ctx.lineTo(end[0], end[1]); return; }
    const curve = (a1, b1, a2, b2, a3, b3) => {
      const p1 = pt(a1, b1), p2 = pt(a2, b2), p3 = pt(a3, b3);
      ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
    };
    const start = pt(0.38, 0);
    ctx.lineTo(start[0], start[1]);
    curve(0.39, 0.03, 0.40, 0.05, 0.40, 0.08);
    curve(0.28, 0.10, 0.30, 0.24, 0.50, 0.24);
    curve(0.70, 0.24, 0.72, 0.10, 0.60, 0.08);
    curve(0.60, 0.05, 0.61, 0.03, 0.62, 0.00);
    ctx.lineTo(end[0], end[1]);
  }
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  edge(x0,     y0,      1,  0,  0, -1, w, s.top);
  edge(x0 + w, y0,      0,  1,  1,  0, h, s.right);
  edge(x0 + w, y0 + h, -1,  0,  0,  1, w, s.bottom);
  edge(x0,     y0 + h,  0, -1, -1,  0, h, s.left);
  ctx.closePath();
}

function showPuzzle(lv) {
  if (lv !== undefined) puzzle.lv = lv;
  const token = ++puzzle.token;
  const L = PUZZLE_LEVELS[puzzle.lv], C = L.c, R = L.r, N = C * R;
  const body = document.getElementById("modal-body");
  body.innerHTML = "";
  puzzle.pieces = [];

  body.appendChild(qEl("p", "game-intro",
    "Glisse chaque pièce à sa place sur le cadre : elle s'aimante quand elle est bien placée. ❤️"));

  const levels = qEl("div", "puzzle-levels");
  PUZZLE_LEVELS.forEach((lvl, k) => {
    const b = qEl("button", "puzzle-level" + (k === puzzle.lv ? " active" : ""), lvl.label);
    b.addEventListener("click", () => showPuzzle(k));
    levels.appendChild(b);
  });
  body.appendChild(levels);

  const info = qEl("p", "game-progress");
  body.appendChild(info);

  const victory = qEl("div", "victory-message");
  victory.innerHTML = "❤️ Bravo mon cœur ! ❤️<br>Notre photo est enfin reconstituée. J'adore ce souvenir de nous. Je t'aime ! ❤️";
  body.appendChild(victory);

  const table = qEl("div", "puzzle-table");
  body.appendChild(table);
  const board = qEl("div", "puzzle-board");
  table.appendChild(board);
  const bg = `url("${PUZZLE_PHOTO}")`;
  const ghost = qEl("div", "puzzle-ghost");
  ghost.style.backgroundImage = bg;
  board.appendChild(ghost);
  const overlay = qEl("div", "puzzle-preview");
  overlay.style.backgroundImage = bg;
  board.appendChild(overlay);

  const actions = qEl("div", "puzzle-actions");
  const peek = qEl("button", "quiz-option", "👁️ Voir la photo");
  const hint = qEl("button", "quiz-option", "💡 Coup de pouce");
  const again = qEl("button", "quiz-submit", "🔀 Mélanger");
  actions.appendChild(peek);
  actions.appendChild(hint);
  actions.appendChild(again);
  body.appendChild(actions);

  let placed = 0, startTime = null, finished = null;
  const pieces = puzzle.pieces;

  function updateInfo() {
    const best = load(PUZZLE_KEY, {})[puzzle.lv];
    let txt = `${placed} / ${N} pièces placées`;
    if (finished !== null) txt += ` · Temps : ${fmtTime(finished)}`;
    if (best) txt += ` · Record : ${fmtTime(best)}`;
    info.textContent = txt;
  }
  updateInfo();

  peek.addEventListener("click", () => {
    if (finished !== null) return;
    overlay.classList.toggle("show");
    peek.textContent = overlay.classList.contains("show") ? "🙈 Cacher la photo" : "👁️ Voir la photo";
  });
  again.addEventListener("click", () => showPuzzle(puzzle.lv));

  function build(img) {
    if (puzzle.token !== token) return;
    const W = table.clientWidth || 320, H = W * 3 / 4;
    const pw = W / C, ph = H / R, base = Math.min(pw, ph);
    const m = Math.ceil(base * 0.27);
    const cw = pw + 2 * m, ch = ph + 2 * m;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { h, v } = jigsawEdges(C, R);

    // Zone d'éparpillement sous le cadre
    const sy = ph * 0.72;
    const cols = Math.max(1, Math.floor((W - cw) / (pw * 0.7)) + 1);
    const rows = Math.ceil(N / cols);
    const trayTop = H + 14;
    const tableH = trayTop + (rows - 1) * sy + ch;
    table.style.height = tableH + "px";
    board.style.height = H + "px";

    const tray = qEl("div", "puzzle-tray");
    tray.style.top = H + 6 + "px";
    tray.style.height = tableH - H - 6 + "px";
    table.appendChild(tray);

    const slots = Array.from({ length: cols * rows }, (_, k) => k);
    for (let k = slots.length - 1; k > 0; k--) {
      const r = Math.floor(Math.random() * (k + 1));
      [slots[k], slots[r]] = [slots[r], slots[k]];
    }
    const stepX = cols > 1 ? (W - cw) / (cols - 1) : 0;
    let z = 10;

    for (let j = 0; j < R; j++) {
      for (let i = 0; i < C; i++) {
        const id = j * C + i;
        const canvas = document.createElement("canvas");
        canvas.width = Math.ceil(cw * dpr);
        canvas.height = Math.ceil(ch * dpr);
        canvas.style.width = cw + "px";
        canvas.style.height = ch + "px";
        canvas.className = "puzzle-piece";
        const ctx = canvas.getContext("2d");
        ctx.scale(dpr, dpr);
        const sides = { top: h[j][i], right: -v[j][i + 1] || 0, bottom: -h[j + 1][i] || 0, left: v[j][i] };
        jigsawPath(ctx, m, m, pw, ph, base, sides);
        ctx.save();
        ctx.clip();
        ctx.drawImage(img, -(i * pw - m), -(j * ph - m), W, H);
        ctx.lineWidth = 2;
        ctx.strokeStyle = "rgba(255,255,255,.3)";
        ctx.stroke();
        ctx.restore();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "rgba(40,25,20,.5)";
        ctx.stroke();

        const slot = slots[id];
        const col = slot % cols, row = Math.floor(slot / cols);
        const jitter = () => (Math.random() - 0.5) * Math.min(stepX, pw) * 0.25;
        const p = {
          id, el: canvas, ctx, locked: false, z: z++,
          tx: i * pw - m, ty: j * ph - m,
          x: Math.max(-m, Math.min(W - cw + m, col * stepX + jitter())),
          y: trayTop + row * sy + (Math.random() - 0.5) * sy * 0.2
        };
        canvas.style.left = p.x + "px";
        canvas.style.top = p.y + "px";
        canvas.style.zIndex = p.z;
        table.appendChild(canvas);
        pieces.push(p);
      }
    }
    puzzle.geom = { W, H, cw, ch, m, base, tableH };

    function pick(px, py) {
      const list = pieces.filter(p => !p.locked).sort((a, b) => b.z - a.z);
      for (const p of list) {
        const lx = px - p.x, ly = py - p.y;
        if (lx < 0 || ly < 0 || lx >= cw || ly >= ch) continue;
        let opaque = true;
        try {
          opaque = p.ctx.getImageData(Math.floor(lx * dpr), Math.floor(ly * dpr), 1, 1).data[3] > 30;
        } catch (e) { /* canvas "tainted" : on accepte tout le rectangle */ }
        if (opaque) return p;
      }
      return null;
    }

    function lock(p) {
      p.locked = true;
      p.x = p.tx;
      p.y = p.ty;
      p.el.style.transition = "left .15s ease, top .15s ease";
      p.el.style.left = p.x + "px";
      p.el.style.top = p.y + "px";
      p.el.style.zIndex = 1;
      p.el.classList.remove("lift");
      p.el.classList.add("placed");
      placed++;
      if (placed === N) win(); else updateInfo();
    }

    function win() {
      finished = Date.now() - (startTime || Date.now());
      overlay.classList.add("show");
      victory.style.display = "block";
      tray.style.display = "none";
      table.style.height = H + "px";
      const scores = load(PUZZLE_KEY, {});
      if (!scores[puzzle.lv] || finished < scores[puzzle.lv]) scores[puzzle.lv] = finished;
      store(PUZZLE_KEY, scores);
      updateInfo();
    }

    hint.addEventListener("click", () => {
      if (finished !== null) return;
      const free = pieces.filter(p => !p.locked);
      if (!free.length) return;
      if (!startTime) startTime = Date.now();
      lock(free[Math.floor(Math.random() * free.length)]);
    });

    // --- Glisser-déposer ---
    let drag = null;
    const pos = e => {
      const r = table.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };

    table.addEventListener("pointerdown", e => {
      if (puzzle.token !== token || finished !== null || overlay.classList.contains("show")) return;
      if (e.button > 0) return;
      const [px, py] = pos(e);
      const p = pick(px, py);
      if (!p) return;
      e.preventDefault();
      table.setPointerCapture(e.pointerId);
      if (!startTime) startTime = Date.now();
      p.z = ++z;
      p.el.style.zIndex = p.z;
      p.el.style.transition = "none";
      p.el.classList.add("lift");
      drag = { p, dx: px - p.x, dy: py - p.y, id: e.pointerId };
    });

    table.addEventListener("pointermove", e => {
      if (!drag || e.pointerId !== drag.id) return;
      const [px, py] = pos(e);
      const p = drag.p;
      p.x = Math.max(-m, Math.min(W - cw + m, px - drag.dx));
      p.y = Math.max(-m, Math.min(tableH - ch + m, py - drag.dy));
      p.el.style.left = p.x + "px";
      p.el.style.top = p.y + "px";
    });

    const release = e => {
      if (!drag || e.pointerId !== drag.id) return;
      const p = drag.p;
      drag = null;
      p.el.classList.remove("lift");
      if (Math.hypot(p.x - p.tx, p.y - p.ty) < Math.max(14, base * 0.3)) lock(p);
    };
    table.addEventListener("pointerup", release);
    table.addEventListener("pointercancel", release);
  }

  // Le contenu est construit juste après l'affichage de la fenêtre (pour connaître sa largeur).
  setTimeout(() => {
    if (puzzle.token !== token) return;
    if (puzzle.img && puzzle.img.complete) { build(puzzle.img); return; }
    const img = new Image();
    img.onload = () => { puzzle.img = img; build(img); };
    img.src = PUZZLE_PHOTO;
  }, 30);
}

/* =====================================================
   BINGO DE COUPLE ❤️ (ouvert par la case BINGO_DAY)
   118 situations ; une grille est tirée au sort (3x3, 4x4 ou 5x5).
   Une ligne, une colonne ou une diagonale complète = bingo.
   L'onglet "Les 118 situations" permet de tout cocher d'un coup.
===================================================== */
(function () {
  const BINGO_KEY = "advent-bingo-v1";
  const BINGO_CATS = [
  { id: "quotidien", name: "Au quotidien", items: [
    "On s'envoie des messages dès le réveil.", "On se souhaite toujours bonne nuit.", "On se raconte notre journée.",
    "On se prévient quand on arrive quelque part.", "On s'envoie des photos de ce qu'on fait.", "On s'appelle même quand on n'a rien à se dire.",
    "On regarde des films ensemble.", "On regarde des séries ensemble.", "On partage nos musiques préférées.",
    "On se couche tard à force de discuter.", "On passe du temps ensemble sans forcément parler.", "On aime rester dans les bras l'un de l'autre.",
    "On se fait des bisous sans raison.", "On se prend dans les bras dès qu'on se retrouve.", "On se tient la main en public.",
    "On se fait des câlins avant de dormir.", "On a nos petits rituels à nous.", "On aime passer des journées entières ensemble.",
    "On a du mal à se quitter." ] },
  { id: "rires", name: "Fous rires et complicité", items: [
    "On a déjà eu un fou rire impossible à arrêter.", "On a des blagues que personne d'autre ne comprend.", "On a des surnoms ridicules.",
    "On se taquine constamment.", "On a déjà rigolé dans un moment où il ne fallait pas.", "On a déjà eu un fou rire pour quelque chose de complètement nul.",
    "On a une expression qu'on répète tout le temps.", "On a déjà essayé de faire rire l'autre alors qu'il était sérieux.", "On a déjà eu un fou rire au téléphone." ] },
  { id: "romantique", name: "Moments romantiques", items: [
    "On s'est déjà fait une surprise.", "On s'est déjà écrit un joli message.", "On s'est déjà fait une déclaration.",
    "On s'est déjà regardés dans les yeux sans rien dire.", "On s'est déjà fait un câlin pendant plusieurs minutes.", "On s'est déjà endormis dans les bras l'un de l'autre.",
    "On s'est déjà embrassés spontanément.", "On s'est déjà dit qu'on s'aimait plusieurs fois d'affilée.", "On s'est déjà manqués alors qu'on venait de se quitter.",
    "On s'est déjà regardé un coucher de soleil ensemble.", "On s'est déjà imaginé notre avenir ensemble.", "On a déjà passé une journée entière à deux.",
    "On s'est déjà fait une soirée rien qu'à nous.", "On a déjà eu un moment particulièrement émouvant ensemble." ] },
  { id: "vie", name: "La vie à deux", items: [
    "On a déjà cuisiné ensemble.", "On a déjà mangé au lit.", "On a déjà commandé à manger.",
    "On a déjà fait les courses ensemble.", "On a déjà fait du shopping ensemble.", "On a déjà fait une sieste ensemble.",
    "On a déjà regardé un film jusqu'à très tard.", "On a déjà joué à un jeu ensemble.", "On a déjà pris une douche ensemble.",
    "On a déjà partagé nos vêtements.", "On a déjà passé une soirée à ne rien faire.", "On a déjà fait une activité improvisée.",
    "On a déjà passé plus de temps que prévu ensemble.", "On a déjà mangé dans un restaurant qu'on voulait tester.", "On a déjà passé une journée à la maison sans sortir." ] },
  { id: "disputes", name: "Petits désaccords", items: [
    "On s'est déjà disputés pour une bêtise.", "On a déjà boudé pour rien.", "On a déjà eu du mal à choisir un film.",
    "On a déjà eu du mal à choisir où manger.", "On a déjà fait la tête pour une petite remarque.", "On s'est déjà réconciliés avec un câlin.",
    "On s'est déjà taquinés jusqu'à ce que l'un s'énerve.", "On a déjà eu un désaccord sur le programme de la journée.", "On a déjà eu une petite crise de jalousie.",
    "On a déjà mal interprété un message.", "On s'est déjà excusés après une dispute.", "On a déjà essayé de deviner ce que l'autre avait." ] },
  { id: "telephone", name: "Au téléphone", items: [
    "On s'est déjà endormis en appel.", "On a déjà passé plusieurs heures au téléphone.", "On s'est déjà appelés plusieurs fois dans la même journée.",
    "On s'est déjà envoyé des dizaines de messages.", "On s'est déjà fait des appels vidéo.", "On s'est déjà envoyé des photos de nous.",
    "On s'est déjà envoyé des messages juste pour dire « je t'aime ».", "On s'est déjà appelés uniquement pour se voir.", "On s'est déjà envoyé des vidéos drôles.",
    "On a déjà attendu impatiemment un appel.", "On a déjà continué une conversation jusqu'au milieu de la nuit.", "On a déjà gardé un appel en fond pendant qu'on faisait autre chose." ] },
  { id: "souvenirs", name: "Souvenirs", items: [
    "On a déjà fêté notre anniversaire de couple.", "On a déjà pris une photo qu'on adore.", "On a déjà visité un nouvel endroit ensemble.",
    "On a déjà fait une sortie spéciale.", "On a déjà vécu une journée inoubliable.", "On a déjà eu un premier moment mémorable.",
    "On a déjà célébré un événement ensemble.", "On a déjà fait une sortie au cinéma.", "On a déjà assisté à un événement ensemble.",
    "On a déjà passé une fête ensemble.", "On a déjà créé un souvenir qu'on raconte souvent.", "On a déjà fait quelque chose pour la première fois ensemble." ] },
  { id: "connaitre", name: "Se connaître par cœur", items: [
    "On arrive à se comprendre sans parler.", "On connaît les expressions de l'autre.", "On sait quand l'autre ne va pas bien.",
    "On sait comment rassurer l'autre.", "On connaît les goûts de l'autre.", "On connaît les petites manies de l'autre.",
    "On sait comment faire rire l'autre.", "On connaît les habitudes de sommeil de l'autre.", "On devine parfois ce que l'autre pense.",
    "On termine parfois les phrases de l'autre.", "On a des références que nous seuls comprenons.", "On connaît les petites choses qui énervent l'autre.",
    "On sait comment faire plaisir à l'autre.", "On connaît les rêves de l'autre." ] },
  { id: "avenir", name: "Projets d'avenir", items: [
    "On a déjà parlé de vivre ensemble.", "On a déjà parlé de voyager ensemble.", "On a déjà imaginé nos prochaines vacances.",
    "On a déjà parlé de nos projets futurs.", "On a déjà imaginé notre maison idéale.", "On a déjà parlé d'adopter un animal.",
    "On a déjà parlé de nos futurs anniversaires.", "On a déjà imaginé notre vie dans quelques années.", "On a déjà une liste de choses à faire ensemble.",
    "On a déjà parlé de destinations de rêve.", "On a déjà imaginé des projets un peu fous à deux." ] }
];
  const BINGO_ALL = [];
  BINGO_CATS.forEach(c => c.items.forEach(t => BINGO_ALL.push({ id: BINGO_ALL.length, cat: c.id, text: t })));

  let bs = Object.assign({ view: "grille", size: 4, grid: [], gc: {}, lc: {} }, load(BINGO_KEY, {}));
  function bSave() { store(BINGO_KEY, bs); }
  function bFree(n) { return n % 2 === 1 ? (n * n - 1) / 2 : -1; }

  function bNewGrid() {
    const n = bs.size, free = bFree(n);
    const pool = BINGO_ALL.map(x => x.id);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    let k = 0;
    bs.grid = Array.from({ length: n * n }, (_, i) => (i === free ? -1 : pool[k++]));
    bs.gc = {};
  }
  function bValid() {
    return Array.isArray(bs.grid) && bs.grid.length === bs.size * bs.size &&
      bs.grid.every(v => v === -1 || BINGO_ALL[v]);
  }
  function bLines(n) {
    const L = [];
    for (let r = 0; r < n; r++) L.push(Array.from({ length: n }, (_, c) => r * n + c));
    for (let c = 0; c < n; c++) L.push(Array.from({ length: n }, (_, r) => r * n + c));
    L.push(Array.from({ length: n }, (_, i) => i * n + i));
    L.push(Array.from({ length: n }, (_, i) => i * n + (n - 1 - i)));
    return L;
  }
  function bOn(i) { const id = bs.grid[i]; return id === -1 || !!bs.gc[id]; }

  function bButton(cls, text, fn) {
    const b = qEl("button", cls, text);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  }

  function bGrid(body) {
    const n = bs.size;
    const done = bLines(n).filter(l => l.every(bOn));
    const win = new Set();
    done.forEach(l => l.forEach(i => win.add(i)));
    const total = bs.grid.filter(id => id !== -1).length;
    const checked = bs.grid.filter(id => id !== -1 && bs.gc[id]).length;

    const row = qEl("div", "bingo-bar-row");
    const sizes = qEl("div", "bingo-group");
    [3, 4, 5].forEach(k => {
      sizes.appendChild(bButton("bingo-pill" + (bs.size === k ? " on" : ""), k + "×" + k, () => {
        bs.size = k; bNewGrid(); bSave(); bRender();
      }));
    });
    const acts = qEl("div", "bingo-group");
    acts.appendChild(bButton("bingo-pill", "Tout décocher", () => { bs.gc = {}; bSave(); bRender(); }));
    acts.appendChild(bButton("bingo-pill primary", "Nouvelle grille", () => { bNewGrid(); bSave(); bRender(); }));
    row.appendChild(sizes);
    row.appendChild(acts);
    body.appendChild(row);

    let msg = "Pas encore de ligne";
    if (checked === total) msg = "Grille complète, on se connaît par cœur ! 🎉";
    else if (done.length) msg = "Bingo ! " + done.length + (done.length > 1 ? " lignes complètes" : " ligne complète") + " 🎉";
    const status = qEl("p", "bingo-status" + (done.length ? " win" : ""), msg + " · " + checked + " / " + total + " cases");
    status.setAttribute("aria-live", "polite");
    body.appendChild(status);

    const grid = qEl("div", "bingo-grid n" + n);
    grid.style.gridTemplateColumns = "repeat(" + n + ", minmax(0, 1fr))";
    bs.grid.forEach((id, i) => {
      if (id === -1) {
        grid.appendChild(qEl("div", "bingo-cell free" + (win.has(i) ? " line" : ""), "Nous deux"));
        return;
      }
      const cls = "bingo-cell" + (bs.gc[id] ? " on" : "") + (win.has(i) ? " line" : "");
      const b = bButton(cls, BINGO_ALL[id].text, () => { bs.gc[id] = !bs.gc[id]; bSave(); bRender(); });
      b.setAttribute("aria-pressed", String(!!bs.gc[id]));
      grid.appendChild(b);
    });
    body.appendChild(grid);
  }

  function bList(body) {
    const total = BINGO_ALL.filter(x => bs.lc[x.id]).length;
    const pct = Math.round(total / BINGO_ALL.length * 100);
    body.appendChild(qEl("p", "game-progress", total + " / " + BINGO_ALL.length + " situations vécues (" + pct + " %)"));
    const bar = qEl("div", "game-bar");
    const fill = qEl("div", "game-fill");
    fill.style.width = pct + "%";
    bar.appendChild(fill);
    body.appendChild(bar);
    const acts = qEl("div", "bingo-group");
    acts.appendChild(bButton("bingo-pill", "Tout décocher", () => { bs.lc = {}; bSave(); bRender(); }));
    body.appendChild(acts);

    BINGO_CATS.forEach(c => {
      const items = BINGO_ALL.filter(x => x.cat === c.id);
      const n = items.filter(x => bs.lc[x.id]).length;
      const head = qEl("div", "bingo-cat-title");
      head.appendChild(qEl("span", "", c.name));
      head.appendChild(qEl("span", "", n + " / " + items.length));
      body.appendChild(head);
      items.forEach(x => {
        const b = bButton("bingo-item" + (bs.lc[x.id] ? " on" : ""), "", () => { bs.lc[x.id] = !bs.lc[x.id]; bSave(); bRender(); });
        b.appendChild(qEl("span", "box"));
        b.appendChild(qEl("span", "", x.text));
        b.setAttribute("aria-pressed", String(!!bs.lc[x.id]));
        body.appendChild(b);
      });
    });
  }

  function bRender() {
    const mc = document.getElementById("modal-content");
    const top = mc.scrollTop;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    body.appendChild(qEl("p", "game-intro", "Coche les situations qui nous ressemblent. Une ligne complète, c'est bingo ! ❤️"));
    const tabs = qEl("div", "bingo-tabs");
    [["grille", "Grille"], ["liste", "Les 118 situations"]].forEach(([v, label]) => {
      tabs.appendChild(bButton("bingo-tab" + (bs.view === v ? " on" : ""), label, () => { bs.view = v; bSave(); bRender(); }));
    });
    body.appendChild(tabs);
    if (bs.view === "liste") bList(body); else bGrid(body);
    mc.scrollTop = top;
  }

  window.showBingo = function () {
    if (![3, 4, 5].includes(bs.size)) bs.size = 4;
    if (!bValid()) bNewGrid();
    bRender();
  };
})();

/* =====================================================
   LABYRINTHE DU CŒUR ❤️ (ouvert par la case 7)
   Le cœur part en haut à gauche et doit rejoindre la destination
   en bas à droite. Déplacement : doigt/souris (glisser), flèches
   du clavier ou boutons. Le labyrinthe et la progression sont
   sauvegardés ; "Nouveau" en tire un autre.
===================================================== */
const MAZE_START_EMOJI = "❤️";   // le héros
const MAZE_END_EMOJI = "🏠";     // la destination (change-la : 🎁 💍 🌟 ...)
const MAZE_WIN_MESSAGE =
  "Bravo, tu as guidé mon cœur jusqu'à destination ! ❤️\n" +
  "Où que j'aille, mon chemin mène toujours à toi.";   // <- remplace par ton petit mot

(function () {
  const KEY = "advent-maze-v1";
  const SIZES = { 8: "Facile", 11: "Moyen", 15: "Difficile" };
  const NB = 1, EB = 2, SB = 4, WB = 8;                  // bits : passage ouvert au nord/est/sud/ouest
  const DIRS = [[0, -1, NB, SB], [1, 0, EB, WB], [0, 1, SB, NB], [-1, 0, WB, EB]];
  const EMOJI_FONT = '"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';

  let st = Object.assign({ size: 11, seed: 0, pos: 0, trail: [0], moves: 0, won: false }, load(KEY, {}));
  let cells = null;
  function save() { store(KEY, st); }

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generate(n, seed) {
    const rand = rng(seed);
    const out = new Array(n * n).fill(0);
    const seen = new Array(n * n).fill(false);
    const stack = [0];
    seen[0] = true;
    while (stack.length) {
      const cur = stack[stack.length - 1];
      const c = cur % n, r = (cur - c) / n;
      const opts = DIRS.filter(d => {
        const nc = c + d[0], nr = r + d[1];
        return nc >= 0 && nc < n && nr >= 0 && nr < n && !seen[nr * n + nc];
      });
      if (!opts.length) { stack.pop(); continue; }
      const d = opts[Math.floor(rand() * opts.length)];
      const nx = (r + d[1]) * n + c + d[0];
      out[cur] |= d[2];
      out[nx] |= d[3];
      seen[nx] = true;
      stack.push(nx);
    }
    return out;
  }

  function build() { cells = generate(st.size, st.seed); }

  function valid() {
    return !!SIZES[st.size] && st.seed > 0 && Array.isArray(st.trail) && st.trail.length > 0 &&
      st.pos >= 0 && st.pos < st.size * st.size && st.trail[st.trail.length - 1] === st.pos;
  }

  function newMaze(size) {
    st.size = size || st.size;
    st.seed = Math.floor(Math.random() * 4294967000) + 1;
    st.pos = 0; st.trail = [0]; st.moves = 0; st.won = false;
    save();
    build();
  }

  function restart() {
    st.pos = 0; st.trail = [0]; st.moves = 0; st.won = false;
    save();
  }

  /* ---------- Déplacements ---------- */
  function moveTo(np) {
    const t = st.trail;
    if (t.length > 1 && t[t.length - 2] === np) t.pop(); else t.push(np);
    st.pos = np;
    st.moves++;
    const justWon = !st.won && np === st.size * st.size - 1;
    if (justWon) st.won = true;
    save();
    draw();
    updateUI();
    if (justWon) {
      burst();
      const w = document.getElementById("maze-win");
      if (w) setTimeout(() => w.scrollIntoView({ behavior: "smooth", block: "nearest" }), 350);
    }
  }

  function step(di) {
    if (st.won) return;
    const n = st.size, c = st.pos % n, r = (st.pos - c) / n, d = DIRS[di];
    if (!(cells[st.pos] & d[2])) return;
    moveTo((r + d[1]) * n + c + d[0]);
  }

  /* Plus court chemin (en suivant les couloirs) de la position actuelle vers "target". */
  function pathTo(target, maxLen) {
    const n = st.size;
    const prev = new Map([[st.pos, -1]]);
    const q = [st.pos];
    for (let i = 0; i < q.length; i++) {
      const cur = q[i];
      if (cur === target) break;
      const c = cur % n, r = (cur - c) / n;
      DIRS.forEach(d => {
        if (cells[cur] & d[2]) {
          const nx = (r + d[1]) * n + c + d[0];
          if (!prev.has(nx)) { prev.set(nx, cur); q.push(nx); }
        }
      });
    }
    if (!prev.has(target)) return null;
    const p = [];
    for (let x = target; x !== -1; x = prev.get(x)) p.push(x);
    p.reverse();
    p.shift();
    return p.length <= maxLen ? p : null;
  }

  function pointerCell(e, cv) {
    const rect = cv.getBoundingClientRect();
    const size = rect.width, pad = 8, n = st.size;
    const cs = (size - pad * 2) / n;
    const x = (e.clientX - rect.left) - pad, y = (e.clientY - rect.top) - pad;
    const c = Math.floor(x / cs), r = Math.floor(y / cs);
    if (c < 0 || c >= n || r < 0 || r >= n) return -1;
    return r * n + c;
  }

  function onPointer(e) {
    if (st.won) return;
    const cv = e.currentTarget;
    const target = pointerCell(e, cv);
    if (target < 0 || target === st.pos) return;
    const p = pathTo(target, 3);          // on suit les couloirs, jamais à travers un mur
    if (p) p.forEach(cell => { if (!st.won) moveTo(cell); });
  }

  /* ---------- Dessin ---------- */
  function draw() {
    const cv = document.getElementById("maze-canvas");
    if (!cv || !cells) return;
    const holder = cv.parentElement;
    const size = Math.max(200, Math.min(holder.clientWidth || 360, 460));
    const dpr = window.devicePixelRatio || 1;
    cv.style.width = size + "px";
    cv.style.height = size + "px";
    cv.width = Math.round(size * dpr);
    cv.height = Math.round(size * dpr);
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);

    const n = st.size, pad = 8, cs = (size - pad * 2) / n;
    const cx = i => pad + (i % n) * cs + cs / 2;
    const cy = i => pad + Math.floor(i / n) * cs + cs / 2;

    // case d'arrivée en surbrillance
    const end = n * n - 1;
    ctx.fillStyle = "#f6e7bf";
    ctx.fillRect(pad + (n - 1) * cs, pad + (n - 1) * cs, cs, cs);

    // fil d'Ariane
    if (st.trail.length > 1) {
      ctx.strokeStyle = "rgba(165,43,64,.35)";
      ctx.lineWidth = cs * 0.32;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.beginPath();
      st.trail.forEach((i, k) => k ? ctx.lineTo(cx(i), cy(i)) : ctx.moveTo(cx(i), cy(i)));
      ctx.stroke();
    }

    // murs
    ctx.strokeStyle = "#392b28";
    ctx.lineWidth = Math.max(2, cs * 0.09);
    ctx.lineCap = "round";
    ctx.beginPath();
    for (let i = 0; i < n * n; i++) {
      const c = i % n, r = (i - c) / n;
      const x = pad + c * cs, y = pad + r * cs;
      if (!(cells[i] & NB)) { ctx.moveTo(x, y); ctx.lineTo(x + cs, y); }
      if (!(cells[i] & WB)) { ctx.moveTo(x, y); ctx.lineTo(x, y + cs); }
      if (c === n - 1) { ctx.moveTo(x + cs, y); ctx.lineTo(x + cs, y + cs); }
      if (r === n - 1) { ctx.moveTo(x, y + cs); ctx.lineTo(x + cs, y + cs); }
    }
    ctx.stroke();

    // destination puis cœur
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = Math.round(cs * 0.62) + "px " + EMOJI_FONT;
    ctx.fillText(MAZE_END_EMOJI, cx(end), cy(end) + cs * 0.03);
    if (st.won) {
      ctx.font = Math.round(cs * 0.4) + "px " + EMOJI_FONT;
      ctx.fillText(MAZE_START_EMOJI, cx(end) + cs * 0.28, cy(end) - cs * 0.3);
    } else {
      ctx.font = Math.round(cs * 0.62) + "px " + EMOJI_FONT;
      ctx.fillText(MAZE_START_EMOJI, cx(st.pos), cy(st.pos) + cs * 0.03);
    }
  }

  /* ---------- Interface ---------- */
  function updateUI() {
    const status = document.getElementById("maze-status");
    const win = document.getElementById("maze-win");
    if (!status || !win) return;
    status.textContent = st.won
      ? "Arrivé en " + st.moves + " pas ! 🎉"
      : (st.moves ? "Pas : " + st.moves : "Fais glisser le cœur ou utilise les flèches");
    win.style.display = st.won ? "block" : "none";
  }

  function burst() {
    for (let i = 0; i < 16; i++) {
      const h = qEl("span", "maze-heart", i % 3 ? "❤️" : "✨");
      h.style.left = Math.round(Math.random() * 92 + 2) + "vw";
      h.style.fontSize = Math.round(18 + Math.random() * 22) + "px";
      h.style.animationDelay = (Math.random() * 0.8).toFixed(2) + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 3800);
    }
  }

  function mButton(cls, text, fn, label) {
    const b = qEl("button", cls, text);
    b.type = "button";
    if (label) b.setAttribute("aria-label", label);
    b.addEventListener("click", fn);
    return b;
  }

  function render() {
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    body.appendChild(qEl("p", "game-intro", "Guide le cœur jusqu'à sa destination. Fais-le glisser du doigt, ou utilise les flèches. ❤️"));

    const levels = qEl("div", "maze-levels");
    Object.keys(SIZES).forEach(k => {
      levels.appendChild(mButton("maze-pill" + (st.size === +k ? " on" : ""), SIZES[k], () => { newMaze(+k); render(); }));
    });
    body.appendChild(levels);

    const status = qEl("p", "maze-status", "");
    status.id = "maze-status";
    body.appendChild(status);

    const wrap = qEl("div", "maze-wrap");
    const cv = document.createElement("canvas");
    cv.id = "maze-canvas";
    cv.setAttribute("aria-label", "Labyrinthe : guide le cœur jusqu'à la destination");
    cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); onPointer(e); });
    cv.addEventListener("pointermove", e => { if (e.buttons || e.pointerType === "touch") onPointer(e); });
    wrap.appendChild(cv);
    body.appendChild(wrap);

    const pad = qEl("div", "maze-pad");
    [["up", "↑", 0, "Haut"], ["left", "←", 3, "Gauche"], ["down", "↓", 2, "Bas"], ["right", "→", 1, "Droite"]].forEach(([cls, sym, di, label]) => {
      pad.appendChild(mButton("maze-key " + cls, sym, () => step(di), label));
    });
    body.appendChild(pad);

    const win = qEl("div", "victory-message", MAZE_WIN_MESSAGE);
    win.id = "maze-win";
    win.style.whiteSpace = "pre-line";
    win.style.marginTop = "12px";
    body.appendChild(win);

    const actions = qEl("div", "quiz-actions");
    actions.appendChild(mButton("link-btn", "Recommencer", () => { restart(); draw(); updateUI(); }));
    actions.appendChild(mButton("link-btn", "Nouveau labyrinthe", () => { newMaze(); render(); }));
    body.appendChild(actions);

    updateUI();
    draw();
  }

  document.addEventListener("keydown", (e) => {
    const cv = document.getElementById("maze-canvas");
    if (!cv || !document.getElementById("modal").classList.contains("show")) return;
    const map = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3, w: 0, d: 1, s: 2, a: 3 };
    if (!(e.key in map)) return;
    e.preventDefault();
    step(map[e.key]);
  });
  window.addEventListener("resize", draw);

  window.showMaze = function () {
    if (!valid()) newMaze(SIZES[st.size] ? st.size : 11); else build();
    render();
  };
})();

/* =====================================================
   PHOTO MYSTÈRE ❤️ (ouvert par la case 8)
   ✏️ ZONE À PERSONNALISER : tes 6 photos, les réponses et les indices.

   - image     : chemin de la photo (mets les fichiers à côté de ce fichier .html)
   - answers   : réponses acceptées. Accents, majuscules, ponctuation et petites
                 fautes de frappe sont tolérés. Ajoute autant de variantes que tu veux.
   - hint      : indice facultatif ("" = pas de bouton d'indice pour cette photo)
   - souvenir  : petite phrase affichée sous la photo et dans le récapitulatif final
                 ("" = on affiche la première réponse)

   Réponses actuelles : 1 Plopsaland, 2 plage, 3 cinéma, 4 bisou, 5 karaoké, 6 plage.
===================================================== */
const CFG_PM = CFG_ROOT.case8_photoMystere || {};
const PHOTO_MYSTERE = CFG_PM.photos || [];
const PM_SUCCESS = CFG_PM.messagesSucces || ["Bravo mon amour ! 💕"];
const PM_WRONG = CFG_PM.messagesErreur || ["Hmm, pas tout à fait… 💕"];
const PM_FINAL_MESSAGE = CFG_PM.messageFinal || "Je t'aime ❤️";
const PM_EMBEDDED = {};

(function () {
  const KEY = "advent-photo-mystere-v1";
  const N = PHOTO_MYSTERE.length;
  const TILES = 12;                         // 3 colonnes x 4 lignes
  let ps = Object.assign({ view: "welcome", round: 0, rounds: [] }, load(KEY, {}));
  let lastWrong = -1;

  function save() { store(KEY, ps); }
  function freshRounds() { return PHOTO_MYSTERE.map(() => ({ open: [], done: false, gaveUp: false, hearts: 0, hint: false })); }
  function reset() { ps = { view: "welcome", round: 0, rounds: freshRounds() }; save(); }
  function valid() {
    return Array.isArray(ps.rounds) && ps.rounds.length === N && ["welcome", "play", "final"].includes(ps.view) &&
      ps.round >= 0 && ps.round < N && ps.rounds.every(r => r && Array.isArray(r.open));
  }
  function started() { return ps.rounds.some(r => r.open.length || r.done); }
  function heartsFor(opened) { return opened <= 4 ? 3 : opened <= 8 ? 2 : 1; }
  function heartStr(n) { return "❤️".repeat(n) + "🤍".repeat(3 - n); }
  function srcOf(cfg) { return PM_EMBEDDED[cfg.image] || cfg.image; }
  function displayName(cfg) { return cfg.souvenir || cfg.answers[0]; }

  /* ---------- Vérification des réponses (souple) ---------- */
  function norm(s) {
    return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .replace(/\b(le|la|les|l|un|une|des|du|de|d|au|aux|a|en|et)\b/g, " ")
      .replace(/\s+/g, " ").trim();
  }
  function lev(a, b) {
    const m = a.length, n = b.length;
    let prev = Array.from({ length: n + 1 }, (_, j) => j);
    for (let i = 1; i <= m; i++) {
      const cur = [i];
      for (let j = 1; j <= n; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[n];
  }
  function isCorrect(input, answers) {
    const a = norm(input);
    if (!a) return false;
    return answers.some(ans => {
      const v = norm(ans);
      if (!v) return false;
      if (a === v) return true;
      if (v.length >= 3 && (" " + a + " ").includes(" " + v + " ")) return true;
      const tol = v.length >= 8 ? 2 : v.length >= 5 ? 1 : 0;
      return tol > 0 && lev(a, v) <= tol;
    });
  }

  /* ---------- Petits utilitaires d'affichage ---------- */
  function shell() {
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    const pm = qEl("div", "pm");
    const deco = qEl("div", "pm-deco");
    [["♥", 6, 5, 20, 0], ["✦", 88, 8, 16, 1.5], ["♥", 92, 38, 14, 3], ["✧", 4, 45, 18, 2], ["♥", 8, 82, 16, 4], ["✦", 90, 88, 20, 1], ["✧", 48, 96, 14, 2.5]]
      .forEach(([s, x, y, size, delay]) => {
        const sp = qEl("span", "", s);
        sp.style.left = x + "%"; sp.style.top = y + "%";
        sp.style.fontSize = size + "px"; sp.style.animationDelay = delay + "s";
        deco.appendChild(sp);
      });
    pm.appendChild(deco);
    const inner = qEl("div", "pm-inner");
    pm.appendChild(inner);
    body.appendChild(pm);
    document.getElementById("modal-content").scrollTop = 0;
    return inner;
  }
  function btn(cls, text, fn) {
    const b = qEl("button", cls, text);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  }
  function floatHearts(symbols, count) {
    for (let i = 0; i < count; i++) {
      const h = qEl("span", "pm-float", symbols[i % symbols.length]);
      h.style.left = Math.round(Math.random() * 92 + 2) + "vw";
      h.style.fontSize = Math.round(18 + Math.random() * 20) + "px";
      h.style.animationDelay = (Math.random() * 0.7).toFixed(2) + "s";
      document.body.appendChild(h);
      setTimeout(() => h.remove(), 4000);
    }
  }
  function loadImage(src) { const im = new Image(); im.src = src; }

  /* ---------- Page d'accueil ---------- */
  function viewWelcome() {
    const root = shell();
    root.appendChild(qEl("p", "pm-kicker", "Un petit jeu rien que pour toi"));
    const prev = qEl("div", "pm-preview");
    for (let i = 0; i < TILES; i++) {
      const s = qEl("span", [1, 5, 6].includes(i) ? "on" : "", [1, 5, 6].includes(i) ? "" : (i % 2 ? "✦" : "♥"));
      prev.appendChild(s);
    }
    root.appendChild(prev);
    root.appendChild(qEl("p", "pm-lead", "Six photos de nous deux se cachent derrière une grille de 12 cases. Saurez-tu retrouver le souvenir avant qu'elles soient toutes dévoilées ?"));

    const steps = qEl("ul", "pm-steps");
    [["1", "Clique sur les cases pour dévoiler la photo petit à petit."],
     ["2", "Tente ta réponse quand tu veux : moins tu ouvres de cases, plus tu gagnes de cœurs."],
     ["3", "Trouve les 6 photos pour découvrir ta surprise finale. ❤️"]].forEach(([n, t]) => {
      const li = document.createElement("li");
      li.appendChild(qEl("span", "", n));
      li.appendChild(qEl("span", "", t));
      steps.appendChild(li);
    });
    root.appendChild(steps);

    const resume = started();
    root.appendChild(btn("pm-btn", resume ? "Reprendre ❤️" : "Commencer", () => {
      ps.view = ps.rounds.every(r => r.done) ? "final" : "play";
      if (ps.view === "play") ps.round = Math.max(0, ps.rounds.findIndex(r => !r.done));
      save();
      render();
    }));
    if (resume) {
      const row = qEl("div", "pm-actions");
      row.appendChild(btn("pm-link", "Recommencer depuis le début", () => { reset(); render(); }));
      root.appendChild(row);
    }
    loadImage(srcOf(PHOTO_MYSTERE[0]));
  }

  /* ---------- Une manche ---------- */
  function viewRound() {
    const i = ps.round, cfg = PHOTO_MYSTERE[i], r = ps.rounds[i];
    const root = shell();

    const top = qEl("div", "pm-top");
    const dots = qEl("div", "pm-dots");
    for (let k = 0; k < N; k++) dots.appendChild(qEl("span", "pm-dot" + (ps.rounds[k].done ? " done" : "") + (k === i ? " now" : ""), "♥"));
    top.appendChild(dots);
    top.appendChild(qEl("div", "pm-round", "Photo " + (i + 1) + " sur " + N));
    root.appendChild(top);

    // photo + grille de 12 cases
    const frame = qEl("div", "pm-frame");
    const stage = qEl("div", "pm-stage");
    const img = document.createElement("img");
    img.className = "pm-img";
    img.alt = "";
    img.draggable = false;
    img.addEventListener("load", () => frame.style.setProperty("--ar", (img.naturalWidth / img.naturalHeight).toFixed(4)));
    img.addEventListener("error", () => stage.classList.add("broken"));
    img.src = srcOf(cfg);
    stage.appendChild(img);

    const grid = qEl("div", "pm-grid");
    const tiles = [];
    for (let t = 0; t < TILES; t++) {
      const col = t % 3, row = Math.floor(t / 3);
      const tile = qEl("button", "pm-tile" + ((col + row) % 2 ? " alt" : ""), (col + row) % 2 ? "✦" : "♥");
      tile.type = "button";
      tile.setAttribute("aria-label", "Dévoiler la case " + (t + 1));
      if (r.done || r.open.includes(t)) tile.classList.add("open", "instant");
      tile.addEventListener("click", () => openTile(t));
      tiles.push(tile);
      grid.appendChild(tile);
    }
    stage.appendChild(grid);
    stage.appendChild(qEl("div", "pm-broken", "Photo introuvable : « " + cfg.image + " ». Place-la dans le même dossier que le fichier .html."));
    frame.appendChild(stage);
    root.appendChild(frame);

    const caption = qEl("p", "pm-caption", "");
    caption.style.display = "none";
    root.appendChild(caption);

    const status = qEl("p", "pm-status", "");
    root.appendChild(status);

    // champ de réponse
    const form = qEl("form", "pm-form");
    form.autocomplete = "off";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "pm-input";
    input.placeholder = "Ta réponse…";
    input.setAttribute("aria-label", "Ta réponse");
    input.autocomplete = "off";
    input.autocapitalize = "none";
    input.spellcheck = false;
    input.enterKeyHint = "send";
    const submit = qEl("button", "pm-btn", "Valider ma réponse");
    submit.type = "submit";
    form.appendChild(input);
    form.appendChild(submit);
    root.appendChild(form);

    const feedback = qEl("p", "pm-feedback", "");
    feedback.setAttribute("aria-live", "polite");
    root.appendChild(feedback);

    const hintBox = qEl("p", "pm-hint", cfg.hint || "");
    hintBox.style.display = "none";
    const actions = qEl("div", "pm-actions");
    if (cfg.hint) {
      const hb = btn("pm-link", "💡 Un petit indice ?", () => { r.hint = true; save(); hintBox.style.display = "block"; hb.style.display = "none"; });
      actions.appendChild(hb);
      if (r.hint) { hintBox.style.display = "block"; hb.style.display = "none"; }
    }
    const giveUp = btn("pm-link", "Je donne ma langue au chat 🐱", () => finish(false));
    actions.appendChild(giveUp);
    root.appendChild(hintBox);
    root.appendChild(actions);

    const nextRow = qEl("div", "pm-actions");
    root.appendChild(nextRow);

    function updateStatus() {
      if (r.done) { status.textContent = ""; return; }
      status.textContent = r.open.length === 0
        ? "Clique sur une case pour commencer à dévoiler la photo ✨"
        : "Cases dévoilées : " + r.open.length + " / " + TILES;
    }

    function openTile(t) {
      if (r.done || r.open.includes(t)) return;
      r.open.push(t);
      save();
      tiles[t].classList.add("open");
      updateStatus();
    }

    function lock() {
      input.disabled = true;
      submit.disabled = true;
      giveUp.style.display = "none";
      actions.querySelectorAll("button").forEach(b => { b.style.display = "none"; });
      hintBox.style.display = "none";
      tiles.forEach((tile, t) => {
        if (!tile.classList.contains("open")) {
          tile.style.setProperty("--d", (Math.random() * 0.45).toFixed(2) + "s");
          tile.classList.add("open");
        }
      });
      img.alt = displayName(cfg);
      caption.textContent = displayName(cfg);
      caption.style.display = "block";
      status.textContent = "";
      const last = i === N - 1;
      nextRow.appendChild(btn("pm-btn", last ? "Découvrir nos souvenirs ✨" : "Photo suivante ❤️", () => {
        if (last) { ps.view = "final"; } else { ps.round = i + 1; }
        save();
        render();
        if (last) floatHearts(["❤️", "✨", "💕"], 22);
      }));
    }

    function finish(won) {
      if (r.done) return;
      r.done = true;
      r.gaveUp = !won;
      r.hearts = won ? heartsFor(r.open.length) : 0;
      save();
      lock();
      feedback.className = "pm-feedback good";
      if (won) {
        feedback.textContent = PM_SUCCESS[i % PM_SUCCESS.length];
        const hs = qEl("span", "pm-win-hearts", heartStr(r.hearts));
        feedback.appendChild(hs);
        floatHearts(["❤️", "💕", "✨"], 12);
      } else {
        feedback.textContent = "Pas de souci mon cœur, c'était : " + displayName(cfg) + " 💕";
      }
      dots.children[i].classList.add("done");
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (r.done) return;
      const val = input.value.trim();
      if (!val) {
        feedback.className = "pm-feedback bad";
        feedback.textContent = "Écris ta réponse avant de valider 😉";
        input.focus();
        return;
      }
      if (isCorrect(val, cfg.answers)) {
        finish(true);
      } else {
        let k;
        do { k = Math.floor(Math.random() * PM_WRONG.length); } while (PM_WRONG.length > 1 && k === lastWrong);
        lastWrong = k;
        feedback.className = "pm-feedback bad";
        feedback.textContent = PM_WRONG[k];
        input.classList.remove("shake");
        void input.offsetWidth;
        input.classList.add("shake");
        input.select();
      }
    });

    updateStatus();
    if (r.done) {
      lock();
      feedback.className = "pm-feedback good";
      feedback.textContent = r.gaveUp ? "C'était : " + displayName(cfg) + " 💕" : PM_SUCCESS[i % PM_SUCCESS.length];
      if (!r.gaveUp) feedback.appendChild(qEl("span", "pm-win-hearts", heartStr(r.hearts)));
    }
    if (i + 1 < N) loadImage(srcOf(PHOTO_MYSTERE[i + 1]));
  }

  /* ---------- Page finale ---------- */
  function viewFinal() {
    const root = shell();
    root.appendChild(qEl("p", "pm-kicker", "Photos mystères terminées"));
    root.appendChild(qEl("div", "pm-final-title", "Nos " + N + " souvenirs ❤️"));
    const msg = qEl("p", "pm-final-msg", PM_FINAL_MESSAGE);
    msg.style.whiteSpace = "pre-line";
    root.appendChild(msg);

    const recap = qEl("div", "pm-recap");
    let total = 0;
    PHOTO_MYSTERE.forEach((cfg, i) => {
      const r = ps.rounds[i];
      total += r.hearts || 0;
      const card = qEl("div", "pm-card");
      const im = document.createElement("img");
      im.src = srcOf(cfg);
      im.alt = displayName(cfg);
      im.loading = "lazy";
      card.appendChild(im);
      card.appendChild(qEl("b", "", displayName(cfg)));
      card.appendChild(qEl("small", "", heartStr(r.hearts || 0)));
      recap.appendChild(card);
    });
    root.appendChild(recap);
    root.appendChild(qEl("p", "pm-total", "Cœurs gagnés : " + total + " / " + (N * 3) + " 💕"));

    const row = qEl("div", "pm-actions");
    row.appendChild(btn("pm-btn soft", "Rejouer 🔁", () => { reset(); render(); }));
    root.appendChild(row);
  }

  function render() {
    if (ps.view === "play") viewRound();
    else if (ps.view === "final") viewFinal();
    else viewWelcome();
  }

  window.showPhotoMystere = function () {
    if (!valid()) reset();
    if (ps.view === "play" && ps.rounds[ps.round].done && ps.rounds.every(r => r.done)) ps.view = "final";
    render();
  };
})();

/* =====================================================
   CASE 9 : À LA RECHERCHE DE NOTRE TRÉSOR ❤️
   Chasse au trésor en 5 étapes, une énigme différente à chaque fois.
===================================================== */
(function () {
  "use strict";

  /* ---- À PERSONNALISER ---- */
  const CFG = Object.assign({
    mois: "quatre",
    surprise: {
      titre: "Ta surprise",
      texte: "Ta surprise arrive très bientôt…",
      image: "",
      alt: ""
    }
  }, CFG_ROOT.case9_tresor || {});
  const KEY = "tresor-progress";

  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  let run = 0, root, ts;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]/g, "");
  const shake = e => { e.classList.remove("tr-shake"); void e.offsetWidth; e.classList.add("tr-shake"); };
  const toTop = () => { const m = document.getElementById("modal-content"); if (m) m.scrollTop = 0; };

  /* ---------- Effets ---------- */
  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A"];
    for (let i = 0; i < n; i++) {
      const p = h("span", "tr-spark", i % 3 === 0 ? STAR : HEART);
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 60 + Math.random() * 120;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 40}px)) scale(${0.6 + Math.random() * 0.8}) rotate(${(Math.random() - 0.5) * 90}deg)`, opacity: 0 }
      ], { duration: 900 + Math.random() * 500, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  function fly(from, slot, done) {
    const to = slot.getBoundingClientRect();
    const f = h("div", "tr-fly", HEART);
    document.body.appendChild(f);
    const x0 = from.left + from.width / 2 - 20, y0 = from.top + from.height / 2 - 20;
    f.style.left = x0 + "px"; f.style.top = y0 + "px";
    const dx = to.left + to.width / 2 - 20 - x0, dy = to.top + to.height / 2 - 20 - y0;
    f.animate([
      { transform: "translate(0,0) scale(.4)", opacity: 0 },
      { transform: "translate(0,-30px) scale(1.5)", opacity: 1, offset: 0.3 },
      { transform: `translate(${dx}px,${dy}px) scale(.6)`, opacity: 1 }
    ], { duration: 900, easing: "cubic-bezier(.5,0,.3,1)" }).onfinish = () => { f.remove(); done(); };
  }

  function rain(ms) {
    if (reduce) return;
    const c = h("canvas", "tr-fx");
    c.setAttribute("aria-hidden", "true");
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = (c.width = innerWidth * dpr), H = (c.height = innerHeight * dpr);
    const path = new Path2D(HEART_D);
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D9A58F", "#EDB4BB"];
    const items = [], end = performance.now() + ms;
    function frame(t) {
      ctx.clearRect(0, 0, W, H);
      if (t < end && Math.random() < 0.5) {
        items.push({ x: Math.random() * W, y: -30 * dpr, s: (0.5 + Math.random() * 1.1) * dpr, vy: (1.2 + Math.random() * 2) * dpr, vx: (Math.random() - 0.5) * dpr, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 0.05, c: cols[Math.floor(Math.random() * cols.length)], sw: Math.random() * 6.28 });
      }
      for (let i = items.length - 1; i >= 0; i--) {
        const p = items[i];
        p.y += p.vy; p.sw += 0.03; p.x += p.vx + Math.sin(p.sw) * 0.6 * dpr; p.r += p.vr;
        if (p.y > H + 40 * dpr) { items.splice(i, 1); continue; }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.scale(p.s, p.s); ctx.translate(-12, -12);
        ctx.fillStyle = p.c; ctx.globalAlpha = 0.85; ctx.fill(path); ctx.restore();
      }
      if (t < end || items.length) requestAnimationFrame(frame); else c.remove();
    }
    requestAnimationFrame(frame);
  }

  /* ---------- Illustrations ---------- */
  const ICE = `<svg viewBox="0 0 120 90" class="tr-il" aria-hidden="true"><path d="M38 14h22v30l26 6c8 2 12 8 12 14v6H34z" fill="#FBE4E7"/><path d="M48 24h12M48 32h12M48 40h12"/><path d="M26 76h72M42 70v6M86 70v6"/><path d="M18 18v14M11 25h14M13 20l10 10M23 20l-10 10"/><path d="M104 12v8M100 16h8"/></svg>`;
  const BEACH = `<svg viewBox="0 0 120 90" class="tr-il" aria-hidden="true"><circle cx="88" cy="24" r="11" fill="#FBE4E7"/><path d="M88 6v4M88 38v4M70 24h4M102 24h4M75 11l3 3M98 34l3 3M101 11l-3 3M78 34l-3 3"/><path d="M30 80V46"/><path d="M16 46q14-18 28 0z" fill="#FBE4E7"/><path d="M6 60q13-10 26 0t26 0t26 0t26 0"/><path d="M6 71q13-10 26 0t26 0t26 0t26 0"/><path d="M4 83h112"/></svg>`;
  const WHEEL = `<svg viewBox="0 0 120 90" class="tr-il" aria-hidden="true"><circle cx="60" cy="36" r="24"/><circle cx="60" cy="36" r="3" fill="#B5313F"/><path d="M36 36h48M60 12v48M43 19l34 34M77 19L43 53"/><g fill="#FBE4E7"><circle cx="36" cy="36" r="3.2"/><circle cx="84" cy="36" r="3.2"/><circle cx="60" cy="12" r="3.2"/><circle cx="60" cy="60" r="3.2"/><circle cx="43" cy="19" r="3.2"/><circle cx="77" cy="53" r="3.2"/><circle cx="77" cy="19" r="3.2"/><circle cx="43" cy="53" r="3.2"/></g><path d="M60 36L42 82M60 36L78 82M32 82h56"/></svg>`;
  const CHEST = `<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="10" y="45" width="100" height="50" rx="8" fill="#B5313F"/><path d="M10 45C10 12 110 12 110 45z" fill="#8E2230"/><rect x="52" y="45" width="16" height="50" fill="#F4C6CC"/><circle cx="60" cy="58" r="6" fill="#D9A58F"/><path d="M60 80c-1-1-9-6-9-12 0-4 2.500-5.500 5-5.500 2 0 3.400 1.200 4 2.500.600-1.300 2-2.500 4-2.500 2.500 0 5 1.500 5 5.500 0 6-8 11-9 12z" fill="#FFFCF9" transform="translate(0,2)"/><path d="M18 30v8M14 34h8M100 24v8M96 28h8" stroke="#D6B46A" stroke-width="2.500" stroke-linecap="round"/></svg>`;

  const STEPS = [];

  /* ---------- Étape 1 : lettres à remettre dans l'ordre ---------- */
  STEPS.push({
    kicker: "Étape 1 · Notre rencontre",
    title: "Où tout a commencé",
    prompt: "Deux personnes qui ne se connaissaient pas, un écran, et un petit coup de cœur. Remets les lettres dans l'ordre pour retrouver où nous nous sommes rencontrés.",
    hints: ["C'est un endroit en ligne, fait pour que des inconnus se rencontrent.", "Le premier mot est « SITE » et le dernier commence par « RENC »."],
    needsCheck: true,
    memory: { titre: "Le début de l'histoire", texte: "Tout a commencé sur un site de rencontre. Deux inconnus, un écran, et le début de notre histoire." },
    build(area, ctl) {
      const words = ["SITE", "DE", "RENCONTRE"];
      const letters = "NECOTRSEIDNREET".split("");
      const slots = new Array(letters.length).fill(null);
      const used = new Array(letters.length).fill(false);
      const slotWrap = h("div", "tr-slots"), slotEls = [], tileEls = [];
      let k = 0;
      words.forEach(w => {
        const g = h("div", "tr-group");
        for (let i = 0; i < w.length; i++) {
          const pos = k++;
          const b = h("button", "tr-slot"); b.type = "button";
          b.addEventListener("click", () => free(pos));
          slotEls.push(b); g.appendChild(b);
        }
        slotWrap.appendChild(g);
      });
      const tiles = h("div", "tr-tiles");
      letters.forEach((ch, i) => {
        const b = h("button", "tr-tile", ch); b.type = "button";
        b.addEventListener("click", () => place(i));
        tileEls.push(b); tiles.appendChild(b);
      });
      area.append(slotWrap, tiles);
      function paint() {
        slotEls.forEach((b, p) => {
          const t = slots[p];
          b.textContent = t == null ? "" : letters[t];
          b.classList.toggle("filled", t != null);
          b.setAttribute("aria-label", t == null ? "Case vide" : "Lettre " + letters[t] + ", toucher pour retirer");
        });
        tileEls.forEach((b, i) => { b.disabled = used[i]; });
      }
      function place(i) { if (used[i]) return; const p = slots.indexOf(null); if (p < 0) return; slots[p] = i; used[i] = true; ctl.clear(); paint(); }
      function free(p) { const t = slots[p]; if (t == null) return; slots[p] = null; used[t] = false; ctl.clear(); paint(); }
      paint();
      return {
        check() {
          if (slots.includes(null)) { ctl.say("Il manque encore quelques lettres, continue !"); return null; }
          let pos = 0;
          const got = words.map(w => { const part = slots.slice(pos, pos + w.length).map(t => letters[t]).join(""); pos += w.length; return part; });
          return got.join("|") === words.join("|");
        },
        reset() { slots.fill(null); used.fill(false); paint(); }
      };
    }
  });

  /* ---------- Étape 2 : indices en conversation ---------- */
  STEPS.push({
    kicker: "Étape 2 · Nos premiers échanges",
    title: "La suite en messages",
    prompt: "Après notre rencontre, on a continué à se parler ailleurs. Lis les messages ci-dessous, puis écris le nom de l'application.",
    hints: ["Son nom a 9 lettres.", "Elle commence par « Insta »…"],
    needsCheck: true,
    memory: { titre: "Les messages continuent", texte: "Après le site de rencontre, nous avons continué à discuter sur Instagram. Les messages se sont enchaînés." },
    build(area, ctl) {
      area.innerHTML = `
        <div class="tr-chat" aria-label="Indices sous forme de conversation">
          <div class="tr-chat-head">Messages</div>
          <div class="tr-bubble l" style="--d:.1s">On s'est d'abord trouvés sur un site de rencontre…</div>
          <div class="tr-bubble r" style="--d:.7s">Puis on a continué à se parler ailleurs.</div>
          <div class="tr-bubble l" style="--d:1.3s">Là où l'on partage des photos, des stories et des messages privés.</div>
          <div class="tr-bubble r" style="--d:1.9s">Elle s'appelle comment, cette appli ?<span class="tr-dots"><i></i><i></i><i></i></span></div>
        </div>
        <div class="tr-cues">
          <span><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="3"/><circle cx="12" cy="13.5" r="3.5"/><path d="M8.5 7l1.2-2h4.6l1.2 2"/></svg>Photos</span>
          <span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" stroke-dasharray="3 3"/><path d="M12 8v8M8 12h8"/></svg>Stories</span>
          <span><svg viewBox="0 0 24 24"><path d="M4 5h16v11H9l-5 4z"/></svg>Messages</span>
        </div>
        <label class="tr-sr" for="tr-ans" style="position:absolute;left:-9999px">Nom de l'application</label>
        <input class="tr-field" id="tr-ans" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Écris le nom de l'appli">`;
      const input = area.querySelector("#tr-ans");
      input.addEventListener("keydown", e => { if (e.key === "Enter") ctl.submit(); });
      input.addEventListener("input", () => ctl.clear());
      return {
        check() {
          const v = norm(input.value);
          if (!v) { ctl.say("Écris ta réponse dans la case ci-dessus."); return null; }
          return ["instagram", "insta", "ig"].includes(v);
        },
        reset() { input.value = ""; input.focus(); }
      };
    }
  });

  /* ---------- Étape 3 : cadenas à trois molettes ---------- */
  STEPS.push({
    kicker: "Étape 3 · Avant notre première rencontre",
    title: "Le cadenas du temps",
    prompt: "Avant de nous voir en vrai, il s'est passé un certain temps. Règle les trois molettes du cadenas grâce aux indices.",
    hints: ["Pour les deux premiers chiffres, pense à tout ce qui n'était pas encore arrivé.", "Le dernier chiffre est plus grand que 3 et plus petit que 5."],
    needsCheck: true,
    checkLabel: "Ouvrir",
    delay: 900,
    memory: { titre: "Avant de se rencontrer", texte: "Pendant {mois} mois, nous avons discuté avant de nous rencontrer en vrai. Tout ce temps à apprendre à nous connaître à travers un écran." },
    build(area, ctl) {
      const start = [3, 7, 1], target = [0, 0, 4];
      let vals = start.slice();
      area.innerHTML = `
        <dl class="tr-clues">
          <div><dt>1er chiffre</dt><dd>Combien de fois s'était-on déjà vus en vrai ?</dd></div>
          <div><dt>2e chiffre</dt><dd>Combien de fois s'était-on déjà embrassés ?</dd></div>
          <div><dt>3e chiffre</dt><dd>Combien de mois a-t-on discuté avant de se rencontrer ?</dd></div>
        </dl>
        <div class="tr-lock" id="tr-lock"><div class="tr-shackle"></div><div class="tr-lockbody"><div class="tr-wheels" id="tr-wheels"></div></div></div>`;
      const lock = area.querySelector("#tr-lock"), wheels = area.querySelector("#tr-wheels");
      const up = `<svg viewBox="0 0 24 24"><path d="M6 15l6-6 6 6"/></svg>`, down = `<svg viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>`;
      const digits = [];
      vals.forEach((_, i) => {
        const w = h("div", "tr-wheel");
        const bu = h("button", "tr-wbtn", up), bd = h("button", "tr-wbtn", down), d = h("div", "tr-digit");
        bu.type = bd.type = "button";
        bu.setAttribute("aria-label", "Augmenter le chiffre " + (i + 1));
        bd.setAttribute("aria-label", "Diminuer le chiffre " + (i + 1));
        bu.addEventListener("click", () => { vals[i] = (vals[i] + 1) % 10; ctl.clear(); paint(); });
        bd.addEventListener("click", () => { vals[i] = (vals[i] + 9) % 10; ctl.clear(); paint(); });
        w.append(bu, d, bd); wheels.appendChild(w); digits.push(d);
      });
      function paint() { digits.forEach((d, i) => { d.textContent = vals[i]; }); }
      paint();
      return {
        check() {
          const ok = vals.every((v, i) => v === target[i]);
          if (ok) lock.classList.add("open");
          return ok;
        },
        reset() { vals = start.slice(); lock.classList.remove("open"); paint(); }
      };
    }
  });

  /* ---------- Étape 4 : association illustrations / souvenirs ---------- */
  STEPS.push({
    kicker: "Étape 4 · Notre première journée ensemble",
    title: "Trois souvenirs mélangés",
    prompt: "Les souvenirs de ta première visite se sont mélangés. Touche une image, puis le souvenir qui lui correspond.",
    hints: ["Commence par l'image la plus facile à reconnaître.", "Une patinoire, une plage et un parc d'attractions : trois ambiances très différentes."],
    needsCheck: false,
    memory: { titre: "Ta première visite", texte: "À la fin du mois d'août, tu es venu me rendre visite pour la première fois. La patinoire, la plage de Bray-Dunes, puis Plopsaland : une première journée ensemble qui restera dans nos souvenirs." },
    build(area, ctl) {
      const places = {
        ice: { label: "La patinoire", clue: "Ici, on glisse sur la glace.", svg: ICE },
        beach: { label: "La plage de Bray-Dunes", clue: "Du sable, des vagues et l'air marin.", svg: BEACH },
        park: { label: "Plopsaland", clue: "Des manèges et des sensations fortes.", svg: WHEEL }
      };
      const cardOrder = ["beach", "park", "ice"], labelOrder = ["park", "ice", "beach"];
      let selCard = null, selLabel = null, solved = 0, locked = false;
      const cards = h("div", "tr-cards"), labels = h("div", "tr-labels"), cardEls = {}, chipEls = {};
      cardOrder.forEach(id => {
        const c = h("button", "tr-mcard", places[id].svg + `<span class="tr-clue">${places[id].clue}</span><span class="tr-tag">${places[id].label}</span>`);
        c.type = "button"; c.addEventListener("click", () => pickCard(id));
        cardEls[id] = c; cards.appendChild(c);
      });
      labelOrder.forEach(id => {
        const c = h("button", "tr-chip", places[id].label);
        c.type = "button"; c.addEventListener("click", () => pickLabel(id));
        chipEls[id] = c; labels.appendChild(c);
      });
      area.append(cards, labels);
      function paint() {
        Object.keys(cardEls).forEach(id => cardEls[id].classList.toggle("sel", selCard === id));
        Object.keys(chipEls).forEach(id => chipEls[id].classList.toggle("sel", selLabel === id));
      }
      function pickCard(id) { if (locked || cardEls[id].classList.contains("solved")) return; selCard = selCard === id ? null : id; ctl.clear(); paint(); tryMatch(); }
      function pickLabel(id) { if (locked || chipEls[id].disabled) return; selLabel = selLabel === id ? null : id; ctl.clear(); paint(); tryMatch(); }
      function tryMatch() {
        if (!selCard || !selLabel) return;
        if (selCard === selLabel) {
          cardEls[selCard].classList.add("solved"); cardEls[selCard].classList.remove("sel");
          chipEls[selLabel].disabled = true; chipEls[selLabel].classList.remove("sel");
          selCard = selLabel = null; solved++;
          if (solved === 3) { ctl.say("Les trois souvenirs sont retrouvés !"); ctl.win(600); }
          else ctl.say("Bien vu, un souvenir de retrouvé !");
        } else {
          locked = true; ctl.fail();
          setTimeout(() => { selCard = selLabel = null; locked = false; paint(); }, 600);
        }
        paint();
      }
      return {
        reset() {
          selCard = selLabel = null; solved = 0; locked = false;
          Object.keys(cardEls).forEach(id => { cardEls[id].classList.remove("solved", "sel"); chipEls[id].disabled = false; chipEls[id].classList.remove("sel"); });
        }
      };
    }
  });

  /* ---------- Étape 5 : carte au trésor en quatre temps ---------- */
  STEPS.push({
    kicker: "Étape 5 · Notre premier bisou",
    title: "La carte au trésor",
    prompt: "Dernière étape, la plus belle. Suis la carte de ta deuxième visite jusqu'au lendemain.",
    needsCheck: false,
    memory: { titre: "Notre premier bisou", texte: "Pour ta deuxième visite : le cinéma, puis la plage de Dunkerque, où nous nous sommes embrassés pour la première fois. Et le lendemain, nous sommes officiellement devenus un couple." },
    build(area, ctl) {
      let stage = 0;
      const HINTS = [
        ["Pense à une salle obscure, des fauteuils et un grand écran."],
        ["Ce n'est pas la plage de ta première visite."],
        ["Touche le tas de sable, plusieurs fois de suite."],
        ["J est le jour du premier bisou. Que s'est-il passé juste après ?"]
      ];
      const route = h("ol", "tr-route");
      ["Cinéma", "Plage", "Trésor", "Lendemain"].forEach(t => route.appendChild(h("li", "", `<span class="tr-dot"></span><span>${t}</span>`)));
      const body = h("div");
      area.append(route, body);

      function paintRoute() { [...route.children].forEach((li, i) => { li.classList.toggle("done", i < stage); li.classList.toggle("now", i === stage); }); }
      function render() { paintRoute(); ctl.resetHints(); ctl.clear(); body.innerHTML = ""; [cinema, beach, dig, calendar][stage](); }
      function advance() { stage++; render(); }

      function choices(question, opts, correct, wrong, leaves, onRight) {
        body.appendChild(h("p", "tr-q", question));
        const wrap = h("div", leaves ? "tr-leaves" : "tr-choices");
        opts.forEach((o, i) => {
          const b = h("button", leaves ? "tr-leaf" : "tr-choice", o); b.type = "button";
          b.addEventListener("click", () => {
            if (i === correct) {
              b.classList.add("right");
              [...wrap.children].forEach(x => { x.disabled = true; });
              ctl.say("Exactement, on avance !");
              setTimeout(onRight, 800);
            } else { b.classList.add("wrong"); b.disabled = true; ctl.fail(wrong); }
          });
          wrap.appendChild(b);
        });
        body.appendChild(wrap);
      }

      function cinema() {
        choices("Pour ta deuxième visite, tout a commencé dans une salle obscure, face à un grand écran. Où étions-nous ?",
          ["Au cinéma", "À la patinoire", "À Plopsaland"], 0, "Pas celle-là… pense à ce qu'on a fait pendant ta deuxième visite.", false, advance);
      }
      function beach() {
        choices("Après le film, direction la mer. Quelle plage nous a accueillis ?",
          ["Bray-Dunes", "Dunkerque", "Calais"], 1, "Hmm, pas cette plage… souviens-toi de ce qui s'est passé juste après le cinéma.", false, advance);
      }
      function dig() {
        const NEED = 5; let n = 0;
        body.innerHTML = `<p class="tr-q">Sur cette plage, quelque chose de précieux est enterré. Touche le tas de sable pour creuser.</p>
          <div class="tr-scene"><button type="button" class="tr-mound" aria-label="Creuser le sable"></button><div class="tr-chest" hidden>${CHEST}</div></div>
          <p class="tr-note" aria-live="polite">Encore ${NEED} coups de pelle…</p>`;
        const mound = body.querySelector(".tr-mound"), chest = body.querySelector(".tr-chest"), note = body.querySelector(".tr-note");
        mound.addEventListener("click", () => {
          n++; shake(mound);
          if (n < NEED) {
            mound.style.height = (84 - n * 12) + "px";
            note.textContent = "Encore " + (NEED - n) + " coup" + (NEED - n > 1 ? "s" : "") + " de pelle…";
            return;
          }
          mound.hidden = true; chest.hidden = false;
          const r = chest.getBoundingClientRect();
          burst(r.left + r.width / 2, r.top + r.height / 2, 18);
          note.innerHTML = "<b>Notre premier bisou.</b><br>Le lieu : la plage de Dunkerque.";
          const b = h("button", "tr-btn main", "Continuer la carte"); b.type = "button";
          b.style.marginTop = "6px"; b.addEventListener("click", advance);
          body.appendChild(b);
        });
      }
      function calendar() {
        choices("J est le jour de notre premier bisou. Quand sommes-nous officiellement devenus un couple ?",
          ["<b>J</b><span>Le jour même du premier bisou</span>", "<b>J+1</b><span>Le lendemain du premier bisou</span>", "<b>J+7</b><span>Une semaine plus tard</span>"],
          1, "Pas tout à fait… repense à ce qui s'est passé juste après le bisou.", true, () => ctl.win(300));
      }
      render();
      return { reset() { render(); }, hints() { return HINTS[stage]; } };
    }
  });

  /* ---------- Écrans ---------- */
  function hudEl(cur, done) {
    const w = h("div", "tr-hud");
    w.appendChild(h("div", "tr-count", "Étape " + (cur + 1) + " sur 5"));
    const ol = h("ol", "tr-hearts"); ol.setAttribute("aria-label", "Cœurs collectés");
    for (let i = 0; i < 5; i++) ol.appendChild(h("li", i < done ? "on" : "", HEART));
    w.append(ol, h("div", "tr-bar", `<i style="width:${done * 20}%"></i>`));
    return w;
  }
  function markHud(hud, n) {
    const li = hud.querySelectorAll("li")[n - 1];
    if (li) li.classList.add("on");
    const bar = hud.querySelector(".tr-bar i");
    if (bar) bar.style.width = (n * 20) + "%";
  }

  function viewWelcome() {
    root.innerHTML = "";
    const resume = ts.done > 0 && ts.done < 5;
    root.appendChild(h("div", "tr-env", `<svg viewBox="0 -30 220 190" aria-hidden="true">
      <rect x="20" y="50" width="180" height="100" rx="8" fill="#EBD9C6"/>
      <polygon points="20,50 200,50 110,-14" fill="#F3E6D8"/>
      <g class="tr-envcard"><rect x="40" y="30" width="140" height="100" rx="6" fill="#FFFCF9" stroke="#EBD3CF"/>
      <path d="M110 100c-1-1-14-9-14-19 0-6 4-9 8-9 3 0 5 2 6 4 1-2 3-4 6-4 4 0 8 3 8 9 0 10-13 18-14 19z" fill="#B5313F"/>
      <path d="M70 52h80M82 62h56" stroke="#EBD3CF" stroke-width="3" stroke-linecap="round"/></g>
      <polygon points="20,52 112,108 20,150" fill="#F6D3D6"/><polygon points="200,52 108,108 200,150" fill="#F6D3D6"/>
      <polygon points="20,150 110,96 200,150" fill="#F8DDE0"/><circle cx="110" cy="112" r="11" fill="#B5313F"/>
      <path d="M110 118c-.5-.4-6-4-6-8 0-2.400 1.600-3.600 3.200-3.600 1.200 0 2 .8 2.800 1.600.8-.8 1.600-1.600 2.800-1.600 1.600 0 3.200 1.200 3.200 3.600 0 4-5.500 7.600-6 8z" fill="#fff"/></svg>`));
    root.appendChild(h("p", "tr-text", "Cinq énigmes, cinq souvenirs à retrouver de notre histoire, et un trésor tout au bout du chemin."));
    const go = h("button", "tr-btn main", resume ? "Reprendre" : "Commencer"); go.type = "button";
    go.addEventListener("click", () => { ts.step = resume ? ts.done : 0; viewStep(); });
    root.appendChild(go);
    if (resume) {
      const again = h("div"); const b = h("button", "tr-link", "Tout recommencer depuis le début"); b.type = "button";
      b.addEventListener("click", () => { ts.done = 0; store(KEY, 0); ts.step = 0; viewStep(); });
      again.appendChild(b); root.appendChild(again);
    }
  }

  function viewStep() {
    const id = run, s = STEPS[ts.step];
    let busy = false, inst = null, hintUsed = 0, fails = 0;
    root.innerHTML = "";
    toTop();
    const hud = hudEl(ts.step, ts.done >= ts.step + 1 ? ts.step : ts.done);
    const kick = h("p", "tr-kick"); kick.textContent = s.kicker;
    const title = h("h3", "tr-title"); title.textContent = s.title;
    const prompt = h("p", "tr-text"); prompt.textContent = s.prompt;
    const arena = h("div", "tr-arena");
    const msg = h("p", "tr-msg"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite");
    const hint = h("div", "tr-hint"); hint.hidden = true;
    const bHint = h("button", "tr-btn ghost", "Indice"), bReset = h("button", "tr-btn ghost", "Recommencer"), bCheck = h("button", "tr-btn main", s.checkLabel || "Valider");
    bHint.type = bReset.type = bCheck.type = "button";
    bCheck.hidden = !s.needsCheck;
    const acts = h("div", "tr-acts"); acts.append(bHint, bReset, bCheck);
    root.append(hud, kick, title, prompt, arena, msg, hint, acts);

    const FAILS = ["Pas tout à fait… mais tu es sur la bonne piste.", "Ce n'est pas ça, mais on ne lâche rien. Essaie encore !", "Oups, pas cette fois. Je crois en toi, retente ta chance !", "Presque… respire, regarde bien, et réessaie."];
    const hintList = () => (inst && inst.hints ? inst.hints() : s.hints) || [];
    const hintBtn = () => { const n = hintList().length; bHint.innerHTML = "Indice" + (hintUsed ? ` <span class="tr-badge">${hintUsed}/${n}</span>` : ""); };
    const ctl = {
      say(t) { msg.textContent = t; msg.className = "tr-msg"; },
      clear() { msg.textContent = ""; msg.className = "tr-msg"; },
      fail(m) { msg.textContent = m || FAILS[fails++ % FAILS.length]; msg.className = "tr-msg soft"; shake(arena); },
      win(d) { win(d); },
      submit() { check(); },
      resetHints() { hintUsed = 0; hint.hidden = true; hint.textContent = ""; hintBtn(); }
    };
    function check() {
      if (busy || !inst || !inst.check) return;
      const r = inst.check();
      if (r === true) win(s.delay || 500); else if (r === false) ctl.fail();
    }
    function win(d) {
      if (busy) return;
      busy = true;
      setTimeout(() => {
        if (id !== run) return;
        const from = arena.getBoundingClientRect();
        burst(from.left + from.width / 2, from.top + from.height / 2, 24);
        ts.done = Math.max(ts.done, ts.step + 1); store(KEY, ts.done);
        viewMemory(from);
      }, d || 400);
    }
    bHint.addEventListener("click", () => {
      const l = hintList(); if (!l.length) return;
      hintUsed = Math.min(hintUsed + 1, l.length);
      hint.hidden = false; hint.innerHTML = "<b>Indice " + hintUsed + "</b>"; hint.appendChild(document.createTextNode(l[hintUsed - 1]));
      hintBtn();
    });
    bReset.addEventListener("click", () => { if (busy) return; if (inst && inst.reset) inst.reset(); ctl.clear(); });
    bCheck.addEventListener("click", check);
    hintBtn();
    inst = s.build(arena, ctl);
    hintBtn();
  }

  function viewMemory(from) {
    const id = run, s = STEPS[ts.step];
    root.innerHTML = "";
    toTop();
    const hud = hudEl(ts.step, ts.done - 1);
    const m = h("div", "tr-memory", `<div class="tr-seal">${HEART}</div><p class="tr-kick">Souvenir retrouvé</p>`);
    const t = h("h3", "tr-title"); t.textContent = s.memory.titre;
    const p = h("p", "tr-memtext"); p.textContent = s.memory.texte.replace(/\{mois\}/g, CFG.mois);
    const next = h("button", "tr-btn main", ts.step < STEPS.length - 1 ? "Étape suivante" : "Découvrir le trésor"); next.type = "button";
    next.addEventListener("click", () => { if (ts.step < STEPS.length - 1) { ts.step++; viewStep(); } else viewFinal(true); });
    m.append(t, p, next);
    root.append(hud, m);
    const slot = hud.querySelectorAll("li")[ts.done - 1];
    const finish = () => { if (id === run) markHud(hud, ts.done); };
    if (from && slot && !reduce) fly(from, slot, finish); else finish();
  }

  function viewFinal(celebrate) {
    root.innerHTML = "";
    toTop();
    ts.done = 5; store(KEY, 5);
    const w = h("div", "tr-final");
    const top = h("div");
    top.innerHTML = `<p class="tr-kick">Trésor retrouvé</p><h3 class="tr-title">Tu as retrouvé notre trésor</h3>`;
    const hearts = h("ol", "tr-hearts"); hearts.setAttribute("aria-label", "Les cinq cœurs sont collectés");
    for (let i = 0; i < 5; i++) hearts.appendChild(h("li", "on", HEART));
    top.appendChild(hearts);
    const letter = h("p", "tr-letter");
    letter.textContent = "« De simples messages sur Internet à notre premier bisou, notre histoire a pris un joli chemin. Après " + CFG.mois + " mois à apprendre à nous connaître, nos premières sorties ensemble et ce moment sur la plage de Dunkerque, il n'aura fallu qu'un lendemain pour que nous devenions officiellement un couple. Et depuis, nous écrivons notre histoire à deux. »";
    letter.insertAdjacentHTML("beforeend", `<svg class="tr-inline" viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`);
    const steps = [
      ["Un site de rencontre", "Là où tout a commencé."],
      ["Instagram", "Les messages continuent."],
      [CFG.mois.charAt(0).toUpperCase() + CFG.mois.slice(1) + " mois", "À discuter avant de se voir en vrai."],
      ["Fin août", "Ta première visite : la patinoire, la plage de Bray-Dunes et Plopsaland."],
      ["Ta deuxième visite", "Le cinéma, puis la plage de Dunkerque et notre premier bisou."],
      ["Le lendemain", "Nous devenons officiellement un couple."]
    ];
    const path = h("ol", "tr-path");
    steps.forEach(x => path.appendChild(h("li", "", `<span class="tr-node">${HEART}</span><strong>${x[0]}</strong><span>${x[1]}</span>`)));
    const pathWrap = h("div"); pathWrap.appendChild(h("p", "tr-kick", "Notre chemin")); pathWrap.appendChild(path);

    const gift = h("div");
    gift.appendChild(h("p", "tr-kick", "Une dernière chose"));
    const gb = h("button", "tr-gift", `<span class="tr-seal">${HEART}</span>Ouvre ta surprise`); gb.type = "button";
    const card = h("div", "tr-surprise"); card.hidden = true;
    if (CFG.surprise.image) { const im = h("img"); im.src = CFG.surprise.image; im.alt = CFG.surprise.alt || ""; card.appendChild(im); }
    const st = h("h4"); st.textContent = CFG.surprise.titre;
    const sp = h("p"); sp.textContent = CFG.surprise.texte;
    card.append(st, sp);
    gb.addEventListener("click", () => {
      gb.hidden = true; card.hidden = false;
      const r = card.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 40, 20);
    });
    gift.append(gb, card);

    const replay = h("div"); const rb = h("button", "tr-link", "Rejouer depuis le début"); rb.type = "button";
    rb.addEventListener("click", () => { ts.done = 0; store(KEY, 0); viewWelcome(); });
    replay.appendChild(rb);

    w.append(top, letter, pathWrap, gift, replay);
    root.appendChild(w);
    if (celebrate) rain(7000);
  }

  /* ---------- Point d'entrée (appelé par la case 9) ---------- */
  window.showTresor = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    root = h("div", "tr");
    body.appendChild(root);
    const saved = Number(load(KEY, 0)) || 0;
    ts = { step: 0, done: Math.max(0, Math.min(5, saved)) };
    if (ts.done >= 5) viewFinal(false); else viewWelcome();
  };
})();


/* =====================================================
   CASE 10 : NOTRE PROCHAIN RENDEZ-VOUS ❤️
   Trois roues de la chance : activité, lieu, ambiance.
   Chaque proposition = [texte court sur la roue, texte complet affiché].
   Tu peux modifier, ajouter ou retirer des propositions ici.
   (Garde un nombre multiple de 4 par roue pour un bel affichage.)
===================================================== */
(function () {
  "use strict";

  const KEEP = "rdv-kept";
  const WHEELS = [
    {
      id: "act", titre: "L'activité", question: "Que va-t-on faire ?", bouton: "Faire tourner l'activité", libelle: "Notre activité", court: "L'activité",
      items: [
        ["Cinéma", "Aller au cinéma"], ["Bowling", "Faire un bowling"], ["Patinoire", "Aller à la patinoire"], ["Escape game", "Faire un escape game"],
        ["Attractions", "Aller dans un parc d'attractions"], ["Mini-golf", "Faire une partie de mini-golf"], ["Restaurant", "Aller au restaurant"], ["Jeux société", "Faire une soirée jeux de société"],
        ["Balade en mer", "Faire une balade en bord de mer"], ["Shopping", "Faire une journée shopping"], ["Pique-nique", "Faire un pique-nique"], ["Création", "Faire une activité créative"],
        ["Un verre", "Aller boire un verre"], ["Ciné maison", "Faire une soirée cinéma à la maison"], ["Nouveauté", "Découvrir une nouvelle activité"], ["Surprise", "Faire une sortie surprise"]
      ]
    },
    {
      id: "lieu", titre: "Le lieu", question: "Où allons-nous ?", bouton: "Faire tourner le lieu", libelle: "Notre lieu", court: "Le lieu",
      items: [
        ["Dunkerque", "À Dunkerque"], ["Bray-Dunes", "À Bray-Dunes"], ["Lille", "À Lille"], ["Plage", "À la plage"],
        ["Parc", "Dans un parc"], ["Centre-ville", "Dans un centre-ville"], ["Lieu inconnu", "Dans un endroit que nous ne connaissons pas"], ["Restaurant", "Dans un restaurant"],
        ["Maison", "À la maison"], ["À l'improviste", "Dans un lieu choisi au dernier moment"], ["Jolie vue", "Dans un endroit avec une jolie vue"], ["Ville rêvée", "Dans une ville que nous aimerions découvrir"]
      ]
    },
    {
      id: "amb", titre: "L'ambiance", question: "Quelle sera l'atmosphère ?", bouton: "Faire tourner l'ambiance", libelle: "Notre ambiance", court: "L'ambiance",
      items: [
        ["Romantique ❤️", "Romantique ❤️"], ["Drôle 😂", "Drôle et pleine de surprises 😂"], ["Aventurière 🌍", "Aventurière 🌍"], ["Cocooning 🧸", "Cocooning 🧸"],
        ["Compétitive 🏆", "Compétitive 🏆"], ["Gourmande 🍰", "Gourmande 🍰"], ["Spontanée ✨", "Spontanée ✨"], ["Chic 🥂", "Élégante et chic 🥂"],
        ["Nostalgique 🥰", "Nostalgique : se remémorer nos souvenirs 🥰"], ["Féerique ✨", "Magique et féerique ✨"], ["Détendue 🌸", "Détendue et sans pression 🌸"], ["Folle 🤪", "Un peu folle 🤪"]
      ]
    }
  ];
  const FINAL = "Rendez-vous à deux, et que le hasard nous réserve de beaux souvenirs ! ❤️";
  const COLORS = ["#FBE4E7", "#F3E6D8", "#F4C6CC", "#FFF9F6"];
  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  let run = 0, root, st, panels, reveal;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- Confettis, cœurs et étoiles ---------- */
  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const kind = i % 3, p = h("span", "rv-fx", kind === 0 ? HEART : kind === 1 ? STAR : "");
      const s = kind === 2 ? 0 : 16 + Math.random() * 14;
      if (kind === 2) { p.style.width = "9px"; p.style.height = "14px"; p.style.background = cols[i % cols.length]; p.style.borderRadius = "2px"; }
      else { p.style.width = p.style.height = s + "px"; }
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 80 + Math.random() * 170;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 1, offset: 0.65 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 40}px)) scale(.8) rotate(${(Math.random() - 0.5) * 700}deg)`, opacity: 0 }
      ], { duration: 1400 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  /* ---------- Dessin d'une roue ---------- */
  function drawWheel(cv, items) {
    const S = 560, c = cv.getContext("2d"), cx = S / 2, R = S / 2 - 8, n = items.length, seg = (2 * Math.PI) / n;
    cv.width = cv.height = S;
    c.clearRect(0, 0, S, S);
    for (let i = 0; i < n; i++) {
      const a0 = -Math.PI / 2 + i * seg;
      c.beginPath(); c.moveTo(cx, cx); c.arc(cx, cx, R, a0, a0 + seg); c.closePath();
      c.fillStyle = COLORS[i % COLORS.length]; c.fill();
      c.strokeStyle = "#ffffff"; c.lineWidth = 3; c.stroke();
      c.save(); c.translate(cx, cx); c.rotate(a0 + seg / 2);
      c.textAlign = "right"; c.textBaseline = "middle"; c.fillStyle = "#45272D";
      c.font = "800 24px Nunito, sans-serif";
      c.fillText(items[i][0], R - 22, 0);
      c.restore();
    }
    c.beginPath(); c.arc(cx, cx, R, 0, 2 * Math.PI); c.lineWidth = 12; c.strokeStyle = "#B5313F"; c.stroke();
    c.beginPath(); c.arc(cx, cx, 38, 0, 2 * Math.PI); c.fillStyle = "#B5313F"; c.fill();
    c.save(); c.translate(cx - 18, cx - 18); c.scale(1.5, 1.5); c.fillStyle = "#ffffff"; c.fill(new Path2D(HEART_D)); c.restore();
  }

  /* ---------- Écran d'accueil ---------- */
  function viewWelcome() {
    root.innerHTML = "";
    const deco = h("div", "rv-deco");
    deco.innerHTML = [0, 1, 2].map(i => `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="${COLORS[i]}" stroke="#B5313F" stroke-width="3"/><path d="M32 32L32 4M32 32L56 46M32 32L8 46" stroke="#fff" stroke-width="2"/><circle cx="32" cy="32" r="7" fill="#B5313F"/></svg>`).join("");
    const t = h("p", "rv-text"); t.textContent = "Et si on laissait le hasard décider de notre prochaine aventure à deux ? Fais tourner les trois roues et découvre ce que nous réserve notre prochain rendez-vous !";
    const go = h("button", "rv-btn main", "C'est parti !"); go.type = "button";
    go.addEventListener("click", () => viewMain(false));
    root.append(h("p", "rv-kick", "Case 10"), deco, t, go);
  }

  /* ---------- Écran des trois roues ---------- */
  function viewMain(autoSpin) {
    root.innerHTML = "";
    st = { res: [null, null, null], rot: [0, 0, 0], spin: [false, false, false], kept: false };
    panels = [];
    const grid = h("div", "rv-grid");
    WHEELS.forEach((w, wi) => {
      const p = h("section", "rv-panel");
      p.innerHTML = `<p class="rv-num">Roue ${wi + 1}</p><h3 class="rv-ptitle">${w.titre}</h3><p class="rv-q">${w.question}</p>
        <div class="rv-wheelbox"><div class="rv-pointer"></div><div class="rv-disc"><canvas class="rv-canvas" role="img" aria-label="Roue : ${w.titre}"></canvas></div></div>
        <div class="rv-result" aria-live="polite"><span>Résultat</span><b>—</b></div>`;
      const btn = h("button", "rv-btn main", w.bouton); btn.type = "button";
      btn.addEventListener("click", () => spin(wi));
      p.appendChild(btn);
      const cv = p.querySelector("canvas");
      drawWheel(cv, w.items);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (cv.isConnected) drawWheel(cv, w.items); });
      panels.push({ el: p, btn, disc: p.querySelector(".rv-disc"), pointer: p.querySelector(".rv-pointer"), box: p.querySelector(".rv-result"), out: p.querySelector(".rv-result b") });
      grid.appendChild(p);
    });
    reveal = h("section", "rv-reveal"); reveal.hidden = true;
    root.append(grid, reveal);
    if (autoSpin) spinAll();
  }

  function spinAll() { [0, 1, 2].forEach(i => setTimeout(() => spin(i), i * 450)); }

  /* ---------- Rotation d'une roue ---------- */
  function spin(wi) {
    if (st.spin[wi] || st.kept) return;
    const w = WHEELS[wi], pn = panels[wi], id = run;
    st.spin[wi] = true; st.res[wi] = null;
    pn.btn.disabled = true; pn.box.classList.remove("hit"); pn.out.textContent = "…";
    reveal.hidden = true;
    const n = w.items.length, seg = 360 / n, idx = Math.floor(Math.random() * n);
    const jitter = (Math.random() - 0.5) * seg * 0.6, center = idx * seg + seg / 2;
    const delta = (((jitter - center - st.rot[wi]) % 360) + 360) % 360;
    st.rot[wi] += 360 * (5 + Math.floor(Math.random() * 3)) + delta;
    const dur = reduce ? 700 : 4600 + Math.random() * 1400;
    pn.disc.style.transition = `transform ${dur}ms cubic-bezier(.3,0,.1,1)`;
    pn.disc.style.transform = `rotate(${st.rot[wi]}deg)`;
    let ended = false;
    const fin = () => {
      if (ended) return; ended = true;
      if (id !== run) return;
      st.spin[wi] = false; st.res[wi] = idx;
      pn.out.textContent = w.items[idx][1]; pn.box.classList.add("hit");
      pn.pointer.classList.add("ping"); setTimeout(() => pn.pointer.classList.remove("ping"), 700);
      const r = pn.box.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, 8);
      if (st.res.every(x => x !== null) && !st.spin.some(Boolean)) showReveal();
    };
    pn.disc.addEventListener("transitionend", e => { if (e.propertyName === "transform") fin(); }, { once: true });
    setTimeout(fin, dur + 400);
  }

  /* ---------- Révélation ---------- */
  function rows() {
    return WHEELS.map((w, i) => `<div class="rv-row" style="--d:${0.5 + i * 0.35}s"><small>${w.libelle}</small><b>${w.items[st.res[i]][1]}</b></div>`).join("");
  }

  function showReveal() {
    const id = run;
    reveal.hidden = false;
    reveal.style.animation = "none"; void reveal.offsetWidth; reveal.style.animation = "";
    reveal.innerHTML = `<p class="rv-kick">Surprise</p><h3 class="rv-rtitle">Notre prochain rendez-vous sera…</h3><div class="rv-rows">${rows()}</div><p class="rv-final"></p>`;
    reveal.querySelector(".rv-final").textContent = FINAL;
    const acts = h("div", "rv-acts");
    const keep = h("button", "rv-btn main", "Garder ce rendez-vous"), replay = h("button", "rv-btn ghost", "Rejouer une roue"), again = h("button", "rv-btn ghost", "Tout recommencer");
    keep.type = replay.type = again.type = "button";
    const pick = h("div", "rv-pick"); pick.hidden = true;
    pick.appendChild(h("p", "", "Quelle roue veux-tu relancer ? Les deux autres résultats sont conservés."));
    WHEELS.forEach((w, wi) => {
      const b = h("button", "rv-chip", w.court); b.type = "button";
      b.addEventListener("click", () => { pick.hidden = true; spin(wi); panels[wi].el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); });
      pick.appendChild(b);
    });
    keep.addEventListener("click", () => {
      st.kept = true;
      store(KEEP, { rows: WHEELS.map((w, i) => [w.libelle, w.items[st.res[i]][1]]) });
      keep.disabled = replay.disabled = true; pick.hidden = true;
      reveal.insertBefore(h("p", "rv-kept", "Rendez-vous gardé ❤️ C'est notre prochain rendez-vous !"), acts);
      const r = reveal.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 60, 26);
    });
    replay.addEventListener("click", () => { pick.hidden = !pick.hidden; });
    again.addEventListener("click", () => { store(KEEP, null); viewMain(true); });
    acts.append(keep, replay, again);
    reveal.append(acts, pick);
    setTimeout(() => {
      if (id !== run) return;
      reveal.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      const r = reveal.getBoundingClientRect();
      burst(r.left + r.width * 0.25, r.top + 80, 22); burst(r.left + r.width * 0.75, r.top + 80, 22);
    }, 250);
  }

  /* ---------- Rendez-vous déjà gardé ---------- */
  function viewKept(data) {
    root.innerHTML = "";
    const box = h("section", "rv-reveal");
    box.innerHTML = `<p class="rv-kick">Rendez-vous gardé ❤️</p><h3 class="rv-rtitle">Notre prochain rendez-vous sera…</h3><div class="rv-rows">${data.rows.map((r, i) => `<div class="rv-row" style="--d:${0.2 + i * 0.2}s"><small>${r[0]}</small><b>${r[1]}</b></div>`).join("")}</div><p class="rv-final"></p>`;
    box.querySelector(".rv-final").textContent = FINAL;
    const again = h("button", "rv-btn ghost", "Tout recommencer"); again.type = "button";
    again.addEventListener("click", () => { store(KEEP, null); viewMain(true); });
    const acts = h("div", "rv-acts"); acts.appendChild(again);
    box.appendChild(acts); root.appendChild(box);
  }

  /* ---------- Point d'entrée (appelé par la case 10) ---------- */
  window.showRendezVous = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    root = h("div", "rv");
    body.appendChild(root);
    const kept = load(KEEP, null);
    if (kept && kept.rows && kept.rows.length === WHEELS.length) viewKept(kept); else viewWelcome();
  };
})();


/* =====================================================
   CASE 11 : AU MENU DE NOTRE SOIRÉE ❤️
   Chaque proposition = [illustration, nom, courte description].
   Tu peux modifier, ajouter ou retirer des propositions ici.
===================================================== */
(function () {
  "use strict";

  const KEY = "soiree-menu";
  const CATS = [
    {
      id: "entree", pill: "Entrée", titre: "L'entrée", label: "Entrée", consigne: "Par quoi commence-t-on ? Choisis une seule entrée.",
      msgs: ["Excellent choix, chef !", "Ça commence bien, j'ai déjà faim !", "Miam, on va se régaler !"],
      items: [
        ["🐟", "Toasts au saumon et fromage frais", "Fins, frais et parfaits pour commencer en douceur."],
        ["🍅", "Bruschettas tomate-mozzarella", "Un petit goût d'Italie, croquant et fondant."],
        ["🥐", "Mini-feuilletés au fromage", "Dorés, croustillants, impossible de s'arrêter."],
        ["🥑", "Avocat aux crevettes", "Une entrée fraîche et élégante."],
        ["🥂", "Verrines apéritives", "De petites bouchées colorées à partager."],
        ["🧀", "Planche de charcuterie et de fromages", "Un grand classique à grignoter à deux."],
        ["🌮", "Nachos avec sauce au fromage", "Gourmands, croustillants et bien fondants."],
        ["🥚", "Œufs mimosa", "Une recette simple et délicieuse."],
        ["🥪", "Croque-monsieur miniatures", "Chauds, fondants et croustillants."],
        ["🎁", "Une entrée surprise du chef", "Le chef choisit pour nous, place à la surprise !"]
      ]
    },
    {
      id: "plat", pill: "Plat", titre: "Le plat principal", label: "Plat principal", consigne: "Le cœur du repas ! Choisis un seul plat.",
      msgs: ["Wow, quel plat ! Tu me mets l'eau à la bouche.", "Voilà qui promet une belle soirée !", "Tu as très bon goût, chef !"],
      items: [
        ["🍝", "Pâtes carbonara", "Crémeuses et généreuses, un vrai réconfort."],
        ["🥘", "Lasagnes", "Gratinées à souhait, avec plein de fromage."],
        ["🍕", "Pizza maison", "Pâte maison et garnitures à notre goût."],
        ["🍔", "Burger avec frites", "Un classique gourmand, à manger sans chichis."],
        ["🧀", "Raclette", "Fromage fondu et convivialité garantie."],
        ["🥔", "Tartiflette", "Pommes de terre, reblochon : tout est dit."],
        ["🍗", "Poulet accompagné de pommes de terre", "Un plat simple, doré et savoureux."],
        ["🍚", "Risotto crémeux", "Onctueux et réconfortant."],
        ["🌯", "Crêpes salées", "À garnir selon nos envies."],
        ["🍣", "Sushi", "Un dîner raffiné à partager."],
        ["🍲", "Fondue", "On trempe, on partage, on savoure."],
        ["🎁", "Un plat surprise du chef", "Le chef nous prépare une surprise gourmande."]
      ]
    },
    {
      id: "dessert", pill: "Dessert", titre: "Le dessert", label: "Dessert", consigne: "Le moment le plus sucré. Choisis un seul dessert.",
      msgs: ["Le meilleur pour la fin, bien joué !", "Je garde de la place, promis !", "Un dessert digne d'un grand chef !"],
      items: [
        ["🍫", "Fondant au chocolat", "Un cœur coulant, pour les amoureux du chocolat."],
        ["☕", "Tiramisu", "Léger, crémeux et délicieusement italien."],
        ["🥞", "Crêpes au chocolat", "Chaudes, fondantes et toujours réconfortantes."],
        ["🧇", "Gaufres avec chantilly", "Croustillantes, avec un nuage de chantilly."],
        ["🍪", "Cookies encore tièdes", "Croustillants dehors, moelleux dedans."],
        ["🍰", "Cheesecake", "Doux et crémeux, sur son lit de biscuit."],
        ["🍓", "Tarte aux fraises", "Fraîche, sucrée et pleine de couleurs."],
        ["🍨", "Glace avec plusieurs toppings", "À composer selon nos envies."],
        ["🍮", "Mousse au chocolat", "Aérienne et intense."],
        ["🧁", "Brownie", "Dense, fondant, pour les gourmands."],
        ["🍬", "Plateau de gourmandises à partager", "Un peu de tout, pour ne rien regretter."],
        ["🎁", "Un dessert surprise du chef", "Une douceur choisie par le chef."]
      ]
    },
    {
      id: "film", pill: "Film", titre: "Le film", label: "Film", consigne: "Pour finir la soirée : quelle ambiance veut-on ? Choisis un seul style de film.",
      msgs: ["Parfait, la soirée est presque prête !", "Bonne pioche, on va passer un super moment !", "Plaid, câlins et écran : c'est tout vu !"],
      items: [
        ["💕", "Comédie romantique", "Des sourires, des papillons et une belle histoire."],
        ["😂", "Comédie", "Des fous rires garantis."],
        ["💥", "Film d'action", "Du rythme, de l'adrénaline et des poursuites."],
        ["🧭", "Film d'aventure", "De grands voyages et des découvertes."],
        ["🧙", "Film fantastique", "Des mondes magiques et des créatures extraordinaires."],
        ["🎨", "Film d'animation", "Coloré, tendre et plein d'émotion."],
        ["🔍", "Thriller", "Du suspense pour se serrer l'un contre l'autre."],
        ["👻", "Film d'horreur", "Des frissons… et des câlins pour se rassurer."],
        ["🎭", "Film dramatique", "Une histoire intense qui touche le cœur."],
        ["🎄", "Film de Noël", "Une ambiance chaleureuse et féerique."],
        ["🔁", "Film que nous avons déjà vu et que nous voulons revoir", "Un classique de nous, qu'on connaît par cœur."],
        ["🎲", "Film surprise choisi au hasard", "On laisse le hasard choisir pour nous."]
      ]
    }
  ];
  const QUOTE = "Il ne reste plus qu'à préparer tout ça, se mettre à l'aise et profiter de notre soirée à deux. J'ai déjà hâte ! ❤️";
  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);

  let run = 0, root, st;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const toTop = () => { const m = document.getElementById("modal-content"); if (m) m.scrollTop = 0; };
  const save = () => store(KEY, { sel: st.sel, valid: st.valid });

  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const kind = i % 3, p = h("span", "sm-fx", kind === 0 ? HEART : kind === 1 ? STAR : "");
      if (kind === 2) { p.style.width = "9px"; p.style.height = "14px"; p.style.background = cols[i % cols.length]; p.style.borderRadius = "2px"; }
      else { const s = 16 + Math.random() * 14; p.style.width = p.style.height = s + "px"; }
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 80 + Math.random() * 170;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 1, offset: 0.65 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 40}px)) scale(.8) rotate(${(Math.random() - 0.5) * 700}deg)`, opacity: 0 }
      ], { duration: 1400 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  const firstOpen = () => st.sel.findIndex(v => v === null);
  const allDone = () => st.sel.every(v => v !== null);

  /* ---------- Accueil ---------- */
  function viewWelcome() {
    root.innerHTML = "";
    toTop();
    root.insertAdjacentHTML("beforeend", `<p class="sm-kick">Case 11</p>
      <svg class="sm-cloche" viewBox="0 0 96 80" aria-hidden="true"><path d="M10 62C10 34 28 16 48 16s38 18 38 46z" fill="#FBE4E7" stroke="#B5313F" stroke-width="3"/><circle cx="48" cy="11" r="5" fill="#B5313F"/><path d="M4 66h88" stroke="#B5313F" stroke-width="4" stroke-linecap="round"/><path d="M26 54c2-9 8-15 16-17" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`);
    const t = h("p", "sm-text"); t.textContent = "Ce soir, c'est toi le chef ! Compose le menu de notre prochaine soirée à deux.";
    const go = h("button", "sm-btn main", "Découvrir la carte"); go.type = "button";
    go.addEventListener("click", () => { st.valid = false; save(); if (allDone()) viewFinal(false); else viewCat(Math.max(0, firstOpen())); });
    root.append(t, go);
  }

  /* ---------- Une catégorie ---------- */
  function nav(cur) {
    const ul = h("ul", "sm-nav"); ul.setAttribute("aria-label", "Progression du menu");
    CATS.forEach((c, i) => {
      const done = st.sel[i] !== null, li = h("li");
      const b = h("button", "sm-pill" + (i === cur ? " now" : done ? " done" : ""), (done && i !== cur ? "♥ " : "") + c.pill); b.type = "button";
      if (i === cur) b.setAttribute("aria-current", "step");
      b.disabled = !(done || i === cur);
      b.addEventListener("click", () => viewCat(i));
      li.appendChild(b); ul.appendChild(li);
    });
    return ul;
  }

  function viewCat(i) {
    const id = run, c = CATS[i];
    let pick = st.sel[i];
    root.innerHTML = "";
    toTop();
    const title = h("h3", "sm-title"); title.textContent = c.titre;
    const sub = h("p", "sm-sub"); sub.textContent = c.consigne;
    const grid = h("div", "sm-grid"); grid.setAttribute("role", "group"); grid.setAttribute("aria-label", c.titre);
    const msg = h("p", "sm-msg"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite");
    const ok = h("button", "sm-btn main", "Valider mon choix"); ok.type = "button"; ok.disabled = pick === null;
    const acts = h("div", "sm-acts");
    if (i > 0) { const back = h("button", "sm-btn ghost", "← Précédent"); back.type = "button"; back.addEventListener("click", () => viewCat(i - 1)); acts.appendChild(back); }
    acts.appendChild(ok);
    const cards = c.items.map((it, k) => {
      const b = h("button", "sm-card" + (pick === k ? " sel" : ""), `<span class="sm-pic" aria-hidden="true">${it[0]}</span><span class="sm-name"></span><span class="sm-desc"></span>`);
      b.type = "button"; b.setAttribute("aria-pressed", pick === k ? "true" : "false");
      b.querySelector(".sm-name").textContent = it[1]; b.querySelector(".sm-desc").textContent = it[2];
      b.addEventListener("click", () => {
        pick = k;
        cards.forEach((x, j) => { x.classList.toggle("sel", j === k); x.setAttribute("aria-pressed", j === k ? "true" : "false"); });
        ok.disabled = false;
        msg.textContent = c.msgs[Math.floor(Math.random() * c.msgs.length)];
        const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 30, 6);
      });
      grid.appendChild(b); return b;
    });
    ok.addEventListener("click", () => {
      if (pick === null) return;
      st.sel[i] = pick; st.valid = false; save();
      if (allDone()) viewFinal(true); else viewCat(firstOpen());
    });
    root.append(nav(i), title, sub, grid, msg, acts);
  }

  /* ---------- Carte finale ---------- */
  function viewFinal(celebrate) {
    const id = run;
    root.innerHTML = "";
    toTop();
    const title = h("h3", "sm-title sm-noprint-hide"); title.textContent = "Notre soirée idéale est prête ! ❤️";
    const menu = h("article", "sm-menu"); menu.setAttribute("aria-label", "Notre menu en amoureux");
    menu.appendChild(h("p", "sm-head", "♡ NOTRE MENU EN AMOUREUX ♡"));
    menu.appendChild(h("div", "sm-rule"));
    CATS.forEach((c, i) => {
      const it = c.items[st.sel[i]];
      const line = h("div", "sm-line"); line.style.setProperty("--d", (0.5 + i * 0.35) + "s");
      line.innerHTML = "<small></small><b></b><span></span>";
      line.querySelector("small").textContent = c.label;
      line.querySelector("b").textContent = it[1];
      line.querySelector("span").textContent = it[2];
      menu.appendChild(line);
    });
    menu.appendChild(h("div", "sm-rule"));
    const q = h("p", "sm-quote"); q.textContent = QUOTE; menu.appendChild(q);

    const ban = h("p", "sm-ok sm-noprint", "Soirée validée ❤️ C'est notre soirée !"); ban.hidden = !st.valid;
    const msg = h("p", "sm-msg sm-noprint"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite");
    const acts = h("div", "sm-acts sm-noprint");
    const valid = h("button", "sm-btn main", "Valider notre soirée"), edit = h("button", "sm-btn ghost", "Modifier le menu"), again = h("button", "sm-btn ghost", "Recommencer"), print = h("button", "sm-btn ghost", "Imprimer notre menu");
    valid.type = edit.type = again.type = print.type = "button";
    valid.disabled = st.valid;
    valid.addEventListener("click", () => {
      st.valid = true; save(); valid.disabled = true; ban.hidden = false;
      const r = menu.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 60, 28);
    });
    edit.addEventListener("click", () => viewCat(0));
    again.addEventListener("click", () => { st.sel = [null, null, null, null]; st.valid = false; save(); viewCat(0); });
    print.addEventListener("click", () => {
      msg.textContent = "Impression en cours… si rien ne s'ouvre, utilise Ctrl/Cmd + P dans ton navigateur.";
      try { window.print(); } catch (e) {}
    });
    acts.append(valid, edit, again, print);
    root.append(title, ban, menu, msg, acts);
    if (celebrate) setTimeout(() => {
      if (id !== run) return;
      const r = menu.getBoundingClientRect();
      burst(r.left + r.width * 0.2, r.top + 80, 24); burst(r.left + r.width * 0.8, r.top + 80, 24);
    }, 300);
  }

  /* ---------- Point d'entrée (appelé par la case 11) ---------- */
  window.showMenuSoiree = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    root = h("div", "sm");
    body.appendChild(root);
    const saved = load(KEY, null);
    st = { sel: [null, null, null, null], valid: false };
    if (saved && Array.isArray(saved.sel) && saved.sel.length === CATS.length) {
      st.sel = saved.sel.map((v, i) => (Number.isInteger(v) && v >= 0 && v < CATS[i].items.length ? v : null));
      st.valid = !!saved.valid && allDone();
    }
    if (st.valid) viewFinal(false); else viewWelcome();
  };
})();


/* =====================================================
   CASE 12 : LA LETTRE À OUVRIR ❤️
   -> Remplace le texte ci-dessous par ta lettre d'amour.
   Chaque élément de "paragraphes" est un paragraphe (autant que tu veux).
   Tant que "placeholder" est true, le texte s'affiche en gris italique :
   passe-le sur false quand ta lettre est prête.
===================================================== */
(function () {
  "use strict";

  const LETTRE = Object.assign({
    placeholder: true,
    salutation: "Mon amour,",
    paragraphes: [],
    fin: "Je t'aime,",
    signature: "[Ta signature]"
  }, CFG_ROOT.case12_lettre || {});

  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let run = 0, root;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  function hearts(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const p = h("span", "lt-fx", HEART), s = 14 + Math.random() * 16;
      p.style.width = p.style.height = s + "px"; p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const dx = (Math.random() - 0.5) * 220, dy = -(90 + Math.random() * 190);
      p.animate([
        { transform: "translate(-50%,-50%) scale(.4)", opacity: 0 },
        { transform: `translate(calc(-50% + ${dx * 0.5}px), calc(-50% + ${dy * 0.5}px)) scale(1)`, opacity: 1, offset: 0.4 },
        { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(.8)`, opacity: 0 }
      ], { duration: 1800 + Math.random() * 900, easing: "ease-out" }).onfinish = () => p.remove();
    }
  }

  function viewEnvelope() {
    const id = run;
    root.innerHTML = "";
    root.appendChild(h("p", "lt-kick", "Case 12"));
    const intro = h("p", "lt-text", "Une lettre t'attend, écrite rien que pour toi. Touche le cœur pour l'ouvrir.");
    const stage = h("div", "lt-stage");
    stage.innerHTML = `<div class="lt-env"><div class="lt-back"></div><div class="lt-sheet" aria-hidden="true">♡</div><div class="lt-front"></div><div class="lt-flap"></div></div>`;
    const seal = h("button", "lt-seal", HEART); seal.type = "button"; seal.setAttribute("aria-label", "Ouvrir la lettre");
    stage.appendChild(seal);
    root.append(intro, stage);
    seal.addEventListener("click", () => {
      stage.classList.add("open");
      seal.disabled = true;
      setTimeout(() => {
        if (id !== run) return;
        const r = stage.getBoundingClientRect();
        hearts(r.left + r.width / 2, r.top + r.height / 2, 14);
      }, reduce ? 0 : 900);
      setTimeout(() => { if (id === run) viewLetter(); }, reduce ? 150 : 1900);
    });
  }

  function viewLetter() {
    const id = run;
    root.innerHTML = "";
    const paper = h("article", "lt-paper"); paper.setAttribute("aria-label", "Ta lettre");
    const g = h("p", "lt-greet"); g.textContent = LETTRE.salutation; paper.appendChild(g);
    LETTRE.paragraphes.forEach(t => { const p = h("p", "lt-body" + (LETTRE.placeholder ? " ph" : "")); p.textContent = t; paper.appendChild(p); });
    const s = h("p", "lt-sign"); s.textContent = LETTRE.fin + "\n" + LETTRE.signature; paper.appendChild(s);
    const back = h("button", "lt-btn", "Replier la lettre"); back.type = "button";
    back.addEventListener("click", viewEnvelope);
    const wrap = h("div"); wrap.appendChild(back);
    root.append(paper, wrap);
    const m = document.getElementById("modal-content"); if (m) m.scrollTop = 0;
    setTimeout(() => {
      if (id !== run) return;
      const r = paper.getBoundingClientRect();
      hearts(r.left + r.width * 0.3, r.top + 60, 8); hearts(r.left + r.width * 0.7, r.top + 60, 8);
    }, 400);
  }

  /* ---------- Point d'entrée (appelé par la case 12) ---------- */
  window.showLettre = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    root = h("div", "lt");
    body.appendChild(root);
    viewEnvelope();
  };
})();


/* =====================================================
   CASE 13 : GRATTE ET DÉCOUVRE TA SURPRISE ! ❤️
   -> Personnalise la surprise ici : message, nom, description, photo.
   Pour une photo : mets un lien ou une image au format "data:image/..." dans "image".
===================================================== */
(function () {
  "use strict";

  const SURPRISE = Object.assign({
    message: "FÉLICITATIONS ! ❤️ TU AS GAGNÉ UNE SURPRISE DE LA PART DE TA CHÉRIE !",
    nom: "Un vrai petit cadeau à te remettre.",
    description: "Ici, une petite description de ta surprise.",
    cadeau: "",
    image: "",
    alt: ""
  }, CFG_ROOT.case13_ticket || {});
  const SEUIL = 0.6;       // part de la surface à gratter avant la révélation automatique
  const KEY = "ticket-gratte", SKEY = "ticket-son";

  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const STAR_D = "M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR_D}"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let run = 0, actx = null;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- Son (synthétisé, sans fichier) ---------- */
  function initAudio() {
    if (actx) return;
    try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); } catch (e) { actx = null; }
  }
  function playWin() {
    if (!actx || load(SKEY, true) === false) return;
    try {
      if (actx.resume) actx.resume();
      const t0 = actx.currentTime;
      [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => {
        const o = actx.createOscillator(), g = actx.createGain(), t = t0 + i * 0.12;
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
        o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + 0.34);
      });
    } catch (e) {}
  }

  /* ---------- Confettis, cœurs et étoiles ---------- */
  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const kind = i % 3, p = h("span", "sc-fx", kind === 0 ? HEART : kind === 1 ? STAR : "");
      if (kind === 2) { p.style.width = "9px"; p.style.height = "14px"; p.style.background = cols[i % cols.length]; p.style.borderRadius = "2px"; }
      else { const s = 16 + Math.random() * 14; p.style.width = p.style.height = s + "px"; }
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 80 + Math.random() * 170;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 1, offset: 0.65 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 40}px)) scale(.8) rotate(${(Math.random() - 0.5) * 700}deg)`, opacity: 0 }
      ], { duration: 1400 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  /* ---------- Le ticket ---------- */
  function build(root) {
    const id = run;
    let done = load(KEY, false) === true, drawing = false, last = null, touched = false;
    let W = 0, H = 0, cols = 0, rows = 0, grid = null, count = 0;
    const R = 20, CELL = 8;

    const t = h("div", "sc-ticket");
    t.innerHTML = `<p class="sc-no">Ticket n° 13 · Tirage du 13 décembre</p>
      <h3 class="sc-title">TON TICKET SURPRISE ❤️</h3>
      <p class="sc-text">Aujourd'hui, la chance est de ton côté… Une jolie surprise t'attend sous cette zone.</p>
      <div class="sc-area"><div class="sc-prize"></div><canvas class="sc-cover" role="img" aria-label="Zone à gratter"></canvas></div>
      <p class="sc-instr">Frotte avec ton doigt ou ta souris pour découvrir ton cadeau !</p>
      <p class="sc-done" role="status" hidden>Surprise révélée ! J'espère que ça te fera plaisir. ❤️</p>
      <div class="sc-bar"></div>`;
    root.appendChild(t);
    const area = t.querySelector(".sc-area"), prize = t.querySelector(".sc-prize"), cv = t.querySelector(".sc-cover");
    const instr = t.querySelector(".sc-instr"), doneMsg = t.querySelector(".sc-done"), bar = t.querySelector(".sc-bar");
    const ctx = cv.getContext("2d");

    /* contenu caché sous la couche à gratter */
    const m = h("p", "sc-msg"); m.textContent = SURPRISE.message; prize.appendChild(m);
    if (SURPRISE.image) {
      const im = h("img"); im.alt = SURPRISE.alt || ""; im.src = SURPRISE.image;
      im.addEventListener("load", () => { if (!touched && !done) paintCover(); });
      prize.appendChild(im);
    }
    const n = h("p", "sc-name"); n.textContent = SURPRISE.nom; prize.appendChild(n);
    const d = h("p", "sc-desc"); d.textContent = SURPRISE.description; prize.appendChild(d);
    if (SURPRISE.cadeau) { const c = h("p", "sc-gift"); c.textContent = SURPRISE.cadeau; prize.appendChild(c); }

    /* boutons */
    const snd = h("button", "sc-btn"); snd.type = "button";
    const paintSnd = () => { const on = load(SKEY, true) !== false; snd.textContent = on ? "🔊 Son activé" : "🔇 Son coupé"; snd.setAttribute("aria-pressed", on ? "true" : "false"); };
    snd.addEventListener("click", () => { initAudio(); store(SKEY, load(SKEY, true) === false); paintSnd(); });
    paintSnd();
    const skip = h("button", "sc-link", "Je n'arrive pas à gratter ? Révéler directement"); skip.type = "button";
    skip.addEventListener("click", () => { initAudio(); finish(); });
    const again = h("button", "sc-btn", "Gratter à nouveau"); again.type = "button"; again.hidden = true;
    again.addEventListener("click", () => {
      done = false; touched = false; store(KEY, false);
      cv.hidden = false; cv.style.opacity = "1"; cv.style.pointerEvents = "";
      prize.classList.remove("win"); prize.setAttribute("aria-hidden", "true");
      doneMsg.hidden = true; instr.hidden = false; skip.hidden = false; again.hidden = true;
      paintCover();
    });
    bar.append(snd, skip, again);

    /* surface métallique */
    function paintCover() {
      const r = area.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      const g = ctx.createLinearGradient(0, 0, W, H);
      [[0, "#B9BDC4"], [0.22, "#EEF0F2"], [0.45, "#A7ABB3"], [0.7, "#E6E8EB"], [1, "#AEB2B9"]].forEach(s => g.addColorStop(s[0], s[1]));
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (let i = 0; i < Math.round(W * H / 90); i++) {
        ctx.fillStyle = Math.random() < 0.5 ? "rgba(255,255,255,.22)" : "rgba(70,75,85,.12)";
        ctx.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4);
      }
      const heart = new Path2D(HEART_D), star = new Path2D(STAR_D), step = 44;
      let row = 0;
      for (let y = 22; y < H; y += step, row++) {
        for (let x = (row % 2 ? 22 : 0) + 22, k = 0; x < W; x += step, k++) {
          ctx.save(); ctx.translate(x - 7, y - 7); ctx.scale(0.58, 0.58);
          ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fill((k + row) % 2 ? star : heart);
          ctx.restore();
          ctx.save(); ctx.translate(x - 6.2, y - 6.2); ctx.scale(0.58, 0.58);
          ctx.fillStyle = "rgba(90,95,105,.18)"; ctx.fill((k + row) % 2 ? star : heart);
          ctx.restore();
        }
      }
      const sh = ctx.createLinearGradient(0, 0, W, 0);
      sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(0.5, "rgba(255,255,255,.28)"); sh.addColorStop(1, "rgba(255,255,255,0)");
      ctx.save(); ctx.translate(W / 2, H / 2); ctx.rotate(-0.35); ctx.fillStyle = sh; ctx.fillRect(-W, -H * 0.18, W * 2, H * 0.36); ctx.restore();
      const fs = Math.max(20, Math.min(34, W / 9));
      ctx.font = `800 ${fs}px Nunito, sans-serif`; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      try { ctx.letterSpacing = "4px"; } catch (e) {}
      const tw = ctx.measureText("GRATTE ICI").width + 36, th = fs * 1.7;
      ctx.fillStyle = "rgba(255,255,255,.4)"; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(W / 2 - tw / 2, H / 2 - th / 2, tw, th, th / 2) : ctx.rect(W / 2 - tw / 2, H / 2 - th / 2, tw, th); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.fillText("GRATTE ICI", W / 2 + 1.5, H / 2 + 2);
      ctx.fillStyle = "#6B7079"; ctx.fillText("GRATTE ICI", W / 2, H / 2 + 0.5);
      try { ctx.letterSpacing = "0px"; } catch (e) {}
      cols = Math.ceil(W / CELL); rows = Math.ceil(H / CELL); grid = new Uint8Array(cols * rows); count = 0;
    }

    /* grattage */
    function mark(x, y) {
      const rr = R * 0.85, c0 = Math.max(0, Math.floor((x - rr) / CELL)), c1 = Math.min(cols - 1, Math.floor((x + rr) / CELL));
      const r0 = Math.max(0, Math.floor((y - rr) / CELL)), r1 = Math.min(rows - 1, Math.floor((y + rr) / CELL));
      for (let r = r0; r <= r1; r++) for (let c = c0; c <= c1; c++) {
        const i = r * cols + c, cx = (c + 0.5) * CELL, cy = (r + 0.5) * CELL;
        if (!grid[i] && (cx - x) * (cx - x) + (cy - y) * (cy - y) <= rr * rr) { grid[i] = 1; count++; }
      }
    }
    function dot(x, y) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath(); ctx.arc(x, y, R, 0, 6.2832); ctx.fill();
      mark(x, y);
    }
    function stroke(a, b) {
      const dist = Math.hypot(b.x - a.x, b.y - a.y), steps = Math.max(1, Math.ceil(dist / (R / 2)));
      for (let i = 1; i <= steps; i++) dot(a.x + (b.x - a.x) * i / steps, a.y + (b.y - a.y) * i / steps);
    }
    const pos = e => { const r = cv.getBoundingClientRect(); return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) }; };
    const check = () => { if (!done && grid && count / (cols * rows) >= SEUIL) finish(); };
    cv.addEventListener("pointerdown", e => {
      if (done) return;
      e.preventDefault(); initAudio(); touched = true; drawing = true;
      try { cv.setPointerCapture(e.pointerId); } catch (x) {}
      last = pos(e); dot(last.x, last.y); check();
    });
    cv.addEventListener("pointermove", e => {
      if (!drawing || done) return;
      e.preventDefault();
      const p = pos(e); stroke(last, p); last = p; check();
    });
    const stop = () => { drawing = false; last = null; };
    cv.addEventListener("pointerup", stop);
    cv.addEventListener("pointercancel", stop);
    cv.addEventListener("lostpointercapture", stop);

    /* révélation */
    function reveal(animate) {
      done = true; drawing = false;
      store(KEY, true);
      prize.removeAttribute("aria-hidden");
      prize.classList.add("win");
      cv.style.pointerEvents = "none";
      if (animate) { cv.style.opacity = "0"; setTimeout(() => { if (id === run) cv.hidden = true; }, reduce ? 0 : 850); }
      else cv.hidden = true;
      instr.hidden = true; skip.hidden = true; doneMsg.hidden = false; again.hidden = false;
    }
    function finish() {
      if (done) return;
      reveal(true);
      playWin();
      setTimeout(() => {
        if (id !== run) return;
        const r = prize.getBoundingClientRect();
        burst(r.left + r.width * 0.2, r.top + r.height * 0.5, 24);
        burst(r.left + r.width * 0.8, r.top + r.height * 0.5, 24);
        burst(r.left + r.width * 0.5, r.top + r.height * 0.3, 20);
      }, 250);
    }

    if (done) reveal(false); else { prize.setAttribute("aria-hidden", "true"); requestAnimationFrame(paintCover); }
    window.addEventListener("resize", function onResize() {
      if (id !== run || !cv.isConnected) { window.removeEventListener("resize", onResize); return; }
      if (!touched && !done) paintCover();
    });
  }

  /* ---------- Point d'entrée (appelé par la case 13) ---------- */
  window.showTicket = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    const root = h("div", "sc");
    body.appendChild(root);
    build(root);
  };
})();


/* =====================================================
   CASE 14 : QUI DE NOUS DEUX ? ❤️
   -> Réglages à personnaliser juste ici.
===================================================== */
(function () {
  "use strict";

  const CFG_QD = CFG_ROOT.case14_quiDeNous || {};
  const NOM_LUI = CFG_REG.nomLui || "Gabriel";
  const NOM_ELLE = CFG_REG.nomElle || "Lucile";
  const CODE_PREPARATION = CFG_QD.codePreparation || "";
  const MES_REPONSES = Array.isArray(CFG_QD.mesReponses) ? CFG_QD.mesReponses : [];

  const KEY = "quidenous-reponses", DRAFT = "quidenous-brouillon";
  const QUESTIONS = [
    ["Notre quotidien", "Qui met le plus de temps à se préparer ?"],
    ["Notre quotidien", "Qui est le plus souvent fatigué ?"],
    ["Notre quotidien", "Qui pourrait dormir toute la journée ?"],
    ["Notre quotidien", "Qui passe le plus de temps sur son téléphone ?"],
    ["Notre quotidien", "Qui est le plus désordonné ?"],
    ["Notre quotidien", "Qui a le plus souvent faim ?"],
    ["Notre couple", "Qui est le plus câlin ?"],
    ["Notre couple", "Qui dit le plus souvent « Je t'aime » ?"],
    ["Notre couple", "Qui est le plus romantique ?"],
    ["Notre couple", "Qui réclame le plus de bisous ?"],
    ["Notre couple", "Qui est le plus jaloux ?"],
    ["Notre couple", "Qui serait le plus susceptible de préparer une surprise à l'autre ?"],
    ["Nos sorties et loisirs", "Qui choisit le film à regarder ?"],
    ["Nos sorties et loisirs", "Qui est le plus gourmand au restaurant ?"],
    ["Nos sorties et loisirs", "Qui est le plus compétitif pendant les jeux ?"],
    ["Nos sorties et loisirs", "Qui propose le plus souvent des sorties ?"],
    ["Nos sorties et loisirs", "Qui voudrait prolonger une sortie plutôt que rentrer ?"],
    ["Nos sorties et loisirs", "Qui prend le plus de photos ?"],
    ["Nos petites habitudes", "Qui boude le plus facilement ?"],
    ["Nos petites habitudes", "Qui rigole pour rien ?"],
    ["Nos petites habitudes", "Qui est le plus têtu ?"],
    ["Nos petites habitudes", "Qui parle le plus ?"],
    ["Nos petites habitudes", "Qui est le plus susceptible d'oublier quelque chose ?"],
    ["Nos petites habitudes", "Qui envoie le plus de messages ?"],
    ["Nos situations amusantes", "Qui est le plus susceptible de faire quelque chose de ridicule ?"],
    ["Nos situations amusantes", "Qui rigole au pire moment ?"],
    ["Nos situations amusantes", "Qui fait le premier pas pour se réconcilier après une dispute ?"],
    ["Nos situations amusantes", "Qui mange dans l'assiette de l'autre ?"],
    ["Nos situations amusantes", "Qui serait le plus partant pour un voyage improvisé ?"],
    ["Nos situations amusantes", "Qui est le plus triste après un au revoir ?"],
    ["Nos situations amusantes", "Qui pourrait regarder plusieurs fois le même film ?"],
    ["Nos situations amusantes", "Qui fait le plus de compliments à l'autre ?"],
    ["Nos situations amusantes", "Qui risque de s'endormir devant un film ?"],
    ["Nos situations amusantes", "Qui ferait le premier câlin après une journée difficile ?"],
    ["Nos situations amusantes", "Qui serait le plus tenté d'adopter encore plus d'animaux ?"]
  ];
  const N = QUESTIONS.length;
  const VALS = ["lui", "elle", "both"];
  const FINAL_MSGS = [
    [70, "On dirait qu'on se connaît vraiment par cœur ! ❤️"],
    [40, "On se ressemble sur certaines choses… mais il nous reste encore des surprises à découvrir !"],
    [0, "Heureusement qu'on ne se ressemble pas sur tout, c'est aussi ce qui fait notre histoire ! ❤️"]
  ];

  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let run = 0, root;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const toTop = () => { const m = document.getElementById("modal-content"); if (m) m.scrollTop = 0; };
  const valid = a => Array.isArray(a) && a.length === N && a.every(v => VALS.includes(v));
  const nom = v => (v === "lui" ? NOM_LUI : v === "elle" ? NOM_ELLE : "Les deux");

  /* réponses secrètes : navigateur d'abord, sinon réponses écrites dans le code */
  function getSaved() {
    const s = load(KEY, null);
    if (valid(s)) return s;
    const code = MES_REPONSES.map(x => { const t = String(x).toLowerCase().trim(); return t === "moi" ? "elle" : t === "toi" ? "lui" : t === "les deux" ? "both" : ""; });
    return valid(code) ? code : null;
  }

  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const kind = i % 3, p = h("span", "qd-fx", kind === 0 ? HEART : kind === 1 ? STAR : "");
      if (kind === 2) { p.style.width = "9px"; p.style.height = "14px"; p.style.background = cols[i % cols.length]; p.style.borderRadius = "2px"; }
      else { const s = 16 + Math.random() * 14; p.style.width = p.style.height = s + "px"; }
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 80 + Math.random() * 170;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 1, offset: 0.65 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 40}px)) scale(.8) rotate(${(Math.random() - 0.5) * 700}deg)`, opacity: 0 }
      ], { duration: 1400 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  /* ---------- Accueil ---------- */
  function viewWelcome(msgText) {
    root.innerHTML = "";
    toTop();
    const ready = !!getSaved();
    root.appendChild(h("p", "qd-kick", "Case 14"));
    root.appendChild(h("div", "qd-icons", "<span aria-hidden='true'>🙋‍♂️</span><span aria-hidden='true'>❤️</span><span aria-hidden='true'>🙋‍♀️</span>"));
    const t = h("h3", "qd-title"); t.textContent = "Qui de nous deux ?"; root.appendChild(t);
    const p = h("p", "qd-text"); p.textContent = "35 petites situations de notre quotidien. À chaque fois, dis-moi qui, de nous deux, est le plus concerné : toi, moi ou les deux. Puis on compare !"; root.appendChild(p);
    const acts = h("div", "qd-acts");
    const msg = h("p", "qd-msg"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite"); msg.textContent = msgText || "";
    if (!ready) {
      const prep = h("button", "qd-btn ghost", "Préparer mes réponses ❤️"); prep.type = "button";
      prep.addEventListener("click", askPrep);
      acts.appendChild(prep);
    }
    const go = h("button", "qd-btn main", "Commencer le jeu"); go.type = "button";
    go.addEventListener("click", () => {
      if (!getSaved()) { msg.textContent = "Mes réponses secrètes ne sont pas encore prêtes. Prépare-les d'abord avec « Préparer mes réponses ❤️ »."; return; }
      startGame();
    });
    acts.appendChild(go);
    root.append(acts, msg);
    if (ready) {
      const tiny = h("button", "qd-tiny", "✎ modifier mes réponses"); tiny.type = "button";
      tiny.addEventListener("click", askPrep);
      root.appendChild(tiny);
    }
  }

  /* ---------- Accès à la préparation (code facultatif) ---------- */
  function askPrep() {
    if (!CODE_PREPARATION) return viewPrep();
    root.innerHTML = "";
    root.appendChild(h("p", "qd-kick", "Espace réservé"));
    const p = h("p", "qd-text", "Entre ton code pour préparer tes réponses."); root.appendChild(p);
    const lab = h("label", "qd-note"); lab.setAttribute("for", "qd-code"); lab.textContent = "Code";
    const inp = h("input", "qd-code"); inp.id = "qd-code"; inp.type = "password"; inp.autocomplete = "off"; inp.inputMode = "numeric";
    const msg = h("p", "qd-msg"); msg.setAttribute("role", "status");
    const ok = h("button", "qd-btn main", "Entrer"); ok.type = "button";
    const back = h("button", "qd-btn ghost", "Retour"); back.type = "button";
    const go = () => { if (inp.value === CODE_PREPARATION) viewPrep(); else { msg.textContent = "Ce n'est pas le bon code."; inp.value = ""; inp.focus(); } };
    ok.addEventListener("click", go); back.addEventListener("click", () => viewWelcome());
    inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
    const acts = h("div", "qd-acts"); acts.append(back, ok);
    root.append(lab, inp, msg, acts);
    inp.focus();
  }

  /* ---------- Préparation de mes réponses ---------- */
  function viewPrep() {
    root.innerHTML = "";
    toTop();
    const saved = getSaved(), draftRaw = load(DRAFT, null);
    let draft = Array.isArray(draftRaw) && draftRaw.length === N ? draftRaw.slice() : (saved ? saved.slice() : new Array(N).fill(null));
    draft = draft.map(v => (VALS.includes(v) ? v : null));
    const count = () => draft.filter(Boolean).length;

    const head = h("div", "qd-prep-head");
    const title = h("h3", "qd-title"); title.textContent = "Mes réponses secrètes ❤️"; title.style.fontSize = "32px";
    const note = h("p", "qd-note"); note.textContent = "Réponds de ton point de vue : ici, « Moi » c'est toi et « Toi » c'est lui. Tu peux changer tes choix et revenir quand tu veux.";
    const cnt = h("div", "qd-count"), bar = h("div", "qd-bar", "<i></i>");
    head.append(title, note, cnt, bar);

    const list = h("div", "qd-list"), rows = [];
    let lastCat = "";
    QUESTIONS.forEach((q, i) => {
      if (q[0] !== lastCat) { lastCat = q[0]; const c = h("div"); c.style.textAlign = "left"; c.appendChild(h("span", "qd-cat", "")); c.firstChild.textContent = q[0]; list.appendChild(c); }
      const row = h("div", "qd-row"); row.id = "qd-p" + i;
      const p = h("p", ""); const num = h("span", "", (i + 1) + "."); p.append(num, document.createTextNode(" " + q[1]));
      const mini = h("div", "qd-mini"); mini.setAttribute("role", "group"); mini.setAttribute("aria-label", "Réponse à la question " + (i + 1));
      const btns = [["elle", "Moi"], ["lui", "Toi"], ["both", "Les deux"]].map(([v, lab]) => {
        const b = h("button", "", lab); b.type = "button"; b.setAttribute("aria-pressed", "false");
        b.addEventListener("click", () => { draft[i] = v; store(DRAFT, draft); paint(); });
        mini.appendChild(b); return [v, b];
      });
      row.append(p, mini); list.appendChild(row); rows.push({ row, btns });
    });

    const foot = h("div", "qd-foot");
    const msg = h("p", "qd-msg"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite");
    const save = h("button", "qd-btn main", "Enregistrer mes réponses"); save.type = "button";
    const cancel = h("button", "qd-btn ghost", "Retour"); cancel.type = "button";
    const next = h("button", "qd-btn ghost", "Prochaine question vide"); next.type = "button";
    const acts = h("div", "qd-acts"); acts.style.marginTop = "0"; acts.append(cancel, next, save);
    foot.append(msg, acts);
    root.append(head, list, foot);

    function paint() {
      const n = count();
      cnt.textContent = n + " réponse" + (n > 1 ? "s" : "") + " sur " + N;
      bar.firstChild.style.width = (n / N * 100) + "%";
      rows.forEach((r, i) => { r.row.classList.toggle("ok", !!draft[i]); r.btns.forEach(([v, b]) => { const on = draft[i] === v; b.classList.toggle("sel", on); b.setAttribute("aria-pressed", on ? "true" : "false"); }); });
      save.disabled = n < N; next.hidden = n === N;
      msg.textContent = n < N ? "" : "Toutes les réponses sont renseignées. Tu peux les enregistrer !";
    }
    next.addEventListener("click", () => { const i = draft.findIndex(v => !v); if (i >= 0) { const el = document.getElementById("qd-p" + i); if (el) el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); } });
    cancel.addEventListener("click", () => viewWelcome());
    save.addEventListener("click", () => {
      if (count() < N) return;
      store(KEY, draft.slice()); try { localStorage.removeItem(DRAFT); } catch (e) {}
      viewSaved();
    });
    paint();
  }

  function viewSaved() {
    const id = run;
    root.innerHTML = "";
    toTop();
    root.appendChild(h("div", "qd-icons", "<span aria-hidden='true'>🔒</span><span aria-hidden='true'>❤️</span>"));
    const ok = h("p", "qd-ready"); ok.textContent = "Tes réponses sont bien enregistrées ! Elles resteront secrètes jusqu'à la fin du jeu. ❤️";
    const p = h("p", "qd-note"); p.textContent = "Mon copain peut maintenant commencer le jeu.";
    const back = h("button", "qd-btn ghost", "Retour à l'accueil"); back.type = "button";
    const go = h("button", "qd-btn main", "Commencer le jeu"); go.type = "button";
    back.addEventListener("click", () => viewWelcome()); go.addEventListener("click", startGame);
    const acts = h("div", "qd-acts"); acts.append(back, go);
    root.append(ok, p, acts);
    setTimeout(() => { if (id !== run) return; const r = ok.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 20, 20); }, 150);
  }

  /* ---------- Le jeu ---------- */
  function startGame() {
    const order = QUESTIONS.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    viewQuestion({ order, ans: new Array(N).fill(null), pos: 0 });
  }

  function viewQuestion(g) {
    root.innerHTML = "";
    toTop();
    const qi = g.order[g.pos], q = QUESTIONS[qi];
    const wrap = h("div", "qd-card");
    const cnt = h("div", "qd-count"); const left = N - g.pos - 1;
    cnt.textContent = "Question " + (g.pos + 1) + " sur " + N + (left ? " · encore " + left : " · la dernière !");
    const bar = h("div", "qd-bar", "<i></i>");
    const cat = h("span", "qd-cat"); cat.textContent = q[0];
    const qt = h("h3", "qd-q"); qt.textContent = q[1];
    const ch = h("div", "qd-choices"); ch.setAttribute("role", "group"); ch.setAttribute("aria-label", "Ta réponse");
    const next = h("button", "qd-btn main", g.pos === N - 1 ? "Voir le résultat" : "Question suivante →"); next.type = "button"; next.disabled = g.ans[qi] === null;
    const prev = h("button", "qd-btn ghost", "← Précédente"); prev.type = "button"; prev.disabled = g.pos === 0;
    const btns = [["lui", "Moi"], ["elle", "Toi"], ["both", "Les deux"]].map(([v, lab]) => {
      const b = h("button", "qd-choice" + (g.ans[qi] === v ? " sel" : ""), lab); b.type = "button"; b.setAttribute("aria-pressed", g.ans[qi] === v ? "true" : "false");
      b.addEventListener("click", () => {
        g.ans[qi] = v; next.disabled = false;
        btns.forEach(x => { const on = x === b; x.classList.toggle("sel", on); x.setAttribute("aria-pressed", on ? "true" : "false"); });
        const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 10, 5);
      });
      ch.appendChild(b); return b;
    });
    prev.addEventListener("click", () => { if (g.pos > 0) { g.pos--; viewQuestion(g); } });
    next.addEventListener("click", () => { if (g.ans[qi] === null) return; if (g.pos === N - 1) viewResult(g); else { g.pos++; viewQuestion(g); } });
    const acts = h("div", "qd-acts"); acts.append(prev, next);
    wrap.append(cnt, bar, cat, qt, ch, acts);
    root.appendChild(wrap);
    requestAnimationFrame(() => { bar.firstChild.style.width = ((g.pos) / N * 100) + "%"; requestAnimationFrame(() => { bar.firstChild.style.width = ((g.pos + (g.ans[qi] !== null ? 1 : 0)) / N * 100) + "%"; }); });
  }

  /* ---------- Comparaison et résultat ---------- */
  function viewResult(g) {
    const id = run, mine = getSaved();
    root.innerHTML = "";
    toTop();
    if (!mine) return viewWelcome("Mes réponses secrètes ne sont plus disponibles. Prépare-les de nouveau.");
    const same = [], diff = [];
    for (let i = 0; i < N; i++) (g.ans[i] === mine[i] ? same : diff).push(i);
    const pct = Math.round(same.length / N * 100);
    const verdict = FINAL_MSGS.find(m => pct >= m[0])[1];

    root.appendChild(h("p", "qd-kick", "Le verdict"));
    const t = h("h3", "qd-title"); t.textContent = "Notre score ❤️"; root.appendChild(t);
    root.appendChild(h("div", "qd-score", pct + " %"));
    const sub = h("p", "qd-note"); sub.textContent = "de réponses identiques"; root.appendChild(sub);
    root.appendChild(h("div", "qd-stats", `<div class="qd-stat"><b>${same.length}</b><span>Pareil</span></div><div class="qd-stat"><b>${diff.length}</b><span>Différent</span></div><div class="qd-stat"><b>${N}</b><span>Questions</span></div>`));
    const v = h("p", "qd-verdict"); v.textContent = verdict; root.appendChild(v);
    const dis = h("p", "qd-note"); dis.textContent = "Ce score est uniquement là pour s'amuser : il ne représente pas du tout notre compatibilité."; root.appendChild(dis);

    const mk = (label, idxs, showBoth) => {
      const d = h("details", "qd-det"), s = h("summary"); s.textContent = label + " (" + idxs.length + ")"; d.appendChild(s);
      const ul = h("ul");
      if (!idxs.length) { const li = h("li"); li.textContent = "Aucune question dans cette liste."; ul.appendChild(li); }
      idxs.forEach(i => {
        const li = h("li"), b = h("span"); b.textContent = QUESTIONS[i][1]; li.appendChild(b);
        const sm = h("small");
        sm.textContent = showBoth ? "Toi : " + nom(g.ans[i]) + " · Moi : " + nom(mine[i]) : "Nous avons répondu pareil : " + nom(g.ans[i]);
        li.appendChild(sm); ul.appendChild(li);
      });
      d.appendChild(ul); return d;
    };
    root.append(mk("Questions où nous avons répondu pareil", same, false), mk("Questions où nous avons répondu différemment", diff, true));

    const again = h("button", "qd-btn main", "Recommencer une partie"); again.type = "button";
    again.addEventListener("click", startGame);
    const acts = h("div", "qd-acts"); acts.appendChild(again); root.appendChild(acts);
    setTimeout(() => {
      if (id !== run) return;
      const r = v.getBoundingClientRect();
      burst(r.left + r.width * 0.25, r.top, 22); burst(r.left + r.width * 0.75, r.top, 22);
    }, 300);
  }

  /* ---------- Point d'entrée (appelé par la case 14) ---------- */
  window.showQuiDeNous = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    root = h("div", "qd");
    body.appendChild(root);
    viewWelcome();
  };
})();


/* =====================================================
   CASE 15 : TU PRÉFÈRES ? ❤️
   Chaque dilemme = [catégorie, emoji A, proposition A, emoji B, proposition B].
   Tu peux modifier, ajouter ou retirer des dilemmes ici.
===================================================== */
(function () {
  "use strict";

  const CATS = ["❤️ Amour et couple", "🌍 Voyages et aventures", "😂 Dilemmes amusants", "🍿 Goûts et loisirs", "💕 Notre avenir et nos envies"];
  const D = [
    [0, "💋", "Recevoir 100 petits bisous", "🤗", "Recevoir un énorme câlin de 10 minutes"],
    [0, "🕯️", "Une soirée romantique aux chandelles", "😂", "Une soirée à rire ensemble devant un film"],
    [0, "🎒", "Partir en week-end surprise avec moi", "🗺️", "Organiser ensemble notre prochain voyage"],
    [0, "💌", "Recevoir une lettre d'amour", "🎁", "Recevoir un cadeau surprise"],
    [0, "📵", "Passer une journée entière à deux sans téléphone", "🌙", "Passer une soirée entière à discuter jusqu'au bout de la nuit"],
    [0, "🥰", "Revivre notre premier rendez-vous", "😘", "Revivre notre premier bisou"],
    [1, "🏔️", "Partir une semaine à la montagne", "🏖️", "Partir une semaine au bord de la mer"],
    [1, "🏙️", "Visiter une grande ville inconnue", "🏡", "Découvrir un petit village plein de charme"],
    [1, "🚗", "Faire un road trip sans itinéraire", "🏨", "Partir dans un hôtel de luxe"],
    [1, "🌳", "Dormir dans une cabane dans les arbres", "🌊", "Dormir dans un hôtel avec vue sur la mer"],
    [1, "✈️", "Partir à l'autre bout du monde", "📍", "Découvrir une destination près de chez toi"],
    [1, "🎢", "Faire un voyage rempli d'activités", "🛋️", "Passer des vacances tranquilles sans programme"],
    [2, "🍕", "Ne plus jamais manger de pizza", "🍔", "Ne plus jamais manger de burgers"],
    [2, "🎤", "Chanter devant 100 personnes", "💃", "Danser devant 100 personnes"],
    [2, "⏰", "Toujours arriver 30 minutes en avance", "🐢", "Toujours avoir 15 minutes de retard"],
    [2, "😮", "Avoir le hoquet pendant une journée entière", "🤧", "Éternuer toutes les cinq minutes"],
    [2, "🎬", "Ne plus jamais regarder de films", "📺", "Ne plus jamais regarder de séries"],
    [2, "🧠", "Pouvoir lire dans les pensées", "🫥", "Pouvoir devenir invisible"],
    [3, "🍿", "Une soirée cinéma avec plein de snacks", "🎲", "Une soirée jeux de société"],
    [3, "🍽️", "Manger au restaurant", "👩‍🍳", "Cuisiner un bon repas à la maison"],
    [3, "🎧", "Écouter de la musique toute la journée", "📺", "Regarder tes séries préférées toute la journée"],
    [3, "🎸", "Aller à un concert de ton artiste préféré", "🎪", "Aller à un festival de musique"],
    [3, "🏃", "Faire une activité sportive ensemble", "🎨", "Faire une activité créative ensemble"],
    [3, "🧰", "Recevoir un cadeau utile", "🎉", "Recevoir un cadeau complètement inattendu"],
    [4, "🌾", "Vivre dans une grande maison à la campagne", "🌆", "Vivre dans un bel appartement en ville"],
    [4, "🐶", "Adopter un chien", "🐱", "Adopter un chat"],
    [4, "🏠", "Construire une maison ensemble", "🌍", "Voyager pendant un an ensemble"],
    [4, "🍷", "Avoir une soirée en amoureux chaque semaine", "🧳", "Partir en week-end en amoureux chaque mois"],
    [4, "📸", "Pouvoir revivre tous nos meilleurs souvenirs", "🔮", "Découvrir dès maintenant tous les beaux moments qui nous attendent"],
    [4, "🎀", "Me faire une surprise", "💝", "Que je te fasse une surprise"]
  ];
  const N = D.length;
  const FINAL = "Et voilà, tu as fait tous tes choix ! ❤️ Il y a des réponses auxquelles je m'attendais et d'autres qui m'ont peut-être surprise. L'essentiel, c'est qu'on puisse partager encore plein de choses ensemble !";

  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let run = 0, root;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const toTop = () => { const m = document.getElementById("modal-content"); if (m) m.scrollTop = 0; };

  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const kind = i % 3, p = h("span", "tp-fx", kind === 0 ? HEART : kind === 1 ? STAR : "");
      if (kind === 2) { p.style.width = "9px"; p.style.height = "14px"; p.style.background = cols[i % cols.length]; p.style.borderRadius = "2px"; }
      else { const s = 16 + Math.random() * 14; p.style.width = p.style.height = s + "px"; }
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 60 + Math.random() * 150;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 50}px)) scale(1) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 1, offset: 0.65 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 40}px)) scale(.8) rotate(${(Math.random() - 0.5) * 700}deg)`, opacity: 0 }
      ], { duration: 1200 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  function viewWelcome() {
    root.innerHTML = "";
    toTop();
    root.appendChild(h("p", "tp-kick", "Case 15"));
    root.appendChild(h("div", "tp-icons", "<span aria-hidden='true'>🤔</span><span aria-hidden='true'>❤️</span><span aria-hidden='true'>🤔</span>"));
    const t = h("h3", "tp-title"); t.textContent = "Tu préfères ?"; root.appendChild(t);
    const p = h("p", "tp-text"); p.textContent = "30 petits dilemmes, parfois romantiques, parfois complètement fous. À chaque fois, choisis la proposition qui te ressemble le plus. Il n'y a pas de mauvaise réponse !"; root.appendChild(p);
    const go = h("button", "tp-btn main", "C'est parti !"); go.type = "button";
    go.addEventListener("click", start);
    const acts = h("div", "tp-acts"); acts.appendChild(go); root.appendChild(acts);
  }

  function start() {
    const order = D.map((_, i) => i);
    for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    viewQuestion({ order, ans: new Array(N).fill(null), pos: 0 });
  }

  function viewQuestion(g) {
    root.innerHTML = "";
    toTop();
    const qi = g.order[g.pos], q = D[qi];
    const wrap = h("div", "tp-card-wrap");
    const cnt = h("div", "tp-count"); const left = N - g.pos - 1;
    cnt.textContent = "Dilemme " + (g.pos + 1) + " sur " + N + (left ? " · encore " + left : " · le dernier !");
    const bar = h("div", "tp-bar", "<i></i>");
    const cat = h("span", "tp-cat"); cat.textContent = CATS[q[0]];
    const qt = h("h3", "tp-q", "Tu préfères…");
    const duo = h("div", "tp-duo"); duo.setAttribute("role", "group"); duo.setAttribute("aria-label", "Choisis une proposition");
    const next = h("button", "tp-btn main", g.pos === N - 1 ? "Voir mes choix" : "Question suivante →"); next.type = "button"; next.disabled = g.ans[qi] === null;
    const prev = h("button", "tp-btn ghost", "← Précédente"); prev.type = "button"; prev.disabled = g.pos === 0;
    const opts = [0, 1].map(k => {
      const b = h("button", "tp-opt" + (k ? " b" : ""), `<span class="tp-emo" aria-hidden="true">${q[1 + k * 2]}</span><span class="tp-lab"></span>`);
      b.type = "button"; b.querySelector(".tp-lab").textContent = q[2 + k * 2];
      const paint = () => {
        const on = g.ans[qi] === k, other = g.ans[qi] !== null && !on;
        b.classList.toggle("sel", on); b.classList.toggle("off", other); b.setAttribute("aria-pressed", on ? "true" : "false");
      };
      b._paint = paint; paint();
      b.addEventListener("click", () => {
        g.ans[qi] = k; next.disabled = false; opts.forEach(o => o._paint());
        const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 9);
      });
      duo.appendChild(b); return b;
    });
    duo.appendChild(h("span", "tp-ou", "OU"));
    prev.addEventListener("click", () => { if (g.pos > 0) { g.pos--; viewQuestion(g); } });
    next.addEventListener("click", () => { if (g.ans[qi] === null) return; if (g.pos === N - 1) viewFinal(g); else { g.pos++; viewQuestion(g); } });
    const bt = h("div", "tp-bt"); bt.append(prev, next);
    wrap.append(cnt, bar, cat, qt, duo, bt);
    root.appendChild(wrap);
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.firstChild.style.width = ((g.pos + (g.ans[qi] !== null ? 1 : 0)) / N * 100) + "%"; }));
  }

  function viewFinal(g) {
    const id = run;
    root.innerHTML = "";
    toTop();
    root.appendChild(h("p", "tp-kick", "Tous tes choix"));
    const t = h("h3", "tp-title"); t.textContent = "Voilà tes préférences ❤️"; root.appendChild(t);
    const msg = h("p", "tp-final"); msg.textContent = FINAL; root.appendChild(msg);
    const recap = h("div", "tp-recap");
    CATS.forEach((c, ci) => {
      const h3 = h("div", "tp-rcat"); h3.textContent = c; recap.appendChild(h3);
      D.forEach((q, i) => {
        if (q[0] !== ci) return;
        const k = g.ans[i], it = h("div", "tp-ritem");
        const b = h("b"); b.textContent = q[1 + k * 2] + " " + q[2 + k * 2];
        const s = h("small"); s.textContent = "Plutôt que : " + q[2 + (1 - k) * 2];
        it.append(b, s); recap.appendChild(it);
      });
    });
    root.appendChild(recap);
    const again = h("button", "tp-btn main", "Recommencer le jeu"); again.type = "button";
    again.addEventListener("click", start);
    const acts = h("div", "tp-acts"); acts.appendChild(again); root.appendChild(acts);
    setTimeout(() => {
      if (id !== run) return;
      const r = msg.getBoundingClientRect();
      burst(r.left + r.width * 0.2, r.top + 10, 22); burst(r.left + r.width * 0.8, r.top + 10, 22);
    }, 250);
  }

  /* ---------- Point d'entrée (appelé par la case 15) ---------- */
  window.showTuPreferes = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    root = h("div", "tp");
    body.appendChild(root);
    viewWelcome();
  };
})();


/* =====================================================
   CASE 16 : LES 10 RAISONS POUR LESQUELLES JE T'AIME ❤️
   -> Remplace chaque [À COMPLÉTER] par ta raison (entre les guillemets).
   Tant qu'un texte contient « [À COMPLÉTER] », il s'affiche en gris italique.
   Pour aller à la ligne dans une raison, écris \n dans le texte.
===================================================== */
(function () {
  "use strict";

  const CFG_RS = CFG_ROOT.case16_dixRaisons || {};
  const RAISONS = Array.isArray(CFG_RS.raisons) ? CFG_RS.raisons : [];
  const MESSAGE_FINAL = CFG_RS.messageFinal || "Je t'aime. ❤️";

  const KEY = "raisons-decouvertes";
  const N = RAISONS.length;
  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let run = 0, root, opened, sel, els = {};
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  function burst(x, y, n, flowers) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D9A58F"], fl = ["🌸", "🌷", "🌹", "💮"];
    for (let i = 0; i < n; i++) {
      const asFlower = flowers && i % 2 === 0, p = h("span", "rs-fx", asFlower ? fl[i % fl.length] : HEART);
      const s = 16 + Math.random() * 14;
      p.style.width = p.style.height = s + "px"; p.style.fontSize = s + "px"; p.style.lineHeight = "1";
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 70 + Math.random() * 160;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${(Math.random() - 0.5) * 360}deg)`, opacity: 1, offset: 0.6 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 60}px)) scale(.8) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 0 }
      ], { duration: 1500 + Math.random() * 900, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  function build() {
    const id = run;
    root.innerHTML = "";
    root.appendChild(h("p", "rs-kick", "Case 16"));
    root.appendChild(h("div", "rs-flowers", "<span aria-hidden='true'>🌷 🌸 🌹 🌸 🌷</span>"));
    const t = h("h3", "rs-title"); t.textContent = "Les 10 raisons pour lesquelles je t'aime ❤️"; root.appendChild(t);
    const p = h("p", "rs-text", "Dix enveloppes, dix petites raisons. Ouvre-les une par une, dans l'ordre. Celles que tu as déjà ouvertes restent accessibles."); root.appendChild(p);
    const cnt = h("div", "rs-count"), bar = h("div", "rs-bar", "<i></i>");
    const grid = h("ul", "rs-grid"); grid.setAttribute("aria-label", "Les dix enveloppes");
    const panel = h("div"), final = h("div"), nextBtn = h("button", "rs-btn", "Découvrir la prochaine raison"); nextBtn.type = "button";
    const acts = h("div"); acts.appendChild(nextBtn);
    const reset = h("button", "rs-link", "Refermer toutes les enveloppes"); reset.type = "button";
    root.append(cnt, bar, grid, panel, acts, final, reset);
    els = { cnt, bar, grid, panel, final, nextBtn, reset, items: [] };

    for (let i = 0; i < N; i++) {
      const li = h("li");
      const b = h("button", "rs-env", `<span class="rs-back"></span><span class="rs-paper" aria-hidden="true">${i + 1}</span><span class="rs-front"></span><span class="rs-flap"></span><span class="rs-seal" aria-hidden="true">${HEART}</span>`);
      b.type = "button";
      b.addEventListener("click", () => onEnv(i));
      li.appendChild(b); grid.appendChild(li); els.items.push(b);
    }
    nextBtn.addEventListener("click", () => { if (opened < N) openEnv(opened, true); });
    reset.addEventListener("click", () => { opened = 0; sel = -1; store(KEY, 0); paint(); });
    paint();
  }

  function onEnv(i) {
    if (i < opened) { sel = i; showReason(i, false); paint(); }
    else if (i === opened) openEnv(i, true);
  }

  function openEnv(i, scroll) {
    if (i !== opened || i >= N) return;
    opened = i + 1; sel = i; store(KEY, opened);
    const b = els.items[i];
    paint();
    const r = b.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height / 2, 10, false);
    const id = run;
    setTimeout(() => {
      if (id !== run) return;
      showReason(i, true);
      if (scroll && els.panel.scrollIntoView) els.panel.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      if (opened === N) finish();
    }, reduce ? 0 : 750);
  }

  function showReason(i, fresh) {
    const txt = String(RAISONS[i]);
    const box = h("div", "rs-panel"); box.setAttribute("role", "status");
    box.appendChild(h("span", "rs-flw", "🌸"));
    box.appendChild(h("p", "rs-num", "Raison n° " + (i + 1)));
    const m = h("p", "rs-msg" + (txt.indexOf("[À COMPLÉTER]") >= 0 ? " ph" : "")); m.textContent = txt;
    box.appendChild(m);
    els.panel.innerHTML = ""; els.panel.appendChild(box);
    if (!fresh) box.style.animationDuration = ".3s";
  }

  function finish() {
    const f = h("div", "rs-final");
    f.appendChild(h("div", "rs-flowers", "<span aria-hidden='true'>🌸 ❤️ 🌸</span>"));
    const p = h("p"); p.textContent = MESSAGE_FINAL; f.appendChild(p);
    els.final.innerHTML = ""; els.final.appendChild(f);
    const id = run;
    setTimeout(() => {
      if (id !== run) return;
      const r = f.getBoundingClientRect();
      burst(r.left + r.width * 0.2, r.top + 30, 16, true); burst(r.left + r.width * 0.8, r.top + 30, 16, true); burst(r.left + r.width * 0.5, r.top, 14, true);
      f.scrollIntoView && f.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    }, 250);
  }

  function paint() {
    els.cnt.textContent = opened + " raison" + (opened > 1 ? "s" : "") + " découverte" + (opened > 1 ? "s" : "") + " sur " + N;
    els.bar.firstChild.style.width = (opened / N * 100) + "%";
    els.items.forEach((b, i) => {
      b.classList.toggle("open", i < opened);
      b.classList.toggle("now", i === opened);
      b.classList.toggle("locked", i > opened);
      b.classList.toggle("sel", i === sel && i < opened);
      b.disabled = i > opened;
      b.setAttribute("aria-label", i < opened ? "Raison " + (i + 1) + ", ouverte. Relire" : i === opened ? "Enveloppe " + (i + 1) + ", à ouvrir" : "Enveloppe " + (i + 1) + ", pas encore disponible");
    });
    els.nextBtn.disabled = opened >= N;
    els.nextBtn.textContent = opened === 0 ? "Découvrir la première raison" : opened >= N ? "Les dix raisons sont découvertes ❤️" : "Découvrir la prochaine raison";
    if (opened < N) els.final.innerHTML = "";
    if (sel < 0 || sel >= opened) els.panel.innerHTML = "";
    els.reset.hidden = opened === 0;
  }

  /* ---------- Point d'entrée (appelé par la case 16) ---------- */
  window.showRaisons = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    root = h("div", "rs");
    body.appendChild(root);
    const saved = Number(load(KEY, 0)) || 0;
    opened = Math.max(0, Math.min(N, Math.floor(saved)));
    sel = opened > 0 ? opened - 1 : -1;
    build();
    if (sel >= 0) showReason(sel, false);
    if (opened === N) finish();
  };
})();


/* =====================================================
   CASE 17 : NOTRE HISTOIRE EN MOTS CROISÉS ❤️
   La grille est fixe et vérifiée : les dix mots se croisent.
   Chaque mot = { w: mot sans accent, r: ligne, c: colonne, d: 0 horizontal / 1 vertical, clue: définition }.
   Tu peux modifier les définitions ici (mais pas les positions, sinon la grille ne tient plus).
===================================================== */
(function () {
  "use strict";

  const WORDS = [
    { w: "CALIN",      r: 0,  c: 6,  d: 0, clue: "Ce que l'on aime se faire quand on est ensemble." },
    { w: "COEURROUGE", r: 0,  c: 6,  d: 1, clue: "Le symbole rouge que nous utilisons souvent dans nos messages. ❤️" },
    { w: "PHOTO",      r: 1,  c: 2,  d: 0, clue: "Ce que nous prenons pour garder des souvenirs." },
    { w: "VACANCES",   r: 3,  c: 1,  d: 1, clue: "Les moments que nous attendons avec impatience pour pouvoir nous retrouver et profiter de nos moments ensemble." },
    { w: "SURNOM",     r: 4,  c: 4,  d: 0, clue: "Le petit nom que tu me donnes." },
    { w: "MANQUE",     r: 4,  c: 9,  d: 1, clue: "Ce que l'on ressent lorsque l'autre n'est pas là." },
    { w: "APPEL",      r: 4,  c: 11, d: 1, clue: "Ce que nous faisons pour entendre la voix de l'autre." },
    { w: "JAPON",      r: 6,  c: 0,  d: 0, clue: "Le pays que nous rêvons de visiter ensemble." },
    { w: "MUSIQUE",    r: 7,  c: 5,  d: 0, clue: "Ce que nous pouvons écouter ensemble." },
    { w: "MESSAGE",    r: 9,  c: 0,  d: 0, clue: "Ce que nous nous envoyons régulièrement." }
  ];
  const FINAL = "Bravo ! Tu as retrouvé tous les mots qui représentent notre couple. ❤️ Chaque mot évoque une petite partie de notre complicité, de nos habitudes, de nos goûts et de nos projets. J'ai hâte de continuer à partager tous ces moments avec toi et de créer encore plein de souvenirs ensemble.";

  /*CORE*/
  function buildGrid(words) {
    const rows = Math.max(...words.map(x => x.d === 1 ? x.r + x.w.length : x.r + 1));
    const cols = Math.max(...words.map(x => x.d === 0 ? x.c + x.w.length : x.c + 1));
    const cells = Array.from({ length: rows }, () => new Array(cols).fill(null));
    const entries = words.map((x, id) => ({ id, w: x.w, d: x.d, r: x.r, c: x.c, clue: x.clue, cells: [], n: 0 }));
    entries.forEach(e => {
      for (let i = 0; i < e.w.length; i++) {
        const r = e.d === 0 ? e.r : e.r + i, c = e.d === 0 ? e.c + i : e.c;
        if (cells[r][c] === null) cells[r][c] = { r, c, ch: e.w[i], num: 0, e: {} };
        else if (cells[r][c].ch !== e.w[i]) throw new Error("Conflit en " + r + "," + c);
        cells[r][c].e[e.d] = e; e.cells.push(cells[r][c]);
      }
    });
    let n = 0;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const cell = cells[r][c]; if (!cell) continue;
      const starts = entries.filter(e => e.r === r && e.c === c);
      if (starts.length) { n++; cell.num = n; starts.forEach(e => { e.n = n; }); }
    }
    return { rows, cols, cells, entries };
  }
  /*ENDCORE*/

  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  let run = 0;
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const kind = i % 3, p = h("span", "cw-fx", kind === 0 ? HEART : kind === 1 ? STAR : "");
      if (kind === 2) { p.style.width = "9px"; p.style.height = "14px"; p.style.background = cols[i % cols.length]; p.style.borderRadius = "2px"; }
      else { const s = 14 + Math.random() * 14; p.style.width = p.style.height = s + "px"; }
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 70 + Math.random() * 170;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 1, offset: 0.65 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 40}px)) scale(.8) rotate(${(Math.random() - 0.5) * 700}deg)`, opacity: 0 }
      ], { duration: 1300 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }

  function start(root) {
    const id = run, G = buildGrid(WORDS), { rows, cols, cells, entries } = G;
    const val = Array.from({ length: rows }, () => new Array(cols).fill(""));
    const st = Array.from({ length: rows }, () => new Array(cols).fill(""));
    let cur = { r: 0, c: 6, d: 1 }, hints = 0, won = false;
    const el = Array.from({ length: rows }, () => new Array(cols).fill(null));
    const across = entries.filter(e => e.d === 0).sort((a, b) => a.n - b.n), down = entries.filter(e => e.d === 1).sort((a, b) => a.n - b.n);
    const order = entries.slice().sort((a, b) => a.n - b.n || a.d - b.d);

    root.innerHTML = "";
    root.appendChild(h("p", "cw-kick", "Case 17"));
    const t = h("h3", "cw-title"); t.textContent = "Notre histoire en mots croisés"; root.appendChild(t);
    root.appendChild(h("p", "cw-text", "Dix mots qui nous ressemblent, à retrouver grâce aux définitions. Touche une case ou une définition, puis écris les lettres."));
    const cnt = h("div", "cw-count"), bar = h("div", "cw-bar", "<i></i>");
    const main = h("div", "cw-main");
    const board = h("div", "cw-board"), grid = h("div", "cw-grid"); grid.style.setProperty("--cols", cols);
    grid.setAttribute("role", "grid"); grid.setAttribute("aria-label", "Grille de mots croisés");
    const inp = h("input", "cw-in"); inp.type = "text"; inp.autocomplete = "off"; inp.autocapitalize = "off"; inp.spellcheck = false; inp.setAttribute("aria-label", "Saisir une lettre"); inp.setAttribute("autocorrect", "off");
    grid.appendChild(inp);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const cell = cells[r][c], d = h("div", "cw-c" + (cell ? " u" : ""));
      if (cell) {
        d.setAttribute("role", "gridcell"); d.dataset.r = r; d.dataset.c = c;
        if (cell.num) d.appendChild(h("span", "cw-n", String(cell.num)));
        d.appendChild(h("span", "cw-l"));
        d.addEventListener("click", () => pick(r, c, true));
      }
      grid.appendChild(d); el[r][c] = d;
    }
    board.appendChild(grid);
    const side = h("div", "cw-side"), sel = h("div", "cw-sel"); sel.setAttribute("aria-live", "polite");
    const clues = h("div", "cw-clues"), clueBtns = {};
    const mkList = (title, list) => {
      clues.appendChild(h("h4", "", title));
      const ol = h("ol");
      list.forEach(e => {
        const li = h("li"), b = h("button", "cw-clue", "<b></b><span></span>"); b.type = "button";
        b.querySelector("b").textContent = e.n + "."; b.querySelector("span").textContent = e.clue;
        b.addEventListener("click", () => { const c0 = e.cells.find(x => !val[x.r][x.c]) || e.cells[0]; cur = { r: c0.r, c: c0.c, d: e.d }; focusInput(); paint(); });
        li.appendChild(b); ol.appendChild(li); clueBtns[e.id] = b;
      });
      clues.appendChild(ol);
    };
    mkList("Horizontalement", across); mkList("Verticalement", down);
    side.append(sel, clues);
    main.append(board, side);
    const acts = h("div", "cw-acts");
    const bCheck = h("button", "cw-btn main", "Vérifier mes réponses"), bHint = h("button", "cw-btn ghost", "Révéler un indice"), bClear = h("button", "cw-btn ghost", "Tout effacer");
    bCheck.type = bHint.type = bClear.type = "button"; acts.append(bCheck, bHint, bClear);
    const msg = h("p", "cw-msg"); msg.setAttribute("role", "status"); msg.setAttribute("aria-live", "polite");
    const final = h("div"); final.hidden = true;
    root.append(cnt, bar, main, acts, msg, final);

    const entryAt = (r, c, d) => cells[r][c] && cells[r][c].e[d];
    const curEntry = () => entryAt(cur.r, cur.c, cur.d) || entryAt(cur.r, cur.c, 1 - cur.d);
    const solved = e => e.cells.every(x => val[x.r][x.c] === x.ch);
    function focusInput() { const e = el[cur.r][cur.c]; if (e) { inp.style.left = e.offsetLeft + "px"; inp.style.top = e.offsetTop + "px"; } inp.value = "."; try { inp.focus({ preventScroll: true }); inp.setSelectionRange(1, 1); } catch (x) {} }

    function pick(r, c, user) {
      if (!cells[r][c]) return;
      if (user && cur.r === r && cur.c === c && cells[r][c].e[0] && cells[r][c].e[1]) cur.d = 1 - cur.d;
      else if (!cells[r][c].e[cur.d]) cur.d = 1 - cur.d;
      cur.r = r; cur.c = c;
      if (user) focusInput();
      paint();
    }
    function move(step) {
      const e = curEntry(); if (!e) return;
      const i = e.cells.findIndex(x => x.r === cur.r && x.c === cur.c), j = i + step;
      if (j >= 0 && j < e.cells.length) { cur.r = e.cells[j].r; cur.c = e.cells[j].c; cur.d = e.d; }
      focusInput(); paint();
    }
    function setLetter(ch) {
      const r = cur.r, c = cur.c;
      val[r][c] = ch; st[r][c] = "";
      const e = curEntry();
      if (ch && e) { const was = solved(e); if (was) { e.cells.forEach(x => { el[x.r][x.c].classList.remove("pop"); void el[x.r][x.c].offsetWidth; el[x.r][x.c].classList.add("pop"); }); } }
      paint();
      if (ch) move(1);
      checkWin();
    }
    function onInput(ev) {
      const type = ev.inputType || "";
      if (type.indexOf("delete") === 0 || inp.value === "") {
        const r = cur.r, c = cur.c;
        if (val[r][c]) { val[r][c] = ""; st[r][c] = ""; paint(); } else { move(-1); const r2 = cur.r, c2 = cur.c; val[r2][c2] = ""; st[r2][c2] = ""; paint(); }
        inp.value = "."; try { inp.setSelectionRange(1, 1); } catch (x) {}
        return;
      }
      const raw = inp.value.replace(/\./g, "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z]/g, "");
      inp.value = "."; try { inp.setSelectionRange(1, 1); } catch (x) {}
      if (raw) setLetter(raw[raw.length - 1]);
    }
    inp.addEventListener("input", onInput);
    inp.addEventListener("keydown", ev => {
      const k = ev.key;
      if (k === "ArrowRight" || k === "ArrowLeft" || k === "ArrowDown" || k === "ArrowUp") {
        ev.preventDefault();
        const dr = k === "ArrowDown" ? 1 : k === "ArrowUp" ? -1 : 0, dc = k === "ArrowRight" ? 1 : k === "ArrowLeft" ? -1 : 0, nd = dr ? 1 : 0;
        const nr = cur.r + dr, nc = cur.c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && cells[nr][nc]) { cur.d = cells[nr][nc].e[nd] ? nd : cur.d; cur.r = nr; cur.c = nc; focusInput(); paint(); }
        else if (cells[cur.r][cur.c].e[nd] && cur.d !== nd) { cur.d = nd; paint(); }
      } else if (k === "Tab") {
        ev.preventDefault();
        const e = curEntry(), i = order.indexOf(e), n = order[(i + (ev.shiftKey ? order.length - 1 : 1)) % order.length], c0 = n.cells.find(x => !val[x.r][x.c]) || n.cells[0];
        cur = { r: c0.r, c: c0.c, d: n.d }; focusInput(); paint();
      } else if (k === " ") { ev.preventDefault(); const c = cells[cur.r][cur.c]; if (c.e[0] && c.e[1]) { cur.d = 1 - cur.d; paint(); } }
      else if (k === "Delete") { ev.preventDefault(); val[cur.r][cur.c] = ""; st[cur.r][cur.c] = ""; paint(); }
    });

    function paint() {
      const e = curEntry(), wset = new Set(e ? e.cells : []);
      let found = 0;
      entries.forEach(x => { const s = solved(x); if (s) found++; clueBtns[x.id].classList.toggle("done", s); clueBtns[x.id].classList.toggle("on", x === e); });
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const cell = cells[r][c]; if (!cell) continue;
        const d = el[r][c], l = d.querySelector(".cw-l");
        l.textContent = val[r][c];
        d.className = "cw-c u" + (wset.has(cell) ? " w" : "") + (cur.r === r && cur.c === c ? " cur" : "") + (st[r][c] ? " " + st[r][c] : "") + (d.classList.contains("pop") ? " pop" : "");
        d.setAttribute("aria-label", "Ligne " + (r + 1) + ", colonne " + (c + 1) + (val[r][c] ? ", lettre " + val[r][c] : ", vide"));
      }
      cnt.textContent = found + " mot" + (found > 1 ? "s" : "") + " trouvé" + (found > 1 ? "s" : "") + " sur " + entries.length;
      bar.firstChild.style.width = (found / entries.length * 100) + "%";
      sel.innerHTML = e ? "<b>" + e.n + (e.d === 0 ? " horizontal" : " vertical") + " · " + e.w.length + " lettres</b><br>" : "Touche une case ou une définition pour commencer.";
      if (e) sel.appendChild(document.createTextNode(e.clue));
      bHint.textContent = "Révéler un indice" + (hints ? " (" + hints + ")" : "");
    }

    function checkWin() {
      if (won || !entries.every(solved)) return;
      won = true;
      const f = h("div", "cw-final"), p = h("p"); p.textContent = FINAL; f.appendChild(p);
      const again = h("button", "cw-btn main", "Recommencer"); again.type = "button";
      again.addEventListener("click", () => start(root));
      f.appendChild(again); final.innerHTML = ""; final.appendChild(f); final.hidden = false;
      msg.textContent = "Tous les mots sont trouvés ! ❤️";
      setTimeout(() => {
        if (id !== run) return;
        const r = f.getBoundingClientRect();
        burst(r.left + r.width * 0.2, r.top + 20, 22); burst(r.left + r.width * 0.8, r.top + 20, 22); burst(r.left + r.width / 2, r.top, 18);
        f.scrollIntoView && f.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
      }, 250);
    }

    bCheck.addEventListener("click", () => {
      let ok = 0, bad = 0, empty = 0;
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const cell = cells[r][c]; if (!cell) continue;
        if (!val[r][c]) { empty++; if (st[r][c] !== "hint") st[r][c] = ""; }
        else if (val[r][c] === cell.ch) { ok++; if (st[r][c] !== "hint") st[r][c] = "ok"; }
        else { bad++; st[r][c] = "bad"; }
      }
      paint();
      msg.textContent = bad ? ok + " lettre" + (ok > 1 ? "s" : "") + " juste" + (ok > 1 ? "s" : "") + ", " + bad + " à corriger (en rouge)." : empty ? "Tout ce que tu as écrit est juste ! Il reste " + empty + " case" + (empty > 1 ? "s" : "") + " à remplir." : "Tout est juste !";
      const e = curEntry(); if (e && !bad) focusInput();
    });
    bHint.addEventListener("click", () => {
      let e = curEntry(); if (!e || solved(e)) e = order.find(x => !solved(x));
      if (!e) { msg.textContent = "Tous les mots sont déjà trouvés !"; return; }
      const todo = e.cells.filter(x => val[x.r][x.c] !== x.ch), x = todo[Math.floor(Math.random() * todo.length)];
      val[x.r][x.c] = x.ch; st[x.r][x.c] = "hint"; hints++;
      cur = { r: x.r, c: x.c, d: e.d };
      msg.textContent = "Une lettre révélée dans le mot n° " + e.n + (e.d === 0 ? " (horizontal)" : " (vertical)") + ".";
      paint(); focusInput(); checkWin();
    });
    bClear.addEventListener("click", () => {
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { val[r][c] = ""; st[r][c] = ""; }
      hints = 0; won = false; final.hidden = true; final.innerHTML = ""; msg.textContent = "Grille vidée. On recommence !"; paint();
    });
    paint();
  }

  /* ---------- Point d'entrée (appelé par la case 17) ---------- */
  window.showMotsCroises = function () {
    run++;
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    const root = h("div", "cw");
    body.appendChild(root);
    start(root);
  };
})();


(function () {
  "use strict";
  const HEART_D = "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";
  const HEART = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART_D}"/></svg>`;
  const STAR = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/></svg>`;
  const reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
  const h = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const toTop = () => { const m = document.getElementById("modal-content"); if (m) m.scrollTop = 0; };
  const shuffle = a => { const o = a.slice(); for (let i = o.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };
  const sel = (n, one, many) => n + " " + (n > 1 ? many : one);
  function burst(x, y, n) {
    if (reduce) return;
    const cols = ["#B5313F", "#E58C99", "#F4C6CC", "#D6B46A", "#D9A58F"];
    for (let i = 0; i < n; i++) {
      const kind = i % 3, p = h("span", "av-fx", kind === 0 ? HEART : kind === 1 ? STAR : "");
      if (kind === 2) { p.style.width = "9px"; p.style.height = "14px"; p.style.background = cols[i % cols.length]; p.style.borderRadius = "2px"; }
      else { const s = 14 + Math.random() * 16; p.style.width = p.style.height = s + "px"; }
      p.style.left = x + "px"; p.style.top = y + "px"; p.style.color = cols[i % cols.length];
      document.body.appendChild(p);
      const a = Math.random() * 6.283, d = 60 + Math.random() * 160;
      p.animate([
        { transform: "translate(-50%,-50%) scale(.3) rotate(0deg)", opacity: 1 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 60}px)) scale(1) rotate(${(Math.random() - 0.5) * 540}deg)`, opacity: 1, offset: 0.65 },
        { transform: `translate(calc(-50% + ${Math.cos(a) * d * 1.1}px), calc(-50% + ${Math.sin(a) * d + 40}px)) scale(.8) rotate(${(Math.random() - 0.5) * 700}deg)`, opacity: 0 }
      ], { duration: 1300 + Math.random() * 800, easing: "cubic-bezier(.2,.7,.3,1)" }).onfinish = () => p.remove();
    }
  }
  const burstAt = (el, n) => { if (!el) return; const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + Math.min(r.height / 2, 60), n); };
  window.AV = { h, toTop, shuffle, burst, burstAt, reduce, HEART, STAR, HEART_D, sel };
  window.avMount = function (cls) {
    const body = document.getElementById("modal-body");
    body.innerHTML = "";
    const root = h("div", "av " + cls);
    body.appendChild(root);
    return root;
  };
})();


/* =====================================================
   CASE 18 : NOTRE BUCKET LIST ❤️
   Modifie les idées ci-dessous : [emoji, texte]. Les idées ajoutées en jeu sont gardées dans le navigateur.
===================================================== */
(function () {
  "use strict";
  const { h, toTop, burstAt, sel } = window.AV;
  const CATS = [
    ["✈️", "Voyages et découvertes", [
      ["🇯🇵", "Visiter le Japon ensemble 🇯🇵"], ["🏙️", "Découvrir une nouvelle ville"], ["🧳", "Partir en week-end à deux"], ["🚗", "Faire un road trip"],
      ["🌍", "Partir en vacances à l'étranger"], ["🏕️", "Dormir dans un hôtel insolite"], ["🏞️", "Découvrir un endroit magnifique"], ["🗺️", "Visiter un pays que nous ne connaissons pas"]]],
    ["💕", "Moments romantiques", [
      ["🌅", "Regarder un coucher de soleil sur la plage"], ["✨", "Observer les étoiles ensemble"], ["🧺", "Faire un pique-nique romantique"], ["🫶", "Passer une journée entière rien que tous les deux"],
      ["🎆", "Fêter le Nouvel An ensemble"], ["📸", "Prendre une photo au même endroit chaque année"], ["🕯️", "Créer une tradition rien qu'à nous"], ["💌", "Écrire une lettre à ouvrir dans quelques années"]]],
    ["🎢", "Activités et aventures", [
      ["🎡", "Faire un parc d'attractions ensemble"], ["🎤", "Assister à un concert"], ["🎯", "Tester une activité que nous n'avons jamais faite"], ["📵", "Faire une journée sans téléphone"],
      ["🎪", "Aller à un festival"], ["🎲", "Faire une sortie improvisée"], ["😱", "Faire une activité qui nous fait un peu peur"], ["🎨", "Découvrir un nouveau loisir ensemble"]]],
    ["🍿", "Petits plaisirs à deux", [
      ["👩‍🍳", "Cuisiner un repas entièrement ensemble"], ["🃏", "Faire une soirée jeux"], ["🎬", "Organiser une soirée cinéma à la maison"], ["🍣", "Goûter plein de spécialités japonaises"],
      ["🛍️", "Faire une journée shopping"], ["📖", "Créer un album photo de notre couple"], ["🍕", "Faire une bataille de nourriture"], ["🛋️", "Passer une journée à ne rien prévoir"]]],
    ["🏡", "Nos rêves pour plus tard", [
      ["🏠", "Avoir notre petit chez-nous"], ["🐾", "Adopter un animal ensemble"], ["🪴", "Décorer notre intérieur à deux"], ["🏖️", "Partir en vacances chaque année"],
      ["🔁", "Créer nos propres habitudes"], ["🧸", "Construire un endroit où nous nous sentons bien"], ["🎂", "Célébrer plusieurs anniversaires de couple ensemble"], ["🌟", "Réaliser un grand projet à deux"]]]
  ];
  const FINAL = "Ce ne sont que quelques idées parmi toutes les aventures qui nous attendent. J'ai hâte de réaliser tous ces projets avec toi, de découvrir de nouveaux endroits et surtout de continuer à construire notre histoire. ❤️";
  const KEY = "bucket-state";
  let run = 0, root, S;

  const save = () => store(KEY, S);
  const baseTotal = () => CATS.reduce((n, c) => n + c[2].length, 0);
  const allIds = () => { const a = []; CATS.forEach((c, ci) => c[2].forEach((_, i) => a.push("s" + ci + "-" + i))); S.custom.forEach(c => a.push("u" + c.id)); return a; };

  function banner(n, total) {
    if (n === 0) return "";
    if (total > 0 && n === total) return "Tout est coché, quelle équipe de rêve ! ❤️";
    if (n >= 10) return "Déjà " + n + " projets réalisés ensemble : on forme vraiment une belle équipe ! ❤️";
    if (n >= 3) return "Déjà " + n + " projets réalisés ensemble, bravo à nous deux ! ❤️";
    return "";
  }

  function build() {
    const id = run;
    root.innerHTML = "";
    const els = {};   // id -> { card, done, star }
    let filter = "all";

    const top = h("div", "bl-top");
    top.innerHTML = `<p class="av-kick">Case 18</p><h3 class="av-title" style="font-size:34px;margin-bottom:4px">Notre Bucket List ❤️</h3><div class="av-count"></div><div class="av-bar"><i></i></div>`;
    const gcount = top.querySelector(".av-count"), gbar = top.querySelector(".av-bar i");
    const intro = h("p", "av-note", "Toutes les aventures que nous aimerions vivre ensemble. Garde « J'aimerais le faire » pour nos envies, passe sur « Déjà réalisé » quand c'est fait, et mets une étoile ⭐ sur tes préférées.");
    const ban = h("div", "bl-banner"); ban.hidden = true; ban.setAttribute("role", "status");
    const filters = h("div", "bl-filters");
    [["all", "Tout"], ["wish", "J'aimerais le faire"], ["done", "Déjà réalisé"], ["fav", "⭐ Favoris"]].forEach(([k, t]) => {
      const b = h("button", "bl-chip" + (k === "all" ? " on" : ""), t); b.type = "button";
      b.addEventListener("click", () => { filter = k; filters.querySelectorAll(".bl-chip").forEach(x => x.classList.toggle("on", x === b)); apply(); });
      filters.appendChild(b);
    });
    const secs = h("div");
    const fin = h("div", "av-final"); fin.innerHTML = "<p></p>"; fin.firstChild.textContent = FINAL;
    root.append(top, intro, ban, filters, secs, fin);

    function card(cid, emo, text, custom) {
      const c = h("div", "bl-card");
      c.innerHTML = `<span class="bl-emo" aria-hidden="true"></span><span class="bl-check" aria-hidden="true">✓</span><button type="button" class="bl-star" aria-label="Favori">★</button><p class="bl-txt"></p><div class="bl-seg" role="group"><button type="button" class="w">J'aimerais le faire</button><button type="button" class="d">Déjà réalisé</button></div>`;
      c.querySelector(".bl-emo").textContent = emo; c.querySelector(".bl-txt").textContent = text;
      const star = c.querySelector(".bl-star"), w = c.querySelector(".w"), d = c.querySelector(".d");
      const setDone = v => {
        const was = !!S.done[cid]; if (was === v) return;
        if (v) S.done[cid] = true; else delete S.done[cid];
        save(); refresh();
        if (v) { c.classList.remove("pulse"); void c.offsetWidth; c.classList.add("pulse"); burstAt(c, 12); }
      };
      w.addEventListener("click", () => setDone(false)); d.addEventListener("click", () => setDone(true));
      star.addEventListener("click", () => { if (S.fav[cid]) delete S.fav[cid]; else S.fav[cid] = true; save(); refresh(); });
      els[cid] = { card: c, star, w, d };
      if (custom) {
        const tools = h("div", "bl-tools"), ed = h("button", "", "✎ Modifier"), del = h("button", "", "🗑 Supprimer"); ed.type = del.type = "button";
        let t;
        del.addEventListener("click", () => {
          if (del.classList.contains("warn")) { clearTimeout(t); S.custom = S.custom.filter(x => "u" + x.id !== cid); delete S.done[cid]; delete S.fav[cid]; save(); renderCustom(); refresh(); return; }
          del.classList.add("warn"); del.textContent = "Confirmer ?"; t = setTimeout(() => { del.classList.remove("warn"); del.textContent = "🗑 Supprimer"; }, 3000);
        });
        ed.addEventListener("click", () => {
          const p = c.querySelector(".bl-txt"), cur = S.custom.find(x => "u" + x.id === cid);
          const box = h("div", "bl-edit"), inp = h("input", "bl-in"); inp.value = cur.t; inp.maxLength = 120; inp.setAttribute("aria-label", "Modifier l'idée");
          const ok = h("button", "av-btn main", "Enregistrer"); ok.type = "button"; ok.style.minHeight = "42px"; ok.style.padding = "8px 14px";
          const go = () => { const v = inp.value.trim(); if (!v) return; cur.t = v; save(); renderCustom(); refresh(); };
          ok.addEventListener("click", go); inp.addEventListener("keydown", e => { if (e.key === "Enter") go(); });
          box.append(inp, ok); p.replaceWith(box); inp.focus(); ed.disabled = true;
        });
        tools.append(ed, del); c.appendChild(tools);
      }
      return c;
    }

    function section(emo, title, key) {
      const s = h("section", "bl-sec"), head = h("div", "bl-sechead");
      head.innerHTML = `<span aria-hidden="true" style="font-size:24px"></span><h4></h4><span class="bl-secprog"></span><div class="bl-mini"><i></i></div>`;
      head.firstChild.textContent = emo; head.querySelector("h4").textContent = title;
      const grid = h("div", "bl-cards"); s.append(head, grid); s._k = key; s._head = head; s._grid = grid;
      return s;
    }

    const sections = [];
    CATS.forEach((c, ci) => {
      const s = section(c[0], c[1], "c" + ci); const ids = [];
      c[2].forEach((it, i) => { const cid = "s" + ci + "-" + i; ids.push(cid); s._grid.appendChild(card(cid, it[0], it[1], false)); });
      s._ids = () => ids; secs.appendChild(s); sections.push(s);
    });

    /* catégorie personnalisée */
    const cs = section("💫", "Nos propres idées", "u");
    cs._ids = () => S.custom.map(x => "u" + x.id);
    const form = h("form", "bl-form"); form.setAttribute("aria-label", "Ajouter une idée");
    const inp = h("input", "bl-in"); inp.placeholder = "Une nouvelle idée à ajouter…"; inp.maxLength = 120; inp.setAttribute("aria-label", "Nouvelle idée");
    const add = h("button", "av-btn main", "Ajouter"); add.type = "submit"; add.style.minHeight = "46px";
    form.append(inp, add);
    form.addEventListener("submit", e => {
      e.preventDefault(); const v = inp.value.trim(); if (!v) return;
      S.custom.push({ id: Date.now().toString(36) + Math.floor(Math.random() * 99), t: v }); inp.value = ""; save(); renderCustom(); refresh();
    });
    cs.insertBefore(form, cs._grid); secs.appendChild(cs); sections.push(cs);
    const empty = h("p", "bl-empty", "Aucune idée ajoutée pour l'instant. Écris la tienne juste au-dessus !");
    cs.appendChild(empty);

    function renderCustom() {
      cs._grid.innerHTML = "";
      S.custom.forEach(x => { const cid = "u" + x.id; cs._grid.appendChild(card(cid, "💫", x.t, true)); });
      empty.hidden = S.custom.length > 0;
    }

    function refresh() {
      const ids = allIds(), total = ids.length, n = ids.filter(i => S.done[i]).length;
      gcount.textContent = sel(n, "projet réalisé", "projets réalisés") + " sur " + total;
      gbar.style.width = (total ? n / total * 100 : 0) + "%";
      const msg = banner(n, total); ban.hidden = !msg; ban.textContent = msg;
      Object.keys(els).forEach(cid => {
        const e = els[cid], dn = !!S.done[cid];
        e.card.classList.toggle("done", dn);
        e.w.classList.toggle("on", !dn); e.d.classList.toggle("on", dn); e.d.classList.toggle("dn", dn);
        e.w.setAttribute("aria-pressed", String(!dn)); e.d.setAttribute("aria-pressed", String(dn));
        e.star.classList.toggle("on", !!S.fav[cid]); e.star.setAttribute("aria-pressed", String(!!S.fav[cid]));
        e.star.setAttribute("aria-label", S.fav[cid] ? "Retirer des favoris" : "Mettre en favori");
      });
      sections.forEach(s => {
        const sid = s._ids(), k = sid.filter(i => S.done[i]).length;
        s._head.querySelector(".bl-secprog").textContent = k + " / " + sid.length;
        s._head.querySelector(".bl-mini i").style.width = (sid.length ? k / sid.length * 100 : 0) + "%";
      });
      apply();
    }
    function apply() {
      Object.keys(els).forEach(cid => {
        const dn = !!S.done[cid], fv = !!S.fav[cid];
        els[cid].card.hidden = !(filter === "all" || (filter === "wish" && !dn) || (filter === "done" && dn) || (filter === "fav" && fv));
      });
      sections.forEach(s => {
        if (s === cs) { empty.hidden = S.custom.length > 0 || filter !== "all"; form.hidden = filter !== "all"; s.hidden = filter !== "all" && !s._ids().some(i => !els[i].card.hidden); return; }
        s.hidden = !s._ids().some(i => !els[i].card.hidden);
      });
    }
    renderCustom(); refresh();
  }

  window.showBucketList = function () {
    run++;
    root = window.avMount("bl");
    const saved = load(KEY, null);
    S = { done: {}, fav: {}, custom: [] };
    if (saved && typeof saved === "object") {
      S.done = saved.done && typeof saved.done === "object" ? saved.done : {};
      S.fav = saved.fav && typeof saved.fav === "object" ? saved.fav : {};
      S.custom = Array.isArray(saved.custom) ? saved.custom.filter(x => x && typeof x.t === "string" && x.id != null) : [];
    }
    toTop(); build();
  };
})();


/* =====================================================
   CASE 19 : NOS QUESTIONS SANS FILTRE ❤️
   Modifie les questions ci-dessous (elles sont mélangées à chaque partie).
===================================================== */
(function () {
  "use strict";
  const { h, toTop, shuffle, burst, reduce, sel } = window.AV;
  const CATS = [
    ["😂", "Questions amusantes", [
      "Quelle est la chose la plus ridicule que tu aies faite pour me plaire ?", "Quelle habitude chez moi te fait rire ?", "Si notre couple était une série, quel serait son titre ?",
      "Quelle serait notre plus grosse dispute pour une raison complètement absurde ?", "Si nous étions coincés sur une île déserte, qui serait le plus utile ?", "Quelle est la chose que je fais et que tu pourrais reconnaître entre mille ?"]],
    ["❤️", "Amour et sentiments", [
      "À quel moment as-tu compris que tu avais vraiment des sentiments pour moi ?", "Qu'est-ce qui te plaît le plus dans notre relation ?", "Quel est ton souvenir préféré avec moi ?",
      "Qu'est-ce qui te fait te sentir aimé ?", "Quelle petite attention de ma part te touche particulièrement ?", "Qu'est-ce que tu aimerais que nous fassions plus souvent ensemble ?"]],
    ["🫣", "Questions un peu gênantes", [
      "Quelle a été ta première impression de moi ?", "As-tu déjà été jaloux sans me le dire ?", "Quelle est la chose la plus embarrassante qui te soit arrivée devant moi ?",
      "As-tu déjà préparé une phrase dans ta tête avant de m'envoyer un message ?", "Quelle est la chose que tu n'oses pas toujours me demander ?", "As-tu déjà fait semblant d'aimer quelque chose pour me faire plaisir ?"]],
    ["🌙", "Questions profondes", [
      "Qu'est-ce qui te fait le plus peur dans une relation ?", "Qu'est-ce que tu aimerais que je comprenne mieux chez toi ?", "Quelle est ta plus grande peur pour l'avenir ?",
      "Qu'est-ce qui te rassure lorsque nous sommes loin l'un de l'autre ?", "Qu'est-ce que tu aimerais améliorer dans notre communication ?", "Pour toi, qu'est-ce qui fait durer un couple ?"]],
    ["💍", "Notre avenir", [
      "Où aimerais-tu partir avec moi ?", "Comment imagines-tu notre quotidien dans cinq ans ?", "Quelle tradition aimerais-tu créer ensemble ?",
      "Quel projet aimerais-tu absolument réaliser avec moi ?", "Quel serait notre week-end idéal ?", "Quelle est une chose que tu aimerais absolument vivre avec moi au moins une fois ?"]]
  ];
  const FINAL = "J'espère que ces petites questions t'auront permis de réfléchir, de sourire et peut-être même de découvrir de nouvelles choses sur nous. Il y a encore tellement de choses à apprendre l'un sur l'autre. ❤️";
  const QS = [];
  CATS.forEach((c, ci) => c[2].forEach(q => QS.push({ ci, q })));
  const N = QS.length;
  let run = 0, root;

  function start() {
    const g = { order: shuffle(QS.map((_, i) => i)), pos: 0, st: new Array(N).fill(null), back: false };
    view(g);
  }

  function view(g) {
    root.innerHTML = "";
    toTop();
    const qi = g.order[g.pos], q = QS[qi], c = CATS[q.ci];
    const head = h("div");
    head.innerHTML = `<p class="av-kick">Case 19</p><h3 class="av-title" style="font-size:34px;margin-bottom:2px">Nos questions sans filtre ❤️</h3><div class="av-count"></div><div class="av-bar"><i></i></div>`;
    head.querySelector(".av-count").textContent = "Question " + (g.pos + 1) + " sur " + N;
    const bar = head.querySelector(".av-bar i");
    const stage = h("div", "qs-stage");
    const stars = h("div", "qs-stars"); stars.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 14; i++) { const s = h("span", "", i % 3 ? "✦" : "♥"); s.style.left = (Math.random() * 96) + "%"; s.style.top = (Math.random() * 96) + "%"; s.style.animationDelay = (Math.random() * 3) + "s"; stars.appendChild(s); }
    const card = h("div", "qs-card" + (g.back ? " back" : ""));
    const pill = h("span", "qs-pill"); pill.textContent = c[0] + " " + c[1];
    const qt = h("p", "qs-q" + (q.q.length > 70 ? " long" : "")); qt.textContent = q.q;
    const hint = h("p", "qs-hint", "Prends le temps d'y réfléchir, à voix haute ou dans ta tête. Il n'y a pas de bonne réponse.");
    card.append(pill, qt, hint);
    stage.append(stars, card);
    const prev = h("button", "av-btn ghost", "← Précédente"); prev.type = "button"; prev.disabled = g.pos === 0;
    const skip = h("button", "av-btn ghost", "Passer cette question"); skip.type = "button";
    const next = h("button", "av-btn main", g.pos === N - 1 ? "Voir le bilan" : "Question suivante →"); next.type = "button";
    const nav = h("div", "qs-nav"); nav.append(prev, skip, next);
    root.append(head, stage, nav);
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = (g.pos / N * 100) + "%"; }));
    const go = d => { g.back = d < 0; g.pos += d; if (g.pos >= N) final(g); else view(g); };
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => { g.st[qi] = "seen"; go(1); });
    skip.addEventListener("click", () => { if (g.st[qi] !== "seen") g.st[qi] = "skip"; go(1); });
  }

  function final(g) {
    const id = run;
    root.innerHTML = "";
    toTop();
    const seenN = g.st.filter(s => s === "seen").length, skipN = g.st.filter(s => s === "skip").length;
    root.appendChild(h("p", "av-kick", "Bilan"));
    const t = h("h3", "av-title"); t.textContent = "Nos questions sans filtre ❤️"; root.appendChild(t);
    const sub = h("p", "av-note"); sub.textContent = sel(seenN, "question parcourue", "questions parcourues") + (skipN ? " · " + sel(skipN, "passée", "passées") : "") + " sur " + N + ". Tu peux en reparler tous les deux quand tu veux."; root.appendChild(sub);
    const sum = h("div", "qs-sum");
    CATS.forEach((c, ci) => {
      const ids = QS.map((q, i) => (q.ci === ci ? i : -1)).filter(i => i >= 0);
      const k = ids.filter(i => g.st[i] === "seen").length, s = ids.filter(i => g.st[i] === "skip").length;
      const row = h("div", "qs-row");
      row.innerHTML = `<b></b><span></span><div class="bar"><i style="width:${k / ids.length * 100}%"></i></div>`;
      row.querySelector("b").textContent = c[0] + " " + c[1];
      row.querySelector("span").textContent = k + "/" + ids.length + " parcourues" + (s ? " · " + s + " passée" + (s > 1 ? "s" : "") : "");
      sum.appendChild(row);
    });
    root.appendChild(sum);
    const f = h("div", "av-final"); f.appendChild(h("p")); f.firstChild.textContent = FINAL; root.appendChild(f);
    const acts = h("div", "av-acts"), again = h("button", "av-btn main", "Recommencer"); again.type = "button";
    const back = h("button", "av-btn ghost", "← Revoir les questions"); back.type = "button";
    again.addEventListener("click", start);
    back.addEventListener("click", () => { g.pos = N - 1; g.back = true; view(g); });
    acts.append(back, again); root.appendChild(acts);
    setTimeout(() => { if (id !== run) return; const r = f.getBoundingClientRect(); burst(r.left + r.width * 0.25, r.top + 20, 18); burst(r.left + r.width * 0.75, r.top + 20, 18); }, 250);
  }

  window.showQuestions = function () {
    run++;
    root = window.avMount("qs");
    root.appendChild(h("p", "av-kick", "Case 19"));
    root.appendChild(h("div", "av-icons", "<span aria-hidden='true'>🌙</span><span aria-hidden='true'>❤️</span><span aria-hidden='true'>✨</span>"));
    const t = h("h3", "av-title"); t.textContent = "Nos questions sans filtre ❤️"; root.appendChild(t);
    root.appendChild(h("p", "av-text", "30 questions pour mieux se connaître, rire un peu, parler de nous et peut-être se dire des choses qu'on ne s'est jamais dites. Joue à ton rythme : il n'y a ni bonne ni mauvaise réponse, et tu peux répondre à voix haute ou dans ta tête."));
    const go = h("button", "av-btn main", "Commencer"); go.type = "button"; go.addEventListener("click", start);
    const acts = h("div", "av-acts"); acts.appendChild(go); root.appendChild(acts);
  };
})();


/* =====================================================
   CASE 21 : DEVINE MES RÉPONSES ❤️

   ============  MES VRAIES RÉPONSES À COMPLÉTER  ============
   Pour chaque question :
     - "bonne"       : le numéro de ta vraie réponse parmi les propositions, en partant de 0
                       (0 = la première, 1 = la deuxième, 2 = la troisième, 3 = la quatrième).
                       Laisse null tant que tu n'as pas choisi : la question n'est alors pas comptée.
     - "commentaire" : un petit mot facultatif affiché après la réponse (laisse "" pour ne rien afficher).
   Tu peux aussi modifier les propositions (options) si elles ne te conviennent pas.
   Je n'ai renseigné aucune de tes vraies réponses.
===================================================== */
(function () {
  "use strict";
  const { h, toTop, burst, reduce, sel } = window.AV;

  const MES_VRAIES_REPONSES = Array.isArray(CFG_ROOT.case21_devineMesReponses) ? CFG_ROOT.case21_devineMesReponses : [];
  /* ============  FIN DE LA PARTIE À COMPLÉTER  ============ */

  const QS = MES_VRAIES_REPONSES, N = QS.length;
  const OK_MSGS = ["Bien vu, tu me connais ! 🎉", "Bingo ! Tu as tout compris. ❤️", "Exactement ! Je suis impressionnée. 😍"];
  const KO_MSGS = ["Raté… mais c'était mignon d'essayer ! 😂", "Oups ! Il va falloir réviser. 🙈", "Pas tout à fait, mais je te pardonne. 😘"];
  const real = q => (Number.isInteger(q.bonne) && q.bonne >= 0 && q.bonne < q.options.length ? q.bonne : null);
  let run = 0, root;

  function start() { view({ pos: 0, ch: new Array(N).fill(null), done: new Array(N).fill(false) }); }

  function view(g) {
    root.innerHTML = "";
    toTop();
    const q = QS[g.pos], rb = real(q);
    const head = h("div");
    head.innerHTML = `<p class="av-kick">Case 21</p><div class="av-count"></div><div class="av-bar"><i></i></div>`;
    head.querySelector(".av-count").textContent = "Question " + (g.pos + 1) + " sur " + N;
    const bar = head.querySelector(".av-bar i");
    const wrap = h("div", "dr-wrap");
    const cat = h("span", "av-cat"); cat.textContent = q.cat;
    const qt = h("h3", "dr-q"); qt.textContent = q.q;
    const ans = h("div", "dr-ans" + (q.options.length === 2 ? " two" : "")); ans.setAttribute("role", "group"); ans.setAttribute("aria-label", "Propositions");
    const res = h("div"); res.hidden = true; res.setAttribute("role", "status");
    const ok = h("button", "av-btn main", "Valider mon choix"); ok.type = "button"; ok.disabled = g.ch[g.pos] === null || g.done[g.pos];
    const next = h("button", "av-btn main", g.pos === N - 1 ? "Voir mon résultat" : "Question suivante →"); next.type = "button"; next.hidden = true;
    const acts = h("div", "av-acts"); acts.append(ok, next);
    const btns = q.options.map((o, i) => {
      const b = h("button", "dr-a" + (g.ch[g.pos] === i ? " sel" : ""), `<span></span><span class="tag"></span>`); b.type = "button";
      b.firstChild.textContent = o; b.setAttribute("aria-pressed", String(g.ch[g.pos] === i));
      b.addEventListener("click", () => { if (g.done[g.pos]) return; g.ch[g.pos] = i; btns.forEach((x, j) => { x.classList.toggle("sel", j === i); x.setAttribute("aria-pressed", String(j === i)); }); ok.disabled = false; });
      ans.appendChild(b); return b;
    });
    function reveal(first) {
      ok.hidden = true; next.hidden = false;
      btns.forEach((b, i) => {
        b.disabled = true; b.classList.remove("sel");
        const tag = b.querySelector(".tag");
        if (rb !== null) {
          if (i === rb) { b.classList.add("real"); tag.textContent = i === g.ch[g.pos] ? "Ma vraie réponse · ta réponse" : "Ma vraie réponse"; }
          else if (i === g.ch[g.pos]) { b.classList.add("miss"); tag.textContent = "Ta réponse"; }
          else b.classList.add("dim");
        } else if (i === g.ch[g.pos]) { b.classList.add("sel"); tag.textContent = "Ta réponse"; }
      });
      res.hidden = false; res.innerHTML = "";
      const good = rb !== null && g.ch[g.pos] === rb;
      res.className = "dr-res " + (rb === null ? "tbd" : good ? "ok" : "ko");
      const b = h("b"); b.textContent = rb === null ? "Ma réponse reste à compléter 😉" : good ? OK_MSGS[g.pos % OK_MSGS.length] : KO_MSGS[g.pos % KO_MSGS.length];
      res.appendChild(b);
      if (rb === null) res.appendChild(h("p", "", "Cette question n'est pas comptée dans ton score."));
      else if (!good) { const p = h("p"); p.textContent = "Ma vraie réponse : " + q.options[rb] + "."; res.appendChild(p); }
      if (q.commentaire && q.commentaire.trim()) { const c = h("p", "com"); c.textContent = "« " + q.commentaire.trim() + " »"; res.appendChild(c); }
      if (first && good) { const r = res.getBoundingClientRect(); burst(r.left + r.width / 2, r.top, 16); }
    }
    ok.addEventListener("click", () => {
      if (g.ch[g.pos] === null) return; g.done[g.pos] = true; reveal(true);
      res.scrollIntoView && res.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    });
    next.addEventListener("click", () => { g.pos++; if (g.pos >= N) result(g); else view(g); });
    wrap.append(cat, qt, ans, res);
    root.append(head, wrap, acts);
    if (g.done[g.pos]) reveal(false);
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = ((g.pos + (g.done[g.pos] ? 1 : 0)) / N * 100) + "%"; }));
  }

  function result(g) {
    const id = run;
    root.innerHTML = "";
    toTop();
    let good = 0, bad = 0, tbd = 0;
    QS.forEach((q, i) => { const rb = real(q); if (rb === null) tbd++; else if (g.ch[i] === rb) good++; else bad++; });
    const counted = good + bad, pct = counted ? Math.round(good / counted * 100) : 0;
    root.appendChild(h("p", "av-kick", "Ton résultat"));
    const t = h("h3", "av-title"); t.textContent = "Devine mes réponses ❤️"; root.appendChild(t);
    if (!counted) {
      root.appendChild(h("p", "av-text", "Aucune de mes vraies réponses n'est encore renseignée, donc je ne peux pas calculer ton score. Reviens quand j'aurai complété mes réponses ! 😉"));
    } else {
      root.appendChild(h("div", "dr-stats", `<div class="dr-stat"><b>${good}</b><span>Bonnes</span></div><div class="dr-stat"><b>${bad}</b><span>Mauvaises</span></div><div class="dr-stat"><b>${pct} %</b><span>Réussite</span></div>`));
      const v = h("p", "dr-verdict");
      v.textContent = pct >= 70 ? "Mais tu me connais par cœur ! Je suis impressionnée. ❤️" : pct >= 40 ? "Tu as encore quelques petites choses à apprendre sur moi… Heureusement, tu as toute la vie pour le faire !" : "Oups ! Il va falloir être un peu plus attentif à ta chérie ! 😂";
      root.appendChild(v);
    }
    if (tbd && counted) root.appendChild(h("p", "av-note", sel(tbd, "question n'est pas encore renseignée et n'est donc pas comptée", "questions ne sont pas encore renseignées et ne sont donc pas comptées") + "."));
    const rec = h("div", "dr-recap");
    QS.forEach((q, i) => {
      const rb = real(q), it = h("div", "dr-item" + (rb === null ? "" : g.ch[i] === rb ? " ok" : " ko"));
      const b = h("span"); b.textContent = (rb === null ? "• " : g.ch[i] === rb ? "✅ " : "❌ ") + q.q; it.appendChild(b);
      const s = h("small"); s.textContent = "Ta réponse : " + q.options[g.ch[i]] + (rb === null ? " · ma réponse : à compléter" : g.ch[i] === rb ? "" : " · ma réponse : " + q.options[rb]); it.appendChild(s);
      rec.appendChild(it);
    });
    root.appendChild(rec);
    const acts = h("div", "av-acts"), again = h("button", "av-btn main", "Recommencer le jeu"); again.type = "button"; again.addEventListener("click", start);
    acts.appendChild(again); root.appendChild(acts);
    if (counted && pct >= 40) setTimeout(() => { if (id !== run) return; burst(window.innerWidth * 0.3, window.innerHeight * 0.3, 18); burst(window.innerWidth * 0.7, window.innerHeight * 0.3, 18); }, 250);
  }

  window.showDevineReponses = function () {
    run++;
    root = window.avMount("dr");
    root.appendChild(h("p", "av-kick", "Case 21"));
    root.appendChild(h("div", "av-icons", "<span aria-hidden='true'>🤔</span><span aria-hidden='true'>❤️</span><span aria-hidden='true'>🔮</span>"));
    const t = h("h3", "av-title"); t.textContent = "Devine mes réponses ❤️"; root.appendChild(t);
    root.appendChild(h("p", "av-text", "Pour chaque question, devine ce que ta copine aurait répondu. Choisis, valide, et découvre ma vraie réponse !"));
    const go = h("button", "av-btn main", "C'est parti !"); go.type = "button"; go.addEventListener("click", start);
    const acts = h("div", "av-acts"); acts.appendChild(go); root.appendChild(acts);
  };
})();


/* =====================================================
   CASE 20 : QUEL GENRE DE COUPLE SOMMES-NOUS ? ❤️
   Chaque réponse = [texte, profil, (deuxième profil facultatif)] et rapporte 1 point par profil.
   Profils : A aventuriers, F fusionnels, R complices rigolos, M romantiques, G gourmands, V rêveurs ambitieux.
===================================================== */
(function () {
  "use strict";
  const { h, toTop, burst, reduce, sel } = window.AV;
  const PROFILS = {
    A: { e: "🌍", t: "Les aventuriers", bg: "linear-gradient(150deg,#D9704A,#B5313F)", d: "Vous aimez découvrir, bouger et vivre de nouvelles expériences.", p: "Avec vous, pas question de s'ennuyer : un nouvel endroit, une idée un peu folle, et c'est parti. Vous transformez chaque sortie en petite expédition, et vos plus beaux souvenirs sont ceux que personne n'avait prévus.", c: ["Toujours partants pour une nouvelle découverte", "Une belle énergie à deux", "Des souvenirs qui sortent de l'ordinaire"] },
    F: { e: "💕", t: "Les amoureux fusionnels", bg: "linear-gradient(150deg,#E58C99,#B5313F)", d: "Vous adorez passer du temps ensemble et profiter de votre petite bulle.", p: "Quand vous êtes ensemble, le reste du monde peut attendre. Votre force : vous vous sentez bien, simplement côte à côte, dans votre cocon à vous où tout est doux et évident.", c: ["Une vraie bulle à deux", "Un confort et une tendresse du quotidien", "Des moments simples qui comptent énormément"] },
    R: { e: "😂", t: "Les complices rigolos", bg: "linear-gradient(150deg,#E9A23B,#C9552F)", d: "Les taquineries, les fous rires et les délires font partie de votre quotidien.", p: "Chez vous, on se chambre avec amour et on rit pour un rien. Vos blagues que personne d'autre ne comprend sont votre petit langage secret, et votre complicité se voit dès que vous vous regardez.", c: ["Des fous rires à n'importe quel moment", "Des private jokes rien qu'à vous", "Une complicité qui rend tout plus léger"] },
    M: { e: "🌹", t: "Les romantiques", bg: "linear-gradient(150deg,#C7506A,#8E2230)", d: "Vous aimez les petites attentions, les moments tendres et les surprises.", p: "Un petit mot, un geste, une surprise au bon moment : vous savez rendre les choses spéciales. Votre histoire est faite de tendresse et d'attentions qui se remarquent.", c: ["Des attentions qui font fondre", "Un goût pour les moments tendres", "L'art de faire des surprises"] },
    G: { e: "🍓", t: "Les gourmands épicuriens", bg: "linear-gradient(150deg,#D6567A,#9B2B4F)", d: "Vous aimez partager des repas, découvrir de nouvelles saveurs et profiter des plaisirs simples.", p: "Pour vous, un bon repas à deux est un vrai rendez-vous. Vous aimez goûter, partager, cuisiner ensemble et savourer les petits plaisirs, et c'est souvent autour d'une table que naissent vos meilleurs moments.", c: ["Un bon repas vaut toutes les sorties", "La curiosité de goûter de nouvelles choses", "Le plaisir des petits bonheurs simples"] },
    V: { e: "✨", t: "Les rêveurs ambitieux", bg: "linear-gradient(150deg,#8A6FB5,#B5313F)", d: "Vous aimez imaginer votre avenir et construire de beaux projets ensemble.", p: "Vous regardez loin, et vous le faites à deux. Un voyage à préparer, un chez-vous à imaginer, un grand projet : vous avez toujours une belle idée en tête pour la suite de votre histoire.", c: ["Plein de projets à vivre ensemble", "Une belle façon de regarder vers l'avenir", "L'envie de construire quelque chose de beau"] }
  };
  const KEYS = Object.keys(PROFILS);
  const QS = [
    ["Notre rendez-vous idéal serait plutôt :", [["Une aventure et une activité originale.", "A"], ["Une journée tranquille à deux.", "F"], ["Une sortie romantique.", "M"], ["Une activité amusante avec plein de surprises.", "R"]]],
    ["Quand nous sommes ensemble, nous préférons :", [["Découvrir de nouveaux endroits.", "A"], ["Rester tranquillement dans notre bulle.", "F"], ["Faire plein d'activités.", "R", "A"], ["Alterner entre sorties et moments cocooning.", "V", "F"]]],
    ["Notre plus grande qualité en tant que couple est :", [["Notre complicité.", "F", "V"], ["Notre humour.", "R"], ["Notre tendresse.", "M"], ["Notre spontanéité.", "A"]]],
    ["Si nous avions un week-end libre, nous choisirions :", [["Partir quelque part sur un coup de tête.", "A"], ["Organiser un petit voyage.", "V"], ["Rester ensemble à la maison.", "F"], ["Prévoir plein d'activités.", "R", "V"]]],
    ["Dans notre couple, nous sommes plutôt :", [["Très câlins.", "F", "M"], ["Très taquins.", "R"], ["Très romantiques.", "M"], ["Un mélange de tout cela.", "G", "V"]]],
    ["Pour un dîner à deux, nous choisirions plutôt :", [["Tester un restaurant jamais essayé.", "G", "A"], ["Cuisiner ensemble à la maison.", "G", "F"], ["Un dîner aux chandelles.", "M"], ["Un repas où l'on rigole pour tout.", "R"]]],
    ["Une petite attention qui nous ressemble :", [["Un petit mot glissé quelque part.", "M"], ["Son snack préféré rapporté sans prévenir.", "G"], ["Un mème ou une blague envoyée au bon moment.", "R"], ["Une idée de projet à réaliser ensemble.", "V"]]],
    ["Un vendredi soir parfait, c'est :", [["Un film sous un plaid.", "F"], ["Un jeu où l'on se chambre sans pitié.", "R"], ["Un endroit que nous ne connaissons pas.", "A"], ["Une recette à tester à deux.", "G"]]],
    ["En voyage, nous adorons :", [["Sortir des sentiers battus.", "A"], ["Goûter toutes les spécialités locales.", "G"], ["Se promener main dans la main.", "M"], ["Imaginer comment ce serait d'y vivre.", "V"]]],
    ["Dans cinq ans, nous nous voyons :", [["Dans un petit nid rien qu'à nous.", "F"], ["En plein dans un beau projet commun.", "V"], ["Dans un pays que nous ne connaissons pas encore.", "A"], ["Avec plein de traditions et de souvenirs.", "M"]]],
    ["Nos messages sont surtout remplis de :", [["Mèmes, vocaux et délires.", "R"], ["Mots doux et cœurs.", "M"], ["Photos de ce que nous mangeons.", "G"], ["Idées de projets et de voyages.", "V"]]],
    ["Pour nous réconcilier après un petit désaccord :", [["Un long câlin sans rien dire.", "F"], ["Une blague pour détendre l'ambiance.", "R"], ["Un geste tendre ou un petit mot.", "M"], ["Un bon plat que l'autre adore.", "G"]]],
    ["Notre galerie photo est surtout pleine de :", [["Captures d'écran d'idées et de projets.", "V"], ["Selfies tendres et moments à deux.", "M"], ["Grimaces et photos ratées.", "R"], ["Plats et desserts.", "G"]]],
    ["Notre rêve commun serait de :", [["Avoir un chez-nous bien douillet.", "F"], ["Faire le tour du monde.", "A"], ["Réaliser un grand projet à deux.", "V"], ["Cuisiner pour toute notre famille et nos amis.", "G"]]],
    ["Pour fêter un anniversaire de couple, nous voudrions :", [["Partir en voyage.", "A", "V"], ["Une surprise pleine d'attentions.", "M"], ["Un grand repas qui dure des heures.", "G"], ["Une soirée complètement délirante.", "R"]]]
  ];
  const N = QS.length;
  const FINAL = "Peu importe le type de couple que nous sommes, le plus important reste que nous écrivons notre histoire à notre façon. Et j'espère qu'il nous reste encore plein de belles aventures à vivre ensemble. ❤️";
  let run = 0, root;

  function start() { view({ pos: 0, ans: new Array(N).fill(null), back: false }); }

  function view(g) {
    root.innerHTML = "";
    toTop();
    const q = QS[g.pos];
    const head = h("div");
    head.innerHTML = `<p class="av-kick">Case 20</p><div class="av-count"></div><div class="av-bar"><i></i></div>`;
    head.querySelector(".av-count").textContent = "Question " + (g.pos + 1) + " sur " + N;
    const bar = head.querySelector(".av-bar i");
    const wrap = h("div", "qc-wrap");
    const qt = h("h3", "qc-q"); qt.textContent = q[0];
    const ans = h("div", "qc-ans"); ans.setAttribute("role", "group"); ans.setAttribute("aria-label", "Réponses possibles");
    const prev = h("button", "av-btn ghost", "← Précédente"); prev.type = "button"; prev.disabled = g.pos === 0;
    let locked = false;
    const btns = q[1].map((a, i) => {
      const b = h("button", "qc-a" + (g.ans[g.pos] === i ? " sel" : ""), `<i>${"ABCD"[i]}</i><span></span>`); b.type = "button";
      b.querySelector("span").textContent = a[0]; b.setAttribute("aria-pressed", String(g.ans[g.pos] === i));
      b.addEventListener("click", () => {
        if (locked) return; locked = true; g.ans[g.pos] = i;
        btns.forEach(x => { x.classList.toggle("sel", x === b); x.classList.toggle("off", x !== b); x.setAttribute("aria-pressed", String(x === b)); });
        const r = b.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 7);
        setTimeout(() => { g.back = false; g.pos++; if (g.pos >= N) result(g); else view(g); }, reduce ? 150 : 750);
      });
      ans.appendChild(b); return b;
    });
    prev.addEventListener("click", () => { if (g.pos > 0) { g.pos--; view(g); } });
    wrap.append(qt, ans);
    const acts = h("div", "av-acts"); acts.appendChild(prev);
    root.append(head, wrap, acts);
    requestAnimationFrame(() => requestAnimationFrame(() => { bar.style.width = (g.pos / N * 100) + "%"; }));
  }

  function result(g) {
    const id = run;
    root.innerHTML = "";
    toTop();
    const pts = {}; KEYS.forEach(k => { pts[k] = 0; });
    g.ans.forEach((ai, qi) => { const a = QS[qi][1][ai]; for (let i = 1; i < a.length; i++) pts[a[i]]++; });
    const max = Math.max(...KEYS.map(k => pts[k])), top = KEYS.filter(k => pts[k] === max);
    root.appendChild(h("p", "av-kick", "Notre résultat"));
    const card = h("div", "qc-prof"); card.style.background = top.length === 1 ? PROFILS[top[0]].bg : `linear-gradient(150deg, ${top.slice(0, 3).map(k => PROFILS[k].bg.match(/#[0-9A-Fa-f]{6}/)[0]).join(",")})`;
    const ill = h("div", "qc-ill"); ill.textContent = top.map(k => PROFILS[k].e).join(" "); ill.style.fontSize = top.length > 2 ? "34px" : top.length > 1 ? "46px" : "64px"; ill.setAttribute("aria-hidden", "true");
    const t = h("h3", "qc-pt");
    t.textContent = top.length === 1 ? PROFILS[top[0]].t : top.map(k => PROFILS[k].t.replace(/^Les /, "")).join(" & ");
    if (top.length > 1) t.textContent = "Les " + t.textContent;
    card.append(ill, t);
    if (top.length > 1) card.appendChild(h("p", "qc-pd", "Un résultat combiné : vous êtes un peu de tout cela à la fois, et c'est ce qui vous rend uniques !"));
    top.forEach(k => {
      const d = h("p", "qc-pd"); d.textContent = (top.length > 1 ? PROFILS[k].e + " " : "") + PROFILS[k].d + " " + PROFILS[k].p; card.appendChild(d);
    });
    const ul = h("ul", "qc-traits"); top.forEach(k => PROFILS[k].c.slice(0, top.length > 1 ? 2 : 3).forEach(x => { const li = h("li"); li.textContent = x; ul.appendChild(li); })); card.appendChild(ul);
    root.appendChild(card);
    const more = h("div", "qc-more");
    KEYS.slice().sort((a, b) => pts[b] - pts[a]).forEach(k => {
      const r = h("div", "qc-row"); r.innerHTML = `<span></span><span class="t"><i style="width:0"></i></span><span></span>`;
      r.children[0].textContent = PROFILS[k].e + " " + PROFILS[k].t; r.children[2].textContent = pts[k]; r.dataset.w = (pts[k] / max * 100); more.appendChild(r);
    });
    root.appendChild(more);
    requestAnimationFrame(() => requestAnimationFrame(() => more.querySelectorAll(".qc-row").forEach(r => { r.querySelector("i").style.width = r.dataset.w + "%"; })));
    const f = h("div", "av-final"); f.appendChild(h("p")); f.firstChild.textContent = FINAL; root.appendChild(f);
    const acts = h("div", "av-acts"), again = h("button", "av-btn main", "Recommencer le quiz"); again.type = "button"; again.addEventListener("click", start);
    acts.appendChild(again); root.appendChild(acts);
    setTimeout(() => { if (id !== run) return; const r = card.getBoundingClientRect(); burst(r.left + r.width * 0.25, r.top + 40, 20); burst(r.left + r.width * 0.75, r.top + 40, 20); }, 300);
  }

  window.showQuizCouple = function () {
    run++;
    root = window.avMount("qc");
    root.appendChild(h("p", "av-kick", "Case 20"));
    root.appendChild(h("div", "av-icons", "<span aria-hidden='true'>🌍</span><span aria-hidden='true'>💕</span><span aria-hidden='true'>😂</span><span aria-hidden='true'>🍓</span>"));
    const t = h("h3", "av-title"); t.textContent = "Quel genre de couple sommes-nous ? ❤️"; root.appendChild(t);
    root.appendChild(h("p", "av-text", "15 questions sur nous, nos habitudes et nos envies. À la fin, tes réponses révèlent quel type de couple nous sommes. Il n'y a pas de mauvaise réponse, juste notre façon d'être ensemble !"));
    const go = h("button", "av-btn main", "Commencer le quiz"); go.type = "button"; go.addEventListener("click", start);
    const acts = h("div", "av-acts"); acts.appendChild(go); root.appendChild(acts);
  };
})();


/* =====================================================
   CASE 22 : LE DÉFI DES 5 SECONDES ⏱️❤️
   Modifie les défis ci-dessous. Les manches suivent l'ordre des niveaux (de plus en plus amusant).
===================================================== */
(function () {
  "use strict";
  const { h, toTop, shuffle, burst, burstAt, reduce, sel } = window.AV;
  const LEVELS = [
    { ico: "💕", name: "Sur notre couple", n: 3, list: [
      "Cite 3 qualités chez moi.", "Cite 3 choses que tu aimes chez moi.", "Cite 3 souvenirs que nous avons ensemble.", "Cite 3 endroits où nous sommes déjà allés ensemble.",
      "Cite 3 choses que tu aimerais faire avec moi.", "Cite 3 raisons pour lesquelles tu es heureux avec moi.", "Cite 3 petits gestes qui te font penser à moi."] },
    { ico: "😂", name: "Sur moi", n: 3, list: [
      "Cite 3 choses qui me font rire.", "Cite 3 de mes habitudes.", "Cite 3 choses que j'aime.", "Cite 3 choses qui peuvent m'énerver.",
      "Cite 3 mots qui me décrivent.", "Cite 3 choses que je pourrais faire pendant des heures."] },
    { ico: "🌍", name: "Sur nos projets", n: 2, list: [
      "Cite 3 destinations où tu aimerais voyager avec moi.", "Cite 3 activités à tester ensemble.", "Cite 3 choses à faire lors de nos prochaines vacances.",
      "Cite 3 idées pour un rendez-vous romantique.", "Cite 3 expériences que tu aimerais vivre avec moi."] },
    { ico: "🤪", name: "Défis insolites", n: 2, list: [
      "Cite 3 surnoms que tu pourrais me donner.", "Cite 3 façons de me faire sourire.", "Cite 3 choses que tu emporterais sur une île déserte avec moi.",
      "Cite 3 raisons de ne pas me quitter.", "Cite 3 choses que nous ferions si nous gagnions au loto."] }
  ];
  const FINAL = "Alors, champion, tu as réussi à relever mes défis ? 😂 J'espère que tu ne t'es pas trop emmêlé les pinceaux ! Mais attention, même avec seulement 5 secondes, tu devrais quand même réussir à trouver au moins trois raisons de m'aimer… ❤️";
  const TIERS = [
    [9, "Incroyable ! Tu es plus rapide qu'un éclair. Je crois que tu me connais vraiment par cœur ! 🏆"],
    [6, "Très beau score ! Quelques hésitations, mais tu as du répondant. 😄"],
    [3, "Pas mal ! On va dire que la pression du chrono t'a un peu joué des tours… 😅"],
    [0, "Aïe… Cinq secondes, c'est très court quand on est amoureux et un peu stressé. On rejoue ? 😂"]
  ];
  let run = 0, root, timer = null, ctx = null;

  function beep(f, d) {
    try {
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f; o.type = "sine"; g.gain.value = .12; o.connect(g); g.connect(ctx.destination);
      o.start(); g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + d); o.stop(ctx.currentTime + d);
    } catch (e) {}
  }
  const stop = () => { if (timer) { clearTimeout(timer); timer = null; } };

  function start() {
    const rounds = [];
    LEVELS.forEach((lv, li) => shuffle(lv.list).slice(0, lv.n).forEach(q => rounds.push({ li, q })));
    round({ rounds, pos: 0, ok: 0 });
  }

  function head(g) {
    const d = h("div");
    d.innerHTML = `<p class="av-kick">Case 22</p><div class="av-count"></div><div class="av-bar"><i></i></div><span class="ch-score"></span>`;
    d.querySelector(".av-count").textContent = "Défi " + (g.pos + 1) + " sur " + g.rounds.length;
    d.querySelector(".ch-score").textContent = "✅ " + sel(g.ok, "défi réussi", "défis réussis");
    const b = d.querySelector(".av-bar i");
    requestAnimationFrame(() => requestAnimationFrame(() => { b.style.width = (g.pos / g.rounds.length * 100) + "%"; }));
    return d;
  }

  function round(g) {
    stop(); const id = run;
    root.innerHTML = ""; toTop();
    const r = g.rounds[g.pos], lv = LEVELS[r.li];
    root.appendChild(head(g));
    const wrap = h("div", "ch-wheelwrap");
    const wheel = h("div", "ch-wheel");
    LEVELS.forEach((l, i) => { const s = h("span", "", l.ico); s.style.setProperty("--a", (i * 90 + 45) + "deg"); wheel.appendChild(s); });
    wrap.append(h("div", "ch-pin"), wheel, h("div", "ch-hub", "❤️"));
    root.appendChild(wrap);
    root.appendChild(h("p", "av-note", "Tire ton prochain défi : de plus en plus amusant !"));
    const go = h("button", "av-btn main", "🎡 Tirer mon défi"); go.type = "button";
    const acts = h("div", "av-acts"); acts.appendChild(go); root.appendChild(acts);
    go.addEventListener("click", () => {
      go.disabled = true;
      const target = 360 * 4 + (360 - (r.li * 90 + 45));
      wheel.style.transform = "rotate(" + target + "deg)";
      setTimeout(() => { if (id === run) challenge(g); }, reduce ? 300 : 2400);
    });
  }

  function challenge(g) {
    stop(); const id = run;
    root.innerHTML = ""; toTop();
    const r = g.rounds[g.pos], lv = LEVELS[r.li];
    root.appendChild(head(g));
    root.appendChild(h("div", "ch-lvl", lv.ico + " " + lv.name));
    const card = h("div", "ch-card");
    const q = h("p", "ch-q"); q.textContent = r.q;
    card.append(q, h("div", "ch-three", "<span>1️⃣</span><span>2️⃣</span><span>3️⃣</span>"));
    root.appendChild(card);
    root.appendChild(h("p", "av-note", "Tu as 5 secondes pour donner tes 3 réponses à voix haute. Joue honnêtement ! 😉"));
    const go = h("button", "av-btn main", "C'est parti ! ⏱️"); go.type = "button";
    const acts = h("div", "av-acts"); acts.appendChild(go); root.appendChild(acts);
    go.addEventListener("click", () => countdown(g, id, acts, go));
  }

  function countdown(g, id, acts, go) {
    go.remove();
    const clock = h("div", "ch-clock");
    clock.innerHTML = `<svg viewBox="0 0 190 190" aria-hidden="true"><circle class="tr" cx="95" cy="95" r="85"/><circle class="pr" cx="95" cy="95" r="85"/></svg><div class="ch-num" aria-live="assertive"></div>`;
    acts.parentNode.insertBefore(clock, acts);
    const num = clock.querySelector(".ch-num"), pr = clock.querySelector(".pr");
    let n = 5;
    const tick = () => {
      if (id !== run || !root.isConnected) return;
      if (n === 0) return end();
      num.textContent = n; num.classList.remove("pop"); void num.offsetWidth; if (!reduce) num.classList.add("pop");
      pr.style.strokeDashoffset = String(534 * (5 - n + 1) / 5);
      beep(n === 1 ? 880 : 520, .18);
      n--; timer = setTimeout(tick, 1000);
    };
    const end = () => {
      num.textContent = "0"; clock.classList.add("end"); beep(220, .7);
      const t = h("p", "ch-time", "⏰ Temps écoulé !");
      const box = h("div", "ch-res");
      const ok = h("button", "av-btn ch-btn-ok", "✅ Défi réussi"), ko = h("button", "av-btn ch-btn-ko", "❌ Raté !");
      ok.type = ko.type = "button";
      box.append(ok, ko);
      acts.parentNode.insertBefore(t, acts); acts.appendChild(box);
      const next = good => {
        if (good) { g.ok++; burstAt(ok, 16); }
        ok.disabled = ko.disabled = true;
        setTimeout(() => { if (id !== run) return; g.pos++; if (g.pos >= g.rounds.length) final(g); else round(g); }, reduce ? 100 : (good ? 700 : 300));
      };
      ok.addEventListener("click", () => next(true)); ko.addEventListener("click", () => next(false));
    };
    tick();
  }

  function final(g) {
    stop(); const id = run;
    root.innerHTML = ""; toTop();
    const N = g.rounds.length;
    root.appendChild(h("p", "av-kick", "Résultat"));
    const t = h("h3", "av-title"); t.textContent = "Le défi des 5 secondes ⏱️❤️"; root.appendChild(t);
    const sc = h("div", "ch-card"); sc.innerHTML = `<p class="ch-q"></p><p class="av-text" style="margin:6px auto 0"></p>`;
    sc.querySelector(".ch-q").textContent = g.ok + " / " + N + " défis réussis";
    sc.querySelector(".av-text").textContent = TIERS.find(x => g.ok >= x[0])[1];
    root.appendChild(sc);
    const f = h("div", "av-final"); f.appendChild(h("p")); f.firstChild.textContent = FINAL; root.appendChild(f);
    const acts = h("div", "av-acts"), again = h("button", "av-btn main", "Recommencer le jeu"); again.type = "button";
    again.addEventListener("click", start); acts.appendChild(again); root.appendChild(acts);
    setTimeout(() => { if (id !== run) return; const r = f.getBoundingClientRect(); burst(r.left + r.width * .3, r.top + 20, 18); burst(r.left + r.width * .7, r.top + 20, 18); }, 250);
  }

  window.showDefi5s = function () {
    run++; stop();
    root = window.avMount("ch");
    root.appendChild(h("p", "av-kick", "Case 22"));
    root.appendChild(h("div", "av-icons", "<span aria-hidden='true'>⏱️</span><span aria-hidden='true'>❤️</span><span aria-hidden='true'>🎡</span>"));
    const t = h("h3", "av-title"); t.textContent = "Le défi des 5 secondes ⏱️❤️"; root.appendChild(t);
    root.appendChild(h("p", "av-text", "10 défis, de plus en plus amusants. Pour chacun, tu dois citer 3 éléments en seulement 5 secondes, à voix haute. Le jeu ne peut pas vérifier tes réponses : à toi de jouer honnêtement !"));
    const go = h("button", "av-btn main", "Commencer"); go.type = "button"; go.addEventListener("click", start);
    const acts = h("div", "av-acts"); acts.appendChild(go); root.appendChild(acts);
  };
})();


/* =====================================================
   CASE 24 : MISSION SPÉCIALE, NOËL APPROCHE ! 🎅
   Modifie les choix ci-dessous (films, chansons, cadeaux mystères).
===================================================== */
(function () {
  "use strict";
  const { h, toTop, burst, burstAt, reduce } = window.AV;
  const FILMS = [
    ["🏠", "Maman, j'ai raté l'avion"], ["💌", "Love Actually"], ["💚", "Le Grinch"], ["🚂", "Le Pôle Express"], ["🧝", "Elf"], ["🎅", "Klaus"]
  ];
  const SONGS = [
    ["💖", "All I Want for Christmas Is You"], ["🕊️", "Last Christmas"], ["🎅", "Santa Tell Me"], ["⭐", "Petit Papa Noël"], ["🔔", "Jingle Bell Rock"], ["❄️", "Let It Snow!"]
  ];
  /* Cadeaux mystères : ce que contient chaque boîte (à modifier à ta guise) */
  const GIFTS = [
    { c: "#C8374B", e: "🤗", t: "Bon pour un gros câlin de 10 minutes", s: "Valable à tout moment." },
    { c: "#2F7D5B", e: "🍫", t: "Bon pour un moment gourmand à deux", s: "Chocolat chaud inclus." },
    { c: "#3E5FA8", e: "🎬", t: "Bon pour une soirée film de ton choix", s: "Plaid et popcorn offerts." },
    { c: "#B8892E", e: "💆", t: "Bon pour un petit massage", s: "À utiliser sans modération." },
    { c: "#8E4DA0", e: "🍳", t: "Bon pour un petit-déjeuner câlin", s: "Servi avec le sourire." },
    { c: "#D9703A", e: "💋", t: "Bon pour un baiser surprise", s: "Au moment où tu t'y attends le moins." }
  ];
  const FINAL = "Ça y est, mon amour… C'est déjà la dernière case de ton calendrier ! Demain, c'est Noël ! 🎄 J'espère que tu passeras une merveilleuse journée. Même si je ne peux pas forcément être à tes côtés à chaque instant, sache que je pense très fort à toi. Mon plus beau cadeau, c'est de t'avoir dans ma vie et de pouvoir continuer à écrire notre histoire ensemble. Joyeux réveillon, mon cœur. Je t'aime ! ❤️";
  let run = 0, root, inner, tid = null;

  const stopCd = () => { if (tid) { clearInterval(tid); tid = null; } };

  function shell() {
    root.innerHTML = "";
    const st = h("div", "mn-stage");
    const snow = h("div", "mn-snow"); snow.setAttribute("aria-hidden", "true");
    if (!reduce) for (let i = 0; i < 34; i++) {
      const s = h("i", "", i % 4 ? "❄" : "•"); s.style.left = Math.random() * 100 + "%"; s.style.fontSize = (8 + Math.random() * 12) + "px";
      s.style.animationDuration = (7 + Math.random() * 8) + "s"; s.style.animationDelay = (-Math.random() * 12) + "s"; s.style.setProperty("--dx", (Math.random() * 60 - 30) + "px");
      snow.appendChild(s);
    }
    const lights = h("div", "mn-lights"); lights.setAttribute("aria-hidden", "true");
    const cols = ["#FF5A6E", "#FFD166", "#6FE3A1", "#6EC8FF"];
    for (let i = 0; i < 14; i++) { const b = h("b"); const x = i / 13; b.style.left = "calc(" + (x * 96 + 1) + "% - 5px)"; b.style.top = (14 + 14 * Math.sin(Math.PI * x) - 14 * 0) + "px"; b.style.color = cols[i % 4]; b.style.animationDelay = (i * .23) + "s"; lights.appendChild(b); }
    inner = h("div", "mn-in");
    st.append(snow, lights, inner); root.appendChild(st);
    toTop();
  }
  function head(step) {
    const d = h("div");
    d.innerHTML = `<p class="av-kick">Case 24 · Mission spéciale</p><div class="av-count"></div><div class="av-bar"><i></i></div>`;
    d.querySelector(".av-count").textContent = "Étape " + step + " sur 4";
    const b = d.querySelector(".av-bar i");
    requestAnimationFrame(() => requestAnimationFrame(() => { b.style.width = ((step - 1) / 4 * 100) + "%"; }));
    return d;
  }

  function start() { stopCd(); run++; shell(); film({}); }

  /* étapes 1 et 2 : choix dans une liste + option « autre » */
  function pick(step, g, key, icon, title, text, list, next) {
    inner.innerHTML = ""; toTop();
    inner.appendChild(head(step));
    const t = h("h3", "av-title"); t.style.fontSize = "30px"; t.textContent = icon + " " + title; inner.appendChild(t);
    inner.appendChild(h("p", "av-text", text));
    const grid = h("div", "mn-grid"); inner.appendChild(grid);
    const cust = h("div", "mn-custom"); cust.hidden = true;
    const inp = h("input"); inp.type = "text"; inp.maxLength = 80; inp.placeholder = "Écris ton choix…"; inp.setAttribute("aria-label", "Ton choix"); cust.appendChild(inp);
    inner.appendChild(cust);
    const acts = h("div", "av-acts"); const go = h("button", "av-btn main", "Valider mon choix →"); go.type = "button"; go.disabled = true; acts.appendChild(go); inner.appendChild(acts);
    let chosen = null;
    const items = list.concat([["✍️", "Autre choix…"]]);
    const btns = items.map((it, i) => {
      const b = h("button", "mn-opt", `<span aria-hidden="true">${it[0]}</span>`); b.type = "button"; b.appendChild(document.createTextNode(it[1]));
      b.addEventListener("click", () => {
        chosen = i; btns.forEach(x => x.classList.toggle("sel", x === b)); const isC = i === list.length;
        cust.hidden = !isC; if (isC) inp.focus();
        go.disabled = isC ? !inp.value.trim() : false; burstAt(b, 6);
      });
      grid.appendChild(b); return b;
    });
    inp.addEventListener("input", () => { go.disabled = !inp.value.trim(); });
    go.addEventListener("click", () => { g[key] = chosen === list.length ? inp.value.trim() : list[chosen][1]; next(g); });
  }
  const film = g => pick(1, g, "film", "🎄", "Notre film de Noël", "Quel film de Noël aimerais-tu regarder avec moi ?", FILMS, song);
  const song = g => pick(2, g, "song", "🎶", "Notre chanson de Noël", "Quelle chanson représente notre Noël à deux ?", SONGS, gift);

  function gift(g) {
    const id = run;
    inner.innerHTML = ""; toTop();
    inner.appendChild(head(3));
    const t = h("h3", "av-title"); t.style.fontSize = "30px"; t.textContent = "🎁 Ton cadeau mystère"; inner.appendChild(t);
    inner.appendChild(h("p", "av-text", "Choisis le cadeau qui te fait le plus envie. Un seul, alors réfléchis bien !"));
    const grid = h("div", "mn-gifts"); inner.appendChild(grid);
    const zone = h("div"); inner.appendChild(zone);
    const acts = h("div", "av-acts"); inner.appendChild(acts);
    const bs = GIFTS.map((o, i) => {
      const b = h("button", "mn-gift", `<span class="bx"></span><span class="lid"></span><span class="gl">${o.e}</span>`); b.type = "button";
      b.style.setProperty("--c", o.c); b.style.setProperty("--d", (i * .25) + "s"); b.setAttribute("aria-label", "Cadeau mystère " + (i + 1));
      b.addEventListener("click", () => {
        bs.forEach(x => { x.disabled = true; if (x !== b) x.classList.add("off"); });
        b.classList.add("open"); g.gift = o.e + " " + o.t; burstAt(b, 12);
        setTimeout(() => {
          if (id !== run) return;
          const r = h("div", "mn-reveal"); r.textContent = o.e + " " + o.t; r.appendChild(h("small", "", o.s)); zone.appendChild(r);
          const go = h("button", "av-btn main", "Continuer →"); go.type = "button"; go.addEventListener("click", () => wish(g)); acts.appendChild(go);
        }, reduce ? 100 : 700);
      });
      grid.appendChild(b); return b;
    });
  }

  function wish(g) {
    inner.innerHTML = ""; toTop();
    inner.appendChild(head(4));
    const t = h("h3", "av-title"); t.style.fontSize = "30px"; t.textContent = "❤️ Ton vœu de Noël"; inner.appendChild(t);
    inner.appendChild(h("p", "av-text", "Si tu pouvais faire un seul vœu pour nous deux à Noël, lequel serait-il ?"));
    const ta = h("textarea", "mn-wish"); ta.maxLength = 400; ta.placeholder = "Écris ton vœu ici…"; ta.setAttribute("aria-label", "Ton vœu");
    const box = h("div"); box.style.cssText = "max-width:480px;margin:10px auto"; box.appendChild(ta); inner.appendChild(box);
    const acts = h("div", "av-acts"); const go = h("button", "av-btn main", "Faire mon vœu ✨"); go.type = "button"; go.disabled = true; acts.appendChild(go); inner.appendChild(acts);
    ta.addEventListener("input", () => { go.disabled = !ta.value.trim(); });
    go.addEventListener("click", () => { g.wish = ta.value.trim(); burstAt(go, 16); setTimeout(() => final(g), reduce ? 100 : 700); });
  }

  function final(g) {
    const id = run;
    inner.innerHTML = ""; toTop();
    inner.appendChild(h("p", "av-kick", "Dernière étape"));
    const t = h("h3", "av-title"); t.textContent = "Mission accomplie ! 🎅"; inner.appendChild(t);
    const m = h("div", "mn-msg"); m.textContent = FINAL; inner.appendChild(m);
    const cd = h("div", "mn-cd"); inner.appendChild(cd);
    const recap = h("div", "mn-recap");
    [["🎄 Notre film", g.film], ["🎶 Notre chanson", g.song], ["🎁 Ton cadeau", g.gift], ["❤️ Ton vœu", g.wish]].forEach(r => {
      const d = h("div"); d.appendChild(h("b", "", r[0])); d.appendChild(document.createTextNode(r[1] || "—")); recap.appendChild(d);
    });
    inner.appendChild(recap);
    const acts = h("div", "av-acts"), again = h("button", "av-btn ghost", "Recommencer la mission"); again.type = "button"; again.addEventListener("click", start); acts.appendChild(again); inner.appendChild(acts);
    /* compte à rebours jusqu'à minuit (début du 25 décembre) */
    const now0 = new Date(), target = new Date(now0.getFullYear(), 11, 25, 0, 0, 0);
    const draw = () => {
      if (id !== run || !root.isConnected) return stopCd();
      const ms = target - new Date();
      if (ms <= 0) { cd.innerHTML = "<p>🎄 Joyeux Noël, mon amour ! 🎄</p>"; stopCd(); return; }
      const s = Math.floor(ms / 1000), v = [Math.floor(s / 86400), Math.floor(s % 86400 / 3600), Math.floor(s % 3600 / 60), s % 60], l = ["jours", "heures", "min", "sec"];
      cd.innerHTML = "<p>⏳ Compte à rebours jusqu'à minuit</p><div class='row'>" + v.map((x, i) => `<div class="u"><b>${String(x).padStart(2, "0")}</b><span>${l[i]}</span></div>`).join("") + "</div>";
    };
    draw(); stopCd(); tid = setInterval(draw, 1000);
    setTimeout(() => { if (id !== run) return; const r = m.getBoundingClientRect(); burst(r.left + r.width * .25, r.top + 30, 20); burst(r.left + r.width * .75, r.top + 30, 20); }, 300);
  }

  window.showMissionNoel = function () {
    run++; stopCd();
    root = window.avMount("mn");
    shell();
    inner.appendChild(h("p", "av-kick", "Case 24"));
    inner.appendChild(h("div", "av-icons", "<span aria-hidden='true'>🎅</span><span aria-hidden='true'>🎄</span><span aria-hidden='true'>🎁</span>"));
    const t = h("h3", "av-title"); t.textContent = "Mission spéciale : Noël approche ! 🎅"; inner.appendChild(t);
    inner.appendChild(h("p", "av-text", "Avant le grand jour, une petite mission en 4 étapes pour se mettre dans l'ambiance de Noël : ton film, ta chanson, ton cadeau mystère et ton vœu."));
    const go = h("button", "av-btn main", "Accepter la mission"); go.type = "button"; go.addEventListener("click", start);
    const acts = h("div", "av-acts"); acts.appendChild(go); inner.appendChild(acts);
  };
})();


/* =====================================================
   CASE 23 : UNE PETITE SURPRISE RIEN QUE POUR TOI ❤️ (vidéo)
===================================================== */
(function () {
  "use strict";
/* =====================================================================
   ✨ COMMENT AJOUTER TA VIDÉO ✨
   1. Mets ton fichier vidéo (.mp4 conseillé) dans le MÊME dossier que cette page.
   2. Écris son nom exact ci-dessous, entre les guillemets.
   3. Garde les deux fichiers ensemble quand tu les envoies / les ouvres.
   ===================================================================== */
  const CFG_VD = CFG_ROOT.case23_video || {};
  const VIDEO_SRC = CFG_VD.videoSrc !== undefined ? CFG_VD.videoSrc : "assets/ma-video.mp4";
  const VIDEO_POSTER = CFG_VD.videoPoster || "";

  let run = 0, root, guard = null;
  const HTML = `

  <!-- ÉTAPE 1 : l'enveloppe -->
  <section data-id="s1">
    <p class="sv-kick">Case 23 · Pour toi</p>
    <h1 class="sv-h1">Une petite surprise rien que pour toi ❤️</h1>
    <div class="sv-env" data-id="env" aria-hidden="true"><div class="sv-back"></div><div class="sv-paper">💌</div><div class="sv-front"></div><div class="sv-flap"></div><div class="sv-seal">♥</div></div>
    <p class="sv-say">J'ai quelque chose à te dire… ❤️</p>
    <button class="sv-btn" data-id="open" type="button">Découvrir ma surprise</button>
  </section>

  <!-- ÉTAPE 2 : message d'introduction -->
  <section data-id="s2" hidden>
    <div class="sv-note sv-fade"><p>Pour une fois, je ne vais pas t'écrire un message… Je préfère que tu m'écoutes et que tu me regardes. J'ai enregistré quelque chose spécialement pour toi. Alors installe-toi confortablement et profite de ces quelques minutes. ❤️</p></div>
  </section>

  <!-- ÉTAPE 3 : le lecteur vidéo -->
  <section data-id="s3" hidden style="width:100%">
    <div class="sv-player sv-fade">
      <div class="sv-screen">

        <!-- ===================================================================
             ✨ ICI : TA VIDÉO ✨
             Mets simplement le nom de ton fichier dans VIDEO_SRC (voir le <script>
             tout en bas de la page). La vidéo se lit directement dans la page.
             =================================================================== -->
        <video data-id="video" playsinline preload="metadata"></video>

        <button class="sv-bigplay" data-id="bigplay" type="button" aria-label="Lire la vidéo">▶</button>
        <div class="sv-missing" data-id="missing" hidden><div><b>Ta vidéo apparaîtra ici ❤️</b>Ajoute ton fichier vidéo à côté de cette page, puis indique son nom dans <code>VIDEO_SRC</code> (en bas du fichier).</div></div>
      </div>
      <div class="sv-ctrl">
        <button data-id="pp" type="button" aria-label="Lecture / pause">▶</button>
        <input data-id="seek" class="sv-seek" type="range" min="0" max="1000" value="0" aria-label="Avancer dans la vidéo">
        <span class="sv-time" data-id="time">0:00 / 0:00</span>
        <button data-id="mute" type="button" aria-label="Couper ou remettre le son">🔊</button>
        <input data-id="vol" class="sv-vol" type="range" min="0" max="100" value="100" aria-label="Volume">
        <button data-id="fs" type="button" aria-label="Plein écran">⛶</button>
      </div>
    </div>
    <div data-id="after" hidden>
      <button class="sv-btn sv-fade" data-id="read" type="button">Lire mon petit mot</button>
    </div>
    <button class="sv-link" data-id="skip" type="button" hidden>J'ai terminé de regarder la vidéo</button>
  </section>

  <!-- ÉTAPE 4 : le petit mot -->
  <section data-id="s4" hidden>
    <div class="sv-letter sv-fade">
      <p>J'espère que cette petite vidéo t'aura fait plaisir. Je voulais simplement prendre le temps de te dire les choses autrement, avec ma voix et mon sourire. Tu comptes énormément pour moi et je suis vraiment heureuse que nos chemins se soient croisés. J'ai hâte de continuer à partager plein de beaux moments avec toi et de construire encore de nombreux souvenirs. Je t'aime fort. ❤️</p>
    </div>
  </section>

`;
  function init(id) {
  const $ = id => root.querySelector('[data-id="' + id + '"]');
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const v = $("video");

  /* cœurs qui montent doucement */
  if (!reduce) {
    const bg = $("bg"), sym = ["♥", "✦", "♥", "✧"];
    for (let i = 0; i < 16; i++) {
      const s = document.createElement("span");
      s.textContent = sym[i % 4]; s.style.left = Math.random() * 100 + "%";
      s.style.fontSize = (12 + Math.random() * 18) + "px";
      s.style.animationDuration = (11 + Math.random() * 12) + "s"; s.style.animationDelay = (-Math.random() * 20) + "s";
      if (i % 4 === 1 || i % 4 === 3) s.style.color = "#C9A25B";
      bg.appendChild(s);
    }
  }
  function burst(el, n) {
    if (reduce || !el) return;
    const r = el.getBoundingClientRect();
    for (let i = 0; i < n; i++) {
      const p = document.createElement("span"); p.className = "sv-fx"; p.textContent = i % 3 ? "❤️" : "✨";
      p.style.left = (r.left + r.width / 2) + "px"; p.style.top = (r.top + r.height / 2) + "px"; document.body.appendChild(p);
      const a = Math.random() * 6.28, d = 60 + Math.random() * 120;
      p.animate([{ transform: "translate(-50%,-50%) scale(.4)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px), calc(-50% + ${Math.sin(a) * d - 40}px)) scale(1.1)`, opacity: 0 }], { duration: 1200 + Math.random() * 600, easing: "ease-out" }).onfinish = () => p.remove();
    }
  }

  /* ---- Étapes ---- */
  $("open").addEventListener("click", () => {
    $("open").disabled = true;
    $("env").classList.add("open"); burst($("env"), 14);
    setTimeout(() => {
      $("s1").hidden = true; $("s2").hidden = false;
      setTimeout(() => { $("s3").hidden = false; $("s3").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" }); }, reduce ? 100 : 2200);
    }, reduce ? 100 : 1700);
  });

  const showAfter = () => { $("after").hidden = false; $("skip").hidden = true; };
  $("read").addEventListener("click", () => {
    $("after").hidden = true; $("s4").hidden = false; burst($("s4"), 18);
    $("s4").scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
  });
  $("skip").addEventListener("click", showAfter);

  /* ---- Lecteur ---- */
  const fmt = t => { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0"); };
  const fill = (el, pct) => el.style.setProperty("--p", pct + "%");
  let ready = false;
  function setSrc() {
    if (!VIDEO_SRC) { missing(); return; }
    v.src = VIDEO_SRC; if (VIDEO_POSTER) v.poster = VIDEO_POSTER;
  }
  function missing() { $("missing").hidden = false; $("bigplay").hidden = true; ["pp", "seek", "mute", "vol", "fs"].forEach(i => $(i).disabled = true); showAfter(); }
  v.addEventListener("error", missing);
  v.addEventListener("loadedmetadata", () => { ready = true; $("time").textContent = "0:00 / " + fmt(v.duration); });
  const toggle = () => { if (!ready && !v.src) return; v.paused ? v.play().catch(() => {}) : v.pause(); };
  $("pp").addEventListener("click", toggle); $("bigplay").addEventListener("click", toggle); v.addEventListener("click", toggle);
  v.addEventListener("play", () => { $("pp").textContent = "❚❚"; $("bigplay").hidden = true; $("skip").hidden = $("after").hidden ? false : true; });
  v.addEventListener("pause", () => { $("pp").textContent = "▶"; if (!v.ended) $("bigplay").hidden = false; });
  v.addEventListener("ended", () => { $("pp").textContent = "▶"; $("bigplay").hidden = false; showAfter(); burst($("pp"), 12); });
  v.addEventListener("timeupdate", () => {
    const d = v.duration || 0, p = d ? v.currentTime / d * 1000 : 0;
    $("seek").value = p; fill($("seek"), p / 10); $("time").textContent = fmt(v.currentTime) + " / " + fmt(d);
  });
  $("seek").addEventListener("input", e => { if (v.duration) v.currentTime = e.target.value / 1000 * v.duration; fill($("seek"), e.target.value / 10); });
  const syncVol = () => { $("vol").value = v.muted ? 0 : v.volume * 100; fill($("vol"), $("vol").value); $("mute").textContent = v.muted || v.volume === 0 ? "🔇" : "🔊"; };
  $("vol").addEventListener("input", e => { v.volume = e.target.value / 100; v.muted = v.volume === 0; syncVol(); });
  $("mute").addEventListener("click", () => { v.muted = !v.muted; if (!v.muted && v.volume === 0) v.volume = .6; syncVol(); });
  $("fs").addEventListener("click", () => {
    const box = root.querySelector(".sv-screen");
    if (v.webkitEnterFullscreen && !box.requestFullscreen) { v.webkitEnterFullscreen(); return; }   // iPhone
    document.fullscreenElement ? document.exitFullscreen() : box.requestFullscreen && box.requestFullscreen();
  });
  fill($("seek"), 0); syncVol(); setSrc();

    /* coupe la vidéo si la fenêtre est fermée */
    if (guard) clearInterval(guard);
    guard = setInterval(() => { if (id !== run || !root.isConnected) { clearInterval(guard); guard = null; if (!root.isConnected) v.pause(); return; } if (root.offsetParent === null && !v.paused) v.pause(); }, 700);
  }
  window.showSurprise = function () {
    run++;
    root = window.avMount("sv");
    root.innerHTML = '<div class="sv-bg" data-id="bg" aria-hidden="true"></div>' + HTML;
    init(run);
  };
})();


/* =====================================================
   CASE 25 : LE LABORATOIRE DE NOTRE COUPLE ❤️
===================================================== */
(function () {
  "use strict";
  const { h, toTop, burst, burstAt, reduce, sel } = window.AV;

  const DOSES = ["Une petite goutte", "Une cuillère à café", "Une cuillère à soupe", "Un grand verre", "Une louche", "Un flacon entier", "Une quantité illimitée"];
  const INGREDIENTS = [
    ["❤️", "Amour", "Le sentiment qui nous unit"], ["😂", "Rires", "Nos fous rires"], ["🤝", "Complicité", "Notre connexion"],
    ["🤪", "Folie", "Notre grain de folie"], ["🔐", "Confiance", "Pouvoir compter l'un sur l'autre"], ["🫂", "Tendresse", "Les gestes doux"],
    ["🌍", "Aventure", "Les expériences à partager"], ["💬", "Communication", "Se parler et s'écouter"], ["🌟", "Respect", "Accepter l'autre"],
    ["🕊️", "Liberté", "Rester soi-même"], ["🌱", "Soutien", "Grandir ensemble"], ["🍓", "Douceur", "Les petits plaisirs partagés"]
  ];
  /* ======================================================================
     MES DOSAGES À COMPLÉTER  (ma propre recette, cachée jusqu'à la fin)
     Pour chaque ingrédient, remplace null par le numéro de ma dose :
       0 = Une petite goutte      1 = Une cuillère à café   2 = Une cuillère à soupe
       3 = Un grand verre         4 = Une louche            5 = Un flacon entier
       6 = Une quantité illimitée
     Exemple :  "Amour": 6,
     Tant qu'un dosage est null, il est affiché « à compléter » et n'est pas comparé.
     ====================================================================== */
  const CFG_LB = CFG_ROOT.case25_laboratoire || {};
  const MES_DOSAGES = CFG_LB.mesDosages || {};
  const MYST_TITLE = CFG_LB.titreMystere || "L'ingrédient mystère : toi et moi ❤️";
  const MYST = CFG_LB.texteMystere || "";
  const her = i => { const v = MES_DOSAGES[INGREDIENTS[i][1]]; return Number.isInteger(v) && v >= 0 && v < DOSES.length ? v : null; };
  const N = INGREDIENTS.length;
  let run = 0, root, timers = [];
  const later = (fn, ms) => { const id = run; const t = setTimeout(() => { if (id === run && root.isConnected) fn(); }, reduce ? Math.min(ms, 60) : ms); timers.push(t); };
  const clear = () => { timers.forEach(clearTimeout); timers = []; };

  const flask = () => h("div", "lb-fl", '<div class="gl"><div class="lq"></div></div>');

  function start() { clear(); run++; dosing(new Array(N).fill(null)); }

  function dosing(mine) {
    root.innerHTML = ""; toTop();
    const bar = h("div", "lb-bar");
    const mini = h("div", "lb-mini"); const fl = flask(); mini.appendChild(fl);
    const info = h("div", "lb-info", '<span></span><div class="av-bar"><i></i></div>');
    bar.append(mini, info); root.appendChild(bar);
    const head = h("div");
    head.innerHTML = `<p class="av-kick">Case 25 · Étape 1</p><h3 class="av-title" style="font-size:32px;margin-bottom:4px">Dose ta potion ❤️</h3>`;
    head.appendChild(h("p", "av-note", "Pour chaque ingrédient, choisis la quantité que tu ajouterais. Il n'y a ni bonne ni mauvaise réponse : dose selon ce qui représente notre couple pour toi."));
    root.appendChild(head);
    const list = h("div", "lb-list"); root.appendChild(list);
    const acts = h("div", "av-acts"); const go = h("button", "av-btn main", "Valider ma recette ⚗️"); go.type = "button"; go.disabled = true; acts.appendChild(go); root.appendChild(acts);
    const upd = () => {
      const n = mine.filter(x => x !== null).length;
      info.querySelector("span").textContent = n + " / " + N + " ingrédients dosés";
      info.querySelector(".av-bar i").style.width = (n / N * 100) + "%";
      const vals = mine.filter(x => x !== null); const avg = vals.length ? vals.reduce((a, b) => a + b + 1, 0) / vals.length / DOSES.length : 0;
      fl.style.setProperty("--h", Math.round(avg * 100) + "%");
      go.disabled = n < N;
    };
    INGREDIENTS.forEach((ing, i) => {
      const c = h("div", "lb-card");
      const hd = h("div", "lb-hd"); hd.innerHTML = `<span class="lb-ico" aria-hidden="true"></span><div><b></b><small></small></div>`;
      hd.querySelector(".lb-ico").textContent = ing[0]; hd.querySelector("b").textContent = ing[1]; hd.querySelector("small").textContent = ing[2];
      const row = h("div", "lb-doses"); row.setAttribute("role", "radiogroup"); row.setAttribute("aria-label", "Dose de " + ing[1]);
      const lab = h("div", "lb-dl", "Choisis une dose");
      const bs = DOSES.map((d, k) => {
        const b = h("button", "lb-d", `<i style="height:${18 + k * 13}%"></i>`); b.type = "button"; b.setAttribute("role", "radio"); b.setAttribute("aria-label", d); b.setAttribute("aria-checked", "false"); b.title = d;
        b.addEventListener("click", () => {
          mine[i] = k; bs.forEach((x, j) => { x.classList.toggle("on", j === k); x.setAttribute("aria-checked", String(j === k)); });
          lab.textContent = d; c.classList.add("done"); burstAt(b, 3); upd();
        });
        row.appendChild(b); return b;
      });
      c.append(hd, row, lab); list.appendChild(c);
    });
    go.addEventListener("click", () => mixing(mine));
    upd();
  }

  function mixing(mine) {
    const id = run;
    root.innerHTML = ""; toTop();
    root.appendChild(h("p", "av-kick", "Étape 2"));
    const t = h("h3", "av-title"); t.textContent = "On mélange tous les ingrédients… ⚗️"; root.appendChild(t);
    const stage = h("div", "lb-mix"); const big = h("div", "lb-big"); const fl = flask(); big.appendChild(fl); stage.appendChild(big); root.appendChild(stage);
    root.appendChild(h("p", "av-note", "Ta recette est en train de se préparer…"));
    const vals = mine.map(x => x + 1), avg = vals.reduce((a, b) => a + b, 0) / N / DOSES.length;
    setTimeout(() => fl.style.setProperty("--h", Math.round(Math.max(.25, avg) * 100) + "%"), 100);
    if (!reduce) {
      INGREDIENTS.forEach((ing, i) => {
        const s = h("span", "lb-fly", ing[0]); s.setAttribute("aria-hidden", "true"); stage.appendChild(s);
        const a = i / N * Math.PI * 2, x0 = 160 + Math.cos(a) * 130, y0 = 120 + Math.sin(a) * 90;
        s.animate([{ left: x0 + "px", top: y0 + "px", opacity: 0, transform: "scale(.5)" }, { left: x0 + "px", top: y0 + "px", opacity: 1, transform: "scale(1)", offset: .2 }, { left: "150px", top: "170px", opacity: 0, transform: "scale(.3)" }], { duration: 1500, delay: i * 130, easing: "ease-in", fill: "both" });
      });
      later(() => big.classList.add("shake"), 1700);
    }
    later(() => { const r = big.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + 40, 26); }, reduce ? 50 : 3000);
    later(() => compare(mine), reduce ? 100 : 3400);
  }

  function compare(mine) {
    const id = run;
    root.innerHTML = ""; toTop();
    root.appendChild(h("p", "av-kick", "Étape 3"));
    const t = h("h3", "av-title"); t.textContent = "Nos deux recettes ❤️"; root.appendChild(t);
    const hn = INGREDIENTS.map((_, i) => her(i));
    const filled = hn.filter(x => x !== null).length;
    root.appendChild(h("p", "av-note", filled ? "Voici ma recette, dévoilée ingrédient par ingrédient. Même dose ou doses différentes ?" : "Mes dosages ne sont pas encore renseignés : voici ta recette en attendant la mienne. 😉"));
    const list = h("div", "lb-list"); root.appendChild(list);
    const same = [], diff = [];
    const per = reduce ? 40 : 420;
    INGREDIENTS.forEach((ing, i) => {
      later(() => {
        const r = h("div", "lb-row");
        const m = hn[i], y = mine[i];
        let badge;
        if (m === null) { r.classList.add("na"); badge = "À compléter"; }
        else if (m === y) { r.classList.add("same"); badge = "✅ Même dose"; same.push(i); }
        else { r.classList.add("diff"); badge = "💬 Doses différentes"; diff.push(i); }
        r.innerHTML = `<div class="t"><span></span><span class="n"></span><span class="b"></span></div><div class="d"><span class="y"></span><span class="m"></span></div>`;
        r.querySelector(".t span").textContent = ing[0]; r.querySelector(".n").textContent = ing[1]; r.querySelector(".b").textContent = badge;
        r.querySelector(".y").innerHTML = "<em>Toi :</em> "; r.querySelector(".y").appendChild(document.createTextNode(DOSES[y]));
        r.querySelector(".m").innerHTML = "<em>Moi :</em> "; r.querySelector(".m").appendChild(document.createTextNode(m === null ? "ma dose reste à compléter 😉" : DOSES[m]));
        list.appendChild(r); if (!reduce) r.scrollIntoView({ block: "nearest", behavior: "smooth" });
        if (m !== null && m === y) burstAt(r, 3);
      }, 500 + i * per);
    });
    later(() => summary(mine, hn, same, diff), 500 + N * per + 300);
  }

  function chips(ids) { const d = h("div", "lb-chips"); ids.forEach(i => { const s = h("span"); s.textContent = INGREDIENTS[i][0] + " " + INGREDIENTS[i][1]; d.appendChild(s); }); return d; }

  function summary(mine, hn, same, diff) {
    const filled = hn.filter(x => x !== null).length;
    const sum = h("div", "lb-sum lb-noprint");
    if (filled) {
      const a = h("div", "lb-box"); a.appendChild(h("h4", "", "✅ Là où nous sommes d'accord (" + same.length + ")")); a.appendChild(same.length ? chips(same) : h("p", "", "Aucun ingrédient dosé de la même façon cette fois… et c'est ce qui rend la discussion intéressante !"));
      const b = h("div", "lb-box"); b.appendChild(h("h4", "", "💬 Là où nos dosages diffèrent (" + diff.length + ")")); b.appendChild(diff.length ? chips(diff) : h("p", "", "Aucune différence : nos recettes sont identiques !"));
      sum.append(a, b);
      let best, label;
      if (same.length) { const mx = Math.max(...same.map(i => mine[i])); best = same.filter(i => mine[i] === mx); label = "Notre ingrédient le plus important en commun"; }
      else { const sc = INGREDIENTS.map((_, i) => (hn[i] === null ? -1 : Math.min(hn[i], mine[i]))); const mx = Math.max(...sc); best = sc.map((s, i) => (s === mx ? i : -1)).filter(i => i >= 0); label = "Le plus fort des deux côtés"; }
      const c = h("div", "lb-box"); c.appendChild(h("h4", "", "⭐ " + label)); c.appendChild(chips(best));
      if (same.length) c.appendChild(h("p", "av-note", "Dose choisie par nous deux : " + DOSES[mine[best[0]]].toLowerCase() + "."));
      sum.appendChild(c);
    }
    if (filled && filled < N) sum.appendChild(h("p", "av-note", (N - filled) + " ingrédient" + (N - filled > 1 ? "s" : "") + " non comparé" + (N - filled > 1 ? "s" : "") + " : mes dosages sont encore à compléter."));
    root.appendChild(sum);
    /* recette finale comparée */
    const sheet = h("div", "lb-sheet"); sheet.id = "lb-sheet";
    sheet.appendChild(h("h4", "", "Notre recette comparée ⚗️"));
    INGREDIENTS.forEach((ing, i) => {
      const r = h("div", "lb-sr");
      const nm = h("b"); nm.textContent = ing[0] + " " + ing[1];
      const bars = h("div", "bars"); bars.innerHTML = `<i class="a" style="width:${(mine[i] + 1) / DOSES.length * 100}%"></i>` + (hn[i] === null ? "" : `<i class="m" style="width:${(hn[i] + 1) / DOSES.length * 100}%"></i>`);
      const sm = h("small"); sm.textContent = "Toi : " + DOSES[mine[i]] + (hn[i] === null ? "" : " · Moi : " + DOSES[hn[i]]);
      r.append(nm, bars, sm); sheet.appendChild(r);
    });
    sheet.appendChild(h("div", "lb-leg", "<span>Ta dose</span><span>Ma dose</span>"));
    root.appendChild(sheet);
    const acts = h("div", "av-acts lb-noprint"); const go = h("button", "av-btn main", "Découvrir l'ingrédient mystère ✨"); go.type = "button"; acts.appendChild(go); root.appendChild(acts);
    sheet.scrollIntoView && !reduce && sum.scrollIntoView({ block: "start", behavior: "smooth" });
    go.addEventListener("click", () => { acts.remove(); mystery(mine, hn, sheet); });
  }

  function mystery(mine, hn, sheet) {
    const box = h("div", "lb-myst");
    box.innerHTML = `<span class="fi" aria-hidden="true">🧪</span><h4></h4><p></p>`;
    box.querySelector("h4").textContent = MYST_TITLE; box.querySelector("p").textContent = MYST;
    root.appendChild(box);
    const foot = h("div"); foot.style.cssText = "text-align:center;font-size:12.5px;font-style:italic;color:#80626A;border-top:1px dashed #EBD3CF;margin-top:8px;padding-top:8px";
    foot.textContent = "Ingrédient mystère : toi et moi ❤️"; sheet.appendChild(foot);
    box.scrollIntoView({ block: "center", behavior: reduce ? "auto" : "smooth" });
    later(() => { const r = box.getBoundingClientRect(); burst(r.left + r.width * .3, r.top + 40, 22); burst(r.left + r.width * .7, r.top + 40, 22); }, 400);
    const acts = h("div", "av-acts lb-noprint");
    const pr = h("button", "av-btn ghost", "🖨️ Imprimer notre recette"), dl = h("button", "av-btn ghost", "⬇️ Télécharger (.txt)"), again = h("button", "av-btn main", "Refaire une potion"); pr.type = dl.type = again.type = "button";
    const note = h("p", "av-note lb-noprint"); note.setAttribute("role", "status");
    pr.addEventListener("click", () => { note.textContent = "Impression en cours… si rien ne s'ouvre, utilise Ctrl/Cmd + P dans ton navigateur."; try { window.print(); } catch (e) {} });
    dl.addEventListener("click", () => {
      const lines = ["LE LABORATOIRE DE NOTRE COUPLE ❤️", ""];
      INGREDIENTS.forEach((ing, i) => lines.push(ing[0] + " " + ing[1] + " — Toi : " + DOSES[mine[i]] + (hn[i] === null ? "" : " | Moi : " + DOSES[hn[i]])));
      lines.push("", MYST_TITLE, MYST);
      try {
        const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" })); a.download = "notre-recette.txt";
        document.body.appendChild(a); a.click(); a.remove(); note.textContent = "Recette téléchargée ❤️";
      } catch (e) { note.textContent = "Le téléchargement n'a pas fonctionné : utilise plutôt l'impression."; }
    });
    again.addEventListener("click", start);
    acts.append(pr, dl, again); root.append(acts, note);
  }

  window.showLaboratoire = function () {
    clear(); run++;
    root = window.avMount("lb");
    root.appendChild(h("p", "av-kick", "Case 25"));
    root.appendChild(h("div", "av-icons", "<span aria-hidden='true'>⚗️</span><span aria-hidden='true'>❤️</span><span aria-hidden='true'>🧪</span>"));
    const t = h("h3", "av-title"); t.textContent = "Le laboratoire de notre couple ❤️"; root.appendChild(t);
    root.appendChild(h("p", "av-text", N + " ingrédients représentent ce qui fait une belle relation. Dose chacun comme tu le ressens, puis nous comparerons nos deux recettes… et un dernier ingrédient, mystérieux, t'attend à la fin."));
    const go = h("button", "av-btn main", "Entrer dans le laboratoire"); go.type = "button"; go.addEventListener("click", start);
    const acts = h("div", "av-acts"); acts.appendChild(go); root.appendChild(acts);
  };
})();


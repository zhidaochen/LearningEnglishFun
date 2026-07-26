const defaultWords = [
  "after",
  "could",
  "every",
  "from",
  "once",
  "round",
  "their",
  "were",
  "ask",
  "because",
  "find",
  "jump",
  "play",
  "show",
  "two",
  "what",
];
const REQUIRED_WORD_COUNT = 10;

const themes = {
  penguin: {
    id: "penguin",
    name: "Penguin Pizza Rescue",
    badge: "Icy",
    accent: "#4f95ff",
    deep: "#245dd8",
    story: "A penguin must deliver pizzas through an icy town.",
    intro: "The penguin needs your word power to keep the delivery moving.",
    line: "The penguin heard a word in the snow. Help it choose the match.",
  },
  dinosaur: {
    id: "dinosaur",
    name: "Dinosaur School Escape",
    badge: "Roars",
    accent: "#35b37a",
    deep: "#1f8a57",
    story: "A dinosaur is sneaking out of school with a backpack full of stickers.",
    intro: "The dino wants to practice words before the bell rings.",
    line: "The dinosaur found a missing word on the chalkboard.",
  },
  space: {
    id: "space",
    name: "Space Hamster Delivery",
    badge: "Cosmic",
    accent: "#ff8f3d",
    deep: "#d9621c",
    story: "A hamster pilot is delivering snacks between moon bases.",
    intro: "The hamster needs a correct word to land the rocket safely.",
    line: "The hamster heard a word over the moon radio.",
  },
};

const gameTemplates = [
  {
    id: "ice-word-jump",
    name: "Ice Word Jump",
    instruction: (target) => `Listen for ${target}. Tap the matching ice block.`,
    voice: (target) => `Find the word ${target}.`,
    builder: buildIceWordJump,
  },
  {
    id: "feed-word-monster",
    name: "Feed the Word Monster",
    instruction: (target) => `Feed the monster the word ${target}.`,
    voice: (target) => `Feed the monster ${target}.`,
    builder: buildFeedWordMonster,
  },
  {
    id: "silly-sentence-builder",
    name: "Silly Sentence Builder",
    instruction: (target) => `Put the missing word into the sentence.`,
    voice: (target) => `Choose the word ${target} for the sentence.`,
    builder: buildSentenceBuilder,
  },
];

const state = {
  phase: "setup",
  parentName: "Alex",
  childName: "Mia",
  themeId: "penguin",
  sessionLength: REQUIRED_WORD_COUNT,
  extractedText: "",
  confirmedWords: [...defaultWords.slice(0, REQUIRED_WORD_COUNT)],
  sessionWords: [],
  games: [],
  currentGameIndex: 0,
  stars: 0,
  correctCount: 0,
  totalAttempts: 0,
  wrongWords: new Set(),
  completedRounds: [],
  localProgress: loadProgress(),
  imageUrl: "",
  speechSupported: "speechSynthesis" in window,
};

const elements = {
  setupScreen: document.getElementById("setup-screen"),
  gameScreen: document.getElementById("game-screen"),
  summaryScreen: document.getElementById("summary-screen"),
  themeGrid: document.getElementById("theme-grid"),
  parentName: document.getElementById("parent-name"),
  childName: document.getElementById("child-name"),
  sessionLength: document.getElementById("session-length"),
  wordImage: document.getElementById("word-image"),
  imagePreview: document.getElementById("image-preview"),
  wordEditor: document.getElementById("word-editor"),
  wordChips: document.getElementById("word-chips"),
  ocrStatus: document.getElementById("ocr-status"),
  startButton: document.getElementById("start-button"),
  extractButton: document.getElementById("extract-button"),
  sampleOcrButton: document.getElementById("sample-ocr-button"),
  setupProgress: document.getElementById("progress-pill"),
  storyThemeLabel: document.getElementById("story-theme-label"),
  storyTitle: document.getElementById("story-title"),
  storySummary: document.getElementById("story-summary"),
  starCount: document.getElementById("star-count"),
  roundCount: document.getElementById("round-count"),
  characterStage: document.getElementById("character-stage"),
  characterAvatar: document.getElementById("character-avatar"),
  speechBubble: document.getElementById("speech-bubble"),
  repeatVoiceButton: document.getElementById("repeat-voice-button"),
  gameName: document.getElementById("game-name"),
  gameInstructions: document.getElementById("game-instructions"),
  gameArea: document.getElementById("game-area"),
  summaryTitle: document.getElementById("summary-title"),
  summaryCopy: document.getElementById("summary-copy"),
  summaryStars: document.getElementById("summary-stars"),
  summaryMastered: document.getElementById("summary-mastered"),
  summaryTricky: document.getElementById("summary-tricky"),
  reportGrid: document.getElementById("report-grid"),
  trickyWordChips: document.getElementById("tricky-word-chips"),
  replayButton: document.getElementById("replay-button"),
  restartButton: document.getElementById("restart-button"),
  toast: document.getElementById("toast"),
  confettiLayer: document.getElementById("confetti-layer"),
};

let speechUtterance = null;
let activeDragWord = null;
let activeDropCallback = null;

function loadProgress() {
  try {
    const raw = localStorage.getItem("sightquest-progress");
    if (!raw) {
      return {
        sessions: 0,
        stars: 0,
        wordsPracticed: 0,
        trickyWords: [],
        lastTheme: "penguin",
      };
    }
    return JSON.parse(raw);
  } catch {
    return {
      sessions: 0,
      stars: 0,
      wordsPracticed: 0,
      trickyWords: [],
      lastTheme: "penguin",
    };
  }
}

function saveProgress() {
  localStorage.setItem("sightquest-progress", JSON.stringify(state.localProgress));
}

function updateLocalProgress(sessionResult) {
  const trickyWords = new Set(state.localProgress.trickyWords || []);
  sessionResult.wrongWords.forEach((word) => trickyWords.add(word));
  state.localProgress.sessions += 1;
  state.localProgress.stars += sessionResult.stars;
  state.localProgress.wordsPracticed += sessionResult.sessionWords.length;
  state.localProgress.trickyWords = [...trickyWords].slice(0, 20);
  state.localProgress.lastTheme = state.themeId;
  saveProgress();
}

function showScreen(screenName) {
  elements.setupScreen.classList.toggle("hidden", screenName !== "setup");
  elements.gameScreen.classList.toggle("hidden", screenName !== "game");
  elements.summaryScreen.classList.toggle("hidden", screenName !== "summary");
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

function uniqueWords(words) {
  return [...new Set(words.map((word) => word.trim().toLowerCase()).filter(Boolean))];
}

function parseWordInput(text) {
  return uniqueWords(
    text
      .replace(/[\n/]+/g, " ")
      .split(/[\s,.;:!?()\[\]{}"'`~|\\-]+/)
      .filter(Boolean),
  );
}

function renderThemeOptions() {
  elements.themeGrid.innerHTML = Object.values(themes)
    .map(
      (theme) => `
        <button class="theme-card" type="button" data-theme="${theme.id}" data-selected="${theme.id === state.themeId}">
          <span class="theme-badge" style="background:${theme.accent}">${theme.badge}</span>
          <strong>${theme.name}</strong>
          <span>${theme.story}</span>
        </button>
      `,
    )
    .join("");

  elements.themeGrid.querySelectorAll(".theme-card").forEach((button) => {
    button.addEventListener("click", () => {
      state.themeId = button.dataset.theme;
      renderThemeOptions();
      renderSetupReport();
    });
  });
}

function renderWordChips(targetElement, words, trickyWords = []) {
  targetElement.innerHTML = words
    .map((word) => {
      const tricky = trickyWords.includes(word);
      return `<span class="word-chip ${tricky ? "is-tricky" : ""}">${capitalize(word)}</span>`;
    })
    .join("");
}

function renderSetupReport() {
  const summary = state.localProgress;
  elements.setupProgress.textContent = `${summary.stars || 0} stars total`;
  renderWordChips(elements.wordChips, state.confirmedWords, state.localProgress.trickyWords || []);
}

function setStatus(message) {
  elements.ocrStatus.textContent = message;
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    elements.toast.classList.remove("show");
  }, 1700);
}

function speak(text) {
  if (!state.speechSupported) {
    return;
  }
  window.speechSynthesis.cancel();
  speechUtterance = new SpeechSynthesisUtterance(text);
  speechUtterance.rate = 0.96;
  speechUtterance.pitch = 1.1;
  speechUtterance.lang = "en-US";
  window.speechSynthesis.speak(speechUtterance);
}

function setAvatarMood(mood) {
  elements.characterAvatar.classList.remove("happy", "laugh", "disgust", "confetti");
  if (mood) {
    elements.characterAvatar.classList.add(mood);
  }
}

function displayConfetti() {
  const colors = ["#ff8f3d", "#4f95ff", "#33b37b", "#ffd86b", "#ff5c7c"];
  elements.confettiLayer.innerHTML = "";
  for (let index = 0; index < 28; index += 1) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[index % colors.length];
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 180}px`);
    piece.style.animationDelay = `${Math.random() * 0.15}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    elements.confettiLayer.appendChild(piece);
  }
  setTimeout(() => {
    elements.confettiLayer.innerHTML = "";
  }, 1700);
}

function flashButton(button, className) {
  button.classList.add(className);
  setTimeout(() => button.classList.remove(className), 420);
}

function createChoiceSet(targetWord, sourceWords, count = 4) {
  const pool = uniqueWords([...sourceWords, ...defaultWords, targetWord]);
  const distractors = pool.filter((word) => word !== targetWord).sort(() => Math.random() - 0.5).slice(0, count - 1);
  return uniqueWords([targetWord, ...distractors]).sort(() => Math.random() - 0.5);
}

function pickWordsForSession(words, sessionLength) {
  return uniqueWords(words).slice(0, sessionLength);
}

function buildMiniGames(sessionWords) {
  return sessionWords.map((targetWord, index) => {
    const template = gameTemplates[index % gameTemplates.length];
    return template.builder(targetWord, sessionWords, template);
  });
}

function buildIceWordJump(targetWord, sessionWords, template) {
  const choices = createChoiceSet(targetWord, sessionWords, 5);
  return {
    ...template,
    targetWord,
    choices,
    render(gameState) {
      return `
        <section class="game-stack">
          <div class="game-card">
            <h4>Choose the matching ice block</h4>
            <p class="helper-note">${template.instruction(targetWord)}</p>
          </div>
          <div class="game-card">
            <p class="helper-note">Tap the word that sounds like the one in the bubble.</p>
            <div class="option-grid">
              ${choices
                .map(
                  (word) => `
                    <button class="option-card" type="button" data-word="${word}">${capitalize(word)}</button>
                  `,
                )
                .join("")}
            </div>
          </div>
        </section>
      `;
    },
    afterRender(gameState) {
      elements.gameArea.querySelectorAll(".option-card").forEach((button) => {
        button.addEventListener("click", () => handleChoice(button, targetWord, button.dataset.word, gameState, button));
      });
    },
  };
}

function buildFeedWordMonster(targetWord, sessionWords, template) {
  const choices = createChoiceSet(targetWord, sessionWords, 5);
  return {
    ...template,
    targetWord,
    choices,
    render(gameState) {
      return `
        <section class="game-stack">
          <div class="game-card">
            <h4>Feed the monster</h4>
            <p class="helper-note">${template.instruction(targetWord)}</p>
          </div>
          <div class="game-card">
            <div class="option-grid">
              ${choices
                .map(
                  (word) => `
                    <button class="word-card" type="button" data-word="${word}">${capitalize(word)}</button>
                  `,
                )
                .join("")}
            </div>
          </div>
        </section>
      `;
    },
    afterRender(gameState) {
      elements.gameArea.querySelectorAll(".word-card").forEach((button) => {
        button.addEventListener("click", () => handleChoice(button, targetWord, button.dataset.word, gameState, button));
      });
    },
  };
}

function buildSentenceBuilder(targetWord, sessionWords, template) {
  const choices = createChoiceSet(targetWord, sessionWords, 4);
  const sentencePool = [
    `The ${state.themeId === "space" ? "hamster" : state.themeId === "dinosaur" ? "dino" : "penguin"} found the word ____ in a funny sentence.`,
    `The silly mission needed the word ____ to continue.`,
    `A happy character said, "Please add ____ to the story!"`,
  ];
  const sentence = sentencePool[Math.floor(Math.random() * sentencePool.length)];

  return {
    ...template,
    targetWord,
    choices,
    render(gameState) {
      return `
        <section class="game-stack">
          <div class="game-card">
            <h4>Build the silly sentence</h4>
            <p class="helper-note">${template.instruction(targetWord)}</p>
          </div>
          <div class="game-card">
            <div class="sentence-grid">
              <div class="bubble" style="margin:0">${sentence.replace("____", `<strong id="sentence-blank">____</strong>`)}</div>
              <div class="drop-slot" id="sentence-drop" tabindex="0" aria-label="Sentence drop zone">Drop or click a word</div>
            </div>
            <p class="helper-note" style="margin-top: 14px;">Tap a word, then tap the blank. Drag works on desktop too.</p>
            <div class="card-grid" style="margin-top: 12px;">
              ${choices
                .map(
                  (word) => `
                    <button class="drag-word" type="button" draggable="true" data-word="${word}">${capitalize(word)}</button>
                  `,
                )
                .join("")}
            </div>
          </div>
        </section>
      `;
    },
    afterRender(gameState) {
      const dropZone = document.getElementById("sentence-drop");
      const wordButtons = [...elements.gameArea.querySelectorAll(".drag-word")];
      wordButtons.forEach((button) => {
        button.addEventListener("click", () => {
          activeDragWord = button.dataset.word;
          activeDropCallback = () => submitSentenceGuess(targetWord, activeDragWord, button, dropZone, gameState);
          wordButtons.forEach((candidate) => candidate.classList.remove("active"));
          button.classList.add("active");
          showToast(`${capitalize(activeDragWord)} selected`);
          speak(`Selected ${activeDragWord}. Now tap the blank.`);
        });
        button.addEventListener("dragstart", () => {
          activeDragWord = button.dataset.word;
        });
      });

      dropZone.addEventListener("dragover", (event) => {
        event.preventDefault();
        dropZone.classList.add("filled");
      });
      dropZone.addEventListener("dragleave", () => dropZone.classList.remove("filled"));
      dropZone.addEventListener("drop", (event) => {
        event.preventDefault();
        const word = event.dataTransfer.getData("text/plain") || activeDragWord;
        submitSentenceGuess(targetWord, word, null, dropZone, gameState);
      });
      dropZone.addEventListener("click", () => {
        if (activeDragWord) {
          submitSentenceGuess(targetWord, activeDragWord, null, dropZone, gameState);
        } else {
          showToast("Choose a word first.");
        }
      });
    },
  };
}

function handleChoice(button, targetWord, selectedWord, gameState) {
  gameState.totalAttempts += 1;
  if (selectedWord === targetWord) {
    button.classList.add("correct");
    gameState.correct = true;
    onCorrectGuess(targetWord, button, gameState);
    return;
  }

  button.classList.add("wrong");
  gameState.wrongWords.add(targetWord);
  flashAvatar("disgust");
  showToast(`Not quite. Try again.`);
  speak(`Not quite. Try again.`);
}

function submitSentenceGuess(targetWord, selectedWord, button, dropZone, gameState) {
  if (!selectedWord) {
    return;
  }
  gameState.totalAttempts += 1;
  if (selectedWord === targetWord) {
    if (button) {
      button.classList.add("correct");
    }
    dropZone.textContent = capitalize(selectedWord);
    dropZone.classList.add("filled");
    onCorrectGuess(targetWord, button || dropZone, gameState);
    return;
  }

  if (button) {
    button.classList.add("wrong");
  }
  gameState.wrongWords.add(targetWord);
  flashAvatar("laugh");
  showToast(`Silly choice. Listen again.`);
  speak(`Silly choice. Listen again.`);
}

function flashAvatar(mood) {
  setAvatarMood(mood);
  setTimeout(() => setAvatarMood(""), 1000);
}

function onCorrectGuess(targetWord, control, gameState) {
  gameState.correct = true;
  gameState.correctCount += 1;
  gameState.stars += 1;
  state.stars = gameState.stars;
  elements.starCount.textContent = String(state.stars);
  elements.progressPill = `${state.stars} stars`;
  state.completedRounds.push(targetWord);
  state.localProgress.trickyWords = state.localProgress.trickyWords || [];
  if (control && control.classList && control.classList.contains("drag-word")) {
    control.classList.remove("wrong");
    control.classList.add("correct");
  }
  setAvatarMood("happy");
  elements.setupProgress.textContent = `${state.localProgress.stars + state.stars} stars total`;
  displayConfetti();
  showToast(`Great job! ${capitalize(targetWord)} matched.`);
  speak(`Great job. ${targetWord}.`);
  setTimeout(() => {
    nextGame();
  }, 850);
}

function renderGame(gameState = {}) {
  const currentGame = state.games[state.currentGameIndex];
  const theme = themes[state.themeId];
  elements.storyThemeLabel.textContent = theme.badge;
  elements.storyTitle.textContent = theme.name;
  elements.storySummary.textContent = `${theme.story} ${theme.intro}`;
  elements.starCount.textContent = String(state.stars);
  elements.roundCount.textContent = `${state.currentGameIndex + 1} / ${state.games.length}`;
  elements.characterStage.style.background = `linear-gradient(180deg, ${theme.accent}22, rgba(255,255,255,0.95))`;
  elements.gameName.textContent = currentGame.name;
  elements.gameInstructions.textContent = currentGame.instruction(currentGame.targetWord);
  elements.speechBubble.textContent = `${theme.line} ${currentGame.voice(currentGame.targetWord)}`;
  elements.gameArea.innerHTML = currentGame.render(gameState);
  currentGame.afterRender(state);
  speak(`${theme.line} ${currentGame.voice(currentGame.targetWord)}`);
}

function startAdventure(useWrongWords = false) {
  const rawWords = parseWordInput(elements.wordEditor.value);
  state.confirmedWords = rawWords.length ? uniqueWords(rawWords).slice(0, REQUIRED_WORD_COUNT) : [...defaultWords.slice(0, REQUIRED_WORD_COUNT)];
  if (state.confirmedWords.length < REQUIRED_WORD_COUNT) {
    setStatus(`Please confirm all ${REQUIRED_WORD_COUNT} words before starting.`);
    showToast(`Need ${REQUIRED_WORD_COUNT} words.`);
    renderSetupReport();
    return;
  }
  state.parentName = elements.parentName.value.trim() || "Alex";
  state.childName = elements.childName.value.trim() || "Mia";
  state.sessionLength = REQUIRED_WORD_COUNT;
  state.sessionWords = pickWordsForSession(
    useWrongWords ? [...state.wrongWords] : state.confirmedWords,
    state.sessionLength,
  );
  state.games = buildMiniGames(state.sessionWords);
  state.currentGameIndex = 0;
  state.stars = 0;
  state.correctCount = 0;
  state.totalAttempts = 0;
  state.wrongWords = new Set();
  state.completedRounds = [];
  showScreen("game");
  renderGame(state);
}

function nextGame() {
  if (state.currentGameIndex < state.games.length - 1) {
    state.currentGameIndex += 1;
    renderGame(state);
    return;
  }
  finishAdventure();
}

function finishAdventure() {
  const sessionResult = {
    stars: state.stars,
    sessionWords: state.sessionWords,
    wrongWords: [...state.wrongWords],
  };
  updateLocalProgress(sessionResult);
  state.localProgress = loadProgress();
  elements.summaryTitle.textContent = `${state.childName} finished the mission!`;
  elements.summaryCopy.textContent = `The ${themes[state.themeId].name.toLowerCase()} story is complete. ${state.correctCount} words were matched in this session, and tricky words can be replayed any time.`;
  elements.summaryStars.textContent = String(state.stars);
  elements.summaryMastered.textContent = String(state.sessionWords.length);
  elements.summaryTricky.textContent = String(state.wrongWords.size);
  renderReportCards(sessionResult);
  renderWordChips(elements.trickyWordChips, [...state.wrongWords], [...state.wrongWords]);
  elements.replayButton.disabled = state.wrongWords.size === 0;
  showScreen("summary");
}

function renderReportCards(sessionResult) {
  const progress = state.localProgress;
  const cards = [
    ["Sessions played", String(progress.sessions)],
    ["Total stars", String(progress.stars)],
    ["Words practiced", String(progress.wordsPracticed)],
    ["Current theme", themes[state.themeId].name],
  ];

  elements.reportGrid.innerHTML = cards
    .map(
      ([label, value]) => `
        <div class="report-card">
          <strong>${value}</strong>
          <span>${label}</span>
        </div>
      `,
    )
    .join("");
}

async function extractWordsFromImage(file) {
  if (!window.Tesseract) {
    await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js");
  }
  const worker = await window.Tesseract.createWorker("eng");
  const result = await worker.recognize(file);
  await worker.terminate();
  return result.data.text || "";
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load ${src}`));
    document.head.appendChild(script);
  });
}

async function handleImageUpload(file) {
  if (!file) {
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    elements.imagePreview.src = reader.result;
    elements.imagePreview.style.display = "block";
  };
  reader.readAsDataURL(file);

  setStatus("Reading the image...");
  try {
    const text = await extractWordsFromImage(file);
    state.extractedText = text;
    const words = parseWordInput(text);
    if (words.length) {
      elements.wordEditor.value = words.join(", ");
      state.confirmedWords = words;
      renderSetupReport();
      setStatus(`OCR found ${words.length} word${words.length === 1 ? "" : "s"}. Please confirm or edit.`);
      showToast("Words extracted.");
    } else {
      setStatus("OCR could not read much text. Please type or paste the words manually.");
      showToast("Manual edit needed.");
    }
  } catch (error) {
    console.error(error);
    setStatus("OCR could not run in this browser. Please paste the words manually or use sample words.");
    showToast("OCR unavailable.");
  }
}

function useSampleWords() {
  const sample = ["after", "could", "every", "from", "once", "round", "their", "were", "ask", "because"];
  elements.wordEditor.value = sample.join(", ");
  state.confirmedWords = sample;
  renderSetupReport();
  setStatus("Loaded the sample sight-word list.");
  showToast("Sample words loaded.");
}

function bindEvents() {
  elements.wordImage.addEventListener("change", () => {
    handleImageUpload(elements.wordImage.files?.[0]);
  });

  elements.wordEditor.addEventListener("input", () => {
    state.confirmedWords = parseWordInput(elements.wordEditor.value);
    renderSetupReport();
  });

  elements.extractButton.addEventListener("click", async () => {
    const file = elements.wordImage.files?.[0];
    if (!file) {
      setStatus("Choose a photo first, or paste the words below.");
      return;
    }
    await handleImageUpload(file);
  });

  elements.sampleOcrButton.addEventListener("click", useSampleWords);

  elements.startButton.addEventListener("click", () => {
    startAdventure(false);
  });

  elements.repeatVoiceButton.addEventListener("click", () => {
    const currentGame = state.games[state.currentGameIndex];
    if (currentGame) {
      speak(currentGame.voice(currentGame.targetWord));
    }
  });

  elements.replayButton.addEventListener("click", () => {
    if (state.wrongWords.size > 0) {
      showToast("Replay tricky words.");
      startAdventure(true);
    }
  });

  elements.restartButton.addEventListener("click", () => {
    state.wrongWords = new Set();
    state.completedRounds = [];
    showScreen("setup");
    renderSetupReport();
  });
}

function hydrateSetupDefaults() {
  elements.parentName.value = state.parentName;
  elements.childName.value = state.childName;
  if (elements.sessionLength) {
    elements.sessionLength.value = String(state.sessionLength);
  }
  elements.wordEditor.value = state.confirmedWords.join(", ");
  renderThemeOptions();
  renderSetupReport();
  const progress = state.localProgress;
  elements.setupProgress.textContent = `${progress.stars || 0} stars total`;
}

function initialize() {
  hydrateSetupDefaults();
  bindEvents();
  setStatus("No upload yet. Add a photo or paste words manually.");
}

initialize();

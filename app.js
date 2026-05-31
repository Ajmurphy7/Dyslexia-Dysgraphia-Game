// State variables
let currentIndex = 0;
let selectedTiles = [];
let currentWordData = null;
let shuffleTiles = [];

// Speech API elements
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;
let isListening = false;

// DOM Elements
const levelCategory = document.getElementById("levelCategory");
const svgContainer = document.getElementById("svgContainer");
const wordClue = document.getElementById("wordClue");
const assemblyDisplay = document.getElementById("assemblyDisplay");
const tilesGrid = document.getElementById("tilesGrid");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");
const micStatus = document.getElementById("micStatus");

// Buttons
const btnBreathe = document.getElementById("btnBreathe");
const btnHearClue = document.getElementById("btnHearClue");
const btnSpeak = document.getElementById("btnSpeak");
const speakBtnText = document.getElementById("speakBtnText");
const btnPronounce = document.getElementById("btnPronounce");
const btnClear = document.getElementById("btnClear");
const btnSoundHint = document.getElementById("btnSoundHint");
const btnLetterHint = document.getElementById("btnLetterHint");

// Overlays
const breatheOverlay = document.getElementById("breatheOverlay");
const breathingCircle = document.getElementById("breathingCircle");
const breathingInstruction = document.getElementById("breathingInstruction");
const btnCloseBreathe = document.getElementById("btnCloseBreathe");

const successOverlay = document.getElementById("successOverlay");
const successWord = document.getElementById("successWord");
const btnNextWord = document.getElementById("btnNextWord");

// Breathing interval reference
let breathingInterval = null;

// Initialize Web Speech Synthesis Voice helper
function speakText(text) {
  if ("speechSynthesis" in window) {
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    // Find a friendly natural voice if available
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(voice => voice.lang.startsWith("en-") && voice.name.includes("Google")) || 
                         voices.find(voice => voice.lang.startsWith("en-")) || 
                         voices[0];
    if (englishVoice) {
      utterance.voice = englishVoice;
    }
    utterance.rate = 0.85; // Slow down slightly for easier processing
    utterance.pitch = 1.05; // Slightly warmer/friendly tone
    window.speechSynthesis.speak(utterance);
  } else {
    console.warn("Speech synthesis not supported in this browser.");
  }
}

// Ensure voices are loaded (Chrome lazy loading)
if (typeof speechSynthesis !== "undefined" && speechSynthesis.onvoiceschanged !== undefined) {
  speechSynthesis.onvoiceschanged = () => {};
}

// Speech Recognition Initialization
function initSpeechRecognition() {
  if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      isListening = true;
      btnSpeak.classList.add("listening");
      speakBtnText.innerText = "Listening...";
      showMicStatus("Listening... Say the word aloud!", "listening-active");
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim().toUpperCase();
      const target = currentWordData.word.toUpperCase();
      
      console.log(`Spoken: "${transcript}", Target: "${target}"`);
      
      if (transcript === target || transcript.includes(target)) {
        // Complete word
        showMicStatus(`Heard: "${transcript}" - Correct!`, "listening-active");
        setTimeout(() => {
          triggerSuccess();
        }, 800);
      } else {
        showMicStatus(`Heard: "${transcript}"... Try again!`, "error-active");
      }
    };

    recognition.onerror = (event) => {
      console.error("Speech Recognition Error:", event.error);
      if (event.error === "no-speech") {
        showMicStatus("No speech detected. Make sure you are speaking clearly.", "error-active");
      } else if (event.error === "not-allowed") {
        showMicStatus("Mic permission blocked! Click the lock/settings icon next to URL to Allow.", "error-active");
      } else {
        showMicStatus(`Microphone error (${event.error}). Please check settings.`, "error-active");
      }
      resetMicButtonState();
    };


    recognition.onend = () => {
      resetMicButtonState();
    };
  } else {
    // Graceful fallback for browsers without SpeechRecognition (e.g. Firefox desktop/iOS Chrome)
    console.warn("Speech recognition not supported in this browser.");
    btnSpeak.classList.add("disabled");
    btnSpeak.title = "Voice recognition not supported in this browser";
  }
}

function resetMicButtonState() {
  isListening = false;
  btnSpeak.classList.remove("listening");
  speakBtnText.innerText = "Say It";
  setTimeout(() => {
    micStatus.classList.add("hide");
  }, 3000);
}

function showMicStatus(text, className) {
  micStatus.innerText = text;
  micStatus.className = "mic-status-bubble"; // Reset
  if (className) micStatus.classList.add(className);
}

// Load Word
function loadWord(index) {
  if (index >= wordBank.length) {
    // Wrap around to start if finished
    currentIndex = 0;
    index = 0;
  }
  
  currentWordData = wordBank[index];
  selectedTiles = [];
  
  // Set details
  levelCategory.innerText = currentWordData.category.toUpperCase();
  svgContainer.innerHTML = currentWordData.svg;
  wordClue.innerText = currentWordData.clue;
  
  // Update progress
  const progressPercent = ((index + 1) / wordBank.length) * 100;
  progressFill.style.width = `${progressPercent}%`;
  progressText.innerText = `Word ${index + 1} of ${wordBank.length}`;
  
  // Build tile pool (correct syllables + distractors)
  const allTiles = [...currentWordData.syllables, ...currentWordData.distractors];
  
  // Shuffle algorithm (Fisher-Yates)
  for (let i = allTiles.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [allTiles[i], allTiles[j]] = [allTiles[j], allTiles[i]];
  }
  shuffleTiles = allTiles;
  
  renderTiles();
  renderAssembly();
}

// Render Tile Selection Grid
function renderTiles() {
  tilesGrid.innerHTML = "";
  shuffleTiles.forEach((segment, idx) => {
    const tileBtn = document.createElement("button");
    tileBtn.className = "tile";
    tileBtn.innerText = segment.toLowerCase();
    tileBtn.dataset.index = idx;
    
    // Check if this instance is already selected
    const isSelected = selectedTiles.some(selected => selected.originalIdx === idx);
    if (isSelected) {
      tileBtn.classList.add("disabled");
      tileBtn.setAttribute("disabled", "true");
    }
    
    tileBtn.addEventListener("click", () => selectTile(segment, idx));
    tilesGrid.appendChild(tileBtn);
  });
}

// Render Constructed Word Slot
function renderAssembly() {
  assemblyDisplay.innerHTML = "";
  
  if (selectedTiles.length === 0) {
    // Show placeholder slot bounds
    const placeholder = document.createElement("span");
    placeholder.style.color = "var(--text-muted)";
    placeholder.style.fontSize = "0.95rem";
    placeholder.style.fontStyle = "italic";
    placeholder.innerText = "Tap tiles to build word...";
    assemblyDisplay.appendChild(placeholder);
    return;
  }
  
  selectedTiles.forEach((tileObj) => {
    const tileSpan = document.createElement("span");
    tileSpan.className = "tile";
    tileSpan.innerText = tileObj.val.toLowerCase();
    assemblyDisplay.appendChild(tileSpan);
  });
}

// Handle Syllable Tile Tap
function selectTile(val, originalIdx) {
  selectedTiles.push({ val, originalIdx });
  renderAssembly();
  renderTiles();
  
  // Check correctness
  const builtWord = selectedTiles.map(t => t.val).join("").toUpperCase();
  const targetWord = currentWordData.word.toUpperCase();
  
  if (builtWord === targetWord) {
    setTimeout(() => {
      triggerSuccess();
    }, 400);
  } else if (builtWord.length >= targetWord.length) {
    // Exceeded length but incorrect, give subtle hint by shaking or letting them clear
    assemblyDisplay.classList.add("shake");
    setTimeout(() => assemblyDisplay.classList.remove("shake"), 500);
  }
}

// Trigger Word Completion Overlay
function triggerSuccess() {
  successWord.innerText = currentWordData.word.toUpperCase();
  successOverlay.classList.remove("hide");
  
  // Play correct pronunciation
  speakText(currentWordData.word);
}

// Event Listeners for Game Controls
btnClear.addEventListener("click", () => {
  selectedTiles = [];
  renderAssembly();
  renderTiles();
});

btnHearClue.addEventListener("click", () => {
  speakText(currentWordData.clue);
});

btnPronounce.addEventListener("click", () => {
  speakText(currentWordData.word);
});

btnSoundHint.addEventListener("click", () => {
  // Speaks the first sound details
  speakText(currentWordData.firstSoundHint);
  
  // Briefly highlight first letter hint pill visually
  btnSoundHint.innerText = `🔊 ${currentWordData.firstSoundHint}`;
  setTimeout(() => {
    btnSoundHint.innerText = "🔊 Starting Sound Hint";
  }, 3500);
});

btnLetterHint.addEventListener("click", () => {
  // Automatically select the first syllable
  const firstSyllable = currentWordData.syllables[0];
  
  // Find index of this syllable in shuffleTiles that is not already selected
  const indexInPool = shuffleTiles.findIndex((segment, idx) => {
    return segment === firstSyllable && !selectedTiles.some(s => s.originalIdx === idx);
  });
  
  if (indexInPool !== -1) {
    selectTile(firstSyllable, indexInPool);
  }
});

btnSpeak.addEventListener("click", () => {
  if (!recognition) {
    alert("Speech recognition is not supported or was not initialized in this browser. Try Chrome/Edge!");
    return;
  }
  
  if (isListening) {
    recognition.stop();
  } else {
    try {
      recognition.start();
    } catch (e) {
      console.error(e);
      recognition.stop();
    }
  }
});

// Next Word Button Action
btnNextWord.addEventListener("click", () => {
  successOverlay.classList.add("hide");
  currentIndex++;
  loadWord(currentIndex);
});

// --- Breathing Guide Overlay Controller ---
btnBreathe.addEventListener("click", () => {
  breatheOverlay.classList.remove("hide");
  breathingCircle.classList.add("animating");
  
  // Start instructions loop
  let step = 0;
  const instructions = ["Inhale...", "Hold...", "Exhale..."];
  
  breathingInstruction.innerText = instructions[0];
  
  // Simple 4-second cycle matching CSS
  breathingInterval = setInterval(() => {
    step = (step + 1) % 3;
    breathingInstruction.innerText = instructions[step];
  }, 4000);
});

btnCloseBreathe.addEventListener("click", () => {
  breatheOverlay.classList.add("hide");
  breathingCircle.classList.remove("animating");
  if (breathingInterval) {
    clearInterval(breathingInterval);
    breathingInterval = null;
  }
});

// App Entry Point
window.addEventListener("DOMContentLoaded", () => {
  loadWord(currentIndex);
  initSpeechRecognition();
});

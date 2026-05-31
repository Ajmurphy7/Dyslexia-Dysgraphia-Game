// Curated word bank library with syllable breakdowns, clues, distractors, and custom SVG icons.
const wordBank = [
  {
    word: "APPLE",
    syllables: ["ap", "ple"],
    category: "Food & Fruit",
    clue: "A sweet, crunchy fruit that can be red, green, or yellow.",
    distractors: ["pear", "ban", "grape"],
    firstSoundHint: "Ah - ple",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <defs>
        <radialGradient id="appleGrad" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stop-color="#ff7b7b" />
          <stop offset="60%" stop-color="#e23c3c" />
          <stop offset="100%" stop-color="#b21f1f" />
        </radialGradient>
      </defs>
      <!-- Leaf & Stem -->
      <path d="M 50 25 C 50 15, 60 10, 65 15 C 68 18, 62 25, 52 26 Z" fill="#2d9d6e" />
      <path d="M 50 30 Q 48 18, 54 13" stroke="#8b5a2b" stroke-width="3" fill="none" stroke-linecap="round" />
      <!-- Apple Body -->
      <path d="M 50 33 
               C 38 31, 23 38, 23 58 
               C 23 75, 42 85, 50 81 
               C 58 85, 77 75, 77 58 
               C 77 38, 62 31, 50 33 Z" fill="url(#appleGrad)" />
      <!-- Soft highlight -->
      <ellipse cx="36" cy="46" rx="6" ry="10" transform="rotate(-20 36 46)" fill="#ffffff" opacity="0.3" />
    </svg>`
  },
  {
    word: "BICYCLE",
    syllables: ["bi", "cy", "cle"],
    category: "Transport",
    clue: "A two-wheeled vehicle that you move by pedaling with your feet.",
    distractors: ["car", "mo", "tor", "train"],
    firstSoundHint: "By - sih - kul",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <!-- Wheels -->
      <circle cx="28" cy="65" r="15" stroke="#7e9ca9" stroke-width="4" fill="none" />
      <circle cx="28" cy="65" r="3" fill="#7e9ca9" />
      <circle cx="72" cy="65" r="15" stroke="#7e9ca9" stroke-width="4" fill="none" />
      <circle cx="72" cy="65" r="3" fill="#7e9ca9" />
      <!-- Frame -->
      <path d="M 28 65 L 45 42 L 67 42 L 72 65" stroke="#1abc9c" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M 45 42 L 53 65 L 67 42" stroke="#1abc9c" stroke-width="3.5" fill="none" stroke-linecap="round" stroke-linejoin="round" />
      <!-- Seat & Handlebar post -->
      <path d="M 45 42 L 42 35 M 39 35 L 46 35" stroke="#e74c3c" stroke-width="3" fill="none" stroke-linecap="round" />
      <path d="M 67 42 L 64 30 M 58 30 L 68 30" stroke="#e74c3c" stroke-width="3" fill="none" stroke-linecap="round" />
    </svg>`
  },
  {
    word: "SUNFLOWER",
    syllables: ["sun", "flow", "er"],
    category: "Plants & Flowers",
    clue: "A very tall flower with large yellow petals and dark seeds in the center.",
    distractors: ["rose", "tree", "plant", "dais"],
    firstSoundHint: "Sun - flow - er",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <!-- Stem -->
      <path d="M 50 55 L 50 90" stroke="#27ae60" stroke-width="5" stroke-linecap="round" fill="none" />
      <!-- Leaves -->
      <path d="M 50 75 Q 35 70, 42 65 Z" fill="#27ae60" />
      <path d="M 50 80 Q 65 75, 58 70 Z" fill="#27ae60" />
      <!-- Petals (Outer Ring) -->
      <g fill="#f1c40f">
        <ellipse cx="50" cy="35" rx="5" ry="18" />
        <ellipse cx="50" cy="35" rx="5" ry="18" transform="rotate(30 50 35)" />
        <ellipse cx="50" cy="35" rx="5" ry="18" transform="rotate(60 50 35)" />
        <ellipse cx="50" cy="35" rx="5" ry="18" transform="rotate(90 50 35)" />
        <ellipse cx="50" cy="35" rx="5" ry="18" transform="rotate(120 50 35)" />
        <ellipse cx="50" cy="35" rx="5" ry="18" transform="rotate(150 50 35)" />
      </g>
      <!-- Flower Center -->
      <circle cx="50" cy="35" r="10" fill="#6e3e15" stroke="#d35400" stroke-width="1.5" />
    </svg>`
  },
  {
    word: "UMBRELLA",
    syllables: ["um", "brel", "la"],
    category: "Weather",
    clue: "A device you hold above your head to keep dry when it rains.",
    distractors: ["rain", "coat", "sky", "cloud"],
    firstSoundHint: "Uhm - brel - uh",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <defs>
        <linearGradient id="umbGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#3498db" />
          <stop offset="50%" stop-color="#2980b9" />
          <stop offset="100%" stop-color="#1b4f72" />
        </linearGradient>
      </defs>
      <!-- Handle/Stick -->
      <path d="M 50 50 L 50 78 C 50 83, 44 83, 44 78" stroke="#f39c12" stroke-width="4.5" stroke-linecap="round" fill="none" />
      <!-- Canopy -->
      <path d="M 20 50 C 20 20, 80 20, 80 50 C 70 47, 60 47, 50 50 C 40 47, 30 47, 20 50 Z" fill="url(#umbGrad)" />
      <!-- Small Tip -->
      <path d="M 50 25 L 50 20" stroke="#f39c12" stroke-width="4" stroke-linecap="round" />
    </svg>`
  },
  {
    word: "BUTTERFLY",
    syllables: ["but", "ter", "fly"],
    category: "Insects & Bugs",
    clue: "An insect with four beautiful, large, and colorful wings.",
    distractors: ["bee", "bug", "ant", "fly"],
    firstSoundHint: "But - ter - fly",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <defs>
        <linearGradient id="wingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#9b59b6" />
          <stop offset="50%" stop-color="#e74c3c" />
          <stop offset="100%" stop-color="#f1c40f" />
        </linearGradient>
      </defs>
      <!-- Wings (Left) -->
      <path d="M 50 50 Q 20 20, 20 40 Q 20 60, 50 54 Q 25 75, 35 80 Q 45 82, 50 62 Z" fill="url(#wingGrad)" />
      <!-- Wings (Right) - Flipped -->
      <path d="M 50 50 Q 80 20, 80 40 Q 80 60, 50 54 Q 75 75, 65 80 Q 55 82, 50 62 Z" fill="url(#wingGrad)" />
      <!-- Antennae -->
      <path d="M 48 30 Q 42 18, 38 20 M 52 30 Q 58 18, 62 20" stroke="#2c3e50" stroke-width="2" fill="none" stroke-linecap="round" />
      <!-- Body -->
      <rect x="47" y="30" width="6" height="42" rx="3" fill="#2c3e50" />
    </svg>`
  },
  {
    word: "HELICOPTER",
    syllables: ["hel", "i", "cop", "ter"],
    category: "Transport",
    clue: "A flying aircraft with large metal blades on top that spin fast.",
    distractors: ["plane", "jet", "boat", "sub"],
    firstSoundHint: "Hel - ih - cop - ter",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <!-- Landing skids -->
      <path d="M 35 75 L 75 75 M 48 68 L 48 75 M 68 68 L 68 75" stroke="#7f8c8d" stroke-width="4.5" stroke-linecap="round" />
      <!-- Tail -->
      <path d="M 35 52 L 15 48" stroke="#34495e" stroke-width="6" stroke-linecap="round" />
      <path d="M 15 40 L 15 56 M 15 48 L 10 48" stroke="#e74c3c" stroke-width="3" stroke-linecap="round" />
      <!-- Body -->
      <ellipse cx="55" cy="52" rx="22" ry="16" fill="#34495e" />
      <!-- Windshield -->
      <path d="M 68 44 C 76 46, 76 58, 68 60 Z" fill="#95a5a6" opacity="0.8" />
      <!-- Top Rotor Shaft & Blades -->
      <line x1="55" y1="36" x2="55" y2="24" stroke="#7f8c8d" stroke-width="4" />
      <line x1="25" y1="24" x2="85" y2="24" stroke="#e74c3c" stroke-width="3" stroke-linecap="round" />
    </svg>`
  },
  {
    word: "CATERPILLAR",
    syllables: ["cat", "er", "pil", "lar"],
    category: "Insects & Bugs",
    clue: "A slow-moving, worm-like creature with many legs that turns into a butterfly.",
    distractors: ["worm", "snail", "bug", "ant", "fly"],
    firstSoundHint: "Cat - er - pil - er",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <!-- Legs -->
      <path d="M 25 60 L 22 68 M 37 63 L 34 71 M 49 63 L 46 71 M 61 63 L 58 71 M 73 60 L 70 68" stroke="#27ae60" stroke-width="3" stroke-linecap="round" />
      <!-- Body segments -->
      <circle cx="25" cy="55" r="9" fill="#2ecc71" />
      <circle cx="37" cy="57" r="9" fill="#27ae60" />
      <circle cx="49" cy="57" r="9" fill="#2ecc71" />
      <circle cx="61" cy="56" r="9" fill="#27ae60" />
      <circle cx="73" cy="52" r="10" fill="#e67e22" /> <!-- Head -->
      <!-- Antennae -->
      <path d="M 74 42 Q 77 30, 83 32 M 78 43 Q 83 31, 88 35" stroke="#d35400" stroke-width="2" fill="none" stroke-linecap="round" />
      <!-- Face -->
      <circle cx="76" cy="49" r="1.5" fill="#ffffff" />
      <circle cx="76" cy="49" r="0.5" fill="#000000" />
    </svg>`
  },
  {
    word: "COFFEE",
    syllables: ["cof", "fee"],
    category: "Food & Drink",
    clue: "A popular, dark hot drink with caffeine, often brewed in a mug.",
    distractors: ["tea", "milk", "juice", "cup"],
    firstSoundHint: "Cof - fee",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <!-- Steam -->
      <path d="M 38 25 Q 43 15, 38 8 Q 33 1, 38 -5" stroke="#bdc3c7" stroke-width="2.5" stroke-linecap="round" fill="none" transform="translate(0, 15)" />
      <path d="M 50 25 Q 55 15, 50 8 Q 45 1, 50 -5" stroke="#bdc3c7" stroke-width="2.5" stroke-linecap="round" fill="none" transform="translate(0, 15)" />
      <path d="M 62 25 Q 67 15, 62 8 Q 57 1, 62 -5" stroke="#bdc3c7" stroke-width="2.5" stroke-linecap="round" fill="none" transform="translate(0, 15)" />
      <!-- Cup Handle -->
      <path d="M 65 46 Q 82 46, 82 60 Q 82 72, 65 72" stroke="#e67e22" stroke-width="6.5" fill="none" stroke-linecap="round" />
      <!-- Cup Body -->
      <path d="M 25 40 L 65 40 C 65 40, 65 76, 45 76 C 25 76, 25 40, 25 40 Z" fill="#e67e22" />
      <ellipse cx="45" cy="40" rx="20" ry="4" fill="#d35400" />
      <!-- Coffee Liquid surface -->
      <ellipse cx="45" cy="41" rx="18" ry="3.2" fill="#5c3a21" />
    </svg>`
  },
  {
    word: "RAINBOW",
    syllables: ["rain", "bow"],
    category: "Weather",
    clue: "A colorful arc of red, orange, yellow, green, and blue that appears in the sky after rain.",
    distractors: ["cloud", "sun", "sky", "storm"],
    firstSoundHint: "Rain - boh",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <defs>
        <clipPath id="rainbowClip">
          <rect x="0" y="10" width="100" height="48" />
        </clipPath>
      </defs>
      <!-- Rainbow Arcs -->
      <g clip-path="url(#rainbowClip)" fill="none" stroke-width="6.5">
        <circle cx="50" cy="58" r="42" stroke="#e74c3c" />
        <circle cx="50" cy="58" r="36" stroke="#f1c40f" />
        <circle cx="50" cy="58" r="30" stroke="#2ecc71" />
        <circle cx="50" cy="58" r="24" stroke="#3498db" />
        <circle cx="50" cy="58" r="18" stroke="#9b59b6" />
      </g>
      <!-- Clouds at bases -->
      <path d="M 8 58 C 8 50, 20 50, 20 58 Z M 16 58 C 16 46, 30 46, 30 58 Z" fill="#ecf0f1" />
      <path d="M 70 58 C 70 46, 84 46, 84 58 Z M 78 58 C 78 50, 92 50, 92 58 Z" fill="#ecf0f1" />
    </svg>`
  },
  {
    word: "PENCIL",
    syllables: ["pen", "cil"],
    category: "Writing & Office",
    clue: "A wooden instrument with graphite inside used for writing or sketching.",
    distractors: ["pen", "ink", "book", "desk"],
    firstSoundHint: "Pen - sil",
    svg: `<svg viewBox="0 0 100 100" class="svg-icon">
      <g transform="rotate(45 50 50)">
        <!-- Eraser -->
        <rect x="42" y="15" width="16" height="10" fill="#f5b041" rx="1" />
        <rect x="42" y="23" width="16" height="4" fill="#bdc3c7" />
        <!-- Pencil Shaft -->
        <rect x="42" y="27" width="16" height="42" fill="#f1c40f" />
        <rect x="47" y="27" width="6" height="42" fill="#f39c12" />
        <!-- Wood collar -->
        <path d="M 42 69 L 50 82 L 58 69 Z" fill="#f9e79f" />
        <!-- Pencil Tip (Lead) -->
        <path d="M 47 77 L 50 82 L 53 77 Z" fill="#2c3e50" />
      </g>
    </svg>`
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = wordBank;
}

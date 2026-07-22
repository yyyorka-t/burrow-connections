const PUZZLES = [
  {
    id: 1,
    label: 'Nibble',
    title: 'First Burrow',
    categories: [
      { name: 'Types of fruit', words: ['Apple', 'Banana', 'Orange', 'Grape'] },
      { name: 'Colors', words: ['Red', 'Blue', 'Green', 'Yellow'] },
      { name: 'Forest animals', words: ['Rabbit', 'Fox', 'Owl', 'Deer'] },
      { name: 'Weather words', words: ['Rain', 'Snow', 'Sun', 'Wind'] }
    ]
  },
  {
    id: 2,
    label: 'Hop Along',
    title: 'Sunny Meadow',
    categories: [
      { name: 'Musical instruments', words: ['Guitar', 'Piano', 'Violin', 'Drum'] },
      { name: 'Furniture', words: ['Chair', 'Table', 'Lamp', 'Sofa'] },
      { name: 'Household pets', words: ['Dog', 'Cat', 'Fish', 'Bird'] },
      { name: 'Sports', words: ['Soccer', 'Tennis', 'Golf', 'Basketball'] }
    ]
  },
  {
    id: 3,
    label: 'Twitchy Whiskers',
    title: 'Curious Tunnel',
    categories: [
      { name: 'Words before LIGHT', words: ['Moon', 'Day', 'Star', 'Fire'] },
      { name: 'Things you wear', words: ['Hat', 'Coat', 'Shoes', 'Scarf'] },
      { name: 'Beach finds', words: ['Sand', 'Shell', 'Towel', 'Wave'] },
      { name: 'Types of bread', words: ['Rye', 'Sourdough', 'Brioche', 'Baguette'] }
    ]
  },
  {
    id: 4,
    label: 'Burrow Deeper',
    title: 'Shadowy Rootway',
    categories: [
      { name: 'Words after BLACK', words: ['Bird', 'Board', 'Smith', 'Mail'] },
      { name: 'Kitchen tools', words: ['Spoon', 'Knife', 'Whisk', 'Ladle'] },
      { name: 'School items', words: ['Desk', 'Pencil', 'Locker', 'Chalk'] },
      { name: 'Kinds of fish', words: ['Salmon', 'Trout', 'Bass', 'Cod'] }
    ]
  },
  {
    id: 5,
    label: 'Thumper\'s Trial',
    title: 'The Mossy Maze',
    categories: [
      { name: 'Things you can hear', words: ['Music', 'Laughter', 'Whisper', 'Thunder'] },
      { name: 'Words with a hidden moon', words: ['Lunar', 'Moonbeam', 'Moonlit', 'Lunette'] },
      { name: 'Things you might carry', words: ['Bag', 'Phone', 'Wallet', 'Keys'] },
      { name: 'Things that can be sweet', words: ['Tea', 'Dream', 'Music', 'Water'] }
    ]
  },
  {
    id: 6,
    label: 'Warren Maze',
    title: 'The Twisting Burrow',
    categories: [
      { name: 'Words that follow COLD', words: ['Snap', 'Shoulder', 'Frame', 'Case'] },
      { name: 'Things in a kitchen drawer', words: ['Fork', 'Spoon', 'Knife', 'Towel'] },
      { name: 'Sounds made by a rabbit', words: ['Thump', 'Twit', 'Sniff', 'Hush'] },
      { name: 'Words that can mean tiny', words: ['Little', 'Mini', 'Petit', 'Dainty'] }
    ]
  },
  {
    id: 7,
    label: 'Fox Alert',
    title: 'The Thorny Den',
    categories: [
      { name: 'Things that can follow BLACK', words: ['Berry', 'Coffee', 'Hole', 'Jack'] },
      { name: 'Words that fit with EAR', words: ['Ring', 'Bud', 'Wax', 'Corn'] },
      { name: 'Things you can put in a jar', words: ['Jam', 'Pickle', 'Honey', 'Sprout'] },
      { name: 'Words with a hidden path', words: ['Trail', 'Road', 'Way', 'Route'] }
    ]
  },
  {
    id: 8,
    label: 'Deep Warren',
    title: 'The Hollow Below',
    categories: [
      { name: 'Things that can be sharp', words: ['Pencil', 'Needle', 'Sneeze', 'Angle'] },
      { name: 'Words that pair with STAR', words: ['Fish', 'Light', 'Anise', 'Dust'] },
      { name: 'Things a rabbit might notice', words: ['Clover', 'Mushroom', 'Puddle', 'Sprout'] },
      { name: 'Words that can be a place', words: ['Home', 'Bank', 'Park', 'Seat'] }
    ]
  },
  {
    id: 9,
    label: 'Last Carrot',
    title: 'The Moonlit Gate',
    categories: [
      { name: 'Words that sound like a letter', words: ['Aye', 'Bee', 'Cee', 'Dee'] },
      { name: 'Things with a very old meaning', words: ['Sage', 'Noble', 'Proud', 'Fable'] },
      { name: 'Items that can be paired', words: ['Sock', 'Glove', 'Mug', 'Shoe'] },
      { name: 'Words that can be a type of fruit', words: ['Date', 'Pear', 'Plum', 'Apple'] }
    ]
  },
  {
    id: 10,
    label: 'IMPOSSIBLE BUNNY',
    title: 'The Final Burrow',
    categories: [
      { name: 'Words tied to a ship', words: ['Sail', 'Port', 'Anchor', 'Deck'] },
      { name: 'Things that can be a card', words: ['Ace', 'Index', 'Gift', 'Credit'] },
      { name: 'Words that can mean a kind of note', words: ['Bank', 'Musical', 'Quarter', 'Credit'] },
      { name: 'Common words in a garden', words: ['Rose', 'Thorn', 'Seed', 'Soil'] }
    ]
  }
];

const STORAGE_KEY = 'burrow-connections-unlocked';

const levelSelectScreen = document.getElementById('level-select-screen');
const gameScreen = document.getElementById('game-screen');
const overlay = document.getElementById('overlay');
const warrenButton = document.getElementById('warrenButton');

let state = {
  unlockedLevel: 1,
  currentLevel: 1,
  currentPuzzle: null,
  selectedWords: [],
  remainingWords: [],
  solvedGroups: [],
  lives: 4,
  status: 'menu',
  shakeWords: []
};

function loadProgress() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  state.unlockedLevel = Number.isFinite(saved) && saved >= 1 ? saved : 1;
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, String(state.unlockedLevel));
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startLevel(level) {
  if (level > state.unlockedLevel) {
    return;
  }

  const puzzle = PUZZLES[level - 1];
  state.currentLevel = level;
  state.currentPuzzle = puzzle;
  state.selectedWords = [];
  state.remainingWords = shuffle(puzzle.categories.flatMap((group) => group.words.map((word) => ({ text: word }))));
  state.solvedGroups = [];
  state.lives = 4;
  state.status = 'playing';
  state.shakeWords = [];

  levelSelectScreen.classList.remove('active');
  levelSelectScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  gameScreen.classList.add('active');
  overlay.classList.add('hidden');
  renderGame();
}

function showLevelSelect() {
  state.status = 'menu';
  gameScreen.classList.remove('active');
  gameScreen.classList.add('hidden');
  levelSelectScreen.classList.remove('hidden');
  levelSelectScreen.classList.add('active');
  renderLevelSelect();
}

function renderLevelSelect() {
  levelSelectScreen.innerHTML = `
    <div class="level-select-card">
      <h2>Warren Map</h2>
      <p>Each burrow opens only after you solve the one before it.</p>
      <div class="warren-map">
        ${PUZZLES.map((puzzle, index) => {
          const levelNumber = index + 1;
          const unlocked = levelNumber <= state.unlockedLevel;
          return `
            <button class="level-hole ${unlocked ? 'open' : 'locked'}" ${unlocked ? '' : 'disabled'} data-level="${levelNumber}">
              <span class="hole-label">
                <strong>Level ${levelNumber}</strong>
                <span>${puzzle.label}</span>
                <span class="tiny">${levelNumber === state.unlockedLevel ? 'Open' : levelNumber < state.unlockedLevel ? 'Solved' : 'Buried'}</span>
              </span>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `;

  levelSelectScreen.querySelectorAll('.level-hole').forEach((button) => {
    button.addEventListener('click', () => {
      const level = Number(button.dataset.level);
      startLevel(level);
    });
  });
}

function renderGame() {
  const puzzle = state.currentPuzzle;
  if (!puzzle) {
    return;
  }

  gameScreen.innerHTML = `
    <div class="game-card">
      <div class="game-top">
        <div class="level-title-wrap">
          <h2>Level ${puzzle.id}: ${puzzle.title}</h2>
          <p>${puzzle.label}</p>
        </div>
        <div class="lives-wrap">
          <div class="status-pill">${state.selectedWords.length === 4 ? 'Ready to submit' : 'Select 4 tiles'}</div>
          <div class="lives-row">${renderLives()}</div>
        </div>
      </div>

      <div class="game-actions">
        <button class="secondary-btn" id="shuffleButton">Shuffle</button>
        <button class="primary-btn" id="submitButton" ${state.selectedWords.length !== 4 ? 'disabled' : ''}>Submit Guess</button>
      </div>

      <div class="divider"></div>

      <div class="solved-groups">
        ${state.solvedGroups.length > 0 ? state.solvedGroups.map((group, index) => `
          <div class="group-card color-${group.color}">
            <strong>${group.name}</strong>
            <span>${group.words.join(', ')}</span>
          </div>
        `).join('') : '<div class="group-card color-orange"><strong>New group</strong><span>Find the first hidden connection.</span></div>'}
      </div>

      <div class="board-grid" id="boardGrid"></div>
    </div>
  `;

  const boardGrid = document.getElementById('boardGrid');
  state.remainingWords.forEach((tile) => {
    const button = document.createElement('button');
    button.className = `tile ${state.selectedWords.includes(tile.text) ? 'selected' : ''} ${state.shakeWords.includes(tile.text) ? 'shake' : ''}`;
    button.textContent = tile.text;
    button.dataset.word = tile.text;
    button.addEventListener('click', () => handleTileClick(tile.text));
    boardGrid.appendChild(button);
  });

  document.getElementById('shuffleButton').addEventListener('click', shuffleBoard);
  document.getElementById('submitButton').addEventListener('click', submitGuess);
}

function renderLives() {
  return Array.from({ length: 4 }, (_, index) => {
    const filled = index < state.lives;
    return filled
      ? '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#f08a2c" d="M32 8c-8 0-15 6-15 14 0 8 6 14 14 22 9-8 13-14 13-22 0-8-6-14-12-14z"/><path fill="#ffffff" opacity="0.8" d="M28 18c1 5 6 9 11 7 0 0-1-5-6-7-2-1-5 0-5 0z"/></svg>'
      : '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="none" stroke="#d7c8a2" stroke-width="4" d="M32 8c-8 0-15 6-15 14 0 8 6 14 14 22 9-8 13-14 13-22 0-8-6-14-12-14z"/></svg>';
  }).join('');
}

function handleTileClick(word) {
  if (state.status !== 'playing') {
    return;
  }

  if (state.selectedWords.includes(word)) {
    state.selectedWords = state.selectedWords.filter((item) => item !== word);
  } else if (state.selectedWords.length < 4) {
    state.selectedWords = [...state.selectedWords, word];
  }

  renderGame();
}

function shuffleBoard() {
  if (state.status !== 'playing') {
    return;
  }

  state.remainingWords = shuffle(state.remainingWords);
  renderGame();
}

function submitGuess() {
  if (state.selectedWords.length !== 4 || state.status !== 'playing') {
    return;
  }

  const matchedGroup = state.currentPuzzle.categories.find((group) =>
    group.words.length === state.selectedWords.length &&
    group.words.every((word) => state.selectedWords.includes(word))
  );

  if (matchedGroup) {
    const colorClass = ['orange', 'green', 'blue', 'lavender'][state.solvedGroups.length % 4];
    state.solvedGroups.push({
      name: matchedGroup.name,
      words: matchedGroup.words,
      color: colorClass
    });
    state.remainingWords = state.remainingWords.filter((tile) => !matchedGroup.words.includes(tile.text));
    state.selectedWords = [];
    showCelebration();

    if (state.solvedGroups.length === 4) {
      if (state.currentLevel < PUZZLES.length) {
        state.unlockedLevel = Math.max(state.unlockedLevel, state.currentLevel + 1);
        saveProgress();
      }
      showOutcome('win');
    } else {
      renderGame();
    }
  } else {
    state.lives -= 1;
    state.shakeWords = [...state.selectedWords];
    state.selectedWords = [];
    renderGame();
    setTimeout(() => {
      state.shakeWords = [];
      renderGame();
      if (state.lives <= 0) {
        showOutcome('loss');
      }
    }, 650);
  }
}

function showCelebration() {
  const carrot = document.createElement('div');
  carrot.className = 'carrot-burst';
  carrot.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="#f08a2c" d="M26 9c-6 0-11 5-11 11 0 5 4 10 10 10 7 0 12-6 12-11 0-6-5-10-11-10zm4 18c4 0 7 3 7 7 0 4-3 7-7 7-4 0-7-3-7-7 0-4 3-7 7-7z"/><path fill="#6cae4b" d="M18 39c3 11 10 17 18 19 10-2 17-8 20-19-8 1-14 1-20 1s-12 0-18-1z"/></svg>';
  document.body.appendChild(carrot);
  setTimeout(() => carrot.remove(), 900);
}

function showOutcome(type) {
  state.status = type === 'win' ? 'won' : 'lost';
  const title = type === 'win' ? 'Victory Burrow!' : 'The fox got away with it';
  const message = type === 'win'
    ? 'You found every rabbit trail and unlocked the next burrow.'
    : 'The clues are still there; try another pass and the answer will feel clearer.';
  const answerMarkup = state.currentPuzzle.categories.map((group) => `
    <div class="answer-item">
      <strong>${group.name}</strong>
      <span>${group.words.join(', ')}</span>
    </div>
  `).join('');

  overlay.innerHTML = `
    <div class="overlay-card">
      <h3>${title}</h3>
      <p>${message}</p>
      ${type === 'win' ? '<svg class="bunny-graphic" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="72" r="38" fill="#f6d8a6"/><path d="M38 50c-10-12-24-10-28 6 0 0 8 12 18 12 0 0 2-6 10-18z" fill="#6f4b2b"/><path d="M102 50c10-12 24-10 28 6 0 0-8 12-18 12 0 0-2-6-10-18z" fill="#6f4b2b"/><path d="M40 54c-4 12-3 26 4 32 0 0 8 8 26 8 18 0 26-8 26-8 7-6 8-20 4-32-8-12-26-16-30-16-8 0-16 4-30 16z" fill="#f6d8a6"/><circle cx="56" cy="66" r="4" fill="#4b2f1d"/><circle cx="84" cy="66" r="4" fill="#4b2f1d"/><path d="M54 84c8 6 24 6 32 0" stroke="#6f4b2b" stroke-width="4" fill="none" stroke-linecap="round"/></svg>' : '<svg class="bunny-graphic" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="72" r="38" fill="#f6d8a6"/><path d="M38 50c-10-12-24-10-28 6 0 0 8 12 18 12 0 0 2-6 10-18z" fill="#6f4b2b"/><path d="M102 50c10-12 24-10 28 6 0 0-8 12-18 12 0 0-2-6-10-18z" fill="#6f4b2b"/><path d="M42 57c-6 11-6 24 2 31 0 0 8 8 26 8s26-8 26-8c8-7 8-20 2-31-7-10-22-14-28-14-6 0-22 4-28 14z" fill="#f6d8a6"/><circle cx="56" cy="66" r="4" fill="#4b2f1d"/><circle cx="84" cy="66" r="4" fill="#4b2f1d"/><path d="M55 84c8 5 22 5 30 0" stroke="#6f4b2b" stroke-width="4" fill="none" stroke-linecap="round"/></svg>'}
      <div class="answer-list">${answerMarkup}</div>
      <div class="overlay-actions">
        <button class="secondary-btn" id="retryButton">${type === 'win' ? (state.currentLevel < PUZZLES.length ? 'Next Burrow →' : 'Back to Warren Map') : 'Try Again'}</button>
        <button class="ghost-btn" id="mapButton">Warren Map</button>
      </div>
    </div>
  `;
  overlay.classList.remove('hidden');

  document.getElementById('retryButton').addEventListener('click', () => {
    if (type === 'win' && state.currentLevel < PUZZLES.length) {
      startLevel(state.currentLevel + 1);
    } else {
      showLevelSelect();
    }
  });

  document.getElementById('mapButton').addEventListener('click', () => {
    showLevelSelect();
  });
}

warrenButton.addEventListener('click', () => {
  showLevelSelect();
});

loadProgress();
renderLevelSelect();

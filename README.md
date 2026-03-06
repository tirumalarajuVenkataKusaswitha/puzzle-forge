<<<<<<< HEAD
#  Puzzle Forge

> A dynamic word search puzzle generator and interactive game built with React. Create custom word search puzzles with flexible difficulty levels and word placement directions, then challenge yourself to find all the hidden words!

[![React](https://img.shields.io/badge/React-18.2-blue?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5-purple?logo=vite)](https://vitejs.dev)
[![License](https://img.shields.io/badge/License-MIT-green)](LICENSE)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)](https://www.ecma-international.org/ecma-262/)

---

##  Features

-  **Custom Puzzle Generation** - Create unique word search puzzles with your own words
-  **Multiple Difficulty Levels** - Easy (10×10), Medium (12×12), Hard (15×15)
-  **Flexible Word Directions** - Words can appear horizontally, vertically, AND diagonally
-  **Interactive Gameplay** - Click cells to select words, get instant feedback
-  **Smart Scoring System** - Earn points based on word length (length × 10)
-  **Word Validation** - Real-time validation and duplicate prevention
-  **Progress Tracking** - Visual feedback on found vs unfound words
-  **Completion Bonus** - Special rewards for finding all words
-  **Sound Effects** - Audio feedback when words are discovered
-  **Responsive Design** - Seamlessly works on desktop, tablet, and mobile
-  **Lightning Fast** - Built with Vite for instant dev server and builds

---

##  Technology Stack

| Technology | Purpose |
|-----------|---------|
| **React 18+** | UI library with hooks and functional components |
| **Vite** | Ultra-fast build tool and dev server |
| **JavaScript ES6+** | Core puzzle generation algorithm |
| **CSS3** | Responsive styling with modern features |
| **Web Audio API** | Sound effects feedback |

---

##  Project Structure

```
puzzle-forge/
├── src/
│   ├── components/
│   │   ├── WordInput.jsx              # Step 1: Word entry component
│   │   ├── ConfigPanel.jsx            # Step 2: Configuration container
│   │   ├── PuzzleTypeSelector.jsx     # Select word directions
│   │   ├── DifficultySelector.jsx     # Select grid size
│   │   └── PuzzleDisplay.jsx          # Step 3: Interactive game
│   ├── styles/
│   │   ├── WordInput.css              # Input step styling
│   │   ├── ConfigPanel.css            # Config step styling
│   │   ├── PuzzleTypeSelector.css     # Type selector styling
│   │   ├── DifficultySelector.css     # Difficulty selector styling
│   │   └── PuzzleDisplay.css          # Game display styling
│   ├── utils/
│   │   └── puzzleGenerator.js         # Puzzle generation algorithm
│   ├── App.jsx                        # Main application controller
│   ├── App.css                        # App layout styling
│   ├── index.css                      # Global styles
│   └── main.jsx                       # React entry point
├── public/                            # Static assets
├── vite.config.js                     # Vite configuration
├── package.json                       # Dependencies & scripts
├── eslint.config.js                   # ESLint configuration
└── README.md                          # This file
```

---

##  Quick Start

### Prerequisites
- **Node.js** 16+ ([Download](https://nodejs.org/))
- **npm** 7+ (comes with Node.js)

### Installation & Running

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/puzzle-forge.git
cd puzzle-forge

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev

# 4. Open in browser
# Visit http://localhost:5173
```

### Build for Production

```bash
npm run build
```

The optimized build will be in the `dist/` directory.

---

##  How to Play

###  Step 1: Enter Words

1. Type a word (minimum 2 characters)
2. Click **"Add Word"** or press **Enter**
3. Add multiple words to your puzzle
4. Remove words with the **✕** button if needed
5. Click **"Continue"** to proceed

**Example:** Add words like: JAVASCRIPT, REACT, PUZZLE, CODE, etc.

###  Step 2: Configure Puzzle

#### Choose Puzzle Type:
| Type | Directions | Difficulty |
|------|-----------|-----------|
| **Horizontal & Vertical** | ↔️ ↕️ | Easier, words only left-right/up-down |
| **All Directions** | ↔️ ↕️ ↖️ ↗️ | Harder, words can go diagonally |

#### Choose Difficulty:
| Level | Grid Size | Cells | Complexity |
|-------|-----------|-------|-----------|
| **Easy** | 10×10 | 100 | Great for learning |
| **Medium** | 12×12 | 144 | Balanced challenge |
| **Hard** | 15×15 | 225 | Extreme difficulty |

Click **"Generate Puzzle"** to create your custom puzzle!

###  Step 3: Play & Find Words

1. **Click cells** to select letters
2. **Spell words** by selecting adjacent or diagonal cells
3. **Check Word** button or press **Enter** to verify
4. **Clear Selection** to deselect and try again
5. **Reset Puzzle** to start fresh
6. **Watch your score** increase with each found word

**Scoring:**
- Each letter in a word = 10 points
- CAT (3 letters) = 30 points
- JAVASCRIPT (10 letters) = 100 points
- Completion bonus when all words found!

---

##  React Concepts Demonstrated

This project showcases essential React patterns:

###  Functional Components with Hooks
```jsx
const WordInput = ({ onWordsSubmit }) => {
  const [inputValue, setInputValue] = useState('');
  const [words, setWords] = useState([]);
  // ... component logic
}
```

###  State Management (useState)
```jsx
const [currentStep, setCurrentStep] = useState('input');
const [puzzle, setPuzzle] = useState(null);
const [foundWords, setFoundWords] = useState([]);
```

###  Conditional Rendering
```jsx
{currentStep === 'input' && <WordInput ... />}
{currentStep === 'config' && <ConfigPanel ... />}
{currentStep === 'puzzle' && <PuzzleDisplay ... />}
```

###  List Rendering with Keys
```jsx
{words.map((word, index) => (
  <li key={index}>{word}</li>
))}
```

###  Form Handling
```jsx
<input
  value={inputValue}
  onChange={(e) => setInputValue(e.target.value)}
  onKeyPress={handleKeyPress}
/>
```

###  Component Props & Callbacks
```jsx
<ConfigPanel
  puzzleType={puzzleType}
  difficulty={difficulty}
  onPuzzleTypeChange={setPuzzleType}
  onDifficultyChange={setDifficulty}
  onGeneratePuzzle={handleGeneratePuzzle}
/>
```

###  Custom Hooks & Effects
```jsx
useEffect(() => {
  window.addEventListener('keypress', handleKeyPress);
  return () => window.removeEventListener('keypress', handleKeyPress);
}, [selectedCells, foundWords]);
```

---

##  How the Puzzle Generator Works

### Algorithm Overview

1. **Validate Input** - Filter words (min 2 characters, remove duplicates)
2. **Initialize Grid** - Create empty grid based on difficulty
3. **Sort by Length** - Place longer words first for better fit
4. **Smart Placement** - Try random positions/directions (up to 50 attempts per word)
5. **Collision Detection** - Check for overlaps and conflicts
6. **Fill Remaining** - Add random letters to empty cells
7. **Return Puzzle** - Grid with word locations for validation

### Placement Strategy

```javascript
// Direction vectors for word placement
horizontal: { dx: 0, dy: 1 }  // Move right →
vertical:   { dx: 1, dy: 0 }  // Move down ↓
diagonal:   { dx: 1, dy: 1 }  // Move down-right ↘
diagonal_r: { dx: 1, dy: -1 } // Move down-left ↙
```

### Example Puzzle Generation

```javascript
const words = ['CAT', 'DOG', 'BIRD'];
const difficulty = 'medium';  // 12×12 grid
const puzzleType = 'all_directions';

const puzzle = generatePuzzle(words, difficulty, puzzleType);
// Returns: { grid, placedWords, size }
```

---

##  Styling & Design

### Color Scheme
- **Primary**: #007bff (Blue) - Interactive elements
- **Success**: #28a745 (Green) - Positive actions
- **Warning**: #ffc107 (Yellow) - Words list
- **Info**: #17a2b8 (Cyan) - Input areas
- **Background**: #f5f5f5 (Light Gray)

### Responsive Breakpoints
-  **Mobile** (< 480px) - Full-width, stacked layout
-  **Tablet** (480-768px) - Adjusted spacing
-  **Desktop** (768-1024px) - Two-column layout
-  **Large** (> 1024px) - Optimized spacing

---

##  Perfect For

- **Educational Projects** - Learn React fundamentals
-  **Portfolio Showcase** - Demonstrate React skills
-  **Classroom Games** - Create custom puzzles for students
-  **Word Game Enthusiasts** - Play and enjoy word puzzles
-  **Professional Portfolio** - Show full-stack capabilities


---

##  Questions & Support

-  **Email** - [kusaswitha503@gmail.com]

---



##  Future Enhancements

- [ ] Save/export puzzles as PDF
- [ ] Timer for speed challenges
- [ ] Leaderboard system
- [ ] Hint system
- [ ] Custom grid size selection
- [ ] Dark mode
- [ ] Multiplayer support
- [ ] Word difficulty rating

##  License

This project is open source and available for personal and educational use.

##  Contributing

Feel free to fork this repository and submit pull requests with improvements!

**Happy puzzling!** 
=======
**Word Search Puzzle Generator**

A React-based Word Search Puzzle Generator that allows users to generate custom word search puzzles dynamically. Users can input their own list of words, generate a puzzle grid, and solve the puzzle by finding hidden words.

  This project demonstrates the use of React components, state management, and dynamic grid generation to build an interactive puzzle game.

**Features**

1. Generate word search puzzles dynamically

2. Add custom words to generate puzzles

3. Random placement of words in the grid

4. Interactive puzzle grid

5. Responsive UI

6. Built using modern React functional components

7. Uses React Hooks (useState, useEffect)

**Tech Stack**

**Frontend:** React.js

**Language:** JavaScript (ES6+)

**Styling**: CSS

**Build Tool:** Vite / Create React App
>>>>>>> 12447cdbc3596c5296aa5c1f6af1e66716e3f9d2

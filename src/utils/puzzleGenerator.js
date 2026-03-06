// Word Search Puzzle Generator Utility

// Get grid size based on difficulty
export const getGridSize = (difficulty) => {
  const sizes = {
    easy: 10,
    medium: 12,
    hard: 15,
  };
  return sizes[difficulty] || 10;
};

// Generate empty grid
const createEmptyGrid = (size) => {
  return Array(size)
    .fill(null)
    .map(() => Array(size).fill(''));
};

// Check if word can be placed at position in direction
const canPlaceWord = (grid, word, row, col, direction) => {
  const size = grid.length;
  const wordLength = word.length;

  // Direction vectors: right, down, diagonal-right-down, diagonal-left-down
  const directions = {
    horizontal: { dx: 0, dy: 1 },
    vertical: { dx: 1, dy: 0 },
    diagonal: { dx: 1, dy: 1 },
    diagonal_rev: { dx: 1, dy: -1 },
  };

  const { dx, dy } = directions[direction];

  for (let i = 0; i < wordLength; i++) {
    const newRow = row + i * dx;
    const newCol = col + i * dy;

    // Check bounds
    if (newRow >= size || newCol >= size || newCol < 0) {
      return false;
    }

    // Check if cell is empty or has the same letter
    const cell = grid[newRow][newCol];
    if (cell !== '' && cell !== word[i].toUpperCase()) {
      return false;
    }
  }

  return true;
};

// Place word on grid
const placeWord = (grid, word, row, col, direction) => {
  const newGrid = grid.map((row) => [...row]);
  const wordUpper = word.toUpperCase();

  const directions = {
    horizontal: { dx: 0, dy: 1 },
    vertical: { dx: 1, dy: 0 },
    diagonal: { dx: 1, dy: 1 },
    diagonal_rev: { dx: 1, dy: -1 },
  };

  const { dx, dy } = directions[direction];

  for (let i = 0; i < wordUpper.length; i++) {
    const newRow = row + i * dx;
    const newCol = col + i * dy;
    newGrid[newRow][newCol] = wordUpper[i];
  }

  return newGrid;
};

// Get random direction based on puzzle type
const getRandomDirection = (puzzleType) => {
  const directions = {
    horizontal_vertical: [
      'horizontal',
      'vertical',
    ],
    all_directions: [
      'horizontal',
      'vertical',
      'diagonal',
      'diagonal_rev',
    ],
  };

  const availableDirections = directions[puzzleType] || directions.horizontal_vertical;
  return availableDirections[
    Math.floor(Math.random() * availableDirections.length)
  ];
};

// Generate puzzle
export const generatePuzzle = (words, difficulty, puzzleType) => {
  if (!words || words.length === 0) {
    return null;
  }

  // Filter valid words (at least 2 characters)
  const validWords = words
    .map((w) => w.trim().toUpperCase())
    .filter((w) => w.length >= 2);

  if (validWords.length === 0) {
    return null;
  }

  const size = getGridSize(difficulty);
  let grid = createEmptyGrid(size);
  const placedWords = [];

  // Sort words by length (longest first) for better placement
  const sortedWords = [...validWords].sort((a, b) => b.length - a.length);

  // Try to place each word
  for (const word of sortedWords) {
    let placed = false;
    let attempts = 0;
    const maxAttempts = 50;

    while (!placed && attempts < maxAttempts) {
      const row = Math.floor(Math.random() * size);
      const col = Math.floor(Math.random() * size);
      const direction = getRandomDirection(puzzleType);

      if (canPlaceWord(grid, word, row, col, direction)) {
        grid = placeWord(grid, word, row, col, direction);
        placedWords.push({
          word,
          row,
          col,
          direction,
        });
        placed = true;
      }

      attempts++;
    }
  }

  // Fill empty cells with random letters
  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++) {
      if (grid[i][j] === '') {
        grid[i][j] = letters[Math.floor(Math.random() * letters.length)];
      }
    }
  }

  return {
    grid,
    placedWords,
    size,
  };
};

// Validate puzzle
export const validatePuzzle = (puzzle, minWords = 1) => {
  if (!puzzle) {
    return false;
  }

  return (
    puzzle.grid &&
    puzzle.placedWords &&
    puzzle.placedWords.length >= minWords &&
    puzzle.size > 0
  );
};

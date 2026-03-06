import React, { useState, useEffect } from 'react';
import '../styles/PuzzleDisplay.css';

const PuzzleDisplay = ({ puzzle, words }) => {
  const [selectedCells, setSelectedCells] = useState(new Set());
  const [foundWords, setFoundWords] = useState([]);
  const [score, setScore] = useState(0);
  const [recentReward, setRecentReward] = useState(null);
  const [rewards, setRewards] = useState([]);

  if (!puzzle) {
    return null;
  }

  const { grid, size, placedWords } = puzzle;

  // Extract text from selected cells
  const getSelectedText = () => {
    const coords = Array.from(selectedCells)
      .map((key) => {
        const [row, col] = key.split(',').map(Number);
        return { row, col };
      })
      .sort((a, b) => (a.row !== b.row ? a.row - b.row : a.col - b.col));

    return coords.map((coord) => grid[coord.row][coord.col]).join('');
  };

  // Check if selected text matches any word
  const checkSelection = () => {
    if (selectedCells.size === 0) return;

    const selectedText = getSelectedText();
    const foundWord = words.find(
      (word) =>
        word.toUpperCase() === selectedText ||
        word.toUpperCase() === selectedText.split('').reverse().join('')
    );

    if (foundWord && !foundWords.includes(foundWord)) {
      // Award points
      const points = foundWord.length * 10;
      const newScore = score + points;
      setScore(newScore);
      setFoundWords([...foundWords, foundWord]);

      // Create reward notification
      showReward(foundWord, points);

      // Clear selection after finding
      setSelectedCells(new Set());
    }
  };

  // Show reward animation
  const showReward = (word, points) => {
    const reward = {
      id: Date.now(),
      word,
      points,
    };

    setRecentReward(reward);
    setRewards((prev) => [...prev, reward]);

    // Remove reward after animation
    setTimeout(() => {
      setRecentReward(null);
    }, 1500);

    setTimeout(() => {
      setRewards((prev) => prev.filter((r) => r.id !== reward.id));
    }, 2000);

    // Play celebration sound effect
    playRewardSound();
  };

  // Play sound effect (using Web Audio API)
  const playRewardSound = () => {
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioContext.currentTime;
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      // Create a pleasant reward sound
      oscillator.frequency.setValueAtTime(800, now);
      oscillator.frequency.exponentialRampToValueAtTime(1200, now + 0.1);
      gainNode.gain.setValueAtTime(0.3, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.1);

      oscillator.start(now);
      oscillator.stop(now + 0.1);
    } catch (e) {
      // Fail silently if audio context is not available
    }
  };

  // Handle key press for submission
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      checkSelection();
    }
  };

  useEffect(() => {
    window.addEventListener('keypress', handleKeyPress);
    return () => {
      window.removeEventListener('keypress', handleKeyPress);
    };
  }, [selectedCells, foundWords]);

  const handleCellClick = (row, col) => {
    const cellKey = `${row},${col}`;
    const newSelected = new Set(selectedCells);

    if (newSelected.has(cellKey)) {
      newSelected.delete(cellKey);
    } else {
      newSelected.add(cellKey);
    }

    setSelectedCells(newSelected);
  };

  const handleClearSelection = () => {
    setSelectedCells(new Set());
  };

  const isCellSelected = (row, col) => {
    return selectedCells.has(`${row},${col}`);
  };

  const handleReset = () => {
    setSelectedCells(new Set());
    setFoundWords([]);
    setScore(0);
  };

  const completionBonus =
    foundWords.length === words.length && foundWords.length > 0
      ? words.reduce((total, word) => total + word.length * 10, 0)
      : score;

  return (
    <div className="puzzle-display-container">
      {/* Reward notifications */}
      <div className="rewards-container">
        {rewards.map((reward) => (
          <div key={reward.id} className="reward-bubble">
            <div className="reward-text">+{reward.points} pts!</div>
            <div className="reward-word">{reward.word}</div>
          </div>
        ))}
      </div>

      <div className="puzzle-content">
        {/* Puzzle Grid */}
        <div className="puzzle-section">
          <h2>Word Search Puzzle</h2>
          <div className="grid-wrapper">
            <div
              className="puzzle-grid"
              style={{
                gridTemplateColumns: `repeat(${size}, 1fr)`,
              }}
            >
              {grid.map((row, rowIndex) =>
                row.map((letter, colIndex) => (
                  <button
                    key={`${rowIndex}-${colIndex}`}
                    className={`grid-cell ${
                      isCellSelected(rowIndex, colIndex) ? 'selected' : ''
                    }`}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    title={`${rowIndex}, ${colIndex}`}
                  >
                    {letter}
                  </button>
                ))
              )}
            </div>
          </div>

          <div className="grid-info">
            <p className="selected-text">
              {selectedCells.size > 0
                ? `Selected: ${getSelectedText()}`
                : 'Select cells to spell words'}
            </p>
          </div>

          <div className="grid-controls">
            <button onClick={checkSelection} className="btn-check">
              ✓ Check Word (or press Enter)
            </button>
            <button onClick={handleClearSelection} className="btn-clear">
              Clear Selection
            </button>
            <button onClick={handleReset} className="btn-reset">
              Reset Puzzle
            </button>
          </div>
        </div>

        {/* Words List & Score */}
        <div className="words-section">
          {/* Score Display */}
          <div className="score-box">
            <h3>Score</h3>
            <div className="score-value">{score}</div>
            <div className="score-info">
              {foundWords.length === words.length && foundWords.length > 0
                ? '🎯 Perfect! Bonus applied!'
                : `${foundWords.length}/${words.length} words found`}
            </div>
          </div>

          <h2>Words to Find</h2>
          <div className="words-info">
            <p>
              Found: <span className="found-count">{foundWords.length}</span> /{' '}
              {words.length}
            </p>
          </div>
          <ul className="target-words-list">
            {words.map((word, index) => (
              <li
                key={index}
                className={`word-item ${
                  foundWords.includes(word) ? 'found' : ''
                }`}
              >
                <span className="word-checkbox">
                  {foundWords.includes(word) ? '✓' : '○'}
                </span>
                <span className="word-text">{word}</span>
                <span className="word-points">+{word.length * 10}</span>
                {foundWords.includes(word) && (
                  <span className="found-badge">Found!</span>
                )}
              </li>
            ))}
          </ul>

          {foundWords.length === words.length && foundWords.length > 0 && (
            <div className="completion-message">
              <div className="celebration-icon">🎉</div>
              <h3>Congratulations!</h3>
              <p>You found all the words!</p>
              <div className="final-score">
                Final Score: <strong>{completionBonus}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PuzzleDisplay;

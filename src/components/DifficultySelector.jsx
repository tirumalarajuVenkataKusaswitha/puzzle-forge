import React from 'react';
import '../styles/DifficultySelector.css';

const DifficultySelector = ({ selectedDifficulty, onDifficultyChange }) => {
  const difficulties = [
    {
      id: 'easy',
      name: 'Easy',
      description: '10x10 grid',
    },
    {
      id: 'medium',
      name: 'Medium',
      description: '12x12 grid',
    },
    {
      id: 'hard',
      name: 'Hard',
      description: '15x15 grid',
    },
  ];

  return (
    <div className="difficulty-container">
      <h3>Select Difficulty</h3>
      <div className="difficulty-options">
        {difficulties.map((difficulty) => (
          <label key={difficulty.id} className="difficulty-option">
            <input
              type="radio"
              name="difficulty"
              value={difficulty.id}
              checked={selectedDifficulty === difficulty.id}
              onChange={(e) => onDifficultyChange(e.target.value)}
              className="difficulty-radio"
            />
            <div className="difficulty-content">
              <span className="difficulty-name">{difficulty.name}</span>
              <span className="difficulty-description">
                {difficulty.description}
              </span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default DifficultySelector;

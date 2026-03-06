import React from 'react';
import '../styles/PuzzleTypeSelector.css';

const PuzzleTypeSelector = ({ selectedType, onTypeChange }) => {
  const puzzleTypes = [
    {
      id: 'horizontal_vertical',
      name: 'Horizontal & Vertical',
      description: 'Words appear horizontally or vertically',
    },
    {
      id: 'all_directions',
      name: 'All Directions',
      description: 'Words can also appear diagonally',
    },
  ];

  return (
    <div className="puzzle-type-container">
      <h3>Select Puzzle Type</h3>
      <div className="type-options">
        {puzzleTypes.map((type) => (
          <label key={type.id} className="type-option">
            <input
              type="radio"
              name="puzzleType"
              value={type.id}
              checked={selectedType === type.id}
              onChange={(e) => onTypeChange(e.target.value)}
              className="type-radio"
            />
            <div className="type-content">
              <span className="type-name">{type.name}</span>
              <span className="type-description">{type.description}</span>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
};

export default PuzzleTypeSelector;

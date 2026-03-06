import React from 'react';
import PuzzleTypeSelector from './PuzzleTypeSelector';
import DifficultySelector from './DifficultySelector';
import '../styles/ConfigPanel.css';

const ConfigPanel = ({ 
  puzzleType, 
  difficulty, 
  onPuzzleTypeChange, 
  onDifficultyChange,
  onGeneratePuzzle,
  isGenerating 
}) => {
  return (
    <div className="config-panel-container">
      <h2>Configure Puzzle</h2>

      <div className="config-sections">
        <PuzzleTypeSelector 
          selectedType={puzzleType} 
          onTypeChange={onPuzzleTypeChange} 
        />

        <DifficultySelector 
          selectedDifficulty={difficulty} 
          onDifficultyChange={onDifficultyChange} 
        />
      </div>

      <button 
        onClick={onGeneratePuzzle} 
        className="btn-generate-puzzle"
        disabled={isGenerating}
      >
        {isGenerating ? 'Generating...' : 'Generate Puzzle'}
      </button>
    </div>
  );
};

export default ConfigPanel;

import { useState } from 'react';
import './App.css';
import WordInput from './components/WordInput';
import ConfigPanel from './components/ConfigPanel';
import PuzzleDisplay from './components/PuzzleDisplay';
import { generatePuzzle, validatePuzzle } from './utils/puzzleGenerator';

function App() {
  // State for words
  const [words, setWords] = useState([]);
  
  // State for puzzle configuration
  const [puzzleType, setPuzzleType] = useState('horizontal_vertical');
  const [difficulty, setDifficulty] = useState('easy');
  
  // State for generated puzzle
  const [puzzle, setPuzzle] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  
  // State for app flow
  const [currentStep, setCurrentStep] = useState('input'); // 'input', 'config', 'puzzle'

  // Handle words submission from WordInput component
  const handleWordsSubmit = (submittedWords) => {
    setWords(submittedWords);
    setCurrentStep('config');
  };

  // Handle puzzle generation
  const handleGeneratePuzzle = () => {
    setIsGenerating(true);
    
    // Simulate generation delay for better UX
    setTimeout(() => {
      const generatedPuzzle = generatePuzzle(
        words,
        difficulty,
        puzzleType
      );

      if (validatePuzzle(generatedPuzzle)) {
        setPuzzle(generatedPuzzle);
        setCurrentStep('puzzle');
      } else {
        alert('Failed to generate puzzle. Please try different words.');
      }
      
      setIsGenerating(false);
    }, 500);
  };

  // Handle going back to word input
  const handleBackToInput = () => {
    setCurrentStep('input');
    setWords([]);
    setPuzzle(null);
  };

  // Handle starting new puzzle
  const handleNewPuzzle = () => {
    setCurrentStep('config');
    setPuzzle(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>🔤 Word Search Puzzle Generator</h1>
        <p>Create and play custom word search puzzles</p>
      </header>

      <main className="app-main">
        {/* Step Indicator */}
        <div className="step-indicator">
          <div className={`step-indicator-item ${currentStep === 'input' ? 'active' : ''} ${['config', 'puzzle'].includes(currentStep) ? 'completed' : ''}`}>
            <div className="step-number">1</div>
            <div className="step-title">Words</div>
          </div>
          <div className={`step-indicator-item ${currentStep === 'config' ? 'active' : ''} ${currentStep === 'puzzle' ? 'completed' : ''}`}>
            <div className="step-number">2</div>
            <div className="step-title">Configure</div>
          </div>
          <div className={`step-indicator-item ${currentStep === 'puzzle' ? 'active' : ''}`}>
            <div className="step-number">3</div>
            <div className="step-title">Play</div>
          </div>
        </div>

        {/* Step 1: Word Input */}
        {currentStep === 'input' && (
          <div className="step-container">
            <WordInput onWordsSubmit={handleWordsSubmit} />
          </div>
        )}

        {/* Step 2: Configuration */}
        {currentStep === 'config' && (
          <div className="step-container">
            <ConfigPanel
              puzzleType={puzzleType}
              difficulty={difficulty}
              onPuzzleTypeChange={setPuzzleType}
              onDifficultyChange={setDifficulty}
              onGeneratePuzzle={handleGeneratePuzzle}
              isGenerating={isGenerating}
            />
            
            {/* Back button for config step */}
            <button 
              onClick={handleBackToInput} 
              className="btn-back"
            >
              ← Back to Words
            </button>
          </div>
        )}

        {/* Step 3: Puzzle Display */}
        {currentStep === 'puzzle' && puzzle && (
          <div className="step-container">
            {/* New Puzzle button */}
            <div className="puzzle-actions">
              <button 
                onClick={handleNewPuzzle} 
                className="btn-new-puzzle"
              >
                → Create New Puzzle
              </button>
              <button 
                onClick={handleBackToInput} 
                className="btn-back"
              >
                ← Start Over
              </button>
            </div>

            <PuzzleDisplay puzzle={puzzle} words={words} />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

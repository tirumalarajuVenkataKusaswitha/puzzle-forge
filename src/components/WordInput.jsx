import React, { useState } from 'react';
import '../styles/WordInput.css';

const WordInput = ({ onWordsSubmit }) => {
  const [inputValue, setInputValue] = useState('');
  const [words, setWords] = useState([]);
  const [error, setError] = useState('');

  const handleAddWord = () => {
    const trimmedWord = inputValue.trim();

    if (!trimmedWord) {
      setError('Please enter a word');
      return;
    }

    if (trimmedWord.length < 2) {
      setError('Word must be at least 2 characters long');
      return;
    }

    if (words.includes(trimmedWord.toUpperCase())) {
      setError('Word already added');
      return;
    }

    setWords([...words, trimmedWord.toUpperCase()]);
    setInputValue('');
    setError('');
  };

  const handleRemoveWord = (index) => {
    setWords(words.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (words.length === 0) {
      setError('Please add at least one word');
      return;
    }

    onWordsSubmit(words);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddWord();
    }
  };

  return (
    <div className="word-input-container">
      <h2>Enter Words for Puzzle</h2>

      <form onSubmit={handleSubmit} className="word-form">
        <div className="input-group">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter a word..."
            className="word-input"
          />
          <button
            type="button"
            onClick={handleAddWord}
            className="btn-add-word"
          >
            Add Word
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {/* Words List */}
        {words.length > 0 && (
          <div className="words-list-container">
            <h3>Words Added ({words.length})</h3>
            <ul className="words-list">
              {words.map((word, index) => (
                <li key={index} className="word-item">
                  <span className="word-text">{word}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveWord(index)}
                    className="btn-remove"
                  >
                    ✕
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        <button
          type="submit"
          className="btn-generate"
          disabled={words.length === 0}
        >
          Continue
        </button>
      </form>
    </div>
  );
};

export default WordInput;

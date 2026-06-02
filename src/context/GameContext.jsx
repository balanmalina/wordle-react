import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { getRandomWord, isValidWord } from '../data/words';

const GameContext = createContext();

export const useGame = () => useContext(GameContext);

const INITIAL_LENGTH = 5;
const MAX_ATTEMPTS = 5;

export const GameProvider = ({ children }) => {
  const [wordLength, setWordLength] = useState(INITIAL_LENGTH);
  const [targetWord, setTargetWord] = useState(() => getRandomWord(INITIAL_LENGTH));
  const [guesses, setGuesses] = useState([]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [gameStatus, setGameStatus] = useState('playing');
  const [error, setError] = useState('');
  const [usedKeys, setUsedKeys] = useState({});

  const startNewGame = useCallback((length = wordLength) => {
    setTargetWord(getRandomWord(length));
    setGuesses([]);
    setCurrentGuess('');
    setGameStatus('playing');
    setError('');
    setUsedKeys({});
    setWordLength(length);
  }, [wordLength]);

  const handleLengthChange = (length) => {
    setWordLength(length);
    startNewGame(length);
  };

  const evaluateGuess = useCallback((guess) => {
    const result = [];
    const target = targetWord.split('');
    const guessArr = guess.split('');
    const used = new Array(target.length).fill(false);

    guessArr.forEach((letter, i) => {
      if (letter === target[i]) {
        result[i] = { letter, status: 'correct' };
        used[i] = true;
      } else {
        result[i] = { letter, status: 'absent' };
      }
    });

    guessArr.forEach((letter, i) => {
      if (result[i].status === 'correct') return;
      const targetIndex = target.findIndex((t, j) => t === letter && !used[j]);
      if (targetIndex !== -1) {
        result[i].status = 'present';
        used[targetIndex] = true;
      }
    });

    return result;
  }, [targetWord]);

  const updateUsedKeys = useCallback((evaluated) => {
    const priority = { correct: 3, present: 2, absent: 1 };
    setUsedKeys(prev => {
      const next = { ...prev };
      evaluated.forEach(({ letter, status }) => {
        if (!next[letter] || priority[status] > priority[next[letter]]) {
          next[letter] = status;
        }
      });
      return next;
    });
  }, []);

  const addLetter = useCallback((letter) => {
    if (gameStatus !== 'playing') return;
    setCurrentGuess(prev => {
      if (prev.length < wordLength) return prev + letter;
      return prev;
    });
  }, [gameStatus, wordLength]);

  const removeLetter = useCallback(() => {
    setCurrentGuess(prev => prev.slice(0, -1));
  }, []);

  const submitGuess = useCallback(() => {
    if (gameStatus !== 'playing') return;

    if (currentGuess.length !== wordLength) {
      setError(`Word must be ${wordLength} letters!`);
      setTimeout(() => setError(''), 2000);
      return;
    }

    if (!isValidWord(currentGuess, wordLength)) {
      setError('Not in word list!');
      setTimeout(() => setError(''), 2000);
      return;
    }

    const evaluated = evaluateGuess(currentGuess);
    const newGuesses = [...guesses, { word: currentGuess, result: evaluated }];
    setGuesses(newGuesses);
    updateUsedKeys(evaluated);
    setCurrentGuess('');

    if (currentGuess === targetWord) {
      setGameStatus('won');
    } else if (newGuesses.length >= MAX_ATTEMPTS) {
      setGameStatus('lost');
    }
  }, [gameStatus, currentGuess, wordLength, guesses, targetWord, evaluateGuess, updateUsedKeys]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameStatus !== 'playing') return;
      const key = e.key.toUpperCase();
      if (key === 'ENTER') {
        submitGuess();
      } else if (key === 'BACKSPACE') {
        removeLetter();
      } else if (/^[A-Z]$/.test(key)) {
        addLetter(key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameStatus, submitGuess, addLetter, removeLetter]);

  return (
    <GameContext.Provider value={{
      wordLength,
      targetWord,
      guesses,
      currentGuess,
      gameStatus,
      error,
      usedKeys,
      MAX_ATTEMPTS,
      startNewGame,
      handleLengthChange,
      submitGuess,
      addLetter,
      removeLetter
    }}>
      {children}
    </GameContext.Provider>
  );
};
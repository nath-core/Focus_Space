import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { HelpCircle, RefreshCw, Key, ArrowRight, Check, X } from 'lucide-react';

const PINPOINT_CATEGORIES = [
  {
    category: 'Databases',
    answers: ['database', 'databases', 'sql', 'db', 'dbs', 'datastore'],
    clues: ['SQL', 'Table', 'Index', 'Schema', 'Query']
  },
  {
    category: 'Programming Languages',
    answers: ['programming language', 'programming languages', 'language', 'languages', 'code languages', 'coding languages'],
    clues: ['Python', 'Rust', 'JavaScript', 'Go', 'C++']
  },
  {
    category: 'CSS Properties',
    answers: ['css', 'css properties', 'css property', 'styling', 'styles', 'css attributes'],
    clues: ['Flexbox', 'Grid', 'Padding', 'Margin', 'Opacity']
  },
  {
    category: 'Web Browsers',
    answers: ['web browser', 'web browsers', 'browser', 'browsers', 'internet browser'],
    clues: ['Chrome', 'Firefox', 'Safari', 'Edge', 'Opera']
  },
  {
    category: 'Data Structures',
    answers: ['data structure', 'data structures', 'structures', 'ds', 'structure'],
    clues: ['Array', 'Queue', 'Stack', 'Tree', 'Graph']
  },
  {
    category: 'Frontend Frameworks',
    answers: ['frontend framework', 'frontend frameworks', 'framework', 'frameworks', 'ui library', 'js frameworks'],
    clues: ['React', 'Vue', 'Svelte', 'Angular', 'Solid']
  },
  {
    category: 'Cloud Providers',
    answers: ['cloud', 'cloud providers', 'cloud provider', 'hosting', 'cloud platform', 'cloud computing'],
    clues: ['AWS', 'Azure', 'GCP', 'Vercel', 'Netlify']
  },
  {
    category: 'Dev Tools',
    answers: ['dev tool', 'dev tools', 'developer tools', 'developer tool', 'ide', 'editors'],
    clues: ['VS Code', 'Git', 'Terminal', 'Eslint', 'Prettier']
  },
  {
    category: 'Git Operations',
    answers: ['git', 'version control', 'git operations', 'git commands', 'github', 'vcs'],
    clues: ['Commit', 'Branch', 'Merge', 'Clone', 'Push']
  },
  {
    category: 'HTML Tags',
    answers: ['html', 'html tags', 'html tag', 'elements', 'markup', 'tags'],
    clues: ['div', 'paragraph', 'anchor', 'image', 'button']
  }
];

export default function PinpointGame() {
  const { registerCodeleWin, registerCodeleLoss, stats } = useApp();

  const [currentGame, setCurrentGame] = useState(null);
  const [revealedCount, setRevealedCount] = useState(1);
  const [guessInput, setGuessInput] = useState('');
  const [incorrectGuesses, setIncorrectGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing' | 'won' | 'lost'

  const startNewGame = () => {
    const randomGame = PINPOINT_CATEGORIES[Math.floor(Math.random() * PINPOINT_CATEGORIES.length)];
    setCurrentGame(randomGame);
    setRevealedCount(1);
    setGuessInput('');
    setIncorrectGuesses([]);
    setGameStatus('playing');
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const handleRevealClue = () => {
    if (revealedCount < 5) {
      setRevealedCount(prev => prev + 1);
    }
  };

  const handleSubmitGuess = (e) => {
    if (e) e.preventDefault();
    if (gameStatus !== 'playing' || !guessInput.trim()) return;

    const normalizedGuess = guessInput.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
    
    // Check if the guess matches any of the answers
    const isCorrect = currentGame.answers.some(ans => {
      const normalizedAns = ans.toLowerCase().trim().replace(/[^a-z0-9]/g, '');
      return normalizedGuess === normalizedAns || normalizedGuess.includes(normalizedAns) || normalizedAns.includes(normalizedGuess);
    });

    if (isCorrect) {
      setGameStatus('won');
      registerCodeleWin(revealedCount);
    } else {
      const nextGuesses = [...incorrectGuesses, guessInput.trim()];
      setIncorrectGuesses(nextGuesses);
      setGuessInput('');

      // Lose condition: 5 incorrect guesses
      if (nextGuesses.length >= 5) {
        setGameStatus('lost');
        registerCodeleLoss();
      }
    }
  };

  if (!currentGame) return null;

  return (
    <div className="flex flex-col items-center justify-center flex-1 h-full px-6 py-4 relative">
      <div className="w-full max-w-md z-10 flex flex-col items-center">
        
        {/* Title and Intro */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-1">
            <h2 className="text-2xl font-bold tracking-tight text-white glow-primary">
              Pinpoint
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-indigo-500/10 border border-indigo-500/30 text-indigo-400">
              Word Association
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Find the common tech category connecting the clues.
          </p>
        </div>

        {/* Clue Board */}
        <div className="w-full space-y-2.5 mb-6">
          {currentGame.clues.map((clue, idx) => {
            const isRevealed = idx < revealedCount;
            return (
              <div
                key={idx}
                className={`glass-card p-3 rounded-xl border flex items-center justify-between transition-all duration-500 ${
                  isRevealed
                    ? 'border-indigo-500/30 bg-slate-900/60 scale-[1.01]'
                    : 'border-slate-950 bg-slate-950/20 opacity-30 select-none blur-[1px]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-md text-xs font-mono font-bold flex items-center justify-center ${
                    isRevealed ? 'bg-indigo-600/30 text-indigo-300' : 'bg-slate-900 text-slate-600'
                  }`}>
                    {idx + 1}
                  </div>
                  <span className={`text-xs font-semibold tracking-wide font-mono ${isRevealed ? 'text-white' : 'text-slate-700'}`}>
                    {isRevealed ? clue : '••••••••'}
                  </span>
                </div>
                {!isRevealed && <Key size={12} className="text-slate-700" />}
              </div>
            );
          })}
        </div>

        {/* Action Controls */}
        {gameStatus === 'playing' && (
          <div className="w-full flex justify-between items-center mb-6 gap-4">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
              Clues: {revealedCount}/5
            </span>
            {revealedCount < 5 && (
              <button
                onClick={handleRevealClue}
                className="px-3.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900/50 text-[10px] uppercase font-bold tracking-wider text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-colors cursor-pointer"
              >
                Reveal Clue
              </button>
            )}
          </div>
        )}

        {/* Guess Submission Form */}
        {gameStatus === 'playing' && (
          <form onSubmit={handleSubmitGuess} className="w-full flex gap-2 mb-6">
            <input
              type="text"
              value={guessInput}
              onChange={(e) => setGuessInput(e.target.value)}
              placeholder="Guess the category..."
              className="flex-1 px-4 py-2.5 text-xs rounded-xl bg-slate-950/60 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors font-semibold"
            />
            <button
              type="submit"
              className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all active:scale-95 cursor-pointer"
            >
              <ArrowRight size={16} />
            </button>
          </form>
        )}

        {/* Game End Windows */}
        {gameStatus !== 'playing' && (
          <div className="w-full glass-panel border border-slate-800 rounded-2xl p-5 text-center mb-6 animate-pop">
            {gameStatus === 'won' ? (
              <div>
                <h3 className="text-emerald-400 font-bold text-lg glow-emerald mb-1">
                  🎉 Connection Made!
                </h3>
                <p className="text-xs text-slate-300">
                  Category: <span className="font-mono font-bold text-emerald-400">{currentGame.category}</span>
                </p>
                <p className="text-[10px] text-slate-500 mt-1">
                  Solved using {revealedCount} {revealedCount === 1 ? 'clue' : 'clues'}!
                </p>
              </div>
            ) : (
              <div>
                <h3 className="text-rose-500 font-bold text-lg glow-rose mb-1">
                  ❌ Connection Failed
                </h3>
                <p className="text-xs text-slate-400 mb-3">
                  The correct category was <span className="font-mono font-bold text-rose-400">{currentGame.category}</span>
                </p>
              </div>
            )}
            <button
              onClick={startNewGame}
              className="mt-4 flex items-center justify-center gap-2 mx-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-500 text-white transition-all shadow-lg shadow-indigo-600/30 active:scale-95 cursor-pointer"
            >
              <RefreshCw size={14} />
              Next Board
            </button>
          </div>
        )}

        {/* Incorrect Guesses logs */}
        {incorrectGuesses.length > 0 && gameStatus === 'playing' && (
          <div className="w-full bg-slate-950/20 border border-slate-900/40 rounded-xl p-3 mb-4">
            <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block mb-1.5">
              Incorrect Guesses ({incorrectGuesses.length}/5):
            </span>
            <div className="flex flex-wrap gap-1.5">
              {incorrectGuesses.map((g, idx) => (
                <span key={idx} className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-950/10 border border-rose-500/20 text-[9px] font-bold text-rose-400">
                  <X size={8} />
                  {g}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tips / Rules */}
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-2">
          <HelpCircle size={12} className="text-slate-500" />
          <span>E.g., if clues are <strong>SQL</strong>, <strong>Table</strong>, and <strong>Query</strong>, guess <strong>Databases</strong>.</span>
        </div>
      </div>
    </div>
  );
}

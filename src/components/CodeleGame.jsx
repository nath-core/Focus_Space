import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { RefreshCw, CheckCircle, HelpCircle } from 'lucide-react';

const TECH_WORDS = [
  'STACK', 'WHILE', 'FORK', 'LOGIC', 'ARRAY', 'CACHE', 'DEBUG', 'CONST', 
  'CLASS', 'REACT', 'STATE', 'EVENT', 'ASYNC', 'AWAIT', 'FETCH', 'INDEX', 
  'QUEUE', 'MERGE', 'PATCH', 'SCOPE', 'SHELL', 'ROUTE', 'TOKEN', 'BUILD', 
  'CLONE', 'LINKS', 'SHARE', 'YIELD', 'PIVOT', 'QUERY', 'FRAME'
];

const WORD_CLUES = {
  'STACK': 'LIFO (Last In, First Out) data structure.',
  'WHILE': 'Loop whose execution depends on a boolean condition.',
  'FORK': 'Copy a repository or split a process.',
  'LOGIC': 'Boolean reasoning or code flow control.',
  'ARRAY': 'Zero-indexed contiguous list of elements.',
  'CACHE': 'High-speed data storage layer for faster retrieval.',
  'DEBUG': 'Identify and remove errors from software.',
  'CONST': 'Block-scoped variable that cannot be reassigned.',
  'CLASS': 'Blueprint for creating object instances in OOP.',
  'REACT': 'A popular declarative UI library.',
  'STATE': 'Component-specific memory or data model.',
  'EVENT': 'Actions triggered by user interactions or system.',
  'ASYNC': 'Function modifier declaring asynchronous execution.',
  'AWAIT': 'Operator used to pause execution until a Promise resolves.',
  'FETCH': 'Browser API used to make HTTP requests.',
  'INDEX': 'Positional number of an array element.',
  'QUEUE': 'FIFO (First In, First Out) data structure.',
  'MERGE': 'Combine branches in Git.',
  'PATCH': 'Used to apply edits or fix security vulnerabilities.',
  'SCOPE': 'The context where variables are visible and accessible.',
  'SHELL': 'Command-line interface for the operating system.',
  'ROUTE': 'URL path mapping to a specific page or handler.',
  'TOKEN': 'String used for authentication or compilation.',
  'BUILD': 'Compile source code into deployable assets.',
  'CLONE': 'Create a local copy of a remote repository.',
  'LINKS': 'Anchor tags or web page references.',
  'SHARE': 'Distribute resource access to others.',
  'YIELD': 'Keyword to return a generator value.',
  'PIVOT': 'Rotate table data or shift startup strategy.',
  'QUERY': 'Request to retrieve data from a database.',
  'FRAME': 'Single rendering slice of animation or border.'
};

const WORD_SENTENCES = {
  'STACK': 'We pushed the request objects onto the local STACK to keep LIFO order.',
  'WHILE': 'Use a WHILE loop to repeat execution until the condition changes.',
  'FORK': 'We need to FORK this repository to write our experimental feature.',
  'LOGIC': 'The program\'s branch decision LOGIC is handled by our switch block.',
  'ARRAY': 'We declared a dynamic ARRAY to store the contiguous list of user IDs.',
  'CACHE': 'Store database query results in the memory CACHE for fast access.',
  'DEBUG': 'It took three hours to trace and DEBUG the race condition bug.',
  'CONST': 'Use CONST for variables that should not be reassigned after setup.',
  'CLASS': 'The User class represents the blueprint for creating user objects.',
  'REACT': 'We built our interactive dashboard interface using the REACT library.',
  'STATE': 'Our context provider tracks the active theme STATE across pages.',
  'EVENT': 'An onClick EVENT is fired whenever a user presses the click trigger.',
  'ASYNC': 'Declare the fetch function ASYNC to return a Promise.',
  'AWAIT': 'Use the AWAIT operator to wait for the API response payload.',
  'FETCH': 'We make a secure FETCH request to pull user details from the server.',
  'INDEX': 'Access the first element of the list using INDEX number zero.',
  'QUEUE': 'The job scheduler uses a FIFO QUEUE to process tasks sequentially.',
  'MERGE': 'We will MERGE our feature branch into main after reviewing the code.',
  'PATCH': 'Deploy a hotfix PATCH to fix the security vulnerability immediately.',
  'SCOPE': 'Variables declared inside a function have a local visibility SCOPE.',
  'SHELL': 'Run shell scripts directly inside the terminal command-line SHELL.',
  'ROUTE': 'The gateway will ROUTE incoming requests to their specific handler.',
  'TOKEN': 'Send the access TOKEN in the request header to authenticate.',
  'BUILD': 'Run npm run BUILD to compile and bundle source code for release.',
  'CLONE': 'Use git CLONE to make a local copy of this repository.',
  'LINKS': 'Web browsers render anchor tags to connect different page LINKS.',
  'SHARE': 'Configure access permissions to safely SHARE the database storage.',
  'YIELD': 'Generators use the YIELD statement to return an iterator value.',
  'PIVOT': 'We will PIVOT our engineering architecture to support local models.',
  'QUERY': 'Write an SQL SELECT query to search records in the database.',
  'FRAME': 'The browser renders each page update as a single animation FRAME.'
};

export default function CodeleGame() {
  const { registerCodeleWin, registerCodeleLoss, stats } = useApp();
  
  const [targetWord, setTargetWord] = useState('');
  const [guesses, setGuesses] = useState(Array(6).fill(''));
  const [currentGuessIndex, setCurrentGuessIndex] = useState(0);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing' | 'won' | 'lost'
  const [shakeRow, setShakeRow] = useState(null); // Row index to shake
  const [revealIndex, setRevealIndex] = useState(-1); // Tracks flip animations

  const [showHint, setShowHint] = useState(false);

  // Virtual keyboard letter status mapping
  const [letterStatuses, setLetterStatuses] = useState({});

  // Initialize a new game
  const startNewGame = () => {
    const randomWord = TECH_WORDS[Math.floor(Math.random() * TECH_WORDS.length)];
    setTargetWord(randomWord);
    setGuesses(Array(6).fill(''));
    setCurrentGuessIndex(0);
    setGameStatus('playing');
    setLetterStatuses({});
    setRevealIndex(-1);
    setShakeRow(null);
    setShowHint(false);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  // Handle typing inputs (physical and virtual keyboard)
  const handleInput = (char) => {
    if (gameStatus !== 'playing') return;

    const formattedChar = char.toUpperCase();
    
    // BACKSPACE
    if (formattedChar === 'BACKSPACE' || formattedChar === 'BACK') {
      setGuesses(prev => {
        const current = prev[currentGuessIndex];
        const next = [...prev];
        next[currentGuessIndex] = current.slice(0, -1);
        return next;
      });
      return;
    }

    // ENTER
    if (formattedChar === 'ENTER') {
      submitGuess();
      return;
    }

    // TYPING LETTER
    if (/^[A-Z]$/.test(formattedChar)) {
      setGuesses(prev => {
        const current = prev[currentGuessIndex];
        if (current.length >= 5) return prev;
        const next = [...prev];
        next[currentGuessIndex] = current + formattedChar;
        return next;
      });
    }
  };

  const submitGuess = () => {
    const currentGuess = guesses[currentGuessIndex];

    if (currentGuess.length < 5) {
      triggerRowShake(currentGuessIndex);
      return;
    }

    // Evaluate statuses of letters in the current guess
    const statuses = getLetterStatuses(currentGuess);
    
    // Update keyboard statuses
    setLetterStatuses(prev => {
      const next = { ...prev };
      currentGuess.split('').forEach((char, i) => {
        const currentStatus = next[char];
        const newStatus = statuses[i];
        
        if (currentStatus === 'correct') return;
        if (currentStatus === 'present' && newStatus !== 'correct') return;
        
        next[char] = newStatus;
      });
      return next;
    });

    // Animate flip: we just proceed to next turn or end game after flip delay
    if (currentGuess === targetWord) {
      setGameStatus('won');
      setTimeout(() => {
        registerCodeleWin(currentGuessIndex + 1);
      }, 800);
    } else if (currentGuessIndex >= 5) {
      setGameStatus('lost');
      registerCodeleLoss();
    } else {
      setCurrentGuessIndex(prev => prev + 1);
    }
  };

  const triggerRowShake = (rowIdx) => {
    setShakeRow(rowIdx);
    setTimeout(() => setShakeRow(null), 350);
  };

  // Logic to determine green/yellow/slate for guess letters
  const getLetterStatuses = (guess) => {
    const targetArr = targetWord.split('');
    const guessArr = guess.split('');
    const results = Array(5).fill('absent'); // Default slate (absent)

    // First pass: Mark correct green placements
    guessArr.forEach((char, i) => {
      if (char === targetArr[i]) {
        results[i] = 'correct';
        targetArr[i] = null; // Consume target letter
        guessArr[i] = null;  // Consume guess letter
      }
    });

    // Second pass: Mark present yellow placements
    guessArr.forEach((char, i) => {
      if (char === null) return;
      const targetIndex = targetArr.indexOf(char);
      if (targetIndex !== -1) {
        results[i] = 'present';
        targetArr[targetIndex] = null; // Consume target letter
      }
    });

    return results;
  };

  // Keyboard Event Listeners for physical keystrokes
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      handleInput(e.key);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [guesses, currentGuessIndex, gameStatus]);

  // Keyboard Layout
  const keysRow1 = ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'];
  const keysRow2 = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];
  const keysRow3 = ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'];

  const getButtonBg = (status) => {
    if (status === 'correct') return 'bg-emerald-600 text-white font-bold border-emerald-500 shadow-md shadow-emerald-600/10';
    if (status === 'present') return 'bg-yellow-500 text-slate-950 font-bold border-yellow-400 shadow-md shadow-yellow-500/10';
    if (status === 'absent') return 'bg-slate-800 text-slate-500 border-slate-700/60 opacity-60';
    return 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800/80';
  };

  const getSentenceClue = (word) => {
    if (!word) return '';
    const sentence = WORD_SENTENCES[word];
    if (!sentence) return '';
    const regex = new RegExp(word, 'gi');
    return sentence.replace(regex, '_____');
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-full px-4 sm:px-6 py-4 relative overflow-y-auto">
      <div className="absolute inset-0 bg-radial-glow pointer-events-none z-0" />

      <div className="w-full max-w-4xl z-10 flex flex-col items-center">
        {/* Header Title */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-0.5">
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white glow-primary animate-pop">
              Codele
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[9px] uppercase font-bold tracking-wider bg-primary/10 border border-primary/30 text-primary">
              Break Puzzle
            </span>
          </div>
          <p className="text-[11px] text-slate-400">
            Unravel the 5-letter programming term. Use enter to submit.
          </p>
        </div>

        {/* Context Sentence Clue Box */}
        <div className="w-full max-w-[280px] xs:max-w-[300px] sm:max-w-md bg-slate-900/40 border border-slate-800/80 p-3 rounded-xl text-center mb-3.5 backdrop-blur-md">
          <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block mb-1">Context Clue Sentence</span>
          <p className="text-[11px] sm:text-xs font-semibold text-slate-200 tracking-wide leading-relaxed italic px-1">
            "{getSentenceClue(targetWord)}"
          </p>
        </div>

        {/* Content Columns Wrapper (Stacks on mobile, Side-by-side on desktop) */}
        <div className="w-full flex flex-col md:flex-row items-center md:items-start md:justify-center gap-6 md:gap-10 mt-2">
          
          {/* Left Column: Word Guessing Grid & Clues */}
          <div className="flex flex-col items-center w-full max-w-[280px] xs:max-w-[300px] sm:max-w-xs shrink-0">
            {/* 6x5 Grid */}
            <div className="grid grid-rows-6 gap-1.5 mb-3.5">
              {guesses.map((guess, rIndex) => {
                const isCurrentRow = rIndex === currentGuessIndex;
                const isCompletedRow = rIndex < currentGuessIndex;
                const rowStatuses = isCompletedRow ? getLetterStatuses(guess) : Array(5).fill(null);
                const isShaking = shakeRow === rIndex;

                return (
                  <div 
                    key={rIndex} 
                    className={`grid grid-cols-5 gap-1.5 ${isShaking ? 'animate-shake' : ''}`}
                  >
                    {Array(5).fill('').map((_, cIndex) => {
                      const char = guess[cIndex] || '';
                      const status = rowStatuses[cIndex];

                      // CSS styling depending on status
                      let tileStyle = 'border-2 border-slate-800 bg-slate-950/40 text-white';
                      if (char && !isCompletedRow) tileStyle = 'border-2 border-slate-600 bg-slate-900/60 text-white scale-102 animate-pop';
                      if (isCompletedRow) {
                        if (status === 'correct') tileStyle = 'border-2 bg-emerald-600/90 border-emerald-500 text-white font-extrabold glow-emerald animate-flip-tile';
                        else if (status === 'present') tileStyle = 'border-2 bg-yellow-500/90 border-yellow-400 text-slate-950 font-extrabold shadow-lg animate-flip-tile';
                        else tileStyle = 'border-2 bg-slate-900/80 border-slate-800 text-slate-500 animate-flip-tile';
                      }

                      return (
                        <div
                          key={cIndex}
                          className={`w-9 h-9 xs:w-11 xs:h-11 sm:w-12 sm:h-12 md:w-13 md:h-13 rounded-xl flex items-center justify-center font-mono text-base sm:text-lg md:text-xl font-bold transition-all duration-300 ${tileStyle}`}
                          style={{
                            animationDelay: isCompletedRow ? `${cIndex * 100}ms` : '0ms'
                          }}
                        >
                          {char}
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>

            {/* Clue/Hint display & In-Game reset buttons */}
            <div className="w-full flex flex-col items-center mb-3.5 min-h-[36px] gap-2">
              {showHint && (
                <div className="text-[10px] sm:text-[11px] text-center text-primary font-medium px-4 py-2 rounded-xl bg-primary/5 border border-primary/20 shadow animate-pop w-full mb-1">
                  💡 Hint: {WORD_CLUES[targetWord] || 'A 5-letter programming term.'}
                </div>
              )}
              
              {gameStatus === 'playing' && (
                <div className="flex gap-2">
                  {!showHint && (
                    <button
                      onClick={() => setShowHint(true)}
                      className="px-3 py-1 rounded-lg border border-slate-800 text-[9px] uppercase font-bold tracking-wider text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-colors cursor-pointer"
                    >
                      Reveal Clue
                    </button>
                  )}
                  <button
                    onClick={startNewGame}
                    className="px-3 py-1 rounded-lg border border-slate-800 text-[9px] uppercase font-bold tracking-wider text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <RefreshCw size={9} />
                    Next Word
                  </button>
                </div>
              )}
            </div>

            {/* Game End Status Window */}
            {gameStatus !== 'playing' && (
              <div className="w-full glass-panel border border-slate-800 rounded-2xl p-4 text-center mb-4 animate-pop">
                {gameStatus === 'won' ? (
                  <div>
                    <h3 className="text-emerald-400 font-bold text-base glow-emerald mb-1">
                      🎉 Compile Successful!
                    </h3>
                    <p className="text-xs text-slate-300">
                      Target: <span className="font-mono font-bold text-emerald-400">{targetWord}</span>
                    </p>
                    <div className="flex items-center justify-center gap-6 mt-2 text-xs border-t border-slate-850 pt-2">
                      <div>
                        <span className="block font-semibold text-white">{stats.streak}</span>
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider">Streak</span>
                      </div>
                      <div>
                        <span className="block font-semibold text-white">{stats.wins}</span>
                        <span className="text-[9px] text-slate-500 uppercase tracking-wider">Total Wins</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div>
                    <h3 className="text-rose-500 font-bold text-base glow-rose mb-1">
                      ❌ Segment Fault (Game Over)
                    </h3>
                    <p className="text-xs text-slate-400 mb-2">
                      The correct keyword was <span className="font-mono font-bold text-rose-400">{targetWord}</span>
                    </p>
                  </div>
                )}
                <button
                  onClick={startNewGame}
                  className="mt-3 flex items-center justify-center gap-2 mx-auto px-5 py-2 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white transition-all shadow-lg shadow-primary-shadow/20 active:scale-95 cursor-pointer"
                >
                  <RefreshCw size={12} />
                  Next Word →
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Virtual Keyboard & Clue Help */}
          <div className="flex flex-col items-center w-full max-w-[340px] xs:max-w-[360px] sm:max-w-[380px] shrink-0 md:mt-1">
            {/* Virtual Keyboard */}
            <div className="w-full flex flex-col gap-1.5">
              {/* Row 1 */}
              <div className="flex justify-center gap-1">
                {keysRow1.map(key => (
                  <button
                    key={key}
                    onClick={() => handleInput(key)}
                    className={`flex-1 h-9.5 xs:h-10.5 sm:h-11 rounded-lg text-xs xs:text-sm sm:text-base font-bold border flex items-center justify-center transition-all cursor-pointer ${getButtonBg(letterStatuses[key])}`}
                  >
                    {key}
                  </button>
                ))}
              </div>

              {/* Row 2 */}
              <div className="flex justify-center gap-1 px-3">
                {keysRow2.map(key => (
                  <button
                    key={key}
                    onClick={() => handleInput(key)}
                    className={`flex-1 h-9.5 xs:h-10.5 sm:h-11 rounded-lg text-xs xs:text-sm sm:text-base font-bold border flex items-center justify-center transition-all cursor-pointer ${getButtonBg(letterStatuses[key])}`}
                  >
                    {key}
                  </button>
                ))}
              </div>

              {/* Row 3 */}
              <div className="flex justify-center gap-1">
                {keysRow3.map(key => {
                  const isSpecial = key === 'ENTER' || key === 'BACK';
                  return (
                    <button
                      key={key}
                      onClick={() => handleInput(key)}
                      className={`h-9.5 xs:h-10.5 sm:h-11 rounded-lg text-[9px] xs:text-[10px] sm:text-xs font-bold border flex items-center justify-center transition-all cursor-pointer ${
                        isSpecial 
                          ? 'px-2 bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700/80' 
                          : getButtonBg(letterStatuses[key])
                      } ${key === 'ENTER' ? 'flex-[1.4]' : ''} ${key === 'BACK' ? 'flex-[1.4]' : 'flex-1'}`}
                    >
                      {key}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Legend / Color Overview */}
            <div className="mt-4 w-full bg-slate-950/45 border border-slate-800 p-3 rounded-xl text-[10px] space-y-1.5 leading-relaxed text-slate-400 text-left">
              <div className="font-bold text-[9px] uppercase tracking-wider text-slate-500 pb-1 border-b border-slate-800 mb-1.5">Color Rules Legend:</div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
                <span><strong className="text-emerald-400">Green:</strong> Letter is correct and in the correct spot.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 shrink-0" />
                <span><strong className="text-yellow-400">Yellow:</strong> Letter is in the word but in a wrong spot.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-700 shrink-0" />
                <span><strong className="text-slate-300">Slate:</strong> Letter is incorrect and not in the word.</span>
              </div>
            </div>

            {/* Tech vocabulary helper info */}
            <div className="mt-4 flex items-start gap-2 text-[9px] text-slate-500 bg-slate-900/10 border border-slate-800 p-2.5 rounded-xl text-left w-full">
              <HelpCircle size={12} className="text-slate-500 shrink-0 mt-0.5" />
              <span>Vocabulary includes core coding terms like <strong>STACK</strong>, <strong>ASYNC</strong>, <strong>YIELD</strong>, and <strong>REACT</strong>.</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

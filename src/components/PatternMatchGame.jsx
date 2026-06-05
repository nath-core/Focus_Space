import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { HelpCircle, RefreshCw, Trophy, Brain } from 'lucide-react';

export default function PatternMatchGame() {
  const { registerCodeleWin, registerCodeleLoss } = useApp();

  const [currentLevel, setCurrentLevel] = useState(1); // 1 = 5 tiles, 2 = 6 tiles, 3 = 7 tiles
  const [targetPattern, setTargetPattern] = useState([]); // Array of indexes
  const [userSelection, setUserSelection] = useState([]); // Array of indexes
  const [gameState, setGameState] = useState('idle'); // 'idle' | 'flashing' | 'playing' | 'level_complete' | 'won' | 'lost'

  // Start the flashing pattern for the current level
  const startLevelPattern = () => {
    setUserSelection([]);
    setGameState('flashing');

    const tilesCount = 4 + currentLevel; // Level 1 = 5, Level 2 = 6, Level 3 = 7
    const newPattern = [];
    
    while (newPattern.length < tilesCount) {
      const randomIdx = Math.floor(Math.random() * 16);
      if (!newPattern.includes(randomIdx)) {
        newPattern.push(randomIdx);
      }
    }

    setTargetPattern(newPattern);

    // Hide pattern after 1.2 seconds
    setTimeout(() => {
      setGameState('playing');
    }, 1200);
  };

  const resetGame = () => {
    setCurrentLevel(1);
    setTargetPattern([]);
    setUserSelection([]);
    setGameState('idle');
  };

  const handleTileClick = (idx) => {
    if (gameState !== 'playing') return;

    // Check if correct
    const isCorrect = targetPattern.includes(idx);

    if (isCorrect) {
      if (userSelection.includes(idx)) return; // Avoid double click

      const nextSelection = [...userSelection, idx];
      setUserSelection(nextSelection);

      // Verify if all correct tiles have been selected
      if (nextSelection.length === targetPattern.length) {
        if (currentLevel >= 3) {
          setGameState('won');
          registerCodeleWin(3); // Level 3 is the ultimate win!
        } else {
          setGameState('level_complete');
        }
      }
    } else {
      // Wrong click: immediately fail round
      setGameState('lost');
      registerCodeleLoss();
    }
  };

  const handleNextLevel = () => {
    setCurrentLevel(prev => prev + 1);
    setGameState('idle');
  };

  return (
    <div className="flex flex-col items-center justify-center w-full min-h-full px-6 py-4 relative select-none overflow-y-auto">
      <div className="w-full max-w-sm z-10 flex flex-col items-center">
        
        {/* Header Title */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <h2 className="text-2xl font-bold tracking-tight text-white glow-primary animate-pop">
              PatternMatch
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-primary/10 border border-primary/30 text-primary">
              Memory Matrix
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Replicate the flashed tiles. Reach level 3 to win.
          </p>
        </div>

        {/* Dashboard Level Progress */}
        <div className="w-full bg-slate-900/40 border border-slate-800 p-3 rounded-2xl flex items-center justify-between mb-4 backdrop-blur-md">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-amber-400 animate-pulse" />
            <div>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-0.5">Difficulty</span>
              <span className="text-xs font-bold text-white">Level {currentLevel}/3 ({4 + currentLevel} Tiles)</span>
            </div>
          </div>
          
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-0.5">Status</span>
            <span className="text-xs font-bold uppercase tracking-wider text-primary glow-primary font-mono">
              {gameState === 'idle' && 'Ready'}
              {gameState === 'flashing' && 'Memorize!'}
              {gameState === 'playing' && 'Replicate'}
              {gameState === 'level_complete' && 'Cleared'}
              {gameState === 'won' && 'Won!'}
              {gameState === 'lost' && 'Failed'}
            </span>
          </div>
        </div>

        {/* 4x4 Grid Matrix */}
        <div className="grid grid-cols-4 gap-2 bg-slate-950/60 p-3 rounded-2xl border border-slate-800 shadow-xl mb-4">
          {Array(16).fill(0).map((_, idx) => {
            const isFlashed = gameState === 'flashing' && targetPattern.includes(idx);
            const isSelected = userSelection.includes(idx);
            const isTarget = targetPattern.includes(idx);
            
            let tileBg = 'bg-slate-900/40 border-slate-800/80 hover:border-slate-700/60 hover:bg-slate-900/60';
            
            if (isFlashed) {
              tileBg = 'bg-primary border-primary scale-102 shadow-lg shadow-primary-shadow/35 animate-pop';
            } else if (isSelected) {
              tileBg = 'bg-primary/20 border-primary/50 text-primary scale-102 shadow animate-pop';
            } else if (gameState === 'lost' && isTarget) {
              // Highlight the missed tiles on loss
              tileBg = 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400 opacity-80';
            } else if (gameState === 'lost' && !isTarget) {
              tileBg = 'bg-slate-900/10 border-slate-800 text-slate-700 opacity-40';
            }

            return (
              <div
                key={idx}
                onClick={() => handleTileClick(idx)}
                className={`w-11 h-11 xs:w-12 xs:h-12 md:w-14 md:h-14 rounded-xl border flex items-center justify-center transition-all duration-300 cursor-pointer ${tileBg}`}
              />
            );
          })}
        </div>

        {/* Action Controls */}
        <div className="w-full flex justify-center mb-4">
          {gameState === 'idle' && (
            <button
              onClick={startLevelPattern}
              className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-lg shadow-primary-shadow/20 transition-all active:scale-95 cursor-pointer flex items-center gap-2 animate-bounce"
            >
              <Brain size={14} />
              Start Level {currentLevel}
            </button>
          )}

          {gameState === 'level_complete' && (
            <button
              onClick={handleNextLevel}
              className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold shadow-lg shadow-primary-shadow/20 transition-all active:scale-95 cursor-pointer flex items-center gap-2 animate-bounce"
            >
              <Trophy size={14} />
              Proceed to Level {currentLevel + 1}
            </button>
          )}

          {gameState === 'won' && (
            <div className="w-full glass-panel border border-slate-800 rounded-2xl p-5 text-center animate-pop">
              <h3 className="text-emerald-400 font-bold text-base glow-emerald mb-1">
                🎉 Matrix Solved!
              </h3>
              <p className="text-xs text-slate-300">
                You cleared all 3 matrix levels with flying colors!
              </p>
              <button
                onClick={resetGame}
                className="mt-4 flex items-center justify-center gap-2 mx-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white transition-all shadow-lg shadow-primary-shadow/20 cursor-pointer active:scale-95"
              >
                <RefreshCw size={14} />
                Re-Compile (Restart Level 1)
              </button>
            </div>
          )}

          {gameState === 'lost' && (
            <div className="w-full glass-panel border border-slate-800 rounded-2xl p-5 text-center animate-pop">
              <h3 className="text-rose-500 font-bold text-base glow-rose mb-1">
                ❌ Pattern Mismatched
              </h3>
              <p className="text-xs text-slate-400">
                You clicked an incorrect tile. Missed tiles are outlined in green.
              </p>
              <button
                onClick={resetGame}
                className="mt-4 flex items-center justify-center gap-2 mx-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white transition-all shadow-lg shadow-primary-shadow/20 cursor-pointer active:scale-95"
              >
                <RefreshCw size={14} />
                Try Again (Restart Level 1)
              </button>
            </div>
          )}
        </div>

        {/* Helper Clue */}
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
          <HelpCircle size={12} className="text-slate-500" />
          <span>Flashed pattern will disappear after 1.2s. Replicate it exactly.</span>
        </div>
      </div>
    </div>
  );
}

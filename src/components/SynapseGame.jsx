import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { HelpCircle, RefreshCw, Star, ArrowRight } from 'lucide-react';

export default function SynapseGame() {
  const { registerCodeleWin, registerCodeleLoss } = useApp();

  const [grid, setGrid] = useState([]);
  const [targetSum, setTargetSum] = useState(0);
  const [selectedPath, setSelectedPath] = useState([]); // Array of { r, c }
  const [isDragging, setIsDragging] = useState(false);
  const [attemptsUsed, setAttemptsUsed] = useState(0);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing' | 'won' | 'lost'

  // Generate a random 4x4 grid populated with digits 1-9
  const generateNewPuzzle = () => {
    const newGrid = [];
    for (let r = 0; r < 4; r++) {
      const row = [];
      for (let c = 0; c < 4; c++) {
        row.push(Math.floor(Math.random() * 9) + 1); // Random digit 1-9
      }
      newGrid.push(row);
    }
    
    // Choose a target sum between 12 and 28
    const randomTarget = Math.floor(Math.random() * 17) + 12;

    setGrid(newGrid);
    setTargetSum(randomTarget);
    setSelectedPath([]);
    setIsDragging(false);
    setAttemptsUsed(0);
    setGameStatus('playing');
  };

  useEffect(() => {
    generateNewPuzzle();
  }, []);

  const handleCellMouseDown = (rIdx, cIdx) => {
    if (gameStatus !== 'playing') return;
    setIsDragging(true);
    setSelectedPath([{ r: rIdx, c: cIdx }]);
  };

  const handleCellMouseEnter = (rIdx, cIdx) => {
    if (!isDragging || gameStatus !== 'playing') return;

    // Check if cell is already in the selected path
    const pathIndex = selectedPath.findIndex(cell => cell.r === rIdx && cell.c === cIdx);
    if (pathIndex !== -1) {
      // Backtrack path to this cell
      setSelectedPath(prev => prev.slice(0, pathIndex + 1));
      return;
    }

    // Verify adjacency to the last cell in path (horizontal or vertical only)
    const lastCell = selectedPath[selectedPath.length - 1];
    const rowDiff = Math.abs(lastCell.r - rIdx);
    const colDiff = Math.abs(lastCell.c - cIdx);
    const isAdjacent = (rowDiff === 1 && colDiff === 0) || (rowDiff === 0 && colDiff === 1);

    if (isAdjacent) {
      setSelectedPath(prev => [...prev, { r: rIdx, c: cIdx }]);
    }
  };

  const handleMouseUp = () => {
    if (!isDragging || gameStatus !== 'playing') return;
    setIsDragging(false);

    // Calculate sum of selected path
    const currentSum = selectedPath.reduce((sum, cell) => sum + grid[cell.r][cell.c], 0);

    if (currentSum === targetSum) {
      setGameStatus('won');
      registerCodeleWin(attemptsUsed + 1);
    } else {
      const nextAttempts = attemptsUsed + 1;
      setAttemptsUsed(nextAttempts);

      if (nextAttempts >= 3) {
        setGameStatus('lost');
        registerCodeleLoss();
      } else {
        // Reset path, keep playing
        setSelectedPath([]);
      }
    }
  };

  // Check if a specific cell is currently selected in the path
  const isCellSelected = (r, c) => {
    return selectedPath.some(cell => cell.r === r && cell.c === c);
  };

  const currentPathSum = selectedPath.reduce((sum, cell) => sum + (grid[cell.r]?.[cell.c] || 0), 0);

  return (
    <div 
      className="flex flex-col items-center justify-center w-full min-h-full px-6 py-4 relative select-none overflow-y-auto"
      onMouseUp={handleMouseUp}
    >
      <div className="w-full max-w-sm z-10 flex flex-col items-center">
        
        {/* Header Title */}
        <div className="text-center mb-4">
          <div className="flex items-center justify-center gap-2 mb-1">
            <h2 className="text-2xl font-bold tracking-tight text-white glow-primary animate-pop">
              Synapse
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-primary/10 border border-primary/30 text-primary">
              Number Path
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Drag a continuous path to sum up exactly to the target.
          </p>
        </div>

        {/* Target Board */}
        <div className="w-full bg-slate-900/40 border border-slate-800 p-3 rounded-2xl flex items-center justify-between mb-4 backdrop-blur-md">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-0.5">Target Sum</span>
            <span className="text-2xl font-bold text-primary glow-primary font-mono">{targetSum}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mb-0.5">Attempts</span>
            <span className="text-sm font-semibold text-white font-mono">{attemptsUsed}/3</span>
          </div>
        </div>

        {/* 4x4 Path Selection Grid */}
        <div 
          className="grid grid-cols-4 gap-2 bg-slate-950/60 p-3 rounded-2xl border border-slate-800 shadow-xl mb-4 touch-none"
          onMouseLeave={() => setIsDragging(false)}
        >
          {grid.map((row, rIdx) => 
            row.map((val, cIdx) => {
              const selected = isCellSelected(rIdx, cIdx);
              const isLast = selectedPath[selectedPath.length - 1]?.r === rIdx && selectedPath[selectedPath.length - 1]?.c === cIdx;
              
              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  onMouseDown={() => handleCellMouseDown(rIdx, cIdx)}
                  onMouseEnter={() => handleCellMouseEnter(rIdx, cIdx)}
                  onTouchStart={() => handleCellMouseDown(rIdx, cIdx)}
                  onTouchMove={(e) => {
                    // Touch drag adapter for mobile
                    const touch = e.touches[0];
                    const element = document.elementFromPoint(touch.clientX, touch.clientY);
                    if (element && element.dataset.row !== undefined) {
                      const r = parseInt(element.dataset.row);
                      const c = parseInt(element.dataset.col);
                      handleCellMouseEnter(r, c);
                    }
                  }}
                  data-row={rIdx}
                  data-col={cIdx}
                  className={`w-11 h-11 xs:w-12 xs:h-12 md:w-14 md:h-14 rounded-xl border flex items-center justify-center text-base md:text-lg font-mono font-bold transition-all duration-300 cursor-pointer ${
                    selected
                      ? isLast
                        ? 'bg-primary border-primary text-slate-950 scale-102 shadow-lg shadow-primary-shadow/40 animate-pop'
                        : 'bg-primary/20 border-primary/50 text-primary'
                      : 'bg-slate-900/40 border-slate-800/80 text-slate-300 hover:border-slate-700 hover:bg-slate-900/60'
                  }`}
                >
                  {val}
                </div>
              );
            })
          )}
        </div>

        {/* Sum Indicator */}
        <div className="w-full flex items-center justify-between px-3 text-xs mb-4">
          <span className="text-slate-500 font-bold uppercase tracking-wider">Current Sum:</span>
          <span className={`font-mono font-bold text-sm ${currentPathSum === targetSum ? 'text-emerald-400 glow-emerald' : currentPathSum > targetSum ? 'text-rose-400 glow-rose' : 'text-slate-300'}`}>
            {currentPathSum}
          </span>
        </div>

        {/* Status Windows */}
        {gameStatus !== 'playing' && (
          <div className="w-full glass-panel border border-slate-800 rounded-2xl p-5 text-center mb-4 animate-pop">
            {gameStatus === 'won' ? (
              <div>
                <h3 className="text-emerald-400 font-bold text-base glow-emerald mb-1.5">
                  🎉 Synapse Synchronized!
                </h3>
                <p className="text-xs text-slate-300 mb-4">
                  You successfully cleared target sum <span className="font-mono font-bold text-emerald-400">{targetSum}</span>!
                </p>
                <button
                  onClick={generateNewPuzzle}
                  className="flex items-center justify-center gap-2 mx-auto px-6 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-lg shadow-emerald-600/20 cursor-pointer active:scale-95"
                >
                  Next Puzzle →
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-rose-500 font-bold text-base glow-rose mb-1.5">
                  ❌ Attempt Limit Exceeded
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  Target sum was not met. Re-Compile and try again!
                </p>
                <button
                  onClick={generateNewPuzzle}
                  className="flex items-center justify-center gap-2 mx-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white transition-all shadow-lg shadow-primary-shadow/20 cursor-pointer active:scale-95"
                >
                  <RefreshCw size={14} />
                  Re-Compile (Try Again)
                </button>
              </div>
            )}
          </div>
        )}

        {/* Helper Tip */}
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-2">
          <HelpCircle size={12} className="text-slate-500" />
          <span>Click and drag a line through adjacent numbers to add them up.</span>
        </div>
      </div>
    </div>
  );
}

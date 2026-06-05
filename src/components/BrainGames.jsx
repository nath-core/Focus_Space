import React, { useState } from 'react';
import CodeleGame from './CodeleGame';
import SynapseGame from './SynapseGame';
import PatternMatchGame from './PatternMatchGame';
import SyntaxErrorGame from './SyntaxErrorGame';
import { Terminal, Hash, Brain, Bug } from 'lucide-react';

export default function BrainGames() {
  const [activeGame, setActiveGame] = useState('codele'); // 'codele' | 'synapse' | 'pattern' | 'syntax'

  const games = [
    { id: 'codele', name: 'Codele (Word Grid)', icon: Terminal, component: CodeleGame },
    { id: 'synapse', name: 'Synapse (Number Path)', icon: Hash, component: SynapseGame },
    { id: 'pattern', name: 'PatternMatch (Memory)', icon: Brain, component: PatternMatchGame },
    { id: 'syntax', name: 'SyntaxError (Spot Bug)', icon: Bug, component: SyntaxErrorGame },
  ];

  const ActiveComponent = games.find(g => g.id === activeGame)?.component || CodeleGame;

  return (
    <div className="flex flex-col items-center h-full w-full relative">
      {/* Game Selector Tabs */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm mt-4 z-20 max-w-[95%] overflow-x-auto scrollbar-none">
        {games.map(game => {
          const Icon = game.icon;
          const isActive = activeGame === game.id;
          return (
            <button
              key={game.id}
              onClick={() => setActiveGame(game.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium tracking-wide transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary-shadow/20 font-semibold scale-102' 
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
              }`}
            >
              <Icon size={13} className={isActive ? 'text-white' : 'text-slate-400'} />
              {game.name}
            </button>
          );
        })}
      </div>

      {/* Central Canvas for Active Game */}
      <div className="flex-1 w-full overflow-y-auto scrollbar-thin">
        <ActiveComponent />
      </div>
    </div>
  );
}

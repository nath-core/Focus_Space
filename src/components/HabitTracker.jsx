import React, { useState } from 'react';
import { useApp, BADGES } from '../context/AppContext';
import { Check, Plus, Trash2, Trophy, Flame, Target, Star, Calendar } from 'lucide-react';

export default function HabitTracker() {
  const { 
    habits, 
    toggleHabit, 
    addHabit, 
    deleteHabit, 
    unlockedBadges, 
    stats 
  } = useApp();

  const [newHabitText, setNewHabitText] = useState('');

  const handleAddHabitSubmit = (e) => {
    e.preventDefault();
    if (!newHabitText.trim()) return;
    addHabit(newHabitText);
    setNewHabitText('');
  };

  // Calculate stats progress for badges
  const getBadgeProgress = (badgeId) => {
    if (unlockedBadges.includes(badgeId)) return 100;
    
    // Custom logic for badges
    if (badgeId === 'first-win') {
      return stats.wins >= 1 ? 100 : 0;
    }
    if (badgeId === 'focus-champion') {
      // 3-win streak
      return Math.min(Math.round((stats.streak / 3) * 100), 100);
    }
    if (badgeId === 'habit-hero') {
      const allDone = habits.length > 0 && habits.every(h => h.completed);
      return allDone ? 100 : 0;
    }
    
    return 0; // for other manual trigger badges
  };

  return (
    <div className="flex flex-col md:flex-row items-stretch justify-center flex-1 h-full px-6 py-8 gap-8 overflow-y-auto max-h-[85vh] relative">
      <div className="absolute inset-0 bg-radial-glow pointer-events-none z-0" />

      {/* LEFT COLUMN: Habit Checklist */}
      <div className="w-full md:w-1/2 glass-panel border border-slate-800/80 rounded-2xl p-6 z-10 flex flex-col">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
            <Calendar size={18} />
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white glow-primary">
              Daily Focus Habits
            </h2>
            <p className="text-[11px] text-slate-400">
              Cross off tasks. Clear all to earn the Habit Hero badge.
            </p>
          </div>
        </div>

        {/* Add custom habit form */}
        <form onSubmit={handleAddHabitSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            value={newHabitText}
            onChange={(e) => setNewHabitText(e.target.value)}
            placeholder="Add custom daily habit..."
            className="flex-1 px-4 py-2 text-sm rounded-xl bg-slate-950/60 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <button
            type="submit"
            className="flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 transition-all active:scale-95 cursor-pointer"
          >
            <Plus size={18} />
          </button>
        </form>

        {/* Habit List */}
        <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 max-h-[40vh] md:max-h-[50vh]">
          {habits.length === 0 ? (
            <p className="text-center text-xs text-slate-500 py-8">
              No habits set. Add one above!
            </p>
          ) : (
            habits.map((habit) => (
              <div
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className={`flex items-center justify-between p-3.5 rounded-xl border transition-all cursor-pointer select-none group ${
                  habit.completed
                    ? 'bg-emerald-950/15 border-emerald-500/35 text-slate-400 line-through'
                    : 'bg-slate-900/30 border-slate-800 hover:border-slate-700/60 text-slate-200'
                }`}
              >
                <div className="flex items-center gap-3">
                  {/* Custom Checkbox */}
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition-all ${
                    habit.completed
                      ? 'bg-emerald-500 border-emerald-400 text-slate-950'
                      : 'border-slate-700 group-hover:border-slate-500 bg-slate-950'
                  }`}>
                    {habit.completed && <Check size={12} strokeWidth={3} />}
                  </div>
                  <span className="text-xs font-medium tracking-wide">
                    {habit.text}
                  </span>
                </div>

                {/* Delete button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteHabit(habit.id);
                  }}
                  className="p-1 rounded text-slate-600 hover:text-rose-400 hover:bg-rose-500/10 opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  title="Remove habit"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RIGHT COLUMN: Achievements Shelf & Stats */}
      <div className="w-full md:w-1/2 glass-panel border border-slate-800/80 rounded-2xl p-6 z-10 flex flex-col justify-between">
        
        <div>
          {/* Developer Statistics Widget (Moved to Top) */}
          <div className="mb-6">
            <div className="flex items-center gap-1.5 mb-3">
              <Star size={12} className="text-indigo-400" />
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
                Terminal Statistics
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-slate-950/40 border border-slate-800/40 rounded-xl p-3 text-center">
              <div>
                <span className="block text-sm font-semibold text-white font-mono">{stats.wins}</span>
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wide">Puzzles Won</span>
              </div>
              
              <div className="border-x border-slate-800/40">
                <span className="flex items-center justify-center gap-1 text-sm font-semibold text-amber-400 font-mono">
                  <Flame size={13} className="fill-amber-400/20" />
                  {stats.streak}
                </span>
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wide">Streak</span>
              </div>
              
              <div>
                <span className="block text-sm font-semibold text-slate-300 font-mono">{stats.highestStreak}</span>
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wide">Best Streak</span>
              </div>
            </div>
          </div>

          {/* Achievements header */}
          <div className="flex items-center gap-3 mb-5 border-t border-slate-800/40 pt-5">
            <div className="p-2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-lg">
              <Trophy size={18} />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white glow-primary">
                Achievements Shelf
              </h2>
              <p className="text-[11px] text-slate-400">
                Custom developer badges unlocked through focus milestones.
              </p>
            </div>
          </div>

          {/* Badges Shelf Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[35vh] md:max-h-[36vh] overflow-y-auto pr-1">
            {Object.values(BADGES).map((badge) => {
              const isUnlocked = unlockedBadges.includes(badge.id);
              const progress = getBadgeProgress(badge.id);
              
              return (
                <div
                  key={badge.id}
                  className={`p-3 rounded-xl border relative flex flex-col justify-between transition-all duration-300 ${
                    isUnlocked
                      ? 'bg-slate-900/70 border-indigo-500/40 badge-unlock-glow shadow-md shadow-indigo-500/5'
                      : 'bg-slate-900/20 border-slate-800/60 opacity-50 filter grayscale'
                  }`}
                  style={{
                    boxShadow: isUnlocked ? '0 0 15px rgba(99, 102, 241, 0.1)' : 'none'
                  }}
                >
                  {/* Badge Info */}
                  <div className="flex gap-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${badge.color} text-xl flex items-center justify-center flex-shrink-0 shadow`}>
                      {badge.icon}
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">
                        {badge.title}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed">
                        {badge.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar (Show only if locked or partial progress) */}
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-[8px] text-slate-500 font-semibold uppercase tracking-wider mb-1">
                      <span>Status</span>
                      <span className="font-mono">
                        {isUnlocked ? 'Unlocked' : `${progress}%`}
                      </span>
                    </div>
                    <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
                      <div
                        className={`h-full bg-gradient-to-r ${badge.color} transition-all duration-500`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
}

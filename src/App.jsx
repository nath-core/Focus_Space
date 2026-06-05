import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import FocusEngine from './components/FocusEngine';
import AudioMixer from './components/AudioMixer';
import BrainGames from './components/BrainGames';
import HabitTracker from './components/HabitTracker';
import NewsSpace from './components/NewsSpace';
import CelebrationCanvas from './components/CelebrationCanvas';
import AchievementToast from './components/AchievementToast';
import { Clock, Volume2, Gamepad2, CheckSquare, Newspaper } from 'lucide-react';

function AppContent() {
  const { activeView, setActiveView, isFullscreen, themeId, selectTheme } = useApp();

  const themes = [
    { id: 'violet', name: 'Violet', class: 'bg-violet-500 shadow-violet-500/25' },
    { id: 'indigo', name: 'Indigo', class: 'bg-indigo-500 shadow-indigo-500/25' },
    { id: 'blue', name: 'Blue', class: 'bg-blue-500 shadow-blue-500/25' },
    { id: 'green', name: 'Green', class: 'bg-green-500 shadow-green-500/25' },
    { id: 'yellow', name: 'Yellow', class: 'bg-yellow-500 shadow-yellow-500/25' },
    { id: 'orange', name: 'Orange', class: 'bg-orange-500 shadow-orange-500/25' },
    { id: 'red', name: 'Red', class: 'bg-red-500 shadow-red-500/25' },
    { id: 'black', name: 'Stealth Black', class: 'bg-slate-950 border border-slate-800 shadow-slate-950/50' },
    { id: 'rainbow', name: 'VIBGYOR Rainbow', class: 'bg-gradient-to-tr from-red-500 via-green-500 to-violet-500 shadow-pink-500/25' }
  ];

  // Navigation tabs mapping
  const tabs = [
    { id: 'focus', label: 'Focus Space', icon: Clock },
    { id: 'audio', label: 'Audio Mixer', icon: Volume2 },
    { id: 'games', label: 'Brain Games', icon: Gamepad2 },
    { id: 'habits', label: 'Habits & Achievements', icon: CheckSquare },
    { id: 'news', label: 'News', icon: Newspaper },
  ];

  return (
    <div className="h-screen w-screen bg-slate-950 text-slate-100 overflow-hidden relative flex flex-col font-sans">
      {/* Decorative Neon Background Blurs (Only visible in normal mode for premium aesthetic) */}
      {!isFullscreen && (
        <>
          <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/10 blur-[120px] pointer-events-none animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-900/10 blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '2s' }} />
        </>
      )}

      {/* Global Overlays */}
      <CelebrationCanvas />
      <AchievementToast />

      {/* System Header (Hides in fullscreen focus) */}
      {!isFullscreen && (
        <header className="w-full px-8 py-5 border-b border-slate-900/60 flex items-center justify-between z-10 glass-panel bg-slate-950/20 backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            {/* Glowing System Icon */}
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </div>
            <h1 className="text-lg font-bold tracking-wider uppercase text-white glow-primary">
              FocusSpace
            </h1>
          </div>
          
          {/* Theme Selector & Active Indicator */}
          <div className="flex items-center gap-5">
            {/* Theme Selector */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/40 border border-slate-800/80">
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mr-1 hidden xs:inline">
                Theme:
              </span>
              <div className="flex gap-1.5">
                {themes.map(t => (
                  <button
                    key={t.id}
                    onClick={() => selectTheme(t.id)}
                    title={t.name}
                    className={`w-5 h-5 rounded-full ${t.class} shadow-md transition-all duration-300 transform cursor-pointer hover:scale-115 active:scale-90 relative ${
                      themeId === t.id 
                        ? 'ring-1.5 ring-offset-2 ring-offset-slate-950 ring-white scale-110' 
                        : 'opacity-70 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/50 border border-slate-800/80 text-[10px] uppercase font-bold tracking-widest text-slate-400 font-mono">
              <span className="text-slate-600">Active Node:</span>
              <span className="text-primary glow-primary font-bold">
                {activeView === 'focus' && 'Timer.Engine'}
                {activeView === 'audio' && 'Ambient.Synth'}
                {activeView === 'games' && 'Cognitive.BrainGames'}
                {activeView === 'habits' && 'Metrics.Tracker'}
                {activeView === 'news' && 'Student.News'}
              </span>
            </div>
          </div>
        </header>
      )}

      {/* Main Canvas View Panel */}
      <main className="flex-1 overflow-hidden relative z-10">
        {activeView === 'focus' && <FocusEngine />}
        {activeView === 'audio' && <AudioMixer />}
        {activeView === 'games' && <BrainGames />}
        {activeView === 'habits' && <HabitTracker />}
        {activeView === 'news' && <NewsSpace />}
      </main>

      {/* Glassmorphic Navigation Dock */}
      <nav 
        className={`w-full py-4 flex justify-center z-40 border-t border-slate-900/60 bg-slate-950/20 backdrop-blur-sm transition-all duration-500 ${
          isFullscreen ? 'h-0 py-0 border-t-0 overflow-hidden opacity-0 pointer-events-none' : 'h-auto opacity-100'
        }`}
      >
        <div className="glass-dock flex items-center gap-2 px-3.5 py-3 rounded-2xl shadow-2xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeView === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer group relative ${
                  isActive 
                    ? 'bg-primary/95 text-white shadow-lg shadow-primary-shadow/20' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                }`}
                title={tab.label}
              >
                <Icon size={16} className={`transition-transform duration-300 group-hover:scale-105 ${isActive ? 'stroke-[2.5px]' : 'stroke-[1.8px]'}`} />
                <span className="hidden sm:inline font-sans">{tab.label}</span>
                
                {/* Active Indicator Underline (for Mobile/Compact view) */}
                {isActive && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 rounded-full bg-white/70 sm:hidden animate-pulse" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

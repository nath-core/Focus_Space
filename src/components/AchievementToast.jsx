import React from 'react';
import { useApp } from '../context/AppContext';

export default function AchievementToast() {
  const { activeToast, setActiveToast } = useApp();

  if (!activeToast) return null;

  const { title, message, badge } = activeToast;

  return (
    <div 
      className="fixed top-6 right-6 z-50 flex items-center gap-4 max-w-sm p-4 rounded-xl border border-emerald-500/30 glass-panel shadow-2xl animate-pop pointer-events-auto"
      style={{
        boxShadow: '0 0 20px rgba(16, 185, 129, 0.15)'
      }}
    >
      {/* Icon Badge */}
      <div className={`flex items-center justify-center w-12 h-12 rounded-lg bg-gradient-to-br ${badge.color} text-2xl shadow-md flex-shrink-0 animate-bounce`}>
        {badge.icon}
      </div>
      
      {/* Information */}
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-emerald-400 uppercase tracking-wider glow-emerald">
          {title}
        </h4>
        <p className="text-white font-medium truncate mt-0.5">
          {badge.title}
        </p>
        <p className="text-xs text-slate-400 line-clamp-2 mt-0.5 leading-relaxed">
          {badge.description}
        </p>
      </div>

      {/* Dismiss Button */}
      <button 
        onClick={() => setActiveToast(null)}
        className="text-slate-400 hover:text-white transition-colors p-1"
        aria-label="Close notification"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}

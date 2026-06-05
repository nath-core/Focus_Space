import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

// Available Achievements (Badges)
export const BADGES = {
  'first-win': {
    id: 'first-win',
    title: 'First Compile',
    description: 'Solve your first Codele puzzle.',
    icon: '🚀',
    color: 'from-blue-500 to-cyan-500',
    progressMax: 1,
  },
  'syntax-master': {
    id: 'syntax-master',
    title: 'Syntax Master',
    description: 'Solve Codele in 1 or 2 attempts.',
    icon: '⚡',
    color: 'from-amber-500 to-yellow-500',
    progressMax: 1,
  },
  'focus-champion': {
    id: 'focus-champion',
    title: 'Focus Champion',
    description: 'Achieve a 3-win streak in Codele.',
    icon: '🏆',
    color: 'from-indigo-500 to-purple-500',
    progressMax: 3,
  },
  'audio-alchemist': {
    id: 'audio-alchemist',
    title: 'Audio Alchemist',
    description: 'Layer at least 2 ambient sounds together.',
    icon: '🎵',
    color: 'from-pink-500 to-rose-500',
    progressMax: 1,
  },
  'habit-hero': {
    id: 'habit-hero',
    title: 'Habit Hero',
    description: 'Check off all daily habits.',
    icon: '🔥',
    color: 'from-emerald-500 to-teal-500',
    progressMax: 1,
  }
};

const DEFAULT_HABITS = [
  { id: 1, text: 'Complete a 25-minute Focus block', completed: false },
  { id: 2, text: 'Solve the Codele brain game', completed: false },
  { id: 3, text: 'Drink 2 Litres of water', completed: false },
  { id: 4, text: 'No social media browsing', completed: false }
];

export const AppProvider = ({ children }) => {
  const [activeView, setActiveView] = useState('focus');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [themeId, setThemeId] = useState(() => {
    return localStorage.getItem('focusspace_theme') || 'indigo';
  });

  useEffect(() => {
    // Sync class to body element
    document.body.className = document.body.className.replace(/\btheme-\S+/g, '').trim();
    document.body.classList.add(`theme-${themeId}`);
    localStorage.setItem('focusspace_theme', themeId);
  }, [themeId]);

  const selectTheme = (id) => {
    if (id === 'rainbow') {
      const colors = [];
      const numColors = 3 + Math.floor(Math.random() * 3); // 3 to 5 random colors
      for (let i = 0; i < numColors; i++) {
        const hue = Math.floor(Math.random() * 360);
        colors.push(`hsl(${hue}, 85%, 60%)`);
      }
      const gradientStr = `linear-gradient(to right, ${colors.join(', ')})`;
      
      const root = document.documentElement;
      root.style.setProperty('--rainbow-gradient', gradientStr);
      root.style.setProperty('--primary', colors[0]);
      
      // Select another random color for hover
      const hoverHue = (Math.floor(Math.random() * 90) + 180) % 360;
      root.style.setProperty('--primary-hover', `hsl(${hoverHue}, 85%, 50%)`);
      root.style.setProperty('--primary-glow', `rgba(236, 72, 153, 0.45)`);
      root.style.setProperty('--primary-shadow', `rgba(236, 72, 153, 0.25)`);
      root.style.setProperty('--radial-glow', `radial-gradient(circle at 50% 50%, ${colors[0]} 0%, transparent 60%)`);
    } else {
      // Clear inline variables
      const root = document.documentElement;
      root.style.removeProperty('--rainbow-gradient');
      root.style.removeProperty('--primary');
      root.style.removeProperty('--primary-hover');
      root.style.removeProperty('--primary-glow');
      root.style.removeProperty('--primary-shadow');
      root.style.removeProperty('--radial-glow');
    }
    setThemeId(id);
  };

  // Run on mount to initialize if previously set to rainbow
  useEffect(() => {
    if (themeId === 'rainbow') {
      selectTheme('rainbow');
    }
  }, []);
  
  // Persistence state
  const [stats, setStats] = useState(() => {
    const saved = localStorage.getItem('focusspace_stats');
    return saved ? JSON.parse(saved) : { wins: 0, streak: 0, highestStreak: 0, totalGames: 0 };
  });

  const [unlockedBadges, setUnlockedBadges] = useState(() => {
    const saved = localStorage.getItem('focusspace_badges');
    return saved ? JSON.parse(saved) : [];
  });

  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('focusspace_habits');
    // Check if it's a new day to reset habits
    const savedDate = localStorage.getItem('focusspace_habits_date');
    const today = new Date().toDateString();
    
    if (savedDate !== today) {
      localStorage.setItem('focusspace_habits_date', today);
      return DEFAULT_HABITS;
    }
    return saved ? JSON.parse(saved) : DEFAULT_HABITS;
  });

  // Confetti trigger
  const [celebrationActive, setCelebrationActive] = useState(false);
  // Toast notifications for badge unlock
  const [activeToast, setActiveToast] = useState(null);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('focusspace_stats', JSON.stringify(stats));
  }, [stats]);

  useEffect(() => {
    localStorage.setItem('focusspace_badges', JSON.stringify(unlockedBadges));
  }, [unlockedBadges]);

  useEffect(() => {
    localStorage.setItem('focusspace_habits', JSON.stringify(habits));
    // Verify if all habits are completed
    const allDone = habits.length > 0 && habits.every(h => h.completed);
    if (allDone) {
      unlockBadge('habit-hero');
    }
  }, [habits]);

  // Method to unlock badge
  const unlockBadge = (badgeId) => {
    if (unlockedBadges.includes(badgeId)) return;
    
    setUnlockedBadges(prev => [...prev, badgeId]);
    const badge = BADGES[badgeId];
    if (badge) {
      setActiveToast({
        title: 'Achievement Unlocked!',
        message: `${badge.icon} Unlocked "${badge.title}" badge`,
        badge
      });
      // Auto dismiss toast after 5s
      setTimeout(() => {
        setActiveToast(null);
      }, 5000);
    }
  };

  // Method to increment stats when winning Codele
  const registerCodeleWin = (attempts) => {
    setCelebrationActive(true);
    
    setStats(prev => {
      const newWins = prev.wins + 1;
      const newStreak = prev.streak + 1;
      const newHighest = Math.max(prev.highestStreak, newStreak);
      return {
        ...prev,
        wins: newWins,
        streak: newStreak,
        highestStreak: newHighest,
        totalGames: prev.totalGames + 1
      };
    });

    // Unlocks first win
    unlockBadge('first-win');

    // Unlocks syntax-master (solved in 1 or 2 attempts)
    if (attempts <= 2) {
      unlockBadge('syntax-master');
    }

    // Check focus-champion (3+ win streak)
    if (stats.streak + 1 >= 3) {
      unlockBadge('focus-champion');
    }
  };

  const registerCodeleLoss = () => {
    setStats(prev => ({
      ...prev,
      streak: 0,
      totalGames: prev.totalGames + 1
    }));
  };

  // Sound layer tracker for Audio Alchemist badge
  const trackAudioLayers = (activeTracksCount) => {
    if (activeTracksCount >= 2) {
      unlockBadge('audio-alchemist');
    }
  };

  const toggleHabit = (id) => {
    setHabits(prev => prev.map(h => h.id === id ? { ...h, completed: !h.completed } : h));
  };

  const addHabit = (text) => {
    if (!text.trim()) return;
    setHabits(prev => [...prev, { id: Date.now(), text, completed: false }]);
  };

  const deleteHabit = (id) => {
    setHabits(prev => prev.filter(h => h.id !== id));
  };

  return (
    <AppContext.Provider value={{
      activeView,
      setActiveView,
      isFullscreen,
      setIsFullscreen,
      stats,
      unlockedBadges,
      habits,
      toggleHabit,
      addHabit,
      deleteHabit,
      celebrationActive,
      setCelebrationActive,
      activeToast,
      setActiveToast,
      registerCodeleWin,
      registerCodeleLoss,
      trackAudioLayers,
      unlockBadge,
      themeId,
      selectTheme
    }}>
      {children}
    </AppContext.Provider>
  );
};

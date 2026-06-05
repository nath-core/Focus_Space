import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Play, Pause, RotateCcw, Maximize2, Minimize2, Clock, Hourglass, Timer } from 'lucide-react';

const QUOTES = [
  { text: "Learning gives creativity, creativity leads to thinking, thinking provides knowledge, and knowledge makes you great.", author: "Dr. A.P.J. Abdul Kalam" },
  { text: "In a gentle way, you can shake the world.", author: "Mahatma Gandhi" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less.", author: "Marie Curie" },
  { text: "Arise, awake, and stop not until the goal is reached.", author: "Swami Vivekananda" },
  { text: "A person who never made a mistake never tried anything new.", author: "Albert Einstein" },
  { text: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { text: "Strive not to be a success, but rather to be of value.", author: "Albert Einstein" }
];

export default function FocusEngine() {
  const { isFullscreen, setIsFullscreen, unlockBadge } = useApp();
  const [engineMode, setEngineMode] = useState('clock'); // 'clock' | 'pomodoro' | 'stopwatch'
  const containerRef = useRef(null);

  // Quotes selection
  const [quote, setQuote] = useState({ text: '', author: '' });
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[randomIndex]);
  }, []);

  // Change to a new random quote, ensuring it is different
  const changeQuote = () => {
    if (QUOTES.length <= 1) return;
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * QUOTES.length);
    } while (QUOTES[nextIndex].text === quote.text);
    setQuote(QUOTES[nextIndex]);
  };

  // Clock format selection
  const [is12Hour, setIs12Hour] = useState(() => {
    const saved = localStorage.getItem('focusspace_is12hour');
    return saved ? JSON.parse(saved) : false;
  });

  const toggleClockFormat = () => {
    setIs12Hour(prev => {
      const next = !prev;
      localStorage.setItem('focusspace_is12hour', JSON.stringify(next));
      return next;
    });
  };

  // --- Clock Mode State ---
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    if (engineMode !== 'clock') return;
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, [engineMode]);

  // --- Pomodoro Countdown State ---
  const [pomoMinutes, setPomoMinutes] = useState(25);
  const [pomoSeconds, setPomoSeconds] = useState(0);
  const [pomoActive, setPomoActive] = useState(false);
  const [pomoInitial, setPomoInitial] = useState(25 * 60); // In seconds
  const pomoTimerRef = useRef(null);

  const playSynthesizedChime = () => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const now = audioCtx.currentTime;
      
      const osc1 = audioCtx.createOscillator();
      const gain1 = audioCtx.createGain();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(523.25, now); // C5
      osc1.frequency.exponentialRampToValueAtTime(880, now + 0.15); // A5
      gain1.gain.setValueAtTime(0.25, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      osc1.connect(gain1);
      gain1.connect(audioCtx.destination);
      
      const osc2 = audioCtx.createOscillator();
      const gain2 = audioCtx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(659.25, now + 0.1); // E5
      osc2.frequency.exponentialRampToValueAtTime(1046.50, now + 0.25); // C6
      gain2.gain.setValueAtTime(0.25, now + 0.1);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 1.0);
      osc2.connect(gain2);
      gain2.connect(audioCtx.destination);
      
      osc1.start(now);
      osc1.stop(now + 0.8);
      osc2.start(now + 0.1);
      osc2.stop(now + 1.0);
    } catch (err) {
      console.warn("Chime synth failed", err);
    }
  };

  useEffect(() => {
    if (pomoActive) {
      pomoTimerRef.current = setInterval(() => {
        setPomoSeconds(prevSec => {
          if (prevSec === 0) {
            if (pomoMinutes === 0) {
              // Timer Finished
              setPomoActive(false);
              clearInterval(pomoTimerRef.current);
              playSynthesizedChime();
              
              // Increment custom statistics or achievements if wanted
              // Trigger focus-completed logic
              return 0;
            } else {
              setPomoMinutes(prevMin => prevMin - 1);
              return 59;
            }
          }
          return prevSec - 1;
        });
      }, 1000);
    } else {
      clearInterval(pomoTimerRef.current);
    }

    return () => clearInterval(pomoTimerRef.current);
  }, [pomoActive, pomoMinutes]);

  const handlePomoStartPause = () => {
    setPomoActive(!pomoActive);
  };

  const handlePomoReset = () => {
    setPomoActive(false);
    setPomoMinutes(25);
    setPomoSeconds(0);
  };

  const adjustPomoTime = (amount) => {
    if (pomoActive) return;
    setPomoMinutes(prev => {
      const next = prev + amount;
      return next > 0 && next <= 120 ? next : prev;
    });
  };

  // --- Stopwatch Mode State ---
  const [swTime, setSwTime] = useState(0); // in ms
  const [swActive, setSwActive] = useState(false);
  const swIntervalRef = useRef(null);

  useEffect(() => {
    if (swActive) {
      const startTime = Date.now() - swTime;
      swIntervalRef.current = setInterval(() => {
        setSwTime(Date.now() - startTime);
      }, 10);
    } else {
      clearInterval(swIntervalRef.current);
    }
    return () => clearInterval(swIntervalRef.current);
  }, [swActive]);

  const handleSwStartPause = () => {
    setSwActive(!swActive);
  };

  const handleSwReset = () => {
    setSwActive(false);
    setSwTime(0);
  };

  // --- Fullscreen Handling ---
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [setIsFullscreen]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  // Formatting helpers
  const pad = (num, size = 2) => String(num).padStart(size, '0');

  const getClockDigits = () => {
    let hours = time.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    if (is12Hour) {
      hours = hours % 12 || 12; // convert to 12-hour format
    }
    const hrs = pad(hours);
    const mins = pad(time.getMinutes());
    const secs = pad(time.getSeconds());
    return { hrs, mins, secs, ampm };
  };

  const getPomoDigits = () => {
    const mins = pad(pomoMinutes);
    const secs = pad(pomoSeconds);
    return { mins, secs };
  };

  const getStopwatchDigits = () => {
    const totalMs = swTime;
    const hrs = Math.floor(totalMs / 3600000);
    const mins = Math.floor((totalMs % 3600000) / 60000);
    const secs = Math.floor((totalMs % 60000) / 1000);
    const ms = Math.floor((totalMs % 1000) / 10);
    return {
      hrs: pad(hrs),
      mins: pad(mins),
      secs: pad(secs),
      ms: pad(ms)
    };
  };

  const digits = getClockDigits();
  const pomoDigits = getPomoDigits();
  const swDigits = getStopwatchDigits();

  // Flip Digit Card Component
  const DigitCard = ({ val, label }) => (
    <div className="flex flex-col items-center">
      <div className="flip-card flex items-center justify-center bg-slate-900/90 border border-slate-800 rounded-2xl w-24 h-32 md:w-36 md:h-48 relative overflow-hidden select-none">
        {/* Horizontal Card Split Line */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-slate-950/80 z-10" />
        
        {/* Massive Digit Text */}
        <span className={`font-mono text-5xl md:text-7xl font-bold tracking-tight text-indigo-400 glow-primary ${isFullscreen ? 'text-[12vw] leading-none' : ''}`}>
          {val}
        </span>
      </div>
      {!isFullscreen && (
        <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold mt-3">
          {label}
        </span>
      )}
    </div>
  );

  return (
    <div 
      ref={containerRef}
      className={`flex flex-col items-center justify-center flex-1 h-full px-6 transition-all duration-500 relative ${
        isFullscreen ? 'bg-slate-950 w-full h-screen' : ''
      }`}
    >
      {/* Background Radial Glow */}
      <div className="absolute inset-0 bg-radial-glow pointer-events-none z-0" />

      {/* Floating Mode Selector (Hidden in fullscreen) */}
      {!isFullscreen && (
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/70 border border-slate-800/80 backdrop-blur-md mb-8 z-10">
          <button
            onClick={() => setEngineMode('clock')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all ${
              engineMode === 'clock' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Clock size={14} />
            Live Clock
          </button>
          <button
            onClick={() => setEngineMode('pomodoro')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all ${
              engineMode === 'pomodoro' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Hourglass size={14} />
            Pomodoro Timer
          </button>
          <button
            onClick={() => setEngineMode('stopwatch')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-medium tracking-wide transition-all ${
              engineMode === 'stopwatch' 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Timer size={14} />
            Stopwatch
          </button>
        </div>
      )}

      {/* Primary Display Layout */}
      <div className="flex flex-col items-center justify-center w-full z-10">
        
        {/* Format Toggle for clock format */}
        {engineMode === 'clock' && !isFullscreen && (
          <div className="mb-4">
            <button
              onClick={toggleClockFormat}
              className="px-3 py-1.5 rounded-xl bg-slate-900/60 border border-slate-800 text-[10px] font-bold text-slate-400 hover:text-slate-200 transition-colors uppercase tracking-wider cursor-pointer"
            >
              Format: {is12Hour ? '12-Hour' : '24-Hour'}
            </button>
          </div>
        )}

        {/* Fullscreen Timer Layout vs Standard Layout */}
        {isFullscreen ? (
          <div className="flex items-center justify-center font-mono font-bold text-indigo-400 glow-primary select-none text-[12vw] leading-none transition-all duration-300">
            {engineMode === 'clock' && `${digits.hrs}:${digits.mins}:${digits.secs}${is12Hour ? ' ' + digits.ampm : ''}`}
            {engineMode === 'pomodoro' && `${pomoDigits.mins}:${pomoDigits.secs}`}
            {engineMode === 'stopwatch' && `${swDigits.hrs}:${swDigits.mins}:${swDigits.secs}.${swDigits.ms}`}
          </div>
        ) : (
          <div className="flex items-center gap-3 md:gap-5">
            {/* Clock Mode Cards */}
            {engineMode === 'clock' && (
              <>
                <DigitCard val={digits.hrs} label="Hours" />
                <span className="text-4xl md:text-5xl font-mono font-bold text-slate-700 select-none pb-8">:</span>
                <DigitCard val={digits.mins} label="Minutes" />
                <span className="text-4xl md:text-5xl font-mono font-bold text-slate-700 select-none pb-8">:</span>
                <DigitCard val={digits.secs} label="Seconds" />
                {is12Hour && (
                  <div className="flex flex-col justify-end pb-8">
                    <span className="px-2 py-1 rounded bg-indigo-950/40 border border-indigo-500/20 text-[10px] font-mono font-bold text-indigo-400 glow-primary">
                      {digits.ampm}
                    </span>
                  </div>
                )}
              </>
            )}

            {/* Pomodoro Timer Cards */}
            {engineMode === 'pomodoro' && (
              <>
                <DigitCard val={pomoDigits.mins} label="Minutes" />
                <span className="text-4xl md:text-5xl font-mono font-bold text-slate-700 select-none pb-8">:</span>
                <DigitCard val={pomoDigits.secs} label="Seconds" />
              </>
            )}

            {/* Stopwatch Cards */}
            {engineMode === 'stopwatch' && (
              <>
                <DigitCard val={swDigits.mins} label="Minutes" />
                <span className="text-4xl md:text-5xl font-mono font-bold text-slate-700 select-none pb-8">:</span>
                <DigitCard val={swDigits.secs} label="Seconds" />
                <span className="text-4xl md:text-5xl font-mono font-bold text-slate-700 select-none pb-8">.</span>
                <DigitCard val={swDigits.ms} label="MS" />
              </>
            )}
          </div>
        )}

        {/* Controls Layout */}
        <div className="flex flex-col items-center mt-8 gap-4 w-full max-w-xs">
          {/* Pomodoro Active Controls */}
          {engineMode === 'pomodoro' && (
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-4">
                {!pomoActive && !isFullscreen && (
                  <button
                    onClick={() => adjustPomoTime(-5)}
                    className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    -5m
                  </button>
                )}
                <button
                  onClick={handlePomoStartPause}
                  className="flex items-center justify-center w-12 h-12 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/30 transition-all scale-100 hover:scale-105 active:scale-95"
                >
                  {pomoActive ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
                </button>
                <button
                  onClick={handlePomoReset}
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors scale-100 hover:scale-105"
                >
                  <RotateCcw size={16} />
                </button>
                {!pomoActive && !isFullscreen && (
                  <button
                    onClick={() => adjustPomoTime(5)}
                    className="px-3 py-1 bg-slate-900 border border-slate-800 rounded-lg text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors"
                  >
                    +5m
                  </button>
                )}
              </div>

              {/* Quick Presets suggestions */}
              {!isFullscreen && (
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-sm mt-1">
                  {[
                    { label: '10m', min: 10 },
                    { label: '30m', min: 30 },
                    { label: '1h', min: 60 },
                    { label: '2h', min: 120 }
                  ].map(preset => (
                    <button
                      key={preset.label}
                      onClick={() => {
                        setPomoActive(false);
                        setPomoMinutes(preset.min);
                        setPomoSeconds(0);
                      }}
                      className="px-2.5 py-1.5 rounded-lg text-[10px] font-bold text-slate-400 hover:text-white bg-slate-950/40 hover:bg-slate-950 transition-all cursor-pointer animate-pop"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Stopwatch Controls */}
          {engineMode === 'stopwatch' && (
            <div className="flex items-center gap-4">
              <button
                onClick={handleSwStartPause}
                className={`flex items-center justify-center w-12 h-12 rounded-full text-white shadow-lg transition-all scale-100 hover:scale-105 active:scale-95 ${
                  swActive 
                    ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/30' 
                    : 'bg-emerald-600 hover:bg-emerald-500 shadow-emerald-600/30'
                }`}
              >
                {swActive ? <Pause size={20} /> : <Play size={20} className="ml-0.5" />}
              </button>
              <button
                onClick={handleSwReset}
                className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 transition-colors scale-100 hover:scale-105"
              >
                <RotateCcw size={16} />
              </button>
            </div>
          )}

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold tracking-wider uppercase border transition-all ${
              isFullscreen 
                ? 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80' 
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {isFullscreen ? (
              <>
                <Minimize2 size={14} />
                Exit Focus Mode
              </>
            ) : (
              <>
                <Maximize2 size={14} />
                Enter Focus Mode
              </>
            )}
          </button>
        </div>

        {/* Motivational Quotes Banner */}
        {quote.text && (
          <div 
            onClick={changeQuote}
            className={`mt-12 max-w-xl text-center px-4 transition-all duration-300 cursor-pointer select-none group ${
              isFullscreen ? 'opacity-45 hover:opacity-80' : 'opacity-85 hover:opacity-100 hover:scale-[1.01]'
            }`}
            title="Click to refresh quote"
          >
            <p className="font-sans text-sm md:text-base font-light italic leading-relaxed text-slate-300 group-hover:text-indigo-200 transition-colors">
              "{quote.text}"
            </p>
            <p className="font-sans text-[10px] uppercase tracking-widest text-slate-500 font-bold mt-2 flex items-center justify-center gap-1 group-hover:text-slate-400">
              — {quote.author} <span className="text-[9px] opacity-0 group-hover:opacity-100 transition-opacity">🔄</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

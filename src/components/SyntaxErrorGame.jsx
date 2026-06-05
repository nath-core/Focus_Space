import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { HelpCircle, RefreshCw, AlertCircle, Timer, Check, X, ShieldAlert } from 'lucide-react';

const CODE_TEMPLATES = [
  {
    id: 1,
    language: 'JavaScript',
    filename: 'analytics.js',
    codeLines: [
      `async function trackEvent(name, data) {`,
      `  const payload = { event: name, ...data, timestamp: Date.now() };`,
      `  const response = await fetch('/api/v1/track', {`,
      `    method: 'POST',`,
      `    headers: { 'Content-Type': 'application/json' },`,
      `    body: JSON.stringify(payload),`,
      `  });`,
      `  if (!response.ok) {`,
      `    throw new Error(\`Failed to track \${name}\`);`,
      `  }`,
      `  return response.json();`,
      `}`
    ],
    bugs: [
      {
        lineIndex: 2,
        buggyLine: `  const response = await fetch('/api/vi/track', {`,
        clue: `Look closely at the version number in the URL string ('v1' vs 'vi').`
      },
      {
        lineIndex: 4,
        buggyLine: `    headers: { 'Content-Type' 'application/json' },`,
        clue: `A key-value property separator is missing inside the headers object.`
      },
      {
        lineIndex: 7,
        buggyLine: `  if (response.ok) {`,
        clue: `Check the response validation check (negation character is missing).`
      },
      {
        lineIndex: 8,
        buggyLine: `    throw new Error(\`Failed to track \${name}');`,
        clue: `The template literal string is closed with a regular quote instead of a backtick.`
      },
      {
        lineIndex: 10,
        buggyLine: `  return response.jsn();`,
        clue: `A common JSON parsing method name is misspelled.`
      }
    ]
  },
  {
    id: 2,
    language: 'Python',
    filename: 'auth.py',
    codeLines: [
      `def verify_session(session_id, users_db):`,
      `    if not session_id or len(session_id) < 32:`,
      `        return {"valid": False, "reason": "invalid_session_id"}`,
      `    `,
      `    session = users_db.find_session(session_id)`,
      `    if session is None:`,
      `        return {"valid": False, "reason": "session_expired"}`,
      `        `,
      `    user = users_db.get_user_by_id(session.user_id)`,
      `    if user and user.is_active:`,
      `        return {"valid": True, "user_id": user.id}`,
      `    return {"valid": False, "reason": "inactive_user"}`
    ],
    bugs: [
      {
        lineIndex: 0,
        buggyLine: `def verify_session(session_id, users_db)`,
        clue: `Python functions require a specific block-initiation character at the end.`
      },
      {
        lineIndex: 1,
        buggyLine: `    if not session_id or len(session_id) < 32`,
        clue: `Look at the end of the if-condition block header (missing colon).`
      },
      {
        lineIndex: 4,
        buggyLine: `    session = users_db.find_session(session_id;`,
        clue: `Look for a misplaced syntax token (semicolon inside/outside a bracket).`
      },
      {
        lineIndex: 5,
        buggyLine: `    if session = None:`,
        clue: `Equality check is incorrectly using the variable assignment operator.`
      },
      {
        lineIndex: 9,
        buggyLine: `    if user and user.isactive:`,
        clue: `Look at the object attribute name: snake_case casing mismatch.`
      }
    ]
  },
  {
    id: 3,
    language: 'C++',
    filename: 'search.cpp',
    codeLines: [
      `#include <iostream>`,
      `#include <vector>`,
      `#include <string>`,
      `bool search(const std::vector<std::string>& list, const std::string& key) {`,
      `    if (list.empty()) return false;`,
      `    for (size_t i = 0; i < list.size(); ++i) {`,
      `        if (list[i] == key) {`,
      `            return true;`,
      `        }`,
      `    }`,
      `    return false;`,
      `}`
    ],
    bugs: [
      {
        lineIndex: 3,
        buggyLine: `bool search(const std::vector<std::string> list, const std::string& key) {`,
        clue: `The reference symbol (&) is missing on the 'list' vector argument.`
      },
      {
        lineIndex: 4,
        buggyLine: `    if (list.empty()) return false`,
        clue: `Look at the end of the return statement (missing statement terminator).`
      },
      {
        lineIndex: 5,
        buggyLine: `    for (size_t i = 0; i <= list.size(); ++i) {`,
        clue: `Check the loop condition (causes an out-of-bounds off-by-one vector access).`
      },
      {
        lineIndex: 6,
        buggyLine: `        if (list[i] = key) {`,
        clue: `Equality comparison inside the if block is using assignment '=' instead of '=='.`
      },
      {
        lineIndex: 7,
        buggyLine: `            return true`,
        clue: `Check the end of statement on line 8 (missing semicolon).`
      }
    ]
  },
  {
    id: 4,
    language: 'CSS',
    filename: 'styles.css',
    codeLines: [
      `.glow-btn {`,
      `  display: inline-flex;`,
      `  padding: 12px 24px;`,
      `  background: rgba(99, 102, 241, 0.1);`,
      `  backdrop-filter: blur(8px);`,
      `  border: 1px solid rgba(255, 255, 255, 0.1);`,
      `  border-radius: 12px;`,
      `  color: var(--primary-color);`,
      `  transition: transform 0.2s ease;`,
      `  cursor: pointer;`,
      `}`
    ],
    bugs: [
      {
        lineIndex: 3,
        buggyLine: `  background rgba(99, 102, 241, 0.1);`,
        clue: `A property-value separator is missing after the property name.`
      },
      {
        lineIndex: 4,
        buggyLine: `  backdrop-filter: blur8px;`,
        clue: `The blur filter function parameter is missing enclosing brackets/parentheses.`
      },
      {
        lineIndex: 5,
        buggyLine: `  border: 1px solid rgba(255, 255, 255 0.1);`,
        clue: `A comma separator is missing inside the rgba color constructor arguments.`
      },
      {
        lineIndex: 7,
        buggyLine: `  color: var(-primary-color);`,
        clue: `A CSS custom variable name prefix is missing one of its double hyphens.`
      },
      {
        lineIndex: 8,
        buggyLine: `  transition: transform 0.2s ease`,
        clue: `Check the end of this CSS declaration statement (missing semicolon).`
      }
    ]
  },
  {
    id: 5,
    language: 'SQL',
    filename: 'query.sql',
    codeLines: [
      `SELECT `,
      `    u.id,`,
      `    u.email,`,
      `    COUNT(p.id) AS post_count`,
      `FROM users u`,
      `LEFT JOIN posts p ON u.id = p.author_id`,
      `WHERE p.status = 'published'`,
      `GROUP BY u.id`,
      `ORDER BY post_count DESC;`
    ],
    bugs: [
      {
        lineIndex: 3,
        buggyLine: `    COUNT(p.id) AS post_count,`,
        clue: `An extra comma is present at the end of the select list, right before FROM.`
      },
      {
        lineIndex: 5,
        buggyLine: `LEFT JOIN posts p ON u.id = p.authorid`,
        clue: `Look closely at the key column name in the JOIN condition (snake_case mismatch).`
      },
      {
        lineIndex: 6,
        buggyLine: `WHERE p.status == 'published'`,
        clue: `Equality operator in standard SQL is a single '=' symbol.`
      },
      {
        lineIndex: 7,
        buggyLine: `GROUP BY u.id;`,
        clue: `A statement terminator (semicolon) is placed early, breaking off the ORDER BY block.`
      },
      {
        lineIndex: 8,
        buggyLine: `ORDER BY post_count DSC;`,
        clue: `The ordering direction keyword is misspelled.`
      }
    ]
  },
  {
    id: 6,
    language: 'JSON',
    filename: 'config.json',
    codeLines: [
      `{`,
      `  "server": {`,
      `    "port": 8080,`,
      `    "host": "localhost",`,
      `    "enableGzip": true`,
      `  },`,
      `  "features": [`,
      `    "auth",`,
      `    "uploads",`,
      `    "notifications"`,
      `  ],`,
      `  "maxConnections": 5000`,
      `}`
    ],
    bugs: [
      {
        lineIndex: 2,
        buggyLine: `    "port" 8080,`,
        clue: `The key-value colon separator is missing on this line.`
      },
      {
        lineIndex: 4,
        buggyLine: `    "enableGzip": true,`,
        clue: `In JSON, trailing commas are illegal on the last property of an object.`
      },
      {
        lineIndex: 9,
        buggyLine: `    "notifications",`,
        clue: `In JSON, trailing commas are illegal on the last element of an array.`
      },
      {
        lineIndex: 10,
        buggyLine: `  ]`,
        clue: `A comma separator is missing after the array block close, before the next key.`
      },
      {
        lineIndex: 11,
        buggyLine: `  "maxConnections": 5000,`,
        clue: `A trailing comma is present on the last property of the root JSON object.`
      }
    ]
  },
  {
    id: 7,
    language: 'HTML',
    filename: 'index.html',
    codeLines: [
      `<!DOCTYPE html>`,
      `<html lang="en">`,
      `<head>`,
      `  <meta charset="UTF-8">`,
      `  <title>FocusSpace Sanctuary</title>`,
      `  <link rel="stylesheet" href="main.css">`,
      `</head>`,
      `<body>`,
      `  <main id="app">`,
      `    <button class="btn" onclick="togglePlay()">Start</button>`,
      `  </main>`,
      `</body>`,
      `</html>`
    ],
    bugs: [
      {
        lineIndex: 1,
        buggyLine: `<html lang="en"`,
        clue: `The opening HTML element tag lacks its closing angle bracket '>'.`
      },
      {
        lineIndex: 3,
        buggyLine: `  <meta charet="UTF-8">`,
        clue: `Look at the attribute name spelling (missing 's' in charset).`
      },
      {
        lineIndex: 5,
        buggyLine: `  <link rel="stylesheet" href="main.css"`,
        clue: `The self-closing link tag is missing its closing angle bracket.`
      },
      {
        lineIndex: 9,
        buggyLine: `    <button class="btn" onclick="togglePlay()">Start</butto>`,
        clue: `The button closing tag has a spelling typo.`
      },
      {
        lineIndex: 10,
        buggyLine: `  </main`,
        clue: `The main element closing tag lacks its closing angle bracket.`
      }
    ]
  },
  {
    id: 8,
    language: 'Rust',
    filename: 'helper.rs',
    codeLines: [
      `fn get_message_length(msg: &Option<String>) -> usize {`,
      `    match msg {`,
      `        Some(s) => s.len(),`,
      `        None => 0,`,
      `    }`,
      `}`,
      `fn main() {`,
      `    let greeting = Some(String::from("Hello"));`,
      `    let len = get_message_length(&greeting);`,
      `    println!("Length is: {}", len);`,
      `}`
    ],
    bugs: [
      {
        lineIndex: 0,
        buggyLine: `fn get_message_length(msg: &Option(String)) -> usize {`,
        clue: `The Option type generic signature uses parentheses instead of angle brackets.`
      },
      {
        lineIndex: 2,
        buggyLine: `        Some(s) = s.len(),`,
        clue: `The match arm separator operator is using '=' instead of '=>'.`
      },
      {
        lineIndex: 3,
        buggyLine: `        None => 0;`,
        clue: `This match arm is terminated with a semicolon instead of a comma.`
      },
      {
        lineIndex: 8,
        buggyLine: `    let len = get_message_length(greeting);`,
        clue: `The parameter variable is passed directly without borrowing reference prefix '&'.`
      },
      {
        lineIndex: 9,
        buggyLine: `    println!("Length is: {}", len)`,
        clue: `The println! macro statement is missing its terminating semicolon.`
      }
    ]
  }
];

// Simple regex code syntax highlighter helper
const highlightCodeLine = (line, lang) => {
  if (!line) return '';

  // Escape HTML
  let escaped = line
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // Keyword expressions
  const jsKeywords = /\b(async|await|function|const|let|var|return|if|else|throw|new|import|export|from|default)\b/g;
  const pyKeywords = /\b(def|if|else|elif|return|import|from|as|in|not|and|or|len|float|sum)\b/g;
  const cppKeywords = /\b(bool|int|double|float|char|const|std|vector|size_t|return|if|else|for|empty)\b/g;
  const cssKeywords = /\b(display|padding|background|backdrop-filter|border|border-radius|color|transition|cursor)\b/g;
  const sqlKeywords = /\b(SELECT|FROM|WHERE|LEFT|JOIN|ON|GROUP|BY|ORDER|DESC|ASC|COUNT|AS)\b/g;
  const jsonKeywords = /\b(true|false|null)\b/g;
  const rustKeywords = /\b(fn|match|let|mut|pub|struct|impl|use|usize|Option|Some|None|String|from|len)\b/g;

  let keywordsRegex = jsKeywords;
  if (lang === 'Python') keywordsRegex = pyKeywords;
  else if (lang === 'C++') keywordsRegex = cppKeywords;
  else if (lang === 'CSS') keywordsRegex = cssKeywords;
  else if (lang === 'SQL') keywordsRegex = sqlKeywords;
  else if (lang === 'JSON') keywordsRegex = jsonKeywords;
  else if (lang === 'Rust') keywordsRegex = rustKeywords;

  // String literals highlighting (yellow)
  escaped = escaped.replace(/(["'`])(.*?)\1/g, '<span class="text-amber-400">$1$2$1</span>');

  // Keywords highlighting (indigo)
  escaped = escaped.replace(keywordsRegex, '<span class="text-primary font-semibold">$1</span>');

  // Numbers highlighting (cyan)
  escaped = escaped.replace(/\b(\d+)\b/g, '<span class="text-cyan-400">$1</span>');

  // Core built-in functions highlighting (purple)
  escaped = escaped.replace(/\b(console|log|fetch|Error|print|println|std|vector|Option|Some|None|String)\b/g, '<span class="text-purple-400">$1</span>');

  // Comments highlighting (grey italic)
  if (escaped.includes('//')) {
    const parts = escaped.split('//');
    escaped = parts[0] + '<span class="text-slate-500 italic">//' + parts.slice(1).join('//') + '</span>';
  } else if (lang === 'Python' && escaped.includes('#')) {
    const parts = escaped.split('#');
    escaped = parts[0] + '<span class="text-slate-500 italic">#' + parts.slice(1).join('#') + '</span>';
  } else if (escaped.includes('--')) {
    const parts = escaped.split('--');
    escaped = parts[0] + '<span class="text-slate-500 italic">--' + parts.slice(1).join('--') + '</span>';
  }

  return escaped;
};

export default function SyntaxErrorGame() {
  const { registerCodeleWin, registerCodeleLoss } = useApp();

  const [activeTemplate, setActiveTemplate] = useState(null);
  const [activeBug, setActiveBug] = useState(null);
  const [timeLeft, setTimeLeft] = useState(45);
  const [gameStatus, setGameStatus] = useState('playing'); // 'playing' | 'won' | 'lost'
  const [wrongClicks, setWrongClicks] = useState([]);
  const [showClue, setShowClue] = useState(false);
  const [penaltyActiveLine, setPenaltyActiveLine] = useState(null);

  // Sound/Vibe feedback helper
  const triggerPenaltyEffect = (lineIdx) => {
    setPenaltyActiveLine(lineIdx);
    setTimeout(() => {
      setPenaltyActiveLine(null);
    }, 800);
  };

  const startNewRound = () => {
    const randomTemplate = CODE_TEMPLATES[Math.floor(Math.random() * CODE_TEMPLATES.length)];
    const randomBug = randomTemplate.bugs[Math.floor(Math.random() * randomTemplate.bugs.length)];

    setActiveTemplate(randomTemplate);
    setActiveBug(randomBug);
    setTimeLeft(45);
    setGameStatus('playing');
    setWrongClicks([]);
    setShowClue(false);
    setPenaltyActiveLine(null);
  };

  // Run on mount
  useEffect(() => {
    startNewRound();
  }, []);

  // Timer loop
  useEffect(() => {
    if (gameStatus !== 'playing') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setGameStatus('lost');
          registerCodeleLoss();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameStatus]);

  const handleLineClick = (idx) => {
    if (gameStatus !== 'playing') return;

    if (idx === activeBug.lineIndex) {
      setGameStatus('won');
      // Time taken as argument for stats computation
      const timeTaken = 45 - timeLeft;
      registerCodeleWin(timeTaken <= 15 ? 1 : 3); // 1 or 2 attempts equivalent for Master, otherwise normal
    } else {
      if (wrongClicks.includes(idx)) return;
      
      setWrongClicks((prev) => [...prev, idx]);
      triggerPenaltyEffect(idx);
      
      // Time penalty: -5s
      setTimeLeft((prev) => {
        const nextTime = prev - 5;
        if (nextTime <= 0) {
          setGameStatus('lost');
          registerCodeleLoss();
          return 0;
        }
        return nextTime;
      });
    }
  };

  const handleRevealClue = () => {
    if (gameStatus !== 'playing' || showClue) return;
    
    setShowClue(true);
    // 5 second penalty to read hint
    setTimeLeft((prev) => {
      const nextTime = prev - 5;
      if (nextTime <= 0) {
        setGameStatus('lost');
        registerCodeleLoss();
        return 0;
      }
      return nextTime;
    });
  };

  if (!activeTemplate || !activeBug) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400 text-xs">
        Compiling compiler environments...
      </div>
    );
  }

  // Create buggy array
  const leftLines = activeTemplate.codeLines;
  const rightLines = leftLines.map((line, idx) => 
    idx === activeBug.lineIndex ? activeBug.buggyLine : line
  );

  return (
    <div className="flex flex-col items-center justify-center flex-1 h-full px-4 sm:px-6 py-4 relative select-none overflow-y-auto">
      <div className="w-full max-w-4xl z-10 flex flex-col items-center">
        
        {/* Header Block */}
        <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 mb-5">
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-0.5">
              <h2 className="text-2xl font-bold tracking-tight text-white glow-primary animate-pop">
                SyntaxError
              </h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-primary/10 border border-primary/30 text-primary">
                Spot The Bug
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Find and click the microscopic syntax error in the right-side compiler block.
            </p>
          </div>

          {/* Dynamic Timer Widget */}
          <div className="flex items-center gap-3 bg-slate-900/60 border border-slate-800 p-2.5 px-4 rounded-2xl backdrop-blur-md">
            <Timer size={16} className={`${
              timeLeft <= 10 
                ? 'text-rose-500 animate-pulse' 
                : timeLeft <= 20 
                  ? 'text-amber-500' 
                  : 'text-slate-400'
            }`} />
            <div>
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block leading-none mb-0.5">Time Limit</span>
              <span className={`text-lg font-mono font-bold leading-none ${
                timeLeft <= 10 
                  ? 'text-rose-500 glow-rose animate-pulse' 
                  : timeLeft <= 20 
                    ? 'text-amber-500' 
                    : 'text-white'
              }`}>
                {timeLeft}s
              </span>
            </div>
          </div>
        </div>

        {/* Side by Side Editor Viewports */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4 mb-5">
          
          {/* Left Block (Original Code Reference) */}
          <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/60 overflow-hidden shadow-xl">
            {/* Tab header */}
            <div className="flex items-center justify-between bg-slate-900/40 border-b border-slate-900/80 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 shadow shadow-emerald-500/20" />
                <span className="text-[11px] font-mono font-semibold text-slate-300">
                  {activeTemplate.filename} (compiled_source)
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 font-mono">
                {activeTemplate.language}
              </span>
            </div>

            {/* Code Lines Panel */}
            <div className="p-4 font-mono text-[11px] leading-relaxed text-slate-300 bg-slate-950/80 overflow-x-auto min-h-[220px]">
              {leftLines.map((line, idx) => (
                <div key={idx} className="flex group min-w-max hover:bg-slate-900/25 px-1 py-0.5 rounded">
                  <span className="w-6 text-slate-600 text-right select-none pr-3 text-[10px] border-r border-slate-900/60 mr-3">
                    {idx + 1}
                  </span>
                  <pre 
                    className="flex-1"
                    dangerouslySetInnerHTML={{ __html: highlightCodeLine(line, activeTemplate.language) }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Right Block (Faulty Target Code) */}
          <div className="flex flex-col rounded-2xl border border-slate-800 bg-slate-950/60 overflow-hidden shadow-xl">
            {/* Tab header */}
            <div className="flex items-center justify-between bg-slate-900/40 border-b border-slate-900/80 px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${
                  gameStatus === 'won' 
                    ? 'bg-emerald-500' 
                    : gameStatus === 'lost' 
                      ? 'bg-rose-500' 
                      : 'bg-amber-500/80 shadow shadow-amber-500/20 animate-pulse'
                }`} />
                <span className="text-[11px] font-mono font-semibold text-slate-300">
                  {activeTemplate.filename}.tmp (unresolved_patch)
                </span>
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-rose-400 font-mono">
                TARGET BLOCK
              </span>
            </div>

            {/* Code Lines Panel */}
            <div className="p-4 font-mono text-[11px] leading-relaxed text-slate-300 bg-slate-950/80 overflow-x-auto min-h-[220px]">
              {rightLines.map((line, idx) => {
                const isBugLine = idx === activeBug.lineIndex;
                const isWrongClick = wrongClicks.includes(idx);
                const isPenaltyActive = penaltyActiveLine === idx;

                let lineClass = "cursor-pointer hover:bg-slate-900/60 transition-colors";
                
                if (gameStatus === 'won' && isBugLine) {
                  lineClass = "bg-emerald-500/20 text-emerald-300 border-l-2 border-emerald-500 pl-0.5 font-bold shadow-inner shadow-emerald-500/5";
                } else if (gameStatus === 'lost' && isBugLine) {
                  lineClass = "bg-rose-500/10 text-rose-400 border-l-2 border-rose-500 pl-0.5 font-bold";
                } else if (isWrongClick) {
                  lineClass = "bg-rose-950/25 text-slate-400 opacity-60 line-through decoration-rose-500/50";
                }

                return (
                  <div 
                    key={idx} 
                    onClick={() => handleLineClick(idx)}
                    className={`flex group px-1 py-0.5 rounded relative ${lineClass}`}
                  >
                    <span className="w-6 text-slate-600 text-right select-none pr-3 text-[10px] border-r border-slate-900/60 mr-3">
                      {idx + 1}
                    </span>
                    <pre 
                      className="flex-1"
                      dangerouslySetInnerHTML={{ 
                        __html: (gameStatus === 'won' && isBugLine) 
                          ? highlightCodeLine(activeTemplate.codeLines[idx], activeTemplate.language) 
                          : highlightCodeLine(line, activeTemplate.language) 
                      }}
                    />
                    
                    {/* Visual penalty indicators */}
                    {isPenaltyActive && (
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9.5px] font-bold text-rose-500 font-sans tracking-wide animate-pop select-none pointer-events-none">
                        -5s
                      </span>
                    )}

                    {/* Check or cross markers */}
                    {isWrongClick && (
                      <X size={10} className="absolute right-3 top-1/2 -translate-y-1/2 text-rose-500/60" />
                    )}
                    {gameStatus === 'won' && isBugLine && (
                      <Check size={12} className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-400 animate-bounce" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Dashboard Actions */}
        <div className="w-full flex flex-col items-center gap-4.5 mb-4">
          {gameStatus === 'playing' && (
            <div className="flex justify-center w-full min-h-[44px] items-center">
              {!showClue ? (
                <button
                  onClick={handleRevealClue}
                  className="px-4 py-2 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-900/40 text-[10px] uppercase font-bold tracking-wider text-slate-400 hover:text-slate-200 transition-all cursor-pointer shadow-md active:scale-95"
                >
                  Reveal Clue (-5s penalty)
                </button>
              ) : (
                <div className="flex items-start gap-2 max-w-md bg-amber-950/15 border border-amber-500/30 text-amber-300 rounded-xl p-3 px-4 text-xs shadow-lg animate-pop">
                  <HelpCircle size={14} className="text-amber-400 mt-0.5 shrink-0" />
                  <span>{activeBug.clue}</span>
                </div>
              )}
            </div>
          )}

          {/* game result blocks */}
          {gameStatus !== 'playing' && (
            <div className="w-full glass-panel border border-slate-800 rounded-2xl p-5 text-center animate-pop shadow-xl">
              {gameStatus === 'won' ? (
                <div>
                  <h3 className="text-emerald-400 font-bold text-base glow-emerald mb-1">
                    🎉 Hotfix Compiled!
                  </h3>
                  <p className="text-xs text-slate-300">
                    Syntax error on Line {activeBug.lineIndex + 1} resolved. Time remaining: <span className="font-mono text-emerald-400 font-bold">{timeLeft}s</span>
                  </p>
                  
                  {/* Small Diff view */}
                  <div className="mt-3.5 mx-auto max-w-lg bg-slate-950 rounded-xl border border-slate-900 text-left p-3 text-[10px] font-mono space-y-1">
                    <div className="text-slate-500 select-none pb-1 font-bold border-b border-slate-900 mb-1.5 uppercase tracking-wider text-[8px]">Resolved Difference:</div>
                    <div className="text-rose-400 bg-rose-950/10 px-1 py-0.5 rounded leading-normal flex items-start gap-1">
                      <span className="text-rose-500 font-bold select-none shrink-0">-</span>
                      <span>{activeBug.buggyLine}</span>
                    </div>
                    <div className="text-emerald-400 bg-emerald-950/10 px-1 py-0.5 rounded leading-normal flex items-start gap-1">
                      <span className="text-emerald-500 font-bold select-none shrink-0">+</span>
                      <span>{activeTemplate.codeLines[activeBug.lineIndex]}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-rose-500 font-bold text-base glow-rose mb-1.5">
                    ❌ Core Dump: Compilation Timeout
                  </h3>
                  <p className="text-xs text-slate-400 mb-3.5">
                    The syntax error was on Line <span className="font-mono text-rose-400 font-bold">{activeBug.lineIndex + 1}</span>.
                  </p>

                  {/* Highlight diff */}
                  <div className="mx-auto max-w-lg bg-slate-950 rounded-xl border border-slate-900 text-left p-3 text-[10px] font-mono space-y-1">
                    <div className="text-slate-500 select-none pb-1 font-bold border-b border-slate-900 mb-1.5 uppercase tracking-wider text-[8px]">Correct vs Incorrect:</div>
                    <div className="text-emerald-400 bg-emerald-950/10 px-1 py-0.5 rounded leading-normal flex items-start gap-1">
                      <span className="text-emerald-500 font-bold select-none shrink-0">✓</span>
                      <span>{activeTemplate.codeLines[activeBug.lineIndex]}</span>
                    </div>
                    <div className="text-rose-400 bg-rose-950/10 px-1 py-0.5 rounded leading-normal flex items-start gap-1">
                      <span className="text-rose-500 font-bold select-none shrink-0">✗</span>
                      <span>{activeBug.buggyLine}</span>
                    </div>
                  </div>
                </div>
              )}

              <button
                onClick={startNewRound}
                className="mt-4 flex items-center justify-center gap-2 mx-auto px-5 py-2.5 rounded-xl text-xs font-bold bg-primary hover:bg-primary-hover text-white transition-all shadow-lg shadow-primary-shadow/20 cursor-pointer active:scale-95"
              >
                <RefreshCw size={13} />
                {gameStatus === 'won' ? 'Compile Next File' : 'Re-Compile (Try Again)'}
              </button>
            </div>
          )}
        </div>

        {/* Footer Rules */}
        <div className="flex items-center gap-1.5 text-[10px] text-slate-500 mt-2">
          <ShieldAlert size={12} className="text-slate-500" />
          <span>Clicking an incorrect line incurs a 5-second penalty penalty. Find the difference!</span>
        </div>

      </div>
    </div>
  );
}

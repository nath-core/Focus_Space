import React, { useState } from 'react';
import { Newspaper, Search, Clock, X, Filter } from 'lucide-react';

const NEWS_ITEMS = [
  {
    id: 1,
    tag: 'Tech Update',
    category: 'tech',
    title: 'React 19 goes GA: React Server Components and Actions are now standard',
    description: 'React 19 is officially stable. Key updates include built-in document metadata management, Actions API for form handling, and native support for React Server Components.',
    source: 'React Blog',
    readTime: '3 min read',
    relatable: 'CS/Engineering students learning web-dev stack.',
    content: [
      "React 19 has officially reached General Availability (GA), bringing server-driven workflows and streamlined client state management to the core library. CS and engineering students building modern web projects can now leverage React Server Components (RSCs) natively to pre-render layouts on the server, resulting in near-instant load times for database-driven pages.",
      "Additionally, the introduction of the Actions API simplifies forms and async operations. Hooks like 'useActionState' automatically handle pending states and error returns, eliminating boilerplate code. For students designing portfolios, React 19's enhancements mean cleaner codebase structure and faster load speed, which is a major signal of professional capability to potential recruiters.",
      "Furthermore, the new 'use' API allows resolving promises and context directly during render, paving the way for simpler data fetching models without reliance on complex state wrapper libraries."
    ]
  },
  {
    id: 2,
    tag: 'Productivity',
    category: 'productivity',
    title: 'Cognitive breaks boost coding accuracy by 15%, study finds',
    description: 'Researchers found that taking micro-breaks to solve word association puzzles like Pinpoint or Codele prevents compiler fatigue and keeps logical processing sharp during long sessions.',
    source: 'Stanford CS Research',
    readTime: '4 min read',
    relatable: 'Every student working on long programming assignments.',
    content: [
      "A new study from Stanford University's Computer Science department reveals that strategic cognitive breaks during intensive coding sessions can improve developer accuracy by up to 15%. The researchers studied students working on complex algorithms under strict deadlines, comparing those who scrolled social media to those who played light cognitive puzzles.",
      "The results showed that social media scroll forces a high level of semantic context switching, which increases mental fatigue and leads to syntax and logical bugs. Conversely, engaging in simple word puzzles (like Wordle or Codele) during a 5-minute break clears cognitive load while keeping the logical areas of the brain warm, enabling smoother coding resumption.",
      "Students who practiced gamified breaks reported feeling less mental exhaustion and maintained higher speed during multi-hour debugging marathons. Integrating micro-breaks into Pomodoro routines serves as a protective barrier against study burnout."
    ]
  },
  {
    id: 3,
    tag: 'Student Dev',
    category: 'student',
    title: 'GitHub Copilot is now free for all verified students worldwide',
    description: 'GitHub expanded its Global Student Developer Pack, offering Copilot access for free to students. Learn how to sign up using your university email portal.',
    source: 'GitHub Education',
    readTime: '2 min read',
    relatable: 'Essential tool for coding assignments and portfolios.',
    content: [
      "GitHub has announced that GitHub Copilot, its flagship AI coding assistant, is now completely free of charge for all verified students, teachers, and open-source maintainers. This gives students access to advanced auto-complete suggestions, chat-based debugging, and code explanations directly in their editors.",
      "To activate the free license, students must apply via the GitHub Global Student Developer Pack portal using their official university '.edu' email address or transcript verification. Copilot integrates natively as an extension in VS Code and JetBrains, serving as an interactive learning helper that explains complex data structures and fixes compilation errors on the fly.",
      "Educators advise using AI assistants responsibly: rather than letting Copilot write entire assignments, students should use it to generate testing scripts, explain syntax variations, and learn best practices in code formatting."
    ]
  },
  {
    id: 4,
    tag: 'Tech Industry',
    category: 'tech',
    title: 'The rise of local LLMs: Running models offline on your dev machine',
    description: 'Tools like Ollama and Llamafile are enabling developers to host lightweight open-source LLMs locally on standard consumer laptops, improving privacy and latency.',
    source: 'HackerNews Daily',
    readTime: '5 min read',
    relatable: 'Students interested in AI engineering and system setups.',
    content: [
      "The developer ecosystem is witnessing a massive transition towards running Large Language Models (LLMs) locally on standard hardware. Rather than relying on cloud API endpoints which suffer from latency and network requirements, tools like Ollama and Llamafile allow developers to host lightweight open-source models offline.",
      "By executing commands like 'ollama run llama3', students can run a fully capable AI reasoning helper directly on their laptops. This is perfect for students coding on campus networks or offline in libraries, and serves as an excellent introduction to AI engineering, hardware optimization, and token processing parameters.",
      "Furthermore, hosting local models means full privacy control over private repositories and zero token costs, allowing students to experiment with retrieval-augmented generation (RAG) and database integrations without incurring API billing."
    ]
  },
  {
    id: 5,
    tag: 'Career Advice',
    category: 'career',
    title: 'How to build stand-out portfolio projects in 2026',
    description: 'Recruiters indicate that generic projects (like simple Todo apps) are ignored. Focus on solving real-world micro-problems, optimizing performance, and building clean, accessible UIs.',
    source: 'Dev.to Community',
    readTime: '6 min read',
    relatable: 'Students seeking internship/entry-level developer roles.',
    content: [
      "CS career advisors and tech recruiters warn that standard, generic projects like basic calculators or Todo apps no longer stand out in entry-level hiring cycles. Today's competitive landscape requires portfolios that solve real-world problems and demonstrate production-grade engineering.",
      "Recruiters look for projects that feature unit testing, clean API structures, performance optimization, and responsive, accessible layouts. Students are encouraged to find a micro-problem (e.g. automating a school library room search or building a customized study dashboard), implement it end-to-end, and write detailed README documentations and setup scripts.",
      "Documenting your coding journey in a public git history, detailing design challenges in system architecture, and deploying the application to staging servers shows a professional mindset that sets applicants apart."
    ]
  },
  {
    id: 6,
    tag: 'CS Foundations',
    category: 'tech',
    title: 'Why learning CLI tools and terminal shortcuts pays off long term',
    description: 'Mastering shell commands, git workflows, and editor configurations like Vim or VS Code shortcuts speeds up daily coding speed by up to 40% over GUI users.',
    source: 'MIT Tech Review',
    readTime: '4 min read',
    relatable: 'CS freshmen getting comfortable with the terminal.',
    content: [
      "A study on developer productivity reports that CS students who master command-line interface (CLI) tools early in their education experience a significant productivity boost. Navigating directories, handling git branches, and managing package dependencies via terminal commands are up to 40% faster than graphical interfaces.",
      "CS freshmen are encouraged to customize their shell profiles (like zsh or bash configs), learn core Git commands (commit, branch, merge, stash), and explore editor keyboard shortcuts. Working in the terminal reduces distraction, keeps focus centered on the code, and builds the foundational skills required in professional DevOps and systems engineering roles.",
      "Understanding underlying terminal environments also demystifies server configurations, making deployment pipelines and cloud setups much easier to grasp later in academic courses."
    ]
  }
];

export default function NewsSpace() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const filters = [
    { id: 'all', label: 'All Updates' },
    { id: 'tech', label: 'Tech News' },
    { id: 'student', label: 'Student Dev' },
    { id: 'productivity', label: 'Productivity' },
    { id: 'career', label: 'Career Info' },
  ];

  // Filtering logic
  const filteredNews = NEWS_ITEMS.filter(item => {
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="flex flex-col items-center flex-1 h-full px-6 py-6 overflow-y-auto max-h-[85vh] relative">
      <div className="absolute inset-0 bg-radial-glow pointer-events-none z-0" />

      <div className="w-full max-w-4xl z-10 flex flex-col">
        {/* Header Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-1">
            <h2 className="text-2xl font-bold tracking-tight text-white glow-primary">
              News Space
            </h2>
            <span className="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider bg-primary/10 border border-primary/30 text-primary">
              Student Focus
            </span>
          </div>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Stay up to date with student-relatable technology updates, productivity hacks, and career guidance.
          </p>
        </div>

        {/* Filter Toolbar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-900/40 p-4 border border-slate-800/80 rounded-2xl backdrop-blur-md">
          {/* Category Filters */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-start">
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  activeFilter === filter.id
                    ? 'bg-primary text-white shadow-md'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-850/50'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl bg-slate-950/60 border border-slate-800 text-slate-200 focus:outline-none focus:border-indigo-500 transition-colors"
            />
            <Search size={14} className="absolute left-3 top-2.5 text-slate-500" />
          </div>
        </div>

        {/* News Grid */}
        {filteredNews.length === 0 ? (
          <div className="text-center py-12 glass-panel border border-slate-800 rounded-2xl">
            <Newspaper size={40} className="mx-auto text-slate-600 mb-3" />
            <p className="text-sm text-slate-500">No news articles found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredNews.map(item => (
              <div 
                key={item.id}
                onClick={() => setSelectedArticle(item)}
                className="glass-card p-5 rounded-2xl border border-slate-800/80 flex flex-col justify-between h-64 hover:border-primary/25 cursor-pointer transition-all duration-300 transform hover:scale-[1.01]"
              >
                <div>
                  {/* Tag Header */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2 py-0.5 rounded-md text-[9px] uppercase font-bold tracking-wider bg-primary/10 border border-primary/20 text-primary">
                      {item.tag}
                    </span>
                    <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-mono">
                      <Clock size={10} />
                      {item.readTime}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-sm font-bold text-white tracking-wide leading-snug line-clamp-2 hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Footer Details */}
                <div className="mt-4 pt-3 border-t border-slate-800/40 flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-bold">
                    Source: <span className="text-slate-400 font-semibold">{item.source}</span>
                  </span>
                  <span className="text-[10px] text-primary font-bold hover:underline">
                    Read Article &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick developer quote */}
        <div className="mt-12 text-center text-[10px] text-slate-500">
          News feed pre-loaded. Click any article card to read full bulletins inline.
        </div>
      </div>

      {/* Full News Overlay Modal (Anti-Distraction inline reader) */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md animate-pop">
          <div className="glass-panel max-w-2xl w-full max-h-[80vh] rounded-3xl border border-slate-850 flex flex-col justify-between shadow-2xl relative overflow-hidden">
            {/* Background color glow matching theme */}
            <div className="absolute inset-0 bg-radial-glow pointer-events-none opacity-40 z-0" />
            
            {/* Modal Header */}
            <div className="px-6 pt-6 pb-4 border-b border-slate-800/60 z-10 flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-0.5 rounded bg-primary/10 border border-primary/20 text-[9px] uppercase font-bold text-primary">
                    {selectedArticle.tag}
                  </span>
                  <span className="flex items-center gap-1 text-[9px] text-slate-500 font-mono">
                    <Clock size={10} />
                    {selectedArticle.readTime}
                  </span>
                </div>
                <h2 className="text-base md:text-lg font-bold text-white tracking-wide leading-snug">
                  {selectedArticle.title}
                </h2>
              </div>
              
              <button 
                onClick={() => setSelectedArticle(null)}
                className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer flex-shrink-0"
              >
                <X size={16} />
              </button>
            </div>

            {/* Modal Body Scroll */}
            <div className="px-6 py-5 overflow-y-auto space-y-4 text-xs md:text-sm text-slate-300 leading-relaxed font-sans z-10 select-text pr-4 max-h-[50vh]">
              {selectedArticle.content.map((paragraph, idx) => (
                <p key={idx}>
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 border-t border-slate-800/60 bg-slate-900/20 z-10 flex flex-col sm:flex-row items-center justify-between gap-2.5">
              <span className="text-[10px] text-slate-500 font-semibold">
                Journal: <span className="text-slate-400 font-bold">{selectedArticle.source}</span>
              </span>
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-hover text-white text-xs font-bold transition-all shadow-md shadow-primary-shadow/20 cursor-pointer w-full sm:w-auto"
              >
                Got it, Back to Focus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

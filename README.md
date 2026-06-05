# FocusSpace 🌌

[![React 19](https://img.shields.io/badge/React-19.0-blue.svg?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8.0-indigo.svg?logo=vite&logoColor=white)](https://vite.dev)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-cyan.svg?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Web Audio API](https://img.shields.io/badge/Web_Audio-API-orange.svg)](https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

**FocusSpace** is an aesthetic, zero-distraction digital sanctuary designed to help developers and students maintain deep focus, block out external noise, and take cognitive breaks. Built as a single-page client-side application using **React 19**, **Vite**, and **Tailwind CSS v4**, the platform works 100% offline by synthetically generating environmental soundscapes in the browser.

---

## 🚀 Key Features

### 1. Retro Focus Engine ⏱️
* **Retro Flip Clock**: A monospace, flip-card style live clock tracking system time (`HH:MM:SS`). Features a toggle between **12-Hour** (with AM/PM tag) and **24-Hour** formats.
* **Pomodoro Countdown Timer**: Customizable work blocks with quick presets (**10m, 30m, 1h, 2h**). Triggers a procedural double-tone chime generated via Web Audio API oscillators when complete.
* **Stopwatch**: A precision stopwatch tracking hours, minutes, seconds, and milliseconds (`00:00:00.000`).
* **Fullscreen Sanctuary Mode**: Leverages the HTML5 Fullscreen API to scale typography up to `12vw`, dimming motivational quotes and hiding the interface dock for zero-distraction focus.
* **Motivational Quotes**: Clickable quotes banner from historic scholars. Click to refresh and select a new random thought.

### 2. Procedural Ambient Synth Mixer 🎛️
Unlike traditional sites that stream heavy MP3 files, FocusSpace uses the **Web Audio API** to generate rich, immersive soundscapes procedurally on-the-fly. Zero network traffic, zero loading times, and fully offline-capable:
* **Rainfall Synth**: White noise buffers passed through a low-pass resonance filter and modulated with a low-frequency wave to simulate rolling wind and rain.
* **Cozy Café Synth**: A layered combination of pink noise hum (mimicking background chatter) and crackling heat impulses (simulating a crackling fireplace).
* **White Noise**: Clean, continuous noise passed through lowpass filters.
* **Independent Volume Sliders**: Independent gain nodes allow you to layer and blend these sounds to create your ideal environment.

### 3. Cognitive Brain Games Arcade 🎮
A modular game selection deck featuring four clean, grid-based micro-games linked to the global celebration engine:
* **Codele (Word Grid)**: Guess a daily 5-letter tech term (e.g. `STACK`, `CACHE`, `ASYNC`) within 6 rows. Includes keyboard letter-status feedback, a **Context Clue Sentence** (illustrating the word in an example code sentence with the target word blanked out), and a color legend.
* **Synapse (Number Path)**: Drag a single, continuous vertical/horizontal path through a 4x4 matrix of random single-digit integers to sum up exactly to a target sum within 3 attempts. Features a **"Next Puzzle"** button for quick restarts.
* **PatternMatch (Memory Matrix)**: Replicate a flashed pattern of indigo tiles on a 4x4 grid from memory. Scales up difficulty by adding +1 flashing tile for each consecutive level.
* **SyntaxError (Spot the Difference)**: Compare side-by-side dark-mode code blocks (JavaScript, Python, C++, SQL, CSS, JSON, HTML, Rust) to find exactly one microscopic syntax discrepancy. Act before the 45-second timer expires. Wrong clicks incur a 5-second penalty.

### 4. Achievements Shelf & Habit Tracker 🏆
* **Achievements Shelf**: Interactive trophy cabinet showing unlocked badges (e.g., "First Win", "Syntax Master", "Audio Alchemist") with glowing neon borders.
* **Habit Checklist**: Manage and check off daily custom developer goals (e.g. "Focus 25 minutes", "Solve Codele", "Drink 2L Water").
* **Scorecard Statistics**: Located at the top of the achievements panel, displaying total puzzles won, current streak, and highest streak.

### 5. Distraction-Free News Hub 📰
* **Informative Tech News**: Clean developer and student news bulletins (local LLMs, react updates, learning portals, productivity hacks).
* **Inline Modal Reader**: Read full-text multi-paragraph articles inside a glassmorphic pop-up reader, keeping you locked inside the sanctuary.

### 6. Premium Theme Skins 🌈
Switch between **9 color themes** using colored selectors in the header, including a **Stealth Black** AMOLED mode and a **VIBGYOR Rainbow** gradient mode that dynamically computes 3-to-5 random HSL colors on each click for a unique look.

---

## 📂 Project Directory structure

```
FocusSpace/
├── index.html                       # Entry document structure
├── package.json                     # Node packages & scripts
├── vite.config.js                   # Vite + Tailwind CSS v4 compiler settings
└── src/
    ├── main.jsx                     # StrictMode bootloader
    ├── App.css                      # Global layout styles
    ├── App.jsx                      # Shell grid layout, navigation dock, & modal overlays
    ├── index.css                    # Typography, `@theme` directives, animations, and skins
    ├── context/
    │   └── AppContext.jsx           # Global state manager (badges, stats, themes, habits)
    └── components/
        ├── FocusEngine.jsx          # Live Clock, Pomodoro Countdown, Stopwatch, Quotes
        ├── AudioMixer.jsx           # Ambient Synthesizer audio node layers
        ├── BrainGames.jsx           # Swappable micro-game hub selection menu
        ├── CodeleGame.jsx           # Tech Word guessing game grid + hint dictionary
        ├── SynapseGame.jsx          # Number Path grid drag-to-sum game
        ├── PatternMatchGame.jsx     # Memory Matrix flashing tile game
        ├── SyntaxErrorGame.jsx      # Spot-the-difference terminal debugging game
        ├── HabitTracker.jsx         # Habits list + Statistics scorecard widget
        ├── NewsSpace.jsx            # Bulletins grid + Inline glassmorphic modal reader
        ├── CelebrationCanvas.jsx    # Confetti particle engine physics canvas
        └── AchievementToast.jsx     # Achievement unlocked popup toast
```

---

## 🛠️ Requirements & Installation

To run FocusSpace locally, you need the following installed:
* **Node.js** (v18.0.0 or higher recommended)
* **npm** (v9.0.0 or higher)

### Setup Instructions

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/nath-core/Focus_Space.git
   cd Focus_Space
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Launch the Development Server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your web browser.

4. **Compile Production Build**:
   ```bash
   npm run build
   ```
   Compiles optimized static assets inside the `/dist` directory.

---

## 📦 Pushing Local Project to GitHub

If you are setting up this repository locally for the first time, execute the following commands in your workspace terminal to push the codebase to your remote repository:

```bash
# Initialize local git repository
git init

# Stage all files
git add .

# Create first commit
git commit -m "feat: scaffold FocusSpace Sanctuary and Brain Games Arcade"

# Rename default branch to main
git branch -M main

# Link remote origin URL
git remote add origin https://github.com/nath-core/Focus_Space.git

# Push changes to GitHub
git push -u origin main
```

---

## 🛡️ License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Acknowledgments
* **Lucide React** for UI icons.
* **Plus Jakarta Sans** and **Space Mono** (Google Fonts) for responsive typography.

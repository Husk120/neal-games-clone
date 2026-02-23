# 🎮 MiniGames Hub (Neal.fun Inspired)

A polished, interactive web hub featuring 10 addictive browser games. Inspired by the clean, minimal design of [Neal.fun](https://neal.fun), this project is built entirely with **vanilla HTML, CSS, and JavaScript**. 

There are no heavy frameworks, no build tools, and no backend dependencies. It's designed to be lightweight, incredibly fast, and easily hostable on GitHub Pages.

## ✨ Features
* **10 Fully Playable Games:** Ranging from reflex testers to classic puzzles.
* **Zero Dependencies:** Pure Vanilla JS, CSS3, and HTML5.
* **Procedural Sound Engine:** Uses the native Web Audio API to synthesize sound effects on the fly (no `.mp3` or `.wav` files to load!).
* **Local Storage Tracking:** Automatically saves high scores and best times directly in your browser.
* **Responsive Dark-Mode UI:** A clean, modern aesthetic that works perfectly on desktop and mobile.

## 🕹️ The Games
1. **Reaction Time:** A classic reflex tester. Click when the red box turns green.
2. **Aim Trainer:** Hit the shrinking targets as fast as possible.
3. **Tic Tac Toe:** A classic match against a randomized AI.
4. **Memory Match:** A 3D card-flipping memory game.
5. **Typing Speed:** Calculate your Words Per Minute (WPM) dynamically.
6. **Number Guesser:** A binary search AI that tries to guess your number.
7. **Snake:** The arcade classic built on HTML5 `<canvas>`.
8. **2048:** Combine tiles to reach the elusive 2048 tile.
9. **Color Match:** Test your brain's Stroop effect processing.
10. **Physics Sandbox:** A relaxing 2D box-stacking toy.

## 📂 Project Structure
```text
/
├── index.html          # Main game hub and grid
├── css/
│   └── global.css      # Shared dark-mode styles and animations
├── js/
│   └── audio.js        # Procedural Web Audio API sound generator
└── games/              # Individual game HTML files
    ├── reaction.html   
    ├── aim.html        
    ├── tictactoe.html  
    ├── memory.html
    ├── typing.html
    ├── guess.html
    ├── snake.html
    ├── 2048.html
    ├── color.html
    └── physics.html

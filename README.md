# ping_pong_game

A simple browser-based Ping Pong (Pong) game built with HTML, CSS, and JavaScript.

## Overview
This project is a lightweight implementation of the classic Pong game. It runs entirely in the browser and requires no build tools or dependencies.

## Features
- Classic Pong gameplay
- Smooth paddle/ball movement (via JavaScript)
- Minimal setup: open the HTML file and play

## Getting Started

### Option 1: Run locally (quickest)
1. Download or clone this repository:
   - `git clone <repo-url>`
2. Open `pong.html` in your browser.

### Option 2: Run with a local server (recommended)
Some browsers restrict certain features when opening files directly. A local server avoids that.

Using Python:
- Python 3:
  - `python -m http.server 8000`
- Then open:
  - `http://localhost:8000/pong.html`

Using VS Code:
- Install “Live Server”
- Right-click `pong.html` → “Open with Live Server”

## Controls
Controls depend on how `pong.js` is implemented. If you have keyboard controls set up, document them here (typical examples below):
- Player 1: `W` / `S`
- Player 2: `↑` / `↓`

If your implementation differs, update this section to match your actual key bindings.

## Project Structure
- `pong.html` – Main HTML entry point
- `pong.css` – Styling
- `pong.js` – Game logic
- `LICENSE` – MIT License
- `README.md` – Project documentation

## Customization
Common tweaks are typically made in `pong.js`, for example:
- Ball speed
- Paddle speed/size
- Score limit / win condition
- Canvas size (if using a canvas-based implementation)

## Contributing
Contributions are welcome.
- Fork the repo
- Create a feature branch
- Submit a pull request with a clear description of changes

## License
This project is licensed under the MIT License. See the `LICENSE` file for details.

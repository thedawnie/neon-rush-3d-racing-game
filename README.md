# NEON RUSH — 3D Racing Game

An individual browser-based 3D arcade racing game built with **Three.js** and rendered through **WebGL**.

## Features

- Real-time 3D scene rendered with `THREE.WebGLRenderer`
- Two selectable game modes:
  - **Career Mode:** race a fixed 5 KM route to a 3D finish line and claim the developer prize
  - **Endless Mode:** preserve the original endless survival and high-score experience
- Career race progress bar with current distance and target distance
- Animated 3D finish line with checkered tiles, flags, and neon decorations
- Victory screen with final score, distance, completion time, and confetti
- Interactive mystery gift and funny developer prize reveal
- Post-prize choices to play another Career race or return to the main menu
- Player-controlled racing car
- Three-lane road and neon roadside markers
- Randomly generated traffic vehicles
- Collision detection and game-over state
- Score, speed, and distance HUD
- Increasing traffic spawn difficulty as distance increases
- Persistent best score using browser local storage
- Keyboard controls and responsive display
- Touch controls on mobile-sized screens

## Technology Stack

- HTML5
- CSS3
- JavaScript (ES Modules)
- Three.js
- Vite development server and build tool
- WebGL for hardware-accelerated 3D rendering

## Requirements

- Node.js 18 or newer
- npm
- A modern browser with WebGL support

## Installation

1. Download or clone this repository.
2. Open the project folder in a terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Controls

| Key | Action |
|---|---|
| Left Arrow / A | Steer left |
| Right Arrow / D | Steer right |
| Up Arrow / W | Accelerate |
| Down Arrow / S | Brake |
| Escape / P | Pause or resume |

## How to Play

1. Select **CAREER MODE** to race exactly 5 KM, or **ENDLESS MODE** for an unlimited run.
2. Steer between lanes to avoid traffic.
3. Accelerate to increase your speed and brake to slow down.
4. In Career Mode, the finish line appears during the final 120 meters. Reach it to open the victory screen.
5. Avoid collisions. A collision ends the current run and does not open the prize reveal.
6. Select **CLAIM YOUR PRIZE** after a Career victory, then click the gift box to reveal the developer.
7. After the reveal, choose **PLAY AGAIN** for a fresh Career race or **MAIN MENU** to select either mode.
8. Select **TRY AGAIN** on the Game Over screen to restart the selected mode.
9. Use **PAUSE** or press **ESC / P** during a race to open the pause menu.
10. From the pause menu, resume, restart the current mode, or return to the main menu.
11. On the Game Over screen, choose **TRY AGAIN** or **MAIN MENU**.

## Replace the Developer Portrait

The current developer portrait is located at:

```text
public/assets/Dawnie.jpg
```

Replace that file with your own image while keeping the same filename and location. The game loads it from `/assets/Dawnie.jpg`, so no JavaScript or HTML changes are required. For best results, use a square JPG image.

## Project Structure

```text
neon-rush-webgl/
├── index.html
├── package.json
├── README.md
├── public/
│   └── assets/
│       └── Dawnie.jpg
└── src/
    ├── main.js
    └── style.css
```

## WebGL Implementation

The game creates a Three.js WebGL renderer using:

```js
const renderer = new THREE.WebGLRenderer({ antialias: true });
```

Three.js manages the 3D scene, camera, lights, meshes, and rendering loop. The browser's WebGL implementation draws the scene using the graphics hardware.

## Testing Checklist

- [ ] Game loads in a WebGL-compatible browser.
- [ ] Mode button begins a new race.
- [ ] Career and Endless mode buttons start the correct mode.
- [ ] Career progress displays current distance out of 5.00 KM.
- [ ] Finish line appears during the final 120 meters.
- [ ] Reaching 5.00 KM opens the victory screen.
- [ ] Victory screen shows score, distance, and completion time.
- [ ] Claim Prize opens the gift and developer reveal.
- [ ] Developer reveal displays the "WHAT'S NEXT, RACER?" choices.
- [ ] PLAY AGAIN resets all race values and starts a fresh Career race.
- [ ] MAIN MENU returns to the mode selection without starting a race.
- [ ] Left and right controls move the player car.
- [ ] Acceleration and braking change the displayed speed.
- [ ] Traffic vehicles spawn and move toward the player.
- [ ] Collision triggers the game-over screen.
- [ ] Score, distance, and best score update correctly.
- [ ] Restart begins a fresh run.
- [ ] Collision does not trigger the prize reveal.
- [ ] ESC / P pauses and resumes without advancing distance, timer, or traffic.
- [ ] Pause menu Resume, Restart Race, and Main Menu actions work in both modes.
- [ ] Game Over Try Again and Main Menu actions work in both modes.
- [ ] Mobile touch controls steer and change speed.
- [ ] `npm run build` completes without errors.

## Author

**Name:** [Your Full Name]  
**Course/Section:** [Your Course and Section]  
**Subject:** App Development and Emerging Technologies  
**Activity:** Lab 3 — Game Using WebGL (Individual)

## Notes

This project is an academic prototype. The best score is stored locally in the browser and is not synchronized across devices.

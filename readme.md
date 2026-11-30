# Platform Game

2D platform game built with vanilla **TypeScript** and the **HTML5 Canvas API**, following the
**Model-View-Controller** pattern. Run through the levels, collect every coin, avoid the lava and reach
the end before running out of lives.

**Subject:** Interactive Application Programming  
**University:** University of La Laguna  
**Authors:** Adrián Castro Rodríguez · Bruno Morales Hernández · Ezequiel Juan Canale Oliva  
**Academic year:** 2025 – 2026

[Play](https://adriancr05.github.io/MVC_Platform_Game_in_TypeScript/) ·
[UML diagram](https://adriancr05.github.io/MVC_Platform_Game_in_TypeScript/diagram.html) ·
[Documentation](https://adriancr05.github.io/MVC_Platform_Game_in_TypeScript/docs/)

---

## Description

### Gameplay

- The game has **4 levels**. A level is cleared when **every coin** in it has been collected.
- Touching **lava** (or falling off the bottom of the level) costs a **life** and restarts the level.
- The player starts with **3 lives**. Losing the last one is **game over** and the game restarts from
  the first level; clearing the last level also starts the game over.
- The camera follows the player through levels larger than the screen.
- The HUD shows the remaining lives (top left) and the collected / total coins (top right).
- Background music and sound effects for jumping, collecting coins, dying, clearing a level and game over.

### Controls

| Key | Action |
|-----|--------|
| ← / → | Move left / right |
| ↑ | Jump |
| Esc | Pause / Resume |

> Audio starts on the first key press because of the browser autoplay policy.

### Level format

Levels are arrays of strings in [`src/model/GameLevels.ts`](src/model/GameLevels.ts). Each character
is one tile of the world:

| Character | Meaning |
|:---------:|---------|
| `x` | Wall |
| `!` | Static lava |
| `=` | Lava moving horizontally (bounces off walls) |
| `\|` | Lava moving vertically (bounces off walls) |
| `v` | Dripping lava (falls and restarts from its origin) |
| `o` | Coin |
| `@` | Player start position |
| ` ` | Empty space |

## Architecture

The application follows the **Model-View-Controller** pattern. The model has no DOM or canvas
dependencies; every frame the controller advances the model and hands the view a plain
`DrawFrameData` snapshot built from it, so the view never reads the model.

| Layer | Class | Responsibility |
|-------|-------|----------------|
| Model | `GameModel` | Level list, current level, lives and level lifecycle (load, reload, next, reset). |
| Model | `Level` | Parses a level plan into the static grid and actors; physics steps, collisions and win/lose status. |
| Model | `Actor` | Abstract base of every game object: position, size, type and overlap test. |
| Model | `Player` | Horizontal movement, gravity, jumping and the death animation. |
| Model | `Coin` | Collectible coin with a floating wobble. |
| Model | `Lava` | Static, bouncing or dripping lava hazard. |
| Model | `Lives` / `Score` | HUD elements (lives icons and coin counter). |
| Model | `Vector` | Immutable 2D vector used for positions, sizes and speeds. |
| Model | `SoundType` | Sound events emitted by the model. |
| View | `GameView` | Entry point of the view: mounts a display per level and forwards frames. |
| View | `CanvasDisplay` | Canvas rendering: viewport scrolling, tiles, actors, player sprite animation and HUD. |
| View | `AudioManager` | Plays the background music and the sound effects. |
| View | `ActorView` / `PlayerView` | Render data contracts that decouple the view from the model classes. |
| Controller | `GameController` | `requestAnimationFrame` loop, keyboard input, pause, level progression and sound wiring. |

### Game flow

1. `main.ts` creates the `GameModel` (with `GAME_LEVELS`), the `GameView` and the `GameController`,
   and calls `controller.start()`.
2. `start()` runs `startLevel(0, 3)`: the first level with 3 lives. The model is reset, the level is
   loaded, the model's sound events are bound to the `AudioManager`, the view is mounted and the
   animation loop starts.
3. When the level finishes, `onLevelFinished(status)` decides what happens next:
   - `'lost'`: one life is lost. If there are lives left the same level is reloaded; otherwise it is
     *game over* and the game restarts from the first level with 3 lives.
   - `'won'` on the last level: the clear sound plays and the game starts over.
   - `'won'` on any other level: the next level is loaded.

### Design patterns

| Pattern | Where |
|---------|-------|
| **MVC** | `GameModel` / `GameView` / `GameController`. |
| **Inheritance / Template method** | `Player`, `Coin`, `Lava`, `Lives` and `Score` implement `Actor.act()`. |
| **Facade** | `GameView` hides `CanvasDisplay`; `GameModel` re-exports the model types. |
| **Observer (callbacks)** | The level emits sound events through `onSoundCallback`; the controller plays them. |
| **Game loop** | `GameController.runAnimation()` with a fixed maximum physics step in `Level.animate()`. |

## Project Structure

```
.
├── .github/workflows/deploy.yml  # Lint → test → docs → build → deploy to GitHub Pages
├── index.html                    # Application page
├── diagram.html                  # UML class diagram (Mermaid)
├── public
│   └── assets
│       ├── img                   # Player, tiles/actors and lives sprites
│       └── sound                 # Background music and sound effects
├── src
│   ├── main.ts                   # Entry point
│   ├── controller
│   │   └── GameController.ts
│   ├── model
│   │   ├── GameModel.ts
│   │   ├── GameLevels.ts         # Level plans
│   │   ├── Level.ts
│   │   ├── Actor.ts
│   │   ├── Player.ts
│   │   ├── Coin.ts
│   │   ├── Lava.ts
│   │   ├── Lives.ts
│   │   ├── Score.ts
│   │   ├── SoundType.ts
│   │   └── Vector.ts
│   ├── view
│   │   ├── GameView.ts
│   │   ├── CanvasDisplay.ts
│   │   ├── AudioManager.ts
│   │   ├── ActorView.ts
│   │   ├── PlayerView.ts
│   │   └── assetUrl.ts           # Resolves asset paths against the deploy base path
│   ├── styles
│   │   ├── theme.css             # Shared theme
│   │   ├── docs.css              # TypeDoc theme
│   │   └── platform-game.css
│   └── __tests__                 # Jest unit tests of the model
├── eslint.config.mjs
├── jest.config.cjs
├── package.json
├── tsconfig.json                 # TypeScript config (Vite build)
├── tsconfig.test.json            # TypeScript config (Jest)
├── typedoc.json
├── vite.config.ts                # Base path /MVC_Platform_Game_in_TypeScript/
├── LICENSE
└── readme.md
```

## Getting Started

Requires **Node.js 20** or newer.

```bash
npm install
npm start          # Dev server → http://localhost:5173/MVC_Platform_Game_in_TypeScript/
```

| Script | Description |
|--------|-------------|
| `npm start` | Vite development server. |
| `npm run build` | Type-check and production build into `dist/`. |
| `npm run preview` | Serve the production build locally. |
| `npm test` | Jest unit tests. |
| `npm run lint` | ESLint with Google-style TypeScript rules. |
| `npm run docs` | TypeDoc documentation into `public/docs/` (copied into `dist/docs/` by the build). |

Run `npm run docs` before `npm run build` to include the documentation in the build.

## Deployment

The [deploy workflow](.github/workflows/deploy.yml) runs on every push to `main` (and manually from
the *Actions* tab): `npm ci`, lint, tests, TypeDoc and the Vite build, then it publishes `dist/` to
GitHub Pages.

| Path | Content |
|------|---------|
| `/MVC_Platform_Game_in_TypeScript/` | Game |
| `/MVC_Platform_Game_in_TypeScript/diagram.html` | UML class diagram |
| `/MVC_Platform_Game_in_TypeScript/docs/` | TypeDoc documentation |

## References

- [Eloquent JavaScript — Project: A Platform Game](https://eloquentjavascript.net/16_game.html)
- [Eloquent JavaScript — Drawing on Canvas](https://eloquentjavascript.net/17_canvas.html)
- [MDN — Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Google TypeScript Style Guide](https://google.github.io/styleguide/tsguide.html)
- [TypeDoc](https://typedoc.org/) · [Vite](https://vitejs.dev/) · [Jest](https://jestjs.io/) · [ESLint](https://eslint.org/)

## License

[MIT](LICENSE)

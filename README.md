# Games

A collection of small single-player puzzle games, built as a PWA for **portrait play on iPhone**.
It's hosted on GitHub Pages: no backend, no accounts, works offline. Statistics stay on the device.

**Games:** Sudoku (Medium / Hard / Expert / Master + Daily Challenge; notes, hints, undo, *number lock* (touch and hold a number, then tap cells to fill them) and *Autofill*: a per-game switch for the end phase that fills cells left with one note, in a cascade). More to come.

## Install on iPhone

Open the site in Safari → Share → **Add to Home Screen**. It then launches full-screen like a native app
and works offline.

## Development

```sh
npm install
npm run dev        # http://localhost:5173/games/
npm test           # unit tests, storage migrations + contract, architecture boundaries
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build (service worker active)
npm run icons      # re-render icons + iOS launch images from public/favicon.svg
npm run audit:ios  # build, then check every screen against the iOS HIG rules (Playwright)
```

`npm run icons` uses Playwright's Chromium and writes `scripts/splash-links.html`. Paste those tags into
`index.html` if you changed the device list in `scripts/devices.mjs`.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: test → build → deploy to Pages.
One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The base path is the repository name (`/games/`).

Installed apps check for a new version on launch, whenever they return to the foreground (at most once a
minute) and hourly while open. They then show an "Update available" toast; nothing reloads until it's
tapped. Settings shows the installed build (version + commit).

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the app is put together and the module boundaries
- [docs/DESIGN.md](docs/DESIGN.md): **mandatory** iOS design rules (Apple HIG) and the review checklist
- [docs/ADDING_A_GAME.md](docs/ADDING_A_GAME.md): step-by-step guide and checklist for a new game
- [docs/ROADMAP.md](docs/ROADMAP.md): candidate games, ranked by fit, for picking the next one
- [docs/STORAGE.md](docs/STORAGE.md): how saved data is versioned and migrated so updates never lose
  progress. **Read this before changing anything that is stored.**

### Sudoku difficulty

Every puzzle has exactly one solution. Difficulty comes from the hardest **technique** needed, as
measured by a human-style solver (`src/games/sudoku/engine/grader.ts`):

| Difficulty | Givens | Hardest technique needed |
|---|---|---|
| Medium | ~28–30 | pointing pairs, box/line reduction, naked/hidden pairs: 1–3 steps |
| Hard | ~24–30 | the same techniques, at least 5 steps |
| Expert | ~24–30 | triples, X-Wing, Swordfish, XY-Wing: at least 2, at least 5 steps beyond singles |
| Master | ~24–30 | XYZ-Wing, X-Chain, XY-Chain: at least 3, at least 8 steps beyond singles |

Puzzles that need guessing are never served. The Daily Challenge is seeded by date, so it
is the same puzzle for everyone on a given day. Its difficulty rotates through the week.

## iPhone-specific details

The app follows Apple's Human Interface Guidelines. See [docs/DESIGN.md](docs/DESIGN.md) for all the rules. Highlights:

- Standalone display with plain launch images (light/dark), safe areas, portrait layouts that fit without scrolling.
- System light/dark, Dynamic Type, Increase Contrast, Reduce Transparency, Reduce Motion, VoiceOver.
- Large titles that collapse into the navigation bar, left-edge swipe-back, action sheets, native switches.
- Haptics for game events only (via the iOS 18+ `<input switch>` trick; there's no Vibration API on iOS).
- Relaunching after iOS closed the app returns to the same screen. Games resume paused.
- The service worker update is offered as a toast and never reloads in the middle of a game.

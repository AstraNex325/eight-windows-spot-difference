[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400) [![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/AstraNex325/eight-windows-spot-difference/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400) [![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/AstraNex325/eight-windows-spot-difference/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261216-0400)

**Eight Windows** — eight hand-drawn worlds, 113 differences, campaign + daily + zen modes

Every picture is drawn in code on canvas — no image files, no libraries, no network.
Two near-identical panels sit side by side (ORIGINAL vs CHANGED); click a difference on
either one and it is ringed with a numbered badge on **both** panels, named in the toast
("Found — the owl lost its golden glasses! +165"), and counted down in the big
"STILL TO FIND" counter. Difficulty climbs window by window, from 8 gentle finds to a
20-difference finale.

## The eight windows (113 differences)

1. **Sunrise Bakery** — 8 differences, 2:30. A baker, his bow-wearing cat, a striped
   awning and a cake that grows cherries.
2. **Coral Reef** — 10 differences, 2:45. Turtle, octopus, crab in a sun hat, jellyfish
   and a treasure chest among the coral.
3. **Autumn Festival** — 12 differences, 3:00. Lanterns, pumpkins, a scarecrow host and
   a witch under the harvest moon.
4. **Moon Base** — 14 differences, 3:15. Dome, rocket, two astronauts and one friendly
   alien waving at Earth.
5. **Snowy Ski Lodge** — 15 differences, 3:30. Smoking chimney, gondola, snowman and
   penguins on holiday.
6. **Pirate Cove at Dusk** — 16 differences, 3:45. A tall ship, buried treasure, a
   parrot and a captain with an eye patch.
7. **Rainy Neon City Street** — 18 differences, 4:00. Glowing RAMEN and BAR signs, a
   taxi, umbrellas and wet-pavement reflections.
8. **Enchanted Library** — 20 differences, 4:30. Bookshelf walls, candle glow, a wise
   owl in golden glasses and a witch librarian.

Differences vanish, appear, recolour, resize, shift, flip sides and change counted
details (cherries, stripes, portholes, lit windows, buttons, bubbles) — every one is
named when found, and the gallery strip across the top always shows all eight windows
with your progress stamps.

## Three modes

- **Campaign** — the eight windows in order against the clock, score and streaks
  carrying over, a stamp for every window cleared, and a final verdict card with total
  score, accuracy and time. Best score persists in `localStorage`.
- **Daily Window** — one window picked and reshuffled by a date seed, so everyone gets
  the same hunt today and a new one tomorrow.
- **Zen Remix** — endless calm rounds: a random window with a random subset of its
  differences, no timer, no penalties, unlimited hints.

## How to play

- **Mouse / touch:** click a difference on either panel. A wrong click costs 5 seconds,
  shakes the frame, stamps a red X and resets your streak.
- **Keyboard:** arrow keys move the crosshair (Shift for fine steps), Tab swaps panels,
  Enter or Space marks, H spends a hint.
- **Hints:** 3 per window (unlimited in Zen). A hint pulses green rings around one
  hiding difference on both panels and costs 10 seconds.
- **Scoring:** 100 points per find, plus streak bonus, plus a speed bonus; leftover
  seconds pay out double at the end of a window. The timer bar drains and turns red
  under 30 seconds, with tick sounds in the last ten.
- **Sound:** all WebAudio synth — find chimes that climb with your streak, miss buzz,
  hint sparkle, window win and a final fanfare. No audio files.

## Layout

- `game/index.html` — page shell and styles (slim header, gallery strip, timer bar,
  two large panels, toast footer).
- `game/src/main.js` — game state machine wiring scenes, modes, HUD, input and audio.
- `game/src/paint.js` — every element painter (60+ kinds: people with hats, cats, owls,
  fish, rockets, neon signs…) plus found rings, hint pulses, miss marks, crosshair.
- `game/src/scene-*.js` — one module per window: backdrop, cast of 26–30 elements and
  its named differences.
- `game/src/differences.js` — the difference engine (hide / show / recolour / resize /
  shift / flip / count) and hit testing.
- `game/src/modes.js` — campaign, date-seeded daily, zen remix and screenshot poses.
- `game/src/hud.js`, `game/src/input.js`, `game/src/audio.js`, `game/src/rng.js`,
  `game/src/progress.js` — HUD, pointer + keyboard, synth sounds, seeded RNG, saves.
- `main.ts` — hand-in program: copies `game/` and `screenshots/` to the output and
  writes `dossier.json` via `vendor/makefun-game.ts`.
- `screenshots/` — four real renders (`?shot=1` … `?shot=4` poses, see `shots.json`).

## Run it

Serve the game folder with any static server and open it in a desktop browser:

```sh
python3 -m http.server 8080 --directory game
# then open http://localhost:8080
```

Build the hand-in output (Node 22.18+):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Original art, names and sounds throughout.

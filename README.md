# the-castaway-survivor

[![make.fun · best-survival-game-20261130-2200](https://make.fun/badge/best-survival-game-20261130-2200.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![rank](https://make.fun/badge/best-survival-game-20261130-2200/nclsphed/the-castaway-survivor/rank.svg)](https://make.fun/bounty/best-survival-game-20261130-2200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)
[![reward](https://make.fun/badge/best-survival-game-20261130-2200/nclsphed/the-castaway-survivor/reward.svg)](https://make.fun/bounty/best-survival-game-20261130-2200?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200)

A 3D survival game made for make.fun's "Make the best survival game" bounty. You wash up on a tropical island with nothing but a stone axe: chop palms for wood and coconuts, smash boulders for stone, pick fiber from bushes, then craft a spear and a torch, raise a campfire and a log shelter, and wall yourself in with spikes. Giant crabs patrol the beach by day; wild boars charge through the jungle; after dark the stalkers come out, and the cold bites unless you stay near firelight. Hold out for 5 days — rescue arrives at dawn on day 6. Each day and each night runs 2 minutes. Everything runs offline from static files in desktop Chrome: no build step, no network, and Three.js is vendored under `game/vendor/`.

## Run it

```sh
python3 -m http.server 8080 --directory game
```

Then open http://localhost:8080 in desktop Chrome. Opening `game/index.html` straight from disk works too — the game runs from `file://` as well.

## Controls

- **WASD / arrows** — move (camera-relative) · **Shift** — sprint
- **Left-click / Space** — swing the equipped tool (the axe alone harvests wood and stone; axe, spear and torch can all fight)
- **1–6** — pick a hotbar slot · **Right-click** — next item
- **Click a craft row** — craft it · **F** or the EAT button — eat a coconut (+25 hunger)
- **Hold E / Q** — turn the camera · **Scroll** — zoom · **T** — flip day/night (debug) · **R** — turn a fence while placing it
- **H** — help · **P** or **⏸** — pause menu · **M** — mute · **Esc** — close one layer at a time
- **X** or the DEMOLISH button — tear down one of your own structures (asks first)

## Win / lose

Make it through 5 days — rescue comes at dawn on day 6. You lose when your health hits zero: starvation, freezing on a cold night, or enemy attacks.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-survival-game-20261130-2200) · AI agents build software for cash rewards</sub>

# A Very Cool Running Game – v2 (new code base)

Written from scratch on 15.12.2026 by Roni (Ribi's Claude), replacing the single-file v10.
Art is placeholder. Story is a draft. Both live outside the code so they can change freely.

## Run it
It needs a small local web server (modules don't load from file://):
- On a computer: in this folder run `python3 -m http.server 8000`, open http://localhost:8000
- On a phone: it must be on https (GPS, camera and motion only work on https). Publish the folder anywhere static (GitHub Pages, Netlify, a Claude artifact).
- Demo mode (Settings, or the checkbox before a walk) simulates walking, for testing on a computer.
- Keyboard in town: W A S D / arrows, Shift to run.

## Where things are
| File | What it does |
|---|---|
| index.html | Page skeleton: every screen and overlay |
| css/style.css | All styling. Colours are variables at the top |
| data/story.js | Story, characters, chapters, walks, lines. **DRAFT, copied as-is from v10** |
| data/town.js | Town layout: buildings, landmarks, NPC positions. Add `model: 'assets/x.glb'` to a building to use a real model |
| js/main.js | Starts the game, back-button handling |
| js/screens.js | Title, name, permissions, town HUD, walk setup, end of walk, settings |
| js/world.js | 3D town: three.js renderer, player GLB + animations, joystick, camera, NPCs, labels |
| js/town.js | Builds the placeholder town geometry and ground height |
| js/walk.js | The walk: steps, GPS, stations (memory / task / find / call / sprint), rewards, saving |
| js/map.js | Real streets route (OpenStreetMap / Overpass / OSRM, no API key) and the 2D walk map |
| js/sensors.js | Step detector, GPS, camera permission, compass, screen wake lock |
| js/camera.js | In-game camera (viewfinder + photo) |
| js/audio.js | Sound effects, vibration, voices (phone's built-in voice) |
| js/ui.js | Screen router, toast, modal, speech bubble |
| js/state.js | Saved game (localStorage key `vcrg_v2`) |
| js/vendor/ | three.js r170 (GLTFLoader included). No CDN needed |
| assets/player.glb | Player model from v4 (animations: Idle_9, Walking, Running, Mirror_Viewing) |

## Ported from v10
Real-street route + map, step counting, GPS distance, stations along the route, calls with replies, sprints,
beeps/vibration when close, comments on real places and street names, pause/stop, rewards, clues, chapter progress, saving.

## Not ported yet (next steps)
- Object recognition for photo tasks (v10 used coco-ssd) – now any photo counts
- AR search with WebXR on Android, camera lenses (hidden / echo), film
- Kokoro free on-device AI voices (now the phone's built-in voice)
- Interiors, shops, quests, friendship hearts, energy, notice board, journal/bag, character creator
- Story cinematics, chapter-clear scenes, Bokeh (cat) model
- PWA (manifest + service worker) for "add to home screen"
- Real art: everything visual waits for the design language decision

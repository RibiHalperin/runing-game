# A Very Cool Running Game – v2.1

v2.1 = the v10 game (24.11.2026), **exactly the same look and features**, split into organized files.
Nothing was redesigned. The only real change: the player model is a file (assets/player.glb) instead of text inside the HTML.

## Run it
- Phone: GitHub Pages (https://ribihalperin.github.io/runing-game/). GPS, camera and steps need https.
- Computer: in this folder run `python3 -m http.server 8000` and open http://localhost:8000

## Files (loaded in this order by index.html)
| File | What's inside |
|---|---|
| css/style.css | All styling (v10) |
| assets/player.glb | Player model (Idle_9, Walking, Running, Mirror_Viewing) |
| assets/town-bin.js | OPTIONAL Meshy diorama town (empty now) |
| assets/bokeh-glb.js | OPTIONAL Bokeh 3D model (empty now) |
| js/config.js | Asset paths |
| data/story.js | Story, characters, chapters, walks, shops, lines – DRAFT, edit freely |
| js/art.js | All 2D art drawn in code (SVG) |
| js/world3d.js | 3D town engine (WebGL), layout, buildings, interiors, GLB loader |
| js/music.js | Generative music |
| js/realmap.js | Real-street route + walk map |
| js/camera.js | Camera, AR search, object recognition, WebXR |
| js/voices.js | Voices (phone / Kokoro / cloud) |
| js/core.js | State, helpers, sensors, screens, walk engine, settings, boot |
| js/systems.js | Stages, quests, friendship, energy, shops, cinematics, guide |
| js/flow-v9.js | v9 flow: opening, cat Bokeh, conversations, HUD, bag (Quests/Folder/Walking/Settings) |
| js/fixes-v10.js | v10 playtest fixes |

Note: later files still override some functions from earlier ones (that's how v9/v10 were built).
When you change a behaviour, search all files for the function name and edit the LAST definition.

## Adding new models (Meshy etc.)
The engine already loads animated GLB characters (the player) and the packed Meshy town.
New models are added one by one in js/world3d.js – ask Claude to wire each new asset in.
Put model files in assets/ (GLB). Keep each under a few MB so the phone loads fast.

## Safety
No API keys in the code. Cloud voices (OpenAI / ElevenLabs) only work if a player types their own key in Settings,
and that key stays on their phone (localStorage). Maps use free OpenStreetMap services with no key.

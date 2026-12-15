// TOWN LAYOUT — placeholder (זמני).
// Positions are in metres. x = east/west, z = north/south. The town square is at 0,0.
// The look of buildings is temporary until the design language is decided.
// When real models exist, set `model: 'assets/<file>.glb'` on a building and the game loads it instead of the box.

export const TOWN = {
  size: 70,            // half-width of the island
  water: -0.3,

  buildings: [
    { id: 'bakery',    x: 10,  z: -11, w: 6, d: 5, h: 4,   roof: '#c8744a', label: "Martha's Bakery" },
    { id: 'library',   x: -11, z: -10, w: 6, d: 5, h: 4.5, roof: '#4f8f8a', label: 'Library' },
    { id: 'hall',      x: 0,   z: -18, w: 9, d: 6, h: 6,   roof: '#7a6a9a', label: 'Town Hall' },
    { id: 'antiques',  x: 13,  z: 7,   w: 5, d: 5, h: 4,   roof: '#c99a4a', label: "Wren's Antiques" },
    { id: 'store',     x: -13, z: 7,   w: 5, d: 5, h: 4,   roof: '#b56a7a', label: "Hartley's General Store" },
    { id: 'holt',      x: 18,  z: -3,  w: 4, d: 4, h: 3.5, roof: '#a85a4a', label: 'The Holt House' },
    { id: 'lodge',     x: -18, z: -3,  w: 4, d: 4, h: 3.5, roof: '#8a6a8a', label: "Silas's Lodge" },
    { id: 'home',      x: 0,   z: 18,  w: 6, d: 5, h: 4.5, roof: '#6f9a55', label: "Grandma Nora's House" },
  ],

  landmarks: [
    { id: 'fountain', x: 0,   z: 0,   kind: 'fountain', label: 'Fountain' },
    { id: 'board',    x: 5,   z: 5,   kind: 'board',    label: 'Notice Board' },
    { id: 'mill',     x: 0,   z: -46, kind: 'tower',    label: 'Windmill' },
    { id: 'light',    x: 60,  z: -8,  kind: 'tower',    label: 'Lighthouse' },
    { id: 'clock',    x: 0,   z: 46,  kind: 'tower',    label: 'Clock Tower' },
  ],

  // who stands where (NPC ids come from data/story.js)
  npcs: [
    { id: 'moss',  x: 3.2,  z: 12.5 },
    { id: 'dot',   x: -3.5, z: 4.5 },
    { id: 'miri',  x: 8,    z: -6 },
    { id: 'fennel',x: -10,  z: 4 },
  ],

  playerStart: { x: 0, z: 8 },
};

// Saved game state (localStorage). One object, S.
const KEY = 'vcrg_v2';

function fresh() {
  return {
    name: '',
    onboarded: false,
    coins: 20,
    film: 5,
    ch: 0,          // chapter index in CHAPTERS
    wi: 0,          // walk index inside the chapter
    done: {},       // finished story walks, "ch_wi": 1
    clues: [],
    hist: [],       // past walks
    totalSteps: 0,
    totalMin: 0,
    set: { stride: 0.7, sens: 1, sound: 1, voice: 1, demo: 0 },
  };
}

export let S = fresh();
try {
  const o = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (o) { const f = fresh(); S = Object.assign(f, o); S.set = Object.assign(f.set, o.set || {}); }
} catch (e) { /* private mode etc. */ }

export function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
export function resetGame() { S = fresh(); save(); location.reload(); }
export const playerName = () => S.name || 'friend';

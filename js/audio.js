// Sound effects (generated, no files), vibration, and voices (the phone's built-in voice).
// Later: Kokoro (free on-device AI voice) can plug into speak() without changing the rest.
import { S } from './state.js';
import { VOICE } from '../data/story.js';
import { clamp } from './util.js';

let AC = null;
export function unlockAudio() {
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {}
}

const SOUNDS = {
  coin: [[1568, 0, .09], [2093, .05, .16]],
  ok: [[784, 0, .18], [988, .09, .18], [1175, .18, .32]],
  tap: [[880, 0, .05]],
  magic: [[523, 0, .35], [659, .1, .35], [784, .2, .35], [1047, .3, .6], [1319, .42, .7]],
  shut: [[2400, 0, .03], [1200, .03, .05]],
  no: [[392, 0, .18], [330, .12, .25]],
  ring: [[1046, 0, .12], [1318, .15, .12], [1046, .5, .12], [1318, .65, .12]],
  near: [[1760, 0, .06]],
};

export function snd(t) {
  if (!S.set.sound) return;
  try {
    unlockAudio(); if (!AC) return;
    const n = AC.currentTime;
    (SOUNDS[t] || []).forEach(([f, d, l]) => {
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = t === 'shut' ? 'square' : 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, n + d);
      g.gain.linearRampToValueAtTime(t === 'shut' ? .04 : .11, n + d + .012);
      g.gain.exponentialRampToValueAtTime(.0008, n + d + l);
      o.connect(g); g.connect(AC.destination); o.start(n + d); o.stop(n + d + l + .05);
    });
  } catch (e) {}
}

export function haptic(p = 30) { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} }

// ---- voices ----
const hasTTS = 'speechSynthesis' in window;
let VOICES = [];
function loadVoices() { try { VOICES = speechSynthesis.getVoices(); } catch (e) {} }
if (hasTTS) { loadVoices(); try { speechSynthesis.onvoiceschanged = loadVoices; } catch (e) {} }
function pickVoice() {
  const en = VOICES.filter(v => /^en/i.test(v.lang));
  return en.find(v => /Samantha|Karen|Moira|Tessa|Serena|Google US English/i.test(v.name)) || en.find(v => /en-US/i.test(v.lang)) || en[0] || null;
}
const clean = t => t.replace(/\*[^*]*\*/g, '').replace(/…|\.\.\./g, ', ').replace(/\p{Extended_Pictographic}/gu, '');

export function speak(who, text) {
  if (!S.set.voice || !text || !hasTTS) return;
  stopSpeak();
  try {
    const v = pickVoice(), [pitch, rate] = VOICE[who] || [1, 1];
    const u = new SpeechSynthesisUtterance(clean(text));
    if (v) u.voice = v; u.lang = v ? v.lang : 'en-US';
    u.pitch = clamp(pitch, 0, 2); u.rate = rate;
    speechSynthesis.speak(u);
  } catch (e) {}
}
export function stopSpeak() { try { hasTTS && speechSynthesis.cancel(); } catch (e) {} }

// iOS/Android only allow sound after the first touch
function firstTouch() {
  unlockAudio();
  try { if (hasTTS) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch (e) {}
}
document.addEventListener('touchstart', firstTouch, { once: true, passive: true });
document.addEventListener('click', firstTouch, { once: true });

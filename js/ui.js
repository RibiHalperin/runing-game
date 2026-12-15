// Screens, toast, modal, speech bubble.
import { $, $$, esc } from './util.js';
import { speak, stopSpeak } from './audio.js';
import { NPCS } from '../data/story.js';

// Each screen registers: show (called on enter) and optional hide (called on leave).
const SCREENS = {};
let cur = null;
export const curScreen = () => cur;

export function screen(id, show, hide) { SCREENS[id] = { show, hide }; }

export function go(id, ...args) {
  if (cur && SCREENS[cur] && SCREENS[cur].hide) SCREENS[cur].hide();
  stopSpeak(); closeModal(); hideBubble();
  cur = id;
  $$('.scr').forEach(s => s.classList.toggle('on', s.id === id));
  const s = SCREENS[id]; s && s.show && s.show(...args);
}

export function toast(t, ms = 2800) {
  const e = $('#toast'); e.textContent = t; e.classList.add('on');
  clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove('on'), ms);
}

export function modal(html) {
  const m = $('#modal'); m.classList.add('on'); $('#mIn').innerHTML = html; return $('#mIn');
}
export function closeModal() { const m = $('#modal'); m && m.classList.remove('on'); }
export const modalOpen = () => $('#modal').classList.contains('on');

// a character portrait placeholder: a coloured circle with an initial
const PCOL = { bokeh: '#e8b04a', moss: '#e08a3c', fennel: '#7fae60', miri: '#e06a50', zalman: '#6a86b0', dot: '#3f5f96', petunia: '#8a8fa8', twins: '#e9b23c', noni: '#4a6a8a', lou: '#8a6a4c', pim: '#5a5a8a', grandma: '#b07a9a' };
export function portrait(who) {
  const n = NPCS[who] || { name: '?' };
  return `<span class="pf" style="background:${PCOL[who] || '#999'}">${esc(n.name[0])}</span>`;
}

// line of dialogue in a card, with a replay-voice button
export function lineHTML(who, text) {
  const n = NPCS[who] || { name: who };
  return `<div class="line">${portrait(who)}<div><b>${esc(n.name)}</b><p>${esc(text)}</p></div>
  <button class="ib say" data-who="${who}" data-t="${esc(text)}" aria-label="Play voice">🔊</button></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('.say'); if (b) speak(b.dataset.who, b.dataset.t); });

// floating bubble at the bottom of a screen (world + walk)
let bubT, typeT;
export function bubble(who, text, ms = 7000) {
  const n = NPCS[who] || { name: who };
  const b = $('#bub'); $('#bubF').innerHTML = portrait(who); $('#bubN').textContent = n.name;
  const el = $('#bubT'); el.textContent = ''; let k = 0;
  clearInterval(typeT); typeT = setInterval(() => { el.textContent = text.slice(0, ++k); if (k >= text.length) clearInterval(typeT); }, 22);
  b.classList.add('on'); clearTimeout(bubT); bubT = setTimeout(() => b.classList.remove('on'), ms + text.length * 30);
  speak(who, text);
}
export function hideBubble() { $('#bub').classList.remove('on'); }

// Entry point. Loads every module, then opens the title screen.
import './screens.js';
import { go } from './ui.js';
import { Walk } from './walk.js';
import { Cam } from './camera.js';
import { $ } from './util.js';

// Android back gesture / browser back: close what's open instead of leaving the game
history.pushState(null, '', location.href);
addEventListener('popstate', () => {
  history.pushState(null, '', location.href);
  if ($('#cam').classList.contains('on')) return Cam.close();
  if ($('#modal').classList.contains('on')) return $('#modal').classList.remove('on');
  const cur = document.querySelector('.scr.on');
  if (!cur) return;
  if (cur.id === 'sWalk' && Walk.on) return $('#bStop').click();
  if (['sSetup', 'sEnd'].includes(cur.id)) return go('sWorld');
});

go('sTitle');

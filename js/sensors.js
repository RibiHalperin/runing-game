// Phone sensors: steps (motion), location (GPS), camera permission, compass heading.
import { S } from './state.js';

export const Sens = { motion: '?', geo: '?', cam: '?', motionSeen: false };

// ---- step detector: smooths the acceleration and counts peaks ----
const st = { mf: 9.8, mb: 9.8, armed: false, last: 0, attached: false };
const stepListeners = [];
export const onStep = fn => stepListeners.push(fn);

function onMotion(e) {
  const a = e.accelerationIncludingGravity; if (!a || a.x == null) return;
  Sens.motionSeen = true; Sens.motion = 'ok';
  const m = Math.hypot(a.x, a.y, a.z);
  st.mf += (m - st.mf) * .3; st.mb += (st.mf - st.mb) * .025;
  const d = st.mf - st.mb, th = [1.5, 1.05, .72][S.set.sens] || 1.05, now = performance.now();
  if (!st.armed && d > th && now - st.last > 290) { st.armed = true; st.last = now; stepListeners.forEach(f => f()); }
  else if (st.armed && d < th * .2) st.armed = false;
}
export function attachMotion() { if (st.attached) return; st.attached = true; window.addEventListener('devicemotion', onMotion); }

// iPhone needs an explicit permission tap for motion + compass
export async function askMotion() {
  try {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      const r = await DeviceMotionEvent.requestPermission(); if (r !== 'granted') { Sens.motion = 'no'; return; }
    }
    try { if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') await DeviceOrientationEvent.requestPermission(); } catch (e) {}
    attachMotion(); Head.attach();
    await new Promise(r => setTimeout(r, 1200));
    Sens.motion = Sens.motionSeen ? 'ok' : 'none';
  } catch (e) { Sens.motion = 'no'; }
}

export function askGeo() {
  return new Promise(res => {
    if (!navigator.geolocation) { Sens.geo = 'none'; return res(); }
    navigator.geolocation.getCurrentPosition(() => { Sens.geo = 'ok'; res(); },
      err => { Sens.geo = err && err.code === 1 ? 'no' : 'none'; res(); }, { enableHighAccuracy: true, timeout: 12000 });
  });
}

export async function askCam() {
  try { const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); s.getTracks().forEach(t => t.stop()); Sens.cam = 'ok'; }
  catch (e) { Sens.cam = 'no'; }
}

// compass heading in degrees (null until the phone gives one)
export const Head = {
  v: null, attached: false,
  attach() {
    if (this.attached) return; this.attached = true;
    const h = e => {
      let v = null;
      if (e.webkitCompassHeading != null) v = e.webkitCompassHeading;
      else if (e.alpha != null) v = 360 - e.alpha;
      if (v != null) this.v = (v + 360) % 360;
    };
    window.addEventListener('deviceorientationabsolute', h); window.addEventListener('deviceorientation', h);
  },
};

// keep the screen awake during a walk
let lock = null;
export async function wakeOn() { try { lock = await navigator.wakeLock.request('screen'); } catch (e) {} }
export function wakeOff() { try { lock && lock.release(); } catch (e) {} lock = null; }

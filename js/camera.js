// The in-game camera: live viewfinder from the phone's back camera, take a photo.
// Next steps (from the old version, not ported yet): object recognition for "photograph something round",
// AR search with WebXR on Android, and lenses (hidden / echo).
import { $ } from './util.js';
import { snd, haptic } from './audio.js';

export const Cam = {
  stream: null, onShot: null,

  async open(title, onShot) {
    this.onShot = onShot; $('#camT').textContent = title || 'Camera'; $('#cam').classList.add('on');
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
      const v = $('#camV'); v.srcObject = this.stream; await v.play().catch(() => {});
      $('#camErr').textContent = '';
    } catch (e) { $('#camErr').textContent = 'No camera here. Tap the shutter to continue anyway.'; }
  },

  shoot() {
    snd('shut'); haptic(40);
    let photo = null;
    try {
      const v = $('#camV'); if (v.videoWidth) {
        const c = document.createElement('canvas'), s = 480 / Math.max(v.videoWidth, v.videoHeight);
        c.width = v.videoWidth * s; c.height = v.videoHeight * s; c.getContext('2d').drawImage(v, 0, 0, c.width, c.height);
        photo = c.toDataURL('image/jpeg', .7);
      }
    } catch (e) {}
    const cb = this.onShot; this.close(); cb && cb(photo);
  },

  close() {
    try { this.stream && this.stream.getTracks().forEach(t => t.stop()); } catch (e) {}
    this.stream = null; $('#cam').classList.remove('on');
  },
};

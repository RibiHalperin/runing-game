// The 3D town: renderer, player (GLB with animations), joystick, follow camera, NPCs.
// Uses three.js (js/vendor). The loop only runs while the town screen is open, to save battery.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { buildTown, heightAt } from './town.js';
import { TOWN } from '../data/town.js';
import { NPCS } from '../data/story.js';
import { $, clamp } from './util.js';

const PLAYER_HEIGHT = 1.6;   // metres
const WALK = 3.2, RUN = 6;   // metres per second

export const World = {
  ready: false, running: false,
  player: { x: TOWN.playerStart.x, z: TOWN.playerStart.z, yaw: Math.PI, spd: 0 },
  camYaw: 0, camPitch: .42, camDist: 8,
  near: null,            // NPC id the player is standing next to
  onNear: null,          // callback(id|null)

  async init(host) {
    if (this.ready) { host.appendChild(this.renderer.domElement); return; }
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    r.setPixelRatio(Math.min(2, devicePixelRatio || 1)); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(r.domElement); r.domElement.className = 'world3d';

    const sc = this.scene = new THREE.Scene();
    sc.background = new THREE.Color('#cfe0e6'); sc.fog = new THREE.Fog('#cfe0e6', 45, 140);
    this.camera = new THREE.PerspectiveCamera(50, 1, .1, 400);

    sc.add(new THREE.HemisphereLight('#fff6e8', '#7a8a6a', 1.4));
    const sun = this.sun = new THREE.DirectionalLight('#fff1d6', 2.2);
    sun.position.set(18, 30, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -25, right: 25, top: 25, bottom: -25, near: 1, far: 80 });
    sc.add(sun, sun.target);

    this.loader = new GLTFLoader();
    this.town = buildTown(sc, this.loader);
    this.makeNPCs();
    await this.loadPlayer();
    this.makeLabels(host);
    this.controls(host);
    addEventListener('resize', () => this.resize());
    this.ready = true;
  },

  async loadPlayer() {
    const gltf = await this.loader.loadAsync('assets/player.glb');
    const m = gltf.scene;
    m.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    const box = new THREE.Box3().setFromObject(m), h = box.max.y - box.min.y || 1;
    m.scale.setScalar(PLAYER_HEIGHT / h); m.position.y = -box.min.y * (PLAYER_HEIGHT / h);
    const holder = this.playerObj = new THREE.Group(); holder.add(m); this.scene.add(holder);
    this.mixer = new THREE.AnimationMixer(m);
    this.actions = {};
    gltf.animations.forEach(c => { this.actions[c.name.toLowerCase()] = this.mixer.clipAction(c); });
    this.play('idle_9');
  },

  // cross-fade between animation clips: idle_9 / walking / running / mirror_viewing
  play(name, rate = 1) {
    const a = this.actions[name]; if (!a) return;
    a.timeScale = rate;
    if (this.cur === name) return;
    const prev = this.actions[this.cur];
    a.reset().play(); if (prev) a.crossFadeFrom(prev, .25, false);
    this.cur = name;
  },

  makeNPCs() {
    this.npcs = TOWN.npcs.map(n => {
      const grp = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(.35, .8, 4, 8), new THREE.MeshLambertMaterial({ color: '#c9b79a', flatShading: true }));
      body.position.y = .75;
      const head = new THREE.Mesh(new THREE.SphereGeometry(.3, 10, 8), new THREE.MeshLambertMaterial({ color: '#f0d2b4', flatShading: true }));
      head.position.y = 1.55;
      [body, head].forEach(m => { m.castShadow = true; grp.add(m); });
      grp.position.set(n.x, heightAt(n.x, n.z), n.z); this.scene.add(grp);
      this.town.colliders.push({ x: n.x, z: n.z, r: .6 });
      return { ...n, obj: grp };
    });
  },

  // names floating above buildings and people (HTML, projected every frame)
  makeLabels(host) {
    const wrap = this.labelWrap = document.createElement('div'); wrap.className = 'labels'; host.appendChild(wrap);
    const items = this.town.labels.map(l => ({ ...l, kind: 'place' }))
      .concat(this.npcs.map(n => ({ id: n.id, text: (NPCS[n.id] || {}).name || n.id, pos: new THREE.Vector3(n.x, heightAt(n.x, n.z) + 2.2, n.z), kind: 'npc' })));
    this.labels = items.map(it => { const d = document.createElement('div'); d.className = 'lbl ' + it.kind; d.textContent = it.text; wrap.appendChild(d); return { ...it, el: d }; });
  },

  controls(host) {
    // joystick
    const joy = $('#joy'), knob = $('#joyK'); this.joy = { x: 0, y: 0 };
    let jid = null, cx = 0, cy = 0;
    const R = 46;
    joy.addEventListener('pointerdown', e => { jid = e.pointerId; joy.setPointerCapture(jid); const b = joy.getBoundingClientRect(); cx = b.left + b.width / 2; cy = b.top + b.height / 2; move(e); });
    const move = e => {
      if (e.pointerId !== jid) return;
      let dx = e.clientX - cx, dy = e.clientY - cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; }
      knob.style.transform = `translate(${dx}px,${dy}px)`; this.joy = { x: dx / R, y: dy / R };
    };
    const end = e => { if (e.pointerId !== jid) return; jid = null; knob.style.transform = ''; this.joy = { x: 0, y: 0 }; };
    joy.addEventListener('pointermove', move); joy.addEventListener('pointerup', end); joy.addEventListener('pointercancel', end);

    // drag on the world to turn the camera
    const cv = this.renderer.domElement; let px = null, py = null, did = null;
    cv.addEventListener('pointerdown', e => { did = e.pointerId; px = e.clientX; py = e.clientY; this.dragging = true; });
    cv.addEventListener('pointermove', e => {
      if (e.pointerId !== did) return;
      this.camYaw -= (e.clientX - px) * .006; this.camPitch = clamp(this.camPitch + (e.clientY - py) * .004, .15, 1.1);
      px = e.clientX; py = e.clientY;
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => cv.addEventListener(k, e => { if (e.pointerId === did) { did = null; this.dragging = false; } }));
    cv.addEventListener('wheel', e => { this.camDist = clamp(this.camDist + e.deltaY * .01, 5, 20); }, { passive: true });

    // keyboard (for testing on a computer)
    this.keys = {};
    addEventListener('keydown', e => { this.keys[e.key.toLowerCase()] = 1; });
    addEventListener('keyup', e => { this.keys[e.key.toLowerCase()] = 0; });
  },

  resize() {
    if (!this.renderer) return;
    const c = this.renderer.domElement.parentElement; if (!c) return;
    const w = c.clientWidth, h = c.clientHeight; if (!w || !h) return;
    this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  },

  start() {
    if (this.running) return; this.running = true; this.resize();
    this.clock = new THREE.Clock();
    const loop = () => { if (!this.running) return; this.raf = requestAnimationFrame(loop); this.frame(Math.min(.05, this.clock.getDelta())); };
    loop();
  },
  stop() { this.running = false; cancelAnimationFrame(this.raf); this.joy = { x: 0, y: 0 }; },

  frame(dt) {
    const P = this.player, k = this.keys || {};
    // input → direction relative to the camera
    let ix = this.joy.x, iy = this.joy.y;
    if (k.w || k.arrowup) iy = -1; if (k.s || k.arrowdown) iy = 1; if (k.a || k.arrowleft) ix = -1; if (k.d || k.arrowright) ix = 1;
    const mag = Math.min(1, Math.hypot(ix, iy));
    const run = mag > .92 || k.shift;
    const target = mag > .12 ? (run ? RUN : WALK * mag / .92) : 0;
    P.spd += (target - P.spd) * Math.min(1, dt * 8);
    if (mag > .12) {
      const want = Math.atan2(ix, iy) + this.camYaw;  // joystick up = away from the camera
      let d = ((want - P.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI; P.yaw += d * Math.min(1, dt * 10);
    }
    if (P.spd > .05) {
      let nx = P.x + Math.sin(P.yaw) * P.spd * dt, nz = P.z + Math.cos(P.yaw) * P.spd * dt;
      // push out of colliders, stay on the island
      for (const c of this.town.colliders) { const dx = nx - c.x, dz = nz - c.z, d = Math.hypot(dx, dz), m = c.r + .35; if (d < m && d > 0) { nx = c.x + dx / d * m; nz = c.z + dz / d * m; } }
      if (this.town.islandD(nx, nz) < -3) { P.x = nx; P.z = nz; }
    }
    // animation
    if (P.spd < .3) this.play('idle_9'); else if (P.spd > 4.4) this.play('running', P.spd / 6); else this.play('walking', clamp(P.spd / 2.2, .6, 1.6));
    this.mixer && this.mixer.update(dt);
    const y = heightAt(P.x, P.z);
    this.playerObj.position.set(P.x, y, P.z); this.playerObj.rotation.y = P.yaw;

    // follow camera (drifts behind the player when walking)
    if (P.spd > .5 && !this.dragging) { let d = ((P.yaw + Math.PI - this.camYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI; this.camYaw += d * dt * .6; }
    const cam = this.camera, tgt = this._t || (this._t = new THREE.Vector3()), dir = this._d || (this._d = new THREE.Vector3());
    tgt.set(P.x, y + 1.1, P.z);
    dir.set(Math.sin(this.camYaw) * Math.cos(this.camPitch), Math.sin(this.camPitch), Math.cos(this.camYaw) * Math.cos(this.camPitch));
    // don't let the camera go inside a building: pull it in front of whatever is in the way
    let cd = this.camDist; const ray = this._ray || (this._ray = new THREE.Raycaster());
    ray.set(tgt, dir); ray.far = cd; const hit = ray.intersectObjects(this.town.solids, false)[0];
    if (hit) cd = Math.max(1.5, hit.distance - .4);
    this.cdNow = this.cdNow == null ? cd : this.cdNow + (cd - this.cdNow) * Math.min(1, dt * (cd < this.cdNow ? 20 : 3));
    cam.position.copy(tgt).addScaledVector(dir, this.cdNow);
    cam.lookAt(tgt);
    this.sun.position.set(P.x + 18, 30, P.z + 12); this.sun.target.position.set(P.x, 0, P.z);

    // NPCs look at you when you're close; who is near?
    let near = null, best = 3.2;
    this.npcs.forEach(n => { const d = Math.hypot(n.x - P.x, n.z - P.z); if (d < 8) n.obj.rotation.y = Math.atan2(P.x - n.x, P.z - n.z); if (d < best) { best = d; near = n.id; } });
    if (near !== this.near) { this.near = near; this.onNear && this.onNear(near); }

    this.renderer.render(this.scene, cam);
    this.updateLabels();
  },

  updateLabels() {
    const w = this.renderer.domElement.clientWidth, h = this.renderer.domElement.clientHeight, v = new THREE.Vector3();
    const P = this.player;
    this.labels.forEach(l => {
      v.copy(l.pos).project(this.camera);
      const d = Math.hypot(l.pos.x - P.x, l.pos.z - P.z);
      const show = v.z < 1 && d < (l.kind === 'npc' ? 14 : 40);
      l.el.style.display = show ? '' : 'none';
      if (show) l.el.style.transform = `translate(-50%,-100%) translate(${(v.x * .5 + .5) * w}px,${(-v.y * .5 + .5) * h}px)`;
    });
  },
};

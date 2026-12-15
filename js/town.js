// Builds the placeholder town from data/town.js.
// Everything here is temporary geometry (boxes, cones) in neutral colours, until the design language is decided.
// A building with `model` set in data/town.js is loaded from that GLB file instead.
import * as THREE from 'three';
import { TOWN } from '../data/town.js';

const smooth = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const IS = TOWN.size, IR = 16;
// signed distance to the rounded-square island edge (negative = inside)
const islandD = (x, z) => {
  const qx = Math.abs(x) - (IS - IR), qz = Math.abs(z) - (IS - IR);
  return Math.hypot(Math.max(qx, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qz), 0) - IR;
};

// ground height at a point (gentle hills, flat town centre, slopes down into the sea)
export function heightAt(x, z) {
  const r = Math.hypot(x, z);
  let h = (.35 * Math.sin(x * .13) * Math.cos(z * .11) + .25 * Math.sin(x * .05 + z * .07)) * smooth(8, 22, r);
  h += 1.4 * (1 - smooth(4, 16, Math.hypot(x, z + 46)));   // windmill hill
  h += 2.2 * (1 - smooth(3, 9, Math.hypot(x - 60, z + 8)));  // lighthouse cliff
  const d = islandD(x, z);
  h -= smooth(-6, 4, d) * 3;                                  // beach slope into the water
  return h;
}

const mat = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, flatShading: true, ...o });

export function buildTown(scene, gltfLoader) {
  const g = new THREE.Group(); scene.add(g);
  const colliders = []; // {x,z,r} circles the player can't walk into
  const solids = [];    // meshes the camera must not go through

  // ---- ground ----
  const S = IS * 2 + 40, N = 120;
  const geo = new THREE.PlaneGeometry(S, S, N, N); geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position, col = [];
  const grass = new THREE.Color('#9fb27a'), grass2 = new THREE.Color('#8ea46c'), sand = new THREE.Color('#e3d3a8');
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), h = heightAt(x, z); pos.setY(i, h);
    const c = (islandD(x, z) > -7 ? sand : (Math.sin(x * .7) * Math.cos(z * .6) > .2 ? grass2 : grass)).clone();
    col.push(c.r, c.g, c.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); geo.computeVertexNormals();
  const ground = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
  ground.receiveShadow = true; g.add(ground);

  const sea = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshLambertMaterial({ color: '#7fb3c4', transparent: true, opacity: .92 }));
  sea.rotation.x = -Math.PI / 2; sea.position.y = TOWN.water; g.add(sea);

  // ---- paths from the square to every door ----
  const pathMat = mat('#d9c9a0');
  const path = (x1, z1, x2, z2, w = 1.8) => {
    const len = Math.hypot(x2 - x1, z2 - z1), steps = Math.ceil(len / 2);
    for (let i = 0; i < steps; i++) {
      const t0 = i / steps, t1 = (i + 1) / steps;
      const ax = x1 + (x2 - x1) * t0, az = z1 + (z2 - z1) * t0, bx = x1 + (x2 - x1) * t1, bz = z1 + (z2 - z1) * t1;
      const seg = new THREE.Mesh(new THREE.PlaneGeometry(w, Math.hypot(bx - ax, bz - az) + .2), pathMat);
      seg.rotation.x = -Math.PI / 2; seg.rotation.z = Math.atan2(bx - ax, bz - az);
      const mx = (ax + bx) / 2, mz = (az + bz) / 2; seg.position.set(mx, heightAt(mx, mz) + .04, mz); seg.receiveShadow = true; g.add(seg);
    }
  };

  // ---- buildings ----
  const labels = [];
  TOWN.buildings.forEach(b => {
    const bg = new THREE.Group(); const y0 = heightAt(b.x, b.z);
    bg.position.set(b.x, y0, b.z); bg.rotation.y = Math.atan2(-b.x, -b.z); // door faces the square
    if (b.model && gltfLoader) {
      gltfLoader.load(b.model, gl => { gl.scene.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } }); bg.add(gl.scene); });
    } else {
      const body = new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, b.d), mat('#efe6d6')); body.position.y = b.h / 2;
      const roof = new THREE.Mesh(new THREE.ConeGeometry(Math.max(b.w, b.d) * .78, b.h * .55, 4), mat(b.roof));
      roof.position.y = b.h + b.h * .27; roof.rotation.y = Math.PI / 4;
      const door = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.9, .1), mat('#7a5a40')); door.position.set(0, .95, b.d / 2 + .02);
      [body, roof].forEach(m => { m.castShadow = m.receiveShadow = true; bg.add(m); solids.push(m); }); bg.add(door);
    }
    g.add(bg);
    colliders.push({ x: b.x, z: b.z, r: Math.max(b.w, b.d) * .62 });
    const dl = Math.hypot(b.x, b.z) || 1, k = b.d / 2 + 1.2;
    path(0, 0, b.x - b.x / dl * k, b.z - b.z / dl * k);
    labels.push({ id: b.id, text: b.label, pos: new THREE.Vector3(b.x, y0 + b.h * 1.75, b.z) });
  });

  // ---- landmarks ----
  TOWN.landmarks.forEach(l => {
    const y0 = heightAt(l.x, l.z); let m;
    if (l.kind === 'fountain') {
      m = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, .6, 10), mat('#cfc4b0')); base.position.y = .3;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, .1, 10), mat('#8cc3d2')); water.position.y = .6;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(.3, .5, 1.8, 8), mat('#cfc4b0')); top.position.y = 1.2;
      [base, water, top].forEach(x => { x.castShadow = true; m.add(x); });
      colliders.push({ x: l.x, z: l.z, r: 2.6 });
    } else if (l.kind === 'board') {
      m = new THREE.Group();
      const p = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, .15), mat('#a07a50')); p.position.y = 1.6;
      const legs = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1, .1), mat('#7a5a40')); legs.position.y = .5;
      m.add(p, legs); colliders.push({ x: l.x, z: l.z, r: 1 });
    } else {
      m = new THREE.Group();
      const t = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 2, 9, 8), mat('#e8dfcf')); t.position.y = 4.5;
      const r = new THREE.Mesh(new THREE.ConeGeometry(2.2, 2.6, 8), mat('#a86a5a')); r.position.y = 10.3;
      [t, r].forEach(x => { x.castShadow = true; m.add(x); solids.push(x); }); colliders.push({ x: l.x, z: l.z, r: 2.4 });
    }
    m.position.set(l.x, y0, l.z); g.add(m);
    if (l.kind === 'tower') path(0, 0, l.x * .9, l.z * .9, 1.4);
    labels.push({ id: l.id, text: l.label, pos: new THREE.Vector3(l.x, y0 + (l.kind === 'tower' ? 13 : 3.2), l.z) });
  });

  // ---- trees (scattered, away from paths and buildings) ----
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const trunk = mat('#7a5a40'), leaves = [mat('#6f8f55'), mat('#7f9a5c'), mat('#5f7f4a')];
  const tooClose = (x, z) => colliders.some(c => Math.hypot(c.x - x, c.z - z) < c.r + 3) || Math.hypot(x, z) < 14;
  for (let i = 0; i < 140; i++) {
    const x = (rnd() * 2 - 1) * (IS - 6), z = (rnd() * 2 - 1) * (IS - 6);
    if (islandD(x, z) > -6 || tooClose(x, z) || Math.abs(x) < 2.5 || Math.abs(z) < 2.5) continue;
    const s = .8 + rnd() * .7, t = new THREE.Group();
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(.15 * s, .22 * s, 1.4 * s, 5), trunk); tr.position.y = .7 * s;
    const lf = new THREE.Mesh(new THREE.ConeGeometry(1.3 * s, 3 * s, 6), leaves[i % 3]); lf.position.y = 2.6 * s;
    [tr, lf].forEach(m => { m.castShadow = true; t.add(m); });
    t.position.set(x, heightAt(x, z), z); g.add(t); colliders.push({ x, z, r: .5 * s });
  }

  return { group: g, colliders, solids, labels, islandD };
}

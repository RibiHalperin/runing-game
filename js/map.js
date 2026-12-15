// Real map: a walking loop on the player's real streets (OpenStreetMap, free, no API key).
// Ported from the old version. Coordinates inside are metres from the start point: [x east, y south].
import { clamp } from './util.js';
import { Sens } from './sensors.js';

const OVERPASS = ['https://overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter'];
const ROUTERS = ['https://routing.openstreetmap.de/routed-foot/route/v1/driving/', 'https://routing.openstreetmap.de/routed-foot/route/v1/foot/'];
export const SAMPLE = { latitude: 31.7808, longitude: 35.2163, accuracy: 10 }; // a sample town for testing on a computer

const cumOf = pts => { const c = [0]; for (let i = 1; i < pts.length; i++) c.push(c[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return c; };

export const WMap = {
  data: null, route: null, err: '', tiles: {},

  // best GPS fix within `ms`
  getPos(ms = 15000) {
    return new Promise(res => {
      if (!navigator.geolocation) return res(null);
      let done = false, best = null, wid;
      const fin = c => { if (done) return; done = true; clearTimeout(t); try { navigator.geolocation.clearWatch(wid); } catch (e) {} res(c); };
      const t = setTimeout(() => fin(best), ms);
      try {
        wid = navigator.geolocation.watchPosition(p => { Sens.geo = 'ok'; if (!best || p.coords.accuracy < best.accuracy) best = p.coords; if (p.coords.accuracy < 60) fin(p.coords); },
          e => { if (e && e.code === 1) { Sens.geo = 'no'; fin(null); } }, { enableHighAccuracy: true, maximumAge: 30000, timeout: ms });
      } catch (e) { fin(null); }
    });
  },

  // streets, parks, water and points of interest around a point; asks all mirrors, takes the first answer
  fetchOSM(lat, lon, R) {
    const q = `[out:json][timeout:25];(way["highway"~"^(footway|path|pedestrian|living_street|residential|service|unclassified|tertiary|secondary|primary|steps|track|cycleway)$"](around:${R},${lat},${lon});way["leisure"~"^(park|garden|playground|pitch)$"](around:${R},${lat},${lon});way["natural"~"^(water|wood)$"](around:${R},${lat},${lon});node["amenity"~"^(school|cafe|bench|place_of_worship|library|fountain|post_box|kindergarten)$"](around:${R},${lat},${lon});node["highway"="bus_stop"](around:${R},${lat},${lon}););out body;>;out skel qt;`;
    const ctls = [];
    const one = url => new Promise(async (res, rej) => {
      const ctl = new AbortController(); ctls.push(ctl); const t = setTimeout(() => ctl.abort(), 15000);
      try { const r = await fetch(url + '?data=' + encodeURIComponent(q), { signal: ctl.signal }); clearTimeout(t); if (!r.ok) return rej(new Error('server ' + r.status)); const js = await r.json(); js && js.elements && js.elements.length ? res(js) : rej(new Error('empty')); }
      catch (e) { clearTimeout(t); rej(new Error(e.name === 'AbortError' ? 'timeout' : 'blocked')); }
    });
    return new Promise((res, rej) => {
      let left = OVERPASS.length, last = '';
      OVERPASS.forEach(u => one(u).then(js => { ctls.forEach(c => { try { c.abort(); } catch (e) {} }); res(js); }, e => { last = e.message; if (--left === 0) rej(new Error(last)); }));
    });
  },

  // fallback: a loop from the free OSRM foot router
  async fetchLoop(lat, lon, goal) {
    const k = Math.cos(lat * Math.PI / 180) * 111320;
    let r0 = goal / (2 * Math.PI) * .78; const th0 = Math.random() * Math.PI * 2;
    for (let attempt = 0; attempt < 3; attempt++) {
      const cx = Math.cos(th0) * r0, cy = Math.sin(th0) * r0, pts = [[0, 0]];
      for (let i = 1; i < 4; i++) { const a = th0 + Math.PI + i * Math.PI / 2; pts.push([cx + Math.cos(a) * r0, cy + Math.sin(a) * r0]); }
      pts.push([0, 0]);
      const coords = pts.map(([x, y]) => `${(lon + x / k).toFixed(6)},${(lat - y / 110540).toFixed(6)}`).join(';');
      let js = null, err = '';
      for (const base of ROUTERS) {
        try { const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 12000); const r = await fetch(base + coords + '?overview=full&geometries=geojson', { signal: ctl.signal }); clearTimeout(t); if (!r.ok) { err = 'server ' + r.status; continue; } js = await r.json(); if (js.code === 'Ok' && js.routes && js.routes[0]) break; js = null; err = 'no route'; }
        catch (e) { err = e.name === 'AbortError' ? 'timeout' : 'blocked'; }
      }
      if (!js) throw new Error(err || 'router');
      const g = js.routes[0].geometry.coordinates.map(([lo, la]) => [(lo - lon) * k, -(la - lat) * 110540]);
      const cum = cumOf(g), len = cum.at(-1);
      if ((len > goal * .6 && len < goal * 1.6) || attempt === 2) return { pts: g, cum, len };
      r0 *= clamp(goal / len, .4, 2.2);
    }
  },

  // a dreamy loop when there is no map (computer, no GPS, servers down)
  fakeRoute(goal) {
    const n = 64, pts = [], r = goal / (2 * Math.PI);
    for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, w = 1 + .18 * Math.sin(a * 3) + .08 * Math.cos(a * 5); pts.push([Math.sin(a) * r * w, (1 - Math.cos(a)) * -r * w * .8]); }
    const cum = cumOf(pts), k = goal / cum.at(-1);
    return { pts: pts.map(p => [p[0] * k, p[1] * k]), cum: cum.map(c => c * k), len: goal };
  },

  // loop out and back on real streets (Dijkstra on the OSM graph), avoiding the same streets on the way back
  makeRoute(adj, nodes, P, goal) {
    const ids = Object.keys(adj); if (ids.length < 6) return null;
    let start = null, bd = 1e9;
    ids.forEach(id => { const p = P(nodes[id].lat, nodes[id].lon), d = Math.hypot(p[0], p[1]); if (d < bd) { bd = d; start = id; } });
    if (bd > 400) return null;
    const dij = (src, pen) => {
      const dist = {}, prev = {}, vis = {}; dist[src] = 0; const Q = [[0, src]];
      while (Q.length) {
        Q.sort((a, b) => a[0] - b[0]); const [d, u] = Q.shift(); if (vis[u]) continue; vis[u] = 1;
        for (const [v, w] of adj[u] || []) { const key = u < v ? u + '_' + v : v + '_' + u, nd = d + w * (pen && pen[key] ? 6 : 1); if (dist[v] == null || nd < dist[v]) { dist[v] = nd; prev[v] = u; Q.push([nd, v]); } }
        if (Q.length > 6000) Q.splice(3000);
      }
      return { dist, prev };
    };
    const path = (prev, a, b) => { const out = [b]; let c = b, g = 0; while (c !== a && prev[c] != null && g++ < 5000) { c = prev[c]; out.push(c); } return out.reverse(); };
    const A = dij(start);
    let cand = Object.keys(A.dist).filter(id => A.dist[id] > goal * .36 && A.dist[id] < goal * .52);
    if (!cand.length) cand = Object.keys(A.dist).filter(id => A.dist[id] > goal * .2 && A.dist[id] < goal * .7);
    let tgt;
    if (cand.length) tgt = cand[Math.floor(Math.random() * cand.length)];
    else { tgt = Object.keys(A.dist).sort((a, b) => A.dist[b] - A.dist[a])[0]; if (!tgt || A.dist[tgt] < 30) return null; }
    const p1 = path(A.prev, start, tgt), pen = {};
    for (let i = 0; i < p1.length - 1; i++) { const u = p1[i], v = p1[i + 1]; pen[u < v ? u + '_' + v : v + '_' + u] = 1; }
    const B = dij(tgt, pen), p2 = path(B.prev, tgt, start);
    const pts = p1.concat(p2.slice(1)).map(id => P(nodes[id].lat, nodes[id].lon)), cum = cumOf(pts);
    return { pts, cum, len: cum.at(-1) };
  },

  // everything needed for a walk; returns null + this.err on failure
  async prepare(goal, { coords = null, say = () => {} } = {}) {
    this.err = ''; this.tiles = {};
    try {
      say('Finding where you are…');
      const c = coords || await this.getPos(15000);
      if (!c) { this.err = Sens.geo === 'no' ? 'Location is blocked. Allow location for this site in the browser settings.' : "Couldn't get your location. Turn on Location, or try near a window."; return null; }
      const lat = c.latitude, lon = c.longitude, R = Math.round(clamp(goal * .55, 300, 700));
      const k = Math.cos(lat * Math.PI / 180) * 111320, P = (la, lo) => [(lo - lon) * k, -(la - lat) * 110540];
      say('Loading your streets…');
      const osmP = this.fetchOSM(lat, lon, R).then(js => ({ js }), e => ({ e }));
      const loopP = this.fetchLoop(lat, lon, goal).then(r => ({ r }), e => ({ e }));
      const A = await osmP;
      let route = null; const roads = [], green = [], water = [], pois = [];
      if (A.js) {
        const nodes = {}, adj = {};
        A.js.elements.forEach(e => { if (e.type === 'node') nodes[e.id] = e; });
        A.js.elements.forEach(e => {
          if (e.type !== 'way' || !e.nodes) return;
          const pts = e.nodes.map(id => nodes[id]).filter(Boolean).map(n => P(n.lat, n.lon)), tg = e.tags || {};
          if (tg.highway) {
            roads.push({ pts, w: /primary|secondary|tertiary/.test(tg.highway) ? 9 : /residential|unclassified|living|service/.test(tg.highway) ? 6.5 : 3.5, name: tg.name });
            for (let i = 0; i < e.nodes.length - 1; i++) {
              const a = e.nodes[i], b = e.nodes[i + 1]; if (!nodes[a] || !nodes[b]) continue;
              const pa = P(nodes[a].lat, nodes[a].lon), pb = P(nodes[b].lat, nodes[b].lon), d = Math.hypot(pa[0] - pb[0], pa[1] - pb[1]);
              (adj[a] = adj[a] || []).push([b, d]); (adj[b] = adj[b] || []).push([a, d]);
            }
          } else if (tg.natural === 'water') water.push(pts);
          else green.push({ pts, play: tg.leisure === 'playground', name: tg['name:en'] || tg.name });
        });
        A.js.elements.forEach(e => {
          if (e.type === 'node' && e.tags) { const t = e.tags, type = t.amenity === 'kindergarten' ? 'school' : t.amenity || (t.highway === 'bus_stop' ? 'bus_stop' : null); if (type) pois.push({ type, p: P(e.lat, e.lon), used: false, name: t['name:en'] || t.name }); }
        });
        green.forEach(g => { if (g.pts.length) { const c2 = g.pts.reduce((a, p) => [a[0] + p[0] / g.pts.length, a[1] + p[1] / g.pts.length], [0, 0]); pois.push({ type: g.play ? 'playground' : 'park', p: c2, used: false, name: g.name }); } });
        water.forEach(w => { if (w.pts.length) pois.push({ type: 'water', p: w.pts[0], used: false }); });
        route = this.makeRoute(adj, nodes, P, goal);
      }
      if (!route) { say('Planning a walking loop…'); const B = await loopP; if (B.r) { route = B.r; if (!roads.length) roads.push({ pts: B.r.pts, w: 6 }); } }
      if (!route) { this.err = 'The free map servers did not answer.'; return null; }
      this.data = { lat0: lat, lon0: lon, k, roads, green, water, pois, P }; this.route = route;
      return this.data;
    } catch (e) { this.err = 'Map error: ' + (e.message || e); return null; }
  },

  // point at fraction f (0..1) along the route
  at(f) {
    const r = this.route; if (!r) return null;
    const L = f * r.len; let i = 1; while (i < r.cum.length && r.cum[i] < L) i++;
    if (i >= r.pts.length) return r.pts.at(-1);
    const a = r.pts[i - 1], b = r.pts[i], t = (L - r.cum[i - 1]) / ((r.cum[i] - r.cum[i - 1]) || 1);
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  },
  me(c) { const d = this.data; return d && c ? d.P(c.latitude, c.longitude) : null; },
  nearPOI(me, r = 38) { return this.data && me ? this.data.pois.find(p => !p.used && Math.hypot(p.p[0] - me[0], p.p[1] - me[1]) < r) : null; },

  // street name (Nominatim), at most every 30 s
  async street(c) {
    if (!c || Date.now() - (this.lastRev || 0) < 30000) return null; this.lastRev = Date.now();
    try { const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${c.latitude}&lon=${c.longitude}&zoom=17&accept-language=en`); if (!r.ok) return null; const a = (await r.json()).address || {}; return { road: a.road || a.pedestrian || a.footway || null, city: a.city || a.town || a.village || null }; }
    catch (e) { return null; }
  },

  // ---- drawing: a simple top-down map that follows you ----
  draw(cv, me, stations, si, heading) {
    const x = cv.getContext('2d'), dpr = Math.min(2, devicePixelRatio || 1);
    const W = cv.clientWidth, H = cv.clientHeight; if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.fillStyle = '#efe7d6'; x.fillRect(0, 0, W, H);
    const r = this.route; if (!r || !me) return;
    const z = Math.min(W, H) / 260, X = p => W / 2 + (p[0] - me[0]) * z, Y = p => H * .58 + (p[1] - me[1]) * z;
    if (this.data) this.drawTiles(x, X, Y, me, z, W, H);
    const D = this.data;
    if (D) {
      x.lineCap = 'round'; x.lineJoin = 'round';
      D.roads.forEach(rd => { x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = Math.max(2, rd.w * z * .6); x.beginPath(); rd.pts.forEach((p, i) => i ? x.lineTo(X(p), Y(p)) : x.moveTo(X(p), Y(p))); x.stroke(); });
    }
    x.strokeStyle = '#e0a63a'; x.lineWidth = 6; x.setLineDash([2, 10]); x.lineCap = 'round';
    x.beginPath(); r.pts.forEach((p, i) => i ? x.lineTo(X(p), Y(p)) : x.moveTo(X(p), Y(p))); x.stroke(); x.setLineDash([]);
    stations.forEach((s, i) => { if (!s.p) return; x.fillStyle = i < si ? '#b7b0a0' : '#7a5ab0'; x.beginPath(); x.arc(X(s.p), Y(s.p), 9, 0, 7); x.fill(); x.fillStyle = '#fff'; x.font = '11px system-ui'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(s.icon || '•', X(s.p), Y(s.p) + .5); });
    // me
    x.save(); x.translate(X(me), Y(me));
    if (heading != null) { x.rotate(heading * Math.PI / 180); x.fillStyle = 'rgba(60,120,220,.18)'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 40, -Math.PI / 2 - .5, -Math.PI / 2 + .5); x.fill(); }
    x.restore();
    x.fillStyle = '#fff'; x.beginPath(); x.arc(X(me), Y(me), 9, 0, 7); x.fill();
    x.fillStyle = '#3a78dc'; x.beginPath(); x.arc(X(me), Y(me), 6, 0, 7); x.fill();
    if (this.data) { x.fillStyle = 'rgba(60,60,50,.6)'; x.font = '9px system-ui'; x.textAlign = 'left'; x.fillText('© OpenStreetMap', 6, H - 6); }
  },

  drawTiles(x, X, Y, me, z, W, H) {
    const D = this.data, Z = 17, n = 2 ** Z;
    const toT = (la, lo) => [(lo + 180) / 360 * n, (1 - Math.log(Math.tan(la * Math.PI / 180) + 1 / Math.cos(la * Math.PI / 180)) / Math.PI) / 2 * n];
    const fromT = (tx, ty) => { const lo = tx / n * 360 - 180, la = Math.atan(Math.sinh(Math.PI * (1 - 2 * ty / n))) * 180 / Math.PI; return [(lo - D.lon0) * D.k, -(la - D.lat0) * 110540]; };
    const hw = W / z / 2 + 60, hh = H / z / 2 + 60, la = v => D.lat0 - v / 110540, lo = v => D.lon0 + v / D.k;
    const a = toT(la(me[1] - hh), lo(me[0] - hw)), b = toT(la(me[1] + hh), lo(me[0] + hw));
    x.save(); x.globalAlpha = .55;
    for (let tx = Math.floor(a[0]); tx <= Math.floor(b[0]); tx++) for (let ty = Math.floor(a[1]); ty <= Math.floor(b[1]); ty++) {
      const key = tx + '_' + ty; let im = this.tiles[key];
      if (!im) { im = this.tiles[key] = new Image(); im.src = `https://tile.openstreetmap.org/${Z}/${tx}/${ty}.png`; }
      if (im.complete && im.naturalWidth) { const p0 = fromT(tx, ty), p1 = fromT(tx + 1, ty + 1); x.drawImage(im, X(p0), Y(p0), X(p1) - X(p0) + .5, Y(p1) - Y(p0) + .5); }
    }
    x.restore();
  },
};

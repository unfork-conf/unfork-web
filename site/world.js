// The ground: plan geometry → a lit 3D scene. Everything here is drawn from venue.js.
// Plan units: x to the east, y to the south. In 3D: X = x - CX, Z = y - CY, Y is up. One unit is roughly half a metre.
(function () {
const V = window.VENUE, T = THREE, CX = 840, CY = 620;
T.ColorManagement.legacyMode = true;
const pip = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const centre = p => { let a = 0, x = 0, y = 0; p.forEach((q, i) => { const r = p[(i + 1) % p.length], k = q[0] * r[1] - r[0] * q[1]; a += k; x += (q[0] + r[0]) * k; y += (q[1] + r[1]) * k; }); return a ? [x / 3 / a, y / 3 / a] : p[0]; };
const mix = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const canvas = document.getElementById('gl');
const R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
R.outputEncoding = T.LinearEncoding; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 20, 9000);
const small = Math.min(innerWidth, innerHeight) < 600;

// ---------- light ----------
const sun = new T.DirectionalLight(0xffffff, 1), amb = new T.HemisphereLight(0xffffff, 0x8a9a6a, .6);
sun.castShadow = true; sun.shadow.mapSize.set(small ? 2048 : 4096, small ? 2048 : 4096);
Object.assign(sun.shadow.camera, { left: -900, right: 900, top: 620, bottom: -620, near: 100, far: 3600 }); sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2;
scene.add(sun, sun.target, amb);

// hour, surroundings, sun colour, sun strength, ambient sky, ambient strength, night 0–1
const KEYS = [
  [0,  '#10292e', '#7fa6b8', .26, '#3d6470', .52, 1],
  [4,  '#17343a', '#8fb0b8', .26, '#46707a', .54, 1],
  [5.4,'#e9a08f', '#ffc6a4', .5, '#f0ccca', .7, .35],
  [7,  '#f4bfa6', '#ffe2bf', .62, '#fff0e8', .74, 0],
  [10, '#f5d3b5', '#fff0d4', .72, '#ffffff', .56, 0],
  [15, '#f5cfa9', '#ffeccb', .74, '#ffffff', .54, 0],
  [18.5,'#f0a47c','#ffcf98', .74, '#ffe4d2', .58, 0],
  [20.3,'#a35d63','#ffb798', .44, '#d2adb8', .6, .45],
  [21.8,'#1d3d45','#86a7b5', .28, '#4a7480', .56, 1],
  [24, '#10292e', '#7fa6b8', .26, '#3d6470', .52, 1]];
const col = KEYS.map(k => [1, 2, 4].map(i => new T.Color(k[i])));
const env = { hour: 6, night: 0, bg: new T.Color(), sunC: new T.Color(), ambC: new T.Color(), sunI: 1, ambI: 1, dir: new T.Vector3() };
let shadowHour = -9; const cloud = new T.Color('#8b989c'), glare = new T.Color('#ffd27a');
function setHour(h) {
  h = ((h % 24) + 24) % 24; env.hour = h;
  let i = 0; while (i < KEYS.length - 2 && KEYS[i + 1][0] <= h) i++;
  const a = KEYS[i], b = KEYS[i + 1], t = (h - a[0]) / (b[0] - a[0]);
  env.bg.copy(col[i][0]).lerp(col[i + 1][0], t); env.sunC.copy(col[i][1]).lerp(col[i + 1][1], t); env.ambC.copy(col[i][2]).lerp(col[i + 1][2], t);
  env.sunI = mix(a[3], b[3], t); env.ambI = mix(a[5], b[5], t); env.night = mix(a[6], b[6], t);
  if (env.gloom > 0) { const g = env.gloom; env.bg.lerp(cloud, Math.min(.75, g * .5) * (1 - env.night * .8)); env.sunC.lerp(cloud, Math.min(.8, g * .6) * (1 - env.night)); env.sunI *= 1 - .6 * g; env.ambI *= 1 - .1 * g; } // under clouds
  if (env.haze > 0) { const g = env.haze * (1 - env.night); env.bg.lerp(glare, g * .5); env.sunC.lerp(glare, g * .35); env.sunI *= 1 + .16 * g; } if (env.flash > 0) env.ambI += env.flash; // a heatwave, and lightning
  const day = h >= 5 && h <= 21, f = day ? (h - 5) / 16 : .35, el = day ? .42 + Math.sin(f * Math.PI) * .6 : .95, az = Math.PI * (1.05 - f * 1.1);
  env.dir.set(Math.cos(Math.PI - az) * -Math.cos(el), Math.sin(el), Math.sin(az) * Math.cos(el) * .75 + .18).normalize();
  sun.position.copy(env.dir).multiplyScalar(1800); sun.color.copy(env.sunC); sun.intensity = env.sunI; amb.color.copy(env.ambC); amb.intensity = env.ambI;
  scene.background = env.bg; townU.uBg.value.copy(env.bg); townU.uNight.value = env.night;
  const d = Math.abs(h - shadowHour); if (Math.min(d, 24 - d) > .3) { shadowHour = h; R.shadowMap.needsUpdate = true; }
}

// ---------- mesh helper: non-indexed triangles with vertex colours ----------
function Tris() { this.p = []; this.c = []; }
Tris.prototype = {
  tri(a, b, c, k) { this.p.push(...a, ...b, ...c); for (let i = 0; i < 3; i++) this.c.push(k.r, k.g, k.b); },
  quad(a, b, c, d, k) { this.tri(a, b, c, k); this.tri(a, c, d, k); },
  flat(rings, y, k) { // horizontal polygon, holes allowed
    const cl = r => { const q = r.map(v => new T.Vector2(v[0], v[1])); if (q.length > 3 && q[0].equals(q[q.length - 1])) q.pop(); return q; };
    const o = cl(rings[0]), hs = rings.slice(1).map(cl); if (o.length < 3) return;
    if (T.ShapeUtils.isClockWise(o)) o.reverse(); hs.forEach(h => { if (!T.ShapeUtils.isClockWise(h)) h.reverse(); });
    const all = o.concat(...hs), f = typeof y === 'function' ? y : () => y, P = v => [v.x - CX, f(v.x, v.y), v.y - CY];
    for (const t of T.ShapeUtils.triangulateShape(o, hs)) { let [a, b, c] = t.map(i => all[i]); if ((b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x) > 0) [b, c] = [c, b]; this.tri(P(a), P(b), P(c), k); }
  },
  wall(a, b, y0, za, zb, k) { this.quad([a[0] - CX, y0, a[1] - CY], [b[0] - CX, y0, b[1] - CY], [b[0] - CX, zb, b[1] - CY], [a[0] - CX, za, a[1] - CY], k); },
  geo() { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(this.c, 3)); g.computeVertexNormals(); return g; }
};
const C = h => new T.Color(h), add = (m, o) => { m.renderOrder = o; scene.add(m); return m; };

// ---------- town around the site: roads, water ----------
const townU = { uBg: { value: C('#fff') }, uNight: { value: 0 } };
{
  const t = new Tris(), K = { lot: C('#d8d8d8'), block: C('#c4c4c4'), road: C('#e2e2e2'), river: C('#5a5aff'), island: C('#ffffff') };
  const poly = (u, k) => t.flat(Array.isArray(u.p[0][0]) ? u.p : [u.p], 0, k);
  for (const k of ['lot', 'block']) V.roads.filter(u => u.t === k).forEach(u => poly(u, K[k]));
  V.roads.filter(u => u.t === 'river').forEach(u => poly(u, K.river)); V.roads.filter(u => u.t === 'island').forEach(u => poly(u, K.island));
  V.roads.filter(u => u.t === 'road').forEach(u => { const w = u.w / 2;
    u.p.forEach((q, i) => { const n = u.p[i + 1];
      if (i && n) for (let j = 0; j < 8; j++) { const a = j * Math.PI / 4, b = a + Math.PI / 4; t.tri([q[0] - CX, 0, q[1] - CY], [q[0] - CX + Math.cos(b) * w, 0, q[1] - CY + Math.sin(b) * w], [q[0] - CX + Math.cos(a) * w, 0, q[1] - CY + Math.sin(a) * w], K.road); }
      if (n) { const l = Math.hypot(n[0] - q[0], n[1] - q[1]) || 1, ox = -(n[1] - q[1]) / l * w, oy = (n[0] - q[0]) / l * w; t.quad([q[0] + ox - CX, 0, q[1] + oy - CY], [n[0] + ox - CX, 0, n[1] + oy - CY], [n[0] - ox - CX, 0, n[1] - oy - CY], [q[0] - ox - CX, 0, q[1] - oy - CY], K.road); } }); });
  add(new T.Mesh(t.geo(), new T.ShaderMaterial({ uniforms: townU, transparent: true, depthWrite: false, side: T.DoubleSide,
    vertexShader: 'attribute vec3 color;varying vec3 c;varying vec2 w;void main(){c=color;w=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform vec3 uBg;uniform float uNight;varying vec3 c;varying vec2 w;void main(){
      float water=step(.9,c.b-c.r+.35)*step(c.r,.5);
      vec3 land=uBg*(uNight>.0?mix(c.r*1.02,2.05-c.r*1.02,uNight*.55):c.r*1.02);
      vec3 k=mix(land,mix(vec3(.42,.70,.74),vec3(.10,.30,.36),uNight)*mix(1.,.9,uNight)*.55+uBg*.45,water);
      float d=length(w/vec2(1120.,860.));gl_FragColor=vec4(k,1.-smoothstep(.72,1.02,d));}` })), -30).userData.map = true;
}

// ---------- the ground itself, painted in plan order in one draw call ----------
let soil = null; const lit = o => new T.MeshLambertMaterial(Object.assign({ vertexColors: true }, o));
{
  const K = { grass: ['#8fb04a', '#96b650', '#88aa46'].map(C), path: [C('#e6cfa4')], pave: [C('#d9c3a0')], water: [C('#2f9fbe')] }, t = new Tris();
  V.ground.forEach((g, i) => { const k = K[g.c][g.c === 'grass' ? i % 3 : 0]; t.flat(g.r, 0, k); });
  const m = add(new T.Mesh(t.geo(), lit({ depthWrite: false, side: T.DoubleSide })), -20); soil = m; m.receiveShadow = true;
  { const n = m.geometry.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); }
}

// ---------- buildings ----------
const cut = { uCut: { value: 60 } }, roofs = [];
const wallK = C('#f3e8d8'), wallK2 = C('#e8d3b4'), roofK = C('#fffaf0'), yel = C('#f2c14a'), yelR = C('#f7d16a'), glass = C('#d9e6e2');
function build(list, hall) {
  const w = new Tris(), r = new Tris();
  for (const b of list) {
    const wk = b.y ? yel : wallK, rk = b.y ? yelR : roofK, y0 = b.z0 || 0, s = String(b.s).split(':'), par = s[1] ? s[1].split(',').map(Number) : [];
    if (s[0] === 'vault') { // vault from cross-sections [ax,ay,bx,by,eaveA,eaveB,ridge,ridgePos,passage]
      const N = 14, prof = q => Array.from({ length: N + 1 }, (_, i) => { const u = i / N, rp = q[7], e = u < rp ? q[4] : q[5], f = u < rp ? (rp - u) / rp : (u - rp) / (1 - rp); return [mix(q[0], q[2], u) - CX, e + (q[6] - e) * Math.sqrt(Math.max(0, 1 - f * f)), mix(q[1], q[3], u) - CY]; });
      const P = b.st.map(prof);
      for (let i = 0; i < P.length - 1; i++) { const A = P[i], B = P[i + 1], q = b.st[i], n = b.st[i + 1];
        for (let j = 0; j < N; j++) r.quad(A[j], B[j], B[j + 1], A[j + 1], rk);
        if (!(q[8] && n[8])) { w.wall([q[0], q[1]], [n[0], n[1]], 0, q[4], n[4], glass); w.wall([q[2], q[3]], [n[2], n[3]], 0, q[5], n[5], wk); } }
      for (const A of [P[0], P[P.length - 1]]) for (let j = 0; j < N; j++) w.quad([A[j][0], 0, A[j][2]], [A[j + 1][0], 0, A[j + 1][2]], A[j + 1], A[j], wk);
    } else if (s[0] === 'gable') { // gable: ridge line x0,y0,dx,dy; eaves either side
      const [x0, yy, dx, dy, ea, eb] = par, L = Math.hypot(dx, dy) || 1, sd = q => ((q[0] - x0) * dy - (q[1] - yy) * dx) / L;
      for (const sg of [1, -1]) { const out = [], P = b.p;
        P.forEach((a, i) => { const c = P[(i + 1) % P.length], da = sd(a) * sg, db = sd(c) * sg; if (da >= 0) out.push(a); if ((da > 0 && db < 0) || (da < 0 && db > 0)) { const t = da / (da - db); out.push([mix(a[0], c[0], t), mix(a[1], c[1], t)]); } });
        if (out.length < 3) continue;
        const mx = Math.max(...out.map(q => Math.abs(sd(q)))) || 1, e = sg > 0 ? eb : ea, H = q => mix(b.h, e, Math.abs(sd(q)) / mx);
        r.flat([out], (x, y) => H([x, y]), rk);
        out.forEach((a, i) => { const c = out[(i + 1) % out.length]; if (Math.abs(sd(a)) < .05 && Math.abs(sd(c)) < .05) return; w.wall(a, c, 0, H(a), H(c), wk); }); }
    } else if (s[0] === 'model') { const q = b.tri; for (let i = 0; i < q.length; i += 9) { const v = [0, 3, 6].map(o => [q[i + o] - CX, q[i + o + 2], q[i + o + 1] - CY]); const e1 = [0, 1, 2].map(k => v[1][k] - v[0][k]), e2 = [0, 1, 2].map(k => v[2][k] - v[0][k]); const n = [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]], l = Math.hypot(...n) || 1; (Math.abs(n[1] / l) > .3 ? r : w).tri(...v, Math.abs(n[1] / l) > .3 ? rk : wk); }
    } else if (s[0] === 'canopy') { // textile canopy: peaks along the long side
      const [a, c, d, e] = b.p, n = Math.max(1, Math.round(par[0])), long = Math.hypot(c[0] - a[0], c[1] - a[1]) > Math.hypot(e[0] - a[0], e[1] - a[1]), NU = n * 6, NV = 6;
      const P = (u, v) => { const [U, W] = long ? [u, v] : [v, u], x = mix(mix(a[0], c[0], U), mix(e[0], d[0], U), W), y = mix(mix(a[1], c[1], U), mix(e[1], d[1], U), W); return [x - CX, 4 + 5 * Math.abs(Math.sin(u * n * Math.PI)) * Math.sin(v * Math.PI), y - CY]; };
      for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) r.quad(P(i / NU, j / NV), P((i + 1) / NU, j / NV), P((i + 1) / NU, (j + 1) / NV), P(i / NU, (j + 1) / NV), roofK);
    } else if (s[0] === 'roof') { const [a, c, d, e] = b.v.map(q => [q[0] - CX, q[2] + .05, q[1] - CY]); r.quad(a, c, d, e, wallK2);
    } else { b.p.forEach((a, i) => { const c = b.p[(i + 1) % b.p.length]; w.wall(a, c, y0, b.h, b.h, wk); }); r.flat([b.p], b.h, rk); }
  }
  const patch = m => { if (hall) m.onBeforeCompile = s => { s.uniforms.uCut = cut.uCut; s.vertexShader = 'uniform float uCut;\n' + s.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed=vec3(position.x,min(position.y,uCut),position.z);'); }; return m; };
  const wm = add(new T.Mesh(w.geo(), patch(lit({ side: T.DoubleSide, flatShading: true }))), 1), rm = add(new T.Mesh(r.geo(), lit({ side: T.DoubleSide, flatShading: true, transparent: !!hall })), hall ? 8 : 1);
  wm.castShadow = rm.castShadow = true; wm.receiveShadow = rm.receiveShadow = true;
  const ed = add(new T.LineSegments(new T.EdgesGeometry(T_merge(w), 35), patch(new T.LineBasicMaterial({ color: '#a8977c', transparent: true, opacity: .55 }))), 2);
  if (hall) roofs.push(rm, wm, ed);
  return [wm, rm];
}
function T_merge(t) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(t.p, 3)); return g; }
for (const [h, z] of [['H2', 11], ['H3', 6]]) V.build.push({ s: 'flat', hall: 1, h: z, p: V.halls[h] }); // these two came without walls
const houses = build(V.build.filter(b => !b.hall), false), halls = build(V.build.filter(b => b.hall), true);
const floors = (() => { const t = new Tris(); for (const k in V.halls) t.flat([V.halls[k]], .12, C('#e2c79a')); const m = add(new T.Mesh(t.geo(), lit({ side: T.DoubleSide, emissive: C('#ff9d5c'), emissiveIntensity: 0 })), 0); m.receiveShadow = true; return m; })();
let open = 0;
function setOpen(v) { // roofs lift away so you can see who is inside
  open = v; const [rm, wm] = roofs; rm.material.opacity = 1 - v; rm.visible = v < .98; rm.material.depthWrite = v < .1; cut.uCut.value = mix(22, 3.2, v);
  const cs = v < .5; if (rm.castShadow !== cs) { rm.castShadow = wm.castShadow = cs; R.shadowMap.needsUpdate = true; }
}

// ---------- trees ----------
{
  const rnd = (i, k) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
  const blob = (r, sq) => { const g = new T.IcosahedronGeometry(r, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + .13 * Math.sin(x * 3.1 / r + y * 2.3 / r) * Math.cos(z * 2.7 / r); p.setXYZ(i, x * n, y * n * sq, z * n); } return g; };
  const crown = new Tris(), put = (g, x, y, z, a, b) => { const p = g.attributes.position; for (let i = 0; i < p.count; i += 3) { const v = [0, 1, 2].map(j => [p.getX(i + j) + x, p.getY(i + j) + y, p.getZ(i + j) + z]), h = clamp((v[0][1] + v[1][1] + v[2][1]) / 3 / 2.6, 0, 1); crown.tri(...v, C(a).lerp(C(b), h)); } };
  const trunk = new T.CylinderGeometry(.09, .13, .8, 5).toNonIndexed(); trunk.translate(0, .4, 0); put(trunk, 0, 0, 0, '#7a5a3c', '#7a5a3c');
  put(blob(.62, 1.15), 0, 1.25, 0, '#3f6a2e', '#7da343'); put(blob(.44, 1), .3, 1.75, .12, '#4a7834', '#8db24c');
  const n = V.trees.length, m = new T.InstancedMesh(crown.geo(), lit({ flatShading: true }), n), o = new T.Object3D(), k = new T.Color();
  V.trees.forEach((t, i) => { const s = t[2] * (.5 + rnd(i, 1) * .26); o.position.set(t[0] - CX, 0, t[1] - CY); o.rotation.y = rnd(i, 2) * 6.28; o.scale.set(s, s * (.95 + rnd(i, 3) * .4), s); o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, k.setHSL(0, 0, .86 + rnd(i, 4) * .2)); });
  m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; add(m, 1);
}

// ---------- camera ----------
const view = { x: 0, z: 0, d: 2600, az: .28, pol: .86 }, goal = Object.assign({}, view), pad = { l: 0, r: 0, t: 0, b: 0 };
let W = 1, H = 1, fly = 0;
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---------- down on the ground: the same camera, at somebody's eyes. k: 0 is the map, 1 is down there (eye.js moves it) ----------
const eye = { k: 0, x: 0, y: 0, h: 3, yaw: 0, pitch: 0, from: null }, low = new T.PerspectiveCamera(), MAPFOV = cam.fov, soft = k => k * k * (3 - 2 * k), under = C('#8a9a6a'), bounce = C('#c9c4ae');
const sky = add(new T.Mesh(new T.SphereGeometry(1, 24, 16), new T.ShaderMaterial({ side: T.BackSide, depthTest: false, depthWrite: false, uniforms: { uBg: townU.uBg, uN: townU.uNight, uK: { value: 0 } },
  vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: `uniform vec3 uBg;uniform float uN,uK;varying vec3 d;float h(vec3 p){return fract(sin(dot(p,vec3(12.99,78.23,37.72)))*43758.55);}
    void main(){vec3 n=normalize(d);float t=pow(clamp(n.y,0.,1.),.62)*uK;vec3 top=mix(vec3(.47,.74,.84),vec3(.02,.07,.12),uN);vec3 k=mix(uBg,top,t*.85);
      vec3 q=n*90.,c=floor(q);float s=step(.988,h(c))*smoothstep(.34,.0,length(fract(q)-.5))*smoothstep(.04,.3,n.y)*uN*uK;gl_FragColor=vec4(k+s*vec3(.95,.93,.8),1.);}` })), -100);
sky.frustumCulled = false; sky.visible = false;
function eyeFrom() { place(); eye.from = { p: cam.position.clone(), q: cam.quaternion.clone() }; } // the way down starts at the picture you see now
function eyeBack() { eye.from = null; fly = 0; Object.assign(view, { x: eye.x - CX, z: eye.y - CY, d: 300, pol: .85, az: eye.yaw + Math.PI }); Object.assign(goal, view); } // and back up to right above where you stood
function stoop() {
  const s = soft(eye.k), f = eye.from; amb.groundColor.copy(under).lerp(bounce, s); /* light comes back up from the ground, or the shade under a roof would be black */ sky.visible = s > 0; if (!s) return; sky.material.uniforms.uK.value = s; const p0 = f ? f.p : cam.position, q0 = f ? f.q : cam.quaternion, x1 = eye.x - CX, z1 = eye.y - CY, cp = Math.cos(eye.pitch);
  low.position.set(x1, eye.h, z1); low.lookAt(x1 + Math.sin(eye.yaw) * cp, eye.h + Math.sin(eye.pitch), z1 + Math.cos(eye.yaw) * cp); const y0 = Math.max(p0.y, eye.h * 1.01), y = y0 * Math.pow(eye.h / y0, s), w = s === 1 ? 1 : (y0 - y) / (y0 - eye.h);
  const px = mix(p0.x, x1, w), pz = mix(p0.z, z1, w); low.quaternion.slerpQuaternions(q0.clone(), low.quaternion.clone(), s); cam.position.set(px, y, pz); cam.quaternion.copy(low.quaternion); cam.fov = mix(MAPFOV, W < H ? 74 : 58, s); cam.near = Math.max(.3, (y - 22) * .12); cam.far = 4200;
  cam.setViewOffset(W, H, (pan.r - pan.l) / 2 * (1 - s), (pan.b - pan.t) / 2 * (1 - s), W, H); cam.updateMatrixWorld(); sky.position.copy(cam.position); sky.scale.setScalar(2000);
}
function place() {
  cam.fov = MAPFOV; const v = view, s = Math.sin(v.pol); cam.position.set(v.x + Math.sin(v.az) * s * v.d, Math.cos(v.pol) * v.d, v.z + Math.cos(v.az) * s * v.d); cam.lookAt(v.x, 0, v.z);
  cam.near = Math.max(5, v.d * .12); cam.far = v.d * 3 + 2600; cam.setViewOffset(W, H, (pan.r - pan.l) / 2, (pan.b - pan.t) / 2, W, H); cam.updateMatrixWorld(); if (eye.k > 0) stoop(); else sky.visible = false;
}
const pan = { l: 0, r: 0, t: 0, b: 0 }, aim = { l: 0, r: 0, t: 0, b: 0 }; // how far the middle of the picture sits from the middle of the window. It only moves as part of a flight, so opening a card never makes the map jump
const ppu = () => H / (2 * Math.tan((eye.k > .5 ? 58 : MAPFOV) * Math.PI / 360) * (eye.k > .5 ? 30 : view.d)); // screen pixels per plan unit at the target
const edge = V.ground[0].r[0].filter((_, i) => i % 3 === 0).map(q => [q[0] - CX, q[1] - CY]);
function home() { // fit the whole ground into the free part of the screen, turned to suit its shape
  const w = Math.max(120, W - pad.l - pad.r - (W <= 640 ? 36 : 70)), h = Math.max(120, H - pad.t - pad.b - 60), a = w / h, v = { x: 0, z: 0, d: 3000, az: a > 1.7 ? -.3 : a > 1 ? -.3 - (1.7 - a) * .6 : -.75 - Math.min(1, (1 - a) * 1.6) * .5, pol: .74 };
  const f = H / (2 * Math.tan(MAPFOV * Math.PI / 360)), s = Math.sin(v.az), c = Math.cos(v.az), sp = Math.sin(v.pol), cp = Math.cos(v.pol);
  for (let k = 0; k < 14; k++) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const q of edge) { const X = q[0] - v.x, Z = q[1] - v.z, r = X * c - Z * s, b = X * s + Z * c, dep = v.d - b * sp, sx = r / dep * f, sy = b * cp / dep * f; x0 = Math.min(x0, sx); x1 = Math.max(x1, sx); y0 = Math.min(y0, sy); y1 = Math.max(y1, sy); }
    const mx = (x0 + x1) / 2 * v.d / f, my = (y0 + y1) / 2 * v.d / f / cp; v.x += mx * c + my * s; v.z += -mx * s + my * c; v.d *= Math.max((x1 - x0) / w, (y1 - y0) / h); }
  return window.A.homed = v;
}
// by the shortest way round: whole turns somebody made by hand are forgotten first, or the map would unwind every one of them. (keep: the turn buttons mean the way they point)
function go(t, instant, keep) { Object.assign(goal, t); Object.assign(aim, pad); if (!keep) view.az -= 2 * Math.PI * Math.round((view.az - goal.az) / (2 * Math.PI)); if (instant || still) { Object.assign(view, goal); Object.assign(pan, aim); fly = 0; } else fly = 1; }
function resize() { W = innerWidth; H = innerHeight; R.setPixelRatio(Math.min(small ? 2 : 2, devicePixelRatio || 1)); R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
const v3 = new T.Vector3(), ray = new T.Raycaster(), pl = new T.Plane(new T.Vector3(0, 1, 0), 0);
function project(x, y, h) { v3.set(x - CX, h || 0, y - CY).project(cam); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H, v3.z]; }
function unproject(px, py) { ray.setFromCamera({ x: px / W * 2 - 1, y: 1 - py / H * 2 }, cam); return ray.ray.intersectPlane(pl, v3) ? [v3.x + CX, v3.z + CY] : null; }
function frame(dt) {
  if (fly) { const k = 1 - Math.exp(-dt * 2.6); let r = 0; for (const p of ['x', 'z', 'az', 'pol']) { r += Math.abs(goal[p] - view[p]) * (p.length > 1 ? 200 : 1); view[p] += (goal[p] - view[p]) * k; } for (const p in pan) { r += Math.abs(aim[p] - pan[p]); pan[p] += (aim[p] - pan[p]) * k; } r += Math.abs(goal.d - view.d) * .2; view.d *= Math.pow(goal.d / view.d, k); if (r < .4) fly = 0; }
  floors.material.emissiveIntensity = env.night * .45 * Math.max(open, eye.k); place(); if (window.A.plain && eye.k < .02) flatMap(() => R.render(scene, cam)); else R.render(scene, cam);
}
// ---------- the plain map: only ground, water, paths and buildings in pale flat tones, so that the colours of a layer can be read. Whatever else belongs on it carries userData.map ----------
const flatMap = (() => { let l = null; const ink = new T.Color(), dusk = C('#5f727a'), K = [[C('#e6cfa4'), C('#ffffff')], [C('#d9c3a0'), C('#dfe0da')], [C('#2f9fbe'), C('#a9cbd6')]], grass = C('#f3f3ec');
  const flat = (m, f, o) => { const g = m.geometry.clone(), p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color, k = new T.Color(); for (let i = 0; i < p.count; i++) { k.setRGB(c.getX(i), c.getY(i), c.getZ(i)); f(k, n.getY(i), p, i); c.setXYZ(i, k.r, k.g, k.b); } const q = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, depthWrite: o > 0, transparent: o < 0 })); q.renderOrder = o; q.visible = false; q.userData.flat = true; scene.add(q); return q; };
  const make = () => { const at = scene.children.slice(), house = lid => (k, y, p, i) => { k.set(Math.abs(y) > .5 ? '#c3c8c4' : '#a4aca9'); if (lid) p.setY(i, Math.min(p.getY(i), 2.4)); };
    l = [flat(soil, k => { const e = K.find(q => Math.abs(q[0].r - k.r) + Math.abs(q[0].g - k.g) + Math.abs(q[0].b - k.b) < .02); k.copy(e ? e[1] : grass); }, -20), flat(houses[0], house(), 1), flat(houses[1], house(), 1), flat(halls[0], house(true), 1), flat(floors, k => k.set('#e3e6e1'), 0)]; return at; };
  return draw => { if (!l) make(); ink.set('#ffffff').lerp(dusk, env.night); const was = scene.children.map(o => o.visible); scene.children.forEach(o => { if (o.isMesh || o.isLine || o.isGroup) o.visible = !!o.userData.flat || (o.visible && !!o.userData.map); }); l.forEach(m => m.material.color.copy(ink)); const s = R.shadowMap.needsUpdate; R.shadowMap.needsUpdate = false; draw(); R.shadowMap.needsUpdate = s; scene.children.forEach((o, i) => { o.visible = was[i]; }); }; })();
window.A = { plain: false, PACE: .105, T, V, CX, CY, scene, cam, R, env, view, goal, pad, pip, centre, place, mix, clamp, C, Tris, add, lit, setHour, setOpen, getOpen: () => open, home, go, resize, project, unproject, ppu, frame, still, small, eye, eyeFrom, eyeBack, stopFly() { fly = 0; Object.assign(goal, view); }, size: () => [W, H] };
})();

// Down on the ground: seeing through somebody's eyes, and walking around by yourself. The camera itself is in world.js (A.eye).
window.EYE = (function () {
const S0 = SITE, { clamp, eye } = A, { cost, toC, cx, cy } = S0, $ = id => document.getElementById(id);
const FOOT = 5.6, RUN = 3, EYES = .92, TALL = 3.4, TURN = 1.7; // units a second (half metres), how much faster with Shift, where the eyes are, how tall people are drawn, radians a second
const E = { on: false, who: -1, TALL }, keys = new Set(), touch = matchMedia('(pointer: coarse)');
let U = null, look = [0, 0], idle = 9, path = null, stuck = 0, before = 2, bob = 0, said = '', sayAt = 0, wasStill = true, drag = null, stick = null, grid = null, told = false, wheel = 0;
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a)), open = (x, y) => cost[toC(x, y)] > 0;

// ---------- finding a place to stand ----------
function footing(x, y) { if (open(x, y)) return [x, y]; for (let r = 5; r < 90; r += 5) for (let k = 0; k < 20; k++) { const a = k * .314, u = x + Math.cos(a) * r, v = y + Math.sin(a) * r; if (open(u, v)) return [u, v]; } return null; }
function before9(x, y, r, face) { // a few steps away from something, on the easiest ground, looking at it
  let b = 1e9, o = null; for (let k = 0; k < 28; k++) for (const m of [1, 1.35]) { const a = k * .2244, u = x + Math.cos(a) * r * m, v = y + Math.sin(a) * r * m; if (!open(u, v) || tentsAt(u, v).some(t => Math.hypot(t.x - u, t.y - v) < wide(t) + 3)) continue; const w = cost[toC(u, v)] + (m - 1) * 2 + (face == null ? 0 : (1 - Math.cos(a - face)) * 6); if (w < b) { b = w; o = [u, v]; } } return o || footing(x, y); }
const wide = t => t.v ? 4.4 : t.s * (t.kind === 2 ? 1.5 : 1.3), up = t => { const h = U.hour(); return h > t.in && h < t.out; };
const tentsAt = (x, y) => { if (!grid || grid.n !== S0.tentsAll.length) { grid = new Map(); grid.n = S0.tentsAll.length; for (const t of S0.tentsAll) { if (t.mat) continue; const k = (t.x / 14 | 0) + ',' + (t.y / 14 | 0); grid.has(k) ? grid.get(k).push(t) : grid.set(k, [t]); } } const a = x / 14 | 0, b = y / 14 | 0, l = []; for (let j = -1; j < 2; j++) for (let i = -1; i < 2; i++) for (const t of grid.get((a + i) + ',' + (b + j)) || []) if (up(t)) l.push(t); return l; };

// ---------- in and out ----------
function enter() {
  if (!E.on) { E.on = true; before = U.pace(); if (before > 1) U.setPace(1); A.eyeFrom(); U.quiet(); document.body.classList.add('pov'); $('pov').hidden = false; }
  path = null; look = [0, 0]; idle = 9; said = ''; sayAt = 0; bob = 0; keys.clear(); if (A.still) eye.k = 1; hud(); }
function see(i) { if (!(i >= 0) || !A.st[i] || (A.st[i] === 5 && A.inTown(i))) return false; const q = A.eyesOf(i); E.who = i; Object.assign(eye, { x: q[0], y: q[1], h: height(q, A.at[i]), yaw: q[3], pitch: -.06 }); enter(); U.hash(E.key()); return true; }
function walk(x, y, yaw, pitch) { const p = footing(x, y); if (!p) return false; E.who = -1; A.draw.eye = -1; Object.assign(eye, { x: p[0], y: p[1], h: TALL * EYES, yaw: yaw == null ? eye.yaw : yaw, pitch: pitch == null ? -.03 : pitch }); enter(); wasStill = false; U.hash(E.key()); if (!told) { told = true; U.hint(touch.matches ? 'Tap the ground to go there. Drag to look around.' : 'Walk with W A S D or the arrow keys, Shift to run. Drag to look around, click the ground to go there.', 8000); } return true; }
function walkTo(x, y, r, face) { const p = r ? before9(x, y, r, face) : footing(x, y); return !!p && walk(p[0], p[1], Math.hypot(x - p[0], y - p[1]) > 1 ? Math.atan2(x - p[0], y - p[1]) : 0); }
function leave() { if (!E.on) return; E.on = false; if (U.pace() === 1 && before !== 1) U.setPace(before); A.draw.eye = -1; keys.clear(); path = null; stick = drag = null; document.body.classList.remove('pov', 'asleep'); $('pov').hidden = true; $('stick').hidden = true; const i = E.who; E.who = -1; A.eyeBack(); if (A.still) eye.k = 0; U.back(i); }
E.key = () => E.who >= 0 ? 'eyes/' + U.slug(E.who) : `walk/${Math.round(eye.x)}-${Math.round(eye.y)}-${Math.round((eye.yaw % 6.2832 + 6.2832) % 6.2832 * 57.2958) % 360}`;
function other() { const l = [], all = []; A.eachOne(i => { if (i === E.who || !A.st[i] || A.st[i] === 5) return; all.push(i); if (Math.hypot(A.px[i] - eye.x, A.py[i] - eye.y) < 140) l.push(i); }); const q = l.length > 2 ? l : all; if (q.length) see(q[Math.random() * q.length | 0]); }

// ---------- every frame ----------
const height = (q, c) => q[2] + TALL * EYES * (1 - .3 * q[4]) + (c && c.tram === 'train' ? .9 : 0); // on the shuttle, over the board in front
function step(x, y) { // moves if the ground allows it, slides along what is in the way
  const go = (a, b) => { if (!open(a, b)) return false; eye.x = a; eye.y = b; return true; }, ox = eye.x, oy = eye.y; if (!go(ox + x, oy + y)) go(ox + x, oy) || go(ox, oy + y);
  for (const t of tentsAt(eye.x, eye.y)) { const dx = eye.x - t.x, dy = eye.y - t.y, d = Math.hypot(dx, dy) || 1, r = wide(t) + .9; if (d < r) go(t.x + dx / d * r, t.y + dy / d * r); }
  return Math.hypot(eye.x - ox, eye.y - oy); }
const clear = (x, y, a, b) => { const n = Math.ceil(Math.hypot(a - x, b - y) / 3); for (let k = 1; k <= n; k++) if (!open(x + (a - x) * k / n, y + (b - y) * k / n)) return false; return true; };
function stroll(dt) {
  const has = (...k) => k.some(q => keys.has(q)); let f = (has('w', 'arrowup') ? 1 : 0) - (has('s', 'arrowdown') ? 1 : 0), r = (has('d') ? 1 : 0) - (has('a') ? 1 : 0), v = FOOT * (keys.has('shift') ? RUN : 1); const t = (has('arrowleft', 'q') ? 1 : 0) - (has('arrowright', 'e') ? 1 : 0);
  eye.yaw += t * TURN * dt; if (stick) { f = -stick.y; r = 0; eye.yaw -= stick.x * Math.abs(stick.x) * TURN * dt; v = FOOT * (Math.abs(f) > .85 ? 2.4 : 1.3); } if (Math.abs(wheel) > .05) { const w = wheel * Math.min(1, dt * 7); wheel -= w; step(Math.sin(eye.yaw) * w, Math.cos(eye.yaw) * w); path = null; }
  let went = 0; const m = Math.hypot(f, r); if (m > .08) { path = null; const k = v * dt / Math.max(1, m), s = Math.sin(eye.yaw), c = Math.cos(eye.yaw); went = step((s * f - c * r) * k, (c * f + s * r) * k); }
  else if (path) { const d = Math.hypot(path.x - eye.x, path.y - eye.y); if (d < 1.2 || stuck > .7) { path = null; stuck = 0; } else { let a = path.x, b = path.y; if (d > 14 && !clear(eye.x, eye.y, a, b)) { path.f = path.f || S0.field(toC(a, b)); let q = toC(eye.x, eye.y); for (let k = 0; k < 3; k++) q = S0.next(path.f, q); a = cx(q); b = cy(q); }
    const u = a - eye.x, w = b - eye.y, l = Math.hypot(u, w) || 1, sp = Math.min(l, clamp(d * .55, FOOT, 26) * dt); went = step(u / l * sp, w / l * sp); stuck = went < sp * .25 ? stuck + dt : 0; if (!drag && l > 3) eye.yaw += wrap(Math.atan2(u, w) - eye.yaw) * Math.min(1, dt * 3.2); } }
  bob += went * 1.5; eye.h += (TALL * EYES + (A.still ? 0 : Math.abs(Math.sin(bob)) * .07) - eye.h) * Math.min(1, dt * 12);
  const now = !went && !t && !drag && !stick && !path; if (now && !wasStill && !U.sel()) U.hash(E.key()); wasStill = now; }
function ride(dt) { const i = E.who, s = A.st[i]; if (!s) { const n = A.info[i].name; leave(); U.hint(`${n} has gone home.`, 5000); return; }
  if (s === 5 && A.inTown(i)) { const n = A.info[i].name; leave(); U.hint(`${n} is at a hotel in town now.`, 5000); return; }
  document.body.classList.toggle('asleep', s === 5); const q = A.eyesOf(i), far = Math.hypot(q[0] - eye.x, q[1] - eye.y) > 40, k = far ? 1 : 1 - Math.exp(-dt * 9); eye.x += (q[0] - eye.x) * k; eye.y += (q[1] - eye.y) * k; eye.h += (height(q, A.at[i]) + (A.still || !q[5] ? 0 : Math.abs(Math.sin(performance.now() * .006)) * .06) - eye.h) * k;
  if (!drag) { idle += dt; if (idle > 2.5) { const z = Math.exp(-dt * 1.6); look[0] *= z; look[1] *= z; } } E.yaw = E.yaw == null || E.last !== i ? q[3] : E.yaw + wrap(q[3] - E.yaw) * (1 - Math.exp(-dt * 3.5)); E.last = i; eye.yaw = E.yaw + look[0]; eye.pitch = clamp(-.06 + look[1], -1.3, 1.3); }
E.tick = dt => {
  const to = E.on ? 1 : 0; if (eye.k !== to) { eye.k = clamp(eye.k + (to ? 1 : -1) * dt / 1.25, 0, 1); A.setOpen(1 - eye.k); }
  if (!E.on) return; if (E.who >= 0) ride(dt); else stroll(dt); if (!E.on) return; A.draw.eye = eye.k > .8 ? E.who : -1; const t = performance.now(); if (t - sayAt > 500) { sayAt = t; hud(); } };

// ---------- the strip at the top ----------
const place = () => { const h = S0.hallAt(eye.x, eye.y); return h ? 'In ' + A.hallName(h) : U.cap(A.placeName(eye.x, eye.y)); };
function hud() { const p = E.who >= 0, a = p ? `Through the eyes of <button id="povp">${U.esc(A.info[E.who].name)}</button>` : 'You are walking', b = p ? U.now(E.who) : place(), h = a + '|' + b; $('stick').hidden = p || !touch.matches; if (h === said) return; if (said.split('|')[0] !== a) { $('povn').innerHTML = a; $('povwalk').hidden = !p; $('povother').textContent = p ? 'Someone else' : 'Someone’s eyes'; } said = h; $('povs').innerHTML = b; }

// ---------- signs: only what is near and in front of you ----------
E.signs = (push, last) => {
  const under = S0.hallAt(eye.x, eye.y) || '', near = (x, y, r) => { const d = Math.hypot(x - eye.x, y - eye.y); return d < r && ((S0.hallAt(x, y) || '') === under || d < 30) && (x - eye.x) * Math.sin(eye.yaw) + (y - eye.y) * Math.cos(eye.yaw) > 0 ? d : 0; }, L = [], add = (d, f) => { if (d) L.push([d, f]); }, hi = (d, h) => Math.min(h, 4.6 + d * .11);
  for (const k of U.camps) if (k.on && !A.shut(k.hearth)) { const d = near(k.x, k.y, 120); add(d, () => push(k.x, k.y, hi(d, 13), k.n, 'camp', 80 - d / 4, U.colour(k), { k })); }
  for (const s of A.svcs) if (A.built(s) && s.type !== 'welcome') { /* the billboard says it itself */ const d = near(s.x, s.y, 110); add(d, () => { push(s.x, s.y, hi(d, 9), s.type === 'food' ? s.n : U.kind(s.type).one, 'svc ' + s.type, 78 - d / 4, U.kind(s.type).c, { s }); last().s = s; }); }
  for (const c of A.sim.circles) { if (c.camp || A.shut(c)) continue; const big = c.stage || c.agora, d = near(c.x, c.y, big ? 260 : c.art ? 110 : c.tram ? 160 : 40); if (!d) continue;
    if (c.tram) { if (c.tram === 'stop' && c.main !== c) continue; add(d * .5, () => { push(c.x, c.y, hi(d, 9), c.title, c.tram === 'stop' ? 'svc train' : 'tram', 84 - d / 8, '#d6246e', { r: c }); last().r = c; }); }
    else if (big) add(d * .4, () => push(c.x, c.y, hi(d, 17), c.agora ? 'The agora' : c.plaza && !c.live ? c.n : c.title, c.party ? 'rave' : 'stage', 86 - d / 10, '', { c: c.id }));
    else if (c.art) add(d, () => push(c.x, c.y, hi(d, c.art.tall || 15), c.art.n, 'svc art', 79 - d / 4, '#9a3412', { c: c.id })); else if (c.set > 2) add(d * 2, () => push(c.x, c.y, 4.4, c.title, 'circ', 60 - d / 4, '', { c: c.id })); }
  for (const g of U.gates()) { const d = near(g.x, g.y, 320); add(d * .3, () => { push(g.x, g.y, hi(d, 12), g.n, g.k, 88 - d / 20, '', { m: g.id }); last().m = g.id; }); }
  for (const s of S0.secrets) { const d = near(s.x, s.y, 26); add(d, () => push(s.x, s.y, 5, U.found(s) ? s.n : '?', 'egg' + (U.found(s) ? ' known' : ''), 82, '', { e: s })); }
  L.sort((a, b) => a[0] - b[0]).slice(0, touch.matches ? 9 : 16).forEach(q => q[1]()); };

// ---------- pointing, looking, going ----------
E.hit = (mx, my, wide9) => { let b = 1e9, o = null; const f = [Math.sin(eye.yaw), Math.cos(eye.yaw)]; A.eachOne(i => { if (i === E.who || !A.st[i] || A.st[i] === 5) return; const q = A.eyesOf(i), dx = q[0] - eye.x, dy = q[1] - eye.y, d = dx * f[0] + dy * f[1]; if (d < 1 || d > 75 || d >= b) return; const [x, y0, z] = A.project(q[0], q[1], q[2]); if (z > 1) return; const y1 = A.project(q[0], q[1], q[2] + TALL * 1.05 * (1 - .3 * q[4]))[1], w = Math.max((y0 - y1) * .24, wide9 ? 12 : 4); if (Math.abs(mx - x) < w && my < y0 + 3 && my > y1 - 3) { b = d; o = { p: i }; } }); return o; };
E.down = e => { drag = { id: e.pointerId, x: e.clientX, y: e.clientY, d: 0 }; };
E.move = e => { if (!drag || drag.id !== e.pointerId) return !!drag; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.x = e.clientX; drag.y = e.clientY; drag.d += Math.abs(dx) + Math.abs(dy); if (drag.d < 6) return true; const k = Math.tan(A.cam.fov * Math.PI / 360) * 2 / innerHeight; if (E.who >= 0) { look[0] = clamp(look[0] + dx * k, -3, 3); look[1] = clamp(look[1] + dy * k, -1.2, 1.2); idle = 0; } else { eye.yaw += dx * k; eye.pitch = clamp(eye.pitch + dy * k, -1.3, 1.3); } return true; }; // the picture sticks to the finger
E.up = e => { if (!drag || drag.id !== e.pointerId) return false; const tap = drag.d < 6 && e.type === 'pointerup'; drag = null; wasStill = false; return tap; };
E.go = (px, py) => { const g = E.who < 0 && A.unproject(px, py); if (!g || Math.hypot(g[0] - eye.x, g[1] - eye.y) > 420) return false; const p = footing(g[0], g[1]); if (!p || Math.hypot(p[0] - g[0], p[1] - g[1]) > 26) return false; path = { x: p[0], y: p[1] }; stuck = 0; return true; };
E.wheel = dy => { if (E.who < 0) wheel = clamp(wheel - dy * .03, -14, 14); };
E.init = u => { U = u;
  $('povx').onclick = leave; $('povother').onclick = other; $('povwalk').onclick = () => walk(eye.x, eye.y, eye.yaw); $('povn').onclick = e => { if (e.target.id === 'povp') U.select({ p: E.who }); };
  addEventListener('keydown', e => { if (!E.on || e.metaKey || e.ctrlKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; const k = e.key.toLowerCase(); if (k === 'escape') { if (U.busy()) return; e.preventDefault(); e.stopImmediatePropagation(); return U.sel() ? U.close() : leave(); } if (k === '/' || k === '+' || k === '-' || k === '=') { e.preventDefault(); return e.stopImmediatePropagation(); } if (!/^([wasdqe]|shift|arrow(up|down|left|right))$/.test(k)) return; if (k !== 'shift') { e.preventDefault(); e.stopImmediatePropagation(); } keys.add(k); }, true);
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()), true); addEventListener('blur', () => { keys.clear(); stick = null; });
  const s = $('stick'), k = s.firstElementChild, at = e => { const b = s.getBoundingClientRect(), r = b.width / 2, x = (e.clientX - b.left - r) / r, y = (e.clientY - b.top - r) / r, l = Math.max(1, Math.hypot(x, y)); stick = { x: x / l, y: y / l }; k.style.transform = `translate(${stick.x * r * .55}px,${stick.y * r * .55}px)`; }, off = () => { stick = null; k.style.transform = ''; wasStill = false; };
  s.addEventListener('pointerdown', e => { e.preventDefault(); s.setPointerCapture(e.pointerId); at(e); }); s.addEventListener('pointermove', e => { if (stick) at(e); }); s.addEventListener('pointerup', off); s.addEventListener('pointercancel', off); };
return Object.assign(E, { see, walk, walkTo, leave, other });
})();

// Where people can walk, where they mostly do walk, and where each community would choose to camp.
// Nobody is assigned a plot: every camp looks for the kind of place it likes, near others who share its vision, with room to breathe.
// Browsers round sines and roots a little differently, and after a week of small differences it is another gathering.
// These give the same digits everywhere (after fdlibm), so the same seed is the same gathering on every machine.
window.EXACT = (M => {
  const E = {}; for (const k of Object.getOwnPropertyNames(M)) E[k] = M[k]; const P1 = 1.57079632673412561417, P2 = 6.07710050650619224932e-11, two = [1]; for (let i = 1; i < 1024; i++) two[i] = two[i - 1] * 2;
  const ks = (x, y) => { const z = x * x, v = z * x, r = 8.33333333332248946124e-3 + z * (-1.98412698298579493134e-4 + z * (2.75573137070700676789e-6 + z * (-2.50507602534068634195e-8 + z * 1.58969099521155010221e-10))); return x - ((z * (.5 * y - v * r) - y) - v * -1.66666666666666324348e-1); };
  const kc = (x, y) => { const z = x * x, r = z * (4.16666666666666019037e-2 + z * (-1.38888888888741095749e-3 + z * (2.48015872894767294178e-5 + z * (-2.75573143513906633035e-7 + z * (2.08757232129817482790e-9 + z * -1.13596475577881948265e-11))))), h = .5 * z, w = 1 - h; return w + (((1 - w) - h) + (z * r - x * y)); };
  const turn = (x, o) => { const n = M.round(x * .636619772367581343076), r = x - n * P1, w = n * P2, a = r - w, b = (r - a) - w, q = (n + o) & 3; return q === 0 ? ks(a, b) : q === 1 ? kc(a, b) : q === 2 ? -ks(a, b) : -kc(a, b); };
  E.sin = x => turn(x, 0); E.cos = x => turn(x, 1); E.hypot = (a, b) => M.sqrt(a * a + b * b);
  const T = [3.33333333333329318027e-1, -1.99999999998764832476e-1, 1.42857142725034663711e-1, -1.11111104054623557880e-1, 9.09088713343650656196e-2, -7.69187620504482999495e-2, 6.66107313738753120669e-2, -5.83357013379057348645e-2, 4.97687799461593236017e-2, -3.65315727442169155270e-2, 1.62858201153657823623e-2];
  const at = v => { const s = v < 0; let x = s ? -v : v, h = 0, l = 0, id = 1; if (x > 1e17) return s ? -1.5707963267948966 : 1.5707963267948966; if (x < .4375) id = 0; else if (x < .6875) { h = 4.63647609000806093515e-1; l = 2.26987774529616870924e-17; x = (2 * x - 1) / (2 + x); } else if (x < 1.1875) { h = 7.85398163397448278999e-1; l = 3.06161699786838301793e-17; x = (x - 1) / (x + 1); } else if (x < 2.4375) { h = 9.82793723247329054082e-1; l = 1.39033110312309984516e-17; x = (x - 1.5) / (1 + 1.5 * x); } else { h = 1.57079632679489655800; l = 6.12323399573676603587e-17; x = -1 / x; }
    const z = x * x, w = z * z, a = z * (T[0] + w * (T[2] + w * (T[4] + w * (T[6] + w * (T[8] + w * T[10]))))), b = w * (T[1] + w * (T[3] + w * (T[5] + w * (T[7] + w * T[9])))), r = id ? h - ((x * (a + b) - l) - x) : x - x * (a + b); return s ? -r : r; };
  E.atan2 = (y, x) => x > 0 ? at(y / x) : x < 0 ? y < 0 ? at(y / x) - M.PI : at(y / x) + M.PI : y > 0 ? M.PI / 2 : y < 0 ? -M.PI / 2 : 0;
  E.exp = x => { if (x < -700) return 0; if (x > 700) return 1 / 0; const k = M.round(x * 1.44269504088896338700), a = x - k * 6.93147180369123816490e-1, b = k * 1.90821492927058770002e-10, r = a - b, t = r * r, c = r - t * (1.66666666666666019037e-1 + t * (-2.77777777770155933842e-3 + t * (6.61375632143793436117e-5 + t * (-1.65339022054652515390e-6 + t * 4.13813679705723846039e-8)))), y = 1 - ((b - (r * c) / (2 - c)) - a); return k < 0 ? y / two[-k] : y * two[k]; };
  return E;
})(Math);
window.SITE = (() => {
const Math = window.EXACT;
const V = window.VENUE, S = 9, GW = 188, GH = 104, OY = 150, N = GW * GH, INF = 65535;
// the seed comes from the link: the same word grows the same ground and the same people
const SEED = ((new URLSearchParams(location.search).get('seed') || '').trim().slice(0, 40) || 'unfork'), seed0 = SEED === 'unfork' ? 11 : [...SEED].reduce((h, c) => Math.imul(h ^ c.codePointAt(0), 16777619), 2166136261) | 0;
let seed = seed0; const again = k => { seed = Math.imul(seed0 ^ k, 0x9E3779B1) | 0; }, rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const sq = v => v * v, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), pick = a => a[rnd() * a.length | 0];
const pip = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
const toC = (x, y) => clamp((y - OY) / S | 0, 0, GH - 1) * GW + clamp(x / S | 0, 0, GW - 1), cx = c => (c % GW + .5) * S, cy = c => ((c / GW | 0) + .5) * S + OY;
const box = p => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; p.forEach(q => { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); }); return [a, b, c, d]; };

// ---------- surface: 0 nothing / wall, 1 grass, 2 road, 3 paved, 4 water, 5 inside a hall ----------
const surf = new Uint8Array(N), cost = new Uint8Array(N);
const paint = (p, f) => { const b = box(p); for (let j = Math.max(0, (b[1] - OY) / S - 1 | 0); j <= Math.min(GH - 1, (b[3] - OY) / S + 1); j++) for (let i = Math.max(0, b[0] / S - 1 | 0); i <= Math.min(GW - 1, b[2] / S + 1); i++) if (pip(p, (i + .5) * S, (j + .5) * S + OY)) f(j * GW + i); };
V.ground.forEach(g => { const k = { grass: 1, path: 2, pave: 3, water: 4 }[g.c]; paint(g.r[0], c => { if (!g.r.slice(1).some(h => pip(h, cx(c), cy(c)))) surf[c] = k; }); });
const lakes = V.ground.filter(g => g.c === 'water').map(g => g.r[0]); lakes.forEach(p => paint(p, c => surf[c] = 4));
V.build.forEach(b => { if (!b.hall && b.p && b.s !== 'roof:0-1-2-3' && !/^canopy/.test(b.s)) paint(b.p, c => surf[c] = 0); });
const hallIds = Object.keys(V.halls); hallIds.forEach(h => paint(V.halls[h], c => surf[c] = 5));
const COST = [0, 5, 2, 2, 0, 4]; for (let c = 0; c < N; c++) cost[c] = COST[surf[c]];

// ---------- walking distance to one place (Dial's buckets) ----------
const NB = 128, buckets = Array.from({ length: NB }, () => []);
function field(c) {
  const f = new Uint16Array(N).fill(INF); f[c] = 0; buckets.forEach(b => b.length = 0); buckets[0].push(c); let d = 0, left = 1;
  while (left > 0) { const b = buckets[d % NB];
    while (b.length) { const q = b.pop(); left--; if (f[q] !== d) continue; const i = q % GW, j = q / GW | 0;
      for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { if (!u && !v) continue; const a = i + u, e = j + v; if (a < 0 || e < 0 || a >= GW || e >= GH) continue; const n = e * GW + a, k = cost[n]; if (!k) continue; if (u && v && (!cost[j * GW + a] || !cost[e * GW + i])) continue; const nd = d + k * (u && v ? 7 : 5); if (nd < f[n]) { f[n] = nd; buckets[nd % NB].push(n); left++; } } }
    d++; }
  return f;
}
const next = (f, q) => { let b = f[q], n = q; const a = q % GW, e = q / GW | 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { if (a + u < 0 || a + u >= GW || e + v < 0 || e + v >= GH) continue; const o = (e + v) * GW + a + u; if (f[o] < b && (!u || !v || (cost[e * GW + a + u] && cost[(e + v) * GW + a]))) { b = f[o]; n = o; } } return n; };
const openNear = (x, y) => { let b = 1e9, at = 0; for (let c = 0; c < N; c++) if (cost[c]) { const d = Math.hypot(cx(c) - x, cy(c) - y); if (d < b) { b = d; at = c; } } return at; };
const gates = V.marks.filter(m => m.t === 'gate').map(m => ({ id: m.id, n: m.n, x: m.x, y: m.y, c: openNear(m.x, m.y) }));
const main = field(gates[0].c), reach = c => main[c] < INF;

// ---------- footfall: walk from every landmark to every other one and count who passes ----------
const foot = new Float32Array(N), keys = gates.map(g => g.c).concat(V.marks.filter(m => (m.t === 'hall' && !/^H7-/.test(m.id)) || ['INN', 'GARDEN', 'RING'].includes(m.id)).map(m => openNear(m.x, m.y)));
keys.forEach(k => { if (!reach(k)) return; const f = field(k); keys.forEach(j => { let q = j, s = 0; while (q !== k && s++ < 600) { foot[q]++; const n = next(f, q); if (n === q) break; q = n; } }); });
const blur = (a, r) => { const o = new Float32Array(N); for (let c = 0; c < N; c++) { const i = c % GW, j = c / GW | 0; let s = 0, w = 0; for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) { const e = i + u, g = j + v; if (e < 0 || g < 0 || e >= GW || g >= GH) continue; const k = 1 / (1 + u * u + v * v); s += a[g * GW + e] * k; w += k; } o[c] = s / w; } return o; };
const busy = blur(foot, 1), top = [...busy].sort((a, b) => b - a)[N * .06 | 0], isRoad = c => busy[c] > top * .55;
// distance in units to the nearest cell that passes a test
const distTo = test => { const o = new Float32Array(N).fill(999), q = []; for (let c = 0; c < N; c++) if (test(c)) { o[c] = 0; q.push(c); } for (let h = 0; h < q.length; h++) { const c = q[h], i = c % GW, j = c / GW | 0; for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const a = i + u, e = j + v; if (a < 0 || e < 0 || a >= GW || e >= GH) continue; const n = e * GW + a; if (o[n] > o[c] + S) { o[n] = o[c] + S; q.push(n); } } } return o; };
const dRoad = distTo(isRoad), dWall = distTo(c => !surf[c] || surf[c] === 5), dWater = distTo(c => surf[c] === 4), dBlock = distTo(c => !cost[c] || !reach(c));
const trees = new Float32Array(N); V.trees.forEach(t => { const i = t[0] / S | 0, j = (t[1] - OY) / S | 0; if (i >= 0 && j >= 0 && i < GW && j < GH) trees[j * GW + i]++; }); const wood = blur(trees, 4), woodTop = [...wood].sort((a, b) => b - a)[N * .05 | 0];
const hallAt = (x, y) => hallIds.find(h => pip(V.halls[h], x, y));

// ---------- the ground in fine cells: which lawns and yards people may camp on, and how far each point is from the edge of a road ----------
const Q = 3, FW = GW * S / Q, FH = GH * S / Q, FN = FW * FH, kind = new Uint8Array(FN), fi = (x, y) => clamp((y - OY) / Q | 0, 0, FH - 1) * FW + clamp(x / Q | 0, 0, FW - 1), fx = q => (q % FW + .5) * Q, fy = q => ((q / FW | 0) + .5) * Q + OY;
const fill = (rings, k) => { let a = 1e9, b = -1e9; rings[0].forEach(p => { a = Math.min(a, p[1]); b = Math.max(b, p[1]); }); for (let j = Math.max(0, (a - OY) / Q | 0); j <= Math.min(FH - 1, (b - OY) / Q); j++) { const y = (j + .5) * Q + OY + .001, xs = []; for (const p of rings) for (let i = 0, e = p.length - 1; i < p.length; e = i++) if ((p[i][1] > y) !== (p[e][1] > y)) xs.push((p[e][0] - p[i][0]) * (y - p[i][1]) / (p[e][1] - p[i][1]) + p[i][0]); xs.sort((m, n) => m - n); for (let i = 0; i + 1 < xs.length; i += 2) for (let c = Math.max(0, Math.ceil(xs[i] / Q - .5)); c <= Math.min(FW - 1, xs[i + 1] / Q - .5); c++) kind[j * FW + c] = k; } };
V.ground.forEach(g => fill(g.r, { grass: 1, path: 2, pave: 2, water: 4 }[g.c])); lakes.forEach(p => fill([p], 4)); V.build.forEach(b => { if (!b.hall && b.p && b.s !== 'roof:0-1-2-3' && !/^canopy/.test(b.s)) fill([b.p], 0); }); hallIds.forEach(h => fill([V.halls[h]], 5));
// straight-line distance from every fine cell to the nearest one that passes a test (Felzenszwalb and Huttenlocher)
const reachOut = test => { const g = new Float32Array(FN), n = Math.max(FW, FH), f = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1), line = (o, st, m) => { for (let i = 0; i < m; i++) f[i] = g[o + i * st]; let k = 0; v[0] = 0; z[0] = -1e9; z[1] = 1e9; for (let q = 1; q < m; q++) { let e; while ((e = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k]))) <= z[k]) k--; v[++k] = q; z[k] = e; z[k + 1] = 1e9; } k = 0; for (let q = 0; q < m; q++) { while (z[k + 1] < q) k++; g[o + q * st] = (q - v[k]) * (q - v[k]) + f[v[k]]; } };
  for (let q = 0; q < FN; q++) g[q] = test(q) ? 0 : 1e7; for (let i = 0; i < FW; i++) line(i, FW, FH); for (let j = 0; j < FH; j++) line(j * FW, 1, FW); for (let q = 0; q < FN; q++) g[q] = Math.min(999, Math.sqrt(g[q]) * Q); return g; };
const hard = q => kind[q] === 2, wide = reachOut(q => !hard(q)), core = reachOut(q => hard(q) && wide[q] >= 25 && dRoad[toC(fx(q), fy(q))] >= 36), yard = q => hard(q) && core[q] <= 19; // a wide hard square away from the through traffic is a yard, the rest of it is road
const lawn = Uint8Array.from(kind, (k, q) => k === 1 || yard(q) ? 1 : 0), dEdge = reachOut(q => hard(q) && !lawn[q]), dSolid = reachOut(q => !kind[q] || kind[q] > 3);
const ROW = 30, lane = d => d < 4.2 || (d > ROW - 3 && (d + 2.5) % ROW < 5); // one row of camps is this deep, with a way to walk between rows
const edge = (x, y) => dEdge[fi(x, y)], onLawn = (x, y) => lawn[fi(x, y)] === 1, toRoad = (x, y) => { let u = 0, v = 0; for (let a = 0; a < 6.28; a += .5236) { const d = edge(x + Math.cos(a) * 9, y + Math.sin(a) * 9); u -= Math.cos(a) * d; v -= Math.sin(a) * d; } return Math.atan2(v, u); };

// ---------- how much a spot suits a wish ----------
const near = (d, best, width) => Math.exp(-(sq((d - best) / width)));
const suits = { // each returns roughly 0…1
  road: c => near(dRoad[c], 25, 20) * (.5 + .5 * Math.min(1, busy[c] ? 1 : .8)),
  trees: c => Math.min(1, wood[c] / woodTop) * .85 + .15 * Math.min(1, dRoad[c] / 60),
  water: c => near(dWater[c], 27, 26),
  quiet: c => Math.min(1, dRoad[c] / 80) * .7 + .3 * Math.min(1, wood[c] / woodTop),
  power: c => near(dWall[c], 22, 24),
  open: c => Math.min(1, dBlock[c] / 45) * .7 + .3 * near(dRoad[c], 45, 40)
};
const WHY = { road: 'by a busy path, where people pass', trees: 'among the trees', water: 'close to the water', quiet: 'in a quiet corner', power: 'next to a hall, for the power', open: 'out in the open' };

// how full the ground around a point is, compared with the average: 1 = as many fires for its lawns as everywhere else
const NEAR = 80, green = new Float32Array(N); let greenAll = 0; { const g = new Float32Array(N); for (let q = 0; q < FN; q++) if (lawn[q]) { g[toC(fx(q), fy(q))] += Q * Q; greenAll += Q * Q; } const w = Math.ceil(NEAR / S); for (let c = 0; c < N; c++) { const i = c % GW, j = c / GW | 0; if (!g[c]) continue; for (let v = -w; v <= w; v++) for (let u = -w; u <= w; u++) { const k = 1 - Math.hypot(u, v) * S / NEAR; if (k > 0 && i + u >= 0 && i + u < GW && j + v >= 0 && j + v < GH) green[(j + v) * GW + i + u] += g[c] * k; } } }
const crowding = (x, y, list, total) => { let n = 0; for (let i = 0; i < list.length; i++) { const u = list[i].x - x, v = list[i].y - y, d = u * u + v * v; if (d < NEAR * NEAR) n += (1 - Math.sqrt(d) / NEAR) * (list[i].host || list[i].hall ? 0 : 1); } return n * greenAll / (total * Math.max(2500, green[toC(x, y)])); };
const camps = [], cells = []; for (let c = 0; c < N; c++) if (cost[c] && reach(c) && surf[c] !== 5 && dBlock[c] >= 18 && onLawn(cx(c), cy(c))) cells.push(c);
const lots = []; for (let q = 0; q < FN; q++) if (lawn[q] && dEdge[q] >= 9 && dSolid[q] >= 6.5 && reach(toC(fx(q), fy(q)))) lots.push(q);
// clearings nobody camps on, so stages and stray circles have somewhere to grow
const meadows = []; { const big = cells.filter(c => dBlock[c] >= 36 && edge(cx(c), cy(c)) >= 24); for (let t = 0; t < 6000 && meadows.length < 9; t++) { const c = pick(big), r = Math.min(31 + rnd() * 16, edge(cx(c), cy(c)) + 8); if (dBlock[c] < r * .75 || meadows.some(m => Math.hypot(m.x - cx(c), m.y - cy(c)) < 150)) continue; meadows.push({ x: cx(c), y: cy(c), r }); } }
const inMeadow = (x, y, g) => meadows.some(m => Math.hypot(m.x - x, m.y - y) < m.r + g);
// ---------- food, toilets, water, showers, first aid, charging: placed before the camps, each where it shortens the most walks ----------
const services = [], art = [], apart = (l, x, y, r, f) => { for (let i = 0; i < l.length; i++) { const s = l[i], u = s.x - x, v = s.y - y, q = (s.r + r) * f; if (u * u + v * v <= q * q) return false; } return true; }, quay = [], clearOf = (x, y, r) => apart(services, x, y, r, 1) && apart(art, x, y, r, 1) && apart(quay, x, y, r, 1);
const facing = (x, y, r) => { let bf = 0, bs = 1e9; for (let a = 0; a < 6.28; a += .4) { const c = toC(x + Math.cos(a) * r, y + Math.sin(a) * r), s = cost[c] ? dRoad[c] : 1e3; if (s < bs) { bs = s; bf = a; } } return bf; };
// half the width of the newer places; none may cut through a wall or a tree trunk
const WIDE = { waste: 8.7, net: 7.7, care: 7, info: 10.8, guard: 3.7, kids: 12.2, even: 7.4, shade: 10.6, tools: 10.2, locker: 8.4, shuttle: 11, swap: 12.4, laundry: 7.8, sauna: 10.6 }, sides = [...V.build.filter(b => b.p && !b.z0).map(b => b.p), ...hallIds.map(h => V.halls[h])].flatMap(p => p.map((a, i) => [a, p[(i + 1) % p.length]]));
const clean = (type, x, y, f) => { const w = WIDE[type]; if (!w) return true; const c = Math.cos(f), s = Math.sin(f), L = sides.filter(([a, b]) => Math.min(a[0], b[0]) < x + 16 && Math.max(a[0], b[0]) > x - 16 && Math.min(a[1], b[1]) < y + 16 && Math.max(a[1], b[1]) > y - 16);
  for (let u = -w; u <= w + .1; u += w / 4) for (const v of [-9, -6, -3, 0, 3]) { if (v < -6 && type !== 'care' && type !== 'shade') continue; const a = x + c * v - s * u, b = y + s * v + c * u; if (hallAt(a, b) || !onLawn(a, b) && v < 2) return false; for (const [p, q] of L) { const i = q[0] - p[0], j = q[1] - p[1], t = Math.max(0, Math.min(1, ((a - p[0]) * i + (b - p[1]) * j) / (i * i + j * j || 1))); if (Math.hypot(a - p[0] - t * i, b - p[1] - t * j) < 1.8) return false; } }
  return !V.trees.some(t => { const a = t[0] - x, b = t[1] - y; if (Math.abs(a) > 18 || Math.abs(b) > 18) return false; const v = a * c + b * s, u = b * c - a * s; return Math.abs(u) < w + .6 && v > (type === 'care' || type === 'shade' ? -10.5 : -7.5) && v < 2.5; }); };
const serve = (type, x, y, r, o) => { const s = Object.assign({ type, x, y, r, c: toC(x, y), face: facing(x, y, r + 10) }, o); services.push(s); return s; };
// the jetty on the big lake: where the water is wide on both sides and a path is close
const centre = p => [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length], dock = (() => { const L = lakes.reduce((a, b) => { const w = p => { const x = p.map(q => q[0]); return Math.max(...x) - Math.min(...x); }; return w(a) > w(b) ? a : b; }), M = centre(L); let b = -1e9, o = null;
  const over = hallIds.map(h => V.halls[h]).filter(p => p.some(q => pip(L, q[0], q[1]))), off = (x, y) => { if (!pip(L, x, y) || over.some(p => pip(p, x, y))) return -1; let d = 1e9; for (const p of over) for (let i = 0; i < p.length; i++) { const a = p[i], e = p[(i + 1) % p.length], u = e[0] - a[0], v = e[1] - a[1], t = Math.max(0, Math.min(1, ((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v || 1))); d = Math.min(d, Math.hypot(a[0] + u * t - x, a[1] + v * t - y)); } for (let i = 0; i < L.length; i += 2) d = Math.min(d, Math.hypot(L[i][0] - x, L[i][1] - y)); return d; };
  for (let i = 0; i < L.length; i += 5) { const [x, y] = L[i], p = L[(i + L.length - 6) % L.length], n = L[(i + 6) % L.length], l = Math.hypot(n[0] - p[0], n[1] - p[1]) || 1; let u = -(n[1] - p[1]) / l, v = (n[0] - p[0]) / l; if (!pip(L, x + u * 6, y + v * 6)) { u = -u; v = -v; }
    const lx = x - u * 9, ly = y - v * 9, c = toC(lx, ly); if (!cost[c] || !reach(c) || !clearOf(lx, ly, 10)) continue; let ok = 1; for (const a of [12, 22, 32]) for (const e of [-36, -24, 0, 24, 36]) ok = Math.min(ok, off(x + u * a - v * e, y + v * a + u * e) - 6); if (ok < 0) continue;
    const w = -dRoad[c] * .5 - V.trees.filter(t => Math.hypot(t[0] - lx, t[1] - ly) < 12).length * 4 - Math.hypot(x - M[0], y - M[1]) * .05; if (w > b) { b = w; o = { x, y, u, v, lx, ly, c, off, L }; } }
  if (o) quay.push({ x: o.lx, y: o.ly, r: 12 }); return o; })();
V.marks.filter(m => /^wcv?$/.test(m.t) || m.id === 'INN' || m.id === 'GARDEN').forEach(m => { const c = openNear(m.x, m.y); if (reach(c)) serve(/^wc/.test(m.t) ? 'wc' : 'food', cx(c), cy(c), 8, { mark: m }); }); // these exist already
{ const ask = Array.from({ length: 420 }, () => pick(cells)).map(c => [cx(c), cy(c)]);
  const spread = (type, n, r, ok, pool) => { for (let k = 0; k < n; k++) { const have = services.filter(s => s.type === type), now = ask.map(p => have.reduce((d, s) => Math.min(d, Math.hypot(s.x - p[0], s.y - p[1])), 900)); let b = -1e9, at = null;
    for (let t = 0; t < (WIDE[type] && !at ? 9000 : 900); t++) { const far = t > 900 ? 40 : 0, c = pick(pool || cells), x = cx(c), y = cy(c); if ((!pool && dRoad[c] > 54 + far) || dBlock[c] < r || edge(x, y) < r * .7 || (!pool && edge(x, y) > r + 14 + far) || !clearOf(x, y, r) || (ok && !ok(x, y, t))) continue; if (type === 'food' && services.some(s => s.type === 'wc' && Math.hypot(s.x - x, s.y - y) < 42)) continue; let v = 0; for (let i = 0; i < ask.length; i++) v += Math.max(0, now[i] - Math.hypot(ask[i][0] - x, ask[i][1] - y)); v *= .85 + rnd() * .3 + (type === 'food' ? Math.min(.4, busy[c] / top * .3) : 0); if (v > b && clean(type, x, y, facing(x, y, r + 10))) { b = v; at = [x, y]; } }
    if (at) serve(type, at[0], at[1], r); } };
  spread('aid', 3, 14); spread('food', 26, 17); spread('wc', 31, 11); spread('shower', 10, 13); spread('water', 21, 8); spread('power', 13, 10);
  const shore = dock ? dock.L : lakes[0], byGate = (x, y, t) => gates.some(g => Math.hypot(g.x - x, g.y - y) < 60 + t * .12), byLake = cells.filter(c => shore.some(q => Math.hypot(q[0] - cx(c), q[1] - cy(c)) < 60)), calm = (x, y) => busy[toC(x, y)] < top * .4;
  if (byLake.length) spread('sauna', 1, 12, null, byLake); spread('shuttle', 3, 14, byGate); spread('care', 2, 14, calm); spread('info', 5, 9); spread('waste', 13, 10); spread('guard', 6, 7); spread('net', 6, 8); spread('kids', 2, 14, calm); spread('swap', 2, 14); spread('tools', 2, 12); spread('shade', 5, 13); spread('even', 2, 9); spread('locker', 2, 9); spread('laundry', 3, 10); }
// art stations: strewn wide apart, a few steps off the paths
for (let t = 0; t < 9000 && art.length < 12; t++) { const c = pick(cells), x = cx(c), y = cy(c), g = 190 - t / 60; if (dBlock[c] < 18 || edge(x, y) < 13 || edge(x, y) > 60 || !clearOf(x, y, 17) || art.some(a => Math.hypot(a.x - x, a.y - y) < g) || V.trees.some(q => Math.hypot(q[0] - x, q[1] - y) < 8)) continue; art.push({ x, y, r: 15, c, face: facing(x, y, 24) }); }
let air = 3.4; // room between two fires, for the tents
const roomFor = (x, y, r, tight) => apart(camps, x, y, r + (tight ? .8 : air), 1) && !inMeadow(x, y, r * .7) && clearOf(x, y, r * .8) && wheels.every(w => toBody(w, x, y) > r + 4);
function place(com, vision, others) { // com: {n,url,about,own}; others: camps that share the vision
  const wish = com.own || vision.likes, stray = !!com.own || rnd() < .15, r = 6.6 + sq(rnd()) * 2.6 + ((com.guests || []).length) * .7, shy = wish === 'quiet' || wish === 'trees' ? .45 : 1; let b = -1e9, at = null;
  for (let pass = 0; pass < (com.mine ? 7 : 6) && !at; pass++) for (let t = 0; t < (pass > 3 ? 3000 : 600); t++) { // a community added by hand may squeeze in closer than the rest
     let q, x, y; if (others.length && !stray && t % 5 < 3) { const o = others[rnd() * others.length | 0], a = rnd() * 6.283, z = 13 + rnd() * rnd() * 60; x = o.x + Math.cos(a) * z; y = o.y + Math.sin(a) * z; q = fi(x, y); if (!lawn[q] || !reach(toC(x, y))) continue; } else { q = pick(lots); x = fx(q) + (rnd() - .5) * Q; y = fy(q) + (rnd() - .5) * Q; } // look next to friends first
    const R = pass > 3 ? [6, 5.2, 4.6][pass - 4] : Math.max(6, r * [1, .92, .85, .75][pass]), d = dEdge[q]; if (d < R + 3 || dSolid[q] < R || !roomFor(x, y, R, pass > 3) || !tentFree(x, y, pass > 3 ? R - .6 : R + 2)) continue;
    const u = (d - 13.5 + ROW) % ROW, off = Math.min(u, ROW - u) / (ROW / 2); // 0 in the middle of a row, 1 in the lane between two rows
    let v = suits[wish](toC(x, y)) * 1.5 + rnd() * .6 + shy * 1.7 * Math.exp(-d / 34) - off * 1.3;
    v -= Math.max(0, crowding(x, y, camps, 240) - .75) * 2.6; // spread evenly over the whole ground
    if (others.length) { let d = 1e9; for (const k of others) d = Math.min(d, Math.hypot(k.x - x, k.y - y)); v += stray ? -near(d, 0, 120) * .6 : near(d, 16, 60) * 3 - Math.min(1.4, d / 500); }
    else { let d = 1e9; for (const k of camps) if (k.theme === vision.theme) d = Math.min(d, Math.hypot(k.x - x, k.y - y)); if (d < 1e9) v += near(d, 210, 130) * .5; for (const k of camps) if (Math.hypot(k.x - x, k.y - y) < 110) v -= .12; } // a new vision starts where there is room
    if (v > b) { b = v; at = { x, y, r: R }; } }
  if (!at) return null; const k = { id: camps.length, n: com.n, url: com.url, about: com.about, vision, theme: vision.theme, wish, why: WHY[wish], x: at.x, y: at.y, r: at.r, stray: stray && others.length > 0, size: at.r / 9, face: 0, tents: [], people: [], mine: !!com.mine, bring: com.wheels || [], wheels: [], guests: [], links: new Map() };
  if (suits[wish](toC(k.x, k.y)) < .35) k.why = edge(k.x, k.y) < 24 ? 'along a path' : null;
  k.face = toRoad(k.x, k.y) + (rnd() - .5) * .5; // open side towards the road
  camps.push(k); return k;
}
// tents: loose rings, rows and heaps with the open side facing out; each remembers who it belongs to
const tentsAll = [], tentGrid = new Map(), gk = (x, y) => (x / 12 | 0) + ',' + (y / 12 | 0);
const toBody = (t, x, y) => { const c = Math.cos(t.f), s = Math.sin(t.f), u = clamp((x - t.x) * c + (y - t.y) * s, -t.h + 1, t.h - 1); return Math.hypot(x - t.x - c * u, y - t.y - s * u); }; // distance to the middle line of a van
const tentFree = (x, y, gap) => { const i = x / 12 | 0, j = y / 12 | 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) for (const t of tentGrid.get((i + u) + ',' + (j + v)) || []) if ((t.v ? toBody(t, x, y) - 1 : Math.hypot(t.x - x, t.y - y)) < gap) return false; return true; };
function tent(x, y, a, camp, s) { const c = toC(x, y); if (!cost[c] || !onLawn(x, y) || dSolid[fi(x, y)] < 3 || (lane(edge(x, y)) && (edge(x, y) < 4.2 || rnd() < .9)) || !tentFree(x, y, 5.9 + rnd() * 1.6) || !clearOf(x, y, 3) || camps.some(k => k !== camp && Math.abs(k.x - x) < 14 && Math.hypot(k.x - x, k.y - y) < Math.min(k.r, 7) + 2.2)) return null; const t = { x, y, a, s, camp }; tentsAll.push(t); const k = gk(x, y); if (!tentGrid.has(k)) tentGrid.set(k, []); tentGrid.get(k).push(t); return t; }
// homes on wheels: 12 long, 5 wide, door and awning to the right of the way they face
const wheels = [];
function park(x, y, f, v, camp) {
  const h = v === 'atego' ? 8 : 6, c = Math.cos(f), s = Math.sin(f); for (let u = -h; u <= h; u += h / 2) for (const w of [-2.6, 2.6, 6.8]) { const a = x + c * u - s * w, b = y + s * u + c * w, q = toC(a, b); if (!cost[q] || surf[q] === 5) return null; if (w > 3) continue; if (!onLawn(a, b) || edge(a, b) < 2 || hallAt(a, b) || !clearOf(a, b, 3) || !tentFree(a, b, 3.6) || camps.some(k => Math.hypot(k.x - a, k.y - b) < k.r + 1)) return null; }
  const t = { x, y, f, h, a: -f, s: 2.5, v, camp }; if (V.trees.some(q => Math.abs(q[0] - x) < 24 && Math.abs(q[1] - y) < 24 && toBody(t, q[0], q[1]) < 4 + q[2] * .5)) return null; // not under a crown
  wheels.push(t); tentsAll.push(t); if (camp) { camp.wheels.push(t); camp.tents.push(t); } for (const u of [-h, 0, h]) { const k = gk(x + c * u, y + s * u); if (!tentGrid.has(k)) tentGrid.set(k, []); if (!tentGrid.get(k).includes(t)) tentGrid.get(k).push(t); } return t;
}
function parkAt(k, v) { for (let t = 0; t < 260; t++) { const q = k.face + (t < 130 ? .8 + rnd() * 4.7 : rnd() * 6.283), R = k.r + 4.6 + rnd() * (2 + t * .07), p = park(k.x + Math.cos(q) * R, k.y + Math.sin(q) * R, q + Math.PI / 2 + (rnd() - .5) * .35, v, k); if (p) return p; } return null; } // the awning faces the fire
function pitch(k, most) { // three habits, all measured from the road: a row behind the fire, a string along the roadside, a horseshoe open to the road
  if (!k.habit) k.habit = { n: Math.round(k.host ? 2 + rnd() * 2 : 2.8 + k.size + rnd() * 1.8), style: rnd(), gap: 6.6 + rnd() * 2.4, side: rnd() < .5 ? 1 : -1, i: 0 };
  const { n, style, gap, side } = k.habit, f = k.face, c = Math.cos(f), s = Math.sin(f), goal = Math.min(n, most || n) + k.wheels.length, put = (u, v, a) => { const t = tent(k.x + c * v - s * u, k.y + s * v + c * u, a, k, 1.9 + rnd() * .8); if (t) k.tents.push(t); }; // u along the road, v towards it
  const R = k.r + 3; for (let e = 0; e < 34 && k.tents.length < goal; e++) { const i = k.habit.i++, j = i % (n + 3), far = Math.min(16, (i / (n + 3) | 0) * 2.2), w = (rnd() - .5) * 2.4;
    if (style < .4) put((j - n / 2) * gap + w, -R - rnd() * 3 - far, -f + Math.PI / 2 + (rnd() - .5) * .5);
    else if (style < .72) put((j % 2 ? side : -side) * (R + 1 + (j >> 1) * gap) + w, (rnd() - .6) * 6 - far, -f + Math.PI / 2 + (rnd() - .5) * .6);
    else { const q = f + Math.PI + (rnd() - .5) * 4.4, z = R * (1 + rnd() * .3) + far, t = tent(k.x + Math.cos(q) * z, k.y + Math.sin(q) * z, -q + Math.PI / 2 + (rnd() - .5) * .5, k, 1.9 + rnd() * .8); if (t) k.tents.push(t); } }
  for (let i = 0; i < 80 && !k.tents.length; i++) { const q = rnd() * 6.283, z = R + rnd() * 12, t = tent(k.x + Math.cos(q) * z, k.y + Math.sin(q) * z, -q, k, 2); if (t) k.tents.push(t); }
  if (!k.tents.length) { const t = { x: k.x - c * 6.5, y: k.y - s * 6.5, a: 0, s: 2, camp: k }; k.tents.push(t); tentsAll.push(t); }
}
const unpitch = k => { for (let i = tentsAll.length - 1; i >= 0; i--) if (tentsAll[i].camp === k) tentsAll.splice(i, 1); for (const [q, l] of tentGrid) tentGrid.set(q, l.filter(t => t.camp !== k)); for (let i = wheels.length - 1; i >= 0; i--) if (wheels[i].camp === k) wheels.splice(i, 1); k.wheels = []; k.tents = []; };
// up to four communities with the same vision share one fire; each keeps its own flag and tents beside it
function join(com, vision, h) { let at = null; for (let t = 0; t < 160 && !at; t++) { const q = h.face + Math.PI + (rnd() - .5) * (2.6 + t * .025), z = h.r + 6.5 + rnd() * (3 + t * .11), x = h.x + Math.cos(q) * z, y = h.y + Math.sin(q) * z; if (onLawn(x, y) && edge(x, y) > 5 && dSolid[fi(x, y)] > 4 && reach(toC(x, y)) && clearOf(x, y, 3.5) && tentFree(x, y, 5) && camps.every(k => Math.hypot(k.x - x, k.y - y) > (k.host ? 10 : k.r + 4.5))) at = { x, y }; } if (!at) return null;
  const k = { id: camps.length, n: com.n, url: com.url, about: com.about, vision, theme: vision.theme, wish: h.wish, why: h.why, x: at.x, y: at.y, r: 3.2, stray: h.stray, size: .5, face: Math.atan2(h.y - at.y, h.x - at.x), host: h, tents: [], people: [], mine: false, bring: [], wheels: [], links: new Map() }; h.guests.push(k); camps.push(k); return k; }
const byVision = new Map(); VISIONS.forEach(v => byVision.set(v, []));
// ---------- under a roof: Hall 1 is the agora, every other hall is filled with communities, in rows with aisles between them ----------
const AGORA = 'H1', indoor = new Set();
{ const wall = (p, x, y) => { let d = 1e9; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], u = b[0] - a[0], v = b[1] - a[1], t = clamp(((x - a[0]) * u + (y - a[1]) * v) / (u * u + v * v || 1), 0, 1); d = Math.min(d, Math.hypot(a[0] + u * t - x, a[1] + v * t - y)); } return d; };
  const area = p => Math.abs(p.reduce((a, q, i) => a + q[0] * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * q[1], 0) / 2), seen = new Set(), rooms = hallIds.filter(h => { const k = V.halls[h].map(q => q.map(Math.round)).join(); if (h === AGORA || seen.has(k)) return false; seen.add(k); return true; }).sort((a, b) => area(V.halls[b]) - area(V.halls[a]));
  const eager = { power: 0, quiet: 1, open: 2, road: 3, trees: 9, water: 9 }, order = VISIONS.filter(v => eager[v.likes] < 9 && v.list.length > 4).sort((a, b) => eager[a.likes] - eager[b.likes] || b.list.length - a.list.length).map(v => ({ v, l: v.list.filter(c => !c.own && !(c.wheels && c.wheels.length)).slice(0, Math.ceil(v.list.length * .7)) })).filter(q => q.l.length);
  const solid = V.build.filter(b => b.p && !b.z0 && /^(flat|gable|vault)/.test(b.s)).map(b => b.p), room = (x, y, d) => solid.every(p => wall(p, x, y) >= d); // a hall can be several rooms: no fire or mat goes through the walls between them
  for (const h of rooms) { const p = V.halls[h], m = centre(p); let len = 0, dir = 0; p.forEach((a, i) => { const b = p[(i + 1) % p.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]); if (l > len) { len = l; dir = Math.atan2(b[1] - a[1], b[0] - a[0]); } }); const c = Math.cos(dir), s = Math.sin(dir); let best = [];
    for (let e = 0; e < 40; e++) { const ou = rnd() * 13, ov = rnd() * 32, l = []; for (let v = -8; v <= 8; v++) for (let u = -16; u <= 16; u++) { const f = v & 1 ? 1 : -1, a = u * 13 + ou, b = v * 16 + (v & 1 ? 1.6 : -1.6) + ov, x = m[0] + a * c - b * s, y = m[1] + a * s + b * c, bx = x + s * f * 7.5, by = y - c * f * 7.5; if (!pip(p, x, y) || !pip(p, bx, by) || wall(p, x, y) < 6.6 || wall(p, bx, by) < 2.4 || !cost[toC(x, y)] || !reach(toC(x, y)) || !clearOf(x, y, 6) || !room(x, y, 6.2) || ![-2, -1, 0, 1, 2].every(j => room(x + s * f * 8.4 + c * f * j * 2.3, y - c * f * 8.4 + s * f * j * 2.3, 2.8))) continue; l.push([x + (rnd() - .5) * 1.4, y + (rnd() - .5) * 1.4, Math.atan2(c * f, -s * f), a]); } if (l.length > best.length) best = l; }
    best.sort((a, b) => a[3] - b[3]); for (const [x, y, face] of best) { if (!order.length) break; const { v, l } = order[0], com = l.shift(); if (!l.length) order.shift(); indoor.add(com);
      const k = { id: camps.length, n: com.n, url: com.url, about: com.about, vision: v, theme: v.theme, wish: 'power', why: 'under a roof, out of the rain', hall: h, x, y, r: 5.4, stray: false, size: .55, face, tents: [], people: [], mine: false, bring: [], wheels: [], guests: [], links: new Map() };
      for (let j = 0; j < 5; j++) k.tents.push({ mat: 1, x: x - Math.cos(face) * 8.4 - Math.sin(face) * (j - 2) * 2.3, y: y - Math.sin(face) * 8.4 + Math.cos(face) * (j - 2) * 2.3, a: -face, s: 1, camp: k }); camps.push(k); byVision.get(v).push(k); } } }
const settle = (com, vision, wait) => { const l = byVision.get(vision); let k = place(com, vision, l);
  for (let t = 0; t < 60 && k && k.wheels.length < k.bring.length; t++) { while (k.wheels.length < k.bring.length && parkAt(k, k.bring[k.wheels.length])); if (k.wheels.length === k.bring.length || (t > 40 && k.wheels.length) || t === 59) break; unpitch(k); camps.splice(camps.indexOf(k), 1); k = place(com, vision, l) || k; if (!camps.includes(k)) camps.push(k); } // somewhere the vehicles fit too
  if (k) { if (!k.stray) l.push(k); if (!wait) pitch(k); } return k; };
{ // big visions choose first, then everyone fills in around them
  const order = VISIONS.slice().sort((a, b) => b.list.length - a.list.length || 0), fires = new Map(), alone = c => c.own || (c.wheels && c.wheels.length), late = [];
  order.forEach(v => { const l = v.list.filter(c => !alone(c) && !indoor.has(c)), f = v.list.filter(alone); while (l.length) { const c = l.shift(), m = [0, 1, 1, 2, 2, 3][rnd() * 6 | 0]; c.guests = l.splice(0, m); f.push(c); } fires.set(v, f); });
  const light = (c, v) => { const k = settle(c, v, true); (c.guests || []).forEach(g => late.push([g, v, k])); if (!k) late.push([c, v, null]); };
  order.forEach(v => fires.get(v).filter(c => c.wheels && c.wheels.length).forEach(c => light(c, v))); for (let r = 0; r < order[0].list.length; r++) order.forEach(v => { const c = fires.get(v).filter(c => !(c.wheels && c.wheels.length))[r]; if (c) light(c, v); });
  late.forEach(([c, v, h]) => { if (h && join(c, v, h)) return; const l = camps.filter(k => !k.host && !k.hall && k.vision === v && k !== h).sort((a, b) => a.guests.length - b.guests.length); l.some(k => join(c, v, k)) || camps.filter(k => !k.host && !k.hall && k.theme === v.theme).some(k => join(c, v, k)) || camps.filter(k => !k.host && !k.hall && !k.guests.length).some(k => join(c, v, k)); }); // no room there: the next fire over
  for (let m = 1; m < 7; m++) camps.forEach(k => k.hall || pitch(k, m)); // every fire is lit, now the tents go up around them, one each in turn
}
// a few more came on wheels: some to a community, some on their own, all where a van could get to
{ const kinds = ['caravan', 'van', 'truck', 'van', 'caravan']; for (let t = 0, n = 0; t < 500 && n < 9; t++) { const k = pick(camps); if (k.hall || k.wheels.length || dRoad[toC(k.x, k.y)] > 80) continue; if (parkAt(k, kinds[n % 5])) n++; } }
// a bigger gathering needs more of everything: these stand between the finished camps, and only once enough people come. Benches may stand in the shade of a tree, a stall may not
{ const ask = Array.from({ length: 260 }, () => pick(cells)).map(c => [cx(c), cy(c)]), open = []; for (let c = 0; c < N; c++) if (cost[c] && reach(c) && surf[c] !== 5 && dRoad[c] <= 75 && dBlock[c] >= 4 && onLawn(cx(c), cy(c))) open.push(c);
  const known = new Uint8Array(FW * FH), look = new Map(); // 1 = free, 2 = taken; every patch of ground is judged once
  const isFree = (a, b) => { const g = fi(a, b); if (!known[g]) { const q = toC(a, b); known[g] = cost[q] && surf[q] !== 5 && !isRoad(q) && dSolid[g] >= 1.5 && !hallAt(a, b) && !inMeadow(a, b, -5) && apart(services, a, b, 1, .8) && apart(art, a, b, 2, 1) && apart(quay, a, b, 2, 1) && !camps.some(k => Math.abs(k.x - a) < 14 && Math.hypot(k.x - a, k.y - b) < Math.min(k.r, 8) + 1) && wheels.every(t => toBody(t, a, b) >= 4) && tentFree(a, b, 3.4) ? 1 : 2; } return known[g] === 1; };
  const fits = (x, y, f, [w, back, front]) => { const c = Math.cos(f), s = Math.sin(f); for (let u = -w; u <= w + .1; u += w / 4) for (let v = -back; v <= front + .1; v += (back + front) / 3) if (!isFree(x + c * v - s * u, y + s * v + c * u)) return false;
    for (const t of V.trees) { const a = t[0] - x, b = t[1] - y; if (Math.abs(a) > 14 || Math.abs(b) > 14) continue; const v = a * c + b * s, u = b * c - a * s; if (Math.abs(u) < Math.min(w, 6.5) + 1.6 && v > -back - 1 && v < 2.5) return false; } return true; };
  const front = (c, r) => { const k = c * 32 + r; if (!look.has(k)) look.set(k, facing(cx(c), cy(c), r)); return look.get(k); };
  const extra = (type, n, r, body) => { for (let k = 0; k < n; k++) { const have = services.filter(s => s.type === type), now = ask.map(p => have.reduce((d, s) => Math.min(d, Math.hypot(s.x - p[0], s.y - p[1])), 900)); let b = -1e9, at = null, ok = 0;
    for (let t = 0; t < 5000 && ok < 24; t++) { const c = pick(open), x = cx(c), y = cy(c), f = front(c, r + 4) + (t & 1 ? (rnd() - .5) * 1.6 : 0); if (!fits(x, y, f, body) || !clean(type, x, y, f)) continue; ok++; let v = 0; for (let i = 0; i < ask.length; i++) v += Math.max(0, now[i] - Math.hypot(ask[i][0] - x, ask[i][1] - y)); v = v * (.85 + rnd() * .3) + have.reduce((d, s) => Math.min(d, Math.hypot(s.x - x, s.y - y)), 300) * 2; if (v > b) { b = v; at = [x, y, f]; } }
    if (!at) break; serve(type, at[0], at[1], r, { face: at[2] }); const z = (r + 1) * .8; for (let b = -z; b <= z; b += Q / 2) for (let a = -z; a <= z; a += Q / 2) if (a * a + b * b <= z * z) known[fi(at[0] + a, at[1] + b)] = 2; } };
  extra('aid', 2, 11, [6, 8, 4]); extra('food', 14, 14, [13.5, 5.5, 5]); extra('wc', 22, 9, [8.2, 1.5, 6]); extra('food', 13, 13, [13, 5.3, 3.5]); extra('wc', 14, 9, [8.2, 1.5, 6]); extra('shower', 8, 9, [8.2, 1.5, 6]); extra('power', 17, 8, [6, 4, 5]); extra('water', 28, 6, [4.5, 3, 5]);
  extra('care', 1, 11, [6.5, 9, 5]); extra('info', 3, 9, [7.5, 4, 5]); extra('waste', 12, 9, [8, 5, 4.5]); extra('guard', 5, 6, [3.5, 2.5, 4]); extra('net', 6, 8, [7, 3, 5]); extra('kids', 1, 13, [11, 8, 6]); extra('swap', 1, 13, [12, 7, 6]); extra('tools', 1, 11, [8, 7, 5]); extra('shade', 3, 12, [10, 9, 5]); extra('even', 1, 8, [6.5, 4, 5]); extra('locker', 2, 8, [7, 2, 5]); extra('laundry', 2, 9, [8, 7, 5]); }
// lamps along the paths, just off the edge, about as far apart as street lamps
const lamps = []; { const G = 34, at = new Map(), key = (x, y) => (x / G | 0) * 1000 + (y / G | 0); for (let c = 0; c < N; c++) { if (isRoad(c) || dRoad[c] > S * 1.6 || !cost[c] || !reach(c) || surf[c] === 5 || surf[c] === 4) continue; const x = cx(c), y = cy(c), g = key(x, y); let near = false; for (const u of [-1000, 0, 1000]) for (const v of [-1, 0, 1]) for (const l of at.get(g + u + v) || []) near = near || Math.hypot(l.x - x, l.y - y) < G; if (near || !clearOf(x, y, 1) || !tentFree(x, y, 2.5) || hallAt(x, y) || wheels.some(w => toBody(w, x, y) < 3) || V.trees.some(t => Math.hypot(t[0] - x, t[1] - y) < 3)) continue; const l = { x, y }; lamps.push(l); at.set(g, (at.get(g) || []).concat(l)); } }
const solo = []; for (let t = 0; t < 6000 && solo.length < 7; t++) { const c = pick(cells), x = cx(c), y = cy(c); if (edge(x, y) > 40 || dBlock[c] < 18 || inMeadow(x, y, -4) || wheels.some(w => Math.hypot(w.x - x, w.y - y) < 130)) continue; const p = park(x, y, toRoad(x, y) + Math.PI / 2 * (rnd() < .5 ? 1 : -1) + (rnd() - .5) * .4, ['truck', 'caravan', 'van', 'van'][solo.length % 4], null); if (p) solo.push(p); }
// people who came alone or in pairs fill the gaps, mostly near a road, a few together
for (let t = 0; t < 26000 && solo.length < 420; t++) { const q = pick(lots), x = fx(q), y = fy(q), d = dEdge[q]; if (rnd() > (.12 + Math.exp(-d / 26)) / (.4 + sq(crowding(x, y, tentsAll, 1900))) || inMeadow(x, y, -6) || camps.some(k => Math.hypot(k.x - x, k.y - y) < k.r + 3)) continue; const f = toRoad(x, y), c = Math.cos(f), s = Math.sin(f); for (let j = 0, m = 1 + rnd() * 2.6 | 0; j < m; j++) { const o = tent(x - s * j * 7.4 + rnd() * 2, y + c * j * 7.4 + rnd() * 2, -f + Math.PI / 2 + (rnd() - .5) * .6, null, 1.8 + rnd() * .7); if (o) solo.push(o); } }
// a few small things nobody announces, far from each other, a few steps off the paths
const nooks = [], secrets = []; for (let q = 0; q < FN; q++) if (lawn[q] && dEdge[q] >= 4 && dEdge[q] <= 40 && dSolid[q] >= 4 && reach(toC(fx(q), fy(q)))) nooks.push(q);
for (let t = 0; t < 9000 && secrets.length < WORDS.secrets.length; t++) { const q = pick(nooks), x = fx(q), y = fy(q), g = 170 - t / 60; if (!clearOf(x, y, 4) || !tentFree(x, y, 5.5) || inMeadow(x, y, 2) || camps.some(k => Math.hypot(k.x - x, k.y - y) < k.r + 3) || wheels.some(w => toBody(w, x, y) < 5) || V.trees.some(q => Math.hypot(q[0] - x, q[1] - y) < 4) || secrets.some(s => Math.hypot(s.x - x, s.y - y) < g)) continue; const [n, shape, ask, text] = WORDS.secrets[secrets.length]; secrets.push({ id: secrets.length, n, shape, ask, text, x, y, face: toRoad(x, y) }); }
tentsAll.forEach(t => { for (const u of t.v ? [-5, 0, 5] : [0]) { const c = toC(t.x + (u && Math.cos(t.f) * u), t.y + (u && Math.sin(t.f) * u)); if (surf[c] === 1 || surf[c] === 3) cost[c] = 12; } }); // walk around tents, not through them

const drop = k => { unpitch(k); byVision.set(k.vision, byVision.get(k.vision).filter(q => q !== k)); };
return { lamps, kind, onGround: (x, y) => { const k = kind[fi(x, y)]; return k > 0 && k < 4; }, secrets, SEED, again, AGORA, dock, edge, onLawn, dEdge, lawn, FW, FH, Q, art, wheels, toBody, services, clearOf, V, S, GW, GH, OY, INF, N, surf, cost, field, next, toC, cx, cy, box, pip, rnd, pick, clamp, gates, reach, busy, isRoad, dRoad, dBlock, dWater, wood, woodTop, lakes, hallIds, hallAt, camps, meadows, inMeadow, tentsAll, solo, settle, drop, tentFree, WHY };
})();

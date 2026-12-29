/* Ways to show the wind in the landscape. All of them read the same numbers: speed, gusts and where it comes from. */
const WindPart = {
  /* In the sky, behind the hills */
  wind(g, G, K, V, dt, blow, to) {
    const calm = 1 - 0.55 * this.E; if (V.lines > 0.02) this.lines(g, G, K.wind * V.lines * calm, dt, blow, to); if (V.stream > 0.02) this.stream(g, G, K.wind * V.stream * calm, dt, blow, to);
  },
  /* Lines: long strokes that run with the wind. Some of them curl up at the end. */
  lines(g, G, a, dt, k, to) {
    const { w } = this, n = Math.round(lerp(7, 34, k) * clamp(w / 1500, 0.45, 1.2)), way = Math.sign(to), low = lerp(G.high, G.low, 0.7), top = G.wide ? G.h * 0.05 : 60, speed = lerp(110, 1150, k) * Math.abs(to), PIECES = 6, groups = Array.from({ length: PIECES }, () => []);
    const born = (s, first) => { const i = (this.born = (this.born || 0) + 1); s.long = lerp(300, 640, hash(i * 1.3)) * lerp(0.75, 1.35, k) * (G.wide ? 1 : 0.55); s.x = lerp(-0.25, 1, hash(i * 2.1)) * w; s.y = lerp(top, low, hash(i * 3.7)); s.wave = hash(i * 5.1) * TAU; s.high = lerp(6, 20, hash(i * 7.9)); s.curl = hash(i * 9.7) < lerp(0.5, 0.2, k) ? lerp(13, 26, hash(i * 4.3)) * (G.wide ? 1 : 0.7) : 0; s.pace = lerp(0.75, 1.25, hash(i * 6.1)); s.age = first ? hash(i * 8.3) : 0; return s; };
    while (this.streams.length < n) this.streams.push(born({}, true)); this.streams.length = n;
    for (const s of this.streams) {
      s.age += (dt * speed * s.pace) / (s.long * 1.6); if (s.age >= 1) born(s);
      const head = s.age * 1.6, tail = Math.max(0, head - 0.6), tip = Math.min(1, head), turn = s.curl ? 0.62 : 1, gone = 1 - ease((tail - turn + 0.3) / 0.26);
      const at = (u) => { const run = Math.min(u, turn), x = s.x + run * s.long, y = s.y + s.high * Math.sin(s.wave + run * 5) - run * 10; if (u <= turn) return [x, y]; const q = (u - turn) / (1 - turn), b = Math.PI / 2 - q * TAU * 0.86, r = s.curl * (1 - 0.42 * q); return [x + r * Math.cos(b) * 1.15, y - s.curl + r * Math.sin(b)]; };
      if (tip - tail < 0.02 || gone < 0.05) continue; const steps = 5 * PIECES, P = Array.from({ length: steps + 1 }, (_, i) => { const [x, y] = at(lerp(tail, tip, i / steps)); return [way > 0 ? x : w - x, y]; });
      for (let i = 0; i < PIECES; i++) { const p = P.slice(i * 5, i * 5 + 6), show = Math.min(gone, this.hush(p[3][0], p[3][1])), m = Math.round((i + 1) * show) - 1; if (m >= 0) groups[m].push(p); }
    }
    this.brush(g, groups, a, lerp(1.6, 2.3, k), 0.72);
  },
  /* Moving air fades out behind words */
  hush(x, y) { let v = 1; for (const [a, b, c, d] of this.calmed || []) { const far = Math.max(a - x, x - c, b - y, y - d); if (far < 34) v = Math.min(v, Math.max(0.1, (far + 6) / 40)); } return v; },
  brush(g, groups, a, width, top) { g.lineJoin = "round"; g.lineWidth = width; const n = groups.length; groups.forEach((l, i) => { if (!l.length) return; g.lineCap = i === n - 1 ? "round" : "butt"; g.strokeStyle = rgba("#ffffff", a * lerp(0.05, top, ((i + 1) / n) ** 1.4)); g.beginPath(); for (const p of l) { g.moveTo(...p[0]); for (let j = 1; j < p.length; j++) g.lineTo(...p[j]); } g.stroke(); }); },

  /* Stream: hundreds of fine threads that flow over the hills, closer together and faster where it blows harder */
  stream(g, G, a, dt, k, to) {
    const { w, t } = this, n = Math.round(lerp(150, 760, k) * clamp(w / 1500, 0.4, 1.25)), way = Math.sign(to), speed = lerp(70, 980, k) * Math.abs(to), long = lerp(34, 250, k) * (G.wide ? 1 : 0.6), roof = -20, SEG = 5, span = w + long * 2, groups = Array.from({ length: SEG }, () => []); this.run = (this.run || 0) + dt * speed;
    /* A soft copy of the hills, so that the air does not follow every small bump */
    if (this._soft !== this._key) { this._soft = this._key; const M = 40, raw = Array.from({ length: M + 1 }, (_, i) => G.hill((i / M) * w)); this.ridge = raw.map((_, i) => { const l = raw.slice(Math.max(0, i - 3), i + 4); return Math.min(raw[i], l.reduce((q, b) => q + b, 0) / l.length); }); }
    const ridge = (x) => { const v = clamp(x / w) * 40, i = Math.min(39, Math.floor(v)); return lerp(this.ridge[i], this.ridge[i + 1], v - i); };
    for (let i = 0; i < n; i++) {
      const L = hash(i * 1.7) ** 1.35, pace = lerp(0.5, 1.05, L) * lerp(0.8, 1.2, hash(i * 2.9)), x = ((hash(i * 3.3) * span + this.run * pace) % span) - long, wave = hash(i * 4.1) * TAU, X0 = way > 0 ? x : w - x, gust = 0.62 + 0.38 * Math.sin(X0 * 0.006 * way - t * lerp(0.7, 2.6, k) + L * 2.4);
      const at = (px) => { const real = way > 0 ? px : w - px, base = ridge(real) - 7; return [real, lerp(base, roof, L) + (5 + 9 * L) * Math.sin(px * 0.0065 + wave + t * 0.35)]; }, l = long * lerp(0.6, 1.2, hash(i * 5.3)) * lerp(0.7, 1.15, gust);
      for (let s = 0; s < SEG; s++) { const p = [at(x - l * (1 - s / SEG)), at(x - l * (1 - (s + 0.5) / SEG)), at(x - l * (1 - (s + 1) / SEG))], m = Math.round((s + 1) * Math.min(lerp(0.5, 1, gust), this.hush(p[1][0], p[1][1]) * 1.05)) - 1; if (m >= 0) groups[m].push(p); }
    }
    this.brush(g, groups, a, lerp(1.1, 1.7, k), lerp(0.62, 0.8, k));
  },

  /* Trees: they stand on the ridge and bend like real ones, with grass and flying leaves */
  trees(g, G, a, dt, k, to) {
    if (a < 0.02) return; const { w, t, D } = this, { dark, gray } = this.L, way = Math.sign(to), force = clamp(D.wind.now / 75) ** 0.85 * Math.abs(to), wild = clamp(D.wind.blow / 85), tone = (c) => mix(mix(c, "#5d7482", gray * 0.3), "#0a1433", dark * 0.72), sway = (x, i) => force * (0.8 + 0.3 * Math.sin(t * 0.7 + x * 0.004 * way)) + (0.02 + wild * 0.085) * Math.sin(t * lerp(1.5, 4.4, wild) - x * 0.011 * way + i);
    g.save(); g.globalAlpha = a; g.lineCap = "round"; g.strokeStyle = tone("#5d9a6d"); g.lineWidth = G.wide ? 1.6 : 1.2; g.beginPath(); const step = G.wide ? 7 : 5;
    for (let x = 0; x < w; x += step) { const i = Math.round(x / step), px = x + hash(i) * step, l = lerp(7, 17, hash(i + 5)) * G.k, b = clamp(sway(px, 0) * 1.5, -0.3, 1.25), y = G.hill(px) + 2; g.moveTo(px, y); g.quadraticCurveTo(px, y - l * 0.6, px + way * l * Math.sin(b), y - l * Math.cos(b)); } g.stroke();
    for (const [i, q] of (this.woods || []).entries()) if (!q.away) this.tree(g, { ...q, y: G.hill(q.x) + 5 }, sway(q.x, i), way, tone, i); g.restore();
    /* Leaves in the air from a fresh breeze on */
    const n = Math.round(clamp((D.wind.blow - 18) / 60) * (G.wide ? 46 : 20)); this.fly = (this.fly || 0) + dt * lerp(90, 760, k) * Math.abs(to); g.save();
    for (let i = 0; i < n; i++) { const span = w + 120, px = ((hash(i * 1.9) * span + this.fly * lerp(0.7, 1.25, hash(i * 3.1))) % span) - 60, x = way > 0 ? px : w - px, y = G.hill(x) - lerp(4, 190, hash(i * 2.3) ** 1.5) * G.k + 16 * Math.sin(px * 0.013 + i * 2), turn = t * lerp(2, 6, hash(i)) + i; g.globalAlpha = a * 0.92 * this.hush(x, y); g.fillStyle = tone(["#e8a33d", "#c9d35a", "#d9682f", "#7fb56a"][i % 4]); g.beginPath(); g.ellipse(x, y, 5.4 * G.k, 2.5 * G.k * Math.abs(Math.cos(turn)) + 0.8, turn * 0.5, 0, TAU); g.fill(); } g.restore();
  },
  /* Each tree looks for a place that no word and nobody else has taken */
  plantWood(G, taken) { const { w } = this, free = (q) => { const y = G.hill(q.x) + 5, s = q.high * 0.42, b = [q.x - s, y - q.high * 1.08, q.x + s, y - 4]; return q.x > 10 && q.x < w - 10 && !taken.some((n) => b[0] < n[2] && b[2] > n[0] && b[1] < n[3] && b[3] > n[1]); }, out = []; for (const q of this.wood(G)) { const x = [0, -0.02, 0.02, -0.04, 0.04, -0.06, 0.06].map((v) => q.x + v * w).find((x) => free({ ...q, x }) && !out.some((o) => !o.away && Math.abs(o.x - x) < w * 0.036)); out.push(x === undefined ? { ...q, away: true } : { ...q, x }); } this.woods = out; },
  wood(G) { const { w } = this, at = G.wide ? [0.028, 0.086, 0.158, 0.262, 0.352, 0.452, 0.7, 0.785, 0.865, 0.955] : [0.06, 0.24, 0.44, 0.93]; return at.map((q, i) => { const x = q * w; return { x, y: G.hill(x) + 5, high: lerp(58, 112, hash(i * 2.7 + 1)) * G.k * (G.wide ? 1 : 0.8), kind: [0, 1, 0, 2, 0, 1, 0, 2, 1, 0][i] }; }); },
  tree(g, { x, y, high, kind }, bend, way, tone, i) {
    /* A point of the tree: v from the ground (0) to the top (1), s to the side */
    const B = clamp(bend, -0.25, 0.92), at = (v, s = 0) => { const b = B * v * 1.05, up = high * v; return [x + way * up * Math.sin(b) + s * Math.cos(b), y - up * Math.cos(b * 0.9) + way * s * Math.sin(b)]; }, green = [tone("#2f6b52"), tone("#4d8f62")], trunk = tone("#6b4a35");
    g.strokeStyle = trunk; g.lineWidth = high * 0.05; g.beginPath(); g.moveTo(...at(-0.05)); for (let v = 0.2; v <= 0.72; v += 0.13) g.lineTo(...at(v)); g.stroke();
    if (kind === 1) { /* A slim cypress */ for (const [c, z] of [[green[0], 1], [green[1], 0.55]]) { g.fillStyle = c; g.beginPath(); const L = [], R = []; for (let v = 0; v <= 1.001; v += 0.1) { const q = 0.14 + v * 0.9, s = high * 0.135 * z * Math.sin(Math.PI * v ** 0.72) ; L.push(at(q, -s - (z < 1 ? high * 0.03 : 0))); R.unshift(at(q, z < 1 ? s * 0.1 - high * 0.03 : s)); } curve(g, L); curve(g, R, true); g.closePath(); g.fill(); } return; }
    if (kind === 2) { /* A round crown */ for (const [c, l] of [[green[0], [[0.62, -0.2, 0.2], [0.6, 0.19, 0.19], [0.8, 0, 0.23], [0.56, 0, 0.22]]], [green[1], [[0.86, -0.06, 0.12], [0.68, -0.21, 0.1], [0.7, 0.15, 0.09]]]]) { g.fillStyle = c; for (const [v, s, r] of l) { const [px, py] = at(v, s * high); g.beginPath(); g.ellipse(px, py, r * high * (1 + 0.25 * Math.abs(B)), r * high * (1 - 0.14 * Math.abs(B)), way * B * 0.5, 0, TAU); g.fill(); } } return; }
    /* A pine with flat layers, like on Japanese prints */
    for (const [v, s, long] of [[0.42, 0.13, 0.4], [0.55, -0.15, 0.46], [0.7, 0.07, 0.44], [0.84, -0.03, 0.34], [0.97, 0.02, 0.2]]) { const [px, py] = at(v, s * high + way * B * high * 0.16), l = long * high * (1 + 0.2 * Math.abs(B)), b = high * 0.105, turn = way * B * 0.36; g.save(); g.translate(px, py); g.rotate(turn); g.fillStyle = green[0]; g.beginPath(); pill(g, -l / 2, -b / 2, l, b, b / 2); g.fill(); g.fillStyle = green[1]; g.beginPath(); pill(g, -l * 0.4, -b / 2, l * 0.62, b * 0.46, b * 0.23); g.fill(); g.restore(); }
  },

  /* The wind rose, small in the corner or big with the air running through it */
  rose(g, G, K, V, dt, blow) {
    const { D } = this, { x, y, r, big } = G.rose, a = K.wind * (1 - this.E); if (a < 0.02) return; g.save(); g.globalAlpha = a; disc(g, x, y, r, rgba("#0b1a38", lerp(0.45, 0.4, big)));
    if (big > 0.02 && D.wind.known) { /* Air in its true direction, north on top */
      const A = (D.wind.from + 90) * RAD, c = Math.cos(A), s = Math.sin(A), n = Math.round(lerp(26, 90, blow)), long = lerp(0.16, 0.8, blow) * r, SEG = 4, groups = Array.from({ length: SEG }, () => []); this.flow = (this.flow || 0) + dt * lerp(34, 420, blow); g.save(); g.beginPath(); g.arc(x, y, r - 1, 0, TAU); g.clip();
      for (let i = 0; i < n; i++) { const span = r * 2 + long, side = (hash(i * 1.3) * 2 - 1) * r, run = ((hash(i * 2.7) * span + this.flow * lerp(0.7, 1.25, hash(i * 3.9))) % span) - r, at = (u) => { const v = side + 6 * Math.sin(u * 0.022 + i); return [x + u * c - v * s, y + u * s + v * c]; }, l = long * lerp(0.6, 1.1, hash(i * 4.7)); for (let q = 0; q < SEG; q++) groups[q].push([at(run - l * (1 - q / SEG)), at(run - l * (1 - (q + 1) / SEG))]); }
      this.brush(g, groups, a * big, 1.6, 0.55); g.restore();
    }
    g.lineWidth = 1; for (const k of [0.62, 0.8]) { g.strokeStyle = "rgba(255,255,255,.14)"; g.beginPath(); g.arc(x, y, r * k, 0, TAU); g.stroke(); }
    g.strokeStyle = "rgba(255,255,255,.62)"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke();
    for (let i = 0; i < 4; i++) { const q = (i * Math.PI) / 2, d = r - 7; g.strokeStyle = "rgba(255,255,255,.8)"; g.beginPath(); g.moveTo(x + r * Math.cos(q), y + r * Math.sin(q)); g.lineTo(x + d * Math.cos(q), y + d * Math.sin(q)); g.stroke(); }
    if (D.wind.rose) petals(g, x, y, r * lerp(G.wide ? 0.44 : 0.54, G.wide ? 0.36 : 0.46, big), r * 0.9, D.wind.rose); if (big > 0.02) disc(g, x, y, r * 0.33, rgba("#0b1a38", 0.55 * big)); if (D.wind.known) pointer(g, x, y, r - (G.wide ? 3 : 2), D.wind.from, G.wide ? lerp(15, 19, big) * G.k : 10, "#ffffff"); g.restore();
  },
};

/* The sky of the landscape: three sizes of moon, and the events. An event can take over the whole scene, join in at its true place,
   or stay a single line of text. V holds how much of each look is on (0 to 1), so that looks melt into each other. */
const SkyPart = {
  /* ---- The moon ---- */
  moonAt(G, K, V) {
    const { D, w, h } = this, { wide, k } = G, { dark } = this.L, M = D.moon, giant = V.giant * dark, big = V.big + V.giant * (1 - dark), x0 = along(M.azimuth, M.north) * w;
    const R = [(wide ? 32 : 20) * k, wide ? clamp(h * 0.098, 58, 104) : 46 * k, wide ? Math.min(h * 0.24, w * 0.16) : w * 0.33], r = (R[0] * V.small + R[1] * big + R[2] * giant) * K.moon;
    const y0 = lerp(this.arc(G, M.height, x0), G.S(M.height, x0), V.small), xg = lerp(wide ? 0.42 : 0.4, wide ? 0.58 : 0.6, clamp(along(M.azimuth, M.north) * 2 - 0.5)) * w, hy = G.hill(xg), yg = lerp(hy + R[2] * 0.15, wide ? R[2] * 1.24 + 30 : hy - R[2] * 0.5, clamp(M.height / 42) ** 0.6);
    return { x: lerp(x0, xg, giant), y: lerp(y0, yg, giant), r, giant, big, hero: big + giant };
  },
  arc(G, el, x) { const y = G.hill(x), roof = G.wide ? clamp(this.h * 0.098, 58, 104) + 34 : 310 * G.k; return el <= 0 ? y - el * 9 : y - (y - roof) * Math.min(1, el / 64) ** 0.64; },
  moon(g, G, K, V) {
    const { D } = this, { dark, gray, sky } = this.L, M = D.moon, E = D.event, over = this.E; if (K.moon < 0.02) return null;
    const p = this.moonAt(G, K, V), { x, y, r, giant, hero } = p, a = 1 - over, cloud = 1 - gray * 0.55; this.moonPath(g, G, K, V, a); if (M.height < -3 || a < 0.02) return null;
    if (dark > 0.05) { glow(g, x, y, r * lerp(3.4, 2.1, giant), "#fff0cf", 0.42 * dark * lerp(0.35, 1, M.lit) * a * cloud); if (V.small > 0.02) for (let i = 3; i; i--) disc(g, x, y, r * (1 + i * 0.5), rgba("#fff3cf", 0.04 * dark * V.small * a)); }
    if (giant > 0.02) this.month(g, G, p, a);
    const warm = ease((14 - M.height) / 16) * dark, state = E && E.id === "lunar" && this.join > 0.02 ? E.at(D.now) : null;
    g.globalAlpha = a * lerp(0.82, 1, dark) * cloud;
    if (state) { glow(g, x, y, r * 2.6, "#e2602c", 0.5 * state.dark); shadowed(g, x, y, r, state); }
    else if (hero > 0.02) bigMoon(g, x, y, r, { lit: M.lit, tilt: M.tilt, face: M.face, off: dark > 0.3 ? mix(sky[0], "#59639c", 0.28) : null, shine: dark * lerp(0.05, 0.42, ease((0.25 - M.lit) / 0.2)), tint: dark < 0.4 ? "#eef5fb" : warm > 0.02 ? mix("#ffffff", "#ffbf73", warm) : null });
    else moonDisc(g, x, y, r, { lit: M.lit, tilt: M.tilt, on: dark > 0.4 ? "#fdf0cb" : "#f3f7fb", off: dark > 0.4 ? mix(sky[0], "#4a5288", 0.5) : null });
    g.globalAlpha = 1; return { ...p, power: dark * lerp(0.25, 1, M.lit) * a * cloud * hero, color: state ? mix("#fff0cf", "#ff8a4c", state.dark) : mix("#fff0cf", "#ffc27a", warm) };
  },
  /* Its way through the night, from rising to setting */
  moonPath(g, G, K, V, a) {
    const { D, w } = this, M = D.moon, on = V.big * K.moon * a * this.L.dark; if (on < 0.02 || !M.way) return; const P = M.way.map((q) => { const x = along(q.az, M.north) * w; return { t: q.t, p: [x, this.arc(G, q.el, x)] }; });
    for (const r of this.runs(P.filter((q) => q.t <= D.now).map((q) => q.p))) dotted(g, r, rgba("#fff0cf", 0.5 * on), 1.5, []); for (const r of this.runs(P.filter((q) => q.t >= D.now).map((q) => q.p))) dotted(g, r, rgba("#fff0cf", 0.6 * on));
  },
  /* The nights before and after, as a ring around the giant moon: today on top, the next ones to the right */
  month(g, G, { x, y, r, giant }, a) {
    const { D } = this, { sky } = this.L, ring = r * 1.24; g.globalAlpha = giant * a;
    for (const m of D.moon.month) { if (Math.abs(m.off) > 14) continue; const q = (m.off * 12.19 - 90) * RAD, px = x + ring * Math.cos(q), py = y + ring * Math.sin(q), s = r * (m.off ? 0.047 : 0.064); g.globalAlpha = giant * a * (m.off < 0 ? 0.5 : 1); if (!m.off) { g.strokeStyle = "rgba(255,240,207,.9)"; g.lineWidth = 1.5; g.beginPath(); g.arc(px, py, s + 5, 0, TAU); g.stroke(); } moonDisc(g, px, py, s, { lit: m.lit, tilt: m.up ? 0 : 180, on: "#fbeac0", off: mix(sky[0], "#6670ad", 0.42) }); }
    g.globalAlpha = 1;
  },
  /* Its light on the land and on the water */
  shine(g, G, K, m) {
    if (!m || m.power < 0.03) return; const { w } = this, x = m.x, top = G.hill(x), c = m.color;
    g.save(); this.land(g, G); g.clip(); g.globalCompositeOperation = "screen"; g.save(); g.translate(x, top); g.scale(1, 0.42); glow(g, 0, 0, Math.max(w * 0.3, m.r * 2.4), c, 0.42 * m.power); g.restore(); g.restore();
    const q = g.createLinearGradient(x - w * 0.34, 0, x + w * 0.34, 0); q.addColorStop(0, rgba(c, 0)); q.addColorStop(0.5, rgba(c, 0.95 * m.power)); q.addColorStop(1, rgba(c, 0)); g.strokeStyle = q; g.lineWidth = 2.2; g.lineCap = "round"; g.beginPath(); for (const r of this.runs(Array.from({ length: N + 1 }, (_, i) => { const px = G.X((i / N) * 24); return [px, G.hill(px) + 0.5]; }))) r.forEach((p, i) => g[i ? "lineTo" : "moveTo"](...p)); g.stroke();
  },
  /* A path of light on the lake, broken by the waves: thin and close together far away, longer and calmer near us */
  glitter(g, G, K, { x, r, color, power }) {
    if (K.rain < 0.05 || power < 0.03) return; const { t, D } = this, y0 = G.ground - G.month + 6, y1 = lerp(G.ground - 4, this.rail(G).y - (G.wide ? 40 : 28), this.E), rough = lerp(0.6, 1.5, clamp(D.wind.now / 40)); g.lineCap = "round";
    for (let i = 0, y = y0; y < y1 && i < 40; i++) {
      const v = (y - y0) / Math.max(60, G.ground - y0), half = r * lerp(0.42, 0.86, Math.sin(Math.min(1, v * 1.3) * Math.PI * 0.5)), beat = Math.sin(t * lerp(1.1, 1.9, hash(i)) * rough + i * 2.4), l = half * lerp(0.26, 0.92, hash(i + 11)) * (0.78 + 0.22 * beat), c = x + half * 0.16 * Math.sin(t * 0.7 * rough + i * 1.9);
      const calm = Math.min(...[-1, -0.4, 0.4, 1].map((q) => this.hush(c + l * q, y))); g.strokeStyle = rgba(color, power * K.rain * lerp(0.8, 0.34, clamp(v)) * calm * calm); g.lineWidth = lerp(1.6, 3.4, clamp(v)); g.beginPath(); g.moveTo(c - l, y); g.lineTo(c + l, y);
      for (const q of [-1, 1]) if (hash(i * 3 + q) > 0.42) { const at = c + q * (l + half * lerp(0.12, 0.34, hash(i + q * 7))), m = half * lerp(0.03, 0.14, hash(i * 5 + q)) * (0.8 + 0.2 * beat); g.moveTo(at - m, y); g.lineTo(at + m, y); } g.stroke(); y += lerp(5.5, 11, clamp(v));
    }
  },

  /* ---- Events ---- */
  /* Where the big thing of a takeover stands */
  hero(G) { const { w, h } = this, x = G.wide ? w * 0.655 : w * 0.5, r = G.wide ? Math.min(h * 0.225, w * 0.155, Math.max(60, (G.hill(x) - 30) / 1.96)) : Math.min(w * 0.3, h * 0.17); return { x, y: G.wide ? Math.min(h * 0.35, G.hill(x) - r * 0.96) : Math.min(h * 0.46, G.hill(x) - r * 0.9), r }; },
  /* Directions and heights in a takeover: the view turns to where it happens */
  view(G, az, el, span = 210) { const { w } = this, H = this.hero(G), y0 = G.high + 14; return [H.x + (wrap180(az - this.D.event.look.az) / span) * w, y0 - (y0 - (G.wide ? 46 : 250)) * clamp(el / 72, -0.2, 1.1) ** 0.85]; },
  events(g, G, K, V, T) {
    const { D, E, join } = this, e = D.event; if (!e) return; const draw = this[`sky_${e.id}`]; if (E > 0.02) draw.call(this, g, G, e.at(T), E * this.fade, T, true); if (join > 0.02) draw.call(this, g, G, e.at(e.id === "iss" ? T : D.now), join, e.id === "iss" ? T : D.now, false);
  },
  /* Light that an event throws on the whole land: [color, how much it covers] */
  mood(s) { const id = this.D.event.id; return id === "solar" ? ["#0c1233", 0.6 * s.dark, "#0a1030"] : id === "lunar" ? ["#32100f", 0.42 * s.dark, "#140a1c"] : null; },

  sky_lunar(g, G, s, a, T, full) {
    if (!full) return; const { x, y, r } = this.hero(G), e = this.D.event; g.save(); g.globalAlpha = a; glow(g, x, y, r * 2.5, mix("#fff0cf", "#e2602c", s.dark), lerp(0.4, 0.5, s.dark));
    /* Earth's shadow, bigger than the moon */
    g.strokeStyle = "rgba(255,214,180,.34)"; g.lineWidth = 1.5; g.setLineDash([2, 8]); g.lineCap = "round"; g.beginPath(); g.arc(x + s.sx * r, y + s.sy * r, s.U * r, 0, TAU); g.stroke(); g.setLineDash([]);
    shadowed(g, x, y, r, s); g.restore(); this.beam = { x, r, color: mix("#fff0cf", "#ff7a3c", s.dark), power: a * lerp(0.9, 0.75, s.dark) }; this.foot = () => this.row(g, G, a, T, (px, py, q, t) => shadowed(g, px, py, q, e.at(t)));
  },
  sky_solar(g, G, s, a, T, full) {
    const sun = (x, y, r, q, c) => { g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); disc(g, x, y, r, c); disc(g, x + q.bx * r, y + q.by * r, q.k * r, "#0c1030"); g.restore(); };
    if (!full) { const r = this.sunR(G) * 1.25, y = G.S(this.D.sun.height, G.nx); g.globalAlpha = a; disc(g, G.nx, y, r * 1.02, mix(this.L.sky[0], "#0c1030", 0.6)); sun(G.nx, y, r, s, "#ffd96b"); g.globalAlpha = 1; return; }
    const { x, y, r } = this.hero(G), e = this.D.event; g.save(); g.globalAlpha = a; for (let i = 4; i; i--) disc(g, x, y, r * (1 + i * 0.17 + 0.012 * Math.sin(this.t * 1.1 + i)), rgba("#ffe2a0", 0.07 * (1 - 0.35 * s.dark))); glow(g, x, y, r * 2.9, "#ffcf7a", 0.5);
    disc(g, x, y, r * 1.012, "#0c1030"); sun(x, y, r, s, mix("#ffe27a", "#ffc24a", s.dark)); g.restore(); this.beam = { x, r: r * 0.8, color: "#ffd98a", power: a * 0.85 }; this.foot = () => this.row(g, G, a, T, (px, py, q, t) => { disc(g, px, py, q, "#0c1030"); sun(px, py, q, e.at(t), "#ffd96b"); });
  },
  sky_super(g, G, s, a, T, full) {
    if (!full) return; const H = this.hero(G), e = this.D.event, r = H.r * 1.3, up = ease(s.el / 24), x = H.x, y = lerp(G.hill(x) + r * 0.45, G.wide ? Math.max(H.y, r + 40) : H.y, up), warm = 1 - ease(s.el / 26); g.save(); g.globalAlpha = a; glow(g, x, y, r * 2.2, mix("#fff0cf", "#ff9a4d", warm), 0.55);
    bigMoon(g, x, y, r, { lit: 1, face: s.face, tint: mix("#ffffff", "#ffab5e", warm) }); g.strokeStyle = "rgba(40,30,60,.6)"; g.lineWidth = 2; g.setLineDash([2, 8]); g.lineCap = "round"; g.beginPath(); g.arc(x, y, r * e.small, 0, TAU); g.stroke(); g.setLineDash([]); g.restore(); this.beam = { x, r, color: mix("#fff0cf", "#ffa55c", warm), power: a * ease((s.el + 1) / 6) * 0.9 }; this.foot = () => this.line(g, G, a, T);
  },
  sky_shine(g, G, s, a, T, full) {
    if (!full) return; const H = this.hero(G), r = H.r * 1.12, x = H.x, y = G.wide ? Math.max(H.y, r + 36) : H.y, pulse = 0.5 + 0.08 * Math.sin(this.t * 0.7); g.save(); g.globalAlpha = a; glow(g, x, y, r * 2, "#bcd0ff", 0.3); bigMoon(g, x, y, r, { lit: Math.max(0.045, s.lit), tilt: s.tilt, face: s.face, off: mix(this.L.sky[0], "#6f86c8", 0.45), shine: pulse }); g.restore(); this.beam = { x, r: r * 0.7, color: "#ffe7bd", power: a * 0.5 }; this.foot = () => this.line(g, G, a, T);
  },
  sky_pair(g, G, s, a, T, full) {
    const e = this.D.event, tone = { venus: "#fff4cf", jupiter: "#ffdfb0", mars: "#ff8a5a", saturn: "#f1d38f" }, [p, q] = e.e.planets, at = (o) => (full ? this.view(G, o.az, o.el, 150) : this.duo(G, o)), A = at(s.a); g.save(); g.globalAlpha = a;
    if (!full) { spark(g, A[0] - 5, A[1] + 3, 3.4, tone[p], this.t); spark(g, A[0] + 6, A[1] - 3, 2.8, tone[q], this.t + 1); g.restore(); return; }
    /* The place in the sky, and a lens that shows it close up */
    const H = this.hero(G), r = H.r * 0.9, dx = wrap180(s.b.az - s.a.az) * Math.cos(s.a.el * RAD), dy = s.b.el - s.a.el, z = (r * 0.95) / Math.max(0.3, Math.hypot(dx, dy)), x = H.x, y = H.y - H.r * 0.08, sx = G.wide ? Math.min(this.w - 60, x + r * 1.62) : x + r * 1.12, spot = [sx, G.hill(sx) - (G.wide ? 78 : 40) * G.k], far = Math.hypot(spot[0] - x, spot[1] - y), mid = Math.atan2(spot[1] - y, spot[0] - x), open = Math.acos(clamp((r - 5) / far));
    g.strokeStyle = "rgba(255,255,255,.45)"; g.lineWidth = 1.5; for (const q of [-1, 1]) { const b = mid + q * open; g.beginPath(); g.moveTo(x + r * Math.cos(b), y + r * Math.sin(b)); g.lineTo(spot[0] + 11 * Math.cos(b), spot[1] + 11 * Math.sin(b)); g.stroke(); } g.beginPath(); g.arc(...spot, 11, 0, TAU); g.stroke(); disc(g, spot[0] - 2.6, spot[1] - 1.6, 2, "#ffffff"); disc(g, spot[0] + 2.8, spot[1] + 1.8, 1.7, "#ffffff");
    glow(g, x, y, r * 1.9, "#ffe3c4", 0.3); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); const c = g.createLinearGradient(0, y - r, 0, y + r); c.addColorStop(0, mix(this.L.sky[0], "#0d1436", 0.4)); c.addColorStop(1, mix(this.L.sky[1], "#2c2f6b", 0.45)); g.fillStyle = c; g.fillRect(x - r, y - r, r * 2, r * 2);
    const P = [x - (dx * z) / 2, y + (dy * z) / 2], Q = [x + (dx * z) / 2, y - (dy * z) / 2]; dotted(g, [P, Q], "rgba(255,255,255,.6)", 1.5, [1, 7]); spark(g, ...P, r * 0.05, tone[p], this.t); spark(g, ...Q, r * 0.04, tone[q], this.t + 1); g.restore();
    g.strokeStyle = "rgba(255,255,255,.75)"; g.lineWidth = 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); this.lens = { P, Q, names: e.names, x, y, r }; g.restore(); this.beam = { x, r: r * 0.5, color: "#ffe9cf", power: a * 0.4 }; this.foot = () => this.line(g, G, a, T);
  },
  /* Their true place, or right beside the moon when it is giant and stands in the way */
  duo(G, o) { const { D, w, K, V } = this, x = along(o.az, D.south) * w, p = [x, G.S(o.el, x)], m = K.moon > 0.02 && D.moon.height > -2 ? this.moonAt(G, K, V) : null; if (!m || m.giant < 0.01) return p; const a = p[0] - m.x, b = p[1] - m.y, d = Math.hypot(a, b) || 1, need = m.r * 1.11; return d >= need ? p : [m.x + a * lerp(1, need / d, m.giant), m.y + b * lerp(1, need / d, m.giant)]; },
  sky_meteor(g, G, s, a, T, full) {
    const { w, h, t } = this, H = this.hero(G), x = full ? H.x : w * 0.55, y = full ? h * (G.wide ? 0.2 : 0.36) : h * 0.12, n = full ? 26 : 13; g.save(); g.lineCap = "round";
    if (full) { g.strokeStyle = rgba("#ffffff", 0.1 * a); g.lineWidth = 1; g.beginPath(); for (let i = 0; i < 20; i++) { const q = (i / 20) * TAU + 0.1, c = Math.cos(q), d = Math.sin(q); g.moveTo(x + c * 34, y + d * 34); g.lineTo(x + c * w, y + d * w); } g.stroke(); g.strokeStyle = rgba("#d9d2ff", 0.8 * a); g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, 9, 0, TAU); g.stroke(); }
    /* They all seem to come out of one point */
    for (let i = 0; i < n; i++) { const life = lerp(2.4, 6.5, hash(i + 70)), v = (t + i * 1.37) / life, c = Math.floor(v) * 17 + i * 5, q = ((v - Math.floor(v)) * life) / lerp(0.9, 1.7, hash(i + 31)); if (q > 1) continue; const turn = hash(c) * TAU, from = lerp(0.1, 0.34, hash(c + 1)) * w, long = lerp(0.1, 0.24, hash(c + 2)) * w, cs = Math.cos(turn), sn = Math.sin(turn), head = from + long * 1.6 * q, tail = Math.max(from * 0.9, head - long), X = x + cs * head, Y = y + sn * head, k = Math.sin(Math.min(1, q * 1.1) * Math.PI) * a * (full ? this.hush(X, Y) : 1);
      const f = g.createLinearGradient(x + cs * tail, y + sn * tail, X, Y); f.addColorStop(0, "rgba(180,190,255,0)"); f.addColorStop(0.7, rgba("#c9d2ff", 0.55 * k)); f.addColorStop(1, rgba("#ffffff", k)); g.strokeStyle = f; g.lineWidth = lerp(1.6, 3.4, hash(c + 3)) * (full ? 1 : 0.8); g.beginPath(); g.moveTo(x + cs * tail, y + sn * tail); g.lineTo(X, Y); g.stroke(); glow(g, X, Y, 16, "#e6e9ff", 0.8 * k); }
    g.restore(); if (full) this.foot = () => this.rate(g, G, a, T);
  },
  /* Curtains of light: drawn small and pulled up, which makes them soft and cheap */
  sky_aurora(g, G, s, a, T, full) {
    const { w, t } = this, W = 420, H = 230, c = (this.veil = this.veil || Object.assign(document.createElement("canvas"), { width: W, height: H })), f = c.getContext("2d"), tones = ["#43f59a", "#27d8b4", "#8f6bff", "#e05ad0"];
    if (!this.rays) this.rays = tones.map((q) => { const r = document.createElement("canvas"); r.width = 1; r.height = 100; const e = r.getContext("2d"), l = e.createLinearGradient(0, 0, 0, 100); l.addColorStop(0, rgba(q, 0)); l.addColorStop(0.55, rgba(q, 0.35)); l.addColorStop(0.9, rgba(q, 1)); l.addColorStop(1, rgba(q, 0)); e.fillStyle = l; e.fillRect(0, 0, 1, 100); return r; });
    f.clearRect(0, 0, W, H); f.globalCompositeOperation = "lighter"; const power = (s.power || 1) * (full ? 1.45 : 0.85);
    [[150, 0, 1, 0, 118], [120, 2.2, 0.75, 1, 100], [92, 4.1, 0.6, 2, 96], [70, 5.7, 0.4, 3, 74]].forEach(([y0, k, al, tone, tall]) => { for (let x = 0; x < W; x += 2) { const u = x * 0.0125 + k, fold = Math.sin(u + t * 0.09) + 0.5 * Math.sin(u * 2.6 - t * 0.13), y = y0 + 20 * fold, band = 0.5 + 0.5 * Math.sin(u * 0.9 + t * 0.06 + k), ray = 0.62 + 0.38 * Math.sin(x * 0.33 + t * 0.5 + 3 * fold) * Math.sin(x * 0.071 - t * 0.21), v = al * band * ray * power * 0.62; if (v < 0.02) continue; const l = tall * (0.7 + 0.4 * band + 0.25 * Math.sin(u * 3.1 + t * 0.22)); f.globalAlpha = Math.min(1, v); f.drawImage(this.rays[tone], x, y - l, 2.2, l * 1.08); } });
    f.globalAlpha = 1; f.globalCompositeOperation = "source-over"; const high = G.low * (full ? 1.02 : 0.85); g.save(); g.globalAlpha = a; g.globalCompositeOperation = "screen"; g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, w, high); g.restore(); this.beam = { x: w * 0.5, r: w * 0.46, color: "#4df0a6", power: a * (full ? 0.34 : 0.16) * power }; if (full) this.foot = () => this.scale(g, G, a);
  },
  sky_iss(g, G, s, a, T, full) {
    const e = this.D.event, { w } = this, at = (k) => { const p = e.way(k); return full ? this.view(G, p.az, p.el, 230) : this.pass(G, p); }, pts = Array.from({ length: 49 }, (_, i) => at(i / 48)), cut = (l) => { const out = [[]]; l.forEach((p, i) => { if (i && Math.abs(p[0] - l[i - 1][0]) > w / 2) out.push([]); out[out.length - 1].push(p); }); return out; }; g.save(); g.globalAlpha = a;
    for (const l of cut(pts)) dotted(g, l, "rgba(255,240,200,.7)", 2, [1, 8]); const n = Math.round(s.k * 48), trail = pts.slice(Math.max(0, n - 13), n), now = at(s.k); trail.push(now);
    for (const l of cut(trail)) l.forEach((p, i) => { if (!i) return; g.strokeStyle = rgba("#ffe9a8", 0.95 * (i / l.length) ** 1.6); g.lineWidth = lerp(1, full ? 5 : 3.5, i / l.length); g.lineCap = "round"; g.beginPath(); g.moveTo(...l[i - 1]); g.lineTo(...p); g.stroke(); });
    if (s.on) { glow(g, ...now, full ? 60 : 34, "#ffe9a8", 0.9); this.station(g, now[0], now[1], full ? 34 : 18, Math.atan2(now[1] - at(Math.max(0, s.k - 0.02))[1], now[0] - at(Math.max(0, s.k - 0.02))[0])); } g.restore(); if (full) this.foot = () => this.line(g, G, a, T);
  },
  /* Its way when it only joins in: the middle of the scene, so that it never hides behind the numbers */
  pass(G, { az, el }) { const { w } = this, y0 = G.high - 10; return [w * (G.wide ? 0.53 : 0.5) + (wrap180(az - this.D.event.look.az) / 230) * w * (G.wide ? 0.44 : 0.9), y0 - (y0 - (G.wide ? 60 : 280 * G.k)) * clamp(el / 72) ** 0.85]; },
  /* The station as a plain sign: a body and four pairs of wings */
  station(g, x, y, z, turn) { g.save(); g.translate(x, y); g.rotate(turn); const s = z / 20; g.fillStyle = "#ffffff"; g.fillRect(-4.5 * s, -1.6 * s, 9 * s, 3.2 * s); g.fillRect(-0.7 * s, -13 * s, 1.4 * s, 26 * s); g.fillStyle = "#ffd86b"; for (const q of [-1, 1]) for (const v of [7, 11.2]) { g.fillRect(-9 * s, q * v * s - 1.5 * s, 7.4 * s, 3 * s); g.fillRect(1.6 * s, q * v * s - 1.5 * s, 7.4 * s, 3 * s); } g.restore(); },

  /* ---- The time of an event, along the bottom ---- */
  rail(G) { const { w, h } = this; return { x0: G.pad, x1: w - G.pad, y: h - (G.wide ? 178 : 176) }; },
  row(g, G, a, T, draw) {
    const e = this.D.event, R = this.rail(G), n = G.wide ? 11 : 6, list = e.row(n), q = Math.min(G.wide ? 23 : 17, ((R.x1 - R.x0) / n) * 0.36); R.x0 += q; R.x1 -= q; const from = list[0], to = list[n - 1], x = (t) => lerp(R.x0, R.x1, (t - from) / (to - from)); g.save(); g.globalAlpha = a;
    const near = x(clamp(T, from, to)); list.forEach((t) => { const px = x(t), up = 1 + 0.34 * clamp(1 - Math.abs(px - near) / (q * 3)); draw(px, R.y, q * up, t); }); g.fillStyle = "#ffffff"; g.beginPath(); const y = R.y + q * 1.34 + 12; g.moveTo(near, y - 7); g.lineTo(near + 6, y + 3); g.lineTo(near - 6, y + 3); g.closePath(); g.fill(); g.restore(); this.span = { x, y: R.y + q * 1.34 + 18, when: (px) => lerp(from, to, (px - R.x0) / (R.x1 - R.x0)) };
  },
  line(g, G, a, T) {
    const e = this.D.event, R = this.rail(G), [from, to] = e.span || [e.marks[0][0], e.marks[e.marks.length - 1][0]], x = (t) => lerp(R.x0, R.x1, (t - from) / (to - from)), near = x(clamp(T, from, to)); g.save(); g.globalAlpha = a; g.lineCap = "round"; g.lineWidth = 3; g.strokeStyle = "rgba(255,255,255,.28)"; g.beginPath(); g.moveTo(R.x0, R.y); g.lineTo(R.x1, R.y); g.stroke(); g.strokeStyle = e.color === "#5b73b3" ? "#dfe7ff" : e.color; g.beginPath(); g.moveTo(R.x0, R.y); g.lineTo(near, R.y); g.stroke();
    for (const [t] of e.marks) disc(g, x(t), R.y, 4.5, "#ffffff"); disc(g, near, R.y, 15, "rgba(255,255,255,.25)"); disc(g, near, R.y, 8.5, "#ffffff"); g.restore(); this.span = { x, y: R.y + 22, when: (px) => lerp(from, to, (px - R.x0) / (R.x1 - R.x0)) };
  },
  /* Meteors an hour through the night */
  rate(g, G, a, T) {
    const e = this.D.event, R = this.rail(G), H = e.hours, top = Math.max(...H.map((q) => q.rate)), [from, to] = e.span, high = G.wide ? 62 : 50, bar = ((R.x1 - R.x0) / H.length) * 0.56; R.x0 += bar / 2; R.x1 -= bar / 2; const x = (t) => lerp(R.x0, R.x1, (t - from) / (to - from)); g.save(); g.globalAlpha = a;
    for (const q of H) { const on = q.t >= e.start - 10 * MIN && q.t <= e.end + 10 * MIN, v = Math.max(3, (q.rate / top) * high); g.fillStyle = on ? "#c9c2ff" : "rgba(255,255,255,.34)"; g.beginPath(); pill(g, x(q.t) - bar / 2, R.y + 12 - v, bar, v, 2); g.fill(); } const near = x(clamp(T, from, to)); g.fillStyle = "#ffffff"; g.beginPath(); g.moveTo(near, R.y + 17); g.lineTo(near + 6, R.y + 27); g.lineTo(near - 6, R.y + 27); g.closePath(); g.fill(); g.restore(); this.span = { x, y: R.y + 32, when: (px) => lerp(from, to, (px - R.x0) / (R.x1 - R.x0)) };
  },
  /* How strong the northern lights are, and what is needed here */
  scale(g, G, a) {
    const e = this.D.event, R = this.rail(G), n = 9, gap = 6, W = (R.x1 - R.x0 - gap * (n - 1)) / n; g.save(); g.globalAlpha = a;
    for (let i = 0; i < n; i++) { const part = clamp(e.kp - i), x = R.x0 + i * (W + gap); g.fillStyle = "rgba(255,255,255,.2)"; g.beginPath(); pill(g, x, R.y - 5, W, 10, 5); g.fill(); if (part > 0) { g.fillStyle = i + 1 >= e.need ? "#43f59a" : "#2fae9a"; g.beginPath(); pill(g, x, R.y - 5, Math.max(10, W * part), 10, 5); g.fill(); } }
    g.restore(); this.span = { x: (v) => R.x0 + (v / 9) * (R.x1 - R.x0 + gap) - gap / 2, y: R.y + 14 };
  },
};

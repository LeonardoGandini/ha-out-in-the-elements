/*
 * Landscape: everything is one view out of the window. The day runs from left to right, midnight to midnight: the sun crosses the sky,
 * the hills are the temperature, the lake is the rain. The moon, the wind and what it feels like come in several looks (sky.js, wind.js,
 * feels.js), and an event in the sky can take over the whole scene. K: how much of each part is there (0 to 1), V: the same for each look.
 */
/* With fewer plants than this, others stand next to them on the ground */
const FEW = 5;
/* The moon as a small flat picture: how much of it is lit, and on which side. And the sun on the horizon. */
const moonSign = (lit, right) => { const r = n1(8.5 * Math.abs(1 - 2 * lit)); return `<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="#fff" opacity=".22"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17a${r} 8.5 0 0 ${lit < 0.5 ? 0 : 1} 0-17z" fill="#f3e4ba"${right ? "" : ' transform="matrix(-1 0 0 1 24 0)"'}/></svg>`; };
const DAYLIGHT = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true"><path class="l" d="M3 18.5h18M12 4.5v2.6M4.6 8.4l1.9 1.9M19.4 8.4l-1.9 1.9"/><path d="M6.5 15.5a5.5 5.5 0 0 1 11 0z" fill="#ffd24a"/></svg>';
class Landscape {
  constructor(host, card) {
    host.innerHTML = `<canvas role="img"></canvas><svg class="garden" aria-hidden="true"></svg><div class="words"></div><div class="show" hidden></div><div class="tip" hidden></div>`;
    [this.canvas, this.svg, this.words, this.show, this.tip] = host.children; this.host = host; this.card = card; this.W = card.W; this.look = null; this.lookY = 0; this.held = false; const point = (e) => { const b = host.getBoundingClientRect(); this.look = (e.clientX - b.left) / this.z; this.lookY = (e.clientY - b.top) / this.z; };
    host.addEventListener("pointermove", point); host.addEventListener("pointerdown", point); host.addEventListener("pointerleave", () => { this.look = null; });
    this.air = new LIB.wind.Air(); this.z = 1; this.t = 0; this.streams = []; this.flash = { at: -9, x: 0.5, seed: 1 }; this.E = this.join = 0; this.fade = 1;
  }
  data(D) { const uid = D.event ? D.event.uid : ""; if (uid !== this.uid) { this.uid = uid; this.tape = null; } this.D = D; this._key = ""; this.span = null; this.lens = null; }
  /* The height that this look needs */
  need(w) { return w < 820 ? 760 : 600; }
  lay() {}
  size(w, h) { this.w = w; this.h = h; this._key = ""; this._tip = null; this.host.classList.toggle("narrow", w < 820); this.host.style.setProperty("--z", clamp(w / 390, 0.7, 1.2)); }

  geo(K, V) {
    const { w, h, D, E } = this, wide = w >= 820, pad = wide ? clamp(w * 0.035, 32, 64) : 18, k = wide ? clamp(Math.min(h / 840, w / 1040), 0.76, 1.3) : clamp(w / 390, 0.85, 1.25), room = wide ? 268 : 246, many = w < 600 && D.plants.length > 3 && K.plants > 0.35;
    /* Without a lake the hours stand in the soil, below the plants */
    const few = D.plants.length > 0 && D.plants.length < (w < 600 ? FEW - 1 : FEW), high = few && !wide ? Math.max(K.ahead, K.moon, K.sun) : 0, axis = (18 * k + 7 * high) * K.plants * (1 - K.rain), soil = K.plants * (wide ? 80 * k : 68 + 20 * high) + axis, R = D.rain, deep = wide ? clamp(h * 0.19, 96, 200) : many ? 140 : 112;
    /* Many plants on a phone fill the whole width: the rain has its words above them, so the lake is deeper */
    const month = lerp(deep * lerp(many ? 0.76 : 0.5, 1, Math.sqrt(clamp(R.deep / 60))), room, E) * K.rain, week = R.week > 0.05 ? month * lerp(0.42, 0.7, Math.sqrt(clamp(R.week / R.deep))) : 0, today = R.today > 0.05 ? month * lerp(0.2, 0.36, Math.sqrt(clamp(R.today / (R.week || R.deep)))) : 0;
    const shore = h - soil - month - (1 - K.rain) * lerp((1 - K.plants) * 40, room, E), tall = lerp(14, h * (wide ? lerp(0.3, 0.17, E) : lerp(0.2, 0.1, E)), K.temp); let lo = D.temp.lo, hi = Math.max(D.temp.hi, lo + 9);
    /* The scale grows when a look shows what it felt like in degrees */
    const F = D.feels, grow = (v, l) => { if (v > 0.01) { const a = Math.min(lo, ...l), b = Math.max(hi, ...l); lo = lerp(lo, a, v); hi = lerp(hi, b, v); } }, one = D.temp.now + (F.sun || 0); grow(K.feels * V.layer, F.list.filter(known)); grow(K.feels * V.steps, [one, one + (F.wind || 0), F.now]);
    const X = (hour) => (hour / 24) * w, Y = (t) => shore - tall * lerp(0.24, 1, (t - lo) / (hi - lo));
    /* The highest hill at each time: the sun rises and sets right there */
    const rough = Array.from({ length: N + 1 }, (_, i) => Math.min(Y(lo), ...[...D.temp.days.map((d) => d[i]), K.ahead > 0.5 ? D.ahead.list[i] : null].filter(known).map(Y))), edge = rough.map((_, i) => { const l = rough.slice(Math.max(0, i - 5), i + 6); return l.reduce((a, b) => a + b, 0) / l.length; });
    const ridge = rough.map((v, i) => Math.min(v, edge[i]) - 1), hill = (x) => { const v = clamp(x / w) * N, i = Math.min(N - 1, Math.floor(v)); return lerp(edge[i], edge[i + 1], v - i); }, r = K.feels * (wide ? clamp(Math.min(h * 0.056, w * 0.046), 36, 60) : 33), roof = wide ? h * 0.13 : 268 * k;
    const S = (el, x) => { const y = hill(x); return el <= 0 ? y - el * 9 : y - (y - roof) * Math.min(1, el / 60) ** 0.46; };
    /* The ground under somebody: today's hill, later the one of the forecast */
    const floor = (x) => { const v = clamp(x / w) * N, i = Math.min(N - 1, Math.floor(v)), l = x <= X(D.hour) ? D.temp.days[0] : K.ahead > 0.5 ? D.ahead.list : null; if (!l) return hill(x); const a = known(l[i]) ? l[i] : D.temp.now, b = known(l[i + 1]) ? l[i + 1] : D.temp.now; return Y(lerp(a, b, v - i)); };
    const nx = X(D.hour), top = Y(D.temp.now), globe = { x: clamp(nx, r + 10, w - r - 10), y: top - r * 0.94, r }, person = { x: clamp(nx - 14 * k, 46, w - 46), y: top + 4, high: wide ? clamp(Math.min(h * 0.17, w * 0.13), 104, 172) : 92 * k };
    const R0 = wide ? clamp(Math.min(h * 0.12, w * 0.09), 66, 132) : 46 * k, full = lerp(R0, wide ? clamp(Math.min(h * 0.205, w * 0.15), 112, 214) : 60 * k, V.rose), rose = { x: w - pad - full - (wide ? 12 : 8), y: pad + full + (wide ? 12 : 10), r: full * K.wind, full, big: V.rose };
    return { w, h, wide, many, few, pad, k, ridge, soil, axis, month, week, today, shore, tall, lo, hi, X, Y, S, hill, floor, low: Math.max(...edge), high: Math.min(...edge), nx, globe, person, rose, ground: h - soil };
  }

  /* Who stands where: the big wind rose, and the thing that shows what it feels like, keep out of the way of the sun, the moon and each other */
  arrange(G, K, V) {
    const { D, w, h, join } = this, { wide, k, nx } = G, [lw, lh] = this.lead || [wide ? 380 * k : 0, wide ? 410 * k : 0], m = this.moonAt(G, K, V), round = [], over = (box, [x, y, r]) => Math.max(0, r + 8 - Math.hypot(Math.max(box[0] - x, 0, x - box[2]), Math.max(box[1] - y, 0, y - box[3])));
    if (K.sun > 0.3 && D.sun.height > -2) round.push([nx, G.S(D.sun.height, nx), this.sunR(G) * 1.55]); if (K.moon > 0.3 && D.moon.height > -2 && (D.night || D.moon.lit > 0.03)) round.push([m.x, m.y, m.r * (D.night && V.giant > 0.5 ? 1.3 : 1.06)]);
    const outside = (b) => Math.max(0, G.pad - 6 - b[0]) + Math.max(0, b[2] - w + G.pad - 6), text = (b) => (b[0] < lw + 20 && b[1] < lh + 14 ? Math.min(lw + 20 - b[0], lh + 14 - b[1]) : 0), best = (list, cost) => list.reduce((a, q) => { const c = cost(q); return c < a.c ? { q, c } : a; }, { q: list[0], c: Infinity }).q;
    /* The rose first: right on top, or further to the middle when something is up there */
    const R = G.rose, room = (w - G.pad - 12 - (m.x + m.r * lerp(1, 1.3, m.giant)) - 16) / 2, size = wide && K.moon > 0.3 && m.giant > 0.5 && m.x < R.x ? clamp(room / R.full, 0.5, 1) : 1; this.shrink(G, size); const now = V.steps > 0.5 ? this.stepsBox(G, 1) : [nx - 60 * k, G.floor(nx) - 120 * k, nx + 60 * k, G.floor(nx)], bolts = K.bolts > 0.3 ? this.near(G) : [], cost = (x) => { const b = [x - R.full, R.y - R.full, x + R.full, R.y + R.full], c = [x, R.y, R.full]; return round.reduce((a, [px, py, r]) => a + Math.max(0, r + R.full + 26 - Math.hypot(px - x, py - R.y)), 0) * 2 + bolts.reduce((a, [px, py]) => a + Math.max(0, R.full + 24 - Math.hypot(px - x, py - R.y)), 0) * 0.3 + (K.feels > 0.3 ? over(now, c) : 0) * 1.5 + text(b) * 3 + (join > 0.3 ? Math.max(0, R.full + 160 - Math.hypot(w * 0.55 - x, h * 0.2 - R.y)) : 0) + (R.x - x) * 0.05; };
    const rose = wide && V.rose > 0.5 ? best([R.x, w * 0.66, w * 0.56, w * 0.475].filter((x) => x <= R.x), cost) : R.x, ring = K.wind > 0.3 ? [[rose, R.y, R.full]] : [], hits = (b) => [...round, ...ring].reduce((a, q) => a + over(b, q), 0) * 3 + outside(b) * 6 + text(b) * 3;
    const go = [0, -0.7, 0.7, -1.2, 1.2, -1.8, 1.8, -2.5, 2.5].map((q) => nx + q * (wide ? 100 : 62) * k), stand = (half, tall) => best(go, (x) => hits([x - half, G.floor(x) - tall, x + half, G.floor(x)]) + Math.abs(x - nx) * 0.12), r = G.globe.r, H = G.person.high, wet = D.rain.now > 0.1;
    return { size, rose, globe: stand(r + 4, r * 1.94), person: stand(H * (wet ? 0.36 : 0.24), H * (wet ? 1.52 : 1.08)), side: best([1, -1], (q) => hits(this.stepsBox(G, q)) + (q < 0 ? 4 : 0)) };
  }
  /* Everybody walks to the new place instead of jumping there */
  settle(G, soft) { const to = this.plan, at = (this.spot = this.spot || { ...to }); for (const k in to) at[k] = k === "side" || k === "size" ? to[k] : lerp(at[k], to[k], soft); this.stand(G, at); }
  shrink(G, by) { const R = G.rose, less = R.full * (1 - by); R.full -= less; R.r *= by; R.x += less; R.y -= less; }
  stand(G, { size, rose, globe, person }) { if (!G.done) this.shrink(G, size); G.rose.x = rose; G.globe.x = globe; G.globe.y = G.floor(globe) - G.globe.r * 0.94; G.person.x = person; G.person.y = G.floor(person) + 4; }

  /* What stays still is drawn once: the sky with the path of the sun, and the hills */
  still(G, K, high) {
    const { D, w, h } = this, layer = (i) => { const c = ((this.layers = this.layers || [])[i] ||= document.createElement("canvas")), g = fit(c, w, h); g.clearRect(0, 0, w, h); return [c, g]; }, dark = ease((-high - 1) / 8), gray = ease((D.cloud - 0.35) / 0.6);
    const sky = skyAt(high).map((c, i) => mix(c, dark > 0.5 ? "#141b33" : i ? "#a9b4c2" : "#4c5a70", gray * 0.62)), night = (c, k = 0.6) => mix(c, "#0b1230", dark * k);
    const [back, g] = layer(0), s = g.createLinearGradient(0, 0, 0, G.low); s.addColorStop(0, sky[0]); s.addColorStop(0.35, mix(sky[0], sky[1], 0.2)); s.addColorStop(1, sky[1]); g.fillStyle = s; g.fillRect(0, 0, w, h);
    const [front, f] = layer(1), [lines, l] = layer(2), base = G.shore + 3, haze = night(sky[1], 0.2), deep = night(mix("#1d5a6b", "#4b5c6d", gray * 0.6), 0.72), bare = night("#4d8a72");
    const points = (values) => values.map((v, i) => (known(v) ? [G.X((i / N) * 24), G.Y(v)] : null)).filter(Boolean);
    const slope = (P, far) => {
      if (P.length < 2) return null;
      const c = f.createLinearGradient(0, G.Y(D.temp.hi), 0, base); for (let i = 0; i <= 8; i++) { const v = i / 8, t = lerp(D.temp.hi, D.temp.lo, Math.min(1, v / 0.76)); c.addColorStop(v, mix(mix(mix(bare, night(heat(t)), K.temp), deep, ease(v * 0.94) * 0.86), haze, far)); }
      return { P, c };
    };
    /* The edges of the hills are drawn apart from them, so that they can make room for words */
    const fill = (q, a = 1) => { if (!q) return; l.globalCompositeOperation = "destination-out"; for (const c of [f, l]) { c.globalAlpha = a; c.fillStyle = q.c; c.beginPath(); c.moveTo(q.P[0][0], h); curve(c, q.P, true); c.lineTo(q.P[q.P.length - 1][0], h); c.closePath(); c.fill(); c.globalAlpha = 1; } l.globalCompositeOperation = "source-over"; }, calm = 1 - 0.7 * this.E;
    const crest = (q, a, dash = []) => { if (!q || K.temp < 0.05) return; dotted(l, q.P, rgba("#ffffff", a * K.temp * calm), 1.5, dash); };
    /* Land for the hours that nothing is known about */
    const low = G.Y(G.lo) + 1, [now, one, two] = D.temp.days, a = slope(points(two), 0.74), b = slope(points(one), 0.5); fill(slope([[0, low], [w, low]], 0.6)); fill(a); crest(a, 0.3); fill(b); crest(b, 0.5);
    /* Today grows with the day. What comes next is a forecast: you can see through it. */
    const end = [G.nx, G.Y(D.temp.now)], P = points(now).filter((p) => p[0] < end[0] - 2); if (!P.length) P.push([Math.min(0, end[0] - 3), end[1]]); P.push(end);
    if (K.ahead > 0.02) { const next = points(D.ahead.list).filter((p) => p[0] > end[0] + 2), q = next.length ? slope([end, ...next], 0) : null; fill(q, 0.5 * K.ahead); crest(q, 0.8 * K.ahead, [1, 7]); }
    const far = Math.min(170, w * 0.11); fill(slope([...P, ...Array.from({ length: 14 }, (_, i) => { const x = (i + 1) / 14; return [end[0] + far * x, lerp(end[1], h + 4, ease(x))]; })], 0)); crest(slope(P, 0), 0.95);
    return { back, front, lines, sky, dark, gray };
  }
  clear() { const l = this.L.lines.getContext("2d"); l.save(); l.globalCompositeOperation = "destination-out"; l.fillStyle = "rgba(0,0,0,.34)"; for (const [a, b, c, d] of this.calmed) for (let i = 0; i < 6; i++) { l.beginPath(); pill(l, a - 3 - i * 4, b - 1 - i * 3, c - a + 6 + i * 8, d - b + 2 + i * 6, 8 + i * 3); l.fill(); } l.restore(); }
  /* A line in the sky, cut where words stand */
  runs(P) { const out = [[]]; for (const p of P) { if (this.hush(...p) > 0.5) out[out.length - 1].push(p); else if (out[out.length - 1].length) out.push([]); } return out; }

  /* The time that a takeover shows. As long as an event has not begun it is a time lapse: it runs through the event and rests at the best moment.
     Once it is there, the picture shows what happens right now. A finger along the bottom moves the time by hand. */
  play(dt) {
    const e = this.D.event, s = this.span, now = this.D.trial ? this.D.now : this.card._now; this.fade = 1; this.held = false; this.free = false; if (!e) return this.D.now;
    if (s && s.when && this.E > 0.6 && this.look !== null && Math.abs(this.lookY - s.y + 30) < 54) { this.held = this.free = true; return clamp(s.when(this.look), e.from, e.to); }
    if (!this.D.trial && now >= e.begin) return clamp(now, e.from, e.to);
    const LONG = e.long || 24, REST = 5, best = clamp(e.best, e.from, e.to), a = (LONG * (best - e.from)) / (e.to - e.from), p = this.tape ?? a; this.free = this.D.trial; if (!dt) return best;
    this.tape = (p + dt) % (LONG + REST); this.fade = clamp(Math.min(p, LONG + REST - p) / 0.5, 0, 1); return p < a ? lerp(e.from, best, p / a) : p < a + REST ? best : lerp(best, e.to, (p - a - REST) / Math.max(0.01, LONG - a));
  }

  frame(dt, K0, V) {
    const { D, w, h } = this, e = D.event; this.t += dt; const t = this.t; this.E = e ? ease(V.full) * ease(K0.sky) * K0.moon : 0; this.join = e ? V.join * K0.sky * K0.moon : 0; const E = this.E, q = 1 - E, K = { ...K0, plants: K0.plants * q, ahead: K0.ahead * q, feels: K0.feels * q, sun: K0.sun * q, bolts: K0.bolts * q };
    this.K = K; this.V = V; const T = this.play(dt), high = E > 0.01 ? Math.round(lerp(D.sun.height, D.sunAt(T), E) * 2) / 2 : D.sun.height, G = this.geo(K, V), g = fit(this.canvas, w, h), key = [DPR, high, Math.round(E * 200), Math.round(this.join * 50), ...Object.values(PARTS).map((k) => Math.round(K[k] * 200)), ...Object.values(V).map((v) => Math.round(v * 100))].join();
    if (key !== this._key) { this._key = key; this.own = K.moon * (V.big + V.giant); this.L = this.still(G, K, high); this.plan = this.arrange(G, K, V); G.done = true; this.stand(G, this.plan); const near = (words) => (K.bolts > 0.02 ? this.place(G, K, V, words) : []); this.strikes = near([]); this.write(G, K, V, K0); this.strikes = near(this.calmed); this.clear(); }
    this.settle(G, dt ? 1 - Math.exp(-dt * 6) : 1);
    const { back, front, lines, sky, dark, gray } = this.L; this.G = G; const blow = this.air.beat(dt, D.wind.now / 3.6, D.wind.blow / 3.6), side = -Math.sin(D.wind.from * RAD), to = (side < 0 ? -1 : 1) * Math.max(0.45, Math.abs(side)), draw = (c) => g.drawImage(c, 0, 0, w, h);
    const full = e && e.id === "meteor" ? 1.2 * E : 0, s = E > 0.02 ? e.at(T) : this.join > 0.02 ? e.at(D.now) : null, mood = s && this.mood(s), shade = mood ? mood[1] * Math.max(E, this.join * 0.55) : 0, out = s && e.id === "lunar" ? s.dark * Math.max(E, this.join) : 0;
    draw(back); stars(g, w, G.low, dark * (1 - gray * 0.8), t, Math.round((G.wide ? 130 : 60) * (1 + 1.3 * out + full))); if (shade > 0.01) { g.fillStyle = rgba(mood[0], shade); g.fillRect(0, 0, w, h); }
    this.sunPath(g, G, K); const m = this.moon(g, G, K, V); if (K.sun > 0.02 && D.sun.height > -4 && !(e && e.id === "solar" && this.join > 0.5)) this.sun(g, G, K);
    this.clouds(g, G, to); if (K.wind > 0.02) this.wind(g, G, K, V, dt, blow, to);
    this.beam = null; this.foot = null; if (e) this.events(g, G, K, V, T); if (K.bolts > 0.02 && this.strikes.length) this.storm(g, G, K);
    draw(front); draw(lines); if (K.wind * V.trees > 0.02) this.trees(g, G, K.wind * V.trees, dt, blow, to);
    this.feels(g, G, K, V); this.lake(g, G, K); if (K.plants > 0.01) this.soil(g, G); if (shade > 0.01) { this.land(g, G); g.fillStyle = rgba(mood[2], shade); g.fill(); }
    const light = this.beam || m; if (light) { this.shine(g, G, K, light); this.glitter(g, G, K, light); }
    if (K.rain > 0.3 && D.rain.now) this.drops(g, G, K, side); if (K.wind > 0.02) this.rose(g, G, K, V, dt, blow); if (this.foot) this.foot(); this.title(T, s, K0); this.read(g, G, K);
  }
  /* Its way through the day: behind us solid, ahead dotted */
  sunPath(g, G, K) {
    const { D } = this, { dark } = this.L, a = 0.4 * K.sun * (1 - dark * this.own) * (1 - 0.5 * dark); if (a < 0.01) return; const P = D.sun.path.map((v, i) => { const x = G.X((i / N) * 24); return [x, G.S(v, x)]; }), i = Math.round((D.hour / 24) * N);
    for (const r of this.runs(P.slice(0, i + 1))) dotted(g, r, rgba("#ffffff", a), 1.5, []); for (const r of this.runs(P.slice(i))) dotted(g, r, rgba("#ffffff", a));
  }
  sun(g, G, K) { const { D, t } = this, { sky, gray } = this.L, y = G.S(D.sun.height, G.nx), r = this.sunR(G) * K.sun, warm = mix("#ffe27a", "#ff9a4d", ease((12 - D.sun.height) / 12)); for (let i = 3; i; i--) disc(g, G.nx, y, r * (1 + i * (0.5 + 0.03 * Math.sin(t * 1.3 + i))), rgba("#fff6d0", 0.11 * (1 - gray * 0.6))); disc(g, G.nx, y, r, mix(warm, sky[1], gray * 0.55)); }
  /* The land as a shape, from the highest hills down */
  land(g, G) { const { w, h } = this; g.beginPath(); g.moveTo(0, h); G.ridge.forEach((y, i) => g.lineTo((i / N) * w, y)); g.lineTo(w, h); g.closePath(); }
  /* Under the finger: the time and its temperature */
  read(g, G, K) {
    const { D, W, w } = this, i = this.look === null || this.E > 0.4 ? null : clamp(Math.round((this.look / w) * N), 0, N - 1), later = i !== null && D.midnight + i * D.step > D.now, v = i === null || K.temp < 0.5 ? null : later ? (K.ahead > 0.5 ? D.ahead.list[i] : null) : D.temp.days[0][i], say = known(v) ? i : null;
    if (say !== null) { const x = G.X((i / N) * 24), y = G.Y(v); g.strokeStyle = "rgba(255,255,255,.6)"; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, y); g.lineTo(x, G.shore); g.stroke(); disc(g, x, y, 8, "rgba(255,255,255,.4)"); disc(g, x, y, 4.5, "#ffffff"); const half = 84; this.tip.style.transform = `translate(${Math.round(clamp(x, half, w - half))}px,${Math.round(y - 20)}px) translate(-50%,-100%)`; }
    const id = say === null ? null : `${say}${K.feels > 0.5}${D.now}`; if (id === this._tip) return; this._tip = id; this.tip.hidden = say === null; if (say === null) return; const old = D.temp.days[1][i], f = D.feels.list[i];
    this.tip.innerHTML = `${W.t("tip_at", { temperature: `<b>${W.deg(v)}</b>`, time: D.clock(D.midnight + i * D.step) })}<span>${later ? W.t("tip_forecast") : [K.feels > 0.5 && known(f) && W.t("tip_felt", { temperature: W.deg(f) }), known(old) && W.t("tip_yesterday", { temperature: W.deg(old) })].filter(Boolean).join("<br>")}</span>`;
  }
  sunR(G) { return (G.wide ? 40 : 24) * G.k; }

  /* Flat bands with round ends, like the mist on Japanese prints */
  clouds(g, G, to) {
    const { D, w } = this, n = Math.round(D.cloud * (G.wide ? 11 : 7)), { sky, dark, gray } = this.L, top = G.wide ? G.h * 0.08 : 262 * G.k, low = G.high + 20, color = mix(mix("#ffffff", "#74818f", gray * 0.7), sky[0], dark * 0.72), calm = 1 - 0.35 * this.E;
    for (let i = 0; i < n; i++) {
      const u = (G.wide ? 1 : 0.62) * lerp(0.75, 1.25, hash(i + 3)) * G.k, span = w + 700 * u, x = ((((hash(i * 3 + 1) * span + this.t * to * (3 + D.wind.now * 0.25) * lerp(0.6, 1.2, hash(i + 9))) % span) + span) % span) - 350 * u, y = lerp(top, low, (i + 0.5) / n + 0.05 * Math.sin(i * 7)), bar = 24 * u;
      g.fillStyle = rgba(color, calm * lerp(0.42, 0.72, gray) * lerp(0.6, 1, hash(i + 21))); g.beginPath();
      for (const [a, b, len] of [[-150, 0, 300], [-70, -1, 210], [-196, 1, 230], [20, 1, 150]].slice(0, 2 + Math.round(hash(i + 5) * 2))) pill(g, x + a * u, y + b * bar * 0.92, len * u, bar, bar / 2);
      g.fill();
    }
  }
  /* The strikes of the last hour: near ones are tall, far ones small on the horizon */
  near(G) { const all = this.D.bolts.near, last = all.filter((_, i) => (all.length - 1 - i) % Math.ceil(all.length / 7) === 0); return last.map((s, i) => { const x = lerp(0.04, 0.96, (i + 0.5 + 0.7 * (hash(s.t / 1e5) - 0.5)) / last.length) * this.w; return [x, G.hill(x) - lerp(4, 30, hash(i + 4)) * G.k, lerp(26, G.wide ? 150 : 88, clamp(1 - s.km / 26) ** 1.6) * G.k]; }); }
  /* A strike steps aside when somebody else stands there already */
  place(G, K, V, words) {
    const { D, w } = this, P = G.person, wet = D.rain.now > 0.1, m = this.moonAt(G, K, V), busy = [...words], ring = (on, x, y, r) => { if (on) busy.push([x - r, y - r, x + r, y + r]); };
    ring(K.sun > 0.3 && D.sun.height > -2, G.nx, G.S(D.sun.height, G.nx), this.sunR(G) * 1.1); ring(K.moon > 0.3 && D.moon.height > -2 && (D.night || D.moon.lit > 0.03), m.x, m.y, m.r); ring(K.wind > 0.3, G.rose.x, G.rose.y, G.rose.full); ring(K.feels * V.globe > 0.3, G.globe.x, G.globe.y, G.globe.r); if (K.feels * V.person > 0.3) busy.push([P.x - P.high * (wet ? 0.4 : 0.26), P.y - P.high * (wet ? 1.5 : 1.08), P.x + P.high * (wet ? 0.4 : 0.26), P.y]);
    return this.near(G).map(([x, y, s]) => { for (const d of [0, -30, 30, -60, 60, -95, 95, -135, 135, -180, 180]) { const X = x + d * G.k, Y = y + G.hill(X) - G.hill(x), b = [X - s * 0.24, Y - s, X + s * 0.48, Y]; if (b[0] < 6 || b[2] > w - 6 || busy.some((n) => b[0] < n[2] + 6 && b[2] > n[0] - 6 && b[1] < n[3] + 4 && b[3] > n[1] - 4)) continue; busy.push(b); return [X, Y, s]; } return null; }).filter(Boolean);
  }
  storm(g, G, K) {
    const { w } = this, F = this.flash, last = this.strikes, age = this.t - F.at;
    if (this.D.bolts.active && age > 1.4 + 2.4 * hash(F.seed)) { F.at = this.t; F.seed++; F.x = lerp(0.3, 0.8, hash(F.seed * 1.7)); }
    last.forEach((q, i) => bolt(g, ...q, rgba("#ffd045", K.bolts * lerp(0.45, 1, (i + 1) / last.length))));
    const on = age < 0.42 ? (age < 0.07 || (age > 0.13 && age < 0.22) ? 1 : 0.45 * (1 - age / 0.42)) : 0; if (!on) return;
    g.fillStyle = rgba("#e2dcff", 0.2 * on * K.bolts); g.fillRect(0, 0, w, G.h); g.strokeStyle = rgba("#ffffff", on * K.bolts); g.lineJoin = "round"; g.lineWidth = 3.2 * G.k; g.beginPath(); let x = F.x * w, y = 0; const down = G.hill(x) + 20; g.moveTo(x, y);
    for (let i = 0; y < down; i++) { x += (hash(F.seed * 9 + i) - 0.5) * 92 * G.k; y += lerp(26, 62, hash(F.seed * 5 + i)) * G.k; g.lineTo(x, Math.min(y, down)); } g.stroke();
  }
  lake(g, G, K) {
    if (K.rain < 0.01) return;
    const { w, D } = this, { dark, gray } = this.L, tones = ["#3b93ae", "#1f718f", "#12516e"].map((c, i) => mix(mix(c, "#5d7482", gray * 0.25), "#091634", dark * [0.62, 0.6, 0.55][i])), wind = clamp(D.wind.now / 50);
    [G.month, G.week, G.today].forEach((high, i) => {
      if (high < 1) return; const y = G.ground - high, a = lerp(1.4, 5.5, wind) * (1 - i * 0.12), l = lerp(170, 250, hash(i)); g.fillStyle = tones[i]; g.beginPath(); g.moveTo(0, G.ground + 5);
      for (let x = 0; x <= w + 12; x += 12) g.lineTo(x, y + a * Math.sin((x / l) * TAU + this.t * lerp(0.5, 1.6, wind) * (i % 2 ? -1 : 1) + i * 2) + a * 0.5 * Math.sin((x / l) * 2.7 * TAU - this.t * 0.8)); g.lineTo(w, G.ground + 5); g.closePath(); g.fill();
    });
  }
  drops(g, G, K, side) {
    const { w, D } = this, n = Math.round(clamp(Math.sqrt(D.rain.now) * w * 0.085, 40, 520)), lean = side * clamp(D.wind.now / 55, 0, 0.8), y1 = G.ground - G.month * 0.5; g.strokeStyle = rgba("#e2f2ff", 0.6 * K.rain); g.lineWidth = 1.6; g.lineCap = "round"; g.beginPath();
    for (let i = 0; i < n; i++) { const v = lerp(520, 860, hash(i)), long = lerp(9, 26, hash(i + 7)), y = ((hash(i + 40) * (y1 + 60) + this.t * v) % (y1 + 60)) - 30, x = ((((hash(i + 90) * w * 1.4 + y * lean) % (w * 1.4)) + w * 1.4) % (w * 1.4)) - w * 0.2; g.moveTo(x, y); g.lineTo(x - long * lean, y - long); } g.stroke();
    for (let i = 0; i < Math.min(26, n / 5); i++) { const age = (this.t * 0.9 + hash(i + 3)) % 1, seed = Math.floor(this.t * 0.9 + hash(i + 3)) * 13 + i, x = hash(seed) * w, y = lerp(G.ground - G.month + 9, G.ground - 8, hash(seed + 1)); g.strokeStyle = rgba("#ffffff", 0.5 * (1 - age) * K.rain); g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, y, 3 + 15 * age, 1 + 4 * age, 0, 0, TAU); g.stroke(); }
  }
  soil(g, G) {
    const { w, h, D } = this, { dark } = this.L, wet = D.plants.reduce((a, p) => a + p.wet, 0) / D.plants.length / 100, top = mix(mix("#a9794f", "#7a4d30", wet), "#141330", dark * 0.5), low = mix(mix("#6d462c", "#43291c", wet), "#0d0d22", dark * 0.5);
    const edge = (y) => { g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w + 16; x += 16) g.lineTo(x, y + this.bump(x)); g.lineTo(w, h); g.closePath(); g.fill(); };
    g.fillStyle = top; edge(G.ground); g.fillStyle = low; edge(G.ground + 14 * G.k);
  }
  bump(x) { return 3 * Math.sin((x / this.w) * 11 + 0.6) + 1.4 * Math.sin((x / this.w) * 31); }

  /* The words of a takeover: what happens, until when, where to look. Below them the weather in one line. */
  title(T, s, K) {
    const { D, W, E, span } = this, e = D.event, box = this.show; if (E < 0.02) { if (!box.hidden) box.hidden = true; return; }
    const wide = this.G.wide, head = this.card._config.show_header, now = W.brief(D, K, wide), at = e.live || !this.free ? (head ? D.time : "") : `${D.dayOf(T)}, ${D.clock(T)}`, say = (this.free ? s : e.at(D.now)).line;
    const html = `<div class="head"><p>${D.place && head ? `${D.place}, ` : ""}<span class="at"></span></p><h2>${e.name}</h2><p class="say"></p>${[...e.facts, wide && e.note, e.veil].filter(Boolean).map((q) => `<p>${q}</p>`).join("")}</div><div class="ticks"></div><div class="names"></div><div class="now">${now.map(([a, b, id]) => `<div${tap(id)}><b>${b}</b><span>${a}</span></div>`).join("")}</div>`;
    if (box._html !== html) { put(box, html); this.at = box.querySelector(".at"); this.say = box.querySelector(".head .say"); this.ticks = box.querySelector(".ticks"); this.names = box.querySelector(".names"); }
    if (box.hidden) box.hidden = false; box.style.opacity = ease((E - 0.35) / 0.65); put(this.at, at); put(this.say, say); if (!span) return;
    const list = e.id === "aurora" ? [[0, W.t("calm"), ""], [e.need - 0.5, W.of("lunar", "label_needed"), ""], [9, W.t("storm"), ""]] : e.marks.map(([t, n]) => [t, n, D.clock(t)]), ticks = list.map(([t, n, c]) => `<div style="left:${Math.round(span.x(t))}px;top:${Math.round(span.y)}px">${n}${c ? `<b>${c}</b>` : ""}</div>`).join("");
    if (this.ticks._html !== ticks) { put(this.ticks, ticks); let end = -99; for (const n of this.ticks.children) { const half = n.offsetWidth / 2, x = clamp(parseFloat(n.style.left), half + this.G.pad, this.w - half - this.G.pad); n.style.left = `${x}px`; n.style.visibility = x - half < end + 8 ? "hidden" : ""; if (!n.style.visibility) end = x + half; } }
    if (this.lens && e.id === "pair") { const l = this.lens; put(this.names, l.names.map((n) => `<span>${n}</span>`).join("")); [l.P, l.Q].forEach(([x, y], i) => { this.names.children[i].style.transform = `translate(${Math.round(x)}px,${Math.round(y + l.r * 0.2)}px) translate(-50%,0)`; }); }
  }

  /* Words are real text. Each one knows a few places and takes the first that is free; when none is, it stays away. */
  write(G, K, V) {
    const { D, W, w, h, E } = this, { wide, pad, k } = G, B = D.bolts, R = D.rain, F = D.feels, M = D.moon, e = D.event, c = this.card._config, q = 1 - E, list = [], solid = [], keep = (x, y, a, b) => solid.push(b ? [x - a, y - b, x + a, y + b] : { ring: [x, y, a] }), add = (show, cls, html, ...spots) => { last = show * q > 0.35 ? { show: show * q, cls, html, spots } : null; if (last) list.push(last); }, /* the sensor behind the last ones, and fewer words for a tight place */ about = (id) => { if (last && id) last.id = id; }, less = (html) => { if (last) last.less = html; }, lines = (...l) => l.filter(Boolean).map((n) => `<span>${n}</span>`).join(""), r = G.rose.full; let last = null;
    const right = (x) => x < w * (wide ? 0.72 : 0.5), both = (x, y, a, to = right(x)) => { const p = [x + a, y, 0, 0.5], m = [x - a, y, 1, 0.5]; return to ? [p, m] : [m, p]; }, away = (x) => (Math.abs(x - G.nx) > 20 ? x > G.nx : right(x)), side = (x) => (right(x) ? "feel" : "feel end"), dot = (c) => `<i style="background:${c}"></i>`;
    const edge = (x0, x1) => { const l = G.ridge.slice(clamp(Math.floor((x0 / w) * N), 0, N), clamp(Math.ceil((x1 / w) * N), 0, N) + 1); return [Math.min(...l), Math.max(...l)]; }, soft = K.bolts > 0.35 ? this.strikes.map(([x, y, s]) => [x - s * 0.22, y - s, x + s * 0.24, y]) : [], halo = [], behind = (l, x, y, r) => l.push({ ring: [x, y, r], sky: true });
    if (K.wind > 0.35) keep(G.rose.x, G.rose.y, r);
    const next = K.moon < 0.35 ? "" : e ? (V.line * K.sky > 0.5 ? `<p class="next">${dot(e.color)}<b>${e.name}</b><br>${e.at(D.now).line}${e.veil ? `<br>${e.veil}` : ""}</p>` : "") : D.soon ? `<p class="next">${dot(D.soon.color)}${D.soon.name} ${D.soon.when}</p>` : "", diff = W.diff(D), humid = W.humid(D);
    add(1, "lead", `${c.show_header ? `<p>${D.place ? `${D.place}, ` : ""}${D.time}</p>` : ""}${K.temp > 0.35 ? `<h2${tap(c.temp_entity)}>${W.deg(D.temp.now)}</h2>${diff ? `<p class="say">${diff}</p>` : ""}${humid ? `<p${tap(c.humidity_entity)}>${humid}</p>` : ""}` : ""}${next}`, [pad, pad, 0, 0]);
    const speed = W.speed(D.wind.now, true), gust = W.gusts(D), from = W.wind_from(D); add(K.wind, "in", `<b style="font-size:${Math.round(r * lerp(0.38, wide ? 0.25 : 0.3, V.rose) * Math.min(1, 3 / speed.length + 0.12))}px">${speed}</b><i>${W.windUnit}</i>`, [G.rose.x, G.rose.y, 0.5, 0.5]); about(c.wind_entity);
    if (wide) add(K.wind, "side", `<strong>${W.force(D.wind.now)}</strong>${lines(from, gust)}`, ...(G.rose.x > w * 0.8 ? [[G.rose.x - r - 30 * k, G.rose.y, 1, 0.5], [w - pad, G.rose.y + r + 24, 1, 0]] : [[G.rose.x + r + 30 * k, G.rose.y - r * 0.4, 0, 0.5], [G.rose.x - r - 30 * k, G.rose.y - r * 0.4, 1, 0.5]]), (_, a, b) => { const y = G.rose.y + r + 22, [top, low] = edge(G.rose.x - a / 2, G.rose.x + a / 2); return [G.rose.x, y + b < top - 4 ? y : Math.max(y, low + 10), 0.5, 0]; }), less(`<strong>${W.force(D.wind.now)}</strong>${lines(gust || from)}`); else add(K.wind, "side", lines(D.wind.known ? big(W.from(D)) : W.force(D.wind.now), gust), [w - pad, G.rose.y + r + 10, 1, 0]); about(D.wind.known ? c.direction_entity : c.wind_entity);
    const below = K.wind > 0.35 && G.rose.x > w * 0.8 ? G.rose.y + r + (wide ? 26 : 56) : pad; if (B.count) { add(K.bolts, "side", W.bolts(D, wide).map((n, i) => (i ? `<span>${n}</span>` : `<strong>${n}</strong>`)).join(""), [w - pad, below, 1, 0], [w - pad, below + 92 * k, 1, 0]); about(c.strikes_entity); }

    /* What it feels like: a value of its own, next to the thing that shows it */
    const deg = W.deg(F.now), name = W.of("temperature", "feels_like"), level = W.feels(D), why = wide ? `<span>${W.why(D)}</span>` : "", short = `<span>${name}</span><strong class="deg">${deg}</strong><span>${level}</span>`, felt = short + why, by = c.feels_source === "station" ? c.feels_entity : c.globe_entity || c.temp_entity;
    if (K.feels * V.globe > 0.35) { const { x, y, r: s } = G.globe; keep(x, y, s); add(K.feels * V.globe, "in", `<b style="font-size:${Math.round(s * 0.6 * Math.min(1, 4.6 / deg.length))}px">${deg}</b>`, [x, y, 0.5, 0.5]); about(by); add(K.feels * V.globe, side(x), `<span>${name}</span><strong>${level}</strong>${why}`, ...both(x, y, s + 18, away(x)), [clamp(x, pad + 40, w - pad - 34), y + s + 8, 0.5, 0], [clamp(x, pad + 40, w - pad - 34), y - s - 10, 0.5, 1]); about(by); less(`<span>${name}</span><strong>${level}</strong>`); }
    if (K.feels * V.layer > 0.35) {
      const y = G.Y(F.now), y0 = G.Y(D.temp.now), at = (dir) => { const x0 = (a) => (dir > 0 ? G.nx + 30 : G.nx - 30 - a), band = (x, a) => { const i = clamp(Math.floor((x / w) * N), 0, N), l = [...F.list.slice(i, clamp(Math.ceil(((x + a) / w) * N), 0, N) + 1), ...D.temp.days[0].slice(i, clamp(Math.ceil(((x + a) / w) * N), 0, N) + 1)].filter(known).map(G.Y); return l.length ? [Math.min(...l), Math.max(...l)] : [y, y]; };
        return [(_, a, b) => { const x = x0(a), top = Math.min(edge(x, x + a)[0], band(x, a)[0]) - 12; return Math.min(y, y0) - top < 96 * k ? [x, Math.min(top, y + b / 2), 0, 1] : [-999, 0, 0, 0]; }, (_, a, b) => { const x = x0(a), low = Math.max(band(x, a)[1], y - b / 2) + 12; return low + b < G.shore - 24 ? [x, low, 0, 0] : [-999, 0, 0, 0]; }, (_, a) => [x0(a), y, 0, 0.5]]; };
      keep(G.nx, (y + y0) / 2, 14, Math.abs(y - y0) / 2 + 14); add(K.feels * V.layer, side(G.nx), `<em>${name}</em> <b class="deg">${deg}</b><span>${level}${wide ? `. ${W.why(D)}` : ""}</span>`, ...((p, q) => [p[0], q[0], q[1], p[1], p[2], q[2]])(at(right(G.nx) ? 1 : -1), at(right(G.nx) ? -1 : 1))); about(by); less(short);
    }
    if (K.feels * V.person > 0.35) { const P = G.person; if (D.rain.now > 0.1) keep(P.x, P.y - P.high * 0.75, P.high * 0.38, P.high * 0.76); else keep(P.x, P.y - P.high * 0.5, P.high * 0.24, P.high * 0.54); add(K.feels * V.person, side(P.x), felt, ...both(P.x, P.y - P.high * 0.56, P.high * (D.rain.now > 0.1 ? 0.42 : 0.26) + 16, away(P.x))); about(by); less(short); }
    if (K.feels * V.steps > 0.35) {
      const S = this.stepsOf(G), tall = S.list.map((q) => [Math.min(G.Y(q.from), G.Y(q.to)), Math.max(G.Y(q.from), G.Y(q.to))]); S.list.forEach((q, i) => solid.push([q.x - S.wide / 2, tall[i][0], q.x + S.wide / 2, tall[i][1]]));
      const ax = S.side > 0 ? 0 : 1, ex = S.end + S.side * (wide ? 20 : 15); add(K.feels * V.steps, S.side > 0 ? "feel" : "feel end", short, ...[0, 16, -16, 32, -40].map((d) => [ex, G.Y(S.to) + d * k, ax, 0.5]), [(G.nx + S.end) / 2, Math.min(G.Y(S.to), ...tall.map((q) => q[0])) - 52, 0.5, 1]); about(by);
      S.list.forEach((q, i) => { const by = `<b>${q.by > 0 ? "+" : "\u2212"}${W.gap(q.by, 0)}</b>`; add(K.feels * V.steps, "step", `${by}<span>${q.name}</span>`, [q.x, tall[i][0] - 6, 0.5, 1], [q.x, tall[i][1] + 6, 0.5, 0]); less(by); });
    }

    /* The sun and the moon */
    const until = M.next ? W.moon(M.next.up, M.next.t) : "", m = this.moonAt(G, K, V), up = M.height > -0.8 && K.moon > 0.35, own = e && this.join > 0.35 ? { lunar: "moon", super: "moon", shine: "moon", solar: "sun" }[e.id] || "sky" : "", hot = own ? `<strong>${dot(e.color)}${e.name}</strong>${lines(e.at(D.now).line, e.veil)}` : "", event = (cls, ...spots) => { add(this.join, cls, hot, ...spots); if (last) last.late = 1; };
    if (K.sun > 0.35) {
      const sx = G.nx, sy = G.S(D.sun.height, sx), sr = this.sunR(G) * 2 + 14;
      if (D.sun.height > -0.8) { behind(solid, sx, sy, this.sunR(G)); if (own === "sun") event("feel", [sx + sr, sy, 0, 0.5], [sx - sr, sy, 1, 0.5]); else { add(W.sun(D) ? K.sun : 0, "tag", W.sun(D), [sx + sr, sy, 0, 0.5], [sx - sr, sy, 1, 0.5], [sx, sy - sr, 0.5, 0.5]); about(c.uv_entity); } }
      else if (known(D.sun.again)) { const i = G.X(D.hourOf(known(D.sun.rise) ? D.sun.rise : D.sun.again)); add(K.sun * (V.giant > 0.5 ? 0 : 1), "tag", `${W.of("solar", "field_sunrise")} ${D.clock(D.sun.again)}`, [Math.max(pad, i + 14), G.hill(i) - 20, 0, 0.5]); }
    }
    if (up && M.height > 1 && (D.night || M.lit > 0.02)) {
      const ring = m.r * 1.24 + 26, s = D.night && V.giant > 0.5 ? ring : m.r * (D.night && V.small > 0.5 ? 2 : 1.12) + 14; behind(solid, m.x, m.y, D.night && V.giant > 0.5 && wide ? m.r * 1.3 : m.r); if (D.night && V.giant > 0.5) { behind(solid, m.x, m.y - m.r * 1.24, m.r * 0.13); behind(halo, m.x, m.y, m.r * 1.3); } const lit = W.t("moon_lit", { n: Math.round(M.lit * 100) });
      if (own === "moon") event("feel", ...both(m.x, m.y, s), [m.x, m.y + s, 0.5, 0]);
      else if (D.night && V.giant > 0.5) { add(K.moon, "feel", `<strong>${M.name}</strong>${lines(lit, until, W.month(D))}`, [m.x + ring, m.y - ring * 0.25, 0, 0.5], [m.x + ring, m.y + 30, 0, 0.5], (box) => [pad, box[3] + 16, 0, 0]); less(`<strong>${M.name}</strong>${lines(until || lit)}`); }
      else if (D.night && V.big > 0.5) add(K.moon, side(m.x), `<strong>${M.name}</strong>${lines(lit)}`, ...both(m.x, m.y, s), [m.x, m.y + s, 0.5, 0]);
      else if (D.night || (wide && M.lit > 0.03)) add(K.moon, "tag", M.name, ...both(m.x, m.y, s), [m.x, m.y + s + 6, 0.5, 0.5]);
      if (D.night && V.big > 0.5 && M.way) for (const [t, i] of [[M.rise, 0], [M.set, 60]]) { const x = along(M.way[i].az, M.north) * w; add(K.moon, "tag", W.moon(!i, t), [x + (i ? 12 : -12), G.hill(x) - 16, i ? 0 : 1, 0.5], [x, G.hill(x) - 16, 0.5, 0.5]); }
    } else if (K.moon > 0.35 && D.night && V.small < 0.5 && M.way) { const x = along(M.way[0].az, M.north) * w; add(K.moon, "tag", W.moon(true, M.rise), [x + 14, G.hill(x) - 18, 0, 0.5], [x - 14, G.hill(x) - 18, 1, 0.5]); }
    if (own === "sky") { const n = e.at(D.now), [x, y] = e.id === "pair" ? this.duo(G, n.a) : e.id === "iss" ? this.pass(G, e.way(0.5)) : [w * (wide ? 0.55 : 0.5), h * (wide ? 0.2 : 0.42)]; if (e.id === "iss") for (let i = 0; i < 49; i += 2) { const [a, b] = this.pass(G, e.way(i / 48)); halo.push([a - 8, b - 6, a + 8, b + 6]); } if (e.id === "pair") keep(x, y, 14); event(e.id === "aurora" || e.id === "meteor" ? "mid" : side(x), ...(e.id === "aurora" || e.id === "meteor" ? [[x, y, 0.5, 0.5], [x, y + 70, 0.5, 0.5]] : e.id === "iss" ? [[x, y + 26, 0.5, 0], [x, y + 80, 0.5, 0]] : [...both(x, y, 30), [x, y + 28, 0.5, 0], [x, y - 28, 0.5, 1]])); }

    const { today, week, month, ground } = G, L = []; if (K.rain > 0.35) { if (R.month) L.push([month, D.month, R.month, c.monthly_entity]); if (week) L.push([week, W.of("rain", "field_week"), R.week, c.weekly_entity]); if (known(R.today)) L.push(today ? [today, W.of("rain", "field_today"), R.today, c.daily_entity || c.rate_entity] : [0, W.t("rain_none"), null, c.daily_entity || c.rate_entity]); }
    const amount = (name, mm) => `${name}${mm === null ? "" : ` <b>${W.mm(mm)}</b>`}`; if (G.many && L.length) { const l = [...L].reverse(), line = (n) => l.slice(0, n).map((q) => amount(q[1], q[2])).join(" \u00b7 "); add(K.rain, "level", line(3), [w - pad, ground - month + 18, 1, 0.5]); about(l[0][3]); less(line(2)); }
    else L.forEach(([v, name, mm, id], i) => { const under = L[i + 1] ? L[i + 1][0] : 0, line = v ? ground - lerp(under, v, 0.5) : ground - Math.min(22, month * 0.22); add(K.rain, "level", amount(name, mm), [w - pad, v && !under && L.length === 2 && !today ? ground - month * 0.62 : line, 1, 0.5]); about(id); });
    if (R.now && wide) { add(K.rain, "level", W.t("rain_now", { rate: W.mm(R.now, "/h") }), [w - pad, ground - month - 20, 1, 0.5], ...[0.84, 0.8, 0.76].map((v) => [w * v, ground - Math.max(month - 16, 14), 0.5, 0.5]), [w * 0.8, ground - month - 20, 0.5, 0.5]); about(c.rate_entity); }
    /* The next days stand on the ground next to a few plants when there is room for them, otherwise below the temperature */
    const degrees = (d) => `<b>${W.deg(d.hi, 0)}</b>${known(d.lo) ? ` ${W.deg(d.lo, 0)}` : ""}`, ahead = D.ahead.days.slice(0, wide ? 4 : 3), days = (list) => list.map((d) => `<div>${weatherSign(d.cond, 28)}${degrees(d)}<span>${d.short}</span></div>`).join("");
    const low = K.plants > 0.35 && G.few, others = low ? this.beside(K, up && M.height > 1 && (D.night || (wide && M.lit > 0.03))) : [], spots = this.spots(G), down = low && K.ahead > 0.35 && ahead.reduce((sum, d) => sum + this.shelf.air + (wide ? 37 : 0) + plain(degrees(d)).length * (wide ? 8.2 : 7), 0) <= this.shelf.to - this.shelf.from;
    if (down) { const week = [...D.ahead.days, ...D.ahead.later].map((d) => [weatherSign(d.cond, 28), degrees(d), d.short, c.weather_entity]); this.shelf.days = week.length; others.unshift(...week); }
    else { add(K.ahead, "days", days(ahead), (box) => [pad, box[3] + (wide ? 22 * k : 14), 0, 0], () => [pad, Math.max(...taken.filter((o) => !o.ring && Math.abs(o[0] - pad) < 2 && o[3] < G.shore).map((o) => o[3])) + (wide ? 20 * k : 13), 0, 0]); about(c.weather_entity); less(days(ahead.slice(0, 2))); }
    const line = ground + G.axis + (h - ground - G.axis) * 0.6; if (K.plants > 0.35) spots.forEach(([px, P, cut]) => { const wet = `<b>${W.num(P.wet)}%</b>`; add(K.plants, `plant${P.dry ? " dry" : ""}`, `${wet}<span${cut ? ` style="max-width:${cut}px"` : ""}>${P.name}</span>`, [px, line, 0.5, 0.5]); about(P.id); less(wet); });
    if (others.length) add(K.plants, "shelf", others.map(([sign, value, name, id]) => `<div${tap(id)}>${sign}<p>${value}</p><span>${name}</span></div>`).join(""), [w - pad, wide ? line : line + 19, 1, wide ? 0.5 : 1]);
    if (K.temp > 0.35) for (const o of wide ? [3, 6, 9, 12, 15, 18, 21] : [6, 12, 18]) add(K.temp, "hour", D.axis(o), [G.X(D.at(o)), K.plants > 0.35 && K.rain < 0.35 ? ground + 17 * k : G.shore - 14, 0.5, 0.5]);
    const rank = (l) => (l.cls === "hour" ? 2 : l.late || 0); list.sort((a, b) => rank(a) - rank(b)); put(this.words, list.map((l) => `<div class="${l.cls}" style="--k:${n1(k * 10) / 10}"${tap(l.id)}>${l.html}</div>`).join(""));
    const calmed = []; let taken = [...solid], lead = [0, 0, 0, 0]; list.forEach((l, i) => { l.node = this.words.children[i]; if (l.cls === "shelf") this.shelve(l.node, G); l.size = [l.node.offsetWidth, l.node.offsetHeight]; });
    /* What matters always gets a place: the nearest free one, first with air around it, then closer to its neighbors */
    const inside = (o) => edge(o[0], o[2])[1] < o[1] - 3, hit = (o, m, gap = 2) => { let deep; return m.some((n) => n.sky && (deep ??= inside(o)) ? false : n.ring ? Math.hypot(Math.max(o[0] - n.ring[0], 0, n.ring[0] - o[2]), Math.max(o[1] - n.ring[1], 0, n.ring[1] - o[3])) < n.ring[2] + 5 : o[0] < n[2] + 4 + gap && o[2] > n[0] - 4 - gap && o[1] < n[3] + gap && o[3] > n[1] - gap); };
    const roam = (from, gap, reach, over) => { const fits = (o) => o[0] >= pad - 6 && o[2] <= w - pad + 6 && o[1] >= pad - 6 && o[3] <= G.shore - 6 && !hit(o, taken, gap) && (over || !hit(o, halo)); let second = null; for (let d = 8; d < reach; d += 8) for (const [x0, y0, x1, y1, ax] of from) for (let n = 0; n < 24; n++) { const dx = Math.cos((n / 24) * TAU) * d * k * 1.25, dy = Math.sin((n / 24) * TAU) * d * k, o = [x0 + dx, y0 + dy, x1 + dx, y1 + dy, ax]; if (!fits(o)) continue; if (!hit(o, soft)) return o; second = second || o; } return second; };
    const find = (l, a, b, last) => {
      const always = l.cls === "in" || l.cls === "lead", block = /^(side|feel|days|mid)/.test(l.cls), green = l.cls === "tag" && K.plants > 0.35 ? spots.map(([px]) => [px - 46 * k, ground - 122 * k, px + 46 * k, ground]) : [];
      const all = l.spots.map((s) => { const [px, py, ax, ay] = typeof s === "function" ? s(lead, a, b) : s; return [px - a * ax, py - b * ay, px + a * (1 - ax), py + b * (1 - ay), ax]; }), ok = (gap) => all.filter((o) => always || (o[0] >= 4 && o[2] <= w - 4 && (!block || o[3] < G.shore) && !hit(o, taken, gap) && !hit(o, green)));
      const can = ok(block ? 9 : 2), free = can.filter((o) => !hit(o, halo)), good = free.find((o) => !hit(o, soft)) || free[0]; if (good) return good; if (!block) return can[0];
      const from = all.filter((o) => o[0] > -400).slice(0, 3), go = (gap, reach, over) => roam(from, gap, reach, over), far = l.cls === "days" ? 210 : 90; return go(10, far) || go(3, far + 40) || can[0] || (last && (go(10, 380) || go(3, 380) || go(3, 380, true) || ok(2)[0]));
    };
    /* Everybody in turn; when something that matters finds no place, the words of an event get theirs earlier */
    const swap = (l, html) => { if (l.now === html || (!l.now && html === l.html)) return; l.node.innerHTML = l.now = html; this.words._html = null; }, tight = (l) => { swap(l, l.less); return [l.node.offsetWidth, l.node.offsetHeight]; };
    const lay = (order) => { taken = [...solid]; lead = [0, 0, 0, 0]; const all = order.map((l) => { let free = find(l, ...l.size, !l.less), less = false; if (!free && l.less) { free = find(l, ...(l.tight ||= tight(l)), true); less = true; } if (free) taken.push(free); if (free && l.cls === "lead") lead = free; return { l, free, less }; }); return { all, taken, lead, miss: all.filter((q) => !q.free && /^(side|feel|days|mid)/.test(q.l.cls)).length }; };
    const late = list.filter((l) => l.late), rest = list.filter((l) => !l.late), before = (cls) => { const i = rest.findIndex((l) => cls.test(l.cls)); return [...rest.slice(0, i), ...late, ...rest.slice(i)]; }; let plan = lay(list); if (plan.miss && late.length) for (const o of [/^(days|hour)/, /^(side|feel|tag|step|hour)/]) { const p = lay(before(o)); if (p.miss < plan.miss) plan = p; if (!plan.miss) break; }
    ({ taken, lead } = plan); this.lead = [lead[2], lead[3]];
    for (const { l, free, less } of plan.all) { const { node } = l; node.style.visibility = free ? "" : "hidden"; if (!free) continue; swap(l, less ? l.less : l.html); if (/^(lead|days|side|feel|tag|mid|step|level)/.test(l.cls)) calmed.push(free); if (/^(side|feel)/.test(l.cls)) node.style.textAlign = free[4] > 0.9 ? "right" : free[4] > 0.4 ? "center" : "left"; node.style.left = `${Math.round(free[0])}px`; node.style.top = `${Math.round(free[1])}px`; node.style.opacity = clamp((l.show - 0.35) / 0.5); }
    this.calmed = E > 0.5 ? [[0, 0, wide ? w * 0.42 : w, wide ? 330 * k : 230]] : calmed; if (K.wind * V.trees > 0.02) { const moon = up && D.night ? this.moonAt(G, K, V) : null, ring = moon && V.giant > 0.5 ? D.moon.month.filter((q) => Math.abs(q.off) < 15).map((q) => { const n = (q.off * 12.19 - 90) * RAD, px = moon.x + moon.r * 1.24 * Math.cos(n), py = moon.y + moon.r * 1.24 * Math.sin(n), s = moon.r * 0.06; return [px - s, py - s, px + s, py + s]; }) : []; this.plantWood(G, [...taken.map((n) => (n.ring ? [n.ring[0] - n.ring[2], n.ring[1] - n.ring[2], n.ring[0] + n.ring[2], n.ring[1] + n.ring[2]] : n)).filter((n) => !moon || Math.abs((n[0] + n[2]) / 2 - moon.x) > 1 || Math.abs((n[1] + n[3]) / 2 - moon.y) > 1), ...ring]); }
    this.svg.setAttribute("viewBox", `0 0 ${w} ${h}`); const z = (wide ? 1.12 * k : 0.7 * k) * ease(K.plants) * Math.min(1, this.dense);
    put(this.svg, K.plants < 0.02 ? "" : spots.map(([px, P], i) => `<g transform="translate(${Math.round(px)} ${Math.round(ground + this.bump(px) + 5)}) scale(${Math.round(z * lerp(0.9, 1.12, hash(i + 2)) * 100) / 100})" style="--d:${-i * 0.9}s">${P.svg}</g>`).join(""));
  }
  /* The plants stand in a row. Five and six take most of the width, many of them on a phone all of it, and get smaller. A few stand close together, and the ground on their right belongs to others. */
  spots(G) {
    const { D, w } = this, { parts, weather_entity } = this.card._config, { wide, many, few, pad, k } = G, list = D.plants, n = list.length, phone = w < 600, left = !phone ? pad + 60 * k : many ? 36 : 50, end = !phone ? w * 0.7 : many ? w - 36 : w * 0.55, row = (a, step, cut) => { this.dense = n > 1 ? clamp(step / (78 * k), 0.6, 1) : 1; return list.map((P, i) => [a + step * i, P, cut && cut(a + step * i)]); };
    this.shelf = null; if (!few) return row(left, (end - left) / (n - 1));
    /* A long name needs more room, and on a wide screen there is more for everybody. What is still too long ends with dots.
       guests: how many may stand next to them. It's the same all day, so no plant moves when the moon comes up or the forecast comes in. */
    const near = (wide ? 140 : phone ? 88 : 100) * k, long = list.map((P) => plain(P.name).length * 7), a = clamp(pad - 5 + long[0] / 2, left, left + (wide ? 60 : 14) * k), wish = Math.max(...long) + 12, own = wide ? Math.min(wish, near * 1.75) : wish < near * 1.3 ? wish : near, guests = (weather_entity && parts.includes("forecast") ? 4 : 0) + parts.includes("moon") + parts.includes("sun");
    const step = Math.min(Math.max(clamp(wide ? (w - pad - a) / (n + guests) : 0, near, near * 1.3), own), n > 1 ? (end - a) / (n - 1) : Infinity), last = a + step * (n - 1), cut = (x) => Math.floor(Math.min(step - 7, (x - pad + 8) * 2));
    this.shelf = { from: last + Math.max(Math.min(long[n - 1], cut(last)) / 2, (wide ? 54 : 34) * k), to: w - pad, air: (wide ? 26 : phone ? 10.5 : 18) * k, days: 0 }; return row(a, step, cut);
  }
  /* Who stands on the ground next to a few plants, besides the next days: the moon, unless the sky says it already, and the light of the day. [picture, value, name, sensor] */
  beside(K, told) {
    const { D, W } = this, M = D.moon, S = D.sun, list = [];
    if (K.moon > 0.35) { if (!told) list.push([moonSign(M.lit, M.age < 180 === !D.south), `<b>${Math.round(M.lit * 100)}%</b>`, M.name]); const dark = M.lit > 0.985, when = dark ? M.fresh : M.full; if (when) list.push([moonSign(dark ? 0 : 1, true), `<b>${D.dayOf(when.t ?? when)}</b>`, W.of("lunar", dark ? "field_new" : "field_full")]); }
    if (K.sun > 0.35 && known(S.rise) && S.set > S.rise) { const m = Math.round((S.set - S.rise) / MIN); list.push([DAYLIGHT, `<b>${Math.floor(m / 60)}</b> h <b>${m % 60}</b> min`, W.of("solar", "field_daylight")]); } return list;
  }
  /* As many of them as fit, with the same air between all: the next days first, then the moon and the light. The end of the week only where there is a lot of room. */
  shelve(node, { wide, k }) {
    const { from, to, air, days } = this.shelf, all = [...node.children], room = to - from, most = wide ? 4 : 3, rank = (i) => (i >= days ? 1 : i < most ? 0 : 2); node.style.gap = "0px"; for (const n of all) n.style.display = "";
    const size = all.map((n) => n.offsetWidth), on = new Set(); let sum = 0, over = false;
    for (const i of all.map((_, i) => i).sort((a, b) => rank(a) - rank(b) || a - b)) { const day = i < days; if ((day && over) || sum + size[i] + (rank(i) > 1 ? 62 * k : air) * (on.size + 1) > room) over = over || day; else { sum += size[i]; on.add(i); } }
    all.forEach((n, i) => { if (!on.has(i)) n.style.display = "none"; }); node.style.gap = `${Math.floor(Math.min((wide ? 150 : 46) * k, (room - sum) / Math.max(1, on.size)))}px`;
  }
}
Object.assign(Landscape.prototype, SkyPart, WindPart, FeelsPart);
Landscape.CSS = `
  .stage canvas,.garden,.words,.show{position:absolute;left:0;top:0;width:100%;height:100%}.stage{font-size:15px;line-height:1.35}
  .sway{animation:sway 4.6s ease-in-out infinite alternate;animation-delay:var(--d,0s)}@keyframes sway{from{transform:rotate(-.8deg)}to{transform:rotate(.8deg)}}.quiet .sway{animation:none}
  .words>div{position:absolute;left:0;top:0;white-space:nowrap;text-shadow:0 1px 10px #0b1a3866}.words b,.words strong{font-weight:500}.words strong,.words span{display:block}
  .lead{font-size:calc(17px*var(--k))}.lead h2{font-size:calc(118px*var(--k));line-height:1;font-weight:300;letter-spacing:-.045em;margin:.02em 0 .04em -.05em}.lead .say{font-size:calc(22px*var(--k));font-weight:500}
  .lead h2,.lead p{width:max-content}
  .words .in{text-align:center;line-height:1.05;text-shadow:none}.words .in i{font-style:normal;font-size:12px;display:block}
  .words .side,.words .end{text-align:right}.side strong,.feel strong{font-size:calc(24px*var(--k));line-height:1.25}
  .words .level,.words .plant{text-shadow:none}.level b{margin-left:8px}.words .hour{font-size:13px}
  .words .plant{text-align:center;line-height:1.25}.plant span{overflow:hidden;text-overflow:ellipsis}.plant b{font-size:18px}.plant.dry b{color:#ffcf5a}
  .tip{position:absolute;left:0;top:0;pointer-events:none;background:#0b1a38e0;border-radius:9px;padding:7px 12px;font-size:14px;line-height:1.35;white-space:nowrap;text-align:center}.tip b{font-weight:500;font-size:17px}.tip span{display:block}
  .lead .next{margin-top:.7em;line-height:1.4}.words .next b{font-weight:500}.next i,.feel i,.mid i{display:inline-block;width:.62em;height:.62em;border-radius:50%;margin-right:.5em}.words .mid{text-align:center}.mid strong{font-size:calc(24px*var(--k));line-height:1.25}
  .words .deg{font-size:calc(46px*var(--k));line-height:1.05;letter-spacing:-.035em;margin:0 0 .04em -.03em}.words .step{text-align:center;font-size:13px;line-height:1.25}.step b{font-size:17px}.words .end .deg{margin-right:-.03em}.words em{font-style:normal;font-size:calc(18px*var(--k));font-weight:500}.words b.deg{font-weight:500;font-size:calc(38px*var(--k));margin-left:.12em}
  .show{pointer-events:none}.show [data-e]{pointer-events:auto}.show .head{position:absolute;left:clamp(32px,3.5*var(--vw),64px);top:clamp(28px,5.4*var(--vh),64px);width:min(43%,760px);font-size:clamp(16px,1.25*var(--vw),21px);line-height:1.45;text-shadow:0 1px 12px #0b1a3880}
  .show h2{font-size:clamp(46px,5.5*var(--vw),96px);line-height:1.02;font-weight:300;letter-spacing:-.04em;margin:.12em 0 .22em -.04em;text-wrap:balance}.show .say{font-size:1.24em;font-weight:500;margin-bottom:.35em}
  .ticks div{position:absolute;transform:translateX(-50%);text-align:center;font-size:14px;line-height:1.3;white-space:nowrap}.ticks b{display:block;font-weight:500;font-size:16px}.names span{position:absolute;left:0;top:0;font-size:16px;font-weight:500}
  .show .now{position:absolute;left:clamp(32px,3.5*var(--vw),64px);right:clamp(32px,3.5*var(--vw),64px);bottom:18px;display:flex;gap:clamp(24px,4*var(--vw),72px);font-size:14px;line-height:1.3;white-space:nowrap}.now b{display:block;font-weight:500;font-size:18px}
  .words .days{display:flex;gap:calc(26px*var(--k))}.days b{font-weight:500}
  .words .shelf{display:flex;width:max-content;text-shadow:none;line-height:1.25}.shelf>div{display:grid;grid-template-columns:auto auto;column-gap:9px;align-items:center;flex:none}.shelf svg{grid-row:1/3;display:block}.shelf b{font-size:18px}.shelf .c{fill:#fff}.shelf .l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round}
  .narrow{font-size:14px}.narrow .lead h2{font-size:calc(84px*var(--k))}.narrow .lead .say{font-size:calc(17px*var(--k))}.narrow .lead{font-size:calc(14px*var(--k))}.narrow .side strong,.narrow .feel strong{font-size:18px}.narrow .plant b,.narrow .shelf b{font-size:16px}.narrow .shelf>div{display:block;text-align:center}.narrow .shelf svg{margin:0 auto 1px;width:24px;height:24px}.narrow .words .days{gap:16px}.narrow .words .deg{font-size:34px}.narrow .words em{font-size:15px}.narrow .words b.deg{font-size:28px}.narrow .mid strong{font-size:18px}
  .narrow .head{left:18px;right:18px;top:16px;width:auto;font-size:14px}.narrow .show h2{font-size:calc(43px*var(--z))}.narrow .show .now{left:18px;right:18px;bottom:12px;gap:8px;justify-content:space-between;font-size:12px}.narrow .now b{font-size:16px}.narrow .ticks div{font-size:12px}.narrow .ticks b{font-size:14px}
`;

class MaiHaLandscapeCard extends Dashboard {}
MaiHaLandscapeCard.Scene = Landscape;
MaiHaLandscapeCard.LOOKS = { moon: ["small", "big", "giant"], events: ["full", "join", "line"], wind: ["lines", "stream", "trees", "rose"], feels_like: ["globe", "layer", "person", "steps"] };
MaiHaLandscapeCard.spec = specOf("landscape", "mai-ha-landscape-card", MaiHaLandscapeCard.LOOKS, { moon: "big", wind: "lines", feels_like: "globe" });
register(MaiHaLandscapeCard, { findSensors: findAll });

/* Ways to show what the temperature feels like. It always is a value of its own, never mixed up with the air temperature. */
const FeelsPart = {
  feels(g, G, K, V) {
    const a = K.feels; if (a < 0.02) return; if (V.layer > 0.02) this.layer(g, G, a * V.layer); if (V.globe > 0.02) this.ball(g, G, V.globe); if (V.person > 0.02) this.person(g, G, a * V.person); if (V.steps > 0.02) this.steps(g, G, a * V.steps);
    if (K.temp > 0.5 && V.globe * a < 0.5 && V.person * a < 0.5) { disc(g, G.nx, G.Y(this.D.temp.now), 9, rgba("#ffffff", 0.35)); disc(g, G.nx, G.Y(this.D.temp.now), 5, "#ffffff"); }
  },
  /* The black globe of the sensor, rolling over the hills */
  ball(g, G, a) {
    const { x, y, r } = G.globe, { D } = this, gain = clamp((D.feels.sun || 0) / 7, -0.3, 1), hot = heat(D.feels.now); if (r < 1) return; g.save(); g.globalAlpha = a;
    if (gain > 0.05) for (let i = 3; i; i--) disc(g, x, y, r + i * (3 + 5 * gain) * (1 + 0.1 * Math.sin(this.t * 1.2 - i)), rgba("#fff3c4", 0.1 + 0.13 * gain));
    disc(g, x, y, r, "#0c111a"); g.save(); g.beginPath(); g.arc(x, y, r, 0, TAU); g.clip(); disc(g, x, y - r * 1.55, r * 1.12, rgba(gain > 0 ? hot : "#7f95c4", gain > 0 ? 0.35 + 0.6 * gain : 0.3)); g.restore(); g.strokeStyle = "rgba(255,255,255,.3)"; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore();
  },
  /* A second skin on the hills, for the whole day: above the ground when it felt warmer than the air, in the ground when it felt colder */
  layer(g, G, a) {
    const { D } = this, F = D.feels.list, A = D.temp.days[0], P = [], Q = []; for (let i = 0; i <= N; i++) { if (!known(F[i]) || D.midnight + i * D.step > D.now) break; const x = G.X((i / N) * 24); if (x > G.nx - 3) break; P.push([x, G.Y(F[i])]); Q.push([x, G.Y(A[i])]); } if (P.length < 3) return; P.push([G.nx, G.Y(D.feels.now)]); Q.push([G.nx, G.Y(D.temp.now)]);
    const soft = P.map((p, i) => { const l = P.slice(Math.max(0, i - 1), i + 2); return i === P.length - 1 ? p : [p[0], l.reduce((s, q) => s + q[1], 0) / l.length]; }), c = g.createLinearGradient(0, 0, G.nx, 0), e = g.createLinearGradient(0, 0, G.nx, 0), n = 14; for (let i = 0; i <= n; i++) { const t = F[Math.round((i / n) * (P.length - 2))]; c.addColorStop(i / n, rgba(heat(t), 0.62)); e.addColorStop(i / n, mix(heat(t), "#ffffff", 0.35)); }
    g.save(); g.globalAlpha = a; g.fillStyle = c; g.beginPath(); curve(g, soft); curve(g, [...Q].reverse(), true); g.closePath(); g.fill();
    /* A slow shimmer runs through it */
    g.save(); g.clip(); g.strokeStyle = "rgba(255,255,255,.2)"; g.lineWidth = 1.5; for (let j = 0; j < 3; j++) { const v = ((this.t * 0.06 + j / 3) % 1); g.globalAlpha = a * Math.sin(v * Math.PI); g.beginPath(); soft.forEach((p, i) => g[i ? "lineTo" : "moveTo"](p[0], lerp(Q[i][1], p[1], v))); g.stroke(); } g.restore();
    g.strokeStyle = e; g.lineWidth = 3; g.lineJoin = g.lineCap = "round"; g.beginPath(); curve(g, soft); g.stroke(); const y0 = G.Y(D.temp.now), y1 = G.Y(D.feels.now); g.strokeStyle = "#ffffff"; g.lineWidth = 2; g.beginPath(); g.moveTo(G.nx, y0); g.lineTo(G.nx, y1); g.stroke(); disc(g, G.nx, y1, 11, mix(heat(D.feels.now), "#ffffff", 0.15)); g.lineWidth = 2.5; g.beginPath(); g.arc(G.nx, y1, 11, 0, TAU); g.stroke(); g.restore();
  },
  /* The sum: from the air to what it feels like, one step for each thing that adds or takes */
  stepsBox(G, side) { const S = this.stepsOf(G, side), y = S.list.flatMap((q) => [G.Y(q.from), G.Y(q.to)]); return [Math.min(G.nx, S.end), Math.min(...y, G.Y(S.to)) - 44, Math.max(G.nx, S.end) + (side > 0 ? 130 : 0) * G.k, Math.max(...y, G.Y(S.to)) + 40]; },
  stepsOf(G, dir) {
    const { D } = this, F = D.feels, name = (k) => this.W.of("temperature", `step_${k}`), list = (F.station ? [["station", F.now - D.temp.now, this.W.t("own_station"), "#b9c7ff"]] : [["sun", F.sun, name(F.sun > 0 ? "sun" : "sky"), "#ffd045"], ["wind", F.wind, name("wind"), "#bfeaf5"], ["damp", F.damp, name("humidity"), "#6fb9e8"]]).filter((q) => Math.abs(q[1]) >= 0.25), wide = (G.wide ? 46 : 28) * G.k, gap = (G.wide ? 10 : 15) * G.k, all = list.length * (wide + gap), side = dir || (this.plan || {}).side || 1; let v = D.temp.now;
    return { side, wide, end: G.nx + side * (all + gap), list: list.map(([id, by, name, color], i) => { const from = v; v += by; return { id, by, name, color, from, to: v, x: G.nx + side * (gap + i * (wide + gap) + wide / 2) }; }), to: D.feels.now };
  },
  steps(g, G, a) {
    const S = this.stepsOf(G); g.save(); g.globalAlpha = a; g.lineCap = "round"; let from = G.nx; g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1.5;
    for (const s of S.list) { const y0 = G.Y(s.from), y1 = G.Y(s.to), top = Math.min(y0, y1), high = Math.max(5, Math.abs(y1 - y0)); g.setLineDash([1, 5]); g.beginPath(); g.moveTo(from, y0); g.lineTo(s.x + (S.side * S.wide) / 2, y0); g.stroke(); g.setLineDash([]); g.fillStyle = s.color; g.beginPath(); pill(g, s.x - S.wide / 2, top, S.wide, high, Math.min(8 * G.k, high / 2)); g.fill(); from = s.x - (S.side * S.wide) / 2;
      if (high > 24 * G.k) { const cx = s.x, cy = top + high / 2, z = 7 * G.k; g.fillStyle = g.strokeStyle = "#14263a"; g.lineWidth = 2.4 * G.k; g.beginPath(); const up = s.by > 0 ? 1 : -1; g.moveTo(cx, cy + z * up); g.lineTo(cx, cy - z * up); g.moveTo(cx - z * 0.75, cy - z * 0.25 * up); g.lineTo(cx, cy - z * up); g.lineTo(cx + z * 0.75, cy - z * 0.25 * up); g.stroke(); g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1.5; } }
    const y = G.Y(S.to); g.setLineDash([1, 5]); g.beginPath(); g.moveTo(from, y); g.lineTo(S.end + S.side * 6, y); g.stroke(); g.restore();
  },
  /* Somebody dressed for it: fewer clothes when it feels hot, coat, hat and scarf when it feels cold */
  dress() { const f = this.D.feels.now; return f >= 27 ? "hot" : f >= 19 ? "warm" : f >= 11 ? "mild" : f >= 4 ? "cool" : "cold"; },
  person(g, G, a) {
    const { D, t } = this, kind = this.dress(), H = G.person.high, x0 = G.person.x, y0 = G.person.y, rain = D.rain.now > 0.1, blow = clamp(D.wind.now / 45), way = -Math.sin(D.wind.from * RAD) < 0 ? -1 : 1, u = H / 100, { dark } = this.L, tone = (c) => mix(c, "#141d45", dark * 0.34), skin = tone("#d99a72"), hair = tone("#3a2a26"), top = tone({ hot: "#ffffff", warm: "#ffffff", mild: "#e9c46a", cool: "#e0633a", cold: "#d8432f" }[kind]), legs = tone({ hot: "#2f6f9f", warm: "#2f6f9f", mild: "#31507c", cool: "#2b3f66", cold: "#26345a" }[kind]), accent = tone("#ffd045");
    const lean = way * blow * 0.09, breath = Math.sin(t * 1.4) * 0.6; g.save(); g.globalAlpha = a; g.translate(x0, y0); g.rotate(lean); g.scale(u, u); g.lineCap = g.lineJoin = "round"; const limb = (c, w, ...p) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(p[0], p[1]); for (let i = 2; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); }, short = kind === "hot" || kind === "warm";
    g.fillStyle = "rgba(10,20,45,.22)"; g.beginPath(); g.ellipse(0, 0, 17, 3, 0, 0, TAU); g.fill();
    /* Legs and shoes */
    for (const s of [-1, 1]) { limb(short ? skin : legs, 6.4, s * 4.6, -42, s * 5.4, -4); if (short) limb(legs, 9.2, s * 4.4, -45, s * 5, -31); g.fillStyle = tone(kind === "cold" ? "#7a4a2f" : "#f4f1ea"); g.beginPath(); pill(g, s * 5.4 - (s > 0 ? 3.4 : 6.2), -5.5, 9.6, 5.6, 2.4); g.fill(); }
    /* Arm behind, body, coat */
    const up = rain && D.wind.now < 45, hands = kind === "cold" ? tone("#ffd045") : skin; if (!up) { limb(short ? skin : top, short ? 5 : 7.4, 9.4, -73, 13.4, -58, 11.6, -45); disc(g, 11.6, -44, 3, hands); } limb(short ? skin : top, short ? 5 : 7.4, -9.4, -73, -13.4, -58, -11.6, -45); disc(g, -11.6, -44, 3, hands);
    g.fillStyle = top; g.beginPath(); const low = kind === "cold" ? -27 : -40, flare = kind === "cold" ? 14 : 10.4; g.moveTo(-10, -77); g.quadraticCurveTo(0, -81, 10, -77); g.lineTo(flare + way * blow * (kind === "cold" ? 5 : 1.5), low); g.quadraticCurveTo(0, low + 3, -flare + way * blow * (kind === "cold" ? 5 : 1.5), low); g.closePath(); g.fill(); if (short) { limb(top, 8, -9, -74, -12, -66); limb(top, 8, 9, -74, 12, -66); } if (kind === "cool" || kind === "cold") limb(tone("#ffffff"), 1.4, 0, -76, 0, low + 2);
    if (up) { limb(short ? skin : top, short ? 5 : 7.4, 9, -73, 15, -66, 13, -79); disc(g, 13, -80, 3, hands); }
    /* Head */
    limb(skin, 6, 0, -80, 0, -84); disc(g, 0, -91 + breath * 0.2, 8.6, skin);
    if (kind === "cold") { g.fillStyle = accent; g.beginPath(); g.arc(0, -92.5, 9.3, Math.PI, 0); g.closePath(); g.fill(); g.beginPath(); pill(g, -10, -94.5, 20, 4.4, 2.2); g.fill(); disc(g, 0, -103, 3, tone("#ffffff")); }
    else if (kind === "hot") { g.fillStyle = tone("#f3d9a0"); g.beginPath(); g.ellipse(0, -95, 16, 3.4, 0, 0, TAU); g.fill(); g.beginPath(); g.arc(0, -96, 8.4, Math.PI, 0); g.closePath(); g.fill(); limb(tone("#e0633a"), 2, -8, -97.4, 8, -97.4); }
    else { g.fillStyle = hair; g.beginPath(); g.arc(0, -92.4, 9.2, Math.PI * 0.98, Math.PI * 0.02); g.quadraticCurveTo(4, -95.5, -2, -95); g.quadraticCurveTo(-7, -94, -8.8, -89); g.closePath(); g.fill(); for (let i = 0; i < 3; i++) limb(hair, 2.6, way * 5, -97 + i * 3, way * (9 + 9 * blow), -97 + i * 3.4 + Math.sin(t * 7 + i) * 2 * blow); }
    /* The scarf flies with the wind */
    if (kind === "cold" || kind === "cool") { const c = kind === "cold" ? accent : tone("#ffffff"); limb(c, 5.6, -7, -82, 7, -82); g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.moveTo(way * 5, -81); const l = 24, fall = 1 - blow; for (let i = 1; i <= 8; i++) { const v = i / 8; g.lineTo(way * (5 + l * v * lerp(0.15, 1, blow ** 0.6)), -81 + l * v * fall * 0.95 + Math.sin(t * lerp(2, 11, blow) - v * 5) * 3.6 * v * (0.25 + blow)); } g.stroke(); }
    if (kind === "cold") { const v = (t * 0.45) % 1; g.fillStyle = rgba("#ffffff", 0.5 * Math.sin(v * Math.PI)); for (const [i, r] of [[0, 2], [1, 3], [2, 2.4]]) { g.beginPath(); g.arc(way * (13 + v * 14 + i * 4.4), -88 - v * 6 - (i % 2) * 2.4, r * (0.7 + v), 0, TAU); g.fill(); } }
    if (up) { const b = way * blow * 0.3; g.translate(13, -80); g.rotate(-b * 0.5); limb(tone("#f4f1ea"), 2, 0, 8, 0, -38); const roof = kind === "cold" || kind === "cool" ? ["#ffd045", "#f2b632"] : ["#e4572e", "#c9441f"]; g.fillStyle = tone(roof[0]); g.beginPath(); g.arc(-6, -38, 31, Math.PI, 0); for (let i = 0; i < 4; i++) g.quadraticCurveTo(25 - 15.5 * i - 7.75, -45, 25 - 15.5 * (i + 1), -38); g.closePath(); g.fill(); g.fillStyle = tone(roof[1]); g.beginPath(); g.moveTo(-6, -69); g.quadraticCurveTo(-18, -58, -21.5, -40); g.quadraticCurveTo(-14, -44, -6, -39); g.closePath(); g.fill(); }
    g.restore();
  },
};

/*
 * A chart over 24 hours that gives most of its width to the hours that matter: the day for the sun, the time above the horizon for the moon.
 */
const roomFor = (() => {
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), soft = (a, b, v) => { const k = clamp((v - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  /* Above the horizon, as the almanacs count it */
  const HORIZON = -0.833;
  /* pts: 24 hours as { t, el } in even steps, el: the height right now, part: how much of the width the time above the horizon gets.
     full   every hour is as wide as the others
     small  time runs faster the deeper it is below the horizon, until the time above has its part. If it has that already, nothing changes.
     auto   small while it is up, full after it is down, and it opens slowly in between
     none   only the time above, and a little before and after
     Gives back the points to draw, where a moment is from 0 to 1 and the other way around, and how much the time below has given away, 0 to 1. */
  const room = (pts, night, el, part = 0.68) => {
    const even = (list, tight) => { const a = list[0].t, b = list[list.length - 1].t; return { pts: list, from: a, to: b, at: (t) => clamp((t - a) / (b - a), 0, 1), back: (x) => a + clamp(x, 0, 1) * (b - a), tight }; };
    const light = pts.filter((q) => q.el > -6), tight = night === "auto" ? soft(-9, -1, el) : night === "full" ? 0 : 1;
    if (!light.length || !tight) return even(pts, 0);
    if (night === "none") return even(pts.slice(Math.max(0, pts.indexOf(light[0]) - 1), pts.indexOf(light[light.length - 1]) + 2), 1);
    const mid = pts.slice(1).map((q, i) => (q.el + pts[i].el) / 2), widths = (m) => mid.map((e) => m + (1 - m) * soft(-18, 1, e)), sum = (list) => list.reduce((a, b) => a + b, 0);
    const above = (m) => { const w = widths(m); return sum(w.filter((_, i) => mid[i] > HORIZON)) / sum(w); };
    let lo = 0.02, hi = 1;
    if (above(1) < part) for (let i = 0; i < 16; i++) { const m = (lo + hi) / 2; if (above(m) < part) hi = m; else lo = m; }
    const w = widths(1 + (hi - 1) * tight), all = sum(w), x = [0]; w.forEach((v) => x.push(x[x.length - 1] + v / all));
    const a = pts[0].t, step = pts[1].t - a;
    return {
      ...even(pts, tight),
      at: (t) => { const k = clamp((t - a) / step, 0, w.length), i = Math.min(w.length - 1, Math.floor(k)); return x[i] + (x[i + 1] - x[i]) * (k - i); },
      back: (v) => { let i = 0, j = w.length; while (j - i > 1) { const m = (i + j) >> 1; if (x[m] <= v) i = m; else j = m; } return a + (i + clamp((v - x[i]) / (x[i + 1] - x[i]), 0, 1)) * step; },
    };
  };
  return Object.assign(room, { soft });
})();

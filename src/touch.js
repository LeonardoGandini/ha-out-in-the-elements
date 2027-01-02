/*
 * Values on the timeline: move the mouse over a chart, or press with a finger and slide, and the card tells what happened when.
 * A tap on a single thing, such as a drop or a strike, works too, and so do the arrow keys.
 * A card says where its timelines are. Everything else, from the finger to the bubble, is here.
 */
const { Reader, touchForm } = (() => {
  const HOLD = 320, SLOP = 10, STAY = 8000, GAP = 9, EDGE = 6, r1 = (v) => Math.round(v * 10) / 10, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const CSS = `
    ha-card{position:relative}
    .reader{position:absolute;inset:0;z-index:3;pointer-events:none;overflow:hidden;border-radius:inherit}
    .reader svg{position:absolute;left:0;top:0;width:100%;height:100%;max-width:none;margin:0;overflow:visible}
    .reader>button{all:unset;position:absolute;border-radius:6px}.reader>button:focus-visible{outline:2px solid var(--primary-color,#2f7fd0);outline-offset:-2px}
    .tip{position:absolute;left:0;top:0;box-sizing:border-box;padding:7px 11px 8px;border-radius:10px;background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);box-shadow:0 0 0 1px rgba(0,0,0,.1),0 3px 12px rgba(0,0,0,.28);font-size:13px;line-height:18px;white-space:nowrap;font-variant-numeric:tabular-nums}
    .tip p{margin:0;display:flex;justify-content:space-between;align-items:baseline;gap:14px;font-size:15px;line-height:20px;font-weight:500}
    .tip div{color:var(--secondary-text-color,#6b6b6b)}
    .tip dl{display:grid;grid-template-columns:auto auto;gap:1px 14px;margin:3px 0 0}.tip dt{color:var(--secondary-text-color,#6b6b6b)}.tip dd{margin:0;text-align:right;font-weight:500}
    .tip i{display:inline-block;width:12px;border-top:3px solid;border-radius:2px;margin-right:7px;vertical-align:3px}
    .held{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
  `;
  /* The switch in the visual editor, the same in all cards */
  const touchForm = () => ({ name: "touch_values", selector: { boolean: {} } });

  /* zones(): the timelines of a card, each with
       node, w         the picture and how wide its own coordinates are
       x0 x1 y0 y1     where it listens, in the coordinates of the picture
       stops           what can be chosen: { x } or, with `free`, { x, y }
       above           where its values stand, when that is lower than y0
       id              for a picture that can make room for another one: its values leave with it
       hold            a tap does something else there, only a press reads
       reach           how far away a stop may be, without it the closest one always answers
       ink             the color of the marks
       read(stop)      { title, value, notes, rows: [{ label, value, color, dotted }], marks } */
  class Reader {
    constructor(card, zones, label) {
      const root = card.shadowRoot; Object.assign(this, { card, root, zones, label, now: null, press: null });
      const on = (k, f, o) => root.addEventListener(k, f, o);
      on("pointermove", (e) => this.move(e)); on("pointerdown", (e) => this.down(e)); on("pointerup", (e) => this.up(e)); on("pointercancel", () => this.drop());
      /* A finger that reads doesn't scroll the page, and doesn't swipe to the next view */
      on("touchmove", (e) => { if (this.press && this.press.on) { if (e.cancelable) e.preventDefault(); e.stopPropagation(); } }, { passive: false });
      on("contextmenu", (e) => { if (this.press) e.preventDefault(); });
      on("click", (e) => { if (Date.now() < this.mute) { e.stopPropagation(); e.preventDefault(); } }, true);
      on("pointerover", (e) => { if (e.pointerType === "mouse" && this.now && !this.now.key && !this.inside(e)) this.hide(); });
      this.leave = (e) => { if (this.now && !(e.composedPath && e.composedPath().includes(card))) this.hide(); };
      card.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && this.now && !this.now.key) this.hide(); });
    }
    get ready() { const c = this.card._config; return !!(c && c.touch_values !== false && this.host()); }
    host() { return this.root.querySelector("ha-card"); }
    inside(e) { const h = this.host(); return !!(h && h.contains(e.target)); }

    /* The card has drawn itself again: same place, new numbers */
    refresh() {
      this.list = null;
      if (!this.ready) { this.hide(); if (this.box) this.box.remove(); return; }
      const host = this.host(), found = this.places();
      if (!this.box) {
        const style = document.createElement("style"); style.textContent = CSS; this.root.append(style);
        this.box = document.createElement("div"); this.box.className = "reader";
        this.keys = document.createElement("button"); this.keys.setAttribute("role", "slider"); this.keys.setAttribute("tabindex", "0");
        this.keys.addEventListener("keydown", (e) => this.type(e)); 
        /* A card that draws itself again takes the focus away for a moment */
        this.keys.addEventListener("blur", () => setTimeout(() => { if (this.now && this.now.key && this.root.activeElement !== this.keys) this.hide(); }));
        this.art = document.createElement("div"); this.box.append(this.keys); this.box.append(this.art);
      }
      if (this.box.parentNode !== host) host.append(this.box);
      this.keys.hidden = !found.length; this.keys.setAttribute("aria-label", this.label());
      if (this.now) { const { zone, id, stop, key } = this.now, z = found[zone], k = z && z.id === id && this.near(z, stop.x, stop.y); if (k) { this.show(z, k, key); if (key && this.root.activeElement !== this.keys) this.keys.focus({ preventScroll: true }); } else this.hide(); } else if (found.length) this.frame(found[0]);
    }

    /* Where the timelines are on the card right now */
    places() {
      if (this.list && Date.now() - this.list.at < 400) return this.list;
      const host = this.host(), h = host.getBoundingClientRect(), left = h.left + (host.clientLeft || 0), top = h.top + (host.clientTop || 0);
      this.list = this.zones().filter((z) => z && z.node && z.stops.length).map((z, i) => { const b = z.node.getBoundingClientRect(), k = (b.width || z.w) / z.w; return { ...z, i, k, left: b.left - left, top: b.top - top, size: [h.width, h.height] }; });
      this.list.at = Date.now();
      return this.list;
    }
    near(z, x, y) {
      let best = null, far = z.reach || Infinity;
      for (const s of z.stops) { const d = z.free ? Math.hypot(s.x - x, s.y - y) : Math.abs(s.x - x); if (d < far) { far = d; best = s; } }
      return best;
    }
    at(e) {
      if (!this.ready || !this.inside(e)) return null;
      const h = this.host().getBoundingClientRect(), x = e.clientX - h.left, y = e.clientY - h.top;
      /* A finger that is already reading stays on its timeline */
      const held = this.press && this.press.on ? this.press.zone : -1;
      for (const z of this.places()) { const a = (x - z.left) / z.k, b = (y - z.top) / z.k; if (held === z.i || (held < 0 && a >= z.x0 && a <= z.x1 && b >= z.y0 && b <= z.y1)) { const stop = this.near(z, a, b); return stop && { z, stop }; } }
      return null;
    }

    move(e) {
      if (e.pointerType === "mouse") { const q = this.at(e); if (q) this.show(q.z, q.stop); else if (this.now && !this.now.key) this.hide(); return; }
      const p = this.press; if (!p || p.id !== e.pointerId) return;
      if (p.on) { const q = this.at(e); if (q) this.show(q.z, q.stop); } else if (Math.hypot(e.clientX - p.x, e.clientY - p.y) > SLOP) this.drop();
    }
    down(e) {
      if (e.pointerType === "mouse") return;
      const q = e.isPrimary === false ? null : this.at(e); this.drop();
      if (!q) { this.hide(); return; }
      const p = (this.press = { id: e.pointerId, x: e.clientX, y: e.clientY, zone: q.z.i, tap: !q.z.hold && !e.composedPath().some((n) => n.dataset && n.dataset.e), on: false });
      this.host().classList.add("held");
      p.timer = setTimeout(() => { p.on = true; window.dispatchEvent(new CustomEvent("haptic", { detail: "selection" })); this.show(q.z, q.stop); }, HOLD);
    }
    up(e) {
      const p = this.press; if (!p || p.id !== e.pointerId) return;
      if (p.on) this.mute = Date.now() + 500; else if (p.tap) { const q = this.at(e); if (q) this.show(q.z, q.stop); else this.hide(); }
      this.drop();
      if (this.now) this.stay();
    }
    drop() { if (!this.press) return; clearTimeout(this.press.timer); this.press = null; const h = this.host(); if (h) h.classList.remove("held"); }
    /* After a touch the values stay for a while, or until somebody touches something else */
    stay() { clearTimeout(this.timer); this.timer = setTimeout(() => this.hide(), STAY); this.waits = true; document.addEventListener("pointerdown", this.leave); }

    type(e) {
      const list = this.places(), way = { ArrowRight: 1, ArrowLeft: -1, Home: -Infinity, End: Infinity }[e.key], other = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (e.key === "Escape") { if (this.now) { e.stopPropagation(); this.hide(); } return; }
      if ((way === undefined && !other) || !list.length) return;
      e.preventDefault();
      const z = list[clamp((this.now ? this.now.zone : 0) + (other || 0), 0, list.length - 1)], s = [...z.stops].sort((a, b) => a.x - b.x), i = this.now && !other ? s.findIndex((q) => q.x === this.now.stop.x && q.y === this.now.stop.y) : -1;
      this.show(z, s[i < 0 ? s.length - 1 : clamp(i + way, 0, s.length - 1)], true);
    }

    /* The frame for the arrow keys goes around the timeline that they move on */
    frame(z) { this.keys.style.cssText = `left:${r1(z.left + z.x0 * z.k)}px;top:${r1(z.top + z.y0 * z.k)}px;width:${r1((z.x1 - z.x0) * z.k)}px;height:${r1((z.y1 - z.y0) * z.k)}px`; }
    show(z, stop, key = false) {
      const q = z.read(stop), ink = z.ink || "var(--primary-text-color,#212121)", now = (this.now = { zone: z.i, id: z.id, stop, key });
      clearTimeout(this.timer); this.frame(z);
      const rows = (q.rows || []).map((r) => `<dt>${r.color ? `<i style="border-top-color:${r.color}${r.dotted ? ";border-top-style:dotted" : ""}"></i>` : ""}${esc(r.label)}</dt><dd>${esc(r.value)}</dd>`).join("");
      this.art.innerHTML = `<svg aria-hidden="true"><g transform="translate(${r1(z.left)} ${r1(z.top)}) scale(${Math.round(z.k * 1e4) / 1e4})" style="color:${ink}">${q.marks || ""}</g></svg><div class="tip"><p><span>${esc(q.title)}</span>${q.value ? `<span>${esc(q.value)}</span>` : ""}</p>${(q.notes || []).filter(Boolean).map((n) => `<div>${esc(n)}</div>`).join("")}${rows ? `<dl>${rows}</dl>` : ""}</div>`;
      const words = [q.title, q.value, ...(q.notes || []), ...(q.rows || []).map((r) => `${r.label} ${r.value}`)].filter(Boolean).join(", "); this.keys.setAttribute("aria-valuetext", words); this.keys.setAttribute("aria-valuenow", String(z.stops.indexOf(stop) + 1)); this.keys.setAttribute("aria-valuemin", "1"); this.keys.setAttribute("aria-valuemax", String(z.stops.length));
      /* Above the chart, where no finger covers it. Without room there, below. */
      const tip = this.art.querySelector(".tip"), [w, h] = z.size, a = tip.offsetWidth, b = tip.offsetHeight, x = z.left + stop.x * z.k, top = z.top + (z.free ? stop.y - 14 : z.above ?? z.y0) * z.k - GAP - b, low = z.top + (z.free ? stop.y + 14 : z.y1) * z.k + GAP;
      tip.style.transform = `translate(${Math.round(clamp(x - a / 2, EDGE, Math.max(EDGE, w - a - EDGE)))}px,${Math.round(top >= EDGE - 30 || low + b > h - EDGE ? Math.max(EDGE, top) : low)}px)`;
      return now;
    }
    hide() { clearTimeout(this.timer); if (this.waits) { this.waits = false; document.removeEventListener("pointerdown", this.leave); } this.now = null; if (this.art) this.art.innerHTML = ""; }
    stop() { this.drop(); this.hide(); }
  }

  /* The marks on a picture: a line down to the axis, dots on the curves, and one drop, larger than it was */
  Reader.line = (x, y0, y1) => `<path d="M${r1(x)} ${r1(y0)}V${r1(y1)}" style="fill:none;stroke:currentColor;stroke-width:1.5;opacity:.85"/>`;
  Reader.dot = (x, y, color = "currentColor", r = 4.5) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" style="fill:${color};stroke:currentColor;stroke-width:1.6"/>`;
  Reader.ring = (x, y, r = 11) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" style="fill:none;stroke:currentColor;stroke-width:2"/>`;
  Reader.drop = (x, y, r, color) => { const [a, b, c] = [0.32, 1.25, 0.72].map((k) => r * k); return `<path d="M${r1(x)} ${r1(y - r * 2.1)}C${r1(x + a)} ${r1(y - b)} ${r1(x + r)} ${r1(y - c)} ${r1(x + r)} ${r1(y)}A${r1(r)} ${r1(r)} 0 1 1 ${r1(x - r)} ${r1(y)}C${r1(x - r)} ${r1(y - c)} ${r1(x - a)} ${r1(y - b)} ${r1(x)} ${r1(y - r * 2.1)}Z" style="fill:${color};stroke:currentColor;stroke-width:1.6;stroke-linejoin:round"/>`; };
  return { Reader, touchForm };
})();

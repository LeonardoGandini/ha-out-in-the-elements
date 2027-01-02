// A page that is good enough for the dashboards: it reads HTML, finds elements, gives words a rough size, and lets time pass without waiting.
import vm from 'node:vm';
import { openWith, pen, read } from './browser.mjs';

const SIGNS = { amp: '&', lt: '<', gt: '>', quot: '"', '#39': "'" }, BLOCK = /^(div|p|h[1-6]|header|section|ha-card)$/, plain = (s) => s.replace(/&(amp|lt|gt|quot|#39);/g, (a, k) => SIGNS[k]);
const fits = (n, q) => { const [, tag, more] = q.match(/^([\w-]*)((?:[.#][\w-]+|\[[\w-]+(?:="[^"]*")?\])*)$/); return (!tag || n.localName === tag) && (more.match(/[.#[][\w-]+(?:="[^"]*")?/g) || []).every((p) => (p[0] === '.' ? n.classList.contains(p.slice(1)) : p[0] === '#' ? n.id === p.slice(1) : ((k, v) => k in n.attributes && (v === undefined || n.attributes[k] === v.slice(1, -1)))(...p.slice(1).split('=')))); };
/* "a, b .c": one of the lists, each word inside of the one before */
const found = (n, selector) => selector.split(',').some((one) => { const list = one.trim().split(/\s+/); let k = n; if (!fits(k, list.pop())) return false; while (list.length) { const q = list.pop(); do k = k.parentNode; while (k && !fits(k, q)); if (!k) return false; } return true; });

class Element {
  constructor(tag = 'card') { this.localName = tag; this.nodes = []; this.attributes = {}; this.dataset = {}; this.style = { setProperty(k, v) { this[k] = v; } }; this.ears = {}; this.events = []; this.names = new Set(); this.parentNode = null; this.hidden = false; this.id = ''; }
  get classList() { const { names } = this; return { add: (k) => names.add(k), remove: (k) => names.delete(k), contains: (k) => names.has(k), toggle: (k, on = !names.has(k)) => { names[on ? 'add' : 'delete'](k); return on; } }; }
  setAttribute(k, v) { this.attributes[k] = v; if (k === 'class') this.names = new Set(v.split(/\s+/).filter(Boolean)); else if (k === 'id') this.id = v; else if (k === 'hidden') this.hidden = true; else if (k.startsWith('data-')) this.dataset[k.slice(5)] = v; }
  get className() { return [...this.names].join(' '); }
  set className(v) { this.setAttribute('class', v); }
  toggleAttribute(k, on) { this[k] = on; }
  attachShadow() { this.shadowRoot = new Element('shadow'); this.shadowRoot.host = this; this.shadowRoot.getElementById = (id) => this.shadowRoot.querySelector(`#${id}`); return this.shadowRoot; }

  /* ---- What is in it ---- */
  get children() { return this.nodes.filter((n) => typeof n !== 'string'); }
  get firstElementChild() { return this.children[0]; }
  append(n) { n.remove(); n.parentNode = this; this.nodes.push(n); this.child = this.child || n; }
  remove() { if (this.parentNode) this.parentNode.nodes = this.parentNode.nodes.filter((k) => k !== this); this.parentNode = null; }
  get innerHTML() { return this.html || ''; }
  set innerHTML(html) {
    this.html = String(html); for (const n of this.children) n.parentNode = null; this.nodes = []; let at = this;
    for (const [all, end, tag, more, alone] of this.html.matchAll(/<(\/?)([\w-]+)((?:\s+[\w:-]+(?:="[^"]*")?)*)\s*(\/?)>|[^<]+|</g)) {
      if (!tag) { if (all === '<') throw new Error(`a loose < in ${this.html.slice(0, 200)}`); at.nodes.push(at.localName === 'style' ? '' : plain(all)); continue; }
      if (end) { if (at.localName !== tag) throw new Error(`</${tag}> closes <${at.localName}> in ${this.html.slice(0, 200)}`); at = at.parentNode; continue; }
      const n = new Element(tag); for (const [, k, v = ''] of more.matchAll(/([\w:-]+)(?:="([^"]*)")?/g)) n.setAttribute(k, plain(v)); n.parentNode = at; at.nodes.push(n); if (!alone && tag !== 'br') at = n;
    }
    if (at !== this) throw new Error(`<${at.localName}> stays open in ${this.html.slice(0, 200)}`);
  }
  get all() { return this.children.flatMap((n) => [n, ...n.all]); }
  querySelectorAll(q) { return this.all.filter((n) => found(n, q)); }
  querySelector(q) { return this.querySelectorAll(q)[0] || null; }
  contains(n) { return n === this || this.all.includes(n); }
  /* The words that somebody can see, line by line */
  get lines() { const out = ['']; const walk = (n) => n.nodes.forEach((k) => { if (typeof k === 'string') out[out.length - 1] += k; else if (!k.hidden && k.localName !== 'style' && k.style.display !== 'none' && k.style.visibility !== 'hidden') { const own = k.localName === 'br' || BLOCK.test(k.localName); if (own) out.push(''); walk(k); if (own) out.push(''); } }); if (!this.hidden) walk(this); return out.map((l) => l.trim()).filter(Boolean); }

  /* ---- Rough sizes ---- */
  /* ha-card is as high as it says itself. Without a height of its own it fills the place of its card. */
  get taken() { const { host } = (this.localName === 'ha-card' && this.parentNode) || {}, own = parseFloat(this.style.height); return host ? [host.box[0], Math.max(parseFloat(this.style.minHeight) || 0, own || (this.style.height === 'auto' ? 0 : Math.min(host.box[1], parseFloat(this.style.maxHeight) || Infinity)))] : this.box; }
  /* These stand next to each other, everything else below each other */
  get row() { return this.names.has('days') || this.names.has('shelf') ? this.children.filter((n) => n.style.display !== 'none') : null; }
  /* What says how wide it may be stands on a line of its own */
  get most() { return +((this.attributes.style || '').match(/max-width:(\d+)px/) || [])[1] || Infinity; }
  get offsetWidth() { const { taken, row } = this, list = this.children; return taken ? taken[0] : this.style.display === 'none' ? 0 : row ? row.reduce((sum, n) => sum + n.offsetWidth, 0) + Math.max(0, row.length - 1) * (parseFloat(this.style.gap) || 0) : list.some((n) => n.most < Infinity) ? Math.max(...list.map((n) => n.offsetWidth)) : Math.min(this.most, Math.max(0, ...this.lines.map((l) => l.length * 7))); }
  get offsetHeight() { const { taken, row } = this; return taken ? taken[1] : row ? Math.max(0, ...row.map((n) => n.offsetHeight)) : this.lines.length * 19; }
  get clientWidth() { return this.offsetWidth; }
  get clientHeight() { return this.offsetHeight; }
  get scrollWidth() { return this.offsetWidth; }
  getBoundingClientRect() { const [w, h] = [this.offsetWidth, this.offsetHeight], [x, y] = this.place || [0, 0]; return { left: x, top: y, right: x + w, bottom: y + h, width: w, height: h }; }
  /* A canvas remembers the words that somebody painted on it */
  getContext() { if (!this.g) { this.g = pen(); this.said = new Set(); const draw = this.g.fillText; this.g.fillText = (text, ...a) => { draw(text, ...a); this.said.add(text); }; } return this.g; }

  addEventListener(k, f) { (this.ears[k] = this.ears[k] || []).push(f); }
  removeEventListener(k, f) { this.ears[k] = (this.ears[k] || []).filter((q) => q !== f); }
  fire(k, detail, more) { for (const f of this.ears[k] || []) f({ detail, stopPropagation() {}, preventDefault() {}, ...more }); }
  dispatchEvent(e) { this.events.push(e); }
}

/* The cards and their samples in one page. size: the window. */
export function openPage(code, size = [1280, 800]) {
  const page = { ahead: 0, frames: new Map(), next: 1, still: false }, ears = new Element('window'), root = { nodeType: 1, clientWidth: size[0], clientHeight: size[1], scrollTop: 0 };
  class Clock extends Date { static now() { return Date.now() + page.ahead; } }
  const opened = openWith((registry) => ({
    HTMLElement: class extends Element { constructor() { super(); this.box = [size[0], 0]; } get isConnected() { return !this.gone; } }, Date: Clock, matchMedia: () => ({ matches: page.still }), /* look: the styles that a test gives to an element */
    getComputedStyle: ({ look = {} } = {}) => ({ backgroundColor: '#ffffff', color: '#212121', fontFamily: 'Roboto', ...look, getPropertyValue: (k) => look[k] || '' }),
    document: { documentElement: root, createElement: (tag) => (registry.has(tag) ? new (registry.get(tag))() : new Element(tag)), createRange: () => { let n; return { selectNodeContents(k) { n = k; }, getClientRects: () => [n.getBoundingClientRect()] }; } },
    /* A wait of up to a second is over at once, longer ones never end */
    setTimeout: (f, ms = 0) => (ms > 1000 ? 0 : setTimeout(() => { page.ahead += ms; f(); }, 0)), clearTimeout,
    requestAnimationFrame: (f) => { page.frames.set(page.next, f); return page.next++; }, cancelAnimationFrame: (id) => page.frames.delete(id),
  }), code, ...['station', 'solar', 'lunar', 'rain', 'lightning', 'plant', 'forecast', 'whole'].map((name) => read(`../dev/demo/${name}.js`)));
  Object.assign(opened.window, { innerWidth: size[0], innerHeight: size[1], addEventListener: (...a) => ears.addEventListener(...a), removeEventListener: (...a) => ears.removeEventListener(...a) });
  /* Lets the pictures run for some seconds, one every `each` milliseconds */
  const play = (seconds, each = 50) => { for (let t = 0; t < seconds * 1000; t += each) { page.ahead += each; const now = [...page.frames.values()]; page.frames.clear(); for (const f of now) f(Date.now() + page.ahead); } };
  return { ...opened, page, root, ears, play, demo: vm.runInContext('({ Whole: WholeDemo, Plant: PlantDemo, Forecast: ForecastDemo })', opened.context) };
}

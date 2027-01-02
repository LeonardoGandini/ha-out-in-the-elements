// The few parts of a browser that the cards need, with a canvas that refuses broken numbers and colors.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const checked = (k, a) => { for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${String(k)}(${a.join(', ')})`); };
const color = (v) => { if (typeof v === 'string') assert.ok(/^(#([0-9a-f]{3}){1,2}|rgba\((\d+,\s*){3}[\d.]+\)|rgb\((\d+,\s*){2}\d+\))$/i.test(v), `color ${v}`); };
const gradient = () => ({ addColorStop(k, c) { assert.ok(k >= 0 && k <= 1, `stop ${k}`); color(c); } });
export const pen = () => new Proxy({ measureText: (text) => ({ width: String(text).length * 6.3 }), getImageData: (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) }), fillText: (...a) => checked('fillText', a) }, {
  get: (o, k) => (k in o ? o[k] : (...a) => { checked(k, a); if (k === 'arc') assert.ok(a[2] >= 0, `radius ${a[2]}`); return String(k).startsWith('create') ? gradient() : undefined; }),
  set: (o, k, v) => { if (k === 'fillStyle' || k === 'strokeStyle') color(v); if (k === 'globalAlpha') assert.ok(v >= 0 && v <= 1, `alpha ${v}`); if (k === 'lineWidth') assert.ok(v > 0, `line ${v}`); o[k] = v; return true; },
});
const node = (id) => ({
  id, children: [{}, { offsetLeft: 100, offsetWidth: 150 }, {}], firstElementChild: { offsetHeight: 66 }, offsetLeft: 16, style: { setProperty(k, v) { this[k] = v; } }, dataset: {}, hidden: false, innerHTML: '', width: 0, height: 0, classList: { toggle() {}, add() {}, remove() {} },
  getBoundingClientRect: () => ({ left: 0, top: 0, width: 356, height: 400 }), contains: () => true, setAttribute(k, v) { this[k] = v; }, getContext() { return (this.g = this.g || pen()); }, addEventListener() {}, append(n) { put(this, n); }, remove() { drop(this); }, querySelector(k) { const all = (this.found = this.found || {}); return (all[k] = all[k] || Object.assign(node(k), { clientWidth: 200, scrollWidth: 240 })); }, querySelectorAll() { return []; }, attachShadow() { return (this.shadowRoot = node('shadow')); }, offsetHeight: 89,
});
/* Only what somebody appends, in the order it came */
const drop = (n) => { if (n.parentNode) n.parentNode.nodes = n.parentNode.nodes.filter((k) => k !== n); n.parentNode = null; }, put = (box, n) => { if (n.parentNode) drop(n); n.parentNode = box; box.nodes = [...(box.nodes || []), n]; };
class FakeElement {
  constructor() { this.style = {}; this.hidden = false; this.events = []; this.classList = { toggle() {} }; }
  attachShadow() { const all = {}; const get = (k) => (all[k] = all[k] || node(k)); this.shadowRoot = { all, set innerHTML(v) {}, getElementById: get, querySelector: get, querySelectorAll: () => [], addEventListener() {}, append(n) { put(this, n); } }; return this.shadowRoot; }
  get isConnected() { return true; }
  append(child) { this.child = this.child || child; put(this, child); }
  remove() { drop(this); }
  addEventListener() {}
  querySelector(k) { const all = (this.found = this.found || {}); return (all[k] = all[k] || node(k)); }
  toggleAttribute(k, on) { this[k] = on; }
  dispatchEvent(e) { this.events.push(e); }
}

/* Runs scripts in a page of their own. Gives back its elements and its window. */
export const open = (...scripts) => openWith(() => ({}), ...scripts);
/* The same, with parts of the browser that a test brings itself (page.mjs) */
export function openWith(own, ...scripts) {
  const registry = new Map(), window = { devicePixelRatio: 1 };
  const context = {
    HTMLElement: FakeElement, CustomEvent: class { constructor(type, o) { this.type = type; Object.assign(this, o); } stopPropagation() {} }, Path2D: class { constructor() { return new Proxy({}, { get: (o, k) => (...a) => checked(k, a) }); } },
    window, console: { info() {}, warn() {} }, Intl, Date, Math, Proxy, Promise, setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {},
    document: { createElement: (tag) => { if (registry.has(tag)) return new (registry.get(tag))(); const n = node(tag), ears = {}; n.addEventListener = (k, f) => { (ears[k] = ears[k] || []).push(f); }; n.fire = (k, detail, more) => ears[k].forEach((f) => f({ detail, stopPropagation() {}, preventDefault() {}, ...more })); return n; } },
    getComputedStyle: () => ({ backgroundColor: '#ffffff', color: '#212121' }), matchMedia: () => ({ matches: false }), requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    ResizeObserver: class { observe() {} disconnect() {} }, IntersectionObserver: class { observe() {} disconnect() {} },
    customElements: { get: (k) => registry.get(k), define: (k, v) => { assert.ok(!registry.has(k), `${k} twice`); registry.set(k, v); } },
    ...own(registry),
  };
  vm.createContext(context);
  for (const code of scripts) vm.runInContext(code, context);
  return { registry, window, context };
}
export { read };
export const station = vm.runInNewContext(`${read('../dev/demo/station.js')};StationDemo`, { Intl, Date, Math });
export const rest = () => new Promise((r) => setTimeout(r, 0));
export const near = (a, b, e = 1e-6, why = '') => assert.ok(Math.abs(a - b) <= e, `${a} is not close to ${b} ${why}`);
/* Objects made in another page don't share their class with ours */
export const same = (a, b, why) => assert.deepEqual(JSON.parse(JSON.stringify(a)), b, why);

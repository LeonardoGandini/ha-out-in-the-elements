// The few parts of a browser that the cards need, with a canvas that refuses broken numbers and colors.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const checked = (k, a) => { for (const v of a) if (typeof v === 'number') assert.ok(Number.isFinite(v), `${String(k)}(${a.join(', ')})`); };
const color = (v) => { if (typeof v === 'string') assert.ok(/^(#[0-9a-f]{6}|rgba\((\d+,\s*){3}[\d.]+\))$/i.test(v), `color ${v}`); };
const gradient = () => ({ addColorStop(k, c) { assert.ok(k >= 0 && k <= 1, `stop ${k}`); color(c); } });
const pen = () => new Proxy({}, {
  get: (o, k) => (k in o ? o[k] : (...a) => { checked(k, a); if (k === 'arc') assert.ok(a[2] >= 0, `radius ${a[2]}`); return String(k).startsWith('create') ? gradient() : undefined; }),
  set: (o, k, v) => { if (k === 'fillStyle' || k === 'strokeStyle') color(v); if (k === 'globalAlpha') assert.ok(v >= 0 && v <= 1, `alpha ${v}`); if (k === 'lineWidth') assert.ok(v > 0, `line ${v}`); o[k] = v; return true; },
});
const node = (id) => ({
  id, children: [{}, { offsetLeft: 100, offsetWidth: 150 }, {}], firstElementChild: { offsetHeight: 66 }, offsetLeft: 16, style: { setProperty(k, v) { this[k] = v; } }, dataset: {}, hidden: false, innerHTML: '', width: 0, height: 0, classList: { toggle() {}, add() {}, remove() {} },
  setAttribute(k, v) { this[k] = v; }, getContext() { return (this.g = this.g || pen()); }, addEventListener() {}, append() {}, querySelector() { return { style: {}, clientWidth: 200, scrollWidth: 240 }; }, offsetHeight: 89,
});
class FakeElement {
  constructor() { this.style = {}; this.hidden = false; this.events = []; this.classList = { toggle() {} }; }
  attachShadow() { const all = {}; const get = (k) => (all[k] = all[k] || node(k)); this.shadowRoot = { all, set innerHTML(v) {}, getElementById: get, querySelector: get, addEventListener() {}, append() {} }; return this.shadowRoot; }
  get isConnected() { return true; }
  append(child) { this.child = child; }
  toggleAttribute(k, on) { this[k] = on; }
  dispatchEvent(e) { this.events.push(e); }
}

/* Runs scripts in a page of their own. Gives back its elements and its window. */
export function open(...scripts) {
  const registry = new Map(), window = { devicePixelRatio: 1 }, listeners = {};
  const context = {
    HTMLElement: FakeElement, CustomEvent: class { constructor(type, o) { this.type = type; Object.assign(this, o); } stopPropagation() {} }, Path2D: class { constructor() { return new Proxy({}, { get: (o, k) => (...a) => checked(k, a) }); } },
    window, console: { info() {}, warn() {} }, Intl, Date, Math, Proxy, Promise, setTimeout, clearTimeout, setInterval: () => 0, clearInterval() {},
    document: { createElement: (tag) => { const n = node(tag); n.addEventListener = (k, f) => { listeners[k] = f; }; n.fire = (k, detail) => listeners[k]({ detail, stopPropagation() {} }); return n; } },
    getComputedStyle: () => ({ backgroundColor: '#ffffff', color: '#212121' }), matchMedia: () => ({ matches: false }), requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    ResizeObserver: class { observe() {} disconnect() {} }, IntersectionObserver: class { observe() {} disconnect() {} },
    customElements: { get: (k) => registry.get(k), define: (k, v) => { assert.ok(!registry.has(k), `${k} twice`); registry.set(k, v); } },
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

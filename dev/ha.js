/* Stand-ins for the Home Assistant elements that the cards and their editors use: ha-card, ha-icon and ha-form.
   The form draws the real settings of each card, so the playground always has every option. */
{
  customElements.define("ha-card", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = "<style>:host{display:block;box-sizing:border-box;background:var(--ha-card-background,var(--card-background-color));border:1px solid var(--divider-color);border-radius:var(--ha-card-border-radius,12px);color:var(--primary-text-color);position:relative;transition:all .3s ease-out}</style><slot></slot>";
    }
  });

  customElements.define("ha-icon", class extends HTMLElement {
    static observedAttributes = ["icon"];
    attributeChangedCallback(_, __, name) { this.icon = name; }
    set icon(name) {
      const path = MDI[name] || MDI["mdi:clock-outline"], size = "width:var(--mdc-icon-size,24px);height:var(--mdc-icon-size,24px)";
      this.innerHTML = `<svg viewBox="0 0 24 24" style="${size};fill:currentColor;display:block"><path style="fill:currentColor;stroke:none" d="${path}"/></svg>`;
    }
  });

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const toRgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), toHex = (rgb) => `#${rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
  /* Any color name as hex, for the color fields */
  const asHex = (c) => { const g = document.createElement("canvas").getContext("2d"); g.fillStyle = "#cf3a3a"; g.fillStyle = c; return /^#[0-9a-f]{6}$/i.test(g.fillStyle) ? g.fillStyle : "#cf3a3a"; };
  const WORDS = { en: { none: "None", other: "Your own", auto: "Default" }, it: { none: "Nessuno", other: "A scelta", auto: "Predefinito" } };
  const ACTIONS = ["more-info", "toggle", "navigate", "url", "perform-action", "none"], EXTRA = { navigate: "navigation_path", url: "url_path", "perform-action": "perform_action" };

  const CSS = `
    :host{display:block;font-size:14px;line-height:1.4;color:var(--primary-text-color)}*{box-sizing:border-box;min-width:0}[hidden]{display:none!important}
    .all,.in{display:grid;gap:14px}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px 12px;align-items:end}
    label,.f>span{display:block;font-size:13px;color:var(--secondary-text-color);margin-bottom:4px}small{display:block;font-size:12.5px;color:var(--secondary-text-color);margin-top:3px}
    input,select{font:inherit;font-size:16px;color:inherit;background:var(--field,var(--card-background-color));border:1px solid var(--line,var(--divider-color));border-radius:8px;width:100%;height:42px;padding:0 10px;text-overflow:ellipsis}
    select{appearance:none;padding-right:30px;background-image:linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(-45deg,transparent 50%,currentColor 50%);background-size:6px 6px;background-position:right 17px top 18px,right 11px top 18px;background-repeat:no-repeat}
    option{color:#1c1c1c;background:#fff}
    input::placeholder{color:var(--secondary-text-color);opacity:.75}
    input[type=color]{padding:4px;cursor:pointer}input[type=range]{padding:0;border:0;background:none;accent-color:var(--pick,#1f6fb5);height:32px}
    :focus-visible{outline:3px solid var(--focus,#2f7fd0);outline-offset:1px}
    .unit{position:relative}.unit input{padding-right:var(--room,44px)}.unit i{position:absolute;right:11px;top:11px;font-style:normal;color:var(--secondary-text-color);pointer-events:none}
    .sw{display:flex;align-items:center;justify-content:space-between;gap:14px;min-height:42px;cursor:pointer;margin:0;font-size:14px;color:inherit}
    .sw input{appearance:none;flex:none;width:44px;height:26px;border-radius:13px;padding:0;border:0;background:var(--off,#b9c2c9);position:relative;cursor:pointer;transition:background .15s}
    .sw input::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .15s}.sw input:checked{background:var(--pick,#1f6fb5)}.sw input:checked::after{transform:translateX(18px)}
    .pills{display:flex;flex-wrap:wrap;gap:6px}.pills label{margin:0;cursor:pointer}.pills input{position:absolute;opacity:0;width:1px;height:1px}
    .pills span{display:block;font-size:14px;line-height:20px;color:var(--primary-text-color);border:1px solid var(--line,var(--divider-color));border-radius:18px;padding:7px 13px}.pills input:checked+span{background:var(--pick,#1f6fb5);border-color:var(--pick,#1f6fb5);color:var(--picked,#fff)}.pills input:focus-visible+span{outline:3px solid var(--focus,#2f7fd0);outline-offset:1px}
    .own{margin-top:6px}
    details{border:1px solid var(--line,var(--divider-color));border-radius:10px}summary{list-style:none;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:10px;min-height:48px;padding:0 14px;font-size:15px;font-weight:500}
    summary::-webkit-details-marker{display:none}summary::after{content:"";flex:none;width:8px;height:8px;margin:0 4px 4px 0;border:solid currentColor;border-width:0 2px 2px 0;transform:rotate(45deg)}details[open]>summary::after{transform:translateY(4px) rotate(-135deg)}
    details>.in{padding:4px 14px 16px}
    @media(prefers-reduced-motion:reduce){*{transition:none!important}}`;

  let made = 0;
  customElements.define("ha-form", class extends HTMLElement {
    constructor() { super(); this._root = this.attachShadow({ mode: "open", delegatesFocus: true }); this._data = {}; this._id = `f${++made}`; this._open = {}; }
    set schema(v) { this._schema = v; this._soon(); } get schema() { return this._schema; }
    set data(v) { this._data = v || {}; this._soon(); } get data() { return this._data; }
    set hass(v) { this._hass = v; this._soon(); }
    set computeLabel(v) { this._label = v; this._key = ""; this._soon(); } set computeHelper(v) { this._helper = v; this._key = ""; this._soon(); }
    connectedCallback() { this._soon(); }
    _soon() { if (this._wait) return; this._wait = true; queueMicrotask(() => { this._wait = false; this._draw(); }); }
    get _words() { return WORDS[((this._hass || {}).language || "en").startsWith("it") ? "it" : "en"]; }

    _draw() {
      if (!this._schema || !this.isConnected) return;
      const key = JSON.stringify(this._schema) + (this._hass ? this._hass.language + Object.keys(this._hass.states).join() : "");
      if (key !== this._key) {
        const had = this._root.activeElement && this._root.activeElement.id;
        this._key = key; this._fields = [];
        this._root.innerHTML = `<style>${CSS}</style><div class="all"></div>`;
        this._build(this._schema, this._root.lastChild, []);
        if (had) { const n = this._root.getElementById(had); if (n) n.focus(); }
      }
      for (const f of this._fields) f.fill(f.path.reduce((o, k) => (o || {})[k], this._data), this._root.activeElement);
    }
    _send(path, value) {
      const put = (o, [k, ...rest]) => ({ ...o, [k]: rest.length ? put((o || {})[k], rest) : value });
      this._data = put(this._data, path);
      this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: this._data }, bubbles: true, composed: true }));
    }

    _build(schema, host, path) {
      for (const s of schema) {
        if (s.type === "grid") { const d = document.createElement("div"); d.className = "grid"; host.append(d); this._build(s.schema, d, s.name ? [...path, s.name] : path); continue; }
        if (s.type === "expandable") {
          const d = document.createElement("details"), name = s.title || this._say(s, path), id = `${path.join(".")}/${name}`;
          d.open = this._open[id] ?? !!s.expanded; d.innerHTML = `<summary>${esc(name)}</summary><div class="in"></div>`; d.addEventListener("toggle", () => { this._open[id] = d.open; });
          host.append(d); this._build(s.schema, d.lastChild, s.name ? [...path, s.name] : path); continue;
        }
        this._field(s, host, [...path, s.name], path);
      }
    }
    _say(s, path) { return (this._label && this._label(s, this._data, { path })) || s.name; }

    _field(s, host, path, group) {
      const [kind, o] = Object.entries(s.selector || { text: {} })[0], id = `${this._id}-${path.join("-")}`, label = esc(this._say(s, group)), help = this._helper ? this._helper(s, { path: group }) : "", W = this._words, box = document.createElement("div"), send = (v) => this._send(path, v), opt = o || {};
      box.className = "f"; host.append(box);
      const field = { path, fill() {} }, $ = (q) => box.querySelector(q); this._fields.push(field);
      const quiet = (n, v, active) => { if (n !== active && n.value !== String(v)) n.value = v; };

      if (kind === "boolean") {
        box.innerHTML = `<label class="sw" for="${id}">${label}<input type="checkbox" role="switch" id="${id}"></label>`;
        $("input").onchange = (e) => send(e.target.checked); field.fill = (v) => { $("input").checked = !!v; };
      } else if (kind === "number") {
        const slide = opt.mode === "slider" || (!opt.mode && opt.min !== undefined && opt.max !== undefined), unit = opt.unit_of_measurement || "";
        box.innerHTML = slide ? `<label for="${id}">${label} <output></output></label><input type="range" id="${id}" min="${opt.min}" max="${opt.max}" step="${opt.step || 1}">`
          : `<label for="${id}">${label}</label><div class="unit" style="--room:${unit ? 18 + unit.length * 9 : 10}px"><input type="number" inputmode="decimal" id="${id}" min="${opt.min ?? ""}" max="${opt.max ?? ""}" step="${opt.step ?? "any"}">${unit ? `<i>${esc(unit)}</i>` : ""}</div>`;
        $("input").oninput = (e) => { const v = e.target.value; if (v === "") send(undefined); else if (Number.isFinite(+v)) send(+v); };
        field.fill = (v, a) => { quiet($("input"), v ?? "", a); if (slide) $("output").textContent = `${v ?? ""}${unit}`; };
      } else if (kind === "select" && opt.multiple) {
        const list = opt.options.map((q) => (typeof q === "string" ? { value: q, label: q } : q)); let now = [];
        box.innerHTML = `<span id="${id}">${label}</span><div class="pills" role="group" aria-labelledby="${id}">${list.map((q, i) => `<label><input type="checkbox" id="${id}-${i}" value="${esc(q.value)}"><span>${esc(q.label)}</span></label>`).join("")}</div>`;
        $(".pills").onchange = (e) => { const v = e.target.value; send(e.target.checked ? [...now, v] : now.filter((q) => q !== v)); };
        field.fill = (v) => { now = (v || []).map(String); box.querySelectorAll("input").forEach((n) => { n.checked = now.includes(n.value); }); };
      } else if (kind === "select" || kind === "entity" || kind === "ui_action") {
        const states = Object.values((this._hass || {}).states || {}), filters = [].concat(opt.filter || (opt.domain ? { domain: opt.domain } : [])), fits = (e, f) => (!f.domain || [].concat(f.domain).includes(e.entity_id.split(".")[0])) && (!f.device_class || [].concat(f.device_class).includes((e.attributes || {}).device_class));
        const list = kind === "entity" ? states.filter((e) => !filters.length || filters.some((f) => fits(e, f))).map((e) => ({ value: e.entity_id, label: (e.attributes || {}).friendly_name || e.entity_id })) : kind === "ui_action" ? ACTIONS.map((v) => ({ value: v, label: v })) : opt.options.map((q) => (typeof q === "string" ? { value: q, label: q } : q));
        const own = kind === "select" && opt.custom_value, color = own && /color/.test(s.name), OTHER = "\u0000other", empty = kind === "entity" ? (s.required ? null : W.none) : kind === "ui_action" ? W.auto : list.some((q) => q.value === "") ? null : own || s.required ? null : "\u2013";
        box.innerHTML = `<label for="${id}">${label}</label><select id="${id}">${empty === null ? "" : `<option value="">${empty}</option>`}${list.map((q) => `<option value="${esc(q.value)}">${esc(q.label)}</option>`).join("")}${own ? `<option value="${OTHER}">${W.other}</option>` : ""}</select>${own ? `<input class="own" id="${id}-own" aria-label="${label}" ${color ? 'type="color"' : ""} hidden>` : ""}${kind === "ui_action" ? `<input class="own" id="${id}-own" aria-label="${label}" placeholder="/" hidden>` : ""}`;
        const pick = $("select"), more = $(".own"), known = (v) => list.some((q) => String(q.value) === String(v)); let action = null;
        pick.onchange = () => {
          if (kind === "ui_action") return send(pick.value ? { action: pick.value } : undefined);
          if (pick.value === OTHER) { more.hidden = false; const v = color ? more.value : ""; if (v) send(v); more.focus(); return; }
          send(pick.value === "" ? undefined : pick.value);
        };
        if (more) more.oninput = () => { if (kind === "ui_action") { if (action && EXTRA[action.action]) send({ ...action, [EXTRA[action.action]]: more.value }); } else if (more.value) send(more.value); };
        field.fill = (v, a) => {
          if (kind === "ui_action") { action = v || null; pick.value = v ? v.action : ""; const k = v && EXTRA[v.action]; more.hidden = !k; if (k) quiet(more, v[k] || "", a); return; }
          const none = v === undefined || v === null || v === "";
          if (own) { const mine = !none && !known(v); if (mine || a !== more) { more.hidden = !mine; pick.value = mine ? OTHER : none ? "" : v; } if (mine) quiet(more, color ? asHex(v) : v, a); return; }
          /* A value that is not on the list stays visible */
          if (!none && !known(v) && ![...pick.options].some((q) => q.value === String(v))) pick.add(new Option(v, v));
          pick.value = none ? "" : v; if (pick.selectedIndex < 0) pick.selectedIndex = 0;
        };
      } else if (kind === "color_rgb") {
        box.innerHTML = `<label for="${id}">${label}</label><input type="color" id="${id}">`;
        $("input").oninput = (e) => send(toRgb(e.target.value)); field.fill = (v, a) => quiet($("input"), Array.isArray(v) ? toHex(v) : "#cf3a3a", a);
      } else {
        /* Text, names and icons */
        box.innerHTML = `<label for="${id}">${label}</label><input type="text" id="${id}" autocomplete="off" spellcheck="false"${kind === "icon" ? ` list="${id}-list" placeholder="mdi:"` : ""}${help ? ` placeholder="${esc(help)}"` : ""}>${kind === "icon" ? `<datalist id="${id}-list">${Object.keys(MDI).map((k) => `<option value="${k}">`).join("")}</datalist>` : ""}`;
        $("input").oninput = (e) => send(e.target.value === "" ? undefined : e.target.value); field.fill = (v, a) => quiet($("input"), v ?? "", a);
        return;
      }
      if (help) box.insertAdjacentHTML("beforeend", `<small>${esc(help)}</small>`);
    }
  });
}

/*
 * Country flags next to the title of the Forecast card.
 * FLAGS is src/flags/flags.json, which build.mjs puts in front of this: an SVG for each flag, or a small WebP picture where a coat of arms has too much
 * detail. They come from flag-icons (MIT, see src/flags/LICENSE). Which ones: all of ISO 3166-1, plus Kosovo, England, Scotland and Wales.
 */
const Flags = (() => {
  const UK = { "gb-eng": "flag_england", "gb-sct": "flag_scotland", "gb-wls": "flag_wales" }, esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  /* "IT", "it" and "uk" are fine, too. Nothing, false and "none" mean no flag. */
  const code = (v) => { const c = v ? String(v).trim().toLowerCase().replace(/_/g, "-") : ""; return c === "none" ? "" : c === "uk" ? "gb" : c; };
  const check = (v) => { const c = code(v); if (c && !Object.hasOwn(FLAGS, c)) throw new Error(`flag: "${v}" is not valid. Use the two letters of a country, such as it or jp, or gb-eng, gb-sct, gb-wls or none`); };

  /* The browser knows what every country is called in every language */
  const nameOf = (v, lang, E) => {
    const c = code(v); if (!c) return "";
    if (UK[c]) return E[UK[c]];
    try { return new Intl.DisplayNames([lang], { type: "region" }).of(c.toUpperCase()); } catch { return c.toUpperCase(); }
  };
  const lists = {}, list = (lang, E) => (lists[lang] = lists[lang] || Object.keys(FLAGS).map((value) => ({ value, label: nameOf(value, lang, E) })).sort((a, b) => a.label.localeCompare(b.label, lang)));
  /* With `custom_value` Home Assistant lets you type to find a country */
  const form = (E, lang) => ({ name: "flag", selector: { select: { mode: "dropdown", custom_value: true, options: [{ value: "none", label: E.flag_none }, ...list(lang, E)] } } });

  const CSS = `
    .flag{position:relative;display:inline-block;flex:none;isolation:isolate;height:var(--fh);width:calc(var(--fh)*4/3);vertical-align:calc((.716em - var(--fh))/2);border-radius:calc(var(--fh)*.11);overflow:hidden;margin-right:.36em}.flag.after{margin:0 0 0 .36em}.flag.round{width:var(--fh);border-radius:50%}
    .flag img{display:block;width:100%;height:100%;object-fit:cover}.flag::before,.flag::after{position:absolute;inset:0;border-radius:inherit}.flag::after{content:"";z-index:2;box-shadow:inset 0 0 0 1px rgba(0,0,0,.14)}.flag.light::after{box-shadow:inset 0 0 0 1px rgba(255,255,255,.2)}
    .flag.soft img{filter:saturate(.75)}.flag.soft::before{content:"";z-index:1;background:rgba(255,255,255,.28)}
    .flag.card img{filter:grayscale(1) contrast(.95)}.flag.card::before{content:"";z-index:1;background:var(--tone);mix-blend-mode:screen}.flag.card.night::before{mix-blend-mode:multiply}`;
  const src = (c) => (FLAGS[c].startsWith("<") ? `data:image/svg+xml,${encodeURIComponent(FLAGS[c])}` : `data:image/webp;base64,${FLAGS[c]}`);
  const html = (v, { high, color, shape, side, tone, night, light, name }) => {
    const c = code(v); if (!c || !Object.hasOwn(FLAGS, c)) return "";
    return `<span class="${["flag", color, shape, side, night ? "night" : "", light ? "light" : ""].filter(Boolean).join(" ")}" style="--fh:${high}px;--tone:${tone}"><img src="${esc(src(c))}" alt="${esc(name)}" decoding="sync"></span>`;
  };
  return { code, check, nameOf, list, form, html, CSS };
})();

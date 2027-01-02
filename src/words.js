/* The words of all cards. WORDS comes from translations/, one file per language, English first: the build writes it in front of this, and BUNDLE, the name
   and the version. What a language does not have yet shows in English. */

/* The choices for the option `language`, and what each language calls itself */
const LANGUAGES = ["auto", ...Object.keys(WORDS)];
const languageName = (code) => WORDS[code].language;

/* The language that comes closest to a wish: "it-CH" gets Italian, but "zh-Hant" gets no simplified Chinese. Without one, English. */
const languageOf = (() => {
  const known = new Map(), full = (code) => { try { return new Intl.Locale(code).maximize(); } catch { return {}; } };
  const find = (wish) => {
    const w = full(wish), near = LANGUAGES.slice(1).filter((code) => { const l = full(code); return l.language === w.language && l.script === w.script; });
    return near.find((code) => code.toLowerCase() === String(wish).toLowerCase()) || near.find((code) => full(code).region === w.region) || near.find((code) => !code.includes("-")) || near[0] || "en";
  };
  return (wish) => { if (!known.has(wish)) known.set(wish, find(wish)); return known.get(wish); };
})();

/* How dates and hours are written: English (GB) keeps its own way, unless the card speaks another language */
const localeOf = (hass, lang) => { const l = (hass.locale || {}).language || hass.language || ""; return l.split("-")[0] === lang.split("-")[0] && languageOf(l) === lang ? l : lang; };

/* The texts of a card, the words of its settings (all settings share the words under `all`), and its name with one line about it, in every language */
const FAMILY = "Elements";
function wordsOf(card) {
  const { texts, editor, cards = {} } = WORDS.en, TEXTS = {}, EDITOR = {}, CARD = {}, fill = (en = {}, own = {}) => Object.fromEntries(Object.entries(en).map(([k, v]) => [k, own[k] || v]));
  for (const code of LANGUAGES.slice(1)) {
    const own = { texts: {}, editor: {}, cards: {}, ...WORDS[code] };
    TEXTS[code] = fill(texts[card], own.texts[card]);
    EDITOR[code] = { ...fill(editor.all, own.editor.all), ...fill(editor[card], own.editor[card]) };
    CARD[code] = fill(cards[card] || {}, own.cards[card]);
    CARD[code].title = `${FAMILY} - ${CARD[code].name}`;
  }
  return { TEXTS, EDITOR, CARD };
}

/* The settings of every card end with the version. When a browser still keeps an old file after an update, that shows it at once. */
const signed = (Editor) => class extends Editor {
  _render() {
    super._render(); if (!this._config || !this._hass) return;
    if (!this._sign) { const n = (this._sign = document.createElement("div")); n.textContent = `${BUNDLE.name} ${BUNDLE.version}. Built with Claudio :)`; n.style.cssText = "margin-top:24px;font-size:12px;line-height:1.4;color:var(--secondary-text-color,#727272)"; }
    if (this._sign.parentNode !== this) this.append(this._sign);
  }
};
console.info(`%c ${BUNDLE.name} %c ${BUNDLE.version} `, "background:#ffd95e;color:#0a1626", "background:#0a1626;color:#fff");

/* The card picker of Home Assistant shows every card as it is, and its box gets as high as the card. So in there, and only in there, a card shows its upper
   part, at one height for all, and fades out at the end. Landscape and Dial show all of it, but small. The way up leads out of every shadow root. */
const THUMB = 240;
const inPicker = (node) => { for (let n = node; (n = n.assignedSlot || n.parentNode || n.host);) if (/^hui-(card-picker|suggestion-card)$/.test(n.localName || "")) return true; return false; };
const thumbnail = (Card, whole) => class extends Card {
  connectedCallback() {
    this._thumb = inPicker(this);
    const on = (v) => (this._thumb ? v : ""), mask = on(whole ? "" : `linear-gradient(#000 ${THUMB - 56}px,transparent ${THUMB}px)`);
    Object.assign(this.style, { maxHeight: on(`${THUMB}px`), overflow: on("hidden"), borderRadius: on("var(--ha-card-border-radius,12px)"), maskImage: mask, webkitMaskImage: mask });
    super.connectedCallback();
  }
};

/* A card in the card picker. Home Assistant tells its language only when the page is ready, so the name waits until somebody asks for it. */
function addToPicker(CARD, entry) {
  const own = () => { const ha = document.querySelector && document.querySelector("home-assistant"), { locale, language } = (ha && ha.hass) || {}; return CARD[languageOf((locale && locale.language) || language || (document.documentElement || {}).lang)]; };
  window.customCards = window.customCards || [];
  window.customCards.push({ ...entry, preview: true, get name() { return own().title; }, get description() { return own().line; } });
}

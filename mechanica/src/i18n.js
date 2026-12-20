// Languages. Every text the player reads lives in src/lang/<code>.js, as plain strings under the
// same keys in each language; `{name}` marks a value filled in at run time. DOM-free.
//
// To add a language: copy lang/en.js, translate it, and list it in DICT. The tests check that
// every language has exactly the same keys and placeholders (I18N-1).
import en from './lang/en.js';
import fr from './lang/fr.js';

const DICT = { en, fr };
export const LANGS = Object.keys(DICT);
export const DEFAULT_LANG = 'en';
let lang = DEFAULT_LANG;

export const getLang = () => lang;
export function setLang(code) {
  lang = LANGS.includes(code) ? code : DEFAULT_LANG;
  return lang;
}

/** The language to start in: the player's saved choice, else the first browser language we speak. */
export function pickLang(saved, browser = []) {
  if (LANGS.includes(saved)) return saved;
  for (const b of browser) {
    const code = String(b).toLowerCase().split('-')[0];
    if (LANGS.includes(code)) return code;
  }
  return DEFAULT_LANG;
}

const lookup = (dict, key) => key.split('.').reduce((o, k) => (o == null ? o : o[k]), dict);

/** Is there a text under `key`? (In the default language: the others mirror it.) */
export const has = (key) => typeof lookup(DICT[DEFAULT_LANG], key) === 'string';

/** The text under `key` in the current language, with `{name}` replaced from `params`. */
export function t(key, params) {
  let s = lookup(DICT[lang], key);
  if (typeof s !== 'string') s = lookup(DICT[DEFAULT_LANG], key);
  if (typeof s !== 'string') return key;
  return params ? s.replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m)) : s;
}

/** A number with a fixed count of decimals, written the way the current language writes decimals. */
export const num = (x, digits = 0) => x.toFixed(digits).replace('.', t('fmt.decimal'));
/** A number as short as it can be written (2, not 2.0), same convention. */
export const numShort = (x) => String(x).replace('.', t('fmt.decimal'));

/** Every text key of a language, flattened: { 'ui.top.play': 'Play', ... }. For the tests. */
export function flatten(code) {
  const out = {};
  const walk = (o, path) => {
    for (const [k, v] of Object.entries(o)) {
      if (v && typeof v === 'object') walk(v, `${path}${k}.`);
      else out[`${path}${k}`] = v;
    }
  };
  walk(DICT[code], '');
  return out;
}

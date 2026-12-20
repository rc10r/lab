// Languages (docs/specs/editor.md, "Languages"): every language says the same things, with the
// same numbers filled in, and no text is missing or left over.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as S from '../src/sim.js';
import { buildClock, FULL, PRESETS } from '../src/presets.js';
import { STEPS, TEXT_FIELDS, evaluate, textOf } from '../src/guide.js';
import { LANGS, DEFAULT_LANG, t, has, num, numShort, setLang, getLang, pickLang, flatten } from '../src/i18n.js';
import { run } from './helpers.mjs';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const others = LANGS.filter((l) => l !== DEFAULT_LANG);
const holes = (s) => [...s.matchAll(/\{(\w+)\}/g)].map((m) => m[1]);
const tags = (s) => [...s.matchAll(/<\/?(\w+)>/g)].map((m) => m[0]).sort();
/** Run `fn` in each language, and always come back to the default one. */
const inEach = (fn) => { try { for (const l of LANGS) { setLang(l); fn(l); } } finally { setLang(DEFAULT_LANG); } };

test('I18N-1 every language has the same texts, with the same blanks and the same markup', () => {
  const ref = flatten(DEFAULT_LANG);
  assert.ok(Object.keys(ref).length > 200, 'the reference language is all there');
  assert.ok(others.length >= 1, 'there is something to switch to');
  for (const l of others) {
    const d = flatten(l);
    assert.deepEqual(Object.keys(d).sort(), Object.keys(ref).sort(), `${l} has exactly the keys of ${DEFAULT_LANG}`);
    for (const [k, v] of Object.entries(d)) {
      assert.ok(typeof v === 'string' && v.trim().length > 0, `${l}: ${k} is a text`);
      // a blank may be used more or fewer times in a translation, but never a different one
      assert.deepEqual(new Set(holes(v)), new Set(holes(ref[k])), `${l}: ${k} uses the same blanks`);
      assert.deepEqual(tags(v), tags(ref[k]), `${l}: ${k} has the same markup`);
    }
  }
});

test('I18N-2 a text is looked up in the current language, and falls back rather than breaking', () => {
  try {
    assert.equal(getLang(), DEFAULT_LANG, 'the default until told otherwise');
    assert.equal(t('top.undo'), 'Undo');
    assert.equal(setLang('fr'), 'fr');
    assert.equal(t('top.undo'), 'Annuler');
    assert.equal(t('panel.stepOf', { i: 3, n: 11 }), 'Étape 3 sur 11', 'blanks are filled in');
    assert.equal(t('panel.stepOf', { i: 3 }), 'Étape 3 sur {n}', 'a blank with no value stays visible');
    assert.equal(t('no.such.key'), 'no.such.key', 'a missing text shows its key');
    assert.equal(t('guide'), 'guide', 'a group of texts is not a text');
    assert.equal(setLang('xx'), DEFAULT_LANG, 'an unknown language is the default one');
    assert.equal(t('top.undo'), 'Undo');
    assert.ok(has('top.undo') && !has('top') && !has('no.such.key'));
  } finally { setLang(DEFAULT_LANG); }
});

test('I18N-3 the starting language is the saved choice, else the browser\'s, else English', () => {
  assert.equal(pickLang('fr', ['en-US']), 'fr', 'the saved choice wins');
  assert.equal(pickLang(undefined, ['fr-CA', 'en']), 'fr', 'a regional variant counts');
  assert.equal(pickLang(undefined, ['de-DE', 'fr', 'en']), 'fr', 'the first language we speak');
  assert.equal(pickLang(undefined, ['de-DE']), 'en');
  assert.equal(pickLang('xx', []), 'en', 'a saved language we no longer have');
  assert.equal(pickLang(null), 'en');
});

test('I18N-4 numbers are written the way the language writes them', () => {
  try {
    assert.equal(num(1.25, 1), '1.3');
    assert.equal(numShort(2.5), '2.5');
    setLang('fr');
    assert.equal(num(1.25, 1), '1,3');
    assert.equal(num(12, 0), '12');
    assert.equal(numShort(2.5), '2,5');
    assert.equal(numShort(2), '2');
    // the guide quotes the bench with the same convention
    const w = buildClock(2), c = S.compile(w);
    run(c, 1);
    const ev = evaluate(w, c), train = STEPS.find((s) => s.id === 'train');
    assert.match(textOf(train, 'why', ev.a), /Avec ×12, il serait en bas en <b>1,1 h<\/b>/);
    assert.match(train.progress(ev.a), /×12 par rapport au tambour.*1,1 h/);
    const full = buildClock(), cf = S.compile(full);
    run(cf, 60);
    assert.match(textOf(train, 'insight', evaluate(full, cf).a), /720× plus vite.*2,8 jours/);
  } finally { setLang(DEFAULT_LANG); }
});

test('I18N-5 in every language, every step can describe itself on every reference bench', () => {
  const benches = [S.emptyWorld(), ...Array.from({ length: FULL }, (_, i) => buildClock(i + 1))].map((w, n) => {
    const c = S.compile(w);
    run(c, n >= 5 ? 60 : 1);
    return evaluate(w, c).a;
  });
  const seen = {};
  inEach((l) => {
    seen[l] = [];
    for (const a of benches) for (const s of STEPS) {
      const texts = [...TEXT_FIELDS.map((f) => textOf(s, f, a)), s.progress?.(a) ?? '', ...(s.marks?.(a) ?? []).map((m) => m.label)];
      texts.forEach((txt, i) => {
        assert.equal(typeof txt, 'string', `${l} ${s.id} #${i}`);
        assert.doesNotMatch(txt, /\{\w+\}|NaN|undefined|Infinity|\bguide\.\w+\./, `${l} ${s.id} #${i} reads properly: ${txt}`);
      });
      TEXT_FIELDS.forEach((f, i) => assert.ok(texts[i].length > 5, `${l} ${s.id}.${f} says something`));
      seen[l].push(texts.join('|'));
    }
    for (const p of Object.values(PRESETS)) assert.ok(p.label.length > 3);
  });
  // the same bench gives a different text in each language: nothing is stuck in the default one
  for (const l of others) seen[l].forEach((txt, i) => assert.notEqual(txt, seen[DEFAULT_LANG][i], `${l}: step text #${i} is translated`));
});

test('I18N-6 every text the code asks for exists, and every text is asked for', () => {
  const ref = flatten(DEFAULT_LANG), groups = [...new Set(Object.keys(ref).map((k) => k.split('.')[0]))].filter((g) => g !== 'name');
  const used = new Set(['name']);
  const literal = new RegExp(`['"\`]((?:${groups.join('|')})\\.[\\w.]+)['"\`]`, 'g');
  for (const f of ['src/app.js', 'src/guide.js', 'src/presets.js', 'src/view3d.js', 'src/view2d.js', 'src/render.js', 'src/i18n.js', 'index.html']) {
    for (const m of read(f).matchAll(literal)) used.add(m[1]);
  }
  for (const s of STEPS) for (const f of TEXT_FIELDS) used.add(`guide.${s.id}.${f}`);
  assert.ok(used.size > 200, 'the scan found the keys');
  for (const k of used) assert.ok(k in ref, `"${k}" is asked for but is not in lang/${DEFAULT_LANG}.js`);
  for (const k of Object.keys(ref)) assert.ok(used.has(k), `"${k}" is in lang/${DEFAULT_LANG}.js but nothing asks for it`);
});

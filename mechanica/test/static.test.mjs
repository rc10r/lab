// Cheap checks that the pieces Node cannot run (index.html, app.js) still line up with
// the pieces it can.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { TOOLS } from '../src/edit.js';
import { STEPS } from '../src/guide.js';
import { PRESETS } from '../src/presets.js';
import { LANGS, t } from '../src/i18n.js';

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), 'utf8');
const html = read('index.html'), app = read('src/app.js');

test('STATIC-1 every element app.js looks up by id exists in index.html', () => {
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
  const wanted = new Set([...app.matchAll(/\$\('#([\w-]+)'\)/g)].map((m) => m[1]));
  assert.ok(wanted.size >= 15, 'the scan found the lookups');
  for (const id of wanted) assert.ok(ids.has(id), `#${id} is used in app.js but missing from index.html`);
});

test('STATIC-2 the palette offers exactly the tools the editor knows', () => {
  const palette = [...html.matchAll(/data-tool="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...palette].sort(), [...TOOLS].sort());
  for (const s of STEPS) if (s.tool) assert.ok(palette.includes(s.tool), `step ${s.id} highlights a missing tool: ${s.tool}`);
});

test('STATIC-3 every guide button has a handler', () => {
  const handled = new Set([...app.matchAll(/act === '([\w-]+)'/g)].map((m) => m[1]));
  const buttons = new Set([...app.matchAll(/data-g="([\w-]+)"/g)].map((m) => m[1]));
  assert.ok(buttons.size >= 7);
  for (const b of buttons) assert.ok(handled.has(b), `guide button "${b}" has no handler`);
});

test('STATIC-4 the simulation, guide, presets, editing rules and depth layout never touch the DOM', () => {
  for (const f of ['sim.js', 'guide.js', 'presets.js', 'edit.js', 'depth.js', 'i18n.js', ...LANGS.map((l) => `lang/${l}.js`)]) {
    const src = read(`src/${f}`).replace(/\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');
    assert.doesNotMatch(src, /\b(document|window|localStorage|performance|requestAnimationFrame)\b/, f);
    assert.doesNotMatch(src, /from 'three'/, `${f} must run without three.js`);
  }
});

test('STATIC-6 beginner mode unlocks things at real guide steps, and never hides a tool for good', () => {
  const ids = new Set(STEPS.map((s) => s.id));
  const page = html.replace(/<!--[\s\S]*?-->/g, '');
  const from = [...page.matchAll(/data-from="([^"]+)"/g), ...app.matchAll(/\b(?:F|unlocked)\('([\w-]+)'/g)].map((m) => m[1]);
  assert.ok(from.length >= 10, 'the scan found the unlock points');
  for (const id of from) assert.ok(ids.has(id), `"${id}" is not a guide step`);
  const boxes = [...page.matchAll(/data-box="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual([...boxes].sort(), [...TOOLS].sort(), 'every tool sits in a box that beginner mode can reveal');
  assert.deepEqual([...new Set(STEPS.map((s) => s.tool).filter(Boolean))].sort(), [...TOOLS].sort(), 'and every tool is introduced by some step');
  assert.match(html, /<body class="beginner">/, 'the page starts simple, before any script runs');
});

test('STATIC-7 three.js is vendored, reached only through the import map, and only by the 3D view', () => {
  const map = JSON.parse(html.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]);
  assert.match(map.imports.three, /^\.\/vendor\/three\//, 'clone and run: no install step');
  const entry = read(map.imports.three.slice(2));
  assert.match(entry, /REVISION/, 'the mapped file is in the repo');
  // everything the entry imports sits beside it, and its licence travels with it
  const dir = map.imports.three.slice(2).replace(/[^/]+$/, '');
  const needs = new Set([...entry.matchAll(/from '\.\/([^']+)'/g)].map((m) => m[1]));
  assert.ok(needs.size >= 1);
  for (const f of needs) assert.ok(existsSync(new URL(`../${dir}${f}`, import.meta.url)), `${dir}${f} is vendored too`);
  assert.match(read(`${dir}LICENSE`), /MIT License/);
  const version = read(`${dir}README.md`).match(/Version \*\*0\.(\d+)\.\d+\*\*/);
  assert.ok(version && read(`${dir}three.core.js`).includes(`const REVISION = '${version[1]}'`), 'vendor/three/README.md names the version that is actually there');
  assert.equal(JSON.parse(read('package.json')).dependencies, undefined, 'nothing to npm install');
  for (const f of ['app.js', 'render.js', 'view2d.js']) assert.doesNotMatch(read(`src/${f}`), /from 'three'/, `${f} must work without three.js`);
  assert.match(app, /import\('\.\/view3d\.js'\)/, 'the 3D view is loaded on demand, so a missing three.js only costs the 3D view');
  // both views offer the same interface
  const v2 = read('src/view2d.js'), v3 = read('src/view3d.js');
  for (const m of ['resize', 'draw', 'point', 'screen', 'planeFor', 'mountAt', 'pxPerMm', 'pick', 'fit', 'clips', 'panStart', 'panMove', 'zoomAt', 'orbit', 'setTilt']) {
    for (const [name, src] of [['view2d.js', v2], ['view3d.js', v3]]) assert.match(src, new RegExp(`\\b${m}\\b\\s*[(:,]`), `${name} has ${m}`);
  }
});

test('STATIC-8 the page is tagged for translation, and its built-in English is the English of the language file', () => {
  const page = html.replace(/<!--[\s\S]*?-->/g, '');
  const texts = [...page.matchAll(/<(\w+)\b[^>]*\bdata-t="([^"]+)"[^>]*>([\s\S]*?)<\/\1>/g)];
  const titles = [...page.matchAll(/data-t-title="([^"]+)" title="([^"]*)"/g)];
  assert.ok(texts.length >= 25 && titles.length >= 10, 'the scan found the tagged texts');
  assert.equal(titles.length, (page.match(/data-t-title=/g) || []).length, 'every data-t-title sits right before its title');
  for (const [, , key, inner] of texts) assert.equal(inner, t(key), `the text of data-t="${key}"`);
  for (const [, key, title] of titles) assert.equal(title, t(key), `the title of data-t-title="${key}"`);
  // no visible text is left untagged: outside tags, only numbers and symbols remain
  const body = page.slice(page.indexOf('<body')).replace(/<script[\s\S]*?<\/script>/g, '');
  const tagged = body.replace(/<(\w+)\b[^>]*\bdata-t="[^"]+"[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  assert.deepEqual(tagged.match(/[A-Za-zÀ-ÿ]{3,}/g) || [], ['Mechanica', 'Pause', 'Sound', 'Front'], 'only the name and three buttons app.js writes itself');
  // one switch button per language, and app.js applies the tags
  assert.deepEqual([...page.matchAll(/data-lang="([^"]+)"/g)].map((m) => m[1]).sort(), [...LANGS].sort());
  assert.match(app, /\[data-t\]/);
  assert.match(app, /\[data-t-title\]/);
  assert.match(html, /<html lang="en">/, 'the built-in text is English');
});

test('STATIC-5 presets are well formed', () => {
  for (const [key, p] of Object.entries(PRESETS)) {
    assert.equal(typeof p.label, 'string', key);
    const w = p.build();
    assert.equal(w.version, 1, key);
    assert.notEqual(p.build(), w, `${key}: build() returns a fresh world each time`);
  }
});

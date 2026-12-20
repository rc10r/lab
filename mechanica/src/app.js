// Editor + game loop: palette, selection, dragging with mesh snapping, inspector, read-outs.
// Drawing and pointer geometry go through a view (view2d.js or view3d.js, same interface).
import * as S from './sim.js';
import { BRASS } from './render.js';
import { PRESETS, buildClock } from './presets.js';
import { STEPS, HELP, evaluate, track, next, moreHelp, textOf, newGuide, reached, toolsFor } from './guide.js';
import * as E from './edit.js';
import { createView2D } from './view2d.js';
import { t, num, numShort, setLang, getLang, pickLang, LANGS } from './i18n.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);
const TAU = Math.PI * 2;
const SAVE_KEY = 'mechanica.bench.v1', GUIDE_KEY = 'mechanica.guide.v1', PREFS_KEY = 'mechanica.prefs.v1';
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

const surface = $('#surface');
const ui = { world: null, c: null, sel: null, tool: null, ghost: null, layer: 0, peek: null, note: '', running: true, speed: 1, sound: true, drag: null, lastClick: null, marks: [], guide: newGuide() };

// ---------------------------------------------------------------- preferences: mode and view

function readJSON(key) {
  try { return JSON.parse(localStorage.getItem(key)); } catch { return null; /* storage unavailable or not JSON */ }
}
const stored = readJSON(PREFS_KEY) || {};
const prefs = {
  mode: stored.mode === 'expert' ? 'expert' : 'beginner',
  view: stored.view === '2d' ? '2d' : '3d',
  tilt: stored.tilt !== false,
  lang: setLang(pickLang(stored.lang, navigator.languages || [navigator.language])),
};
function savePrefs() {
  try { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); } catch { /* not persisted */ }
}
const beginner = () => prefs.mode === 'beginner';
const finished = () => ui.guide.shown >= STEPS.length;
/** Beginner mode only shows what the guide has introduced so far: is step `id`'s material on screen yet? */
const unlocked = (id) => !beginner() || finished() || reached(ui.guide, id);
const X = (html) => (beginner() ? '' : html); // expert only
const F = (id, html) => (unlocked(id) ? html : ''); // from a guide step on

function applyDisclosure() {
  document.body.classList.toggle('beginner', beginner());
  const tools = toolsFor(ui.guide), all = !beginner() || finished();
  $$('[data-box]').forEach((el) => el.classList.toggle('locked', !all && !tools.has(el.dataset.box)));
  $$('[data-from]').forEach((el) => el.classList.toggle('locked', !unlocked(el.dataset.from)));
  $$('#mode button').forEach((b) => b.classList.toggle('on', b.dataset.mode === prefs.mode));
  if (ui.tool && !all && !tools.has(ui.tool)) setTool(ui.tool);
  if (!unlocked('train')) setLayer(0); // no layer picker on screen yet: everything goes on the first layer
}
$('#mode').onclick = (ev) => {
  const b = ev.target.closest('[data-mode]');
  if (!b) return;
  prefs.mode = b.dataset.mode;
  if (beginner()) ui.guide.on = true; // the guide is the whole point of beginner mode
  savePrefs();
  renderInspector();
  updateGuide(true);
};

// ---------------------------------------------------------------- language

/**
 * Put the current language on the page: the static texts tagged in index.html, then everything
 * app.js writes itself. Safe to call at any time; nothing about the bench or the guide changes.
 */
function applyLang() {
  document.documentElement.lang = getLang();
  $$('[data-t]').forEach((el) => { el.innerHTML = t(el.dataset.t); });
  $$('[data-t-title]').forEach((el) => { el.title = t(el.dataset.tTitle); });
  $$('#lang button').forEach((b) => b.classList.toggle('on', b.dataset.lang === getLang()));
  setRunning(ui.running);
  syncSound();
  syncViewBar();
  renderLayers();
  renderPresets();
  $('#hint').textContent = '';
  if (ui.world) { renderInspector(); updateGuide(true); updateReadouts(); }
}
$('#lang').onclick = (ev) => {
  const b = ev.target.closest('[data-lang]');
  if (!b || !LANGS.includes(b.dataset.lang)) return;
  prefs.lang = setLang(b.dataset.lang);
  savePrefs();
  applyLang();
};

// ---------------------------------------------------------------- views

const views = { '2d': createView2D($('#bench')), '3d': null };
let view = views['2d'], sized = false;

function sizeViews() {
  const r = surface.getBoundingClientRect();
  if (!r.width || !r.height) return false;
  for (const v of Object.values(views)) v?.resize(r.width, r.height, window.devicePixelRatio || 1);
  return true;
}
function syncViewBar() {
  $$('#viewmode button').forEach((b) => b.classList.toggle('on', b.dataset.view === view.kind));
  const tilt = $('#btn-tilt');
  tilt.hidden = view.kind !== '3d';
  tilt.textContent = t(view.tilted ? 'view.front' : 'view.tilt');
}
function show(kind) {
  view = views[kind];
  $('#bench').hidden = kind !== '2d';
  $('#bench3d').hidden = $('#labels').hidden = kind !== '3d';
  ui.ghost = null;
  if (sizeViews() && ui.world) fit();
  syncViewBar();
}
/** Switch view. three.js loads on first use; if that or WebGL fails, the bench stays flat. */
async function setView(kind) {
  if (kind === '3d' && !views['3d']) {
    try {
      const { createView3D } = await import('./view3d.js');
      views['3d'] = createView3D($('#bench3d'), $('#labels'));
      if (!prefs.tilt) views['3d'].setTilt(false);
    } catch (err) {
      console.warn('3D view unavailable', err);
      ui.note = 'view.unavailable';
      kind = '2d';
    }
  }
  show(kind);
}
$('#viewmode').onclick = (ev) => {
  const b = ev.target.closest('[data-view]');
  if (!b) return;
  prefs.view = b.dataset.view;
  ui.note = '';
  savePrefs();
  setView(prefs.view);
};
$('#btn-tilt').onclick = () => {
  prefs.tilt = !view.tilted;
  view.setTilt(prefs.tilt);
  savePrefs();
  syncViewBar();
};
new ResizeObserver(() => {
  if (!sizeViews()) return;
  if (!sized && ui.world) fit();
  sized = true;
}).observe(surface);

function bounds() {
  const w = ui.world;
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const add = (x, y, r = 0) => { x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r); };
  for (const r of w.rotors) {
    add(r.x, r.y, 140); // leave working room around every arbor
    for (const p of r.parts) {
      add(r.x, r.y, p.type === 'hand' ? p.length : S.partRadius(p));
      if (p.type === 'drum') add(r.x + p.dir * p.radius, r.y + S.WEIGHT_TOP + p.drop + S.WEIGHT_H + 12, 60);
    }
  }
  for (const p of w.pendulums) { add(p.x, p.y, 20); add(p.x, p.y + p.length, 70); }
  for (const d of w.dials) add(d.x, d.y, d.radius);
  return { x0, y0, x1, y1 };
}
const fit = () => view.fit(bounds());
/** Zoom out if something tall (a weight's drop, a pendulum) reaches beyond the screen. */
function fitIfClipped() {
  const b = bounds();
  if (view.clips(b)) view.fit(b);
}

// ---------------------------------------------------------------- world lifecycle

function recompile() {
  ui.c = S.compile(ui.world);
  scheduleSave();
}
/** Swap the whole bench. `shown`/`done` position the guide; `keep` leaves the guide where it was. */
function setWorld(w, { shown, done, keep = false } = {}) {
  ui.world = w;
  ui.sel = null;
  recompile();
  if (!keep) {
    const g = ui.guide;
    g.done = done || [];
    g.help = HELP.none;
    const ev = evaluate(w, ui.c, g.done);
    g.shown = shown ?? (ev.first < 0 ? STEPS.length : ev.first);
  }
  renderInspector();
  fit();
  updateGuide(true);
}
const serialize = () => E.serialize(ui.world);
const undoStack = [];
let undoKey = null, undoT = 0;
/** Remember the bench before a change. Rapid changes to the same field (a slider) collapse into one. */
function pushUndo(key = null) {
  const now = performance.now();
  if (key && key === undoKey && now - undoT < 1500) { undoT = now; return; }
  undoStack.push({ world: serialize(), guide: JSON.stringify(ui.guide) });
  if (undoStack.length > 60) undoStack.shift();
  undoKey = key;
  undoT = now;
}
function undo() {
  const snap = undoStack.pop();
  if (!snap) return;
  undoKey = null;
  ui.guide = JSON.parse(snap.guide);
  setWorld(JSON.parse(snap.world), { keep: true });
}
function startOver() {
  pushUndo();
  ui.guide.on = true;
  setWorld(S.emptyWorld(), { shown: 0 });
}
function loadFinished() {
  pushUndo();
  setWorld(buildClock(), { shown: STEPS.length, done: STEPS.map(() => true) });
}
function setHands12() {
  pushUndo();
  E.setHands12(ui.world);
  scheduleSave();
}
let saveTimer = 0;
function scheduleSave() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(save, 400);
}
function save() {
  try {
    localStorage.setItem(SAVE_KEY, serialize());
    localStorage.setItem(GUIDE_KEY, JSON.stringify(ui.guide));
  } catch { /* storage unavailable: the bench just won't persist */ }
}
function load() {
  try { return E.parseWorld(localStorage.getItem(SAVE_KEY)); } catch { return null; /* storage unavailable */ }
}
function loadGuide() {
  const g = readJSON(GUIDE_KEY);
  if (!g || typeof g.shown !== 'number') return null;
  // older saves had a single "how-to shown" flag instead of help levels
  const help = typeof g.help === 'number' ? clamp(g.help, HELP.none, HELP.how) : g.how ? HELP.how : HELP.none;
  return { on: !!g.on, help, shown: g.shown, done: g.done || [] };
}

// ---------------------------------------------------------------- tools (placement and snapping rules live in edit.js)

function setTool(tool) {
  ui.tool = ui.tool === tool ? null : tool;
  ui.ghost = null;
  $$('.tool').forEach((b) => b.classList.toggle('on', b.dataset.tool === ui.tool));
  surface.classList.toggle('placing', !!ui.tool);
}
function setLayer(i) {
  ui.layer = clamp(i, 0, S.LAYERS - 1);
  $$('#opt-layer button').forEach((b) => b.classList.toggle('on', +b.dataset.layer === ui.layer));
}
/** What the palette currently says about the next part. */
const opts = () => ({ teeth: +$('#opt-teeth').value, layer: ui.layer, hand: $('#opt-hand').value, dial: $('#opt-dial').value });
/** The layer to bring out on the bench: the one under the cursor in the palette, or the one being built on. */
function focusLayer() {
  if (!unlocked('train')) return null;
  if (ui.peek != null) return ui.peek;
  return ui.tool === 'gear' || ui.tool === 'escape' ? ui.layer : null;
}
function updateGhost(ev) {
  const o = opts();
  // in 3D the cursor is a ray: on an arbor it means that arbor, elsewhere a point of the tool's own plane
  const on = ui.tool === 'pendulum' ? null : view.mountAt(ev, ui.world);
  const pt = on ? { x: on.x, y: on.y } : view.point(ev, view.planeFor(ui.tool, o, ui.world));
  ui.ghost = pt ? E.ghostFor(ui.world, ui.tool, pt, o, view.pxPerMm()) : null;
}
function place(ev) {
  updateGhost(ev);
  const g = ui.ghost, tool = ui.tool;
  if (!E.canPlace(g)) return; // a sleeve needs an arbor to ride on
  pushUndo();
  const sel = E.place(ui.world, g);
  setTool(null);
  recompile();
  select(sel);
  if (tool === 'drum' || tool === 'pendulum') fitIfClipped();
}

// ---------------------------------------------------------------- pointer interaction

function select(sel) {
  ui.sel = sel;
  renderInspector();
}
surface.addEventListener('contextmenu', (ev) => ev.preventDefault());
surface.addEventListener('pointerdown', (ev) => {
  if (ev.button > 2) return;
  ev.preventDefault();
  surface.setPointerCapture(ev.pointerId);
  ensureAudio();
  const sp = { x: ev.clientX, y: ev.clientY };
  const pan = () => { view.panStart(ev); ui.drag = { mode: 'pan', sp }; };
  // right-drag or Shift-drag turns the 3D view (and simply pans the flat one)
  if (ev.button === 2 || (ev.button === 0 && ev.shiftKey)) { if (view.kind === '3d') ui.drag = { mode: 'orbit', sp, last: sp }; else pan(); return; }
  if (ev.button === 1) { pan(); return; }
  if (ui.tool) { place(ev); return; }
  const hits = view.pick(ev, ui.world);
  let hit = hits[0];
  if (!hit) { select(null); pan(); return; }
  if (hit.kind === 'bob') {
    select({ kind: 'pend', obj: hit.obj });
    hit.obj.held = true;
    ui.drag = { mode: 'swing', obj: hit.obj, sp, z: hit.z };
    return;
  }
  // clicking the same spot again cycles through stacked parts
  if (ui.sel && ui.lastClick && Math.hypot(sp.x - ui.lastClick.x, sp.y - ui.lastClick.y) < 4 && hits.length > 1) {
    const i = hits.findIndex((h) => h.obj === ui.sel.obj);
    if (i >= 0) hit = hits[(i + 1) % hits.length];
  }
  select({ kind: hit.kind, obj: hit.obj });
  const pt = view.point(ev, hit.z) || hit.obj;
  ui.drag = { mode: 'move', kind: hit.kind, obj: hit.obj, sp, z: hit.z, off: { x: pt.x - hit.obj.x, y: pt.y - hit.obj.y }, moved: false };
});
surface.addEventListener('pointermove', (ev) => {
  const d = ui.drag;
  if (!d) {
    if (ui.tool) updateGhost(ev); else updateHover(ev);
    return;
  }
  if (d.mode === 'pan') view.panMove(ev);
  else if (d.mode === 'orbit') {
    view.orbit(ev.clientX - d.last.x, ev.clientY - d.last.y);
    d.last = { x: ev.clientX, y: ev.clientY };
    syncViewBar();
  } else if (d.mode === 'swing') {
    const p = d.obj, pt = view.point(ev, d.z);
    if (!pt) return;
    p.theta = clamp(Math.atan2(-(pt.x - p.x), pt.y - p.y), -0.21, 0.21);
    p.omega = 0;
  } else if (d.mode === 'move') {
    if (!d.moved) {
      if (Math.hypot(ev.clientX - d.sp.x, ev.clientY - d.sp.y) < 4) return;
      pushUndo();
      d.moved = true;
    }
    const pt = view.point(ev, d.z);
    if (!pt) return;
    E.dragTo(ui.world, d.kind, d.obj, { x: pt.x - d.off.x, y: pt.y - d.off.y }, view.pxPerMm());
    recompile();
  }
});
function endDrag(ev) {
  const d = ui.drag;
  if (!d) return;
  if (d.mode === 'swing') { d.obj.held = false; d.obj.omega = 0; d.obj.periods = []; }
  if (d.mode === 'orbit') { prefs.tilt = view.tilted; savePrefs(); }
  ui.lastClick = d.mode === 'move' && !d.moved ? d.sp : null;
  ui.drag = null;
  scheduleSave();
  if (ev.pointerId != null && surface.hasPointerCapture(ev.pointerId)) surface.releasePointerCapture(ev.pointerId);
}
surface.addEventListener('pointerup', endDrag);
surface.addEventListener('pointercancel', endDrag);
surface.addEventListener('pointerleave', () => { if (!ui.drag) { ui.ghost = null; $('#hint').textContent = ''; } });
surface.addEventListener('wheel', (ev) => {
  ev.preventDefault();
  view.zoomAt(ev, Math.exp(-ev.deltaY * 0.0015));
}, { passive: false });

function fmtSpeed(om) {
  if (!om || Math.abs(om) < 1e-9) return t('hover.still');
  const T = TAU / Math.abs(om), dir = om > 0 ? '↻' : '↺';
  if (T < 1) return `${t('hover.turnsPerS', { n: num(1 / T, 1) })} ${dir}`;
  const dur = T < 120 ? `${num(T, 1)} s` : T < 7200 ? `${num(T / 60, 1)} min` : `${num(T / 3600, 2)} h`;
  return `${t('hover.every', { dur })} ${dir}`;
}
function updateHover(ev) {
  const h = view.pick(ev, ui.world)[0];
  surface.classList.toggle('over', !!h);
  let txt = '';
  if (h?.kind === 'bob') txt = t('hover.bob');
  else if (h?.kind === 'pend') txt = t('hover.pivot');
  else if (h?.kind === 'dial') txt = t('hover.dial');
  else if (h?.kind === 'rotor') {
    const p = h.part, r = h.obj, layer = p && unlocked('train') ? ` · ${t('hover.layer', { n: p.layer + 1 })}` : '';
    const what = !p ? t(r.host ? 'hover.sleeve' : 'hover.arbor')
      : p.type === 'gear' ? `${t('hover.gear', { name: gearName(p), teeth: p.teeth })}${layer}`
      : p.type === 'escape' ? t('hover.escape', { teeth: p.teeth })
      : t('hover.drum', { mass: numShort(p.mass) });
    txt = `${what} · ${fmtSpeed(r._avg ?? r.omega)}`;
  }
  $('#hint').textContent = txt;
}

// ---------------------------------------------------------------- inspector

const insp = $('#inspector');
const findObj = (id) => {
  const w = ui.world;
  for (const r of w.rotors) { if (r.id === id) return r; for (const p of r.parts) if (p.id === id) return p; }
  return w.pendulums.find((p) => p.id === id) || w.dials.find((d) => d.id === id);
};
const field = (id, f, v, min, max, step = 1) => `<input type="number" data-bind="${id}:${f}" value="${v}" min="${min}" max="${max}" step="${step}">`;
const sel = (id, f, v, options) => `<select data-bind="${id}:${f}">${options.map(([val, lab]) => `<option value="${val}"${val === v ? ' selected' : ''}>${lab}</option>`).join('')}</select>`;
const row = (label, html) => `<div class="row"><span>${label}</span>${html}</div>`;
const layerOpts = () => Array.from({ length: S.LAYERS }, (_, i) => [i, i === 0 ? t('layer.back', { n: 1 }) : i === S.LAYERS - 1 ? t('layer.front', { n: i + 1 }) : `${i + 1}`]);
const gearName = (p) => t(p.teeth < 20 ? 'insp.pinion' : 'insp.wheel');
const turnsWay = (p) => t(p.dir > 0 ? 'insp.cw' : 'insp.ccw');
const handKinds = () => [['hour', t('palette.hour')], ['minute', t('palette.minute')], ['second', t('palette.second')]];
const idealPeriod = (p) => TAU * Math.sqrt(p.length / 1000 / S.G);

/** One card per part. Beginner mode leaves out the settings the guide has not talked about yet. */
function partCard(p) {
  const head = (title) => `<header>${title}<button data-act="rm:${p.id}" title="${t('insp.remove')}">×</button></header>`;
  if (p.type === 'gear') return `<div class="card">${head(gearName(p))}
    ${row(t('insp.teeth'), field(p.id, 'teeth', p.teeth, 6, 144))}${F('train', row(t('insp.layer'), sel(p.id, 'layer', p.layer, layerOpts())))}
    ${X(`<p class="calc">${t('insp.pitch', { r: numShort(S.pitchR(p.teeth)) })}</p>`)}</div>`;
  if (p.type === 'escape') return `<div class="card">${head(t('insp.escape'))}
    ${F('seconds', row(t('insp.teeth'), field(p.id, 'teeth', p.teeth, 12, 60)))}${X(row(t('insp.layer'), sel(p.id, 'layer', p.layer, layerOpts())))}
    ${row(t('insp.turns'), `<button data-act="flip:${p.id}" title="${t('insp.flipEscape')}">${turnsWay(p)}</button>`)}
    ${X(`<p class="calc">${t('insp.pivotAt', { d: num(S.escGeom(p.teeth).D, 1) })}</p>`)}</div>`;
  if (p.type === 'drum') return `<div class="card">${head(t('insp.drum'))}
    ${row(t('insp.weight'), field(p.id, 'mass', p.mass, 0, 20, 0.1))}
    <input type="range" data-bind="${p.id}:mass" min="0" max="12" step="0.1" value="${p.mass}">
    ${X(row(t('insp.drumRadius'), field(p.id, 'radius', p.radius, 8, 60)) + row(t('insp.drop'), field(p.id, 'drop', p.drop, 50, 3000, 10)))}
    ${F('seconds', row(t('insp.pulls'), `<button data-act="flip:${p.id}" title="${t('insp.flipDrum')}">${turnsWay(p)}</button>`))}
    ${X(`<p class="calc">${t('insp.torque', { t: num((p.mass * S.G * p.radius) / 1000, 2) })}</p>`)}
    ${F('swing', `<div class="btns"><button data-act="wind">${t('top.wind')}</button></div>`)}</div>`;
  return `<div class="card">${head(t('insp.hand'))}
    ${row(t('insp.kind'), sel(p.id, 'style', p.style, handKinds()))}
    ${X(row(t('insp.length'), field(p.id, 'length', p.length, 10, 400)))}
    ${F('dial', `<div class="btns"><button data-act="set12" title="${t('insp.set12Title')}">${t('insp.set12')}</button></div>`)}</div>`;
}

function renderInspector() {
  const s = ui.sel, w = ui.world;
  if (!s) {
    insp.innerHTML = w?.rotors.length ? `<p class="empty">${t('insp.empty')}</p>` : '';
    return;
  }
  const o = s.obj;
  let h = '';
  if (s.kind === 'rotor') {
    const sleeve = w.rotors.find((r) => r.host === o.id);
    h += `<h2>${t(o.host ? 'insp.sleeveHead' : 'insp.arbor')}</h2>`;
    h += o.parts.map(partCard).join('') || `<p class="empty">${t('insp.nothing')}</p>`;
    h += X(`<h3>${t(o.host ? 'insp.mountOnSleeve' : 'insp.mountOnArbor')}</h3><div class="btns">
      <button data-act="add:gear">${t('insp.addGear')}</button><button data-act="add:hand">${t('insp.addHand')}</button>
      <button data-act="add:escape">${t('insp.addEscape')}</button><button data-act="add:drum">${t('insp.addDrum')}</button></div>`);
    h += '<div class="btns">';
    if (o.host) h += `<button data-act="sel-host">${t('insp.selHost')}</button>`;
    else if (sleeve) h += `<button data-act="sel-sleeve">${t('insp.selSleeve')}</button>`;
    else h += X(`<button data-act="add-sleeve">${t('insp.addSleeve')}</button>`);
    h += `<button class="danger" data-act="del">${t(o.host ? 'insp.delSleeve' : 'insp.delArbor')}</button></div>`;
  } else if (s.kind === 'pend') {
    h += `<h2>${t('insp.pendulum')}</h2><div class="card">
      ${F('seconds', `${row(t('insp.length'), field(o.id, 'length', o.length, 100, 2000, 0.1))}
      <input type="range" data-bind="${o.id}:length" min="200" max="1400" step="0.1" value="${o.length}">`)}
      ${X(row(t('insp.bobMass'), field(o.id, 'bobMass', o.bobMass, 0.05, 20, 0.05)))}
      ${F('seconds', `<p class="calc">${t('insp.idealPeriod')} <b data-calc="period">${num(idealPeriod(o), 4)} s</b><br>${t('insp.idealNote')}</p>`)}
      <div class="btns"><button data-act="push">${t('insp.push')}</button><button class="danger" data-act="del">${t('insp.del')}</button></div></div>`;
  } else {
    h += `<h2>${t('insp.dial')}</h2><div class="card">
      ${X(row(t('insp.kind'), sel(o.id, 'style', o.style, [['hours', t('palette.hours')], ['seconds', t('palette.seconds')]])) + row(t('insp.radius'), field(o.id, 'radius', o.radius, 20, 500)))}
      <div class="btns"><button class="danger" data-act="del">${t('insp.del')}</button></div></div>`;
  }
  insp.innerHTML = h;
}

function applyField(el) {
  const [id, f] = el.dataset.bind.split(':');
  const o = findObj(+id);
  if (!o) return;
  let v = el.value;
  if (el.tagName !== 'SELECT' || /^-?\d+$/.test(v)) {
    v = +v;
    if (!Number.isFinite(v)) return;
    if (el.min !== '' && el.type === 'number') v = clamp(v, +el.min, +el.max);
    if (f === 'teeth') v = Math.round(v);
  }
  pushUndo(el.dataset.bind);
  o[f] = v;
  if (f === 'style' && o.type === 'hand') o.length = S.mkHand({ nextId: 0 }, v).length;
  if (f === 'length' && o.periods) o.periods = [];
  recompile();
  for (const other of insp.querySelectorAll(`[data-bind="${el.dataset.bind}"]`)) if (other !== el) other.value = v;
  const calc = insp.querySelector('[data-calc="period"]');
  if (calc && ui.sel?.kind === 'pend') calc.textContent = `${num(idealPeriod(ui.sel.obj), 4)} s`;
}
insp.addEventListener('input', (ev) => { if (ev.target.type === 'range') applyField(ev.target); });
insp.addEventListener('change', (ev) => { if (ev.target.dataset.bind) { applyField(ev.target); renderInspector(); } });
insp.addEventListener('click', (ev) => {
  const act = ev.target.closest('[data-act]')?.dataset.act;
  if (act) doAction(act);
});

function doAction(act) {
  const [name, arg] = act.split(':'), w = ui.world, s = ui.sel;
  if (name === 'wind') return windUp();
  if (name === 'set12') return setHands12();
  if (!s) return;
  if (!name.startsWith('sel')) pushUndo();
  const o = s.obj;
  if (name === 'rm') o.parts = o.parts.filter((p) => p.id !== +arg);
  else if (name === 'flip') { const p = findObj(+arg); p.dir = -p.dir; }
  else if (name === 'add') { o.parts.push(E.makePart(arg, w, opts())); if (arg === 'escape') E.stopTrains(w); }
  else if (name === 'add-sleeve') return (S.addRotor(w, o.x, o.y, [], o.id), recompile(), select({ kind: 'rotor', obj: w.rotors.at(-1) }));
  else if (name === 'sel-host') return select({ kind: 'rotor', obj: w.rotors.find((r) => r.id === o.host) });
  else if (name === 'sel-sleeve') return select({ kind: 'rotor', obj: w.rotors.find((r) => r.host === o.id) });
  else if (name === 'push') { o.theta = 0.07; o.omega = 0; o.periods = []; }
  else if (name === 'del') {
    E.remove(w, s.kind, o);
    ui.sel = null;
  }
  recompile();
  renderInspector();
}
function windUp() {
  E.windUp(ui.world);
  scheduleSave();
}

// ---------------------------------------------------------------- top bar, palette, keys

function setRunning(on) {
  ui.running = on;
  $('#btn-play').textContent = t(on ? 'top.pause' : 'top.play');
  $('#btn-play').classList.toggle('on', !on);
}
$('#btn-play').onclick = () => setRunning(!ui.running);
$('#speeds').onclick = (ev) => {
  const b = ev.target.closest('[data-speed]');
  if (!b) return;
  ui.speed = +b.dataset.speed;
  $$('#speeds button').forEach((x) => x.classList.toggle('on', x === b));
};
$('#btn-wind').onclick = windUp;
$('#btn-undo').onclick = undo;
const syncSound = () => { $('#btn-sound').textContent = t(ui.sound ? 'top.soundOn' : 'top.soundOff'); };
$('#btn-sound').onclick = () => { ui.sound = !ui.sound; syncSound(); ensureAudio(); };
$('#btn-fit').onclick = fit;
$('#palette').addEventListener('click', (ev) => { const b = ev.target.closest('.tool'); if (b) setTool(b.dataset.tool); });

// layers: one swatch per layer, in the colour its wheels are drawn in; pointing at one brings it out on the bench
const layerEl = $('#opt-layer');
function renderLayers() {
  layerEl.innerHTML = layerOpts().map(([i, label]) => `<button data-layer="${i}" style="--sw:${BRASS[i]}" title="${t('layer.n', { n: label })}">${i + 1}</button>`).join('');
  setLayer(ui.layer);
}
layerEl.onclick = (ev) => { const b = ev.target.closest('[data-layer]'); if (b) setLayer(+b.dataset.layer); };
layerEl.onpointerover = (ev) => { const b = ev.target.closest('[data-layer]'); ui.peek = b ? +b.dataset.layer : null; };
layerEl.onpointerleave = () => { ui.peek = null; };

const presetSel = $('#preset');
function renderPresets() {
  presetSel.innerHTML = `<option value="">${t('top.presetPick')}</option>` + Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${p.label}</option>`).join('');
}
presetSel.onchange = () => {
  const key = presetSel.value, p = PRESETS[key];
  presetSel.value = '';
  if (!p) return;
  if (key === 'clock') return loadFinished();
  pushUndo();
  ui.guide.on = p.guide;
  setWorld(p.build(), { shown: 0 });
};

window.addEventListener('keydown', (ev) => {
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement?.tagName)) return;
  if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'z') { ev.preventDefault(); undo(); return; }
  if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
  if (ev.key === ' ') { ev.preventDefault(); setRunning(!ui.running); }
  else if (ev.key === 'Escape') { if (ui.tool) setTool(ui.tool); else select(null); }
  else if ((ev.key === 'Delete' || ev.key === 'Backspace') && ui.sel) doAction('del');
  else if (ev.key.toLowerCase() === 'w') windUp();
  else if (ev.key.toLowerCase() === 'f' && ui.sel?.kind === 'rotor') {
    const p = ui.sel.obj.parts.find((q) => q.type === 'drum' || q.type === 'escape');
    if (p) doAction(`flip:${p.id}`);
  }
});

// ---------------------------------------------------------------- sound

let actx = null, noise = null, lastTick = 0;
function ensureAudio() {
  if (!ui.sound || actx) return;
  try {
    actx = new AudioContext();
    noise = actx.createBuffer(1, actx.sampleRate * 0.05, actx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length) ** 2;
  } catch { actx = null; }
}
function tick(parity, v) {
  if (!ui.sound || !actx || actx.state !== 'running' || performance.now() - lastTick < 60) return;
  lastTick = performance.now();
  const src = actx.createBufferSource(), bp = actx.createBiquadFilter(), g = actx.createGain();
  src.buffer = noise;
  bp.type = 'bandpass'; bp.frequency.value = parity ? 1700 : 2300; bp.Q.value = 2.5;
  g.gain.value = clamp(v * 0.35, 0.08, 0.6);
  src.connect(bp).connect(g).connect(actx.destination);
  src.start();
}

// ---------------------------------------------------------------- status + read-outs

function statusMessages() {
  const c = ui.c, w = ui.world, bad = [], out = [];
  if (c.collisions.length) bad.push(['bad', t(unlocked('train') ? 'status.jamLayer' : 'status.jamPlain')]);
  else if (c.groups.some((g) => g.jammed === 'ratio')) bad.push(['bad', t('status.jamRatio')]);
  for (const e of c.escs) {
    const p = e.pend;
    if (e.backward) bad.push(['bad', t('status.backward')]);
    else if (!p.held && Math.abs(p.theta) < 0.012 && Math.abs(p.omega) < 0.02) out.push(['', t('status.atRest')]);
  }
  const note = ui.note ? [['', t(ui.note)]] : []; // a text key, so it follows the language
  // while the guide is talking, it does the explaining: only real trouble shows up here
  if (ui.guide.on && !finished()) return [...bad, ...note];
  const hasFreeEsc = w.rotors.some((r) => r.parts.some((p) => p.type === 'escape' && !c.escs.some((e) => e.part === p)));
  if (hasFreeEsc) out.push(['', t('status.freeEscape')]);
  else if (c.groups.some((g) => !g.jammed && !g.escs.length && Math.abs(g.qd) > 1e-6 && g.drums.some((d) => !S.onFloor(d.part)))) {
    out.push(['', t('status.runaway')]);
  }
  if (c.groups.some((g) => g.drums.some((d) => S.onFloor(d.part)))) out.push(['', t('status.onFloor')]);
  return [...bad, ...out, ...note];
}
const pad = (n) => String(n).padStart(2, '0');
function fmtTime(sec) {
  const d = Math.floor(sec / 86400), s = Math.floor(sec % 86400);
  return `${d ? `${d}${t('fmt.dayShort')} ` : ''}${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
}
let lastStatus = '';
function updateReadouts() {
  const w = ui.world, st = S.clockStats(ui.c), shown = S.readClock(w);
  $('#ro-time').textContent = fmtTime(w.time);
  $('#ro-clock').textContent = shown ? `${shown.hour == null ? '–' : shown.hour || 12}:${shown.min == null ? '––' : pad(shown.min)}${shown.sec == null ? '' : `:${pad(shown.sec)}`}` : '–';
  $('#ro-period').textContent = st?.period ? `${num(st.period, 4)} s` : '–';
  $('#ro-amp').textContent = st ? `±${num((st.amp * 180) / Math.PI, 2)}°` : '–';
  const rate = $('#ro-rate');
  if (st?.rate != null) {
    rate.textContent = t('fmt.perDay', { n: `${st.rate > 0 ? '+' : ''}${num(st.rate, 1)}` });
    rate.className = Math.abs(st.rate) < 2 ? 'good' : st.rate > 0 ? 'fast' : 'slow';
    rate.title = t(Math.abs(st.rate) < 2 ? 'top.rateGood' : st.rate > 0 ? 'top.rateFast' : 'top.rateSlow');
  } else { rate.textContent = '–'; rate.className = ''; }
  const html = statusMessages().map(([cls, m]) => `<div class="${cls}">${m}</div>`).join('');
  if (html !== lastStatus) { $('#status').innerHTML = html; lastStatus = html; }
}

// ---------------------------------------------------------------- guided build

const guideEl = $('#guide');
const HAND_FOR = { seconds: 'second', minutes: 'minute', hours: 'hour' }; // the hand each step is about
let guideSig = '', guideStep = -1;
/**
 * The panel reads top to bottom as: why this step exists, what to reach, how it is going. Help is
 * asked for one level at a time - a hint, then the recipe, then having it done.
 */
function guideHTML(g, step, done, a, why) {
  const n = STEPS.length, fin = g.shown >= n;
  const dots = STEPS.map((s, i) => `<i class="${g.done[i] ? 'done' : ''}${i === g.shown ? ' cur' : ''}" title="${i + 1}. ${s.title}"></i>`).join('');
  let h = `<div class="ghead"><h2>${t('panel.head')}</h2>${X(`<button data-g="toggle">${t(g.on ? 'panel.hideHints' : 'panel.showHints')}</button>`)}</div><div class="dots">${dots}</div>`;
  if (fin) {
    h += `<h4>${t('panel.doneHead')}</h4>`;
    if (g.on) h += `<p class="insight">${t('panel.doneText')}</p>
      <p>${t('panel.doneNext')}${beginner() ? ` ${t('panel.doneExpert')}` : ''}</p>
      <div class="btns"><button data-g="set12">${t('insp.set12')}</button></div>`;
  } else {
    h += `<div class="gstep">${t('panel.stepOf', { i: g.shown + 1, n })}</div><h4>${done ? '✓ ' : ''}${step.title}</h4>`;
    if (g.on && done) h += `<p class="insight"><b>${t('panel.whatHappened')}</b> ${textOf(step, 'insight', a)}</p>
      <div class="btns"><button class="on" data-g="next">${t(g.shown === n - 1 ? 'panel.finish' : 'panel.next')}</button></div>`;
    else if (g.on) {
      h += `<p class="why"><span class="lead">${t('panel.why')}</span>${why}</p>
        <p class="goal"><span class="lead">${t('panel.goal')}</span>${textOf(step, 'goal', a)}</p><p class="progress" id="g-progress"></p>`;
      if (g.help >= HELP.hint) h += `<p class="hint"><span class="lead">${t('panel.hint')}</span>${textOf(step, 'hint', a)}</p>`;
      if (g.help >= HELP.how) h += `<p class="how"><span class="lead">${t('panel.how')}</span>${textOf(step, 'how', a)}</p>`;
      h += `<div class="btns">${g.help < HELP.how
        ? `<button data-g="help">${t(g.help < HELP.hint ? 'panel.giveHint' : 'panel.showHow')}</button>`
        : `<button data-g="auto" title="${t('panel.doItTitle')}">${t('panel.doIt')}</button>`}</div>`;
    }
  }
  if (g.on) h += `<div class="gfoot"><button data-g="restart">${t('panel.startOver')}</button>${fin ? '' : `<button data-g="finish">${t('panel.loadFinished')}</button>`}</div>`;
  return h;
}
/** Re-check the bench against the guide; cheap enough to run several times a second. */
function updateGuide(force = false) {
  const g = ui.guide;
  const ev = evaluate(ui.world, ui.c, g.done);
  track(g, ev); // something earlier came undone: go back to it
  const step = STEPS[g.shown], done = step ? g.done[g.shown] : true;
  const active = g.on && !!step && !done;
  ui.marks = active && g.help >= HELP.how && step.marks ? step.marks(ev.a) : [];
  const hintTool = active ? step.tool : null;
  $$('.tool').forEach((b) => b.classList.toggle('hint', b.dataset.tool === hintTool && ui.tool !== hintTool));
  const why = active ? textOf(step, 'why', ev.a) : ''; // may quote the bench, so it is part of what is on screen
  const sig = JSON.stringify([g.on, g.help, g.shown, g.done, prefs.mode, why]);
  if (force || sig !== guideSig) {
    const moved = guideSig && JSON.parse(guideSig)[2] !== g.shown;
    guideSig = sig;
    guideEl.innerHTML = guideHTML(g, step, done, ev.a, why);
    applyDisclosure();
    if (moved) renderInspector(); // a new step may unlock settings of the selected part
    scheduleSave();
  }
  if (g.shown !== guideStep) {
    guideStep = g.shown;
    if (step && HAND_FOR[step.id]) $('#opt-hand').value = HAND_FOR[step.id];
  }
  const pr = guideEl.querySelector('#g-progress');
  if (pr) {
    const txt = active && step.progress ? step.progress(ev.a) : '';
    if (pr.textContent !== txt) pr.textContent = txt;
  }
}
guideEl.addEventListener('click', (ev) => {
  const act = ev.target.closest('[data-g]')?.dataset.g, g = ui.guide;
  if (!act) return;
  if (act === 'restart') return startOver();
  if (act === 'finish') return loadFinished();
  if (act === 'auto') { const i = g.shown; pushUndo(); return setWorld(buildClock(i + 1), { shown: i }); }
  if (act === 'toggle') { g.on = !g.on; renderInspector(); }
  else if (act === 'help') moreHelp(g);
  else if (act === 'next') next(g);
  else if (act === 'set12') setHands12();
  updateGuide(true);
});

// ---------------------------------------------------------------- main loop

let last = performance.now(), acc = 0, lastRead = 0, snapT = 0;
function frame(now) {
  const dtReal = Math.min(0.25, (now - last) / 1000);
  last = now;
  const c = ui.c, w = ui.world;
  if (ui.running) {
    acc += (dtReal * ui.speed) / S.DT;
    let n = Math.floor(acc), done = 0;
    acc -= n;
    const t0 = performance.now();
    while (done < n) {
      const m = Math.min(1000, n - done);
      S.step(c, m);
      done += m;
      if (performance.now() - t0 > 18) { acc = 0; break; } // can't keep up: run as fast as we can
    }
    S.sync(c);
    // guided build: until there is an escapement, rewind a fallen weight so the bench stays alive
    if (ui.guide.on && !c.escs.length) for (const r of w.rotors) for (const p of r.parts) {
      if (p.type !== 'drum') continue;
      if (p.cordOut < p.drop) p._floor = null;
      else if ((p._floor ??= now) && now - p._floor > 1300) { p.cordOut = 0; p._floor = null; }
    }
    for (const ev of c.events) if (ui.speed <= 2) tick(ev.parity, ev.v);
    c.events.length = 0;
    if (w.time - snapT >= 4 || w.time < snapT) {
      // average speeds over a few seconds: an escapement-driven train moves in jumps
      for (const r of w.rotors) { if (r._sa != null) r._avg = (r.angle - r._sa) / (w.time - snapT); r._sa = r.angle; }
      snapT = w.time;
    }
  }
  const scene = { world: w, c, sel: ui.sel, ghost: ui.ghost, marks: ui.marks, now, layer: focusLayer() };
  try { view.draw(scene); } catch (err) {
    if (view.kind !== '3d') throw err;
    console.error('3D view failed', err);
    ui.note = 'view.failed';
    show('2d');
  }
  if (now - lastRead > 150) { lastRead = now; updateReadouts(); updateGuide(); }
  requestAnimationFrame(frame);
}

// First visit: an empty bench with the guide on. Otherwise pick up where the player left off.
const savedWorld = load(), savedGuide = savedWorld && loadGuide();
if (savedGuide) ui.guide = savedGuide;
if (beginner()) ui.guide.on = true;
setWorld(savedWorld || S.emptyWorld(), { keep: !!savedGuide });
applyLang();
setView(prefs.view);
requestAnimationFrame(frame);
window.__mechanica = { ui, views, prefs, S, STEPS, get view() { return view; } }; // handy for poking at the bench from the console

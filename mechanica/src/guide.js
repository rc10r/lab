// Guided build: a chain of goals that are checked against what is actually on the bench.
// Nothing here looks at clicks or tools — a step is done when the mechanism does the job,
// however the player got there. DOM-free, so the progression is testable in Node.
// The words are in lang/<code>.js; this file decides which ones, and with which numbers.
import { G, escGeom, clockStats, onFloor, HAND_PERIOD } from './sim.js';
import { t, num, numShort } from './i18n.js';

const TAU = Math.PI * 2;
const near = (x, t) => Math.abs(x / t - 1) < 0.02;
// units (s, min, h) read the same in every language we have; decimals and "days" do not
const fmtDur = (s) => (s < 120 ? `${num(s, 1)} s` : s < 7200 ? `${num(s / 60, 1)} min` : `${num(s / 3600, 2)} h`);
const fmtX = (x) => `×${x < 10 ? num(x, 1) : Math.round(x)}`;
const fmtLast = (h) => (h < 1 ? `${Math.max(1, Math.round(h * 60))} min` : h < 48 ? `${num(h, 1)} h` : t('fmt.days', { n: num(h / 24, 1) }));

/** Work out what the bench currently does: speeds relative to the drum, who the escapement drives, ... */
export function analyse(world, c) {
  const R = c.rotors;
  const di = R.findIndex((r) => r.parts.some((p) => p.type === 'drum'));
  const a = {
    world, c, R, di, drum: null, maxSpeed: 0, fastest: -1, trainSize: 0, escRotor: -1, esc: null,
    inTrain: () => false, speed: () => 0, period: () => null, cw: () => false, lastHours: () => 0,
    hand: (style) => {
      const has = (r) => r.parts.some((p) => p.type === 'hand' && p.style === style);
      const i = R.findIndex((r, j) => a.inTrain(j) && has(r));
      return i >= 0 ? i : R.findIndex(has);
    },
  };
  if (di < 0) return a;
  a.drum = R[di].parts.find((p) => p.type === 'drum');
  a.inTrain = (i) => c.groupOf[i] === c.groupOf[di];
  a.speed = (i) => (a.inTrain(i) ? Math.abs(c.k[i] / c.k[di]) : 0);
  // How long the weight takes to reach the floor if an arbor `ratio` times faster than the drum
  // is let through one turn per minute (what a seconds pendulum and a 30-tooth wheel do).
  a.lastHours = (ratio) => ((a.drum.drop / (TAU * a.drum.radius)) * ratio) / 60;
  R.forEach((r, i) => {
    const s = a.speed(i);
    if (a.inTrain(i)) a.trainSize++;
    if (s > a.maxSpeed) { a.maxSpeed = s; a.fastest = i; }
    if (a.inTrain(i) && r.parts.some((p) => p.type === 'escape') && (a.escRotor < 0 || s > a.speed(a.escRotor))) a.escRotor = i;
  });
  a.esc = c.escs.find((e) => e.rotor === R[a.escRotor]) || null;
  if (a.esc) {
    const e = a.esc, ei = a.escRotor;
    // one tooth passes per swing, so one wheel turn takes (ideal period x teeth)
    const turn = TAU * Math.sqrt(e.pend.length / 1000 / G) * e.part.teeth;
    a.period = (i) => (a.inTrain(i) ? turn * Math.abs(c.k[ei] / c.k[i]) : null);
    a.cw = (i) => (e.part.dir * c.k[i]) / c.k[ei] > 0;
  }
  return a;
}

function handState(a, style) {
  const i = a.hand(style);
  if (i < 0) return { i, ok: false, why: 'none' };
  const T = a.period(i);
  if (T == null) return { i, ok: false, why: 'loose' };
  if (!near(T, HAND_PERIOD[style])) return { i, ok: false, why: 'speed', T };
  if (!a.cw(i)) return { i, ok: false, why: 'ccw', T };
  return { i, ok: true, T };
}
function closest(a, target) {
  let best = null;
  a.R.forEach((r, i) => {
    const T = a.period(i);
    if (T == null) return;
    const e = Math.abs(Math.log(T / target));
    if (!best || e < best.e) best = { i, T, e };
  });
  return best;
}
function handHint(a, style) {
  if (!a.esc) return t('guide.hand.noEscapement');
  const h = handState(a, style), target = fmtDur(HAND_PERIOD[style]);
  if (h.why === 'none') {
    const cl = closest(a, HAND_PERIOD[style]);
    return t(near(cl.T, HAND_PERIOD[style]) ? 'guide.hand.candidate' : 'guide.hand.noCandidate', { dur: fmtDur(cl.T), target });
  }
  if (h.why === 'loose') return t('guide.hand.loose');
  if (h.why === 'speed') return t('guide.hand.speed', { dur: fmtDur(h.T), target });
  if (h.why === 'ccw') return t(style === 'hour' ? 'guide.hand.ccwHour' : 'guide.hand.ccw');
  return '';
}
const coaxial = (a, i, j) => i >= 0 && j >= 0 && Math.hypot(a.R[i].x - a.R[j].x, a.R[i].y - a.R[j].y) < 0.5;
const mark = (r, label, rad = 16) => ({ x: r.x, y: r.y, r: rad, label });
const bobMark = (p, label) => ({ x: p.x - p.length * Math.sin(p.theta), y: p.y + p.length * Math.cos(p.theta), r: 52, label, back: true });
const running = (a) => {
  const e = a.esc;
  if (!e || e.backward || e.g.jammed || e.pend.held) return false;
  if (!e.g.drums.some((d) => !onFloor(d.part))) return false; // nothing left to pay for the swing
  const p = e.pend, w0 = Math.sqrt(p._gl || 1);
  return Math.hypot(p.theta, p.omega / w0) > 1.15 * e.geom.c; // enough swing to unlock the pallets
};

/**
 * What the player reads, in the order they need it (the texts are in lang/<code>.js, under
 * guide.<step id>):
 *   why     - the problem this step solves. Always shown: no step asks for something unexplained.
 *   goal    - the outcome to reach, with any numeric target. Says what, never how.
 *   hint    - a nudge: the idea, not the recipe.
 *   how     - the recipe. Must work when followed literally.
 *   insight - what just happened, shown once the step is done.
 * A step that quotes the player's own numbers defines that field here, as a function of the
 * analysed bench; every other field is read from the current language (see TEXT_FIELDS below).
 * check(a) returns true / false, or null when it cannot tell yet (the caller keeps the last answer).
 * `tool` is the palette entry the step introduces; `marks` are pointers drawn in how-to mode.
 */
export const STEPS = [
  {
    id: 'power', tool: 'drum',
    check: (a) => a.di >= 0,
  },
  {
    id: 'stage1', tool: 'gear',
    insight: (a) => {
      const x = a.maxSpeed;
      return t('guide.stage1.insight', { n: numShort(x < 10 ? +x.toFixed(1) : Math.round(x)) });
    },
    // any real speed gain will do: the size of the gain is the next step's business
    check: (a) => a.maxSpeed > 1.001,
    progress: (a) => {
      if (a.di < 0) return '';
      const onDrum = a.R[a.di].parts.filter((p) => p.type === 'gear');
      if (!onDrum.length) return t('guide.stage1.noGear');
      if (a.trainSize > 1) return t('guide.stage1.notFaster');
      const others = a.R.flatMap((r, i) => (i === a.di ? [] : r.parts.filter((p) => p.type === 'gear')));
      if (others.length && !others.some((p) => onDrum.some((q) => q.layer === p.layer))) return t('guide.stage1.otherLayer');
      return t('guide.stage1.meshNow');
    },
    marks: (a) => (a.di < 0 ? [] : a.R[a.di].parts.some((p) => p.type === 'gear') ? [] : [mark(a.R[a.di], t('guide.stage1.mark'))]),
  },
  {
    id: 'train', tool: 'gear',
    why: (a) => t('guide.train.why', { x: fmtX(a.maxSpeed), last: fmtLast(a.lastHours(a.maxSpeed)) }),
    insight: (a) => t('guide.train.insight', { n: fmtX(a.maxSpeed).slice(1), last: fmtLast(a.lastHours(a.maxSpeed)) }),
    check: (a) => a.maxSpeed >= 300,
    progress: (a) => t('guide.train.progress', { x: fmtX(a.maxSpeed), last: fmtLast(a.lastHours(a.maxSpeed)) }),
    marks: (a) => (a.fastest >= 0 ? [mark(a.R[a.fastest], t('guide.train.mark', { x: fmtX(a.maxSpeed) }))] : []),
  },
  {
    id: 'escwheel', tool: 'escape',
    check: (a) => a.escRotor >= 0 && a.speed(a.escRotor) >= 0.999 * a.maxSpeed,
    progress: (a) => (a.escRotor >= 0 ? t('guide.escwheel.progress', { x: fmtX(a.speed(a.escRotor)), max: fmtX(a.maxSpeed) }) : ''),
    marks: (a) => (a.fastest >= 0 ? [mark(a.R[a.fastest], t('guide.escwheel.mark'))] : []),
  },
  {
    id: 'anchor', tool: 'pendulum',
    check: (a) => !!a.esc && !a.esc.backward,
    progress: (a) => (a.esc?.backward ? t('guide.anchor.backward') : ''),
    marks: (a) => (a.escRotor >= 0 ? [{ x: a.R[a.escRotor].x, y: a.R[a.escRotor].y - escGeom(a.R[a.escRotor].parts.find((p) => p.type === 'escape').teeth).D, r: 9, label: t('guide.anchor.mark') }] : []),
  },
  {
    id: 'swing', tool: null,
    check: (a) => running(a),
    progress: (a) => (a.esc && !a.esc.g.drums.some((d) => !onFloor(d.part)) ? t('guide.swing.onFloor') : ''),
    marks: (a) => (a.esc ? [bobMark(a.esc.pend, t('guide.swing.mark'))] : []),
  },
  {
    id: 'seconds', tool: 'hand',
    check: (a) => handState(a, 'second').ok,
    progress: (a) => handHint(a, 'second'),
    marks: (a) => { const c = a.esc && closest(a, 60); return c ? [mark(a.R[c.i], t('guide.hand.markTurn', { dur: fmtDur(c.T) }))] : []; },
  },
  {
    id: 'minutes', tool: 'hand',
    check: (a) => handState(a, 'minute').ok,
    progress: (a) => handHint(a, 'minute'),
    marks: (a) => { const c = a.esc && closest(a, 3600); return c ? [mark(a.R[c.i], t('guide.hand.markTurn', { dur: fmtDur(c.T) }))] : []; },
  },
  {
    id: 'hours', tool: 'sleeve',
    check: (a) => { const h = handState(a, 'hour'); return h.ok && coaxial(a, h.i, a.hand('minute')); },
    progress: (a) => {
      const h = handState(a, 'hour');
      if (h.ok) return t('guide.hours.needSleeve');
      // the drum often turns once in 12 h too, but it is off-centre and turns the other way: not a candidate
      if (h.why === 'none') return t('guide.hours.none');
      return handHint(a, 'hour');
    },
    marks: (a) => { const m = a.hand('minute'); return m >= 0 ? [mark(a.R[m], t('guide.hours.mark'))] : []; },
  },
  {
    id: 'dial', tool: 'dial',
    check: (a) => { const m = a.hand('minute'); return m >= 0 && a.world.dials.some((d) => d.style === 'hours' && Math.hypot(d.x - a.R[m].x, d.y - a.R[m].y) < 1); },
    marks: (a) => { const m = a.hand('minute'); return m >= 0 ? [mark(a.R[m], t('guide.dial.mark'))] : []; },
  },
  {
    id: 'regulate', tool: null,
    check: (a) => {
      const st = a.esc && running(a) ? clockStats(a.c) : null;
      if (!st || st.rate == null || a.esc.pend.periods.length < 8) return null;
      return Math.abs(st.rate) <= 5;
    },
    progress: (a) => {
      const st = a.esc ? clockStats(a.c) : null;
      if (!st || st.rate == null || a.esc.pend.periods.length < 8) return t('guide.regulate.measuring');
      return t(st.rate > 0 ? 'guide.regulate.fast' : 'guide.regulate.slow', { rate: `${st.rate > 0 ? '+' : ''}${num(st.rate, 1)}` });
    },
    marks: (a) => (a.esc ? [bobMark(a.esc.pend, t('guide.regulate.mark'))] : []),
  },
];

// Every text field a step does not define itself is read from the current language, so switching
// language changes what `step.title`, `step.goal`... return without touching the steps.
export const TEXT_FIELDS = ['title', 'why', 'goal', 'hint', 'how', 'insight'];
for (const s of STEPS) for (const f of TEXT_FIELDS) {
  if (!(f in s)) Object.defineProperty(s, f, { enumerable: true, get: () => t(`guide.${s.id}.${f}`) });
}

const stepIndex = (id) => STEPS.findIndex((s) => s.id === id);

/** Evaluate every step. `prev` (last result's `done`) is kept wherever a check cannot tell yet. */
export function evaluate(world, c, prev = []) {
  const a = analyse(world, c);
  const done = STEPS.map((s, i) => {
    const v = s.check(a);
    return v == null ? !!prev[i] : !!v;
  });
  return { a, done, first: done.indexOf(false) };
}

/** A step's text field; `why` and `insight` may quote what the player actually built. */
export const textOf = (step, field, a) => (typeof step[field] === 'function' ? step[field](a) : step[field] || '');
export const insightOf = (step, a) => textOf(step, 'insight', a);

/** Help levels, each one click further: nothing, a nudge, the recipe (with pointers on the bench). */
export const HELP = { none: 0, hint: 1, how: 2 };

/** A fresh guide position: `shown` is the step on screen, STEPS.length once everything is done. */
export const newGuide = () => ({ on: true, help: HELP.none, shown: 0, done: [] });

/**
 * Fold a fresh evaluation into the guide position `g`.
 *   - a step that came undone pulls the guide back to it;
 *   - the guide never moves forward by itself (the player reads the insight, then presses Next),
 *     except with hints off, where it just keeps score.
 */
export function track(g, ev) {
  const n = STEPS.length, first = ev.first < 0 ? n : ev.first;
  g.done = ev.done;
  if (first < g.shown) g.shown = first;
  if (!g.on && g.shown < n && g.done[g.shown]) g.shown = first;
  return g;
}

/**
 * The player pressed Next. One step at a time, never past the first unfinished step: a player
 * who built ahead still gets to read what each of those steps was about.
 */
export function next(g) {
  const f = g.done.indexOf(false), first = f < 0 ? STEPS.length : f;
  g.shown = Math.min(g.shown + 1, first);
  g.help = HELP.none;
  return g;
}

/** Ask for more help on the current step: a hint first, then the how-to. */
export function moreHelp(g) {
  g.help = Math.min(HELP.how, (g.help || 0) + 1);
  return g;
}

/**
 * Beginner mode shows only what the guide has introduced so far.
 *   reached(g, id)  - has the guide got to step `id` yet?
 *   toolsFor(g)     - the palette tools introduced up to the step on screen
 */
export const reached = (g, id) => g.shown >= stepIndex(id);
export function toolsFor(g) {
  const out = new Set();
  STEPS.forEach((s, i) => { if (s.tool && i <= g.shown) out.add(s.tool); });
  return out;
}

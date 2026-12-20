// The guided build (docs/specs/guide.md): what each goal accepts, what it rejects, and how the
// guide position moves.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../src/sim.js';
import { buildClock, FULL, PRESETS } from '../src/presets.js';
import { STEPS, HELP, evaluate, track, next, moreHelp, textOf, insightOf, newGuide, reached, toolsFor } from '../src/guide.js';
import { TOOLS } from '../src/edit.js';
import { run, rotorWith, partOf, drumOf, mesh } from './helpers.mjs';

const idx = (id) => STEPS.findIndex((s) => s.id === id);
const evalAfter = (w, seconds, prev) => { const c = S.compile(w); run(c, seconds); return evaluate(w, c, prev); };

test('GUIDE-1 every step is fully described', () => {
  assert.equal(STEPS.length, FULL);
  assert.equal(new Set(STEPS.map((s) => s.id)).size, STEPS.length, 'ids are unique');
  for (const s of STEPS) {
    for (const f of ['title', 'goal', 'hint', 'how']) assert.ok(typeof s[f] === 'string' && s[f].length > 5, `${s.id}.${f}`);
    // no step asks for something without saying why
    for (const f of ['why', 'insight']) assert.ok(['string', 'function'].includes(typeof s[f]), `${s.id}.${f}`);
    assert.equal(typeof s.check, 'function');
    assert.ok(s.tool === null || TOOLS.includes(s.tool), `${s.id}.tool = ${s.tool}`);
  }
});

test('GUIDE-2 each reference stage completes exactly the steps up to it', () => {
  assert.equal(evaluate(S.emptyWorld(), S.compile(S.emptyWorld())).first, 0);
  for (let n = 1; n <= FULL; n++) {
    const w = buildClock(n), c = S.compile(w);
    assert.equal(c.collisions.length, 0, `stage ${n} has no collisions`);
    assert.ok(c.groups.every((g) => !g.jammed), `stage ${n} is not jammed`);
    run(c, n >= 5 ? 60 : 1);
    const ev = evaluate(w, c);
    assert.equal(ev.first, n === FULL ? -1 : n, `stage ${n}: done=${ev.done.map(Number).join('')}`);
    // every step can describe itself on any bench without throwing
    STEPS.forEach((s) => {
      assert.equal(typeof (s.progress?.(ev.a) ?? ''), 'string');
      assert.ok(Array.isArray(s.marks?.(ev.a) ?? []));
      assert.equal(typeof insightOf(s, ev.a), 'string');
      for (const f of ['why', 'goal', 'hint', 'how']) assert.ok(textOf(s, f, ev.a).length > 20, `${s.id}.${f} on stage ${n}`);
    });
  }
  const empty = evaluate(S.emptyWorld(), S.compile(S.emptyWorld()));
  for (const s of STEPS) assert.doesNotMatch(textOf(s, 'why', empty.a) + (s.progress?.(empty.a) ?? ''), /NaN|undefined|Infinity/, `${s.id} reads properly on an empty bench`);
});

test('GUIDE-2 presets: guided and empty start from nothing, the finished clock is complete', () => {
  assert.deepEqual(PRESETS.guided.build(), S.emptyWorld());
  assert.deepEqual(PRESETS.empty.build(), S.emptyWorld());
  assert.equal(PRESETS.guided.guide, true);
  assert.equal(PRESETS.empty.guide, false);
  assert.equal(evalAfter(PRESETS.clock.build(), 60).first, -1);
});

test('GUIDE-3 functional checks, not a fixed recipe', () => {
  // a different train (10 x 9 x 8 = 720) with other tooth counts must pass the same steps
  const w = S.emptyWorld();
  S.addRotor(w, 0, 0, [S.mkGear(w, 100, 0), S.mkDrum(w)]);
  S.addRotor(w, mesh(100, 10), 0, [S.mkGear(w, 10, 0), S.mkGear(w, 72, 1)]);
  const x2 = mesh(100, 10) + mesh(72, 8);
  S.addRotor(w, x2, 0, [S.mkGear(w, 8, 1), S.mkGear(w, 64, 2)]);
  S.addRotor(w, x2 + mesh(64, 8), 0, [S.mkGear(w, 8, 2), S.mkEscape(w, 30, 1, 1)]);
  let ev = evaluate(w, S.compile(w));
  assert.deepEqual(ev.done.slice(0, 4), [true, true, true, true]);
  assert.equal(ev.first, 4);
  // a hand on an arbor with the wrong speed does not count
  S.mkPendulum(w, x2 + mesh(64, 8), -S.escGeom(30).D, { theta: 0.06 });
  w.rotors[3].parts.push(S.mkHand(w, 'second'));
  w.rotors[2].parts.push(S.mkHand(w, 'minute')); // turns once per 8 min, not 60
  ev = evalAfter(w, 20);
  assert.equal(ev.done[idx('seconds')], true);
  assert.equal(ev.done[idx('minutes')], false);
  assert.match(STEPS[idx('minutes')].progress(ev.a), /8\.0 min/);
});

test('GUIDE-4 step 2 passes on any speed gain, and says what is missing otherwise', () => {
  const i = idx('stage1'), step = STEPS[i];
  const bench = (...more) => {
    const w = S.emptyWorld();
    S.addRotor(w, 0, 0, [S.mkDrum(w)]);
    more.forEach((f) => f(w));
    return evaluate(w, S.compile(w));
  };
  let ev = bench();
  assert.equal(ev.done[i], false);
  assert.match(step.progress(ev.a), /no gear yet/);
  assert.equal(step.marks(ev.a).length, 1, 'points at the drum arbor');

  ev = bench((w) => w.rotors[0].parts.push(S.mkGear(w, 40, 0)));
  assert.equal(ev.done[i], false, 'a gear on the drum alone is not enough');
  assert.match(step.progress(ev.a), /smaller gear/);

  // a modest 40 -> 20 pair is enough: x2
  ev = bench((w) => w.rotors[0].parts.push(S.mkGear(w, 40, 0)), (w) => S.addRotor(w, mesh(40, 20), 0, [S.mkGear(w, 20, 0)]));
  assert.equal(ev.done[i], true);
  assert.equal(ev.first, i + 1);
  assert.match(insightOf(step, ev.a), /makes 2 turns/, 'the explanation quotes the ratio actually built');

  // stepping down (small drives big) is not a speed gain
  ev = bench((w) => w.rotors[0].parts.push(S.mkGear(w, 20, 0)), (w) => S.addRotor(w, mesh(20, 40), 0, [S.mkGear(w, 40, 0)]));
  assert.equal(ev.done[i], false);
  assert.match(step.progress(ev.a), /fewer teeth/);

  // the reference pair reads x12
  ev = evaluate(buildClock(2), S.compile(buildClock(2)));
  assert.match(insightOf(step, ev.a), /makes 12 turns/);

  // two gears that cannot mesh because they sit on different layers: say so
  ev = bench((w) => w.rotors[0].parts.push(S.mkGear(w, 40, 0)), (w) => S.addRotor(w, mesh(40, 20), 0, [S.mkGear(w, 20, 1)]));
  assert.equal(ev.done[i], false);
  assert.match(step.progress(ev.a), /different layers/);
});

test('GUIDE-5 the escape wheel belongs on the fastest arbor', () => {
  const i = idx('escwheel');
  const w = buildClock(3);
  rotorWith(w, (p) => p.type === 'drum').parts.push(S.mkEscape(w, 30, 1, 1)); // on the slowest arbor
  let ev = evaluate(w, S.compile(w));
  assert.equal(ev.done[i], false);
  assert.match(STEPS[i].progress(ev.a), /fast end/);

  // one stage short of the end is still not the fast end, and the hint quotes both speeds
  const mid = buildClock(3);
  mid.rotors.find((r) => r.parts.some((p) => p.teeth === 60)).parts.push(S.mkEscape(mid, 30, 4, 1));
  ev = evaluate(mid, S.compile(mid));
  assert.equal(ev.done[i], false);
  assert.match(STEPS[i].progress(ev.a), /×96 the drum.*×720/);

  // the rule is "fastest", not a hidden number: it holds on a short train too
  const short = buildClock(2);
  short.rotors.find((r) => r.parts.some((p) => p.teeth === 8)).parts.push(S.mkEscape(short, 30, 1, 1));
  assert.equal(evaluate(short, S.compile(short)).done[i], true);
});

test('GUIDE-14 the ×300 target is explained by how long the weight lasts', () => {
  const i = idx('train'), step = STEPS[i];
  const ev = evaluate(buildClock(2), S.compile(buildClock(2)));
  // reference drum: 700 mm of cord on a 20 mm drum = 5.57 turns; one turn of the last wheel per minute
  assert.ok(Math.abs(ev.a.lastHours(12) - 1.114) < 0.01);
  assert.ok(ev.a.lastHours(300) >= 24 && ev.a.lastHours(300) < 36, 'x300 is what "wind it once a day" takes');
  const why = textOf(step, 'why', ev.a);
  assert.match(why, /×12 it would be down in about <b>1\.1 h<\/b>/, 'quotes the train actually built');
  assert.match(why, /once a day needs about ×300/);
  assert.match(step.goal, /300×/, 'the target is stated in the goal, not hidden in the check');
  assert.match(step.progress(ev.a), /×12 the drum — the weight would last about 1\.1 h/);
  const full = evaluate(buildClock(3), S.compile(buildClock(3)));
  assert.match(insightOf(step, full.a), /720× faster.*2\.8 days/);
});

test('GUIDE-6 an anchor facing a wheel driven backwards does not count, and says how to fix it', () => {
  const w = buildClock(5);
  drumOf(w).dir = 1;
  const ev = evalAfter(w, 5);
  assert.equal(ev.first, idx('anchor'));
  assert.match(STEPS[idx('anchor')].progress(ev.a), /press F/);
});

test('GUIDE-7 the clock only counts as running while it really runs', () => {
  const i = idx('swing');
  assert.equal(evalAfter(buildClock(5), 5).done[i], false, 'pendulum at rest');
  assert.equal(evalAfter(buildClock(6), 5).done[i], true);

  const held = buildClock(6);
  held.pendulums[0].held = true;
  assert.equal(evalAfter(held, 1).done[i], false, 'bob in the player\'s hand');

  const floor = buildClock(6);
  drumOf(floor).cordOut = drumOf(floor).drop;
  for (const seconds of [1, 30]) {
    const ev = evalAfter(floor, seconds);
    assert.equal(ev.first, i, 'the weight on the floor is a "wind up" problem, not an anchor problem');
    assert.match(STEPS[i].progress(ev.a), /Wind up/);
  }

  const light = buildClock(6);
  drumOf(light).mass = 0.3;
  assert.equal(evalAfter(light, 2400).done[i], false, 'a stalled clock drops back to this step');
});

test('GUIDE-8 hands must turn at the right speed, the right way, driven by the escapement', () => {
  const sec = idx('seconds'), min = idx('minutes');
  // right speeds, wrong way round
  const rev = buildClock(8);
  drumOf(rev).dir = 1;
  partOf(rev, (p) => p.type === 'escape').dir = -1;
  let ev = evalAfter(rev, 20);
  assert.equal(ev.done[idx('swing')], true, 'it runs');
  assert.deepEqual([ev.done[sec], ev.done[min]], [false, false]);
  assert.match(STEPS[sec].progress(ev.a), /wrong way round/);

  // a hand on an arbor the train does not drive
  const loose = buildClock(6);
  S.addRotor(loose, 300, 300, [S.mkHand(loose, 'second')]);
  ev = evalAfter(loose, 5);
  assert.equal(ev.done[sec], false);
  assert.match(STEPS[sec].progress(ev.a), /does not drive/);

  // no hand yet: the hint names the arbor that already has the right speed
  ev = evalAfter(buildClock(6), 5);
  assert.match(STEPS[sec].progress(ev.a), /60\.0 s — that's your candidate/);
  assert.match(STEPS[min].progress(ev.a), /60\.0 min — that's your candidate/);
  assert.equal(STEPS[sec].marks(ev.a)[0].label, 'one turn per 60.0 s');

  // a different escape wheel changes the count: 20 teeth x 2 s = 40 s per turn
  const odd = buildClock(7);
  partOf(odd, (p) => p.type === 'escape').teeth = 20;
  odd.pendulums[0].y = rotorWith(odd, (p) => p.type === 'escape').y - S.escGeom(20).D;
  ev = evalAfter(odd, 20);
  assert.equal(ev.done[idx('swing')], true);
  assert.equal(ev.done[sec], false);
  assert.match(STEPS[sec].progress(ev.a), /once every 40\.0 s; it should be 60\.0 s/);
});

test('GUIDE-9 the hour hand must share the minute hand\'s centre', () => {
  const i = idx('hours');
  // a correct 12:1 motion work whose last wheel sits on its own arbor instead of a sleeve
  const w = buildClock(8);
  const centre = rotorWith(w, (p) => p.style === 'minute');
  centre.parts.push(S.mkGear(w, 10, 3));
  S.addRotor(w, -40, 30, [S.mkGear(w, 30, 3), S.mkGear(w, 8, 4)]);
  S.addRotor(w, -90, 30, [S.mkGear(w, 32, 4), S.mkHand(w, 'hour')]);
  let ev = evalAfter(w, 20);
  assert.equal(ev.a.c.collisions.length, 0);
  assert.equal(ev.done[i], false);
  assert.match(STEPS[i].progress(ev.a), /share the minute hand's centre/);

  // one gear pair instead of two: right speed is impossible to tell apart from direction, so check direction
  const one = buildClock(8);
  rotorWith(one, (p) => p.style === 'minute').parts.push(S.mkGear(one, 10, 3));
  S.addRotor(one, mesh(10, 120), 0, [S.mkGear(one, 120, 3), S.mkHand(one, 'hour')]);
  ev = evalAfter(one, 20);
  assert.equal(ev.done[i], false);
  assert.match(STEPS[i].progress(ev.a), /two gear pairs/);

  ev = evalAfter(buildClock(8), 5);
  assert.match(STEPS[i].progress(ev.a), /12:1 reduction/, 'the drum also turns in 12 h but is not offered as a candidate');
});

test('GUIDE-10 the dial must be an hours dial centred on the hands', () => {
  const i = idx('dial');
  const off = buildClock(9);
  S.mkDial(off, 40, 0, 215, 'hours');
  assert.equal(evalAfter(off, 5).done[i], false, 'off-centre');
  const small = buildClock(9);
  S.mkDial(small, 0, 0, 26, 'seconds');
  assert.equal(evalAfter(small, 5).done[i], false, 'a seconds dial is not a face');
  const ok = buildClock(9);
  S.mkDial(ok, 0.4, -0.4, 215, 'hours');
  assert.equal(evalAfter(ok, 5).done[i], true);
});

test('GUIDE-11 regulation waits for a measurement, then judges the rate', () => {
  const i = idx('regulate');
  const w = buildClock(10), c = S.compile(w);
  run(c, 6); // only a couple of periods measured: cannot tell yet, keep the previous answer
  assert.equal(evaluate(w, c, STEPS.map(() => true)).done[i], true);
  assert.equal(evaluate(w, c, []).done[i], false);
  assert.match(STEPS[i].progress(evaluate(w, c).a), /few more swings/);
  run(c, 60);
  const ev = evaluate(w, c, STEPS.map(() => true));
  assert.equal(ev.done[i], false, 'the textbook length runs about 21 s/day slow');
  assert.match(STEPS[i].progress(ev.a), /-2\d\.\d s\/day — slow, shorten/);
  assert.equal(evalAfter(buildClock(FULL), 60).done[i], true);
});

test('GUIDE-12 undoing earlier work brings the guide back to that step', () => {
  const without = (f) => { const w = buildClock(); f(w); return evalAfter(w, 20).first; };
  assert.equal(without((w) => { w.pendulums = []; }), idx('anchor'));
  assert.equal(without((w) => { w.dials = []; }), idx('dial'));
  assert.equal(without((w) => S.removeRotor(w, w.rotors.find((r) => r.host))), idx('hours'));
  assert.equal(without((w) => { const r = rotorWith(w, (p) => p.style === 'second'); r.parts = r.parts.filter((p) => p.type !== 'hand'); }), idx('seconds'));
  assert.equal(without((w) => { w.rotors = []; }), 0);
});

test('GUIDE-13 guide position: no auto-advance with hints on, score-keeping with hints off', () => {
  const ev = (first) => ({ first, done: STEPS.map((_, i) => first < 0 || i < first) });
  const g = newGuide();
  assert.deepEqual(g, { on: true, help: HELP.none, shown: 0, done: [] });

  track(g, ev(3));
  assert.equal(g.shown, 0, 'stays on the finished step so its insight can be read');
  g.help = HELP.how;
  next(g);
  assert.deepEqual([g.shown, g.help], [1, HELP.none], 'Next moves one step and folds the help: steps built ahead still show their insight');
  next(g); next(g);
  assert.equal(g.shown, 3);
  next(g);
  assert.equal(g.shown, 3, 'never past the first unfinished step');

  g.shown = 7;
  track(g, ev(4));
  assert.equal(g.shown, 4, 'a step that came undone pulls the guide back');

  track(g, ev(-1));
  assert.equal(g.shown, 4);
  for (let i = 4; i < STEPS.length; i++) next(g);
  assert.equal(g.shown, STEPS.length, 'all done');
  next(g);
  assert.equal(g.shown, STEPS.length);

  const quiet = { ...newGuide(), on: false };
  track(quiet, ev(5));
  assert.equal(quiet.shown, 5, 'hints off: follows the bench by itself');
  track(quiet, ev(-1));
  assert.equal(quiet.shown, STEPS.length);
  track(quiet, ev(2));
  assert.equal(quiet.shown, 2);
});

test('GUIDE-15 help is asked for one level at a time: a hint, then the recipe', () => {
  const g = newGuide();
  assert.equal(moreHelp(g).help, HELP.hint);
  assert.equal(moreHelp(g).help, HELP.how);
  assert.equal(moreHelp(g).help, HELP.how, 'nothing beyond the recipe');
  assert.ok(HELP.none < HELP.hint && HELP.hint < HELP.how);
  assert.equal(moreHelp({ on: true, shown: 0, done: [] }).help, HELP.hint, 'a save from before help levels starts at none');
});

test('GUIDE-16 beginner mode: tools and settings appear with the step that introduces them', () => {
  const at = (id) => ({ ...newGuide(), shown: id === 'end' ? STEPS.length : idx(id) });
  assert.deepEqual([...toolsFor(at('power'))], ['drum'], 'an empty bench offers one thing to do');
  assert.deepEqual([...toolsFor(at('stage1'))], ['drum', 'gear']);
  assert.deepEqual([...toolsFor(at('train'))], ['drum', 'gear']);
  assert.deepEqual([...toolsFor(at('swing'))].sort(), ['drum', 'escape', 'gear', 'pendulum']);
  assert.deepEqual([...toolsFor(at('end'))].sort(), [...TOOLS].sort(), 'by the end, every tool has been introduced');
  for (const s of STEPS) if (s.tool) assert.ok(toolsFor(at(s.id)).has(s.tool), `${s.id} can be done with what is on screen`);
  assert.equal(reached(at('stage1'), 'train'), false, 'no layer picker before layers are needed');
  assert.equal(reached(at('train'), 'train'), true);
  assert.equal(reached(at('hours'), 'train'), true);
  assert.equal(reached(at('end'), 'regulate'), true);
  // before layers are introduced, the texts must not lean on them
  for (const id of ['power', 'stage1']) {
    const s = STEPS[idx(id)];
    assert.doesNotMatch([s.why, s.goal, s.hint, s.how].join(' '), /layer/i, `${id} does not mention layers`);
  }
});

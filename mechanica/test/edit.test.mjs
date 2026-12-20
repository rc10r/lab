// Placement, snapping, dragging and saving (docs/specs/editor.md) — the same code the UI runs.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../src/sim.js';
import * as E from '../src/edit.js';
import { buildClock } from '../src/presets.js';
import { STEPS, evaluate } from '../src/guide.js';
import { TAU, run, rotorWith, drumOf, mesh, dist, close } from './helpers.mjs';

/** One palette click: preview at `pt`, then commit. */
const click = (w, tool, pt, opts = {}, zoom = 1) => E.place(w, E.ghostFor(w, tool, pt, opts, zoom));
const polar = (o, r, degrees) => ({ x: o.x + r * Math.cos((degrees * Math.PI) / 180), y: o.y + r * Math.sin((degrees * Math.PI) / 180) });

test('EDIT-1 a part clicked on empty bench gets its own arbor; on an arbor, it is mounted there', () => {
  const w = S.emptyWorld();
  const a = click(w, 'gear', { x: 10, y: 20 }, { teeth: 40, layer: 2 });
  assert.equal(a.kind, 'rotor');
  assert.deepEqual([a.obj.x, a.obj.y], [10, 20]);
  assert.deepEqual(a.obj.parts.map((p) => [p.type, p.teeth, p.layer]), [['gear', 40, 2]]);
  const b = click(w, 'drum', { x: 13, y: 22 }); // within reach of the arbor centre
  assert.equal(b.obj, a.obj);
  assert.deepEqual(a.obj.parts.map((p) => p.type), ['gear', 'drum']);
  assert.equal(w.rotors.length, 1);
  const ids = [a.obj.id, ...a.obj.parts.map((p) => p.id)];
  assert.equal(new Set(ids).size, 3, 'ids are unique');
});

test('EDIT-1 a preview changes nothing', () => {
  const w = buildClock(3), before = E.serialize(w);
  for (const tool of E.TOOLS) E.ghostFor(w, tool, { x: 5, y: 5 }, { teeth: 20, layer: 0 });
  assert.equal(E.serialize(w), before);
});

test('EDIT-1 palette options are sanitised', () => {
  const w = S.emptyWorld();
  assert.equal(E.makePart('gear', w, { teeth: 3 }).teeth, 6);
  assert.equal(E.makePart('gear', w, { teeth: 999 }).teeth, 144);
  assert.equal(E.makePart('gear', w, { teeth: 'x' }).teeth, 32);
  assert.equal(E.makePart('gear', w, { teeth: 20.4, layer: 99 }).layer, S.LAYERS - 1);
  assert.equal(E.makePart('hand', w, { hand: 'second' }).style, 'second');
  assert.equal(E.makePart('hand', w).style, 'minute');
  assert.equal(E.makePart('drum', w).dir, -1, 'new weights pull anticlockwise, so the reference train shows clockwise hands');
});

test('EDIT-2 a gear snaps into mesh with a gear on the same layer', () => {
  const w = S.emptyWorld();
  const big = S.addRotor(w, 0, 0, [S.mkGear(w, 96, 0)]);
  const g = E.ghostFor(w, 'gear', polar(big, mesh(96, 8) + 6, -30), { teeth: 8, layer: 0 });
  assert.equal(g.snapped, true);
  assert.ok(close(dist(g, big), mesh(96, 8), 1e-9));
  assert.ok(close(Math.atan2(g.y, g.x), -Math.PI / 6, 1e-9), 'it slides along the rim, keeping the cursor\'s direction');
  E.place(w, g);
  assert.equal(S.compile(w).meshes.length, 1);

  const other = E.ghostFor(w, 'gear', polar(big, mesh(96, 8) + 6, 100), { teeth: 8, layer: 1 });
  assert.equal(other.snapped, false, 'another layer: nothing to mesh with');
  const far = E.ghostFor(w, 'gear', polar(big, mesh(96, 8) + 40, 100), { teeth: 8, layer: 0 });
  assert.equal(far.snapped, false, 'out of reach');
});

test('EDIT-2 snapping reach is a screen distance: zoomed out, it covers more millimetres', () => {
  const w = S.emptyWorld();
  const big = S.addRotor(w, 0, 0, [S.mkGear(w, 96, 0)]);
  const pt = polar(big, mesh(96, 8) + 20, 0);
  assert.equal(E.ghostFor(w, 'gear', pt, { teeth: 8 }, 2).snapped, false);
  assert.equal(E.ghostFor(w, 'gear', pt, { teeth: 8 }, 0.5).snapped, true);
});

test('EDIT-2 near two wheels at once, a gear lands where it meshes with both', () => {
  const w = S.emptyWorld();
  const a = S.addRotor(w, 0, 0, [S.mkGear(w, 40, 0)]);
  const b = S.addRotor(w, 120, 0, [S.mkGear(w, 40, 0)]);
  const want = S.circleIntersections({ x: 0, y: 0, r: mesh(40, 20) }, { x: 120, y: 0, r: mesh(40, 20) })[0];
  const g = E.ghostFor(w, 'gear', { x: want.x + 3, y: want.y - 2 }, { teeth: 20, layer: 0 });
  assert.ok(close(dist(g, a), mesh(40, 20), 1e-9) && close(dist(g, b), mesh(40, 20), 1e-9));
  E.place(w, g);
  const c = S.compile(w);
  assert.equal(c.meshes.length, 2);
  assert.equal(c.groups[0].jammed, null, 'an idler between two wheels is a valid train');
});

test('EDIT-3 a sleeve needs a bare arbor', () => {
  const w = S.emptyWorld();
  assert.equal(click(w, 'sleeve', { x: 0, y: 0 }), null, 'nothing to ride on');
  assert.equal(w.rotors.length, 0);
  const arbor = S.addRotor(w, 0, 0, []);
  const s = click(w, 'sleeve', { x: 1, y: 1 });
  assert.equal(s.obj.host, arbor.id);
  assert.deepEqual([s.obj.x, s.obj.y], [0, 0]);
  assert.equal(click(w, 'sleeve', { x: 0, y: 0 }), null, 'one sleeve per arbor, none on a sleeve');
  assert.equal(w.rotors.length, 2);
  // with a sleeve present, new parts go on the sleeve
  assert.equal(click(w, 'hand', { x: 0, y: 0 }, { hand: 'hour' }).obj, s.obj);
});

test('EDIT-4 the anchor pivot snaps to an escape wheel, straight above it when nearly so', () => {
  const w = S.emptyWorld();
  const r = S.addRotor(w, 50, 50, [S.mkEscape(w, 30)]);
  const D = S.escGeom(30).D;
  const above = E.ghostFor(w, 'pendulum', { x: 53, y: 50 - D - 5 });
  assert.equal(above.snapped, true);
  assert.ok(close(above.x, 50, 1e-9) && close(above.y, 50 - D, 1e-9));
  const side = E.ghostFor(w, 'pendulum', polar(r, D + 4, -40));
  assert.ok(close(dist(side, r), D, 1e-9));
  assert.ok(close(Math.atan2(side.y - r.y, side.x - r.x), (-40 * Math.PI) / 180, 1e-9));
  assert.equal(E.ghostFor(w, 'pendulum', { x: 400, y: 400 }).snapped, false);
  const sel = E.place(w, above);
  assert.equal(sel.kind, 'pend');
  assert.equal(S.compile(w).escs.length, 1);
});

test('EDIT-4 fitting an anchor to a whirling train stops it: the clock locks, it is not kicked into motion', () => {
  const w = buildClock(4), c = S.compile(w); // runaway train with an escape wheel
  run(c, 0.5);
  const escR = rotorWith(w, (p) => p.type === 'escape');
  assert.ok(escR.omega > 15, `whirling: ${escR.omega} rad/s`);
  const pend = click(w, 'pendulum', { x: escR.x, y: escR.y - S.escGeom(30).D }).obj;
  assert.ok(w.rotors.every((r) => r.omega === 0));
  const c2 = S.compile(w), a0 = escR.angle;
  run(c2, 30);
  assert.ok(Math.abs(escR.angle - a0) < 0.2, 'locked');
  assert.ok(Math.abs(pend.theta) < 0.01 && pend.amp < 0.01, 'the pendulum hangs still');
  const ev = evaluate(w, c2);
  assert.equal(ev.first, STEPS.findIndex((s) => s.id === 'swing'), 'waiting for the player to start it');
});

test('EDIT-5 a dial centres on the arbor it is dropped on', () => {
  const w = S.emptyWorld();
  S.addRotor(w, 30, 40, []);
  const d = click(w, 'dial', { x: 33, y: 38 }, { dial: 'hours' }).obj;
  assert.deepEqual([d.x, d.y, d.radius, d.style], [30, 40, 215, 'hours']);
  const s = click(w, 'dial', { x: 300, y: 300 }, { dial: 'seconds' }).obj;
  assert.deepEqual([s.x, s.y, s.radius, s.style], [300, 300, 26, 'seconds']);
});

test('EDIT-6 dragging an arbor carries its sleeve and re-snaps its gears', () => {
  const w = buildClock();
  const centre = rotorWith(w, (p) => p.style === 'minute'), sleeve = w.rotors.find((r) => r.host === centre.id);
  const idler = w.rotors.find((r) => r.x === -40 && r.y === 30); // motion-work arbor, meshes with centre and sleeve
  E.dragTo(w, 'rotor', idler, { x: -200, y: 200 });
  assert.deepEqual([idler.x, idler.y], [-200, 200], 'out of reach: it goes where the cursor goes');
  let c = S.compile(w);
  assert.equal(c.groupOf[c.rotors.indexOf(sleeve)] === c.groupOf[c.rotors.indexOf(centre)], false, 'the hour hand is disconnected');
  E.dragTo(w, 'rotor', idler, { x: -43, y: 33 });
  assert.ok(close(dist(idler, centre), 50, 1e-9), 'back in mesh at exactly 50 mm');
  c = S.compile(w);
  assert.equal(c.collisions.length, 0);
  assert.ok(close(c.k[c.rotors.indexOf(centre)] / c.k[c.rotors.indexOf(sleeve)], 12, 1e-9));

  E.dragTo(w, 'rotor', sleeve, { x: 400, y: -300 }); // grabbing the sleeve moves the whole stack
  assert.deepEqual([centre.x, centre.y, sleeve.x, sleeve.y], [400, -300, 400, -300]);
});

test('EDIT-6 dragging a pendulum or a dial snaps like placing one', () => {
  const w = buildClock();
  const p = w.pendulums[0], escR = rotorWith(w, (q) => q.type === 'escape'), D = S.escGeom(30).D;
  E.dragTo(w, 'pend', p, { x: 300, y: 0 });
  assert.equal(S.compile(w).escs.length, 0);
  E.dragTo(w, 'pend', p, { x: escR.x + 2, y: escR.y - D + 3 });
  assert.ok(close(p.x, escR.x, 1e-9) && close(p.y, escR.y - D, 1e-9));
  assert.equal(S.compile(w).escs.length, 1);
  const d = w.dials[0];
  E.dragTo(w, 'dial', d, { x: 500, y: 500 });
  assert.deepEqual([d.x, d.y], [500, 500]);
  E.dragTo(w, 'dial', d, { x: 2, y: -3 });
  assert.deepEqual([d.x, d.y], [0, 0]);
});

test('EDIT-7 remove, wind up, set hands', () => {
  const w = buildClock(), c = S.compile(w);
  run(c, 30);
  assert.ok(drumOf(w).cordOut > 0);
  E.windUp(w);
  assert.equal(drumOf(w).cordOut, 0);
  E.setHands12(w);
  const t = S.readClock(w);
  assert.deepEqual([t.hour, t.min, t.sec], [0, 0, 0]);
  run(c, 120);
  assert.deepEqual([S.readClock(w).hour, S.readClock(w).min], [0, 2], 'the hands keep counting from 12:00');

  const centre = rotorWith(w, (p) => p.style === 'minute');
  E.remove(w, 'rotor', centre);
  assert.ok(!w.rotors.some((r) => r.id === centre.id || r.host === centre.id));
  E.remove(w, 'pend', w.pendulums[0]);
  E.remove(w, 'dial', w.dials[0]);
  assert.deepEqual([w.pendulums.length, w.dials.length], [0, 1]);
});

test('EDIT-8 the save format is the world without run-time scratch', () => {
  const w = buildClock(), c = S.compile(w);
  w.pendulums[0].held = true;
  run(c, 5);
  const saved = JSON.parse(E.serialize(w));
  const keys = new Set();
  JSON.stringify(saved, (k, v) => { keys.add(k); return v; });
  assert.ok(![...keys].some((k) => k[0] === '_' || k === 'held' || k === 'periods'), [...keys].join(' '));
  assert.equal(saved.version, 1);
  assert.equal(saved.time, w.time);
  assert.equal(saved.rotors.length, w.rotors.length);

  for (const bad of [null, '', 'nope', '{}', '[]', '{"version":2,"rotors":[],"pendulums":[],"dials":[]}', '{"version":1,"rotors":{}}']) {
    assert.equal(E.parseWorld(bad), null, String(bad));
  }
  assert.deepEqual(E.parseWorld(E.serialize(S.emptyWorld())), S.emptyWorld());
});

test('EDIT-8 a clock saved mid-run and reloaded carries on keeping time', () => {
  const w = buildClock(), c = S.compile(w);
  const m0 = rotorWith(w, (p) => p.style === 'minute').angle;
  run(c, 301.3); // stop somewhere in the middle of a swing
  const w2 = E.parseWorld(E.serialize(w)), c2 = S.compile(w2);
  assert.equal(w2.time, w.time);
  assert.deepEqual(S.readClock(w2), S.readClock(w));
  assert.equal(evaluate(w2, c2, STEPS.map(() => true)).first, -1, 'the guide still sees a finished clock right after loading');
  run(c2, 298.7);
  const m = rotorWith(w2, (p) => p.style === 'minute').angle;
  assert.ok(Math.abs((m - m0) / TAU - 600 / 3600) < 0.001, `ten minutes shown: ${((m - m0) / TAU) * 60}`);
  assert.ok(c2.escs[0].pend.amp > 0.05, 'still swinging');
  const t = S.readClock(w2);
  assert.deepEqual([t.hour, t.min], [10, 18]);
});

test('EDIT-9 the whole clock can be built by hand from the how-to recipes', () => {
  // Every click below is what the guide's "Show me how" text tells the player to do,
  // going through the same ghost/snap/place code as the UI. Layers are 0-based here
  // (the UI shows them 1-based).
  const w = S.emptyWorld();
  let c = S.compile(w), done = [];
  const at = (n, seconds = 1) => {
    c = S.compile(w);
    run(c, seconds);
    if (!c.escs.length) E.windUp(w); // the app rewinds a fallen weight until an escapement exists
    const ev = evaluate(w, c, done);
    done = ev.done;
    assert.equal(c.collisions.length, 0, `collision before step ${n + 1}`);
    assert.equal(ev.first, n, `expected to be on step ${n + 1}; done=${ev.done.map(Number).join('')}`);
  };
  const gear = (pt, teeth, layer) => click(w, 'gear', pt, { teeth, layer }).obj;
  at(0);

  // 1. hang a weight
  const drum = click(w, 'drum', { x: -100, y: 83 }).obj;
  at(1);
  // 2. big gear on the drum, small gear meshed with it
  gear(drum, 96, 0);
  const centre = gear(polar(drum, mesh(96, 8) + 4, -39), 8, 0);
  assert.ok(close(dist(centre, drum), 130, 1e-9));
  at(2);
  // 3. two more stages, each on its own layer
  gear(centre, 64, 1);
  const third = gear(polar(centre, mesh(64, 8) + 3, -35), 8, 1);
  gear(third, 60, 2);
  const escArbor = gear(polar(third, mesh(60, 8) - 3, -135), 8, 2);
  at(3);
  // 4. escape wheel on the fastest arbor
  assert.equal(click(w, 'escape', escArbor, { layer: 1 }).obj, escArbor);
  at(4);
  // 5. anchor + pendulum just above the wheel
  const pend = click(w, 'pendulum', { x: escArbor.x + 2, y: escArbor.y - S.escGeom(30).D - 4 }).obj;
  assert.ok(close(pend.x, escArbor.x, 1e-9));
  at(5);
  // 6. give it a push (the inspector button sets the bob 0.07 rad aside)
  pend.theta = 0.07;
  at(6, 10);
  // 7 + 8. hands on the arbors that already turn once a minute and once an hour
  click(w, 'hand', escArbor, { hand: 'second' });
  at(7, 5);
  click(w, 'hand', centre, { hand: 'minute' });
  at(8, 5);
  // 9. motion work and a sleeve for the hour hand
  gear(centre, 10, 3);
  const idler = gear(polar(centre, mesh(10, 30) + 3, 143), 30, 3);
  gear(idler, 8, 4);
  const sleeve = click(w, 'sleeve', centre).obj;
  assert.equal(sleeve.host, centre.id);
  assert.equal(gear(centre, 32, 4), sleeve, 'with a sleeve in place, a click on the centre mounts on the sleeve');
  click(w, 'hand', centre, { hand: 'hour' });
  at(9, 5);
  // 10. a face
  click(w, 'dial', { x: centre.x + 2, y: centre.y - 1 }, { dial: 'hours' });
  at(10, 60);
  // 11. regulate: let the swing settle, then shorten the pendulum as the how-to says
  run(c, 600);
  assert.equal(evaluate(w, c, done).done[10], false, 'still slow at the textbook length');
  pend.length = 993.1;
  pend.periods = [];
  c = S.compile(w);
  run(c, 600);
  const ev = evaluate(w, c, done);
  assert.equal(ev.first, -1, `finished; rate ${S.clockStats(c).rate.toFixed(2)} s/day`);
  assert.deepEqual(ev.done, STEPS.map(() => true));
});

// The model and its physics in small pieces (docs/specs/simulation.md).
// Whole-clock behaviour lives in sim.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../src/sim.js';
import { buildClock } from '../src/presets.js';
import { TAU, run, rotorWith, drumOf, mesh, dist, close } from './helpers.mjs';

const pair = (a, b, { d = mesh(a, b), layerB = 0 } = {}) => {
  const w = S.emptyWorld();
  S.addRotor(w, 0, 0, [S.mkGear(w, a, 0)]);
  S.addRotor(w, d, 0, [S.mkGear(w, b, layerB)]);
  return w;
};

test('SIM-1 geometry: pitch radius, mesh distance, anchor geometry', () => {
  assert.equal(S.pitchR(32), 40);
  assert.equal(mesh(96, 8), 130);
  const g = S.escGeom(30);
  assert.ok(close(g.p, TAU / 30));
  assert.ok(close(g.h, g.p / 2), 'one beat = half a tooth');
  assert.ok(close(g.delta, 0.75 * g.h));
  assert.ok(close(g.alpha, Math.PI / 4), '30 teeth: the anchor spans 7.5 teeth = 90 degrees');
  assert.equal(g.R, 36);
  assert.ok(close(g.D, 36 * Math.SQRT2, 1e-9));
  assert.ok(close(g.lt, 36, 1e-9));
});

test('SIM-1 circleIntersections returns both points, or none', () => {
  const a = { x: 0, y: 0, r: 50 }, b = { x: 60, y: 0, r: 50 };
  const pts = S.circleIntersections(a, b);
  assert.equal(pts.length, 2);
  for (const p of pts) { assert.ok(close(dist(p, a), 50, 1e-9)); assert.ok(close(dist(p, b), 50, 1e-9)); }
  assert.notEqual(Math.sign(pts[0].y), Math.sign(pts[1].y));
  assert.deepEqual(S.circleIntersections(a, { x: 200, y: 0, r: 50 }), [], 'too far apart');
  assert.deepEqual(S.circleIntersections(a, { x: 5, y: 0, r: 10 }), [], 'one inside the other');
  assert.deepEqual(S.circleIntersections(a, { x: 0, y: 0, r: 50 }), [], 'concentric');
});

test('SIM-2 gears mesh only on the same layer, at the right distance', () => {
  const at = (off, layerB = 0) => S.compile(pair(20, 30, { d: mesh(20, 30) + off, layerB }));
  assert.equal(at(0).meshes.length, 1);
  assert.equal(at(S.MESH_TOL - 0.1).meshes.length, 1, 'inside the tolerance');
  assert.equal(at(-(S.MESH_TOL - 0.1)).meshes.length, 1);
  let c = at(S.MESH_TOL + 0.1);
  assert.equal(c.meshes.length + c.collisions.length, 0, 'slightly apart: free');
  c = at(-(S.MESH_TOL + 0.1));
  assert.equal(c.meshes.length, 0);
  assert.equal(c.collisions.length, 1, 'slightly too close: collision');
  c = at(-20, 1);
  assert.equal(c.meshes.length + c.collisions.length, 0, 'different layers pass over each other');
  assert.equal(c.groups.length, 2);
});

test('SIM-3 a mesh reverses direction and scales speed by the tooth ratio', () => {
  let c = S.compile(pair(20, 40));
  assert.equal(c.groups.length, 1);
  assert.ok(close(c.k[1] / c.k[0], -0.5));
  // compound train: 96->8 then (same arbor) 64->8
  const w = S.emptyWorld();
  S.addRotor(w, 0, 0, [S.mkGear(w, 96, 0)]);
  S.addRotor(w, mesh(96, 8), 0, [S.mkGear(w, 8, 0), S.mkGear(w, 64, 1)]);
  S.addRotor(w, mesh(96, 8) + mesh(64, 8), 0, [S.mkGear(w, 8, 1)]);
  c = S.compile(w);
  assert.ok(close(c.k[1] / c.k[0], -12));
  assert.ok(close(c.k[2] / c.k[0], 96, 1e-9), 'two meshes: same direction, ratios multiply');
});

test('SIM-3 parts on one arbor turn together; rotors that do not mesh are independent', () => {
  const w = S.emptyWorld();
  const a = S.addRotor(w, 0, 0, [S.mkGear(w, 40, 0), S.mkDrum(w)]);
  const b = S.addRotor(w, 500, 0, [S.mkGear(w, 40, 0)]);
  const c = S.compile(w);
  run(c, 0.2);
  assert.ok(Math.abs(a.angle) > 0.5);
  assert.equal(b.angle, 0);
});

test('SIM-4 three gears meshing in a ring jam: their ratios cannot all hold', () => {
  const w = S.emptyWorld();
  const A = S.addRotor(w, 0, 0, [S.mkGear(w, 30, 0), S.mkDrum(w)]);
  S.addRotor(w, mesh(30, 20), 0, [S.mkGear(w, 20, 0)]);
  const third = S.circleIntersections({ x: 0, y: 0, r: mesh(30, 24) }, { x: mesh(30, 20), y: 0, r: mesh(20, 24) })[0];
  S.addRotor(w, third.x, third.y, [S.mkGear(w, 24, 0)]);
  const c = S.compile(w);
  assert.equal(c.meshes.length, 3);
  assert.equal(c.collisions.length, 0);
  assert.equal(c.groups[0].jammed, 'ratio');
  run(c, 1);
  assert.equal(A.angle, 0, 'a jammed train does not move, weight or not');
  assert.equal(drumOf(w).cordOut, 0);
});

test('SIM-5 a sleeve shares its arbor\'s position but not its motion', () => {
  const w = S.emptyWorld();
  const arbor = S.addRotor(w, 10, 20, [S.mkDrum(w)]);
  const sleeve = S.addRotor(w, 10, 20, [S.mkHand(w, 'hour')], arbor.id);
  const c = S.compile(w);
  assert.equal(c.groups.length, 2);
  run(c, 0.2);
  assert.ok(Math.abs(arbor.angle) > 0.5);
  assert.equal(sleeve.angle, 0);

  S.moveRotor(w, sleeve, 70, 80); // grabbing the sleeve moves the whole stack
  assert.deepEqual([arbor.x, arbor.y, sleeve.x, sleeve.y], [70, 80, 70, 80]);
  S.removeRotor(w, sleeve);
  assert.deepEqual(w.rotors, [arbor], 'removing the sleeve leaves the arbor');
  S.addRotor(w, 70, 80, [], arbor.id);
  S.removeRotor(w, arbor);
  assert.equal(w.rotors.length, 0, 'removing the arbor takes its sleeve with it');
});

test('SIM-6 the weight turns the drum the way it pulls, and pays out cord', () => {
  for (const dir of [-1, 1]) {
    const w = S.emptyWorld();
    const r = S.addRotor(w, 0, 0, [S.mkDrum(w, { dir })]);
    const c = S.compile(w);
    assert.ok(close(c.groups[0].drums[0].tau, dir * 5 * S.G * 0.02));
    run(c, 0.2);
    assert.equal(Math.sign(r.angle), dir);
    const d = drumOf(w), freeFall = 0.5 * S.G * 0.2 ** 2 * 1000;
    assert.ok(close(d.cordOut, Math.abs(r.angle) * d.radius, 1e-6), 'cord out = angle x radius');
    assert.ok(d.cordOut > 0.5 * freeFall && d.cordOut < freeFall, `a bare drum falls a little slower than free fall: ${d.cordOut}`);
  }
});

test('SIM-6 winding up (cordOut = 0) restores the drive', () => {
  const w = S.emptyWorld();
  const r = S.addRotor(w, 0, 0, [S.mkDrum(w, { drop: 50 })]);
  const c = S.compile(w);
  run(c, 2);
  const d = drumOf(w);
  assert.ok(d.cordOut >= 50);
  const v1 = Math.abs(r.omega), cord = d.cordOut;
  run(c, 1);
  const v2 = Math.abs(r.omega);
  assert.ok(v2 < v1, 'on the floor nothing drives the drum: it only coasts down');
  assert.equal(d.cordOut, cord, 'the cord stays paid out');
  d.cordOut = 0;
  run(c, 0.1);
  assert.ok(Math.abs(r.omega) > v2, 'wound up: it accelerates again');
});

test('SIM-6 each speed-up stage slows the whole train: drag at the fast end is felt ratio-squared', () => {
  // terminal speeds with an endless cord: 64->8, 96->8, then optionally 40->8
  const terminal = (last) => {
    const w = S.emptyWorld();
    S.addRotor(w, 0, 0, [S.mkGear(w, 64, 0), S.mkDrum(w, { drop: 1e9 })]);
    S.addRotor(w, mesh(64, 8), 0, [S.mkGear(w, 8, 0), S.mkGear(w, 96, 1)]);
    S.addRotor(w, mesh(64, 8) + mesh(96, 8), 0, [S.mkGear(w, 8, 1), S.mkGear(w, 40, 2)]);
    if (last) S.addRotor(w, mesh(64, 8) + mesh(96, 8) + mesh(40, 8), 0, [S.mkGear(w, 8, 2)]);
    const c = S.compile(w);
    run(c, 60);
    return { drum: Math.abs(w.rotors[0].omega), fastest: Math.max(...w.rotors.map((r) => Math.abs(r.omega))), g: c.groups[0] };
  };
  const three = terminal(false), four = terminal(true);
  assert.ok(four.drum < three.drum / 10, `one more x5 stage: the drum drops from ${three.drum} to ${four.drum} rad/s`);
  assert.ok(four.fastest < three.fastest, 'even the fastest arbor ends up slower');
  // at terminal speed the weight's torque balances the reflected friction
  const { g } = four;
  assert.ok(Math.abs(Math.abs(g.drums[0].tau) - (g.F + g.B * four.drum)) < 1e-3 * Math.abs(g.drums[0].tau));
});

test('SIM-6 a gear meshed into a spinning train shares its momentum; an unchanged train keeps its speed', () => {
  const w = S.emptyWorld();
  const a = S.addRotor(w, 0, 0, [S.mkGear(w, 96, 0), S.mkDrum(w, { drop: 1e9 })]);
  let c = S.compile(w);
  run(c, 0.3);
  const before = a.omega;
  c = S.compile(w);
  S.sync(c);
  assert.ok(Math.abs(a.omega / before - 1) < 1e-12, 'recompiling alone changes nothing');
  const b = S.addRotor(w, mesh(96, 8), 0, [S.mkGear(w, 8, 0), S.mkGear(w, 96, 1)]); // at rest
  c = S.compile(w);
  S.sync(c);
  assert.ok(Math.abs(a.omega) < Math.abs(before) && Math.abs(a.omega) > 0, `slowed from ${before} to ${a.omega}`);
  assert.ok(close(b.omega, -12 * a.omega, 1e-9));
});

test('SIM-7 a free pendulum: T = 2*pi*sqrt(L/g), wider swings are slower, Q sets the decay', () => {
  const swing = (theta, seconds) => {
    const w = S.emptyWorld();
    const p = S.mkPendulum(w, 0, 0, { theta });
    run(S.compile(w), seconds);
    return p;
  };
  const ideal = TAU * Math.sqrt(0.9936 / S.G);
  const small = swing(0.01, 20), wide = swing(0.2, 20);
  const avg = (p) => p.periods.reduce((s, x) => s + x, 0) / p.periods.length;
  assert.ok(small.periods.length >= 8);
  assert.ok(Math.abs(avg(small) - ideal) < 2e-4, `small swing ${avg(small)} vs ${ideal}`);
  const slower = avg(wide) / avg(small) - 1; // theory: theta^2 / 16 = 0.25 %
  assert.ok(slower > 0.0018 && slower < 0.0028, `circular error ${slower}`);
  const p = swing(0.05, 60); // amplitude decays as exp(-w0 t / 2Q)
  const expected = Math.exp((-Math.sqrt(S.G / 0.9936) * 60) / (2 * 600));
  assert.ok(Math.abs(p.amp / 0.05 - expected) < 0.01, `decay ${p.amp / 0.05} vs ${expected}`);
});

test('SIM-7 a held pendulum does not move', () => {
  const w = S.emptyWorld();
  const p = S.mkPendulum(w, 0, 0, { theta: 0.1 });
  p.held = true;
  run(S.compile(w), 2);
  assert.equal(p.theta, 0.1);
  assert.equal(p.omega, 0);
});

test('SIM-8 an anchor pairs with an escape wheel only at the right pivot distance', () => {
  const build = (off) => {
    const w = S.emptyWorld();
    S.addRotor(w, 0, 0, [S.mkEscape(w, 30)]);
    S.mkPendulum(w, 0, -(S.escGeom(30).D + off));
    return S.compile(w);
  };
  assert.equal(build(0).escs.length, 1);
  assert.equal(build(S.ANCHOR_TOL - 0.2).escs.length, 1);
  assert.equal(build(S.ANCHOR_TOL + 0.5).escs.length, 0);
  // one pendulum serves one wheel
  const w = S.emptyWorld();
  const D = S.escGeom(30).D;
  S.addRotor(w, 0, 0, [S.mkEscape(w, 30)]);
  S.addRotor(w, 2 * D, 0, [S.mkEscape(w, 30)]);
  S.mkPendulum(w, D, 0);
  assert.equal(S.compile(w).escs.length, 1);
});

test('SIM-9 one tooth escapes per swing, and each beat is heard', () => {
  const w = buildClock(), c = S.compile(w);
  const escR = rotorWith(w, (p) => p.type === 'escape');
  const beats = new Set();
  let ticks = 0;
  const a0 = escR.angle;
  for (let s = 0; s < 60; s++) {
    run(c, 1);
    for (const e of c.events) { beats.add(e.parity); ticks++; }
    c.events.length = 0;
  }
  const teeth = ((escR.angle - a0) / TAU) * 30;
  assert.ok(Math.abs(teeth - 30) <= 1, `30 swings should pass 30 teeth, got ${teeth}`);
  assert.deepEqual([...beats].sort(), [0, 1], 'tick and tock');
  assert.ok(ticks >= 60 && ticks <= 240, `at least one event per beat (60 beats), got ${ticks}`);
});

test('SIM-9 a wheel driven backwards is blocked and flagged', () => {
  const w = buildClock();
  drumOf(w).dir = 1;
  const c = S.compile(w);
  const escR = rotorWith(w, (p) => p.type === 'escape');
  run(c, 10);
  assert.equal(c.escs[0].backward, true);
  const a = escR.angle;
  run(c, 10);
  assert.ok(Math.abs(escR.angle - a) < 1e-6, 'the train is held');
  assert.equal(c.escs[0].backward, true, 'the flag is steady, not flickering');
  assert.ok(drumOf(w).cordOut < 0.1, 'the weight barely moved');
});

test('SIM-9 a pendulum nudging an undriven wheel back is not "driven backwards"', () => {
  const w = buildClock();
  const d = drumOf(w);
  d.cordOut = d.drop; // weight on the floor: no drive
  const c = S.compile(w);
  let flagged = 0;
  for (let i = 0; i < 20000; i++) { S.step(c, 1); if (c.escs[0].backward) flagged++; }
  assert.equal(flagged, 0);
  assert.equal(S.onFloor(d), true, 'the bounce rewinds only micrometres of cord');
  assert.ok(d.drop - d.cordOut < 0.05);
  d.cordOut = 0; // wound up again, it simply runs
  run(c, 20);
  assert.equal(c.escs[0].backward, false);
  assert.ok(c.escs[0].pend.amp > S.escGeom(30).c);
});

test('SIM-9 flipping both the drum and the escape wheel gives a clock that runs the other way', () => {
  const w = buildClock();
  drumOf(w).dir = 1;
  rotorWith(w, (p) => p.type === 'escape').parts.find((p) => p.type === 'escape').dir = -1;
  const c = S.compile(w);
  const minR = rotorWith(w, (p) => p.style === 'minute'), m0 = minR.angle;
  run(c, 600);
  assert.equal(c.escs[0].backward, false);
  assert.ok(Math.abs((minR.angle - m0) / TAU + 600 / 3600) < 0.001, 'ten minutes, anticlockwise');
  assert.ok(c.escs[0].pend.amp > S.escGeom(30).c, 'still swinging');
});

test('SIM-10 readClock reads hands, honours their offset, and copes with missing hands', () => {
  const w = S.emptyWorld();
  assert.equal(S.readClock(w), null);
  const hr = S.addRotor(w, 0, 0, [S.mkHand(w, 'hour')]);
  hr.angle = (3.5 / 12) * TAU;
  assert.deepEqual(S.readClock(w), { hour: 3, min: null, sec: null });
  const mn = S.addRotor(w, 0, 0, [S.mkHand(w, 'minute')]);
  mn.angle = 0.5 * TAU;
  assert.deepEqual(S.readClock(w), { hour: 3, min: 30, sec: null });
  mn.parts[0].offset = -mn.angle; // slipped round to 12
  hr.parts[0].offset = -hr.angle;
  assert.deepEqual(S.readClock(w), { hour: 0, min: 0, sec: null });
  mn.angle += TAU * (59.9 / 60); // just before the hour: the hour hand is almost on the next numeral
  hr.angle += (TAU * (59.9 / 60)) / 12;
  assert.deepEqual(S.readClock(w), { hour: 0, min: 59, sec: null });
});

test('SIM-10 clockStats: nothing without an escapement, no rate before two periods', () => {
  assert.equal(S.clockStats(S.compile(buildClock(3))), null);
  const c = S.compile(buildClock());
  assert.deepEqual(S.clockStats(c), { amp: 0.062, period: null, rate: null, hand: null });
  run(c, 10);
  const st = S.clockStats(c);
  assert.ok(st.period > 1.9 && st.period < 2.1);
  assert.equal(st.hand, 'minute');
  assert.equal(typeof st.rate, 'number');
});

test('SIM-11 the simulation is deterministic and independent of how steps are batched', () => {
  const snap = (w) => JSON.stringify([w.time, w.rotors.map((r) => [r.angle, r.omega]), w.pendulums.map((p) => [p.theta, p.omega])]);
  const a = buildClock(), b = buildClock();
  const ca = S.compile(a), cb = S.compile(b);
  S.step(ca, 5000);
  for (let i = 0; i < 5000; i += 7) S.step(cb, Math.min(7, 5000 - i));
  S.sync(ca); S.sync(cb);
  assert.equal(a.time, 5);
  assert.equal(snap(a), snap(b));
});

test('SIM-11 recompiling mid-run does not disturb the clock', () => {
  const ref = buildClock(), w = buildClock();
  const cr = S.compile(ref);
  let c = S.compile(w);
  for (let i = 0; i < 20; i++) { run(cr, 5); run(c, 5); c = S.compile(w); }
  const m = (x) => rotorWith(x, (p) => p.style === 'minute').angle;
  assert.ok(Math.abs(m(w) - m(ref)) < 1e-3, `minute hand ${m(w)} vs ${m(ref)}`);
  assert.ok(Math.abs(w.pendulums[0].amp - ref.pendulums[0].amp) < 2e-3);
});

// The clock as a whole (docs/specs/simulation.md, "Emergent behaviour"): nothing here is
// scripted, so these tests are the proof that the physics still adds up to a clock.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../src/sim.js';
import { buildClock } from '../src/presets.js';
import { TAU, run, rotorWith } from './helpers.mjs';

test('CLOCK-1 the reference gear train reduces to the expected ratios', () => {
  const w = buildClock();
  const c = S.compile(w);
  const idx = (pred) => c.rotors.indexOf(rotorWith(w, pred));
  const esc = idx((p) => p.type === 'escape'), min = idx((p) => p.style === 'minute');
  const hour = idx((p) => p.style === 'hour'), drum = idx((p) => p.type === 'drum');
  assert.equal(c.collisions.length, 0);
  assert.ok(c.groups.every((g) => !g.jammed));
  assert.ok(Math.abs(c.k[esc] / c.k[min] - 60) < 1e-9);
  assert.ok(Math.abs(c.k[min] / c.k[hour] - 12) < 1e-9);
  assert.ok(Math.abs(c.k[min] / c.k[drum] + 12) < 1e-9);
  assert.equal(c.escs.length, 1);
});

test('CLOCK-2 the clock keeps time: the pendulum sustains itself and the hands advance correctly', () => {
  const w = buildClock();
  w.pendulums[0].length = 993.6; // the unregulated textbook length
  const c = S.compile(w);
  const escR = rotorWith(w, (p) => p.type === 'escape'), minR = rotorWith(w, (p) => p.style === 'minute');
  const min0 = minR.angle;
  assert.deepEqual(S.readClock(w), { hour: 10, min: 8, sec: 0 });
  run(c, 600);
  const st = S.clockStats(c);
  const ampDeg = (st.amp * 180) / Math.PI;
  console.log(`  after 600 s: period ${st.period.toFixed(5)} s, swing ±${ampDeg.toFixed(2)}°, rate ${st.rate.toFixed(1)} s/day`);
  assert.ok(ampDeg > 2 && ampDeg < 6, `swing ${ampDeg}`);
  assert.ok(Math.abs(escR.angle / TAU - 10) < 0.05, `escape wheel turns: ${escR.angle / TAU}`);
  assert.ok(Math.abs((minR.angle - min0) / TAU - 600 / 3600) < 0.001);
  assert.ok(Math.abs(st.rate) < 120, `rate ${st.rate}`);
  const t = S.readClock(w);
  assert.deepEqual([t.hour, t.min], [10, 18]);
});

test('CLOCK-3 the swing settles to a steady amplitude (energy in = energy out)', () => {
  const w = buildClock();
  const c = S.compile(w);
  run(c, 1500);
  const a1 = c.escs[0].pend.amp;
  run(c, 600);
  const a2 = c.escs[0].pend.amp;
  console.log(`  steady swing ±${((a2 * 180) / Math.PI).toFixed(2)}° (drift ${(((a2 - a1) * 180) / Math.PI).toFixed(3)}°), rate ${S.clockStats(c).rate.toFixed(1)} s/day`);
  assert.ok(Math.abs(a2 - a1) < 0.004);
});

test('CLOCK-4 a pendulum at rest does not self-start, and the wheel stays locked', () => {
  const w = buildClock();
  w.pendulums[0].theta = 0;
  const c = S.compile(w);
  const escR = rotorWith(w, (p) => p.type === 'escape');
  run(c, 30);
  assert.ok(Math.abs(escR.angle) < 0.2);
  assert.ok(Math.abs(w.pendulums[0].theta) < 0.01);
});

test('CLOCK-5 without an escapement the train runs away and the weight drops', () => {
  const w = buildClock(3);
  const c = S.compile(w);
  run(c, 20);
  const escR = w.rotors.find((r) => r.x === 0 && r.y === -110);
  const drum = rotorWith(w, (p) => p.type === 'drum').parts.find((p) => p.type === 'drum');
  console.log(`  runaway: escape arbor at ${(escR.omega / TAU).toFixed(1)} rev/s, cord out ${drum.cordOut.toFixed(1)} mm`);
  assert.ok(escR.omega > 20);
  assert.ok(drum.cordOut > 10);
});

test('CLOCK-6 too light a weight cannot keep the pendulum going', () => {
  const w = buildClock();
  rotorWith(w, (p) => p.type === 'drum').parts.find((p) => p.type === 'drum').mass = 0.3;
  const c = S.compile(w);
  run(c, 2400);
  assert.ok(c.escs[0].pend.amp < S.escGeom(30).c, 'swing should decay below the unlocking angle');
});

test('SIM-4 overlapping gears on one layer jam the train', () => {
  const w = S.emptyWorld();
  S.addRotor(w, 0, 0, [S.mkGear(w, 20, 0)]);
  S.addRotor(w, S.pitchR(20) + S.pitchR(30), 0, [S.mkGear(w, 30, 0)]);
  assert.equal(S.compile(w).groups[0].jammed, null);
  S.addRotor(w, 20, 5, [S.mkGear(w, 20, 0)]);
  const c = S.compile(w);
  assert.ok(c.collisions.length > 0);
  assert.ok(c.groups.some((g) => g.jammed === 'collision'));
});

test('CLOCK-7 the weight stops at the floor and the train comes to rest', () => {
  const w = buildClock(3);
  const drum = rotorWith(w, (p) => p.type === 'drum').parts.find((p) => p.type === 'drum');
  drum.drop = 30;
  const c = S.compile(w);
  run(c, 120);
  assert.ok(drum.cordOut >= 30 && drum.cordOut < 31);
  assert.ok(Math.abs(c.groups[0].qd) < 1e-6);
});

test('CLOCK-8 the finished clock is regulated to within 5 s/day', () => {
  const c = S.compile(buildClock());
  run(c, 900);
  const st = S.clockStats(c);
  console.log(`  regulated rate ${st.rate.toFixed(2)} s/day`);
  assert.ok(Math.abs(st.rate) < 5);
});

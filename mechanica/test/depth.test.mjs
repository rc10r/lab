// The 3D view's layout and pointing geometry (docs/specs/editor.md, "Views"): where parts sit in
// depth and what a ray from the camera lands on. three.js itself is not needed for any of it.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../src/sim.js';
import * as D from '../src/depth.js';
import { buildClock } from '../src/presets.js';
import { rotorWith } from './helpers.mjs';

const close = (a, b, tol = 1e-9) => assert.ok(Math.abs(a - b) <= tol, `${a} is not ${b}`);

const front = (x, y) => [{ x, y, z: 5000 }, { x: 0, y: 0, z: -1 }]; // looking straight at the bench
/** A ray from a camera up and to the left, aimed at the bench point (x, y, z). */
function tilted(x, y, z) {
  const o = { x: x - 900, y: y - 500, z: z + 1500 }, n = Math.hypot(900, 500, 1500);
  return [o, { x: 900 / n, y: 500 / n, z: -1500 / n }];
}

test('VIEW-1 depth layout: layers are apart, and nothing shares a depth with something it would hit', () => {
  assert.ok(D.GEAR_T < D.LAYER_PITCH / 2, 'more air than brass between two layers');
  for (let i = 0; i < S.LAYERS - 1; i++) {
    const a = D.partSpan(S.mkGear({ nextId: 0 }, 32, i)), b = D.partSpan(S.mkGear({ nextId: 0 }, 32, i + 1));
    assert.ok(a[1] < b[0], `layer ${i + 1} ends before layer ${i + 2} starts`);
    const e = D.partSpan(S.mkEscape({ nextId: 0 }, 30, i));
    assert.ok(e[0] >= a[0] && e[1] <= a[1], 'an escape wheel stays inside its layer');
  }
  assert.equal(D.layerZ(0), 0);
  assert.equal(D.layerZ(99), D.layerZ(S.LAYERS - 1), 'out-of-range layers are clamped');
  const drum = D.partSpan(S.mkDrum({ nextId: 0 }));
  assert.ok(D.Z.pend < drum[0] - 30 && drum[1] < 0, 'pendulum behind the drum, drum behind the first layer');
  const last = D.layerZ(S.LAYERS - 1) + D.GEAR_T;
  assert.ok(last < D.Z.dial && D.Z.dial < D.Z.hand.hour, 'dial in front of every gear, hands in front of the dial');
  assert.ok(D.Z.hand.hour < D.Z.hand.minute && D.Z.hand.minute < D.Z.hand.second, 'hands stack hour, minute, second');
});

test('VIEW-2 an arbor is only as long as what it carries', () => {
  const w = buildClock();
  for (const r of w.rotors) {
    const [z0, z1] = D.rotorSpan(r);
    for (const p of r.parts) { const [a, b] = D.partSpan(p); assert.ok(z0 < a && b < z1, 'the rod reaches through every part'); }
    const lo = Math.min(...r.parts.map((p) => D.partSpan(p)[0])), hi = Math.max(...r.parts.map((p) => D.partSpan(p)[1]));
    assert.ok(lo - z0 <= 4 && z1 - hi <= 4, 'and sticks out by a few millimetres only');
  }
  const sleeve = w.rotors.find((r) => r.host), inner = w.rotors.find((r) => r.id === sleeve.host);
  assert.ok(D.rotorSpan(sleeve)[1] < D.rotorSpan(inner)[1], 'the arbor pokes out of its sleeve to carry the minute hand');
  assert.ok(D.rotorSpan(sleeve)[0] > D.rotorSpan(inner)[0], 'the sleeve starts at its own first wheel');
  const bare = S.emptyWorld();
  const [z0, z1] = D.rotorSpan(S.addRotor(bare, 0, 0, []));
  assert.ok(z0 < 0 && z1 > D.GEAR_T && z1 < D.layerZ(1), 'a bare arbor is a stub on the first layer');
});

test('VIEW-3 rays: where one crosses a depth plane, and how close it passes to a rod', () => {
  const q = D.rayAtZ({ x: 10, y: 20, z: 100 }, { x: 0, y: 0, z: -1 }, 30);
  assert.deepEqual([q.x, q.y, q.z, q.t], [10, 20, 30, 70]);
  assert.equal(D.rayAtZ({ x: 0, y: 0, z: 100 }, { x: 0, y: 0, z: 1 }, 30), null, 'pointing away');
  assert.equal(D.rayAtZ({ x: 0, y: 0, z: 100 }, { x: 1, y: 0, z: 0 }, 30), null, 'parallel to the bench');
  for (const z of [-24, 3.5, 75.5, 150]) {
    const [o, d] = tilted(-100, 83, z), p = D.rayAtZ(o, d, z);
    close(p.x, -100, 1e-9); close(p.y, 83, 1e-9);
  }
  // a rod along z through (50, 0): straight on, the miss distance is the distance in the plane
  let h = D.rayToAxis(...front(53, 4), 50, 0, 0, 20);
  close(h.dist, 5, 1e-9);
  // a tilted ray through a point of the rod touches it; aimed past its end, it misses by the overshoot
  h = D.rayToAxis(...tilted(50, 0, 10), 50, 0, 0, 20);
  close(h.dist, 0, 1e-9); close(h.z, 10, 1e-9);
  h = D.rayToAxis(...tilted(50, 0, 60), 50, 0, 0, 20);
  assert.ok(h.dist > 10 && h.z === 20, 'the rod ends at z = 20');
});

test('VIEW-4 pointing at an arbor to mount a part: the rod under the cursor, sleeve first', () => {
  const w = buildClock(), sleeve = w.rotors.find((r) => r.host), inner = w.rotors.find((r) => r.id === sleeve.host);
  const esc = rotorWith(w, (p) => p.type === 'escape');
  assert.equal(D.rotorOnRay(w.rotors, ...front(esc.x + 3, esc.y), 8).rotor, esc);
  assert.equal(D.rotorOnRay(w.rotors, ...front(inner.x, inner.y), 8).rotor, sleeve, 'a sleeve wins over the arbor it rides on');
  assert.equal(D.rotorOnRay(w.rotors, ...front(esc.x + 30, esc.y), 8), null, 'out of reach');
  // from the side, aiming at the visible end of the escape wheel's arbor still finds it...
  const tip = D.rotorSpan(esc)[1];
  assert.equal(D.rotorOnRay(w.rotors, ...tilted(esc.x, esc.y, tip), 8).rotor, esc);
  // ...and aiming at the same bench position far in front of it does not: the rod is not that long
  assert.equal(D.rotorOnRay(w.rotors, ...tilted(esc.x, esc.y, tip + 120), 8), null);
});

test('VIEW-5 picking: what the ray meets first is what is picked', () => {
  const w = buildClock(), sleeve = w.rotors.find((r) => r.host), centre = w.rotors.find((r) => r.id === sleeve.host);
  // straight on at (30, 0): the sleeve's 32 (layer 5), then the 60 (layer 3), then the centre arbor's 64 (layer 2)
  let hits = D.pickRay(w, ...front(30, 0));
  assert.deepEqual(hits.map((h) => [h.kind, h.part.teeth, h.part.layer]), [['rotor', 32, 4], ['rotor', 60, 2], ['rotor', 64, 1]]);
  assert.equal(hits[0].obj, sleeve);
  assert.equal(hits[2].obj, centre);
  assert.equal(hits[0].z, D.layerZ(4) + D.GEAR_T, 'the hit sits on the front face: that is the plane a drag moves in');
  assert.ok(hits[0].t < hits[1].t && hits[1].t < hits[2].t);

  // the bob hangs at the back; the dial is a ring, clickable only on its band
  const p = w.pendulums[0], b = S.bobPos(p);
  hits = D.pickRay(w, ...tilted(b.x + 20, b.y, D.Z.pend));
  assert.deepEqual([hits[0].kind, hits[0].obj, hits[0].z], ['bob', p, D.Z.pend]);
  const dial = w.dials.find((d) => d.style === 'hours');
  hits = D.pickRay(w, ...front(dial.x + dial.radius * 0.9, dial.y));
  assert.equal(hits[0].kind, 'dial');
  assert.ok(!D.pickRay(w, ...front(dial.x + dial.radius * 0.5, dial.y + 60)).some((h) => h.kind === 'dial'), 'the middle of the dial is open');

  // the weight is part of its drum's arbor; the anchor pivot is picked at the escape wheel's depth
  const drumR = rotorWith(w, (q) => q.type === 'drum'), drum = drumR.parts.find((q) => q.type === 'drum');
  hits = D.pickRay(w, ...front(drumR.x + drum.dir * drum.radius, drumR.y + S.WEIGHT_TOP + 60));
  assert.deepEqual([hits[0].obj, hits[0].part], [drumR, drum]);
  hits = D.pickRay(w, ...tilted(p.x, p.y, D.anchorZ(w, p)));
  assert.ok(hits.some((h) => h.kind === 'pend' && h.obj === p && h.z === D.anchorZ(w, p)));

  // a bare arbor is picked by its rod, and only close to it
  const bare = S.emptyWorld(), r = S.addRotor(bare, 0, 0, []);
  assert.equal(D.pickRay(bare, ...front(4, 0))[0].obj, r);
  assert.equal(D.pickRay(bare, ...front(14, 0)).length, 0);
});

test('VIEW-6 each tool works in its own depth plane', () => {
  for (let i = 0; i < S.LAYERS; i++) {
    const z = D.toolPlane('gear', { layer: i }), [a, b] = D.partSpan(S.mkGear({ nextId: 0 }, 32, i));
    assert.ok(z > a && z < b, `a gear for layer ${i + 1} is aimed inside layer ${i + 1}`);
    assert.equal(D.toolPlane('escape', { layer: i }), z);
  }
  assert.ok(D.toolPlane('drum') < 0);
  assert.equal(D.toolPlane('hand', { hand: 'second' }), D.Z.hand.second);
  assert.equal(D.toolPlane('dial'), D.Z.dial);
  // the anchor goes where the escape wheel is, whichever layer that is
  const w = buildClock(4), esc = rotorWith(w, (p) => p.type === 'escape').parts.find((p) => p.type === 'escape');
  assert.equal(D.toolPlane('pendulum', {}, w), D.layerMid(esc.layer));
  esc.layer = 4;
  assert.equal(D.toolPlane('pendulum', {}, w), D.layerMid(4));
  assert.equal(D.anchorZ(buildClock(), buildClock().pendulums[0]), D.layerMid(1));
  assert.equal(D.toolPlane('pendulum', {}, S.emptyWorld()), D.layerMid(0), 'no escape wheel yet: first layer');
});

// Where things sit in depth (the 3D view's z axis, in mm, growing towards the viewer), and the
// little bit of ray geometry needed to point at them. No DOM, no three.js: testable in Node.
//
// The model itself is flat: depth is only the six gear layers. This file decides how thick a
// layer looks and where the parts that have no layer (drum, pendulum, dial, hands) are shown.
import { LAYERS, WEIGHT_TOP, WEIGHT_H, escGeom, partRadius, bobPos } from './sim.js';

export const LAYER_PITCH = 24; // distance between two layers
export const GEAR_T = 7; // gear thickness: the rest of the pitch is air, so layers read as separate
const FRONT = LAYERS * LAYER_PITCH;
export const Z = {
  pend: -80, // pendulum rod and bob swing behind the movement, as in a real longcase clock
  drum0: -40, drum1: -8, // the drum sits behind the first layer
  front: FRONT, // everything in front of the last gear layer
  dial: FRONT + 2,
  hand: { hour: FRONT + 6, minute: FRONT + 9, second: FRONT + 12 },
};
export const HAND_T = 1.4;
export const BOB_R = 46; // grab radius of a pendulum bob

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** Back face of a gear on `layer` (0 = back). */
export const layerZ = (layer) => clamp(Math.round(+layer) || 0, 0, LAYERS - 1) * LAYER_PITCH;
/** Middle of a layer: the plane a gear of that layer is placed and dragged in. */
export const layerMid = (layer) => layerZ(layer) + GEAR_T / 2;

/** [back, front] of a part along z. */
export function partSpan(p) {
  if (p.type === 'gear') return [layerZ(p.layer), layerZ(p.layer) + GEAR_T];
  if (p.type === 'escape') return [layerZ(p.layer) + 1, layerZ(p.layer) + GEAR_T - 1];
  if (p.type === 'drum') return [Z.drum0, Z.drum1];
  return [Z.hand[p.style] ?? Z.front, (Z.hand[p.style] ?? Z.front) + HAND_T];
}

/**
 * [back, front] of an arbor's rod: just long enough to carry its parts, so that it does not
 * skewer wheels of other arbors that pass in front of or behind it. A sleeve is shorter still:
 * it starts at its own first part.
 */
export function rotorSpan(rotor) {
  let z0 = Infinity, z1 = -Infinity;
  for (const p of rotor.parts) { const [a, b] = partSpan(p); z0 = Math.min(z0, a); z1 = Math.max(z1, b); }
  if (z0 === Infinity) return rotor.host ? [layerZ(LAYERS - 2), Z.front] : [-4, GEAR_T + 4];
  return [z0 - 4, z1 + 4];
}

/**
 * Depth of an anchor: level with the escape wheel it reaches (pendulum `p`), or with any escape
 * wheel on the bench when `p` is not fitted yet. The pendulum itself hangs at Z.pend, joined to
 * its anchor by a rod.
 */
export function anchorZ(world, p = null) {
  let any = null;
  for (const r of world.rotors) for (const q of r.parts) {
    if (q.type !== 'escape') continue;
    any ??= q;
    if (p && Math.abs(Math.hypot(p.x - r.x, p.y - r.y) - escGeom(q.teeth).D) < 2) return layerMid(q.layer);
  }
  return layerMid(any ? any.layer : 0);
}

/** The plane a tool works in: where the cursor's ray is cut to get a bench position. */
export function toolPlane(tool, opts = {}, world = null) {
  if (tool === 'gear' || tool === 'escape') return layerMid(opts.layer);
  if (tool === 'drum') return (Z.drum0 + Z.drum1) / 2;
  if (tool === 'pendulum') return world ? anchorZ(world) : layerMid(0);
  if (tool === 'hand') return Z.hand[opts.hand] ?? Z.front;
  if (tool === 'dial') return Z.dial;
  return Z.front; // sleeve
}

/** Point where a ray (origin o, direction d) crosses the plane z = `z`, or null if it never does. */
export function rayAtZ(o, d, z) {
  if (Math.abs(d.z) < 1e-9) return null;
  const t = (z - o.z) / d.z;
  return t > 0 ? { x: o.x + t * d.x, y: o.y + t * d.y, z, t } : null;
}

/**
 * Closest approach between a ray and an arbor's axis (the segment x, y fixed, z in [z0, z1]).
 * Returns { dist, t, z }: how far the ray passes from the rod, how far along the ray, and where
 * along the rod.
 */
export function rayToAxis(o, d, x, y, z0, z1) {
  const dd = d.x * d.x + d.y * d.y + d.z * d.z;
  const wx = o.x - x, wy = o.y - y;
  const dxy = d.x * d.x + d.y * d.y;
  let s;
  if (dxy < 1e-12) s = clamp(o.z, z0, z1); // looking straight down the axis
  else s = clamp(o.z - ((wx * d.x + wy * d.y) / dxy) * d.z, z0, z1); // where the ray is closest to the axis line
  const t = Math.max(0, -(wx * d.x + wy * d.y + (o.z - s) * d.z) / dd);
  return { dist: Math.hypot(wx + t * d.x, wy + t * d.y, o.z + t * d.z - s), t, z: s };
}

/**
 * The arbor a ray points at, for mounting a part on it: the rod the ray passes closest to,
 * within `reach` mm. `spanOf` gives each rotor's [back, front].
 */
export function rotorOnRay(rotors, o, d, reach, spanOf = rotorSpan) {
  let best = null;
  for (const r of rotors) {
    const [z0, z1] = spanOf(r);
    const h = rayToAxis(o, d, r.x, r.y, z0, z1);
    // a sleeve wins over the arbor it rides on, as in edit.rotorNear
    if (h.dist <= reach && (!best || h.dist < best.dist - 1e-6 || (r.host && h.dist <= best.dist + 1e-6))) best = { rotor: r, ...h };
  }
  return best;
}

/**
 * Everything a ray goes through, nearest first: what the player sees is what they pick.
 * Hits are { kind: 'rotor' | 'pend' | 'bob' | 'dial', obj, part, z, t }; `z` is the depth of the
 * hit, which is the plane a drag of that thing then moves in. `tol` is the grab radius (mm) for
 * thin things: a bare rod, an anchor pivot.
 */
export function pickRay(world, o, d, tol = 7) {
  const hits = [];
  const at = (z) => rayAtZ(o, d, z);
  const off = (q, c) => Math.hypot(q.x - c.x, q.y - c.y);
  for (const p of world.pendulums) {
    const qb = at(Z.pend), qa = at(anchorZ(world, p));
    if (qb && off(qb, bobPos(p)) < BOB_R) hits.push({ kind: 'bob', obj: p, part: null, z: Z.pend, t: qb.t });
    if (qa && off(qa, p) < Math.max(12, tol)) hits.push({ kind: 'pend', obj: p, part: null, z: qa.z, t: qa.t });
  }
  for (const r of world.rotors) {
    let best = null;
    const take = (q, part) => { if (q && (!best || q.t < best.t)) best = { t: q.t, z: q.z, part }; };
    for (const p of r.parts) {
      if (p.type === 'gear' || p.type === 'escape') {
        const q = at(partSpan(p)[1]);
        if (q && off(q, r) <= partRadius(p)) take(q, p);
      } else if (p.type === 'drum') {
        const q = at(Z.drum1), m = at((Z.drum0 + Z.drum1) / 2);
        const wx = r.x + p.dir * p.radius, top = r.y + WEIGHT_TOP + Math.min(p.cordOut, p.drop);
        if (q && off(q, r) <= p.radius + 4) take(q, p);
        else if (m && Math.abs(m.x - wx) < 30 && m.y > top && m.y < top + WEIGHT_H) take(m, p);
      }
    }
    if (!best) {
      const [z0, z1] = rotorSpan(r), a = rayToAxis(o, d, r.x, r.y, z0, z1);
      if (a.dist <= Math.max(6, tol)) best = { t: a.t, z: a.z, part: null };
    }
    if (best) hits.push({ kind: 'rotor', obj: r, part: best.part, z: best.z, t: best.t });
  }
  for (const dl of world.dials) {
    const q = at(Z.dial);
    if (!q) continue;
    const dd = off(q, dl);
    if (dd <= dl.radius && dd >= dl.radius * (dl.style === 'seconds' ? 0.7 : 0.82)) hits.push({ kind: 'dial', obj: dl, part: null, z: Z.dial, t: q.t });
  }
  return hits.sort((a, b) => a.t - b.t);
}

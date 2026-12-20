// Editing operations on a world: where a part would land, snapping, dragging, saving.
// No DOM: app.js feeds it pointer positions (already in world mm) and the palette options,
// so every placement rule the player meets can be exercised in Node.
import * as S from './sim.js';

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export const DIAL_RADIUS = { hours: 215, seconds: 26 };
export const PART_TOOLS = ['gear', 'escape', 'drum', 'hand']; // tools that put a part on an arbor
export const TOOLS = [...PART_TOOLS, 'sleeve', 'pendulum', 'dial'];

/** Arbor under the cursor to mount a part on (a sleeve wins over the arbor it rides on). */
export function rotorNear(world, pt, zoom = 1) {
  const rad = Math.max(7, 10 / zoom);
  let best = null;
  for (const r of world.rotors) if (dist(pt, r) <= rad && (!best || r.host)) best = r;
  return best;
}

/**
 * Snap a position so the given gears ({ r: pitch radius, layer }) mesh with neighbours on the
 * same layer. Close to two candidate meshes at once, it lands on the point that satisfies both.
 * `exclude` holds the ids of the rotors being moved. Returns null when nothing is in reach.
 */
export function snapGears(world, pt, gears, exclude = new Set(), zoom = 1) {
  const snapD = Math.max(5, 14 / zoom), circles = [];
  for (const o of world.rotors) {
    if (exclude.has(o.id)) continue;
    for (const op of o.parts) if (op.type === 'gear') for (const g of gears) if (g.layer === op.layer) circles.push({ x: o.x, y: o.y, r: g.r + S.pitchR(op.teeth) });
  }
  const near = circles.map((c) => ({ c, d: Math.abs(dist(pt, c) - c.r) })).filter((o) => o.d < snapD).sort((a, b) => a.d - b.d).slice(0, 4);
  if (!near.length) return null;
  let best = null, bd = snapD * 1.6;
  for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
    for (const q of S.circleIntersections(near[i].c, near[j].c)) { const d = dist(q, pt); if (d < bd) { bd = d; best = q; } }
  }
  if (best) return best;
  const c = near[0].c, a = Math.atan2(pt.y - c.y, pt.x - c.x);
  return { x: c.x + c.r * Math.cos(a), y: c.y + c.r * Math.sin(a) };
}

/** Snap an anchor pivot to the right distance from an escape wheel (and straight above it when close). */
export function snapPend(world, pt, zoom = 1) {
  const snapD = Math.max(6, 16 / zoom);
  for (const r of world.rotors) for (const p of r.parts) {
    if (p.type !== 'escape') continue;
    const D = S.escGeom(p.teeth).D;
    if (Math.abs(dist(pt, r) - D) >= snapD) continue;
    let a = Math.atan2(pt.y - r.y, pt.x - r.x);
    if (Math.abs(a + Math.PI / 2) < 0.14) a = -Math.PI / 2;
    return { x: r.x + D * Math.cos(a), y: r.y + D * Math.sin(a) };
  }
  return null;
}

/** A new part as the palette describes it. opts: { teeth, layer, hand }. */
export function makePart(type, w, opts = {}) {
  const layer = clamp(Math.round(+opts.layer) || 0, 0, S.LAYERS - 1);
  if (type === 'gear') return S.mkGear(w, clamp(Math.round(+opts.teeth) || 32, 6, 144), layer);
  if (type === 'escape') return S.mkEscape(w, 30, layer, 1);
  if (type === 'drum') return S.mkDrum(w);
  return S.mkHand(w, opts.hand || 'minute');
}

/**
 * Where would `tool` land if the player clicked at `pt`? This is the preview drawn under the
 * cursor, and exactly what place() commits. opts: { teeth, layer, hand, dial }.
 *   mount   - the arbor (or sleeve) the part would be added to, if any
 *   snapped - true when x/y were pulled onto a mesh distance or an anchor position
 */
export function ghostFor(world, tool, pt, opts = {}, zoom = 1) {
  const g = { tool, x: pt.x, y: pt.y, mount: null, part: null, snapped: false };
  const near = rotorNear(world, pt, zoom);
  if (PART_TOOLS.includes(tool)) {
    g.part = makePart(tool, { nextId: 0 }, opts);
    if (near) g.mount = near;
    else if (tool === 'gear') {
      const s = snapGears(world, pt, [{ r: S.pitchR(g.part.teeth), layer: g.part.layer }], new Set(), zoom);
      if (s) Object.assign(g, s, { snapped: true });
    }
  } else if (tool === 'sleeve') {
    // one sleeve per arbor, and never a sleeve on a sleeve
    const base = near && (near.host ? world.rotors.find((r) => r.id === near.host) : near);
    g.mount = base && !world.rotors.some((r) => r.host === base.id) ? base : null;
  } else if (tool === 'pendulum') {
    const s = snapPend(world, pt, zoom);
    if (s) Object.assign(g, s, { snapped: true });
  } else if (tool === 'dial') {
    g.mount = near;
    g.style = opts.dial === 'seconds' ? 'seconds' : 'hours';
    g.radius = DIAL_RADIUS[g.style];
  }
  return g;
}

/**
 * Bring every train to rest, as a hand reaching into the works would. Used when an escapement
 * is fitted: a train whirling at full runaway speed would otherwise slam into the pallets and
 * kick the pendulum into motion, and the player would never see the clock simply lock.
 */
export function stopTrains(world) {
  for (const r of world.rotors) r.omega = 0;
}

/** A sleeve needs an arbor to ride on; everything else can go anywhere. */
export const canPlace = (ghost) => !!ghost && TOOLS.includes(ghost.tool) && (ghost.tool !== 'sleeve' || !!ghost.mount);

/** Commit a ghost to the world. Returns what to select ({ kind, obj }), or null if it cannot be placed. */
export function place(world, ghost) {
  if (!canPlace(ghost)) return null;
  const g = ghost, t = g.tool;
  if (g.part) {
    const r = g.mount || S.addRotor(world, g.x, g.y, []);
    r.parts.push({ ...g.part, id: world.nextId++ });
    if (t === 'escape') stopTrains(world);
    return { kind: 'rotor', obj: r };
  }
  if (t === 'sleeve') return { kind: 'rotor', obj: S.addRotor(world, g.mount.x, g.mount.y, [], g.mount.id) };
  if (t === 'pendulum') {
    stopTrains(world);
    return { kind: 'pend', obj: S.mkPendulum(world, g.x, g.y) };
  }
  const at = g.mount || g;
  return { kind: 'dial', obj: S.mkDial(world, at.x, at.y, g.radius, g.style) };
}

/**
 * Drag something to `target`:
 *   rotor - the arbor moves with its sleeve, snapping so any of their gears mesh
 *   pend  - the anchor pivot snaps to an escape wheel
 *   dial  - centres on an arbor when dropped near one
 */
export function dragTo(world, kind, obj, target, zoom = 1) {
  if (kind === 'rotor') {
    const base = (obj.host && world.rotors.find((r) => r.id === obj.host)) || obj;
    const stack = world.rotors.filter((r) => r === base || r.host === base.id);
    const gears = stack.flatMap((r) => r.parts.filter((p) => p.type === 'gear').map((p) => ({ r: S.pitchR(p.teeth), layer: p.layer })));
    const s = snapGears(world, target, gears, new Set(stack.map((r) => r.id)), zoom) || target;
    S.moveRotor(world, base, s.x, s.y);
  } else if (kind === 'pend') {
    const snap = snapPend(world, target, zoom), s = snap || target;
    obj.x = s.x; obj.y = s.y;
    if (snap) stopTrains(world);
  } else {
    const near = rotorNear(world, target, zoom);
    obj.x = near ? near.x : target.x;
    obj.y = near ? near.y : target.y;
  }
}

/** Delete an arbor (with its sleeve), a pendulum or a dial. */
export function remove(world, kind, obj) {
  if (kind === 'rotor') S.removeRotor(world, obj);
  else if (kind === 'pend') world.pendulums = world.pendulums.filter((p) => p !== obj);
  else world.dials = world.dials.filter((d) => d !== obj);
}

/** Rewind every weight. */
export function windUp(world) {
  for (const r of world.rotors) for (const p of r.parts) if (p.type === 'drum') p.cordOut = 0;
}

/** Slip every hand round to 12 without touching the train, like setting a real clock. */
export function setHands12(world) {
  for (const r of world.rotors) for (const p of r.parts) if (p.type === 'hand') p.offset = -r.angle;
}

// ---------------------------------------------------------------- save format

/**
 * The save format is the world itself, minus run-time scratch: keys starting with "_",
 * `held` (a bob in the player's hand) and `periods` (rate measurements).
 */
export const serialize = (world) => JSON.stringify(world, (k, v) => (k[0] === '_' || k === 'held' || k === 'periods' ? undefined : v));

/** Parse a saved world. Returns null for anything that is not a version-1 world. */
export function parseWorld(text) {
  try {
    const w = JSON.parse(text);
    if (w && w.version === 1 && Array.isArray(w.rotors) && Array.isArray(w.pendulums) && Array.isArray(w.dials)) return w;
  } catch { /* not JSON */ }
  return null;
}

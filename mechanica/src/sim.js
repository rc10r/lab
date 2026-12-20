// Mechanica — model + physics core. No DOM: runs in the browser and in Node.
//
// Conventions
//   positions: millimetres, y points DOWN (like the screen), gravity is +y
//   angles:    radians, positive = clockwise on screen
//   physics:   SI units internally (m, kg, s, N·m)
//
// How the simulation works
//   * Every rotor (arbor or sleeve) carries parts: gears, an escape wheel, a drum, hands.
//   * Meshing gears tie rotors together with a fixed ratio, so each connected gear train
//     has ONE degree of freedom. We integrate that single coordinate per train with the
//     train's reflected inertia, friction and the torque of any hanging weight.
//   * The pendulum is its own body. The anchor escapement couples it to the escape wheel
//     through a one-sided contact constraint (tooth against pallet) solved with impulses:
//     dead "locking" faces hold the wheel, slanted "impulse" faces let the wheel push the
//     pendulum. Nothing is scripted: the tick, the drop and the rate all emerge from that.

export const G = 9.80665;
export const DT = 0.001; // fixed physics step, seconds
export const MODULE = 2.5; // gear module: pitch diameter (mm) = MODULE * teeth
export const MESH_TOL = 0.5; // mm of centre-distance error tolerated for a mesh
export const ANCHOR_TOL = 1.5; // mm tolerance for anchor pivot placement
export const LAYERS = 6;
export const WEIGHT_TOP = 90; // mm from drum centre to weight top when fully wound
export const WEIGHT_H = 140;
export const HAND_PERIOD = { second: 60, minute: 3600, hour: 43200 }; // s per turn
const TAU = Math.PI * 2;
const LOCK = (1.5 * Math.PI) / 180; // pendulum half-angle of the impulse zone

const BRASS = 8500; // kg/m^3
const PIVOT_COULOMB = 2e-5; // N·m dry friction per rotor
const PIVOT_VISCOUS = 2e-5; // N·m·s viscous drag per rotor

/**
 * Is this drum's weight resting on the floor? For read-outs and hints only: the physics uses
 * the exact `cordOut < drop`, but a swinging pendulum can bounce the cord back by a few
 * micrometres, so anything that talks to the player needs a little slack.
 */
export const onFloor = (drum) => drum.cordOut >= drum.drop - 0.5;

export const pitchR = (teeth) => (MODULE * teeth) / 2;
export const tipR = (teeth) => pitchR(teeth) + MODULE * 0.9;
/** Outer radius of a part as drawn and as clicked. */
export function partRadius(p) {
  if (p.type === 'gear') return tipR(p.teeth);
  if (p.type === 'escape') return 1.2 * p.teeth;
  if (p.type === 'drum') return p.radius + 4;
  return 6;
}
/** Centre of a pendulum's bob. */
export const bobPos = (p) => ({ x: p.x - p.length * Math.sin(p.theta), y: p.y + p.length * Math.cos(p.theta) });

/** Geometry of an escape wheel and the anchor that fits it. */
export function escGeom(teeth) {
  const p = TAU / teeth; // tooth pitch
  const span = Math.max(1, Math.round(teeth / 4 - 0.5)) + 0.5; // teeth spanned by the anchor
  const alpha = (span * p) / 2; // half-angle between pallets, seen from the wheel
  const R = 1.2 * teeth; // tip radius, mm
  return {
    p,
    h: p / 2, // wheel advance per beat
    delta: 0.75 * (p / 2), // wheel advance while on an impulse face ("lift")
    c: LOCK,
    alpha,
    R,
    D: R / Math.cos(alpha), // pivot distance: arms are tangent to the wheel
    lt: R * Math.tan(alpha), // arm length, pivot -> pallet
  };
}

// ---------------------------------------------------------------- model helpers

export function emptyWorld() {
  return { version: 1, nextId: 1, tick: 0, time: 0, rotors: [], pendulums: [], dials: [] };
}
export const mkGear = (w, teeth = 32, layer = 0) => ({ id: w.nextId++, type: 'gear', teeth, layer, phase: 0 });
export const mkEscape = (w, teeth = 30, layer = 1, dir = 1) => ({ id: w.nextId++, type: 'escape', teeth, layer, dir, phase: 0 });
export const mkDrum = (w, o = {}) => ({ id: w.nextId++, type: 'drum', radius: 20, mass: 5, dir: -1, cordOut: 0, drop: 700, ...o });
export const mkHand = (w, style = 'minute', length) => ({
  id: w.nextId++, type: 'hand', style, length: length ?? { hour: 112, minute: 168, second: 24 }[style],
});
export function addRotor(w, x, y, parts = [], host = null) {
  const r = { id: w.nextId++, x, y, host, angle: 0, omega: 0, parts };
  w.rotors.push(r);
  return r;
}
export function mkPendulum(w, x, y, o = {}) {
  const p = { id: w.nextId++, x, y, length: 993.6, bobMass: 1, q: 600, theta: 0, omega: 0, ...o };
  w.pendulums.push(p);
  return p;
}
export function mkDial(w, x, y, radius = 215, style = 'hours') {
  const d = { id: w.nextId++, x, y, radius, style };
  w.dials.push(d);
  return d;
}
/** Move an arbor together with any sleeve riding on it. */
export function moveRotor(w, rotor, x, y) {
  const base = rotor.host ? w.rotors.find((r) => r.id === rotor.host) || rotor : rotor;
  for (const r of w.rotors) if (r === base || r.host === base.id) { r.x = x; r.y = y; }
}
export function removeRotor(w, rotor) {
  w.rotors = w.rotors.filter((r) => r !== rotor && r.host !== rotor.id);
}
export function circleIntersections(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy);
  if (d < 1e-9 || d > a.r + b.r || d < Math.abs(a.r - b.r)) return [];
  const t = (a.r * a.r - b.r * b.r + d * d) / (2 * d);
  const hh = Math.sqrt(Math.max(0, a.r * a.r - t * t));
  const mx = a.x + (dx * t) / d, my = a.y + (dy * t) / d;
  return [
    { x: mx - (dy * hh) / d, y: my + (dx * hh) / d },
    { x: mx + (dy * hh) / d, y: my - (dx * hh) / d },
  ];
}

function partInertia(p) {
  const disk = (rmm, thick, fill) => {
    const r = rmm / 1000, m = BRASS * Math.PI * r * r * thick * fill;
    return 0.5 * m * r * r;
  };
  if (p.type === 'gear') return disk(pitchR(p.teeth), 0.003, p.teeth >= 24 ? 0.45 : 1);
  if (p.type === 'escape') return disk(1.2 * p.teeth, 0.002, 0.35);
  if (p.type === 'drum') return disk(p.radius, 0.05, 0.3);
  return 1e-7;
}

// ---------------------------------------------------------------- compile

/**
 * Analyse the world: find meshes and collisions, reduce every gear train to one
 * coordinate, pair anchors with escape wheels. Call again after any edit.
 */
export function compile(world) {
  const rotors = world.rotors.slice();
  const n = rotors.length;
  const gears = [];
  rotors.forEach((r, ri) => r.parts.forEach((p) => {
    if (p.type === 'gear') gears.push({ ri, r, p, rad: pitchR(p.teeth), links: [] });
  }));

  const meshes = [], collisions = [];
  for (let i = 0; i < gears.length; i++) {
    for (let j = i + 1; j < gears.length; j++) {
      const a = gears[i], b = gears[j];
      if (a.ri === b.ri || a.p.layer !== b.p.layer) continue;
      const d = Math.hypot(a.r.x - b.r.x, a.r.y - b.r.y), t = a.rad + b.rad;
      if (Math.abs(d - t) <= MESH_TOL) { meshes.push({ a, b }); a.links.push(b); b.links.push(a); }
      else if (d < t - MESH_TOL) collisions.push({ a, b });
    }
  }

  // Gear trains: BFS over rotors, k[i] = speed of rotor i relative to its train's reference.
  const adj = rotors.map(() => []);
  for (const { a, b } of meshes) {
    const ratio = -a.p.teeth / b.p.teeth;
    adj[a.ri].push({ to: b.ri, ratio });
    adj[b.ri].push({ to: a.ri, ratio: 1 / ratio });
  }
  const groupOf = new Array(n).fill(-1), k = new Array(n).fill(1), groups = [];
  for (let s = 0; s < n; s++) {
    if (groupOf[s] >= 0) continue;
    const g = { id: groups.length, members: [s], jammed: null, q: 0, qd: 0, Q: 0, J: 0, F: 0, B: 0, Jeff: 1, drums: [], escs: [] };
    groupOf[s] = g.id;
    for (let qi = 0; qi < g.members.length; qi++) {
      const from = g.members[qi];
      for (const e of adj[from]) {
        const kk = k[from] * e.ratio;
        if (groupOf[e.to] < 0) { groupOf[e.to] = g.id; k[e.to] = kk; g.members.push(e.to); }
        else if (Math.abs(k[e.to] - kk) > 1e-9 * Math.max(1, Math.abs(kk))) g.jammed = 'ratio';
      }
    }
    groups.push(g);
  }
  for (const { a, b } of collisions) {
    groups[groupOf[a.ri]].jammed ??= 'collision';
    groups[groupOf[b.ri]].jammed ??= 'collision';
  }
  for (const g of groups) {
    let mom = 0, Jm = 0; // generalised momentum and inertia of the train as it stands
    for (const ri of g.members) {
      const r = rotors[ri], kk = k[ri];
      let I = 2e-7, Iw = 0;
      for (const p of r.parts) {
        I += partInertia(p);
        if (p.type === 'drum') {
          const rm = p.radius / 1000;
          g.drums.push({ part: p, rotor: r, tau: p.dir * p.mass * G * rm * kk, inertia: p.mass * rm * rm * kk * kk, kr: p.dir * p.radius * kk });
          if (p.cordOut < p.drop) Iw += p.mass * rm * rm; // a hanging weight moves with its drum
        }
      }
      g.J += I * kk * kk;
      g.F += PIVOT_COULOMB * Math.abs(kk);
      g.B += PIVOT_VISCOUS * kk * kk;
      mom += (I + Iw) * kk * (r.omega || 0);
      Jm += (I + Iw) * kk * kk;
    }
    // Rotors that were already turning together keep their speed exactly. Parts that have just
    // been coupled (a new gear meshed into a spinning train) share momentum instead of
    // instantly taking on the train's speed.
    g.qd = mom / Jm;
    g.Jeff = g.J;
  }

  // Visual tooth phases so that meshing teeth interleave (purely cosmetic, but it matters).
  const phased = new Set();
  for (const root of gears) {
    if (phased.has(root)) continue;
    root.p.phase ??= 0;
    phased.add(root);
    const queue = [root];
    while (queue.length) {
      const A = queue.shift();
      for (const B of A.links) {
        if (phased.has(B)) continue;
        const pA = TAU / A.p.teeth, pB = TAU / B.p.teeth;
        const beta = Math.atan2(B.r.y - A.r.y, B.r.x - A.r.x);
        const tA = (beta - (A.r.angle + A.p.phase)) / pA;
        const thB = beta + Math.PI - pB * (0.5 - tA);
        B.p.phase = (((thB - B.r.angle) % pB) + pB) % pB;
        phased.add(B);
        queue.push(B);
      }
    }
  }

  // Pendulums + escapements.
  for (const p of world.pendulums) {
    const L = p.length / 1000;
    p._I = p.bobMass * L * L;
    p._gl = G / L;
    p._damp = Math.sqrt(G / L) / p.q;
    p._prev ??= p.theta;
    p._max ??= 0;
    p.periods ??= [];
    p.amp ??= Math.abs(p.theta);
  }
  const escs = [], used = new Set();
  rotors.forEach((r, ri) => {
    for (const part of r.parts) {
      if (part.type !== 'escape') continue;
      const geom = escGeom(part.teeth);
      let best = null, bestErr = ANCHOR_TOL;
      for (const p of world.pendulums) {
        const err = Math.abs(Math.hypot(p.x - r.x, p.y - r.y) - geom.D);
        if (!used.has(p) && err <= bestErr) { best = p; bestErr = err; }
      }
      if (!best) continue;
      used.add(best);
      const dir = part.dir;
      const gamma = Math.atan2(best.y - r.y, best.x - r.x);
      const Ain = gamma - dir * geom.alpha, Aout = gamma + dir * geom.alpha;
      // sigma maps the pendulum's screen angle onto the model angle (positive = entry pallet in).
      const tx = r.x + geom.R * Math.cos(Ain), ty = r.y + geom.R * Math.sin(Ain);
      const radial = -(ty - best.y) * (tx - r.x) + (tx - best.x) * (ty - r.y);
      const sigma = radial < 0 ? 1 : -1;
      part.phase ??= 0;
      let s0 = dir * (r.angle + part.phase - Ain);
      const nb = Math.floor(s0 / geom.h + 1e-9);
      // If the tooth would start inside a pallet, slip the wheel's (free) phase instead of the train.
      const rel = s0 - nb * geom.h, sgn = nb & 1 ? -1 : 1;
      const lift = Math.min(geom.delta, Math.max(0, (geom.delta * (geom.c - sgn * sigma * best.theta)) / (2 * geom.c)));
      if (rel <= geom.delta && rel > lift) { part.phase -= dir * (rel - lift); s0 -= rel - lift; }
      const g = groups[groupOf[ri]];
      const e = { g, ke: dir * k[ri], s0, n: nb, geom, part, rotor: r, pend: best, sigma, Ain, Aout, backward: false };
      g.escs.push(e);
      escs.push(e);
    }
  });

  return { world, rotors, groups, groupOf, k, a0: rotors.map((r) => r.angle), gears, meshes, collisions, escs, events: [] };
}

// ---------------------------------------------------------------- step

/** Advance the simulation by nSteps fixed steps of DT. */
export function step(c, nSteps) {
  const w = c.world, groups = c.groups, pends = w.pendulums, escs = c.escs, dt = DT;
  const ng = groups.length, np = pends.length, ne = escs.length;
  for (let it = 0; it < nSteps; it++) {
    // 1. forces -> velocities
    for (let i = 0; i < ng; i++) {
      const g = groups[i];
      if (g.jammed) { g.qd = 0; g.Jeff = Infinity; continue; }
      let Q = 0, J = g.J;
      const ds = g.drums;
      for (let j = 0; j < ds.length; j++) {
        const d = ds[j];
        if (d.part.cordOut < d.part.drop) { Q += d.tau; J += d.inertia; }
      }
      g.Q = Q;
      let v = (g.qd + (Q / J) * dt) / (1 + (g.B / J) * dt);
      const fr = (g.F / J) * dt;
      v = v > fr ? v - fr : v < -fr ? v + fr : 0;
      g.qd = v;
      g.Jeff = J;
    }
    for (let i = 0; i < np; i++) {
      const p = pends[i];
      if (p.held) { p.omega = 0; continue; }
      p.omega += (-p._gl * Math.sin(p.theta) - p._damp * p.omega) * dt;
    }

    // 2. escapement contacts (tooth against pallet)
    for (let i = 0; i < ne; i++) {
      const e = escs[i], g = e.g, p = e.pend, gm = e.geom, h = gm.h;
      const s = e.s0 + e.ke * g.q;
      while (s >= (e.n + 1) * h) e.n++;
      const rel = s - e.n * h;
      if (rel < -0.3 * h) {
        // driven backwards: the tooth backs foul the pallets
        if (e.ke * g.qd < 0) g.qd = 0;
        if (!g.jammed) g.q += (-0.3 * h - rel) / e.ke;
        // "backward" means the train drives the wheel the wrong way. A swinging pendulum can
        // also nudge an undriven wheel back to this stop (weight on the floor): that is not it.
        e.backward = e.ke * g.Q < 0;
        continue;
      }
      // The stop above parks the tooth exactly on the limit, so only clear the flag once the
      // wheel has really moved forward again or the drive is gone (otherwise it would flicker
      // on alternate steps).
      if (e.backward && (rel > -0.25 * h || e.ke * g.Q >= 0)) e.backward = false;
      if (rel > gm.delta + 1e-9) continue; // tooth already past this pallet: dropping
      const sgn = e.n & 1 ? -1 : 1; // even beat: entry pallet, odd: exit pallet
      const th = e.sigma * p.theta;
      let lift = (gm.delta * (gm.c - sgn * th)) / (2 * gm.c);
      let Lp = (-sgn * gm.delta) / (2 * gm.c);
      if (lift <= 0) { lift = 0; Lp = 0; } // dead (locking) face
      if (lift >= gm.delta || rel < lift - 1e-9) continue; // released, or not touching
      const invJe = (e.ke * e.ke) / g.Jeff, invIp = p.held ? 0 : 1 / p._I;
      const vrel = e.ke * g.qd - Lp * e.sigma * p.omega;
      const den = invJe + Lp * Lp * invIp;
      if (vrel > 0 && den > 0) {
        const lam = vrel / den;
        g.qd -= (lam * e.ke) / g.Jeff;
        p.omega += e.sigma * lam * Lp * invIp;
        if (vrel > 0.2 && c.events.length < 64) c.events.push({ parity: e.n & 1, v: vrel });
      }
      if (rel > lift) {
        if (!g.jammed) g.q -= (rel - lift) / e.ke;
        else if (Lp !== 0 && !p.held) p.theta = e.sigma * sgn * (gm.c - (rel * 2 * gm.c) / gm.delta);
      }
    }

    // 3. velocities -> positions
    for (let i = 0; i < ng; i++) {
      const g = groups[i], v = g.qd;
      if (v === 0) continue;
      g.q += v * dt;
      const ds = g.drums;
      for (let j = 0; j < ds.length; j++) {
        const part = ds[j].part;
        if (part.cordOut < part.drop || ds[j].kr * v < 0) {
          const co = part.cordOut + ds[j].kr * v * dt;
          part.cordOut = co < 0 ? 0 : co;
        }
      }
    }
    w.tick++;
    w.time = w.tick * dt;
    for (let i = 0; i < np; i++) {
      const p = pends[i];
      if (!p.held) p.theta += p.omega * dt;
      const a = p.theta < 0 ? -p.theta : p.theta;
      if (a > p._max) p._max = a;
      if (p._prev < 0 && p.theta >= 0) {
        // upward zero crossing: measure the period precisely by interpolation
        const tc = w.time - (dt * p.theta) / (p.theta - p._prev);
        if (p._cross != null && !p.held) {
          p.periods.push(tc - p._cross);
          if (p.periods.length > 16) p.periods.shift();
        }
        p._cross = tc;
        p.amp = p._max;
        p._max = 0;
      }
      p._prev = p.theta;
    }
  }
}

/** Write the reduced train coordinates back to every rotor (for drawing / editing). */
export function sync(c) {
  for (let i = 0; i < c.rotors.length; i++) {
    const g = c.groups[c.groupOf[i]];
    c.rotors[i].angle = c.a0[i] + c.k[i] * g.q;
    c.rotors[i].omega = c.k[i] * g.qd;
  }
}

// ---------------------------------------------------------------- read-outs

const frac = (x) => x - Math.floor(x);

/** What time do the hands show? Returns null if there are no hands. */
export function readClock(world) {
  const a = {};
  for (const r of world.rotors) for (const p of r.parts) if (p.type === 'hand' && a[p.style] == null) a[p.style] = frac((r.angle + (p.offset || 0)) / TAU + 1e-9);
  if (a.hour == null && a.minute == null && a.second == null) return null;
  const sec = a.second != null ? a.second * 60 : null;
  let min = a.minute != null ? a.minute * 60 : null;
  if (min != null) min = sec != null ? (((Math.round(min - sec / 60) % 60) + 60) % 60) : Math.floor(min);
  let hour = a.hour != null ? a.hour * 12 : null;
  if (hour != null) hour = min != null ? (((Math.round(hour - min / 60) % 12) + 12) % 12) : Math.floor(hour);
  return { hour, min, sec: sec != null ? Math.floor(sec) : null };
}

/** Beat period, swing and how fast/slow the clock runs (seconds per day). */
export function clockStats(c) {
  const e = c.escs[0];
  if (!e) return null;
  const p = e.pend, out = { amp: p.amp, period: null, rate: null, hand: null };
  if (p.periods.length < 2) return out;
  out.period = p.periods.reduce((s, x) => s + x, 0) / p.periods.length;
  const ri = c.rotors.indexOf(e.rotor), g = c.groupOf[ri];
  for (const style of ['minute', 'second', 'hour']) {
    const hi = c.rotors.findIndex((r, i) => c.groupOf[i] === g && r.parts.some((q) => q.type === 'hand' && q.style === style));
    if (hi < 0) continue;
    // one escape tooth passes per pendulum period
    const shown = ((e.geom.p * Math.abs(c.k[hi] / c.k[ri])) / TAU) * HAND_PERIOD[style];
    out.rate = (shown / out.period - 1) * 86400;
    out.hand = style;
    break;
  }
  return out;
}

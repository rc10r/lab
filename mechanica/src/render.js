// Canvas renderer. Pure drawing: reads the world + compiled sim, never mutates them.
import { pitchR, tipR, MODULE, escGeom, WEIGHT_TOP, WEIGHT_H, partRadius, bobPos } from './sim.js';

export { partRadius, bobPos };
const TAU = Math.PI * 2;
// one shade per layer, back (dark) to front (light): wheels are brass, pinions steel
export const BRASS = ['#86662a', '#9c7930', '#b38c3a', '#c69e47', '#d6b058', '#e4c36e'];
export const STEEL = ['#6c737b', '#7d858e', '#8f97a1', '#a1aab4', '#b3bcc6', '#c5ced8'];
const INK = '#1b1710';
const ACCENT = '#5ad1c0';
const DANGER = '#ff5d5d';

const gearCache = new Map(), escCache = new Map();

function wheelPath(outline) {
  const p = new Path2D();
  outline.pts.forEach(([rad, ang], j) => {
    const x = rad * Math.cos(ang), y = rad * Math.sin(ang);
    if (j === 0) p.moveTo(x, y); else p.lineTo(x, y);
  });
  p.closePath();
  for (const w of wheelWindows(outline.r, outline.rim)) {
    p.moveTo(w.ri * Math.cos(w.a0 + w.eo), w.ri * Math.sin(w.a0 + w.eo));
    p.arc(0, 0, w.ri, w.a0 + w.eo, w.a1 - w.eo);
    p.arc(0, 0, w.rh, w.a1 - w.ei, w.a0 + w.ei, true);
    p.closePath();
  }
  return p;
}
function gearPath(teeth) {
  if (!gearCache.has(teeth)) gearCache.set(teeth, wheelPath(gearOutline(teeth)));
  return gearCache.get(teeth);
}
function escapePath(teeth) {
  if (!escCache.has(teeth)) escCache.set(teeth, wheelPath(escapeOutline(teeth)));
  return escCache.get(teeth);
}

/** Outline of a gear as [radius, angle] points, one tooth after another. Shared with the 3D view. */
export function gearOutline(teeth) {
  const r = pitchR(teeth), ro = tipR(teeth), rr = r - MODULE * 1.15, pt = TAU / teeth, out = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * pt;
    out.push([rr, a - 0.28 * pt], [ro, a - 0.12 * pt], [ro, a + 0.12 * pt], [rr, a + 0.28 * pt]);
  }
  return { pts: out, r, rim: teeth >= 24 ? rr - Math.max(4, r * 0.11) : 0 };
}
/** Outline of an escape wheel (teeth lean towards +angle). */
export function escapeOutline(teeth) {
  const { R, p: pt } = escGeom(teeth), rr = R * 0.78, out = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * pt;
    out.push([rr, a - 0.6 * pt], [R, a], [rr, a - 0.1 * pt]);
  }
  return { pts: out, r: R, rim: rr - Math.max(3, R * 0.1) };
}
/** Spoke windows of a wheel of radius r: [{ a0, a1, ri, rh, eo, ei }], empty when there is no room. */
export function wheelWindows(r, rimInner) {
  const rh = Math.max(7, r * 0.2), ri = rimInner, out = [];
  if (!ri || ri - rh < 7) return out;
  const nS = r > 70 ? 5 : 4, sw = Math.max(2, r * 0.045);
  for (let i = 0; i < nS; i++) out.push({ a0: (i * TAU) / nS, a1: ((i + 1) * TAU) / nS, ri, rh, eo: Math.asin(sw / ri), ei: Math.asin(sw / rh) });
  return out;
}

export function draw(ctx, s) {
  const { world: w, c, view: v } = s;
  const px = 1 / v.zoom; // one screen pixel in world units
  ctx.setTransform(v.dpr, 0, 0, v.dpr, 0, 0);
  ctx.fillStyle = '#14161b';
  ctx.fillRect(0, 0, v.w, v.h);
  drawGrid(ctx, v);
  ctx.setTransform(v.dpr * v.zoom, 0, 0, v.dpr * v.zoom, v.dpr * (v.w / 2 - v.x * v.zoom), v.dpr * (v.h / 2 - v.y * v.zoom));
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const escOf = new Map(c.escs.map((e) => [e.pend, e]));
  for (const p of w.pendulums) drawPendulum(ctx, p, px);
  for (const r of w.rotors) for (const p of r.parts) if (p.type === 'drum') drawWeight(ctx, r, p, px);

  // parts, back to front
  const items = [];
  for (const r of w.rotors) for (const p of r.parts) if (p.type !== 'hand') items.push({ r, p, z: p.type === 'drum' ? -0.5 : p.layer + (p.type === 'escape' ? 0.1 : 0) });
  items.sort((a, b) => a.z - b.z);
  // while a layer is being worked on, the other layers fade so it reads on its own
  const fade = (p) => (s.layer != null && p.layer != null && p.layer !== s.layer ? 0.28 : 1);
  for (const { r, p } of items) drawPart(ctx, r, p, px, fade(p));
  for (const r of w.rotors) drawHub(ctx, r, px);

  for (const { a, b } of c.collisions) for (const g of [a, b]) {
    ctx.beginPath();
    ctx.arc(g.r.x, g.r.y, tipR(g.p.teeth), 0, TAU);
    ctx.fillStyle = 'rgba(255,93,93,0.22)';
    ctx.fill();
    ctx.strokeStyle = DANGER;
    ctx.lineWidth = 2 * px;
    ctx.stroke();
  }

  for (const p of w.pendulums) drawAnchor(ctx, p, escOf.get(p), px);
  for (const d of w.dials) drawDial(ctx, d, px);
  const order = { hour: 0, minute: 1, second: 2 };
  const hands = [];
  for (const r of w.rotors) for (const p of r.parts) if (p.type === 'hand') hands.push({ r, p });
  hands.sort((a, b) => order[a.p.style] - order[b.p.style]);
  for (const { r, p } of hands) drawHand(ctx, r, p, px);

  if (s.sel) drawSelection(ctx, s.sel, px);
  if (s.ghost) drawGhost(ctx, s.ghost, px);
  for (const m of s.marks || []) drawMark(ctx, m, px, s.now || 0);
}

/** Guide pointer: a breathing ring with a label, always readable whatever the zoom. */
function drawMark(ctx, m, px, now) {
  const pulse = 0.5 + 0.5 * Math.sin(now / 260), r = Math.max(m.r, 9 * px) + (2 + 3 * pulse) * px;
  ctx.beginPath(); ctx.arc(m.x, m.y, r, 0, TAU);
  ctx.strokeStyle = ACCENT;
  ctx.globalAlpha = 0.55 + 0.45 * pulse;
  ctx.lineWidth = 2.2 * px;
  ctx.stroke();
  ctx.globalAlpha = 1;
  if (!m.label) return;
  ctx.font = `600 ${12 * px}px ui-sans-serif, system-ui, sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const tw = ctx.measureText(m.label).width, tx = m.x + r + 8 * px, ty = m.y - r * 0.5;
  ctx.fillStyle = 'rgba(20,22,27,0.9)';
  ctx.beginPath(); ctx.roundRect(tx - 5 * px, ty - 10 * px, tw + 10 * px, 20 * px, 5 * px); ctx.fill();
  ctx.fillStyle = ACCENT;
  ctx.fillText(m.label, tx, ty);
}

function drawGrid(ctx, v) {
  const step = v.zoom > 1.6 ? 10 : v.zoom > 0.35 ? 50 : 250;
  const x0 = v.x - v.w / 2 / v.zoom, y0 = v.y - v.h / 2 / v.zoom;
  ctx.lineWidth = 1;
  for (const [st, col] of [[step, 'rgba(255,255,255,0.035)'], [step * 5, 'rgba(255,255,255,0.06)']]) {
    ctx.strokeStyle = col;
    ctx.beginPath();
    for (let x = Math.ceil(x0 / st) * st; (x - x0) * v.zoom < v.w; x += st) {
      const sx = Math.round((x - x0) * v.zoom) + 0.5;
      ctx.moveTo(sx, 0); ctx.lineTo(sx, v.h);
    }
    for (let y = Math.ceil(y0 / st) * st; (y - y0) * v.zoom < v.h; y += st) {
      const sy = Math.round((y - y0) * v.zoom) + 0.5;
      ctx.moveTo(0, sy); ctx.lineTo(v.w, sy);
    }
    ctx.stroke();
  }
}

function drawPart(ctx, r, p, px, alpha) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(r.x, r.y);
  ctx.lineWidth = Math.max(0.5, px);
  ctx.strokeStyle = INK;
  if (p.type === 'gear') {
    ctx.rotate(r.angle + (p.phase || 0));
    ctx.fillStyle = (p.teeth < 20 ? STEEL : BRASS)[p.layer] || BRASS[0];
    const path = gearPath(p.teeth);
    ctx.fill(path, 'evenodd');
    ctx.stroke(path);
  } else if (p.type === 'escape') {
    ctx.rotate(r.angle + (p.phase || 0));
    if (p.dir < 0) ctx.scale(1, -1);
    ctx.fillStyle = '#e9cf86';
    const path = escapePath(p.teeth);
    ctx.fill(path, 'evenodd');
    ctx.stroke(path);
  } else if (p.type === 'drum') {
    ctx.rotate(r.angle);
    ctx.fillStyle = '#5b4631';
    ctx.beginPath(); ctx.arc(0, 0, p.radius, 0, TAU); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(0,0,0,0.35)';
    for (const f of [0.55, 0.78]) { ctx.beginPath(); ctx.arc(0, 0, p.radius * f, 0, TAU); ctx.stroke(); }
    ctx.fillStyle = '#c9b48f'; // winding square, shows the drum turning
    const q = p.radius * 0.28;
    ctx.fillRect(-q, -q, 2 * q, 2 * q);
    ctx.strokeStyle = INK;
    ctx.strokeRect(-q, -q, 2 * q, 2 * q);
  }
  ctx.restore();
}

function drawHub(ctx, r, px) {
  ctx.beginPath();
  ctx.arc(r.x, r.y, r.host ? 5.2 : 3.2, 0, TAU);
  ctx.fillStyle = r.host ? '#8d949c' : '#d7dde4';
  ctx.fill();
  ctx.lineWidth = Math.max(0.5, px);
  ctx.strokeStyle = INK;
  ctx.stroke();
  if (r.host) { ctx.beginPath(); ctx.arc(r.x, r.y, 3.2, 0, TAU); ctx.fillStyle = '#d7dde4'; ctx.fill(); ctx.stroke(); }
}

function drawWeight(ctx, r, p, px) {
  const x = r.x + p.dir * p.radius, top = r.y + WEIGHT_TOP + Math.min(p.cordOut, p.drop);
  const floor = r.y + WEIGHT_TOP + p.drop + WEIGHT_H;
  ctx.lineWidth = Math.max(1.2, px);
  ctx.strokeStyle = '#b9ad94';
  ctx.beginPath(); ctx.moveTo(x, r.y); ctx.lineTo(x, top); ctx.stroke();
  // floor
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = Math.max(1, px);
  ctx.beginPath(); ctx.moveTo(x - 70, floor); ctx.lineTo(x + 70, floor);
  for (let i = -70; i < 70; i += 14) { ctx.moveTo(i + x + 14, floor); ctx.lineTo(i + x, floor + 12); }
  ctx.stroke();
  // weight: size hints at its mass
  const hw = 14 + Math.sqrt(Math.max(0, p.mass)) * 5;
  const grad = ctx.createLinearGradient(x - hw, 0, x + hw, 0);
  grad.addColorStop(0, '#6f5a22'); grad.addColorStop(0.35, '#e2c56d'); grad.addColorStop(1, '#7a6326');
  ctx.fillStyle = grad;
  ctx.strokeStyle = INK;
  ctx.beginPath();
  ctx.roundRect(x - hw, top + 10, 2 * hw, WEIGHT_H - 10, 6);
  ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, top + 6, 5, 0, TAU); ctx.stroke();
}

function drawPendulum(ctx, p, px) {
  const b = bobPos(p);
  ctx.strokeStyle = '#8b9199';
  ctx.lineWidth = Math.max(2.4, 1.5 * px);
  ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(b.x, b.y); ctx.stroke();
  const rb = 30 + Math.cbrt(Math.max(0.05, p.bobMass)) * 10;
  const grad = ctx.createRadialGradient(b.x - rb * 0.3, b.y - rb * 0.3, rb * 0.1, b.x, b.y, rb);
  grad.addColorStop(0, '#f1dc93'); grad.addColorStop(1, '#8f7226');
  ctx.fillStyle = grad;
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(0.6, px);
  ctx.beginPath(); ctx.arc(b.x, b.y, rb, 0, TAU); ctx.fill(); ctx.stroke();
  // rating nut
  ctx.save();
  ctx.translate(b.x, b.y); ctx.rotate(p.theta);
  ctx.fillStyle = '#b9c0c8';
  ctx.fillRect(-7, rb + 2, 14, 7); ctx.strokeRect(-7, rb + 2, 14, 7);
  ctx.restore();
}

/**
 * The two pallets of an anchor as quads of [x, y] (bench mm); points 2 and 3 are the back edge,
 * where the arm joins. When engaged (`e`), they follow the exact contact geometry.
 */
export function anchorNibs(p, e) {
  const polar = (cx, cy, a, r) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  const nibs = [];
  if (e) {
    const g = e.geom, th = e.sigma * p.theta, dir = e.part.dir, H = g.R * 0.3;
    for (const [A, rc] of [[e.Ain, g.R + g.lt * (g.c - th)], [e.Aout, g.R + g.lt * (g.c + th)]]) {
      const pt = (a, r) => polar(e.rotor.x, e.rotor.y, A + dir * a, r);
      nibs.push([pt(0, rc), pt(g.delta, rc - 2 * g.c * g.lt), pt(g.delta, rc + H), pt(0, rc + H)]);
    }
  } else {
    // not engaged: a free-standing anchor swinging with the pendulum
    for (const sgn of [-1, 1]) {
      const a = Math.PI / 2 + p.theta + sgn * 0.78, R = 51;
      const c0 = polar(p.x, p.y, a, R), t = [-Math.sin(a) * sgn * -1, Math.cos(a) * sgn * -1];
      const n = [Math.cos(a), Math.sin(a)];
      nibs.push([
        [c0[0] + n[0] * 8, c0[1] + n[1] * 8], [c0[0] + n[0] * 8 + t[0] * 7, c0[1] + n[1] * 8 + t[1] * 7 + 3],
        [c0[0] + t[0] * 7, c0[1] + t[1] * 7], c0,
      ]);
    }
  }
  return nibs;
}

/** Anchor: two pallets on arms. */
function drawAnchor(ctx, p, e, px) {
  const nibs = anchorNibs(p, e);
  ctx.strokeStyle = '#9aa2ab';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  const mid = (n) => [(n[2][0] + n[3][0]) / 2, (n[2][1] + n[3][1]) / 2];
  const m0 = mid(nibs[0]), m1 = mid(nibs[1]);
  ctx.moveTo(m0[0], m0[1]); ctx.lineTo(p.x, p.y); ctx.lineTo(m1[0], m1[1]);
  ctx.stroke();
  ctx.lineWidth = Math.max(0.5, px);
  ctx.strokeStyle = INK;
  for (const n of nibs) {
    ctx.beginPath();
    n.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fillStyle = e ? '#d2475f' : '#8b6a72';
    ctx.fill(); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(p.x, p.y, 6.5, 0, TAU);
  ctx.fillStyle = '#c5ccd4'; ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(p.x, p.y, 2, 0, TAU); ctx.fillStyle = INK; ctx.fill();
}

export function drawDial(ctx, d, px) {
  const R = d.radius, sec = d.style === 'seconds', inner = R * (sec ? 0.7 : 0.82);
  ctx.save();
  ctx.translate(d.x, d.y);
  ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.arc(0, 0, inner, 0, TAU, true);
  ctx.fillStyle = 'rgba(238,231,212,0.93)';
  ctx.fill('evenodd');
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(0.6, px);
  ctx.beginPath(); ctx.arc(0, 0, R, 0, TAU); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, inner, 0, TAU); ctx.stroke();
  const band = R - inner;
  ctx.beginPath();
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * TAU, big = i % 5 === 0, r0 = R - band * (big ? 0.26 : 0.14);
    ctx.moveTo(Math.sin(a) * r0, -Math.cos(a) * r0);
    ctx.lineTo(Math.sin(a) * (R - band * 0.04), -Math.cos(a) * (R - band * 0.04));
  }
  ctx.lineWidth = Math.max(0.5, band * 0.022);
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const fs = band * (sec ? 0.42 : 0.5);
  ctx.font = `600 ${fs}px Georgia, 'Times New Roman', serif`;
  const rt = inner + band * 0.4;
  if (sec) for (const n of [15, 30, 45, 60]) { const a = (n / 60) * TAU; ctx.fillText(String(n), Math.sin(a) * rt, -Math.cos(a) * rt); }
  else for (let n = 1; n <= 12; n++) { const a = (n / 12) * TAU; ctx.fillText(String(n), Math.sin(a) * rt, -Math.cos(a) * rt); }
  ctx.restore();
}

export const HAND_COLOR = { second: '#e8604c', minute: '#3a62a6', hour: '#2f4f86' };
export const handWidth = (style) => (style === 'hour' ? 4.4 : style === 'minute' ? 2.8 : 0.9);

function drawHand(ctx, r, p, px) {
  const L = p.length;
  ctx.save();
  ctx.translate(r.x, r.y);
  ctx.rotate(r.angle + (p.offset || 0));
  ctx.lineWidth = Math.max(0.5, px);
  ctx.strokeStyle = INK;
  if (p.style === 'second') {
    ctx.fillStyle = '#e8604c';
    ctx.beginPath();
    ctx.moveTo(-0.9, L * 0.3); ctx.lineTo(-0.5, -L); ctx.lineTo(0.5, -L); ctx.lineTo(0.9, L * 0.3);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 2.6, 0, TAU); ctx.fill(); ctx.stroke();
  } else {
    const wd = p.style === 'hour' ? 4.4 : 2.8;
    ctx.fillStyle = p.style === 'hour' ? '#2f4f86' : '#3a62a6';
    ctx.strokeStyle = '#dbe6ff';
    ctx.beginPath();
    ctx.moveTo(-wd, 0);
    ctx.quadraticCurveTo(-wd * 1.5, -L * 0.55, -wd * 0.25, -L * 0.72);
    ctx.lineTo(0, -L);
    ctx.lineTo(wd * 0.25, -L * 0.72);
    ctx.quadraticCurveTo(wd * 1.5, -L * 0.55, wd, 0);
    ctx.lineTo(wd * 0.5, L * 0.12); ctx.lineTo(-wd * 0.5, L * 0.12);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, wd * 0.9, 0, TAU); ctx.fill(); ctx.stroke();
  }
  ctx.restore();
}

function ring(ctx, x, y, r, px) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU);
  ctx.strokeStyle = ACCENT;
  ctx.lineWidth = 1.6 * px;
  ctx.setLineDash([6 * px, 4 * px]);
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawSelection(ctx, sel, px) {
  const o = sel.obj;
  if (sel.kind === 'rotor') ring(ctx, o.x, o.y, Math.max(8, ...o.parts.map(partRadius)) + 3 * px, px);
  else if (sel.kind === 'pend') { const b = bobPos(o); ring(ctx, o.x, o.y, 12, px); ring(ctx, b.x, b.y, 46, px); }
  else if (sel.kind === 'dial') ring(ctx, o.x, o.y, o.radius + 3 * px, px);
}

function drawGhost(ctx, g, px) {
  ctx.save();
  if (g.mount) ring(ctx, g.mount.x, g.mount.y, 10 + 2 * px, px);
  const at = g.mount || g;
  ctx.globalAlpha = 0.55;
  if (g.part && g.part.type !== 'hand') drawPart(ctx, { x: at.x, y: at.y, angle: 0 }, g.part, px, 0.55);
  else if (g.part) drawHand(ctx, { x: at.x, y: at.y, angle: 0.6 }, g.part, px);
  else if (g.tool === 'pendulum') { drawPendulum(ctx, { x: g.x, y: g.y, length: 993.6, theta: 0, bobMass: 1 }, px); drawAnchor(ctx, { x: g.x, y: g.y, theta: 0 }, null, px); }
  else if (g.tool === 'dial') drawDial(ctx, { x: at.x, y: at.y, radius: g.radius, style: g.style }, px);
  else if (g.tool === 'sleeve') ring(ctx, at.x, at.y, 7, px);
  ctx.restore();
  if (g.snapped) { ctx.beginPath(); ctx.arc(g.x, g.y, 3 * px, 0, TAU); ctx.fillStyle = ACCENT; ctx.fill(); }
}

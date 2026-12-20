// The flat view: a 2D camera (pan + zoom) over render.js. It shares one interface with the 3D
// view (view3d.js) so app.js never needs to know which one is on screen:
//
//   kind                     '2d' | '3d'
//   resize(w, h, dpr)        the stage changed size
//   draw(scene)              scene = { world, c, sel, ghost, marks, now, layer }
//   point(ev, z)             bench position (mm) under the pointer, on the plane at depth z
//   screen(x, y, z)          the reverse: where a bench point is on the page (client px)
//   planeFor(tool, opts, world)  the depth a tool works at (always 0 here)
//   mountAt(ev, world)       arbor the pointer is on, when depth makes that ambiguous (3D only)
//   pick(ev, world)          things under the pointer, topmost first: { kind, obj, part, z }
//   pxPerMm()                current scale, for snapping reach
//   fit(bounds), clips(bounds)
//   panStart(ev), panMove(ev), zoomAt(ev, factor), orbit(dx, dy), setTilt(on)
import { draw } from './render.js';
import { WEIGHT_TOP, WEIGHT_H, bobPos, partRadius } from './sim.js';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

export function createView2D(canvas) {
  const ctx = canvas.getContext('2d');
  const v = { x: 0, y: 300, zoom: 0.6, w: 100, h: 100, dpr: 1 };
  let panFrom = null;

  const point = (ev) => {
    const r = canvas.getBoundingClientRect();
    return { x: v.x + (ev.clientX - r.left - v.w / 2) / v.zoom, y: v.y + (ev.clientY - r.top - v.h / 2) / v.zoom };
  };

  return {
    kind: '2d', canvas, state: v, tilted: false,
    resize(w, h, dpr) {
      v.w = w; v.h = h; v.dpr = dpr;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
    },
    draw(scene) { draw(ctx, { ...scene, view: v }); },
    point,
    screen(x, y) {
      const r = canvas.getBoundingClientRect();
      return { x: r.left + v.w / 2 + (x - v.x) * v.zoom, y: r.top + v.h / 2 + (y - v.y) * v.zoom };
    },
    planeFor: () => 0,
    mountAt: () => null,
    pxPerMm: () => v.zoom,

    pick(ev, w) {
      const pt = point(ev), hits = [], tol = 7 / v.zoom;
      for (const p of w.pendulums) {
        if (dist(pt, bobPos(p)) < 46) hits.push({ kind: 'bob', obj: p, z: 0, order: 100 });
        if (dist(pt, p) < Math.max(12, tol)) hits.push({ kind: 'pend', obj: p, z: 0, order: 90 });
      }
      for (const r of w.rotors) {
        const d = dist(pt, r);
        let order = d <= Math.max(6, tol) ? (r.host ? -0.8 : -1) : -Infinity, part = null;
        for (const p of r.parts) {
          let po = null;
          if (p.type === 'gear' || p.type === 'escape') { if (d <= partRadius(p)) po = p.layer + (p.type === 'escape' ? 0.1 : 0); }
          else if (p.type === 'drum') {
            const wx = r.x + p.dir * p.radius, top = r.y + WEIGHT_TOP + Math.min(p.cordOut, p.drop);
            if (d <= p.radius + 4) po = -0.5;
            else if (Math.abs(pt.x - wx) < 30 && pt.y > top && pt.y < top + WEIGHT_H) po = 50;
          }
          if (po != null && po > order) { order = po; part = p; }
        }
        if (order > -Infinity) hits.push({ kind: 'rotor', obj: r, part, z: 0, order });
      }
      for (const d of w.dials) {
        const dd = dist(pt, d);
        if (dd <= d.radius && dd >= d.radius * (d.style === 'seconds' ? 0.7 : 0.82)) hits.push({ kind: 'dial', obj: d, z: 0, order: 60 });
      }
      return hits.sort((a, b) => b.order - a.order);
    },

    fit(b) {
      if (b.x0 === Infinity) { v.x = 0; v.y = 0; v.zoom = 1; return; }
      v.x = (b.x0 + b.x1) / 2;
      v.y = (b.y0 + b.y1) / 2;
      v.zoom = clamp(Math.min(v.w / (b.x1 - b.x0), v.h / (b.y1 - b.y0)) * 0.94, 0.12, 4);
    },
    clips(b) {
      const hw = v.w / 2 / v.zoom, hh = v.h / 2 / v.zoom;
      return b.x0 < v.x - hw || b.x1 > v.x + hw || b.y0 < v.y - hh || b.y1 > v.y + hh;
    },
    panStart(ev) { panFrom = { x: ev.clientX, y: ev.clientY }; },
    panMove(ev) {
      if (!panFrom) return;
      v.x -= (ev.clientX - panFrom.x) / v.zoom;
      v.y -= (ev.clientY - panFrom.y) / v.zoom;
      panFrom = { x: ev.clientX, y: ev.clientY };
    },
    zoomAt(ev, factor) {
      const pt = point(ev), r = canvas.getBoundingClientRect();
      const z = clamp(v.zoom * factor, 0.12, 8);
      v.x = pt.x - (ev.clientX - r.left - v.w / 2) / z;
      v.y = pt.y - (ev.clientY - r.top - v.h / 2) / z;
      v.zoom = z;
    },
    orbit() {},
    setTilt() {},
  };
}

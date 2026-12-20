// The 3D view: the same bench, drawn with three.js so that depth is visible. Layers become real
// distances (depth.js), arbors become rods, and the camera can be turned to look between the
// wheels. Same interface as view2d.js; the model and the physics know nothing about it.
//
// Bench coordinates are kept as they are (mm, y down, angles clockwise): everything hangs from a
// root group mirrored in y, so a part at (x, y) turned by `angle` is simply placed there.
import * as THREE from 'three';
import { WEIGHT_TOP, WEIGHT_H, tipR, partRadius, bobPos } from './sim.js';
import { gearOutline, escapeOutline, wheelWindows, anchorNibs, drawDial, BRASS, STEEL, HAND_COLOR, handWidth } from './render.js';
import * as D from './depth.js';
import { t } from './i18n.js';

const TAU = Math.PI * 2;
const FOV = 26; // degrees: narrow, so the bench stays close to the flat drawing
const TILT = { az: -0.55, el: 0.3 }, FRONT = { az: 0, el: 0 };
const ACCENT = 0x5ad1c0, DANGER = 0xff5d5d;
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

export function createView3D(canvas, labelsEl) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setClearColor(0x14161b);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 10, 30000);
  const root = new THREE.Group();
  root.scale.y = -1;
  scene.add(root);
  scene.add(new THREE.AmbientLight(0xffffff, 1.5));
  const key = new THREE.DirectionalLight(0xfff4de, 2.3);
  key.position.set(-0.5, 0.9, 1);
  const fill = new THREE.DirectionalLight(0xbfd4ff, 0.7);
  fill.position.set(1, -0.2, 0.6);
  scene.add(key, fill);
  // a faint board behind everything: something for the eye to measure depth against
  const grid = new THREE.GridHelper(8000, 160, 0x3a4050, 0x232733);
  grid.rotation.x = Math.PI / 2;
  scene.add(grid);

  const parts = new THREE.Group(), ghostG = new THREE.Group(), overG = new THREE.Group();
  root.add(parts, ghostG, overG);

  const cam = { x: 0, y: 300, z: D.Z.front / 2, dist: 2400, ...TILT, w: 100, h: 100 };
  let goal = null, tilted = true, grab = null;

  function applyCamera() {
    const ce = Math.cos(cam.el);
    camera.position.set(cam.x + cam.dist * Math.sin(cam.az) * ce, -cam.y + cam.dist * Math.sin(cam.el), cam.z + cam.dist * Math.cos(cam.az) * ce);
    camera.near = Math.max(5, cam.dist / 40);
    camera.far = cam.dist * 12 + 4000;
    camera.lookAt(cam.x, -cam.y, cam.z);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }
  const pxPerMm = () => cam.h / (2 * cam.dist * Math.tan((FOV * Math.PI) / 360));
  const tmp = new THREE.Vector3();
  function ray(ev) {
    applyCamera();
    const r = canvas.getBoundingClientRect();
    tmp.set(((ev.clientX - r.left) / r.width) * 2 - 1, 1 - ((ev.clientY - r.top) / r.height) * 2, 0.5).unproject(camera).sub(camera.position).normalize();
    const o = camera.position;
    return { o: { x: o.x, y: -o.y, z: o.z }, d: { x: tmp.x, y: -tmp.y, z: tmp.z } };
  }
  function point(ev, z = cam.z) {
    const { o, d } = ray(ev), q = D.rayAtZ(o, d, z);
    return q && { x: q.x, y: q.y };
  }
  /** Bench point -> pixels in the stage. */
  function project(x, y, z) {
    tmp.set(x, -y, z).project(camera);
    return { x: (tmp.x + 1) * 0.5 * cam.w, y: (1 - tmp.y) * 0.5 * cam.h, ndc: [tmp.x, tmp.y] };
  }

  // ---------------------------------------------------------------- materials + geometry (all cached)

  const mats = new Map(), geos = new Map(), texs = new Map();
  const cached = (map, k, make) => { if (!map.has(k)) map.set(k, make()); return map.get(k); };
  const solid = (color, ghost, extra = {}) => cached(mats, `${color}:${ghost ? 1 : 0}:${JSON.stringify(extra)}`, () => new THREE.MeshPhongMaterial({
    color, shininess: 38, specular: 0x2a2a2a, ...(ghost ? { transparent: true, opacity: 0.5, depthWrite: false } : {}), ...extra,
  }));
  // wheels get one material per layer, so a whole layer can be faded at once
  const layerMats = [];
  function wheelMat(p, ghost) {
    const color = p.type === 'escape' ? '#e9cf86' : (p.teeth < 20 ? STEEL : BRASS)[p.layer] || BRASS[0];
    if (ghost) return solid(color, true);
    return cached(mats, `w:${color}:${p.layer}`, () => {
      const m = new THREE.MeshPhongMaterial({ color, shininess: 38, specular: 0x2a2a2a });
      (layerMats[p.layer] ||= []).push(m);
      return m;
    });
  }
  const flat = (color, o = {}) => cached(mats, `f:${color}:${JSON.stringify(o)}`, () => new THREE.MeshBasicMaterial({ color, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide, ...o }));

  const cylZ = new THREE.CylinderGeometry(1, 1, 1, 28).rotateX(Math.PI / 2); // unit rod along z
  const cylY = new THREE.CylinderGeometry(1, 1, 1, 28);
  const box = new THREE.BoxGeometry(1, 1, 1);
  const ball = new THREE.SphereGeometry(1, 28, 18);
  const quad = new THREE.PlaneGeometry(1, 1);

  function wheelGeo(p) {
    return cached(geos, `${p.type}:${p.teeth}`, () => {
      const o = p.type === 'gear' ? gearOutline(p.teeth) : escapeOutline(p.teeth);
      const shape = new THREE.Shape();
      o.pts.forEach(([r, a], i) => (i ? shape.lineTo(r * Math.cos(a), r * Math.sin(a)) : shape.moveTo(r * Math.cos(a), r * Math.sin(a))));
      shape.closePath();
      for (const w of wheelWindows(o.r, o.rim)) {
        const h = new THREE.Path();
        h.moveTo(w.ri * Math.cos(w.a0 + w.eo), w.ri * Math.sin(w.a0 + w.eo));
        h.absarc(0, 0, w.ri, w.a0 + w.eo, w.a1 - w.eo, false);
        h.absarc(0, 0, w.rh, w.a1 - w.ei, w.a0 + w.ei, true);
        h.closePath();
        shape.holes.push(h);
      }
      const [z0, z1] = D.partSpan({ type: p.type, layer: 0 });
      return new THREE.ExtrudeGeometry(shape, { depth: z1 - z0, bevelEnabled: false, curveSegments: 10 });
    });
  }
  function handGeo(style, L) {
    return cached(geos, `hand:${style}:${L}`, () => {
      const s = new THREE.Shape(), wd = handWidth(style);
      if (style === 'second') { s.moveTo(-wd, L * 0.3); s.lineTo(-0.5, -L); s.lineTo(0.5, -L); s.lineTo(wd, L * 0.3); } else {
        s.moveTo(-wd, 0);
        s.quadraticCurveTo(-wd * 1.5, -L * 0.55, -wd * 0.25, -L * 0.72);
        s.lineTo(0, -L);
        s.lineTo(wd * 0.25, -L * 0.72);
        s.quadraticCurveTo(wd * 1.5, -L * 0.55, wd, 0);
        s.lineTo(wd * 0.5, L * 0.12);
        s.lineTo(-wd * 0.5, L * 0.12);
      }
      s.closePath();
      return new THREE.ExtrudeGeometry(s, { depth: D.HAND_T, bevelEnabled: false, curveSegments: 8 });
    });
  }
  function dialTex(style, radius) {
    return cached(texs, `${style}:${radius}`, () => {
      const cv = document.createElement('canvas'), N = style === 'seconds' ? 256 : 1024;
      cv.width = cv.height = N;
      const ctx = cv.getContext('2d'), s = (N / 2 - 4) / radius;
      ctx.setTransform(s, 0, 0, s, N / 2, N / 2);
      drawDial(ctx, { x: 0, y: 0, radius, style }, 1 / s);
      const t = new THREE.CanvasTexture(cv);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 4;
      return { tex: t, size: N / s };
    });
  }
  const ringGeo = (R, w) => {
    if (geos.size > 600) for (const [k, g] of geos) if (k.startsWith('ring:')) { g.dispose(); geos.delete(k); }
    return cached(geos, `ring:${R.toFixed(1)}:${w.toPrecision(2)}`, () => new THREE.RingGeometry(R, R + w, 72));
  };

  // ---------------------------------------------------------------- building blocks

  const mesh = (geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    return m;
  };
  const rod = (x, y, z0, z1, r, mat) => mesh(cylZ, mat, x, y, (z0 + z1) / 2, r, r, Math.max(0.1, z1 - z0));
  const ring = (x, y, z, R, w, mat = flat(ACCENT)) => { const m = mesh(ringGeo(R, w), mat, x, y, z); m.renderOrder = 20; return m; };

  /** One part at the origin of its arbor; the caller places and turns it. */
  function partObj(p, ghost = false) {
    const [z0, z1] = D.partSpan(p);
    if (p.type === 'gear' || p.type === 'escape') {
      const m = mesh(wheelGeo(p), wheelMat(p, ghost), 0, 0, z0);
      if (p.type === 'escape' && p.dir < 0) m.scale.y = -1;
      return m;
    }
    if (p.type === 'drum') {
      const g = new THREE.Group(), q = p.radius * 0.56;
      g.add(rod(0, 0, z0, z1, p.radius, solid('#5b4631', ghost)));
      for (const z of [z0, z1 - 2]) g.add(rod(0, 0, z, z + 2, p.radius + 3, solid('#4a3826', ghost)));
      g.add(mesh(box, solid('#c9b48f', ghost), 0, 0, z1 + 1.5, q, q, 3)); // winding square: shows the drum turning
      return g;
    }
    const g = new THREE.Group();
    g.add(mesh(handGeo(p.style, p.length), solid(HAND_COLOR[p.style], ghost), 0, 0, z0));
    g.add(rod(0, 0, z0, z1 + 0.6, p.style === 'second' ? 2.6 : handWidth(p.style) * 0.9, solid(HAND_COLOR[p.style], ghost)));
    return g;
  }
  function pendObj(p, zA, ghost = false) {
    const g = new THREE.Group(), L = p.length, rb = 30 + Math.cbrt(Math.max(0.05, p.bobMass)) * 10;
    g.add(mesh(box, solid('#8b9199', ghost), 0, L / 2, D.Z.pend, 3.4, L, 2.4));
    g.add(mesh(ball, solid('#d9bd6a', ghost), 0, L, D.Z.pend, rb, rb, rb * 0.34));
    g.add(mesh(box, solid('#b9c0c8', ghost), 0, L + rb + 5.5, D.Z.pend, 14, 7, 8));
    g.add(rod(0, 0, D.Z.pend - 3, zA + D.GEAR_T / 2 + 1, 2.4, solid('#aab1ba', ghost))); // joins the pendulum to its anchor
    g.add(rod(0, 0, zA - D.GEAR_T / 2, zA + D.GEAR_T / 2 + 1.5, 6.5, solid('#c5ccd4', ghost)));
    return g;
  }
  function dialObj(d, ghost = false) {
    const t = dialTex(d.style, d.radius);
    const mat = cached(mats, `dial:${d.style}:${d.radius}:${ghost}`, () => new THREE.MeshBasicMaterial({ map: t.tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: ghost ? 0.55 : 1 }));
    return mesh(quad, mat, d.x, d.y, D.Z.dial, t.size, -t.size, 1); // mirrored back: the root is mirrored too
  }

  // ---------------------------------------------------------------- the bench

  let builtFor = null, updaters = [], dynGeos = [];
  function build(st) {
    const { world: w, c } = st;
    parts.clear();
    for (const g of dynGeos) g.dispose();
    dynGeos = [];
    updaters = [];
    const collide = new Set(c.collisions.flatMap(({ a, b }) => [a.p, b.p]));
    for (const r of w.rotors) {
      const [z0, z1] = D.rotorSpan(r);
      parts.add(rod(r.x, r.y, z0, z1, r.host ? 5.2 : 3.2, solid(r.host ? '#8d949c' : '#d7dde4')));
      for (const p of r.parts) {
        const o = partObj(p);
        o.position.x = r.x; o.position.y = r.y;
        parts.add(o);
        const spin = p.type === 'hand' ? () => r.angle + (p.offset || 0) : () => r.angle + (p.phase || 0);
        updaters.push(() => { o.rotation.z = spin(); });
        if (collide.has(p)) parts.add(rod(r.x, r.y, D.partSpan(p)[0] - 1, D.partSpan(p)[1] + 1, tipR(p.teeth), solid(DANGER, true, { opacity: 0.4 })));
        if (p.type !== 'drum') continue;
        // cord, weight and the floor it lands on
        const x = r.x + p.dir * p.radius, zc = (D.Z.drum0 + D.Z.drum1) / 2, hw = 14 + Math.sqrt(Math.max(0, p.mass)) * 5;
        const cord = mesh(box, solid('#b9ad94'), x, r.y, zc, 1.6, 1, 1.6);
        const weight = mesh(cylY, solid('#c9a94e'), x, r.y, zc, hw * 0.8, WEIGHT_H - 10, hw * 0.8);
        const eye = mesh(ball, solid('#b9ad94'), x, r.y, zc, 5, 5, 3);
        parts.add(cord, weight, eye, mesh(box, solid('#3b4150'), x, r.y + WEIGHT_TOP + p.drop + WEIGHT_H + 3, zc, 150, 6, 110));
        updaters.push(() => {
          const top = r.y + WEIGHT_TOP + Math.min(p.cordOut, p.drop);
          cord.position.y = (r.y + top) / 2; cord.scale.y = Math.max(1, top - r.y);
          eye.position.y = top + 5;
          weight.position.y = top + 10 + (WEIGHT_H - 10) / 2;
        });
      }
    }
    const escOf = new Map(c.escs.map((e) => [e.pend, e]));
    for (const p of w.pendulums) {
      const e = escOf.get(p), zA = D.anchorZ(w, p), g = pendObj(p, zA);
      g.position.set(p.x, p.y, 0);
      parts.add(g);
      // the anchor: two pallets whose faces follow the escapement's contact geometry exactly
      const nibMat = solid(e ? '#d2475f' : '#8b6a72', false, { flatShading: true, side: THREE.DoubleSide });
      const nibs = [0, 1].map(() => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(24), 3));
        geo.setIndex([0, 1, 2, 0, 2, 3, 4, 6, 5, 4, 7, 6, 0, 4, 5, 0, 5, 1, 1, 5, 6, 1, 6, 2, 2, 6, 7, 2, 7, 3, 3, 7, 4, 3, 4, 0]);
        dynGeos.push(geo);
        const m = new THREE.Mesh(geo, nibMat);
        m.frustumCulled = false;
        parts.add(m);
        return geo;
      });
      const arms = [0, 1].map(() => { const m = mesh(box, solid('#9aa2ab'), 0, 0, zA); parts.add(m); return m; });
      updaters.push(() => {
        g.rotation.z = p.theta;
        g.position.set(p.x, p.y, 0);
        anchorNibs(p, e).forEach((n, i) => {
          const a = nibs[i].attributes.position;
          n.forEach(([x, y], j) => { a.setXYZ(j, x, y, zA - D.GEAR_T / 2 + 0.5); a.setXYZ(j + 4, x, y, zA + D.GEAR_T / 2 - 0.5); });
          a.needsUpdate = true;
          const mx = (n[2][0] + n[3][0]) / 2, my = (n[2][1] + n[3][1]) / 2, dx = mx - p.x, dy = my - p.y;
          arms[i].position.set(p.x + dx / 2, p.y + dy / 2, zA);
          arms[i].rotation.z = Math.atan2(dy, dx);
          arms[i].scale.set(Math.hypot(dx, dy), 5.5, 4);
        });
      });
    }
    for (const d of w.dials) parts.add(dialObj(d));
    builtFor = c;
  }

  /** What is about to be placed, see-through; the rod it would lengthen lights up. */
  function drawGhost(st, px) {
    ghostG.clear();
    const g = st.ghost;
    if (!g) return;
    const at = g.mount || g, zP = D.toolPlane(g.tool, { layer: g.part?.layer, hand: g.part?.style }, st.world);
    if (g.part) {
      const o = partObj(g.part, true), [a, b] = D.partSpan(g.part);
      o.position.set(at.x, at.y, 0);
      if (g.part.type === 'hand') o.rotation.z = 0.6;
      ghostG.add(o);
      if (g.mount) {
        const [z0, z1] = D.rotorSpan(g.mount);
        ghostG.add(rod(at.x, at.y, Math.min(z0, a - 4), Math.max(z1, b + 4), (g.mount.host ? 5.2 : 3.2) + 1.2, solid(ACCENT, true, { opacity: 0.55 })));
      } else ghostG.add(rod(at.x, at.y, a - 4, b + 4, 3.2, solid('#d7dde4', true)));
    } else if (g.tool === 'pendulum') {
      const o = pendObj({ length: 993.6, bobMass: 1 }, zP, true);
      o.position.set(g.x, g.y, 0);
      ghostG.add(o);
    } else if (g.tool === 'dial') ghostG.add(dialObj({ x: at.x, y: at.y, radius: g.radius, style: g.style }, true));
    else if (g.tool === 'sleeve' && g.mount) ghostG.add(rod(at.x, at.y, D.layerZ(4), D.Z.front, 5.2, solid(ACCENT, true, { opacity: 0.55 })));
    if (g.snapped) ghostG.add(mesh(ball, flat(ACCENT), g.x, g.y, zP, 3.5 * px, 3.5 * px, 3.5 * px));
  }

  // selection rings, guide pointers, the layer being worked on
  const layerMat = new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.07, depthWrite: false, side: THREE.DoubleSide });
  const markMat = new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide });
  let labels = [];
  function label(text, x, y, z, cls = '') {
    const s = project(x, y, z);
    labels.push({ text, x: clamp(s.x, 0, cam.w - 90), y: clamp(s.y, 14, cam.h - 14), cls });
  }
  function drawOver(st, px, now) {
    overG.clear();
    labels = [];
    const w = st.world, lw = 2.2 * px;
    const s = st.sel?.obj;
    if (st.sel?.kind === 'rotor') {
      const big = s.parts.filter((p) => p.type !== 'hand');
      for (const p of big) overG.add(ring(s.x, s.y, D.partSpan(p)[1] + 0.6, partRadius(p) + 3 * px, lw));
      if (!big.length) overG.add(ring(s.x, s.y, D.rotorSpan(s)[1] + 0.6, 8 + 3 * px, lw));
    } else if (st.sel?.kind === 'pend') {
      const b = bobPos(s);
      overG.add(ring(s.x, s.y, D.anchorZ(w, s) + D.GEAR_T, 12, lw), ring(b.x, b.y, D.Z.pend, D.BOB_R, lw));
    } else if (st.sel?.kind === 'dial') overG.add(ring(s.x, s.y, D.Z.dial + 0.5, s.radius + 3 * px, lw));
    if (st.ghost?.mount) overG.add(ring(st.ghost.mount.x, st.ghost.mount.y, D.rotorSpan(st.ghost.mount)[1] + 0.6, 10 + 2 * px, lw));

    const pulse = 0.5 + 0.5 * Math.sin(now / 260);
    for (const m of st.marks || []) {
      const on = w.rotors.find((r) => Math.hypot(r.x - m.x, r.y - m.y) < 1);
      const z = m.back ? D.Z.pend : on ? D.rotorSpan(on)[1] + 1 : D.anchorZ(w);
      const R = Math.max(m.r, 9 * px) + (2 + 3 * pulse) * px;
      markMat.opacity = 0.55 + 0.45 * pulse;
      overG.add(ring(m.x, m.y, z, R, lw, markMat));
      if (m.label) label(m.label, m.x + R, m.y - R * 0.5, z, 'mark');
    }

    // fade every other layer, and show the plane the next gear will sit in
    layerMats.forEach((list, i) => list?.forEach((m) => {
      const dim = st.layer != null && i !== st.layer;
      if (m.transparent !== dim) { m.transparent = dim; m.depthWrite = !dim; m.needsUpdate = true; }
      m.opacity = dim ? 0.2 : 1;
    }));
    if (st.layer != null) {
      let x0 = -220, y0 = -220, x1 = 220, y1 = 220;
      if (w.rotors.length) { x0 = y0 = Infinity; x1 = y1 = -Infinity; }
      for (const r of w.rotors) { x0 = Math.min(x0, r.x - 190); y0 = Math.min(y0, r.y - 190); x1 = Math.max(x1, r.x + 190); y1 = Math.max(y1, r.y + 190); }
      const z = D.layerMid(st.layer);
      overG.add(mesh(quad, layerMat, (x0 + x1) / 2, (y0 + y1) / 2, z, x1 - x0, y1 - y0, 1));
      label(t('layer.n', { n: st.layer + 1 }), x0, y0, z, 'layer');
    }
  }
  function showLabels() {
    while (labelsEl.children.length < labels.length) labelsEl.appendChild(document.createElement('div'));
    [...labelsEl.children].forEach((el, i) => {
      const l = labels[i];
      el.hidden = !l;
      if (!l) return;
      if (el.textContent !== l.text) el.textContent = l.text;
      el.className = `lbl ${l.cls}`;
      el.style.transform = `translate(${Math.round(l.x + 8)}px, ${Math.round(l.y)}px) translateY(-50%)`;
    });
  }

  return {
    kind: '3d', canvas, state: cam,
    get tilted() { return tilted; },
    resize(w, h, dpr) {
      cam.w = w; cam.h = h;
      renderer.setPixelRatio(dpr);
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
    },
    draw(st) {
      if (goal) {
        cam.az += (goal.az - cam.az) * 0.16; cam.el += (goal.el - cam.el) * 0.16;
        if (Math.abs(goal.az - cam.az) + Math.abs(goal.el - cam.el) < 0.002) { cam.az = goal.az; cam.el = goal.el; goal = null; }
      }
      applyCamera();
      grid.position.set(Math.round(cam.x / 250) * 250, -Math.round(cam.y / 250) * 250, D.Z.pend - 60);
      if (st.c !== builtFor) build(st);
      for (const u of updaters) u();
      const px = 1 / pxPerMm();
      drawGhost(st, px);
      drawOver(st, px, st.now || 0);
      renderer.render(scene, camera);
      showLabels();
    },
    point,
    screen(x, y, z = cam.z) {
      applyCamera();
      const [nx, ny] = project(x, y, z).ndc, r = canvas.getBoundingClientRect();
      return { x: r.left + (nx + 1) * 0.5 * r.width, y: r.top + (1 - ny) * 0.5 * r.height };
    },
    planeFor: (tool, opts, world) => D.toolPlane(tool, opts, world),
    mountAt(ev, world) {
      const { o, d } = ray(ev);
      return D.rotorOnRay(world.rotors, o, d, Math.max(7, 10 / pxPerMm()))?.rotor || null;
    },
    pxPerMm,
    pick(ev, world) {
      const { o, d } = ray(ev);
      return D.pickRay(world, o, d, 7 / pxPerMm());
    },
    fit(b) {
      if (b.x0 === Infinity) { cam.x = 0; cam.y = 0; cam.dist = 1500; return; }
      const t = Math.tan((FOV * Math.PI) / 360), deep = D.Z.hand.second - D.Z.pend;
      const bw = b.x1 - b.x0 + deep * Math.abs(Math.sin(cam.az)), bh = b.y1 - b.y0 + deep * Math.abs(Math.sin(cam.el));
      cam.x = (b.x0 + b.x1) / 2; cam.y = (b.y0 + b.y1) / 2;
      cam.dist = clamp(Math.max(bh / (2 * t), bw / (2 * t * (cam.w / Math.max(1, cam.h)))) / 0.92, 150, 15000);
    },
    clips(b) {
      if (b.x0 === Infinity) return false;
      applyCamera();
      for (const x of [b.x0, b.x1]) for (const y of [b.y0, b.y1]) {
        const [nx, ny] = project(x, y, cam.z).ndc;
        if (Math.abs(nx) > 1 || Math.abs(ny) > 1) return true;
      }
      return false;
    },
    panStart(ev) { grab = point(ev); },
    panMove(ev) {
      const p = point(ev);
      if (!p || !grab) return;
      cam.x += grab.x - p.x; cam.y += grab.y - p.y;
    },
    zoomAt(ev, factor) {
      const before = point(ev);
      cam.dist = clamp(cam.dist / factor, 150, 15000);
      const after = point(ev);
      if (before && after) { cam.x += before.x - after.x; cam.y += before.y - after.y; }
    },
    orbit(dx, dy) {
      goal = null;
      cam.az = clamp(cam.az - dx * 0.006, -1.4, 1.4);
      cam.el = clamp(cam.el + dy * 0.006, -0.35, 1.3);
      tilted = Math.abs(cam.az) + Math.abs(cam.el) > 0.02;
    },
    setTilt(on) { tilted = !!on; goal = on ? TILT : FRONT; },
  };
}

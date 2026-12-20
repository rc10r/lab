/* Écran 2 — l'atelier : la chaudière, la grille de tuyaux et les quatre tiroirs. */
(function () {
  'use strict';
  var AC = window.AC, P = AC.pipes, SIM = AC.sim, D = AC.draw;
  function $(s) { return document.querySelector(s); }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  var W = 1000, H = 600;
  var GX = 270, GTOP = 70, GW = 680, GH = 470;         // zone de la grille
  var BZ = { x: 15, y: 205, w: 255, h: 365 };          // zone de la chaudière
  var BC = { x: 130, y: 400 };                         // son centre
  var DMG = {                                          // où apparaissent les pannes
    bolt: { x: 240, y: 300, hx: 0, hy: -48 },
    plate: { x: 84, y: 392, hx: -6, hy: -46 },
    panel: { x: 176, y: 394, hx: 10, hy: -44 },
    plank: { x: 130, y: 550, hx: -74, hy: -28 }
  };
  var DRAWERS = [
    { id: 'pipes', label: 'Tuyaux', icon: 'elbow', items: [['elbow', 'Coude'], ['straight', 'Droit'], ['cross', 'Croix'], ['tee', 'Té']] },
    { id: 'fire', label: 'Allumage', icon: 'match', items: [['coal', 'Charbon'], ['wood', 'Bois'], ['starter', 'Allume-feu'], ['match', 'Allumette']] },
    { id: 'tools', label: 'Outils', icon: 'wrench', items: [['wrench', 'Clé'], ['hammer', 'Marteau'], ['screw', 'Vis'], ['nail', 'Clou']] },
    { id: 'rescue', label: 'Secours', icon: 'extinguisher', items: [['extinguisher', 'Extincteur'], ['bucket', 'Seau'], ['hose', 'Lance']] }
  ];
  var REPAIR_SFX = { wrench: 'clink', hammer: 'bang', screw: 'tick', nail: 'tick' };

  var b = null, L = null, G = null, net = null, netDirty = true, netVer = 0;
  var svg, parts, ghost, tray, tabs;
  var drawer = 'pipes', armed = null, hand = null, spray = null;
  var acc = {}, sig = {}, saveT = 0;

  function isPipe(t) { return !!P.BASE[t]; }

  // ---------- Géométrie ----------
  function layout() {
    L = P.LEVELS[b.level];
    var cs = Math.min(GW / L.w, GH / L.h);
    G = { cs: cs, x: GX, y: GTOP + (GH - L.h * cs) / 2 };
  }
  function cellAt(pt) {
    var x = Math.floor((pt.x - G.x) / G.cs), y = Math.floor((pt.y - G.y) / G.cs);
    return P.inGrid(L, x, y) ? { x: x, y: y } : null;
  }
  function center(x, y) { return { x: G.x + (x + 0.5) * G.cs, y: G.y + (y + 0.5) * G.cs }; }
  function edge(x, y, d) { var c = center(x, y); return { x: c.x + P.DX[d] * G.cs / 2, y: c.y + P.DY[d] * G.cs / 2 }; }
  function inRect(pt, r) { return pt.x >= r.x && pt.x <= r.x + r.w && pt.y >= r.y && pt.y <= r.y + r.h; }
  function toScene(e) {
    var r = svg.getBoundingClientRect();
    return {
      x: (e.clientX - r.left) * W / r.width, y: (e.clientY - r.top) * H / r.height,
      inside: e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom
    };
  }

  // ---------- Décor fixe ----------
  function stub(d, t, flowId, flowCls) {
    return '<path d="' + d + '" class="s-out" stroke-width="' + (t + 8) + '"/>' +
      '<path d="' + d + '" class="s-body" stroke-width="' + t + '"/>' +
      '<path id="' + flowId + '" d="' + d + '" class="s-flow ' + flowCls + '" stroke-width="' + t * 0.4 + '"/>';
  }

  function buildScene() {
    layout();
    var cs = G.cs, t = cs * 0.34, s = '', x, y, i;
    // murs, plafond, sol
    s += '<path d="M0,40 H1000" class="ln thin nofill"/><path d="M0,562 H1000" class="ln nofill"/>';
    for (x = 14; x < 1000; x += 44) s += '<path d="M' + x + ',586 l14,-14" class="ln thin nofill" opacity=".35"/>';
    // la grille grise et les piliers
    for (y = 0; y < L.h; y++) for (x = 0; x < L.w; x++) {
      var px = G.x + x * cs, py = G.y + y * cs;
      if (P.isPillar(L, x, y)) {
        s += '<rect x="' + (px + 3) + '" y="' + (py + 3) + '" width="' + (cs - 6) + '" height="' + (cs - 6) + '" rx="5" class="pillar"/>' +
          '<path class="brick" d="M' + (px + 3) + ',' + (py + cs / 3) + ' h' + (cs - 6) + ' M' + (px + 3) + ',' + (py + cs * 2 / 3) + ' h' + (cs - 6) +
          ' M' + (px + cs / 2) + ',' + (py + 3) + ' v' + (cs / 3 - 3) + ' M' + (px + cs / 4) + ',' + (py + cs / 3) + ' v' + cs / 3 +
          ' M' + (px + cs * 3 / 4) + ',' + (py + cs / 3) + ' v' + cs / 3 + ' M' + (px + cs / 2) + ',' + (py + cs * 2 / 3) + ' v' + (cs / 3 - 3) + '"/>';
      } else {
        s += '<rect x="' + (px + 4) + '" y="' + (py + 4) + '" width="' + (cs - 8) + '" height="' + (cs - 8) + '" rx="8" class="cell"/>';
      }
    }
    // tracés guides du premier atelier
    (L.guide || []).forEach(function (line) {
      s += '<path class="guide" stroke-width="' + cs * 0.3 + '" d="' + line.map(function (p, j) {
        return (j ? 'L' : 'M') + (G.x + (p[0] + 0.5) * cs) + ',' + (G.y + (p[1] + 0.5) * cs);
      }).join(' ') + '"/>';
    });
    // départs gris : fumée (haut de la chaudière) et vapeur (côté)
    var ySm = center(0, L.smokeRow).y, ySt = center(0, L.steamRow).y;
    s += stub('M130,244 V' + ySm + ' H' + (G.x + 2), t, 'stub-smoke', 'smoke');
    s += stub('M206,300 H240 V' + ySt + ' H' + (G.x + 2), t, 'stub-steam', 'steam');
    // cheminée
    var cx = center(L.chimneyCol, 0).x;
    s += stub('M' + cx + ',' + (G.y - 2) + ' V-10', t, 'stub-chim', 'smoke');
    s += '<rect x="' + (cx - t * 0.9) + '" y="33" width="' + t * 1.8 + '" height="13" rx="3" class="ln metal-dark"/>';
    // bouches de sortie vers la machine
    var x0 = G.x + L.w * cs + 6, hh = cs * 0.22;
    L.bouches.forEach(function (r) {
      var c = center(L.w - 1, r);
      s += '<g class="bouche" id="bouche-' + r + '">' +
        '<path class="tube" d="M' + x0 + ',' + (c.y - hh) + ' H1006 V' + (c.y + hh) + ' H' + x0 + ' Z"/>' +
        '<ellipse class="lip" cx="' + x0 + '" cy="' + c.y + '" rx="7" ry="' + (hh + 6) + '"/>' +
        '<path class="chev" d="M' + (x0 + 13) + ',' + (c.y - 8) + ' l8,8 l-8,8 M' + (x0 + 26) + ',' + (c.y - 8) + ' l8,8 l-8,8"/></g>';
    });
    $('#L-bg').innerHTML = s;
    $('#L-boiler').innerHTML = boilerMarkup();
    $('#L-dmg').innerHTML = '';
    $('#L-hints').innerHTML = '';
    sig = {};
    netDirty = true;
  }

  function boilerMarkup() {
    var s = '<g id="boiler">', x;
    s += '<rect x="30" y="540" width="200" height="20" rx="4" class="ln woodf"/>';
    s += '<path d="M50,540 V300 Q50,235 130,235 Q210,235 210,300 V540 Z" class="ln metal body"/>';
    s += '<path d="M50,300 H210 M50,420 H210" class="ln thin nofill"/>';
    for (x = 64; x <= 196; x += 22) s += '<circle cx="' + x + '" cy="292" r="3"/><circle cx="' + x + '" cy="427" r="2.5"/>';
    s += '<g id="rust" style="display:none"><ellipse cx="80" cy="268" rx="18" ry="9" class="rust"/><ellipse cx="190" cy="490" rx="12" ry="24" class="rust"/>' +
      '<ellipse cx="165" cy="258" rx="13" ry="7" class="rust"/><ellipse cx="64" cy="500" rx="9" ry="18" class="rust"/><ellipse cx="72" cy="340" rx="8" ry="14" class="rust"/></g>';
    // la jauge : bleu = froid, vert = bien, rouge = danger
    s += '<circle cx="130" cy="335" r="33" fill="#fff" class="ln"/>';
    s += '<path d="' + D.arc(130, 335, 24, -120, -77) + '" fill="none" stroke="#9db7cf" stroke-width="8"/>';
    s += '<path d="' + D.arc(130, 335, 24, -77, 51) + '" fill="none" stroke="#5fba56" stroke-width="8"/>';
    s += '<path d="' + D.arc(130, 335, 24, 51, 120) + '" fill="none" stroke="#e23b2e" stroke-width="8"/>';
    s += '<line id="needle" x1="130" y1="335" x2="130" y2="309" class="ln"/><circle cx="130" cy="335" r="5"/>';
    // le foyer, porte ouverte
    s += '<path d="M79,442 L56,432 V514 L79,518" class="ln metal-dark"/>';
    s += '<rect x="78" y="436" width="104" height="84" rx="14" fill="#2a1a12" class="ln"/>';
    s += '<rect id="foyer-glow" x="81" y="439" width="98" height="78" rx="12" opacity="0"/>';
    s += '<g id="foyer-fuel"></g>';
    s += '<path d="M100,527 V535 M115,527 V535 M130,527 V535 M145,527 V535 M160,527 V535" class="ln thin nofill"/>';
    return s + '</g>';
  }

  // ---------- Éléments qui changent ----------
  function renderPipes() {
    var cs = G.cs, s = '';
    var showSteam = flowing('steam'), showSmoke = flowing('smoke');
    Object.keys(b.cells).forEach(function (k) {
      var p = b.cells[k], xy = k.split(',');
      s += '<g transform="translate(' + (G.x + xy[0] * cs) + ',' + (G.y + xy[1] * cs) + ') scale(' + cs / 100 + ')">' + D.pipe(p.type, p.rot);
      if (showSmoke && net.smoke.from[k] !== undefined) s += D.flow(p, net.smoke.from[k], 'smoke');
      if (showSteam && net.steam.from[k] !== undefined) s += D.flow(p, net.steam.from[k], 'steam');
      s += '</g>';
    });
    $('#L-pipes').innerHTML = s;
    $('#stub-steam').classList.toggle('on', showSteam);
    $('#stub-smoke').classList.toggle('on', showSmoke);
    $('#stub-chim').classList.toggle('on', showSmoke && net.smoke.chimney);
    L.bouches.forEach(function (r) {
      $('#bouche-' + r).classList.toggle('fed', showSteam && net.steam.bouches.indexOf(r) !== -1);
    });
  }
  function flowing(kind) {
    if (kind === 'steam') return SIM.pressure(b) > 0.05 && b.fire <= 0;
    return b.lit || b.fire > 0;
  }

  function renderFuel() {
    var s = '';
    b.fuel.forEach(function (f, i) {
      s += '<use href="#i-' + f.k + '" x="' + (81 + (i % 3) * 31) + '" y="' + (483 - Math.floor(i / 3) * 23) + '" width="36" height="36"/>';
    });
    if (b.starter) s += '<use href="#i-starter" x="116" y="438" width="28" height="28"/>';
    $('#foyer-fuel').innerHTML = s;
  }

  function renderDamages() {
    var s = '';
    b.damages.forEach(function (d) {
      var p = DMG[d.kind];
      s += '<circle cx="' + p.x + '" cy="' + p.y + '" r="31" class="dmg-ring"/>';
      if (d.kind === 'bolt') {
        s += '<path d="M-13,0 L-6.5,-11.3 L6.5,-11.3 L13,0 L6.5,11.3 L-6.5,11.3 Z" transform="translate(240 300) rotate(22)" class="ln metal-dark"/>' +
          '<path d="M256,284 l9,-9 M260,300 h13 M256,316 l9,9" class="ln thin nofill"/>';
      } else if (d.kind === 'plate') {
        s += '<path d="M62,378 L104,374 L108,404 L66,410 Z" class="ln" fill="#9aa3ab"/>' +
          '<path d="M70,384 L84,396 L78,404' + (d.step ? '' : ' M92,380 L88,392 L100,398') + '" class="ln thin nofill"/>';
      } else if (d.kind === 'panel') {
        s += '<rect x="158" y="378" width="38" height="34" fill="#555"/>' +
          '<g transform="rotate(' + (d.step ? 5 : 26) + ' 160 380)"><rect x="156" y="376" width="42" height="38" rx="3" class="ln" fill="#b9c0c7"/>' +
          '<circle cx="162" cy="382" r="3"/>' + (d.step ? '<circle cx="192" cy="408" r="5" class="ln thin" fill="#dfe4e9"/>' : '') + '</g>';
      } else {
        s += '<path d="M132,539 L162,534 L164,543 L134,548 Z" class="ln woodf"/><path d="M116,540 L125,548 L119,554 L128,560" class="ln nofill"/>' +
          (d.step ? '<use href="#i-nail" x="134" y="508" width="28" height="30"/>' : '');
      }
      // bulle : l'outil qu'il faut maintenant
      s += '<g transform="translate(' + (p.x + p.hx) + ' ' + (p.y + p.hy) + ')"><g class="bob"><circle r="21" class="hint-bubble"/>' +
        '<use href="#i-' + SIM.nextTool(d) + '" x="-15" y="-15" width="30" height="30"/></g></g>';
    });
    $('#L-dmg').innerHTML = s;
    $('#rust').style.display = b.rust ? '' : 'none';
  }

  function renderLevels() {
    var s = '';
    P.LEVELS.forEach(function (lv, i) {
      var st = i < b.level ? 'done' : i === b.level ? 'cur' : (i === b.level + 1 && b.stars >= lv.stars) ? 'ready' : 'locked';
      s += '<button class="lv ' + st + '" data-l="' + i + '" aria-label="Atelier ' + (i + 1) + '">' +
        (st === 'locked' ? D.icon('lock') + '<small>' + lv.stars + '</small>' + D.icon('star') : (i + 1)) + '</button>';
    });
    $('#levels').innerHTML = s;
  }

  function renderTray() {
    tabs.innerHTML = DRAWERS.map(function (d) {
      return '<button class="tab' + (d.id === drawer ? ' on' : '') + '" data-d="' + d.id + '">' + D.toolIcon(d.icon) + '<span>' + d.label + '</span></button>';
    }).join('');
    var cur = DRAWERS.filter(function (d) { return d.id === drawer; })[0];
    tray.dataset.d = drawer;
    tray.innerHTML = cur.items.map(function (it) {
      return '<button class="item' + (armed === it[0] ? ' armed' : '') + '" data-tool="' + it[0] + '">' + D.toolIcon(it[0]) + '<span>' + it[1] + '</span></button>';
    }).join('');
    sig.call = null;
  }
  function arm(tool) {
    armed = tool;
    Array.prototype.forEach.call(tray.querySelectorAll('.item'), function (el) { el.classList.toggle('armed', el.dataset.tool === armed); });
  }

  function setSig(name, value, fn) { if (sig[name] !== value) { sig[name] = value; fn(value); } }

  // Le tiroir dont le joueur a besoin maintenant gigote
  function wanted() {
    if (b.fire > 0) return 'rescue';
    if (b.damages.length) return 'tools';
    if (b.lit && (b.smoke > 25 || net.steamLeaks > 0 || net.fed < net.total)) return 'pipes';
    if (!b.lit && !b.igniting && net.fed > 0 && net.smokeOut) return 'fire';
    return '';
  }

  function refresh() {
    var pw = SIM.power(b, net);
    setSig('needle', Math.round(b.heat), function (v) {
      $('#needle').setAttribute('transform', 'rotate(' + (-120 + clamp(v, 0, 140) / 140 * 240) + ' 130 335)');
    });
    setSig('veil', Math.round(b.smoke / 4), function (v) { $('#smoke-veil').setAttribute('opacity', (v * 4 / 100 * 0.55).toFixed(2)); });
    setSig('glow', b.lit ? Math.round(b.heat / 5) : 0, function (v) { $('#foyer-glow').setAttribute('opacity', Math.min(0.9, v / 18).toFixed(2)); });
    setSig('fuel', b.fuel.map(function (f) { return f.k[0]; }).join('') + (b.starter ? '+' : ''), renderFuel);
    setSig('dmg', b.damages.map(function (d) { return d.kind + d.step; }).join() + b.rust, renderDamages);
    setSig('pipes', netVer + ':' + flowing('steam') + flowing('smoke'), renderPipes);
    setSig('stars', Math.floor(b.stars), function (v) {
      var el = $('#star-count'); el.textContent = v;
      el.parentNode.classList.remove('bump'); void el.parentNode.offsetWidth; el.parentNode.classList.add('bump');
    });
    var next = P.LEVELS[b.level + 1];
    setSig('lv', b.level + ':' + (next && b.stars >= next.stars), function () {
      renderLevels();
      if (next && b.stars >= next.stars) AC.audio.play('star');
    });
    setSig('pow', Math.round(pw * 20), function (v) { $('#power-bar').style.width = v * 5 + '%'; });
    setSig('fire', b.fire > 0, function (v) { $('#screen-atelier').classList.toggle('on-fire', v); });
    setSig('call', wanted(), function (v) {
      Array.prototype.forEach.call(tabs.children, function (el) { el.classList.toggle('call', el.dataset.d === v && v !== drawer); });
    });
  }

  // ---------- Effets ----------
  function every(name, rate, dt, fn) {
    var a = (acc[name] || 0) + rate * dt;
    while (a >= 1) { a -= 1; fn(); }
    acc[name] = a;
  }
  function burst(kind, x, y, n, o) { for (var i = 0; i < n; i++) parts.emit(kind, x, y, o); }
  function leakPoint(l) {
    var e = edge(l.x, l.y, l.d), d = l.source ? 1 : l.d;
    return { x: e.x + (l.source ? 6 : 0), y: e.y, vx: P.DX[d], vy: P.DY[d] };
  }

  function effects(dt) {
    var pr = SIM.pressure(b), onFire = b.fire > 0;
    if (b.lit) every('flame', 14 + b.heat * 0.35, dt, function () {
      parts.emit('flame', rnd(92, 168), rnd(496, 512), { vy: -45, spread: 30, size: 0.9 + b.heat / 110 });
    });
    if (b.igniting > 0) every('ignite', 14, dt, function () { parts.emit('spark', rnd(100, 160), 500, { vy: -120, spread: 90 }); });
    if (b.lit && !onFire) {
      net.smoke.leaks.forEach(function (l, i) {
        var p = leakPoint(l);
        every('sm' + i, 7, dt, function () { parts.emit('smoke', p.x, p.y, { vx: p.vx * 55, vy: p.vy * 55 - 15, spread: 24 }); });
      });
    }
    if (pr > 0.05 && !onFire) {
      net.steam.leaks.forEach(function (l, i) {
        var p = leakPoint(l);
        every('st' + i, 12 * pr, dt, function () { parts.emit('steam', p.x, p.y, { vx: p.vx * 110, vy: p.vy * 110, spread: 36 }); });
      });
      b.damages.forEach(function (d) {
        every('dm' + d.kind, 4, dt, function () { parts.emit('steam', DMG[d.kind].x, DMG[d.kind].y, { vy: -30, spread: 50, size: 0.7 }); });
      });
    }
    if (onFire) {
      var f = b.fire / 100;
      every('bigflame', 25 + 70 * f, dt, function () {
        parts.emit('bigflame', rnd(40, 220), rnd(250, 540), { vy: -60, spread: 50, size: 0.6 + f });
      });
      every('soot', 6 + 10 * f, dt, function () { parts.emit('soot', rnd(60, 200), rnd(200, 260), { vy: -50, spread: 40 }); });
    }
    if (spray) {
      var dx = BC.x - spray.x, dy = BC.y - spray.y, n = Math.hypot(dx, dy) || 1;
      every('spray', 80, dt, function () {
        parts.emit('water', spray.x, spray.y, { vx: dx / n * 560, vy: dy / n * 560 - 120, spread: 90 });
      });
    }
  }

  function fireOut() {
    AC.audio.play('out'); AC.audio.play('tada');
    burst('steam', BC.x, 380, 40, { vy: -80, spread: 260, size: 1.6 });
    burst('star', BC.x, 300, 6, { vy: -80, spread: 200 });
    AC.store.save();
  }

  // Petite bulle d'aide qui disparaît toute seule
  function hint(icon, x, y) {
    var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
    g.innerHTML = '<g class="bob"><circle r="26" class="hint-bubble"/><use href="#i-' + icon + '" x="-19" y="-19" width="38" height="38"/></g>';
    $('#L-hints').appendChild(g);
    setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 2200);
  }
  function miss() {
    AC.audio.play('bonk');
    var el = $('#boiler'); el.classList.remove('target'); void el.getBoundingClientRect(); el.classList.add('target');
    return false;
  }

  // ---------- Utiliser un objet sur la scène ----------
  function changed() { netDirty = true; AC.store.save(); }

  function rotate(k) {
    var p = b.cells[k]; if (!p) return;
    p.rot = (p.rot + 1) % 4;
    AC.audio.play('turn'); changed();
  }

  function useTool(tool, pt, moved) {
    if (isPipe(tool)) {
      var c = cellAt(pt);
      if (!c || P.isPillar(L, c.x, c.y)) { if (!moved) AC.audio.play('bonk'); return false; }
      var k = P.key(c.x, c.y), ex = b.cells[k];
      if (!moved && ex && ex.type === tool) { rotate(k); return true; }
      b.cells[k] = { type: tool, rot: moved ? moved.rot : P.bestRot(L, b.cells, c.x, c.y, tool) };
      AC.audio.play('pop'); changed();
      return true;
    }
    var onBoiler = inRect(pt, BZ), near = pt.x < 430;
    switch (tool) {
      case 'wood': case 'coal':
        if (!onBoiler) return miss();
        if (!SIM.addFuel(b, tool)) { AC.audio.play('bonk'); return false; }
        AC.audio.play('thud'); burst('spark', 130, 490, b.lit ? 8 : 0, { vy: -150, spread: 160 });
        AC.store.save(); return true;
      case 'starter':
        if (!onBoiler) return miss();
        if (b.lit || b.starter || b.fire > 0) { AC.audio.play('bonk'); return false; }
        b.starter = true; AC.audio.play('pop'); AC.store.save(); return true;
      case 'match':
        if (!onBoiler) return miss();
        var r = SIM.strike(b);
        if (r === 'already') return false;
        AC.audio.play('strike'); burst('spark', 130, 480, 10, { vy: -120, spread: 180 });
        if (r === 'nofuel') hint('wood', 130, 400);
        return r === 'ok';
      case 'wrench': case 'hammer': case 'screw': case 'nail':
        return repair(tool, pt);
      case 'extinguisher':
        if (!near) return miss();
        AC.audio.play('foam'); burst('foam', BC.x, 380, 45, { vy: -40, spread: 300 });
        if (b.fire > 0) { if (SIM.extinguish(b, 40)) fireOut(); } else SIM.smother(b);
        return true;
      case 'bucket':
        if (!near) return miss();
        AC.audio.play('splash'); burst('water', BC.x, 280, 45, { vy: -60, spread: 320 });
        if (b.fire > 0) { if (SIM.extinguish(b, 22)) fireOut(); } else SIM.cool(b);
        return true;
    }
    return false;
  }

  function repair(tool, pt) {
    var best = null, bd = 1e9;
    b.damages.forEach(function (d) {
      if (SIM.nextTool(d) !== tool) return;
      var dist = Math.hypot(pt.x - DMG[d.kind].x, pt.y - DMG[d.kind].y);
      if (dist < bd) { bd = dist; best = d; }
    });
    if (!best || bd > 240) { AC.audio.play('bonk'); return false; }
    var p = DMG[best.kind], r = SIM.repair(b, best.kind, tool);
    AC.audio.play(REPAIR_SFX[tool]); burst('spark', p.x, p.y, 10, { vy: -120, spread: 240 });
    if (r === 'fixed') { AC.audio.play('tada'); burst('star', p.x, p.y, 5, { vy: -70, spread: 160 }); }
    AC.store.save();
    return true;
  }

  // ---------- Glisser-déposer (doigt, stylet, souris) ----------
  function showGhost(e) {
    ghost.innerHTML = hand.from === 'grid' ? D.pipeIcon(hand.tool, hand.pipe.rot) : D.toolIcon(hand.tool);
    ghost.hidden = false; moveGhost(e);
  }
  function moveGhost(e) {
    ghost.style.transform = 'translate(' + e.clientX + 'px,' + (e.clientY - (e.pointerType === 'touch' ? 26 : 0)) + 'px)';
  }
  function highlight(c) {
    var el = $('#cell-hi');
    if (!c || P.isPillar(L, c.x, c.y)) { el.setAttribute('width', 0); el.setAttribute('height', 0); return; }
    el.setAttribute('x', G.x + c.x * G.cs + 3); el.setAttribute('y', G.y + c.y * G.cs + 3);
    el.setAttribute('width', G.cs - 6); el.setAttribute('height', G.cs - 6);
  }
  function setSpray(e, pt) {
    if (!spray) spray = { id: e.pointerId, t: 0 };
    spray.x = pt.x; spray.y = pt.y;
  }

  function onTrayDown(e) {
    var el = e.target.closest('.item'); if (!el || hand) return;
    e.preventDefault(); AC.audio.unlock();
    hand = { from: 'tray', tool: el.dataset.tool, x0: e.clientX, y0: e.clientY, moved: false, id: e.pointerId };
  }
  function onSceneDown(e) {
    if (hand || !b) return;
    e.preventDefault(); AC.audio.unlock();
    var pt = toScene(e), c = cellAt(pt), k = c && P.key(c.x, c.y), pipe = k && b.cells[k];
    if (armed === 'hose') { setSpray(e, pt); return; }
    if (armed && (isPipe(armed) || !pipe)) { useTool(armed, pt, null); return; }
    if (pipe) hand = { from: 'grid', tool: pipe.type, pipe: pipe, key: k, x0: e.clientX, y0: e.clientY, moved: false, id: e.pointerId };
  }
  function onMove(e) {
    if (spray && !hand && e.pointerId === spray.id) setSpray(e, toScene(e));
    if (!hand || e.pointerId !== hand.id) return;
    if (!hand.moved) {
      if (Math.hypot(e.clientX - hand.x0, e.clientY - hand.y0) < 9) return;
      hand.moved = true;
      if (hand.from === 'grid') { delete b.cells[hand.key]; changed(); }
      showGhost(e);
    }
    moveGhost(e);
    var pt = toScene(e);
    if (isPipe(hand.tool)) highlight(pt.inside ? cellAt(pt) : null);
    if (hand.tool === 'hose') { if (pt.inside) setSpray(e, pt); else spray = null; }
  }
  function onUp(e) {
    if (spray && e.pointerId === spray.id) spray = null;
    if (!hand || e.pointerId !== hand.id) return;
    var h = hand; hand = null;
    ghost.hidden = true; highlight(null);
    if (!h.moved) {
      if (h.from === 'tray') { arm(armed === h.tool ? null : h.tool); AC.audio.play('key'); }
      else rotate(h.key);
      return;
    }
    if (h.tool === 'hose') return;
    var pt = toScene(e);
    if (e.type === 'pointercancel') { if (h.from === 'grid') { b.cells[h.key] = h.pipe; changed(); } return; }
    var ok = pt.inside && useTool(h.tool, pt, h.from === 'grid' ? h.pipe : null);
    if (!ok && h.from === 'grid') { AC.audio.play('poof'); AC.store.save(); }   // sorti de la grille = enlevé
  }

  // ---------- Barre du haut ----------
  function upgrade(i, el) {
    var lv = P.LEVELS[i];
    if (i !== b.level + 1 || b.stars < lv.stars) {
      if (i > b.level) { AC.audio.play('bonk'); el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }
      return;
    }
    b.level = i; P.prune(lv, b.cells);
    buildScene(); changed();
    AC.audio.play('tada'); burst('star', 600, 300, 14, { vy: -60, spread: 500 });
  }
  function skipMonth() {
    AC.audio.play('skip');
    AC.ui.flash('<div class="card skip">' + D.icon('skip') + '<div>1 mois plus tard…</div></div>', 1500, function () {
      SIM.elapse(b, 30 * SIM.DAY);
      parts.clear(); AC.store.save();
    });
  }

  // ---------- Cycle de vie ----------
  function init() {
    svg = $('#scene'); ghost = $('#ghost'); tray = $('#tray'); tabs = $('#drawer-tabs');
    parts = new AC.Particles($('#at-fx'), W, H);
    tray.addEventListener('pointerdown', onTrayDown);
    svg.addEventListener('pointerdown', onSceneDown);
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
    tabs.addEventListener('click', function (e) {
      var el = e.target.closest('.tab'); if (!el) return;
      AC.audio.unlock(); AC.audio.play('key');
      drawer = el.dataset.d; armed = null; renderTray();
    });
    $('#levels').addEventListener('click', function (e) {
      var el = e.target.closest('.lv'); if (el) { AC.audio.unlock(); upgrade(+el.dataset.l, el); }
    });
    $('#btn-time').addEventListener('click', function () { AC.audio.unlock(); skipMonth(); });
    renderTray();
  }

  function open(boiler) {
    b = boiler; armed = null; hand = null; spray = null; acc = {};
    var away = (Date.now() - b.last) / 1000;
    if (away > 1) SIM.elapse(b, away);
    b.last = Date.now();
    $('#at-name').textContent = 'C' + b.n;
    buildScene(); parts.clear(); renderTray();
  }
  function close() {
    if (b) { b.last = Date.now(); AC.store.saveNow(); }
    b = null; spray = null; hand = null; ghost.hidden = true;
    AC.audio.ambient({});
  }
  function fit() { AC.ui.fitBox($('#at-wrap'), $('#at-box'), parts); }

  // Fait avancer la chaudière ouverte (appelé aussi depuis l'écran Machine)
  function simulate(elapsed, visible) {
    if (!b) return;
    b.last = Date.now();
    // Longue absence (onglet en veille) : on saute le temps d'un coup
    if (elapsed > 20) { SIM.elapse(b, elapsed); return; }
    if (netDirty) { net = P.analyse(L, b.cells); netDirty = false; netVer++; }
    if (!visible) spray = null;
    // Petits pas fixes : la simulation ne dépend pas de la fluidité de l'affichage
    for (var left = elapsed; left > 0.0005; left -= 0.05) {
      var dt = Math.min(left, 0.05);
      SIM.step(b, dt, net).forEach(function (e) { AC.audio.play(e === 'lit' ? 'whoosh' : e === 'fire' ? 'alarm' : 'poof'); });
      if (spray && Math.hypot(spray.x - BC.x, spray.y - BC.y) < 340) {
        if (b.fire > 0) { if (SIM.extinguish(b, 45 * dt)) fireOut(); }
        else if (b.lit || b.igniting > 0) { spray.t += dt; if (spray.t > 0.7) { SIM.smother(b); AC.audio.play('out'); } }
      }
    }
    var pr = SIM.pressure(b);
    AC.audio.ambient({
      fire: b.fire > 0 ? 1 : b.lit ? clamp(b.heat / 100, 0.2, 1) : 0,
      hiss: b.fire > 0 || pr < 0.05 ? 0 : pr * (net.steamLeaks ? 1 : net.fed ? 0.25 : 0.6),
      spray: !!spray, alarm: b.fire > 0
    });
    saveT += elapsed;
    if (saveT > 4) { saveT = 0; AC.store.save(); }
  }

  function render(dt) {
    if (!b || !net) return;
    effects(dt);
    refresh();
    parts.update(dt); parts.draw();
  }

  AC.atelier = {
    init: init, open: open, close: close, fit: fit, simulate: simulate, render: render,
    info: function () { return { b: b, net: net, power: b && net ? SIM.power(b, net) : 0 }; }
  };
})();

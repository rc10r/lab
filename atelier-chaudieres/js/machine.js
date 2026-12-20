/* Écrans 3 et 4 — nommer la machine (clavier virtuel), puis la regarder tourner. */
(function () {
  'use strict';
  var AC = window.AC, D = AC.draw;
  function $(s) { return document.querySelector(s); }

  var KEYS = 'AZERTYUIOPQSDFGHJKLMWXCVBNÉÈÀÇ'.split('');
  var SUGGEST = ['Locomotive', 'Fusée', 'Usine à bonbons', 'Manège'];
  var MAX = 18, FLOOR = 540;
  var PALETTE = ['#e23b2e', '#3b8fe0', '#5fba56', '#ffd23f', '#ee6fb3', '#7ad0c0', '#ff9d2e', '#9b7fe0'];

  var b = null, name = '';
  var svg, parts, anim = [], custom = null, puff = null;
  var phase = 0, smooth = 0, acc = 0, sig = {};

  // ---------- Écran 3 : le nom ----------
  function showName() { $('#mname-text').textContent = name; }
  function type(ch) {
    if (ch === 'erase') name = name.slice(0, -1);
    else if (name.length < MAX && !(ch === ' ' && (!name || name.slice(-1) === ' '))) name += ch;
    AC.audio.play('key'); showName();
  }
  function validate() {
    var n = name.trim();
    if (!n) {
      var f = $('#mname'); f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake');
      AC.audio.play('bonk'); return;
    }
    b.machine = n; AC.store.save();
    AC.audio.play('whistle');
    AC.ui.show('machine');
  }
  function openSetup(boiler) { b = boiler; name = b.machine || ''; showName(); }

  function initSetup() {
    var s = KEYS.map(function (k) { return '<button class="key" data-k="' + k + '">' + k + '</button>'; }).join('');
    s += '<button class="key" data-k="-">-</button><button class="key" data-k="\'">\'</button>' +
      '<button class="key wide" data-k=" " aria-label="Espace">&nbsp;</button>' +
      '<button class="key w2" data-k="erase" aria-label="Effacer">' + D.icon('erase') + '</button>';
    $('#keyboard').innerHTML = s;
    $('#keyboard').addEventListener('pointerdown', function (e) {
      var k = e.target.closest('.key'); if (!k) return;
      e.preventDefault(); AC.audio.unlock(); type(k.dataset.k);
    });
    $('#suggest').innerHTML = SUGGEST.map(function (n) { return '<button class="btn" data-n="' + n + '">' + n + '</button>'; }).join('');
    $('#suggest').addEventListener('click', function (e) {
      var el = e.target.closest('.btn'); if (!el) return;
      AC.audio.unlock(); name = el.dataset.n.toUpperCase(); AC.audio.play('pop'); showName();
    });
    // Un vrai clavier marche aussi
    document.addEventListener('keydown', function (e) {
      if (!$('#screen-setup').classList.contains('active') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Backspace') { e.preventDefault(); type('erase'); }
      else if (e.key === 'Enter') { e.preventDefault(); validate(); }
      else if (e.key.length === 1 && /[a-zà-ÿ0-9 '\-]/i.test(e.key)) { e.preventDefault(); type(e.key.toUpperCase()); }
    });
  }

  // ---------- Écran 4 : pièces de dessin ----------
  function gear(cx, cy, r, teeth, color, k) {
    return '<g class="a-spin" data-cx="' + cx + '" data-cy="' + cy + '" data-k="' + k + '">' +
      '<path d="' + D.gearPath(cx, cy, r, teeth) + '" fill="' + color + '" class="ln"/>' +
      '<path d="M' + (cx - r * 0.55) + ',' + cy + ' H' + (cx + r * 0.55) + ' M' + cx + ',' + (cy - r * 0.55) + ' V' + (cy + r * 0.55) + '" class="ln thin nofill"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.22 + '" fill="#fff" class="ln thin"/></g>';
  }
  function wheel(cx, cy, r, color, k) {
    var q = r * 0.5;
    return '<g class="a-spin" data-cx="' + cx + '" data-cy="' + cy + '" data-k="' + k + '">' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '" class="ln"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.72 + '" fill="#fff" class="ln thin"/>' +
      '<path d="M' + (cx - r * 0.72) + ',' + cy + ' H' + (cx + r * 0.72) + ' M' + cx + ',' + (cy - r * 0.72) + ' V' + (cy + r * 0.72) +
      ' M' + (cx - q) + ',' + (cy - q) + ' L' + (cx + q) + ',' + (cy + q) + ' M' + (cx - q) + ',' + (cy + q) + ' L' + (cx + q) + ',' + (cy - q) + '" class="ln thin nofill"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r * 0.2 + '"/></g>';
  }

  var MACHINES = {
    loco: function () {
      var s = '<path d="M200,' + FLOOR + ' H900" class="ln nofill"/><clipPath id="m-clip"><rect x="200" y="530" width="700" height="40"/></clipPath>' +
        '<g clip-path="url(#m-clip)"><g class="a-scroll" data-w="50" data-k="2.5">';
      for (var x = 200; x <= 950; x += 50) s += '<rect x="' + x + '" y="543" width="26" height="10" class="ln thin woodf"/>';
      s += '</g></g>';
      s += '<rect x="250" y="466" width="545" height="22" rx="6" fill="#555" class="ln"/>';
      s += '<path d="M690,362 V312 H672 L662,282 H748 L738,312 H720 V362 Z" fill="#555" class="ln"/>';
      s += '<path d="M510,362 Q510,326 540,326 Q570,326 570,362 Z" fill="#ffd23f" class="ln"/>';
      s += '<rect x="400" y="360" width="365" height="112" rx="30" fill="#e23b2e" class="ln"/>';
      s += '<path d="M470,360 V472 M620,360 V472" class="ln thin nofill"/>';
      s += '<rect x="260" y="290" width="150" height="190" rx="10" fill="#3b8fe0" class="ln"/>';
      s += '<rect x="284" y="314" width="76" height="62" rx="8" fill="#d8eeff" class="ln"/><path d="M244,290 H426" class="ln" stroke-width="12"/>';
      s += '<path d="M795,470 L856,' + FLOOR + ' H786 Z" fill="#555" class="ln"/><circle id="m-lamp" cx="772" cy="390" r="13" fill="#ffd23f" class="ln"/>';
      s += wheel(322, 512, 28, '#555', 1.5) + wheel(470, 498, 42, '#ffd23f', 1) + wheel(570, 498, 42, '#ffd23f', 1) + wheel(670, 498, 42, '#ffd23f', 1) + wheel(760, 514, 26, '#555', 1.6);
      s += '<g class="a-crank" data-r="20" data-k="1"><path d="M470,498 H670" class="ln" stroke-width="9"/><circle cx="470" cy="498" r="7"/><circle cx="570" cy="498" r="7"/><circle cx="670" cy="498" r="7"/></g>';
      return { svg: s, inlet: [262, 420], puff: { x: 705, y: 272, kind: 'steam', rate: 9 } };
    },
    rocket: function () {
      var s = '<path d="M360,' + FLOOR + ' H650" class="ln" stroke-width="12"/>';
      s += '<path d="M670,' + FLOOR + ' V230 M670,270 H612 M670,400 H604 M646,' + FLOOR + ' L670,470 L694,' + FLOOR + '" class="ln nofill"/>';
      s += '<path d="M372,500 Q410,500 448,440" class="ln nofill" stroke-width="8"/>';
      s += '<rect x="290" y="440" width="84" height="100" rx="8" fill="#9db7cf" class="ln"/>' + gear(332, 440, 38, 10, '#aeb6bf', 1) + gear(391, 404, 22, 8, '#ffd23f', -1.7);
      s += '<g id="m-rocket"><g id="m-flame" style="display:none"><path d="M466,478 Q500,640 534,478 Z" fill="#ff7a1a" class="ln"/><path d="M482,478 Q500,570 518,478 Z" fill="#ffd23f"/></g>' +
        '<path d="M446,380 L398,' + FLOOR + ' L446,462 Z M554,380 L602,' + FLOOR + ' L554,462 Z" fill="#e23b2e" class="ln"/>' +
        '<path d="M470,458 H530 L540,480 H460 Z" fill="#555" class="ln"/>' +
        '<path d="M500,210 Q560,290 554,460 H446 Q440,290 500,210 Z" fill="#fdfdfd" class="ln"/>' +
        '<path d="M500,210 Q526,245 537,275 H463 Q474,245 500,210 Z" fill="#e23b2e" class="ln"/>' +
        '<circle cx="500" cy="335" r="24" fill="#8fd0ff" class="ln"/><path d="M450,410 H550" class="ln thin nofill"/></g>';
      return {
        svg: s, inlet: [292, 490], puff: { x: 500, y: 532, kind: 'steam', rate: 14, wide: true },
        update: function (p, ph) {
          var lift = p * 100, shake = p > 0.03 ? Math.sin(ph * 9) * 2 * p : 0;
          $('#m-rocket').setAttribute('transform', 'translate(' + shake.toFixed(1) + ' ' + (-lift + Math.sin(ph * 2) * 4 * p).toFixed(1) + ')');
          var fl = $('#m-flame');
          fl.style.display = p > 0.03 ? '' : 'none';
          fl.setAttribute('transform', 'translate(500 478) scale(' + (0.7 + 0.3 * p) + ' ' + (p * (0.85 + 0.2 * Math.sin(ph * 13))).toFixed(2) + ') translate(-500 -478)');
        }
      };
    },
    candy: function () {
      var cols = ['#e23b2e', '#5fba56', '#3b8fe0'], s = '', i;
      s += '<rect x="700" y="150" width="40" height="100" fill="#7a3fb0" class="ln"/>';
      s += '<path d="M330,250 V200 L437,250 V200 L545,250 V200 L652,250 V200 L760,250 Z" fill="#ee6fb3" class="ln"/>';
      s += '<rect x="330" y="250" width="430" height="200" fill="#ffd9ec" class="ln"/>';
      s += '<rect x="360" y="282" width="200" height="130" rx="10" fill="#fff" class="ln"/>' + gear(420, 348, 44, 10, '#ffd23f', 1) + gear(497, 334, 30, 8, '#7ad0c0', -1.47);
      s += '<rect x="596" y="270" width="88" height="14" class="ln metal-dark"/>';
      s += '<g class="a-slide" data-ay="22" data-k="2"><rect x="631" y="262" width="18" height="74" fill="#dfe4e9" class="ln thin"/><rect x="606" y="334" width="68" height="36" rx="5" class="ln metal"/></g>';
      s += '<path d="M300,494 V' + FLOOR + ' M820,494 V' + FLOOR + '" class="ln nofill"/>';
      s += '<rect x="250" y="470" width="620" height="24" rx="12" fill="#666" class="ln"/>' + wheel(263, 482, 10, '#aeb6bf', -3) + wheel(857, 482, 10, '#aeb6bf', -3);
      s += '<clipPath id="m-clip"><rect x="250" y="420" width="620" height="52"/></clipPath><g clip-path="url(#m-clip)"><g class="a-scroll" data-w="360" data-k="-3">';
      for (i = 0; i < 9; i++) {
        var x = 250 + i * 120, c = cols[i % 3];
        s += '<path d="M' + (x - 14) + ',452 l-13,-9 v18 z M' + (x + 14) + ',452 l13,-9 v18 z" fill="' + c + '" class="ln thin"/>' +
          '<circle cx="' + x + '" cy="452" r="15" fill="' + c + '" class="ln thin"/><path d="M' + (x - 7) + ',449 q7,-7 14,0" class="ln thin nofill" stroke="#fff"/>';
      }
      s += '</g></g>';
      return { svg: s, inlet: [332, 400], puff: { x: 720, y: 140, kind: 'pinksteam', rate: 8 } };
    },
    carousel: function () {
      var s = '', x, i, cols = ['#fdfdfd', '#ffd23f', '#7ad0c0', '#ff9d2e'];
      s += '<rect x="490" y="210" width="20" height="312" fill="#ffd23f" class="ln"/>';
      s += '<path d="M290,520 H710 L690,' + FLOOR + ' H310 Z" fill="#e23b2e" class="ln"/>';
      for (i = 0; i < 4; i++) {
        s += '<g class="a-orbit" data-i="' + i + '"><path d="M0,-170 V120" class="ln thin nofill"/>' +
          '<path d="M-36,-4 Q-56,0 -52,22" class="ln nofill"/><path d="M-22,14 L-28,44 M-8,16 L-6,46 M12,16 L18,44 M26,12 L36,40" class="ln nofill"/>' +
          '<ellipse rx="36" ry="18" fill="' + cols[i] + '" class="ln"/><path d="M22,-10 L40,-44 L62,-38 L58,-25 L43,-23 L37,0 Z" fill="' + cols[i] + '" class="ln"/>' +
          '<path d="M-12,-17 Q0,-24 12,-17 L10,-6 H-10 Z" fill="#e23b2e" class="ln thin"/><circle cx="50" cy="-35" r="2.5"/></g>';
      }
      s += '<path id="m-canopy" d="M270,230 L500,120 L730,230 Z" fill="#ee6fb3" class="ln"/><path d="M500,120 L385,230 M500,120 L615,230 M500,120 V230" class="ln thin nofill"/>';
      for (x = 270; x < 730; x += 46) s += '<path d="M' + x + ',230 a23,23 0 0 0 46,0 Z" fill="#fff" class="ln thin"/>';
      s += '<path d="M500,120 V86 L532,97 L500,108" fill="#3b8fe0" class="ln"/>';
      s += gear(322, 492, 34, 9, '#aeb6bf', 1);
      return {
        svg: s, inlet: [300, 500], puff: { x: 500, y: 100, kind: 'star', rate: 2, wide: true },
        update: function (p, ph) {
          var order = [];
          for (var j = 0; j < orbit.length; j++) {
            var a = ph * 0.5 + j * Math.PI / 2 + 0.4, z = Math.cos(a), sc = 0.9 + 0.14 * z;
            orbit[j].setAttribute('transform', 'translate(' + (500 + 185 * Math.sin(a)).toFixed(1) + ' ' + (392 + 12 * Math.sin(ph * 2 + j * 1.7)).toFixed(1) + ') scale(' + sc.toFixed(2) + ')');
            order.push({ el: orbit[j], z: z });
          }
          // les chevaux du fond passent derrière ceux de devant
          order.sort(function (p1, p2) { return p1.z - p2.z; });
          var key = order.map(function (o) { return o.el.dataset.i; }).join('');
          if (key !== depth) { depth = key; order.forEach(function (o) { anchor.parentNode.insertBefore(o.el, anchor); }); }
        }
      };
    },
    // Une machine inventée : son allure dépend des lettres de son nom
    generic: function (nm) {
      var r = seeded(nm), col = function () { return PALETTE[Math.floor(r() * PALETTE.length)]; }, s = '';
      s += '<path d="M385,500 V' + FLOOR + ' M655,500 V' + FLOOR + '" class="ln" stroke-width="10"/>';
      s += '<path d="M405,332 V286 H394 L384,262 H456 L446,286 H435 V332 Z" fill="#555" class="ln"/>';
      s += '<path d="M590,332 V310" class="ln nofill"/><circle id="m-lamp" cx="590" cy="292" r="20" fill="#ffd23f" class="ln"/>';
      if (r() > 0.4) s += '<g class="a-slide" data-ay="7" data-k="3"><path d="M655,332 V282" class="ln nofill"/><circle cx="655" cy="272" r="10" fill="' + col() + '" class="ln"/></g>';
      s += '<rect x="700" y="378" width="62" height="54" rx="6" class="ln metal"/>' +
        '<g class="a-slide" data-ax="24" data-k="2"><rect x="762" y="398" width="62" height="14" fill="#dfe4e9" class="ln thin"/><circle cx="830" cy="405" r="15" fill="' + col() + '" class="ln"/></g>';
      s += '<rect x="340" y="330" width="360" height="172" rx="26" fill="' + col() + '" class="ln"/>';
      s += '<rect x="356" y="346" width="328" height="140" rx="16" fill="#fffdf5" class="ln thin"/>';
      // un train d'engrenages qui remplit la vitre, chacun entraînant le suivant
      var rad = 34 + r() * 12, cx = 364 + rad, cy = 404, k = 1;
      for (var i = 0; i < 8; i++) {
        s += gear(cx, cy, rad, Math.max(7, Math.round(rad / 4)), col(), +k.toFixed(2));
        var nr = 24 + r() * 22, ny = i % 2 ? 400 : 432, d = (rad + nr) * 0.93, dy = ny - cy;
        var nx = cx + Math.sqrt(Math.max(100, d * d - dy * dy));
        if (nx + nr > 678) break;
        k = -k * rad / nr; cx = nx; cy = ny; rad = nr;
      }
      return { svg: s, inlet: [342, 440], puff: { x: 420, y: 254, kind: 'steam', rate: 8 } };
    }
  };
  var orbit = [], anchor = null, depth = '';

  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
  }
  function kindOf(nm) {
    var n = nm.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    if (/loco|train|wagon|tchou/.test(n)) return 'loco';
    if (/fusee|rocket|espace|navette/.test(n)) return 'rocket';
    if (/bonbon|sucre|chocolat|gateau|confis/.test(n)) return 'candy';
    if (/manege|carrousel|carousel|chevaux/.test(n)) return 'carousel';
    return 'generic';
  }

  function frame(nm, inlet) {
    var s = '<path d="M0,' + (FLOOR + 2) + ' H1000" class="ln nofill"/>', x;
    for (x = 14; x < 1000; x += 44) s += '<path d="M' + x + ',' + (FLOOR + 30) + ' l14,-14" class="ln thin nofill" opacity=".35"/>';
    var d = 'M-10,' + inlet[1] + ' H' + inlet[0];
    s += '<path class="m-pipe-out" d="' + d + '"/><path class="m-pipe" d="' + d + '"/><path id="m-flow" class="m-flow" d="' + d + '"/>';
    var fs = Math.min(42, 400 / (Math.max(4, nm.length) * 0.62));
    s += '<path d="M370,0 V24 M630,0 V24" class="ln thin nofill"/><rect x="270" y="22" width="460" height="64" rx="12" fill="#f3d9a4" class="ln"/>' +
      '<text class="m-name" x="500" y="' + (54 + fs * 0.35) + '" font-size="' + fs.toFixed(0) + '">' + D.esc(nm) + '</text>';
    s += '<use href="#i-bolt" x="918" y="98" width="48" height="48"/><rect x="920" y="150" width="44" height="330" rx="22" fill="#fff" class="ln"/>' +
      '<clipPath id="pw-clip"><rect x="925" y="155" width="34" height="320" rx="17"/></clipPath>' +
      '<rect id="pw-fill" clip-path="url(#pw-clip)" x="925" y="475" width="34" height="0"/>' +
      '<path d="M920,235 h12 M920,315 h12 M920,395 h12" class="ln thin nofill"/>';
    return s;
  }

  function openView(boiler) {
    b = boiler;
    var m = MACHINES[kindOf(b.machine)](b.machine);
    svg.innerHTML = frame(b.machine, m.inlet) + m.svg;
    custom = m.update || null; puff = m.puff || null;
    anim = Array.prototype.map.call(svg.querySelectorAll('.a-spin,.a-slide,.a-crank,.a-scroll'), function (el) {
      var d = {}; Object.keys(el.dataset).forEach(function (k) { d[k] = +el.dataset[k]; });
      return { el: el, c: el.classList[0], d: d };
    });
    orbit = Array.prototype.slice.call(svg.querySelectorAll('.a-orbit'));
    anchor = $('#m-canopy'); depth = '';
    parts.clear(); phase = 0; smooth = 0; sig = {};
  }

  function animate(ph) {
    for (var i = 0; i < anim.length; i++) {
      var a = anim[i], d = a.d, t, v;
      if (a.c === 'a-spin') t = 'rotate(' + ((ph * d.k * 57.3) % 360).toFixed(1) + ' ' + d.cx + ' ' + d.cy + ')';
      else if (a.c === 'a-slide') { v = Math.sin(ph * d.k); t = 'translate(' + ((d.ax || 0) * v).toFixed(1) + ' ' + ((d.ay || 0) * v).toFixed(1) + ')'; }
      else if (a.c === 'a-crank') t = 'translate(' + (Math.cos(ph * d.k) * d.r).toFixed(1) + ' ' + (Math.sin(ph * d.k) * d.r).toFixed(1) + ')';
      else { v = (ph * d.k * 20) % d.w; if (v < 0) v += d.w; t = 'translate(' + (-v).toFixed(1) + ' 0)'; }
      a.el.setAttribute('transform', t);
    }
  }

  // Pourquoi la machine manque d'énergie : les icônes à montrer
  function why(info) {
    var B = info.b, net = info.net;
    if (!B || !net) return '';
    if (B.fire > 0) return 'alert,extinguisher';
    if (B.damages.length) return 'wrench';
    if (!B.lit) return B.igniting > 0 ? '' : 'match';
    if (net.fed < net.total || net.steamLeaks > 0) return 'pipe';
    if (AC.sim.pressure(B) < 0.5 && B.heat > 40) return 'wood';
    return '';
  }
  function setSig(n, v, fn) { if (sig[n] !== v) { sig[n] = v; fn(v); } }

  function render(dt) {
    var info = AC.atelier.info(), pw = info.power;
    smooth += (pw - smooth) * Math.min(1, dt * 3);
    if (smooth < 0.005) smooth = 0;
    phase += dt * smooth * 5;
    if (smooth > 0 || !sig.drawn) { animate(phase); if (custom) custom(smooth, phase); sig.drawn = true; }
    setSig('pw', Math.round(smooth * 64), function (v) {
      var h = 320 * v / 64, el = $('#pw-fill');
      el.setAttribute('y', 475 - h); el.setAttribute('height', h);
      el.setAttribute('fill', v < 20 ? '#e23b2e' : v < 42 ? '#ff9d2e' : '#5fba56');
      var lamp = $('#m-lamp'); if (lamp) lamp.setAttribute('fill-opacity', (0.15 + 0.85 * v / 64).toFixed(2));
    });
    setSig('on', smooth > 0.03, function (v) {
      $('#m-flow').classList.toggle('on', v);
      if (v && sig.started) AC.audio.play('whistle');
      sig.started = true;
    });
    if (puff && smooth > 0.03) {
      acc += puff.rate * smooth * dt;
      while (acc >= 1) { acc -= 1; parts.emit(puff.kind, puff.x, puff.y, { vy: -70, vx: puff.wide ? (Math.random() - 0.5) * 300 : 0, spread: 30, size: 1.3 }); }
    }
    setSig('why', why(info), function (v) {
      var el = $('#m-status');
      el.hidden = !v;
      el.innerHTML = v.split(',').map(function (i) { return i === 'pipe' ? D.pipeIcon('elbow') : i ? D.icon(i) : ''; }).join('') + D.icon('back');
    });
    parts.update(dt); parts.draw();
  }

  function init() {
    svg = $('#mscene');
    parts = new AC.Particles($('#ma-fx'), 1000, 600);
    initSetup();
  }
  function fit() { AC.ui.fitBox($('#ma-wrap'), $('#ma-box'), parts); }

  AC.machine = { init: init, openSetup: openSetup, openView: openView, validate: validate, render: render, fit: fit, kindOf: kindOf };
})();

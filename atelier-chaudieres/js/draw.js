/* Petites fabriques de SVG partagées par l'atelier et la machine. */
(function () {
  'use strict';
  var AC = window.AC = window.AC || {};
  var P = AC.pipes;

  var SHAPES = {
    straight: 'M50,0 V100',
    elbow: 'M50,0 V50 H100',
    tee: 'M0,50 H100 M50,50 V0',
    cross: 'M0,50 H100 M50,0 V100'
  };
  // Collerettes aux extrémités (haut, droite, bas, gauche)
  var FLANGE = ['M50,0 V9', 'M100,50 H91', 'M50,100 V91', 'M0,50 H9'];
  // Milieu de chaque bord d'une case de 100 × 100
  var EDGE = ['50,0', '100,50', '50,100', '0,50'];

  // Une pièce de tuyau dans une case de 100 × 100
  function pipe(type, rot) {
    var d = SHAPES[type];
    var fl = P.BASE[type].map(function (o) { return FLANGE[o]; }).join(' ');
    return '<g transform="rotate(' + rot * 90 + ' 50 50)">' +
      '<path d="' + d + '" class="p-out"/><path d="' + fl + '" class="p-fl-out"/>' +
      '<path d="' + fl + '" class="p-fl"/><path d="' + d + '" class="p-body"/>' +
      '<path d="' + d + '" class="p-shine" transform="translate(-7 -7)"/></g>';
  }
  // Le fluide qui traverse la case : de son entrée vers toutes ses autres ouvertures
  function flow(p, from, cls) {
    var d = '';
    P.openings(p).forEach(function (o) {
      if (o !== from) d += 'M' + EDGE[from] + ' L50,50 L' + EDGE[o] + ' ';
    });
    return d ? '<path d="' + d + '" class="p-flow ' + cls + '"/>' : '';
  }
  function pipeIcon(type, rot) {
    return '<svg viewBox="-8 -8 116 116">' + pipe(type, rot || 0) + '</svg>';
  }
  function icon(id) { return '<svg viewBox="0 0 64 64"><use href="#i-' + id + '"/></svg>'; }
  function toolIcon(tool) { return P.BASE[tool] ? pipeIcon(tool, 0) : icon(tool); }

  // Contour d'un engrenage
  function gearPath(cx, cy, r, teeth) {
    var d = '', n = teeth * 4, inner = r * 0.8;
    for (var i = 0; i < n; i++) {
      var a = (i - 0.5) / n * Math.PI * 2, rr = (i % 4 < 2) ? r : inner;
      d += (i ? 'L' : 'M') + (cx + Math.cos(a) * rr).toFixed(1) + ',' + (cy + Math.sin(a) * rr).toFixed(1);
    }
    return d + 'Z';
  }
  // Arc de cercle (angles en degrés, 0 = vers le haut, sens horaire)
  function arc(cx, cy, r, a0, a1) {
    function pt(a) { var t = (a - 90) * Math.PI / 180; return (cx + r * Math.cos(t)).toFixed(1) + ',' + (cy + r * Math.sin(t)).toFixed(1); }
    return 'M' + pt(a0) + ' A' + r + ',' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 1 ' + pt(a1);
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  AC.draw = { pipe: pipe, flow: flow, pipeIcon: pipeIcon, icon: icon, toolIcon: toolIcon, gearPath: gearPath, arc: arc, esc: esc, EDGE: EDGE };
})();

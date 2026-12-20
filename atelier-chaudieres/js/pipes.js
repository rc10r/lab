/* Réseau de tuyaux : pièces, niveaux, et calcul de ce qui circule où.
   Module pur (aucun DOM) : chargé par le navigateur et par les tests Node. */
(function (root) {
  'use strict';
  var AC = root.AC = root.AC || {};

  // Directions : 0 = haut, 1 = droite, 2 = bas, 3 = gauche
  var DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];

  // Ouvertures de chaque pièce avant rotation
  var BASE = { straight: [0, 2], elbow: [0, 1], tee: [3, 0, 1], cross: [0, 1, 2, 3] };

  // Les agrandissements de l'atelier. La fumée part toujours de la rangée 0,
  // la vapeur de la rangée 2 : ce qui est déjà posé reste utile en agrandissant.
  var LEVELS = [
    { w: 6, h: 4, smokeRow: 0, steamRow: 2, chimneyCol: 3, bouches: [1], pillars: [], stars: 0,
      guide: [[[-0.5, 0], [3, 0], [3, -0.5]], [[-0.5, 2], [4, 2], [4, 1], [5.5, 1]]] },
    { w: 8, h: 5, smokeRow: 0, steamRow: 2, chimneyCol: 5, bouches: [1, 4], pillars: [[4, 2], [6, 3]], stars: 15 },
    { w: 10, h: 6, smokeRow: 0, steamRow: 2, chimneyCol: 7, bouches: [1, 2, 4], pillars: [[5, 2], [3, 4], [7, 3]], stars: 60 }
  ];

  function key(x, y) { return x + ',' + y; }
  function openings(p) { return BASE[p.type].map(function (d) { return (d + p.rot) % 4; }); }
  function opens(p, d) { return openings(p).indexOf(d) !== -1; }
  function inGrid(L, x, y) { return x >= 0 && y >= 0 && x < L.w && y < L.h; }
  function isPillar(L, x, y) {
    for (var i = 0; i < L.pillars.length; i++) if (L.pillars[i][0] === x && L.pillars[i][1] === y) return true;
    return false;
  }

  // Que trouve-t-on derrière le bord (x, y, d) de la grille ?
  function border(L, x, y, d) {
    if (d === 3 && x === 0 && (y === L.steamRow || y === L.smokeRow)) return 'source';
    if (d === 0 && y === 0 && x === L.chimneyCol) return 'chimney';
    if (d === 1 && x === L.w - 1 && L.bouches.indexOf(y) !== -1) return 'bouche';
    return null;
  }

  // Suit un fluide ('steam' ou 'smoke') depuis son départ sur le bord gauche.
  // from[cellule] = côté par lequel le fluide entre ; leaks = bouts ouverts.
  function trace(L, cells, kind) {
    var src = { x: 0, y: kind === 'steam' ? L.steamRow : L.smokeRow, d: 3 };
    var res = { from: {}, leaks: [], chimney: false, bouches: [] };
    var start = cells[key(src.x, src.y)];
    if (!start || !opens(start, src.d)) {
      res.leaks.push({ x: src.x, y: src.y, d: src.d, source: true });
      return res;
    }
    var queue = [[src.x, src.y]];
    res.from[key(src.x, src.y)] = src.d;
    while (queue.length) {
      var c = queue.shift(), x = c[0], y = c[1], ops = openings(cells[key(x, y)]);
      for (var i = 0; i < ops.length; i++) {
        var d = ops[i];
        if (x === src.x && y === src.y && d === src.d) continue;
        var nx = x + DX[d], ny = y + DY[d];
        if (!inGrid(L, nx, ny)) {
          var what = border(L, x, y, d);
          if (what === 'chimney') res.chimney = true;
          else if (what === 'bouche') res.bouches.push(y);
          else if (what !== 'source') res.leaks.push({ x: x, y: y, d: d });
          continue;
        }
        var n = cells[key(nx, ny)];
        if (n && !isPillar(L, nx, ny) && opens(n, (d + 2) % 4)) {
          if (res.from[key(nx, ny)] === undefined) {
            res.from[key(nx, ny)] = (d + 2) % 4;
            queue.push([nx, ny]);
          }
        } else {
          res.leaks.push({ x: x, y: y, d: d });
        }
      }
    }
    return res;
  }

  function analyse(L, cells) {
    var st = trace(L, cells, 'steam'), sm = trace(L, cells, 'smoke');
    return {
      steam: st, smoke: sm,
      total: L.bouches.length,
      fed: st.bouches.length,
      // La vapeur qui file dans la cheminée est perdue ; la fumée dans une bouche encrasse.
      steamLeaks: st.leaks.length + (st.chimney ? 1 : 0),
      smokeLeaks: sm.leaks.length + sm.bouches.length,
      smokeOut: sm.chimney
    };
  }

  // « Aimantation » : la rotation qui se raccorde le mieux aux voisins.
  function bestRot(L, cells, x, y, type) {
    var best = 0, bestScore = -99;
    for (var rot = 0; rot < 4; rot++) {
      var ops = openings({ type: type, rot: rot }), score = 0;
      for (var i = 0; i < ops.length; i++) {
        var d = ops[i], nx = x + DX[d], ny = y + DY[d];
        if (!inGrid(L, nx, ny)) score += border(L, x, y, d) ? 2 : -1;
        else if (isPillar(L, nx, ny)) score -= 1;
        else {
          var n = cells[key(nx, ny)];
          if (n) score += opens(n, (d + 2) % 4) ? 2 : -1;
        }
      }
      if (score > bestScore) { bestScore = score; best = rot; }
    }
    return best;
  }

  // Après un agrandissement : enlève ce qui se retrouve sur un pilier.
  function prune(L, cells) {
    Object.keys(cells).forEach(function (k) {
      var xy = k.split(',');
      if (!inGrid(L, +xy[0], +xy[1]) || isPillar(L, +xy[0], +xy[1])) delete cells[k];
    });
  }

  AC.pipes = {
    DX: DX, DY: DY, BASE: BASE, LEVELS: LEVELS,
    key: key, openings: openings, opens: opens, inGrid: inGrid, isPillar: isPillar,
    trace: trace, analyse: analyse, bestRot: bestRot, prune: prune
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = AC.pipes;
})(typeof window !== 'undefined' ? window : globalThis);

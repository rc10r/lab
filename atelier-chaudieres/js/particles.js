/* Fumée, vapeur, flammes, eau… dessinées sur un canvas posé sur la scène SVG.
   Les coordonnées sont celles de la scène (1000 × 600). */
(function () {
  'use strict';
  var AC = window.AC = window.AC || {};
  var MAX = 600;

  var KINDS = {
    smoke: { life: 1.8, r: 9, grow: 16, g: -18, color: '70,70,70', a: 0.5 },
    soot: { life: 2.4, r: 14, grow: 22, g: -14, color: '40,40,40', a: 0.6 },
    steam: { life: 1.1, r: 6, grow: 20, g: -30, color: '150,200,240', a: 0.7, rim: true },
    pinksteam: { life: 1.3, r: 7, grow: 20, g: -30, color: '250,170,215', a: 0.7, rim: true },
    flame: { life: 0.55, r: 10, grow: -14, g: -160, a: 0.9, fire: true },
    bigflame: { life: 0.8, r: 20, grow: -20, g: -200, a: 0.9, fire: true },
    water: { life: 0.7, r: 5, grow: 0, g: 520, color: '59,143,224', a: 0.9 },
    foam: { life: 0.9, r: 7, grow: 8, g: 60, color: '255,255,255', a: 0.95, rim: true },
    spark: { life: 0.45, r: 3, grow: -4, g: 420, color: '255,200,40', a: 1 },
    star: { life: 1.1, r: 12, grow: 0, g: -40, a: 1, star: true }
  };

  function Particles(canvas, W, H) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d');
    this.W = W; this.H = H; this.scale = 1; this.list = [];
  }
  Particles.prototype.resize = function (cssW, cssH) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.round(cssW * dpr));
    this.canvas.height = Math.max(1, Math.round(cssH * dpr));
    this.scale = this.canvas.width / this.W;
  };
  // o : { vx, vy, spread, size }
  Particles.prototype.emit = function (kind, x, y, o) {
    if (this.list.length >= MAX) this.list.shift();
    var K = KINDS[kind]; o = o || {};
    var sp = o.spread === undefined ? 20 : o.spread;
    this.list.push({
      K: K, x: x, y: y, t: 0, life: K.life * (0.7 + Math.random() * 0.6),
      vx: (o.vx || 0) + (Math.random() - 0.5) * sp,
      vy: (o.vy || 0) + (Math.random() - 0.5) * sp,
      r: K.r * (o.size || 1) * (0.7 + Math.random() * 0.6)
    });
  };
  Particles.prototype.clear = function () { this.list.length = 0; };
  Particles.prototype.update = function (dt) {
    var l = this.list, n = 0;
    for (var i = 0; i < l.length; i++) {
      var p = l[i];
      p.t += dt;
      if (p.t >= p.life) continue;
      p.vy += p.K.g * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      p.r = Math.max(0.5, p.r + p.K.grow * dt);
      l[n++] = p;
    }
    l.length = n;
  };
  Particles.prototype.draw = function () {
    var c = this.ctx, l = this.list;
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.clearRect(0, 0, this.canvas.width, this.canvas.height);
    c.setTransform(this.scale, 0, 0, this.scale, 0, 0);
    for (var i = 0; i < l.length; i++) {
      var p = l[i], K = p.K, k = p.t / p.life, a = K.a * (1 - k);
      if (K.star) {
        c.globalAlpha = a; c.fillStyle = '#ffd23f'; c.strokeStyle = '#2b2b2b'; c.lineWidth = 2;
        star(c, p.x, p.y, p.r); c.fill(); c.stroke();
        continue;
      }
      c.globalAlpha = a;
      if (K.fire) c.fillStyle = k < 0.3 ? '#ffe066' : k < 0.65 ? '#ff9d2e' : '#e23b2e';
      else c.fillStyle = 'rgb(' + K.color + ')';
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, 6.2832); c.fill();
      if (K.rim) { c.strokeStyle = 'rgba(60,90,130,.35)'; c.lineWidth = 1.5; c.stroke(); }
    }
    c.globalAlpha = 1;
  };
  function star(c, x, y, r) {
    c.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r;
      c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    c.closePath();
  }

  AC.Particles = Particles;
})();

/* Simulation d'une chaudière : feu, chaleur, fumée, incendie, usure, réparations.
   Module pur (aucun DOM) : chargé par le navigateur et par les tests Node. */
(function (root) {
  'use strict';
  var AC = root.AC = root.AC || {};

  var FUEL = {
    wood: { time: 60, power: 1 },     // bois : chaleur moyenne
    coal: { time: 150, power: 1.5 }   // charbon : longue durée, forte chaleur
  };
  var MAX_FUEL = 6;
  var OVERHEAT = 100;                  // au-delà, l'aiguille est dans le rouge
  var DAY = 86400;
  var DAYS_PER_DAMAGE = 7;             // un mois d'abandon = les 4 pannes

  // Chaque panne se répare avec une suite d'outils
  var DAMAGE = {
    bolt: ['wrench'],                  // boulon desserré
    plate: ['hammer', 'hammer'],       // plaque cabossée
    panel: ['screw', 'wrench'],        // panneau qui pend
    plank: ['nail', 'hammer']          // planche fendue
  };
  var DAMAGE_ORDER = ['bolt', 'plate', 'panel', 'plank'];

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function newBoiler(n) {
    return {
      n: n, level: 0, cells: {},
      fuel: [], starter: false, igniting: 0, lit: false,
      heat: 0, over: 0, fire: 0, fireMax: 0, smoke: 0,
      damages: [], wearDays: 0, rust: false,
      stars: 0, machine: '', last: Date.now()
    };
  }

  function load(b) {
    var s = 0;
    for (var i = 0; i < b.fuel.length; i++) s += FUEL[b.fuel[i].k].power;
    return s;
  }

  function addFuel(b, kind) {
    if (!FUEL[kind] || b.fuel.length >= MAX_FUEL || b.fire > 0) return false;
    b.fuel.push({ k: kind, t: FUEL[kind].time });
    return true;
  }

  // Craquer une allumette. L'allume-feu accélère la prise ; le charbon seul est long à partir.
  function strike(b) {
    if (b.lit || b.igniting > 0 || b.fire > 0) return 'already';
    if (!b.fuel.length) return 'nofuel';
    var hasWood = b.fuel.some(function (f) { return f.k === 'wood'; });
    b.igniting = b.starter ? 0.8 : (hasWood ? 3 : 6);
    b.starter = false;
    return 'ok';
  }

  // 0..1 : il faut chauffer pour faire de la vapeur
  function pressure(b) { return clamp((b.heat - 25) / 45, 0, 1); }
  function damageFactor(b) { return Math.max(0.2, 1 - 0.2 * b.damages.length); }

  // 0..1 : énergie qui arrive vraiment à la machine
  function power(b, net) {
    if (b.fire > 0 || !net.total) return 0;
    return pressure(b) * (net.fed / net.total) / (1 + 0.5 * net.steamLeaks) * damageFactor(b);
  }

  function startFire(b) { b.fire = 15; b.fireMax = 15; b.over = 0; }

  function hasDamage(b, kind) { return b.damages.some(function (d) { return d.kind === kind; }); }
  function addDamage(b, kind) {
    if (hasDamage(b, kind)) return false;
    b.damages.push({ kind: kind, step: 0 });
    b.rust = true;
    return true;
  }
  function addNextDamage(b) {
    for (var i = 0; i < DAMAGE_ORDER.length; i++) if (addDamage(b, DAMAGE_ORDER[i])) return true;
    return false;
  }

  // Avance la simulation de dt secondes. Renvoie les événements ('lit', 'out', 'fire').
  function step(b, dt, net) {
    var ev = [];
    if (b.igniting > 0) {
      b.igniting -= dt;
      if (b.igniting <= 0) {
        b.igniting = 0;
        if (b.fuel.length) { b.lit = true; ev.push('lit'); }
      }
    }
    if (b.lit) {
      for (var i = 0; i < b.fuel.length; i++) b.fuel[i].t -= dt;
      b.fuel = b.fuel.filter(function (f) { return f.t > 0; });
      if (!b.fuel.length) { b.lit = false; ev.push('out'); }
    }
    var target = b.fire > 0 ? 140 : (b.lit ? Math.min(140, 25 + 20 * load(b)) : 0);
    b.heat += (target - b.heat) * (1 - Math.exp(-dt / (target > b.heat ? 5 : 10)));

    if (b.fire > 0) {
      b.fire = Math.min(100, b.fire + 2.5 * dt);
      b.fireMax = Math.max(b.fireMax, b.fire);
      b.smoke = Math.min(100, b.smoke + 20 * dt);
    } else {
      // Trop de combustible : surchauffe, puis incendie
      if (b.heat > OVERHEAT) { b.over += dt; if (b.over > 5) { startFire(b); ev.push('fire'); } }
      else b.over = Math.max(0, b.over - dt);
      // Fumée mal évacuée : la pièce s'enfume, puis incendie
      var clean = net.smokeOut && net.smokeLeaks === 0;
      if (b.lit && !clean) b.smoke += (net.smokeOut ? 0.8 : 2) * dt;
      else b.smoke -= (b.lit ? 10 : 6) * dt;
      b.smoke = clamp(b.smoke, 0, 100);
      if (b.smoke >= 100 && b.fire <= 0) { startFire(b); ev.push('fire'); }
    }

    var p = power(b, net);
    if (p > 0) b.stars += p * net.total * dt / 4;
    return ev;
  }

  // Secours. Renvoie true quand l'incendie est éteint.
  function extinguish(b, amount) {
    if (b.fire <= 0) return false;
    b.fire -= amount;
    if (b.fire > 0) return false;
    var big = b.fireMax >= 60;
    b.fire = 0; b.fireMax = 0; b.over = 0;
    b.lit = false; b.igniting = 0; b.fuel = []; b.starter = false;
    b.heat = Math.min(b.heat, 30); b.smoke = 40;
    if (big) addDamage(b, 'plate');
    return true;
  }
  // Sans incendie : l'extincteur ou la lance éteignent le foyer…
  function smother(b) { b.lit = false; b.igniting = 0; b.fuel = []; b.starter = false; b.over = 0; }
  // …et le seau refroidit (et noie une bûche).
  function cool(b) {
    b.heat = Math.max(0, b.heat - 35); b.over = 0;
    b.fuel.pop();
    if (!b.fuel.length) { b.lit = false; b.igniting = 0; }
  }

  // Temps passé loin de la chaudière (vrai temps ou bouton « +1 mois »).
  function elapse(b, seconds) {
    if (!(seconds > 0)) return 0;
    if (b.igniting > 0) { b.igniting = 0; if (b.fuel.length) b.lit = true; }
    if (b.fire > 0 && seconds > 60) {
      // Personne n'a éteint l'incendie : tout a brûlé.
      b.fire = 1; b.fireMax = 100; extinguish(b, 1);
    }
    if (b.lit) {
      b.fuel.forEach(function (f) { f.t -= seconds; });
      b.fuel = b.fuel.filter(function (f) { return f.t > 0; });
      if (!b.fuel.length) b.lit = false;
    }
    if (seconds > 30) { b.heat = b.lit ? Math.min(140, 25 + 20 * load(b)) : 0; b.smoke = 0; b.over = 0; }
    var added = 0;
    b.wearDays += seconds / DAY;
    while (b.wearDays >= DAYS_PER_DAMAGE) {
      b.wearDays -= DAYS_PER_DAMAGE;
      if (addNextDamage(b)) added++;
    }
    if (b.damages.length >= DAMAGE_ORDER.length) b.wearDays = Math.min(b.wearDays, DAYS_PER_DAMAGE - 0.01);
    return added;
  }

  // Outil attendu pour la prochaine étape d'une panne
  function nextTool(d) { return DAMAGE[d.kind][d.step]; }

  function repair(b, kind, tool) {
    for (var i = 0; i < b.damages.length; i++) {
      var d = b.damages[i];
      if (d.kind !== kind) continue;
      if (nextTool(d) !== tool) return 'wrong';
      d.step++;
      if (d.step < DAMAGE[kind].length) return 'step';
      b.damages.splice(i, 1);
      if (!b.damages.length) b.rust = false;
      return 'fixed';
    }
    return 'none';
  }

  // État affiché sur le menu, sans ouvrir la chaudière
  function status(b, now) {
    var away = Math.max(0, (now - b.last) / 1000);
    if (b.fire > 0 || b.damages.length || b.wearDays + away / DAY >= DAYS_PER_DAMAGE) return 'alert';
    if (b.lit && b.fuel.some(function (f) { return f.t > away; })) return 'lit';
    return 'off';
  }

  AC.sim = {
    FUEL: FUEL, MAX_FUEL: MAX_FUEL, OVERHEAT: OVERHEAT, DAY: DAY, DAMAGE: DAMAGE,
    newBoiler: newBoiler, load: load, addFuel: addFuel, strike: strike,
    pressure: pressure, power: power, step: step,
    extinguish: extinguish, smother: smother, cool: cool,
    elapse: elapse, nextTool: nextTool, repair: repair, status: status
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = AC.sim;
})(typeof window !== 'undefined' ? window : globalThis);

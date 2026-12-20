/* Démarrage : sauvegarde locale, écran 1 (mes chaudières), navigation, boucle de jeu. */
(function () {
  'use strict';
  var AC = window.AC, SIM = AC.sim, D = AC.draw;
  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }

  var KEY = 'atelier-chaudieres-v1', MAX_BOILERS = 8;
  var state = { v: 1, muted: false, boilers: [] };
  var cur = null, screen = 'menu', lastT = 0, menuT = 0, menuSig = '', saveTimer = null;

  // ---------- Sauvegarde (localStorage) ----------
  function load() {
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (raw && Array.isArray(raw.boilers)) {
        state.muted = !!raw.muted;
        state.boilers = raw.boilers.map(function (x, i) { return Object.assign(SIM.newBoiler(i + 1), x); });
      }
    } catch (e) { /* sauvegarde illisible : on repart de zéro */ }
    while (state.boilers.length < 3) state.boilers.push(SIM.newBoiler(state.boilers.length + 1));
  }
  function saveNow() {
    clearTimeout(saveTimer); saveTimer = null;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* stockage plein ou interdit */ }
  }
  function save() { if (!saveTimer) saveTimer = setTimeout(saveNow, 700); }
  AC.store = { save: save, saveNow: saveNow };
  AC.state = state;

  // ---------- Interface commune ----------
  function show(name) {
    $$('.screen').forEach(function (el) { el.classList.toggle('active', el.id === 'screen-' + name); });
    screen = name;
    if (name === 'menu') renderMenu();
    if (name === 'atelier') AC.atelier.fit();
    if (name === 'setup') AC.machine.openSetup(cur);
    if (name === 'machine') { AC.machine.openView(cur); AC.machine.fit(); }
  }
  // Ajuste une scène 5:3 dans la place disponible
  function fitBox(wrap, box, parts) {
    var w = wrap.clientWidth - 28, h = wrap.clientHeight - 20;
    var bw = Math.max(120, Math.floor(Math.min(w, h * 5 / 3)));
    box.style.width = bw + 'px'; box.style.height = Math.round(bw * 0.6) + 'px';
    parts.resize(bw, bw * 0.6);
  }
  function flash(html, ms, cb) {
    var o = $('#overlay');
    o.innerHTML = html; o.hidden = false;
    setTimeout(function () { o.hidden = true; if (cb) cb(); }, ms);
  }
  function confirmBox(html, yes) {
    var o = $('#overlay');
    o.innerHTML = '<div class="card">' + html + '<div class="row"><button class="btn" data-a="no">' + D.icon('cross') +
      '</button><button class="btn" data-a="yes">' + D.icon('check') + '</button></div></div>';
    o.hidden = false;
    o.onclick = function (e) {
      var el = e.target.closest('[data-a]'); if (!el) return;
      o.hidden = true; o.onclick = null;
      if (el.dataset.a === 'yes') yes();
    };
  }
  AC.ui = { show: show, fitBox: fitBox, flash: flash };

  function syncSound() {
    AC.audio.setMuted(state.muted);
    $$('.js-sound use').forEach(function (u) { u.setAttribute('href', state.muted ? '#i-mute' : '#i-sound'); });
  }

  // ---------- Écran 1 : mes chaudières ----------
  function statuses() { var now = Date.now(); return state.boilers.map(function (b) { return SIM.status(b, now); }); }
  function renderMenu() {
    var st = statuses(), s = '';
    state.boilers.forEach(function (b, i) {
      var mark = st[i] === 'lit' ? '<svg class="state" viewBox="0 0 64 64"><use href="#i-flame"/></svg>'
        : st[i] === 'alert' ? '<svg class="state" viewBox="0 0 64 64"><use href="#i-smoke"/></svg><svg class="badge" viewBox="0 0 64 64"><use href="#i-alert"/></svg>'
        : '<span class="state"></span>';
      s += '<button class="boiler ' + st[i] + '" data-i="' + i + '" aria-label="Chaudière ' + b.n + '">' + mark +
        '<span class="num">C' + b.n + '</span>' + (b.machine ? '<span class="mname">' + D.esc(b.machine) + '</span>' : '') + '</button>';
    });
    if (state.boilers.length < MAX_BOILERS) s += '<button class="boiler add" data-add="1" aria-label="Nouvelle chaudière">' + D.icon('plus') + '</button>';
    $('#boiler-list').innerHTML = s;
    menuSig = st.join() + state.boilers.length;
  }

  function initMenu() {
    var list = $('#boiler-list'), press = null, longDone = false;
    list.addEventListener('click', function (e) {
      var el = e.target.closest('.boiler'); if (!el) return;
      AC.audio.unlock();
      if (longDone) { longDone = false; return; }
      if (el.dataset.add) {
        state.boilers.push(SIM.newBoiler(state.boilers.length + 1));
        AC.audio.play('pop'); saveNow(); renderMenu(); return;
      }
      cur = state.boilers[+el.dataset.i];
      AC.audio.play('pop');
      AC.atelier.open(cur); show('atelier');
    });
    // Appui long : recommencer une chaudière
    list.addEventListener('pointerdown', function (e) {
      var el = e.target.closest('.boiler[data-i]'); if (!el) return;
      var i = +el.dataset.i;
      longDone = false;
      press = setTimeout(function () {
        longDone = true;
        confirmBox(D.icon('alert') + '<div>Recommencer C' + state.boilers[i].n + ' ?</div>', function () {
          state.boilers[i] = SIM.newBoiler(state.boilers[i].n);
          saveNow(); renderMenu();
        });
      }, 900);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (t) {
      list.addEventListener(t, function () { clearTimeout(press); });
    });
  }

  // ---------- Boucle ----------
  function frame(t) {
    var raw = lastT ? (t - lastT) / 1000 : 0;
    lastT = t;
    var dt = Math.min(raw, 0.1);
    if (cur) AC.atelier.simulate(raw, screen === 'atelier');
    if (screen === 'atelier') AC.atelier.render(dt);
    else if (screen === 'machine') AC.machine.render(dt);
    else if (screen === 'menu') {
      menuT += raw;
      if (menuT > 1) { menuT = 0; if (statuses().join() + state.boilers.length !== menuSig) renderMenu(); }
    }
    requestAnimationFrame(frame);
  }

  function start() {
    load();
    AC.atelier.init(); AC.machine.init(); initMenu();
    syncSound();

    $$('.js-sound').forEach(function (el) {
      el.addEventListener('click', function () { AC.audio.unlock(); state.muted = !state.muted; syncSound(); saveNow(); AC.audio.play('pop'); });
    });
    $('#btn-home').addEventListener('click', function () { AC.audio.play('pop'); AC.atelier.close(); cur = null; show('menu'); });
    $('#btn-machine').addEventListener('click', function () { AC.audio.unlock(); AC.audio.play('pop'); show(cur.machine ? 'machine' : 'setup'); });
    $('#btn-setup-back').addEventListener('click', function () { AC.audio.play('pop'); show('atelier'); });
    $('#btn-go').addEventListener('click', function () { AC.audio.unlock(); AC.machine.validate(); });
    $('#btn-to-atelier').addEventListener('click', function () { AC.audio.play('pop'); show('atelier'); });
    $('#m-status').addEventListener('click', function () { AC.audio.play('pop'); show('atelier'); });
    $('#btn-rename').addEventListener('click', function () { AC.audio.play('pop'); show('setup'); });

    window.addEventListener('resize', function () {
      if (screen === 'atelier') AC.atelier.fit();
      if (screen === 'machine') AC.machine.fit();
    });
    document.addEventListener('visibilitychange', function () { if (document.hidden) saveNow(); });
    window.addEventListener('pagehide', saveNow);
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    // iOS ne débloque le son qu'à la fin d'un appui : on réessaie à chaque geste
    ['pointerup', 'click', 'keydown'].forEach(function (t) {
      document.addEventListener(t, function () { AC.audio.unlock(); }, true);
    });

    show('menu');
    requestAnimationFrame(frame);

    // Hors-ligne : le service worker garde tout le jeu en cache
    // (pour développer sans cache : ouvrir la page avec ?nosw)
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      if (/[?&]nosw\b/.test(location.search)) {
        navigator.serviceWorker.getRegistrations().then(function (rs) { rs.forEach(function (r) { r.unregister(); }); });
      } else {
        window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

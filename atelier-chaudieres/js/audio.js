/* Tous les sons sont fabriqués par WebAudio : aucun fichier à télécharger. */
(function () {
  'use strict';
  var AC = window.AC = window.AC || {};
  var ctx = null, master = null, noiseBuf = null;
  var hissGain = null, sprayGain = null, muted = false;
  var nextCrackle = 0, nextAlarm = 0;

  function loopNoise(type, freq, q) {
    var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noiseBuf; src.loop = true;
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    g.gain.value = 0;
    src.connect(f); f.connect(g); g.connect(master); src.start();
    return g;
  }

  // À appeler sur un geste du joueur (les navigateurs l'exigent)
  function unlock() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    var C = window.AudioContext || window.webkitAudioContext;
    if (!C) return;
    try {
      ctx = new C();
      master = ctx.createGain(); master.gain.value = muted ? 0 : 0.7; master.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      var data = noiseBuf.getChannelData(0);
      for (var i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      hissGain = loopNoise('bandpass', 5200, 0.8);
      sprayGain = loopNoise('highpass', 1800, 0.5);
    } catch (e) { ctx = null; }
  }

  function tone(freq, dur, type, vol, slideTo, delay) {
    var t = ctx.currentTime + (delay || 0), o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.02);
  }
  function noise(dur, type, freq, vol, slideTo, delay) {
    var t = ctx.currentTime + (delay || 0), s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = noiseBuf; s.loop = true;
    f.type = type; f.frequency.setValueAtTime(freq, t);
    if (slideTo) f.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(f); f.connect(g); g.connect(master);
    s.start(t, Math.random()); s.stop(t + dur + 0.02);
  }

  var SFX = {
    pop: function () { tone(520, 0.09, 'sine', 0.3, 780); },
    turn: function () { tone(640, 0.05, 'square', 0.07); tone(900, 0.04, 'square', 0.05, null, 0.04); },
    bonk: function () { tone(170, 0.16, 'square', 0.12, 110); },
    poof: function () { noise(0.22, 'lowpass', 1200, 0.3, 300); },
    thud: function () { tone(120, 0.16, 'sine', 0.45, 60); noise(0.05, 'lowpass', 700, 0.2); },
    bang: function () { tone(190, 0.1, 'square', 0.14, 90); noise(0.06, 'bandpass', 2600, 0.35); tone(1900, 0.14, 'sine', 0.07); },
    clink: function () { tone(2100, 0.2, 'sine', 0.14); tone(2850, 0.14, 'sine', 0.1, null, 0.07); tone(2100, 0.2, 'sine', 0.1, null, 0.16); },
    tick: function () { tone(1400, 0.05, 'triangle', 0.16); noise(0.03, 'highpass', 4000, 0.1); },
    strike: function () { noise(0.28, 'highpass', 2500, 0.3, 6000); },
    whoosh: function () { noise(0.7, 'bandpass', 300, 0.45, 1400); },
    splash: function () { noise(0.45, 'lowpass', 2600, 0.45, 400); },
    foam: function () { noise(0.6, 'highpass', 2200, 0.35, 4500); },
    tada: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.22, 'triangle', 0.18, null, i * 0.09); }); },
    star: function () { tone(1320, 0.18, 'sine', 0.12); tone(1760, 0.22, 'sine', 0.1, null, 0.08); },
    key: function () { tone(820, 0.045, 'triangle', 0.12); },
    alarm: function () { tone(740, 0.2, 'triangle', 0.13); tone(560, 0.24, 'triangle', 0.13, null, 0.22); },
    whistle: function () { tone(1180, 0.55, 'sine', 0.1, 1320); tone(1770, 0.55, 'sine', 0.04, 1980); },
    skip: function () { tone(300, 0.9, 'sine', 0.12, 1200); noise(0.9, 'bandpass', 500, 0.15, 3000); },
    out: function () { noise(0.8, 'bandpass', 3000, 0.3, 600); }
  };

  function play(name) {
    if (!ctx || muted || !SFX[name]) return;
    try { SFX[name](); } catch (e) { /* le son n'est jamais bloquant */ }
  }

  // Sons continus : o = { fire: 0..1, hiss: 0..1, spray: bool, alarm: bool }
  function ambient(o) {
    if (!ctx) return;
    var t = ctx.currentTime;
    hissGain.gain.setTargetAtTime((o.hiss || 0) * 0.1, t, 0.25);
    sprayGain.gain.setTargetAtTime(o.spray ? 0.22 : 0, t, 0.08);
    if (muted) return;
    if (o.fire > 0 && t >= nextCrackle) {
      noise(0.03 + Math.random() * 0.04, 'bandpass', 1200 + Math.random() * 3000, 0.08 + 0.2 * Math.random() * o.fire);
      nextCrackle = t + 0.04 + Math.random() * 0.3 / (0.4 + o.fire);
    }
    if (o.alarm && t >= nextAlarm) { SFX.alarm(); nextAlarm = t + 1.3; }
  }

  function setMuted(m) {
    muted = !!m;
    if (master) master.gain.setTargetAtTime(muted ? 0 : 0.7, ctx.currentTime, 0.05);
  }

  AC.audio = { unlock: unlock, play: play, ambient: ambient, setMuted: setMuted, isMuted: function () { return muted; } };
})();

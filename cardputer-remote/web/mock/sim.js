// Mock Cardputer for designing the phone page without the device.
// Loaded by web/index.html between <!--mock--> markers (tools/embed_web.py strips them, so the firmware never
// ships this) and by the viewer web/mock/index.html. It only takes over when the page URL has ?mock.
//
// The simulation mirrors the firmware's logic (src/main.ino startActivity/allOff/navKey, src/ui.h runCmd /
// setPower / Fix flow, src/web.h API) closely enough to judge the UI: same JSON, same status codes, IR steps
// that take time, the Fix confirmation shared between "phone" and "Cardputer".
(function () {
  "use strict";

  // /api/config captured from the device (2026-11-22). Refresh it if the firmware tables change.
  const CONFIG = {"rev":"2941da57","cats":["Musique","Film","Jeu"],"acts":[{"name":"Musique Apple","cat":0,"mode":"Apple TV","nav":"Apple TV"},{"name":"Musique Câbles","cat":0,"mode":"Cables","nav":""},{"name":"Film DVD","cat":1,"mode":"DVD","nav":"Blu-ray"},{"name":"Film Câbles","cat":1,"mode":"Cables","nav":"TV"},{"name":"Film Apple","cat":1,"mode":"Apple TV","nav":"Apple TV"},{"name":"Jeu Raspberry Pi","cat":2,"mode":"Raspberry Pi","nav":"TV"},{"name":"Jeu Câbles","cat":2,"mode":"Cables","nav":"TV"}],"devs":[{"key":"tv","name":"TV (Philips)","chip":"TV","toggle":true,"cmds":[{"label":"Power","kind":"power"},{"label":"Up","kind":"send"},{"label":"Down","kind":"send"},{"label":"Left","kind":"send"},{"label":"Right","kind":"send"},{"label":"OK","kind":"send"},{"label":"Back","kind":"send"},{"label":"Menu","kind":"send"},{"label":"Info","kind":"send"},{"label":"Volume +","kind":"send"},{"label":"Volume -","kind":"send"},{"label":"Mute","kind":"send"},{"label":"Prog +","kind":"send"},{"label":"Prog -","kind":"send"}]},{"key":"amp","name":"Amplifier (HK AVR-145)","chip":"AMP","toggle":false,"cmds":[{"label":"Power on","kind":"send"},{"label":"Power off","kind":"send"},{"label":"Input DVD (Blu-ray)","kind":"send"},{"label":"Input Video 1 (RPi)","kind":"send"},{"label":"Input Video 2 (cable)","kind":"send"},{"label":"Input Video 3 (Apple TV)","kind":"send"},{"label":"Volume +","kind":"send"},{"label":"Volume -","kind":"send"},{"label":"Mute","kind":"send"},{"label":"Sound","kind":"sub","sub":0}]},{"key":"bd","name":"Blu-ray (LG)","chip":"BD","toggle":true,"cmds":[{"label":"Power","kind":"power"},{"label":"Play","kind":"send"},{"label":"Pause","kind":"send"},{"label":"Stop","kind":"send"},{"label":"Eject","kind":"send"},{"label":"Up","kind":"send"},{"label":"Down","kind":"send"},{"label":"Left","kind":"send"},{"label":"Right","kind":"send"},{"label":"OK","kind":"send"},{"label":"Back","kind":"send"},{"label":"Disc menu","kind":"send"},{"label":"Info","kind":"send"}]},{"key":"atv","name":"Apple TV","chip":"ATV","toggle":false,"cmds":[{"label":"Wake / on","kind":"send"},{"label":"Sleep / off","kind":"send"},{"label":"Up","kind":"send"},{"label":"Down","kind":"send"},{"label":"Left","kind":"send"},{"label":"Right","kind":"send"},{"label":"OK","kind":"send"},{"label":"Back / Menu","kind":"send"},{"label":"Play / Pause","kind":"send"},{"label":"Home (TV)","kind":"send"}]},{"key":"sw","name":"HDMI switch","chip":"SW","toggle":true,"cmds":[{"label":"Power","kind":"power"},{"label":"Input 1 (cable)","kind":"send"},{"label":"Input 2 (Blu-ray)","kind":"send"},{"label":"Input 3 (Apple TV)","kind":"send"},{"label":"Input 4 (RPi)","kind":"send"}]}],"subs":[{"name":"Sound","cmds":[{"label":"Dolby","kind":"send"},{"label":"DTS Neo:6","kind":"send"},{"label":"Logic 7","kind":"send"},{"label":"Stereo","kind":"send"},{"label":"Digital input","kind":"send"}]}]};

  // What each activity needs (src/main.ino ACTS): TV, HDMI switch + input, amp input, Blu-ray, Apple TV.
  const NEEDS = [
    { tv: 0, sw: 0, hdmi: 0, amp: "Video 3", bd: 0, atv: 1 },
    { tv: 0, sw: 0, hdmi: 0, amp: "Video 2", bd: 0, atv: 0 },
    { tv: 1, sw: 1, hdmi: 2, amp: "DVD", bd: 1, atv: 0 },
    { tv: 1, sw: 1, hdmi: 1, amp: "Video 2", bd: 0, atv: 0 },
    { tv: 1, sw: 1, hdmi: 3, amp: "Video 3", bd: 0, atv: 1 },
    { tv: 1, sw: 1, hdmi: 4, amp: "Video 1", bd: 0, atv: 0 },
    { tv: 1, sw: 1, hdmi: 1, amp: "Video 2", bd: 0, atv: 0 },
  ];
  const DEVS = ["tv", "amp", "bd", "atv", "sw"];
  const FIX_NAME = { tv: "TV", amp: "amp", bd: "Blu-ray", atv: "Apple TV", sw: "HDMI switch" };
  const T = { gap: 150, tv: 1500, amp: 3000, bd: 500, sw: 1000, frame: 120 };   // firmware delays (ms)

  function createSim() {
    const s = {
      speed: 1,                 // >1 = faster macros
      latency: 60,              // ms per API call
      offline: false,
      dev: { tv: false, amp: false, bd: false, atv: false, sw: false },
      act: -1, lastAct: 2, dvdPlaying: false,
      queue: [], nextAt: 0, qDone: 0, qTotal: 0, lastSent: "-",
      toast: "", toastUntil: 0,
      confirm: null,            // {dev, opt, target, tries} while the "Cardputer" is on its CONFIRM screen
      seq: 1, log: [], listeners: [],
      batt: { pct: 64, charging: false, mv: 3850 },   // src/ui.h readBattery(): estimate + inferred charging
    };
    const now = () => performance.now();
    const changed = () => { s.seq++; s.listeners.forEach(f => f()); };
    const busy = () => s.queue.length > 0 || now() < s.nextAt;

    function enqueue(label, wait = T.gap) {
      if (!busy()) { s.qTotal = 0; s.qDone = 0; }
      s.queue.push({ label, wait }); s.qTotal++;
      changed();
    }
    setInterval(() => {         // "runQueue()": one frame at a time, then its wait
      if (!s.queue.length || now() < s.nextAt) {
        if (!busy() && s._wasBusy) { s._wasBusy = false; changed(); }
        if (s.toastUntil && now() > s.toastUntil) { s.toast = ""; s.toastUntil = 0; changed(); }
        return;
      }
      const st = s.queue.shift();
      s.qDone++; s.lastSent = st.label; s._wasBusy = true;
      s.nextAt = now() + (T.frame + st.wait) / s.speed;
      s.log.unshift({ t: new Date().toLocaleTimeString(), label: st.label });
      s.log.length = Math.min(s.log.length, 40);
      changed();
    }, 30);
    function toast(msg) { s.toast = msg; s.toastUntil = now() + 2500; changed(); }

    // ---- engine (src/main.ino)
    function startActivity(i) {
      const a = NEEDS[i];
      if (a.tv && !s.dev.tv) { enqueue("TV on", T.tv); s.dev.tv = true; }
      enqueue("Amp on", s.dev.amp ? T.gap : T.amp); s.dev.amp = true;
      if (a.sw && !s.dev.sw) { enqueue("Switch on", T.sw); s.dev.sw = true; }
      if (a.bd && !s.dev.bd) { enqueue("BD on", T.bd); s.dev.bd = true; }
      if (a.atv) { enqueue("Apple TV on"); s.dev.atv = true; }
      enqueue("Amp input");
      if (a.sw) enqueue("Switch input");
      if (!a.tv && s.dev.tv) { enqueue("TV off"); s.dev.tv = false; }
      if (!a.sw && s.dev.sw) { enqueue("Switch off"); s.dev.sw = false; }
      if (!a.bd && s.dev.bd) { enqueue("BD off"); s.dev.bd = false; }
      if (!a.atv) { enqueue("Apple TV off"); s.dev.atv = false; }
      s.act = i; s.lastAct = i; s.dvdPlaying = false;
      changed();
    }
    function allOff() {
      if (s.dev.tv) enqueue("TV off");
      if (s.dev.bd) enqueue("BD off");
      if (s.dev.sw) enqueue("Switch off");
      enqueue("Amp off"); enqueue("Apple TV off");
      DEVS.forEach(d => s.dev[d] = false);
      s.act = -1; changed();
    }
    const KEY_LABEL = { up: "Up", down: "Down", left: "Left", right: "Right", ok: "OK", back: "Back", play: "Play/Pause", info: "Info", menu: "Menu" };
    function navKey(k) {
      const nav = s.act >= 0 ? CONFIG.acts[s.act].nav : "";
      if (nav === "Blu-ray" && k === "play") { s.dvdPlaying = !s.dvdPlaying; return enqueue(s.dvdPlaying ? "BD play" : "BD pause"); }
      if (!nav || (nav === "Apple TV" && k === "info") || (nav !== "Apple TV" && k === "play")) { s.lastSent = KEY_LABEL[k] + " (no code)"; return changed(); }
      enqueue(KEY_LABEL[k]);
    }
    function runCmd(dev, label) {
      if (dev === "amp" && label === "Power on") s.dev.amp = true;
      if (dev === "amp" && label === "Power off") s.dev.amp = false;
      if (dev === "atv" && label === "Wake / on") s.dev.atv = true;
      if (dev === "atv" && label === "Sleep / off") s.dev.atv = false;
      if (dev === "bd" && label === "Play") s.dvdPlaying = true;
      if (dev === "bd" && label === "Pause") s.dvdPlaying = false;
      enqueue(label);
    }
    function setPower(d, on) {
      if (d === "amp" || d === "atv") enqueue(`${d === "amp" ? "Amp" : "Apple TV"} ${on ? "on" : "off"}`);
      else if (s.dev[d] !== on) enqueue(`${{ tv: "TV", bd: "BD", sw: "Switch" }[d]} ${on ? "on" : "off"}`);
      s.dev[d] = on; changed();
    }

    // ---- Fix flow (src/ui.h)
    function needOn(d) {
      if (s.act < 0) return false;
      const a = NEEDS[s.act];
      return d === "amp" ? true : !!a[d];
    }
    function needText(d) {
      if (!needOn(d)) return "off";
      if (d === "amp") return "on - " + NEEDS[s.act].amp;
      if (d === "sw") return "on - in " + NEEDS[s.act].hdmi;
      return "on";
    }
    function fixOpts(d) {
      const o = ["power"], on = s.dev[d], need = needOn(d);
      if (need && on && d === "amp") o.push("ampin", "mute");
      if (need && on && d === "sw") o.push("swin");
      if (on && d === "bd") o.push("dvdplay");
      return o;
    }
    function optLabel(d, o) {
      return { power: s.dev[d] ? "It's off" : "It's on", ampin: "Wrong input", mute: "No sound (muted?)", swin: "Wrong input", dvdplay: "Play/pause reversed" }[o];
    }
    function fixSend() {
      const j = s.confirm, d = j.dev;
      if (j.opt === "power") {
        if (d === "amp") enqueue(j.target ? "Amp on" : "Amp off", j.target ? T.amp : T.gap);
        else if (d === "atv") enqueue(j.target ? "Apple TV on" : "Apple TV off");
        else enqueue("Fix power", j.target ? T[d] : T.gap);
        if (j.target && d === "amp") enqueue("Amp input");
        if (j.target && d === "sw") enqueue("Switch input");
      } else if (j.opt === "ampin") enqueue("Amp input");
      else if (j.opt === "mute") enqueue("Mute");
      else if (j.opt === "swin") enqueue("Switch input");
    }
    function question() {
      const j = s.confirm;
      if (j.opt === "power") return `Is the ${FIX_NAME[j.dev]} ${j.target ? "on" : "off"} now?`;
      if (j.opt === "ampin") return `Is the amp on ${NEEDS[s.act].amp} now?`;
      if (j.opt === "mute") return "Is the sound back?";
      return `Is the switch on input ${NEEDS[s.act].hdmi} now?`;
    }
    function selectFixOpt(d, o) {
      if (o === "power") {
        const real = !s.dev[d]; s.dev[d] = real;
        if (real === needOn(d)) { s.confirm = null; toast(`${FIX_NAME[d]} remembered ${real ? "on" : "off"}`); }
        else { s.confirm = { dev: d, opt: o, target: needOn(d), tries: 1 }; fixSend(); }
      } else if (o === "dvdplay") { s.dvdPlaying = !s.dvdPlaying; toast("Blu-ray play/pause re-synced"); }
      else { s.confirm = { dev: d, opt: o, target: true, tries: 1 }; fixSend(); }
      changed();
    }
    function selectConfirm(r) {
      const j = s.confirm;
      if (r === 0) { if (j.opt === "power") s.dev[j.dev] = j.target; s.confirm = null; toast(`${FIX_NAME[j.dev]} fixed`); }
      else if (r === 1) { j.tries++; fixSend(); }
      else { s.confirm = null; toast(`${FIX_NAME[j.dev]} kept as it is`); }
      changed();
    }

    // ---- JSON (src/web.h stateJson)
    function state() {
      const ctx = s.act >= 0 ? `${CONFIG.cats[CONFIG.acts[s.act].cat]} ${CONFIG.acts[s.act].mode} needs:` : "No activity: all should be off";
      return {
        rev: CONFIG.rev, seq: s.seq, act: s.act, lastAct: s.lastAct, dev: { ...s.dev }, dvdPlaying: s.dvdPlaying,
        busy: busy(), qDone: s.qDone, qTotal: s.qTotal, lastSent: s.lastSent, toast: s.toastUntil ? s.toast : "", paired: true,
        batt: { ...s.batt },
        fix: { resend: s.act >= 0, context: ctx, devs: DEVS.map(d => ({ need: needText(d), needOn: needOn(d), opts: fixOpts(d).map(o => ({ opt: o, label: optLabel(d, o) })) })) },
        confirm: s.confirm ? { dev: DEVS.indexOf(s.confirm.dev), name: FIX_NAME[s.confirm.dev], opt: s.confirm.opt, target: s.confirm.target, question: question(), tries: s.confirm.tries, sending: busy() } : null,
        wifiRssi: -55, heap: 110000, minHeap: 104000, loopMaxMs: 12,
      };
    }

    // ---- API (src/web.h routes): returns [status, body]
    function api(method, url) {
      const u = new URL(url, location.href), p = u.pathname, q = k => u.searchParams.get(k);
      const int = (k, lo, hi) => { const v = q(k); return v !== null && /^\d+$/.test(v) && +v >= lo && +v <= hi ? +v : null; };
      const err = (c, m) => [c, { error: m }];
      const ok = () => [200, state()];
      if (method === "GET" && p.endsWith("/api/config")) return [200, CONFIG];
      if (method === "GET" && p.endsWith("/api/state")) return ok();
      if (method !== "POST") return err(404, "not found");
      if (p.endsWith("/api/activity")) { const i = int("i", 0, 6); if (i === null) return err(400, "bad activity"); startActivity(i); return ok(); }
      if (p.endsWith("/api/off")) { allOff(); return ok(); }
      if (p.endsWith("/api/key")) { if (!KEY_LABEL[q("k")]) return err(400, "bad key"); navKey(q("k")); return ok(); }
      if (p.endsWith("/api/volume")) {
        const d = q("d"); if (!["up", "down", "mute"].includes(d)) return err(400, "bad volume");
        if (s.queue.length >= 4) return err(429, "busy");
        enqueue({ up: "Vol +", down: "Vol -", mute: "Mute" }[d]); return ok();
      }
      if (p.endsWith("/api/cmd")) {
        if (q("rev") !== CONFIG.rev) return err(409, "config changed");
        let list, dev = q("dev");
        if (q("sub") !== null) { const sb = int("sub", 0, CONFIG.subs.length - 1); if (sb === null) return err(400, "bad sub"); list = CONFIG.subs[sb].cmds; dev = "amp"; }
        else { const d = CONFIG.devs.find(x => x.key === dev); if (!d) return err(400, "bad device"); list = d.cmds; }
        const i = int("i", 0, list.length - 1); if (i === null) return err(400, "bad command");
        if (list[i].kind !== "send") return err(400, "use /api/power or the sub list");
        runCmd(dev, list[i].label); return ok();
      }
      if (p.endsWith("/api/power")) { const d = q("dev"), on = int("on", 0, 1); if (!DEVS.includes(d) || on === null) return err(400, "bad device/on"); setPower(d, !!on); return ok(); }
      if (p.endsWith("/api/fix/opt")) {
        const d = q("dev"); if (!DEVS.includes(d)) return err(400, "bad device");
        const o = q("opt"); if (!fixOpts(d).includes(o)) return err(400, "option not offered now");
        if (o === "power") { const real = int("real", 0, 1); if (real === null) return err(400, "power needs real=0|1"); if (s.dev[d] === !!real) return ok(); }
        selectFixOpt(d, o); return ok();
      }
      if (p.endsWith("/api/fix/confirm")) { const r = int("r", 0, 2); if (r === null) return err(400, "bad answer"); if (!s.confirm) return err(409, "nothing to confirm"); selectConfirm(r); return ok(); }
      if (p.endsWith("/api/fix/resend")) { if (s.act < 0) return err(409, "no activity"); startActivity(s.act); toast("Activity codes resent"); return ok(); }
      return err(404, "not found");
    }

    // ---- scenarios for the viewer
    const scenarios = {
      "All off": () => { s.queue = []; s.confirm = null; DEVS.forEach(d => s.dev[d] = false); s.act = -1; s.lastSent = "-"; changed(); },
      "Film DVD running": () => { s.queue = []; s.confirm = null; Object.assign(s.dev, { tv: true, amp: true, bd: true, atv: false, sw: true }); s.act = 2; s.lastSent = "Switch input"; changed(); },
      "Musique Câbles (no remote)": () => { s.queue = []; s.confirm = null; Object.assign(s.dev, { tv: false, amp: true, bd: false, atv: false, sw: false }); s.act = 1; changed(); },
      "Start Film Apple (macro)": () => startActivity(4),
      "HomeKit: Jeu Raspberry Pi": () => startActivity(5),
      "Fix question pending": () => { if (s.act < 0) scenarios["Film DVD running"](); s.dev.tv = true; selectFixOpt("tv", "power"); },
      "Keyboard answers Yes": () => { if (s.confirm) selectConfirm(0); },
      "Battery: plug charger": () => { s.batt.charging = true; changed(); },
      "Battery: unplug": () => { s.batt.charging = false; changed(); },
      "Battery: low (15%)": () => { Object.assign(s.batt, { pct: 15, charging: false, mv: 3430 }); changed(); },
    };
    setInterval(() => {         // battery: +1% every 2 s while "charging", -1% every 20 s on battery
      const b = s.batt, t = Math.floor(now() / 2000);
      if (t === s._battT) return; s._battT = t;
      if (b.charging ? b.pct < 100 : t % 10 === 0 && b.pct > 0) { b.pct += b.charging ? 1 : -1; b.mv = Math.round(3300 + b.pct * 8.5); changed(); }
    }, 250);

    return { state, api, scenarios, sim: s, onChange: f => s.listeners.push(f) };
  }

  // Share one simulated Cardputer between the viewer and its phone frames (same origin when served over http).
  let host = null;
  try { host = window.parent !== window && window.parent.__mockSim; } catch (e) {}
  const sim = host || (window.__mockSim = createSim());

  if (!new URLSearchParams(location.search).has("mock")) return;
  const realFetch = window.fetch.bind(window);
  window.fetch = async (url, opts = {}) => {
    const path = typeof url === "string" ? url : url.url;
    if (!path.includes("/api/")) return realFetch(url, opts);
    await new Promise((res, rej) => {
      const t = setTimeout(res, sim.sim.latency);
      if (opts.signal) opts.signal.addEventListener("abort", () => { clearTimeout(t); rej(new DOMException("Aborted", "AbortError")); });
    });
    if (sim.sim.offline) throw new TypeError("Failed to fetch (mock offline)");
    const [status, body] = sim.api((opts.method || "GET").toUpperCase(), path);
    return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
  };
})();

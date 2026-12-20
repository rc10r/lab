// Phone web remote: a page + JSON API on port 8080 (HomeSpan's HAP server has port 80).
// Spec: docs/specs/web-remote.md. Included by main.ino after ui.h (needs DEVS, SUBS, runCmd, the Fix flow…).
//
// Single-threaded like the rest: web.handleClient() runs in loop() next to homeSpan.poll(), and every handler
// calls the same engine functions as the keyboard (startActivity, allOff, navKey, runCmd, setPower, Fix flow).
// No access token yet (deferred until the web remote is confirmed working): open to the home LAN.

#pragma once
#include <WebServer.h>
#include <ESPmDNS.h>
#include "web_page.h"     // generated from web/index.html by tools/embed_web.py

#define WEB_PORT 8080

// The core WebServer serves one connection at a time and, once it accepts one, waits up to 5 s for it to send a
// request. Safari opens spare connections in advance and sends nothing on them, so a real request queued
// behind them stalled for 5 s per idle socket — or for good once the listen backlog filled ("second activity
// tap spins forever"). This subclass accepts every waiting connection, keeps the idle ones aside, and hands the
// base class only a connection that already has request bytes, so it never waits on an idle socket.
class PhoneWebServer : public WebServer {
public:
  using WebServer::WebServer;
  static const int MAX_IDLE = 4;             // lwIP has 16 sockets, HomeSpan needs most of them
  static const uint32_t IDLE_MS = 10000;     // close spare connections that sent nothing after this

  void handleClient() override {
    for (;;) {                               // accept everything waiting (non-blocking)
      NetworkClient c = _server.accept();
      if (!c) break;
      if (n == MAX_IDLE) { idle[0].c.stop(); drop(0); }   // full: drop the oldest spare
      idle[n++] = {c, millis()};
    }
    for (int i = 0; i < n; i++) {
      if (idle[i].c.available()) {           // a request arrived: let the base class parse + answer it now
        _currentClient = idle[i].c;
        drop(i);
        _currentStatus = HC_WAIT_READ;
        _statusChange = millis();
        WebServer::handleClient();           // handles it, then releases _currentClient (closes the socket)
        return;                              // one request per loop() pass keeps the loop short
      }
      if (!idle[i].c.connected() || millis() - idle[i].since > IDLE_MS) { idle[i].c.stop(); drop(i); i--; }
    }
  }

private:
  struct Idle { NetworkClient c; uint32_t since; } idle[MAX_IDLE];
  int n = 0;
  void drop(int i) { for (int j = i; j < n - 1; j++) idle[j] = idle[j + 1]; idle[--n] = Idle(); }
};

PhoneWebServer web(WEB_PORT);
uint32_t webSeq = 0;        // bumped on every screen redraw: the page skips repainting when it hasn't changed
uint32_t loopMaxMs = 0;     // longest loop() iteration (excluding IR sends) over the last 10 s window
char webRev[9] = "";        // hash of /api/config: the page reloads its config when it changes

// ---------------------------------------------------------------- JSON helpers

void jsonStr(String &o, const char *s) {
  o += '"';
  for (; s && *s; s++) {
    char c = *s;
    if (c == '"' || c == '\\') { o += '\\'; o += c; }
    else if ((uint8_t)c < 0x20) { char b[8]; snprintf(b, sizeof(b), "\\u%04x", c); o += b; }
    else o += c;
  }
  o += '"';
}
void jsonKey(String &o, const char *k) { jsonStr(o, k); o += ':'; }
const char *jb(bool b) { return b ? "true" : "false"; }

const char *const DEV_KEY[] = {"tv", "amp", "bd", "atv", "sw"};   // D_TV … D_SW
const char *const OPT_KEY[] = {"power", "ampin", "mute", "swin", "dvdplay"};   // FixOpt order
const char *const KEY_KEY[] = {"up", "down", "left", "right", "ok", "back", "play", "info", "menu"};   // Key order

int devFromKey(const String &k) { for (int d = 0; d < N_DEVS; d++) if (k == DEV_KEY[d]) return d; return -1; }

void cmdsJson(String &o, const Device &dv) {
  o += '[';
  for (int i = 0; i < dv.n; i++) {
    const Cmd &c = dv.cmds[i];
    if (i) o += ',';
    o += '{'; jsonKey(o, "label"); jsonStr(o, c.label);
    o += ",\"kind\":";
    if (c.eff == E_SUB)        { o += "\"sub\",\"sub\":"; o += c.arg; }
    else if (c.eff == E_T_PWR) o += "\"power\"";
    else                       o += "\"send\"";
    o += '}';
  }
  o += ']';
}

// Body of /api/config without the rev (the rev is a hash of this).
String configBody() {
  String o; o.reserve(3072);
  o += "\"cats\":[";
  for (int c = 0; c < N_CATS; c++) { if (c) o += ','; jsonStr(o, CATS[c].name); }
  o += "],\"acts\":[";
  for (int i = 0; i < N_ACTS; i++) {
    if (i) o += ',';
    o += '{'; jsonKey(o, "name"); jsonStr(o, ACTS[i].name);
    o += ",\"cat\":"; o += ACTS[i].cat;
    o += ','; jsonKey(o, "mode"); jsonStr(o, ACTS[i].mode);
    const char *nav = ACTS[i].nav == NAV_DVD ? "Blu-ray" : ACTS[i].nav == NAV_ATV ? "Apple TV" : ACTS[i].nav == NAV_TV ? "TV" : "";
    o += ','; jsonKey(o, "nav"); jsonStr(o, nav);
    o += '}';
  }
  o += "],\"devs\":[";
  for (int d = 0; d < N_DEVS; d++) {
    if (d) o += ',';
    o += '{'; jsonKey(o, "key"); jsonStr(o, DEV_KEY[d]);
    o += ','; jsonKey(o, "name"); jsonStr(o, DEVS[d].name);
    o += ','; jsonKey(o, "chip"); jsonStr(o, DEVS[d].chip);
    o += ",\"toggle\":"; o += jb(d == D_TV || d == D_DVD || d == D_SW);
    o += ",\"cmds\":"; cmdsJson(o, DEVS[d]);
    o += '}';
  }
  o += "],\"subs\":[";
  for (size_t s = 0; s < sizeof(SUBS) / sizeof(SUBS[0]); s++) {
    if (s) o += ',';
    o += '{'; jsonKey(o, "name"); jsonStr(o, SUBS[s].name);
    o += ",\"cmds\":"; cmdsJson(o, SUBS[s]);
    o += '}';
  }
  o += ']';
  return o;
}

String stateJson() {
  String o; o.reserve(1536);
  o += "{\"rev\":"; jsonStr(o, webRev);
  o += ",\"seq\":"; o += webSeq;
  o += ",\"act\":"; o += st.act;
  o += ",\"lastAct\":"; o += st.lastAct;
  o += ",\"dev\":{";
  for (int d = 0; d < N_DEVS; d++) { if (d) o += ','; jsonKey(o, DEV_KEY[d]); o += jb(devRef(d)); }
  o += "},\"dvdPlaying\":"; o += jb(st.dvdPlaying);
  o += ",\"busy\":"; o += jb(irBusy());
  o += ",\"qDone\":"; o += qDone;
  o += ",\"qTotal\":"; o += qTotal;
  o += ','; jsonKey(o, "lastSent"); jsonStr(o, lastSent.c_str());
  o += ','; jsonKey(o, "toast"); jsonStr(o, toastUntil ? toastMsg : "");
  o += ",\"paired\":"; o += jb(paired);
  o += ",\"batt\":{\"pct\":";                       // battery: level estimate, inferred charging (see ui.h)
  if (battPct >= 0) o += battPct; else o += "null";
  o += ",\"charging\":"; o += jb(battCharging);
  o += ",\"mv\":"; o += battMv;
  o += '}';

  // Fix flow: what each device should be now and the options the Cardputer would offer
  o += ",\"fix\":{\"resend\":"; o += jb(st.act >= 0);
  o += ','; jsonKey(o, "context");
  char ctx[48];
  if (st.act >= 0) snprintf(ctx, sizeof(ctx), "%s %s needs:", CATS[ACTS[st.act].cat].name, ACTS[st.act].mode);
  else strlcpy(ctx, "No activity: all should be off", sizeof(ctx));
  jsonStr(o, ctx);
  o += ",\"devs\":[";
  for (int d = 0; d < N_DEVS; d++) {
    if (d) o += ',';
    char need[20]; needText(d, need, sizeof(need));
    o += '{'; jsonKey(o, "need"); jsonStr(o, need);
    o += ",\"needOn\":"; o += jb(needOn(d));
    o += ",\"opts\":[";
    FixOpt opts[4]; int n = fixOpts(d, opts);
    for (int i = 0; i < n; i++) {
      if (i) o += ',';
      o += '{'; jsonKey(o, "opt"); jsonStr(o, OPT_KEY[opts[i]]);
      o += ','; jsonKey(o, "label"); jsonStr(o, fixOptLabel(d, opts[i]));
      o += '}';
    }
    o += "]}";
  }
  o += "]}";

  // Pending Fix confirmation = the Cardputer is on its CONFIRM screen (answered on either side)
  o += ",\"confirm\":";
  if (cur().s == S_CONFIRM) {
    char q[48]; fixQuestion(q, sizeof(q));
    o += "{\"dev\":"; o += job.dev;
    o += ','; jsonKey(o, "name"); jsonStr(o, fixName(job.dev));
    o += ','; jsonKey(o, "opt"); jsonStr(o, OPT_KEY[job.opt]);     // opt + target: the page words the question itself
    o += ",\"target\":"; o += jb(job.target);
    o += ','; jsonKey(o, "question"); jsonStr(o, q);
    o += ",\"tries\":"; o += job.tries;
    o += ",\"sending\":"; o += jb(irBusy());
    o += '}';
  } else o += "null";

  o += ",\"wifiRssi\":"; o += WiFi.RSSI();
  o += ",\"heap\":"; o += ESP.getFreeHeap();
  o += ",\"minHeap\":"; o += ESP.getMinFreeHeap();
  o += ",\"loopMaxMs\":"; o += loopMaxMs;
  o += '}';
  return o;
}

// ---------------------------------------------------------------- handlers

uint32_t reqStart;
void reply(int code, const String &body, const char *type = "application/json") {
  web.sendHeader("Cache-Control", "no-store");
  web.send(code, type, body);
  Serial.printf("[web] %s %s %d %lums\n", web.method() == HTTP_POST ? "POST" : "GET", web.uri().c_str(), code,
                (unsigned long)(millis() - reqStart));
}
void replyState() { reply(200, stateJson()); }
void fail(int code, const char *msg) { String o = "{\"error\":"; jsonStr(o, msg); o += '}'; reply(code, o); }
bool argInt(const char *name, int lo, int hi, int &v) {
  if (!web.hasArg(name)) return false;
  v = web.arg(name).toInt();
  return v >= lo && v <= hi && (web.arg(name) == String(v));
}

void hPage() {
  reqStart = millis();
  if (web.header("If-None-Match") == WEB_PAGE_ETAG) { web.send(304); return; }
  web.sendHeader("Content-Encoding", "gzip");
  web.sendHeader("Cache-Control", "no-cache");
  web.sendHeader("ETag", WEB_PAGE_ETAG);
  web.send_P(200, "text/html; charset=utf-8", (const char *)WEB_PAGE_GZ, WEB_PAGE_GZ_LEN);
  Serial.printf("[web] GET / 200 %lums\n", (unsigned long)(millis() - reqStart));
}

void hIcon() {                      // home-screen icon (web/icon.png); iOS also asks for /apple-touch-icon*.png
  reqStart = millis();
  web.sendHeader("Cache-Control", "max-age=86400");
  web.send_P(200, "image/png", (const char *)WEB_ICON_PNG, WEB_ICON_PNG_LEN);
  Serial.printf("[web] GET %s 200 %lums\n", web.uri().c_str(), (unsigned long)(millis() - reqStart));
}

void hConfig() {
  reqStart = millis();
  String o = "{\"rev\":"; jsonStr(o, webRev); o += ','; o += configBody(); o += '}';
  reply(200, o);
}

void hState() { reqStart = millis(); replyState(); }

void hActivity() {
  reqStart = millis(); int i;
  if (!argInt("i", 0, N_ACTS - 1, i)) return fail(400, "bad activity");
  startActivity(i);
  replyState();
}

void hOff() { reqStart = millis(); allOff(); replyState(); }

void hKey() {
  reqStart = millis();
  String k = web.arg("k");
  for (int i = 0; i <= K_MENU; i++)
    if (k == KEY_KEY[i]) { navKey((Key)i); saveState(); screenDirty = true; return replyState(); }
  fail(400, "bad key");
}

void hVolume() {
  reqStart = millis();
  String d = web.arg("d");
  if (d != "up" && d != "down" && d != "mute") return fail(400, "bad volume");
  if (qLen >= 4) return fail(429, "busy");      // a held button mustn't pile up behind a macro
  if (d == "up") enqueue(AMP_VOL_UP, "Vol +");
  else if (d == "down") enqueue(AMP_VOL_DOWN, "Vol -");
  else enqueue(AMP_MUTE, "Mute");
  replyState();
}

void hCmd() {
  reqStart = millis();
  if (web.arg("rev") != webRev) return fail(409, "config changed");
  int i, s;
  const Device *dv;
  if (web.hasArg("sub")) {
    if (!argInt("sub", 0, sizeof(SUBS) / sizeof(SUBS[0]) - 1, s)) return fail(400, "bad sub");
    dv = &SUBS[s];
  } else {
    int d = devFromKey(web.arg("dev"));
    if (d < 0) return fail(400, "bad device");
    dv = &DEVS[d];
  }
  if (!argInt("i", 0, dv->n - 1, i)) return fail(400, "bad command");
  const Cmd &c = dv->cmds[i];
  if (c.eff == E_SUB || c.eff == E_T_PWR) return fail(400, "use /api/power or the sub list");
  runCmd(c);
  replyState();
}

void hPower() {
  reqStart = millis(); int on;
  int d = devFromKey(web.arg("dev"));
  if (d < 0 || !argInt("on", 0, 1, on)) return fail(400, "bad device/on");
  setPower(d, on);
  replyState();
}

// Put the Cardputer on this device's Fix screen, so a job started from the phone shows (and can be answered)
// there too, and "back" from it returns to the Fix list.
void openFixDev(int d) {
  if (cur().s == S_FIXDEV && cur().arg == d) return;
  resetHome();
  push(S_FIX);
  push(S_FIXDEV, d);
}

void hFixOpt() {
  reqStart = millis();
  int d = devFromKey(web.arg("dev"));
  if (d < 0) return fail(400, "bad device");
  String k = web.arg("opt");
  FixOpt opts[4]; int n = fixOpts(d, opts);
  int found = -1;
  for (int i = 0; i < n; i++) if (k == OPT_KEY[opts[i]]) found = i;
  if (found < 0) return fail(400, "option not offered now");
  FixOpt o = opts[found];
  if (o == O_POWER) {
    int real;
    if (!argInt("real", 0, 1, real)) return fail(400, "power needs real=0|1");
    if (devRef(d) == (bool)real) return replyState();     // already remembered: a resent request does nothing
  }
  openFixDev(d);
  selectFixOpt(d, o);
  saveState();
  hkDirty = screenDirty = true;
  replyState();
}

void hFixConfirm() {
  reqStart = millis(); int r;
  if (!argInt("r", 0, 2, r)) return fail(400, "bad answer");
  if (cur().s != S_CONFIRM) return fail(409, "nothing to confirm");
  selectConfirm(r);
  saveState();
  hkDirty = screenDirty = true;
  replyState();
}

void hFixResend() {
  reqStart = millis();
  if (st.act < 0) return fail(409, "no activity");
  startActivity(st.act);
  toast("Activity codes resent", "");
  replyState();
}

void hNotFound() { reqStart = millis(); fail(404, "not found"); }

// ---------------------------------------------------------------- setup / loop hooks

void webSetup() {                 // routes + rev; the server starts once Wi-Fi is up (webStart)
  String body = configBody();
  uint32_t h = 2166136261u;       // FNV-1a
  for (size_t i = 0; i < body.length(); i++) { h ^= (uint8_t)body[i]; h *= 16777619u; }
  snprintf(webRev, sizeof(webRev), "%08lx", (unsigned long)h);

  static const char *hdrs[] = {"If-None-Match"};
  web.collectHeaders(hdrs, 1);
  web.on("/", HTTP_GET, hPage);
  web.on("/icon.png", HTTP_GET, hIcon);
  web.on("/apple-touch-icon.png", HTTP_GET, hIcon);
  web.on("/apple-touch-icon-precomposed.png", HTTP_GET, hIcon);
  web.on("/api/config", HTTP_GET, hConfig);
  web.on("/api/state", HTTP_GET, hState);
  web.on("/api/activity", HTTP_POST, hActivity);
  web.on("/api/off", HTTP_POST, hOff);
  web.on("/api/key", HTTP_POST, hKey);
  web.on("/api/volume", HTTP_POST, hVolume);
  web.on("/api/cmd", HTTP_POST, hCmd);
  web.on("/api/power", HTTP_POST, hPower);
  web.on("/api/fix/opt", HTTP_POST, hFixOpt);
  web.on("/api/fix/confirm", HTTP_POST, hFixConfirm);
  web.on("/api/fix/resend", HTTP_POST, hFixResend);
  web.onNotFound(hNotFound);
}

bool webStarted = false;
void webStart() {                 // from HomeSpan's connection callback (runs after MDNS.begin, on every reconnect)
  if (webStarted) return;
  webStarted = true;
  uint32_t before = ESP.getFreeHeap();
  web.begin();
  MDNS.addService("http", "tcp", WEB_PORT);
  Serial.printf("[web] http://%s.local:%d/  (heap %lu -> %lu, min %lu)\n", WiFi.getHostname(), WEB_PORT,
                (unsigned long)before, (unsigned long)ESP.getFreeHeap(), (unsigned long)ESP.getMinFreeHeap());
}

void webLoop() { if (webStarted) web.handleClient(); }

// Called at the end of loop() with the iteration's duration; `sent` = an IR frame went out (blocking RMT send).
void webLoopTime(uint32_t ms, bool sent) {
  static uint32_t windowMax = 0, windowStart = 0;
  if (!sent && ms > windowMax) windowMax = ms;
  if (millis() - windowStart > 10000) { loopMaxMs = windowMax; windowMax = 0; windowStart = millis(); }
  if (windowMax > loopMaxMs) loopMaxMs = windowMax;
}

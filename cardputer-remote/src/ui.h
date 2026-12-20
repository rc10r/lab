// On-screen UI (240x135 landscape, same orientation as the keyboard). Included by main.ino after the
// globals (st, enqueue, startActivity, allOff, navKey, irBusy, …) are defined.
// Design + interactive mock: docs/ui-mock/index.html.

#pragma once
#include <WiFi.h>

// ---------------------------------------------------------------- device command tables

enum Eff : uint8_t {
  E_SEND,                         // just send `code`
  E_T_PWR,                        // toggle-only devices (TV, Blu-ray, HDMI switch): send the toggle, flip the state
  E_AMP_ON, E_AMP_OFF,
  E_DVD_PLAY, E_DVD_PAUSE,
  E_ATV_ON, E_ATV_OFF,
  E_HDMI_IN,                      // send HDMI switch input `arg`
  E_SUB,                          // open submenu SUBS[arg]
};
enum DevIdx : uint8_t { D_TV, D_AMP, D_DVD, D_ATV, D_SW };

struct Cmd { const char *label; const IRCode *code; Eff eff; uint8_t arg; };

const Cmd TV_CMDS[] = {
  {"Power", nullptr, E_T_PWR, D_TV},   // on/off/toggle all the same for this TV (from standby): one entry
  {"Up", &TV_UP, E_SEND, 0}, {"Down", &TV_DOWN, E_SEND, 0},
  {"Left", &TV_LEFT, E_SEND, 0}, {"Right", &TV_RIGHT, E_SEND, 0},
  {"OK", &TV_OK, E_SEND, 0}, {"Back", &TV_BACK, E_SEND, 0},
  {"Menu", &TV_MENU, E_SEND, 0}, {"Info", &TV_INFO, E_SEND, 0},
  {"Volume +", &TV_VOL_UP, E_SEND, 0}, {"Volume -", &TV_VOL_DOWN, E_SEND, 0},
  {"Mute", &TV_MUTE, E_SEND, 0},
  {"Prog +", &TV_CH_UP, E_SEND, 0}, {"Prog -", &TV_CH_DOWN, E_SEND, 0},
};
const Cmd AMP_CMDS[] = {
  {"Power on", &AMP_ON, E_AMP_ON, 0}, {"Power off", &AMP_OFF, E_AMP_OFF, 0},
  {"Input DVD (Blu-ray)", &AMP_DVD, E_SEND, 0},
  {"Input Video 1 (RPi)", &AMP_VIDEO1, E_SEND, 0},
  {"Input Video 2 (cable)", &AMP_VIDEO2, E_SEND, 0},
  {"Input Video 3 (Apple TV)", &AMP_VIDEO3, E_SEND, 0},
  {"Volume +", &AMP_VOL_UP, E_SEND, 0}, {"Volume -", &AMP_VOL_DOWN, E_SEND, 0},
  {"Mute", &AMP_MUTE, E_SEND, 0},
  {"Sound", nullptr, E_SUB, 0},
};
const Cmd AMP_SOUND_CMDS[] = {
  {"Dolby", &AMP_DOLBY, E_SEND, 0}, {"DTS Neo:6", &AMP_DTS_NEO6, E_SEND, 0},
  {"Logic 7", &AMP_LOGIC7, E_SEND, 0}, {"Stereo", &AMP_STEREO, E_SEND, 0},
  {"Digital input", &AMP_DIGITAL, E_SEND, 0},
};
const Cmd DVD_CMDS[] = {
  {"Power", nullptr, E_T_PWR, D_DVD},   // single toggle code
  {"Play", &DVD_PLAY, E_DVD_PLAY, 0}, {"Pause", &DVD_PAUSE, E_DVD_PAUSE, 0},
  {"Stop", &DVD_STOP, E_SEND, 0}, {"Eject", &DVD_EJECT, E_SEND, 0},
  {"Up", &DVD_UP, E_SEND, 0}, {"Down", &DVD_DOWN, E_SEND, 0},
  {"Left", &DVD_LEFT, E_SEND, 0}, {"Right", &DVD_RIGHT, E_SEND, 0},
  {"OK", &DVD_OK, E_SEND, 0}, {"Back", &DVD_BACK, E_SEND, 0},
  {"Disc menu", &DVD_MENU, E_SEND, 0}, {"Info", &DVD_INFO, E_SEND, 0},
};
const Cmd ATV_CMDS[] = {
  {"Wake / on", &ATV_ON, E_ATV_ON, 0}, {"Sleep / off", &ATV_OFF, E_ATV_OFF, 0},
  {"Up", &ATV_UP, E_SEND, 0}, {"Down", &ATV_DOWN, E_SEND, 0},
  {"Left", &ATV_LEFT, E_SEND, 0}, {"Right", &ATV_RIGHT, E_SEND, 0},
  {"OK", &ATV_OK, E_SEND, 0}, {"Back / Menu", &ATV_BACK, E_SEND, 0},
  {"Play / Pause", &ATV_PLAY, E_SEND, 0}, {"Home (TV)", &ATV_HOME, E_SEND, 0},
};
const Cmd SW_CMDS[] = {
  {"Power", nullptr, E_T_PWR, D_SW},   // single toggle code
  {"Input 1 (cable)", nullptr, E_HDMI_IN, 0}, {"Input 2 (Blu-ray)", nullptr, E_HDMI_IN, 1},
  {"Input 3 (Apple TV)", nullptr, E_HDMI_IN, 2}, {"Input 4 (RPi)", nullptr, E_HDMI_IN, 3},
};

struct Device { const char *name; const char *chip; const Cmd *cmds; uint8_t n; };
#define DEV(name, chip, arr) {name, chip, arr, (uint8_t)(sizeof(arr) / sizeof(arr[0]))}
const Device DEVS[] = {
  DEV("TV (Philips)", "TV", TV_CMDS),
  DEV("Amplifier (HK AVR-145)", "AMP", AMP_CMDS),
  DEV("Blu-ray (LG)", "BD", DVD_CMDS),
  DEV("Apple TV", "ATV", ATV_CMDS),
  DEV("HDMI switch", "SW", SW_CMDS),
};
const int N_DEVS = sizeof(DEVS) / sizeof(DEVS[0]);
const Device SUBS[] = {           // submenus (E_SUB arg = index here)
  DEV("Sound", nullptr, AMP_SOUND_CMDS),
};

bool &devRef(int d) {   // remembered on/off state of any device
  switch (d) { case D_TV: return st.tv; case D_AMP: return st.amp; case D_DVD: return st.dvd; case D_ATV: return st.atv; }
  return st.hdmi;
}
// Toggle-only devices: their assumed state and their (single) power code.
bool &togState(int d) { return devRef(d); }
const IRCode &togCode(int d) { return d == D_TV ? TV_POWER : d == D_DVD ? DVD_POWER : HDMI_POWER; }
const char *togName(int d) { return d == D_TV ? "TV" : d == D_DVD ? "BD" : "Switch"; }

void runCmd(const Cmd &c) {
  char msg[24];
  switch (c.eff) {
    case E_SEND:      enqueue(*c.code, c.label); break;
    case E_T_PWR: {
      bool &s = togState(c.arg);
      s = !s;
      snprintf(msg, sizeof(msg), "%s %s", togName(c.arg), s ? "on" : "off");
      enqueue(togCode(c.arg), msg);
      break;
    }
    case E_AMP_ON:    st.amp = true;    enqueue(AMP_ON, "Amp on"); break;
    case E_AMP_OFF:   st.amp = false;   enqueue(AMP_OFF, "Amp off"); break;
    case E_DVD_PLAY:  st.dvdPlaying = true;  enqueue(DVD_PLAY, "BD play"); break;
    case E_DVD_PAUSE: st.dvdPlaying = false; enqueue(DVD_PAUSE, "BD pause"); break;
    case E_ATV_ON:    st.atv = true;    enqueue(ATV_ON, "ATV on"); break;
    case E_ATV_OFF:   st.atv = false;   enqueue(ATV_OFF, "ATV off"); break;
    case E_HDMI_IN:   enqueue(HDMI_IN[c.arg], c.label); break;
  }
  saveState();
  screenDirty = true;
}

// Set a device's power to `on` (web remote). Toggle-only devices get their code only when the remembered state
// differs, so a repeated request changes nothing; discrete codes (amp, Apple TV) are always sent.
void setPower(int d, bool on) {
  char msg[24];
  if (d == D_AMP)      enqueue(on ? AMP_ON : AMP_OFF, on ? "Amp on" : "Amp off");
  else if (d == D_ATV) enqueue(on ? ATV_ON : ATV_OFF, on ? "Apple TV on" : "Apple TV off");
  else if (devRef(d) != on) {
    snprintf(msg, sizeof(msg), "%s %s", togName(d), on ? "on" : "off");
    enqueue(togCode(d), msg);
  }
  devRef(d) = on;
  saveState();
  hkDirty = screenDirty = true;
}

// ---------------------------------------------------------------- screens / navigation
//
// HOME (tiles: Musique, Film, Jeu, Appareils) → CAT (tiles: its sources + Retour) → picking one starts the
// activity and opens ACT in remote mode. Space toggles remote mode ↔ menu mode (menu = ACT tiles: Remote,
// Changer, Appareils, Fix, Stop). Appareils → DEVICES list → a device's codes (→ Sound).
// Fix (tile on HOME and ACT, `f` anywhere, Appareils → Fix) → FIX device list → FIXDEV "what's wrong" → CONFIRM.

enum Screen : uint8_t { S_HOME, S_CAT, S_ACT, S_DEVICES, S_DEV, S_SUB, S_FIX, S_FIXDEV, S_CONFIRM };
struct Frame { Screen s; int8_t sel, top, arg; };
Frame stk[8];
int depth = 0;                     // stk[depth] = current screen
bool remoteMode = false;           // keys go to the activity's devices (only on S_ACT)
Frame &cur() { return stk[depth]; }
void push(Screen s, int8_t arg = 0) { if (depth < 7) { stk[++depth] = {s, 0, 0, arg}; } screenDirty = true; }
void back() { if (depth > 0) depth--; remoteMode = false; screenDirty = true; }
void backTo(Screen s) { while (depth > 0 && cur().s != s) depth--; remoteMode = false; screenDirty = true; }
void resetHome() { depth = 0; stk[0] = {S_HOME, 0, 0, 0}; remoteMode = false; screenDirty = true; }
void openActivity() {              // ACT screen of the running activity, in remote mode
  if (st.act < 0) return;
  depth = 0; stk[0] = {S_HOME, (int8_t)ACTS[st.act].cat, 0, 0};
  stk[1] = {S_CAT, 0, 0, (int8_t)ACTS[st.act].cat};
  stk[2] = {S_ACT, 0, 0, 0}; depth = 2;
  remoteMode = true; screenDirty = true;
}

// Tiles (HOME, CAT, ACT)
enum TileAct : uint8_t { T_CAT, T_DEVICES, T_START, T_BACK, T_REMOTE, T_STOP, T_FIX };
const int MAX_TILES = 6;
struct Tile { const char *label; Icon icon; const char *sub; TileAct act; int8_t arg; };

int buildTiles(const Frame &f, Tile *t) {
  int n = 0;
  if (f.s == S_HOME) {
    for (int c = 0; c < N_CATS; c++)
      t[n++] = {CATS[c].name, CATS[c].icon, (st.act >= 0 && ACTS[st.act].cat == c) ? ACTS[st.act].mode : nullptr, T_CAT, (int8_t)c};
    t[n++] = {"Appareils", I_DEVICES, nullptr, T_DEVICES, 0};
    t[n++] = {"Fix", I_FIX, nullptr, T_FIX, 0};
  } else if (f.s == S_CAT) {
    for (int i = 0; i < N_ACTS && n < 3; i++)
      if (ACTS[i].cat == f.arg) t[n++] = {ACTS[i].mode, ACTS[i].icon, st.act == i ? "en cours" : nullptr, T_START, (int8_t)i};
    t[n++] = {"Retour", I_BACK, nullptr, T_BACK, 0};
  } else if (f.s == S_ACT) {
    t[n++] = {"Remote", I_REMOTE, nullptr, T_REMOTE, 0};
    t[n++] = {"Changer", I_SWAP, nullptr, T_BACK, 0};
    t[n++] = {"Appareils", I_DEVICES, nullptr, T_DEVICES, 0};
    t[n++] = {"Fix", I_FIX, nullptr, T_FIX, 0};
    t[n++] = {"Stop", I_POWER, nullptr, T_STOP, 0};
  }
  return n;
}

void runTile(const Tile &t) {
  switch (t.act) {
    case T_CAT:     push(S_CAT, t.arg); break;
    case T_DEVICES: push(S_DEVICES); break;
    case T_START:   startActivity(t.arg); push(S_ACT); remoteMode = true; break;
    case T_BACK:    back(); break;
    case T_REMOTE:  remoteMode = true; break;
    case T_STOP:    allOff(); resetHome(); break;
    case T_FIX:     push(S_FIX); break;
  }
  screenDirty = true;
}

// ---------------------------------------------------------------- Fix: repair a device after a lost IR code
//
// FIX lists the devices with what the context needs (the running activity, or all off) + "Resend activity".
// FIXDEV: the power row states the opposite of what the remote remembers ("It's off"); picking it records that
// as the real state, and if that isn't what's needed, sends what reaches it and asks for confirmation
// (CONFIRM: Yes → remember the target, No → send again, Give up / Back → keep what the user reported).
// Extra rows when the device is needed on and remembered on: amp wrong input / no sound, switch wrong input,
// and Blu-ray play/pause reversed (state only). Spec: docs/specs/architecture.md, "Fix flow".

enum FixOpt : uint8_t { O_POWER, O_AMP_IN, O_MUTE, O_SW_IN, O_DVD_PLAY };
struct FixJob { uint8_t dev; FixOpt opt; bool target; uint8_t tries; } job;
char toastMsg[32] = "";
uint32_t toastUntil = 0;

void toast(const char *fmt, const char *a, const char *b = "") {
  snprintf(toastMsg, sizeof(toastMsg), fmt, a, b);
  toastUntil = millis() + 2500; if (!toastUntil) toastUntil = 1;
  screenDirty = true;
}
// Battery. The ADV has no fuel gauge and no charger-status or VBUS pin: all there is is the cell voltage, read
// through the ADC on GPIO 10 (divider x2). So the level is an estimate from the voltage, and charging is inferred:
//  - a computer on the USB port (USB host frames seen): power is in. Reliable, but only for a computer;
//  - otherwise from the voltage: plugging a charger lifts it by ~0.1 V within seconds and it then keeps rising,
//    unplugging drops it the same way, while on battery alone it only drifts down. Plugging in can also reboot
//    the board (seen on the wall charger), so the jump is missed: then the rise over 2 min catches it. A charge
//    inferred that way ends when the voltage stops rising below the constant-voltage phase.
// Charging also lifts the voltage above the cell's resting one, so while charging the level is read from the
// voltage minus BAT_CHG_LIFT. The shown level only goes up while charging and only down on battery (no flicker).
// When the rise reveals a charge, the level is re-read with the lift taken off (a one-off correction down, since
// the readings before counted the lift as charge), so it then climbs instead of sitting at the high reading.
// The thresholds are first guesses: the "[batt]" serial line logs the readings to tune them.
const int BAT_STEP_MV = 50;        // change within ~10 s = charger plugged / unplugged
const int BAT_TREND_MV = 6;        // rise / fall over 2 min = charging / discharging (wall charger near full: +10)
const int BAT_CV_MV = 4150;        // above this, a charge can sit flat (constant-voltage phase)
const int BAT_CHG_LIFT = 60;       // how much charging lifts the voltage (approximate)
const int BAT_FULL_MV = 4180;      // charging and this high = constant-voltage phase: show 100%
int battPct = -1;                  // shown value, -1 = unknown (not read yet / read error)
int battMv = -1;                   // smoothed cell voltage
bool battCharging = false;

int battLevel(float mv) { int l = (int)((mv - 3300) * 100 / 850 + 0.5f); return l < 0 ? 0 : l > 100 ? 100 : l; }

int readBattMv() {                 // median of 5 reads: drops the odd spike from a Wi-Fi burst
  int v[5];
  for (int i = 0; i < 5; i++) v[i] = M5Cardputer.Power.getBatteryVoltage();
  std::sort(v, v + 5);
  return v[2];
}

void readBattery() {               // every 2 s while no IR is going out (the LED load sags the voltage)
  static float fast = -1, slow = -1;            // EMAs: ~6 s (steps, trend) and ~40 s (shown level)
  static float shortH[5]; static int sN = 0;    // fast EMA over the last ~10 s
  const int LN = 12;
  static float longH[LN]; static int lN = 0, lI = 0, tick = 0;   // fast EMA every 10 s over 2 min
  static bool wasHost = false;
  static uint32_t lastLog = 0;

  int mv = readBattMv();
  if (mv < 2500 || mv > 4500) return;           // read error / no cell
  if (fast < 0) fast = slow = mv;
  fast += (mv - fast) * 0.3f;
  slow += (mv - slow) * 0.05f;

  bool chg = battCharging, reset = false;
  bool host = HWCDC::isPlugged();
  if (host) chg = true;
  else if (wasHost) { chg = false; reset = true; }
  wasHost = host;

  float step = sN == 5 ? fast - shortH[0] : 0;
  bool full = lN == LN;
  float trend = full ? fast - longH[lI] : 0;         // longH[lI] is the oldest entry once full
  bool rebase = false;
  if (!host) {
    if (step >= BAT_STEP_MV) { chg = true; reset = true; }
    else if (step <= -BAT_STEP_MV) { chg = false; reset = true; }
    else if (full && trend >= BAT_TREND_MV) { rebase = !chg; chg = true; }
    else if (full && trend <= -BAT_TREND_MV) chg = false;
    else if (full && chg && trend <= 1 && fast < BAT_CV_MV) chg = false;   // stopped rising: no charger
  }
  if (reset) { sN = lN = lI = tick = 0; slow = fast; }   // a step: the old readings belong to the other state

  if (sN == 5) memmove(shortH, shortH + 1, 4 * sizeof(float)), sN = 4;
  shortH[sN++] = fast;
  if (++tick >= 5) { tick = 0; longH[lI] = fast; lI = (lI + 1) % LN; if (lN < LN) lN++; }

  int lvl = battLevel(chg ? slow - BAT_CHG_LIFT : slow);
  if (chg && slow >= BAT_FULL_MV) lvl = 100;
  int pct = battPct < 0 || rebase ? lvl
          : chg ? max(battPct, lvl)
          : lvl > battPct + 5 ? lvl                  // way off (missed a charge): follow the reading
          : min(battPct, lvl);
  battMv = (int)(slow + 0.5f);
  if (pct != battPct || chg != battCharging) { battPct = pct; battCharging = chg; screenDirty = true; }

  if (millis() - lastLog > 30000) {
    lastLog = millis();
    Serial.printf("[batt] mv=%d fast=%.0f slow=%.0f step=%.0f trend=%.0f host=%d chg=%d pct=%d\n",
                  mv, fast, slow, step, trend, host, chg, battPct);
  }
}

void uiTick() {                    // called from loop(): clears the toast, samples the battery
  if (toastUntil && (int32_t)(millis() - toastUntil) >= 0) { toastUntil = 0; screenDirty = true; }
  static uint32_t lastBatt = 0;
  if ((battPct < 0 || millis() - lastBatt > 2000) && !irBusy()) { lastBatt = millis(); readBattery(); }
}

const char *fixName(int d) {
  switch (d) { case D_TV: return "TV"; case D_AMP: return "amp"; case D_DVD: return "Blu-ray"; case D_ATV: return "Apple TV"; }
  return "HDMI switch";
}
const char *ampInName(const IRCode *c) {
  return c == &AMP_DVD ? "DVD" : c == &AMP_VIDEO1 ? "Video 1" : c == &AMP_VIDEO2 ? "Video 2" : "Video 3";
}
bool needOn(int d) {               // what the context needs: the running activity, or everything off
  if (st.act < 0) return false;
  const Activity &a = ACTS[st.act];
  switch (d) { case D_TV: return a.tv; case D_AMP: return true; case D_DVD: return a.dvd; case D_ATV: return a.atv; }
  return a.sw;
}
void needText(int d, char *b, size_t n) {
  if (!needOn(d)) { strlcpy(b, "off", n); return; }
  if (d == D_AMP) snprintf(b, n, "on - %s", ampInName(ACTS[st.act].ampIn));
  else if (d == D_SW) snprintf(b, n, "on - in %d", ACTS[st.act].hdmiIn + 1);
  else strlcpy(b, "on", n);
}
int fixOpts(int d, FixOpt *o) {
  int n = 0;
  o[n++] = O_POWER;
  bool on = devRef(d), need = needOn(d);
  if (need && on && d == D_AMP) { o[n++] = O_AMP_IN; o[n++] = O_MUTE; }
  if (need && on && d == D_SW) o[n++] = O_SW_IN;
  if (on && d == D_DVD) o[n++] = O_DVD_PLAY;
  return n;
}
const char *fixOptLabel(int d, FixOpt o) {
  switch (o) {
    case O_POWER:    return devRef(d) ? "It's off" : "It's on";
    case O_AMP_IN:   return "Wrong input";
    case O_MUTE:     return "No sound (muted?)";
    case O_SW_IN:    return "Wrong input";
    case O_DVD_PLAY: return "Play/pause reversed";
  }
  return "";
}
void fixSend() {                   // (re)send what the job needs; a target "on" always has an activity
  const Activity *a = st.act >= 0 ? &ACTS[st.act] : nullptr;
  int d = job.dev;
  switch (job.opt) {
    case O_POWER:
      if (d == D_AMP)      enqueue(job.target ? AMP_ON : AMP_OFF, job.target ? "Amp on" : "Amp off", job.target ? T_AMP_ON : T_GAP);
      else if (d == D_ATV) enqueue(job.target ? ATV_ON : ATV_OFF, job.target ? "Apple TV on" : "Apple TV off");
      else enqueue(togCode(d), "Fix power", !job.target ? T_GAP : d == D_TV ? T_TV_ON : d == D_DVD ? T_DVD_ON : T_SW_ON);
      if (job.target && a && d == D_AMP) enqueue(*a->ampIn, "Amp input");
      if (job.target && a && d == D_SW)  enqueue(HDMI_IN[a->hdmiIn], "Switch input");
      break;
    case O_AMP_IN: if (a) enqueue(*a->ampIn, "Amp input"); break;
    case O_MUTE:   enqueue(AMP_MUTE, "Mute"); break;
    case O_SW_IN:  if (a) enqueue(HDMI_IN[a->hdmiIn], "Switch input"); break;
    default: break;
  }
}
void fixQuestion(char *b, size_t n) {
  switch (job.opt) {
    case O_POWER:  snprintf(b, n, "Is the %s %s now?", fixName(job.dev), job.target ? "on" : "off"); break;
    case O_AMP_IN: snprintf(b, n, "Is the amp on %s now?", st.act >= 0 ? ampInName(ACTS[st.act].ampIn) : "?"); break;
    case O_MUTE:   strlcpy(b, "Is the sound back?", n); break;
    case O_SW_IN:  snprintf(b, n, "Is the switch on input %d now?", st.act >= 0 ? ACTS[st.act].hdmiIn + 1 : 0); break;
    default: b[0] = 0;
  }
}
void startJob(int d, FixOpt o, bool target) {
  job = {(uint8_t)d, o, target, 1};
  fixSend();
  push(S_CONFIRM);
}
void selectFixOpt(int d, FixOpt o) {
  switch (o) {
    case O_POWER: {
      bool real = !devRef(d);
      devRef(d) = real;                              // the user told us the real state
      if (real == needOn(d)) { backTo(S_FIX); toast("%s remembered %s", fixName(d), real ? "on" : "off"); }
      else startJob(d, O_POWER, needOn(d));
      break;
    }
    case O_DVD_PLAY:
      st.dvdPlaying = !st.dvdPlaying;
      backTo(S_FIX); toast("Blu-ray play/pause re-synced", ""); break;
    default: startJob(d, o, true);
  }
}
void selectConfirm(int row) {
  if (row == 0) {                                    // fixed
    if (job.opt == O_POWER) devRef(job.dev) = job.target;
    backTo(S_FIX); toast("%s fixed", fixName(job.dev));
  } else if (row == 1) {                             // send again
    job.tries++; fixSend();
  } else {                                           // give up: keep the state the user reported
    backTo(S_FIX); toast("%s kept as it is", fixName(job.dev));
  }
}

// Lists (DEVICES, DEV, SUB, FIX, FIXDEV, CONFIRM)
const int DEVICES_ROWS = N_DEVS + 2;   // devices, "Fix", "All off"
const Device &listDev(const Frame &f) { return f.s == S_SUB ? SUBS[f.arg] : DEVS[f.arg]; }
int listLen(const Frame &f) {
  switch (f.s) {
    case S_DEVICES: return DEVICES_ROWS;
    case S_DEV: case S_SUB: return listDev(f).n;
    case S_FIX: return N_DEVS + (st.act >= 0 ? 1 : 0);
    case S_FIXDEV: { FixOpt o[4]; return fixOpts(f.arg, o); }
    case S_CONFIRM: return 3;
    default: return 0;
  }
}
void selectListRow(Frame &f) {
  if (f.s == S_DEVICES) {
    if (f.sel < N_DEVS) push(S_DEV, f.sel);
    else if (f.sel == N_DEVS) push(S_FIX);
    else allOff();
  } else if (f.s == S_FIX) {
    if (f.sel < N_DEVS) push(S_FIXDEV, f.sel);
    else if (st.act >= 0) { startActivity(st.act); toast("Activity codes resent", ""); }
  } else if (f.s == S_FIXDEV) {
    FixOpt o[4]; int n = fixOpts(f.arg, o);
    if (f.sel < n) selectFixOpt(f.arg, o[f.sel]);
  } else if (f.s == S_CONFIRM) {
    selectConfirm(f.sel);
  } else {
    const Cmd &c = listDev(f).cmds[f.sel];
    if (c.eff == E_SUB) push(S_SUB, c.arg);
    else runCmd(c);
  }
  screenDirty = true;
}

// ---------------------------------------------------------------- drawing
//
//   ┌ title (yellow)            ┬ WiFi ●   ┐
//   │                           │ HomeKit ●│
//   │  tiles (2 or 3 columns)   │ TV       │  sidebar: remembered device states
//   │  or list                  │ AMP      │
//   │  or the remote screen     │ ... SW   │
//   └                           ┴ IR n/m   ┘

M5Canvas canvas;   // no parent here: M5Cardputer.Display isn't constructed yet at static-init time
bool paired = false;
String hkStatus = "Starting...";

const int W = 240, H = 135, SB = 46, MW = W - SB;    // status sidebar on the right
const int TITLE_H = 15, ROW_H = 13, VISIBLE = (H - TITLE_H - 2) / ROW_H;   // 9 list rows
const uint16_t C_BG = TFT_BLACK, C_SIDE = 0x10A2, C_SEL = 0x2A7F, C_ON = 0x2EA6, C_OFF = 0x31E7,
               C_HEAD = 0xFEA9, C_DIM = 0x8C71, C_TXT = TFT_WHITE, C_TILE = 0x10E3, C_TILE_SEL = 0x1A71,
               C_TILE_EDGE = 0x6D5F, C_WARN = 0xFCE8;

// Icons are drawn in a 20x20 box centered on (cx, cy), scaled by s/20.
void icon(Icon id, int cx, int cy, int s, uint16_t col) {
  float k = s / 20.0f;
  auto X = [&](float x) { return (int)(cx + x * k); };
  auto Y = [&](float y) { return (int)(cy + y * k); };
  float lw = k * 1.6f < 1 ? 1 : k * 1.6f;
  auto L = [&](float x0, float y0, float x1, float y1) { canvas.drawWideLine(X(x0), Y(y0), X(x1), Y(y1), lw, col); };
  auto R = [&](float r) { return (int)(r * k + 0.5f); };
  switch (id) {
    case I_MUSIC:
      canvas.fillEllipse(X(-6), Y(6), R(3.4), R(2.5), col); canvas.fillEllipse(X(5), Y(4), R(3.4), R(2.5), col);
      L(-3, 6, -3, -8); L(8, 4, 8, -10); L(-3, -8, 8, -10); L(-3, -4, 8, -6); break;
    case I_FILM:
      L(-9, -3, 9, -3); L(9, -3, 9, 9); L(9, 9, -9, 9); L(-9, 9, -9, -3);
      L(-9, -3, -7, -9); L(-7, -9, 9, -9); L(9, -9, 9, -3);
      L(-5, -9, -7, -3); L(0, -9, -2, -3); L(5, -9, 3, -3); break;
    case I_GAME:
      canvas.drawRoundRect(X(-10), Y(-6), R(20), R(12), R(5), col);
      canvas.drawRoundRect(X(-10) + 1, Y(-6) + 1, R(20) - 2, R(12) - 2, R(4), col);
      L(-6, 0, -2, 0); L(-4, -2, -4, 2);
      canvas.fillCircle(X(4), Y(-1), R(1.3), col); canvas.fillCircle(X(7), Y(1.5), R(1.3), col); break;
    case I_DEVICES:
      for (int y = -6; y <= 6; y += 6) { canvas.fillCircle(X(-8), Y(y), R(1.3), col); L(-4, y, 9, y); } break;
    case I_DISC:
      canvas.drawCircle(cx, cy, R(9), col); canvas.drawCircle(cx, cy, R(9) - 1, col); canvas.drawCircle(cx, cy, R(2.5), col); break;
    case I_CABLE:
      L(-9, 7, -8, 2); L(-8, 2, -4, 0); L(-4, 0, -1, 2); L(-1, 2, 0, -2);
      canvas.fillRect(X(-3), Y(-9), R(6), R(7), col); L(-1.5, -12, -1.5, -9); L(1.5, -12, 1.5, -9); break;
    case I_ATV:
      canvas.drawRoundRect(X(-9), Y(-5), R(18), R(10), R(3), col);
      canvas.setFont(&fonts::Font0); canvas.setTextDatum(middle_center); canvas.setTextColor(col);
      canvas.drawString("tv", cx, cy + 1); break;
    case I_RPI: {
      const float p[5][2] = {{-4, -3}, {4, -3}, {0, 2}, {-4, 7}, {4, 7}};
      for (auto &c : p) canvas.drawCircle(X(c[0]), Y(c[1]), R(3), col);
      L(-3, -9, 0, -7); L(0, -7, 3, -9); break;
    }
    case I_BACK: L(8, 0, -8, 0); L(-3, -5, -8, 0); L(-8, 0, -3, 5); break;
    case I_REMOTE:
      canvas.drawRoundRect(X(-5), Y(-10), R(10), R(20), R(3), col); canvas.drawCircle(cx, Y(-4), R(2.2), col);
      for (int i = 0; i < 4; i++) canvas.fillRect(X(i % 2 ? 1 : -2), Y(i < 2 ? 2 : 5), R(1.5) + 1, R(1.5) + 1, col);
      break;
    case I_SWAP: L(-8, -3, 8, -3); L(4, -7, 8, -3); L(8, -3, 4, 1); L(8, 4, -8, 4); L(-4, 0, -8, 4); L(-8, 4, -4, 8); break;
    case I_FIX: {                                    // wrench: handle + open ring, jaw up-right
      float w = lw * 1.8f;
      canvas.drawWideLine(X(-8), Y(8), X(1.5), Y(-1.5), w, col);
      canvas.drawArc(X(4), Y(-4), R(5), R(5) - (int)lw - 1, -10, 235, col);
      break;
    }
    case I_POWER:
      canvas.drawArc(cx, Y(1), R(8), R(8) - (int)lw, -60, 240, col);   // gap at the top
      L(0, -9, 0, 1); break;
  }
}

void drawSidebar() {
  // Status only: Wi-Fi, HomeKit, what each device is assumed to be (green = on), IR sending progress.
  // Inputs aren't shown: they follow from the running activity, named in the title / remote screen.
  const int x = MW, cw = SB - 4;
  canvas.fillRect(x, 0, SB, H, C_SIDE);
  canvas.setFont(&fonts::DejaVu12);
  canvas.setTextDatum(middle_left);
  bool wifi = WiFi.status() == WL_CONNECTED;
  canvas.fillCircle(x + 7, 8, 3, wifi ? TFT_GREEN : TFT_RED);
  canvas.setTextColor(C_TXT); canvas.drawString("WiFi", x + 13, 8);
  canvas.fillCircle(x + 7, 22, 3, paired ? TFT_GREEN : TFT_ORANGE);
  canvas.drawString("HK", x + 13, 22);
  canvas.drawFastHLine(x + 2, 30, cw, C_OFF);

  int y = 41;
  canvas.setFont(&fonts::FreeSans9pt7b);       // bigger than the rest: the device chips are read at a glance
  canvas.setTextDatum(middle_center);
  for (int d = 0; d < N_DEVS; d++) {
    bool on = devRef(d);
    canvas.fillRoundRect(x + 2, y - 7, cw, 15, 2, on ? C_ON : C_OFF);
    canvas.setTextColor(on ? TFT_BLACK : C_DIM);
    canvas.drawString(DEVS[d].chip, x + 2 + cw / 2, y + 1);
    y += 16;
  }
  canvas.setFont(&fonts::DejaVu12);

  if (irBusy() && qTotal > 0) {
    canvas.setTextDatum(middle_left);
    canvas.setTextColor(C_WARN);
    char b[12]; snprintf(b, sizeof(b), "IR %d/%d", qDone, qTotal);
    canvas.drawString(b, x + 2, 119);
    canvas.fillRect(x + 2, 128, cw, 4, C_OFF);
    canvas.fillRect(x + 2, 128, cw * qDone / qTotal, 4, C_WARN);
  } else if (battPct >= 0) {                    // battery in the same slot while IR is idle
    uint16_t col = battPct > 50 ? TFT_GREEN : battPct > 20 ? C_WARN : TFT_RED;
    const int bx = x + 2, by = 121, bw = 15, bh = 9;
    canvas.drawRect(bx, by, bw, bh, C_DIM);
    canvas.fillRect(bx + bw, by + 3, 2, bh - 6, C_DIM);            // terminal nub
    canvas.fillRect(bx + 2, by + 2, (bw - 4) * battPct / 100, bh - 4, battCharging ? TFT_GREEN : col);
    if (battCharging) {                                               // bolt over the cell: charging / on USB
      const int cx = bx + bw / 2;
      canvas.fillTriangle(cx + 2, by - 2, cx - 3, by + 5, cx + 1, by + 4, C_SIDE);   // dark halo, then the bolt
      canvas.fillTriangle(cx - 1, by + 4, cx + 3, by + 3, cx - 2, by + bh + 1, C_SIDE);
      canvas.fillTriangle(cx + 1, by - 1, cx - 2, by + 5, cx + 1, by + 4, C_HEAD);
      canvas.fillTriangle(cx - 1, by + 4, cx + 2, by + 4, cx - 1, by + bh, C_HEAD);
    }
    canvas.setFont(&fonts::Font0);
    canvas.setTextDatum(middle_right);
    canvas.setTextColor(battPct > 20 ? C_TXT : TFT_RED);
    char b[6]; snprintf(b, sizeof(b), "%d%%", battPct);
    canvas.drawString(b, x + SB - 2, by + bh / 2 + 1);
  }
}

void drawTitle(const char *text, const char *right = nullptr) {
  canvas.setFont(&fonts::DejaVu12);
  canvas.setTextDatum(middle_left);
  canvas.setTextColor(C_HEAD);
  canvas.drawString(text, 4, 8);
  if (right) {
    canvas.setFont(&fonts::Font0);
    canvas.setTextDatum(middle_right);
    canvas.setTextColor(TFT_GREEN);
    canvas.drawString(right, MW - 4, 8);
  }
}

int tileCols(int n) { return n > 4 ? 3 : 2; }
void drawTiles(const Tile *t, int n, int sel) {
  const int cols = tileCols(n), tw = cols == 3 ? (MW - 10) / 3 : (MW - 8) / 2, th = 56, x0 = 3, y0 = 17;
  for (int i = 0; i < n; i++) {
    int x = x0 + (i % cols) * (tw + 2), y = y0 + (i / cols) * (th + 3);
    bool s = i == sel;
    canvas.fillRoundRect(x, y, tw, th, 5, s ? C_TILE_SEL : C_TILE);
    if (s) canvas.drawRoundRect(x, y, tw, th, 5, C_TILE_EDGE);
    icon(t[i].icon, x + tw / 2, y + 19, 22, t[i].sub ? TFT_GREEN : C_TXT);
    canvas.setFont(&fonts::DejaVu12);
    canvas.setTextDatum(middle_center);
    canvas.setTextColor(C_TXT);
    canvas.drawString(t[i].label, x + tw / 2, y + 40);
    if (t[i].sub) {
      canvas.setFont(&fonts::Font0);
      canvas.setTextColor(TFT_GREEN);
      canvas.drawString(t[i].sub, x + tw / 2, y + 50);
    }
  }
}

void drawRow(int y, const char *text, bool selected, uint16_t color, const char *right = nullptr, uint16_t rightColor = C_DIM) {
  if (selected) canvas.fillRoundRect(1, y, MW - 7, ROW_H, 3, C_SEL);
  canvas.setFont(&fonts::DejaVu12);
  canvas.setTextDatum(middle_left);
  canvas.setTextColor(selected ? C_TXT : color);
  canvas.drawString(text, 5, y + ROW_H / 2 + 1);
  if (right) {
    canvas.setFont(&fonts::Font0);
    canvas.setTextDatum(middle_right);
    canvas.setTextColor(selected ? C_TXT : rightColor);
    canvas.drawString(right, MW - 10, y + ROW_H / 2 + 1);
  }
}

// Line under the title on the Fix screens (context / question).
bool listSub(const Frame &f, char *b, size_t n, uint16_t &col) {
  col = C_DIM;
  if (f.s == S_FIX) {
    if (st.act >= 0) snprintf(b, n, "%s %s needs:", CATS[ACTS[st.act].cat].name, ACTS[st.act].mode);
    else strlcpy(b, "No activity: all should be off", n);
  } else if (f.s == S_FIXDEV) {
    char t[20]; needText(f.arg, t, sizeof(t)); snprintf(b, n, "Should be %s", t);
  } else if (f.s == S_CONFIRM) {
    if (irBusy()) { if (job.tries > 1) snprintf(b, n, "Sending (try %d)...", job.tries); else strlcpy(b, "Sending...", n); }
    else { fixQuestion(b, n); col = C_HEAD; }
  } else return false;
  return true;
}

void drawList(Frame &f) {
  int n = listLen(f);
  if (f.sel >= n) f.sel = n ? n - 1 : 0;
  char sub[40]; uint16_t subCol;
  bool hasSub = listSub(f, sub, sizeof(sub), subCol);
  const int y0 = TITLE_H + 2 + (hasSub ? 12 : 0), vis = (H - y0 - 1) / ROW_H;
  if (hasSub) {
    canvas.setFont(&fonts::DejaVu12); canvas.setTextDatum(middle_left); canvas.setTextColor(subCol);
    canvas.drawString(sub, 5, TITLE_H + 6);
  }
  if (f.sel < f.top) f.top = f.sel;
  if (f.sel >= f.top + vis) f.top = f.sel - vis + 1;
  for (int i = f.top; i < n && i < f.top + vis; i++) {
    int y = y0 + (i - f.top) * ROW_H;
    bool s = i == f.sel;
    if (f.s == S_DEVICES) {
      if (i < N_DEVS) { bool on = devRef(i); drawRow(y, DEVS[i].name, s, C_TXT, on ? "ON  >" : "off  >", on ? TFT_GREEN : C_DIM); }
      else if (i == N_DEVS) drawRow(y, "Fix", s, C_WARN, ">");
      else drawRow(y, "All off", s, C_TXT);
    } else if (f.s == S_FIX) {
      if (i < N_DEVS) { char t[20]; needText(i, t, sizeof(t)); drawRow(y, DEVS[i].name, s, C_TXT, t, needOn(i) ? TFT_GREEN : C_DIM); }
      else drawRow(y, "Resend activity", s, C_WARN, "all codes");
    } else if (f.s == S_FIXDEV) {
      FixOpt o[4]; fixOpts(f.arg, o);
      drawRow(y, fixOptLabel(f.arg, o[i]), s, C_TXT);
    } else if (f.s == S_CONFIRM) {
      static const char *const rows[] = {"Yes, it's fixed", "No, send again", "Give up"};
      drawRow(y, rows[i], s, C_TXT);
    } else {
      const Cmd &c = listDev(f).cmds[i];
      drawRow(y, c.label, s, C_TXT, c.eff == E_SUB ? ">" : nullptr);
    }
  }
  if (n > vis) {                                      // scrollbar
    int hh = H - y0 - 2;
    int h = hh * vis / n, y = y0 + (hh - h) * f.top / (n - vis);
    canvas.fillRect(MW - 4, y0, 2, hh, C_OFF);
    canvas.fillRect(MW - 4, y, 2, h, C_DIM);
  }
}

void drawRemote() {
  const Activity &a = ACTS[st.act];
  icon(CATS[a.cat].icon, 26, 46, 34, TFT_GREEN);
  icon(a.icon, 26, 92, 24, C_TXT);
  canvas.setTextDatum(middle_left);
  canvas.setFont(&fonts::DejaVu18);
  canvas.setTextColor(C_TXT);
  canvas.drawString(CATS[a.cat].name, 52, 40);
  canvas.setFont(&fonts::DejaVu12);
  canvas.setTextColor(TFT_GREEN);
  canvas.drawString(a.mode, 52, 58);
  canvas.setFont(&fonts::Font0);
  canvas.setTextColor(C_DIM);
  const char *dev = a.nav == NAV_DVD ? "Blu-ray" : a.nav == NAV_ATV ? "Apple TV" : a.nav == NAV_TV ? "TV" : "-";
  char l1[40]; snprintf(l1, sizeof(l1), "arrows ok back > %s", dev);
  canvas.drawString(l1, 52, 84);
  canvas.drawString("+ - mute > amp", 52, 97);
  canvas.drawString("space > menu", 52, 110);
}

void drawScreen() {
  // An activity stopped elsewhere (HomeKit) while its screen was open: go home.
  for (int i = 0; i <= depth; i++) if (stk[i].s == S_ACT && st.act < 0) { resetHome(); break; }
  canvas.fillSprite(C_BG);
  Frame &f = cur();
  char title[40];
  switch (f.s) {
    case S_HOME:    strcpy(title, "Accueil"); break;
    case S_CAT:     strcpy(title, CATS[f.arg].name); break;
    case S_ACT:     snprintf(title, sizeof(title), "%s - %s", CATS[ACTS[st.act].cat].name, ACTS[st.act].mode); break;
    case S_DEVICES: strcpy(title, "Appareils"); break;
    case S_DEV:     strlcpy(title, DEVS[f.arg].name, sizeof(title)); break;
    case S_SUB:     strlcpy(title, SUBS[f.arg].name, sizeof(title)); break;
    case S_FIX:     strcpy(title, "Fix"); break;
    case S_FIXDEV:  snprintf(title, sizeof(title), "Fix - %s", fixName(f.arg)); break;
    case S_CONFIRM: snprintf(title, sizeof(title), "Fix - %s", fixName(job.dev)); break;
  }
  if (f.s == S_ACT && remoteMode) { drawTitle(title); drawRemote(); }
  else {
    char run[24] = "";
    if (f.s == S_HOME && st.act >= 0) snprintf(run, sizeof(run), "> %s", ACTS[st.act].name);
    drawTitle(title, f.s == S_HOME && st.act >= 0 ? run : nullptr);
    Tile t[MAX_TILES];
    int n = buildTiles(f, t);
    if (n) { if (f.sel >= n) f.sel = n - 1; drawTiles(t, n, f.sel); }
    else drawList(f);
  }
  if (toastUntil) {                                   // replaces the title for 2.5 s
    canvas.fillRect(0, 0, MW, TITLE_H, 0x01E4);
    canvas.setFont(&fonts::DejaVu12); canvas.setTextDatum(middle_left); canvas.setTextColor(TFT_GREEN);
    canvas.drawString(toastMsg, 4, 8);
  }
  drawSidebar();
  canvas.pushSprite(&M5Cardputer.Display, 0, 0);
}

void statusUpdate(HS_STATUS status) {
  if (status == HS_PAIRED) paired = true;
  else if (status == HS_PAIRING_NEEDED) paired = false;
  hkStatus = homeSpan.statusString(status);
  Serial.printf("[hk] %s\n", hkStatus.c_str());
  screenDirty = true;
}

// ---------------------------------------------------------------- keyboard
//
// Menu mode: ; . , / move, Enter select, ` or Del back, Space → remote mode (when an activity runs).
// Remote mode: arrows / Enter (OK) / ` and Del (Back) / p (play) / i (info) / h (home, menu) → the activity's
//   device; Space → menu mode. Everywhere: = - m → amp volume / mute, f → Fix.

void handleKey(char k) {
  Serial.printf("[key] 0x%02X screen=%d remote=%d act=%d\n", k, cur().s, remoteMode, st.act);
  switch (k) {
    case '=': case '+': enqueue(AMP_VOL_UP, "Vol +"); return;
    case '-': enqueue(AMP_VOL_DOWN, "Vol -"); return;
    case 'm': enqueue(AMP_MUTE, "Mute"); return;
    case 'f': remoteMode = false; if (cur().s != S_FIX) push(S_FIX); screenDirty = true; return;
  }

  if (remoteMode) {
    switch (k) {
      case ' ':  remoteMode = false; break;
      case ';':  navKey(K_UP); break;
      case '.':  navKey(K_DOWN); break;
      case ',':  navKey(K_LEFT); break;
      case '/':  navKey(K_RIGHT); break;
      case '\n': navKey(K_OK); break;
      case '`': case '\b': navKey(K_BACK); break;
      case 'p':  navKey(K_PLAY); break;
      case 'i':  navKey(K_INFO); break;
      case 'h':  navKey(K_MENU); break;
    }
    saveState();
    screenDirty = true;
    return;
  }

  Frame &f = cur();
  if (k == ' ') { if (st.act >= 0) openActivity(); return; }
  if (k == '`' || k == '\b') { back(); return; }

  Tile t[MAX_TILES];
  int n = buildTiles(f, t);
  if (n) {                                            // 2- or 3-column tile grid, wraps around
    int cols = tileCols(n), c = f.sel % cols, r = f.sel / cols, rows = (n + cols - 1) / cols;
    switch (k) {
      case ',': f.sel = r * cols + (c + cols - 1) % cols; break;
      case '/': f.sel = r * cols + (c + 1) % cols; break;
      case ';': f.sel = ((r + rows - 1) % rows) * cols + c; break;
      case '.': f.sel = ((r + 1) % rows) * cols + c; break;
      case '\n': runTile(t[f.sel]); break;
    }
    if (f.sel >= n) f.sel = n - 1;
  } else {                                            // list, wraps around
    int len = listLen(f);
    switch (k) {
      case ';': f.sel = (f.sel + len - 1) % len; break;
      case '.': f.sel = (f.sel + 1) % len; break;
      case ',': back(); break;
      case '\n': case '/': selectListRow(f); break;
    }
  }
  saveState();
  screenDirty = true;
}

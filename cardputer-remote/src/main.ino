/*
  Cardputer Remote — M5Stack Cardputer ADV as a Harmony-style IR remote + native Apple HomeKit accessory.

  Living-room setup (see docs/prd/README.md):
    TV (Philips) is fixed on HDMI 2 = output of the HDMI switch (AVIDGRAM 4x1).
    Video source = HDMI switch input; audio source = Harman Kardon AVR-145 input.
      HDMI 1 free cable    | AVR Video 2 (analog)
      HDMI 2 LG BD player  | AVR DVD     (optical 1)
      HDMI 3 Apple TV      | AVR Video 3 (optical 2)
      HDMI 4 Raspberry Pi  | AVR Video 1 (analog)

  Activities = Musique / Film / Jeu x source. Each declares which devices must be on (TV, HDMI switch + input,
  amp input, Blu-ray, Apple TV). Starting one powers on what's needed, sets inputs, then powers off the rest.
  Toggle-only devices (TV, BD player, HDMI switch) only get a code when the remembered state differs;
  discrete codes (amp on/off + inputs, switch inputs, Apple TV on/off) are always re-sent: self-healing.

  HomeKit: one Television accessory "Salon". Its inputs ARE the 7 activities (Home tile / Control Center / Siri
  pick an activity), turning it off = All off. Remote widget keys go to the activity's source device,
  volume always goes to the amp. One extra Switch per activity for Siri ("allume Regarder DVD").

  Keys: see drawScreen() / README.md. IR codes: src/codes.h. Wi-Fi + pairing code: src/secrets.h.
*/

#include <M5Cardputer.h>
#include <Preferences.h>
#include "HomeSpan.h"
#include "secrets.h"
#include "codes.h"

#define TV_NAME   "Salon"   // HomeKit tile = the living room, not just the TV (Musique leaves the TV off)
#define IR_PIN    44      // Cardputer ADV IR LED (also UART0 RX → build with USB CDC on boot)

// Delays after a step (ms). Tune once on the real devices.
#define T_GAP     150     // between two IR frames
#define T_TV_ON   1500    // TV power-on before next command
#define T_AMP_ON  3000    // AVR-145 needs a moment after power-on before it accepts a source
#define T_DVD_ON  500
#define T_SW_ON   1000    // HDMI switch power-on before it takes an input (guess — tune)

// ============================== ACTIVITIES ==============================

enum Nav : uint8_t { NAV_NONE, NAV_TV, NAV_DVD, NAV_ATV };
enum Key : uint8_t { K_UP, K_DOWN, K_LEFT, K_RIGHT, K_OK, K_BACK, K_PLAY, K_INFO, K_MENU };   // routed remote keys
enum Icon : uint8_t { I_MUSIC, I_FILM, I_GAME, I_DEVICES, I_DISC, I_CABLE, I_ATV, I_RPI, I_BACK, I_REMOTE, I_SWAP, I_POWER, I_FIX };

struct ActCat { const char *name; Icon icon; };
const ActCat CATS[] = {{"Musique", I_MUSIC}, {"Film", I_FILM}, {"Jeu", I_GAME}};
const int N_CATS = 3;

struct Activity {
  const char *name;     // HomeKit name (UTF-8). Avoid "Apple TV": Siri would confuse it with the real one.
  uint8_t cat;          // CATS index
  const char *mode;     // screen label of the source (ASCII — the screen fonts have no accents)
  Icon icon;
  bool tv, sw;          // TV / HDMI switch needed (picture)
  uint8_t hdmiIn;       // HDMI switch input, 0-based (if sw)
  const IRCode *ampIn;  // AVR source
  bool dvd, atv;        // source devices that must be on
  Nav nav;              // where arrows/OK/back/play go
};

// Musique = sound only (amp, no TV). Apple TV audio reaches the amp by optical (Video 3), so no switch needed.
const Activity ACTS[] = {
  {"Musique Apple",    0, "Apple TV",     I_ATV,   false, false, 0, &AMP_VIDEO3, false, true,  NAV_ATV},
  {"Musique Câbles",   0, "Cables",       I_CABLE, false, false, 0, &AMP_VIDEO2, false, false, NAV_NONE},
  {"Film DVD",         1, "DVD",          I_DISC,  true,  true,  1, &AMP_DVD,    true,  false, NAV_DVD},
  {"Film Câbles",      1, "Cables",       I_CABLE, true,  true,  0, &AMP_VIDEO2, false, false, NAV_TV},
  {"Film Apple",       1, "Apple TV",     I_ATV,   true,  true,  2, &AMP_VIDEO3, false, true,  NAV_ATV},
  {"Jeu Raspberry Pi", 2, "Raspberry Pi", I_RPI,   true,  true,  3, &AMP_VIDEO1, false, false, NAV_TV},
  {"Jeu Câbles",       2, "Cables",       I_CABLE, true,  true,  0, &AMP_VIDEO2, false, false, NAV_TV},
};
const int N_ACTS = sizeof(ACTS) / sizeof(ACTS[0]);
const int DEFAULT_ACT = 2;   // Film DVD: used when HomeKit turns the TV tile on without choosing an input

// Assumed device state (IR is one-way). Persisted so a reboot doesn't desync the toggle-only devices.
struct State {
  uint8_t version = 4;     // bump when State changes or saved indexes must reset (4: 7 activities)
  bool tv = false, amp = false, dvd = false, atv = false, hdmi = false;
  int8_t act = -1;          // current activity, -1 = all off
  int8_t lastAct = DEFAULT_ACT;   // used when HomeKit turns the TV tile on without choosing an input
  uint8_t unused = 0;       // was the HDMI code-set index; kept so the saved layout stays valid
  bool dvdPlaying = false;
} st;

Preferences prefs;
State saved;
void saveState() {                       // only write flash when something changed (arrows/volume don't)
  if (memcmp(&saved, &st, sizeof(st)) == 0) return;
  prefs.putBytes("st", &st, sizeof(st));
  saved = st;
}
void loadState() {
  State s;
  if (prefs.getBytes("st", &s, sizeof(s)) == sizeof(s) && s.version == st.version) st = s;
  if (st.act >= N_ACTS) st.act = -1;
  if (st.lastAct < 0 || st.lastAct >= N_ACTS) st.lastAct = DEFAULT_ACT;
  saved = st;
}

bool screenDirty = true;
bool hkDirty = false;     // HomeKit characteristics need to be re-synced from `st`
String lastSent = "-";

// ============================== IR TRANSMIT (HomeSpan RMT) ==============================

RFControl *rf;

inline void mark(uint32_t us) { rf->phase(us, 1); }
inline void space(uint32_t us) {             // RMT items hold 15-bit durations: split long gaps
  while (us > 30000) { rf->phase(30000, 0); us -= 30000; }
  if (us) rf->phase(us, 0);
}

// LSB-first pulse-distance encoding (NEC, Samsung). Returns the duration in µs.
uint32_t pulseDistance(uint32_t data, int nbits, uint16_t bitMark, uint16_t oneSpace, uint16_t zeroSpace) {
  uint32_t t = 0;
  for (int i = 0; i < nbits; i++) {
    uint16_t s = ((data >> i) & 1) ? oneSpace : zeroSpace;
    mark(bitMark);
    space(s);
    t += bitMark + s;
  }
  return t;
}

// Like Flipper, follow each NEC/Samsung frame with repeat codes (a real short key press sends one).
// Some devices ignore a lone frame for some keys (e.g. HK amp volume).
#define IR_REPEATS 1

bool sendIR(const IRCode &c) {
  if (c.p == P_NONE) return false;
  rf->clear();
  uint8_t cycles = 1;

  switch (c.p) {
    case P_NEC:
    case P_NECEXT: {
      rf->enableCarrier(38000, 0.33);
      uint32_t d;
      if (c.p == P_NEC)
        d = (uint32_t)c.a0 | ((uint32_t)(uint8_t)~c.a0 << 8) | ((uint32_t)c.c0 << 16) | ((uint32_t)(uint8_t)~c.c0 << 24);
      else
        d = (uint32_t)c.a0 | ((uint32_t)c.a1 << 8) | ((uint32_t)c.c0 << 16) | ((uint32_t)c.c1 << 24);
      mark(9000); space(4500);
      uint32_t t = 9000 + 4500 + pulseDistance(d, 32, 560, 1690, 560) + 560;
      mark(560);
      for (int r = 0; r < IR_REPEATS; r++) {      // NEC repeat code, one every 110 ms
        space(110000 - t);
        mark(9000); space(2250); mark(560);
        t = 9000 + 2250 + 560;
      }
      space(110000 - t);
    } break;

    case P_SAMSUNG32: {
      rf->enableCarrier(38000, 0.33);
      uint32_t d = (uint32_t)c.a0 | ((uint32_t)c.a0 << 8) | ((uint32_t)c.c0 << 16) | ((uint32_t)(uint8_t)~c.c0 << 24);
      mark(4500); space(4500);
      pulseDistance(d, 32, 550, 1650, 550);
      mark(550);
      for (int r = 0; r < IR_REPEATS; r++) {      // Samsung32 repeat (Flipper): header + "1" bit + stop
        space(r == 0 ? 46000 : 97000);
        mark(4500); space(4500); mark(550); space(1650); mark(550);
      }
      space(145000);
    } break;

    case P_SIRC:
    case P_SIRC15:
    case P_SIRC20: {
      rf->enableCarrier(40000, 0.33);
      int abits = (c.p == P_SIRC) ? 5 : (c.p == P_SIRC15) ? 8 : 13;
      uint32_t addr = ((uint32_t)c.a0 | ((uint32_t)c.a1 << 8)) & ((1u << abits) - 1);
      uint32_t d = (c.c0 & 0x7F) | (addr << 7);
      int n = 7 + abits;
      uint32_t t = 3000;
      mark(2400); space(600);
      for (int i = 0; i < n; i++) {
        bool b = (d >> i) & 1;
        mark(b ? 1200 : 600); space(600);
        t += b ? 1800 : 1200;
      }
      space(45000 - t);   // Sony frames repeat every 45 ms
      cycles = 3;         // Sony devices expect >= 3 frames
    } break;

    case P_RC5:
    case P_RC5X: {
      rf->enableCarrier(36000, 0.33);
      static bool toggle = false;
      toggle = !toggle;
      // 2nd start bit = inverted command bit 6. Flipper stores RC5X commands without the +64 offset,
      // so RC5X always has bit 6 set → s2 = 0 (otherwise RC5X "Up" 0x10 would equal RC5 "Vol+" 0x10).
      bool s2 = (c.p == P_RC5);
      uint16_t frame = (1 << 13) | (s2 << 12) | (toggle << 11) | ((c.a0 & 0x1F) << 6) | (c.c0 & 0x3F);
      bool started = false;
      for (int i = 13; i >= 0; i--) {
        bool b = (frame >> i) & 1;   // Manchester: 1 = off->on, 0 = on->off
        if (b) { if (started) space(889); mark(889); }
        else   { mark(889); space(889); }
        started = true;
      }
      space(100000);
    } break;

    default: return false;
  }

  rf->start(cycles, 1);   // 1 tick = 1 µs
  return true;
}

// ---------- non-blocking step queue: HomeSpan keeps polling while a macro runs ----------

struct Step { IRCode code; uint16_t waitMs; char label[28]; };   // label copied: callers may pass temporaries
const int QN = 32;
Step q[QN];
int qHead = 0, qLen = 0;
uint32_t nextTxAt = 0;
int qTotal = 0, qDone = 0;          // progress of the current batch, for the "sending" indicator
bool irBusy() { return qLen > 0 || (int32_t)(millis() - nextTxAt) < 0; }

void enqueue(const IRCode &c, const char *label, uint16_t waitMs = T_GAP) {
  if (c.p == P_NONE) { lastSent = String(label) + " (no code)"; screenDirty = true; return; }
  if (qLen == QN) { lastSent = "queue full!"; screenDirty = true; return; }
  Step &s = q[(qHead + qLen) % QN];
  s.code = c; s.waitMs = waitMs;
  strlcpy(s.label, label, sizeof(s.label));
  if (!irBusy()) qTotal = qDone = 0;   // new batch
  qLen++; qTotal++;
  screenDirty = true;
}

void runQueue() {
  if (qLen == 0 || (int32_t)(millis() - nextTxAt) < 0) return;
  Step s = q[qHead];
  qHead = (qHead + 1) % QN;
  qLen--; qDone++;
  bool ok = sendIR(s.code);
  Serial.printf("[ir] %s p=%d %02X %02X %02X %02X %s\n", s.label, s.code.p, s.code.a0, s.code.a1, s.code.c0, s.code.c1, ok ? "sent" : "FAILED");
  lastSent = s.label;
  nextTxAt = millis() + s.waitMs;
  screenDirty = true;
}

// ============================== ACTIVITY ENGINE ==============================

void startActivity(int i) {
  if (i < 0 || i >= N_ACTS) return;
  const Activity &a = ACTS[i];

  // 1) power on what's needed
  if (a.tv && !st.tv)   { enqueue(TV_POWER, "TV on", T_TV_ON); st.tv = true; }
  enqueue(AMP_ON, "Amp on", st.amp ? T_GAP : T_AMP_ON); st.amp = true;           // discrete: always sent
  if (a.sw && !st.hdmi) { enqueue(HDMI_POWER, "Switch on", T_SW_ON); st.hdmi = true; }
  if (a.dvd && !st.dvd) { enqueue(DVD_POWER, "BD on", T_DVD_ON); st.dvd = true; }
  if (a.atv)            { enqueue(ATV_ON, "Apple TV on"); st.atv = true; }        // discrete: always sent
  // 2) inputs (discrete: always re-sent)
  enqueue(*a.ampIn, "Amp input");
  if (a.sw) enqueue(HDMI_IN[a.hdmiIn], "Switch input");
  // 3) power off what isn't needed
  if (!a.tv && st.tv)    { enqueue(TV_POWER, "TV off"); st.tv = false; }
  if (!a.sw && st.hdmi)  { enqueue(HDMI_POWER, "Switch off"); st.hdmi = false; }
  if (!a.dvd && st.dvd)  { enqueue(DVD_POWER, "BD off"); st.dvd = false; }
  if (!a.atv)            { enqueue(ATV_OFF, "Apple TV off"); st.atv = false; }

  st.act = i;
  st.lastAct = i;
  st.dvdPlaying = false;
  saveState();
  hkDirty = screenDirty = true;
}

void allOff() {
  if (st.tv)   enqueue(TV_POWER, "TV off");
  if (st.dvd)  enqueue(DVD_POWER, "BD off");
  if (st.hdmi) enqueue(HDMI_POWER, "Switch off");
  enqueue(AMP_OFF, "Amp off");   // discrete: always sent
  enqueue(ATV_OFF, "Apple TV off");
  st.tv = st.amp = st.dvd = st.atv = st.hdmi = false;
  st.act = -1;
  saveState();
  hkDirty = screenDirty = true;
}

// ---------- routed keys ----------

const char *KEY_NAME[] = {"Up", "Down", "Left", "Right", "OK", "Back", "Play/Pause", "Info", "Menu"};
const IRCode NONE = NO_CODE;
const IRCode *NAV_CODES[4][9] = {
  {&NONE,   &NONE,     &NONE,     &NONE,      &NONE,   &NONE,     &NONE,     &NONE,     &NONE},
  {&TV_UP,  &TV_DOWN,  &TV_LEFT,  &TV_RIGHT,  &TV_OK,  &TV_BACK,  &NONE,     &TV_INFO,  &TV_MENU},
  {&DVD_UP, &DVD_DOWN, &DVD_LEFT, &DVD_RIGHT, &DVD_OK, &DVD_BACK, &NONE,     &DVD_INFO, &DVD_MENU},
  {&ATV_UP, &ATV_DOWN, &ATV_LEFT, &ATV_RIGHT, &ATV_OK, &ATV_BACK, &ATV_PLAY, &NONE,     &ATV_HOME},
};

void navKey(Key k) {
  Nav n = st.act >= 0 ? ACTS[st.act].nav : NAV_NONE;
  if (n == NAV_DVD && k == K_PLAY) {       // LG has separate Play / Pause: alternate between them
    st.dvdPlaying = !st.dvdPlaying;
    enqueue(st.dvdPlaying ? DVD_PLAY : DVD_PAUSE, st.dvdPlaying ? "BD play" : "BD pause");
    return;
  }
  enqueue(*NAV_CODES[n][k], KEY_NAME[k]);
}
// ============================== HOMEKIT SERVICES ==============================

struct TVService : Service::Television {
  SpanCharacteristic *active, *activeID, *remoteKey;

  TVService() : Service::Television() {
    active    = new Characteristic::Active(st.act >= 0);
    new Characteristic::ConfiguredName(TV_NAME);
    activeID  = new Characteristic::ActiveIdentifier((st.act >= 0 ? st.act : st.lastAct) + 1);
    remoteKey = new Characteristic::RemoteKey();
  }

  boolean update() override {
    if (activeID->updated()) {
      startActivity(activeID->getNewVal() - 1);      // picking an input = starting that activity
    } else if (active->updated()) {
      if (active->getNewVal()) startActivity(st.lastAct);
      else                     allOff();
    }

    if (remoteKey->updated()) {
      switch (remoteKey->getNewVal()) {
        case 4:  navKey(K_UP); break;
        case 5:  navKey(K_DOWN); break;
        case 6:  navKey(K_LEFT); break;
        case 7:  navKey(K_RIGHT); break;
        case 8:  navKey(K_OK); break;
        case 9:  navKey(K_BACK); break;
        case 11: navKey(K_PLAY); break;
        case 15: navKey(K_MENU); break;   // "Info" button: Apple TV home / disc menu / TV menu
      }
    }
    return true;
  }
};

struct AmpSpeaker : Service::TelevisionSpeaker {   // iPhone volume buttons in Control Center Remote → amp
  SpanCharacteristic *volSel;   // no Mute: not part of HomeSpan's TelevisionSpeaker (Home showed "No response")

  AmpSpeaker() : Service::TelevisionSpeaker() {
    new Characteristic::VolumeControlType(3);      // relative (up/down)
    volSel = new Characteristic::VolumeSelector();
  }

  boolean update() override {
    if (volSel->updated()) enqueue(volSel->getNewVal() == 0 ? AMP_VOL_UP : AMP_VOL_DOWN, volSel->getNewVal() == 0 ? "Vol +" : "Vol -");
    return true;
  }
};

struct ActivitySwitch : Service::Switch {          // Siri: "allume Film DVD"
  int idx;
  SpanCharacteristic *on;

  ActivitySwitch(int i) : Service::Switch(), idx(i) {
    on = new Characteristic::On(st.act == i);
    new Characteristic::ConfiguredName(ACTS[i].name);
  }

  boolean update() override {
    if (on->getNewVal()) startActivity(idx);
    else if (st.act == idx) allOff();
    return true;
  }
};

TVService *tv = nullptr;
ActivitySwitch *actSwitch[N_ACTS];

// Push `st` to HomeKit. Called from loop(), never from inside an update().
void syncHomeKit() {
  if (!tv) return;
  bool on = st.act >= 0;
  if ((bool)tv->active->getVal() != on) tv->active->setVal(on);
  int id = (on ? st.act : st.lastAct) + 1;
  if (tv->activeID->getVal() != id) tv->activeID->setVal(id);
  for (int i = 0; i < N_ACTS; i++)
    if ((bool)actSwitch[i]->on->getVal() != (st.act == i)) actSwitch[i]->on->setVal(st.act == i);
}

// ============================== UI (screen + keyboard) ==============================

#include "ui.h"
#include "web.h"

// ============================== SETUP / LOOP ==============================

void setup() {
  Serial.begin(115200);
  Serial.setTxTimeoutMs(0);   // never block on logging when the USB host isn't reading (it froze the UI)
  delay(1500);
  Serial.println("[boot] setup start");
  auto cfg = M5.config();
  M5Cardputer.begin(cfg, true);
  Serial.printf("[boot] M5 ok, board=%d\n", (int)M5.getBoard());
  // Landscape, same way up as the keyboard. On the ADV, rotation 1 came out 90° clockwise (135 px wide).
  M5Cardputer.Display.setRotation(0);
  Serial.printf("[boot] display %dx%d\n", M5Cardputer.Display.width(), M5Cardputer.Display.height());
  M5Cardputer.Display.fillScreen(TFT_BLACK);
  M5Cardputer.Display.drawString("Booting...", 0, 0);

  prefs.begin("remote", false);
  loadState();
  Serial.println("[boot] prefs ok");

  rf = new RFControl(IR_PIN);
  Serial.println("[boot] RFControl ok");

  if (strcmp(PAIRING_CODE, "YourCode") != 0)         // placeholder → set the code from the serial CLI ('S <code>')
    homeSpan.setPairingCode(PAIRING_CODE);
  if (strcmp(WIFI_SSID, "YourWiFi") != 0)            // placeholder → set Wi-Fi from the serial CLI ('W')
    homeSpan.setWifiCredentials(WIFI_SSID, WIFI_PASS);
  homeSpan.setStatusCallback(statusUpdate);
  homeSpan.setConnectionCallback([](int) {   // Wi-Fi modem sleep made it slow / "No response" in Home
    WiFi.setSleep(false);
    Serial.println("[hk] Wi-Fi up, power save off");
    webStart();                              // phone web remote on :8080 (HomeSpan has already started mDNS)
  });
  homeSpan.setHostNameSuffix("");            // → CardputerIR.local instead of CardputerIR-<MAC>.local
  webSetup();
  homeSpan.begin(Category::Television, "Cardputer Remote", "CardputerIR");

  // Single (non-bridged) accessory: Television services are unreliable behind a bridge since iOS 17.
  new SpanAccessory();
    new Service::AccessoryInformation();
      new Characteristic::Identify();
      new Characteristic::Name("Cardputer Remote");
      new Characteristic::Manufacturer("M5Stack");
      new Characteristic::Model("Cardputer ADV");

    tv = new TVService();
    tv->addLink(new AmpSpeaker());

    for (int i = 0; i < N_ACTS; i++) {               // TV inputs = activities
      SpanService *in = new Service::InputSource();
        // Read-only name: otherwise the Home pairing flow replaces it with "Source d'entrée" placeholders.
        (new Characteristic::ConfiguredName(ACTS[i].name))->removePerms(PW);
        new Characteristic::Identifier(i + 1);
        new Characteristic::IsConfigured(1);
        new Characteristic::CurrentVisibilityState(0);
        new Characteristic::TargetVisibilityState(0);
      tv->addLink(in);
    }

    for (int i = 0; i < N_ACTS; i++) actSwitch[i] = new ActivitySwitch(i);

  canvas.setColorDepth(16);
  canvas.createSprite(W, H);     // off-screen buffer (~64 KB) → flicker-free redraws
  drawScreen();
}

void loop() {
  uint32_t loopStart = millis();
  int doneBefore = qDone;
  homeSpan.poll();
  webLoop();
  M5Cardputer.update();

  if (M5Cardputer.Keyboard.isChange() && M5Cardputer.Keyboard.isPressed()) {
    Keyboard_Class::KeysState ks = M5Cardputer.Keyboard.keysState();
    for (auto k : ks.word) handleKey(k);
    if (ks.enter) handleKey('\n');
    if (ks.del)   handleKey('\b');
  }

  static uint32_t lastWifiCheck = 0;           // redraw when Wi-Fi comes up / drops
  static bool lastWifi = false;
  if (millis() - lastWifiCheck > 1000) {
    lastWifiCheck = millis();
    bool w = WiFi.status() == WL_CONNECTED;
    if (w != lastWifi) { lastWifi = w; screenDirty = true; }
  }

  static bool wasBusy = false;                 // redraw when the last step's wait ends (sending indicator)
  runQueue();
  if (wasBusy != irBusy()) { wasBusy = !wasBusy; screenDirty = true; }
  if (hkDirty) { hkDirty = false; syncHomeKit(); }
  uiTick();
  if (screenDirty) { screenDirty = false; webSeq++; drawScreen(); }
  webLoopTime(millis() - loopStart, qDone != doneBefore);
}

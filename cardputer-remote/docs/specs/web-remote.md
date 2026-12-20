# Spec — Phone web remote (V2)

Product intent and acceptance criteria (AC1–AC9): [PRD — Phone web remote](../prd/web-remote.md).
This spec says how. Read [architecture.md](./architecture.md) first. Code: `src/web.h`, `web/index.html`, `web/mock/`.

Status (2026-12-05): built and used from the iPhone home screen. Access token deferred. Test plan not fully run.

## Summary

The Cardputer serves a small web app on **port 8080** of the home Wi-Fi. The iPhone opens it from a home-screen
icon. The page calls a JSON API, and the API calls the **same engine functions** the keyboard and HomeKit already use
(`startActivity`, `allOff`, `navKey`, `enqueue`, `runCmd`, the Fix flow's `selectFixOpt` / `selectConfirm`, plus a
new `setPower`). The single-threaded model is unchanged, so the keyboard, the screen, HomeKit and the page stay in sync.

```
Keyboard ──────┐
HomeKit :80 ───┼─► engine (startActivity / allOff / navKey / runCmd / setPower / Fix flow)
Web :8080 ─────┘        │                    └─► IR step queue ─► GPIO 44
                        └─► st (assumed state) ─► hkDirty → syncHomeKit(), screenDirty → drawScreen()
```

## Decisions

### Web page on the device, not a native app
- Nothing to install or sign. "Add to Home Screen" opens it full screen.
- A native app or an Apple Shortcut could use the same API later without any firmware change.

### Synchronous `WebServer` (arduino-esp32 core), polled from `loop()`
- `web.handleClient()` is called in `loop()` right after `homeSpan.poll()`. Handlers run on the loop thread, so
  `st`, the queue and `setVal()` are never touched from two threads (CLAUDE.md rule: no `autoPoll()` without
  locking). **No async server** (ESPAsyncWebServer runs handlers on the lwIP task).
- The core's `WebServer` sends `Connection: close` (no keep-alive) and serves one connection at a time. Once bytes
  arrive it parses and answers with blocking I/O, bounded by `HTTP_MAX_SEND_WAIT` = 5 s. Those defines aren't
  guarded by `#ifndef`, so they can't be lowered from build flags. Keep responses small, measure the worst loop
  time (`loopMaxMs`, see "Diagnostics") and check it against AC6.

### `PhoneWebServer`: never wait on an idle socket (required)
- **Problem (2026-11-22).** Safari opens spare connections in advance and sends nothing on them. The stock
  `WebServer`, once it accepts a connection, waits up to 5 s for its request. A real request queued behind idle
  sockets stalled 5 s per socket, or for good once the listen backlog filled ("the second activity tap spins forever").
- **Fix.** `class PhoneWebServer : public WebServer` overrides `handleClient()`: it accepts every waiting
  connection without blocking, parks the idle ones (at most 4, closed after 10 s; the oldest is dropped when
  full), and hands the base class only a connection that already has request bytes. One request per `loop()` pass.
- Measured with 5 idle sockets held open: 0.02–0.04 s per request, `loopMaxMs` 34.
- Keep this subclass. The page also puts a timeout on every request (8 s for a tap, 4 s for a poll), so a lost
  response can't leave a spinner stuck.
- **Port 8080**: HomeSpan's HAP server already uses port 80 (`DEFAULT_TCP_PORT`).
- **Polling, not WebSocket/SSE.** The page polls `/api/state` once a second while it's visible. Each poll is one
  short-lived socket. That's simpler and easier on sockets than holding a stream open. (This core's `WebServer`
  can do SSE, which is an option if polling turns out to be too slow.)

### Hostname and mDNS
- `homeSpan.setHostNameSuffix("")` before `begin()` → host **`CardputerIR.local`** (by default a MAC-derived
  suffix is appended). The page URL is `http://CardputerIR.local:8080/`.
- HomeSpan calls `configureNetwork()` (which runs `MDNS.begin`) **before** the connection callback, so the existing
  callback can add `MDNS.addService("http", "tcp", 8080)` and `web.begin()`. The callback runs on every
  reconnect, so guard those two calls with a `static bool webStarted`.

### Commands are table-driven
- `/api/config` is generated from `ACTS`, `CATS`, `DEVS` and `SUBS`. The page renders whatever the
  firmware lists (AC2), and a command added to `src/ui.h` shows up on the page with no page change.
- Indexes change when the tables change, so the config carries a **`rev`**: an FNV-1a hash of the config JSON,
  computed once at boot (`webSetup()`). Command requests that use indexes include `rev`. On a mismatch the API answers
  409 and the page reloads its config. A web clip cached from an older firmware can't send the wrong code.
- `E_SUB` entries (amp "Sound") are listed as links to `subs[arg]`, not buttons.

### Requests are idempotent where state is involved (AC4)
- Power for toggle-only devices (TV, Blu-ray, HDMI switch) goes through `POST /api/power?dev=…&on=0|1`. The code
  is sent **only if the assumed state differs**, the same rule `startActivity()` uses. Discrete devices
  (amp, Apple TV) always send their on/off code (self-healing).
- The Fix flow's power report carries what the user saw: `POST /api/fix/opt?dev=…&opt=power&real=0|1`. If the
  remote already remembers `real`, nothing happens (a resent request can't flip it back).
- `E_T_PWR` entries are listed with `kind: "power"` and are rejected by `/api/cmd` (400). The page shows an
  On / Off pair for them.
- The page **never retries a POST on its own**. After a network error it shows "offline" and only resumes
  polling.
- Non-idempotent sends (arrows, volume, sound modes) are fine to send twice. That's what a double tap does on
  a real remote.

### Fix flow on the phone
The page drives the **same Fix flow** as the Cardputer (`src/ui.h`, architecture.md "Fix flow"); it doesn't have
its own fix logic.
- `/api/state` carries `fix`: for each device, what the context needs (`needText`, `needOn`) and its options
  (`fixOpts` + `fixOptLabel`), plus `resend` (true when an activity runs → "Resend activity").
- Picking an option calls `selectFixOpt(dev, opt)`. When it starts a job, the Cardputer screen goes to its
  CONFIRM screen, as if the option had been picked on the keyboard.
- A pending confirmation is defined as **the Cardputer screen being on CONFIRM** (`cur().s == S_CONFIRM`). Then
  `/api/state` carries `confirm: {dev, name, opt, target, question, tries, sending}`, and the page shows the same
  three choices (Yes, it's fixed · No, send again · Give up) → `selectConfirm(row)`. `opt` (same keys as the
  options) and `target` (the power state being reached) let the page word the question in French. Answering on either side clears it for
  both, and `/api/fix/confirm` answers 409 when nothing is pending.
- The toast (`toastMsg`, while `toastUntil` is set) is in `/api/state` too, so the page shows "TV fixed" etc.

### Access token — deferred
Left out until the web remote is confirmed working. The page and API are open to anyone on the home LAN for
now. Planned later: `WEB_TOKEN` in `src/secrets.h`, an `X-Token` header on `/api/*` (401 otherwise), and the
token handed to the phone once via `#t=<token>` → `localStorage`, with a prompt as a fallback. PRD AC7 is open
until then.

### The page is embedded gzip-compressed in flash
- Source: `web/index.html` (one file: HTML + CSS + JS, no framework, no CDN, so it works without internet).
- `tools/embed_web.py`, a PlatformIO `extra_scripts = pre:` hook, gzips it into `src/web_page.h`
  (`const uint8_t WEB_PAGE_GZ[] PROGMEM`). The generated header is **committed**, so the Arduino IDE build still
  works without the script.
- Served with `Content-Encoding: gzip`, `Cache-Control: no-cache`, plus an `ETag` (`WEB_PAGE_ETAG`, a SHA-1 of the
  page computed by the script; `If-None-Match` → 304), so the page only downloads again when it changed.
  API answers carry `Cache-Control: no-store`. The icon is cached for a day. Target size ≤ 12 KB gzip-compressed.
- The script strips the `<!--mock-->…<!--/mock-->` loader, so the device never ships the design mock. Edit
  `web/index.html` and commit the regenerated `src/web_page.h` with it.

## Firmware pieces

| File | Role |
|---|---|
| `src/web.h` | `PhoneWebServer web(8080)`, routes, JSON builders, `webSetup()` / `webStart()` / `webLoop()` / `webLoopTime()`. Included by `main.ino` **after `ui.h`** (it needs `DEVS`, `SUBS`, `runCmd`, `setPower`, `devRef`, the Fix flow). |
| `src/web_page.h` (generated) | gzip-compressed page bytes, its ETag, and the icon PNG. |
| `src/ui.h` | `setPower(int d, bool on)` next to `runCmd()`. The keyboard keeps its flip behaviour (one press = one toggle). |
| `src/main.ino` | `setHostNameSuffix("")`; `webSetup()` before `homeSpan.begin()`; `webStart()` in the connection callback (server + mDNS once); `webLoop()` after `homeSpan.poll()`; `webSeq++` on each redraw; `webLoopTime()` at the end of `loop()`. |
| `platformio.ini` | `extra_scripts = pre:tools/embed_web.py`. |

`setPower(d, on)`: for toggle devices, if `devRef(d) != on`, enqueue `togCode(d)` and set the state. For the amp,
enqueue `AMP_ON`/`AMP_OFF`. For the Apple TV, enqueue `ATV_ON`/`ATV_OFF`. Then `saveState()`, `hkDirty = screenDirty = true`.
It doesn't change `st.act`: powering a device by hand doesn't change the current activity (same as the keyboard).

`seq` (uint32): incremented whenever `screenDirty` is set. The page uses it to skip repainting when nothing
changed.

## API

The base URL is `http://CardputerIR.local:8080`. Parameters go in the query string. Every successful POST answers
**200 with the same body as `GET /api/state`**, so the page repaints straight away.

| Method & path | Params | Calls | Errors |
|---|---|---|---|
| `GET /` | — | gzip page | — |
| `GET /api/config` | — | — | — |
| `GET /api/state` | — | — | — |
| `POST /api/activity` | `i` (0…N_ACTS-1) | `startActivity(i)` | 400 |
| `POST /api/off` | — | `allOff()` | — |
| `POST /api/key` | `k` = up·down·left·right·ok·back·play·info·menu | `navKey(K_…)` | 400 |
| `POST /api/volume` | `d` = up·down·mute | `enqueue(AMP_VOL_UP/DOWN/MUTE)` | 400; **429** if ≥ 4 steps are already queued (a held volume button doesn't pile up behind a macro) |
| `POST /api/cmd` | `rev`, `dev` + `i` (DEVS) **or** `sub` + `i` (SUBS) | `runCmd(...)` | 400 (bad index, `E_SUB`, `E_T_PWR`), 409 (rev) |
| `POST /api/power` | `dev` = tv·amp·bd·atv·sw, `on` = 0·1 | `setPower()` | 400 |
| `POST /api/fix/opt` | `dev`, `opt` = power·ampin·mute·swin·dvdplay, `real` = 0·1 (power only) | `selectFixOpt()` (no-op if power and `real` is already remembered) | 400 (option not offered for that device now) |
| `POST /api/fix/confirm` | `r` = 0 (fixed) · 1 (send again) · 2 (give up) | `selectConfirm(r)` | 409 if the Cardputer isn't on CONFIRM |
| `POST /api/fix/resend` | — | `startActivity(st.act)` + toast | 409 if no activity |

Device keys in the API are the `DEVS[].chip` values, lowercased: `tv amp bd atv sw` (`D_TV…D_SW`).

`GET /api/config`, built per request into a `String` reserved at 3 KB and then freed:
```json
{ "rev": "9f3a12c4",
  "cats": ["Musique", "Film", "Jeu"],
  "acts": [{"name": "Film DVD", "cat": 1, "mode": "DVD"}, …],
  "devs": [{"key": "tv", "name": "TV (Philips)", "toggle": true,
            "cmds": [{"label": "Power", "kind": "power"}, {"label": "Up", "kind": "send"}, …]},
           {"key": "amp", …, "cmds": [ …, {"label": "Sound", "kind": "sub", "sub": 0}]}, …],
  "subs": [{"name": "Sound", "cmds": [{"label": "Dolby", "kind": "send"}, …]}] }
```
`GET /api/state`, built into a `String` reserved at 1.5 KB:
```json
{ "rev": "9f3a12c4", "seq": 412, "act": 2, "lastAct": 2,
  "dev": {"tv": true, "amp": true, "bd": true, "atv": false, "sw": true}, "dvdPlaying": false,
  "busy": true, "qDone": 3, "qTotal": 7, "lastSent": "Amp input", "toast": "",
  "batt": {"pct": 64, "charging": false, "mv": 3850},
  "fix": {"resend": true, "devs": [{"need": "on", "needOn": true,
          "opts": [{"opt": "power", "label": "It's off"}]}, …]},
  "confirm": {"dev": 0, "name": "TV", "opt": "power", "target": true, "question": "Is the TV on now?",
              "tries": 1, "sending": false},
  "wifiRssi": -58, "heap": 61234, "minHeap": 48120, "loopMaxMs": 12 }
```
`confirm` is `null` when the Cardputer isn't on CONFIRM.
`batt` is the Cardputer's battery, the same values as its sidebar (`readBattery()` in `src/ui.h`): `pct` is an
estimate from the cell voltage (`null` until the first reading), `charging` is inferred (USB host present, or the
voltage jumping/rising, as the ADV has no charger-status pin), `mv` the smoothed voltage, for tuning. A change of
`pct` or `charging` redraws the screen, so it bumps `seq`. The page shows it at the right end of the top bar,
stacked (cell over %) to leave the title room next to Changer, green with a bolt while charging, red at 20% or less.
`lastSent` is JSON-escaped (labels are ASCII, except the activity names, which are UTF-8).

## Page (web/index.html)

Phone-first, one column at 375 px, touch targets ≥ 48 px, no horizontal scroll, gzip ≤ 12 KB (11.0 KB with the
"Dune" design and the battery badge). `<meta name="apple-mobile-web-app-capable">`, `viewport-fit=cover` with safe-area padding.
Design it in the mock (`web/mock/`), not on the device.
As a home-screen web app: status bar style `default` with a `theme-color` matching the top of the background (with
`black-translucent`, iOS 26 lays the page out one status bar too short), and the body is `position: fixed;
inset: 0` rather than `100dvh`. `html` and `body` carry a **solid** `background-color` (`#2e1f19`, the gradient's top
colour) under the gradient: iOS colours the status bar from it, and with a gradient only it painted a black fade
over the top of the page. Check it in the iOS Simulator: the mock page can be added to its home screen (open it at
`127.0.0.1`, see "Design workflow"). iOS captures the icon and the status-bar style when the shortcut is created:
after changing either, delete the home-screen icon and add it again from Safari.
Home-screen icon: `web/icon.png` (180 px, drawn by `tools/make_icon.py`: a flat sand Cardputer and terracotta
waves on the dark background), embedded next to the page and served at `/icon.png` (and
`/apple-touch-icon*.png`, which iOS asks for on its own).

**Design ("Dune"), dark only** — one palette whatever the phone's setting (no light theme):
- Warm sand on cocoa: `--fg` sand, `--accent` terracotta, `--ok` olive (device on), `--warn` amber; a diagonal
  background gradient; translucent ("glass") keys; a terracotta-to-amber gradient on OK and the running activity.
- The status row, the Retour / Lecture / Menu row and the volume strip are square, edge-to-edge rows split by
  hairlines. Tiles, cards and header buttons stay rounded, without outlines.
- One spacing step (`--s`, 20 px): top bar → status row, tab bar → volume, volume → key row; two steps between
  the key row and the wheel. The remote is stacked from the bottom, so the spare height sits above the wheel.
- Animations are CSS only (they cost bytes, not Cardputer CPU): a glow that fades when a key is released, the
  activity icon pulsing and the progress bar shimmering while codes go out, status icons popping on, tiles and tab
  content sliding in. All off under `prefers-reduced-motion`.

**Language:** the page is in French. The API keeps the Cardputer's strings (short ASCII English, shared with
its screen, whose fonts have no accents); the page words them itself from keys: fix options from `opt`, the
confirm question from `confirm.opt` / `target`, toasts by pattern (unknown ones are shown as received), device
names from the device key. Command labels (Power, Input 1…) and activity names come from the config as they are.

**Icons:** inline SVG symbols redrawn from the Cardputer's `icon()` (`src/ui.h`), picked in the page from the
category name and the activity `mode` (fallback: a generic icon), so the config needs no icon field.

Layout: a header, the tab content (scrolls), then a dock with the volume strip and three tabs.

- **Header** (every tab): category icon + activity name ("Film" / "DVD", or "Tout est éteint"), **Changer**
  and a power button (**Tout éteindre**, shown when an activity runs or a device is on), a status row with one
  icon per device (TV, amp, Blu-ray, Apple TV, HDMI switch; same icons as the device list) lit when assumed on,
  and a progress bar while `busy`. No `lastSent` text. Each status icon is a button: a tap opens **Appareils** with
  that device's card expanded (the others folded), scrolled into view and briefly outlined (2026-12-05).
- **Changer** opens a bottom sheet with the activity tiles (current one highlighted), "Tout éteindre" and "Annuler".

1. **Télécommande** (default), remote-first like the Cardputer:
   - Activity running: a line naming the target device ("Pilote : Blu-ray"), a round D-pad with OK in the
     middle, then Retour · Lecture · Menu below it. Greyed out when the activity has no `nav` device (Musique Câbles).
   - Everything off: activity tiles, one row per category, each with the icon of its source.
2. **Appareils**: one collapsible section per device. Power is an Allumer/Éteindre segmented control showing the
   assumed state; the other commands are a button grid; "Sound" opens its sub-list.
3. **Dépannage** (Fix): one card per device with what it should be ("Devrait être allumé · DVD"), its assumed
   state, and its option buttons ("En fait, c'est éteint", "Mauvaise entrée"…), plus "Renvoyer les codes de
   l'activité". When `confirm` is set, a sheet covers the page with the question ("Est-ce que la TV est allumée
   maintenant ?", or "Envoi…" while busy) and the three answers.

**Volume strip:** − · Mute · +. Holding − or + repeats: the next request is sent when the previous response has
arrived and at least 250 ms have passed, and it stops on release or on 429.

**Behaviour:**
- On load: `GET /api/config`, then poll `/api/state` every 1 s while `document.visibilityState ===
  "visible"`. Polling stops when hidden and restarts at once when the page is shown again.
- At most one request in flight. A tap waits for any poll in progress, then takes priority over the next poll.
- A tap gives immediate feedback (pressed state, plus a light `navigator.vibrate` where supported) and the
  button shows a spinner until the response.
- If `state.rev != config.rev`, reload the config. On a network error, show an
  "Hors ligne — CardputerIR.local:8080 injoignable" banner, keep polling every 3 s, and never resend the failed POST.

## Diagnostics

- `loopMaxMs`: the longest `loop()` iteration over the last 10 s, excluding iterations where `runQueue()`
  transmitted a frame (`sendIR` only starts the RMT, but it's left out to be safe).
- `heap` / `minHeap`: `ESP.getFreeHeap()` / `ESP.getMinFreeHeap()`. Also logged once at boot, before and after
  `web.begin()`.
- The serial log adds `[web] <method> <path> <code> <ms>` for each request.

## Test plan (manual, mapped to the PRD ACs)

1. Baseline before any change: note the free / minimum free heap at boot and after 10 minutes with Home open.
2. `curl -s http://CardputerIR.local:8080/api/state` returns JSON. (AC7, the token, is deferred.)
3. From the phone: start each activity and All off, use every routed key and volume, every device command, every
   Sound mode, and a Fix job answered once on the phone and once on the keyboard (AC2). Check that each one makes the device respond and shows on the Cardputer screen and in Home (AC3).
4. Start an activity from the keyboard, then from Home: the open page updates within 2 s (AC3).
5. Send `POST /api/power?dev=tv&on=1` twice: one IR frame in the serial log, not two (AC4). Same with
   `/api/fix/opt?…&opt=power&real=…`: the second one does nothing.
6. Leave the page open and polling for 15 minutes while using Home: no "No response", and Home actions send IR
   within 1 s (AC5). `loopMaxMs` < 50 and `minHeap` ≥ 30 KB (AC6).
7. Turn the Wi-Fi off: the keyboard and IR work as before (AC8).
8. Cold start from the home-screen icon in ≤ 2 s (AC1).
9. The page's battery % and bolt match the Cardputer sidebar, on battery and on USB (AC9).

## Questions answered during implementation (2026-11-22/23)

1. **Sockets.** lwIP allows 16 sockets (`CONFIG_LWIP_MAX_SOCKETS`). HomeSpan 1.x had
   `reserveSocketConnections()`; 2.1 dropped it, and keeps one socket per HAP controller (iPhone, home hub, other
   Apple devices). `PhoneWebServer` caps its idle sockets at 4. Home has kept working with the page open; the
   15-minute AC5 run is still to do. If Home shows "No response", lower the poll rate first.
2. **5 s stall.** It happened, from Safari's idle spare sockets rather than dropped phones. Fixed by
   `PhoneWebServer` (see "Decisions").
3. **Pairing after the hostname change.** The existing pairings were kept (they are keyed by accessory ID).
4. **Heap headroom.** Free heap ~120 KB, minimum ~107 KB, `loopMaxMs` 4 ms while polling: far from the 30 KB and
   50 ms limits. If `minHeap` ever nears 30 KB, stream the config `String` with `sendContent` chunks first.

## Design workflow

- Design in the mock: `web/mock/index.html` runs the real `web/index.html?mock` in phone frames against one
  simulated Cardputer (`web/mock/sim.js`: macros with the real delays, routed keys, `setPower`, the Fix flow and
  the same JSON and status codes as `src/web.h`, from a captured `/api/config`).
- Serve the repo root: launch config `web-mock` (`python3 -m http.server 8765 --bind 127.0.0.1`), then open
  **`http://127.0.0.1:8765/web/mock/`**. Use `127.0.0.1`, not `localhost`: OrbStack also answers on
  `localhost:8765`. The in-app browser can't reach the Cardputer on the LAN; use the mock or the iPhone.
- The page accepts `?tab=` (initial tab) for the mock. The mock's Theme selector is a leftover: the page is dark only.
- `sim.js` mirrors the firmware by hand: when the API or the engine changes, update it too.
- Check the size: the build prints `[embed_web] … B gzip`. Budget 12 KB (10.3 KB for Dune, 11.0 KB with the battery badge).

## Next

- Run the full test plan above.
- The access token (AC7), as described under "Access token — deferred".

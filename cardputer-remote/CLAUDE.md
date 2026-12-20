# Cardputer Remote — Project Instructions

## What this is

Firmware that turns an **M5Stack Cardputer ADV** into an IR universal remote that replaces a Logitech Harmony:
a physical remote (Cardputer keyboard) **and** a native Apple HomeKit accessory, so devices and multi-device
"activities" can be driven from the Home app, Control Center Remote and Siri. Everything goes out over IR.

See [README.md](./README.md), [docs/prd/README.md](./docs/prd/README.md) (what we're building) and
[docs/specs/architecture.md](./docs/specs/architecture.md) (how, and why). Open work is in [TODO.md](./TODO.md).

## Source of truth

- **Product intent:** `docs/prd/README.md` (vision, design principles, roadmap) + one PRD per feature in
  `docs/prd/` (activities, homekit, device-ui, fix-flow, web-remote, ir-control) with acceptance criteria.
- **Technical decisions:** `docs/specs/architecture.md` (overview, stack, data model, key decisions, build) — read
  before changing the HomeKit structure or IR encoding. Per-area specs: `docs/specs/ir.md`, `activities.md`,
  `homekit.md`, `device-ui.md` (screens, keys, Fix flow, battery), `web-remote.md`.
- **Lessons learned (bugs, root causes, gotchas):** `docs/lessons.md` — check it before debugging.
- **Manual testing:** `docs/testing.md`.
- **Research notes + sources:** `docs/research.md`
- **IR code table (every code, source, verified status):** `docs/ir-codes.md` — keep it in sync with `src/codes.h`.
- When a change alters behaviour, update the matching PRD/spec in the same commit, and add new gotchas to
  `docs/lessons.md`.

## Current state (2026-12-05)

- Device inventory + wiring known (see PRD). `src/main.ino` implements 7 **activities** (Musique / Film / Jeu ×
  source, All off) with a non-blocking IR step queue, persisted assumed state, HomeKit TV whose inputs are the
  activities, per-activity switches, routed nav keys, amp volume. `src/ui.h`: tile UI with a status sidebar and a
  remote mode (Space), designed with the mock in `docs/ui-mock/index.html`.
- Runs on the device; every IR code is verified except two amp sound modes (see `docs/ir-codes.md`). IR codes in `src/codes.h` come from IRDB:
  amp/BD/Apple TV from matching files, TV from a sibling model, HDMI switch codes read from its own remote with a USB IR receiver (verified).
- Phone web remote (2026-11-22, works on the iPhone): `src/web.h` serves `web/index.html` + a JSON API on
  `CardputerIR.local:8080`, from `loop()` (no async server). Spec: `docs/specs/web-remote.md`. Edit the page in
  `web/index.html`; `tools/embed_web.py` regenerates `src/web_page.h` on every build (commit both). Keep the
  `PhoneWebServer` subclass: the stock `WebServer` stalls behind Safari's idle spare connections.
  No access token yet (deferred).
- Phone page design mock: `web/mock/index.html` runs the real `web/index.html` (`?mock`) against a simulated
  Cardputer (`web/mock/sim.js`, mirrors the firmware logic + API). Serve the repo root over http (launch config
  `web-mock`: `python3 -m http.server 8765 --bind 127.0.0.1`) and open `/web/mock/`. `embed_web.py` strips the
  `<!--mock-->…<!--/mock-->` loader, so the device never ships the mock. Open it at `127.0.0.1`, not `localhost`
  (OrbStack also listens on `localhost:8765`).
- Battery % and inferred charging on the sidebar and the phone page (`readBattery()` in `src/ui.h`).
- Open: remaining HomeKit checks, the web access token, the test plan, IR reach (booster pod), see `TODO.md`.

## Hardware facts (verified)

- Cardputer ADV = K132-Adv, Stamp-S3A, ESP32-S3FN8, 8 MB flash, **no PSRAM**, 512 KB SRAM.
- **IR: transmitter only**, 940 nm LED on **GPIO 44**, ~3–5 m range. **No IR receiver** — codes cannot be learned
  on-device; they come from Flipper-IRDB (or an external receiver on the Grove port, not fitted).
- GPIO 44 is UART0 RX → build with USB CDC on boot so Serial stays on USB.
- Keyboard: TCA8418 on I2C (G8/G9); LCD ST7789V2 240×135. **Use `setRotation(0)` on the ADV** for landscape
  matching the keyboard (rotation 1, usual for the original Cardputer, comes out 90° clockwise / 135 px wide).
- Battery: only its voltage, on the G10 ADC (no fuel gauge, no charger-status or VBUS pin; M5Unified's
  `isCharging()` knows nothing on the ADV). Charging is inferred in `readBattery()` (`src/ui.h`). On a wall charger near
  full the voltage rose ~5 mV/min; plugging in from the Mac rebooted the board, so the 2-min trend is what catches it.
- Wi-Fi: keep `WiFi.setSleep(false)` (set in HomeSpan's connection callback). With modem sleep on, pings lost
  ~40% at ~70 ms and Home showed "No response"; off: 0% loss, ~6 ms.
- Every flash or serial-port open reboots the board; it needs ~25 s to rejoin Wi-Fi (Home shows "No response"
  meanwhile).
- USB CDC: keep `Serial.setTxTimeoutMs(0)`; otherwise logging blocks when the host isn't reading and the UI freezes/lags. A binary built for the original Cardputer does
  **not** run on the ADV (different pins) — always target ADV.
- The side **power switch must be on**, even on USB: with it off the ESP32 runs (serial, Wi-Fi) but the screen stays black.

## Tech stack

- Arduino framework on arduino-esp32 **>= 3.3.0** (HomeSpan 2.x requirement), built with PlatformIO
  (pioarduino platform) — see `platformio.ini`. Arduino IDE also works (board "M5Cardputer" if its core is >= 3.3.0).
- Libraries: HomeSpan (>= 2.1), M5Cardputer (>= 1.1.0, ADV support), M5Unified, M5GFX.
- App partition must be >= 1.9 MB.

## Conventions / decisions not to undo casually

- **Single HomeKit accessory (Category::Television), not a bridge.** Television services behind a bridge are
  buggy since iOS 17 and HomeKit allows one TV per bridge. Extra devices/activities are `Switch` services
  inside the same accessory.
- **IR code format mirrors Flipper-IRDB**: `{protocol, addr byte1, addr byte2, cmd byte1, cmd byte2}` copied
  in file order from the `.ir` file. Keep this so codes can be pasted without conversion.
- **Prefer discrete codes** (power on / power off / direct input) over toggles: IR is one-way, so there's no
  state feedback. Toggles are a fallback only.
- Every surface (keyboard, HomeKit, web) calls the same engine functions and changes `st`; they then set
  `hkDirty` / `screenDirty` and `loop()` syncs HomeKit (`syncHomeKit()`) and redraws. Never `setVal()` inside an
  `update()`.
- Toggle-only devices (TV, Blu-ray, HDMI switch) are still tracked and used by activities and All off; they get a
  single "Power" command (no on/off variants). Drift is repaired in the one shared Fix flow, not per device.
  Don't hunt for discrete TV power codes: the TV (Philips 37PFL7662D) only reacts to the remote from standby.
- Web requests that set state are idempotent (target state, not a flip); the keyboard keeps flip-on-press.
- Use only the characteristics HomeSpan lists for a service, and keep InputSource names read-only (see
  `docs/specs/homekit.md`).
- HomeSpan runs with `homeSpan.poll()` in `loop()` (single thread) — don't switch to `autoPoll()` without
  adding locking around `setVal()` calls.

## Git workflow

- This repo commits **straight to `main` and pushes** (the owner's default here, 2026-12-05): no feature branch,
  no PR, unless asked. Stage only the files of your own change: other sessions often work in this checkout.

## Building / flashing

```sh
pio run                 # build
pio run -t upload       # flash over USB-C
pio device monitor      # HomeSpan CLI (type 'W' to set Wi-Fi, 'S <code>' to set pairing code, '?' for help)
```

Close the serial monitor before uploading (it holds the port).

Wi-Fi credentials and pairing code live in gitignored `src/secrets.h` (template: `src/secrets.example.h`).
The platform is pinned to Arduino 3.3.12 (HomeSpan breaks on 4.0); it needs Python ≤ 3.14. Homebrew's `platformio`
runs on 3.15 and fails — use `uvx --python 3.13 --from platformio pio …` (or `uv tool install --python 3.13 platformio`).

## Testing

No automated tests yet. Manual checks: device shows "PAIRED" on screen; each key/Home action makes the device
respond; a phone camera pointed at the IR LED shows it flashing (quick sanity check that IR is emitted).
Tools, smoke test and regression checks: `docs/testing.md`. Claude can't see whether a device reacted to IR, so
the owner does the device checks: keep each change quick to verify (serial `[ir]` log, what to look for).

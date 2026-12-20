# Architecture

Product intent: [PRD](../prd/README.md). Detailed specs: [IR](./ir.md) · [Activities](./activities.md) ·
[HomeKit](./homekit.md) · [On-device UI + Fix flow](./device-ui.md) · [Web remote](./web-remote.md).
Gotchas found while building it: [lessons.md](../lessons.md).

## Overview

```
Keyboard (TCA8418) ──────┐
HomeKit (HomeSpan, :80) ─┼─► engine (startActivity / allOff / navKey / runCmd / setPower / Fix flow)
Web remote (:8080) ──────┘        │                         └─► IR step queue ─► RFControl (RMT) ─► GPIO 44 LED
                                  └─► st (assumed state, NVS) ─► hkDirty → syncHomeKit(), screenDirty → drawScreen()
```

- **One thread.** `loop()` calls `homeSpan.poll()`, `webLoop()`, reads the keyboard, runs one IR queue step,
  re-syncs HomeKit, samples the battery and redraws. Every input calls the same engine functions.
- **Assumed state.** IR is one-way. `st` holds what the remote believes; every surface reads it.
- **Dirty flags, not callbacks.** Handlers set `hkDirty` / `screenDirty`. `loop()` pushes them out. HomeKit is
  never `setVal()`-ed from inside an `update()`.

## Source files

| File | What |
|---|---|
| `src/main.ino` | IR encoder, step queue, activity table + engine, HomeKit services, `setup()` / `loop()` |
| `src/codes.h` | Every IR code, Flipper-IRDB byte order. Mirrored in [ir-codes.md](../ir-codes.md) |
| `src/ui.h` | Device command tables (`DEVS`, `SUBS`), `runCmd` / `setPower`, screens, Fix flow, battery, keyboard |
| `src/web.h` | `PhoneWebServer`, JSON API, page + icon routes, diagnostics. Included after `ui.h` |
| `src/web_page.h` | Generated: gzipped `web/index.html` + `web/icon.png`. Committed |
| `src/secrets.h` | Gitignored: Wi-Fi, HomeKit pairing code. Template: `secrets.example.h` |
| `web/index.html` | The phone page (HTML + CSS + JS, no framework) |
| `web/mock/` | Design mock: the real page against a simulated Cardputer (`sim.js`) |
| `docs/ui-mock/index.html` | Interactive mock of the Cardputer screen (`?embed` mode for the Lab article) |
| `tools/embed_web.py` | PlatformIO pre-build hook: page + icon → `src/web_page.h` |
| `tools/make_icon.py` | Draws `web/icon.png` (Pillow) |
| `learn-ir-codes-with-harmony/` | Read IR codes from a remote on the Mac (`mce_learn.py`, `harmony_learn.py`) |
| `hardware/ir-booster/` | Grove-port IR booster pod: schematic, perfboard, enclosure |
| `retrofit-harmony/` | Research only: Harmony 555 retrofit |
| `lab/` | Article about the project for rchampourlier.com (copied there by the lab repo's `scripts/export-to-site.sh`) |

## Tech stack

| Layer | Choice | Why | Tradeoff |
|---|---|---|---|
| Hardware | M5Stack Cardputer ADV (ESP32-S3, 8 MB flash, no PSRAM) | Already at hand: keyboard, screen, IR LED, battery, Wi-Fi | No IR receiver; weak IR LED; ~512 KB SRAM |
| Framework | Arduino on arduino-esp32 **3.3.12** (pioarduino platform, pinned) | HomeSpan 2.x needs ≥ 3.3.0 and breaks on 4.0 | Stuck on 3.3.x until HomeSpan supports IDF 6 |
| Build | PlatformIO (`uvx --python 3.13 --from platformio pio`) | Reproducible pinned platform | The platform needs Python ≤ 3.14 |
| HomeKit | HomeSpan 2.1 (native HAP on the ESP32) | Pairs directly with Apple Home; TV services; `RFControl` for IR | Single-threaded `poll()`; one TV per accessory |
| IR | Own encoders on HomeSpan's `RFControl` (RMT) | No second RMT user, no IR library conflicts with core 3.x | Each protocol coded by hand |
| Screen / keys | M5Cardputer ≥ 1.1.0, M5Unified, M5GFX | ADV support, runtime board detection | 64 KB canvas for flicker-free redraws |
| Phone | Core `WebServer` subclass on :8080, one HTML file | No app, no async server, same thread as HomeSpan | Polling, open on the LAN |

## Conceptual data model

| Entity | Fields | Notes |
|---|---|---|
| `IRCode` | `p` (protocol), `a0 a1` (address bytes), `c0 c1` (command bytes) | Flipper-IRDB `.ir` order |
| `Activity` | `name`, `cat`, `mode`, `icon`, `tv`, `sw`, `hdmiIn`, `ampIn`, `dvd`, `atv`, `nav` | 7 in `ACTS`, 3 categories in `CATS` |
| `State` (`st`) | `version`, `tv amp dvd atv hdmi`, `act`, `lastAct`, `unused`, `dvdPlaying` | Persisted in NVS (`Preferences` "remote", key "st") |
| `Step` | `code`, `waitMs`, `label[28]` | IR queue item (32 slots) |
| `Device` / `Cmd` | name, chip; label, code, effect (`Eff`), arg | `DEVS` (5 devices) and `SUBS` (amp Sound) drive the menus and the web API |
| `FixJob` | `dev`, `opt`, `target`, `tries` | The pending Fix job |

## Key decisions

### HomeSpan for HomeKit (not Matter, not Home Assistant)
- Native HAP accessory on the ESP32: no hub or bridge software, pairs directly with Apple Home.
- Tradeoff: needs arduino-esp32 ≥ 3.3.0 and an app partition ≥ 1.9 MB.

### One accessory, not a bridge
- HomeKit allows one Television per bridge, and TV services behind a bridge have been buggy since iOS 17.
- So `Category::Television` with one accessory: Television + speaker + inputs, plus a `Switch` per activity.
- Tradeoff: only the Salon tile gets the Control Center Remote. Details: [homekit.md](./homekit.md).

### IR encoded in-house on `RFControl`
- Avoids library conflicts with arduino-esp32 3.x and a second RMT user. Details: [ir.md](./ir.md).

### Assumed state, discrete codes first
- IR is one-way. Discrete codes are always re-sent (self-healing). Toggle codes are sent only when the
  remembered state differs. Drift is repaired by the [Fix flow](./device-ui.md#fix-flow).

### Single-threaded, poll everything from `loop()`
- `homeSpan.poll()`, not `autoPoll()`: `setVal()` and `st` are never touched from two threads.
- The web server is the core's synchronous `WebServer`, also polled from `loop()`. No async server.
- Tradeoff: a slow handler stalls everything, so handlers stay short and `loopMaxMs` is measured.

### Fix flow
Moved to [device-ui.md § Fix flow](./device-ui.md#fix-flow) (2026-12-05). Code comments that point here mean that section.

## Build config

- `platformio.ini`: pioarduino platform **pinned to 55.03.312-1** (arduino-esp32 3.3.12). HomeSpan 2.1.8 fails on
  Arduino 4.0 / IDF 6 (missing legacy mbedtls headers). Don't use the "stable" URL.
- Board `esp32-s3-devkitc-1`, 8 MB flash, `default_8MB.csv` (~3.3 MB app slots), no PSRAM.
- `ARDUINO_USB_MODE=1`, `ARDUINO_USB_CDC_ON_BOOT=1`: Serial on USB, because GPIO 44 (UART0 RX) is the IR LED.
- No board define: M5GFX detects Cardputer vs ADV at runtime, and the keyboard driver follows `M5.getBoard()`.
- `extra_scripts = pre:tools/embed_web.py` regenerates `src/web_page.h` on every build.
- Python: the pinned platform refuses Python 3.15. Use `uvx --python 3.13 --from platformio pio …`
  (or `uv tool install --python 3.13 platformio`).

## Boot sequence

1. Serial (`setTxTimeoutMs(0)`), M5Cardputer, `setRotation(0)`, "Booting...".
2. NVS → `st`. `RFControl` on `IR_PIN`.
3. HomeSpan: pairing code, Wi-Fi from `secrets.h` (unless the placeholder), hostname suffix `""`, connection
   callback (`WiFi.setSleep(false)`, `webStart()`), `begin(Category::Television, "Cardputer Remote", "CardputerIR")`.
4. Accessory and services. Canvas sprite (240×135, 16-bit) and the first draw.
5. Wi-Fi joins in the background: HomeSpan retries on a timer from `poll()`. Its first `poll()` initialises and
   pauses ~2 s (`delay(2000)` in `Span::init` path, HomeSpan 2.1.8). Joining takes ~25 s after each boot; Home
   shows "No response" until then. Keys were seen to lag in that window (2026-11-21); not re-measured since.

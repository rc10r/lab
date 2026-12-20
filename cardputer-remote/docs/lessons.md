# Lessons learned

Problems hit while building the remote (2026-11-21 → 2026-12-05), their causes and fixes. Read this before
debugging something that "should work". The rules that follow from them are also in [CLAUDE.md](../CLAUDE.md)
and the [specs](./specs/architecture.md).

## Board and flashing

- **Black screen, but serial and Wi-Fi work.** The side power switch was off. On USB the ESP32 runs, but the
  screen stays dark. Turn the switch on before flashing and testing.
- **Upload fails: port busy.** An open `pio device monitor` holds the serial port. Close it (Ctrl+C) first.
- **Every flash or serial-port open reboots the board.** Wi-Fi then takes ~25 s to come back (3 attempts were
  typical), and Home shows "No response" meanwhile. To flash as soon as the board appears, poll for
  `/dev/cu.usbmodem*` in a loop.
- **Reading serial without the monitor** (e.g. from a script):
  `uvx --python 3.13 --with pyserial python -c …` with `dtr=False, rts=False`. It still resets the board.
- **UI froze or lagged when no host read the serial port.** USB CDC blocked on logging. Fix:
  `Serial.setTxTimeoutMs(0)`.
- **Boot loop after the new UI.** The `M5Canvas` was created against the display before the display object
  existed; the first draw crashed. The reboot loop also kept resetting USB, so uploads needed retries. Fix: the
  canvas has no parent at static init.
- **Landscape on the ADV is `setRotation(0)`.** Rotation 1 (right for the original Cardputer) is 90° off.
- **A binary built for the original Cardputer doesn't run on the ADV** (different pins). No board define is needed:
  M5GFX detects the ADV at runtime; `-DARDUINO_M5STACK_CARDPUTER` is read by nothing and was dropped.
- **The screen stayed on "Booting..." until Wi-Fi joined.** Fix: draw the first screen at the end of `setup()`.

## Toolchain

- **HomeSpan 2.1 doesn't build on Arduino 4.0 / IDF 6** (legacy mbedtls headers removed). Pin the pioarduino
  platform to 55.03.312-1 (Arduino 3.3.12).
- **That platform refuses Python 3.15**, which Homebrew's `platformio` uses. Use
  `uvx --python 3.13 --from platformio pio …`.
- **Name clash:** a firmware enum `Category` collided with HomeSpan's `Category`. Don't reuse HomeSpan names.
- **Garbled labels in the footer / power messages.** Queue steps kept pointers to temporary buffers. Labels are now
  copied into `Step.label[28]`.
- **Bumping `State.version` wipes the saved state**: every device then reads "off" and must be fixed by hand.
  Keep obsolete fields (`unused`) instead of bumping when possible.

## IR

- **Amp volume and mute did nothing.** A lone NEC frame isn't enough for some keys. Send one repeat code after the
  frame, like a real short press (`IR_REPEATS 1`).
- **Philips arrows sent volume.** RC5 volume and RC5X arrows share command numbers `0x10`/`0x11`. Arrows must be
  RC5X with start bit 2 = 0 (Flipper stores RC5X commands without the +64 offset).
- **Converted IRDB CSV files can be wrong.** The HK amp's CSV gives the second command byte as `00`; it is `~c0`.
- **The LG player "not responding" was state drift, not timing.** The toggle went out while the player was already
  on. That is what the Fix flow is for.
- **No IRDB code set matched the AVIDGRAM switch** (four generic sets tried, one with the right address and
  wrong commands). A brute-force scan on the Cardputer (NEC 00–FF at 0.7 s each, ~3 min per address) was built and
  dropped: reading the real remote with a USB Media Center receiver (`mce_learn.py`) took minutes.
- **The AVIDGRAM remote's "IR on/off" key disables the switch's IR.** Never send NEC `00 17`.
- **The TV has no working discrete standby** (RC5 `0x3D` tried). It reacts to power only from standby.
- **The amp's DTS, Night, "Surround modes" and "Surround off" codes did nothing.** DTS and Night may need a matching
  source playing; they stay in `codes.h`, out of the menus.
- **Check that a remote is IR** by pointing it at a phone camera.
- **The built-in LED is weak** (~3–5 m). A retrofit project with an 80 mA LED found the same. Size an IR driver for
  pulsed 100+ mA per LED from the start (see the booster pod).

## HomeKit / HomeSpan

- **"No response" in Home with Wi-Fi up.** Two causes, both fixed:
  - Wi-Fi modem sleep: ~40 % ping loss at ~70 ms. `WiFi.setSleep(false)` → 0 % at ~6 ms.
  - Characteristics HomeSpan doesn't list for the service (`SleepDiscoveryMode`, speaker `Mute`) → database
    warnings. Use only characteristics listed in HomeSpan's `Span.h`.
- **Inputs renamed "Source d'entrée" during pairing**, and renaming them by position put names on the wrong
  activities (Home doesn't list them in `Identifier` order). Make input names read-only (`removePerms(PW)`).
- **"SRP proof verification failed"** = a wrong setup code typed in Home. The code comes from `secrets.h`.
- **Home stopped connecting after a big accessory change** (4 → 7 inputs, rename to "Salon"): no controller
  connected for minutes (`L 1` logging). Remove the accessory in Home, `U` in the CLI, pair again.
- **The hostname change kept the pairings.**
- **`.local` may not resolve for a few seconds after boot.**
- **Siri confused "Film Apple TV" with the real Apple TV.** HomeKit names say "Apple" only.
- **Never `setVal()` inside an `update()`;** don't switch to `autoPoll()` without locking.

## Phone web remote (iOS Safari)

- **Second tap spun forever.** Safari pre-opens idle sockets; the stock `WebServer` waited 5 s on each and could
  hang once the backlog filled. Fixed by `PhoneWebServer` (accepts all, parks idle ones). Plus a timeout on every
  request in the page.
- **Page one status bar too short on iOS 26** with `black-translucent`. Use status bar style `default`,
  `theme-color`, and a `position: fixed; inset: 0` body instead of `100dvh`.
- **Blurred black fade at the top of the home-screen app.** iOS colours the status bar from the page's solid
  `background-color`; a gradient alone isn't used. Give `html`/`body` the gradient's top colour.
- **New icon or status-bar style not showing.** iOS captures them when the shortcut is created. Delete the
  home-screen icon and add it again.
- **SVG icon fills rendered wrong.** A CSS selector didn't match through `<use>`; style the sprite's symbols.
- **Mock server: use `127.0.0.1:8765`, not `localhost`.** OrbStack also answers on `localhost:8765`.
- **Keep the page cheap for the Cardputer:** polling (no WebSocket), small JSON, CSS-only animations, ≤ 12 KB gzipped.

## Battery

- **The ADV has no charge information** besides the cell voltage on G10. `isCharging()` returns nothing useful.
  Charging is inferred from a USB host or from voltage steps and trends (see [device-ui.md](./specs/device-ui.md#battery)).
- **Sending IR sags the voltage.** Don't sample while the queue runs.
- **A computer on USB always reads as charging**, even with a full cell. A wall charger is detected from the
  voltage only.
- **Plugging in the wall charger rebooted the board**, so the plug-in voltage jump was never seen and the
  5-minute trend took 5 minutes; the % then sat at the first, lifted reading. Fix (2026-12-05): a 2-minute / 6 mV
  trend, a one-off re-read without the lift when the trend finds a charge, and an inferred charge ends when the
  voltage stops rising below 4.15 V.

## Working on this project

- **Testing is the bottleneck.** Claude can't see whether a device reacted to IR. Most of the time goes into the
  owner testing on the real devices. Plan changes so each one can be checked quickly (serial `[ir]` log, phone
  camera on the LED, the device itself).
- **Design UIs in the mocks first** (`docs/ui-mock/`, `web/mock/`), then flash.
- **Keep the code table in sync:** `src/codes.h` ↔ `docs/ir-codes.md`.

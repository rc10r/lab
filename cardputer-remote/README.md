# Cardputer Remote

M5Stack Cardputer ADV as an IR universal remote + Apple HomeKit accessory — a Harmony replacement.

- Harmony-style **activities**: *Musique* (Apple TV, Câbles), *Film* (DVD, Câbles, Apple TV), *Jeu* (Raspberry Pi,
  Câbles), *All off*.
- Native HomeKit TV tile **"Salon"** whose inputs are the 7 activities (Home tile, Control Center Remote, Siri),
  volume → amp, plus one switch per activity for Siri.
- Devices: Philips 37PFL7662D TV, AVIDGRAM 4×1 HDMI switch, Harman Kardon AVR-145, LG BD player, Apple TV.

## Quick start

1. Install PlatformIO on Python ≤ 3.14 (the pinned platform refuses newer; Homebrew's `platformio` uses 3.15):
   `uv tool install --python 3.13 platformio` (and `brew uninstall platformio` if present, so `pio` is uv's).
2. `cp src/secrets.example.h src/secrets.h`, then set Wi-Fi + pairing code (or leave them as is and set them
   from the serial CLI with `W` and `S <code>`).
3. Turn the Cardputer's power switch on, plug it in, `pio run -t upload` (close any serial monitor first), then
   Home app → Add Accessory → More options → "Cardputer Remote" → pairing code. Wi-Fi takes ~25 s after each boot.

## On-device UI

Landscape screen, same orientation as the keyboard ([interactive mock](docs/ui-mock/index.html)):

- **Sidebar** (right): Wi-Fi and HomeKit (HK) dots; TV / AMP / BD / ATV / SW, green when the remote believes
  the device is on; **IR n/m** with a progress bar while codes go out, otherwise the battery % (with a bolt
  while charging; charging is inferred from the voltage, the ADV has no charger-status pin).
- **Home**: tiles *Musique*, *Film*, *Jeu*, *Appareils*, *Fix*. A category opens its sources (e.g. Film → DVD, Cables,
  Apple TV); picking one starts the activity and switches to **remote mode**.
- **Remote mode**: keys go to the activity's device. **Space** switches to menu mode: *Remote*, *Changer*
  (other source), *Appareils*, *Fix*, *Stop* (all off).
- **Appareils**: every device's IR codes (the amp has a *Sound* submenu), *Fix*, and *All off*.
- **Fix** (when a code didn't reach a device, or someone used another remote): pick the device, say what's
  wrong ("It's off", "Wrong input", "No sound"…); the remote re-sends what's needed and asks "Is the TV on now?"
  — *Yes* / *No, send again* / *Give up*. If the device is already as needed, it just updates its memory.
  *Resend activity* re-sends the running activity's codes. Details: [Fix flow spec](docs/specs/device-ui.md#fix-flow).

| Key | Menu mode | Remote mode |
|---|---|---|
| `;` `.` `,` `/` | move up / down / left / right (lists: `,` back, `/` select) | arrows → device |
| Enter | select | OK |
| `` ` `` (esc), Del | back | Back |
| Space | → remote mode (when an activity runs) | → menu mode |
| `p` `i` `h` | — | play/pause · info · home/menu |
| `=` `-` `m` | amp volume +/− · mute | same |
| `f` | open Fix | same |

## Phone web remote

The Cardputer also serves a phone page at **http://CardputerIR.local:8080/**. Open it in Safari, then Share →
*Add to Home Screen*. It has activities, a remote pad, volume (hold to repeat), every device's commands and the
Fix flow, kept in sync with the screen and Home; tap a device icon in the status row to open its commands.
It's open to the home network (no access token yet). After a new icon ships, delete the home-screen shortcut and
add it again: iOS keeps the icon it saw first.
Page source: `web/index.html` (gzipped into `src/web_page.h` at build time). Spec: [web remote](docs/specs/web-remote.md).

## Docs

- [PRD](docs/prd/README.md): what we're building and why, one file per feature.
- [Architecture](docs/specs/architecture.md) and the specs it links: how it works.
- [IR codes](docs/ir-codes.md) · [Lessons learned](docs/lessons.md) · [Testing](docs/testing.md) ·
  [Research](docs/research.md) · [TODO](TODO.md)
- Hardware: [IR booster pod](hardware/ir-booster/README.md) · [code capture](learn-ir-codes-with-harmony/README.md) ·
  [Harmony 555 retrofit (research)](retrofit-harmony/README.md)

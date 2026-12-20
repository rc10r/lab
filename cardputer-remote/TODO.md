# TODO

## Blocking — needs Romain's input

- [ ] Physical layout: can one spot see all devices' IR windows within ~4 m? (If not → external IR LED, see below.)
- [ ] HDMI-CEC: turn it **off** on the Apple TV (Settings → Remotes and Devices → Control TVs and Receivers)
      and on the TV (Philips EasyLink) — otherwise the Apple TV powers the TV via CEC and the toggle-only TV
      power desyncs.

## Get it running

- [x] First compile (2026-11-21): builds with platform pinned to Arduino 3.3.12.
- [x] Wi-Fi / pairing code moved to gitignored `src/secrets.h` (+ `secrets.example.h`).
- [x] Flash, pair in Home app, check the IR LED with a phone camera.
- [x] `git init` + first commit (2026-11-22).

## Verify IR codes on the real devices

- [x] Amp (HK AVR-145, from AVR130 + converted CSV): on/off, Video 1/2/3, DVD, volume, mute — verified 2026-11-22.
- [x] Amp "Sound" submenu verified 2026-11-22: Dolby, DTS Neo:6, Logic 7, Stereo, Digital input work. Surround modes,
      DTS, Surround off, Night did nothing (removed from the menu); capture them from the amp's remote if needed.
- [x] TV (Philips, codes from sibling 32PFL7962D12): power toggle, RC5X arrows, OK/Back/Menu/Info — verified 2026-11-22.
- [x] TV volume +/-, mute, Prog +/- — verified 2026-11-22. Discrete standby RC5 `0x3D` tried: no effect (toggle only).
- [x] BD player (LG BD690 file): all entries verified 2026-11-22 (Exit 0x45 works as Back).
- [x] Apple TV: 4K Gen2 codes (discrete on/off) — verified 2026-11-22.
- [x] HDMI switch: codes read from the AVIDGRAM remote (2026-11-22, USB MCE receiver + `mce_learn.py`):
      NEC address 00, inputs 1–4 = 15/18/47/52, power toggle = 45. Verified from the Cardputer 2026-11-22.
- [ ] Tune delays (`T_TV_ON`, `T_AMP_ON`, `T_DVD_ON`) — e.g. does the AVR take a source 3 s after power on?
- [ ] One-time AVR-145 setup: Video 3 → Optical 2, DVD → Optical 1 digital input assignment.

## Verify the Fix flow (flashed 2026-11-22)

- [x] Fix flow works on the device — verified 2026-11-22.

## Verify HomeKit

- [x] Paired as "Salon" (config 3, no database warnings); no more "Sans réponse" — 2026-11-22.
- [x] All 7 Salon inputs start the matching activity on the Cardputer — verified 2026-11-22.
- [ ] Salon tile off → All off.
- [ ] Control Center remote: arrows / OK / Back / ⓘ go to the active device; volume buttons drive the amp.
- [ ] Siri / Home switches: "Allume Film DVD" starts it, switching it off runs All off.
- [ ] Activity started on the Cardputer shows up in Home (tile input + switch).

## Next

- [ ] Long-press repeat for volume keys (currently one frame per key press).
- [x] HomeKit names say "Film Apple" / "Musique Apple" so Siri doesn't confuse them with the real Apple TV.
- [x] Apple TV: a pre-4K model with an optical output, so Musique · Apple TV's sound reaches the amp by optical (Video 3)
      as designed (confirmed 2026-12-05). The Apple TV 4K Gen 2 IR codes work on it.

## V2 — Phone web remote ([spec](./docs/specs/web-remote.md))

- [x] `setPower` helper in `ui.h` (idempotent power).
- [x] `web.h`: full API incl. the Fix flow, hostname `CardputerIR.local`, mDNS `_http._tcp` :8080 — flashed
      2026-11-22; API checked by curl (heap 120 KB free, `loopMaxMs` 4, HomeKit pairings kept).
- [x] Page + embed script; activity switching works from the iPhone home-screen app (2026-11-22, after the idle-
      connection fix in `PhoneWebServer`).
- [x] Page design iterated in the mock ("Dune", 2026-11-23); status icons open their device (2026-12-05).
- [ ] Access token (deferred until the web remote is confirmed).
- [ ] Run the spec's test plan (AC1–AC9).

## Battery

- [x] Battery level in the sidebar (2026-11-22) and charging inferred from the voltage (2026-12-05).
- [x] Wall charger detected after a plug-in reboot, via the 2-min trend (2026-12-05).
- [ ] Tune the charging thresholds from the `[batt]` serial log over a full charge and discharge.

## Hardware (if needed)

- [ ] External IR LED(s) on the Grove port (driven through a transistor) for devices out of line of sight. Design ready: [hardware/ir-booster](./hardware/ir-booster/README.md) — build it, then set `IR_PIN` to 2.
- [x] ~~IR receiver to learn codes not in IRDB~~ → a USB Media Center receiver on the Mac does it
      (`learn-ir-codes-with-harmony/mce_learn.py`). (The BD "Exit" code 0x45 works as Back, so no Return code needed.)
- [ ] Permanent USB power + mounting spot (Wi-Fi always on drains the 1750 mAh battery in hours).

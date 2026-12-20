# Testing

No automated tests. Everything is checked by hand on the real devices, because only a person can see whether a
device reacted to IR. Per-feature acceptance criteria live in the [PRDs](./prd/README.md); open checks in
[TODO.md](../TODO.md).

## Tools

| What | How |
|---|---|
| Build | `uvx --python 3.13 --from platformio pio run` |
| Flash | `… pio run -t upload` (close any serial monitor first; power switch on) |
| Serial log / HomeSpan CLI | `… pio device monitor` (`?` help, `W` Wi-Fi, `S <code>` pairing code, `L 1` logging, `U` forget pairings) |
| IR emitted? | A phone camera pointed at the LED shows it flashing |
| What was sent | Serial lines `[ir] <label> p=<proto> <bytes> sent` |
| Web API | `curl -s http://CardputerIR.local:8080/api/state` (heap, `minHeap`, `loopMaxMs`, `wifiRssi`) and `[web] <method> <path> <code> <ms>` on serial |
| HomeKit announcement | `dns-sd -B _hap._tcp`, `dns-sd -L "Cardputer Remote" _hap._tcp` |
| Wi-Fi latency | `ping CardputerIR.local` (expect 0 % loss, single-digit ms) |
| Battery tuning | Serial `[batt] …` line every 30 s |
| Phone page design | Launch config `web-mock`, open `http://127.0.0.1:8765/web/mock/` |
| Cardputer screen design | Open `docs/ui-mock/index.html` |
| Home-screen web app | iOS Simulator: add the mock page to the home screen |

After each flash the board reboots and needs ~25 s for Wi-Fi; wait before testing HomeKit or the page.

## Smoke test after a flash

1. The screen shows the home tiles, the Wi-Fi and HK dots turn green, the sidebar shows the battery.
2. Start *Film DVD* from the keyboard: the TV, amp, switch and player come on, on the right inputs.
3. Arrow keys drive the player; `=` / `-` change the amp volume.
4. Home shows the Salon tile on, input *Film DVD*.
5. The phone page shows the same activity and devices.
6. *Stop*: everything turns off, Home and the page follow.

## Regression checks by area

- **IR codes:** after editing `src/codes.h`, send each changed command from Appareils and watch the device.
  Update its status in [ir-codes.md](./ir-codes.md).
- **Activities:** switch between two activities that share devices: no power code for a device that stays on
  (check the `[ir]` log).
- **Fix flow:** turn a device off with its own remote, then run Fix → "It's off" → Yes; and once answered from the phone.
- **HomeKit:** the open items in [specs/homekit.md](./specs/homekit.md#open-checks).
- **Web remote:** the test plan in [specs/web-remote.md](./specs/web-remote.md#test-plan-manual-mapped-to-the-prd-acs).
- **Battery:** plug and unplug a wall charger. The bolt follows within ~10 s from the voltage jump, or within
  ~2 min if plugging in rebooted the board; the % then climbs. Watch the `[batt]` line.

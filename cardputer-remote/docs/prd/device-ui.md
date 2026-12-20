# PRD — On-device remote (screen + keyboard)

Spec: [specs/device-ui.md](../specs/device-ui.md). Interactive mock: [docs/ui-mock/index.html](../ui-mock/index.html).
Status: implemented and in use (UI 2026-11-22, battery 2026-11-22, charging 2026-12-05).

## What & why

The Cardputer is the physical remote. Its keyboard is tiny and its screen is 240×135, so the UI has to be
reachable with a few keys and readable at a glance. It must keep working without Wi-Fi.

## User stories

1. As a household member, I pick a category (Musique, Film, Jeu) then a source, and the activity starts.
2. As a household member, once an activity runs, the keys act as a remote for its device (remote mode), and one
   key (Space) brings the menu back.
3. As a household member, I reach any command of any device from an *Appareils* menu, including the amp's sound
   modes.
4. As a household member, I see at a glance which devices the remote believes are on, whether Wi-Fi and HomeKit
   are up, and whether codes are still being sent.
5. As a household member, volume, mute and Fix are one key away from any screen.
6. As a household member, I see the battery level and whether it is charging.

## Acceptance criteria

1. Given the home screen, when I pick *Film → DVD*, then *Film DVD* starts and the screen switches to remote mode.
2. Given remote mode, when I press `;` `.` `,` `/`, Enter, `` ` ``/Del, `p`, `i`, `h`, then the matching code goes
   to the activity's device. Space toggles back to the menu.
3. Given any screen, when I press `=` / `-` / `m`, then the amp volume up / down / mute code is sent; `f` opens Fix.
4. Given *Appareils*, then every device lists every command in `DEVS`, and the amp has a *Sound* submenu.
5. Given the sidebar, then TV / AMP / BD / ATV / SW are green when assumed on, Wi-Fi and HK dots show
   connection and pairing, and "IR n/m" with a bar shows while codes go out.
6. Given IR is idle, then the sidebar's bottom slot shows the battery %, with a bolt while charging.
7. Given an activity stopped elsewhere (Home, phone) while its screen is open, then the screen returns home.
8. Given no Wi-Fi, then every keyboard function works as before.
9. Menus never need the Fn key, and lists wrap around.

## Design notes

- Activities come first on the home screen, in the user's order: Musique, Film, Jeu, then Appareils and Fix.
- The screen shows status only. No helper footer, no "last sent" text, no mode label (removed at the user's request).
- The screen fonts are ASCII only: on-screen labels drop accents ("Cables") and use "-" instead of "·".
- Device labels in the sidebar use a bigger font: they are read at a glance from the sofa.
- Battery: the ADV only exposes the cell voltage, so the % is an estimate and charging is inferred. The shown %
  only rises while charging and only falls on battery, so it doesn't flicker. Thresholds are still being tuned.

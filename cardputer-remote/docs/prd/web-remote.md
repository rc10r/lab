# PRD — Phone web remote (V2)

Spec: [specs/web-remote.md](../specs/web-remote.md). Status: working on the iPhone since 2026-11-22, restyled
("Dune") 2026-11-23, battery badge 2026-12-05. The access token (AC7) is deferred; the full test plan isn't run yet.

## What & why

**Why.** The Cardputer keyboard is tiny, and HomeKit only covers activities, power, arrows/OK/back/play and
volume. Sound modes, direct device commands (eject, disc menu, Prog ±, HDMI input…) and fixing a desynced
device state were keyboard-only.

**What.** A mobile web page served by the Cardputer itself on the home Wi-Fi, opened from an iPhone home-screen
icon. No App Store app, no extra server.

## User stories

1. *As a user on the sofa,* I tap a home-screen icon and see which activity is on, which devices the remote
   thinks are on, and whether it is still sending a macro.
2. I start any activity, or All off, with one tap.
3. I get a remote pad (arrows, OK, back, play/pause, menu) that goes to the current activity's device, like
   the keyboard's remote mode.
4. I have volume +/− and mute always in reach; holding volume repeats it.
5. I can send any command the keyboard's Appareils menu offers, for every device, including the amp's Sound
   modes.
6. When a device didn't get a code, I run the same Fix flow as on the Cardputer from the phone (say what's
   wrong, the remote resends, I confirm), and I can answer its question on either side.
7. Whatever I do on the phone shows up on the Cardputer screen and in Home, and the other way round.
8. I see the Cardputer's battery level and whether it is charging. *(added 2026-12-05)*

## Acceptance criteria

- AC1 — The page opens from a home-screen icon in ≤ 2 s on the home Wi-Fi and shows the current state.
- AC2 — Every activity, All off, every routed remote key, volume ±/mute, every `DEVS`/`SUBS` command and every
  device's state fix can be triggered from the page. The command list comes from the firmware's tables, so a
  command added to `src/ui.h` appears on the page without editing the page.
- AC3 — A change made from the keyboard or HomeKit shows on the open page within 2 s; a change made from the
  page shows on the Cardputer screen and in Home the same way a keyboard action does.
- AC4 — Power for toggle-only devices (TV, Blu-ray, HDMI switch) and the Fix flow's power report take a target
  state (on/off), not a flip: sending the same request twice changes nothing the second time.
- AC5 — HomeKit keeps working while the page is open and polling: Home never shows "No response", and a Home
  action still sends IR within 1 s.
- AC6 — While the page polls, the keyboard and screen stay responsive (`loop()` stays under 50 ms, except
  while an IR frame is sent) and free heap never drops below 30 KB.
- AC7 — Only someone holding the access token can send commands; the token lives in `src/secrets.h`.
  *Deferred until the web remote is confirmed working; open on the LAN until then.*
- AC8 — Without Wi-Fi the Cardputer keyboard keeps working exactly as before.
- AC9 — The battery badge shows the same % and charging state as the Cardputer sidebar. *(added 2026-12-05)*

Measured so far (2026-11-22/23): heap ~120 KB free, minimum ~107 KB; `loopMaxMs` 4 ms polling, 34 ms with five
idle Safari sockets held; HomeKit pairings kept. AC6's numbers hold; the rest of the test plan is open.

## Out of scope

A native iOS app, widgets / Watch, access from outside the home network, HTTPS, editing activities from the page.

## Design notes

- The page is in French. The Cardputer's API strings stay short ASCII English; the page words them itself.
- The Cardputer's cost must stay minimal: polling, small JSON, CSS-only animations, page ≤ 12 KB gzipped.
- Icons over text buttons. One dark design ("Dune"): warm sand on cocoa, terracotta accent. No light theme.
- Remote first: while an activity runs the page opens on the pad; with everything off it shows the activity tiles.
- Design changes are made in the mock (`web/mock/`), against a simulated Cardputer, not on the device.

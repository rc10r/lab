# PRD — Fix flow (repair a device's state)

Spec: [specs/device-ui.md § Fix flow](../specs/device-ui.md#fix-flow). Status: implemented and verified on the
device (2026-11-22); also on the phone page.

## What & why

IR is one-way. A code can miss a device (someone walked in front, the device was busy, another remote was used).
The remote then believes the wrong state. For toggle-only devices (TV, Blu-ray, HDMI switch) the next activity
would send the toggle and make things worse. The Fix flow lets the user say what they see, and the remote
resends exactly what is needed and checks with the user.

It replaced an earlier flip-only "Fix device state" list (2026-11-22). The user asked for **one shared repair
flow for every device**, not a "wrong state" entry per device.

## User stories

1. As a household member, I open Fix from anywhere (a tile, the `f` key, Appareils → Fix, the phone's Dépannage tab).
2. I see each device with what it *should* be now (from the running activity, or off when none runs).
3. I say what's wrong in plain terms ("It's off", "Wrong input", "No sound"), not which code to send.
4. If the device is already as needed, the remote just updates its memory and sends nothing.
5. Otherwise it sends what's needed and asks "Is the TV on now?": *Yes* / *No, send again* / *Give up*.
6. I can resend the whole running activity in one action.
7. I can answer the question on the Cardputer or on the phone, whichever is at hand.

## Acceptance criteria

1. Given the TV remembered on and no activity, when I report "It's off", then nothing is sent and the remote
   remembers the TV off ("TV remembered off").
2. Given *Film DVD* running and the TV remembered on, when I report "It's off", then the TV toggle is sent and the
   question "Is the TV on now?" shows.
3. Given that question, when I answer *No, send again*, then the same code is sent again (a toggle is still right:
   the device didn't change). *Yes* remembers the target. *Give up* keeps the state I reported.
4. Given the amp needed and remembered on, then *Wrong input* and *No sound (muted?)* are offered; the switch
   offers *Wrong input*; the Blu-ray offers *Play/pause reversed* (state only, nothing sent).
5. Given an activity running, when I pick *Resend activity*, then its discrete codes and inputs are resent and
   no toggle is sent.
6. Fixing never changes the running activity, so the Home tile doesn't change.
7. A power report sent twice from the phone changes nothing the second time.

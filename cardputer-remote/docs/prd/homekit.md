# PRD — HomeKit & Siri

Spec: [specs/homekit.md](../specs/homekit.md). Status: paired and in daily use; some checks still open (below).

## What & why

The household already uses Apple Home. The remote shows up there as a native accessory, so activities work from
the Home app, the Control Center Remote and Siri, and from automations. No bridge or hub software is needed:
the Cardputer is the HomeKit accessory.

## User stories

1. As a household member, I see one **"Salon"** tile in Home whose inputs are the 7 activities. Picking an input
   starts that activity; turning the tile off runs All off.
2. As a household member, I open the Control Center Remote and the arrows, OK, back, play/pause and info drive the
   current activity's device. The iPhone volume buttons drive the amp.
3. As a household member, I say "Allume Film DVD" to Siri and the activity starts; "Éteins Film DVD" runs All off.
4. As a household member, an activity started on the Cardputer or the phone shows in Home (tile on, right input,
   right switch on).
5. As the owner, I pair the accessory once with a setup code and it keeps working across reboots and reflashes.

## Acceptance criteria

1. Given the accessory is paired, when I open Home, then one TV tile "Salon" shows, with the 7 activity names as
   inputs and no "Source d'entrée" placeholders. *(verified 2026-11-22)*
2. Given everything off, when I pick an input in the tile, then that activity starts on the Cardputer.
   *(verified 2026-11-22, all 7)*
3. Given an activity running, when I turn the tile off, then All off runs. *(open)*
4. Given the tile off, when I turn it on without picking an input, then the last activity starts (default *Film DVD*).
5. Given an activity running, when I use the Control Center Remote, then arrows, OK, back and ⓘ go to its device,
   and the volume buttons send amp volume. *(open)*
6. Given one switch per activity, when Siri or an automation turns one on, then that activity starts; turning the
   current one off runs All off. *(open)*
7. Given an activity started on the Cardputer, then Home shows the tile on, its input selected and its switch on.
   *(open)*
8. Home never shows "No response" while the Cardputer is on Wi-Fi. *(verified 2026-11-22, after turning Wi-Fi
   power save off)*

## Design notes

- The tile is the **living room**, not the TV: Musique activities leave the TV off but the tile is on.
- HomeKit names avoid "Apple TV" ("Film Apple", "Musique Apple"), so Siri doesn't confuse them with the real
  Apple TV. The Cardputer screen still says "Apple TV".
- Only the Salon tile gets the Control Center Remote. HomeKit allows one TV per accessory, and we don't use a bridge.
- Devices are not exposed as their own switches. Power for single devices lives on the Cardputer and the phone page.
- After a reboot or a reflash, Home shows "No response" for ~25 s while the Cardputer rejoins Wi-Fi. This is expected.

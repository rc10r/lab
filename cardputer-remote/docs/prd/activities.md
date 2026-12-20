# PRD — Activities

Spec: [specs/activities.md](../specs/activities.md). Status: implemented and verified on the devices (2026-11-22).

## What & why

An **activity** is what the user wants to do: listen to the Apple TV, watch a DVD, play on the Raspberry Pi.
Starting one sends an ordered sequence of IR codes across devices, with warm-up delays, so the room ends up in
the right state. This is the Harmony feature the project replaces.

## Activities

| Activity | TV | Amp input | HDMI switch | Source device | Arrows/OK/back go to |
|---|---|---|---|---|---|
| Musique · Apple TV | off | Video 3 | off | Apple TV on | Apple TV |
| Musique · Câbles | off | Video 2 | off | — | — (no remote keys) |
| Film · DVD | on | DVD | on, input 2 | BD player on | BD player |
| Film · Câbles | on | Video 2 | on, input 1 | — | TV |
| Film · Apple TV | on | Video 3 | on, input 3 | Apple TV on | Apple TV |
| Jeu · Raspberry Pi | on | Video 1 | on, input 4 | — | TV |
| Jeu · Câbles | on | Video 2 | on, input 1 | — | TV |
| All off | off | off | off | all off | — |

- Activities are grouped in three categories: **Musique** (sound only), **Film**, **Jeu**.
- Musique leaves the TV off. The Apple TV's sound reaches the amp by optical, so the switch stays off too.
- The amp is on in every activity. Volume and mute always go to the amp.
- Devices an activity doesn't need are turned off.
- The default activity is *Film DVD* (used when Home turns the tile on without picking an input).

## User stories

1. As a household member, I start any activity with one action, so the whole room is set up for it.
2. As a household member, I switch from one activity to another without devices already on being power-cycled.
3. As a household member, I turn everything off with one action (All off).
4. As a household member, the arrows, OK, back and play keys drive the device the activity uses, so I don't pick it.
5. As a household member, volume and mute always drive the amp, whatever the activity.
6. As a household member, I see that the remote is still sending codes, so I keep it pointed at the devices.
7. As the owner, a reboot of the Cardputer doesn't make it forget which devices are on.

## Acceptance criteria

1. Given everything off, when I start *Film DVD*, then the TV, amp, HDMI switch and BD player are on, the amp is on
   DVD and the switch on input 2.
2. Given *Film DVD* running, when I start *Film Apple TV*, then no power code goes to the TV or the switch, the BD
   player is turned off, the Apple TV is woken, and the amp and switch inputs change.
3. Given any activity, when I run All off, then every device the remote believes on gets its off code, and the
   amp and Apple TV always get their discrete off codes.
4. Given an activity whose remote device is the BD player, when I press an arrow, then the BD player's arrow code is
   sent (TV for Câbles / Raspberry Pi, Apple TV for Apple TV activities, nothing for Musique Câbles).
5. Given any state, when I press volume up, then the amp's volume-up code is sent.
6. Given a macro running, then the Cardputer sidebar and the phone page show progress (n of m codes) until it ends.
7. Given an activity running, when the Cardputer reboots, then it still knows the activity and each device's state.
8. Starting an activity is possible from the Cardputer, Home (tile input and switch), Siri and the phone page.

## Design notes

- Toggle-only devices (TV, BD player, HDMI switch) get a power code only when the remembered state differs.
  Discrete codes (amp on/off and input, switch input, Apple TV on/off) are always re-sent, so a missed code heals
  on the next activity start.
- Delays between codes are warm-up times (e.g. the amp needs ~3 s after power-on before it takes an input).
  They are first guesses and still to be tuned ([TODO](../../TODO.md)).
- Editing activities means editing the `ACTS` table and reflashing. That is fine for one living room.

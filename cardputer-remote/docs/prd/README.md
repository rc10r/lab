# PRD — Cardputer Remote (Harmony replacement)

## Contents

Feature PRDs (what and why):

- [Activities](./activities.md): one action sets up the whole AV system.
- [HomeKit & Siri](./homekit.md): the Home tile, Control Center Remote, Siri.
- [On-device remote](./device-ui.md): the Cardputer's screen, keyboard, remote mode and battery.
- [Fix flow](./fix-flow.md): repair a device the remote got out of step with.
- [Phone web remote](./web-remote.md): a home-screen web app served by the Cardputer.
- [IR control](./ir-control.md): every device command, verified codes, reach.

Specs (how): [Architecture](../specs/architecture.md) · [IR](../specs/ir.md) ·
[Activities](../specs/activities.md) · [HomeKit](../specs/homekit.md) · [On-device UI](../specs/device-ui.md) ·
[Web remote](../specs/web-remote.md). Reference: [IR codes](../ir-codes.md) · [Lessons learned](../lessons.md) ·
[Testing](../testing.md) · [Research](../research.md).

## Elevator pitch

A Harmony-style universal remote for one living room, built on an M5Stack Cardputer ADV. It drives every AV
device over IR, from its own keyboard, from Apple Home and Siri, and from a phone page.

## Problem & mission

- The living room was run by a Logitech Harmony. Logitech shut down its sync service in May 2025.
- The remote can no longer be reconfigured, and it never worked with Apple Home.
- Mission: a remote we own, can extend, and that plugs into Apple Home, with no cloud and no extra server.

## Target audience

- The household, in one living room. People who want "watch a film" to just work.
- The owner, who maintains the firmware, the codes and the HomeKit pairing.

## Goals & non-goals

**Goals**

- One action starts any activity (film, music, game) and leaves every device in the right state.
- The same activities from the Cardputer, the Home app, Control Center, Siri and the phone page.
- Every command of every device reachable from at least the Cardputer and the phone page.
- When IR misses a device, the user can repair it in a few taps, without walking to the devices.
- Every surface shows the same state at the same time.

**Non-goals**

- Learning IR codes on the Cardputer (it has no IR receiver).
- Real device state feedback (IR is one-way; state is assumed).
- Non-IR control (HDMI-CEC, network APIs). Revisit only if IR proves unreliable.
- Access from outside the home network, a native iOS app, cloud services.
- Editing activities without reflashing.

## User roles

| Role | Description | Access |
|---|---|---|
| Household member | Anyone in the home | Cardputer keyboard; Home app and Siri once invited to the Home; phone page on the home Wi-Fi |
| Owner | Maintains the remote | All of the above, plus flashing, Wi-Fi setup, HomeKit pairing code (`src/secrets.h`), serial CLI |

The phone page has no access control yet. Anyone on the home Wi-Fi can use it (see [web remote](./web-remote.md), AC7).

## Devices in scope

All controlled over **IR only**. Wiring (2026-11-21):

| Device | Model | Connections |
|---|---|---|
| TV | Philips 37PFL7662D/12 | always on **HDMI 2** = HDMI switch output |
| HDMI switch | AVIDGRAM HDMI 2.0, 4 in / 1 out | 1 free cable · 2 BD player · 3 Apple TV · 4 Raspberry Pi |
| Amplifier | Harman Kardon AVR-145 | Video 2 = free cable (analog) · Video 1 = Raspberry Pi (analog) · Video 3 = Apple TV (optical 2) · DVD = BD player (optical 1) |
| BD player | LG (remote AKB72975301) | |
| Apple TV | pre-4K model (exact model unknown); Apple TV 4K Gen 2 IR codes work | optical out → amp Video 3 (optical 2) |
| Raspberry Pi | — | not IR-controlled |

Video is routed by the HDMI switch, audio by the amp. The TV input never changes.

## Surfaces

1. **Cardputer keyboard and screen**: tile menus, remote mode, status sidebar. Works without Wi-Fi.
2. **Apple Home app**: the "Salon" TV tile (on/off, input = activity) and one switch per activity.
3. **Control Center Remote**: arrows, OK, back, play/pause, info; the iPhone volume buttons drive the amp.
4. **Siri**: "Allume Film DVD", "Éteins Salon".
5. **Phone web remote**: a page served by the Cardputer, saved to the iPhone home screen.

## Primary user journeys

1. **Watch a film.** Pick *Film → DVD* (Cardputer, Home or phone). The TV, amp, switch and player come on, on the
   right inputs. The remote keys now drive the player.
2. **Something didn't switch.** Open *Fix*, pick the device, say what's wrong. The remote resends the codes and
   asks whether it worked.
3. **Go to bed.** "Éteins Salon", the Home tile, or *Stop*. Everything turns off.

## Design principles

**Emotional thesis:** feels like the old Harmony on its best day: one press, and the room is ready.

**UI principles**

- **Activities first.** Users pick what they want to do, not which device to switch on.
- **One state, every surface.** A change made anywhere shows on the Cardputer, in Home and on the phone page.
- **Prefer discrete codes; track toggles.** Use discrete on/off and input codes when they exist. Toggle-only
  devices (TV, Blu-ray, HDMI switch) still take part in activities and All off; the remote remembers their state.
- **One power entry for toggle-only devices.** A single "Power" command, no on/off/toggle variants that all send
  the same code.
- **One shared repair flow.** Drift is fixed in one Fix flow for every device, not a "wrong state" entry per device.
- **Self-healing over clever.** Re-sending discrete codes is cheap; never power-cycle a device already on.
- **Idempotent remote requests.** A repeated request from the phone must not flip a device back.

**Voice & tone**

- Plain, short, concrete. The Cardputer speaks short ASCII English (its fonts have no accents: "Cables").
  The phone page is in French. Activity names keep their French accents in Home ("Musique Câbles").
- Onboarding: "Booting..." then "PAIRED". Success: "TV fixed". Error: "Hors ligne — CardputerIR.local:8080 injoignable".

**Accessibility**

- Phone page: touch targets ≥ 48 px, no horizontal scroll, animations off under `prefers-reduced-motion`.
- Cardputer: device states as text labels as well as colour; the bigger font is kept for the device labels.

## Phased roadmap

- **V0** (done 2026-11-21): IR for the TV and Blu-ray from the keyboard and HomeKit.
- **V1 — Activities** (done 2026-11-22): 7 activities, HomeKit "Salon" tile, tile UI, Fix flow, all codes verified.
- **V2 — Phone web remote** (working 2026-11-22, redesigned 2026-11-23): see [web-remote.md](./web-remote.md).
- **V2.x** (2026-11-22 → 2026-12-05): battery level and charging indicator on the Cardputer and the phone page.
- **Next:** finish the HomeKit checks, the web remote's access token, IR range (booster pod), permanent mounting.
- **Ideas, not planned:** Harmony 555 retrofit as a battery IR remote ([retrofit-harmony](../../retrofit-harmony/README.md)).

Open work is tracked in [TODO.md](../../TODO.md).

## Risks & open questions

Ranked by impact.

1. **IR reach.** One built-in LED, ~3–5 m, line of sight. If one spot can't see every device, build the
   [IR booster pod](../../hardware/ir-booster/README.md).
2. **Toggle-only power drifts.** The TV, Blu-ray and HDMI switch only have a power toggle. A missed code desyncs
   the assumed state. Mitigated by tracking state and the Fix flow.
3. **HDMI-CEC fights macros.** The Apple TV can power the TV over CEC and desync it. CEC should be off on the
   Apple TV and on the TV (Philips EasyLink); not confirmed yet.
4. **Power.** Wi-Fi is always on, so the 1750 mAh battery lasts hours. The Cardputer needs permanent USB power.
5. **HomeKit edge cases.** Tile off, Control Center keys and Siri switches are implemented but not all verified.
6. **Remote access** and automations need a HomeKit home hub (HomePod or Apple TV).

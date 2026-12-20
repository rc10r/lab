# Spec — On-device UI, Fix flow, battery

PRDs: [device-ui.md](../prd/device-ui.md), [fix-flow.md](../prd/fix-flow.md). Code: `src/ui.h`.
Mock: [docs/ui-mock/index.html](../ui-mock/index.html) (design it there first).

## Screen

- LCD ST7789V2, 240×135, **`setRotation(0)`** on the ADV (rotation 1, usual on the original Cardputer, comes
  out 90° clockwise). Everything is drawn into a 16-bit `M5Canvas` (~64 KB) and pushed at once: no flicker.
- The canvas has no parent at static init (the display object doesn't exist yet). Creating it too early crashed
  the first draw and boot-looped the board.
- Fonts are ASCII only: no accents ("Cables"), no "·" ("on - DVD").
- Layout: title (yellow, 15 px) on the left, tiles or a list or the remote screen under it; a 46 px status
  sidebar on the right.
- Redraws happen only when `screenDirty` is set; each redraw bumps `webSeq` for the phone page.

## Sidebar

- Wi-Fi dot, "HK" dot (paired / HomeSpan status).
- TV / AMP / BD / ATV / SW in FreeSans 9pt, green when assumed on. Inputs aren't shown (they don't fit; the
  running activity implies them).
- Bottom slot: "IR n/m" + progress bar while the queue runs; otherwise the battery (cell icon, %, bolt while charging).

## Screens

`Screen {HOME, CAT, ACT, DEVICES, DEV, SUB, FIX, FIXDEV, CONFIRM}` on an 8-deep stack (`stk`, `push`, `back`, `backTo`).

| Screen | Content |
|---|---|
| HOME | Tiles: Musique, Film, Jeu (with the running source as subtitle), Appareils, Fix |
| CAT | The category's sources (≤ 3) + Retour. Picking one starts it, opens ACT in remote mode |
| ACT | Menu mode tiles: Remote, Changer, Appareils, Fix, Stop. Remote mode: the remote screen |
| DEVICES | The 5 devices, Fix, All off |
| DEV / SUB | A device's commands from `DEVS` (amp → Sound submenu from `SUBS`) |
| FIX / FIXDEV / CONFIRM | The Fix flow, below |

- Tile grids have 2 or 3 columns and wrap around; lists wrap around and scroll (9 visible rows).
- A toast replaces the title for 2.5 s ("TV fixed").
- If the activity is stopped elsewhere while its screen is open, the UI goes home.
- The first screen is drawn at the end of `setup()`, before Wi-Fi joins.

## Keys

| Key | Menu mode | Remote mode |
|---|---|---|
| `;` `.` `,` `/` | up / down / left / right (lists: `,` back, `/` select) | arrows → device |
| Enter | select | OK |
| `` ` `` (esc), Del | back | Back |
| Space | → remote mode (when an activity runs) | → menu mode |
| `p` `i` `h` | — | play/pause · info · home/menu |
| `=` (or `+`) `-` `m` | amp volume + / − · mute | same |
| `f` | open Fix | same |

No key needs Fn. One frame per key press (no auto-repeat yet).

## Fix flow

Repairs one device after an IR code didn't reach it. Entry: the **Fix** tile on HOME and ACT, `f` anywhere,
Appareils → Fix, and the phone page's Dépannage tab (`/api/fix/*`).

1. **Device list (FIX).** Each row shows what the context *needs*: the running activity's target, or off when
   none runs ("on - DVD", "on - in 2", "off"). With an activity running, a last row **Resend activity** re-runs
   `startActivity()` (discrete codes and inputs; toggles untouched) and toasts "Activity codes resent".
2. **What's wrong? (FIXDEV).** The power row states the opposite of what the remote remembers ("It's off" /
   "It's on"). Picking it records that as the real state, then:
   - real = needed → nothing sent, just remembered (toast "TV remembered off");
   - real ≠ needed → send what reaches the needed state (toggle code, or discrete on/off; turning the amp or the
     switch on also re-sends its input), then CONFIRM.

   Extra rows:

   | Device | Row | Shown when | Sends | Then asks |
   |---|---|---|---|---|
   | Amp | Wrong input | needed on, remembered on | the activity's amp input | "Is the amp on DVD now?" |
   | Amp | No sound (muted?) | needed on, remembered on | `AMP_MUTE` (toggle, not tracked) | "Is the sound back?" |
   | HDMI switch | Wrong input | needed on, remembered on | the activity's switch input | "Is the switch on input 2 now?" |
   | Blu-ray | Play/pause reversed | remembered on | nothing, flips `dvdPlaying` | — |

   TV and Apple TV only have the power row (the TV input is fixed; the Apple TV codes are discrete).
3. **Did it work? (CONFIRM).** "Yes, it's fixed" → remember the target, back to the list, toast. "No, send again"
   → re-send the same codes (`tries++`; a toggle is still right: the device didn't change). "Give up" / Back →
   keep the state the user reported. While the queue runs the question reads "Sending…".

- `FixJob {dev, opt, target, tries}` holds the pending job. A power target "on" always has an activity.
- Fixing never changes `st.act`, so the HomeKit tile is unaffected.
- A pending confirmation is defined as "the Cardputer is on CONFIRM": the phone page shows the same question and
  either side can answer it.

## Battery

The ADV has no fuel gauge and no charger-status or VBUS pin. All there is: the cell voltage on the G10 ADC
(divider ×2), via `M5Cardputer.Power.getBatteryVoltage()`. M5Unified's `isCharging()` knows nothing on the ADV.

- **Sampling.** Every 2 s, and only while no IR is going out (the LED load sags the voltage). Median of 5 reads
  (drops Wi-Fi-burst spikes). Readings outside 2.5–4.5 V are ignored.
- **Smoothing.** Two EMAs: fast (~6 s) for steps and trend, slow (~40 s) for the shown level.
- **Level.** Linear 3.3 V → 0 %, 4.15 V → 100 %.
- **Charging, inferred:**
  - a USB host on the port (`HWCDC::isPlugged()`): charging. A computer therefore always reads as charging, even full;
  - otherwise a jump of ≥ `BAT_STEP_MV` (50 mV) within ~10 s = plugged / unplugged;
  - otherwise a rise or fall of ≥ `BAT_TREND_MV` (6 mV) over 2 min (12 fast-EMA samples, one per 10 s) =
    charging / discharging. This catches a charge whose plug-in jump was missed: plugging in can reboot the
    board (seen on the wall charger), and a charger plugged before boot has no jump at all. Expect ~2 min;
  - an inferred charge (not a USB host) ends when the voltage stops rising (trend ≤ 1 mV) below `BAT_CV_MV`
    (4150 mV). Above it the cell can sit flat in the constant-voltage phase while still charging.
- **While charging** the level is read from the voltage minus `BAT_CHG_LIFT` (60 mV); ≥ `BAT_FULL_MV` (4180 mV)
  shows 100 %.
- **No flicker.** The shown % only rises while charging and only falls on battery (unless the reading is > 5
  points above, e.g. after a missed charge).
- **Rebase.** When the trend reveals a charge, the % is re-read once with the lift taken off. The readings
  before it counted the lift as charge; without this one-off correction down, the % sat at the first high
  reading instead of climbing.
- **Tuning.** A `[batt] mv= fast= slow= step= trend= host= chg= pct=` serial line every 30 s. Measured: on the
  Mac's USB +24 mV in 30 s; on a wall charger near full ~+5 mV/min (+10 over 2 min). The thresholds are still
  first guesses.
- The same values go to the phone page (`batt` in `/api/state`).

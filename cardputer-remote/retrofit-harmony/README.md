# Harmony 555 retrofit — research notes

Status: **idea / research only** (2026-11-22). Nothing built.

Goal: reuse the shell, keypad and IR window of a Logitech Harmony 555 (no longer syncable) and put an
ESP32-based board inside that runs the Cardputer remote's IR logic (activities, IR step queue, codes,
persisted assumed state).

**Scope decision:** the retrofit does **not** need HomeKit / Wi-Fi. It's a standalone, battery-powered IR
remote. HomeKit stays with the Cardputer (or is dropped).

## Why dropping Wi-Fi makes it easy

- HomeKit needs Wi-Fi always on (~80–120 mA), which would empty 4×AA in a day or two. Without it the radio stays
  off and the remote can sleep between key presses.
- ESP32-S3 **light sleep** (~0.25 mA order, RAM kept, instant wake) → roughly a year or more on AAs.
  Deep sleep (~10–20 µA) adds a reboot delay on each key press, which you'd probably notice.
- Keep the 4×AA holder plus a low-quiescent regulator (~1 µA idle) for 3.3 V. No LiPo or charger needed.
  Keep a USB port or test pads for flashing.
- Wake on key press: put the keypad matrix columns on wake-capable GPIOs (S3: GPIO 0–21) with pull-ups,
  drive the rows low, and wake when any column goes low.
- The screen must be off (or very low power) while sleeping: a small OLED that's switched off, a memory-in-pixel
  LCD, or a TFT whose backlight times out after a few seconds.
- Keep an **ESP32-S3**, not a lower-power chip: the IR code, codes table, activity logic and storage port unchanged.
- **State caveat:** if both the Cardputer (HomeKit) and the retrofit are in use, each tracks its own assumed
  state for toggle devices, and they'll drift apart. The shared state-fix menu covers this, or use only one day to day.

## Firmware impact

- Reuse: activities, IR step queue, `codes.h`, assumed-state storage.
- Drop: HomeSpan, Wi-Fi setup, `setVal()` sync.
- Add a small hardware layer: keypad-matrix input (instead of the M5Cardputer keyboard), a sleep manager, and
  a screen driver (instead of M5GFX on the Cardputer).
- The UI gets simpler: the 555 has dedicated vol/ch/nav/number/activity buttons, so no menu shortcuts are needed.

## What's inside a Harmony 555 (from repair sources)

Source: ButtonWorx 510–555 repair kit page (see Sources). I found no teardown with photos of the 555 itself.

- **The buttons use two kinds of contact:**
  - Most buttons: rubber keys with conductive pads onto gold-plated contacts on the board. The repair kit
    sticks copper-nickel pads onto the rubber.
  - **Metal snap domes** (small spring-metal discs) for Volume, Channel, Arrows, OK, Activities and Glow, held
    down by a **white film covering the whole contact area**.
- The **LCD is soldered to the main board** and holds a **1.5 mm light pipe** in place. ButtonWorx says the
  white film can't be peeled off without damaging the LCD.
- The case **can be opened without damage**: reviewers (one with a 555) say the ButtonWorx video shows how to
  open it and move the LCD aside. Video not located yet; that's the next thing to find.
- Snap domes may only need Deoxit **Gold** if they get hard to press (other Deoxit types are said to
  corrode the gold plating).
- Power: 4×AA. Mini-USB for sync. No charging cradle.
- General Harmony pattern (other models, iFixit/Instructables): small Phillips screws, often hidden under
  stickers or in the battery bay, then plastic clips around the edge (open with a guitar pick/spudger, not
  metal). Watch for ribbon cables.

## The closest prior work: "Modernize Harmony 880" (hackaday.io, user mulcmu)

Almost exactly the custom-PCB option, on the 880 (bigger sibling, rechargeable, colour screen).

- Custom board with the original outline: **ESP32-S3 module**, an MSP430 for low-power work (the builder
  first tested button-matrix scanning on it), a **Waveshare 2.0" TFT** replacing the LCD (the hard part was
  removing it from its carrier board without damage), and the original **snap domes on tape**.
- **The board had to be 0.8 mm thick** for the case to snap shut.
- The case's screw posts hit components on the underside (IR receiver, light sensor) → modified the case,
  and added keep-out zones on the next board.
- 3D-printed dome alignment jig: placed the domes fine but was too thick for the buttons to work properly.
- **IR output was weak** at 80 mA (barely visible on a camera, while the stock LEDs look bright). The builder
  planned 300–500 mA pulses or different LEDs. → Size our IR driver (transistor/MOSFET, pulsed current) for
  that from the start.
- Button-matrix noise: pressing 4 or 7 triggered phantom presses → plan pull-ups and debounce carefully.
- Software notes: TFT_eSPI init panic and a USB serial lock-up fixed by moving to a newer arduino-esp32 2.0.x;
  their IR library didn't support arduino-esp32 v3 at the time (we're on 3.3.x — check our IR library).
  LVGL + EEZ Studio for the UI.
- Status: third prototype board (Alpha3) built mid-2024. No design files published on the project page.
- The original 880 used a ball-in-cage tilt sensor to wake on pickup. Optional nice-to-have for us.

## Options

1. **Brain transplant (cheap first step).** Keep the original PCB and keypad. Remove or isolate the original
   chip, and wire the matrix rows/columns + IR LED drive to a small ESP32-S3 board (e.g. Seeed XIAO ESP32S3,
   21×17.5 mm). De-soldering the LCD is unavoidable if we replace the screen; the snap domes stay on the
   original board. Tests fit, keypad, IR range and battery life.
2. **Custom PCB.** Scan the original board (flatbed) → outline, screw holes, pad positions in KiCad. Gold-plated
   (ENIG) contacts in the original pattern, snap domes reproduced (domes + tape), ESP32-S3 module, IR driver
   for 1–2 LEDs, low-Iq regulator, original battery contacts, and probably a **0.8 mm** board. Order ~5
   assembled boards (JLCPCB etc., ~$30–80).

Screen idea: the Cardputer's panel (1.14" 240×135 ST7789) is sold on its own. If it fits behind the 555's
window, the display code ports almost unchanged. **Measure the window first.**

## Next steps if we take this on

1. Find the ButtonWorx 510–555 video (how to open the case, LCD/film layout).
2. Open the 555: photograph both sides of the board, identify the MCU, count matrix lines, measure the LCD
   window and space in the battery bay.
3. Decide: brain transplant first vs. straight to a custom PCB.
4. Split the firmware into a core plus a hardware layer (Cardputer vs. "harmony" build target).

## Related projects

- **OMOTE**: open-source ESP32 universal remote with its own case — https://github.com/CoretechR/OMOTE
- **harmony-decompiler**: GitHub project collecting Harmony 555 config/firmware samples, possibly useful to
  get IR codes out of the original remote — https://github.com/trelowney/harmony-decompiler (issues #46, #48)
- **concordance / libconcord**: open-source Harmony programmer. Unclear whether it still works with the 555
  (configs were generated by Logitech's software). Not verified.

## Sources

- ButtonWorx — Logitech Harmony 510-555 Button Repair: https://buttonworx.com/logitech/177-logitech-harmony_500_550.html
- ButtonWorx kit on eBay: https://www.ebay.com/itm/265801281166
- Hackaday.io — Modernize Harmony 880: https://hackaday.io/project/185926-modernize-harmony-880
  - Logs: https://hackaday.io/project/185926/logs
  - Alpha PCB built: https://hackaday.io/project/185926-modernize-harmony-880/log/209456-alpah-pcb-built
  - Alpha2 PCB: https://hackaday.io/project/185926-modernize-harmony-880/log/229849-alpha2-pcb
- iFixit — Harmony One teardown: https://www.ifixit.com/Teardown/Logitech+Harmony+One+Teardown/12294
- iFixit — Harmony 650 motherboard replacement: https://www.ifixit.com/Guide/Logitech+Harmony+650+Motherboard+Replacement/56424
- Instructables — Harmony One teardown: https://instructables.com/Logitech-Harmony-One-teardown

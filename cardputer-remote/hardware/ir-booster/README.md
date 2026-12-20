# IR booster pod (Grove port)

A clip-on IR emitter for the Cardputer ADV. The built-in LED on GPIO 44 reaches about 3–5 m. This pod drives
four high-power 940 nm LEDs (two narrow SFH 4544 in the middle, two TSAL6200 fanned ±15° on the outside) from the Grove port. Expect 8–10 m+ with wall bounce.

Files:

| File | What |
| --- | --- |
| [`schematic.svg`](./schematic.svg) | Wiring diagram |
| [`enclosure.scad`](./enclosure.scad) | Parametric OpenSCAD model (tray + head, lid) |
| `tray.stl`, `lid.stl` | Printable exports of the defaults |
| [`renders/`](./renders) | Assembly and tray previews |

![schematic](./schematic.svg)

## Parts list

**Status (2026-12-05): ordered, waiting for delivery.** Not built yet.

Ordered from [Reichelt](https://www.reichelt.com/fr/fr/), which ships to France (DPD €7.90). The Reichelt article numbers are
in the table. Quantities include spares.

| Ref | Part | Reichelt # | Buy | Notes | € each |
| --- | --- | --- | --- | --- | --- |
| D1, D3 | Osram **SFH 4544**, 940 nm, 5 mm, ±10°, 550 mW/sr @100 mA | `SFH 4544 OSO` | 4 | Narrow beam, centre pair, reach | 0.33 |
| D2, D4 | Vishay **TSAL6200**, 940 nm, 5 mm, ±17° | `TSAL6200` | 4 | Wider beam, outer pair (angled ±15°) | 0.20 |
| Q1 | **BC337-40** NPN, TO-92 | `BC 337-40` | 5 | 800 mA Ic, hFE ≥ 250. Flat side front: C B E | 0.06 |
| R1, R2 | 15 Ω metal film | `METALL 15,0` | 4 | ≈125 mA per LED string | 0.07 |
| R3 | 150 Ω metal film | `METALL 150` | 4 | Base drive ≈16 mA from G2 | 0.07 |
| R4 | 10 kΩ metal film | `METALL 10,0K` | 4 | Base pull-down (Q1 off during boot) | 0.07 |
| C1 | 470 µF 10 V radial electrolytic | `FM-A 470U 10` | 2 | Supplies the current peaks | 0.27 |
| C2 | 100 nF ceramic, 2.54 mm pitch | `X7R-2,5 100N KOM` | 5 | Decoupling | 0.05 |
| J0 | Grove → male jumper cable, pack of 5 | `GRV 4PIN2JUMPER` | 1 | One for the breadboard test, one cut for the perfboard | 2.22 |
| — | Tinned copper wire, Ø 0.6 mm, 40 m | `ZINN 0,6-40M` | 1 | Underside links on the perfboard | 8.47 |
| — | Perfboard, pad per hole, 50 × 100 mm | `H25PR050` | 2 | Cut a 30 × 5-hole strip (76 × 14 mm) | 1.33 |
| — | Breadboard: comes with `ARD KIT PARTS01` (400 holes) | — | — | For the breadboard test, see below | — |
| — | M8 steel washers (16 mm OD) ×2, M2 × 6 self-tapping screws ×4 | — | — | Hardware store | — |
| — | 3D print: `tray.stl`, `lid.stl` (PETG or PLA) | — | — | ~25 g | — |

The booster parts come to about €9. Solder, heat-shrink and glue are assumed.

> The first version of this design used the TSAL6400 (±25°) for the outer pair. Reichelt doesn't stock it, so the
> pair is now SFH 4544 (narrow, ~7× the intensity) in the middle and TSAL6200 on the outside. The LEDs drop about
> the same voltage, so the resistor values are unchanged.

## Wiring

Connections, net by net (the schematic above shows the same thing):

| Net | Connects |
| --- | --- |
| **+5V** | Grove red · R1 top · R2 top · C1 + · C2 |
| **GND** | Grove black · Q1 emitter · R4 bottom · C1 − · C2 |
| **IR_TX** | Grove yellow (G2) · R3 |
| **BASE** | R3 · R4 top · Q1 base |
| String A | R1 → D1 anode, D1 cathode → D2 anode, D2 cathode → **COLL** |
| String B | R2 → D3 anode, D3 cathode → D4 anode, D4 cathode → **COLL** |
| **COLL** | D2 cathode · D4 cathode · Q1 collector |
| n/c | Grove white (G1) |

Grove colours per M5Stack's pin map: black GND, red 5V, yellow **G2**, white G1.

- **G2 high = LEDs on.** HomeSpan's `RFControl` drives the pin high for marks, so no inversion is needed.
- **Currents:** each string (5 V − 1.5 V − 1.35 V − 0.25 V) / 15 Ω ≈ 125 mA peak, ≈ 250 mA total, averaging ~85 mA during a burst
  (38 kHz carrier, ⅓ duty), and nothing between frames. C1 covers the peaks so the Cardputer's 5 V boost
  converter doesn't dip. The LEDs are well inside their 1 A pulse rating.
- **G1 is free.** It's a spare for an IR receiver later (a TSOP38238 needs a 3.3 V supply here, since the
  ESP32-S3 pins aren't 5 V tolerant).

## Breadboard test (before soldering)

Use the 400-hole breadboard from `ARD KIT PARTS01` and one `GRV 4PIN2JUMPER` cable. The Grove plug goes into the
Cardputer and the male pins go into the breadboard: red to the + rail, black to the − rail, yellow to a free
column, white left unplugged.

1. Build the schematic as drawn, with the LEDs straight in the breadboard. Use short leads for C1, right across the rails.
2. Flash with `IR_PIN` set to 2. Look through a phone camera: all four LEDs should flash when you press a key.
3. Range test: point at the TV from across the room, then from the far end of the flat. Compare with `IR_PIN` 44
   (the built-in LED) to see the gain.
4. Optional: try 22 Ω for R1 and R2 (less current, less heat) or 10 Ω (more reach) and keep whatever works.

## Perfboard layout

![perfboard](./perfboard.svg)

A 30 × 5-hole strip (76 × 14 mm) cut from `H25PR050`. It lies flat on the head floor with row A against the LED
wall. Coloured lines are on the underside: run a bare tinned wire along each one, or use solder bridges for the short ones.

| Part | Holes |
| --- | --- |
| D2 (TSAL6200, outer left) | anode A3, cathode A4 |
| D1 (SFH 4544, centre left) | anode A11, cathode A12 |
| D3 (SFH 4544, centre right) | cathode A19, anode A20 |
| D4 (TSAL6200, outer right) | cathode A27, anode A28 |
| R1 15 Ω, upright | A2 – B2 |
| R2 15 Ω, upright | A29 – B29 |
| Q1 BC337, legs in a column, flat side facing right | C15 (C), D15 (B), E15 (E) |
| R3 150 Ω, lying | D16 – D20 |
| R4 10 kΩ, upright | D14 – E14 |
| C1 470 µF, upright (+ toward the LEDs) | + D8, − E8 |
| C2 100 nF | D11 – E11 |
| Grove pigtail | red D12, black E12, yellow D21, white cut |
| Top-side insulated jumper | C13 → C17 (hops over Q1's collector) |

The LEDs lie flat with their leads bent 90° down into row A. Push them through the front-wall holes before
soldering, then fit the board.

## Enclosure

![assembly](./renders/assembly.png)

![tray](./renders/tray.png)

A 3 mm **tray** sits under the far half of the Cardputer. Two steel washers glued into pockets let the
Cardputer's own base magnets hold it, and 4 mm side lips stop it sliding sideways. Past the Cardputer's top
edge sits the **head**, 88 × 20 × 22.6 mm, flush with the Cardputer's top face:

- front face: 4 × Ø5.15 LED holes at 20 mm pitch, the outer two yawed ±15°. Push the LEDs in from inside;
  the flange stops them.
- back wall: 12 × 8 mm slot for the Grove cable.
- inside: 60 × 14 mm perfboard flat on the floor, LEDs on bent leads. C1 lies down or stands at the left end.
- top: 2 mm lid on four M2 bosses.

The 14 mm **gap** between the Cardputer and the head keeps the top-edge ports reachable and gives the Grove
cable room to loop down.

Everything is parametric. **Measure before printing**, because these are guesses:

- `washer_pos`: hold a washer under the Cardputer to find its magnets, then move the pockets there.
- `grove_slot_x`, `cable_gap`: where the Grove (and USB-C, if it is on the top edge) sit. Widen `cable_gap`
  if a USB-C plug needs to fit while the pod is on.
- `fit`: lip clearance. 0.4 mm suits a typical FDM printer.

```fish
# re-export after changing parameters (OpenSCAD.app from the openscad@snapshot cask)
set -l scad /Applications/OpenSCAD.app/Contents/MacOS/OpenSCAD
$scad -D 'part="tray"' -o tray.stl enclosure.scad
$scad -D 'part="lid"' -o lid.stl enclosure.scad
```

## Assembly order

1. Print the tray and lid. Dry-fit the Cardputer and the washers.
2. Glue the washers in, with the Cardputer on top so they seat where its magnets pull.
3. Build the board from the perfboard layout above, then pass the Grove pigtail through the back-wall slot.
4. Push the four LEDs through the front holes, bend their leads down to the board and
   solder them. The **long lead is the anode**, which goes towards the resistor.
5. Before closing: plug into Grove, set `IR_PIN` to 2, and send a code. A phone camera should show all four
   LEDs flashing.
6. Screw the lid on.

## Firmware change

In `src/main.ino`:

```cpp
#define IR_PIN    2       // Grove G2 → IR booster pod (built-in LED was 44)
```

Once nothing uses GPIO 44, the USB-CDC note in `platformio.ini` no longer matters, but it does no harm.

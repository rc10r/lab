# Spec — IR transmit, codes and capture

PRD: [ir-control.md](../prd/ir-control.md). Code table: [ir-codes.md](../ir-codes.md). Code: `sendIR()`, `enqueue()`,
`runQueue()` in `src/main.ino`; codes in `src/codes.h`.

## Hardware

- Built-in 940 nm LED on **GPIO 44** (`IR_PIN`), ~3–5 m, line of sight. GPIO 44 is UART0 RX, hence USB CDC on boot.
- No IR receiver on the Cardputer ADV.
- Optional [booster pod](../../hardware/ir-booster/README.md) on Grove G2: set `IR_PIN` to 2. `RFControl` drives
  the pin high for marks, which turns the pod's transistor on; no inversion needed.

## Code representation

- `struct IRCode { Proto p; uint8_t a0, a1, c0, c1; }`: address and command bytes **in Flipper-IRDB `.ir` file
  order**, so codes paste in without conversion.
- NEC uses `a0` / `c0` and sends their inverses. NECext sends `a0 a1 c0 c1` as is. SIRC20 address = `a0 | a1 << 8`.
- `NO_CODE` (`P_NONE`) marks a missing code; `enqueue()` logs "(no code)" and sends nothing.

## Encoders (`sendIR`)

`RFControl(pin)` on the 1 MHz ref clock: 1 tick = 1 µs. `enableCarrier(freq, 0.33)`, `phase()` builds the pulse
train, `start(cycles, 1)` sends it.

| Protocol | Carrier | Frame | Repeats |
|---|---|---|---|
| NEC / NECext | 38 kHz | 9000/4500 header, 32 bits LSB-first (560 mark; 1690 / 560 space), stop mark | 1 NEC repeat code (9000/2250/560) on a 110 ms period |
| Samsung32 | 38 kHz | 4500/4500 header, address sent twice, 32 bits (550; 1650 / 550) | 1 repeat 46 ms later (header + "1" bit + stop), then 145 ms gap |
| Sony SIRC 12/15/20 | 40 kHz | 2400 header, LSB-first, 45 ms frame | frame sent 3 times (`cycles = 3`) |
| RC5 / RC5X | 36 kHz | Manchester, 889 µs half-bit, toggle bit flipped per press | none; 100 ms gap |

- **Repeats (`IR_REPEATS 1`).** A real short key press sends a frame and one repeat. Some devices ignore a lone
  frame for some keys: the HK amp's volume and mute did nothing until the repeat was added.
- **RC5X.** The second start bit is the inverted command bit 6. Flipper stores RC5X commands without the +64
  offset, so RC5X always sends start bit 2 = 0. Otherwise RC5X "Up" (`0x10`) would be RC5 "Volume +" (`0x10`).
- **Long spaces.** RMT items hold 15-bit durations, so `space()` splits gaps over 30 000 µs.
- `sendIR` only starts the RMT; the frame plays out in hardware.

## Step queue

- `enqueue(code, label, waitMs = T_GAP)` appends to a 32-step ring (`QN`). `runQueue()` in `loop()` sends one step
  when its predecessor's wait is over, then waits `waitMs`. HomeSpan, the web server and the keyboard keep
  running while a macro plays.
- Labels are copied into `Step.label[28]`: callers pass temporary buffers.
- `qTotal` / `qDone` count the current batch (reset when a new step arrives on an idle queue). They drive the
  "IR n/m" bar and the web `busy` / `qDone` / `qTotal`.
- A full queue drops the step and shows "queue full!". The web volume endpoint refuses (429) when ≥ 4 steps are queued.
- Every send logs `[ir] <label> p=<proto> <a0> <a1> <c0> <c1> sent` on serial.

| Delay | ms | After |
|---|---|---|
| `T_GAP` | 150 | any frame (default) |
| `T_TV_ON` | 1500 | TV power-on |
| `T_AMP_ON` | 3000 | amp power-on, only when the amp was off (the AVR-145 ignores inputs right after power-on) |
| `T_DVD_ON` | 500 | Blu-ray power-on |
| `T_SW_ON` | 1000 | HDMI switch power-on (a guess) |

All delays are first guesses, to be tuned on the devices.

## Where the codes come from

| Device | Source |
|---|---|
| TV Philips 37PFL7662D/12 | IRDB `Philips_32PFL7962D12.ir` (sibling model, RC5 system 0) |
| Amp HK AVR-145 | IRDB `Harman_Kardon_AVR130.ir` + converted CSV files. The CSV lists the 2nd command byte as `00`; it is `~c0` |
| Blu-ray LG | IRDB `LG_BD690.ir` (Samsung32, address `2D`) |
| Apple TV | IRDB `Apple_TV_4K_Gen2.ir` (discrete on/off) |
| HDMI switch AVIDGRAM | Read from its own remote with `mce_learn.py`; no IRDB file, four generic sets failed |

Verification status per code: [ir-codes.md](../ir-codes.md). Keep it in sync with `src/codes.h`.

## Capturing a missing code

1. Plug a Windows Media Center USB IR receiver (Philips IR605A/Q, enumerates as Formosa21 `147a:e03e`) into the Mac.
2. In `learn-ir-codes-with-harmony/`: `uv run mce_learn.py --monitor`, then press the buttons ~30 cm away.
3. Each press prints the NEC/NECext bytes and a `codes.h` literal. Map buttons by press order, or run without
   `--monitor` to name them.
4. Add the code to `src/codes.h` and `docs/ir-codes.md`, then to a command table in `src/ui.h`.

The receiver demodulates, so the carrier isn't measured (38 kHz assumed). The decoder drops lone ~150 µs noise blips.
The Harmony 555 route (`harmony_learn.py` via libconcord) is a fallback that was never needed.

## Never send

The HDMI switch remote's "IR on/off" key (NEC `00 17`) disables the switch's IR receiver. It is deliberately not in
`codes.h`.

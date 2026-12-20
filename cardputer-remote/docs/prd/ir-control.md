# PRD — IR control (codes, coverage, reach)

Spec: [specs/ir.md](../specs/ir.md). Code table: [docs/ir-codes.md](../ir-codes.md).
Status: every code used is verified on the real devices (2026-11-22). Reach is the open risk.

## What & why

Everything goes out over IR from one LED. The remote is only as good as its codes and its reach: a wrong code
does nothing, a missed code desyncs the assumed state. The Cardputer has no IR receiver, so codes come from
public databases or are read from the original remotes on a computer.

## User stories

1. As a household member, every button I use on the original remotes has an equivalent on the Cardputer and the
   phone page (power, inputs, navigation, playback, volume, sound modes, eject, disc menu, Prog ±).
2. As a household member, the codes work from where I sit.
3. As the owner, when a code is missing, I can read it from the device's own remote and add it to the firmware
   without converting formats.
4. As the owner, I know which codes are verified, which were tried and failed, and which must never be sent.

## Acceptance criteria

1. Given each device, every command listed in `src/ui.h` makes the device respond (verified 2026-11-22, except the
   amp's DTS and Night modes, left out of the menus).
2. Given a code in Flipper-IRDB `.ir` format, it can be pasted into `src/codes.h` as
   `{protocol, a0, a1, c0, c1}` in file order.
3. Given the device's own remote and a USB Media Center IR receiver on the Mac, `mce_learn.py` prints `codes.h`
   literals for each button.
4. `docs/ir-codes.md` lists every code with its source and status, in sync with `src/codes.h`.
5. The HDMI switch's "IR on/off" code is never sent (it disables the switch's IR receiver).
6. From the usual seat, every device reacts to its codes. *(open: depends on the room layout; else the booster)*

## Design notes

- Prefer discrete codes (power on/off, direct input). Toggles are a fallback.
- The TV, Blu-ray and HDMI switch have only a power toggle. Discrete TV standby (RC5 `0x3D`) was tried: no effect.
- Reach: the built-in LED gives ~3–5 m. The [IR booster pod](../../hardware/ir-booster/README.md) (four LEDs on the
  Grove port, `IR_PIN` 2) is designed for 8–10 m. Generic stick-on IR extender cables are the fallback for a device
  in a closed cabinet.

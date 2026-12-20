# Learn IR codes with the Harmony 555

Goal: read IR codes from a device's original remote on the Mac, when Flipper-IRDB has none.
It was written for the AVIDGRAM HDMI switch: no codes for this brand exist online (checked:
AVIDGRAM listings, Flipper-IRDB, generic switch manuals), and four generic IRDB sets did not work.

**Done (2026-11-22):** the USB Media Center receiver route below read all the switch's codes. They are
`HDMI_IN` / `HDMI_POWER` in `src/codes.h`. The Harmony 555 route was never needed and is kept as a fallback.

Works with any other remote too (e.g. a missing BD "Return" code).

## Easiest: USB Media Center receiver (`mce_learn.py`)

A Windows Media Center ("eHome") USB IR receiver, such as the Philips **IR605A/Q**
(it shows up as Formosa21 `147a:e03e`), does the job without the Harmony. macOS has no driver for it, so
`mce_learn.py` talks to it directly over libusb, using the same protocol as the Linux
`mceusb` driver. libusb comes bundled in the `libusb-package` wheel, so Homebrew isn't
needed. Only `uv` is.

1. Plug the receiver into the Mac.
2. Run `uv run mce_learn.py --monitor` and press a few buttons on the AVIDGRAM remote
   from ~30 cm. Each press should print an `NEC …` line. Ctrl-C to stop.
3. Run `uv run mce_learn.py` and learn the buttons by name, as in step 2 below.
   It writes the same `learned_codes.json` / `.ir` files and `codes.h` literals.

If it says "No MCE IR receiver found", run `uv run mce_learn.py --list` and pass the
receiver's ID with `--id VID:PID`. If libusb gets "Access denied", retry with `sudo`.

The receiver demodulates the signal itself, so the carrier isn't measured (38 kHz is
assumed). Its marks read ~50–100 µs long, which the decoder tolerates.

The Harmony method below still works and is the fallback.

## Why this works without Logitech's servers

- Logitech shut down members.harmonyremote.com in May 2025, so the Harmony software
  can't sync anymore.
- [Concordance](https://github.com/jaymzh/concordance)'s library, **libconcord**, still
  talks to the remote over USB. Its `SupportedModels.md` lists the 55x series
  (arch 9) with **Learn IR: Working**.
- `concordance --learn-ir` itself is not usable: it needs a `LearnIr.EZTut` key-list
  file from the dead website and only prints an ASCII graph. `harmony_learn.py` calls
  `learn_from_remote()` from libconcord directly via ctypes and decodes the raw
  mark/space timings (µs) itself.

## 1. Build libconcord (macOS)

Full instructions: `libconcord/INSTALL.mac` in the Concordance repo.

```sh
git clone https://github.com/jaymzh/concordance.git
brew install pkgconfig autoconf automake libtool libzip hidapi
# INSTALL.mac says to build hidapi from git (github.com/signal11/hidapi) if brew's doesn't work
cd concordance/libconcord
autoreconf --install && ./configure && make && sudo make install
```

On Apple Silicon, point configure at Homebrew: `./configure CPPFLAGS=-I/opt/homebrew/include
LDFLAGS=-L/opt/homebrew/lib` (and `LIBTOOLIZE=glibtoolize autoreconf --install` if `libtoolize` isn't found).
You can skip `make install` and pass `.libs/libconcord.dylib` to the script. Not tried end to end.

The script looks for `libconcord.dylib` in `/usr/local/lib`, `/opt/homebrew/lib` and
`~/.homebrew/lib`. Otherwise pass the path as first argument.

Optional sanity check: build `concordance/concordance` too and run `sudo concordance -i`.
It should identify the remote.

## 2. Learn the codes

1. Plug the Harmony 555 into the Mac by USB.
2. `cd` into this folder and run `sudo python3 harmony_learn.py`. macOS needs sudo
   because there is no udev.
3. For each button, type its name (`Input_1` … `Input_4`, `Power`, …) and press Enter.
   Then, within ~5 s, press that button on the AVIDGRAM remote about 5 cm from the
   Harmony's IR window, at the top front edge.
4. Press Enter on an empty name to finish.

For each button it prints something like:

```
NEC  address=80 00  command=09 00   codes.h: {P_NEC, 0x80, 0x00, 0x09, 0x00}
```

Files written in the current folder:

- `learned_codes.ir`: Flipper-IRDB format.
- `learned_codes.json`: includes the raw timings and carrier frequency, in case a
  button isn't NEC.

## 3. Use them in the firmware

The bytes printed are in Flipper `.ir` order, same as `struct IRCode {p, a0, a1, c0, c1}`
in `src/codes.h`. Paste the literal as a new `const IRCode` in `src/codes.h`, add it to the
device's command table in `src/ui.h` (`TV_CMDS`, `SW_CMDS`…), and list it in `docs/ir-codes.md`.
Then reflash and try it from Appareils.

(An earlier firmware had several candidate HDMI code sets, `HDMI_SETS`, a "Codes: …" picker and
an on-device "Scan for codes…" brute force. All were removed once the real codes were read.)

If a button decodes as "Not NEC", the raw timings are in the JSON. The firmware has no
raw-send path yet, so that would need one, e.g. `IrSender.sendRaw()`.

## Troubleshooting

- **`init_concord` fails**: not plugged in, not running with sudo, or hidapi/libusb
  isn't found. Check with `sudo concordance -i`.
- **`learn failed`**: hold the remote closer and press once, briefly. Retry.
- **Decoded codes don't work from the Cardputer**: check the NEC vs NECext choice; the decoder
  only uses NECext when the address or command isn't bit-inverted. Check the remote is IR at all
  (a phone camera sees its LED flash).

## Fallback

Use an IR receiver on the Cardputer's Grove port, either the M5Stack IR Unit U002
(~€4) or a TSOP38238, with the IRremote `ReceiveDump` example. See TODO.md →
Hardware.

## Status

- [x] Script written (2026-11-22). NEC decoder tested on a synthetic signal only.
- [x] `mce_learn.py` written (2026-11-22). Packet parsing + NEC/NECext decoding tested on
      synthetic MCE packets only at first.
- [x] IR605A/Q (enumerates as Formosa21 `147a:e03e`) works with `uv run mce_learn.py --monitor`, no sudo.
- [x] AVIDGRAM learned: NEC address 00, Input 1–4 = 15/18/47/52, power toggle = 45, IR on/off = 17
      (never send it: it disables the switch's IR). Now `HDMI_IN` / `HDMI_POWER`, verified from the Cardputer.
- The Harmony route (libconcord build, `sudo concordance -i`) was not needed and is untested on this Mac.

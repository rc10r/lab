#!/usr/bin/env -S uv run --script
# /// script
# requires-python = ">=3.10"
# dependencies = ["pyusb", "libusb-package"]
# ///
"""
Userspace driver for Windows Media Center ("eHome") USB IR receivers on macOS,
e.g. the IR605A/Q (enumerates as Formosa21 147a:e03e). macOS has no driver for these; this talks
to the device directly over libusb (bundled by the libusb-package wheel — no Homebrew).

Usage:
  uv run mce_learn.py              learn: type a button name, then press it on the remote
  uv run mce_learn.py --monitor    print every frame received, no names, nothing saved
  uv run mce_learn.py --list       list USB devices (to find an unknown receiver's IDs)
  uv run mce_learn.py --id 147a:e03e   use a specific vendor:product ID

Protocol (from the Linux mceusb driver): after a "resume" command, the receiver sends
IR data on its IN endpoint as packets: a header byte 0x81..0x9E whose low 5 bits are the
payload length, then that many bytes. Each byte is one duration: bit 7 = pulse (1) or
space (0), bits 0-6 = length in 50 µs units. Other header values (0x9F, 0xFF, 0x00...) are
command responses, which we skip. The receiver demodulates (~38 kHz), so the carrier
frequency isn't measured; 38000 is assumed in the output files.

Outputs (in the current directory), like harmony_learn.py:
  learned_codes.json / learned_codes.ir, and IRCode literals for src/codes.h
"""
import argparse, sys, time

import usb.core, usb.util, libusb_package

from ir_common import make_entry, describe, save, is_nec_repeat, decode_nec

# Known MCE receivers (subset of the Linux mceusb table). Others are found by product name.
KNOWN_IDS = {
    (0x0471, 0x0815), (0x0471, 0x060C), (0x0471, 0x060D), (0x0471, 0x2080),  # Philips
    (0x045E, 0x00A0),                                                         # Microsoft gen2
    (0x1784, 0x0001), (0x1784, 0x0006), (0x1784, 0x0007), (0x1784, 0x0008),
    (0x1784, 0x000A), (0x1784, 0x0011),                                       # Topseed
    (0x0609, 0x031D), (0x0609, 0x0322), (0x0609, 0x0334), (0x0609, 0x0338),  # SMK
    (0x1460, 0x9150), (0x147A, 0xE015), (0x147A, 0xE016), (0x147A, 0xE017),  # Tatung, Formosa
    (0x147A, 0xE03E),                                                         # Formosa21 (IR605A/Q)
    (0x1509, 0x9242), (0x0BC7, 0x0006), (0x2040, 0x8606),
}
GEN1 = (0x045E, 0x006D)  # first-gen Microsoft receiver: needs a different init, not supported

UNIT_US = 50
FRAME_GAP_US = 15000     # a space this long separates two IR frames
BURST_END_S = 0.3        # silence after which a button press is considered finished
CARRIER_HZ = 38000

# Commands sent at startup (Linux mceusb: DEVICE_RESUME, GET_REVISION).
INIT_CMDS = [bytes([0x00, 0xFF, 0xAA]), bytes([0xFF, 0x0B])]


def find_device(backend, want):
    devs = list(usb.core.find(find_all=True, backend=backend))
    if want:
        return next((d for d in devs if (d.idVendor, d.idProduct) == want), None)
    for d in devs:
        if (d.idVendor, d.idProduct) in KNOWN_IDS:
            return d
    for d in devs:  # fallback: product string
        try:
            name = (usb.util.get_string(d, d.iProduct) or "").lower()
        except Exception:
            continue
        if "ehome" in name or "infrared" in name or "mce" in name:
            return d
    return None


def list_devices(backend):
    for d in usb.core.find(find_all=True, backend=backend):
        try:
            name = f"{usb.util.get_string(d, d.iManufacturer) or ''} {usb.util.get_string(d, d.iProduct) or ''}"
        except Exception:
            name = "(no access to strings)"
        mark = "  <- known MCE receiver" if (d.idVendor, d.idProduct) in KNOWN_IDS else ""
        print(f"{d.idVendor:04x}:{d.idProduct:04x}  {name.strip()}{mark}")


class McePort:
    def __init__(self, dev):
        self.dev = dev
        try:
            dev.set_configuration()
        except usb.core.USBError:
            pass  # already configured
        intf = dev.get_active_configuration()[(0, 0)]
        try:
            if dev.is_kernel_driver_active(intf.bInterfaceNumber):
                dev.detach_kernel_driver(intf.bInterfaceNumber)
        except (NotImplementedError, usb.core.USBError):
            pass
        usb.util.claim_interface(dev, intf.bInterfaceNumber)
        is_in = lambda e: usb.util.endpoint_direction(e.bEndpointAddress) == usb.util.ENDPOINT_IN
        self.ep_in = usb.util.find_descriptor(intf, custom_match=is_in)
        self.ep_out = usb.util.find_descriptor(intf, custom_match=lambda e: not is_in(e))
        if self.ep_in is None:
            sys.exit("No IN endpoint on interface 0 — is this really an MCE receiver?")
        for cmd in INIT_CMDS:
            if self.ep_out is not None:
                try:
                    self.ep_out.write(cmd, timeout=500)
                except usb.core.USBError:
                    pass
        self.drain()

    def read(self, timeout_ms):
        try:
            return bytes(self.ep_in.read(self.ep_in.wMaxPacketSize or 64, timeout=timeout_ms))
        except usb.core.USBTimeoutError:
            return b""

    def drain(self):
        while self.read(100):
            pass

    def close(self):
        usb.util.dispose_resources(self.dev)


def parse_transfer(buf):
    """Yield signed durations (µs, >0 pulse, <0 space) from one USB transfer."""
    i = 0
    while i < len(buf):
        h = buf[i]
        if 0x81 <= h <= 0x9E:                   # IR data packet
            n = h & 0x1F
            for b in buf[i + 1:i + 1 + n]:
                d = (b & 0x7F) * UNIT_US
                yield d if b & 0x80 else -d
            i += 1 + n
        elif h == 0x80:                         # end-of-data trailer
            i += 1
        else:                                   # command response (0x9F, 0xFF, 0x00...): skip the rest
            return


def merge(durs):
    """Merge consecutive same-polarity durations into an alternating mark/space list (µs)."""
    out = []
    for d in durs:
        if out and (out[-1] > 0) == (d > 0):
            out[-1] += d
        else:
            out.append(d)
    while out and out[0] < 0:                  # must start with a mark
        out.pop(0)
    return out


def split_frames(signed):
    """Split a burst into frames at long spaces; each frame = [mark, space, ...] (even length)."""
    frames, cur = [], []
    for d in signed:
        if d < 0 and -d >= FRAME_GAP_US:
            if cur:
                frames.append(cur + [FRAME_GAP_US])
            cur = []
        else:
            cur.append(abs(d))
    if cur:
        frames.append(cur + ([FRAME_GAP_US] if len(cur) % 2 else []))
    return [f for f in frames if len(f) >= 4]   # drop single-blip noise


def capture_burst(port, wait_s):
    """Wait up to wait_s for IR, then read until BURST_END_S of silence. Returns frames."""
    durs, deadline, last = [], time.monotonic() + wait_s, None
    while True:
        now = time.monotonic()
        if last is None and now > deadline:
            return []
        if last is not None and now - last > BURST_END_S:
            break
        got = list(parse_transfer(port.read(50)))
        if got:
            durs += got
            last = time.monotonic()
    return split_frames(merge(durs))


def best_frame(frames):
    """First frame that decodes as NEC, else the first frame that isn't an NEC repeat."""
    for f in frames:
        if decode_nec(f):
            return f
    return next((f for f in frames if not is_nec_repeat(f)), frames[0] if frames else None)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--monitor", action="store_true", help="print every received frame")
    ap.add_argument("--list", action="store_true", help="list USB devices and exit")
    ap.add_argument("--id", help="vendor:product in hex, e.g. 147a:e03e")
    ap.add_argument("--wait", type=float, default=10, help="seconds to wait for a press (default 10)")
    args = ap.parse_args()

    backend = libusb_package.get_libusb1_backend()
    if args.list:
        return list_devices(backend)
    want = tuple(int(x, 16) for x in args.id.split(":")) if args.id else None
    dev = find_device(backend, want)
    if dev is None:
        sys.exit("No MCE IR receiver found. Plugged in? Try --list, then --id VID:PID.")
    if (dev.idVendor, dev.idProduct) == GEN1:
        sys.exit("First-generation Microsoft receiver (045e:006d) isn't supported by this script.")
    print(f"Receiver {dev.idVendor:04x}:{dev.idProduct:04x} found.")
    port = McePort(dev)
    results = []

    try:
        if args.monitor:
            print("Monitoring — press buttons, Ctrl-C to stop.\n")
            while True:
                for f in capture_burst(port, 3600):
                    e = make_entry("", f, CARRIER_HZ)
                    kind = "NEC repeat" if is_nec_repeat(f) else describe(e)
                    print(f"  {kind}")
                    if "protocol" not in e and not is_nec_repeat(f):
                        print(f"    raw: {' '.join(map(str, f))}")
                print()

        print("Empty name + Enter to quit.\n")
        while True:
            name = input("Button name (e.g. Input_1): ").strip()
            if not name:
                break
            port.drain()
            print("  -> press the button on the remote now (once, briefly)...")
            frame = best_frame(capture_burst(port, args.wait))
            if not frame:
                print("  nothing received — retry (aim at the receiver from ~30 cm)\n")
                continue
            e = make_entry(name, frame, CARRIER_HZ)
            print(f"  {describe(e)}\n")
            results.append(e)
    except KeyboardInterrupt:
        print()
    finally:
        port.close()

    if results:
        save(results)


if __name__ == "__main__":
    main()

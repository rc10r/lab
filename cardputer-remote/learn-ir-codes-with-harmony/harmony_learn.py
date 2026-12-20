#!/usr/bin/env python3
"""
Use a Logitech Harmony remote (e.g. Harmony 555) as a USB IR receiver via libconcord.
No Logitech website / LearnIr.EZTut file needed: calls learn_from_remote() directly.

Usage (macOS needs sudo):  sudo python3 harmony_learn.py [path/to/libconcord.dylib]
For each prompt: type a button name, press Enter, then press that button on the original
remote (pointed at the Harmony's IR window, ~5 cm away) within ~5 s.

Outputs (in the current directory):
  learned_codes.json  - everything, incl. raw mark/space timings
  learned_codes.ir    - Flipper-IRDB format
  and prints IRCode literals ready to paste into src/codes.h
"""
import ctypes, sys, os
from ctypes import c_uint32, c_int, c_void_p, POINTER, byref, CFUNCTYPE

from ir_common import make_entry, describe, save


def find_lib():
    if len(sys.argv) > 1:
        return sys.argv[1]
    for p in ("/usr/local/lib/libconcord.dylib", "/opt/homebrew/lib/libconcord.dylib",
              os.path.expanduser("~/.homebrew/lib/libconcord.dylib"), "libconcord.so"):
        if os.path.exists(p) or not p.startswith("/"):
            return p


lc = ctypes.CDLL(find_lib())

CB = CFUNCTYPE(None, c_uint32, c_uint32, c_uint32, c_uint32, c_uint32, c_void_p, POINTER(c_uint32))
noop = CB(lambda *a: None)

lc.init_concord.restype = c_int
lc.get_identity.argtypes = [CB, c_void_p]
lc.learn_from_remote.argtypes = [POINTER(c_uint32), POINTER(POINTER(c_uint32)), POINTER(c_uint32), CB, c_void_p]
lc.delete_ir_signal.argtypes = [POINTER(c_uint32)]
lc.lc_strerror.restype = ctypes.c_char_p


def check(err, what):
    if err:
        sys.exit(f"{what} failed: {lc.lc_strerror(err).decode()} ({err})")


check(lc.init_concord(), "init_concord (is the Harmony plugged in by USB? running with sudo?)")
check(lc.get_identity(noop, None), "get_identity")
print("Harmony connected. Empty name + Enter to quit.\n")

results = []
while True:
    name = input("Button name (e.g. Input_1): ").strip()
    if not name:
        break
    carrier, length = c_uint32(), c_uint32()
    sig_p = POINTER(c_uint32)()
    print("  -> press the button on the original remote now...")
    err = lc.learn_from_remote(byref(carrier), byref(sig_p), byref(length), noop, None)
    if err:
        print(f"  learn failed: {lc.lc_strerror(err).decode()} — retry\n")
        continue
    sig = [sig_p[i] for i in range(length.value)]
    lc.delete_ir_signal(sig_p)
    entry = make_entry(name, sig, carrier.value)
    print(f"  {describe(entry)} (carrier {carrier.value} Hz)")
    results.append(entry)
    print()

lc.deinit_concord()

save(results)

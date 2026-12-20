"""Shared helpers for the IR learning scripts: NEC decoding and output files.

Signals are lists of alternating mark/space durations in µs, starting with a mark.
"""
import json


def near(v, target, tol=0.35):
    return abs(v - target) <= target * tol


def decode_nec(sig):
    """Return (proto, a0, a1, c0, c1) in Flipper byte order, or None."""
    for start in range(0, len(sig) - 65, 2):
        if near(sig[start], 9000) and near(sig[start + 1], 4500):
            bits = 0
            for i in range(32):
                mark, space = sig[start + 2 + 2 * i], sig[start + 3 + 2 * i]
                if not near(mark, 560, 0.5):
                    break
                if near(space, 1690, 0.4):
                    bits |= 1 << i          # NEC is LSB first
                elif not near(space, 560, 0.5):
                    break
            else:
                a, na, c, nc = bits & 0xFF, (bits >> 8) & 0xFF, (bits >> 16) & 0xFF, bits >> 24
                if a ^ na == 0xFF and c ^ nc == 0xFF:
                    return ("NEC", a, 0, c, 0)           # standard NEC: 8-bit address + 8-bit command
                return ("NECext", a, na, c, nc)          # 16-bit address and/or 16-bit command
    return None


def is_nec_repeat(sig):
    """NEC repeat frame: 9 ms mark, 2.25 ms space, 560 µs mark."""
    return len(sig) >= 3 and near(sig[0], 9000) and near(sig[1], 2250) and near(sig[2], 560, 0.5)


def literal(e):
    a0, a1, c0, c1 = e["bytes"]
    return f"{{P_{e['protocol'].upper()}, 0x{a0:02X}, 0x{a1:02X}, 0x{c0:02X}, 0x{c1:02X}}}"


def describe(entry):
    """One-line summary of a learned entry (already decoded or not)."""
    if "protocol" in entry:
        a0, a1, c0, c1 = entry["bytes"]
        return (f"{entry['protocol']}  address={a0:02X} {a1:02X}  command={c0:02X} {c1:02X}"
                f"   codes.h: {literal(entry)}")
    return f"Not NEC — {len(entry['raw_us']) // 2} mark/space pairs; raw saved"


def make_entry(name, sig, carrier_hz):
    entry = {"name": name, "carrier_hz": carrier_hz, "raw_us": sig}
    nec = decode_nec(sig)
    if nec:
        proto, a0, a1, c0, c1 = nec
        entry.update(protocol=proto, bytes=[a0, a1, c0, c1])
    return entry


def save(results, stem="learned_codes"):
    with open(f"{stem}.json", "w") as f:
        json.dump(results, f, indent=1)

    with open(f"{stem}.ir", "w") as f:
        f.write("Filetype: IR signals file\nVersion: 1\n")
        for e in results:
            f.write(f"# \nname: {e['name']}\n")
            if "protocol" in e:
                a0, a1, c0, c1 = e["bytes"]
                f.write(f"type: parsed\nprotocol: {e['protocol']}\n"
                        f"address: {a0:02X} {a1:02X} 00 00\ncommand: {c0:02X} {c1:02X} 00 00\n")
            else:
                f.write(f"type: raw\nfrequency: {e['carrier_hz']}\nduty_cycle: 0.330000\n"
                        f"data: {' '.join(map(str, e['raw_us']))}\n")

    print(f"\nSaved {stem}.json and {stem}.ir")
    decoded = [e for e in results if "protocol" in e]
    if decoded:
        print("\nIRCode literals for src/codes.h:")
        for e in decoded:
            print(f"  {e['name']:<12} {literal(e)}")

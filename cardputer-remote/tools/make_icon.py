"""Draw the phone web remote's home-screen icon: web/icon.png (180x180, what iOS wants for apple-touch-icon).

A flat two-tone drawing in the page's colours: a sand Cardputer (screen + mini keyboard cut out of it) and
terracotta infrared waves leaving its top edge, on the dark cocoa background.
Run by hand after changing the drawing (needs Pillow):
    uvx --with pillow python tools/make_icon.py
tools/embed_web.py then embeds the PNG in src/web_page.h. iOS rounds the corners itself: keep the square full.
"""
import math
import os

from PIL import Image, ImageDraw

SIZE, S = 180, 8                       # drawn 8x larger, then scaled down (anti-aliasing)
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

BG = (30, 24, 20)                      # cocoa, between the page's --bg and its gradient
BODY = (241, 231, 218)                 # --fg (sand)
WAVE = (229, 138, 107)                 # --accent (terracotta)


def main():
    img = Image.new("RGB", (SIZE * S, SIZE * S), BG)
    d = ImageDraw.Draw(img)
    p = lambda *v: [x * S for x in v]

    # infrared waves: three arcs with round ends
    cx, cy, w = 126, 80, 9
    for r in (19, 35, 51):
        d.arc(p(cx - r, cy - r, cx + r, cy + r), 225, 315, fill=WAVE, width=w * S)
        for a in (225, 315):           # round caps (arc() draws its stroke inside the box: mid-stroke is r - w/2)
            x, y = cx + (r - w / 2) * math.cos(math.radians(a)), cy + (r - w / 2) * math.sin(math.radians(a))
            d.ellipse(p(x - w / 2, y - w / 2, x + w / 2, y + w / 2), fill=WAVE)

    # Cardputer: one sand block, with the screen and two rows of keys cut out
    d.rounded_rectangle(p(26, 80, 154, 158), radius=15 * S, fill=BODY)
    d.rounded_rectangle(p(38, 91, 142, 119), radius=6 * S, fill=BG)
    for row in range(2):
        for col in range(6):
            x, y = 38 + col * 17.6, 127 + row * 12
            d.rounded_rectangle(p(x, y, x + 16, y + 8), radius=3 * S, fill=BG)

    out = os.path.join(ROOT, "web", "icon.png")
    img.resize((SIZE, SIZE), Image.LANCZOS).quantize(64, dither=Image.Dither.NONE).save(out, optimize=True)
    print(f"[make_icon] {out}: {os.path.getsize(out)} B")


main()

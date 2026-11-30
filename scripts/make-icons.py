"""Build the favicon set from one 8x8 dot grid: a lowercase "s" and the
wordmark's period, amber on the indigo paper. Run: python3 scripts/make-icons.py
Writes app/icon.svg, app/favicon.ico (16/32/48) and app/apple-icon.png (180)."""
import io
from pathlib import Path

import cairosvg
from PIL import Image, ImageColor

AMBER, PAPER, GRID = "#FFB343", "#0B0C24", "#1E1F4A"
S = [  # rows 2..6 of the 8x8 grid, cols 1..5; "o" is a dot
    ".oooo",
    "o....",
    ".ooo.",
    "....o",
    "oooo.",
]
PERIOD = (6, 6)  # (row, col)

def svg(rounded: bool, faint: bool = True) -> str:
    on = {(r + 2, c + 1) for r, row in enumerate(S) for c, ch in enumerate(row) if ch == "o"}
    on.add(PERIOD)
    dots = []
    for r in range(8):
        for c in range(8):
            cx, cy = c * 4 + 2, r * 4 + 2
            if (r, c) in on:
                dots.append(f'<circle cx="{cx}" cy="{cy}" r="1.75" fill="{AMBER}"/>')
            elif faint and 0 < r < 7 and 0 < c < 7:
                dots.append(f'<circle cx="{cx}" cy="{cy}" r="0.9" fill="{GRID}"/>')
    rx = ' rx="7"' if rounded else ""
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">'
        f'<rect width="32" height="32"{rx} fill="{PAPER}"/>' + "".join(dots) + "</svg>\n"
    )

def png(src: str, size: int) -> Image.Image:
    return Image.open(io.BytesIO(cairosvg.svg2png(bytestring=src.encode(), output_width=size, output_height=size))).convert("RGBA")

def pixel16() -> Image.Image:
    """At 16px a dot is a 2x2 cell, so draw it as one: solid amber, no
    antialiasing to dull it. Corners are trimmed by one pixel."""
    im = Image.new("RGBA", (16, 16), PAPER)
    for x, y in [(0, 0), (15, 0), (0, 15), (15, 15)]:
        im.putpixel((x, y), (0, 0, 0, 0))
    on = {(r + 2, c + 1) for r, row in enumerate(S) for c, ch in enumerate(row) if ch == "o"} | {PERIOD}
    for r, c in on:
        for dy in (0, 1):
            for dx in (0, 1):
                im.putpixel((c * 2 + dx, r * 2 + dy), ImageColor.getrgb(AMBER))
    return im

app = Path(__file__).resolve().parent.parent / "app"
(app / "icon.svg").write_text(svg(rounded=True))
# The faint grid turns to mush at 16px, so the .ico drops it.
small = svg(rounded=True, faint=False)
png(small, 48).save(app / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)],
                    append_images=[pixel16(), png(small, 32)])
# iOS masks its own corners, so the apple icon is full-bleed.
png(svg(rounded=False), 180).convert("RGB").save(app / "apple-icon.png")

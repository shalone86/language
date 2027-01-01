"""Cuts every app's icons and banner from the master pictures in this folder.
    python3 design/polar-world/beach/cut.py      (needs Pillow and numpy)
Each app lists its picture's centre and, as parts of the picture's width:
  tile = crop for normal icons; safe = crop for Android (everything inside the middle 80% circle);
  face = tight crop around the bear for the tiny logo (left, top, size)."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

HERE = Path(__file__).parent
ROOT = HERE.parents[2]
APPS = {
    "skit-spanish": ("public", (.4995, .5326), .875, 1.18, (.315, .293, .25)),
    "skit-stocks": ("stocks/public", (.4995, .5052), .82, 1.02, (.325, .25, .25)),
    "know-you": ("know/public", (.4995, .5114), .74, .88, (.385, .275, .25)),
}
PAD = 400

def square(img, cx, cy, side):
    """A square crop; outside the picture the background simply continues."""
    w = img.width
    big = Image.fromarray(np.pad(np.asarray(img), ((PAD, PAD), (PAD, PAD), (0, 0)), mode="edge"))
    x, y, s = PAD + (cx - side / 2) * w, PAD + (cy - side / 2) * w, side * w
    return big.crop((round(x), round(y), round(x + s), round(y + s)))

def rounded(img, radius=.22):
    m = Image.new("L", (img.width * 4,) * 2, 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, m.width - 1, m.width - 1), m.width * radius, fill=255)
    out = img.convert("RGBA")
    out.putalpha(m.resize(img.size, Image.LANCZOS))
    return out

banner = Image.open(HERE / "banner.jpg").convert("RGB")
for name, (folder, (cx, cy), tile, safe, (fx, fy, fs)) in APPS.items():
    src, out = Image.open(HERE / f"{name}.png").convert("RGB"), ROOT / folder
    fit = lambda im, n: im.resize((n, n), Image.LANCZOS)
    t, m, f = square(src, cx, cy, tile), square(src, cx, cy, safe), square(src, fx + fs / 2, fy + fs / 2, fs)
    for n in (192, 512):
        rounded(fit(t, n)).save(out / f"icons/icon-{n}.png", optimize=True)
        fit(m, n).save(out / f"icons/maskable-{n}.png", optimize=True)
    fit(t, 180).save(out / "apple-touch-icon.png", optimize=True)
    rounded(fit(f, 128)).save(out / "icons/logo.png", optimize=True)
    w, h = banner.size
    banner.resize((1200, round(1200 * h / w)), Image.LANCZOS).save(out / "icons/banner.webp", quality=82, method=6)
    share = banner.resize((1200, 675), Image.LANCZOS).crop((0, 22, 1200, 652))
    share.save(out / "icons/share.jpg", quality=85, optimize=True)

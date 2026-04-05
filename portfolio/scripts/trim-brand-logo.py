"""One-off: trim padding and remove solid background from brand-logo.png."""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "brand-logo.png"
OUT_PUBLIC = ROOT / "public" / "brand-logo.png"
OUT_DIST = ROOT / "dist" / "brand-logo.png"


def main() -> None:
    im = Image.open(SRC).convert("RGBA")
    a = np.array(im)
    bg = a[0, 0, :3].astype(np.float32)
    d = np.linalg.norm(a[:, :, :3].astype(np.float32) - bg, axis=2)

    mask = d > 9.0
    if not np.any(mask):
        raise SystemExit("no foreground detected")

    ys, xs = np.where(mask)
    x0, x1 = int(xs.min()), int(xs.max())
    y0, y1 = int(ys.min()), int(ys.max())

    alpha = a[:, :, 3].astype(np.float32)
    new_a = np.where(d <= 8.0, 0.0, alpha)
    band = (d > 8.0) & (d <= 16.0)
    blended = np.clip((d[band] - 8.0) / 8.0 * alpha[band], 0, 255)
    new_a = new_a.copy()
    new_a[band] = blended
    a[:, :, 3] = new_a.astype(np.uint8)

    out = Image.fromarray(a, "RGBA").crop((x0, y0, x1 + 1, y1 + 1))
    print(f"{im.size} -> {out.size}  crop=({x0},{y0},{x1 + 1},{y1 + 1})")

    out.save(OUT_PUBLIC, optimize=True)
    if OUT_DIST.parent.is_dir():
        out.save(OUT_DIST, optimize=True)
        print("wrote", OUT_PUBLIC.relative_to(ROOT), "and", OUT_DIST.relative_to(ROOT))
    else:
        print("wrote", OUT_PUBLIC.relative_to(ROOT), "(dist/ missing — run vite build)")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Generate a 5-state x 4-frame sprite sheet from a transparent single image.

Rows: 0=idle 1=thinking 2=working 3=done 4=sleeping
Each cell is the source image transformed (translate/rotate) by Pillow —
procedural "pseudo-actions" that exercise the sprite pipeline until real
action frames (AI-generated) are swapped in.

Usage: python3 scripts-gen-sheet.py [input.png] [output.sheet.png]
"""
import os
import sys
from PIL import Image

CELL_W, CELL_H = 200, 284  # cell size in the sheet (aspect ~0.70, like the source)

# 5 states x 4 frames: (dx_fraction, dy_fraction, degrees) applied per frame
# dy_fraction/dx_fraction are relative to cell size; rotate in degrees.
STATES = {
    "idle":      [(0, 0, 0), (0, -0.03, 0), (0, -0.06, 0), (0, -0.03, 0)],
    "thinking":  [(0, 0, 0), (0, -0.02, -4), (0, -0.02, 0), (0, -0.02, 4)],
    "working":   [(0, 0, 0), (0, -0.12, 0), (0, 0, 0), (0, -0.06, 0)],
    "done":      [(0, -0.10, 0), (0, -0.18, -3), (0, -0.08, 3), (0, 0, 0)],
    "sleeping":  [(0, 0, 0), (0, -0.015, 0), (0, 0, 0), (0, -0.015, 0)],
}


def fit(img, cell_w, cell_h):
    """Scale source to fit inside the cell (keep aspect), centered."""
    w, h = img.size
    scale = min(cell_w / w, cell_h / h)
    nw, nh = max(1, int(w * scale)), max(1, int(h * scale))
    return img.resize((nw, nh), Image.LANCZOS)


def transform(src, dx, dy, deg):
    """Translate then rotate around center; fill outside with transparent."""
    w, h = src.size
    off = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    off.paste(src, (int(dx * w), int(dy * h)), src)
    if deg:
        off = off.rotate(deg, resample=Image.BICUBIC, expand=False)
    return off


def main():
    here = os.path.dirname(os.path.abspath(__file__))
    src_path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(here, "assets", "zhuangfangyi.png")
    out_path = sys.argv[2] if len(sys.argv) > 2 else os.path.join(here, "assets", "zhuangfangyi.sheet.png")

    if not os.path.exists(src_path):
        print("input not found:", src_path)
        sys.exit(1)

    src = Image.open(src_path).convert("RGBA")
    base = fit(src, CELL_W, CELL_H)

    rows = len(STATES)
    cols = 4
    sheet = Image.new("RGBA", (CELL_W * cols, CELL_H * rows), (0, 0, 0, 0))

    for r, (state, frames) in enumerate(STATES.items()):
        assert len(frames) == cols, state
        for c, (dx, dy, deg) in enumerate(frames):
            frame = transform(base, dx, dy, deg)
            sheet.paste(frame, (c * CELL_W + (CELL_W - frame.width) // 2,
                                r * CELL_H + (CELL_H - frame.height) // 2), frame)

    sheet.save(out_path)
    print("sheet saved:", out_path)
    print("size:", sheet.size, "| grid:", cols, "x", rows, "| cell:", CELL_W, "x", CELL_H)


if __name__ == "__main__":
    main()

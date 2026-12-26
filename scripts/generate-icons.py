#!/usr/bin/env python3
"""Generate crisp antialiased PNG and SVG icons for DUT TOEIC 4-Skills PWA."""
import os
from PIL import Image, ImageDraw, ImageFont

OUT_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "icons")
os.makedirs(OUT_DIR, exist_ok=True)

NAVY = (11, 79, 138, 255)      # #0B4F8A
NAVY_DARK = (7, 56, 100, 255)  # #073864
WHITE = (255, 255, 255, 255)
GOLD = (245, 158, 11, 255)     # #F59E0B
LIGHT_BLUE = (219, 234, 254, 255)

SVG_ICON = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0E63AD"/>
      <stop offset="100%" stop-color="#073864"/>
    </linearGradient>
  </defs>
  <rect width="512" height="512" rx="112" fill="url(#bg)"/>
  <circle cx="256" cy="256" r="196" fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="4"/>
  <!-- Graduation cap -->
  <polygon points="256,96 408,162 256,228 104,162" fill="#FFFFFF"/>
  <path d="M168,196 L168,248 C168,274 344,274 344,248 L344,196 L256,236 Z" fill="#DBEAFE"/>
  <line x1="392" y1="170" x2="392" y2="262" stroke="#F59E0B" stroke-width="12" stroke-linecap="round"/>
  <circle cx="392" cy="272" r="12" fill="#F59E0B"/>
  <!-- Open book / badge -->
  <rect x="128" y="302" width="256" height="96" rx="22" fill="#FFFFFF"/>
  <text x="256" y="366" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-weight="800" font-size="54" fill="#0B4F8A" letter-spacing="2">TOEIC</text>
  <rect x="206" y="388" width="100" height="44" rx="22" fill="#F59E0B"/>
  <text x="256" y="420" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, Segoe UI, sans-serif" font-weight="800" font-size="28" fill="#0F172A">4 KN</text>
</svg>
"""


def draw_icon(size: int) -> Image.Image:
    # Supersample 2x for smooth antialiased edges
    scale = 2
    s = size * scale
    img = Image.new("RGBA", (s, s), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Diagonal navy gradient base clipped to rounded rectangle
    grad = Image.new("RGBA", (s, s), NAVY)
    gdraw = ImageDraw.Draw(grad)
    for y in range(s):
        t = y / max(1, s - 1)
        r = int(14 * (1 - t) + 7 * t)
        g = int(99 * (1 - t) + 56 * t)
        b = int(173 * (1 - t) + 100 * t)
        gdraw.line([(0, y), (s, y)], fill=(r, g, b, 255))

    mask = Image.new("L", (s, s), 0)
    mdraw = ImageDraw.Draw(mask)
    radius = int(s * 0.22)
    mdraw.rounded_rectangle([0, 0, s - 1, s - 1], radius=radius, fill=255)
    img.paste(grad, (0, 0), mask)

    # Subtle outer inner ring
    ring_m = int(s * 0.11)
    draw.ellipse(
        [ring_m, ring_m, s - ring_m, s - ring_m],
        outline=(255, 255, 255, 36),
        width=max(2, int(s * 0.008)),
    )

    # Graduation cap top diamond
    cx = s / 2
    cap_points = [
        (cx, s * 0.19),
        (s * 0.80, s * 0.32),
        (cx, s * 0.45),
        (s * 0.20, s * 0.32),
    ]
    draw.polygon(cap_points, fill=WHITE)

    # Graduation cap base band
    band_points = [
        (s * 0.33, s * 0.39),
        (cx, s * 0.465),
        (s * 0.67, s * 0.39),
        (s * 0.67, s * 0.49),
        (cx, s * 0.545),
        (s * 0.33, s * 0.49),
    ]
    draw.polygon(band_points, fill=LIGHT_BLUE)

    # Gold tassel
    tx = s * 0.77
    draw.line([(tx, s * 0.335), (tx, s * 0.52)], fill=GOLD, width=max(4, int(s * 0.024)))
    tr = s * 0.026
    draw.ellipse([tx - tr, s * 0.52 - tr * 0.4, tx + tr, s * 0.52 + tr * 1.6], fill=GOLD)

    # White TOEIC badge card
    bx0, by0, bx1, by1 = s * 0.21, s * 0.59, s * 0.79, s * 0.77
    draw.rounded_rectangle([bx0, by0, bx1, by1], radius=int(s * 0.045), fill=WHITE)

    # Gold 4KN pill overlapping bottom
    px0, py0, px1, py1 = s * 0.36, s * 0.745, s * 0.64, s * 0.845
    draw.rounded_rectangle([px0, py0, px1, py1], radius=int(s * 0.05), fill=GOLD)

    # Fonts
    font_candidates = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
    ]
    font_path = next((p for p in font_candidates if os.path.exists(p)), None)
    if font_path:
        f_main = ImageFont.truetype(font_path, int(s * 0.115))
        f_sub = ImageFont.truetype(font_path, int(s * 0.058))
    else:
        f_main = ImageFont.load_default()
        f_sub = ImageFont.load_default()

    # Centered "TOEIC" text
    mb = draw.textbbox((0, 0), "TOEIC", font=f_main)
    mw, mh = mb[2] - mb[0], mb[3] - mb[1]
    draw.text(
        (cx - mw / 2, (by0 + by1) / 2 - mh / 2 - s * 0.015 - mb[1] * 0.2),
        "TOEIC",
        fill=NAVY_DARK,
        font=f_main,
    )

    # Centered "4 KN" text
    sb = draw.textbbox((0, 0), "4 KN", font=f_sub)
    sw, sh = sb[2] - sb[0], sb[3] - sb[1]
    draw.text(
        (cx - sw / 2, (py0 + py1) / 2 - sh / 2 - sb[1] * 0.2),
        "4 KN",
        fill=(15, 23, 42, 255),
        font=f_sub,
    )

    return img.resize((size, size), Image.Resampling.LANCZOS)


def main():
    svg_path = os.path.join(OUT_DIR, "icon.svg")
    with open(svg_path, "w", encoding="utf-8") as f:
        f.write(SVG_ICON)
    for size in (180, 192, 512):
        out = draw_icon(size)
        out_path = os.path.join(OUT_DIR, f"icon-{size}.png")
        out.save(out_path, format="PNG", optimize=True)
        print(f"Generated {out_path} ({out.size[0]}x{out.size[1]}, {os.path.getsize(out_path)} bytes)")


if __name__ == "__main__":
    main()

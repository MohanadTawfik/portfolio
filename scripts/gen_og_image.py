#!/usr/bin/env python3
"""Generate the Open Graph card (1200x630) for the portfolio.

Dark spatial aesthetic matching the site: near-black base, soft purple
glows, subtle grid, oversized display type. Placeholder identity — the
name/role strings must be updated together with src/data/profile.js.
"""
from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
img = Image.new("RGB", (W, H), "#050505")
draw = ImageDraw.Draw(img)

# Soft purple glows (blurred ellipses)
glow = Image.new("RGB", (W, H), "#050505")
gd = ImageDraw.Draw(glow)
gd.ellipse([820, -180, 1500, 320], fill=(38, 22, 74))
gd.ellipse([-200, 380, 380, 760], fill=(32, 19, 64))
glow = glow.filter(ImageFilter.GaussianBlur(140))
img = Image.blend(img, glow, 0.85)
draw = ImageDraw.Draw(img)

# Subtle grid
for x in range(0, W, 72):
    draw.line([(x, 0), (x, H)], fill=(255, 255, 255, 6), width=1)
for y in range(0, H, 72):
    draw.line([(0, y), (W, y)], fill=(255, 255, 255, 6), width=1)

# Hairline frame
draw.rounded_rectangle([1, 1, W - 2, H - 2], radius=28, outline=(255, 255, 255, 14), width=2)

# Accent bar
draw.rounded_rectangle([80, 150, 132, 158], radius=4, fill=(139, 92, 246, 255))

def font(path, size):
    return ImageFont.truetype(path, size)

# Text — real identity (must match src/data/profile.js)
name_f = font("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", 96)
role_f = font("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 38)
meta_f = font("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 24)

draw.text((80, 185), "Mohanad Tawfik", font=name_f, fill="#F5F5F5")
draw.text((80, 295), "Sultan Abdulaziz", font=name_f, fill="#F5F5F5")
draw.text((80, 455), "Full-Stack Developer · AI Agents & Automation", font=role_f, fill="#A1A1A1")
draw.text((80, 545), "mohanadtawfik.lovable.app", font=meta_f, fill="#6B6B6B")

# Spark mark, echoing the favicon
cx, cy, r = 1035, 130, 46
draw.polygon(
    [(cx, cy - r), (cx + r * 0.28, cy - r * 0.28), (cx + r, cy), (cx + r * 0.28, cy + r * 0.28),
     (cx, cy + r), (cx - r * 0.28, cy + r * 0.28), (cx - r, cy), (cx - r * 0.28, cy - r * 0.28)],
    fill=(167, 139, 250, 255),
)

out = "/home/z/my-project/work/portfolio/public/og.png"
img.save(out, "PNG", optimize=True)
print("saved", out, img.size)

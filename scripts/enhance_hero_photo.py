from pathlib import Path

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter


source = Path(r"C:\Users\admin\Downloads\WhatsApp Image 2026-04-10 at 02.36.02.jpeg")
destination = Path(r"C:\Users\admin\Documents\New project\frontend\public\images\ashish-hero.jpeg")

image = Image.open(source).convert("RGB")
width, height = image.size

# Tighten composition for the hero card: reduce empty sky and floor while keeping pose.
target_ratio = 4 / 5
crop_height = int(height * 0.82)
crop_width = int(crop_height * target_ratio)
x0 = int((width - crop_width) * 0.46)
y0 = int(height * 0.08)
x0 = max(0, min(x0, width - crop_width))
y0 = max(0, min(y0, height - crop_height))
cropped = image.crop((x0, y0, x0 + crop_width, y0 + crop_height))

# Resize for a crisp but web-friendly hero asset.
cropped = cropped.resize((1200, 1500), Image.Resampling.LANCZOS)

# Gentle polish pass.
cropped = ImageEnhance.Contrast(cropped).enhance(1.08)
cropped = ImageEnhance.Color(cropped).enhance(0.92)
cropped = ImageEnhance.Sharpness(cropped).enhance(1.08)
cropped = ImageEnhance.Brightness(cropped).enhance(0.96)

# Add a subtle dark grade and vignette to better match the portfolio.
overlay = Image.new("RGBA", cropped.size, (0, 0, 0, 0))
draw = ImageDraw.Draw(overlay)
draw.rectangle((0, 0, cropped.width, cropped.height), fill=(12, 10, 10, 24))
draw.rectangle((0, int(cropped.height * 0.62), cropped.width, cropped.height), fill=(8, 8, 10, 44))

vignette = Image.new("L", cropped.size, 0)
vdraw = ImageDraw.Draw(vignette)
vdraw.ellipse(
    (-int(cropped.width * 0.08), -int(cropped.height * 0.02), int(cropped.width * 1.08), int(cropped.height * 1.08)),
    fill=220,
)
vignette = vignette.filter(ImageFilter.GaussianBlur(120))
edge_shadow = Image.new("RGBA", cropped.size, (0, 0, 0, 0))
edge_shadow.putalpha(Image.eval(vignette, lambda px: max(0, 150 - px)))

final = Image.alpha_composite(cropped.convert("RGBA"), overlay)
final = Image.alpha_composite(final, edge_shadow)

destination.parent.mkdir(parents=True, exist_ok=True)
final.convert("RGB").save(destination, quality=92, optimize=True)

"""Render the existing icon.svg monogram as mobile PNGs. Developer utility: Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets' / 'icons'
OUT.mkdir(parents=True, exist_ok=True)
# Exact M vertices and gold-dot coordinates from icon.svg, in its 64-unit view box.
MONOGRAM = [(12,44),(12,20),(19,20),(32,35),(45,20),(52,20),(52,44),(44,44),(44,32),(32,46),(20,32),(20,44)]
for filename, size, inset in [('icon-192.png',192,1),('icon-512.png',512,1),('apple-touch-icon.png',180,1),('maskable-512.png',512,.78)]:
    scale = size * 4 / 64
    def point(x, y):
        return ((32 + (x-32)*inset)*scale, (32 + (y-32)*inset)*scale)
    image = Image.new('RGB',(size*4,size*4),'#163f32')
    draw = ImageDraw.Draw(image)
    draw.polygon([point(x,y) for x,y in MONOGRAM],fill='#f8f4e8')
    draw.ellipse([*point(45,10),*point(53,18)],fill='#dcad57')
    image.resize((size,size),Image.Resampling.LANCZOS).save(OUT/filename,optimize=True)

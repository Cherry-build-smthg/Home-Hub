# Optional: creates the 3 app icons (needs Pillow: pip install pillow). Run: python make_icons.py
from PIL import Image, ImageDraw
S = 1024
im = Image.new('RGB', (S, S))
d = ImageDraw.Draw(im)
top = (214, 120, 76)
bot = (184, 84, 48)
for y in range(S):
    t = y / (S - 1)
    d.line([(0, y), (S, y)], fill=tuple(int(top[i] * (1 - t) + bot[i] * t) for i in range(3)))
w = (255, 252, 247)
cx = S // 2
d.polygon([(cx, 250), (cx + 300, 500), (cx - 300, 500)], fill=w)
d.rounded_rectangle([cx - 230, 470, cx + 230, 790], radius=40, fill=w)
d.rounded_rectangle([cx - 62, 590, cx + 62, 790], radius=30, fill=bot)
d.ellipse([cx - 18, 360, cx + 18, 396], fill=bot)
for name, size in (('icon-512.png', 512), ('icon-192.png', 192), ('apple-touch-icon.png', 180)):
    im.resize((size, size), Image.LANCZOS).save(name)
print('Icons created')

"""big/*.png -> assets/img: webp in the sizes the site needs, plus colour variants made by recolouring one garment (never skin or hair)."""
import os, numpy as np
from PIL import Image, ImageFilter
os.makedirs('assets/img', exist_ok=True)
def load(n): return np.asarray(Image.open(f'big/{n}.png').convert('RGBA')).astype(float)
def hsv(a):
    h = np.asarray(Image.fromarray(a[..., :3].astype(np.uint8)).convert('HSV')).astype(float); return h[..., 0] * 360 / 255, h[..., 1] / 255, h[..., 2] / 255
def tint(a, mask, rgb, gain=1.0):
    """keep the light and weave (luminance over its median), take the colour from rgb"""
    lum = a[..., :3] @ [.299, .587, .114]; med = np.median(lum[(mask > .5) & (a[..., 3] > 200)])
    ring = grow(a[..., 3] < 250, 9); r = lum / med; r = np.where(ring, np.minimum(r, .9), r)
    out = np.array(rgb)[None, None] * (r ** gain)[..., None]
    b = a.copy(); b[..., :3] = a[..., :3] * (1 - mask[..., None]) + out.clip(0, 255) * mask[..., None]; return b
def soft(m, r=1.5): return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.GaussianBlur(r))).astype(float) / 255
def close(m, k): i = Image.fromarray((m * 255).astype(np.uint8)); return np.asarray(i.filter(ImageFilter.MaxFilter(k)).filter(ImageFilter.MinFilter(k))) > 0
def grow(m, k): return np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(k))) > 0
def rim(a, y, x): return grow(a[..., 3] < 200, 15) & (y > .15) & (y < .51) & ~((y < .175) & (abs(x - .5) < .2))
def full(a): return np.ones(a.shape[:2])
def rel(a): h, w = a.shape[:2]; return np.mgrid[0:h, 0:w][0] / h, np.mgrid[0:h, 0:w][1] / w
def save(a, name, heights):
    im = Image.fromarray(a.clip(0, 255).astype(np.uint8))
    for suffix, H in heights:
        i = im if im.height <= H else im.resize((round(im.width * H / im.height), H), Image.LANCZOS)
        i.save(f'assets/img/{name}{suffix}.webp', quality=88, alpha_quality=95, method=6)
    return im
LOOK, ITEM = (('', 2000), ('-m', 1100)), (('', 1100), ('-s', 260))
def look(n, key, a):
    im = save(a, f'look-{n}-{key}', LOOK)
    g = Image.merge('RGBA', (*[im.convert('RGB').convert('L')] * 3, im.getchannel('A'))); g = g.resize((round(g.width * 700 / g.height), 700), Image.LANCZOS)
    if key == BASE[n]: g.save(f'assets/img/look-{n}-grey.webp', quality=80, method=6)
BASE = {1: 'blue', 2: 'magenta', 3: 'olive', 4: 'camel', 5: 'rust', 6: 'brown'}
L = {n: load(f'look-{n}') for n in BASE}
for n in BASE: look(n, BASE[n], L[n])
# 1: the jeans; 2: the overshirt; 3: the bomber; 5: the sweater
a = L[1]; h, s, v = hsv(a); y, x = rel(a); m = soft((h > 185) & (h < 250) & (s > .12) & (y > .47) & (y < .95)); look(1, 'grey', tint(a, m, (96, 97, 100)))
a = L[2]; h, s, v = hsv(a); y, x = rel(a); m2 = soft(((h > 300) | (h < 5)) & (s > .3) & (y > .15) & (y < .6)); look(2, 'green', tint(a, m2, (44, 82, 64))); look(2, 'blue', tint(a, m2, (48, 74, 132)))
a = L[3]; h, s, v = hsv(a); y, x = rel(a); m3 = soft(grow(close((h > 30) & (h < 170) & (s > np.where(v > .5, .12, .05)) & (v < .72) & (y > .135) & (y < .572) & ~((y > .5) & (h < 33)) & ~((y < .17) & (h < 46)), 13), 5) | rim(a, y, x)); look(3, 'navy', tint(a, m3, (52, 62, 88)))
a = L[5]; h, s, v = hsv(a); y, x = rel(a); m5 = soft(close(((h < 26) | (h > 345)) & (((s > .66) & (v > .3)) | ((v <= .3) & (s > .45) & (y > .2) & (y < .5))) & (y > .145) & (y < .535) & ~((y > .515) & (v < .5)), 9) | rim(a, y, x))  # look 5 stays rust: the recolour left traces at the cuffs
import sys
if 'looks' in sys.argv: sys.exit()
I = {f[6:-4]: load(f[:-4]) for f in sorted(os.listdir('big')) if f.startswith('items')}
for k, a in I.items(): save(a, f'item-{k}', ITEM)
V = {'1-3-grey': (96, 97, 100), '2-4-green': (44, 82, 64), '2-4-blue': (48, 74, 132), '3-1-navy': (52, 62, 88), '5-2-green': (62, 92, 70), '5-2-ecru': (214, 203, 184),
     '3-2-sand': (212, 200, 178), '6-2-olive': (104, 110, 82), '2-1-rust': (178, 84, 48), '2-1-navy': (58, 68, 96)}
for k, c in V.items(): b = I[k[:3]]; save(tint(b, full(b), c, .7 if k.endswith('ecru') else 1), f'item-{k}', ITEM)
for n, sizes in (('hero-phone', ((1290, ''), (860, '-s'))), ('hero-wide', ((2560, ''), (1600, '-s')))):
    im = Image.open(f'big/{n}.png').convert('RGB')
    for w, sfx in sizes: (im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)).save(f'assets/img/{n}{sfx}.webp', quality=84, method=6)

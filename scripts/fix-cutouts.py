"""Two repairs after split-items.py: a hole in the white sneaker (items-3-4) and the jacket stuck to the skirt (items-6-1)."""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
# sneaker: transparent areas that do not touch the outside are holes; take those pixels back from the sheet
c = Image.open('cut/items-3-4.png').convert('RGBA'); a = np.asarray(c).copy(); h, w = a.shape[:2]
sheet = np.asarray(Image.open('raw/items-3.jpg').convert('RGB')).astype(int)
solid = a[..., 3] > 250
best = None
for y in range(0, sheet.shape[0] - h + 49, 1):   # find where the cut-out sits on the sheet (24 px margin)
    if (y - 0) % 8: continue
    for x in range(0, sheet.shape[1] - w + 49, 8):
        yy, xx = np.nonzero(solid[24:h-24:9, 24:w-24:9]); yy, xx = yy*9, xx*9
        if y + yy.max() >= sheet.shape[0] or x + xx.max() >= sheet.shape[1]: continue
        e = np.abs(sheet[y+yy, x+xx] - a[24+yy, 24+xx, :3]).mean()
        if best is None or e < best[0]: best = (e, x, y)
e, x0, y0 = best
m = Image.fromarray(((a[..., 3] > 250) * 255).astype('uint8')).copy(); ImageDraw.floodfill(m, (0, 0), 128)
hole = np.asarray(m) == 0; hole[: h // 2] = False
for y, x in zip(*np.nonzero(hole)): a[y, x] = [*sheet[y0 + y - 24, x0 + x - 24], 255]
Image.fromarray(a).save('cut/items-3-4.png'); print('sneaker', best, int(hole.sum()), 'px filled')
# jacket and skirt: cut at the emptiest row between them; the sleeves hang lower than the skirt starts, so split by connected parts
c = Image.open('cut/items-6-1.png').convert('RGBA'); a = np.asarray(c); h, w = a.shape[:2]
m = Image.fromarray(((a[..., 3] > 40) * 255).astype('uint8')).copy()
ys, xs = np.nonzero(np.asarray(m)); top = (int(xs[ys == ys.min()][0]), int(ys.min())); bot = (int(xs[ys == ys.max()][0]), int(ys.max()))
ImageDraw.floodfill(m, top, 100); ImageDraw.floodfill(m, bot, 200); m = np.asarray(m)
print('jacket', (m == 100).sum(), 'skirt', (m == 200).sum())
for v, n in ((100, 'items-6-1'), (200, 'items-6-4')):
    near = np.asarray(Image.fromarray(((m == v) * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5))) > 0; b = a.copy(); b[~near] = 0; i = Image.fromarray(b); i.crop(i.getbbox()).save(f'cut/{n}.png')

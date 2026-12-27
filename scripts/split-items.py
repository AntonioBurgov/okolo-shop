"""Splits a sheet of clothes on a plain ground into single cut-outs. Usage: split-items.py <sheet.jpg> <outdir> <cutout-binary>"""
import subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
src, out, cut = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
out.mkdir(parents=True, exist_ok=True)
im = Image.open(src).convert('RGB'); W, H = im.size
g = np.asarray(im).astype(int)
bg = np.median(np.concatenate([g[:12].reshape(-1, 3), g[-12:].reshape(-1, 3)]), axis=0)
S = 8  # work on a coarse grid: nearby parts of one item (two shoes) join up
m = Image.fromarray(((np.abs(g - bg).max(2) > 12) * 255).astype('uint8')).resize((W // S, H // S), Image.BOX)
m = np.asarray(m.point(lambda v: 255 if v > 40 else 0).filter(ImageFilter.MaxFilter(3))) > 0
seen = np.zeros_like(m); boxes = []
for y, x in zip(*np.nonzero(m)):
    if seen[y, x]: continue
    st, pts = [(y, x)], []; seen[y, x] = True
    while st:
        a, b = st.pop(); pts.append((a, b))
        for c, d in ((a+1, b), (a-1, b), (a, b+1), (a, b-1)):
            if 0 <= c < m.shape[0] and 0 <= d < m.shape[1] and m[c, d] and not seen[c, d]: seen[c, d] = True; st.append((c, d))
    if len(pts) > 60: ys, xs = zip(*pts); boxes.append([min(xs)*S, min(ys)*S, (max(xs)+1)*S, (max(ys)+1)*S])
for i, (a, b, c, d) in enumerate(sorted(boxes, key=lambda q: (q[1] // 300, q[0])), 1):
    p = 24; tile = Image.new('RGB', (c-a+2*p, d-b+2*p), tuple(int(v) for v in bg)); tile.paste(im.crop((a, b, c, d)), (p, p))
    t = out / f'{src.stem}-{i}.src.png'; tile.save(t)
    r = subprocess.run([cut, str(t), str(out / f'{src.stem}-{i}.png')], capture_output=True, text=True); t.unlink()
    print(i, (a, b, c, d), r.stdout.strip() or r.stderr[-120:])

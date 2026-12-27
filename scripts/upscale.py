"""upscale.py <binary> : raw/*.jpg -> big/*.png at 2x with Apple's on-device upscaler, in overlapping 640 px tiles; cut/*.png get the same treatment (colour upscaled, alpha resized)."""
import subprocess, sys, glob, os
import numpy as np
from PIL import Image, ImageFilter
from concurrent.futures import ThreadPoolExecutor
UP, S, O = sys.argv[1], 640, 48
def ff(args, data): return subprocess.run(['ffmpeg', '-v', 'error', *args], input=data, capture_output=True, check=True).stdout
def tile(rgb):   # 640x640x3 -> 1280x1280x3
    nv = ff(['-f','rawvideo','-pix_fmt','rgb24','-s',f'{S}x{S}','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-f','rawvideo','-pix_fmt','nv12','-'], rgb.tobytes())
    big = subprocess.run([UP, str(S), str(S)], input=nv, capture_output=True, check=True).stdout
    out = ff(['-f','rawvideo','-pix_fmt','nv12','-s',f'{2*S}x{2*S}','-i','-','-vf','scale=in_color_matrix=bt709:in_range=tv','-f','rawvideo','-pix_fmt','rgb24','-'], big)
    return np.frombuffer(out, np.uint8).reshape(2*S, 2*S, 3).astype(float)
def starts(n): return [0] if n <= S else sorted({*range(0, n - S, S - O), n - S})
def upscale(im):
    a = np.asarray(im.convert('RGB')); h, w = a.shape[:2]
    p = np.pad(a, ((0, max(0, S-h)), (0, max(0, S-w)), (0, 0)), mode='edge'); H, W = p.shape[:2]
    acc = np.zeros((2*H, 2*W, 3)); wt = np.zeros((2*H, 2*W, 1))
    r = np.minimum(np.arange(2*S) + 1, 2*S - np.arange(2*S)).clip(max=O*2) / (O*2); k = np.outer(r, r)[..., None]
    for y in starts(H):
        for x in starts(W):
            acc[2*y:2*y+2*S, 2*x:2*x+2*S] += tile(p[y:y+S, x:x+S]) * k; wt[2*y:2*y+2*S, 2*x:2*x+2*S] += k
    return Image.fromarray((acc / wt).clip(0, 255).astype(np.uint8)).crop((0, 0, 2*w, 2*h))
def bleed(im):   # colour under transparent pixels = nearest garment colour, so no dark or white rim appears
    a = np.asarray(im.convert('RGBA')).astype(np.uint8).copy(); rgb = Image.fromarray(a[..., :3]); m = a[..., 3] > 200
    cur, have = a[..., :3].astype(float) * m[..., None], m.astype(float)
    for _ in range(12):
        if have.all(): break
        s = np.zeros_like(cur); n = np.zeros_like(have)
        for dy, dx in ((0,1),(0,-1),(1,0),(-1,0)): s += np.roll(cur, (dy, dx), (0, 1)); n += np.roll(have, (dy, dx), (0, 1))
        new = (have == 0) & (n > 0); cur[new] = s[new] / n[new][:, None]; have[new] = 1
    cur[have == 0] = 128
    return Image.fromarray(cur.astype(np.uint8))
def job(f):
    out = 'big/' + os.path.splitext(os.path.basename(f))[0] + '.png'
    im = Image.open(f)
    if f.startswith('cut/'):
        im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 30)).getbbox())
        b = upscale(bleed(im)); al = im.getchannel('A').resize(b.size, Image.BICUBIC)
        # the upscaler frays the outline: keep the plain enlargement along the edge, the sharpened one inside
        pad = Image.new('L', (b.width + 40, b.height + 40)); pad.paste(al, (20, 20))
        inner = pad.point(lambda v: 255 * (v > 250)).filter(ImageFilter.MinFilter(13)).filter(ImageFilter.GaussianBlur(4)).crop((20, 20, 20 + b.width, 20 + b.height))
        b = Image.composite(b, im.convert('RGB').resize(b.size, Image.LANCZOS), inner); b.putalpha(al); b.save(out)
    else: upscale(im).save(out)
    return out, Image.open(out).size
os.makedirs('big', exist_ok=True)
files = sorted(glob.glob('raw/hero-*.jpg') + glob.glob('cut/look-*.png') + glob.glob('cut/items-*.png'))
with ThreadPoolExecutor(3) as ex:
    for o, s in ex.map(job, files): print(o, s)

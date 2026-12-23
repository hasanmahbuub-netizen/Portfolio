"""Prints the portrait as newspaper halftone. RED = True adds a red ink for a red pocket square (the photo in use has none).
Also writes the coarse dot list used by the 300 shops section.   python3 tools/halftone.py"""
import json, numpy as np
from PIL import Image, ImageFilter
A = 'tools/art/'; RED = False
im = Image.open(A + 'portrait.jpg').convert('RGB'); mask = Image.open(A + 'portrait-mask.png').convert('L').resize(im.size)
rgb = np.asarray(im).astype(float) / 255; m = np.asarray(mask).astype(float) / 255
lum = rgb[..., 0] * .3 + rgb[..., 1] * .59 + rgb[..., 2] * .11
red = np.clip((rgb[..., 0] - np.maximum(rgb[..., 1], rgb[..., 2]) - .22) * 5, 0, 1)
H = np.arange(im.height)[:, None]; red = red * (H > 700) * (np.arange(im.width) > 600) * RED
red = np.asarray(Image.fromarray((red * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(1.5))).astype(float) / 255
# open the shadows: hair and suit must stay readable in ink
sub = lum[m > .5]; lo, hi = np.percentile(sub, [1, 98]); t = np.clip((lum - lo) / (hi - lo), 0, 1) ** .62
loc = np.asarray(Image.fromarray((t * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(26))).astype(float) / 255
loc2 = np.asarray(Image.fromarray((t * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(7))).astype(float) / 255
t = np.clip(t + (t - loc) * .5 + (t - loc2) * .9, 0, 1)
def screen(ink, N, cell, ang):
    S = 2; n = N * S; a = np.radians(ang); y, x = np.mgrid[0:n, 0:n].astype(np.float32); c = cell * S
    u = (x * np.cos(a) + y * np.sin(a)) * np.pi / c; v = (-x * np.sin(a) + y * np.cos(a)) * np.pi / c
    th = (np.cos(u) * np.cos(v) + 1) / 2       # 0..1, dots grow from the peaks
    k = np.asarray(Image.fromarray((ink * 255).astype('uint8')).resize((n, n), Image.BICUBIC)).astype(np.float32) / 255
    out = np.clip((k - (1 - th)) * 14 + .5, 0, 1) * (k > .02)
    return Image.fromarray((out * 255).astype('uint8')).resize((N, N), Image.LANCZOS)
N = 1500; blk = screen((1 - t) * .93 * m * (1 - red), N, 6.2, 45); rd = screen(np.clip(red * m * 1.0, 0, 1), N, 6.2, 75)
b = np.asarray(blk).astype(float) / 255; r = np.asarray(rd).astype(float) / 255
al = np.maximum(b, r); col = np.zeros((N, N, 4)); w = (r * (1 - b))[..., None]
col[..., :3] = np.array([20, 18, 15]) * (1 - w) + np.array([215, 38, 30]) * w; col[..., 3] = al * 255
# for the web: two flat inks and eight steps of cover, which packs small without losing a dot
g = np.asarray(Image.fromarray(col.astype('uint8')).resize((1300, 1300), Image.LANCZOS)).copy(); cover = (np.round(g[..., 3] / 255 * 7) / 7 * 255).astype('uint8'); isred = g[..., 0].astype(int) - g[..., 1] > 90
g[..., :3] = np.where(isred[..., None], [215, 38, 30], [20, 18, 15]); g[..., 3] = cover; g[cover == 0] = [20, 18, 15, 0]; Image.fromarray(g).save('public/portrait-print.webp', lossless=True, method=6, quality=100)
Image.fromarray(col.astype('uint8')).save(A + 'portrait-print.png')
# a solid backing so paper shows white behind the dots wherever he stands
bk = np.zeros((N, N, 4), 'uint8'); bk[..., :3] = 243; bk[..., 3] = np.asarray(mask.resize((N, N))); Image.fromarray(bk).resize((750, 750)).save('public/portrait-back.webp', quality=80)
# coarse dots: x, y (0..1000), radius (0..99), red flag. 45 degree grid.
G = 104; pts = []; inkm = Image.fromarray(((1 - t) * m * 255).astype('uint8')).resize((G * 2, G * 2), Image.BOX); k = np.asarray(inkm) / 255.; rr = np.asarray(Image.fromarray((red * m * 255).astype('uint8')).resize((G * 2, G * 2), Image.BOX)) / 255.
for j in range(G * 2):
    for i in range(G * 2):
        if (i + j) % 2: continue
        v = max(k[j, i], rr[j, i])
        if v > .05: pts += [round((i + .5) / G / 2 * 1000), round((j + .5) / G / 2 * 1000), round(min(v, 1) ** .5 * 99), int(rr[j, i] > .3)]
json.dump(pts, open('src/dots.json', 'w'), separators=(',', ':')); print(len(pts) // 4, 'dots')

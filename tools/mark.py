"""Brand files: trims the logos and sets the Brain Station 23 mark in exactly 950 dots.   python3 tools/mark.py <Logos-Brand folder>"""
import sys, json, numpy as np
from PIL import Image
L = sys.argv[1]; N = 950
def trim(im):
    a = np.asarray(im)[..., 3] > 60; r = np.where(a.sum(1) > 3)[0]; c = np.where(a.sum(0) > 3)[0]; return im.crop((c[0], r[0], c[-1] + 1, r[-1] + 1))
def save(im, w, f): im.resize((w, round(w * im.height / im.width)), Image.LANCZOS).save(f'public/{f}.webp', quality=90, method=6)
b = trim(Image.open(L + '/BRAIN STATION 23 Logo 1.png').convert('RGBA')); col = (np.asarray(b)[..., 3] > 60).sum(0) > 3
x = b.height // 2
while col[x]: x += 1
gap = x
while not col[x]: x += 1
m, w = trim(b.crop((0, 0, gap, b.height))), trim(b.crop((x, 0, b.width, b.height))); print('logo', b.size, 'mark', m.size, 'word', w.size)
save(b, 900, 'bs23'); save(w, 900, 'bs23-word'); save(trim(Image.open(L + '/ERP23_dark Blue.png').convert('RGBA')), 700, 'erp23')
a = np.asarray(m)[..., 3] > 128; H, W = a.shape
def pts(c, ox, oy):
    out, r, y, k = [], 0, oy, c * .3
    while y < H:
        x = ox + (c / 2 if r % 2 else 0)
        while x < W:
            if all(0 <= int(y + q) < H and 0 <= int(x + p) < W and a[int(y + q), int(x + p)] for p, q in ((0, 0), (k, 0), (-k, 0), (0, k), (0, -k))): out.append((x / W, y / H))
            x += c
        y += c * .866; r += 1
    return out
hit = None
for c in np.arange(W / 48, W / 26, W / 6000):
    for ox in (.1, .35, .6, .85):
        for oy in (.2, .5, .8):
            p = pts(c, ox * c, oy * c)
            if len(p) == N: hit = (p, c / W)
        if hit: break
    if hit: break
p, c = hit; assert len(p) == N; print(len(p), 'dots, cell', round(c, 4))
json.dump({'cell': round(c, 5), 'h': round(H / W, 4), 'word': [round(m.width / b.width, 4), round(x / b.width, 4)], 'p': [round(v * 1000) for q in p for v in q]}, open('src/mark.json', 'w'), separators=(',', ':'))
im = Image.new('RGB', (900, round(900 * H / W)), '#0d1d45')
from PIL import ImageDraw
d = ImageDraw.Draw(im); r = c * 900 * .42
for q in p: X, Y = q[0] * 900, q[1] * 900 * H / W; d.ellipse((X - r, Y - r, X + r, Y + r), fill='#159fe3')
if len(sys.argv) > 2: im.save(sys.argv[2])

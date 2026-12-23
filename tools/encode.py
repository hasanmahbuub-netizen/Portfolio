"""Turns renders into web files.  python3 tools/encode.py <work dir> [pages|front|stacks|loupe ...]"""
import sys, os, glob, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
W, what = sys.argv[1], sys.argv[2:] or ['pages', 'front', 'stacks', 'loupe']; F = 'public/film'; os.makedirs(F, exist_ok=True)
def one(src, dst, q, size=None):
    os.makedirs(os.path.dirname(dst), exist_ok=True); im = Image.open(src).convert('RGB'); im = im.resize(size, Image.LANCZOS) if size else im; im.save(dst, quality=q, **({'speed': 5} if dst.endswith('avif') else {'method': 5}))
def seq(name, q, size=None):
    fs = sorted(glob.glob(f'{W}/{name}/*.png'))
    with ThreadPoolExecutor(6) as ex: list(ex.map(lambda f: one(f, f'{F}/{name}/{os.path.basename(f)[:3]}.avif', q, size), fs))
    print(name, len(fs), 'frames', sum(os.path.getsize(x) for x in glob.glob(f'{F}/{name}/*.avif')) // 1024, 'KB')
if 'pages' in what:
    for i in range(9): one(f'{W}/pages/p{i}.png', f'public/pages/p{i}.webp', 78)
if 'front' in what:
    for v, q in (('', 80), ('-m', 80)):
        if os.path.exists(f'{W}/rest{v}/000.png'): one(f'{W}/rest{v}/000.png', f'{F}/rest{v}.webp', q)
        seq('open' + v, 42, None if v else (1280, 960))
        if len(glob.glob(f'{W}/spin{v}/*.png')) > 24: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '24', '-i', f'{W}/spin{v}/%03d.png', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '21', '-preset', 'slow', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-movflags', '+faststart', '-an', f'{F}/spin{v}.mp4'])
if 'stacks' in what:
    for v in ('', '-m'):
        fs = sorted(glob.glob(f'{W}/stacks{v}/*.png'))
        if fs: seq('stacks' + v, 45, None if v else (1280, 720)); one(fs[-1], f'{F}/stacks{v}.webp', 76)
if 'loupe' in what and os.path.exists(f'{W}/loupe.png'): Image.open(f'{W}/loupe.png').resize((760, 760), Image.LANCZOS).save('public/loupe.webp', quality=86)

"""Seamless paper stocks for the site (public/paper/*.webp). Same recipe as the reels' collage kit.
Run from the project root: python scripts/build-textures.py"""
import numpy as np
from PIL import Image, ImageFilter

S = 768
rng = np.random.default_rng(9)

def noise(scale):
    n = max(2, S // scale)
    a = np.tile((rng.random((n, n)) * 255).astype("uint8"), (3, 3))
    im = Image.fromarray(a).resize((S * 3, S * 3), Image.BICUBIC)
    return np.asarray(im, float)[S:2 * S, S:2 * S] / 255 - 0.5

def fibres(n):
    a = np.zeros((S, S), "float32")
    for _ in range(n):
        x, y, t = rng.uniform(0, S), rng.uniform(0, S), rng.uniform(0, 6.28)
        v = rng.choice([-1, 1])
        for _ in range(int(rng.uniform(12, 46))):
            a[int(y) % S, int(x) % S] = v
            t += rng.normal(0, 0.16); x += np.cos(t); y += np.sin(t)
    b = np.tile((127 + 127 * a).astype("uint8"), (3, 3))
    im = Image.fromarray(b).filter(ImageFilter.GaussianBlur(0.7))
    return (np.asarray(im, float)[S:2 * S, S:2 * S] - 127) / 127

def paper(name, rgb, grain, blotch, fib, q):
    k = grain * noise(1) + grain * 0.8 * noise(3) + blotch * (noise(48) + 0.5 * noise(128)) + fib * fibres(700)
    a = np.clip(np.array(rgb)[None, None] * (1 + k[..., None]), 0, 255)
    Image.fromarray(a.astype("uint8")).save(f"public/paper/{name}.webp", quality=q, method=6)

paper("ivory", (236, 228, 214), 0.05, 0.07, 0.12, 72)
paper("velvet", (54, 30, 36), 0.18, 0.13, 0.34, 90)
paper("gold", (207, 167, 105), 0.11, 0.07, 0.16, 66)
paper("dark", (38, 20, 25), 0.18, 0.22, 0.34, 92)

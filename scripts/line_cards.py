#!/usr/bin/env python3
"""Card and header images for three research lines.

  opt  Taurus dark cloud B213/L1495 in DSS2 red (optical): background stars
       thin out behind the dust filament, the light an optical polarimeter
       measures. HiPS tiles from the IRSA mirror, cached in .cache/hips/. Writes public/sky/opt-taurus-{960,1920}.webp.
  hfs  Mon OB1: Herschel 250 um filament ridges laid over the multi-band
       composite, cropped on NGC 2264. Reads public/sky/comp-monoceros_ob1-1920
       and -ridges-1920 (scripts/composites.py). Writes public/sky/hfs-card-960.webp.
  ml   G202.3+2.5: Herschel 250 um with the U-Net filament pixels. Reads
       public/sky/unet-herschel.webp and unet-data.png (scripts/unet_filaments.py).
       Writes public/sky/ml-card-960.webp.

    LMC_DATA=<lmc-data> uv run --python 3.12 --with healpy --with reproject \\
        --with astropy-healpix --with astropy --with matplotlib --with scipy \\
        --with scikit-image --with pillow python scripts/line_cards.py [opt hfs ml]
  (opt imports composites.py, which needs LMC_DATA set though it reads nothing there.)

The field each image shows is in src/data/facts.json (`fields`).
"""

import sys
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, label, zoom

ROOT = Path(__file__).resolve().parent.parent
SKY = ROOT / "public/sky"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from facts import field  # noqa: E402

SIGNAL = np.array([255, 61, 36], float) / 255  # --signal in global.css


def save(a, stem, widths=(960,)):
    im = Image.fromarray((np.clip(a, 0, 1) * 255 + 0.5).astype(np.uint8))
    for w in widths:
        im.resize((w, w), Image.LANCZOS).save(SKY / f"{stem}-{w}.webp", quality=84, method=6)
        print(SKY / f"{stem}-{w}.webp")


def opt():
    import composites as c
    from scipy.ndimage import median_filter
    l, b, fov = field("taurus_b213")
    # The field avoids the plate seams and a satellite trail a wider DSS2 cut
    # showed; Pan-STARRS1 has no seams but its cell edges streak this area.
    c.SURVEYS["dss2r"] = ("https://irsa.ipac.caltech.edu/data/hips/CDS/DSS2/red", 9, "DSS2 red")
    r = dict(frame="galactic", centre=(l, b), fov=fov, n=2048)
    a = np.nan_to_num(c.fetch("taurus_b213", "dss2r", r, c.target_wcs(r)).astype(float), nan=0.0)[::-1]  # FITS row 0 is south; images put north up
    # Plate background from a median on a 4x coarser grid (stars do not move
    # it), subtracted so the dark lane shows as missing stars, not as a step.
    bg = zoom(median_filter(a[::4, ::4], 31), 4, order=1)[: a.shape[0], : a.shape[1]]
    x = a - bg
    lo, hi = np.percentile(x, [30, 99.85])
    x = np.clip((x - lo) / (hi - lo), 0, None)
    x = np.arcsinh(x / 0.04) / np.arcsinh(1 / 0.04)
    # The dust itself, from the smoothed plate: a faint warm glow where the
    # cloud scatters light, so the lane reads as dust rather than as a gap.
    d = gaussian_filter(bg, 16)
    d = np.clip((d - np.percentile(d, 5)) / (np.percentile(d, 99.5) - np.percentile(d, 5)), 0, 1) ** 1.5
    rgb = x[..., None] * np.array([0.96, 0.95, 1.0]) + 0.14 * d[..., None] * np.array([1.0, 0.55, 0.25])
    save(rgb, "opt-taurus", (960, 1920))


def hfs():
    comp = np.asarray(Image.open(SKY / "comp-monoceros_ob1-1920.webp").convert("RGB"), float) / 255
    rid = np.asarray(Image.open(SKY / "comp-monoceros_ob1-ridges-1920.webp").convert("RGB"), float) / 255
    # Only the strong ridges: at this zoom the filter also traces faint
    # structure everywhere, which reads as a web of veins. Screen them over the
    # composite so the gas and stars stay underneath.
    s = rid.max(axis=2)
    s = np.clip((s - 0.3) / 0.7, 0, 1) ** 1.5
    out = 1 - (1 - comp * 0.9) * (1 - s[..., None] * SIGNAL * 1.1)
    L, B, W = field("monoceros_ob1")
    l, b, w = field("ngc2264")
    n = comp.shape[0]
    px = n / W
    cx, cy = n / 2 - (l - L) * px, n / 2 - (b - B) * px  # l grows to the left, b up
    h = w * px / 2
    crop = out[int(cy - h):int(cy + h), int(cx - h):int(cx + h)]
    save(crop, "hfs-card")


def ml():
    base = np.asarray(Image.open(SKY / "unet-herschel.webp").convert("L"), float) / 255
    cls = np.asarray(Image.open(SKY / "unet-data.png").convert("RGB"))[..., 0] > 0
    n = base.shape[0]
    from skimage.morphology import skeletonize
    # Drop specks: components under 30 class pixels are noise at this scale.
    lab, k = label(cls)
    sizes = np.bincount(lab.ravel())
    keep = sizes >= 30
    keep[0] = False
    cls = keep[lab]
    # Each detected filament drawn as its centre line: the class map is blobby
    # at its own resolution, the skeleton shows what the network traced.
    m = zoom(cls.astype(float), n / cls.shape[0], order=1) > 0.5
    sk = skeletonize(m).astype(float)
    edge = np.clip(gaussian_filter(sk, 1.2) * 4, 0, 1)
    glow = gaussian_filter(sk, 5) * 12
    # Herschel in a cool grey-blue so the red network stands apart from it.
    g = np.clip((base - np.percentile(base, 2)) / (np.percentile(base, 99.7) - np.percentile(base, 2)), 0, 1) ** 0.75
    rgb = g[..., None] * np.array([0.62, 0.70, 0.82])
    rgb = rgb * (1 - 0.55 * edge[..., None]) + edge[..., None] * SIGNAL * 0.95 + glow[..., None] * SIGNAL * 0.35
    save(rgb, "ml-card")


if __name__ == "__main__":
    for job in sys.argv[1:] or ["opt", "hfs", "ml"]:
        {"opt": opt, "hfs": hfs, "ml": ml}[job]()

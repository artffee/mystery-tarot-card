#!/usr/bin/env python3
"""Generate display-sized WebP derivatives; never modify original artwork.
Run from the project root with Python 3 and Pillow. Re-run after adding art.
"""
import hashlib
import json
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
OUT = PUBLIC / 'images/responsive'
OUT.mkdir(exist_ok=True)
WIDTHS = (240,)
FEATURED = {"the-emperor.jpg", "the-star.webp", "cat-stellar.webp", "alien-back.jpg", "bd01.webp", "bd02.webp", "bd03.webp", "sealed-envelope-logo.webp", "mystery-universal-back.webp"}

def generate(path):
    url = '/' + path.relative_to(PUBLIC).as_posix()
    with Image.open(path) as original:
        art = ImageOps.exif_transpose(original).convert('RGB' if original.mode != 'RGBA' else 'RGBA')
        width, height = art.size
        variants = []
        # Hash avoids collisions between equally named cards from different decks.
        key = hashlib.sha256(url.encode()).hexdigest()[:12]
        for target in ((240, 480, 720) if path.name in FEATURED else WIDTHS):
            if target >= width:
                continue
            destination = OUT / f'{key}-{target}.webp'
            if not destination.exists() or destination.stat().st_mtime < path.stat().st_mtime:
                art.resize((target, round(height * target / width)), Image.Resampling.LANCZOS).save(destination, 'WEBP', quality=88, method=5)
            variants.append([target, '/' + destination.relative_to(PUBLIC).as_posix()])
        # Some source WebPs are already very efficient. Never offer a smaller
        # derivative that costs more bytes than an equal-or-larger alternative.
        best_bytes = path.stat().st_size
        efficient = []
        for target, variant in reversed(variants):
            derivative = PUBLIC / variant.lstrip('/')
            size = derivative.stat().st_size
            if size < best_bytes:
                efficient.append([target, variant])
                best_bytes = size
            else:
                derivative.unlink()
        return url, {'width': width, 'height': height, 'variants': list(reversed(efficient))}

files = sorted(p for p in (PUBLIC / 'images').rglob('*')
               if p.is_file() and p.suffix.lower() in ('.webp', '.jpg', '.jpeg', '.png')
               and 'responsive' not in p.parts and '-thumb' not in p.stem)
with ThreadPoolExecutor(max_workers=4) as pool:
    manifest = dict(pool.map(generate, files))
(ROOT / 'lib/responsive-art.json').write_text(json.dumps(manifest, separators=(',', ':')) + '\n')
print(f'Prepared responsive artwork for {len(manifest)} originals; originals unchanged.')

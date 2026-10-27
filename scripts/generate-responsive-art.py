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
# Keep new derivatives focused on displayed previews; reuse catalogue thumbnails.
PREVIEW_CODES = {"pd00","pd08","pd17","kg01","aa02","hg01","mf02","mf17","mf19","hl01","hl02","hl04","mc18","ar18","mr01","mt17","cf00","cf17","cf38","of12","cl00","cl03","cl17"}
FEATURED = {"the-emperor.jpg", "the-star.webp", "cat-stellar.webp", "alien-back.jpg", "bd01.webp", "bd02.webp", "bd03.webp", "sealed-envelope-logo.webp", "mystery-universal-back.webp"}

def generate(path):
    url = '/' + path.relative_to(PUBLIC).as_posix()
    with Image.open(path) as original:
        art = ImageOps.exif_transpose(original).convert('RGB' if original.mode != 'RGBA' else 'RGBA')
        width, height = art.size
        variants = []
        # Hash avoids collisions between equally named cards from different decks.
        key = hashlib.sha256(url.encode()).hexdigest()[:12]
        for target in ((240, 480, 720) if path.name in FEATURED else WIDTHS if path.stem in PREVIEW_CODES else ()):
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
        thumb = path.with_name(path.stem + '-thumb.webp')
        if thumb.exists():
            with Image.open(thumb) as thumbnail:
                tw, th = thumbnail.size
            if tw < width and thumb.stat().st_size < path.stat().st_size:
                efficient.append([tw, '/' + thumb.relative_to(PUBLIC).as_posix()])
        best = path.stat().st_size
        selected = []
        for target in sorted({w for w, _ in efficient}, reverse=True):
            candidates = [u for w, u in efficient if w == target]
            candidate = min(candidates, key=lambda u: (PUBLIC / u.lstrip('/')).stat().st_size)
            size = (PUBLIC / candidate.lstrip('/')).stat().st_size
            if size < best:
                selected.append([target, candidate])
                best = size
        return url, {'width': width, 'height': height, 'variants': list(reversed(selected))}

files = sorted(p for p in (PUBLIC / 'images').rglob('*')
               if p.is_file() and p.suffix.lower() in ('.webp', '.jpg', '.jpeg', '.png')
               and 'responsive' not in p.parts and '-thumb' not in p.stem)
with ThreadPoolExecutor(max_workers=4) as pool:
    manifest = dict(pool.map(generate, files))
(ROOT / 'lib/responsive-art.json').write_text(json.dumps(manifest, separators=(',', ':')) + '\n')
print(f'Prepared responsive artwork for {len(manifest)} originals; originals unchanged.')

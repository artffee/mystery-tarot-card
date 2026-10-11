"""Import the four Library PDF decks into web artwork and card records.

Usage: python3 scripts/import-cosmic-tarot.py /absolute/path/to/pdf-sources
Requires PyMuPDF and Pillow. Original PDFs are never modified.
"""
from pathlib import Path
from collections import Counter
from PIL import Image
import fitz
import io
import json
import re
import shutil
import sys

SOURCE = Path(sys.argv[1])
ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "public/images/cosmic"
PDFS = ROOT / "public/downloads"
ART.mkdir(parents=True, exist_ok=True)
PDFS.mkdir(parents=True, exist_ok=True)
SUITS = ["Wands", "Cups", "Swords", "Pentacles"]
RANKS = ["Ace", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "Page", "Knight", "Queen", "King"]


def suit(i):
    return "Major Arcana" if i < 22 else SUITS[(i - 22) // 14]


def title(s):
    return s.title().replace(" Of ", " of ").replace(" The ", " the ")


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def clean(s):
    return " ".join(s.split())


def render(page, key, rect=None):
    rect = rect or page.rect
    pix = page.get_pixmap(matrix=fitz.Matrix(630 / rect.width, 630 / rect.width), clip=rect, alpha=False)
    im = Image.frombytes("RGB", [pix.width, pix.height], pix.samples)
    im.save(ART / (key + ".webp"), "WEBP", quality=87, method=6)
    im.thumbnail((280, 480))
    im.save(ART / (key + "-thumb.webp"), "WEBP", quality=82, method=6)


def record(deck, prefix, i, number, name, subtitle, reading, keywords, shadow=None, action=None, full=None):
    code = prefix + str(i).zfill(2)
    card = dict(slug=deck + "-" + slug(name), code=code, deck=deck, number=number,
                name=title(name), subtitle=subtitle, reading=reading, keywords=keywords,
                suit=suit(i), index=i, image="/images/cosmic/" + code + ".webp",
                thumbnail="/images/cosmic/" + code + "-thumb.webp")
    for k, v in [("shadow", shadow), ("action", action), ("full", full)]:
        if v:
            card[k] = v
    return card


def guide_segments(doc, start, pattern):
    body = "\n".join("\n".join(p.get_text().splitlines()[4:]) for p in list(doc)[start:])
    matches = list(re.finditer(pattern, body, re.M))
    assert len(matches) == 78, (len(matches), doc.name)
    return [(m.group(0), body[m.end():matches[j + 1].start() if j + 1 < len(matches) else len(body)])
            for j, m in enumerate(matches)]


records = []
# Power Animal: the phone PDF includes every individual front and the common back.
power = fitz.open(SOURCE / "Power_Animal_Phone_View.pdf")
power_guide = fitz.open(SOURCE / "Power_Animal_Guide.pdf")
heading = r"^(?:(?:0|[IVX]+)\. .+|(?:ACE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE|TEN|PAGE|KNIGHT|QUEEN|KING) OF (?:WANDS|CUPS|SWORDS|PENTACLES))$"
segments = guide_segments(power_guide, 3, heading)
for i in range(78):
    lines = power[i].get_text().strip().splitlines()
    name, subtitle = lines[-2:]
    guide_name, body = segments[i]
    assert re.sub(r"^(?:0|[IVX]+)\. ", "", guide_name) == name
    upright = clean(body.split("Upright.", 1)[1].split("Reversed.", 1)[0])
    shadow = clean(body.split("Reversed.", 1)[1])
    number = lines[0] if i < 22 else RANKS[(i - 22) % 14]
    animal, theme = subtitle.split(" / ", 1)
    records.append(record("power-animal-divine", "pd", i, number, name, title(subtitle), upright,
                          [title(animal), theme.lower()], shadow=shadow))
    render(power[i], "pd" + str(i).zfill(2))
render(power[78], "power-animal-divine-back")

# Kukeri: extract exactly the four finished card rectangles from each front sheet.
kukeri = fitz.open(SOURCE / "Kukeri_Cosmic_Guardians_Full_78_Card_Deck.pdf")
index = []
for page in list(kukeri)[2:7]:
    lines = page.get_text().splitlines()
    for n, line in enumerate(lines):
        if " / " in line and n >= 3 and not line.startswith("K U K"):
            index.append((lines[n - 3], lines[n - 2], line.split(" / ")))
assert len(index) == 78, len(index)
card_rects = [fitz.Rect(100.4882, 50.1732, 298.9134, 390.3307),
              fitz.Rect(313.0866, 50.1732, 511.5118, 390.3307),
              fitz.Rect(100.4882, 401.6693, 298.9134, 741.8268),
              fitz.Rect(313.0866, 401.6693, 511.5118, 741.8268)]
for i, (number, name, keywords) in enumerate(index):
    page = kukeri[7 + 2 * (i // 4)]
    rect = card_rects[i % 4]
    assert name.upper() in page.get_text(clip=rect), (i, name)
    records.append(record("kukeri-cosmic-guardians", "kg", i,
                          number if i < 22 else RANKS[(i - 22) % 14], name,
                          "Cosmic Guardians", " / ".join(keywords), [x.lower() for x in keywords],
                          full="Notice what draws your eye in the guardian’s world. Which of these themes feels closest to your question today?"))
    render(page, "kg" + str(i).zfill(2), rect)
render(kukeri[8], "kukeri-cosmic-guardians-back", card_rects[0])

# Angels: titles and poetic subtitles are in the individual-card PDF; the guide supplies both meanings.
angels = fitz.open(SOURCE / "Angels_of_the_Aether_Full_78_Card_Deck.pdf")
angel_guide = fitz.open(SOURCE / "Angels_of_the_Aether_Reading_and_Print_Guide.pdf")
angel_heading = r"^(?:(?:0|[IVX]+) / .+|(?:ACE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE|TEN|PAGE|KNIGHT|QUEEN|KING) OF (?:WANDS|CUPS|SWORDS|PENTACLES))$"
# The Angels guide uses five header lines instead of the Power Animal guide's four.
body = "\n".join("\n".join(p.get_text().splitlines()[5:]) for p in list(angel_guide)[2:])
matches = list(re.finditer(angel_heading, body, re.M))
assert len(matches) == 78, len(matches)
for i in range(78):
    lines = angels[i].get_text().strip().splitlines()
    name, subtitle = lines[1:3]
    block = body[matches[i].end():matches[i + 1].start() if i + 1 < len(matches) else len(body)]
    guide_name = matches[i].group(0).split(" / ")[-1]
    assert guide_name == name, (i, name, guide_name)
    upright, shadow = map(clean, block.split("Reversed:", 1))
    keywords = [x.strip().lower() for x in upright.split(",")]
    records.append(record("angels-of-the-aether", "aa", i,
                          lines[0] if i < 22 else RANKS[(i - 22) % 14], name, subtitle,
                          upright + ".", keywords, shadow=shadow + "."))
    render(angels[i], "aa" + str(i).zfill(2))
render(angels[78], "angels-of-the-aether-back")

# Hawaiian Goddess: preserve the finished card frame while keeping its reading as accessible HTML.
hawaiian = fitz.open(SOURCE / "Hawaiian_Goddess_Cosmic_Tarot_Full_78_Card_Deck.pdf")
for i in range(78):
    p = hawaiian[i + 3]
    blocks = p.get_text("blocks")
    def at(y):
        return clean(next(b[4] for b in blocks if abs(b[1] - y) < 2))
    number, name, subtitle, keys = at(66.3), at(433.6), at(459.9), at(490.5)
    text = p.get_text()
    upright = clean(text.split("Upright.", 1)[1].split("Shadow.", 1)[0])
    shadow = clean(text.split("Shadow.", 1)[1].split("Reflect.", 1)[0])
    action = clean(text.split("Reflect.", 1)[1])
    records.append(record("hawaiian-goddess", "hg", i,
                          number if i < 22 else RANKS[(i - 22) % 14], name, title(subtitle),
                          upright, [x.strip().lower() for x in keys.split(" / ")], shadow=shadow, action=action))
    render(p, "hg" + str(i).zfill(2), fitz.Rect(86, 43, 346, 485))
back_rects = [x["rect"] for x in hawaiian[81].get_drawings() if x["type"] == "f" and 150 < x["rect"].width < 300 and x["rect"].height > 250]
render(hawaiian[81], "hawaiian-goddess-back", back_rects[0] if back_rects else fitz.Rect(108, 105, 324, 438))

assert Counter(c["deck"] for c in records) == {k: 78 for k in ["power-animal-divine", "kukeri-cosmic-guardians", "angels-of-the-aether", "hawaiian-goddess"]}
assert len({c["slug"] for c in records}) == len(records) == 312
assert len({c["code"] for c in records}) == 312
for c in records:
    assert c["reading"] and c["keywords"] and c["name"]
(ROOT / "lib/cosmic-card-data.json").write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n")

downloads = ["Power_Animal_Phone_View.pdf", "Power_Animal_Guide.pdf", "Power_Animal_US_Letter.pdf",
             "Kukeri_Cosmic_Guardians_Full_78_Card_Deck.pdf", "Angels_of_the_Aether_Full_78_Card_Deck.pdf",
             "Angels_of_the_Aether_Reading_and_Print_Guide.pdf", "Hawaiian_Goddess_Cosmic_Tarot_Full_78_Card_Deck.pdf"]
for name in downloads:
    src, dst = SOURCE / name, PDFS / name
    if src.stat().st_size <= 25 * 1024 * 1024:
        shutil.copyfile(src, dst)
    else:
        doc = fitz.open(src)
        doc.save(dst, garbage=4, deflate=True)
        if dst.stat().st_size > 25 * 1024 * 1024:
            seen = set()
            for page in doc:
                for x in page.get_images():
                    if x[0] in seen:
                        continue
                    seen.add(x[0])
                    original = doc.extract_image(x[0])
                    im = Image.open(io.BytesIO(original["image"])).convert("RGB")
                    buf = io.BytesIO()
                    im.save(buf, "JPEG", quality=90, optimize=True)
                    if len(buf.getvalue()) < len(original["image"]):
                        page.replace_image(x[0], stream=buf.getvalue())
            dst.unlink()
            doc.save(dst, garbage=4, deflate=True)
        assert dst.stat().st_size < 25 * 1024 * 1024, name
    print(name, dst.stat().st_size)
print("Imported 312 cards, four backs, and seven PDF downloads.")

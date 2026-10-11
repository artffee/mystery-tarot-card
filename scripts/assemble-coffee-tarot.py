"""Split the generated print-sheet assets and publish Coffee Tarot PDFs.

Usage: python3 scripts/assemble-coffee-tarot.py /absolute/path/to/image-manifest.json
Manifest: {cover: '/path.png', sheets: [{id:'sheet-01',path:'/path.png'},...], back:'/path.png'}.
Image processing only separates sheet cells and converts formats; illustrations are unchanged.
Requires Pillow, reportlab and pypdf.
"""
import hashlib
import io
import json
import sys
from pathlib import Path
from xml.sax.saxutils import escape
from PIL import Image
from pypdf import PdfReader
from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / 'public/images/coffee'
OUT = ROOT / 'public/downloads'
CARDS = json.loads((ROOT/'lib/coffee-card-data.json').read_text())
INK = colors.HexColor('#302118')
RED = colors.HexColor('#b83b2c')
TEAL = colors.HexColor('#177f85')
CREAM = colors.HexColor('#fff8e9')
PAPER = colors.HexColor('#f4ecd8')
# Generated sheets have slight variations in the height of the two rows.
# These visually checked outer-frame joins prevent a neighboring number badge
# from appearing along the bottom edge of a card. Coordinates use 1254px sources.
ROW_JOINS = [627, 621, 624, 627, 628, 617, 627, 628, 627, 627, 628, 628, 629]
BODY = ParagraphStyle('body',fontName='Helvetica',fontSize=10,leading=15,textColor=INK,spaceAfter=8)
SMALL = ParagraphStyle('small',parent=BODY,fontSize=9,leading=12)
READING = ParagraphStyle('reading',parent=BODY,fontSize=9,leading=12)

def paragraph(c, text, x, top, width, style=BODY):
    p = Paragraph(text, style)
    _, h = p.wrap(width, 1000)
    p.drawOn(c, x, top-h)
    return top-h

def frame(c,w,h,page=None):
    c.setFillColor(CREAM); c.rect(0,0,w,h,fill=1,stroke=0)
    c.setStrokeColor(TEAL); c.setLineWidth(1); c.line(38,34,w-38,34)
    c.setFillColor(INK); c.setFont('Helvetica',8)
    c.drawString(38,22,'COFFEE TAROT - 1950s POP ART EDITION')
    if page is not None: c.drawRightString(w-38,22,str(page))

def heading(c,label,title,w,h,page=None):
    frame(c,w,h,page)
    c.setFillColor(RED); c.setFont('Helvetica-Bold',9); c.drawString(38,h-42,label)
    c.setFillColor(INK); c.setFont('Times-Bold',26); c.drawString(38,h-72,title)
    return h-93

def jpeg_reader(path):
    im=Image.open(path).convert('RGB'); b=io.BytesIO(); im.save(b,'JPEG',quality=91,optimize=True)
    return ImageReader(io.BytesIO(b.getvalue()))

READERS = {}
def reader(code):
    if code not in READERS: READERS[code]=jpeg_reader(ART/f'{code}.webp')
    return READERS[code]

GUIDE_READERS = {}
def guide_reader(code):
    if code not in GUIDE_READERS: GUIDE_READERS[code]=jpeg_reader(ART/f'{code}-thumb.webp')
    return GUIDE_READERS[code]

def save_web(im, code):
    im=im.convert('RGB').resize((640,960),Image.Resampling.LANCZOS)
    im.save(ART/f'{code}.webp','WEBP',quality=91,method=6)
    thumb=im.resize((240,360),Image.Resampling.LANCZOS)
    thumb.save(ART/f'{code}-thumb.webp','WEBP',quality=85,method=6)

def cover_page(c,w,h,subtitle):
    frame(c,w,h,1)
    c.setFillColor(RED); c.setFont('Helvetica-Bold',11); c.drawString(40,h-62,'1950s POP ART EDITION')
    c.setFillColor(INK); c.setFont('Times-Bold',60)
    c.drawString(40,h-139,'COFFEE'); c.drawString(40,h-198,'TAROT')
    c.setFillColor(TEAL); c.setFont('Helvetica-Bold',15); c.drawString(42,h-238,subtitle)
    paragraph(c,'78 little revelations.<br/>Freshly brewed.',42,h-264,200,ParagraphStyle('covertext',parent=BODY,fontSize=17,leading=25))
    c.drawImage(reader('cf00'),w-237,h-438,width=195,height=292.5)
    y=h-475
    y=paragraph(c,'An original tarot world inside a 1950s diner. Cherry red, turquoise, cream paper and bold halftone printwork turn familiar coffee rituals into the full tarot journey.',42,y,w-84)
    y=paragraph(c,'22 Major Arcana + 56 Minor Arcana<br/>Wands / Cups / Swords / Pentacles',42,y-10,w-84)
    y=paragraph(c,'Original coffee interpretations, traditional tarot names.<br/>Made for reflection, conversation and an unhurried cup.',42,y-8,w-84)
    c.showPage()

def instructions(c,w,h,page=2):
    y=heading(c,'THE HOUSE BLEND','Read, shuffle, print.',w,h,page)
    sections=[
      ('A little daily ritual','Ask an open question, shuffle and choose one card. Read the upright invitation, notice the shadow interpretation, then use the reflection question to bring it into your day. For a three-card reading, try: what is brewing / what needs stirring / what can I pour into next.'),
      ('Four familiar suits','Wands are cinnamon stirrers: ideas, energy and action. Cups are coffee cups: feelings and relationships. Swords are silver spoons: thought, truth and choices. Pentacles are coffee tokens: work, resources and practical care.'),
      ('Choose your paper','Use the US Letter file for 8.5 x 11-inch paper, or the A4 file for 210 x 297 mm. Each front sheet contains six different cards, followed immediately by its six matching backs. There are 13 sheet pairs for the complete 78-card deck.'),
      ('Print at actual size','Choose 100% or Actual size. Turn off Fit to page. Cards finish at 2.5 x 3.75 inches (63.5 x 95.25 mm). Use duplex printing with long-edge binding. Test the first front/back pair on ordinary paper; hold it to light and adjust the paper feed if the front and back do not align. All backs share the same design.'),
      ('Cut and keep','Cut on the small corner marks with a ruler and craft knife or paper cutter. The artwork sits inside a cream frame, leaving space around the title and illustrations. Round the corners if you like. The phone PDF also gives every front individually and the common back.'),
    ]
    for title,text in sections:
        c.setFillColor(TEAL); c.setFont('Helvetica-Bold',11); c.drawString(38,y,title); y-=15
        y=paragraph(c,escape(text),38,y,w-76,SMALL)-19
    c.setStrokeColor(INK); c.setLineWidth(1); c.line(38,71,110,71); c.line(38,68,38,74); c.line(110,68,110,74)
    c.setFillColor(INK);c.setFont('Helvetica',8);c.drawString(38,56,'Calibration line: 1 inch / 25.4 mm at 100% scale')
    c.showPage()

def full_deck():
    path=OUT/'Coffee_Tarot_1950s_Full_Deck.pdf'
    c=Canvas(str(path),pagesize=(288,432),pageCompression=1)
    c.setTitle('Coffee Tarot - Full 78-Card Deck - 1950s Pop Art Edition')
    c.setAuthor('Mystery Tarot Card')
    for card in CARDS:
        c.bookmarkPage(card['code']); c.addOutlineEntry(f"{card['number']} - {card['name']} / {card['subtitle']}",card['code'],0)
        c.drawImage(reader(card['code']),0,0,width=288,height=432)
        c.showPage()
    c.bookmarkPage('back');c.addOutlineEntry('Matching card back','back',0)
    c.drawImage(reader('coffee-popart-back'),0,0,width=288,height=432);c.showPage();c.save()
    assert len(PdfReader(path).pages)==79
    return path

def crop_marks(c,x,y,cw,ch):
    c.setStrokeColor(colors.HexColor('#666666'));c.setLineWidth(.35)
    for px,py,sx,sy in [(x,y,-1,-1),(x+cw,y,1,-1),(x,y+ch,-1,1),(x+cw,y+ch,1,1)]:
        c.line(px+sx*2,py,px+sx*7,py);c.line(px,py+sy*2,px,py+sy*7)

def print_deck(size,label):
    path=OUT/f'Coffee_Tarot_1950s_{label}.pdf'
    w,h=size;c=Canvas(str(path),pagesize=size,pageCompression=1)
    c.setTitle(f'Coffee Tarot - {label} Print Deck - 1950s Pop Art Edition');c.setAuthor('Mystery Tarot Card')
    instructions(c,w,h,1)
    cw,ch,gap=180,270,12
    x0=(w-(3*cw+2*gap))/2;y0=(h-(2*ch+gap))/2
    for sheet in range(13):
        for side in ['FRONTS','BACKS']:
            c.setFillColor(colors.white);c.rect(0,0,w,h,fill=1,stroke=0)
            c.setFillColor(INK);c.setFont('Helvetica-Bold',9)
            c.drawCentredString(w/2,h-30,f'COFFEE TAROT - {side} - SHEET {sheet+1:02d} / 13')
            for slot in range(6):
                x=x0+(slot%3)*(cw+gap);y=y0+(1-slot//3)*(ch+gap)
                code=CARDS[sheet*6+slot]['code'] if side=='FRONTS' else 'coffee-popart-back'
                c.drawImage(reader(code),x,y,width=cw,height=ch);crop_marks(c,x,y,cw,ch)
            c.setFont('Helvetica',8);c.drawCentredString(w/2,28,'Actual size / 100% - 2.5 x 3.75-inch cards - duplex, long-edge binding')
            c.showPage()
    c.save();assert len(PdfReader(path).pages)==27
    return path

def reading_guide():
    path=OUT/'Coffee_Tarot_1950s_Reading_Guide.pdf';w,h=letter
    c=Canvas(str(path),pagesize=letter,pageCompression=1)
    c.setTitle('Coffee Tarot - All 78 Readings and Print Guide');c.setAuthor('Mystery Tarot Card')
    cover_page(c,w,h,'The readings & print guide');instructions(c,w,h)
    for start in range(0,78,4):
        y=heading(c,'THE COMPLETE 78-CARD JOURNEY','A reading with every cup.',w,h,3+start//4)
        for card in CARDS[start:start+4]:
            top=y
            c.drawImage(guide_reader(card['code']),38,top-117,width=78,height=117)
            x=130;width=w-x-38
            c.setFillColor(RED);c.setFont('Helvetica-Bold',8);c.drawString(x,top-2,f"{card['number']} / {card['suit'].upper()}")
            c.setFillColor(INK);c.setFont('Times-Bold',15);c.drawString(x,top-20,card['name'])
            c.setFillColor(TEAL);c.setFont('Helvetica-Oblique',9);c.drawString(x,top-35,card['subtitle'])
            text='<b>Upright.</b> '+escape(card['reading'])+'<br/><b>Shadow.</b> '+escape(card['shadow'])+'<br/><b>Reflect.</b> '+escape(card['action'])
            bottom=paragraph(c,text,x,top-44,width,READING)
            assert bottom>=top-153,(card['code'],bottom,top)
            c.setStrokeColor(colors.HexColor('#d7c4a6'));c.setLineWidth(.5);c.line(38,top-159,w-38,top-159)
            y-=164
        c.showPage()
    c.save();assert len(PdfReader(path).pages)==22
    return path

def main():
    manifest=json.loads(Path(sys.argv[1]).read_text());ART.mkdir(parents=True,exist_ok=True);OUT.mkdir(parents=True,exist_ok=True)
    sheets={s['id']:s['path'] for s in manifest['sheets']}
    assert set(sheets)=={f'sheet-{i:02d}' for i in range(1,14)}
    for sheet in range(13):
        im=Image.open(sheets[f'sheet-{sheet+1:02d}']);w,h=im.size
        assert abs(w/h-1)<.02,('Expected a square 3x2 sheet',im.size)
        row_join=round(h*ROW_JOINS[sheet]/1254)
        row_bounds=[0,row_join,h]
        for slot in range(6):
            x,y=slot%3,slot//3
            cell=im.crop((round(x*w/3),row_bounds[y],round((x+1)*w/3),row_bounds[y+1]))
            save_web(cell,f'cf{sheet*6+slot:02d}')
    save_web(Image.open(manifest['cover']),'cf00')
    for replacement in manifest.get('overrides',[]):
        assert replacement['code'] in {c['code'] for c in CARDS}
        save_web(Image.open(replacement['path']),replacement['code'])
    save_web(Image.open(manifest['back']),'coffee-popart-back')
    hashes={hashlib.sha256((ART/f"{c['code']}.webp").read_bytes()).hexdigest() for c in CARDS}
    assert len(hashes)==78,'Every card must have its own artwork'
    if '--assets-only' in sys.argv:
        print('Prepared 78 unique Coffee Tarot fronts, 78 thumbnails and the matching back.')
        return
    paths=[full_deck(),print_deck(letter,'US_Letter'),print_deck(A4,'A4'),reading_guide()]
    for p in paths:
        assert p.stat().st_size<25*1024*1024,(p.name,p.stat().st_size)
        print(p.name,len(PdfReader(p).pages),'pages',round(p.stat().st_size/1024/1024,2),'MB')
    print('Published 78 unique card fronts, 78 thumbnails, a matching back, and four complete PDFs.')

if __name__=='__main__':main()

"""Encode original generated illustrations and produce a 78-card print kit."""
import json,io,sys
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import letter,A4
from reportlab.lib.utils import ImageReader
from reportlab.platypus import Paragraph
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib import colors
ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads(Path(sys.argv[1]).read_text())
art=ROOT/'public/images/midnight-cathedral';art.mkdir(parents=True,exist_ok=True)
records=json.loads((ROOT/'lib/midnight-cathedral-card-data.json').read_text())
for item in manifest['cards']:
 target=art/f"mc{item['i']:02}.webp"
 if target.exists() and target.stat().st_mtime > Path(item['path']).stat().st_mtime:continue
 im=Image.open(item['path']).convert('RGB');im=ImageOps.fit(im,(700,1050));im.save(art/f"mc{item['i']:02}.webp",quality=76,method=6)
if manifest.get('back'):
 im=Image.open(manifest['back']).convert('RGB');ImageOps.fit(im,(700,1050)).save(art/'common-back.webp',quality=76,method=6)
if len(manifest['cards'])!=78 or not manifest.get('back'):sys.exit(0)
out=ROOT/'public/downloads/The_Midnight_Cathedral_78_Card_Tarot.pdf'
c=Canvas(str(out),pagesize=letter,pageCompression=1)
c.setTitle('The Midnight Cathedral - Complete 78-Card Gothic Tarot')
c.setAuthor('Mystery Tarot Card')
style=ParagraphStyle('body',fontName='Helvetica',fontSize=10,leading=15,textColor=colors.HexColor('#ead8b1'))
def para(t,x,y,w):
 p=Paragraph(t,style);_,h=p.wrap(w,1000);p.drawOn(c,x,y-h);return y-h
readers={}
for i in range(79):
 path=art/(f'mc{i:02}.webp' if i<78 else 'common-back.webp')
 im=Image.open(path);b=io.BytesIO();im.save(b,'JPEG',quality=72,optimize=True);readers[i]=ImageReader(b)
def background(w,h):
 c.setFillColor(colors.HexColor('#171a1c'));c.rect(0,0,w,h,fill=1,stroke=0)
 c.setStrokeColor(colors.HexColor('#a88a55'));c.rect(24,24,w-48,h-48)
def title(text,w,h):
 c.setFillColor(colors.HexColor('#ead8b1'));c.setFont('Times-Roman',25);c.drawCentredString(w/2,h-65,text)
background(*letter);title('THE MIDNIGHT CATHEDRAL',*letter)
c.drawImage(readers[18],206,235,width=200,height=300)
para('A complete 78-card Gothic tarot<br/>22 Major Arcana - 56 Minor Arcana<br/>Original illustrated scenes in antique gold, ivory and silver.<br/><br/>Use these cards as invitations to reflect.',90,185,432);c.showPage()
background(*letter);title('Reading & Printing',*letter)
para('ONE CARD: Pause with an intention. Draw one card and consider its invitation.<br/><br/>THREE CARDS: What brought you here - What needs your attention - A possible next step.<br/><br/>PRINTING: Cards measure 2.5 x 3.75 inches. Pages 3-80 are individual fronts; page 81 is the common back. Pages 82-107 are US Letter duplex sheets. Pages 108-133 are A4 duplex sheets.<br/><br/>Print only the range for your paper size at 100% actual size. Use double-sided printing, flip on the long edge. Test the first pair on plain paper before printing the whole deck. Cut at the marks on the front. The back has extra bleed for small alignment differences.<br/><br/>The gold is printed color, not metallic foil. This deck is for reflection; a reading does not establish what will happen.',65,680,482);c.showPage()
for i in range(78):
 background(*letter);title(records[i]['name'],*letter)
 c.drawImage(readers[i],181,280,width=250,height=375)
 para(records[i]['reading'],65,235,482);c.setFillColor(colors.HexColor('#ead8b1'));c.setFont('Helvetica',8);c.drawCentredString(306,45,f"{i+1} / 78 - {records[i]['suit']}");c.showPage()
background(*letter);title('Matching Card Back',*letter);c.drawImage(readers[78],181,200,width=250,height=375);c.showPage()
for size in [letter,A4]:
 w,h=size; cw,ch=180,270;xs=[(w-3*cw)/2+k*cw for k in range(3)];ys=[(h-2*ch)/2+ch,(h-2*ch)/2]
 for start in range(0,78,6):
  c.setPageSize(size)
  for k in range(6):
   x,y=xs[k%3],ys[k//3];c.drawImage(readers[start+k],x,y,cw,ch)
   c.setStrokeColor(colors.black);c.setLineWidth(.35)
   for xx in [x,x+cw]:
    for yy in [y,y+ch]:
     c.line(xx-5,yy,xx+5,yy);c.line(xx,yy-5,xx,yy+5)
  c.setFont('Helvetica',8);c.drawCentredString(w/2,22,f"Midnight Cathedral - {start+1}-{start+6} - Front - Actual size");c.showPage()
  for k in range(6):
   x,y=xs[2-k%3],ys[k//3];c.drawImage(readers[78],x-3,y-3,cw+6,ch+6)
  c.setFont('Helvetica',8);c.drawCentredString(w/2,22,'Back - Long-edge duplex - Test alignment first');c.showPage()
c.save()
print(str(out),out.stat().st_size)

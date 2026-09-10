"""Generate the portfolio resume from resume.md (requires reportlab)."""
from pathlib import Path
import html
import re
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, PageBreak, HRFlowable
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets' / 'Navid-Golchin-Resume.pdf'
FONT_DIR = Path('/usr/share/fonts/truetype/dejavu')
if all((FONT_DIR / f).exists() for f in ['DejaVuSans.ttf', 'DejaVuSans-Bold.ttf', 'DejaVuSans-Oblique.ttf', 'DejaVuSans-BoldOblique.ttf']):
    for suffix, filename in [('', 'DejaVuSans.ttf'), ('-Bold','DejaVuSans-Bold.ttf'), ('-Oblique','DejaVuSans-Oblique.ttf'), ('-BoldOblique','DejaVuSans-BoldOblique.ttf')]:
        pdfmetrics.registerFont(TTFont('Resume' + suffix, str(FONT_DIR / filename)))
    pdfmetrics.registerFontFamily('Resume', normal='Resume', bold='Resume-Bold', italic='Resume-Oblique', boldItalic='Resume-BoldOblique')
    font = 'Resume'
    bold = 'Resume-Bold'
else:
    font = 'Helvetica'
    bold = 'Helvetica-Bold'
navy = colors.HexColor('#15283b')
blue = colors.HexColor('#087fae')
muted = colors.HexColor('#526476')
styles = {
    'body': ParagraphStyle('body', fontName=font, fontSize=10.2, leading=14.1, textColor=navy, spaceAfter=4.1),
    'name': ParagraphStyle('name', fontName=bold, fontSize=25, leading=29, textColor=navy, spaceAfter=6),
    'section': ParagraphStyle('section', fontName=bold, fontSize=11.2, leading=14, textColor=blue, spaceBefore=9, spaceAfter=5, keepWithNext=True),
    'entry': ParagraphStyle('entry', fontName=bold, fontSize=10.4, leading=14, textColor=navy, spaceBefore=5.5, spaceAfter=3, keepWithNext=True),
    'contact': ParagraphStyle('contact', fontName=font, fontSize=9, leading=13, textColor=muted, spaceAfter=3),
    'bullet': ParagraphStyle('bullet', fontName=font, fontSize=10.2, leading=14.1, textColor=navy, leftIndent=10, firstLineIndent=-8, spaceAfter=3.5),
}
def markup(s):
    s = html.escape(s)
    s = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', r'<a href="\2" color="#087fae">\1</a>', s)
    s = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', s)
    s = re.sub(r'\*([^*]+)\*', r'<i>\1</i>', s)
    return s

story = []
in_header = True
for line in (ROOT / 'resume.md').read_text().splitlines():
    if not line.strip():
        continue
    if line == '<!-- pagebreak -->':
        story.append(PageBreak())
        continue
    if line.startswith('# '):
        story.append(Paragraph(markup(line[2:]), styles['name']))
    elif line.startswith('## '):
        in_header = False
        story.append(Paragraph(markup(line[3:]), styles['section']))
        story.append(HRFlowable(width='100%', thickness=.55, color=colors.HexColor('#c9dce7'), spaceAfter=6))
    elif line.startswith('### '):
        story.append(Paragraph(markup(line[4:]), styles['entry']))
    elif line.startswith('- '):
        story.append(Paragraph('- ' + markup(line[2:]), styles['bullet']))
    else:
        story.append(Paragraph(markup(line), styles['contact'] if in_header else styles['body']))

def decorate(canvas, doc):
    width, height = letter
    canvas.saveState()
    canvas.setFillColor(blue)
    canvas.rect(42, height-30, 36, 3, fill=1, stroke=0)
    if doc.page > 1:
        canvas.setFont(bold, 9)
        canvas.setFillColor(navy)
        canvas.drawString(42, height-43, 'NAVID GOLCHIN')
        canvas.setFont(font, 8)
        canvas.setFillColor(muted)
        canvas.drawRightString(width-42, height-43, 'ROBOTICS, MECHATRONICS & CONTROL')
    canvas.setStrokeColor(colors.HexColor('#dce5ec'))
    canvas.line(42, 33, width-42, 33)
    canvas.setFont(font, 7.5)
    canvas.setFillColor(muted)
    canvas.drawString(42, 21, 'Navid Golchin | mgolchin@charlotte.edu')
    canvas.drawRightString(width-42, 21, str(doc.page))
    canvas.restoreState()

doc = SimpleDocTemplate(str(OUT), pagesize=letter, rightMargin=42, leftMargin=42, topMargin=49, bottomMargin=44, title='Navid Golchin - Resume', author='Navid Golchin', subject='Robotics, Mechatronics and Control', pageCompression=1)
doc.build(story, onFirstPage=decorate, onLaterPages=decorate)
print(OUT)

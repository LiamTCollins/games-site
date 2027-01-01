"""Draws the 1200x630 pictures that show up when a link is shared.

  python3 scripts/og_images.py <folder with @fontsource-variable packages> [popdle og.png] [quotedle og-image.png]

Writes static/og/<game>.png and static/og/home.png. Needs Playwright, Chrome and Node. Run it after changing a scene.
"""
import base64, json, pathlib, subprocess, sys
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
fonts = pathlib.Path(sys.argv[1]).resolve()
LINES = {
    'more-or-less': ('More or Less', 'Does a cloud outweigh a 747?'),
    'reaction': ('Reactionle', 'Stop the clock at exactly 5 seconds'), 'blindtap': ('Blindtap', 'Tap at 5 seconds. No clock.'),
    'whodunit': ('Whodunit', 'Guess the famous person from the clues'), 'sportle': ('Sportle', 'Can you name the sport?'),
    'physicsle': ('Physicsle', 'Guess the physics behind the clues'), 'datele': ('Datele', 'When did it happen?'),
    'languagle': ('Languagle', 'Which language is this?'), 'statele': ('Statele', 'Which US state is this city in?'),
    'elemently': ('Elemently', 'Guess the element'), 'capitdle': ('Capitdle', 'Name the capital city'),
    'distantle': ('Distantle', 'How far apart are these two cities?'),
    'popdle': ('Popdle', 'Guess the population of a country'), 'quotedle': ('Quotedle', 'Finish the famous quote'),
}
SITE = {'popdle': 'popdle.com', 'quotedle': 'playquotedle.com'}
svg = json.loads(subprocess.run(['node', '--input-type=module', '-e',
    f"import {{sceneSVG,SCENE_LABELS}} from '{ROOT}/src/lib/shared/scenes.js';console.log(JSON.stringify(Object.fromEntries(Object.keys(SCENE_LABELS).map(k=>[k,sceneSVG(k)]))))"],
    capture_output=True, text=True, check=True).stdout)
face = lambda name, pkg, file: f"@font-face{{font-family:'{name}';font-weight:100 900;src:url(data:font/woff2;base64,{base64.b64encode((fonts / pkg / 'files' / file).read_bytes()).decode()})}}"
CSS = (ROOT / 'src/lib/shared/scenes.css').read_text() + face('Fraunces', 'fraunces', 'fraunces-latin-wght-normal.woff2') + face('Hanken Grotesk', 'hanken-grotesk', 'hanken-grotesk-latin-wght-normal.woff2') + """
*{margin:0;box-sizing:border-box} body{width:1200px;height:630px;background:#f7f4ec;font-family:'Hanken Grotesk';color:#21201c;overflow:hidden}
.scene{border:0;border-radius:0} .foot{height:230px;padding:0 60px;display:flex;align-items:center;justify-content:space-between;gap:40px}
h1{font:700 88px/1 Fraunces} p{font-size:36px;color:#54504a;margin-top:14px} b{background:#285b7a;color:#fffdf9;font-size:32px;padding:18px 30px;border-radius:12px;white-space:nowrap}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;height:400px;padding:0} .grid .scene{aspect-ratio:auto;height:100%}
"""
scene = lambda g, p=0.6: f'<div class="scene won" style="--p:{p}">{svg[g]}</div>'
foot = lambda name, line, button: f'<div class="foot"><div><h1>{name}</h1><p>{line}</p></div><b>{button}</b></div>'

def shoot(page, body, out):
    page.set_content(f'<style>{CSS}</style>{body}')
    page.evaluate('document.fonts.ready')
    page.wait_for_timeout(1100)  # scenes ease into place
    page.screenshot(path=str(out))

with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    page = b.new_page(viewport={'width': 1200, 'height': 630})
    out = ROOT / 'static/og'
    out.mkdir(exist_ok=True)
    extra = dict(zip(('popdle', 'quotedle'), sys.argv[2:]))
    for g, (name, line) in LINES.items():
        if g in SITE and g not in extra: continue
        shoot(page, scene(g) + foot(name, line, 'Play today'), extra.get(g, out / f'{g}.png'))
    shoot(page, '<div class="grid">' + ''.join(scene(g) for g in ['capitdle', 'physicsle', 'datele', 'languagle', 'distantle', 'more-or-less', 'elemently', 'whodunit', 'statele']) + '</div>' + foot('daily-le', '12 free puzzles, new every day', 'daily-le.com'), out / 'home.png')
    b.close()

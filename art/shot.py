from playwright.sync_api import sync_playwright
from PIL import Image
import io
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1000,'height':420},device_scale_factor=2)
    pg.goto('file:///home/claude/tiger/art/char.html')
    ids=pg.eval_on_selector_all('div','e=>e.map(x=>x.id)')
    for i in ids:
        im=Image.open(io.BytesIO(pg.locator('#'+i).screenshot(omit_background=True)))
        im.resize((320,320),Image.LANCZOS).save(f'../app/img/{i}.webp',quality=86,method=6)
    pg.add_style_tag(content='body{background:#f6f5f2!important}')
    pg.screenshot(path='sheet.png'); b.close(); print(ids)

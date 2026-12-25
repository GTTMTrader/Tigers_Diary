from playwright.sync_api import sync_playwright
from PIL import Image
import io
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1000,'height':700},device_scale_factor=3)
    pg.goto('file:///home/claude/tiger/art/char.html')
    Image.open(io.BytesIO(pg.locator('#hero').screenshot(omit_background=True))).save('/home/claude/tiger/app/img/hero.webp',quality=88,method=6)
    b.close()

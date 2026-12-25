from playwright.sync_api import sync_playwright
from PIL import Image
import io
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1200,'height':1400},device_scale_factor=2.7);pg.goto('file:///home/claude/tiger/art/layers.html')
    im=Image.open(io.BytesIO(pg.locator('#i_stove').screenshot(omit_background=True))).resize((240,240),Image.LANCZOS);im.save('/home/claude/tigers_diary/img/i_stove.webp',quality=86,method=6)
    c=Image.new('RGBA',(240,240),(200,225,240,255));c.alpha_composite(im);c.save('/tmp/st.png');b.close()

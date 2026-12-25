# 새로 그린 아이콘만 webp로 뽑는다: python3 one.py i_g_uni i_g_v13 ...
import sys,io
from playwright.sync_api import sync_playwright
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page(viewport={'width':1200,'height':1800},device_scale_factor=2.7);pg.goto('file:///home/claude/tiger/art/layers.html')
    S=Image.new('RGB',(250*len(sys.argv[1:]),250),(200,225,240))
    for n,k in enumerate(sys.argv[1:]):
        im=Image.open(io.BytesIO(pg.locator('#'+k).screenshot(omit_background=True))).resize((240,240),Image.LANCZOS);im.save(f'/home/claude/tigers_diary/img/{k}.webp',quality=86,method=6)
        S.paste(im,(n*250,5),im)
    S.save('/tmp/st.png');b.close()

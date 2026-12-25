from playwright.sync_api import sync_playwright
from PIL import Image
import io
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1700,'height':1300})
    pg.goto('file:///home/claude/tiger/art/scene.html')
    ims={}
    for i in ['day','night','icon']:
        ims[i]=Image.open(io.BytesIO(pg.locator('#'+i).screenshot())).convert('RGB')
    for i in ['day','night']: ims[i].save(f'../app/img/{i}.webp',quality=78,method=6)
    ims['icon'].save('../app/img/icon.png')
    c=Image.new('RGB',(1300,1000),'white'); c.paste(ims['day'].resize((640,960)),(0,0)); c.paste(ims['night'].resize((640,960)),(650,0)); c.paste(ims['icon'].resize((200,200)),(550,0)); c.save('sc.png')
    b.close()

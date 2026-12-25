from playwright.sync_api import sync_playwright
from PIL import Image
import io
O='/home/claude/tiger/app/img/'
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    pg=b.new_page(viewport={'width':1200,'height':1400},device_scale_factor=2.7)
    pg.goto('file:///home/claude/tiger/art/layers.html')
    ims={}
    for i in pg.eval_on_selector_all('div','e=>e.map(x=>x.id)'):
        im=Image.open(io.BytesIO(pg.locator('#'+i).screenshot(omit_background=True)));ims[i]=im
        if i[:2]=='i_': im=im.resize((180,180),Image.LANCZOS)
        im.save(O+i+'.webp',quality=84,method=6)
    pg2=b.new_page(viewport={'width':2500,'height':1250});pg2.goto('file:///home/claude/tiger/art/over.html')
    for i in ['o_game','o_live','o_snow']:
        im=Image.open(io.BytesIO(pg2.locator('#'+i).screenshot(omit_background=True)));im.save(O+i+'.webp',quality=80,method=6);ims[i]=im
    def comp(ls):
        c=Image.new('RGBA',ims['base'].size,(246,245,242,255))
        for l in ls: c.alpha_composite(ims[l])
        return c.resize((250,250))
    sets=[['tail','base','arm_down','f_dot'],['tail','arm_up','base','f_joy'],['tail','base','arm_down','f_love'],['tail','arm_wave','base','f_wink'],['tail','base','arm_down','f_sleep'],['tail','base','arm_down','f_dizzy'],['tail','base','arm_down','f_wow'],['tail','base','arm_down','f_fire','c_band'],['tail','base','arm_down','f_sad'],['tail','base','arm_down','f_yum'],['tail','base','arm_down','f_shy'],['c_cape','tail','base','arm_down','f_dot','c_crown'],['tail','base','c_scarf','arm_down','f_dot','c_muffs'],['tail','base','c_jersey','f_fire','c_cap','h_bat'],['tail','base','c_jersey','f_joy','c_cap','h_sticks'],['tail','base','arm_down','f_dot','c_shades','c_medal'],['tail','base','c_jersey','f_joy','c_band','h_flag'],['tail','base','arm_down','f_dot','h_glove','c_cap'],['tail','arm_up','base','f_star']]
    sh=Image.new('RGB',(2000,1500),(246,245,242))
    for n,s in enumerate(sets): sh.paste(comp(s).convert('RGB'),(n%8*250,n//8*250))
    for n,k in enumerate([k for k in ims if k[:2]=='i_']):
        t=Image.new('RGBA',ims[k].size,(246,245,242,255));t.alpha_composite(ims[k]);sh.paste(t.resize((160,160)).convert('RGB'),(n%12*165,760+n//12*165))
    for n,(o,bg) in enumerate([('o_game','day'),('o_live','night'),('o_snow','day')]):
        a=Image.open(O+bg+'.webp').convert('RGBA');a.alpha_composite(ims[o]);sh.paste(a.resize((320,480)).convert('RGB'),(n*330,1090-70))
    sh.save('lsheet.png');b.close()

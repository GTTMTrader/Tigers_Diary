from PIL import Image
i=Image.open('../app/img/icon.png').convert('RGB')
i.resize((192,192),Image.LANCZOS).save('../app/img/icon-192.png');i.resize((180,180),Image.LANCZOS).save('../app/img/icon-180.png')
m=Image.new('RGB',(512,512),(233,84,74));m.paste(i.resize((410,410),Image.LANCZOS),(51,51));
# 마스크용: 가장자리를 배경과 이어지게
px=i.resize((512,512));m2=px.copy();m2.paste(i.resize((420,420),Image.LANCZOS).crop((0,0,420,420)),(46,46));m2.save('../app/img/icon-mask.png')

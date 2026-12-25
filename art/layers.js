// 줄공이를 겹쳐 그리는 조각들: 몸/꼬리/팔/표정/옷. 모두 같은 좌표계(212x212)라 그대로 포개면 맞는다.
const C=require('./char.js'),fs=require('fs'),{s,f,K,R,O,W,DEFS}=C;
const full=C.body({eyes:'dot',mouth:'cat',arms:'down'});
const clip=g=>`<g clip-path="url(#bd)">${g}</g>`;
const B='M100 42 C141 41 168 70 167 108 C167 148 138 174 100 174 C61 174 33 147 33 108 C33 70 60 42 100 42Z';
const hearts=(x,y,k=1,c=R)=>`<path d="M${x} ${y+9*k} C${x-16*k} ${y-3*k} ${x-9*k} ${y-14*k} ${x} ${y-5*k} C${x+9*k} ${y-14*k} ${x+16*k} ${y-3*k} ${x} ${y+9*k}Z" fill="${c}" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>`;
// 몸통: 원본에서 표정과 팔을 뺀 것
let base=full;const tailEnd=base.indexOf('<path d="M72 168');const tail=base.slice(3,tailEnd);
const face0=base.lastIndexOf('stroke-width="5.500"/>')+'stroke-width="5.500"/>'.length;
base='<g>'+base.slice(tailEnd,face0)+'</g>';
const AL=f('M40 126 q-17 5 -16 19 q9 7 23 -7',W),AR=f('M160 126 q17 5 16 19 q-9 7 -23 -7',W),UL=f('M42 96 q-22 -12 -24 -32 q12 -9 20 3 q4 10 14 15',W),UR=f('M158 96 q22 -12 24 -32 q-12 -9 -20 3 q-4 10 -14 15',W);
const e=(x,y=110,rx=7.5,ry=9.5)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${K}"/><circle cx="${x+2.5}" cy="${y-4}" r="2.800" fill="#fff"/>`;
const smile=s('M66 112 Q77 97 88 112',6)+s('M112 112 Q123 97 134 112',6),shut=s('M66 108 Q77 119 88 108',6)+s('M112 108 Q123 119 134 108',6);
const cat=s('M90 125 Q95 132 100 126 Q105 132 110 125',4.5),op=f('M86 122 Q100 128 114 122 Q113 145 100 145 Q87 145 86 122Z','#b8332e',4.5)+`<path d="M92 138 Q100 131 108 138 Q104 143 100 143 Q95 143 92 138Z" fill="#ff8f84"/>`;
const x=s('M69 103 L85 118 M85 103 L69 118',6)+s('M115 103 L131 118 M131 103 L115 118',6),oo=`<ellipse cx="100" cy="131" rx="6" ry="7.500" fill="#b8332e" stroke="${K}" stroke-width="4"/>`;
const star=[77,123].map(x=>`<path d="M${x} 96 l4 9 10 1 -7.500 7 2 10 -8.500 -5 -8.500 5 2 -10 -7.500 -7 10 -1z" fill="#ffc93c" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>`).join('');
const L={
 tail,base,arm_down:AL+AR,arm_up:UL+UR,arm_wave:AL+UR,
 f_dot:e(77)+e(123)+cat,f_joy:smile+op,f_star:star+op,f_love:hearts(77,110,.95)+hearts(123,110,.95)+op,f_wink:e(77)+s('M112 112 Q123 99 134 112',6)+cat,
 f_sleep:shut+oo,f_dizzy:x+s('M86 131 q5 -6 9 0 t9 0 t9 0',4.5),f_wow:`<circle cx="77" cy="110" r="10" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="123" cy="110" r="10" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="77" cy="110" r="3.500" fill="${K}"/><circle cx="123" cy="110" r="3.500" fill="${K}"/>`+oo,
 f_fire:`<ellipse cx="78" cy="112" rx="7" ry="8.500" fill="${K}"/><ellipse cx="122" cy="112" rx="7" ry="8.500" fill="${K}"/><circle cx="80" cy="109" r="2.500" fill="#fff"/><circle cx="124" cy="109" r="2.500" fill="#fff"/>`+s('M65 95 L86 102',6)+s('M135 95 L114 102',6)+op,
 f_sad:e(77,111,9,10)+e(123,111,9,10)+s('M62 97 L82 91',5)+s('M138 97 L118 91',5)+s('M90 134 Q100 123 110 134',5),
 f_yum:smile+f('M88 124 Q100 121 112 124 Q115 136 100 137 Q85 136 88 124Z','#ffb7a6',4.5)+`<ellipse cx="64" cy="128" rx="13" ry="11" fill="${W}" stroke="${K}" stroke-width="4"/><ellipse cx="64" cy="129" rx="7" ry="5" fill="#ff9d8c"/>`,
 f_shy:s('M68 110 L86 104 M86 110 L68 104',5.5)+s('M114 104 L132 110 M132 104 L114 110',5.5)+cat+`<path d="M52 126 l5 10 M60 126 l5 10 M135 126 l5 10 M143 126 l5 10" stroke="#e4483f" stroke-width="3" stroke-linecap="round"/>`,
 c_cape:f('M50 96 Q26 150 22 190 Q60 176 100 188 Q140 176 178 190 Q174 150 150 96Z','#d93d35',5.5)+s('M48 130 Q42 160 40 182 M152 130 Q158 160 160 182',4,'#a92a26'),
 c_muffs:s('M36 92 Q34 26 100 24 Q166 26 164 92',9)+s('M36 92 Q34 26 100 24 Q166 26 164 92',3.5,'#7cc47f')+f('M24 92 q0 -20 14 -20 q12 2 12 21 q-1 21 -13 21 q-13 -2 -13 -22z','#7cc47f')+f('M176 92 q0 -20 -14 -20 q-12 2 -12 21 q1 21 13 21 q13 -2 13 -22z','#7cc47f'),
 c_scarf:f('M44 146 Q100 178 156 146 L162 164 Q100 198 38 164Z',R)+f('M118 170 l20 -6 l8 34 l-21 5z',R)+s('M66 162 l-3 13 M88 168 l-1 13 M112 168 l1 13 M140 160 l4 12 M124 186 l19 -5',5,'#fff'),
 c_cap:f('M42 78 Q44 28 100 28 Q156 28 158 78 Q128 62 84 66 Q60 68 42 78Z',R)+f('M46 76 Q22 78 14 88 Q34 98 84 82 L84 66 Q60 68 46 76Z','#a92a26')+`<circle cx="100" cy="28" r="5" fill="#a92a26" stroke="${K}" stroke-width="3.500"/>`+s('M100 34 Q84 46 82 64 M100 34 Q122 46 126 62',3,'#a92a26'),
 c_band:f('M38 84 Q100 52 162 84 L160 70 Q100 38 41 70Z','#fff')+`<circle cx="100" cy="54" r="7" fill="${R}"/>`+f('M160 74 q18 -8 22 4 q-8 10 -21 4z','#fff')+f('M161 80 q14 6 12 18 q-12 0 -15 -13z','#fff'),
 c_shades:f('M56 100 L92 100 Q92 124 74 124 Q56 124 56 100Z','#3a3340')+f('M108 100 L144 100 Q144 124 126 124 Q108 124 108 100Z','#3a3340')+s('M92 102 L108 102 M56 102 L36 96 M144 102 L164 96',6)+s('M64 106 l8 0 M116 106 l8 0',4,'#a7b8d8'),
 c_crown:f('M62 50 L56 10 L80 30 L100 2 L120 30 L144 10 L138 50 Q100 38 62 50Z','#ffc93c')+`<circle cx="100" cy="28" r="6" fill="${R}" stroke="${K}" stroke-width="3.500"/><circle cx="74" cy="36" r="4" fill="#6cb8e8"/><circle cx="126" cy="36" r="4" fill="#6cb8e8"/>`,
 c_medal:s('M66 146 Q84 164 100 168 Q116 164 134 146',7,'#4a7fc0')+`<circle cx="100" cy="176" r="15" fill="#ffc93c" stroke="${K}" stroke-width="5"/><path d="M100 167 l3 6 6 .6 -4.500 4.400 1.200 6.300 -5.700 -3 -5.700 3 1.200 -6.300 -4.500 -4.400 6 -.6z" fill="#fff4c4"/>`,
 c_jersey:clip(`<path d="M20 150 Q100 166 180 150 L180 190 L20 190Z" fill="${R}"/>${[60,80,120,140].map(x=>s(`M${x} 156 L${x} 180`,3,'#ff8f84')).join('')}${s('M100 158 L100 180',4,'#fff')}<circle cx="100" cy="166" r="2.500" fill="${K}"/>`+s('M20 150 Q100 166 180 150',5))+`<path d="${B}" fill="none" stroke="${K}" stroke-width="5.500"/>`,
 h_bat:f('M166 146 L196 52 Q203 40 210 46 Q216 52 210 64 L176 150Z','#dba468')+s('M168 150 L176 126',13)+s('M168 150 L176 126',6,'#7a4a2f')+f('M154 132 q18 -2 20 10 q-6 12 -22 4z',W),
 h_glove:f('M142 148 Q138 124 156 122 Q166 112 174 124 Q188 118 188 134 Q198 142 190 158 Q182 178 160 174 Q142 170 142 148Z','#c98a52')+s('M158 124 L162 142 M174 126 L172 142 M150 158 Q166 146 184 158',4),
 h_flag:s('M172 160 L188 16',9)+s('M172 160 L188 16',4,'#e9d8bf')+f('M187 14 Q164 2 138 16 L132 52 Q160 40 183 50Z',R)+s('M150 24 l20 -2 M147 36 l20 -2',4,'#fff')+f('M156 134 q18 -4 22 8 q-6 12 -22 4z',W),
 h_sticks:f('M20 128 L4 60 Q8 50 18 54 L38 122Z',R)+f('M180 128 L196 60 Q192 50 182 54 L162 122Z','#ffc93c')+s('M14 76 l12 -4 M18 92 l12 -4',4,'#fff')+s('M186 76 l-12 -4 M182 92 l-12 -4',4,'#fff')+f('M18 126 q14 -10 24 0 q0 14 -14 14 q-12 -4 -10 -14z',W)+f('M182 126 q-14 -10 -24 0 q0 14 14 14 q12 -4 10 -14z',W)
};
const P=(d,c,w=6)=>f(d,c,w);
const IC={
 i_chicken:P('M74 30 Q120 10 142 44 Q160 84 118 104 Q92 114 76 134 L62 124 Q72 104 54 82 Q46 48 74 30Z','#d98a45')+s('M84 46 Q104 34 118 50 M80 70 Q88 82 104 78',6,'#f0b878')+P('M66 126 L42 154 Q28 150 30 164 Q34 176 46 170 Q52 182 60 172 Q64 162 56 160 L80 136Z','#fffaf0'),
 i_dog:P('M30 88 Q30 56 100 56 Q170 56 170 88 L166 116 Q100 134 34 116Z','#e9b06a')+P('M18 84 Q100 58 182 84 Q186 104 172 104 Q100 82 28 104 Q14 104 18 84Z','#d9574b')+s('M40 88 q10 -14 20 -3 t20 -4 t20 0 t20 4 t20 3',6,'#ffd45c'),
 i_corn:P('M46 74 L154 74 L142 172 L58 172Z',R)+[70,98,126].map(x=>`<path d="M${x-7} 78 l13 0 l-2 90 l-10 0z" fill="#fff3e6"/>`).join('')+s('M46 74 L154 74 L142 172 L58 172Z',6)+P('M44 76 q-10 -30 20 -30 q8 -28 36 -16 q28 -14 38 16 q28 4 18 30z','#ffe08a'),
 i_ramen:P('M26 92 L174 92 Q166 158 128 164 L72 164 Q34 158 26 92Z',R)+P('M22 82 Q100 66 178 82 L174 98 Q100 110 26 98Z','#ffe08a')+s('M52 88 q8 10 16 0 t16 0 t16 0 t16 0 t16 0',5,'#e39a3b')+s('M118 84 L160 20 M130 86 L176 30',7)+s('M70 56 q-8 -10 0 -20 M92 54 q-8 -10 0 -20',5,'#c5b8ae'),
 i_ball:`<circle cx="100" cy="100" r="66" fill="${W}" stroke="${K}" stroke-width="7"/>`+s('M54 54 Q82 100 54 146 M146 54 Q118 100 146 146',6,R)+[66,84,102,120,136].map(y=>s(`M${68-Math.abs(y-100)*.24} ${y-6} l10 4 M${132+Math.abs(y-100)*.24} ${y-6} l-10 4`,4.5,R)).join(''),
 i_bat:s('M44 158 L150 42',34)+s('M44 158 L150 42',21,'#dba468')+s('M40 162 L70 129',24)+s('M42 160 L68 131',12,'#7a4a2f')+s('M118 70 L140 46',6,'#f4d3a0'),
 i_shirt:P('M66 34 L34 58 L48 88 L62 80 L60 166 L140 166 L138 80 L152 88 L166 58 L134 34 Q100 56 66 34Z',R)+s('M100 52 L100 160',5,'#fff')+s('M80 56 L80 160 M120 56 L120 160',3.5,'#ff8f84'),
 i_heart:hearts(100,96,4.6),i_star:`<path d="M100 26 l21 48 52 5 -39 35 11 52 -45 -27 -45 27 11 -52 -39 -35 52 -5z" fill="#ffc93c" stroke="${K}" stroke-width="7" stroke-linejoin="round"/>`,
 i_poke:P('M84 176 Q44 150 40 122 Q40 108 54 112 L74 128 L74 38 Q74 24 87 24 Q100 24 100 38 L100 88 Q116 80 122 92 Q136 86 142 98 Q160 94 160 114 Q162 156 144 176Z',W)+s('M66 18 l-12 -10 M108 18 l12 -10 M87 12 l0 -10',6,R),
 i_stove:P('M86 58 L86 22 Q86 10 98 10 L128 10 L128 32 L110 32 L110 58Z','#8d8078')+s('M128 6 L128 36',8)+s('M56 164 L48 187 M144 164 L152 187',11)+P('M46 66 Q40 118 52 164 Q100 178 148 164 Q160 118 154 66 Q100 54 46 66Z',R)+P('M36 58 Q100 42 164 58 L160 74 Q100 60 40 74Z','#c9382f')+P('M64 92 Q100 82 136 92 Q142 118 134 146 Q100 154 66 146 Q58 118 64 92Z','#3a2622')+P('M100 146 Q74 144 76 122 Q80 112 88 116 Q86 102 102 92 Q102 106 114 110 Q126 120 122 132 Q118 146 100 146Z','#ff9a2e',4)+`<path d="M100 143 Q87 141 89 128 Q96 128 98 116 Q112 126 110 134 Q108 143 100 143Z" fill="#ffe07a"/>`+s('M66 119 L134 119',5,K)+`<circle cx="148" cy="118" r="5" fill="#ffd45c" stroke="${K}" stroke-width="4"/>`+`<g transform="translate(52 40)"><circle r="19" fill="${W}" stroke="${K}" stroke-width="5"/>`+s('M-10 -13 Q-2 0 -10 13 M10 -13 Q2 0 10 13',3.5,R)+'</g>',
 i_ticket:`<g transform="rotate(-10 100 100)">`+P('M24 62 L176 62 L176 86 a14 14 0 0 0 0 28 L176 138 L24 138 L24 114 a14 14 0 0 0 0 -28Z','#ffe9a8')+s('M130 68 L130 134',4.5,'#d9a441','stroke-dasharray="6 9"')+s('M44 84 L112 84 M44 100 L98 100 M44 116 L108 116',7,R)+'</g>',
 i_zzz:s('M40 70 L90 70 L40 130 L90 130 M112 34 L148 34 L112 78 L148 78',13,'#8b7a95'),
 i_mega:P('M40 86 L124 40 L124 148 L40 112Z',R)+P('M22 84 L42 84 L42 116 L22 116Z','#fff3e6')+P('M56 118 L64 162 L86 156 L76 122Z','#fff3e6')+s('M144 70 L168 56 M148 96 L178 96 M144 122 L168 136',8,'#ffb52e')
};
const D2=DEFS.replace('x="-5%" y="-5%" width="110%" height="110%"','filterUnits="userSpaceOnUse" x="-30" y="-30" width="300" height="300"');
const svg=(id,g,vb='-6 -6 212 212')=>`<div id="${id}"><svg width="200" height="200" viewBox="${vb}">${D2}<g filter="url(#cr)">${g}</g></svg></div>`;
// 배경 덧그림
const pen=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const gar=(y,cs)=>s(`M-10 ${y} Q200 ${y+64} 400 ${y+22} Q600 ${y+64} 810 ${y}`,4)+pen(22,i=>{const x=18+i*36.5,t=x<400?x/400:(x-400)/400,yy=y+(x<400?(1-t)*(1-t)*0+2*t*(1-t)*64+t*t*22:(1-t)*(1-t)*22+2*t*(1-t)*64);return f(`M${x-12} ${yy} L${x+12} ${yy+1} L${x} ${yy+30}Z`,cs[i%cs.length],3.5)});
const burst=(x,y,r,c)=>pen(12,i=>{const a=i*Math.PI/6;return s(`M${x+Math.cos(a)*r*.35} ${y+Math.sin(a)*r*.35} L${x+Math.cos(a)*r} ${y+Math.sin(a)*r}`,7,c)+`<circle cx="${x+Math.cos(a)*r*1.180}" cy="${y+Math.sin(a)*r*1.180}" r="5" fill="${c}"/>`});
const OV={
 o_game:gar(640,[R,'#fff8e6','#ffc93c'])+s('M206 356 L186 300 M594 356 L614 300',6)+f('M186 300 q-34 -14 -62 6 l8 34 q30 -14 60 -4z',R,4)+f('M614 300 q34 -14 62 6 l-8 34 q-30 -14 -60 -4z',R,4),
 o_live:gar(640,[R,'#ffc93c','#fff8e6','#6cb8e8'])+burst(230,190,64,'#ff8a5c')+burst(560,130,78,'#ffc93c')+burst(420,250,44,'#f06a8a')+f('M170 1062 L330 1062 L330 1080 a10 10 0 0 0 0 20 L330 1120 L170 1120 L170 1100 a10 10 0 0 0 0 -20Z','#ffe9a8',5)+s('M190 1080 L270 1080 M190 1098 L250 1098',6,R),
 o_snow:f('M204 356 Q230 332 270 344 Q310 324 356 340 Q400 320 450 340 Q500 326 540 342 Q580 334 596 356 Q560 366 520 356 Q480 374 440 358 Q390 374 340 358 Q290 372 250 358 Q224 366 204 356Z','#fff',4)+`<path d="M-20 700 Q60 676 140 684 Q260 660 400 664 Q540 660 660 684 Q740 676 820 700 L820 712 Q400 664 -20 712Z" fill="#fff"/>`+['M-20 826 Q80 796 190 818 Q90 850 -20 846Z','M640 800 Q740 780 820 806 L820 836 Q720 834 640 800Z'].map(d=>`<path d="${d}" fill="#fff" opacity=".92"/>`).join('')+`<g transform="translate(70 700)"><circle cx="50" cy="92" r="44" fill="#fff" stroke="${K}" stroke-width="5"/><circle cx="50" cy="30" r="31" fill="#fff" stroke="${K}" stroke-width="5"/>${s('M22 50 Q50 68 80 50',11,R)}<circle cx="40" cy="26" r="4" fill="${K}"/><circle cx="60" cy="26" r="4" fill="${K}"/>${f('M50 33 l18 5 l-18 4z','#f28b3c',3)}${f('M24 8 Q50 -30 78 8 Q50 -2 24 8Z',R,4.5)}${s('M8 84 l-22 -16 M92 84 l22 -16',5)}</g>`
};
fs.writeFileSync('layers.html','<body style="margin:0;background:transparent"><style>div{display:inline-block;width:200px;height:200px}</style>'+Object.entries(L).map(([k,v])=>svg(k,v,k=='h_flag'?'-6 -6 212 212':undefined)).join('')+Object.entries(IC).map(([k,v])=>svg(k,v,'0 0 200 200')).join(''));
fs.writeFileSync('over.html','<body style="margin:0;background:transparent">'+Object.entries(OV).map(([k,v])=>`<svg id="${k}" width="800" height="1200" viewBox="0 0 800 1200">${DEFS}<g filter="url(#cr)">${v}</g></svg>`).join(''));

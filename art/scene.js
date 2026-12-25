const {DEFS,s,f,MOODS}=require('./char.js'),fs=require('fs');
const P={day:{sky:['#d7ecf7','#fbf7ee'],cl:'#ffffff',st:'#f2c9a8',st2:'#e9b48d',roof:'#e4695c',seat:['#e4483f','#f08a7d','#ffd0c4','#fff3e6'],wall:'#5fa877',wl:'#4b8d63',g1:'#a9d79a',g2:'#98cc8b',clay:'#e2a877',clay2:'#d69864',board:'#38504a',k:'#6b4f45',lamp:'#fff7d1',pole:'#a7b0b5',white:'#fffdf7',tree:'#7fbf86'},
night:{sky:['#1c2745','#38436c'],cl:'#4b578266',st:'#6b5570',st2:'#5a4762',roof:'#a5434a',seat:['#b7464a','#8c5a72','#d6a08f','#7d6d92'],wall:'#2f6b57',wl:'#265646',g1:'#4f8f6b',g2:'#468261',clay:'#a8765c',clay2:'#956650',board:'#1b2b2c',k:'#241f33',lamp:'#fff3b0',pole:'#8a90a8',white:'#e9e4dc',tree:'#3f7a63'}};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function scene(c,n){const L=(d,w=4,k=c.k)=>s(d,w,k),F=(d,x,w=4)=>f(d,x,w,c.k);seed=7;
 let crowd='';for(let r=0;r<7;r++)for(let i=0;i<34;i++){const x=20+i*23+rnd()*8,y=520+r*24+Math.pow((x-400)/400,2)*-46+rnd()*5;if(Math.abs(x-400)<188&&r<4)continue;crowd+=`<circle cx="${x}" cy="${y}" r="${7.5+rnd()*2}" fill="${c.seat[Math.floor(rnd()*4)]}"/>`+(rnd()>.8?`<path d="M${x+5} ${y-4} l5 -14" stroke="${c.seat[0]}" stroke-width="5" stroke-linecap="round"/>`:'')}
 const lamp=x=>L(`M${x} 540 L${x} 270`,13)+L(`M${x} 540 L${x} 270`,6,c.pole)+(n?`<circle cx="${x}" cy="235" r="120" fill="url(#gl)"/>`:'')+F(`M${x-52} 200 L${x+52} 200 L${x+46} 276 L${x-46} 276Z`,c.pole)+[0,1].map(r=>[-32,-11,11,32].map(k=>`<circle cx="${x+k}" cy="${222+r*32}" r="9" fill="${c.lamp}" stroke="${c.k}" stroke-width="3"/>`).join('')).join('');
 const stars=n?Array.from({length:46},()=>`<circle cx="${rnd()*800}" cy="${rnd()*430}" r="${1.500+rnd()*2.500}" fill="#fff6cf"/>`).join(''):'';
 const ball=(x,y,col,r=36)=>L(`M${x} ${y+r} q12 60 -6 130`,3)+`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*1.120}" fill="${col}" stroke="${c.k}" stroke-width="4"/>`+(col==c.white?L(`M${x-r*.7} ${y-r*.8} q${r*.7} ${r*.8} 0 ${r*1.600} M${x+r*.7} ${y-r*.8} q-${r*.7} ${r*.8} 0 ${r*1.600}`,3.5,'#e4483f'):L(`M${x-r*.4} ${y-r*.5} q-8 10 -4 18`,5,'#ffffff'));
 return `<svg id="${n?'night':'day'}" width="800" height="1200" viewBox="0 0 800 1200">${DEFS}<defs><linearGradient id="sk${n}" x2="0" y2="1"><stop stop-color="${c.sky[0]}"/><stop offset="1" stop-color="${c.sky[1]}"/></linearGradient><radialGradient id="gl"><stop stop-color="#fff3b0" stop-opacity=".55"/><stop offset="1" stop-color="#fff3b0" stop-opacity="0"/></radialGradient></defs>
 <rect width="800" height="1200" fill="url(#sk${n})"/><g filter="url(#cr)">${stars}
 ${n?`<path d="M650 90 a52 52 0 1 0 40 84 a44 44 0 0 1 -40 -84z" fill="#ffe9a3"/>`:''}
 <path d="M60 330 q10 -46 60 -34 q24 -44 74 -14 q48 -10 44 40 q-90 16 -178 8z M560 150 q12 -40 56 -30 q26 -38 66 -10 q44 -6 40 34 q-80 14 -162 6z" fill="${c.cl}"/>
 ${lamp(92)}${lamp(708)}
 ${F('M-20 470 Q400 400 820 470 L820 760 L-20 760Z',c.st)}<path d="M-20 505 Q400 430 820 505 L820 740 L-20 740Z" fill="${c.st2}"/>
 ${crowd}
 ${F('M-20 452 Q120 415 214 408 L214 440 Q110 450 -20 490Z',c.roof)}${F('M820 452 Q680 415 586 408 L586 440 Q690 450 820 490Z',c.roof)}
 ${F('M212 352 Q400 342 588 352 L594 604 Q400 612 206 604Z',c.board,6)}<path d="M230 368 Q400 360 570 368 L574 588 Q400 594 226 588Z" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="4"/>
 ${F('M-20 688 Q400 640 820 688 L820 772 Q400 716 -20 772Z',c.wall)}${L('M-20 700 Q400 652 820 700',7,'#ffd45c')}
 ${[80,220,370,520,670].map(x=>L(`M${x} ${700-Math.sin(x/800*3.140)*30} l-2 62`,3.5,c.wl)).join('')}
 <path d="M-20 768 Q400 712 820 768 L820 1220 L-20 1220Z" fill="${c.g1}"/>
 <path d="M130 747 L20 1220 L-20 1220 L-20 768Z M330 738 L290 1220 L160 1220 L230 742Z M520 738 L640 1220 L500 1220 L430 738Z M700 751 L820 1010 L820 768Z M620 743 L820 1180 L820 1220 L760 1220 Z" fill="${c.g2}"/>
 ${F('M400 800 Q700 850 760 960 Q700 1100 400 1130 Q100 1100 40 960 Q100 850 400 800Z',c.clay,5)}
 <ellipse cx="400" cy="1000" rx="212" ry="72" fill="${c.clay2}"/><ellipse cx="400" cy="990" rx="196" ry="62" fill="${c.clay}" stroke="${c.k}" stroke-width="4"/>
 ${F('M372 822 l56 0 l-6 20 l-44 0z',c.white)}${F('M96 938 l44 -8 l8 22 l-46 8z',c.white)}${F('M704 938 l-44 -8 l-8 22 l46 8z',c.white)}
 ${ball(112,592,c.white,38)}${ball(180,540,'#ffc93c',32)}${ball(56,540,'#e4483f',32)}
 <g transform="translate(20 930)">${F('M10 70 L120 70 L110 150 L20 150Z','#c9905a')}${L('M14 96 L116 96 M18 122 L112 122',4)}${[[30,58],[66,50],[100,60],[50,36],[84,34]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="21" fill="${c.white}" stroke="${c.k}" stroke-width="4"/>`+L(`M${x-10} ${y-14} q8 13 0 27 M${x+10} ${y-14} q-8 13 0 27`,3,'#e4483f')).join('')}</g>
 <g transform="translate(640 860)">${F('M6 60 L134 60 L126 168 L14 168Z','#e4483f')}${[26,58,90].map(x=>`<path d="M${x+3} 62 l14 0 l-2 104 l-12 0z" fill="#fff3e6"/>`).join('')}${L('M6 60 L134 60 L126 168 L14 168Z',5)}${F('M4 60 q-8 -30 22 -30 q8 -26 36 -14 q24 -20 42 6 q34 -4 32 38z','#ffe08a')}</g>
 <g transform="translate(560 1050)">${L('M20 110 L176 26',26)}${L('M20 110 L176 26',17,'#dba468')}${L('M20 110 L58 90',18,'#4b342d')}</g>
 </g></svg>`}
const icon=`<svg id="icon" width="512" height="512" viewBox="0 0 512 512">${DEFS}<rect width="512" height="512" fill="#e9544a"/><g filter="url(#cr)"><path d="M-10 400 Q256 330 522 400 L522 522 L-10 522Z" fill="#a9d79a"/><g transform="translate(26 50) scale(2.300)">${MOODS.win.replace(/<path[^>]*(ffc93c|#e4483f)" stroke-width="4.5"[^>]*>/g,'')}</g></g></svg>`;
fs.writeFileSync('scene.html',`<body style="margin:0">${scene(P.day,0)}${scene(P.night,1)}${icon}`);
const c=require('./char.js');
fs.writeFileSync('char.html',`<body style="margin:0;background:transparent"><style>div{display:inline-block;width:200px;height:200px}</style>`+Object.entries(c.MOODS).map(([k,v])=>`<div id="${k}"><svg width="200" height="200" viewBox="-6 -6 212 212">${c.DEFS}<g filter="url(#cr)">${v}</g></svg></div>`).join(''));

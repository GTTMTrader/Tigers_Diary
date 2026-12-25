// 줄공이: 야구공 몸 + 줄무늬 꼬리. 표정/소품을 조합해 SVG 문자열을 만든다.
const K='#4b342d', R='#e4483f', O='#f6b35c', W='#fffaf0', PK='#ff9d8c';
const s=(d,w=5,c=K,x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
const f=(d,c,w=5,k=K)=>`<path d="${d}" fill="${c}" stroke="${k}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function hatch(clip,color,op,y0=60,y1=190,step=9,dx=-34){let o='';for(let x=-20;x<260;x+=step)o+=`<path d="M${x} ${y0} L${x+dx} ${y1}" stroke="${color}" stroke-width="6" stroke-linecap="round" opacity="${op}"/>`;return `<g clip-path="url(#${clip})">${o}</g>`}
const EYES={
 dot:`<ellipse cx="77" cy="110" rx="7.5" ry="9.5" fill="${K}"/><ellipse cx="123" cy="110" rx="7.5" ry="9.5" fill="${K}"/><circle cx="79.500" cy="106" r="2.800" fill="#fff"/><circle cx="125.500" cy="106" r="2.800" fill="#fff"/>`,
 smile:s('M66 112 Q77 97 88 112',6)+s('M112 112 Q123 97 134 112',6),
 star:[77,123].map(x=>`<path d="M${x} 96 l4 9 10 1 -7.500 7 2 10 -8.500 -5 -8.500 5 2 -10 -7.500 -7 10 -1z" fill="#ffc93c" stroke="${K}" stroke-width="3.500" stroke-linejoin="round"/>`).join(''),
 sad:`<ellipse cx="77" cy="111" rx="9" ry="10" fill="${K}"/><ellipse cx="123" cy="111" rx="9" ry="10" fill="${K}"/><circle cx="80" cy="106" r="3.500" fill="#fff"/><circle cx="126" cy="106" r="3.500" fill="#fff"/><circle cx="74" cy="115" r="2" fill="#fff"/><circle cx="120" cy="115" r="2" fill="#fff"/>`+s('M62 97 L82 91',5)+s('M138 97 L118 91',5),
 x:s('M69 103 L85 118 M85 103 L69 118',6)+s('M115 103 L131 118 M131 103 L115 118',6),
 blank:`<circle cx="77" cy="110" r="10" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="123" cy="110" r="10" fill="#fff" stroke="${K}" stroke-width="4"/><circle cx="77" cy="110" r="3" fill="${K}"/><circle cx="123" cy="110" r="3" fill="${K}"/>`,
 half:s('M67 106 L87 106',6)+s('M113 106 L133 106',6)+`<path d="M69 108 a8 9 0 0 0 16 0z M115 108 a8 9 0 0 0 16 0z" fill="${K}"/>`,
 glare:`<ellipse cx="78" cy="112" rx="7" ry="8.500" fill="${K}"/><ellipse cx="122" cy="112" rx="7" ry="8.500" fill="${K}"/><circle cx="80" cy="109" r="2.500" fill="#fff"/><circle cx="124" cy="109" r="2.500" fill="#fff"/>`+s('M65 96 L86 102',5.5)+s('M135 96 L114 102',5.5)
};
const MOUTH={
 cat:s('M90 125 Q95 132 100 126 Q105 132 110 125',4.5),
 open:f('M86 122 Q100 128 114 122 Q113 145 100 145 Q87 145 86 122Z','#b8332e',4.5)+`<path d="M92 138 Q100 131 108 138 Q104 143 100 143 Q95 143 92 138Z" fill="#ff8f84"/>`,
 frown:s('M90 134 Q100 123 110 134',5),
 wail:f('M88 140 Q100 120 112 140 Q100 146 88 140Z','#b8332e',4.5),
 flat:s('M91 130 L109 130',5),
 wave:s('M86 131 q5 -6 9 0 t9 0 t9 0',4.5),
 o:`<ellipse cx="100" cy="130" rx="5" ry="6.500" fill="#b8332e" stroke="${K}" stroke-width="4"/>`
};
function body(o){const {eyes='dot',mouth='cat',arms='down',tear=0}=o;
 const B='M100 42 C141 41 168 70 167 108 C167 148 138 174 100 174 C61 174 33 147 33 108 C33 70 60 42 100 42Z';
 const A={
  down:f('M40 126 q-17 5 -16 19 q9 7 23 -7',W)+f('M160 126 q17 5 16 19 q-9 7 -23 -7',W),
  up:f('M42 96 q-22 -12 -24 -32 q12 -9 20 3 q4 10 14 15',W)+f('M158 96 q22 -12 24 -32 q-12 -9 -20 3 q-4 10 -14 15',W),
  hug:'', limp:f('M36 140 q-20 10 -22 22 q10 6 28 -7',W)+f('M164 140 q20 10 22 22 q-10 6 -28 -7',W)
 }[arms];
 return `<g>${s('M158 146 q30 4 28 -22 q-1 -14 9 -20',17)}${s('M158 146 q30 4 28 -22 q-1 -14 9 -20',9,O)}${s('M177 139 l7 8 M181 123 l10 2 M187 108 l8 6',4)}
 ${f('M72 168 q-3 20 -16 19 q-9 -5 2 -10 z',W)}${f('M128 168 q3 20 16 19 q9 -5 -2 -10 z',W)}
 ${f('M54 62 q-13 -26 6 -30 q15 -1 21 16z',O)}${f('M146 62 q13 -26 -6 -30 q-15 -1 -21 16z',O)}
 ${arms=='up'?A:''}<path d="${B}" fill="${W}"/>${hatch('bd','#f6e6d2',.6,30,215,11,-50)}
 <g clip-path="url(#bd)"><ellipse cx="62" cy="131" rx="15" ry="9.500" fill="${PK}" opacity=".75"/><ellipse cx="138" cy="131" rx="15" ry="9.500" fill="${PK}" opacity=".75"/>
 ${s('M46 48 Q66 108 40 170',4,R)}${s('M154 48 Q134 108 160 170',4,R)}
 ${[62,78,94,110,142,156].map(y=>{const t=(y-48)/122,q=(1-t)**2*46+2*t*(1-t)*66+t*t*40;return s(`M${q-6} ${y-4} L${q} ${y} L${q-6} ${y+5}`,3.5,R)+s(`M${200-q+6} ${y-4} L${200-q} ${y} L${200-q+6} ${y+5}`,3.5,R)}).join('')}</g>
 ${s('M100 47 L100 70',8)}${s('M82 51 Q85 60 84 66',7)}${s('M118 51 Q115 60 116 66',7)}
 <path d="${B}" fill="none" stroke="${K}" stroke-width="5.500"/>
 ${arms!='up'?A:''}${EYES[eyes]}${MOUTH[mouth]}
 ${tear?`<path d="M70 124 q-9 15 0 19 q9 -4 0 -19z M130 124 q-9 15 0 19 q9 -4 0 -19z" fill="#8fd0f5" stroke="#4c93bd" stroke-width="3"/>`:''}</g>`}
const conf=(pts)=>pts.map(([x,y,c,r])=>`<rect x="${x}" y="${y}" width="11" height="6" rx="2" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`).join('');
const spark=(x,y,c)=>s(`M${x} ${y-9} L${x} ${y+9} M${x-9} ${y} L${x+9} ${y}`,4.5,c);
const MOODS={
 win:body({eyes:'smile',mouth:'open',arms:'up'})+spark(20,30,'#ffc93c')+spark(182,34,R),
 late:`<g transform="translate(0 -4)">${body({eyes:'star',mouth:'open',arms:'up'})}</g>`+s('M100 8 L100 24 M66 14 L72 28 M134 14 L128 28',5.5,'#ffb52e')+s('M60 195 L140 195',5,'#e8c79b'),
 big:body({eyes:'smile',mouth:'open',arms:'up'})+f('M74 44 L100 2 L126 44 Q100 52 74 44Z',R)+s('M84 30 L112 34',5,'#fff')+`<circle cx="100" cy="4" r="7" fill="#ffc93c" stroke="${K}" stroke-width="4"/>`+conf([[14,26,'#ffc93c',20],[30,8,'#6cb8e8',-30],[166,12,'#7cc47f',35],[184,36,'#ffc93c',-20],[8,52,R,60],[176,60,'#6cb8e8',10],[48,18,R,-10],[148,28,R,-50]]),
 lose:body({eyes:'sad',mouth:'frown',arms:'down',tear:1}),
 latelose:`${body({eyes:'sad',mouth:'wave',arms:'hug'})}${f('M20 176 Q16 122 48 82 Q34 60 62 34 Q100 6 140 34 Q168 60 152 82 Q184 122 180 176 Q150 192 100 190 Q50 192 20 176Z M100 60 Q56 64 54 108 Q54 142 100 146 Q146 142 146 108 Q144 64 100 60Z','#a9c6ea')}<g fill="#fff" opacity=".9"><circle cx="40" cy="150" r="5"/><circle cx="66" cy="168" r="5"/><circle cx="98" cy="164" r="5"/><circle cx="132" cy="168" r="5"/><circle cx="160" cy="150" r="5"/><circle cx="76" cy="40" r="5"/><circle cx="124" cy="40" r="5"/></g><path d="M120 122 q-9 15 0 19 q9 -4 0 -19z" fill="#8fd0f5" stroke="#4c93bd" stroke-width="3"/>`.replace('fill="#a9c6ea"','fill="#a9c6ea" fill-rule="evenodd"'),
 biglose:`<g transform="translate(4 92) scale(.96 .56)">${body({eyes:'x',mouth:'wave',arms:'limp'})}</g>`+s('M70 66 q-10 -10 0 -20 t0 -20 M100 58 q-10 -10 0 -20 t0 -20 M130 66 q-10 -10 0 -20 t0 -20',5,'#a99c95'),
 draw:body({eyes:'blank',mouth:'flat',arms:'down'})+s('M168 40 l12 0 M168 52 l12 0',5.5,'#a99c95'),
 rain:`<g transform="translate(14 38) scale(.84)">${body({eyes:'half',mouth:'cat',arms:'down'})}</g>`+f('M10 74 Q20 12 100 8 Q180 12 190 74 Q175 62 160 74 Q145 62 130 74 Q115 62 100 74 Q85 62 70 74 Q55 62 40 74 Q25 62 10 74Z','#7db9e0')+s('M100 8 Q78 34 70 74 M100 8 Q122 34 130 74',4)+s('M14 104 l-6 13 M10 144 l-6 13 M188 104 l-6 13 M192 144 l-6 13',5,'#7db9e0'),
 wait:body({eyes:'glare',mouth:'cat',arms:'down'})+f('M42 78 Q44 28 100 28 Q156 28 158 78 Q128 62 84 66 Q60 68 42 78Z',R)+f('M46 76 Q22 78 14 88 Q34 98 84 82 L84 66 Q60 68 46 76Z','#c93a33')+`<circle cx="100" cy="28" r="5" fill="#c93a33" stroke="${K}" stroke-width="3.500"/>`+f('M142 148 Q138 124 156 122 Q166 112 174 124 Q188 118 188 134 Q198 142 190 158 Q182 178 160 174 Q142 170 142 148Z','#c98a52')+s('M158 124 L162 142 M174 126 L172 142 M150 158 Q166 146 184 158',4),
 sleep:body({eyes:'smile',mouth:'o',arms:'down'}).replace(/M66 112 Q77 97 88 112/,'M66 108 Q77 119 88 108').replace(/M112 112 Q123 97 134 112/,'M112 108 Q123 119 134 108')+f('M38 146 Q100 176 162 146 L166 162 Q100 196 34 162Z',R)+s('M62 160 l-3 13 M84 167 l-2 13 M116 167 l2 13 M138 160 l3 13',5,'#fff')+f('M130 166 l18 -5 l6 28 l-18 4z',R)+s('M160 34 L176 34 L160 50 L176 50 M184 12 L194 12 L184 22 L194 22',4.5,'#8b7a72')
};
MOODS.hero=body({eyes:'dot',mouth:'cat',arms:'down'})+s('M36 92 Q34 26 100 24 Q166 26 164 92',9)+s('M36 92 Q34 26 100 24 Q166 26 164 92',3.5,'#7cc47f')+f('M24 92 q0 -20 14 -20 q12 2 12 21 q-1 21 -13 21 q-13 -2 -13 -22z','#7cc47f')+f('M176 92 q0 -20 -14 -20 q-12 2 -12 21 q1 21 13 21 q13 -2 13 -22z','#7cc47f')+f('M44 146 Q100 178 156 146 L162 164 Q100 198 38 164Z',R)+f('M118 170 l20 -6 l8 34 l-21 5z',R)+s('M66 162 l-3 13 M88 168 l-1 13 M112 168 l1 13 M140 160 l4 12 M124 186 l19 -5',5,'#fff');
const DEFS=`<defs><clipPath id="bd"><path d="M100 42 C141 41 168 70 167 108 C167 148 138 174 100 174 C61 174 33 147 33 108 C33 70 60 42 100 42Z"/></clipPath>
<filter id="cr" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".035" numOctaves="2" seed="4" result="a"/><feDisplacementMap in="SourceGraphic" in2="a" scale="5" result="b"/><feTurbulence type="fractalNoise" baseFrequency=".55" numOctaves="2" seed="9" result="c"/><feDisplacementMap in="b" in2="c" scale="3.200" result="d"/><feColorMatrix in="c" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 -3.400 1.800" result="e"/><feComposite in="e" in2="d" operator="in" result="g"/><feComponentTransfer in="g" result="h"><feFuncA type="linear" slope=".28"/></feComponentTransfer><feMerge><feMergeNode in="d"/><feMergeNode in="h"/></feMerge></filter></defs>`;
if(typeof module!=='undefined')module.exports={MOODS,DEFS,body,s,f,K,R,O,W};

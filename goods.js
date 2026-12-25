// 굿즈 장식: 홈과 각 화면에 거는 소품. 모두 로고 없이 직접 그린 그림이고, 등번호와 이름은 글자로 얹는다.
const UNI=[['김도영',5],['나성범',47],['김선빈',3],['홍창기',17],['카스트로',26],['양현종',54],['네일',40],['이의리',48],['성영탁',65],['박정우',1]];
const myUni=()=>{const n=Store.pet().uni;return UNI.find(u=>u[0]==n)||UNI[0]};
const uniH=([n,k],red)=>`<span class="uni${red?' red':''}">${LI(red?'i_g_unir':'i_g_uni')}<b>${n}</b><strong>${k}</strong></span>`;
const towel=()=>`<span class="tow">${LI('i_g_towel')}<b>최강 KIA</b></span>`;
// 누르면 줄공이가 하는 말과 반응
const GD={uni:()=>uniH(myUni()),stick:()=>LI('i_g_stick'),v13:()=>LI('i_g_v13'),five:()=>LI('i_g_five'),pen:()=>LI('i_g_pen'),towel,ball:()=>LI('i_g_ball')};
const GS={stick:['호통이 들고 호랑이처럼!','cheer'],v13:['열세 번째 우승, 가자!','star'],five:['5번 하면 김도영이지','swing'],pen:['V13 깃발을 꽂아두자','cheer']};
const homeGoods=()=>`<button class="gd g-uni" data-act="goods" aria-label="${myUni()[0]} 유니폼, 굿즈 장식장 열기">${GD.uni()}</button>${['pen','stick','v13','five'].map(k=>`<button class="gd g-${k}" data-gd="${k}" aria-label="${{pen:'V13 깃발',stick:'노란 응원 막대 호통이',v13:'V13 배지',five:'5번 배지'}[k]}">${GD[k]()}</button>`).join('')}`;
function tapGood(b){const[t,r]=GS[b.dataset.gd];b.classList.remove('wob');b.offsetHeight;b.classList.add('wob');if(cheer)return;act(RX[r]?r:Object.keys(RX)[0],t)}
// 화면마다 카드 모서리에 붙이는 소품: [고르는 곳, 소품, 자리]
const DEC={cal:[['.pg .two>div:nth-child(1)','v13','tr'],['.pg .two>div:nth-child(2)','stick','tr']],game:[['.pg .card','pen','tr']],rank:[['.pg .top','stick','in']],diary:[['.pg .top','ball','in'],['.pg .card','v13','tr']]};
function deco(){for(const[q,k,p]of DEC[ui.tab]||[]){const e=$(q);if(!e||$(':scope>.dc',e))continue;e.classList.add('hdc');const s=document.createElement('span');s.className=`dc ${p} d-${k}`;s.setAttribute('aria-hidden','true');s.innerHTML=GD[k]();p=='in'?e.children[0].after(s):e.append(s)}}
function goodsSheet(){const u=myUni();open(`<h2 style="font-size:31px">굿즈 장식장</h2><div class="shelf"><div>${uniH(u)}${uniH(u,1)}</div><div>${LI('i_g_v13')}${LI('i_g_five')}${LI('i_g_ball')}</div><div>${LI('i_g_stick')}${towel()}${LI('i_g_pen')}</div></div>
 <h3 class="lb">홈에 걸 유니폼</h3><div class="chips">${UNI.map(([n,k])=>`<button class="chip" data-uni="${n}" aria-pressed="${n==u[0]}">${k} ${n}</button>`).join('')}</div>`)}

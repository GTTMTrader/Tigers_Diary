// 줄공이 키우기: 경험치는 둘의 기록에서 계산하므로 두 폰에서 항상 같은 값이 나온다.
const TOOL={con:'컨택',pow:'파워',spd:'주루',def:'수비',arm:'송구'},LIM={f:3,p:3,t:3};
const RANKS=[[35,'레전드'],[26,'MVP'],[19,'올스타'],[13,'주전'],[8,'1군'],[4,'2군'],[1,'연습생']];
const ITEM=[['muffs','head','귀마개',1],['scarf','neck','목도리',1],['cap','head','빨간 모자',2],['glove','hand','글러브',3],['band','head','응원 머리띠',4],['bat','hand','방망이',5],['jersey','body','유니폼',6],['sticks','hand','응원봉',8],['shades','face','선글라스',10],['flag','hand','응원 깃발','live'],['medal','neck','금메달','duo'],['cape','back','망토',19],['crown','head','왕관',26]];
const FOOD=[['chicken','치킨'],['dog','핫도그'],['corn','팝콘'],['ramen','라면']];
const pets=()=>{let xp=0,duo=0,live=0;const tp={con:0,pow:0,spd:0,def:0,arm:0},A=Store.mem(),B=Store.mateMem();
 for(const m of[A,B]){xp+=Object.keys(m.marks||{}).length*20;for(const c of Object.values(m.care||{})){xp+=Math.min(c.f||0,3)*5+Math.min(c.p||0,3)*5+Math.min(c.c||0,1)*15+Math.min(c.m||0,2)*10;for(const k in c.t||{}){tp[k]+=c.t[k];xp+=c.t[k]*6}}}
 for(const d in A.marks||{})if(B.marks?.[d]){duo++;xp+=20}
 for(const o of[Store.mine(),Store.mateAll()])for(const d in o){const g=BY[d],past=d<=today();if(!past)continue;if(g&&o[d].how=='live'){xp+=60;live++}else xp+=g?(o[d].how=='tv'?30:15):10}
 let lv=1,r=xp;const need=l=>80+40*(l-1);while(r>=need(lv)){r-=need(lv);lv++}
 const tool={};for(const k in tp)tool[k]=Math.min(100,Math.round(15+lv+tp[k]*2));const lf=Math.max(A.lf||0,B.lf||0),h=lf?(Date.now()-lf)/36e5:99;
 return{xp,lv,r,need:need(lv),rank:RANKS.find(x=>lv>=x[0])[1],next:[...RANKS].reverse().find(x=>x[0]>lv),tool,duo,live,hungry:h>20,full:h<4}};
const has=(it,p=pets())=>it[3]=='live'?p.live>0:it[3]=='duo'?p.duo>=30:p.lv>=it[3],how=it=>it[3]=='live'?'직관 1번 다녀오면':it[3]=='duo'?'같이 답한 날 30일':`Lv.${it[3]}`;
/* 오늘이 어떤 날인지 */
function ctx(){const pv=ui.pv,n=nextG();if(pv=='game'||pv=='live')return{k:pv,g:n,pv};if(pv=='day')return{k:'day',g:n,pv};
 const g=BY[today()];if(g&&!g.c&&!(g.s&&g.d!=today()))return{k:Store.get(g.d)?.how=='live'||Store.mateDiary(g.d)?.how=='live'?'live':'game',g};
 return{k:n&&(dt(n.d)-dt(today()))/864e5<=14?'day':'off',g:n}}
function wear(c=ctx()){const w=Store.pet().wear||(c.k=='off'?{head:'muffs',neck:'scarf'}:{});return c.k=='live'?{...w,body:'jersey',head:w.head&&w.head!='muffs'?w.head:'band',neck:'',hand:'flag'}:c.k=='game'?{...w,body:'jersey',neck:'',head:w.head&&w.head!='muffs'?w.head:'cap',hand:'sticks'}:w}
const LI=(n,c='')=>`<img src="img/${n}.webp" alt="" draggable="false" class="${c}">`;
function doll(w,{face='dot',arm='down',hand}={}){const h=hand===undefined?w.hand:hand;return [w.back&&LI('c_'+w.back),LI('tail','tl'),arm!='down'&&LI('arm_'+arm),LI('base'),w.body&&LI('c_'+w.body),w.neck&&LI('c_'+w.neck),arm=='down'&&LI('arm_down'),LI('f_'+face,'fa'),w.face&&LI('c_'+w.face),w.head&&LI('c_'+w.head),h&&LI('h_'+h,'hd')].filter(Boolean).join('')}

/* ── 반응 모음: 표정·팔·움직임·효과·말이 다 다르다 ── */
const RX={
 hop:{f:'joy',a:'up',m:'hop',say:['간지러워!','히힛','또 눌러봐!']},
 spin:{f:'star',a:'up',m:'spin',fx:['star',6,'burst'],say:['회전 회오리!','나 좀 멋있지?','빙글빙글']},
 giggle:{f:'shy',m:'wig',say:['거기 간지럽다고!','으흐흐 그만~','부끄러워…']},
 swing:{f:'fire',m:'swing',h:'bat',fx:['ball',1,'fly'],say:['넘어갔다!','이건 홈런이야','받아라!']},
 catch:{f:'wow',m:'reach',h:'glove',fx:['ball',1,'drop'],say:['잡았다!','나이스 캐치!','아웃이요~']},
 love:{f:'love',a:'up',m:'beat',fx:['heart',7,'up'],say:['좋아해!','둘 다 좋아','하트 받아라']},
 nap:{f:'sleep',m:'nap',fx:['zzz',3,'up'],say:['5분만…','음냐… 만루홈런…','쿨쿨']},
 roll:{f:'dizzy',m:'roll',say:['데굴데굴~','어어 어지러워','공이니까 굴러야지']},
 squash:{f:'wow',m:'squash',say:['눌렸다!','말랑하지?','뽀잉']},
 hide:{f:'wink',a:'wave',m:'hide',say:['없다… 까꿍!','나 찾았어?','땅굴 파는 중']},
 wave:{f:'wink',a:'wave',m:'sway',say:['왔어?','안녕!','오늘 하루 어땠어?']},
 slide:{f:'fire',m:'slide',say:['슬라이딩!','세이프!','발 빠르지?']},
 dance:{f:'joy',a:'up',m:'dance',say:['둠칫 둠칫','응원단장 데뷔','같이 춤출래?']},
 fly:{f:'star',a:'up',m:'fly',say:['나 날았어!','높이 떴다!','야구공의 꿈이야']},
 cold:{f:'dizzy',m:'shake',fx:['star',3,'burst'],say:['에… 에취!','으슬으슬','코 시려'],only:'off'},
 cheer:{f:'joy',m:'dance',h:'sticks',fx:['star',5,'up'],say:['최강 기아!','날려버려!','오늘은 이긴다!'],only:'game'},
 flag:{f:'joy',m:'sway',h:'flag',fx:['heart',4,'up'],say:['직관이다!','목 풀고 있어?','유니폼 챙겼지?'],only:'live'}
};
let bag=[],rxT=0,taps=[],lastRx='';
function fx([n,c,k]){const s=$('.fx');if(!s)return;for(let i=0;i<c;i++){const e=document.createElement('img');e.src=`img/i_${n}.webp`;e.alt='';e.className='x-'+k;const a=Math.PI*2*i/c;e.style.cssText=`--x:${k=='burst'?Math.round(Math.cos(a)*120):Math.round((i-(c-1)/2)*34)}px;--y:${k=='burst'?Math.round(Math.sin(a)*105):-120-i%3*26}px;animation-delay:${k=='up'?i*90:0}ms`;e.onanimationend=()=>e.remove();setTimeout(()=>e.remove(),2600);s.append(e)}}
function speak(t){const s=$('.say');if(!s)return;s.textContent=t;s.classList.remove('pop');s.offsetHeight;s.classList.add('pop')}
function act(id,say){const m=$('.me'),r=RX[id];if(!m)return;lastRx=id;clearTimeout(rxT);const w=wear();m.innerHTML=`<span class="bd m-${r.m}">${doll(w,{face:r.f,arm:r.a||'down',hand:r.h===undefined?(r.a?'':w.hand):r.h})}</span>`;if(r.fx)fx(r.fx);speak(say||r.say[Math.random()*r.say.length|0]);rxT=setTimeout(idle,r.m=='nap'?2400:1500)}
function idle(){const m=$('.me');if(m)m.innerHTML=`<span class="bd idle">${doll(wear(),{face:pets().hungry&&ctx().k!='live'?'sad':'dot'})}</span>`}
function tapMe(){if(cheer){cheer.n++;$('.me .bd')?.animate?.([{transform:'scale(1.06,.93)'},{transform:'none'}],{duration:130});cheerBar();return}
 const n=Date.now();taps=taps.filter(t=>n-t<2200);taps.push(n);if(taps.length>7){taps=[];return act('roll','그만 그만! 어지러워!')}
 if(!bag.length){const k=ctx().k;bag=Object.keys(RX).filter(x=>!RX[x].only||RX[x].only==k||(RX[x].only=='game'&&k=='live')).sort(()=>Math.random()-.5);if(bag[0]==lastRx)bag.push(bag.shift())}act(bag.shift())}

/* ── 돌보기 ── */
function gain(fn,msg){const a=pets();Store.touch(m=>{const c=(m.care=m.care||{})[today()]=m.care[today()]||{};fn(c,m)});const b=pets();lvBar(b);if(b.xp>a.xp)plus(b.xp-a.xp);if(b.lv>a.lv)setTimeout(()=>levelUp(a,b),1300);else if(msg)toast(msg)}
function plus(n){const s=$('.fx');if(!s)return;const e=document.createElement('b');e.textContent='+'+n;e.className='x-xp';e.onanimationend=()=>e.remove();s.append(e)}
function lvBar(p=pets()){const e=$('#lv');if(e)e.outerHTML=lvHTML(p)}
const lvHTML=p=>`<button id="lv" data-act="pet"><b>Lv.${p.lv}</b><span>${p.rank}</span><i><u style="width:${p.r/p.need*100}%"></u></i></button>`;
function feed(){const n=Store.care(today()).f||0;if(n>=LIM.f)return act('squash','배불러! 내일 또 줘');const f=FOOD[Math.random()*FOOD.length|0];const s=$('.fx'),e=document.createElement('img');e.src=`img/i_${f[0]}.webp`;e.alt='';e.className='x-eat';e.onanimationend=()=>e.remove();s?.append(e);
 speak(f[1]+'이다!'.replace(/^이/,(f[1].charCodeAt(f[1].length-1)-44032)%28?'이':''));setTimeout(()=>{const m=$('.me');if(!m)return;m.innerHTML=`<span class="bd m-chew">${doll(wear(),{face:'yum',hand:''})}</span>`;speak(['냠냠','맛있다!','한 입만 더…'][n]);clearTimeout(rxT);rxT=setTimeout(idle,1700);gain((c,m)=>{c.f=(c.f||0)+1;m.lf=Date.now()})},650)}
function play(){const n=Store.care(today()).p||0;act(['catch','swing','slide'][n%3],n>=LIM.p?'오늘은 충분히 놀았어. 그래도 좋다!':undefined);if(n<LIM.p)setTimeout(()=>gain(c=>{c.p=(c.p||0)+1}),700)}
let cheer=null;
function cheerGo(){if(cheer)return;if(Store.care(today()).c&&!ui.pv)return act('cheer','응원은 내일 또! 목 아껴야지');cheer={n:0,end:Date.now()+8000};speak('나를 마구 눌러줘!');$('#cg').hidden=false;cheerBar();const m=$('.me');m.innerHTML=`<span class="bd m-jig">${doll(wear(),{face:'fire'})}</span>`;
 cheer.t=setInterval(()=>{if(!$('.me')){clearInterval(cheer.t);cheer=null;return}const l=cheer.end-Date.now();$('#cg small').textContent=Math.max(0,Math.ceil(l/1000))+'초';if(l>0)return;clearInterval(cheer.t);const n=cheer.n;cheer=null;$('#cg').hidden=true;fx(['star',10,'burst']);act('dance',n>=40?`${n}번! 목소리 1등!`:n>=20?`${n}번! 잘 들렸어!`:`${n}번… 조금 더 크게!`);confetti();if(!ui.pv)gain(c=>{c.c=1})},150)}
const cheerBar=()=>{$('#cg i').style.width=Math.min(100,cheer.n*2.5)+'%'};
function confetti(){const h=$('.home');if(!h)return;const b=document.createElement('div');b.className='conf';b.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${i*2.8}%;background:${['#e4483f','#ffc93c','#fff','#6cb8e8'][i%4]};animation-delay:${i%9*70}ms;animation-duration:${1.700+i%5*.25}s"></i>`).join('');h.append(b);setTimeout(()=>b.remove(),3600)}
function levelUp(a,b){const it=ITEM.filter(i=>typeof i[3]=='number'&&i[3]>a.lv&&i[3]<=b.lv),r=a.rank!=b.rank;confetti();act('fly',r?`${b.rank} 승격!`:`Lv.${b.lv} 됐다!`);toast(r?`줄공이가 ${b.rank}${jo(b.rank,'이','가')} 됐어요!`:`Lv.${b.lv}!`+(it.length?` 새 옷: ${it.map(x=>x[2]).join(', ')}`:''))}
const jo=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0&&c<11172?(c%28?a:b):b};

/* ── 오각형 ── */
function radar(ax,sets,sz=230){const c=sz/2,R=sz*.31,pt=(i,v)=>{const a=-Math.PI/2+i*Math.PI*2/5;return[c+Math.cos(a)*R*v,c+Math.sin(a)*R*v]},poly=v=>ax.map((_,i)=>pt(i,typeof v=='number'?v:Math.max(.06,v[i]/100)).map(x=>x.toFixed(1)).join()).join(' ');
 return `<svg class="rd" viewBox="0 0 ${sz} ${sz}" role="img" aria-label="${ax.map((a,i)=>a+' '+sets.map(s=>s.v[i]??'기록 없음').join(' 대 ')).join(', ')}">${[1,.75,.5,.25].map(v=>`<polygon points="${poly(v)}" fill="${v==1?'var(--bg)':'none'}" stroke="var(--line)" stroke-width="${v==1?2.5:1.3}"/>`).join('')}${ax.map((_,i)=>`<path d="M${c} ${c}L${pt(i,1)}" stroke="var(--line)" stroke-width="1.300"/>`).join('')}
 ${sets.map(s=>`<polygon class="rp" style="transform-origin:${c}px ${c}px" points="${poly(s.v)}" fill="${s.c}" fill-opacity=".26" stroke="${s.c}" stroke-width="3" stroke-linejoin="round"/>`).join('')}
 ${ax.map((a,i)=>{const[x,y]=pt(i,1.36);return `<text x="${x}" y="${y-2}" text-anchor="middle" class="rl">${a}</text><text x="${x}" y="${y+15}" text-anchor="middle" class="rv">${sets.map(s=>`<tspan fill="${s.c}">${s.v[i]??'–'}</tspan>`).join('<tspan fill="var(--sub)"> : </tspan>')}</text>`}).join('')}</svg>`}
const sc=(v,lo,hi)=>Math.round(Math.max(10,Math.min(100,20+(v-lo)/(hi-lo)*80))),ipn=s=>parseInt(s)+(/⅔/.test(s)?2/3:/⅓/.test(s)?1/3:0);
const PX=['구위','제구','이닝','실점 억제','출루 억제'],pv5=p=>{if(p?.bb==null||p.whip==null)return null;const i=ipn(p.ip);return[sc(p.so/i*9,4,11),sc(p.bb/i*9,5.5,1.5),sc(i,30,190),sc(p.era,6.5,2.5),sc(p.whip,1.75,1)]};
const HX=['컨택','파워','주루','수비','송구'],rate=n=>({def:n=='김도영'?90:50,arm:50,...Store.pet().rate?.[n]}),bv5=(n,b)=>{if(b.slg==null)return null;const r=rate(n);return[sc(b.avg,.22,.34),sc(b.slg-b.avg,.05,.33),b.sb==null?null:sc(b.sb+(b.b3||0)*4,0,30),r.def,r.arm]};
// 목록에 넣는 작은 오각형
const mini=v=>{const P=f=>[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*Math.PI*.4,r=16*f(i);return(18+Math.cos(a)*r).toFixed(1)+','+(18+Math.sin(a)*r).toFixed(1)}).join(' ');return `<svg class="mn" viewBox="0 0 36 36" aria-hidden="true"><polygon points="${P(()=>1)}" fill="var(--bg)" stroke="var(--line)" stroke-width="1.5"/>${v?`<polygon points="${P(i=>Math.max(.06,v[i]/100))}" fill="var(--red)" fill-opacity=".3" stroke="var(--red)" stroke-width="1.800" stroke-linejoin="round"/>`:''}</svg>`};

/* ── 줄공이 시트 ── */
function petSheet(){const p=pets(),c=Store.care(today()),n=Store.pet().name||'줄공이',q=[['오늘의 질문에 답하기',!!Store.ans(today()),20,'ask'],['밥 주기',c.f||0,5,'feed',LIM.f],['같이 놀기',c.p||0,5,'play',LIM.p],['훈련하기',c.n||0,'6~12','train',LIM.t],...(ctx().k=='game'||ctx().k=='live'?[['응원하기',!!c.c,15,'cheer'],['경기 일기 쓰기',!!Store.mine()[today()],'15~60','today']]:[])];
 const parks=new Set([...Object.entries(Store.mine()),...Object.entries(Store.mateAll())].filter(([d,e])=>e.how=='live'&&BY[d]&&d<=today()).map(([d])=>park(BY[d]))),PK=[...new Set(Object.values(PARK))];
 open(`<div class="ph"><span class="dl">${doll(wear())}</span><div><h2>${esc(n)}</h2><p><b class="W">Lv.${p.lv} ${p.rank}</b></p><i class="xb"><u style="width:${p.r/p.need*100}%"></u></i><p class="sub">다음 레벨까지 ${p.need-p.r}${p.next?` · Lv.${p.next[0]}에 ${p.next[1]}`:''}</p><p class="sub">${p.hungry?'배가 고파요':p.full?'배가 든든해요':'기분이 좋아요'}</p></div></div>
 <h3 class="lb">오늘 할 일</h3><ul class="li qs">${q.map(([t,v,x,a,l])=>{const ok=l?v>=l:v;return `<li class="${ok?'ok':''}"><button data-act="${a}" class="qk">${ok?'✓':''}</button><button data-act="${a}" style="text-align:left;flex:1;min-height:36px">${t}${l?` <span class="sub">${v}/${l}</span>`:''}</button><span class="sub">+${x}</span></li>`}).join('')}</ul>
 <div class="act"><button class="btn" data-act="closet">꾸미기</button><button class="btn r" data-act="train">훈련하기</button></div>
 <h3 class="lb">줄공이 능력치</h3>${radar(Object.values(TOOL),[{v:Object.values(p.tool),c:'var(--red)'}])}
 <h3 class="lb">구장 도장 ${parks.size}/${PK.length}</h3><div class="pk">${PK.map(x=>`<span class="${parks.has(x)?'on':''}">${x}</span>`).join('')}</div><p class="sub" style="margin-top:8px">둘 중 한 명이라도 직관 일기를 쓰면 도장이 찍혀요.</p>
 ${Store.mode=='duo'?`<p class="sub" style="margin-top:14px">둘이 같이 키우는 줄공이예요. 같이 답한 날 ${p.duo}일.</p>`:''}
 <label class="lb" for="pn">이름 바꾸기</label><input class="fld" id="pn" maxlength="8" value="${esc(n)}" autocomplete="off">`)}
function closet(){const w=Store.pet().wear||wear({k:'off'}),p=pets();open(`<h2 style="font-size:31px">꾸미기</h2><span class="dl big1">${doll(w)}</span><div class="it">${ITEM.map(i=>{const ok=has(i,p);return `<button data-it="${i[0]}" aria-pressed="${w[i[1]]==i[0]}" ${ok?'':'disabled'}><span>${LI((i[1]=='hand'?'h_':'c_')+i[0])}</span>${i[2]}${ok?'':`<small>${how(i)}</small>`}</button>`}).join('')}</div><p class="sub" style="margin-top:12px">경기 날과 직관 날에는 유니폼과 응원 도구를 알아서 챙겨 입어요.</p>`)}
let tr=null;
function train(){clearInterval(tr?.t);const p=pets(),n=Store.care(today()).n||0;tr=null;open(`<h2 style="font-size:31px">훈련</h2><p class="sub">오늘 ${n}/${LIM.t}번 했어요. 능력을 고르고 막대가 가운데 올 때 멈춰요.</p>${radar(Object.values(TOOL),[{v:Object.values(p.tool),c:'var(--red)'}],210)}<div class="chips" style="justify-content:center">${Object.entries(TOOL).map(([k,t])=>`<button class="chip" data-tool="${k}" ${n>=LIM.t?'disabled style="opacity:.45"':''}>${t}</button>`).join('')}</div><div id="tg"></div>`)}
function trainGo(k){$$('[data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool==k));clearInterval(tr?.t);$('#tg').innerHTML=`<div class="tb"><em></em><i></i></div><button class="btn r" data-act="hit" style="width:100%;min-height:58px">지금이야!</button>`;tr={k,s:performance.now()};$('#tg').scrollIntoView({behavior:'smooth',block:'end'});const i=$('.tb i');tr.t=setInterval(()=>{if(!i.isConnected){clearInterval(tr?.t);return}const x=(performance.now()-tr.s)/900;tr.x=50-50*Math.cos(x*Math.PI);i.style.left=tr.x+'%'},16)}
function hit(){if(!tr||tr.done)return;clearInterval(tr.t);tr.done=1;const g=Math.abs(tr.x-50)<11,k=tr.k,old=pets();gain(c=>{c.n=(c.n||0)+1;(c.t=c.t||{})[k]=(c.t[k]||0)+(g?2:1)});$('#tg').innerHTML=`<div class="tr"><span class="dl">${doll(wear(),{face:g?'star':'dizzy',arm:g?'up':'down',hand:''})}</span><b>${g?'완벽해!':'아쉽다!'} ${TOOL[k]} +${g?4:2}</b></div>`;dirty=true;setTimeout(()=>$('#tg')&&train(),1500)}

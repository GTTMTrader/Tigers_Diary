'use strict';
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ymd=t=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
const dt=d=>{const[a,b,c]=d.split('-').map(Number);return new Date(a,b-1,c)},WD='일월화수목금토';
const kd=(d,w=1)=>{const t=dt(d);return `${t.getMonth()+1}월 ${t.getDate()}일${w?` ${WD[t.getDay()]}요일`:''}`},md=d=>{const t=dt(d);return `${t.getMonth()+1}/${t.getDate()}`};
const today=()=>ymd(new Date());
const POS={'1B':'1루수','2B':'2루수','3B':'3루수',SS:'유격수',LF:'좌익수',CF:'중견수',RF:'우익수',C:'포수',DH:'지명타자'};

/* ── 일정·결과 ── */
function sched27(){const o=[];for(const x of S27.split(',')){const[md0,n,op,h]=x.split(' '),[m,d]=md0.split('/').map(Number);
 for(let i=0;i<+n;i++){const t=new Date(2027,m-1,d+i),k=ymd(t),w=t.getDay();
  const tm=k=='2027-05-05'||k=='2027-05-13'?'':t.getMonth()>=5&&(w==0||w==6)?'18:00':w==6&&k!='2027-03-20'?(h=='0'&&op=='NC'?'18:00':'17:00'):w==0||w==6?'14:00':'18:30';
  o.push({d:k,o:op,h:+h,tm})}}return o}
const GAMES=[...G26,...sched27()],BY=Object.fromEntries(GAMES.map(g=>[g.d,g])),MONTHS=[...new Set(GAMES.map(g=>g.d.slice(0,7)))];
const park=g=>PARK[g.h?'KIA':g.o],R=g=>g.c?'C':!g.s?'':g.s[0]>g.s[1]?'W':g.s[0]<g.s[1]?'L':'D',RN={W:'승',L:'패',D:'무',C:'취소'};
const LU=g=>(g.lu||'').split(',').filter(Boolean).map(x=>{const i=x.lastIndexOf(' ');return{n:x.slice(0,i),p:x.slice(i+1)}});
const done=GAMES.filter(g=>g.s),before=g=>done.filter(x=>x.d<g.d),wl=a=>{const w=a.filter(x=>R(x)=='W').length,l=a.filter(x=>R(x)=='L').length,d=a.length-w-l;return `${w}승 ${d?d+'무 ':''}${l}패`};
const nextG=()=>GAMES.find(g=>!g.s&&!g.c&&g.d>=today()),lastG=()=>done.filter(g=>g.d<=today()).at(-1);
function mood(g,e){if(e?.st)return e.st;const r=R(g);if(!r)return'wait';if(r=='C')return'rain';if(r=='D')return'draw';const df=Math.abs(g.s[0]-g.s[1]);
 return r=='W'?(g.wi>=8?'late':df>=5?'big':'win'):(g.wi>=8?'latelose':df>=5?'biglose':'lose')}
const MN={win:'이겼다',late:'극장 승리',big:'대승',lose:'졌다',latelose:'막판 패배',biglose:'대패',draw:'무승부',rain:'취소',wait:'두근두근',sleep:'쉬는 날'};
const img=(m,a='')=>`<img src="img/${m}.webp" alt="${a||MN[m]||''}" draggable="false">`;
function diff(g){const L=LU(g);if(!L.length)return null;const pv=GAMES.filter(x=>x.lu&&x.d<g.d).at(-1);if(!pv)return{rows:L.map(x=>({...x})),chg:[],pv:null};
 const P=LU(pv),chg=[];const rows=L.map((x,i)=>{const j=P.findIndex(y=>y.n==x.n);let t='',c='';
  if(j<0){t='새로 선발';c='new';chg.push(`${x.n} 선발 합류 (${i+1}번 ${POS[x.p]})`)}
  else{const ps=P[j].p!=x.p;if(j!=i){t=(i<j?'▲':'▼')+Math.abs(i-j);c=i<j?'up':'dn'}else if(ps){t='수비 이동';c='ps'}
   if(j!=i||ps)chg.push(`${x.n} ${j!=i?`${j+1}번 → ${i+1}번`:`${i+1}번 그대로`}${ps?`, ${POS[P[j].p]} → ${POS[x.p]}`:''}`)}
  return{...x,t,c}});
 const out=P.filter(y=>!L.some(x=>x.n==y.n)).map(y=>y.n);return{rows,chg,out,pv}}

/* ── 아이콘 ── */
const I={home:'M4 11.500 12 4.300l8.200 7M6 10v9.300h12.200V10M10 19v-5h4.200v5',cal:'M4 6.200h16v13.600H4zM4 10.500h16M8.500 3.700v4M15.700 3.700v4M8 14.500h2M14 14.500h2',ball:'M12 3.800a8.200 8.200 0 1 0 .1 16.500A8.200 8.200 0 0 0 12 3.800ZM6.500 6.200c3 3.300 3 8.300-.1 11.700M17.600 6.200c-3 3.300-3 8.300.1 11.700',rank:'M4 20h16M5.500 20v-6h4v6M10 20V6h4.200v14M14.700 20v-9h4v9',pen:'M5 19.500l1-4.300L16 5l3.200 3.200L9 18.400zM14 7.200l3 3',gear:'M12 8.800a3.200 3.200 0 1 0 .1 6.500 3.200 3.200 0 0 0 0-6.500ZM12 3.500l1.600 2.300 2.700-.6.7 2.700 2.600 1-.9 2.700 1.500 2.300-2.200 1.700.1 2.800-2.800.2-1.300 2.500-2.500-1.200-2.500 1.200-1.300-2.500-2.800-.2.1-2.800L3 13.900l1.400-2.300-.9-2.700 2.700-1 .6-2.700 2.700.6z',l:'M14.500 5.500 8.300 12l6.200 6.500',r:'M9.500 5.500 15.700 12l-6.200 6.500',d:'M5.500 9.500 12 15.700l6.500-6.200',seat:'M3.500 8.500 12 4l8.500 4.500M5 9v10.500h14V9M5 13.500h14M9 13.500v6M15 13.500v6',tv:'M3.500 7h17v11h-17zM8.500 21h7M8.500 3.500 12 7l3.500-3.500',no:'M12 4a8 8 0 1 0 .1 16A8 8 0 0 0 12 4ZM6.500 6.500l11 11'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;

/* ── 상태 ── */
let ui={tab:'home',m:'',g:'',gs:'lu',rs:'rank',ps:'ops',pt:'b',f:'all',q:'',ds:'q',pv:'',sv:'kia'};
try{Object.assign(ui,JSON.parse(localStorage.getItem('tiger-ui')||'{}'))}catch(e){}
ui.q='';ui.pv='';ui.tab='home';if(!MONTHS.includes(ui.m)){const c=today().slice(0,7);ui.m=MONTHS.includes(c)?c:(MONTHS.filter(x=>x<c).at(-1)||MONTHS[0])}
if(!BY[ui.g])ui.g=(lastG()||GAMES[0]).d;
const view=$('#view'),save=()=>{try{localStorage.setItem('tiger-ui',JSON.stringify(ui))}catch(e){}};
const TABS=[['cal','달력','cal'],['diary','일기','pen'],['home','홈','home'],['game','경기','ball'],['rank','순위','rank']];
const seg=(k,o)=>`<div class="seg" role="group" style="--c:${o.length};--at:${o.findIndex(x=>x[0]==ui[k])}">${o.map(([v,t])=>`<button data-seg="${k}:${v}" aria-pressed="${ui[k]==v}">${t}</button>`).join('')}</div>`;
let anim='in',bang=false,sayI=0;
function render(){save();$('#tabs').innerHTML=TABS.map(([k,t,i])=>`<button data-tab="${k}" class="t-${k}" ${ui.tab==k?'aria-current="page"':''}>${k=='home'?'<span class="hb"><img src="img/win.webp" alt=""></span>':ic(i)}${t}</button>`).join('');
 const y=view.scrollTop;view.innerHTML={home:vHome,cal:vCal,game:vGame,rank:vRank,diary:vDiary}[ui.tab]();if(anim)view.firstElementChild.classList.add(anim);if(anim=='in')view.scrollTop=0;else view.scrollTop=y;anim='';bang=false;if(ui.tab=='home')idle();else deco()}

/* ── 홈 ── */
function vHome(){const c=ctx(),n=c.g,g=(c.k=='game'||c.k=='live')&&n,D=n?Math.round((dt(n.d)-dt(today()))/864e5):0,p=pets(),l=lastG(),q=qOf(today()),me1=!!Store.ans(today()),ma=mDid(today())&&(!solo()||me1);
 const lv=GAMES.find(x=>x.d>=today()&&!x.s&&(Store.get(x.d)?.how=='live'||Store.mateDiary(x.d)?.how=='live')),LD=lv?Math.round((dt(lv.d)-dt(today()))/864e5):0,go=!g&&lv&&LD<D+1?lv:null;
 const bd=g?[c.k=='live'?'직관 가는 날!':'오늘은 경기 날',g.s?g.s.join(':'):g.tm||'시간 미정',`${g.h?g.o:'KIA'} : ${g.h?'KIA':g.o}`,park(g)]:n?[c.k=='off'?'개막까지':'다음 경기까지',D?'D-'+D:'오늘',n.h?`${n.o} : KIA`:`KIA : ${n.o}`,`${md(n.d)} ${WD[dt(n.d).getDay()]} ${park(n)}`]:['시즌 종료',l?l.s.join(':'):'','',''];
 return `<div class="homebox"><div class="home k-${c.k}"><header><div><h1>${solo()?'줄공이 야구일기':`${esc(my())} ${LI('i_heart')} ${esc(mate())}`}</h1>${lvHTML(p)}</div><div style="display:flex"><button class="ib pkb" data-act="poke" aria-label="콕 찌르기">${LI('i_poke')}</button><button class="ib" data-act="set" aria-label="설정">${ic('gear')}</button></div></header>
 <div class="stage">${LI({off:'o_snow',game:'o_game',live:'o_live'}[c.k]||'','ov').replace(/<img src="img\/\.webp"[^>]*>/,'')}<div class="board"><span>${bd[0]}</span><b>${bd[1]}</b><span>${bd[2]}</span><span>${bd[3]}</span></div>${homeGoods()}</div>
 ${stoveCard()}
 <div class="act4"><button data-act="mini" class="hot">${LI('i_mini')}미니야구</button><button data-act="feed">${LI('i_chicken')}밥</button><button data-act="play">${LI('i_ball')}놀기</button></div><div class="act4 rt">${g?`<button data-act="cheer" class="hot">${LI('i_mega')}응원</button>`:`<button data-act="train">${LI('i_bat')}훈련</button>`}<button data-act="closet">${LI('i_shirt')}꾸미기</button></div>
 <div class="pet"><div id="cg" hidden><i></i><small></small></div><div class="say">${esc(g?(c.k=='live'?'유니폼 입었지? 가자!':'오늘 이길 것 같아'):p.hungry?'배고파… 밥 줘':go?`직관까지 ${LD}일!`:hello())}</div><button class="me" data-act="hop" aria-label="${esc(Store.pet().name||'줄공이')} 누르기"></button><div class="fx" aria-hidden="true"></div></div>
 ${c.k=='off'?`<div class="snow" aria-hidden="true">${Array.from({length:14},(_,i)=>`<i style="left:${(i*37)%97}%;animation-duration:${9+i%5*2}s;animation-delay:-${i*1.700}s;scale:${.5+i%4*.2}"></i>`).join('')}</div>`:''}
 ${c.pv?`<button class="pvb" data-act="pvx">미리보기 끝내기</button>`:''}
 <div class="notes">${g&&!c.pv?`<button class="note sm" data-day="${g.d}"><b>${Store.mine()[g.d]?.one?'오늘 경기 일기 이어 쓰기':'오늘 경기 일기 쓰기'}</b>${ic('r')}</button>`:''}<button class="note" data-act="ask"><span><span class="sub">오늘의 야구 질문</span><b>${esc(q?qt(q):'')}</b><span class="who"><i class="${me1?'on':''}">${esc(my())} ${me1?'답했어요':'아직'}</i><i class="${ma?'on':''}">${esc(mate())} ${ma?'답했어요':'아직'}</i></span></span>${ic('r')}</button></div></div></div>`}
const hello=()=>{const h=new Date().getHours();return h<6?'안 자고 뭐 해?':h<11?'좋은 아침!':h<14?'점심 뭐 먹었어?':h<18?'심심한데 놀아줘':h<22?'오늘 어땠어?':'슬슬 졸리다…'};

/* ── 달력 ── */
function vCal(){const[y,m]=ui.m.split('-').map(Number),f=new Date(y,m-1,1).getDay(),n=new Date(y,m,0).getDate(),gs=GAMES.filter(g=>g.d.startsWith(ui.m)),dn=gs.filter(g=>g.s),lv=dn.filter(g=>Store.get(g.d)?.how=='live'),i=MONTHS.indexOf(ui.m);
 let c='<div></div>'.repeat(f),k=0;for(let d=1;d<=n;d++){const key=`${ui.m}-${String(d).padStart(2,'0')}`,g=BY[key],e=Store.get(key),su=new Date(y,m-1,d).getDay()==0?'su':'',td=key==today()?'td':'';
  const he=Store.mateDiary(key),qa=Store.ans(key),qm=qa&&!solo()&&Store.mateMarked(key);
  if(!g){const can=key<=today()&&(key>=QSTART||ui.m>=today().slice(0,7)||e);c+=`<${can?'button':'div'} class="${su} ${td}" ${can?`data-day="${key}" aria-label="${kd(key)} 일기"`:''} style="--k:${k++}"><span class="n">${d}</span>${e?`<span class="st">${img(e.st||FM[e.mood]||'draw')}</span>`:`<span class="st e ${key==today()?'now':''}">${key==today()&&!qa?ic('pen'):''}</span>`}${qa?`<span class="qh ${qm?'two':''}">${LI('i_heart')}${qm?LI('i_heart'):''}</span>`:''}</${can?'button':'div'}>`;continue}
  const r=R(g);c+=`<button class="${su} ${td}" data-day="${key}" style="--k:${k++}" aria-label="${kd(key)} ${g.o}전 ${r?RN[r]:'예정'} ${g.s?g.s.join(' 대 '):''}"><span class="n">${d}</span>${r?`<span class="st ${e?.how=='live'?'live':''}">${img(mood(g,e))}${e?`<span class="p">${ic('pen')}</span>`:''}</span><span class="res ${r}">${r=='C'?'취소':`${RN[r]} ${g.s.join(':')}`}</span><span>${g.h?'':'@'}${g.o}</span>`:`<span class="st f ${e?.how=='live'||he?.how=='live'?'go':''}" style="color:${`light-dark(${TC[g.o]},color-mix(in srgb,${TC[g.o]} 45%,#fff))`}">${g.o}</span><span>${g.tm||'미정'}</span><span class="sub" style="font-size:13px">${park(g)}</span>`}</button>`}
 const nn=gs.find(g=>!g.s&&!g.c);
 return `<div class="pg"><div class="mon"><button class="t" data-act="month"><span class="sub">${y}</span><h2>${m}월의 타이거즈 ${ic('d')}</h2></button><div style="display:flex"><button class="ib" data-mon="-1" aria-label="이전 달" ${i<=0?'disabled style="opacity:.3"':''}>${ic('l')}</button><button class="ib" data-mon="1" aria-label="다음 달" ${i>=MONTHS.length-1?'disabled style="opacity:.3"':''}>${ic('r')}</button></div></div>
 <div class="two"><div><span class="sub">이번 달</span><b>${dn.length?wl(dn):`${gs.length}경기 예정`}</b></div><div><span class="sub">${dn.length?'내 직관':'첫 경기'}</span><b>${dn.length?(lv.length?wl(lv):'아직 없어요'):nn?`${md(nn.d)} ${nn.o}`:'–'}</b></div></div>
 <div class="wk">${[...WD].map(x=>`<span>${x}</span>`).join('')}</div><div class="cal ${bang?'bang':''}" id="cal">${c}</div>
 <div class="key">${dn.length?`<span><i style="background:var(--goldbg);border:2px solid var(--gold)"></i>직관 간 날</span><span><i style="background:var(--red)"></i>일기 쓴 날</span>`:''}<span>@ 원정 경기</span><span>${LI('i_heart','kh')}질문에 답한 날</span></div></div>`}
const FM={1:'biglose',2:'lose',3:'draw',4:'win',5:'big'};

/* ── 경기 ── */
function vGame(){const g=BY[ui.g],i=GAMES.indexOf(g),r=R(g),tm=(t,s)=>`<div><div class="tm" style="background:${TC[t]}">${t}</div><span class="sub">${s||''}</span></div>`;
 return `<div class="pg"><div class="gm"><button class="ib" data-go="-1" aria-label="이전 경기" ${i?'':'disabled'}>${ic('l')}</button><div><h1 style="font-size:26px">${kd(g.d)}</h1><span class="sub">${park(g)} · ${g.h?'홈':'원정'}${g.d<'2027'?' · 2026 정규시즌':''}</span></div><button class="ib" data-go="1" aria-label="다음 경기" ${i<GAMES.length-1?'':'disabled'}>${ic('r')}</button></div>
 <div class="card vs">${tm('KIA',g.sp?.[0])}<div class="sc ${r}">${g.s?g.s.join(' : '):g.c?'취소':g.tm||'미정'}<small>${r=='C'?g.c:r?RN[r]+(g.wi>=10?` (연장 ${g.wi}회)`:''):'예정'}</small></div>${tm(g.o,g.sp?.[1])}</div>
 ${seg('gs',[['lu','라인업'],['vs','상대전적'],['an','분석']])}<div id="gb">${({lu:gLu,vs:gVs,an:gAn})[ui.gs](g)}</div></div>`}
const wait=(t,s)=>`<div class="card empty">${img('wait')}<h2>${t}</h2><p class="sub">${s}</p></div>`;
function gLu(g){const D=diff(g);if(!D)return g.s||g.c?wait('라인업 기록이 없어요',g.c?'취소된 경기예요.':'9월 9일 경기부터 라인업을 모았어요.'):wait('라인업 발표 전이에요','발표되면 1번부터 9번까지, 지난 경기와 달라진 점까지 채워져요.');
const pvs=D.pv?.sp?.[0],sp=g.sp?.[0],ch=[...(sp&&pvs&&sp!=pvs?[`선발투수 ${pvs} → ${sp}`]:[]),...D.chg],P=PIT[sp];
 return `<div class="card">${sp?`<button class="ln sp" data-pl="${sp}"><b>P</b><span>${sp}<small>선발투수</small></span><span class="df"></span><span class="num">${P?P.era.toFixed(2):'–'}</span></button>`:''}${D.rows.map((x,i)=>`<button class="ln" data-pl="${x.n}"><b>${i+1}</b><span>${x.n}<small>${POS[x.p]}</small></span><span class="df ${x.c||''}">${x.t||''}</span><span class="num">${BAT[x.n]?f3(BAT[x.n].avg):'–'}</span></button>`).join('')}<p class="sub" style="margin-top:8px">투수는 평균자책점, 타자는 타율 (2026 시즌). 이름을 누르면 능력치가 열려요.${g.sp?` 상대 선발은 ${g.sp[1]}.`:''}</p></div>
 ${D.pv?`<div class="card"><h2>지난 경기(${md(D.pv.d)} ${D.pv.o}전)와 바뀐 점</h2>${ch.length?ch.map(x=>`<p class="mk">${x}</p>`).join(''):'<p>타순도 수비도 그대로예요.</p>'}${D.out?.length?`<p class="sub" style="margin-top:10px">선발에서 빠진 타자: ${D.out.join(', ')}</p>`:''}</div>`:''}`}
// 선발투수 비교: 능력치 오각형 + 상대 전적
function spCard(g){const w=(n,s)=>`<div class="sl"><b style="color:${s?'var(--blue)':'var(--red)'}">${n}</b><span class="sub">${s?g.o:'KIA'} 선발</span></div>`;if(!g.sp)return `<div class="card empty">${img('wait')}<h2>선발투수 예고 전이에요</h2><p class="sub">예고되면 두 투수의 능력치와 상대 전적이 여기에 나와요.</p></div>`;
 const[a,b]=g.sp,A=PIT[a],B=OPIT[b]?.t==g.o?OPIT[b]:null,ra=A&&pv5(A),rb=B&&pv5(B),sets=[ra&&{v:ra,c:'var(--red)'},rb&&{v:rb,c:'var(--blue)'}].filter(Boolean);
 const rec=(n,tm)=>{const x=PVS[n+' '+tm];return x?`${x.w}승 ${x.l}패, ${x.era!=null?`평균자책점 ${x.era.toFixed(2)}`:`9이닝당 ${x.ra.toFixed(2)}실점`}${x.ip?`, ${x.ip}이닝`:''}${x.so?` 삼진 ${x.so}개`:''}${x.n?` (${x.n})`:''}`:''},me1=done.filter(x=>x.sp[0]==a&&x.o==g.o),op=done.filter(x=>x.sp[1]==b&&x.o==g.o),ls=l=>l.map(x=>`<span class="tag ${R(x)}">${md(x.d)} ${RN[R(x)]} ${x.s.join(':')}</span>`).join('');
 const row=(t,f)=>A||B?`<tr><td>${A?f(A):'–'}</td><th>${t}</th><td>${B?f(B):'–'}</td></tr>`:'';
 return `<div class="card"><h2>선발투수 맞대결</h2><div class="two2">${w(a)}${w(b,1)}</div>${sets.length?radar(PX,sets,250):''}${sets.length==1?`<p class="sub" style="text-align:center">${ra?b:a} 투수는 능력치를 계산할 기록이 부족해요.</p>`:!sets.length?'<p class="sub" style="text-align:center;margin:10px 0">두 투수 모두 능력치를 계산할 기록이 부족해요.</p>':''}
 <table class="cmp">${row('승패',x=>x.w==null?'–':`${x.w}승 ${x.l}패`)}${row('평균자책점',x=>x.era.toFixed(2))}${row('WHIP',x=>x.whip?x.whip.toFixed(2):'–')}${row('이닝',x=>x.ip)}${row('탈삼진',x=>x.so)}</table>${B?.n?`<p class="sub">${b}: ${B.n} 기록</p>`:''}</div>
 <div class="card"><h2>${b} vs KIA</h2>${rec(b,'KIA')?`<p class="mk b">시즌 KIA전 ${rec(b,'KIA')}</p>`:''}${op.length?`<p class="mk b">9월 이후 이 투수가 선발일 때 KIA는 ${wl(op)}, 평균 ${avg(op.map(x=>x.s[0]))}득점</p><p class="tags">${ls(op)}</p>`:'<p class="mk b">9월 이후 만난 기록이 없어요.</p>'}${BVS[b]?`<h3 class="lb">우리 타자들 상대 기록</h3>${BVS[b].r.map(([n,ab,h,m])=>`<div class="bar"><button data-pl="${n}" style="text-align:left;min-height:32px">${n}</button><i style="--v:${h/ab*100}"></i><b>${f3(h/ab)}</b></div><p class="sub" style="margin-left:91px">${ab}타수 ${h}안타${m?`, ${m}`:''}</p>`).join('')}<p class="sub" style="margin-top:8px">${BVS[b].n}</p>`:''}</div>
 <div class="card"><h2>${a} vs ${g.o}</h2>${rec(a,g.o)?`<p class="mk">시즌 ${g.o}전 ${rec(a,g.o)}</p>`:''}${me1.length?`<p class="mk">9월 이후 ${g.o}전 선발 등판에서 팀은 ${wl(me1)}</p><p class="tags">${ls(me1)}</p>`:`<p class="mk">9월 이후 ${g.o}전 등판이 없어요.</p>`}</div>`}
function gVs(g){const a=done.filter(x=>x.o==g.o&&x.d.startsWith('2026')),fu=GAMES.filter(x=>x.o==g.o&&x.d>'2027'),rs=a.reduce((t,x)=>[t[0]+x.s[0],t[1]+x.s[1]],[0,0]);
 return `${spCard(g)}${a.length?`<div class="card"><h2>${g.o}전 2026년 9~10월</h2><div class="big"><div><b>${wl(a)}</b><span class="sub">${a.length}경기에서 ${rs[0]}득점 ${rs[1]}실점${g.o=='LG'?' · 시즌 전체로는 9승 7패':''}</span></div></div></div>
 <div class="card"><h2>최근 맞대결</h2><ul class="li">${a.slice(-5).reverse().map(x=>`<li><b class="res ${R(x)}" style="font-size:20px;width:22px">${RN[R(x)]}</b><span>${md(x.d)} ${park(x)}<br><span class="sub">${x.sp.join(' vs ')}</span></span><span class="num">${x.s.join(' : ')}</span></li>`).join('')}</ul></div>`:wait('맞대결 기록이 아직 없어요','2026년 9~10월에는 만나지 않았어요.')}
 <div class="card"><h2>2027년 ${g.o}전 일정</h2><p>${fu.reduce((o,x,i)=>{const p=fu[i-1];if(!p||(dt(x.d)-dt(p.d))>864e5*2)o.push([x,x]);else o.at(-1)[1]=x;return o},[]).map(([a,b])=>`<span style="white-space:nowrap">${md(a.d)}~${md(b.d)} ${park(a)}</span>`).join(' · ')}</p><p class="sub" style="margin-top:6px">8월 29일까지 확정된 ${fu.length}경기</p></div>`}
const mode=(a)=>{const c={};a.forEach(x=>c[x]=(c[x]||0)+1);return Object.entries(c).sort((x,y)=>y[1]-x[1])},avg=a=>(a.reduce((x,y)=>x+y,0)/a.length).toFixed(1);
function gAn(g){const b=before(g);if(b.length<5||g.c)return wait(g.c?'취소된 경기예요':'분석할 기록이 부족해요',g.c?'다음 경기에서 만나요.':'앞선 경기가 5개는 쌓여야 분석해요.');
 const l5=b.slice(-5),l10=b.slice(-10),lb=b.filter(x=>x.lu),L5=lb.slice(-5),op=g.sp&&b.filter(x=>x.sp[1]==g.sp[1]&&x.o==g.o),me=g.sp&&b.filter(x=>x.sp[0]==g.sp[0]);
 const wh=mode(b.filter(x=>R(x)=='W'&&x.w).map(x=>x.w)).slice(0,2),late=l10.filter(x=>x.wi>=8),ld=mode(lb.map(x=>LU(x)[0].n)),ch=lb.slice(1).map(x=>diff(x).chg.length),lw=late.filter(x=>R(x)=='W').length;
 const at=[g.sp?(op.length?`${g.sp[1]} 선발은 ${op.map(x=>md(x.d)).join(', ')}에 만났고, 그때 팀은 평균 ${avg(op.map(x=>x.s[0]))}점을 냈어요 (${wl(op)}). ${+avg(op.map(x=>x.s[0]))>=4?'초반부터 적극적으로 붙어볼 만해요.':'많이 못 뽑은 투수라 한 점씩 짜내는 야구가 필요해요.'}`:`${g.sp[1]} 선발은 9월 이후 처음 만나요. 첫 타순은 공을 많이 보면서 파악하는 쪽이 좋아요.`):'상대 선발이 예고되면 맞대결 기록을 붙여요.',
  `최근 5경기 평균 ${avg(l5.map(x=>x.s[0]))}득점.${wh.length?` 결승타는 ${wh.map(([n,c])=>`${n} ${c}번`).join(', ')}으로 많아서 이 앞에 주자를 모으는 게 핵심이에요.`:''}`];
 const df=[g.sp?(me.length?`${g.sp[0]} 선발 경기에서 팀은 ${wl(me)}, 평균 ${avg(me.map(x=>x.s[1]))}점을 내줬어요.`:`${g.sp[0]}은 9월 이후 첫 선발이라 불펜을 일찍 준비해야 해요.`):'우리 선발이 예고되면 최근 등판 결과를 붙여요.',
  `최근 10경기 중 ${late.length}경기가 8회 이후에 갈렸어요${late.length?` (${lw}승 ${late.length-lw}패)`:''}. ${late.length>=4?'뒷문 싸움에 대비해 필승조를 아껴두는 게 좋아요.':'선발이 길게 버티면 유리해요.'}`,`최근 5경기 평균 실점은 ${avg(l5.map(x=>x.s[1]))}점이에요.`];
 const act=LU(g),pr=[['1번 타자',mode(L5.map(x=>LU(x)[0].n)),act[0]?.n],['선발 포수',mode(L5.map(x=>LU(x).find(y=>y.p=='C')?.n)),act.find(y=>y.p=='C')?.n],['선발 유격수',mode(L5.map(x=>LU(x).find(y=>y.p=='SS')?.n)),act.find(y=>y.p=='SS')?.n]];
 return `${g.d>'2027'&&b.at(-1).d<'2027'?'<p class="sub" style="margin-top:12px">2027 시즌 경기가 쌓이기 전이라 지난 시즌 기록으로 분석했어요.</p>':''}<div class="card"><h2>공격은 이렇게</h2>${at.map(x=>`<p class="mk">${x}</p>`).join('')}</div><div class="card dfc"><h2>수비는 이렇게</h2>${df.map(x=>`<p class="mk">${x}</p>`).join('')}</div>
 <div class="card"><h2>이범호 감독은 이럴 것 같아요</h2>${pr.map(([t,m,a])=>`<div class="pd"><span>${t} ${m[0][0]}</span><span class="sub">최근 5경기 중 ${m[0][1]}번</span><b class="${a?(a==m[0][0]?'W':'L'):''}">${a?(a==m[0][0]?'적중':`빗나감<br><span class="sub">${a}</span>`):m[0][1]*20+'%'}</b></div>`).join('')}<p class="sub" style="margin-top:8px">타순 변화는 경기마다 평균 ${avg(ch)}명. 자주 바꾸는 편이라 예측은 참고만 하세요.</p></div>
 <div class="card"><h2>누굴 1번에 세웠나</h2>${ld.slice(0,4).map(([n,c])=>`<div class="bar"><span>${n}</span><i style="--v:${c/lb.length*100}"></i><b>${c}경기</b></div>`).join('')}<p class="sub" style="margin-top:10px">이 경기 전까지 라인업을 모은 ${lb.length}경기 기준${lb.length<10?' (표본 적음)':''}. 번트·투수 교체 성향과 상대 감독은 데이터를 연결하면 채워져요.</p></div>`}

/* ── 순위·선수 ── */
const f3=v=>v==null?'–':v.toFixed(3).replace(/^0/,'');
function vRank(){return `<div class="pg"><div class="top"><h1>${{rank:'구단 순위',pl:'타이거즈 선수',st:'스토브리그'}[ui.rs]}</h1></div>${seg('rs',[['rank','순위'],['pl','선수 기록'],['st','이적']])}${ui.rs=='rank'?`<div class="card" style="padding:10px 9px"><table><thead><tr><th>순위</th><th style="text-align:left">팀</th><th>경기</th><th>승</th><th>무</th><th>패</th><th>승률</th><th>차</th><th>연속</th></tr></thead><tbody>${RANK.map((t,i)=>`<tr class="${t[0]=='KIA'?'us':''} ${i==5?'cut':''}"><td>${i+1}</td><td class="name"><i style="background:${TC[t[0]]}"></i>${t[0]}</td><td>${t[1]+t[2]+t[3]}</td>${t.slice(1).map(x=>`<td>${x=='0'?'–':x}</td>`).join('')}</tr>`).join('')}</tbody></table></div><p class="sub" style="margin-top:10px">2026 정규시즌 최종 순위예요. 노란 선 위 5팀이 포스트시즌에 나갔어요.</p>`:ui.rs=='st'?stoveRe()+stoveBody()+stoveAt():vPl()}</div>`}
function vPl(){const b=ui.pt=='b',K=b?[['ops','OPS'],['avg','타율'],['hr','홈런'],['rbi','타점']]:[['era','평균자책'],['whip','WHIP'],['so','탈삼진'],['w','승']];if(!K.some(k=>k[0]==ui.ps))ui.ps=K[0][0];
 const src=b?BAT:PIT,lo=['era','whip'].includes(ui.ps),fm=v=>v==null?'–':['ops','avg'].includes(ui.ps)?f3(v):lo?v.toFixed(2):v;
 const L=Object.entries(src).sort((x,y)=>x[1][ui.ps]==null?1:y[1][ui.ps]==null?-1:(lo?1:-1)*(x[1][ui.ps]-y[1][ui.ps]));
 return `<div class="chips" style="margin-top:14px"><button class="chip c" data-pt="b" aria-pressed="${b}">타자</button><button class="chip c" data-pt="p" aria-pressed="${!b}">투수</button></div><div class="chips" style="margin-top:8px">${K.map(([k,t])=>`<button class="chip" data-ps="${k}" aria-pressed="${ui.ps==k}">${t}</button>`).join('')}</div>
 <div class="card" style="padding-block:4px">${L.map(([n,p])=>`<button class="pl" data-pl="${n}"><span class="av">${p.no||n[0]}</span><span>${n}<br><span class="sub">${p.pos||'투수'}${AWAY[n]?` · ${AWAY[n]}`:''}</span></span>${mini(b?bv5(n,p):pv5(p))}<span class="num">${fm(p[ui.ps])}</span></button>`).join('')}</div><p class="sub" style="margin-top:10px">2026 시즌 기록이 있는 ${L.length}명이에요. 이름을 누르면 오각형이 크게 열려요.</p>`}
const praise=n=>Object.entries(Store.all()).filter(([,e])=>e.good?.includes(n)).sort((a,b)=>b[0]<a[0]?-1:1);
let curP='';function plSheet(n){curP=n;const b=BAT[n],p=PIT[n],ps=praise(n),v5=b?bv5(n,b):p?pv5(p):null,few=b?b.ab<100:p&&ipn(p.ip)<40,L=GAMES.filter(g=>g.lu).slice(-8);
 const four=b?[['타율',f3(b.avg)],['OPS',f3(b.ops)],['홈런',b.hr??'–'],['타점',b.rbi??'–']]:p?[['평균자책',p.era.toFixed(2)],['WHIP',p.whip.toFixed(2)],['이닝',p.ip],['탈삼진',p.so]]:null;
 const rest=b?[['경기',b.g],['타수',b.ab],['안타',b.h],['2루타',b.b2],['3루타',b.b3],['득점',b.r],['도루',b.sb],['사사구',b.bb],['삼진',b.so],['출루율',b.obp&&f3(b.obp)],['장타율',b.slg&&f3(b.slg)]]:p?[['경기',p.g],['승',p.w],['패',p.l],['세이브',p.sv],['홀드',p.hd],['볼넷',p.bb],['QS',p.qs]]:[];
 open(`<div class="big" style="margin-bottom:4px"><span class="av" style="width:66px;height:66px;font-size:30px">${(b||p)?.no||esc(n[0])}</span><div><h2 style="font-size:32px">${esc(n)}</h2><span class="sub">${b?b.pos:p?'투수':'기록 연결 전'}${four?' · 2026 시즌':''}${AWAY[n]?`<br><span class="aw">${AWAY[n]}</span>`:''}</span></div></div>
 ${four?`<div class="four">${four.map(([t,v])=>`<div><b>${v}</b><span>${t}</span></div>`).join('')}</div><div class="st2">${rest.filter(x=>x[1]!=null).map(([t,v])=>`<div><span>${t}</span>${v}</div>`).join('')}</div>`:'<p class="card">이 선수의 시즌 기록은 데이터를 연결하면 채워져요.</p>'}${(b||p)?.n?`<p class="sub" style="margin-top:8px">${(b||p).n}</p>`:''}
 ${b&&!v5?'<p class="card sub">장타율과 도루 기록을 못 찾아서 오각형은 아직 못 그려요.</p>':b?`<h3 class="lb">5툴 능력치</h3>${radar(HX,[{v:v5,c:'var(--red)'}])}<div class="rt2">${[['def','수비'],['arm','송구']].map(([k,l])=>`<span>${l}</span><button data-rt="${k}:-10" aria-label="${l} 내리기">−</button><b>${rate(n)[k]}</b><button data-rt="${k}:10" aria-label="${l} 올리기">+</button>`).join('')}</div><p class="sub">${few?'출전이 적어서 참고만 하세요. ':''}${b.sb==null?'도루 기록을 못 찾아 주루는 비워뒀어요. ':''}컨택·파워·주루는 2026 기록으로 계산했어요. 수비·송구는 공개 기록이 없어서 직접 매기는 점수예요.${n=='김도영'?' 김도영 수비는 2026 KBO 수비상을 반영했어요.':''}</p>`:v5?`<h3 class="lb">투수 능력치</h3>${radar(PX,[{v:v5,c:'var(--red)'}])}<p class="sub">${few?'던진 이닝이 적어서 참고만 하세요. ':''}2026 기록으로 계산했어요. 구위는 9이닝당 삼진, 제구는 9이닝당 볼넷, 이닝은 시즌 소화 이닝 기준이에요. 구원투수는 이닝이 낮게 나와요.</p>`:''}
 ${!p?`<h3 class="lb">최근 8경기 선발 타순</h3><div class="od">${L.map(g=>{const i=LU(g).findIndex(x=>x.n==n);return `<span><b class="${i<0?'z':''}">${i<0?'–':i+1}</b>${md(g.d)}</span>`}).join('')}</div>`:`<h3 class="lb">최근 선발 등판</h3><ul class="li">${done.filter(g=>g.sp[0]==n).slice(-4).reverse().map(g=>`<li><b class="res ${R(g)}" style="font-size:20px">${RN[R(g)]}</b><span>${md(g.d)} ${g.o}전</span><span class="num">${g.s.join(' : ')}</span></li>`).join('')||'<li>선발 등판이 없어요.</li>'}</ul>`}
 <h3 class="lb">내가 칭찬한 날 ${ps.length}번</h3>${ps.length?ps.map(([d,e])=>`<button class="ln" style="grid-template-columns:52px 1fr auto" data-day="${d}"><b style="font-size:19px">${md(d)}</b><span>${esc(e.one||e.goodWhy||'한 줄 없음')}</span>${e.ex?'<span class="ex">예시</span>':''}</button>`).join(''):'<p class="sub">일기에서 잘한 선수로 뽑으면 여기에 모여요.</p>'}`)}

/* ── 일기 ── */
function vDiary(){const A=Object.entries(Store.all()).sort((a,b)=>a[0]<b[0]?1:-1),lv=A.filter(([d,e])=>e.how=='live'&&BY[d]?.s).map(([d])=>BY[d]),w=lv.filter(g=>R(g)=='W').length,l=lv.filter(g=>R(g)=='L').length,pc=w+l?Math.round(w/(w+l)*100):null;
 const mv=mode(A.flatMap(([,e])=>e.good||[])).slice(0,5),pk=mode(lv.map(park)),hasEx=A.some(x=>x[1].ex);
 return `<div class="pg"><div class="top"><h1>${{q:'야구 질문',d:'야구 일기',s:'내 기록'}[ui.ds]}</h1>${hasEx?'<button class="ex" data-act="noex" style="min-height:36px;padding:4px 10px">예시 일기 지우기</button>':''}<button class="ib" data-act="set" aria-label="설정">${ic('gear')}</button></div>
 ${seg('ds',[['q','질문'],['d','일기'],['s','기록']])}${ui.ds=='q'?vQ():ui.ds=='d'?`<h2 class="sec">일기 ${A.length}편</h2><input class="srch" id="q" type="search" placeholder="선수, 상대팀, 내용 찾기" value="${esc(ui.q)}" aria-label="일기 검색"><div class="chips" style="margin-top:10px">${[['all','전체'],['live','직관'],['tv','TV·모바일']].map(([k,t])=>`<button class="chip" data-f="${k}" aria-pressed="${ui.f==k}">${t}</button>`).join('')}</div><div id="dl">${dList()}</div>`:`<div class="card big">${img(pc==null?'sleep':pc>=50?'win':'lose')}<div><span class="sub">직관 승률</span><b>${pc==null?'–':pc+'%'}</b><span>${lv.length?wl(lv):'직관 기록을 남기면 계산해요'}</span></div></div>
 ${mv.length?`<div class="card"><h2>내가 뽑은 선수</h2>${mv.map(([n,c])=>`<div class="bar"><button data-pl="${esc(n)}" style="text-align:left;min-height:32px">${esc(n)}</button><i style="--v:${c/mv[0][1]*100}"></i><b>${c}번</b></div>`).join('')}</div>`:''}
 ${pk.length?`<div class="card"><h2>구장별 직관</h2>${pk.map(([n])=>{const a=lv.filter(g=>park(g)==n),x=a.filter(g=>R(g)=='W').length;return `<div class="bar b"><span>${n}</span><i style="--v:${x/a.length*100}"></i><b>${x}승 ${a.length-x}패</b></div>`}).join('')}</div>`:''}`}</div>`}
function vQ(){const T=today(),k=[...new Set([...Object.keys(Store.anss()),...Object.keys(Store.mateMem().marks||{})])].filter(d=>d<T&&d>=QSTART).sort().reverse(),n=pets().duo;let miss=[];for(let i=1;i<=7;i++){const t0=dt(T);t0.setDate(t0.getDate()-i);const d=ymd(t0);if(d>=QSTART&&!k.includes(d))miss.push(d)}
 return `${qCard(T)}${!solo()?`<p class="sub" style="margin-top:12px;text-align:center">같이 답한 날 ${n}일</p>`:'<p class="card sub">지금은 혼자 보는 미리보기예요. 둘이 연결하면 각자 폰에서 답하고, 둘 다 답해야 서로의 답이 열려요.</p>'}
 ${k.length?`<h2 class="sec">지난 질문</h2><div class="card" style="padding-block:4px">${k.map(d=>{const a=Store.ans(d),m=mDid(d);return `<button class="ln" style="grid-template-columns:50px 1fr auto" data-qs="${d}"><b style="font-size:18px">${md(d)}</b><span>${esc(qt(qOf(d)))}</span><span class="sub">${a&&m?'둘 다':a?'나만':esc(mate())+'만'}</span></button>`}).join('')}</div>`:''}
 ${miss.length?`<h2 class="sec">놓친 질문</h2><div class="card" style="padding-block:4px">${miss.map(d=>`<button class="ln" style="grid-template-columns:50px 1fr" data-qs="${d}"><b style="font-size:18px">${md(d)}</b><span>${esc(qt(qOf(d)))}</span></button>`).join('')}</div>`:''}`}
function dList(){const q=ui.q.trim(),A=Object.entries(Store.all()).filter(([d,e])=>(ui.f=='all'||e.how==ui.f)&&(!q||[BY[d]?.o,BY[d]&&park(BY[d]),e.one,e.note,e.ch,e.place,e.who,e.food,...(e.good||[]),...(e.bad||[])].join(' ').includes(q))).sort((a,b)=>a[0]<b[0]?1:-1);
 return A.length?A.map(([d,e])=>{const g=BY[d];if(!g)return `<button class="card dy" data-day="${d}">${img(e.st||FM[e.mood]||'draw')}<span><span class="sub">${kd(d)}</span><span class="h">${esc(e.one||e.note||'한 줄 없음')}</span></span></button>`;return `<button class="card dy" data-day="${d}">${img(mood(g,e))}<span><span class="sub">${md(d)} ${g.o}전 ${g.s?`<b class="res ${R(g)}">${RN[R(g)]} ${g.s.join(':')}</b>`:''} · ${{live:park(g)+' 직관',tv:esc(e.ch||'TV'),no:'못 봄'}[e.how]||'기록'} ${e.ex?'<span class="ex">예시</span>':''}</span><span class="h">${esc(e.one||e.note||'한 줄 없음')}</span>${e.good?.length?`<span class="sub">잘한 선수 ${esc(e.good.join(', '))}</span>`:''}</span></button>`}).join(''):`<div class="empty">${img('sleep')}<p>${q||ui.f!='all'?'찾는 일기가 없어요.':'달력에서 날짜를 누르면 첫 일기를 쓸 수 있어요.'}</p></div>`}

/* ── 날짜 시트 ── */
let cur=null,ent=null,st=0;
const FACE=[['biglose','최악'],['lose','속상'],['draw','그저'],['win','좋아'],['big','최고']];
function day(d){const g=BY[d];ed='';if(!g)return dayFree(d);cur=d;ent={...(Store.get(d)||{})};const r=R(g),here=n=>d<'2027'||!AWAY[n],ex=ent.ex,D=diff(g),ros=[...new Set([...(D?D.rows.map(x=>x.n):Object.keys(BAT).filter(here)),...(g.sp?[g.sp[0]]:[]),...Object.keys(PIT).filter(here),...(ent.good||[]),...(ent.bad||[])])];ui.g=d;save();const fut=!r;
 const ch=(k,a,c='')=>a.map(n=>`<button class="chip ${c}" data-tg="${k}" data-v="${esc(n)}" aria-pressed="${!!ent[k]?.includes(n)}">${esc(n)}</button>`).join(''),inp=(k,t,p)=>`<label class="lb" for="f-${k}">${t}</label><input class="fld" id="f-${k}" data-k="${k}" placeholder="${p}" value="${esc(ent[k])}" autocomplete="off">`;
 open(`<div class="dh"><span id="bigst">${img(mood(g,ent))}</span><div><span class="sub">${kd(d)} · ${park(g)}</span><h2 class="${r}">${r?(g.s?`${RN[r]} ${g.s.join(' : ')}`:'취소'):g.tm||'시간 미정'}</h2><span>${g.o}전${g.sp?` · ${g.sp.join(' vs ')}`:''}</span>${g.w&&g.s?`<br><span class="sub">결승타 ${g.w}${g.wi?` (${g.wi}회)`:''}</span>`:''}</div></div>
 <div class="act"><button class="btn" data-act="togame">라인업·분석 보기</button><button class="btn r" data-act="more" aria-expanded="false">일기 자세히 쓰기</button></div>
 <label class="lb" for="f-one">한 줄 일기</label><input class="fld" id="f-one" data-k="one" maxlength="60" placeholder="${r=='W'?'오늘 이긴 이유 한 줄':r=='L'?'할 말 많지만 한 줄로':'한 줄로 남겨요'}" value="${esc(ent.one)}" autocomplete="off">
 <span class="lb">${fut?'어떻게 볼 거예요?':'어떻게 봤어요?'}</span><div class="how">${[['live',fut?'직관 가요':'직관','seat'],['tv',fut?'TV로 봐요':'TV·모바일','tv'],['no',fut?'못 봐요':'못 봤어요','no']].map(([k,t,i])=>`<button data-how="${k}" aria-pressed="${ent.how==k}">${ic(i)}${t}</button>`).join('')}</div>
 <div class="more ${ent.how=='live'?'on':''}" id="m-live"><div>${inp('seat','자리','예: K9석 112블록')}${inp('who','같이 간 사람','누구랑 갔어요?')}${inp('food','먹은 것','야구장 메뉴')}</div></div>
 <div class="more ${ent.how=='tv'?'on':''}" id="m-tv"><div><span class="lb">어디서 틀었어요?</span><div class="chips">${['티빙','KBS N','MBC 스포츠+','SBS 스포츠','SPOTV','지상파','기타'].map(x=>`<button class="chip" data-one="ch" data-v="${x}" aria-pressed="${ent.ch==x}">${x}</button>`).join('')}</div>${inp('place','본 곳','집, 호프집, 회사…')}</div></div>
 <div class="more" id="m-all"><div><span class="lb">오늘 잘한 선수</span><div class="chips">${ch('good',ros)}</div><input class="fld" id="f-goodWhy" data-k="goodWhy" placeholder="왜 잘했나요?" value="${esc(ent.goodWhy)}" style="margin-top:8px" aria-label="잘한 이유">
 <span class="lb">아쉬웠던 선수</span><div class="chips">${ch('bad',ros,'c')}</div><input class="fld" id="f-badWhy" data-k="badWhy" placeholder="뭐가 아쉬웠나요?" value="${esc(ent.badWhy)}" style="margin-top:8px" aria-label="아쉬운 이유">
 <span class="lb">오늘 기분</span><div class="fc">${FACE.map(([m,t],i)=>`<button data-mood="${i+1}" aria-pressed="${ent.mood==i+1}">${img(m,t)}${t}</button>`).join('')}</div>
 <label class="lb" for="f-note">오늘의 소감</label><textarea class="fld" id="f-note" data-k="note" placeholder="길게 써도 좋아요">${esc(ent.note)}</textarea>
 ${r?`<span class="lb">달력 도장 바꾸기</span><div class="fc">${['win','late','big','draw','rain','lose','latelose','biglose','sleep','wait'].map(m=>`<button data-st="${m}" aria-pressed="${mood(g,ent)==m}">${img(m)}</button>`).join('')}</div>`:''}</div></div>
 ${mateCard(d)}${d<=today()&&d>=QSTART?`<h3 class="lb">그날의 질문</h3>${qCard(d,'<span></span>')}`:''}
 <div class="sv"><span id="sv">${ex?'예시 일기예요. 고치면 내 일기로 저장돼요.':ent.at?'저장됨':'쓰는 대로 자동 저장돼요'}</span>${ent.at&&!ex?'<button data-act="del" style="color:var(--sub);min-height:36px;padding:0 8px">일기 지우기</button>':''}</div>`)}
// 상대 일기: 내가 써야 보인다
function mateCard(d){if(solo())return'';const m=Store.mateDiary(d);if(!m)return'';const n=esc(mate());if(!Store.mine()[d])return `<div class="card lock" id="mc"><h2>${n}의 일기</h2><p class="sub">${n}${jo(mate(),'은','는')} 벌써 썼어요. 내 일기를 쓰면 열려요.</p></div>`;
 return `<div class="card" id="mc"><h2>${n}의 일기</h2>${m.one?`<p class="h" style="font-size:20px">${esc(m.one)}</p>`:''}<p class="sub">${[{live:'직관',tv:esc(m.ch||'TV·모바일'),no:'못 봄'}[m.how],m.good?.length&&`잘한 선수 ${esc(m.good.join(', '))}`,m.bad?.length&&`아쉬운 선수 ${esc(m.bad.join(', '))}`].filter(Boolean).join(' · ')}</p>${m.note?`<p style="margin-top:8px;white-space:pre-wrap">${esc(m.note)}</p>`:''}</div>`}
// 경기 없는 날 일기
function dayFree(d){cur=d;ent={...(Store.get(d)||{})};open(`<div class="dh"><span id="bigst">${img(ent.st||FM[ent.mood]||'sleep','')}</span><div><span class="sub">${kd(d)}</span><h2>경기 없는 날</h2><span class="sub">그래도 일기는 쓸 수 있어요</span></div></div>
 ${d>=QSTART?qCard(d):''}<label class="lb" for="f-one">한 줄 일기</label><input class="fld" id="f-one" data-k="one" maxlength="60" placeholder="오늘을 한 줄로" value="${esc(ent.one)}" autocomplete="off">
 <span class="lb">오늘 기분</span><div class="fc">${FACE.map(([m,t],i)=>`<button data-mood="${i+1}" aria-pressed="${ent.mood==i+1}">${img(m,t)}${t}</button>`).join('')}</div>
 <label class="lb" for="f-note">오늘 있었던 일</label><textarea class="fld" id="f-note" data-k="note" placeholder="길게 써도 좋아요">${esc(ent.note)}</textarea>${mateCard(d)}
 <div class="sv"><span id="sv">${ent.at?'저장됨':'쓰는 대로 자동 저장돼요'}</span>${ent.at?'<button data-act="del" style="color:var(--sub);min-height:36px;padding:0 8px">일기 지우기</button>':''}</div>`)}
function commit(){const e={...ent};for(const k in e)if(e[k]===''||e[k]==null||(Array.isArray(e[k])&&!e[k].length))delete e[k];const ok=Store.set(cur,e);ent.at=Date.now();delete ent.ex;$('#sv')&&($('#sv').textContent=ok?'저장됨':'이 기기에 저장하지 못했어요. 설정에서 백업해 주세요.');dirty=true;const mc=$('#mc.lock');if(mc)mc.outerHTML=mateCard(cur)}
let dirty=false;

/* ── 시트·토스트 ── */
const sh=$('#sheet'),bd=$('#body'),shd=$('#shade');let lastF=null,ct;
function open(h){clearTimeout(ct);const was=sh.classList.contains('on');if(!was)lastF=document.activeElement;bd.innerHTML=h;bd.scrollTop=0;sh.hidden=false;sh.style.transform='';sh.offsetHeight;sh.classList.add('on');shd.classList.add('on')}
function close(){if(st){clearTimeout(st);st=0;commit()}sh.classList.remove('on');sh.style.transform='';shd.classList.remove('on');document.activeElement?.blur();ct=setTimeout(()=>{sh.hidden=true;bd.innerHTML=''},480);cur=null;ed='';clearInterval(tr?.t);if(dirty){dirty=false;render()}lastF?.isConnected&&lastF.focus({preventScroll:true})}
shd.onclick=close;addEventListener('keydown',e=>e.key=='Escape'&&sh.classList.contains('on')&&close());
{let y0=0,t0=0,on=false;const g=$('#grab');g.onpointerdown=e=>{on=true;y0=e.clientY;t0=e.timeStamp;g.setPointerCapture(e.pointerId);sh.classList.add('drag')};g.onpointermove=e=>{if(on)sh.style.transform=`translateY(${Math.max(0,e.clientY-y0)}px)`};
g.onpointerup=g.onpointercancel=e=>{if(!on)return;on=false;sh.classList.remove('drag');const d=e.clientY-y0;if(d>130||(d>30&&d/(e.timeStamp-t0)>.5))close();else sh.style.transform=''}}
let tt;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2600)}

/* ── 설정·백업 ── */
// 시트에서 눌렀으면 닫고 홈에서 실행
function home(f){const o=sh.classList.contains('on');if(o||ui.tab!='home'){dirty=false;if(o)close();ui.tab='home';anim='';render();setTimeout(f,o?420:60)}else f()}
function setSheet(){const n=Object.keys(Store.dump().diary).length,qn=Object.keys(Store.anss()).length,s={synced:solo()?'온라인에도 저장되고 있어요.':`${esc(mate())}${jo(mate(),'과','와')} 연결되어 있어요. 온라인에도 저장돼요.`,error:'온라인 저장에 문제가 있어요. 이 기기에는 저장돼 있어요.',local:'지금은 이 기기에만 저장돼요. 백업을 꼭 받아두세요.'}[Store.status];let lb='';try{lb=localStorage.getItem('tiger-backup')||''}catch(e){}
 open(`<h2 style="font-size:31px">설정과 백업</h2><div class="card"><h2>일기 ${n}편, 질문 답 ${qn}개</h2><p>${s}</p><p class="sub">마지막 백업: ${lb||'아직 없어요'}</p><div class="act"><button class="btn r" data-act="bk">백업 파일 받기</button><button class="btn" data-act="rs">백업에서 복원</button></div><input type="file" id="rf" accept=".json,application/json" hidden></div>
 ${Store.cfg.noEx?'':`<div class="card"><h2>예시 일기</h2><p>화면을 보여주려고 넣어둔 일기 4편이에요. 내 일기에는 영향이 없어요.</p><div class="act" style="grid-template-columns:1fr"><button class="btn" data-act="noex">예시 지우기</button></div></div>`}
 ${solo()?'':`<div class="card"><h2>내 이름</h2><input class="fld" id="nm" maxlength="8" value="${esc(my())}" aria-label="내 이름" autocomplete="off"><div class="act" style="grid-template-columns:1fr"><button class="btn" data-act="out">로그아웃</button></div></div>`}
 <div class="card"><h2>홈 화면 미리보기</h2><p class="sub">지금은 비시즌이라, 시즌 때 어떻게 바뀌는지 미리 볼 수 있어요.</p><div class="chips" style="margin-top:10px"><button class="chip" data-pv="day">시즌 평일</button><button class="chip" data-pv="game">경기 날</button><button class="chip" data-pv="live">직관 날</button></div></div>
 <div class="card"><h2>들어 있는 기록</h2><p class="mk">2026년 9월 1일 ~ 10월 12일 정규시즌 경기</p><p class="mk">2027년 8월 29일까지 확정된 135경기 일정. 시작 시각은 요일별 기준이라 바뀔 수 있어요.</p><p class="mk">2026 최종 순위와 주요 선수 기록. 일부 선수는 시즌 막판 집계예요.</p><p class="sub" style="margin-top:10px">선발투수 상대 기록은 일부 투수만 있어요. 출처: 나무위키, 위키백과, 다음 스포츠, 야구나라, 뉴스핌, 스타뉴스, 스포티비뉴스, KBC, 이투데이. 아직 자동으로 갱신되지는 않아요.</p></div>`)}
async function backup(){const D=Store.dump(),t=JSON.stringify(D,null,1),name=`야구일기-백업-${today()}.json`;let ok=false;
 try{const dl=self.claude?.use?await claude.use('downloads'):null;if(dl){await dl.save({filename:name,data:t});ok=true}else if(!self.claude){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));a.download=name;a.click();ok=true}}catch(e){toast('백업을 저장하지 않았어요');return}
 if(!ok){toast('이 화면에서는 파일을 받을 수 없어요');return}try{localStorage.setItem('tiger-backup',`${today()} · ${Object.keys(D.diary).length}편`)}catch(e){}toast('백업 파일을 만들었어요');setSheet()}

/* ── 이벤트 ── */
function shiftMon(k){const i=MONTHS.indexOf(ui.m)+k;if(i<0||i>=MONTHS.length)return;ui.m=MONTHS[i];anim=k>0?'inl':'inr';bang=true;render();view.scrollTop=0}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset;
 if(a.opt!=null||a.gs!=null){const k=a.opt!=null?'[data-opt]':'[data-gs]';$$(k,b.closest('.qi')).forEach(x=>x.setAttribute('aria-pressed',x==b));return}
 if(a.qs)return qSheet(a.qs);if(a.gd)return tapGood(b);if(a.uni){Store.setPet({uni:a.uni});dirty=true;goodsSheet();$$('.shelf .uni').forEach(x=>x.classList.add('wob'));return}if(a.pk)return sendPoke(a.pk,b);if(a.tool)return trainGo(a.tool);
 if(a.pv){ui.pv=a.pv;ui.tab='home';bag=[];dirty=true;close();return}
 if(a.it){const it=ITEM.find(x=>x[0]==a.it),w={...(Store.pet().wear||wear({k:'off'}))};w[it[1]]=w[it[1]]==a.it?'':a.it;Store.setPet({wear:w});dirty=true;$('.big1').innerHTML=doll(w,{face:'star'});$$('[data-it]').forEach(x=>x.setAttribute('aria-pressed',w[ITEM.find(y=>y[0]==x.dataset.it)[1]]==x.dataset.it));return}
 if(a.rt){const[k,v]=a.rt.split(':'),o=rate(curP),n=Math.max(10,Math.min(100,o[k]+ +v)),y=bd.scrollTop;Store.setPet({rate:{...Store.pet().rate,[curP]:{def:o.def,arm:o.arm,[k]:n}}});plSheet(curP);bd.scrollTop=y;return}
 if(a.tab){if(ui.tab==a.tab){view.scrollTo({top:0,behavior:'smooth'});return}ui.tab=a.tab;anim='in';bang=a.tab=='cal';render()}
 else if(a.day){day(a.day)}else if(a.pl){if(st){clearTimeout(st);st=0;commit()}plSheet(a.pl)}
 else if(a.mon)shiftMon(+a.mon)
 else if(a.setm){ui.m=a.setm;close();anim='in';bang=true;render()}
 else if(a.go){const i=GAMES.findIndex(g=>g.d==ui.g)+ +a.go;if(GAMES[i]){ui.g=GAMES[i].d;anim=a.go>0?'inl':'inr';render();view.scrollTop=0}}
 else if(a.seg){const[k,v]=a.seg.split(':');if(ui[k]==v)return;const s=b.parentElement,ix=$$('button',s).indexOf(b);s.style.setProperty('--at',ix);$$('button',s).forEach(x=>x.setAttribute('aria-pressed',x==b));ui[k]=v;save();
  if(k=='sv'){const x=$('#sb',s.closest('.pg,#body')||document);x.innerHTML=stoveTab(v);x.classList.remove('in');x.offsetHeight;x.classList.add('in')}else if(k=='gs'){const x=$('#gb');x.innerHTML=({lu:gLu,vs:gVs,an:gAn})[v](BY[ui.g]);x.classList.remove('in');x.offsetHeight;x.classList.add('in')}else setTimeout(()=>{anim='';render();const n=s&&$('.pg .card');n?.classList.add('in')},180)}
 else if(a.pt){ui.pt=a.pt;render()}else if(a.ps){ui.ps=a.ps;render()}
 else if(a.f){ui.f=a.f;$$('[data-f]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#dl').innerHTML=dList();save()}
 else if(a.how){ent.how=ent.how==a.how?'':a.how;$$('[data-how]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.how==ent.how));$('#m-live').classList.toggle('on',ent.how=='live');$('#m-tv').classList.toggle('on',ent.how=='tv');commit()}
 else if(a.tg){const s=new Set(ent[a.tg]||[]);s.has(a.v)?s.delete(a.v):s.add(a.v);ent[a.tg]=[...s];b.setAttribute('aria-pressed',s.has(a.v));commit()}
 else if(a.one){ent[a.one]=ent[a.one]==a.v?'':a.v;$$(`[data-one=${a.one}]`).forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==ent[a.one]));commit()}
 else if(a.mood){ent.mood=ent.mood==+a.mood?null:+a.mood;$$('[data-mood]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.mood==ent.mood));commit()}
 else if(a.st){ent.st=a.st;$$('[data-st]').forEach(x=>x.setAttribute('aria-pressed',x==b));$('#bigst').innerHTML=img(a.st);commit()}
 else if(a.act)({set:setSheet,stove:stoveSheet,svre:()=>stoveRefresh(b),svask:stoveAsk,goods:goodsSheet,mini:()=>Mini.open(),bk:backup,rs:()=>$('#rf').click(),
  hop:tapMe,pet:petSheet,closet,hit,poke:pokeSheet,ask:()=>qSheet(today()),qsend:()=>qSend(b),qedit(){ed=b.closest('.qb').dataset.q;qRef(ed,1)},popx:()=>$('#pop').classList.remove('on'),pokeback(){$('#pop').classList.remove('on');pokeSheet()},
  feed:()=>home(feed),play:()=>home(play),cheer:()=>home(cheerGo),train,today:()=>day(today()),pvx(){ui.pv='';bag=[];anim='in';render()},out(){Net?.logout();close()},
  noex(){Store.setCfg('noEx',1);toast('예시 일기를 지웠어요');if(sh.classList.contains('on')){dirty=true;close()}else render()},
  more(){const m=$('#m-all'),o=!m.classList.contains('on');m.classList.toggle('on',o);b.setAttribute('aria-expanded',o);b.textContent=o?'간단히 쓰기':'일기 자세히 쓰기'},
  togame(){ui.tab='game';ui.gs='lu';dirty=false;ui.g=cur||ui.g;close();anim='in';render()},
  del(){if(b.dataset.sure){clearTimeout(st);st=0;Store.del(cur);dirty=true;close();toast('일기를 지웠어요')}else{b.dataset.sure=1;b.textContent='정말 지울까요? 한 번 더 누르기';b.style.color='var(--red)'}},
  month(){open(`<h2 style="font-size:31px;margin-bottom:12px">어느 달로 갈까요?</h2>${['2026','2027'].map(y=>`<span class="lb">${y}년</span><div class="mg">${MONTHS.filter(m=>m.startsWith(y)).map(m=>{const a=done.filter(g=>g.d.startsWith(m));return `<button class="chip" data-setm="${m}" aria-pressed="${m==ui.m}">${+m.slice(5)}월<br><span style="font-size:13px">${a.length?wl(a):GAMES.filter(g=>g.d.startsWith(m)).length+'경기'}</span></button>`}).join('')}</div>`).join('')}`)}
 })[a.act]?.()});
document.addEventListener('input',e=>{const t=e.target;if(t.id=='pn'){const v=t.value.trim();clearTimeout(pnT);pnT=setTimeout(()=>{Store.setPet({name:v});dirty=true},500)}else if(t.id=='nm'){const v=t.value.trim();clearTimeout(pnT);pnT=setTimeout(()=>{if(v){Store.touch(m=>{m.name=v});dirty=true}},600)}else if(t.id=='q'){ui.q=t.value;$('#dl').innerHTML=dList()}else if(t.dataset.k&&cur){ent[t.dataset.k]=t.value;$('#sv').textContent='저장 중…';clearTimeout(st);st=setTimeout(()=>{st=0;commit()},450)}});
document.addEventListener('change',async e=>{if(e.target.id!='rf'||!e.target.files[0])return;let n=-1;try{n=Store.restore(JSON.parse(await e.target.files[0].text()))}catch(x){}toast(n<0?'야구일기 백업 파일이 아니에요':n?`일기 ${n}편을 되살렸어요`:'이미 모두 들어 있어요');if(n>0)dirty=true;setSheet()});
addEventListener('pagehide',()=>{if(st){clearTimeout(st);st=0;commit()}});
{let x0,y0;view.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});view.addEventListener('touchend',e=>{if(ui.tab!='cal')return;const t=e.changedTouches[0],x=t.clientX-x0;if(Math.abs(x)>70&&Math.abs(t.clientY-y0)<50)shiftMon(x<0?1:-1)},{passive:true})}
let pnT=0;bang=ui.tab=='cal';render();
const typing=()=>/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'');
Store.init(k=>{if(k!='data')return;if(sh.classList.contains('on')){dirty=true;$$('.qb',bd).forEach(x=>{if(!$('.qi',x))qRef(x.dataset.q)})}else if(!typing()&&!cheer&&!rxBusy())render();checkPokes()});
const rxBusy=()=>ui.tab=='home'&&!$('.me .idle');

/* ── 둘이 쓰는 모드: 주소가 GitHub Pages일 때 로그인 ── */
let Net=null;
function loginView(m=''){const o=$('#login');let e='';try{e=localStorage.getItem('tiger-email')||''}catch(x){}o.innerHTML=`<form id="lf"><span class="dl">${doll({head:'cap'},{face:'wink',arm:'wave'})}</span><h1>줄공이 야구일기</h1><p class="sub">둘만 쓰는 앱이에요. 내 계정으로 들어와요.</p><label class="lb" for="le">이메일</label><input class="fld" id="le" type="email" autocomplete="username" value="${esc(e)}" required><label class="lb" for="lp">비밀번호</label><input class="fld" id="lp" type="password" autocomplete="current-password" required><p class="W" style="min-height:26px;margin-top:8px" role="alert">${m}</p><button class="btn r" style="width:100%">들어가기</button></form>`;o.hidden=false}
document.addEventListener('submit',async e=>{if(e.target.id!='lf')return;e.preventDefault();const m=$('#le').value.trim(),b=$('.btn',e.target);b.textContent='확인 중…';try{localStorage.setItem('tiger-email',m)}catch(x){}try{await Net.login(m,$('#lp').value)}catch(x){loginView(/network/.test(x.code)?'인터넷 연결을 확인해 주세요.':/too-many/.test(x.code)?'잠시 후 다시 시도해 주세요.':'이메일이나 비밀번호가 맞지 않아요.')}});
function askName(){if($('#nf'))return;open(`<form id="nf" style="text-align:center"><span class="dl" style="width:150px;margin:auto">${doll(wear(),{face:'wink',arm:'wave'})}</span><h2 style="font-size:31px">반가워요! 이름이 뭐예요?</h2><p class="sub">상대 화면에 이 이름으로 보여요. 설정에서 바꿀 수 있어요.</p><input class="fld" id="nn" maxlength="8" placeholder="예: 호랑이" aria-label="내 이름" autocomplete="off" required style="margin:16px 0 10px;text-align:center"><button class="btn r" style="width:100%">시작하기</button></form>`)}
document.addEventListener('submit',e=>{if(e.target.id!='nf')return;e.preventDefault();const v=$('#nn').value.trim();if(!v)return;Store.touch(m=>{m.name=v});dirty=true;close()});
const hosted=/github\.io$/.test(location.hostname)||/[?&]duo\b/.test(location.search);
if(hosted){const o=$('#login');o.hidden=false;o.innerHTML=`<span class="dl">${doll({head:'cap'})}</span><p class="sub">불러오는 중…</p>`;
 import('./firebase.js').then(m=>{Net=m.start(CONFIG.firebase,{login:()=>loginView(),ready(){$('#login').hidden=true;render();checkPokes()},askName,error(e){if(e.code=='permission-denied')toast('Firebase 규칙을 아직 게시하지 않았어요')}})}).catch(()=>{o.hidden=true;toast('연결하지 못해서 이 기기에만 저장해요')});
 if('serviceWorker'in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js');
 const chk=()=>fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.json()).then(v=>{if(v.version!=CONFIG.version&&!typing()&&!sh.classList.contains('on')&&sessionStorage.getItem('tiger-up')!=v.version){sessionStorage.setItem('tiger-up',v.version);location.reload()}}).catch(()=>{});
 chk();document.addEventListener('visibilitychange',()=>{if(!document.hidden){chk();checkPokes()}})}
// 표정·소품 그림을 미리 받아서 누를 때 깜빡이지 않게
setTimeout(()=>{const n=['arm_up','arm_wave','h_bat','h_glove','h_sticks','h_flag','c_jersey','c_band','c_cap',...'dot joy star love wink sleep dizzy wow fire sad yum shy'.split(' ').map(x=>'f_'+x),...'chicken dog corn ramen ball star heart zzz'.split(' ').map(x=>'i_'+x)];self.__pre=n.map(x=>{const i=new Image();i.src=`img/${x}.webp`;return i})},500);

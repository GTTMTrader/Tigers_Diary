// 2026-27 스토브리그 기록. 손으로 옮긴 값이고 at 날짜까지 확인한 내용이다.
// end: 이날까지만 홈에 넓은 배너. 그 뒤로는 작은 난로 아이콘만 남는다
const STOVE={at:'2026-12-27',end:'2027-01-31',open:'2027-03-20',
// KIA: [날짜, 구분, 이름, 설명] 구분 in 왔어요 / stay 남았어요 / out 떠났어요 / mil 군대 / co 코치
kia:[
['2026-12-10','in','홍창기','외야수. LG에서 FA로 4년 100억. 등번호 17번'],
['2026-10-07','in','신인 11명','1라운드 이호민(경남고 내야수), 곽병진, 노민혁, 이종걸, 김선빈(광주일고 포수), 김영준, 이세민, 소재휘, 지민혁, 이진관 등'],
['2026-10-06','in','육성선수 7명','최병용(샌디에이고 마이너 출신), 이준혁, 최승혁, 이지원, 송승엽, 김태언, 지승기'],
['2026-12-11','stay','네일','1년 180만 달러. KIA에서 네 번째 시즌'],
['2026-12-11','stay','올러','1년 150만 달러. 세 번째 시즌'],
['2026-12-11','stay','카스트로','1년 130만 달러. 두 번째 시즌'],
['2026-12-08','stay','시라카와','아시아쿼터 1년 20만 달러'],
['2026-12-07','stay','전상현','FA가 되기 전에 4년 56억 다년계약'],
['2026-12-07','stay','김태군','FA로 3년 25억'],
['2026-12-20','out','김호령','키움으로. FA 4년 55억'],
['2026-12-18','out','박민','LG로. 홍창기 보상선수'],
['2026-10-23','out','고종욱','재계약하지 않음. 키움에서 연봉 1억에 새 출발'],
['2026-10-23','out','이창진','재계약하지 않음. 9시즌 만에 작별'],
['2026-10-23','out','홍건희','재계약하지 않음'],
['2026-10-23','out','김대유','재계약하지 않음'],
['2026-10-23','out','윤중현','재계약하지 않음'],
['2026-10-23','out','김사윤','재계약하지 않음. 은퇴'],
['2026-10-23','out','육성선수 10명','장민기(은퇴), 강이준, 정다훈, 김선우, 이도훈, 오정환, 장시현, 이준범, 천정민, 김민수'],
['2026-12-07','mil','정해영','상무. 2028년 6월 전역 예정'],
['2026-12-07','mil','한재승','상무. 2028년 6월 전역 예정'],
['2026-12-07','mil','윤도현','상무. 2028년 6월 전역 예정'],
['2026-12-22','co','백용환','1군 배터리코치. 롯데에서 친정으로'],
['2026-12-22','co','소요기 에이신','필드 코디네이터. 일본 WBC 대표팀 코치 출신'],
['2026-12-22','co','김남형, 송원국, 이희근','2군과 잔류군에 새로 온 코치']],
// FA 계약: [이름, 포지션, 전 팀, 새 팀, 기간, 총액(억), 날짜, 덧붙임]
fa:[['구자욱','외야수','삼성','SSG','8년',308,'2026-12-03','FA 역대 최고액'],['원태인','투수','삼성','삼성','4년',195,'2026-12-06',''],['홍창기','외야수','LG','KIA','4년',100,'2026-12-10',''],['최지훈','외야수','SSG','SSG','4년',67,'2026-11-18',''],['양의지','포수','두산','두산','2년',55,'2026-11-17',''],['김호령','외야수','KIA','키움','4년',55,'2026-12-20',''],['박동원','포수','LG','두산','4년',50,'2026-12-21',''],['정수빈','외야수','두산','두산','4년',44,'2026-12-18',''],['박상원','투수','한화','한화','2+2년',27,'2026-12-11',''],['김태군','포수','KIA','KIA','3년',25,'2026-12-07',''],['김상수','내야수','KT','KT','2+1년',18,'2026-12-14',''],['문승원','투수','SSG','SSG','2+1년',15,'2026-11-22',''],['전병우','내야수','삼성','삼성','4년',14,'2026-12-08',''],['배정대','외야수','KT','두산','3년',14,'2026-12-21','계약하고 바로 트레이드'],['오태곤','내야수','SSG','SSG','3년',11,'2026-11-17','']],
wait:[['KT','김민혁, 오윤석, 김민수, 한승혁'],['두산','박치국'],['NC','권희동'],['한화','최재훈']],
multi:[['김주원','NC','10년 310억. KBO 역대 최고액','2026-12-23'],['함덕주','키움','2년 12억. LG에서 나와 이적','2026-12-14'],['전상현','KIA','4년 56억','2026-12-07']],
trade:[['2026-12-21','KT','배정대','두산','김기연, 천현재'],['2026-11-20','롯데','정철원','키움','임지열']],
comp:[['박민','KIA','LG','홍창기 보상선수'],['박시후','SSG','삼성','구자욱 보상선수'],['박지훈','두산','LG','박동원 보상선수']],
sign:[['고종욱','KIA','키움'],['함덕주','LG','키움'],['김해찬','한화','키움'],['손아섭','두산','NC'],['김명신','두산','SSG'],['이주형','키움','SSG'],['김민식','SSG','LG'],['이준명','KT','LG']],
mgr:[['롯데','이동욱'],['한화','류지현']],
// 외국인: [이름, 자리, 총액(만 달러), 새 얼굴이면 1], 마지막은 아시아쿼터
fx:{KIA:[['네일','투수',180],['올러','투수',150],['카스트로','내야수',130],['시라카와','아시아',20]],KT:[['힐리어드','외야수',150],['대니엘','투수',120],['로렌젠','투수',100,1],['루이스 소프','아시아',20,1]],삼성:[['후라도','투수',170],['디아즈','내야수',140],['마타','투수',90,1],['오러클린','아시아',20]],LG:[['오스틴','내야수',200],['톨허스트','투수',120],['벡','투수',87.8,1],['케네디','아시아',20]],두산:[['수아레즈','투수',100,1],['타카다','아시아',22]],SSG:[['아빌라','투수',310],['리차드슨','투수',100,1],['하인즈','외야수',100,1],['이와시타','아시아',15,1]],롯데:[['레이예스','외야수',180],['로드리게스','투수',130],['비슬리','투수',110],['이이무라','아시아',20]],NC:[['줄리엔','내야수',100,1],['알렉산더','투수',90,1],['토다','아시아',21]],한화:[['왓슨','투수',100,1],['숄튼스','투수',87.5,1],['페어차일드','외야수',80,1],['왕옌청','아시아',30]],키움:[['알칸타라','투수',110],['데이비슨','내야수',110],['히우라','내야수',80],['후쿠타니','아시아',20,1]]},
// 팀을 나온 선수, 은퇴 선수
rel:{KIA:'강이준, 고종욱, 김대유, 김민수, 김선우, 김재현, 오정환, 윤중현, 이도훈, 이준범, 이창진, 장시현, 정다훈, 천정민, 홍건희',KT:'권효준, 김규한, 김민성, 박치성, 이준명, 이현민, 정정우, 최동환, 최동희, 최성민',삼성:'김동현, 박시원, 박장민, 박주혁, 신윤호, 양현, 유병선, 허윤동, 홍원표, 홍현빈',LG:'김정율, 김주온, 김준태, 김지용, 오승윤, 임정균, 진우영, 하현규, 함덕주',두산:'김명신, 김민혁, 김지윤, 박강민, 손아섭, 양현진, 이종혁, 장우진, 지강혁',SSG:'김민식, 김성민, 김준영, 김창평, 김태윤, 박상후, 박정빈, 박종훈, 석정우, 안현서, 이승훈, 최수호, 하재훈, 한지헌',롯데:'김현도, 김호범, 박로건, 박성준, 박시영, 박지훈, 배인혁, 석상호, 손준이, 엄장윤, 윤수녕, 이인한, 이정민, 전하원, 정선우, 정성종, 조경민',NC:'강태경, 김태현, 노재원, 소이현, 양가온솔, 장창훈',한화:'김건, 김승일, 김해찬, 노석진, 양선률, 허관회',키움:'김리안, 김준형, 박주성, 박준형, 심휘윤, 양지율, 오혜성, 이승재, 이주형, 정동준'},
ret:{KIA:'김사윤, 오규석, 장민기',KT:'문상철, 조이현',삼성:'백정현',LG:'김민수, 송대현, 장시환',두산:'백승우, 이기석',SSG:'길지석, 김성현, 김수윤, 류효승',롯데:'김동규, 김민성, 김태혁, 최충연, 최항',NC:'박영빈, 박주찬, 정구범',한화:'김겸재, 이재원',키움:'김병휘, 오선진, 이용규'},
// 홈에서 돌아가는 소식 (다섯 개 고정)
news:['홍창기, KIA로! 4년 100억','김호령은 키움으로','박민은 LG로','네일·올러·카스트로 모두 남아요','전상현 4년 56억, 뒷문 지킨다']};
// 2027년에 KIA에서 못 보는 선수
const AWAY={김호령:'키움으로 이적',박민:'LG로 이적',고종욱:'키움으로 이적',정해영:'상무 입대',윤도현:'상무 입대'};

const stoveOn=()=>today()<=STOVE.end,tm=t=>`<b class="tmc" style="--t:${TC[t]}">${t}</b>`;
const stoveBadge=()=>{try{return localStorage.getItem('tiger-stove')!=STOVE.at}catch(e){return false}};
const stoveCard=()=>`<button class="stv ${stoveOn()&&!ui.pv?'':'sm'}" data-act="stove" aria-label="스토브리그 이적 소식"><span class="fl">${LI('i_stove')}</span><span class="tx"><b>스토브리그${stoveBadge()?'<em>새 소식</em>':''}</b><span class="tk"><span>${[...STOVE.news,STOVE.news[0]].map(x=>`<i>${x}</i>`).join('')}</span></span></span>${ic('r')}</button>`;
const SV=[['kia','KIA'],["mv","10구단"],['fx','외국인'],['bye','작별']];
function stoveBody(){return `<div id="svs">${seg('sv',SV)}</div><div id="sb">${stoveTab(ui.sv)}</div>`}
function stoveTab(k){const S=STOVE,row=(d,h,t)=>`<li><span class="dd">${d?md(d):''}</span><span>${h}${t?`<br><span class="sub">${t}</span>`:''}</span></li>`,box=(t,l,c='')=>`<div class="card ${c}"><h2>${t}</h2><ul class="li sl2">${l.join('')}</ul></div>`,
 who=n=>BAT[n]||PIT[n]?`<button class="nm" data-pl="${n}">${n}</button>`:`<b class="nm">${n}</b>`,go=(n,a,b)=>`<b class="nm">${n}</b> <span class="mvt">${tm(a)}${ic('r')}${tm(b)}</span>`,per=(o,f)=>Object.keys(S.fx).filter(t=>o[t]).map(t=>`<div class="tl2">${tm(t)}<p>${f(o[t],t)}</p></div>`).join('');
 if(k=='kia')return [['in','왔어요','kin'],['stay','남았어요',''],['out','떠났어요','kout'],['mil','군대 갔어요',''],['co','코치진','']].map(([c,t,x])=>box(t,S.kia.filter(r=>r[1]==c).map(r=>row(r[0],who(r[2]),r[3])),x)).join('');
 if(k=='mv'){const mv=S.fa.filter(r=>r[2]!=r[3]),st=S.fa.filter(r=>r[2]==r[3]);
  return box('FA로 옮긴 선수',mv.map(r=>row(r[6],go(r[0],r[2],r[3]),`${r[1]}, ${r[4]} ${r[5]}억${r[7]?`. ${r[7]}`:''}`)))+box('보상선수',S.comp.map(r=>row('',go(r[0],r[1],r[2]),r[3])))+box('트레이드',S.trade.map(r=>row(r[0],`${tm(r[1])} <b class="nm">${r[2]}</b> ↔ ${tm(r[3])} <b class="nm">${r[4]}</b>`)))+box('나온 뒤 새 팀을 찾은 선수',S.sign.map(r=>row('',go(...r))))+box('FA로 남은 선수',st.map(r=>row(r[6],`${tm(r[3])} <b class="nm">${r[0]}</b>`,`${r[1]}, ${r[4]} ${r[5]}억`)))+box('FA가 아닌 다년계약',S.multi.map(r=>row(r[3],`${tm(r[1])} <b class="nm">${r[0]}</b>`,r[2])))+box('아직 계약 전인 FA',S.wait.map(r=>row('',`${tm(r[0])} ${r[1]}`)))+box('새 감독',S.mgr.map(r=>row('',`${tm(r[0])} <b class="nm">${r[1]}</b>`)))}
 if(k=='fx')return `<div class="card"><h2>2027년 외국인 선수</h2>${per(S.fx,l=>l.map(([n,p,m,w])=>`<span class="fxp">${n}${w?'<em>새 얼굴</em>':''}<small>${p} ${m}만 달러</small></span>`).join(''))}</div><p class="sub" style="margin-top:10px">아시아는 아시아쿼터 선수예요. 두산과 NC는 아직 자리가 남았어요.</p>`;
 return `<div class="card"><h2>팀을 나온 선수</h2>${per(S.rel,(l,t)=>l.split(', ').map(n=>{const s=S.sign.find(r=>r[0]==n&&r[1]==t);return s?`${n} → ${s[2]}`:n}).join(', '))}</div><div class="card"><h2>은퇴</h2>${per(S.ret,l=>l)}</div>`}
const stoveAt=()=>`<p class="sub" style="margin-top:12px">${kd(STOVE.at,0)}까지 확인한 기록이에요. 계약 금액은 옵션을 더한 최대 금액이에요.</p>`;
function stoveSheet(){try{localStorage.setItem('tiger-stove',STOVE.at)}catch(e){}dirty=true;const D=Math.round((dt(STOVE.open)-dt(today()))/864e5);
 open(`<div class="svh"><span class="dl">${doll({...wear({k:'off'})},{face:'joy'})}</span><span class="fl">${LI('i_stove')}</span><div><h2>스토브리그</h2><p>${D>0?`개막까지 ${D}일`:'2026-27 겨울'}</p></div></div>${stoveRe()}${stoveBody()}${stoveAt()}`)}
// 새로고침: 앱이 직접 구글 뉴스를 검색해 기사 제목을 보여주고, 사이트에 올라온 정리된 기록도 다시 받아온다.
// 브라우저는 뉴스 사이트를 바로 못 읽어서 RSS를 JSON으로 바꿔주는 rss2json.com을 거친다. 보내는 것은 검색어뿐이다.
const NQ=['KIA 타이거즈 (이적 OR 트레이드 OR 영입 OR 방출 OR 재계약 OR FA) when:14d','프로야구 (FA 계약 OR 트레이드 OR 보상선수) when:7d'];
let SN=null;
async function stoveNews(){const get=async q=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);try{const r=await fetch('https://api.rss2json.com/v1/api.json?rss_url='+encodeURIComponent('https://news.google.com/rss/search?q='+encodeURIComponent(q)+'&hl=ko&gl=KR&ceid=KR:ko'),{signal:c.signal}),j=await r.json();if(j.status!='ok')throw 0;return j.items||[]}finally{clearTimeout(t)}};
 const R=await Promise.allSettled(NQ.map(get));if(R.every(r=>r.status!='fulfilled'))throw 0;const seen=[],o=[];
 for(const[i,r]of R.entries())for(const x of r.value||[]){const m=String(x.title||'').match(/^(.*?)(?:\s+-\s+([^-]+))?$/s),t=(m?.[1]||'').trim(),at=new Date(String(x.pubDate).replace(' ','T')+'Z');if(!t||isNaN(at)||!/^https:\/\/news\.google\.com\//.test(x.link||''))continue;if(!/FA|이적|트레이드|영입|방출|계약|보상선수|입단|은퇴|합류|잔류|결별/.test(t)||/축구|배구|농구|K리그|WKBL|KBL|V리그/.test(t))continue;
  const w=new Set(t.replace(/[^가-힣A-Za-z0-9 ]/g,' ').split(/\s+/).filter(v=>v.length>1));if(seen.some(s=>[...w].filter(v=>s.has(v)).length>=Math.max(3,Math.min(w.size,s.size)*.6)))continue;seen.push(w);o.push({t,s:(m?.[2]||'').trim(),l:x.link,at,k:/KIA|기아|타이거즈/.test(t)})}
 o.sort((a,b)=>b.at-a.at);return{at:Date.now(),l:[...o.filter(x=>x.k).slice(0,7),...o.filter(x=>!x.k).slice(0,5)]}}
const stoveNewsH=()=>{if(!SN)return'';const d=new Date(SN.at),hm=`${d.getHours()}:${String(d.getMinutes()).padStart(2,'0')}`;return `<div class="card in nws"><h2>방금 찾은 기사</h2>${[['KIA',1],['다른 팀',0]].map(([h,k])=>{const L=SN.l.filter(x=>x.k==k);return L.length?`<h3 class="lb">${h}</h3>`+L.map(x=>`<a href="${esc(x.l)}" target="_blank" rel="noopener noreferrer"><span class="dd">${md(ymd(x.at))}</span><span>${ymd(x.at)>STOVE.at?'<em>새 소식</em> ':''}${esc(x.t)}<small>${esc(x.s)}</small></span></a>`).join(''):''}).join('')||'<p class="sub">요즘 이적 기사가 없어요.</p>'}<p class="sub" style="margin-top:10px">${hm}에 구글 뉴스에서 찾은 기사 제목이에요. 소문이나 예상 기사도 섞일 수 있어요.</p>${SN.l.some(x=>ymd(x.at)>STOVE.at)?'<button class="btn" data-act="svask" style="width:100%;margin-top:10px">아래 기록에도 정리해 달라고 하기</button>':''}</div>`};
const stoveRe=(m='')=>`<div class="svr"><button class="chip" data-act="svre"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12a7 7 0 1 1-2.200-5.100L19 9M19 4.500V9h-4.500"/></svg>새로고침</button><span class="sub">기록은 ${kd(STOVE.at,0)}까지 정리</span>${m}${stoveNewsH()}</div>`;
async function stoveRefresh(b){const w=b.closest('.svr');b.disabled=true;b.classList.add('ld');b.lastChild.textContent='찾는 중…';const t0=Date.now();
 const data=(async()=>{const r=await fetch('stove.js?t='+t0,{cache:'no-store'});if(!r.ok)throw 0;return new Function(await r.text()+';return{S:STOVE,A:AWAY}')()})().catch(()=>null),news=stoveNews().catch(()=>null),[n,v]=await Promise.all([data,news,new Promise(r=>setTimeout(r,600))]);
 if(v)SN=v;const up=n&&n.S.at>STOVE.at;if(up){for(const k in AWAY)delete AWAY[k];Object.assign(AWAY,n.A);Object.assign(STOVE,n.S)}
 if(!w.isConnected)return;const m=v?'':`<p class="sub" style="flex-basis:100%">${n?'지금은 뉴스를 찾지 못했어요. 잠시 뒤에 다시 눌러주세요.':'인터넷 연결을 확인하고 다시 눌러주세요.'}</p>`;
 if(up){stoveSheet();toast(`${kd(STOVE.at,0)}까지 정리된 기록을 받았어요`)}else w.outerHTML=stoveRe(m)}
const SVQ='타이거즈 일기 앱의 KIA 이적 기록을 지금 업데이트해줘. 예약 작업 "타이거즈 이적 소식 업데이트"를 지금 한 번 실행하거나, 같은 방법으로 GTTMTrader/Tigers_Diary 저장소의 stove.js를 최신 소식으로 고쳐서 올려줘.';
function stoveAsk(){try{navigator.clipboard?.writeText(SVQ).catch(()=>{})}catch(e){}toast('요청 문장을 복사했어요. Claude에서 보내주세요');window.open('https://claude.ai/new?q='+encodeURIComponent(SVQ),'_blank','noopener')}

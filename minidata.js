// 미니 야구 상대 팀. 2026 시즌 기록(mykbostats.com)이고, 확인된 이적(구자욱·박동원·김호령)은 2027년 팀으로 옮겼다.
// 타자: 이름 타석 타율 출루율 장타율 홈런 [빠름 f]  ·  투수: 이름 손 평균자책 WHIP 이닝 삼진 볼넷 (마지막이 마무리)
const MT={
두산:{b:'박찬호 R .283 .349 .367 5 f|김민석 L .310 .391 .404 5|안재석 L .278 .324 .438 11|양의지 R .249 .354 .443 23|강승호 R .272 .348 .420 9|박동원 R .225 .337 .390 14|박지훈 R .270 .349 .351 2|조수행 L .323 .399 .392 0 f|정수빈 L .253 .334 .347 7 f',p:'곽빈 R 2.24 1.04 161 197 39|최민석 R 3.20 1.35 146⅓ 129 54|김택연 R 2.54 1.18 56⅔ 73 30'},
롯데:{b:'황성빈 L .289 .340 .362 0 f|고승민 L .288 .344 .470 16|레이예스 L .363 .410 .527 18|한동희 R .306 .371 .544 25|나승엽 L .287 .368 .418 8|전민재 R .278 .328 .379 9|손성빈 R .267 .330 .405 8|윤동희 R .231 .318 .333 5|노진혁 L .213 .289 .345 5',p:'로드리게스 R 4.28 1.33 159⅔ 186 56|박세웅 R 4.64 1.51 147⅓ 127 53|김원중 R 4.91 1.40 58⅔ 46 24'},
삼성:{b:'김지찬 L .315 .397 .359 0 f|김성윤 L .300 .375 .399 6 f|디아즈 L .305 .384 .510 26|최형우 L .301 .387 .462 18|박승규 R .265 .381 .461 13|강민호 R .267 .352 .446 13|이재현 R .222 .337 .456 17|전병우 R .238 .355 .409 12|류지혁 L .280 .366 .381 5',p:'후라도 R 3.54 1.25 150 98 31|원태인 R 4.52 1.39 145⅓ 117 34|김재윤 R 3.22 1.07 64⅓ 65 25'},
한화:{b:'최인호 L .325 .394 .435 5|문현빈 L .297 .375 .457 15|강백호 L .285 .353 .530 34|노시환 R .283 .360 .505 29|허인서 R .283 .349 .472 20|김태연 R .269 .348 .426 13|이원석 R .269 .335 .342 1 f|심우준 R .264 .334 .345 7 f|이도윤 L .263 .307 .342 2',p:'류현진 L 3.88 1.16 134⅔ 115 20|왕옌청 L 3.97 1.52 133⅔ 100 58|조동욱 L 4.31 1.56 56⅓ 57 22'},
LG:{b:'신민재 L .251 .330 .276 0 f|문성주 L .284 .353 .340 1|오스틴 R .331 .427 .635 41|문정빈 R .277 .352 .541 19|문보경 L .258 .363 .381 10|송찬의 R .274 .360 .489 16|오지환 L .242 .322 .395 14|박해민 L .288 .368 .367 5 f|구본혁 R .278 .345 .320 0',p:'톨허스트 R 4.24 1.26 163⅓ 126 36|임찬규 R 4.46 1.34 169⅔ 102 41|장현식 R 4.02 1.45 53⅔ 39 17'},
NC:{b:'박민우 L .320 .405 .434 7 f|김주원 L .280 .361 .427 18 f|박건우 R .301 .375 .488 20|김휘집 R .279 .371 .485 14|천재환 R .300 .356 .451 8|이우성 R .294 .337 .395 7|김형준 R .251 .328 .440 17|손아섭 L .236 .301 .280 1|최정원 L .262 .337 .285 0 f',p:'구창모 L 4.03 1.33 163 133 48|토다 R 5.03 1.52 145 107 52|이준혁 R 2.78 1.23 35⅔ 34 22'},
KT:{b:'최원준 L .356 .434 .485 9 f|김현수 L .286 .357 .420 14|안현민 R .298 .441 .506 14|힐리어드 L .304 .374 .593 44|허경민 R .330 .397 .420 4|장성우 R .203 .353 .424 12|류현인 L .338 .390 .427 1|김상수 R .282 .378 .326 1|권동진 L .268 .346 .399 3',p:'고영표 R 3.28 1.08 172⅔ 183 22|소형준 R 3.15 1.20 131⅓ 106 24|박영현 R 2.48 1.23 61⅔ 65 26'},
SSG:{b:'박성한 L .330 .429 .425 5|최지훈 L .250 .313 .403 13 f|구자욱 L .371 .458 .581 15|김재환 L .217 .334 .404 24|고명준 R .272 .323 .488 12|전의산 L .248 .319 .430 13|오태곤 R .252 .309 .402 9|조형우 R .268 .324 .404 8|정준재 L .274 .351 .340 1 f',p:'아빌라 R 1.44 1.00 93⅔ 93 27|김민준 R 3.56 1.18 91 76 38|조병현 R 2.33 1.11 54 69 28'},
키움:{b:'서건창 L .308 .395 .391 3|안치홍 R .259 .344 .363 9|데이비슨 R .297 .369 .539 28|김호령 R .267 .312 .400 13 f|김웅빈 L .253 .348 .391 9|김건희 R .268 .323 .392 8|박찬혁 R .237 .330 .382 12|추재현 L .283 .360 .375 4|권혁빈 R .226 .280 .264 0',p:'안우진 R 3.54 1.28 112 132 39|알칸타라 R 3.87 1.11 155⅔ 137 19|조영건 R 4.50 1.31 42 31 11'}
};
// KIA 왼손 타자·왼손 투수, 기본 타순, 청백전 편 가르기
const KL='홍창기 카스트로 나성범 한준수 하주석 박재현 박정우 이호연 오선우 김규성 정현창'.split(' '),KPL='양현종 이의리 곽도규 김범수'.split(' ');
const K9='홍창기 김선빈 김도영 카스트로 나성범 박재현 한준수 하주석 박정우'.split(' ');
const KR='홍창기 김도영 나성범 한준수 하주석 이호연 김규성 정현창'.split(' '),KW='김선빈 박재현 카스트로 오선우 박정우 김태군 김민규 주효상'.split(' ');

/* ── 타구 계산 (화면과 따로) ── */
const MP=(()=>{
 const N=()=>{let a=0;for(let i=0;i<6;i++)a+=Math.random();return(a-3)/.707},cl=(v,a,b)=>Math.max(a,Math.min(b,v)),hyp=Math.hypot;
 const ob=(o)=>({con:sc(o.avg,.22,.34),pow:sc(o.slg-o.avg,.05,.33),eye:sc(o.obp-o.avg,.03,.14)});
 const kh=n=>{const b=BAT[n],s=b.sb==null?45:cl(30+(b.sb+(b.b3||0)*3)*3,30,95);return{n,h:KL.includes(n)?'L':'R',no:b.no,avg:b.avg,spd:s,t:'KIA',...ob(b)}},kp=n=>{const p=PIT[n],v=pv5(p);return{n,h:KPL.includes(n)?'L':'R',no:p.no,era:p.era,stf:v[0],ctl:v[1],t:'KIA'}};
 const th=t=>MT[t].b.split('|').map(x=>{const[n,h,a,o,s,hr,f]=x.split(' '),b={avg:+a,obp:+o,slg:+s};return{n,h,avg:b.avg,spd:f?85:+hr>=20?32:48,t,...ob(b)}}),tp=t=>MT[t].p.split('|').map(x=>{const[n,h,era,whip,ip,so,bb]=x.split(' '),v=pv5({era:+era,whip:+whip,ip,so:+so,bb:+bb});return{n,h,era:+era,stf:v[0],ctl:v[1],t}});
 const kiaB=()=>Object.keys(BAT).filter(n=>!AWAY[n]&&BAT[n].slg!=null),kiaP=()=>Object.keys(PIT).filter(n=>!AWAY[n]&&pv5(PIT[n]));
 // 타이밍 오차 e(ms, 음수면 빠름), 조준 오차 d(1이면 배트 끝), dy(위 +) → 헛스윙/파울/타구
 const win=(b,k)=>{const m=(.86+b.con/260)*k;return{P:30*m,G:66*m,F:112*m}};
 function contact(b,e,d,dy,k,fair){const w=win(b,k),a=Math.abs(e);if(a>w.F||d>1.5)return{r:'miss'};
  const q=cl(1-.62*Math.pow(a/w.F,1.35)-.42*Math.pow(Math.min(1,d/1.5),1.6),0,1),weak=a>w.G||d>1.05;
  if(weak&&!fair&&Math.random()<.62)return{r:'foul'};
  const ev=(21+(20+b.pow*.085)*Math.pow(q,.85))+(q>.9?2.6:0)+N()*1.6;let la=15+dy*20+N()*(q>.88?6.5:11);const th=(b.h=='R'?1:-1)*(e/w.F)*56+N()*9;
  if(Math.abs(th)>45)return{r:'foul',th,ev,la};return{r:'hit',q,ev,la:cl(la,-14,68),th}}
 const FR=th=>99+23*Math.cos(2*th*Math.PI/180);
 // 수비 위치 [이름, x, y, 속도]
 const FD=[['투수',0,17,4.5],['포수',0,-1.5,5],['1루수',20,29,6.6],['2루수',10.5,39,7.4],['유격수',-10.5,39,7.6],['3루수',-20,29,6.8],['좌익수',-36,80,6.5],['중견수',0,92,6.9],['우익수',36,80,6.5]],BS=[[0,0],[19.4,19.4],[0,38.8],[-19.4,19.4],[0,0]];
 function path(ev,la,th){const a=la*Math.PI/180,R=FR(th),o=[];let d=0,h=1,vx=ev*Math.cos(a),vy=ev*Math.sin(a),t=0,land=null,hr=false,wall=false;const D=.02;
  if(la<8){vx=ev*(.86+la*.004);land=0;let n=0;while(t<9&&vx>.4){o.push([t,d,.12+Math.abs(Math.sin(t*9))*Math.max(0,.9-t*.7)]);d+=vx*D;vx-=(3.4+vx*.13)*D;if(d>=R-1){d=R-1;vx=0;wall=true}t+=D;n++}o.push([t,d,.1]);return{o,land:0,hr,wall,d}}
  while(t<12){o.push([t,d,h]);if(land==null){const v=hyp(vx,vy);vx-=.0040*v*vx*D;vy-=(9.8+.0040*v*vy)*D;d+=vx*D;h+=vy*D;if(d>=R&&!hr&&!wall){if(h>3){hr=true}else{wall=true;d=R-.8;vx=-3;vy=Math.min(vy,0)}}if(h<=0){h=0;land=t;if(hr)break;vx*=wall?1:.6}}
   else{d+=vx*D;vx-=Math.sign(vx)*(1.9+Math.abs(vx)*.1)*D;if(Math.abs(vx)<.15)break;if(d>=R-1){d=R-1;vx=0}h=Math.max(0,Math.abs(Math.sin((t-land)*7))*(.9-(t-land)*.8))}t+=D}
  return{o,land,hr,wall,d,ld:o.find(p=>p[0]>=land)?.[1]}}
 const at=(P,t)=>{const i=Math.min(P.o.length-1,Math.max(0,Math.round(t/.02)));return P.o[i]};
 const side=th=>th<-30?'왼쪽 선상':th<-12?'좌중간':th<12?'가운데':th<30?'우중간':'오른쪽 선상';
 function play(hit,b,bases,outs){const P=path(hit.ev,hit.la,hit.th),r=hit.th*Math.PI/180,pos=t=>{const p=at(P,t);return[Math.sin(r)*p[1],Math.cos(r)*p[1],p[2]]},on=bases.map(Boolean),R={P,pos,th:hit.th,ev:hit.ev,runs:0,outs:0,mv:[],hit:0};
  const tb=4.5-b.spd*.0075,adv=(i,to,t0,t1,out)=>{R.mv.push({i,to,t0,t1,out});};
  const done=(nb)=>{R.after=nb;return R};
  if(P.hr){R.k='hr';R.hit=4;R.dist=Math.round(P.o.at(-1)[1]);R.runs=1+on.filter(Boolean).length;R.end=Math.min(P.o.at(-1)[0],5.2);for(let i=0;i<3;i++)if(on[i])adv(i+1,4,.5,.5+(3-i)*2.2);adv(0,4,.4,9);R.txt='홈런!';return done([null,null,null])}
  let f=-1,tc=0,caught=false;
  if(hit.la>=8){let best=9;FD.forEach((F,i)=>{if(i<6&&P.ld>14)for(const p of P.o){if(p[0]>=P.land||p[0]<.15)break;if(p[2]>2.7)continue;const q=pos(p[0]),D=hyp(q[0]-F[1],q[1]-F[2]);if(D<=1.3+Math.min(2.2,Math.max(0,p[0]-.22)*5)){if(p[0]<best){best=p[0];f=i;tc=p[0]}break}}});
   if(f<0){const L=pos(P.land);let bd=1e9;FD.forEach((F,i)=>{const D=hyp(L[0]-F[1],L[1]-F[2]),need=(D-1.2)/F[3]+.5;if(need<=P.land&&D<bd){bd=D;f=i;tc=P.land-.03}})}caught=f>=0}
  if(caught){R.k='air';R.f=f;R.tc=tc;R.at=pos(tc);R.outs=1;R.end=tc+.8;const deep=hyp(R.at[0],R.at[1]);adv(0,1,.3,tb,Math.min(tc,tb-.2));const nb=[...bases];R.txt=(f>5?FD[f][0]+' 뜬공':hit.la<20?FD[f][0]+' 직선타':FD[f][0]+' 뜬공')+' 아웃';
   if(on[2]&&outs<2&&deep>72&&f>5){R.runs=1;nb[2]=null;adv(3,4,tc,tc+3.2);R.end=tc+2.4;R.txt='희생플라이!'}return done(nb)}
  const st=hit.la<8?.25:P.land;f=-1;for(let t=st;t<11&&f<0;t+=.04){const q=pos(t);if(q[2]>2.2)continue;let bd=1e9;FD.forEach((F,i)=>{const D=hyp(q[0]-F[1],q[1]-F[2]),re=i==0?.4:i<6?.26:.75;if(D-(i==0?.7:1)<=F[3]*Math.max(0,t-re)&&D<bd){bd=D;f=i;tc=t}})}
  if(f<0){f=7;tc=8}const q=pos(tc),first=tc+.78+hyp(q[0]-19.4,q[1]-19.4)/33;R.f=f;R.tc=tc;R.at=q;
  if(f<6&&first<tb){R.k='gr';R.throw=[1,tc+.45,first];R.end=first+.5;R.outs=1;R.txt=`${FD[f][0]} 땅볼 아웃`;adv(0,1,.2,tb,first);const nb=[...bases];
   if(outs+1>=3)return done([null,null,null]);
   if(on[0]&&tc<1.55&&Math.random()<.62){R.outs=2;R.dp=1;R.txt='병살타…';adv(1,2,.1,3.4,first-.7);nb[0]=null;if(outs+2>=3)return done([null,null,null]);if(on[2]){R.runs=1;nb[2]=null;adv(3,4,.2,3.6)}if(on[1]){nb[2]=nb[1];nb[1]=null;adv(2,3,.2,3.4)}return done(nb)}
   const push=on[0];if(on[2]&&(push&&on[1]||Math.random()<.5)){R.runs=1;nb[2]=null;adv(3,4,.2,3.6)}if(nb[1]&&!nb[2]&&(push||hit.th>0)){nb[2]=nb[1];nb[1]=null;adv(2,3,.2,3.4)}if(push&&!nb[1]){nb[1]=nb[0];nb[0]=null;adv(1,2,.1,3.4)}return done(nb)}
  // 안타: 몇 루까지 갈 수 있나
  const sp=3.6-b.spd*.0055;let k=1;for(let j=2;j<4;j++){const B=BS[j],th2=tc+1.15+hyp(q[0]-B[0],q[1]-B[1])/29;if(tb+(j-1)*sp<th2)k=j}R.k='hit';R.hit=k;R.end=Math.max(tc+1.1,Math.min(tb+(k-1)*sp,7.2));R.throw=[Math.min(3,k+1),tc+.5,tc+.95+hyp(q[0]-BS[Math.min(3,k+1)][0],q[1]-BS[Math.min(3,k+1)][1])/31];
  R.txt=(f<6?'내야 안타!':side(hit.th)+' '+['','안타!','2루타!','3루타!'][k]);const nb=[null,null,null];adv(0,k,.2,tb+(k-1)*sp);nb[k-1]=b;
  for(let i=2;i>=0;i--)if(on[i]){let to=i+1+k;if(f>5&&k<3&&Math.random()<(i==1&&k==1?.68:i==0&&k==2?.5:i==0&&k==1?.28:0))to++;while(to<4&&nb[to-1])to++;if(to>=4){R.runs++;to=4}else nb[to-1]=bases[i];adv(i+1,to,.15,.15+(to-i-1)*3.3)}return done(nb)}
 // 상대 타자(또는 자동 수비)의 한 공: 결과만
 function ai(b,p,x,y,ty,acc,k){const iz=Math.abs(x)<.27&&y>.47&&y<1.13,far=Math.max(0,Math.abs(x)-.27,.47-y,y-1.13),sw=iz?.7:cl(.46-b.eye*.0032-far*1.5+(ty!='직구'?.07:0),.02,.46);if(Math.random()>sw)return{r:iz?'look':'ball'};
  const s=(56+p.stf*.24+(ty=='직구'?0:10)-b.con*.17)*(k||1)*(.78+acc*.34),e=N()*s,dy=N()*.5+(ty=='커브'||ty=='체인지업'?.18:0),d=Math.abs(dy)*.9+Math.abs(N())*.3+far*3;return contact(b,e,d,dy,.74)}
 return{N,cl,hyp,kh,kp,th,tp,kiaB,kiaP,win,contact,play,ai,FD,BS,FR}})();

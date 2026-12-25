// 저장소. 모든 기록은 이 기기에 바로 저장하고, 연결된 곳(Firebase 또는 미리보기용 저장소)에도 올린다.
// diary/ans: 날짜별 기록, mem: 내 상태(답한 날·돌보기·찌르기), pet: 둘이 같이 쓰는 줄공이 정보
const Store=(()=>{
 const J=v=>JSON.parse(JSON.stringify(v)),rd=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
 const cfg=rd('tiger-cfg')||{};let uid='me',D,remote=null,on=()=>{},status='local',mode='solo',mateId=null;
 const load=()=>{D=Object.assign({diary:{},ans:{},mem:{},pet:{},mDiary:{},mAns:{},mMem:{}},rd('tiger-v2-'+uid)||{});if(uid=='me'){const o=rd('tiger-diary-v1');if(o?.m){for(const d in o.m)if(!D.diary[d])D.diary[d]=o.m[d];if(o.cfg?.noEx)cfg.noEx=1;try{localStorage.removeItem('tiger-diary-v1')}catch(e){}keep();wr('tiger-cfg',cfg)}}};
 const keep=()=>wr('tiger-v2-'+uid,D);load();
 // 같은 사람이 두 기기를 쓸 때도 돌본 횟수가 사라지지 않게 합친다
 function mergeMem(a,b){if(!a?.at)return J(b||{});if(!b?.at)return J(a);const n=J(a.at>=b.at?a:b),o=a.at>=b.at?b:a;n.marks={...o.marks,...n.marks};n.lf=Math.max(a.lf||0,b.lf||0);n.care=n.care||{};if(o.mg){n.mg={...n.mg};for(const k in o.mg)n.mg[k]=Math.max(n.mg[k]||0,o.mg[k])}
  for(const d in o.care||{}){const x=n.care[d]=n.care[d]||{},y=o.care[d];for(const k in y)if(k=='t'){x.t=x.t||{};for(const q in y.t)x.t[q]=Math.max(x.t[q]||0,y.t[q])}else x[k]=Math.max(x[k]||0,y[k])}
  const s={};[...(o.pokes||[]),...(n.pokes||[])].forEach(p=>s[p.at]=p);n.pokes=Object.values(s).sort((x,y)=>x.at-y.at).slice(-20);return n}
 const busy={},again={};async function push(c,id,v){if(!remote)return;const k=c+id;if(busy[k]){again[k]=()=>push(c,id,v());return}busy[k]=1;try{await remote.put(c,id,J(typeof v=='function'?v():v));status='synced'}catch(e){status='error';console.warn('save',e?.code||e)}busy[k]=0;on('status');if(again[k]){const f=again[k];again[k]=0;f()}}
 const pd=d=>push('diary',d,()=>D.diary[d]),pa=d=>push('ans',d,()=>D.ans[d]),pm=()=>push('kv','mem',()=>D.mem),pp=()=>push('kv','pet',()=>D.pet);
 const newer=(a,b)=>(a?.at||0)>(b?.at||0);
 // 연결된 저장소에서 온 값 반영. full: 서버 전체 목록을 받은 것이 확실할 때만 빠진 것을 올린다
 function take(kind,docs,full){let ch=0;const mine={diary:'diary',ans:'ans'}[kind];
  if(mine){for(const d in docs)if(newer(docs[d],D[mine][d])){D[mine][d]=J(docs[d]);ch=1}if(full)for(const d in D[mine])if(newer(D[mine][d],docs[d]))mine=='diary'?pd(d):pa(d)}
  else if(kind=='mem'){const m=mergeMem(D.mem,docs),s=JSON.stringify(m);ch=s!=JSON.stringify(D.mem);D.mem=m;if(full&&m.at&&s!=JSON.stringify(mergeMem(docs,docs)))pm()}
  else if(kind=='pet'){if(newer(docs,D.pet)){D.pet=J(docs);ch=1}else if(full&&newer(D.pet,docs))pp()}
  else{ch=JSON.stringify(D[kind])!=JSON.stringify(docs);D[kind]=kind=='mAns'?{...D.mAns,...J(docs)}:J(docs)}
  if(ch){keep();on('data')}}
 async function initClaude(){let db=null;try{db=await claude.use('db')}catch(e){}if(!db)return;const got={};
  remote={put:(c,id,v)=>db.doc(c+'/'+id).set(v)};
  for(const c of['diary','ans','kv'])db.collection(c).onSnapshot(s=>{const o={};s.docs.forEach(x=>o[x.id]=x.data());const full=!s.metadata?.fromCache&&!got[c];if(full)got[c]=1;if(status=='local')status='synced';
   if(c=='kv'){take('mem',o.mem||{},full);take('pet',o.pet||{},full)}else take(c,o,full);on('status')},()=>{status='error';on('status')})}
 const real=o=>v=>o[v]&&!o[v].del?o[v]:null,clean=o=>Object.fromEntries(Object.entries(o).filter(([,v])=>v&&!v.del));
 function touch(fn){D.mem=J(D.mem);fn(D.mem);D.mem.at=Date.now();keep();pm()}
 const exOk=()=>mode=='solo'&&!cfg.noEx;
 return{cfg,init(cb){on=cb;if(self.claude?.use)initClaude()},
  get status(){return status},get mode(){return mode},get uid(){return uid},
  setUser(u,r){uid=u||'me';mode=u?'duo':'solo';load();remote=r;status=u?'synced':'local'},take,setErr(){status='error';on('status')},
  setCfg(k,v){cfg[k]=v;wr('tiger-cfg',cfg)},
  get:d=>real(D.diary)(d)||(exOk()&&!D.diary[d]&&EXAMPLE[d]?{...EXAMPLE[d],ex:1}:null),
  all(){const o={};if(exOk())for(const d in EXAMPLE)if(!D.diary[d])o[d]={...EXAMPLE[d],ex:1};return Object.assign(o,clean(D.diary))},
  mine:()=>clean(D.diary),mateAll:()=>clean(D.mDiary),mateDiary:d=>real(D.mDiary)(d),
  set(d,v){const x={...v,at:Date.now(),date:d};delete x.ex;D.diary[d]=x;const ok=keep();pd(d);return ok},
  del(d){D.diary[d]={del:1,date:d,at:Date.now()};keep();pd(d)},
  ans:d=>D.ans[d]||null,anss:()=>D.ans,setAns(d,v){D.ans[d]={...v,date:d,at:Date.now()};keep();pa(d);touch(m=>{(m.marks=m.marks||{})[d]=m.marks[d]||Date.now()})},
  mateAns:d=>D.mAns[d]||null,mateMarked:d=>!!D.mMem.marks?.[d],
  mem:()=>D.mem,mateMem:()=>D.mMem,touch,care:d=>D.mem.care?.[d]||{},
  pet:()=>D.pet,setPet(v){D.pet={...D.pet,...v,at:Date.now()};keep();pp()},
  dump:()=>({app:'tiger-diary',version:2,exportedAt:new Date().toISOString(),name:D.mem.name||'',diary:clean(D.diary),ans:D.ans,mem:D.mem,pet:D.pet,mate:{diary:clean(D.mDiary),ans:D.mAns}}),
  restore(b){if(b?.app!=='tiger-diary'||typeof b.diary!='object'||!b.diary)return -1;let n=0;const okD=d=>/^\d{4}-\d\d-\d\d$/.test(d);
   for(const[c,src,f]of[['diary',b.diary,pd],['ans',b.ans||{},pa]])for(const[d,v]of Object.entries(src)){if(!okD(d)||!v||typeof v!='object')continue;if(!D[c][d]||D[c][d].del||newer(v,D[c][d])){D[c][d]={...v,date:d,at:D[c][d]?.del?Date.now():v.at||Date.now()};f(d);n++}}
   if(b.mem?.at){D.mem=mergeMem(D.mem,b.mem);pm()}if(b.pet?.at&&newer(b.pet,D.pet)){D.pet=b.pet;pp()}keep();return n}
 }})();

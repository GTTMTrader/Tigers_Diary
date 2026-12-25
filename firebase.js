// 둘이 쓰는 모드: Firebase 로그인 + 실시간 공유. GitHub Pages에서만 불러온다.
import{initializeApp}from'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import{getAuth,onAuthStateChanged,signInWithEmailAndPassword,signOut}from'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import{initializeFirestore,persistentLocalCache,persistentMultipleTabManager,memoryLocalCache,doc,collection,onSnapshot,setDoc,getDoc,query,where}from'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
export function start(cfg,ui){
 const app=initializeApp(cfg),auth=getAuth(app);let db;
 try{db=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentMultipleTabManager()})})}catch(e){db=initializeFirestore(app,{localCache:memoryLocalCache()})}
 const R=(...p)=>doc(db,'tiger','main',...p),C=n=>collection(db,'tiger','main',n);let off=[],me='',mate='',watch={},marks={mine:{},mate:{}};
 const stop=()=>{off.forEach(f=>f());Object.values(watch).forEach(f=>f());off=[];watch={};mate=''},err=e=>{console.warn(e);Store.setErr();ui.error?.(e)};
 // 상대 답은 내가 답한 날만 읽을 수 있다 (보안 규칙에서도 막는다)
 function answers(){if(!mate)return;const ds=Object.keys(marks.mate).filter(d=>marks.mine[d]&&!watch[d]).sort().reverse();
  ds.forEach((d,i)=>{const ref=R('answers',mate+'_'+d);if(i<3)watch[d]=onSnapshot(ref,s=>s.exists()&&Store.take('mAns',{[d]:s.data()}),()=>{watch[d]?.();delete watch[d]});
   else{watch[d]=()=>{};if(!Store.mateAns(d))getDoc(ref).then(s=>s.exists()&&Store.take('mAns',{[d]:s.data()}),()=>{delete watch[d]})}})}
 onAuthStateChanged(auth,u=>{stop();if(!u){Store.setUser(null,null);ui.login();return}
  me=u.uid;Store.setUser(me,{put:(c,id,v)=>c=='diary'?setDoc(R('diary',me+'_'+id),{...v,uid:me}):c=='ans'?setDoc(R('answers',me+'_'+id),{...v,uid:me}).then(()=>{marks.mine[id]=1;answers()}):id=='mem'?setDoc(R('members',me),v):setDoc(R('shared','pet'),v)});ui.ready(u);
  let first={};const full=(k,s)=>!s.metadata.fromCache&&!first[k]&&(first[k]=1)==1;
  off.push(onSnapshot(C('members'),{includeMetadataChanges:true},s=>{let mine={};s.forEach(x=>{if(x.id==me)mine=x.data();else{mate=x.id;marks.mate=x.data().marks||{};Store.take('mMem',x.data())}});Store.take('mem',mine,full('mem',s));Object.assign(marks.mine,mine.marks);
    if(!Store.mem().name&&!s.metadata.fromCache)getDoc(doc(db,'rooms','main','members',me)).then(x=>x.data()?.name||u.email.split('@')[0],()=>u.email.split('@')[0]).then(n=>Store.mem().name||Store.touch(m=>{m.name=n}));answers()},err),
   onSnapshot(C('diary'),{includeMetadataChanges:true},s=>{const a={},b={};s.forEach(x=>{const v=x.data();(v.uid==me?a:b)[v.date]=v});Store.take('diary',a,full('diary',s));Store.take('mDiary',b)},err),
   onSnapshot(query(C('answers'),where('uid','==',me)),{includeMetadataChanges:true},s=>{const a={};s.forEach(x=>{const v=x.data();a[v.date]=v;if(!x.metadata.hasPendingWrites)marks.mine[v.date]=1});Store.take('ans',a,full('ans',s));answers()},err),
   onSnapshot(R('shared','pet'),{includeMetadataChanges:true},s=>Store.take('pet',s.exists()?s.data():{},full('pet',s)),err))});
 return{login:(e,p)=>signInWithEmailAndPassword(auth,e,p),logout:()=>signOut(auth)}}

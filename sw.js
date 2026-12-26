// 오프라인에서도 열리게: 앱 파일은 인터넷 먼저, 안 되면 저장본. 글꼴·라이브러리는 저장본 먼저.
const C='tiger-0.6.0';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.css','config.js','data.js','questions.js','store.js','pet.js','duo.js','train.js','stove.js','goods.js','minidata.js','mini.js','app.js','firebase.js'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tiger-')&&x!=C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET'||u.pathname.endsWith('version.json'))return;const save=x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x};
 if(u.origin==location.origin&&!u.pathname.includes('/img/'))e.respondWith(fetch(r.url,{cache:'no-cache'}).then(save).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('index.html'))));
 else if(u.origin==location.origin||['www.gstatic.com','fonts.gstatic.com','fonts.googleapis.com'].includes(u.hostname))e.respondWith(caches.match(r).then(h=>h||fetch(r).then(save)))});

// 포뮬러 그랑프리: 한 번 열면 인터넷 없이도 실행되게 파일을 저장해 둔다
const C='fgp-v1',CORE=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!='GET')return;
 // 노래는 용량이 커서 저장하지 않고 그때그때 받는다
 if(u.pathname.endsWith('.mp3'))return;
 // 게임 파일: 인터넷이 되면 새 버전을 받고, 안 되면 저장해 둔 것을 쓴다
 if(u.origin==location.origin){e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||caches.match('./index.html'))));return}
 // 글꼴과 온라인 연결 프로그램: 한 번 받으면 저장해 두고 그대로 쓴다
 if(/fonts\.(googleapis|gstatic)\.com|cdn\.jsdelivr\.net|unpkg\.com/.test(u.host))e.respondWith(caches.match(r).then(x=>x||fetch(r).then(y=>{if(y.ok||y.type=='opaque'){const z=y.clone();caches.open(C).then(c=>c.put(r,z))}return y})))});

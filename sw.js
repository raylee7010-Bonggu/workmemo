/* 업무 메모장 홈 화면판 — 앱 파일을 미리 저장해 인터넷 없이도 열리게 한다. build.py --pwa 가 판 번호(V)와 파일 목록(F)을 넣는다.
   새 판: 이 파일 내용(V)이 바뀌면 브라우저가 새 판을 받아 「대기」에 둔다 → 앱이 「새 판으로 바꾸기」를 보여 주고, 누르면 skip 신호를 보낸다.
   메모 데이터는 여기서 다루지 않는다(브라우저 저장소에 따로 있음). */
var V='v1.5.2-ecbe1f419c',CN='ezwm-'+V,F=["./index.html", "./manifest.webmanifest", "./apple-touch-icon.png", "./icon-192.png", "./icon-512.png", "./icon-512-maskable.png"];
self.addEventListener('install',function(e){e.waitUntil(caches.open(CN).then(function(c){
  return Promise.all(F.map(function(u){return fetch(new Request(u,{cache:'reload'})).then(function(r){if(!r.ok)throw new Error(u+' '+r.status);return c.put(u,r);});}));}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){
  return Promise.all(ks.filter(function(k){return k.indexOf('ezwm-')===0&&k!==CN;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('message',function(e){if(e.data&&e.data.t==='skip')self.skipWaiting();});
self.addEventListener('fetch',function(e){var r=e.request;if(r.method!=='GET')return;var u=new URL(r.url);if(u.origin!==location.origin)return;
  if(r.mode==='navigate'){e.respondWith(caches.open(CN).then(function(c){return c.match('./index.html').then(function(m){return m||fetch(r);});}));return;}
  e.respondWith(caches.open(CN).then(function(c){return c.match(r,{ignoreSearch:true}).then(function(m){return m||fetch(r);});}));});

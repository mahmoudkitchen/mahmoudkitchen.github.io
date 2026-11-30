var V='mk-v6';var F=['./','index.html','manifest.json'];
self.addEventListener('install',function(e){self.skipWaiting();e.waitUntil(caches.open(V).then(function(c){return Promise.all(F.map(function(u){return fetch(u,{cache:'no-store'}).then(function(r){return c.put(u,r)}).catch(function(){})}))}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){if(e.request.method!=='GET')return;var u=new URL(e.request.url);if(u.origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-store'}).then(function(r){if(r.ok){var c=r.clone();caches.open(V).then(function(ch){ch.put(e.request,c)})}return r}).catch(function(){return caches.match(e.request).then(function(m){return m||caches.match('index.html')})}))});

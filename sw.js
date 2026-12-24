/* уведомления школы */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification('Diplomat International School',{body:d.b||'Новое сообщение',icon:'icon-192.png',badge:'badge.png',tag:d.t||'kl',renotify:true,lang:'ru',vibrate:[120,60,120],data:{u:d.u||''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=new URL('./'+(e.notification.data&&e.notification.data.u||''),self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async L=>{const c=L.find(x=>x.url.startsWith(self.registration.scope));if(c){try{await c.focus()}catch(x){}c.postMessage({go:new URL(u).hash});return}return self.clients.openWindow(u)}))});

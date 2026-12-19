self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
self.addEventListener('push',e=>{
  let d={};try{d=e.data.json()}catch(x){d={title:'Gestionale Rino',body:e.data&&e.data.text()}}
  e.waitUntil(self.registration.showNotification(d.title||'Gestionale Rino',{body:d.body||'',tag:d.tag,icon:'icon-192.png',badge:'icon-192.png',data:{url:d.url||self.registration.scope}}));
});
self.addEventListener('notificationclick',e=>{
  e.notification.close();let url=(e.notification.data&&e.notification.data.url)||'';url=new URL(url.replace(/^\//,''),self.registration.scope).href;
  e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if('focus'in c){c.navigate(url);return c.focus()}}return clients.openWindow(url)}));
});

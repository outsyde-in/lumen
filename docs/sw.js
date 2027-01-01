// Newest version when online, saved copy when offline.
const C='lumen-1',CORE=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
const FONT='https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@400;500;700&display=swap';
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(async c=>{await c.addAll(CORE);
 // fonts are a bonus: the app still works without them
 try{const r=await fetch(FONT);if(r.ok){const t=await r.clone().text();await c.put(FONT,r);await Promise.all([...t.matchAll(/url\((https:[^)]+)\)/g)].map(m=>c.add(m[1])))}}catch{}}))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lumen-')&&n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 if(u.origin===location.origin){const key=q.mode==='navigate'?'./':q;
  e.respondWith((async()=>{const c=await caches.open(C);try{const r=await fetch(q,{cache:'no-cache',signal:AbortSignal.timeout(5000)});if(r.ok)c.put(key,r.clone());return r}catch{return await c.match(key)||Response.error()}})())}
 else if(/(^|\.)(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q.url).then(h=>h||fetch(q).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(q.url,k))}return r})))});

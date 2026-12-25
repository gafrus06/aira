
const name='aira-'+registration.scope+'-1798204702856'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(['./',...["192.png","512.png","Aira-test-001.pdf","index.html","logo.png","manifest.webmanifest","assets/browser-Cm7EWUh7.js","assets/index-BNfz4jom.js","assets/index-C-VsO4qC.css","assets/inter-cyrillic-wght-italic-Bf-QbpHw.woff2","assets/inter-cyrillic-wght-normal-2agz58b6.woff2","assets/inter-latin-wght-italic-DQ8weT7a.woff2","assets/inter-latin-wght-normal-B-_oQOMI.woff2","assets/pdf-CE_K4jFx.js","assets/pdf.worker.min-BDPki_jR.js","assets/pdf.worker.min-wgc6bjNh.mjs","assets/visit-pdf-ZCs3De-5.js"]])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('aira-'+registration.scope+'-')&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(name).then(c=>c.match(e.request,{ignoreSearch:true,ignoreVary:true})).then(r=>r||fetch(e.request)))}

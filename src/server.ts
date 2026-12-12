Bun.serve({
  port: Number(process.env.PORT || 3000),
  fetch(req) {
    const path=new URL(req.url).pathname
    if(path==='/health'||path==='/api/health')return new Response('ok')
    if(path==='/banner/728'||path==='/banner/320'){
      const desktop=path==='/banner/728'
      const config={id:1065697,template:"carousel",trackingCode:"AF5395448",width:desktop?"728":"320",height:desktop?"90":"100",tsource:""}
      return new Response('<!doctype html><html lang="ko"><meta charset="utf-8"><style>body{margin:0;overflow:hidden;font-size:0}iframe{border:0}</style><body><script src="https://ads-partners.coupang.com/g.js"></script><script>try{new PartnersCoupang.G('+JSON.stringify(config)+');}catch{parent.postMessage("picnic-unavailable",location.origin)}</script></body></html>',{headers:{
       'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"sandbox allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox; default-src 'none'; script-src 'unsafe-inline' https://ads-partners.coupang.com https://partners.coupangcdn.com/widget/g/; frame-src https://*.coupang.com; style-src 'unsafe-inline'; img-src https: data:; connect-src https://*.coupang.com; frame-ancestors 'self'",'Referrer-Policy':'origin','X-Robots-Tag':'noindex'}})
    }
    if(path!=='/'&&path!=='/index.html')return new Response('Not found',{status:404})
    if(req.method!=='GET'&&req.method!=='HEAD')return new Response(null,{status:405})
    return new Response(req.method==='HEAD'?null:body,{headers:{
    'Content-Type':'text/html; charset=utf-8',
    'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; frame-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    'Referrer-Policy':'no-referrer',
    'Cache-Control':'no-store'
    }})
  }
})
// End of Pixel Picnic

/* 사진 → 캐릭터 그림 (Cloudflare Workers AI, FLUX.2 klein 9B). 무료 할당량을 지키려고 IP당·하루 전체 횟수를 제한한다. */
const TOON_PROMPT='Redraw the child in image 0 as a cute, simple cartoon character for a kids coloring book. Head and shoulders, front view, centered. Keep the same hairstyle, hair color, skin tone, eye shape and clothing colors so the child can recognize themself. Big friendly eyes, small smile, rosy cheeks. Bold clean black outlines of even thickness, flat solid colors only, no shading, no gradients, no texture, no background (pure white).'
const FLAT_PROMPT='Redraw the character in image 0 as clean flat coloring-book art: keep exactly the same character, pose, expression and colors, but use bold clean black outlines of even thickness, flat solid colors only, no shading, no gradients, no texture, no shadow on the ground, pure white background.'
const toonLog=new Map<string,number[]>()
let toonDay='',toonTotal=0
async function toon(req:Request){
  const acc=process.env.CF_ACCOUNT_ID,tok=process.env.CF_API_TOKEN
  if(!acc||!tok)return Response.json({error:'not-configured'},{status:503})
  const day=new Date().toISOString().slice(0,10); if(day!==toonDay){toonDay=day;toonTotal=0;toonLog.clear()}
  const ip=(req.headers.get('x-forwarded-for')||'').split(',')[0].trim()||'?',used=toonLog.get(ip)||[]
  if(used.length>=5||toonTotal>=30)return Response.json({error:'limit'},{status:429})
  const len=Number(req.headers.get('content-length')||0); if(len>400000)return Response.json({error:'too-big'},{status:413})
  const img=await req.blob(); if(!img.size||img.size>400000)return Response.json({error:'bad-image'},{status:400})
  used.push(Date.now());toonLog.set(ip,used);toonTotal++
  const form=new FormData(); form.append('prompt',new URL(req.url).searchParams.get('mode')==='flat'?FLAT_PROMPT:TOON_PROMPT); form.append('input_image_0',new Blob([await img.arrayBuffer()],{type:'image/jpeg'}),'face.jpg')
  form.append('width','768'); form.append('height','768')
  const r=await fetch('https://api.cloudflare.com/client/v4/accounts/'+acc+'/ai/run/@cf/black-forest-labs/flux-2-klein-9b',{method:'POST',headers:{Authorization:'Bearer '+tok},body:form})
  const j:any=await r.json().catch(()=>null)
  const out=j&&(j.result?.image||j.image)
  if(!r.ok||!out)return Response.json({error:'ai-failed',status:r.status,detail:JSON.stringify(j?.errors||j)?.slice(0,300)},{status:502})
  return Response.json({image:out})
}
Bun.serve({
  port: Number(process.env.PORT || 3000),
  async fetch(req) {
    const path=new URL(req.url).pathname
    if(path==='/health'||path==='/api/health')return new Response('ok')
    if(path==='/api/toon'&&req.method==='POST')return toon(req)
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

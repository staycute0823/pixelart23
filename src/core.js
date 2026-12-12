/* 그림을 픽셀 도안으로 바꾸는 핵심 기능 (원래 편집기에서 그대로 가져옴) */
const cvs=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),dist=(a,b)=>2*(a[0]-b[0])**2+3*(a[1]-b[1])**2+2*(a[2]-b[2])**2
const defaults=['#432f56','#ff5978','#ff94ac','#ffe3bd','#83d683','#35a886','#ffca52','#a78af2']
const issuedKey='picnic-trial-1'
function issued(){try{let ids=JSON.parse(localStorage.getItem(issuedKey));return Array.isArray(ids)?ids:[]}catch{return []}}
function plan(list){
 const prev=issued(),ids=[...new Set(prev.concat(list.map(r=>JSON.stringify([r.w,r.h,r.a,r.pal]))))]
 if(ids.length>2){alert('무료 체험은 서로 다른 도안 2장까지 가능해요. 이미 받은 도안은 다시 출력할 수 있어요. 유료 이용권은 준비 중이에요.');return null}
 if(ids.length>prev.length&&!confirm('새 도안 '+(ids.length-prev.length)+'장을 발급할까요? 인쇄 창을 취소해도 같은 도안은 다시 받을 수 있어요.'))return null
 return ()=>{localStorage.setItem(issuedKey,JSON.stringify(ids));meter()}
}
function paint(ctx,r,x,y,d,lines=false){
 ctx.fillStyle='#fff';ctx.fillRect(x,y,r.w*d,r.h*d)
 r.a.forEach((v,i)=>{if(!v)return;ctx.fillStyle=r.pal[v-1];let l=x+i%r.w*d,t=y+Math.floor(i/r.w)*d;ctx.fillRect(Math.round(l),Math.round(t),Math.round(l+d)-Math.round(l),Math.round(t+d)-Math.round(t))})
 if(lines)mesh(ctx,x,y,d,r,'rgba(71,52,108,.16)',1)
}
function mesh(ctx,x,y,d,r,col,width){ctx.beginPath();ctx.lineWidth=width;ctx.strokeStyle=col;for(let i=0;i<=r.w;i++){ctx.moveTo(x+i*d,y);ctx.lineTo(x+i*d,y+r.h*d)}for(let i=0;i<=r.h;i++){ctx.moveTo(x,y+i*d);ctx.lineTo(x+r.w*d,y+i*d)}ctx.stroke()}
function quant(samples,k){
 let colors=samples.filter(Boolean)
 if(!colors.length)return {a:samples.map(()=>0),pal:defaults.slice(0,k)}
 function box(list){
 let lo=[255,255,255],hi=[0,0,0],avg=[0,0,0]
 for(let c of list)for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],c[j]);hi[j]=Math.max(hi[j],c[j]);avg[j]+=c[j]}
 let ranges=hi.map((v,i)=>v-lo[i]),span=Math.max(...ranges)
 return {list,axis:ranges.indexOf(span),score:span*Math.sqrt(list.length),avg:avg.map(x=>x/list.length)}
 }
 let boxes=[box(colors)]
 while(boxes.length<k){boxes.sort((a,b)=>b.score-a.score);let {axis,list,score}=boxes[0];if(score<3)break;list.sort((a,b)=>a[axis]-b[axis]);let mid=list.length>>1,lo=mid,hi=mid;while(lo&&list[lo-1][axis]==list[mid][axis])lo--;while(hi<list.length&&list[hi][axis]==list[mid][axis])hi++;let split=lo&&(! (hi<list.length)||mid-lo<=hi-mid)?lo:hi;if(!split||split==list.length)break;boxes.splice(0,1,box(list.slice(0,split)),box(list.slice(split)))}
 let pal=boxes.map(b=>b.avg)
 function nearest(c){let s=Infinity,n=0;pal.forEach((q,j)=>{let d=dist(q,c);if(d<s){s=d;n=j}});return n}
 for(let z=0;z<6;z++){let groups=pal.map(()=>[]);colors.forEach(c=>groups[nearest(c)].push(c));pal=groups.filter(g=>g.length).map(g=>box(g).avg)}
 pal.sort((a,b)=>a[0]+a[1]*2+a[2]-b[0]-b[1]*2-b[2])
 pal=pal.filter((c,i,L)=>!L.slice(0,i).some(q=>dist(c,q)<80))
 return {a:samples.map(v=>v?nearest(v)+1:0),pal:pal.map(hex)}
}
function convert(r){
 let src=r.src,[x,y,w,h]=r.crop;x*=src.width;y*=src.height;w*=src.width;h*=src.height
 let scale=r.size/Math.max(w,h)
 ;[r.w,r.h]=r.exact||[Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale))]
 let f=r.exact?9:4,c=cvs(r.w*f,r.h*f),ctx=c.getContext('2d');ctx.imageSmoothingEnabled=!r.exact;ctx.imageSmoothingQuality='high';ctx.drawImage(src,x,y,w,h,0,0,c.width,c.height)
 let data=ctx.getImageData(0,0,c.width,c.height).data,samples=[]
 for(let j=0;j<r.h;j++)for(let i=0;i<r.w;i++){
 let pixels=[],start=r.exact?1:0
 for(let v=start;v<f-start;v++)for(let u=start;u<f-start;u++){let t=((j*f+v)*c.width+i*f+u)*4;if(data[t+3]>96)pixels.push([data[t],data[t+1],data[t+2]])}
 if(pixels.length<(r.exact?20:7)){samples.push(null);continue}
 let val=[0,1,2].map(a=>{let ns=pixels.map(t=>t[a]);return r.exact?ns.sort((a,b)=>a-b)[Math.floor(ns.length*.72)]:Math.round(ns.reduce((x,y)=>x+y,0)/ns.length)})
 samples.push(r.white&&Math.min(...val)>228&&Math.max(...val)-Math.min(...val)<24?null:val)
 }
 Object.assign(r,quant(samples,r.count));r.touched=false;r.base=null
}
async function decode(url){let im=new Image();im.src=url;await im.decode();let s=Math.min(1,2048/Math.max(im.width,im.height)),c=cvs(Math.max(1,Math.round(im.width*s)),Math.max(1,Math.round(im.height*s)));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}
function getFile(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function packagePDF(images){
 const parts=[],offset=[0];let pos=0
 function write(x){if(typeof x=='string')x=new TextEncoder().encode(x);parts.push(x);pos+=x.size??x.length}
 function obj(n,s){offset[n]=pos;write(n+' 0 obj\n'+s+'\n')}
 function end(){write('endobj\n')}
 write('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');end()
 obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');end()
 images.forEach((img,i)=>{
 let n=i*3+3;obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.2756 841.8898] /Resources << /XObject << /Pic '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>');end()
 obj(n+1,'<< /Type /XObject /Subtype /Image /Width 2480 /Height 3507 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.size+' >>\nstream');write(img);write('\nendstream\n');end()
 let s='q 595.2756 0 0 841.8898 0 0 cm /Pic Do Q\n';obj(n+2,'<< /Length '+s.length+' >>\nstream');write(s+'endstream\n');end()})
 let xref=pos;write('xref\n0 '+offset.length+'\n0000000000 65535 f \n');offset.slice(1).forEach(v=>write(String(v).padStart(10,'0')+' 00000 n \n'))
 write('trailer\n<< /Size '+offset.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF\n');return new Blob(parts,{type:'application/pdf'})
}

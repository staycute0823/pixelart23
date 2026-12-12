(()=>{
const box=document.getElementById('adbox')
let active=0
window.addEventListener('message',event=>{
 if(event.source===box.firstChild?.contentWindow&&event.data==='picnic-unavailable')box.parentElement.hidden=true
})
function layout(){
 const available=box.clientWidth
 if(!available||matchMedia('print').matches)return
 const width=available>=760?728:320,height=width===728?90:100
 if(width!==active){
  active=width
  const frame=document.createElement('iframe')
  frame.title='쿠팡 파트너스 광고'
  frame.width=width;frame.height=height
  frame.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox')
  frame.src='/banner/'+width
  box.replaceChildren(frame)
 }
 const scale=Math.min(1,available/width)
 box.style.height=Math.ceil(height*scale)+'px'
 box.firstChild.style.transform='translateX('+Math.min(0,(available-width)/2)+'px) scale('+scale+')'
}
layout();new ResizeObserver(layout).observe(box)
})()

// Pixel Picnic | A4 coloring sheets
const body = "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>픽셀 소풍 · 나만의 색칠 도안</title><style>" + "\n" +
"*{box-sizing:border-box}body{margin:0;background:#f7f6fc;color:#302945;font:14px/1.5 \"Malgun Gothic\",Arial,sans-serif;letter-spacing:-.3px}button,input,select{font:inherit;color:inherit}button,label[for],select{cursor:pointer}button,select,input[type=text],input[type=number]{background:white;border:1px solid #dedce9;border-radius:10px;padding:9px 13px;font-weight:600}button:hover,label[for]:hover{filter:brightness(.96);border-color:#9684e4}button:disabled{opacity:.4;cursor:default}button{display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap}svg{width:18px;height:18px;vertical-align:middle;flex-shrink:0}.primary{background:#6846db;color:white;border-color:#6846db;box-shadow:0 3px 0 #5032b5}header{background:#fff;border-bottom:1px solid #e7e4f2}header>div,main{width:min(1280px,95%);margin:auto}header>div,.row,.line,.brand{display:flex;align-items:center;gap:9px}.line,header>div{justify-content:space-between}header>div{min-height:76px}.brand{font-weight:1000;font-size:24px;letter-spacing:-1.4px}.brand svg{width:41px;height:42px}.brand span{color:#7046db}.sub,small{font-size:12px;color:#736d87;font-weight:500}main{display:grid;grid-template-columns:302px minmax(0,1fr);gap:20px;padding:22px 0 34px}aside,article,.tray{background:#fff;border:1px solid #e5e2f0;border-radius:19px;box-shadow:0 3px 10px #44377906}aside{padding:19px;align-self:start}h3{font-size:15px;margin:0;font-weight:800}.upload{display:flex;flex-direction:column;align-items:center;justify-content:center;border:1.6px dashed #ac98f4;border-radius:14px;background:#f6f3ff;padding:16px 4px;gap:3px;color:#6142c8;font-size:16px;font-weight:800}.upload svg{width:29px;height:29px;margin-bottom:4px}.wide{width:100%;margin-top:10px}.section{margin:17px 0 0;border-top:1px solid #eeecf4;padding-top:16px}.line{margin:10px 0}input[type=range]{width:100%;accent-color:#7049db;margin:3px 0 8px}input[type=checkbox]{accent-color:#714ae0;width:16px;height:16px;margin:0}input[type=number]{width:60px;padding:5px 3px 5px 8px;text-align:center}input[type=text]{min-width:0;width:100%;padding:8px 10px}select{padding:6px 8px;max-width:140px}.pill{color:#6741cf;background:#f1ecff;padding:3px 9px;border-radius:7px;font-weight:700}#swatches{display:grid;grid-template-columns:repeat(6,1fr);gap:9px;margin:13px 0}#swatches button{padding:0;border:1px solid #30294519;border-radius:10px;aspect-ratio:1;font-size:13px;font-weight:bold}#swatches .picked{outline:2px solid #5437ca;outline-offset:2px}#color{padding:0;border:0;background:transparent;width:28px;height:30px;cursor:pointer}.tiny{padding:6px 10px;font-size:12px}.boardhead{padding:15px 18px;flex-wrap:wrap}.segment{display:flex;background:#f2f0f7;border-radius:11px;padding:4px;gap:2px}.segment button,.tools button{background:transparent;border:0;color:#6e6785;font-size:13px;padding:8px 12px}.segment .on{color:#5732c2;background:white;box-shadow:0 1px 4px #3523481c;border-radius:8px}.tools button{padding:9px}.tools .on{background:#ede7ff;color:#6342ce}.tools{gap:3px}.tools i{height:20px;width:1px;background:#e0ddeb;margin:0 5px}.stage{background-color:#f0eef8;background-image:radial-gradient(#dbd6ed 1px,transparent 1px);background-size:16px 16px;height:clamp(448px,59vh,710px);overflow:auto;display:flex;padding:19px;position:relative;border-block:1px solid #e8e5f2}#board{display:block;margin:auto;flex:none;box-shadow:0 4px 15px #44396715;background:#fff;touch-action:none;cursor:crosshair}#board.paper{touch-action:auto;cursor:default}.foot{padding:11px 18px;flex-wrap:wrap;margin:0}.foot button{padding:5px 9px;border:none;background:#f6f4fa}#zoom{font-size:13px;min-width:49px}.tray{margin-top:16px;padding:12px 18px}.pages{display:flex;gap:10px;overflow:auto;padding:4px}.pages button{padding:4px;flex-shrink:0;width:68px;height:64px;position:relative}.pages canvas{max-width:100%;max-height:100%}.pages .selected{border:2px solid #7250e1;background:#faf8ff}.pages span{position:absolute;left:2px;bottom:2px;border-radius:5px;background:#54457f;color:white;padding:0 5px;font-size:11px}.pages .add{border:1px dashed #ab9ee0;color:#7051ca;font-size:24px}.quiet{border:none;background:transparent;padding:5px;color:#71698a}.muted{font-size:12px;color:#76708b;line-height:1.6}.drag .stage,.drag .upload{background:#e1d9ff;outline:3px dashed #6644db}dialog{width:min(490px,94vw);max-height:93vh;border:0;border-radius:18px;box-shadow:0 12px 60px #24135d33;padding:22px;color:inherit}dialog::backdrop{background:#23163b66}#crop{display:block;max-width:100%;height:auto;touch-action:none;cursor:crosshair;margin:12px auto;background:#eee}summary{cursor:pointer;font-size:13px}#toast{position:fixed;bottom:20px;left:50%;transform:translateX(-50%);max-width:95%;width:max-content;background:#302848;color:white;padding:12px 18px;border-radius:13px;z-index:5;pointer-events:none}footer{grid-column:1/-1;text-align:center}#projectActions{display:flex;gap:8px}dialog button{margin-top:8px}#gridform{margin-top:14px}#gridform input{width:66px}#prefs label{font-size:13px}#prefs .line{margin:7px 0}#prefs h3{margin-bottom:12px}#ratio{font-size:12px}.hide,[hidden]{display:none!important}" + "\n" +
"@media(max-width:970px){.opt{display:none}main{grid-template-columns:263px minmax(0,1fr);gap:12px}.boardhead{padding:10px}.stage{height:490px}.tools{flex-wrap:wrap}aside{padding:14px}}" + "\n" +
"@media(max-width:740px){main{display:flex;flex-direction:column;padding:12px 0}aside{display:contents}aside>div,aside>section{padding:13px;background:white;border-radius:14px}.first{display:flex;gap:9px}.first .upload{flex:1;padding:9px;flex-direction:row;font-size:14px}.upload svg{width:20px;height:20px;margin:0}.upload small{display:none}.first .wide{margin:0;width:auto}.section{margin:0;padding:14px}.workspace{order:2}#palette{order:3}#prefs{order:4}footer{order:5}.stage{height:min(108vw,490px);padding:10px}.boardhead{gap:7px}.brand{font-size:18px;gap:5px}.brand svg{width:30px}header>div{min-height:60px}.primary{padding:8px 10px}header button{padding:8px;font-size:12px}#projectActions{gap:3px}.foot{padding:9px;gap:4px}.tray{margin-top:10px;padding:9px}.tray button{font-size:12px}.tools button{padding:8px}#swatches{grid-template-columns:repeat(auto-fill,minmax(34px,1fr))}.segment button{padding:6px 10px}.foot .row{gap:4px}#palette{order:1}#palette .muted{display:none}#swatches{margin:8px 0}.tray .line{margin:3px 0}.workspace{order:0}.foot .sub{font-size:11px}}" + "\n" +
"#levels{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:9px}#levels button{display:flex;justify-content:space-between;padding:8px 9px;font-size:13px;gap:3px}#levels span{font-size:11px;font-weight:500}#levels [aria-pressed=true]{background:#f1ecff;border-color:#7454d7;color:#5933bf;box-shadow:inset 0 0 0 .5px #7454d7}#actual{display:block;font-size:11px;line-height:1.45;margin-bottom:10px}#printer{color:#5637ba;border-color:#bfb0f2}#sheets{display:none}#printDialog label{margin:17px 0}#printDialog{max-width:400px}#prefs .line{margin:10px 0 7px}#offline{margin-top:8px}" + "\n" +
"@media(max-width:740px){#prefs{order:0}#palette{order:2}#prefs .line{margin:6px 0}#prefs h3{display:none}#prefs .muted{display:none}#prefs #actual{margin:0 0 5px}#projectActions button{padding:8px 6px}.brand{white-space:nowrap}#levels button{justify-content:center;gap:8px}}" + "\n" +
"@media(max-width:410px){.brand svg,#pdf svg{display:none}header>div{gap:2px}}" + "\n" +
"@page{size:A4 portrait;margin:0}" + "\n" +
"@media print{html,body{width:210mm!important;height:auto!important;margin:0!important;padding:0!important;background:white!important}body>*:not(#sheets){display:none!important}#sheets{display:block!important;margin:0;padding:0}#sheets canvas{width:209.8mm!important;height:296.7mm!important;display:block;margin:0 auto;break-inside:avoid;break-after:page;print-color-adjust:exact;-webkit-print-color-adjust:exact}#sheets canvas:last-child{break-after:auto}}" + "\n" +
"#quota{padding:9px 12px;text-align:center;background:#f0ebff;color:#5233ad;font-size:13px}.partner{text-align:center;background:white;padding:7px 0 10px}.partner p{font-size:11px;color:#655e72;margin:0 auto 5px;width:95%;word-break:keep-all}#adbox{width:100%;overflow:hidden}#adbox iframe{display:block;border:0;margin:auto;transform-origin:top center}" + "\n" +
"@media print{#quota,.partner{display:none!important}}" + "\n" +
"</style></head><body>" + "\n" +
"<header><div><div class=\"brand\"><svg viewBox=\"0 0 32 32\" shape-rendering=\"crispEdges\"><path fill=\"#6242ca\" d=\"M4 6h6V3h5v3h4V3h6v4h3v14h-3v4h-5v4h-8v-4H7v-4H4z\"/><path fill=\"#ff92b7\" d=\"M7 9h6V7h2v4h5V8h5v12h-3v3h-5v3h-3v-4h-4v-3H7z\"/><path fill=\"white\" d=\"M9 11h3v4H9zm10 0h3v4h-3z\"/><path fill=\"#533597\" d=\"M13 16h5v2h-5z\"/><path fill=\"#ffcb43\" d=\"M27 0h2v3h3v2h-3v3h-2V5h-3V3h3z\"/></svg><b>픽셀 <span>소풍</span></b></div>" + "\n" +
"<div id=\"projectActions\"><button id=\"load\" title=\"작업 열기\" aria-label=\"작업 열기\"><i data-i=\"folder\"></i><span class=\"opt\">작업 열기</span></button><button id=\"save\" title=\"작업 저장\" aria-label=\"작업 저장\"><i data-i=\"save\"></i><span class=\"opt\">작업 저장</span></button><button id=\"printer\"><i data-i=\"printer\"></i>인쇄</button><button class=\"primary\" id=\"pdf\"><i data-i=\"file\"></i> PDF 저장</button></div></div></header>" + "\n" +
"<div id=\"quota\"></div><section class=\"partner\" aria-label=\"쿠팡 파트너스 광고\">" + "\n" +
"<p>광고 · 이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.</p>" + "\n" +
"<div id=\"adbox\"></div></section><main><aside><div class=\"first\"><label class=\"upload\" for=\"files\"><i data-i=\"pic\"></i>그림 불러오기<small>클릭 또는 여기에 끌어 놓기</small></label><input id=\"files\" type=\"file\" accept=\"image/png,image/jpeg,image/webp,image/gif,image/bmp,image/avif\" multiple hidden><input type=\"file\" id=\"json\" accept=\".json\" hidden><button id=\"blank\" class=\"wide\"><i data-i=\"plus\"></i>빈 도안 만들기</button></div>" + "\n" +
"<section class=\"section\" id=\"prefs\"><h3>도안 설정</h3><input id=\"title\" type=\"text\" maxlength=\"28\" aria-label=\"도안 제목\" placeholder=\"도안 제목\">" + "\n" +
"<div class=\"line\"><label for=\"size\">긴 쪽 칸 수</label><span class=\"pill\" id=\"sz\"></span></div><input id=\"size\" type=\"range\" min=\"10\" max=\"80\" value=\"32\">" + "\n" +
"<div class=\"line\"><b>난이도</b><small>단계를 누르면 바로 적용돼요</small></div><div id=\"levels\" role=\"group\" aria-label=\"난이도\"><button data-l=\"0\">아주 쉬움<span>3~5색</span></button><button data-l=\"1\">쉬움<span>4~10색</span></button><button data-l=\"2\">보통<span>10~15색</span></button><button data-l=\"3\">어려움<span>15~20색</span></button></div><div class=\"line\"><label for=\"count\">색상 수</label><span id=\"ct\" class=\"pill\"></span></div><input id=\"count\" type=\"range\" min=\"4\" max=\"10\" value=\"8\"><small id=\"actual\"></small>" + "\n" +
"<label class=\"row\"><input type=\"checkbox\" id=\"white\" checked>흰 배경은 빈칸으로</label>" + "\n" +
"<div class=\"line\"><button id=\"trim\" class=\"tiny\">자르기 · 격자 맞춤</button><button id=\"adjust\" class=\"tiny\">다시 변환</button></div>" + "\n" +
"<div class=\"muted\" id=\"note\"></div></section>" + "\n" +
"<section id=\"palette\" class=\"section\"><div class=\"line\" style=\"margin-top:0\"><h3>색상 팔레트</h3><button class=\"tiny\" id=\"addcolor\">＋ 색상 추가</button></div><div id=\"swatches\"></div>" + "\n" +
"<div class=\"row\"><input type=\"color\" id=\"color\" aria-label=\"선택 색상 변경\"><small id=\"colorlabel\"></small></div><div class=\"muted\">색을 선택한 뒤 도안 위에 그려 보세요.</div></section>" + "\n" +
"</aside><div class=\"workspace\"><article><div class=\"line boardhead\" style=\"margin:0\"><div class=\"segment\"><button id=\"edit\" class=\"on\">픽셀 편집</button><button id=\"preview\">A4 미리보기</button></div><div class=\"row tools\" id=\"tools\">" + "\n" +
"<button data-tool=\"pen\" title=\"연필\" class=\"on\"><i data-i=\"pen\"></i></button><button data-tool=\"eraser\" title=\"지우개\"><i data-i=\"eraser\"></i></button><button data-tool=\"fill\" title=\"같은 영역 채우기\"><i data-i=\"fill\"></i></button><button data-tool=\"pick\" title=\"색 추출\"><i data-i=\"pick\"></i></button><i></i><button id=\"undo\" title=\"실행 취소\"><i data-i=\"undo\"></i></button><button id=\"redo\" title=\"다시 실행\"><i data-i=\"redo\"></i></button></div></div>" + "\n" +
"<div class=\"stage\" id=\"stage\"><canvas id=\"board\" aria-label=\"픽셀 편집 도화지\"></canvas></div>" + "\n" +
"<div class=\"line foot\"><div class=\"row\"><b id=\"dims\"></b><label class=\"row sub\" id=\"gridlabel\"><input type=\"checkbox\" id=\"grid\" checked>격자</label></div><div class=\"row\"><button id=\"minus\">−</button><button id=\"zoom\" title=\"화면에 맞춤\">100%</button><button id=\"plus\">＋</button><button class=\"tiny\" id=\"png\">PNG 저장</button></div></div></article>" + "\n" +
"<div class=\"tray\"><div class=\"line\"><h3>내 도안 <span id=\"total\" class=\"pill\">1</span></h3><div class=\"row\"><button id=\"duplicate\" class=\"quiet\">복제</button><button id=\"remove\" class=\"quiet\">삭제</button></div></div><div id=\"pages\" class=\"pages\"></div></div></div>" + "\n" +
"<footer class=\"muted\">그림은 현재 브라우저에서만 처리돼요. 다음에 이어서 하려면 작업을 저장해 주세요.</footer></main>" + "\n" +
"<dialog id=\"cropper\"><h3>그림 자르기 · 격자 맞춤</h3><p>남길 범위를 대각선으로 드래그하세요. 기존 도안은 숫자와 색상표를 제외하고 격자 끝까지 선택하세요.</p><canvas id=\"crop\"></canvas><div class=\"line\"><button id=\"resetCrop\" class=\"tiny\">전체 선택</button><small id=\"area\"></small></div>" + "\n" +
"<label class=\"row\"><input type=\"checkbox\" id=\"exact\">기존 픽셀 도안의 칸 수 직접 지정</label>" + "\n" +
"<div id=\"gridform\" hidden>가로 <input id=\"cols\" type=\"number\" min=\"1\" max=\"100\"> 세로 <input id=\"rows\" type=\"number\" min=\"1\" max=\"100\"></div>" + "\n" +
"<div class=\"line\"><button id=\"cancel\">취소</button><button class=\"primary\" id=\"apply\">적용하기</button></div></dialog>" + "\n" +
"<dialog id=\"export\"><h3>A4 색칠공부 PDF</h3><p id=\"exportmsg\"></p><label class=\"row\"><input type=\"checkbox\" id=\"all\" checked>내 도안 전체를 한 파일에 담기</label><div class=\"line\"><button id=\"back\">취소</button><button id=\"download\" class=\"primary\">PDF 다운로드</button></div></dialog>" + "\n" +
"<div id=\"sheets\"></div><dialog id=\"printDialog\"><h3>A4 인쇄</h3><p>완성 예시와 색상표, 숫자 도안이 한 장에 들어가요. 기본은 현재 도안 한 장이에요.</p><label class=\"row\"><input type=\"checkbox\" id=\"printAll\"><span id=\"howmany\">전체 도안</span></label><p class=\"muted\">용지는 A4 세로, 한 면에 한 페이지로 설정해 주세요. 인쇄 창이 열리지 않으면 PDF를 저장한 뒤 인쇄해 주세요.</p><div class=\"line\"><button id=\"closePrint\">취소</button><button id=\"doPrint\" class=\"primary\">인쇄하기</button></div></dialog><div id=\"toast\" hidden role=\"status\"></div><script>" + "\n" +
"const $=id=>document.getElementById(id), icons={printer:'M6 9V3h12v6M6 17H2V9h20v8h-4M6 14h12v7H6zM17 11h2',folder:'M2 6h8l2 2h10v12H2z M2 10h20',save:'M4 3h13l4 4v14H3V3z M8 3v6h8V3 M7 21v-8h10v8',file:'M5 2h9l5 5v15H5z M14 2v6h5 M9 12h6 M9 16h6',pic:'M3 5h13M3 5v15h18V10 M3 17l6-6 5 5 3-3 4 4M20 2v6M17 5h6M8 8v.5',plus:'M12 4v16M4 12h16',pen:'M4 16L17 3l4 4-13 13-5 1z M14 6l4 4',eraser:'M3 14L14 3l7 7-10 11H9z M8 9l7 7M10 21h11',fill:'M3 13L13 3l8 8-10 10zM4 12h16M4 2l9 9M20 16q-4 5 0 5t0-5',pick:'M3 21l3-6L17 4q4-4 4 2L8 19zM12 6l6 6',undo:'M8 5L3 10l5 5M3 10h11q7 0 7 9',redo:'M16 5l5 5-5 5M21 10H10q-7 0-7 9'}" + "\n" +
"document.querySelectorAll('[data-i]').forEach(i=>i.outerHTML='<svg aria-hidden=\"true\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"'+icons[i.dataset.i]+'\"/></svg>')" + "\n" +
"const cvs=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h}),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),hex=a=>'#'+a.map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''),dist=(a,b)=>2*(a[0]-b[0])**2+3*(a[1]-b[1])**2+2*(a[2]-b[2])**2" + "\n" +
"let pages=[],p,idx=0,selected=1,tool='pen',zoom=1,preview=false,timer,stroke=null,dirty=false" + "\n" +
"function msg(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,3300)}" + "\n" +
"const defaults=['#432f56','#ff5978','#ff94ac','#ffe3bd','#83d683','#35a886','#ffca52','#a78af2']" + "\n" +
"function fresh(title='새 그림',size=32){return {title,size,count:8,level:1,base:null,touched:false,white:true,w:size,h:size,pal:[...defaults],a:Array(size*size).fill(0),past:[],future:[],crop:[0,0,1,1],exact:null}}" + "\n" +
"function example(){" + "\n" +
" let r=fresh('딸기 토끼',32)" + "\n" +
" const art=[" + "\n" +
" '.......111....111.......'," + "\n" +
" '......10001..10001......'," + "\n" +
" '......10301..10301......'," + "\n" +
" '......10301..10301......'," + "\n" +
" '......103011110301......'," + "\n" +
" '.....10000000000001.....'," + "\n" +
" '....1000000000000001....'," + "\n" +
" '....1000100000010001....'," + "\n" +
" '....1033100110013301....'," + "\n" +
" '....1033001001033001....'," + "\n" +
" '.....10000000000001.....'," + "\n" +
" '...111110011110011111...'," + "\n" +
" '..16555111555511155561..'," + "\n" +
" '...166655555555556661...'," + "\n" +
" '..12221665155156612221..'," + "\n" +
" '.1223221111551111222221.'," + "\n" +
" '.1233222222112222222221.'," + "\n" +
" '.1222242222222224222221.'," + "\n" +
" '.1222222222422222222221.'," + "\n" +
" '..12222222222222222221..'," + "\n" +
" '..12222422222224222221..'," + "\n" +
" '...122222224222222221...'," + "\n" +
" '....1222222222222221....'," + "\n" +
" '.....12224222224221.....'," + "\n" +
" '......112222222211......'," + "\n" +
" '........11222211........'," + "\n" +
" '..........1111..........']" + "\n" +
" function stamp(art,x,y){art.forEach((line,j)=>[...line].forEach((q,i)=>{if(+q)r.a[(y+j)*32+x+i]=+q}))}" + "\n" +
" stamp(art,4,2);for(let [x,y,t] of [[2,5,7],[26,2,8],[2,23,8],[26,22,7]])stamp(['..a..','..a..','aaaaa','..a..','..a..'].map(l=>l.replaceAll('a',t)),x,y)" + "\n" +
" r.demo=true;return r" + "\n" +
"}" + "\n" +
"const bands=[[3,5],[4,10],[10,15],[15,20]],moreColors=defaults.concat(['#483bba','#79c7ef','#ffae76','#ffe168','#a9bd46','#08776e','#c39368','#884e36','#a29ba9','#615f68','#d66ac5','#6c2240'])" + "\n" +
"function levelFor(n,l){return bands[l]&&bands[l][0]<=n&&n<=bands[l][1]?l:Math.max(0,bands.findIndex(([a,b])=>n>=a&&n<=b))}" + "\n" +
"function bandUI(){" + "\n" +
" let n=p.count,l=levelFor(n,p.level);p.level=l" + "\n" +
" let [a,b]=bands[l];$('count').min=a;$('count').max=b;$('count').value=n;$('ct').textContent=n+'색'" + "\n" +
" document.querySelectorAll('[data-l]').forEach((b,j)=>b.setAttribute('aria-pressed',j===l))" + "\n" +
" $('actual').textContent='현재 팔레트 '+p.pal.length+'색 · 색이 적은 그림은 설정한 수보다 적게 나올 수 있어요.'" + "\n" +
"}" + "\n" +
"function fillPalette(list,n){let a=list.slice(0,n);for(let c of moreColors)if(a.length<n&&!a.includes(c))a.push(c);return a}" + "\n" +
"function newDrawing(){" + "\n" +
" let r=fresh('새 그림',+$('size').value);r.count=p.count;r.level=p.level;r.pal=fillPalette(defaults,r.count);add(r)" + "\n" +
"}" + "\n" +
"function changeLevel(l,n){" + "\n" +
" if(p.level===l&&p.count===n)return" + "\n" +
" let sample=p.demo" + "\n" +
" let base=p.base||{pal:p.pal.slice(),a:p.a.slice()}" + "\n" +
" let pending=+$('size').value,white=$('white').checked" + "\n" +
" record();p.count=n;p.level=l;p.demo=sample" + "\n" +
" if(p.src&&!p.touched){convert(p)}" + "\n" +
" else{" + "\n" +
" p.base=base" + "\n" +
" if(base.pal.length<=n||!base.a.some(Boolean)){p.pal=fillPalette(base.pal,n);p.a=base.a.slice()}" + "\n" +
" else{let reduced=quant(base.a.map(v=>v?rgb(base.pal[v-1]):null),n);p.a=reduced.a;p.pal=fillPalette(reduced.pal,n)}" + "\n" +
" }" + "\n" +
" sync();$('size').value=pending;$('white').checked=white;if(!p.exact)$('sz').textContent=pending+'칸'" + "\n" +
"}" + "\n" +
"document.querySelectorAll('[data-l]').forEach((b,j)=>b.onclick=()=>changeLevel(j,[5,8,12,18][j]))" + "\n" +
"$('count').onchange=e=>changeLevel(p.level,+e.target.value)" + "\n" +
"$('count').oninput=e=>$('ct').textContent=e.target.value+'색'" + "\n" +
"" + "\n" +
"const issuedKey='picnic-trial-1'" + "\n" +
"function issued(){try{let ids=JSON.parse(localStorage.getItem(issuedKey));return Array.isArray(ids)?ids:[]}catch{return []}}" + "\n" +
"function meter(){ $('quota').textContent='체험판 · 이 브라우저에서 무료 도안 '+Math.max(0,2-issued().length)+'장 남음 · 같은 도안 재출력 무료 · 10장 3,000원 이용권은 준비 중이에요.' }" + "\n" +
"meter();window.addEventListener('storage',meter)" + "\n" +
"function plan(list){" + "\n" +
" const prev=issued(),ids=[...new Set(prev.concat(list.map(r=>JSON.stringify([r.w,r.h,r.a,r.pal]))))]" + "\n" +
" if(ids.length>2){alert('무료 체험은 서로 다른 도안 2장까지 가능해요. 이미 받은 도안은 다시 출력할 수 있어요. 유료 이용권은 준비 중이에요.');return null}" + "\n" +
" if(ids.length>prev.length&&!confirm('새 도안 '+(ids.length-prev.length)+'장을 발급할까요? 인쇄 창을 취소해도 같은 도안은 다시 받을 수 있어요.'))return null" + "\n" +
" return ()=>{localStorage.setItem(issuedKey,JSON.stringify(ids));meter()}" + "\n" +
"}" + "\n" +
"const printArea=$('sheets')" + "\n" +
"function preparePrint(list){" + "\n" +
" printArea.replaceChildren()" + "\n" +
" for(let r of list){let c=cvs(1,1);sheet(c,r,list.length>12?1488:2480);printArea.append(c)}" + "\n" +
"}" + "\n" +
"$('printer').onclick=()=>{" + "\n" +
" $('printAll').checked=false;$('printAll').disabled=pages.length===1" + "\n" +
" $('howmany').textContent='전체 도안 ('+pages.length+'장)'" + "\n" +
" $('printDialog').showModal()" + "\n" +
"}" + "\n" +
"$('closePrint').onclick=()=>$('printDialog').close()" + "\n" +
"$('doPrint').onclick=()=>{" + "\n" +
" let list=$('printAll').checked?pages:[p]" + "\n" +
" $('printDialog').close()" + "\n" +
" try{const commit=plan(list);if(!commit)return;preparePrint(list);commit();window.print()}catch{msg('인쇄 창을 열 수 없어요. PDF 저장 후 인쇄해 주세요.')}" + "\n" +
"}" + "\n" +
"window.addEventListener('beforeprint',()=>{if(!printArea.children.length)printArea.textContent='픽셀 소풍 상단의 인쇄 버튼을 이용해 주세요.'})" + "\n" +
"window.addEventListener('afterprint',()=>printArea.replaceChildren())" + "\n" +
"document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='p'&&!document.querySelector('dialog[open]')){e.preventDefault();$('printer').click()}})" + "\n" +
"" + "\n" +
"function snapshot(){let {past,future,...s}=p;return {...s,a:p.a.slice(),pal:p.pal.slice()}}" + "\n" +
"function record(){p.past.push(snapshot());if(p.past.length>35)p.past.shift();p.future=[];dirty=true;p.demo=false;p.base=null;p.touched=true}" + "\n" +
"function restore(from,to){if(!p[from].length)return;p[to].push(snapshot());Object.assign(p,p[from].pop());sync()}" + "\n" +
"function buttons(){$('undo').disabled=!p.past.length;$('redo').disabled=!p.future.length}" + "\n" +
"function setTool(v){tool=v;document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('on',b.dataset.tool===v))}" + "\n" +
"function palette(){" + "\n" +
" selected=clamp(selected,1,p.pal.length);$('swatches').replaceChildren()" + "\n" +
" p.pal.forEach((color,i)=>{let b=document.createElement('button');b.textContent=i+1;b.style.background=color;let [r,g,u]=rgb(color);b.style.color=r*.3+g*.59+u*.11>155?'#302443':'white';b.title=color;if(selected==i+1)b.className='picked';b.onclick=()=>{selected=i+1;if(tool!=='fill')setTool('pen');palette()};$('swatches').append(b)})" + "\n" +
" $('color').value=p.pal[selected-1];$('colorlabel').textContent=selected+'번 색 바꾸기 · '+p.pal[selected-1].toUpperCase();$('addcolor').disabled=p.pal.length>=20" + "\n" +
"}" + "\n" +
"function paint(ctx,r,x,y,d,lines=false){" + "\n" +
" ctx.fillStyle='#fff';ctx.fillRect(x,y,r.w*d,r.h*d)" + "\n" +
" r.a.forEach((v,i)=>{if(!v)return;ctx.fillStyle=r.pal[v-1];let l=x+i%r.w*d,t=y+Math.floor(i/r.w)*d;ctx.fillRect(Math.round(l),Math.round(t),Math.round(l+d)-Math.round(l),Math.round(t+d)-Math.round(t))})" + "\n" +
" if(lines)mesh(ctx,x,y,d,r,'rgba(71,52,108,.16)',1)" + "\n" +
"}" + "\n" +
"function mesh(ctx,x,y,d,r,col,width){ctx.beginPath();ctx.lineWidth=width;ctx.strokeStyle=col;for(let i=0;i<=r.w;i++){ctx.moveTo(x+i*d,y);ctx.lineTo(x+i*d,y+r.h*d)}for(let i=0;i<=r.h;i++){ctx.moveTo(x,y+i*d);ctx.lineTo(x+r.w*d,y+i*d)}ctx.stroke()}" + "\n" +
"function draw(){" + "\n" +
" let c=$('board'),s=$('stage'),m=innerWidth<=740?22:42,w=preview?210:p.w,h=preview?297:p.h,k=Math.min((s.clientWidth-m)/w,(s.clientHeight-m)/h)*zoom" + "\n" +
" c.style.width=w*k+'px';c.style.height=h*k+'px'" + "\n" +
" if(preview){sheet(c,p,1240);return}" + "\n" +
" let d=Math.max(2,Math.min(Math.floor(4000/Math.max(p.w,p.h)),Math.ceil(k*2)));c.width=p.w*d;c.height=p.h*d;paint(c.getContext('2d'),p,0,0,d,$('grid').checked)" + "\n" +
"}" + "\n" +
"function thumbnails(){" + "\n" +
" $('pages').replaceChildren();$('total').textContent=pages.length" + "\n" +
" pages.forEach((r,i)=>{let b=document.createElement('button'),c=cvs(r.w*4,r.h*4);paint(c.getContext('2d'),r,0,0,4);b.title=r.title;b.className=i==idx?'selected':'';b.onclick=()=>select(i);let label=document.createElement('span');label.textContent=i+1;b.append(c,label);$('pages').append(b)})" + "\n" +
" let b=document.createElement('button');b.className='add';b.textContent='＋';b.title='그림 추가';b.onclick=()=>$('files').click();$('pages').append(b)" + "\n" +
"}" + "\n" +
"function sync(){" + "\n" +
" $('title').value=p.title;$('size').value=p.size;$('white').checked=p.white;bandUI();$('white').disabled=!p.src;$('trim').disabled=!p.src;$('size').disabled=!!p.exact" + "\n" +
" $('adjust').textContent=p.src?'다시 변환':'크기 적용'" + "\n" +
" $('note').textContent=p.src?'설정을 바꾼 뒤 다시 변환을 눌러 주세요.':p.demo?'예시 도안이에요. 그림을 불러오면 이 자리에 표시돼요.':'색상 추가 버튼으로 원하는 색을 더해 보세요.'" + "\n" +
" $('sz').textContent=(p.exact?p.w+' × '+p.h:p.size)+'칸';$('ct').textContent=p.count+'색'" + "\n" +
" $('dims').textContent=p.w+' × '+p.h;$('zoom').textContent=Math.round(zoom*100)+'%';$('tools').hidden=$('gridlabel').hidden=preview;$('board').classList.toggle('paper',preview)" + "\n" +
" $('edit').classList.toggle('on',!preview);$('preview').classList.toggle('on',preview);buttons();palette();draw();thumbnails()" + "\n" +
"}" + "\n" +
"function select(i){idx=i;p=pages[i];zoom=1;selected=1;preview=false;setTool('pen');sync();$('pages').scrollLeft=Math.max(0,i*78-80)}" + "\n" +
"function add(r){if(pages.length===1&&pages[0].demo)pages=[];pages.push(r);dirty=true;select(pages.length-1)}" + "\n" +
"function point(e,c){let b=c.getBoundingClientRect();return [clamp((e.clientX-b.left)/b.width,0,.9999999),clamp((e.clientY-b.top)/b.height,0,.9999999)]}" + "\n" +
"function dab(e,start){" + "\n" +
" let [u,v]=point(e,$('board')),x=Math.floor(u*p.w),y=Math.floor(v*p.h),i=y*p.w+x,t=p.a[i],ink=tool=='eraser'||e.buttons==2?0:selected" + "\n" +
" if(tool=='pick'){if(t){selected=t;palette();setTool('pen')}return}" + "\n" +
" if(start)record()" + "\n" +
" if(tool=='fill'){let todo=[i];if(t!=ink)while(todo.length){let j=todo.pop();if(p.a[j]!==t)continue;p.a[j]=ink;if(j%p.w)todo.push(j-1);if(j%p.w<p.w-1)todo.push(j+1);if(j>=p.w)todo.push(j-p.w);if(j<p.a.length-p.w)todo.push(j+p.w)}thumbnails()}" + "\n" +
" else {let [a,b]=stroke||[x,y],n=Math.max(1,Math.abs(x-a),Math.abs(y-b));for(let j=0;j<=n;j++)p.a[Math.round(b+(y-b)*j/n)*p.w+Math.round(a+(x-a)*j/n)]=ink;stroke=[x,y]}" + "\n" +
" buttons();draw()" + "\n" +
"}" + "\n" +
"$('board').oncontextmenu=e=>e.preventDefault()" + "\n" +
"$('board').onpointerdown=e=>{if(preview||!e.isPrimary)return;$('board').setPointerCapture(e.pointerId);stroke=null;dab(e,true)}" + "\n" +
"$('board').onpointermove=e=>{if(stroke&&e.isPrimary)dab(e,false)}" + "\n" +
"$('board').onlostpointercapture=()=>{stroke=null;thumbnails()}" + "\n" +
"document.querySelectorAll('[data-tool]').forEach(b=>{b.onclick=()=>setTool(b.dataset.tool);b.setAttribute('aria-label',b.title)})" + "\n" +
"$('color').onchange=e=>{record();p.pal[selected-1]=e.target.value;palette();draw();buttons();thumbnails()}" + "\n" +
"$('addcolor').onclick=()=>{if(p.pal.length<20){record();selected=p.pal.push('#72bbfa');p.count=Math.max(p.count,selected);sync();setTool('pen');$('color').click()}}" + "\n" +
"$('undo').onclick=()=>restore('past','future');$('redo').onclick=()=>restore('future','past')" + "\n" +
"document.onkeydown=e=>{if(e.target.tagName=='INPUT'||document.querySelector('dialog[open]'))return;if((e.ctrlKey||e.metaKey)&&['z','y'].includes(e.key.toLowerCase())){e.preventDefault();restore(e.shiftKey||e.key=='y'?'future':'past',e.shiftKey||e.key=='y'?'past':'future')}}" + "\n" +
"$('blank').onclick=newDrawing" + "\n" +
"$('duplicate').onclick=()=>{p.demo=false;add({...snapshot(),title:p.title+' 복사본',past:[],future:[]})}" + "\n" +
"$('remove').onclick=()=>{if(!confirm('이 도안을 삭제할까요?'))return;pages.splice(idx,1);if(!pages.length)pages.push(fresh());select(Math.min(idx,pages.length-1));dirty=true}" + "\n" +
"$('size').oninput=e=>$('sz').textContent=e.target.value+'칸'" + "\n" +
"$('count').oninput=e=>$('ct').textContent=e.target.value+'색'" + "\n" +
"$('title').oninput=e=>{p.title=e.target.value;dirty=true;p.demo=false;if(preview)draw()}" + "\n" +
"$('grid').onchange=draw" + "\n" +
"for(let id of ['preview','edit'])$(id).onclick=()=>{preview=id=='preview';zoom=1;sync()}" + "\n" +
"for(let id of ['plus','minus','zoom'])$(id).onclick=()=>{zoom=id=='zoom'?1:clamp(zoom+(id=='plus'?.5:-.5),.5,4);$('zoom').textContent=Math.round(zoom*100)+'%';draw()}" + "\n" +
"new ResizeObserver(draw).observe($('stage'))" + "\n" +
"function quant(samples,k){" + "\n" +
" let colors=samples.filter(Boolean)" + "\n" +
" if(!colors.length)return {a:samples.map(()=>0),pal:defaults.slice(0,k)}" + "\n" +
" function box(list){" + "\n" +
" let lo=[255,255,255],hi=[0,0,0],avg=[0,0,0]" + "\n" +
" for(let c of list)for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],c[j]);hi[j]=Math.max(hi[j],c[j]);avg[j]+=c[j]}" + "\n" +
" let ranges=hi.map((v,i)=>v-lo[i]),span=Math.max(...ranges)" + "\n" +
" return {list,axis:ranges.indexOf(span),score:span*Math.sqrt(list.length),avg:avg.map(x=>x/list.length)}" + "\n" +
" }" + "\n" +
" let boxes=[box(colors)]" + "\n" +
" while(boxes.length<k){boxes.sort((a,b)=>b.score-a.score);let {axis,list,score}=boxes[0];if(score<3)break;list.sort((a,b)=>a[axis]-b[axis]);let mid=list.length>>1,lo=mid,hi=mid;while(lo&&list[lo-1][axis]==list[mid][axis])lo--;while(hi<list.length&&list[hi][axis]==list[mid][axis])hi++;let split=lo&&(! (hi<list.length)||mid-lo<=hi-mid)?lo:hi;if(!split||split==list.length)break;boxes.splice(0,1,box(list.slice(0,split)),box(list.slice(split)))}" + "\n" +
" let pal=boxes.map(b=>b.avg)" + "\n" +
" function nearest(c){let s=Infinity,n=0;pal.forEach((q,j)=>{let d=dist(q,c);if(d<s){s=d;n=j}});return n}" + "\n" +
" for(let z=0;z<6;z++){let groups=pal.map(()=>[]);colors.forEach(c=>groups[nearest(c)].push(c));pal=groups.filter(g=>g.length).map(g=>box(g).avg)}" + "\n" +
" pal.sort((a,b)=>a[0]+a[1]*2+a[2]-b[0]-b[1]*2-b[2])" + "\n" +
" pal=pal.filter((c,i,L)=>!L.slice(0,i).some(q=>dist(c,q)<80))" + "\n" +
" return {a:samples.map(v=>v?nearest(v)+1:0),pal:pal.map(hex)}" + "\n" +
"}" + "\n" +
"function convert(r){" + "\n" +
" let src=r.src,[x,y,w,h]=r.crop;x*=src.width;y*=src.height;w*=src.width;h*=src.height" + "\n" +
" let scale=r.size/Math.max(w,h)" + "\n" +
" ;[r.w,r.h]=r.exact||[Math.max(1,Math.round(w*scale)),Math.max(1,Math.round(h*scale))]" + "\n" +
" let f=r.exact?9:4,c=cvs(r.w*f,r.h*f),ctx=c.getContext('2d');ctx.imageSmoothingEnabled=!r.exact;ctx.imageSmoothingQuality='high';ctx.drawImage(src,x,y,w,h,0,0,c.width,c.height)" + "\n" +
" let data=ctx.getImageData(0,0,c.width,c.height).data,samples=[]" + "\n" +
" for(let j=0;j<r.h;j++)for(let i=0;i<r.w;i++){" + "\n" +
" let pixels=[],start=r.exact?1:0" + "\n" +
" for(let v=start;v<f-start;v++)for(let u=start;u<f-start;u++){let t=((j*f+v)*c.width+i*f+u)*4;if(data[t+3]>96)pixels.push([data[t],data[t+1],data[t+2]])}" + "\n" +
" if(pixels.length<(r.exact?20:7)){samples.push(null);continue}" + "\n" +
" let val=[0,1,2].map(a=>{let ns=pixels.map(t=>t[a]);return r.exact?ns.sort((a,b)=>a-b)[Math.floor(ns.length*.72)]:Math.round(ns.reduce((x,y)=>x+y,0)/ns.length)})" + "\n" +
" samples.push(r.white&&Math.min(...val)>241?null:val)" + "\n" +
" }" + "\n" +
" Object.assign(r,quant(samples,r.count));r.touched=false;r.base=null" + "\n" +
"}" + "\n" +
"function settings(){return {level:p.level,size:+$('size').value,count:+$('count').value,white:$('white').checked}}" + "\n" +
"$('adjust').onclick=()=>{" + "\n" +
" if(p.past.length&&!confirm('다시 변환하면 직접 칠한 부분이 바뀔 수 있어요. 계속할까요?'))return" + "\n" +
" record();Object.assign(p,settings())" + "\n" +
" if(p.src)convert(p)" + "\n" +
" else {let old=p.a,W=p.w,H=p.h;p.w=p.h=p.size;p.a=Array.from({length:p.size**2},(_,i)=>old[Math.floor(Math.floor(i/p.size)*H/p.size)*W+Math.floor((i%p.size)*W/p.size)])}" + "\n" +
" sync();msg('도안에 적용했어요.')}" + "\n" +
"async function decode(url){let im=new Image();im.src=url;await im.decode();let s=Math.min(1,2048/Math.max(im.width,im.height)),c=cvs(Math.max(1,Math.round(im.width*s)),Math.max(1,Math.round(im.height*s)));c.getContext('2d').drawImage(im,0,0,c.width,c.height);return c}" + "\n" +
"async function ingest(files){" + "\n" +
" let opts=settings(),first=null,fail=0" + "\n" +
" for(let f of files){let url=URL.createObjectURL(f);try{" + "\n" +
" if(!/^image\\/(jpeg|png|webp|gif|bmp|avif)$/i.test(f.type))throw Error()" + "\n" +
" let r=Object.assign(fresh(f.name.replace(/\\.[^.]+$/,'').slice(0,28)),opts);r.src=await decode(url);convert(r);add(r);if(!first)first=r" + "\n" +
" }catch{fail++}finally{URL.revokeObjectURL(url)}}" + "\n" +
" if(first)select(pages.indexOf(first));msg(fail?'열지 못한 그림 '+fail+'개 · PNG나 JPG로 다시 시도하세요.':files.length+'개 도안을 만들었어요.')}" + "\n" +
"$('files').onchange=e=>{ingest([...e.target.files]);e.target.value=''}" + "\n" +
"document.ondragover=e=>{e.preventDefault();document.body.classList.add('drag')}" + "\n" +
"document.ondragleave=e=>{if(!e.relatedTarget)document.body.classList.remove('drag')}" + "\n" +
"document.ondrop=e=>{e.preventDefault();document.body.classList.remove('drag');if(e.dataTransfer.files.length)ingest([...e.dataTransfer.files])}" + "\n" +
"document.onpaste=e=>{if(e.clipboardData.files.length)ingest([...e.clipboardData.files])}" + "\n" +
"let cropbox,origin" + "\n" +
"function showCrop(){" + "\n" +
" let c=$('crop'),k=Math.min(870/p.src.width,610/p.src.height);c.width=Math.max(1,p.src.width*k);c.height=Math.max(1,p.src.height*k);c.style.width=c.width/2+'px'" + "\n" +
" let ctx=c.getContext('2d'),[x,y,w,h]=cropbox.map((q,i)=>q*(i%2?c.height:c.width));ctx.drawImage(p.src,0,0,c.width,c.height);ctx.fillStyle='#201a4488';ctx.beginPath();ctx.rect(0,0,c.width,c.height);ctx.rect(x,y,w,h);ctx.fill('evenodd');ctx.strokeStyle='#6e42eb';ctx.lineWidth=3;ctx.strokeRect(x,y,w,h)" + "\n" +
" $('area').textContent=Math.round(cropbox[2]*p.src.width)+' × '+Math.round(cropbox[3]*p.src.height)+' px'" + "\n" +
"}" + "\n" +
"$('trim').onclick=()=>{cropbox=p.crop.slice();$('cols').value=p.w;$('rows').value=p.h;$('exact').checked=!!p.exact;$('gridform').hidden=!p.exact;showCrop();$('cropper').showModal()}" + "\n" +
"$('crop').onpointerdown=e=>{origin=point(e,$('crop'));$('crop').setPointerCapture(e.pointerId)}" + "\n" +
"$('crop').onpointermove=e=>{if(!origin)return;let [x,y]=point(e,$('crop')),[l,t]=origin;cropbox=[Math.min(x,l),Math.min(y,t),Math.abs(x-l),Math.abs(y-t)];showCrop()}" + "\n" +
"$('crop').onlostpointercapture=()=>origin=null" + "\n" +
"$('exact').onchange=e=>$('gridform').hidden=!e.target.checked" + "\n" +
"$('resetCrop').onclick=()=>{cropbox=[0,0,1,1];showCrop()}" + "\n" +
"$('cancel').onclick=()=>$('cropper').close()" + "\n" +
"$('apply').onclick=()=>{" + "\n" +
" if(cropbox[2]*p.src.width<1||cropbox[3]*p.src.height<1){alert('범위를 더 크게 지정해 주세요.');return}" + "\n" +
" if(!$('cols').checkValidity()||!$('rows').checkValidity()){alert('칸 수는 1부터 100까지 입력해 주세요.');return}" + "\n" +
" record();Object.assign(p,settings());p.crop=cropbox;p.exact=$('exact').checked?[+$('cols').value||p.w,+$('rows').value||p.h]:null;convert(p);$('cropper').close();sync()}" + "\n" +
"function getFile(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}" + "\n" +
"$('png').onclick=()=>{let c=cvs(p.w*24,p.h*24);paint(c.getContext('2d'),p,0,0,24);c.toBlob(b=>getFile(b,(p.title||'그림')+'.png'))}" + "\n" +
"$('save').onclick=()=>{let s=JSON.stringify(pages.map(({past,future,src,...r})=>({...r,image:src?.toDataURL()})));getFile(new Blob([s],{type:'application/json'}),'픽셀소풍-작업.json');dirty=false;msg('작업 열기에서 JSON 파일을 선택하면 이어서 그릴 수 있어요.')}" + "\n" +
"$('load').onclick=()=>$('json').click()" + "\n" +
"$('json').onchange=async e=>{" + "\n" +
" let f=e.target.files[0];e.target.value='';if(!f)return" + "\n" +
" try{let data=JSON.parse(await f.text());if(!Array.isArray(data)||!data.length)throw Error()" + "\n" +
" let list=[];for(let r of data){" + "\n" +
" let {w,h,title,a,pal,crop,size,count,white,exact,image,level,touched}=r" + "\n" +
" if(![w,h].every(v=>Number.isInteger(v)&&v>0&&v<=100)||!Array.isArray(a)||a.length!==w*h||!Array.isArray(pal)||pal.length<1||pal.length>20||!pal.every(v=>/^#[0-9a-f]{6}$/i.test(v))||!a.every(t=>Number.isInteger(t)&&t>=0&&t<=pal.length)||!Array.isArray(crop)||crop.length!=4||!crop.every(v=>Number.isFinite(v)&&v>=0&&v<=1)||typeof title!=='string'||!Number.isInteger(size)||size<10||size>80||!Number.isInteger(count)||count<3||count>20)throw Error()" + "\n" +
" let src=image&&/^data:image\\/png;base64,/.test(image)?await decode(image):null" + "\n" +
" list.push({...fresh(),w,h,title:title.slice(0,40),a,pal,crop,size,count,level:levelFor(count,Number(level)),touched:!!touched,white:!!white,exact:exact?[w,h]:null,src})}" + "\n" +
" if(dirty&&!confirm('현재 작업을 닫고 저장한 작업을 열까요?'))return" + "\n" +
" pages=list;select(0);dirty=false" + "\n" +
" }catch{msg('픽셀 소풍에서 저장한 작업 파일을 선택해 주세요.')}}" + "\n" +
"function sheet(c,r,width){" + "\n" +
" c.width=width;c.height=Math.round(width*297/210);let ctx=c.getContext('2d');ctx.scale(width/210,width/210)" + "\n" +
" ctx.fillStyle='#fff';ctx.fillRect(0,0,210,297)" + "\n" +
" function text(t,x,y,size,color='#302a45',bold=true,align='left',max=200){ctx.font=(bold?'bold ':'')+size+'px \"Malgun Gothic\",Arial,sans-serif';ctx.textAlign=align;ctx.fillStyle=color;ctx.fillText(t,x,y,max)}" + "\n" +
" text('P I X E L   /   '+String(pages.indexOf(r)+1).padStart(2,'0'),14,16,3.6,'#7752b6')" + "\n" +
" text(r.title||'나만의 그림',14,28,8,'#302a45',true,'left',119)" + "\n" +
" text('숫자에 맞춰 색칠해요. 빈칸은 흰색으로 남겨 주세요.',14,36,3.45,'#4a415e',false)" + "\n" +
" let k=Math.min(54/r.w,51/r.h);paint(ctx,r,166-r.w*k/2,36-r.h*k/2,k)" + "\n" +
" let names={'연민트':'91c1b0','자주':'9d306f','진보라':'482f60','연하늘':'cae2fc','진갈색':'714230','갈색':'b17655','살구색':'ffccac','연분홍':'ffccdc','분홍':'ff89b3','진분홍':'e03484','빨강':'ef3848','주황':'ff932f','노랑':'ffdc4d','연노랑':'fff1a4','연두':'a9dc68','초록':'47a85d','진초록':'1d6551','민트':'76dfc2','청록':'259898','하늘색':'abdffc','파랑':'447ef4','남색':'233f80','보라':'865bc6','연보라':'c5b2fa','검정':'1c1722','회색':'93929b','진회색':'505060','연회색':'d9d7d9','흰색':'ffffff','베이지':'e1c7a2'}" + "\n" +
" let cols=r.pal.length>12?5:4,space=125/cols,rows=Math.ceil(r.pal.length/cols)" + "\n" +
" r.pal.forEach((color,i)=>{let x=17+i%cols*space,y=45+Math.floor(i/cols)*9.6;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,3.15,0,Math.PI*2);ctx.fill();ctx.lineWidth=.16;ctx.strokeStyle='#c7c1cf';ctx.stroke()" + "\n" +
" let nearest=Object.keys(names).sort((a,b)=>dist(rgb(color),rgb('#'+names[a]))-dist(rgb(color),rgb('#'+names[b])))[0]" + "\n" +
" text(i+1,x+4.6,y+1.3,3.8);text(nearest,x+10,y+1.2,3.1,'#484154',false,'left',space-14)})" + "\n" +
" let top=Math.max(69,45+(rows-1)*9.6+11),d=Math.min(184/r.w,(284-top)/r.h),x=(210-r.w*d)/2,y=top+(284-top-r.h*d)/2" + "\n" +
" mesh(ctx,x,y,d,r,'#aaa5b6',Math.min(.17,d*.055))" + "\n" +
" ctx.strokeStyle='#625c70';ctx.lineWidth=.25;ctx.strokeRect(x,y,d*r.w,d*r.h)" + "\n" +
" r.a.forEach((v,i)=>{if(!v)return;let s=Math.min(3.7,d*(v>9?.55:.65));text(v,x+(i%r.w+.5)*d,y+(Math.floor(i/r.w)+.5)*d+s*.35,s,'#686371',false,'center',d*.91)})" + "\n" +
"}" + "\n" +
"function packagePDF(images){" + "\n" +
" const parts=[],offset=[0];let pos=0" + "\n" +
" function write(x){if(typeof x=='string')x=new TextEncoder().encode(x);parts.push(x);pos+=x.size??x.length}" + "\n" +
" function obj(n,s){offset[n]=pos;write(n+' 0 obj\\n'+s+'\\n')}" + "\n" +
" function end(){write('endobj\\n')}" + "\n" +
" write('%PDF-1.4\\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>');end()" + "\n" +
" obj(2,'<< /Type /Pages /Count '+images.length+' /Kids ['+images.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>');end()" + "\n" +
" images.forEach((img,i)=>{" + "\n" +
" let n=i*3+3;obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.2756 841.8898] /Resources << /XObject << /Pic '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>');end()" + "\n" +
" obj(n+1,'<< /Type /XObject /Subtype /Image /Width 2480 /Height 3507 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+img.size+' >>\\nstream');write(img);write('\\nendstream\\n');end()" + "\n" +
" let s='q 595.2756 0 0 841.8898 0 0 cm /Pic Do Q\\n';obj(n+2,'<< /Length '+s.length+' >>\\nstream');write(s+'endstream\\n');end()})" + "\n" +
" let xref=pos;write('xref\\n0 '+offset.length+'\\n0000000000 65535 f \\n');offset.slice(1).forEach(v=>write(String(v).padStart(10,'0')+' 00000 n \\n'))" + "\n" +
" write('trailer\\n<< /Size '+offset.length+' /Root 1 0 R >>\\nstartxref\\n'+xref+'\\n%%EOF\\n');return new Blob(parts,{type:'application/pdf'})" + "\n" +
"}" + "\n" +
"$('pdf').onclick=()=>{$('exportmsg').textContent='그림 한 개가 A4 한 장에 들어가요. 현재 도안만 받으려면 아래 선택을 해제하세요.';$('all').checked=true;$('all').parentElement.lastChild.textContent='내 도안 '+pages.length+'개를 한 파일에 담기';$('export').showModal()}" + "\n" +
"$('back').onclick=()=>$('export').close()" + "\n" +
"$('download').onclick=async()=>{" + "\n" +
" let list=$('all').checked?pages.slice():[p],imgs=[],c=cvs(1,1)" + "\n" +
" const commit=plan(list);if(!commit)return; $('download').disabled=$('back').disabled=true" + "\n" +
" try{for(let r of list){$('download').textContent=(imgs.length+1)+' / '+list.length+' 만드는 중';sheet(c,r,2480);let jpg=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.98));if(!jpg)throw Error();imgs.push(jpg)}" + "\n" +
" const pdfBlob=packagePDF(imgs);commit();getFile(pdfBlob,'픽셀소풍-'+list.length+'장.pdf');$('export').close();msg('PDF를 만들었어요. 인쇄할 때 A4와 페이지 맞춤을 선택하세요.')}" + "\n" +
" catch{$('exportmsg').textContent='PDF를 만들지 못했어요. 현재 도안만 선택해 다시 시도해 주세요.'}" + "\n" +
" finally{$('download').disabled=$('back').disabled=false;$('download').textContent='PDF 다운로드';c.width=1}}" + "\n" +
"window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})" + "\n" +
"pages=[example()];select(0);window.scrollTo(0,0)" + "\n" +
"</script><script>" + "\n" +
"(()=>{" + "\n" +
"const box=document.getElementById('adbox')" + "\n" +
"let active=0" + "\n" +
"window.addEventListener('message',event=>{" + "\n" +
" if(event.source===box.firstChild?.contentWindow&&event.data==='picnic-unavailable')box.parentElement.hidden=true" + "\n" +
"})" + "\n" +
"function layout(){" + "\n" +
" const available=box.clientWidth" + "\n" +
" if(!available||matchMedia('print').matches)return" + "\n" +
" const width=available>=760?728:320,height=width===728?90:100" + "\n" +
" if(width!==active){" + "\n" +
"  active=width" + "\n" +
"  const frame=document.createElement('iframe')" + "\n" +
"  frame.title='쿠팡 파트너스 광고'" + "\n" +
"  frame.width=width;frame.height=height" + "\n" +
"  frame.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox')" + "\n" +
"  frame.src='/banner/'+width" + "\n" +
"  box.replaceChildren(frame)" + "\n" +
" }" + "\n" +
" const scale=Math.min(1,available/width)" + "\n" +
" box.style.height=Math.ceil(height*scale)+'px'" + "\n" +
" box.firstChild.style.transform='translateX('+Math.min(0,(available-width)/2)+'px) scale('+scale+')'" + "\n" +
"}" + "\n" +
"layout();new ResizeObserver(layout).observe(box)" + "\n" +
"})()" + "\n" +
"</script>" + "\n" +
"<!-- ===== 픽셀 소풍 · 뭉치 대화형 화면 ===== -->" + "\n" +
"<style id=\"pp-wizard-style\">" + "\n" +
"@font-face{font-family:'IsYun';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_2202-2@1.0/LeeSeoyun.woff') format('woff');font-weight:normal;font-display:swap}" + "\n" +
"@font-face{font-family:'YeogiOttaeJalnanGothic';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_231029@1.1/JalnanGothic.woff') format('woff');font-weight:normal;font-display:swap}" + "\n" +
"@media screen{" + "\n" +
".pp-on{--ft:\"YeogiOttaeJalnanGothic\",\"Malgun Gothic\",sans-serif;--fb:\"IsYun\",\"Malgun Gothic\",sans-serif;--ink:#503739;--pink:#FF5984;--blue:#6DD9FF;--mint:#69E8B4;--sun:#FFDB58;--coral:#FF956A}" + "\n" +
"body.pp-on{background:#FFF6E8;color:var(--ink)}" + "\n" +
"" + "\n" +
"/* 안 쓰는 것 숨기기 */" + "\n" +
".pp-on aside,.pp-on #projectActions,.pp-on .boardhead,.pp-on .foot,.pp-on .tray,.pp-on main>footer,.pp-on #quota{display:none!important}" + "\n" +
".pp-on:not([data-pp=\"3\"]):not([data-pp=\"4\"]) .workspace{display:none}" + "\n" +
".pp-on:not([data-pp=\"4\"]) .pp-top{display:none}" + "\n" +
"" + "\n" +
"/* 로고 + 무료 안내 */" + "\n" +
".pp-on header{background:none;border:0}" + "\n" +
".pp-on header>div{width:min(560px,94%);min-height:0;padding:16px 0 4px}" + "\n" +
".pp-on .brand{font:400 30px/1.1 var(--ft);letter-spacing:0;gap:7px}" + "\n" +
".pp-on .brand svg{display:none}" + "\n" +
".pp-on .brand::before{content:\"\";width:36px;height:32px;flex:none;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='-.6 -.6 8.2 7.2' shape-rendering='crispEdges'%3E%3Cpath d='M1 0h2v1h1V0h2v1h1v2H6v1H5v1H4v1H3V5H2V4H1V3H0V1h1z' fill='%23FF5984' stroke='%23503739' stroke-width='.7' stroke-linejoin='round'/%3E%3Crect x='1.2' y='1.1' width='1' height='1' fill='%23fff' opacity='.85'/%3E%3C/svg%3E\") center/contain no-repeat}" + "\n" +
".pp-on .brand b{font-weight:400;color:var(--pink);-webkit-text-stroke:5px var(--ink);paint-order:stroke fill}" + "\n" +
".pp-on .brand .pp-y{color:#FFD23F}" + "\n" +
".pp-on .brand .pp-g{color:#8ADB5E}" + "\n" +
".pp-pill{font:400 14px/1 var(--ft);color:var(--ink);background:#fffdf8;border:2px dashed var(--ink);border-radius:999px;padding:7px 14px;white-space:nowrap}" + "\n" +
".pp-on .partner{background:transparent}" + "\n" +
"" + "\n" +
"/* 배치 */" + "\n" +
"body.pp-on main{display:block;width:min(560px,94%);padding:10px 0 34px}" + "\n" +
".pp-on article{border:3px solid var(--ink);border-radius:22px;box-shadow:0 5px 0 var(--ink);overflow:hidden;margin-bottom:22px;position:relative}" + "\n" +
".pp-on .stage{height:min(88vw,430px);border:0;padding:14px;background:#fffdf8}" + "\n" +
".pp-on[data-pp=\"4\"] .stage{height:min(128vw,640px)}" + "\n" +
".pp-on #board{pointer-events:none;cursor:default;outline:2px solid #e9dccd;box-shadow:none}" + "\n" +
".pp-top{display:flex;align-items:flex-end;gap:10px;padding:0 10px;margin-bottom:-13px;position:relative;z-index:2}" + "\n" +
".pp-top img{width:150px;height:auto;display:block}" + "\n" +
".pp-say{position:relative;font:400 18px/1.35 var(--ft);color:var(--ink);background:#fff;border:3px solid var(--pink);border-radius:50%/46%;padding:14px 22px;margin-bottom:30px;text-align:center;white-space:pre-line}" + "\n" +
".pp-say::before{content:\"\";position:absolute;left:-9px;bottom:16px;width:14px;height:14px;background:#fff;border-left:3px solid var(--pink);border-bottom:3px solid var(--pink);transform:rotate(45deg)}" + "\n" +
"@media(min-width:900px){" + "\n" +
"body.pp-on[data-pp=\"3\"] main,body.pp-on[data-pp=\"4\"] main{display:grid;grid-template-columns:minmax(0,1fr) 400px;column-gap:28px;align-items:start;width:min(1020px,94%)}" + "\n" +
".pp-on .pp-top,.pp-on .workspace{grid-column:1}" + "\n" +
".pp-on .pp-wiz{grid-column:2;grid-row:1/span 2}" + "\n" +
".pp-on[data-pp=\"4\"] .pp-wiz{padding-top:130px}" + "\n" +
".pp-on .stage{height:520px}" + "\n" +
".pp-on[data-pp=\"4\"] .stage{height:680px}" + "\n" +
".pp-on article{margin:0}" + "\n" +
"}" + "\n" +
"" + "\n" +
"/* 뭉치 + 대화창 */" + "\n" +
".pp-wiz{font-family:var(--fb);letter-spacing:0}" + "\n" +
".pp-scene{text-align:center}" + "\n" +
".pp-hold{position:relative;display:inline-block;width:min(80vw,350px);margin-top:6px}" + "\n" +
".pp-wiz svg.pp-deco{position:absolute;left:-9%;top:-3%;width:118%;height:104%;overflow:visible;z-index:0}" + "\n" +
".pp-tw{transform-box:fill-box;transform-origin:center;animation:pp-tw 2.4s ease-in-out infinite}" + "\n" +
"@keyframes pp-tw{50%{transform:scale(.55);opacity:.55}}" + "\n" +
".pp-hold::after{content:\"\";position:absolute;left:14%;right:14%;bottom:1%;height:9%;background:var(--blue);opacity:.75;border-radius:50%;z-index:0}" + "\n" +
".pp-hold img.pp-m{position:relative;z-index:1;width:100%;height:auto;display:block}" + "\n" +
".pp-hold img.pp-card{position:absolute;z-index:2;left:44%;top:59.5%;width:24%;height:20.5%;object-fit:contain;transform:rotate(-6deg);border-radius:3px}" + "\n" +
".pp-edit{display:inline-block;max-width:100%;border:3px solid var(--ink);border-radius:18px;overflow:hidden;box-shadow:0 5px 0 var(--ink);background:#fff;line-height:0}" + "\n" +
".pp-edit canvas{display:block;max-width:100%;max-height:62vh;height:auto;touch-action:none;cursor:crosshair}" + "\n" +
".pp-talk{display:flex;align-items:flex-end;margin-top:26px}" + "\n" +
".pp-talk img.pp-m{width:104px;height:auto;flex:none;margin:0 -6px -2px -4px;position:relative;z-index:1}" + "\n" +
".pp-wiz.pp-big .pp-talk img.pp-m,.pp-wiz[data-step=\"4\"] .pp-talk img.pp-m{display:none}" + "\n" +
".pp-box{position:relative;flex:1;min-width:0;background:#fffdf8;border:2.5px dashed var(--pink);border-radius:22px;padding:28px 16px 18px;font-size:27px;line-height:1.35;text-align:center;white-space:pre-line;word-break:keep-all}" + "\n" +
".pp-wiz[data-step=\"4\"] .pp-box{display:none}" + "\n" +
".pp-wiz:not(.pp-big) .pp-box{font-size:22px;padding:26px 12px 14px}" + "\n" +
".pp-name{position:absolute;top:-20px;left:14px;background:var(--blue);color:var(--ink);border-radius:999px;padding:2px 20px 0;font:400 19px/1.8 var(--ft);box-shadow:0 3px 0 rgba(80,55,57,.18)}" + "\n" +
".pp-choices{display:grid;gap:12px;margin-top:16px}" + "\n" +
".pp-choices.pp-grid{grid-template-columns:1fr 1fr}" + "\n" +
".pp-wiz .pp-c{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;white-space:normal;border:2.5px solid #e03a68;border-radius:999px;padding:15px 16px;font:400 23px/1.2 var(--ft);color:#fff;-webkit-text-stroke:3.5px #d93a68;paint-order:stroke fill;background:linear-gradient(#ff86a5,var(--pink) 55%,#f64878);box-shadow:inset 0 3px 0 rgba(255,255,255,.45),0 5px 0 #d93a68;transition:transform .08s,box-shadow .08s}" + "\n" +
".pp-wiz .pp-c:hover{border-color:#e03a68;filter:brightness(1.03)}" + "\n" +
".pp-wiz .pp-c:active{transform:translateY(4px);box-shadow:inset 0 3px 0 rgba(255,255,255,.45),0 1px 0 #d93a68}" + "\n" +
".pp-wiz .pp-c.pp-mint{border-color:#2fb984;-webkit-text-stroke-color:#2aa877;background:linear-gradient(#8ff2c8,var(--mint) 55%,#4fd9a0);box-shadow:inset 0 3px 0 rgba(255,255,255,.5),0 5px 0 #2aa877}" + "\n" +
".pp-wiz .pp-c.pp-mint:hover{border-color:#2fb984}" + "\n" +
".pp-wiz .pp-c.pp-plain{border-color:var(--ink);color:var(--ink);-webkit-text-stroke:0;background:#fff;box-shadow:0 4px 0 var(--ink);font-size:16px;padding:10px 10px;gap:6px}" + "\n" +
".pp-wiz .pp-c.pp-plain:hover{border-color:var(--ink)}" + "\n" +
".pp-wiz .pp-c.pp-plain[aria-pressed=true]{background:var(--sun)}" + "\n" +
".pp-c svg.pp-art{width:50px;height:42px;stroke:none;transform:rotate(-7deg);margin:-6px 0}" + "\n" +
".pp-c svg{width:30px;height:30px;flex:none;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 0 rgba(0,0,0,.18))}" + "\n" +
".pp-c small{display:block;font:15px/1.2 var(--fb);color:#8a6f60;-webkit-text-stroke:0}" + "\n" +
".pp-c .pp-e{font-size:22px;-webkit-text-stroke:0}" + "\n" +
".pp-wiz .pp-c:disabled{opacity:.4}" + "\n" +
".pp-tools{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}" + "\n" +
".pp-wiz .pp-tools .pp-c{padding:10px 2px;font-size:14px;gap:3px}" + "\n" +
".pp-tools .pp-e{font-size:18px}" + "\n" +
".pp-brush{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:10px;font-size:19px;color:#8a6f60}" + "\n" +
".pp-wiz .pp-brush .pp-dot{width:46px;height:46px;padding:0;flex:none}" + "\n" +
".pp-dot i{display:block;flex:none;border-radius:50%;background:var(--ink)}" + "\n" +
".pp-size{grid-column:1/-1;margin:-2px 0 0;text-align:center;font:16px/1.4 var(--fb);color:#8a6f60}" + "\n" +
".pp-wiz .pp-back{display:block;margin:14px auto 0;background:none;border:0;box-shadow:none;padding:4px 8px;font:400 19px var(--fb);color:#9a7b68;text-decoration:underline}" + "\n" +
".pp-note{font:16px/1.5 var(--fb);color:#9a7b68;text-align:center;margin:18px 0 0;word-break:keep-all}" + "\n" +
".pp-busy .pp-choices,.pp-busy .pp-tools,.pp-busy .pp-back{opacity:.4;pointer-events:none}" + "\n" +
".pp-busy .pp-hold img.pp-m{animation:pp-wig .5s ease-in-out infinite alternate}" + "\n" +
"@keyframes pp-wig{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}" + "\n" +
".pp-pop{animation:pp-pop .25s ease-out}" + "\n" +
"@keyframes pp-pop{from{transform:scale(.95);opacity:.4}}" + "\n" +
"" + "\n" +
"/* 기존 확인 창도 같은 느낌으로 */" + "\n" +
".pp-on dialog{border:3px solid var(--ink);border-radius:24px;box-shadow:0 7px 0 var(--ink)}" + "\n" +
".pp-on dialog button{border:2.5px solid var(--ink);border-radius:999px;box-shadow:0 3px 0 var(--ink)}" + "\n" +
".pp-on .primary{background:var(--pink);border-color:var(--ink);color:#fff}" + "\n" +
".pp-on #toast{background:var(--ink);border-radius:999px;font-family:var(--fb);font-size:18px}" + "\n" +
".pp-on input[type=checkbox]{accent-color:var(--pink)}" + "\n" +
"@media(max-width:420px){.pp-on .brand{font-size:25px}.pp-on .brand::before{width:30px;height:27px}.pp-pill{font-size:12px;padding:6px 10px}.pp-box{font-size:24px}.pp-wiz .pp-c{font-size:21px}.pp-wiz .pp-c.pp-plain{font-size:15px}.pp-wiz .pp-tools .pp-c{font-size:13px}.pp-top img{width:124px}.pp-say{font-size:16px;padding:12px 16px}}" + "\n" +
"@media(prefers-reduced-motion:reduce){.pp-busy .pp-hold img.pp-m,.pp-pop,.pp-tw{animation:none}}" + "\n" +
"}" + "\n" +
"</style>" + "\n" +
"<script>" + "\n" +
"(function(){" + "\n" +
"  if(window.__ppWizard)return;" + "\n" +
"  /* 기존 편집기의 기능을 그대로 빌려 씁니다. 없으면 아무것도 바꾸지 않습니다. */" + "\n" +
"  try{if(typeof ingest!=='function'||typeof convert!=='function'||typeof sync!=='function'||!Array.isArray(pages))return;}catch(e){return;}" + "\n" +
"  window.__ppWizard=1;" + "\n" +
"  var E=function(id){return document.getElementById(id)};" + "\n" +
"  var IMG='https://cdn.jsdelivr.net/gh/staycute0823/pixelart23-assets@d23ab3c095d456b626a4c263a9d190765c1f2370/';                                     /* 뭉치 그림 위치 */" + "\n" +
"  var COUNTS=[5,8,12,18],SIZES=[24,32,40,48],PHOTO=[48,64,72,80]; /* 난이도별 색 수 · 긴 쪽 칸 수(그림 / 사진) */" + "\n" +
"  var LV=[['🐣','아주 쉬움','5색'],['🐰','쉬움','8색'],['🦊','보통','12색'],['🐉','어려움','18색']];" + "\n" +
"  var MP='https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/';" + "\n" +
"  var PINK='#ff5984';" + "\n" +
"  var file=null,url=null,level=1,busy=false,seg=null,isPhoto=false,bump=0,ed=null;" + "\n" +
"  var IC={ok:'<path d=\"M4 12.5l5 5L20 6.5\"/>',me:'<circle cx=\"12\" cy=\"8\" r=\"4\"/><path d=\"M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7\"/>',print:'<path d=\"M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z\"/>',down:'<path d=\"M12 4v11M7 11l5 5 5-5M5 20h14\"/>'};" + "\n" +
"  var ART='<svg class=\"pp-art\" viewBox=\"0 0 32 27\" aria-hidden=\"true\"><rect x=\"1\" y=\"1\" width=\"30\" height=\"25\" rx=\"4\" fill=\"#fff\"/><rect x=\"4\" y=\"4\" width=\"24\" height=\"19\" rx=\"2\" fill=\"#8FDCFF\"/><circle cx=\"21.5\" cy=\"9.5\" r=\"3\" fill=\"#FFDB58\"/><path d=\"M4 21l6.5-7 5 5 3.5-3 9 7.5V21a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z\" fill=\"#5FCB7E\"/></svg>';" + "\n" +
"  var DECO='<svg class=\"pp-deco\" viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g class=\"pp-tw\"><path d=\"M9 12l1.7 4.4 4.4 1.7-4.4 1.7L9 24.2l-1.7-4.4-4.4-1.7 4.4-1.7z\" fill=\"#FFDB58\"/></g><g class=\"pp-tw\" style=\"animation-delay:.9s\"><path d=\"M94 60l1.4 3.6 3.6 1.4-3.6 1.4L94 70l-1.4-3.6-3.6-1.4 3.6-1.4z\" fill=\"#FFDB58\"/></g><rect x=\"1\" y=\"30\" width=\"3.3\" height=\"3.3\" rx=\".7\" fill=\"#6DD9FF\"/><rect x=\"5.6\" y=\"35.2\" width=\"3.3\" height=\"3.3\" rx=\".7\" fill=\"#FF5984\"/><rect x=\"2\" y=\"63\" width=\"3.3\" height=\"3.3\" rx=\".7\" fill=\"#69E8B4\"/><g transform=\"translate(91 13)\" stroke=\"#503739\" stroke-width=\"1.1\"><circle cx=\"0\" cy=\"-3.6\" r=\"3.1\" fill=\"#fff\"/><circle cx=\"3.42\" cy=\"-1.11\" r=\"3.1\" fill=\"#fff\"/><circle cx=\"2.12\" cy=\"2.91\" r=\"3.1\" fill=\"#fff\"/><circle cx=\"-2.12\" cy=\"2.91\" r=\"3.1\" fill=\"#fff\"/><circle cx=\"-3.42\" cy=\"-1.11\" r=\"3.1\" fill=\"#fff\"/><circle r=\"2.3\" fill=\"#FFDB58\"/></g><g stroke=\"#FFDB58\" stroke-width=\"2.3\" stroke-linecap=\"round\" fill=\"none\"><path d=\"M90 35l5-4M92 42.5l6-1M90 49l5 2\"/></g></svg>';" + "\n" +
"  function m(n,cls){return '<img class=\"'+(cls||'pp-m')+'\" src=\"'+IMG+'moongchi-'+n+'.webp\" alt=\"\" draggable=\"false\">';}" + "\n" +
"" + "\n" +
"  /* ---------- 화면 뼈대 ---------- */" + "\n" +
"  var wiz=document.createElement('section');wiz.className='pp-wiz';" + "\n" +
"  wiz.innerHTML='<div class=\"pp-scene\"></div><div class=\"pp-talk\">'+m(3)+'<div class=\"pp-box\"><span class=\"pp-name\">뭉치</span><span class=\"pp-text\" role=\"status\"></span></div></div><div class=\"pp-choices\"></div><p class=\"pp-note\">그림은 내 기기 안에서만 바뀌어요 · 같은 도안은 다시 뽑아도 무료 · 10장 3,000원 이용권은 준비 중이에요</p>';" + "\n" +
"  var pick=document.createElement('input');pick.type='file';pick.accept='image/*';pick.hidden=true;wiz.appendChild(pick);" + "\n" +
"  var main=document.querySelector('main'),ws=document.querySelector('.workspace');" + "\n" +
"  var top=document.createElement('div');top.className='pp-top';top.innerHTML=m(4,'')+'<div class=\"pp-say\">짜잔!\\n도안이 완성됐어!</div>';" + "\n" +
"  main.insertBefore(top,ws);main.insertBefore(wiz,ws.nextSibling);" + "\n" +
"  var scene=wiz.querySelector('.pp-scene'),text=wiz.querySelector('.pp-text'),choices=wiz.querySelector('.pp-choices'),face=wiz.querySelector('.pp-talk img');" + "\n" +
"  var pill=document.createElement('span');pill.className='pp-pill';document.querySelector('header>div').appendChild(pill);" + "\n" +
"  function left(){var q=/(\\d+)장 남음/.exec(E('quota').textContent);pill.textContent=q?'무료 '+q[1]+'장 남음':'무료 체험';}" + "\n" +
"  left();new MutationObserver(left).observe(E('quota'),{childList:true,characterData:true,subtree:true});" + "\n" +
"  var bb=document.querySelector('.brand b');if(bb)bb.innerHTML='픽셀 <span class=\"pp-y\">소</span><span class=\"pp-g\">풍</span>';" + "\n" +
"  document.body.classList.add('pp-on');" + "\n" +
"" + "\n" +
"  function btn(icon,label,fn,cls,sub){" + "\n" +
"    var b=document.createElement('button');b.type='button';b.className='pp-c'+(cls?' '+cls:'');" + "\n" +
"    b.innerHTML=(icon==='pic'?ART:IC[icon]?'<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\">'+IC[icon]+'</svg>':icon?'<span class=\"pp-e\">'+icon+'</span>':'')+'<span>'+label+(sub?'<small>'+sub+'</small>':'')+'</span>';" + "\n" +
"    b.onclick=fn;return b;" + "\n" +
"  }" + "\n" +
"  function back(label,fn){var b=document.createElement('button');b.type='button';b.className='pp-back';b.textContent=label;b.onclick=fn;return b;}" + "\n" +
"  function setBusy(on,say){busy=on;wiz.classList.toggle('pp-busy',on);if(say)text.textContent=say;if(on&&wiz.classList.contains('pp-big')){var i=scene.querySelector('img.pp-m');if(i)i.src=IMG+'moongchi-5.webp';var c=scene.querySelector('.pp-card');if(c)c.remove();}}" + "\n" +
"  function hold(n,card){scene.innerHTML='<div class=\"pp-hold\">'+DECO+m(n)+(card?'<img class=\"pp-card\" alt=\"고른 그림\" src=\"'+card+'\">':'')+'</div>';}" + "\n" +
"" + "\n" +
"  function go(step,say,sad){" + "\n" +
"    wiz.dataset.step=step;document.body.dataset.pp=step;" + "\n" +
"    scene.replaceChildren();choices.replaceChildren();choices.className='pp-choices';" + "\n" +
"    wiz.querySelectorAll('.pp-back,.pp-tools').forEach(function(x){x.remove();});" + "\n" +
"    wiz.classList.toggle('pp-big',step===1||step===2);" + "\n" +
"    if(step===1){" + "\n" +
"      hold(sad?6:1);" + "\n" +
"      text.textContent=say||'안녕! 그림이나 사진을 골라 줘.\\n숫자 색칠 도안으로 바꿔 줄게!';" + "\n" +
"      choices.append(btn('pic','그림 고르기',function(){pick.click();}));" + "\n" +
"    }" + "\n" +
"    if(step===2){" + "\n" +
"      hold(sad?6:2,sad?'':url);" + "\n" +
"      text.textContent=say||'그림을 그대로 쓸까?';" + "\n" +
"      choices.append(btn('ok','그대로 쓸래',function(){start(false);}),btn('me','사람만 남길래',function(){start(true);},'pp-mint'));" + "\n" +
"      choices.after(back('← 다른 그림 고르기',function(){go(1);}));" + "\n" +
"    }" + "\n" +
"    if(step==='m'){" + "\n" +
"      face.src=IMG+'moongchi-'+(sad?6:5)+'.webp';" + "\n" +
"      var box=document.createElement('div');box.className='pp-edit';box.append(ed.view);scene.append(box);" + "\n" +
"      text.textContent=say||'분홍색 부분만 남길게.\\n더 칠하거나 지워서 고쳐 줘!';" + "\n" +
"      var tools=document.createElement('div');tools.className='pp-tools';" + "\n" +
"      var add=btn('🖌️','칠하기',function(){ed.tool='add';mark();},'pp-plain'),del=btn('🧽','지우기',function(){ed.tool='del';mark();},'pp-plain');" + "\n" +
"      var dots=[10,18,28].map(function(px,i){var b=btn('','',function(){ed.size=i;mark();},'pp-plain pp-dot');b.innerHTML='<i style=\"width:'+px+'px;height:'+px+'px\"></i>';b.setAttribute('aria-label',['가는 붓','보통 붓','굵은 붓'][i]);return b;});" + "\n" +
"      var un=btn('↩️','되돌리기',function(){if(ed.undo.length){ed.mx.putImageData(ed.undo.pop(),0,0);paint();mark();}},'pp-plain');" + "\n" +
"      var mark=function(){add.setAttribute('aria-pressed',ed.tool==='add');del.setAttribute('aria-pressed',ed.tool==='del');dots.forEach(function(b,i){b.setAttribute('aria-pressed',ed.size===i);});un.disabled=!ed.undo.length;};" + "\n" +
"      var br=document.createElement('div');br.className='pp-brush';br.append('붓 굵기',dots[0],dots[1],dots[2]);ed.mark=mark;tools.append(add,del,un,br);wiz.querySelector('.pp-talk').after(tools);mark();" + "\n" +
"      choices.append(btn('ok','다 됐어!',finishCut));" + "\n" +
"      choices.after(back('← 앞으로',function(){go(2);}));" + "\n" +
"    }" + "\n" +
"    if(step===3){" + "\n" +
"      face.src=IMG+'moongchi-3.webp';" + "\n" +
"      E('edit').click();" + "\n" +
"      text.textContent=say||(isPhoto?'얼굴이 잘 안 보이면\\n\\'더 또렷하게\\'를 눌러 봐!':'얼마나 어렵게 할까?\\n눌러 보면 바로 바뀌어!');" + "\n" +
"      choices.className='pp-choices pp-grid';" + "\n" +
"      LV.forEach(function(v,i){" + "\n" +
"        var b=btn(v[0],v[1],function(){level=i;applyLevel();choices.querySelectorAll('[data-lv]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.lv==i);});},'pp-plain',v[2]);" + "\n" +
"        b.dataset.lv=i;b.setAttribute('aria-pressed',i===level);choices.append(b);" + "\n" +
"      });" + "\n" +
"      if(isPhoto){" + "\n" +
"        var info=document.createElement('p');info.className='pp-size';" + "\n" +
"        var more=btn('🔍','더 또렷하게',function(){bump+=8;applyLevel();upd();},'pp-plain','칸 늘리기');" + "\n" +
"        var less=btn('🖍️','더 큼직하게',function(){bump-=8;applyLevel();upd();},'pp-plain','칸 줄이기');" + "\n" +
"        var upd=function(){var n=cells();info.textContent='지금 긴 쪽 '+n+'칸 · 칸이 많을수록 얼굴이 또렷하고, 칠할 칸은 작아져요.';more.disabled=n>=80;less.disabled=n<=16;};" + "\n" +
"        choices.append(more,less,info);upd();" + "\n" +
"        choices.querySelectorAll('[data-lv]').forEach(function(x){x.addEventListener('click',upd);});" + "\n" +
"      }" + "\n" +
"      var ok=btn('ok','이걸로 할래!',function(){go(4);});ok.style.gridColumn='1/-1';choices.append(ok);" + "\n" +
"      choices.after(back('← 다른 그림 고르기',function(){go(1);}));" + "\n" +
"    }" + "\n" +
"    if(step===4){" + "\n" +
"      E('preview').click();" + "\n" +
"      choices.append(btn('print','바로 인쇄하기',doPrint),btn('down','PDF로 저장하기',doPdf,'pp-mint'),btn('🐾','다른 그림으로 또 하기',function(){go(1);},'pp-plain'));" + "\n" +
"      choices.after(back('← 난이도 다시 고르기',function(){go(3);}));" + "\n" +
"    }" + "\n" +
"    var box2=wiz.querySelector('.pp-box');box2.classList.remove('pp-pop');void wiz.offsetWidth;box2.classList.add('pp-pop');" + "\n" +
"    if((step===3||step===4)&&innerWidth<900)window.scrollTo({top:0,behavior:'smooth'});" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 그림 받기 ---------- */" + "\n" +
"  function take(f){" + "\n" +
"    if(busy||!f)return;" + "\n" +
"    if(!/^image\\//.test(f.type)){go(1,'앗, 이건 그림 파일이 아닌 것 같아.\\nJPG나 PNG로 다시 골라 줄래?',true);return;}" + "\n" +
"    file=f;bump=0;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);go(2);" + "\n" +
"  }" + "\n" +
"  pick.onchange=function(){take(pick.files[0]);pick.value='';};" + "\n" +
"  document.ondrop=function(e){e.preventDefault();document.body.classList.remove('drag');take(e.dataTransfer.files[0]);};" + "\n" +
"  document.onpaste=function(e){take(e.clipboardData.files[0]);};" + "\n" +
"" + "\n" +
"  /* ---------- 도안 만들기 (기존 변환 기능 사용) ---------- */" + "\n" +
"  function cells(){return Math.max(16,Math.min(80,(isPhoto?PHOTO:SIZES)[level]+bump));}" + "\n" +
"  function applyLevel(){" + "\n" +
"    p.level=level;p.count=COUNTS[level];p.size=cells();p.white=true;" + "\n" +
"    if(p.src)convert(p);" + "\n" +
"    sync();try{dirty=false;}catch(e){}" + "\n" +
"  }" + "\n" +
"  async function feed(f){" + "\n" +
"    var keep=pages.slice();pages.splice(0,pages.length);" + "\n" +
"    await ingest([f]);" + "\n" +
"    if(!pages.length){keep.forEach(function(x){pages.push(x);});throw Error('open');}" + "\n" +
"    applyLevel();E('toast').hidden=true;" + "\n" +
"  }" + "\n" +
"  async function start(cut){" + "\n" +
"    if(busy)return;" + "\n" +
"    if(!cut){" + "\n" +
"      isPhoto=false;level=1;setBusy(true,'열심히 바꾸는 중…');" + "\n" +
"      try{await feed(file);setBusy(false);go(3);}" + "\n" +
"      catch(err){setBusy(false);go(1,'앗, 이 그림은 열 수가 없어.\\n다른 그림으로 해 볼까?',true);}" + "\n" +
"      return;" + "\n" +
"    }" + "\n" +
"    setBusy(true,'사람을 찾는 중…\\n처음엔 조금 걸릴 수 있어!');" + "\n" +
"    var photo,auto=null;" + "\n" +
"    try{photo=await toCanvas(file);}" + "\n" +
"    catch(err){setBusy(false);go(1,'앗, 이 그림은 열 수가 없어.\\n다른 그림으로 해 볼까?',true);return;}" + "\n" +
"    try{auto=await findPerson(photo);}catch(err){auto=null;}" + "\n" +
"    var found=openEditor(photo,auto);setBusy(false);" + "\n" +
"    go('m',found?'':'사람을 못 찾았어.\\n남길 곳을 직접 칠해 줘!',!found);" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 사진에서 사람 찾기 (처음 누를 때만 내려받음) ---------- */" + "\n" +
"  async function toCanvas(f){" + "\n" +
"    var bmp=await createImageBitmap(f),k=Math.min(1,1024/Math.max(bmp.width,bmp.height));" + "\n" +
"    var c=document.createElement('canvas');c.width=Math.max(1,Math.round(bmp.width*k));c.height=Math.max(1,Math.round(bmp.height*k));" + "\n" +
"    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);return c;" + "\n" +
"  }" + "\n" +
"  function loadSeg(){" + "\n" +
"    if(!seg)seg=new Promise(function(ok,no){" + "\n" +
"      if(window.SelfieSegmentation)return ok();" + "\n" +
"      var s=document.createElement('script');s.src=MP+'selfie_segmentation.js';s.crossOrigin='anonymous';s.onload=ok;s.onerror=function(){no(Error('load'));};document.head.appendChild(s);" + "\n" +
"    }).then(function(){" + "\n" +
"      var ss=new SelfieSegmentation({locateFile:function(f){return MP+f;}});" + "\n" +
"      ss.setOptions({modelSelection:0});" + "\n" +
"      return ss.initialize().then(function(){return ss;});" + "\n" +
"    }).catch(function(e){seg=null;throw e;});" + "\n" +
"    return seg;" + "\n" +
"  }" + "\n" +
"  async function findPerson(c){" + "\n" +
"    var ss=await loadSeg();" + "\n" +
"    return await new Promise(function(ok,no){" + "\n" +
"      var t=setTimeout(function(){no(Error('timeout'));},30000);" + "\n" +
"      ss.onResults(function(r){clearTimeout(t);ok(r.segmentationMask);});" + "\n" +
"      ss.send({image:c}).catch(function(e){clearTimeout(t);no(e);});" + "\n" +
"    });" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 남길 곳 칠하기 (자동으로 찾은 곳을 손으로 고침) ---------- */" + "\n" +
"  function openEditor(photo,auto){" + "\n" +
"    var k=Math.min(1,512/Math.max(photo.width,photo.height)),mc=document.createElement('canvas');" + "\n" +
"    mc.width=Math.max(1,Math.round(photo.width*k));mc.height=Math.max(1,Math.round(photo.height*k));" + "\n" +
"    var mx=mc.getContext('2d',{willReadFrequently:true}),found=false;" + "\n" +
"    if(auto){" + "\n" +
"      mx.drawImage(auto,0,0,mc.width,mc.height);" + "\n" +
"      var id=mx.getImageData(0,0,mc.width,mc.height),d=id.data,n=d.length/4,hit=0;" + "\n" +
"      for(var i=0;i<n;i++){var v=(d[i*4+3]===255?d[i*4]:d[i*4+3])/255,al=Math.max(0,Math.min(1,(v-.35)/.3));if(al>.5)hit++;d[i*4]=255;d[i*4+1]=89;d[i*4+2]=132;d[i*4+3]=al*255;}" + "\n" +
"      found=hit>=n*.02;if(found)mx.putImageData(id,0,0);else mx.clearRect(0,0,mc.width,mc.height);" + "\n" +
"    }" + "\n" +
"    var view=document.createElement('canvas');view.width=photo.width;view.height=photo.height;" + "\n" +
"    ed={photo:photo,mask:mc,mx:mx,view:view,vx:view.getContext('2d'),tool:'add',size:1,undo:[],last:null};" + "\n" +
"    view.onpointerdown=function(e){" + "\n" +
"      if(!e.isPrimary)return;view.setPointerCapture(e.pointerId);" + "\n" +
"      ed.undo.push(mx.getImageData(0,0,mc.width,mc.height));if(ed.undo.length>8)ed.undo.shift();" + "\n" +
"      ed.last=null;dab(e);if(ed.mark)ed.mark();" + "\n" +
"    };" + "\n" +
"    view.onpointermove=function(e){if(ed.last&&e.isPrimary)dab(e);};" + "\n" +
"    view.onlostpointercapture=function(){ed.last=null;};" + "\n" +
"    paint();return found;" + "\n" +
"  }" + "\n" +
"  function dab(e){" + "\n" +
"    var b=ed.view.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*ed.mask.width,y=(e.clientY-b.top)/b.height*ed.mask.height,mx=ed.mx,a=ed.last||[x,y];" + "\n" +
"    mx.globalCompositeOperation=ed.tool==='add'?'source-over':'destination-out';" + "\n" +
"    mx.strokeStyle=PINK;mx.lineCap=mx.lineJoin='round';mx.lineWidth=Math.max(ed.mask.width,ed.mask.height)*[.03,.065,.12][ed.size];" + "\n" +
"    mx.beginPath();mx.moveTo(a[0],a[1]);mx.lineTo(x+.01,y+.01);mx.stroke();mx.globalCompositeOperation='source-over';" + "\n" +
"    ed.last=[x,y];paint();" + "\n" +
"  }" + "\n" +
"  function paint(){" + "\n" +
"    var v=ed.vx,w=ed.view.width,h=ed.view.height;" + "\n" +
"    v.globalAlpha=1;v.drawImage(ed.photo,0,0);v.fillStyle='rgba(255,255,255,.45)';v.fillRect(0,0,w,h);" + "\n" +
"    var t=paint.t||(paint.t=document.createElement('canvas'));if(t.width!==w||t.height!==h){t.width=w;t.height=h;}var tx=t.getContext('2d');tx.globalCompositeOperation='source-over';tx.clearRect(0,0,w,h);" + "\n" +
"    tx.drawImage(ed.mask,0,0,w,h);tx.globalCompositeOperation='source-in';tx.drawImage(ed.photo,0,0);" + "\n" +
"    v.drawImage(t,0,0);v.globalAlpha=.4;v.drawImage(ed.mask,0,0,w,h);v.globalAlpha=1;" + "\n" +
"  }" + "\n" +
"  async function finishCut(){" + "\n" +
"    if(busy)return;" + "\n" +
"    var d=ed.mx.getImageData(0,0,ed.mask.width,ed.mask.height).data,hit=0;" + "\n" +
"    for(var i=3;i<d.length;i+=4)if(d[i]>127)hit++;" + "\n" +
"    if(hit<d.length/4*.01){text.textContent='남길 곳을 분홍색으로 칠해 줘!';return;}" + "\n" +
"    setBusy(true,'열심히 바꾸는 중…');" + "\n" +
"    try{" + "\n" +
"      var o=document.createElement('canvas');o.width=ed.photo.width;o.height=ed.photo.height;var x=o.getContext('2d');" + "\n" +
"      x.drawImage(ed.mask,0,0,o.width,o.height);x.globalCompositeOperation='source-in';x.drawImage(ed.photo,0,0);" + "\n" +
"      var blob=await new Promise(function(ok){o.toBlob(ok,'image/png');});" + "\n" +
"      isPhoto=true;level=2;" + "\n" +
"      await feed(new File([blob],(file.name||'사진').replace(/\\.[^.]+$/,'')+'.png',{type:'image/png'}));" + "\n" +
"      setBusy(false);go(3);" + "\n" +
"    }catch(err){setBusy(false);go(1,'앗, 이 그림은 열 수가 없어.\\n다른 그림으로 해 볼까?',true);}" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 받기: 기존 인쇄 · PDF 기능을 한 번에 실행 ---------- */" + "\n" +
"  function doPrint(){E('printer').click();E('doPrint').click();}" + "\n" +
"  function doPdf(){E('pdf').click();E('all').checked=false;E('download').click();if(!E('download').disabled)E('export').close();}" + "\n" +
"" + "\n" +
"  go(1);" + "\n" +
"})();" + "\n" +
"</script>" + "\n" +
"<!-- ===== 뭉치 대화형 화면 끝 ===== -->" + "\n" +
"</body></html>" + "\n" +
"" + "\n" +
"" + "\n" +
"";
Bun.serve({
  port: Number(process.env.PORT || 3000),
  fetch(req) {
    const path=new URL(req.url).pathname
    if(path==='/health'||path==='/api/health')return new Response('ok')
    if(path==='/banner/728'||path==='/banner/320'){
      const desktop=path==='/banner/728'
      const config={id:1065697,template:"carousel",trackingCode:"AF5395448",width:desktop?"728":"320",height:desktop?"90":"100",tsource:""}
      return new Response('<!doctype html><html lang="ko"><meta charset="utf-8"><style>body{margin:0;overflow:hidden;font-size:0}iframe{border:0}</style><body><script src="https://ads-partners.coupang.com/g.js"></script><script>try{new PartnersCoupang.G('+JSON.stringify(config)+');}catch{parent.postMessage("picnic-unavailable",location.origin)}</script></body></html>',{headers:{
       'Content-Type':'text/html; charset=utf-8','Content-Security-Policy':"sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox; default-src 'none'; script-src 'unsafe-inline' https://ads-partners.coupang.com; frame-src https://*.coupang.com; style-src 'unsafe-inline'; img-src https: data:; connect-src https://*.coupang.com; frame-ancestors 'self'",'Referrer-Policy':'origin','X-Robots-Tag':'noindex'}})
    }
    if(path!=='/'&&path!=='/index.html')return new Response('Not found',{status:404})
    if(req.method!=='GET'&&req.method!=='HEAD')return new Response(null,{status:405})
    return new Response(req.method==='HEAD'?null:body,{headers:{
    'Content-Type':'text/html; charset=utf-8',
    'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net; style-src 'unsafe-inline' https://cdn.jsdelivr.net; font-src https://cdn.jsdelivr.net; connect-src https://cdn.jsdelivr.net; img-src data: blob: https://cdn.jsdelivr.net; frame-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    'Referrer-Policy':'no-referrer',
    'Cache-Control':'no-store'
    }})
  }
})
// End of Pixel Picnic

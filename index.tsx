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
"<!-- ===== 픽셀 소풍 · 소풍이 대화형 화면 (</body> 바로 앞에 붙여 넣기) ===== -->" + "\n" +
"<style id=\"pp-wizard-style\">" + "\n" +
"@import url('https://cdn.jsdelivr.net/npm/@fontsource/jua@5.3.1/index.css');" + "\n" +
"@media screen{" + "\n" +
".pp-on{--ink:#5b3b2f;--pink:#ff7fa3;--berry:#f4567c;--leaf:#6fbf4b;--sun:#ffd95a}" + "\n" +
"body.pp-on{background-color:#ffefb3;background-image:radial-gradient(circle at 12px 12px,#fff8d2 5px,transparent 6px),radial-gradient(circle at 36px 36px,#ffe48c 4px,transparent 5px);background-size:48px 48px;color:var(--ink)}" + "\n" +
"" + "\n" +
"/* 안 쓰는 것 숨기기 */" + "\n" +
".pp-on aside,.pp-on #projectActions,.pp-on .boardhead,.pp-on .foot,.pp-on .tray,.pp-on main>footer{display:none!important}" + "\n" +
".pp-on:not([data-pp=\"3\"]):not([data-pp=\"4\"]) .workspace{display:none}" + "\n" +
"" + "\n" +
"/* 로고 */" + "\n" +
".pp-on header{background:none;border:0}" + "\n" +
".pp-on header>div{justify-content:center;min-height:0;padding:18px 0 2px}" + "\n" +
".pp-on .brand{font:400 42px/1.1 \"Jua\",\"Malgun Gothic\",sans-serif;letter-spacing:0;gap:8px}" + "\n" +
".pp-on .brand svg{width:44px;height:44px}" + "\n" +
".pp-on .brand b{font-weight:400;color:var(--berry);-webkit-text-stroke:7px #fff;paint-order:stroke fill;filter:drop-shadow(1.5px 0 0 var(--ink)) drop-shadow(-1.5px 0 0 var(--ink)) drop-shadow(0 1.5px 0 var(--ink)) drop-shadow(0 -1.5px 0 var(--ink)) drop-shadow(0 4px 0 rgba(91,59,47,.28))}" + "\n" +
".pp-on .brand span{color:var(--leaf)}" + "\n" +
".pp-on #quota{width:fit-content;max-width:94%;margin:8px auto 0;background:#fff;color:var(--ink);border:2px solid var(--ink);border-radius:999px;padding:3px 14px;font-size:12px}" + "\n" +
".pp-on .partner{background:transparent}" + "\n" +
"" + "\n" +
"/* 배치 */" + "\n" +
"body.pp-on main{display:block;width:min(560px,94%);padding:16px 0 34px}" + "\n" +
".pp-on article{border:3px solid var(--ink);border-radius:26px;box-shadow:0 6px 0 var(--ink);overflow:hidden;margin-bottom:22px}" + "\n" +
".pp-on .stage{height:min(88vw,430px);border:0;padding:14px;background-color:#fff7fa;background-image:linear-gradient(90deg,rgba(255,127,163,.14) 50%,transparent 50%),linear-gradient(rgba(255,127,163,.14) 50%,transparent 50%);background-size:36px 36px}" + "\n" +
".pp-on[data-pp=\"4\"] .stage{height:min(128vw,640px)}" + "\n" +
".pp-on #board{pointer-events:none;cursor:default;outline:3px solid var(--ink);box-shadow:0 5px 0 rgba(91,59,47,.25)}" + "\n" +
"@media(min-width:900px){" + "\n" +
"body.pp-on[data-pp=\"3\"] main,body.pp-on[data-pp=\"4\"] main{display:grid;grid-template-columns:minmax(0,1fr) 400px;gap:28px;align-items:start;width:min(1020px,94%)}" + "\n" +
".pp-on .stage{height:520px}" + "\n" +
".pp-on[data-pp=\"4\"] .stage{height:680px}" + "\n" +
".pp-on article{margin:0}" + "\n" +
"}" + "\n" +
"" + "\n" +
"/* 소풍이 + 대화창 */" + "\n" +
".pp-wiz{font-family:\"Jua\",\"Malgun Gothic\",sans-serif;letter-spacing:0}" + "\n" +
".pp-scene{text-align:center}" + "\n" +
".pp-ribbon{display:inline-block;background:var(--pink);color:#fff;border:3px solid var(--ink);border-radius:10px;padding:1px 18px;font-size:17px;transform:rotate(-3deg);box-shadow:0 3px 0 var(--ink);margin-top:6px}" + "\n" +
".pp-photo{display:block;margin:6px auto 0;max-width:62%;max-height:210px;border:8px solid #fff;outline:3px solid var(--ink);border-radius:6px;box-shadow:0 5px 0 var(--ink);transform:rotate(2deg);background:#fff}" + "\n" +
".pp-talk{display:flex;align-items:flex-end;margin-top:22px}" + "\n" +
".pp-wiz svg.pp-char{width:104px;height:auto;flex:none;margin:0 -8px -4px 0;position:relative;z-index:1}" + "\n" +
".pp-wiz[data-step=\"1\"] .pp-talk{flex-direction:column;align-items:center;margin-top:4px}" + "\n" +
".pp-wiz[data-step=\"1\"] svg.pp-char{width:176px;margin:0 0 -6px}" + "\n" +
".pp-wiz[data-step=\"1\"] .pp-box{width:100%;text-align:center}" + "\n" +
".pp-char .e2{display:none}" + "\n" +
".pp-wiz[data-step=\"4\"] .pp-char .e1{display:none}" + "\n" +
".pp-wiz[data-step=\"4\"] .pp-char .e2{display:inline}" + "\n" +
".pp-box{position:relative;flex:1;min-width:0;background:#fff;border:3px solid var(--ink);border-radius:22px;padding:22px 16px 14px;box-shadow:0 5px 0 var(--ink);font-size:19px;line-height:1.45;white-space:pre-line;word-break:keep-all}" + "\n" +
".pp-name{position:absolute;top:-17px;left:16px;background:var(--pink);color:#fff;border:3px solid var(--ink);border-radius:999px;padding:0 14px;font-size:15px;line-height:1.7}" + "\n" +
".pp-dots{position:absolute;top:-8px;right:16px;display:flex;gap:5px}" + "\n" +
".pp-dots i{width:12px;height:12px;border-radius:50%;border:2.5px solid var(--ink);background:#fff}" + "\n" +
".pp-dots i.on{background:var(--sun)}" + "\n" +
".pp-choices{display:grid;gap:11px;margin-top:18px}" + "\n" +
".pp-choices.pp-grid{grid-template-columns:1fr 1fr}" + "\n" +
".pp-wiz .pp-c{display:flex;align-items:center;justify-content:flex-start;gap:12px;width:100%;text-align:left;white-space:normal;background:#fff;color:var(--ink);border:3px solid var(--ink);border-radius:999px;padding:7px 18px 7px 8px;font:400 18px/1.25 \"Jua\",\"Malgun Gothic\",sans-serif;box-shadow:0 4px 0 var(--ink);transition:transform .08s,box-shadow .08s}" + "\n" +
".pp-wiz .pp-c:hover{border-color:var(--ink)}" + "\n" +
".pp-wiz .pp-c:active{transform:translateY(4px);box-shadow:0 0 0 var(--ink)}" + "\n" +
".pp-c .pp-ic{width:46px;height:46px;flex:none;border-radius:50%;border:2.5px solid var(--ink);background:var(--sun);display:grid;place-items:center;font-size:23px;line-height:1}" + "\n" +
".pp-c small{display:block;font:12px/1.4 \"Malgun Gothic\",Arial,sans-serif;color:#8a6f60;letter-spacing:-.3px}" + "\n" +
".pp-wiz .pp-c.pp-main{background:var(--berry);color:#fff}" + "\n" +
".pp-c.pp-main small{color:#ffe6ec}" + "\n" +
".pp-c.pp-main .pp-ic{background:#fff}" + "\n" +
".pp-wiz .pp-c[aria-pressed=true]{background:#ffe1ea}" + "\n" +
".pp-c[aria-pressed=true] .pp-ic{background:var(--pink)}" + "\n" +
".pp-grid .pp-c{padding-right:10px;gap:8px}" + "\n" +
".pp-wiz .pp-back{display:block;margin:14px auto 0;background:none;border:0;box-shadow:none;padding:4px 8px;font:400 14px \"Jua\",\"Malgun Gothic\",sans-serif;color:#9a7b68;text-decoration:underline}" + "\n" +
".pp-size{grid-column:1/-1;margin:-2px 0 0;text-align:center;font:12px/1.5 \"Malgun Gothic\",Arial,sans-serif;color:#8a6f60}" + "\n" +
".pp-wiz .pp-c:disabled{opacity:.4}" + "\n" +
".pp-note{font:12px/1.5 \"Malgun Gothic\",Arial,sans-serif;color:#9a7b68;text-align:center;margin:16px 0 0}" + "\n" +
".pp-busy .pp-choices,.pp-busy .pp-back{opacity:.4;pointer-events:none}" + "\n" +
".pp-busy svg.pp-char{animation:pp-wig .5s ease-in-out infinite alternate}" + "\n" +
"@keyframes pp-wig{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}" + "\n" +
".pp-pop{animation:pp-pop .25s ease-out}" + "\n" +
"@keyframes pp-pop{from{transform:scale(.94);opacity:.4}}" + "\n" +
"" + "\n" +
"/* 기존 확인 창도 같은 느낌으로 */" + "\n" +
".pp-on dialog{border:3px solid var(--ink);border-radius:24px;box-shadow:0 7px 0 var(--ink)}" + "\n" +
".pp-on dialog button{border:2.5px solid var(--ink);border-radius:999px;box-shadow:0 3px 0 var(--ink)}" + "\n" +
".pp-on .primary{background:var(--berry);border-color:var(--ink);color:#fff}" + "\n" +
".pp-on #toast{background:var(--ink);border-radius:999px;font-family:\"Jua\",\"Malgun Gothic\",sans-serif}" + "\n" +
".pp-on input[type=checkbox]{accent-color:var(--berry)}" + "\n" +
"@media(max-width:420px){.pp-on .brand{font-size:34px}.pp-box{font-size:17px}.pp-wiz .pp-c{font-size:16px}.pp-wiz svg.pp-char{width:86px}.pp-c .pp-ic{width:40px;height:40px;font-size:20px}}" + "\n" +
"@media(prefers-reduced-motion:reduce){.pp-busy svg.pp-char,.pp-pop{animation:none}}" + "\n" +
"}" + "\n" +
"</style>" + "\n" +
"<script>" + "\n" +
"(function(){" + "\n" +
"  if(window.__ppWizard)return;" + "\n" +
"  /* 기존 편집기의 기능을 그대로 빌려 씁니다. 없으면 아무것도 바꾸지 않습니다. */" + "\n" +
"  try{if(typeof ingest!=='function'||typeof convert!=='function'||typeof sync!=='function'||!Array.isArray(pages))return;}catch(e){return;}" + "\n" +
"  window.__ppWizard=1;" + "\n" +
"  var E=function(id){return document.getElementById(id)};" + "\n" +
"  var COUNTS=[5,8,12,18],SIZES=[24,32,40,48],PHOTO=[48,64,72,80]; /* 난이도별 색 수 · 긴 쪽 칸 수(그림 / 사진) */" + "\n" +
"  var LV=[['🐣','아주 쉬움','5색'],['🐰','쉬움','8색'],['🦊','보통','12색'],['🐉','어려움','18색']];" + "\n" +
"  var MP='https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/';" + "\n" +
"  var file=null,url=null,level=1,busy=false,seg=null,isPhoto=false,keepPhoto=false,bump=0;" + "\n" +
"" + "\n" +
"  var CHAR='<svg class=\"pp-char\" viewBox=\"0 0 200 212\" aria-hidden=\"true\">'" + "\n" +
"  +'<g stroke=\"#5b3b2f\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\">'" + "\n" +
"  +'<ellipse cx=\"68\" cy=\"48\" rx=\"17\" ry=\"40\" fill=\"#fff\" transform=\"rotate(-12 68 48)\"/><ellipse cx=\"132\" cy=\"48\" rx=\"17\" ry=\"40\" fill=\"#fff\" transform=\"rotate(12 132 48)\"/>'" + "\n" +
"  +'<ellipse cx=\"69\" cy=\"50\" rx=\"7\" ry=\"25\" fill=\"#ffb3c6\" stroke=\"none\" transform=\"rotate(-12 69 50)\"/><ellipse cx=\"131\" cy=\"50\" rx=\"7\" ry=\"25\" fill=\"#ffb3c6\" stroke=\"none\" transform=\"rotate(12 131 50)\"/>'" + "\n" +
"  +'<path d=\"M58 170q42-30 84 0v22q0 14-14 14H72q-14 0-14-14z\" fill=\"#ffd95a\"/>'" + "\n" +
"  +'<g transform=\"rotate(18 158 160)\"><rect x=\"150\" y=\"132\" width=\"16\" height=\"50\" rx=\"4\" fill=\"#ff7fa3\"/><path d=\"M150 134l8-16 8 16z\" fill=\"#ffd0dc\"/></g>'" + "\n" +
"  +'<circle cx=\"150\" cy=\"174\" r=\"11\" fill=\"#fff\"/><circle cx=\"52\" cy=\"178\" r=\"11\" fill=\"#fff\"/>'" + "\n" +
"  +'<ellipse cx=\"100\" cy=\"112\" rx=\"68\" ry=\"56\" fill=\"#fff\"/>'" + "\n" +
"  +'<path d=\"M70 160q30 14 60 0l5 11q-35 16-70 0z\" fill=\"#f4567c\"/></g>'" + "\n" +
"  +'<ellipse cx=\"57\" cy=\"128\" rx=\"12\" ry=\"8\" fill=\"#ffb3c6\"/><ellipse cx=\"143\" cy=\"128\" rx=\"12\" ry=\"8\" fill=\"#ffb3c6\"/>'" + "\n" +
"  +'<g class=\"e1\"><ellipse cx=\"76\" cy=\"112\" rx=\"6\" ry=\"8\" fill=\"#5b3b2f\"/><ellipse cx=\"124\" cy=\"112\" rx=\"6\" ry=\"8\" fill=\"#5b3b2f\"/><circle cx=\"78\" cy=\"109\" r=\"2.2\" fill=\"#fff\"/><circle cx=\"126\" cy=\"109\" r=\"2.2\" fill=\"#fff\"/></g>'" + "\n" +
"  +'<g class=\"e2\" fill=\"none\" stroke=\"#5b3b2f\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M68 115q8-11 16 0\"/><path d=\"M116 115q8-11 16 0\"/></g>'" + "\n" +
"  +'<path d=\"M91 126q4.5 7 9 0q4.5 7 9 0\" fill=\"none\" stroke=\"#5b3b2f\" stroke-width=\"4\" stroke-linecap=\"round\"/></svg>';" + "\n" +
"" + "\n" +
"  /* ---------- 화면 뼈대 ---------- */" + "\n" +
"  var wiz=document.createElement('section');wiz.className='pp-wiz';" + "\n" +
"  wiz.innerHTML='<div class=\"pp-scene\"></div><div class=\"pp-talk\">'+CHAR+'<div class=\"pp-box\"><span class=\"pp-name\">소풍이</span><span class=\"pp-dots\"><i></i><i></i><i></i><i></i></span><span class=\"pp-text\" role=\"status\"></span></div></div><div class=\"pp-choices\"></div><p class=\"pp-note\">그림은 내 기기 안에서만 바뀌고, 어디에도 올라가지 않아요.</p>';" + "\n" +
"  var pick=document.createElement('input');pick.type='file';pick.accept='image/*';pick.hidden=true;wiz.appendChild(pick);" + "\n" +
"  var main=document.querySelector('main'),ws=document.querySelector('.workspace');" + "\n" +
"  main.insertBefore(wiz,ws?ws.nextSibling:null);" + "\n" +
"  var scene=wiz.querySelector('.pp-scene'),text=wiz.querySelector('.pp-text'),choices=wiz.querySelector('.pp-choices');" + "\n" +
"  document.body.classList.add('pp-on');" + "\n" +
"" + "\n" +
"  function btn(icon,label,sub,fn,cls){" + "\n" +
"    var b=document.createElement('button');b.type='button';b.className='pp-c'+(cls?' '+cls:'');" + "\n" +
"    b.innerHTML='<span class=\"pp-ic\">'+icon+'</span><span>'+label+(sub?'<small>'+sub+'</small>':'')+'</span>';" + "\n" +
"    b.onclick=fn;return b;" + "\n" +
"  }" + "\n" +
"  function back(label,fn){var b=document.createElement('button');b.type='button';b.className='pp-back';b.textContent=label;b.onclick=fn;return b;}" + "\n" +
"  function setBusy(on,say){busy=on;wiz.classList.toggle('pp-busy',on);if(say)text.textContent=say;}" + "\n" +
"" + "\n" +
"  function go(step,say){" + "\n" +
"    wiz.dataset.step=step;document.body.dataset.pp=step;" + "\n" +
"    wiz.querySelectorAll('.pp-dots i').forEach(function(d,i){d.className=i<step?'on':'';});" + "\n" +
"    scene.replaceChildren();choices.replaceChildren();choices.className='pp-choices';" + "\n" +
"    var old=wiz.querySelector('.pp-back');if(old)old.remove();" + "\n" +
"    if(step===1){" + "\n" +
"      scene.innerHTML='<span class=\"pp-ribbon\">그림 한 장이 색칠공부로!</span>';" + "\n" +
"      text.textContent=say||'안녕! 나는 소풍이야.\\n그림이나 사진을 한 장 주면\\n숫자 색칠공부로 바꿔 줄게!';" + "\n" +
"      choices.append(btn('🖼️','그림 고르기','사진 · 캐릭터 · 아이 그림 모두 좋아',function(){pick.click();},'pp-main'));" + "\n" +
"    }" + "\n" +
"    if(step===2){" + "\n" +
"      var im=document.createElement('img');im.className='pp-photo';im.alt='고른 그림';im.src=url;scene.append(im);" + "\n" +
"      text.textContent=say||'우와, 잘 받았어!\\n이건 어떤 그림이야?';" + "\n" +
"      choices.append(" + "\n" +
"        btn('🎨','그림 · 캐릭터야','그대로 바꿔 줘',function(){start(false);})," + "\n" +
"        btn('📸','사진이야','사람만 남기고 배경은 지워 줘',function(){start(true);}));" + "\n" +
"      choices.after(back('← 다른 그림 고르기',function(){go(1);}));" + "\n" +
"    }" + "\n" +
"    if(step===3){" + "\n" +
"      E('edit').click();" + "\n" +
"      text.textContent=say||(isPhoto?'짠! 얼굴이 잘 안 보이면\\n\\'더 또렷하게\\'를 눌러 봐.':'짠! 얼마나 어렵게 할까?\\n눌러 보면 바로 바뀌어.');" + "\n" +
"      choices.className='pp-choices pp-grid';" + "\n" +
"      LV.forEach(function(v,i){" + "\n" +
"        var b=btn(v[0],v[1],v[2],function(){level=i;applyLevel();choices.querySelectorAll('[data-lv]').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.lv==i);});});" + "\n" +
"        b.dataset.lv=i;b.setAttribute('aria-pressed',i===level);choices.append(b);" + "\n" +
"      });" + "\n" +
"      if(isPhoto){" + "\n" +
"        var info=document.createElement('p');info.className='pp-size';" + "\n" +
"        var more=btn('🔍','더 또렷하게','칸 늘리기',function(){bump+=8;applyLevel();upd();});" + "\n" +
"        var less=btn('🖍️','더 큼직하게','칸 줄이기',function(){bump-=8;applyLevel();upd();});" + "\n" +
"        var upd=function(){var n=cells();info.textContent='지금 긴 쪽 '+n+'칸 · 칸이 많을수록 얼굴이 또렷하고, 칠할 칸은 작아져요.';more.disabled=n>=80;less.disabled=n<=16;};" + "\n" +
"        choices.append(more,less,info);upd();" + "\n" +
"        choices.querySelectorAll('[data-lv]').forEach(function(x){x.addEventListener('click',upd);});" + "\n" +
"      }" + "\n" +
"      var ok=btn('👍','이걸로 할래!','',function(){go(4);},'pp-main');ok.style.gridColumn='1/-1';choices.append(ok);" + "\n" +
"      choices.after(back('← 다른 그림 고르기',function(){go(1);}));" + "\n" +
"    }" + "\n" +
"    if(step===4){" + "\n" +
"      E('preview').click();" + "\n" +
"      text.textContent=say||'완성! A4 한 장에 쏙 들어갔어.\\n어떻게 받을래?';" + "\n" +
"      choices.append(" + "\n" +
"        btn('🖨️','바로 인쇄하기','A4 · 페이지 맞춤으로 뽑아 줘',doPrint,'pp-main')," + "\n" +
"        btn('📄','PDF로 저장하기','나중에 뽑거나 보내기',doPdf)," + "\n" +
"        btn('🐰','다른 그림으로 또 하기','',function(){go(1);}));" + "\n" +
"      choices.after(back('← 난이도 다시 고르기',function(){go(3);}));" + "\n" +
"    }" + "\n" +
"    wiz.querySelector('.pp-box').classList.remove('pp-pop');void wiz.offsetWidth;wiz.querySelector('.pp-box').classList.add('pp-pop');" + "\n" +
"    if(step>2&&innerWidth<900)window.scrollTo({top:0,behavior:'smooth'});" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 그림 받기 ---------- */" + "\n" +
"  function take(f){" + "\n" +
"    if(busy||!f)return;" + "\n" +
"    if(!/^image\\//.test(f.type)){go(1,'앗, 이건 그림 파일이 아닌 것 같아.\\nJPG나 PNG로 다시 골라 줄래?');return;}" + "\n" +
"    file=f;bump=0;keepPhoto=false;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);go(2);" + "\n" +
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
"  async function start(cut){" + "\n" +
"    if(busy)return;" + "\n" +
"    var f=file;isPhoto=!!cut||keepPhoto;level=isPhoto?2:1;" + "\n" +
"    try{" + "\n" +
"      if(cut){setBusy(true,'배경을 싹싹 지우는 중…\\n처음엔 조금 걸릴 수 있어!');f=await cutout(file);}" + "\n" +
"      else setBusy(true,'열심히 바꾸는 중…');" + "\n" +
"      var keep=pages.slice();pages.splice(0,pages.length);" + "\n" +
"      await ingest([f]);" + "\n" +
"      if(!pages.length){keep.forEach(function(x){pages.push(x);});throw Error('open');}" + "\n" +
"      applyLevel();setBusy(false);go(3);" + "\n" +
"    }catch(err){" + "\n" +
"      setBusy(false);if(cut)keepPhoto=true;" + "\n" +
"      go(2,err&&err.message==='noperson'?'음… 사람을 못 찾았어.\\n그대로 바꿔 볼까?':err&&err.message==='open'?'앗, 이 그림은 열 수가 없어.\\n다른 그림으로 해 볼까?':'앗, 배경 지우기가 잘 안 됐어.\\n그대로 바꿔 볼까?');" + "\n" +
"    }" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 사진에서 사람만 남기기 (처음 누를 때만 내려받음) ---------- */" + "\n" +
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
"  async function cutout(f){" + "\n" +
"    var bmp=await createImageBitmap(f),k=Math.min(1,1024/Math.max(bmp.width,bmp.height));" + "\n" +
"    var c=document.createElement('canvas');c.width=Math.max(1,Math.round(bmp.width*k));c.height=Math.max(1,Math.round(bmp.height*k));" + "\n" +
"    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);" + "\n" +
"    var ss=await loadSeg();" + "\n" +
"    var mask=await new Promise(function(ok,no){" + "\n" +
"      var t=setTimeout(function(){no(Error('timeout'));},30000);" + "\n" +
"      ss.onResults(function(r){clearTimeout(t);ok(r.segmentationMask);});" + "\n" +
"      ss.send({image:c}).catch(function(e){clearTimeout(t);no(e);});" + "\n" +
"    });" + "\n" +
"    /* 마스크를 또렷하게 다듬고(흐릿한 가장자리 정리), 사람이 충분히 잡혔는지 확인 */" + "\n" +
"    var o=document.createElement('canvas');o.width=c.width;o.height=c.height;" + "\n" +
"    var x=o.getContext('2d',{willReadFrequently:true});x.drawImage(mask,0,0,o.width,o.height);" + "\n" +
"    var id=x.getImageData(0,0,o.width,o.height),d=id.data,hit=0,n=d.length/4;" + "\n" +
"    for(var i=0;i<n;i++){var v=Math.max(d[i*4],d[i*4+3]===255?0:d[i*4+3])/255;if(d[i*4+3]===255)v=d[i*4]/255;" + "\n" +
"      var al=Math.max(0,Math.min(1,(v-.35)/.3));if(al>.5)hit++;d[i*4]=d[i*4+1]=d[i*4+2]=0;d[i*4+3]=al*255;}" + "\n" +
"    if(hit<n*.02)throw Error('noperson');" + "\n" +
"    x.putImageData(id,0,0);x.globalCompositeOperation='source-in';x.drawImage(c,0,0);" + "\n" +
"    var blob=await new Promise(function(ok){o.toBlob(ok,'image/png');});" + "\n" +
"    return new File([blob],(f.name||'사진').replace(/\\.[^.]+$/,'')+'.png',{type:'image/png'});" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 받기: 기존 인쇄 · PDF 기능을 한 번에 실행 ---------- */" + "\n" +
"  function doPrint(){E('printer').click();E('doPrint').click();}" + "\n" +
"  function doPdf(){E('pdf').click();E('all').checked=false;E('download').click();if(!E('download').disabled)E('export').close();}" + "\n" +
"" + "\n" +
"  go(1);" + "\n" +
"})();" + "\n" +
"</script>" + "\n" +
"<!-- ===== 소풍이 대화형 화면 끝 ===== -->" + "\n" +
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
    'Content-Security-Policy':"default-src 'none'; script-src 'unsafe-inline' 'wasm-unsafe-eval' https://cdn.jsdelivr.net; style-src 'unsafe-inline' https://cdn.jsdelivr.net; font-src https://cdn.jsdelivr.net; connect-src https://cdn.jsdelivr.net; img-src data: blob:; frame-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    'Referrer-Policy':'no-referrer',
    'Cache-Control':'no-store'
    }})
  }
})
// End of Pixel Picnic

// Pixel Picnic | A4 coloring sheets
const body = "<!doctype html><html lang=\"ko\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>픽셀아트 만들기! · 나만의 숫자 색칠 도안</title><style>" + "\n" +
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
"<!-- ===== 픽셀아트 만들기! · 뭉치 대화형 화면 ===== -->" + "\n" +
"<style id=\"pp-wizard-style\">" + "\n" +
"@font-face{font-family:'Galmuri11';src:url('https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/Galmuri11.woff2') format('woff2');font-weight:400;font-display:swap}" + "\n" +
"@font-face{font-family:'Galmuri11';src:url('https://cdn.jsdelivr.net/npm/galmuri@2.40.3/dist/Galmuri11-Bold.woff2') format('woff2');font-weight:700;font-display:swap}" + "\n" +
"@font-face{font-family:'YeogiOttaeJalnanGothic';src:url('https://cdn.jsdelivr.net/gh/projectnoonnu/noonfonts_231029@1.1/JalnanGothic.woff') format('woff');font-weight:normal;font-display:swap}" + "\n" +
"@media screen{" + "\n" +
"html.pp-html{background:#e9e2ff}" + "\n" +
".pp-on{--ft:\"YeogiOttaeJalnanGothic\",\"Malgun Gothic\",sans-serif;--fb:\"Galmuri11\",\"Malgun Gothic\",sans-serif;--ink:#4a2545;--v:#a78bfa;--vd:#5b3bb5;--vl:#d9cdfa}" + "\n" +
"body.pp-on{max-width:520px;min-height:100vh;margin:0 auto;padding-bottom:26px;background:#c2f26a url(\"https://cdn.jsdelivr.net/gh/staycute0823/pixelart23-assets@d398c7d5abba62970c387350167b190c43309d92/day/bg-day.webp\") top center/100% auto no-repeat;color:var(--ink);font-family:var(--fb);letter-spacing:0;overflow-x:hidden}" + "\n" +
"" + "\n" +
"/* 안 쓰는 것 숨기기 */" + "\n" +
".pp-on aside,.pp-on #projectActions,.pp-on .boardhead,.pp-on .foot,.pp-on .tray,.pp-on main>footer,.pp-on #quota{display:none!important}" + "\n" +
".pp-on:not([data-pp=\"5\"]) .workspace{display:none}" + "\n" +
"" + "\n" +
"/* 로고 + 무료 티켓 */" + "\n" +
".pp-on header{background:none;border:0}" + "\n" +
".pp-on header>div{width:auto;min-height:0;padding:14px 12px 0 14px;align-items:flex-start}" + "\n" +
".pp-on .brand{display:block;width:42%;gap:0}" + "\n" +
".pp-on .brand img{display:block;width:100%;height:auto}" + "\n" +
".pp-on .pp-pill{display:flex;align-items:center;gap:5px;margin:6px 4px 0 0;border:0;border-radius:0;font:400 14px/1 var(--ft);color:var(--ink);background:#fff6dc;padding:5px 10px 5px 6px;white-space:nowrap;cursor:pointer;box-shadow:-3px 0 0 #7b5bd6,3px 0 0 #7b5bd6,0 -3px 0 #7b5bd6,0 3px 0 #7b5bd6}" + "\n" +
".pp-pill img{width:26px;height:26px}" + "\n" +
".pp-on header{position:relative;z-index:5}" + "\n" +
".pp-info{position:absolute;right:14px;top:58px;width:min(78%,300px);margin:0;padding:12px 12px 10px;background:#fff;font:400 13px/1.7 var(--fb);color:var(--ink);text-align:left;word-break:keep-all;box-shadow:inset 0 0 0 3px var(--vl),-3px 0 0 #7b5bd6,3px 0 0 #7b5bd6,0 -3px 0 #7b5bd6,0 3px 0 #7b5bd6}" + "\n" +
".pp-info b{display:block;font-weight:700}" + "\n" +
"" + "\n" +
"/* 배치 */" + "\n" +
"body.pp-on main{display:block;width:auto;padding:0}" + "\n" +
".pp-scene{padding-top:27%;text-align:center}" + "\n" +
".pp-on[data-pp=\"5\"] .pp-scene{padding-top:0;margin-top:-2%;padding-left:22%}" + "\n" +
".pp-on[data-pp=\"m\"] .pp-scene{padding-top:5%}" + "\n" +
".pp-hold{position:relative;display:inline-block;width:40%;vertical-align:bottom}" + "\n" +
".pp-on[data-pp=\"5\"] .pp-hold{width:36%;margin-bottom:-4.5%;z-index:3}" + "\n" +
".pp-hold img.pp-m{width:100%;height:auto;display:block}" + "\n" +
".pp-hold img.pp-card{position:absolute;left:35%;top:48.5%;width:45%;height:33.5%;object-fit:contain}" + "\n" +
".pp-hop{animation:pp-hop 1.6s ease-in-out infinite}" + "\n" +
"@keyframes pp-hop{50%{transform:translateY(-4px)}}" + "\n" +
"" + "\n" +
"/* 대화창 */" + "\n" +
".pp-talk{position:relative;margin:38px 9.5% 0;z-index:2}" + "\n" +
".pp-on[data-pp=\"5\"] .pp-talk{margin:0 15% 0;z-index:2}" + "\n" +
".pp-on[data-pp=\"5\"] .pp-hop{animation:none}" + "\n" +
".pp-box{position:relative;background:#fff;padding:18px 10px 15px;font:700 18px/1.55 var(--fb);letter-spacing:.5px;text-align:center;white-space:pre-line;word-break:keep-all;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 7px var(--vl),-4px 0 0 #a48cf0,4px 0 0 #a48cf0,0 -4px 0 #a48cf0,0 4px 0 #a48cf0}" + "\n" +
".pp-on[data-pp=\"5\"] .pp-box{padding:18px 8px 10px;font-size:17px}" + "\n" +
".pp-name{position:absolute;top:-31px;left:8px;display:flex;align-items:center;gap:6px;background:var(--v);color:#fff;font:400 17px/1 var(--ft);padding:7px 10px 5px;-webkit-text-stroke:3px #6a48cf;paint-order:stroke fill;box-shadow:-3px 0 0 #6a48cf,3px 0 0 #6a48cf,0 -3px 0 #6a48cf,0 3px 0 #6a48cf;z-index:1}" + "\n" +
".pp-name i,.pp-sp{width:16px;height:16px;flex:none;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 7 7' shape-rendering='crispEdges'%3E%3Cpath d='M2.5 .5h2v2h2v2h-2v2h-2v-2h-2v-2h2z' fill='%23FFD84D' stroke='%237B5BD6' stroke-width='.8'/%3E%3C/svg%3E\") center/contain no-repeat}" + "\n" +
".pp-sp{position:absolute;width:20px;height:20px}" + "\n" +
".pp-sp:nth-of-type(1){left:-12px;top:-12px}.pp-sp:nth-of-type(2){right:-12px;top:-12px}.pp-sp:nth-of-type(3){left:-12px;bottom:-12px}.pp-sp:nth-of-type(4){right:-12px;bottom:-12px}" + "\n" +
"" + "\n" +
"/* 버튼 */" + "\n" +
".pp-choices{display:grid;gap:22px;margin:30px 11% 0}" + "\n" +
".pp-choices.pp-grid{grid-template-columns:1fr 1fr;gap:22px 16px;margin:28px 8% 0}" + "\n" +
".pp-choices.pp-two{grid-template-columns:1fr 1fr;gap:14px;margin:22px 6% 0}" + "\n" +
".pp-wiz .pp-c{--o:var(--vd);--f:var(--v);--hi:#c9b8ff;--lo:#8a6be8;position:relative;display:flex;align-items:center;justify-content:center;gap:12px;width:100%;min-height:66px;white-space:normal;border:4px solid var(--o);border-radius:0;padding:8px 10px 12px;font:400 26px/1.15 var(--ft);color:#fff;-webkit-text-stroke:5px #4b2e83;paint-order:stroke fill;background:linear-gradient(var(--o),var(--o)) 0 0/4px 4px no-repeat,linear-gradient(var(--o),var(--o)) 100% 0/4px 4px no-repeat,linear-gradient(var(--o),var(--o)) 0 100%/4px 4px no-repeat,linear-gradient(var(--o),var(--o)) 100% 100%/4px 4px no-repeat,linear-gradient(var(--hi),var(--hi)) 0 0/100% 5px no-repeat,linear-gradient(var(--lo),var(--lo)) 0 100%/100% 7px no-repeat,var(--f);box-shadow:none;clip-path:polygon(8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px),0 8px,4px 8px,4px 4px,8px 4px);transition:transform .08s}" + "\n" +
".pp-choices,.pp-tools,.pp-links{filter:drop-shadow(0 5px 0 rgba(75,46,131,.38))}" + "\n" +
".pp-wiz .pp-c::before{content:\"\";position:absolute;left:14px;top:12px;width:12px;height:4px;background:#fff;opacity:.85;box-shadow:-4px 4px 0 #fff}" + "\n" +
".pp-wiz .pp-c:hover{filter:brightness(1.04)}" + "\n" +
".pp-wiz .pp-c:active{transform:translateY(4px)}" + "\n" +
".pp-wiz .pp-c.pp-mint{--o:#2c8f6d;--f:#86e8bf;--hi:#c4f7e0;--lo:#5fd3a3;-webkit-text-stroke-color:#1f6b52}" + "\n" +
".pp-c img{width:46px;height:46px;flex:none}" + "\n" +
".pp-grid .pp-c{flex-direction:column;gap:2px;min-height:96px;font-size:25px;padding:8px 6px 14px}" + "\n" +
".pp-stars{display:flex;justify-content:center;height:28px}" + "\n" +
".pp-stars img{width:28px;height:28px;margin:0 -2px}" + "\n" +
".pp-two .pp-c{font-size:18px;gap:6px;padding:8px 6px 12px;-webkit-text-stroke-width:4px}" + "\n" +
".pp-two .pp-c img{width:38px;height:38px}" + "\n" +
".pp-wiz .pp-c.pp-plain{--o:#7b5bd6;--f:#fff6dc;--hi:#fff6dc;--lo:#f3e2b3;min-height:0;width:auto;justify-self:center;font-size:17px;color:var(--ink);-webkit-text-stroke:0;padding:8px 14px 9px;gap:6px;border-width:3px}" + "\n" +
".pp-wiz .pp-c.pp-plain::before{display:none}" + "\n" +
".pp-wiz .pp-c.pp-plain[aria-pressed=true]{--f:#ffe27a;--hi:#ffe27a;--lo:#f2c94c}" + "\n" +
".pp-wiz .pp-c:disabled{opacity:.45}" + "\n" +
".pp-links{display:flex;flex-wrap:wrap;justify-content:center;gap:12px 14px;margin:20px 6% 0}" + "\n" +
".pp-wiz .pp-links .pp-c{font-size:15px;padding:8px 12px 7px}" + "\n" +
".pp-wiz .pp-back{display:block;margin:20px auto 0;background:rgba(255,255,255,.75);border:0;border-radius:0;box-shadow:none;padding:5px 12px;font:700 15px var(--fb);color:#5a3f7a;text-decoration:underline}" + "\n" +
"" + "\n" +
"/* 제작 중 진행 표시 */" + "\n" +
".pp-prog{display:grid;grid-template-columns:repeat(10,1fr);gap:0;margin:32px 11% 0;padding:6px;background:#efe9ff;box-shadow:-4px 0 0 #7b5bd6,4px 0 0 #7b5bd6,0 -4px 0 #7b5bd6,0 4px 0 #7b5bd6}" + "\n" +
".pp-prog i{height:34px;background:#d9cdfa;box-shadow:inset -2px 0 0 #efe9ff}" + "\n" +
".pp-prog i.on{background:#ff8fc4;box-shadow:inset -2px 0 0 #efe9ff,inset 0 6px 0 #ffb8dc,inset 5px 5px 0 -2px #fff}" + "\n" +
"" + "\n" +
"/* 완성 카드 */" + "\n" +
".pp-on .workspace{margin:-4px 8% 0;position:relative;z-index:1}" + "\n" +
".pp-on article{border:0;border-radius:0;background:#fff;overflow:visible;position:relative;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 7px var(--vl),-4px 0 0 #a48cf0,4px 0 0 #a48cf0,0 -4px 0 #a48cf0,0 4px 0 #a48cf0}" + "\n" +
".pp-on .stage{height:auto;aspect-ratio:210/297;border:0;padding:8px;margin:7px;background:#fff}" + "\n" +
".pp-on #board{pointer-events:none;cursor:default;box-shadow:none}" + "\n" +
".pp-zoom{position:absolute;right:16px;bottom:16px;width:48px;height:48px;padding:0;border:0;border-radius:0;background:#efe9ff;box-shadow:-3px 0 0 #a48cf0,3px 0 0 #a48cf0,0 -3px 0 #a48cf0,0 3px 0 #a48cf0;z-index:2}" + "\n" +
".pp-zoom img{width:36px;height:36px;display:block;margin:auto}" + "\n" +
"" + "\n" +
"/* 남길 곳 칠하기 */" + "\n" +
".pp-edit{display:inline-block;max-width:86%;background:#fff;padding:7px;line-height:0;box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 7px var(--vl),-4px 0 0 #a48cf0,4px 0 0 #a48cf0,0 -4px 0 #a48cf0,0 4px 0 #a48cf0}" + "\n" +
".pp-edit canvas{display:block;max-width:100%;max-height:56vh;height:auto;touch-action:none;cursor:crosshair}" + "\n" +
".pp-tools{display:grid;grid-template-columns:repeat(4,1fr);gap:14px 8px;margin:22px 5% 0}" + "\n" +
".pp-wiz .pp-tools .pp-c{font-size:14px;padding:8px 2px 9px}" + "\n" +
".pp-brush{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:14px;font:700 16px var(--fb);color:#5a3f7a}" + "\n" +
".pp-brush>span{background:rgba(255,255,255,.75);padding:2px 8px}" + "\n" +
".pp-wiz .pp-brush .pp-dot{width:46px;height:46px;padding:0}" + "\n" +
".pp-dot i{display:block;flex:none;border-radius:50%;background:var(--ink)}" + "\n" +
"" + "\n" +
".pp-on .partner{background:none;margin:30px 4% 0;padding:0;display:flex;flex-direction:column-reverse}" + "\n" +
".pp-on .partner p{font:400 10px/1.5 var(--fb);color:#4d5c2a;margin:8px auto 0}" + "\n" +
".pp-copy{font:400 10px/1.5 var(--fb);color:#4d5c2a;text-align:center;margin:6px 0 0}" + "\n" +
".pp-busy .pp-choices,.pp-busy .pp-tools,.pp-busy .pp-back,.pp-busy .pp-links{opacity:.45;pointer-events:none}" + "\n" +
".pp-pop{animation:pp-pop .22s steps(3)}" + "\n" +
"@keyframes pp-pop{from{transform:scale(.94);opacity:.5}}" + "\n" +
"" + "\n" +
"/* 기존 확인 창도 같은 느낌으로 */" + "\n" +
".pp-on dialog{border:0;border-radius:0;font-family:var(--fb);box-shadow:inset 0 0 0 4px #fff,inset 0 0 0 7px var(--vl),-4px 0 0 #a48cf0,4px 0 0 #a48cf0,0 -4px 0 #a48cf0,0 4px 0 #a48cf0}" + "\n" +
".pp-on dialog button{border:0;border-radius:0;box-shadow:-3px 0 0 var(--vd),3px 0 0 var(--vd),0 -3px 0 var(--vd),0 3px 0 var(--vd)}" + "\n" +
".pp-on .primary{background:var(--v);color:#fff}" + "\n" +
".pp-on #toast{background:#4b2e83;border-radius:0;font:700 15px var(--fb)}" + "\n" +
".pp-on input[type=checkbox]{accent-color:var(--v)}" + "\n" +
"@media(max-width:400px){.pp-box{font-size:17px}.pp-wiz .pp-c{font-size:23px}.pp-grid .pp-c{font-size:22px}.pp-two .pp-c{font-size:16px}.pp-two .pp-c img{width:32px;height:32px}.pp-pill{font-size:12px}.pp-pill img{width:22px;height:22px}.pp-on[data-pp=\"5\"] .pp-box{font-size:16px}.pp-wiz .pp-tools .pp-c{font-size:13px}}" + "\n" +
"@media(prefers-reduced-motion:reduce){.pp-hop,.pp-pop{animation:none}}" + "\n" +
"}" + "\n" +
"</style>" + "\n" +
"<script>" + "\n" +
"(function(){" + "\n" +
"  if(window.__ppWizard)return;" + "\n" +
"  /* 기존 편집기의 기능을 그대로 빌려 씁니다. 없으면 아무것도 바꾸지 않습니다. */" + "\n" +
"  try{if(typeof ingest!=='function'||typeof convert!=='function'||typeof sync!=='function'||!Array.isArray(pages))return;}catch(e){return;}" + "\n" +
"  window.__ppWizard=1;" + "\n" +
"  var E=function(id){return document.getElementById(id)};" + "\n" +
"  var IMG='https://cdn.jsdelivr.net/gh/staycute0823/pixelart23-assets@d398c7d5abba62970c387350167b190c43309d92/day/';                                     /* 그림 파일 위치 */" + "\n" +
"  var NAME='픽셀아트 만들기';" + "\n" +
"  var COUNTS=[4,6,8,10],SIZES=[24,32,40,48],PHOTO=[48,64,72,80]; /* 난이도별 색 수 · 긴 쪽 칸 수(그림 / 사진) */" + "\n" +
"  var LV=['아주 쉬움','쉬움','보통','어려움'];" + "\n" +
"  var MP='https://cdn.jsdelivr.net/npm/@mediapipe/selfie_segmentation@0.1.1675465747/';" + "\n" +
"  var PINK='#ff5984';" + "\n" +
"  var file=null,cutFile=null,url=null,level=1,busy=false,seg=null,isPhoto=false,bump=0,ed=null,zoomed=false;" + "\n" +
"  function ic(n){return '<img src=\"'+IMG+'i-'+n+'.webp\" alt=\"\" draggable=\"false\">';}" + "\n" +
"  function cat(n,card){return '<div class=\"pp-hold pp-hop\"><img class=\"pp-m\" src=\"'+IMG+'m-'+n+'.webp\" alt=\"\" draggable=\"false\">'+(card?'<img class=\"pp-card\" alt=\"고른 그림\" src=\"'+card+'\">':'')+'</div>';}" + "\n" +
"" + "\n" +
"  /* ---------- 화면 뼈대 ---------- */" + "\n" +
"  document.title=NAME+'!';" + "\n" +
"  var fav=document.createElement('link');fav.rel='icon';fav.href=IMG+'favicon.png';document.head.appendChild(fav);" + "\n" +
"  var wiz=document.createElement('section');wiz.className='pp-wiz';" + "\n" +
"  wiz.innerHTML='<div class=\"pp-scene\"></div><div class=\"pp-talk\"><span class=\"pp-name\"><i></i>뭉치<i></i></span><div class=\"pp-box\"><span class=\"pp-sp\"></span><span class=\"pp-sp\"></span><span class=\"pp-sp\"></span><span class=\"pp-sp\"></span><span class=\"pp-text\" role=\"status\"></span></div></div><div class=\"pp-slot\"></div><div class=\"pp-choices\"></div><p class=\"pp-copy\">© 2026 픽셀아트 만들기</p>';" + "\n" +
"  var pick=document.createElement('input');pick.type='file';pick.accept='image/*';pick.hidden=true;wiz.appendChild(pick);" + "\n" +
"  var main=document.querySelector('main'),ws=document.querySelector('.workspace');" + "\n" +
"  main.appendChild(wiz);wiz.querySelector('.pp-slot').appendChild(ws);" + "\n" +
"  var ad=document.querySelector('.partner'),copy=wiz.querySelector('.pp-copy');if(ad)wiz.insertBefore(ad,copy);" + "\n" +
"  var zb=document.createElement('button');zb.type='button';zb.className='pp-zoom';zb.setAttribute('aria-label','크게 보기');zb.innerHTML=ic('zoom');" + "\n" +
"  zb.onclick=function(){zoomed=!zoomed;if(zoomed){E('plus').click();E('plus').click();}else E('zoom').click();};" + "\n" +
"  ws.querySelector('article').appendChild(zb);" + "\n" +
"  var scene=wiz.querySelector('.pp-scene'),text=wiz.querySelector('.pp-text'),choices=wiz.querySelector('.pp-choices');" + "\n" +
"  var brand=document.querySelector('.brand');if(brand)brand.innerHTML='<img src=\"'+IMG+'logo.webp\" alt=\"'+NAME+'!\">';" + "\n" +
"  var pill=document.createElement('button');pill.type='button';pill.className='pp-pill';pill.setAttribute('aria-expanded','false');document.querySelector('header>div').appendChild(pill);" + "\n" +
"  var info=document.createElement('p');info.className='pp-info';info.hidden=true;info.innerHTML='<b>· 그림은 내 기기 안에서만 바뀌어요.</b><b>· 같은 도안은 다시 뽑아도 무료예요.</b><b>· 10장 3,000원 이용권은 준비 중이에요.</b>';document.querySelector('header').appendChild(info);" + "\n" +
"  pill.onclick=function(e){e.stopPropagation();info.hidden=!info.hidden;pill.setAttribute('aria-expanded',!info.hidden);};document.addEventListener('click',function(){info.hidden=true;pill.setAttribute('aria-expanded','false');});" + "\n" +
"  function left(){var q=/(\\d+)장 남음/.exec(E('quota').textContent);pill.innerHTML=ic('ticket')+'<span>'+(q?'무료 '+q[1]+'장 남음':'무료 체험')+'</span>';}" + "\n" +
"  left();new MutationObserver(left).observe(E('quota'),{childList:true,characterData:true,subtree:true});" + "\n" +
"  document.documentElement.classList.add('pp-html');document.body.classList.add('pp-on');" + "\n" +
"" + "\n" +
"  function btn(icon,label,fn,cls){" + "\n" +
"    var b=document.createElement('button');b.type='button';b.className='pp-c'+(cls?' '+cls:'');" + "\n" +
"    b.innerHTML=(icon?ic(icon):'')+'<span>'+label+'</span>';" + "\n" +
"    b.onclick=fn;return b;" + "\n" +
"  }" + "\n" +
"  function back(label,fn){var b=document.createElement('button');b.type='button';b.className='pp-back';b.textContent=label;b.onclick=fn;return b;}" + "\n" +
"  function setBusy(on,say){busy=on;wiz.classList.toggle('pp-busy',on);if(say)text.textContent=say;}" + "\n" +
"" + "\n" +
"  function go(step,say,sad){" + "\n" +
"    wiz.dataset.step=step;document.body.dataset.pp=step;" + "\n" +
"    scene.replaceChildren();choices.replaceChildren();choices.className='pp-choices';" + "\n" +
"    wiz.querySelectorAll('.pp-back,.pp-tools,.pp-prog,.pp-links').forEach(function(x){x.remove();});" + "\n" +
"    if(step===1){" + "\n" +
"      scene.innerHTML=cat(sad?'sorry':'hello');" + "\n" +
"      text.textContent=say||'안녕! 나는 뭉치야.\\n그림이나 사진을 골라 줘!\\n숫자 색칠 도안으로 바꿔 줄게.';" + "\n" +
"      choices.append(btn('pic','그림 고르기',function(){pick.click();}));" + "\n" +
"    }" + "\n" +
"    if(step===2){" + "\n" +
"      scene.innerHTML=cat(sad?'sorry':'card',sad?'':url);" + "\n" +
"      text.textContent=say||'그림을 그대로 쓸까?';" + "\n" +
"      choices.append(btn('pic','그대로 쓸래',function(){cutFile=null;isPhoto=false;go(3);}),btn('person','배경 없앨래',startCut,'pp-mint'));" + "\n" +
"      choices.after(back('← 다른 그림 고르기',function(){go(1);}));" + "\n" +
"    }" + "\n" +
"    if(step==='m'){" + "\n" +
"      var box=document.createElement('div');box.className='pp-edit';box.append(ed.view);scene.append(box);" + "\n" +
"      text.textContent=say||'분홍색 부분만 남길게.\\n\\'색 지우기\\'로 콕 누르면\\n비슷한 색이 한 번에 지워져!';" + "\n" +
"      var tools=document.createElement('div');tools.className='pp-tools';" + "\n" +
"      var add=btn('','칠하기',function(){ed.tool='add';mark();},'pp-plain'),del=btn('','지우기',function(){ed.tool='del';mark();},'pp-plain');" + "\n" +
"      var dots=[10,18,28].map(function(px,i){var b=btn('','',function(){ed.size=i;mark();},'pp-plain pp-dot');b.innerHTML='<i style=\"width:'+px+'px;height:'+px+'px\"></i>';b.setAttribute('aria-label',['가는 붓','보통 붓','굵은 붓'][i]);return b;});" + "\n" +
"      var wand=btn('','색 지우기',function(){ed.tool='wand';mark();},'pp-plain');" + "\n" +
"      var un=btn('','되돌리기',function(){if(ed.undo.length){ed.mx.putImageData(ed.undo.pop(),0,0);redraw();mark();}},'pp-plain');" + "\n" +
"      var mark=function(){add.setAttribute('aria-pressed',ed.tool==='add');del.setAttribute('aria-pressed',ed.tool==='del');wand.setAttribute('aria-pressed',ed.tool==='wand');dots.forEach(function(b,i){b.setAttribute('aria-pressed',ed.size===i);});un.disabled=!ed.undo.length;};" + "\n" +
"      [add,del,wand,un].forEach(function(b){b.style.width='100%';});" + "\n" +
"      var br=document.createElement('div');br.className='pp-brush';var lab=document.createElement('span');lab.textContent='붓 굵기';br.append(lab,dots[0],dots[1],dots[2]);ed.mark=mark;tools.append(add,del,wand,un,br);wiz.querySelector('.pp-talk').after(tools);mark();" + "\n" +
"      choices.append(btn('check','다 됐어!',finishCut));" + "\n" +
"      choices.after(back('← 앞으로',function(){go(2);}));" + "\n" +
"    }" + "\n" +
"    if(step===3){" + "\n" +
"      scene.innerHTML=cat('question');" + "\n" +
"      text.textContent=say||'색칠 난이도는 어떻게 할까?';" + "\n" +
"      choices.className='pp-choices pp-grid';" + "\n" +
"      LV.forEach(function(v,i){" + "\n" +
"        var b=btn('',v,function(){level=i;bump=0;make();});" + "\n" +
"        var st=document.createElement('span');st.className='pp-stars';st.innerHTML=new Array(i+2).join(ic('star'));b.prepend(st);" + "\n" +
"        b.setAttribute('aria-label',v+' · '+COUNTS[i]+'색');choices.append(b);" + "\n" +
"      });" + "\n" +
"      choices.after(back('← 다른 그림 고르기',function(){go(1);}));" + "\n" +
"    }" + "\n" +
"    if(step===4){" + "\n" +
"      scene.innerHTML=cat('drawing');" + "\n" +
"      text.textContent=say||'슥삭슥삭! 조금만 기다려 줘!';" + "\n" +
"      var pr=document.createElement('div');pr.className='pp-prog';pr.innerHTML=new Array(11).join('<i></i>');wiz.querySelector('.pp-talk').after(pr);" + "\n" +
"    }" + "\n" +
"    if(step===5){" + "\n" +
"      scene.innerHTML=cat('complete');" + "\n" +
"      text.textContent=say||'짜잔! 도안이 완성됐어!';" + "\n" +
"      zoomed=false;E('preview').click();" + "\n" +
"      choices.className='pp-choices pp-two';" + "\n" +
"      choices.append(btn('print','출력하기',doPrint),btn('down','PDF저장',doPdf));" + "\n" +
"      var links=document.createElement('div');links.className='pp-links';" + "\n" +
"      var more=btn('','더 또렷하게',function(){bump+=8;applyLevel();upd();},'pp-plain'),less=btn('','더 큼직하게',function(){bump-=8;applyLevel();upd();},'pp-plain');" + "\n" +
"      var upd=function(){var n=cells();more.disabled=n>=80;less.disabled=n<=16;zoomed=false;};" + "\n" +
"      links.append(btn('','↻ 처음부터 다시 만들기',function(){go(1);},'pp-plain'),btn('','난이도 바꾸기',function(){go(3);},'pp-plain'),btn('',cutFile?'배경 다시 지우기':'배경 없애기',startCut,'pp-plain'),more,less);upd();" + "\n" +
"      choices.after(links);" + "\n" +
"    }" + "\n" +
"    var box2=wiz.querySelector('.pp-box');box2.classList.remove('pp-pop');void wiz.offsetWidth;box2.classList.add('pp-pop');" + "\n" +
"    if(step===5||step==='m')window.scrollTo({top:0,behavior:'smooth'});" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 그림 받기 ---------- */" + "\n" +
"  function take(f){" + "\n" +
"    if(busy||!f)return;" + "\n" +
"    if(!/^image\\//.test(f.type)){go(1,'앗, 이건 그림 파일이 아닌 것 같아.\\nJPG나 PNG로 다시 골라 줄래?',true);return;}" + "\n" +
"    file=f;cutFile=null;bump=0;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(f);go(2);" + "\n" +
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
"  function progress(ms){" + "\n" +
"    return new Promise(function(ok){var cellsEl=wiz.querySelectorAll('.pp-prog i'),i=0,t=setInterval(function(){if(i<cellsEl.length)cellsEl[i++].className='on';else{clearInterval(t);ok();}},ms/10);});" + "\n" +
"  }" + "\n" +
"  async function make(){" + "\n" +
"    if(busy)return;busy=true;go(4);" + "\n" +
"    try{await Promise.all([feed(cutFile||file),progress(1200)]);busy=false;go(5);}" + "\n" +
"    catch(err){busy=false;go(1,'앗, 이 그림은 열 수가 없어.\\n다른 그림으로 해 볼까?',true);}" + "\n" +
"  }" + "\n" +
"  async function startCut(){" + "\n" +
"    if(busy)return;" + "\n" +
"    setBusy(true,'배경을 지우는 중…\\n처음엔 조금 걸릴 수 있어!');" + "\n" +
"    var photo,keep=null,kind='none';" + "\n" +
"    try{photo=await toCanvas(file);}" + "\n" +
"    catch(err){setBusy(false);go(1,'앗, 이 그림은 열 수가 없어.\\n다른 그림으로 해 볼까?',true);return;}" + "\n" +
"    var k=Math.min(1,512/Math.max(photo.width,photo.height)),w=Math.max(1,Math.round(photo.width*k)),h=Math.max(1,Math.round(photo.height*k));" + "\n" +
"    var sc=document.createElement('canvas');sc.width=w;sc.height=h;var sx=sc.getContext('2d',{willReadFrequently:true});" + "\n" +
"    sx.drawImage(photo,0,0,w,h);var px=sx.getImageData(0,0,w,h).data;" + "\n" +
"    try{                                        /* 1) 사람이 있으면 사람만 */" + "\n" +
"      var auto=await findPerson(photo);sx.clearRect(0,0,w,h);sx.drawImage(auto,0,0,w,h);" + "\n" +
"      var d=sx.getImageData(0,0,w,h).data,a=new Uint8Array(w*h),hit=0;" + "\n" +
"      for(var i=0;i<a.length;i++){var v=(d[i*4+3]===255?d[i*4]:d[i*4+3])/255;if(v>.55){a[i]=1;hit++;}}" + "\n" +
"      if(hit>=a.length*.02){keep=tidy(a,w,h,Math.max(1,Math.round(Math.max(w,h)*.004)));kind='person';}" + "\n" +
"    }catch(err){}" + "\n" +
"    if(!keep){keep=plainBg(px,w,h);if(keep)kind='plain';}   /* 2) 사람이 없으면 한 가지 색 바탕 지우기 */" + "\n" +
"    if(!keep){keep=new Uint8Array(w*h);keep.fill(1);}       /* 3) 그래도 안 되면 전부 남겨 두고 직접 지우기 */" + "\n" +
"    isPhoto=kind!=='plain';" + "\n" +
"    openEditor(photo,keep,px,w,h);setBusy(false);" + "\n" +
"    go('m',kind==='person'?'':kind==='plain'?'바탕을 지워 봤어.\\n더 칠하거나 지워서 고쳐 줘!':'자동으로는 못 지웠어.\\n\\'색 지우기\\'로 바탕을 콕 눌러 줘!');" + "\n" +
"  }" + "\n" +
"  /* 가장자리를 살짝 깎고, 떨어져 있는 작은 조각을 버린다 */" + "\n" +
"  function tidy(a,w,h,r){" + "\n" +
"    var b=new Uint8Array(a.length),x,y,i,ok,t;" + "\n" +
"    for(y=0;y<h;y++)for(x=0;x<w;x++){ok=1;for(i=-r;i<=r&&ok;i++){t=x+i;if(t>=0&&t<w&&!a[y*w+t])ok=0;}b[y*w+x]=ok;}" + "\n" +
"    for(y=0;y<h;y++)for(x=0;x<w;x++){ok=1;for(i=-r;i<=r&&ok;i++){t=y+i;if(t>=0&&t<h&&!b[t*w+x])ok=0;}a[y*w+x]=ok;}" + "\n" +
"    var lab=new Int32Array(a.length),sizes=[0],n=0,st=[];" + "\n" +
"    for(i=0;i<a.length;i++)if(a[i]&&!lab[i]){n++;var cnt=0;st.push(i);lab[i]=n;" + "\n" +
"      while(st.length){var q=st.pop(),qx=q%w;cnt++;" + "\n" +
"        if(qx&&a[q-1]&&!lab[q-1]){lab[q-1]=n;st.push(q-1);}if(qx<w-1&&a[q+1]&&!lab[q+1]){lab[q+1]=n;st.push(q+1);}" + "\n" +
"        if(q>=w&&a[q-w]&&!lab[q-w]){lab[q-w]=n;st.push(q-w);}if(q<a.length-w&&a[q+w]&&!lab[q+w]){lab[q+w]=n;st.push(q+w);}}" + "\n" +
"      sizes.push(cnt);}" + "\n" +
"    var big=Math.max.apply(null,sizes);for(i=0;i<a.length;i++)if(a[i]&&sizes[lab[i]]<big*.05)a[i]=0;" + "\n" +
"    return a;" + "\n" +
"  }" + "\n" +
"  function near(px,i,j,T){return Math.abs(px[i*4]-px[j*4])+Math.abs(px[i*4+1]-px[j*4+1])+Math.abs(px[i*4+2]-px[j*4+2])<=T;}" + "\n" +
"  /* 테두리 색이 거의 한 가지일 때, 테두리에서 이어진 비슷한 색을 바탕으로 보고 지운다 */" + "\n" +
"  function plainBg(px,w,h){" + "\n" +
"    var edge=[],x,y,i,m=[0,0,0];" + "\n" +
"    for(x=0;x<w;x++)edge.push(x,(h-1)*w+x);for(y=0;y<h;y++)edge.push(y*w,y*w+w-1);" + "\n" +
"    edge.forEach(function(e){m[0]+=px[e*4];m[1]+=px[e*4+1];m[2]+=px[e*4+2];});m=m.map(function(v){return v/edge.length;});" + "\n" +
"    function far(e){return Math.abs(px[e*4]-m[0])+Math.abs(px[e*4+1]-m[1])+Math.abs(px[e*4+2]-m[2]);}" + "\n" +
"    if(edge.filter(function(e){return far(e)<=60;}).length<edge.length*.7)return null;" + "\n" +
"    var keep=new Uint8Array(w*h);keep.fill(1);var st=[],gone=0;" + "\n" +
"    edge.forEach(function(e){if(keep[e]&&far(e)<=60){keep[e]=0;st.push(e);}});" + "\n" +
"    while(st.length){var q=st.pop(),qx=q%w;gone++;" + "\n" +
"      [qx?q-1:-1,qx<w-1?q+1:-1,q-w,q+w].forEach(function(j){if(j>=0&&j<keep.length&&keep[j]&&near(px,q,j,24)&&far(j)<=120){keep[j]=0;st.push(j);}});}" + "\n" +
"    return gone<keep.length*.05||gone>keep.length*.97?null:keep;" + "\n" +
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
"  function openEditor(photo,keep,px,w,h){" + "\n" +
"    var mc=document.createElement('canvas');mc.width=w;mc.height=h;" + "\n" +
"    var mx=mc.getContext('2d',{willReadFrequently:true}),id=mx.createImageData(w,h),d=id.data;" + "\n" +
"    for(var i=0;i<keep.length;i++){d[i*4]=255;d[i*4+1]=89;d[i*4+2]=132;d[i*4+3]=keep[i]?255:0;}" + "\n" +
"    mx.putImageData(id,0,0);" + "\n" +
"    var view=document.createElement('canvas');view.width=photo.width;view.height=photo.height;" + "\n" +
"    ed={photo:photo,mask:mc,mx:mx,px:px,view:view,vx:view.getContext('2d'),tool:'add',size:1,undo:[],last:null};" + "\n" +
"    view.onpointerdown=function(e){" + "\n" +
"      if(!e.isPrimary)return;view.setPointerCapture(e.pointerId);" + "\n" +
"      ed.undo.push(mx.getImageData(0,0,mc.width,mc.height));if(ed.undo.length>8)ed.undo.shift();" + "\n" +
"      ed.last=null;if(ed.tool==='wand')zap(e);else dab(e);if(ed.mark)ed.mark();" + "\n" +
"    };" + "\n" +
"    view.onpointermove=function(e){if(ed.last&&e.isPrimary)dab(e);};" + "\n" +
"    view.onlostpointercapture=function(){ed.last=null;};" + "\n" +
"    redraw();" + "\n" +
"  }" + "\n" +
"  /* 색 지우기: 누른 곳과 이어진 비슷한 색을 한 번에 지운다 */" + "\n" +
"  function zap(e){" + "\n" +
"    var b=ed.view.getBoundingClientRect(),w=ed.mask.width,h=ed.mask.height,x=Math.min(w-1,Math.max(0,Math.floor((e.clientX-b.left)/b.width*w))),y=Math.min(h-1,Math.max(0,Math.floor((e.clientY-b.top)/b.height*h)));" + "\n" +
"    var id=ed.mx.getImageData(0,0,w,h),d=id.data,px=ed.px,s0=y*w+x,seen=new Uint8Array(w*h),st=[s0];seen[s0]=1;" + "\n" +
"    while(st.length){var q=st.pop(),qx=q%w;d[q*4+3]=0;" + "\n" +
"      [qx?q-1:-1,qx<w-1?q+1:-1,q-w,q+w].forEach(function(j){if(j>=0&&j<seen.length&&!seen[j]&&near(px,s0,j,54)&&near(px,q,j,30)){seen[j]=1;st.push(j);}});}" + "\n" +
"    ed.mx.putImageData(id,0,0);redraw();" + "\n" +
"  }" + "\n" +
"  function dab(e){" + "\n" +
"    var b=ed.view.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*ed.mask.width,y=(e.clientY-b.top)/b.height*ed.mask.height,mx=ed.mx,a=ed.last||[x,y];" + "\n" +
"    mx.globalCompositeOperation=ed.tool==='add'?'source-over':'destination-out';" + "\n" +
"    mx.strokeStyle=PINK;mx.lineCap=mx.lineJoin='round';mx.lineWidth=Math.max(ed.mask.width,ed.mask.height)*[.03,.065,.12][ed.size];" + "\n" +
"    mx.beginPath();mx.moveTo(a[0],a[1]);mx.lineTo(x+.01,y+.01);mx.stroke();mx.globalCompositeOperation='source-over';" + "\n" +
"    ed.last=[x,y];redraw();" + "\n" +
"  }" + "\n" +
"  function redraw(){" + "\n" +
"    var v=ed.vx,w=ed.view.width,h=ed.view.height;" + "\n" +
"    v.globalAlpha=1;v.drawImage(ed.photo,0,0);v.fillStyle='rgba(255,255,255,.45)';v.fillRect(0,0,w,h);" + "\n" +
"    var t=redraw.t||(redraw.t=document.createElement('canvas'));if(t.width!==w||t.height!==h){t.width=w;t.height=h;}var tx=t.getContext('2d');tx.globalCompositeOperation='source-over';tx.clearRect(0,0,w,h);" + "\n" +
"    tx.drawImage(ed.mask,0,0,w,h);tx.globalCompositeOperation='source-in';tx.drawImage(ed.photo,0,0);" + "\n" +
"    v.drawImage(t,0,0);v.globalAlpha=.4;v.drawImage(ed.mask,0,0,w,h);v.globalAlpha=1;" + "\n" +
"  }" + "\n" +
"  async function finishCut(){" + "\n" +
"    if(busy)return;" + "\n" +
"    var d=ed.mx.getImageData(0,0,ed.mask.width,ed.mask.height).data,hit=0;" + "\n" +
"    var mw=ed.mask.width,mh=ed.mask.height,x0=mw,y0=mh,x1=0,y1=0;" + "\n" +
"    for(var i=3;i<d.length;i+=4)if(d[i]>127){hit++;var q=(i-3)/4,qx=q%mw,qy=(q-qx)/mw;if(qx<x0)x0=qx;if(qx>x1)x1=qx;if(qy<y0)y0=qy;if(qy>y1)y1=qy;}" + "\n" +
"    if(hit<d.length/4*.01){text.textContent='남길 곳을 분홍색으로 칠해 줘!';return;}" + "\n" +
"    /* 칠한 곳만 딱 맞게 잘라서 도안 칸을 크게 쓴다 */" + "\n" +
"    var f=ed.photo.width/mw,pad=2,cx=Math.max(0,x0-pad)*f,cy=Math.max(0,y0-pad)*f,cw=Math.min(mw,x1+1+pad)*f-cx,ch=Math.min(mh,y1+1+pad)*f-cy;" + "\n" +
"    var o=document.createElement('canvas');o.width=Math.max(1,Math.round(cw));o.height=Math.max(1,Math.round(ch));var x=o.getContext('2d');" + "\n" +
"    x.drawImage(ed.mask,-cx,-cy,ed.photo.width,ed.photo.height);x.globalCompositeOperation='source-in';x.drawImage(ed.photo,-cx,-cy);" + "\n" +
"    var blob=await new Promise(function(ok){o.toBlob(ok,'image/png');});" + "\n" +
"    cutFile=new File([blob],(file.name||'사진').replace(/\\.[^.]+$/,'')+'.png',{type:'image/png'});" + "\n" +
"    go(3);" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- 받기: 기존 인쇄 · PDF 기능을 한 번에 실행 ---------- */" + "\n" +
"  function doPrint(){E('printer').click();E('doPrint').click();}" + "\n" +
"  async function doPdf(){" + "\n" +
"    if(busy)return;" + "\n" +
"    var commit=plan([p]);if(!commit)return;" + "\n" +
"    setBusy(true);" + "\n" +
"    try{" + "\n" +
"      var c=document.createElement('canvas'),imgs=[],fns=[sheet,finished];" + "\n" +
"      for(var i=0;i<fns.length;i++){fns[i](c,p,2480);var jpg=await new Promise(function(ok){c.toBlob(ok,'image/jpeg',.95);});if(!jpg)throw Error();imgs.push(jpg);}" + "\n" +
"      var pdf=packagePDF(imgs);commit();getFile(pdf,NAME+'-'+(p.title||'도안')+'.pdf');" + "\n" +
"      msg('PDF를 만들었어요. 1쪽은 숫자 도안, 2쪽은 완성 그림이에요.');" + "\n" +
"    }catch(err){msg('PDF를 만들지 못했어요. 다시 시도해 주세요.');}" + "\n" +
"    setBusy(false);" + "\n" +
"  }" + "\n" +
"" + "\n" +
"  /* ---------- A4 도안: 색칠 칸을 크게, 숫자는 연하게, 사이트 이름과 주소 표시 ---------- */" + "\n" +
"  var NAMES={'연민트':'91c1b0','자주':'9d306f','진보라':'482f60','연하늘':'cae2fc','진갈색':'714230','갈색':'b17655','살구색':'ffccac','연분홍':'ffccdc','분홍':'ff89b3','진분홍':'e03484','빨강':'ef3848','주황':'ff932f','노랑':'ffdc4d','연노랑':'fff1a4','연두':'a9dc68','초록':'47a85d','진초록':'1d6551','민트':'76dfc2','청록':'259898','하늘색':'abdffc','파랑':'447ef4','남색':'233f80','보라':'865bc6','연보라':'c5b2fa','검정':'1c1722','회색':'93929b','진회색':'505060','연회색':'d9d7d9','흰색':'ffffff','베이지':'e1c7a2'},NK=Object.keys(NAMES);" + "\n" +
"  function sheetPage(c,width){" + "\n" +
"    c.width=width;c.height=Math.round(width*297/210);var ctx=c.getContext('2d');ctx.scale(width/210,width/210);" + "\n" +
"    ctx.fillStyle='#fff';ctx.fillRect(0,0,210,297);" + "\n" +
"    function tx(t,x,y,size,color,bold,align,max){ctx.font=(bold?'bold ':'')+size+'px \"Malgun Gothic\",Arial,sans-serif';ctx.textAlign=align||'left';ctx.fillStyle=color||'#302a45';ctx.fillText(t,x,y,max||200);}" + "\n" +
"    tx(NAME+'  ·  '+location.host,105,293,3.1,'#7752b6',true,'center');" + "\n" +
"    return {ctx:ctx,tx:tx};" + "\n" +
"  }" + "\n" +
"  /* 2쪽: 다 칠하면 이렇게 돼요 (완성 그림을 종이 가득) */" + "\n" +
"  function finished(c,r,width){" + "\n" +
"    var g=sheetPage(c,width),ctx=g.ctx,tx=g.tx;" + "\n" +
"    tx((r.title||'나만의 그림')+'  ·  완성 그림',10,12.5,6,'#302a45',true,'left',190);" + "\n" +
"    tx('다 칠하면 이런 그림이 돼요. 색칠할 때 옆에 두고 보세요.',10,17.6,2.9,'#5a5170',false);" + "\n" +
"    var top=23,bottom=287.5,d=Math.min(194/r.w,(bottom-top)/r.h),x=(210-r.w*d)/2,y=top+(bottom-top-r.h*d)/2;" + "\n" +
"    paint(ctx,r,x,y,d);mesh(ctx,x,y,d,r,'rgba(90,80,110,.2)',Math.min(.15,d*.05));" + "\n" +
"    ctx.strokeStyle='#625c70';ctx.lineWidth=.25;ctx.strokeRect(x,y,d*r.w,d*r.h);" + "\n" +
"  }" + "\n" +
"  sheet=function(c,r,width){" + "\n" +
"    var g=sheetPage(c,width),ctx=g.ctx,tx=g.tx;" + "\n" +
"    tx(r.title||'나만의 그림',10,12.5,6,'#302a45',true,'left',112);" + "\n" +
"    tx('숫자에 맞춰 색칠해요. 빈칸은 흰색으로 남겨 주세요.',10,17.6,2.9,'#5a5170',false);" + "\n" +
"    var ex=23,k=Math.min(ex/r.w,ex/r.h);paint(ctx,r,188.5-r.w*k/2,17.5-r.h*k/2,k);" + "\n" +
"    var n=r.pal.length,cols=n>12?7:6,space=160/cols,rows=Math.ceil(n/cols),rh=5.7;" + "\n" +
"    r.pal.forEach(function(color,i){" + "\n" +
"      var x=12+i%cols*space,y=23.6+Math.floor(i/cols)*rh;" + "\n" +
"      ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,y,2.1,0,Math.PI*2);ctx.fill();ctx.lineWidth=.16;ctx.strokeStyle='#c7c1cf';ctx.stroke();" + "\n" +
"      var cv=rgb(color),near=NK.slice().sort(function(a,b){return dist(cv,rgb('#'+NAMES[a]))-dist(cv,rgb('#'+NAMES[b]));})[0];" + "\n" +
"      tx(i+1,x+3.4,y+1.2,3.4,'#302a45',true);tx(near,x+8.6,y+1.05,2.7,'#484154',false,'left',space-10);" + "\n" +
"    });" + "\n" +
"    var top=Math.max(32.5,23.6+(rows-1)*rh+5),bottom=287.5,d=Math.min(194/r.w,(bottom-top)/r.h),x=(210-r.w*d)/2,y=top+(bottom-top-r.h*d)/2;" + "\n" +
"    mesh(ctx,x,y,d,r,'#aaa5b6',Math.min(.17,d*.055));" + "\n" +
"    ctx.strokeStyle='#625c70';ctx.lineWidth=.25;ctx.strokeRect(x,y,d*r.w,d*r.h);" + "\n" +
"    r.a.forEach(function(v,i){if(!v)return;var s=Math.min(3.7,d*(v>9?.55:.65));tx(v,x+(i%r.w+.5)*d,y+(Math.floor(i/r.w)+.5)*d+s*.35,s,'#b4b0bf',false,'center',d*.91);});" + "\n" +
"  };" + "\n" +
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

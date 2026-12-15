const sheet=document.createElement('style')
sheet.textContent=`
html:root{--bg:#f6f7fc;--card:#fff;--ink:#1e2039;--sub:#60657d;--line:#e1e3ed;--muted:#f2f3f9;--accent:#6446df;--tint:#f8f7ff;--dash:#c6bdf9;--shadow:0 6px 24px #26204908,0 1px 3px #26204906;--dot:#e6e2fb}
html[theme=dark]{--bg:#12131f;--card:#1d1e30;--ink:#f6f5ff;--sub:#bbbdd4;--line:#363951;--muted:#282a40;--accent:#b7a7ff;--tint:#22213a;--dash:#7061b5;--dot:#343352}
html:root,html:root body{margin:0;padding:0;background:var(--bg);color:var(--ink);font:16px/1.6 Inter,"Segoe UI","Yu Gothic UI","Hiragino Sans",Meiryo,sans-serif;accent-color:var(--accent)}
main .desk,main .topbar{font-family:inherit;color:var(--ink)}
main .desk a,main .topbar a{color:var(--accent);text-decoration:none}
main .desk a:hover{text-decoration:underline}
main .topbar{background:var(--card);border-bottom:1px solid var(--line)}
.barinner,.wordmark,.barinner nav,.barinner a,.logo,.night,.tabs,.tabs label,.sample,.sample a,.chosen,.actionbar,.actionbar label,.prefs,.foot{display:flex;align-items:center}
.barinner{max-width:1136px;padding:0 5%;height:74px;margin:auto;justify-content:space-between}
.wordmark{gap:11px;font-size:1.36rem;font-weight:750;letter-spacing:-.8px}
.logo{width:38px;height:38px;justify-content:center;border-radius:11px;color:white;background:linear-gradient(135deg,#946cff,#5736d5);box-shadow:0 3px 6px #6333d829}
.logo svg{width:27px;height:27px}
.barinner nav{gap:26px}
main .topbar a{color:var(--sub);font-size:.92rem;font-weight:600;gap:8px}
main .topbar a:hover,.night:hover{color:var(--accent)}
.night{border:1px solid var(--line);background:var(--card);color:var(--sub);width:38px;height:38px;border-radius:11px;justify-content:center;cursor:pointer}
.desk{width:min(810px,92%);margin:auto}
.desk.activeProject{width:min(920px,94%)}
.desk .intro{text-align:center;margin:clamp(28px,6vh,74px) 0 28px}
.desk .intro h1{margin:0;font-size:clamp(1.56rem,3vw,2.12rem);letter-spacing:.02em;line-height:1.4}
.desk .intro p{margin:10px auto 0;color:var(--sub);text-wrap:balance}
.importer,.desk .card:not(.modal),.desk #ns-tools,.actionbar{background:var(--card)!important;border:1px solid var(--line)!important;box-shadow:var(--shadow)!important;border-radius:20px!important;box-sizing:border-box}
.importer{padding:26px 30px 0}
.tabs{padding:5px;gap:4px;background:var(--muted);border-radius:13px;margin-bottom:22px}
.tabs label{cursor:pointer;position:relative;justify-content:center;gap:9px;flex:1;min-height:44px;font-weight:650;color:var(--sub);border-radius:10px}
.tabs label.selected{background:var(--card);color:var(--accent);box-shadow:0 1px 5px #2420491a}
.tabs label:hover{color:var(--accent)}
.tabs input{position:absolute;width:100%;height:100%;opacity:0;cursor:pointer;margin:0}
.tabs label:focus-within:has(:focus-visible),main :focus-visible{outline:3px solid var(--accent);outline-offset:3px}
.dropbox,.remote{text-align:center;border:2px dashed var(--dash);border-radius:16px;padding:25px 12px 32px;background:radial-gradient(ellipse at center,var(--tint) 27%,transparent 85%),radial-gradient(var(--dot) .95px,transparent 1.1px) 0 0/18px 18px,var(--tint)}
.dropbox.dropping{outline:3px solid var(--accent);outline-offset:-2px}
.dropbox>svg{display:block;margin:0 auto 12px;height:clamp(100px,16vh,148px);width:auto}
.desk .dropbox h2{font-size:1.3rem;margin:0;letter-spacing:.02em}
.desk .dropbox p,.desk .remote p{color:var(--sub);font-size:.93rem;margin:5px 0 21px}
.desk .primary,.desk .plain,.desk #ns-tools button,.desk #ns-tools a{display:inline-flex;align-items:center;justify-content:center;gap:10px;background:#6847e6;color:white;cursor:pointer;border:1px solid transparent;border-radius:10px;padding:11px 23px;font-family:inherit;font-size:1rem;font-weight:600;line-height:1.5;box-shadow:0 3px 8px #5b36c82b}
.desk .primary:hover,.desk #ns-tools button:hover{background:#5534cd}
.desk .primary:active{transform:translateY(1px)}
.desk .plain,.desk #ns-tools button{background:var(--card);color:var(--accent);border-color:var(--line);box-shadow:none}
.desk .plain:hover{background:var(--tint)}
.desk #ns-tools button:hover{color:#fff}
.desk button:disabled{opacity:.55;cursor:default}
.desk .dropbox .primary{padding:12px 28px}
.sample{justify-content:center;gap:18px;padding:20px 0;color:var(--sub);font-size:.91rem}
.sample a{font-weight:600;gap:6px}
.sample svg{width:17px}
.remote{padding:60px 8%;background:var(--tint);text-align:left}
.remote label{font-weight:700}
.desk .remote input[type=text]{display:block;width:100%;box-sizing:border-box;font-size:1rem;padding:13px;margin:13px 0;border-radius:9px}
main .desk .foot{justify-content:space-between;align-items:flex-start;gap:16px;margin:20px 0 32px;text-align:left;font-size:.89rem;color:var(--sub)}
.foot details{padding:7px 0}
.foot .prefs{margin:0;gap:7px}
main .desk select,main .desk input[type=text],main .desk input[type=number],main .desk textarea{color:var(--ink);background:var(--card);border:1px solid var(--line);padding:7px 9px;font:inherit;border-radius:8px;max-width:100%;box-sizing:border-box}
main .desk .prefs select{background:transparent;font-size:.85rem;width:127px}
main .desk .prefs div{margin:0}
main .desk input[type=number]{min-width:6rem}
main .desk .prefs option{background:var(--card);color:var(--ink)}
main .desk .prefs select:last-child{width:149px}
main .desk .busy-toast{position:fixed;bottom:10px;left:50%;transform:translateX(-50%);width:min(92%,640px);z-index:60}
main .desk .busy-toast .card{box-shadow:0 8px 32px #1d183334!important;margin:0;padding:16px}
main .desk .card input[type=text]{min-width:0}
@media(max-width:360px){main .desk .prefs select:first-child{width:100px}.tabs label svg{display:none}.chosen span{display:none}}
.chosen{margin:26px 0 14px;gap:12px}
.chosen strong{overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font-size:1.18rem}
.chosen span{font-size:.82rem;color:var(--accent);background:var(--card);padding:3px 9px;border-radius:6px;white-space:nowrap}
.chosen .plain{margin-left:auto;white-space:nowrap}
.actionbar{position:sticky;top:8px;z-index:30;padding:14px;gap:12px;flex-wrap:wrap}
.actionbar label{gap:12px;flex:1;font-weight:600;white-space:nowrap}
.actionbar select{flex:1;min-width:0}
.desk .card:not(.modal),.desk #ns-tools{max-width:none;height:auto;margin:18px auto;padding:24px;overflow-wrap:anywhere}
.desk .card h2{font-size:1.19rem;margin:0 0 14px}
.desk #ns-tools .line{justify-content:space-between}
.desk #ns-tools p{font-size:.92rem;color:var(--sub)}
.desk #ns-tools details{padding:12px 0}
.desk #ns-batch{border-top:1px solid var(--line);margin-top:18px;padding-bottom:0!important}
.desk .plain,.desk #ns-tools button{font-size:.92rem;padding:10px 15px}
.ready{text-align:center;padding:12px}
.desk input[type=checkbox],.desk input[type=radio]:not([name=project-type]){width:17px;height:17px;vertical-align:middle}
@media(max-width:660px){
.barinner{height:62px}.wordmark{font-size:1.12rem;gap:8px}.logo{width:32px;height:32px}.logo svg{width:23px}.barinner nav{gap:15px}.barinner a span{display:none}.night{width:32px;height:32px}
.desk .intro{margin:30px 0 20px}.desk .intro p{font-size:.91rem;max-width:340px}
.importer{padding:14px 14px 0}.tabs{gap:0;padding:4px;margin-bottom:14px}.tabs label{min-height:40px;gap:4px;font-size:.82rem}.tabs svg{width:16px}
.dropbox{padding:21px 4px 26px}.desk .dropbox h2{font-size:1rem}.desk .dropbox p{font-size:.84rem}.sample{padding:16px 0;font-size:.86rem}.sample>span{display:none}
main .desk .foot{flex-direction:column;align-items:center;gap:6px}.actionbar{gap:8px;padding:10px}.actionbar label{flex:1 0 100%}.actionbar button{flex:1;padding:9px 4px!important}.desk .card:not(.modal),.desk #ns-tools{padding:16px}.desk .card .option{flex-wrap:wrap}.chosen{gap:6px}.chosen strong{font-size:.98rem}.chosen .plain{padding:7px}
}
`
sheet.textContent+=`
body:has(.intro){min-height:100vh;background:radial-gradient(ellipse at 50% 22%,var(--dot),transparent 56%),var(--bg)!important}
.desk .intro h1 span{color:var(--accent)}
.desk .sample{justify-content:flex-start;gap:12px;text-align:left;padding:19px 3px}
.samplecopy{display:grid;flex:1;color:var(--ink)}
.samplecopy small{font-size:.85rem;color:var(--sub)}
.sample .mini,.sample a{display:grid;place-items:center;background:var(--tint);color:var(--accent);width:44px;height:44px;border-radius:13px}
.sample .mini svg{width:26px;height:26px}
.sample a{background:var(--card);border:1px solid var(--line);border-radius:10px;box-sizing:border-box}
.sample a:hover{background:var(--muted)}
.desk.activeProject{width:min(1080px,94%)}
.studio{display:grid;grid-template-columns:222px minmax(0,1fr);gap:22px;margin-top:22px;align-items:start}
.studio aside{position:sticky;top:112px;background:var(--card);border:1px solid var(--line);border-radius:18px;padding:12px;box-shadow:var(--shadow)}
.studio aside button{width:100%;display:flex;gap:11px;align-items:center;text-align:left;padding:13px 12px;background:none;border:0;color:var(--sub);font:inherit;font-size:.94rem;font-weight:600;border-radius:10px;cursor:pointer}
.studio aside button:hover{background:var(--muted)}
.studio aside button.current{background:var(--dot);color:var(--accent)}
.studio .sidecaption{font-size:.8rem;font-weight:600;letter-spacing:.06em;color:var(--sub);padding:6px 12px 13px}
.switcher{display:none}
.studioBody>div[hidden]{display:none!important}
.studioBody .buttons{gap:10px;flex-wrap:wrap}
.studioBody .buttons .side-buttons{margin:0}
.studioBody .option{padding:6px 0}
.studioBody .group+.group{border-top:1px solid var(--line);padding-top:14px}
.studioBody .card:not(.modal):first-child,.studioBody #ns-tools{margin-top:0!important}
.desk #ns-tools .reportTop,.devswitch,.nsdevice,.health{display:flex;align-items:center;gap:12px}
.reportTop,.devswitch{justify-content:space-between}
.desk #ns-tools .reportTop button{padding:7px 12px;font-size:.87rem;gap:6px}
.desk #ns-tools .reportTop strong{font-size:1.24rem}
.reportTop svg{width:16px}
.metrics{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin:20px 0 16px}
.metrics div{padding:14px 18px;border-radius:14px;background:var(--bg)}
.metrics span,.devswitch small{display:block;color:var(--sub);font-size:.9rem}
.metrics b{display:block;font-size:1.72rem;line-height:1.35}
.metrics div:last-child{background:var(--tint);color:var(--accent)}
.health{font-size:.92rem;color:#107254;padding:11px 15px;background:#e8f8f1;border-radius:10px;gap:8px}
[theme=dark] .health{background:#173f37;color:#8ce7c5}
.health.attention{color:var(--ink);background:var(--muted)}
.nsdevice{gap:20px;padding:20px 0;border-top:1px solid var(--line)}
.padArt{display:flex;gap:5px;padding:4px}
.padArt i{display:block;width:22px;height:48px;border-radius:16px 4px 4px 16px;position:relative;transform:rotate(-8deg);background:#20bbe2;box-shadow:inset -2px -3px #0002}
.padArt i.red{background:#fc5b71;transform:rotate(188deg)}
.padArt i:before,.padArt i:after{content:"";position:absolute;border-radius:50%;width:11px;height:11px;top:9px;left:6px;background:#242942}
.padArt i:after{width:4px;height:4px;top:29px;left:9px;box-shadow:0 5px #242942,5px 0 #242942,-5px 0 #242942,0 -5px #242942}
.desk #ns-tools .nsdevice p{margin:1px 0}
.devswitch{cursor:pointer;padding:18px 0 0;border-top:1px solid var(--line)}
.devswitch small{margin-top:3px}
.desk #ns-debug{appearance:none;flex-shrink:0;width:46px;height:26px;border-radius:20px;background:#9397b0;padding:3px;cursor:pointer}
.desk #ns-debug:checked{background:#6949e7}
.desk #ns-debug:before{content:"";display:block;background:white;width:20px;height:20px;border-radius:50%;transition:transform .15s}
.desk #ns-debug:checked:before{transform:translateX(20px)}
.desk #ns-tools .blocks{padding:16px 0}
.desk #ns-tools .blocks li{font-size:.9rem;line-height:2}
.desk .ready{padding:0}
.desk .ready .card:not(.modal){padding:6px 12px}
@media(max-width:800px){
.studio{display:block;margin-top:14px}
.studio aside{display:none}
.switcher{display:block;margin-bottom:14px}
.switcher label{display:flex;align-items:center;gap:12px;font-weight:600}
.switcher select{flex:1}
.metrics{gap:6px;margin:14px 0}
.metrics div{padding:10px 2px;text-align:center}
.metrics span{font-size:.78rem}
.metrics b{font-size:1.36rem}
.health{font-size:.84rem;padding:10px}
.health svg{flex-shrink:0}
.studioBody .side-buttons{flex-basis:100%}
}
@media(max-width:540px){
.desk .sample{gap:7px;padding:15px 0}
.sample .mini,.samplecopy small{display:none}
.samplecopy{font-size:.8rem}
.desk .sample button{font-size:.81rem;padding:9px}
.sample a{width:36px;height:39px}
.desk .intro p{max-width:320px}
.desk .actionbar button{font-size:.9rem;gap:5px}
.desk .actionbar svg{width:17px}
}
`
document.head.append(sheet)



sheet.textContent+=`
.outputInfo{display:flex;gap:15px;align-items:center;justify-content:space-between;margin:15px 4px}
.outputInfo span{display:block;color:var(--sub);font-size:.88rem;line-height:1.55}
.outputInfo .plain{flex:none}
.studio.expanded{display:block}
.studio.expanded aside,.studio.expanded .switcher{display:none}
.studio.expanded .studioBody>div{margin-top:18px}
.desk #ns-standard{flex:0 0 20px;width:20px;height:20px}
.desk .devswitch+.devswitch{margin-top:16px}
#ns-batch select{min-width:0;max-width:100%}
@media(max-width:540px){.outputInfo{flex-wrap:wrap;gap:8px}.outputInfo .plain{width:100%}.desk.activeProject .actionbar select{width:0;flex:1}}
`
sheet.textContent+=`
.importButtons,.queueDrop,.queueMeta,.queue li,.qformat,.qactions,.qopts{display:flex;align-items:center;gap:12px}
.importButtons,.qactions{justify-content:center;flex-wrap:wrap}
.importButtons .plain{min-height:50px}
.desk .batchPage{padding:26px}
.queue{font-size:.96rem;text-align:left}
.queueDrop{border:2px dashed var(--dash);background:var(--tint);border-radius:14px;padding:22px;justify-content:center;flex-wrap:wrap;font-size:.88rem;color:var(--sub)}
.queueDrop.over{border-color:var(--accent)}
.queueMeta,.qformat{justify-content:space-between;margin:18px 0 12px}
.queue ol{padding:0;margin:0;max-height:min(45vh,440px);overflow:auto;border:1px solid var(--line);border-radius:12px}
.queue li{padding:12px 14px;flex-wrap:wrap;gap:10px}
.queue li+li{border-top:1px solid var(--line)}
.queue .queueFile{color:var(--accent);display:flex}
.queue .qtext{min-width:0;flex:1}
.queue .qtext b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:.92rem}
.queue small{display:block;font-size:.82rem;color:var(--sub)}
.queue .state{background:var(--muted);font-size:.81rem;color:var(--sub);padding:3px 8px;border-radius:7px}
.queue .good{background:#dcf7e9;color:#126343}
.queue .bad .state{color:#a14022;background:#ffeadb}
.queue .reason{flex:1 0 100%;overflow-wrap:anywhere;color:var(--ink)}
.desk .queue .queueMeta button,.desk .queue li button,.desk .queue .individual,.desk #ns-tools .queue li button,.desk #ns-tools .queue .individual,.desk #ns-tools .queueMeta button{display:inline-flex;align-items:center;justify-content:center;border:0;background:transparent;color:var(--accent);font:inherit;font-size:.87rem;border-radius:8px;padding:6px;cursor:pointer;min-height:32px}
.desk .queue li button.remove{font-size:20px;color:var(--sub);width:32px;line-height:1}
.desk .queue li button:hover,.desk .queue li a:hover{background:var(--muted)}
.qformat{font-weight:600}
.desk .qformat select{width:65%;max-width:360px;font-size:.94rem}
.queue .qopts{flex-wrap:wrap;color:var(--sub);font-size:.9rem}
.queue progress{width:100%;height:12px;margin-top:14px}
.queue .qstatus{margin:15px 0;text-align:center;font-size:.9rem;overflow-wrap:anywhere}
.desk .queue .archive,.desk #ns-tools .queue .archive,.desk #ns-tools .queue .convert{background:#6544db;color:#fff;text-decoration:none;padding:12px 20px}
.desk .queue .qactions button,.desk .queue .archive{min-width:180px}
@media(max-width:540px){.desk .batchPage{padding:14px}.queue li{gap:5px;padding:10px 7px}.queue .queueFile{display:none}.queueDrop{padding:14px 7px;flex-direction:column}.queue small{font-size:.78rem}.qactions>*{width:100%}.importButtons{gap:6px}.desk .dropbox .importButtons button{font-size:.86rem;min-height:44px;padding:9px 10px;gap:6px}.importButtons svg{width:16px}}
`

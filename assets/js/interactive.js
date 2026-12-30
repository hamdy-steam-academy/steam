/* STEAM Interactive Learning World — activities */
(function(){
var A={};window.Activities=A;
var S=window.Store;
function L(o){if(o==null)return"";if(typeof o==="string")return o;var l=(S.get().lang||"en");return o[l]||o.en||"";}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c];});}
function qs(s,r){return (r||document).querySelector(s);}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
function frame(title,sub,inner){
  return '<h3>'+esc(L(title))+'</h3><div class="sub">'+esc(L(sub))+'</div><div class="act-panel">'+inner+'</div>';
}
function TT(k,f){return (window.UI&&UI.t)?UI.t(k):f;}
function done(id,label){
  if(S.markAct(id)){
    S.addXP(10,TT("xp_activity","Activity"));
    if(window.UI){UI.toast((label||"")+" +10 XP","gold");if(UI.checkBadges)UI.checkBadges();}
  }
}
A.mount=function(id,host){
  var fn=A[id];
  if(!fn){host.innerHTML='<p class="small">'+esc(L({en:"This activity is coming soon.",ar:"هذا النشاط قريباً."}))+'</p>';return;}
  try{fn(host);}catch(e){console.error(e);host.innerHTML='<p class="small">⚠️ '+esc(e.message)+'</p>';}
};

/* ---------- robot explorer ---------- */
A["robot-explorer"]=function(host){
  var parts=[
    {id:"brick",x:150,y:96,t:{en:"Brick (brain)",ar:"الوحدة الرئيسية (العقل)"},d:{en:"Stores the program and decides what the robot does next.",ar:"تحفظ البرنامج وتقرر ما يفعله الروبوت بعد ذلك."}},
    {id:"motor",x:96,y:170,t:{en:"Motors (muscles)",ar:"المحركات (العضلات)"},d:{en:"Spin the wheels. Two large motors driving together make the robot go straight.",ar:"تدير العجلات. محركان كبيران معاً يجعلان الروبوت يسير مستقيماً."}},
    {id:"sensor",x:236,y:150,t:{en:"Sensors (senses)",ar:"المستشعرات (الحواس)"},d:{en:"Touch, color, ultrasonic and gyro. They let the robot notice the world.",ar:"اللمس واللون والمسافة والدوران. تجعل الروبوت يلاحظ العالم."}},
    {id:"wheel",x:70,y:214,t:{en:"Wheels",ar:"العجلات"},d:{en:"56 mm across. One full turn rolls about 17.6 cm.",ar:"قطرها ٥٦ مم. الدورة الكاملة تقطع نحو ١٧٫٦ سم."}},
    {id:"caster",x:236,y:216,t:{en:"Ball caster",ar:"العجلة الكروية"},d:{en:"A ball that slides any way, so the robot can turn smoothly.",ar:"كرة تنزلق في أي اتجاه ليلتف الروبوت بسلاسة."}}
  ];
  host.innerHTML=frame({en:"Robot explorer",ar:"مستكشف الروبوت"},{en:"Tap a glowing part of the robot to learn its job.",ar:"المس جزءاً متوهجاً من الروبوت لتتعلم وظيفته."},
   '<div class="rexplorer"><div><svg viewBox="0 0 320 260">'+
   '<rect x="0" y="0" width="320" height="260" fill="#f4f8ff"/>'+
   '<rect x="96" y="66" width="112" height="70" rx="14" fill="#1b3a86"/>'+
   '<rect x="108" y="80" width="88" height="42" rx="8" fill="#0b1e4b"/>'+
   '<text x="152" y="107" text-anchor="middle" fill="#7ce8ff" font-size="13" font-weight="700">EV3</text>'+
   '<rect x="70" y="146" width="52" height="44" rx="10" fill="#8aa4d8"/>'+
   '<rect x="182" y="146" width="52" height="44" rx="10" fill="#8aa4d8"/>'+
   '<rect x="216" y="132" width="44" height="22" rx="8" fill="#f2b431"/>'+
   '<circle cx="228" cy="143" r="6" fill="#0b1e4b"/><circle cx="248" cy="143" r="6" fill="#0b1e4b"/>'+
   '<rect x="56" y="190" width="26" height="50" rx="12" fill="#2f8ef0"/><rect x="222" y="190" width="26" height="50" rx="12" fill="#2f8ef0"/>'+
   '<circle cx="236" cy="234" r="12" fill="#c7dcff" stroke="#1b3a86" stroke-width="3"/>'+
   '<path d="M150 136 L150 146" stroke="#1b3a86" stroke-width="4"/>'+
   parts.map(function(p){return '<circle class="hot" data-p="'+p.id+'" cx="'+p.x+'" cy="'+p.y+'" r="16" fill="rgba(242,180,49,.45)" stroke="#f2b431" stroke-width="2"/>'+
     '<text x="'+p.x+'" y="'+(p.y+5)+'" text-anchor="middle" font-size="13" font-weight="800" fill="#4a2c00">?</text>';}).join("")+
   '</svg></div><div class="info-box" id="rInfo"><h4>'+esc(L({en:"Tap a part",ar:"المس جزءاً"}))+'</h4><p class="small">'+esc(L({en:"Every part has one job. Together they make a robot that senses, thinks and acts.",ar:"لكل جزء وظيفة واحدة. ومعاً يصنعون روبوتاً يحس ويفكر ويتحرك."}))+'</p></div></div>');
  qsa(".hot",host).forEach(function(c){
    c.onclick=function(){
      var p=parts.filter(function(x){return x.id===c.dataset.p;})[0];
      qs("#rInfo",host).innerHTML='<h4>'+esc(L(p.t))+'</h4><p class="small">'+esc(L(p.d))+'</p>';
      qsa(".hot",host).forEach(function(o){o.setAttribute("fill","rgba(242,180,49,.45)");});
      c.setAttribute("fill","rgba(31,195,154,.6)");
      done("robot-explorer","Robot explorer");
    };
  });
};

/* ---------- brick explorer ---------- */
A["brick-explorer"]=function(host){
  var spots=[
    {x:150,y:60,t:{en:"Screen",ar:"الشاشة"},d:{en:"Shows menus and numbers.",ar:"تعرض القوائم والأرقام."}},
    {x:150,y:120,t:{en:"Buttons",ar:"الأزرار"},d:{en:"Center = ON and OK. Back = go back.",ar:"الوسط = تشغيل وموافق. الخلف = رجوع."}},
    {x:70,y:96,t:{en:"Ports A B C D",ar:"المنافذ A B C D"},d:{en:"Top row. Motors plug in here.",ar:"الصف العلوي. تُوصل المحركات هنا."}},
    {x:232,y:96,t:{en:"Ports 1 2 3 4",ar:"المنافذ ١ ٢ ٣ ٤"},d:{en:"Bottom row. Sensors plug in here.",ar:"الصف السفلي. تُوصل المستشعرات هنا."}},
    {x:150,y:160,t:{en:"Status light",ar:"ضوء الحالة"},d:{en:"Green = ready. Flashing red = busy. Solid red = starting or shutting down.",ar:"أخضر = جاهز. أحمر وامض = مشغول. أحمر ثابت = بدء أو إيقاف."}}
  ];
  host.innerHTML=frame({en:"EV3 brick tour",ar:"جولة وحدة EV3"},{en:"Tap the labels to explore the brick.",ar:"المس العناوين لاستكشاف الوحدة."},
   '<div class="rexplorer"><div><svg viewBox="0 0 300 210">'+
   '<rect width="300" height="210" fill="#f4f8ff"/>'+
   '<rect x="46" y="34" width="208" height="140" rx="18" fill="#e6ecf8" stroke="#1b3a86" stroke-width="4"/>'+
   '<rect x="96" y="46" width="108" height="52" rx="8" fill="#0b1e4b"/>'+
   '<text x="150" y="78" text-anchor="middle" fill="#7ce8ff" font-size="14" font-weight="700">EV3</text>'+
   '<rect x="120" y="106" width="60" height="14" rx="7" fill="#c7dcff"/>'+
   '<rect x="56" y="60" width="30" height="20" rx="4" fill="#f2b431"/><rect x="56" y="86" width="30" height="20" rx="4" fill="#f2b431"/>'+
   '<rect x="214" y="60" width="30" height="20" rx="4" fill="#1fc39a"/><rect x="214" y="86" width="30" height="20" rx="4" fill="#1fc39a"/>'+
   '<circle cx="150" cy="150" r="9" fill="#1fc39a"/>'+
   spots.map(function(s){return '<circle class="hot" data-t="'+esc(s.t.en)+'" cx="'+s.x+'" cy="'+s.y+'" r="13" fill="rgba(47,142,240,.35)" stroke="#2f8ef0" stroke-width="2"/>';}).join("")+
   '</svg></div><div class="info-box" id="bInfo"><h4>'+esc(L({en:"Tap a hotspot",ar:"المس نقطة"}))+'</h4><p class="small">'+esc(L({en:"The brick is the brain of the robot.",ar:"الوحدة الرئيسية هي عقل الروبوت."}))+'</p></div></div>');
  qsa(".hot",host).forEach(function(c,i){
    c.onclick=function(){
      var s=spots[i];
      qs("#bInfo",host).innerHTML='<h4>'+esc(L(s.t))+'</h4><p class="small">'+esc(L(s.d))+'</p>';
      done("brick-explorer","Brick tour");
    };
  });
};

/* ---------- sensor lab ---------- */
A["sensor-lab"]=function(host){
  var list=[
    {ic:"👆",t:{en:"Touch",ar:"اللمس"},d:{en:"Feels a push, like skin. Job: stop at a wall.",ar:"يحس بالدفع كالجلد. مهمته: التوقف عند الحائط."}},
    {ic:"🌈",t:{en:"Color",ar:"اللون"},d:{en:"Sees 7 colors, like an eye. Job: follow a line.",ar:"يرى ٧ ألوان كالعين. مهمته: تتبع خط."}},
    {ic:"🦇",t:{en:"Ultrasonic",ar:"المسافة"},d:{en:"Hears an echo, like a bat. Job: measure distance.",ar:"يسمع الصدى كالخفاش. مهمته: قياس المسافة."}},
    {ic:"🧭",t:{en:"Gyro",ar:"الدوران"},d:{en:"Feels turning, like balance. Job: turn exactly 90 degrees.",ar:"يحس بالدوران كالتوازن. مهمته: الالتفاف ٩٠ درجة بدقة."}}
  ];
  host.innerHTML=frame({en:"Sensor lab",ar:"مختبر المستشعرات"},{en:"Pick a sensor and see what it feels.",ar:"اختر مستشعراً وشاهد ما يحس به."},
    '<div class="obj-grid" id="sl">'+list.map(function(s,i){return '<button class="obj" data-i="'+i+'"><span class="oi">'+s.ic+'</span>'+esc(L(s.t))+'</button>';}).join("")+'</div>'+
    '<div class="readout" id="slOut">'+esc(L({en:"Choose a sensor.",ar:"اختر مستشعراً."}))+'</div>');
  qsa(".obj",host).forEach(function(b){
    b.onclick=function(){
      var s=list[+b.dataset.i];
      qs("#slOut",host).textContent=L(s.t)+" — "+L(s.d);
      qsa(".obj",host).forEach(function(x){x.classList.remove("tested");});
      b.classList.add("tested");done("sensor-lab","Sensor lab");
    };
  });
};

/* ---------- piece match ---------- */
A["piece-match"]=function(host){
  var pairs=[["Beam","The bones: count the holes."],["Pin","Joins beams."],["Axle","A cross rod that turns wheels."],["Gear","Teeth that turn each other."],["Bushing","Holds an axle in place."],["Ball caster","A ball that slides any way."]];
  var arPairs=[["عارضة","الهيكل: عُدّ الفتحات."],["دبوس","يصل العوارض."],["محور","قضيب صليبي يدير العجلات."],["ترس","أسنان تدير بعضها."],["حلقة","تثبت المحور في مكانه."],["عجلة كروية","كرة تنزلق في أي اتجاه."]];
  var useAr=(S.get().lang==="ar")?arPairs:pairs;
  var right=useAr.map(function(p){return p[1];}).sort(function(){return Math.random()-0.5;});
  host.innerHTML=frame({en:"Piece match",ar:"مطابقة القطع"},{en:"Tap a piece, then tap its job.",ar:"المس قطعة ثم المس وظيفتها."},
   '<div class="match-cols"><div class="match-col" id="ml">'+useAr.map(function(p,i){return '<button class="match-item" data-i="'+i+'">'+esc(p[0])+'</button>';}).join("")+'</div>'+
   '<div class="match-col" id="mr">'+right.map(function(r,i){return '<button class="match-item" data-r="'+i+'">'+esc(r)+'</button>';}).join("")+'</div></div>'+
   '<div class="readout" id="mOut">0 / 6</div>');
  var sel=null,ok=0;
  qsa("#ml .match-item",host).forEach(function(b){
    b.onclick=function(){if(b.classList.contains("done"))return;qsa("#ml .match-item",host).forEach(function(x){x.classList.remove("sel");});b.classList.add("sel");sel=b;};
  });
  qsa("#mr .match-item",host).forEach(function(b){
    b.onclick=function(){
      if(!sel||b.classList.contains("done"))return;
      var li=+sel.dataset.i,txt=b.textContent;
      if(useAr[li][1]===txt){sel.classList.add("done");b.classList.add("done");sel.classList.remove("sel");sel=null;ok++;
        qs("#mOut",host).textContent=ok+" / 6";if(ok===6)done("piece-match","Piece match");}
      else{b.style.borderColor="#ff6b57";setTimeout(function(){b.style.borderColor="";},600);}
    };
  });
};

/* ---------- build checklist ---------- */
A["build-checklist"]=function(host){
  var items=[
    {t:{en:"Wheels spin freely",ar:"العجلات تدور بحرية"},bad:false},
    {t:{en:"No loose pieces",ar:"لا قطع مفكوكة"},bad:false},
    {t:{en:"Cables clicked in",ar:"الأسلاك مثبتة بطقطقة"},bad:false},
    {t:{en:"Rolls straight",ar:"يسير مستقيماً"},bad:true}
  ];
  host.innerHTML=frame({en:"Build checklist",ar:"قائمة فحص البناء"},{en:"Tick every check you can confirm, then find the weak spot.",ar:"أكمل كل فحص تستطيع تأكيده ثم اعثر على نقطة الضعف."},
   '<div id="cl">'+items.map(function(it,i){return '<label class="keyrow" style="cursor:pointer"><input type="checkbox" data-i="'+i+'"><span style="flex:1">'+esc(L(it.t))+'</span></label>';}).join("")+'</div>'+
   '<div class="readout" id="clOut">'+esc(L({en:"Tick the boxes.",ar:"أكمل المربعات."}))+'</div>');
  qsa("input",host).forEach(function(c){
    c.onchange=function(){
      var all=qsa("input",host).every(function(x){return x.checked;});
      var out=qs("#clOut",host);
      if(all){out.textContent=L({en:"All checks passed. In a real build, 'rolls straight' is the one that often fails first: check the steering and the wheel alignment.",ar:"كل الفحوص ناجحة. في البناء الحقيقي غالباً يفشل «يسير مستقيماً» أولاً: افحص التوجيه واستقامة العجلات."});done("build-checklist","Build checklist");}
      else out.textContent=L({en:"Keep going: "+qsa("input",host).filter(function(x){return x.checked;}).length+" of 4 checks done.",ar:"أكمل: "+qsa("input",host).filter(function(x){return x.checked;}).length+" من ٤ فحوص."});
    };
  });
};

/* ---------- rotation calculator ---------- */
A["motor-calc"]=function(host){
  host.innerHTML=frame({en:"Rotation calculator",ar:"حاسبة الدورات"},{en:"Our wheel is 56 mm across, so one rotation rolls about 17.6 cm.",ar:"قطر عجلتنا ٥٦ مم، لذا تقطع الدورة نحو ١٧٫٦ سم."},
   '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><label>'+esc(L({en:"Rotations",ar:"الدورات"}))+' <input id="rot" type="number" value="2" min="0" step="0.5" style="width:90px;padding:8px;border:1.5px solid var(--line);border-radius:10px"></label>'+
   '<button class="btn btn-navy btn-sm" id="calc">'+esc(L({en:"Calculate",ar:"احسب"}))+'</button></div>'+
   '<div class="readout" id="cOut">2 × 17.6 = 35.2 cm</div>'+
   '<p class="small" style="margin-top:10px">'+esc(L({en:"Engineers change one number and test again. That is how you learn what each number does.",ar:"المهندسون يغيّرون رقماً واحداً ثم يختبرون. هكذا تعرف وظيفة كل رقم."}))+'</p>');
  qs("#calc",host).onclick=function(){
    var r=parseFloat(qs("#rot",host).value||0);
    var cm=(r*17.6).toFixed(1);
    qs("#cOut",host).textContent=r+" × 17.6 = "+cm+" cm";
    done("motor-calc","Rotation calculator");
  };
};

/* ---------- safety sort ---------- */
A["safety-game"]=function(host){
  var acts=[
    {t:{en:"Walk with the robot",ar:"امشِ مع الروبوت"},safe:true},
    {t:{en:"Run with the robot",ar:"اجرِ مع الروبوت"},safe:false},
    {t:{en:"Hold the plug, not the wire",ar:"أمسك الرأس لا السلك"},safe:true},
    {t:{en:"Pieces in your mouth",ar:"القطع في فمك"},safe:false},
    {t:{en:"Clean up and sort",ar:"نظّف ورتّب"},safe:true},
    {t:{en:"Throw pieces across the table",ar:"ارمِ القطع عبر الطاولة"},safe:false}
  ];
  host.innerHTML=frame({en:"Safety sort",ar:"ترتيب السلامة"},{en:"Tap SAFE or UNSAFE for each action.",ar:"اختر آمن أو غير آمن لكل فعل."},
   '<div id="sf">'+acts.map(function(a,i){return '<div class="keyrow" data-i="'+i+'"><span style="flex:1">'+esc(L(a.t))+'</span>'+
     '<button class="act-btn" data-v="1" data-i="'+i+'" style="padding:6px 12px">👍</button><button class="act-btn" data-v="0" data-i="'+i+'" style="padding:6px 12px">👎</button></div>';}).join("")+'</div>'+
   '<div class="readout" id="sfOut">0 / 6</div>');
  var got=0;
  qsa("[data-v]",host).forEach(function(b){
    b.onclick=function(){
      var i=+b.dataset.i,v=b.dataset.v==="1";
      var row=qs('.keyrow[data-i="'+i+'"]',host);
      if(row.dataset.done)return;
      if(v===acts[i].safe){
        row.dataset.done="1";row.style.background="#eafaf4";got++;
        qs("#sfOut",host).textContent=got+" / 6";
        if(got===acts.length)done("safety-game","Safety sort");
      } else {
        row.style.background="#fdeef0";
        setTimeout(function(){if(!row.dataset.done)row.style.background="";},900);
      }
    };
  });
};

/* ---------- block coding studio ---------- */
var BLOCKS=[
  {id:"start", cls:"hat", label:{en:"when program starts",ar:"عندما يبدأ البرنامج"}, kind:"hat"},
  {id:"move", cls:"move", label:{en:"move",ar:"تحرك"}, kind:"move", num:2, unit:{en:"rotations",ar:"دورة"}},
  {id:"steer", cls:"motor", label:{en:"set steering",ar:"اضبط التوجيه"}, kind:"steer", num:0},
  {id:"left", cls:"move", label:{en:"turn left 90°",ar:"التف يساراً ٩٠°"}, kind:"left"},
  {id:"right", cls:"move", label:{en:"turn right 90°",ar:"التف يميناً ٩٠°"}, kind:"right"},
  {id:"beep", cls:"sound", label:{en:"play beep 1 s",ar:"شغّل صوتاً ثانية"}, kind:"beep"},
  {id:"wait", cls:"ctrl", label:{en:"wait",ar:"انتظر"}, kind:"wait", num:1, unit:{en:"s",ar:"ث"}},
  {id:"repeat", cls:"ctrl", label:{en:"repeat",ar:"كرر"}, kind:"repeat", num:4},
  {id:"until", cls:"sensor", label:{en:"wait until distance <",ar:"انتظر حتى المسافة <"}, kind:"until", num:25, unit:{en:"cm",ar:"سم"}},
  {id:"stop", cls:"motor", label:{en:"stop moving",ar:"توقف عن الحركة"}, kind:"stop"}
];
function blkDef(id){return BLOCKS.filter(function(b){return b.id===id;})[0];}

A["block-coding"]=function(host){
  var W=480,H=340,scale=4; /* px per cm */
  var robot={x:70,y:260,a:0};
  var script=[],running=false,openRepeat=null,logEl;
  var missions=[
    {id:"free",t:{en:"Free play",ar:"لعب حر"}},
    {id:"straight",t:{en:"Mission 1 · Go straight",ar:"المهمة ١ · سر مستقيماً"}},
    {id:"square",t:{en:"Mission 2 · Drive a square",ar:"المهمة ٢ · ارسم مربعاً"}},
    {id:"wall",t:{en:"Mission 3 · Stop before the wall",ar:"المهمة ٣ · توقف قبل الحائط"}}
  ];
  var mission="straight";
  host.innerHTML=frame({en:"Block coding studio",ar:"استوديو البرمجة بالقوالب"},
    {en:"Tap a block to add it, then press Run. One rotation = 17.6 cm.",ar:"المس قالباً لإضافته ثم اضغط تشغيل. الدورة الواحدة = ١٧٫٦ سم."},
    '<div class="tabs" id="mtabs">'+missions.map(function(m){return '<button data-m="'+m.id+'" class="'+(m.id===mission?"on":"")+'">'+esc(L(m.t))+'</button>';}).join("")+'</div>'+
    '<div class="code-grid">'+
      '<div class="palette" id="pal"></div>'+
      '<div><div class="script empty" id="scr" data-empty="'+esc(L({en:"Drop blocks here, or tap a block to add it.",ar:"أسقط القوالب هنا، أو المس قالباً لإضافته."}))+'"></div>'+
        '<div class="act-bar"><button class="act-btn primary" id="runBtn" style="background:#f2b431;border-color:#f2b431;color:#4a2c00;font-weight:800">▶ '+esc(L({en:"Run",ar:"تشغيل"}))+'</button>'+
        '<button class="act-btn" id="clrBtn" style="background:#fff;border-color:var(--line);color:var(--navy)">'+esc(L({en:"Clear",ar:"مسح"}))+'</button>'+
        '<button class="act-btn" id="resetBtn" style="background:#fff;border-color:var(--line);color:var(--navy)">'+esc(L({en:"Reset robot",ar:"أعد الروبوت"}))+'</button></div>'+
        '<div class="hint-line" id="hint"></div></div>'+
      '<div><div class="canvas-wrap"><canvas id="cv" width="'+W+'" height="'+H+'"></canvas></div>'+
        '<div class="run-log" id="log" data-ph="'+esc(L({en:"Run log: press Run to see what the robot does.",ar:"سجل التشغيل: اضغط تشغيل لترى ما يفعله الروبوت."}))+'"></div></div>'+
    '</div>');
  var cv=qs("#cv",host),ctx=cv.getContext("2d");
  logEl=qs("#log",host);
  /* palette */
  var pal=qs("#pal",host);
  BLOCKS.forEach(function(b){
    var btn=document.createElement("button");
    btn.className="blk "+b.cls;btn.draggable=true;btn.dataset.id=b.id;
    btn.textContent=L(b.label)+(b.num!=null?" "+b.num+(b.unit?" "+L(b.unit):""):"");
    btn.onclick=function(){addBlock(b.id);};
    btn.addEventListener("dragstart",function(e){e.dataTransfer.setData("text/plain",b.id);});
    pal.appendChild(btn);
  });
  var scr=qs("#scr",host);
  scr.addEventListener("dragover",function(e){e.preventDefault();});
  scr.addEventListener("drop",function(e){e.preventDefault();addBlock(e.dataTransfer.getData("text/plain"));});
  function log(msg){logEl.textContent+=msg+"\n";logEl.scrollTop=logEl.scrollHeight;}
  function addBlock(id){
    if(running)return;
    var def=blkDef(id);if(!def)return;
    var item={id:id,num:def.num};
    if(id==="repeat"){item.children=[];item.open=true;}
    if(openRepeat&&id!=="repeat"){openRepeat.children.push(item);}
    else{script.push(item);}
    if(id==="repeat"){openRepeat=item;}
    drawScript();
  }
  function drawScript(){
    scr.classList.toggle("empty",script.length===0);
    scr.innerHTML="";
    function row(item,depth){
      var def=blkDef(item.id);
      var d=document.createElement("div");
      d.className="sblk "+def.cls+(depth?" child":"");
      var label=L(def.label);
      d.innerHTML='<span>'+esc(label)+'</span>';
      if(item.num!=null){
        var inp=document.createElement("input");inp.type="number";inp.value=item.num;inp.min=0;
        inp.onchange=function(){item.num=parseFloat(inp.value||0);};
        d.appendChild(inp);
        if(def.unit)d.insertAdjacentHTML("beforeend",'<span style="font-size:.72rem;opacity:.9">'+esc(L(def.unit))+'</span>');
      }
      if(item.id==="repeat"&&item.open){
        var b=document.createElement("button");b.className="x";b.textContent="✓";b.title="close group";
        b.onclick=function(e){e.stopPropagation();item.open=false;openRepeat=null;drawScript();};
        d.appendChild(b);
      }
      var x=document.createElement("button");x.className="x";x.textContent="×";
      x.onclick=function(e){e.stopPropagation();removeItem(item);};
      d.appendChild(x);
      scr.appendChild(d);
      if(item.children)item.children.forEach(function(c){row(c,depth+1);});
    }
    script.forEach(function(it){row(it,0);});
  }
  function removeItem(target){
    function walk(arr){
      for(var i=0;i<arr.length;i++){if(arr[i]===target){arr.splice(i,1);return true;}if(arr[i].children&&walk(arr[i].children))return true;}
      return false;
    }
    walk(script);drawScript();
  }
  qs("#clrBtn",host).onclick=function(){if(running)return;script=[];openRepeat=null;drawScript();logEl.textContent="";};
  qs("#resetBtn",host).onclick=function(){resetRobot();};
  qsa("#mtabs button",host).forEach(function(b){
    b.onclick=function(){if(running)return;mission=b.dataset.m;qsa("#mtabs button",host).forEach(function(x){x.classList.toggle("on",x===b);});resetRobot();};
  });
  function resetRobot(){
    robot={x:70,y:260,a:0};draw();
    qs("#hint",host).textContent="";
    logEl.textContent="";
  }
  /* draw world */
  function draw(){
    ctx.clearRect(0,0,W,H);
    ctx.fillStyle="#eef3fb";ctx.fillRect(0,0,W,H);
    ctx.strokeStyle="#dbe4f5";ctx.lineWidth=1;
    for(var x=0;x<W;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(var y=0;y<H;y+=40){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
    if(mission==="straight"){ctx.strokeStyle="#1fc39a";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(330,0);ctx.lineTo(330,H);ctx.stroke();
      ctx.fillStyle="#08604a";ctx.font="12px sans-serif";ctx.fillText("tape line",300,20);}
    if(mission==="square"){ctx.strokeStyle="#2f8ef0";ctx.setLineDash([6,6]);ctx.lineWidth=3;ctx.strokeRect(60,180,200,120);ctx.setLineDash([]);}
    if(mission==="wall"){ctx.fillStyle="#1b3a86";ctx.fillRect(420,0,60,H);ctx.fillStyle="#cfdaf7";ctx.font="12px sans-serif";ctx.fillText("wall",430,180);}
    /* robot */
    ctx.save();ctx.translate(robot.x,robot.y);ctx.rotate(robot.a);
    ctx.fillStyle="#1b3a86";ctx.fillRect(-16,-13,32,26);
    ctx.fillStyle="#f2b431";ctx.fillRect(10,-8,10,16);
    ctx.fillStyle="#7ce8ff";ctx.fillRect(-6,-6,10,12);
    ctx.restore();
  }
  function dist2wall(){
    var c=Math.cos(robot.a);
    if(Math.abs(c)<0.15)return 1e9;
    return Math.max(0,(420-robot.x)/c);
  }
  function animateTo(tx,ty,ta,ms,cb){
    var sx=robot.x,sy=robot.y,sa=robot.a,t0=performance.now();
    var da=ta-sa;
    function step(t){
      var k=Math.min(1,(t-t0)/ms);
      robot.x=sx+(tx-sx)*k;robot.y=sy+(ty-sy)*k;robot.a=sa+da*k;
      draw();
      if(k<1)requestAnimationFrame(step);else cb();
    }
    requestAnimationFrame(step);
  }
  var stopped=false;
  function exec(items,cb){
    var i=0;
    function next(){
      if(stopped||i>=items.length){cb();return;}
      var it=items[i++];
      var steering=window.__steer||0;
      if(it.id==="start"){log("▶ start");next();}
      else if(it.id==="move"){
        var rot=it.num||0, deg=(window.__steer===100||window.__steer===-100)?(rot*225):0;
        if(window.__steer===100||window.__steer===-100){
          var ta=robot.a+(window.__steer>0?1:-1)*deg*Math.PI/180;
          animateTo(robot.x,robot.y,ta,Math.min(900,200+rot*300),next);
          log("move "+rot+" rot (steering "+window.__steer+") → turn");
        } else {
          var d=rot*17.6*scale;
          var tx=robot.x+Math.cos(robot.a)*d, ty=robot.y+Math.sin(robot.a)*d;
          animateTo(tx,ty,robot.a,Math.min(1200,200+rot*260),next);
          log("move "+rot+" rot → "+(rot*17.6).toFixed(1)+" cm");
        }
      }
      else if(it.id==="steer"){window.__steer=it.num||0;log("steering = "+window.__steer);next();}
      else if(it.id==="left"){animateTo(robot.x,robot.y,robot.a-Math.PI/2,450,next);log("turn left 90°");}
      else if(it.id==="right"){animateTo(robot.x,robot.y,robot.a+Math.PI/2,450,next);log("turn right 90°");}
      else if(it.id==="beep"){log("🔊 beep");flash();next();}
      else if(it.id==="wait"){log("wait "+(it.num||0)+" s");setTimeout(next,Math.min(1500,(it.num||0)*400));}
      else if(it.id==="repeat"){
        var n=Math.max(0,Math.round(it.num||0));
        log("repeat "+n+" ×");
        var k=0;
        (function loop(){ if(k++>=n){next();return;} exec(it.children||[],loop); })();
      }
      else if(it.id==="until"){
        var target=(it.num||25)*scale;
        log("wait until distance < "+(it.num||25)+" cm");
        var need=Math.max(0,dist2wall()-target);
        if(need>0){
          var tx2=robot.x+Math.cos(robot.a)*need, ty2=robot.y+Math.sin(robot.a)*need;
          animateTo(tx2,ty2,robot.a,Math.min(1200,need*4),next);
        } else next();
      }
      else if(it.id==="stop"){log("⏹ stop");stopped=true;cb();}
      else next();
    }
    next();
  }
  function flash(){cv.style.outline="4px solid #f2b431";setTimeout(function(){cv.style.outline="none";},250);}
  qs("#runBtn",host).onclick=function(){
    if(running||!script.length)return;
    running=true;stopped=false;window.__steer=0;resetRobot();
    exec(script,function(){
      running=false;
      var ok=check();
      var h=qs("#hint",host);
      if(ok){var fresh=S.markMission(mission);
        if(fresh){S.addXP(15,TT("xp_mission","Mission"));h.textContent="✅ "+L({en:"Mission complete! +15 XP",ar:"أكملت المهمة! +15 نقطة"});}
        else h.textContent="✅ "+L({en:"Mission complete! (XP already earned for this mission)",ar:"أكملت المهمة! (حصلت على النقاط سابقاً)"});
        done("block-coding","Coding studio");}
      else h.textContent="❌ "+L({en:"Not yet. Change one number and run again.",ar:"ليس بعد. غيّر رقماً واحداً وشغّل مرة أخرى."});
    });
  };
  function check(){
    if(mission==="free")return true;
    if(mission==="straight")return Math.abs(robot.x-330)<28&&Math.abs(robot.y-260)<30;
    if(mission==="square")return Math.hypot(robot.x-70,robot.y-260)<40;
    if(mission==="wall")return robot.x>270&&robot.x<=330;
    return true;
  }
  resetRobot();
};

/* ---------- circuit lab ---------- */
A["circuit-lab"]=function(host){
  var closed=false;
  host.innerHTML=frame({en:"Circuit lab",ar:"مختبر الدوائر"},{en:"A circuit is a loop. Close the gap and the LED lights.",ar:"الدائرة حلقة. أغلق الفجوة فيضيء المصباح."},
   '<div class="circuit-stage"><svg viewBox="0 0 420 200" id="csvg">'+
     '<rect x="0" y="0" width="420" height="200" fill="#f4f8ff"/>'+
     '<path d="M60 60 H200" stroke="#8a6b3a" stroke-width="6" fill="none"/>'+
     '<path d="M200 60 H250" stroke="#8a6b3a" stroke-width="6" fill="none" id="gapWire"/>'+
     '<path d="M290 60 H360 V140 H60 V60" stroke="#8a6b3a" stroke-width="6" fill="none"/>'+
     '<rect x="250" y="50" width="40" height="20" rx="4" fill="#dfe7f5" stroke="#1b3a86" stroke-width="2" id="switch"/>'+
     '<rect x="24" y="100" width="34" height="60" rx="6" fill="#1b3a86"/><text x="41" y="134" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">3V</text>'+
     '<rect x="300" y="126" width="44" height="16" rx="3" fill="#e2c07a" stroke="#8a6b3a" stroke-width="2"/><text x="322" y="160" text-anchor="middle" fill="#4a3200" font-size="10">220Ω</text>'+
     '<circle cx="60" cy="140" r="14" fill="#9aa8c4" id="ledOff"/><circle cx="60" cy="140" r="14" fill="#ffd95e" id="ledOn" opacity="0"/>'+
     '<text x="60" y="176" text-anchor="middle" font-size="10" fill="#475467">LED</text>'+
   '</svg></div>'+
   '<div class="act-bar"><button class="act-btn primary" id="closeSw" style="background:#1fc39a;border-color:#1fc39a">'+esc(L({en:"Close the loop",ar:"أغلق الحلقة"}))+'</button>'+
   '<button class="act-btn" id="openSw" style="background:#fff;border-color:var(--line);color:var(--navy)">'+esc(L({en:"Break the loop",ar:"اكسر الحلقة"}))+'</button></div>'+
   '<div class="readout" id="cOut2">'+esc(L({en:"The loop is open. No current flows.",ar:"الحلقة مفتوحة. لا يمر تيار."}))+'</div>');
  var ledOn=qs("#ledOn",host),sw=qs("#switch",host),out=qs("#cOut2",host);
  function set(v){
    closed=v;
    ledOn.setAttribute("opacity",v?"1":"0");
    sw.setAttribute("fill",v?"#1fc39a":"#dfe7f5");
    out.textContent=v?L({en:"The LED is ON. The loop is closed, so current flows all the way round.",ar:"المصباح مضيء. الحلقة مغلقة، فالتيار يمر حولها كاملة."}):L({en:"The LED is OFF. Break the loop and the current stops.",ar:"المصباح مطفأ. اكسر الحلقة يتوقف التيار."});
    if(v)done("circuit-lab","Circuit lab");
  }
  qs("#closeSw",host).onclick=function(){set(true);};
  qs("#openSw",host).onclick=function(){set(false);};
  sw.style.cursor="pointer";sw.onclick=function(){set(!closed);};
};

/* ---------- conductor test ---------- */
A["conductor-test"]=function(host){
  var objs=[
    {ic:"🪙",t:{en:"Coin",ar:"عملة"},c:true},{ic:"🔑",t:{en:"Key",ar:"مفتاح"},c:true},
    {ic:"🧽",t:{en:"Eraser",ar:"ممحاة"},c:false},{ic:"🖍",t:{en:"Crayon",ar:"قلم شمع"},c:false},
    {ic:"🥄",t:{en:"Spoon",ar:"ملعقة"},c:true},{ic:"🥢",t:{en:"Wooden stick",ar:"عود خشبي"},c:false}
  ];
  var tested={};
  host.innerHTML=frame({en:"Conductor or insulator?",ar:"موصل أم عازل؟"},{en:"Touch each object to the two clips. Does the LED light?",ar:"المس كل شيء بطرفي السلك. هل يضيء المصباح؟"},
   '<div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><svg viewBox="0 0 200 110" style="width:180px">'+
     '<rect width="200" height="110" fill="#f4f8ff"/><circle cx="40" cy="60" r="16" fill="#9aa8c4" id="tled"/>'+
     '<path d="M40 44 V20 H160 V44" stroke="#8a6b3a" stroke-width="5" fill="none"/>'+
     '<path d="M40 76 V92 H160 V76" stroke="#8a6b3a" stroke-width="5" fill="none"/>'+
     '<rect x="86" y="86" width="28" height="14" rx="4" fill="#1b3a86"/>'+
     '<circle cx="160" cy="52" r="5" fill="#2f8ef0"/><circle cx="160" cy="68" r="5" fill="#2f8ef0"/></svg>'+
     '<div class="readout" id="ctOut" style="flex:1;min-width:200px">'+esc(L({en:"Pick an object below.",ar:"اختر شيئاً من الأسفل."}))+'</div></div>'+
   '<div class="obj-grid" id="og">'+objs.map(function(o,i){return '<button class="obj" data-i="'+i+'"><span class="oi">'+o.ic+'</span>'+esc(L(o.t))+'</button>';}).join("")+'</div>'+
   '<table class="tbl" style="margin-top:12px"><thead><tr><th>'+esc(L({en:"Object",ar:"الشيء"}))+'</th><th>'+esc(L({en:"LED lit?",ar:"أضاء؟"}))+'</th><th>'+esc(L({en:"It is a…",ar:"فهو…"}))+'</th></tr></thead><tbody id="tb"></tbody></table>');
  var led=qs("#tled",host),out=qs("#ctOut",host),tb=qs("#tb",host);
  function row(o){
    if(tested[o.t.en])return;
    tested[o.t.en]=1;
    var tr=document.createElement("tr");
    tr.innerHTML='<td>'+o.ic+' '+esc(L(o.t))+'</td><td>'+(o.c?"✅ "+esc(L({en:"Yes",ar:"نعم"})):"❌ "+esc(L({en:"No",ar:"لا"})))+'</td><td>'+esc(o.c?L({en:"Conductor",ar:"موصل"}):L({en:"Insulator",ar:"عازل"}))+'</td>';
    tb.appendChild(tr);
  }
  qsa(".obj",host).forEach(function(b){
    b.onclick=function(){
      var o=objs[+b.dataset.i];
      led.setAttribute("fill",o.c?"#ffd95e":"#9aa8c4");
      out.textContent=L(o.t)+" — "+(o.c?L({en:"the LED lights: it is a conductor.",ar:"المصباح يضيء: إنه موصل."}):L({en:"the LED stays off: it is an insulator.",ar:"المصباح لا يضيء: إنه عازل."}));
      b.classList.add("tested");if(!o.c)b.classList.add("bad");
      row(o);done("conductor-test","Conductor test");
    };
  });
};

/* ---------- arduino blink ---------- */
A["arduino-blink"]=function(host){
  var timer=null,on=false;
  host.innerHTML=frame({en:"Arduino blink",ar:"وميض أردوينو"},{en:"Pin 13 blinks on and off. Change the timings and watch.",ar:"المنفذ ١٣ يومض ويطفئ. غيّر الأزمنة وشاهد."},
   '<div style="display:flex;gap:16px;flex-wrap:wrap;align-items:flex-start">'+
    '<div style="flex:1;min-width:200px"><div class="keyrow"><span class="k">13</span><span style="flex:1">'+esc(L({en:"digital pin 13",ar:"المنفذ الرقمي ١٣"}))+'</span><span id="pinState" class="pill">OFF</span></div>'+
     '<div style="display:grid;place-items:center;margin:14px 0"><div id="led" style="width:64px;height:64px;border-radius:50%;background:#5b6478;box-shadow:inset 0 0 12px rgba(0,0,0,.4);transition:.15s"></div></div>'+
     '<div style="display:flex;gap:10px;flex-wrap:wrap"><label class="small">'+esc(L({en:"ON time (ms)",ar:"زمن الإضاءة"}))+'<br><input id="onMs" type="number" value="500" min="50" step="50" style="width:100px;padding:7px;border:1.5px solid var(--line);border-radius:9px"></label>'+
     '<label class="small">'+esc(L({en:"OFF time (ms)",ar:"زمن الإطفاء"}))+'<br><input id="offMs" type="number" value="500" min="50" step="50" style="width:100px;padding:7px;border:1.5px solid var(--line);border-radius:9px"></label></div>'+
     '<div class="act-bar"><button class="act-btn primary" id="up" style="background:#f2b431;border-color:#f2b431;color:#4a2c00">Upload ▶</button>'+
     '<button class="act-btn" id="halt" style="background:#fff;border-color:var(--line);color:var(--navy)">Stop</button>'+
     '<button class="act-btn" id="sos" style="background:#fff;border-color:var(--line);color:var(--navy)">SOS</button></div></div>'+
    '<div style="flex:1;min-width:220px"><div class="run-log" id="aLog" style="height:190px"></div></div></div>');
  var led=qs("#led",host),st=qs("#pinState",host),lg=qs("#aLog",host);
  function log(m){lg.textContent+=m+"\n";lg.scrollTop=lg.scrollHeight;}
  function stop(){if(timer)clearTimeout(timer);timer=null;led.style.background="#5b6478";led.style.boxShadow="inset 0 0 12px rgba(0,0,0,.4)";st.textContent="OFF";st.className="pill";}
  qs("#halt",host).onclick=stop;
  qs("#up",host).onclick=function(){
    stop();
    var onT=Math.max(50,+qs("#onMs",host).value||500),offT=Math.max(50,+qs("#offMs",host).value||500);
    log("when Arduino starts up\nforever\n  set pin 13 HIGH\n  wait "+onT+" ms\n  set pin 13 LOW\n  wait "+offT+" ms");
    on=true;
    (function tick(){
      if(on){led.style.background="#ffd95e";led.style.boxShadow="0 0 30px 8px rgba(255,217,94,.75)";st.textContent="HIGH";st.className="pill gold";}
      else{led.style.background="#5b6478";led.style.boxShadow="inset 0 0 12px rgba(0,0,0,.4)";st.textContent="LOW";st.className="pill";}
      on=!on;
      timer=setTimeout(tick,on?offT:onT);
    })();
    done("arduino-blink","Arduino blink");
  };
  qs("#sos",host).onclick=function(){
    stop();log("SOS: ... --- ...");
    var seq=[120,120,120,120,120,120,420,120,420,120,420,120,120,120,120,120,120];
    var i=0;
    (function step(){
      if(i>=seq.length){stop();return;}
      led.style.background=(i%2===0)?"#ffd95e":"#5b6478";
      timer=setTimeout(step,seq[i++]);
    })();
    done("arduino-blink","Arduino blink");
  };
};

/* ---------- name tag studio ---------- */
A["name-tag"]=function(host){
  host.innerHTML=frame({en:"Name tag studio",ar:"استوديو بطاقة الاسم"},{en:"A 40 mm × 20 mm × 3 mm tag with 2 mm text. Change it and see the print preview.",ar:"بطاقة ٤٠ × ٢٠ × ٣ مم ونص بارتفاع ٢ مم. غيّرها وشاهد معاينة الطباعة."},
   '<div class="grid-2" style="gap:16px"><div>'+
     '<label class="small">'+esc(L({en:"Your name",ar:"اسمك"}))+'<br><input id="nt" class="name-input" maxlength="12" value="SARA"></label>'+
     '<label class="small" style="display:block;margin-top:10px">'+esc(L({en:"Text height",ar:"ارتفاع النص"}))+': <b id="thv">2</b> mm<input id="th" type="range" min="1" max="5" value="2" style="width:100%"></label>'+
     '<label class="small" style="display:block;margin-top:6px"><input type="checkbox" id="hole"> '+esc(L({en:"Add a hole for a string",ar:"أضف ثقباً للخيط"}))+'</label>'+
     '<div class="readout" id="ntOut" style="margin-top:10px">40 × 20 × 3 mm</div>'+
     '<button class="btn btn-navy btn-sm" style="margin-top:10px" id="ntSave">'+esc(L({en:"Save design",ar:"احفظ التصميم"}))+'</button></div>'+
     '<div><svg viewBox="0 0 300 180" id="ntsvg" style="width:100%;background:#f4f8ff;border-radius:12px">'+
      '<defs><linearGradient id="tagG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5b8ff0"/><stop offset="1" stop-color="#1b3a86"/></linearGradient></defs>'+
      '<g id="tagG2"><rect x="50" y="55" width="200" height="80" rx="10" fill="url(#tagG)"/>'+
      '<rect x="50" y="55" width="200" height="80" rx="10" fill="none" stroke="#0b1e4b" stroke-width="3"/>'+
      '<text id="tagText" x="150" y="105" text-anchor="middle" fill="#fff" font-size="28" font-weight="800" font-family="Segoe UI,Arial">SARA</text>'+
      '<circle id="tagHole" cx="68" cy="72" r="6" fill="#f4f8ff" opacity="0"/></g></svg>'+
      '<p class="small">'+esc(L({en:"This is the shape a slicer would turn into layers. The printer builds the bottom layer first.",ar:"هذا هو الشكل الذي يحوّله المقطّع إلى طبقات. الطابعة تبني الطبقة السفلى أولاً."}))+'</p></div></div>');
  var txt=qs("#nt",host),th=qs("#th",host),hole=qs("#hole",host);
  function upd(){
    var v=(txt.value||"").toUpperCase().slice(0,12)||"SARA";
    qs("#tagText",host).textContent=v;
    qs("#tagText",host).setAttribute("font-size",26*(+th.value)/2);
    qs("#thv",host).textContent=th.value;
    qs("#tagHole",host).setAttribute("opacity",hole.checked?"1":"0");
    qs("#ntOut",host).textContent="40 × 20 × 3 mm · text "+th.value+" mm"+(hole.checked?" · hole Ø 5 mm":"");
    done("name-tag","Name tag studio");
  }
  txt.oninput=upd;th.oninput=upd;hole.onchange=upd;
  qs("#ntSave",host).onclick=function(){S.set("journal",Object.assign({},S.get().journal,{nameTag:{name:txt.value,th:+th.value,hole:hole.checked}}));if(window.UI)UI.toast(L({en:"Design saved on this device.",ar:"حُفظ التصميم على هذا الجهاز."}),"gold");};
  upd();
};

/* ---------- printer animation ---------- */
A["printer-anim"]=function(host){
  host.innerHTML=frame({en:"From screen to printer",ar:"من الشاشة إلى الطابعة"},{en:"Five steps, then the layers build from the bottom up.",ar:"خمس خطوات، ثم تُبنى الطبقات من الأسفل للأعلى."},
   '<div class="cycle" id="psteps">'+["Design","Export STL","Slice","Print layers","Cool & take off"].map(function(s,i){
     return '<button class="cstep" data-i="'+i+'"><span>'+(i+1)+'</span><b>'+esc(L({en:s,ar:["تصميم","صدّر STL","تقطيع","طباعة الطبقات","تبرد وتُرفع"][i]}))+'</b></button>';}).join("")+'</div>'+
   '<div style="display:grid;place-items:center;margin-top:16px"><svg viewBox="0 0 220 160" style="width:240px;background:#f4f8ff;border-radius:12px"><rect width="220" height="160" fill="#f4f8ff"/>'+
     '<rect x="40" y="120" width="140" height="10" rx="3" fill="#1b3a86"/><g id="layers"></g>'+
     '<rect x="150" y="20" width="26" height="100" rx="6" fill="#c7dcff" stroke="#1b3a86" stroke-width="2"/><rect x="150" y="30" width="26" height="18" fill="#f2b431"/></svg></div>'+
   '<div class="readout" id="pOut">'+esc(L({en:"Press a step to walk the road from screen to printer.",ar:"اضغط خطوة لتمشي الطريق من الشاشة إلى الطابعة."}))+'</div>');
  qsa(".cstep",host).forEach(function(b){
    b.onclick=function(){
      var i=+b.dataset.i;
      qsa(".cstep",host).forEach(function(x){x.classList.remove("on");});
      b.classList.add("on");
      var msgs=[["Design the tag in Tinkercad: 40 × 20 × 3 mm.","صمم البطاقة في Tinkercad: ٤٠ × ٢٠ × ٣ مم."],
        ["Export → STL. One file, ready for the slicer.","صدّر → STL. ملف واحد جاهز للمقطّع."],
        ["The slicer cuts the design into thin layers and shows time and plastic.","المقطّع يقسم التصميم إلى طبقات ويعرض الوقت والبلاستيك."],
        ["The printer melts filament and draws each layer.","الطابعة تصهر الخيط وترسم كل طبقة."],
        ["Layers cool, stick, and your tag comes off the plate.","تبرد الطبقات وتلتصق وتُرفع بطاقتك عن اللوح."]];
      qs("#pOut",host).textContent=L({en:msgs[i][0],ar:msgs[i][1]});
      var g=qs("#layers",host);g.innerHTML="";
      var n=(i===3||i===4)?10:0;
      for(var k=0;k<n;k++){var r=document.createElementNS("http://www.w3.org/2000/svg","rect");
        r.setAttribute("x",70);r.setAttribute("y",120-(k+1)*8);r.setAttribute("width",80);r.setAttribute("height",7);
        r.setAttribute("rx",2);r.setAttribute("fill",k%2?"#2f8ef0":"#1b3a86");r.style.opacity="0";g.appendChild(r);
        (function(rr,kk){setTimeout(function(){rr.style.transition="opacity .2s";rr.style.opacity="1";},kk*90);})(r,k);}
      done("printer-anim","Printer");
    };
  });
};

/* ---------- laser keychain ---------- */
A["laser-design"]=function(host){
  var shapes={
    star:"M110 30 L128 78 L180 78 L138 108 L154 158 L110 128 L66 158 L82 108 L40 78 L92 78 Z",
    fish:"M60 95 Q110 45 160 95 Q110 145 60 95 Z M160 95 L190 75 L190 115 Z",
    heart:"M110 150 C40 105 55 50 110 78 C165 50 180 105 110 150 Z",
    circle:"M110 35 A60 60 0 1 1 109.9 35 Z"
  };
  host.innerHTML=frame({en:"Laser keychain",ar:"ميدالية الليزر"},{en:"One closed outline, about 5 cm wide, one small hole. Then watch the cut.",ar:"خط مغلق واحد بعرض نحو ٥ سم وثقب صغير. ثم شاهد القص."},
   '<div style="display:flex;gap:16px;flex-wrap:wrap"><div><div class="tabs" id="shp">'+
     Object.keys(shapes).map(function(k,i){return '<button data-k="'+k+'" class="'+(i===0?"on":"")+'">'+esc(L({en:k,ar:{star:"نجمة",fish:"سمكة",heart:"قلب",circle:"دائرة"}[k]}))+'</button>';}).join("")+'</div>'+
     '<label class="small"><input type="checkbox" id="kh" checked> '+esc(L({en:"Add key ring hole",ar:"أضف ثقب حلقة المفاتيح"}))+'</label>'+
     '<div class="act-bar"><button class="act-btn primary" id="cutBtn" style="background:#f2b431;border-color:#f2b431;color:#4a2c00">✂️ '+esc(L({en:"Preview the cut",ar:"معاينة القص"}))+'</button></div>'+
     '<div class="readout" id="lOut" style="margin-top:10px">'+esc(L({en:"Closed lines only. No tiny thin parts.",ar:"خطوط مغلقة فقط. بلا أجزاء رقيقة صغيرة."}))+'</div></div>'+
     '<svg viewBox="0 0 220 190" style="width:240px;background:#fdf6e8;border-radius:12px" id="lsvg"><rect width="220" height="190" fill="#fdf6e8"/>'+
     '<path id="lpath" d="'+shapes.star+'" fill="none" stroke="#8a6b3a" stroke-width="3"/>'+
     '<circle id="lhole" cx="110" cy="60" r="5" fill="none" stroke="#8a6b3a" stroke-width="3"/></svg></div>');
  var cur="star";
  qsa("#shp button",host).forEach(function(b){
    b.onclick=function(){
      cur=b.dataset.k;qsa("#shp button",host).forEach(function(x){x.classList.toggle("on",x===b);});
      qs("#lpath",host).setAttribute("d",shapes[cur]);
      qs("#lpath",host).setAttribute("stroke-dasharray","");
    };
  });
  qs("#cutBtn",host).onclick=function(){
    var p=qs("#lpath",host);
    var len=p.getTotalLength();
    p.style.transition="none";p.setAttribute("stroke","#8a6b3a");p.setAttribute("stroke-dasharray",len);p.setAttribute("stroke-dashoffset",len);
    requestAnimationFrame(function(){p.style.transition="stroke-dashoffset 2.4s linear";p.setAttribute("stroke-dashoffset",0);});
    setTimeout(function(){p.setAttribute("stroke","#c08b2e");qs("#lOut",host).textContent=L({en:"Cut finished. Now sand the edges and colour your keychain.",ar:"انتهى القص. الآن اصنفر الحواف ولوّن ميداليتك."});},2500);
    qs("#lhole",host).setAttribute("opacity",qs("#kh",host).checked?"1":"0");
    done("laser-design","Laser keychain");
  };
};

/* ---------- animal piano ---------- */
A["animal-piano"]=function(host){
  var animals=[{e:"🐱",n:{en:"Cat",ar:"قطة"},f:523},{e:"🐶",n:{en:"Dog",ar:"كلب"},f:587},{e:"🐸",n:{en:"Frog",ar:"ضفدع"},f:659},{e:"🐼",n:{en:"Panda",ar:"باندا"},f:784}];
  host.innerHTML=frame({en:"Animal piano",ar:"بيانو الحيوانات"},{en:"Tap an animal and hear its note. This is the app you build in App Inventor.",ar:"المس حيواناً واسمع نغمته. هذا هو التطبيق الذي تبنيه في App Inventor."},
   '<div class="piano" id="pn">'+animals.map(function(a,i){return '<button data-i="'+i+'">'+a.e+'<span>'+esc(L(a.n))+'</span></button>';}).join("")+'</div>'+
   '<div class="readout" id="pOut2" style="margin-top:12px">'+esc(L({en:"when Button.Click → call Player.Start",ar:"عند النقر على الزر ← استدعِ Player.Start"}))+'</div>');
  var ctx=null;
  qsa("#pn button",host).forEach(function(b){
    b.onclick=function(){
      var a=animals[+b.dataset.i];
      try{
        ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
        var o=ctx.createOscillator(),g=ctx.createGain();
        o.type="triangle";o.frequency.value=a.f;
        g.gain.setValueAtTime(.18,ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.45);
        o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.45);
      }catch(e){}
      qs("#pOut2",host).textContent=L({en:"when Button.Click → call Player.Start → ",ar:"عند النقر على الزر ← استدعِ Player.Start ← "})+L(a.n);
      done("animal-piano","Animal piano");
    };
  });
};

/* ---------- python turtle ---------- */
A["python-turtle"]=function(host){
  host.innerHTML=frame({en:"Python turtle",ar:"سلحفاة بايثون"},{en:"Type commands, one per line: forward(100), right(90), left(45), repeat 4:",ar:"اكتب الأوامر سطراً لكل أمر: forward(100), right(90), left(45), repeat 4:"},
   '<div style="display:flex;gap:16px;flex-wrap:wrap"><div style="flex:1;min-width:220px">'+
    '<textarea class="code-area" id="code" spellcheck="false">repeat 4:\n  forward(100)\n  right(90)</textarea>'+
    '<div class="act-bar"><button class="act-btn primary" id="runPy" style="background:#f2b431;border-color:#f2b431;color:#4a2c00">▶ '+esc(L({en:"Run",ar:"تشغيل"}))+'</button>'+
    '<button class="act-btn" id="sq">'+esc(L({en:"Square",ar:"مربع"}))+'</button>'+
    '<button class="act-btn" id="tri">'+esc(L({en:"Triangle",ar:"مثلث"}))+'</button>'+
    '<button class="act-btn" id="star">'+esc(L({en:"Star",ar:"نجمة"}))+'</button></div>'+
    '<div class="readout" id="pyOut" style="margin-top:10px"></div></div>'+
    '<canvas id="tc" width="320" height="300" class="turtle-canvas"></canvas></div>');
  var cv=qs("#tc",host),ctx=cv.getContext("2d");
  var st={x:160,y:150,a:-Math.PI/2};
  function clear(){ctx.clearRect(0,0,cv.width,cv.height);ctx.fillStyle="#fbfdff";ctx.fillRect(0,0,cv.width,cv.height);}
  function reset(){st={x:160,y:150,a:-Math.PI/2};clear();}
  function fw(d){var nx=st.x+Math.cos(st.a)*d,ny=st.y+Math.sin(st.a)*d;ctx.beginPath();ctx.moveTo(st.x,st.y);ctx.lineTo(nx,ny);ctx.strokeStyle="#1b3a86";ctx.lineWidth=2.5;ctx.stroke();st.x=nx;st.y=ny;}
  function run(code){
    reset();var lines=code.split("\n").map(function(l){return l.trim();}).filter(Boolean);
    var i=0,loops=[];
    function step(){
      if(i>=lines.length)return;
      var line=lines[i++];
      var m;
      if((m=line.match(/^repeat\s+(\d+)\s*:?$/i))){loops.push({n:+m[1],start:i,end:null,count:0});step();return;}
      if((m=line.match(/^forward\s*\(\s*(-?\d+)\s*\)/i))){fw(+m[1]);}
      else if((m=line.match(/^right\s*\(\s*(-?\d+)\s*\)/i))){st.a+= (+m[1])*Math.PI/180;}
      else if((m=line.match(/^left\s*\(\s*(-?\d+)\s*\)/i))){st.a-= (+m[1])*Math.PI/180;}
      if(loops.length){
        var L0=loops[loops.length-1];
        if(i>=lines.length){
          L0.count++;
          if(L0.count<L0.n){i=L0.start;}else{loops.pop();}
        }
      }
      setTimeout(step,90);
    }
    step();
  }
  qs("#runPy",host).onclick=function(){run(qs("#code",host).value);qs("#pyOut",host).textContent=L({en:"Same ideas as EV3 blocks: order, numbers, repeat.",ar:"نفس أفكار قوالب EV3: الترتيب والأرقام والتكرار."});done("python-turtle","Python turtle");};
  qs("#sq",host).onclick=function(){qs("#code",host).value="repeat 4:\n  forward(100)\n  right(90)";run(qs("#code",host).value);};
  qs("#tri",host).onclick=function(){qs("#code",host).value="repeat 3:\n  forward(120)\n  right(120)";run(qs("#code",host).value);};
  qs("#star",host).onclick=function(){qs("#code",host).value="repeat 5:\n  forward(110)\n  right(144)";run(qs("#code",host).value);};
  clear();
};

/* ---------- panda dance ---------- */
A["panda-dance"]=function(host){
  host.innerHTML=frame({en:"Panda dance (mBlock)",ar:"رقصة الباندا"},{en:"Run the dance script, then change its numbers.",ar:"شغّل برنامج الرقصة ثم غيّر أرقامه."},
   '<div class="panda-stage"><div class="panda" id="pd" style="left:40px;top:80px">🐼</div></div>'+
   '<div class="act-bar"><button class="act-btn primary" id="go" style="background:#1fc39a;border-color:#1fc39a">🚩 '+esc(L({en:"Run the dance",ar:"شغّل الرقصة"}))+'</button>'+
   '<label class="small" style="color:#cfdaf7">'+esc(L({en:"steps",ar:"خطوات"}))+' <input id="stp" type="number" value="20" style="width:70px;padding:6px;border-radius:8px;border:0"></label>'+
   '<label class="small" style="color:#cfdaf7">'+esc(L({en:"turn",ar:"استدارة"}))+' <input id="trn" type="number" value="90" style="width:70px;padding:6px;border-radius:8px;border:0"></label></div>'+
   '<div class="run-log" id="plog" style="margin-top:10px">when green flag clicked\nrepeat 4\n  move 20 steps\n  turn right 90 degrees\n  say Ta-da! for 0.5 s</div>');
  var pd=qs("#pd",host),ang=0,x=40,y=80;
  qs("#go",host).onclick=function(){
    var steps=+qs("#stp",host).value||20,turn=+qs("#trn",host).value||90;
    var i=0;x=40;y=80;ang=0;pd.style.transform="";
    (function tick(){
      if(i>=4)return;
      var rad=ang*Math.PI/180;
      x=Math.max(10,Math.min(240,x+Math.cos(rad)*steps*1.4));
      y=Math.max(10,Math.min(160,y+Math.sin(rad)*steps*1.4));
      ang+=turn;
      pd.style.left=x+"px";pd.style.top=y+"px";pd.style.transform="rotate("+ang+"deg)";
      i++;setTimeout(tick,420);
    })();
    done("panda-dance","Panda dance");
  };
};

/* ---------- web flow ---------- */
A["web-flow"]=function(host){
  host.innerHTML=frame({en:"How the web works",ar:"كيف يعمل الويب"},{en:"Send a request and watch the reply travel back.",ar:"أرسل طلباً وشاهد الرد يعود."},
   '<div class="webflow" style="margin-bottom:14px"><div class="node">💻<br>'+esc(L({en:"You (browser)",ar:"أنت (المتصفح)"}))+'</div><div class="pipe" id="p1"></div>'+
   '<div class="node">🌐<br>'+esc(L({en:"Internet",ar:"الإنترنت"}))+'</div><div class="pipe" id="p2"></div>'+
   '<div class="node">🖥<br>'+esc(L({en:"Server",ar:"الخادم"}))+'</div></div>'+
   '<div class="act-bar"><button class="act-btn primary" id="req" style="background:#2f8ef0;border-color:#2f8ef0">'+esc(L({en:"Send a request",ar:"أرسل طلباً"}))+'</button></div>'+
   '<div class="readout" id="wOut" style="margin-top:10px">'+esc(L({en:"Press send to see the trip.",ar:"اضغط للإرسال لترى الرحلة."}))+'</div>'+
   '<div class="cards-row" style="margin-top:12px"><div class="mini"><b>HTML</b><span>'+esc(L({en:"words and pictures",ar:"الكلمات والصور"}))+'</span></div>'+
   '<div class="mini"><b>CSS</b><span>'+esc(L({en:"colors and style",ar:"الألوان والتنسيق"}))+'</span></div>'+
   '<div class="mini"><b>JavaScript</b><span>'+esc(L({en:"buttons that do things",ar:"أزرار تعمل"}))+'</span></div></div>');
  qs("#req",host).onclick=function(){
    var out=qs("#wOut",host);
    out.textContent=L({en:"Please send this page…",ar:"أرسل هذه الصفحة من فضلك…"});
    setTimeout(function(){out.textContent=L({en:"The request travels along the internet…",ar:"الطلب يسير في الإنترنت…"});},700);
    setTimeout(function(){out.textContent=L({en:"The server finds the page…",ar:"الخادم يجد الصفحة…"});},1400);
    setTimeout(function(){out.textContent=L({en:"Here it is! The browser draws the page on your screen.",ar:"ها هي! المتصفح يرسم الصفحة على شاشتك."});},2100);
    done("web-flow","Web flow");
  };
};

/* ---------- web sketch ---------- */
A["web-sketch"]=function(host){
  var boxes=[{t:{en:"Big title",ar:"عنوان كبير"},h:44},{t:{en:"Photo",ar:"صورة"},h:70},{t:{en:"Buttons: Robots · Projects · Join us",ar:"أزرار: روبوتات · مشاريع · انضم"},h:40},{t:{en:"Contact line",ar:"سطر التواصل"},h:26}];
  host.innerHTML=frame({en:"Web page sketcher",ar:"راسم صفحة الويب"},{en:"Add the four boxes in order, then check it with a partner.",ar:"أضف المربعات الأربعة بالترتيب ثم راجعها مع زميل."},
   '<div style="display:flex;gap:16px;flex-wrap:wrap"><div style="flex:1;min-width:220px" id="skBtns">'+
     boxes.map(function(b,i){return '<button class="act-btn" data-i="'+i+'" style="display:block;width:100%;margin-bottom:8px;background:#fff;border-color:var(--line);color:var(--navy);text-align:start">+ '+esc(L(b.t))+'</button>';}).join("")+
     '<button class="act-btn" id="skClear" style="background:#fff;border-color:var(--line);color:var(--navy)">'+esc(L({en:"Clear",ar:"مسح"}))+'</button>'+
     '<div class="readout" id="skOut" style="margin-top:10px">'+esc(L({en:"Add the boxes in the right order.",ar:"أضف المربعات بالترتيب الصحيح."}))+'</div></div>'+
     '<div class="page-sketch" style="flex:1;min-width:220px" id="skHost"></div></div>');
  var order=[];
  function draw(){
    qs("#skHost",host).innerHTML=order.map(function(i){
      return '<div class="sk-box" style="height:'+boxes[i].h+'px;display:grid;place-items:center">'+esc(L(boxes[i].t))+'</div>';}).join("");
  }
  qsa("[data-i]",host).forEach(function(b){
    b.onclick=function(){
      if(order.length>=4)return;
      order.push(+b.dataset.i);draw();
      var out=qs("#skOut",host);
      if(order.length>=4){
        var ok=order.join(",")==="0,1,2,3";
        out.textContent=ok?L({en:"Correct order: title, photo, buttons, contact line.",ar:"الترتيب الصحيح: العنوان ثم الصورة ثم الأزرار ثم سطر التواصل."})
                         :L({en:"Not yet. Start with the big title, then the photo.",ar:"ليس بعد. ابدأ بالعنوان الكبير ثم الصورة."});
        if(ok)done("web-sketch","Web sketch");
      }
    };
  });
  qs("#skClear",host).onclick=function(){order=[];draw();qs("#skOut",host).textContent=L({en:"Add the boxes in the right order.",ar:"أضف المربعات بالترتيب الصحيح."});};
  draw();
};

/* ---------- design cycle ---------- */
A["design-cycle"]=function(host){
  var steps=[{ic:"❓",t:{en:"Ask",ar:"اسأل"},q:{en:"What problem am I solving?",ar:"ما المشكلة التي أحلها؟"}},
   {ic:"💭",t:{en:"Imagine",ar:"تخيل"},q:{en:"What are three possible ideas?",ar:"ما ثلاثة أفكار ممكنة؟"}},
   {ic:"📝",t:{en:"Plan",ar:"خطط"},q:{en:"What materials and steps do I need?",ar:"ما المواد والخطوات التي أحتاجها؟"}},
   {ic:"🔨",t:{en:"Build",ar:"ابنِ"},q:{en:"What did I build first?",ar:"ماذا بنيت أولاً؟"}},
   {ic:"🧪",t:{en:"Test",ar:"اختبر"},q:{en:"What happened when I tested it?",ar:"ماذا حدث عندما اختبرته؟"}},
   {ic:"🔁",t:{en:"Improve",ar:"حسّن"},q:{en:"What will I change and test again?",ar:"ما الذي سأغيّره وأختبره مرة أخرى؟"}}];
  host.innerHTML=frame({en:"Engineering design cycle",ar:"دورة التصميم الهندسي"},{en:"Walk the six steps and write one line for each.",ar:"امشِ الخطوات الست واكتب سطراً لكل خطوة."},
   '<div class="cycle" id="cyc">'+steps.map(function(s,i){return '<button class="cstep" data-i="'+i+'"><span>'+s.ic+'</span><b>'+esc(L(s.t))+'</b></button>';}).join("")+'</div>'+
   '<div class="journal-field" style="margin-top:16px"><label id="cyq"></label><textarea id="cya" rows="2"></textarea></div>'+
   '<button class="btn btn-navy btn-sm" id="cySave">'+esc(L({en:"Save",ar:"حفظ"}))+'</button>');
  var cur=0;
  function show(){
    qsa(".cstep",host).forEach(function(b){b.classList.toggle("on",+b.dataset.i===cur);});
    qs("#cyq",host).textContent=L(steps[cur].q);
    var j=S.get().journal||{};
    qs("#cya",host).value=(j.cycle&&j.cycle[cur])||"";
  }
  qsa(".cstep",host).forEach(function(b){b.onclick=function(){cur=+b.dataset.i;show();};});
  qs("#cySave",host).onclick=function(){
    var j=Object.assign({},S.get().journal);j.cycle=j.cycle||{};j.cycle[cur]=qs("#cya",host).value;
    S.set("journal",j);if(window.UI)UI.toast(L({en:"Saved on this device.",ar:"حُفظ على هذا الجهاز."}),"gold");
    done("design-cycle","Design cycle");
  };
  show();
};

/* ---------- project journal ---------- */
A["journal"]=function(host){
  var fields=[["project",{en:"My project",ar:"مشروعي"}],["tool",{en:"My tool",ar:"أدواتي"}],
   ["problem",{en:"Ask + Imagine: what problem am I solving?",ar:"اسأل وتخيل: ما المشكلة التي أحلها؟"}],
   ["materials",{en:"Materials",ar:"المواد"}],
   ["plan",{en:"Plan: my four steps",ar:"خطط: خطواتي الأربع"}],
   ["test1",{en:"Test: what happened first?",ar:"الاختبار: ماذا حدث أولاً؟"}],
   ["fix",{en:"What did I fix?",ar:"ماذا أصلحت؟"}],
   ["tries",{en:"How many tries?",ar:"كم محاولة؟"}],
   ["proud",{en:"I am most proud of",ar:"أفتخر بـ"}],
   ["next",{en:"Next time I will",ar:"في المرة القادمة سـ"}]];
  var j=S.get().journal||{};
  host.innerHTML=frame({en:"My project journal",ar:"دفتر مشروعي"},{en:"Engineers write things down. Everything here saves on this device.",ar:"المهندسون يدوّنون. كل ما هنا يُحفظ على هذا الجهاز."},
   fields.map(function(f){return '<div class="journal-field"><label for="j_'+f[0]+'">'+esc(L(f[1]))+'</label><textarea id="j_'+f[0]+'" rows="2">'+esc(j[f[0]]||"")+'</textarea></div>';}).join("")+
   '<div class="act-bar"><button class="act-btn primary" id="jSave" style="background:#1fc39a;border-color:#1fc39a">💾 '+esc(L({en:"Save journal",ar:"احفظ الدفتر"}))+'</button>'+
   '<button class="act-btn" id="jPrint" style="background:#fff;border-color:var(--line);color:var(--navy)">🖨 '+esc(L({en:"Print",ar:"اطبع"}))+'</button></div>');
  qs("#jSave",host).onclick=function(){
    var o={};fields.forEach(function(f){o[f[0]]=qs("#j_"+f[0],host).value;});
    S.set("journal",Object.assign({},S.get().journal,o));
    if(window.UI)UI.toast(L({en:"Journal saved on this device.",ar:"الدفتر محفوظ على هذا الجهاز."}),"gold");
    done("journal","Journal");
  };
  qs("#jPrint",host).onclick=function(){window.print();};
};

/* ---------- game plan ---------- */
A["game-plan"]=function(host){
  var j=S.get().gamePlan||{};
  var boxes=[["world",{en:"1 · My world",ar:"١ · عالمي"},{en:"Where does my game happen?",ar:"أين تحدث لعبتي؟"}],
   ["goal",{en:"2 · My goal",ar:"٢ · هدفي"},{en:"What must the player do to win?",ar:"ماذا يفعل اللاعب ليفوز؟"}],
   ["rules",{en:"3 · My rules",ar:"٣ · قواعدي"},{en:"What is allowed? What is not?",ar:"ما المسموح وما الممنوع؟"}],
   ["surprise",{en:"4 · My surprise",ar:"٤ · مفاجأتي"},{en:"What will make players say WOW?",ar:"ما الذي سيجعل اللاعبين يقولون واو؟"}]];
  host.innerHTML=frame({en:"Game planner",ar:"مخطط اللعبة"},{en:"Fill the four boxes, then read your game card.",ar:"املأ المربعات الأربعة ثم اقرأ بطاقة لعبتك."},
   '<div class="grid-2" style="gap:12px">'+boxes.map(function(b){
     return '<div class="journal-field"><label>'+esc(L(b[1]))+'</label><div class="small">'+esc(L(b[2]))+'</div><textarea id="g_'+b[0]+'" rows="2">'+esc(j[b[0]]||"")+'</textarea></div>';}).join("")+'</div>'+
   '<div class="act-bar"><button class="act-btn primary" id="gSave" style="background:#f2b431;border-color:#f2b431;color:#4a2c00">🎮 '+esc(L({en:"Make my game card",ar:"اصنع بطاقة لعبتي"}))+'</button></div>'+
   '<div id="gCard" style="margin-top:14px"></div>');
  qs("#gSave",host).onclick=function(){
    var o={};boxes.forEach(function(b){o[b[0]]=qs("#g_"+b[0],host).value;});
    S.set("gamePlan",o);
    qs("#gCard",host).innerHTML='<div class="game-card"><div style="font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;color:#f2b431;font-weight:800">'+esc(L({en:"My game",ar:"لعبتي"}))+'</div>'+
      boxes.map(function(b){return '<div class="box"><b>'+esc(L(b[1]))+'</b>'+esc(o[b[0]]||"—")+'</div>';}).join("")+
      '<div style="font-size:.78rem;color:#cfdaf7">Designed by '+(S.get().name||L({en:"a young designer",ar:"مصمم صغير"}))+'</div></div>';
    done("game-plan","Game plan");
  };
};

/* ---------- discover jeddah ---------- */
A["discover-jeddah"]=function(host){
  host.innerHTML=frame({en:"Discover Jeddah",ar:"اكتشف جدة"},{en:"A real open-world game about our city, made with the same four ingredients.",ar:"لعبة عالم مفتوح حقيقية عن مدينتنا، بنفس المكونات الأربعة."},
   '<div class="screen-thumbs"><img src="assets/img/game-2.jpg" alt="Bab Makkah"><img src="assets/img/game-3.jpg" alt="The Boulevard"><img src="assets/img/game-4.jpg" alt="The port"><img src="assets/img/game-5.jpg" alt="The stadium"></div>'+
   '<div class="readout" style="margin-top:10px">'+esc(L({en:"While you play: find the world, the goal, the rules and the surprise. Talk about them with a friend.",ar:"أثناء اللعب: ابحث عن العالم والهدف والقواعد والمفاجأة. تحدث عنها مع صديق."}))+'</div>');
  done("discover-jeddah","Discover Jeddah");
};

/* ---------- digital citizen ---------- */
A["digital-citizen"]=function(host){
  var cases=[
    {q:{en:"A classmate asks for your game password. What do you do?",ar:"زميلك يطلب كلمة سر لعبتك. ماذا تفعل؟"},
     opts:[{t:{en:"Give it: they are a friend",ar:"أعطيها: فهو صديق"},ok:false},
           {t:{en:"Keep it secret and say no kindly",ar:"أحفظها سراً وأرفض بلطف"},ok:true},
           {t:{en:"Post it in the class group",ar:"أنشرها في مجموعة الصف"},ok:false}],
     ex:{en:"Passwords are secrets, even from friends.",ar:"كلمات السر أسرار حتى مع الأصدقاء."}},
    {q:{en:"You want to post a photo of your friend. What first?",ar:"تريد نشر صورة صديقك. ما أول شيء؟"},
     opts:[{t:{en:"Post it: photos are fun",ar:"أنشرها: الصور ممتعة"},ok:false},
           {t:{en:"Ask your friend first",ar:"أسأل صديقي أولاً"},ok:true},
           {t:{en:"Post it and delete later",ar:"أنشرها وأحذفها لاحقاً"},ok:false}],
     ex:{en:"Ask before you post a friend's photo.",ar:"استأذن قبل نشر صورة صديقك."}},
    {q:{en:"An AI tool helped you write your story. What is honest?",ar:"أداة ذكاء اصطناعي ساعدتك في القصة. ما الأمين؟"},
     opts:[{t:{en:"Say that AI helped",ar:"أقول إن الذكاء الاصطناعي ساعدني"},ok:true},
           {t:{en:"Say you wrote every word",ar:"أقول إني كتبت كل كلمة"},ok:false},
           {t:{en:"Say nothing about it",ar:"لا أقول شيئاً"},ok:false}],
     ex:{en:"If an AI helped with your work, say so.",ar:"إذا ساعدك الذكاء الاصطناعي في عملك فاذكر ذلك."}},
    {q:{en:"An online stranger asks to meet you alone. What do you do?",ar:"غريب عبر الإنترنت يطلب لقاءك وحدك. ماذا تفعل؟"},
     opts:[{t:{en:"Meet them quickly",ar:"أقابله بسرعة"},ok:false},
           {t:{en:"Tell a trusted adult and do not go",ar:"أخبر شخصاً بالغاً موثوقاً ولا أذهب"},ok:true},
           {t:{en:"Send them your address",ar:"أرسل له عنواني"},ok:false}],
     ex:{en:"Never meet an online friend in real life without family. Tell a trusted adult.",ar:"لا تقابل صديقاً من الإنترنت دون عائلتك. أخبر شخصاً بالغاً موثوقاً."}}
  ];
  host.innerHTML=frame({en:"Digital citizen",ar:"المواطن الرقمي"},{en:"Choose the best action in each real situation.",ar:"اختر أفضل فعل في كل موقف حقيقي."},
   '<div id="dcHost"></div>');
  var i=0,score=0,box=qs("#dcHost",host);
  function draw(){
    if(i>=cases.length){
      box.innerHTML='<div class="readout">'+esc(L({en:"You scored ",ar:"نتيجتك "}))+score+" / "+cases.length+" · "+esc(score===cases.length?L({en:"You are a great digital citizen!",ar:"أنت مواطن رقمي رائع!"}):L({en:"Read the reasons and try again.",ar:"اقرأ الأسباب وحاول مرة أخرى."}))+'</div>'+
        '<button class="act-btn primary" style="margin-top:10px;background:#f2b431;border-color:#f2b431;color:#4a2c00" id="dcAgain">'+esc(L({en:"Again",ar:"مرة أخرى"}))+'</button>';
      var b=qs("#dcAgain",host);if(b)b.onclick=function(){i=0;score=0;draw();};
      done("digital-citizen","Digital citizen");return;
    }
    var c=cases[i];
    box.innerHTML='<div class="q-head"><span class="q-num">'+(i+1)+'</span><span>'+esc(L(c.q))+'</span></div><div class="opts" id="dcOpts">'+
      c.opts.map(function(o,k){return '<button class="opt" data-k="'+k+'">'+esc(L(o.t))+'</button>';}).join("")+'</div><div class="fb" id="dcFb"></div>';
    qsa("#dcOpts .opt",host).forEach(function(b){
      b.onclick=function(){
        var k=+b.dataset.k;
        qsa("#dcOpts .opt",host).forEach(function(x,j){x.classList.toggle("ok",cases[i].opts[j].ok);if(j===k&&!cases[i].opts[k].ok)x.classList.add("no");});
        if(c.opts[k].ok)score++;
        var fb=qs("#dcFb",host);fb.className="fb show "+(c.opts[k].ok?"good":"bad");
        fb.innerHTML='<b>'+(c.opts[k].ok?"✅":"❌")+'</b> '+esc(L(c.ex));
        i++;setTimeout(draw,1600);
      };
    });
  }
  draw();
};

/* ---------- be the robot ---------- */
A["be-the-robot"]=function(host){
  var cmds=[{k:"F",t:{en:"FORWARD",ar:"تقدّم"},ic:"⬆️"},{k:"L",t:{en:"TURN LEFT",ar:"يسار"},ic:"⬅️"},
    {k:"R",t:{en:"TURN RIGHT",ar:"يمين"},ic:"➡️"},{k:"C",t:{en:"CLAP",ar:"صفّق"},ic:"👏"},{k:"J",t:{en:"JUMP",ar:"اقفز"},ic:"🦘"}];
  host.innerHTML=frame({en:"Be the robot",ar:"كن الروبوت"},{en:"Build a command list and run it. Get from the door (bottom-left) to the desk (star).",ar:"ابنِ قائمة أوامر ونفذها. انتقل من الباب (أسفل اليسار) إلى المكتب (النجمة)."})+
   '<div style="display:flex;gap:16px;flex-wrap:wrap"><div style="flex:1;min-width:220px">'+
   '<div id="cmds" style="display:grid;grid-template-columns:1fr 1fr;gap:8px">'+cmds.map(function(c){
     return '<button class="act-btn" data-c="'+c.k+'" style="background:#fff;border-color:var(--line);color:var(--navy)">'+c.ic+' '+esc(L(c.t))+'</button>';}).join("")+'</div>'+
   '<div class="readout" id="brList" style="margin-top:10px">—</div>'+
   '<div class="act-bar"><button class="act-btn primary" id="brRun" style="background:#f2b431;border-color:#f2b431;color:#4a2c00">▶ '+esc(L({en:"Run",ar:"تشغيل"}))+'</button>'+
   '<button class="act-btn" id="brClr" style="background:#fff;border-color:var(--line);color:var(--navy)">'+esc(L({en:"Clear",ar:"مسح"}))+'</button></div></div>'+
   '<canvas id="brCv" width="300" height="300" style="background:#f4f8ff;border-radius:12px"></canvas></div>';
  var list=[],cv=qs("#brCv",host),ctx=cv.getContext("2d"),G=5,CS=60;
  function draw(pos){
    ctx.clearRect(0,0,300,300);
    for(var x=0;x<=G;x++){ctx.strokeStyle="#dbe4f5";ctx.beginPath();ctx.moveTo(x*CS,0);ctx.lineTo(x*CS,300);ctx.stroke();}
    for(var y=0;y<=G;y++){ctx.strokeStyle="#dbe4f5";ctx.beginPath();ctx.moveTo(0,y*CS);ctx.lineTo(300,y*CS);ctx.stroke();}
    ctx.font="26px serif";ctx.fillText("🚪",8,285);ctx.fillText("⭐",238,48);
    ctx.font="26px serif";ctx.fillText("🧍",pos.x*CS+14,pos.y*CS+40);
  }
  var pos={x:0,y:4,a:0};
  draw(pos);
  qsa("[data-c]",host).forEach(function(b){b.onclick=function(){list.push(b.dataset.c);
    qs("#brList",host).textContent=list.map(function(k){return cmds.filter(function(c){return c.k===k;})[0].ic;}).join(" ");};});
  qs("#brClr",host).onclick=function(){list=[];qs("#brList",host).textContent="—";pos={x:0,y:4,a:0};draw(pos);};
  qs("#brRun",host).onclick=function(){
    pos={x:0,y:4,a:0};var i=0;
    (function step(){
      if(i>=list.length){
        if(pos.x===4&&pos.y===0){done("be-the-robot","Be the robot");qs("#brList",host).textContent="⭐ "+L({en:"You reached the desk!",ar:"وصلت إلى المكتب!"});}
        return;
      }
      var k=list[i++];
      if(k==="F"){var dx=Math.round(Math.cos(pos.a)),dy=Math.round(Math.sin(pos.a));pos.x=Math.max(0,Math.min(4,pos.x+dx));pos.y=Math.max(0,Math.min(4,pos.y+dy));}
      else if(k==="L")pos.a-=Math.PI/2;else if(k==="R")pos.a+=Math.PI/2;
      draw(pos);setTimeout(step,320);
    })();
  };
};

/* ---------- steer sim ---------- */
A["steer-sim"]=function(host){
  host.innerHTML=frame({en:"Steering simulator",ar:"محاكي التوجيه"},{en:"Steering 0 goes straight. -100 and +100 make the robot turn in place: one wheel forward, one backward. Speed changes how fast, not how far.",ar:"التوجيه ٠ مستقيم. و-١٠٠ و+١٠٠ يجعلان الروبوت يلتف في مكانه: عجلة للأمام وعجلة للخلف. السرعة تغيّر الزمن لا المسافة."},
   '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center"><label class="small">'+esc(L({en:"Steering",ar:"التوجيه"}))+' <input id="sv" type="range" min="-100" max="100" step="100" value="0"><b id="svv">0</b></label>'+
   '<label class="small">'+esc(L({en:"Speed %",ar:"السرعة"}))+' <input id="sp" type="range" min="10" max="100" step="10" value="30"><b id="spv">30</b></label>'+
   '<button class="act-btn primary" id="sgo" style="background:#f2b431;border-color:#f2b431;color:#4a2c00">▶ '+esc(L({en:"Move 2 rotations",ar:"تحرك دورتين"}))+'</button></div>'+
   '<canvas id="scv" width="420" height="240" style="width:100%;background:#eef3fb;border-radius:12px;margin-top:12px"></canvas>');
  var cv=qs("#scv",host),ctx=cv.getContext("2d");
  function clear(){ctx.clearRect(0,0,420,240);ctx.fillStyle="#eef3fb";ctx.fillRect(0,0,420,240);ctx.strokeStyle="#dbe4f5";for(var x=0;x<420;x+=40){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,240);ctx.stroke();}}
  clear();
  qs("#sv",host).oninput=function(){qs("#svv",host).textContent=this.value;};
  qs("#sp",host).oninput=function(){qs("#spv",host).textContent=this.value;};
  qs("#sgo",host).onclick=function(){
    var st=+qs("#sv",host).value,sp=+qs("#sp",host).value;
    clear();
    var x=60,y=120,d=2*17.6*3;
    ctx.strokeStyle=sp>70?"#ff6b57":"#1b3a86";ctx.lineWidth=4;
    if(st===0){
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+d,y);ctx.stroke();
      ctx.beginPath();ctx.arc(x+d,y,6,0,Math.PI*2);ctx.fillStyle=ctx.strokeStyle;ctx.fill();
    } else {
      var r=26, cx=x+r, cy=y;
      ctx.beginPath();ctx.arc(cx,cy,r,Math.PI,Math.PI*2,false);ctx.stroke();
      var ex=cx+r*Math.cos(st>0?0:Math.PI), ey=cy+r*Math.sin(st>0?0:Math.PI);
      ctx.beginPath();ctx.arc(ex,ey,6,0,Math.PI*2);ctx.fillStyle=ctx.strokeStyle;ctx.fill();
    }
    ctx.font="13px sans-serif";ctx.fillStyle="#475467";
    ctx.fillText("steering "+st+" · speed "+sp+"% · "+(st===0?"straight "+ (2*17.6).toFixed(1)+" cm":"turns in place"),10,225);
    done("steer-sim","Steering sim");
  };
};

/* ---------- wall mission ---------- */
A["wall-mission"]=function(host){
  host.innerHTML=frame({en:"Stop before the wall",ar:"توقف قبل الحائط"},{en:"Set the stop distance and run. The ultrasonic sensor measures the wall.",ar:"اضبط مسافة التوقف وشغّل. مستشعر المسافة يقيس الحائط."},
   '<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:center"><label class="small">'+esc(L({en:"Stop at",ar:"توقف عند"}))+' <input id="wd" type="range" min="10" max="60" step="5" value="25"><b id="wdv">25 cm</b></label>'+
   '<button class="act-btn primary" id="wgo" style="background:#f2b431;border-color:#f2b431;color:#4a2c00">▶ '+esc(L({en:"Run mission",ar:"نفّذ المهمة"}))+'</button></div>'+
   '<canvas id="wcv" width="440" height="150" style="width:100%;background:#eef3fb;border-radius:12px;margin-top:12px"></canvas>'+
   '<div class="readout" id="wOut" style="margin-top:10px"></div>');
  var cv=qs("#wcv",host),ctx=cv.getContext("2d");
  function draw(x){
    ctx.clearRect(0,0,440,150);ctx.fillStyle="#eef3fb";ctx.fillRect(0,0,440,150);
    ctx.fillStyle="#1b3a86";ctx.fillRect(400,0,40,150);
    ctx.fillStyle="#1b3a86";ctx.fillRect(x,60,34,30);ctx.fillStyle="#f2b431";ctx.fillRect(x+28,68,10,14);
    ctx.font="12px sans-serif";ctx.fillStyle="#475467";ctx.fillText("wall",405,145);
  }
  draw(60);
  qs("#wd",host).oninput=function(){qs("#wdv",host).textContent=this.value+" cm";};
  qs("#wgo",host).onclick=function(){
    var d=+qs("#wd",host).value,target=400-d*4,x=60;
    var iv=setInterval(function(){
      if(x>=target){clearInterval(iv);draw(target);
        qs("#wOut",host).textContent=L({en:"The robot stopped ",ar:"توقف الروبوت على "})+d+" cm "+L({en:"from the wall. Change the number and try again.",ar:"من الحائط. غيّر الرقم وحاول مرة أخرى."});
        done("wall-mission","Wall mission");return;}
      x+=6;draw(x);
    },30);
  };
};

/* ---------- debug lab ---------- */
A["debug-lab"]=function(host){
  var cases=[
    {code:"when program starts\nmove for 2 rotations\nplay beep 1 s",bug:{en:"The robot moves before the motors are set.",ar:"الروبوت يتحرك قبل ضبط المحركات."},fix:"set movement motors to B+C",keys:["motor","b+c","b + c"]},
    {code:"when program starts\nset steering 100\nmove for 2 rotations",bug:{en:"The robot turns right instead of going straight.",ar:"الروبوت يلتف يميناً بدل السير مستقيماً."},fix:"set steering 0",keys:["steering"]},
    {code:"when program starts\nwait until distance < 25\nstart moving",bug:{en:"It waits before moving, so it never reaches the wall.",ar:"ينتظر قبل الحركة فلا يصل للحائط أبداً."},fix:"start moving, then wait until distance < 25",keys:["moving","move","start"]}
  ];
  host.innerHTML=frame({en:"Debug lab",ar:"مختبر الأخطاء"},{en:"Each program has one bug. Find it, then pick the fix.",ar:"كل برنامج فيه خطأ واحد. اعثر عليه ثم اختر الإصلاح."},
   '<div id="dbHost"></div>');
  var i=0,box=qs("#dbHost",host);
  function draw(){
    if(i>=cases.length){box.innerHTML='<div class="readout">'+esc(L({en:"You fixed all three bugs. That is what engineers do.",ar:"أصلحت الأخطاء الثلاثة. هذا ما يفعله المهندسون."}))+'</div>';done("debug-lab","Debug lab");return;}
    var c=cases[i];
    box.innerHTML='<div class="run-log" style="height:auto;white-space:pre-wrap">'+esc(c.code)+'</div>'+
      '<p class="small" style="margin-top:10px"><b>'+esc(L({en:"Problem:",ar:"المشكلة:"}))+'</b> '+esc(L(c.bug))+'</p>'+
      '<div class="fillq"><input id="dbf" placeholder="'+esc(L({en:"your fix…",ar:"إصلاحك…"}))+'"><button class="btn btn-navy btn-sm" id="dbGo">'+esc(L({en:"Check",ar:"تحقق"}))+'</button></div>'+
      '<div class="fb" id="dbFb"></div>';
    qs("#dbGo",host).onclick=function(){
      var v=(qs("#dbf",host).value||"").toLowerCase();
      var ok=(c.keys||[]).some(function(k){return v.indexOf(k)>-1;});
      var fb=qs("#dbFb",host);fb.className="fb show "+(ok?"good":"bad");
      fb.innerHTML=(ok?"✅ ":"❌ ")+esc(L({en:"A good fix: ",ar:"إصلاح مناسب: "}))+esc(c.fix);
      if(ok){i++;setTimeout(draw,1500);}
    };
  }
  draw();
};

/* ---------- journey ---------- */
A["journey"]=function(host){
  var C=window.CONTENT;
  host.innerHTML=frame({en:"My STEAM journey",ar:"رحلتي مع STEAM"},{en:"Every part you finish fills a star.",ar:"كل جزء تنهيه يملأ نجمة."},
   C.parts.map(function(p){var pr=S.partProgress(p);
     return '<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:.86rem;color:#fff"><b>'+esc(p.num+" · "+L(p.title))+'</b><span>'+pr.done+"/"+pr.total+'</span></div>'+
       '<div class="bar" style="background:rgba(255,255,255,.18)"><i style="width:'+pr.pct+'%"></i></div></div>';}).join("")+
   '<div style="margin-top:14px;font-size:1.6rem;letter-spacing:4px;color:#f2b431">'+Array(S.get().stars||0).fill("★").join("")+'</div>');
  done("journey","Journey");
};

/* ---------- game elements ---------- */
A["game-elements"]=function(host){
  var items=[{t:{en:"World",ar:"العالم"},d:{en:"The playground",ar:"ساحة اللعب"}},
   {t:{en:"Goal",ar:"الهدف"},d:{en:"Do not get caught",ar:"ألا تُقبض عليك"}},
   {t:{en:"Rules",ar:"القواعد"},d:{en:"One catcher, safe zones",ar:"مطارد واحد ومناطق آمنة"}},
   {t:{en:"Surprise",ar:"المفاجأة"},d:{en:"You never know who is next",ar:"لا تعرف من سيكون التالي"}}];
  host.innerHTML=frame({en:"Game ingredients",ar:"مكونات اللعبة"},{en:"Tag is a game. Match each ingredient to its answer.",ar:"المطاردة لعبة. طابق كل مكوّن بإجابته."},
   '<div class="match-cols"><div class="match-col" id="gel">'+items.map(function(x,i){return '<button class="match-item" data-i="'+i+'">'+esc(L(x.t))+'</button>';}).join("")+'</div>'+
   '<div class="match-col" id="ger">'+items.map(function(x,i){return {d:x.d,i:i};}).sort(function(){return Math.random()-0.5;}).map(function(x){return '<button class="match-item" data-i="'+x.i+'">'+esc(L(x.d))+'</button>';}).join("")+'</div></div>'+
   '<div class="readout" id="geOut" style="margin-top:10px">0 / 4</div>');
  var sel=null,ok=0;
  qsa("#gel .match-item",host).forEach(function(b){b.onclick=function(){if(b.classList.contains("done"))return;qsa("#gel .match-item",host).forEach(function(x){x.classList.remove("sel");});b.classList.add("sel");sel=b;};});
  qsa("#ger .match-item",host).forEach(function(b){b.onclick=function(){
    if(!sel||b.classList.contains("done"))return;
    if(sel.dataset.i===b.dataset.i){sel.classList.add("done");b.classList.add("done");sel.classList.remove("sel");sel=null;ok++;qs("#geOut",host).textContent=ok+" / 4";if(ok===4)done("game-elements","Game elements");}
    else{b.style.borderColor="#ff6b57";setTimeout(function(){b.style.borderColor="";},600);}
  };});
};
})();

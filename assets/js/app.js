/* STEAM Interactive Learning World — app shell */
(function(){
var C=window.CONTENT, S=window.Store;
var UI={};window.UI=UI;
function lang(){return S.get().lang||"en";}
function L(o){if(o==null)return"";if(typeof o==="string")return o;return o[lang()]||o.en||"";}
function t(k){var v=window.I18N[k];return v?(v[lang()]||v.en):k;}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c];});}
function el(html){var d=document.createElement("div");d.innerHTML=html.trim();return d.firstElementChild;}
function qs(s,r){return (r||document).querySelector(s);}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}
UI.lang=lang;UI.L=L;UI.t=t;UI.esc=esc;UI.el=el;UI.qs=qs;UI.qsa=qsa;

UI.robi=function(size){
  size=size||120;
  return '<svg viewBox="0 0 200 210" width="'+size+'" role="img" aria-label="Robi">'+
  '<defs><linearGradient id="rg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9f2ff"/><stop offset="1" stop-color="#c7dcff"/></linearGradient>'+
  '<linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f8ef0"/><stop offset="1" stop-color="#1b3a86"/></linearGradient>'+
  '<linearGradient id="rg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd468"/><stop offset="1" stop-color="#f2b431"/></linearGradient></defs>'+
  '<ellipse cx="100" cy="196" rx="52" ry="9" fill="#0b1e4b" opacity=".16"/>'+
  '<rect x="88" y="24" width="24" height="12" rx="6" fill="url(#rg3)"/><circle cx="100" cy="20" r="9" fill="#f2b431"/><circle cx="100" cy="20" r="4" fill="#fff8e2"/>'+
  '<rect x="42" y="36" width="116" height="88" rx="26" fill="url(#rg1)" stroke="#1b3a86" stroke-width="4"/>'+
  '<rect x="58" y="56" width="84" height="46" rx="16" fill="#0b1e4b"/>'+
  '<circle cx="80" cy="79" r="10" fill="#7ce8ff"/><circle cx="120" cy="79" r="10" fill="#7ce8ff"/>'+
  '<circle cx="83" cy="76" r="3.4" fill="#fff"/><circle cx="123" cy="76" r="3.4" fill="#fff"/>'+
  '<path d="M88 110 q12 10 24 0" stroke="#1b3a86" stroke-width="4" fill="none" stroke-linecap="round"/>'+
  '<circle cx="52" cy="122" r="7" fill="#f2b431"/><circle cx="148" cy="122" r="7" fill="#f2b431"/>'+
  '<rect x="56" y="128" width="88" height="52" rx="16" fill="url(#rg2)"/>'+
  '<rect x="72" y="142" width="56" height="10" rx="5" fill="#7ce8ff" opacity=".85"/>'+
  '<circle cx="100" cy="166" r="8" fill="url(#rg3)"/><text x="100" y="170" text-anchor="middle" font-size="9" font-weight="700" fill="#4a2c00">R</text>'+
  '<rect x="26" y="132" width="26" height="16" rx="8" fill="#c7dcff" stroke="#1b3a86" stroke-width="3"/>'+
  '<rect x="148" y="132" width="26" height="16" rx="8" fill="#c7dcff" stroke="#1b3a86" stroke-width="3"/>'+
  '</svg>';
};
UI.toast=function(msg,kind){
  var host=qs(".toast")||document.body.appendChild(el('<div class="toast"></div>'));
  var n=el('<div class="t '+(kind||"")+'">'+esc(msg)+'</div>');
  host.appendChild(n);
  setTimeout(function(){n.style.opacity="0";n.style.transform="translateY(10px)";n.style.transition="all .4s";},2200);
  setTimeout(function(){n.remove();},2700);
};
window.refreshHeader=function(){
  var chip=document.querySelector(".chip");
  if(!chip)return;
  chip.textContent="\u2b50 "+(S.get().xp||0)+" XP \u00b7 L"+S.level();
};
function renderHeader(){
  var lv=S.level();
  var nav=[["#/home",t("nav_home")],["#/parts",t("nav_parts")],["#/lab",t("nav_lab")],["#/assess",t("nav_assess")],["#/glossary",t("glossary")],["#/dashboard",t("nav_dash")]];
  var cur=location.hash||"#/home";
  return '<div class="topbar"><div class="wrap topbar-in">'+
    '<a class="brand" href="#/home"><img src="assets/img/logo-taawun.png" alt="Al-Taawun Schools">'+
    '<span class="bt">STEAM World<small>Al-Taawun Schools · Grades 3-4</small></span></a>'+
    '<button class="burger" id="burger" aria-label="Menu">☰</button>'+
    '<nav class="nav" id="nav">'+
      nav.map(function(n){var on=(cur===n[0])||(n[0]==="#/parts"&&cur.indexOf("#/part/")===0);return '<a href="'+n[0]+'" class="'+(on?"on":"")+'">'+esc(n[1])+'</a>';}).join("")+
      '<span class="chip">⭐ '+(S.get().xp||0)+' XP · L'+lv+'</span>'+
      '<button class="lang-btn" id="langBtn">'+t("language")+'</button>'+
    '</nav></div></div>';
}
function bindHeader(){
  var b=qs("#burger"),n=qs("#nav");
  if(b)b.onclick=function(){n.classList.toggle("open");};
  var lb=qs("#langBtn");
  if(lb)lb.onclick=function(){
    var s=S.get();s.lang=(s.lang==="en")?"ar":"en";S.save();
    document.documentElement.lang=s.lang;document.body.dir=(s.lang==="ar")?"rtl":"ltr";
    render();
  };
}
function renderFooter(){
  return '<footer><div class="wrap fgrid">'+
   '<div><b>STEAM Interactive Learning World</b><span>Al-Taawun Schools · STEAM · Grades 3-4</span>'+
   '<small>'+esc(t("saved_locally"))+'</small></div>'+
   '<div><b>'+esc(L(C.meta.title))+'</b><span class="sig">Designed by Dr. Mohamed Hamdy</span>'+
   '<small>Built from the STEAM Booklet (59 pages) · NGSS 3-5-ETS1 · ISTE · CSTA 1B</small></div>'+
   '<div><b>Robi says</b><small>'+esc(L(C.meta.robiHello))+'</small></div>'+
   '</div></footer>';
}
function partCard(p){
  var pr=S.partProgress(p);
  return '<a class="part-card reveal" href="#/part/'+p.id+'">'+
   '<div class="ph" style="background-image:url('+p.img+')"><span class="num">'+esc(t("part"))+" "+esc(p.num)+'</span></div>'+
   '<div class="pb"><h3>'+esc(L(p.title))+'</h3><div class="ar">'+(lang()==="en"?esc(p.title.ar):esc(p.title.en))+'</div>'+
   '<div class="meta"><div class="bar"><i style="width:'+pr.pct+'%"></i></div><span>'+pr.done+"/"+pr.total+'</span></div></div></a>';
}
function stars(n){var s="";for(var i=1;i<=3;i++)s+=(i<=n?"★":"☆");return s;}
function badgeStrip(){
  return '<div class="badges">'+C.badges.map(function(b){
    var got=S.get().badges.indexOf(b.id)>-1;
    return '<div class="badge '+(got?"got":"")+'"><div class="bic">'+b.ic+'</div><b>'+esc(L({en:b.en,ar:b.ar}))+'</b></div>';
  }).join("")+'</div>';
}
UI.stars=stars;

/* ---------- content block renderer ---------- */
function renderBlocks(blocks){
  return (blocks||[]).map(function(b){
    if(b.t==="h")return '<h2>'+esc(L(b))+'</h2>'+(lang()==="en"&&b.ar?'<div class="ar-line">'+esc(b.ar)+'</div>':"");
    if(b.t==="p")return '<p>'+esc(L(b))+'</p>';
    if(b.t==="b")return '<ul class="steps" style="list-style:none">'+b.items.map(function(i){return '<li style="padding-inline-start:34px">'+esc(L(i))+'</li>';}).join("")+'</ul>';
    if(b.t==="cards")return '<div class="cards-row">'+b.items.map(function(i){
      return '<div class="mini"><div class="mi">'+(i.i||"")+'</div><b>'+esc(L(i.t))+'</b><span>'+esc(L(i.d))+'</span></div>';}).join("")+'</div>';
    if(b.t==="steps")return '<ol class="steps">'+b.items.map(function(i){return '<li>'+esc(L(i))+'</li>';}).join("")+'</ol>';
    if(b.t==="table")return '<div class="tbl-wrap"><table class="tbl"><thead><tr>'+b.head.map(function(h){return '<th>'+esc(L(h))+'</th>';}).join("")+'</tr></thead><tbody>'+
      b.rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(L(c))+'</td>';}).join("")+'</tr>';}).join("")+'</tbody></table></div>';
    if(b.t==="note"){var ic={tip:"💡",warn:"⚠️",teacher:"🔒",info:"ℹ️"}[b.kind||"info"];
      return '<div class="note '+(b.kind||"info")+'"><span class="ni">'+ic+'</span><div>'+esc(L(b))+'</div></div>';}
    if(b.t==="photo")return '<figure class="photo-fig"><img loading="lazy" decoding="async" src="'+b.src+'" alt="'+esc(L(b.cap))+'"><figcaption>'+esc(L(b.cap))+'</figcaption></figure>';
    if(b.t==="stars")return '<div class="star-row">'+b.items.map(function(i){
      return '<div class="star-opt"><b>'+stars(i.lvl)+" "+esc(L(i.t))+'</b><span>'+esc(L(i.d))+'</span></div>';}).join("")+'</div>';
    return "";
  }).join("");
}
UI.renderBlocks=renderBlocks;

/* ---------- quiz engine ---------- */
function renderQuiz(host,items,opts){
  opts=opts||{};
  var state={score:0,answered:{},total:items.length};
  host.innerHTML='<div class="quiz"><h2 style="margin-top:0">'+esc(opts.title||t("quick_check"))+'</h2>'+
    '<p class="small" id="qProg">'+esc(t("question"))+" 1 "+esc(t("of"))+" "+items.length+'</p><div class="qhost"></div></div>';
  var qhost=qs(".qhost",host);
  items.forEach(function(it,idx){ qhost.appendChild(buildItem(it,idx)); });
  var foot=el('<div class="q-foot" style="margin-top:18px"></div>');
  var sc=el('<div class="pill gold">'+esc(t("your_score"))+': <b>0</b> / '+items.length+'</div>');
  var again=el('<button class="btn btn-line btn-sm">'+esc(t("restart"))+'</button>');
  again.onclick=function(){renderQuiz(host,items,opts);};
  foot.appendChild(sc);foot.appendChild(again);
  qhost.appendChild(foot);
  function update(){
    sc.innerHTML=esc(t("your_score"))+': <b>'+state.score+'</b> / '+items.length;
    var answered=Object.keys(state.answered).length;
    var pg=qs("#qProg",host);
    if(pg)pg.textContent=t("question")+" "+Math.min(answered+1,items.length)+" "+t("of")+" "+items.length;
    if(answered===items.length){
      var qid=opts.id||"quiz";
      var prev=S.get().quizzes[qid];
      var prevBest=prev?(prev.best||0):0;
      S.saveQuiz(qid,state.score,items.length);
      if(opts.onDone)opts.onDone(state.score,items.length);
      if(!prev||state.score>prevBest){
        if(state.score===items.length)S.addXP(25,t("xp_perfect"));
        else if(state.score>=Math.ceil(items.length*0.7))S.addXP(15,t("xp_passed"));
      }
      UI.toast(t("score_saved")+": "+state.score+"/"+items.length);
      checkBadges();
    }
  }
  function buildItem(it,idx){
    var box=el('<div class="q-item"></div>');
    var head='<div class="q-head"><span class="q-num">'+(idx+1)+'</span><span>'+esc(L(it.q))+'</span></div>';
    var fb=el('<div class="fb"></div>');
    function done(ok){
      if(state.answered[idx])return;
      state.answered[idx]=ok;if(ok)state.score++;
      fb.className="fb show "+(ok?"good":"bad");
      fb.innerHTML='<b>'+(ok?"✅ "+esc(t("correct")):"❌ "+esc(t("wrong")))+'</b><div>'+esc(L(it.ex))+'</div>';
      update();
    }
    if(it.type==="mcq"||!it.type){
      box.innerHTML=head+'<div class="opts">'+it.opts.map(function(o,i){
        return '<button class="opt" data-i="'+i+'"><span class="k">'+String.fromCharCode(65+i)+'</span><span>'+esc(L(o))+'</span></button>';}).join("")+'</div>';
      box.appendChild(fb);
      qsa(".opt",box).forEach(function(btn){
        btn.onclick=function(){
          if(state.answered[idx])return;
          var i=+btn.dataset.i;
          qsa(".opt",box).forEach(function(b,j){b.classList.toggle("ok",j===it.a);if(j===i&&i!==it.a)b.classList.add("no");});
          done(i===it.a);
        };
      });
      if(it.hint){var h=el('<button class="btn btn-line btn-sm" style="margin-top:10px">💡 '+esc(t("hint"))+'</button>');
        h.onclick=function(){fb.className="fb show";fb.innerHTML=esc(L(it.hint));};
        box.appendChild(h);}
    } else if(it.type==="tf"){
      box.innerHTML=head+'<div class="tf-row"><button class="opt" data-v="1">👍 '+esc(L({en:"True",ar:"صح"}))+'</button><button class="opt" data-v="0">👎 '+esc(L({en:"False",ar:"خطأ"}))+'</button></div>';
      box.appendChild(fb);
      qsa(".opt",box).forEach(function(b){b.onclick=function(){done((b.dataset.v==="1")===it.a);qsa(".opt",box).forEach(function(x){x.disabled=true;});};});
    } else if(it.type==="order"){
      box.innerHTML=head+'<div class="order-list"></div>';
      var list=qs(".order-list",box);
      var shuffled=it.items.map(function(x,i){return {x:x,i:i};}).sort(function(){return Math.random()-0.5;});
      shuffled.forEach(function(o){
        var row=el('<div class="order-item"><span class="handle">≡</span><span style="flex:1">'+esc(L(o.x))+'</span>'+
          '<span class="omove"><button type="button" class="omv" data-d="-1" aria-label="'+esc(t("order_up"))+'" title="'+esc(t("order_up"))+'">▲</button>'+
          '<button type="button" class="omv" data-d="1" aria-label="'+esc(t("order_down"))+'" title="'+esc(t("order_down"))+'">▼</button></span></div>');
        row.dataset.i=o.i;list.appendChild(row);
        qsa(".omv",row).forEach(function(btn){
          btn.onclick=function(e){
            e.preventDefault();e.stopPropagation();
            var d=+btn.dataset.d;
            if(d<0&&row.previousElementSibling)list.insertBefore(row,row.previousElementSibling);
            else if(d>0&&row.nextElementSibling)list.insertBefore(row.nextElementSibling,row);
          };
        });
      });
      var chk=el('<button class="btn btn-navy btn-sm" style="margin-top:10px">'+esc(t("check"))+'</button>');
      chk.onclick=function(){
        var cur=qsa(".order-item",list).map(function(r){return +r.dataset.i;});
        var ok=cur.every(function(v,i){return v===it.a[i];});
        qsa(".order-item",list).forEach(function(r,i){r.style.borderColor=cur[i]===it.a[i]?"#1fc39a":"#ff6b57";});
        done(ok);
      };
      box.appendChild(chk);box.appendChild(fb);
    } else if(it.type==="match"){
      box.innerHTML=head+'<div class="match-cols"><div class="match-col left"></div><div class="match-col right"></div></div>';
      var lc=qs(".left",box),rc=qs(".right",box),sel=null,matched=0;
      it.left.forEach(function(o,i){var b=el('<button class="match-item" data-i="'+i+'">'+esc(L(o))+'</button>');lc.appendChild(b);});
      it.right.map(function(o,i){return {o:o,i:i};}).sort(function(){return Math.random()-0.5;}).forEach(function(x){
        var b=el('<button class="match-item" data-i="'+x.i+'">'+esc(L(x.o))+'</button>');rc.appendChild(b);});
      qsa(".match-item",lc).forEach(function(b){
        b.onclick=function(){if(b.classList.contains("done"))return;qsa(".match-item",lc).forEach(function(x){x.classList.remove("sel");});b.classList.add("sel");sel=b;};
      });
      qsa(".match-item",rc).forEach(function(b){
        b.onclick=function(){
          if(!sel||b.classList.contains("done"))return;
          var li=+sel.dataset.i,ri=+b.dataset.i;
          if(it.a[li]===ri){sel.classList.add("done");b.classList.add("done");sel.classList.remove("sel");sel=null;matched++;
            if(matched===it.left.length)done(true);}
          else{b.style.borderColor="#ff6b57";setTimeout(function(){b.style.borderColor="";},700);}
        };
      });
      box.appendChild(fb);
    } else if(it.type==="fill"){
      box.innerHTML=head+'<div class="fillq"><input type="text" placeholder="…" aria-label="answer"><button class="btn btn-navy btn-sm">'+esc(t("check"))+'</button></div>';
      var inp=qs("input",box),btn=qs("button",box);
      var check=function(){
        var v=(inp.value||"").trim().toLowerCase().replace(/[.،,]/g,"");
        var ok=it.a.some(function(a){return v===String(a).toLowerCase();});
        inp.style.borderColor=ok?"#1fc39a":"#ff6b57";done(ok);
      };
      btn.onclick=check;inp.onkeydown=function(e){if(e.key==="Enter")check();};
      box.appendChild(fb);
    }
    return box;
  }
}
UI.renderQuiz=renderQuiz;

/* ---------- badges ---------- */
function checkBadges(){
  var s=S.get(),got=[];
  (C.badges||[]).forEach(function(b){
    if(s.badges.indexOf(b.id)>-1)return;
    var need=b.need||{},ok=false;
    if(need.kind==="part"){
      var p=C.parts.filter(function(x){return x.id===need.part;})[0];
      if(p){var pr=S.partProgress(p);ok=pr.total>0&&pr.done===pr.total;}
    } else if(need.kind==="quiz"){
      var p2=C.parts.filter(function(x){return x.id===need.part;})[0];
      if(p2){var tot=0,n=0;
        p2.lessons.forEach(function(l){var sc=s.quizzes[l.id];if(sc&&sc.total){tot+=(sc.best||0)/sc.total;n++;}});
        ok=n>=3&&(tot/n)>=need.min;}
    } else if(need.kind==="mission"){
      ok=S.missionCount()>=need.n;
    } else if(need.kind==="act"){
      ok=!!s.acts[need.act];
    } else if(need.kind==="all"){
      var ov=S.overall(C.parts);ok=ov.total>0&&ov.done===ov.total;
    }
    if(ok&&S.addBadge(b.id))got.push(b);
  });
  got.forEach(function(b){UI.toast(t("badge_earned")+": "+L({en:b.en,ar:b.ar}),"gold");});
  return got.length;
}
UI.checkBadges=checkBadges;

/* ---------- views ---------- */
function viewHome(){
  var ov=S.overall(C.parts);
  var d=new Date().getDay();
  var chal=C.daily[d%C.daily.length];
  var firstUndone=null;
  C.parts.forEach(function(p){p.lessons.forEach(function(l){if(!firstUndone&&!S.isLessonDone(l.id))firstUndone={p:p,l:l};});});
  var journey=C.parts.map(function(p){
    var pr=S.partProgress(p);
    var cls=pr.pct===100?"done":(pr.pct>0?"now":"");
    return '<div class="stop '+cls+'"><div class="dot">'+(pr.pct===100?"✓":esc(p.num))+'</div><b>'+esc(L(p.title))+'</b><small>'+pr.done+"/"+pr.total+'</small></div>';
  }).join("");
  return '<section class="hero"><div class="wrap hero-grid">'+
    '<div><span class="eyebrow">✨ STEAM · '+esc(t("part"))+' 1–5 + '+esc(t("appendix"))+'</span>'+
    '<h1>'+esc(L(C.meta.welcome)).replace("STEAM Adventure","<em>STEAM Adventure</em>")+'</h1>'+
    '<p class="lead">'+esc(L(C.meta.subtitle))+'</p>'+
    '<div class="hero-cta"><a class="btn btn-gold" href="'+(firstUndone?"#/lesson/"+firstUndone.l.id:"#/parts")+'">🚀 '+esc(firstUndone?t("continue"):t("start"))+'</a>'+
    '<a class="btn btn-ghost" href="#/parts">'+esc(t("explore"))+'</a></div>'+
    '<div class="credit">'+esc(C.meta.credit)+' · '+ov.done+"/"+ov.total+' '+esc(t("lessons_done"))+'</div></div>'+
    '<div class="hero-art">'+UI.robi(360)+'</div></div></section>'+
    '<div class="wrap"><div class="card" style="margin-top:-46px;position:relative;z-index:5;display:flex;gap:14px;align-items:center;flex-wrap:wrap">'+
      '<div style="flex:none">'+UI.robi(64)+'</div>'+
      '<div style="flex:1;min-width:220px"><b style="color:var(--navy)">Robi:</b> '+esc(L(C.meta.robiHello))+'</div>'+
      '<a class="btn btn-navy btn-sm" href="#/dashboard">'+esc(t("nav_dash"))+'</a></div></div>'+
    '<section><div class="wrap"><div class="sec-head"><div><span class="eyebrow-sm">STEAM</span><h2>'+esc(t("disciplines"))+'</h2><p>'+esc(t("disciplines_sub"))+'</p></div></div>'+
      '<div class="disc">'+C.steam.map(function(s){
        return '<div class="d"><div class="ic">'+s.ic+'</div><b>'+esc(L(s.name))+'</b><span>'+esc(L(s.means))+'</span></div>';}).join("")+'</div></div></section>'+
    '<section style="background:#fff;border-block:1px solid var(--line)"><div class="wrap"><div class="sec-head"><div><span class="eyebrow-sm">'+esc(t("journey"))+'</span><h2>'+esc(t("journey"))+'</h2><p>'+esc(t("journey_sub"))+'</p></div><a class="btn btn-line btn-sm" href="#/parts">'+esc(t("all_parts"))+'</a></div>'+
      '<div class="journey">'+journey+'</div>'+
      '<div class="grid-2" style="margin-top:24px"><div class="rec"><div style="font-size:1.6rem">🎯</div><div><b style="color:var(--navy)">'+esc(t("daily"))+'</b><div class="small">'+esc(L(chal))+'</div></div></div>'+
      '<div class="card" style="padding:16px"><b style="color:var(--navy)">'+esc(t("badges"))+'</b><div style="margin-top:10px">'+badgeStrip()+'</div></div></div></div></section>'+
    '<section><div class="wrap"><div class="sec-head"><div><span class="eyebrow-sm">'+esc(t("nav_parts"))+'</span><h2>'+esc(t("parts_title"))+'</h2><p>'+esc(t("parts_sub"))+'</p></div></div><div class="parts">'+C.parts.map(partCard).join("")+'</div></div></section>';
}

function viewParts(){
  return '<div class="wrap"><div class="crumbs"><a href="#/home">'+esc(t("nav_home"))+'</a> › <span>'+esc(t("nav_parts"))+'</span></div>'+
   '<div class="sec-head"><div><h1>'+esc(t("parts_title"))+'</h1><p>'+esc(t("parts_sub"))+'</p></div></div>'+
   '<div class="parts">'+C.parts.map(partCard).join("")+'</div></div>';
}

function viewPart(pid){
  var p=C.parts.filter(function(x){return x.id===pid;})[0];
  if(!p)return viewParts();
  var pr=S.partProgress(p);
  return '<div class="wrap"><div class="crumbs"><a href="#/home">'+esc(t("nav_home"))+'</a> › <a href="#/parts">'+esc(t("nav_parts"))+'</a> › <span>'+esc(L(p.title))+'</span></div>'+
   '<div class="lesson-hero" style="background-image:linear-gradient(140deg,rgba(8,22,57,.86),rgba(27,58,134,.78)),url('+p.img+');background-size:cover;background-position:center">'+
    '<div class="kicker">'+esc(t("part"))+' '+esc(p.num)+'</div><h1>'+esc(L(p.title))+'</h1>'+
    '<div class="ar">'+(lang()==="en"?esc(p.title.ar):esc(p.title.en))+'</div>'+
    '<div style="margin-top:16px;display:flex;gap:14px;flex-wrap:wrap;align-items:center"><span class="pill gold">'+esc(t("your_mission"))+': '+esc(L(p.mission))+'</span>'+
    '<span class="pill green">'+pr.done+"/"+pr.total+' '+esc(t("lessons"))+'</span></div></div>'+
   '<div class="grid-2"><div class="card"><h3 style="margin-top:0;color:var(--navy)">'+esc(t("will_learn"))+'</h3><ul style="margin:0;padding-inline-start:20px">'+
     p.learn.map(function(x){return '<li>'+esc(L(x))+'</li>';}).join("")+'</ul></div>'+
     '<div class="card"><h3 style="margin-top:0;color:var(--navy)">'+esc(t("lessons"))+'</h3>'+
     p.lessons.map(function(l,i){
       var done=S.isLessonDone(l.id);
       return '<a class="keyrow" href="#/lesson/'+l.id+'" style="color:inherit"><span class="k">'+(done?"✓":(i+1))+'</span>'+
         '<div style="flex:1"><b style="color:var(--navy);font-size:.92rem">'+esc(L(l.title))+'</b><div class="small">'+esc(l.title[lang()==="en"?"ar":"en"]||"")+'</div></div>'+
         '<span class="pill '+(done?"green":"")+'">'+(done?esc(t("done")):esc(t("lesson")))+'</span></a>';}).join("")+
     '</div></div></div>';
}

function viewLesson(lid){
  var found=null;
  C.parts.forEach(function(p){p.lessons.forEach(function(l,i){if(l.id===lid)found={p:p,l:l,i:i};});});
  if(!found)return viewParts();
  var p=found.p,l=found.l,idx=found.i;
  var prev=p.lessons[idx-1],next=p.lessons[idx+1];
  var done=S.isLessonDone(l.id);
  var side='<div class="lnav"><h4>'+esc(t("part"))+" "+esc(p.num)+'</h4>'+
    p.lessons.map(function(x,j){
      return '<a href="#/lesson/'+x.id+'" class="'+(x.id===l.id?"on":"")+'"><span class="n">'+(S.isLessonDone(x.id)?"✓":(j+1))+'</span><span>'+esc(L(x.title))+'</span></a>';
    }).join("")+'<div style="margin-top:12px"><a class="btn btn-line btn-sm" style="width:100%" href="#/part/'+p.id+'">'+esc(t("overview"))+'</a></div></div>';
  var body='<div class="crumbs"><a href="#/home">'+esc(t("nav_home"))+'</a> › <a href="#/part/'+p.id+'">'+esc(L(p.title))+'</a> › <span>'+esc(L(l.title))+'</span></div>'+
    '<div class="lesson-hero"><div class="kicker">'+esc(t("part"))+' '+esc(p.num)+' · '+esc(t("lesson"))+' '+(idx+1)+' / '+p.lessons.length+'</div>'+
    '<h1>'+esc(L(l.title))+'</h1><div class="ar">'+(lang()==="en"?esc(l.title.ar||""):esc(l.title.en))+'</div></div>';
  if(l.img)body+='<figure class="photo-fig"><img loading="lazy" decoding="async" src="'+l.img+'" alt="'+esc(L(l.title))+'"></figure>';
  if(l.intro)body+='<div class="block"><p style="font-size:1.05rem;margin:0">'+esc(L(l.intro))+'</p></div>';
  if(l.why)body+='<div class="why"><div class="wic">💡</div><div><b>'+esc(t("why"))+'</b><div>'+esc(L(l.why))+'</div></div></div>';
  if(l.blocks)body+='<div class="block">'+renderBlocks(l.blocks)+'</div>';
  if(l.words)body+='<div class="block"><h2 style="margin-top:0">'+esc(t("word_wall"))+'</h2><p class="small">'+esc(t("tap_to_flip"))+'</p><div class="vocab-grid">'+
     l.words.map(function(w){return '<div class="vocab" data-w="1"><b>'+esc(w.en)+'</b><div class="ar">'+esc(w.ar)+'</div></div>';}).join("")+'</div></div>';
  if(l.robi)body+='<div class="robi-q"><div class="av">'+UI.robi(54)+'</div><div class="q"><b>'+esc(t("robi_asks"))+'</b><p>'+esc(L(l.robi))+'</p></div></div>';
  if(l.act)body+='<div class="act" id="actHost"><div id="actMount"></div></div>';
  if(l.quiz&&l.quiz.length)body+='<div id="quizHost"></div>';
  body+='<div style="display:flex;gap:10px;flex-wrap:wrap;margin:20px 0 10px">'+
    (prev?'<a class="btn btn-line btn-sm" href="#/lesson/'+prev.id+'">← '+esc(t("prev_lesson"))+'</a>':"")+
    '<button class="btn btn-gold btn-sm" id="markDone">'+(done?"✓ "+esc(t("done")):esc(t("mark_done")))+'</button>'+
    (next?'<a class="btn btn-navy btn-sm" href="#/lesson/'+next.id+'">'+esc(t("next_lesson"))+' →</a>':'<a class="btn btn-navy btn-sm" href="#/part/'+p.id+'">'+esc(t("finish_part"))+' →</a>')+
    '</div>';
  return '<div class="wrap"><div class="lside">'+side+'<div>'+body+'</div></div></div>';
}
function afterLesson(lid){
  var found=null;C.parts.forEach(function(p){p.lessons.forEach(function(l){if(l.id===lid)found=l;});});
  if(!found)return;
  var mk=qs("#markDone");
  if(mk)mk.onclick=function(){
    var isNew=S.completeLesson(lid,2);
    if(isNew)S.addXP(10,t("xp_lesson"));
    checkBadges();
    mk.innerHTML="✓ "+t("done");mk.className="btn btn-line btn-sm";
    UI.toast(isNew?t("xp_earned")+": +10 XP":t("done"),isNew?"gold":"");
  };
  qsa(".vocab").forEach(function(v){v.onclick=function(){v.classList.toggle("flip");};});
  if(found.act&&window.Activities){var host=qs("#actMount");if(host)Activities.mount(found.act,host);}
  if(found.quiz&&found.quiz.length){var qh=qs("#quizHost");if(qh)renderQuiz(qh,found.quiz,{id:lid,onDone:function(){S.completeLesson(lid,2);}});}
}

function viewDashboard(){
  var s=S.get(), ov=S.overall(C.parts), lv=S.level();
  var avatars=["🚀","🤖","🔬","🎨","⚙️","📐","💡","🧩"];
  var quizRows=Object.keys(s.quizzes).map(function(k){
    var f=null;C.parts.forEach(function(p){p.lessons.forEach(function(l){if(l.id===k)f=l;});});
    return f?'<tr><td>'+esc(L(f.title))+'</td><td>'+s.quizzes[k].best+"/"+s.quizzes[k].total+'</td></tr>':'';
  }).join("");
  var next=null;
  C.parts.forEach(function(p){p.lessons.forEach(function(l){if(!next&&!S.isLessonDone(l.id))next={p:p,l:l};});});
  var cert='<div class="cert-cta no-print"><div><b style="color:var(--navy)">'+esc(t("cert_title"))+'</b><div class="small">'+esc(t("export_hint"))+'</div></div>'+
      '<div class="cert-cta-btns"><a class="btn btn-gold btn-sm" href="#/certificate">\ud83d\udda8 '+esc(t("cert_open"))+'</a>'+
      '<button class="btn btn-navy btn-sm" id="expBtn">\u2b07 '+esc(t("export_csv"))+'</button></div></div>';
  return '<div class="wrap"><div class="crumbs"><a href="#/home">'+esc(t("nav_home"))+'</a> › <span>'+esc(t("nav_dash"))+'</span></div>'+
   '<div class="sec-head"><div><h1>'+esc(t("dashboard"))+'</h1><p>'+esc(t("saved_locally"))+'</p></div><span class="lvl-badge">🏅 '+esc(t("level"))+' '+lv+'</span></div>'+
   '<div class="dash-top"><div class="card"><label class="small" for="nm">'+esc(t("student_name"))+'</label>'+
     '<input class="name-input" id="nm" value="'+esc(s.name)+'" placeholder="'+esc(t("student_name"))+'">'+
     '<div class="small" style="margin-top:12px">'+esc(t("choose_avatar"))+'</div>'+
     '<div class="avatar-pick">'+avatars.map(function(a){return '<button class="'+(s.avatar===a?"sel":"")+'" data-a="'+a+'">'+a+'</button>';}).join("")+'</div>'+
     '<div class="small" style="margin-top:14px">'+esc(t("progress"))+'</div><div class="xpbar"><i style="width:'+S.levelProgress()+'%"></i></div>'+
     '<div class="small">'+s.xp+' '+esc(t("xp"))+' · '+s.stars+' '+esc(t("stars"))+' · 🔥 '+s.streak+'</div></div>'+
    '<div class="card"><div class="grid-4">'+
      '<div class="stat"><b>'+ov.done+'</b><span>'+esc(t("lessons_done"))+'</span></div>'+
      '<div class="stat"><b>'+ov.pct+'%</b><span>'+esc(t("progress"))+'</span></div>'+
      '<div class="stat"><b>'+S.missionCount()+'</b><span>'+esc(t("challenges_done"))+'</span></div>'+
      '<div class="stat"><b>'+s.xp+'</b><span>'+esc(t("xp"))+'</span></div></div>'+
     '<h3 style="margin-top:20px;color:var(--navy)">'+esc(t("parts_title"))+'</h3>'+
     C.parts.map(function(p){var pr=S.partProgress(p);
       return '<div style="margin-bottom:10px"><div style="display:flex;justify-content:space-between;font-size:.85rem"><b>'+esc(L(p.title))+'</b><span>'+pr.done+"/"+pr.total+'</span></div><div class="bar"><i style="width:'+pr.pct+'%"></i></div></div>';}).join("")+
     (next?'<div class="rec" style="margin-top:16px"><div style="font-size:1.6rem">👉</div><div><b style="color:var(--navy)">'+esc(t("recommended"))+'</b><div class="small">'+esc(L(next.p.title))+" · "+esc(L(next.l.title))+'</div><a class="btn btn-navy btn-sm" style="margin-top:8px" href="#/lesson/'+next.l.id+'">'+esc(t("continue"))+'</a></div></div>':"")+
     '</div></div>'+cert+
   '<div class="card" style="margin-top:18px"><h3 style="margin-top:0;color:var(--navy)">'+esc(t("badges"))+'</h3>'+badgeStrip()+'</div>'+
   '<div class="grid-2" style="margin-top:18px"><div class="card"><h3 style="margin-top:0;color:var(--navy)">'+esc(t("quiz_scores"))+'</h3>'+
     (quizRows?'<table class="tbl"><tbody>'+quizRows+'</tbody></table>':'<p class="small">—</p>')+'</div>'+
     '<div class="card"><h3 style="margin-top:0;color:var(--navy)">'+esc(t("stars"))+'</h3><p class="small">'+esc(t("saved_locally"))+'</p>'+
     '<button class="btn btn-line btn-sm" id="resetBtn">'+esc(t("reset_progress"))+'</button></div></div>'+'</div>';
}
function afterDashboard(){
  var s=S.get();
  var nm=qs("#nm");if(nm)nm.oninput=function(){s.name=nm.value;S.save();};
  qsa(".avatar-pick button").forEach(function(b){b.onclick=function(){s.avatar=b.dataset.a;S.save();qsa(".avatar-pick button").forEach(function(x){x.classList.toggle("sel",x===b);});};});
  checkBadges();
  var eb=qs("#expBtn");if(eb)eb.onclick=exportCSV;
  var rb=qs("#resetBtn");if(rb)rb.onclick=function(){if(confirm(t("reset_confirm"))){localStorage.removeItem("steam-world-v1");location.reload();}};
}

var LAB=[["robot-explorer","🤖",{en:"Robot explorer",ar:"مستكشف الروبوت"},{en:"Tap the robot parts to learn what each one does.",ar:"المس أجزاء الروبوت لتتعلم وظيفة كل جزء."}],
 ["brick-explorer","🔲",{en:"EV3 brick tour",ar:"جولة وحدة EV3"},{en:"Explore the screen, buttons and ports.",ar:"استكشف الشاشة والأزرار والمنافذ."}],
 ["block-coding","🧩",{en:"Block coding studio",ar:"استوديو البرمجة بالقوالب"},{en:"Drag blocks, run your program, solve the mazes.",ar:"اسحب القوالب وشغّل برنامجك وحل المتاهات."}],
 ["circuit-lab","💡",{en:"Circuit lab",ar:"مختبر الدوائر"},{en:"Close the loop and light the LED.",ar:"أغلق الحلقة وأضئ المصباح."}],
 ["conductor-test","🔑",{en:"Conductor or insulator?",ar:"موصل أم عازل؟"},{en:"Test objects in the loop and record results.",ar:"اختبر الأشياء في الحلقة وسجّل النتائج."}],
 ["arduino-blink","⚡",{en:"Arduino blink",ar:"وميض أردوينو"},{en:"Change the timings and watch pin 13 blink.",ar:"غيّر الأزمنة وشاهد المنفذ ١٣ يومض."}],
 ["panda-dance","🐼",{en:"Panda dance (mBlock)",ar:"رقصة الباندا"},{en:"Run the dance script and change its numbers.",ar:"شغّل برنامج الرقصة وغيّر أرقامه."}],
 ["python-turtle","🐢",{en:"Python turtle",ar:"سلحفاة بايثون"},{en:"Type turtle commands and draw shapes.",ar:"اكتب أوامر السلحفاة وارسم أشكالاً."}],
 ["animal-piano","🎹",{en:"Animal piano",ar:"بيانو الحيوانات"},{en:"Tap an animal and hear its note.",ar:"المس حيواناً واسمع نغمته."}],
 ["name-tag","🏷",{en:"Name tag studio",ar:"استوديو بطاقة الاسم"},{en:"Design a printable name tag in 3D.",ar:"صمم بطاقة اسم قابلة للطباعة."}],
 ["printer-anim","🖨",{en:"From screen to printer",ar:"من الشاشة إلى الطابعة"},{en:"Watch the layers build, step by step.",ar:"شاهد الطبقات تُبنى خطوة بخطوة."}],
 ["laser-design","✂️",{en:"Laser keychain",ar:"ميدالية الليزر"},{en:"Design a closed outline and preview the cut.",ar:"صمم خطاً مغلقاً وشاهد معاينة القص."}],
 ["web-flow","🌐",{en:"How the web works",ar:"كيف يعمل الويب"},{en:"Send a request and watch the reply travel.",ar:"أرسل طلباً وشاهد الرد يعود."}],
 ["web-sketch","📝",{en:"Web page sketcher",ar:"راسم صفحة الويب"},{en:"Sketch a page layout, box by box.",ar:"ارسم تخطيط صفحة مربعاً مربعاً."}],
 ["design-cycle","🔄",{en:"Engineering design cycle",ar:"دورة التصميم الهندسي"},{en:"Walk the six steps with your own project.",ar:"امشِ الخطوات الست مع مشروعك."}],
 ["journal","📓",{en:"My project journal",ar:"دفتر مشروعي"},{en:"Write your plan, tests and reflections.",ar:"اكتب خطتك واختباراتك وتأملاتك."}],
 ["game-plan","🎮",{en:"Game planner",ar:"مخطط اللعبة"},{en:"Fill the four boxes and get your game card.",ar:"املأ المربعات الأربعة واحصل على بطاقة لعبتك."}],
 ["discover-jeddah","🏙",{en:"Discover Jeddah",ar:"اكتشف جدة"},{en:"Play the real open-world game about our city.",ar:"العب لعبة العالم المفتوح الحقيقية عن مدينتنا."}],
 ["safety-game","🦺",{en:"Safety sort",ar:"ترتيب السلامة"},{en:"Sort safe and unsafe actions in the lab.",ar:"رتّب الأفعال الآمنة وغير الآمنة."}],
 ["piece-match","🔧",{en:"Piece match",ar:"مطابقة القطع"},{en:"Match LEGO pieces to their jobs.",ar:"طابق قطع LEGO بوظائفها."}],
 ["motor-calc","📏",{en:"Rotation calculator",ar:"حاسبة الدورات"},{en:"Turn rotations into centimetres.",ar:"حوّل الدورات إلى سنتيمترات."}],
 ["sensor-lab","📡",{en:"Sensor lab",ar:"مختبر المستشعرات"},{en:"Pick a sensor and see what it senses.",ar:"اختر مستشعراً وشاهد ما يحس به."}],
 ["steer-sim","🎯",{en:"Steering simulator",ar:"محاكي التوجيه"},{en:"Change steering and speed, watch the path.",ar:"غيّر التوجيه والسرعة وشاهد المسار."}],
 ["wall-mission","🧱",{en:"Stop before the wall",ar:"توقف قبل الحائط"},{en:"Set the stop distance and run the mission.",ar:"اضبط مسافة التوقف ونفّذ المهمة."}],
 ["debug-lab","🐞",{en:"Debug lab",ar:"مختبر الأخطاء"},{en:"Find the bug in each program.",ar:"اعثر على الخطأ في كل برنامج."}],
 ["digital-citizen","🛡",{en:"Digital citizen",ar:"المواطن الرقمي"},{en:"Choose the right action in real scenarios.",ar:"اختر الفعل الصحيح في مواقف حقيقية."}],
 ["be-the-robot","🧍",{en:"Be the robot",ar:"كن الروبوت"},{en:"Build a command sequence and run it on the grid.",ar:"ابنِ تسلسل أوامر ونفذه على الشبكة."}],
 ["game-elements","🎲",{en:"Game ingredients",ar:"مكونات اللعبة"},{en:"Find world, goal, rules and surprise.",ar:"ابحث عن العالم والهدف والقواعد والمفاجأة."}],
 ["build-checklist","✅",{en:"Build checklist",ar:"قائمة فحص البناء"},{en:"Tick the checks and find the weak spot.",ar:"أكمل الفحوص واعثر على نقطة الضعف."}],
 ["journey","🗺",{en:"My STEAM journey",ar:"رحلتي مع STEAM"},{en:"See every part and colour your stars.",ar:"شاهد كل جزء ولوّن نجومك."}]];

function viewLab(){
  return '<div class="wrap"><div class="crumbs"><a href="#/home">'+esc(t("nav_home"))+'</a> › <span>'+esc(t("nav_lab"))+'</span></div>'+
   '<div class="sec-head"><div><h1>'+esc(t("lab_title"))+'</h1><p>'+esc(t("lab_sub"))+'</p></div></div>'+
   '<div class="grid-3">'+LAB.map(function(a){
     return '<div class="card" style="padding:16px"><div style="font-size:1.6rem">'+a[1]+'</div><b style="color:var(--navy);display:block;margin-top:6px">'+esc(L(a[2]))+'</b>'+
       '<div class="small" style="min-height:38px">'+esc(L(a[3]))+'</div>'+
       '<button class="btn btn-navy btn-sm" style="margin-top:10px" data-open="'+a[0]+'">'+esc(t("run"))+'</button></div>';}).join("")+'</div>'+
   '<div class="card" style="margin-top:22px"><div id="labHost"><p class="small">'+esc(t("lab_sub"))+'</p></div></div></div>';
}
function afterLab(){
  qsa("[data-open]").forEach(function(b){b.onclick=function(){
    var host=qs("#labHost");host.innerHTML="";Activities.mount(b.dataset.open,host);
    host.scrollIntoView({behavior:"smooth",block:"start"});
  };});
}

function viewAssess(){
  var rows=C.parts.map(function(p){
    var qc=p.lessons.filter(function(l){return l.kind==="quickcheck";})[0];
    var n=p.lessons.reduce(function(a,l){return a+((l.quiz||[]).length);},0);
    return '<div class="keyrow"><span class="k">'+esc(p.num)+'</span><div style="flex:1"><b style="color:var(--navy)">'+esc(L(p.title))+'</b><div class="small">'+n+' '+esc(t("question"))+'</div></div>'+
      (qc?'<a class="btn btn-line btn-sm" href="#/lesson/'+qc.id+'">'+esc(t("quick_check"))+'</a>':'<span class="small">—</span>')+'</div>';
  }).join("");
  return '<div class="wrap"><div class="crumbs"><a href="#/home">'+esc(t("nav_home"))+'</a> › <span>'+esc(t("nav_assess"))+'</span></div>'+
   '<div class="sec-head"><div><h1>'+esc(t("assess_title"))+'</h1><p>'+esc(t("assess_sub"))+'</p></div></div>'+
   '<div class="card">'+rows+'</div>'+
   '<div class="card" style="margin-top:18px"><h3 style="margin-top:0;color:var(--navy)">'+esc(t("final_challenge"))+'</h3>'+
     '<p class="small">'+esc(t("assess_sub"))+'</p><button class="btn btn-gold" id="startFinal">'+esc(t("start"))+'</button><div id="finalHost" style="margin-top:18px"></div></div></div>';
}
function afterAssess(){
  var b=qs("#startFinal");
  if(b)b.onclick=function(){
    var pool=[];C.parts.forEach(function(p){p.lessons.forEach(function(l){(l.quiz||[]).forEach(function(q){pool.push(q);});});});
    pool=pool.sort(function(){return Math.random()-0.5;}).slice(0,10);
    var host=qs("#finalHost");renderQuiz(host,pool,{id:"final",title:t("final_challenge")});
    b.disabled=true;host.scrollIntoView({behavior:"smooth"});
  };
}

function viewGlossary(){
  var words={},seen={};
  C.parts.forEach(function(p){p.lessons.forEach(function(l){
    (l.words||[]).forEach(function(w){if(seen[w.en])return;seen[w.en]=1;words[w.en]=w;});
  });});
  var list=Object.keys(words).sort();
  return '<div class="wrap"><div class="crumbs"><a href="#/home">'+esc(t("nav_home"))+'</a> › <span>'+esc(t("glossary"))+'</span></div>'+
   '<div class="sec-head"><div><h1>'+esc(t("glossary"))+'</h1><p>'+esc(t("tap_to_flip"))+'</p></div></div>'+
   '<div class="card"><div class="vocab-grid">'+list.map(function(k){
     return '<div class="vocab"><b>'+esc(words[k].en)+'</b><div class="ar">'+esc(words[k].ar||"")+'</div></div>';}).join("")+'</div></div></div>';
}


/* ---------- certificate (A4 print) ---------- */
function viewCertificate(){
  var s=S.get(), ov=S.overall(C.parts), lv=S.level(), d=new Date();
  var dateStr=d.getDate()+" / "+(d.getMonth()+1)+" / "+d.getFullYear();
  var nm=s.name||t("student_name");
  return '<div class="cert-page">'+
    '<div class="cert-toolbar no-print">'+
      '<a class="btn btn-line btn-sm" href="#/dashboard">\u2190 '+esc(t("back_dash"))+'</a>'+
      '<button class="btn btn-gold btn-sm" id="prtBtn">\ud83d\udda8 '+esc(t("print_this"))+'</button>'+
    '</div>'+
    '<div class="cert-sheet" id="sheet">'+
      '<img class="cert-logo" src="assets/img/logo-taawun.png" alt="Al-Taawun Schools">'+
      '<div class="cert-org">Al-Taawun Schools \u00b7 STEAM \u00b7 Grades 3-4</div>'+
      '<div class="cert-rule"></div>'+
      '<h1 class="cert-h">'+esc(t("cert_title"))+'</h1>'+
      '<div class="cert-ar">\u0634\u0647\u0627\u062f\u0629 \u0625\u0646\u062c\u0627\u0632</div>'+
      '<p class="cert-award">'+esc(t("cert_award"))+'</p>'+
      '<div class="cert-name">'+esc(nm)+'</div>'+
      '<div class="cert-nameline"></div>'+
      '<p class="cert-body">'+esc(t("cert_body"))+' <b>'+ov.done+' '+esc(t("cert_of"))+' '+ov.total+' '+esc(t("cert_lessons_word"))+'</b> '+esc(t("cert_earning"))+' <b>'+s.xp+' XP</b> \u00b7 <b>'+esc(t("level"))+' '+lv+'</b>.</p>'+
      '<div class="cert-stats">'+
        '<div><b>'+ov.done+'/'+ov.total+'</b><span>'+esc(t("lessons_done"))+'</span></div>'+
        '<div><b>'+s.xp+'</b><span>'+esc(t("xp"))+'</span></div>'+
        '<div><b>L'+lv+'</b><span>'+esc(t("level"))+'</span></div>'+
        '<div><b>'+S.missionCount()+'</b><span>'+esc(t("challenges_done"))+'</span></div>'+
      '</div>'+
      '<div class="cert-seal">'+UI.robi(140)+'</div>'+
      '<div class="cert-foot">'+
        '<div class="cert-sign"><div class="cert-sig">Dr. Mohamed Hamdy</div><div class="cert-sig-lbl">'+esc(t("cert_teacher"))+'</div></div>'+
        '<div class="cert-sign"><div class="cert-sig">'+esc(dateStr)+'</div><div class="cert-sig-lbl">'+esc(t("cert_date"))+'</div></div>'+
      '</div>'+
      '<div class="cert-credit">Designed by Dr. Mohamed Hamdy</div>'+
    '</div>'+
  '</div>';
}

/* ---------- CSV export ---------- */
function exportCSV(){
  var s=S.get(), d=new Date();
  var p2=function(n){return (n<10?"0":"")+n;};
  var dateStr=d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());
  var q=function(v){v=(v===null||v===undefined)?"":String(v);return '"'+v.replace(/"/g,'""')+'"';};
  var ov=S.overall(C.parts), rows=[];
  rows.push(q("STEAM Interactive Learning World - student progress"));
  rows.push([q("Student"),q(s.name||""),q("Date"),q(dateStr)].join(","));
  rows.push([q("XP"),q(s.xp),q("Level"),q(S.level()),q("Stars"),q(s.stars),q("Streak days"),q(s.streak)].join(","));
  rows.push([q("Lessons done"),q(ov.done),q("Lessons total"),q(ov.total),q("Percent"),q(ov.pct+"%")].join(","));
  rows.push([q("Badges"),q((s.badges||[]).join(" | ")),q("Challenges done"),q(S.missionCount())].join(","));
  rows.push("");
  rows.push([q("Part"),q("Lesson"),q("Status"),q("Quiz best"),q("Quiz out of")].join(","));
  C.parts.forEach(function(pt){pt.lessons.forEach(function(l){
    var sc=s.quizzes[l.id];
    rows.push([q(L(pt.title)),q(L(l.title)),q(S.isLessonDone(l.id)?"done":"not yet"),q(sc?sc.best:""),q(sc?sc.total:"")].join(","));
  });});
  rows.push("");
  rows.push(q("Part summary"));
  rows.push([q("Part"),q("Done"),q("Total"),q("Percent")].join(","));
  C.parts.forEach(function(pt){var pr=S.partProgress(pt);rows.push([q(L(pt.title)),q(pr.done),q(pr.total),q(pr.pct+"%")].join(","));});
  var csv="\ufeff"+rows.join("\r\n");
  window.__lastCSV=csv;
  try{
    var blob=new Blob([csv],{type:"text/csv;charset=utf-8;"});
    var a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="STEAM-progress-"+(s.name?s.name.replace(/[^A-Za-z0-9\u0600-\u06FF_-]+/g,"-")+"-":"")+dateStr+".csv";
    document.body.appendChild(a);a.click();
    setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},2000);
    if(UI.toast)UI.toast(t("export_done"),"gold");
  }catch(e){if(UI.toast)UI.toast("Export failed: "+e.message,"red");}
}

/* ---------- router ---------- */
function render(){
  var s=S.get();
  document.documentElement.lang=s.lang||"en";
  document.body.dir=(s.lang==="ar")?"rtl":"ltr";
  var app=qs("#app");
  var h=location.hash||"#/home";
  if(h==="#/certificate"){
    app.innerHTML=viewCertificate();
    var pb=qs("#prtBtn");if(pb)pb.onclick=function(){window.print();};
    window.scrollTo(0,0);return;
  }
  var body="",after=null;
  if(h.indexOf("#/part/")===0){body=viewPart(h.slice(7));}
  else if(h.indexOf("#/lesson/")===0){var lid=h.slice(9);body=viewLesson(lid);after=function(){afterLesson(lid);};}
  else if(h==="#/parts"){body=viewParts();}
  else if(h==="#/dashboard"){body=viewDashboard();after=afterDashboard;}
  else if(h==="#/lab"){body=viewLab();after=afterLab;}
  else if(h==="#/assess"){body=viewAssess();after=afterAssess;}
  else if(h==="#/glossary"){body=viewGlossary();}
  else{body=viewHome();}
  app.innerHTML=renderHeader()+body+renderFooter();
  bindHeader();
  if(after)try{after();}catch(e){console.error(e);}
  qsa(".reveal").forEach(function(x){x.classList.add("in");});
  window.scrollTo(0,0);
}
window.addEventListener("hashchange",render);
if(document.readyState!=="loading"){S.get();render();}
else{window.addEventListener("DOMContentLoaded",function(){S.get();render();});}
})();

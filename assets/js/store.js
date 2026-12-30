(function(){
  var KEY="steam-world-v1";
  var def={name:"",avatar:"🚀",lang:"en",xp:0,stars:0,lessons:{},quizzes:{},acts:{},missions:{},badges:[],journal:{},gamePlan:{},visits:{},lastDay:"",streak:0};
  var S=null;
  function load(){
    try{var raw=localStorage.getItem(KEY);S=raw?Object.assign({},def,JSON.parse(raw)):Object.assign({},def);}
    catch(e){S=Object.assign({},def);}
    if(!S.lessons)S.lessons={};if(!S.quizzes)S.quizzes={};if(!S.acts)S.acts={};
    if(!S.missions)S.missions={};if(!S.badges)S.badges=[];if(!S.journal)S.journal={};if(!S.gamePlan)S.gamePlan={};
    var now=new Date();
    var pad=function(n){return (n<10?"0":"")+n;};
    var today=now.getFullYear()+"-"+pad(now.getMonth()+1)+"-"+pad(now.getDate());
    if(S.lastDay!==today){
      var yd=new Date(now.getTime()-86400000);
      var y=yd.getFullYear()+"-"+pad(yd.getMonth()+1)+"-"+pad(yd.getDate());
      S.streak=(S.lastDay===y)?(S.streak||0)+1:1;S.lastDay=today;save();
    }
    return S;
  }
  function save(){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
  window.Store={
    get:function(){return S||load();},
    save:save,
    addXP:function(n,reason){
      S.xp=(S.xp||0)+n;save();
      if(window.UI&&UI.toast)UI.toast("+"+n+" XP · "+(reason||""),"gold");
      if(window.refreshHeader)window.refreshHeader();
      return S.xp;
    },
    level:function(){return Math.floor((S.xp||0)/120)+1;},
    levelProgress:function(){return ((S.xp||0)%120)/120*100;},
    completeLesson:function(id,stars){
      if(S.lessons[id]){if(stars&&stars>S.lessons[id].stars){S.lessons[id].stars=stars;}save();return false;}
      S.lessons[id]={done:true,stars:stars||1,ts:Date.now()};S.stars=(S.stars||0)+(stars||1);save();return true;
    },
    isLessonDone:function(id){return !!(S.lessons[id]&&S.lessons[id].done);},
    saveQuiz:function(id,score,total){
      var prev=S.quizzes[id];
      var best=prev?Math.max(prev.best||0,score):score;
      S.quizzes[id]={score:score,total:total,best:best,ts:Date.now()};save();
      return best;
    },
    quizBest:function(id){return S.quizzes[id]?S.quizzes[id].best:0;},
    markAct:function(id){
      if(S.acts[id])return false;
      S.acts[id]=true;save();return true;
    },
    markMission:function(id){
      if(S.missions[id])return false;
      S.missions[id]=true;save();return true;
    },
    missionCount:function(){return Object.keys(S.missions).length;},
    partProgress:function(part){
      var t=part.lessons.length,d=0;
      part.lessons.forEach(function(l){if(S.lessons[l.id])d++;});
      return {done:d,total:t,pct:t?Math.round(d/t*100):0};
    },
    overall:function(parts){
      var t=0,d=0;parts.forEach(function(p){t+=p.lessons.length;d+=p.lessons.filter(function(l){return S.lessons[l.id];}).length;});
      return {done:d,total:t,pct:t?Math.round(d/t*100):0};
    },
    addBadge:function(id){
      if(S.badges.indexOf(id)>-1)return false;
      S.badges.push(id);save();return true;
    },
    set:function(k,v){S[k]=v;save();}
  };
})();

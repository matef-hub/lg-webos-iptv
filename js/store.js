(function(){
/* 0.9.47: parsed copy of each key kept in memory. The old load() ran
JSON.parse on localStorage for every heart and progress bar on every card.
Callers that mutate the object always save() it right after, which refreshes
the copy; a failed save drops it so the next read comes from storage. */
var mem={};
function load(k,d){
  if(Object.prototype.hasOwnProperty.call(mem,k)&&mem[k]!==undefined)return mem[k];
  try{var v=localStorage.getItem(k);if(!v)return d;var o=JSON.parse(v);mem[k]=o;return o;}catch(e){return d;}}
function save(k,v){
  var s=JSON.stringify(v);
  mem[k]=JSON.parse(s);
  try{localStorage.setItem(k,s);return true;}catch(e){}
  /* 0.9.41: storage full: drop expired/oversized metadata cache (regenerable), retry once, then tell the user */
  try{
    var del=[],i,key,n=Date.now();
    for(i=0;i<localStorage.length;i++){key=localStorage.key(i);if(key&&key.indexOf("meta2:")===0){try{var o=JSON.parse(localStorage.getItem(key));if(!o||n-o.at>7*24*3600*1000)del.push(key);}catch(x){del.push(key);}}}
    if(!del.length){for(i=0;i<localStorage.length&&del.length<200;i++){key=localStorage.key(i);if(key&&key.indexOf("meta2:")===0)del.push(key);}}
    del.forEach(function(x){localStorage.removeItem(x);});
    localStorage.setItem(k,s);return true;
  }catch(e2){}
  try{if(window.__storeFull)window.__storeFull();}catch(e3){}
  return false;
}
var S={
  history:function(){var h=load("history",{}),p=S.active()+"|";return Object.keys(h).filter(function(k){return k.indexOf(p)===0;}).map(function(k){return h[k];}).sort(function(a,b){return b.t-a.t;});},
  progressOf:function(it){var h=load("history",{})[S.active()+"|"+it.id];if(h)return {pos:h.pos||0,dur:h.dur||0};return it&&it.type==="episode"?S.epProgOf(it):null;},
  /* 0.9.50: per-episode progress kept apart from the 60-item history, so every episode of a show remembers where you stopped (cap: 40 shows, 400 episodes each) */
  epTouch:function(it,pos,dur){if(!it||it.type!=="episode"||!it.show||!(dur>0))return;var all=load("epprog",{}),k=S.active()+"|"+it.show,o=all[k]||(all[k]={e:{}});o.t=Date.now();o.e[it.id]=[Math.round(pos),Math.round(dur)];var ids=Object.keys(o.e);if(ids.length>400)delete o.e[ids[0]];var ks=Object.keys(all);if(ks.length>40)ks.sort(function(a,b){return all[a].t-all[b].t;}).slice(0,ks.length-40).forEach(function(x){delete all[x];});save("epprog",all);},
  epProgOf:function(it){var a=load("epprog",{})[S.active()+"|"+(it.show||"")],r=a&&a.e&&a.e[it.id];return r?{pos:r[0],dur:r[1]}:null;},
  touch:function(it,pos,dur){var h=load("history",{}),k=S.active()+"|"+it.id,o=h[k]||{};
    h[k]={id:it.id,name:it.name,logo:it.logo,cat:it.cat,type:it.type,url:it.url,seriesId:it.seriesId,streamId:it.streamId,subs:it.subs,show:it.show,season:it.season,ep:it.ep,tmdb:it.tmdb,imdb:it.imdb,year:it.year,t:Date.now(),pos:pos!=null?pos:(o.pos||0),dur:dur!=null?dur:(o.dur||0)};
    var ks=Object.keys(h);if(ks.length>60){ks.sort(function(a,b){return h[a].t-h[b].t;}).slice(0,ks.length-60).forEach(function(x){delete h[x];});}
    save("history",h);},
  prefs:function(){return load("prefs",{});},
  setPref:function(k,v){var p=load("prefs",{});p[k]=v;save("prefs",p);},
  sources:function(){return load("sources",[]);},
  saveSources:function(a){save("sources",a);},
  addSource:function(s){var a=S.sources();s.id="src"+Date.now();a.push(s);S.saveSources(a);S.setActive(s.id);return s;},
  removeSource:function(id){S.saveSources(S.sources().filter(function(s){return s.id!==id;}));if(S.active()===id)S.setActive((S.sources()[0]||{}).id||"");var p=id+"|";["favs","history"].forEach(function(tbl){var d=load(tbl,{}),ch=false;Object.keys(d).forEach(function(k){if(k.indexOf(p)===0){delete d[k];ch=true;}});if(ch)save(tbl,d);});},
  active:function(){return load("active","");},
  setActive:function(id){save("active",id);},
  favs:function(){return load("favs",{});},
  isFav:function(it){return !!S.favs()[S.active()+"|"+it.id];},
  toggleFav:function(it){var f=S.favs(),k=S.active()+"|"+it.id;if(f[k])delete f[k];else f[k]={id:it.id,name:it.name,logo:it.logo,cat:it.cat,type:it.type,url:it.url,seriesId:it.seriesId,streamId:it.streamId};save("favs",f);return !!f[k];},
  favItems:function(){var f=S.favs(),p=S.active()+"|";return Object.keys(f).filter(function(k){return k.indexOf(p)===0;}).map(function(k){return f[k];});}
};
window.Store=S;
})();

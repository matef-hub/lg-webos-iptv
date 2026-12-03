/* oTTo - persistent catalog cache (0.9.41).
   Keeps the parsed live/movies/series lists on the device (IndexedDB through
   FileStore, localStorage fallback) so the app opens instantly and refreshes
   in the background instead of fetching everything on every start.
   Compact array form, one record per source. Xtream stream URLs are not
   stored: they are rebuilt from the current login when the cache is read, so
   a changed server or password never leaves dead URLs behind. The record
   carries a signature of the login it was saved with; any edit to the source
   makes the old cache unreadable. ES5, no dependencies beyond FileStore. */
(function(){
var VER=2;  /* 0.9.47: M3U records carry tvg-id (older caches are ignored and rebuilt) */
function sig(src){return String(src.server||src.url||"")+"|"+String(src.user||"")+"|"+String(src.pass||"");}
function key(src){return "cat."+src.id;}
function enc(kind,src,raw){
  var o={v:VER,at:Date.now(),sig:sig(src),k:kind};
  if(kind==="xtream"){
    o.l=(raw.live||[]).map(function(i){return [+String(i.id).slice(1)||0,i.added||0,i.name,i.logo||"",i.cat||"Other"];});
    o.m=(raw.movies||[]).map(function(i){var ext="mp4",m=/\.([a-z0-9]{2,4})$/i.exec(i.url||"");if(m)ext=m[1];return [i.streamId,i.added||0,i.rating||0,i.name,i.logo||"",i.cat||"Other",ext];});
    o.s=(raw.series||[]).map(function(i){return [i.seriesId,i.added||0,i.rating||0,i.name,i.logo||"",i.cat||"Other"];});
  }else{
    var g=function(i){return [i.id,i.added||0,i.rating||0,i.name,i.logo||"",i.cat||"Other",i.url||"",i.streamId!=null?i.streamId:null,i.seriesId!=null?i.seriesId:null,i.tvgId||""];};
    o.l=(raw.live||[]).map(g);o.m=(raw.movies||[]).map(g);o.s=(raw.series||[]).map(g);
  }
  return JSON.stringify(o);
}
function dec(src,text){
  var o;try{o=JSON.parse(text);}catch(e){return null;}
  if(!o||o.v!==VER||o.sig!==sig(src))return null;
  var raw={live:[],movies:[],series:[]};
  if(o.k==="xtream"){
    var base=Parse.normServer(src.server),eu=encodeURIComponent(src.user),ep=encodeURIComponent(src.pass);
    (o.l||[]).forEach(function(a){raw.live.push({id:"l"+a[0],added:a[1],name:a[2],logo:a[3],cat:a[4],type:"live",url:base+"/live/"+eu+"/"+ep+"/"+a[0]+".m3u8"});});
    (o.m||[]).forEach(function(a){raw.movies.push({id:"v"+a[0],added:a[1],rating:a[2],streamId:a[0],name:a[3],logo:a[4],cat:a[5],type:"movies",url:base+"/movie/"+eu+"/"+ep+"/"+a[0]+"."+(a[6]||"mp4")});});
    (o.s||[]).forEach(function(a){raw.series.push({id:"s"+a[0],added:a[1],rating:a[2],name:a[3],logo:a[4],cat:a[5],type:"series",seriesId:a[0]});});
  }else{
    var g=function(a,t){var i={id:a[0],added:a[1],rating:a[2],name:a[3],logo:a[4],cat:a[5],type:t,url:a[6]};if(a[7]!=null)i.streamId=a[7];if(a[8]!=null)i.seriesId=a[8];if(a[9])i.tvgId=a[9];return i;};
    (o.l||[]).forEach(function(a){raw.live.push(g(a,"live"));});
    (o.m||[]).forEach(function(a){raw.movies.push(g(a,"movies"));});
    (o.s||[]).forEach(function(a){raw.series.push(g(a,"series"));});
  }
  if(!raw.live.length&&!raw.movies.length&&!raw.series.length)return null;
  return {raw:raw,at:o.at||0};
}
function cacheable(src){return !!src&&!!src.id&&(src.kind==="xtream"||src.kind==="m3u");}
function put(src,raw){
  if(!cacheable(src)||!raw)return;
  var kind=src.kind==="m3u"?"m3u":"xtream",text;
  try{text=enc(kind,src,raw);}catch(e){return;}
  try{localStorage.setItem("catAt."+src.id,String(Date.now()));}catch(e){}
  /* a full device just skips the cache: the next load fetches as before */
  FileStore.put(key(src),text,function(){});
}
function get(src,cb){
  if(!cacheable(src)){cb(null);return;}
  FileStore.get(key(src),function(text){
    var r=null;
    if(text!=null){try{r=dec(src,text);}catch(e){r=null;}}
    cb(r);
  });
}
function del(src){if(src&&src.id){try{FileStore.del(key(src),function(){});}catch(e){}try{localStorage.removeItem("catAt."+src.id);}catch(e){}}}
function age(src){try{return +localStorage.getItem("catAt."+src.id)||0;}catch(e){return 0;}}
window.CatCache={put:put,get:get,del:del,age:age};
})();

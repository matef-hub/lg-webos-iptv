/* oTTo - optional TMDB/OMDb metadata layer.
   Cleans provider titles, queries TMDB for posters and Arabic synopsis and
   OMDb for IMDb ratings, and caches results in localStorage for 7 days.
   Everything stays on the TV. Built-in default keys are used until the user
   pastes their own free API keys in Settings -> Metadata. */
(function(){
var TTL=7*24*3600*1000, NS="meta2:", MAXQ=2, rev=0;

function keys(){var p=Store.prefs();return {tmdb:p.tmdbKey||"642343bd95ba9acde5b80e17b2c8cb62",omdb:p.omdbKey||"f650ea3f"};}
function enabled(){var k=keys();return !!(k.tmdb||k.omdb);}

/* Strip years, quality tags, release-group noise and Arabic tags so the title
   matches what TMDB/OMDb expect. */
function clean(title){
  var s=String(title||""),orig=s; /* 0.9.38: never clean a title down to nothing (2012, 1917, Web) */
  s=s.replace(/\[[^\]]*\]|\{[^}]*\}/g," ");
  s=s.replace(/\((?:19|20)\d{2}\)/g," ");
  /* 0.9.41: only strip plausible release years that are not the first token (keeps 2001: A Space Odyssey, Blade Runner 2049, 1917) */
  s=s.replace(/(^|[^\w])((?:19|20)\d{2})\b/g,function(m,a,y,off){return (off===0&&a==="")||+y>new Date().getFullYear()+1?m:a+" ";});
  s=s.replace(/(?:(?:^|[\s.\-_])(?:480|576|720|1080|2160|4320)p)\b/gi," ");
  s=s.replace(/[\s.\-_](?:4k|8k|uhd|fhd|hd|sd|hdr10\+?|hdr|sdr|dv|dolby|vision|atmos)(?=[\s.\-_]|$)/gi," ");
  s=s.replace(/[\s.\-_](?:blu[\s.\-_]?ray|bdrip|brrip|web[\s.\-_]?dl|webrip|hdrip|hdtv|dvdrip|dvdscr|r5|cam|ts|telesync|hc|xvid|divx|x264|x265|h\.?264|h\.?265|hevc|avc|aac|ac3|eac3|dts|mp3|10bit|8bit|remux|proper|repack|extended|uncut|directors?[\s.\-_]?cut|imax|open[\s.\-_]?matte|nf|amzn|dsnp|hmax|hulu|atvp)(?=[\s.\-_]|$)/gi," ");
  s=s.replace(/[\s.\-_](?:مترجم|مدبلج|عربي|حصري|كامل|جودة|عالية|نسخة|اصلية|الحلقة|مسلسل|فيلم)(?=[\s.\-_]|$)/g," ");
  s=s.replace(/\bS\d{1,2}(?:\s*E\d{1,3})?\b/gi," ");
  s=s.replace(/[._]+/g," ").replace(/[-–—]+/g," ").replace(/\s+/g," ").trim();
  if(!s.trim())s=orig.replace(/\[[^\]]*\]|\{[^}]*\}/g," ");
  return s;
}
function yearOf(title){
  var t=String(title||""),mx=new Date().getFullYear()+1,m=/[\(\[]((?:19|20)\d{2})[\)\]]/.exec(t);
  if(m&&+m[1]<=mx)return +m[1];
  var re=/\b((?:19|20)\d{2})\b/g;
  while((m=re.exec(t))){if(m.index>0&&+m[1]<=mx)return +m[1];}
  return 0;
}

function ck(title,type){var y=yearOf(title);return NS+type+":"+clean(title).toLowerCase()+(y?":"+y:"");}
function cacheGet(title,type){
  try{var v=localStorage.getItem(ck(title,type));if(!v)return null;
    var o=JSON.parse(v);if(!o||Date.now()-o.at>TTL)return null;return o.m||null;}catch(e){return null;}
}
function cacheSet(title,type,m){
  try{localStorage.setItem(ck(title,type),JSON.stringify({at:Date.now(),m:m}));rev++;}catch(e){
    /* quota full: drop oldest metadata entries and retry once */
    try{var ks=[],i;for(i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf(NS)===0)ks.push(k);}
      ks.sort(function(a,b){var ta=0,tb=0;try{ta=(JSON.parse(localStorage.getItem(a))||{}).at||0;}catch(e3){} try{tb=(JSON.parse(localStorage.getItem(b))||{}).at||0;}catch(e4){} return ta-tb;});for(i=0;i<Math.min(50,ks.length);i++)localStorage.removeItem(ks[i]);
      localStorage.setItem(ck(title,type),JSON.stringify({at:Date.now(),m:m}));rev++;}catch(e2){}
  }
}

function jget(url,ms){
  return new Promise(function(res,rej){
    var x=new XMLHttpRequest(),t=setTimeout(function(){try{x.abort();}catch(e){}rej(new Error("timeout"));},ms||12000);
    x.open("GET",url,true);
    x.onload=function(){clearTimeout(t);if(x.status>=200&&x.status<300){try{res(JSON.parse(x.responseText));}catch(e){rej(e);}}else rej(new Error("http "+x.status));};
    x.onerror=function(){clearTimeout(t);rej(new Error("net"));};
    x.send();
  });
}

function tmdbPart(title,type,k){
  if(!k.tmdb)return Promise.resolve(null);
  var kind=type==="series"?"tv":"movie",q=encodeURIComponent(clean(title)),y=yearOf(title);
  var u="https://api.themoviedb.org/3/search/"+kind+"?api_key="+encodeURIComponent(k.tmdb)+"&query="+q+"&language=ar&include_adult=false"+(y?(kind==="tv"?"&first_air_date_year=":"&year=")+y:"");
  return jget(u).then(function(j){
    var r=j&&j.results&&j.results[0];
    if(!r&&!y)return null;
    if(!r&&y){ /* retry without the year */
      var u2="https://api.themoviedb.org/3/search/"+kind+"?api_key="+encodeURIComponent(k.tmdb)+"&query="+q+"&language=ar&include_adult=false";
      return jget(u2).then(function(j2){return pick(j2,kind,k);});
    }
    return pick(j,kind,k);
  }).catch(function(){return null;});
}
function pick(j,kind,k){
  var r=j&&j.results&&j.results[0];if(!r)return null;
  var m={poster:r.poster_path?("https://image.tmdb.org/t/p/w342"+r.poster_path):null,
    backdrop:r.backdrop_path?("https://image.tmdb.org/t/p/w780"+r.backdrop_path):null,
    plot:r.overview||"",
    /* keep the original title for non-Arabic productions; Arabic title only
       when the production itself is Arabic */
    titleAr:(r.original_language==="ar"?(r.name||r.title):(r.original_title||r.original_name||r.name||r.title))||"",
    year:((r.release_date||r.first_air_date||"")+"").slice(0,4),
    rating:r.vote_average>0?+r.vote_average.toFixed(1):0,id:r.id,src:"tmdb",
    /* 0.9.54: keep the vote count so the rows can tell a real 8.4 from a lone 10.0 */
    votes:r.vote_count||0,pop:r.popularity||0};
  m.ol=r.original_language||"";
  if(m.plot)return fixPoster(m,r,kind,k);
  /* Arabic overview missing: fall back to the English one */
  var id=r.id,u="https://api.themoviedb.org/3/"+kind+"/"+id+"?api_key="+encodeURIComponent(k.tmdb)+"&language=en";
  return jget(u).then(function(d){if(d&&d.overview)m.plot=d.overview;if(!m.poster&&d&&d.poster_path)m.poster="https://image.tmdb.org/t/p/w342"+d.poster_path;return m;}).catch(function(){return m;}).then(function(m2){return fixPoster(m2,r,kind,k);});
}
/* 0.9.50: the Arabic search returns the Arabic-translated poster. For foreign productions pick the poster in the original language instead (then English, then text-free). Arabic productions are left alone. */
function fixPoster(m,r,kind,k){
  var ol=r.original_language;
  if(!ol||ol==="ar"||!k.tmdb)return Promise.resolve(m);
  var u="https://api.themoviedb.org/3/"+kind+"/"+r.id+"/images?api_key="+encodeURIComponent(k.tmdb)+"&include_image_language="+encodeURIComponent(ol)+",en,null";
  return jget(u).then(function(j){
    var ps=(j&&j.posters)||[],best=null,i;
    var rank=function(p){return p.iso_639_1===ol?0:(p.iso_639_1==="en"?1:(p.iso_639_1==null?2:3));};
    for(i=0;i<ps.length;i++){if(rank(ps[i])<3&&(!best||rank(ps[i])<rank(best)))best=ps[i];}
    if(best&&best.file_path)m.poster="https://image.tmdb.org/t/p/w342"+best.file_path;
    return m;
  }).catch(function(){return m;});
}
function omdbPart(title,type,k){
  if(!k.omdb)return Promise.resolve(null);
  var y=yearOf(title);
  var u="https://www.omdbapi.com/?apikey="+encodeURIComponent(k.omdb)+"&t="+encodeURIComponent(clean(title))+"&type="+(type==="series"?"series":"movie")+(y?"&y="+y:"")+"&plot=short&r=json";
  return jget(u).then(function(j){
    if(!j||j.Response==="False")return null;
    return {rating:j.imdbRating&&j.imdbRating!=="N/A"?+j.imdbRating:0,
      genre:j.Genre&&j.Genre!=="N/A"?j.Genre:"",
      year:j.Year?String(j.Year).slice(0,4):"",
      plot:j.Plot&&j.Plot!=="N/A"?j.Plot:"",
      poster:j.Poster&&j.Poster!=="N/A"?j.Poster:null,src:"omdb"};
  }).catch(function(){return null;});
}

function merge(a,b){
  if(!a)return b;if(!b)return a;
  return {poster:a.poster||b.poster,ol:a.ol||"",backdrop:a.backdrop||null,
    plot:a.plot||b.plot,titleAr:a.titleAr||"",
    year:a.year||b.year,genre:b.genre||"",id:a.id||null, /* OMDb carries the clean genre list */
    rating:(b.src==="omdb"&&b.rating)||a.rating||b.rating||0, /* IMDb rating wins when present */
    src:"tmdb+omdb"};
}

var queue=[],active=0,doneCbs={};
function pump(){
  while(active<MAXQ&&queue.length){
    var job=queue.shift();active++;
    (function(job){
      var k=keys();
      Promise.all([tmdbPart(job.title,job.type,k),omdbPart(job.title,job.type,k)]).then(function(r){
        var m=merge(r[0],r[1]);
        if(m&&(m.poster||m.plot||m.rating))cacheSet(job.title,job.type,m);
        active--;job.cbs.forEach(function(f){try{f(m);}catch(e){}});pump();
      });
    })(job);
  }
}
/* Fetch metadata for a title, calling cb(meta) once (meta may be null). */
function warm(title,type,cb){
  if(!enabled()||!title)return;
  var c=cacheGet(title,type);if(c){cb(c);return;}
  var key=type+":"+clean(title).toLowerCase();
  for(var i=0;i<queue.length;i++)if(queue[i]._k===key){queue[i].cbs.push(cb);return;}
  var job={title:title,type:type,cbs:[cb],_k:key};queue.push(job);pump();
}
/* Synchronous read for rendering: cached meta or null. */
function cached(title,type){return enabled()?cacheGet(title,type):null;}
/* Prefetch a page of items (bounded by the 24-item pagination). */
function warmPage(items,type){
  if(!enabled())return;
  var seen={};
  items.forEach(function(it){
    var n=it&&(it.name||it.title);if(!n||it.type==="live")return;var k=clean(n).toLowerCase();
    if(seen[k])return;seen[k]=1;
    var itype=type||(it.type==="series"?"series":"movie");
    warm(n,itype,function(m){if(!m)return;
      /* update any rendered card for this item */
      try{Array.prototype.forEach.call(document.querySelectorAll(".card"),function(cd){
        if(!cd._item)return;var cn=cd._item.name||cd._item.title;
        if(clean(cn).toLowerCase()!==k)return;
        if(m.poster&&cd._img){
          cd._src=m.poster;
          /* 0.9.38: a fresh page of posters goes through the 8-concurrent image
             queue instead of all loading at once; a card already showing an
             image swaps directly (single load, keeps old behavior) */
          var ap=window.__app;
          if(ap&&ap.queueImg&&!cd._img.src){ap.queueImg(cd);ap.pumpImgs();}
          else{cd._img.src=m.poster;}
        }
        if(m.rating){var bg=cd.querySelector(".badge");if(bg)bg.textContent="★ "+(+m.rating).toFixed(1);
          else if(cd._item.type!=="live"){var bd=document.createElement("div");bd.className="badge";bd.textContent="★ "+(+m.rating).toFixed(1);cd.appendChild(bd);}}
      });}catch(e){}
    });
  });
}

/* 0.9.42: some titles end up cached without a TMDB id (a failed or empty first
   search), so their cast never loaded. This looks the id up on its own, tries
   the title with and without the year, and remembers the answer (a miss for
   one day) so it costs one small request once. */
function idOf(title,type,cb){
  var k=keys();if(!k.tmdb||!title){cb(0);return;}
  var kind=type==="series"?"tv":"movie",key=NS+"id:"+kind+":"+clean(title).toLowerCase()+":"+yearOf(title);
  try{var v=localStorage.getItem(key);if(v){var o=JSON.parse(v);if(Date.now()-o.at<(o.id?TTL:24*3600*1000)){cb(o.id||0);return;}}}catch(e){}
  var q=encodeURIComponent(clean(title)),y=yearOf(title);
  var base="https://api.themoviedb.org/3/search/"+kind+"?api_key="+encodeURIComponent(k.tmdb)+"&query="+q+"&include_adult=false";
  function done(id){try{localStorage.setItem(key,JSON.stringify({at:Date.now(),id:id||0}));}catch(e){}cb(id||0);}
  function first(j){var r=j&&j.results&&j.results[0];return r?r.id:0;}
  jget(base+(y?(kind==="tv"?"&first_air_date_year=":"&year=")+y:"")).then(function(j){
    var id=first(j);if(id||!y){done(id);return;}
    return jget(base).then(function(j2){done(first(j2));});
  }).catch(function(){cb(0);});
}
function castOf(tmdbId,kind,cb){
  var k=keys();if(!k.tmdb||!tmdbId){cb([]);return;}
  var key=NS+"cast:"+kind+":"+tmdbId;
  try{var v=localStorage.getItem(key);if(v){var o=JSON.parse(v);if(Date.now()-o.at<TTL){cb(o.m);return;}}}catch(e){}
  /* 0.9.50: foreign productions keep English actor and character names; Arabic productions stay Arabic */
  var u="https://api.themoviedb.org/3/"+kind+"/"+tmdbId+"?api_key="+encodeURIComponent(k.tmdb)+"&language=en&append_to_response=credits";
  var map=function(j){return ((j&&j.cast)||[]).slice(0,10).map(function(c){
      return {id:c.id,name:c.name,character:c.character||"",
        photo:c.profile_path?("https://image.tmdb.org/t/p/w185"+c.profile_path):null};});};
  var fin=function(cast){try{localStorage.setItem(key,JSON.stringify({at:Date.now(),m:cast}));}catch(e){}cb(cast);};
  jget(u).then(function(d){
    if(d&&d.original_language==="ar"){
      return jget("https://api.themoviedb.org/3/"+kind+"/"+tmdbId+"/credits?api_key="+encodeURIComponent(k.tmdb)+"&language=ar").then(function(j){fin(map(j));});
    }
    fin(map(d&&d.credits));
  }).catch(function(){cb([]);});
}
function personWorks(personId,cb){
  var k=keys();if(!k.tmdb||!personId){cb(null);return;}
  var key=NS+"person:"+personId;
  try{var v=localStorage.getItem(key);if(v){var o=JSON.parse(v);if(Date.now()-o.at<TTL){cb(o.m);return;}}}catch(e){}
  var u="https://api.themoviedb.org/3/person/"+personId+"/combined_credits?api_key="+encodeURIComponent(k.tmdb)+"&language=ar";
  jget(u).then(function(j){
    var seen={},works=(j&&j.cast||[]).filter(function(c){
      if(!c.poster_path||seen[c.media_type+c.id])return false;seen[c.media_type+c.id]=1;
      return (c.vote_count||0)>=5;
    }).map(function(c){
      return {tmdbId:c.id,kind:c.media_type==="tv"?"series":"movie",
        title:c.title||c.name||"",poster:"https://image.tmdb.org/t/p/w342"+c.poster_path,
        year:String(c.release_date||c.first_air_date||"").slice(0,4),
        rating:c.vote_average>0?+c.vote_average.toFixed(1):0,pop:c.popularity||0};});
    works.sort(function(a,b){return b.pop-a.pop;});
    works=works.slice(0,72);
    try{localStorage.setItem(key,JSON.stringify({at:Date.now(),m:works}));}catch(e){}
    cb(works);
  }).catch(function(){cb(null);});
}
window.Meta={clean:clean,yearOf:yearOf,enabled:enabled,keys:keys,cached:cached,warm:warm,warmPage:warmPage,castOf:castOf,idOf:idOf,personWorks:personWorks,rev:function(){return rev;}};
})();

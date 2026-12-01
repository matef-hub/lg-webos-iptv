/* oTTo - XMLTV guide reader (matef fork).
   Lazy, cached and bounded: the guide text is downloaded only when a channel
   actually asks for its programme, kept on the device for 12 hours (IndexedDB
   via FileStore), and parsed down to just the hours around now so a big
   provider file never stays in memory whole. ES5, callbacks/promises only. */
(function(){
var TTL=12*3600*1000;              /* re-download the guide after 12 h */
var WIN_BEFORE=3*3600, WIN_AFTER=8*3600; /* keep only programmes around now */
var sessions={};  /* srcId -> {url, ready, map:{cid:[{title,s,e}]}, loading} */

function prefKey(id){return "epg."+id;}
function urlFor(id){try{return (Store.prefs()||{})[prefKey(id)]||"";}catch(e){return "";}}

/* XMLTV time: 20261201183000 +0200 */
function xtime(s){
  var m=/^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})\s*([+-]\d{4})?/.exec(String(s||""));
  if(!m)return 0;
  var off=0;if(m[7]){var sgn=m[7][0]==="-"?-1:1;off=sgn*((+m[7].slice(1,3))*3600+(+m[7].slice(3))*60);} /* 0.9.38: -0330 is minus 3h30, not -3h+30m */
  return Math.floor(Date.UTC(+m[1],+m[2]-1,+m[3],+m[4],+m[5],+m[6])/1000)-off;
}
function stripTags(s){
  return String(s||"").replace(/<!\[CDATA\[|\]\]>/g,"").replace(/<[^>]*>/g,"").replace(/&nbsp;/g," ").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&amp;/g,"&").trim();
}

/* One pass over the file; keeps every programme in the time window, sorts,
   then trims to at most 12 per channel around now, so current+next always
   survive even with half-hour shows or an unsorted file. The raw text is
   dropped for garbage collection afterwards. */
function parse(text){
  var now=Math.floor(Date.now()/1000),lo=now-WIN_BEFORE,hi=now+WIN_AFTER,map={};
  var re=/<programme\b([^>]*)>([\s\S]*?)<\/programme>/g,m;
  while((m=re.exec(text))){
    var a=m[1];
    var cid=(/\bchannel="([^"]*)"/.exec(a)||[])[1];
    var st=xtime((/\bstart="([^"]*)"/.exec(a)||[])[1]);
    var en=xtime((/\bstop="([^"]*)"/.exec(a)||[])[1]);
    if(!cid||!st)continue;
    if(en&&en<lo)continue;
    if(st>hi)continue;
    var t=(/<title[^>]*>([\s\S]*?)<\/title>/.exec(m[2])||[])[1];
    var arr=map[cid]||(map[cid]=[]);
    arr.push({title:stripTags(t),s:st,e:en});
  }
  for(var k in map){
    var a2=map[k];a2.sort(function(x,y){return x.s-y.s;});
    if(a2.length>12){
      var idx=0;
      while(idx<a2.length-1&&a2[idx].e&&a2[idx].e<=now)idx++;
      var from=Math.max(0,Math.min(idx-2,a2.length-12));
      map[k]=a2.slice(from,from+12);
    }
  }
  return map;
}

function fetchText(url){
  if(window.EpgFetch)return window.EpgFetch(url);
  return new Promise(function(res,rej){
    var done=false,c=(typeof AbortController!=="undefined")?new AbortController():null;
    var t=setTimeout(function(){if(done)return;done=true;if(c){try{c.abort();}catch(e){}}rej(new Error("The guide server took too long."));},60000);
    fetch(url,c?{signal:c.signal}:{}).then(function(r){
      if(!r.ok)throw new Error("HTTP "+r.status);
      return r.text();
    }).then(function(x){if(!done){done=true;clearTimeout(t);res(x);}},function(e){if(!done){done=true;clearTimeout(t);rej(e);}});
  });
}

function ensure(id){
  var S=sessions[id];
  if(S&&S.ready)return Promise.resolve(S);
  if(S&&S.loading)return S.loading;
  var url=urlFor(id);
  if(!url)return Promise.resolve(null);
  S=sessions[id]=sessions[id]||{url:url,ready:false,map:{},loading:null};
  S.loading=new Promise(function(res){
    var at=0;try{at=+(Store.prefs()["epg.at."+id]||0);}catch(e){}
    var finish=function(){S.loading=null;res(S.ready?S:null);};
    var useCached=function(text){
      if(text==null)return false;
      try{S.map=parse(text);S.ready=true;}catch(e){}
      return S.ready;
    };
    var download=function(){
      fetchText(url).then(function(text){
        try{FileStore.put(prefKey(id),text,function(){});Store.setPref("epg.at."+id,Date.now());}catch(e){}
        useCached(text);finish();
      },function(){finish();});
    };
    if(Date.now()-at<TTL){
      FileStore.get(prefKey(id),function(text){
        if(useCached(text)){finish();return;}
        download();
      });
    }else download();
  });
  return S.loading;
}

window.Epg={
  /* does this source have a guide link at all? */
  has:function(id){return !!urlFor(id);},
  /* current and next programme for a tvg-id; cb(null) when unknown */
  nowNext:function(id,tvgId,cb){
    if(!tvgId||!urlFor(id)){cb(null);return;}
    ensure(id).then(function(S){
      if(!S){cb(null);return;}
      var arr=S.map[tvgId];
      if(!arr||!arr.length){cb(null);return;}
      var now=Math.floor(Date.now()/1000),cur=null,nxt=null;
      for(var i=0;i<arr.length;i++){
        var p=arr[i];
        if(p.s<=now&&(!p.e||p.e>now)){cur=p;if(i+1<arr.length)nxt=arr[i+1];break;}
        if(p.s>now){nxt=p;break;}
      }
      if(!cur){cb(null);return;}   /* only a future entry: never mislabel it "Now" */
      var out=[cur];if(nxt&&nxt!==cur)out.push(nxt);
      cb(out);
    });
  }
};
})();

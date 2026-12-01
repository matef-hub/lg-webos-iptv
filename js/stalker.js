/* Stalker / Ministra portal login (bring your own portal).
   Works only where Mimo has a native helper that can send its own headers:
   the LG webOS helper service and the Android app. A browser page cannot send
   the MAC cookie or the portal's User-Agent, so there the app says so instead.
   No channels are shipped: everything comes from the user's own portal. */
(function(){
var MAG_UA="Mozilla/5.0 (QtEmbedded; U; Linux; C) AppleWebKit/533.3 (KHTML, like Gecko) MAG200 stbapp ver: 2 rev: 250 Safari/533.3";
var andSeq=0;
var lastSession=null;  /* {base,mac,token} of the portal that loaded last; create_link needs it at play time */

function nativeOK(){return (typeof window.MimoNative!=="undefined"&&window.MimoNative&&window.MimoNative.fetchH)||(typeof window.PalmServiceBridge!=="undefined")||!!window.__portalTest;}
function trimSlash(u){return String(u||"").replace(/\/+$/,"");}
function withScheme(u){u=String(u||"").trim();if(!u)return "";if(!/^https?:\/\//i.test(u))u="http://"+u;return trimSlash(u);}
function bases(portal){
  var u=withScheme(portal),out=[];
  if(!u)return out;
  out.push(u);
  if(!/\/c$/i.test(u)&&!/\/stalker_portal/i.test(u)){out.push(u+"/c");out.push(u+"/stalker_portal/c");}
  return out;
}
function cookieFor(mac){return "mac="+encodeURIComponent(String(mac||"").replace(/[^0-9A-Fa-f:]/g,""))+"; stb_lang=en; timezone=Europe%2FLondon; adid=;";
}

/* one request, through whichever helper this device has */
function req(url,headers,ms){
  headers=headers||{};
  return new Promise(function(res,rej){
    if(typeof window.MimoNative!=="undefined"&&window.MimoNative&&window.MimoNative.fetchH){
      var cb="__sk"+(++andSeq);
      window[cb]=function(j){
        window[cb]=null;
        var m;try{m=JSON.parse(j);}catch(e){return rej(new Error("helper reply"));}
        if(m.error)return rej(new Error(String(m.error)));
        var parts=[],off=0,chunk=m.chunk||200000;
        var next=function(){
          if(off>=m.len)return Promise.resolve();
          var b64;try{b64=window.MimoNative.read(m.id,off);}catch(e){return Promise.reject(e);}
          parts.push(b64||"");off+=chunk;return next();
        };
        next().then(function(){
          var txt="";
          try{txt=decodeB64(parts.join(""));}catch(e){return rej(new Error("helper text"));}
          res({status:m.status,text:txt});
        },rej);
      };
      try{window.MimoNative.fetchH(cb,String(url),MAG_UA,ms||15000,JSON.stringify(headers));}catch(e){window[cb]=null;rej(e);}
      return;
    }
    if(typeof window.PalmServiceBridge!=="undefined"){
      var done=false,t=setTimeout(function(){if(!done){done=true;rej(new Error("helper timeout"));}},ms||18000);
      try{
        var b=new window.PalmServiceBridge();
        b.onservicecallback=function(m){
          if(done)return;done=true;clearTimeout(t);
          var r;try{r=JSON.parse(m);}catch(e){return rej(new Error("helper reply"));}
          if(r.returnValue===false)return rej(new Error(r.errorText||r.error||"helper failed"));
          if(r.error)return rej(new Error(String(r.error)));
          res({status:r.status||200,text:r.text||""});
        };
        b.call("luna://io.byoplayer.tv.service/fetch",JSON.stringify({url:String(url),ua:MAG_UA,headers:headers,timeout:ms||15000}));
      }catch(e){done=true;clearTimeout(t);rej(e);}
      return;
    }
    /* browser: only used by the test page. A real device has no helper here. */
    if(window.__portalTest){
      fetch(url,{headers:headers}).then(function(r){return r.text().then(function(x){res({status:r.status,text:x});});},rej);
      return;
    }
    rej(new Error("Portal login needs the LG or Android app"));
  });
}
function decodeB64(s){
  var bin=atob(s),out="",i=0;
  for(;i<bin.length;i++)out+=String.fromCharCode(bin.charCodeAt(i));
  try{return decodeURIComponent(escape(out));}catch(e){return out;}
}
function jget(txt){
  var s=String(txt||"").replace(/^\uFEFF/,"").trim();
  try{return JSON.parse(s);}catch(e){}
  var a=s.indexOf("{"),b=s.lastIndexOf("}");
  if(a>=0&&b>a){try{return JSON.parse(s.slice(a,b+1));}catch(e){}}
  return null;
}
function api(base,query,headers,ms){
  return req(base+"/portal.php?"+query,headers,ms).then(function(r){
    var j=jget(r.text);
    if(!j)throw new Error("The portal did not answer like a Stalker portal (HTTP "+r.status+").");
    if(j.error)throw new Error(String(j.error));
    return j.js||j;
  });
}
function handshake(base,mac,ms){
  var h={"User-Agent":MAG_UA,"Cookie":cookieFor(mac),"Accept":"*/*","X-User-Agent":"Model: MAG250; Link: WiFi"};
  return api(base,"type=stb&action=handshake&token=&JsHttpRequest=1-xml",h,ms).then(function(js){
    var tok=js&&(js.token||js.random);
    if(!tok)throw new Error("The portal did not give a login token.");
    return tok;
  });
}
function authed(base,mac,token){
  return {"User-Agent":MAG_UA,"Cookie":cookieFor(mac),"Authorization":"Bearer "+token,"Accept":"*/*","X-User-Agent":"Model: MAG250; Link: WiFi"};
}
function channelList(base,mac,token,ms){
  var h=authed(base,mac,token);
  return api(base,"type=itv&action=get_all_channels",h,ms).then(function(js){
    var data=(js&&js.data)||[];
    if(!data.length)throw new Error("The portal answered but returned no channels. The MAC may not be registered for this portal.");
    return data;
  });
}
function genres(base,mac,token,ms){
  return api(base,"type=itv&action=get_genres",authed(base,mac,token),ms).catch(function(){return [];});
}
function fixUrl(base,u){
  u=String(u||"");
  if(!u)return "";
  if(/^https?:\/\//i.test(u))return u;
  if(u.charAt(0)==="/")return base.replace(/\/c$/i,"")+u;
  return u;
}
/* create_link: the portal signs a temporary playable URL for a cmd */
function createLink(base,mac,token,type,cmd){
  return api(base,"type="+type+"&action=create_link&cmd="+encodeURIComponent(cmd)+"&JsHttpRequest=1-xml",authed(base,mac,token),15000).then(function(js){
    var u=js&&js.cmds&&js.cmds[0]&&(js.cmds[0].url||js.cmds[0]);
    u=String(u||"").replace(/^(ffmpeg|auto)\s+/i,"").trim();
    if(!/^https?:\/\//i.test(u))throw new Error("The portal did not return a playable link.");
    return u;
  });
}
function catMap(list){
  var m={};
  (list||[]).forEach(function(c){if(c&&c.id!=null)m[String(c.id)]=String(c.title||c.name||"");});
  return m;
}
/* VOD and series catalogues (Ministra). Either may be empty on a live-only portal. */
function vodList(base,mac,token){
  var h=authed(base,mac,token);
  return api(base,"type=vod&action=get_categories",h,15000).catch(function(){return [];}).then(function(cats){
    var cm=catMap(cats);
    return api(base,"type=vod&action=get_ordered_list&category=*&sortby=added&JsHttpRequest=1-xml",h,20000).then(function(js){
      var out=[],data=(js&&js.data)||[];
      data.forEach(function(v){
        if(!v||v.id==null)return;
        var cmd=String(v.cmd||"");
        if(!cmd)return;
        out.push({id:"sv"+v.id,name:String(v.name||v.o_name||("Movie "+v.id)),logo:fixUrl(base,v.screenshot_uri||""),cat:cm[String(v.category_id)]||"Portal movies",type:"movies",added:+v.added||0,rating:(+v.rating_imdb>0&&+v.rating_imdb<=10)?+v.rating_imdb:0,url:"",_sk:{cmd:cmd}});
      });
      return out;
    });
  }).catch(function(){return [];});
}
function seriesList(base,mac,token){
  var h=authed(base,mac,token);
  return api(base,"type=series&action=get_categories",h,15000).catch(function(){return [];}).then(function(cats){
    var cm=catMap(cats);
    return api(base,"type=series&action=get_ordered_list&category=*&sortby=added&JsHttpRequest=1-xml",h,20000).then(function(js){
      var out=[],data=(js&&js.data)||[];
      data.forEach(function(v){
        if(!v||v.id==null)return;
        out.push({id:"ss"+v.id,name:String(v.name||v.o_name||("Series "+v.id)),logo:fixUrl(base,v.cover||v.screenshot_uri||""),cat:cm[String(v.category_id)]||"Portal series",type:"series",added:+v.added||+v.last_modified||0,url:"",_sk:{sid:v.id}});
      });
      return out;
    });
  }).catch(function(){return [];});
}
function playUrl(base,ch,token,mac){
  var cmd=String(ch.cmd||"").replace(/^(ffmpeg|auto)\s+/i,"").trim();
  if(cmd){
    if(/^https?:\/\//i.test(cmd))return cmd;
    if(cmd.charAt(0)==="/")return base.replace(/\/c$/i,"")+cmd;
  }
  return base+"/play/live.php?mac="+encodeURIComponent(mac||"")+"&stream="+encodeURIComponent(ch.id||"")+"&play_token="+encodeURIComponent(token||"");
}
function load(src){
  return new Promise(function(res,rej){
    if(!nativeOK())return rej(new Error("Portal login needs the LG or Android app. On this device add the provider's M3U link instead."));
    var mac=String(src.mac||"").trim().toUpperCase();
    if(!/^([0-9A-F]{2}[:-]){5}[0-9A-F]{2}$/.test(mac))return rej(new Error("That MAC address does not look right. It looks like 00:1A:79:12:34:56."));
    var cands=bases(src.portal);
    if(!cands.length)return rej(new Error("Enter the portal address first."));
    var i=0,lastErr=null;
    var tryNext=function(){
      if(i>=cands.length)return rej(lastErr||new Error("Could not reach the portal."));
      var base=cands[i++];
      return handshake(base,mac,15000).then(function(token){
        return channelList(base,mac,token,20000).then(function(data){
          return genres(base,mac,token,15000).then(function(gs){
            var gmap={};
            (gs||[]).forEach(function(g){if(g&&g.id!=null)gmap[String(g.id)]=String(g.title||g.name||"");});
            var items=[];
            data.forEach(function(c){
              if(!c||c.id==null)return;
              var url=playUrl(base,c,token,mac);
              if(!/^https?:\/\//i.test(url))return;
              var name=String(c.name||c.title||("Channel "+c.id));
              items.push({id:"sk-"+c.id,name:name,logo:fixUrl(base,String(c.logo||"")),cat:gmap[String(c.tv_genre_id)]||"Portal channels",type:"live",url:url});
            });
            if(!items.length)return rej(new Error("The portal listed channels but none had a playable address."));
            lastSession={base:base,mac:mac,token:token};
            /* VOD and series ride along; a live-only portal answers empty. */
            vodList(base,mac,token).then(function(movies){
              seriesList(base,mac,token).then(function(series){
                res({items:items,movies:movies,series:series,base:base,token:token});
              });
            });
          });
        });
      }).catch(function(e){lastErr=e;return tryNext();});
    };
    tryNext();
  });
}
/* Playable link for a VOD movie or a series episode, resolved at play time.
   Falls back to a fresh handshake when the token expired, then to the raw
   cmd URL for portals that accept it directly. */
function resolveUrl(it){
  var S=lastSession;
  if(!S)return Promise.reject(new Error("Portal session is gone. Re-open the source."));
  var cmd=(it._sk&&it._sk.cmd)||"";
  var raw=cmd.replace(/^(ffmpeg|auto)\s+/i,"").trim();
  var fallback=function(){
    if(/^https?:\/\//i.test(raw))return raw;
    if(raw.charAt(0)==="/")return S.base.replace(/\/c$/i,"")+raw;
    throw new Error("The portal did not give a playable link for this title.");
  };
  if(!cmd)return Promise.reject(new Error("This title has no stream link in the portal."));
  return createLink(S.base,S.mac,S.token,"vod",cmd).catch(function(){
    return handshake(S.base,S.mac,10000).then(function(tok){S.token=tok;return createLink(S.base,S.mac,S.token,"vod",cmd);});
  }).catch(fallback);
}
/* Episodes of a portal series, shaped like Parse.mapEpisodes output so the
   existing episodes dialog renders them unchanged. */
function seriesEpisodes(it){
  var S=lastSession;
  if(!S)return Promise.reject(new Error("Portal session is gone. Re-open the source."));
  var sid=it._sk&&it._sk.sid;
  if(sid==null)return Promise.reject(new Error("This series has no portal id."));
  return api(S.base,"type=series&action=get_ordered_list&movie_id="+encodeURIComponent(sid)+"&JsHttpRequest=1-xml",authed(S.base,S.mac,S.token),20000).then(function(js){
    var data=(js&&js.data)||[],eps=[];
    data.forEach(function(e,i){
      if(!e||e.id==null)return;
      var sn=+(e.season_number||e.season_id||1)||1;
      var epn=+(e.series||e.number||e.episode_num||(i+1));
      var ttl=String(e.name||"").replace(/^\s*\d+\s*[.)\-]\s*/,"");
      eps.push({id:"se"+e.id,season:sn,ep:epn,episode:epn,title:ttl,epName:ttl,thumb:fixUrl(S.base,e.screenshot_uri||""),plot:String(e.description||""),dur:"",name:("S"+sn+" E"+epn+(ttl?"  "+ttl:"")).replace(/\s+/g," "),logo:"",cat:"S"+sn,type:"episode",url:"",_sk:{cmd:String(e.cmd||"")}});
    });
    eps.sort(function(a,b){return a.season-b.season||a.ep-b.ep;});
    return eps;
  });
}
window.Stalker={load:load,nativeOK:nativeOK,withScheme:withScheme,bases:bases,playUrl:playUrl,cookieFor:cookieFor,MAG_UA:MAG_UA,resolveUrl:resolveUrl,seriesEpisodes:seriesEpisodes};
})();

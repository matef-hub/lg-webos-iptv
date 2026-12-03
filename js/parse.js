function epTitle(t,sn,en){t=String(t||"");var r=/^[\s\W]*(?:[^\s]*?\s+-\s+)?(?:S\s*0*\d+\s*[-. ]*)?(?:E|EP|Episode)\s*0*\d+\s*[-:.)\]]*\s*/i;var m=/^(.*?)\bS\s*0*\d+\s*E\s*0*\d+\b[\s\-:.]*/i.exec(t);if(m)return t.slice(m[0].length);var n=t.replace(r,"");return n===t?t:n;}
(function(){
function classify(group,url,name){
  var u=(url||"").toLowerCase(), g=(group||"").toLowerCase();
  if(/\/movie\//.test(u)) return "movies";
  if(/\/series\//.test(u)) return "series";
  if(/\.m3u8(\?|$)/.test(u)||(/\.ts(\?|$)/.test(u)&&!/\b(19|20)\d{2}\b|\bs\d{1,2}\s*e\d{1,3}\b/i.test(name||""))) return "live"; /* 0.9.38: a stream URL stays live even in a VOD-named group */
  if(/\b(movie|movies|film|films|vod|cinema)\b/.test(g)) return "movies";
  if(/\b(series|show|shows|tv shows|episodes)\b/.test(g)) return "series";
  if(/\.(mp4|mkv|avi)(\?|$)/.test(u)) return "movies";
  return "live";
}
var _attrRe={};
function attr(line,key){
  var re=_attrRe[key]||(_attrRe[key]=new RegExp(key+'="([^"]*)"','i'));
  var m=re.exec(line);
  return m?m[1]:"";
}
function parseM3U(text){
  var out=[], lines=String(text).replace(/^\uFEFF/,"").split(/\r\n|\n|\r/), cur=null, n=0, plain=[], epg="";
  for(var i=0;i<lines.length;i++){
    var l=lines[i].trim();
    if(!l) continue;
    if(l.indexOf("#EXTM3U")===0){ epg=attr(l,"url-tvg")||attr(l,"x-tvg-url")||epg; continue; }
    if(l.indexOf("#EXTINF")===0){
      var comma=-1;(function(){var q=false;for(var ci=0;ci<l.length;ci++){var ch=l.charAt(ci);if(ch==='"')q=!q;else if(ch===','&&!q){comma=ci;break;}}})();
      cur={
        name:(comma>=0?l.slice(comma+1).trim():"")||attr(l,"tvg-name")||"Untitled",
        logo:attr(l,"tvg-logo"),
        cat:attr(l,"group-title")||"Other",
        tvgId:attr(l,"tvg-id")
      };
    } else if(l.indexOf("#EXTGRP:")===0 && cur){
      if(!cur.cat||cur.cat==="Other")cur.cat=l.slice(8).trim()||cur.cat; /* 0.9.38 */
    } else if(l.indexOf("#EXTVLCOPT:")===0 && cur){
      var mm=/^#EXTVLCOPT:sub-file=(.+)$/i.exec(l);
      if(mm){(cur.subs=cur.subs||[]).push({url:mm[1].trim()});}
    } else if(l[0]!=="#" && !cur && /^https?:\/\//i.test(l)){
      plain.push(l);
    } else if(l[0]!=="#" && cur){
      cur.url=l; cur.id="m"+(n++);
      cur.type=classify(cur.cat,l,cur.name);
      out.push(cur); cur=null;
    }
  }
  if(!out.length&&plain.length){
    if(/#EXT-X-STREAM-INF|#EXT-X-TARGETDURATION/.test(text)) return [{id:"m0",name:"Stream",logo:"",cat:"Other",url:null,type:"live",_single:true}];
    plain.forEach(function(u,i){var raw=(u.split("?")[0].split("/").pop()||"Stream"),nm;try{nm=decodeURIComponent(raw)||"Stream";}catch(e){nm=raw;} /* 0.9.38: a bad % in one URL must not kill the whole list */out.push({id:"m"+i,name:nm,logo:"",cat:"Other",url:u,type:classify("",u,nm)});});
  }
  out.epgUrl=epg;  /* url-tvg from the #EXTM3U header, for the XMLTV guide */
  return out;
}
function rate(r){var x=parseFloat(r);return (x>0&&x<=10)?x:0;}
function normServer(s){
  s=(s||"").trim().replace(/\/+$/,"");
  if(!/^https?:\/\//i.test(s)) s="http://"+s;
  return s.replace(/\/(player_api|get|panel_api|xmltv)\.php.*$/,"").replace(/\/c$/,"");
}
function xtreamApi(src,action,extra){
  var q="username="+encodeURIComponent(src.user)+"&password="+encodeURIComponent(src.pass)+(action?"&action="+action:"")+(extra||"");
  return normServer(src.server)+"/player_api.php?"+q;
}
function mapXtream(src,kind,cats,streams){
  var cm={}; (cats||[]).forEach(function(c){cm[String(c.category_id)]=c.category_name;});
  var base=normServer(src.server), out=[];
  (streams||[]).forEach(function(s){
    var cat=cm[String(s.category_id)]||"Other";
    if(kind==="live"){
      out.push({id:"l"+s.stream_id,added:+s.added||0,name:s.name,logo:s.stream_icon||"",cat:cat,type:"live",
        url:base+"/live/"+encodeURIComponent(src.user)+"/"+encodeURIComponent(src.pass)+"/"+s.stream_id+".m3u8"});
    } else if(kind==="movies"){
      var ext=s.container_extension||"mp4";
      out.push({id:"v"+s.stream_id,added:+s.added||0,rating:rate(s.rating),streamId:s.stream_id,name:s.name,logo:s.stream_icon||"",cat:cat,type:"movies",
        url:base+"/movie/"+encodeURIComponent(src.user)+"/"+encodeURIComponent(src.pass)+"/"+s.stream_id+"."+ext});
    } else {
      out.push({id:"s"+s.series_id,added:+s.last_modified||0,rating:rate(s.rating),name:s.name,logo:s.cover||"",cat:cat,type:"series",seriesId:s.series_id});
    }
  });
  return out;
}
function mapEpisodes(src,info){
  var base=normServer(src.server), out=[], eps=(info&&info.episodes)||{};
  Object.keys(eps).sort(function(a,b){return a-b;}).forEach(function(season){
    var arr=eps[season];if(!Array.isArray(arr)){arr=Object.keys(arr||{}).map(function(k){return arr[k];});}
    arr.forEach(function(e){
      var ei=e.info||{};
      /* 0.9.31: providers differ. Some send no episode_num, some no title, some
         no container_extension, and some expect their direct_source URL to be
         used as given. Each case used to produce a name like "S1 E" and a URL
         that could not be opened. */
      var epn=(e.episode_num===undefined||e.episode_num===null)?"":String(e.episode_num).replace(/^\s+|\s+$/g,"");
      var ttl=epTitle(e.title,season,e.episode_num)||"";
      /* 0.9.32: a title that only restates the episode number ("Episode 1",
         "الحلقة 1") is not a real title; drop it so the lookup and fallback
         in episodesDialog take over. */
      if(/^\s*(episode|ep|e|الحلقة|حلقة|ح)\s*0*\d+\s*$/i.test(ttl))ttl="";
      var nm=("S"+season+(epn?" E"+epn:"")+(ttl?"  "+ttl:""));
      var dsrc=String(e.direct_source||"").replace(/^\s+|\s+$/g,"");
      var ext=String(e.container_extension||"").replace(/^\./,"")||"mp4";
      var eurl=dsrc?dsrc:(base+"/series/"+encodeURIComponent(src.user)+"/"+encodeURIComponent(src.pass)+"/"+e.id+"."+ext);
      out.push({id:"e"+e.id,season:+season,ep:epn?+epn:0,episode:epn?+epn:0,title:ttl,epName:ttl,thumb:ei.movie_image||"",rating:rate(ei.rating),dur:ei.duration||"",plot:ei.plot||"",name:nm.replace(/\s+/g," "),logo:"",cat:"S"+season,type:"episode",
        url:eurl});
    });
  });
  return out;
}
window.Parse={parseM3U:parseM3U,xtreamApi:xtreamApi,mapXtream:mapXtream,mapEpisodes:mapEpisodes,normServer:normServer};
if(typeof module!=="undefined") module.exports=window.Parse;
})();

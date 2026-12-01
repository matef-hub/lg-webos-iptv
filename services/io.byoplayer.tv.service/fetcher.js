/* Plain Node fetch with chosen User-Agent. No CORS, follows redirects, unpacks gzip. ES5 style. */
var http=require("http"),https=require("https"),zlib=require("zlib"),urlm=require("url");
function get(u,opt,hops,cb){
  var p;try{p=urlm.parse(u);}catch(e){return cb({error:"bad url"});}
  var lib=p.protocol==="https:"?https:http;
  var done=false,finish=function(r){if(done)return;done=true;cb(r);};
  var hdrs={"User-Agent":opt.ua||"VLC/3.0.18 LibVLC/3.0.18","Accept":"*/*","Accept-Encoding":"gzip, deflate","Connection":"close"};
  if(opt.headers){for(var hk in opt.headers){if(Object.prototype.hasOwnProperty.call(opt.headers,hk)&&opt.headers[hk]!=null)hdrs[hk]=String(opt.headers[hk]);}}
  var req=lib.request({protocol:p.protocol,hostname:p.hostname,port:p.port,path:p.path,method:"GET",rejectUnauthorized:opt.insecure?false:true,
    headers:hdrs},function(res){
    if(res.statusCode>=300&&res.statusCode<400&&res.headers.location&&hops<5){
      res.resume();
      var nu=urlm.resolve(u,res.headers.location),np;
      try{np=urlm.parse(nu);}catch(e){return finish({error:"bad redirect"});}
      /* 0.9.38: never carry credentials to a different host across a redirect */
      var o2=opt;
      if(opt.headers&&np.host!==p.host){
        o2={};for(var ok in opt){if(Object.prototype.hasOwnProperty.call(opt,ok))o2[ok]=opt[ok];}
        var h2={};for(var hk2 in opt.headers){var lk=hk2.toLowerCase();if(lk==="cookie"||lk==="authorization"||lk==="proxy-authorization")continue;h2[hk2]=opt.headers[hk2];}
        o2.headers=h2;
      }
      return get(nu,o2,hops+1,finish);
    }
    var chunks=[],size=0,max=opt.maxBytes||60*1024*1024;
    var stream=res,enc=(res.headers["content-encoding"]||"").toLowerCase();
    if(enc==="gzip")stream=res.pipe(zlib.createGunzip());else if(enc==="deflate")stream=res.pipe(zlib.createInflate());
    stream.on("data",function(c){size+=c.length;if(size>max){req.abort();return finish({error:"too large"});}chunks.push(c);});
    stream.on("end",function(){var b=Buffer.concat(chunks);
      if(b.length>1&&b[0]===0x1f&&b[1]===0x8b){try{b=zlib.gunzipSync(b);}catch(e){}}
      finish({buf:b,status:res.statusCode,type:res.headers["content-type"]||"",bytes:b.length,text:b.toString("utf8"),finalUrl:u});});
    stream.on("error",function(e){finish({error:String(e&&e.message||e)});});
  });
  req.setTimeout(opt.timeout||15000,function(){req.abort();finish({error:"timeout"});});
  req.on("error",function(e){
    /* 0.9.38: verify TLS by default; retry once without verification only when the
       certificate itself is the problem, so providers with self-signed certs keep working */
    var code=e&&e.code||"";
    if(!opt._retried&&/^(UNABLE_TO_VERIFY_LEAF_SIGNATURE|SELF_SIGNED_CERT_IN_CHAIN|DEPTH_ZERO_SELF_SIGNED_CERT|CERT_HAS_EXPIRED|CERT_NOT_YET_VALID|UNABLE_TO_GET_ISSUER_CERT|UNABLE_TO_GET_ISSUER_CERT_LOCALLY)$/.test(code)){
      var o3={};for(var ok3 in opt){if(Object.prototype.hasOwnProperty.call(opt,ok3))o3[ok3]=opt[ok3];}
      o3.insecure=true;o3._retried=true;
      return get(u,o3,0,cb);
    }
    finish({error:String(e&&e.message||e)});
  });
  req.end();
}
module.exports=function(url,opt,cb){get(url,opt||{},0,cb);};

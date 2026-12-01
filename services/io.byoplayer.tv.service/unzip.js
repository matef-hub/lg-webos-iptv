/* Minimal ZIP reader: returns the first .srt (else .vtt) entry. Stored or deflate. ES5 style. */
var zlib=require("zlib");
exports.firstSubtitle=function(b){
  var e=-1,i;
  for(i=b.length-22;i>=Math.max(0,b.length-65600);i--){if(b.readUInt32LE(i)===0x06054b50){e=i;break;}}
  if(e<0)throw new Error("not a zip");
  var n=Math.min(b.readUInt16LE(e+10),200),off=b.readUInt32LE(e+16),list=[];
  for(i=0;i<n;i++){
    if(off+46>b.length||b.readUInt32LE(off)!==0x02014b50)break;
    var nl=b.readUInt16LE(off+28),xl=b.readUInt16LE(off+30),cl=b.readUInt16LE(off+32);
    list.push({method:b.readUInt16LE(off+10),csize:b.readUInt32LE(off+20),usize:b.readUInt32LE(off+24),lho:b.readUInt32LE(off+42),name:b.toString("utf8",off+46,off+46+Math.min(nl,Math.max(0,b.length-off-46)))});
    off+=46+nl+xl+cl;
  }
  var pick=null;
  list.forEach(function(x){if(!pick&&/\.srt$/i.test(x.name))pick=x;});
  list.forEach(function(x){if(!pick&&/\.vtt$/i.test(x.name))pick=x;});
  if(!pick)throw new Error("no .srt inside");
  /* 0.9.38: bound the work a hostile zip can make us do */
  var MAXOUT=4*1024*1024; /* subtitles are small; refuse bombs */
  if(pick.usize>MAXOUT)throw new Error("subtitle too large");
  var h=pick.lho,start=h+30+b.readUInt16LE(h+26)+b.readUInt16LE(h+28);
  if(h+30>b.length||start+pick.csize>b.length)throw new Error("bad zip entry");
  var data=b.slice(start,start+pick.csize);
  if(pick.method===0){if(data.length>MAXOUT)throw new Error("subtitle too large");return data;}
  if(pick.method===8){
    try{return zlib.inflateRawSync(data,{maxOutputLength:MAXOUT});}
    catch(e1){
      if(/too large/i.test(String(e1&&e1.message||e1)))throw new Error("subtitle too large");
      /* older Node without maxOutputLength: usize above already bounds honest files */
      var out=zlib.inflateRawSync(data);
      if(out.length>MAXOUT)throw new Error("subtitle too large");
      return out;
    }
  }
  throw new Error("unsupported zip method");
};

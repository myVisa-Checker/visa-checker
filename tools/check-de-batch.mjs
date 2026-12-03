import fs from 'fs';
const [,, dir, src]=process.argv;let tot=0,issues=[];
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){
 let got;global.SI={addLang:(l,o)=>{got=o}};
 try{(0,eval)(fs.readFileSync(dir+'/'+f,'utf8'))}catch(e){issues.push(f+' SYNTAX '+e.message);continue}
 let orig;global.SI={addLang:(l,o)=>{orig=o}};(0,eval)(fs.readFileSync(src+'/'+f,'utf8'));
 const ko=Object.keys(orig),kn=Object.keys(got);
 if(ko.length!==kn.length||ko.some((k,i)=>k!==kn[i]))issues.push(f+' clés '+ko.length+'/'+kn.length);
 const tags=s=>(s.match(/<[^>]+>|\{[^}]*\}|&\w+;|%s|https?:\/\/[^\s"<]+/g)||[]).join('|');
 let same=0;
 for(const k of ko){const v=got[k];tot++;if(typeof v!=='string'||!v.trim()){issues.push(f+' vide '+k.slice(0,40));continue}
  if(tags(k)!==tags(v))issues.push(f+' balises: '+k.slice(0,60)+' => '+v.slice(0,70));
  if(v===k&&k.length>25)same++;if(/¿/.test(v))issues.push(f+' ¿')}
 console.log(f,ko.length,'identiques au français:',same)}
console.log('total',tot,'problèmes',issues.length);issues.slice(0,20).forEach(x=>console.log(' ',x))

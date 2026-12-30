const fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path');
const data=Buffer.concat([0,1,2,3].map(i=>fs.readFileSync(path.join(__dirname,'img'+i+'.bin'))));
const out=path.resolve(__dirname,'../assets/okucia');
fs.mkdirSync(out,{recursive:true});
for(const [key,[start,end]] of Object.entries(require('./images.json'))){
 const img=data.subarray(start,end);
 if(crypto.createHash('sha256').update(img).digest('hex').slice(0,16)!==key) throw Error('Image verification failed');
 fs.writeFileSync(path.join(out,key+'.jpg'),img);
}

for(const [parts,index] of [[[0,1,2],'stops'],[[3],'finishes']]){
 const bytes=Buffer.concat(parts.map(i=>fs.readFileSync(path.join(__dirname,'ds'+i+'.bin'))));
 for(const [key,[start,end]] of Object.entries(require('./'+index+'.json'))){
  const img=bytes.subarray(start,end);
  if(crypto.createHash('sha256').update(img).digest('hex').slice(0,16)!==key) throw Error('Image verification failed');
  fs.writeFileSync(path.join(out,key+'.jpg'),img);
 }
}
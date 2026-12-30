const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const out=path.resolve(__dirname,'../assets/numery')
fs.mkdirSync(out,{recursive:true})
const data=Buffer.concat(Array.from({length:7},(_,i)=>fs.readFileSync(path.join(__dirname,'p'+i+'.bin'))))
for(const [key,[a,b]] of Object.entries(require('./index.json'))){
 const img=data.subarray(a,b)
 if(crypto.createHash('sha256').update(img).digest('hex').slice(0,16)!==key)throw Error('Incorrect image '+key)
 fs.writeFileSync(path.join(out,key+'.jpg'),img)
}
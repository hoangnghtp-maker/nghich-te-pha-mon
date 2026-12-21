// Nạp cùng engine và máy đánh của opening.cjs trong bộ nhớ riêng.
const fs=require('node:fs'),vm=require('node:vm')
const R=__dirname+'/../../',read=f=>fs.readFileSync(R+f,'utf8')
const storage=new Map()
const ctx=vm.createContext({console,react:true,restore:c=>{storage.clear()},capture:()=>new Map(storage),localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
for(const [,f] of read('index.html').matchAll(/<script src="([^"]+)"/g)){if(f.startsWith('ui/'))break;vm.runInContext(read(f),ctx,{filename:f})}
const src=read('tests/opening.cjs').replace(/\r\n/g,'\n');const a=src.indexOf('run(()=>{\n globalThis.begin'),b=src.indexOf("ctx.json=")
if(a<0||b<=a)throw Error('Không tìm thấy begin/duel trong opening.cjs')
vm.runInContext('('+src.slice(a+4,b).trim().replace(/\)$/,'')+')()',ctx)
module.exports=source=>vm.runInContext(source,ctx)

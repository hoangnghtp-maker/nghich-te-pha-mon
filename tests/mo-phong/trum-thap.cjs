// Mô phỏng (không phải test): 5 nghề đánh trùm 9 tháp bằng máy đánh tự động của tests/opening.cjs, 20 seed. In tỉ lệ thắng / số lượt.
const fs=require('node:fs'),vm=require('node:vm')
const R=__dirname+'/../../',read=f=>fs.readFileSync(R+f,'utf8')
const storage=new Map()
const ctx=vm.createContext({console,react:true,restore:c=>{storage.clear()},capture:()=>new Map(storage),localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
for(const [,f] of read('index.html').matchAll(/<script src="([^"]+)"/g)){if(f.startsWith('ui/'))break;vm.runInContext(read(f),ctx,{filename:f})}
const src=read('tests/opening.cjs');const a=src.indexOf('run(()=>{\n globalThis.begin'),b=src.indexOf("ctx.json=")
vm.runInContext('('+src.slice(a+4,b).trim().replace(/\)$/,'')+')()',ctx)
vm.runInContext(`(()=>{
 const N=20,rows=[]
 for(const extra of [0,3]){
 console.log('--- cấp nhân vật = cấp tháp +'+extra+' (đồ Linh phẩm đúng bậc, không khảm, không rèn)')
 for(let c=0;c<5;c++){const out=[]
  for(const t of towers){let w=0,turns=0
   for(let s=0;s<N;s++){
    begin(500+s*13+c,c);const L=maps[t.m].level+extra
    while(p.lv<L)xp(needed());p.queue=[];p.scene=null
    const main=[0,3,3,0,1][p.c];while(p.ap){p.stats[p.ap%5===0?2:main]++;p.ap--}
    const br=s%3,first=27*c+br*9;if(!p.learn[first])learn(first)
    const primary=first+Number(!!skills[first].passive)
    for(let j=first+1;j<=primary+1;j++)if(!p.learn[j])learn(j)
    for(let k=0;k<6;k++)for(const i of [primary,primary+1,first])if(canLearn(i))learn(i)
    const tier=Math.floor((p.lv-1)/5)
    for(const tt of [classes[c].fav[0],8,9,11,12,13,14]){const x=make(bases[tier*16+tt],1);x.known=true;p.eq[bases[tier*16+tt].slot]=x}
    p.nt.cores=towers.slice(0,t.i).map(z=>z.q)
    p.belt=[3,3,3,3];p.map=t.m;p.at='trước';rest()
    start([maps[t.m].boss],'trùm');if(!p.fight)throw new Error('nofight')
    const f=p.fight;const ok=duel(true,br);w+=+ok;turns+=f.turn||0
   }
   out.push(t.env.slice(0,6)+' '+Math.round(w/N*100)+'%/'+Math.round(turns/N)+'l')
  }
  console.log(classes[c].name.padEnd(12),out.join(' | '))
 }}
})()`,ctx)

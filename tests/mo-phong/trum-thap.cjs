// Mô phỏng (không phải test): 5 nghề đánh trùm 9 tháp bằng máy đánh tự động của tests/opening.cjs, N seed. In tỉ lệ thắng / số lượt.
const count=Number(process.env.N||20)
if(!Number.isSafeInteger(count)||count<1)throw Error('N')
if(!['0','1',undefined].includes(process.env.SMART))throw Error('SMART')
const run=require('./duel.cjs')
run(`(()=>{
 const N=${count},partner=${Number(process.env.PARTNER??-1)}
 if(![-1,0,1,2,3].includes(partner))throw Error('PARTNER')
 for(const extra of [0,3]){
 console.log('--- cấp nhân vật = cấp tháp +'+extra+' (đồ Linh phẩm đúng bậc, không khảm, không rèn)')
 for(let c=0;c<5;c++){const out=[]
  for(const t of towers){let w=0,turns=0
   for(let s=0;s<N;s++){
    begin(500+s*13+c,c);const L=maps[t.m].level+extra
    while(p.lv<L)xp(needed());p.queue=[];p.scene=null
    if(partner>=0){
     recruit(partner)
     const a=activePartner()
     if(!a||a.lv!==p.lv||a.hp!==maxAlly(a))throw Error('Đồng hành chưa cùng cấp hoặc chưa đầy máu')
    }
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
    if(partner>=0&&p.fight.partner!=='n'+allies[partner][0])throw Error('PARTNER')
    const f=p.fight;const ok=duel(${process.env.SMART!=='0'},br);w+=+ok;turns+=f.turn||0
   }
   if(${!!process.env.BOSS_ROWS})console.log(JSON.stringify([foes[maps[t.m].boss].name,extra,classes[c].name,w]))
   out.push(t.env.slice(0,6)+' '+Math.round(w/N*100)+'%/'+Math.round(turns/N)+'l')
  }
  console.log(classes[c].name.padEnd(12),out.join(' | '))
 }}
})()`)

// Mô phỏng (không phải test): 5 nghề ngang cấp vùng, đồ Trân phẩm 12 ô (hai hầm cấp 1 và 4 dùng 10 ô), đánh trùm hồi 3–4, trùm tháp cuối khi quét lại và Sứ Giả bằng máy đánh tự động của tests/opening.cjs. N=20 seed (đổi bằng biến N), EXTRA=số cấp hơn vùng.
const count=Number(process.env.N||20)
if(!Number.isSafeInteger(count)||count<1)throw Error('N')
if(!['0','1',undefined].includes(process.env.SMART))throw Error('SMART')
const run=require('./duel.cjs')
run(`(()=>{
 const N=+(${count}),EXTRA=+(${process.env.EXTRA||0}),MERC=+(${process.env.MERC||0}),BR=+(${process.env.BR??-1}),XACK=+(${process.env.XACK||0})
 const cases=[...(${JSON.stringify(process.env.MAPS?process.env.MAPS.split(",").map(Number):[12,13,14,17,18,19])}).map(m=>({name:foes[maps[m].boss].name+' ('+maps[m].name+' c'+maps[m].level+')',L:maps[m].level,go(){const t=towerByMap[m];p.nt.cores=t?towers.slice(0,t.i).map(z=>z.q):coreQuests.filter(q=>quests[q].m<m);p.map=m;p.at='trước';rest();start([maps[m].boss],'trùm')}})),
  ...dungeons.slice(0,2).map(d=>{
   const m=quests[d.key].m,L=maps[m].level
   return {name:foes[d.boss].name+' ('+d.name+' c'+L+')',L,go(){
    p.way.push(m);p.quests[d.key]=3;p.keys.push(d.i);enterDen(d)
    if(p.den!==d.i||p.map!==m)throw Error('Không vào được '+d.name)
    p.room=4;rest();room()
    if(p.fight?.es[0].id!==d.boss)throw Error(d.name)
   }}
  }),
  {name:'Trùm tháp cuối quét lại (đỉnh)',L:maps[19].level,go(){p.nt.cores=coreQuests.slice();p.map=19;p.at='trạm';towerState().keys[towers.at(-1).i]=TW.guards;rest();towerBoss()}},
  {name:'Sứ Giả (nv cấp 48)',L:48,go(){p.nt.cores=coreQuests.slice();p.map=15;p.at='trạm';p.quests[41]=1;rest();realGate();p.queue=[]}},
  {name:'Sứ Giả (nv cấp 50)',L:50,go(){p.nt.cores=coreQuests.slice();p.map=15;p.at='trạm';p.quests[41]=1;rest();realGate();p.queue=[]}}]
 console.log('N='+N+' mỗi ô; nhân vật cấp = cấp vùng +'+EXTRA+', Trân phẩm, số ô thực tế trong ngoặc; ô = % thắng / số lượt TB')
 for(const cs of cases){const out=[]
  for(let c=0;c<5;c++){let w=0,turns=0,eL=0,eq=0
   for(let s=0;s<N;s++){
    begin(700+s*13+c,c);const L=cs.L+EXTRA
    while(p.lv<L)xp(needed());p.queue=[];p.scene=null
    const main=[0,3,3,0,1][p.c];while(p.ap){p.stats[p.ap%5===0?2:main]++;p.ap--}
    const br=BR<0?s%3:BR,first=27*c+br*9;if(!p.learn[first])learn(first)
    const primary=first+Number(!!skills[first].passive)
    for(let j=first+1;j<=primary+1;j++)if(!p.learn[j])learn(j)
    for(let k=0;k<8;k++)for(const i of [primary,primary+1,first])if(canLearn(i))learn(i)
    const tier=Math.min(11,Math.floor((p.lv-1)/5));p.eq={}
    const put=(b,slot)=>{if(!b)return;const x=make(b,2);x.known=true;p.eq[slot??b.slot]=x}
    const wb=bases[tier*16+classes[c].fav[c===1?1:0]];put(wb)
    for(const tt of [8,9,11,12,13,14])put(bases[tier*16+tt])
    put(bases[tier*16+13],11)
    const off=bases.filter(b=>!b.eventOnly&&b.slot===3&&b.lv<=p.lv&&!offhandWhy(c,b,wb)).sort((x,y)=>y.lv-x.lv)[0];put(off)
    const o8=bases.filter(b=>!b.eventOnly&&b.slot===8&&b.lv<=p.lv).sort((x,y)=>y.lv-x.lv)[0];put(o8)
    for(const sl of [9,10]){const tb=towerBases.filter(b=>b.slot===sl&&b.lv<=p.lv).sort((x,y)=>y.lv-x.lv)[0];put(tb)}
    eq=Object.keys(p.eq).length
    if(eq!==(p.lv<6?10:12))throw Error('Sai số ô trang bị '+classes[c].name)
    if(MERC&&c===1){p.merc={eq:{},hp:1};for(const tt of [8,11,12])p.merc.eq[bases[tier*16+tt].slot]=make(bases[tier*16+tt],2)}
    if(XACK&&c===2)p.xac={name:'x',lv:p.lv,human:false,k:XACK}
    p.belt=[3,3,3,3];cs.go();if(!p.fight)throw new Error('nofight '+cs.name)
    const f=p.fight;eL=f.es[0].lv??f.L;const ok=duel(${process.env.SMART!=='0'},br);w+=+ok;turns+=f.turn||0
   }
   if(${!!process.env.BOSS_ROWS})console.log(JSON.stringify([cs.name,EXTRA,classes[c].name,w,eq]))
   out.push(classes[c].name+' '+Math.round(w/N*100)+'%/'+Math.round(turns/N)+'l('+eq+' ô)')
  }
  console.log(cs.name.padEnd(44),out.join(' | '))
 }
})()`)

// Mô phỏng (không phải test): vàng và kinh nghiệm cả mùa, 20 seed, có tháp so với đi săn cùng số trận. H = số trận săn mỗi nhiệm vụ, K = số lần quét lại tháp mỗi nhiệm vụ.
// Chạy: node tests/mo-phong/vang-thap.cjs   (thử hòm khác: CHEST=chest:3 node ...)
const fs=require('node:fs'),vm=require('node:vm')
const R=__dirname+'/../../',read=f=>fs.readFileSync(R+f,'utf8')
const storage=new Map()
const ctx=vm.createContext({console,restore:c=>{storage.clear()},localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
for(const [,f] of read('index.html').matchAll(/<script src="([^"]+)"/g)){if(f.startsWith('ui/'))break;vm.runInContext(f==='data/thap.js'&&process.env.CHEST?read(f).replace(/chest:[\d.]+/,process.env.CHEST):read(f),ctx,{filename:f})}
globalThis.ctx=ctx
ctx.season=vm.runInContext(`(function(seed,c,tower,H,K){
 restore([]);Math.random=seeded(seed);checkpoint=null;loss='';slot=0;stash=[];revision=vault().rev
 create(c,'Thử',[0,4,5]);p.queue=[];p.scene=null
 const clear=()=>{p.queue=[];p.scene=null;loss=''}
 let xpAll=0,over=0,fightsN=0,tGold=0,reruns=0;const oxp=xp;xp=n=>{xpAll+=n;oxp(n)}
 const win=()=>{if(!p.fight)throw new Error('no fight q');fightsN++;p.hp=calc().hp;victory();clear();p.bag=[];p.box=[]}
 const oclear=towerClear;if(!tower)towerClear=(t,L,r)=>{const g=p.gold;oclear(t,L,r);p.gold=g}
 const g0=p.gold
 const guards=t=>{while(towerKeys(t)<TW.guards){const g=p.gold;towerGuard();win();tGold+=p.gold-g}}
 for(let i=0;i<=23;i++){
  const q=quests[i];clear();if(!inTown())portal()
  let owe=0
  if(!tower)for(let k=0;k<K;k++){const t=towers.filter(t=>towerBroken(t)&&!towerWait(t)).at(-1);if(!t)break;towerState().wait[t.i]=p.battles+TW.wait+4;owe+=4}
  if(tower)for(let k=0;k<K;k++){
   const t=towers.filter(t=>towerBroken(t)&&!towerWait(t)).at(-1);if(!t)break
   travel(t.m);clear();const g=p.gold;guards(t);towerBoss();win();tGold+=p.gold-g;reruns++;portal();clear()
  }
  travel(q.a*5);quest(i);travel(q.m);clear()
  over=Math.max(over,p.lv-maps[q.m].level)
  for(let h=0;h<H+owe;h++){field(false);win()}
  const t=towerByMap[p.map]
  if(q.task==='tìm'){explore(false);if(p.fight)win()}
  else if(q.task==='trùm'){
   if(t&&!towerBroken(t)){if(tower)guards(t);else{towerState().keys[t.i]=TW.guards;for(let h=0;h<3;h++){field(false);win()}}}
   field(true);clear();if(!p.fight)field(true);win()
   if(coreHere()){const g=p.gold;breakCore();win();if(tower)tGold+=p.gold-g-goldUnit(maps[q.m].level)}
  }
  if(p.quests[i]!==2)throw new Error('quest '+i+' state '+p.quests[i])
  portal();quest(i);clear()
 }
 xp=oxp;towerClear=oclear
 return {gold:p.gold-g0,xp:xpAll,lv:p.lv,over,fightsN,tGold,reruns}
})`,ctx)
const avg=(a,k)=>a.reduce((s,x)=>s+x[k],0)/a.length
module.exports=function table(H,K,label){
 const A=[],B=[]
 for(let s=0;s<20;s++){A.push(ctx.season(1000+s,s%5,false,H,K));B.push(ctx.season(1000+s,s%5,true,H,K))}
 const r=k=>[avg(A,k).toFixed(1),avg(B,k).toFixed(1)]
 console.log(label||'',`H=${H} K=${K}`,'gold',r('gold'),'+'+((avg(B,'gold')/avg(A,'gold')-1)*100).toFixed(1)+'%','xp',r('xp'),'+'+((avg(B,'xp')/avg(A,'xp')-1)*100).toFixed(1)+'%','lv',r('lv'),'over',r('over'),'maxover',Math.max(...B.map(x=>x.over)),'fights',r('fightsN'),'reruns',avg(B,'reruns'))
}
if(require.main===module)for(const [H,K] of [[2,1],[4,1],[4,2],[6,1],[3,0]])module.exports(H,K)

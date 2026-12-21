const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',store=new Map(),noop=()=>{}
const node={classList:{toggle:noop,add:noop,remove:noop},style:{setProperty:noop},addEventListener:noop}
const document={...node,documentElement:node,body:node,querySelectorAll:()=>[],querySelector:q=>q.startsWith('#')?node:null}
const ctx=vm.createContext({console,assert,document,Image:class{},clearInterval:noop,clearTimeout:noop,setTimeout:noop,setInterval:noop,
 addEventListener:noop,scrollTo:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
ctx.window=ctx
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
function factionsTests(){
 function fresh(c=0){
  resume(0,null);create(c,'An',[0,4,5]);p.queue=[];p.scene=null;p.at='trạm';screen=''
 }
 function scene(id,choice,ally){return factionChoose({id,ally},choice)}
 function win(){assert(p.fight);victory();p.queue=[];p.scene=null;p.at='trạm'}
 function breakAt(q){
  p.map=quests[q].m;p.quests[q]=1;p.nt.guard=q
  breakCore();win()
  assert(p.nt.cores.includes(q))
 }
 for(const route of factionOwners){
  fresh(factionOwners.indexOf(route))
  assert.equal(factionEvents.length,33)
  assert.equal(factionNext().id,1)
  scene(1);scene(2,'pass')
  p.map=1;scene(3)
  assert(!p.fight,'Độc Giác lần đầu là cảnh trốn, không vào trận');assert.equal(p.factions.events[3],'trốn')
  if(route===factionOwners[0]){const keep=JSON.stringify(p);p.map=8;scene(14,'rescue');assert(!p.fight,'Đoàn xe mất tích khi còn yếu là cảnh trốn');assert.equal(p.factions.events[14],'trốn');assert.equal(p.factions.allies.n3?.status,'theo');Object.assign(p,JSON.parse(keep))}
  delete p.factions.wound;rest()
  for(const [i,q] of coreQuests.entries()){
   if(q===23){
    p.map=19;p.quests[23]=1;p.at='trước';scene(24,'fight');scene(25)
    assert.equal(p.fight.es[0].id,'b11');win()
   }
   if(q===22){
    p.map=16;p.quests[18]=1;factionLock()
    const power=p.factions.fixed.doc_giac
    p.lv++;rest();scene(22);assert(p.fight.faction.power>=power);win()
   }
   breakAt(q)
   if(q===17){
    scene(18,route==='self'?'forge':'fight')
    if(p.fight)win()
    const u=factionWeapons[p.c][0],item=[...p.bag,...p.box].find(x=>x.unique===u)
    assert(item?.known);assert.equal(baseOf(item).t,classes[p.c].fav[0])
    assert.equal(decodeSave(JSON.stringify(snapshot())).p.factions.weapon,true)
   }
   if(q===22){scene(23,route==='self'?'join':'ok');assert.equal(p.factions.vanDead,true)}
   assert(factionAssign(q,route))
   assert.equal(factionOwner(),route)
   assert(!factionAssign(q,route))
   if(route==='self')assert.equal(p.factions.camp,i>=5?3:i>=2?2:1)
  }
  p.quests[41]=1;p.at='trạm';scene(26)
  assert.equal(p.fight.es[0].id,'b27')
  win();scene(27)
  assert.equal(p.factions.ending,route)
  assert(p.nt.closed)
  assert.match(thuPheDanh().chinh,/Đồng Tế Minh/)
 }
 fresh();p.hp=Math.ceil(calc().hp/2)-1
 const lowEscape=thuPheEvent({id:12}).chon.find(x=>typeof x==='string'&&x.includes('Bỏ trốn'))
 assert.equal(lowEscape,'<button disabled>Bỏ trốn<small>Cần ít nhất 50% máu</small></button>')
 assert.equal(scene(12,'escape'),undefined);assert.equal(p.fight,null)
 fresh();p.hp=Math.ceil(calc().hp/2)
 const readyEscape=thuPheEvent({id:12}).chon.find(x=>typeof x==='string'&&x.includes('Bỏ trốn'))
 assert(!readyEscape.startsWith('<button disabled>'))
 scene(12,'escape');assert(p.fight);assert.equal(p.fight.faction.escape,true);assert.equal(p.fight.faction.forced,true)
 fresh();p.hp=Math.ceil(calc().hp/2)-1
 assert.equal(scene(7,'escape'),undefined);assert.equal(p.fight,null)
 fresh()
 const old=snapshot();old.p.nt.cores=coreQuests.slice(0,3);delete old.p.factions
 resume(0,decodeSave(JSON.stringify(old)).p)
 assert.deepEqual(p.factions.cores,{2:'minh',4:'minh',5:'minh'})
 assert.equal(p.factions.regions[4],'minh');assert.equal(p.factions.rel.minh,4)
 const migrateSaved=snapshot()
 resume(0,decodeSave(JSON.stringify(migrateSaved)).p)
 assert.deepEqual(snapshot().p.factions,migrateSaved.p.factions)
 fresh();p.map=1
 const drop=make(bases[0],2);p.eq[0]=drop;rest();scene(12,'escape')
 p.hp=Math.ceil(calc().hp/2)-1
 assert.equal(factionEscape('gear','eq','0'),false)
 p.hp=Math.ceil(calc().hp/2)
 assert(factionEscape('gear','eq','0'));assert(!p.eq[0]);assert.equal(p.factions.events[12],'trốn')
 fresh();p.map=1;scene(12,'escape')
 assert(factionEscape('wound'));assert.equal(p.gold,0);assert.equal(calc().hp,Math.floor(factionCalc().hp*.6))
 walk();assert(save());assert.equal(calc().hp,factionCalc().hp)
 assert(!read(0).factions.wound)
 fresh();factionRecruit('n0');p.map=1;scene(12,'escape');p.fight.faction.power+=6
 assert(factionEscape('ally'));assert.equal(p.factions.allies.n0.status,'chết')
 assert.equal(factionNext().id,29);scene(29,'ok','n0')
 assert.equal(factionNext().id,30);scene(30,'accept','n0')
 assert.equal(companion().c,4);assert.equal(factionAllyName('n0'),'Bạch Chỉ')
 assert.equal(factionNext().id,31);scene(31,'fight','n0');win()
 assert.equal(p.factions.allies.n0.revenge,'thắng')
 fresh();factionRecruit('n0');p.map=1;scene(12,'escape');companion().lv=p.lv+3
 assert(factionEscape('ally'));assert.equal(p.factions.allies.n0.status,'bị bắt')
 assert.equal(factionNext().id,28);scene(28,'fight','n0');win();assert.equal(companion().id,'n0')
 fresh();factionRecruit('n0');p.map=14;p.factions.weapon=true;scene(19)
 p.factions.rel.liep=0
 thuVaoTran()
 const cuuLiet=chonThoaiPhe('cuu_liet','mo','Thù',{uuTienDau:true})
 assert(thuKe.some(({t})=>t===esc('Cừu Liệt · '+cuuLiet)))
 companion().lv=p.lv+3
 assert(factionEscape('ally'));assert.equal(p.factions.allies.n0.foe,'b11')
 p.way.push(19);travel(19);p.queue=[];p.quests[23]=1
 scene(28,'fight','n0');win()
 assert(!p.clear.includes(19));assert.equal(p.nt.guard,null)
 field(true);assert(!p.fight);towerState().keys[8]=TW.guards
 field(true);field(true);assert.equal(p.fight.kind,'trùm');win()
 assert.equal(p.nt.guard,23);breakCore();win();assert(p.nt.cores.includes(23))
 for(const [i,id,map,choice] of [[1,6,3,'fight'],[2,14,8,'rescue']]){
  fresh();recruit(i);p.queue=[]
  const a=companion(),item=make(bases[0]);a.lv=7;a.eq[0]=item
  p.map=map;p.quests[id===6?3:9]=1
  assert.equal(factionNext().id,id);scene(id,choice)
  if(id===6)win()
  assert.equal(companion(),a);assert.equal(a.lv,7);assert.equal(a.eq[0],item)
 }
 fresh();p.map=16;p.quests[18]=1;factionLock()
 p.lv=40;rest();p.map=8;p.quests[9]=1
 assert.equal(factionNext().id,14);scene(14,'pass')
 assert.equal(p.fight.faction.power,p.factions.fixed.doc_giac)
 assert(!factionCanEscape());assert(!p.fight.faction.forced)
 thuAction=''
 assert(thuTranDanh().chon.some(s=>s?.includes('>Đánh<')))
 const fight=p.fight;turn('guard');assert.equal(fight.turn,1)
 fresh();scene(21,'fight')
 assert.equal(factionSpeech('van_dang','mo'),'Vân Đằng · '+chonThoaiPhe('n6','mo',2,{cheDo:'thachDau',uuTienDau:true}))
 fresh();p.map=10;p.lv=40;factionLock()
 assert(factionReady(21))
 assert(!factionReady(18))
 p.nt.cores=coreQuests.slice(0,8)
 assert(factionReady(18));assert(!factionReady(21))
 scene(23)
 assert(p.factions.vanDead);assert(!scene(21,'fight'))
 assert.match(factionEvents[16][1],/Sau lưng nàng, ta thấy/)
 const damage=x=>{
  x.mods.fill(0)
  const s=calc({0:x})
  return Math.ceil(s.atk*(1+clamp(s.mods[M.damage],-60,BB.damageCap)/100)*(1+Math.min(BT.bonusCap,s.mods[31])/100))
 }
 const weapons=bases.filter(b=>b.slot===0&&b.lv<=16&&!b.eventOnly)
 const uniquesInSeason=uniques.filter(u=>weapons.includes(baseOf({id:u.base})))
 for(const [c,[id]] of factionWeapons.entries()){
  fresh(c);p.lv=16;p.bag=[]
  const best=Math.max(...uniquesInSeason.map(u=>damage(unique(u))))
  const weapon=unique(uniques[+id.slice(1)]),score=damage(weapon)
  assert.equal(baseOf(weapon).lv,16)
  assert(score>=best*1.1&&score<=best*1.2)
  assert(score>Math.max(...weapons.map(b=>damage(make(b))),...factionKeepsakes.map(([keep])=>damage(unique(uniques[+keep.slice(1)])))))
  assert(score<damage(unique(uniques[84])))
 }
 for(const previouslyMigrated of [false,true]){
  fresh()
  const legacy=snapshot()
  legacy.p.nt.cores=coreQuests.slice(0,7)
  legacy.p.quests.fill(3,0,18)
  delete legacy.p.factions
  if(previouslyMigrated)factionInit(legacy.p).events[18]='cũ'
  resume(0,decodeSave(JSON.stringify(legacy)).p)
  assert.equal(p.factions.cores[17],'minh')
  assert.equal(factionNext().id,18);scene(18,'fight');win()
  assert.equal([...p.bag,...p.box].filter(x=>x.unique==='u90').length,1)
  resume(0,decodeSave(JSON.stringify(snapshot())).p)
  assert.equal(p.factions.events[18],'thắng')
  assert.equal(factionNext()?.id===18,false)
 }
 fresh();factionRecruit('n0');assert(save());p.map=1;scene(2,'fight')
 p.hp=0;die()
 assert(loss);assert.equal(p.factions.events[2],'thua');assert.equal(p.factions.allies.n0.status,'bị bắt')
 const afterDefeat=decodeSave(JSON.stringify({version:1,p:read(0),stash:[]}))
 assert.equal(afterDefeat.p.factions.events[2],'thua');assert.equal(afterDefeat.p.nt.partner,null)
 console.log('OK: 4 faction endings; old checkpoint migration; 3 retreat costs at ≥50%; capture, rescue, relic, successor, revenge and lasting defeat; 4 review regressions')
}
vm.runInContext('('+factionsTests+')()',ctx)

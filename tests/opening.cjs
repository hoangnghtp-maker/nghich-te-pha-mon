// Run the same classic scripts as the game, without a DOM or real save slots.
const fs=require('node:fs'), vm=require('node:vm'), assert=require('node:assert/strict')
const read=file=>fs.readFileSync(`${__dirname}/../${file}`,'utf8')
const storage=new Map()
const ctx=vm.createContext({console,assert,react:process.env.REACT==='1',restore:copy=>{storage.clear();for(const [k,v] of copy)storage.set(k,v)},capture:()=>new Map(storage),localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
for(const [,file] of read('index.html').matchAll(/<script src="([^"]+)"/g)){
 if(file.startsWith('ui/'))break
 vm.runInContext(read(file),ctx,{filename:file})
}
function run(fn,...args){return vm.runInContext(`(${fn})(...${JSON.stringify(args)})`,ctx)}
if(process.argv.includes('--inspect'))run(()=>console.log(quests[2],bases[1],bases[10],foes.b0,create(0,'Test',[0,4,5]).eq))
run(()=>{
 globalThis.begin=(seed,c=0,buddy=-1)=>{
  restore([])
  Math.random=seeded(seed)
  checkpoint=null;loss='';slot=0;stash=[];revision=vault().rev
  create(c,'Lữ khách',[0,4,5])
  if(buddy>=0)recruit(buddy)
  p.queue=[];p.scene=null
 }
 globalThis.duel=(smart,branch=0)=>{
  let rounds=0
  while(p.fight&&!p.dead&&!loss){
   if(++rounds>100){turn('run');return false}
   const f=p.fight,s=calc()
   const healer=f.es.findIndex(y=>y.healer!=null&&y.hp>0)
   if(smart&&healer>=0)f.target=healer
   const x=f.es[f.target],warn=f.es.find(y=>y.hp>0&&['heavy','stack','breath'].includes(y.tell))?.tell||x.tell
   const ready=i=>equippedSkill(i)&&(!skills[i].dual||s.dual)&&!f.cd[i]&&p.mp>=manaCost(skills[i],f,s)
   const first=p.c*27+branch*9
   const primary=first+Number(!!skills[first].passive)
   const foe=foes[x.id],seal=p.lv>=3&&p.mp>=sealCost(s)
   const incomingBoss=react&&bossThreat(x)
   const canReact=incomingBoss&&!f.fx['choáng']&&!f.fx['đóng băng']
   if(!smart)turn()
   else if(canReact&&defenseOdds(incomingBoss,f,s).react>=60&&p.mp>=responseCost(s)&&warn!=='heal'&&
     (!['heavy','stack','breath'].includes(warn)||p.hp>s.hp*.85)&&!x.shield)turn('react')
   else if(canReact&&bossTells[incomingBoss][0]==='line'&&p.hp<s.hp*.15)turn('evade')
   else if(x.id==='b0'&&warn==='heavy'&&branch===1&&ready(9))turn('skill',9)
   else if(x.id==='b0'&&warn==='heavy'&&branch===0&&ready(1)&&s.dual)turn('skill',1)
   else if(['reflect','stack','heavy','breath'].includes(warn)||['guard','rest'].includes(mechs[warn]?.counter)||x.primed||x.frenzy>=BB.frenzyMax)turn('guard')
   else if(mechs[warn]?.counter==='hit')turn()
   else if(seal&&mechs[warn]?.counter==='seal')turn('seal',foe.weak)
   else if(x.shield&&seal)turn('seal',foe.weak)
   else if(warn==='drain'&&p.mp<drainNeed(x,s)&&p.belt[2]&&f.pots<BB.potFight)turn('pot',2)
   else if(p.hp<s.hp*.48&&(p.belt[0]||p.belt[2])&&f.pots<BB.potFight)turn('pot',p.belt[0]?0:2)
   else if(seal&&(warn==='heal'||!x.fx.bare&&foe.res===skills[primary].el))turn('seal',foe.weak)
   else if(ready(primary)&&(primary!==9||x.id!=='b0'))turn('skill',primary)
   else if(foe.boss&&ready(primary+1)&&!(primary===0&&x.id==='b0'))turn('skill',primary+1)
   else turn()
  }
  return !p.dead&&!loss
 }
})
ctx.json=!!process.env.JSON
if(process.argv.includes('--verify'))run(()=>{
 const close=()=>{p.queue=[];p.scene=null}
 const roundTrip=()=>decodeSave(JSON.stringify(snapshot())).p
 {
 begin(42)
 const preIntel=snapshot()
 delete preIntel.p.nt.intel
 preIntel.p.activeClass='Hiệp Sĩ Thánh'
 const migrated=decodeSave(JSON.stringify(preIntel)).p
 assert.deepEqual(migrated.nt.intel,[])
 preIntel.p.nt.intel=[{id:'b0',actions:['pot','skill'],held:false,spells:[0]}]
 assert.deepEqual(decodeSave(JSON.stringify(preIntel)).p.nt.intel,preIntel.p.nt.intel)
 assert.equal(migrated.activeClass,classes[3].name)
 assert(save())
 start(['b0'],'cày',2)
 turn('hit');turn('hit')
 assert.equal(p.fight.es[0].tell,'heavy')
 turn('guard')
 assert.deepEqual(p.fight.report.actions,['hit','hit'])
 turn('run')
 assert.equal(p.nt.intel[0].id,'b0')
 assert.deepEqual(read(slot).nt.intel,[])
 assert(save())
 resume(slot,read(slot))
 assert.deepEqual(roundTrip().nt.intel,p.nt.intel)
 const invalid=snapshot()
 invalid.p.nt.intel[0].actions=['fake']
 assert.throws(()=>decodeSave(JSON.stringify(invalid)))
 resume(slot,read(slot))
 assert.equal(p.nt.intel[0].weapon,1)
 assert.equal(p.nt.intel[0].strikes.length,2)
 for(const [field,value] of [['base',8],['rank',0],['spell',-1],['el',4]]){
  const malformed=JSON.parse(JSON.stringify(snapshot()))
  malformed.p.nt.intel[0].strikes[0][field]=value
  assert.throws(()=>decodeSave(JSON.stringify(malformed)))
 }
 start(['b1'],'cày',3)
 const scout=p.fight.es[0]
 assert.equal(scout.tell,foes.b1.rotation[0])
 assert.equal(scout.intel.source,'b0')
 assert.equal(scout.intel.kind,'armor')
 assert.equal(elementScale(calc(),scout,-1),1-scout.intel.bonus/100)
 const bad=snapshot()
 bad.p.nt.intel[0].strikes[0].power=-1
 assert.throws(()=>decodeSave(JSON.stringify(bad)))
 begin(313,1);p.lv=12;learn(27);rest()
 start(['b0'],'cày',12)
 turn('skill',27);turn('run')
 assert.equal(p.nt.intel[0].strikes[0].spell,27)
 assert.equal(p.nt.intel[0].strikes[0].rank,1)
 assert.equal(bases[p.nt.intel[0].strikes[0].base].t,4)
 assert.deepEqual(roundTrip().nt.intel,p.nt.intel)
 assert.equal(p.nt.intel[0].strikes[0].el,skills[27].el)
 start(['b1'],'cày',12)
 const mage=p.fight.es[0],el=skills[27].el
 assert.equal(mage.intel.kind,'res')
 assert.equal(elementScale(calc(),mage,-1),1)
 assert.equal(elementScale(calc(),mage,el),elementScale(calc(),{...mage,intel:null},el)*(1-mage.intel.bonus/100))
 mage.fx.bare=2
 assert.equal(elementScale(calc(),mage,el),elementScale(calc(),{...mage,intel:null},el))
 const report=(id,weapon,el,power)=>({id,weapon,actions:['hit'],strikes:[{el,power}]})
 for(const [power,bonus] of [[20,0],[25,1],[30,2],[500,8]]){
  p.nt.intel=[report('b0',1,-1,power)]
  assert.equal(readReports(mage,p.fight).bonus,bonus)
 }
 assert.equal(mage.intel.kind,'res')
 begin(123);p.lv=15;rest();start(['b2'],'cày',15)
 p.fight.es[0].tell='b2_0'
 turn('hit')
 assert.deepEqual(p.fight.report.actions,[])
 for(const success of [false,true]){
  begin(81);p.lv=15;rest();start(['b8'],'cày',15)
  const f=p.fight,x=f.es[0],s=calc()
  x.tell='drain';p.mp=0
  const full=drainNeed(x,s),short=(success?Math.ceil(full/2):full)-manaRegen(s)-Math.ceil(s.mp*BB.manaGuard)
  const expected=Math.ceil(s.hp*BB.backlash[x.tier]*Math.max(0,short)/full)
  Math.random=()=>success?0:.999
  turn('guard')
  assert.equal(s.hp-p.hp,expected)
 }
 for(const action of ['evade','react','guard'])for(const success of [true,false]){
  begin(85,1);p.lv=12;rest();start(['b0'],'cày',12)
  const f=p.fight,x=f.es[0],s=calc()
  x.tell='b0_0'
  const odds=defenseOdds(x.tell,f,s)
  assert(odds[action]>0&&odds[action]<100)
  if(action==='react'){
   p.mp=0;turn(action);assert.equal(f.turn,0);p.mp=s.mp
  }
  Math.random=()=>success?0:.999
  turn(action)
  assert.equal(f.turn,1)
  assert.equal(p.hp===s.hp,success)
  assert.equal(f.cd[0]||0,0)
  if(action==='react')assert.equal(p.mp,s.mp-responseCost(s)+manaRegen(s))
  assert.notEqual(x.tell,'b0_0')
 }
 for(const tell of ['heavy','breath','heal','stack','drain','blast','bulwarkBlast','frenzyBurst']){
  begin(123);p.lv=15;rest();start([tell==='frenzyBurst'?'b4':'b7'],'cày',15)
  const f=p.fight,x=f.es[0]
  if(tell==='blast'){x.shield=true;x.fuse=1}
  else if(tell==='bulwarkBlast'){x.bulwark=10;x.fuse=1}
  else if(tell==='frenzyBurst')x.frenzy=BB.frenzyMax
  else x.tell=tell
  assert.equal(bossThreat(x),tell)
  Math.random=()=>0
  turn('evade')
  assert.equal(f.turn,1)
  assert(f.riposte)
  assert(!fxq.some(e=>e.unit==='p'&&e.t==='hit'),tell)
  assert.notEqual(bossThreat(x),tell)
 }
 begin(122);start(['b0'],'cày',2)
 turn('evade');turn('react')
 assert.equal(p.fight.turn,0)
 for(const [i,tech] of [...classResponses,...hiddenResponses].entries())for(const win of [true,false]){
  begin(90,i%5);p.lv=20
  if(i>=5){
   p.nt.record.pending=i-5
   chooseHidden(false,true)
  }
  assert.equal(classResponse(),tech)
  rest();start(['b0'],'cày',20)
  const f=p.fight,x=f.es[0],s=calc()
  x.tell='b0_0'
  for(const id in bossTells){
   const chance=defenseOdds(id,f,s).react
   assert(chance>0&&chance<100,tech.name)
  }
  p.mp=responseCost(s)-1;turn('react')
  assert.equal(f.turn,0)
  assert.equal(x.tell,'b0_0')
  p.mp=Math.ceil(s.mp/2);p.hp=Math.ceil(s.hp*.65)
  const hp=Math.min(s.hp,p.hp+s.regen),mp=p.mp-responseCost(s)+manaRegen(s)
  Math.random=()=>win?0:.999
  turn('react')
  assert.equal(f.turn,1)
  assert.equal(x.defense.stop,win)
  assert(f.moveResult.includes(win?tech.win:tech.miss),tech.name)
  assert.deepEqual(f.report.actions,[])
  assert.equal(p.mp,mp+(win&&i===5?Math.ceil(s.mp*.2):0))
  const taken=win?0:Math.ceil(moveDamage(mechs.b0_0,f,s)*(tech.failScale??1))
  assert.equal(p.hp,hp-taken+(win&&i===6?Math.ceil(s.hp*.08):0),tech.name)
  assert.equal(x.max-x.hp,win&&i===0?Math.ceil(s.atk*1.2):0)
  assert.equal(f.fx['triệu hồi']||0,win&&i===2?3:0)
  assert.equal(f.guardWard||0,win&&i===3?1:0)
  assert.equal(x.fx.shred||0,win&&i===4?2:0)
  assert.equal(f.heroArc?.souls||0,win&&i===7?1:0)
  assert.equal(!!f.heroArc?.crit,win&&i===8)
 }
 begin(13,2);p.lv=20;rest()
 p.nt.record.pending=1;chooseHidden(false,false)
 assert.equal(classResponse(),classResponses[2])
 start(['b0'],'cày',20)
 const spirit=p.fight
 spirit.es[0].tell='heavy';spirit.pet=250;spirit.fx['triệu hồi']=2
 assert.equal(defenseOdds('heavy',spirit,calc()).react,classResponses[2].line+12)
 Math.random=()=>0;turn('react')
 assert.equal(spirit.pet,250);assert.equal(spirit.fx['triệu hồi'],3)
 for(const action of ['guard','react','evade'])for(const state of ['worn','broken','empty','miss']){
  begin(45,3);p.lv=20;p.learn={83:4,85:3,93:1}
  if(state!=='empty')p.eq[3]=make(bases[10])
  if(state==='broken')p.eq[3].dur=0
  rest();start(['b0'],'cày',20)
  const f=p.fight,x=f.es[0],s=calc()
  x.tell='b0_0';p.hp=80;p.mp=5+responseCost(s)
  const active=state==='worn'&&action!=='evade'
  const odds=defenseOdds(x.tell,f,s)
  assert.equal(s.block,['empty','broken'].includes(state)?0:26)
  assert.equal(odds.react,66+Math.floor(s.block/2))
  const mp=p.mp+manaRegen(s)+(action==='guard'?Math.ceil(s.mp*BB.manaGuard):action==='react'?-responseCost(s):0)
  Math.random=()=>state==='miss'?.999:0
  turn(action)
  assert.equal(p.mp,mp+(active?6:0),action+' '+state)
  assert.equal(!!p.mastery[83],active)
  assert.equal(!!p.mastery[85],active)
  assert.equal(f.moveResult.includes('Thanh Đồng Thuẫn'),active)
  if(active){
   assert.equal(p.hp,80+s.regen+Math.ceil(s.hp*.02)+(action==='guard'?Math.ceil(s.hp*BB.guardHeal):0))
   assert(f.moveResult.includes('Thánh Thuẫn')&&f.moveResult.includes('Thánh Kiếm'))
  }
 }
 begin(7,3);p.lv=20;p.eq[3]=make(bases[26]);p.learn={93:1};rest();start(['b0'],'cày',20)
 {
  const f=p.fight,x=f.es[0],s=calc()
  x.tell='b0_0';f.fx['hộ thể']=1;f.thorn=20
  const odds=defenseOdds(x.tell,f,s)
  assert.equal(odds.guard,76+Math.floor(s.block/3)+5)
  Math.random=()=>(odds.guard-1)/100
  turn('guard')
  assert.equal(x.max-x.hp,Math.ceil(s.atk*.35))
  assert(!f.thorn)
 }
 for(const b of bases.filter(b=>[10,17,18,19].includes(b.t))){
  begin(47,({10:3,17:1,18:2,19:4})[b.t]);p.lv=30
  if(b.t===17)p.eq[0]=make(bases[5])
  const item=p.eq[3]=make(b),trait=responseTrait(item)
  assert(trait?.text,b.name)
  rest();start(['b0'],'cày',30)
  const f=p.fight,x=f.es[0],s=calc()
  const hp=Math.floor(s.hp/2)
  x.tell='b0_0';f.cd[0]=4;p.hp=hp;p.mp=responseCost(s)
  if(trait.clean)f.fx[trait.clean]=3
  Math.random=()=>0
  turn('react')
  assert(f.moveResult.includes(trait.text),b.name)
  if(trait.clean)assert(!f.fx[trait.clean])
  if(trait.status)assert.equal(x.fx[trait.status],trait.turns,b.name)
  if(trait.ward)assert.equal(f.guardWard,trait.ward)
  if(trait.mana)assert.equal(p.mp,manaRegen(s)+trait.mana)
  if(trait.heal){
   const healing=Math.ceil(s.hp*trait.heal/100)
   const tickDamage=trait.clean==='cháy'?2+f.L:0
   assert.equal(p.hp,hp+s.regen-tickDamage+healing,b.name)
  }
  if(trait.hit)assert.equal(x.max-x.hp,Math.ceil(s.atk*trait.hit/100))
  if(trait.cool)assert.equal(f.cd[0],2)
  if(trait.riposte)assert(f.riposte)
 }
 begin(4,3);p.lv=20;p.eq[3]=unique(uniques[26]);rest();start(['b0'],'cày',20)
 {
  const f=p.fight,x=f.es[0],s=calc()
  x.tell='b0_0';p.mp=0;Math.random=()=>0
  turn('guard')
  assert.equal(p.mp,Math.ceil(s.mp*BB.manaGuard)+manaRegen(s)+BT.charge)
  const mp=p.mp
  turn('hit')
  assert.equal(p.mp,mp+manaRegen(s)+Math.ceil(s.mp*BB.manaHit))
 }
 for(const [c,skill,weapon,left] of [[0,3,1,1],[1,49,5,firstOffhand],[4,120,7,null]]){
  begin(9,c);p.lv=20;p.learn[skill]=4;p.eq[0]=make(bases[weapon])
  if(left)p.eq[3]=make(bases[left])
  rest();start(['b0'],'cày',20)
  const f=p.fight,x=f.es[0],s=calc()
  x.tell='heavy';p.mp=responseCost(s)
  Math.random=()=>0;turn('react')
  assert(p.mastery[skill],skills[skill].name)
  if(!c)assert.equal(fxq.filter(ev=>ev.t==='hit'&&ev.unit===x.uid).length,2)
  if(c===1)assert(responseCost(s)<responseCost(s,0))
  if(c===4)assert.equal(p.mp,manaRegen(s)+Math.ceil(s.mp*.04))
 }
 begin(123);p.lv=15;rest();start(['b1'],'cày',15)
 const hook=p.fight.es[0]
 hook.tell='b1_0';hook.struck=true;p.fight.previous='hit'
 Math.random=()=>.999
 let hitBack=0
 special(hook,p.fight,calc(),false,n=>hitBack=n)
 assert(hitBack>0)
 for(const i of [0,2]){
  begin(84);p.lv=25;rest();start(['b1'],'cày',20)
  const f=p.fight,x=f.es[0],s=calc()
  p.hp=1;p.belt[i]=1;x.hp=Math.floor(x.max*.8)
  const hp=x.hp,amount=potionHeal(s,f)
  assert(potion(i));assert.equal(x.hp,hp);assert.equal(p.hp,1+amount)
 }
 begin(84)
 for(const id of ['b0','b1','b2','b3','b4','b5','b5'])shareReport({report:report(id,4,0,35)})
 assert.deepEqual(p.nt.intel.map(r=>r.id),['b5','b4','b3','b2','b1'])
 shareReport({report:report('b6',6,-1,80)})
 assert.equal(readReports(enemy('b1',3),{L:3}).kind,'evade')
 assert.equal(readReports(enemy('b1',3),{L:3}).bonus,6)
 assert.equal(readReports(enemy('b27',20),{L:20}).kind,'res')
 assert.equal(readReports(enemy('b27',20),{L:20}).bonus,3)
 for(const b of bosses)assert(readReports(enemy(b.id,20),{L:20}))
 begin(85)
 assert.equal(p.nt.intel.length,0)
 assert(save())
 start(['b0'],'cày',2)
 turn('guard');die()
 assert.deepEqual(p.nt.intel[0].actions,['guard'])
 assert.deepEqual(read(slot).nt.intel,[])
 begin(23)
 start(['e0'],'săn',1)
 p.fight.fx['độc']=1;p.fight.es[0].fx['độc']=1
 turn('guard')
 assert.deepEqual(fxq.filter(e=>e.t==='tick').map(e=>[e.unit,e.key,e.n]),[['p','độc',3],[0,'độc',Math.ceil(calc().atk*.36)]])
 }
 for(let i=0;i<3;i++){
  begin(300+i)
  slot=i
  assert.equal(key(slot),'vongtrieu.1.'+i)
  assert(save())
  const gold=p.gold
  quest(0);recruit(0)
  assert.equal(read(i).quests[0],0)
  assert.equal(read(i).nt.partner,null)
  close();travel(1);explore(true)
  const n=p.found
  assert(n>0)
  close();explore(true)
  assert.equal(p.found,n)
  assert(!save())
  portal();quest(24)
  assert.equal(p.quests[24],2)
  quest(24);chooseBranch(0)
  assert.match(choiceNote(24),/Độ Phu/)
  quest(25);assert.equal(p.quests[25],0)
  assert.equal(read(i).gold,gold)
  bloodTick(60);bloodTick(0,'q2');bloodTick(0,'q2')
  assert.equal(blood(),1+NT.death)
  assert(bloodRate(9)>0&&bloodRate(9)<bloodRate(1))
  die();die()
  assert.equal(blood(),1+2*NT.death)
  assert.equal(p.gold,gold);assert.equal(p.quests[0],0)
  resume(i,read(i))
  assert.equal(blood(),1+2*NT.death)
  p.hc=true;assert(save());die()
  assert.equal(read(i),null)
 }
 begin(405)
 p.map=quests[2].m;p.quests[2]=1;p.nt.guard=2
 assert(save())
 breakCore();victory();bloodTick(60)
 assert.deepEqual(p.nt.cores,[2])
 const accumulated=p.nt.blood
 resume(0,read(0))
 assert.equal(p.nt.blood,accumulated)
 assert.deepEqual(p.nt.cores,[])
 assert.equal(p.quests[2],1)
 assert(coreHere())
 breakCore();victory();die()
 assert.deepEqual(p.nt.record.cores,[])
 resume(0,read(0))
 breakCore();victory();close();walk();assert(save())
 resume(0,read(0))
 assert.deepEqual(p.nt.cores,[2])
 assert.equal(p.quests[2],2)
 begin(72);travel(1)
 Math.random=()=>0
 const initial=p.gold
 for(let i=0;i<12;i++)explore(false)
 assert.equal(p.gold,initial+25)
 begin(36,3,2)
 p.quests[24]=3
 delete p.opened;delete p.aided
 p.dialogLog=[['hoi0_chuong',1],['ha_su_gia',7],['nhan_q0',0]]
 p.eq[3]=make(bases[1])
 companion().eq[3]=make(bases[1]);companion().rest=true
 const old=roundTrip()
 assert.deepEqual(old.opened,[1]);assert.deepEqual(old.aided,[])
 assert.deepEqual(old.dialogLog,[['nhan_q0',0]])
 assert.equal(old.box.length,2);assert(!old.eq[3]&&!old.nt.partner.eq[3])
 assert(!old.nt.partner.rest)
 resume(0,old);assert.equal(activePartner().c,3)
 assert.equal(roundTrip().box.length,2)
 const partial=snapshot()
 for(const k of ['mp','record','eq','xp'])delete partial.p.nt.partner[k]
 for(const id of ['ha_su_gia','ket_giai_phong','tra_q41','ket_q23_0']){
  partial.p.dialogLog.push([id,999])
 }
 partial.p.reading={id:'ha_su_gia',at:999}
 const migrated=decodeSave(JSON.stringify(partial)).p
 assert(!migrated.reading)
 assert.deepEqual(migrated.dialogLog,[['nhan_q0',0]])
 assert.equal(migrated.nt.partner.mp,NT.mana)
 assert.deepEqual(migrated.nt.partner.eq,{})
 assert.deepEqual(migrated.nt.partner.record,recordNT())
 const invalid=snapshot();invalid.p.opened=[maps.length]
 assert.throws(()=>decodeSave(JSON.stringify(invalid)))
 const legacy=snapshot();delete legacy.p.nt;legacy.p.quests.length=40
 assert.equal(decodeSave(JSON.stringify(legacy)).p.quests.length,52)
 for(let c=0;c<5;c++){
  assert.equal(!offhandWhy(c,bases[1],bases[0]),c===0)
  assert(!offhandWhy(c,bases[10],bases[0]))
  assert(offhandWhy(c,bases[10],bases[6]))
  for(const t of [17,18,19])assert.equal(!offhandWhy(c,bases.find(b=>b.t===t),bases[t===19?6:0]),c===[1,2,4][t-17])
 }
 begin(42);buyOffhand(1);assert(dualWield());assert(!calc({0:p.eq[0]}).dual)
 assert(dualWield());unequip(3);assert(!dualWield())
 p.learn[25]=10
 assert.equal(calc().block,0)
 buyOffhand(10)
 assert.equal(calc().block,37)
 p.eq[3].dur=0
 assert.equal(calc().block,0)
 const stats=[]
 for(let i=-1;i<4;i++){
  begin(64,0,i)
  start(['b10'],'trùm',16)
  const f=p.fight,x=f.es[0]
  stats.push([x.max,x.atk])
  if(i<0)continue
  assert.equal(f.partner,companion().id)
  const a=companion(),belt=p.belt.slice()
  a.hp=1;alliedTurn(x,f)
  assert(a.hp>1);assert.deepEqual(p.belt,belt)
  a.hp=maxAlly(a);p.hp=1;alliedTurn(x,f)
  assert(f.allyMove)
  if(a.c===3)assert(p.hp>1)
  if(a.c===4)assert(x.pinned)
  if(a.c===0||a.c===2)assert(f.cover>0)
 }
 assert(stats.every(([hp,atk])=>hp===stats[0][0]&&atk===stats[0][1]))
 begin(144,0,2);close()
 dispatch()
 assert(!activePartner())
 while(companion().trip)ntVictory({es:[{id:'e1'}],L:1})
 assert(activePartner());close()
 travel(1)
 hurtAlly(companion(),maxAlly(companion()));close()
 assert(!activePartner()&&atMark())
 collectMark()
 Math.random=()=>0
 const kill=L=>ntVictory({kind:'cày',es:[{id:'b9'}],L})
 kill(NT.high-1);assert.equal(p.nt.materials,0)
 for(let i=0;i<NT.need;i++)kill(NT.high)
 treat();assert(!activePartner())
 portal();treat()
 assert(activePartner());assert.equal(p.nt.materials,0)
 assert.equal(roundTrip().quests[51],3)
 begin(526)
 for(const w of words){
  const x=make(bases.find(b=>b.t===w.t))
  x.sockets=w.runes.map(()=>null)
  p.bag=[x,...w.runes.map(id=>({id}))]
  for(const id of w.runes)socket(0,1)
  assert.equal(x.word,w.id)
  assert.equal(roundTrip().bag[0].word,w.id)
 }
 p.bag=[{id:'g0'},{id:'g0'},{id:'g0'}]
 formula([0,0,0],true);assert.equal(p.bag.length,3)
 formula([0,1,2],true);assert.equal(p.bag[0].id,'g1')
 for(const q of campaignQuests){
  assert(maps[q.m].z&&npcs.find(n=>n.id===q.npc).act===q.a)
  for(const prefix of ['nhan_','tra_'])assert(dialogueById[prefix+q.id])
  if(!q.side)continue
  for(const answer of [0,1]){
   begin(521+q.i)
   p.way=maps.map(m=>m.i)
   if(q.pre!==null)p.quests[q.pre]=3
   travel(q.a*5);quest(q.i);travel(q.m);explore(true);portal()
   assert.equal(p.quests[q.i],2)
   quest(q.i)
   if(q.i%4===0){chooseBranch(answer);assert(choiceNote(q.i).includes(choices[q.a][answer]))}
   assert.equal(p.quests[q.i],3)
   const gold=p.gold
   quest(q.i);assert.equal(p.gold,gold)
  }
 }
 for(const d of dungeons){
  begin(320+d.i);p.keys.push(d.i);p.way=maps.map(m=>m.i)
  enterDen(d);room();assert.equal(p.fight.kind,'phòng')
  victory();room(0);room(d.answer);room();room()
  assert.equal(p.fight.es[0].id,d.boss)
  victory();assert.equal(p.den,null)
  assert([...p.bag,...p.box].some(x=>x.unique===d.reward))
 }
 begin(678);p.won=true;p.bag=[mapToken(16)]
 openRealm(0);assert(atBell())
 for(let i=0;i<4;i++){realmFight();assert.equal(p.fight.kind,'giới');victory()}
 assert.equal(p.realm,null);assert.equal(p.runs,1)
 begin(991)
 for(let floor=1;floor<=100;floor++){
  tower();assert.equal(p.fight.kind,'tháp')
  victory();assert.equal(p.floor,floor)
 }
 tower();assert(!p.fight)
 for(const h of [0,1,2,3]){
  begin(537+h)
  p.seed=401
  const r=p.nt.record
  assert(!hiddenReady(r,h))
  Object.assign(r,{cores:coreQuests.slice(0,3),solo:true,low:true,traces:['b1','b2','b3'],floor:50,mobile:true})
  assert(hiddenReady(r,h))
  assert(save())
  trial(h);assert.equal(p.fight.trial.h,h)
  const id=trialID(r,h)
  victory();bloodTick(60)
  assert.equal(r.pending,null)
  assert.notEqual(id,trialID(r,h))
  resume(0,read(0))
  assert.equal(p.quests[42+h],0)
  assert.equal(trialID(p.nt.record,h),id)
  assert(!drawHidden(p.nt.record,h,id))
  const next=p.nt.record
  assert(drawHidden(next,h,trialID(next,h)))
  chooseHidden(false,false)
  assert.equal(next.branch.h,h)
  assert(allowedSkill(0))
  assert.equal(skills.filter(k=>k.secret!=null&&allowedSkill(k.i)).length,6)
  bloodTick(60);resume(0,read(0))
  assert.deepEqual(p.nt.record.done,[])
  assert.equal(p.nt.record.pending,null)
 }
 for(const duration of [0,1,2])for(const [tell,expected] of Object.entries({heavy:'Đòn lớn',breath:'Hơi thở',heal:'Hút sinh lực',stack:'Tích lực',drain:'sắp rút'})){
  begin(83)
  start(['b10'],'trùm',12)
  const f=p.fight,x=f.es[0],s=calc()
  x.tell=tell;p.mp=0;f.guardWard=duration
  const text=forecastHit(x,f,s)
  assert(text.includes(expected),text)
  Math.random=()=>0
  turn('guard')
  const n=fxq.filter(e=>e.t==='hit'&&e.unit==='p').reduce((sum,e)=>sum+e.n,0)
  assert.equal(+text.match(/\((\d+) nếu phòng thủ/)[1],n,text)
  assert.equal(f.guardWard,Math.max(0,duration-1))
 }
 for(const level of [4,BB.early[1]]){
  begin(95,1);p.lv=level;rest()
  start(['b1'],'trùm',level)
  const s=calc(),f=p.fight,full=potionHeal(s,null),oldHeal=Math.ceil(s.hp*BB.potHeal*BB.cursePotion)
  p.hp=1
  assert(potion(0))
  assert.equal(p.hp-1,potionHeal(s,f))
  assert(p.hp-1<full)
  if(level<BB.early[1])assert(p.hp-1>oldHeal)
  else assert.equal(p.hp-1,oldHeal)
  f.es[0].fx.lock=1
  assert.equal(potionHeal(s,f),full)
 }
 begin(84)
 p.lv=4;rest()
 start(['b1'],'trùm',2)
 const shielded=p.fight.es[0]
 shielded.shield=true;shielded.fuse=1;shielded.hp=1
 turn('bomb')
 assert.equal(shielded.hp,1)
 assert(shielded.broken)
 const wall={bulwark:120,fuse:2}
 assert.equal(throughBulwark(wall,40,2),0)
 assert.equal(wall.bulwark,40)
 assert.equal(throughBulwark(wall,30,2),10)
 assert.equal(wall.fuse,0)
 assert.equal(throughBulwark(wall,30,2),30)
 begin(19,2);p.lv=16;rest()
 start(['b27'],'q41',16)
 const gate=p.fight,envoy=gate.es[0],m=foes.b27
 assert(m.immune)
 assert.equal(strikeScale(gate,calc(),envoy,null,m.res,false),0)
 turn('seal',m.weak)
 assert.equal(envoy.fx.bare,BB.bare)
 assert.equal(strikeScale(gate,calc(),envoy,null,m.res,false),gate.gap.attack*(1+BB.bareBonus/100))
 assert.match(resistanceInfo(m,envoy),/Yếu hệ Độc.*25%/)
 for(let i=0;i<BB.bare;i++)tick(envoy.fx)
 assert.equal(strikeScale(gate,calc(),envoy,null,m.res,false),0)
 begin(84)
 start([monsters.find(m=>m.brain===0).id],'săn',1)
 const ordinary=p.fight.es[0]
 ordinary.tell=null
 assert.match(forecastAttack(ordinary,p.fight,calc()),/trúng thì mất.*phòng thủ.*tỉ lệ né.*tỉ lệ chặn/)
 begin(84)
 start([monsters.find(m=>m.brain===5).id],'săn',1)
 const bomber=p.fight.es[0]
 bomber.primed=true;planTell(bomber,p.fight)
 assert.match(forecastHit(bomber,p.fight,calc()),/Tự nổ.*\(\d+–\d+ nếu phòng thủ\)/)
 for(const id of ['b6','b9','b10']){
  begin(77);start([id],'trùm',12)
  const f=p.fight,x=f.es[0]
  x.tell='heavy';x.stacks=2
  const text=forecastHit(x,f,calc())
  Math.random=()=>0
  turn('guard')
  const total=fxq.filter(e=>e.t==='hit'&&e.unit==='p').reduce((sum,e)=>sum+e.n,0)
  assert.equal(+text.match(/\((\d+) nếu phòng thủ/)[1],total,id+': '+text)
 }
 for(const crit of [false,true]){
  begin(28);start(['b1'],'trùm',12)
  p.fight.es[0].fx['chậm']=2
  Math.random=()=>crit?0:.5
  turn('hit')
  const hit=fxq.find(e=>e.t==='hit'&&e.unit===0)
  assert.equal(hit.crit,crit)
  assert.equal(hit.deadly,!crit)
 }
 for(const ward of [0,1]){
  begin(85);start(['b9'],'trùm',12)
  const f=p.fight,x=f.es[0],s=calc()
  f.guardWard=ward
  x.frenzy=BB.frenzyMax
  const text=forecastHit(x,f,s)
  assert.match(text,/Bạo nộ.*\(\d+ nếu phòng thủ/)
  Math.random=()=>0
  turn('guard')
  assert.equal(fxq.find(e=>e.t==='hit'&&e.unit==='p').n,+text.match(/\((\d+) nếu phòng thủ/)[1])
  assert.equal(x.frenzy,0)
  x.tell='reflect';f.guardWard=ward;fxq=[];Math.random=()=>.5
  const reflect=forecastHit(x,f,s)
  turn('hit')
  assert.equal(fxq.find(e=>e.t==='hit'&&e.unit==='p').n,+reflect.match(/mất thêm (\d+)/)[1])
 }
 for(const boss of bosses){
  begin(70)
  start([boss.id],'trùm',12)
  const f=p.fight,x=f.es[0],s=calc()
  for(const tell of boss.rotation){
   x.tell=tell
   assert.doesNotMatch(forecastHit(x,f,s),/undefined|NaN/)
  }
  for(const shield of ['shield','bulwark']){
   x[shield]=1;x.fuse=1
   const text=forecastHit(x,f,s)
   let amount
   passives(x,f,s,true,n=>amount=n)
   assert(text.includes('('+amount+' nếu phòng thủ'),text)
  }
 }
 for(const tree of trees){
  const list=skills.filter(k=>!k.retired&&k.tree===tree)
  assert.equal(list.filter(k=>!k.passive).length,3,tree)
  assert(list.some(k=>k.passive))
 }
 for(const c of combos){
  assert(new Set(c.seq).size<=skillSlots)
  assert(c.seq.every(i=>!skills[i].passive&&!skills[i].retired),c.id)
  assert(!combos.some(other=>other!==c&&other.seq.every((i,j)=>i===c.seq[j])),c.id)
 }
 begin(31)
 p.lv=35;p.kp=7
 const prior=snapshot()
 delete prior.p.loadout
 delete prior.p.mastery
 prior.p.learn={0:2,1:4,2:5,3:6,6:7,9:3,18:1};prior.p.hot=9
 const migratedSkills=decodeSave(JSON.stringify(prior)).p
 assert.deepEqual(migratedSkills.loadout,[9,6,1])
 assert.deepEqual(migratedSkills.mastery,{})
 assert.equal(migratedSkills.kp,18)
 assert.deepEqual(migratedSkills.learn,{0:2,1:4,6:7,9:3,18:1})
 resume(0,migratedSkills)
 assert.equal(p.kp,18)
 slotSkill(0,1);slotSkill(null,2)
 assert.deepEqual(roundTrip().loadout,[9,0])
 assert(save());resume(0,read(0))
 assert.deepEqual(p.loadout,[9,0])
 refundSkill(9);refundSkill(9)
 assert.equal(p.kp,21);assert.equal(p.hot,0)
 assert(!canLearn(2)&&!canLearn(27))
 const bad=snapshot()
 for(const invalid of [[0,0],[0,1,6,18],[18],[2],['0']]){
  bad.p.loadout=invalid;assert.throws(()=>decodeSave(JSON.stringify(bad)))
 }
 learn(3);assert.equal(calc().pas.offmana,0)
 const offhandCost=fights(2);p.gold=offhandCost*2
 buyOffhand(1);assert.equal(p.gold,offhandCost);assert.equal(calc().pas.offmana,1)
 assert.equal(calc({0:p.eq[0]}).pas.offmana,0)
 buyOffhand(10);assert.equal(p.gold,0);assert.equal(calc().pas.offmana,0)
 learn(19);learn(24);learn(9)
 assert.deepEqual(p.loadout,[0,19,24])
 start(['b0'],'trùm',35)
 const mp=p.mp,kp=p.kp
 slotSkill(9,0);refundSkill(19);learn(24)
 for(const id of [9,3,18,27,135,999])turn('skill',id)
 assert.deepEqual(p.loadout,[0,19,24])
 assert.equal(p.kp,kp);assert.equal(p.mp,mp);assert.equal(p.fight.turn,0)
 assert(!comboPool(calc()).length)
 begin(50,1);p.lv=40;p.kp=50
 learn(35);learn(27);learn(36);learn(28)
 const ice=skillNow(skills[27],1)
 for(let i=0;i<19;i++){
  assert(!canLearn(28));p.mastery[28]=masteryNeed(p.learn[28]);learn(28)
 }
 assert.equal(p.learn[28],20)
 assert.deepEqual(skillNow(skills[27],1),ice)
 assert.equal(comboPool(calc())[0].id,'cb_1_0')
 slotSkill(28,1);assert(!comboPool(calc()).length)
 const before=skillBase(skills[36],calc(),1)
 p.eq[0].sockets=['g4']
 assert(skillBase(skills[36],calc(),1)>before)
 p.nt.record.pending=1;chooseHidden(false,false)
 assert.equal(p.loadout.length,3);assert(p.learn[141])
 slotSkill(141,2);assert.deepEqual(p.loadout,[35,28,141])
 begin(56);learn(0);p.nt.record.pending=2;chooseHidden(false,true)
 assert.deepEqual(p.loadout,[147]);assert(!allowedSkill(0));assert.equal(p.kp,1)
 for(const l of skillLinks){
  const c=Math.floor(l.from/27)
  begin(93,c)
  p.lv=40;p.kp=30;learn(l.from)
  for(const i of l.to){
   assert(skills[i].level>skills[l.from].level&&!skills[i].passive)
   learn(i);assert(equippedSkill(i))
  }
  if(!c){p.gold=fights(2);buyOffhand(1);assert.equal(p.gold,0)}
  rest();start(['e0'],'phòng',40)
  const f=p.fight,x=f.es[0]
  x.hp=x.max=1e6;x.atk=1;x.tell=null;x.warn=false
  Math.random=()=>.3
  turn('skill',l.from)
  assert.equal(p.mastery[l.from],10,l.tag)
  assert.equal(linkReady(f,l.to[1]),l,l.tag)
  const end=f.link.until
  assert(!linkReady({...f,turn:end+1},l.to[0]))
  p.mp=calc().mp
  turn('skill',l.to[1])
  assert(!f.link,l.tag)
  assert.equal(p.mastery[l.to[1]],10,l.tag)
 }
 begin(15,4)
 p.lv=25;p.kp=9;learn(110);rest()
 const unspent=p.kp
 learn(110);assert.equal(p.kp,unspent)
 const cast=(id,rate,setup=()=>{})=>{
  p.fight=null;rest();start(['e0'],'phòng',25)
  const f=p.fight,x=f.es[0]
  x.max=x.hp=1e6;x.tell=null;x.warn=false;x.atk=1
  Math.random=()=>rate
  setup(x,f);turn('skill',id)
  p.fight=null
 }
 cast(110,.999)
 cast(110,.3,x=>{x.shield=true;x.fuse=2})
 cast(110,.3,(x,f)=>{f.fx['choáng']=1})
 cast(110,.3,()=>{p.mp=0})
 assert(!p.mastery[110]);assert(!canLearn(110))
 cast(110,.3)
 assert(canLearn(110));learn(110)
 assert.equal(p.kp,unspent-1);assert.equal(p.learn[110],2)
 assert(!canLearn(110));cast(110,.3)
 assert.equal(p.mastery[110],10)
 assert.equal(roundTrip().mastery[110],10)
 assert(!canLearn(110))
 const corrupt=snapshot()
 corrupt.p.mastery[110]=masteryNeed(2)+1
 assert.throws(()=>decodeSave(JSON.stringify(corrupt)))
 cast(110,.3);assert(canLearn(110))
 for(let j=2;j<20;j++)assert(masteryNeed(j)>masteryNeed(j-1))
 begin(900,3);p.lv=25;p.kp=10;learn(82)
 cast(82,.3);assert(!p.mastery[82])
 cast(82,.3,()=>{p.hp-=30});assert(masteryReady(82))
 begin(901);p.lv=25;p.kp=8;learn(10)
 cast(10,.3,(x,f)=>{f.fx['hào quang']=20})
 assert(!p.mastery[10])
 cast(10,.3);assert(masteryReady(10))
 begin(36,1);p.lv=25;p.kp=8;learn(27);learn(29);learn(36)
 cast(36,.3);assert(!p.mastery[29])
 cast(27,.3);assert(masteryReady(29))
 begin(915,1);p.lv=25;p.kp=10;learn(45);learn(49)
 cast(45,.3);assert(!p.mastery[49])
 p.eq[3]=make(bases.find(b=>b.t===17))
 cast(45,.3,()=>{p.mp=0});assert(!p.mastery[49])
 cast(45,.3);assert(masteryReady(49))
 begin(916);p.lv=25;p.kp=10;p.nt.record.pending=1
 chooseHidden(false,false);close();learn(145)
 cast(141,.3,x=>{x.shield=true;x.fuse=2;p.hp-=30})
 assert(!p.mastery[145])
 cast(141,.3,()=>{p.hp-=30});assert(masteryReady(145))
 begin(917);p.lv=25;p.kp=10;p.nt.record.pending=2
 chooseHidden(false,false);close();learn(151)
 const spiritFight={trigger:{}},spirit=arc(spiritFight,p)
 spirit.souls=1
 assert.equal(arcGuard(p,spiritFight,{},1),1)
 assert(!spiritFight.trigger.hidden);assert.equal(spirit.souls,1)
 assert(arcGuard(p,spiritFight,{},100)<100)
 assert(spiritFight.trigger.hidden);assert.equal(spirit.souls,0)
 begin(37);p.lv=25;p.kp=10;p.nt.record.pending=0
 p.learn[0]=5
 chooseHidden(false,false);close();refundSkill(secretStart)
 fuseSkill(0);assert.equal(p.kp,15)
 for(let h=0;h<4;h++){
  begin(111+h);p.kp=15;p.nt.record.pending=h
  p.learn[0]=5;p.mastery[0]=3;setLoadout([0])
  assert(!canFuse(0));p.lv=25
  if(h%2){
   chooseHidden(false,false);close()
   const secret=secretStart+h*6
   assert(equippedSkill(secret));cast(secret,.3);assert(masteryReady(secret));learn(secret)
  }
  assert(!canFuse(9));assert(canFuse(0))
  const first=skillBase(skills[0],calc(),1)
  fuseSkill(0);assert.equal(p.kp,20)
  assert.equal(p.learn[0],1);assert(!p.mastery[0]);assert(!canLearn(0))
  assert(!allowedSkill(secretStart+h*6));assert(!canFuse(0))
  assert(skillBase(skills[0],calc(),1)<first)
  refundSkill(0);assert.equal(p.kp,20);assert(equippedSkill(0))
  cast(0,.3);assert(canLearn(0));learn(0)
  assert.equal(roundTrip().nt.record.branch.fusion.i,0)
  assert.equal(classResponse(),classResponses[0])
  refundSkill(0);assert.equal(p.kp,20);assert(!canLearn(0))
 }
 const scheduled=new Set()
 for(const m of [...bosses,...monsters]){
  const ids=m.boss?m.signature:[m.mech[0]]
  begin(18);p.lv=35;rest();start([m.id],'phòng',35)
  const foe=p.fight.es[0]
  for(let t=0;t<27&&p.fight;t++){
   p.hp=calc().hp;p.mp=calc().mp
   foe.hp=Math.ceil(foe.max*(t<7?1:t<17?.42:.2))
   if(mechs[foe.tell]?.counter)scheduled.add(foe.tell)
   turn('guard')
  }
  if(freeBosses.includes(m.id))assert(ids.length>=2)
  assert(ids.length&&m.rotation?.includes(ids[0])!==false)
  for(const id of ids){
   begin(343)
   p.lv=25;rest();start([m.id],'phòng',25)
   const f=p.fight,x=f.es[0],move=mechs[id]
   if(m.boss){
    x.phase=ids.indexOf(id)+1;x.rot=1;x.clock=(x.id==='b0'?3:BB.period[x.tier])-1
    planTell(x,f);assert.equal(x.tell,id)
   }else x.tell=id
   const warning=forecastHit(x,f,calc()),answer=moveAnswer(move,m)
   assert(warning.startsWith(move.name+': '+answer.charAt(0).toLowerCase()+answer.slice(1)+' để phá'),warning)
   f.previous=move.counter==='seal'?'seal':'hit';x.struck=true;f.sealElement=m.weak
   const guard=['guard','rest'].includes(move.counter)
   if(m.boss){
    assert(bossTells[id]?.[1])
    Math.random=()=>0
    if(guard){f.previous='guard';x.defense=resolveDefense(x,f,calc())}
   }
   if(id==='b4_0')x.frenzy=3
   assert(special(x,f,calc(),guard,()=>assert.fail(move.name)))
   if(id==='b4_0')assert.equal(x.frenzy,0)
   assert(f.moveResult.includes('bị phá'))
   x.tell=id;x.struck=false;f.previous='skill';delete x.defense
   let lost=0
   assert(special(x,f,calc(),false,n=>lost=n))
   assert.equal(lost,moveDamage(move,f,calc()))
  }
 }
 for(const [id,move] of Object.entries(mechs))if(move.counter)assert(scheduled.has(id),id)
 begin(82,0,0);close();start(['e0','b0'],'phòng',15)
 const arch=companion(),mob=p.fight.es[0],bull=p.fight.es[1]
 arch.mp=NT.cost;bull.tell=null;alliedTurn(mob,p.fight)
 assert(arch.mp>=NT.cost)
 bull.tell='heavy';alliedTurn(mob,p.fight)
 assert(bull.pinned&&!mob.pinned)
 function passiveTurn(i,rank,weapon,left,active){
  begin(241,Math.floor(i/27))
  p.lv=30;p.eq={0:make(bases[weapon])}
  if(left!=null)p.eq[3]=make(bases.find(b=>b.t===left))
  if(rank)p.learn[i]=rank
  if(active!=null){p.learn[active]=1;setLoadout([active])}
  rest()
  start(['e0'],'phòng',30)
  const f=p.fight,x=f.es[0],s=calc()
  x.hp=x.max=10000;x.tell=null;x.warn=false
  p.hp=Math.floor(s.hp*.6);p.mp=Math.floor(s.mp*.4)
  Math.random=()=>0
  turn(active!=null?'skill':i===120?'guard':'hit',active)
  assert.equal(f.turn,1)
  if(rank)assert.equal(p.mastery[i],10,skills[i].name)
  return {hp:p.hp,mp:p.mp,max:s.mp}
 }
 for(const args of [[3,0,1],[56,5,18,54],[85,0,10],[120,7],[131,6,null,128]]){
  const [i,...gear]=args
  const without=passiveTurn(i,0,...gear),withSkill=passiveTurn(i,5,...gear)
  const stat=i===56?'hp':'mp'
  assert.equal(withSkill[stat]-without[stat],i===120?
   Math.ceil(without.max*(BB.manaGuard+.05))-Math.ceil(without.max*BB.manaGuard):5,skills[i].name)
 }
 for(const i of [10,23]){
  begin(21);p.lv=30;learn(i);rest()
  start(['e0'],'phòng',30)
  const f=p.fight,s=calc()
  f.es[0].fx['choáng']=1
  p.hp=20
  if(i===10)f.fx['độc']=3
  turn('skill',i)
  assert.equal(p.hp,20+s.regen+Math.ceil(s.hp*skills[i].heal[0]/100))
  assert(!f.fx['độc'])
  assert.equal(i===10?f.fx['hào quang']:f.guardWard,i===10?3:2)
 }
 for(let i=0;i<skills.length;i++){
  const k=skills[i]
  begin(79+i,k.secret==null?Math.floor(i/27):0)
  p.lv=60
  if(k.retired||k.gear!=null){
   const legacy=snapshot()
   delete legacy.p.loadout;legacy.p.learn[i]=20;legacy.p.hot=i
   const v=decodeSave(JSON.stringify(legacy)).p
   assert.equal(v.kp,21);assert.equal(v.hot,null);assert(!v.learn[i])
  }
  if(k.retired){assert(!allowedSkill(i));continue}
  assert(!k.res&&!k.pre&&!k.syn)
  if(k.secret!=null){p.nt.record.pending=k.secret;chooseHidden(false,true)}
  else{
   assert(!/NaN|undefined|\{\w+\}/.test(JSON.stringify(skillLines(k,20))),k.id)
   assert.notDeepEqual(skillNow(k,1),skillNow(k,20),k.id)
  }
  if(k.dual){p.gold=fights(2);buyOffhand(1);assert.equal(p.gold,0,k.id)}
  p.learn[i]=k.cap||20;setLoadout([i]);rest()
  assert.doesNotMatch(JSON.stringify(skillInfo(k,calc())),/undefined|NaN|\{\w+\}/,k.id)
  start(['e3','e5','e6'],'săn',60)
  const f=p.fight,s=calc()
  if(k.effect==='offering')arc(f,p).souls=1
  if(!k.passive)assert(manaCost(k,f,s)>0&&p.mp>=manaCost(k,f,s))
  turn(k.passive?'hit':'skill',i)
  assert.equal(f.turn,1,k.id)
  if(!k.passive)assert.equal(f.cd[i]||0,skillCooldown(k,s),k.id)
  assert(Number.isFinite(p.hp)&&Number.isFinite(p.mp)&&p.mp>=0,k.id)
  assert(!p.fight||p.fight.es.every(x=>Number.isFinite(x.hp)),k.id)
 }
 for(let i=0;i<500;i++){
  begin(732*i+98,i%5,i%5-1)
  p.lv=1+i%60;rest()
  for(let j=0;j<5;j++)give(loot(p.lv,50))
  close()
  assert.equal(roundTrip().gold,p.gold)
  start([i%2?'b'+i%bosses.length:'e'+i%monsters.length],'săn',p.lv)
  for(let j=0;j<20&&p.fight;j++){
   turn(['hit','guard','pot','seal','evade','react'][roll(6)],roll(4))
   assert(Number.isFinite(p.hp)&&Number.isFinite(p.mp))
   if(p.fight)assert(p.fight.es[p.fight.target].hp>0)
  }
 }
 console.log('OK: checkpoints, migration, quests, loot, allies, forecasts,',skills.length,'IDs,',skills.filter(k=>!k.retired).length,'skills, 500 seeded runs')
})
if(process.argv.includes('--loot'))run(n=>{
 for(const boss of [false,true]){
  const stats={boss,battles:0,items:0,gear:0,rare:0,set:0,unique:0,emptySockets:0}
  for(let seed=0;seed<n;seed++){
   begin(817+seed,seed%5)
   p.kills=10
   for(let j=0;j<100;j++){
    p.bag=[];p.box=[];p.lv=1+j%60
    start([boss?'b'+j%28:'e'+j%80],'cày',p.lv)
    victory()
    const drops=[...p.bag,...p.box],gear=drops.filter(isGear)
    stats.battles++;stats.items+=drops.length;stats.gear+=gear.length
    for(const x of gear){
     if(x.r===2)stats.rare++
     if(x.set)stats.set++
     if(x.unique)stats.unique++
     if(x.sockets.includes(null))stats.emptySockets++
    }
   }
  }
  console.log(JSON.stringify(stats))
 }
},+process.env.N||20)
if(process.argv.includes('--rates'))run((n)=>{
 for(let c=0;c<5;c++){
  const rates=[]
  for(const buddy of [-1,0,1,2,3]){
   let wins=[0,0]
   for(let i=0;i<n;i++)for(let k=0;k<2;k++){
    begin(9127+17783*i,c,buddy)
    if(k)learn(27*c)
    quest(0);travel(1);field(false)
    wins[k]+=+duel(k)
   }
   rates.push(json?wins:wins.map(x=>Math.round(100*x/n)).join('/'))
  }
  if(json)console.log(JSON.stringify({c,name:classes[c].name,n,rates}))
  else console.log(classes[c].name,rates)
 }
},+process.env.N||100)
if(process.argv.includes('--campaign'))run((n,limit,buddy,branches)=>{
 const clear=()=>{p.queue=[];p.scene=null;loss=''}
 function prepare(branch){
  clear()
  if(!inTown())portal()
  const main=[0,3,3,0,1][p.c]
  while(p.ap){p.stats[p.ap%5===0?2:main]++;p.ap--}
  const first=27*p.c+branch*9
  if(!p.learn[first])learn(first)
  const primary=first+Number(!!skills[first].passive)
  for(let j=first+1;j<=primary+1;j++)if(!p.learn[j])learn(j)
  for(const i of [primary,primary+1,first])if(canLearn(i))learn(i)
  for(let i=p.bag.length-1;i>=0;i--){
   const x=p.bag[i]
   if(!isGear(x))continue
   if(!x.known&&p.scroll){p.scroll--;x.known=true}
   const b=baseOf(x)
   if(!p.eq[b.slot]&&b.slot!==3)equip(i)
  }
  const eq=Object.values(p.eq),repair=eq.reduce((s,x)=>s+40-x.dur,0)
  if(repair<=p.gold)pay(repair,()=>eq.forEach(x=>x.dur=40))
  for(const i of [0,2,3])while(p.belt[i]<3&&p.gold>=8)pay(8,()=>p.belt[i]++)
  if(p.gold>=150&&p.eq[0].power<30)pay(120,()=>p.eq[0].power++)
  if(companion())treat()
  rest()
 }
 for(const [c,b] of branches){
  const tally={}
  let finished=0,clean=0
  const stops=[]
  routes:for(let r=0;r<n;r++){
   begin(117+8721*r,c,buddy)
   let losses=0
   assert(save())
   for(let i=0;i<=limit;i++){
    const q=quests[i],final=i===24
    prepare(b)
    if(!final){
     travel(q.a*5);quest(i)
     assert.equal(p.quests[i],1)
     if(i===2&&c===0&&b!==1)buyOffhand(b===0?1:10)
     travel(q.m)
     assert.equal(p.map,q.m)
    }
    for(const core of [false,true]){
     if(core){
      if(!coreHere())break
      prepare(b);travel(q.m)
     }
     if(towerByMap[p.map])towerState().keys[towerByMap[p.map].i]=TW.guards
     if(!core&&!final&&q.task==='trùm'&&foes[maps[p.map].boss].role==='truyện')field(true)
     clear();assert(save())
     for(let attempt=0;;attempt++){
      if(attempt===10){stops.push({r,i,core});continue routes}
      if(final)realGate()
      else if(core)breakCore()
      else if(q.task==='tìm')explore(false)
      else field(q.task==='trùm')
      clear()
      if(!p.fight){assert.equal(q.task,'tìm');break}
      const x=p.fight.es[0],label=core?'core':foes[x.id].boss?x.id:'mob'
      const stats=tally[label]??=[0,0,0,0,0]
      const before=JSON.stringify(p),saved=capture()
      const seed=8221*r+911*i+31*attempt+Number(core)
      Math.random=seeded(seed)
      const won=duel(true,b)
      if(!won)losses++
      assert(!p.fight)
      stats[0]+=+won;stats[1]++
      if(attempt===0){
       stats[4]+=+won
       const after=p,previousLoss=loss,copy=capture()
       p=JSON.parse(before);loss='';restore(saved);Math.random=seeded(seed)
       stats[2]+=+duel(false,b);stats[3]++
       restore(copy);p=after;loss=previousLoss;Math.random=seeded(seed+17)
      }
      clear()
      if(won)break
     }
    }
    if(final){assert(p.nt.closed);assert.equal(p.nt.cores.length,9);break}
    assert.equal(p.quests[i],2)
    portal();quest(i);clear()
   }
   finished++
   if(!losses)clean++
  }
  if(json)console.log(JSON.stringify({c,b,buddy,finished,clean,n,tally,stops}))
  else console.log(c,b,finished+'/'+n,Object.entries(tally).map(([id,[w,t,z,a,first]])=>id+':'+Math.round(first/a*100)+'/'+Math.round(z/a*100)).join(' '))
 }
},+process.env.N||20,+(process.env.LIMIT||24),+(process.env.ALLY??-1),JSON.parse(process.env.CLASSES||'null')??Array.from({length:15},(_,i)=>[Math.floor(i/3),i%3]))

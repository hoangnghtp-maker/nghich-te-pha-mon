require('./load')
const respond=require('./respond')
Math.random=seeded(3877)
const storage=new Map()
global.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}
const veterans=[]
let readCount=0
const readIds=new Set()
function readPending(){
 while(p.queue.length){
  const id=p.queue[0],r=startReading(p,id)
  assert.equal(r.id,id)
  let actions=0
  while(nextBeat(p)!=='trang')assert(++actions<=2*speechRules.maxLines)
  assert.equal(r.at,dialogueById[id].lines.length-1)
  endReading(p)
  readCount++
  readIds.add(id)
 }
}
function check(){
readPending()
let raw=JSON.stringify(p,(k,v)=>{if(typeof v==='number')assert(Number.isFinite(v),k);return v})
let back=decodeSave(JSON.stringify({version:1,p,stash})).p;assert.deepEqual(back,p);p=back
}
function fight(){
readPending()
let limit=120
while(p.fight){
let f=p.fight
assert(--limit>0,JSON.stringify([p.c,p.lv,p.map,p.hp,p.mp,f,p.log.slice(0,4)]))
if(f.es.some(e=>e.warn))turn('guard')
else if(f.es[f.target].shield&&respond(f))continue
else if(p.hp<calc().hp*(f.kind==='q41'?.69:.45)&&p.belt[0])turn('pot',0)
else if(f.kind==='q41'&&!f.flask&&p.belt[3])turn('pot',3)
else if(respond(f))continue
else if(!f.cd[p.hot]&&p.mp>=skills[p.hot].cost)turn('skill',p.hot)
else turn()
if(f.turn===1)check()
}
readPending()
assert(!p.dead&&!loss,JSON.stringify([p.diff,p.map,p.lv,p.log.slice(0,6)]))
}
for(let c=0;c<5;c++){
create(c,'An',[0,4,6]);p.scene=null
learn(c*27);p.merc={hp:50,eq:{}};p.gold-=100
for(let diff=0;diff<3;diff++){
if(diff)restart(diff)
for(let q of quests.slice(0,24)){
p.scene=null
assert.equal(p.map,q.a*5)
quest(q.i);readPending();assert.equal(p.quests[q.i],1)
while(p.ap){p.stats[p.ap%2?2:[0,3,3,0,1][c]]++;p.ap--}
while(p.kp&&p.learn[c*27]<20)learn(c*27)
for(let j=p.bag.length-1;j>=0;j--){let x=p.bag[j];if(!isGear(x))continue;let b=baseOf(x),old=p.eq[b.slot];if(!x.known&&p.scroll){p.scroll--;x.known=true}if(!old||b.tier+x.r>baseOf(old).tier+old.r)equip(j)}
if(p.merc.hp<=0)pay(60,()=>p.merc.hp=mercMax())
while(p.belt[0]<12&&p.gold>=8)pay(8,()=>p.belt[0]++)
for(let x of Object.values(p.eq))if(x.dur<15)pay(40-x.dur,()=>x.dur=40)
if(p.diff>0&&!companion())recruit(0)
rest()
assert(canGo(q.m));travel(q.m)
if(q.task==='tìm')explore(false);else {field(q.task==='trùm')
if(p.at==='trước'){assert(atBell());field(true)}}
fight()
if(coreHere()){breakCore();fight()}
assert.equal(p.quests[q.i],2)
if(q.i===23)assert(!p.finale)
portal();quest(q.i);readPending();assert.equal(p.quests[q.i],3)
if(q.i===23){
 const forgeAtTown=reserve=>{
  for(const item of Object.values(p.eq))while(p.gold>=reserve&&item.power<30)pay(120,()=>item.power++)
 }
 if(p.diff===2){
  for(let t=0;p.lv<58&&t<20;t++){
   forgeAtTown(950)
   while(p.belt[0]<15&&p.gold>=8)pay(8,()=>p.belt[0]++)
   if(!p.merc.hp)pay(60,()=>p.merc.hp=mercMax())
   rest();runBoss(runners[0]);assert(p.fight);fight()
   while(p.ap){p.stats[2]++;p.ap--}
   for(const item of Object.values(p.eq))if(item.dur<20)pay(40-item.dur,()=>item.dur=40)
  }
  forgeAtTown(750)
  if(!p.merc.hp)pay(60,()=>p.merc.hp=mercMax())
 }
 if(!companion()&&!p.nt.lost)recruit(0)
 rest()
 while(p.belt[0]<15&&p.gold>=8)pay(8,()=>p.belt[0]++)
 while(p.belt[3]<8&&p.gold>=8)pay(8,()=>p.belt[3]++)
 realGate();assert(p.fight?.kind==='q41');fight();assert(p.finale);delete p.finale
}
if(q.i===5&&!diff){
for(let i=0;i<5;i++){rest();tower();fight()}
assert.equal(p.floor,5);assert(p.bag.length>2&&p.lv>=3&&p.lv<16)
console.log(classes[c].name,'Hồi I',p.lv,p.xp,p.bag.length)
}
if(q.i%6===5&&q.i<23)travel(p.map+5)
check()
}
assert(p.ending);p.scene=null
}
assert(p.plus);veterans.push(snapshot().p)
console.log('Địa Ngục',p.lv)
}
// Continue with the last hero and the same drop stream.
for(let d of dungeons){
assert(p.keys.includes(d.i))
travel(quests[d.key].m);p.den=d.i;p.room=0
rest();room();fight();assert.equal(p.room,1)
room(0);room((d.answer+1)%3);assert.equal(p.room,2)
room(d.answer);room();rest();room();fight()
assert.equal(p.den,null)
assert([...p.bag,...p.box].some(x=>x.unique===d.reward))
}
console.log('Đã mở và vượt cả sáu hầm')
travel(0)
while(p.floor<100){
let last=p.floor
while(p.ap){p.stats[p.ap%2?2:1]++;p.ap--}
while(p.belt[0]<8&&p.gold>=8)pay(8,()=>p.belt[0]++)
if(!p.merc.hp)pay(60,()=>p.merc.hp=mercMax())
for(let x of Object.values(p.eq))if(x.dur<20)pay(40-x.dur,()=>x.dur=40)
rest();tower();fight();assert.equal(p.floor,last+1)
}
assert.equal(p.best,100)
console.log('Đã vượt 100 tầng, cấp',p.lv)
restart(0,true);assert.equal(p.cycle,1);assert.equal(p.quests[0],0)
assert(readIds.size>=10)
console.log('Đã đọc',readCount,'lượt trang với',readIds.size,'trang khác nhau.')
for(const [c,v] of veterans.entries()){
 resume(c%3,v);travel(0)
 assert(p.won&&atBell())
 stash=[{id:'r4'}]
 assert(save());let good=snapshot()
 travel(1);field(false);assert(!save());fight()
 p.gold+=10000;p.seconds+=180;p.quests[33]=2;p.bag.push({id:'r19'});stash.pop()
 assert(!save())
 field(false);p.hp=-1;die()
 assert(loss.includes('2 trận, 3 phút.'))
 assert.deepEqual(snapshot(),good)
 assert.deepEqual(read(slot),p)
 resume(slot,read(slot));assert(atBell())
 for(let i=0;i<3;i++){
  rest()
  while(p.belt[0]<20&&p.gold>=8)pay(8,()=>p.belt[0]++)
  for(let x of Object.values(p.eq))pay(40-x.dur,()=>x.dur=40)
  p.bag.push(mapToken(i+1,128+c*100+i))
  openRealm(p.bag.length-1)
  assert(save())
  const gate=snapshot()
  realmFight();die();assert.deepEqual(snapshot(),gate);loss=''
  for(let wave=0;wave<4;wave++){
   realmFight();assert(!save());fight()
   if(wave<3)assert(!atBell())
  }
  assert(!p.realm);assert.equal(p.runs,i+1)
 }
 assert(shelves.every(([,xs])=>xs.length))
 for(let r of runes)catalogItem({id:r.id})
 assert(complete(3));assert(save());resume(slot,read(slot));assert(complete(3))
 console.log(classes[c].name,'• ba giới, chuông, thư viện đạt')
}
create(1,'Sinh tử',[0,4,5],true);readPending();assert(save());die();assert(p.dead&&!read(slot))

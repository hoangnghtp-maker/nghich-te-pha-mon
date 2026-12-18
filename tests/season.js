require('./load')
Math.random=seeded(5528)
const db=new Map()
global.localStorage={getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)}
function fresh(i=0){
 resume(i,null);create(0,'Lữ khách',[0,4,5])
 assert(!save())
 while(p.queue.length)endReading(p)
 assert(save())
}
fresh()
const first=read(0)
p.scene=5;assert(!save());p.scene=null
global.panel='Đối thoại';assert(!save());global.panel=''
travel(1);assert(save());explore(true);p.scene=null;assert(!save())
assert.deepEqual(read(0).bag,first.bag)
walk();assert(save());const saved=snapshot()
p.bag.push({id:'hoi_chuong'});recall();assert.deepEqual(snapshot(),saved)
stash.push(p.bag.pop());die();assert.deepEqual(snapshot(),saved);loss=''
stash.push(p.bag.pop());assert(save());fresh(1)
assert(stash.length===1);give(stash.pop());assert(save())
resume(0,read(0));assert(!stash.length)
let a=vault()
assert(commit(1,a.slots[1],a.stash,a.rev))
assert(!commit(0,null,[],a.rev));assert(read(0))
let old=JSON.parse(JSON.stringify(first))
delete old.at;delete old.book;delete old.battles
old.corpses=[{map:0,items:[{id:'g8'}]}]
old.map=1
let migrated=migrate(decodeSave(JSON.stringify({p:old,stash:[],version:1})).p)
assert(migrated.box.some(x=>x.id==='g8'));assert.equal(migrated.at,'cũ')
assert(!migrated.corpses)
fresh()
p.quests.fill(3,0,5);p.quests[5]=1;travel(4)
field(true);assert(!p.fight&&p.at==='trước'&&save())
field(true);assert(!save());victory();p.queue=[];field(true);assert(!p.fight)
travel(0)
p.bag=[make(bases[0])]
const x=p.bag[0]
function apply(i,k){
 p.bag.push({id:jewels[i].id})
 const before=JSON.stringify(p.bag)
 formula([0,1],false,k);assert.equal(JSON.stringify(p.bag),before)
 formula([0,1],true,k);assert.equal(p.bag.length,1)
}
apply(2);assert.equal(x.r,1);apply(3);assert.equal(x.r,2)
const k=x.mods.findIndex(Boolean),value=x.mods[k]
apply(5,k);assert.equal(x.lock,k)
for(let i of [0,1]){
 const before=x.mods.slice();apply(i)
 assert.notDeepEqual(x.mods,before);assert.equal(x.mods[k],value)
}
apply(4);assert.deepEqual(x.sockets,[null]);apply(6);assert.equal(x.quality,1)
x.known=false;x.dur=0;apply(7);assert(x.known&&x.dur===40)
p.bag.push(mapToken());socket(0,1);assert.equal(x.sockets[0],null)
assert.throws(()=>decodeSave(JSON.stringify({...snapshot(),stash:[{id:'ban_do',tier:17,seed:21}]})))
p.won=true
runBoss(runners.at(-1));assert(!p.fight)
p.diff=2
for(let b of runners){
 runBoss(b);assert(p.fight&&p.fight.kind==='cày')
 victory()
 assert(atBell())
}
p.bag=seals.map(x=>({id:x.id}));const ids=[0,1,2,3,4]
formula(ids,false);assert(!p.fight);formula(ids,true)
assert.equal(p.fight.es[0].id,'b27');assert(!p.bag.length)
victory();assert(p.crown)
assert(decodeSave(JSON.stringify(snapshot())).p.crown)
for(const [,xs] of shelves)for(const x of xs)addOnce(p.book,x.id)
assert(shelves.every((_,i)=>complete(i)))
assert.equal(capacity(),80)
console.log('Đạt kiểm tra kho chung, bản cũ, trùm Hồi, 8 ngọc, 10 cuộc săn, nghi lễ và 6 nhóm sưu tầm.')

p.unlock=2
let startGold=p.gold
restart(1);assert.equal(p.gold,startGold+230)
restart(1);assert.equal(p.gold,startGold+230)
p.plus=true;restart(0,true);restart(0,true)
assert.equal(p.gold,startGold+460)

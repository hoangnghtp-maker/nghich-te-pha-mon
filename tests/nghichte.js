require('./load')
const vm=require('node:vm'),crypto=require('node:crypto')
const db=new Map()
global.localStorage={getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)}
Math.random=seeded(47313)
function drain(){while(p.queue.length)endReading(p);p.scene=null}
// Trang sự kiện Nghịch Tế được coi như đã đọc ngay, để test hệ thống không bị trang thoại chặn Điểm lưu. Mạch phát trang kiểm ở tests/story-flow.js.
{const fire=ntEvent;ntEvent=id=>{fire(id);if(p.queue.includes(id)){p.queue=p.queue.filter(x=>x!==id);addOnce(p.seen,id)}}}
function fresh(hc=false){
 resume(0,null);create(0,'An',[0,4,6],hc);drain();assert(save())
}
const root='archive/truoc-nghich-te/'
for(const line of fs.readFileSync(root+'SHA256SUMS','utf8').trim().split('\n')){
 const [hash,path]=line.split('  ')
 assert.equal(crypto.createHash('sha256').update(fs.readFileSync(root+path)).digest('hex'),hash)
}
assert.equal(fs.readFileSync('data/quests.js','utf8'),fs.readFileSync(root+'data/quests.js','utf8'))
// Chữ thoại nay lấy từ file DOT đã duyệt; so từng ô ở tests/text-source.js.
require('./text-source')()
// Tạo bản lưu bằng chính mã Playcheck đã lưu trữ.
const old=vm.createContext({localStorage})
for(const [,path] of fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g)){
 if(!path.startsWith('ui/')&&fs.existsSync(root+path))vm.runInContext(fs.readFileSync(root+path,'utf8'),old)
}
vm.runInContext("resume(1,null);create(2,'An',[0,4,6]);while(p.queue.length)endReading(p);p.quests.fill(3,0,24);p.won=true;p.gold=5123;stash=[p.bag.pop()];if(!save())throw Error()",old)
assert.equal(key('chuong'),'vongtrieu.1.chuong')
const original=read(1),back=decodeSave(JSON.stringify({version:1,p:original,stash:read('kho')}))
resume(1,back.p,back.stash)
for(const [k,v] of Object.entries(original))assert.deepEqual(k==='quests'?p.quests.slice(0,40):p[k],v,k)
assert.deepEqual(stash,read('kho'));assert.equal(p.quests[41],1);assert.equal(p.nt.cores.length,9)
assert(save());assert.deepEqual(read(1),p)
console.log('Save Playcheck và kho khớp')
fresh()
bloodTick(60);assert.equal(blood(),1)
bloodTick(0,'q2');bloodTick(0,'q2');assert.equal(blood(),6)
die();assert.equal(blood(),6);resume(0,read(0));assert.equal(blood(),6)
bloodTick(60);assert.equal(blood(),7)
p.won=true;p.bag.push(mapToken());openRealm(p.bag.length-1);bloodTick(60);leaveRealm()
tower();bloodTick(60);assert.equal(blood(),7);victory();drain()
for(const [i,q] of coreQuests.entries()){
 const m=quests[q].m
 p.way.push(m);travel(m);drain();p.quests[q]=1
 field(true);if(!p.fight)field(true)
 assert.equal(p.fight.es[0].id,'b'+[0,1,2,3,4,5,8,10,11][i])
 victory();drain()
 assert.equal(p.quests[q],1);assert(coreHere())
 breakCore();assert.equal(p.fight.es.length,1);victory()
 assert.equal(p.quests[q],2);assert(!coreHere());breakCore();assert(!p.fight)
 assert.equal(bloodRate(),100-8*(i+1))
 const before=blood();bloodTick(60)
 assert(Math.abs(blood()-before-bloodRate()/100)<1e-6)
}
assert.equal(bloodRate(15),20)
assert(!p.ending&&!p.finale)
p.way.push(15);travel(15);drain();p.quests[22]=3;quest(23)
assert(p.queue.includes('noi_hoi4_ket')&&!p.queue.includes('ket_giai_phong'));drain()
p.floor=99;tower();const copy=p.fight.es[0];assert.equal(copy.id,'b27');victory();drain();assert(!p.ending)
realGate();const gate=p.fight.es[0];assert(gate.max>copy.max&&gate.atk>copy.atk)
victory();assert(p.finale&&p.ending&&p.nt.closed&&p.queue.includes('ket_giai_phong'))
const final=blood();bloodTick(600);assert.equal(blood(),final)
console.log('9 lõi, q41, bản sao, tốc độ và chốt Huyết Tế đạt')
fresh();recruit(0);const a=companion()
recruit(1);assert.equal(companion(),a);assert.equal(a.c,4)
for(let t of [6,8,9,10,11,12,13,14]){
 p.bag.push(make(bases[t]));swapAlly(p.bag.length-1)
}
assert.equal(Object.keys(a.eq).length,8)
let wounded=false
for(let j=0;j<40&&!wounded;j++){
 drain();dispatch();assert(a.trip>=3&&a.trip<=6&&!activePartner())
 const n=a.trip,prev=p.gold,found=p.found
 for(let k=0;k<n;k++){start(['e0'],'săn',1);const gold=p.gold;victory();assert.equal(a.trip,n-k-1);if(k===n-1)assert(p.gold>gold+19||p.found>found+n)}
 wounded=a.wound
}
assert(wounded);drain();const hp=maxAlly(a);treat();assert(maxAlly(a)>hp)
a.hp=1;const pots=p.belt[0];alliedTurn({hp:500},{turn:1});assert(a.hp>1&&p.belt[0]===pots-1)
travel(1);hurtAlly(a,99999);assert(!activePartner());travel(0);collectMark();assert(!a.mark)
travel(1);collectMark();travel(0);drain();treat();assert(a.dead)
for(let i=0;i<300&&p.nt.materials<3;i++){
 start([freeBosses[i%5]],'trùm');victory();drain()
}
assert.equal(p.nt.materials,3);drain();treat();assert(!a.dead&&a.hp===maxAlly(a)&&!p.nt.materials)
assert.deepEqual(decodeSave(JSON.stringify(snapshot())).p,p)
fresh(true);recruit(1);assert(save());hurtAlly(companion(),1e5);resume(0,read(0));recruit(2);assert(!companion()&&p.nt.lost)
console.log('Đồng hành, 8 ô, điều đi, chữa trị, sinh tử đạt')
let wins=0
for(let i=0;i<2000;i++){
 const r=recordNT(),h=i%4,id=trialID(r,h)
 if(drawHidden(r,h,id))wins++
 else assert.notEqual(trialID(r,h),id)
 assert(!drawHidden(r,h,id));assert.equal(r.done.length,1)
}
assert(wins>440&&wins<560)
for(const npc of [false,true])for(const replace of [false,true]){
 fresh();recruit(0);learn(0)
 const r=npc?companion().record:p.nt.record
 trial(2,npc);assert(!p.fight)
 for(let i=0;i<3;i++){start(['b'+i],'cày',15);victory()}
 assert(hiddenReady(r,2))
 const ids=[]
 while(r.pending==null){
  assert(ids.length<100)
  trial(2,npc);ids.push(p.fight.trial.id)
  victory()
 }
 assert.equal(ids.length,new Set(ids).size)
 const before=p.lv,gear=JSON.stringify(p.eq)
 chooseHidden(npc,replace);assert.equal(r.branch.replace,replace)
 assert.equal(p.lv,before);assert.equal(JSON.stringify(p.eq),gear)
 if(!npc){assert.equal(allowedSkill(0),!replace);assert(allowedSkill(secretStart+12))}
 trial(2,npc);assert(!p.fight)
}
console.log('Roll',wins,'/2000, MERGE, đổi hẳn, nhánh độc lập đạt')
// Hồi quy điểm số khi nhập lại JSON cũ, kể cả sau một lượt thử ẩn.
fresh()
const saved=JSON.stringify(snapshot())
bloodTick(600);bloodTick(0,'q2')
const imported=decodeSave(saved)
assert.equal(imported.p.nt.blood,15*60*100)
resume(0,imported.p);bloodTick(0,'q2');assert.equal(blood(),15)
const expected=enemy('e0',20)
for(const [v,factor] of [[0,1],[300,1.15],[600,1.30],[1200,1.60],[5000,1.60]]){
 fresh();bloodTick(v*60);start(['e0'],'săn thử',20)
 assert.equal(p.fight.es[0].max,Math.ceil(expected.max*factor))
 assert.equal(p.fight.es[0].atk,Math.ceil(expected.atk*factor))
}
fresh()
const r=p.nt.record
r.cores=[2,4,5]
assert(!hiddenReady(r,0))
start(['b6'],'trùm',12);victory();drain()
assert(hiddenReady(r,0))
p.hp=1;start(['b9'],'trùm',14);victory();drain()
assert(hiddenReady(r,1));assert(!hiddenReady(r,3))
p.floor=49;tower();victory();drain();assert(hiddenReady(r,3))
const random=Math.random
for(let i=0;i<4;i++){
 assert(save());trial(0)
 const id=p.fight.trial.id
 assert.equal(id,['q42','q46','q52','q56'][i])
 Math.random=()=>.9;victory();Math.random=random
 resume(0,read(0));assert(p.nt.record.done.includes(id))
 assert.equal(p.quests[+id.slice(1)],3)
}
// Bốn bản lưu được tạo bằng chính ZIP 8a800812, mỗi bản ghim chiêu thứ 5 cũ.
const prior=fs.readFileSync('tests/fixtures/nt-8a800812.jsonl','utf8').trim().split('\n')
assert.equal(prior.length,4)
for(const raw of prior){
 const prev=JSON.parse(raw).p,data=decodeSave(raw)
 resume(0,data.p,data.stash)
 assert(skills[prev.hot].passive&&p.learn[p.hot]&&!skills[p.hot].passive)
 assert.deepEqual(p.learn,prev.learn);assert.deepEqual(p.nt,prev.nt)
 assert.deepEqual(p.eq,prev.eq);assert.equal(p.mp,prev.mp)
 assert(save());resume(0,read(0));assert.deepEqual(p.learn,prev.learn)
 start(['b27'],'tháp',60);turn('skill',p.hot);assert.equal(p.fight.turn,1)
}
function setup(h,merge=false){
 fresh();xp(1e6);learn(0);rest()
 const mp=p.mp
 p.nt.record.pending=h;chooseHidden(false,!merge)
 assert.equal(mp,p.mp)
 const list=skills.filter(k=>k.secret===h)
 assert.deepEqual(list.map(k=>k.role),secretRoles)
 assert.equal(new Set(list.map(k=>k.effect)).size,6)
 list.forEach((k,j)=>{
  assert.equal(k.id,'an_'+h+'_'+j)
  assert(k.name!==pendingText&&k.description!==pendingText&&speechLength(k.name)<=30)
  learn(k.i)
 })
 assert.notEqual(p.hot,list[4].i)
 start(['b27','b6'],'tháp',60)
 const f=p.fight,[x,y]=f.es,z=arc(f,p)
 for(const e of f.es){e.hp=e.max=1000000;e.atk=1;e.fx={bare:99,wound:99}} // bỏ kháng khống chế đầu trận, lộ hệ + cấm hồi: phép thử này đo mục tiêu của chiêu, không đo miễn hệ hay hồi máu của trùm
 return {f,x,y,z,list,cast:j=>castArc(p,f,list[j],x,calc().atk)}
}
for(let h=0;h<4;h++)for(let j=0;j<6;j++){
 const {list,f,x,y,z}=setup(h,true)
 const k=list[j],mp=p.mp
 if(h===2&&j===2)z.souls=2
 const rng=Math.random;Math.random=()=>.33
 turn('skill',k.i);Math.random=rng
 if(j===4){assert.equal(f.turn,0);assert.equal(mp,p.mp);continue}
 assert.equal(f.turn,1);assert.equal(f.cd[k.i]||0,k.cd)
 if(j===0)assert(x.hp<x.max&&y.hp===y.max)
 if(j===1)assert(x.hp<x.max&&y.hp<y.max)
 if(j===5){assert(k.cd>=10);assert(!arcReady(p,f,k))}
 if(j===0){
  // Năng lượng giờ tính theo % bể (BB.costShare) và trùm có thể rút: chỉ khẳng định chiêu có tốn.
  assert(p.mp<mp);const left=p.mp
  turn('skill',0);assert(p.mp<left+calc().mp*.2)
 }
}
{
 const {x,y,cast,f,z}=setup(0)
 x.warn=true;cast(0);assert(x.fx['choáng']&&!x.warn&&x.protectedCast)
 assert(arcBoost(p,f,x)>1&&arcBoost(p,f,y)===1)
 for(let i=0;i<10;i++)tick(x.fx)
 x.warn=true;cast(0);assert(x.warn&&!x.fx.lock)
 cast(1);assert(x.energy<100&&x.energy===y.energy)
 cast(2);assert(z.shield>0&&arcGuard(p,f,x,10)===0)
 const b=setup(0);b.cast(3);assert(b.x.fx.lock&&!b.y.fx.lock)
 b.cast(5);assert(b.y.fx.lock&&b.x.fx.lock)
 const c=setup(0);c.x.warn=true
 for(let n=0;n<32;n++){
  turn('skill',c.list[0].i)
  if(!c.x.protectedCast&&n>1)break
 }
 assert(!c.x.protectedCast,'Trùm phải tung được chiêu sau khi bị ngắt')
}
{
 const {cast,x,f,z}=setup(1)
 const full=calc().hp,normal=cast(1)
 p.hp=100;cast(0);arcLeech(p,f,100);assert(p.hp>100)
 assert(arcBoost(p,f,x)>1)
 const freshNova=setup(1);p.hp=100;assert(freshNova.cast(1)>normal)
 const b=setup(1);b.cast(2)
 assert.equal(p.hp,calc().hp-Math.ceil(calc().hp*.1))
 assert(arcGuard(p,b.f,b.x,100)<100&&b.x.hp===b.x.max-50)
 for(let i=0;i<3;i++)arcEnd(p,b.f)
 assert.equal(arcGuard(p,b.f,b.x,100),100)
 b.cast(3);assert(b.x.fx.weaken&&b.x.fx['chảy máu'])
 b.cast(5);const hp=b.x.hp
 for(let i=0;i<2;i++){assert.equal(arcGuard(p,b.f,b.x,90),0);arcEnd(p,b.f)}
 assert.equal(hp-b.x.hp,180);assert.equal(arcGuard(p,b.f,b.x,90),90)
}
{
 const {cast,x,f,z}=setup(2)
 assert.equal(cast(2),null)
 for(let i=0;i<5;i++){cast(0);tick(f.cd)}
 assert.equal(z.souls,3)
 assert(arcGuard(p,f,x,100)<100&&z.souls===2)
 p.hp=10;cast(2);assert(p.hp>10&&!z.souls)
 cast(0);assert(cast(1)>skills[secretStart+13].min&&!z.souls)
 cast(3);assert(x.fx['nguyền']&&z.time.boost)
 cast(5);arcEnd(p,f);assert(x.hp<x.max)
 for(let i=0;i<5;i++)arcEnd(p,f)
 const hp=x.hp;arcEnd(p,f);assert.equal(x.hp,hp)
}
{
 const {cast,x,f,z}=setup(3)
 cast(0);assert(z.time.glint)
 arcEnd(p,f);cast(1);assert.equal(arcGuard(p,f,x,100),100);assert(x.hp<x.max)
 cast(2);const rng=Math.random;Math.random=()=>0
 assert.equal(arcGuard(p,f,x,100),0);Math.random=rng
 assert(arcCrit(p,f)&&!arcCrit(p,f))
 cast(3);assert(x.fx.decoy)
 cast(5);const hp=x.hp
 for(let i=0;i<4;i++)assert.equal(arcGuard(p,f,x,50),0)
 assert.equal(hp-x.hp,200);arcEnd(p,f);assert(!z.time.mirror)
}
for(let h=0;h<4;h++){
 const {f,x}=setup(0);p.fight=null;recruit(0)
 const a=companion();a.record.pending=h;chooseHidden(true,true)
 f.turn=1;x.warn=true
 alliedTurn(x,f)
 assert(a.last.startsWith('an_'+h+'_'));assert(a.mp<NT.mana&&f.allyArc!==f.heroArc)
}
console.log('24 tác dụng, 6 vai trò, 4 save cũ, AI và giới hạn hiệu ứng đạt')

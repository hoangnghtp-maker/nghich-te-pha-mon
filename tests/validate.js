require('./load')
const all=Object.values(gallery).flat()
assert.equal(all.length,new Set(all.map(x=>x.id)).size)
const {rows,markdown}=require('../tools/manifest')
const manifest=JSON.parse(fs.readFileSync('ASSET_MANIFEST.json','utf8'))
const byId=new Map(manifest.map(r=>[r.id,r]))
assert.equal(manifest.length,byId.size,'ID trùng trong manifest')
for(const x of all){
 assert(/^[a-z][a-z0-9_]*$/.test(x.id),x.id)
 assert(byId.has(x.id),'Thiếu ID trong manifest: '+x.id)
}
assert.deepEqual(manifest,rows,'Manifest JSON chưa đồng bộ với dữ liệu')
assert.equal(fs.readFileSync('ASSET_MANIFEST.md','utf8'),markdown(rows),'Manifest Markdown chưa đồng bộ')
const audit=require('../tools/check-assets').check()
for(const [key,list] of Object.entries(audit))if(list.length)console.warn('Cảnh báo ảnh • '+key+' • '+list.length+' • node tools/check-assets.js')
let reachable=new Set
function foe(id){assert(foes[id],id);reachable.add(id)}
for(let m of maps){if(m.z)m.mobs.forEach(foe);if(m.boss)foe(m.boss);assert.equal(npcs.filter(n=>n.act===m.act).length,8)}
for(let k of skills){assert(k.secret!=null||k.res.length&&k.res.every(r=>skills[r.from]&&r.from!==k.i));if(k.pre!==null)assert(skills[k.pre].level<=k.level&&k.tree===skills[k.pre].tree)}
for(let t of traits)if(t.parent)assert(traits[t.parent].req<t.req)
for(let u of uniques)assert(artIndex[u.base])
for(let s of sets){assert(s.parts.length>=3&&s.parts.length<=5);s.parts.forEach(id=>assert(artIndex[id]))}
for(let w of words){assert(bases.some(b=>b.t===w.t));assert(w.runes.length<=3);w.runes.forEach(id=>assert(materials[id]))}
for(let r of recipes){assert(materials[r.out]);r.need.forEach(id=>assert(materials[id]));create(0,'An',[0,4,5]);p.bag=r.need.map(id=>({id}));formula([0,1,2],true);assert.equal(p.bag[0].id,r.out)}
for(let i=1;i<=100;i++){let f=floorData(i,12);f.mobs.forEach(foe);if(i%10===0)assert(foes[f.mobs[0]].boss)}
create(0,'An',[0,4,5])
for(let q of campaignQuests){
assert(npcs.some(n=>n.id===q.npc&&n.act===q.a))
assert(maps[q.m].act===q.a&&maps[q.m].z&&canGo(q.m));assert(available(q))
if(q.task==='trùm')assert(maps[q.m].boss)
travel(q.a*5);quest(q.i);travel(q.m);mark(q.task);portal();quest(q.i,0);assert.equal(p.quests[q.i],3)
}
for(let d of dungeons){assert(p.keys.includes(d.i));foe(d.boss);assert(artIndex[d.reward]);assert([0,1,2].includes(d.answer))}
assert(maps.every(m=>canGo(m.i)));assert.equal(reachable.size,monsters.length+bosses.length)
for(let L=1;L<=60;L++){
p.lv=L;let s=calc(),e=enemy('e0',L)
// Nhân vật trần, chưa cộng điểm, chỉ đánh thường. Máu quái đã tăng theo thiết kế "cấp không thay được build" nên mốc đánh thường nới từ 18 lên 40 đòn; mốc sống sót giữ nguyên.
assert(s.hp>e.atk*4&&s.atk>e.max/40)
for(let i=0;i<30;i++)assert(isGear(loot(L)))
}
for(let w of words){p.bag=[make(bases[w.t]),...w.runes.map(id=>({id}))];p.bag[0].sockets=w.runes.map(()=>null);for(let id of w.runes)socket(0,1);assert.equal(p.bag[0].word,w.id)}
console.log(all.length,'mục ảnh;',quests.length,'nhiệm vụ;',reachable.size,'kẻ địch;',recipes.length+5,'công thức')
for(let c=0;c<classes.length;c++){
create(c,'Thử',[0,4,6])
p.lv=60;p.kp=540
for(let k of skills.slice(c*27,c*27+27)){
for(let n=0;n<21;n++)learn(k.i)
assert.equal(p.learn[k.i],20)
rest();start(['b27'],'tháp',60);turn('skill',k.i)
// Nội tại không bấm được; chiêu song thủ không ra khi chưa cầm hai vũ khí.
if(k.passive||k.dual){const t0=p.fight.turn;turn('skill',k.i);assert(!p.fight.cd[k.i]&&p.fight.turn===t0,k.id);continue}
assert(p.fight.turn===1&&(skillNow(k,20).cd===0||p.fight.cd[k.i]>0),k.id)
}
}
create(1,'An',[0,4,6])
p.bag=[make(bases[4]),{id:'g1'}]
formula([0,1],true);assert.equal(p.bag[0].r,1)
p.bag[0].known=true;p.bag.push({id:'g3'},{id:'g4'})
formula([0,1,2],true);assert.equal(p.bag[0].r,2)
p.bag[0].known=true;p.bag.push({id:'g2'})
formula([0,1],true);assert.equal(p.bag[0].r,2)
p.bag[0].known=true;p.bag.push({id:'r1'})
formula([0,1],true);assert.equal(p.bag[0].sockets.length,1)
p.bag=[{id:'g1'},{id:'g2'},{id:'g3'}]
formula([0,1,2],true);assert.equal(baseOf(p.bag[0]).t,15)
console.log('Đã thử 135 kỹ năng và các phép chế tác trang bị')
assert.throws(()=>decodeSave('{}'))
assert.throws(()=>decodeSave(JSON.stringify({version:1,p:{...p,lv:61},stash})))
assert.throws(()=>decodeSave(JSON.stringify({version:1,p,stash:[{id:'i999'}]})))
assert.deepEqual(decodeSave(JSON.stringify({version:1,p,stash})).p,p)

// Build the required triggers from the world, independently of the comic catalogue.
const triggers=new Set()
function expectPage(type,key,condition={}){
 const id=type+'_'+key,page=dialogueById[id]
 assert(page,'Thiếu trang '+id)
 assert.deepEqual(page.trigger,{type,id:key},id)
 assert.deepEqual(page.conditions,condition,id)
 triggers.add(id)
}
classes.forEach((c,i)=>expectPage('nghe',c.id,{class:i}))
bible.acts.forEach((_,a)=>expectPage('hoi','a'+a))
for(const q of campaignQuests){
 expectPage('nhan',q.id);expectPage('tra',q.id)
 if(q.side&&q.i%4===0)for(let j of [0,1]){
  assert(choices[q.a][j]);expectPage('chon',q.id+'_'+j,{choice:[q.a,j]})
 }
}
for(const boss of bosses){expectPage('gap',boss.id);expectPage('ha',boss.id)}
for(const d of dungeons)expectPage('ham',d.id)
for(let i=10;i<=100;i+=10)expectPage('thap',floorData(i,1).id)
expectPage('lat',quests[17].id)
for(let d=0;d<3;d++)expectPage('ket',quests[23].id+'_'+d,{difficulty:d})
for(const k of ['truoc','bien','chuong','thuc'])expectPage('hoi0',k)
expectPage('noi','hoi4_ket')
expectPage('ket','giai_phong')
// Trang sự kiện Nghịch Tế: mỗi móc trong engine có đúng một trang.
for(const id of Object.keys(ntHooks)){
 const page=dialogueById[id]
 assert(page,'Thiếu trang '+id);assert.deepEqual(page.trigger,{type:'nt',id},id);assert.deepEqual(page.conditions,{},id)
 triggers.add(id)
}
assert.equal(triggers.size,dialogues.length)
for(const a of dialogues){
 assert(triggers.has(a.id))
 loadLines(a,0)
}
assert.equal(fs.readFileSync('STYLE_BIBLE.md','utf8'),require('../tools/manifest').style)
assert.equal(all.length,1050)
assert.equal(quests.length,52)
assert(quests.every((q,i)=>q.id==='q'+i))
assert.equal(skills.filter(k=>k.secret!=null).length,24)
assert.equal(bosses.filter(x=>x.role==='truyện').length,4)
assert.equal(runners.length,10)
for(let b of bosses){
 assert(['truyện','phụ','cày'].includes(b.role))
 if(b.role==='truyện')assert(maps.some(m=>m.boss===b.id&&m.z===4))
 if(b.role!=='cày')continue
 const d=b.drop
 assert(d.map>=1&&d.map<=16&&d.min<=2)
 for(let id of [...d.unique,d.set,...d.runes,...d.gems])assert(artIndex[id]?.type==='items')
}
for(let x of seals)assert.equal(runners.filter(b=>b.drop.seal===x.id).length,1)
assert.equal(jewels.length,8)
for(let j of jewels)assert(j.cost>0&&j.weight>0&&materials[j.id])
for(let i=1;i<=160;i++){
 const x=mapToken(i%16+1,i*723456),r=generateRealm(x)
 assert.deepEqual(r,generateRealm(x))
 assert(maps[r.map].z&&r.mult>1&&r.mult<=3&&r.laws.length>=2&&r.laws.length<=4)
 assert.equal(new Set(r.laws).size,r.laws.length)
 assert(r.laws.every(id=>rules.some(a=>a.id===id)))
 assert(r.waves.slice(0,3).flat().every(id=>maps[r.map].mobs.includes(id)))
 assert(foes[r.waves[3][0]].boss)
}
require('./dialogue')

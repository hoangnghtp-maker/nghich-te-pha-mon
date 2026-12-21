// Độ đủ của đồ: mỗi nghề ở mỗi mốc cấp có vũ khí và món tay trái dùng được, ô nào cũng có đồ rơi, bộ nào cũng đủ món và cộng được thưởng.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',store=new Map()
const ctx=vm.createContext({console,assert,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 if(file.startsWith('ui/'))break
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
vm.runInContext('('+(()=>{
 const drops=b=>!b.eventOnly
 // Vũ khí hợp nghề có ở mọi bậc; món tay trái đi được với ít nhất một vũ khí hợp nghề có ở mọi bậc, trừ Xạ Thủ (cung chỉ đi với ống tên).
 for(const [c,cl] of classes.entries())for(let tier=0;tier<12;tier++){
  const weapons=bases.filter(b=>drops(b)&&b.tier===tier&&b.slot===0&&cl.fav.includes(b.t))
  assert(weapons.length>=2,cl.name+' thiếu vũ khí bậc '+tier)
  const left=bases.filter(b=>drops(b)&&b.tier===tier&&(b.slot===3||c===0&&b.slot===0)&&weapons.some(w=>!offhandWhy(c,b,w)))
  if(c!==4)assert(left.length,cl.name+' thiếu món tay trái bậc '+tier)
 }
 // Món tay trái riêng của nghề (pháp khí, tế khí, ống tên): từ cấp 1 tới 31 không có khoảng trống nào dài quá 10 cấp, và cấp 20–30 có món mới.
 for(const [c,t] of [[1,17],[2,18],[4,19]]){
  const lv=bases.filter(b=>drops(b)&&b.t===t).map(b=>b.lv).sort((a,b)=>a-b)
  assert.deepEqual(lv.slice(0,5),[1,11,16,21,31],classes[c].name)
  for(const b of bases.filter(b=>drops(b)&&b.t===t)){
   const right=bases[b.tier*16+(c===4?6:5)]
   assert.equal(offhandWhy(c,b,right),'',b.name)
   assert(b.desc&&b.imp.length&&basesByTier[b.tier].includes(b),b.name)
   create(c,'Thử',[]);p.lv=60;p.stats=[99,99,99,99];p.eq[0]=make(right);p.eq[3]=make(b)
   assert(responseTrait(p.eq[3])?.text,b.name)
   const withIt=calc().mods;delete p.eq[3];const without=calc().mods
   assert(b.imp.every(([i,v])=>withIt[i]-without[i]===v),b.name+' không cộng dòng sẵn')
  }
 }
 assert.equal(new Set(bases.map(b=>b.id)).size,bases.length)
 assert.equal(bases[firstOffhand].name,'Đào Đăng');assert.equal(bases[firstOffhand].id,'i'+firstOffhand)
 // Ô trang bị nào cũng có đồ: 0–8 rơi từ quái; quần, áo choàng (9, 10) và nhẫn thứ hai (11, dùng chung đồ ô 6) có đồ tháp.
 for(let slot=0;slot<=8;slot++)assert(bases.some(b=>drops(b)&&b.slot===slot),'ô '+slot+' không có đồ rơi')
 for(const slot of [9,10])assert(towerBases.some(b=>b.slot===slot),'ô '+slot+' không có đồ tháp')
 // Bộ nào cũng đủ món, mỗi món một ô (riêng nhẫn được hai), và mặc đủ thì mọi mốc thưởng đều được cộng.
 for(const s of sets){
  const parts=s.parts.map(id=>baseOf({id}))
  assert(parts.every(Boolean)&&parts.length>=2,s.name)
  const marks=Object.keys(s.bonus).map(Number)
  assert(marks.length&&Math.max(...marks)<=parts.length,s.name+' có mốc thưởng cao hơn số món')
  create(s.c??0,'Thử',[]);p.lv=60;p.stats=[99,99,99,99];p.eq={}
  const used={}
  for(const b of parts){const slot=b.slot===6&&used[6]?11:b.slot;assert(!used[slot],s.name+' có hai món cùng ô '+slot);used[slot]=1;p.eq[slot]=make(b,3,s)}
  assert.equal(calc().groups[s.id],parts.length,s.name)
  assert.equal(setBonus(s,parts.length).length,marks.length,s.name)
  const full=calc();for(const k of Object.keys(p.eq))p.eq[k].set=null
  const bare=calc()
  assert(full.mods.some((v,i)=>v!==bare.mods[i])||full.atk!==bare.atk||full.hp!==bare.hp,s.name+' mặc đủ mà không được cộng gì')
 }
 // Đồ tháp của từng nghề: vũ khí hợp nghề, món tay trái cầm được cùng vũ khí đó.
 for(const s of towerSets.filter(s=>s.c!=null)){
  const [w,o]=s.parts.map(id=>baseOf({id}))
  assert(classes[s.c].fav.includes(w.t),classes[s.c].name);assert.equal(offhandWhy(s.c,o,w),'',classes[s.c].name)
 }
 // Hòm tháp: vàng bằng 2 trận, tháp gấp đôi thì 4 trận.
 assert.equal(TW.chest,2);assert.equal(TW.guards,3);assert.equal(TW.wait,10);assert.equal(TW.jackpot,1)
 console.log('OK: class weapons and left-hand items per tier, new level 11/21 class off-hands, every slot has gear,',sets.length,'sets complete with working bonuses')
})+')()',ctx)

// Kiểm 135 kỹ năng thường: đủ ba phần, không trùng khuôn, cộng hưởng có tác dụng thật, chiêu song thủ đòi hai vũ khí.
require('./load')
const bad=[],fail=s=>bad.push(s),normal=skills.filter(k=>k.secret==null)
if(normal.length!==135)fail('Số kỹ năng thường: '+normal.length)
normal.forEach((k,i)=>{if(k.id!=='k'+i||k.i!==i)fail('Sai id/thứ tự: '+k.id)})
// 1. Đủ ba phần a/b/c.
for(const k of normal){
 if(!k.a||typeof k.a!=='string')fail(k.id+' thiếu phần chính')
 if(!k.sub||!k.sub.t||!k.sub.text)fail(k.id+' thiếu hiệu ứng phụ')
 if(!Array.isArray(k.res)||!k.res.length||k.res.length>2)fail(k.id+' thiếu cộng hưởng (hoặc quá 2)')
 for(const r of k.res||[]){
  if(!skills[r.from]||r.from===k.i||!r.t||!(r.n>0)||!r.text)fail(k.id+' cộng hưởng hỏng')
  else{
   if(!r.text.includes(skills[r.from].name))fail(k.id+' cộng hưởng không ghi tên chiêu cho')
   if(!r.text.includes(String(r.n)))fail(k.id+' cộng hưởng không ghi đúng con số')
   if(Math.floor(r.from/27)!==Math.floor(k.i/27))fail(k.id+' cộng hưởng từ chiêu lớp khác (không học được)')
  }
 }
 if(!k.passive&&!k.pow&&!k.pet&&!k.buff&&!k.heal)fail(k.id+' chủ động nhưng không có phần chính')
 if(k.passive&&!k.mods&&!k.hook)fail(k.id+' nội tại nhưng không có chỉ số')
 if(k.pre!=null&&(skills[k.pre].level>k.level||Math.floor(k.pre/9)!==Math.floor(k.i/9)))fail(k.id+' điều kiện học sai')
}
// 2. Không có 2 chiêu trùng nguyên bộ (hiệu ứng phụ, kiểu cộng hưởng, con số).
const tuples=new Map()
for(const k of normal)for(const r of k.res){
 const key=[k.sub.t+(k.sub.stat??''),r.t,r.n].join(' | ')
 if(tuples.has(key))fail('Trùng bộ ('+key+'): '+tuples.get(key)+' và '+k.name)
 tuples.set(key,k.name)
}
// 3. Mô tả không giống hệt nhau: cộng hưởng, phần chính, hiệu ứng phụ.
for(const [what,list] of [['cộng hưởng',normal.flatMap(k=>k.res.map(r=>[k.name,r.text]))],['phần chính',normal.map(k=>[k.name,k.a])],['hiệu ứng phụ',normal.map(k=>[k.name,k.sub.text])]]){
 const seen=new Map()
 for(const [name,text] of list){if(seen.has(text))fail('Trùng mô tả '+what+': '+seen.get(text)+' và '+name);seen.set(text,name)}
}
// 4. Trong một nhánh: không hai chiêu cùng kiểu cộng hưởng với cùng con số; mỗi nhánh có cả chủ động lẫn nội tại và ít nhất 4 kiểu cộng hưởng.
for(let t=0;t<15;t++){
 const b=normal.slice(t*9,t*9+9),seen=new Map()
 if(!b.some(k=>k.passive)||!b.some(k=>!k.passive))fail(trees[t]+' thiếu chủ động hoặc nội tại')
 for(const k of b)for(const r of k.res){const key=r.t+' '+r.n;if(seen.has(key))fail(trees[t]+': '+seen.get(key)+' và '+k.name+' cùng cộng hưởng '+key);seen.set(key,k.name)}
 if(new Set(b.flatMap(k=>k.res.map(r=>r.t))).size<4)fail(trees[t]+' có dưới 4 kiểu cộng hưởng')
}
// 5. Không còn dấu vết công thức: cấp học, năng lượng, hồi chiêu không tăng đều theo bậc.
for(let t=0;t<15;t++){
 const b=normal.slice(t*9,t*9+9),act=b.filter(k=>!k.passive)
 if(b.every((k,j)=>k.level===[1,2,4,6,9,12,16,21,27][j]))fail(trees[t]+' còn dãy cấp học cũ')
 if(act.every((k,j)=>j===0||k.cost-act[j-1].cost===act[1].cost-act[0].cost))fail(trees[t]+' năng lượng tăng đều')
 if(b.every((k,j)=>k.cd===1+j%3))fail(trees[t]+' còn dãy hồi chiêu cũ')
}
if(normal.some(k=>'syn' in k))fail('Còn trường syn')
if(/\(p\.learn\[k\.syn\]\|\|0\)\*\.05/.test(fs.readFileSync('engine/combat.js','utf8')))fail('combat.js còn công thức cộng hưởng cũ')
// 6. Cộng hưởng có tác dụng thật: thêm điểm ở chiêu cho thì con số của chiêu nhận phải đổi đúng hướng, và mô tả trên màn hình đổi theo.
Math.random=seeded(7)
for(const k of normal){
 create(Math.floor(k.i/27),'Thử',[0,4,6]);p.scene=null;p.learn[k.i]=5
 for(const r of k.res){
  for(const o of k.res)p.learn[o.from]=0
  const a=skillNow(k,5),ta=JSON.stringify([skillLines(k,5),skillShare(k)])
  p.learn[r.from]=20
  const b=skillNow(k,5),tb=JSON.stringify([skillLines(k,5),skillShare(k)])
  const ok={dmg:b.dmg>a.dmg,cost:b.cost<a.cost,hits:b.hits>a.hits,cd:b.cd<a.cd,chance:b.chance>a.chance,eff:b.n>a.n,dur:b.dur>a.dur||b.bdur>a.bdur}[r.t]
  if(!ok)fail(k.name+': cộng hưởng '+r.t+' từ '+skills[r.from].name+' không đổi gì')
  if(ta===tb)fail(k.name+': mô tả không đổi khi có cộng hưởng '+r.t)
 }
 const t=skillLines(k,5)
 for(const s of [t.main,t.sub,...t.res])if(/\{|undefined|NaN/.test(s))fail(k.name+': mô tả còn ô chưa điền • '+s)
}
// 7. Chiêu song thủ: không dùng được khi không cầm hai vũ khí; dùng được khi cầm hai vũ khí.
const dual=normal.filter(k=>k.dual)
for(const name of ['Song Đao Vũ','Bạo Vũ Đao'])if(!dual.some(k=>k.name===name))fail(name+' phải là chiêu song thủ')
const axe=tier=>{const x=make(bases[tier*16+1],0);x.known=true;return x}
for(const k of dual){
 for(const hands of ['một vũ khí','vũ khí + khiên','hai vũ khí']){
  create(0,'Thử',[0,4,6]);p.scene=null;p.lv=60;p.stats=[200,200,200,200];p.learn[k.i]=20
  p.eq={0:axe(0)}
  if(hands==='vũ khí + khiên'){const sh=make(bases[10],0);sh.known=true;p.eq[3]=sh}
  if(hands==='hai vũ khí')p.eq[3]=axe(0)
  rest();start(['e1'],'thử',60);const f=p.fight,y=f.es[0];y.max=y.hp=1e9;p.mp=calc().mp
  turn('skill',k.i)
  const used=f.turn===1&&y.hp<1e9
  if(hands==='hai vũ khí'?!used:f.turn!==0||y.hp!==1e9||f.cd[k.i])fail(k.name+' • '+hands+': '+(used?'vẫn dùng được':'không dùng được'))
 }
}
// 8. Nội tại là nội tại thật: không bấm được, nhưng đổi chỉ số hoặc luật trận.
for(const k of normal.filter(k=>k.passive)){
 create(Math.floor(k.i/27),'Thử',[0,4,6]);p.scene=null
 const a=JSON.stringify(calc());p.learn[k.i]=10;const b=JSON.stringify(calc())
 if(a===b)fail(k.name+': nội tại không đổi gì')
 start(['e1'],'thử',1);turn('skill',k.i);if(p.fight.turn!==0)fail(k.name+': nội tại mà bấm được')
}
console.log('135 kỹ năng • '+tuples.size+' bộ (hiệu ứng phụ, kiểu, số) khác nhau • '+dual.length+' chiêu song thủ • '+normal.filter(k=>k.passive).length+' nội tại')
if(bad.length){console.log('KHÔNG ĐẠT ('+bad.length+')\n'+bad.join('\n'));process.exit(1)}
console.log('ĐẠT')

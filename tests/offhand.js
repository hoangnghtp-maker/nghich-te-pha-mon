// Kiểm ô Tay trái theo lớp: món đúng thì lắp vào, món sai thì ở nguyên trong túi và có câu báo ngắn; vũ khí hai tay khóa tay trái.
require('./load')
const bad=[],fail=s=>bad.push(s)
let checks=0
const gear=b=>{const x=make(b,0);x.known=true;return x}
const byType=t=>t>=17?bases.find(b=>b.t===t):bases[t]
// Loại món đem thử ở tay trái: [tên, số loại đồ].
const items=[['vũ khí một tay (kiếm)',0],['vũ khí một tay (rìu)',1],['khiên',10],['pháp khí',17],['vật tế',18],['ống tên',19],['vũ khí hai tay (thương)',7],['giáp',8]]
// Luật từng lớp, viết riêng: tay phải cầm gì trước, rồi món nào cầm được ở tay trái.
const rules=[
 {c:0,right:1,ok:['vũ khí một tay (kiếm)','vũ khí một tay (rìu)','khiên']},   // Cuồng Chiến: song thủ hoặc khiên
 {c:1,right:5,ok:['khiên','pháp khí']},                                      // Pháp Sư: khiên hoặc pháp khí
 {c:2,right:5,ok:['khiên','vật tế']},                                        // Tử Linh Sư: khiên hoặc vật tế
 {c:3,right:0,ok:['vũ khí một tay (kiếm)','vũ khí một tay (rìu)','khiên']},   // Hiệp Sĩ Thánh: khiên hoặc vũ khí một tay
 {c:4,right:6,ok:['ống tên']}                                                // Xạ Thủ cầm cung: chỉ ống tên
]
function hero(c,right){
 create(c,'Thử',[0,4,6]);p.scene=null;p.lv=60;p.stats=[200,200,200,200];p.eq={};p.bag=[];p.log=[]
 if(right!=null){p.bag=[gear(byType(right))];equip(0);if(!p.eq[0])fail(classes[c].name+': không cầm được vũ khí tay phải loại '+types[right])}
}
function tryLeft(c,right,name,t){
 hero(c,right)
 const x=gear(byType(t)),before=JSON.stringify(p.eq)
 p.bag=[x];p.log=[]
 // Vũ khí phải bấm "Cầm tay trái"; món vốn thuộc ô tay trái thì "Trang bị" là đủ.
 equip(0,false,byType(t).slot!==3)
 checks++
 return {x,placed:p.eq[3]===x,same:JSON.stringify(p.eq)===before,inBag:p.bag[0]===x,msg:p.log[0]?.[0]||''}
}
for(const r of rules)for(const [name,t] of items){
 const want=r.ok.includes(name),got=tryLeft(r.c,r.right,name,t),who=classes[r.c].name+' • '+name
 if(want){if(!got.placed||got.inBag)fail(who+': phải lắp được')}
 else{
  if(got.placed)fail(who+': không được lắp')
  if(!got.same||!got.inBag)fail(who+': lắp hỏng nhưng trang bị hoặc túi bị đổi')
  if(!got.msg||got.msg.length>60)fail(who+': thiếu câu báo ngắn ("'+got.msg+'")')
 }
}
// Xạ Thủ không cầm cung: ống tên không có chỗ dùng, khiên thì được.
{const a=tryLeft(4,null,'ống tên',19),b=tryLeft(4,1,'khiên',10)
 if(a.placed||!a.msg)fail('Xạ Thủ không cầm cung mà vẫn đeo được ống tên')
 if(!b.placed)fail('Xạ Thủ cầm vũ khí một tay phải cầm được khiên')}
// Vũ khí hai tay khóa tay trái: mọi lớp, mọi món (trừ ống tên đi với cung của Xạ Thủ).
for(const c of [0,1,2,3,4])for(const two of [4,6,7])for(const [name,t] of items){
 const got=tryLeft(c,two,name,t),allowed=c===4&&two===6&&t===19
 if(got.placed!==allowed)fail(classes[c].name+' cầm '+types[two]+' • '+name+': '+(got.placed?'lắp được dù tay trái bị khóa':'không lắp được'))
 if(!allowed&&(!got.same||!got.inBag||!got.msg))fail(classes[c].name+' cầm '+types[two]+' • '+name+': thiếu câu báo hoặc đổi trang bị')
}
// Đang cầm món tay trái rồi đổi tay phải sang vũ khí hai tay: món tay trái về túi, không mất.
for(const [c,right,left] of [[0,1,1],[0,1,10],[1,5,17],[2,5,18],[3,0,10]]){
 hero(c,right);const y=gear(byType(left));p.bag=[y];equip(0,false,byType(left).slot!==3)
 if(p.eq[3]!==y){fail(classes[c].name+': chuẩn bị tay trái hỏng');continue}
 const two=gear(byType(7));p.bag=[two];equip(0);checks++
 if(p.eq[0]!==two||p.eq[3]||!p.bag.includes(y))fail(classes[c].name+': đổi sang vũ khí hai tay phải trả món tay trái về túi')
}
// Xạ Thủ bỏ cung: ống tên về túi.
{hero(4,6);const q=gear(byType(19));p.bag=[q];equip(0);const sw=gear(byType(1));p.bag=[sw];equip(0);checks++
 if(p.eq[3]||!p.bag.includes(q))fail('Xạ Thủ bỏ cung mà ống tên vẫn nằm ở tay trái')}
// Song thủ: tay trái có ra đòn, và yếu hơn tay phải.
{hero(0,1);const second=gear(byType(1));p.bag=[second];equip(0,false,true)
 const s=calc();if(!s.dual)fail('Hai vũ khí mà không tính là song thủ')
 hero(0,1);const one=calc();if(one.dual)fail('Một vũ khí mà tính là song thủ')
 if(s.atk!==one.atk)fail('Vũ khí tay trái không được cộng công gốc vào đòn tay phải')
 hero(0,1);p.bag=[gear(byType(1))];equip(0,false,true)
 Math.random=seeded(11);rest();start(['e1'],'thử',60);const f=p.fight,y=f.es[0];y.max=y.hp=1e9
 let left=0,n=0,main=[],off=[]
 for(let t=0;t<400&&p.fight;t++){
  p.eq[0].dur=p.eq[3].dur=40;p.hp=calc().hp;y.hp=1e9;fxq.length=0;p.log=[];turn()
  const l=p.log.find(v=>v[0].startsWith('Tay trái ra đòn')),m=p.log.find(v=>v[0].startsWith('Đòn thường −'))
  if(m){n++;if(l){left++;off.push(+l[0].match(/−(\d+)/)[1]);main.push(+m[0].match(/−(\d+)/)[1])}}
 }
 checks++
 if(!left)fail('Song thủ: 400 lượt không có đòn tay trái nào')
 else{
  if(off.some((v,i)=>v>=main[i]))fail('Song thủ: đòn tay trái không yếu hơn đòn tay phải')
  const rate=left/n*100;if(Math.abs(rate-BB.offhand[0])>10)fail('Song thủ: tỉ lệ đòn tay trái '+rate.toFixed(0)+'% lệch khỏi '+BB.offhand[0]+'%')
 }
 console.log('Song thủ: '+left+'/'+n+' đòn thường có thêm đòn tay trái, mỗi đòn bằng '+BB.offhand[1]*100+'% đòn tay phải')}
// Lính đánh thuê: tay trái chỉ có khiên.
{hero(0,1);p.merc={hp:1,eq:{}};const q=gear(byType(17));p.bag=[q];equip(0,true);checks++
 if(p.merc.eq[3]||p.bag[0]!==q)fail('Lính cầm được pháp khí')
 const sh=gear(byType(10));p.bag=[sh];equip(0,true);if(p.merc.eq[3]!==sh)fail('Lính không cầm được khiên')}
// Save cũ: Xạ Thủ đang cầm cung + khiên thì khiên về rương riêng, không mất.
{hero(4,6);const sh=gear(byType(10));p.eq[3]=sh;p.box=[];fixOffhand(p);checks++
 if(p.eq[3]||!p.box.includes(sh))fail('Save cũ: khiên trái luật không được trả về rương')
 hero(3,0);const ok=gear(byType(10));p.eq[3]=ok;fixOffhand(p);if(p.eq[3]!==ok)fail('Save cũ: khiên hợp lệ bị tháo')}
// Base mới: đủ 3 loại, tên và mô tả để chờ người viết.
for(const t of [17,18,19]){
 const list=bases.filter(b=>b.t===t)
 if(list.length<4)fail(types[t]+': dưới 4 món nền')
 for(const b of list)if(!b.name||!b.desc||(b.name+b.desc).includes('CHO_B_VIET')||b.slot!==3)fail(b.id+': thiếu tên/mô tả hoặc còn ô chờ CHO_B_VIET')
 if(new Set(list.map(b=>JSON.stringify(b.imp))).size!==list.length)fail(types[t]+': có hai món nền trùng dòng sẵn')
}
console.log(checks+' lần thử lắp • 5 lớp × '+items.length+' loại món • 3 loại vũ khí hai tay')
if(bad.length){console.log('KHÔNG ĐẠT ('+bad.length+')\n'+bad.join('\n'));process.exit(1)}
console.log('ĐẠT')

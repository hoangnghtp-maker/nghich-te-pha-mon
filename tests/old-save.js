// Bản lưu tạo bằng mã bản Build (trước khi nạp chữ) phải nạp được ở bản Chơi: không mất gì, không trang nào tự phát lại.
require('./load')
const db=new Map();global.localStorage={getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)}
const rows=fs.readFileSync('tests/fixtures/build-2669b8c9.jsonl','utf8').trim().split('\n')
assert.equal(rows.length,3)
for(const [i,raw] of rows.entries()){
 const prev=JSON.parse(raw),data=decodeSave(raw)
 resume(i,data.p,data.stash)
 assert.equal(p.name,prev.p.name);assert.equal(p.lv,prev.p.lv)
 assert.deepEqual(p.learn,prev.p.learn);assert.deepEqual(p.quests,prev.p.quests);assert.deepEqual(p.pages,prev.p.pages)
 assert.deepEqual(p.bag.map(x=>x.id),prev.p.bag.map(x=>x.id));assert.deepEqual(p.nt.partner?.id,prev.p.nt.partner?.id)
 assert.deepEqual(p.queue,prev.p.queue)
 // Kỹ năng ẩn đã học giờ có tên thật.
 const k=skills.find(k=>k.secret!=null&&p.learn[k.i]);assert(k&&k.name!==pendingText)
 // Sự kiện đã xảy ra ở bản cũ (chưa có trang) thì lần kế tiếp mới phát trang, đúng 1 lần.
 const a=companion()
 if(a){
  assert(!p.pages.includes('chon_dong_hanh'))
  a.trip=0;p.queue=[];dispatch();assert.deepEqual(p.queue,['dong_hanh_di'])
  const said=spoken(dialogueById.gap_su_gia.lines.find(o=>o.dialogue.some(d=>d.speakerId===allyId)),p)
  assert.equal(said.length,1)   // đang được điều đi: bỏ lời đồng hành
  a.trip=0;assert.equal(spoken(dialogueById.gap_su_gia.lines.find(o=>o.dialogue.some(d=>d.speakerId===allyId)),p).at(-1).speakerId,a.id)
  while(p.queue.length)endReading(p)
 }
 assert(save());resume(i,read(i));assert.equal(p.name,prev.p.name);assert.deepEqual(p.queue,[])
}
// Bản v2: đồ trong save cũ mang tên cũ và màu nhật ký cũ phải hiện tên mới, màu mới; ID và chỉ số giữ nguyên.
{
 const srcNames=JSON.parse(fs.readFileSync('design/chu/TEN_DO_DOC_BAN_v2.json','utf8'))
 create(0,'Cũ',[4,5]);while(p.queue.length)endReading(p)
 const old=(x,name)=>{x.name=name;x.known=true;return x}
 const u=uniques[0],ub=bases[+u.base.slice(1)],S=sets[2],sb=baseOf({id:S.parts[0]}),W=words[3],wb=bases.find(b=>b.t===W.t)
 const glove=old(make(bases[229],2),'Mãnh '+srcNames.i229.cu+' Hổ')
 const word=old(make(wb),W.name+' • '+wb.name);word.word=W.id;word.r=5;word.power=W.power
 p.bag=[old(unique(u),srcNames.u0.cu+' • '+ub.name),old(make(sb,3,S),S.name+' • '+sb.name),word,glove,old(make(bases[263]),srcNames.i263.cu),old(make(bases[15],5),bases[15].name)]
 p.eq={0:old(unique(uniques[66]),srcNames.u66.cu)}   // tên cũ dạng rút gọn (không kèm đồ nền)
 p.log=oldColors.map((c,i)=>['Nhận đồ phẩm '+i,c])
 const mods=JSON.stringify(p.bag.map(x=>[x.id,x.mods,x.r,x.unique,x.set,x.word]))
 const d=decodeSave(JSON.stringify({version:1,p,stash:[old(unique(uniques[89]),srcNames.u89.cu+' • '+bases[+uniques[89].base.slice(1)].name)]}))
 const q=d.p
 assert.equal(q.bag[0].name,srcNames.u0.moi+' • '+ub.name);assert.equal(itemName(q.bag[0]),srcNames.u0.moi)
 assert.equal(q.bag[1].name,S.name+' • '+sb.name)
 assert.equal(q.bag[2].name,W.name+' • '+wb.name);assert.equal(toneOf(q.bag[2]),'word')
 assert.equal(q.bag[3].name,'Mãnh '+srcNames.i229.moi+' Hổ');assert.equal(q.bag[4].name,srcNames.i263.moi)
 assert.equal(toneOf(q.bag[5]),'craft');assert.equal(itemColor(q.bag[5]),'#ffa800')
 assert.equal(itemName(q.eq[0]),srcNames.u66.moi);assert.equal(itemColor(q.eq[0]),'#c7b377')
 assert.equal(itemName(d.stash[0]),srcNames.u89.moi)
 assert.deepEqual(q.log.map(a=>a[1]),colors)
 assert.equal(JSON.stringify(q.bag.map(x=>[x.id,x.mods,x.r,x.unique,x.set,x.word])),mods)
 const all=JSON.stringify(d);for(const [id,v] of Object.entries(srcNames))if(v.cu!==v.moi&&!Object.values(srcNames).some(o=>o.moi.includes(v.cu)))assert(!all.includes(v.cu),id+' còn tên cũ')
 console.log('Đạt: đồ trong save cũ hiện tên v2 và màu phẩm mới; ID, dòng thuộc tính giữ nguyên.')
}
console.log('Đạt: 3 bản lưu của bản Build nạp được, lưu lại và nạp lại khớp.')

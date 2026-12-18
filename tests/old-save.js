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
console.log('Đạt: 3 bản lưu của bản Build nạp được, lưu lại và nạp lại khớp.')

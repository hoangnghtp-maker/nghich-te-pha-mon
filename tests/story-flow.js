// Mạch truyện: tạo nhân vật → chọn đồng hành → 24 nhiệm vụ chính, phá 9 lõi tháp → Sứ giả → kết mùa.
// Chạy với từng đồng hành (4) và không đồng hành. Mọi trang phát đúng 1 lần, đọc hết từng ô, không kẹt, không bỏ qua.
// Lời đồng hành phải đúng biến thể của người đang đi cùng trong file chữ đã duyệt; không có đồng hành thì ô đó bị bỏ.
require('./load')
const {act}=require('./flow'),{merged}=require('./text-source')()
const storage=new Map()
global.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}
const source=id=>merged[id]?.a.lines
let played,order,allyLines,dropped,met
function readPending(ally){
 while(p.queue.length){
  const id=p.queue[0],page=dialogueById[id],r=startReading(p,id)
  assert(!page.disabled,id);assert.equal(r.id,id);assert.equal(r.at,0)
  const shown=[]
  for(let guard=0;;){
   assert(++guard<=3*speechRules.maxLines,'kẹt ở '+id)
   const said=spoken(page.lines[r.at],p)
   assert(said.length,'ô trống '+page.lines[r.at].id)
   if(!r.done)shown.push(said)
   if(nextBeat(p)==='trang')break
  }
  assert.equal(shown.length,page.lines.length,'bỏ ô ở '+id)
  // So lời hiện ra với file nguồn, kể cả biến thể đồng hành.
  const src=source(id)
  if(src)for(const [i,o] of src.entries()){
   const want=o.dialogue.flatMap(d=>d.speakerId!==allyId?[[d.speakerId,d.text]]:ally?[[ally,d.variants[ally]]]:[])
   assert.deepEqual(shown[i].map(d=>[d.speakerId,d.text]),want,o.id)
   for(const d of o.dialogue)if(d.speakerId===allyId)ally?allyLines++:dropped++
  }
  for(const said of shown)for(const d of said){assert.notEqual(d.speakerId,allyId);assert(actorNames[d.speakerId])}
  endReading(p)
  assert(!p.queue.includes(id));assert(p.seen.includes(id))
  played.set(id,(played.get(id)||0)+1);order.push(id)
 }
}
function fight(ally){
 if(p.fight&&!['q41','lõi'].includes(p.fight.kind))for(const x of p.fight.es)if(foes[x.id].boss)met.push('gap_'+x.id,'ha_'+x.id)
 readPending(ally)
 for(let limit=300;p.fight;){assert(--limit>0,'trận quá dài');act(p.fight)}
 readPending(ally)
 assert(!p.dead&&!loss,JSON.stringify([p.map,p.lv,p.log.slice(0,4)]))
}
function run(i){
 Math.random=seeded(4100+i)
 storage.clear();played=new Map();order=[];met=[];allyLines=dropped=0
 const ally=i==null?null:'n'+allies[i][0]
 create(0,'An',[0,4,6]);readPending(null);p.scene=null
 learn(0);p.merc={hp:50,eq:{}}
 if(ally){recruit(i);assert.equal(companion().id,ally);readPending(ally)}
 else assert(!companion())
 const expected=['hoi0_truoc','hoi0_thuc','hoi_a0','nghe_'+classes[0].id,...(ally?['chon_dong_hanh']:[])]
 assert.deepEqual([...order].sort(),[...expected].sort())
 for(const q of quests.slice(0,24)){
  p.scene=null
  quest(q.i);readPending(ally);assert.equal(p.quests[q.i],1)
  while(p.ap){p.stats[p.ap%2?2:0]++;p.ap--}
  while(p.kp&&p.learn[0]<20)learn(0)
  if(p.merc.hp<=0)p.merc.hp=mercMax()
  // Đồng hành luôn khoẻ và đi cùng: mạch truyện không kiểm sinh tử (tests/nghichte.js lo phần đó).
  const a=companion();if(a){a.wound=false;a.hp=maxAlly(a)}
  for(const x of Object.values(p.eq))x.dur=40
  rest();assert(canGo(q.m));travel(q.m)
  if(q.task==='tìm')explore(false)
  else{field(q.task==='trùm');if(p.at==='trước'){assert(atBell());field(true)}}
  fight(ally)
  if(coreHere()){breakCore();fight(ally)}
  assert.equal(p.quests[q.i],2)
  portal();quest(q.i);readPending(ally);assert.equal(p.quests[q.i],3)
  expected.push('nhan_'+q.id,'tra_'+q.id)
  if(q.side&&q.i%4===0)expected.push('chon_'+q.id+'_'+p.choices[q.a])
  if(q.i===17)expected.push('lat_'+q.id)
  if(q.i===23)expected.push('nhan_q41','noi_hoi4_ket')
  if(q.i%6===5&&q.i<23){travel(p.map+5);readPending(ally);expected.push('hoi_a'+p.map/5)}
 }
 assert.equal(p.nt.cores.length,coreQuests.length);assert.equal(coreQuests.length,9)
 assert(!p.finale&&p.quests[41]===1)
 if(ally)assert.equal(partnerOf(p),ally)
 rest();realGate();assert.equal(p.fight?.kind,'q41');assert.equal(p.queue[0],'gap_su_gia')
 fight(ally)
 assert(p.finale&&p.ending&&p.nt.closed&&p.quests[41]===3)
 expected.push(...met,'gap_su_gia','ha_su_gia','tra_q41','ket_giai_phong')
 assert.equal(met.length,24)
 assert.equal(p.queue.length,0);assert(!p.reading)
 // Đúng 1 lần, không thừa, không thiếu.
 for(const [id,n] of played)assert.equal(n,1,id+' phát '+n+' lần')
 assert.deepEqual([...played.keys()].sort(),[...new Set(expected)].sort())
 assert.equal(expected.length,new Set(expected).size)
 // Thứ tự các mốc truyện.
 const at=id=>order.indexOf(id)
 assert(at('nhan_q0')<at('tra_q0')&&at('tra_q23')<at('nhan_q41')&&at('nhan_q41')<at('gap_su_gia')&&at('gap_su_gia')<at('ha_su_gia')&&at('ha_su_gia')<at('tra_q41')&&at('tra_q41')<at('ket_giai_phong'))
 assert.equal(order.at(-1),'ket_giai_phong')
 // Lưu rồi nạp lại không làm trang phát lại.
 const back=decodeSave(JSON.stringify(snapshot())).p
 assert.deepEqual(back.queue,[]);assert.deepEqual(back.pages,p.pages)
 console.log((ally?actorNames[ally]:'Không đồng hành').padEnd(16),'|',String(order.length).padStart(3),'trang, mỗi trang 1 lần |',ally?allyLines+' lời đồng hành đúng biến thể':dropped+' lời đồng hành bị bỏ','| 9 lõi, Sứ giả, kết mùa')
 return order
}
const runs=[0,1,2,3,null].map(run)
// Năm lượt đi qua cùng một mạch (chỉ khác trang chọn đồng hành và nhánh lựa chọn ngẫu nhiên).
const core=o=>o.filter(id=>id!=='chon_dong_hanh'&&!/^chon_q\d+_\d$/.test(id)).sort().join()
for(const o of runs)assert.equal(core(o),core(runs[0]))
// Trang nào trong game không nằm trong mạch này thì phải thuộc nhánh khác đã biết.
const all=new Set(runs.flat()),other=dialogues.filter(a=>!a.disabled&&!all.has(a.id)).map(a=>a.id)
const known=id=>/^(nghe_|(nhan|tra)_q(2[4-9]|3\d)$|ham_|thap_|gap_b|ha_b|chon_q\d+_\d$|nhan_q4[2-9]|tra_q4[2-9]|roll_|chon_merge|chon_doi_class|dong_hanh_)/.test(id)
assert.deepEqual(other.filter(id=>!known(id)),[])
console.log('ĐẠT: 5 mạch truyện •',all.size,'trang khác nhau đã phát •',other.length,'trang thuộc nhánh khác (lớp khác, 16 nhiệm vụ phụ, hầm, tháp thử luyện, trùm tự do, thử thách ẩn, sinh tử đồng hành; kiểm ở tests/dialogue.js).')

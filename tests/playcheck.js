require('./load')
const respond=require('./respond')
run('ui/nghichte.js');run('ui/season.js')
const db=new Map()
global.localStorage={getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)}
Math.random=seeded(8172)
function readAll(){
 const ids=p.queue.slice()
 assert.equal(new Set(ids).size,ids.length)
 for(const id of ids){
  assert.equal(p.queue[0],id)
  startReading(p,id)
  let n=0
  while(nextBeat(p)!=='trang')assert(++n<=2*speechRules.maxLines)
  endReading(p)
 }
 assert.equal(p.queue.length,0)
 return ids
}
function fresh(c=0,hc=false){
 resume(0,null);create(c,'An',[0,4,6],hc);readAll()
}
function battle(){
 let n=0
 assert(p.fight)
 while(p.fight){
  if(++n>=400)assert.fail(JSON.stringify([p.hp,p.mp,p.fight,p.log.slice(0,5)]))
  let f=p.fight,k=[2,1,0].map(i=>27*p.c+i).find(i=>p.learn[i]&&!f.cd[i]&&p.mp>=skills[i].cost)
  if(f.es.some(x=>x.warn))turn('guard')
else if(respond(f)){assert(Number.isFinite(p.hp));continue}
  else if(p.hp<calc().hp*.4&&p.belt[0])turn('pot',0)
  else if(k!=null)turn('skill',k)
  else turn()
  assert(Number.isFinite(p.hp))
 }
 return n
}
fresh();learn(0);stash=[p.bag.pop()];travel(1);assert(save())
const point=snapshot()
for(let i=1;i<=5;i++){
 field(false);battle();assert(!loss)
 assert.equal(bellHud().includes('#ff8052'),i===5)
}
assert(p.gold>point.p.gold&&p.found>point.p.found&&p.kills>=5)
die();assert.deepEqual(snapshot(),point);assert.deepEqual(read(0),point.p)
resume(0,read(0));assert.deepEqual(p.queue,[])
p.seconds+=599;assert(!bellHud().includes('#ff8052'))
p.seconds++;assert(bellHud().includes('#ff8052'))
fresh(0,true);travel(1);assert(save());assert(stash.length)
const shared=structuredClone(stash)
field(false);die()
assert(p.dead&&!read(0));assert.deepEqual(read('kho'),shared)
const gameUI=fs.readFileSync('ui/main.js','utf8').split('function game(){')[1].split('function render()')[0]
const ending=require('node:vm').runInThisContext('(function(sky,H,B,line,join,modes,esc){'+gameUI+')')
let branch=[]
for(let i of [24,28,32,36])for(let ch of [0,1]){
 fresh()
 const q=quests[i],a=q.a
 p.quests.fill(3,0,a*6);p.way.push(a*5)
 travel(a*5);readAll();quest(i);assert.deepEqual(readAll(),['nhan_'+q.id])
 travel(q.m);assert.equal(p.map,q.m);explore(true);p.scene=null;portal()
 quest(i);assert.equal(p.pendingChoice,i)
 const {gold,stats:before,ap,tp,found}=structuredClone(p)
 chooseBranch(ch)
 assert(p.pendingChoice==null);assert.equal(p.choices[a],ch)
 assert.equal(p.gold,gold+q.gold+180*ch)
 assert.deepEqual(p.stats,before.map((v,k)=>v+(k===a&&!ch?4:0)))
 assert.equal(p.tp,tp+1);assert.equal(p.found,found+1)
 assert.equal(p.ap,ap+2+(p.lv-1)*5)
 assert.equal(p.quests[i],3)
 assert(gems.some(x=>x.id===p.bag.at(-1).id))
 const id='chon_'+q.id+'_'+ch
 assert.deepEqual(readAll(),['tra_'+q.id,id])
 const consequence=choices[a][p.choices[a]+2];assert(consequence)
 chooseBranch(ch);quest(i);assert(!p.queue.length&&!p.pendingChoice)
 p.scene=10
 const identity=x=>x
 const html=ending(()=>{},identity,identity,identity,(a,fn)=>a.map(fn).join(''),[],identity)
 assert(html.includes(consequence)&&!html.includes(choices[a][3-ch]))
 branch.push('| '+q.id+' | '+choices[a][ch]+' | '+id+' | '+(ch?'180 vàng':'+4 '+stats[a])+' | '+consequence+' |')
}
assert.equal(branch.length,8)
function kit(c,g){
 fresh(c);xp(1e6);assert.equal(p.lv,60)
 p.diff=p.unlock=2;p.won=true;p.quests.fill(3,0,24)
 for(let i=0;i<4;i++)while(p.stats[i]<40){p.stats[i]++;p.ap--}
 while(p.ap>0){p.stats[p.ap%2?2:[0,3,3,0,1][c]]++;p.ap--}
 for(let i=0;i<3;i++)for(let j=0;j<20;j++)learn(27*c+i)
 assert.equal(p.learn[c*27+2],20)
 p.bag=[]
 for(const t of [classes[c].fav[0],8,9,10,11,12,13,14]){
  const b=bases[(g===0?7:g===1?10:11)*16+t],x=make(b,g)
  x.known=true;p.bag=[x];equip(0);assert.equal(p.eq[b.slot],x)
 }
 p.bag=[];p.merc={hp:1,eq:{}};rest()
 return JSON.stringify(p)
}
const report=['# Nghịch Tế Phá Môn • Kiểm tra chơi thử','','Chuông Lưu tại vùng 1 khôi phục nguyên trạng sau 5 trận và sự kiện chết. Nạp lại không phát Hồi 0. Sinh tử xóa ô và giữ kho. Màu HUD đổi đúng trận 5 hoặc giây 600. Dùng die() để kích hoạt xử lý chết, kiểm tra cả chết trong chiến đấu khi đo giới.','','## Lựa chọn','','Mỗi lượt dựng sẵn các Hồi trước đã xong, nhận nhiệm vụ, mở rương và trả nhiệm vụ. Đã kiểm cả trang trả, trang nhánh, thưởng chung và chống nhận lặp. Kiểm tra màn kết hiển thị đúng hậu quả và loại trừ nhánh còn lại.','','| Mã | Chọn | Trang | Thêm | Hậu quả |','|---|---|---|---|---|',...branch,'','## Bàn Mở Giới','','Không có ngưỡng cấp riêng theo bậc. Dựng nhân vật cấp 60 Địa Ngục đã thắng mùa, có lính không đồ, 3 kỹ năng đầu cấp 20, thủ khi báo đòn, dùng ấn phá khiên và cấm hồi, uống máu dưới 40%. Mỗi lượt có 3 bình máu. Tám món hợp lệ qua equip, yếu là Thường bậc nền 7, vừa là Ma Thuật bậc 10, tốt là Hiếm bậc 11 (chỉ số nền từ 0). Thuộc tính ngẫu nhiên từng lượt.','','200 hạt giống mỗi ô. Thắng khi qua cả 4 trận. Lượt đánh trung bình tính cả lần thua. Tỉ lệ rơi tính số lần vào giới có ít nhất một món chia cho 200, tính cả đồ rơi trước khi chết và bản đồ thưởng. Cột phụ loại bản đồ thưởng chắc chắn. Cảnh báo nếu tốt <30% hoặc yếu >95%.','','| Lớp | Bậc | Đồ | Thắng | Lượt | Ngọc | Bản đồ | Bản đồ ngoài thưởng | Cờ |','|---|---|---|---:|---:|---:|---:|---:|---|']
let count=0,flags=0
const originalFound=foundItem
let drops=[]
foundItem=x=>{drops.push(x.id);return originalFound(x)}
for(let c=0;c<5;c++)for(let tier of [4,8,12,16])for(let g=0;g<3;g++){
 let win=0,n=0,j=0,m=0,bonus=0
 for(let i=0;i<200;i++){
  Math.random=seeded(100000*c+1000*tier+i+1)
  kit(c,g);drops=[];p.bag=[mapToken(tier,100000+tier*200+i)]
  openRealm(0);assert(p.realm)
  for(let w=0;w<4;w++){
   assert.equal(p.realm.step,w);realmFight();n+=battle()
   if(p.dead)break
  }
  if(!p.dead){assert(!p.realm&&p.runs===1);win++}
  const maps=drops.filter(x=>x==='ban_do').length
  if(maps)m++
  if(maps>Number(!p.dead))bonus++
  if(drops.some(x=>x.startsWith('ngoc_che_')))j++
  count++
 }
 const flag=g===0&&win>190||g===2&&win<60
 if(flag)flags++
 report.push('| '+[classes[c].name,tier,['Yếu','Vừa','Tốt'][g],win/2+'%',(n/200).toFixed(2),j/2+'%',m/2+'%',bonus/2+'%',flag?'Cảnh báo':''].join(' | ')+' |')
 if(g===2)console.log(count,flags)
}
assert.equal(count,12000)
foundItem=originalFound
Math.random=seeded(201854)
const lengths=[],visits=runners.map(()=>0)
const fixture=kit(0,2)
let defeats=0,wonRitual=0,previousCrown=false
for(let sample=0;sample<500;sample++){
 let sealsHeld=new Map(),attempts=0
 while(sealsHeld.size<5){
  const index=attempts%10
  assert(++attempts<1500)
  visits[index]++
  p=JSON.parse(fixture);runBoss(runners[index]);battle()
  if(p.dead){defeats++;continue}
  for(const x of p.bag)if(seals.some(s=>s.id===x.id))sealsHeld.set(x.id,x)
 }
 lengths.push(attempts)
 if(wonRitual<2){
  p=JSON.parse(fixture);p.crown=previousCrown
  const mf=calc().mf
  p.bag=[...sealsHeld.values()]
  formula([0,1,2,3,4],true)
  assert(!p.bag.length&&p.fight.es[0].id==='b27')
  battle()
  if(!p.dead){
   assert(p.crown&&p.log.some(([s])=>s.includes('Bậc thầy thử luyện')))
   assert.equal(calc().mf,mf+(wonRitual?0:15))
   previousCrown=p.crown;wonRitual++
  }
 }
}
assert.equal(wonRitual,2);assert(visits.every(x=>x>0))
lengths.sort((a,b)=>a-b)
const total=lengths.reduce((a,b)=>a+b,0)
assert.equal(total,visits.reduce((a,b)=>a+b,0))
report.push('','## Nghi lễ Vọng Âm','','500 đợt độc lập, xoay vòng 10 trùm theo thứ tự dữ liệu. Dùng cùng cấu hình Cuồng Chiến tốt ở mỗi trận để loại trừ hao mòn và chi phí. Chỉ giữ di vật khác mã sau trận thắng, giả định lưu sau mỗi trận. Thất bại vẫn tính vào số lượt.','','| Trung bình | Trung vị | Tối đa | Tổng trận | Thua |','|---:|---:|---:|---:|---:|','| '+[total/500,(lengths[249]+lengths[250])/2,lengths.at(-1),total,defeats].join(' | ')+' |','','Số lần gặp từng trùm theo thứ tự '+runners.map((b,i)=>b.id+' ('+visits[i]+')').join(', ')+'.','','Hai lần hạ b27 bằng công thức năm di vật. Có danh hiệu Bậc thầy thử luyện. Tìm đồ tăng 15 điểm phần trăm lần đầu và 0 lần sau.','')
console.log(report.slice(-6))
report.push('## Điểm cần xem xét','','Có '+flags+' trên 60 ô vượt ngưỡng, xem cột Cờ. Đây là kết quả của một cách phân điểm và ưu tiên chiêu, không đại diện cho mọi cách chơi. Tỉ lệ bản đồ gồm cả phần thưởng luôn ít nhất bằng tỉ lệ thắng. ')
fs.writeFileSync('design/PLAYCHECK_REGRESSION.md',report.join('\n')+'\n')

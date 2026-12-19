require('./load')
const {act}=require('./flow'),respond=require('./respond')
const storage=new Map()
global.localStorage={getItem:k=>storage.get(k)||null,setItem:(k,v)=>storage.set(k,v)}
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
  act(p.fight)
  assert(Number.isFinite(p.hp))
 }
 return n
}
function kit(c,g){
 fresh(c);xp(1e6);assert.equal(p.lv,60)
 p.diff=p.unlock=2;p.won=true;p.quests.fill(3,0,24)
 for(let i=0;i<4;i++)while(p.stats[i]<40){p.stats[i]++;p.ap--}
 while(p.ap>0){p.stats[p.ap%2?2:[0,3,3,0,1][c]]++;p.ap--}
 for(let i=0;i<3;i++)for(let j=0;j<20;j++)learn(27*c+i)
 assert.equal(p.learn[c*27+2],20)
 p.bag=[]
// Vũ khí một tay để tay trái còn cầm được khiên; Xạ Thủ cầm cung nên không có khiên.
 for(const t of [[1,5,5,0,6][c],8,9,10,11,12,13,14]){
  if(t===10&&c===4)continue
  const b=bases[(g===0?7:g===1?10:11)*16+t],x=make(b,g)
  x.known=true;p.bag=[x];equip(0);assert.equal(p.eq[b.slot],x)
 }
 p.bag=[];p.merc={hp:1,eq:{}};rest()
 return JSON.stringify(p)
}
if(!process.argv.includes("--skills-only")){
const rows=[],changes=[]
let collector=[]
const award=foundItem
foundItem=x=>{collector.push(x.id);award(x)}
for(let c=0;c<5;c++)for(const amount of [0,300,600]){
 let base
 for(const ally of [false,true]){
  let turns=0,wins=0,gems=0,mapsFound=0,down=0
  for(let i=0;i<200;i++){
   Math.random=seeded(10100+c*1000+i)
   kit(c,1)
   if(ally)recruit(0)
   p.nt.blood=amount*NT.base*NT.minute
   collector=[];p.bag=[mapToken(16,7137+i)]
   openRealm(0)
   for(let j=0;j<4&&!p.dead;j++){
    assert.equal(p.realm.step,j)
    realmFight();turns+=battle()
   }
   if(!p.dead){assert.equal(p.runs,1);wins++}
   if(companion()?.dead)down++
   if(collector.includes('ban_do'))mapsFound++
   if(collector.some(id=>id.startsWith('ngoc_che_')))gems++
   assert.equal(blood(),amount)
  }
  if(!ally)base=wins
  else changes.push((wins-base)/2)
  rows.push('| '+[classes[c].name,amount,ally?'Có':'Không',wins/2+'%',(turns/200).toFixed(2),gems/2+'%',mapsFound/2+'%',ally?down/2+'%':'—',ally?(wins-base)/2:'—'].join(' | ')+' |')
 }
}
assert.equal(rows.length,30)
fs.writeFileSync('design/PLAYCHECK_NGHICHTE.md',['# Nghịch Tế Phá Môn • Chơi thử','','6.000 lần vào Giới bậc 16 ở Địa Ngục. 200 lần mỗi dòng. Cấp 60, trang bị vừa, lính không đồ, ba kỹ năng đầu cấp 20 như PLAYCHECK. Ghép cặp cùng hạt giống, cùng đồ và quái. Đồng hành là Ôn Lam cấp 60 không trang bị. Khi có thêm đồng hành, chuỗi ngẫu nhiên chiến đấu có thể lệch.','','Thắng khi qua bốn đợt. Mẫu số cả ba tỷ lệ là 200, có tính đồ rơi trước khi thua và bản đồ thưởng. Lượt trung bình tính cả lần thua. Cột cuối là chênh lệch điểm phần trăm thắng so với khi không có Ôn Lam.','','| Lớp | Huyết Tế | Đồng hành | Thắng | Lượt | Ngọc chế | Bản đồ | Trọng thương | Chênh |','|---|---:|---|---:|---:|---:|---:|---:|---:|',...rows,'','Chênh lệch trung bình '+(changes.reduce((x,y)=>x+y)/changes.length).toFixed(2)+', thấp nhất '+Math.min(...changes)+', cao nhất '+Math.max(...changes)+'. Không suy rộng sang mọi bộ đồ hay tất cả đồng hành.',''].join('\n'))
console.log('6000',changes)
}
// So sánh theo cặp. Chỉ ghi nhớ phần sinh giới thuần túy theo token, không thay đổi chiến đấu.
function compareBranches(bloodLevel){
 const raw=currentRealm
 let last,cached
 currentRealm=()=>{if(!p.realm)return null;if(last!==p.realm.token){last=p.realm.token;cached=raw()}return cached}
 const result=[],flags=[],N=200,used=new Set()
 function match(tier,c,h,replace,points=16,period=3){
  let wins=0
  for(let seed=1;seed<=N;seed++){
   Math.random=seeded(137000+seed)
   kit(c,1)
   p.nt.blood=bloodLevel*NT.base*NT.minute
   if(h>=0){
    p.nt.record.pending=h
    if(!replace){
     // Dựng lại phân bổ cùng 60 điểm, dành 16 điểm cho chiêu gốc.
     p.kp+=Object.values(p.learn).reduce((a,b)=>a+b,0);p.learn={}
     for(let i=0;i<points;i++)learn(c*27)
    }
    chooseHidden(false,replace)
    const ranks=replace?[20,20,3,4,6,8]:points===16?[16,15,2,3,4,5]:[20,20,2,3,4,6]
    ranks.forEach((n,j)=>{
     const id=secretStart+6*h+j
     for(let i=p.learn[id]||0;i<n;i++)learn(id)
     assert.equal(p.learn[id],n)
    })
    assert.equal(p.kp,0)
   }
   p.bag=[mapToken(tier,19033+seed)]
   openRealm(0)
   for(let j=0;j<4&&!p.dead;j++){
    assert.equal(p.realm.step,j);realmFight()
    if(h<0){battle();continue}
    let n=0
    while(p.fight){
     if(++n>=400)assert.fail(JSON.stringify([p.hp,p.mp,p.fight,p.log.slice(0,5)]))
     const f=p.fight,z=arc(f,p),warn=f.es.some(x=>x.warn),pack=f.es.filter(x=>x.hp>0).length>1
     const start=secretStart+6*h,can=j=>arcReady(p,f,skills[start+j])
     const cast=j=>{used.add(skills[start+j].id);turn('skill',start+j)}
     if(warn&&h===3&&can(5))cast(5)
     else if(warn&&h===0&&can(0)&&!f.es[f.target].protectedCast&&!f.es[f.target].fx.resolve)cast(0)
     else if(warn&&!z.time.debt)turn('guard')
     else if(respond(f))continue
     else if(h===1&&p.hp<calc().hp*.65&&can(5))cast(5)
     else if(h===2&&p.hp<calc().hp*.45&&z.souls>1&&can(2))cast(2)
     else if(p.hp<calc().hp*.4&&p.belt[0]&&!z.time.debt)turn('pot',0)
     else if((h===0||h===2)&&can(5))cast(5)
     else if(pack&&can(1))cast(1)
     else if(!pack&&can(3))cast(3)
     else if(!replace&&!f.cd[0]&&p.mp>=skills[0].cost&&n%period===0){used.add('k0');turn('skill',0)}
     else if(can(0))cast(0)
     else turn()
    }
   }
   if(!p.dead){assert.equal(p.runs,1);wins++}
  }
  return wins*100/N
 }
 for(const tier of [8,12,16]){
  const bases=classes.map((c,i)=>match(tier,i,-1,false))
  const min=Math.min(...bases),max=Math.max(...bases)
  result.push('','## Bậc '+tier,'',classes.map((c,i)=>c.name+' '+bases[i]+'%').join(' • '),'','| Lớp | MERGE | Đổi hẳn | Chênh điểm % | Chênh tương đối | Cảnh báo |','|---|---:|---:|---:|---:|---|')
  for(let h=0;h<4;h++){
   const a=match(tier,0,h,false),b=match(tier,0,h,true)
   const note=[]
   for(const [name,v] of [['MERGE',a],['Đổi',b]]){
    if(v>max*1.1)note.push(name+' cao')
    if(v<min*.9)note.push(name+' thấp')
   }
   if(a>b*1.1)note.push('MERGE vượt 10%')
   if(note.length)flags.push([tier,h,note])
   const row='| '+[secretNames[h],a+'%',b+'%',a-b,((a/b-1)*100).toFixed(2)+'%',note.join(', ')||'—'].join(' | ')+' |'
   result.push(row);console.log(tier,row)
  }
 }
 assert(used.has('k0'))
 if(bloodLevel===600){
  result.push('','## Kiểm tra thêm Dẫn Linh bậc 16','','Thêm 600 lượt, dùng lại đúng 200 hạt giống và thay một hoặc cả hai tham số. Mốc so là cấu hình MERGE trong bảng trên.','','| Điểm chiêu gốc | Tần suất ưu tiên chiêu gốc | Thắng |','|---:|---|---:|')
  for(const [pts,freq] of [[16,6],[6,3],[6,6]]){
   const value=match(16,0,2,false,pts,freq)
   result.push('| '+pts+' | Mỗi '+freq+' lượt | '+value+'% |')
  }
  result.push('','Cấu hình 6 điểm gốc phân bổ 20/20/2/3/4/6 vào nhánh ẩn. Không dùng kết quả bổ sung để thay số liệu chính.')
 }
 currentRealm=raw
 const intro=['# Kiểm tra kỹ năng ẩn','','Từ bản Build: phép thử này chạy với địch đã làm yếu (tests/flow.js) nên chỉ còn kiểm luồng và so sánh tương đối; độ khó thật xem design/DIFFICULTY.md.','','7.800 lượt trên Địa Ngục, cấp 60, Huyết Tế '+bloodLevel+', trang bị vừa, lính không đồ, không đồng hành. Mỗi bậc chạy 200 hạt giống cho 5 lớp gốc và 8 cấu hình ẩn. Dùng cùng hạt giống cho trang bị và giới, thắng khi vượt cả 4 đợt.','','Lớp gốc dùng ba chiêu đầu cấp 20. So sánh hai hướng từ cùng Cuồng Chiến với 60 điểm và một điểm mở nhánh. MERGE giữ 16 điểm chiêu gốc, chia nhánh 16/15/2/3/4/5. Đổi hẳn dùng 20/20/3/4/6/8. Ưu tiên phòng đòn báo trước, phá khiên và cấm hồi bằng ấn, hồi máu, đánh nhóm rồi đánh đơn. MERGE xen chiêu gốc khi sẵn sàng ở lượt chia hết cho 3.','','Cảnh báo theo chênh lệch tương đối, cao hơn 1,1 lần lớp gốc tốt nhất, dưới 0,9 lần lớp yếu nhất hoặc MERGE trên 1,1 lần đổi hẳn. Kết quả phụ thuộc cách chơi, không phải giới hạn cho mọi tổ hợp.']
 fs.writeFileSync('design/BALANCE_SKILLS.md',[...intro,...result,''].join('\n'),{flag:bloodLevel?'a':'w'})
 console.log('7800',flags)
}
compareBranches(0)
compareBranches(600)

require('./load')
assert(achievements.length>=40)
assert.equal(new Set(achievements.map(x=>x.id)).size,achievements.length)
require('./pending')(dialogues)
assert.equal(dialogues.length,209)
const {merged}=require('./text-source')()
const opening=['hoi0_truoc','hoi0_thuc']
assert.deepEqual(openingIds,opening)
assert.deepEqual(bridges.map(x=>x.act),[-1,-1,-1,-1,3,3])
assert.equal(panoramaFor(dialogueById.ket_giai_phong),'canh_lon_ket')
assert.equal(dialogues.length,Object.keys(dialogueById).length)
const actors=new Set(Object.keys(actorNames))
const expected=new Set()
for(let page of dialogues){
 assert(page.lines.length>=speechRules.minLines&&page.lines.length<=speechRules.maxLines)
 assert(!expected.has(page.id));expected.add(page.id)
 loadLines(page,0)
 for(let o of page.lines){
  assert(artIndex[panoramaFor(page)||portraitFor(page)]||!portraitFor(page)&&!page.lines.some(l=>l.dialogue.some(d=>artIndex[d.speakerId])))
  assert(!expected.has(o.id));expected.add(o.id)
  assert(o.sfx)
  for(let d of o.dialogue){
   assert(speechLength(d.text)<=speechCaps[d.type],o.id)
   assert(actors.has(d.speakerId)&&d.type&&d.text&&!/undefined|NaN/.test(d.text),page.id)
  }
 }
}
const opened=new Set()
function drain(){
 for(const id of p.queue){assert(p.pages.includes(id));opened.add(id);addOnce(p.seen,id)}
 p.queue=[]
}
for(let i=0;i<5;i++){
 create(i,'An',[0,4,6])
 assert.deepEqual(p.acts,[0]);assert(!canGo(5))
 assert.deepEqual(p.queue,[...opening,'hoi_a0','nghe_c'+i]);drain()
 trigger('nghe','c'+(i+1)%5);assert.equal(p.queue.length,0)
}
for(let diff=0;diff<3;diff++){
 if(diff)restart(diff)
 for(let q of campaignQuests){
  travel(q.a*5);quest(q.i)
  assert(p.queue.includes('nhan_'+q.id))
  travel(q.m);if(coreQuests.includes(q.i)){start([maps[p.map].boss],'trùm');victory();if(coreHere()){breakCore();victory()}}else mark(q.task);portal();quest(q.i)
  if(q.side&&q.i%4===0){assert.equal(p.pendingChoice,q.i);chooseBranch(diff%2)}
  assert(p.queue.includes('tra_'+q.id))
  if(q.i===23){assert(!p.queue.includes('ket_q23_'+diff));assert(p.queue.includes('noi_hoi4_ket'));drain();p.scene=null;realGate();assert.equal(p.fight.kind,'q41');victory();assert(p.finale&&p.queue.includes('ket_giai_phong'));delete p.finale;p.scene=null}
  if(q.side&&q.i%4===0)assert(p.queue.includes('chon_'+q.id+'_'+diff%2))
  drain()
 }
}
for(let d of dungeons){travel(0);enterDen(d);assert(p.queue.includes('ham_'+d.id));drain()}
for(let b of bosses){
 let n=+b.id.slice(1)
 if(n>=18){p.floor=(n-17)*10-1;tower()}
 else start([b.id],'trùm')
 assert(p.queue.includes('gap_'+b.id));drain()
 victory();assert(p.queue.includes('ha_'+b.id))
 if(b.id==='b11'){
  assert.deepEqual(p.queue,['ha_b11']);assert(!p.finale)
 }
 drain()
}
// Trang sự kiện: lần đầu vào hàng chờ, lần sau chỉ ghi nhật ký.
for(const id of Object.keys(ntHooks)){
 if(!opened.has(id)){ntEvent(id);assert(p.queue.includes(id),id)}
 drain();ntEvent(id);assert.equal(p.queue.length,0)
}
assert.deepEqual(dialogues.filter(a=>a.disabled).map(a=>a.id),['ket_q23_0','ket_q23_1','ket_q23_2','hoi0_bien','hoi0_chuong'])
assert.deepEqual(opened,new Set(dialogues.filter(a=>!a.disabled).map(a=>a.id)))
updateHistory()
const before=p.tp
updateHistory();assert.equal(p.tp,before)
assert(p.badges.length>=10&&p.known.includes('b27'))
assert.deepEqual(decodeSave(JSON.stringify({version:1,p,stash})).p,p)
console.log(opened.size,'trang đã kích hoạt,',expected.size-dialogues.length,'ô,',achievements.length,'thành tựu.')

const vm=require('node:vm')
const dir='archive/truoc-khoi-phuc/'
const baseline=fs.readFileSync(dir+'dialogue.js','utf8')
const original=vm.runInThisContext('(()=>{'+baseline+';return dialogues})()')
const preEdit=structuredClone(original)
const pairs=[...fs.readFileSync(dir+'Hoi1-cho-bi-sua.txt','utf8').matchAll(/^(\w+) \| (\w+) \| [^\r\n]+\r?\nBản em: (.*)\r?\nHiện tại: (.*)$/gm)]
assert.equal(pairs.length,120)
assert.equal(new Set(pairs.map(m=>m[2])).size,pairs.length)
const approved={"tra_q5_o2": "Phiếu chở chuông này ghi đường về chợ. Cô nhận ra chữ của người viết chứ?", "tra_q24_o2": "Cuống vé vẫn nguyên. Giờ ghi trên này là giờ chiếc chuông rời bến, ông đối lại xem có đúng chăng."}
for(const [,pid,oid,to,from] of pairs){
 const o=original.find(p=>p.id===pid).lines.find(x=>x.id===oid)
 assert.equal(o.dialogue[0].text,from,oid)
 o.dialogue[0].text=approved[oid]??to
}
for(const a of original)if(a.id.startsWith('ket_q23_'))a.disabled=true
// Trang có trong file DOT đã được so từng ô ở tests/text-source.js; trang còn lại phải giữ nguyên bản đã duyệt cũ.
for(const [i,a] of original.entries()){
 if(merged[a.id])assert.deepEqual({...dialogues[i],lines:0},{...a,lines:0})
 else assert.deepEqual(dialogues[i],a)
}
assert.equal(original.filter(a=>!merged[a.id]).length,33)
const source=JSON.parse(fs.readFileSync(dir+'Hoi0-va-cau-noi.json'))
assert.equal(source.length,6)
for(const [i,page] of source.entries()){
 const a=bridges[i]
 for(const k of ['id','title','place'])assert.equal(a[k],page[k])
 if(merged[a.id])continue
 assert.equal(a.lines.length,page.lines.length)
 for(const [j,o] of page.lines.entries()){
  assert.equal(a.lines[j].id,page.id+'_o'+(j+1))
  assert.deepEqual(a.lines[j].dialogue,o.dialogue.map(d=>({...d,type:({'thoại':'nói','hô':'hét'})[d.type]||d.type})))
 }
 assert.equal(libraryAct(a),i<4?'Vùng 0':'Vùng III')
}
assert.equal(bridges.filter(a=>!merged[a.id]).map(a=>a.id).join(),'hoi0_bien,hoi0_chuong')
const legacy=vm.runInThisContext('(()=>{'+fs.readFileSync('archive/comics.js','utf8')+';return comics})()')
assert.equal(legacy.length,173)
for(let a of legacy){
 const current=dialogueById[a.id]
 assert.deepEqual(a.trigger,current.trigger)
 assert.deepEqual(a.conditions,current.conditions)
 assert.deepEqual(a.panels.map(o=>o.dialogue.map(({position,...x})=>x)),preEdit.find(p=>p.id===a.id).lines.map(o=>o.dialogue))
 }
for(const a of dialogues){
 let v={c:a.conditions.class??0,queue:[a.id],seen:[]}
 startReading(v,a.id)
 let n=0
 while(nextBeat(v)!=='trang')assert(++n<=2*speechRules.maxLines)
 endReading(v);assert.equal(v.queue.length,0)
}
for(let c of classes)assert(artIndex[c.id+'_lung'])
for(let d of [1,5,10])assert.equal(speechDelay({delay:d}),1000*d)
// Chạy chính bộ hẹn giờ của giao diện với đồng hồ ảo, không đợi thời gian thực.
{
 const pending=new Map()
 let now=0,counter=0,draw
 function schedule(fn,ms,repeat){
  pending.set(++counter,{at:now+ms,fn,repeat})
  return counter
 }
 const span={textContent:''},actor={querySelectorAll:()=>[span]}
 const env=vm.createContext({
  replay:'',p:null,dialogueById,narr,heroId,startReading,nextBeat,finishSpeech,endReading,speechDelay,
  cfg:{auto:true,speed:39,delay:2,shake:false},readerTimer:0,typingTimer:0,
  performance:{now:()=>now},innerWidth:1200,innerHeight:800,
  document:{addEventListener(){}},window:{scrollTo(){}},tone(){},console,
  $:q=>q==='.present'?actor:true,render:()=>draw(),
  setTimeout:(fn,ms)=>schedule(fn,ms,0),setInterval:(fn,ms)=>schedule(fn,ms,ms),
  clearInterval:id=>pending.delete(id),clearTimeout:id=>pending.delete(id)
 })
 vm.runInContext(fs.readFileSync('ui/reader.js','utf8'),env)
 draw=()=>{
  const v=env.p,a=dialogueById[v.queue[0]]
  if(!a)return
  const state=startReading(v,a.id)
  span.textContent=a.lines[state.at].dialogue[0].text
  env.animatePage(a)
 }
 for(let a of dialogues){
  env.p={c:a.conditions.class??0,queue:[a.id],seen:[]}
  draw()
  let steps=0
  while(pending.size){
   assert(++steps<speechRules.maxLines*(1+Math.ceil(1000*speechRules.narration/39/32)),a.id)
   const [id,t]=pending.entries().next().value
   now=t.at
   if(t.repeat)t.at+=t.repeat
   else pending.delete(id)
   t.fn()
  }
  assert.equal(env.p.queue.length,0,a.id)
  assert.equal(env.p.dialogLog.length,a.lines.length)
 }
 for(const delay of [1,10]){
  const ids=[...opening,'hoi_a0','nghe_c0']
  env.cfg.delay=delay
  env.p={c:0,queue:ids.slice(),seen:[]}
  draw()
  let steps=0
  while(pending.size){
   assert(++steps<10000)
   const [id,t]=pending.entries().next().value
   now=t.at
   if(t.repeat)t.at+=t.repeat
   else pending.delete(id)
   t.fn()
  }
  assert.deepEqual(env.p.seen,ids)
  assert.deepEqual(env.p.dialogLog,ids.flatMap(id=>dialogueById[id].lines.map((_,i)=>[id,i])))
 }
 console.log('Tự Chạy hoàn thành toàn bộ hội thoại.')
}

for(const [type,max] of Object.entries(speechCaps)){
 const page=structuredClone(bridges[0]),d=page.lines[0].dialogue[0]
 d.type=type;d.text='a'.repeat(max-1)+' '
 loadLines(page,0)
 d.text+=' '
 assert.throws(()=>loadLines(page,0))
}
for(const n of [2,3,8,9]){
 const a=bridges[0],check=()=>loadLines({...a,lines:Array(n).fill(a.lines[0])},0)
 if(n===3||n===8)check()
 else assert.throws(check)
}
{
 const db=new Map()
 global.localStorage={getItem:k=>db.get(k)||null,setItem:(k,v)=>db.set(k,v)}
 for(const hardcore of [false,true]){
  resume(0,null);create(0,'An',[0,4,6],hardcore)
  const queue=p.queue;p.queue=[];assert(save());p.queue=queue
  startReading(p,p.queue[0]);skipOpening(p)
  assert.deepEqual(p.queue,['hoi_a0','nghe_c0'])
  assert(!p.reading)
  drain()
  resume(0,read(0));assert.deepEqual(p.queue,[])
  die()
  if(hardcore){assert(p.dead);assert.equal(read(0),null);continue}
  assert(!p.dead);assert.deepEqual(p.queue,[])
  for(const map of [1,5]){
   const old=read(0)
   old.pages=old.pages.filter(id=>!opening.includes(id))
   old.map=map;old.way=[0,map];old.quests[0]=1
   if(map===5)old.quests.fill(3,0,6)
   else {old.queue=['hoi_a0'];old.reading={id:'hoi_a0',at:1,done:true}}
   const data=decodeSave(JSON.stringify({version:1,p:old,stash:[]}))
   resume(0,data.p)
   assert.deepEqual(p.queue,old.queue);assert.deepEqual(p.reading,old.reading)
   assert.equal(p.map,map);assert.deepEqual(p.quests,old.quests)
   for(const id of opening){assert(p.pages.includes(id));assert.equal(startReading({},id).id,id)}
  }
 }
}

// Exercise the shipped reader, investigation buttons and checkpoint format in memory.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',storage=new Map(),noop=()=>{}
const node={classList:{toggle:noop,add:noop,remove:noop},style:{setProperty:noop},addEventListener:noop}
const document={...node,documentElement:node,body:node,querySelectorAll:()=>[],querySelector:q=>q.startsWith('#')?node:null}
const ctx=vm.createContext({console,assert,document,Image:class{},clearInterval:noop,clearTimeout:noop,setTimeout:noop,setInterval:noop,
 addEventListener:noop,scrollTo:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
ctx.window=ctx
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
function storyTests(){
 Math.random=seeded(2026)
 screen=''
 assert.equal(foes.b11.name,'Cừu Liệt')
 assert.equal(maps[19].boss,'b11')
 assert.equal(uniques[0].id,'u0')
 assert.match(uniques[0].name,/^Đoạn Kiều /)
 const click=label=>{
  actions.length=0
  const html=route()
  const b=html.match(/<button [^>]+>[\s\S]*?<\/button>/g)?.find(x=>x.includes(label))
  assert(b,label)
  actions[+b.match(/data-n="(\d+)"/)[1]]()
 }
 const skip=()=>{while(p.queue.length)endReading(p)}
 for(let i=0;i<4;i++){
  for(const key of ['pipe','cart']){
   resume(0,null)
   create(0,'An',[i,4,5])
   thuVe('ben')
   assert.match(route(),/Đoạn Kiều/)
   endReading(p)
   click('Tiếp tục')
   click('Tiếp tục')
   assert(route().includes(backgrounds[i].life))
   skip()
   click('>Nhiệm vụ<')
   click('Gặp Ôn Lam')
   click('Nhận lời ra Liễu Bi')
   assert.equal(p.quests[0],1)
   click('>Nhiệm vụ<')
   click('Đi tới Lô Hoa Lâm')
   assert.equal(p.map,0)
   click('Lưu rồi xuống đò')
   assert.equal(p.map,1)
   click('Tìm tới bia Liễu Bi')
   assert.equal(p.quests[0],1)
   click('Lùi lại')
   click('Tìm tới bia Liễu Bi')
   click(key==='pipe'?'Cứu bà Cúc':'Bám theo xe phu')
   if(p.fight)victory()
   skip()
   click('>Nhiệm vụ<')
   click('Gặp Ôn Lam')
   assert.equal(p.map,0)
   assert.equal(thuNoi,'onlam')
   const lead=leads[key]
   assert.equal(p.quests[0],2)
   assert.equal(choiceNote(0),lead.note)
   assert(thuBangNhiemVu().chinh.includes(lead.note))
   assert(thuBangNhatKy().chinh.includes(lead.note))
   assert(save())
   const saved=decodeSave(JSON.stringify(snapshot())).p
   loadGame(0,saved)
   assert.equal(leadOf(p),lead)
   assert(thuGap('n7','ben','Về').chinh.includes(lead.scribe))
   click('Lại chỗ Ôn Lam')
   click('Kể chuyện tấm bia')
   click('Tiếp tục')
   assert(route().includes(lead.lam))
   click('Tiếp tục')
   assert(route().includes(backgrounds[i].sign))
   skip()
   assert.equal(p.quests[0],3)
   assert(save())
   openReplay(p,'tra_q0')
   assert.equal(spoken(currentPage().lines[1],readerState())[0].text,lead.lam)
   closeReader()
   assert.equal(townLine(npcs[8],0,false,false),lead.sand)
   assert.equal(townLine(npcs[16],0,false,false),lead.forge)
   assert.equal(townLine(npcs[24],0,false,false),lead.levee)
   assert.equal(storyDetail('tra_q22_o1',p),lead.rescue)
   assert.equal(storyDetail('hoi_a2_o5',p).includes(backgrounds[i].recall),true)
   if(i===0){
    assert.match(storyDetail('hoi_a2_o5',p),/Anh Túc vẫn chém thử đao/)
    assert.doesNotMatch(storyDetail('hoi_a2_o5',p),/Phá Môn/)
   }
   for(const a of dialogues.filter(a=>!a.disabled)){
    for(const o of loadLines(a,p.c)){
     for(const d of spoken(o,p)){
      assert(speechLength(d.text)<=speechCaps[d.type],o.id)
      if(d.speakerId===narr)assert(!/\bngươi\b/i.test(d.text),o.id)
     }
    }
   }
   const old=snapshot()
   delete old.p.lead
   assert.match(thuGap('n6','do','Về').chinh,/<b>Vân Đằng<\/b>/)
   // Follow the campaign through the actual quest triggers. Resolve battles directly.
   for(const q of campaignQuests.filter(q=>!q.side&&q.i>0)){
    travel(q.a*5)
    rest()
    quest(q.i)
    assert.equal(p.quests[q.i],1,q.id)
    skip()
    travel(q.m)
    if(q.i===18){
     const random=Math.random
     try{Math.random=()=>0;explore(false)}finally{Math.random=random}
     assert.equal(p.quests[18],2)
     assert(!p.fight)
    }
    else if(q.task==='tìm')explore(false)
    else{
     if(towerByMap[p.map])towerState().keys[towerByMap[p.map].i]=TW.guards
     field(q.task==='trùm')
     if(p.at==='trước'&&!p.fight)field(true)
    }
    if(p.fight)victory()
    if(coreHere()){breakCore();victory()}
    p.scene=null
    skip()
    portal()
    quest(q.i)
    assert.equal(p.quests[q.i],3,q.id)
    assert(p.queue.includes('tra_'+q.id))
    if(q.i===18){
     assert.match(route(),/con quái đã đi khỏi/)
     assert.match(q.text,/Ta tìm được mẩu sừng/)
    }
    if(q.i===22)assert(route().includes(lead.rescue))
    skip()
    if(q.i===22){
     const previousMap=p.map
     p.map=0
     thuVe('do')
     assert.match(route(),/Hỏi lính giữ bến/)
     click('Hỏi lính giữ bến')
     assert.match(route(),/<b>Lính giữ bến<\/b>/)
     assert.doesNotMatch(route(),/<b>Vân Đằng<\/b>/)
     assert.match(route(),/Mượn một lính/)
     click('Hỏi chuyện')
     assert(route().includes(dockMemory('n6')))
     person=6
     assert.match(talk(),/Lính giữ bến/)
     assert.match(talk(),/Thuê lính/)
     assert.match(talk(),key==='cart'?/gạch tên mình khỏi sổ mất tích/:/mặc áo lính cũ/)
     const current=p,legacy=snapshot()
     delete legacy.p.lead
     try{
      p=decodeSave(JSON.stringify(legacy)).p
      assert.equal(leadOf(p),null)
      assert.match(talk(),/Đội canh đang đếm người/)
      assert.doesNotMatch(talk(),/Bà Cúc/)
     }finally{p=current}
     p.map=previousMap
     thuVe('ben')
    }
    p.scene=null
   }
   assert.deepEqual(p.nt.cores,coreQuests)
   realGate()
   assert(p.queue.includes('gap_su_gia'))
   skip()
   victory()
   assert(p.queue.includes('ha_su_gia'))
   skip()
   assert(route().replace(/<[^>]*>/g,'').includes(factionEndings[factionEnding()]))
   assert.equal(storyGoal(p),backgrounds[i].farewell)
   resume(0,decodeSave(JSON.stringify(old)).p)
   assert.equal(leadOf(p),null)
   assert.equal(choiceNote(0),'')
   assert(save())
   quest(1)
   assert.equal(p.quests[1],1)
  }
 }
 for(let act=0;act<4;act++)for(let ch=0;ch<2;ch++){
  const q=quests[24+act*4]
  resume(0,null)
  create(0,'An',[0,4,5])
  p.way.push(act*5)
  if(q.pre!=null)p.quests[q.pre]=3
  travel(act*5)
  quest(q.i)
  travel(q.m)
  explore(true)
  p.scene=null
  portal()
  skip()
  quest(q.i)
  assert(route().replace(/<[^>]*>/g,'').includes(dilemmas[act]))
  click(choices[act][ch])
  assert.equal(p.choices[act],ch)
  assert.equal(p.quests[q.i],3)
  assert.equal(townLine(npcs[act*8+7],0,false,true),remembered[act][ch])
  skip()
  assert(save())
 }
 console.log('OK: 4 origins × 2 investigations through all 9 cores and finale, saves with and without leads, 8 side outcomes')
}
vm.runInContext('('+storyTests+')()',ctx)

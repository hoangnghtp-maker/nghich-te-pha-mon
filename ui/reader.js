let archive=null,showDialogue=false
function currentPage(){return dialogueById[replay||p?.queue?.[0]]}
function readerState(){return replay?archive:p}
function speaker(id){return id===narr?'Lời dẫn':id===heroId?readerState()?.name||'Ngươi':actorNames[id]}
function openReplay(v,id){
 archive={map:v.map,name:v.name,pages:v.pages.filter(id=>!dialogueById[id]?.disabled),c:v.c,dialogLog:[],partner:partnerOf(v)}
 replay=id;showDialogue=false;window.scrollTo(0,0)
}
function closeReader(){
 showDialogue=false
 if(replay){replay='';archive=null}
 else if(p){while(p.queue.length)endReading(p)}
 window.scrollTo(0,0)
}
function advance(delta=1){
 if(replay){
  replay=archive.pages[archive.pages.indexOf(replay)+delta]||''
  delete archive.reading
 }else if(p?.queue.length)endReading(p)
 showDialogue=false;window.scrollTo(0,0)
}
function failedPage(error){
 const id=replay||p?.queue?.[0]
 const note='Đã bỏ qua trang lỗi '+id+'.'
 console.warn(note,error)
 if(p)log(note,'#ff8774')
 if(replay){replay='';notice=note}
 else if(p?.queue.length)endReading(p,false)
 showDialogue=false
}
function safelyRead(fn){
 try{fn()}catch(e){failedPage(e);render()}
}
function speechStep(){
 if(showDialogue||!$('.sheet'))return
 safelyRead(()=>{
  clearTimeout(readerTimer);clearInterval(typingTimer)
  const v=readerState()
  const phase=nextBeat(v)
  if(phase==='trang')advance()
  render()
 })
}
function dialogueHistory(v){
 const entries=v.dialogLog||[]
 return '<section class="codex dialogueLog"><div class="menuHead">'+B('Đóng',()=>showDialogue=false)+'Nhật Ký Thoại</div>'+
 (!replay?join(openingIds,id=>B(dialogueById[id].title,()=>openReplay(v,id))):'')+
 (entries.length?join(entries.slice().reverse(),([id,i])=>{
   const a=dialogueById[id],o=a?.lines?.[i]
   if(!o||a.disabled)return ''
   return row('<em>'+esc(pageTitle(a))+' • Câu '+(i+1)+'</em>'+join(spoken(o,v),d=>line('<b>'+speaker(d.speakerId)+'</b>　'+esc(d.text))))
 }):line('Chưa có câu thoại nào đã đọc.'))+'</section>'
}
function dialogueView(a){
 const v=readerState()
 const r=startReading(v,a.id)
 if(showDialogue)return dialogueHistory(v)
 const said=spoken(a.lines[r.at],v)
 const full=panoramaFor(a)
 sky(full||maps[v.map].id)
 const guest=portraitFor(a)
 const content=(full?'':'<div class="duet">'+art(classes[v.c].id+'_lung','actor')+(guest?art(guest,'actor'):'')+'</div>')+
 '<div class="present verse">'+join(said,d=>'<b>'+speaker(d.speakerId)+(d.speakerId===narr?'':' • '+d.type)+'</b><p class="speech">'+esc(d.text)+'</p>')+'</div>'
 return '<section class="reader"><header>'+B(replay?'Thư viện':'Tạm dừng',()=>replay?closeReader():navigate('Tạm dừng'))+
 '<b>'+esc(pageTitle(a))+' • '+esc(a.place??maps[v.map].name)+'</b><span>'+(r.at+1)+' / '+a.lines.length+'</span></header>'+
 '<div class="sheet" aria-label="Chạm để xem tiếp">'+content+'</div>'+
  '<div class="readerNav">'+(replay?B('← Trước',()=>advance(-1)):'')+(!replay&&openingIds.includes(a.id)?B('Bỏ qua mở đầu',()=>skipOpening(v)):B('Bỏ Qua',()=>advance()))+
  B('Tự Chạy'+(cfg.auto?' • Bật':''),()=>{cfg.auto=!cfg.auto;storeCfg()})+
  B('Nhật Ký Thoại',()=>{showDialogue=true;window.scrollTo(0,0)})+B('Đóng',closeReader)+
  B('Tiếp tục',()=>{if(nextBeat(v)==='trang')advance()},'main')+'</div></section>'
}
function animatePage(a){
 const v=readerState(),r=v.reading,o=a.lines[r.at]
 const active=$('.present')

 if(innerWidth<=720||innerHeight<550)active.scrollIntoView({block:'center'})
 const spans=[...active.querySelectorAll('.speech')]
 const parts=spans.map(el=>Array.from(el.textContent))
 const length=parts.reduce((n,t)=>n+t.length,0)
 function schedule(){
  if(cfg.auto)readerTimer=setTimeout(speechStep,speechDelay(cfg))
 }
 if(r.done){schedule();return}
 const start=performance.now()
 tone(({vang:480,nhịp:225,sấm:72})[o.sfx],.6)
 function tick(){
  let count=cfg.speed?Math.floor((performance.now()-start)*cfg.speed/1000):length
  spans.forEach((el,i)=>{
   el.textContent=parts[i].slice(0,Math.max(0,count)).join('')
   count-=parts[i].length
  })
  if(count>=0){
   clearInterval(typingTimer);finishSpeech(v)

   schedule()
  }
 }
 typingTimer=setInterval(()=>safelyRead(tick),32);tick()
}
function route(){
 if(p&&!screen&&loss&&!replay)return game()
 if(p&&!screen&&p.pendingChoice){panel='';return choiceView()}
 if(p&&!loss&&!p.dead){
  updateHistory()
  if(cfg.skip)while(p.queue.length&&p.seen.includes(p.queue[0]))endReading(p)
 }
 while(replay||(!screen&&p?.queue.length)){
  try{panel='';return dialogueView(currentPage())}
  catch(e){failedPage(e)}
 }
 if(screen)return screenView()
 return p?game():creating?creation():rootMenu()
}
document.addEventListener('click',e=>{if(e.target.closest('.sheet'))speechStep()})

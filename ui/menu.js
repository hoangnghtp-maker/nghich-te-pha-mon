const defaultKeys=['i','c','s','q','m','1','2','3','4']
const keyLabels=[...Object.values(shortcuts),...beltNames.map((n,i)=>'Thuốc '+(i+1)+' • '+n)]
const cfg={delay:3,music:35,effects:70,speed:35,font:100,light:100,shake:true,calm:false,auto:false,skip:false,mute:true,keys:defaultKeys.slice(),...read('cai')}
let screen='',notice='',replay='',profile=-1,readerTimer,typingTimer,bind=-1,filterBook=0
muted=cfg.mute
function storeCfg(){
 cfg.mute=muted
 try{localStorage.setItem(key('cai'),JSON.stringify(cfg))}catch{notice='Không thể lưu cài đặt.'}
 document.body.style.fontSize='calc(var(--base) * '+cfg.font/100+')'
 document.body.style.setProperty('--reading-size',cfg.font/100)
 document.documentElement.style.filter=cfg.light===100?'none':'brightness('+cfg.light/100+')'
}
function audioOn(){
 if(!muted&&window.AudioContext){ac??=new AudioContext();ac.resume()}
}
function navigate(name){
 screen=name;notice='';bind=-1;replay='';filterBook=0;profile=-1
 window.scrollTo(0,0)
}
function goBack(){
 if(showDialogue){showDialogue=false;return}
 if(replay){replay='';return}
 if(screen){navigate(screen==='Tạm dừng'||!p?'':'Tạm dừng');return}
 if(creating){creating=false;slot=-1;return}
 if(p&&!p.dead)navigate('Tạm dừng')
}
function slots(){return [0,1,2].map(i=>({i,v:read(i)}))}
function latest(){return slots().filter(x=>x.v&&!x.v.dead).sort((a,b)=>(b.v.savedAt||0)-(a.v.savedAt||0))[0]}
function timeLabel(n=0){return [Math.floor(n/3600),Math.floor(n/60)%60,n%60].map(x=>String(x).padStart(2,'0')).join(':')}
function rootMenu(){
 sky('m1')
 const recent=latest()
 const link=s=>B(s,()=>navigate(s))
 return '<section class="intro front"><div class="brand">MÙA 1</div><h1>Nghịch Tế Phá Môn</h1>'+
 '<nav>'+(recent?B('Tiếp Tục <small>'+esc(recent.v.name)+' · Cấp '+recent.v.lv+'</small>',()=>loadGame(recent.i,recent.v),'main'):'')+
 B('Khởi Hành',()=>navigate('Khởi Hành'),recent?'':'main')+link('Tải Bản Lưu')+
 '<div class="menuPhu">'+join(['Cài Đặt','Hướng Dẫn','Thành Tựu','Bách Khoa','Thư Viện Hội Thoại','Giới Thiệu'],link)+'</div></nav>'+
 (notice?line(esc(notice)):'')+'</section>'
}
function slotList(fresh=false){
 return join(slots(),({i,v})=>{
  let info=v?art(classes[v.c].id,'face')+esc(v.name)+' • '+(v.activeClass||classes[v.c].name)+' • Cấp '+v.lv+' • Vùng '+region(maps[v.map].act)+(v.dead?' • Đã mất':'')+line('Giờ chơi '+timeLabel(v.seconds)+' • '+(v.savedAt?new Date(v.savedAt).toLocaleString('vi-VN'):'Bản lưu cũ')):'Chưa có nhân vật'
  return row(H('Ô '+(i+1))+info+line(
   (fresh?B('Tạo nhân vật',()=>{if(!v||confirm('Thay nhân vật ở ô '+(i+1)+' khi khởi hành?')){slot=i;creating=true;navigate('')}}):
    v?B('Tải ô '+(i+1),()=>loadGame(i,v)):'')+
   (v?B('Xuất JSON',()=>exportSlot(i,v))+B('Xóa ô',()=>{
    if(confirm('Xóa vĩnh viễn ô '+(i+1)+' của '+v.name+'?')){
     if(!commit(i,null,vault().stash,vault().rev))return
     if(p&&slot===i)loadGame(-1,null)
    }
   }):'')+B('Nhập JSON',()=>importGame(i))))
 })
}
function range(k,label,min,max){
 return '<label class="setting">'+label+' <output>'+cfg[k]+'</output><input aria-label="'+label+'" type="range" min="'+min+'" max="'+max+'" data-pref="'+k+'" value="'+cfg[k]+'"></label>'
}
function rebind(k){
 const i=cfg.keys.indexOf(k)
 if(i>=0)cfg.keys[i]=cfg.keys[bind]
 cfg.keys[bind]=k
 bind=-1
 storeCfg()
}
function settings(){
 return B(muted?'Bật âm thanh':'Tắt âm thanh',toggleSound)+range('delay','Nghỉ giữa hai câu (giây)',1,10)+range('music','Âm lượng nhạc',0,100)+range('effects','Âm lượng hiệu ứng',0,100)+range('speed','Tốc độ chữ mỗi giây • 0 hiện ngay',0,100)+range('font','Cỡ chữ (%)',85,135)+range('light','Độ sáng (%)',55,145)+
 join([['shake','Rung màn'],['calm','Giảm chớp sáng'],['auto','Tự chạy hội thoại'],['skip','Bỏ qua truyện đã xem']],([k,label])=>row(B((cfg[k]?'Bật':'Tắt')+' • '+label,()=>{cfg[k]=!cfg[k];storeCfg()})))+
 H('Phím tắt')+line('Chọn lệnh rồi nhấn chữ cái hoặc chữ số. Nếu phím đã dùng, hai lệnh sẽ đổi chỗ.')+
 join(keyLabels,(s,i)=>B(s+'　'+(bind===i?'Nhấn phím…':cfg.keys[i].toUpperCase()),()=>bind=i))+
 (bind<0?'':'<label class="setting">Chạm để chọn phím cho '+keyLabels[bind]+' <select id="binding"><option value="">Chọn phím</option>'+join(Array.from('abcdefghijklmnopqrstuvwxyz0123456789'),k=>'<option value="'+k+'">'+k.toUpperCase()+'</option>')+'</select></label>')+
 B('Khôi phục phím',()=>{bind=-1;cfg.keys=defaultKeys.slice();storeCfg()})+
 H('Bản lưu')+(p?B('Xuất bản lưu',exportGame)+B('Nhập bản lưu',()=>importGame(slot)):slotList())
}
function toggleSound(){muted=!muted;storeCfg();audioOn();if(!muted)ambient()}
function statsView(v){
 return H(esc(v.name)+' • '+(v.activeClass||classes[v.c].name))+join([
 ['Quái đã giết',v.kills],['Trùm khác nhau',v.slain.length],['Vàng đang có',v.gold],['Giờ chơi',timeLabel(v.seconds)],['Tầng cao nhất',v.best],['Đồ tìm được',v.found],['Nhiệm vụ đã nộp',v.quests.filter(x=>x===3).length],['Trang đã mở',v.pages.length]
 ],([a,b])=>row(a+'　'+b))
}
function pauseMenu(){
 return B('Tiếp Tục',()=>navigate(''),'main')+B('Lưu game',()=>{notice=save()?'Đã lưu vào ô '+(slot+1):'Chỉ lưu game ở điểm lưu khi hết cảnh, hết thoại và ngoài trận. Kiểm tra bộ nhớ máy hoặc chọn ô khác.'})+
 join(['Tải Bản Lưu','Cài Đặt','Nhiệm Vụ Ký','Thống Kê','Thành Tựu','Thư Viện Hội Thoại','Bách Khoa','Hướng Dẫn'],s=>B(s,()=>navigate(s)))+
 B('Đi bộ về trạm rồi về trấn',()=>{
  if(p.queue.length||p.pendingChoice||p.finale||p.scene!==null){notice='Cần kết thúc cảnh đang xem trước.';return}
  if(p.fight){if(!confirm('Rời trận để trở về trấn?'))return;turn('run');if(p.fight){notice='Cần 5 thể lực để chạy. Mau phòng thủ.';return}}
  if(p.realm){notice='Rời giới từ cổng hoặc đường trong giới.';return}if(maps[p.map].z)portal()
  panel='';navigate('')
 })+B('Về Màn Hình Chính',()=>{if(confirm('Bỏ tiến độ sau Điểm lưu gần nhất?'))home()})
}
const bookCard=parts=>'<span class="card">'+parts.join('')+'</span>',bookFlavor=x=>x.flavor&&x.flavor!==pendingText?cardLine(esc(x.flavor),cardTones.flavor,'fl'):''
function collection(v){
 if(screen==='Thống Kê')return statsView(v)
 if(screen==='Thành Tựu')return line(v.badges.length+' / '+achievements.length+' • Mỗi thành tựu thưởng một điểm đặc tính. Từ mốc 4 đến 19, mỗi thành tựu mở sớm một đặc tính phụ. Vẫn cần học nhánh trước.')+join(achievements,a=>row((v.badges.includes(a.id)?'◆ Đã nhận　':'◇　')+a.name))
 if(screen==='Thư Viện Hội Thoại')return line(v.pages.filter(id=>!dialogueById[id]?.disabled).length+' đoạn đã mở')+join(v.pages.filter(id=>dialogueById[id]&&!dialogueById[id].disabled),id=>{const a=dialogueById[id];return row(B(libraryAct(a)+' • '+pageTitle(a),()=>{openReplay(v,id)}))})
 const groups=[['Quái và trùm',[...monsters,...bosses]],['Đồ',[...bases,...gems,...runes,...specialItems]],['Độc bản',uniques],['Bộ',sets],['Bộ ấn',words],['Nhân vật',npcs]]
 const list=groups[filterBook][1].filter(x=>v.known.includes(x.id))
 return join(groups,([label],i)=>B(label,()=>filterBook=i,i===filterBook?'active':''))+line('Đã gặp '+list.length)+join(list,x=>{
  let info=x.brain!=null?families[x.f]+' • '+ai[x.brain]+' • '+resistanceInfo(x):
    x.job?x.job+' • '+maps[x.act*5].name+' • '+x.look:
    x.parts?bookCard([cardLine(x.parts.length+' món: '+x.parts.map(id=>baseOf({id}).name).join(' · '),itemTones.grey),setLines(x,setWorn(x.id)),cardLine(esc(x.build),''),bookFlavor(x)]):
    x.runes?bookCard([cardLine(types[x.t]+' • '+x.runes.map(id=>materials[id].name).join(' → '),itemTones.grey,'bs'),cardLine('Cường hoá +'+x.power,cardTones.mod),wordLines(x),bookFlavor(x)]):
    x.base?bookCard([cardLine(esc(baseOf({id:x.base}).name),itemTones.unique,'bs'),x.bonus?cardLine('Cường hoá +'+x.bonus,cardTones.mod):'',uniqueLines(x),bookFlavor(x)]):x.lv?'Cấp '+x.lv+' • '+stats[x.stat]+' '+x.req:x.motif?(x.use||x.name):detail(x)
  // Tên theo màu phẩm: độc bản và kết ngữ vàng đồng, bộ xanh lá, đồ nền trắng.
  const color=x.parts?itemTones.set:x.runes?itemTones.word:x.base?itemTones.unique:x.lv?itemTones.white:''
  return row((color?'<span class="qi" style="--q:'+color+'">'+art(x.id,'face')+'</span><b style="color:'+color+'">'+esc(x.name)+'</b>':art(x.id,'face')+x.name)+line(info))
 })
}
function screenContent(){
 switch(screen){
 case 'Tạm dừng':return pauseMenu()
 case 'Tải Bản Lưu':case 'Khởi Hành':return slotList(screen==='Khởi Hành')
 case 'Cài Đặt':return settings()
 case 'Nhiệm Vụ Ký':return ntJournal()+join(campaignQuests,q=>row(q.name+line(['Chưa nhận','Đang làm','Đã xong','Đã nhận thưởng'][p.quests[q.i]]+' • '+npcs.find(n=>n.id===q.npc).name)+(p.quests[q.i]>=2?line(choiceNote(q.i)||q.text):'')))
 case 'Hướng Dẫn':return H('Bắt đầu')+line('Gặp Ôn Lam để nhận nhiệm vụ ở Liễu Bi. Ra bến đò, lưu game rồi xuống đò đi Lô Hoa Lâm. Chọn Tìm để đến bia Liễu Bi. Mở Nhiệm vụ để đi thẳng đến nơi làm nhiệm vụ chính hoặc gặp người giao việc.')+
  line('Trước khi đánh, mở Kỹ năng để học chiêu. Nhặt được đồ, mở Hành trang rồi chạm vào món đó để so với đồ đang mặc. Ghé lò rèn để sửa, nâng cấp và xem công thức. Tìm Tử Vân ở dãy chợ để nhận việc phụ.')+
  H('Kỹ năng')+line('Chọn tối đa 3 chiêu từ các nhánh. Khi học chiêu mới, game sẽ xếp chiêu vào ô trống. Nếu cả 3 ô đều đầy, hãy đợi hết trận rồi chọn chiêu dự bị và bấm Thay chiêu. Nội tại không chiếm ô.')+
  line('Khi đủ cấp, dùng 1 điểm kỹ năng để học bậc đầu. Mỗi lần dùng chiêu thành công được 10 điểm kinh nghiệm cho chiêu đó, hoặc 20 điểm khi đánh trùm. Đòn nhiều nhát chỉ tính một lần. Khi thanh kinh nghiệm đầy, dùng 1 điểm kỹ năng để nâng bậc. Nội tại nhận kinh nghiệm khi phát huy tác dụng.')+
  line('Muốn đổi hướng, đến điểm lưu, chọn chiêu rồi bấm Hoàn điểm. Chiêu đó sẽ mất kinh nghiệm chiêu. Nhớ lưu game trước.')+
  line('Khi mở lớp ẩn, đến điểm lưu để chọn chuyển hẳn sang lớp đó, dùng cả hai lớp hoặc hợp chiêu. Nếu hợp chiêu, game giữ lớp gốc và trả điểm kỹ năng, nhưng chiêu đã hợp về bậc 1 và phải luyện lại.')+
  line('Một số chiêu ghép thành chuỗi khi cùng mang vào trận. Đánh đúng thứ tự tốn thêm năng lượng nhưng đòn kết mạnh hơn. Phòng thủ không làm đứt chuỗi.')+
  H('Chiến đấu')+line('Khi trùm chuẩn bị ra chiêu, đọc dòng chữ vàng rồi chọn Chống đòn hoặc tiếp tục đánh. Đỡ đòn giúp giảm sát thương và hồi năng lượng. Nếu né không kịp, đòn đánh sẽ gây đủ sát thương. Chiêu chống đòn riêng của lớp tốn năng lượng ngay cả khi thất bại. Nếu thành công, chỉ chiêu được báo trước bị chặn; độc đang ngấm và sát thương thụ động vẫn có tác dụng.')+
  line('Nhanh nhẹn giúp né đòn trực tiếp, còn khiên giúp đỡ đòn tốt hơn. Tỉ lệ trên nút chỉ áp dụng cho chiêu của con địch đang chọn, game tính riêng cho từng con. Từ cấp 3, dùng ấn cùng hệ mà địch yếu để phá khiên hoặc chặn hút máu.')+
  H('Chống đòn theo lớp nhân vật')+join(classResponses,(r,i)=>line(classes[i].name+' · '+r.name+': '+r.desc))+
  line('Nếu chuyển hẳn sang lớp ẩn, chiêu chống đòn sẽ đổi. Nếu dùng cả hai lớp hoặc hợp chiêu, chiêu chống đòn của lớp gốc vẫn giữ nguyên.')+
  H('Tin về ngươi')+line('Trùm ghi nhớ vũ khí và chiêu mà người chơi hay dùng. Trùm có Mưu Trí cao sẽ xem lại nhiều trận hơn. Trên mốc '+BB.intelBase+' sức đánh, cứ thêm 5 điểm thì địch được thêm 1 điểm kháng hoặc né. Phần tăng này không cộng dồn giữa các trận. Xem thông tin địch để biết chúng đã chuẩn bị gì.')+
  line('Sau khi né thành công, có thể chọn Đánh trả. Khi địch bị Yếu hệ, phần kháng nguyên tố mà nó học được từ những trận trước tạm thời mất tác dụng.')+
  line('Nếu địch miễn Độc nhưng yếu Băng, dùng ấn Băng trước. Trong '+BB.bare+' lượt Yếu hệ, địch nhận thêm '+BB.bareBonus+'% sát thương Độc thay vì miễn nhiễm.')+
  line('Nhanh nhẹn giúp né đòn, giáp giảm sát thương vật lý, còn khiên giúp chặn đòn. Đánh kép có thể nhân đôi sát thương, không cho thêm lượt. Đòn hiểm khi địch bị làm chậm không cộng dồn với chí mạng.')+
  H('Lưu game và khi chết')+line('Chỉ lưu được ở điểm lưu. Game không tự lưu. Chết sẽ quay về lần lưu gần nhất và mất những gì có sau đó. Huyết Tế vẫn giữ mức đã tích. Sinh tử: chết là xóa ô lưu.')+
  H('Điều khiển')+line('Nhật ký → Tuỳ chọn để tạm dừng. Chọn Tiếp tục để qua câu thoại. Trên máy tính, dùng Esc để tạm dừng, Tab để chọn và Enter để xác nhận.')+join(keyLabels,(s,i)=>row(cfg.keys[i].toUpperCase()+' • '+s))
 case 'Giới Thiệu':return H('Nghịch Tế Phá Môn')+line(bible.origin)+line('Trò chơi nhập vai theo lượt bằng tiếng Việt. Mã và kịch bản do Codex thực hiện. Minh họa do ChatGPT tạo riêng theo danh mục ảnh. Nhạc và âm thanh được tổng hợp ngay trong trình duyệt.')
 }
 const saves=slots().filter(x=>x.v),v=p||saves.find(x=>x.i===profile)?.v||saves[0]?.v
 return v?(!p?join(saves,x=>B('Ô '+(x.i+1)+' • '+esc(x.v.name),()=>profile=x.i,x.v===v?'active':'')):'')+collection(historyFor(v)):line('Tạo nhân vật để bắt đầu ghi chuyện cũ.')
}
function screenView(){
 return '<section class="codex"><div class="menuHead">'+B('Quay lại',goBack)+'<b>'+screen+'</b></div>'+line(notice)+screenContent()+'</section>'
}
document.addEventListener('change',e=>{
 if(e.target.id==='binding'&&e.target.value){rebind(e.target.value);render()}
})
document.addEventListener('input',e=>{
 const k=e.target.dataset.pref
 if(k){cfg[k]=Number(e.target.value);e.target.previousElementSibling.value=cfg[k];storeCfg()}
})
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='SELECT'||e.ctrlKey||e.altKey||e.metaKey||e.key==='F2')return
 const k=e.key.toLowerCase()
 if(bind>=0){
  e.preventDefault()
  if(/^[a-z0-9]$/.test(k)){let i=cfg.keys.indexOf(k);if(i>=0)cfg.keys[i]=cfg.keys[bind];cfg.keys[bind]=k;storeCfg()}
  bind=-1
 }else if(k==='escape'){goBack()}
 else if(e.target.tagName==='INPUT')return
 else if(currentPage()&&(!screen||replay)){
  if((k===' '||k==='arrowright')&&!showDialogue){e.preventDefault();if(!e.repeat)speechStep();return}
  if(k==='arrowleft'&&replay&&!showDialogue)advance(-1)
  else return
 }else if(['arrowup','arrowdown'].includes(k)){
  let list=[...document.querySelectorAll('button')],i=list.indexOf(document.activeElement)
  e.preventDefault();list[(i+(k==='arrowdown'?1:-1)+list.length)%list.length]?.focus();return
 }else if(!screen&&p&&!p.dead&&!loss&&!p.finale&&!p.pendingChoice&&p.scene===null){
  const i=cfg.keys.indexOf(k)
  if(i<0)return
  if(i<5)openPanel(keyLabels[i]);else{panel='';turn('pot',i-5)}
 }else return
 e.preventDefault();render()
})
setInterval(()=>{if(p&&!p.dead&&!loss&&!document.hidden&&!screen&&!replay){p.seconds++;if(!panel&&!p.pendingChoice&&!p.queue.length&&p.scene===null)bloodTick(1);const el=$('#progress');if(el)el.outerHTML=bellHud()}},1000)
storeCfg();render()

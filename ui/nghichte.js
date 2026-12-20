function bloodHud(){
 return '<div>'+bloodText()+' • '+p.nt.cores.length+'/9 lõi <meter min="0" max="'+NT.maxPower+'" value="'+danger()+'"></meter></div>'
}
function ntControls(){
 return (towerHere()?line(towerText(towerHere()))+(towerCanGuard()?B('Đánh toán canh tháp',towerGuard,'main'):''):'')+(coreHere()?B('Phá lõi tháp',breakCore,'main'):'')+
 (p.quests[41]===1?B(foes.b27.name+' • '+maps[19].name,realGate,atBell()&&[15,19].includes(p.map)?'main':'disabled'):'')+
 (atMark()?B('Lấy dấu hồi sinh đồng hành',collectMark):'')+B('Đồng hành',()=>openPanel('Đồng hành'))
}
function ntBranch(r,npc){
 if(!npc&&fusionSource()!=null)return hiddenChoices(r)
 if(r.branch)return line(secretNames[r.branch.h]+' • '+(r.branch.replace?'Chuyển lớp':r.branch.fusion?skillName(r.branch.fusion.i):'Song song'))
 if(r.pending!=null)return H(secretNames[r.pending])+join([false,true],v=>B(v?'Chuyển lớp':'Song song',()=>chooseHidden(npc,v)))
 const goals=['Phá lõi '+r.cores.length+'/'+NT.soloCores+' • '+(r.solo?'Đã':'Chưa')+' đơn đấu thắng trùm tự do cấp '+NT.high+' trở lên',
  (r.low?'Đã':'Chưa')+' thắng trùm cấp '+NT.high+' trở lên khi còn dưới '+NT.critical*100+'% máu',
  'Dấu vết trùm khác nhau '+r.traces.length+'/'+NT.traces,
  'Tháp tầng '+r.floor+'/'+NT.highFloor+' • '+(r.mobile?'Đã':'Chưa')+' hạ trùm cơ động']
 return join(secretNames,(name,h)=>row(name+' • '+goals[h]+
 (hiddenReady(r,h)?atBell()&&inTown()?B(ntTasks[(r.attempts[h]?6:2)+h].name+' • '+NT.trialTurns[h]+' lượt • '+NT.roll*100+'% mở nhánh',()=>{trial(h,npc);if(p.fight)panel=''}):line('Về điểm lưu trong trấn để thử sức.') :'')))
}
function hiddenChoices(r){
 const h=fusionSource(),name=secretNames[h],form=fusionForms[h]
 const choose=replace=>{
  if(!confirm(replace?'Chuyển hẳn sang '+name+'? Các chiêu cũ sẽ bị gỡ và hoàn điểm.':'Giữ lớp hiện tại và học thêm '+name+'? Sau này có thể hợp chiêu nhưng không thể chuyển hẳn.'))return
  chooseHidden(false,replace);panel='Kỹ năng'
 }
 const eligible=Object.keys(p.learn).map(Number).filter(canFuse)
 return H(name+(r.branch?' · Song song':' · Chọn hướng'))+
  (!r.branch?row('Chỉ dùng lớp ẩn. Hoàn toàn bộ điểm cũ, học sẵn chiêu đầu bậc 1.'+B('Chuyển lớp',()=>choose(true)))+
   row('Giữ lớp cũ, học thêm chiêu ẩn. Hai lớp dùng chung 3 ô.'+B('Dùng song song',()=>choose(false))):'')+
  H('Hợp chiêu · '+form.title)+line('Gắn '+skills[secretStart+h*6].name+' vào một đòn đã học. Giữ các chiêu thường khác, không dùng riêng bộ chiêu ẩn.')+
  line(form.text)+line('Trở về bậc 1 với 80% sức đòn và 0 EXP. Dùng thành công để luyện lại. Đầy thanh mới cộng được 1 điểm. Bậc 20 đạt 118%.')+
  line('Cần cấp '+fusionLevel+', một đòn gây sát thương bậc '+fusionRank+' và đứng ở điểm lưu.')+
  join(eligible,i=>B('Hợp '+skills[i].name+' · hoàn '+fusionRefund(i)+' điểm',()=>{
   if(!confirm('Hợp thành '+form.title+' · '+skills[i].name+' bậc 1? Hoàn '+fusionRefund(i)+' điểm. Không thể tách lại.'))return
   fuseSkill(i);panel='Kỹ năng'
  }))
}
function ntPanel(){
 const a=companion()
 let html=(p.merc?B('Lính • '+(p.merc.rest?'Gọi lính':'Cho lính nghỉ'),()=>p.merc.rest=!p.merc.rest):'')+H(p.activeClass||classes[p.c].name)+ntBranch(p.nt.record,false)
 if(!a)return html+(p.nt.lost?line(actorNames[p.nt.lost]+' • Sinh tử'):inTown()?H(ntTasks[0].name)+join(allies,([n,c],i)=>B(npcs[n].name+' • '+classes[c].name,()=>recruit(i))):'')
 html+=H(actorNames[a.id]+' • '+(a.record.branch?.replace?secretNames[a.record.branch.h]:classes[a.c].name)+' • Cấp '+a.lv)+line('Kinh nghiệm '+a.xp+' • Máu '+a.hp+'/'+maxAlly(a)+' • Năng lượng '+a.mp+'/'+NT.mana)
 if(a.dead)return html+line(ntTasks[11].text)+line('Dấu sinh lực '+Number(a.mark)+'/1 • '+maps[a.site[1]].name+' • '+p.nt.materials+'/'+NT.need)+(atBell()&&p.map===0&&a.mark&&p.nt.materials>=NT.need?B('Hồi sinh',treat):'')
 if(a.trip)return html+line('Đồng hành đang đi việc riêng, sẽ về sau '+a.trip+' trận.')
 html+=line('Kỹ năng • '+(a.record.branch?.replace?'':allyTech[a.c].join(' • '))+(a.record.branch?' • '+secretNames[a.record.branch.h]+' ×6':''))
 if(atBell())html+=(a.wound||a.hp<maxAlly(a)||a.mp<NT.mana?B('Chăm sóc đồng hành',treat):'')+B('Điều đi • '+ntTasks[10].name,dispatch)
 html+=ntBranch(a.record,true)
 return html+H('Trang bị')+join(seq(9,i=>a.eq[i]),(x,i)=>x?B((i+1)+' • '+esc(title(x)),()=>swapAlly(-1,i),'','color:'+itemColor(x)):line((i+1)+' • —'))+H('Hành trang')+join(p.bag,(x,i)=>isGear(x)&&x.known&&baseOf(x).slot<9&&baseOf(x).t!==15&&baseOf(x).lv<=a.lv?B(esc(title(x)),()=>swapAlly(i),'','color:'+itemColor(x)):'')
}
function ntJournal(){
 const r=p.nt.record
 const tasks=ntTasks.filter(q=>q.i===40||p.quests[q.i]||q.i===50&&companion()||q.i>=42&&q.i<50&&hiddenReady(r,(q.i-42)%4)&&trialID(r,(q.i-42)%4)===q.id)
 return join((p.nt.journal||[]).slice(-6).reverse(),id=>line(ntHooks[id]))+
  join(tasks,q=>row(q.name+line(['Chưa nhận','Đang làm','Đã xong','Đã nhận thưởng'][p.quests[q.i]])+(p.quests[q.i]<2?line(q.text):'')))+
  join(r.done.filter(id=>+id.slice(1)>51),id=>line(ntTasks[6+(+id.slice(1)-52)%4].name))
}
function ntBattle(f){
 const a=activePartner(),t=f.trial
 return arcStatus(f)+(a?line(actorNames[a.id]+' • Máu '+a.hp+'/'+maxAlly(a)+' • Năng lượng '+a.mp+'/'+NT.mana):'')+
 (t?line(secretNames[t.h]+' • '+f.turn+'/'+NT.trialTurns[t.h]+' lượt'+(t.h===1?' • '+Math.max(0,t.escort)+'/'+NT.escortLives+' • Phòng thủ ×'+NT.escortTurns:'')):'')
}
function arcStatus(f){
 const z=f.heroArc
 if(!z)return ''
 const labels={glint:'Né',scatter:'Phản xạ',shield:'Lá chắn',shell:'Phòng thủ',debt:'Bất tử',souls:'Linh thể',boost:'Cường hóa',giant:'Linh thể lớn',step:'Tăng né',mirror:'Phản toàn bộ'}
 const parts=Object.entries(z.time).filter(([id])=>id!=='souls'||z.souls).map(([id,n])=>
  labels[id]+(id==='souls'?' ×'+z.souls:id==='debt'?' +'+z.bank:id==='shield'?' '+z.shield:'')+' ('+n+')')
 if(z.crit)parts.push('Chí mạng')
 return parts.length?line(parts.join(' • ')):''
}

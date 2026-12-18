function bloodHud(){
 return '<div>Huyết Tế '+blood().toFixed(2)+' • '+(p.nt.closed?0:bloodRate())+'% • '+p.nt.cores.length+'/9 <meter min="0" max="'+NT.maxPower+'" value="'+danger()+'"></meter></div>'
}
function ntControls(){
 return (coreHere()?B('Phá lõi tháp',breakCore,'main'):'')+
 (p.quests[41]===1?B('q41 • '+foes.b27.name+' • '+maps[19].name,realGate,atBell()&&[15,19].includes(p.map)?'main':'disabled'):'')+
 (atMark()?B('Dấu sinh lực',collectMark):'')+B('Đồng hành',()=>openPanel('Đồng hành'))
}
function ntBranch(r,npc){
 if(r.branch)return line(secretNames[r.branch.h]+' • '+(r.branch.replace?'ĐỔI HẲN':'MERGE'))
 if(r.pending!=null)return H(secretNames[r.pending])+join([false,true],v=>B(v?'ĐỔI HẲN':'MERGE',()=>chooseHidden(npc,v)))
 return join(secretNames,(name,h)=>row(name+' • '+[r.cores.length+'/3 • '+Number(r.solo),Number(r.low),r.traces.length+'/3',r.floor+'/'+NT.highFloor+' • '+Number(r.mobile)][h]+
 (hiddenReady(r,h)?B(trialID(r,h)+' • '+ntTasks[(r.attempts[h]?6:2)+h].name+' • '+NT.trialTurns[h]+' lượt',()=>{trial(h,npc);if(p.fight)panel=''}):'')))
}
function ntPanel(){
 const a=companion()
 let html=(p.merc?B('Lính • '+(p.merc.rest?'Đồng hành':'Một mình'),()=>p.merc.rest=!p.merc.rest):'')+H(p.activeClass||classes[p.c].name)+ntBranch(p.nt.record,false)
 if(!a)return html+(p.nt.lost?line(actorNames[p.nt.lost]+' • Sinh tử'):inTown()?H('q40 • '+ntTasks[0].name)+join(allies,([n,c],i)=>B(npcs[n].name+' • '+classes[c].name,()=>recruit(i))):'')
 html+=H(actorNames[a.id]+' • '+(a.record.branch?.replace?secretNames[a.record.branch.h]:classes[a.c].name)+' • Cấp '+a.lv)+line('Kinh nghiệm '+a.xp+' • Máu '+a.hp+'/'+maxAlly(a)+' • Năng lượng '+a.mp+'/'+NT.mana)
 if(a.dead)return html+line('q51 • trọng thương • '+ntTasks[11].name)+line('Dấu sinh lực '+Number(a.mark)+'/1 • '+maps[a.site[1]].name+' • '+p.nt.materials+'/'+NT.need)+(atBell()&&a.mark&&p.nt.materials>=NT.need?B('Hồi sinh',treat):'')
 if(a.trip)return html+line('q50 • '+a.trip+' trận')
 html+=line('Kỹ năng • '+(a.record.branch?.replace?'':skills[a.c*27].name)+(a.record.branch?' • '+secretNames[a.record.branch.h]+' ×6':''))
 html+=B(a.rest?'Đồng hành':'Một mình',()=>a.rest=!a.rest)
 if(atBell())html+=(a.wound?B('Bị thương • Hồi phục',treat):'')+(!a.rest?B('q50 • Điều đi • '+ntTasks[10].name,dispatch):'')
 html+=ntBranch(a.record,true)
 return html+H('Trang bị')+join(seq(8,i=>a.eq[i]),(x,i)=>x?B((i+1)+' • '+esc(title(x)),()=>swapAlly(-1,i),'','color:'+itemColor(x)):line((i+1)+' • —'))+H('Túi')+join(p.bag,(x,i)=>isGear(x)&&x.known&&baseOf(x).slot<8&&baseOf(x).lv<=a.lv?B(esc(title(x)),()=>swapAlly(i),'','color:'+itemColor(x)):'')
}
function ntJournal(){
 const r=p.nt.record
 return join((p.nt.journal||[]).slice(-6).reverse(),id=>line(esc(id)+' • '+ntHooks[id]))+join(ntTasks.filter(q=>q.i===40||p.quests[q.i]||q.i===50&&companion()||q.i>=42&&q.i<50&&hiddenReady(r,(q.i-42)%4)&&trialID(r,(q.i-42)%4)===q.id),q=>row(q.id+' • '+q.name+line(['Chưa nhận','Đang làm','Đã xong','Đã nhận thưởng'][p.quests[q.i]])))+
 join(r.done.filter(id=>+id.slice(1)>51),id=>line(id+' • '+ntTasks[6+(+id.slice(1)-52)%4].name))
}
function ntBattle(f){
 const a=activePartner(),t=f.trial
 return arcStatus(f)+(a?line(actorNames[a.id]+' • Máu '+a.hp+'/'+maxAlly(a)+' • Năng lượng '+a.mp+'/'+NT.mana):'')+
 (t?line(t.id+' • '+f.turn+'/'+NT.trialTurns[t.h]+(t.h===1?' • '+Math.max(0,t.escort)+'/'+NT.escortLives+' • Thủ thế ×'+NT.escortTurns:'')):'')
}
function arcStatus(f){
 const z=f.heroArc
 if(!z)return ''
 const labels={glint:'Né',scatter:'Phản xạ',shield:'Lá chắn',shell:'Hộ thể',debt:'Bất tử',souls:'Linh thể',boost:'Cường hóa',giant:'Linh thể lớn',step:'Tăng né',mirror:'Phản toàn bộ'}
 const parts=Object.entries(z.time).filter(([id])=>id!=='souls'||z.souls).map(([id,n])=>
  labels[id]+(id==='souls'?' ×'+z.souls:id==='debt'?' +'+z.bank:id==='shield'?' '+z.shield:'')+' ('+n+')')
 if(z.crit)parts.push('Chí mạng')
 return parts.length?line(parts.join(' • ')):''
}

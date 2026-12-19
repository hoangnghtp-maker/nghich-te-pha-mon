// Combo, năng lượng, cơ chế địch, hàng đợi hiệu ứng. Hệ số lấy từ data/balance-build.js.
let fxq=[]
function fxPush(e){fxq.push(e);if(fxq.length>120)fxq.splice(0,fxq.length-120)}
const refDamage=L=>(BB.refAtk[0]+BB.refAtk[1]*L)*(BB.refMult[0]+BB.refMult[1]*Math.min(L,BB.refMult[2]))
const refLife=L=>BB.refLife[0]+BB.refLife[1]*L
// Hơn cấp quái: cấp kỹ năng cũng đồng bộ về cấp quái.
function syncRank(rank,f){return BB.sync&&f&&p.lv>f.L?Math.max(1,Math.ceil(rank*f.L/p.lv)):rank}
// --- Năng lượng ---
function skillShare(k){return k.secret!=null?k.cost*BB.secretShare:k.cost/100*skillNow(k,1).cost}
function comboPool(s){
 const b=p.nt.record.branch
 return combos.filter(c=>(c.secret!=null?b?.h===c.secret:!b?.replace&&c.cls===p.c)&&(!c.relic||s.relics.some(u=>u.id===c.relic))&&c.seq.every(i=>p.learn[i]))
}
function comboLimit(c,s){return c.seq.length-1+BB.comboSlack+Math.min(BB.holdCap,Math.max(0,s.mods[M.hold]))}
// Trả về chuỗi sẽ có nếu tung kỹ năng k lúc này.
function comboAfter(f,s,k){
 const z=f.combo
 if(z&&f.turn<=z.end){
  const ids=z.ids.filter(id=>comboById[id].seq[z.step]===k.i)
  if(ids.length)return {ids,step:z.step+1,end:z.end,at:z.step}
 }
 const ids=comboPool(s).filter(c=>c.seq[0]===k.i).map(c=>c.id)
 return ids.length?{ids,step:1,end:f.turn+Math.max(...ids.map(id=>comboLimit(comboById[id],s))),at:0}:null
}
function manaCost(k,f,s){
 const next=f?comboAfter(f,s,k):null,step=next?.at||0
 const extra=BB.comboCost[step]*(1-clamp(s.mods[M.comboCost],0,BB.comboCostCap)/100)
 return Math.max(1,Math.ceil(s.mpBase*skillShare(k)*(1+extra)*(1-clamp(s.mods[M.cost],-50,BB.costCap)/100)))
}
// Xác suất một đòn trúng xoá sạch tầng cuồng nộ: (tốc đánh / mốc theo cấp)^2.
function shedChance(s,f){return Math.min(1,(Math.max(0,s.mods[22])/(BB.shed[0]+BB.shed[1]*f.L))**2)}
function drainNeed(x,s){return Math.ceil(s.mpBase*BB.drain[x.tier||0]*(BB.drainLow+(1-BB.drainLow)*Math.min(1,(p.fight?.L||1)/BB.drainFull)))}
// Hệ số dốc đầu game cho cơ chế kiểm tra đồ.
function early(f){return BB.early[0]+(1-BB.early[0])*Math.min(1,((f?.L||1)-1)/(BB.early[1]-1))}
function sealCost(s){return Math.max(1,Math.ceil(s.mpBase*BB.sealShare))}
function comboEffect(c,s){
 const u=s.relics.find(u=>u.alter&&u.alter[0]===c.id)
 return u?u.alter[1]:c.effect
}
// Trạng thái combo cho giao diện: bước hiện tại, kỹ năng kế và năng lượng cần.
function comboView(f,s){
 const z=f.combo&&f.turn<=f.combo.end?f.combo:null
 return comboPool(s).map(c=>{
  const on=z?.ids.includes(c.id),step=on?z.step:0,k=skills[c.seq[step]]
  return {id:c.id,name:c.name,effect:comboEffects[comboEffect(c,s)],seq:c.seq,step,on,left:on?z.end-f.turn+1:0,next:k.i,cost:manaCost(k,on?f:{turn:f.turn,combo:null},s)}
 })
}
// --- Bậc địch: 0 thường, 1 tinh anh, 2 trùm, 3 trùm mạnh ---
function strongFight(kind,id){
 return ['tối thượng','q41'].includes(kind)||freeBosses.includes(id)||kind==='tháp'&&p.floor+1>=BB.towerStrong||kind==='giới'&&p.realm?.token.tier>=BB.realmStrong
}
function foeRotation(x){
 const m=foes[x.id]
 if(x.inert)return []
 if(m.boss)return m.rotation
 return [...m.mech,...(x.elite||[]).map(n=>eliteMechs[n]).filter(Boolean)]
}
function resFactor(s,el){
 if(el<0)return 1
 const r=s.res[el]
 return r>=0?1-r/100:1+Math.min(BB.negCap,-r*BB.neg)
}
// Những chiêu sẽ xảy ra ở lượt địch kế tiếp. Giao diện và người chơi đều thấy danh sách này.
function incoming(x,f){
 const m=foes[x.id],out=[]
 if(x.hp<=0)return out
 if(x.tell)out.push(x.tell)
 if(x.shield&&x.fuse)out.push('blast')
 if(x.bulwark>0&&x.fuse===1)out.push('bulwarkBlast')
 if(x.frenzy>=BB.frenzyMax)out.push('frenzyBurst')
 if(m.boss&&!x.phased&&x.hp<x.max*BT.phase)out.push('phase')
 if(m.brain===5&&!m.boss&&x.primed)out.push('boom')
 return out
}
const tellNames={blast:'Khiên sắp nổ',bulwarkBlast:'Khiên huyết sắp nổ',frenzyBurst:'Sắp bạo nộ',boom:'Sắp tự nổ',phase:mechs.phase.tell}
function tellText(id){return tellNames[id]||mechs[id].tell}
function planTell(x,f){
 const rot=foeRotation(x),P=BB.period[x.tier||0]
 x.tell=null;x.warn=false
 if(x.bulwark>0||x.fx.lock||!rot.length)return
 if((x.clock+1)%P===0){
  x.tell=rot[x.rot%rot.length]
  if(x.tell==='heavy'||x.tell==='stack')x.warn=true
 }
}
// Thực hiện chiêu đã báo. Trả về true nếu chiêu thay cho đòn thường.
function special(x,f,s,guard,hurt){
 const id=x.tell,m=foes[x.id],g=x.tier||0
 x.tell=null;x.rot++
 switch(id){
 case 'heal':
  if(x.fx.wound){log(m.name+' không hút được vì vết thương.');return true}
  hurt(Math.ceil(s.hp*BB.siphon[g]*(guard?.5:1)),-1,'Hút sinh lực')
  x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*BB.siphonHeal[g]));fxPush({t:'heal',unit:x.uid});return true
 case 'shield':x.shield=true;x.fuse=1;log(m.name+' dựng khiên '+elements[m.weak]+'. Phá ngay kẻo nổ.','#8fc7ff');return true
 case 'bulwark':x.bulwark=Math.ceil(x.max*BB.bulwark[g]*early(f));x.fuse=BB.bulwarkTurns;log(m.name+' dựng khiên huyết '+x.bulwark+'. Dồn sát thương!','#ff8fa8');return true
 case 'drain':{
  const need=drainNeed(x,s),short=Math.max(0,need-p.mp)
  p.mp=Math.max(0,p.mp-need)
  if(short)hurt(Math.ceil(s.hp*BB.backlash[g]*short/need),-1,'Phản phệ cạn năng lượng')
  else log(m.name+' rút '+need+' năng lượng.')
  return true}
 case 'breath':hurt(Math.ceil(s.hp*BB.breath*early(f)*resFactor(s,m.res)*(guard?BB.breathGuard:1)),m.res,'Hơi thở '+elements[m.res]);return true
 case 'reflect':return false
 }
 return false
}
// Hiệu ứng thụ động và ngòi nổ, chạy mỗi lượt địch trước khi hành động. Trả về true nếu đã dùng lượt.
function passives(x,f,s,guard,hurt){
 const m=foes[x.id],g=x.tier||0
 if(x.shield&&x.fuse){
  if(--x.fuse<=0){x.shield=false;x.broken=true;hurt(Math.ceil(s.hp*BB.blast[g]*(guard?.5:1)),m.weak,'Khiên nổ');return true}
 }
 if(x.bulwark>0){
  if(--x.fuse<=0){const n=x.bulwark;x.bulwark=0;x.hp=Math.min(x.max,x.hp+n);hurt(Math.ceil(s.hp*BB.bulwarkBlast*(guard?BB.breathGuard:1)),-1,'Khiên huyết nổ');return true}
  return false
 }
 if(!m.boss)return false
 if(m.passive.includes('aura')&&!x.fx.lock)hurt(Math.ceil(s.hp*BB.aura*early(f)*resFactor(s,m.res)),m.res,'Hệ khí '+elements[m.res])
 if(m.passive.includes('curse')&&!x.fx.lock)hurt(Math.ceil(s.hp*BB.curse*early(f)*(1-Math.min(BB.curseCut,s.life*BB.curseLeech+s.regen/s.hp*100*BB.curseRegen)/100)),-2,'Huyết chú')
 if(m.passive.includes('frenzy')){
  if(x.frenzy>=BB.frenzyMax){x.frenzy=0;hurt(Math.ceil(s.hp*BB.frenzyBurst*early(f)*(guard?BB.frenzyGuard:1)),-1,'Bạo nộ');return true}
  x.frenzy=(x.frenzy||0)+1
 }
 if(!x.phased&&x.hp<x.max*BT.phase){
  x.phased=true
  log(m.name+' đổi sang hệ '+elements[m.weak]+'.','#ff9d5c')
  if(m.summon&&f.es.filter(y=>y.hp>0).length<4){
   const y=enemy('e'+m.f,f.L);y.max=y.hp=Math.ceil(x.max*BB.addLife);y.atk=Math.ceil(y.atk*.5);y.healer=x.uid;y.uid=f.es.length;y.tier=0;y.clock=0;y.rot=0;y.inert=true
   f.es.push(y);log('Hộ vệ xuất hiện và hồi máu cho trùm. Hạ nó trước!','#ff9d5c')
  }
 }
 return false
}
// Danh sách trạng thái để vẽ biểu tượng. who: 'p' người chơi, 'a' đồng hành, số = chỉ số địch.
function statusList(who,f){
 const out=[],add=(key,n)=>{const s=statusByKey[key];if(s)out.push({id:s.id,n:n===true?'':n})}
 if(!f)return out
 if(who==='p'){
  for(const [k,v] of Object.entries(f.fx))add(k,v)
  if(f.flask)add('flask',f.flask)
  if(f.riposte)add('riposte',true)
  if(f.guardWard)add('ward',f.guardWard)
  if(f.combo&&f.turn<=f.combo.end)add('combo',f.combo.end-f.turn+1)
  const t=f.heroArc?.time||{}
  if(t.shell||t.shield||t.debt||t.mirror)add('hộ thể',t.shell||t.shield||t.debt||t.mirror)
  return out
 }
 if(who==='a'){
  const t=f.allyArc?.time||{}
  if(t.shell||t.shield||t.debt||t.mirror)add('hộ thể',t.shell||t.shield||t.debt||t.mirror)
  if(activePartner()?.wound)add('wound',true)
  return out
 }
 const x=f.es[who];if(!x)return out
 for(const [k,v] of Object.entries(x.fx))add(k,v)
 if(x.warn)add('warn',1)
 if(x.shield)add('shield',x.fuse||true)
 if(x.bulwark>0)add('bulwark',x.fuse)
 if(x.stacks)add('stacks',x.stacks)
 if(x.frenzy)add('frenzy',x.frenzy)
 if(x.tell==='reflect')add('reflect',1)
 if(foes[x.id].passive?.includes('curse'))add('curse',true)
 if(foes[x.id].passive?.includes('aura'))add('aura',true)
 for(const [name,key] of [['Cường lực','force'],['Miễn hệ','immune'],['Kết tinh','crystal'],['Tăng tốc','haste'],['Hút năng lượng','drainer']])if(x.elite?.includes(name))add(key,true)
 if(foes[x.id].immune&&!x.elite?.includes('Miễn hệ'))add('immune',true)
 return out
}
// Thông tin Bách Khoa: chỉ có sau lần gặp đầu.
function foeLore(m){
 return (m.immune?'Miễn ':'Kháng '+BT.resist+'% ')+elements[m.res]+' • Yếu '+elements[m.weak]+' • Cơ chế: '+m.mech.map(id=>mechs[id].name+' ('+mechs[id].answer+')').join('; ')+
 (m.boss?' • Kiểm tra build: '+checkNames[m.check]+' • Dưới 50% đổi sang '+elements[m.weak]+' • Rơi riêng: '+m.table.unique.map(id=>uniques[+id.slice(1)].name).join(', ')+', bộ '+setById[m.table.set].name+(m.table.essence?', '+materials[m.table.essence].name:''):'')
}

// --- Kỹ năng thường: số đang có hiệu lực, đọc thẳng từ data/skills.js ---
const learnedPts=i=>p?Math.min(20,p.learn[i]||0):0
// Cộng hưởng: dmg % mỗi điểm • dur +1 lượt mỗi n điểm • cost −n% mỗi điểm • hits +1 đòn mỗi n điểm • chance +n% mỗi điểm • cd −1 lượt khi đủ n điểm • eff +n% hiệu ứng phụ mỗi điểm.
function skillNow(k,rank){
 const r=Math.max(1,rank||0),sub=k.sub,sum=(t,f,only=()=>true)=>k.res.filter(x=>x.t===t&&only(x)).reduce((n,x)=>n+f(x,learnedPts(x.from)),0)
 const dmg=1+sum('dmg',(x,n)=>x.n*n)/100,eff=1+sum('eff',(x,n)=>x.n*n)/100
 const toMain=x=>!!x.main||sub.dur==null,step=(x,n)=>Math.floor(n/x.n)
 const o={dmg,pow:k.pow?Math.round((k.pow[0]+k.pow[1]*(r-1))*dmg):0,hits:(k.hits||1)+Math.min(BB.resHits,sum('hits',step)),
  cost:1-Math.min(BB.resCost,sum('cost',(x,n)=>x.n*n))/100,cd:Math.max(0,k.cd-sum('cd',(x,n)=>n>=x.n?1:0)),
  pet:k.pet?Math.round((k.pet[0]+k.pet[1]*(r-1))*dmg):0,heal:k.heal?Math.round((k.heal[0]+k.heal[1]*(r-1))*10)/10:0,
  bdur:k.dur!=null?k.dur+sum('dur',step,toMain):0,dur:sub.dur!=null?sub.dur+sum('dur',step,x=>!toMain(x)):0,
  chance:sub.chance!=null?Math.min(95,sub.chance+sum('chance',(x,n)=>x.n*n)):100,n:sub.n!=null?Math.round(sub.n*eff*10)/10:0,
  v:k.passive?Math.max(1,Math.floor((k.mods?k.mods[0][1]:k.hook[1])*r)):0}
 return o
}
const skillFill=(text,o)=>text.replace(/\{(\w+)\}/g,(_,key)=>o[key])
// Mô tả hiển thị: mọi dòng lấy từ dữ liệu của chính chiêu đó.
function skillLines(k,rank){
 const o=skillNow(k,rank)
 return {main:skillFill(k.a,o),sub:skillFill(k.sub.text,o),res:k.res.map(x=>x.text+' (đang có '+learnedPts(x.from)+' điểm).'),
  cd:o.cd}
}
// Dòng tiêu hao: số năng lượng thật theo bể hiện tại và số lượt hồi sau cộng hưởng và đồ.
function skillUse(k,rank,s){
 if(k.passive)return 'Nội tại • luôn có tác dụng khi đã học'
 const o=skillNow(k,rank),cd=o.cd>1?Math.max(1,o.cd-Math.min(BT.cdCap,s.mods[13])):o.cd
 return (elements[k.el]||'Vật lý')+' • '+manaCost(k,null,s)+' năng lượng • '+(cd?'hồi '+cd+' lượt':'không cần hồi')+(k.dual?' • cần hai vũ khí':'')
}
// Sức đánh ước lượng của một chiêu (% công cho cả lần dùng), cho bot và bảng so sánh.
function skillPower(k,rank){const o=skillNow(k,rank);return o.pow*o.hits+(k.pet&&!k.pow?o.pet*2:0)}
// Tổng nội tại đang học: cộng vào chỉ số (mods) và gom các luật riêng (pas) cho trận đánh.
function passiveSheet(mods){
 const pas={offhand:0,lowdmg:0,petdmg:0,offbleed:0,laststand:0,lowheal:0,clean:0,guardhit:0,killmp:0,guardmp:0,open:0,blockheal:0}
 for(const key in p.learn){
  const k=skills[key],r=Math.min(20,p.learn[key])
  if(!k||!k.passive||k.secret!=null||!r||Math.floor(k.i/27)!==p.c||p.nt?.record?.branch?.replace)continue
  const o=skillNow(k,r)
  if(k.mods)for(const [stat,per] of k.mods)mods[stat]+=Math.max(1,Math.floor(per*r))
  else pas[k.hook[0]]+=o.v
  if(k.sub.t==='mod')mods[k.sub.stat]+=Math.round(o.n)
  else pas[k.sub.t]+=k.sub.chance!=null?o.chance:o.n
 }
 return pas
}

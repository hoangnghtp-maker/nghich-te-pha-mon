function gapEffects(level){
 const d=p.lv-level,ratio=Math.min(1,d/BT.gap),loss=Math.min(BT.penalty,-d*BT.below)
 return {attack:d<0?1-loss:1+ratio*BT.above[0],avoid:d<0?-loss:ratio*BT.above[1],
 incoming:d<0?1+loss:1-ratio*BT.above[2],xp:d>=BT.fade?BT.lowXP:1}
}
function resistanceTax(){
 const act=maps[p.realm?currentRealm().map:p.map].act
 return BT.difficulty[p.diff]+Math.min(2,act)*BT.region+Math.max(0,(p.realm?.token.tier||0)-BT.high)*BT.realmRes
}
function rollBase(t){return roll(BT.beltChance)?bases[t*16+roll(16)]:bases[192+t]}
function modMin(a,b,r){return a.min+(a.i<8?b.tier+(r>=2?BT.rollBonus:0):0)}
function rankExtra(s,k){return Math.min(BT.rankCap,s.mods[16]+(k.secret==null?s.mods[17+p.c]:0))}
function eliteRoll(x){
 const pool=eliteNames.slice()
 x.elite=seq(1+roll(BT.eliteMax-Number(!!x.aff)),()=>pool.splice(roll(pool.length),1)[0])
 if(x.elite.includes('Cường lực'))x.atk=Math.ceil(x.atk*BT.force)
 if(x.elite.includes('Kết tinh'))x.hp=x.max=Math.ceil(x.max*BT.crystal)
}
function resistanceInfo(m,x){
 return (m.immune||x?.elite?.includes('Miễn hệ')?'Miễn ':'Kháng '+BT.resist+'% ')+elements[m.res]+' • Yếu '+elements[m.weak]+' • '+tacticsNames[m.pattern]+(m.boss?' • Dưới 50% đổi sang '+elements[m.weak]:'')
}
function nextPulse(x,f){return (f.turn+1)%BT.pulse===0&&!x.fx.lock}
function intent(x,f){
 const m=foes[x.id],names=['Cấm hồi hoặc khóa','Dùng ấn '+elements[m.weak],'Thủ hoặc đổi mục tiêu','Thủ để xóa tầng']
 const brain=m.boss?(m.brain+x.phase-1)%5:m.brain
 const plan=x.fx.lock?'Đánh thường':x.warn?'Đòn mạnh':brain===3&&f.es.length<4&&f.turn%BT.pulse===0?'Gọi viện binh':brain===4?'Chữa đồng đội bị thương':ai[brain]
 return 'Lượt tới • '+plan+' • '+resistanceInfo(m,x)+(x.elite?' • '+x.elite.join(' / '):'')+
 (x.shield?' • Khiên '+elements[m.weak]+' • Dùng ấn phá khiên':'')+
 (nextPulse(x,f)&&!(m.pattern===1&&(x.shield||x.broken))?' • Lượt tới '+tacticsNames[m.pattern]+' • '+names[m.pattern]:'')+
 (x.stacks?' • Tích lực ×'+x.stacks:'')+(x.warn?' • '+elements[x.phase>1?m.weak:m.res]+' • Thủ hoặc ngắt':'')+
 (m.brain===5&&!m.boss&&x.primed?' • Sắp nổ':'')
}
function converted(f,s,k,el){
 const u=s.relics.find(v=>v.convert!=null&&({0:!k,1:!!k,4:f.previous==='guard',9:f.previous==='pot'})[v.when])
 return u?.convert??el
}
function gearTrigger(f,s,x,k,el,crit){
 if(!s.relics.length)return 1
 const active=[!k&&!f.seal,!!k,el===foes[x.id].weak,x.warn,f.previous==='guard',p.hp<s.hp*BT.low,x.hp<x.max*BT.low,x.fx['nguyền'],crit,f.previous==='pot',(f.turn+1)%BT.repeat===0]
 let factor=1
 for(const u of s.relics){
  if(!active[u.when]||f.proc[u.reward])continue
  f.proc[u.reward]=true
  switch(u.reward){
   case 0:factor=BT.burst;break
   case 1:p.hp+=Math.ceil(s.hp*BT.restore);break
   case 2:p.mp+=BT.charge;break
   case 3:f.ward=true;break
   case 4:x.fx.wound=BT.wound;break
   case 5:tick(f.cd);break
  }
 }
 return factor
}
function strikeScale(f,s,x,k,el,crit){
 const m=foes[x.id],r=el!==m.res?el===m.weak?BT.weak:1:m.immune||x.elite?.includes('Miễn hệ')?0:1-Math.max(0,BT.resist-Math.min(BT.pierceCap,s.mods[14]))/100
 if(!r||x.shield&&el!==m.weak)return 0
 if(x.shield){x.shield=false;x.broken=true}
 if(s.mods[25]&&roll(100)<s.mods[25])x.fx.wound=BT.wound
 if(s.mods[26]&&roll(100)<Math.min(BT.stunCap,s.mods[26]))x.fx['choáng']=1
 let bonus=s.mods[el<0?31:27+el]+(x.warn?s.mods[15]:0)
 const fast=s.mods[22]&&roll(100)<Math.min(BT.echoCap,s.mods[22])
 return r*gearTrigger(f,s,x,k,el,crit)*(1+Math.min(BT.bonusCap,bonus)/100)*(fast?1+BT.extra:1)*f.gap.attack
}
function pulse(x,f,locked,guard){
 const m=foes[x.id]
 if(guard)x.stacks=0
 if(locked||f.turn%BT.pulse)return
 switch(m.pattern){
  case 0:if(!x.fx.wound)x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*BT.heal));break
  case 1:if(!x.broken)x.shield=true;break
  case 2:if(x.struck&&!guard)p.hp-=arcGuard(p,f,x,Math.ceil(calc().hp*BT.retaliate));break
  case 3:if(!guard)x.stacks=Math.min(BT.maxStacks,(x.stacks||0)+1)
 }
}
function incomingHit(x,f,s,el,big,guard,raw){
 const resist=el<0?1-Math.min(BT.armor,s.def/(s.def+BT.armorScale*f.L)*BT.armor):1-s.res[el]/100
 const factor=resist*f.gap.incoming*(1+(x.stacks||0)*BT.stack)*(x.elite?.includes('Tăng tốc')?BT.speed:1)
 const damage=big?s.hp*clamp(BT.heavy*factor,BT.minHeavy,BT.maxHeavy):raw*factor
 return Math.ceil(damage*(guard?BT.guard:1)*(f.ward?BT.ward:1))
}

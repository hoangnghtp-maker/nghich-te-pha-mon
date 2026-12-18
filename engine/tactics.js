function gapEffects(level){
 const d=p.lv-level,ratio=Math.min(1,d/BT.gap),loss=Math.min(BT.penalty,-d*BT.below)
 return {attack:d<0?1-loss:1+ratio*BT.above[0],avoid:d<0?-loss:ratio*BT.above[1],
 incoming:d<0?1+loss:1-ratio*BT.above[2],xp:d>=BT.fade?BT.lowXP:1}
}
function resistanceTax(){
 const act=maps[p.realm?currentRealm().map:p.map].act
 return BT.difficulty[p.diff]+Math.min(2,act)*BT.region+Math.max(0,(p.realm?.token.tier||0)-BT.high)*BT.realmRes
}
function rollBase(t){return roll(100)<BB.craftedBase&&basesByTier[t].length?pick(basesByTier[t]):roll(BT.beltChance)?bases[t*16+roll(16)]:bases[192+t]}
function modMin(a,b,r){return a.min+(a.i<8&&!a.flat?b.tier+(r>=2?BT.rollBonus:0):0)+(a.flat||a.stat===13||a.stat>=16&&a.stat<=21||a.stat===40?0:Math.min(p?.diff||0,2)*BB.rollDiff)+(a.stat>=8&&a.stat<=11?BB.rollRes[Math.min(p?.diff||0,2)]:0)}
function rankExtra(s,k){return Math.min(BT.rankCap,s.mods[16]+(k.secret==null?s.mods[17+p.c]:0))}
function eliteRoll(x){
 const pool=eliteNames.slice()
 x.elite=seq(1+roll(BT.eliteMax-Number(!!x.aff)),()=>pool.splice(roll(pool.length),1)[0])
 if(x.elite.includes('Cường lực'))x.atk=Math.ceil(x.atk*BT.force)
 if(x.elite.includes('Kết tinh'))x.hp=x.max=Math.ceil(x.max*BT.crystal)
}
function resistanceInfo(m,x){
 return (m.immune||x?.elite?.includes('Miễn hệ')?'Miễn ':'Kháng '+BT.resist+'% ')+elements[m.res]+' • Yếu '+elements[m.weak]+(m.boss?' • Dưới 50% đổi sang '+elements[m.weak]:'')
}
function intent(x,f){
 const m=foes[x.id],brain=m.boss?(m.brain+x.phase-1)%5:m.brain,next=incoming(x,f)
 const plan=next.length?next.map(id=>tellText(id)+' → '+(mechs[id]?.answer||'Thủ thế')).join(' • '):x.fx.lock?'Đánh thường':brain===4?'Chữa đồng đội bị thương':ai[brain]
 return 'Lượt tới • '+plan+' • '+resistanceInfo(m,x)+(x.elite?' • '+x.elite.join(' / '):'')+
 (x.shield?' • Khiên '+elements[m.weak]+' • Dùng ấn phá khiên':'')+(x.bulwark>0?' • Khiên huyết '+Math.ceil(x.bulwark)+' • nổ sau '+x.fuse+' lượt':'')+
 (x.stacks?' • Tích lực ×'+x.stacks:'')+(x.frenzy?' • Cuồng nộ ×'+x.frenzy:'')+(x.warn?' • '+elements[x.phase>1?m.weak:m.res]:'')+
 (m.passive?.includes('curse')?' • Huyết chú':'')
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
 const m=foes[x.id],r=el!==m.res?el===m.weak?BT.weak:1:x.fx.bare?1:(m.immune||x.elite?.includes('Miễn hệ'))&&!f.finishing?0:1-Math.max(0,BT.resist-Math.min(BT.pierceCap,s.mods[14]))/100
 if(!r||x.shield&&el!==m.weak)return 0
 if(x.shield){x.shield=false;x.fuse=0;x.broken=true}
 if(s.mods[25]&&roll(100)<s.mods[25])x.fx.wound=BT.wound
 if(s.mods[26]&&roll(100)<Math.min(BT.stunCap,s.mods[26]))x.fx['choáng']=1
 let bonus=s.mods[el<0?31:27+el]+(x.warn?s.mods[15]:0)+(el>=0?s.gemDamage[el]:0)
 const fast=s.mods[22]>0&&roll(100)<Math.min(BT.echoCap,s.mods[22])
 f.echo=!!fast
 return r*gearTrigger(f,s,x,k,el,crit)*(1+Math.min(BT.bonusCap,bonus)/100)*(fast?1+BT.extra:1)*f.gap.attack
}
function incomingHit(x,f,s,el,big,guard,raw){
 const resist=el<0?1-Math.min(BT.armor,s.def/(s.def+BT.armorScale*f.L)*BT.armor):resFactor(s,el)
 const factor=resist*f.gap.incoming*(1+(x.stacks||0)*BT.stack)*(x.elite?.includes('Tăng tốc')?BT.speed:1)
 const damage=big?s.hp*clamp(BB.heavy[x.tier||0]*factor,BT.minHeavy,BT.maxHeavy):raw*factor
 return Math.ceil(damage*(guard?BT.guard:1)*(f.ward?BT.ward:1))
}

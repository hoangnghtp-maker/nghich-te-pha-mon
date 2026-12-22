// Combo, năng lượng, cơ chế địch, hàng đợi hiệu ứng. Hệ số lấy từ data/balance-build.js.
let fxq=[]
function fxPush(e){fxq.push(e);if(fxq.length>120)fxq.splice(0,fxq.length-120)}
const refDamage=L=>(BB.refAtk[0]+BB.refAtk[1]*L)*(BB.refMult[0]+BB.refMult[1]*Math.min(L,BB.refMult[2]))
const refLife=L=>BB.refLife[0]+BB.refLife[1]*L
// Hơn cấp quái: cấp kỹ năng cũng đồng bộ về cấp quái.
function syncRank(rank,f){return BB.sync&&f&&p.lv>f.L?Math.max(1,Math.ceil(rank*f.L/p.lv)):rank}
// --- Năng lượng ---
function skillShare(k){return k.secret!=null?k.cost*BB.secretShare:k.cost/100}
function comboPool(s){
 const b=p.nt.record.branch
 return combos.filter(c=>(c.secret!=null?b?.h===c.secret:!b?.replace&&c.cls===p.c)&&(!c.relic||s.relics.some(u=>u.id===c.relic))&&c.seq.every(i=>equippedSkill(i)&&(!skills[i].dual||s.dual)))
}
function comboLimit(c,s){return c.seq.length-1+BB.comboSlack+Math.min(BB.holdCap,Math.max(0,s.mods[M.hold]))}
// Trả về chuỗi sẽ có nếu tung kỹ năng k lúc này.
function comboAfter(f,s,k){
 const z=f.combo
 if(z&&f.turn<=z.end){
  const ids=comboPool(s).filter(c=>z.ids.includes(c.id)&&c.seq[z.step]===k.i).map(c=>c.id)
  if(ids.length)return {ids,step:z.step+1,end:z.end,at:z.step}
 }
 const ids=comboPool(s).filter(c=>c.seq[0]===k.i).map(c=>c.id)
 return ids.length?{ids,step:1,end:f.turn+Math.max(...ids.map(id=>comboLimit(comboById[id],s))),at:0}:null
}
function manaCost(k,f,s,reduction=s.mods[M.cost]){
 const next=f?comboAfter(f,s,k):null,step=next?.at||0
 const extra=BB.comboCost[step]*(1-clamp(s.mods[M.comboCost],0,BB.comboCostCap)/100)
 return reducedCost(s.mpBase*skillShare(k)*(1+extra),reduction)
}
function reducedCost(raw,reduction){
 return Math.max(1,Math.min(Math.ceil(raw)-Number(reduction>0),Math.ceil(raw*(1-clamp(reduction,-50,BB.costCap)/100))))
}
// Xác suất một đòn trúng xoá sạch tầng cuồng nộ: (tốc đánh / mốc theo cấp)^2.
function shedChance(s,f){return Math.min(1,(Math.max(0,s.mods[22])/(BB.shed[0]+BB.shed[1]*f.L))**2)}
function drainNeed(x,s,brace=false){
 const full=Math.ceil(s.mpBase*BB.drain[x.tier||0]*(BB.drainLow+(1-BB.drainLow)*Math.min(1,(p.fight?.L||1)/BB.drainFull)))
 return brace&&foes[x.id].boss?Math.ceil(full/2):full
}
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
 if(x.inert||x.reinforcement)return []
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
const tellNames={blast:'Khiên sắp nổ',bulwarkBlast:'Khiên máu sắp nổ',frenzyBurst:'Sắp bạo nộ',boom:'Sắp tự nổ',phase:mechs.phase.tell}
function tellText(id){return tellNames[id]||mechs[id].tell}
function bossWit(x,f){
 return f.L+(x.tier===3?4:0)+(x.id==='b27'?4:0)
}
const reportLimit=5
const reportActions=['hit','skill','seal','guard','pot','support']
function validReports(list){
 return Array.isArray(list)&&list.length<=reportLimit&&new Set(list.map(r=>r?.id)).size===list.length&&list.every(r=>
  typeof r?.id==='string'&&foes[r.id]?.boss&&Array.isArray(r.actions)&&r.actions.length>0&&r.actions.length<=12&&
  (r.held==null||typeof r.held==='boolean')&&
  (r.spells==null||Array.isArray(r.spells)&&r.spells.length<=6&&r.spells.every(i=>Number.isInteger(i)&&skills[i]))&&
  (r.weapon==null||Number.isInteger(r.weapon)&&r.weapon>=0&&r.weapon<8)&&
  (r.strikes==null||Array.isArray(r.strikes)&&r.strikes.length<=12&&r.strikes.every(v=>
   Number.isInteger(v?.el)&&v.el>=-1&&v.el<elements.length&&Number.isSafeInteger(v.power)&&v.power>=0&&
   (v.base==null||Number.isInteger(v.base)&&bases[v.base]?.slot===0)&&
   (v.rank==null||Number.isInteger(v.rank)&&v.rank>0&&v.rank<=100)&&
   (v.spell==null||Number.isInteger(v.spell)&&skills[v.spell])))&&
  r.actions.every(a=>reportActions.includes(a)))
}
// One observation per choice, not per target or multi-hit. Use neutral power,
// so crits and the last boss's own resistance don't distort the next report.
function observeBoss(f,action,threat,k,s){
 const report=f.report
 if(!report||f.lostTurn||!reportActions.includes(action)||action==='pot')return
 if(threat&&(action==='guard'||action==='seal'||f.es.some(x=>{
  const counter=mechs[x.tell]?.counter
  return counter===action||counter==='strike'&&(action==='hit'||action==='skill')
 })))return
 report.actions.push(action)
 if(report.actions.length>12)report.actions.shift()
 if(action==='guard'||k&&!k.pow&&!k.min)return
 const el=action==='seal'?f.sealElement:converted(f,s,k,k?.el??-1)
 const bonus=s.mods[el<0?31:27+el]+(s.gemDamage[el]||0)
 const base=s.atk*(1+Math.min(BT.bonusCap,bonus)/100)*(1+clamp(s.mods[M.damage],-60,BB.damageCap)/100)
 // Compare growth rather than the innate multiplier of a slow, heavy skill.
 const rank=k?skillRank(k,s):null
 const rankGain=k?skillBase(k,s,rank)/Math.max(1,skillBase(k,s,1)):1
 const power=Math.max(0,Math.round(base*rankGain))
 const main=p.eq[0]?.dur?p.eq[0]:null
 report.weapon=main?baseOf(main).t:null
 report.strikes=[...(report.strikes||[]),{el,power,spell:k?.i??null,rank,base:main?+main.id.slice(1):null}].slice(-12)
}
function shareReport(f){
 const report=f.report
 if(!report?.actions.length)return
 const intel=p.nt.intel
 // A fresh report replaces the same scout's previous account.
 p.nt.intel=[report,...intel.filter(r=>r.id!==report.id)].slice(0,reportLimit)
 log(foes[report.id].name+' đã ghi lại cách ta đánh.')
}
function readReports(x,f){
 const wit=bossWit(x,f),depth=Math.min(reportLimit,1+Math.floor(wit/6))
 const reports=p.nt.intel.filter(r=>r.id!==x.id&&r.strikes?.length).slice(0,depth)
 const votes=new Map()
 for(const [i,r] of reports.entries()){
  for(const v of r.strikes){
   // Light physical weapons prompt footwork; heavy blows prompt armor.
   const weapon=bases[v.base]?.t??r.weapon
   const kind=v.el>=0?'res':[1,2,7].includes(weapon)?'armor':'evade'
   const key=kind+v.el
   if(!votes.has(key))votes.set(key,{kind,el:v.el,source:r.id,weapon,base:v.base,spell:v.spell,rank:v.rank,score:0,power:0})
   const vote=votes.get(key),weight=(depth-i)/Math.max(3,r.strikes.length)
   vote.score+=weight
   vote.power+=weight*v.power
  }
 }
 const best=[...votes.values()].sort((a,b)=>b.score-a.score)[0]
 if(!best)return null
 // Recompute from past attacks, never add a bonus for each battle.
 const points=Math.floor(Math.max(0,Math.round(best.power/best.score)-BB.intelBase)/5)
 return {...best,bonus:Math.min(points,BB.intelCap[best.kind])}
}
function intelText(v){
 const spell=v.spell!=null?skills[v.spell].name+(v.rank?' bậc '+v.rank:''):''
 const source=[bases[v.base]?.name||types[v.weapon],spell].filter(Boolean).join(' · ')||elements[v.el]||'Đòn thường'
 const stat=v.kind==='res'?'Kháng '+elements[v.el]:v.kind==='armor'?'Giảm sát thương vật lý':'Né đòn vật lý'
 return source+' → '+stat+' +'+v.bonus+'%'
}
function planTell(x,f){
 const rot=foeRotation(x),P=x.id==='b0'?3:BB.period[x.tier||0]
 x.tell=null;x.warn=false
 if(x.primed||x.bulwark>0||x.shield||x.frenzy>=BB.frenzyMax||x.fx.lock||!rot.length)return
 if(x.riposteNext){delete x.riposteNext;x.tell='reflect';return}
 if((x.clock+1)%P===0){
  x.tell=rot[x.rot%rot.length]
  const m=foes[x.id]
  if(!m.boss&&forestLesson()&&f.kind==='săn'&&!x.rot)x.tell='heavy'
  if(m.boss&&x.phase>1){
   const stage=m.signature[Math.min(x.phase,m.signature.length)-1]
   if(stage!==m.signature[0]&&stage!==x.unleashed){x.tell=stage;x.unleashed=stage}
   else if(x.tier===3&&x.tell===m.signature[0])x.tell=stage
  }
  if(x.tell==='heavy'||x.tell==='stack')x.warn=true
 }
}
function moveDamage(move,f,s){
 return Math.ceil(s.hp*move.hp/100*early(f))
}
function moveAnswer(move,m){
 return move.counter==='seal'?'Dùng ấn '+elements[m.weak]+' lên nó':move.answer
}
function bossThreat(x){
 if(!foes[x.id].boss||x.hp<=0||x.fx['choáng']||x.fx['đóng băng'])return null
 if(x.shield&&x.fuse)return 'blast'
 if(x.bulwark>0)return x.fuse===1?'bulwarkBlast':null
 if(x.frenzy>=BB.frenzyMax)return 'frenzyBurst'
 if(castLocked(x)||x.tell==='heal'&&x.fx.wound>1)return null
 return bossTells[x.tell]?x.tell:null
}
function classResponse(v=p){
 const branch=v.nt.record.branch
 return branch?.replace?hiddenResponses[branch.h]:classResponses[v.c]
}
function responseCost(s,reduction=s.mods[M.cost]){
 return reducedCost(s.mpBase*classResponse().cost,reduction)
}
function responseTrait(x){
 const b=baseOf(x)
 if(b.t===10)return responseGear[x.unique]||responseGear[x.word]||responseGear[x.id]||responseGear[b.art]
 return ({17:focusResponses,18:offeringResponses,19:quiverResponses})[b.t]?.[(b.art?baseOf({id:b.art}):b).tier/3]
}
function responseItem(action,tech=classResponse()){
 const x=p.eq[3]
 if(!x?.dur)return
 const type=baseOf(x).t
 if(type===10)return action==='guard'||action==='react'&&tech.id==='sanctuary'?x:null
 if(action!=='react'||type!==({barrier:17,revenant:18,pin:19})[tech.id])return
 if(type===19&&(!p.eq[0]?.dur||baseOf(p.eq[0]).t!==6))return
 return x
}
const shieldFocus=f=>f.fx['hộ thể']&&f.thorn&&p.learn[93]?5:0
function responseBonus(f,s){
 switch(classResponse().id){
  case 'parry':return Math.floor(s.a[0]/10)+(s.dual?7:0)
  case 'barrier':return Math.floor(s.a[3]/8)
  case 'revenant':return f.fx['triệu hồi']?12:0
  case 'sanctuary':return Math.floor(s.block/2)+(s.block?shieldFocus(f):0)
  case 'pin':return Math.floor(s.a[1]/10)+(p.eq[0]?.dur&&classes[4].fav.includes(baseOf(p.eq[0]).t)?7:0)
  default:return 0
 }
}
function defenseOdds(id,f,s){
 const kind=bossTells[id][0]
 const [guard,evade]={line:[84,65],wave:[76,27],magic:[44,32]}[kind]
 const odds={guard:Math.min(94,guard+Math.floor(s.block/3)+(s.block?shieldFocus(f):0)),
  evade:Math.min(88,evade+Math.floor(dodge(s,f.L)/3)),
  react:clamp(classResponse()[kind]+responseBonus(f,s),5,92)}
 if(f.partner&&f.kind==='trùm'&&towerHere()){
  odds.guard=Math.min(98,odds.guard+15)
  odds.evade=Math.min(98,odds.evade+15)
 }
 return odds
}
function resolveDefense(x,f,s,odds){
 const id=bossThreat(x)
 if(!id||f.lostTurn)return
 const action=f.previous,chance=(odds||defenseOdds(id,f,s))[action]
 if(!chance)return
 const success=roll(100)<chance,tech=classResponse()
 const text={guard:['Ta không đỡ vững','Đỡ vững'],evade:['Né hụt','Né được'],react:[tech.miss,tech.win]}[action][+success]
 const result=(id==='heavy'&&x.id==='b0'?'Húc':mechs[id]?.name||tellText(id))+' · '+text
 log(result)
 if(!mechs[id]?.counter||success&&action!=='guard')f.moveResult=[f.moveResult,result].filter(Boolean).join(' • ')
 if(success&&action==='evade'){arcDodge(p,f);f.riposte=true}
 if(success&&action==='evade')fxPush({t:'text',unit:'p',text:'Né'})
 if(success&&action==='react')fxPush({t:'response',unit:'p',target:x.uid,id:tech.id,text:tech.name})
 return {stop:success&&action!=='guard',brace:success&&action==='guard',text,
  scale:success?1:action==='react'?tech.failScale??1:action==='guard'&&id!=='drain'?1.35:1}
}
function shieldBlock(f,s){
 if(p.hp<=0)return []
 f.trigger[23]=true
 const hp=Math.min(s.hp-p.hp,Math.ceil(s.hp*s.pas.blockheal/100))
 const mp=Math.min(s.mp-p.mp,s.pas.blockmp)
 if(hp>0){p.hp+=hp;fxPush({t:'heal',unit:'p',n:hp})}
 if(mp>0){f.trigger.blockmp=true;p.mp+=mp}
 return [hp>0?'Thánh Thuẫn +'+hp+' máu':'',mp>0?'Thánh Kiếm +'+mp+' Năng lượng':''].filter(Boolean)
}
function responseHit(x,f,s,power){
 const cap=Math.ceil(x.max*BB.hitCap[x.tier===3?1:0])
 const n=Math.min(x.hp,cap,Math.ceil(s.atk*power/100*elementScale(s,x,-1)))
 if(n<=0||x.shield)return 0
 f.npcSolo=false
 x.hp-=n
 fxPush({t:'hit',unit:x.uid,n,el:-1})
 return n
}
function rewardGear(item,x,f,s){
 const effect=responseTrait(item),notes=[]
 if(baseOf(item).t===10)notes.push(...shieldBlock(f,s))
 if(effect.heal){
  const n=Math.min(s.hp-p.hp,Math.ceil(s.hp*effect.heal/100))
  if(n>0){p.hp+=n;fxPush({t:'heal',unit:'p',n})}
 }
 if(effect.mana)p.mp=Math.min(s.mp,p.mp+effect.mana)
 if(effect.cool)tick(f.cd)
 if(effect.hit)responseHit(x,f,s,effect.hit)
 if(effect.clean)delete f.fx[effect.clean]
 if(effect.riposte)f.riposte=true
 if(effect.ward)f.guardWard=Math.max(f.guardWard||0,effect.ward)
 if(effect.status)x.fx[effect.status]=Math.max(x.fx[effect.status]||0,effect.turns)
 if(item.unique==='u26')f.chargePaid=true
 notes.unshift(itemName(item)+' · '+effect.text)
 const result=notes.join(' • ')
 f.moveResult=[f.moveResult,result].filter(Boolean).join(' • ')
 log(result)
}
// Sau khi chiêu đã tiêu hao và trạng thái cũ đã giảm lượt.
function rewardResponse(x,f,s){
 switch(classResponse().id){
  case 'parry':{
   const n=responseHit(x,f,s,120)
   if(s.dual&&n&&x.hp>0)offhandStrike(x,f,s,n)
   break
  }
  case 'revenant':
   f.npcSolo=false
   f.pet=Math.max(f.fx['triệu hồi']?f.pet:0,s.atk*.3*(1+s.pas.petdmg/100)*xacDung(f))
   f.fx['triệu hồi']=Math.max(3,f.fx['triệu hồi']||0)
   break
  case 'sanctuary':f.guardWard=Math.max(1,f.guardWard||0);break
  case 'pin':
   x.fx.shred=Math.max(2,x.fx.shred||0)
   if(s.pas.guardmp&&p.mp<s.mp){
    p.mp=Math.min(s.mp,p.mp+Math.ceil(s.mp*s.pas.guardmp/100))
    f.trigger.guardmp=true
    f.moveResult+=' • Hoành Thương hồi khí'
   }
   break
  case 'disrupt':p.mp=Math.min(s.mp,p.mp+Math.ceil(s.mp*.2));break
  case 'blood':{
   const n=Math.min(s.hp-p.hp,Math.ceil(s.hp*.08))
   p.hp+=n
   if(n)fxPush({t:'heal',unit:'p',n})
   break
  }
  case 'soul':{
   const z=arc(f,p)
   z.atk=s.atk;z.souls=Math.min(3,z.souls+1);z.time.souls=3
   break
  }
  case 'mirror':arc(f,p).crit=true;break
 }
}
function breakChance(move){return move.counter==='seal'?85:move.counter==='rest'?72:80}
function signatureMove(move,x,f,s,guard,hurt){
 const m=foes[x.id],action=f.previous
 const brace=m.boss?x.defense?.brace:guard
 const attempt={guard:brace,rest:brace||action==='pot',hit:action==='hit'&&x.struck,strike:x.struck,
  seal:action==='seal'&&x.struck&&f.sealElement===m.weak}[move.counter]
 const countered=attempt&&(!m.boss||brace||roll(100)<breakChance(move))
 const calm=countered&&move===mechs.b4_0
 if(calm)x.frenzy=0
 const failed=x.defense&&!brace?x.defense.text:''
 const result=(failed?failed+'! ':'')+move.name+(calm?' bị phá. Manh Kỵ Sĩ mất hết cuồng nộ.':countered?' bị phá.':brace?' chỉ sượt qua.':' · '+movePrice[move.effect]+'.')
 log(result);f.moveResult=[f.moveResult,result].filter(Boolean).join(' • ')
 if(countered)return true
 const damage=moveDamage(move,f,s)
 f.bigHit=true
 hurt(guard?Math.ceil(damage/2):damage,-1,move.name,x)
 f.bigHit=false
 if(brace)return true
 switch(move.effect){
  case 'drain':case 'thirst':case 'sever':
   p.mp=Math.max(0,p.mp-Math.ceil(s.mp*({drain:.15,thirst:.25,sever:1}[move.effect])));break
  case 'hex':f.fx['nguyền']=2;break
  case 'bleed':f.fx.maim=2;f.maim=.035;break
  case 'poison':f.fx['độc']=1;break
  case 'burn':f.fx['cháy']=1;break
  case 'delay':for(const i of p.loadout)if(f.cd[i])f.cd[i]++;break
  case 'armor':x.bulwark=Math.ceil(x.max*.1);x.fuse=BB.bulwarkTurns;break
  case 'mend':case 'feast':
   if(!x.noHeal)x.hp=Math.min(x.max,x.hp+Math.ceil(move.effect==='mend'?x.max*.06:Math.min(damage,x.max*.08)))
   break
  case 'brood':summonGuard(x,f);break
  case 'flood':delete f.guardWard;delete f.fx['hào quang'];break
  case 'mirror':x.riposteNext=true;break
 }
 return true
}
// Thực hiện chiêu đã báo. Trả về true nếu chiêu thay cho đòn thường.
function breathDamage(x,f,s,guard){
 const force=x.id==='b0'?BB.bullBreath:BB.breath
 return Math.ceil(s.hp*force*early(f)*resFactor(s,foes[x.id].res)*(guard?BB.breathGuard:1))
}
function passiveDamage(x,f,s,elapsed=0){
 const m=foes[x.id],on=id=>!(x.fx.lock>elapsed)&&m.passive?.includes(id)
 const aura=on('aura')?Math.ceil(s.hp*BB.aura*early(f)*resFactor(s,m.res)):0
 const cut=Math.min(BB.curseCut,s.life*BB.curseLeech+s.regen/s.hp*100*BB.curseRegen)
 const curse=on('curse')?Math.ceil(s.hp*BB.curse*early(f)*(1-cut/100)):0
 return {aura,curse}
}
function manaRegen(s){
 return Math.ceil(s.mp*(BB.manaTurn+clamp(s.mods[M.regen],0,BB.regenCap)/100))
}
function drainLoss(x,s,short){
 return Math.ceil(s.hp*BB.backlash[x.tier||0]*Math.max(0,short)/drainNeed(x,s))
}
function castLocked(x){
 return !!x.fx.lock||(!x.protectedCast&&!x.fx.resolve&&(x.energy??100)<40)
}
function wardDamage(f,n){return f.guardWard?Math.ceil(n*BB.ward):n}
function reflectDamage(x,f,s){return wardDamage(f,Math.ceil(s.hp*BB.reflect[x.tier||0]))}
function forecastAttack(x,f,s){
 const m=foes[x.id],phase=m.boss?(x.hp<x.max*.33?3:x.hp<x.max*BT.phase?2:1):1
 const brain=castLocked(x)?0:m.boss?(m.brain+phase-1)%5:m.brain
 if(x.inert)return 'Không ra đòn'
 if(brain===5&&!m.boss&&!x.primed)return 'Lấy đà tự nổ'
 if(brain===3&&!m.boss&&!x.reinforcement&&!f.called&&f.es.length<4&&f.turn%3===0)return 'Gọi viện binh'
 if(brain===4&&f.es.some(y=>y!==x&&y.hp>0&&y.hp<y.max&&!y.fx.wound))return 'Chữa thương cho đồng đội'
 const el=phase>1?m.weak:brain===1?m.res:-1
 const fx=phase===3&&brain===4?{...f.fx,'nguyền':2}:f.fx
 const charging=foeRotation(x).includes('stack')
 const rage=!x.bulwark&&m.passive?.includes('frenzy')
 const range=g=>{
  const next={...x}
  if(charging)next.stacks=g?0:Math.min(BB.stackMax,(x.stacks||0)+1)
  if(rage)next.frenzy=(x.frenzy||0)+1
  const amount=(swing,crit)=>capMonsterHit(f,x,s,wardDamage(f,incomingHit(next,{...f,ward:false},s,el,false,g,attackPower(next,fx,x.fx.weaken,false,swing,crit,1))))
  return amount(1-BB.swing,false)+'–'+amount(1+BB.swing,true)
 }
 return 'Đòn '+(el<0?'vật lý':'hệ '+elements[el])+': trúng thì mất khoảng '+range(false)+' máu ('+range(true)+' nếu phòng thủ, đã tính chí mạng) • tỉ lệ né '+dodge(s,f.L,brain===2)+'% • tỉ lệ chặn '+s.block+'%'
}
function forecastHit(x,f,s){
 if(x.hp<=0)return ''
 if(x.fx['choáng']||x.fx['đóng băng'])return 'Địch mất lượt'
 const m=foes[x.id],{aura,curse}=passiveDamage(x,f,s,1)
 const el=m.boss&&x.hp<x.max*BT.phase?m.weak:m.res
 const ward=n=>capMonsterHit(f,x,s,wardDamage(f,n))
 const extra=x.shield||x.bulwark?0:ward(aura)+ward(curse)
 const passive=extra?' • ta mất thêm '+extra+' máu do '+(aura?'hào quang nguyên tố':'nguyền máu'):''
 let label='',hit
 if(x.shield){
  label='Khiên sắp nổ • '+(p.lv>=3?'phá bằng ấn '+elements[m.weak]:'phòng thủ')
  hit=g=>Math.ceil(s.hp*BB.blast[x.tier]*(g?.5:1))
 }else if(x.bulwark){
  if(x.fuse>1)return 'Còn '+x.fuse+' lượt để phá khiên máu ('+Math.ceil(x.bulwark)+'). Địch vẫn ra đòn.'
  label='Khiên máu sắp nổ'
  hit=g=>Math.ceil(s.hp*BB.bulwarkBlast*(g?BB.breathGuard:1))
 }else if(x.frenzy>=BB.frenzyMax){
  label='Bạo nộ'
  hit=g=>Math.ceil(s.hp*BB.frenzyBurst*early(f)*(g?BB.frenzyGuard:1))
 }else if(castLocked(x)){
  return 'Địch đang bị khóa chiêu nên chỉ đánh thường'+passive
 }else if(mechs[x.tell]?.counter){
  const move=mechs[x.tell],dmg=moveDamage(move,f,s)
  const answer=moveAnswer(move,m),plain=answer.charAt(0).toLowerCase()+answer.slice(1)
  const guarded=['guard','rest'].includes(move.counter)?0:ward(Math.ceil(dmg/2))
  return move.name+': '+plain+' để phá'+(move===mechs.b4_0?' và xóa cuồng nộ':'')+'. Nếu không phá được: ta mất '+ward(dmg)+' máu ('+guarded+' nếu đang phòng thủ), '+movePrice[move.effect]+passive+'.'
 }else if(x.tell==='reflect'){
  return 'Nếu đánh trúng, ta sẽ bị phản đòn và mất thêm '+capMonsterHit(f,x,s,reflectDamage(x,f,s))+' máu. Phòng thủ để tránh phản đòn'+passive
 }else if(x.tell==='heavy'){
  label=(m.id==='b0'?'Húc':'Đòn lớn')+' • '+elements[el]
  hit=g=>{
   const next=foeRotation(x).includes('stack')?{...x,stacks:g?0:Math.min(BB.stackMax,(x.stacks||0)+1)}:x
   return incomingHit(next,{...f,ward:false},s,el,true,g,0)
  }
 }else if(x.tell==='breath'){
  label='Hơi thở '+elements[m.res]
  hit=g=>breathDamage(x,f,s,g)
 }else if(x.tell==='heal'){
  if(x.fx.wound>1)return 'Địch bị thương, không thể hút sinh lực'+passive
  label='Hút sinh lực'+(p.lv>=3?' • ngắt bằng ấn '+elements[m.weak]:'')
  hit=g=>Math.ceil(s.hp*BB.siphon[x.tier]*(g?.5:1))
 }else if(x.tell==='stack'){
  const next=Math.min(BB.stackMax,(x.stacks||0)+1)
  const n=incomingHit({...x,stacks:0},{...f,ward:false},s,el,true,false,0)
  return 'Tích lực: ta mất khoảng '+(ward(Math.ceil(n*next/BB.stackMax))+extra)+' máu ('+extra+' nếu phòng thủ'+(m.boss?' và đỡ vững':'')+'). Đỡ đòn để làm nó mất phần sức đã dồn.'
 }else if(x.tell==='drain'){
  const need=drainNeed(x,s)
  label='Địch sắp rút '+need+' năng lượng, ta còn '+p.mp
  hit=g=>{
   const cost=drainNeed(x,s,g)
   return drainLoss(x,s,cost-Math.min(s.mp,p.mp+manaRegen(s)+Math.ceil(s.mp*(g?BB.manaGuard+s.pas.guardmp/100:BB.manaHit))))
  }
 }else if(x.primed){
  const range=g=>{
   const amount=(swing,crit)=>ward(incomingHit(x,{...f,ward:false},s,-1,false,g,attackPower(x,f.fx,x.fx.weaken,true,swing,crit,1)))
   return amount(1-BB.swing,false)+'–'+amount(1+BB.swing,true)
  }
  return 'Tự nổ: không thể né hay chặn. Ta mất khoảng '+range(false)+' máu ('+range(true)+' nếu phòng thủ).'
 }else if(x.tell)return tellText(x.tell)+' • '+mechs[x.tell].answer+passive
 else if(m.immune&&!x.fx.bare&&p.lv>=3)return 'Địch không nhận sát thương hệ '+elements[m.res]+'. Dùng ấn '+elements[m.weak]+' để phá lớp bảo vệ'+passive
 else return extra?'Đòn thường'+passive:''
 const total=g=>ward(hit(g))+extra
 return label+(m.boss?'':' • Không thể né')+' • Ta mất khoảng '+total(false)+' máu ('+total(true)+' nếu phòng thủ'+(m.boss?' và đỡ vững':'')+')'+(extra?' (đã tính '+extra+' máu mất thêm)':'')
}
function special(x,f,s,guard,hurt){
 const id=x.tell,m=foes[x.id],g=x.tier||0
 x.tell=null;x.rot++
 if(mechs[id]?.counter)return signatureMove(mechs[id],x,f,s,guard,hurt)
 switch(id){
 case 'heal':
  if(x.fx.wound){log(m.name+' đang bị thương nên không hút được máu.');return true}
  hurt(Math.ceil(s.hp*BB.siphon[g]*(guard?.5:1)),-1,'Hút sinh lực')
  x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*BB.siphonHeal[g]));fxPush({t:'heal',unit:x.uid});return true
 case 'shield':x.shield=true;x.fuse=1;log(m.name+' dựng khiên '+elements[m.weak]+'. Phá ngay kẻo nổ.','#8fc7ff');return true
 case 'bulwark':x.bulwark=Math.ceil(x.max*BB.bulwark[g]*early(f));x.fuse=BB.bulwarkTurns;log(m.name+' dựng khiên máu '+x.bulwark+'. Đánh mạnh để phá khiên!','#ff8fa8');return true
 case 'drain':{
  const need=drainNeed(x,s,x.defense?.brace),short=Math.max(0,need-p.mp)
  p.mp=Math.max(0,p.mp-need)
  if(short)hurt(drainLoss(x,s,short),-1,'Đòn rút năng lượng khi ta đã cạn sức')
  else log(m.name+' rút '+need+' năng lượng.')
  return true}
 case 'breath':hurt(breathDamage(x,f,s,guard),m.res,'Hơi thở '+elements[m.res]);return true
 case 'reflect':return false
 }
 return false
}
// Hiệu ứng thụ động và ngòi nổ, chạy mỗi lượt địch trước khi hành động. Trả về true nếu đã dùng lượt.
function passives(x,f,s,guard,hurt,skillHurt=hurt){
 const m=foes[x.id],g=x.tier||0
 const burst=(n,el,name)=>{if(!x.defense?.stop)skillHurt(n,el,name)}
 if(x.shield&&x.fuse){
  if(--x.fuse<=0){x.shield=false;x.broken=true;burst(Math.ceil(s.hp*BB.blast[g]*(guard?.5:1)),m.weak,'Khiên nổ');return true}
 }
 if(x.bulwark>0){
  if(--x.fuse<=0){const n=x.bulwark;x.bulwark=0;x.hp=Math.min(x.max,x.hp+n);burst(Math.ceil(s.hp*BB.bulwarkBlast*(guard?BB.breathGuard:1)),-1,'Khiên máu nổ');return true}
  return false
 }
 if(!m.boss)return false
 const {aura,curse}=passiveDamage(x,f,s)
 if(aura)hurt(aura,m.res,'Hào quang nguyên tố '+elements[m.res])
 if(curse)hurt(curse,-2,'Nguyền máu')
 if(m.passive.includes('frenzy')){
  if(x.frenzy>=BB.frenzyMax){x.frenzy=0;burst(Math.ceil(s.hp*BB.frenzyBurst*early(f)*(guard?BB.frenzyGuard:1)),-1,'Bạo nộ');return true}
  x.frenzy=(x.frenzy||0)+1
 }
 if(!x.phased&&x.hp<x.max*BT.phase){
  x.phased=true
  log(m.name+' đổi sang hệ '+elements[m.weak]+'.','#ff9d5c')
  if(m.summon)summonGuard(x,f)
 }
 return false
}
function summonGuard(x,f){
 if(f.es.filter(y=>y.hp>0).length>=4||f.es.some(y=>y.hp>0&&y.healer===x.uid))return
 const y=enemy('e'+foes[x.id].f,f.L)
 y.max=y.hp=Math.ceil(x.max*BB.addLife);y.atk=Math.ceil(y.atk*.5)
 y.healer=x.uid;y.uid=f.es.length;y.inert=true
 f.es.push(y);log('Hộ vệ xuất hiện và hồi máu cho trùm. Hạ nó trước!','#ff9d5c')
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
 for(const [name,key] of [['Cường lực','force'],['Kết tinh','crystal'],['Tăng tốc','haste'],['Hấp năng','drainer']])if(x.elite?.includes(name))add(key,true)
 if(!x.fx.bare&&(foes[x.id].immune||x.elite?.includes('Miễn hệ')))add('immune',true)
 return out
}
// Thông tin Bách Khoa: chỉ có sau lần gặp đầu.
function foeLore(m){
 return (m.immune?'Miễn ':'Kháng '+BT.resist+'% ')+elements[m.res]+' • Yếu '+elements[m.weak]+' • Cơ chế: '+m.mech.map(id=>mechs[id].name+' ('+mechs[id].answer+')').join('; ')+
 (m.boss?' • Cách đánh: '+checkNames[m.check]+' • Đổi sang hệ '+elements[m.weak]+' khi còn dưới 50% máu • Đồ chỉ trùm này rơi: '+m.table.unique.map(id=>uniques[+id.slice(1)].name).join(', ')+', bộ '+setById[m.table.set].name+(m.table.essence?', '+materials[m.table.essence].name:''):'')
}

// --- Kỹ năng thường: số đang có hiệu lực, đọc thẳng từ data/skills.js ---
function skillNow(k,rank){
 const r=Math.max(1,rank||0),sub=k.sub||{}
 const at=pair=>pair?pair[0]+pair[1]*(r-1):0
 return {pow:Math.round(at(k.pow)),hits:k.hits||1,cd:k.cd,
  pet:Math.round(at(k.pet)),heal:Math.round(at(k.heal)*10)/10,
  bdur:k.dur||0,dur:sub.dur||0,chance:sub.chance??100,n:(sub.n||0)+(k.thornStep||0)*(r-1),
  v:k.passive?Math.floor((k.mods?.[0][1]??k.hook?.[1]??0)*r):0}
}
const skillFill=(text,o)=>text.replace(/\{(\w+)\}/g,(_,key)=>o[key])
// Mô tả hiển thị: mọi dòng lấy từ dữ liệu của chính chiêu đó.
function skillLines(k,rank){
 if(k.secret!=null)return {main:k.description,sub:'',cd:k.cd}
 const o=skillNow(k,rank)
 if(k.pow)o.pow=Math.round(o.pow*BB.classPower[Math.floor(k.i/27)]*fusionPower(k,rank))
 const sub=k.gear==null?skillFill(k.sub?.text||'',o):'Cần '+(k.gear==='dual'?'hai vũ khí':types[k.gear].toLowerCase())+' còn bền.'
 return {main:skillFill(k.a,o),sub,cd:o.cd}
}
function skillGear(k,eq=p.eq){
 return k.gear==null||(k.gear==='dual'?dualWield(eq):[eq[0],eq[3]].some(x=>x?.dur&&baseOf(x).t===k.gear))
}
function skillCooldown(k,s){
 return k.cd?Math.max(1,k.cd-Math.min(BT.cdCap,s.mods[13])):0
}
function skillUse(k,rank,s){
 if(k.passive)return 'Nội tại'+(!skillGear(k)?' • thiếu trang bị':p.learn[k.i]?' • đang dùng':' • tự kích hoạt')
 const cd=skillCooldown(k,s)
 return (elements[k.el]||'Vật lý')+' • '+manaCost(k,p.fight,s)+' năng lượng • '+(cd?'chờ '+cd+' lượt để dùng lại':'dùng lại được ngay')+(k.dual?' • cần hai vũ khí':'')
}
function skillRank(k,s,n=p.learn[k.i]||1){
 if(k.passive&&k.secret==null||k.cap===1)return n
 const r=syncRank(n,p.fight)+rankExtra(s,k)
 return fusionOf(k.i)?Math.min(n,r):r
}
// Đòn đầu lên địch trung tính, chưa tính trạng thái, chí mạng hoặc hiệu ứng kích hoạt.
function skillBase(k,s,rank){
 const el=converted(p.fight||{},s,k,k.el)
 const bonus=s.mods[el<0?31:27+el]+(el<0?0:s.gemDamage[el])
 const factor=k.secret!=null?scaleRank(k.min,k.max,rank)*BB.branchPower[k.secret]:skillNow(k,rank).pow/100*BB.classPower[p.c]*fusionPower(k,rank)
 return Math.ceil(s.atk*factor*(1+Math.min(BT.bonusCap,bonus)/100)*(1+clamp(s.mods[M.damage],-60,BB.damageCap)/100))
}
function skillInfo(k,s){
 const n=p.learn[k.i]||0,r=skillRank(k,s),pos=p.loadout.indexOf(k.i)
 const title=skillName(k.i)+' · '+n+'/'+(k.cap||20)+(n&&r!==n?' (hiệu lực '+r+')':'')
 const state=p.lv<k.level?'Mở ở cấp '+k.level:pos>=0?'Ô '+(pos+1):!n?'Chưa học':k.passive?'':'Dự bị'
 const t=skillLines(k,r)
 const lines=[[title,'nm'],[[state,skillUse(k,r,s)].filter(Boolean).join(' • '),p.lv<k.level||!skillGear(k)?'no':'ty'],[t.main]]
 if(t.sub)lines.push([t.sub])
 if(n&&n<(k.cap||20))lines.splice(1,0,['Kinh nghiệm chiêu · '+masteryText(k.i)+(masteryReady(k.i)?' · cần 1 điểm':' · '+(k.passive?'tự luyện khi có tác dụng':'dùng thành công để luyện')),masteryReady(k.i)?'on':'ty'])
 if(fusionOf(k.i))lines.push([fusionForms[p.nt.record.branch.h].text,'on'])
 if(!k.passive&&(k.pow||k.min)){
  const now=skillBase(k,s,r),next=n&&n<(k.cap||20)&&!p.fight?skillBase(k,s,skillRank(k,s,n+1)):now
  lines.push(['Đòn đầu: '+now+(next!==now?' → '+next+' ở bậc '+(n+1):'')+' (cùng cấp, không kháng)','on'])
 }else if(n&&n<20&&!p.fight&&k.secret==null){
  const a=skillNow(k,r),b=skillNow(k,r+1)
  const change=k.passive?'':k.heal?'Hồi máu '+a.heal+'% → '+b.heal+'%':'Phản đòn '+a.n+'% → '+b.n+'%'
  lines.push(['Bậc '+(n+1)+': '+(change||skillFill(k.a,b).replace(/^Nội tại\. /,'')),'on'])
 }
 const l=skillLinks.find(l=>l.from===k.i||l.to.includes(k.i))
 if(l){
  const route=l.from===k.i?'Có thể đánh tiếp bằng '+l.to.map(skillName).join(' hoặc '):'Dùng sau '+skillName(l.from)
  lines.push([route+' trong 2 lượt: '+l.text,linkReady(p.fight,k.i)?'on':'ty'])
 }
 if(!k.passive)for(const c of comboPool(s).filter(c=>c.seq.includes(k.i))){
  lines.push([c.seq.map(i=>skills[i].name).join(' → ')+': '+comboEffects[comboEffect(c,s)],'ty'])
 }
 return lines
}
// Tổng nội tại đang học: cộng vào chỉ số (mods) và gom các luật riêng (pas) cho trận đánh.
function passiveSheet(mods,eq){
 const pas={offhand:0,lowdmg:0,petdmg:0,offbleed:0,laststand:0,lowheal:0,clean:0,guardhit:0,killmp:0,guardmp:0,open:0,blockheal:0,blockmp:0,offmana:0,petheal:0,petmana:0}
 for(const key in p.learn){
  const k=skills[key],r=Math.min(20,p.learn[key])
  if(!k?.passive||k.secret!=null||!r||!allowedSkill(k.i)||!skillGear(k,eq))continue
  const o=skillNow(k,r)
  if(k.mods)for(const [stat,per] of k.mods)mods[stat]+=Math.max(1,Math.floor(per*r))
  else pas[k.hook[0]]+=o.v
  if(k.gear!=null)continue
  if(k.sub.t==='mod')mods[k.sub.stat]+=Math.round(o.n)
  else pas[k.sub.t]+=k.sub.chance!=null?o.chance:o.n
 }
 return pas
}

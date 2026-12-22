let sound=()=>{},float=()=>{},arcStats=null
function enemy(id,L,aff='',tier){
let e=foes[id],g=tier??(e.boss?2:aff?1:0),cyc=1+.12*p.cycle
let max=Math.ceil(refDamage(L)*BB.turns[g]*(aff==='Cường tráng'?1.25:1)*cyc)
let atk=Math.ceil(refLife(L)*BB.chip[g]*cyc*(e.boss?BB.checkForce[e.check]:1))
if(id==='b0'&&L===2){max=Math.ceil(BB.bullLife*cyc);atk=Math.ceil(BB.bullAttack*cyc)}
if(!g){
 const lesson=L===1&&forestLesson()
 const life=lesson?BB.forestLife:refDamage(L)*(BB.turns[0]+BB.mobGrowth*Math.min(12,L))
 const spread=lesson?BB.forestSpread:BB.mobSpread
 if(lesson)atk=Math.ceil(refLife(L)*BB.forestChip*cyc)
 max=Math.ceil(life*(1+spread*(2*Math.random()-1))*cyc)
}
return {id,max,hp:max,aff,atk,fx:{},phase:1,warn:false,tier:g,clock:0,rot:0}
}
function forestLesson(){return p.map===1&&p.lv<3&&!p.diff&&!p.realm&&p.den===null}
function earlyHunt(f){return f.kind==='săn'&&(p.map===0||p.map===1)}
function normalMonster(x){return x.tier===0&&!foes[x.id].boss}
function capMonsterHit(f,x,s,n){
return earlyHunt(f)&&normalMonster(x)?Math.min(n,Math.floor(s.hp*.4)):n
}
function start(ids,kind,l=maps[p.map].level){
if(p.fight||p.dead||loss)return
p.battles++
if(kind==='trùm'&&ids[0]==='b0'&&p.quests[2]===1)bloodTick(0,'q2')
if(maps[p.map].z||p.realm)p.at='đường'
if(kind==='q41'||kind==='tháp')l=l*BT.trialCap[p.diff]/NT.gateLevel
let L=Math.ceil(l)+(['tháp','q41','tối thượng'].includes(kind)?0:p.diff*BT.areaStep),elite=kind==='săn'&&!forestLesson()&&roll(4)===0
L=Math.min(L,BB.foeCap)
const floor=p.floor+1,towerTier=kind!=='tháp'?0:floor>=BB.towerStrong?3:floor>=BB.towerElite?1:0
p.fight={kind,L,turn:0,target:0,fx:{},cd:{},pet:0,guard:0,pots:0,es:ids.map((id,i)=>{
 const boss=foes[id].boss,tier=boss?(strongFight(kind,id)?3:2):towerTier||((elite||kind==='canh')&&!i?1:0)
 return enemy(id,L,elite&&!i?pick(['Nhanh','Cường tráng','Nguyền băng']):'',tier)})}
const a=activePartner()
Object.assign(p.fight,{solo:!a&&(!p.merc?.hp||!!p.merc.rest),npcSolo:!!a&&(!p.merc?.hp||!!p.merc.rest),partner:a?.id||null})
for(let id of ids){discover(id);if(foes[id].boss&&!['giới','cày','tối thượng','q41','đỉnh'].includes(kind))trigger("gap",id)}
const mobs=ids.filter(id=>!foes[id].boss).length
for(const [i,x] of p.fight.es.entries()){
 x.uid=i;x.clock=foes[x.id].boss?BB.period[x.tier]-1:BB.period[x.tier]-1-roll(BB.jitter+1)
 let life=1,force=1
 if(foes[x.id].boss)x.fx.resolve=BB.openResolve
 if(!foes[x.id].boss&&mobs>1){life*=BB.pack[Math.min(3,mobs-1)];force*=BB.packAtk[Math.min(3,mobs-1)]}
 if(x.id==='b0'||kind==='săn'&&forestLesson())x.clock=0
 if(law(3)&&i<2&&!foes[x.id].boss){x.grade='Tinh anh';x.tier=Math.max(x.tier,1);force*=1.15;life*=1.35}
 if(law(5))life*=1.25
 if(kind==='tối thượng'){life*=1.25;force*=1.1}
 if(towerTier&&!foes[x.id].boss)x.grade=towerTier===3?'Trấn tháp':'Tinh anh'
 const profile=bossProfile(x.id,kind)
 if(a&&kind==='trùm'&&towerHere()){
  p.fight.guardWard=6
 }
 if(profile){
  life*=profile.life
  force*=profile.force
 }
 const factor=(1+danger())*towerPower(kind)
 x.max=Math.ceil(x.max*life*factor*(kind==='q41'?NT.gateHp:1))
 x.atk=Math.ceil(x.atk*force*factor*(kind==='q41'?NT.gateAtk:1))
 x.hp=x.max
}
p.fight.gap=gapEffects(L)
let e=foes[ids[0]]
let leader=p.fight.es[0];if(kind==='canh')leader.grade='Tinh anh'
leader.grade=leader.grade||(elite?pick(['Tinh anh','Độc tôn']):'')
if(leader.grade==='Độc tôn'){leader.max=leader.hp=Math.ceil(leader.max*1.2);leader.atk=Math.ceil(leader.atk*1.1)}
for(const x of p.fight.es){
 if(x.grade)eliteRoll(x)
 if(foes[x.id].boss){
  p.fight.report??={id:x.id,actions:[]}
  x.intel=readReports(x,p.fight)
 }
 planTell(x,p.fight)
}
const s=calc();p.hp=Math.min(p.hp,s.hp);p.mp=Math.min(p.mp,s.mp)
if(s.pas.open)p.fight.guardWard=Math.max(p.fight.guardWard||0,Math.floor(s.pas.open))
if(kind==='q41')factionGate(p.fight)
fxq=[]
log((elite?leader.grade+' • ':'')+['Ta ngửi thấy mùi tanh của đất mồ mới lật.','Lửa cháy sát gấu áo ta, có mùi lưu huỳnh.','Cành khô rụng rào rào theo tiếng gầm.','Ta nghe tiếng các đốt giáp cọ vào nhau.','Ta nghe tiếng rút đao trước khi thấy mặt hắn.','Ánh sáng lóe lên làm ta lóa mắt.','Vảy cứng quệt vào đá tóe lửa.','Xương vụn rơi lạo xạo dưới bánh răng.'][e.f]+' '+e.name+' chặn đường.','#ffb375')
}
function field(boss){let m=maps[p.map]
if(p.realm||p.fight||!m.z)return
if(boss&&foes[m.boss]?.role==='truyện'){
 if(p.clear.includes(p.map)||p.quests[m.act*6+5]!==1)return
 if(p.at!=='trước'){p.at='trước';return}
}
const t=towerByMap[p.map]
if(boss&&t){
 if(towerBroken(t))return towerBoss()
 if(!towerReady())return log('Ta phải hạ đủ '+TW.guards+' toán canh thì mới lên được chỗ trùm tháp.')
}
if(boss&&m.boss==='b11'&&!p.nt.cores.includes(23))return factionFinalBoss()
if(!boss&&xacBiSan())return
start(boss?[m.boss]:forestLesson()?[pick(m.mobs.slice(0,3))]:seq(roll(4)?1:2+roll(2),()=>pick(m.mobs)),boss?'trùm':'săn')}
function tower(){if(p.floor<100){let f=floorData(p.floor+1,p.seed);start(f.mobs,'tháp',f.level)}}
function victory(){
let f=p.fight,b=f.es.some(x=>foes[x.id].boss),L=f.L
shareReport(f)
for(let x of f.es)if(foes[x.id].boss){addOnce(p.slain,x.id);if(!['giới','cày','tối thượng','q41','lõi','ẩn','đỉnh'].includes(f.kind))trigger("ha",x.id)}
f.remaining=p.hp;f.maxLife=calc().hp;p.fight=null;p.kills+=f.es.length
f.earnedXP=p.lv===60?0:Math.floor(((30+L*7)*(b?2:1)+f.es.length*6)*gapEffects(L).xp)
// Chốt người tham chiến trước khi q50 có thể đưa đồng hành về trấn.
const ally=activePartner()
const shared=ally&&ally.id===f.partner
const allyShare=shared?Math.round(f.earnedXP*3/10):0
const playerShare=f.earnedXP-allyShare
const gold=p.gold
p.gold+=goldUnit(L)*(b?3:1)
xp(playerShare)
if(shared)allyXP(ally,allyShare)
battleLoot(f,b)
if(!roll(3))p.scroll++
if(f.kind==='tháp'){p.floor++;p.best=Math.max(p.floor,p.best);if(p.floor%10===0){trigger("thap","f"+p.floor);p.tp++;p.gold+=p.floor*10;foundItem(unique(pick(uniques.slice(0,60))))}}
else if(f.kind==='hầm'){foundItem(unique(uniques.find(x=>x.id===dungeons[p.den].reward)));p.den=null;p.room=0}
else if(f.kind==='phòng'){p.room++;p.scene=3}
else if(f.kind==='canh'||f.kind==='đỉnh')towerVictory(f)
else if(!['giới','cày','tối thượng','q41','lõi','ẩn','phe'].includes(f.kind)){if(!(f.kind==='trùm'&&coreQuests.some(i=>quests[i].m===p.map&&!p.nt.cores.includes(i))))mark(f.kind);if(b&&!p.clear.includes(p.map))p.clear.push(p.map)}
bonusVictory(f,b);sound('loot')
factionAfterVictory(f)
xacSauTran(f)
const splitXP=shared?' ('+actorNames[ally.id]+' nhận '+allyShare+')':''
log('Thắng trận • Kinh nghiệm +'+playerShare+splitXP+' • '+(p.gold-gold)+' vàng.','#9affbd')
if(earlyHunt(f)&&f.es.every(normalMonster)){
 const max=calc().hp,gain=Math.max(0,Math.min(max-p.hp,Math.floor(max*.15)))
 p.hp+=gain
 log(gain?'Thắng trận, ta nghỉ lấy sức, hồi '+gain+' máu.':'Thắng trận, ta vẫn còn đầy máu.','#9affbd')
}
}
function battleLoot(f,boss){
 const x=f.es[0],elite=x.aff||x.elite?.length||x.grade==='Độc tôn'
 const material=()=>foundItem({id:pick([...gems,...runes]).id})
 const chance=65+Math.round(100*Math.min(NT.maxDrop,danger()))
 const result=boss||elite||p.kills===f.es.length?0:roll(100)
 const prize=boss&&bossDrops(f)
 if(!prize&&result<chance){
  const boost=(p.realm?Math.floor((currentRealm().mult-1)*45):0)+(boss?140:x.grade==='Độc tôn'?115:elite?90:0)
  foundItem(loot(foes[x.id].tc,boost,true))
 }
 if(boss||result>=chance&&result<chance+24||elite&&!roll(4))material()
}
// Bảng rơi riêng của trùm; độ khó và Huyết Tế tăng tỉ lệ.
function bossDrops(f){
 const bonus=p.diff*BB.dropDiff+danger()*BB.dropBlood
 let prize=false
 for(const x of f.es){
  const t=foes[x.id].table
  if(!t)continue
  const draw=roll(100)
  if(draw<BB.dropUnique+bonus){foundItem(unique(uniques[+pick(t.unique).slice(1)]));prize=true}
  else if(draw<BB.dropUnique+BB.dropSet+2*bonus){foundItem(setPiece(setById[t.set]));prize=true}
  if(t.essence&&roll(100)<BB.dropEssence+bonus)foundItem({id:t.essence})
 }
 return prize
}
function cursed(f){return f.es.some(x=>x.hp>0&&foes[x.id].passive?.includes('curse')&&!x.fx.lock)}
function potionHeal(s,f){
 const penalty=f&&cursed(f)?(1-BB.cursePotion)*early(f):0
 return Math.ceil(s.hp*BB.potHeal*(1-penalty))
}
function potion(i){
if(!p.belt[i])return false
const f=p.fight
if(f?.faction?.ambush&&!f.turn)return false
if(f&&f.pots>=BB.potFight){log('Đã uống đủ '+BB.potFight+' bình trong trận này.');return false}
let s=calc();p.belt[i]--
if(f)f.pots=(f.pots||0)+1
if(i===0||i===2){
 const gain=Math.min(potionHeal(s,f),Math.max(0,s.hp-p.hp))
 p.hp+=gain
 if(f&&gain)fxPush({t:'heal',unit:'p',n:gain})
}
if(i===1||i===2)p.mp=Math.min(s.mp,p.mp+Math.ceil(s.mp*.6))
if(i===3){p.sp=s.sp;if(f){for(const key of [...selfHarm,'chảy máu'])delete f.fx[key];f.flask=BT.duration}}
return true
}
function tick(fx){for(let k in fx)if(--fx[k]<=0)delete fx[k]}
const harmful=['cháy','độc','chảy máu','nguyền','choáng','đóng băng','wound','weaken','shred','lock']
// Trạng thái hại do chiêu thường gây lên địch (gồm cả chậm, vỡ giáp, lạc hướng) và các trạng thái hại có thể gỡ trên người chơi.
const enemyHarm=[...harmful,'chậm','rend','decoy'],selfHarm=['độc','cháy','choáng','đóng băng','nguyền','maim']
// Hiệu ứng phụ của một chiêu thường sau khi một đòn trúng địch x.
function skillAfterHit(k,N,x,dmg,f,s){
 const sub=k.sub,m=foes[x.id],E=f.es,keep=(st,n)=>{x.fx[st]=Math.max(x.fx[st]||0,n)},lucky=roll(100)<N.chance
 switch(sub.t){
  case 'chảy máu':case 'độc':case 'cháy':case 'nguyền':case 'weaken':case 'wound':case 'shred':case 'decoy':if(lucky)keep(sub.t,N.dur);break
  case 'chậm':keep('chậm',N.dur);if(sub.cut&&x.tell&&lucky&&tryLock(x,BB.skillLock)){x.tell=null;log(k.name+' ngắt chiêu của địch.')}break
  case 'choáng':case 'đóng băng':if(!x.fx.resolve&&roll(100)<N.chance*(m.boss?BB.hardBoss:1)){x.fx[sub.t]=1;if(m.boss)x.fx.resolve=BB.resolve+1}break
  case 'lock':if(x.tell&&lucky&&tryLock(x,BB.skillLock)){x.tell=null;log(k.name+' ngắt chiêu của địch.')}break
  case 'rend':x.rend=Math.min(BB.rendMax,(x.rend||0)+1);x.rendN=N.n;keep('rend',N.dur);break
  case 'push':if(!m.boss&&!x.fx.pushed&&lucky){x.tell=null;x.warn=false;x.clock=Math.max(0,x.clock-1);x.fx.pushed=BB.pushRest;fxPush({t:'text',unit:x.uid,text:'Lùi'})}break
  case 'leech':p.hp+=Math.ceil(dmg*N.n/100);break
  case 'mana':p.mp+=Math.ceil(s.mp*N.n/100);break
  case 'splash':for(const y of E)if(y!==x&&y.hp>0&&!y.shield){const n=Math.ceil(dmg*N.n/100);y.hp-=n;y.struck=true;fxPush({t:'hit',unit:y.uid,n,el:k.el})}break
  case 'repeat':if(lucky&&x.hp>0){const n=Math.ceil(dmg*sub.n/100);x.hp-=n;fxPush({t:'hit',unit:x.uid,n,el:k.el})}break
 }
}
function turn(action='hit',i){
 arcStats=p.fight?calc():null
 try{return turnBody(action,i,arcStats)}finally{arcStats=null}
}
function throughBulwark(x,damage,force=1){
 if(!(x.bulwark>0))return damage
 const absorbed=Math.min(damage,Math.ceil(x.bulwark/force))
 x.bulwark=Math.max(0,x.bulwark-damage*force)
 if(!x.bulwark){x.fuse=0;log('Khiên máu vỡ!','#9affbd')}
 return damage-absorbed
}
function offhandStrike(e,f,s,last){
 const pas=s.pas
 if(roll(100)>=BB.offhand[0]+pas.offhand)return
 const n=Math.ceil(last*BB.offhand[1]);e.hp-=n;e.struck=true
 f.trigger.offhand=true;f.trigger.offmana=p.mp<s.mp;p.mp+=pas.offmana
 fxPush({t:'hit',unit:e.uid,n,el:-1});log('Tay trái ra đòn −'+n,'#ffdb61')
 if(pas.offbleed&&roll(100)<pas.offbleed)e.fx['chảy máu']=Math.max(e.fx['chảy máu']||0,2)
}
function turnBody(action,i,s){
let f=p.fight
if(!f){if(action==='pot')potion(i);return}
if(f.faction?.forced||action==='run'&&factionCanEscape(f))return
if(action==='skill'&&!equippedSkill(i))return log('Chiêu này chưa có trong ô chiêu.')
let L=f.L,E=f.es,e=E[f.target],k=action==='skill'?skills[i]:null,rank=p.learn[i]||0,fx=f.fx,guard=false,power=null,chain=null,finish=null,N=null,sub=null
const pas=s.pas
const manaBefore=p.mp
const threat=f.report&&E.some(x=>x.hp>0&&(incoming(x,f).length||x.shield||x.bulwark||x.healer!=null))
const odds=new Map()
if(['guard','evade','react'].includes(action))for(const x of E){
 const id=bossThreat(x)
 if(id)odds.set(x,defenseOdds(id,f,s))
}
if(['evade','react'].includes(action)){
 if(!odds.size||fx['choáng']||fx['đóng băng'])return
 if(action==='react'&&p.mp<responseCost(s))return log('Ta không đủ năng lượng để dùng '+classResponse().name+'.')
}
const link=k&&linkReady(f,i)
f.trigger={};f.practice='';f.moveResult='';f.sealElement=action==='seal'?i:null
f.gap??=gapEffects(L)
f.proc={};f.ward=false;f.seal=action==='seal';f.reflected=false;f.leeched=0;f.manaLeeched=0;f.response=''
for(const x of E){x.struck=false;x.before=x.hp;x.wasShield=x.shield||false;delete x.pinned}
if(action==='seal'&&(p.lv<3||!elements[i]||p.mp<sealCost(s)))return log('Chưa kết được ấn.')
if(k&&rank)rank=skillRank(k,s,rank)
if(k?.secret!=null&&!arcReady(p,f,k)){if(f.combo&&comboAfter(f,s,k)?.at>0&&p.mp<manaCost(k,f,s)){f.combo=null;log('Thiếu năng lượng, liên chiêu bị đứt.')}return}
if(action==='run'){if(p.sp>=5){p.sp-=5;shareReport(f);p.fight=null;return log('Đã thoát khỏi trận.')}return log('Cần 5 thể lực. Dùng thuốc ô 4 hoặc phòng thủ.')}
const lostTurn=action!=='guard'&&action!=='pot'&&(fx['choáng']||fx['đóng băng'])
f.lostTurn=!!lostTurn
if(lostTurn){log('Ta cứng người, không ra đòn được lượt này.');fxPush({t:'text',unit:'p',text:'Choáng'})}
else if(action==='pot'){if(!potion(i))return;s=arcStats=calc()}
else if(action==='react'||action==='evade'){
 if(action==='react'){
  const cost=responseCost(s)
  if(cost<responseCost(s,0))f.trigger[M.cost]=true
  p.mp-=cost
 }
 f.riposte=false
}
else if(action==='bomb'){if(p.lv<3||!p.bombs)return;f.npcSolo=false;p.bombs--;E.forEach(x=>{if(x.hp>0&&!x.shield){const n=Math.ceil(refDamage(Math.min(p.lv,L))*.8*f.gap.attack);x.hp-=n;fxPush({t:'hit',unit:x.uid,n,el:0})}});log('Hỏa Lôi nổ tung.')}
else if(action==='guard'){guard=true;if(f.combo)f.combo.end++;p.sp+=10;p.mp+=Math.ceil(s.mp*(BB.manaGuard+pas.guardmp/100));log('Ta giơ vũ khí lên đỡ.');if(E.some(x=>x.hp>0&&x.tell)){f.riposte=true;p.hp+=Math.ceil(s.hp*BB.guardHeal)}fxPush({t:'text',unit:'p',text:'Phòng thủ'})}
else{
f.npcSolo=false
if(k){
const cost=manaCost(k,f,s)
chain=comboAfter(f,s,k)
if(k.dual&&!s.dual)return log('Chiêu này cần cầm hai vũ khí.')
if(k.passive)return
if(!allowedSkill(i)||!rank||p.mp<cost||f.cd[i]){
 if(chain?.at>0&&p.mp<cost){f.combo=null;return log('Thiếu năng lượng, liên chiêu bị đứt.')}
 return log('Thiếu năng lượng hoặc đang hồi chiêu.')
}
const hpBefore=p.hp,energyBefore=e.energy??100,ailment=selfHarm.some(h=>fx[h])
const buffTime=()=>k.buff==='ward'?f.guardWard||0:fx[k.buff]||0
const beforeBuff=buffTime()
if(s.mods[M.cost]>0&&cost<manaCost(k,f,s,0))f.trigger[M.cost]=true
if(k.secret!=null){power=castArc(p,f,k,e,s.atk);if(power)power*=BB.branchPower[k.secret]}
else{
N=skillNow(k,rank);sub=k.sub
p.mp-=cost
// Phần chính không phải đòn đánh: vật gọi lên, thế thủ, hồi máu.
if(k.pet){f.pet=Math.max(fx['triệu hồi']?f.pet:0,s.atk*N.pet/100*(1+pas.petdmg/100)*xacDung(f));fx['triệu hồi']=Math.max(fx['triệu hồi']||0,N.bdur)}
if(k.buff==='ward')f.guardWard=Math.max(f.guardWard||0,N.bdur)
else if(k.buff)fx[k.buff]=Math.max(fx[k.buff]||0,N.bdur+1)
if(k.heal){p.hp+=Math.ceil(s.hp*N.heal/100);fxPush({t:'heal',unit:'p'})}
// Hiệu ứng phụ lên chính mình, có ngay khi tung chiêu.
switch(sub.t){
 case 'cleanse':for(const h of selfHarm)delete fx[h];break
 case 'heal':p.hp+=Math.ceil(s.hp*N.n/100);fxPush({t:'heal',unit:'p'});break
 case 'guard':fx['hộ thể']=Math.max(fx['hộ thể']||0,N.dur+1);break
 case 'ward':f.guardWard=Math.max(f.guardWard||0,N.dur);break
 case 'cdcut':for(const j in f.cd)if(+j!==i)f.cd[j]=Math.max(1,f.cd[j]-N.n);break
 case 'mana':if(!k.pow)p.mp+=Math.ceil(s.mp*N.n/100);break
 case 'thorn':f.thorn=N.n;break
 case 'counter':f.counter={st:sub.st,dur:N.dur,on:k.pet?'triệu hồi':'hộ thể'};break
}
power=k.pow?N.pow/100*BB.classPower[p.c]*fusionPower(k,rank):0
if(link)useLink(f,link,s)
}
if(!power){
 const success=k.effect==='siphon'?energyBefore>0:k.buff&&buffTime()>beforeBuff||Math.min(s.hp,p.hp)>hpBefore||k.sub?.t==='cleanse'&&ailment||k.secret!=null&&k.effect!=='offering'
 if(success)practice(i,f)
}
f.cd[i]=Math.max(0,skillCooldown(k,s)-(link?.cd||0))+1
f.combo=chain
if(chain){
 const done=chain.ids.find(id=>comboById[id].seq.length===chain.step)
 if(done){finish=comboById[done];f.combo=null}
 else log('Liên chiêu '+comboById[chain.ids[0]].name+' • bước '+chain.step+'/'+comboById[chain.ids[0]].seq.length,'#ffd24a')
}
fxPush({t:'skill',id:k.id,el:k.el,weapon:p.eq[0]?.dur?baseOf(p.eq[0]).t:null,all:!!k.all,kind:skillKind(k),units:k.all?E.filter(x=>x.hp>0).map(x=>x.uid):[e.uid]})
}else if(action==='seal'){p.mp-=sealCost(s);fxPush({t:'skill',id:'an_he_'+i,el:i,all:false,kind:'đơn',units:[e.uid]})}
else p.mp+=Math.ceil(s.mp*BB.manaHit)
sound('hit')
const effect=finish?comboEffect(finish,s):null
if(finish)log('Hoàn tất liên chiêu '+finish.name+' • '+comboEffects[effect],'#ffd24a')
const targets=k?.all?E:[e],splash=k?.all?BB.splash[clamp(E.filter(x=>x.hp>0).length,1,4)-1]:1
if(effect==='break')for(const x of targets)if(x.shield){x.shield=false;x.fuse=0;x.broken=true}
// Danh sách đòn: mỗi đòn [mục tiêu, thứ tự đòn]. Chiêu nhiều đòn đánh lần lượt; chiêu rải (scatter) chọn một kẻ còn đứng cho mỗi đòn.
const strikes=[]
for(let h=0;h<(N?N.hits:1);h++){
 if(k?.scatter)strikes.push([null,h])
 else for(const x of targets)strikes.push([x,h])
}
let last=0
if(power!==0)for(let [x,h] of strikes){
if(!x){const alive=E.filter(y=>y.hp>0);if(!alive.length)break;x=h===0&&e.hp>0?e:pick(alive)}
if(x.hp<=0)continue
let m=foes[x.id],hit=accuracy(s,L,!!k)
const el=f.seal?i:converted(f,s,k,k?.el??-1)
if(el<0&&x.intel?.kind==='evade')hit=Math.max(BB.hitFloor,hit-x.intel.bonus)
const charge=x.tell==='heavy'&&x.id==='b0'
const cut=k?.id==='k1'&&s.dual&&charge
const shout=k?.id==='k9'&&charge
const counter=k?.id==='k19'&&f.riposte&&f.previous==='guard'&&p.eq[3]?.dur&&baseOf(p.eq[3]).t===10
if(cut||shout||counter||link?.sure||link?.first&&h===0)hit=100
if(action!=='seal'&&sub?.t!=='sure'&&roll(100)>=hit){log('Đánh hụt.');fxPush({t:'text',unit:x.uid,text:'Né'});continue}
let crit=arcCrit(p,f)||roll(100)<s.crit+(sub?.t==='crit'?N.n:0),deadly=!crit&&x.fx['chậm']&&h===0
f.echo=false
let base=power??1
if(cut){
 x.tell=null;x.warn=false;x.rot++;x.stagger=true
 f.response='Ta quét trúng khuỷu chân Đồng Ngưu. Nó khuỵu xuống, để lộ sườn.'
}else if(shout){
 x.falter=true
 base*=1.65
}else if(counter){
 base*=1.45
 f.response='Ta tì vai vào khiên rồi đẩy mạnh, hất Đồng Ngưu lùi lại.'
 log(f.response)
}
// Hiệu ứng phụ làm đổi sức đòn, theo đúng luật ghi trên từng chiêu.
if(sub)switch(sub.t){
 case 'ramp':base*=1+N.n*h/100;break
 case 'vs':if(sub.st.some(st=>x.fx[st]))base*=1+N.n/100;break
 case 'exec':if(x.hp<x.max*BB.execLife)base*=1+N.n/100;break
 case 'first':if(x.hp>=x.max*BB.firstLife)base*=1+N.n/100;break
 case 'low':if(p.hp<s.hp*.5)base*=1+N.n/100;break
 case 'pack':base*=1+N.n*(E.filter(y=>y.hp>0).length-1)/100;break
 case 'weak':if(el===m.weak)base*=1+N.n/100;break
 case 'after':if(f.previous==='guard')base*=1+N.n/100;break
 case 'detonate':base*=1+N.n*enemyHarm.filter(st=>x.fx[st]).length/100;break
}
const low=pas.lowdmg&&p.hp<s.hp*.5
if(low)base*=1+pas.lowdmg/100
if(pas.guardhit&&f.previous==='guard')base*=1+pas.guardhit/100
if(x.fx.rend)base*=1+(x.rend||0)*(x.rendN||0)/100
f.finishing=!!finish
if(finish)base*=BB.comboFinish[finish.seq.length]*(1+clamp(s.mods[M.combo],0,BB.comboCap)/100)*(effect==='execute'?1+BB.execute*harmful.filter(h=>x.fx[h]).length:1)
const boost=arcBoost(p,f,x)
let dmg=Math.ceil(s.atk*boost*base*(crit?1.65:deadly?BB.deadly:1)*(x.fx['nguyền']?1.4:1)*(x.fx.shred?BB.shred:1)*(f.riposte&&!finish?BB.riposte:1)*splash*(fx['hào quang']?1.3:1)*(1+clamp(s.mods[M.damage],-60,BB.damageCap)/100)*strikeScale(f,s,x,k,el,crit))
f.finishing=false
if(finish&&(m.immune||x.elite?.includes('Miễn hệ')))x.fx.bare=BB.bare+1
if(!dmg){log(x.shield?'Khiên đã chặn đòn của ta.':'Đòn của ta không làm nó mất máu.');fxPush({t:'text',unit:x.uid,text:x.shield?'Chặn':'Miễn'});continue}
if(boost>1)f.trigger.hidden=true
if(action==='seal'&&el===m.weak){x.fx.wound=BT.wound;x.fx.bare=BB.bare+1}
if(x.id==='b4'&&f.kind==='trùm'&&f.riposte&&el!==1)x.frenzy=0
if(x.frenzy&&Math.random()<shedChance(s,f))x.frenzy=0
// Độc ăn mòn giáp và làm suy yếu phản kích của nhóm trùm này.
if(f.kind==='trùm'&&el===1&&x.id==='b5'&&x.fx.bare)dmg=Math.ceil(dmg*1.8)
if(el===3&&x.id==='b8'&&f.kind==='trùm')dmg=Math.ceil(dmg*2.1)
if(el===3&&['b2','b4','b7','b9','b10','b27'].includes(x.id)&&bossProfile(x.id,f.kind)){
 dmg=Math.ceil(dmg*(x.id==='b9'?2.3:1.5))
 x.fx.weaken=Math.max(x.fx.weaken||0,2)
}
if(m.boss)dmg=Math.min(dmg,Math.ceil(x.max*BB.hitCap[x.tier===3?1:0]))
const force=(el===m.weak?2:1)*(sub?.t==='bulwark'?1+N.n/100:1)*(effect==='break'?BB.breaker:1)*(1+clamp(s.mods[M.combo],0,BB.comboCap)/100*BB.bulwarkCombo)
x.struck=true;x.hp-=throughBulwark(x,dmg,force);arcLeech(p,f,dmg)
const leech=Math.min(Math.floor(dmg*s.life/100),Math.ceil(s.hp*BB.leechTurn)-f.leeched);if(leech>0){f.leeched+=leech;p.hp+=leech}
const siphoned=Math.min(Math.floor(dmg*s.mana/100),Math.ceil(s.mp*BB.manaLeechTurn)-f.manaLeeched)
f.manaLeeched+=siphoned;p.mp+=siphoned
float(dmg,crit);fxPush({t:'hit',unit:x.uid,n:dmg,el,crit,deadly,echo:f.echo})
log((k?k.name:action==='seal'?'Ấn '+elements[i]:'Đòn thường')+' −'+dmg+(crit?' chí mạng':'')+(deadly?' hiểm':'')+(f.echo?' • đánh kép':'')+(el===m.weak?' • trúng điểm yếu':''),'#ffdb61')
if(x.tell==='reflect'&&!f.reflected){f.reflected=true;const n=capMonsterHit(f,x,s,arcGuard(p,f,x,reflectDamage(x,f,s)));p.hp-=n;log(m.name+' phản kích '+n+'.','#ff8774');fxPush({t:'hit',unit:'p',n,el:-1})}
if(k&&!last){
 practice(i,f);openLink(f,k)
 if(fusionOf(i))fusionHit(f,x,dmg,s)
}
last=dmg
if(sub)skillAfterHit(k,N,x,dmg,f,s)
if(link)linkHit(link,x)
if(low)f.trigger.lowdmg=true
f.trigger[M.damage]=true
if(crit)f.trigger[32]=true
if(f.echo)f.trigger[22]=true
if(el>=0)f.trigger[27+el]=true
if(x.hp<=0&&pas.killmp){f.trigger.killmp||=p.mp<s.mp;p.mp+=Math.ceil(s.mp*pas.killmp/100)}
}
// Lan trạng thái hại từ mục tiêu chính sang các kẻ còn lại.
if(sub?.t==='spread')for(const y of E)if(y!==e&&y.hp>0)for(const st of enemyHarm)if(e.fx[st]&&!['choáng','đóng băng','lock'].includes(st))y.fx[st]=Math.max(y.fx[st]||0,e.fx[st])
// Song thủ: sau đòn thường hoặc chiêu vật lý một đòn, tay trái có thể ra thêm một đòn nhẹ hơn.
if(s.dual&&last&&e.hp>0&&(action==='hit'||k&&k.secret==null&&k.el===-1&&!k.all&&!k.hits))offhandStrike(e,f,s,last)
f.riposte=false
if(finish){
 const heal=clamp(s.mods[M.comboHeal],0,BB.comboHealCap)
 if(heal)p.hp+=Math.ceil(s.hp*heal/100)
 for(const x of targets){
  if(x.hp<=0)continue
  if(effect==='wound')x.fx.wound=BB.comboWound
  if(effect==='shred')x.fx.shred=BB.comboShred
  if(effect==='lock'&&tryLock(x,BB.comboLock)){x.tell=null;log('Đòn kết ngắt chiêu của địch.')}
 }
 if(effect==='mana')p.mp+=Math.ceil(s.mp*BB.comboMana)
 if(effect==='heal'){p.hp+=Math.ceil(s.hp*BB.comboHeal);fxPush({t:'heal',unit:'p'})}
 if(effect==='ward')f.guardWard=Math.max(f.guardWard||0,BB.comboWard)
}
}
f.trigger.guardmp=guard&&Math.min(s.mp,p.mp)>manaBefore+Math.ceil(s.mp*BB.manaGuard)
observeBoss(f,action,threat,k,s)
f.chargePaid=false;f.previous=action;f.turn++;tick(f.cd);alliedTurn(e,f)
if(f.combo&&f.turn>f.combo.end){f.combo=null;log('Liên chiêu đã quá hạn.')}
if(e.hp>0&&!e.shield&&fx['triệu hồi']){
 const damage=Math.ceil(f.pet)
 if(!e.bulwark)fxPush({t:'hit',unit:e.uid,n:Math.min(e.hp,damage),el:-1,ally:true})
 e.hp-=damage
 if(e.frenzy&&e.frenzy<BB.frenzyMax&&p.c===2&&p.xac&&Math.random()<XAC.quay){e.frenzy=0;log('Vật triệu hồi quấy phá, '+foes[e.id].name+' mất đà cuồng nộ.')}
 f.trigger.petdmg=true
 if(!e.bulwark){f.trigger.petheal=p.hp<s.hp;f.trigger.petmana=p.mp<s.mp;p.hp+=pas.petheal;p.mp+=pas.petmana}
}
if(!e.shield&&p.merc?.hp>0&&!p.merc.rest)e.hp-=5+Math.min(p.lv,L)*2+Object.values(p.merc.eq).reduce((n,x)=>n+2+baseOf(x).tier+x.r,0)
// Các nguồn ngoài đòn chính (bom, tay trái, đồng hành) không có hệ số phá khiên.
for(const x of E)if(x.bulwark>0&&x.hp<x.before){
 x.hp=x.before-throughBulwark(x,x.before-x.hp)
}
f.trigger[33]=p.hp+1+Math.floor(s.a[2]/18)<s.hp
const baseRegen=Math.ceil(s.mp*BB.manaTurn),regen=manaRegen(s)
f.trigger[M.regen]=regen>baseRegen&&p.mp+baseRegen<s.mp
f.trigger[M.pool]=s.mp>s.mpBase&&(p.mp>s.mpBase||manaBefore>s.mpBase)
p.hp=Math.min(s.hp,p.hp+s.regen);p.mp=Math.min(s.mp,p.mp+regen);p.sp=Math.min(s.sp,p.sp+1)
for(let key of ['độc','cháy'])if(fx[key]){
 const n=arcGuard(p,f,null,2+L)
 p.hp-=n
 if(n)fxPush({t:'tick',unit:'p',key,n})
}
if(pas.lowheal&&p.hp>0&&p.hp<s.hp*BB.lowLife)p.hp=Math.min(s.hp,p.hp+Math.ceil(s.hp*pas.lowheal/100))
if(pas.clean&&roll(100)<pas.clean){const h=selfHarm.find(h=>fx[h]);if(h)delete fx[h]}
if(fx.maim){if(guard||action==='pot')delete fx.maim;else{const n=Math.ceil(s.hp*f.maim);p.hp-=n;fxPush({t:'hit',unit:'p',n,el:-1})}}
tick(fx)
if(!fx['hộ thể'])delete f.thorn
for(let x of E.slice()){
if(x.hp<=0){x.warn=false;x.tell=null;continue}
const hurt=(n,el,label,source)=>{n=capMonsterHit(f,x,s,arcGuard(p,f,source||null,wardDamage(f,n)));if(!n)return;p.hp-=n;f.trigger[M.life]=true;if(el>=0)f.trigger[12]=true;log(label+' gây '+n+' sát thương.','#ff8774');fxPush({t:'hit',unit:'p',n,el:el<0?-1:el});sound('hurt')}
const locked=castLocked(x)
const decoy=x.fx.decoy,weaken=x.fx.weaken,slow=x.fx['chậm'],falter=x.falter
delete x.falter
if(!x.fx.rend)x.rend=0
if(x.energy!=null)x.energy=Math.min(100,x.energy+20)
x.noHeal=!!x.fx.wound;let m=foes[x.id],stun=x.fx['choáng']||x.fx['đóng băng']
for(let key of ['cháy','độc','chảy máu'])if(x.fx[key]&&!x.shield&&!(x.bulwark>0)&&x.hp>0){
 const n=Math.ceil(s.atk*.36)
 fxPush({t:'tick',unit:x.uid,key,n:Math.min(n,x.hp)})
 x.hp-=n
}
if(x.shield)x.hp=x.before
const wounded=x.fx.wound
x.defense=x.hp>0&&odds.has(x)?resolveDefense(x,f,s,odds.get(x)):undefined
tick(x.fx);if(x.hp<=0){x.warn=false;x.tell=null;continue}
if(x.healer!=null){const b=E[x.healer];if(b&&b.hp>0&&!b.fx.wound&&!stun){b.hp=Math.min(b.max,b.hp+Math.ceil(b.max*BB.addHeal));fxPush({t:'heal',unit:b.uid})}}
if(x.stagger){delete x.stagger;x.clock++;planTell(x,f);log(f.response);continue}
if(stun)continue
if(law(4)&&!wounded)x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*.01))
if(law(0)&&f.turn%3===0)hurt(Math.ceil(x.atk*(guard?.04:.23)),-1,'Tật Phong',x)
x.phase=m.boss?(x.hp<x.max*.33?3:x.hp<x.max*BT.phase?2:1):1
if(foeRotation(x).includes('stack'))x.stacks=guard&&!(x.tell==='stack'&&x.defense&&!x.defense.brace)?0:Math.min(BB.stackMax,(x.stacks||0)+1)
const scaleDefense=x.defense?.scale??1
const skillHurt=(n,...args)=>hurt(Math.ceil(n*scaleDefense),...args)
let acted=passives(x,f,s,guard,hurt,skillHurt),big=false,scale=1
if(!acted&&x.tell){
 if(locked){x.tell=null;x.rot++;x.fx.resolve||=BB.resolve}
 else if(x.defense?.stop){if(x.tell==='stack')x.stacks=0;x.tell=null;x.rot++;x.protectedCast=false;acted=true}
 else if(x.tell==='heavy'){big=true;x.tell=null;x.rot++}
 else if(x.tell==='stack'){x.tell=null;x.rot++;if(x.stacks){big=true;scale=x.stacks/BB.stackMax;x.stacks=0}else{acted=true;log(m.name+' không còn đủ sức để tung đòn.')}}
 else acted=special(x,f,s,guard,skillHurt)
}
x.warn=false;x.clock++
attack:if(!acted&&!x.inert){
let brain=m.boss?(m.brain+x.phase-1)%5:m.brain,ally=E.find(y=>y!==x&&!y.noHeal&&!y.fx.wound&&y.hp>0&&y.hp<y.max)
if(locked){big=false;brain=0}
if(big)x.protectedCast=false
if(m.boss&&x.phase===3&&!big&&brain===4&&!ally){brain=1;fx['nguyền']=2}
if(!big&&brain===4&&ally){ally.hp=Math.min(ally.max,ally.hp+2*x.atk);log('Địch chữa thương cho đồng đội.');fxPush({t:'heal',unit:ally.uid});break attack}
if(!big&&brain===3&&!m.boss&&!x.reinforcement&&!f.called&&E.length<4&&f.turn%3===1){
 const y=enemy('e'+m.f,L)
 f.called=true;y.reinforcement=true;y.uid=E.length
 y.max=y.hp=Math.ceil(y.max*BB.pack[2]);y.atk=Math.ceil(y.atk*BB.packAtk[2])
 E.push(y);log('Địch gọi viện binh.');break attack
}
if(!big&&brain===5&&!m.boss&&!x.primed){x.primed=true;log(m.name+' phồng lên, sắp nổ! Phòng thủ!');break attack}
let el=x.phase>1?m.weak:brain===1||big?m.res:-1,boom=brain===5&&!m.boss&&x.primed
if(boom){x.shield=false;x.hp=0}
if(slow&&!big&&!boom&&roll(100)<BB.slowMiss){log(m.name+' chậm chân, không kịp ra đòn.');fxPush({t:'text',unit:x.uid,text:'Chậm'});break attack}
const blocked=!big&&!boom&&roll(100)<s.block
if(blocked)shieldBlock(f,s)
if(!big&&!boom&&(blocked||roll(100)<dodge(s,L,brain===2))){if(!blocked)arcDodge(p,f);log(blocked?'Chặn bằng khiên.':'Né đòn.');fxPush({t:'text',unit:'p',text:blocked?'Chặn':'Né'});break attack}
const hard=!big&&roll(100)<BB.foeCrit
const raw=attackPower(x,fx,weaken,boom,1-BB.swing+2*BB.swing*Math.random(),hard)
let dmg=incomingHit(x,f,s,el,big,guard,raw)
if(big)dmg=Math.ceil(dmg*scale*scaleDefense)
if(big&&x.pinned){dmg=Math.ceil(dmg*(1-NT.redirect));delete x.pinned}
if(big&&falter&&!guard){
 dmg=Math.ceil(dmg*BT.guard)
 f.response='Ta gầm lên làm nó chùn bước. Cú húc chỉ sượt qua vai ta.'
 log(f.response)
}
if(f.trial?.h===1&&f.turn%NT.escortTurns===0&&!guard&&--f.trial.escort<=0)f.escortLost=true
if(decoy){
 const other=E.find(y=>y!==x&&y.hp>0)
 if(other)other.hp-=dmg
 else x.hp-=Math.ceil(dmg*.5)
 break attack
}
if(!big&&f.cover&&activePartner()){
 const n=Math.floor(dmg*f.cover)
 f.cover=0
 if(n){dmg-=n;hurtAlly(activePartner(),n);fxPush({t:'hit',unit:'a',n,el})}
}
if(!big&&Math.random()<NT.focus&&activePartner()){
 const a=activePartner(),n=arcGuard(a,f,x,dmg)
 hurtAlly(a,n);fxPush({t:'hit',unit:'a',n,el})
}
else if(p.c===2&&p.xac&&f.fx['triệu hồi']&&!big&&roll(2)===0){log('Vật triệu hồi lao ra đỡ đòn thay ta.')}
else if(p.merc?.hp>0&&!p.merc.rest&&!big&&(p.c===1?roll(3)>0:roll(3)===0)){p.merc.hp=Math.max(0,p.merc.hp-dmg);log('Người lính đỡ đòn thay ta và mất '+dmg+' máu.')}
else{f.bigHit=big;dmg=capMonsterHit(f,x,s,arcGuard(p,f,x,wardDamage(f,dmg)));f.bigHit=false;if(!dmg)break attack
f.trigger[M.life]=true
f.trigger[el<0?M.armor:12]=true
if(!x.shield){
 const reflected=Math.floor(dmg*Math.min(BT.reflectCap,s.mods[24]+(fx['hộ thể']&&f.thorn?f.thorn:0))/100)
 if(reflected>0)f.trigger[24]=true
 x.hp-=reflected
}
if(f.counter&&fx[f.counter.on]&&!x.fx.resolve){x.fx[f.counter.st]=Math.max(x.fx[f.counter.st]||0,f.counter.dur+1);if(m.boss&&f.counter.st==='choáng')x.fx.resolve=BB.resolve+1}
p.hp-=dmg;log(m.name+' gây '+dmg+' sát thương.'+(big?' Đòn lớn!':''),'#ff8774');fxPush({t:'hit',unit:'p',n:dmg,el,crit:big||hard});sound('hurt')
if(big&&!guard&&!falter){fx.maim=BB.maimTurns+1;f.maim=BB.maim[x.tier||0]}
if(big&&!guard&&!falter&&!wounded){x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*BB.feed[x.tier||0]));log(m.name+' hút máu ta để hồi sức.','#ff8774');fxPush({t:'heal',unit:x.uid})}
if(!guard&&(x.aff==='Nguyền băng'||roll(100)<18)){let k=x.aff==='Nguyền băng'?'đóng băng':['cháy','đóng băng','choáng','độc','nguyền'][m.f%5];fx[k]=['choáng','đóng băng'].includes(k)?1:2}}
}
planTell(x,f)
if(x.warn)log(m.boss?'Địch đã lấy đà!':m.name+' đỏ rực lên! Lượt sau mau phòng thủ.','#ff5353')
}
if(f.guardWard)f.guardWard--
if(f.flask)f.flask--
if(f.heroArc)arcEnd(p,f)
if(f.allyArc&&activePartner())arcEnd(activePartner(),f)
if(p.hp>0&&(action==='guard'||action==='react')){
 const item=responseItem(action)
 for(const x of E)if(x.hp>0&&(x.defense?.brace||x.defense?.stop)){
  const profile=bossProfile(x.id,f.kind)
  if(profile&&!x.shield&&!x.bulwark){
   const rate=action==='guard'?profile.guard:profile[classResponse().id]
   const n=Math.min(x.hp,Math.ceil(x.max*(rate??profile.counter)))
   x.hp-=n
   if(n)fxPush({t:'hit',unit:x.uid,n,el:-1})
  }
  if(action==='react')rewardResponse(x,f,s)
  if(item)rewardGear(item,x,f,s)
 }
}
for(const x of E)if(x.shield&&x.wasShield&&x.before>0)x.hp=Math.max(x.hp,x.before)
practicePassives(f)
for(let x of Object.values(p.eq))if(x.dur&&roll(5)===0&&!--x.dur)log(title(x)+' đã hỏng!',itemColor(x))
p.mp=clamp(p.mp,0,s.mp)
if(p.hp<=0&&f.partner&&f.kind==='trùm'&&towerHere()&&!f.rescued){
 f.rescued=true
 p.hp=Math.ceil(s.hp*.4)
 fxPush({t:'heal',unit:'p',n:p.hp})
}
if(p.hp<=0&&pas.laststand&&!f.stood){f.stood=true;p.hp=1+Math.ceil(s.hp*pas.laststand/100);log('Ta gượng đứng dậy lần cuối.','#9affbd')}
if(p.hp<=0)return die()
if(!E.some(x=>x.hp>0))return victory()
if(e.hp<=0)f.target=E.findIndex(x=>x.hp>0)
}
function skillKind(k){return k.mode==='hồi phục'||k.effect==='offering'?'hồi':['hộ thể','hào quang','triệu hồi'].includes(k.mode)||['siphon','shell','step','mirror','debt','raise'].includes(k.effect)?'buff':k.all?'diện rộng':'đơn'}

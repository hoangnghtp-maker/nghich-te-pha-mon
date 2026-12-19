let sound=()=>{},float=()=>{},arcStats=null
function enemy(id,L,aff='',tier){
let e=foes[id],g=tier??(e.boss?2:aff?1:0),cyc=1+.12*p.cycle
let max=Math.ceil(refDamage(L)*BB.turns[g]*(aff==='Cường tráng'?1.25:1)*cyc)
return {id,max,hp:max,aff,atk:Math.ceil(refLife(L)*BB.chip[g]*cyc*(e.boss?BB.checkForce[e.check]:1)),fx:{},phase:1,warn:false,tier:g,clock:0,rot:0}
}
function start(ids,kind,l=maps[p.map].level){
p.battles++
if(kind==='trùm'&&ids[0]==='b0'&&p.quests[2]===1)bloodTick(0,'q2')
if(maps[p.map].z||p.realm)p.at='đường'
if(kind==='q41'||kind==='tháp')l=l*BT.trialCap[p.diff]/NT.gateLevel
let L=Math.ceil(l)+(['tháp','q41','tối thượng'].includes(kind)?0:p.diff*BT.areaStep),elite=kind==='săn'&&roll(4)===0
L=Math.min(L,BB.foeCap)
const floor=p.floor+1,towerTier=kind!=='tháp'?0:floor>=BB.towerStrong?3:floor>=BB.towerElite?1:0
p.fight={kind,L,turn:0,target:0,fx:{},cd:{},pet:0,guard:0,pots:0,es:ids.map((id,i)=>{
 const boss=foes[id].boss,tier=boss?(strongFight(kind,id)?3:2):towerTier||(elite&&!i?1:0)
 return enemy(id,L,elite&&!i?pick(['Nhanh','Cường tráng','Nguyền băng']):'',tier)})}
const a=activePartner(),party=!!a||(p.merc?.hp>0&&!p.merc.rest)
Object.assign(p.fight,{solo:!a&&(!p.merc?.hp||!!p.merc.rest),npcSolo:!!a&&(!p.merc?.hp||!!p.merc.rest),partner:a?.id||null})
for(let id of ids){discover(id);if(foes[id].boss&&!['giới','cày','tối thượng','q41'].includes(kind))trigger("gap",id)}
const mobs=ids.filter(id=>!foes[id].boss).length
for(const [i,x] of p.fight.es.entries()){
 x.uid=i;x.clock=foes[x.id].boss?BB.period[x.tier]-1:BB.period[x.tier]-1-roll(BB.jitter+1)
 let life=1,force=1
 if(foes[x.id].boss)x.fx.resolve=BB.openResolve
 if(!foes[x.id].boss&&mobs>1){life*=BB.pack[Math.min(3,mobs-1)];force*=BB.packAtk[Math.min(3,mobs-1)]}
 if(party){life*=1+BB.partyLife;force*=1+BB.partyAtk}
 if(law(3)&&i<2&&!foes[x.id].boss){x.grade='Tinh anh';x.tier=Math.max(x.tier,1);force*=1.15;life*=1.35}
 if(law(5))life*=1.25
 if(kind==='tối thượng'){life*=1.25;force*=1.1}
 if(towerTier&&!foes[x.id].boss)x.grade=towerTier===3?'Trấn tháp':'Tinh anh'
 const factor=1+danger()
 x.max=Math.ceil(x.max*life*factor*(kind==='q41'?NT.gateHp:1))
 x.atk=Math.ceil(x.atk*force*factor*(kind==='q41'?NT.gateAtk:1))
 x.hp=x.max
}
p.fight.gap=gapEffects(L)
let e=foes[ids[0]]
let leader=p.fight.es[0]
leader.grade=leader.grade||(elite?pick(['Tinh anh','Độc tôn']):'')
if(leader.grade==='Độc tôn'){leader.max=leader.hp=Math.ceil(leader.max*1.2);leader.atk=Math.ceil(leader.atk*1.1)}
for(const x of p.fight.es){if(x.grade)eliteRoll(x);planTell(x,p.fight)}
const s=calc();p.hp=Math.min(p.hp,s.hp);p.mp=Math.min(p.mp,s.mp)
if(s.pas.open)p.fight.guardWard=Math.floor(s.pas.open)
fxq=[]
log((elite?leader.grade+' • ':'')+['Đất mồ ẩm sực lên mùi tanh.','Lửa diêm sinh bò sát gấu áo.','Cành khô rụng rào rào theo tiếng gầm.','Từng đốt giáp cọ nhau nghe rợn cả răng.','Chưa thấy mặt đã nghe tiếng rút đao.','Một quầng sáng đốt lóa mắt người.','Vảy cứng quệt vào đá tóe lửa.','Xương vụn rơi lạo xạo dưới bánh răng.'][e.f]+' '+e.name+' chặn đường.','#ffb375')
}
function field(boss){let m=maps[p.map]
if(p.realm||p.fight||!m.z)return
if(boss&&foes[m.boss]?.role==='truyện'){
 if(p.clear.includes(p.map)||p.quests[m.act*6+5]!==1)return
 if(p.at!=='trước'){p.at='trước';return}
}
start(boss?[m.boss]:seq(roll(4)?1:2+roll(2),()=>pick(m.mobs)),boss?'trùm':'săn')}
function tower(){if(p.floor<100){let f=floorData(p.floor+1,p.seed);start(f.mobs,'tháp',f.level)}}
function victory(){
let f=p.fight,b=f.es.some(x=>foes[x.id].boss),L=f.L
for(let x of f.es)if(foes[x.id].boss){addOnce(p.slain,x.id);if(!['giới','cày','tối thượng','q41','lõi','ẩn'].includes(f.kind))trigger("ha",x.id)}
f.remaining=p.hp;f.maxLife=calc().hp;p.fight=null;p.kills+=f.es.length;log('Binh khí hạ xuống, dư âm chuông cũng xa dần.','#9affbd')
p.gold+=15+L*4+(b?40:0);xp(Math.floor(((30+L*7)*(b?2:1)+f.es.length*6)*gapEffects(L).xp))
foundItem(loot(foes[f.es[0].id].tc,(p.realm?Math.floor((currentRealm().mult-1)*45):0)+(b?140:f.es[0].grade==='Độc tôn'?115:f.es[0].aff?90:0)))
bossDrops(f)
if(b||!roll(3))foundItem({id:pick([...gems,...runes]).id})
if(!roll(3))p.scroll++
if(f.kind==='tháp'){p.floor++;p.best=Math.max(p.floor,p.best);if(p.floor%10===0){trigger("thap","f"+p.floor);p.tp++;p.gold+=p.floor*10;foundItem(unique(pick(uniques.slice(0,60))))}}
else if(f.kind==='hầm'){foundItem(unique(uniques.find(x=>x.id===dungeons[p.den].reward)));p.den=null;p.room=0}
else if(f.kind==='phòng'){p.room++;p.scene=3}
else if(!['giới','cày','tối thượng','q41','lõi','ẩn'].includes(f.kind)){if(!(f.kind==='trùm'&&coreQuests.some(i=>quests[i].m===p.map&&!p.nt.cores.includes(i))))mark(f.kind);if(b&&!p.clear.includes(p.map))p.clear.push(p.map)}
if(danger()&&Math.random()<Math.min(NT.maxDrop,danger()))foundItem(loot(foes[f.es[0].id].tc))
bonusVictory(f,b);sound('loot')
}
// Bảng rơi riêng của trùm; độ khó và Huyết Tế tăng tỉ lệ.
function bossDrops(f){
 const bonus=p.diff*BB.dropDiff+danger()*BB.dropBlood
 for(const x of f.es){
  const t=foes[x.id].table
  if(!t)continue
  if(roll(100)<BB.dropUnique+bonus)foundItem(unique(uniques[+pick(t.unique).slice(1)]))
  if(roll(100)<BB.dropSet+bonus){const s=setById[t.set];foundItem(make(baseOf({id:pick(s.parts)}),3,s))}
  if(t.essence&&roll(100)<BB.dropEssence+bonus)foundItem({id:t.essence})
 }
}
function cursed(f){return f.es.some(x=>x.hp>0&&foes[x.id].passive?.includes('curse')&&!x.fx.lock)}
function potion(i){
if(!p.belt[i])return false
const f=p.fight
if(f&&f.pots>=BB.potFight){log('Đã uống đủ '+BB.potFight+' bình trong trận này.');return false}
let s=calc();p.belt[i]--
if(f)f.pots=(f.pots||0)+1
if(i===0||i===2){p.hp=Math.min(s.hp,p.hp+Math.ceil(s.hp*BB.potHeal*(f&&cursed(f)?BB.cursePotion:1)));if(f)fxPush({t:'heal',unit:'p'})}
if(i===1||i===2)p.mp=Math.min(s.mp,p.mp+Math.ceil(s.mp*.6))
if(i===3){p.sp=s.sp;if(f){f.fx={};f.flask=BT.duration}}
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
  case 'splash':for(const y of E)if(y!==x&&y.hp>0){const n=Math.ceil(dmg*N.n/100);y.hp-=n;y.struck=true;fxPush({t:'hit',unit:y.uid,n,el:k.el})}break
  case 'repeat':if(lucky&&x.hp>0){const n=Math.ceil(dmg*sub.n/100);x.hp-=n;fxPush({t:'hit',unit:x.uid,n,el:k.el})}break
 }
}
function turn(action='hit',i){
 arcStats=p.fight?calc():null
 try{return turnBody(action,i,arcStats)}finally{arcStats=null}
}
function turnBody(action,i,s){
let f=p.fight
if(!f){if(action==='pot')potion(i);return}
let L=f.L,E=f.es,e=E[f.target],k=action==='skill'?skills[i]:null,rank=p.learn[i]||0,fx=f.fx,guard=false,power=null,chain=null,finish=null,N=null,sub=null
const pas=s.pas
f.gap??=gapEffects(L)
f.proc={};f.ward=false;f.seal=action==='seal';f.reflected=false;f.leeched=0
for(const x of E){x.struck=false;x.before=x.hp;x.wasShield=x.shield||false}
if(action==='seal'&&(!elements[i]||p.mp<sealCost(s)))return log('Thiếu năng lượng.')
if(k&&rank)rank=syncRank(rank,f)+rankExtra(s,k)
if(k?.secret!=null&&!arcReady(p,f,k)){if(f.combo&&comboAfter(f,s,k)?.at>0&&p.mp<manaCost(k,f,s)){f.combo=null;log('Thiếu năng lượng, chuỗi combo đứt.')}return}
if(action==='run'){if(p.sp>=5){p.sp-=5;p.fight=null;return log('Bạn thoát thân.')}return log('Cần 5 thể lực. Dùng thuốc ô 4 hoặc thủ thế.')}
if(action!=='guard'&&action!=='pot'&&(fx['choáng']||fx['đóng băng'])){log('Tê cứng, mất lượt.');fxPush({t:'text',unit:'p',text:'Choáng'})}
else if(action==='pot'){if(!potion(i))return;s=arcStats=calc()}
else if(action==='bomb'){f.npcSolo=false;if(!p.bombs)return;p.bombs--;E.forEach(x=>{if(x.hp>0){const n=Math.ceil(refDamage(Math.min(p.lv,L))*.8*f.gap.attack);x.hp-=n;fxPush({t:'hit',unit:x.uid,n,el:0})}});log('Bom đồng nổ tung.')}
else if(action==='guard'){guard=true;if(f.combo)f.combo.end++;p.sp+=10;p.mp+=Math.ceil(s.mp*(BB.manaGuard+pas.guardmp/100));log('Thu mình sau vũ khí.');if(E.some(x=>x.hp>0&&x.tell)){f.riposte=true;p.hp+=Math.ceil(s.hp*BB.guardHeal)}fxPush({t:'text',unit:'p',text:'Thủ'})}
else{
f.npcSolo=false
if(k){
const cost=manaCost(k,f,s)
chain=comboAfter(f,s,k)
if(k.dual&&!s.dual)return log('Chiêu này cần cầm hai vũ khí.')
if(k.passive)return
if(!allowedSkill(i)||!rank||p.mp<cost||f.cd[i]){
 if(chain?.at>0&&p.mp<cost){f.combo=null;return log('Thiếu năng lượng, chuỗi combo đứt.')}
 return log('Thiếu năng lượng hoặc đang hồi chiêu.')
}
if(k.secret!=null){power=castArc(p,f,k,e,s.atk);if(power)power*=BB.branchPower[k.secret]}
else{
N=skillNow(k,rank);sub=k.sub
p.mp-=cost;f.cd[i]=N.cd+1
// Phần chính không phải đòn đánh: vật gọi lên, thế thủ, hồi máu.
if(k.pet){f.pet=Math.max(fx['triệu hồi']?f.pet:0,s.atk*N.pet/100*(1+pas.petdmg/100));fx['triệu hồi']=Math.max(fx['triệu hồi']||0,N.bdur)}
if(k.buff==='ward')f.guardWard=Math.max(f.guardWard||0,N.bdur+1)
else if(k.buff)fx[k.buff]=Math.max(fx[k.buff]||0,N.bdur+1)
if(k.heal){p.hp+=Math.ceil(s.hp*N.heal/100);fxPush({t:'heal',unit:'p'})}
// Hiệu ứng phụ lên chính mình, có ngay khi tung chiêu.
switch(sub.t){
 case 'cleanse':for(const h of selfHarm)delete fx[h];break
 case 'heal':p.hp+=Math.ceil(s.hp*N.n/100);fxPush({t:'heal',unit:'p'});break
 case 'guard':fx['hộ thể']=Math.max(fx['hộ thể']||0,N.dur+1);break
 case 'ward':f.guardWard=Math.max(f.guardWard||0,N.dur+1);break
 case 'cdcut':for(const j in f.cd)if(+j!==i)f.cd[j]=Math.max(1,f.cd[j]-N.n);break
 case 'mana':if(!k.pow)p.mp+=Math.ceil(s.mp*N.n/100);break
 case 'thorn':f.thorn=N.n;break
 case 'counter':f.counter={st:sub.st,dur:N.dur,on:k.pet?'triệu hồi':'hộ thể'};break
}
power=k.pow?N.pow/100*BB.classPower[p.c]:0
}
if((k.secret!=null?f.cd[i]:f.cd[i]>2)&&s.mods[13])f.cd[i]=Math.max(2,f.cd[i]-Math.min(BT.cdCap,s.mods[13]))
f.combo=chain
if(chain){
 const done=chain.ids.find(id=>comboById[id].seq.length===chain.step)
 if(done){finish=comboById[done];f.combo=null}
 else log('Combo '+comboById[chain.ids[0]].name+' • bước '+chain.step+'/'+comboById[chain.ids[0]].seq.length,'#ffd24a')
}
fxPush({t:'skill',id:k.id,el:k.el,all:!!k.all,kind:skillKind(k),units:k.all?E.filter(x=>x.hp>0).map(x=>x.uid):[e.uid]})
}else if(action==='seal'){p.mp-=sealCost(s);fxPush({t:'skill',id:'an_he_'+i,el:i,all:false,kind:'đơn',units:[e.uid]})}
else p.mp+=Math.ceil(s.mp*BB.manaHit)
sound('hit')
const effect=finish?comboEffect(finish,s):null
if(finish)log('Hoàn tất combo '+finish.name+' • '+comboEffects[effect],'#ffd24a')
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
let m=foes[x.id],hit=clamp(110*s.ar/(s.ar+L*5+10)+(k?12:0),BB.hitFloor,BB.hitCeil)
if(action!=='seal'&&sub?.t!=='sure'&&roll(100)>=hit){log('Đánh hụt.');fxPush({t:'text',unit:x.uid,text:'Né'});continue}
let crit=arcCrit(p,f)||roll(100)<s.crit+(sub?.t==='crit'?N.n:0),deadly=roll(100)<BB.deadly[0],el=f.seal?i:converted(f,s,k,k?.el??-1)
f.echo=false
let base=power??1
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
if(pas.lowdmg&&p.hp<s.hp*.5)base*=1+pas.lowdmg/100
if(pas.guardhit&&f.previous==='guard')base*=1+pas.guardhit/100
if(x.fx.rend)base*=1+(x.rend||0)*(x.rendN||0)/100
f.finishing=!!finish
if(finish)base*=BB.comboFinish[finish.seq.length]*(1+clamp(s.mods[M.combo],0,BB.comboCap)/100)*(effect==='execute'?1+BB.execute*harmful.filter(h=>x.fx[h]).length:1)
let dmg=Math.ceil(s.atk*arcBoost(p,f,x)*base*(crit?1.65:1)*(deadly?BB.deadly[1]:1)*(x.fx['nguyền']?1.4:1)*(x.fx.shred?BB.shred:1)*(f.riposte&&!finish?BB.riposte:1)*splash*(fx['hào quang']?1.3:1)*(1+clamp(s.mods[M.damage],-60,BB.damageCap)/100)*strikeScale(f,s,x,k,el,crit))
f.finishing=false
if(finish&&(m.immune||x.elite?.includes('Miễn hệ')))x.fx.bare=BB.bare+1
if(!dmg){log('Miễn nhiễm hoặc còn khiên.');fxPush({t:'text',unit:x.uid,text:x.shield?'Chặn':'Miễn'});continue}
if(action==='seal'&&el===m.weak){x.fx.wound=BT.wound;x.fx.bare=BB.bare+1}
if(x.frenzy&&Math.random()<shedChance(s,f))x.frenzy=0
if(m.boss)dmg=Math.min(dmg,Math.ceil(x.max*BB.hitCap[x.tier===3?1:0]))
if(x.bulwark>0)x.bulwark-=dmg*((el===m.weak?2:1)*(sub?.t==='bulwark'?1+N.n/100:1)*(effect==='break'?BB.breaker:1)*(1+clamp(s.mods[M.combo],0,BB.comboCap)/100*BB.bulwarkCombo)-1)
x.struck=true;x.hp-=dmg;arcLeech(p,f,dmg)
const leech=Math.min(Math.floor(dmg*s.life/100),Math.ceil(s.hp*BB.leechTurn)-f.leeched);if(leech>0){f.leeched+=leech;p.hp+=leech}
p.mp+=Math.min(Math.floor(dmg*s.mana/100),Math.ceil(s.mp*BB.manaLeechTurn))
float(dmg,crit);fxPush({t:'hit',unit:x.uid,n:dmg,el,crit})
log((k?k.name:action==='seal'?'Ấn '+elements[i]:'Đòn thường')+' −'+dmg+(crit?' chí mạng':'')+(deadly?' hiểm':'')+(el===m.weak?' • trúng điểm yếu':''),'#ffdb61')
if(x.tell==='reflect'&&!f.reflected){f.reflected=true;const n=arcGuard(p,f,x,Math.ceil(s.hp*BB.reflect[x.tier||0]));p.hp-=n;log(m.name+' phản kích '+n+'.','#ff8774');fxPush({t:'hit',unit:'p',n,el:-1})}
last=dmg
if(sub)skillAfterHit(k,N,x,dmg,f,s)
if(x.hp<=0&&pas.killmp)p.mp+=Math.ceil(s.mp*pas.killmp/100)
}
// Lan trạng thái hại từ mục tiêu chính sang các kẻ còn lại.
if(sub?.t==='spread')for(const y of E)if(y!==e&&y.hp>0)for(const st of enemyHarm)if(e.fx[st]&&!['choáng','đóng băng','lock'].includes(st))y.fx[st]=Math.max(y.fx[st]||0,e.fx[st])
// Song thủ: sau đòn thường hoặc chiêu vật lý một đòn, tay trái có thể ra thêm một đòn nhẹ hơn.
if(s.dual&&last&&e.hp>0&&(action==='hit'||k&&k.secret==null&&k.el===-1&&!k.all&&!k.hits)&&roll(100)<BB.offhand[0]+pas.offhand){
 const n=Math.ceil(last*BB.offhand[1]);e.hp-=n;e.struck=true
 fxPush({t:'hit',unit:e.uid,n,el:-1});log('Tay trái ra đòn −'+n,'#ffdb61')
 if(pas.offbleed&&roll(100)<pas.offbleed)e.fx['chảy máu']=Math.max(e.fx['chảy máu']||0,2)
}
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
 if(effect==='ward')f.guardWard=BB.comboWard+1
}
}
f.previous=action;f.turn++;tick(f.cd);alliedTurn(e,f)
if(f.combo&&f.turn>f.combo.end){f.combo=null;log('Chuỗi combo quá hạn.')}
if(fx['triệu hồi'])e.hp-=Math.ceil(f.pet)
if(p.merc?.hp>0&&!p.merc.rest)e.hp-=5+Math.min(p.lv,L)*2+Object.values(p.merc.eq).reduce((n,x)=>n+2+baseOf(x).tier+x.r,0)
// Khiên huyết hấp thụ mọi nguồn sát thương cho tới khi vỡ.
for(const x of E)if(x.bulwark>0&&x.hp<x.before){
 x.bulwark-=x.before-x.hp
 if(x.bulwark>0)x.hp=x.before
 else{x.hp=Math.min(x.before,x.before+Math.ceil(x.bulwark));x.bulwark=0;x.fuse=0;log('Khiên huyết vỡ!','#9affbd')}
}else if(x.bulwark<0){x.bulwark=0;x.fuse=0}
p.hp=Math.min(s.hp,p.hp+s.regen);p.mp=Math.min(s.mp,p.mp+Math.ceil(s.mp*(BB.manaTurn+clamp(s.mods[M.regen],0,BB.regenCap)/100)));p.sp=Math.min(s.sp,p.sp+1)
for(let key of ['độc','cháy'])if(fx[key])p.hp-=arcGuard(p,f,null,2+L)
if(pas.lowheal&&p.hp>0&&p.hp<s.hp*BB.lowLife)p.hp=Math.min(s.hp,p.hp+Math.ceil(s.hp*pas.lowheal/100))
if(pas.clean&&roll(100)<pas.clean){const h=selfHarm.find(h=>fx[h]);if(h)delete fx[h]}
if(fx.maim){if(guard||action==='pot')delete fx.maim;else{const n=Math.ceil(s.hp*f.maim);p.hp-=n;fxPush({t:'hit',unit:'p',n,el:-1})}}
tick(fx)
if(f.guardWard)f.guardWard--
const hurt=(n,el,label,x)=>{n=arcGuard(p,f,x||null,Math.ceil(n*(f.guardWard?BB.ward:1)));if(!n)return;p.hp-=n;log(label+' gây '+n+' sát thương.','#ff8774');fxPush({t:'hit',unit:'p',n,el:el<0?-1:el});sound('hurt')}
for(let x of E.slice()){
if(x.hp<=0){x.warn=false;x.tell=null;continue}
const locked=!!x.fx.lock||(!x.protectedCast&&!x.fx.resolve&&(x.energy??100)<40)
const decoy=x.fx.decoy,weaken=x.fx.weaken,slow=x.fx['chậm']
if(!x.fx.rend)x.rend=0
if(x.energy!=null)x.energy=Math.min(100,x.energy+20)
x.noHeal=!!x.fx.wound;let m=foes[x.id],stun=x.fx['choáng']||x.fx['đóng băng']
for(let key of ['cháy','độc','chảy máu'])if(x.fx[key]&&!(x.bulwark>0))x.hp-=Math.ceil(s.atk*.36)
if(x.shield)x.hp=x.before
const wounded=x.fx.wound
tick(x.fx);if(x.hp<=0){x.warn=false;x.tell=null;continue}
if(x.healer!=null){const b=E[x.healer];if(b&&b.hp>0&&!b.fx.wound&&!stun){b.hp=Math.min(b.max,b.hp+Math.ceil(b.max*BB.addHeal));fxPush({t:'heal',unit:b.uid})}}
if(stun)continue
if(law(4)&&!wounded)x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*.01))
if(law(0)&&f.turn%3===0)hurt(Math.ceil(x.atk*(guard?.04:.23)),-1,'Tật Phong',x)
x.phase=m.boss?(x.hp<x.max*.33?3:x.hp<x.max*BT.phase?2:1):1
if(foeRotation(x).includes('stack'))x.stacks=guard?0:Math.min(BB.stackMax,(x.stacks||0)+1)
let acted=passives(x,f,s,guard,hurt),big=false,scale=1
if(!acted&&x.tell){
 if(locked){x.tell=null;x.rot++;x.fx.resolve||=BB.resolve}
 else if(x.tell==='heavy'){big=true;x.tell=null;x.rot++}
 else if(x.tell==='stack'){x.tell=null;x.rot++;if(x.stacks){big=true;scale=x.stacks/BB.stackMax;x.stacks=0}else{acted=true;log('Tầng tích lực đã tan.')}}
 else acted=special(x,f,s,guard,hurt)
}
x.warn=false;x.clock++
attack:if(!acted&&!x.inert){
let brain=m.boss?(m.brain+x.phase-1)%5:m.brain,ally=E.find(y=>y!==x&&!y.noHeal&&!y.fx.wound&&y.hp>0&&y.hp<y.max)
if(locked){big=false;brain=0}
if(big)x.protectedCast=false
if(m.boss&&x.phase===3&&!big&&brain===4&&!ally){brain=1;fx['nguyền']=2}
if(!big&&brain===4&&ally){ally.hp=Math.min(ally.max,ally.hp+2*x.atk);log('Địch chữa thương cho đồng đội.');fxPush({t:'heal',unit:ally.uid});break attack}
if(!big&&brain===3&&!m.boss&&E.length<4&&f.turn%3===1){const y=enemy('e'+m.f,L);y.uid=E.length;y.max=y.hp=Math.ceil(y.max*BB.pack[2]);y.atk=Math.ceil(y.atk*BB.packAtk[2]);E.push(y);planTell(y,f);log('Địch gọi viện binh.');break attack}
if(!big&&brain===5&&!m.boss&&!x.primed){x.primed=true;log('Thân địch căng phồng, sắp nổ! Thủ thế!');break attack}
let el=x.phase>1?m.weak:brain===1||big?m.res:-1,boom=brain===5&&!m.boss
if(boom){x.shield=false;x.hp=0}
if(slow&&!big&&!boom&&roll(100)<BB.slowMiss){log(m.name+' chậm chân, không kịp ra đòn.');fxPush({t:'text',unit:x.uid,text:'Chậm'});break attack}
const blocked=!big&&!boom&&roll(100)<s.block
if(blocked&&pas.blockheal)p.hp=Math.min(s.hp,p.hp+Math.ceil(s.hp*pas.blockheal/100))
if(!big&&!boom&&(blocked||roll(100)>clamp((1-f.gap.avoid)*clamp(115*(60+L*6)/(60+L*6+s.def)+(brain===2?15:0),35,95),0,100))){if(!blocked)arcDodge(p,f);log('Né hoặc chặn thành công.');fxPush({t:'text',unit:'p',text:blocked?'Chặn':'Né'});break attack}
const hard=!big&&roll(100)<BB.foeCrit
let dmg=incomingHit(x,f,s,el,big,guard,x.atk*(1-BB.swing+2*BB.swing*Math.random())*(hard?BB.foeCritMult:1)*(1+(x.frenzy||0)*BB.frenzy)*(weaken?.7:1)*(boom?2:x.aff==='Nhanh'?1.5:1)*(fx['hộ thể']||fx['hào quang']?.62:1)*(fx['nguyền']?1.35:1))
if(big)dmg=Math.ceil(dmg*scale)
if(f.trial?.h===1&&f.turn%NT.escortTurns===0&&!guard&&--f.trial.escort<=0)f.escortLost=true
if(decoy){
 const other=E.find(y=>y!==x&&y.hp>0)
 if(other)other.hp-=dmg
 else x.hp-=Math.ceil(dmg*.5)
 break attack
}
if(!big&&activePartner()&&Math.random()<NT.focus){
 const a=activePartner(),n=arcGuard(a,f,x,dmg)
 hurtAlly(a,n);fxPush({t:'hit',unit:'a',n,el})
}
else if(p.merc?.hp>0&&!p.merc.rest&&!big&&roll(3)===0){p.merc.hp=Math.max(0,p.merc.hp-dmg);log('Lính nhận thay '+dmg+' sát thương.')}
else{f.bigHit=big;dmg=arcGuard(p,f,x,dmg);f.bigHit=false;if(!dmg)break attack
if(!x.shield)x.hp-=Math.floor(dmg*Math.min(BT.reflectCap,s.mods[24]+(fx['hộ thể']&&f.thorn?f.thorn:0))/100)
if(f.counter&&fx[f.counter.on]&&!x.fx.resolve){x.fx[f.counter.st]=Math.max(x.fx[f.counter.st]||0,f.counter.dur+1);if(m.boss&&f.counter.st==='choáng')x.fx.resolve=BB.resolve+1}
p.hp-=dmg;log(m.name+' gây '+dmg+' sát thương.'+(big?' Đòn lớn!':''),'#ff8774');fxPush({t:'hit',unit:'p',n:dmg,el,crit:big||hard});sound('hurt')
if(big&&!guard){fx.maim=BB.maimTurns+1;f.maim=BB.maim[x.tier||0]}
if(big&&!guard&&!wounded){x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*BB.feed[x.tier||0]));log(m.name+' thị huyết, hồi lại sinh lực.','#ff8774');fxPush({t:'heal',unit:x.uid})}
if(!guard&&(x.aff==='Nguyền băng'||roll(100)<18)){let k=x.aff==='Nguyền băng'?'đóng băng':['cháy','đóng băng','choáng','độc','nguyền'][m.f%5];fx[k]=['choáng','đóng băng'].includes(k)?1:2}}
}
planTell(x,f)
if(x.warn)log('Đỏ rực rồi! Lượt sau mau thủ thế.','#ff5353')
}
if(f.flask)f.flask--
if(f.heroArc)arcEnd(p,f)
if(f.allyArc&&activePartner())arcEnd(activePartner(),f)
for(const x of E)if(x.shield&&x.wasShield&&x.before>0)x.hp=Math.max(x.hp,x.before)
for(let x of Object.values(p.eq))if(x.dur&&roll(5)===0&&!--x.dur)log(title(x)+' đã hỏng!',itemColor(x))
p.mp=clamp(p.mp,0,s.mp)
if(p.hp<=0&&pas.laststand&&!f.stood){f.stood=true;p.hp=1+Math.ceil(s.hp*pas.laststand/100);log('Ngươi gượng đứng dậy lần cuối.','#9affbd')}
if(p.hp<=0)return die()
if(!E.some(x=>x.hp>0))return victory()
if(e.hp<=0)f.target=E.findIndex(x=>x.hp>0)
}
function skillKind(k){return k.mode==='hồi phục'||k.effect==='offering'?'hồi':['hộ thể','hào quang','triệu hồi'].includes(k.mode)||['siphon','shell','step','mirror','debt','raise'].includes(k.effect)?'buff':k.all?'diện rộng':'đơn'}

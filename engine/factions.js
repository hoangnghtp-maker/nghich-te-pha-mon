const factionKeys=Object.keys(factionHouses)
const factionOwners=[...factionKeys,'self']
function factionInit(v=p,legacy=true){
 if(v.factions?.version===1){
  const n=v.factions,a=v.nt.partner
  if(a&&!n.allies[a.id])n.allies[a.id]={status:a.dead?'chết':'theo'}
  if(n.events[18]==='cũ'&&!n.weapon)delete n.events[18]
  return n
 }
 const cores=legacy?Object.fromEntries(v.nt.cores.map(i=>[i,'minh'])):{}
 const events={}
 if(legacy){
  const past=[[1,0],[2,0],[3,0],[4,2],[5,4],[6,3],[7,5],[8,6],[9,7],[10,8],[11,8],[14,9],[15,11],[16,12],[17,16],[22,18],[23,22],[24,23],[25,23]]
  for(const [id,q] of past)if(v.quests[q]>=2||v.nt.cores.includes(q))events[id]='cũ'
  if(v.nt.closed)events[26]=events[27]='cũ'
 }
 const n=v.factions={version:1,cores,regions:{},rel:{minh:Math.min(4,2+Object.keys(cores).length),liep:2,kim:2},
  known:legacy&&Object.keys(cores).length?factionKeys.slice():[],events,allies:{},fixed:{},camp:0}
 if(cores[22])n.vanDead=true
 for(const q of v.nt.cores)if(cores[q]){const m=quests[q].m;n.regions[m]=cores[q];n.regions[m-m%5]=cores[q]}
 if(v.nt.partner)n.allies[v.nt.partner.id]={status:v.nt.partner.dead?'chết':'theo'}
 if(v.nt.lost)n.allies[v.nt.lost]={status:'chết'}
 return n
}
function factionKnow(...ids){const n=factionInit();for(const id of ids)if(id)addOnce(n.known,id)}
function factionShift(id,n){const r=factionInit().rel;r[id]=clamp(r[id]+n,0,4);factionKnow(id)}
function factionCount(id){return Object.values(factionInit().cores).filter(x=>x===id).length}
function factionCamp(){
 const n=factionInit(),count=factionCount('self')
 n.camp=count>=6?3:count>=3?2:count>=1?1:0
 return n.camp
}
function factionOwner(map=p.map){
 const n=factionInit()
 return n.regions[map]??n.regions[map-map%5]??(['minh','kim','kim','minh'][maps[map].act])
}
function factionAssign(q,id){
 const n=factionInit()
 if(!factionOwners.includes(id)||!p.nt.cores.includes(q)||n.cores[q])return false
 const m=quests[q].m
 n.cores[q]=id;n.regions[m]=id;n.regions[m-m%5]=id
 factionKnow(...factionKeys)
 if(id==='self'){
  for(const key of factionKeys)factionShift(key,-1)
  if(factionCamp()===1&&!companion()&&!n.allies.n5)factionRecruit('n5')
 }
 else{
  factionShift(id,1)
  if(id==='liep'){factionShift('minh',-1);p.gold+=fights(2.5);foundItem(loot(p.lv,90))}
  if(id==='minh'){factionShift('liep',-1);rest();if(!companion()&&!n.allies.n0)factionRecruit('n0')}
  if(id==='kim')foundItem({id:'g8'})
 }
 return true
}
const factionGearScore=x=>x.dur?1+Math.floor((baseOf(x).tier+x.r)/4):0
function factionPace(armor=true){return p.lv+Object.entries(p.eq).reduce((sum,[slot,x])=>sum+(armor||slot!=='1'?factionGearScore(x):0),0)}
// Sức ba phe đi theo tháp của vùng đang đứng, không theo sức người chơi: cùng cấp với vùng, máu và công bằng FACTION_VS_TOWER lần quái tháp.
// Phe giữ thêm một lõi tháp thì người của phe đó mạnh thêm FACTION_PER_CORE; giữ cả 9 lõi vẫn dưới sức tháp.
const FACTION_VS_TOWER=.8,FACTION_PER_CORE=.02
function factionBase(){return maps[p.map].level}
function factionPower(id,offset){
 const n=factionInit(),rank=factionFoes[id]?.rank
 return Math.max(n.fixed[id]??0,factionBase()+(offset??(rank===4?4:rank===3?2:rank===2?1:rank===0?-1:0)))
}
function factionReady(id){
 const n=factionInit(),e=n.events,m=p.map,q=p.quests,core=i=>p.nt.cores.includes(coreQuests[i-1])
 switch(id){
 case 1:return m===0
 case 2:return e[1]&&m<=1
 case 3:return m===1
 case 4:return core(1)
 case 5:return core(2)
 case 6:return m===3&&q[3]>=1
 case 7:return core(3)
 case 8:return m===5
 case 9:return m===6&&n.rel.minh>=2
 case 10:case 11:return core(4)
 case 12:return m>=5&&(n.refusals>=2||factionCount('minh')>=2)
 case 13:return e[12]&&companion()?.id==='n0'&&activePartner()
 case 14:return m===8&&q[9]>=1
 case 15:return core(6)
 case 16:return m===10
 case 17:return q[16]>=2&&m>=10
 case 18:return core(7)
 case 19:return n.weapon&&n.rel.liep<3&&!e[24]
 case 20:return m>=10&&n.lam>=2&&companion()?.id==='n0'&&activePartner()
 case 21:return m>=10&&m<15&&!core(8)&&!n.vanDead&&factionPace()>factionPower('van_dang')
 case 22:return m===16&&q[18]>=1
 case 23:return core(8)
 case 24:return m===19&&q[23]===1&&!core(9)
 case 25:return m===19&&e[24]&&q[23]===1&&!p.clear.includes(19)&&!core(9)&&towerReady(19)
 case 26:return p.nt.cores.length===9&&p.quests[41]===1&&[15,19].includes(m)&&atBell()
 case 27:return p.nt.closed
 case 32:return n.camp>=2
 default:return false
 }
}
function factionNext(){
 if(p.fight||p.realm||p.den!==null||p.dead||loss||p.queue.length)return null
 const n=factionInit(),pending=p.nt.cores.find(q=>!n.cores[q])
 const before={2:4,4:5,5:7,11:15,17:18,22:23}[pending]
 if(before&&!n.events[before])return {id:before}
 if(pending!=null)return {core:pending}
 for(const [id,a] of Object.entries(n.allies)){
  if(a.status==='bị bắt'&&!a.rescue)return {id:28,ally:id}
  if(a.status==='chết'){
   if(!a.relic)return {id:29,ally:id}
   if(!a.heir)return {id:30,ally:id}
   if(!a.revenge)return {id:31,ally:id}
  }
 }
 for(let id=1;id<=32;id++)if(!n.events[id]&&factionReady(id))return {id}
}
function factionRecruit(id,heir=false){
 const n=factionInit(),c=allies.find(([i])=>'n'+i===id)[1]
 if(!heir&&p.nt.partner?.id===id)return
 if(p.nt.partner?.id!==id&&p.nt.partner)p.nt.partner.hp>0&&p.box.push(...Object.values(p.nt.partner.eq))
 const a=p.nt.partner={id,c,lv:p.lv,xp:0,eq:{},mp:NT.mana,trip:0,record:recordNT()}
 a.hp=maxAlly(a);p.quests[40]=3
 const state=n.allies[id]??={}
 if(heir)state.successor=true
 else state.status='theo'
 if(id==='n0'&&!heir)n.lam=Math.max(1,n.lam||0)
}
function factionAllyState(id,status,foe){
 const n=factionInit(),a=companion()
 n.allies[id]={status,foe,gear:a?.id===id?a.eq:{},successor:n.allies[id]?.successor}
 if(a?.id===id)p.nt.partner=null
}
function factionAllyName(id){
 return factionInit().allies[id]?.successor?factionCast[id].heir:actorNames[id]
}
function factionForge(u){const x=unique(uniques.find(x=>x.id===u));x.known=true;foundItem(x);return x}
function factionWeapon(){
 const n=factionInit()
 if(n.weapon)return
 n.weapon=true;factionForge(factionWeapons[p.c][0])
}
function factionOfferItem(){const b=rollBase(Math.min(11,Math.floor(p.lv/5)));foundItem(make(b,2))}
function factionEnding(){
 const n=factionInit(),count=id=>Object.values(n.regions).filter(x=>x===id).length
 return factionOwners.reduce((a,b)=>count(b)>count(a)||count(b)===count(a)&&factionCount(b)>factionCount(a)?b:a)
}
function factionFinish(id,outcome='xong',ally){
 const n=factionInit()
 n.events[id]=outcome
 if(ally){
  const a=n.allies[ally]
  const key={28:'rescue',29:'relic',30:'heir',31:'revenge'}[id]
  if(key)a[key]=outcome
 }
}
// Cảnh "quái khủng": còn yếu hơn nó nhiều thì không cho vào trận, kể cảnh trốn thoát rồi ghi kết quả 'trốn'.
let factionLastScene=null
const factionFleeScenes={
 3:'Con quái chưa kịp quay hẳn đầu thì ta đã lùi vào bãi lau, nín thở bò tới mép nước. Sau lưng, tiếng xương lính gãy răng rắc. Với sức ta bây giờ, đứng lại là chết.',
 14:{rescue:'Ta lách vào gầm xe, ghì vai nhấc càng xe lên vừa đủ để Thanh Liên rút chân ra. Độc Giác húc lật cỗ xe kế bên. Hai đứa lăn xuống rãnh cát, bò mãi tới khi không còn nghe tiếng nó.',pass:'Ta lùi khỏi đoàn xe, nấp sau đồi cát. Độc Giác lật hết cỗ này tới cỗ khác rồi mới bỏ đi. Lúc ta quay lại, chỗ Thanh Liên nằm chỉ còn vệt máu kéo dài.'}
}
function factionStart(id,ids,opt={}){
 const n=factionInit(),power=opt.power??factionPower(ids[0],opt.offset)
 if(opt.forced&&!opt.escape&&factionFleeScenes[id]&&power>=factionPace()+2){
  const t=factionFleeScenes[id]
  factionLastScene=typeof t==='string'?t:t?.[opt.choice]||null
  factionFinish(id,'trốn',opt.ally)
  return null
 }
 start(ids,opt.kind||'phe',Math.max(1,power-p.diff*BT.areaStep))
 const f=p.fight
 if(!f)return
 f.faction={id,power,ally:opt.ally,escape:!!opt.escape,ambush:id===12,duel:id===21}
 f.faction.forced=!!opt.forced&&factionCanEscape(f)&&p.hp*2>=calc().hp
 const profiles={sat_ba:[1.2,1.15],anh_that:[.9,1.3],thiet_lang:[1.4,1.1],hac_tieu:[1.3,.95],van_dang:[1.35,1.05],doc_giac:[1.5,1.2],b11:[1.2,1.08]}
 for(const x of f.es){
  const [hp,atk]=profiles[x.id]??[[.85,.85],[1,1],[1.15,1.12]][factionFoes[x.id]?.rank??1]
  const house=factionFoes[x.id]?.house,k=f.kind==='trùm'?1:FACTION_VS_TOWER*(1+FACTION_PER_CORE*(house?factionCount(house):0))
  x.max=x.hp=Math.ceil(x.max*hp*k);x.atk=Math.ceil(x.atk*atk*k)
 }
 if(opt.forced)f.es[0].clock=BB.period[f.es[0].tier]-1
 const line=factionSpeech(ids[0],'mo',f)
 if(line)log(line,'#ffb375')
 return f
}
function factionSpeech(id,tinhHuong,f=p.fight){
 const foe=factionFoes[id]
 if(!foe?.house)return ''
 const cheDo=f?.faction?.duel?'thachDau':'that'
 const line=chonThoaiPhe(id,tinhHuong,factionInit().rel[foe.house],{cheDo})
 return line?foes[id].name+' · '+line:''
}
function factionCanEscape(f=p.fight){
 return !!f?.faction&&(f.faction.escape||f.faction.power>=factionPace()+2)
}
function factionEscapeOptions(){
 const minimum=fights(2)
 return [
  ...p.bag.map((x,i)=>({x,i,where:'bag'})),
  ...Object.entries(p.eq).map(([i,x])=>({x,i,where:'eq'}))
 ].filter(a=>isGear(a.x)&&price(a.x)>=minimum)
}
function factionEscape(cost,where,i){
 const f=p.fight
 if(!factionCanEscape(f)||p.hp*2<calc().hp)return false
 const n=factionInit()
 if(cost==='gear'){
  const a=factionEscapeOptions().find(a=>a.where===where&&a.i===i)
  if(!a)return false
  if(where==='bag')p.bag.splice(i,1);else delete p.eq[i]
 }else if(cost==='ally'){
  const a=activePartner()
  if(!a)return false
  const power=a.lv+Object.values(a.eq).reduce((s,x)=>s+factionGearScore(x),0)
  factionAllyState(a.id,power+2>=f.faction.power?'bị bắt':'chết',f.es[0].id)
 }else if(cost==='wound'){n.wound=true;p.gold=0}
 else return false
 shareReport(f);p.fight=null
 p.hp=Math.min(p.hp,calc().hp)
 factionAfterBattle(f,'trốn')
 log('Đã bỏ trốn.','#ffb375')
 return true
}
function factionShopPrice(price,owner=factionOwner()){
 if(owner==='self')return Math.ceil(price*.85)
 const rank=factionInit().rel[owner]
 return Math.ceil(price*factionHouses[owner].rates[rank<2?0:rank===2?1:2])
}
function factionStock(){
 const n=factionInit(),owner=factionOwner()
 if(owner==='kim')return n.delivery==='xong'?['g8','g13','r9']:['g8','r4']
 if(owner==='minh')return ['g3']
 if(owner==='liep')return ['r5']
 return factionCamp()>=2?['r4','g8']:[]
}
const factionCalc=calc
calc=function(eq=p.eq){
 const noArmor=p.fight?.faction?.ambush
 if(noArmor&&eq[1]){eq={...eq};delete eq[1]}
 const s=factionCalc(eq)
 if(p.factions?.wound)s.hp=Math.max(1,Math.floor(s.hp*.6))
 return s
}
function factionLock(){
 const n=factionInit()
 if(p.map<5||p.map===5)n.fixed.van_dang??=factionBase()+3
 if(p.map===5&&!n.vanLocked){n.fixed.van_dang=factionBase()+3;n.vanLocked=true}
 if(p.map===16&&p.quests[18]>=1)n.fixed.doc_giac??=factionBase()
 if(p.map===19&&p.quests[23]===1)n.fixed.b11??=factionBase()+4
}
function factionSupport(f){
 const n=factionInit()
 if(f.faction?.id!==25&&f.faction?.id!==26)return
 const support=factionKeys.filter(id=>n.rel[id]===4).length+(n.camp===3?1:0)
 if(!support)return
 for(const x of f.es)x.hp=Math.max(1,x.hp-Math.ceil(x.max*.07*support))
 log('Quân tiếp viện tới giữ bên sườn.','#9affbd')
}
function factionAfterBattle(f,outcome){
 const meta=f.faction
 if(!meta)return
 const n=factionInit(),{id,ally}=meta,win=outcome==='thắng'
 if(id===0){if(win){const house=factionFoes[f.es[0].id].house;factionShift(house,-1)}return}
 factionFinish(id,outcome,ally)
 if(id===2)factionShift('minh',win?1:-1)
 if(id===6&&win){factionRecruit('n2');factionShift('liep',-1)}
 if(id===7){
  if(!win&&p.nt.cores.includes(5))factionAssign(5,'liep')
  if(win)factionShift('minh',1)
 }
 if(id===9){
  n.water=win?Math.max(1,3-Math.floor(f.turn/3)):0
  if(win)factionShift('minh',1)
  log(n.water===3?'Cả ba xe chở nước đã về tới trấn.':n.water===0?'Không còn xe nước nào về tới trấn.':'Đoàn chở nước mất '+(3-n.water)+' xe.')
 }
 if(id===10){n.delivery=win?'xong':'hỏng';if(win)factionShift('kim',1)}
 if(id===14&&win){factionRecruit('n3');factionShift('kim',1)}
 if(id===14&&!win&&n.allies.n3?.status==='theo')factionShift('kim',1)
 if(id===17){n.regions[10]=win?'minh':'liep';n.tanSa='chết';factionShift('liep',win?-1:1)}
 if(id===18&&win)factionWeapon()
 if(id===21&&win)factionShift('minh',1)
 if(id===22&&win)factionForge('u96')
 if(id===28&&win){
  const a=n.allies[ally],gear=a.gear
  factionRecruit(ally,a.successor)
  a.status='theo';p.nt.partner.eq=gear;p.nt.partner.hp=maxAlly(p.nt.partner)
 }
 if(id===31&&win)factionShift(factionFoes[f.es[0].id]?.house||'liep',-1)
}
function factionDefeat(f){
 if(!f?.faction)return null
 const id=f.faction.id,n=factionInit()
 if(f.faction.duel){
  p.fight=null;p.hp=1;factionFinish(id,'thua');log('Vân Đằng hạ kiếm. Trận tỷ thí đã kết thúc.')
  return false
 }
 const a=companion()?.trip?null:companion()
 return old=>{
  const v=factionInit(old)
  v.events[id]='thua'
  if(f.faction.ally&&v.allies[f.faction.ally])v.allies[f.faction.ally][id===28?'rescue':'revenge']='thua'
  if(id===7){v.cores[5]='liep';v.regions[4]=v.regions[0]='liep'}
  if(id===9)v.water=0
  if(id===10)v.delivery='hỏng'
  if(id===17){v.regions[10]='liep';v.tanSa='chết'}
  if(id===19){v.weapon=true;v.stolen=true;const lost=x=>!factionWeapons.some(a=>a[0]===x.unique);old.bag=old.bag.filter(lost);old.box=old.box.filter(lost);for(const [i,x] of Object.entries(old.eq))if(!lost(x))delete old.eq[i]}
  if(a&&!a.dead&&id!==25&&id!==26){
   const current=old.nt.partner?.id===a.id?old.nt.partner:null
   v.allies[a.id]={status:'bị bắt',foe:f.es[0].id,gear:current?.eq||{},successor:n.allies[a.id]?.successor}
   if(current)old.nt.partner=null
  }
 }
}
function factionAfterVictory(f){
 if(f.faction)factionAfterBattle(f,'thắng')
 if(f.kind==='trùm'&&f.es[0].id==='b2'&&p.quests[5]===1)factionInit().akinHP=f.remaining
 if(f.kind==='lõi'&&f.core===5&&factionInit().akinHP)p.hp=Math.min(p.hp,factionInit().akinHP)
 const a=companion(),n=factionInit()
 if(f.faction&&a?.dead&&n.allies[a.id]?.status!=='chết')factionAllyState(a.id,'chết',f.es[0].id)
 if(p.nt.lost&&!n.allies[p.nt.lost])n.allies[p.nt.lost]={status:'chết',foe:f.es[0].id}
 factionRest()
}
function factionPatrol(){
 const owner=factionOwner()
 if(!factionHouses[owner]||p.fight||p.realm||p.den!==null)return
 factionKnow(owner)
 factionStart(0,[owner+'2',owner+'1',owner+'0'])
}
function factionFinalBoss(){
 factionLock()
 if(!factionInit().events[24])factionChoose({id:24},'fight')
 const f=factionStart(25,['b11'],{kind:'trùm',power:factionInit().fixed.b11})
 if(f)factionSupport(f)
}
function factionGate(f){
 f.faction={id:26,power:f.L}
 factionSupport(f)
}
function factionRest(){
 const n=factionInit()
 if(n.lamAway){
  n.lamAway--
  if(!n.lamAway&&n.allies.n0?.status==='rời đội'){
   n.allies.n0.status='theo'
   if(companion()?.id==='n0')companion().trip=0
  }
 }
}
function factionChoose({id,ally},choice){
 const n=factionInit()
 if(p.fight||!id||n.events[id]&&id<=27)return
 const finish=()=>factionFinish(id,'xong',ally)
 const battle=(ids,opt={})=>factionStart(id,ids,{ally,...opt})
 switch(id){
 case 1:return finish()
 case 2:
  factionKnow('minh','liep')
  if(choice==='fight')return battle(['sat_ba'],{offset:3})
  factionShift('minh',-1);return finish()
 case 3:return battle(['doc_giac'],{forced:true})
 case 4:factionKnow(...factionKeys);return finish()
 case 5:{
  const cost=fights(3)
  if(choice==='pay'&&p.gold<cost)return false
  if(choice==='pay'){p.gold-=cost;factionShift('minh',1);factionShift('kim',1)}
  else if(choice==='witness')factionShift('minh',1)
  else if(companion()?.id==='n0'){companion().trip=3;n.lamAway=3;n.allies.n0={status:'rời đội'}}
  return finish()
 }
 case 6:
  if(choice==='fight')return battle(['liep1','liep0'])
  factionAllyState('n2','bị bắt','sat_ba');n.allies.n2.rescue='từ chối'
  factionShift('liep',1);p.gold+=fights(4);return finish()
 case 7:
  if(choice==='cede'){factionAssign(5,'liep');return finish()}
  if(choice==='escape'&&p.hp*2<calc().hp)return
  return battle(['sat_ba','liep1'],{offset:2,escape:choice==='escape',forced:choice==='escape'&&p.hp*2>=calc().hp})
 case 8:factionKnow('kim');return finish()
 case 9:
  if(choice==='fight')return battle(['liep1','liep0','liep0'])
  n.water=0;return finish()
 case 10:
  if(choice==='fight'){n.delivery='đã nhận';return battle(['liep1','liep1'])}
  return finish()
 case 11:
  if(choice==='drink'){factionOfferItem();n.palaceTip=true;factionShift('liep',1);log('Cừu Liệt chỉ lối hẹp phía đông Hoàng Sa Điện.');return finish()}
  n.refusals=(n.refusals||0)+1
  if(n.refusals>=2)return finish()
  return
 case 12:
  if(choice==='escape'&&p.hp*2<calc().hp)return
  return battle(['anh_that','liep0','liep1'],{offset:1,escape:choice==='escape',forced:choice==='escape'})
 case 13:n.lam=Math.max(2,n.lam||0);return finish()
 case 14:
  if(choice==='rescue')factionRecruit('n3')
  return battle(['doc_giac'],{forced:true,choice})
 case 15:
  if(choice==='kim'||choice==='liep'){factionAssign(11,choice);return finish()}
  return finish()
 case 16:factionKnow('kim');return finish()
 case 17:
  if(choice==='minh')return battle(['thiet_lang','liep1'])
  n.regions[10]='liep';n.tanSa='chết'
  if(choice==='liep')factionShift('liep',1)
  return finish()
 case 18:
  if(choice==='forge'&&factionCamp()>=2){factionWeapon();return finish()}
  if(choice==='trade'){
   const q=coreQuests.find(q=>n.cores[q]==='self')
   if(q==null)return false
   n.cores[q]='kim';factionShift('kim',1);factionCamp();factionWeapon();return finish()
  }
  return battle(['hac_tieu'])
 case 19:return battle(['b11'],{forced:true})
 case 20:n.promise=choice==='promise';return finish()
 case 21:
  if(n.vanDead||p.nt.cores.includes(22))return
  if(choice==='fight')return battle(['van_dang'])
  return finish()
 case 22:return battle(['doc_giac'])
 case 23:
  n.vanDead=true;factionForge('u95')
  if(choice==='join'&&n.camp>0){n.regions[15]='self';n.refugees=true}
  return finish()
 case 24:
  n.betrayal=choice
  if(choice==='accept'&&n.rel.liep>=3){p.gold+=fights(5);factionShift('minh',-1)}
  else if(n.rel.liep>=3)factionShift('liep',-1)
  return finish()
 case 25:return factionFinalBoss()
 case 26:return realGate()
 case 27:n.ending=factionEnding();return finish()
 case 28:
  if(choice==='fight')return battle([factionFoes[n.allies[ally].foe]?n.allies[ally].foe:'liep2'],{offset:2})
  return finish()
 case 29:
  factionForge(factionKeepsakes[2+Object.keys(factionCast).indexOf(ally)][0])
  return finish()
 case 30:
  if(choice==='accept')factionRecruit(ally,true)
  return finish()
 case 31:{
  const foe=n.allies[ally].foe
  if(choice==='fight')return battle([foes[foe]&&foe!=='b11'?foe:'liep2'],{offset:2})
  return finish()
 }
 case 32:n.deserters=true;if(!companion()&&!n.allies.n5)factionRecruit('n5');return finish()
 }
}

// Pháp Sư đứng sau người chắn: lính mượn trâu hơn và đỡ 2 trong 3 đòn thường (nghề khác 1 trong 3).
const HO_PHAP=Object.freeze({life:1.15})
// Tử Linh Sư giữ một cái xác để gọi lên. grade: sức vật triệu hồi theo hạng xác (quái thường, tinh anh, trùm); human: xác người (lính, thủ lĩnh phe).
// Xác thấp hơn ta quá `stale` cấp thì yếu đi. Dùng xác người `uses` trận thì Đồng Tế Minh ghét thêm một bậc; đã Thù địch thì `hunt`% lần đi săn bị họ chặn đánh.
const XAC=Object.freeze({grade:[1.1,1.25,1.5],human:[1.4,1.75],stale:5,old:.8,quay:.5,uses:3,hunt:25})
function xacCua(x,L){
 const h=factionFoes[x.id]?.house?factionFoes[x.id]:null,boss=!!foes[x.id].boss
 return {name:foes[x.id].name,lv:L,human:!!h,k:h?XAC.human[h.rank>=3||boss?1:0]:XAC.grade[boss?2:x.tier?1:0]}
}
function xacSuc(c=p.xac){return c?c.k*(c.lv<p.lv-XAC.stale?XAC.old:1):1}
function xacTen(c){return c.name+' cấp '+c.lv+(c.human?' (xác người)':'')}
function xacSauTran(f){
 if(p.c!==2||f.faction?.duel)return
 const all=f.es.map(x=>xacCua(x,f.L)),best=l=>l.sort((a,b)=>xacSuc(b)-xacSuc(a))[0]
 const beast=best(all.filter(c=>!c.human)),man=best(all.filter(c=>c.human))
 if(beast&&xacSuc(beast)>xacSuc()){p.xac=beast;log('Ta giữ lại xác '+xacTen(beast)+' để gọi lên trong trận sau.','#b79cff')}
 p.xacNguoi=man&&xacSuc(man)>xacSuc()?man:null
 if(p.xacNguoi)log('Xác '+p.xacNguoi.name+' còn nguyên. Ta có thể lấy nó trong bảng Đi cùng, nhưng Đồng Tế Minh sẽ không tha kẻ dùng xác người.','#b79cff')
}
function xacLay(){if(p.xacNguoi){p.xac=p.xacNguoi;p.xacNguoi=null}}
function xacBo(){p.xac=null}
function xacDung(f){
 if(p.c!==2||!p.xac)return 1
 if(p.xac.human&&!f.xacNguoi){
  f.xacNguoi=true
  const n=factionInit()
  n.xac=(n.xac||0)+1
  if(n.xac%XAC.uses===0&&n.rel.minh>0){factionShift('minh',-1);log('Tin ta gọi xác người lên đã tới tai Đồng Tế Minh. Họ ghét ta thêm một bậc.','#ff9a8a')}
 }
 return xacSuc()
}
function xacBiSan(){
 if(p.c!==2||!p.xac?.human||factionInit().rel.minh>0||roll(100)>=XAC.hunt)return false
 log('Người của Đồng Tế Minh chặn đường: “Kẻ đào xác người kia, đứng lại!”','#ff9a8a')
 factionStart(0,['minh2','minh1'],{escape:true})
 return !!p.fight
}

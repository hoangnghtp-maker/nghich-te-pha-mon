function ntEvent(id){
 if(!Object.hasOwn(ntHooks,id))throw Error(id)
 const events=p.nt.journal??=[]
 events.push(id)
 if(events.length>100)events.shift()
 log(ntHooks[id])
 // Trang sự kiện chỉ phát lần đầu; các lần sau chỉ ghi nhật ký.
 const page=dialogueById[id]
 if(page&&!page.disabled&&!p.pages.includes(id)){p.pages.push(id);addOnce(p.queue,id)}
}
function recordNT(){return {cores:[],traces:[],solo:false,low:false,mobile:false,floor:0,attempts:[0,0,0,0],done:[],pending:null,branch:null}}
function initNT(v,fresh=false){
 if(skills[v.hot]?.passive)v.hot=Object.keys(v.learn).map(Number).find(i=>v.learn[i]&&!skills[i].passive)??null
 if(!v.nt){
  const completed=coreQuests.filter(i=>v.quests[i]>=2)
  v.nt={id:fresh?(globalThis.crypto?.randomUUID?.()||Date.now()+'-'+v.seed):'old-'+v.seed,
   cores:completed,guard:null,blood:0,events:[],closed:false,materials:0,partner:null,record:recordNT()}
  v.nt.record.cores=completed.slice()
  if(!fresh&&v.quests[23]===3){v.quests[41]=1;v.finale=false;if(v.scene===10||v.scene===11)v.scene=null}
 }
 while(v.quests.length<52)v.quests.push(0)
 for(let i=40;i<52;i++)v.quests[i]??=0
 v.queue=v.queue.filter(id=>!dialogueById[id]?.disabled)
 if(dialogueById[v.reading?.id]?.disabled)delete v.reading
 return v
}
function ntKey(v){return 'nt.'+v.nt.id}
function ntRecall(v){
 const n=v.nt,old=readRaw(ntKey(v))
 if(!old)return
 const unseen=n.events.filter(id=>!old.events.includes(id)).length
 n.blood=Math.max(n.blood,old.blood+unseen*NT.death*NT.base*NT.minute)
 for(const id of old.events)addOnce(n.events,id)
 for(const q of old.cores||[]){
  addOnce(n.cores,q);addOnce(n.record.cores,q)
  if(v.quests[q]===1&&n.guard===q){v.quests[q]=2;n.guard=null}
 }
 if(v.hc&&old.lost&&!n.lost){
  if(n.partner)v.box.push(...Object.values(n.partner.eq))
  n.partner=null;n.lost=old.lost;v.quests[40]=3
 }
 for(const [a,k] of [[n.record,'hero'],[n.partner?.record,n.partner?.id]]){
  if(!a||!old[k])continue
  const b=old[k]
  for(const id of b.done){
   addOnce(a.done,id)
   if(a===n.record){
    const index=+id.slice(1)
    while(v.quests.length<=index)v.quests.push(0)
    v.quests[index]=3
   }
  }
  a.attempts=a.attempts.map((x,i)=>Math.max(x,b.attempts[i]))
  if(!a.branch&&b.pending!=null)a.pending=b.pending
 }
}
function ntRemember(){
 if(typeof localStorage==='undefined')return
 ntRecall(p)
 const n=p.nt,old=readRaw(ntKey(p))||{}
 const store=a=>({done:a.done,attempts:a.attempts,pending:a.branch?.h??a.pending})
 Object.assign(old,{cores:n.cores,lost:n.lost,blood:n.blood,events:n.events,hero:store(n.record)})
 if(n.partner)old[n.partner.id]=store(n.partner.record)
 localStorage.setItem(key(ntKey(p)),JSON.stringify(old))
}
function bloodRate(n=p.nt.cores.length){return Math.max(NT.floor,NT.base-NT.perCore*n)}
function blood(){return p.nt.blood/(NT.base*NT.minute)}
function danger(){return Math.min(NT.maxPower,Math.floor(blood()/NT.step)*NT.perStep)}
function bloodTick(seconds,event=null){
 const n=p.nt
 if(n.closed||p.dead||loss||p.realm||p.fight?.kind==='tháp'||!Number.isFinite(seconds)||seconds<0)return
 if(event){
  if(n.events.includes(event))return
  n.events.push(event);n.blood+=NT.death*NT.base*NT.minute
 }else n.blood+=seconds*bloodRate()
 ntRemember()
}
function coreHere(){
 const i=p.nt.guard
 return i!=null&&p.map===quests[i].m&&p.quests[i]===1&&!p.nt.cores.includes(i)&&!p.fight&&!p.realm&&p.den===null
}
function breakCore(){
 if(!coreHere())return
 start([maps[p.map].mobs[0]],'lõi')
 p.fight.core=p.nt.guard
}
function realGate(){
 if(!atBell()||p.quests[41]!==1||p.nt.cores.length!==coreQuests.length||p.realm||![15,19].includes(p.map))return
 ntEvent('gap_su_gia');start(['b27'],'q41',NT.gateLevel)
}
function closeGate(){
 ntEvent('ha_su_gia');ntEvent('tra_q41')
 p.nt.closed=true;p.quests[41]=3;p.ending=true;p.finale=true
 endSeason();trigger('ket','giai_phong')
 p.unlock=Math.max(p.unlock,Math.min(2,p.diff+1))
 p.scene=p.diff===2?11:10
 if(p.diff===2)p.plus=true
}
function companion(){return p.nt.partner}
function activePartner(){
 const a=companion()
 return a&&!a.trip&&!a.dead&&!a.rest&&a.hp>0?a:null
}
function maxAlly(a){
 return Math.floor((NT.hp+NT.hpLevel*a.lv+Object.values(a.eq).reduce((s,x)=>s+NT.armor*(1+baseOf(x).tier)+x.mods[2],0))*(a.wound?1-NT.penalty:1))
}
function recruit(i){
 if(!inTown()||companion()||p.quests[40]===3||!allies[i])return
 const [id,c]=allies[i],a=p.nt.partner={id:'n'+id,c,lv:p.lv,xp:0,eq:{},mp:NT.mana,trip:0,record:recordNT()}
 a.hp=maxAlly(a);p.quests[40]=3;ntEvent('chon_dong_hanh')
}
function allyXP(a,x){
 if(a.lv>=NT.cap)return
 a.xp+=x
 while(a.lv<NT.cap&&a.xp>=NT.levelXP+a.lv*NT.levelStep){
  a.xp-=NT.levelXP+a.lv*NT.levelStep;a.lv++;a.hp=maxAlly(a)
 }
}
function swapAlly(i,slot){
 const a=companion()
 if(!a||p.fight||a.trip||a.dead)return
 const x=p.bag[i]
 if(i>=0){
  if(!isGear(x)||!x.known||baseOf(x).lv>a.lv||baseOf(x).slot>=8)return
  slot=baseOf(x).slot;p.bag.splice(i,1)
 }
 const prev=a.eq[slot]
 if(i>=0)a.eq[slot]=x
 else delete a.eq[slot]
 if(prev)give(prev)
 a.hp=Math.min(a.hp,maxAlly(a))
}
function dispatch(){
 const a=activePartner()
 if(!a||!atBell())return
 a.trip=NT.minTrip+roll(NT.maxTrip-NT.minTrip+1);p.quests[50]=1;ntEvent('dong_hanh_di')
}
function returnAlly(a){
 p.quests[50]=3;ntEvent('dong_hanh_ve')
 allyXP(a,NT.tripXP)
 const tier=Math.min(11,Math.floor((a.lv-1)/5))
 switch(roll(3)){
 case 0:p.gold+=a.lv*NT.rewardGold;break
 case 1:foundItem(make(bases[tier*16+roll(16)],1));break
 default:foundItem({id:gems[roll(5)*5+Math.min(4,Math.floor(a.lv/12))].id})
 }
 if(Math.random()<NT.wound){a.wound=true;ntEvent('dong_hanh_bi_thuong')}
 a.hp=Math.min(a.hp,maxAlly(a))
}
function deathSite(){return [p.diff,p.map,p.den,p.realm?.token.seed??null,p.fight?.kind==='tháp'?p.floor:null]}
function hurtAlly(a,dmg){
 a.hp=Math.max(0,a.hp-dmg)
 if(a.hp)return
 a.dead=true;ntEvent('dong_hanh_chet')
 if(p.hc){
  for(const x of Object.values(a.eq))give(x)
  p.nt.lost=a.id;p.nt.partner=null;ntRemember()
 }else{a.site=deathSite();a.mark=false;p.quests[51]=1}
}
function atMark(){
 const a=companion()
 if(!a?.dead||a.mark||p.fight)return false
 const [diff,map,den,seed,floor]=a.site
 return diff===p.diff&&map===p.map&&(den===null||p.den===den||p.den===null)&&(!seed||p.realm?.token.seed===seed||!p.realm)&&(floor===null||inTown())
}
function collectMark(){if(atMark())companion().mark=true}
function treat(){
 const a=companion()
 if(!a||!atBell()||a.trip)return
 if(a.dead){
  if(!a.mark||p.nt.materials<NT.need)return
  p.nt.materials-=NT.need;a.dead=false;a.mark=false;p.quests[51]=3;ntEvent('dong_hanh_hoi_sinh')
 }
 a.wound=false;a.hp=maxAlly(a);a.mp=NT.mana
}
function alliedTurn(e,f){
 const a=activePartner()
 if(!a)return
 if(a.hp<maxAlly(a)*NT.healAt&&p.belt[0]){
  p.belt[0]--;a.hp=Math.min(maxAlly(a),a.hp+Math.ceil(maxAlly(a)*NT.heal));return
 }
 const branch=a.record.branch
 const charged=a.mp>=NT.cost
 const useHidden=branch&&(branch.replace||f.turn%2===1)
 const k=skills[a.c*27]
 let dmg=NT.attack*a.lv+Object.values(a.eq).reduce((n,x)=>n+baseOf(x).tier+x.r+x.power,0)
 if(branch&&e.hp<=0){
  e=f.es.find(x=>x.hp>0)
  if(!e)return
 }
 if(useHidden&&allyArc(a,f,e,dmg))return
 if(charged&&!branch?.replace){
  a.mp-=NT.cost;a.cast=(a.cast||0)+1;dmg*=NT.skill
  a.last=k.id
  // Đòn nạp của đồng hành giữ luật cũ theo lớp: choáng, đóng băng, gọi linh thể, (không), chảy máu.
  const mode=['choáng','đóng băng','triệu hồi','hồi phục','chảy máu'][a.c]
  if(mode==='triệu hồi')dmg*=1+NT.spirit
  else e.fx[mode]=1

 }else a.mp=Math.min(NT.mana,a.mp+NT.regen)
 for(const x of charged&&!branch?.replace&&k.all?f.es:[e])if(x.hp>0)x.hp-=Math.ceil(dmg*arcBoost(a,f,x)*(arcCrit(a,f)?1.65:1))
}
function hiddenReady(r,i){
 return [r.cores.length>=NT.soloCores&&r.solo,r.low,r.traces.length>=NT.traces,r.floor>=NT.highFloor&&r.mobile][i]
}
function trialID(r,h){
 const n=r.attempts[h]
 return n<2?'q'+(42+h+4*n):'q'+(52+h+4*(n-2))
}
function trial(h,npc=false){
 const a=npc?activePartner():p,r=npc?a?.record:p.nt.record
 if(!r||!atBell()||!inTown()||r.branch||r.pending!=null||!hiddenReady(r,h))return
 const id=trialID(r,h)
 if(r.done.includes(id))return
 const next=r.attempts[h],idx=(next*7+h*13)%monsters.length
 const waves=NT.trialSize
 start(seq(waves[h],i=>'e'+((idx+i)%monsters.length)),'ẩn',Math.max(NT.challengeMin,a.lv-p.diff*18))
 const script='q'+(r.attempts[h]?46+h:42+h)
 p.fight.trial={h,npc,id,script,escort:NT.escortLives}
 ntEvent('nhan_'+script)
 if(!npc){while(p.quests.length<=+id.slice(1))p.quests.push(0);p.quests[+id.slice(1)]=1}
}
function drawHidden(r,h,id){
 if(r.pending!=null||r.branch||id!==trialID(r,h)||r.done.includes(id))return
 r.done.push(id);r.attempts[h]++
 if(Math.random()<NT.roll)r.pending=h
 return r.pending===h
}
function chooseHidden(npc,replace){
 const r=npc?activePartner()?.record:p.nt.record
 if(!r||r.branch||r.pending==null||p.fight)return
 const h=r.pending
 r.branch={h,replace};r.pending=null
 ntEvent(replace?'chon_doi_class':'chon_merge')
 if(!npc){
  p.activeClass=replace?secretNames[h]:classes[p.c].name
  if(replace){
   p.kp+=Object.values(p.learn).reduce((x,y)=>x+y,0)
   p.learn={}
  }
  p.hot=secretStart+h*6;p.learn[p.hot]=1
 }
 ntRemember()
}
function allowedSkill(i){
 const k=skills[i],b=p.nt.record.branch
 return !!k&&(k.secret!=null?b?.h===k.secret:!b?.replace&&Math.floor(i/27)===p.c)
}
function noteVictory(r,f,id,hp,max,solo){
 if(f.kind==='lõi')addOnce(r.cores,f.core)
 if(f.kind==='tháp')r.floor=Math.max(r.floor,p.floor)
 if(!foes[id].boss)return
 addOnce(r.traces,id)
 if(NT.mobile.includes(id))r.mobile=true
 if(f.L>=NT.high){
  if(hp>0&&hp<max*NT.critical)r.low=true
  if(solo&&freeBosses.includes(id))r.solo=true
 }
}
function ntVictory(f){
 const id=f.es[0].id,n=p.nt,a=activePartner(),buddy=companion()
 if(f.kind==='trùm'){
  const q=coreQuests.find(i=>quests[i].m===p.map&&maps[p.map].boss===id&&p.quests[i]===1)
  if(q!=null&&!n.cores.includes(q))n.guard=q
 }
 if(f.kind==='lõi'){
  addOnce(n.cores,f.core);n.guard=null;p.quests[f.core]=2;ntRemember()
 }
 if(f.kind==='trùm'&&n.cores.includes(coreQuests.find(i=>quests[i].m===p.map))&&a)addOnce(a.record.cores,coreQuests.find(i=>quests[i].m===p.map))
 if(f.kind==='q41')closeGate()
 if(freeBosses.includes(id)&&Math.random()<NT.rare)n.materials++
 noteVictory(n.record,f,id,f.remaining,f.maxLife,f.solo)
 if(a&&f.partner===a.id){
  noteVictory(a.record,f,id,a.hp,maxAlly(a),f.npcSolo)
  allyXP(a,f.L*NT.xpPerLevel)
 }
 if(f.trial){
  const {h,npc,id}=f.trial,r=npc?a?.record:n.record
  if(r&&f.turn<=NT.trialTurns[h]&&!f.escortLost){
   ntEvent('tra_'+f.trial.script)
   ntEvent(drawHidden(r,h,id)?'roll_trung':'roll_truot')
   if(!npc)p.quests[+id.slice(1)]=3
   ntRemember()
  }
 }
 if(buddy?.trip&&!--buddy.trip)returnAlly(buddy)
}

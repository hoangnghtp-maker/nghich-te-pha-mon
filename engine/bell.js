const key=i=>'vongtrieu.1.'+i
let slot=-1,checkpoint=null,loss='',revision=0
function readRaw(i){try{return JSON.parse(localStorage.getItem(key(i)))}catch{return null}}
function vault(){return readRaw('chuong')||{slots:[0,1,2].map(readRaw),stash:readRaw('kho')||[],rev:0}}
function read(i){return i==='cai'?readRaw(i):i==='kho'?vault().stash:vault().slots[i]}
function commit(i,value,shared,rev){
 const a=vault()
 if(a.rev!==rev)return false
 a.slots[i]=value;a.stash=shared;a.rev++
 try{localStorage.setItem(key('chuong'),JSON.stringify(a));revision=a.rev;return true}catch{return false}
}
function atBell(){
 return !!p&&!p.dead&&!p.fight&&!p.queue.length&&p.scene===null&&!p.pendingChoice&&!p.finale&&!loss&&(p.den===null||p.at==='cũ')&&
 (p.realm?p.realm.step===0&&p.at==='cổng':['trạm','trước','cũ'].includes(p.at))
}
function bellName(v=p){
 return v.realm?'Cổng giới bậc '+v.realm.token.tier:v.den!==null?dungeons[v.den].name:
 v.at==='trước'?'Trước '+foes[maps[v.map].boss].name:maps[v.map].name
}
function elapsed(){return [Math.max(0,p.battles-(checkpoint?.p.battles||0)),Math.max(0,Math.floor((p.seconds-(checkpoint?.p.seconds||0))/60))]}
function snapshot(){return JSON.parse(JSON.stringify({version:1,p,stash}))}
function save(){
 if(slot<0||!atBell()||typeof panel!=='undefined'&&panel==='Đối thoại'||typeof replay!=='undefined'&&replay)return false
 let snap=snapshot()
 const healed=snap.p.factions?.wound
 if(healed){delete snap.p.factions.wound;snap.p.hp=factionCalc().hp}
 snap.p.savedAt=Date.now()
 if(!commit(slot,snap.p,snap.stash,revision))return false
 if(healed){delete p.factions.wound;p.hp=snap.p.hp}
 checkpoint=snap;p.savedAt=snap.p.savedAt;return true
}
function migrate(v){
 historyFor(v)
 if(!v.at){v.at='cũ';v.clear=v.clear.filter(i=>!maps[i].boss||foes[maps[i].boss].role!=='truyện'||v.quests[maps[i].act*6+5]>=2);if(v.fight){v.fight=null;v.hp=Math.max(1,v.hp)}}
 for(let c of v.corpses||[])v.box.push(...c.items)
 delete v.corpses
 seasonInit(v);initNT(v);ntRecall(v);factionInit(v)
 return v
}
function resume(i,v,shared){
 const a=vault()
 slot=i;revision=a.rev;loss='';stash=shared||a.stash;updateItemNames(stash)
 p=v?migrate(v):null;checkpoint=p?snapshot():null
}
function rollback(outcome){
 let [n,m]=elapsed()
 if(p.hc){
 p.dead=true;p.fight=null;p.queue=[];p.scene=null
 let a=vault()
 if(a.slots[slot]?.savedAt===checkpoint?.p.savedAt)commit(slot,null,a.stash,a.rev)
 checkpoint=null;return
 }
 if(!checkpoint){p.dead=true;p.fight=null;return}
 const old=JSON.parse(JSON.stringify(checkpoint))
 if(outcome){
  outcome(old.p)
  if(old.p.savedAt&&vault().slots[slot]?.savedAt===old.p.savedAt)commit(slot,old.p,old.stash,revision)
  checkpoint=JSON.parse(JSON.stringify(old))
 }
 p=old.p;stash=old.stash;ntRecall(p)
 loss='Ngươi đã chết. Quay về điểm lưu ở '+bellName()+'.'
}
function walk(){
 if(p.fight||p.realm)return
 if(p.den!==null){p.den=null;p.room=0}
 p.sp=Math.max(0,p.sp-3);p.seconds+=30;p.at='trạm'
}
function recall(){
 if(p.fight||!checkpoint||p.queue.length||p.scene!==null)return
 let index=p.bag.findIndex(x=>x.id==='hoi_chuong')
 const dest=checkpoint.p
 if(index<0)return log('Cần Hồi Thành Quyển trong túi.')
 if(dest.realm||dest.den!==null||p.diff!==dest.diff||p.cycle!==dest.cycle||!p.way.includes(dest.map))return log('Cổng đã khép. Đi bộ về trạm vùng.')
 p.bag.splice(index,1);p.map=dest.map;p.den=null;p.room=0;p.realm=null;p.at=dest.at
}
function chooseBranch(i){
 let q=p.pendingChoice
 if(q==null||![0,1].includes(i))return
 delete p.pendingChoice
 quest(q,i)
}

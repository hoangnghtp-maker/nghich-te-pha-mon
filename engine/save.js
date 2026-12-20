// Validate before replacing a slot or the shared stash.
function decodeSave(raw){
 const d=JSON.parse(raw,(key,v)=>{
  if(['__proto__','constructor','prototype'].includes(key)||typeof v==='number'&&!Number.isFinite(v))throw Error()
  return v
 })
 function requireValid(ok){if(!ok)throw Error('Bản lưu hỏng')}
 function index(i,list){return Number.isInteger(i)&&i>=0&&i<list.length}
 function count(n){return Number.isSafeInteger(n)&&n>=0}
 function ints(arr,n){return Array.isArray(arr)&&arr.length===n&&arr.every(count)}
 function gear(x){
  requireValid(isGear(x)&&artIndex[x.id]?.type==='items'&&baseOf(x)?.id===x.id)
  requireValid((ints(x.mods,8)||ints(x.mods,oldAffixCount)||ints(x.mods,affixes.length))&&count(x.r)&&x.r<=5&&count(x.dur)&&count(x.power)&&typeof x.name==='string')
  if(x.lock!=null)requireValid(index(x.lock,x.mods)&&x.mods[x.lock]>0)
  if(x.quality!=null)requireValid(count(x.quality)&&x.quality<=3)
  requireValid(Array.isArray(x.sockets)&&x.sockets.length<=3&&x.sockets.every(v=>v===null||/^[gr]\d+$/.test(v)&&Object.hasOwn(materials,v)))
  for(let k of ['unique','word','set'])if(x[k])requireValid(artIndex[x[k]]?.type==='items')
 }
 function validMap(x){return x.id==='ban_do'&&count(x.seed)&&count(x.tier)&&x.tier>=1&&x.tier<=16}
 function inventory(xs){
  requireValid(Array.isArray(xs))
  for(let x of xs){
   if(!Object.hasOwn(materials,x.id))gear(x)
   else if(x.id==='ban_do')requireValid(validMap(x))
  }
 }
 requireValid(d.version===1&&!/[<>]/.test(JSON.stringify(d)))
 let v=d.p
 for(const field of ['opened','aided'])if(v[field]!=null)requireValid(Array.isArray(v[field])&&v[field].every(i=>index(i,maps)))
 requireValid(index(v.c,classes)&&index(v.map,maps)&&typeof v.name==='string'&&v.name.length<=24)
 for(let k of ['gold','ap','kp','tp','xp','lv','diff','cycle','unlock','floor','best','room','seed','scroll','bombs','kills','sp','mp'])requireValid(count(v[k]))
 requireValid(v.lv>=1&&v.lv<=60&&v.floor<=100&&v.diff<=2&&v.unlock<=2&&v.room<=4&&Number.isFinite(v.hp))
 requireValid(ints(v.stats,4)&&ints(v.belt,4)&&(v.quests.length===40||v.quests.length>=52)&&ints(v.quests,v.quests.length)&&v.quests.every(n=>n<4))
 requireValid(v.scene===null||index(v.scene,scenes))
 requireValid(v.den===null||index(v.den,dungeons))
 requireValid(v.portal===null||index(v.portal,maps))
 requireValid(Array.isArray(v.choices)&&v.choices.length<=4&&v.choices.every(n=>n==null||n===0||n===1))
 requireValid(Array.isArray(v.log)&&v.log.every(a=>Array.isArray(a)&&typeof a[0]==='string'&&/^#[a-f0-9]{6}$/i.test(a[1])))
 for(let [k,list] of [['way',maps],['keys',dungeons],['traits',traits],['clear',maps]])requireValid(Array.isArray(v[k])&&v[k].every(i=>index(i,list)))
 for(let [key,n] of Object.entries(v.learn))requireValid(String(+key)===key&&index(+key,skills)&&count(n)&&n<=20)
 if(v.mastery!=null){
  requireValid(typeof v.mastery==='object'&&!Array.isArray(v.mastery))
  for(const [i,xp] of Object.entries(v.mastery))requireValid(Object.hasOwn(v.learn,i)&&v.learn[i]>0&&count(xp)&&xp<=masteryNeed(v.learn[i]))
 }
 requireValid(v.hot==null||index(v.hot,skills))
 if(v.loadout!=null)requireValid(Array.isArray(v.loadout)&&v.loadout.length<=skillSlots&&new Set(v.loadout).size===v.loadout.length&&v.loadout.every(i=>index(i,skills)&&v.learn[i]&&!skills[i].passive&&!skills[i].retired))
 for(let list of [v.bag,v.box,v.shop,d.stash])inventory(list)
 for(let x of Object.values(v.eq))gear(x)
 if(v.merc)for(let x of Object.values(v.merc.eq))gear(x)
 if(v.dialogLog!=null){
  requireValid(Array.isArray(v.dialogLog))
  v.dialogLog=v.dialogLog.filter(e=>{
   const a=dialogueById[e?.[0]]
   return !a?.disabled&&!(a&&Array.isArray(e)&&count(e[1])&&e[1]>=a.lines.length)
  })
  requireValid(v.dialogLog.every(e=>Array.isArray(e)&&index(e[1],dialogueById[e[0]]?.lines||[])))
 }
 if(v.realm)requireValid(validMap(v.realm.token)&&count(v.realm.step)&&v.realm.step<4&&index(v.realm.town,maps)&&!maps[v.realm.town].z)
 if(v.at!=null)requireValid(['trạm','trước','đường','cũ','cổng'].includes(v.at))
 if(v.starts!=null)requireValid(Array.isArray(v.starts)&&v.starts.every(x=>typeof x==='string'))
 if(v.pendingChoice!=null)requireValid([24,28,32,36].includes(v.pendingChoice)&&v.quests[v.pendingChoice]===2)
 if(v.book)requireValid(Array.isArray(v.book)&&v.book.every(x=>typeof x==='string'))
 if(v.battles!=null)requireValid(count(v.battles))
 if(v.at==='trước')requireValid(foes[maps[v.map].boss]?.role==='truyện')
 if(v.corpses)requireValid(Array.isArray(v.corpses))
 for(let c of v.corpses||[]){requireValid(index(c.map,maps));inventory(c.items)}
 if(v.fight){
  let f=v.fight
  requireValid(Array.isArray(f.es)&&index(f.target,f.es)&&f.es[f.target].hp>0&&count(f.turn)&&count(f.L)&&f.fx&&f.cd)
  for(let e of f.es)requireValid(Object.hasOwn(foes,e.id)&&Number.isFinite(e.hp)&&count(e.max)&&count(e.atk)&&e.fx)
 }
 if(v.tw)requireValid(Array.isArray(v.tw.got)&&v.tw.got.every(id=>typeof id==='string')&&[v.tw.keys,v.tw.wait].every(o=>o&&typeof o==='object'&&!Array.isArray(o)&&Object.values(o).every(n=>Number.isSafeInteger(n)&&n>=0)))
 if(v.nt){
  const n=v.nt
  requireValid(n.intel==null||validReports(n.intel))
  requireValid(typeof n.id==='string'&&/^[a-zA-Z0-9.-]+$/.test(n.id)&&count(n.blood)&&count(n.materials))
  requireValid(n.cores.every(i=>coreQuests.includes(i))&&new Set(n.cores).size===n.cores.length&&Array.isArray(n.events))
  requireValid(!n.journal||Array.isArray(n.journal)&&n.journal.every(id=>Object.hasOwn(ntHooks,id)))
  const a=n.partner
  if(a){
   requireValid(allies.some(([i,c])=>a.id==='n'+i&&a.c===c)&&count(a.lv)&&a.lv>=1&&a.lv<=NT.cap&&count(a.trip)&&a.trip<=NT.maxTrip&&Number.isFinite(a.hp))
   for(const [i,x] of Object.entries(a.eq??{})){gear(x);requireValid((+i===baseOf(x).slot||+i===3&&isWeaponBase(baseOf(x)))&&+i<9)}
  }
  for(const r of [n.record,a?.record].filter(Boolean)){
   requireValid(ints(r.attempts,4)&&Array.isArray(r.done)&&r.done.every(id=>/^q[0-9]+$/.test(id)&&+id.slice(1)>=42&&+id.slice(1)<52+4*r.done.length&&![50,51].includes(+id.slice(1)))&&[r.cores,r.traces].every(Array.isArray))
   for(const h of [r.pending,r.branch?.h])requireValid(h==null||index(h,secretNames))
   if(r.branch)requireValid(r.pending==null&&index(r.branch.h,secretNames)&&typeof r.branch.replace==='boolean')
   if(r.branch?.fusion){
    const {i}=r.branch.fusion
    requireValid(r===n.record&&!r.branch.replace&&validFusionBase(i,v.c))
    requireValid(v.lv>=fusionLevel&&v.learn[i]>0&&Object.keys(v.learn).every(j=>skills[j].secret==null))
   }
  }
 }
 historyFor(v);initNT(v);ntRecall(v)
 for(const k of ['pages','seen','queue','known','badges','slain','dens','acts'])requireValid(Array.isArray(v[k]))
 for(const id of [...v.pages,...v.seen,...v.queue])requireValid(Object.hasOwn(dialogueById,id))
 v.known=v.known.filter(id=>!String(id).startsWith('nghe_')||artIndex[id]);requireValid(v.known.every(id=>Object.hasOwn(artIndex,id))&&count(v.found)&&count(v.seconds))
 // Tên và màu theo dữ liệu hiện tại.
 for(const list of [v.bag,v.box,v.shop,d.stash,Object.values(v.eq),Object.values(v.merc?.eq||{}),Object.values(v.nt?.partner?.eq||{}),...(v.corpses||[]).map(c=>c.items)])list.forEach(renameItem)
 for(const a of v.log){const i=oldColors.indexOf(a[1].toLowerCase());if(i>=0)a[1]=colors[i]}
 return d
}

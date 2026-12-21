let p,stash=[]
const baseOf=x=>bases[+x.id.slice(1)],isGear=x=>x&&x.id[0]==='i'
// Mục đặc biệt gắn với món đồ: độc bản, kết ngữ hoặc bộ. Tên luôn lấy từ dữ liệu hiện tại, không lấy tên lưu trong save.
const specialOf=x=>x.unique?uniques[+x.unique.slice(1)]:x.word?words[+x.word.slice(1)]:x.set?setById[x.set]:null
const itemName=x=>!isGear(x)?materials[x.id].name:specialOf(x)?.name??(x.r?x.name:baseOf(x).name)
const title=x=>isGear(x)&&specialOf(x)?specialOf(x).name+' • '+baseOf(x).name:itemName(x)
// Phẩm hiển thị: white, grey (thường có lỗ), magic, rare, set, unique, craft, word.
const toneOf=x=>!isGear(x)?'white':x.word?'word':x.r?['','magic','rare','set','unique','craft'][x.r]:x.sockets?.length?'grey':'white'
const itemColor=x=>itemTones[toneOf(x)]
// Giá trị hiển thị của một dòng: Tìm đồ nhân 5, Giáp nhân 2 đúng như calc() dùng.
const modText=(stat,v)=>{const n=v*(stat===6?5:stat===7?2:1);return modNames[stat]+' '+(n<0?'−':'+')+Math.abs(n)}
// Tổng mọi dòng của riêng một món, gộp theo chỉ số, đúng bằng phần calc() cộng cho món đó:
// dòng sẵn của đồ nền + dòng thuộc tính (dòng hút đã chặn trần BB.leechItem) + dòng cộng/trừ của độc bản + dòng kết ngữ + ngọc và ấn đã khảm.
// Ngọc hệ trên vũ khí = Sát thương hệ %, trên giáp = Kháng hệ; ngọc giáp = Giáp. Không gồm thưởng bộ (tuỳ số món đang mặc) và điểm cường hoá.
function itemMods(x){
 const b=baseOf(x),total=new Map,add=(stat,v)=>{if(v)total.set(stat,(total.get(stat)||0)+v)}
 for(const [stat,v] of b.imp||[])add(stat,v)
 x.mods.forEach((v,i)=>{if(v)add(affixes[i].stat,affixes[i].flat?Math.min(v,BB.leechItem):v)})
 if(x.unique){const u=uniques[+x.unique.slice(1)];for(const [stat,v] of [...u.plus||[],...u.minus||[]])add(stat,v)}
 if(x.word)for(const [stat,v] of words[+x.word.slice(1)].mods)add(stat,v)
 for(const id of x.sockets||[])if(id)add(...socketMod(b,id))
 return [...total].filter(([,v])=>v)
}
// Các dòng luật của độc bản không phải dòng chỉ số (điều kiện → kết quả, chuyển hệ, mở/đổi combo).
const modLineRe=/^(.+) ([+−])(\d+)$/
function uniqueSpecial(u){return u.rule.split(' • ').filter(t=>{const m=modLineRe.exec(t);return !(m&&modNames.includes(m[1]))})}
// Save cũ: tên lưu trên món đồ đổi theo tên mới (độc bản, bộ, kết ngữ, đồ nền đổi tên).
function renameItem(x){
 if(!isGear(x))return
 const b=baseOf(x)
 if(specialOf(x))x.name=title(x)
 else if(!x.r)x.name=b.name
 else if(b.oldName&&x.name.includes(b.oldName))x.name=x.name.replace(b.oldName,b.name)
}
function make(b,r=0,special=null){
let [a,z]=modPools[b.grade].map(pool=>pick(pool)),mods=seq(affixes.length,()=>0)
if(r)for(let q of [a,z])mods[q.i]=modMin(q,b,r)+roll(q.max-q.min+1)
let name=special?special.name+' • '+b.name:r?a.name+' '+b.name+' '+z.name:b.name
if(name.length>30&&!special)name=b.name
return {id:b.id,r,name,mods,dur:40,sockets:[],known:r===0||r===5,set:r===3?special.id:null,unique:r===4?special.id:null,power:r===4?special.bonus||0:0}
}
function unique(u){return make(bases[+u.base.slice(1)],4,u)}
function setPiece(s){
 const owned=new Set([...Object.values(p.eq),...p.bag,...p.box,...stash].filter(x=>x.set===s.id).map(x=>x.id))
 const missing=s.parts.filter(id=>!owned.has(id))
 return make(baseOf({id:pick(missing.length?missing:s.parts)}),3,s)
}
function loot(tc,boost=0,battle=false){
let tier=clamp(Math.floor((p.lv+roll(5)-1)/5),0,11),b=rollBase(tier),v=roll(1000)-Math.min(120,calc().mf)-p.diff*35-boost-Math.min(tc,35)
if(v<15)return unique(pick([...uniques.slice(0,60),...uniques.slice(firstRelic)].filter(u=>{const b=baseOf({id:u.base});return !b.eventOnly&&b.tier<=tier})))
if(v<50)return setPiece(pick(sets.filter(s=>!s.tower&&s.parts.every(id=>baseOf({id}).tier<=Math.max(tier,3)))))
if(!battle)return make(b,v<160?2:v<480?1:0)
if(b.slot===0&&!classes[p.c].fav.includes(b.t)&&!roll(2)){
 const preferred=bases.filter(y=>!y.eventOnly&&y.tier===tier&&classes[p.c].fav.includes(y.t))
 if(preferred.length)b=pick(preferred)
}
const x=make(b,v<215?2:v<630?1:0)
if(b.t<13&&roll(100)<(x.r?10:42))x.sockets=Array(1+roll(2)).fill(null)
return x
}
function layout(items){
// Thử vài cách xếp (món cao trước, món to trước, theo thứ tự trong túi) rồi lấy cách dùng ít hàng nhất; vị trí trả về vẫn theo thứ tự trong túi.
let size=x=>isGear(x)?baseOf(x):{},idx=items.map((x,i)=>i),best=null,bestEnd=Infinity
let by=f=>[...idx].sort((a,b)=>f(size(items[b]))-f(size(items[a]))||a-b)
for(let order of [by(z=>(z.h||1)*100+(z.w||1)),by(z=>(z.w||1)*(z.h||1)*100+(z.h||1)),by(z=>(z.w||1)*100+(z.h||1)),idx]){
let used=new Set,spots=[],end=0
for(let i of order){
let {w=1,h=1}=size(items[i]),k=0
for(;;k++){if(k%10+w>10)continue
let cells=seq(w*h,n=>k+n%w+10*Math.floor(n/w))
if(!cells.some(c=>used.has(c))){cells.forEach(c=>used.add(c));spots[i]={k,w,h};end=Math.max(end,Math.floor(k/10)+h);break}}
}
if(end<bestEnd){best=spots;bestEnd=end}
}
return best||[]
}
const fitsBag=x=>layout([...p.bag,x]).every(s=>Math.floor(s.k/10)+s.h<=4)
function give(x){catalogItem(x);if(!fitsBag(x)){p.box.push(x);log('Hành trang đầy, gửi về rương riêng.')}else p.bag.push(x)
log('Nhận '+title(x),itemColor(x))}
function setBonus(s,n){
 const out=[]
 for(const [k,v] of Object.entries(s.bonus))if(n>=+k)out.push(v)
 return out
}
function calc(eq=p.eq){
let a=p.stats.slice(),mods=seq(modNames.length,()=>0),relics=[],atk=0,def=0,block=0,res=seq(4,()=>-resistanceTax()+(p.fight?.flask?BT.flask:0)),groups={},power=0,gemDamage=[0,0,0,0]
const L=p.lv,F=Math.min(L,p.fight?.L??L)
// Hơn cấp quái: điểm chỉ số gốc được đồng bộ về cấp quái (BB.sync).
if(BB.sync&&F<L){const k=(20+5*F)/(20+5*L);a=a.map(v=>Math.round(v*k))}
for(let i of p.traits){let t=traits[i];a[t.up]+=t.amount;a[t.down]-=2}
const add=list=>{for(const [i,v] of list||[])mods[i]+=v}
for(let x of [...Object.values(eq),...p.bag.filter(x=>isGear(x)&&baseOf(x).t===15&&x.known)]){
if(!x.dur)continue
let b=baseOf(x)
if(b.slot===0){if(x!==eq[3])atk+=5+b.tier*5+(classes[p.c].fav.includes(b.t)?5:0)}
else if(b.t<13||b.t===16||b.t>=20)def+=5+3*b.tier
if(b.t===10)block=22
x.mods.forEach((v,i)=>{if(v)mods[affixes[i].stat]+=affixes[i].flat?Math.min(v,BB.leechItem):v})
add(b.imp)
if(x.unique){const u=uniques[+x.unique.slice(1)];if(u&&!relics.includes(u)){relics.push(u);add(u.plus);add(u.minus)}}
if(x.word)add(words[+x.word.slice(1)].mods)
power+=x.power
if(x.set)groups[x.set]=(groups[x.set]||0)+1
for(let id of x.sockets)if(id){let n=+id.slice(1)
if(id[0]==='g'){let j=Math.floor(n/5);if(j<4){if(b.slot===0)gemDamage[j]+=BB.gemDamage*(1+n%5);else res[j]+=5*(1+n%5)}else def+=4*(1+n%5)}
else mods[n%8]+=2+Math.floor(n/4)}
}
for(let [id,n] of Object.entries(groups))for(const v of setBonus(setById[id],n)){power+=v.power||0;add(v.mods)}
const pas=passiveSheet(mods,eq)
a=a.map((v,i)=>v+mods[i])
let [s,d,t,e]=a
const hpBase=55+t*4+F*8+power*2,mpBase=15+e*3+F*3
return {a,mods,relics,gemDamage,hp:Math.max(1,Math.ceil(hpBase*(1+clamp(mods[34],-60,BB.lifeCap)/100))),mpBase,mp:Math.max(1,Math.ceil(mpBase*(1+clamp(mods[35],-60,BB.poolCap)/100))),sp:30+t+d,
atk:Math.floor(4+F*2+atk+a[[0,3,3,0,1][p.c]]*.5+power),def:Math.max(0,Math.ceil((def+12+F*2+mods[7]*2)*(1+clamp(mods[42],-60,BB.armorCap)/100))),ar:50+d*3+F*6,crit:clamp(5+Math.floor(d/3)+mods[32],0,48),block:block?clamp(block+mods[23],0,BT.blockCap):0,
res:res.map((x,j)=>Math.min(BT.cap,x+mods[8+j]+mods[12]-(law(1)?BT.law:0)+Math.floor(power/3))),life:clamp(mods[4],0,BB.leechCap),mana:clamp(mods[5],0,BB.manaLeechCap),
mf:mods[6]*5+10*complete(0)+8*complete(3)+(p.crown?15:0),regen:1+Math.min(Math.ceil(hpBase*BB.regenTurn),Math.ceil(hpBase*BB.regenUnit*Math.max(0,mods[33])))+Math.floor(t/18),groups,pas,dual:dualWield(eq)}
}
function equip(i,merc=false,left=false){
let x=p.bag[i];if(!isGear(x)||!x.known||p.fight)return
let b=baseOf(x),eq=merc?p.merc.eq:p.eq
if(b.t===15||p.lv<b.lv||p.stats[b.stat]<b.req)return log('Chưa đủ cấp hoặc chỉ số gốc, hoặc vật này là bùa túi.')
let slot=b.slot
if(merc){if(left||b.slot===3&&offhandWhy(null,b,eq[0]&&baseOf(eq[0])))return log('Lính cần vũ khí một tay để cầm khiên.')}
else if(left||b.slot===3){
 const why=offhandWhy(p.c,b,eq[0]?baseOf(eq[0]):null)
 if(why)return log(why)
 slot=3
}
if(slot===6&&eq[6]&&!eq[11]&&!merc)slot=11
p.bag.splice(i,1);if(eq[slot])give(eq[slot]);eq[slot]=x
// Đổi vũ khí tay phải: món tay trái không còn hợp lệ thì tự về túi.
if(slot===0&&eq[3]&&offhandWhy(merc?null:p.c,baseOf(eq[3]),b)){const y=eq[3];delete eq[3];give(y);log('Tay trái buông '+title(y)+'.')}
}
// --- Ô tay trái theo lớp ---
// Vũ khí hai tay: pháp trượng, cung, thương. Cầm chúng thì tay trái bị khóa; riêng cung đi cùng ống tên.
const twoHandTypes=[4,6,7]
const isWeaponBase=b=>!!b&&b.slot===0,isTwoHand=b=>isWeaponBase(b)&&twoHandTypes.includes(b.t)
// Loại đồ mỗi lớp cầm được ở tay trái: 'w' là vũ khí một tay, số là loại đồ (10 khiên, 17 pháp khí, 18 vật tế, 19 ống tên).
const offhandByClass=[['w',10],[10,17],[10,18],[10],[19,10]]
// Trả về chuỗi rỗng nếu lớp c cầm được món nền b ở tay trái khi tay phải đang cầm right; ngược lại trả về câu báo ngắn. c = null: lính đánh thuê, chỉ khiên.
function offhandWhy(c,b,right){
 const kind=isWeaponBase(b)?'w':b.t,allowed=c==null?[10]:offhandByClass[c],type=types[b.t]==='Thuẫn'?'khiên':types[b.t].toLowerCase()
 if(kind!=='w'&&b.slot!==3)return 'Món này không cầm ở tay trái.'
 if(kind==='w'&&isTwoHand(b))return 'Vũ khí hai tay không cầm được ở tay trái.'
 if(!allowed.includes(kind))return c==null?'Lính chỉ cầm khiên ở tay trái.':classes[c].name+' không cầm '+(kind==='w'?'vũ khí':type)+' ở tay trái.'
 if(kind===19)return right&&right.t===6?'':'Ống tên chỉ đi cùng cung ở tay phải.'
 if(isTwoHand(right))return 'Vũ khí hai tay đang khóa tay trái.'
 return ''
}
// Song thủ: hai tay đều cầm vũ khí còn độ bền.
function dualWield(eq=p.eq){const a=eq[0],b=eq[3];return !!(p.c===0&&a&&b&&a.dur&&b.dur&&isWeaponBase(baseOf(a))&&isWeaponBase(baseOf(b)))}
function buyOffhand(type){
 if(!inTown()||p.c!==0||![1,10].includes(type)||!p.eq[0]||isTwoHand(baseOf(p.eq[0])))return
 if(p.stats[0]<bases[type].req)return log('Chưa đủ Sức.')
 pay(fights(2),()=>{
  const old=p.eq[3]
  p.eq[3]=make(bases[type])
  if(old)give(old)
  log('Đã cầm '+title(p.eq[3])+' ở tay trái.')
 })
}
// Save cũ: món tay trái trái luật mới (vd khiên đi cùng cung) được trả về rương, không mất.
function fixOffhand(v){
 for(const actor of [v,v.merc,v.nt?.partner]){
  const y=actor?.eq?.[3]
  if(y&&isGear(y)&&offhandWhy(actor.c??null,baseOf(y),actor.eq[0]&&baseOf(actor.eq[0]))){delete actor.eq[3];v.box.push(y)}
 }
}
function unequip(slot){
 if(p.fight||!p.eq[slot])return
 const x=p.eq[slot]
 delete p.eq[slot]
 give(x)
 if(+slot===0&&p.eq[3]&&offhandWhy(p.c,baseOf(p.eq[3]),null))unequip(3)
}
function socketMod(b,id){
 const n=+id.slice(1),k=1+n%5,j=Math.floor(n/5)
 if(id[0]==='r')return [n%8,2+Math.floor(n/4)]
 if(j>=4)return [7,2*k]
 return b.slot===0?[27+j,BB.gemDamage*k]:[8+j,5*k]
}
function socketPreview(x,id){
 const sockets=x.sockets.slice(),i=sockets.indexOf(null)
 if(i<0)return ''
 sockets[i]=id
 const w=!x.r&&words.find(w=>w.t===baseOf(x).t&&w.runes.join()===sockets.join())
 return w?'Bộ ấn: '+w.name:modText(...socketMod(baseOf(x),id))
}
function socket(i,j){
let x=p.bag[i],y=p.bag[j]
if(p.fight||!isGear(x)||!x.known||x.word||!y||!/^([rg])\d+$/.test(y.id)||!materials[y.id])return
const n=x.sockets.indexOf(null)
if(n<0)return
x.sockets[n]=y.id;p.bag.splice(j,1)
let w=words.find(w=>w.t===baseOf(x).t&&w.runes.join()==x.sockets.join())
if(!x.r&&w){x.word=w.id;x.name=w.name+' • '+x.name;x.power=w.power+(x.quality||0);x.r=5}
}
function formula(ids,apply=false,line=-1){
if(p.fight||new Set(ids).size!==ids.length||ids.some(i=>!p.bag[i]))return 'Chọn lại nguyên liệu'
if(ids.length===5&&seals.every(x=>ids.some(i=>p.bag[i].id===x.id)))return ritual(ids,apply)
const jewel=ids.map(i=>p.bag[i]).find(x=>jewels.some(j=>j.id===x.id))
if(jewel&&ids.length===2)return forge(ids.map(i=>p.bag[i]).find(isGear),jewel,line,apply)
const ess=ids.map(i=>p.bag[i]).find(x=>essences.some(e=>e.id===x.id))
if(ess&&ids.length===2)return infuse(ids.map(i=>p.bag[i]).find(isGear),ess,apply)
if(ids.some(i=>specialItems.some(x=>x.id===p.bag[i].id)))return 'Chọn trang bị và ngọc chế hoặc đủ năm vật báu'
let xs=ids.map(i=>p.bag[i]),key=xs.map(x=>x.id).sort().join(),r=recipes.find(r=>r.need.join()===key),gear=xs.filter(isGear),x=gear[0],g=xs.filter(x=>x.id.startsWith('g')).length,mode=-1
if(xs.length===3&&g===3&&!r)mode=4
if(x&&x.known&&!x.word&&gear.length===1){
if(xs.length===2&&g&&x.r===0)mode=0
if(xs.length===3&&g===2&&x.r===1)mode=1
if(xs.length===2&&g&&[1,2,5].includes(x.r)&&!x.sockets.length&&x.r!==1)mode=2
if(xs.length===2&&xs.some(y=>y.id.startsWith("r"))&&x.sockets.length<3&&baseOf(x).t<13)mode=3}
if(x&&x.word)return 'Bộ ấn đã hoàn tất'
if(x&&(x.lock!=null||x.quality)&&[0,1,2].includes(mode))return 'Đồ khóa dòng hoặc tinh luyện cần dùng ngọc chế'
if(!r&&mode<0)return 'Chưa khớp công thức'
if(!apply)return r?materials[r.out].name:craftNames[mode]
let out=r?{id:r.out}:mode===4?make(bases[15],5):mode===3?x:make(baseOf(x),mode===2?x.r:mode+1)
if(mode===3)x.sockets.push(null)
if(mode===0||mode===1)out.sockets=x.sockets
if([0,1,2].includes(mode)){out.known=true;out.dur=x.dur;out.power=x.power}
p.bag=p.bag.filter((_,i)=>!ids.includes(i));give(out)
}
// Tinh hồn: đổi một dòng (không khóa) thành dòng thuộc nhóm build của tinh hồn, cùng phía tiền tố/hậu tố.
function infuse(x,ess,apply){
 const e=essences.find(e=>e.id===ess.id)
 if(!x||!x.known||x.word||![1,2].includes(x.r))return 'Cần một trang bị Linh phẩm hoặc Trân phẩm đã nhận diện'
 const b=baseOf(x),lines=x.mods.map((v,k)=>v?k:-1).filter(k=>k>=0&&k!==x.lock)
 const pool=affixes.filter(a=>buildStats[e.build].includes(a.stat)&&(a.i<8||a.grade===b.grade)&&!x.mods[a.i])
 if(!lines.length||!pool.length)return 'Trang bị không phù hợp'
 if(!apply)return e.use
 const to=pick(pool),same=lines.filter(k=>affixes[k].side===to.side),from=pick(same.length?same:lines)
 while(x.mods.length<affixes.length)x.mods.push(0)
 x.mods[from]=0;x.mods[to.i]=modMin(to,b,x.r)+roll(to.max-to.min+1)
 p.bag.splice(p.bag.indexOf(ess),1);catalogItem(x)
 return e.use
}
function refresh(){
p.shop=seq(7,()=>make(rollBase(Math.floor((p.lv-1)/5)),roll(2)))
p.shop.push({id:pick(gems).id},{id:pick(runes).id});p.until=Date.now()+180000
}
const buyRate=[1,2,4,8,12,12]
function price(x){
 if(isGear(x))return fights(buyRate[x.r??0],baseOf(x).lv)
 const cost=materials[x.id]?.cost
 return fights(cost==null?1.5:cost)
}
function sellPrice(x){return Math.floor(price(x)*.3)}
function potionPrice(){return fights(.4)}
function repairPrice(items=Object.values(p.eq)){
 return Math.ceil(items.reduce((sum,x)=>sum+(40-x.dur)*.1*goldUnit(baseOf(x).lv),0))
}
function forgePrice(x){return goldUnit(p.lv)*(2+Math.floor((x.power||0)/3))}
function pay(n,f){if(p.gold<n)return log('Thiếu vàng.');p.gold-=n;f()}

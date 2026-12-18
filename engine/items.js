let p,stash=[]
const baseOf=x=>bases[+x.id.slice(1)],isGear=x=>x&&x.id[0]==='i',title=x=>x.name||materials[x.id].name
function make(b,r=0,special=null){
let [a,z]=modPools[b.grade].map(pool=>pick(pool)),mods=seq(affixes.length,()=>0)
if(r)for(let q of [a,z])mods[q.i]=modMin(q,b,r)+roll(q.max-q.min+1)
let name=special?special.name+' • '+b.name:r?a.name+' '+b.name+' '+z.name:b.name
if(name.length>30)name=special?special.name:b.name
return {id:b.id,r,name,mods,dur:40,sockets:[],known:r===0||r===5,set:r===3?special.id:null,unique:r===4?special.id:null,power:r===4?special.bonus||0:0}
}
function unique(u){return make(bases[+u.base.slice(1)],4,u)}
function loot(tc,boost=0){
let tier=clamp(Math.floor((p.lv+roll(5)-1)/5),0,11),b=rollBase(tier),v=roll(1000)-Math.min(120,calc().mf)-p.diff*35-boost-Math.min(tc,35)
if(v<15)return unique(pick([...uniques.slice(0,60),...uniques.slice(firstRelic)].filter(u=>baseOf({id:u.base}).tier<=tier)))
if(v<50){let s=pick(sets.filter(s=>s.parts.every(id=>baseOf({id}).tier<=Math.max(tier,3))));return make(baseOf({id:pick(s.parts)}),3,s)}
return make(b,v<160?2:v<480?1:0)
}
function layout(items){
let used=new Set,spots=[]
for(let x of items){
let {w=1,h=1}=isGear(x)?baseOf(x):{},k=0
for(;;k++){if(k%10+w>10)continue
let cells=seq(w*h,n=>k+n%w+10*Math.floor(n/w))
if(!cells.some(c=>used.has(c))){cells.forEach(c=>used.add(c));spots.push({k,w,h});break}}
}
return spots
}
function give(x){catalogItem(x);if(layout([...p.bag,x]).some(s=>Math.floor(s.k/10)+s.h>6)){p.box.push(x);log('Túi đầy, gửi về rương riêng.')}else p.bag.push(x)
log('Nhận '+title(x),colors[x.r||0])}
function setBonus(s,n){
 const out=[]
 for(const [k,v] of Object.entries(s.bonus))if(n>=+k)out.push(v)
 return out
}
function calc(){
let a=p.stats.slice(),mods=seq(modNames.length,()=>0),relics=[],atk=0,def=0,block=0,res=seq(4,()=>-resistanceTax()+(p.fight?.flask?BT.flask:0)),groups={},power=0,gemDamage=[0,0,0,0]
const L=p.lv,F=Math.min(L,p.fight?.L??L)
// Hơn cấp quái: điểm chỉ số gốc được đồng bộ về cấp quái (BB.sync).
if(BB.sync&&F<L){const k=(20+5*F)/(20+5*L);a=a.map(v=>Math.round(v*k))}
for(let i of p.traits){let t=traits[i];a[t.up]+=t.amount;a[t.down]-=2}
const add=list=>{for(const [i,v] of list||[])mods[i]+=v}
for(let x of [...Object.values(p.eq),...p.bag.filter(x=>isGear(x)&&baseOf(x).t===15&&x.known)]){
if(!x.dur)continue
let b=baseOf(x)
if(b.slot===0)atk+=5+b.tier*5+(classes[p.c].fav.includes(b.t)?5:0)
else if(b.t<13||b.t===16)def+=5+3*b.tier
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
a=a.map((v,i)=>v+mods[i])
let [s,d,t,e]=a
const hpBase=55+t*4+F*8+power*2,mpBase=15+e*3+F*3
return {a,mods,relics,gemDamage,hp:Math.max(1,Math.ceil(hpBase*(1+clamp(mods[34],-60,BB.lifeCap)/100))),mpBase,mp:Math.max(1,Math.ceil(mpBase*(1+clamp(mods[35],-60,BB.poolCap)/100))),sp:30+t+d,
atk:Math.floor(4+F*2+atk+a[[0,3,3,0,1][p.c]]*.5+power),def:Math.max(0,Math.ceil((def+d+F*2+mods[7]*2)*(1+clamp(mods[42],-60,BB.armorCap)/100))),ar:50+d*3+F*6,crit:clamp(5+d/3+mods[32],0,48),block:clamp(block+mods[23],0,BT.blockCap),
res:res.map((x,j)=>Math.min(BT.cap,x+mods[8+j]+mods[12]-(law(1)?BT.law:0)+Math.floor(power/3))),life:clamp(mods[4],0,BB.leechCap),mana:clamp(mods[5],0,BB.manaLeechCap),
mf:mods[6]*5+10*complete(0)+8*complete(3)+(p.crown?15:0),regen:1+Math.min(Math.ceil(hpBase*BB.regenTurn),Math.ceil(hpBase*BB.regenUnit*Math.max(0,mods[33])))+Math.floor(t/18),groups}
}
function equip(i,merc=false){
let x=p.bag[i];if(!isGear(x)||!x.known||p.fight)return
let b=baseOf(x),eq=merc?p.merc.eq:p.eq
if(b.t===15||p.lv<b.lv||p.stats[b.stat]<b.req)return log('Chưa đủ cấp hoặc chỉ số gốc, hoặc vật này là bùa túi.')
p.bag.splice(i,1);if(eq[b.slot])give(eq[b.slot]);eq[b.slot]=x
}
function socket(i,j){
let x=p.bag[i],y=p.bag[j],n=x.sockets.indexOf(null)
if(n<0||!y||!/^([rg])\d+$/.test(y.id)||isGear(y)||!x.known)return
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
if(x&&x.word)return 'Ấn ngữ đã hoàn tất'
if(x&&(x.lock!=null||x.quality)&&[0,1,2].includes(mode))return 'Đồ khóa dòng hoặc tinh luyện cần dùng ngọc chế'
if(!r&&mode<0)return 'Chưa khớp công thức'
if(!apply)return r?materials[r.out].name:craftNames[mode]
let out=r?{id:r.out}:mode===4?make(bases[15],5):mode===3?x:make(baseOf(x),mode===2?x.r:mode+1)
if(mode===3)x.sockets.push(null)
if(mode===0||mode===1)out.sockets=x.sockets
p.bag=p.bag.filter((_,i)=>!ids.includes(i));give(out)
}
// Tinh hồn: đổi một dòng (không khóa) thành dòng thuộc nhóm build của tinh hồn, cùng phía tiền tố/hậu tố.
function infuse(x,ess,apply){
 const e=essences.find(e=>e.id===ess.id)
 if(!x||!x.known||x.word||![1,2].includes(x.r))return 'Cần một trang bị Ma thuật hoặc Hiếm đã nhận diện'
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
function price(x){return materials[x.id]?.cost||( isGear(x)?(15+baseOf(x).lv*3)*(1+x.r):30)}
function pay(n,f){if(p.gold<n)return log('Thiếu vàng.');p.gold-=n;f()}

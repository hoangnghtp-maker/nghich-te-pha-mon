function seasonInit(v){
 v.book??=[];v.mua2??=false;v.won??=!!(v.ending||v.unlock||v.quests[41]===3||(!v.nt&&v.quests[23]>=2))
 v.runs??=0;v.realm??=null;v.at??=v.den===null?'trạm':'đường';v.battles??=0
 for(const id of v.known)if(shelves.some(([,xs])=>xs.some(x=>x.id===id)))addOnce(v.book,id)
 for(const x of [...v.bag,...v.box,...Object.values(v.eq),...Object.values(v.merc?.eq||{})])recordTreasure(v,x)
}
function recordTreasure(v,x){
 if(!v.book)return
 if(!isGear(x))addOnce(v.book,x.id)
 if(isGear(x)&&x.known){
  for(const id of [x.word,x.unique,x.set&&x.set+'_'+x.id,...x.sockets])if(id)addOnce(v.book,id)
 }
}
function complete(i){return !!p?.book&&shelves[i][1].every(x=>p.book.includes(x.id))}
function capacity(){return 60+12*complete(1)+8*complete(4)}
function inTown(){return !maps[p.map].z&&!p.realm&&p.den===null&&!p.fight}
function mapToken(tier=1,seed=roll(2147483647)){
 return {id:'ban_do',tier:clamp(tier,1,16),seed}
}
function generateRealm(x){
 const rand=seeded(x.seed),choose=a=>a[Math.floor(rand()*a.length)]
 const m=choose(maps.filter(m=>m.z)),pool=rules.slice(),laws=[]
 const count=2+Math.floor(rand()*3)
 while(laws.length<count)laws.push(pool.splice(Math.floor(rand()*pool.length),1)[0].id)
 const risk=laws.reduce((n,id)=>n+rules.find(r=>r.id===id).risk,0)
 const waves=seq(3,()=>seq(laws.includes('luat_2')?4:2,()=>choose(m.mobs)))
 waves.push([choose(runners).id])
 return {...x,map:m.i,laws,waves,mult:1+risk*.12+x.tier*.03}
}
let cachedRealm
function currentRealm(){if(!p.realm)return null;const t=p.realm.token;if(cachedRealm?.seed!==t.seed||cachedRealm?.tier!==t.tier)cachedRealm=generateRealm(t);return cachedRealm}
function law(n){return p.realm&&currentRealm().laws.includes('luat_'+n)}
function openRealm(i){
 const x=p.bag[i]
 if(!p.won||!inTown()||x?.id!=='ban_do')return
 p.bag.splice(i,1);p.realm={token:x,step:0,town:p.map};p.at='cổng'
}
function leaveRealm(){
 if(!p.realm||p.fight)return
 p.map=p.realm.town;p.realm=null;p.at='trạm'
}
function realmFight(){
 if(!p.realm||p.fight)return
 const r=currentRealm()
 start(r.waves[p.realm.step],'giới',BT.realmBase+BT.realmStep*r.tier)
}
function endSeason(){
 if(!p.won){p.won=true;foundItem(mapToken());log('Trái Đất được giải phóng • Khai Giới Đài đã khai mở.')}
}
function runBoss(b){
 if(!b.drop||!p.won||p.diff<b.drop.min||!atBell()||p.realm)return
 start([b.id],'cày',BT.runnerBase+runners.indexOf(b))
}
function rareDrop(b,mult=1){
 const d=b.drop,n=roll(100)
 const pickId=pick(d.unique)
 if(n<12*mult)foundItem(unique(uniques.find(x=>x.id===pickId)))
 else if(n<32*mult){let s=sets.find(x=>x.id===d.set);foundItem(make(baseOf({id:pick(s.parts)}),3,s))}
 else foundItem({id:pick(n<66?d.runes:d.gems)})
 if(roll(100)<18*mult)foundItem(mapToken(1+roll(d.map)))
 if(d.seal&&roll(100)<22)foundItem({id:d.seal})
}
function extraDrop(boss=false,chest=false){
 const r=currentRealm(),mult=r?.mult||1
 if(roll(1000)<(boss?280:chest?110:60)*mult){
 let n=roll(jewels.reduce((a,j)=>a+j.weight,0))
 foundItem({id:jewels.find(j=>(n-=j.weight)<0).id})
 }
 if(roll(1000)<(boss?35:10))foundItem({id:'hoi_chuong'})
 if(p.won&&roll(100)<(boss?25:chest?9:5)*mult)foundItem(mapToken(r?.tier||1))
 if(r&&chest&&roll(100)<12*mult)foundItem({id:pick([...gems,...runes]).id})
}
function bonusVictory(f,boss){
 const e=foes[f.es[0].id]
 ntVictory(f)
 extraDrop(boss)
 if(e.drop&&p.won&&p.diff>=e.drop.min&&f.kind!=='giới')rareDrop(e)
 if(f.kind==='tối thượng'){
 p.crown=true;log('Danh hiệu độc quyền • Bậc thầy thử luyện • +15% tìm đồ')
 }
 if(f.kind==='giới'&&++p.realm.step===4){
 const r=currentRealm()
 p.runs++
 foundItem(mapToken(r.tier+(roll(100)<Math.min(90,35*r.mult)?1:0)))
 log('Hoàn thành giới bậc '+r.tier+' • '+p.runs+' lần')
 leaveRealm()
 }
}
function ritual(ids,apply){
 if(!inTown()||!p.won)return 'Cần giải phóng Trái Đất và về trấn'
 if(apply){p.bag=p.bag.filter((_,i)=>!ids.includes(i));start([season.ultimate],'tối thượng',65)}
 return 'Mở trận Dị Quân Sứ Giả tối thượng • tiêu hao năm vật báu'
}
function forge(x,j,line,apply){
 const i=jewels.findIndex(z=>z.id===j.id)
 if(i<0||!x||!inTown()||x.word)return 'Cần trang bị chưa ghép ấn ngữ tại trấn'
 const slots=x.mods.map((v,k)=>v?k:-1).filter(k=>k>=0&&k!==x.lock)
 const allowed=[slots.length,slots.length,x.r===0,x.r===1,x.sockets.length<3&&baseOf(x).t<13,x.mods[line]&&x.lock==null,(x.quality||0)<3,!x.known||x.dur<40]
 if(!allowed[i]||(i!==7&&!x.known))return 'Trang bị không phù hợp'
 const msg=jewels[i].use
 if(!apply)return msg
 if(i<2){
 for(const k of i?slots:[pick(slots)]){
 let a=affixes.find(y=>y.i===k),v=modMin(a,baseOf(x),x.r),span=a.max-a.min+1
 let n=v+roll(span);x.mods[k]=n===x.mods[k]?v+(n-v+1)%span:n
 }
 }else if(i<4){
 const y=make(baseOf(x),x.r+1)
 if(x.lock!=null){let k=x.lock,swap=y.mods.findIndex((v,a)=>v&&affixes[a].side===affixes[k].side);if(swap>=0)y.mods[swap]=0;y.mods[k]=x.mods[k]}
 Object.assign(x,{mods:y.mods,r:y.r,name:y.name,known:true})
 }else if(i===4)x.sockets.push(null)
 else if(i===5)x.lock=line
 else if(i===6){x.quality=(x.quality||0)+1;x.power++;x.dur=40}
 else{x.known=true;x.dur=40}
 p.bag.splice(p.bag.indexOf(j),1);catalogItem(x)
 return msg
}

// Trạng thái riêng của hai người, chỉ tồn tại trong trận.
function arc(f,a){
 const id=a===p?'heroArc':'allyArc'
 return f[id]??={time:{},cd:{},souls:0,bank:0,crit:false}
}
function arcBranch(a){return (a===p?p.nt.record:a.record).branch}
function arcRank(a,j){
 const b=arcBranch(a)
 if(!b)return 0
 const k=skills[secretStart+6*b.h+j]
 return a===p?(p.learn[k.i]?skillRank(k,arcStats||calc()):0):a.lv<k.level?0:Math.min(20,Math.ceil(a.lv/3))
}
const scaleRank=(lo,hi,r)=>lo+(hi-lo)*(r-1)/19
const arcLife=a=>a===p?(arcStats||calc()).hp:maxAlly(a)
const arcCost=(a,f,k)=>a===p?manaCost(k,f,arcStats||calc()):k.cost
function tryLock(x,n){
 if(x.fx.lock||x.fx.resolve||x.protectedCast)return false
 // Khoá chỉ ngắt được chiêu đã báo. Khoá khi địch chưa vận chiêu thì hụt và địch sinh kháng khống chế.
 if(!x.tell&&!x.warn){x.fx.resolve=BB.resolve+1;return false}
 // Sau một lần bị ngắt, trùm phải có cơ hội tung đòn báo tiếp theo.
 if(foes[x.id].boss&&x.warn)x.protectedCast=true
 x.fx.lock=n
 x.fx.resolve=n+3
 x.warn=false
 return true
}
function arcReady(a,f,k){
 if(!k||k.passive||arcBranch(a)?.h!==k.secret||!arcRank(a,k.i-secretStart-6*k.secret))return false
 const z=arc(f,a)
 if((a===p?f.cd:z.cd)[k.i]||a.mp<arcCost(a,f,k))return false
 if(k.effect==='offering'&&!z.souls)return false
 if(k.effect==='shell'&&a.hp<=Math.ceil(arcLife(a)*.1))return false
 return true
}
// Các đòn ẩn dùng chung kiểm tra trúng, chí mạng, hút máu và năng lượng của người chơi.
function castArc(a,f,k,e,atk){
 if(!arcReady(a,f,k))return null
 const z=arc(f,a),t=z.time,r=arcRank(a,(k.i-secretStart)%6),max=arcLife(a)
 const scale=(l,h)=>scaleRank(l,h,r)
 a.mp-=arcCost(a,f,k)
 const cd=a===p?f.cd:z.cd
 cd[k.i]=k.cd+1
 let mult=scale(k.min,k.max)
 switch(k.effect){
 case 'cut':
  if(e.warn&&tryLock(e,1))e.fx['choáng']=1
  break
 case 'burn':
  for(const x of f.es)if(x.hp>0){
   x.energy=Math.max(0,(x.energy??100)-Math.round(scale(60,100)))
   if(!x.energy)tryLock(x,1)
  }
  break
 case 'siphon':{
  const taken=Math.min(e.energy??100,60)
  e.energy=(e.energy??100)-taken
  z.shield=Math.ceil(max*scale(.08,.18)*taken/60);t.shield=2
  break
 }
 case 'seal':tryLock(e,r>=12?3:2);break
 case 'silence':
  for(const x of f.es)if(x.hp>0)tryLock(x,r>=12?3:2)
  break
 case 'leech':z.drain=scale(.04,.10);break
 case 'nova':
  mult*=1+Math.max(0,1-a.hp/max)*.45
  break
 case 'shell':
  a.hp-=Math.ceil(max*.1);t.shell=3;z.shell=scale(.4,.6);break
 case 'bleed':e.fx['chảy máu']=3;e.fx.weaken=2;break
 case 'debt':t.debt=r>=15?3:2;z.bank=0;z.repay=scale(1,1.3);break
 case 'raise':z.souls=Math.min(3,z.souls+1);t.souls=4;break
 case 'burst':mult+=z.souls*scale(.35,.65);z.souls=0;break
 case 'offering':
  a.hp=Math.min(max,a.hp+Math.ceil(max*z.souls*scale(.08,.14)))
  z.souls=0;break
 case 'bind':e.fx['nguyền']=3;t.boost=3;break
 case 'giant':t.giant=4;z.giant=scale(.7,1.25);break
 case 'ray':t.glint=1;break
 case 'split':t.scatter=1;z.scatter=scale(.2,.5);break
 case 'step':t.step=2;z.step=scale(.5,.8);break
 case 'decoy':e.fx.decoy=foes[e.id].boss?1:2;break
 case 'mirror':t.mirror=1;break
 }
 z.atk=atk
 return mult
}
function arcBoost(a,f,x){
 const b=arcBranch(a),rank=arcRank(a,4)
 if(!b||!rank)return 1
 if(b.h===0&&x.fx.lock)return 1+scaleRank(.2,.5,rank)
 if(b.h===1)return 1+scaleRank(.25,.65,rank)*Math.max(0,1-a.hp/arcLife(a))
 return 1
}
function arcDodge(a,f){
 if(arcBranch(a)?.h===3&&arcRank(a,4)){
  arc(f,a).crit=true
  if(a===p&&f.trigger)f.trigger.hidden=true
 }
}
function arcCrit(a,f){
 if(!arcBranch(a))return false
 const z=arc(f,a)
 if(!z.crit)return false
 z.crit=false
 return true
}
function arcLeech(a,f,dmg){
 if(!arcBranch(a))return
 const z=arc(f,a)
 if(z.drain){a.hp=Math.min(arcLife(a),a.hp+Math.floor(z.drain*dmg));delete z.drain}
}
function arcGuard(a,f,x,dmg){
 if(!arcBranch(a)||!dmg)return dmg
 const z=arc(f,a),t=z.time
 if(t.debt){z.bank+=dmg;return 0}
 if(!x)return dmg
 if(t.mirror&&!f.bigHit){x.hp-=dmg;return 0}
 if((t.step||t.glint)&&!f.bigHit){
  if(Math.random()<(t.step?z.step:z.glint??.15)){arcDodge(a,f);return 0}
 }
 if(t.scatter)x.hp-=Math.ceil(dmg*z.scatter)
 if(t.shell){x.hp-=Math.ceil(dmg*.5);return Math.ceil(dmg*(1-z.shell))}
 if(t.shield){const n=Math.min(z.shield,dmg);z.shield-=n;return dmg-n}
 if(z.souls&&arcRank(a,4)){
  const reduced=Math.ceil(dmg*(1-scaleRank(.35,.65,arcRank(a,4))))
  if(reduced>=dmg)return dmg
  if(a===p&&f.trigger)f.trigger.hidden=true
  z.souls--
  return reduced
 }
 return dmg
}
function arcEnd(a,f){
 const z=arc(f,a),t=z.time
 const target=()=>f.es.find(x=>x.hp>0)
 if(t.souls&&z.souls&&target())target().hp-=Math.ceil(z.atk*.22*z.souls*(t.boost?1.5:1))
 if(t.giant&&target())target().hp-=Math.ceil(z.atk*z.giant*(t.boost?1.5:1))
 if(t.debt===1&&target()){target().hp-=Math.ceil(z.bank*(z.repay||1));z.bank=0}
 tick(t);tick(z.cd)
 if(!t.souls)z.souls=0
 delete z.drain
}
function allyArc(a,f,e,atk){
 const b=arcBranch(a),z=arc(f,a)
 const group=f.es.filter(x=>x.hp>0).length>1
 const order=e.warn?[5,2,0,3,1]:a.hp<maxAlly(a)*.55?[2,5,3,1,0]:group?[1,5,3,0,2]:[3,5,0,1,2]
 if(b.h===2&&!z.souls&&!e.warn)order.unshift(0)
 if(b.h===2&&z.souls&&group)order.unshift(1)
 if(b.h===0&&e.warn)order.unshift(0)
 if(b.h===3&&e.warn)order.unshift(5)
 if(!e.warn&&b.h===1&&a.hp<maxAlly(a)*.7)order.unshift(5)
 if(a.mp<NT.cost&&!e.warn)return false
 const k=order.map(j=>skills[secretStart+b.h*6+j]).find(k=>arcReady(a,f,k))
 if(!k)return false
 const power=castArc(a,f,k,e,atk)
 a.last=k.id
 if(power)for(const x of k.all?f.es:[e])if(x.hp>0){
  const dmg=Math.ceil(atk*power*.45*arcBoost(a,f,x)*(arcCrit(a,f)?1.65:1))
  x.hp-=dmg;arcLeech(a,f,dmg)
 }
 return true
}

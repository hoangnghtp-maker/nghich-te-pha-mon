const milestones=[
 ['Hạ quái','kills',[1,5,10,25,50,100,200,500]],
 ['Đạt cấp','lv',[2,5,10,15,20,30,40,50,60]],
 ['Chinh phục tầng','best',seq(10,i=>(i+1)*10)],
 ['Tìm được vật phẩm','found',[1,10,25,50,100,200]],
 ['Nộp nhiệm vụ','jobs',[1,6,12,18,24,30,40]],
 ['Hạ trùm khác nhau','slain',[1,3,6,12,18,28]],
 ['Khám phá hầm','dens',[1,3,6]]
]
const achievements=milestones.flatMap(([label,key,values])=>values.map(value=>({id:key+'_'+value,key,value,name:label+' • '+value})))
const oldStock=split('đồng|sừng|san hô|thép xanh|hắc thạch|bạc|vảy rồng|ngọc đỏ|mặt trời|tinh tú|thiên thạch|vĩnh hằng')
function updateItemNames(items){
 for(const x of items){
  const id=x.unique||x.set||x.word
  if(!isGear(x))continue
  const b=baseOf(x)
  if(id&&artIndex[id])x.name=artIndex[id].x.name+' • '+b.name
  else x.name=x.name.replace(types[b.t]+' '+oldStock[b.tier],b.name)
 }
}
function historyFor(v){
 if(v.namesVersion!==2){
  updateItemNames([...v.bag,...v.box,...(v.shop||[]),...Object.values(v.eq),...Object.values(v.merc?.eq||{}),...(v.corpses||[]).flatMap(c=>c.items)])
  v.namesVersion=2
 }
 v.dialogLog??=[];for(const k of ['pages','seen','queue','known','badges','slain','dens','acts'])v[k]??=[]
 if(openingIds.some(id=>!v.pages.includes(id)))v.pages.unshift(...openingIds.filter(id=>!v.pages.includes(id)))
 v.seconds??=0;v.found??=0
 return v
}
function addOnce(list,id){if(!list.includes(id))list.push(id)}
function discover(id){if(id&&artIndex[id])addOnce(p.known,id)}
function catalogItem(x){
 recordTreasure(p,x)
 discover(x.id)
 if(x.known)for(const id of [x.set,x.unique,x.word])discover(id)
}
function foundItem(x){p.found++;give(x)}
function trigger(type,key){
 const page=dialogueById[type+'_'+key]
 if(page?.disabled)return
 if(!page){log("Không tìm thấy trang "+type+"_"+key+". Đã bỏ qua.","#ff8774");return}
 const {difficulty,choice,class:c}=page.conditions
 if((c!=null&&p.c!==c)||(difficulty!=null&&p.diff!==difficulty)||(choice&&p.choices[choice[0]]!==choice[1]))return
 addOnce(p.pages,page.id)
 addOnce(p.queue,page.id)
}
function enterAct(a){if(!p.acts.includes(a)){p.acts.push(a);trigger('hoi','a'+a)}}
function enterDen(d){
 if(!p.keys.includes(d.i)||p.fight||p.realm||p.den!==null||p.at==='đường')return
 travel(quests[d.key].m);p.den=d.i;p.room=0
 addOnce(p.dens,d.id);trigger('ham',d.id)
}
function updateHistory(){
 historyFor(p)
 for(const x of [...p.bag,...Object.values(p.eq)])catalogItem(x)
 if(p.fight)for(const e of p.fight.es)discover(e.id)
 const stats={...p,jobs:p.quests.filter(n=>n===3).length,slain:p.slain.length,dens:p.dens.length}
 for(const a of achievements)if(!p.badges.includes(a.id)&&stats[a.key]>=a.value){
  p.badges.push(a.id);p.tp++
  log('Thành tựu • '+a.name+' • +1 điểm đặc tính','#ffd665')
 }
}

// Each branch can also be opened early through achievements.
function traitGate(t){
 const i=traits.indexOf(t)
 return p.quests.filter(n=>n===3).length>=t.req||p.badges.length>=i-12
}

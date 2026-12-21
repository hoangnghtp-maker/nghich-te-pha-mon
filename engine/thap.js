// Chín tháp truyện: hạ đủ toán canh mới gặp trùm. Tháp đã phá thành nơi kiếm đồ, quét xong phải chờ mới vào lại.
function towerState(v=p){return v.tw??={keys:{},wait:{},got:[]}}
function towerHere(){return p.realm||p.den!==null?undefined:towerByMap[p.map]}
function towerBroken(t){return p.nt.cores.includes(t.q)}
function towerAllBroken(){return p.nt.cores.length===towers.length}
function towerLevel(t){return towerBroken(t)&&towerAllBroken()?maps[towers.at(-1).m].level:maps[t.m].level}
function towerPower(kind){
 const t=towerHere()
 return t&&!towerBroken(t)&&['canh','trùm','lõi'].includes(kind)?1+TW.perCore*p.nt.cores.length:1
}
function towerHot(){return towers[(Math.floor(p.battles/TW.cycle)*7+(p.seed||0))%towers.length]}
function towerKeys(t){return towerState().keys[t.i]||0}
function towerWait(t){return towerBroken(t)?Math.max(0,(towerState().wait[t.i]||0)-p.battles):0}
function towerReady(m=p.map){const t=towerByMap[m];return !t||towerKeys(t)>=TW.guards}
function towerCanGuard(t=towerHere()){
 return !!t&&!p.fight&&!p.dead&&towerKeys(t)<TW.guards&&!towerWait(t)&&!coreHere()&&(towerBroken(t)||!p.clear.includes(t.m)||foes[maps[t.m].boss].role!=='truyện')
}
function towerGuard(){
 const t=towerHere()
 if(!towerCanGuard(t))return
 const n=towerKeys(t)
 start(seq(n===TW.guards-1?3:2,i=>t.mobs[(n+i)%t.mobs.length]),'canh',towerLevel(t))
 if(p.fight)p.fight.tower=t.i
}
function towerBoss(){
 const t=towerHere()
 if(!t||!towerBroken(t)||p.fight||towerWait(t))return
 if(!towerReady())return log('Ta phải hạ đủ '+TW.guards+' toán canh thì mới lên được chỗ trùm tháp.')
 start([maps[t.m].boss],'đỉnh',towerLevel(t))
 if(p.fight)p.fight.tower=t.i
}
function towerPiece(){
 const got=towerState().got
 const left=towerSets.filter(s=>s.c==null||s.c===p.c).flatMap(s=>s.parts.filter(id=>!got.includes(id)).map(id=>[s,id]))
 if(!left.length)return null
 const near=left.filter(([,id])=>baseOf({id}).lv<=p.lv+TW.near)
 const [s,id]=pick(near.length?near:left)
 got.push(id)
 return make(baseOf({id}),3,s)
}
function towerLeft(){return towerSets.filter(s=>s.c==null||s.c===p.c).reduce((n,s)=>n+s.parts.filter(id=>!towerState().got.includes(id)).length,0)}
// Quét xong một tháp: hòm cuối tháp, một món đồ tháp chưa từng rơi, và cơ hội rất nhỏ ra báu vật Tinh Không.
function towerClear(t,L,rerun=false){
 const n=towerState()
 n.keys[t.i]=0;n.wait[t.i]=p.battles+TW.wait
 const hot=rerun&&towerHot()===t
 const gold=fights(TW.chest,L)*(hot?2:1)
 if(hot)foundItem(loot(foes[maps[t.m].boss].tc,300))
 p.gold+=gold
 const x=towerPiece()
 foundItem(x||loot(foes[maps[t.m].boss].tc,200))
 foundItem({id:pick([...gems,...runes]).id})
 log('Ta mở hòm cuối tháp, bên trong có '+gold+' vàng và '+(x?'một món đồ tháp: '+x.name+'.':'một món đồ.'),'#9affbd')
 if(roll(1000)<TW.jackpot){
  const u=unique(pick(towerRelics))
  foundItem(u)
  log('Dưới đáy hòm có một món sáng như sao: '+u.name+'. Đây là báu vật Tinh Không.','#fff461')
 }
}
function towerVictory(f){
 const t=towers[f.tower]
 if(!t)return
 if(f.kind==='canh'){
  const n=towerState()
  n.keys[t.i]=Math.min(TW.guards,towerKeys(t)+1)
  log(towerReady(t.m)?'Ta đã hạ đủ '+TW.guards+' toán canh. Đường lên chỗ trùm tháp đã mở.':'Ta đã hạ '+n.keys[t.i]+'/'+TW.guards+' toán canh tháp.','#8effad')
 }else{
  mark('trùm');if(!p.clear.includes(t.m))p.clear.push(t.m)
  towerClear(t,f.L,true)
 }
}
// Câu tả tháp trên màn bản đồ.
function towerText(t){
 const b=foes[maps[t.m].boss],k=towerKeys(t),w=towerWait(t)
 const head='Tháp ở đây thuộc vùng '+t.env.toLowerCase()+'. '+t.text
 if(!towerBroken(t)){
  if(coreHere())return head+' '+b.name+' đã bị hạ. Lõi tháp lộ ra ngay trước mặt, ta phá nó thì tháp sập.'
  const more=p.nt.cores.length?' Ta đã phá '+p.nt.cores.length+' tháp, nên quái ở các tháp còn lại mạnh hơn '+Math.round(TW.perCore*p.nt.cores.length*100)+'%.':''
  return head+(k<TW.guards?' Ta phải hạ '+TW.guards+' toán canh thì mới lên được chỗ '+b.name+'. Ta đã hạ '+k+'/'+TW.guards+' toán.':' Ta đã hạ đủ toán canh. '+b.name+' đang chờ ở trên.')+more
 }
 const left=towerLeft()
 const hot=towerHot()===t?' Đợt này hòm ở tháp này có gấp đôi vàng và thêm một món đồ.':' Đợt này hòm thưởng gấp đôi nằm ở tháp '+maps[towerHot().m].name+'.'
 const prize=hot+(left?' Hòm cuối tháp còn có thể ra '+left+' món đồ tháp ta chưa có.':' Ta đã gom đủ mọi món đồ tháp.')
 if(w)return head+' Tháp này ta vừa quét sạch. Ta phải đánh thêm '+w+' trận nữa thì quái trong tháp mới đông lại.'
 return head+' Tháp đã bị phá, giờ loài người giữ nó để vào kiếm đồ.'+(k<TW.guards?' Ta đã hạ '+k+'/'+TW.guards+' toán canh.':' Ta đã hạ đủ toán canh, có thể lên đánh '+b.name+'.')+prize
}
for(const b of [...towerBases,...offhandMore])if(artIndex[b.id]&&artIndex[b.art])artIndex[b.id].path=b.pic?'assets/items/'+b.pic:artIndex[b.art].path
for(const [i,u] of towerRelics.entries())if(artIndex[u.id])artIndex[u.id].path='assets/items/'+u.pic
for(const [i,s] of towerSets.entries())if(artIndex[s.id])artIndex[s.id].path=artIndex[sets[8+i%8].id].path

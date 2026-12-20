let lockedLine=-1
function bellHud(){
 const [n,m]=elapsed()
 return '<div id="progress" style="color:'+(n>=5||m>=10?'#ff8052':'#ffdc98')+'">Tiến độ chưa lưu: '+n+' trận / '+m+' phút'+bloodHud()+'</div>'
}
function bellControls(){
 if(p.fight)return ''
 let controls=''
 if(atBell()){
  controls=B('Điểm lưu • '+bellName(),()=>alert(save()?'Đã lưu vào ô '+(slot+1):'Không thể lưu. Kiểm tra dung lượng hoặc tải lại ô nếu vừa lưu ở thẻ khác.'),'main')
  if(p.won&&!p.realm)controls+=B('Liệp Vương',()=>openPanel('Liệp Vương'))+B('Thư Viện Báu Vật',()=>openPanel('Thư Viện Báu Vật'))
  if(p.won&&inTown())controls+=B('Khai Giới Đài',()=>openPanel('Khai Giới Đài'))
 }else if(!p.realm)controls=B('Đi bộ về điểm lưu gần nhất • 30 giây, tối đa 3 thể lực',walk)
 if(!inTown()&&checkpoint)controls+=B('Dùng cuộn trở về • '+bellName(checkpoint.p)+' • 1 cuộn',recall)
 return '<div>'+controls+'</div>'
}
function realmLabel(x){
 let r=generateRealm(x)
 return 'Bậc '+r.tier+' • '+maps[r.map].name+' • thưởng ×'+r.mult.toFixed(2)+join(r.laws,id=>{const a=rules.find(z=>z.id===id);return line(a.name+' • '+a.desc)})
}
function mapDesk(){
 return H('Khai Giới Đài')+line('Đã vượt '+p.runs+' giới. Đặt một bản đồ từ túi. Chỉ lưu được ở cổng vào. Rời giới sẽ mất bản đồ.')+
 (join(p.bag,(x,i)=>x.id==='ban_do'?row(art(x.id)+realmLabel(x)+B('Đặt và mở giới',()=>{openRealm(i);panel=''})):'' )||line('Tìm Bản Đồ trong rương, khi săn quái hoặc chạy trùm. Kiểm tra cả rương riêng.'))
}
function realmView(){
 let r=currentRealm()
 return H('Giới '+r.tier+' • '+maps[r.map].name)+realmLabel(r)+B(p.realm.step===3?'Thách đấu '+foes[r.waves[3][0]].name:'Dẹp đợt '+(p.realm.step+1)+'/3',realmFight,'main')+B('Rời giới',()=>{if(confirm('Bỏ giới và mất bản đồ đang dùng?'))leaveRealm()})
}
function runsView(){
 return H('Liệp Vương')+line('Đủ năm vật báu khác nhau, chọn cả năm trong lò chế tác ở trấn để gặp Dị Quân Sứ Giả tối thượng.')+join(runners,b=>{
 let d=b.drop
 return row(art(b.id,'face')+b.name+' • '+modes[d.min]+(d.seal?line(art(d.seal)+materials[d.seal].name+' • 22%'):'')+
 line('<span style="color:'+itemTones.set+'">Bộ '+esc(setById[d.set].name)+'</span> • bản đồ đến bậc '+d.map)+line('<span style="color:'+itemTones.unique+'">'+d.unique.map(id=>esc(uniques[+id.slice(1)].name)).join(' · ')+'</span>')+
 (p.diff>=d.min?B('Thách đấu',()=>{runBoss(b);panel=''}):'Chưa mở'))
 })
}
// Màu phẩm của ba kệ đầu: độc bản, bộ, kết ngữ.
const shelfTones=[itemTones.unique,itemTones.set,itemTones.word]
let shelf=-1
function treasury(){
 if(shelves[shelf]){
  const [name,xs]=shelves[shelf]
  return B('‹ Các kệ',()=>shelf=-1)+H(name)+join(xs,x=>{
   const known=p.book.includes(x.id)
   return '<p style="color:'+(shelfTones[shelf]||'inherit')+(known?'':';opacity:.6')+'">'+(known?'◆ ':'◇ ')+esc(x.name)+'</p>'
  })
 }
 return H('Thư Viện Báu Vật')+(p.crown?line('Bậc thầy thử luyện • +15% tìm đồ'):'')+join(shelves,([name,xs,reward],i)=>{
 const n=xs.filter(x=>p.book.includes(x.id)).length
 return row(B(name+' • '+n+'/'+xs.length+' • '+Math.floor(n*100/xs.length)+'%',()=>shelf=i)+line((complete(i)?'Đã nhận ':'')+reward))
 })
}
function craftExtras(){
 const x=mix.map(i=>p.bag[i]).find(isGear)
 return x&&mix.some(i=>p.bag[i]?.id===jewels[5].id)?join(x.mods,(v,i)=>v?B('Khóa '+modNames[affixes[i].stat]+' +'+v,()=>lockedLine=i,i===lockedLine?'active':''):''):''
}
function choiceView(){
 let q=quests[p.pendingChoice]
 sky(maps[p.map].id)
 return '<section class="reader"><div class="duet">'+art(classes[p.c].id+'_lung','actor')+art(q.npc,'actor')+'</div>'+H(q.name)+line(q.text)+join(choices[q.a].slice(0,2),(s,j)=>B(s+(j?' • '+fights(6,maps[q.m].level)+' vàng':' • +4 '+stats[q.a]),()=>chooseBranch(j)))+'</section>'
}

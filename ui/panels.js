let panel='',sel=-1,mix=[],person=0,dialog=0,branch=0
const join=(a,fn)=>a.map(fn).join(''),H=s=>'<h3>'+s+'</h3>',line=s=>'<p>'+s+'</p>',row=s=>'<div class="row">'+s+'</div>',modes=split('Thường|Ác Mộng|Địa Ngục'),beltNames=split('Máu|Năng lượng|Toàn hồi|Giải độc, hồi sức và kháng hệ')
function openPanel(v){panel=panel===v?'':v;sel=-1;mix=[];lockedLine=-1}
function detail(x){
if(x.id==='ban_do')return title(x)+' • Bậc '+x.tier+' • '+maps[generateRealm(x).map].name
if(materials[x.id]?.motif)return title(x)+' • '+(materials[x.id].use|| (x.id==='hoi_chuong'?'Về Chuông đã lưu từ ngoài trấn':'Ghép đủ năm vật báu tại lò'))
if(!isGear(x))return title(x)+' • '+(x.id[0]==='g'?([...elements.map(a=>'Kháng '+a),'Giáp'][Math.floor(+x.id.slice(1)/5)])+' +'+((+x.id.slice(1)%5+1)*(+x.id.slice(1)<20?5:4)):[...stats,'Hút máu','Hút năng lượng','May mắn','Bọc giáp'][+x.id.slice(1)%8]+' +'+(2+Math.floor(+x.id.slice(1)/4)))
let b=baseOf(x)
return (x.lock!=null?'Khóa dòng '+(x.lock+1)+' • ':'')+(x.quality?'Tinh luyện +'+x.quality+' • ':'')+(x.known?x.name:b.name+' • Chưa nhận diện')+'<br>'+types[b.t]+' '+grades[b.grade]+' • '+rarity[x.r]+' • Cấp '+b.lv+' • '+stats[b.stat]+' gốc '+b.req+' • Bền '+x.dur+'/40'+(x.known?'<br>'+(b.t<8?'Công +'+(5+b.tier*5):b.t<13||b.t===16?'Giáp +'+(5+b.tier*3):b.t===15?'Có tác dụng trong túi':'')+join(x.mods,(m,i)=>m?' • '+(i<8?'':affixes[i].name+' • ')+modNames[affixes[i].stat]+' +'+m*(i===6?5:i===7?2:1):'')+(x.power?' • Công +'+x.power+' • Máu +'+x.power*2:'')+(x.unique?'<br>'+uniques[+x.unique.slice(1)].rule:'')+(x.word?' • Kháng tứ hệ +'+BT.wordRes:'')+(x.set?' • Bộ 2/4 món cộng 8/35 công và gấp đôi số đó vào máu':'')+join(x.sockets,id=>'<br>◇ '+(id?detail({id}):'Lỗ trống')):'')
}
function item(x){return art(x.unique||x.word||x.id,'icon')+'<span style="color:'+colors[x.r||0]+'">'+detail(x)+'</span>'}
function bag(){
let x=p.bag[sel],spots=layout(p.bag),town=inTown()
return H('Túi đồ • '+p.gold+' vàng')+'<div class="bag">'+join(p.bag,(a,i)=>{let {k,w,h}=spots[i];return B(art(a.unique||a.word||a.id,'')+'<small>'+detail(a)+'</small>',()=>sel=i,i===sel?'active':'','grid-area:'+ (1+Math.floor(k/10))+'/'+(1+k%10)+'/span '+h+'/span '+w+';color:'+colors[a.r||0])})+'</div>'+
(x?row(item(x)+(x.id==='ban_do'?realmLabel(x):''))+(p.fight?line('Kết thúc trận để thay đồ.'):(!isGear(x)?'':!x.known?B('Nhận diện • '+p.scroll+' cuộn',()=>{if(p.scroll){p.scroll--;x.known=true}}):baseOf(x).t===15?'':B('Trang bị',()=>{equip(sel);sel=-1})+(p.merc?B('Giao lính',()=>{equip(sel,true);sel=-1}):'')+(x.sockets.includes(null)?H('Khảm vĩnh viễn')+join(p.bag,(y,j)=>!/^([gr])\d+$/.test(y.id)?'':B(title(y),()=>{socket(sel,j);sel=-1})):''))+(town?B('Bán • '+Math.floor(price(x)/3),()=>{p.gold+=Math.floor(price(x)/3);p.bag.splice(sel,1);sel=-1})+B('Gửi kho chung',()=>{if(stash.length>=capacity())return log('Kho chung đầy.');stash.push(...p.bag.splice(sel,1));sel=-1}):'')+B('Cất rương riêng',()=>{p.box.push(...p.bag.splice(sel,1));sel=-1})):'')+
H('Đang mặc')+gearList(p.eq)+(p.merc?H('Dong Binh')+gearList(p.merc.eq):'')+(town?B('Chế tác',()=>openPanel('Chế tác'))+B('Kho đồ',()=>openPanel('Kho đồ')):'')
}
function gearList(eq){return join(Object.entries(eq),([i,x])=>row(item(x)+(p.fight?'':B('Tháo',()=>{delete eq[i];give(x)}))))}
function craft(){
return H('Lò khảm • '+formula(mix,false,lockedLine))+craftExtras()+join(mix,i=>B(title(p.bag[i])+' ×',()=>mix=mix.filter(j=>j!==i)))+B('Ghép',()=>{formula(mix,true,lockedLine);mix=[];lockedLine=-1;if(p.fight)panel=''})+line('Ba viên giống nhau nâng một phẩm. Ba ấn giống nhau nâng một bậc. Ba viên ngọc khác công thức nâng phẩm tạo bùa. Đồ đã nhận diện ghép với một ấn để đục lỗ, một ngọc để phù phép đồ thường hoặc tái tạo đồ hiếm hay thủ công chưa đục lỗ, hai ngọc để nâng ma thuật lên hiếm.')+join(p.bag,(x,i)=>mix.includes(i)?'':B(item(x),()=>{if(mix.length<5)mix.push(i)}))+H('Ngọc chế • chọn ngọc và một trang bị')+line('Năm vật báu khác nhau mở Sứ giả Dị Quân tối thượng.')+H('Ấn ngữ • nền thường đúng số lỗ, khảm theo thứ tự')+join(words,w=>row(w.name+' • '+types[w.t]+' • '+w.runes.map(id=>materials[id].name).join(' → ')+' • Công +'+w.power))
}
function traitText(t){return t.name+' • '+stats[t.up]+' +'+t.amount+' / '+stats[t.down]+' −2'}
function character(){
let s=calc()
return H(art(classes[p.c].id,'face')+esc(p.name)+' • '+(p.activeClass||classes[p.c].name)+' • Cấp '+p.lv)+line('Kinh nghiệm '+p.xp+'/'+needed()+' • '+p.ap+' điểm tự do')+join(stats,(n,i)=>row(n+' '+s.a[i]+' (gốc '+p.stats[i]+') '+(p.ap?B('+',()=>{p.ap--;p.stats[i]++}):'')))+line('Công '+s.atk+' • Giáp '+s.def+' • Chính xác '+s.ar+' • Chặn '+s.block+'% • Chí mạng '+Math.floor(s.crit)+'%')+line('Hồi máu '+s.regen+' • Hút máu '+s.life+'% • Hút năng lượng '+s.mana+'% • Tìm đồ '+s.mf+'%')+line(join(elements,(v,i)=>v+' '+s.res[i]+'%　'))+join(Object.entries(s.groups),([id,n])=>line(art(id)+sets[+id.slice(1)].name+' '+n+'/4'))+H('Đặc tính • '+p.tp+' điểm')+join(p.traits,i=>line(traitText(traits[i])))+join(traits.slice(16),t=>p.traits.includes(traits.indexOf(t))?'':row(art(t.id,'icon')+traitText(t)+line(t.req+' nhiệm vụ hoặc '+(traits.indexOf(t)-12)+' thành tựu'+(t.parent?' • Cần '+traits[t.parent].name:''))+B('Học',()=>train(traits.indexOf(t)))))
}
function skillPanel(){
const sheet=calc()
const b=p.nt.record.branch,hidden=b&&(b.replace||branch===3)
if(!b&&branch===3)branch=0

return H('Điểm còn lại • '+p.kp)+(b?B(secretNames[b.h],()=>branch=3):'')+join(b?.replace?[]:trees.slice(p.c*3,p.c*3+3),(t,i)=>B(t,()=>branch=i,i===branch?'active':''))+line('Mỗi bậc cộng hưởng tăng 5% sát thương. Kỹ năng sau cần một điểm kỹ năng liền trước.')+join(hidden?skills.filter(k=>k.secret===b.h):skills.slice(p.c*27+branch*9,p.c*27+branch*9+9),k=>{let n=p.learn[k.i]||0,bonus=n?rankExtra(sheet,k):0,delay=Math.max(k.cd?1:0,k.cd-Math.min(BT.cdCap,sheet.mods[13]))
if(k.secret!=null)return row(art(k.id,'icon')+'<b>'+k.name+' '+n+'/20'+(bonus?' +'+bonus:'')+'</b> • '+k.id+line(k.role+' • '+k.description+' • Cấp '+k.level+(k.passive?'':' • '+k.cost+' năng lượng • hồi '+delay+' lượt'))+B('Học',()=>learn(k.i))+(n&&!k.passive?B(p.fight?'Thi triển '+(p.fight.cd[k.i]||''):'Ghim',()=>{p.hot=k.i;panel='';if(p.fight)turn('skill',k.i)}):''))
return row(art(k.id,'icon')+'<b>'+k.name+' '+n+'/20'+(bonus?' +'+bonus:'')+'</b> • Cấp '+k.level+line(k.mode+' • '+(elements[k.el]||'Vật lý')+' • '+Math.round(122+(n+bonus)*12+k.i%9*11+(p.learn[k.syn]||0)*5)+'% công'+(k.all?' • cả đàn':'')+' • '+k.cost+' năng lượng • hồi '+delay+' lượt • cộng hưởng '+skills[k.syn].name)+B('Học',()=>learn(k.i))+(n?B(p.fight?'Thi triển '+(p.fight.cd[k.i]||''):'Ghim',()=>{p.hot=k.i;panel='';if(p.fight)turn('skill',k.i)}):''))})
}
function journal(npc){
return (npc?'':ntJournal())+join(campaignQuests.filter(q=>npc?q.npc===npc.id:true).sort((a,b)=>(p.quests[a.i]===3)-(p.quests[b.i]===3)),q=>{
let v=p.quests[q.i],here=!p.realm&&p.map===q.a*5&&!p.fight&&p.den===null
return row(art(q.id,'icon')+(q.side?'Phụ':'Vùng '+region(q.a))+' • '+q.name+line(['Chưa nhận','Đang làm','Đã xong','Đã nhận thưởng'][v]+' • '+npcs.find(n=>n.id===q.npc).name+' • '+q.xp*(p.diff+1)+' kinh nghiệm • '+q.gold+' vàng • '+(q.side?'2 điểm chỉ số và ngọc':'1 điểm kỹ năng và đồ'))+(v>=2?line(q.text):'')+(!available(q)?'Cần '+quests[q.pre].name:here&&v===0?B('Nhận việc',()=>quest(q.i)):here&&v===2?B('Nhận thưởng',()=>quest(q.i)):''))})
}
function service(n){
let a=n.act
switch(n.i%8){
case 0:case 7:return journal(n)
case 1:if(Date.now()>p.until)refresh()
return join(beltNames,(s,i)=>B(s+' • 8',()=>pay(8,()=>p.belt[i]++)))+B('Cuộn nhận diện • 6',()=>pay(6,()=>p.scroll++))+B('Bom đồng • 18',()=>pay(18,()=>p.bombs++))+H('Ngọc chế')+join(jewels,x=>row(item(x)+B('Mua • '+x.cost,()=>pay(x.cost,()=>give({id:x.id})))))+H('Hàng mới mỗi ba phút')+join(p.shop,(x,i)=>row(item(x)+B('Mua • '+price(x),()=>pay(price(x),()=>give(p.shop.splice(i,1)[0])))))+B('Bán từ túi',()=>openPanel('Túi'))
case 2:{let eq=Object.values(p.eq),v=eq.reduce((s,x)=>s+40-x.dur,0)
return B('Sửa toàn bộ • '+v,()=>pay(v,()=>eq.forEach(x=>x.dur=40)))+B('Lò chế tác',()=>openPanel('Chế tác'))+join(eq.filter(x=>x.power<30),x=>row(item(x)+B('Rèn +1 công • 120',()=>pay(120,()=>x.power++))))}
case 3:return B('Hồi phục miễn phí',()=>{rest();log('Y Sư đã hồi sức cho bạn.')})
case 4:return B('Mua đồ bí ẩn • 95',()=>pay(95,()=>give(loot(25,95))))
case 5:return warehouse()
case 6:return !p.merc?B('Thuê lính • 100',()=>pay(100,()=>{p.merc={eq:{},hp:1};rest()})):p.merc.hp?line('Máu lính '+p.merc.hp+'/'+mercMax()+' • Trang bị từ túi.'):B('Hồi sinh • 60',()=>pay(60,()=>p.merc.hp=mercMax()))
}}
function warehouse(){return join([stash,p.box],(list,i)=>H((i?'Rương riêng':'Kho chung')+' • '+list.length+(i?'':'/'+capacity()))+join(list,(x,j)=>row(item(x)+B('Lấy',()=>give(list.splice(j,1)[0])))))+B('Gửi từ túi',()=>openPanel('Túi'))}
function talk(){
discover(npcs[person].id);let n=npcs[person],a=n.act,done=p.quests[a*6+5]===3
return art(n.id,'portrait')+H(n.name+' • '+n.job)+line(n.look)+line(townLine(n,dialog,done,p.quests[24+a*4+n.i%4]>=2))+B('Trong trấn ra sao?',()=>dialog=1)+B('Còn điều chi chăng?',()=>dialog=2)+B(n.job,()=>dialog=0)+(dialog?'':H(p.gold+' vàng')+service(n))
}
function atlas(){if(p.realm||p.at==='đường'||p.den!==null)return line('Trở về trạm trước khi dịch chuyển.');return join(bible.acts,(a,i)=>H((i===3?'':'Vùng '+region(i)+' • ')+a[0])+join(maps.slice(i*5,i*5+5),m=>B((p.way.includes(m.i)?'◆ ':canGo(m.i)?'◇ ':'Khóa • ')+m.name+(m.z?' • '+(m.level+p.diff*18):''),()=>{if(!p.fight&&canGo(m.i)){travel(m.i);panel=''}},p.map===m.i?'active':'')))+line('Nộp nhiệm vụ chính để mở vùng kế. Dấu đặc là trạm đã đến.')+(!p.fight?H('Bí cảnh')+join(dungeons,d=>B(d.name+(p.keys.includes(d.i)?'':' • Cần '+quests[d.key].name),()=>{if(p.keys.includes(d.i)){enterDen(d);panel='';log('Cánh cửa đá lăn sang bên. Một bóng đen chờ trong '+d.name+'.')}})):'')}
function panelView(){return ({'Đồng hành':ntPanel,'Chạy Boss':runsView,'Bàn Mở Giới':mapDesk,'Thư Viện Báu Vật':treasury,'Túi':bag,'Nhân vật':character,'Kỹ năng':skillPanel,'Chế tác':craft,'Nhiệm vụ':journal,'Bản đồ':atlas,'Đối thoại':talk,'Kho đồ':warehouse,'Hành trình':options,'Nhật ký':()=>logs(60),'Tháp thử luyện':()=>H('Tầng '+p.floor+' / 100 • Kỷ lục '+p.best)+line('Tuần mang dấu '+p.seed+' • Mỗi mười tầng có một thủ lĩnh.')+(p.floor<100?B('Vào tầng '+(p.floor+1),()=>{panel='';tower()}):'Đã chinh phục')+B('Đặt lại tuần',()=>{if(confirm('Quay về tầng đầu với một tuần mới?')){p.floor=0;p.seed=roll(99999)}})})[panel]()}

let panel='',sel=-1,mix=[],person=0,dialog=0,branch=0
const join=(a,fn)=>a.map(fn).join(''),H=s=>'<h3>'+s+'</h3>',line=s=>'<p>'+s+'</p>',row=s=>'<div class="row">'+s+'</div>',modes=split('Phàm Giới|Ác Mộng|Địa Ngục'),beltNames=split('Hồi Huyết|Hồi Khí|Toàn Hồi|Giải Độc, hồi sức và kháng hệ')
function openPanel(v){panel=panel===v?'':v;sel=-1;mix=[];lockedLine=-1}
function detail(x){
if(x.id==='ban_do')return title(x)+' • Bậc '+x.tier+' • '+maps[generateRealm(x).map].name
if(materials[x.id]?.motif)return title(x)+' • '+(materials[x.id].use|| (x.id==='hoi_chuong'?'Về điểm lưu':'Ghép đủ năm vật báu tại lò'))
if(/^[gr]\d+$/.test(x.id)){
 const weapon=modText(...socketMod(bases[0],x.id)),armor=modText(...socketMod(bases[8],x.id))
 return title(x)+' • '+(weapon===armor?weapon:'Vũ khí: '+weapon+' • Giáp: '+armor)
}
if(!isGear(x))return title(x)
return itemCard(x)
}
// Bảng chi tiết kiểu Diablo 2. Thứ tự: tên → tên đồ nền → công/giáp gốc → yêu cầu → độ bền → dòng thuộc tính →
// dòng riêng của độc bản/kết ngữ → thưởng bộ → lỗ khảm → flavor.
const cardLine=(text,color,cl='')=>'<span class="'+cl+'"'+(color?' style="color:'+color+'"':'')+'>'+text+'</span>'
const modLine=(stat,v)=>cardLine(modText(stat,v),v<0?cardTones.bad:cardTones.mod)
// Số món của một bộ đang mặc và danh sách món đã có.
function setWorn(id){return Object.values(p?.eq||{}).filter(x=>x.set===id&&x.dur).map(x=>x.id)}
function setLines(s,worn){
 return join(Object.entries(s.bonus),([k,v])=>cardLine('('+k+' món) '+[v.power?'Cường hoá +'+v.power:'',...(v.mods||[]).map(([a,n])=>modText(a,n))].filter(Boolean).join(' • '),worn.length>=+k?cardTones.setOn:cardTones.setOff,worn.length>=+k?'on':'off'))
}
// Gộp các dòng cùng chỉ số thành một dòng (cộng dồn), giữ thứ tự xuất hiện đầu tiên.
function mergeMods(list){const t=new Map;for(const [a,n] of list||[])t.set(a,(t.get(a)||0)+n);return [...t].filter(([,n])=>n)}
function wordLines(w){return join(mergeMods(w.mods),([a,n])=>modLine(a,n))}
// Bách Khoa: dòng chỉ số của độc bản đã gộp, rồi tới dòng riêng (điều kiện, chuyển hệ, combo) màu độc bản.
function uniqueLines(u){return join(mergeMods([...u.plus||[],...u.minus||[]]),([a,n])=>modLine(a,n))+join(uniqueSpecial(u),t=>cardLine(t,itemTones.unique))}
function itemCard(x){
 const b=baseOf(x),tone=toneOf(x),color=itemTones[tone],special=x.known?specialOf(x):null,out=[]
 out.push(cardLine(esc(x.known?itemName(x):b.name),color,'nm'))
 if(special)out.push(cardLine(esc(b.name),tone==='word'?itemTones.grey:color,'bs'))
 out.push(cardLine(types[b.t]+' '+grades[b.grade]+' • '+toneNames[tone],'','ty'))
 // Công/giáp gốc. Kiểu Diablo 2: dòng "Giáp +" của giáp nhập thẳng vào số giáp gốc (đổi sang màu dòng thuộc tính), không in thành dòng thứ hai.
 const merged=x.known?itemMods(x):[],armor=b.slot!==0&&(b.t<13||b.t===16),extra=armor?2*(merged.find(m=>m[0]===7)?.[1]||0):0
 const core=b.slot===0?'Công: '+(5+b.tier*5):armor?'Giáp: '+(5+b.tier*3+extra):b.t===15?'Có tác dụng khi nằm trong túi':''
 if(core)out.push(cardLine(core,extra>0?cardTones.mod:extra<0?cardTones.bad:itemTones.white,'co'))
 const lowLv=p&&p.lv<b.lv,lowStat=p&&p.stats[b.stat]<b.req
 out.push(cardLine('Yêu cầu cấp '+b.lv,lowLv?cardTones.bad:'',lowLv?'no':''))
 out.push(cardLine('Yêu cầu '+stats[b.stat]+' gốc '+b.req,lowStat?cardTones.bad:'',lowStat?'no':''))
 out.push(cardLine('Độ bền '+x.dur+'/40',x.dur?'':cardTones.bad))
 // Tay cầm: vũ khí hai tay, và món này có cầm được ở tay trái của lớp đang chơi không.
 if(p&&(b.slot===0||b.slot===3)){
  const why=offhandWhy(p.c,b,p.eq[0]&&p.eq[0]!==x?baseOf(p.eq[0]):null)
  if(isTwoHand(b))out.push(cardLine('Vũ khí hai tay • khóa tay trái'+(b.t===6?', trừ ống tên':''),'','ty'))
  else out.push(cardLine(why?'Tay trái: không • '+why:'Tay trái: cầm được',why?cardTones.bad:cardTones.mod,why?'no':''))
 }
 if(!x.known)return '<span class="card">'+out.join('')+cardLine('Chưa nhận diện',cardTones.bad)+'</span>'
 const trait=responseTrait(x)
 if(trait){
  const move={10:'Đỡ bằng thuẫn hoặc Thánh Hộ',17:'Kết giới',18:'Oan Hồn',19:'Phá Huyệt'}[b.t]
  out.push(cardLine(move+' thành công trước chiêu trùm: '+trait.text+(x.dur?'':' (đã hỏng)'),x.dur?cardTones.setOn:cardTones.bad))
 }
 // Mỗi chỉ số một dòng: đồ nền + dòng thuộc tính + độc bản + kết ngữ + ngọc/ấn khảm đã cộng dồn (itemMods).
 const locked=x.lock!=null&&x.mods[x.lock]?affixes[x.lock].stat:-1
 for(const [a,n] of merged)if(!(armor&&a===7))out.push(cardLine(modText(a,n)+(a===locked?' (đã khóa)':''),n<0?cardTones.bad:cardTones.mod))
 if(x.quality)out.push(cardLine('Tinh luyện +'+x.quality,cardTones.mod))
 if(x.power)out.push(cardLine('Cường hoá +'+x.power+' (Công +'+x.power+' • Máu +'+x.power*2+' • mỗi 3 điểm: Kháng tứ hệ +1)',cardTones.mod))
 if(x.unique)out.push(join(uniqueSpecial(special),t=>cardLine(t,itemTones.unique)))
 if(x.set){
  const worn=setWorn(x.set)
  out.push(cardLine(esc(special.name)+' • đang mặc '+worn.length+'/'+special.parts.length,cardTones.setOn,'sh'))
  out.push(setLines(special,worn))
  out.push(join(special.parts,id=>cardLine(esc(baseOf({id}).name),worn.includes(id)?cardTones.setOn:cardTones.setOff,worn.includes(id)?'on':'off')))
 }
 // Lỗ khảm chỉ ghi tên viên đã khảm; chỉ số của nó đã nằm trong các dòng gộp ở trên.
 for(const id of x.sockets)out.push(cardLine(id?'◆ '+esc(materials[id].name):'◇ Lỗ trống',id?itemTones.white:itemTones.grey,'sk'))
 if(special?.flavor&&special.flavor!==pendingText)out.push(cardLine(esc(special.flavor),cardTones.flavor,'fl'))
 else if(baseOf(x).desc)out.push(cardLine(esc(baseOf(x).desc),cardTones.flavor,'fl'))
 return '<span class="card">'+out.join('')+'</span>'
}
// Ô biểu tượng có viền và ánh theo màu phẩm.
function itemIcon(x,cl='icon'){return '<span class="qi" style="--q:'+itemColor(x)+'">'+art(x.unique||x.word||x.id,cl)+'</span>'}
function item(x){return itemIcon(x)+(isGear(x)?itemCard(x):'<span style="color:'+itemColor(x)+'">'+detail(x)+'</span>')}
function bag(){
let x=p.bag[sel],spots=layout(p.bag),town=inTown()
return H('Hành trang • '+p.gold+' vàng')+'<div class="bag">'+join(p.bag,(a,i)=>{let {k,w,h}=spots[i];return B(art(a.unique||a.word||a.id,'')+'<small>'+detail(a)+'</small>',()=>sel=i,(i===sel?'active ':'')+'q-'+toneOf(a),'grid-area:'+ (1+Math.floor(k/10))+'/'+(1+k%10)+'/span '+h+'/span '+w+';--q:'+itemColor(a))})+'</div>'+
(x?'<div class="acts">'+(p.fight?line('Kết thúc trận để thay đồ.'):(!isGear(x)?'':!x.known?B('Nhận diện • '+p.scroll+' cuộn',()=>{if(p.scroll){p.scroll--;x.known=true}}):baseOf(x).t===15?'':B('Trang bị',()=>{equip(sel);sel=-1})+(baseOf(x).slot===0?B('Cầm tay trái',()=>{const n=p.bag.length;equip(sel,false,true);if(p.bag.length!==n||p.bag[sel]!==x)sel=-1}):'')+(p.merc?B('Giao lính',()=>{equip(sel,true);sel=-1}):'')+(x.sockets.includes(null)?H('Khảm vĩnh viễn')+join(p.bag,(y,j)=>!/^([gr])\d+$/.test(y.id)?'':B(title(y),()=>{socket(sel,j);sel=-1})):''))+(town?B('Bán • '+sellPrice(x),()=>{p.gold+=sellPrice(x);p.bag.splice(sel,1);sel=-1})+B('Gửi vào kho chung',()=>{if(stash.length>=capacity())return log('Kho chung đầy.');stash.push(...p.bag.splice(sel,1));sel=-1}):'')+B('Cất vào rương riêng',()=>{p.box.push(...p.bag.splice(sel,1));sel=-1}))+'</div>'+row(item(x)+(x.id==='ban_do'?realmLabel(x):'')):'')+
H('Đang mặc')+gearList(p.eq)+(p.merc?H('Dong Binh')+gearList(p.merc.eq):'')+(town?B('Chế tác',()=>openPanel('Chế tác'))+B('Kho đồ',()=>openPanel('Kho đồ')):'')
}
function gearList(eq){return join(Object.entries(eq),([i,x])=>row(item(x)+(p.fight?'':B('Tháo',()=>{delete eq[i];give(x)}))))}
function craftGuide(){
 return H('Chế tác tại lò')+line('Ba ngọc hoặc ba ấn giống nhau nâng một bậc nếu chưa tối đa. Ba ngọc không nâng được sẽ tạo bùa.')+
  line('Đục lỗ: trang bị đã nhận diện + một ấn. Tối đa 3 lỗ. Muốn khảm, mở Hành trang → chọn trang bị → Khảm. Không thể gỡ.')+
  line('Một ngọc phù phép Phàm phẩm hoặc đổi dòng Trân phẩm, đồ thủ công chưa đục lỗ. Hai ngọc nâng Linh phẩm lên Trân phẩm.')+
  line('Ghép ngọc chế hoặc tinh hồn với một trang bị. Năm vật báu khác nhau mở Dị Quân Sứ Giả tối thượng.')
}
function wordGuide(){
 return H('Bộ ấn • đồ thường đúng số lỗ, khảm theo thứ tự')+join(words,w=>row('<span class="card">'+cardLine(esc(w.name),itemTones.word,'nm')+cardLine(types[w.t]+' • '+w.runes.map(id=>materials[id].name).join(' → '),itemTones.grey,'bs')+cardLine('Cường hoá +'+w.power,cardTones.mod)+wordLines(w)+'</span>'))
}
function craft(){
 const result=mix.length?formula(mix,false,lockedLine):'Chọn nguyên liệu trong túi'
 const items=join(p.bag,(x,i)=>{
  const selected=mix.includes(i)
  const label=isGear(x)?esc(x.known?title(x):baseOf(x).name+' • chưa nhận diện')+'<small>'+toneNames[toneOf(x)]+' · '+x.sockets.length+' lỗ · Rèn +'+x.power+'</small>':esc(detail(x))
  return B(itemIcon(x)+'<span>'+label+'</span>'+(selected?' ×':''),()=>{
   if(selected)mix=mix.filter(j=>j!==i)
   else if(mix.length<5)mix.push(i)
   lockedLine=-1
  },'vatLieu'+(selected?' active':''),'color:'+itemColor(x))
 })
 return H(result)+craftExtras()+(mix.length?B('Ghép ('+mix.length+')',()=>{
  const before=p.bag.length
  formula(mix,true,lockedLine)
  if(p.bag.length<before){mix=[];lockedLine=-1}
  if(p.fight)panel=''
 },'main')+B('Bỏ chọn',()=>{mix=[];lockedLine=-1}):'')+items
}
function traitText(t){return t.name+' • '+stats[t.up]+' +'+t.amount+' / '+stats[t.down]+' −2'}
function character(){
let s=calc()
return H(art(classes[p.c].id,'face')+esc(p.name)+' • '+(p.activeClass||classes[p.c].name)+' • Cấp '+p.lv)+line('Kinh nghiệm '+p.xp+'/'+needed()+' • '+p.ap+' điểm tự do')+join(stats,(n,i)=>row(n+' '+s.a[i]+' (gốc '+p.stats[i]+') '+(p.ap?B('+',()=>{p.ap--;p.stats[i]++}):'')))+line('Công '+s.atk+' • Giáp '+s.def+' • Chính xác '+s.ar+' • Chặn '+s.block+'% • Chí mạng '+Math.floor(s.crit)+'%')+line('Hồi máu '+s.regen+' • Hút máu '+s.life+'% • Hút năng lượng '+s.mana+'% • Tìm đồ '+s.mf+'%')+line(join(elements,(v,i)=>v+' '+s.res[i]+'%　'))+join(Object.entries(s.groups),([id,n])=>row('<span class="qi" style="--q:'+itemTones.set+'">'+art(id)+'</span><span class="card">'+cardLine(esc(setById[id].name)+' • '+n+'/'+setById[id].parts.length,cardTones.setOn,'sh')+setLines(setById[id],setWorn(id))+'</span>'))+H('Đặc tính • '+p.tp+' điểm')+join(p.traits,i=>line(traitText(traits[i])))+join(traits.slice(16),t=>p.traits.includes(traits.indexOf(t))?'':row(art(t.id,'icon')+traitText(t)+line(t.req+' nhiệm vụ hoặc '+(traits.indexOf(t)-12)+' thành tựu'+(t.parent?' • Cần '+traits[t.parent].name:''))+B('Học',()=>train(traits.indexOf(t)))))
}
function skillTabs(){
 const b=p.nt.record.branch,tabs=b?.replace?[]:trees.slice(p.c*3,p.c*3+3).map((t,i)=>[i,t])
 if(b&&!b.fusion)tabs.push([3,secretNames[b.h]])
 return tabs
}
function branchSkills(tab){
 return skills.filter(k=>allowedSkill(k.i)&&(k.secret!=null?3:Math.floor(k.i/9)%3)===tab).sort((a,b)=>a.level-b.level)
}
function skillPanel(){
 const sheet=calc(),tabs=skillTabs()
 if(!tabs.some(([i])=>i===branch))branch=tabs[0][0]
 return H('Kỹ năng • '+p.kp+' điểm')+join(tabs,([i,t])=>B(t,()=>branch=i,i===branch?'active':''))+
  line('Mang vào trận: '+(p.loadout.map(skillName).join(' · ')||'chưa chọn'))+
  join(branchSkills(branch),k=>{
   const i=k.i,n=p.learn[i],pos=p.loadout.indexOf(i)
   let buttons=canLearn(i)?B(n?'Nâng bậc':'Học',()=>learn(i)):''
   const refund=n-Number(!!fusionOf(i))
   if(atBell()&&refund>0)buttons+=B('Hoàn '+refund+' điểm',()=>{if(confirm('Hoàn điểm '+skillName(i)+'?'))refundSkill(i)})
   if(n&&!k.passive){
    if(p.fight){if(pos>=0)buttons+=B('Dùng chiêu',()=>{panel='';turn('skill',i)})}
    else if(pos>=0)buttons+=B('Bỏ khỏi ô chiêu',()=>slotSkill(null,pos))
    else if(p.loadout.length<skillSlots)buttons+=B('Đưa vào ô chiêu',()=>slotSkill(i))
    else buttons+=join(p.loadout,(id,j)=>B('Thay '+skills[id].name,()=>slotSkill(i,j)))
   }
   return row(art(k.id,'icon')+join(skillInfo(k,sheet),([t])=>line(t))+buttons)
  })
}
function journal(npc){
return (npc?'':ntJournal())+join(campaignQuests.filter(q=>npc?q.npc===npc.id:true).sort((a,b)=>(p.quests[a.i]===3)-(p.quests[b.i]===3)),q=>{
let v=p.quests[q.i],here=!p.realm&&p.map===q.a*5&&!p.fight&&p.den===null
return row(art(q.id,'icon')+(q.side?'Phụ':'Vùng '+region(q.a))+' • '+q.name+line(['Chưa nhận','Đang làm','Đã xong','Đã nhận thưởng'][v]+' • '+npcs.find(n=>n.id===q.npc).name+' • '+q.xp*(p.diff+1)+' kinh nghiệm • '+q.gold+' vàng • '+(q.side?'2 điểm chỉ số và ngọc':'1 điểm kỹ năng và đồ'))+(v>=2?line(q.text):'')+(v===3&&choiceNote(q.i)?line(choiceNote(q.i)):'')+(!available(q)?'Cần '+quests[q.pre].name:here&&v===0&&canGo(q.m)?B('Nhận việc',()=>quest(q.i)):here&&v===2?B('Nhận thưởng',()=>quest(q.i)):''))})
}
function service(n){
let a=n.act
switch(n.i%8){
case 0:case 7:return journal(n)
case 1:{
 if(Date.now()>p.until)refresh()
 const potion=potionPrice(),scroll=fights(.3),bomb=fights(1)
 return join(beltNames,(s,i)=>B(s+' • '+potion,()=>pay(potion,()=>p.belt[i]++)))+B('Giám Định Phù • '+scroll,()=>pay(scroll,()=>p.scroll++))+B('Hỏa Lôi • '+bomb,()=>pay(bomb,()=>p.bombs++))+H('Ngọc chế')+join(jewels,x=>{const cost=price(x);return row(item(x)+B('Mua • '+cost,()=>pay(cost,()=>give({id:x.id}))))})+H('Hàng mới mỗi ba phút')+join(p.shop,(x,i)=>row(item(x)+B('Mua • '+price(x),()=>pay(price(x),()=>give(p.shop.splice(i,1)[0])))))+B('Bán từ hành trang',()=>openPanel('Hành trang'))
}
case 2:{let eq=Object.values(p.eq),v=repairPrice(eq)
return B('Sửa toàn bộ • '+v,()=>pay(v,()=>eq.forEach(x=>x.dur=40)))+B('Lò chế tác',()=>openPanel('Chế tác'))+join(eq.filter(x=>x.power<30),x=>{const cost=forgePrice(x);return row(item(x)+B('Rèn +1 công • '+cost,()=>pay(cost,()=>x.power++)))})}
case 3:return B('Hồi phục miễn phí',()=>{rest();log('Y Sư đã hồi sức cho ngươi.')})
case 4:{const cost=fights(5);return B('Mua đồ bí ẩn • '+cost,()=>pay(cost,()=>give(loot(25,95))))}
case 5:return warehouse()
case 6:{const hire=fights(5),revive=fights(3);return !p.merc?B('Thuê lính • '+hire,()=>pay(hire,()=>{p.merc={eq:{},hp:1};rest()})):p.merc.hp?line('Máu lính '+p.merc.hp+'/'+mercMax()+' • Trang bị từ túi.'):B('Mua thuốc cứu lính • '+revive,()=>pay(revive,()=>p.merc.hp=mercMax()))}
}}
function warehouse(){return join([stash,p.box],(list,i)=>H((i?'Rương riêng':'Kho chung')+' • '+list.length+(i?'':'/'+capacity()))+join(list,(x,j)=>row(item(x)+B('Lấy',()=>give(list.splice(j,1)[0])))))+B('Gửi từ hành trang',()=>openPanel('Hành trang'))}
function talk(){
discover(npcs[person].id);let n=npcs[person],a=n.act,done=p.quests[a*6+5]===3
if(dockRelief(n.id,p))return H(dockReliefName)+line(dockReliefStory)+line(townLine(n,dialog,done,false))+H(p.gold+' vàng')+service(n)
return art(n.id,'portrait')+H(n.name+' • '+(n.id==='n0'?'Y Sư':n.id==='n6'?'Minh Chủ':n.job))+(townAllegiances[n.id]?line(townAllegiances[n.id]):'')+line(n.look)+line(townLine(n,dialog,done,p.quests[24+a*4+n.i%4]>=2))+B('Trong trấn ra sao?',()=>dialog=1)+B('Còn điều chi chăng?',()=>dialog=2)+B(n.job,()=>dialog=0)+(dialog?'':H(p.gold+' vàng')+service(n))
}
function atlas(){if(p.realm||p.at==='đường'||p.den!==null)return line('Trở về trạm trước khi dịch chuyển.');return join(bible.acts,(a,i)=>H((i===3?'':'Vùng '+region(i)+' • ')+a[0])+join(maps.slice(i*5,i*5+5),m=>B((p.way.includes(m.i)?'◆ ':canGo(m.i)?'◇ ':'Khóa • ')+m.name+(m.z?' • '+(m.level+p.diff*18):''),()=>{if(!p.fight&&canGo(m.i)){travel(m.i);panel=''}},p.map===m.i?'active':'')))+line('Nộp nhiệm vụ chính để mở vùng kế. Dấu đặc là trạm đã đến.')+(!p.fight?H('Hầm')+join(dungeons,d=>B(d.name+(p.keys.includes(d.i)?'':' • Cần '+quests[d.key].name),()=>{if(p.keys.includes(d.i)){enterDen(d);panel='';log('Ta đẩy cửa đá sang bên. Có bóng đen chờ trong '+d.name+'.')}})):'')}
function panelView(){return ({'Đồng hành':ntPanel,'Liệp Vương':runsView,'Khai Giới Đài':mapDesk,'Thư Viện Báu Vật':treasury,'Hành trang':bag,'Nhân vật':character,'Kỹ năng':skillPanel,'Chế tác':craft,'Nhiệm vụ':journal,'Bản đồ':atlas,'Đối thoại':talk,'Kho đồ':warehouse,'Hành trình':options,'Nhật ký':()=>logs(60),'Thí Luyện Tháp':()=>H('Tầng '+p.floor+' / 100 • Kỷ lục '+p.best)+line('Mã bản đồ '+p.seed+' • Mỗi mười tầng có một thủ lĩnh.')+(p.floor<100?B('Vào tầng '+(p.floor+1),()=>{panel='';tower()}):'Đã chinh phục')+B('Chơi lại từ tầng 1',()=>{if(confirm('Quay về tầng 1 với bản đồ mới?')){p.floor=0;p.seed=roll(99999)}})})[panel]()}

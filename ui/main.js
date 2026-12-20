const $=s=>document.querySelector(s),esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;'),actions=[]
let creating=false,chosen=0,origin=0,pair=[4,5],hero='Lữ khách',hard=false,muted=true,ac,skyId
function sky(id){if(skyId!==id){skyId=id;$('#sky').innerHTML=art(id,'view')}}
function B(label,fn,cl='',style=''){return '<button class="'+cl+'" style="'+style+'" data-n="'+(actions.push(fn)-1)+'">'+label+'</button>'}
function tone(freq,len,vol=.045,type='sine'){
if(muted||!ac)return
vol*=cfg[type==='sine'&&len>=4?'music':'effects']/100;if(!vol)return
let osc=ac.createOscillator(),g=ac.createGain();osc.type=type;osc.frequency.value=freq;osc.frequency.exponentialRampToValueAtTime(freq*.74,ac.currentTime+len);g.gain.value=vol;g.gain.exponentialRampToValueAtTime(.0001,ac.currentTime+len);osc.connect(g);g.connect(ac.destination);osc.start();osc.stop(ac.currentTime+len)}
sound=k=>tone(({level:1150,loot:780,hit:165,hurt:90})[k],k==='level'?1:.23,.055,k==='hurt'?'sawtooth':'triangle')
function ambient(){if(!muted){let f=[110,147,98,123][maps[p?.map||0].act];tone(f,5,.03);tone(f*pick([1.5,2,2.5]),4,.022)}}
setInterval(ambient,3700)
float=(n,c)=>{let b=document.createElement('b');b.textContent='−'+n;$('#spark').append(b);setTimeout(()=>b.remove(),990);if(c&&cfg.shake)document.body.animate([{transform:'translateX(6px)'},{transform:'translateX(-7px)'},{transform:'none'}],160)}
function loadGame(i,v){navigate('');resume(i,v);creating=false;panel='';branch=0;showDialogue=false;mix=[];sel=-1}
function home(){loadGame(-1,null)}
function exportGame(){exportSlot(slot)}
function exportSlot(index){const {slots,stash}=vault(),player=slots[index];if(player)migrate(player);if(!player)return alert('Ô chưa có bản lưu.')
let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({version:1,p:player,stash})],{type:'application/json'}));a.download='VongTrieu-'+(index+1)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function importGame(i){
let f=document.createElement('input');f.type='file';f.accept='.json';f.onchange=async()=>{
let old=[p,stash,slot,checkpoint,revision]
try{let d=decodeSave(await f.files[0].text())
if(confirm('Nhập bản lưu vào ô '+(i+1)+' và thay kho chung?')){if(d.p.dead)throw Error()
migrate(d.p);p=d.p;calc()
d.p.savedAt=Date.now()
if(!commit(i,d.p,d.stash,vault().rev))throw Error()
loadGame(i,read(i));render()}}
catch{[p,stash,slot,checkpoint,revision]=old;alert('Bản lưu không hợp lệ.');render()}};f.click()}
function options(){return H('Ô '+(slot+1)+' • '+modes[p.diff]+' • Vòng '+(p.cycle+1))+B('Xuất bản lưu',exportGame)+B('Nhập bản lưu',()=>importGame(slot))+B('Chọn nhân vật',()=>navigate('Tải Bản Lưu'))+(inTown()?H('Khởi hành lại')+join(modes.slice(0,p.unlock+1),(m,i)=>B(m,()=>reset(i,false)))+(p.plus?B('Chuyển vùng mới +',()=>reset(0,true)):''):'')+B('Phím và hướng dẫn',()=>navigate('Hướng Dẫn'))+line(bible.origin)+line(bible.enemy)}
function reset(i,plus){if(confirm('Giữ nhân vật và trang bị, đặt lại nhiệm vụ và đường đi?')){restart(i,plus);panel=''}}
function creation(){
let c=classes[chosen]
return '<section class="create">'+B('Quay về',home)+H('Chọn kiểu thức tỉnh')+join(classes,(v,i)=>B(v.name,()=>chosen=i,i===chosen?'active':''))+art(c.id,'hero')+line(join(stats,(s,i)=>s+' '+c.base[i]+'　')+' • Ưa dùng '+c.fav.map(i=>types[i]).join(', '))+line(trees.slice(chosen*3,chosen*3+3).join('　•　'))+'<input maxlength="24" id="hero" aria-label="Tên" value="'+esc(hero)+'"><label><input type="checkbox" id="hard" '+(hard?'checked':'')+'> Sinh tử • chết vĩnh viễn</label>'+H('Một xuất thân')+join(traits.slice(0,4),(t,i)=>B(traitText(t),()=>origin=i,i===origin?'active':''))+H('Hai đặc tính • '+pair.length+'/2')+join(traits.slice(4,16),(t,j)=>{let i=j+4;return B(traitText(t),()=>{if(pair.includes(i))pair=pair.filter(n=>n!==i);else{if(pair.length===2)pair.shift();pair.push(i)}},pair.includes(i)?'active':'')})+'<br>'+B('Bắt đầu',()=>{if(pair.length===2){resume(slot,null);create(chosen,hero.trim().replace(/[<>]/g,'')||'Lữ khách',[origin,...pair],hard);let queue=p.queue;p.queue=[];if(!save()){p=null;alert('Không ghi được ô lưu');return}p.queue=queue;creating=false;branch=0}},'main')+'</section>'
}
const shortcuts={i:'Hành trang',c:'Nhân vật',s:'Kỹ năng',q:'Nhiệm vụ',m:'Bản đồ'}
function logs(n){return join(p.log.slice(0,n),([s,c])=>'<p style="color:'+c+'">'+esc(s)+'</p>')}
function effects(fx){return join(Object.entries(fx),([n,v])=>' • '+({wound:'Chặn hồi máu',lock:'Khóa',resolve:'Kháng khóa',weaken:'Suy yếu',decoy:'Mồi nhử'}[n]||n)+' '+v)}
function combat(){
let f=p.fight
let s=calc()
return ntBattle(f)+'<div class="battle">'+join(f.es,(x,i)=>{let m=foes[x.id];return x.hp<=0?'':B(art(x.id,'enemy')+'<br>'+(x.grade||'')+' '+x.aff+' '+m.name+'<meter min="0" max="'+x.max+'" value="'+x.hp+'"></meter>'+statusRow(i,f)+'<br>'+x.hp+'/'+x.max+' • '+ai[m.boss?(m.brain+x.phase-1)%5:m.brain]+line(intent(x,f)+effects(x.fx)+(x.energy!=null?' • Năng lượng '+x.energy:'')+(x.protectedCast?' • Không thể ngắt chiêu':''))+(m.boss?'Giai đoạn '+x.phase:'')+(x.warn?'<strong>Địch sắp ra đòn mạnh!</strong>':''),()=>f.target=i,(i===f.target?'target':'')+'" data-unit="'+x.uid)})+'</div>'+partyView(f,s)+comboBar(f,s)+line('Địch cấp '+f.L+' • Kháng giảm '+resistanceTax()+' • Lượt '+(f.turn+1)+effects(f.fx)) +B('Đòn thường',()=>turn(),'main')+join(elements,(el,i)=>B('Ấn '+el+' • '+sealCost(s),()=>turn('seal',i)))+line('Dùng ấn tốn năng lượng, nhưng đánh trúng điểm yếu sẽ phá khiên và ngăn địch hồi máu. Thuốc ở ô 4 tăng kháng '+BT.flask+' • Còn '+(f.flask||0)+' lượt')+B('Phòng thủ',()=>turn('guard'))+B('Kỹ năng và hào quang',()=>openPanel('Kỹ năng'))+B('Bom • '+p.bombs,()=>turn('bomb'))+B('Bỏ chạy',()=>turn('run'))
}
function locationView(m){
if(p.realm)return realmView()
if(p.den!==null){let d=dungeons[p.den];return H(d.name+' • Phòng '+(p.room+1))+[()=>B('Đánh lính canh',()=>room()),()=>line('Sàn sụp để lộ hố chông!')+B('Bám dây • mất 15 thể lực',()=>room(0))+B('Băng qua • mất máu',()=>room(1)),()=>line(d.riddle)+join(['Gỗ','Nước','Lửa'],(s,i)=>B(s,()=>room(i))),()=>B('Mở rương cổ',()=>room()),()=>B('Đối mặt '+foes[d.boss].name,()=>room())][p.room]()+B('Đi bộ về trạm',walk)}
if(!m.z)return '<div class="town">'+join(npcs.slice(m.act*8,m.act*8+8),n=>B((dockRelief(n.id,p)?dockReliefName:art(n.id,'villager')+'<br>'+n.name)+'<br><em>'+n.job+'</em>',()=>{person=n.i;dialog=0;panel='Đối thoại'}))+'</div>'+B('Thí Luyện Tháp',()=>openPanel('Thí Luyện Tháp'))+B('Mở bản đồ',()=>openPanel('Bản đồ'),'main')+(p.portal!==null?B('Qua cổng trở lại',portal):'')
return B(m.point,()=>explore(false))+B('Săn quái',()=>field(false),'main')+(chestOpened()?'':B('Mở rương',()=>explore(true)))+(m.boss?(foes[m.boss].role==='truyện'?(p.clear.includes(p.map)?line('Đã hạ trùm'):p.quests[m.act*6+5]!==1?line('Nhận nhiệm vụ trùm tại trấn'):B((p.at==='trước'?'Thách đấu ':'Tới Điểm lưu trước ')+foes[m.boss].name,()=>field(true))):B('Thách đấu '+foes[m.boss].name,()=>field(true))):'')+B(p.at==='đường'?'Đi bộ về trạm rồi về trấn':'Về trấn qua trạm',portal)
}
function hud(s){
let orb=(n,v,max)=>'<div class="orb '+n+'"><div style="height:'+clamp(v/max*100,0,100)+'%"></div><b>'+v+'/'+max+'</b></div>'
return '<footer>'+orb('red',p.hp,s.hp)+'<div class="bar">'+art('khung_thanh','frame')+join(Object.entries(shortcuts),([k,v])=>B(v+' <em>'+cfg.keys[Object.keys(shortcuts).indexOf(k)].toUpperCase()+'</em>',()=>openPanel(v)))+B('Nhật ký',()=>openPanel('Nhật ký'))+'<br>'+(p.hot!=null?B(art(skills[p.hot].id)+skills[p.hot].name+(p.fight?.cd[p.hot]?' ('+p.fight.cd[p.hot]+')':''),()=>p.fight?turn('skill',p.hot):openPanel('Kỹ năng'),'quick'):'')+join(p.belt,(v,i)=>B('<i></i>'+cfg.keys[i+5].toUpperCase()+' ×'+v,()=>turn('pot',i),'vial v'+i))+'<div class="stamina">Thể lực '+p.sp+'/'+s.sp+' • Máu · Năng lượng · Toàn hồi · Giải độc</div></div>'+orb('blue',p.mp,s.mp)+'</footer>'
}
function game(){
let m=maps[p.map],s=calc(),f=p.fight,scene=p.scene,q=quests.find(q=>!q.side&&p.quests[q.i]!==3)
for(let k of ['hp','mp','sp'])p[k]=Math.min(p[k],s[k])
sky(p.realm?maps[currentRealm().map].id:scene>=10?'canh_lon_ket':scene!==null?'v'+scene:f?.kind==='tháp'?'f'+(p.floor+1):p.den!==null?dungeons[p.den].id:m.id)
if(loss)return '<section class="story">'+H(loss)+B('Tiếp tục',()=>{loss='';panel=''})+'</section>'
if(p.finale){sky('canh_lon_ket');return '<section class="story">'+H('Khai Môn Đài • Hết Mùa 1')+line(bible.ending)+B('Tiếp tục',()=>{delete p.finale;p.scene=null})+'</section>'}
if(p.dead)return '<section class="intro">'+H('Ngươi đã chết. Chế độ Sinh tử: ô lưu đã bị xóa.')+B('Trở về',home)+'</section>'
if(scene!==null)return '<section class="story">'+B('Tạm dừng',()=>navigate('Tạm dừng'))+H(scene===6?'Nghịch Tế Phá Môn':scenes[scene].name)+line(scene===6?bible.origin+' '+bible.enemy:scene>=7?bible.acts[m.act][2]:scene===3?'Ta thấy một đường nứt chạy qua đế giày. Dưới đáy vực, đầu chông loáng lạnh.':esc(p.log[0][0]))+(scene===6?line(bible.acts[0][1]):scene===11?line(bible.ending):'')+(scene>=10?join(p.choices,(v,i)=>v==null?'':line(choices[i][v+2]))+line(p.diff===2?'Đã mở Chuyển vùng mới +':'Đã mở '+modes[p.diff+1]+' trong Chuyển vùng.'):'')+B('Tiếp tục',()=>p.scene=null,'main')+'</section>'
return '<header>'+B('Tạm dừng',()=>navigate('Tạm dừng'))+B('Chuyển vùng',()=>openPanel('Hành trình'))+' '+esc(p.name)+' • '+p.lv+'　'+p.gold+' vàng '+B(muted?'Bật âm':'Tắt âm',toggleSound)+'</header><section class="play"><div class="brand">VÙNG '+region(m.act)+'　◆　'+modes[p.diff]+'</div><h2>'+(f?.kind==='tháp'?'Thí Luyện Tháp '+(p.floor+1):m.name)+'</h2>'+(q?B(['Nhận việc','Đang làm','Trả việc'][p.quests[q.i]]+' • '+q.name,()=>openPanel('Nhiệm vụ'),'objective'):'')+(p.merc?line('Lính • '+p.merc.hp+'/'+mercMax()):'')+bellHud()+'<div class="stage">'+(f?combat():ntControls()+bellControls()+locationView(m))+'</div><div class="log">'+logs(4)+'</div></section>'+hud(s)+(panel?'<aside>'+art('khung_bang','frame')+'<div class="close">'+B('Đóng ×',()=>panel='')+' '+panel+'</div>'+panelView()+'</aside>':'')
}
function render(){
if(p&&(p.dead||p.scene!==null||p.fight&&!['Hành trang','Kỹ năng','Nhân vật','Bản đồ','Nhật ký','Hành trình','Nhiệm vụ'].includes(panel)))panel=''
clearTimeout(readerTimer);clearInterval(typingTimer);actions.length=0
let top=$('aside')?.scrollTop||0,last=$('.close')?.textContent
$('#app').innerHTML=route()
if($('.sheet'))safelyRead(()=>animatePage(currentPage()))
if($('aside')&&last===$('.close').textContent)$('aside').scrollTop=top

}
document.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;audioOn();let fn=actions[b.dataset.n];fn();render()})
document.addEventListener('input',e=>{if(e.target.id==='hero')hero=e.target.value;if(e.target.id==='hard')hard=e.target.checked})

// Khung chung cho các vùng: nơi chốn, nội dung, lựa chọn và thanh dưới.
// Lời kể trong trận nằm ở thu-loi.js.
let thuNoi='ben',thuLoi='',thuKe=[],thuTin=[],thuMuc=null,thuNhac='',thuHoi=false,thuDv='',thuSau=null,thuLuot={},thuRu=false
let thuTab={},thuSel=null,thuKham=false,thuXem=false,thuNga=null,thuTao=0,thuTrChon=0,thuKhoaChon='',thuTranTr=0
const thuTrang={},thuKy={},thuSoTr={},thuLan={}
const thuGoc={turn,log,dialogueView,choiceView,loadGame}
loadGame=function(i,v){
 thuVe('ben');thuTab={};thuTin=[];thuKe=[];thuNga=null;thuAction='';thuTrumThangTa.clear();thuTrumSaveId=''
 thuGoc.loadGame(i,v)
}
const P=s=>'<p>'+s+'</p>'
const hoa=s=>s[0].toUpperCase()+s.slice(1)

// ───────── Phạm vi ─────────
function thuTrong(){return !!p}
// Giờ trong ngày: tính từ thời gian đã chơi và số trận, không thêm trường nào vào bản lưu.
function thuGio(){return Math.floor(p.seconds/180+p.battles*.5)%4}
// Nấc Huyết Tế: cứ 10 điểm một nấc (cùng mốc engine dùng để tăng sức quái).
function thuNac(){return Math.floor(blood()/NT.step)}
// Chặng việc của Ôn Lam trong phạm vi bản thử (q0, q1).
function thuChang(){const a=p.quests[0],b=p.quests[1];return a===0?0:a===1?1:a===2?2:b===0?3:b===1?4:b===2?5:6}

// ───────── Nhật ký: chặn chữ lore cũ; gom tin mới của lần bấm gần nhất ─────────
const thuCam=/biển treo|khắc tên|người chơi|ruột chuông|ống\s+đồng|a\s+lý|ôn\s+(?:trầm|miên)|sáp\s+đen|hai\s+suất|lưu\s+âm|giọng\s+(?:anh\s+túc|người\s+chết)/i
function thuLoreCu(s){return thuCam.test(s)||s===bible.origin||s===bible.enemy||bible.acts.some(a=>s===a[1]||s===a[2])}
log=function(s,color='#ffe1ad'){
 if(thuLoreCu(String(s)))return
 thuGoc.log(s,color);thuTin.push([String(s),color])
}
document.addEventListener('click',e=>{if(e.target.closest('button'))thuTin=[]},true)
// Đổi vài dòng máy móc thành câu kể; bỏ đuôi "• tên người".
function thuSach(s){
 if(s.startsWith('Hoàn tất • ')){const q=quests.find(q=>s.includes(q.name));return q?'Việc '+npcs.find(n=>n.id===q.npc).name+' nhờ đã xong.':'Việc nhận làm đã xong.'}
 if(s==='Thiếu vàng.')return 'Ta dốc túi ra đếm, không đủ vàng.'
 if(s==='Y Sư đã hồi sức cho ngươi.')return 'Thầy thuốc đã rửa sạch vết thương cho ta.'
 if(s==='Ngươi vốc nước rửa mặt rồi ngồi nghỉ dưới bóng cây.')return 'Ta vốc nước rửa mặt rồi ngồi nghỉ dưới bóng cây.'
 if(s==='Nước suối ngấm qua lớp băng. Gỡ vải ra đã thấy liền da.')return 'Ta tháo lớp băng đã ướt đẫm, thấy vết thương liền miệng.'
 if(s==='Một người chạy lũ níu tay áo Thức tỉnh giả, dúi túi bạc vào tay rồi trỏ về con đường tắc nghẽn.')return 'Một người chạy lũ níu tay áo ta, dúi túi bạc vào tay rồi trỏ về con đường tắc nghẽn.'
 if(s==='Đã thoát khỏi trận.')return 'Đã thoát khỏi trận.'
 if(s==='Hành trang đầy, gửi về rương riêng.')return 'Hành trang đầy, món ấy được gửi về rương riêng.'
 const q=quests.find(q=>q.name===s);if(q)return 'Nhận việc: '+q.name
 return s
}
function thuTinMoi(daHien){
 const items=thuTin.filter(([s])=>!(p.map===1&&s.startsWith('Hoàn tất'))&&/^(Nhận |Lên cấp|Thiếu vàng|Hoàn tất|Kinh nghiệm chiêu |Thắng trận, ta )/.test(s)).map(([s,c])=>({t:thuSach(s),cl:'tin',mau:c})).filter(o=>o.t!==daHien)
 const sent=thuTin.filter(([s])=>s.startsWith('Hành trang đầy')).length
 if(sent)items.push({t:'Hành trang đầy, '+sent+' món được gửi về rương riêng.',cl:'tin'})
 return items
}

// ═════════ KHUNG 4 VÙNG ═════════
// Mọi màn của bản thử đều đi qua hàm này: thanh trên • vùng chính • vùng lựa chọn (≤6 nút) • thanh dưới.
function thuKhung(o){
 const canh=!o.cl&&!o.khoaDay
 const cf=o.cl==='doc'&&p&&p.reading?thuCanhFx(currentPage().id):['','']
 const scene=(canh||o.cl==='doc')&&!o.chinh.includes('phanTrang')?art(skyId,'phongCanh '+cf[0])+cf[1]:''
 const top=p&&!o.tran&&!o.khoaDay?'<span>Cấp '+p.lv+'</span><span>'+p.gold+' vàng</span>':''
 const pause=canh?B(thuIcon('pause'),goBack,'tamDung').replace('<button','<button aria-label="Tạm dừng"'):''
 return '<div class="thuKhung '+(canh?'canh':o.cl||'')+'"><div class="thuTop"><b>'+o.noi+'</b>'+top+pause+'</div>'+
 '<div class="thuChinh">'+scene+o.chinh+'</div>'+thuVungChon(o.chon||[],o.khoa||o.noi,o.them)+(o.khoaDay?'':thuDay(canh||o.binh))+'</div>'
}
// Vùng lựa chọn: tối đa 6 nút. Nhiều hơn thì 5 nút + một ô lật trang (‹ 1/2 ›), hoặc nút "Thêm" ở trận đánh.
function thuVungChon(ds,khoa,them){
 ds=ds.filter(Boolean)
 if(thuKhoaChon!==khoa){thuKhoaChon=khoa;thuTrChon=0}
 let html
 if(ds.length<=6)html=ds.join('')
 else{
  const n=Math.ceil(ds.length/5);thuTrChon=clamp(thuTrChon,0,n-1)
  html=ds.slice(thuTrChon*5,thuTrChon*5+5).join('')+(them?B(thuTrChon===n-1?'‹ Trang đầu':'Thêm ›',()=>thuTrChon=(thuTrChon+1)%n,'lui'):
   '<span class="lat">'+B('‹',()=>thuTrChon=(thuTrChon+n-1)%n)+'<i>'+(thuTrChon+1)+'/'+n+'</i>'+B('›',()=>thuTrChon=(thuTrChon+1)%n)+'</span>')
 }
 return '<div class="thuChon">'+html+'</div>'
}
const thuTabs=['Hành trang','Nhân vật','Kỹ năng','Nhiệm vụ','Bản đồ','Nhật ký','Thế lực']
function thuMoBang(v){panel=panel===v?'':v;thuDv='';thuSel=null;thuKham=false;thuXem=false}
function thuUong(i){if(p.fight)turn('pot',i);else potion(i)}
const thuNet={
 'Hành trang':'M5 7h14l2 14H3L5 7Zm4 0V5a3 3 0 0 1 6 0v2M8 12h8v5H8z',
 'Nhân vật':'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21a8 8 0 0 1 16 0Z',
 'Kỹ năng':'M14 2 4 14h7l-1 8 10-13h-7z',
 'Nhiệm vụ':'M8 5H5v16h14V5h-3M9 3h6v4H9zM8 13l3 3 5-6',
 'Bản đồ':'M3 5l6-3 6 3 6-3v17l-6 3-6-3-6 3ZM9 2v17m6-14v17',
 'Nhật ký':'M12 6Q8 3 2 4v15q6-1 10 2 4-3 10-2V4q-6-1-10 2v15',
 'Thế lực':'M4 21V4h15l-3 5 3 5H4',
 pause:'M8 5v14m8-14v14'
}
function thuIcon(k){
 return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+thuNet[k]+'"/></svg>'
}
function thuBinh(){
 return '<div class="binh">'+join(['Hồi Huyết','Hồi Khí','Toàn Hồi','Giải Độc'],(t,i)=>B('<i></i>'+t+' ×'+p.belt[i],()=>thuUong(i),'b'+i))+'</div>'
}
function thuDay(canh){
 const s=canh?calc():null
 const vitals=canh?'<div class="sinhLuc">'+join([['Máu','hp'],['Năng lượng','mp'],['Thể lực','sp']],([name,k])=>
  '<span>'+name+' <b>'+p[k]+'/'+s[k]+'</b><i style="width:'+clamp(100*p[k]/s[k],0,100)+'%"></i></span>')+'</div>':''
 return '<div class="thuDay">'+vitals+'<div class="hang2" style="grid-template-columns:repeat(7,1fr)">'+join(thuTabs,v=>{
  const point=v==='Nhân vật'&&(p.ap||p.tp)||v==='Kỹ năng'&&p.kp
  return B(thuIcon(v)+v+(point?'<strong class="point">!</strong>':''),()=>thuMoBang(v),panel===v?'active':'','font-size:clamp(9px,2.5vw,11.5px)')
 })+'</div></div>'
}
// ───────── Lật trang thay cho cuộn ─────────
// Hộp [data-lat] chứa các mục [data-o]. Sau mỗi lần vẽ, thuXep() đo thật: mục nào không vừa thì sang trang sau.
function thuLat(key){return '<span class="latNut an" data-nut="'+key+'">'+B('‹',()=>thuLatToi(key,-1))+'<i>1/1</i>'+B('›',()=>thuLatToi(key,1))+'</span>'}
function thuLatToi(key,d){const n=thuSoTr[key]||1;thuTrang[key]=((thuTrang[key]||0)+d+n)%n}
const thuCau=s=>s.match(/.+?(?:[.!?…]+[”"]?(?=\s|$)|$)/gs)||[s]
// Đoạn kể: mỗi câu là một mục, để trang nào cũng ngắt ở cuối câu. parts: chuỗi hoặc {t, cl, mau}.
function thuVan(key,parts,cl=''){
 let html='',dau=true
 for(const x of parts.filter(Boolean)){
  const o=typeof x==='string'?{t:x}:x
  if(o.cl==='noi'||o.cl==='tin'||o.cl==='them1')html+='<p data-o class="'+o.cl+'"'+(o.mau?' style="color:'+o.mau+'"':'')+'>'+(o.cl==='noi'?'“'+o.t+'”':o.t)+'</p>'
  else html+=thuCau(o.t).map((c,i)=>'<span data-o class="cau'+(i||dau?'':' moi')+(o.cl?' '+o.cl:'')+'">'+c.trim()+' </span>').join('')
  dau=false
 }
 return '<div class="van '+cl+'" data-lat="'+key+'">'+html+'</div>'+thuLat(key)
}
function thuXep(){
 for(const box of document.querySelectorAll('[data-lat]')){
  const key=box.dataset.lat,its=[...box.querySelectorAll('[data-o]')],sig=its.length+'|'+box.textContent.length+'|'+box.textContent.slice(0,24)
  if(thuKy[key]!==sig){thuKy[key]=sig;thuTrang[key]=0}
  const nut=document.querySelector('[data-nut="'+key+'"]')
  // Đo hai lượt: nút ‹ › hiện ra có thể lấy bớt chỗ của chính ô đang chia, nên khi nó vừa hiện thì chia lại.
  let pages
  for(let luot=0;luot<2;luot++){
   for(const e of its)e.hidden=true
   pages=[[]]
   for(const e of its){
    e.hidden=false
    if(box.scrollHeight>box.clientHeight&&pages.at(-1).length){for(const x of pages.at(-1))x.hidden=true;pages.push([])}
    pages.at(-1).push(e)
   }
   if(!nut||pages.length<2||!nut.classList.contains('an'))break
   nut.classList.remove('an')
  }
  const n=thuSoTr[key]=pages.length,k=thuTrang[key]=clamp(thuTrang[key]||0,0,n-1)
  for(const e of its)e.hidden=true
  for(const e of pages[k])e.hidden=false
  if(nut){nut.classList.toggle('an',n<2);nut.querySelector('i').textContent=(k+1)+'/'+n}
 }
}
function thuSauVe(){
 for(const box of document.querySelectorAll('.phanTrang')){
  for(const e of box.children)e.dataset.o=''
 }
 const mot=!!document.querySelector('.thuKhung')
 document.documentElement.classList.toggle('thuMot',mot)
 if(mot){window.scrollTo(0,0);thuXep()}
}
if(typeof document!=='undefined'){
 const ve=render
 render=function(){ve();thuSauVe()}
 addEventListener('resize',()=>thuSauVe())
 addEventListener('load',()=>thuSauVe())
 // Phông chữ về muộn làm chữ cao thêm: chia trang lại khi phông tải xong.
 document.fonts?.ready.then(()=>thuSauVe());document.fonts?.addEventListener?.('loadingdone',()=>thuSauVe())
 // Chạm vào đoạn chữ để đọc tiếp trang sau.
 document.addEventListener('click',e=>{
  if(e.target.closest('button'))return
  const box=e.target.closest('.van[data-lat]');if(!box)return
  const key=box.dataset.lat;if((thuSoTr[key]||1)<2)return
  thuLatToi(key,1);thuXep()
 })
}
// Ô lưới: một nút vuông có viền theo màu phẩm.
function thuONut(html,fn,on,q,cl=''){return B(html,fn,'o '+cl+(on?' active':''),q?'--q:'+q:'').replace('<button','<button data-o')}
function thuChiTiet(html){return '<div class="oChiTiet"><div class="chiTiet" data-lat="ct">'+html+'</div>'+thuLat('ct')+'</div>'}
const thuDong=(t,cl='',mau='')=>'<span data-o class="'+cl+'"'+(mau?' style="color:'+mau+'"':'')+'>'+t+'</span>'
function thuTabCon(k,ds,phai=''){
 thuTab[k]??=ds[0][0]
 if(!ds.some(d=>d[0]===thuTab[k]))thuTab[k]=ds[0][0]
 return '<div class="tabCon">'+join(ds,([id,t])=>B(t,()=>{thuTab[k]=id;thuSel=null;thuKham=false},thuTab[k]===id?'active':''))+'<em>'+phai+'</em></div>'
}

function thuTrangDai(key,html){
 return '<div class="phanTrang" data-lat="'+key+'">'+html+'</div>'+thuLat(key)
}
screenView=function(){
 return '<section class="thuKhung menuTrang"><div class="thuTop">'+B('Quay lại',goBack)+'<b>'+screen+'</b></div><div class="thuChinh">'+(notice?line(esc(notice)):'')+thuTrangDai('menu',screenContent())+'</div></section>'
}

// ───────── H. Tạo nhân vật ─────────
// Mỗi kiểu thức tỉnh một đoạn riêng, bám mục 3 của LORE_MUA1_v2 (cách cơ thể dẫn ngoại lực).
const thuLop=[
 'Ngoại lực làm ta khỏe hơn. Hôm qua ta phải dùng cả hai tay mới nhấc nổi cây rìu, giờ mỗi tay ta cầm được một cây.',
 'Ta dùng ngoại lực để tạo lửa, băng và sét. Ta chĩa trượng về phía địch rồi phóng phép từ xa.',
 'Ta có thể gọi xác chết đứng dậy đánh giúp mình. Dân trấn dạt sang hai bên khi ta đi qua, dù ta chưa hại ai.',
 'Ta dùng ngoại lực phủ một lớp sáng lên da, dao chém vào chỉ để lại vệt trắng. Ta đứng trước đỡ đòn, còn ai bị thương thì ta đặt tay lên chữa cho họ.',
 'Ta dồn ngoại lực vào đầu mũi tên, nín thở rồi buông dây. Thấy địch từ xa là ta bắn ngay, không để nó đến gần.'
]
creation=function(){
 const c=classes[chosen]
 const o=(t,i,on,fn)=>thuONut('<b>'+t.name+'</b><small>'+stats[t.up]+' +'+t.amount+' · '+stats[t.down]+' −2</small>',fn,on,'','chu')
 const tabs='<div class="tabCon">'+join(['Lớp nhân vật','Xuất thân','Đặc tính '+pair.length+'/2'],(t,i)=>B(t,()=>thuTao=i,thuTao===i?'active':''))+'</div>'
 let chinh
 if(thuTao===0)chinh='<div class="lop">'+join(classes,(v,i)=>B(v.name,()=>chosen=i,i===chosen?'active':''))+'</div>'+
  '<div class="hinh">'+art(c.id,'lung')+'</div>'+
  thuVan('tao',[thuLop[chosen],{t:'Chống đòn · '+classResponses[chosen].name+': '+classResponses[chosen].hint+'.',cl:'bao'}])+
  '<p class="chiSo">'+stats.map((s,i)=>s+' '+c.base[i]).join(' · ')+' · quen dùng '+c.fav.map(i=>types[i].toLowerCase()).join(', ')+'<br>Ba nhánh: '+trees.slice(chosen*3,chosen*3+3).join(', ')+'</p>'+
  '<label class="ten">Tên nhân vật <input maxlength="24" id="hero" aria-label="Tên" value="'+esc(hero)+'"></label>'
 else if(thuTao===1)chinh='<p class="nhan">Trước đêm bến thất thủ, ta làm nghề gì?</p><div class="luoiChu" data-lat="xt">'+join(traits.slice(0,4),(t,i)=>o(t,i,i===origin,()=>origin=i))+'</div>'+thuLat('xt')+thuVan('xuat-than',[backgrounds[origin].life])
 else chinh='<p class="nhan">Hai nết sẵn có trong người. Đang chọn '+pair.length+'/2.</p><div class="luoiChu" data-lat="dt">'+join(traits.slice(4,16),(t,j)=>{const i=j+4;return o(t,i,pair.includes(i),()=>{if(pair.includes(i))pair=pair.filter(n=>n!==i);else{if(pair.length===2)pair.shift();pair.push(i)}})})+'</div>'+thuLat('dt')
 const di=()=>{if(pair.length===2){thuTab={};thuKe=[];thuAction='';resume(slot,null);create(chosen,hero.trim().replace(/[<>]/g,'')||'Lữ khách',[origin,...pair],hard);p.log=p.log.filter(([s])=>!thuLoreCu(s));let queue=p.queue;p.queue=[];if(!save()){p=null;alert('Không ghi được ô lưu');return}p.queue=queue;creating=false;branch=0;panel='';thuVe('ben')}}
 sky('m0')
 return thuKhung({cl:'tao',noi:'Chọn lớp nhân vật',chinh:'<div class="bang">'+tabs+chinh+'</div>',khoaDay:true,khoa:'tao',chon:[
  pair.length===2?B('Bắt đầu',di,'main'):B('Cần chọn đủ hai đặc tính',()=>thuTao=2),
  B(hard?'Sinh tử: đang bật':'Sinh tử: đang tắt',()=>hard=!hard,hard?'active':''),
  B('‹ Quay về',home,'lui')]})
}

// ───────── A–C. Trấn Vô Ảnh Tân ─────────
function thuVe(noi){thuNoi=noi;thuLoi='';thuNhac='';thuHoi=false;thuDv='';thuRu=false;thuSau=null;thuSel=null;window.scrollTo(0,0)}
// Câu mở theo giờ, đứng ở bến.
const benGio=[
 'Bến Vô Ảnh Tân sáng nay còn ướt sương, ván cầu trơn dưới đế giày ta, mùi cá khô lẫn với khói bếp.',
 'Giữa trưa, nắng dội thẳng xuống bến Vô Ảnh Tân, mùi bùn sông bốc lên hăng hắc, ván cầu nóng rẫy.',
 'Chiều xuống, nước sông ở bến Vô Ảnh Tân ngả màu gỉ sắt, mấy con đò về muộn chen nhau buộc dây vào cọc.',
 'Trời tối hẳn. Bến Vô Ảnh Tân chỉ còn mấy ngọn đèn lồng treo dọc cầu ván, gió sông tạt mùi dầu cháy vào mặt ta.'
]
// Dân chạy nạn: dày dần theo nấc Huyết Tế (0, 1–2, từ 3).
const benDan=[
 'Dân chạy nạn ngồi kín hai bên cầu, ai cũng ôm khư khư tay nải.',
 'Lại thêm mấy đò người chạy nạn vừa cập bến, trẻ con khóc ri rỉ dưới gầm cầu ván.',
 'Người chạy nạn nằm tràn ra tận chân tường thành, đội canh phải chăng dây để chừa lối đi.'
]
// Ôn Lam nhìn từ xa, theo chặng việc.
const benOnLam=[
 'Ôn Lam đứng bên chồng thùng gỗ, một tay đè tấm bản đồ cho gió khỏi lật, tay kia vẫy ta lại.',
 'Ôn Lam ngồi trên thùng gỗ, mắt cứ liếc về phía con đò đang chờ ngoài cầu.',
 'Ôn Lam thấy ta từ xa, bỏ dở bó tên đang chuốt, đứng bật dậy.',
 'Ôn Lam đã trải tấm bản đồ ra mặt thùng, lấy sỏi chặn bốn góc, ngón tay gõ gõ chờ ta.',
 'Ôn Lam ngồi chuốt tên, cứ xong một mũi lại ngẩng nhìn về phía rừng lau.',
 'Ôn Lam đi đi lại lại trước chồng thùng gỗ, thấy ta thì dừng phắt.',
 'Ôn Lam cúi trên tấm bản đồ, ngón tay lần theo nhánh sông chạy xuống Thiết Miêu Than.'
]
// Tiếng từ dãy chợ, theo giờ.
const benCho=[
 'Từ dãy chợ vọng ra tiếng búa nện đều tay, lò của Đỉnh Vũ đã đỏ lửa từ sớm.',
 'Dãy chợ thưa người, chỉ nghe bàn tính của Bắc Thần lách cách sau quầy.',
 'Lò rèn thở khói đen lên mái chợ, quán thuốc bên cạnh vừa thắp đèn.',
 'Dãy chợ đóng gần hết cửa, còn lò rèn hắt ánh đỏ ra đường, và quán thuốc vẫn sáng đèn.'
]
// E. Huyết Tế: chỉ kể MỘT câu khi vừa qua một nấc. Từ nấc 6 trở đi dùng câu cuối.
const tinHuyetTe=[
 'Sáng nay có con đò trôi về bến không người lái, trên ván còn nguyên ba đôi dép.',
 'Người gác bến bảo, xóm chài mé dưới hai đêm nay không thấy lên đèn.',
 'Đội canh vừa khiêng về một người đi kiếm củi, mặt phủ vải, bàn tay thõng ra ngoài cáng đã tím đen.',
 'Viên ngọc dò treo ở cổng trấn sậm thêm một nấc, lính gác đi ngang đều tránh nhìn nó.',
 'Lại một làng ven đầm cử người tới xin vào trấn, họ kể ngoài ấy chó cũng thôi sủa.',
 'Trong trấn người ta thôi đếm số đò về, chỉ còn đếm số đò không về.'
]
function thuHuyetTe(){
 const k=thuNac(),id=p.nt.id
 if(thuMuc?.id!==id){thuMuc={id,k,tin:''};return ''}
 if(k>thuMuc.k){thuMuc.k=k;thuMuc.tin=tinHuyetTe[Math.min(k,tinHuyetTe.length)-1]}
 return thuMuc.tin
}
function thuChuaLuu(){
 const [n,m]=elapsed(),v=checkpoint?.p
 return !v||n>0||m>=3||v.map!==p.map||v.gold!==p.gold||v.nt.partner?.id!==companion()?.id||
  v.ap!==p.ap||v.kp!==p.kp||v.tp!==p.tp||v.found!==p.found||v.bag.length!==p.bag.length||
  p.quests.some((value,i)=>v.quests[i]!==value)
}
function thuLuu(){return save()}

// Từng người: tả bằng việc họ đang làm; lời nói ngắn, có thứ bậc xưng hô.
// vai: chữ dưới tên. ta: [ngày, đêm] hoặc hàm. noi: các câu, bấm "Hỏi chuyện" lần lượt.
const thuNguoi={
 n0:{vai:'Y Sư • Đồng Tế Minh',
  ta:()=>[
   'Ta thấy Ôn Lam đè khuỷu tay lên tấm bản đồ ố nước. Nàng đã khoanh một con đường qua rừng lau, ngay chỗ bãi đò rẽ vào Liễu Bi.',
   'Ôn Lam đang đếm lại bó tên, đếm tới nửa chừng thì quên, lại đếm từ đầu.',
   'Ôn Lam chùi vội bàn tay dính nhựa cây vào vạt áo, mắt dò một lượt từ vai xuống chân ta.',
   'Ôn Lam đẩy bát nước về phía ta, tay kia vẫn giữ một góc bản đồ.',
   'Ôn Lam cắn sợi dây cung trong miệng để buộc lại đầu mút, nói qua kẽ răng.',
   'Ôn Lam chộp lấy cổ tay ta lật lên xem, thấy chỉ có bùn mới buông ra.',
   'Ôn Lam cuộn tấm bản đồ lại, gõ đầu cuộn giấy vào lòng bàn tay.'
  ][thuChang()],
  noi:()=>[
   ['Ngồi đi. Đội canh vừa tìm thấy xác trong lau. Bà Cúc đi nhặt người bị nạn, đến giờ chưa về.','Cậu mới tỉnh, đừng gồng. Hôm đầu ta bắn ba mũi tên là lăn ra ngủ giữa đường đấy.'],
   ['Còn đứng đây à? Liễu Bi ở ngay bìa rừng lau, xuống đò một quãng là tới. Hay cậu sợ ướt giày?','Ra bến đò, bảo người lái cho sang Lô Hoa Lâm. Ta giữ chỗ này chờ cậu.'],
   ['Về rồi! Tay chân còn đủ cả chứ, đưa ta đếm thử.'],
   ['Ta muốn đưa dân sang trước lúc trời tối. Cậu cứ giữ lối ngoài bìa, đừng một mình vào ổ quái.'],
   ['Quái ép người đến đúng chỗ bùn lún. Đánh ở rìa lau thì còn đường rút.','Lần theo vết kéo trên bùn là gặp chúng. Đánh không lại thì chạy, ta không cười đâu. Cười ít thôi.'],
   ['Cậu về mà áo không rách miếng nào, ta bắt đầu ngờ cậu trốn sau bụi lau đấy.'],
   ['Thiết Miêu Than xa hơn rừng lau nhiều. Lần này ta không trêu nữa, cậu đi cẩn thận.']
  ][thuChang()]},
 n1:{vai:'Chưởng Quỹ • Kim Hành Thương Hội',
  ta:['Bắc Thần không rời mắt khỏi cuốn sổ, ngón tay gảy bàn tính nhanh tới mức hạt gỗ kêu liền một tràng. Thấy bóng ta đổ lên quầy mới gập sổ lại, đẩy cái khay thuốc ra trước.',
      'Bắc Thần đếm tiền dưới ngọn đèn dầu, xếp thành từng cọc mười đồng. Thấy ta, chủ quầy lấy khuỷu tay che mấy cọc tiền rồi mới ngẩng lên.'],
  noi:['Khách cứ xem, giá ghi cả rồi. Mua chịu thì không, ta còn chưa biết mai có đò hàng nào về.','Nhìn tay khách là biết mới cầm vũ khí. Lấy thêm bình thuốc đỏ đi, ta không nói chơi đâu.']},
 n2:{vai:'Thiết Tượng',
  ta:['Đỉnh Vũ quay lưng ra cửa, nện búa xuống một lưỡi giáo còn đỏ, tàn lửa bắn lên tạp dề da. Anh không ngẩng lên, chỉ hất cằm về cái ghế đẩu.',
      'Lò đã ủ than. Đỉnh Vũ ngồi mài một lưỡi rìu dưới ngọn đèn dầu, đá mài rít từng hồi, mồ hôi trên cổ anh còn chưa khô.'],
  noi:['Lò này lò mượn, bễ hở, than ẩm. Lò của ta nằm bên kia rừng lau, giờ quái nó ngủ trong ấy.','Đưa đồ đây thì đưa, đừng đứng ngó. Ngươi cầm vũ khí kiểu đó, ba hôm nữa lại vác tới cho ta sửa.']},
 n3:{vai:'Y Sư Hộ Tống • Kim Hành Thương Hội',
  ta:['Thanh Liên quỳ một gối bên chiếu, hai bàn tay úp trên vết rách ở bắp chân một người gác bến, kẽ ngón tay rịn ra ánh sáng nhạt. Tấm khiên dựng ở góc quán, cạnh mấy sọt thuốc đã buộc dây chờ chuyển đi.',
      'Quán thuốc chỉ thắp một ngọn đèn. Thanh Liên ngồi chia thuốc vào từng gói giấy, người bệnh nằm quanh đã ngủ, cô đặt ngón tay lên môi ra hiệu cho ta nhẹ chân.'],
  noi:['Ngồi xuống đã, thở cho đều. Vết thương nào ta cũng xem, kể cả vết ngươi định giấu.','Mấy sọt thuốc kia phải tới được các làng mé dưới. Đường mà thông, ta sẽ tự gánh đi.']},
 n4:{vai:'Huyền Thương • Kim Hành Thương Hội',
  ta:['Tiêu Dật ngồi xổm sau tấm vải dầu, mũ trùm sụp xuống tận mày, trước mặt là mấy cái bọc buộc kín bằng dây gai. Ta vừa cúi xuống, gã đã lấy bàn tay che cái bọc gần nhất.',
      'Tiêu Dật đã cuốn gần hết tấm vải dầu, chỉ để lại ba cái bọc dưới ngọn đèn treo trên gậy. Gã ngó trước ngó sau rồi mới vẫy ta lại gần.'],
  noi:['Hàng ta nhặt ở mấy làng bỏ hoang, không hỏi của ai. Mở bọc ra là của tiểu hữu, hay dở gì cũng không trả lại.','Tiểu hữu đừng nhìn mặt ta kỹ thế. Nhìn hàng thôi.']},
 n5:{vai:'Khố Quan',
  ta:['Huyền Mặc ngồi trên bậc cửa kho, chùm chìa khóa gài ở thắt lưng, tay xoay chậm một viên ngọc tím. Thấy ta, chỉ gật đầu một cái rồi nhích sang bên, chừa lối vào.',
      'Cửa kho khép hờ. Huyền Mặc ngồi bên trong với một ngọn nến, lật từng trang sổ, môi mấp máy đọc không thành tiếng.'],
  noi:['Gửi thì gửi. Lấy thì lấy.','Sổ người mất tích ta để trong kho. Ngươi ra rừng lau, gặp ai còn sống thì hỏi tên, về nói ta.']},
 n6:{vai:'Minh Chủ • Đồng Tế Minh',
  ta:['Vân Đằng không rời tay khỏi cán giáo, mắt lướt từ vũ khí xuống đôi giày ta rồi mới gật đầu. Sau lưng anh, mấy tân binh đang tập đâm vào bao cát.',
      'Vân Đằng đứng dưới ngọn đuốc đầu cầu, đếm từng người lính đổi gác. Thấy ta, ông giơ tay chặn lại, soi đuốc vào mặt rồi mới hạ xuống.'],
  noi:['Đứng thẳng lên. Ra khỏi cổng là hết người đỡ lưng, tân binh ạ.','Ta cho mượn một lính thì ngươi liệu mà mang nó về. Nó mà nằm lại ngoài ấy, ta tính sổ với ngươi trước.']},
 n7:{vai:'Ký Sử Quan',
  ta:['Tử Vân ngồi bệt dưới hiên kho, sổ đặt trên đầu gối, lá cờ hiệu dựng sau lưng cứ chực đổ. Cậu thấy ta thì lóng ngóng đứng dậy, làm sánh cả mực ra tay.',
      'Tử Vân chép sổ dưới ngọn đèn lồng, lấy tay che một vết mực còn ướt.'],
  noi:['Ngài cho ta xin cái tên, sổ trấn phải ghi đủ người ra kẻ vào. Chữ ta xấu, ngài đừng cười.','Ai ra khỏi cổng ta cũng ghi giờ. Ngài nhớ về để ta còn gạch tên khỏi cột chưa về.']}
}
function thuTa(n){const t=thuNguoi[n.id].ta;return typeof t==='function'?t():t[thuGio()===3?1:0]}
function thuNoiChuyen(n){
 const t=thuNguoi[n.id].noi,ds=typeof t==='function'?t():t
 const k=n.id+thuChang()
 thuLuot[k]=((thuLuot[k]??-1)+1)%ds.length;thuLoi=ds[thuLuot[k]]
}
const thuViec={
 0:{moi:'Dấu kéo lê chạy vào Lô Hoa Lâm. Bà Cúc qua đó tìm người còn sống rồi chưa về. Cậu đến Liễu Bi xem thử.',nhan:'Nhận lời ra Liễu Bi',tra:'Kể chuyện tấm bia',
    da:'Xuống đò rồi men theo bìa lau tới Liễu Bi. Gặp quái lớn thì lùi, chưa cần đánh.',
    ghi:['Ta cần hỏi Ôn Lam đường tới Liễu Bi.','Ta xuống đò sang Lô Hoa Lâm tìm bà Cúc.','Ta đã qua Liễu Bi; Ôn Lam đang đợi ở bến.','Ta thấy Độc Giác ở Liễu Bi. Dấu máu đi về bãi sắt.']},
 1:{moi:'Có đàn quái nằm ngang lối dân chạy. Cậu lần theo vệt kéo trên bùn, dẹp chúng rồi ta đưa người qua.',nhan:'Nhận lời dẹp lối rừng lau',tra:'Báo lối đã thông',
    da:'Thấy vết kéo ở Lô Hoa Lâm thì đi dọc mép bùn. Đừng bước vào chính giữa.',
    ghi:['Ôn Lam nhờ ta mở lối cho dân chạy nạn.','Ta theo vết kéo ở Lô Hoa Lâm để dẹp đàn quái chặn lối.','Ta đã dẹp đàn quái, cần về báo Ôn Lam.','Ta mở được lối qua rừng lau. Đàn quái từ bãi sắt tràn xuống.']},
 24:{moi:'Đò trôi về mà lão Độ Phu thì mất. Ngài tìm hộ ta tấm vé trong hòm ở rừng lau nhé. Có vé là biết lão đi luồng nào.',nhan:'Nhận lời tìm hòm',tra:'Đưa Tử Vân tấm vé',
    da:'Hòm còn niêm sáp, giấu trong bụi lau cạnh bãi đò.',
    ghi:['Tử Vân nhờ ta tìm lão Độ Phu.','Ta phải lục bụi lau ở Lô Hoa Lâm lấy vé đò.','Ta đã có vé, cần mang về hiên kho cho Tử Vân.','Ta đã giao vé đò cho Tử Vân.']}
}
function thuViecCua(n){
 const q=campaignQuests.find(q=>q.npc===n.id&&q.a===0&&p.quests[q.i]!==3&&available(q)&&canGo(q.m))
 if(!q)return null
 const v=p.quests[q.i],t=thuViec[q.i]||{moi:dockJobs[q.i],nhan:q.objective,tra:'Kể chuyện ở '+maps[q.m].name}
 return {q,v,t}
}
// a) Nhận việc: lời giao việc đã hiện theo kiểu mới, nên bỏ trang thoại "nhận việc" kiểu cũ của chính việc ấy (đánh dấu đã đọc).
function thuNhanViec(i){
 quest(i)
 const t=thuViec[i],id='nhan_'+quests[i].id
 if(t&&p.queue.includes(id)){p.queue=p.queue.filter(x=>x!==id);addOnce(p.seen,id)}
 thuLoi=p.quests[i]===2?'Ngươi đã mang về rồi à? Cho ta xem với.':t?.da||''
}
function thuGap(id,ve,tenVe){
 const n=npcs.find(n=>n.id===id),g=thuNguoi[id],viec=thuViecCua(n);discover(id)
 const doiCanh=dockRelief(id,p)
 const phu=doiCanh?[dockReliefName,dockReliefStory]:(companion()?.id===id||p.nt.lost===id)&&{
  n2:['Thợ phụ','Ta gặp người thợ phụ đang gắp than. Đỉnh Vũ đã giao lò cho anh trước khi rời trấn.'],
  n3:['Cô học việc','Cô học việc của Thanh Liên gỡ mấy thang thuốc khỏi xà nhà. “Sư phụ dặn ta trông quán. Ngồi xuống đây, để ta xem vết thương.”'],
  n5:['Thư lại','Huyền Mặc đã gửi chùm chìa cho người thư lại. Thấy ta, ông kéo sổ ra khỏi ngăn bàn.'],
  n0:['Bàn đội canh',activePartner()?.id==='n0'?'Ôn Lam mở bản đồ bên cạnh ta, trỏ vào con đường đội canh vừa đánh dấu.':'Viên đội trưởng mở sổ của Ôn Lam, cùng ta xem những đoạn đường còn tắc.']
 }[id]
 const chon=[]
 if(viec&&viec.v===0)chon.push(B(viec.t.nhan,()=>thuNhanViec(viec.q.i),'main'))
 if(viec&&viec.v===2)chon.push(B(viec.t.tra,()=>{quest(viec.q.i);thuLoi=''},'main'))
 if(id==='n0'&&!companion()&&p.quests[40]!==3&&!p.nt.lost)chon.push(B('Rủ một người đi cùng',()=>thuRu=true))
 if(id==='n3')chon.push(B('Nhờ chữa thương',()=>{
  const hurt=p.hp<calc().hp
  rest();thuLoi=''
  thuNhac=!hurt?'Ta nghỉ một lát ở hiên quán rồi uống một bát nước ấm.':phu?'Cô học việc thay băng rồi rót cho ta một bát thuốc ấm.':'Thanh Liên áp bàn tay lên vai ta, chỗ đau dịu dần.'
 }))
 if(id==='n1')chon.push(B('Xem hàng',()=>{thuDv='hang';thuSel=null;panel=''}))
 if(id==='n2')chon.push(B('Nhờ sửa và rèn đồ',()=>{thuDv='lo';thuSel=null;panel=''}))
 if(id==='n4'){const cost=fights(5);chon.push(B('Mua một cái bọc • '+cost+' vàng',()=>{const g0=p.gold;service(n);pay(cost,()=>give(loot(25,95)));thuLoi='';thuNhac=p.gold<g0?'Tiêu Dật đẩy cái bọc sang, rụt tay về ngay. Ta cởi dây gai, bên trong có một món đồ.':'Tiêu Dật liếc túi tiền của ta rồi kéo cái bọc về phía mình.'}))}
 if(id==='n5')chon.push(B('Mở kho gửi đồ',()=>{panel='Hành trang';thuTab.tui='kho';thuSel=null}))
 if(id==='n6'){const hire=fights(5),revive=fights(3);chon.push(!p.merc?B('Mượn một lính • '+hire+' vàng',()=>{const g0=p.gold;pay(hire,()=>{p.merc={eq:{},hp:1};rest()});thuLoi='';thuNhac=doiCanh?(p.gold<g0?'Người giữ bến điểm tên một lính vừa hết phiên. Anh ta xách giáo bước về phía ta.':'Người giữ bến đẩy lại mấy đồng lẻ. Ta chưa trả đủ tiền cho một phiên gác.'):(p.gold<g0?'Vân Đằng ngoắc tay, một tân binh xách giáo bước ra khỏi hàng, đứng sau lưng ta.':'Vân Đằng nhìn túi tiền của ta, lắc đầu.')}):
  p.merc.hp?null:B('Mua thuốc cứu lính • '+revive+' vàng',()=>{const g0=p.gold;pay(revive,()=>p.merc.hp=mercMax());thuLoi='';thuNhac=p.gold<g0?'Người lính được dìu ra, băng trắng quấn ngang ngực, gật đầu với ta.':thuSach('Thiếu vàng.')}))}
 chon.push(B('Hỏi chuyện',()=>doiCanh?thuLoi=dockMemory(id):phu&&activePartner()?.id!==id?thuNhac=phu[1]:thuNoiChuyen(n)),B(tenVe,()=>thuVe(ve),'lui'))
 const moi=viec?.v===0?viec.t.moi:''
 const nho=phu&&activePartner()?.id!==id?'':dockMemory(id)
 const dau='<div class="gap">'+(phu?'':art(id,'chanDung'))+'<div class="ten"><b>'+(phu?phu[0]:n.name)+'</b><em>'+(phu?'Trông thay '+n.name:g.vai)+'</em></div></div>'
 if(thuRu&&id==='n0')return {chinh:dau+thuVan('ru',['Ôn Lam hất hàm về phía bến, nơi mấy người đang giúp đội canh dỡ hàng. Bốn người ở đây đã thức tỉnh, kể cả cô. Ta chỉ rủ được một.',...thuBan.map(b=>({t:b[0]+': '+b[1]+'.',cl:'them1'}))]),
  chon:[...allies.map(([n],i)=>B('Rủ '+thuBan[i][0],()=>{recruit(i);thuRu=false;if(companion())thuNhac=thuBan[i][0]+' gật đầu: “'+thuBan[i][2]+'”'})),B('Thôi, để sau',()=>thuRu=false,'lui')],khoa:'ru'}
 return {chinh:dau+thuVan('gap',[phu?phu[1]:thuTa(n),thuNhac,thuLoi||nho?{t:thuLoi||nho,cl:'noi'}:null,!thuLoi&&moi?{t:moi,cl:'noi'}:null,...thuTinMoi(thuNhac)]),chon,khoa:'gap'+id}
}
// Bốn người có thể đi cùng (mục 8 của lore): mỗi người một câu, theo tính cách và lý do đã duyệt.
const thuBan=[
 ['Ôn Lam','bắn cung, thuộc đường sông','Ta biết mấy luồng cạn. Cậu mở lối, ta dẫn đoàn dân qua.'],
 ['Đỉnh Vũ','vác rìu, đứng mũi chịu đòn','Bọn đi tìm ta sớm muộn cũng tới bến. Đi thôi, khỏi hỏi nhiều.'],
 ['Thanh Liên','cầm khiên, chữa thương','Được. Đường thông tới đâu, thuốc theo tới đó.'],
 ['Huyền Mặc','gọi thứ còn sót lại trong xác dậy','Ta tìm người mất tích. Cùng đường.']
]
function thuTran(){
 const g=thuGio(),c=thuChang(),dem=g===3
 const vanDead=factionInit().vanDead
 if(vanDead&&!dockRelief('n6',p)&&thuNoi==='vandang')thuVe('do')
 const nut=(t,fn,chinh)=>B(t,fn,chinh?'main':'')
 const gap={onlam:['n0','ben','Quay ra bến'],lo:['n2','ben','Rời lò rèn'],thuoc:['n3','ben','Rời quán thuốc'],bacthan:['n1','cho','Quay ra dãy chợ'],tieudat:['n4','cho','Quay ra dãy chợ'],kho:['n5','cho','Quay ra dãy chợ'],tuvan:['n7','cho','Quay ra dãy chợ'],vandang:['n6','do','Quay lại cầu đò']}[thuNoi]
 if(gap)return thuGap(...gap)
 if(thuNoi==='cho')return {chinh:thuVan('cho',[dem?
  'Dãy chợ về đêm chỉ còn vài ngọn đèn. Bắc Thần vẫn ngồi sau quầy tạp hóa đếm tiền, cách đó hai sạp, Tiêu Dật đang cuốn dở tấm vải dầu. Cuối dãy, cửa kho khép hờ, hắt ra ánh nến, và cậu ký sử Tử Vân còn chép sổ dưới hiên.':
  'Dãy chợ chỉ còn một nửa số sạp mở, lối đi vương vỏ sò với rơm ướt. Bắc Thần ngồi sau quầy tạp hóa gảy bàn tính, cách đó hai sạp, Tiêu Dật trùm mũ kín đầu bày hàng trên một tấm vải dầu. Cuối dãy là cửa kho, chùm chìa treo trên cột, bên hiên cậu ký sử Tử Vân cắm cúi chép sổ.']),
  chon:[nut('Tới quầy Bắc Thần',()=>thuVe('bacthan')),nut('Xem hàng của Tiêu Dật',()=>thuVe('tieudat')),nut('Vào kho',()=>thuVe('kho')),nut('Lại hiên chỗ Tử Vân',()=>thuVe('tuvan'),p.quests[24]===2),B('Quay ra bến',()=>thuVe('ben'),'lui')]}
 if(thuNoi==='do'){
  const chua=thuChuaLuu(),doiCanh=dockRelief('n6',p)
  return {chinh:thuVan('do',[doiCanh||vanDead?'Ta gặp một người lính mới gác ở cầu ván. Anh nhấc đèn soi từng bậc xuống đò.':dem?
   'Cuối cầu ván, con đò của trấn dập dềnh bên cọc neo, người lái ngồi co ro dưới ngọn đuốc. Vân Đằng chống giáo chắn ngang lối xuống, soi mặt từng người.':
   'Cuối cầu ván, con đò của trấn dập dềnh bên cọc neo, người lái ngồi vá lưới chờ khách. Vân Đằng chống giáo chắn ngang lối xuống, soát từng người một.',
   thuNhac||(thuHoi?'Ta vừa đặt một chân xuống đò thì người lái chỉ tay về phía điểm lưu.':chua?'Chưa lưu game. Chết sẽ mất hết tiến độ từ đầu.':'')]),
  khoa:'do'+thuHoi,chon:thuHoi?
   [nut('Lưu rồi xuống đò',()=>{if(!thuLuu()){thuNhac='Không lưu được. Kiểm tra bộ nhớ máy.';return}thuVe('ben');travel(1)},true),nut('Cứ thế mà đi',()=>{thuVe('ben');travel(1)}),B('Thôi, quay lại',()=>thuHoi=false,'lui')]:
   [nut('Xuống đò đi Lô Hoa Lâm',()=>{if(thuChuaLuu()){thuHoi=true;thuNhac=''}else{thuVe('ben');travel(1)}},c===1||c===4),
    B('Lưu game',()=>{thuNhac=thuLuu()?'Đã lưu.':'Không lưu được. Kiểm tra bộ nhớ máy.'}),
    vanDead&&!doiCanh?null:nut(doiCanh?'Hỏi lính giữ bến':'Lại nói với Vân Đằng',()=>thuVe('vandang')),B('Quay lại bến',()=>thuVe('ben'),'lui')]}
 }
 const tin=thuHuyetTe(),k=thuNac()
 return {chinh:thuVan('ben',[benGio[g]+' '+benDan[k<1?0:k<3?1:2],p.nt.closed?backgroundOf(p).farewell:(companion()?.id==='n0'||p.nt.lost==='n0'||c===6?'':benOnLam[c])+' '+benCho[g],tin,...thuTinMoi()]),
  chon:[nut(companion()?.id==='n0'?'Bàn việc ở bến':'Lại chỗ Ôn Lam',()=>thuVe('onlam'),[0,2,3,5,6].includes(c)),nut('Ghé lò rèn',()=>thuVe('lo')),nut('Vào quán thuốc',()=>thuVe('thuoc')),nut('Đi dọc dãy chợ',()=>thuVe('cho')),nut('Ra cầu đò',()=>thuVe('do'),c===1||c===4),nut('Đường xa và thử luyện',()=>openPanel('Đường xa'))]}
}

// ───────── F. Lô Hoa Lâm ─────────
let thuAction=''
function thuVaoTran(mo){
 if(!p.fight)return
 const x=p.fight.es[0];thuXem=false;thuTranTr=0
 const boss=p.fight.es.find(e=>foes[e.id]?.boss)
 const loi=p.fight.faction&&factionSpeech(x.id,'mo')
 const moTrum=boss&&!loi?thuMoTrum(boss):''
 thuKe=[{t:mo||(x.intel&&thuGanTen(thuTenQuai(x),thuMuu(x)))||moTrum||thuGapQuai[x.id]||hoa(thuTenQuai(x))+' chắn ngang lối đi.'}]
 if(boss&&moTrum&&thuKe[0].t!==moTrum)thuKe.push({t:moTrum})
 if(loi)thuKe.push({t:esc(loi)})
 if(p.fight.faction?.forced)thuKe.push({t:thuTronEp(x)})
 if(!p.fight.es.some(bossThreat)){
  const w=thuBao(p.fight);if(w)thuKe.push({t:w,cl:'bao'})
 }
}
function thuTronEp(x){return 'Chỉ một cú húc của '+hoa(thuTenQuai(x))+' cũng đủ xong đời ta. Vung vũ khí vào nó lúc này là nộp mạng. Ta phải chạy.'}
function thuLanVet(){thuSau=null;field(false);thuVaoTran()}
function thuTimBia(lead){
 const gold=p.gold,q0=p.quests[0],hurt=p.hp<calc().hp
 if(p.sp<3){thuSau={ke:'Chân ta nặng trịch, bước nào cũng lún tới mắt cá. Phải về bến nghỉ đã.'};return}
 if(q0===1&&!lead){
  thuSau={dieuTra:true,ke:'Độc Giác lội qua bãi lau, xé xác một toán lính ngay trước mắt ta. Ta nằm sát bùn đến khi nó bỏ đi. Hai con quái nhỏ vẫn vây bà Cúc dưới bia. Xa hơn, Liệp Hồn Đường đang lùa dân lên xe phu. Ta chỉ kịp chọn một đường.'}
  return
 }
 explore(false);const s=p.scene;p.scene=null
 let thay=''
 if(q0===1&&p.quests[0]===2){
  p.lead=lead
  log(leads[lead].note)
  thay=leads[lead].result+' '
 }
 if(p.fight){thuSau=null;thuVaoTran(thay+'Sau gáy có tiếng lau gãy. Ta xoay người lại, nó đã ở đó.');return}
 thuSau={ke:thay+(s===0?'Một ông lão ôm tay nải chui ra từ bụi lau, níu tay áo ta, dúi vào đó một túi bạc rồi chỉ về phía bãi đò, môi run không thành tiếng.':
  'Dưới chân bia có một mạch nước trong, lạnh buốt răng. '+(hurt?'Ta rửa vết thương, chỗ rách trên tay se miệng lại.':'Ta vốc nước uống rồi ngồi nghỉ dưới bóng cây.')),them:s===0?'Được '+(p.gold-gold)+' vàng':'Máu và năng lượng đã đầy'}
}
function thuLucLau(){
 if(chestOpened())return
 if(p.sp<3){thuSau={ke:'Chân ta nặng trịch, bước nào cũng lún tới mắt cá. Phải về bến nghỉ đã.'};return}
 explore(true);p.scene=null
 thuSau={ke:'Ta vạch bụi lau, mũi giày đá phải một cái hòm gỗ phủ vải dầu. Chốt đồng bật ra đánh tách, bên trong còn nguyên.'}
}
function thuRung(){
 const g=thuGio(),dem=g===3,c=thuChang(),sau=p.at==='đường',[n]=elapsed(),parts=[]
 if(c===1&&thuSau?.dieuTra)return {
  chinh:thuVan('bia',[thuSau.ke]),khoa:'bia',
  chon:[B('Cứu bà Cúc',()=>thuTimBia('pipe'),'main'),B('Bám theo xe phu',()=>thuTimBia('cart')),B('Lùi lại',()=>thuSau=null,'lui')]
 }
 if(thuSau)parts.push(thuSau.ke,thuSau.them?{t:thuSau.them,cl:'them1'}:null)
 else if(sau)parts.push(dem?'Ta đã vào sâu trong rừng lau, bốn phía tối đặc, chỉ nghe lau cọ vào nhau và tiếng thứ gì đó lội bùn ở xa.':'Ta đã vào sâu trong rừng lau, ngoái lại không còn thấy bãi đò. Bùn dưới chân lép nhép, đâu đó có mùi thịt ôi.')
 else parts.push(dem?
  'Đò chạm bãi trong bóng tối. Rừng lau Lô Hoa Lâm rì rào bốn phía, ta chỉ thấy được một khoảng bằng cái nong dưới ngọn đuốc của người lái đò.':
  'Đò chạm bãi. Rừng lau Lô Hoa Lâm cao quá đầu người, bông lau trắng rụng lấm tấm xuống mặt bùn, đâu đó có tiếng nước nhỏ giọt.',
  'Giữa lối mòn, một vệt kéo in sâu xuống bùn, to bằng thân người, chạy mất hút vào trong.'+(c===1?' Tấm bia Liễu Bi mà Ôn Lam dặn nằm ở cuối lối rẽ bên trái.':c===4?' Bùn hai bên vệt kéo còn chưa kịp se mặt.':''))
 if(c===2||c===5)parts.push((c===2?leadOf(p)?.note||clues[0]:clues[1])+' Ta phải về bến báo cho Ôn Lam.')
 if(p.quests[24]===2)parts.push('Ta đã mở cái hòm Tử Vân nhờ tìm.')
 if(sau&&n>=2&&thuChuaLuu())parts.push('Đã lâu chưa lưu. Chết sẽ mất các trận từ lần lưu trước.')
 parts.push(...(thuSau?.loot||thuTinMoi()))
 const coc=!sau&&atBell()
 return {chinh:thuVan('rung',parts),khoa:'rung',chon:[B('Lần theo vết kéo',thuLanVet,c===4?'main':''),B('Tìm tới bia Liễu Bi',()=>thuTimBia(),c===1?'main':''),!chestOpened()&&B('Lục bụi lau',thuLucLau,p.quests[24]===1?'main':''),
  coc?B('Lưu game',()=>{thuSau={ke:thuLuu()?'Đã lưu.':'Không lưu được. Kiểm tra bộ nhớ máy.'}}):null,
  B('Quay về bến',()=>{portal();thuVe('ben')},c===2||c===5?'main':'lui')]}
}

// ═════════ G. TRẬN ĐÁNH ═════════
function thuTenQuai(x){return foes[x.id]?.boss?thuTenTrum(x):foes[x.id].name}
function thuDien(s,x,k){const t=x?thuTenQuai(x):'nó';return s.replaceAll('{q}',t).replaceAll('{Q}',hoa(t)).replaceAll('{k}',k||'')}
function thuDonQuai(loai,D){return [...(D[loai]||[]),...D.chung]}
// Bốc một câu trong rổ, không trùng câu vừa dùng của cùng nhóm.
function thuBoc(nhom,ro){
 const a=ro.filter(s=>s!==thuLan[nhom]),s=(a.length?a:ro)[Math.floor(Math.random()*(a.length||ro.length))]
 return thuLan[nhom]=s
}
function thuDauHieu(x,id){
 return thuGanTen(thuTenQuai(x),id==='heavy'&&thuTrongKich[x.id]||bossTells[id][1])
}
function thuChieuSap(f){
 const boss=f.es.find(bossThreat)
 if(boss)return {x:boss,id:bossThreat(boss)}
 const x=f.es.find(x=>x.hp>0&&!x.fx['choáng']&&!x.fx['đóng băng']&&incoming(x,f).length);if(!x)return null
 return {x,id:incoming(x,f)[0]}
}
function thuBao(f){
 const w=thuChieuSap(f);if(!w)return ''
 const {x,id}=w,m=foes[x.id]
 if(mechs[id]?.counter)return ''
 if(m.boss&&bossTells[id])return thuDauHieu(x,id)
 if(x.tell&&thuBaoDon[x.id]&&m.mech?.includes(x.tell)&&id===x.tell)return thuBaoDon[x.id]
 return thuDien(thuBaoChung[id]||thuBaoChung.khac,x)
}
function thuThieu(action,i,f,s){
 if(action==='seal')return p.mp<sealCost(s)
 if(action==='skill'){const k=skills[i];return !!k&&!!p.learn[i]&&!f.cd[i]&&k.secret==null&&p.mp<manaCost(k,f,s)}
 return false
}
turn=function(action='hit',i){
 thuAction=''
 const f=p.fight
 if(!f||!thuTrong())return thuGoc.turn(action,i)
 const weapon=p.eq[0]?.dur?baseOf(p.eq[0]).t:-1
 const link=action==='skill'&&linkReady(f,i)
 const s=calc(),n0=fxq.length,t0=f.turn,e=f.es[f.target],hp0=p.hp,gold0=p.gold,lv0=p.lv,tell0=e?.tell,shield0=e?.shield
 const coBao=f.es.some(x=>x.hp>0&&x.tell),dau=f.es[0],choang=f.fx['choáng']||f.fx['đóng băng'],thieu=thuThieu(action,i,f,s)
 const truoc={gold:p.gold,lv:p.lv,do:p.bag.length+p.box.length,tran:elapsed()[0],boi:f.es.find(x=>x.hp>0)||e}
 thuXem=false
 thuGoc.turn(action,i)
 const ev=fxq.slice(Math.min(n0,fxq.length)),nay=p.fight
 if(!nay){ // trận kết thúc
  thuKe=[];thuTranTr=0
  if(action==='run'||!document.createElement)fxq.length=0
  else fxFinish(ev)
 if(loss||p.dead){ // d) gục ngã: ghi lại con hạ ta và những gì mất so với lần lưu
   const trumHa=f.es.find(u=>foes[u.id]?.boss)||truoc.boi
   if(trumHa&&foes[trumHa.id]?.boss){thuDongBoTrumSave();thuTrumThangTa.add(trumHa.id)}
   thuNga={boi:truoc.boi,loiTrum:thuTrumHaTa(trumHa),tran:truoc.tran,vang:Math.max(0,truoc.gold-(p?.gold??0)),cap:Math.max(0,truoc.lv-(p?.lv??0)),do:Math.max(0,truoc.do-((p?.bag.length??0)+(p?.box.length??0)))}
   return
  }
  if(action==='run'&&f.es.some(x=>x.hp>0)){thuSau={ke:'Ta quay lưng chạy, cành cây quất vào mặt rát bỏng, tới khi không còn nghe tiếng đuổi sau lưng mới dám dừng.'};return}
  const defeated=f.es.find(x=>foes[x.id].boss)||e||dau
  if(defeated&&foes[defeated.id]?.boss)thuTrumThangTa.delete(defeated.id)
  thuSau=f.faction?.duel&&f.earnedXP==null?{ke:'Vân Đằng hạ kiếm. Ta giữ được mạng, nhưng chưa ngang tay ông.'}:{ke:thuKetTran(defeated),them:f.earnedXP+' kinh nghiệm • '+(p.gold-gold0)+' vàng'+(p.lv>lv0?' • Lên cấp '+p.lv:'')+(p.lv>=3&&lv0<3?' • Tay ta đã đủ vững để kết ấn và ném Hỏa Lôi':'')}
  thuSau.loot=thuTinMoi()
  if(f.practice)thuSau.loot.unshift({t:f.practice,cl:'tin'})
  return
 }
 if(thieu&&f.turn===t0){
  thuKe=[{t:action==='seal'?'Ta không đủ năng lượng để kết ấn.':'Ta không đủ năng lượng để dùng '+skills[i].name+'.'},{t:'Ta cần phòng thủ để lấy lại sức hoặc uống Hồi Khí Đan.'}];return
 }
 if(f.turn===t0){ // không mất lượt
  if(f.faction?.forced)thuKe=[{t:thuTronEp(e||f.es[0])}]
  else if(action==='run')thuKe=[{t:'Ta định quay đầu chạy, nhưng chân đã mềm nhũn, không nhấc nổi.'}]
  else if(action==='skill')thuKe=[{t:'Ta chưa dùng lại được '+skills[i].name+'.'}]
  else if(action==='pot')thuKe=[{t:p.belt[i]?'Ta đã uống quá nhiều trong trận này, dạ dày quặn lên, không nuốt thêm được.':'Ta sờ thắt lưng, ô thuốc ấy đã trống.'}]
  return
 }
 // Câu 1: việc ta làm.
 const trung=ev.find(v=>v.t==='hit'&&!v.ally&&v.unit===e.uid),ne=!trung&&ev.some(v=>v.t==='text'&&v.unit===e.uid&&v.text==='Né'),chan=ev.some(v=>v.t==='text'&&v.unit===e.uid&&(v.text==='Chặn'||v.text==='Miễn'))
 const loai=thuLoai[e.id],D=thuDon[p.c],native=weapon===[1,4,5,0,6][p.c]&&(p.c!==3||p.eq[3]?.dur&&baseOf(p.eq[3]).t===10)
 let a
 if(choang&&action!=='guard'&&action!=='pot')a=thuBoc('cung',thuCung)
 else if(action==='guard')a=f.moveResult?(s.block?'Ta ghì vai vào khiên, chống chân sau để đỡ đòn.':'Ta nắm chặt vũ khí và giơ lên đỡ.'):thuDien(thuBoc('thu',tell0?thuThu.dung:thuThu.thuong),e)
 else if(action==='evade')a='Ta nghiêng người để tránh đòn.'
 else if(action==='react')a=classResponse().pose
 else if(action==='pot')a=thuBoc('thuoc'+i,thuThuoc[i])
 else if(action==='bomb')a=thuDien(thuBoc('bom',thuBom),e)
 else if(action==='seal')a=chan?thuDien(thuBoc('antan',thuAnTan),e):thuDien(thuBoc('an'+i,thuAn[i]),e)+(shield0&&!e.shield?' Lớp màng quanh nó vỡ vụn.':'')
 else if(action==='skill'){
  const k=skills[i],specific=native&&!fusionOf(i)&&thuChieu[i]
  a=thuDien(chan&&!trung?thuBoc('doi',thuDoi):ne?thuBoc('chieuhut',thuChieuHut):thuBoc('chieu'+i,specific||thuChieuChung[skillKind(k)]||thuChieuChung['đơn']),e,skillName(i))
 }
 else if(!native)a=thuDien(chan?thuBoc('doi',thuDoi):thuVuKhi(weapon,ne||!trung),e)
 else a=chan?thuDien(thuBoc('doi',thuDoi),e):thuDien(thuBoc('don',ne||!trung?D.hut:trung.crit?D.chi:thuDonQuai(loai,D)),e)
 if(e.hp<=0)a=(action==='hit'||action==='skill'||action==='seal'||action==='bomb'?a+' ':'')+thuKetTran(e)
 // Câu 2: báo đòn lớn nếu có, không thì việc địch làm.
 const warning=thuChieuSap(nay)
 const wounded=ev.some(v=>v.t==='hit'&&v.unit==='p')
 const loi=f.faction&&e.hp>0&&f.turn%3===1&&(ne||trung||wounded)&&factionSpeech(e.id,ne?'chocTuc':trung?'biThuong':'xemThuong',f)
 const reply=loi?esc(loi):thuDoiDap(f,e,trung,ne,wounded)
 thuKe=[{t:(f.response||a)+(reply?' '+reply:'')}]
 const proc=[]
 if(f.moveResult)proc.push(f.moveResult)
 if(f.practice)proc.push(f.practice)
 if(link&&!f.link)proc.push(link.tag)
 for(const [key,name] of [['crit','Chí mạng'],['deadly','Đòn hiểm'],['echo','Đánh kép']])
  if(ev.some(v=>v.unit===e.uid&&v[key]))proc.push(name)
 if(f.allyMove&&f.partner)proc.push(actorNames[f.partner],f.allyMove)
 if(proc.length)thuKe.push({t:proc.join(' • '),cl:'tin'})
 if(warning){
  if(!bossThreat(warning.x))thuKe.push({t:thuBao(nay),cl:'bao'})
 }
 else{
  const x=nay.es.find(x=>x.hp>0)||e,d=thuDich[x.id]||thuDichChung,lon=coBao&&p.hp<hp0-s.hp*.15,biDanh=ev.some(v=>v.t==='hit'&&v.unit==='p'),tranh=ev.some(v=>v.t==='text'&&v.unit==='p'&&v.text!=='Phòng thủ'&&v.text!=='Choáng')
  let b=''
  if(biDanh)b=lon?d.lon:thuBoc('dich',d.trung)
  else if(tranh&&action!=='guard')b=thuBoc('dich',d.hut)
  if(b)thuKe.push({t:thuDien(b,x)})
 }
}
// Ô chi tiết quái: mọi thông tin luật chơi nằm ở đây, không nằm trong lời kể.
function thuChiTietQuai(x,f){
 const m=foes[x.id],w=incoming(x,f),brain=m.boss?(m.brain+x.phase-1)%5:m.brain
 const ds=[thuDong((x.grade?x.grade+' ':'')+(x.aff?x.aff+' ':'')+thuTenQuai(x)+' • cấp '+f.L,'nm'),thuDong('Máu '+Math.max(0,x.hp)+'/'+x.max+' • '+ai[brain],'ty')]
 if(m.boss)ds.push(thuDong('Mưu Trí '+bossWit(x,f)+(x.intel?' • Tin về ta từ '+foes[x.intel.source].name:' • Chưa có tin về ta')))
 if(x.intel)ds.push(thuDong(intelText(x.intel)+(x.intel.kind==='res'&&x.fx.bare?' (tạm mất)':''),'ty'))
 if(x.fx['choáng']||x.fx['đóng băng'])ds.push(thuDong('Địch mất lượt'))
 else if(bossThreat(x)){
  const id=bossThreat(x),move=mechs[id]
  ds.push(thuDong(({line:'Đánh thẳng',wave:'Đánh diện rộng',magic:'Phép'})[bossTells[id][0]]+' · '+(move?.name||tellText(id)),'bao'))
  if(move?.counter&&!['guard','rest'].includes(move.counter))ds.push(thuDong(moveAnswer(move,m)+' • '+breakChance(move)+'% phá chiêu khi trúng.'))
  if(id==='b4_0')ds.push(thuDong('Nếu ta đỡ vững, hắn sẽ mất hết cuồng nộ. Uống thuốc cũng có thể khiến hắn mất dấu ta.'))
 }
 else if(w.length)for(const id of w)ds.push(thuDong('Lượt tới: '+tellText(id)+' → '+(mechs[id]?.answer||'Phòng thủ'),'bao'))
 else ds.push(thuDong('Lượt tới: '+forecastAttack(x,f,calc())))
 ds.push(thuDong('Chiêu riêng: '+(m.mech||[]).map(id=>mechs[id].name+(m.boss?'':' ('+mechs[id].answer.toLowerCase()+')')).join(' • ')))
 ds.push(thuDong(resistanceInfo(m,x)))
 if(x.elite)ds.push(thuDong('Tinh anh: '+x.elite.map(eliteLabel).join(' / ')))
 if(x.shield)ds.push(thuDong('Khiên '+elements[m.weak]+' • dùng ấn '+elements[m.weak]+' để phá'))
 if(x.bulwark>0)ds.push(thuDong('Khiên máu '+Math.ceil(x.bulwark)+' • nổ sau '+x.fuse+' lượt'))
 if(x.stacks)ds.push(thuDong('Tích lực ×'+x.stacks))
 const fx=effects(x.fx).split(' • ').filter(Boolean);if(fx.length)ds.push(thuDong('Đang chịu: '+fx.join(' • ')))
 ds.push(thuDong('Chạm lại vào nó để quay về lời kể.','mo'))
 return ds.join('')
}
function thuGoiYChieu(k,x,f,s){
 if(k.secret!=null)return k.role
 const sub=k.sub,n=skillNow(k,skillRank(k,s)),m=foes[x.id]
 if(x.id==='b0'&&x.tell==='heavy'){
  if(k.i===1&&s.dual)return 'Cắt cú húc'
  if(k.i===9)return 'Giảm lực húc'
 }
 if(k.i===19&&f.previous==='guard'&&f.riposte&&s.block)return 'Phản kích +45%'
 if(k.pet)return 'Gọi quân '+n.bdur+' lượt'
 if(k.heal||sub.t==='heal')return 'Hồi '+(n.heal||n.n)+'% máu'
 switch(sub.t){
  case 'choáng':return 'Choáng '+(x.fx.resolve?0:Math.round(n.chance*(m.boss?BB.hardBoss:1)))+'%'
  case 'lock':return x.tell?(x.fx.resolve||x.protectedCast||x.fx.lock?'Chống ngắt':'Ngắt '+n.chance+'%'):'Khóa khi địch gồng'
  case 'chậm':return 'Chậm '+n.dur+' lượt'
  case 'weaken':return 'Giảm công địch'
  case 'guard':return 'Phòng thủ '+n.dur+' lượt'
  case 'bulwark':return 'Phá khiên máu'
  case 'splash':return 'Đánh lan '+n.n+'%'
  case 'vs':return sub.st.some(st=>x.fx[st])?'Đang tăng '+n.n+'%':'Đánh địch chậm'
  case 'detonate':return '+'+n.n*enemyHarm.filter(st=>x.fx[st]).length+'% từ hiệu ứng'
  case 'mana':return 'Hồi '+n.n+'% năng lượng'
  case 'chảy máu':return 'Chảy máu '+n.dur+' lượt'
  case 'cháy':return 'Đốt '+n.dur+' lượt'
  case 'nguyền':return 'Nguyền '+n.dur+' lượt'
  case 'thorn':return 'Phản '+n.n+'%'
  case 'exec':return x.hp<x.max*BB.execLife?'Kết liễu +'+n.n+'%':'Địch dưới 35% máu'
  case 'sure':return 'Chắc trúng'
  case 'ramp':return n.hits+' đòn liên tiếp'
  case 'first':return x.hp>=x.max*BB.firstLife?'Mở đòn +'+n.n+'%':'Địch từ 90% máu'
  case 'after':return f.previous==='guard'?'Phản đòn +'+n.n+'%':'Mạnh sau khi phòng thủ'
  case 'push':return m.boss?'Không đẩy trùm':'Đẩy lùi '+n.chance+'%'
 }
 return elements[k.el]||'Vật lý'
}
function thuUngChieu(tech,caster,f,s){
 const kind=bossTells[bossThreat(caster)][0]
 const shield=responseItem('guard'),item=responseItem('react')
 const parts=[thuDocThe[tech.id]?.[kind]]
 if(shield){
  const traits=[responseTrait(shield).text]
  if(s.pas.blockheal)traits.push('Thánh Thuẫn +'+s.pas.blockheal+'% máu')
  if(s.pas.blockmp)traits.push('Thánh Kiếm +'+s.pas.blockmp+' Năng lượng')
  if(shieldFocus(f))traits.push('Kim Quang Thuẫn +5 điểm %')
  parts.push({t:item===shield?'Đỡ hoặc Thánh Hộ thành công:':'Đỡ thành công:',cl:'bao'},itemName(shield)+' · '+traits.join(' · ')+'.')
 }
 parts.push({t:tech.name+' · '+tech.desc,cl:'bao'})
 if(item&&item!==shield)parts.push(itemName(item)+' · '+responseTrait(item).text+'.')
 if(tech.id==='parry'&&s.dual)parts.push('Tay trái: '+(BB.offhand[0]+s.pas.offhand)+'% đánh bồi'+(s.pas.offmana?' · Hồi Phong +'+s.pas.offmana+' Năng lượng':'')+'.')
 if(tech.id==='barrier'&&p.learn[49]&&skillGear(skills[49]))parts.push('Lôi Luân giảm phí kết ấn.')
 if(tech.id==='revenant'&&s.pas.petheal)parts.push('Hắc Nha hồi '+s.pas.petheal+' máu khi linh thú đánh trúng mục tiêu không có khiên.')
 if(tech.id==='pin'&&s.pas.guardmp)parts.push('Hoành Thương hồi '+s.pas.guardmp+'% năng lượng khi ngắt chiêu.')
 if(!tech.failScale)parts.push('Nếu không thành công, ta vẫn mất năng lượng và phải chịu cả đòn.')
 return parts
}
function thuTranDanh(){
 const f=p.fight,s=calc(),a=activePartner()
 if(!thuKe.length)thuVaoTran()
 if(f.target>=f.es.length||f.es[f.target].hp<=0)f.target=Math.max(0,f.es.findIndex(x=>x.hp>0))
 const thanh=(v,max,cl)=>'<span class="hpbar '+cl+'"><span style="width:'+clamp(v/max*100,0,100)+'%"></span></span>'
 const dich='<div class="dich n'+f.es.filter(x=>x.hp>0).length+(thuXem?' xem':'')+'">'+join(f.es,(x,i)=>x.hp<=0?'':B(thuPheArt(x)+'<b>'+(x.grade?'<em>'+x.grade+'</em> ':'')+hoa(thuTenQuai(x))+'</b>'+thanh(x.hp,x.max,'hp')+'<small>'+x.hp+'/'+x.max+'</small>'+statusRow(i,f),
  ()=>{thuXem=f.target===i?!thuXem:true;f.target=i},(i===f.target?'target':'')+(foes[x.id]?.boss?' trum':'')+'" data-unit="'+x.uid))+'</div>'
 const phe='<div class="phe"><div class="unit" data-unit="p">'+art(classes[p.c].id,'fighter')+'<b>'+esc(p.name)+'</b><small>'+p.hp+'/'+s.hp+' • '+p.mp+'/'+s.mp+'</small>'+thanh(p.hp,s.hp,'hp')+thanh(p.mp,s.mp,'mp')+statusRow('p',f)+'</div>'+
  (a?'<div class="unit" data-unit="a">'+art(a.id,'fighter')+'<b>'+esc(factionAllyName(a.id))+'</b><small> '+a.hp+'/'+maxAlly(a)+' • '+a.mp+'/'+NT.mana+'</small>'+thanh(a.hp,maxAlly(a),'hp')+thanh(a.mp,NT.mana,'mp')+statusRow('a',f)+'</div>':thuVang()?'<div class="unit vang">'+thuVang()+'</div>':'')+'</div>'
 const chain=comboView(f,s).find(c=>c.on)
 const x=f.es[f.target]
 const tech=classResponse()
 const caster=bossThreat(x)?x:f.es.find(bossThreat)
 const story=thuAction==='def'&&caster?thuUngChieu(tech,caster,f,s):thuKe.slice(0,3)
 const ke=thuXem&&x?'<div class="van ct" data-lat="ke">'+thuChiTietQuai(x,f)+'</div>'+thuLat('ke'):thuVan('ke',story,'ke')
 // Hành động: chỉ thứ ĐÃ CÓ. Ấn và bom mở từ cấp 3; kỹ năng phải đã học.
 const nenThu=f.es.some(e=>incoming(e,f).some(id=>['heavy','stack','breath','reflect','blast','bulwarkBlast','frenzyBurst','boom'].includes(id)||['rest','guard'].includes(mechs[id]?.counter)))
 const ds=[]
 const hoc=p.loadout.filter(equippedSkill).map(i=>skills[i])
 if(thuAction==='phe-tron')ds.push(...thuPheGia())
 else if(f.faction?.forced)ds.push(thuPheBoTron(f))
 else if(!thuAction){
  ds.push(B('Đánh',()=>turn(),nenThu||caster?'':'main'),hoc.length?B('Kỹ năng',()=>thuAction='kn'):p.lv>=3?B('Ấn hệ',()=>thuAction='an'):null,
   B('Vật phẩm',()=>thuAction='vp'),caster?B('Chống đòn<small>Đỡ · Né · '+tech.name+'</small>',()=>{thuXem=false;thuAction='def'},'main thuocKhang gon'):B('Phòng thủ',()=>turn('guard'),nenThu?'main':''),
   thuPheBoTron(f),B(thuXem?'Xem trận':'Xem địch',()=>thuXem=!thuXem))
 }else if(thuAction==='def'&&caster){
  const odds=defenseOdds(bossThreat(caster),f,s),cost=responseCost(s),stiff=f.fx['choáng']||f.fx['đóng băng']
  const option=(name,action,hint,disabled)=>disabled?'<button disabled class="mo thuocKhang">'+name+'<small>'+disabled+'</small></button>':
   B(name+' '+odds[action]+'%<small>'+hint+'</small>',()=>turn(action),'thuocKhang')
  ds.push(option(s.block?'Đỡ bằng khiên':'Đỡ','guard','Giảm sát thương và hồi năng lượng'),
   option('Né','evade','Né được thì đánh trả. Né hụt thì chịu cả đòn.',stiff&&'Tê cứng'),
   option(tech.name,'react',cost+' Năng lượng · '+(tech.failScale?tech.id==='sanctuary'?'Giảm 35% sát thương nếu đỡ hụt':tech.hint:'Không chặn được thì chịu cả đòn'),stiff?'Tê cứng':p.mp<cost?'Cần '+cost+' Năng lượng':''))
 }else if(thuAction==='vp'){
  for(const [i,t] of beltNames.entries())if(p.belt[i]){
   const label=(i===3?'Giải độc':t)+' ×'+p.belt[i]
   const heal='+'+potionHeal(s,f)+' máu',mp='+'+Math.ceil(s.mp*.6)+' Năng lượng'
   const effect=[heal,mp,heal+' • '+mp,'Hồi sức • Kháng +'+BT.flask+'%'][i]
   ds.push(f.faction?.ambush&&!f.turn?'<button disabled>'+label+'<small>Chưa lấy được thuốc</small></button>':B(label+'<small>'+(f.pots>=BB.potFight?'Hết lượt uống':effect)+'</small>',()=>turn('pot',i),'thuocKhang'))
  }
  if(p.lv>=3&&p.bombs>0)ds.push(B('Ném Hỏa Lôi <small>×'+p.bombs+'</small>',()=>turn('bomb')))
 }else if(thuAction==='kn'){
  const m=foes[x.id]
  for(const k of hoc){
   const cost=manaCost(k,f,s),el=converted(f,s,k,k.el)
   const finish=chain?.next===k.i&&chain.step===chain.seq.length-1
   const scale=elementScale(s,x,el,finish)
   const hint=!(k.pow||k.min)?'':x.shield?(el===m.weak||finish&&comboEffect(comboById[chain.id],s)==='break'?'Phá khiên':'Bị chặn'):!scale?'Miễn':scale<1?'Kháng':el===m.weak?'Điểm yếu':scale>1?'Yếu hệ':''
   const why=f.cd[k.i]?'Chờ '+f.cd[k.i]+' lượt':k.dual&&!s.dual?'Cần hai vũ khí':p.mp<cost?'Thiếu '+(cost-p.mp)+' Năng lượng':k.effect==='offering'&&!f.heroArc?.souls?'Chưa có hồn':k.effect==='shell'&&p.hp<=Math.ceil(s.hp*.1)?'Thiếu máu':''
   const label=skillName(k.i)+'<small>'+(why||cost+' Năng lượng · '+(linkReady(f,k.i)?.tag||hint||thuGoiYChieu(k,x,f,s)))+'</small>'
   ds.push(why?'<button disabled class="mo thuocKhang">'+label+'</button>':B(label,()=>turn('skill',k.i),'thuocKhang'+(chain?.next===k.i?' main':'')))
  }
  if(p.lv>=3)ds.push(B('Ấn hệ',()=>thuAction='an'))
 }else if(thuAction==='an'){
  const m=foes[x.id]
  if(p.lv>=3)for(const [i,el] of elements.entries()){
   const hint=i!==m.weak?'':mechs[x.tell]?.counter==='seal'?' • Có thể ngắt':x.tell==='heal'?' • Ngắt hút':x.shield?' • Phá khiên':' • Yếu hệ'
   ds.push(B('Ấn '+el+' <small>'+sealCost(s)+' Năng lượng'+hint+'</small>',()=>turn('seal',i),p.mp<sealCost(s)?'mo':i===m.weak?'main':''))
  }
 }
 if(thuAction)ds.push(B('Quay lại',()=>thuAction='','lui'))
 const alive=f.es.filter(e=>e.hp>0)
 const forecast=alive.map(e=>{
  const id=bossThreat(e)
  const counter=!!mechs[e.tell]?.counter
  const cue=id&&!counter?thuDauHieu(e,id)+' ':''
  const direction=id&&!counter?{line:'Đánh thẳng',wave:'Đánh diện rộng',magic:'Phép'}[bossTells[id][0]]:''
  const text=cue+forecastHit(e,f,s)+(direction?' · '+direction:'')
  if(!text)return ''
  return counter?thuTenQuai(e)+' sắp tung '+text:!cue&&alive.length>1?thuTenQuai(e)+': '+text:text
 }).filter(Boolean).join(' • ')
 const next=f.faction?.forced?'':forecast?'<div class="duBao">'+forecast+'</div>':!thuXem&&alive.length===1?'<div class="donThuong">'+forecastAttack(x,f,s)+'</div>':''
 const chuoi=chain?'<div class="chuoi">Tiếp: '+skills[chain.next].name+' · '+chain.left+' lượt · '+chain.effect+'</div>':''
 return {tran:true,cl:'tran',noi:maps[p.map].name+' <small>lượt '+(f.turn+1)+'</small>',chinh:'<div class="tranThan'+(thuAction?' moLenh':'')+'">'+dich+phe+next+chuoi+ke+'</div>',chon:ds,khoa:'tran'+thuAction,them:true}
}

// ═════════ BẢNG CHỨC NĂNG (thay vào vùng chính) ═════════
let thuMacLoi=''
const thuO9=[[0,'Tay phải'],[3,'Tay trái'],[2,'Mũ'],[7,'Vòng cổ'],[1,'Áo giáp'],[10,'Áo choàng'],[5,'Găng tay'],[6,'Nhẫn'],[9,'Quần'],[11,'Nhẫn thứ hai'],[4,'Giày'],[8,'Đai lưng']]
const thuViTri=i=>thuO9.find(([j])=>j===Number(i))?.[1]
const thuNetDo=[
 'M5 16 17 4l4-1-1 4L8 19M4 13l7 7m-8 1 4-4',
 'M8 3 2 7l3 5 2-1v10h10V11l2 1 3-5-6-4q-4 6-8 0Z',
 'M4 12a8 8 0 0 1 16 0v8l-5 1v-6l4-2H5l4 2v6l-5-1zM12 3v7',
 'M12 2 4 5v7q0 6 8 10 8-4 8-10V5zM12 6v11',
 'M4 3h9v10l7 3 1 4H4zM4 7h9',
 'M6 20v-4L3 9l2-1 3 4V5l2-1 1 5V3h3v6l2-5 2 1-1 7 2-3 2 1-4 6v4ZM6 16h11',
 'M8 5l2-2h4l2 2-4 4zM9 8a7 7 0 1 0 6 0',
 'M3 4q0 10 9 12 9-2 9-12m-9 10 3 4-3 4-3-4z',
 'M8 9H2v6h6m8 0h6V9h-6M8 7h8v10H8zM12 12h4',
 'M6 3h12l1 18h-5l-2-11-2 11H5zM6 7h12',
 'M8 3h8l4 18H4zM8 3q4 5 8 0M12 7v14',
 'M8 5l2-2h4l2 2-4 4zM9 8a7 7 0 1 0 6 0'
]
const thuTenDo=a=>esc(isGear(a)&&!a.known?baseOf(a).name:itemName(a))
function thuTrangBi(o){
 const s=calc()
 const dolls=join(thuO9,([i,label])=>{
  const item=p.eq[i],hands=i===3&&p.eq[0]&&isTwoHand(baseOf(p.eq[0]))
  const empty=hands?(baseOf(p.eq[0]).t===6&&p.c===4?'Chờ ống tên':'Đang bận'):'Trống'
  const kind=item&&(i===0||i===3)?' · '+types[baseOf(item).t]:''
  const text='<span><small>'+label+(item&&!item.dur?' · Hỏng':kind)+'</small><b>'+(item?thuTenDo(item):empty)+'</b></span>'
  const icon='<svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true"><path d="'+thuNetDo[i]+'"/></svg>'
  return '<div class="viTri">'+(item?o(item,'mac',i).replace('</button>',text+'</button>'):'<div class="trong">'+icon+text+'</div>')+'</div>'
 })
 const stats=[['Công',s.atk],['Giáp',s.def],['Chí mạng',s.crit+'%'],['Né',dodge(s,p.fight?.L||p.lv)+'%']]
 const sent=thuTin.filter(([s])=>s.startsWith('Hành trang đầy')).length
 const header=sent&&p.box.length?'<div class="guiRuong" role="status">Không đủ ô liền. Đã gửi vào rương riêng: '+p.box.slice(-sent).map(thuTenDo).join(', ')+'.</div>':
  '<div class="chuNhan"><b>'+esc(p.name)+'</b> · '+(p.activeClass||classes[p.c].name)+' · Đang dùng '+Object.keys(p.eq).length+'/'+thuO9.length+' món</div>'
 return '<div class="trangBi">'+header+
  '<div class="bupBe">'+thuHinhGiua()+dolls+'</div>'+
  '<div class="tomTat">'+join(stats,([k,v])=>'<span>'+k+'<b>'+v+'</b></span>')+'</div></div>'
}
function thuDongDo(x){
 if(isGear(x))return itemCard(x).replace(/^<span class="card">/,'').replace(/<\/span>$/,'').replace(/<span class="/g,'<span data-o class="')
 const t=detail(x).split(' • ')
 return thuDong(t[0],'nm',itemColor(x))+thuDong(t.slice(1).join(' • '))+(/^[gr]\d+$/.test(x.id)?thuDong('Khảm được vào món đồ còn lỗ trống. Đã khảm thì không gỡ ra được.','ty'):'')
}
function thuSoSanh(x,slot=baseOf(x).slot){
 const b=baseOf(x)
 if(b.t===15)return ''
 if(slot===3){
  const why=offhandWhy(p.c,b,p.eq[0]&&baseOf(p.eq[0]))
  if(why)return thuDong(why,'no')
 }
 const eq={...p.eq,[slot]:x}
 if(!slot&&eq[3]&&offhandWhy(p.c,baseOf(eq[3]),b))delete eq[3]
 const a=calc(),z=calc(eq),level=p.fight?.L||p.lv
 const compare=(label,v,w)=>v===w?'':thuDong(label+' '+v+' → '+w,w>v?'on':'no')
 const shifts=join(Object.keys(p.learn),id=>{
  const k=skills[id]
  if(k.gear==null||skillGear(k)===skillGear(k,eq))return ''
  return skillGear(k,eq)?thuDong('Bật '+k.name,'on'):thuDong('Mất '+k.name,'no')
 })
 const lost=p.eq[3]&&!eq[3]?thuDong('Phải tháo tay trái: '+thuTenDo(p.eq[3]),'no'):''
 return lost+shifts+compare('Công',a.atk,z.atk)+join(p.loadout,i=>{
  const k=skills[i]
  if(k.dual&&a.dual!==z.dual)return thuDong((z.dual?'Dùng được ':'Không dùng được ')+k.name,z.dual?'on':'no')
  if(k.dual&&!z.dual||!k.min&&!k.pow)return ''
  return compare(skillName(i)+' (đòn đầu)',skillBase(k,a,skillRank(k,a)),skillBase(k,z,skillRank(k,z)))
 })+compare('Máu',a.hp,z.hp)+compare('Chí mạng %',a.crit,z.crit)+
  compare('Chặn %',a.block,z.block)+compare('Né %',dodge(a,level),dodge(z,level))+
  compare('Giảm vật lý %',Math.round(100*armorReduction(a,level)),Math.round(100*armorReduction(z,level)))+
  join(elements,(name,i)=>compare('Kháng '+name+' %',a.res[i],z.res[i]))
}
const thuDong1=()=>B('Đóng bảng',()=>{panel='';thuDv='';thuSel=null;thuKham=false},'lui')
function thuBangTui(){
 const town=inTown(),tabs=[['tui','Hành trang '+p.bag.length],['kho','Kho chung '+stash.length+'/'+capacity()],['ruong','Rương riêng '+p.box.length]]
 const head=thuTabCon('tui',tabs),tab=thuTab.tui,ds=tab==='kho'?stash:tab==='ruong'?p.box:p.bag
 let s=thuSel;if(s&&!(s.k==='mac'?p.eq[s.i]:s.k===tab&&ds[s.i])){s=thuSel=null;thuKham=false}
 const x=s?(s.k==='mac'?p.eq[s.i]:ds[s.i]):null
 const o=(a,k,i)=>{
  const on=s&&s.k===k&&String(s.i)===String(i)
  return thuONut(thuArtDo(a,''),()=>{thuSel=on?null:{k,i};thuKham=false;thuMacLoi=''},on,itemColor(a))
   .replace('<button','<button aria-label="'+(k==='mac'?thuViTri(i)+' · ':'')+thuTenDo(a)+'"')
 }
 const spots=tab==='tui'?layout(ds):[]
 const grid=tab==='tui'&&!spots.some(t=>Math.floor(t.k/10)+t.h>4)
 const items=join(ds,(a,i)=>{
  const btn=o(a,tab,i)
  if(!grid)return btn
  const {k,w,h}=spots[i]
  return btn.replace('style="','style="grid-area:'+(1+Math.floor(k/10))+'/'+(1+k%10)+'/span '+h+'/span '+w+';')
 })
 const occupied=spots.reduce((total,t)=>total+t.w*t.h,0)
 const inventory='<div class="luoi '+(grid?'hanhTrang':'khoDo')+'" '+(grid?'':'data-lat="tui"')+'>'+
  (items||(grid?'':'<p class="mo">Chưa có vật phẩm</p>'))+'</div>'
 const compare=x&&s.k!=='mac'&&isGear(x)&&x.known&&baseOf(x).t!==15
 const left=compare&&tab==='tui'&&baseOf(x).slot===0&&!offhandWhy(p.c,baseOf(x),p.eq[0]&&baseOf(p.eq[0]))
 const slot=compare&&(left&&s.left?3:baseOf(x).slot),worn=compare&&p.eq[slot]
 const doi=compare?thuSoSanh(x,slot):''
 const state=s?.k==='mac'?'Đang dùng · '+thuViTri(s.i)+' · '+types[baseOf(x).t]:compare?thuViTri(slot)+' · '+(worn?'Thay '+thuTenDo(worn):'Ô trống'):isGear(x)&&!x.known?'Chưa nhận diện':'Vật phẩm'
 const crest=x?.known&&x.set?art(x.set,'huyHieu'):''
 const info=x?'<div class="monDaChon">'+art(x.unique||x.word||x.id,'mauDo')+crest+
  '<div><b style="color:'+itemColor(x)+'">'+thuTenDo(x)+'</b>'+
  '<small>'+state+'</small></div>'+
  B('Quay lại',()=>{thuSel=null;thuKham=false},'lui')+'</div>'+
  thuChiTiet((thuMacLoi?thuDong(thuMacLoi,'no'):'')+doi+thuDongDo(x).replace(/^<span data-o class="nm"[^>]*>.*?<\/span>/,'')+(p.fight?thuDong('Hết trận mới thay đồ được.','mo'):'')):''
 const binh=!x&&tab==='tui'&&!p.fight
 const chon=[]
 if(x&&!p.fight){
  const i=s.i
  if(s.k==='mac')chon.push(B('Tháo ra',()=>{unequip(i);thuSel=null},'main'))
  else if(tab!=='tui')chon.push(B('Lấy về hành trang',()=>{
   if(!fitsBag(x)){thuMacLoi='Hành trang không đủ ô liền. Món này vẫn ở '+(tab==='kho'?'Kho chung.':'Rương riêng.');return}
   give(ds.splice(i,1)[0]);thuSel=null
  },'main'))
  else if(thuKham){
   p.bag.forEach((y,j)=>{if(/^([gr])\d+$/.test(y.id)&&p.bag.findIndex(a=>a.id===y.id)===j){
    const result=socketPreview(x,y.id)
    chon.push(B(materials[y.id].name+'<small>'+result+'</small>',()=>{
     if(!confirm('Khảm '+materials[y.id].name+' vào '+itemName(x)+'? '+result+'. Không gỡ lại được.'))return
     socket(i,j);thuSel=null;thuKham=false
    }))
   }})
   chon.push(B('Thôi không khảm',()=>thuKham=false,'lui'))
  }else{
   if(isGear(x)&&!x.known)chon.push(B('Nhận diện <small>còn '+p.scroll+' cuộn</small>',()=>{if(p.scroll){p.scroll--;x.known=true}},'main'))
   else if(isGear(x)&&baseOf(x).t!==15){
    // Lắp không được thì món ở nguyên trong túi và câu báo của engine hiện ngay đầu ô chi tiết.
    const mac=left=>{equip(i,false,left);if(p.bag[i]===x)thuMacLoi=p.log[0][0];else{thuSel=null;thuMacLoi=''}}
    chon.push(B(left?'Cầm '+thuViTri(slot).toLowerCase():'Trang bị',()=>mac(!!(left&&s.left)),'main'))
    if(left)chon.push(B('So '+(s.left?'tay phải':'tay trái'),()=>{s.left=!s.left;thuTrang.ct=0}))
    if(x.sockets.includes(null)&&p.bag.some(y=>/^([gr])\d+$/.test(y.id)))chon.push(B('Khảm',()=>thuKham=true))
    if(p.merc)chon.push(B('Giao cho lính',()=>{equip(i,true);thuSel=null}))
   }
   if(town)chon.push(B('Bán <small>'+sellPrice(x)+' vàng</small>',()=>{p.gold+=sellPrice(x);p.bag.splice(i,1);thuSel=null}),
    B('Gửi vào kho chung',()=>{if(stash.length>=capacity()){thuMacLoi='Kho chung đã đầy.';return}stash.push(...p.bag.splice(i,1));thuSel=null}))
   chon.push(B('Cất vào rương riêng',()=>{p.box.push(...p.bag.splice(i,1));thuSel=null}))
  }
 }
 const khoa='tui'+tab+(s?s.k+s.i:'')+thuKham
 const html='<div class="bang tui'+(x?' dangXem':'')+'">'+
  (x?info+thuVungChon(chon,khoa):tab==='tui'?thuTrangBi(o):'')+
  '<div class="chonKho">'+head+(grid?'<small>'+occupied+'/40 ô</small>':thuLat('tui'))+'</div>'+inventory+
  (binh?thuBinh():'')+'</div>'
 return {chinh:html,chon:x?[]:[thuDong1()],binh,khoa}
}
function thuBangKyNang(){
 const head=thuTabCon('kn',skillTabs()),ds=branchSkills(thuTab.kn)
 const pickSkill=i=>{
  thuTab.kn=skills[i].secret!=null?3:Math.floor(i/9)%3
  thuSel={k:'kn',i};thuTrang.ct=0
 }
 if(thuSel?.k!=='kn'||!ds.some(k=>k.i===thuSel.i))pickSkill((ds.find(k=>equippedSkill(k.i))||ds[0]).i)
 const i=thuSel.i,k=skills[i],n=p.learn[i]||0,pos=p.loadout.indexOf(i)
 const kit='<div class="nhan">Mang vào trận · '+p.loadout.length+'/3 <b>'+p.kp+' điểm</b></div><div class="boChieu">'+
  seq(skillSlots,j=>p.loadout[j]==null?'<span>Ô '+(j+1)+'</span>':B(skillName(p.loadout[j]),()=>pickSkill(p.loadout[j]),pos===j?'active':'')).join('')+'</div>'
 const group=(passive,label)=>'<div class="nhan">'+label+'</div><div class="luoiKn">'+join(ds.filter(x=>!!x.passive===passive),x=>{
  const m=p.learn[x.i],slot=p.loadout.indexOf(x.i)
  const tag=m?(slot>=0?'Ô '+(slot+1)+' · ':'')+'Bậc '+m+(canLearn(x.i)?' ↑':''):p.lv<x.level?'Cấp '+x.level:'Chưa học'
  return B('<b>'+skillName(x.i)+'</b><small>'+tag+'</small>',()=>pickSkill(x.i),(x.i===i?'active ':'')+(m?'daHoc':p.lv<x.level?'mo':''))
 })+'</div>'
 const details=join(skillInfo(k,calc()),([t,cl])=>thuDong(t+(t.startsWith('Kinh nghiệm chiêu')?'<progress aria-label="Kinh nghiệm chiêu" value="'+(p.mastery[i]||0)+'" max="'+masteryNeed(n)+'"></progress>':''),cl))
 const html='<div class="bang kn">'+kit+head+group(false,'Chủ động')+group(true,'Nội tại · tự kích hoạt')+thuChiTiet(details)+'</div>'
 const cancel=B('Hủy',()=>pickSkill(i),'lui')
 let chon=[]
 if(p.fight){
  if(pos>=0)chon.push(B('Dùng chiêu',()=>{panel='';turn('skill',i)},'main'))
 }else if(thuSel.swap){
  chon=p.loadout.map((id,j)=>B('Thay '+skillName(id),()=>{slotSkill(i,j);pickSkill(i)}))
  chon.push(cancel)
 }else if(thuSel.refund){
  chon=[B((fusionOf(i)?'Về bậc 1 · +'+(n-1)+' điểm':'Quên '+k.name+' · +'+n+' điểm')+'<small>Mất kinh nghiệm chiêu</small>',()=>{refundSkill(i);pickSkill(i)}),cancel]
 }else{
  if(canLearn(i))chon.push(B(n?'Nâng lên '+(n+1):'Học · 1 điểm',()=>learn(i),'main'))
  if(n&&!k.passive){
   if(pos>=0)chon.push(B('Bỏ khỏi ô chiêu',()=>slotSkill(null,pos)))
   else if(p.loadout.length<skillSlots)chon.push(B('Đưa vào ô chiêu',()=>slotSkill(i)))
   else chon.push(B('Thay chiêu',()=>thuSel.swap=true))
  }
  if(n>Number(!!fusionOf(i))&&atBell())chon.push(B('Hoàn điểm',()=>thuSel.refund=true))
  if(fusionSource()!=null)chon.push(B(p.nt.record.branch?'Hợp chiêu':'Lớp ẩn',()=>{thuTrang.khac=0;openPanel('Đồng hành')}))
 }
 return {chinh:html,khoa:'kn'+i,chon:[...chon,thuDong1()]}
}
const thuChiSo=[
 'Sức quyết định đòn đánh của Cuồng Chiến và Thánh Kỵ Sĩ: cứ 2 điểm thêm 1 công. Vũ khí và giáp nặng đòi đủ Sức gốc mới dùng được.',
 'Nhanh nhẹn giúp né, đánh trúng và chí mạng: mỗi điểm thêm 3 chính xác, 1 thể lực; cứ 3 điểm thêm 1% chí mạng. Với Xạ Thủ, cứ 2 điểm còn thêm 1 công.',
 'Thể chất là sức chịu đựng: mỗi điểm thêm 4 máu và 1 thể lực; cứ 18 điểm thì mỗi lượt tự hồi thêm 1 máu.',
 'Linh lực quyết định năng lượng tối đa: mỗi điểm thêm 3 năng lượng. Với Pháp Sư và Tử Linh Sư, cứ 2 điểm còn thêm 1 công.'
]
function thuBangNhanVat(){
 const s=calc(),level=p.fight?.L||p.lv,a=companion(),tabs=[['cs','Chỉ số'],['cd','Chiến đấu'],['dt','Đặc tính'],['ht','Huyết Tế']]
 tabs.push(['dc','Đi cùng'])
 const head=thuTabCon('nv',tabs),tab=thuTab.nv,chon=[]
 let than
 if(tab==='cs'){
  if(thuSel?.k!=='cs')thuSel={k:'cs',i:0}
  const i=thuSel.i
  than='<p class="nhan"><b>'+esc(p.name)+'</b> • '+(p.activeClass||classes[p.c].name)+' cấp '+p.lv+' • kinh nghiệm '+p.xp+'/'+needed()+'</p>'+
   '<div class="luoi4">'+join(stats,(n,j)=>B('<b>'+n+' '+s.a[j]+'</b><small>gốc '+p.stats[j]+'</small>',()=>thuSel={k:'cs',i:j},'o chu'+(j===i?' active':'')))+'</div>'+
   '<p class="nhan">'+(p.ap?'Còn '+p.ap+' điểm chưa cộng.':'Lên cấp sẽ có thêm 5 điểm để cộng.')+'</p>'+
   thuChiTiet(thuDong(stats[i]+' '+s.a[i]+' (gốc '+p.stats[i]+')','nm')+thuDong(thuChiSo[i]))
  if(p.ap)chon.push(B('Cộng 1 điểm vào '+stats[i],()=>{p.ap--;p.stats[i]++},'main'))
 }else if(tab==='cd'){
  than='<div class="dongs" data-lat="nv">'+[['Công',s.atk],['Giáp',s.def],['Đánh trúng • cấp '+level,accuracy(s,level)+'%'],['Né cận chiến • cấp '+level,dodge(s,level)+'%'],['Giảm sát thương vật lý',Math.round(armorReduction(s,level)*100)+'%'],['Đánh kép',Math.min(BT.echoCap,s.mods[22])+'%'],['Chặn',s.block+'%'],['Chí mạng',Math.floor(s.crit)+'%'],['Máu tối đa',s.hp],['Năng lượng tối đa',s.mp],['Thể lực',p.sp+'/'+s.sp],['Hồi máu mỗi lượt',s.regen],['Hút máu',s.life+'%'],['Hút năng lượng',s.mana+'%'],['Tìm đồ',s.mf+'%'],...elements.map((v,i)=>['Kháng '+v,s.res[i]+'%'])].map(([a,b])=>'<p data-o class="cap"><span>'+a+'</span><b>'+b+'</b></p>').join('')+
   join(Object.entries(s.groups),([id,n])=>'<p data-o class="cap"><span style="color:'+itemTones.set+'">'+esc(setById[id].name)+'</span><b>'+n+'/'+setById[id].parts.length+' món</b></p>')+'</div>'+thuLat('nv')
 }else if(tab==='dt'){
  const ds=[...p.traits,...traits.slice(16).map(t=>traits.indexOf(t)).filter(i=>!p.traits.includes(i))]
  if(thuSel?.k!=='dt'||!ds.includes(thuSel.i))thuSel={k:'dt',i:ds[0]}
  const i=thuSel.i,t=traits[i],co=p.traits.includes(i)
  than='<p class="nhan">Điểm đặc tính: '+p.tp+'</p><div class="luoiChu" data-lat="nv">'+join(ds,j=>thuONut('<b>'+traits[j].name+'</b>',()=>thuSel={k:'dt',i:j},j===i,'','chu'+(p.traits.includes(j)?' co':' mo')))+'</div>'+thuLat('nv')+
   thuChiTiet(thuDong(t.name,'nm')+thuDong(stats[t.up]+' +'+t.amount+' • '+stats[t.down]+' −2')+thuDong(co?'Đã có.':'Cần xong '+t.req+' việc, hoặc '+(i-12)+' thành tựu'+(t.parent?' • phải có '+traits[t.parent].name+' trước':'')+'.',co?'on':'ty'))
  if(!co&&p.tp)chon.push(B('Học '+t.name,()=>train(i),'main'))
 }else if(tab==='ht'){
  const [n,m]=elapsed()
  than=thuVan('nv',['Quái gom sinh lực của người chết về chín tòa tháp. Người ta gọi việc ấy là Huyết Tế. Nó càng đầy thì quái ngoài trấn càng mạnh.',
   {t:bloodText()+' • tốc độ gom '+(p.nt.closed?0:bloodRate())+'% • đã phá '+p.nt.cores.length+'/9 lõi tháp',cl:'them1'},
   {t:'Mỗi lần ta chết cộng '+NT.death+' điểm. Mỗi '+NT.step+' điểm tăng '+NT.perStep*100+'% máu và công địch.',cl:'them1'},
   {t:checkpoint?'Từ lần lưu gần nhất ở '+bellName(checkpoint.p)+': '+n+' trận, '+m+' phút chưa được giữ lại.':'Ta chưa lưu game lần nào.',cl:'them1'}])
 }else{
  than=thuTrangDai('dc',(p.fight?line(thuVang()||ntBattle(p.fight)):ntPanel())+(p.merc?line('Lính • '+p.merc.hp+'/'+mercMax()+(p.c===1?' • Pháp Sư đứng sau lính: lính nhiều máu hơn '+Math.round((HO_PHAP.life-1)*100)+'% và đỡ thay 2 trong 3 đòn thường':'')):'')+(p.c===2?line(p.xac?'Xác đang giữ • '+xacTen(p.xac)+' • vật triệu hồi đánh '+Math.round(xacSuc()*100)+'% sức':'Chưa giữ xác nào. Hạ địch thì ta giữ lại xác mạnh nhất để gọi lên.'):''))
  if(p.c===2&&!p.fight){if(p.xacNguoi)chon.push(B('Lấy xác '+p.xacNguoi.name+' • Đồng Tế Minh sẽ ghét',()=>xacLay()));if(p.xac)chon.push(B('Bỏ xác đang giữ',()=>xacBo()))}
 }
 chon.push(thuDong1())
 return {chinh:'<div class="bang nv">'+head+than+'</div>',chon,khoa:'nv'+tab+(thuSel?.i??'')}
}
function thuDiLamViec(q){
 if(!q||p.realm||p.fight||p.den!==null)return ''
 const gap=p.quests[q.i]!==1,noi=gap?q.a*5:q.m
 if(!canGo(noi))return ''
 const n=npcs.find(n=>n.id===q.npc)
 const label=gap?'Gặp '+n.name:noi===p.map?'Trở lại '+maps[noi].name:'Đi tới '+maps[noi].name
 return B(label,()=>{
  panel=''
  if(p.map===0&&noi===1&&thuChuaLuu()){thuVe('do');thuHoi=true;return}
  if(noi!==p.map){travel(noi);thuVe('ben')}
  if(!gap||p.map!==noi)return
  if(!q.a)thuVe('onlam')
  else{person=n.i;dialog=0;openPanel('Đối thoại')}
 },'main')
}
function thuBangNhiemVu(){
 const ds=campaignQuests.filter(q=>p.quests[q.i]||available(q)&&canGo(q.m))
 const tiep=ds.find(q=>!q.side&&p.quests[q.i]!==3)
 ds.sort((a,b)=>[2,1,0,3][p.quests[a.i]]-[2,1,0,3][p.quests[b.i]])
 const html=line(storyGoal(p))+join(ds,q=>{
  const v=p.quests[q.i],n=npcs.find(n=>n.id===q.npc)
  return row(H(q.name)+line(['Chưa nhận','Đang làm','Chờ báo','Đã xong'][v]+' • '+n.name+' • '+maps[q.a*5].name)+
   line(choiceNote(q.i)||thuViec[q.i]?.ghi[v]||(v>=2?q.text:coreQuests.includes(q.i)?q.objective+' rồi phá lõi.':q.objective))+
   line(q.xp*(p.diff+1)+' kinh nghiệm • '+q.gold+' vàng'))
 })
 return {chinh:thuTrangDai('qv',html+ntJournal()),chon:[thuDiLamViec(tiep),B('Bản đồ',()=>thuMoBang('Bản đồ')),thuDong1()],khoa:'qv'}
}
function thuBangBanDo(){
 const m=maps[p.map],a=thuSel?.k==='bd'?thuSel.i:m.act
 const tabs=join(bible.acts,([name],i)=>B(name,()=>thuSel={k:'bd',i},i===a?'active':''))
 const di=!p.realm&&p.den===null&&!p.fight
 const html=join(maps.slice(a*5,a*5+5),x=>{
  const day=x.i===p.map,mo=canGo(x.i)
  const text=day?'Đang ở đây':!mo?'Chưa mở':x.z?'Cấp '+(x.level+p.diff*BT.areaStep):'Trấn'
  return B('<b>'+x.name+'</b><small>'+text+'</small>',()=>{
   if(di&&mo&&!day){travel(x.i);panel='';thuVe('ben')}
  },'o hang'+(day?' active':!mo||!di?' mo':''))
 })
 const chon=[thuDong1()]
 if(di&&atBell())chon.unshift(B('Các hầm',()=>openPanel('Hầm')))
 if(p.den!==null&&!p.fight)chon.unshift(B('Rời hầm',()=>{walk();panel=''}))
 return {chinh:'<div class="bang bd"><div class="vung">'+tabs+'</div><div class="dsViec">'+html+'</div>'+
  line(p.fight?'Không thể đi giữa trận.':p.realm?'Rời Giới Vô Tận trước khi đổi vùng.':'Báo xong việc chính để mở đường. Chạm địa danh để đi.')+'</div>',chon,khoa:'bd'}
}

function thuBangNhatKy(){
 const head=thuTabCon('nk',[['ghi','Ghi chép'],['tc','Tuỳ chọn']],thuLat('nk'))
 if(thuTab.nk==='tc')return {chinh:'<div class="bang nk">'+head+thuVan('nk',['Chỉ lưu game tại điểm lưu. Game không tự lưu; nếu rời đi trước khi lưu, ta sẽ mất quãng đường vừa qua.'])+'</div>',khoa:'nktc',
  chon:[B('Tạm dừng',()=>{panel='';navigate('Tạm dừng')}),B(muted?'Bật âm':'Tắt âm',toggleSound),B('Hành trình',()=>openPanel('Hành trình')),thuDong1()]}
 const ds=p.log.filter(([s])=>!thuLoreCu(s)).slice(0,60)
 return {chinh:'<div class="bang nk">'+head+'<div class="dongs" data-lat="nk">'+(join(ds,([s,c])=>'<p data-o style="color:'+c+'">'+esc(thuSach(s))+'</p>')||'<p data-o class="mo">Chưa có gì để ghi.</p>')+'</div></div>',chon:[thuDong1()],khoa:'nk'}
}
// Quầy Bắc Thần: lưới hàng + ô chi tiết cố định, mua ngay tại chỗ.
function thuBangThanhToan(gia,fn){
 const g0=p.gold
 pay(gia,fn)
 thuLoi=''
 thuNhac=p.gold===g0&&g0<gia?thuSach('Thiếu vàng.'):''
}
function thuBangMuaTay(type){
 const gia=fights(2),g0=p.gold,hopLe=inTown()&&p.c===0&&[1,10].includes(type)&&p.eq[0]&&!isTwoHand(baseOf(p.eq[0]))&&p.stats[0]>=bases[type].req
 buyOffhand(type)
 thuLoi=''
 thuNhac=hopLe&&g0<gia?thuSach('Thiếu vàng.'):''
}
function thuBangHang(){
 if(Date.now()>p.until)refresh()
 const ten=['Hồi Huyết Đan','Hồi Khí Đan','Toàn Hồi Đan','Giải Độc Đan'],ta=['Hồi '+Math.round(BB.potHeal*100)+'% máu tối đa.','Hồi 60% năng lượng.','Hồi '+Math.round(BB.potHeal*100)+'% máu và 60% năng lượng.','Giải trạng thái có hại, hồi đầy thể lực. Trong trận, tăng '+BT.flask+'% kháng bốn hệ trong '+BT.duration+' lượt.']
 const potion=potionPrice(),scroll=fights(.3),bomb=fights(1)
 const ds=[...[0,1,2,3].map(i=>({o:'<i class="lo b'+i+'"></i>',ten:ten[i],ta:ta[i]+' Đang có '+p.belt[i]+'.',gia:potion,mua:()=>p.belt[i]++})),
  {o:'<i class="lo cuon"></i>',ten:'Giám Định Phù',ta:'Mở một món đồ chưa rõ dòng. Đang có '+p.scroll+'.',gia:scroll,mua:()=>p.scroll++},
  ...(p.lv>=3?[{o:'<i class="lo bom"></i>',ten:'Hỏa Lôi',ta:'Ném trong trận, nổ trúng mọi con quái. Đang có '+p.bombs+'.',gia:bomb,mua:()=>p.bombs++}]:[]),
  ...jewels.map(x=>({x:{id:x.id},gia:price(x),mua:()=>give({id:x.id})})),
  ...factionStock().map(id=>({x:{id},gia:price({id}),mua:()=>give({id})})),
  ...p.shop.map((x,i)=>({x,gia:price(x),mua:()=>give(p.shop.splice(i,1)[0])}))]
 ds.forEach(d=>d.gia=factionShopPrice(d.gia))
 if(thuSel?.k!=='hang'||!ds[thuSel.i])thuSel={k:'hang',i:0}
 const d=ds[thuSel.i]
 const html='<div class="bang bHang"><div class="tabCon"><b>'+(factionOwner()==='self'?'Doanh trại':factionHouses[factionOwner()].shop)+'</b><em>Ta có '+p.gold+' vàng '+thuLat('hang')+'</em></div><div class="luoi" data-lat="hang">'+join(ds,(a,i)=>thuONut(a.x?art(a.x.unique||a.x.word||a.x.id,''):a.o,()=>thuSel={k:'hang',i},i===thuSel.i,a.x?itemColor(a.x):'#b9ad98'))+'</div>'+
  thuChiTiet((d.x?thuDongDo(d.x):thuDong(d.ten,'nm')+thuDong(d.ta))+thuDong('Giá '+d.gia+' vàng',p.gold<d.gia?'no':'ty'))+(thuNhac?thuVan('hangLoi',[thuNhac]):'')+'</div>'
 return {chinh:html,khoa:'hang',chon:[B('Mua <small>'+d.gia+' vàng</small>',()=>thuBangThanhToan(d.gia,d.mua),'main'),B('Bán đồ trong túi',()=>{thuDv='';panel='Hành trang';thuTab.tui='tui';thuSel=null}),thuDong1()]}
}
// Lò rèn: lưới đồ đang mặc + ô chi tiết cố định.
function thuBangLo(){
 const eq=Object.entries(p.eq),v=repairPrice(eq.map(([,x])=>x))
 const offhand=fights(2)
 if(thuSel?.k!=='lo'||!p.eq[thuSel.i])thuSel=eq.length?{k:'lo',i:eq[0][0]}:null
 const x=thuSel?p.eq[thuSel.i]:null
 const html='<div class="bang bLo"><div class="tabCon"><b>Chú Khí Phường</b><em>Ta có '+p.gold+' vàng '+thuLat('lo')+'</em></div><div class="luoi" data-lat="lo">'+(join(eq,([i,a])=>thuONut(art(a.unique||a.word||a.id,''),()=>thuSel={k:'lo',i},thuSel&&String(thuSel.i)===String(i),itemColor(a)))||'<p data-o class="mo">Ta không mặc món nào để sửa.</p>')+'</div>'+
  thuChiTiet(x?thuDongDo(x):thuDong('Chỉ sửa và rèn đồ đang mặc.','mo'))+(thuNhac?thuVan('loLoi',[thuNhac]):'')+'</div>'
 return {chinh:html,khoa:'lo',chon:[v?B('Sửa hết đồ đang mặc <small>'+v+' vàng</small>',()=>thuBangThanhToan(v,()=>eq.forEach(([,x])=>x.dur=40)),'main'):null,
 x&&x.power<30?B('Rèn +1 công <small>'+forgePrice(x)+' vàng</small>',()=>thuBangThanhToan(forgePrice(x),()=>x.power++)):null,...(p.c===0?[B('Tay trái • Phủ • '+offhand+' vàng',()=>thuBangMuaTay(1)),B('Khiên • '+offhand+' vàng',()=>thuBangMuaTay(10))]:[]),B('Chế tác',()=>{thuDv='';openPanel('Chế tác')}),B('Thôi không sửa nữa',()=>{thuDv='';thuSel=null},'lui')]}
}
function thuVang(){
 const a=companion()
 if(a?.trip)return actorNames[a.id]+' đang đi việc riêng, sẽ về sau '+a.trip+' trận.'
 if(a?.dead)return actorNames[a.id]+' đã ngã xuống, đang chờ hồi sinh.'
 return p.nt.lost?actorNames[p.nt.lost]+' đã tử trận.':''
}
function thuDuongXa(){
 return bellHud()+bellControls()+ntControls()+B('Thí Luyện Tháp',()=>openPanel('Thí Luyện Tháp'))+
  B('Hành trình',()=>openPanel('Hành trình'))+B('Bản đồ',()=>openPanel('Bản đồ'))
}
function thuBang(){
 if(panel){
  if(panel==='Chế tác'&&!p.fight){
   const tabs=thuTabCon('ghep',[['lo','Chế tác'],['chi','Công thức'],['an','Bộ ấn']])
   const content={lo:craft,chi:craftGuide,an:wordGuide}[thuTab.ghep]()
   return {chinh:tabs+thuTrangDai('ghep',content),khoa:panel,chon:[thuDong1()]}
  }
  const show={'Hành trang':thuBangTui,'Nhân vật':thuBangNhanVat,'Kỹ năng':thuBangKyNang,'Nhiệm vụ':thuBangNhiemVu,'Bản đồ':thuBangBanDo,'Nhật ký':thuBangNhatKy,'Thế lực':thuPheDanh,'Cửa hàng':thuBangHang}[panel]
  if(show)return show()
  if(p.fight)panel=''
  else return {chinh:thuTrangDai('khac',panel==='Đường xa'?thuDuongXa():panel==='Hầm'?atlas().split(H('Hầm')).at(-1):panelView()),khoa:panel,chon:[thuDong1()]}
 }
 if(p.fight||p.map!==0)thuDv=''
 if(thuDv==='hang'&&thuNoi==='bacthan')return thuBangHang()
 if(thuDv==='lo'&&thuNoi==='lo')return thuBangLo()
 thuDv='';return null
}

// ═════════ ĐỌC TRUYỆN, CHỌN NHÁNH, GỤC NGÃ — cùng một khung ═════════
// Thư viện đọc theo nhân vật của ô lưu đã chọn, kể cả khi chưa vào trò chơi.
const thuDocGoc={openReplay,spoken}
openReplay=function(v,id){
 thuDocGoc.openReplay(v,id)
 Object.assign(archive,{traits:v.traits,quests:v.quests,lead:v.lead})
}
spoken=function(o,v){
 const lines=thuDocGoc.spoken(o,v)
 const text=v.traits&&v.quests&&storyDetail(o.id,v)
 if(text&&lines.length)lines[0]={...lines[0],text}
 return lines
}
// b) Tiêu đề theo lore mới; không lặp tên nơi.
const thuTieuDe={hoi0_truoc:'Đoạn Kiều',hoi0_thuc:'Hoang Điếm',hoi_a0:'Vô Ảnh Tân'}
function thuTenTrang(a){
 if(thuTieuDe[a.id])return thuTieuDe[a.id]
 const t=a.title.replace(/^(Nhận việc|Trở về) • /,'').split(' • ')[0]
 return thuCam.test(t)||/^Hồi \d/.test(t)||t.length>22?thuTenNoi[thuNoi]&&p.map===0?thuTenNoi[thuNoi]:maps[p.map].name:t
}
function thuDocTiep(){
 const a=currentPage(),r=p.reading
 if(a.id==='ha_su_gia'&&p.finale&&r.at===a.lines.length-3){finishSpeech(p);endReading(p);return}
 do{finishSpeech(p);if(r.at+1<a.lines.length){r.at++;r.done=false}else{endReading(p);return}}while(!spoken(a.lines[r.at],p).length)
}
dialogueView=function(a){
 if(replay||!thuTrong())return thuGoc.dialogueView(a)
 const r=startReading(p,a.id),said=spoken(a.lines[r.at],p),full=panoramaFor(a),guest=portraitFor(a)
 sky(full||maps[p.map].id)
 const chinh=(guest&&!full?'<div class="gap doi">'+art(classes[p.c].id,'chanDung')+art(guest,'chanDung'+(foes[guest]?.boss?' trum':''))+'</div>':'')+
  '<div class="van doc" data-lat="doc">'+join(said,d=>'<p data-o class="'+(d.speakerId===narr?'dan':'thoai')+'">'+(d.speakerId===narr?'':'<b>'+(d.speakerId===heroId?esc(p.name):actorNames[d.speakerId])+'</b> ')+esc(d.text)+'</p>')+'</div>'+thuLat('doc')
 return thuKhung({cl:'doc',noi:thuTenTrang(a)+' <small>'+(r.at+1)+'/'+a.lines.length+'</small>',chinh,khoaDay:true,khoa:'doc',chon:[B('Tiếp tục',thuDocTiep,'main'),
  openingIds.includes(a.id)?B('Bỏ qua mở đầu',()=>skipOpening(p),'lui'):B('Bỏ qua đoạn này',()=>endReading(p),'lui')]})
}
// Quyết định hiển thị trước các trang trả việc.
choiceView=function(){
 if(!thuTrong())return thuGoc.choiceView()
 const q=quests[p.pendingChoice],n=npcs.find(n=>n.id===q.npc)
 sky(maps[p.map].id)
 return thuKhung({noi:q.name,khoaDay:true,khoa:'nhanh',
  chinh:'<div class="gap">'+art(q.npc,'chanDung')+'<div class="ten"><b>'+n.name+'</b></div></div>'+thuVan('nhanh',[dilemmas[q.a]]),
  chon:[0,1].map(j=>B(choices[q.a][j]+' <small>'+(j?fights(6,maps[q.m].level)+' vàng':stats[q.a]+' +4')+'</small>',()=>chooseBranch(j),j?'':'main'))})
}
// d) Gục ngã: ta gục thế nào, tỉnh lại ở đâu, mất gì.
function thuGucNga(){
 const g=thuNga||{},x=g.boi,noi=bellName()
 const mat=[g.tran?g.tran+' trận':'',g.vang?g.vang+' vàng':'',g.cap?g.cap+' cấp':'',g.do?g.do+' món đồ':''].filter(Boolean)
 sky(maps[p.map].id)
 return thuKhung({cl:'nga',noi:'Ta đã chết',khoa:'nga',chinh:thuVan('nga',[
  'Ta đã chết. Quay về điểm lưu ở '+noi+'.',
  mat.length?'So với lần lưu trước, ta mất '+mat.join(', ')+'.':'Không mất gì từ lần lưu trước.',
  p.nt.closed?'':'Huyết Tế: '+Math.floor(blood())+'. Quái mạnh thêm '+Number((danger()*100).toFixed(1))+'% máu và sức đánh.',
  g.loiTrum||null,
  thuDien(x?thuGuc[thuLoai[x.id]||'khac']:thuGuc.khac,x)]),
  chon:[B('Tiếp tục',()=>{loss='';panel='';thuNga=null;thuVe(p.map===0?'do':'ben')},'main')]})
}
function thuMatHan(){
 sky(maps[p.map].id)
 return thuKhung({cl:'nga',noi:'Hết đường',khoa:'mat',khoaDay:true,chinh:thuVan('nga',[
  thuNga?.loiTrum||null,
  thuDien(thuNga?.boi?thuGuc[thuLoai[thuNga.boi.id]||'khac']:thuGuc.khac,thuNga?.boi),
  p.hc?'Ta đã chết. Chế độ Sinh tử: ô lưu đã bị xóa.':'Ta đã chết. Chưa có điểm lưu nào để quay lại.',
  'Người lái đò vớt được cây vũ khí của ta mấy hôm sau, đem cắm ở đầu cầu ván.']),
  chon:[B('Trở về màn hình chính',home,'main')]})
}

function thuMien(m){
 const den=p.den!==null,ds=[],q=campaignQuests.find(q=>!q.side&&q.a===m.act&&p.quests[q.i]!==3)
 const parts=[thuSau?.ke,thuSau?.them,...(thuSau?.loot||thuTinMoi())]
 if(p.realm||den){
  const result=thuSau?.loot?line(thuSau.them)+join(thuSau.loot,x=>line(esc(x.t))):line(esc(p.log[0]?.[0]||''))
  return {noi:den?dungeons[p.den].name:'Giới Vô Tận',chinh:thuTrangDai('ham',locationView(m)+bellControls()+result),chon:[atMark()?B('Thu dấu sinh lực',collectMark):null]}
 }
 if(!m.z){
  parts.push(q&&p.quests[m.act*6]===0?bible.acts[m.act][1]:storyGoal(p))
  if(q)parts.push(p.quests[q.i]===2?q.text+' Ta cần gặp '+npcs[m.act*8].name+' để báo tin.':q.objective)
  const area=npcs.slice(m.act*8,m.act*8+8)
  for(const n of area)if(n.id!=='n8'||factionInit().tanSa!=='chết'||q?.npc===n.id)
   ds.push(B(n.name+' • '+n.job,()=>{person=n.i;dialog=0;openPanel('Đối thoại')},q?.npc===n.id?'main':''))
  ds.push(B('Thí Luyện Tháp',()=>openPanel('Thí Luyện Tháp')))
 }else{
  const b=foes[m.boss]
  parts.push('Ta dừng lại bên '+m.point+'. '+(coreHere()?'Lõi tháp vẫn sáng dưới lớp đá vỡ.':b&&!p.clear.includes(p.map)?'Phía trước là nơi '+b.name+' giữ đường.':'Vẫn còn dấu chân quái trên lối đi.'))
  if(q?.m===m.i&&p.quests[q.i]===2&&q.task==='tìm')parts.push(q.text)
  const tw=towerHere()
  if(tw)parts.push(towerText(tw))
  if(tw&&towerCanGuard(tw))ds.push(B('Đánh toán canh tháp ('+(towerKeys(tw)+1)+'/'+TW.guards+')',towerGuard,'main'))
  if(coreHere())ds.push(B('Phá lõi tháp',breakCore,'main'))
  else if(tw&&towerBroken(tw)){if(towerReady()&&!towerWait(tw))ds.push(B('Lên đánh '+b.name,towerBoss,'main'))}
  else if(b&&(!tw||towerReady())&&(b.role!=='truyện'||!p.clear.includes(p.map)&&p.quests[m.act*6+5]===1))
   ds.push(B((b.role==='truyện'&&p.at!=='trước'?'Tới điểm lưu trước ':'Thách đấu ')+b.name,()=>field(true),'main'))
  ds.push(B('Khảo sát '+m.point,()=>explore(false)),B('Săn quái',()=>field(false)))
  if(!chestOpened())ds.push(B('Mở rương',()=>explore(true)))
  ds.push(B('Về trấn',portal))
  if(!atBell())ds.push(B('Đi về trạm',walk))
 }
 if(atBell())ds.unshift(B('Lưu • ô '+(slot+1),()=>{thuSau={ke:save()?'Đã lưu.':'Không lưu được. Kiểm tra bộ nhớ máy.'}}))
 if(atMark())ds.unshift(B('Thu dấu sinh lực',collectMark))
 if(p.quests[41]===1&&[15,19].includes(p.map)&&atBell()){parts.push('Chín tháp đã sập. Cổng tới Tinh Không đã hiện ra trên Khai Môn Đài. Khi nào sẵn sàng thì ta gọi Sứ Giả ra đánh.');ds.unshift(B('Gọi Dị Quân Sứ Giả ra cổng Tinh Không',realGate,'main'))}
 ds.push(B('Đường xa và thử luyện',()=>openPanel('Đường xa')))
 return {noi:m.name,khoa:m.id,chinh:thuVan('mien',parts),chon:ds}
}
const thuTenNoi={ben:'Vô Ảnh Tân',onlam:'Vô Ảnh Tân',lo:'Chú Khí Phường',thuoc:'Thanh Liên Đường',cho:'Đông Thị',bacthan:'Bắc Thần Các',tieudat:'Đông Thị',kho:'Tàng Khố',tuvan:'Ký Sử Các',do:'Độ Khẩu',vandang:'Độ Khẩu'}
game=function(){
 if(p.dead)return thuMatHan()
 if(loss)return thuGucNga()
 if(p.finale){
  sky('canh_lon_ket')
  return thuKhung({noi:'Khai Môn Đài • Hết Mùa 1',chinh:thuVan('ket',[thuSau?.ke,thuSau?.them,...(thuSau?.loot||[]),bible.ending,...thuPheFinale()]),khoaDay:true,chon:[B('Tiếp tục',()=>{delete p.finale;p.scene=null;thuSau=null})]})
 }
 if(p.scene!==null&&!p.fight&&p.scene!==3)thuSau={ke:p.scene>=7?bible.acts[maps[p.map].act][2]:p.log[0]?.[0]}
 if(p.scene!==null)p.scene=null
 const m=maps[p.map],s=calc(),f=p.fight
 for(let k of ['hp','mp','sp'])p[k]=Math.min(p[k],s[k])
 sky(p.realm?maps[currentRealm().map].id:f?.kind==='tháp'?'f'+(p.floor+1):p.den!==null?dungeons[p.den].id:m.id)
 const bang=thuBang()
 const o=bang?{...bang,noi:panel||thuTenNoi[thuNoi],cl:'coBang'}:f?thuTranDanh():p.realm||p.den!==null||p.map>1?thuMien(m):p.map===0?thuTran():thuRung()
 if(!bang&&!f){
  if(p.map<=1&&atMark())o.chon.unshift(B('Thu dấu sinh lực',collectMark))
  if(thuVang())o.chinh+=line(thuVang())
  if(!p.realm&&p.den===null){
   if(!m.z&&p.map>0)o.chon.unshift(B('Cửa hàng',()=>openPanel('Cửa hàng')))
   if(m.z&&factionInit().regions[m.i]&&factionOwner()!=='self')o.chon.push(B('Gặp đội tuần',()=>{factionPatrol();thuAction='';thuVaoTran()}))
   return thuKhung(thuPheOpening({...o,noi:o.noi??(p.map===0?thuTenNoi[thuNoi]:m.name)}))
  }
 }
 o.noi??=p.map===0?thuTenNoi[thuNoi]:m.name
 return thuKhung(o)
}
render()

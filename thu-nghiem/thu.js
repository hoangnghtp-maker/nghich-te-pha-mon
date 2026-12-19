// BẢN THỬ GIAO DIỆN (lần 2) — chỉ phủ lên chuỗi: tạo nhân vật → trấn Vô Ảnh Tân → Lô Hoa Lâm → một trận → về trấn.
// Tệp này nạp SAU mọi tệp của game và chỉ thay cách TRÌNH BÀY. Không đổi dữ liệu, bản lưu, hệ số cân bằng.
// Ngoài phạm vi (bản đồ khác, hầm, tháp, giới) game tự quay về giao diện cũ.
// LUẬT: một khung cao đúng màn hình, 4 vùng cố định, KHÔNG cuộn ở đâu cả; dài thì lật trang. Xem BAN_THU_GIAO_DIEN.md.
// Lời kể trong trận nằm ở thu-loi.js.
let thuNoi='ben',thuLoi='',thuKe=[],thuTin=[],thuCu=false,thuMuc=null,thuNhac='',thuHoi=false,thuDv='',thuSau=null,thuLuot={},thuRu=false
let thuTab={},thuSel=null,thuKham=false,thuXem=false,thuNga=null,thuTao=0,thuTrChon=0,thuKhoaChon='',thuTranTr=0
const thuTrang={},thuKy={},thuSoTr={},thuLan={}
const thuGoc={game,creation,rootMenu,turn,log,field,dialogueView,choiceView}
const P=s=>'<p>'+s+'</p>'
const hoa=s=>s[0].toUpperCase()+s.slice(1)

// ───────── Phạm vi ─────────
function thuTrong(){return !!p&&!thuCu&&!p.realm&&p.den===null&&p.map<=1&&!p.finale&&p.fight?.kind!=='tháp'}
// Giờ trong ngày: tính từ thời gian đã chơi và số trận, không thêm trường nào vào bản lưu.
function thuGio(){return Math.floor(p.seconds/180+p.battles*.5)%4}
// Nấc Huyết Tế: cứ 10 điểm một nấc (cùng mốc engine dùng để tăng sức quái).
function thuNac(){return Math.floor(blood()/NT.step)}
// Chặng việc của Ôn Lam trong phạm vi bản thử (q0, q1).
function thuChang(){const a=p.quests[0],b=p.quests[1];return a===0?0:a===1?1:a===2?2:b===0?3:b===1?4:b===2?5:6}

// ───────── Nhật ký: chặn chữ lore cũ; gom tin mới của lần bấm gần nhất ─────────
const thuCam=/chuông|biển treo|khắc tên|người chơi|ruột chuông/i
function thuLoreCu(s){return thuCam.test(s)||s===bible.origin||s===bible.enemy||bible.acts.some(a=>s===a[1]||s===a[2])}
log=function(s,color='#ffe1ad'){
 if(thuLoreCu(String(s)))return
 thuGoc.log(s,color);thuTin.push([String(s),color])
}
document.addEventListener('click',e=>{if(e.target.closest('button'))thuTin=[]},true)
// Đổi vài dòng máy móc thành câu kể; bỏ đuôi "• tên người".
function thuSach(s){
 if(s.startsWith('Hoàn tất • ')){const q=quests.find(q=>s.includes(q.name));return q?'Việc '+npcs.find(n=>n.id===q.npc).name+' nhờ đã xong.':'Việc nhận làm đã xong.'}
 if(s==='Thiếu vàng.')return 'Ngươi dốc túi ra đếm, không đủ vàng.'
 if(s==='Y Sư đã hồi sức cho bạn.')return 'Thanh Liên chữa thương cho ngươi.'
 if(s==='Bạn thoát thân.')return 'Ngươi thoát thân.'
 if(s==='Túi đầy, gửi về rương riêng.')return 'Túi đầy, món ấy được gửi về rương riêng.'
 const q=quests.find(q=>q.name===s);if(q)return 'Nhận việc: '+q.name.replace(' • ',' ở ').replace(' tại ',' ở ')
 return s
}
function thuTinMoi(){
 return thuTin.filter(([s])=>!(p.map===1&&s.startsWith('Hoàn tất'))&&/^(Nhận |Lên cấp|Túi đầy|Thiếu vàng|Hoàn tất|Nhận chìa)/.test(s)).map(([s,c])=>({t:thuSach(s),cl:'tin',mau:c}))
}

// ═════════ KHUNG 4 VÙNG ═════════
// Mọi màn của bản thử đều đi qua hàm này: thanh trên • vùng chính • vùng lựa chọn (≤6 nút) • thanh dưới.
function thuKhung(o){
 return '<div class="thuKhung '+(o.cl||'')+'"><div class="thuTop"><b>'+o.noi+'</b>'+(p&&!o.tran?'<span>Cấp '+p.lv+'</span><span>'+p.gold+' vàng</span>':'')+'</div>'+
 '<div class="thuChinh">'+o.chinh+'</div>'+thuVungChon(o.chon||[],o.khoa||o.noi,o.them)+thuDay(o.khoaDay)+'</div>'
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
const thuTabs=['Túi','Nhân vật','Kỹ năng','Nhiệm vụ','Bản đồ','Nhật ký']
function thuMoBang(v){panel=panel===v?'':v;thuDv='';thuSel=null;thuKham=false;thuXem=false}
function thuUong(i){if(p.fight)turn('pot',i);else potion(i)}
// Thanh dưới: hai quả cầu + bốn bình thuốc ở hàng trên, sáu tab ở hàng dưới. khoa=true: đang đọc truyện hoặc chưa có nhân vật.
function thuDay(khoa){
 const s=p?calc():null
 const cau=(n,v,max)=>'<div class="cau '+n+'"><div style="height:'+(max?clamp(v/max*100,0,100):0)+'%"></div><b>'+(max?Math.max(0,v)+'<br>'+max:'')+'</b></div>'
 const ten=['Máu','Năng lượng','Toàn hồi','Giải độc']
 return '<div class="thuDay'+(khoa?' khoa':'')+'"><div class="hang1">'+cau('do',p?.hp,s?.hp)+
 '<div class="binh">'+join([0,1,2,3],i=>B('<i></i>×'+(p?p.belt[i]:0),()=>{if(p&&!khoa)thuUong(i)},'b'+i).replace('<button','<button title="Bình '+ten[i].toLowerCase()+'"'))+'</div>'+
 cau('xanh',p?.mp,s?.mp)+'</div><div class="hang2">'+join(thuTabs,v=>B(v,()=>{if(p&&!khoa)thuMoBang(v)},panel===v&&!khoa?'active':''))+'</div></div>'
}
// ───────── Lật trang thay cho cuộn ─────────
// Hộp [data-lat] chứa các mục [data-o]. Sau mỗi lần vẽ, thuXep() đo thật: mục nào không vừa thì sang trang sau.
function thuLat(key){return '<span class="latNut an" data-nut="'+key+'">'+B('‹',()=>thuLatToi(key,-1))+'<i>1/1</i>'+B('›',()=>thuLatToi(key,1))+'</span>'}
function thuLatToi(key,d){const n=thuSoTr[key]||1;thuTrang[key]=((thuTrang[key]||0)+d+n)%n}
const thuCau=s=>s.match(/[^.!?…]+[.!?…]+[”"]?\s*|[^.!?…]+$/g)||[s]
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

// ───────── Màn hình chính ─────────
rootMenu=function(){
 return thuGoc.rootMenu().replace('<p>Mỗi tên người giữ một tấc đất khỏi chìm.</p>','<p>Chín khe nứt mở ra trên ba miền, ma vật tràn qua, và ngươi vừa tỉnh dậy với bàn tay nóng đỏ.</p>').replace('<p class="ver">','<p class="ver">Bản thử giao diện • ')
}

// ───────── H. Tạo nhân vật ─────────
// Mỗi kiểu thức tỉnh một đoạn riêng, bám mục 3 của LORE_MUA1_v2 (cách cơ thể dẫn ngoại lực).
const thuLop=[
 'Ngoại lực ngấm vào bắp thịt ngươi. Cây rìu hôm qua phải hai tay mới nhấc nổi, giờ ngươi xách một tay, tay kia ngứa ngáy muốn cầm thêm cây nữa.',
 'Ngoại lực trong ngươi không chịu nằm yên, nó đòi ra ngoài thành lửa, thành băng, thành sét. Ngươi chỉ việc trỏ trượng, phần còn lại là mùi khét bay trong gió.',
 'Ngươi nghe được thứ còn sót lại trong những cái xác, một hơi lạnh mỏng, gọi thì nó dậy. Dân trấn dạt sang hai bên khi ngươi đi qua, dù ngươi chưa hại ai.',
 'Ngoại lực kết thành một lớp sáng mỏng trên da ngươi, dao chém vào chỉ để lại vệt trắng. Ngươi đứng chắn phía trước, và vết thương của người sau lưng khép lại dưới bàn tay ngươi.',
 'Ngươi dồn ngoại lực vào đầu mũi tên, nín thở, buông dây. Thứ gì ngươi nhìn thấy thì ngươi bắn tới, miễn đừng để nó lại gần.'
]
creation=function(){
 const c=classes[chosen]
 const o=(t,i,on,fn)=>thuONut('<b>'+t.name+'</b><small>'+stats[t.up]+' +'+t.amount+' · '+stats[t.down]+' −2</small>',fn,on,'','chu')
 const tabs='<div class="tabCon">'+join(['Kiểu thức tỉnh','Xuất thân','Đặc tính '+pair.length+'/2'],(t,i)=>B(t,()=>thuTao=i,thuTao===i?'active':''))+'</div>'
 let chinh
 if(thuTao===0)chinh='<div class="lop">'+join(classes,(v,i)=>B(v.name,()=>chosen=i,i===chosen?'active':''))+'</div>'+
  '<div class="hinh">'+art(c.id+'_lung','lung')+'</div>'+
  thuVan('tao',[thuLop[chosen]])+
  '<p class="chiSo">'+stats.map((s,i)=>s+' '+c.base[i]).join(' · ')+' · quen dùng '+c.fav.map(i=>types[i].toLowerCase()).join(', ')+'<br>Ba nhánh: '+trees.slice(chosen*3,chosen*3+3).join(', ')+'</p>'+
  '<label class="ten">Tên ngươi <input maxlength="24" id="hero" aria-label="Tên" value="'+esc(hero)+'"></label>'
 else if(thuTao===1)chinh='<p class="nhan">Trước ngày khe nứt mở, ngươi là ai? Chọn một.</p><div class="luoiChu" data-lat="xt">'+join(traits.slice(0,4),(t,i)=>o(t,i,i===origin,()=>origin=i))+'</div>'+thuLat('xt')
 else chinh='<p class="nhan">Hai nết sẵn có trong người. Đang chọn '+pair.length+'/2.</p><div class="luoiChu" data-lat="dt">'+join(traits.slice(4,16),(t,j)=>{const i=j+4;return o(t,i,pair.includes(i),()=>{if(pair.includes(i))pair=pair.filter(n=>n!==i);else{if(pair.length===2)pair.shift();pair.push(i)}})})+'</div>'+thuLat('dt')
 const di=()=>{if(pair.length===2){resume(slot,null);create(chosen,hero.trim().replace(/[<>]/g,'')||'Lữ khách',[origin,...pair],hard);p.log=p.log.filter(([s])=>!thuLoreCu(s));let queue=p.queue;p.queue=[];if(!save()){p=null;alert('Không ghi được ô lưu');return}p.queue=queue;creating=false;branch=0;panel='';thuVe('ben')}}
 sky('m0')
 return thuKhung({cl:'tao',noi:'Ngươi thức tỉnh theo kiểu nào?',chinh:'<div class="bang">'+tabs+chinh+'</div>',khoaDay:true,khoa:'tao',chon:[
  pair.length===2?B('Lên đường',di,'main'):B('Cần chọn đủ hai đặc tính',()=>thuTao=2),
  B(hard?'Sinh tử: đang bật':'Sinh tử: đang tắt',()=>hard=!hard,hard?'active':''),
  B('‹ Quay về',home,'lui')]})
}

// ───────── A–C. Trấn Vô Ảnh Tân ─────────
function thuVe(noi){thuNoi=noi;thuLoi='';thuNhac='';thuHoi=false;thuDv='';thuRu=false;thuSau=null;thuSel=null;window.scrollTo(0,0)}
// Câu mở theo giờ, đứng ở bến.
const benGio=[
 'Bến Vô Ảnh Tân sáng nay còn ướt sương, ván cầu trơn dưới đế giày ngươi, mùi cá khô lẫn với khói bếp.',
 'Giữa trưa, nắng dội thẳng xuống bến Vô Ảnh Tân, mùi bùn sông bốc lên hăng hắc, ván cầu nóng rẫy.',
 'Chiều xuống, nước sông ở bến Vô Ảnh Tân ngả màu gỉ sắt, mấy con đò về muộn chen nhau buộc dây vào cọc.',
 'Trời tối hẳn. Bến Vô Ảnh Tân chỉ còn mấy ngọn đèn lồng treo dọc cầu ván, gió sông tạt mùi dầu cháy vào mặt ngươi.'
]
// Dân chạy nạn: dày dần theo nấc Huyết Tế (0, 1–2, từ 3).
const benDan=[
 'Dân chạy nạn ngồi kín hai bên cầu, ai cũng ôm khư khư tay nải.',
 'Lại thêm mấy đò người chạy nạn vừa cập bến, trẻ con khóc ri rỉ dưới gầm cầu ván.',
 'Người chạy nạn nằm tràn ra tận chân tường thành, đội canh phải chăng dây để chừa lối đi.'
]
// Ôn Lam nhìn từ xa, theo chặng việc.
const benOnLam=[
 'Ôn Lam đứng bên chồng thùng gỗ, một tay đè tấm bản đồ cho gió khỏi lật, tay kia vẫy ngươi lại.',
 'Ôn Lam ngồi trên thùng gỗ, mắt cứ liếc về phía con đò đang chờ ngoài cầu.',
 'Ôn Lam thấy ngươi từ xa, bỏ dở bó tên đang chuốt, đứng bật dậy.',
 'Ôn Lam đã trải tấm bản đồ ra mặt thùng, lấy sỏi chặn bốn góc, ngón tay gõ gõ chờ ngươi.',
 'Ôn Lam ngồi chuốt tên, cứ xong một mũi lại ngẩng nhìn về phía rừng lau.',
 'Ôn Lam đi đi lại lại trước chồng thùng gỗ, thấy ngươi thì dừng phắt.',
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
function thuChuaLuu(){const [n,m]=elapsed();return !checkpoint||n>0||m>=3}
function thuLuu(){return save()}

// Từng người: tả bằng việc họ đang làm; lời nói ngắn, có thứ bậc xưng hô.
// vai: chữ dưới tên. ta: [ngày, đêm] hoặc hàm. noi: các câu, bấm "Hỏi chuyện" lần lượt.
const thuNguoi={
 n0:{vai:'người rủ ngươi về bến',
  ta:()=>[
   'Ôn Lam dịch cây cung sang bên, lấy cùi tay miết phẳng một nếp gấp trên bản đồ. Về sau ngươi mới biết, người cô tìm không còn ở phía con sông này.',
   'Ôn Lam đang đếm lại bó tên, đếm tới nửa chừng thì quên, lại đếm từ đầu.',
   'Ôn Lam chùi vội bàn tay dính nhựa cây vào vạt áo, mắt dò một lượt từ vai xuống chân ngươi.',
   'Ôn Lam đẩy bát nước về phía ngươi, tay kia vẫn giữ một góc bản đồ.',
   'Ôn Lam cắn sợi dây cung trong miệng để buộc lại đầu mút, nói qua kẽ răng.',
   'Ôn Lam chộp lấy cổ tay ngươi lật lên xem, thấy chỉ có bùn mới buông ra.',
   'Ôn Lam cuộn tấm bản đồ lại, gõ đầu cuộn giấy vào lòng bàn tay.'
  ][thuChang()],
  noi:()=>[
   ['Ngồi đi. Cha ta đi chuyến đò cuối rồi không thấy về, ta hỏi khắp bến, mỗi người chỉ một hướng.','Ngươi mới tỉnh, đừng gồng. Hôm đầu ta bắn ba mũi tên là lăn ra ngủ giữa đường đấy.'],
   ['Còn đứng đây à? Liễu Bi ở ngay bìa rừng lau, xuống đò một quãng là tới. Hay ngươi sợ ướt giày?','Ra bến đò, bảo người lái cho sang Lô Hoa Lâm. Ta giữ chỗ này chờ ngươi.'],
   ['Về rồi! Tay chân còn đủ cả chứ, đưa ta đếm thử.'],
   ['Ngươi nghỉ được nửa buổi rồi đấy. Ta thì chưa chợp mắt, cứ nhắm lại là nghe tiếng chèo.'],
   ['Mấy thứ lảng vảng ngoài rừng lau không nghe tiếng người đâu. Thấy thì đừng gọi, cứ đánh.','Lần theo vết kéo trên bùn là gặp chúng. Đánh không lại thì chạy, ta không cười đâu. Cười ít thôi.'],
   ['Ngươi về mà áo không rách miếng nào, ta bắt đầu ngờ ngươi trốn sau bụi lau đấy.'],
   ['Thiết Miêu Than xa hơn rừng lau nhiều. Lần này ta không trêu nữa, ngươi đi cẩn thận.']
  ][thuChang()]},
 n1:{vai:'chủ quầy tạp hóa',
  ta:['Bắc Thần không rời mắt khỏi cuốn sổ, ngón tay gảy bàn tính nhanh tới mức hạt gỗ kêu liền một tràng. Thấy bóng ngươi đổ lên quầy mới gập sổ lại, đẩy cái khay thuốc ra trước.',
      'Bắc Thần đếm tiền dưới ngọn đèn dầu, xếp thành từng cọc mười đồng. Thấy ngươi, chủ quầy lấy khuỷu tay che mấy cọc tiền rồi mới ngẩng lên.'],
  noi:['Khách cứ xem, giá ghi cả rồi. Mua chịu thì không, ta còn chưa biết mai có đò hàng nào về.','Nhìn tay khách là biết mới cầm vũ khí. Lấy thêm bình thuốc đỏ đi, ta không nói chơi đâu.']},
 n2:{vai:'thợ rèn',
  ta:['Đỉnh Vũ quay lưng ra cửa, nện búa xuống một lưỡi giáo còn đỏ, tàn lửa bắn lên tạp dề da. Anh không ngẩng lên, chỉ hất cằm về cái ghế đẩu.',
      'Lò đã ủ than. Đỉnh Vũ ngồi mài một lưỡi rìu dưới ngọn đèn dầu, đá mài rít từng hồi, mồ hôi trên cổ anh còn chưa khô.'],
  noi:['Lò này lò mượn, bễ hở, than ẩm. Lò của ta nằm bên kia rừng lau, giờ ma vật nó ngủ trong ấy.','Đưa đồ đây thì đưa, đừng đứng ngó. Ngươi cầm vũ khí kiểu đó, ba hôm nữa lại vác tới cho ta sửa.']},
 n3:{vai:'Hiệp Sĩ Thánh',
  ta:['Thanh Liên quỳ một gối bên chiếu, hai bàn tay úp trên vết rách ở bắp chân một người gác bến, kẽ ngón tay rịn ra ánh sáng nhạt. Tấm khiên dựng ở góc quán, cạnh mấy sọt thuốc đã buộc dây chờ chuyển đi.',
      'Quán thuốc chỉ thắp một ngọn đèn. Thanh Liên ngồi chia thuốc vào từng gói giấy, người bệnh nằm quanh đã ngủ, cô đặt ngón tay lên môi ra hiệu cho ngươi nhẹ chân.'],
  noi:['Ngồi xuống đã, thở cho đều. Vết thương nào ta cũng xem, kể cả vết ngươi định giấu.','Mấy sọt thuốc kia phải tới được các làng mé dưới. Đường mà thông, ta sẽ tự gánh đi.']},
 n4:{vai:'người bán hàng không rõ gốc',
  ta:['Tiêu Dật ngồi xổm sau tấm vải dầu, mũ trùm sụp xuống tận mày, trước mặt là mấy cái bọc buộc kín bằng dây gai. Ngươi vừa cúi xuống, gã đã lấy bàn tay che cái bọc gần nhất.',
      'Tiêu Dật đã cuốn gần hết tấm vải dầu, chỉ để lại ba cái bọc dưới ngọn đèn treo trên gậy. Gã ngó trước ngó sau rồi mới vẫy ngươi lại gần.'],
  noi:['Hàng ta nhặt ở mấy làng bỏ hoang, không hỏi của ai. Mở bọc ra là của tiểu hữu, hay dở gì cũng không trả lại.','Tiểu hữu đừng nhìn mặt ta kỹ thế. Nhìn hàng thôi.']},
 n5:{vai:'người giữ kho',
  ta:['Huyền Mặc ngồi trên bậc cửa kho, chùm chìa khóa gài ở thắt lưng, tay xoay chậm một viên ngọc tím. Thấy ngươi, chỉ gật đầu một cái rồi nhích sang bên, chừa lối vào.',
      'Cửa kho khép hờ. Huyền Mặc ngồi bên trong với một ngọn nến, lật từng trang sổ, môi mấp máy đọc không thành tiếng.'],
  noi:['Gửi thì gửi. Lấy thì lấy.','Sổ người mất tích ta để trong kho. Ngươi ra rừng lau, gặp ai còn sống thì hỏi tên, về nói ta.']},
 n6:{vai:'đội trưởng đội canh',
  ta:['Vân Đằng không rời tay khỏi cán giáo, mắt lướt từ vũ khí xuống đôi giày ngươi rồi mới gật đầu. Sau lưng anh, mấy tân binh đang tập đâm vào bao cát.',
      'Vân Đằng đứng dưới ngọn đuốc đầu cầu, đếm từng người lính đổi gác. Thấy ngươi, anh giơ tay chặn lại, soi đuốc vào mặt rồi mới hạ xuống.'],
  noi:['Đứng thẳng lên. Ra khỏi cổng là hết người đỡ lưng, tân binh ạ.','Ta cho mượn một lính thì ngươi liệu mà mang nó về. Nó mà nằm lại ngoài ấy, ta tính sổ với ngươi trước.']},
 n7:{vai:'ký sử của trấn',
  ta:['Tử Vân ngồi bệt dưới hiên kho, sổ đặt trên đầu gối, lá cờ hiệu dựng sau lưng cứ chực đổ. Cậu thấy ngươi thì lóng ngóng đứng dậy, làm sánh cả mực ra tay.',
      'Tử Vân chép sổ dưới ngọn đèn lồng, ngáp một cái dài rồi giật mình khi bóng ngươi đổ lên trang giấy.'],
  noi:['Tiền bối cho tiểu đệ xin cái tên, sổ trấn phải ghi đủ người ra kẻ vào. Chữ tiểu đệ xấu, tiền bối đừng cười.','Ai ra khỏi cổng tiểu đệ cũng ghi giờ. Tiền bối nhớ về để tiểu đệ còn gạch tên khỏi cột chưa về.']}
}
function thuTa(n){const t=thuNguoi[n.id].ta;return typeof t==='function'?t():t[thuGio()===3?1:0]}
function thuNoiChuyen(n){
 const t=thuNguoi[n.id].noi,a=typeof t==='function'?t():t,k=n.id+thuChang()
 thuLuot[k]=((thuLuot[k]??-1)+1)%a.length;thuLoi=a[thuLuot[k]]
}
// Việc trong phạm vi bản thử: lời mời, nút nhận, nút báo, lời lúc vừa nhận, và dòng ghi trong bảng Nhiệm vụ. Viết riêng từng việc.
const thuViec={
 0:{ten:'Xem tấm bia Liễu Bi',moi:'Liễu Bi là tấm bia đá ở bìa rừng lau, người ta bảo mấy hôm nay mặt bia cứ rịn nước. Ngươi ra xem giúp ta, tiện làm quen tay chân luôn.',nhan:'Nhận lời ra Liễu Bi',tra:'Kể chuyện tấm bia',
    da:'Men theo bờ đê cũ mà đi. Thấy cột sáng lạ thì đứng xa mà nhìn, đừng chạm tay vào.',
    ghi:['Ôn Lam nhờ ngươi ra xem tấm bia Liễu Bi ở bìa rừng lau.','Xuống đò sang Lô Hoa Lâm, tìm tới tấm bia Liễu Bi.','Ngươi đã thấy tấm bia rịn nước mặn. Về bến kể cho Ôn Lam.','Đã kể cho Ôn Lam chuyện tấm bia.']},
 1:{ten:'Dẹp lối rừng lau',moi:'Ngoài rừng lau có mấy thứ cứ chặn lối ra bến, đò chở người chạy nạn không dám cập. Ngươi dẹp một trận cho chúng dạt đi.',nhan:'Nhận lời dẹp lối rừng lau',tra:'Báo đã dẹp xong',
    da:'Chúng đi lẻ thôi. Con nào chùng người lấy đà thì ngươi thủ cho kỹ, đừng ham đánh.',
    ghi:['Ôn Lam muốn nhờ ngươi dẹp mấy thứ chặn lối ra bến.','Sang Lô Hoa Lâm, lần theo vết kéo và hạ một con chặn lối.','Lối rừng lau đã thông. Về bến báo cho Ôn Lam.','Đã báo cho Ôn Lam, đò chạy nạn cập bến được rồi.']},
 24:{ten:'Tìm hòm trong bụi lau',moi:'Mấy nhà chạy khỏi Lô Hoa Lâm còn giấu hòm trong bụi lau. Tiền bối tiện đường thì mở giúp một cái, xem còn gì, tiểu đệ ghi vào sổ.',nhan:'Nhận lời tìm hòm',tra:'Báo đã mở được hòm',
    da:'Tiểu đệ ghi tên tiền bối vào cột người đi tìm rồi đấy. Hòm nào còn niêm sáp là hòm chưa ai động tới.',
    ghi:['Tử Vân nhờ ngươi mở giúp một cái hòm giấu trong bụi lau.','Sang Lô Hoa Lâm, lục bụi lau tìm một cái hòm.','Ngươi đã mở được hòm. Về dãy chợ báo cho Tử Vân.','Tử Vân đã ghi cái hòm vào sổ.']}
}
function thuViecCua(n){
 const q=campaignQuests.find(q=>q.npc===n.id&&q.a===0&&p.quests[q.i]!==3&&available(q))
 if(!q)return null
 const v=p.quests[q.i],t=thuViec[q.i]||{moi:thuCam.test(q.name)?'':'Ta còn một việc: '+q.name.split(' • ')[0].toLowerCase()+'.',nhan:'Nhận việc mới',tra:'Báo việc đã xong'}
 return {q,v,t}
}
// a) Nhận việc: lời giao việc đã hiện theo kiểu mới, nên bỏ trang thoại "nhận việc" kiểu cũ của chính việc ấy (đánh dấu đã đọc).
function thuNhanViec(i){
 quest(i)
 const t=thuViec[i],id='nhan_'+quests[i].id
 if(t&&p.queue.includes(id)){p.queue=p.queue.filter(x=>x!==id);addOnce(p.seen,id)}
 thuLoi=t?.da||''
}
function thuGap(id,ve,tenVe){
 const n=npcs.find(n=>n.id===id),g=thuNguoi[id],viec=thuViecCua(n);discover(id)
 const chon=[]
 if(viec&&viec.v===0)chon.push(B(viec.t.nhan,()=>thuNhanViec(viec.q.i),'main'))
 if(viec&&viec.v===2)chon.push(B(viec.t.tra,()=>{quest(viec.q.i);thuLoi=''},'main'))
 if(id==='n0'&&!companion()&&p.quests[40]!==3&&!p.nt.lost)chon.push(B('Rủ một người đi cùng',()=>thuRu=true))
 if(id==='n3')chon.push(B('Nhờ chữa thương',()=>{rest();thuLoi='';thuNhac='Thanh Liên áp bàn tay lên vai ngươi, hơi ấm chạy dọc sống lưng, chỗ đau dịu dần rồi mất hẳn.'}))
 if(id==='n1')chon.push(B('Xem hàng',()=>{thuDv='hang';thuSel=null;panel=''}))
 if(id==='n2')chon.push(B('Nhờ sửa và rèn đồ',()=>{thuDv='lo';thuSel=null;panel=''}))
 if(id==='n4')chon.push(B('Mua một cái bọc • 95 vàng',()=>{const g0=p.gold;service(n);pay(95,()=>give(loot(25,95)));thuLoi='';thuNhac=p.gold<g0?'Tiêu Dật đẩy cái bọc sang, rụt tay về ngay. Ngươi cởi dây gai, bên trong có một món đồ.':'Tiêu Dật liếc túi tiền của ngươi rồi kéo cái bọc về phía mình.'}))
 if(id==='n5')chon.push(B('Mở kho gửi đồ',()=>{panel='Túi';thuTab.tui='kho';thuSel=null}))
 if(id==='n6')chon.push(!p.merc?B('Mượn một lính • 100 vàng',()=>{const g0=p.gold;pay(100,()=>{p.merc={eq:{},hp:1};rest()});thuLoi='';thuNhac=p.gold<g0?'Vân Đằng ngoắc tay, một tân binh xách giáo bước ra khỏi hàng, đứng sau lưng ngươi.':'Vân Đằng nhìn túi tiền của ngươi, lắc đầu.'}):
  p.merc.hp?null:B('Chuộc thuốc cứu lính • 60 vàng',()=>{pay(60,()=>p.merc.hp=mercMax());thuLoi='';thuNhac=p.merc.hp?'Người lính được dìu ra, băng trắng quấn ngang ngực, gật đầu với ngươi.':''}))
 chon.push(B('Hỏi chuyện',()=>thuNoiChuyen(n)),B(tenVe,()=>thuVe(ve),'lui'))
 const moi=viec&&viec.v===0&&viec.t.moi&&!thuLoi?viec.t.moi:''
 const dau='<div class="gap">'+art(id,'chanDung')+'<div class="ten"><b>'+n.name+'</b><em>'+g.vai+'</em></div></div>'
 if(thuRu&&id==='n0')return {chinh:dau+thuVan('ru',['Ôn Lam hất hàm về phía bến, nơi mấy người đang giúp đội canh dỡ hàng. Bốn người ở đây đã thức tỉnh, kể cả cô. Ngươi chỉ rủ được một.',...thuBan.map(b=>({t:b[0]+': '+b[1]+'.',cl:'them1'}))]),
  chon:[...allies.map(([n],i)=>B('Rủ '+thuBan[i][0],()=>{recruit(i);thuRu=false;if(companion())thuNhac=thuBan[i][0]+' gật đầu: “'+thuBan[i][2]+'”'})),B('Thôi, để sau',()=>thuRu=false,'lui')],khoa:'ru'}
 return {chinh:dau+thuVan('gap',[thuTa(n),thuNhac,thuLoi||moi?{t:thuLoi||moi,cl:'noi'}:null,...thuTinMoi()]),chon,khoa:'gap'+id}
}
// Bốn người có thể đi cùng (mục 8 của lore): mỗi người một câu, theo tính cách và lý do đã duyệt.
const thuBan=[
 ['Ôn Lam','bắn cung, thuộc đường sông','Ta đi. Đằng nào ta cũng phải tìm cha, đi một mình thì ta không muốn.'],
 ['Đỉnh Vũ','vác rìu, đứng mũi chịu đòn','Lò của ta ở ngoài ấy. Đi thì đi, khỏi hỏi nhiều.'],
 ['Thanh Liên','cầm khiên, chữa thương','Được. Đường thông tới đâu, thuốc theo tới đó.'],
 ['Huyền Mặc','gọi thứ còn sót lại trong xác dậy','Ta tìm người mất tích. Cùng đường.']
]
function thuTran(){
 const g=thuGio(),c=thuChang(),dem=g===3
 const nut=(t,fn,chinh)=>B(t,fn,chinh?'main':'')
 const gap={onlam:['n0','ben','Quay ra bến'],lo:['n2','ben','Rời lò rèn'],thuoc:['n3','ben','Rời quán thuốc'],bacthan:['n1','cho','Quay ra dãy chợ'],tieudat:['n4','cho','Quay ra dãy chợ'],kho:['n5','cho','Quay ra dãy chợ'],tuvan:['n7','cho','Quay ra dãy chợ'],vandang:['n6','do','Quay lại cầu đò']}[thuNoi]
 if(gap)return thuGap(...gap)
 if(thuNoi==='cho')return {chinh:thuVan('cho',[dem?
  'Dãy chợ về đêm chỉ còn vài ngọn đèn. Bắc Thần vẫn ngồi sau quầy tạp hóa đếm tiền, cách đó hai sạp, Tiêu Dật đang cuốn dở tấm vải dầu. Cuối dãy, cửa kho của Huyền Mặc khép hờ, hắt ra ánh nến, và cậu ký sử Tử Vân còn chép sổ dưới hiên.':
  'Dãy chợ chỉ còn một nửa số sạp mở, lối đi vương vỏ sò với rơm ướt. Bắc Thần ngồi sau quầy tạp hóa gảy bàn tính, cách đó hai sạp, Tiêu Dật trùm mũ kín đầu bày hàng trên một tấm vải dầu. Cuối dãy là cửa kho, Huyền Mặc ngồi giữ chùm chìa, bên hiên cậu ký sử Tử Vân cắm cúi chép sổ.']),
  chon:[nut('Tới quầy Bắc Thần',()=>thuVe('bacthan')),nut('Xem hàng của Tiêu Dật',()=>thuVe('tieudat')),nut('Vào kho gặp Huyền Mặc',()=>thuVe('kho')),nut('Lại hiên chỗ Tử Vân',()=>thuVe('tuvan'),p.quests[24]===2),B('Quay ra bến',()=>thuVe('ben'),'lui')]}
 if(thuNoi==='do'){
  const chua=thuChuaLuu()
  return {chinh:thuVan('do',[dem?
   'Cuối cầu ván, con đò của trấn dập dềnh bên cọc mốc, người lái ngồi co ro dưới ngọn đuốc. Vân Đằng chống giáo chắn ngang lối xuống, soi mặt từng người.':
   'Cuối cầu ván, con đò của trấn dập dềnh bên cọc mốc, người lái ngồi vá lưới chờ khách. Vân Đằng chống giáo chắn ngang lối xuống, soát từng người một.',
   thuNhac||(thuHoi?'Ngươi vừa đặt một chân xuống đò thì người lái hất hàm về phía cọc mốc. Chưa buộc vải mà đi, ngã ngoài ấy là mất trắng quãng vừa rồi.':chua?'Trên cọc mốc chưa có dải vải nào của ngươi.':'')]),
  khoa:'do'+thuHoi,chon:thuHoi?
   [nut('Buộc vải rồi xuống đò',()=>{thuLuu();thuVe('ben');travel(1)},true),nut('Cứ thế mà đi',()=>{thuVe('ben');travel(1)}),B('Thôi, quay lại',()=>thuHoi=false,'lui')]:
   [nut('Xuống đò đi Lô Hoa Lâm',()=>{if(thuChuaLuu()){thuHoi=true;thuNhac=''}else{thuVe('ben');travel(1)}},c===1||c===4),
    B('Buộc vải vào cọc mốc <small>lưu</small>',()=>{thuNhac=thuLuu()?'Ngươi buộc một dải vải vào cọc mốc, thắt hai vòng. Từ giờ có ngã ở đâu, ngươi cũng tỉnh lại từ chỗ này.':'Dải vải tuột khỏi cọc, không buộc được. Thử lại lần nữa, hoặc xem máy còn chỗ ghi không.'}),
    nut('Lại nói với Vân Đằng',()=>thuVe('vandang')),B('Quay lại bến',()=>thuVe('ben'),'lui')]}
 }
 const tin=thuHuyetTe(),k=thuNac()
 return {chinh:thuVan('ben',[benGio[g]+' '+benDan[k<1?0:k<3?1:2],benOnLam[c]+' '+benCho[g],tin,...thuTinMoi()]),
  chon:[nut('Lại chỗ Ôn Lam',()=>thuVe('onlam'),[0,2,3,5,6].includes(c)),nut('Ghé lò rèn',()=>thuVe('lo')),nut('Vào quán thuốc',()=>thuVe('thuoc')),nut('Đi dọc dãy chợ',()=>thuVe('cho')),nut('Ra cầu đò',()=>thuVe('do'),c===1||c===4)]}
}

// ───────── F. Lô Hoa Lâm ─────────
// c) Vùng đầu: trước cấp 3 mỗi trận chỉ MỘT quái thường, lấy trong ba loài dạy thủ thế (đòn lớn, phản kích, tích lực), không tinh anh.
//    Từ cấp 3: một con, đôi khi hai; tinh anh theo luật sẵn có của engine. Chỉ áp ở Lô Hoa Lâm của bản thử.
field=function(boss){
 if(!thuTrong()||p.map!==1||boss||p.fight)return thuGoc.field(boss)
 const m=maps[1]
 if(p.lv>=3)return start(seq(roll(4)?1:2,()=>pick(m.mobs)),'săn')
 const id=pick(m.mobs.slice(0,3))
 for(let i=0;i<40;i++){
  if(p.fight){p.fight=null;p.battles--}
  start([id],'săn')
  if(!p.fight.es.some(x=>x.aff||x.grade||x.tier>0))break
 }
}
function thuVaoTran(mo){
 if(!p.fight)return
 const x=p.fight.es[0];thuXem=false;thuTranTr=0
 thuKe=[{t:mo||thuGapQuai[x.id]||hoa(thuTenQuai(x))+' chắn ngang lối đi.'}]
 const w=thuBao(p.fight);if(w)thuKe.push({t:w,cl:'bao'})
}
function thuLanVet(){thuSau=null;field(false);thuVaoTran()}
function thuTimBia(){
 const gold=p.gold,q0=p.quests[0]
 if(p.sp<3){thuSau={ke:'Chân ngươi nặng trịch, bước nào cũng lún tới mắt cá. Phải về bến nghỉ đã.'};return}
 explore(false);const s=p.scene;p.scene=null
 const thay=q0===1&&p.quests[0]===2?'Cuối lối mòn là tấm bia Liễu Bi, mặt đá ướt đẫm dù trời không mưa. Ngươi quệt một ngón tay lên, đưa vào lưỡi, mặn chát. ':''
 if(p.fight){thuSau=null;thuVaoTran((thay?'Ngươi vừa chạm tay vào tấm bia Liễu Bi thì sau gáy có tiếng lau gãy. ':'Sau gáy ngươi có tiếng lau gãy. ')+'Ngươi xoay người lại, nó đã ở đó.');return}
 thuSau={ke:thay+(s===0?'Một ông lão ôm tay nải chui ra từ bụi lau, níu tay áo ngươi, dúi vào đó một túi bạc rồi chỉ về phía bãi đò, môi run không thành tiếng.':
  'Dưới chân bia có một mạch nước trong, lạnh buốt răng. Ngươi vốc mấy ngụm, chỗ rách trên tay se miệng lại.'),them:s===0?'Được '+(p.gold-gold)+' vàng':'Máu và năng lượng đầy lại'}
}
function thuLucLau(){
 if(p.sp<3){thuSau={ke:'Chân ngươi nặng trịch, bước nào cũng lún tới mắt cá. Phải về bến nghỉ đã.'};return}
 explore(true);p.scene=null
 thuSau={ke:'Ngươi vạch bụi lau, mũi giày đá phải một cái hòm gỗ phủ vải dầu. Chốt đồng bật ra đánh tách, bên trong còn nguyên.'}
}
function thuRung(){
 const g=thuGio(),dem=g===3,c=thuChang(),sau=p.at==='đường',[n]=elapsed(),parts=[]
 if(thuSau)parts.push(thuSau.ke,thuSau.them?{t:thuSau.them,cl:'them1'}:null)
 else if(sau)parts.push(dem?'Ngươi đã vào sâu trong rừng lau, bốn phía tối đặc, chỉ nghe lau cọ vào nhau và tiếng thứ gì đó lội bùn ở xa.':'Ngươi đã vào sâu trong rừng lau, ngoái lại không còn thấy bãi đò. Bùn dưới chân lép nhép, đâu đó có mùi thịt ôi.')
 else parts.push(dem?
  'Đò chạm bãi trong bóng tối. Rừng lau Lô Hoa Lâm rì rào bốn phía, ngươi chỉ thấy được một khoảng bằng cái nong dưới ngọn đuốc của người lái đò.':
  'Đò chạm bãi. Rừng lau Lô Hoa Lâm cao quá đầu người, bông lau trắng rụng lấm tấm xuống mặt bùn, đâu đó có tiếng nước nhỏ giọt.',
  'Giữa lối mòn, một vệt kéo in sâu xuống bùn, to bằng thân người, chạy mất hút vào trong.'+(c===1?' Tấm bia Liễu Bi mà Ôn Lam dặn nằm ở cuối lối rẽ bên trái.':c===4?' Bùn hai bên vệt kéo còn chưa kịp se mặt.':''))
 if(c===2||c===5)parts.push('Việc Ôn Lam nhờ đã xong, cô đang chờ ở bến.')
 if(p.quests[24]===2)parts.push('Cái hòm Tử Vân nhờ tìm đã mở được.')
 if(sau&&n>=2&&thuChuaLuu())parts.push('Ngươi đã đi khá xa cọc mốc. Ngã ở đây thì mất hết quãng vừa rồi.')
 parts.push(...thuTinMoi())
 const coc=!sau&&atBell()&&thuChuaLuu()
 return {chinh:thuVan('rung',parts),khoa:'rung',chon:[B('Lần theo vết kéo',thuLanVet,c===4?'main':''),B('Tìm tới bia Liễu Bi',thuTimBia,c===1?'main':''),B('Lục bụi lau',thuLucLau,p.quests[24]===1?'main':''),
  coc?B('Buộc vải vào cọc bãi đò <small>lưu</small>',()=>{thuSau={ke:thuLuu()?'Ngươi buộc một dải vải vào cái cọc ở bãi đò. Có ngã trong rừng lau, ngươi sẽ tỉnh lại ở đây.':'Dải vải tuột khỏi cọc, không buộc được.'}}):null,
  B('Quay về bến',()=>{portal();thuVe('ben')},c===2||c===5?'main':'lui')]}
}

// ═════════ G. TRẬN ĐÁNH ═════════
function thuTenQuai(x){return thuTen[x.id]||foes[x.id].name}
function thuDien(s,x,k){const t=x?thuTenQuai(x):'nó';return s.replaceAll('{q}',t).replaceAll('{Q}',hoa(t)).replaceAll('{k}',k||'')}
// Bốc một câu trong rổ, không trùng câu vừa dùng của cùng nhóm.
function thuBoc(nhom,ro){
 const a=ro.filter(s=>s!==thuLan[nhom]),s=(a.length?a:ro)[Math.floor(Math.random()*(a.length||ro.length))]
 return thuLan[nhom]=s
}
// Báo đòn: chỉ là câu tả. Luật (tên chiêu, cách đỡ) nằm trong ô chi tiết khi bấm vào quái.
function thuChieuSap(f){
 const x=f.es.find(x=>x.hp>0&&incoming(x,f).length);if(!x)return null
 return {x,id:incoming(x,f)[0]}
}
function thuBao(f){
 const w=thuChieuSap(f);if(!w)return ''
 const {x,id}=w,m=foes[x.id]
 if(x.tell&&thuBaoDon[x.id]&&m.mech?.includes(x.tell)&&id===x.tell)return thuBaoDon[x.id]
 return thuDien(thuBaoChung[id]||thuBaoChung.khac,x)
}
function thuThieu(action,i,f,s){
 if(action==='seal')return p.mp<sealCost(s)
 if(action==='skill'){const k=skills[i];return !!k&&!!p.learn[i]&&!f.cd[i]&&k.secret==null&&p.mp<manaCost(k,f,s)}
 return false
}
turn=function(action='hit',i){
 const f=p.fight
 if(!f||!thuTrong())return thuGoc.turn(action,i)
 const s=calc(),n0=fxq.length,t0=f.turn,e=f.es[f.target],hp0=p.hp,gold0=p.gold,lv0=p.lv,tell0=e?.tell,shield0=e?.shield
 const coBao=f.es.some(x=>x.hp>0&&x.tell),dau=f.es[0],choang=f.fx['choáng']||f.fx['đóng băng'],thieu=thuThieu(action,i,f,s)
 const truoc={gold:p.gold,lv:p.lv,do:p.bag.length+p.box.length,tran:elapsed()[0],boi:f.es.find(x=>x.hp>0)||e}
 thuXem=false
 thuGoc.turn(action,i)
 const ev=fxq.slice(Math.min(n0,fxq.length)),nay=p.fight
 if(!nay){ // trận kết thúc
  thuKe=[];thuTranTr=0;fxq.length=0 // hết trận thì không còn ai để số bay bám vào
  if(loss||p.dead){ // d) gục ngã: ghi lại con hạ ngươi và những gì mất so với lần buộc vải
   thuNga={boi:truoc.boi,tran:truoc.tran,vang:Math.max(0,truoc.gold-(p?.gold??0)),cap:Math.max(0,truoc.lv-(p?.lv??0)),do:Math.max(0,truoc.do-((p?.bag.length??0)+(p?.box.length??0)))}
   return
  }
  if(action==='run'&&f.es.some(x=>x.hp>0)){thuSau={ke:'Ngươi quay lưng chạy, lau quất vào mặt rát bỏng, tới khi không còn nghe tiếng đuổi sau lưng mới dám dừng.'};return}
  thuSau={ke:thuHaQuai[dau.id]||hoa(thuTenQuai(dau))+' đổ xuống, không dậy nữa.',them:'Nhặt được '+(p.gold-gold0)+' vàng'+(p.lv>lv0?' • Lên cấp '+p.lv:'')+(p.lv>=3&&lv0<3?' • Tay ngươi đã đủ vững để kết ấn và ném bom đồng':'')}
  return
 }
 if(thieu&&f.turn===t0){
  thuKe=[{t:action==='seal'?'Ngươi kết ấn, đầu ngón tay chỉ lóe một đốm sáng rồi tắt, trong ngực trống rỗng.':'Ngươi gọi '+skills[i].name+', luồng lực vừa dâng tới khuỷu tay thì cạn.'},{t:'Ngươi cần thở lấy một nhịp sau vũ khí, hoặc một ngụm thuốc xanh.'}];return
 }
 if(f.turn===t0){ // không mất lượt
  if(action==='run')thuKe=[{t:'Ngươi định quay đầu chạy, nhưng chân đã mềm nhũn, không nhấc nổi.'}]
  else if(action==='skill')thuKe=[{t:skills[i].name+' chưa dùng lại được, lực trong tay ngươi còn tản mát.'}]
  else if(action==='pot')thuKe=[{t:p.belt[i]?'Ngươi đã uống quá nhiều trong trận này, dạ dày quặn lên, không nuốt thêm được.':'Ngươi sờ thắt lưng, ô thuốc ấy đã trống.'}]
  return
 }
 // Câu 1: việc ngươi làm.
 const trung=ev.find(v=>v.t==='hit'&&v.unit===e.uid),ne=ev.some(v=>v.t==='text'&&v.unit===e.uid&&v.text==='Né'),chan=ev.some(v=>v.t==='text'&&v.unit===e.uid&&(v.text==='Chặn'||v.text==='Miễn'))
 const loai=thuLoai[e.id]||'quy',D=thuDon[p.c]
 let a
 if(choang&&action!=='guard'&&action!=='pot')a=thuBoc('cung',thuCung)
 else if(action==='guard')a=thuDien(thuBoc('thu',tell0?thuThu.dung:thuThu.thuong),e)
 else if(action==='pot')a=thuBoc('thuoc'+i,thuThuoc[i])
 else if(action==='bomb')a=thuDien(thuBoc('bom',thuBom),e)
 else if(action==='seal')a=chan?thuDien(thuBoc('antan',thuAnTan),e):thuDien(thuBoc('an'+i,thuAn[i]),e)+(shield0&&!e.shield?' Lớp màng quanh nó vỡ vụn.':'')
 else if(action==='skill'){const k=skills[i];a=thuDien(ne?thuBoc('chieuhut',thuChieuHut):thuBoc('chieu'+i,thuChieu[i]||thuChieuChung[skillKind(k)]||thuChieuChung['đơn']),e,k.name)}
 else a=chan?thuDien(thuBoc('doi',thuDoi),e):thuDien(thuBoc('don',ne||!trung?D.hut:trung.crit?D.chi:[...D[loai],...D.chung]),e)
 if(e.hp<=0)a=(action==='hit'||action==='skill'||action==='seal'||action==='bomb'?a+' ':'')+(thuHaQuai[e.id]||hoa(thuTenQuai(e))+' đổ xuống, không dậy nữa.')
 // Câu 2: báo đòn lớn nếu có, không thì việc địch làm.
 const bao=thuBao(nay)
 thuKe=[{t:a}]
 if(bao)thuKe.push({t:bao,cl:'bao'})
 else{
  const x=nay.es.find(x=>x.hp>0)||e,d=thuDich[x.id]||thuDichChung,lon=coBao&&p.hp<hp0-s.hp*.15,biDanh=ev.some(v=>v.t==='hit'&&v.unit==='p'),tranh=ev.some(v=>v.t==='text'&&v.unit==='p'&&v.text!=='Thủ'&&v.text!=='Choáng')
  let b=''
  if(biDanh)b=lon?d.lon:thuBoc('dich',d.trung)
  else if((tranh||p.hp>=hp0)&&action!=='guard')b=thuBoc('dich',d.hut)
  if(b)thuKe.push({t:thuDien(b,x)})
 }
}
// Ô chi tiết quái: mọi thông tin luật chơi nằm ở đây, không nằm trong lời kể.
function thuChiTietQuai(x,f){
 const m=foes[x.id],w=incoming(x,f),brain=m.boss?(m.brain+x.phase-1)%5:m.brain
 const ds=[thuDong((x.grade?x.grade+' ':'')+(x.aff?x.aff+' ':'')+m.name+' • cấp '+f.L,'nm'),thuDong('Máu '+Math.max(0,x.hp)+'/'+x.max+' • '+ai[brain],'ty')]
 if(w.length)for(const id of w)ds.push(thuDong('Lượt tới: '+tellText(id)+' → '+(mechs[id]?.answer||'Thủ thế'),'bao'))
 else ds.push(thuDong('Lượt tới: đánh thường'))
 ds.push(thuDong('Chiêu riêng: '+(m.mech||[]).map(id=>mechs[id].name+' ('+mechs[id].answer.toLowerCase()+')').join(' • ')))
 ds.push(thuDong(resistanceInfo(m,x)))
 if(x.elite)ds.push(thuDong('Tinh anh: '+x.elite.join(' / ')))
 if(x.shield)ds.push(thuDong('Khiên '+elements[m.weak]+' • dùng ấn '+elements[m.weak]+' để phá'))
 if(x.bulwark>0)ds.push(thuDong('Khiên huyết '+Math.ceil(x.bulwark)+' • nổ sau '+x.fuse+' lượt'))
 if(x.stacks)ds.push(thuDong('Tích lực ×'+x.stacks))
 const fx=effects(x.fx).split(' • ').filter(Boolean);if(fx.length)ds.push(thuDong('Đang chịu: '+fx.join(' • ')))
 ds.push(thuDong('Chạm lại vào nó để quay về lời kể.','mo'))
 return ds.join('')
}
function thuTranDanh(){
 const f=p.fight,s=calc(),a=activePartner()
 if(!thuKe.length)thuVaoTran()
 if(f.target>=f.es.length||f.es[f.target].hp<=0)f.target=Math.max(0,f.es.findIndex(x=>x.hp>0))
 const thanh=(v,max,cl)=>'<span class="hpbar '+cl+'"><span style="width:'+clamp(v/max*100,0,100)+'%"></span></span>'
 const dich='<div class="dich n'+f.es.filter(x=>x.hp>0).length+'">'+join(f.es,(x,i)=>x.hp<=0?'':B(art(x.id,'quai')+'<b>'+(x.grade?'<em>'+x.grade+'</em> ':'')+hoa(thuTenQuai(x))+'</b>'+thanh(x.hp,x.max,'hp')+'<small>'+x.hp+'/'+x.max+'</small>'+statusRow(i,f),
  ()=>{thuXem=f.target===i?!thuXem:true;f.target=i},(i===f.target?'target':'')+'" data-unit="'+x.uid))+'</div>'
 const phe='<div class="phe"><div class="unit" data-unit="p"><b>'+esc(p.name)+'</b>'+thanh(p.hp,s.hp,'hp')+thanh(p.mp,s.mp,'mp')+statusRow('p',f)+'</div>'+
  (a?'<div class="unit" data-unit="a"><b>'+esc(actorNames[a.id])+'</b>'+thanh(a.hp,maxAlly(a),'hp')+statusRow('a',f)+'</div>':'')+'</div>'
 const cb=comboView(f,s).slice(0,2),chuoi=cb.length?'<div class="chuoi">'+join(cb,c=>'<p'+(c.on?' class="on"':'')+'><b>'+esc(c.name)+'</b> '+c.seq.map((id,i)=>'<span class="'+(i<c.step?'done':i===c.step?'next':'')+'">'+esc(skills[id].name)+'</span>').join(' → ')+'</p>')+'</div>':''
 const x=f.es[f.target]
 const ke=thuXem&&x?'<div class="van ct" data-lat="ke">'+thuChiTietQuai(x,f)+'</div>'+thuLat('ke'):thuVan('ke',thuKe.slice(0,3),'ke')
 // Hành động: chỉ thứ ĐÃ CÓ. Ấn và bom mở từ cấp 3; kỹ năng phải đã học.
 const w=thuChieuSap(f),nenThu=w&&['heavy','stack','reflect','blast','frenzyBurst','boom'].includes(w.id)
 const ds=[B('Đòn thường',()=>turn(),nenThu?'':'main'),B('Thủ thế',()=>turn('guard'),nenThu?'main':'')]
 const hoc=skills.filter(k=>p.learn[k.i]&&!k.passive&&allowedSkill(k.i)).sort((a,b)=>(b.i===p.hot)-(a.i===p.hot))
 for(const k of hoc)ds.push(B(k.name+' <small>'+(f.cd[k.i]?'chờ '+f.cd[k.i]:manaCost(k,f,s)+' nl')+'</small>',()=>turn('skill',k.i),f.cd[k.i]||p.mp<manaCost(k,f,s)?'mo':''))
 if(p.lv>=3){
  if(p.bombs>0)ds.push(B('Ném bom đồng <small>×'+p.bombs+'</small>',()=>turn('bomb')))
  for(const [i,el] of elements.entries())ds.push(B('Ấn '+el+' <small>'+sealCost(s)+' nl</small>',()=>turn('seal',i),p.mp<sealCost(s)?'mo':''))
 }
 ds.push(B('Bỏ chạy',()=>turn('run'),'lui'))
 return {tran:true,cl:'tran',noi:maps[p.map].name+' <small>lượt '+(f.turn+1)+'</small>',chinh:'<div class="tranThan">'+dich+phe+chuoi+ke+'</div>',chon:ds,khoa:'tran',them:true}
}

// ═════════ BẢNG CHỨC NĂNG (thay vào vùng chính) ═════════
let thuMacLoi=''
const thuO9=[[7,'Dây'],[2,'Mũ'],[6,'Nhẫn'],[0,'Vũ khí'],[1,'Giáp'],[3,'Tay trái'],[5,'Găng'],[8,'Đai'],[4,'Giày']]
function thuDongDo(x){
 if(isGear(x))return itemCard(x).replace(/^<span class="card">/,'').replace(/<\/span>$/,'').replace(/<span class="/g,'<span data-o class="')
 const t=detail(x).replace(/Về Chuông đã lưu/,'Về cọc mốc đã buộc vải').split(' • ')
 return thuDong(t[0],'nm',itemColor(x))+thuDong(t.slice(1).join(' • '))+(/^[gr]\d+$/.test(x.id)?thuDong('Khảm được vào món đồ còn lỗ trống. Đã khảm thì không gỡ ra được.','ty'):'')
}
const thuDong1=()=>B('Đóng bảng',()=>{panel='';thuDv='';thuSel=null;thuKham=false},'lui')
function thuBangTui(){
 const town=inTown(),tabs=[['tui','Túi '+p.bag.length],['kho','Kho '+stash.length+'/'+capacity()],['ruong','Rương '+p.box.length]]
 const head=thuTabCon('tui',tabs,thuLat('tui')),tab=thuTab.tui,ds=tab==='kho'?stash:tab==='ruong'?p.box:p.bag
 let s=thuSel;if(s&&!(s.k==='mac'?p.eq[s.i]:s.k===tab&&ds[s.i])){s=thuSel=null;thuKham=false}
 const x=s?(s.k==='mac'?p.eq[s.i]:ds[s.i]):null
 const o=(a,k,i)=>thuONut(art(a.unique||a.word||a.id,''),()=>{thuSel={k,i};thuKham=false;thuMacLoi=''},s&&s.k===k&&String(s.i)===String(i),itemColor(a))
 const html='<div class="bang tui">'+head+'<div class="tuiThan"><div class="bupBe">'+join(thuO9,([i,t])=>p.eq[i]?o(p.eq[i],'mac',i):'<span class="trong">'+(i===3&&p.eq[0]&&isTwoHand(baseOf(p.eq[0]))&&baseOf(p.eq[0]).t!==6?'Khóa':t)+'</span>')+'</div>'+
  '<div class="luoi" data-lat="tui">'+(join(ds,(a,i)=>o(a,tab,i))||'<p data-o class="mo">'+(tab==='tui'?'Túi trống.':tab==='kho'?'Kho chung trống. Đồ gửi ở đây, nhân vật nào của ngươi cũng lấy được.':'Rương riêng trống. Túi đầy thì đồ nhặt được tự về đây.')+'</p>')+'</div></div>'+
  thuChiTiet(x?(thuMacLoi?thuDong(thuMacLoi,'no'):'')+thuDongDo(x)+(p.fight?thuDong('Hết trận mới thay đồ được.','mo'):''):thuDong('Chạm vào một món để xem.','mo')+thuDong('Ô bên trái là đồ đang mặc, lưới bên phải là '+(tab==='tui'?'túi':tab==='kho'?'kho chung':'rương riêng')+'.','mo'))+'</div>'
 const chon=[]
 if(x&&!p.fight){
  const i=s.i
  if(s.k==='mac')chon.push(B('Tháo ra',()=>{delete p.eq[i];give(x);thuSel=null},'main'))
  else if(tab!=='tui')chon.push(B('Lấy về túi',()=>{give(ds.splice(i,1)[0]);thuSel=null},'main'))
  else if(thuKham){
   p.bag.forEach((y,j)=>{if(/^([gr])\d+$/.test(y.id))chon.push(B('Khảm '+(materials[y.id]?.name||y.id),()=>{socket(i,j);thuSel=null;thuKham=false}))})
   chon.push(B('Thôi không khảm',()=>thuKham=false,'lui'))
  }else{
   if(isGear(x)&&!x.known)chon.push(B('Nhận diện <small>còn '+p.scroll+' cuộn</small>',()=>{if(p.scroll){p.scroll--;x.known=true}},'main'))
   else if(isGear(x)&&baseOf(x).t!==15){
    // Lắp không được thì món ở nguyên trong túi và câu báo của engine hiện ngay đầu ô chi tiết.
    const mac=left=>{equip(i,false,left);if(p.bag[i]===x)thuMacLoi=p.log[0][0];else{thuSel=null;thuMacLoi=''}}
    chon.push(B('Trang bị',()=>mac(false),'main'))
    if(baseOf(x).slot===0)chon.push(B('Cầm tay trái',()=>mac(true)))
    if(x.sockets.includes(null)&&p.bag.some(y=>/^([gr])\d+$/.test(y.id)))chon.push(B('Khảm',()=>thuKham=true))
    if(p.merc)chon.push(B('Giao cho lính',()=>{equip(i,true);thuSel=null}))
   }
   if(town)chon.push(B('Bán <small>'+Math.floor(price(x)/3)+' vàng</small>',()=>{p.gold+=Math.floor(price(x)/3);p.bag.splice(i,1);thuSel=null}),
    B('Gửi kho',()=>{if(stash.length>=capacity())return log('Kho chung đầy.');stash.push(...p.bag.splice(i,1));thuSel=null}))
   else chon.push(B('Cất rương riêng',()=>{p.box.push(...p.bag.splice(i,1));thuSel=null}))
  }
 }
 if(!thuKham)chon.push(thuDong1())
 return {chinh:html,chon,khoa:'tui'+tab+(s?s.k+s.i:'')+thuKham}
}
function thuBangKyNang(){
 const sheet=calc(),b=p.nt.record.branch,tabs=b?.replace?[]:trees.slice(p.c*3,p.c*3+3).map((t,i)=>[i,t])
 if(b)tabs.push([3,secretNames[b.h]])
 const head=thuTabCon('kn',tabs,'Điểm '+p.kp),tab=thuTab.kn
 const ds=tab===3?skills.filter(k=>k.secret===b.h):skills.slice(p.c*27+tab*9,p.c*27+tab*9+9)
 if(thuSel?.k!=='kn'||!ds.some(k=>k.i===thuSel.i))thuSel={k:'kn',i:(ds.find(k=>k.i===p.hot)||ds[0]).i}
 const k=skills[thuSel.i],n=p.learn[k.i]||0,bonus=n?rankExtra(sheet,k):0,delay=Math.max(k.cd?1:0,k.cd-Math.min(BT.cdCap,sheet.mods[13]))
 const duoc=p.kp>0&&p.lv>=k.level&&(k.pre==null||p.learn[k.pre])&&n<20&&allowedSkill(k.i)
 const dong=[thuDong(k.name+' '+n+'/20'+(bonus?' +'+bonus:''),'nm'),thuDong('Học được từ cấp '+k.level+(k.pre!=null?' • cần 1 điểm ở '+skills[k.pre].name:''),p.lv<k.level||(k.pre!=null&&!p.learn[k.pre])?'no':'ty')]
 if(k.secret!=null)dong.push(thuDong(k.role+' • '+k.description),thuDong(k.passive?'Luôn có tác dụng':k.cost+' năng lượng • hồi '+delay+' lượt'))
 else{const t=skillLines(k,n+bonus);dong.push(thuDong(skillUse(k,n+bonus,sheet),'ty'),thuDong(t.main),thuDong(t.sub),...t.res.map(r=>thuDong(r,'ty')))}
 if(p.hot===k.i)dong.push(thuDong('Đang gán làm chiêu nhanh: đứng đầu hàng nút trong trận.','on'))
 const html='<div class="bang kn">'+head+'<div class="luoiKn">'+join(ds,x=>{const m=p.learn[x.i]||0;return B(art(x.id,'')+'<b>'+x.name+'</b><small>'+m+'/20</small>',()=>thuSel={k:'kn',i:x.i},'o chu'+(x.i===k.i?' active':'')+(m?'':' mo')+(p.hot===x.i?' ghim':''))})+'</div>'+thuChiTiet(dong.join(''))+'</div>'
 return {chinh:html,khoa:'kn'+k.i,chon:[duoc?B(n?'Nâng lên '+(n+1):'Học',()=>learn(k.i),'main'):null,
  n&&!k.passive&&p.hot!==k.i?B('Gán phím',()=>p.hot=k.i):null,
  n&&!k.passive&&p.fight?B('Thi triển',()=>{panel='';turn('skill',k.i)}):null,thuDong1()]}
}
const thuChiSo=[
 'Sức quyết định đòn đánh của Cuồng Chiến và Hiệp Sĩ Thánh: cứ 2 điểm thêm 1 công. Vũ khí và giáp nặng đòi đủ Sức gốc mới dùng được.',
 'Nhanh giúp đánh trúng và chí mạng: mỗi điểm thêm 3 chính xác, 1 giáp, 1 thể lực; cứ 3 điểm thêm 1% chí mạng. Với Xạ Thủ, cứ 2 điểm còn thêm 1 công.',
 'Thể là sức chịu đựng: mỗi điểm thêm 4 máu và 1 thể lực; cứ 18 điểm thì mỗi lượt tự hồi thêm 1 máu.',
 'Năng là bể năng lượng: mỗi điểm thêm 3 năng lượng. Với Pháp Sư và Tử Linh Sư, cứ 2 điểm còn thêm 1 công.'
]
function thuBangNhanVat(){
 const s=calc(),a=companion(),tabs=[['cs','Chỉ số'],['cd','Chiến đấu'],['dt','Đặc tính'],['ht','Huyết Tế']]
 if(a||p.merc)tabs.push(['dc','Đi cùng'])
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
  than='<div class="dongs" data-lat="nv">'+[['Công',s.atk],['Giáp',s.def],['Chính xác',s.ar],['Chặn',s.block+'%'],['Chí mạng',Math.floor(s.crit)+'%'],['Máu tối đa',s.hp],['Năng lượng tối đa',s.mp],['Thể lực',p.sp+'/'+s.sp],['Hồi máu mỗi lượt',s.regen],['Hút máu',s.life+'%'],['Hút năng lượng',s.mana+'%'],['Tìm đồ',s.mf+'%'],...elements.map((v,i)=>['Kháng '+v,s.res[i]+'%'])].map(([a,b])=>'<p data-o class="cap"><span>'+a+'</span><b>'+b+'</b></p>').join('')+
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
  than=thuVan('nv',['Ma vật gom sinh lực của người chết về chín tòa tháp. Người ta gọi việc ấy là Huyết Tế. Nó càng đầy thì quái ngoài trấn càng mạnh.',
   {t:'Mức đã tích: '+blood().toFixed(2)+' • tốc độ gom '+(p.nt.closed?0:bloodRate())+'% • đã phá '+p.nt.cores.length+'/9 lõi tháp',cl:'them1'},
   {t:'Quái đang mạnh thêm '+(danger()*100).toFixed(1)+'% vì Huyết Tế.',cl:'them1'},
   {t:checkpoint?'Từ lần buộc vải gần nhất ở '+bellName(checkpoint.p)+': '+n+' trận, '+m+' phút chưa được giữ lại.':'Ngươi chưa buộc vải vào cọc mốc lần nào.',cl:'them1'}])
 }else{
  than=thuVan('nv',[a?actorNames[a.id]+' đi cùng ngươi, cấp '+a.lv+'. Máu '+a.hp+'/'+maxAlly(a)+', năng lượng '+a.mp+'/'+NT.mana+'.'+(a.dead?' Đang trọng thương, không ra trận được.':a.rest?' Đang nghỉ.':''):'',
   p.merc?'Người lính mượn của Vân Đằng: máu '+p.merc.hp+'/'+mercMax()+'.'+(p.merc.hp?'':' Đã gục, về cầu đò gặp Vân Đằng.'):''])
 }
 chon.push(thuDong1())
 return {chinh:'<div class="bang nv">'+head+than+'</div>',chon,khoa:'nv'+tab+(thuSel?.i??'')}
}
function thuBangNhiemVu(){
 const ds=campaignQuests.filter(q=>q.a===0&&(p.quests[q.i]>0||available(q)&&(q.i<6?q.i===campaignQuests.find(x=>x.a===0&&!x.side&&p.quests[x.i]!==3)?.i:q.i===24))).sort((a,b)=>(p.quests[a.i]===3)-(p.quests[b.i]===3))
 if(!ds.length)return {chinh:'<div class="bang">'+thuVan('qv',['Chưa có việc nào. Ôn Lam đang chờ ở bến.'])+'</div>',chon:[thuDong1()],khoa:'qv'}
 if(thuSel?.k!=='qv'||!ds.some(q=>q.i===thuSel.i))thuSel={k:'qv',i:ds[0].i}
 const q=quests[thuSel.i],v=p.quests[q.i],n=npcs.find(n=>n.id===q.npc).name,t=thuViec[q.i]
 const ten=q=>thuViec[q.i]?.ten||q.name.replace(' • ',' ở ').replace(' tại ',' ở ')
 const trangThai=['Chưa nhận','Đang làm','Xong, chờ báo','Đã báo xong']
 const html='<div class="bang qv"><div class="tabCon"><b>Việc ở Vô Ảnh Tân</b><em>'+thuLat('qv')+'</em></div><div class="dsViec" data-lat="qv">'+join(ds,x=>thuONut('<b>'+ten(x)+'</b><small>'+trangThai[p.quests[x.i]]+'</small>',()=>thuSel={k:'qv',i:x.i},x.i===q.i,'','hang'+(p.quests[x.i]===3?' mo':'')))+'</div>'+
  thuChiTiet(thuDong(ten(q),'nm')+thuDong(t?t.ghi[v]:[n+' có việc muốn nhờ, tới gặp ở trấn.','Đang làm. Xong thì về gặp '+n+'.','Đã xong, về báo cho '+n+'.','Đã báo xong.'][v])+thuDong('Người nhờ: '+n+(q.side?' • việc phụ':''),'ty')+thuDong('Thưởng: '+q.xp*(p.diff+1)+' kinh nghiệm, '+q.gold+' vàng, '+(q.side?'2 điểm chỉ số và một viên ngọc':'1 điểm kỹ năng và một món đồ'),'ty'))+'</div>'
 return {chinh:html,chon:[thuDong1()],khoa:'qv'}
}
const thuNoiTa=['Trấn bến sông nơi dân chạy nạn dồn về. Có lò rèn, quán thuốc, dãy chợ, kho và cầu đò.','Rừng lau bên kia sông, cách bến một quãng đò. Có tấm bia Liễu Bi, vệt kéo của ma vật và những cái hòm dân chạy nạn giấu lại.',
 'Bãi sắt phía dưới rừng lau, nơi một tòa tháp vừa dựng. Ngoài phạm vi bản thử.','Đầm dâu sau bãi sắt. Ngoài phạm vi bản thử.','Cửa sông, chặng cuối của vùng này. Ngoài phạm vi bản thử.']
function thuBangBanDo(){
 const ds=maps.slice(0,5)
 if(thuSel?.k!=='bd')thuSel={k:'bd',i:p.map}
 const m=maps[thuSel.i],day=p.map===m.i,sau=p.at==='đường'
 const html='<div class="bang bd"><div class="tabCon"><b>Vùng I • quanh Vô Ảnh Tân</b></div><div class="dsViec">'+join(ds,x=>B('<b>'+(p.map===x.i?'● ':p.way.includes(x.i)?'◆ ':canGo(x.i)?'◇ ':'')+x.name+'</b><small>'+(p.map===x.i?'ngươi đang ở đây':x.i>1?'chưa tới được':x.z?'quái cấp '+(x.level+p.diff*18):'trấn')+'</small>',()=>thuSel={k:'bd',i:x.i},'o hang'+(x.i===m.i?' active':'')+(x.i>1?' mo':'')))+'</div>'+
  thuChiTiet(thuDong(m.name,'nm')+thuDong(thuNoiTa[m.i])+(m.i<=1&&!day?thuDong(p.fight?'Đang giữa trận, không đi được.':sau?'Ngươi đang ở sâu trong rừng lau, phải quay ra bãi đò đã.':canGo(m.i)?'Đi đò một quãng là tới.':'Chưa có lối tới.','ty'):''))+'</div>'
 const di=m.i<=1&&!day&&!p.fight&&canGo(m.i)
 return {chinh:html,khoa:'bd'+m.i,chon:[di?B(m.i===0?'Quay về bến':'Đi đò sang '+m.name,()=>{panel='';if(m.i===0)portal();else travel(m.i);thuVe('ben')},'main'):null,thuDong1()]}
}
function thuBangNhatKy(){
 const head=thuTabCon('nk',[['ghi','Ghi chép'],['tc','Tuỳ chọn']],thuLat('nk'))
 if(thuTab.nk==='tc')return {chinh:'<div class="bang nk">'+head+thuVan('nk',['Tạm dừng để lưu ô, đổi phím, chỉnh âm. Giao diện cũ là bảng điều khiển của bản đang chạy ở link chính.'])+'</div>',khoa:'nktc',
  chon:[B('Tạm dừng',()=>{panel='';navigate('Tạm dừng')}),B(muted?'Bật âm':'Tắt âm',toggleSound),B('Về giao diện cũ',()=>{panel='';thuCu=true}),thuDong1()]}
 const ds=p.log.filter(([s])=>!thuLoreCu(s)).slice(0,60)
 return {chinh:'<div class="bang nk">'+head+'<div class="dongs" data-lat="nk">'+(join(ds,([s,c])=>'<p data-o style="color:'+c+'">'+esc(thuSach(s))+'</p>')||'<p data-o class="mo">Chưa có gì để ghi.</p>')+'</div></div>',chon:[thuDong1()],khoa:'nk'}
}
// Quầy Bắc Thần: lưới hàng + ô chi tiết cố định, mua ngay tại chỗ.
function thuBangHang(){
 if(Date.now()>p.until)refresh()
 const ten=['Bình máu','Bình năng lượng','Bình toàn hồi','Bình giải độc'],ta=['Uống vào hồi lại một phần máu.','Uống vào hồi lại sáu phần mười năng lượng.','Hồi cả máu lẫn năng lượng.','Giải mọi thứ đang bám trên người, hồi đầy thể lực, và tăng kháng bốn hệ trong vài lượt.']
 const ds=[...[0,1,2,3].map(i=>({o:'<i class="lo b'+i+'"></i>',ten:ten[i],ta:ta[i]+' Đang có '+p.belt[i]+'.',gia:8,mua:()=>p.belt[i]++})),
  {o:'<i class="lo cuon"></i>',ten:'Cuộn nhận diện',ta:'Mở một món đồ chưa rõ dòng. Đang có '+p.scroll+'.',gia:6,mua:()=>p.scroll++},
  ...(p.lv>=3?[{o:'<i class="lo bom"></i>',ten:'Bom đồng',ta:'Ném trong trận, nổ trúng mọi con quái. Đang có '+p.bombs+'.',gia:18,mua:()=>p.bombs++}]:[]),
  ...jewels.map(x=>({x:{id:x.id},gia:x.cost,mua:()=>give({id:x.id})})),
  ...p.shop.map((x,i)=>({x,gia:price(x),mua:()=>give(p.shop.splice(i,1)[0])}))]
 if(thuSel?.k!=='hang'||!ds[thuSel.i])thuSel={k:'hang',i:0}
 const d=ds[thuSel.i]
 const html='<div class="bang bHang"><div class="tabCon"><b>Quầy Bắc Thần</b><em>Ngươi có '+p.gold+' vàng '+thuLat('hang')+'</em></div><div class="luoi" data-lat="hang">'+join(ds,(a,i)=>thuONut(a.x?art(a.x.unique||a.x.word||a.x.id,''):a.o,()=>thuSel={k:'hang',i},i===thuSel.i,a.x?itemColor(a.x):'#b9ad98'))+'</div>'+
  thuChiTiet((d.x?thuDongDo(d.x):thuDong(d.ten,'nm')+thuDong(d.ta))+thuDong('Giá '+d.gia+' vàng',p.gold<d.gia?'no':'ty'))+'</div>'
 return {chinh:html,khoa:'hang',chon:[B('Mua <small>'+d.gia+' vàng</small>',()=>pay(d.gia,d.mua),'main'),B('Bán đồ trong túi',()=>{thuDv='';panel='Túi';thuTab.tui='tui';thuSel=null}),B('Thôi không mua nữa',()=>{thuDv='';thuSel=null},'lui')]}
}
// Lò rèn: lưới đồ đang mặc + ô chi tiết cố định.
function thuBangLo(){
 const eq=Object.entries(p.eq),v=eq.reduce((s,[,x])=>s+40-x.dur,0)
 if(thuSel?.k!=='lo'||!p.eq[thuSel.i])thuSel=eq.length?{k:'lo',i:eq[0][0]}:null
 const x=thuSel?p.eq[thuSel.i]:null
 const html='<div class="bang bLo"><div class="tabCon"><b>Lò rèn của Đỉnh Vũ</b><em>Ngươi có '+p.gold+' vàng '+thuLat('lo')+'</em></div><div class="luoi" data-lat="lo">'+(join(eq,([i,a])=>thuONut(art(a.unique||a.word||a.id,''),()=>thuSel={k:'lo',i},thuSel&&String(thuSel.i)===String(i),itemColor(a)))||'<p data-o class="mo">Ngươi không mặc món nào để sửa.</p>')+'</div>'+
  thuChiTiet(x?thuDongDo(x):thuDong('Đỉnh Vũ chỉ sửa và rèn đồ ngươi đang mặc.','mo'))+'</div>'
 return {chinh:html,khoa:'lo',chon:[v?B('Sửa hết đồ đang mặc <small>'+v+' vàng</small>',()=>pay(v,()=>eq.forEach(([,x])=>x.dur=40)),'main'):null,
  x&&x.power<30?B('Rèn +1 công <small>120 vàng</small>',()=>pay(120,()=>x.power++)):null,B('Thôi không sửa nữa',()=>{thuDv='';thuSel=null},'lui')]}
}
function thuBang(){
 if(panel&&!thuTabs.includes(panel))panel=''
 if(panel)return ({'Túi':thuBangTui,'Nhân vật':thuBangNhanVat,'Kỹ năng':thuBangKyNang,'Nhiệm vụ':thuBangNhiemVu,'Bản đồ':thuBangBanDo,'Nhật ký':thuBangNhatKy})[panel]()
 if(p.fight||p.map!==0)thuDv=''
 if(thuDv==='hang'&&thuNoi==='bacthan')return thuBangHang()
 if(thuDv==='lo'&&thuNoi==='lo')return thuBangLo()
 thuDv='';return null
}

// ═════════ ĐỌC TRUYỆN, CHỌN NHÁNH, GỤC NGÃ — cùng một khung ═════════
// b) Tiêu đề theo lore mới; không lặp tên nơi.
const thuTieuDe={hoi0_truoc:'Ngày khe nứt mở',hoi0_thuc:'Quán bỏ hoang ven đường',hoi_a0:'Bến Vô Ảnh Tân'}
function thuTenTrang(a){
 if(thuTieuDe[a.id])return thuTieuDe[a.id]
 const t=a.title.replace(/^(Nhận việc|Trở về) • /,'').split(' • ')[0]
 return thuCam.test(t)||/^Hồi \d/.test(t)||t.length>22?thuTenNoi[thuNoi]&&p.map===0?thuTenNoi[thuNoi]:maps[p.map].name:t
}
function thuDocTiep(){
 const a=currentPage(),r=p.reading
 do{finishSpeech(p);if(r.at+1<a.lines.length){r.at++;r.done=false}else{endReading(p);return}}while(!spoken(a.lines[r.at],p).length)
}
dialogueView=function(a){
 if(replay||!thuTrong())return thuGoc.dialogueView(a)
 const r=startReading(p,a.id),said=spoken(a.lines[r.at],p),full=panoramaFor(a),guest=portraitFor(a)
 sky(full||maps[p.map].id)
 const chinh=(guest&&!full?'<div class="gap">'+art(guest,'chanDung')+'</div>':'')+
  '<div class="van doc" data-lat="doc">'+join(said,d=>'<p data-o class="'+(d.speakerId===narr?'dan':'thoai')+'">'+(d.speakerId===narr?'':'<b>'+(d.speakerId===heroId?'Ngươi':actorNames[d.speakerId])+'</b> ')+esc(d.text)+'</p>')+'</div>'+thuLat('doc')
 return thuKhung({cl:'doc',noi:thuTenTrang(a)+' <small>'+(r.at+1)+'/'+a.lines.length+'</small>',chinh,khoaDay:true,khoa:'doc',chon:[B('Tiếp tục',thuDocTiep,'main'),
  openingIds.includes(a.id)?B('Bỏ qua mở đầu',()=>skipOpening(p),'lui'):B('Bỏ qua đoạn này',()=>endReading(p),'lui')]})
}
// Chọn nhánh khi báo việc phụ. Việc của Tử Vân viết riêng; việc khác (ngoài bản thử) dùng chữ sẵn có nếu không dính lore cũ.
const thuNhanh={24:{ke:'Tử Vân lật nắp hòm. Bên trong có một túi bạc cứu tế của trấn và tấm vé chuyến đò chưa về của lão Độ Phu. Cậu nhìn túi bạc, rồi nhìn ngươi, bút dừng trên trang sổ. Đem bạc thuê người đi tìm lão thì chính ngươi phải vác sào dẫn đường, tay chân cứng thêm. Giữ lại thì trấn chia cho ngươi một phần.',
 chon:['Thuê người đi tìm <small>Sức +4</small>','Giữ bạc cho trấn <small>180 vàng</small>']}}
choiceView=function(){
 if(!thuTrong())return thuGoc.choiceView()
 const q=quests[p.pendingChoice],t=thuNhanh[q.i],n=npcs.find(n=>n.id===q.npc)
 sky(maps[p.map].id)
 return thuKhung({noi:thuViec[q.i]?.ten||q.name.split(' • ')[0],khoaDay:true,khoa:'nhanh',
  chinh:'<div class="gap">'+art(q.npc,'chanDung')+'<div class="ten"><b>'+n.name+'</b></div></div>'+thuVan('nhanh',[t?t.ke:thuCam.test(q.text)?n.name+' chờ ngươi quyết.':q.text,t?null:{t:'Cách thứ nhất: '+choices[q.a][0]+'. Cách thứ hai: '+choices[q.a][1]+'.',cl:'them1'}]),
  chon:[0,1].map(j=>B(t?t.chon[j]:(j?'Cách thứ hai':'Cách thứ nhất')+' <small>'+(j?'180 vàng':stats[q.a]+' +4')+'</small>',()=>chooseBranch(j),j?'':'main'))})
}
// d) Gục ngã: ngươi gục thế nào, tỉnh lại ở đâu, mất gì.
function thuGucNga(){
 const g=thuNga||{},x=g.boi,noi=p.map===0?'bến Vô Ảnh Tân':'bãi đò Lô Hoa Lâm'
 const mat=[g.tran?g.tran+' trận vừa đánh':'',g.vang?g.vang+' vàng':'',g.cap?g.cap+' cấp vừa lên':'',g.do?g.do+' món nhặt dọc đường':''].filter(Boolean)
 sky(maps[p.map].id)
 return thuKhung({cl:'nga',noi:'Ngươi gục ngã',khoa:'nga',chinh:thuVan('nga',[
  thuDien(x?thuGuc[thuLoai[x.id]||'khac']:thuGuc.khac,x),
  'Lúc mở mắt, ngươi nằm co cạnh cái cọc mốc ở '+noi+', dải vải ngươi buộc hôm trước phất phơ ngay trên đầu, người lái đò đang vẩy nước sông vào mặt ngươi.',
  mat.length?'Những gì có sau lần buộc vải ấy đều không còn: '+mat.join(', ')+'.':'Ngươi sờ lại người, mọi thứ vẫn y nguyên lúc buộc vải.']),
  chon:[B('Chống tay đứng dậy',()=>{loss='';panel='';thuNga=null;thuVe(p.map===0?'do':'ben')},'main')]})
}
function thuMatHan(){
 sky(maps[p.map].id)
 return thuKhung({cl:'nga',noi:'Hết đường',khoa:'mat',khoaDay:true,chinh:thuVan('nga',[
  thuDien(thuNga?.boi?thuGuc[thuLoai[thuNga.boi.id]||'khac']:thuGuc.khac,thuNga?.boi),
  p.hc?'Ngươi đã chọn đường sinh tử. Không có dải vải nào kéo ngươi về.':'Ngươi chưa buộc dải vải nào vào cọc mốc, nên không có chỗ nào để tỉnh lại.',
  'Người lái đò vớt được cây vũ khí của ngươi mấy hôm sau, đem cắm ở đầu cầu ván.']),
  chon:[B('Trở về màn hình chính',home,'main')]})
}

const thuTenNoi={ben:'Bến Vô Ảnh Tân',onlam:'Bến Vô Ảnh Tân',lo:'Lò rèn',thuoc:'Quán thuốc',cho:'Dãy chợ',bacthan:'Quầy tạp hóa',tieudat:'Dãy chợ',kho:'Cửa kho',tuvan:'Hiên kho',do:'Cầu đò',vandang:'Cầu đò'}
game=function(){
 if(!p||!thuTrong())return thuGoc.game()
 if(p.dead)return thuMatHan()
 if(loss)return thuGucNga()
 if(p.scene!==null)p.scene=null
 const m=maps[p.map],s=calc(),f=p.fight
 for(let k of ['hp','mp','sp'])p[k]=Math.min(p[k],s[k])
 sky(m.id)
 const bang=thuBang(),nen=f?thuTranDanh():p.map===0?thuTran():thuRung()
 const o=bang?{...nen,chinh:bang.chinh,chon:bang.chon,khoa:bang.khoa,them:false,cl:(nen.cl||'')+' coBang'}:nen
 o.noi??=p.map===0?thuTenNoi[thuNoi]:m.name
 return thuKhung(o)
}
render()

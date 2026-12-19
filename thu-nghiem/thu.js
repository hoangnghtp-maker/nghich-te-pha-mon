// BẢN THỬ GIAO DIỆN — chỉ phủ lên chuỗi: tạo nhân vật → trấn Vô Ảnh Tân → Lô Hoa Lâm → một trận → về trấn.
// Tệp này nạp SAU mọi tệp của game và chỉ thay cách TRÌNH BÀY. Không đổi dữ liệu, bản lưu, cân bằng.
// Ngoài phạm vi (bản đồ khác, hầm, tháp, giới) game tự quay về giao diện cũ.
// Quy tắc viết: xem BAN_THU_GIAO_DIEN.md.
let thuNoi='ben',thuLoi='',thuKe=[],thuTin=[],thuBang=false,thuCu=false,thuMo=false,thuMuc=null,thuNhac='',thuHoi=false,thuDv=false,thuSau=null,thuLuot={},thuRu=false
const thuGoc={game,creation,rootMenu,turn,log}
const P=s=>'<p>'+s+'</p>'

// ───────── Phạm vi ─────────
function thuTrong(){return !!p&&!thuCu&&!p.realm&&p.den===null&&p.map<=1&&p.scene===null&&!p.dead&&!p.finale&&p.fight?.kind!=='tháp'}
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
function thuNhatKy(){return join(p.log.filter(([s])=>!thuLoreCu(s)).slice(0,40),([s,c])=>'<p style="color:'+c+'">'+esc(thuSach(s))+'</p>')||P('Chưa có gì để ghi.')}
// Đổi vài dòng máy móc thành câu kể; bỏ đuôi "• tên người".
function thuSach(s){
 if(s.startsWith('Hoàn tất • ')){const q=quests.find(q=>s.includes(q.name));return q?'Việc '+npcs.find(n=>n.id===q.npc).name+' nhờ đã xong.':'Việc nhận làm đã xong.'}
 if(s==='Thiếu vàng.')return 'Ngươi dốc túi ra đếm, không đủ vàng.'
 if(s==='Y Sư đã hồi sức cho bạn.')return 'Thanh Liên chữa thương cho ngươi.'
 return s
}
function thuTinMoi(){
 const a=thuTin.filter(([s])=>!(p.map===1&&s.startsWith('Hoàn tất'))&&/^(Nhận |Lên cấp|Túi đầy|Thiếu vàng|Hoàn tất|Nhận chìa)/.test(s))
 return a.length?'<div class="tin">'+join(a,([s,c])=>'<p style="color:'+c+'">'+esc(thuSach(s))+'</p>')+'</div>':''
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
 const chon=(t,i,on,fn)=>B(t.name+'<small class="nho">'+stats[t.up]+' +'+t.amount+', '+stats[t.down]+' −2</small>',fn,on?'active':'')
 return '<section class="create thuTao">'+
 '<div class="dau">'+B('‹ Quay về',home)+'<span>Ngươi thức tỉnh theo kiểu nào?</span></div>'+
 '<div class="lop">'+join(classes,(v,i)=>B(v.name,()=>chosen=i,i===chosen?'active':''))+'</div>'+
 art(c.id+'_lung','hero lung')+
 '<div class="ta">'+P(thuLop[chosen])+'</div>'+
 '<p class="chiSo">'+stats.map((s,i)=>s+' '+c.base[i]).join(' · ')+' · quen dùng '+c.fav.map(i=>types[i].toLowerCase()).join(', ')+'<br>Ba nhánh kỹ năng: '+trees.slice(chosen*3,chosen*3+3).join(', ')+'</p>'+
 '<label class="ten">Tên ngươi <input maxlength="24" id="hero" aria-label="Tên" value="'+esc(hero)+'"></label>'+
 B((thuMo?'▾':'▸')+' Xuất thân và đặc tính <small class="nho">đã chọn sẵn, đổi nếu muốn</small>',()=>thuMo=!thuMo,'moRong')+
 (thuMo?'<div class="them">'+P('Một xuất thân')+'<div class="luoi">'+join(traits.slice(0,4),(t,i)=>chon(t,i,i===origin,()=>origin=i))+'</div>'+P('Hai đặc tính, đang chọn '+pair.length+'/2')+'<div class="luoi">'+join(traits.slice(4,16),(t,j)=>{const i=j+4;return chon(t,i,pair.includes(i),()=>{if(pair.includes(i))pair=pair.filter(n=>n!==i);else{if(pair.length===2)pair.shift();pair.push(i)}})})+'</div>'+
 '<label class="sinhTu"><input type="checkbox" id="hard" '+(hard?'checked':'')+'> Sinh tử: ngã một lần là mất nhân vật</label></div>':'')+
 B('Lên đường',()=>{if(pair.length===2){resume(slot,null);create(chosen,hero.trim().replace(/[<>]/g,'')||'Lữ khách',[origin,...pair],hard);p.log=p.log.filter(([s])=>!thuLoreCu(s));let queue=p.queue;p.queue=[];if(!save()){p=null;alert('Không ghi được ô lưu');return}p.queue=queue;creating=false;branch=0;thuVe('ben')}},'main')+
 (pair.length===2?'':P('Cần chọn đủ hai đặc tính.'))+'</section>'
}

// ───────── A–C. Trấn Vô Ảnh Tân ─────────
function thuVe(noi){thuNoi=noi;thuLoi='';thuNhac='';thuHoi=false;thuDv=false;thuRu=false;thuSau=null;window.scrollTo(0,0)}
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
  ta:['Đỉnh Vũ quay lưng ra cửa, nện búa xuống một lưỡi giáo còn đỏ, tàn lửa bắn lên tạp dề da. Ông không ngẩng lên, chỉ hất cằm về cái ghế đẩu.',
      'Lò đã ủ than. Đỉnh Vũ ngồi mài một lưỡi rìu dưới ngọn đèn dầu, đá mài rít từng hồi, mồ hôi trên cổ ông còn chưa khô.'],
  noi:['Lò này lò mượn, bễ hở, than ẩm. Lò của ta nằm bên kia rừng lau, giờ ma vật nó ngủ trong ấy.','Đưa đồ đây thì đưa, đừng đứng ngó. Nhóc cầm vũ khí kiểu đó, ba hôm nữa lại vác tới cho ta sửa.']},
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
// Việc Ôn Lam giao: lời mời viết riêng cho q0, q1; việc về sau (ngoài bản thử) dùng tên việc sẵn có.
const thuViec={
 0:{moi:'Liễu Bi là tấm bia đá ở bìa rừng lau, người ta bảo mấy hôm nay mặt bia cứ rịn nước. Ngươi ra xem giúp ta, tiện làm quen tay chân luôn.',nhan:'Nhận lời ra Liễu Bi',tra:'Kể chuyện tấm bia'},
 1:{moi:'Ngoài rừng lau có mấy thứ cứ chặn lối ra bến, đò chở người chạy nạn không dám cập. Ngươi dẹp một trận cho chúng dạt đi.',nhan:'Nhận lời dẹp lối rừng lau',tra:'Báo đã dẹp xong'},
 24:{moi:'Mấy nhà chạy khỏi Lô Hoa Lâm còn giấu hòm trong bụi lau. Tiền bối tiện đường thì mở giúp một cái, xem còn gì, tiểu đệ ghi vào sổ.',nhan:'Nhận lời tìm hòm trong bụi lau',tra:'Báo đã mở được hòm'}
}
function thuViecCua(n){
 const q=campaignQuests.find(q=>q.npc===n.id&&q.a===0&&p.quests[q.i]!==3&&available(q))
 if(!q)return null
 const v=p.quests[q.i],t=thuViec[q.i]||{moi:'',nhan:'Nhận việc: '+q.name.split(' • ')[0],tra:'Báo việc đã xong'}
 return {q,v,t}
}
function thuGap(id,ve,tenVe){
 const n=npcs.find(n=>n.id===id),g=thuNguoi[id],viec=thuViecCua(n);discover(id)
 let chon=''
 if(viec&&viec.v===0)chon+=B(viec.t.nhan,()=>{quest(viec.q.i);thuLoi=''},'main')
 if(viec&&viec.v===2)chon+=B(viec.t.tra,()=>{quest(viec.q.i);thuLoi=''},'main')
 if(id==='n0'&&!companion()&&p.quests[40]!==3&&!p.nt.lost)chon+=B('Rủ một người đi cùng',()=>thuRu=!thuRu,p.quests[0]===0?'':'')
 if(id==='n3')chon+=B('Nhờ chữa thương',()=>{rest();thuLoi='';thuNhac='Thanh Liên áp bàn tay lên vai ngươi, hơi ấm chạy dọc sống lưng, chỗ đau dịu dần rồi mất hẳn.'})
 if(id==='n1')chon+=B(thuDv?'Thôi không mua nữa':'Xem hàng',()=>thuDv=!thuDv)
 if(id==='n2')chon+=B(thuDv?'Thôi không sửa nữa':'Nhờ sửa và rèn đồ',()=>thuDv=!thuDv)
 if(id==='n4')chon+=B(thuDv?'Thôi không mua nữa':'Hỏi giá mấy cái bọc',()=>thuDv=!thuDv)
 if(id==='n5')chon+=B(thuDv?'Đóng kho':'Mở kho gửi đồ',()=>thuDv=!thuDv)
 if(id==='n6')chon+=B(thuDv?'Thôi không mượn nữa':'Hỏi mượn một lính',()=>thuDv=!thuDv)
 chon+=B('Hỏi chuyện',()=>thuNoiChuyen(n))+B(tenVe,()=>thuVe(ve),'lui')
 const moi=viec&&viec.v===0&&viec.t.moi&&!thuLoi?viec.t.moi:''
 return '<div class="gap">'+art(id,'chanDung')+'<div class="ten"><b>'+n.name+'</b><em>'+g.vai+'</em></div></div>'+
 '<div class="ta">'+P(thuTa(n))+(thuNhac?P(thuNhac):'')+'</div>'+
 (thuLoi||moi?'<p class="noi">“'+(thuLoi||moi)+'”</p>':'')+
 (thuRu&&id==='n0'?thuRuNguoi():'')+thuTinMoi()+
 '<nav class="chon">'+chon+'</nav>'+
 (thuDv?'<div class="dichVu">'+(id==='n1'||id==='n4'||id==='n2'||id==='n6'?'<p class="vang">Ngươi có '+p.gold+' vàng</p>':'')+service(n)+'</div>':'')
}
// Bốn người có thể đi cùng (mục 8 của lore): mỗi người một câu, theo tính cách và lý do đã duyệt.
const thuBan=[
 ['Ôn Lam','bắn cung, thuộc đường sông','Ta đi. Đằng nào ta cũng phải tìm cha, đi một mình thì ta không muốn.'],
 ['Đỉnh Vũ','vác rìu, đứng mũi chịu đòn','Lò của ta ở ngoài ấy. Đi thì đi, khỏi hỏi nhiều.'],
 ['Thanh Liên','cầm khiên, chữa thương','Được. Đường thông tới đâu, thuốc theo tới đó.'],
 ['Huyền Mặc','gọi thứ còn sót lại trong xác dậy','Ta tìm người mất tích. Cùng đường.']
]
function thuRuNguoi(){
 return '<div class="ru">'+P('Ôn Lam hất hàm về phía bến, nơi mấy người đang giúp đội canh dỡ hàng. Bốn người ở đây đã thức tỉnh, kể cả cô. Ngươi chỉ rủ được một.')+
 join(allies,([n],i)=>B('<b>'+thuBan[i][0]+'</b> <small class="nho">'+thuBan[i][1]+'</small>',()=>{recruit(i);thuRu=false;if(companion())thuNhac=thuBan[i][0]+' gật đầu: “'+thuBan[i][2]+'”'}))+'</div>'
}
function thuTran(){
 const g=thuGio(),c=thuChang(),dem=g===3
 const nut=(t,fn,chinh)=>B(t,fn,chinh?'main':'')
 if(thuNoi==='onlam')return thuGap('n0','ben','Quay ra bến')
 if(thuNoi==='lo')return thuGap('n2','ben','Rời lò rèn')
 if(thuNoi==='thuoc')return thuGap('n3','ben','Rời quán thuốc')
 if(thuNoi==='bacthan')return thuGap('n1','cho','Quay ra dãy chợ')
 if(thuNoi==='tieudat')return thuGap('n4','cho','Quay ra dãy chợ')
 if(thuNoi==='kho')return thuGap('n5','cho','Quay ra dãy chợ')
 if(thuNoi==='tuvan')return thuGap('n7','cho','Quay ra dãy chợ')
 if(thuNoi==='vandang')return thuGap('n6','do','Quay lại cầu đò')
 if(thuNoi==='cho')return '<div class="ta">'+P(dem?
  'Dãy chợ về đêm chỉ còn vài ngọn đèn. Bắc Thần vẫn ngồi sau quầy tạp hóa đếm tiền, cách đó hai sạp, Tiêu Dật đang cuốn dở tấm vải dầu. Cuối dãy, cửa kho của Huyền Mặc khép hờ, hắt ra ánh nến, và cậu ký sử Tử Vân còn chép sổ dưới hiên.':
  'Dãy chợ chỉ còn một nửa số sạp mở, lối đi vương vỏ sò với rơm ướt. Bắc Thần ngồi sau quầy tạp hóa gảy bàn tính, cách đó hai sạp, Tiêu Dật trùm mũ kín đầu bày hàng trên một tấm vải dầu. Cuối dãy là cửa kho, Huyền Mặc ngồi giữ chùm chìa, bên hiên cậu ký sử Tử Vân cắm cúi chép sổ.')+'</div>'+
  '<nav class="chon">'+nut('Tới quầy Bắc Thần',()=>thuVe('bacthan'))+nut('Cúi xem tấm vải dầu của Tiêu Dật',()=>thuVe('tieudat'))+nut('Vào kho gặp Huyền Mặc',()=>thuVe('kho'))+nut('Lại hiên chỗ Tử Vân',()=>thuVe('tuvan'))+B('Quay ra bến',()=>thuVe('ben'),'lui')+'</nav>'
 if(thuNoi==='do'){
  const chua=thuChuaLuu()
  return '<div class="ta">'+P(dem?
   'Cuối cầu ván, con đò của trấn dập dềnh bên cọc mốc, người lái ngồi co ro dưới ngọn đuốc. Vân Đằng chống giáo chắn ngang lối xuống, soi mặt từng người.':
   'Cuối cầu ván, con đò của trấn dập dềnh bên cọc mốc, người lái ngồi vá lưới chờ khách. Vân Đằng chống giáo chắn ngang lối xuống, soát từng người một.')+
   (thuNhac?P(thuNhac):thuHoi?P('Ngươi vừa đặt một chân xuống đò thì người lái hất hàm về phía cọc mốc. Chưa buộc dấu mà đi, ngã ngoài ấy là mất trắng quãng vừa rồi.'):
    chua?P('Trên cọc mốc chưa có dải vải nào của ngươi.'):'')+'</div>'+
  '<nav class="chon">'+(thuHoi?
   nut('Buộc dấu rồi xuống đò',()=>{thuLuu();thuVe('ben');travel(1)},true)+nut('Cứ thế mà đi',()=>{thuVe('ben');travel(1)})+B('Thôi, quay lại',()=>thuHoi=false,'lui'):
   nut('Xuống đò sang Lô Hoa Lâm',()=>{if(thuChuaLuu()){thuHoi=true;thuNhac=''}else{thuVe('ben');travel(1)}},c===1||c===4)+
   B('Buộc dải vải vào cọc mốc <small class="nho">lưu lại chặng đường</small>',()=>{thuNhac=thuLuu()?'Ngươi buộc một dải vải vào cọc mốc, thắt hai vòng. Từ giờ có ngã ở đâu, ngươi cũng tỉnh lại từ chỗ này.':'Dải vải tuột khỏi cọc, không buộc được. Thử lại lần nữa, hoặc xem máy còn chỗ ghi không.'},chua&&c!==1&&c!==4?'':'')+
   nut('Lại nói với Vân Đằng',()=>thuVe('vandang'))+B('Quay lại bến',()=>thuVe('ben'),'lui'))+'</nav>'
 }
 const tin=thuHuyetTe(),k=thuNac()
 return '<div class="ta">'+P(benGio[g]+' '+benDan[k<1?0:k<3?1:2])+P(benOnLam[c]+' '+benCho[g])+(tin?P(tin):'')+'</div>'+thuTinMoi()+
 '<nav class="chon">'+nut('Lại chỗ Ôn Lam',()=>thuVe('onlam'),[0,2,3,5,6].includes(c))+nut('Ghé lò rèn',()=>thuVe('lo'))+nut('Vào quán thuốc',()=>thuVe('thuoc'))+nut('Đi dọc dãy chợ',()=>thuVe('cho'))+nut('Ra cầu đò',()=>thuVe('do'),c===1||c===4)+'</nav>'
}

// ───────── F. Lô Hoa Lâm ─────────
// Mở trận: mỗi loài một cách xuất hiện.
const thuGapQuai={
 e0:'Vệt kéo dẫn tới một cái xác trương nằm úp mặt xuống bùn. Ngươi vừa tới gần, nó chống tay ngồi dậy, nước sông ộc ra từ miệng.',
 e1:'Cuối vệt kéo, một con quỷ sừng ngồi gặm dở thứ gì đó. Nó ngẩng lên, cặp sừng còn dính bông lau.',
 e2:'Vệt kéo chưa hết thì lau bên trái rẽ ra, một con lang lông xám tro bước tới, mũi hếch lên đánh hơi ngươi.',
 e3:'Vệt kéo chui xuống một cái hố bùn. Từ trong hố, một cái đuôi cong vút nhô lên trước, giọt độc ở đầu ngòi rơi xuống nghe xèo một tiếng.',
 e4:'Vệt kéo dừng ở một đống tay nải bị rạch toang. Gã lưu đồ đang lục dở quay lại, gân tím nổi trên cổ, tay đã cầm sẵn mã tấu.'
}
const thuHaQuai={
 e0:'Cái xác đổ xuống lần nữa, lần này nằm yên. Mùi bùn tanh bám vào tay áo ngươi.',
 e1:'Con quỷ sừng khuỵu gối, cặp sừng cắm xuống bùn, không nhổ lên nữa.',
 e2:'Con lang kêu ăng ẳng một tiếng rồi lịm, bộ lông xám xẹp dần.',
 e3:'Con hạt co quắp tám chân, cái đuôi giật thêm mấy cái rồi duỗi thẳng.',
 e4:'Gã lưu đồ buông mã tấu, ngã ngồi vào đống tay nải, gân tím trên cổ nhạt dần.'
}
function thuVaoTran(mo){if(p.fight){thuKe=[mo||thuGapQuai[p.fight.es[0].id]||foes[p.fight.es[0].id].name+' chắn ngang lối đi.'];const w=thuBao(p.fight);if(w&&thuKe[0].split(/[.!?] /).length<2)thuKe.push(w)}}
function thuLanVet(){
 thuSau=null
  field(false);thuVaoTran()
}
function thuTimBia(){
 const sp=p.sp,gold=p.gold,q0=p.quests[0]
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
 const g=thuGio(),dem=g===3,c=thuChang(),sau=p.at==='đường'
 const [n]=elapsed()
 let ta
 if(thuSau)ta=P(thuSau.ke)+(thuSau.them?'<p class="them1">'+thuSau.them+'</p>':'')
 else if(sau)ta=P(dem?'Ngươi đã vào sâu trong rừng lau, bốn phía tối đặc, chỉ nghe lau cọ vào nhau và tiếng thứ gì đó lội bùn ở xa.':'Ngươi đã vào sâu trong rừng lau, ngoái lại không còn thấy bãi đò. Bùn dưới chân lép nhép, đâu đó có mùi thịt ôi.')
 else ta=P(dem?
  'Đò chạm bãi trong bóng tối. Rừng lau Lô Hoa Lâm rì rào bốn phía, ngươi chỉ thấy được một khoảng bằng cái nong dưới ngọn đuốc của người lái đò.':
  'Đò chạm bãi. Rừng lau Lô Hoa Lâm cao quá đầu người, bông lau trắng rụng lấm tấm xuống mặt bùn, đâu đó có tiếng nước nhỏ giọt.')+
  P('Giữa lối mòn, một vệt kéo in sâu xuống bùn, to bằng thân người, chạy mất hút vào trong.'+(c===1?' Tấm bia Liễu Bi mà Ôn Lam dặn nằm ở cuối lối rẽ bên trái.':c===4?' Bùn hai bên vệt kéo còn chưa kịp se mặt.':''))
 const xong=c===2||c===5?P('Việc Ôn Lam nhờ đã xong, cô đang chờ ở bến.'):''
 const xa=sau&&n>=2&&thuChuaLuu()?P('Ngươi đã đi khá xa cọc mốc. Ngã ở đây thì mất hết quãng vừa rồi.'):''
 const coc=!sau&&atBell()&&thuChuaLuu()
 return '<div class="ta">'+ta+xong+xa+'</div>'+thuTinMoi()+
 '<nav class="chon">'+B('Lần theo vết kéo',thuLanVet,c===4?'main':'')+B('Tìm tới bia Liễu Bi',thuTimBia,c===1?'main':'')+B('Lục bụi lau',thuLucLau)+
 (coc?B('Buộc dải vải vào cọc bãi đò <small class="nho">lưu lại chặng đường</small>',()=>{thuSau={ke:thuLuu()?'Ngươi buộc một dải vải vào cái cọc ở bãi đò. Có ngã trong rừng lau, ngươi sẽ tỉnh lại ở đây.':'Dải vải tuột khỏi cọc, không buộc được.'}}):'')+
 B('Quay về bến',()=>{portal();thuVe('ben')},c===2||c===5?'main':'lui')+'</nav>'+
 (coreHere()||atMark()?'<div class="dichVu">'+ntControls()+'</div>':'')
}

// ───────── G. Trận đánh: câu kể mỗi lượt ─────────
const thuTen={e0:'cái xác',e1:'con quỷ sừng',e2:'con lang',e3:'con hạt',e4:'gã lưu đồ'}
const hoa=s=>s[0].toUpperCase()+s.slice(1)
// Đòn thường của ngươi: theo vũ khí của từng lớp; [hụt, trúng, chí mạng].
const thuDon=[
 ['Ngươi bổ rìu xuống, nó lách sang bên, lưỡi rìu phạt đứt một vạt lau.','Lưỡi rìu của ngươi ăn vào vai nó, nghe sựt một tiếng.','Ngươi xoay cả người theo cán rìu, nhát bổ trúng giữa ngực làm nó bật lùi ba bước.'],
 ['Ngươi quất trượng ngang mặt nó, hụt, đầu trượng vẽ một vệt sáng xanh trong không khí.','Đầu trượng của ngươi gõ trúng trán nó, viên tinh thể lóe lên.','Ngươi dồn lực xuống tay, đầu trượng nện trúng thái dương nó, tia sáng xanh nổ lách tách.'],
 ['Ngươi chĩa đoản trượng, luồng khí xám trượt qua vai nó, làm héo rũ một khóm lau.','Luồng khí xám từ đoản trượng của ngươi quấn lấy cổ nó, siết lại.','Ngươi lẩm nhẩm một tiếng, khí xám xuyên thẳng qua ngực nó, để lại một mảng da tái nhợt.'],
 ['Ngươi chém ngang, nó thụt đầu xuống, lưỡi kiếm chỉ tiện đứt mấy ngọn lau.','Ngươi lấy khiên gạt nó ra rồi chém trả, lưỡi kiếm rạch một đường dài bên sườn nó.','Ngươi đạp tới một bước, mũi kiếm đâm ngập gần tới chuôi, ánh sáng trắng tràn dọc sống kiếm.'],
 ['Ngươi buông dây cung, mũi tên sượt qua tai nó, cắm phập vào bùn phía sau.','Mũi tên của ngươi cắm vào bả vai nó, đuôi tên còn rung.','Ngươi nín thở, buông dây, mũi tên xuyên qua cổ họng nó, ló đầu ra sau gáy.']
]
const thuAn=[
 'Ngươi kết ấn, một lưỡi lửa liếm dọc người nó, mùi lông cháy khét lẹt.',
 'Ngươi kết ấn, hơi lạnh bám trắng lên da nó, khớp chân nó kêu răng rắc.',
 'Ngươi kết ấn, tia sét giật từ đầu ngón tay sang ngực nó, bông lau quanh đó dựng đứng cả lên.',
 'Ngươi kết ấn, làn khói xanh chui vào mũi miệng nó, nó sặc, khạc ra bọt.'
]
const thuThuoc=[
 'Ngươi cắn nút bình thuốc đỏ, dốc cạn, vị tanh ngọt trôi xuống cổ.',
 'Ngươi dốc bình thuốc xanh, đầu ngón tay hết tê, hơi thở dài ra.',
 'Ngươi uống cạn bình toàn hồi, hơi nóng lan từ bụng ra tay chân.',
 'Ngươi nhấp bình giải độc, đắng tới rụt lưỡi, nhưng chân đứng vững lại.'
]
// Đòn của từng loài ở Lô Hoa Lâm: [trúng, hụt, đòn lớn trúng].
const thuDich={
 e0:['Cái xác vung cánh tay trương phềnh quật ngang, ngươi lãnh trọn vào sườn.','Cái xác vồ tới, chậm, ngươi lách khỏi, mùi nước tù phả qua mặt.','Hai cánh tay nó giáng xuống, ngươi nghe xương vai mình kêu một tiếng.'],
 e1:['Con quỷ sừng cúi đầu húc tới, mũi sừng rạch qua bắp tay ngươi.','Con quỷ sừng húc hụt, sừng cắm vào bùn, nó gầm gừ giật ra.','Cặp sừng thúc thẳng vào bụng, ngươi gập người, miệng ứa nước chua.'],
 e2:['Con lang lùi nửa bước rồi chồm lên, răng ngoạm vào cẳng tay ngươi.','Con lang táp hụt, hai hàm răng dập vào nhau đánh cốp ngay sát cổ ngươi.','Con lang bung cả thân mình tới, quật ngươi ngã ngửa, móng cào toạc ngực áo.'],
 e3:['Cái ngòi của con hạt chọc xuống, chỗ bị chích trên đùi ngươi nóng ran.','Ngòi độc cắm xuống bùn sát mũi giày ngươi, bùn sủi bọt.','Cái ngòi cắm ngập vào vai ngươi, cả cánh tay tê dại, mắt hoa lên.'],
 e4:['Gã lưu đồ chém xả một nhát, ngươi đỡ không kịp, vai áo rách toạc.','Gã lưu đồ chém bừa, lưỡi mã tấu rít qua trên đầu ngươi.','Lớp màng quanh gã nổ tung, sức ép hất ngươi văng vào bụi lau, tai ù đặc.']
}
// Báo đòn lớn TRƯỚC một lượt: mỗi loài một dáng, kèm cách đỡ nói bằng lời thường.
const thuBaoDon={
 e0:'Cái xác ngửa hẳn người ra sau, hai tay giơ quá đầu, đòn tới sẽ nặng, ngươi nên thủ thế.',
 e1:'Con quỷ sừng chùng gối, chĩa cặp sừng về phía ngươi mà chờ, đánh vào lúc này là tự lao vào sừng nó.',
 e2:'Con lang rạp mình xuống, lông gáy dựng lên từng lớp, tiếng gừ trong họng to dần, thủ thế mà cắt đà nó.',
 e3:'Con hạt xòe hai càng, cái ngòi ửng đỏ chực cắm vào ngươi mà hút, phải khóa nó lại hoặc làm nó bị thương trước.',
 e4:'Gã lưu đồ lùi lại, gân tím trên cổ sáng lên, một lớp màng mỏng đang kết quanh người gã, dùng ấn đúng điểm yếu mà phá trước khi nó nổ.'
}
function thuBao(f){
 const x=f.es.find(x=>x.hp>0&&incoming(x,f).length);if(!x)return ''
 const ids=incoming(x,f),m=foes[x.id]
 if(x.tell&&thuBaoDon[x.id]&&m.mech?.includes(x.tell))return thuBaoDon[x.id]
 const id=ids[0],t=tellText(id)
 return hoa(thuTen[x.id]||m.name)+' đang dồn sức, '+t[0].toLowerCase()+t.slice(1)+', '+((mechs[id]?.answer||'thủ thế').replace(/^./,c=>c.toLowerCase()))+'.'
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
 const dau=f.es[0].id,choang=f.fx['choáng']||f.fx['đóng băng'],thieu=thuThieu(action,i,f,s),sp0=p.sp
 thuGoc.turn(action,i)
 const ev=fxq.slice(Math.min(n0,fxq.length)),nay=p.fight
 if(!nay){ // trận kết thúc
  thuKe=[]
  if(p.dead||loss)return
  if(action==='run'&&f.es.some(x=>x.hp>0)){thuSau={ke:'Ngươi quay lưng chạy, lau quất vào mặt rát bỏng, tới khi không còn nghe tiếng đuổi sau lưng mới dám dừng.'};return}
  thuSau={ke:thuHaQuai[dau]||hoa(foes[dau].name)+' đổ xuống, không dậy nữa.',them:'Nhặt được '+(p.gold-gold0)+' vàng'+(p.lv>lv0?' • Lên cấp '+p.lv:'')}
  return
 }
 if(thieu&&f.turn===t0){
  thuKe=[action==='seal'?'Ngươi kết ấn, đầu ngón tay chỉ lóe một đốm sáng rồi tắt, trong ngực trống rỗng.':'Ngươi gọi '+skills[i].name+', luồng lực vừa dâng tới khuỷu tay thì cạn.','Thủ thế một nhịp cho lực hồi lại, hoặc uống bình thuốc xanh.'];return
 }
 if(f.turn===t0){ // không mất lượt
  if(action==='run')thuKe=['Ngươi định quay đầu chạy, nhưng chân đã mềm nhũn, không nhấc nổi.']
  else if(action==='skill')thuKe=[skills[i].name+' chưa dùng lại được, lực trong tay ngươi còn tản mát.']
  else if(action==='pot')thuKe=[p.belt[i]?'Ngươi đã uống quá nhiều trong trận này, dạ dày quặn lên, không nuốt thêm được.':'Ngươi sờ thắt lưng, ô thuốc ấy đã trống.']
  return
 }
 // Câu 1: việc ngươi làm.
 const ten=thuTen[e.id]||foes[e.id].name,no=t=>t.replace(/\bnó\b/,ten)
 const trung=ev.find(v=>v.t==='hit'&&v.unit===e.uid),ne=ev.some(v=>v.t==='text'&&v.unit===e.uid&&v.text==='Né'),chan=ev.some(v=>v.t==='text'&&v.unit===e.uid&&(v.text==='Chặn'||v.text==='Miễn'))
 let a
 if(choang&&action!=='guard'&&action!=='pot')a='Người ngươi cứng đờ, tay không nhấc nổi vũ khí.'
 else if(action==='guard')a=tell0?'Ngươi thu người sau vũ khí đúng lúc '+ten+' ra đòn, cú đánh trượt dọc theo tay ngươi.':'Ngươi thu người sau vũ khí, hít một hơi dài, nghe lực dồn trở lại.'
 else if(action==='pot')a=thuThuoc[i]
 else if(action==='bomb')a='Ngươi châm ngòi, ném quả bom đồng vào giữa chúng, tiếng nổ làm bùn bắn lên tận ngọn lau.'
 else if(action==='seal')a=chan?'Ngươi kết ấn '+elements[i].toLowerCase()+', nhưng nó tan ngay trên da '+ten+', không để lại dấu gì.':no(thuAn[i])+(shield0&&!e.shield?' Lớp màng quanh nó vỡ vụn.':'')
 else if(action==='skill')a='Ngươi tung '+skills[i].name+(ne?', '+ten+' tránh kịp.':trung?', '+ten+' hứng trọn, lảo đảo.':', lực chạy rần rật dọc cánh tay.')
 else a=no(thuDon[p.c][ne||!trung?0:trung.crit?1+1:1])
 if(chan&&action==='hit')a='Đòn của ngươi dội lại, '+ten+' không suy suyển.'
 if(e.hp<=0)a+=' '+hoa(ten)+' đổ xuống.'
 // Câu 2: báo đòn lớn nếu có, không thì việc địch làm.
 const bao=thuBao(nay)
 let b=''
 if(!bao){
  const x=nay.es.find(x=>x.hp>0)||e,d=thuDich[x.id],lon=thuTin.some(([s])=>s.includes('Đòn lớn!')),biDanh=ev.some(v=>v.t==='hit'&&v.unit==='p'),tranh=ev.some(v=>v.t==='text'&&v.unit==='p'&&v.text!=='Thủ'&&v.text!=='Choáng')
  const tx=thuTen[x.id]||foes[x.id].name
  if(biDanh)b=d?d[lon?2:0]:hoa(tx)+' đánh trúng, ngươi lùi một bước.'
  else if(tranh||p.hp>=hp0)b=d&&action!=='guard'?d[1]:action==='guard'?'':hoa(tx)+' ra đòn, ngươi tránh được.'
 }
 thuKe=[a];if(bao)thuKe.push(bao);else if(b&&a.split(/[.!?] /).length<2)thuKe.push(b)
}
function thuTranDanh(){
 const f=p.fight
 // Bỏ ba dòng số liệu thừa: máu/năng lượng người đi cùng (đã có thẻ riêng), dòng cấp địch, dòng giảng giải về ấn.
 const html=combat().replace(/<p>[^<]* • Máu \d+\/\d+ • Năng lượng \d+\/\d+<\/p>/,'').replace(/<p>Địch cấp [^<]*<\/p>/,'').replace(/<p>Ấn tiêu năng lượng[^<]*<\/p>/,'')
 const ke='<div class="ke">'+join(thuKe.slice(0,2),s=>'<span'+(s===thuBao(f)?' class="bao"':'')+'>'+esc(s)+'</span> ')+'</div>'
 const at=html.lastIndexOf('<button',html.indexOf('>Đòn thường<'))
 return at<0?html+ke:html.slice(0,at)+ke+html.slice(at)
}

// ───────── D. Thanh trên, hai quả cầu, MỘT nút mở bảng ─────────
function thuChan(s){
 const orb=(n,v,max)=>'<div class="orb '+n+'"><div style="height:'+clamp(v/max*100,0,100)+'%"></div><b>'+v+'/'+max+'</b></div>'
 const f=p.fight
 return '<footer class="thuChan">'+orb('red',p.hp,s.hp)+'<div class="bar">'+
 (f?(p.hot!=null?B(art(skills[p.hot].id)+skills[p.hot].name+(f.cd[p.hot]?' ('+f.cd[p.hot]+')':''),()=>turn('skill',p.hot),'quick'):'')+join(p.belt,(v,i)=>B('<i></i><kbd>'+cfg.keys[i+5].toUpperCase()+' </kbd>×'+v,()=>turn('pot',i),'vial v'+i))+B('Bảng',()=>thuBang=!thuBang,'nutBang nho2')+'<div class="stamina">Bình: máu · năng lượng · toàn hồi · giải độc</div>':
 B('Mở bảng',()=>{thuBang=!thuBang;panel=''},'nutBang'))+'</div>'+orb('blue',p.mp,s.mp)+'</footer>'
}
function thuBangChon(){
 const mo=v=>()=>{thuBang=false;panel=v;sel=-1;mix=[];lockedLine=-1}
 return '<aside class="thuBang"><div class="close">'+B('Đóng ×',()=>thuBang=false)+' Hành trang</div>'+
 '<div class="o6">'+join(['Túi','Nhân vật','Kỹ năng','Nhiệm vụ','Bản đồ','Nhật ký'],v=>B(v,mo(v)))+'</div>'+
 (p.fight?'':'<p class="nhan">Bình thuốc ở thắt lưng</p><div class="o4">'+join(p.belt,(v,i)=>B('<i></i>'+['Máu','Năng lượng','Toàn hồi','Giải độc'][i]+' ×'+v,()=>turn('pot',i),'vial v'+i))+'</div>')+
 '<div class="phu">'+(companion()?B('Người đi cùng',mo('Đồng hành')):'')+B('Tạm dừng',()=>{thuBang=false;navigate('Tạm dừng')})+B(muted?'Bật âm':'Tắt âm',toggleSound)+B('Về giao diện cũ',()=>{thuBang=false;thuCu=true})+'</div></aside>'
}
// Bảng Nhiệm vụ trong phạm vi bản thử: không mã việc, không đuôi "• tên người".
function thuNhiemVu(){
 const ds=campaignQuests.filter(q=>q.a===0&&(p.quests[q.i]>0||available(q)&&(q.i<6?q.i===campaignQuests.find(x=>x.a===0&&!x.side&&p.quests[x.i]!==3)?.i:q.i===24)))
 return join(ds.sort((a,b)=>(p.quests[a.i]===3)-(p.quests[b.i]===3)),q=>{const v=p.quests[q.i],n=npcs.find(n=>n.id===q.npc).name,ten=q.name.replace(' • ',' ở ')
  return '<div class="row viec'+(v===3?' xong':'')+'"><b>'+ten+'</b>'+P([n+' có việc muốn nhờ, tới gặp ở trấn.','Đang làm. Xong thì về gặp '+n+'.','Đã xong, về báo cho '+n+'.','Đã báo xong.'][v])+(v>=2?'<p class="noi">“'+q.text+'”</p>':'')+'<p class="them1">Thưởng '+q.xp*(p.diff+1)+' kinh nghiệm, '+q.gold+' vàng</p></div>'})||P('Chưa nhận việc nào. Ôn Lam đang chờ ở bến.')
}
function thuNhanVat(){
 const [n,m]=elapsed()
 return character()+H('Huyết Tế')+P('Mức đã tích: '+blood().toFixed(2)+' • tốc độ thu gom '+(p.nt.closed?0:bloodRate())+'% • đã phá '+p.nt.cores.length+'/9 lõi tháp')+P('Quái mạnh thêm '+(danger()*100).toFixed(1)+'% do Huyết Tế.')+
 H('Chặng đường chưa buộc dấu')+P(checkpoint?n+' trận, '+m+' phút kể từ lần buộc dấu gần nhất ở '+bellName(checkpoint.p)+'.':'Chưa buộc dấu lần nào.')
}
function thuBangMo(){
 const nd=panel==='Nhiệm vụ'?thuNhiemVu():panel==='Nhật ký'?thuNhatKy():panel==='Nhân vật'?thuNhanVat():panelView()
 return '<aside>'+art('khung_bang','frame')+'<div class="close">'+B('Đóng ×',()=>panel='')+' '+(panel==='Đồng hành'?'Người đi cùng':panel)+'</div>'+nd+'</aside>'
}
const thuTenNoi={ben:'bến',onlam:'bến',lo:'lò rèn',thuoc:'quán thuốc',cho:'dãy chợ',bacthan:'dãy chợ',tieudat:'dãy chợ',kho:'kho',tuvan:'dãy chợ',do:'cầu đò',vandang:'cầu đò'}
game=function(){
 if(!p||!thuTrong()||p.map>1){
  if(p&&loss&&p.map<=1&&!thuCu){sky(maps[p.map].id);return '<section class="story thuNga">'+P('Ngươi ngã xuống. Lúc mở mắt, ngươi nằm cạnh cái cọc đã buộc dấu ở '+bellName()+', dải vải vẫn còn đó.')+P('Những gì làm được sau lần buộc dấu ấy đã mất.')+B('Đứng dậy',()=>{loss='';panel='';thuVe('ben')},'main')+'</section>'}
  return thuGoc.game()
 }
 const m=maps[p.map],s=calc(),f=p.fight
 for(let k of ['hp','mp','sp'])p[k]=Math.min(p[k],s[k])
 sky(m.id)
 if(f&&!thuKe.length)thuVaoTran()
 const noi=m.name+(p.map===0&&!f?' <small>'+thuTenNoi[thuNoi]+'</small>':'')
 return '<header class="thuTop"><b>'+noi+'</b><span>Cấp '+p.lv+'</span><span>'+p.gold+' vàng</span></header>'+
 '<section class="play thu'+(f?' tran':'')+'"><div class="stage">'+(f?thuTranDanh():p.map===0?thuTran():thuRung())+'</div></section>'+
 thuChan(s)+(thuBang?thuBangChon():panel?thuBangMo():'')
}
// Phím tắt cũ mở bảng trực tiếp: đóng bảng gom để không chồng hai bảng.
document.addEventListener('keydown',()=>{if(panel)thuBang=false},true)
render()

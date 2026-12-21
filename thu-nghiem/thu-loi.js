// BẢN THỬ GIAO DIỆN — LỜI KỂ TRONG TRẬN. Chỉ có chữ, không có luật chơi.
// {q} = tên con quái viết thường ("con lang"), {Q} = viết hoa đầu câu. Mỗi câu viết riêng cho một vũ khí và một loại quái.
// Loại quái: thu (thú), xac (xác), quy (quỷ), nguoi (người).
const thuLoai={e0:'xac',e1:'quy',e2:'thu',e3:'thu',e4:'nguoi'}
const thuTrumThangTa=new Set()
let thuTrumSaveId=''
function thuDongBoTrumSave(){
 const sid=(typeof p!=='undefined'&&p?.nt?.id)||''
 if(sid&&sid!==thuTrumSaveId){thuTrumThangTa.clear();thuTrumSaveId=sid}
}
const thuThuTin={
 b0:'Đồng Ngưu nhận ra ta từ trận trước. Lần này nó hạ đầu, che chỗ ta đã đánh trúng.',
 b2:'Á Kình lặn xuống ngay khi thấy ta, không để lộ sống lưng như lần trước nữa.',
 b3:'Trùng Hậu đã đánh hơi được mùi ta từ trận trước. Nó rít lên, cả đàn trùng quay về phía ta.',
 b7:'Ba cái đầu nhận ra mùi máu của ta, lần này mỗi cái canh một phía để ta không vòng ra sau.',
 b9:'Trấn Đê Long nhận ra ta. Nó ép mình sát mặt đê để che chỗ ta từng đánh trúng.',
 b14:'Con ong nhận ra ta và bay lên cao, ngoài tầm đòn ta đã dùng lần trước.',
 b15:'Nó nhận ra ta và lấy tay che phiến đá trên ngực, đúng chỗ ta đã đánh lần trước.',
 b16:'Bầy dơi nhận ra ta và tản ra ngay, không bay thành đám như lần trước.',
 b18:'Con cú đã gặp ta một lần, giờ nó đứng trên cao và nhìn chằm chằm vào tay cầm vũ khí của ta.',
 b19:'Một con nhện nhỏ chạy về phía Kim Chu khi thấy ta tới. Kim Chu quay lại ngay, không để ta đến gần như lần trước.',
 b23:'Lôi Thú nhận ra mùi ta và lùi lại để giữ khoảng cách.',
 b24:'Con rồng nhìn thấy ta thì thu cánh lại, che chỗ ta đã đánh lần trước.',
 b25:'Nó nhớ cách ta đánh lần trước nên vừa thấy ta vào tầm là nổi gió, không cho ta lại gần.'
}
function thuTenTrum(x){
 return (typeof thoaiTrum!=='undefined'&&thoaiTrum[x.id]?.ten)||foes[x.id].name
}
function thuGanTen(ten,cau){return /^[“"]/.test(cau)?ten+' · '+cau:cau}
function thuMuu(x){
 if(thuThuTin[x.id])return thuThuTin[x.id]
 if(x.id==='b4')return '“Ta chẳng cần nhìn. Ta đã nghe ngươi rút vũ khí lần trước, giờ nghe lại là biết ngươi sắp đánh.”'
 if(x.id==='b1')return '“Tiểu tử, có kẻ kể cho lão phu nghe ngươi đánh thế nào rồi, đừng hòng dùng lại mấy đòn đó!”'
 if(x.id==='b27')return '“Ha ha ha! Loài người các ngươi yếu thật, bản quân xem ngươi giết từng đứa là đủ biết ngươi đánh thế nào rồi!”'
 if(x.id==='b5')return '“Ngươi giết tướng của trẫm ngay trên bãi cát này. Ngươi tưởng lính của trẫm không thấy ngươi đánh thế nào à?”'
 if(x.id==='b11')return '“Lính Liệp Hồn Đường đã báo cho ta biết ngươi hay dùng đòn nào rồi. Ngươi định đánh ta bằng mấy đòn cũ thật à?”'
 if(x.intel.spell!=null)return '“Ta nghe nói ngươi dùng '+skills[x.intel.spell].name+' giết được bao nhiêu cao thủ. Hừ, có gan thì dùng chiêu đó cho ta xem!”'
 return thuGapQuai[x.id]||'Nó đã thấy ta đánh lần trước nên vừa gặp lại đã lùi ra ngoài tầm vũ khí của ta.'
}
function thuMoTrum(x){
 if(!foes[x.id]?.boss||typeof chonThoaiTrum!=='function')return ''
 thuDongBoTrumSave()
 const tungThangTa=thuTrumThangTa.has(x.id)
 const tungThuaTa=Boolean(typeof p!=='undefined'&&p?.slain?.includes(x.id))
 const tinhHuong=tungThangTa?'gapLaiThang':tungThuaTa?'gapLaiThua':'mo'
 const cau=chonThoaiTrum(x.id,tinhHuong,{daDung:typeof thuLan!=='undefined'?thuLan:null})
 return cau?thuGanTen(thuTenTrum(x),cau):''
}
function thuTrumHaTa(x){
 if(!x||!foes[x.id]?.boss||typeof chonThoaiTrum!=='function')return ''
 const cau=chonThoaiTrum(x.id,'thang',{daDung:typeof thuLan!=='undefined'?thuLan:null})
 return cau?thuGanTen(thuTenTrum(x),cau):''
}

// Lời đáp khi trúng, khi tránh được và lúc gục. Không quay số của trận đánh để chọn lời.
const thuTiengTrum=[
 ['Ta đánh trúng, tiếng đồng nứt vang sang tận bờ bên kia.','Một bên sừng hất tung bùn đất.','Đồng Ngưu ngã quỵ xuống bùn. Tiếng ầm ầm trong bụng nó nhỏ dần rồi tắt hẳn.'],
 ['“Tiểu tử! Ngươi dám đánh lão phu bị thương!”','“Ha ha! Đến vạt áo lão phu ngươi còn chẳng chạm được!”','“Kéo ta lên với… Dưới này lạnh lắm.”'],
 ['Một vòi máu đen phun lên từ lưng Á Kình.','Á Kình lặn xuống, ta không còn thấy lưng nó nữa.','Á Kình dạt vào bờ. Nó há miệng nhưng không còn thở nữa.'],
 ['Trùng Hậu vừa rít lên, cả đàn trùng lập tức rít theo.','Trùng Hậu co bụng, giấu bầy con vào kẽ đá.','Trùng Hậu cuộn mình quanh ổ. Nó nằm im, không còn cựa quậy.'],
 ['“Hay! Cuối cùng cũng có kẻ buộc ta phải rút kiếm!”','“Hừ, chân trái giẫm cát ầm ầm, còn muốn đánh lén ta?”','“Cho ta hỏi… ngoài kia đã sáng chưa?”'],
 ['“Phản tặc! Ngươi làm trẫm chảy máu, trẫm sẽ lấy đầu ngươi!”','“Lính của trẫm canh khắp vùng này, ngươi trốn đi đâu được?”','“Mở giếng đi. Để bọn trẻ uống trước.”'],
 ['“Cứ đánh đi! Ta đang cần thêm máu để vẽ bùa đây!”','“Đồ ngu! Thứ ngươi vừa đánh là thế thân của ta!”','“Xóa hộ ta lá bùa trên trán. Ta mệt quá rồi.”'],
 ['Một cái đầu tru lên. Hai cái kia ngoạm lấy nó.','Ba cái mõm cùng nhe răng.','Cả ba cái đầu rúc vào nhau. Tiếng rên sau cùng nhỏ như tiếng chó con.'],
 ['“Ha! Ngươi tưởng thân thể ta dễ đập nát hơn huyền thiết sao?”','“Chậm như thế thì chỉ xứng quạt lò cho ta!”','“Tắt lò… Thợ của ta còn ở trong!”'],
 ['Một mảng vảy tróc ra. Nước rịn qua kẽ nứt.','Con rồng trườn đi dưới mặt đê.','Trấn Đê Long buông móng. Nước thôi dâng lần đầu sau bao đêm.'],
 ['“Khốn kiếp! Ngươi làm bản sứ đếm nhầm rồi!”','“Chín mươi chín cỗ thi thể! Ha ha, vừa khéo còn thiếu ngươi!”','“Đủ rồi. Lần này tính cả ta.”'],
 ['“Hừ! Ngươi đánh yếu thế mà dám lên Khai Môn Đài giết ta à?”','“Ngươi chậm quá! Đánh kiểu này mà ngươi vẫn sống tới được Khai Môn Đài sao?”','“Ta thua rồi… Dị Quân sẽ không giúp ta nữa… Ngươi cũng đừng mong chúng giữ lời…”'],
 ['“Nghiệt chướng! Dám làm rách áo liệm của bà!”','“Lại đây, bà chải tóc cho. Xuống âm phủ cũng phải cho tươm tất chứ!”','“Cháo trên bếp… nhớ bắc xuống con nhé.”'],
 ['“Đánh hỏng viên ngọc này, ta lấy đôi mắt ngươi mà khảm vào!”','“Ngươi nhìn đủ chưa? Đến lượt ta chém ngươi!”','“Trả viên ngọc trong túi áo ta cho chủ cũ…”'],
 ['Cánh ong quạt tung bụi phấn vàng.','Con ong bay sượt qua tóc ta.','Mật chảy ra dính chặt hai cánh, nó không bay lên được nữa.'],
 ['Đá rơi lộp bộp. Nó thò tay ra giữ mảng đá vừa nứt rồi rụt lại.','Nó rụt cái đầu bằng đá xuống giữa hai vai.','Từng tảng đá rơi khỏi người nó. Nó ngã xuống, đè bẹp đống tro bên dưới.'],
 ['Mùi tóc cháy xộc ra từ đôi cánh thủng.','Nhật Bức lộn ngược, sượt qua tai ta.','Nó cố bám lấy mái hiên thêm một lần rồi rơi hẳn.'],
 ['“Câm miệng! Ngươi mà đánh thức nó, ta giết cả nhà ngươi!”','“Ha ha, ngươi cứ việc giết ta trong mộng đi!”','“Đừng đánh thức ta nữa.”'],
 ['Một chiếc lông đen cắm xuống ngay cạnh chân ta.','Con cú vẫn nhìn ta từ trên cao.','Con cú gập cánh. Móng nó buông ra khỏi cửa tháp, không còn cào nữa.'],
 ['Cả tấm lưới rung lên theo cái chân vừa gãy.','Sợi tơ kéo nó vụt lên cao.','Kim Chu rơi xuống, chân co dần. Những cái kén bắt đầu động đậy.'],
 ['“Dám phá hài cốt của con ta! Bản vương bắt ngươi đền từng đốt một!”','“Một bộ xương đổi một mạng người. Ngươi có bao nhiêu mạng?”','“Đừng chôn chung. Chúng nó không ưa nhau.”'],
 ['“Khá lắm! Giết ngươi rồi, đao này lão tử giữ lại!”','“Ha ha! Cổ ta ở trên vai, ngươi chém vào đâu đấy?”','“Một nhát thôi… Ta xin ngươi.”'],
 ['“Đau! Ha ha ha, ta còn biết đau! Đánh nữa đi!”','“Muốn giết ta lần thứ hai? Đến đây!”','“Giờ thì… chẳng còn thấy gì nữa.”'],
 ['Tia lửa xanh nổ lách tách trong kẽ răng nó.','Một tiếng sét đánh xuống sau lưng ta.','Lôi Thú nằm im. Một lúc lâu sau mới nghe tiếng sấm cuối.'],
 ['Lửa lọt qua vết rách dưới cánh rồng.','Đuôi rồng quét qua, để lại một đường than đỏ.','Hỏa Long úp mõm xuống đất. Hơi thở sau cùng chỉ còn khói.'],
 ['Gió ngừng bặt. Ta nghe rõ tim mình đập.','Gió nổi lên, đẩy tay cầm vũ khí của ta sang một bên.','Gió ngừng thổi. Ta chỉ còn nghe tiếng mưa rơi xuống đất.'],
 ['“Ngươi cứ phá! Đê mà vỡ thì dân của ngươi chết trước!”','“Nực cười! Ngươi định lấy tay không chặn nước lũ à?”','“Đêm nay… ai đi tuần đê?”'],
 ['“Nhân loại! Ngươi dám khiến bản quân đổ máu?”','“Đánh cái bóng của bản quân cũng nhọc nhằn đến thế sao?”','Sứ giả cúi nhìn vết thương. Lần đầu tiên, hắn thôi cười.']
]
const thuTiengLoai=[
 ['Miệng cái xác trào nước đục.','Cổ nó gập ngược ra sau.','Nó nằm yên. Bàn tay vẫn quờ tìm thứ gì dưới đất.'],
 ['“Tiện nhân! Ta sẽ moi tim ngươi tế cặp sừng này!”','“Ha ha! Nhân loại chỉ có chút bản lĩnh ấy thôi sao?”','“Đừng kéo ta về tháp!”'],
 ['Con thú nghiến răng, cổ họng gừ khẽ.','Nó ép sát bụng xuống đất.','Con thú thở hắt ra, mõm tì lên hai chân trước.'],
 ['Vỏ cứng bật ra một tiếng tách.','Chân nó gạt sang bên, nhanh đến hoa mắt.','Cái đuôi duỗi thẳng, ngòi độc rỉ xuống đất.'],
 ['“Mẹ kiếp! Lão tử chỉ muốn lấy tiền, ngươi lại ép ta giết người!”','“Mắt mũi để đâu thế, đại hiệp?”','“Trong tay nải… còn lá thư cho mẹ ta.”'],
 ['Ánh sáng trong ngực nó tách làm đôi.','Nó tản ra thành một làn bụi sáng.','Đốm sáng cuối cùng tắt trong lòng bàn tay ta.'],
 ['Vảy long ma văng lả tả.','Nó nghiêng mình, râu dài quất vào mặt ta.','Nó cố ngẩng đầu. Cái cổ nặng nề đổ vật xuống.'],
 ['Tiếng răng cưa nghiến vào nhau ken két.','Khớp vai xoay hẳn một vòng.','Cái chốt sau gáy bung ra. Hai đầu gối sắt đập xuống đất.']
]
const thuLoiMinh=[
 ['“Súc sinh! Hôm nay ta nhất định xẻ ngươi ra làm đôi!”','“Có gan thì đứng lại đỡ ta một đòn!”','“Ha ha! Đánh mạnh nữa đi, lão tử còn chưa nóng người!”'],
 ['“Lớp chắn của ngươi đã vỡ, ngươi còn lấy gì cản ta?”','“Cứ chạy đi! Ta xem ngươi chạy khỏi pháp trận này thế nào!”','“Được lắm! Ta sẽ đánh đến khi ngươi không tránh được nữa!”'],
 ['“Ngươi nghe thấy chưa? Đám hồn ta gọi lên đang lao về phía ngươi!”','“Ngươi trốn đi đâu? Phép của ta đã giữ ngươi lại rồi!”','“Ngươi muốn giết ta à? Ta chưa chết dễ thế đâu!”'],
 ['“Hôm nay ta sẽ bắt ngươi trả giá cho những người ngươi đã giết!”','“Trốn sau lưng kẻ chết, ngươi không biết nhục sao?”','“Ta còn sống thì ngươi đừng hòng bước qua đây!”'],
 ['“Trúng rồi! Xem ngươi còn chạy được bao xa!”','“Được lắm! Ngươi cứ việc chạy, ta thích con mồi còn sức!”','“Ngươi đánh ta một đòn, ta sẽ trả lại gấp đôi!”']
]
function thuDap(x,event){
 const m=foes[x.id]
 return (m.boss?thuTiengTrum[+x.id.slice(1)]:thuTiengLoai[m.f])[event]
}
function thuKetTran(x){
 if(thuHaQuai[x.id]&&x.id!=='e4')return thuHaQuai[x.id]
 const m=foes[x.id]
 if(m.boss&&typeof chonThoaiTrum==='function'){
  const cau=chonThoaiTrum(x.id,'chet',{daDung:typeof thuLan!=='undefined'?thuLan:null})
  if(cau)return thuGanTen(thuTenTrum(x),cau)
 }
 return thuGanTen(m.name,thuDap(x,2))
}
function thuDoiDap(f,x,hit,miss,wounded){
 if(x.hp<=0||!hit&&!miss&&!wounded)return ''
 const seen=f.voices??={}
 if(seen.last!=null&&f.turn-seen.last<2)return ''
 const m=foes[x.id],event=miss?1:hit?0:2
 const ten=m.boss?thuTenTrum(x):m.name
 const bo=m.boss&&typeof thoaiTrum!=='undefined'?thoaiTrum[x.id]?.loi:null
 const replies=[]
 if(bo){
  const maxHp=typeof calc==='function'?calc().hp:0
  if(x.max&&x.hp<x.max*.2&&!seen._d20){
   for(const c of bo.duoi20)replies.push(thuGanTen(ten,c))
   seen._d20=true
  }else if(x.max&&x.hp<x.max*.5&&!seen._d50){
   for(const c of bo.duoi50)replies.push(thuGanTen(ten,c))
   seen._d50=true
  }else if(wounded&&maxHp&&p.hp<=maxHp*.35&&!seen._taThap){
   for(const c of bo.taThap)replies.push(thuGanTen(ten,c))
   seen._taThap=true
  }
  if(event!==2){
   const nhom=event===1?bo.ne:bo.trung
   for(const c of nhom)replies.push(thuGanTen(ten,c))
  }
 }else if(event!==2){
  replies.push(thuGanTen(ten,thuDap(x,event)))
 }
 if(event!==2)replies.push('Ta: '+thuLoiMinh[p.c][event])
 if(wounded)replies.push('Ta: '+thuLoiMinh[p.c][2])
 const line=replies.find(t=>!seen[t])
 if(!line)return ''
 seen[line]=true;seen.last=f.turn
 return line
}

// ───────── Đòn thường của ta: mỗi lớp 2 câu hụt, 8 câu trúng theo loại quái (2 mỗi loại), 4 câu trúng dùng cho mọi loại, 2 câu chí mạng ─────────
function thuVuKhi(t,miss){
 const pair=[
  ['Mũi kiếm lách qua thế đỡ, rạch một đường trên vai {q}.','{Q} nghiêng người. Mũi kiếm sượt qua, không dính máu.'],
  ['Ta xoay cán rồi chém rìu vào sườn {q}.','Ta bổ rìu xuống chỗ {q} vừa đứng, chỉ trúng đất.'],
  ['Đầu chùy nện trúng {q}. Cả cánh tay ta tê đi.','{Q} lùi nửa bước. Đầu chùy đập xuống đất.'],
  ['Ta áp sát, lật cổ tay. Dao đã rút ra mà {q} chưa kịp quay đầu.','{Q} giật lùi trước khi lưỡi dao kịp chạm tới.'],
  ['Ta thúc đầu trượng vào ngực {q}. Ta nghe một tiếng rắc.','Ta quét trượng hụt. {Q} đã né sang bên.'],
  ['Từ đầu đũa, một tia sáng mảnh ghim vào {q}.','Tia sáng ở đầu đũa vụt tắt sau lưng {q}.'],
  ['Dây cung bật khẽ. Đuôi tên còn rung trên mình {q}.','Mũi tên bay qua vai {q} rồi mất hút.'],
  ['Ta trượt tay dọc cán giáo, đâm trúng sườn {q}.','{Q} hất mũi giáo chệch sang bên.']
 ][t]||['Ta thúc cùi chỏ vào {q}.','{Q} tránh được cú đấm của ta.']
 return pair[Number(miss)]
}
const thuDon=[
 // Cuồng Chiến — rìu
 {hut:['Ta bổ rìu xuống, {q} lách sang bên, lưỡi rìu phạt vào khoảng không, gió rít qua tai.',
       'Ta vung rìu quá đà, lưỡi rìu cắm xuống đất, phải giật hai lần mới rút lên được.'],
  thu:['Lưỡi rìu của ta phạt ngang sườn {q}, lông với máu văng thành một vệt dưới đất.',
       'Ta bổ từ trên xuống đúng lúc {q} chồm tới, sống rìu đập vào mõm nó nghe cốp.'],
  xac:['Rìu của ta ngập vào vai {q}, nghe sựt một tiếng, nước đen rỉ ra thay cho máu.',
       'Ta chém ngang, cánh tay trương phềnh của {q} toác ra, mùi nước tù xộc lên mũi.'],
  quy:['Ta nện rìu vào cặp sừng của {q}, tay tê rần, một mẩu sừng văng xuống đất.',
       'Lưỡi rìu trượt trên lớp da dày của {q} rồi rạch một đường sâu ở bả vai.'],
  nguoi:['Ta bổ xuống, {q} giơ mã tấu lên đỡ, lưỡi rìu đè cả đao lẫn tay gã xuống tận vai.',
         'Ta gạt đao của {q} sang bên bằng cán rìu rồi thúc đầu rìu vào ngực gã, gã ho sặc.'],
  chung:['Ta đổi tay cầm, quạt ngược sống rìu lên, {q} lãnh một cú vào hàm, đầu bật ngửa.',
         'Lưỡi rìu của ta cắm vào {q} rồi kẹt lại, ta phải đạp vào người nó mới giật ra được.',
         'Ta bước lấn tới nửa bước, chém ngắn, gọn, lưỡi rìu để lại trên {q} một vết sâu bằng hai đốt ngón tay.',
         'Ta vờ bổ cao rồi hạ rìu chém thấp, {q} đỡ hụt, lãnh trọn vào đùi.'],
  chi:['Ta xoay cả người theo cán rìu, nhát bổ trúng giữa ngực làm {q} bật lùi ba bước.',
       'Ta gầm lên, dồn hết sức vào hai vai, lưỡi rìu đi từ cổ {q} xuống tới hông.']},
 // Pháp Sư — trượng gắn tinh thể
 {hut:['Ta quất trượng ngang mặt {q}, hụt, đầu trượng vẽ một vệt sáng xanh trong không khí.',
       'Tia sáng từ đầu trượng của ta đi chệch, đốt xém một khoảnh đất sau lưng {q}.'],
  thu:['Đầu trượng của ta chạm vào sườn {q}, lông chỗ ấy cháy xém thành một vòng tròn.',
       'Ta gõ trượng xuống đúng sống mũi {q}, viên tinh thể lóe lên, nó hắt hơi ra khói.'],
  xac:['Ta thúc đầu trượng vào bụng {q}, lớp da trương sôi lên lục bục quanh viên tinh thể.',
       'Tia sáng xanh từ trượng của ta khoét một lỗ trên ngực {q}, mép lỗ khô quắt lại.'],
  quy:['Ta quất trượng vào gối {q}, tia sáng nổ lách tách trên lớp da sần của nó.',
       'Đầu trượng của ta gõ trúng trán {q}, ngay giữa hai sừng, viên tinh thể lóe lên.'],
  nguoi:['Ta chĩa trượng, tia sáng xanh đập vào bàn tay cầm đao của {q}, gã rú lên, vẩy tay lia lịa.',
         'Ta quất trượng ngang hông {q}, vạt áo gã bén lửa, gã vừa lùi vừa đập.'],
  chung:['Ta vạch đầu trượng thành nửa vòng, một lằn sáng xanh quất ngang người {q}, để lại vệt cháy sém.',
         'Viên tinh thể rung lên trong tay ta, một tia sáng mảnh bắn ra, xuyên qua vai {q}.',
         'Ta lùi một bước, chống trượng xuống đất, tia sáng chạy theo mặt đất rồi bật lên dưới chân {q}.',
         'Ta xoay cổ tay, đầu trượng gõ vào khuỷu {q}, chỗ ấy tóe ra mấy đốm lửa xanh.'],
  chi:['Ta dồn lực xuống tay, đầu trượng nện trúng thái dương {q}, tia sáng xanh nổ lách tách.',
       'Viên tinh thể trên đầu trượng sáng trắng, ta thúc nó vào ngực {q}, mùi khét bốc lên tức thì.']},
 // Tử Linh Sư — đoản trượng, khí xám
 {hut:['Ta chĩa đoản trượng, luồng khí xám trượt qua vai {q}, tan vào khoảng không sau lưng nó.',
       'Khí xám từ tay ta tan ra trước khi chạm tới {q}, chỉ còn một hơi lạnh phả qua mặt nó.'],
  thu:['Luồng khí xám của ta quấn lấy chân trước {q}, lông chỗ ấy bạc đi, nó khuỵu xuống một nhịp.',
       'Ta vẩy đoản trượng, khí xám chui vào mũi {q}, nó lắc đầu quầy quậy, dãi chảy thành dòng.'],
  xac:['Ta chĩa đoản trượng vào {q}, một làn khói lạnh thoát ra khỏi người nó rồi nó lảo đảo.',
       'Khí xám của ta lọt qua kẽ sườn {q}, nó rít lên rồi im bặt.'],
  quy:['Khí xám từ đoản trượng bám lên da {q}, chỗ ấy mốc trắng ra, nó cào tới bật máu.',
       'Ta lẩm nhẩm, luồng khí xám siết quanh cổ {q}, hơi thở nó khò khè hẳn đi.'],
  nguoi:['Luồng khí xám quấn lấy cổ tay {q}, mấy ngón tay gã tái nhợt, suýt đánh rơi đao.',
         'Ta chĩa đoản trượng vào ngực {q}, gã rùng mình, hàm răng va vào nhau lập cập.'],
  chung:['Ta thổi một hơi qua đầu đoản trượng, khí xám phủ lên mặt {q}, nó quờ quạng lùi lại.',
         'Khí xám lan sát mặt đất rồi phủ lên chân {q}, da nó nổi gai và tái dần.',
         'Ta gõ đoản trượng vào lòng bàn tay, một vòng khí xám thắt quanh ngực {q}, nó thở dốc.',
         'Ta chĩa đoản trượng vào chỗ {q} đang chảy máu, khí xám chui vào đó, vết thương thâm lại.'],
  chi:['Ta lẩm nhẩm một tiếng, khí xám xuyên thẳng qua ngực {q}, để lại một mảng da tái nhợt.',
       'Khí xám tụ thành một mũi nhọn trên đầu đoản trượng, ta phóng nó vào giữa trán {q}, mắt nó trợn ngược.']},
 // Thánh Kỵ Sĩ — kiếm và khiên
 {hut:['Ta chém ngang, {q} thụt đầu xuống, lưỡi kiếm chỉ sượt qua mấy sợi lông trên gáy nó.',
       'Ta đâm tới, {q} nhảy lùi, mũi kiếm dừng cách nó một gang tay.'],
  thu:['Ta đưa khiên cho {q} ngoạm, rồi đâm kiếm từ dưới lên vào ức nó.',
       'Lưỡi kiếm của ta rạch một đường dài bên sườn {q}, nó rít lên, quay vòng tại chỗ.'],
  xac:['Ta lấy khiên xô {q} bật ngửa rồi chém xuống, lưỡi kiếm lút vào lớp thịt nhão.',
       'Kiếm của ta tiện ngang cổ tay {q}, chỗ đứt bốc khói trắng dưới ánh sáng trên sống kiếm.'],
  quy:['Ta gạt cặp sừng của {q} bằng mép khiên, chém trả vào gáy nó, lưỡi kiếm dội lại vì xương dày.',
       'Ta đâm vào chỗ da mỏng dưới nách {q}, mũi kiếm ngập một nửa.'],
  nguoi:['Mã tấu của {q} chém vào khiên ta tóe lửa, ta chém trả, vai áo gã rách tới khuỷu.',
         'Ta dùng mép khiên đập vào cằm {q}, gã ngửa mặt, lưỡi kiếm của ta đã kề tới sườn.'],
  chung:['Ta đỡ một đòn bằng khiên rồi đâm qua mép khiên, mũi kiếm trúng {q}.',
         'Ta chém chéo từ vai xuống, {q} lùi không kịp, lưỡi kiếm kéo một đường dài trên người nó.',
         'Ta xô khiên vào {q} cho nó mất thăng bằng rồi mới chém, nhát kiếm rơi đúng chỗ hở.',
         'Sống kiếm của ta lóe sáng lúc chạm vào {q}, chỗ bị chém bốc lên một sợi khói.'],
  chi:['Ta đạp tới một bước, mũi kiếm đâm vào {q} ngập gần tới chuôi, ánh sáng trắng tràn dọc sống kiếm.',
       'Ta nâng kiếm quá đầu, ánh sáng trên lưỡi kiếm chói lên, nhát chém bổ {q} quỵ xuống một gối.']},
 // Xạ Thủ — cung
 {hut:['Ta buông dây cung, mũi tên sượt qua tai {q}, cắm phập xuống đất phía sau.',
       'Gió tạt ngang lúc ta buông dây, mũi tên chệch khỏi {q}, bay mất hút phía sau.'],
  thu:['Mũi tên của ta cắm vào bả vai {q}, đuôi tên còn rung, nó quay đầu cắn gãy thân tên.',
       'Ta bắn thấp, mũi tên xuyên qua chân sau {q}, nó chạy lệch hẳn sang một bên.'],
  xac:['Mũi tên của ta cắm vào ngực {q} nghe phụp, nó không buồn nhìn xuống, vẫn bước tới.',
       'Ta bắn vào đầu gối {q}, khớp xương vỡ, nó đổ nghiêng rồi chống tay bò dậy.'],
  quy:['Mũi tên của ta bật khỏi sừng {q}, ta rút mũi nữa, lần này cắm vào hõm vai nó.',
       'Ta nhằm vào bụng {q} mà buông dây, mũi tên lút tới nửa thân, nó gầm lên, bẻ gãy phần thừa.'],
  nguoi:['Mũi tên của ta ghim vào bắp tay cầm đao của {q}, gã chửi một tiếng, đổi đao sang tay kia.',
         'Ta bắn vào đùi {q}, gã khuỵu xuống, nghiến răng nhổ mũi tên ra, ném trả về phía ta.'],
  chung:['Ta lùi hai bước cho đủ tầm, buông dây, mũi tên cắm vào hông {q}.',
         'Ta bắn liền hai mũi, {q} tránh được mũi đầu, mũi sau ghim vào vai nó.',
         'Dây cung bật vào bao tay ta đánh tách, mũi tên đi thẳng, lút vào sườn {q} tới nửa thân.',
         'Ta quỳ một gối, bắn từ dưới lên, mũi tên găm vào dưới cằm {q}.'],
  chi:['Ta nín thở, buông dây, mũi tên xuyên qua cổ họng {q}, ló đầu ra sau gáy.',
       'Ta kéo dây tới mang tai, mũi tên đi thẳng vào hốc mắt {q}, nó giật ngược đầu ra sau.']}
]

// ───────── Kỹ năng: mỗi chiêu 2 câu riêng. Có cho mọi chiêu học được ở cấp 1, 2 và 4 (45 chiêu) ─────────
const thuChieu={
 // Cuồng Chiến • Song Đao
 0:['Ta giơ rìu quá đầu, bổ Khai Sơn xuống, {q} lãnh trọn, hai chân lún xuống đất.',
    'Ta dồn sức vào nhát Khai Sơn, sống rìu nện trúng đỉnh đầu {q}, nó loạng choạng, mắt dại đi.'],
 1:['Ta hạ thấp người, quét Đoạn Thủy sát mặt đất, lưỡi rìu chém ngang ống chân {q}.',
    'Rìu của ta đi một đường Đoạn Thủy ngang thắt lưng {q}, bụi đất bị lưỡi rìu rẽ thành hai vạt.'],
 2:['Ta xoay tròn, Liên Hoàn Trảm nối nhát này sang nhát khác, thứ gì đứng trong tầm rìu đều dính đòn.',
    'Ba nhát Liên Hoàn Trảm liền nhau, ta không kịp thở, đất quanh chỗ đứng cày thành một vòng.'],
 // Cuồng Chiến • Chiến Hống
 9:['Ta hít căng ngực rồi gầm Hổ Hống vào mặt {q}, nó chùn lại nửa bước, vai co lên.',
    'Tiếng Hổ Hống bật ra từ bụng ta, không khí rung bần bật, {q} lùi một bước, chân run.'],
 10:['Ta rống Long Ngâm, tiếng kéo dài, trầm, mặt đất rung tới tận chân {q}.',
     'Long Ngâm dội vào ngực {q}, nó há miệng mà không ra tiếng, đòn đang giơ lên chững lại.'],
 11:['Ta giậm chân, quát Chấn Âm, chim chóc quanh đó bay vụt lên, thứ gì đứng trước mặt ta đều ôm đầu.',
     'Chấn Âm bung ra bốn phía, chính tai ta cũng ù đi, {q} chao đảo, mũi rỉ máu.'],
 // Cuồng Chiến • Thiết Thể
 18:['Ta gồng người gọi Đồng Bì, da hai cánh tay sậm lại màu đồng, rồi mới vung rìu vào {q}.',
     'Đồng Bì phủ lên vai ta một lớp da dày, ta cứ thế lấy vai húc {q} trước, rìu bổ theo sau.'],
 19:['Ta siết nắm tay, Thiết Cân rút gân cổ tay căng tới kêu thành tiếng, nhát rìu bổ vào {q} nặng hơn hẳn mọi khi.',
     'Thiết Cân chạy xuống hai bắp chân, bàn chân ta bám chặt xuống đất, ta đứng nguyên chỗ mà chém {q}.'],
 20:['Ta nghiến răng vận Cương Cốt, xương sống kêu rắc một tràng, rồi ta quét rìu một vòng quanh mình.',
     'Cương Cốt làm người ta nặng trĩu, ta lao thẳng vào {q}, mặc cho đòn rơi lên lưng.'],
 // Pháp Sư • Hàn Băng
 27:['Ta búng ngón tay, một mũi Băng Châm dài bằng chiếc đũa ghim vào vai {q}, sương trắng lan quanh vết đâm.',
     'Băng Châm rời đầu trượng nghe vút, cắm vào chân {q}, chỗ ấy đông cứng lại, nó kéo lê cái chân mà đi.'],
 28:['Ta thả một viên Hàn Châu, nó lăn trong không khí tới ngực {q} rồi vỡ, hơi lạnh trùm kín nửa người nó.',
     'Viên Hàn Châu nổ ngay trước mặt {q}, lông mày nó đóng một lớp tuyết, hơi thở ra thành khói trắng.'],
 29:['Ta quét trượng một vòng, Sương Nhận tỏa ra thành những lưỡi mỏng, cắt ngang mọi thứ đứng trước mặt, đất đá quanh đó còn dính băng.',
     'Sương Nhận bay là là mặt đất, đất đóng váng trắng tới đâu thì chân {q} dính lại tới đó.'],
 // Pháp Sư • Liệt Hỏa
 36:['Ta trỏ trượng, một mũi Hỏa Tiễn lao đi, ghim vào sườn {q}, lửa bén ngay ra chung quanh.',
     'Hỏa Tiễn rít qua khoảng trống giữa hai bên, {q} quay người, mũi lửa vẫn cắm được vào lưng nó.'],
 37:['Quả Hỏa Cầu to bằng cái đấu rời tay ta, đập vào ngực {q} rồi vỡ, tàn lửa rơi xèo xèo xuống đất.',
     'Ta nâng Hỏa Cầu trên lòng bàn tay một nhịp cho nó đỏ hẳn rồi mới ném, {q} bị hất lùi, người bốc khói.'],
 38:['Ta vạch trượng ngang trước mặt, Viêm Nhận kéo thành một vệt lửa dài, lửa bùng lên quanh chân {q}.',
     'Một lưỡi Viêm Nhận hình trăng khuyết bay ngang tầm ngực, đi tới đâu để lại mùi thịt cháy tới đó.'],
 // Pháp Sư • Lôi Đình
 45:['Điện Hồ nhảy từ đầu trượng sang người {q} nghe tách, nó giật nảy, răng cắn vào nhau.',
     'Ta chạm trượng xuống đất, Điện Hồ chạy theo mặt đất tới chân {q}, nó co giật rồi đứng đờ ra.'],
 46:['Ta tung viên Lôi Châu lên, nó treo lơ lửng một nhịp rồi lao vào đầu {q}, nổ một tiếng khô, sáng lòa.',
     'Lôi Châu lăn tới sát chân {q} mới nổ, tia sét leo ngược lên người nó, mắt nó trợn trắng.'],
 47:['Tia sét của Liên Hoàn Điện rời trượng ta, đánh vào {q} rồi nhảy tiếp sang mọi thứ còn đứng gần đó.',
     'Ta giơ trượng, Liên Hoàn Điện giăng thành một tấm lưới sáng trước mặt, thứ gì vướng vào đều cháy sém trong chớp mắt.'],
 // Tử Linh Sư • Chiêu Hồn
 54:['Ta gõ đoản trượng xuống đất, một Âm Binh chống tay trồi lên, cầm thanh đao gỉ, lừ lừ bước về phía {q}.',
     'Ta gọi Âm Binh, nó đứng dậy từ vũng nước cạnh chân, nước nhỏ tong tỏng khỏi bộ giáp mục, rồi nó chém {q} thay ta.'],
 55:['Ta huýt khẽ, con Minh Khuyển lông xám lao ra từ sau lưng ta, ngoạm lấy chân {q} mà giằng.',
     'Minh Khuyển hiện ra từ bóng tối sau lưng ta, mắt hai đốm xanh, nó vòng ra sau {q} rồi mới cắn.'],
 56:['Ta mở bàn tay, bầy Hắc Nha túa ra từ ống tay áo, sà xuống mổ vào mọi thứ còn cử động trước mặt ta.',
     'Tiếng vỗ cánh rào rào, Hắc Nha phủ đen một khoảng trời, lúc chúng tản đi thì trên da {q} đầy vết mổ.'],
 // Tử Linh Sư • Trớ Chú
 63:['Ta vẽ Suy Nhược Ấn vào không khí, cái dấu xám in lên trán {q}, vai nó sụp xuống thấy rõ.',
     'Suy Nhược Ấn bám vào ngực {q}, nó giơ tay định đánh mà cánh tay cứ trĩu xuống.'],
 64:['Một vòng Tử Luân xám xoay quanh cổ {q}, mỗi vòng quay nó lại thở hắt ra một hơi.',
     'Ta xoay cổ tay, Tử Luân lăn qua người {q}, chỗ nó đi qua da khô lại, nứt chân chim.'],
 65:['Ta rạch móng tay vào lòng bàn tay mình, Huyết Ngân hiện đỏ trên da mọi thứ đứng trước mặt, vết nào cũng rỉ máu.',
     'Huyết Ngân lan từ {q} sang những con đứng gần, da chúng đỏ lên rồi bắt đầu rỉ máu.'],
 // Tử Linh Sư • Bạch Cốt
 72:['Một mũi Cốt Thích nhọn hoắt mọc lên từ đất, đâm xuyên bàn chân {q}, đầu mũi xương ngả màu xanh.',
     'Ta hất đoản trượng, Cốt Thích bắn ra, ghim vào hông {q}, quanh vết đâm thâm lại rất nhanh.'],
 73:['Ta nhặt một khúc xương dưới đất, nó dài ra thành Cốt Mâu trong tay ta, ta phóng, mũi mâu xuyên qua vai {q}.',
     'Cốt Mâu bay đi kèm tiếng rít, cắm vào ngực {q} rồi vỡ thành mảnh vụn bên trong.'],
 74:['Ta giương cây Cốt Cung ghép bằng xương sườn, buông dây, một loạt mảnh xương vãi ra, ghim vào mọi thứ trước mặt.',
     'Dây Cốt Cung bật một tiếng khô, mưa xương vụn rơi xuống đầu {q} và cả khoảng đất quanh nó.'],
 // Thánh Kỵ Sĩ • Thánh Quang
 81:['Ta chĩa mũi kiếm, một tia Thánh Quang Tiễn bắn vào {q}, cùng lúc ấy vết rách trên tay ta se miệng lại.',
     'Thánh Quang Tiễn xuyên qua vai {q}, ánh sáng dội ngược về phủ lên người ta, chỗ đau dịu hẳn.'],
 82:['Ta giơ kiếm, Thần Quang đổ xuống thành một cột, {q} che mắt lùi lại, còn ta thấy hơi thở mình sâu thêm.',
     'Thần Quang lóe lên giữa ta và {q}, da nó bỏng rộp, vết bầm trên sườn ta tan đi.'],
 83:['Ta nện khiên xuống đất, Thánh Thuẫn tỏa một vòng sáng ra bốn phía, thứ gì đứng trong vòng ấy đều bị hất ngược lại, vết thương của ta khép dần.',
     'Thánh Thuẫn sáng lên trên mặt khiên, ta đẩy nó về phía trước, ánh sáng tràn qua {q} và cả khoảng đất sau lưng nó.'],
 // Thánh Kỵ Sĩ • Hào Quang
 90:['Ta áp tay lên ngực, Hộ Mệnh Quang quây thành một vòng sáng quanh chân, rồi ta bước tới chém {q} trong vòng sáng ấy.',
     'Hộ Mệnh Quang bừng lên, tia sáng nhỏ nhảy lách tách từ giáp ta sang {q} khi lưỡi kiếm chạm vào nó.'],
 91:['Ta đọc Thánh Nguyện, giọng không lớn, mà lưỡi kiếm nặng thêm trong tay, nhát chém vào {q} kèm một tiếng nổ nhỏ.',
     'Thánh Nguyện vừa dứt, vầng sáng quanh ta đậm lại, ta chém {q} một nhát, tia sáng chạy dọc vết chém.'],
 92:['Sau lưng ta mở ra đôi Thiên Dực bằng ánh sáng, ta quạt một cái, luồng sáng quét qua mọi thứ đứng trước mặt.',
     'Thiên Dực xòe rộng, che kín người ta, những chiếc lông sáng rụng xuống, chạm vào {q} thì nổ lép bép.'],
 // Thánh Kỵ Sĩ • Phán Quyết
 99:['Ta giáng Thẩm Phán Chùy, một khối sáng hình búa rơi xuống đầu {q}, nó quỵ gối, mắt dại đi.',
     'Thẩm Phán Chùy nện vào vai {q} kèm tiếng sấm cụt, nó đứng sững, tay buông thõng.'],
 100:['Ta vạch một đường Phán Quyết Kiếm từ trên xuống, vệt sáng còn treo trong không khí khi {q} đã lảo đảo lùi ra.',
      'Phán Quyết Kiếm đi thẳng, không hoa mỹ, mũi kiếm chạm ngực {q} thì sét nổ từ trong ra.'],
 101:['Ta nâng khiên quá đầu rồi nện xuống, Trấn Ma Chùy làm mặt đất lõm thành một cái hố, thứ gì đứng gần đều ngã dúi.',
      'Trấn Ma Chùy giáng xuống giữa khoảng trống, sóng sét lan tròn ra, {q} bị hất khỏi mặt đất.'],
 // Xạ Thủ • Cung Thuật
 108:['Ta buông Truy Phong Tiễn, mũi tên bẻ một đường cong theo gió, cắm vào sườn {q}, máu chảy thành dòng theo thân tên.',
      'Truy Phong Tiễn rời dây gần như không tiếng động, {q} chỉ biết khi mũi tên đã nằm trong đùi nó.'],
 109:['Mũi Quang Tiễn sáng lên giữa đường bay, xuyên qua {q}, lỗ thủng trước sau đều rỉ máu.',
      'Ta bắn Quang Tiễn vào chỗ {q} vừa giơ tay lên, mũi tên ghim cánh tay ấy vào sườn nó.'],
 110:['Ta kẹp ba mũi tên giữa các ngón tay rồi dùng Liên Xạ bắn liền ba phát, cả ba mũi đều trúng.',
      'Dây cung của ta bật liên hồi, Liên Xạ rải tên ngang khoảng trống trước mặt, {q} dính ít nhất hai mũi.'],
 // Xạ Thủ • Thương Thuật
 117:['Ta rút cây giáo ngắn sau lưng, Đột Thứ một phát vào bụng {q}, mũi giáo tẩm thuốc để lại vệt xanh quanh vết đâm.',
      'Ta áp sát bất ngờ, Đột Thứ từ dưới lên, mũi giáo lút vào hông {q}, nó lùi ra, chỗ ấy bắt đầu sưng.'],
 118:['Ta lấy đà hai bước, phóng Phi Mâu, cây mâu cắm vào vai {q}, cán còn rung bần bật.',
      'Phi Mâu bay thấp, xuyên qua đùi {q}, thuốc độc trên mũi mâu làm thịt quanh đó tím lại.'],
 119:['Ta phóng Xuyên Giáp, cây giáo đi thẳng một đường, xuyên qua {q} rồi còn đà đâm tiếp vào bất cứ thứ gì đứng sau nó.',
      'Ta phóng Xuyên Giáp qua khe hở, mũi giáo xuyên ra sau lưng {q} và nhỏ thuốc độc màu xanh sẫm xuống đất.'],
 // Xạ Thủ • Ngự Thú
 126:['Ta huýt sáo, con chó săn lông vện của ta vọt ra từ sau lưng ta, ngoạm lấy bắp chân {q} không chịu nhả.',
      'Thú Phục gọi con chó săn về bên chân ta, nó gầm gừ, rồi lao vào {q} trước cả khi ta kịp buông tên.'],
 127:['Ta tung Thiên La, tấm lưới bung ra giữa không trung, chụp lấy {q}, con thú của ta nhân đó xông vào cắn.',
      'Thiên La quấn chặt chân {q}, nó càng giãy càng rối, ta thong thả bắn một mũi vào chỗ hở.'],
 128:['Ta hú một tiếng dài, ba con sói của Lang Nha đáp lời từ ba phía, lao vào xé mọi thứ đứng trước mặt ta.',
      'Bầy Lang Nha vây thành vòng, {q} quay bên nào cũng gặp răng, ta đứng ngoài bắn vào giữa.']
}
// Chiêu bị né (dùng chung, {k} = tên chiêu).
const thuChieuHut=['Ta tung {k}, {q} tránh kịp, đòn chỉ quệt qua.','{k} của ta đi chệch nửa gang tay, {q} đã kịp nghiêng người.']
// Chiêu chưa có câu riêng (học từ cấp 6 trở lên, ngoài tầm bản thử): theo kiểu chiêu.
const thuChieuChung={
 'đơn':['Ta dồn sức tung {k}, {q} trúng đòn và lảo đảo lùi ra.','Ta dùng {k} mạnh đến tê cả tay, {q} bị đánh bật ra sau.'],
 'diện rộng':['Ta tung {k} vào cả đám, cả đám lảo đảo lùi lại.','{k} quét ngang, thứ gì đứng trước mặt ta đều dính đòn.'],
 'buff':['Ta dùng {k}. Lưng ta nóng lên.','Ta hít thêm một hơi rồi dùng xong {k}.'],
 'hồi':['Ta dùng {k}, chỗ đau trên người dịu đi.','Ngực ta ấm lên khi dùng {k}, vết thương bắt đầu khép lại.']
}

// ───────── Ấn, bom, thuốc, thủ thế ─────────
const thuAn=[
 ['Ta kết ấn, một lưỡi lửa liếm dọc người {q}, mùi khét bốc lên.','Ấn lửa bung ra từ lòng bàn tay ta, {q} lùi lại, vừa lùi vừa dập lửa trên mình.'],
 ['Ta kết ấn, hơi lạnh bám trắng lên da {q}, khớp chân nó kêu răng rắc.','Ấn băng vừa thành, đất dưới chân {q} đóng váng, nó nhấc chân lên phải giật mạnh.'],
 ['Ta kết ấn, tia sét giật từ đầu ngón tay sang ngực {q}, tóc gáy ta dựng đứng cả lên.','Ấn sét nổ một tiếng khô giữa ta và {q}, nó giật ngược người ra sau.'],
 ['Ta kết ấn, làn khói xanh chui vào mũi miệng {q}, nó sặc, khạc ra bọt.','Ấn độc tan thành một làn sương xanh quanh đầu {q}, mắt nó đỏ ngầu, chảy nước.']
]
const thuAnTan=['Ta kết ấn, nhưng nó tan ngay trên da {q}, không để lại dấu gì.','Ấn của ta chạm vào {q} rồi tắt, chỉ còn một sợi khói mỏng.']
const thuBom=['Ta châm ngòi, ném quả Hỏa Lôi vào giữa chúng, tiếng nổ làm đất đá bắn tung lên.','Quả Hỏa Lôi lăn tới chân {q} rồi nổ, mảnh đồng găm đầy xuống đất chung quanh.']
const thuThuoc=[
 ['Ta cắn vỡ Hồi Huyết Đan. Vị tanh ngọt trôi xuống cổ.','Hồi Huyết Đan vừa tan, vết thương đã thôi rỉ máu.'],
 ['Ta nuốt một viên Hồi Khí Đan, hai tay bớt tê.','Hồi Khí Đan tan dưới lưỡi. Ta thấy mình đã lấy lại sức để ra chiêu.'],
 ['Ta nuốt Toàn Hồi Đan, hơi nóng lan từ bụng ra tay chân.','Toàn Hồi Đan lúc đầu đắng, nuốt rồi mới thấy ngọt. Ta siết tay, sức lực đã trở lại.'],
 ['Ta nghiến nát Giải Độc Đan, đắng tới tê lưỡi.','Giải Độc Đan vừa xuống bụng, mồ hôi lạnh đã túa ra như tắm.']
]
// Thủ thế: [đỡ đúng lúc nó ra đòn, thủ khi nó chưa làm gì]
const thuThu={
 dung:['Ta giơ vũ khí lên đỡ đúng lúc {q} ra đòn, cú đánh sượt qua tay ta.','Ta khuỵu gối, dùng cả hai tay đỡ đòn của {q}, chân lùi nửa bước mà không ngã.','{Q} lao tới, nhưng ta đã giơ vũ khí lên chờ sẵn nên đỡ được đòn của nó.'],
 thuong:['Ta lùi lại, giơ vũ khí lên đỡ, hít một hơi cho lại sức.','Ta lùi một bước, vẫn nhìn {q} trong lúc lấy lại hơi.','Ta không đánh, chỉ giữ vũ khí trước ngực cho tay bớt run.']
}
const thuCung=['Ta cứng cả người, không nhấc nổi vũ khí.','Ta cố cử động mà tay chân cứng đờ, chỉ đứng yên tại chỗ.']
const thuDoi=['Vũ khí của ta bật lại, {q} vẫn đứng nguyên.','Ta đánh trúng mà tay tê dại, {q} vẫn đứng nguyên.']

// ───────── Đòn của từng loài ở Lô Hoa Lâm ─────────
const thuDich={
 e0:{trung:['Cái xác vung cánh tay trương phềnh quật ngang, ta lãnh trọn vào sườn.','Cái xác đổ cả thân người lên ta, móng tay mủn cào một đường dọc cổ.'],
     hut:['Cái xác vồ tới quá chậm, ta lách được nhưng vẫn ngửi thấy mùi nước tù.','Cái xác quờ tay không trúng ta, nó mất đà chúi tới trước, suýt ngã đè lên ta.'],
     lon:'Hai cánh tay nó giáng xuống, ta nghe xương vai mình kêu một tiếng.'},
 e1:{trung:['Con quỷ sừng cúi đầu húc tới, mũi sừng rạch qua bắp tay ta.','Con quỷ sừng quật ngang đầu, sống sừng đập vào mạng sườn ta, hơi thở ta hụt đi một nhịp.'],
     hut:['Con quỷ sừng húc hụt, sừng cắm xuống đất, nó gầm gừ giật ra.','Con quỷ sừng lao tới, ta xoay người, nó sượt qua, hơi nóng từ mũi nó phả vào tay ta.'],
     lon:'Cặp sừng thúc thẳng vào bụng, ta gập người, miệng ứa nước chua.'},
 e2:{trung:['Con lang lùi nửa bước rồi chồm lên, răng ngoạm vào cẳng tay ta.','Con lang vòng ra sau, cắn vào bắp chân ta rồi nhảy lùi trước khi ta kịp quay lại.'],
     hut:['Con lang táp hụt, hai hàm răng dập vào nhau đánh cốp ngay sát cổ ta.','Con lang chồm lên, ta hất tay, nó rơi xuống đất, lắc mình đứng dậy.'],
     lon:'Con lang bung cả thân mình tới, quật ta ngã ngửa, móng cào toạc ngực áo.'},
 e3:{trung:['Cái ngòi của con bọ cạp chọc xuống, chỗ bị chích trên đùi ta nóng ran.','Càng của con bọ cạp kẹp vào ống chân ta, siết lại, ta phải đạp mấy cái mới gỡ ra được.'],
     hut:['Ngòi độc cắm xuống đất sát mũi giày ta, đất sủi bọt.','Con bọ cạp quất đuôi, ta nhảy lùi, cái ngòi vẽ một vòng trước ngực ta.'],
     lon:'Cái ngòi cắm ngập vào vai ta, cả cánh tay tê dại, mắt hoa lên.'},
 e4:{trung:['Gã lưu đồ chém xả một nhát, ta đỡ không kịp, vai áo rách toạc.','Gã lưu đồ tung chân đạp vào bụng ta rồi mới chém, lưỡi đao lướt qua cánh tay, rát bỏng.'],
     hut:['Gã lưu đồ chém bừa, lưỡi mã tấu rít qua trên đầu ta.','Gã lưu đồ đâm tới, ta gạt được, hai bên dội ra, gã nhổ nước bọt xuống đất.'],
     lon:'Lớp màng quanh gã nổ tung, sức ép hất ta văng ra sau, tai ù đặc.'}
}
const thuDichChung={trung:['{Q} đánh trúng, ta lùi một bước, chỗ bị đánh nhói lên.','Đòn của {q} quệt qua sườn ta, áo rách một đường.'],hut:['{Q} ra đòn, ta tránh được.','{Q} lao tới, ta nghiêng người, nó sượt qua.'],lon:'{Q} đánh mạnh đến mức ta đứng không vững.'}

// ───────── Báo đòn lớn TRƯỚC một lượt: chỉ tả việc con quái đang làm. Luật chơi nằm ở ô chi tiết khi bấm vào nó. ─────────
const thuDocThe={
 parry:{line:'Đợi nó đánh tới rồi gạt đòn sang bên.',wave:'Đòn này quét quá rộng, ta khó gạt hết sang bên.',magic:'Nó không dùng vũ khí. Ta khó dùng Nghịch Trảm để đánh trả.'},
 barrier:{line:'Nó áp sát quá nhanh, khó kịp kết ấn.',wave:'Giữ màn chắn thấp, đừng để hở chân.',magic:'Ta đã gom đủ năng lượng. Ta có thể dùng phép để chặn đòn này.'},
 revenant:{line:'Nó lao tới nhanh quá, ta khó gọi hồn kịp.',wave:'Đám hồn ta gọi lên có thể chặn cả đợt tấn công.',magic:'Ta có thể gọi một vong hồn ra đỡ đòn này thay mình.'},
 sanctuary:{line:'Giữ vững chân trước khi đón đòn.',wave:'Ta cần đứng vững rồi đưa thánh ấn ra trước để đỡ đòn.',magic:'Phép này đánh xuyên giáp, ta khó đỡ bằng sức mình.'},
 pin:{line:'Nó vừa lấy đà là để lộ chỗ hiểm.',wave:'Đòn quét quá rộng, khó nhắm trúng huyệt.',magic:'Ta phải đánh trúng chỗ hiểm trước khi nó niệm phép xong.'}
}
const thuTrongKich={
 b0:'Đồng Ngưu hạ sừng. Hai chân sau cày rãnh trên bùn.',
 b1:'Ngư Lão giật cán cần. Chiếc chì bằng nắm tay vút thẳng đến trán ta.',
 b2:'Một chiếc vây xẻ nước lao tới. Ta đã thấy hàng răng dưới sóng.',
 b3:'Trùng Hậu lật ngửa thân, để lộ chiếc ngòi cong dưới bụng.',
 b4:'“Ngươi đứng im mà thở to thế, ta nghe hết đấy!” Hắn đã rút kiếm khỏi vỏ một đoạn.',
 b5:'Nữ Đế bóp nát chén vàng. Cát đùn thành mũi thương ngay trước ngực ta.',
 b6:'Gã giật sợi chỉ cột cổ tay. Một cây đinh sắt vút ra từ tay áo.',
 b7:'Hai đầu ngoài nhe nanh, cái đầu giữa rụt cổ lấy đà.',
 b8:'Lô Giám nhấc búa khỏi đe. Búa xoay nửa vòng, chĩa cạnh sắc vào thái dương ta.',
 b9:'Trấn Đê Long bấu móng vào mặt đê. Nó rụt đầu lại lấy đà.',
 b10:'Điểm Thi Sứ nhấc cây bút đồng lên ngang mắt ta.',
 b11:'Cừu Liệt siết chặt chuôi đao, mắt nhìn thẳng vào cổ ta.',
 b27:'“Quỳ xuống!” Sứ Giả lật tay. Một bàn tay lớn bằng người ta hiện ra ngay phía trên.'
}
const thuBaoDon={
 e0:'Cái xác ngửa hẳn người ra sau, hai tay giơ quá đầu, khớp vai kêu răng rắc.',
 e1:'Con quỷ sừng chùng gối, cúi đầu, chĩa cặp sừng về phía ta mà đứng im, chờ.',
 e2:'Con lang rạp mình xuống, lông gáy dựng lên từng lớp, tiếng gừ trong họng to dần.',
 e3:'Con bọ cạp xòe hai càng, cái ngòi ửng đỏ, phập phồng, chĩa vào chỗ da hở trên cổ ta.',
 e4:'Gã lưu đồ lùi lại, gân tím trên cổ sáng lên, một lớp màng mỏng đang kết quanh người gã.'
}
// Chiêu khác (tinh anh, quái ngoài năm loài trên): theo từng kiểu chiêu.
const thuBaoChung={
 heavy:'{Q} thu người lại, dồn hết sức nặng ra chân sau, mắt không rời ta.',
 reflect:'{Q} đứng im, hơi nghiêng người, để hở một khoảng trông rất dễ đánh.',
 stack:'{Q} thở mỗi lúc một gấp, bắp thịt dưới da phồng lên từng đợt.',
 heal:'{Q} há miệng hít một hơi dài, không khí quanh ta lạnh đi.',
 shield:'Một lớp màng mỏng phát sáng đang phủ quanh {q}.',
 drain:'{Q} chìa tay về phía ta, đầu ngón tay ta tê dần.',
 blast:'Lớp màng quanh {q} căng phồng, rung lên từng chặp.',
 khac:'{Q} đổi thế đứng mà vẫn nhìn thẳng vào ta.'
}

// ───────── Mở trận, hạ quái, gục ngã ─────────
const thuGapQuai={
 e0:'Vệt kéo dẫn tới một cái xác trương nằm úp mặt xuống bùn. Ta vừa tới gần, nó chống tay ngồi dậy, nước sông ộc ra từ miệng.',
 e1:'Cuối vệt kéo, một con quỷ sừng ngồi gặm dở thứ gì đó. Nó ngẩng lên, cặp sừng còn dính bông lau.',
 e2:'Ta vẫn đang lần theo vệt kéo thì một con lang lông xám bước ra từ đám lau bên trái, ngẩng mũi đánh hơi ta.',
 e3:'Vệt kéo dẫn đến một cái hố bùn. Một cái đuôi cong nhô lên khỏi hố, chất độc từ đầu ngòi rơi xuống bùn nghe xèo một tiếng.',
 e4:'Vệt kéo dừng ở một đống tay nải bị rạch toang. Gã lưu đồ đang lục dở quay lại, gân tím nổi trên cổ, tay đã cầm sẵn mã tấu.'
}
const thuHaQuai={
 e0:'Cái xác đổ xuống lần nữa, lần này nằm yên. Mùi tử khí bám vào tay áo ta.',
 e1:'Con quỷ sừng khuỵu gối, cặp sừng cắm xuống đất, không nhổ lên nữa.',
 e2:'Con lang kêu ăng ẳng một tiếng rồi lịm, bộ lông xám xẹp dần.',
 e3:'Con bọ cạp co quắp tám chân, cái đuôi giật thêm mấy cái rồi duỗi thẳng.',
 e4:'Gã lưu đồ buông mã tấu, ngã ngồi vào đống tay nải, gân tím trên cổ nhạt dần.'
}
// Câu thứ nhất của màn gục ngã, theo loại quái hạ ta.
const thuGuc={
 thu:'{Q} quật ta ngã ngửa, gáy đập xuống đất, mọi tiếng động chung quanh xa dần rồi tắt.',
 xac:'Bàn tay lạnh ngắt của {q} ấn mặt ta xuống đất, ta quẫy được hai cái thì tay chân không còn sức.',
 quy:'Cặp sừng của {q} hất ta lên khỏi mặt đất, ta rơi xuống, nghe lưng mình đập xuống đất, rồi không nghe gì nữa.',
 nguoi:'Ta thấy {q} vung đao lần nữa, đầu gối ta khuỵu xuống rồi ta ngã nghiêng xuống đất.',
 khac:'Ta gục xuống, mặt áp xuống đất lạnh, tiếng động chung quanh xa dần rồi tắt.'
}

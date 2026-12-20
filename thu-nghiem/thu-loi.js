// BẢN THỬ GIAO DIỆN — LỜI KỂ TRONG TRẬN. Chỉ có chữ, không có luật chơi.
// {q} = tên con quái viết thường ("con lang"), {Q} = viết hoa đầu câu. Mỗi câu viết riêng cho một vũ khí và một loại quái.
// Loại quái: thu (thú), xac (xác), quy (quỷ), nguoi (người).
const thuLoai={e0:'xac',e1:'quy',e2:'thu',e3:'thu',e4:'nguoi'}
const thuThuTin={
 b0:'Trong bụng Đồng Ngưu vang lên ba tiếng gõ. Từ dưới đất, ba tiếng gõ đáp lại.',
 b2:'Dưới lớp nước đen, những hàng chữ bò dọc sống lưng Á Kình.',
 b3:'Trùng Hậu nhả ra một mảnh da người chi chít chữ. Có tên ngươi.',
 b7:'Ba cái đầu ngửi mảnh áo đẫm máu rồi cùng quay về phía ngươi.',
 b9:'Trên vảy rồng, thủy văn kết thành nét chữ. Con rồng khép mắt đọc.',
 b14:'Một vệt phấn vàng đọng trên cánh ong, xếp thành tên ngươi.',
 b15:'Bụi rơi khỏi phiến đá trên ngực nó, để lộ một hàng mật tự.',
 b16:'Bầy dơi quần một vòng rồi thả xuống một tờ mật báo rách.',
 b18:'Con cú xé nát mảnh lụa buộc ở chân, mắt vẫn dõi theo ngươi.',
 b19:'Một con nhện nhỏ bò đến truyền tin. Kim Chu nuốt chửng nó.',
 b23:'Lôi Thú cúi đầu ngửi lá thư cháy dở giữa hai chân.',
 b24:'Dưới móng rồng là một mảnh xương khắc tên ngươi.',
 b25:'Gió đọc lại từng đường ngươi ra chiêu bằng chính giọng ngươi.'
}
function thuMuu(x){
 if(thuThuTin[x.id])return thuThuTin[x.id]
 if(x.id==='b4')return '“Ta chẳng cần nhìn. Tiếng ngươi rút binh khí, ta đã nghe trong viên lưu âm thạch này cả trăm lần.”'
 if(x.id==='b1')return '“Tiểu tử, ngươi đánh thế nào, lũ cá dưới đầm kể hết cho lão phu rồi!”'
 if(x.id==='b27')return '“Ha ha ha! Nhân loại hèn mọn, mỗi kẻ ngươi giết đều để lại cho bản quân một phần bản lĩnh của ngươi!”'
 if(x.id==='b5')return '“Ngươi giết tướng của trẫm ngay trên cát. Không biết từng hạt cát ở đây đều là tai mắt của trẫm sao?”'
 if(x.id==='b11')return '“Túc cũng từng dùng chiêu ấy trước mặt ta. Ngươi có muốn biết hắn thua ở đâu không?”'
 if(x.intel.spell!=null)return '“Nghe đồn ngươi dựa vào '+skills[x.intel.spell].name+' mà giết bao nhiêu cao thủ. Hừ, có gan thì thi triển cho ta xem!”'
 return thuGapQuai[x.id]||'Một mảnh mật thư cháy thành tro.'
}

// Lời đáp khi trúng, khi tránh được và lúc gục. Không quay số của trận đánh để chọn lời.
const thuTiengTrum=[
 ['Tiếng đồng rạn vang cả hai bờ.','Một bên sừng hất tung bùn đất.','Đồng Ngưu quỵ xuống. Trong bụng nó, tiếng gõ cửa vẫn còn.'],
 ['“Tiểu tử! Dám đả thương lão phu!”','“Ha ha! Đến vạt áo lão phu ngươi còn chẳng chạm được!”','“Kéo ta lên với… Dưới này lạnh lắm.”'],
 ['Một vòi máu đen phun lên từ lưng Á Kình.','Mặt nước khép lại trên cái lưng khổng lồ.','Á Kình dạt vào bờ. Từ miệng nó trôi ra một chiếc hài thêu.'],
 ['Hàng trăm tiếng rít nhỏ đáp lại tiếng rít của mẹ.','Trùng Hậu co bụng, giấu bầy con vào kẽ đá.','Trùng Hậu cuộn mình quanh ổ. Đám trứng dưới bụng nó nguội dần.'],
 ['“Hay! Cuối cùng cũng có kẻ buộc ta phải rút kiếm!”','“Hừ, chân trái giẫm cát ầm ầm, còn muốn đánh lén ta?”','“Cho ta hỏi… ngoài kia đã sáng chưa?”'],
 ['“Phản tặc! Một giọt máu của trẫm, ngươi đem mấy cái đầu ra đền?”','“Cát vàng vạn dặm đều là tai mắt của trẫm!”','“Mở giếng đi. Để bọn trẻ uống trước.”'],
 ['“Cứ đánh đi! Ta đang thiếu máu để họa phù đây!”','“Đồ ngu! Thứ ngươi vừa đánh là thế thân của ta!”','“Xóa hộ ta chữ trên trán. Ta mỏi quá rồi.”'],
 ['Một cái đầu tru lên. Hai cái kia ngoạm lấy nó.','Ba cái mõm cùng nhe răng.','Cả ba cái đầu rúc vào nhau. Tiếng rên sau cùng nhỏ như tiếng chó con.'],
 ['“Ha! Ngươi tưởng thân thể ta dễ đập nát hơn huyền thiết sao?”','“Chậm như thế thì chỉ xứng quạt lò cho ta!”','“Tắt lò… Thợ của ta còn ở trong!”'],
 ['Một mảng vảy tróc ra. Nước rịn qua kẽ nứt.','Con rồng trườn đi dưới mặt đê.','Trấn Đê Long buông móng. Nước thôi dâng lần đầu sau bao đêm.'],
 ['“Khốn kiếp! Ngươi làm bản sứ đếm nhầm rồi!”','“Chín mươi chín cỗ thi thể! Ha ha, vừa khéo còn thiếu ngươi!”','“Đủ rồi. Lần này tính cả ta.”'],
 ['“Còn dám động đến danh sách ấy, ta giết cả ngươi!”','“Túc nhanh hơn ngươi nhiều. Kết cục của hắn, ngươi quên rồi sao?”','Ôn Trầm mấp máy môi. Lần này ngươi nghe rõ hai tiếng “Ôn Lam”.'],
 ['“Nghiệt chướng! Dám làm rách áo liệm của bà!”','“Lại đây, bà chải tóc cho. Xuống âm phủ cũng phải cho tươm tất chứ!”','“Cháo trên bếp… nhớ bắc xuống con nhé.”'],
 ['“Đánh hỏng viên ngọc này, ta lấy đôi mắt ngươi mà khảm vào!”','“Ngắm đủ chưa? Đến lượt ta trổ đao!”','“Viên trong túi áo… trả lại cho chủ cũ.”'],
 ['Cánh ong quạt tung bụi phấn vàng.','Một bóng vàng rẽ qua tóc ngươi.','Hai cánh dính chặt vào giọt mật cuối cùng.'],
 ['Đá rơi lộp bộp. Một bàn tay nhỏ thò ra rồi thụt vào.','Đầu đá rụt sâu giữa hai vai.','Từng tảng đá rời nhau. Giữa đống tro còn hằn một dấu người nằm.'],
 ['Mùi tóc cháy xộc ra từ đôi cánh thủng.','Nhật Bức lộn ngược, sượt qua tai ngươi.','Nó cố bám lấy mái hiên thêm một lần rồi rơi hẳn.'],
 ['“Câm miệng! Ngươi mà đánh thức nó, ta cho cả nhà ngươi ngủ mãi!”','“Ha ha, ngươi cứ việc giết ta trong mộng đi!”','“Đừng đánh thức ta nữa.”'],
 ['Một chiếc lông đen ghim xuống chân ngươi.','Đôi mắt vàng vẫn nhìn ngươi từ trên cao.','Con cú gập cánh. Trên tháp không còn tiếng cào cửa.'],
 ['Cả tấm lưới rung lên theo cái chân vừa gãy.','Sợi tơ kéo nó vụt lên cao.','Kim Chu rơi xuống, chân co dần. Những cái kén bắt đầu động đậy.'],
 ['“Dám phá hài cốt của con ta! Bản vương bắt ngươi đền từng đốt một!”','“Một bộ xương đổi một mạng người. Ngươi có bao nhiêu mạng?”','“Đừng chôn chung. Chúng nó không ưa nhau.”'],
 ['“Khá lắm! Giết ngươi rồi, đao này lão tử giữ lại!”','“Ha ha! Cổ ta ở trên vai, ngươi chém vào đâu đấy?”','“Một nhát thôi… Ta xin ngươi.”'],
 ['“Đau! Ha ha ha, ta còn biết đau! Đánh nữa đi!”','“Muốn giết ta lần thứ hai? Đến đây!”','“Giờ thì… chẳng còn thấy gì nữa.”'],
 ['Tia lửa xanh nổ lách tách trong kẽ răng nó.','Một tiếng sét đánh xuống sau lưng ngươi.','Lôi Thú nằm im. Một lúc lâu sau mới nghe tiếng sấm cuối.'],
 ['Lửa lọt qua vết rách dưới cánh rồng.','Đuôi rồng quét qua, để lại một đường than đỏ.','Hỏa Long úp mõm xuống đất. Hơi thở sau cùng chỉ còn khói.'],
 ['Gió ngừng bặt. Ngươi nghe rõ tim mình đập.','Tiếng cười của chính ngươi vọng ra từ mắt bão.','Gió tan. Những tiếng kêu cứu bị cuốn đi năm nào rơi xuống cùng mưa.'],
 ['“Ngươi cứ phá! Đê vỡ thì kẻ chết trước là bách tính của ngươi!”','“Nực cười! Ngươi định dùng tay không mà ngăn đại hồng thủy sao?”','“Đêm nay… ai đi tuần đê?”'],
 ['“Nhân loại! Ngươi dám khiến bản quân đổ máu?”','“Đánh cái bóng của bản quân cũng nhọc nhằn đến thế sao?”','Sứ giả cúi nhìn vết thương. Lần đầu tiên, hắn thôi cười.']
]
const thuTiengLoai=[
 ['Miệng cái xác trào nước đục.','Cổ nó gập ngược ra sau.','Nó nằm yên. Bàn tay vẫn quờ tìm thứ gì dưới đất.'],
 ['“Tiện nhân! Ta sẽ moi tim ngươi tế cặp sừng này!”','“Ha ha! Nhân loại chỉ có chút bản lĩnh ấy thôi sao?”','“Đừng kéo ta về tháp!”'],
 ['Con thú nghiến răng, cổ họng gừ khẽ.','Nó ép sát bụng xuống đất.','Con thú thở hắt ra, mõm tì lên hai chân trước.'],
 ['Vỏ cứng bật ra một tiếng tách.','Chân nó gạt sang bên, nhanh đến hoa mắt.','Cái đuôi duỗi thẳng, ngòi độc rỉ xuống đất.'],
 ['“Mẹ kiếp! Lão tử chỉ muốn lấy tiền, ngươi lại ép ta giết người!”','“Mắt mũi để đâu thế, đại hiệp?”','“Trong tay nải… còn lá thư cho mẹ ta.”'],
 ['Ánh sáng trong ngực nó tách làm đôi.','Nó tản ra thành một làn bụi sáng.','Đốm sáng cuối cùng tắt trong lòng bàn tay ngươi.'],
 ['Vảy long ma văng lả tả.','Nó nghiêng mình, râu dài quất vào mặt ngươi.','Nó cố ngẩng đầu. Cái cổ nặng nề đổ vật xuống.'],
 ['Tiếng răng cưa nghiến vào nhau ken két.','Khớp vai xoay hẳn một vòng.','Cái chốt sau gáy bung ra. Hai đầu gối sắt đập xuống đất.']
]
const thuLoiMinh=[
 ['“Súc sinh! Hôm nay ta nhất định xẻ ngươi ra làm đôi!”','“Có gan thì đứng lại đỡ ta một đòn!”','“Ha ha! Đánh mạnh nữa đi, lão tử còn chưa nóng người!”'],
 ['“Hộ thể đã vỡ, ngươi lấy gì cản ta?”','“Cứ chạy đi! Ta xem ngươi chạy khỏi pháp trận này thế nào!”','“Được lắm! Ta sẽ cho ngươi nếm mùi vạn pháp phệ thân!”'],
 ['“Nghe thấy không? Những oan hồn kia đang đòi mạng ngươi đấy!”','“Trốn đi đâu? Hồn phách ngươi đã nằm trong tay ta!”','“Muốn lấy mạng ta? Xuống âm phủ hỏi xem ai dám nhận!”'],
 ['“Tội nghiệt ngươi gây ra, hôm nay phải trả bằng máu!”','“Trốn sau lưng kẻ chết, ngươi không biết nhục sao?”','“Ta còn một hơi thở, ngươi đừng hòng bước qua đây!”'],
 ['“Trúng rồi! Xem ngươi còn chạy được bao xa!”','“Được lắm! Ngươi cứ việc chạy, ta thích con mồi còn sức!”','“Món nợ này, ta sẽ đòi lại cả vốn lẫn lời!”']
]
function thuDap(x,event){
 const m=foes[x.id]
 return (m.boss?thuTiengTrum[+x.id.slice(1)]:thuTiengLoai[m.f])[event]
}
function thuKetTran(x){
 return thuHaQuai[x.id]&&x.id!=='e4'?thuHaQuai[x.id]:foes[x.id].name+' · '+thuDap(x,2)
}
function thuDoiDap(f,x,hit,miss,wounded){
 if(x.hp<=0||!hit&&!miss&&!wounded)return ''
 const seen=f.voices??={}
 if(seen.last!=null&&f.turn-seen.last<2)return ''
 const event=miss?1:hit?0:2
 const replies=[]
 if(event!==2)replies.push(foes[x.id].name+' · '+thuDap(x,event))
 if(event!==2)replies.push('Ngươi: '+thuLoiMinh[p.c][event])
 if(wounded)replies.push('Ngươi: '+thuLoiMinh[p.c][2])
 const line=replies.find(t=>!seen[t])
 if(!line)return ''
 seen[line]=true;seen.last=f.turn
 return line
}

// ───────── Đòn thường của ngươi: mỗi lớp 2 câu hụt, 8 câu trúng theo loại quái (2 mỗi loại), 4 câu trúng dùng cho mọi loại, 2 câu chí mạng ─────────
function thuVuKhi(t,miss){
 const pair=[
  ['Mũi kiếm lách qua thế đỡ, rạch một đường trên vai {q}.','{Q} nghiêng người. Mũi kiếm sượt qua, không dính máu.'],
  ['Ngươi xoay cán, lưỡi rìu cắn vào sườn {q}.','Rìu bổ xuống khoảng đất nơi {q} vừa đứng.'],
  ['Đầu chùy nện trúng {q}. Cả cánh tay ngươi tê đi.','{Q} lùi nửa bước. Đầu chùy đập xuống đất.'],
  ['Ngươi áp sát, lật cổ tay. Dao đã rút ra mà {q} chưa kịp quay đầu.','{Q} giật lùi trước khi lưỡi dao kịp chạm tới.'],
  ['Ngươi điểm đầu trượng vào ngực {q}. Một tiếng nứt khô khốc vang lên.','Đầu trượng quét qua chỗ trống. {Q} đã né sang bên.'],
  ['Từ đầu đũa, một tia sáng mảnh ghim vào {q}.','Tia sáng ở đầu đũa vụt tắt sau lưng {q}.'],
  ['Dây cung bật khẽ. Đuôi tên còn rung trên mình {q}.','Mũi tên bay qua vai {q} rồi mất hút.'],
  ['Ngươi trượt tay dọc cán giáo, đâm trúng sườn {q}.','{Q} hất mũi giáo chệch sang bên.']
 ][t]||['Ngươi thúc cùi chỏ vào {q}.','{Q} tránh được cú đấm của ngươi.']
 return pair[Number(miss)]
}
const thuDon=[
 // Cuồng Chiến — rìu
 {hut:['Ngươi bổ rìu xuống, {q} lách sang bên, lưỡi rìu phạt đứt một vạt lau.',
       'Ngươi vung rìu quá đà, lưỡi rìu cắm xuống bùn, phải giật hai lần mới rút lên được.'],
  thu:['Lưỡi rìu của ngươi phạt ngang sườn {q}, lông với máu văng thành một vệt trên lau.',
       'Ngươi bổ từ trên xuống đúng lúc {q} chồm tới, sống rìu đập vào mõm nó nghe cốp.'],
  xac:['Rìu của ngươi ngập vào vai {q}, nghe sựt một tiếng, nước đen rỉ ra thay cho máu.',
       'Ngươi chém ngang, cánh tay trương phềnh của {q} toác ra, mùi nước tù xộc lên mũi.'],
  quy:['Ngươi nện rìu vào cặp sừng của {q}, tay tê rần, một mẩu sừng văng xuống bùn.',
       'Lưỡi rìu trượt trên lớp da dày của {q} rồi mới cắn vào, để lại một đường toác ở bả vai.'],
  nguoi:['Ngươi bổ xuống, {q} giơ mã tấu lên đỡ, lưỡi rìu đè cả đao lẫn tay gã xuống tận vai.',
         'Ngươi gạt đao của {q} sang bên bằng cán rìu rồi thúc đầu rìu vào ngực gã, gã ho sặc.'],
  chung:['Ngươi đổi tay cầm, quạt ngược sống rìu lên, {q} lãnh một cú vào hàm, đầu bật ngửa.',
         'Lưỡi rìu của ngươi cắm vào {q} rồi kẹt lại, ngươi phải đạp vào người nó mới giật ra được.',
         'Ngươi bước lấn tới nửa bước, chém ngắn, gọn, lưỡi rìu để lại trên {q} một vết sâu bằng hai đốt ngón tay.',
         'Ngươi vờ bổ cao rồi hạ rìu chém thấp, {q} đỡ hụt, lãnh trọn vào đùi.'],
  chi:['Ngươi xoay cả người theo cán rìu, nhát bổ trúng giữa ngực làm {q} bật lùi ba bước.',
       'Ngươi gầm lên, dồn hết sức vào hai vai, lưỡi rìu đi từ cổ {q} xuống tới hông.']},
 // Pháp Sư — trượng gắn tinh thể
 {hut:['Ngươi quất trượng ngang mặt {q}, hụt, đầu trượng vẽ một vệt sáng xanh trong không khí.',
       'Tia sáng từ đầu trượng của ngươi đi chệch, đốt xém một khoảnh lau sau lưng {q}.'],
  thu:['Đầu trượng của ngươi chạm vào sườn {q}, lông chỗ ấy cháy xém thành một vòng tròn.',
       'Ngươi gõ trượng xuống đúng sống mũi {q}, viên tinh thể lóe lên, nó hắt hơi ra khói.'],
  xac:['Ngươi thúc đầu trượng vào bụng {q}, lớp da trương sôi lên lục bục quanh viên tinh thể.',
       'Tia sáng xanh từ trượng của ngươi khoét một lỗ trên ngực {q}, mép lỗ khô quắt lại.'],
  quy:['Ngươi quất trượng vào gối {q}, tia sáng nổ lách tách trên lớp da sần của nó.',
       'Đầu trượng của ngươi gõ trúng trán {q}, ngay giữa hai sừng, viên tinh thể lóe lên.'],
  nguoi:['Ngươi chĩa trượng, tia sáng xanh đập vào bàn tay cầm đao của {q}, gã rú lên, vẩy tay lia lịa.',
         'Ngươi quất trượng ngang hông {q}, vạt áo gã bén lửa, gã vừa lùi vừa đập.'],
  chung:['Ngươi vạch đầu trượng thành nửa vòng, một lằn sáng xanh quất ngang người {q}, để lại vệt cháy sém.',
         'Viên tinh thể rung lên trong tay ngươi, một tia sáng mảnh bắn ra, xuyên qua vai {q}.',
         'Ngươi lùi một bước, chống trượng xuống bùn, tia sáng chạy theo mặt đất rồi bật lên dưới chân {q}.',
         'Ngươi xoay cổ tay, đầu trượng gõ vào khuỷu {q}, chỗ ấy tóe ra mấy đốm lửa xanh.'],
  chi:['Ngươi dồn lực xuống tay, đầu trượng nện trúng thái dương {q}, tia sáng xanh nổ lách tách.',
       'Viên tinh thể trên đầu trượng sáng trắng, ngươi thúc nó vào ngực {q}, mùi khét bốc lên tức thì.']},
 // Tử Linh Sư — đoản trượng, khí xám
 {hut:['Ngươi chĩa đoản trượng, luồng khí xám trượt qua vai {q}, làm héo rũ một khóm lau.',
       'Khí xám từ tay ngươi tan ra trước khi chạm tới {q}, chỉ còn một hơi lạnh phả qua mặt nó.'],
  thu:['Luồng khí xám của ngươi quấn lấy chân trước {q}, lông chỗ ấy bạc đi, nó khuỵu xuống một nhịp.',
       'Ngươi vẩy đoản trượng, khí xám chui vào mũi {q}, nó lắc đầu quầy quậy, dãi chảy thành dòng.'],
  xac:['Ngươi chĩa đoản trượng vào {q}, hơi lạnh trong người nó bị kéo ra một sợi, nó lảo đảo.',
       'Khí xám của ngươi luồn qua kẽ sườn {q}, thứ gì bên trong nó kêu rít lên rồi im.'],
  quy:['Khí xám từ đoản trượng bám lên da {q}, chỗ ấy mốc trắng ra, nó cào tới bật máu.',
       'Ngươi lẩm nhẩm, luồng khí xám siết quanh cổ {q}, hơi thở nó khò khè hẳn đi.'],
  nguoi:['Luồng khí xám quấn lấy cổ tay {q}, mấy ngón tay gã tái nhợt, suýt đánh rơi đao.',
         'Ngươi chĩa đoản trượng vào ngực {q}, gã rùng mình, hàm răng va vào nhau lập cập.'],
  chung:['Ngươi thổi một hơi qua đầu đoản trượng, khí xám phủ lên mặt {q}, nó quờ quạng lùi lại.',
         'Khí xám bò theo mặt bùn tới chân {q} rồi leo lên, chỗ nó đi qua da nổi gai, tái dần.',
         'Ngươi gõ đoản trượng vào lòng bàn tay, một vòng khí xám thắt quanh ngực {q}, nó thở dốc.',
         'Ngươi chĩa đoản trượng vào chỗ {q} đang chảy máu, khí xám chui vào đó, vết thương thâm lại.'],
  chi:['Ngươi lẩm nhẩm một tiếng, khí xám xuyên thẳng qua ngực {q}, để lại một mảng da tái nhợt.',
       'Khí xám tụ thành một mũi nhọn trên đầu đoản trượng, ngươi phóng nó vào giữa trán {q}, mắt nó trợn ngược.']},
 // Thánh Kỵ Sĩ — kiếm và khiên
 {hut:['Ngươi chém ngang, {q} thụt đầu xuống, lưỡi kiếm chỉ tiện đứt mấy ngọn lau.',
       'Ngươi đâm tới, {q} nhảy lùi, mũi kiếm dừng cách nó một gang tay.'],
  thu:['Ngươi đưa khiên cho {q} ngoạm, rồi đâm kiếm từ dưới lên vào ức nó.',
       'Lưỡi kiếm của ngươi rạch một đường dài bên sườn {q}, nó rít lên, quay vòng tại chỗ.'],
  xac:['Ngươi lấy khiên xô {q} bật ngửa rồi chém xuống, lưỡi kiếm lút vào lớp thịt nhão.',
       'Kiếm của ngươi tiện ngang cổ tay {q}, chỗ đứt bốc khói trắng dưới ánh sáng trên sống kiếm.'],
  quy:['Ngươi gạt cặp sừng của {q} bằng mép khiên, chém trả vào gáy nó, lưỡi kiếm dội lại vì xương dày.',
       'Mũi kiếm của ngươi tìm được chỗ da mỏng dưới nách {q}, đâm vào ngập một nửa.'],
  nguoi:['Mã tấu của {q} chém vào khiên ngươi tóe lửa, ngươi chém trả, vai áo gã rách tới khuỷu.',
         'Ngươi dùng mép khiên đập vào cằm {q}, gã ngửa mặt, lưỡi kiếm của ngươi đã kề tới sườn.'],
  chung:['Ngươi đỡ một đòn bằng khiên rồi đâm qua mép khiên, mũi kiếm tìm được {q}.',
         'Ngươi chém chéo từ vai xuống, {q} lùi không kịp, lưỡi kiếm kéo một đường dài trên người nó.',
         'Ngươi xô khiên vào {q} cho nó mất thăng bằng rồi mới chém, nhát kiếm rơi đúng chỗ hở.',
         'Sống kiếm của ngươi lóe sáng lúc chạm vào {q}, chỗ bị chém bốc lên một sợi khói.'],
  chi:['Ngươi đạp tới một bước, mũi kiếm đâm vào {q} ngập gần tới chuôi, ánh sáng trắng tràn dọc sống kiếm.',
       'Ngươi nâng kiếm quá đầu, ánh sáng trên lưỡi kiếm chói lên, nhát chém bổ {q} quỵ xuống một gối.']},
 // Xạ Thủ — cung
 {hut:['Ngươi buông dây cung, mũi tên sượt qua tai {q}, cắm phập vào bùn phía sau.',
       'Gió tạt ngang lúc ngươi buông dây, mũi tên chệch khỏi {q}, mất hút trong lau.'],
  thu:['Mũi tên của ngươi cắm vào bả vai {q}, đuôi tên còn rung, nó quay đầu cắn gãy thân tên.',
       'Ngươi bắn thấp, mũi tên xuyên qua chân sau {q}, nó chạy lệch hẳn sang một bên.'],
  xac:['Mũi tên của ngươi cắm vào ngực {q} nghe phụp, nó không buồn nhìn xuống, vẫn bước tới.',
       'Ngươi bắn vào đầu gối {q}, khớp xương vỡ, nó đổ nghiêng rồi chống tay bò dậy.'],
  quy:['Mũi tên của ngươi bật khỏi sừng {q}, ngươi rút mũi nữa, lần này cắm vào hõm vai nó.',
       'Ngươi nhằm vào bụng {q} mà buông dây, mũi tên lút tới nửa thân, nó gầm lên, bẻ gãy phần thừa.'],
  nguoi:['Mũi tên của ngươi ghim vào bắp tay cầm đao của {q}, gã chửi một tiếng, đổi đao sang tay kia.',
         'Ngươi bắn vào đùi {q}, gã khuỵu xuống, nghiến răng nhổ mũi tên ra, ném trả về phía ngươi.'],
  chung:['Ngươi lùi hai bước cho đủ tầm, buông dây, mũi tên cắm vào hông {q}.',
         'Ngươi bắn liền hai mũi, {q} tránh được mũi đầu, mũi sau ghim vào vai nó.',
         'Dây cung bật vào bao tay ngươi đánh tách, mũi tên đi thẳng, lút vào sườn {q} tới nửa thân.',
         'Ngươi quỳ một gối, bắn từ dưới lên, mũi tên găm vào dưới cằm {q}.'],
  chi:['Ngươi nín thở, buông dây, mũi tên xuyên qua cổ họng {q}, ló đầu ra sau gáy.',
       'Ngươi kéo dây tới mang tai, mũi tên đi thẳng vào hốc mắt {q}, nó giật ngược đầu ra sau.']}
]

// ───────── Kỹ năng: mỗi chiêu 2 câu riêng. Có cho mọi chiêu học được ở cấp 1, 2 và 4 (45 chiêu) ─────────
const thuChieu={
 // Cuồng Chiến • Song Đao
 0:['Ngươi giơ rìu quá đầu, bổ Khai Sơn xuống, {q} lãnh trọn, hai chân lún xuống bùn.',
    'Ngươi dồn sức vào nhát Khai Sơn, sống rìu nện trúng đỉnh đầu {q}, nó loạng choạng, mắt dại đi.'],
 1:['Ngươi hạ thấp người, quét Đoạn Thủy sát mặt bùn, lưỡi rìu chém ngang ống chân {q}.',
    'Rìu của ngươi đi một đường Đoạn Thủy ngang thắt lưng {q}, nước bùn bị lưỡi rìu rẽ thành hai vạt.'],
 2:['Ngươi xoay tròn, Liên Hoàn Trảm nối nhát này sang nhát khác, thứ gì đứng trong tầm rìu đều dính đòn.',
    'Ba nhát Liên Hoàn Trảm liền nhau, ngươi không kịp thở, lau quanh chỗ đứng đổ rạp thành một vòng.'],
 // Cuồng Chiến • Chiến Hống
 9:['Ngươi hít căng ngực rồi gầm Hổ Hống vào mặt {q}, nó chùn lại nửa bước, vai co lên.',
    'Tiếng Hổ Hống bật ra từ bụng ngươi, bông lau rung bần bật, {q} lùi một bước, chân run.'],
 10:['Ngươi rống Long Ngâm, tiếng kéo dài, trầm, mặt bùn gợn sóng tới tận chân {q}.',
     'Long Ngâm dội vào ngực {q}, nó há miệng mà không ra tiếng, đòn đang giơ lên chững lại.'],
 11:['Ngươi giậm chân, quát Chấn Âm, chim trong rừng lau bay vụt lên, thứ gì đứng trước mặt ngươi đều ôm đầu.',
     'Chấn Âm bung ra bốn phía, chính tai ngươi cũng ù đi, {q} chao đảo, mũi rỉ máu.'],
 // Cuồng Chiến • Thiết Thể
 18:['Ngươi gồng người gọi Đồng Bì, da hai cánh tay sậm lại màu đồng, rồi mới vung rìu vào {q}.',
     'Đồng Bì phủ lên vai ngươi một lớp da dày, ngươi cứ thế lấy vai húc {q} trước, rìu bổ theo sau.'],
 19:['Ngươi siết nắm tay, Thiết Cân rút gân cổ tay căng tới kêu thành tiếng, nhát rìu bổ vào {q} nặng hơn hẳn mọi khi.',
     'Thiết Cân chạy xuống hai bắp chân, bàn chân ngươi bám chặt vào bùn, ngươi đứng nguyên chỗ mà chém {q}.'],
 20:['Ngươi nghiến răng vận Cương Cốt, xương sống kêu rắc một tràng, rồi ngươi quét rìu một vòng quanh mình.',
     'Cương Cốt làm người ngươi nặng trĩu, ngươi lao thẳng vào {q}, mặc cho đòn rơi lên lưng.'],
 // Pháp Sư • Hàn Băng
 27:['Ngươi búng ngón tay, một mũi Băng Châm dài bằng chiếc đũa ghim vào vai {q}, sương trắng lan quanh vết đâm.',
     'Băng Châm rời đầu trượng nghe vút, cắm vào chân {q}, chỗ ấy đông cứng lại, nó kéo lê cái chân mà đi.'],
 28:['Ngươi thả một viên Hàn Châu, nó lăn trong không khí tới ngực {q} rồi vỡ, hơi lạnh trùm kín nửa người nó.',
     'Viên Hàn Châu nổ ngay trước mặt {q}, lông mày nó đóng một lớp tuyết, hơi thở ra thành khói trắng.'],
 29:['Ngươi quét trượng một vòng, Sương Nhận tỏa ra thành những lưỡi mỏng, cắt ngang mọi thứ đứng trước mặt, lau rụng xuống còn dính băng.',
     'Sương Nhận bay là là mặt bùn, bùn đóng váng trắng tới đâu thì chân {q} dính lại tới đó.'],
 // Pháp Sư • Liệt Hỏa
 36:['Ngươi trỏ trượng, một mũi Hỏa Tiễn lao đi, ghim vào sườn {q}, lửa bén ngay ra chung quanh.',
     'Hỏa Tiễn rít qua khoảng trống giữa hai bên, {q} quay người, mũi lửa vẫn cắm được vào lưng nó.'],
 37:['Quả Hỏa Cầu to bằng cái đấu rời tay ngươi, đập vào ngực {q} rồi vỡ, tàn lửa rơi xèo xèo xuống bùn.',
     'Ngươi nâng Hỏa Cầu trên lòng bàn tay một nhịp cho nó đỏ hẳn rồi mới ném, {q} bị hất lùi, người bốc khói.'],
 38:['Ngươi vạch trượng ngang trước mặt, Viêm Nhận kéo thành một vệt lửa dài, đám lau khô bùng lên quanh {q}.',
     'Một lưỡi Viêm Nhận hình trăng khuyết bay ngang tầm ngực, đi tới đâu để lại mùi thịt cháy tới đó.'],
 // Pháp Sư • Lôi Đình
 45:['Điện Hồ nhảy từ đầu trượng sang người {q} nghe tách, nó giật nảy, răng cắn vào nhau.',
     'Ngươi chạm trượng xuống bùn ướt, Điện Hồ chạy theo mặt nước tới chân {q}, nó co giật rồi đứng đờ ra.'],
 46:['Ngươi tung viên Lôi Châu lên, nó treo lơ lửng một nhịp rồi lao vào đầu {q}, nổ một tiếng khô, sáng lòa.',
     'Lôi Châu lăn tới sát chân {q} mới nổ, tia sét leo ngược lên người nó, mắt nó trợn trắng.'],
 47:['Tia sét của Liên Hoàn Điện rời trượng ngươi, đánh vào {q} rồi nhảy tiếp sang mọi thứ còn đứng gần đó.',
     'Ngươi giơ trượng, Liên Hoàn Điện giăng thành một tấm lưới sáng trước mặt, bông lau quanh đó cháy thành tro trong chớp mắt.'],
 // Tử Linh Sư • Chiêu Hồn
 54:['Ngươi gõ đoản trượng xuống bùn, một Âm Binh chống tay trồi lên, cầm thanh đao gỉ, lừ lừ bước về phía {q}.',
     'Ngươi gọi một tiếng trong cổ họng, Âm Binh đứng dậy từ vũng nước cạnh chân, nước nhỏ tong tỏng khỏi bộ giáp mục, nó chém {q} thay ngươi.'],
 55:['Ngươi huýt một tiếng không thành âm, con Minh Khuyển xám khói vọt ra từ sau lưng ngươi, ngoạm lấy chân {q} mà giằng.',
     'Minh Khuyển hiện ra giữa đám lau, mắt hai đốm xanh, nó vòng ra sau {q} rồi mới cắn.'],
 56:['Ngươi mở bàn tay, bầy Hắc Nha túa ra từ ống tay áo, sà xuống mổ vào mọi thứ còn cử động trước mặt ngươi.',
     'Tiếng vỗ cánh rào rào, Hắc Nha phủ đen một khoảng trời, lúc chúng tản đi thì trên da {q} đầy vết mổ.'],
 // Tử Linh Sư • Trớ Chú
 63:['Ngươi vẽ Suy Nhược Ấn vào không khí, cái dấu xám in lên trán {q}, vai nó sụp xuống thấy rõ.',
     'Suy Nhược Ấn bám vào ngực {q}, nó giơ tay định đánh mà cánh tay cứ trĩu xuống.'],
 64:['Một vòng Tử Luân xám xoay quanh cổ {q}, mỗi vòng quay nó lại thở hắt ra một hơi.',
     'Ngươi xoay cổ tay, Tử Luân lăn qua người {q}, chỗ nó đi qua da khô lại, nứt chân chim.'],
 65:['Ngươi rạch móng tay vào lòng bàn tay mình, Huyết Ngân hiện đỏ trên da mọi thứ đứng trước mặt, vết nào cũng rỉ máu.',
     'Huyết Ngân loang từ {q} sang chung quanh, những vệt đỏ ấy đập theo nhịp tim ngươi.'],
 // Tử Linh Sư • Bạch Cốt
 72:['Một mũi Cốt Thích nhọn hoắt mọc lên từ bùn, đâm xuyên bàn chân {q}, đầu mũi xương ngả màu xanh.',
     'Ngươi hất đoản trượng, Cốt Thích bắn ra, ghim vào hông {q}, quanh vết đâm thâm lại rất nhanh.'],
 73:['Ngươi nhặt một khúc xương dưới bùn, nó dài ra thành Cốt Mâu trong tay ngươi, ngươi phóng, mũi mâu xuyên qua vai {q}.',
     'Cốt Mâu bay đi kèm tiếng rít, cắm vào ngực {q} rồi vỡ thành mảnh vụn bên trong.'],
 74:['Ngươi giương cây Cốt Cung ghép bằng xương sườn, buông dây, một loạt mảnh xương vãi ra, ghim vào mọi thứ trước mặt.',
     'Dây Cốt Cung bật một tiếng khô, mưa xương vụn rơi xuống đầu {q} và cả khoảng lau quanh nó.'],
 // Thánh Kỵ Sĩ • Thánh Quang
 81:['Ngươi chĩa mũi kiếm, một tia Thánh Quang Tiễn bắn vào {q}, cùng lúc ấy vết rách trên tay ngươi se miệng lại.',
     'Thánh Quang Tiễn xuyên qua vai {q}, ánh sáng dội ngược về phủ lên người ngươi, chỗ đau dịu hẳn.'],
 82:['Ngươi giơ kiếm, Thần Quang đổ xuống thành một cột, {q} che mắt lùi lại, còn ngươi thấy hơi thở mình sâu thêm.',
     'Thần Quang lóe lên giữa ngươi và {q}, da nó bỏng rộp, vết bầm trên sườn ngươi tan đi.'],
 83:['Ngươi nện khiên xuống đất, Thánh Thuẫn tỏa một vòng sáng ra bốn phía, thứ gì đứng trong vòng ấy đều bị hất ngược lại, vết thương của ngươi khép dần.',
     'Thánh Thuẫn sáng lên trên mặt khiên, ngươi đẩy nó về phía trước, ánh sáng tràn qua {q} và cả khoảng lau sau lưng nó.'],
 // Thánh Kỵ Sĩ • Hào Quang
 90:['Ngươi áp tay lên ngực, Hộ Mệnh Quang quây thành một vòng sáng quanh chân, rồi ngươi bước tới chém {q} trong vòng sáng ấy.',
     'Hộ Mệnh Quang bừng lên, tia sáng nhỏ nhảy lách tách từ giáp ngươi sang {q} khi lưỡi kiếm chạm vào nó.'],
 91:['Ngươi đọc Thánh Nguyện, giọng không lớn, mà lưỡi kiếm nặng thêm trong tay, nhát chém vào {q} kèm một tiếng nổ nhỏ.',
     'Thánh Nguyện vừa dứt, vầng sáng quanh ngươi đậm lại, ngươi chém {q} một nhát, tia sáng chạy dọc vết chém.'],
 92:['Sau lưng ngươi mở ra đôi Thiên Dực bằng ánh sáng, ngươi quạt một cái, luồng sáng quét qua mọi thứ đứng trước mặt.',
     'Thiên Dực xòe rộng, che kín người ngươi, những chiếc lông sáng rụng xuống, chạm vào {q} thì nổ lép bép.'],
 // Thánh Kỵ Sĩ • Phán Quyết
 99:['Ngươi giáng Thẩm Phán Chùy, một khối sáng hình búa rơi xuống đầu {q}, nó quỵ gối, mắt dại đi.',
     'Thẩm Phán Chùy nện vào vai {q} kèm tiếng sấm cụt, nó đứng sững, tay buông thõng.'],
 100:['Ngươi vạch một đường Phán Quyết Kiếm từ trên xuống, vệt sáng còn treo trong không khí khi {q} đã lảo đảo lùi ra.',
      'Phán Quyết Kiếm đi thẳng, không hoa mỹ, mũi kiếm chạm ngực {q} thì sét nổ từ trong ra.'],
 101:['Ngươi nâng khiên quá đầu rồi nện xuống, Trấn Ma Chùy làm mặt bùn lõm thành một cái hố, thứ gì đứng gần đều ngã dúi.',
      'Trấn Ma Chùy giáng xuống giữa khoảng trống, sóng sét lan tròn ra, {q} bị hất khỏi mặt đất.'],
 // Xạ Thủ • Cung Thuật
 108:['Ngươi buông Truy Phong Tiễn, mũi tên bẻ một đường cong theo gió, cắm vào sườn {q}, máu chảy thành dòng theo thân tên.',
      'Truy Phong Tiễn rời dây gần như không tiếng động, {q} chỉ biết khi mũi tên đã nằm trong đùi nó.'],
 109:['Mũi Quang Tiễn sáng lên giữa đường bay, xuyên qua {q}, lỗ thủng trước sau đều rỉ máu.',
      'Ngươi bắn Quang Tiễn vào chỗ {q} vừa giơ tay lên, mũi tên ghim cánh tay ấy vào sườn nó.'],
 110:['Ngươi kẹp ba mũi tên giữa các ngón tay, Liên Xạ đi liền ba phát, mũi nào cũng tìm được một chỗ để cắm.',
      'Dây cung của ngươi bật liên hồi, Liên Xạ rải tên ngang khoảng lau trước mặt, {q} dính ít nhất hai mũi.'],
 // Xạ Thủ • Thương Thuật
 117:['Ngươi rút cây giáo ngắn sau lưng, Đột Thứ một phát vào bụng {q}, mũi giáo tẩm thuốc để lại vệt xanh quanh vết đâm.',
      'Ngươi áp sát bất ngờ, Đột Thứ từ dưới lên, mũi giáo lút vào hông {q}, nó lùi ra, chỗ ấy bắt đầu sưng.'],
 118:['Ngươi lấy đà hai bước, phóng Phi Mâu, cây mâu cắm vào vai {q}, cán còn rung bần bật.',
      'Phi Mâu bay thấp, xuyên qua đùi {q}, thuốc độc trên mũi mâu làm thịt quanh đó tím lại.'],
 119:['Ngươi phóng Xuyên Giáp, cây giáo đi thẳng một đường, xuyên qua {q} rồi còn đà đâm tiếp vào bất cứ thứ gì đứng sau nó.',
      'Mũi giáo Xuyên Giáp tìm đúng khe hở, lọt qua, ló ra sau lưng {q}, nhỏ xuống thứ nước xanh sẫm.'],
 // Xạ Thủ • Ngự Thú
 126:['Ngươi huýt sáo, con chó săn lông vện của ngươi vọt ra khỏi bụi lau, ngoạm lấy bắp chân {q} không chịu nhả.',
      'Thú Phục gọi con chó săn về bên chân ngươi, nó gầm gừ, rồi lao vào {q} trước cả khi ngươi kịp buông tên.'],
 127:['Ngươi tung Thiên La, tấm lưới bung ra giữa không trung, chụp lấy {q}, con thú của ngươi nhân đó xông vào cắn.',
      'Thiên La quấn chặt chân {q}, nó càng giãy càng rối, ngươi thong thả bắn một mũi vào chỗ hở.'],
 128:['Ngươi hú một tiếng dài, ba con sói của Lang Nha đáp lời từ ba phía, lao vào xé mọi thứ đứng trước mặt ngươi.',
      'Bầy Lang Nha vây thành vòng, {q} quay bên nào cũng gặp răng, ngươi đứng ngoài bắn vào giữa.']
}
// Chiêu bị né (dùng chung, {k} = tên chiêu).
const thuChieuHut=['Ngươi tung {k}, {q} tránh kịp, đòn chỉ quệt qua.','{k} của ngươi đi chệch nửa gang tay, {q} đã kịp nghiêng người.']
// Chiêu chưa có câu riêng (học từ cấp 6 trở lên, ngoài tầm bản thử): theo kiểu chiêu.
const thuChieuChung={
 'đơn':['Ngươi dồn lực tung {k}, {q} hứng trọn, lảo đảo lùi ra.','{k} rời tay ngươi, lực chạy rần rật dọc cánh tay, {q} bị đẩy bật về sau.'],
 'diện rộng':['Ngươi tung {k}, lực tỏa ra thành một khoảng rộng, lau trước mặt đổ rạp.','{k} quét ngang, thứ gì đứng trước mặt ngươi đều dính đòn.'],
 'buff':['Ngươi vận {k}. Hơi nóng chạy dọc sống lưng.','Đến nhịp thở thứ hai, ngươi đã dựng xong thế {k}.'],
 'hồi':['Ngươi vận {k}, chỗ đau trên người dịu đi.','{k} lan ấm khắp ngực ngươi, vết thương se lại.']
}

// ───────── Ấn, bom, thuốc, thủ thế ─────────
const thuAn=[
 ['Ngươi kết ấn, một lưỡi lửa liếm dọc người {q}, mùi khét bốc lên.','Ấn lửa bung ra từ lòng bàn tay ngươi, {q} lùi lại, vừa lùi vừa dập lửa trên mình.'],
 ['Ngươi kết ấn, hơi lạnh bám trắng lên da {q}, khớp chân nó kêu răng rắc.','Ấn băng vừa thành, bùn dưới chân {q} đóng váng, nó nhấc chân lên phải giật mạnh.'],
 ['Ngươi kết ấn, tia sét giật từ đầu ngón tay sang ngực {q}, bông lau quanh đó dựng đứng cả lên.','Ấn sét nổ một tiếng khô giữa ngươi và {q}, nó giật ngược người ra sau.'],
 ['Ngươi kết ấn, làn khói xanh chui vào mũi miệng {q}, nó sặc, khạc ra bọt.','Ấn độc tan thành một làn sương xanh quanh đầu {q}, mắt nó đỏ ngầu, chảy nước.']
]
const thuAnTan=['Ngươi kết ấn, nhưng nó tan ngay trên da {q}, không để lại dấu gì.','Ấn của ngươi chạm vào {q} rồi tắt, chỉ còn một sợi khói mỏng.']
const thuBom=['Ngươi châm ngòi, ném quả bom đồng vào giữa chúng, tiếng nổ làm bùn bắn lên tận ngọn lau.','Quả bom đồng lăn tới chân {q} rồi nổ, mảnh đồng găm đầy vào bụi lau chung quanh.']
const thuThuoc=[
 ['Ngươi cắn vỡ Hồi Huyết Đan. Vị tanh ngọt trôi xuống cổ.','Hồi Huyết Đan vừa tan, vết thương đã thôi rỉ máu.'],
 ['Nuốt một viên Hồi Khí Đan, ngươi vận khí thông hai tay.','Hồi Khí Đan tan dưới lưỡi. Linh lực lại luân chuyển trong kinh mạch.'],
 ['Ngươi nuốt Toàn Hồi Đan, hơi nóng lan từ bụng ra tay chân.','Toàn Hồi Đan đắng mà hậu ngọt. Ngươi siết tay, sức lực đã trở lại.'],
 ['Ngươi nghiến nát Giải Độc Đan, đắng tới tê lưỡi.','Giải Độc Đan vừa xuống bụng, mồ hôi lạnh đã túa ra như tắm.']
]
// Thủ thế: [đỡ đúng lúc nó ra đòn, thủ khi nó chưa làm gì]
const thuThu={
 dung:['Ngươi thu người sau vũ khí đúng lúc {q} ra đòn, cú đánh trượt dọc theo tay ngươi.','Ngươi hạ thấp trọng tâm, đón đòn của {q} bằng cả hai tay, chân lùi nửa bước mà không ngã.','{Q} lao tới, ngươi đã chờ sẵn, đòn của nó đập vào thế thủ rồi dội ra.'],
 thuong:['Ngươi thu người sau vũ khí, hít một hơi dài, nghe lực dồn trở lại.','Ngươi lùi một bước, giữ thế, mắt không rời {q}, hơi thở đều dần.','Ngươi không đánh, chỉ giữ vũ khí trước ngực, để cho tay bớt run.']
}
const thuCung=['Người ngươi cứng đờ, tay không nhấc nổi vũ khí.','Ngươi muốn cử động mà chân tay không nghe, chỉ đứng trơ ra đó.']
const thuDoi=['Đòn của ngươi dội lại, {q} không suy suyển.','Ngươi đánh trúng mà tay tê dại, {q} vẫn đứng nguyên.']

// ───────── Đòn của từng loài ở Lô Hoa Lâm ─────────
const thuDich={
 e0:{trung:['Cái xác vung cánh tay trương phềnh quật ngang, ngươi lãnh trọn vào sườn.','Cái xác đổ cả thân người lên ngươi, móng tay mủn cào một đường dọc cổ.'],
     hut:['Cái xác vồ tới, chậm, ngươi lách khỏi, mùi nước tù phả qua mặt.','Cái xác quờ tay, hụt, mất đà chúi về phía trước, suýt ngã vào ngươi.'],
     lon:'Hai cánh tay nó giáng xuống, ngươi nghe xương vai mình kêu một tiếng.'},
 e1:{trung:['Con quỷ sừng cúi đầu húc tới, mũi sừng rạch qua bắp tay ngươi.','Con quỷ sừng quật ngang đầu, sống sừng đập vào mạng sườn ngươi, hơi thở ngươi hụt đi một nhịp.'],
     hut:['Con quỷ sừng húc hụt, sừng cắm vào bùn, nó gầm gừ giật ra.','Con quỷ sừng lao tới, ngươi xoay người, nó sượt qua, hơi nóng từ mũi nó phả vào tay ngươi.'],
     lon:'Cặp sừng thúc thẳng vào bụng, ngươi gập người, miệng ứa nước chua.'},
 e2:{trung:['Con lang lùi nửa bước rồi chồm lên, răng ngoạm vào cẳng tay ngươi.','Con lang vòng ra sau, cắn vào bắp chân ngươi rồi nhảy lùi trước khi ngươi kịp quay lại.'],
     hut:['Con lang táp hụt, hai hàm răng dập vào nhau đánh cốp ngay sát cổ ngươi.','Con lang chồm lên, ngươi hất tay, nó rơi xuống bùn, lắc mình đứng dậy.'],
     lon:'Con lang bung cả thân mình tới, quật ngươi ngã ngửa, móng cào toạc ngực áo.'},
 e3:{trung:['Cái ngòi của con hạt chọc xuống, chỗ bị chích trên đùi ngươi nóng ran.','Càng của con hạt kẹp vào ống chân ngươi, siết lại, ngươi phải đạp mấy cái mới gỡ ra được.'],
     hut:['Ngòi độc cắm xuống bùn sát mũi giày ngươi, bùn sủi bọt.','Con hạt quất đuôi, ngươi nhảy lùi, cái ngòi vẽ một vòng trước ngực ngươi.'],
     lon:'Cái ngòi cắm ngập vào vai ngươi, cả cánh tay tê dại, mắt hoa lên.'},
 e4:{trung:['Gã lưu đồ chém xả một nhát, ngươi đỡ không kịp, vai áo rách toạc.','Gã lưu đồ tung chân đạp vào bụng ngươi rồi mới chém, lưỡi đao lướt qua cánh tay, rát bỏng.'],
     hut:['Gã lưu đồ chém bừa, lưỡi mã tấu rít qua trên đầu ngươi.','Gã lưu đồ đâm tới, ngươi gạt được, hai bên dội ra, gã nhổ nước bọt xuống bùn.'],
     lon:'Lớp màng quanh gã nổ tung, sức ép hất ngươi văng vào bụi lau, tai ù đặc.'}
}
const thuDichChung={trung:['{Q} đánh trúng, ngươi lùi một bước, chỗ bị đánh nhói lên.','Đòn của {q} quệt qua sườn ngươi, áo rách một đường.'],hut:['{Q} ra đòn, ngươi tránh được.','{Q} lao tới, ngươi nghiêng người, nó sượt qua.'],lon:'Đòn của {q} giáng xuống, ngươi thấy trời đất chao đi.'}

// ───────── Báo đòn lớn TRƯỚC một lượt: chỉ tả việc con quái đang làm. Luật chơi nằm ở ô chi tiết khi bấm vào nó. ─────────
const thuDocThe={
 parry:{line:'Đợi nó dồn hết lực rồi gạt sang bên.',wave:'Không có điểm tựa để gạt cả đợt sóng.',magic:'Không thấy binh khí. Phản trảm khó trúng.'},
 barrier:{line:'Nó áp sát quá nhanh, khó kịp kết ấn.',wave:'Giữ màn chắn thấp, đừng để hở chân.',magic:'Linh lực đã tụ. Có thể lấy phép chặn phép.'},
 revenant:{line:'Gọi hồn lúc này e không kịp.',wave:'Oan hồn có thể đón cả đợt công kích.',magic:'Mượn một vong hồn thế mạng.'},
 sanctuary:{line:'Giữ vững chân trước khi đón đòn.',wave:'Ghì chân xuống đất, đưa thánh ấn ra trước.',magic:'Thuật này xuyên giáp, khó lấy sức chống lại.'},
 pin:{line:'Nó vừa lấy đà là để lộ chỗ hiểm.',wave:'Đòn quét quá rộng, khó nhắm trúng huyệt.',magic:'Phải cắt mạch trước khi nó niệm xong.'}
}
const thuTrongKich={
 b0:'Đồng Ngưu hạ sừng. Hai chân sau cày rãnh trên bùn.',
 b1:'Ngư Lão giật cán cần. Chiếc chì bằng nắm tay vút thẳng đến trán ngươi.',
 b2:'Một chiếc vây xẻ nước lao tới. Ngươi đã thấy hàng răng dưới sóng.',
 b3:'Trùng Hậu lật ngửa thân, để lộ chiếc ngòi cong dưới bụng.',
 b4:'“Đứng im thế mà tim ngươi đập to quá!” Kiếm đã tuốt nửa tấc.',
 b5:'Nữ Đế bóp nát chén vàng. Cát đùn thành mũi thương ngay trước ngực ngươi.',
 b6:'Gã giật sợi chỉ cột cổ tay. Một cây đinh sắt vút ra từ tay áo.',
 b7:'Hai đầu ngoài nhe nanh, cái đầu giữa rụt cổ lấy đà.',
 b8:'Lô Giám nhấc búa khỏi đe. Búa xoay nửa vòng, chĩa cạnh sắc vào thái dương ngươi.',
 b9:'Long trảo bấu nát mặt đê. Cái đầu khổng lồ rụt về sau.',
 b10:'Điểm Thi Sứ nhấc cây bút đồng lên ngang mắt ngươi.',
 b11:'Ôn Trầm rút mũi kim dài khỏi cổ tay, ngắm thẳng vào huyệt tâm du.',
 b27:'“Quỳ xuống!” Sứ Giả lật tay. Bóng bàn tay ấy vừa khít thân ngươi.'
}
const thuBaoDon={
 e0:'Cái xác ngửa hẳn người ra sau, hai tay giơ quá đầu, khớp vai kêu răng rắc.',
 e1:'Con quỷ sừng chùng gối, cúi đầu, chĩa cặp sừng về phía ngươi mà đứng im, chờ.',
 e2:'Con lang rạp mình xuống, lông gáy dựng lên từng lớp, tiếng gừ trong họng to dần.',
 e3:'Con hạt xòe hai càng, cái ngòi ửng đỏ, phập phồng, chĩa vào chỗ da hở trên cổ ngươi.',
 e4:'Gã lưu đồ lùi lại, gân tím trên cổ sáng lên, một lớp màng mỏng đang kết quanh người gã.'
}
// Chiêu khác (tinh anh, quái ngoài năm loài trên): theo từng kiểu chiêu.
const thuBaoChung={
 heavy:'{Q} thu người lại, dồn hết sức nặng ra chân sau, mắt không rời ngươi.',
 reflect:'{Q} đứng im, hơi nghiêng người, để hở một khoảng trông rất dễ đánh.',
 stack:'{Q} thở mỗi lúc một gấp, bắp thịt dưới da phồng lên từng đợt.',
 heal:'{Q} há miệng hít một hơi dài, không khí quanh ngươi lạnh đi.',
 shield:'Quanh {q} bắt đầu kết một lớp màng mỏng, ánh lên màu lạ.',
 drain:'{Q} chìa tay về phía ngươi, đầu ngón tay ngươi tê dần.',
 blast:'Lớp màng quanh {q} căng phồng, rung lên từng chặp.',
 khac:'{Q} đổi thế đứng, mắt nó dán vào ngươi, khác hẳn mọi lần.'
}

// ───────── Mở trận, hạ quái, gục ngã ─────────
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
// Câu thứ nhất của màn gục ngã, theo loại quái hạ ngươi.
const thuGuc={
 thu:'{Q} quật ngươi ngã ngửa, bùn tràn vào miệng, tiếng lau xào xạc xa dần rồi tắt.',
 xac:'Bàn tay lạnh ngắt của {q} ấn mặt ngươi xuống bùn, ngươi quẫy được hai cái thì tay chân rời ra.',
 quy:'Cặp sừng của {q} hất ngươi lên khỏi mặt đất, ngươi rơi xuống, nghe lưng mình đập vào bùn, rồi không nghe gì nữa.',
 nguoi:'Lưỡi đao của {q} đi qua trước mắt ngươi lần cuối, đầu gối ngươi khuỵu xuống, trời nghiêng đi.',
 khac:'Ngươi gục xuống, mặt áp vào bùn lạnh, tiếng động chung quanh xa dần rồi tắt.'
}

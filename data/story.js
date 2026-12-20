const bible={
 origin:'Ba hôm trước, chính tay ngươi vớt xác anh trai mình dưới chân cầu. Sáng nay, anh ấy lĩnh hai suất cơm ở bến Vô Ảnh Tân.',
 enemy:'Dị Quân dựng chín tháp trên chín khe nứt khắp ba miền. Mỗi mạng người mất đi lại góp sinh lực và ngoại lực cho Huyết Tế. Đủ sức, chúng sẽ mở cổng trên Khai Môn Đài.',
 acts:[
  ['Vô Ảnh Tân','Người phát cơm thề đã nghe giọng anh Túc sau tấm phên. Đứa bé xách cơm đi về phía rừng lau. Ôn Lam nhận ra con đường cha mình đã đi.','Trên xe tù ở Triều Khẩu, ngươi tìm được lệnh chở một bé gái đeo ống đồng tới Thái Dương Thị. Tên nó là A Lý.'],
  ['Thái Dương Thị','Người trong chợ lấy giẻ nút hết vò nước. Đêm xuống, có tiếng người thân đã chết gọi họ từ đáy vò.','Dưới ngai Hoàng Sa Nữ Đế, một ống đồng còn gọi người về ăn cơm. Trên vành ống có dấu xưởng Vân Lô.'],
  ['Vân Lô','Cả phố rèn nguội ngắt. Trong xưởng kín, bễ vẫn phập phồng. Cứ mỗi lần bễ thở, ngoài hiên lại có người giật mình quay đầu.','Tờ bản vẽ Ôn Lam đưa cha đã mở đường cho Dị Quân vào xưởng. Chuyến xe cuối đưa A Lý xuống Mạt Thế Đê.'],
  ['Mạt Thế Đê','Tạ Hải buộc dây ngang lối xuống bãi. Bên kia dây, trong màn sương, tiếng trẻ gọi mẹ vọng lên từ dưới mặt đê.','Chín lõi tháp đã vỡ. Lượng Huyết Tế tích lại vẫn đủ cho một bàn tay khổng lồ thò qua khe nứt trên Khai Môn Đài.']
 ],
 ending:'Khỏi. Cứ chờ đấy, tao sẽ đến tìm mày.'
}

// Theo đúng thứ tự bốn xuất thân đầu danh sách đặc tính.
const backgrounds=[
 {
  life:'Ngươi làm Chú Sư ở lò đúc ven sông. Anh Túc coi bễ cho ngươi. Hôm chôn anh, ngươi tự tay nung chảy đôi khuôn đúc chung.',
  sign:'Mép ống có ba vết giũa. Hồi còn đứng lò, chính tay ta đã sửa cái khuôn này.',
  recall:'Ta đã đập khuôn rồi. Chúng lấy mẫu từ những ống ta đúc cho bếp trấn.',
  farewell:'Ngươi rót nốt mẻ đồng cuối cùng vào khuôn. Lần này, lò cho ra một đôi muôi xới cơm.'
 },
 {
  life:'Ngươi là Ngư Dân xóm hạ. Hai anh em sống trên một chiếc thuyền. Từ hôm anh Túc mất, ngươi vẫn dậy lúc canh ba để thay anh cầm lái.',
  sign:'Dây buộc ống thắt nút lưới đôi. Chỉ người ở xóm chài ta mới buộc ngược thế này.',
  recall:'Dân xóm chài bị bắt bện dây cho xưởng. Ta nhận ra tay nghề của họ từ bến.',
  farewell:'Ngươi tháo tấm ván ngăn khoang thuyền hai anh em. Gác thêm một mái chèo, vừa đủ chỗ đón ba nhà qua sông.'
 },
 {
  life:'Ngươi làm Thư Lại, chép sổ gạo cho bến. Tên cuối cùng ngươi tự tay gạch khỏi sổ là tên anh Túc.',
  sign:'Số trên vành ống trùng số thẻ gạo của nhà ta. Chính ta cấp thẻ ấy.',
  recall:'Chúng lấy sổ ta chép để dò họ hàng. Từ một cái tên, tìm được cả nhà.',
  farewell:'Về bến, ngươi mở sổ gạo, chấm mực. Bên cạnh tên A Lý, ngươi viết hai chữ “đã về”.'
 },
 {
  life:'Ngươi là Lữ Khách, cùng anh Túc đưa thư qua ba miền. Chuyến cuối, hai anh em hẹn trả hết nợ rồi mua căn nhà nhỏ cạnh cầu.',
  sign:'Đó là dấu trạm thư. Đường chuyển ống đi trùng đường hai anh em ta vẫn đưa thư.',
  recall:'Ta từng mang thư đặt hàng đến đây. Bọc nào cũng dặn đi đường vắng, tránh trạm canh.',
  farewell:'Lần đầu ngươi đi hết ba miền mà chẳng lấy đồng công nào. Trong túi toàn thư báo bình an của người dưới đê.'
 }
]
function backgroundOf(v){return backgrounds[v.traits.find(i=>i<4)]||backgrounds[3]}

const leads={
 pipe:{
  result:'Ngươi bẻ gập ống đồng. Tiếng gọi đứt ngang. Bà Cúc dừng ngay trước thòng lọng giấu dưới bùn. Đứa bé xách cơm đã khuất sau xe.',
  note:'Ngươi bẻ ống, cứu bà Cúc. Trên mảnh đồng còn dính sáp đen.',
  lam:'Ta đưa bà Cúc về rồi. Bà cứ nắm tay ta, hỏi nếu con bà gọi lần nữa thì phải làm sao.',
  scribe:'Bà Cúc đem nộp cả cái thòng lọng. Tiểu đệ treo nó ở cổng để ai qua cũng nhớ nhìn xuống chân.',
  sand:'Bà Cúc gửi lời dặn bịt miệng ống. Đêm qua cả xóm giếng làm theo, chẳng ai bỏ nhà đi nữa.',
  forge:'Bà Cúc gửi lên một đoạn ống bẹp. Nhờ vết gãy ấy, thợ ta biết phải cắt chỗ nào cho nó câm.',
  levee:'Người bên bến mang kìm tới rồi. Học cách ngươi bẻ ống ở Liễu Bi, chúng ta đã bịt được cả dãy ống ven đê.',
  rescue:'Bà Cúc đón A Lý ở chân cầu. Bà lấy khăn quấn quanh vết đai hằn trên cổ con bé. “Đứa nào bắt cháu thổi ống, chỉ cho bà xem.”'
 },
 cart:{
  result:'Ngươi lách qua đám lau, bám theo đứa bé. Một toán lính lùa bà Cúc lên xe. Ngươi rạch dấu lên thân liễu, dẫn đội canh tới tận bãi giấu xe.',
  note:'Ngươi theo xe, đánh dấu bãi giam. Bà Cúc bị bắt cùng đoàn.',
  lam:'Đội canh theo dấu ngươi, cắt dây trói cho sáu người. Bà Cúc bị đưa đi trên chiếc xe đầu. Ta nhớ mặt bà rồi.',
  scribe:'Sáu người tiền bối chỉ lối cho đội canh cứu về đã điểm chỉ đây. Còn dòng của bà Cúc, tiểu đệ để trống.',
  sand:'Trong sáu người được cứu ở bãi xe có một phu trạm. Chính anh ta chỉ cho ta cái giếng chúng giấu xe. Bà Cúc còn sống.',
  forge:'Bà Cúc bị đưa qua đây. Thợ ta thấy bà rạch lên thùng xe đúng cái dấu ngươi để trên thân liễu.',
  levee:'Ta lần theo những dấu rạch của bà Cúc tới tận đường cống. Có lối đưa tù nhân ra ngoài rồi.',
  rescue:'Bà Cúc ra khỏi lồng sau cùng, cõng A Lý trên lưng. Bà chìa con dao cùn ra. “Ta rạch dấu dọc đường. Ngươi thấy chứ?”'
 }
}
function leadOf(v){
 return v.quests[0]>=2&&Object.hasOwn(leads,v.lead)?leads[v.lead]:null
}

// Các đoạn biến thể chỉ dùng lời đã biết ở chặng hiện tại. Bản lưu cũ có thể chưa chọn ở bia.
function storyDetail(beat,v){
 const lead=leadOf(v)
 switch(beat){
  case 'hoi0_thuc_o3':return backgroundOf(v).life
  case 'tra_q0_o1':return lead&&'Lúc đầu ta nghe giọng anh Túc. Rồi có đứa bé gọi mẹ ngay dưới bia. Cả hai tiếng cùng từ một ống đồng.'
  case 'tra_q0_o2':return lead?.lam
  case 'tra_q0_o3':return 'Vệt sáng chạy về bãi sắt. '+backgroundOf(v).sign
  case 'hoi_a1_o6':return lead&&lead.sand+' Theo ta, trước khi gió lấp mất đường.'
  case 'hoi_a2_o5':return 'Anh Túc của ta. '+backgroundOf(v).recall
  case 'tra_q22_o1':return lead?.rescue
 }
}
function storyGoal(v){
 if(v.nt.closed)return backgroundOf(v).farewell
 if(v.quests[23]===3)return 'Đối mặt Dị Quân Sứ Giả ở cọc mốc Mạt Thế Đê hoặc Khai Môn Đài. Khép cổng trước khi chủ nhân hắn bước qua.'
 if(v.quests[22]===3)return 'Ôn Trầm giữ cửa cho Dị Quân vì tin rằng Ôn Miên sẽ trở về. Phá lõi cuối cùng trên Khai Môn Đài.'
 if(v.quests[17]===3)return 'Cứu A Lý và những người bị đưa xuống đê làm vật hiến tế. Tìm Ôn Trầm trước khi cổng mở.'
 if(v.quests[11]===3)return 'Tìm xưởng đúc giọng người chết ở Vân Lô. Xe chở A Lý cũng lên núi.'
 if(v.quests[5]===3)return 'Tìm A Lý ở Thái Dương Thị. Em bị ép đeo chiếc ống gọi người bằng giọng anh Túc.'
 return 'Tìm đứa bé lấy cơm ở bến. Ai đang mượn giọng anh Túc để dụ người sống ra khỏi trấn?'
}

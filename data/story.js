const bible={
 origin:'Chuông vỡ tiếng lúc gần sáng. Ta chạy đến đầu cầu thì thấy anh Túc chém gãy sừng con quái đi đầu. Nó húc anh qua lan can. Ta vớt anh ở bãi lau; những ngón tay đã lạnh vẫn ghì chặt chuôi đao.',
 enemy:'Dị Quân dựng chín tháp trên chín khe nứt. Ta thấy máu người chết chảy ngược về chân tháp. Đó là Huyết Tế. Đủ máu, cổng ở Khai Môn Đài sẽ mở.',
 acts:[
  ['Vô Ảnh Tân','Ngày thứ năm, ta đứng nhìn Liệp Hồn Đường lấy ba xe lúa trong kho chung. Chúng đông gấp bốn đội canh; Vân Đằng giữ tay trên chuôi kiếm mà không rút. Đêm đó ta chôn đao mẻ cạnh mộ anh. Sáng hôm sau ta đi về phía bắc.','Ta phá lõi thứ ba ở Triều Khẩu. Liệp Hồn Đường chờ đến lúc ta không đứng thẳng nổi mới ra giành lõi. Qua bến này là đường đến Thái Dương Thị.'],
  ['Thái Dương Thị','Ta đến thành giếng giữa trưa. Kim Hành Thương Hội đặt cân ngay trên thành giếng. Một nhà xếp hàng từ sáng chỉ mua nổi nửa gàu.','Hoàng Sa Nữ Đế ngã khỏi ngai. Ta vừa chạm tay vào lõi thì hai phe đã rút đao trong điện. Bên ngoài có xe của thương hội chờ lấy hàng về Vân Lô.'],
  ['Vân Lô','Ta đếm được sáu lò còn đỏ lửa. Cả sáu treo biển của thương hội. Lục Dung xem kỹ lõi ta mang đến rồi trả lại: không có người bảo chứng, nàng không nhận rèn.','Lõi thứ bảy vỡ. Ta rời Thiên Công Phường với thần binh Phá Môn, xuống đê theo đoàn xe chở thương binh.'],
  ['Mạt Thế Đê','Ta đi dọc mặt đê, bên nước lũ, bên dấu vuốt. Đồng Tế Minh dồn hết người còn cầm nổi vũ khí về đây.','Chín lõi đã vỡ. Ta tưởng cổng đã đóng hẳn thì một bàn tay khổng lồ thò qua khe nứt. Huyết Tế tích lại vẫn đủ cho nó bám vào mép đá.']
 ],
 ending:'Ta kéo Phá Môn khỏi nền đá. Lần tới, ta sẽ chặt đứt cánh tay đó.'
}

// Theo đúng thứ tự bốn xuất thân đầu danh sách đặc tính.
const backgrounds=[
 {
  life:'Ta đúc lưỡi đao ở lò ven sông, còn anh Túc coi bễ; đêm ấy, ta để cả mẻ sắt đông trong lò khi chạy ra cầu.',
  sign:'Ta nhận ra trong bùn vụn sắt đen từng dính vào đao của anh Túc; con quái đã kéo chúng từ đầu cầu tới tận đây.',
  recall:'Ta thấy một khúc gỗ ướt cạnh đe nhà Lục Dung. Anh Túc vẫn chém thử đao vào thứ gỗ ấy để xem lưỡi có mẻ không.',
  farewell:'Ta nhóm lại lò ven sông, rèn chiếc chốt đầu tiên cho nhịp cầu anh giữ.'
 },
 {
  life:'Ta làm nghề chài với anh Túc; đêm ấy ta dùng chính chiếc thuyền hai anh em vẫn thả lưới để vớt anh.',
  sign:'Ta nhận ra nước rút dưới bia để lộ một doi bùn đủ cứng cho người đi bộ, chỗ anh Túc thường bảo ta tránh khi thả lưới.',
  recall:'Ở Vân Lô ta xin một móc sắt dài như chiếc anh Túc dùng kéo thuyền; đoạn đê trước mặt chẳng có mấy chỗ đặt chân.',
  farewell:'Ta tháo ván ngăn khoang, sửa mái chèo của anh và chở dân bến về nhà từng chuyến.'
 },
 {
  life:'Ta chép sổ gạo cho bến; tên cuối cùng ta tự tay gạch khỏi sổ sau đêm ấy là tên anh Túc.',
  sign:'Ta nhặt được một thẻ lĩnh lúa có nét gạch của chính mình, rơi cạnh dấu bánh xe chở phu.',
  recall:'Ta thấy sổ gạo cũ trong túi một tên lính Thiết Lang, cạnh tên những người còn khỏe đều có dấu đòi bắt làm phu.',
  farewell:'Ta mang sổ mới về bến, để nguyên tên anh Túc ở trang đầu rồi lật sang trang ghi người trở về.'
 },
 {
  life:'Ta cùng anh Túc đưa thư qua ba miền; đêm quái tràn vào bến, túi thư chuyến cuối của anh còn treo trong nhà.',
  sign:'Ta nhận ra dấu khe trên mốc đá mà anh Túc từng chỉ: lối ngắn từ rừng lau ra bãi sắt.',
  recall:'Ta từng theo anh qua lối gửi thư sau phố rèn, vừa đủ rộng để dìu người bị thương tránh phố chính.',
  farewell:'Ta đi lại đường thư cũ của hai anh em, lần này mang tin người dưới đê còn sống mà không lấy tiền công.'
 }
]
function backgroundOf(v){return backgrounds[v.traits.find(i=>i<4)]||backgrounds[3]}

const leads={
 pipe:{
  result:'Ta chém con quái đang cắn gấu áo bà Cúc rồi dìu bà qua doi bùn. Đến khi cả hai lên được bờ, xe phu đã khuất sau rặng liễu.',
  note:'Ta cứu bà Cúc ở Liễu Bi. Đoàn xe phu đã thoát.',
  lam:'Bà Cúc nằm ở gian trong. Lúc ta rửa chân cho bà, bà chỉ lo bùn làm bẩn chăn.',
  scribe:'Bà Cúc mang sang một rổ cá để trả ơn tiền bối. Tiểu đệ đành lấy bạc mình mua lại, bà mới chịu đem về.',
  sand:'Bà Cúc gửi mấy bọc muối lên đây. Đoàn nước mang theo, đỡ phải đổi một vò lấy một nhúm.',
  forge:'Bà Cúc gửi một gói cơm cho đám thợ. Bà ghi tên ngươi ngoài lá, ta nhận ra ngay.',
  levee:'Bà Cúc đã sang trước. Bà đem nồi ra sân nấu cháo cho người mới tới; khói bên kia đê là bếp của bà.',
  rescue:'Ta gặp bà Cúc bên cửa phụ. Bà xắn tay, đỡ từng người hụt chân qua mép cống.'
 },
 cart:{
  result:'Ta rạch thân liễu rồi bám theo xe phu đến trại. Khi đội canh tới, họ cắt dây cho sáu người. Chiếc xe chở bà Cúc đã rời trại.',
  note:'Ta theo xe phu và chỉ đường cứu sáu người. Bà Cúc vẫn bị giữ.',
  lam:'Sáu người đã được đưa lên đò. Ta hỏi từng người; bà Cúc bị giải đi trên xe đầu.',
  scribe:'Sáu người từ trại phu đã điểm chỉ vào sổ. Dòng của bà Cúc, tiểu đệ vẫn chừa lại.',
  sand:'Anh phu trạm được ngươi cứu nhận ra xe của chúng ở giếng cạn. Anh ấy thấy bà Cúc còn đi được.',
  forge:'Bà Cúc đi qua phố rèn trên một xe tù. Thợ ta nhặt được mảnh gỗ bà cạy từ thành xe, có cùng dấu ngươi rạch ở Liễu Bi.',
  levee:'Ta thấy dấu của bà Cúc ở miệng cống. Các xe tù hẳn đã xuống dưới đê.',
  rescue:'Ta mở xích ở cuối hàng. Bà Cúc đẩy người đi trước rồi mới chìa hai cổ tay sưng tấy ra cho ta.'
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
  case 'tra_q0_o1':return lead&&'Ta thấy vết sừng gãy lúc con quái hất người lính cuối cùng lên bia. Là con đã giết anh Túc. Ta nấp trong bùn đến khi nó đi khuất.'
  case 'tra_q0_o2':return lead?.lam
  case 'tra_q0_o3':return backgroundOf(v).sign
  case 'hoi_a1_o6':return lead?.sand
  case 'hoi_a2_o5':return backgroundOf(v).recall
  case 'tra_q22_o1':return lead?.rescue
 }
}
function storyGoal(v){
 if(v.nt.closed)return backgroundOf(v).farewell
 if(v.quests[23]===3)return 'Ta đã phá đủ chín lõi, nhưng Dị Quân Sứ Giả vẫn chặn lối. Ta phải gặp hắn ở Mạt Thế Đê hoặc Khai Môn Đài.'
 if(v.quests[22]===3)return 'Cừu Liệt giữ lõi cuối cho Dị Quân. Ta phải tới Khai Môn Đài trước khi cổng mở.'
 if(v.quests[17]===3)return 'Ta mang Phá Môn xuống Mạt Thế Đê. Tạ Hải còn giữ lối vào Thủy Táng Địa Cung.'
 if(v.quests[11]===3)return 'Ta lên Vân Lô tìm lõi thứ bảy. Lục Dung biết đường vào Thiên Công Phường.'
 if(v.quests[5]===3)return 'Ta tới Thái Dương Thị tìm tháp kế. Đoàn nước qua Hổ Phách Khâu đang cần người mở đường.'
 return 'Ta phải tìm đường tới tháp phía bắc. Ôn Lam đang đợi tin từ Liễu Bi.'
}

const bible={
 origin:'Gần sáng, ta nghe tiếng chuông báo động rè cả đi. Ta chạy đến đầu cầu thì thấy anh Túc chém gãy sừng con quái đi đầu. Nó húc anh qua lan can. Khi ta vớt anh ở bãi lau, tay anh đã lạnh mà vẫn nắm chặt chuôi đao.',
 enemy:'Dị Quân dựng chín tháp trên chín khe nứt. Ta thấy máu người chết chảy ngược về chân tháp. Đó là Huyết Tế. Khi tháp hút đủ máu, cổng ở Khai Môn Đài sẽ mở.',
 acts:[
  ['Vô Ảnh Tân','Năm ngày sau khi anh mất, ta đứng nhìn Liệp Hồn Đường lấy ba xe lúa trong kho chung. Bọn chúng đông gấp bốn lần đội canh nên Vân Đằng không rút kiếm. Đêm đó ta chôn đao mẻ cạnh mộ anh. Sáng hôm sau ta đi về phía bắc.','Ta phá lõi thứ ba ở Triều Khẩu. Liệp Hồn Đường chờ đến lúc ta không đứng thẳng nổi mới ra giành lõi. Qua bến này là đường đến Thái Dương Thị.'],
  ['Thái Dương Thị','Ta tới Thái Dương Thị giữa trưa. Kim Hành Thương Hội đặt cân ngay trên thành giếng. Một nhà xếp hàng từ sáng chỉ mua nổi nửa gàu nước.','Hoàng Sa Nữ Đế ngã khỏi ngai. Ta vừa chạm tay vào lõi thì Liệp Hồn Đường và Kim Hành Thương Hội đã rút đao đánh nhau trong điện. Bên ngoài có xe của thương hội chờ lấy hàng về Vân Lô.'],
  ['Vân Lô','Ta đếm được sáu lò còn đỏ lửa. Cả sáu treo biển của thương hội. Lục Dung xem kỹ lõi rồi trả lại cho ta, vì nàng chỉ nhận rèn khi có người trong hội đứng ra bảo đảm.','Lõi thứ bảy vỡ. Ta mang thần binh Phá Môn rời Thiên Công Phường và theo đoàn xe chở người bị thương xuống đê.'],
  ['Mạt Thế Đê','Ta đi dọc mặt đê, một bên là nước lũ, một bên còn đầy vết móng quái. Đồng Tế Minh dồn hết người còn cầm nổi vũ khí về đây.','Chín lõi đã vỡ. Ta tưởng cổng đã đóng hẳn thì một bàn tay khổng lồ thò qua khe nứt. Số máu tháp đã hút vẫn đủ để cổng mở hé cho bàn tay đó thò qua.']
 ],
 ending:'Ta kéo Phá Môn khỏi nền đá. Chín tháp đã sập, quái không còn tràn sang đây nữa. Giờ tới lượt ta sang bên đó tìm Dị Quân.'
}

// Theo đúng thứ tự bốn xuất thân đầu danh sách đặc tính.
const backgrounds=[
 {
  life:'Ta đúc lưỡi đao ở lò ven sông, còn anh Túc thổi bễ; đêm đó ta bỏ cả mẻ sắt trong lò để chạy ra cầu.',
  sign:'Ta thấy những vụn sắt đen giống loại từng dính trên đao anh Túc, nằm ngay trong dấu chân con quái từ đầu cầu.',
  recall:'Ta thấy một khúc gỗ ướt cạnh đe nhà Lục Dung. Anh Túc vẫn chém thử đao vào thứ gỗ ấy để xem lưỡi có mẻ không.',
  farewell:'Ta nhóm lại lò ven sông, rèn chiếc chốt đầu tiên cho nhịp cầu anh giữ.'
 },
 {
  life:'Ta làm nghề chài với anh Túc; đêm ấy ta dùng chính chiếc thuyền hai anh em vẫn thả lưới để vớt anh.',
  sign:'Nước rút dưới bia, để lộ doi bùn đủ cứng để đi bộ mà anh Túc vẫn dặn ta tránh khi thả lưới.',
  recall:'Ở Vân Lô ta xin một móc sắt dài như cái anh Túc dùng kéo thuyền, để bám vào mà đi qua đoạn đê trơn.',
  farewell:'Ta tháo ván ngăn khoang, sửa mái chèo của anh và chở dân bến về nhà từng chuyến.'
 },
 {
  life:'Ta chép sổ gạo cho bến; tên cuối cùng ta tự tay gạch khỏi sổ sau đêm ấy là tên anh Túc.',
  sign:'Cạnh vết bánh xe chở phu, ta nhặt được một tấm thẻ lĩnh lúa mà chính tay ta đã đánh dấu.',
  recall:'Ta tìm thấy sổ gạo cũ trong túi lính của Thiết Lang; bọn chúng đã đánh dấu tên những người còn khỏe để bắt đi làm phu.',
  farewell:'Ta mang sổ mới về bến, để nguyên tên anh Túc ở trang đầu rồi lật sang trang ghi người trở về.'
 },
 {
  life:'Ta cùng anh Túc đưa thư qua ba miền; đêm quái tràn vào bến, túi thư chuyến cuối của anh còn treo trong nhà.',
  sign:'Ta thấy tảng đá có vết nứt mà anh Túc từng chỉ để nhận ra đường tắt từ rừng lau ra bãi sắt.',
  recall:'Ta từng theo anh đi đưa thư qua ngõ sau phố rèn, ngõ vừa đủ rộng để dìu người bị thương mà không phải ra phố chính.',
  farewell:'Ta trở lại con đường hai anh em từng đi đưa thư, lần này báo cho các nhà biết người thân dưới đê còn sống mà không lấy tiền công.'
 }
]
function backgroundOf(v){return backgrounds[v.traits.find(i=>i<4)]||backgrounds[3]}

const leads={
 pipe:{
  result:'Ta chém con quái đang cắn gấu áo bà Cúc rồi dìu bà qua doi bùn. Đến khi cả hai lên được bờ, xe phu đã khuất sau rặng liễu.',
  note:'Ta cứu bà Cúc ở Liễu Bi. Bọn chở phu đã chạy thoát.',
  lam:'Bà Cúc nằm ở gian trong. Lúc ta rửa chân cho bà, bà chỉ lo bùn làm bẩn chăn.',
  scribe:'Bà Cúc mang sang một rổ cá để trả ơn ngài. Ta đành lấy bạc mình mua lại, bà mới chịu đem về.',
  sand:'Bà Cúc gửi mấy bọc muối lên đây. Đoàn chở nước mang muối theo để khỏi phải đổi cả vò nước lấy một nhúm.',
  forge:'Bà Cúc gửi một gói cơm cho đám thợ. Ta nhìn lá gói thì thấy bà ghi tên ngươi.',
  levee:'Bà Cúc đã qua đê trước. Bà đang nấu cháo ngoài sân cho người mới tới, ngươi nhìn khói bếp bên kia đê là thấy.',
  rescue:'Ta gặp bà Cúc bên cửa phụ. Bà xắn tay áo, đỡ từng người bước qua mép cống.'
 },
 cart:{
  result:'Ta rạch dấu trên thân cây liễu rồi bám theo xe chở phu đến trại. Khi đội canh tới, họ cắt dây cho sáu người. Chiếc xe chở bà Cúc đã rời trại.',
  note:'Ta theo xe phu và chỉ đường cứu sáu người. Bà Cúc vẫn bị giữ.',
  lam:'Sáu người đã được đưa lên đò. Ta hỏi họ thì biết bọn lính đưa bà Cúc đi trên chiếc xe đầu tiên.',
  scribe:'Sáu người từ trại phu đã lăn tay vào sổ. Ta vẫn để trống chỗ của bà Cúc.',
  sand:'Người phu ở trạm mà cậu cứu đã nhận ra xe của chúng ở giếng cạn. Anh ấy thấy bà Cúc vẫn tự đi được.',
  forge:'Bà Cúc bị chở qua phố rèn trên xe tù. Thợ ta nhặt được một mảnh gỗ bà bẻ từ thành xe, trên đó bà khắc dấu giống dấu ngươi rạch ở Liễu Bi.',
  levee:'Ta thấy dấu bà Cúc khắc ở miệng cống. Bọn chúng chắc đã đưa xe chở tù xuống dưới đê.',
  rescue:'Ta tới mở xích cho những người ở cuối hàng. Bà Cúc giục mọi người đi trước rồi mới chìa hai cổ tay sưng tấy ra cho ta.'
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
  case 'tra_q0_o1':return lead&&'Ta thấy cái sừng gãy khi con quái hất người lính cuối cùng vào tấm bia. Nó là con đã giết anh Túc. Ta nấp trong bùn đến khi nó đi khuất.'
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
 if(v.quests[10]===3)return 'Lõi Khô Tỉnh và Cẩm Lĩnh đã vỡ. Ta còn phải vào Hoàng Sa Điện, nơi Nữ Đế giữ lõi cuối của vùng cát.'
 if(v.quests[7]===3)return 'Đoàn xe chở nước đã qua được Hổ Phách Khâu. Ta phải phá lõi ở Khô Tỉnh và Cẩm Lĩnh trước khi vào Hoàng Sa Điện.'
 if(v.quests[5]===3)return 'Ta tới Thái Dương Thị tìm tháp tiếp theo. Đoàn xe chở nước qua Hổ Phách Khâu đang cần người mở đường.'
 return 'Ta phải tìm đường tới tháp phía bắc. Ôn Lam đang đợi tin từ Liễu Bi.'
}

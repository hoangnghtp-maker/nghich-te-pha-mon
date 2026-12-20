// Tên, cách hóa giải, % máu, hậu quả nếu bỏ lỡ. Mỗi chiêu thay cho đòn thường.
const beastMoves=[
 ['Nê Trảo','hit',8,'drain'],
 ['Câu Giác','guard',12,'hex'],
 ['Phệ Cân','hit',10,'bleed'],
 ['Sa Trung Châm','guard',7,'poison'],
 ['Đoạt Thế','hit',9,'delay'],
 ['Thôn Viêm','rest',10,'mend'],
 ['Toàn Lưu','guard',14,'drain'],
 ['Cơ Quan Biến','strike',12,'armor']
]
const bossMoves=[
 ['Liệt Địa','guard',17,'delay'],
 ['Điếu Ảnh','hit',15,'mend'],
 ['Tiềm Uyên','strike',16,'armor'],
 ['Phu Hóa','strike',14,'brood'],
 ['Thính Bộ','rest',20,'bleed'],
 ['Phong Tỉnh','seal',19,'thirst',['Hạn Kiếp','hit',23,'drain']],
 ['Phùng Khẩu Chú','hit',14,'delay',['Thế Mệnh Phần Phù','rest',21,'burn']],
 ['Tam Khẩu Thôn Linh','guard',21,'feast',['Quần Khuyển Tranh Thực','strike',19,'brood']],
 ['Dung Kim','strike',18,'burn',['Thối Luyện','seal',19,'armor']],
 ['Phúc Đê','guard',24,'flood',['Khô Triều','hit',20,'thirst']],
 ['Điểm Thi','seal',15,'brood'],
 ['Tá Mạch','rest',18,'mirror',['Dịch Mệnh','seal',24,'feast']],
 ['U Minh Sơ Phát','hit',15,'poison',['Tỉnh Để Chiêu Hồn','seal',23,'brood']],
 ['Trác Ngọc','strike',20,'mirror',['Ma Cốt','guard',24,'bleed']],
 ['Hổ Phách Ngưng','seal',13,'delay'],
 ['Hợp Nham','hit',18,'armor'],
 ['Hấp Tủy','guard',17,'mend'],
 ['Miên Khúc','hit',16,'thirst'],
 ['Trác Mục','guard',17,'bleed'],
 ['Kim Ti Phược','strike',14,'delay'],
 ['Bạch Cốt Đài','hit',21,'brood',['Tang Lệnh','guard',25,'hex']],
 ['Vấn Tội','rest',25,'bleed',['Hồi Đao','hit',20,'delay']],
 ['Phân Hồn','strike',20,'brood',['Đoạt Phách','seal',21,'mend']],
 ['Dẫn Lôi','rest',22,'delay',['Đạp Lôi','guard',26,'drain']],
 ['Xích Lân','seal',18,'burn',['Phần Thiên','guard',27,'burn']],
 ['Tịch Phong','rest',22,'mirror',['Nghịch Phong Triều','strike',25,'flood']],
 ['Bế Thủy Quan','hit',22,'armor',['Quyết Đê','guard',30,'flood']],
 ['Đoạt Danh','hit',18,'delay',['Phệ Mệnh','seal',23,'feast'],['Giới Môn Đoạn Tuyệt','guard',32,'sever']]
]
const moveCounter={guard:'Phòng thủ',hit:'Đánh thường trúng nó',strike:'Đánh trúng nó',rest:'Phòng thủ hoặc uống thuốc',seal:'Ấn đúng hệ yếu'}
// Đường đánh và dấu hiệu ngay trước khi xuất chiêu.
const bossTells={
 heavy:['line','Dồn lực đánh thẳng vào ngực.'],
 stack:['line','Dồn từng tầng lực vào một đòn.'],
 breath:['wave','Một luồng khí cuộn ngang chiến địa.'],
 heal:['magic','Tơ máu vươn tới vết thương của ta.'],
 drain:['magic','Linh lực trong kinh mạch chảy ngược.'],
 blast:['wave','Mảnh khiên sắp văng tứ phía.'],
 bulwarkBlast:['wave','Huyết thuẫn căng đến cực hạn.'],
 frenzyBurst:['wave','Cuồng nộ bùng lên, không còn chỗ nấp.'],
 b0_0:['wave','Móng đồng giẫm xuống. Đất nứt dưới chân ta.'],
 b1_0:['line','Lưỡi câu lướt sát mặt nước, nhắm vào bóng ta.'],
 b2_0:['wave','Á Kình lặn sâu. Một bức tường nước dựng lên.'],
 b3_0:['wave','Cả ổ trứng dưới chân ta cùng nứt vỏ.'],
 b4_0:['line','Hắn nghiêng tai. Mũi kiếm lần theo tiếng chân.'],
 b5_0:['magic','Cát tràn vào miệng giếng, hút cạn linh khí.'],
 b5_1:['wave','Cát nóng cuốn trùm cả điện.'],
 b6_0:['magic','Chỉ đen luồn qua môi, khâu chặt từng âm tiết.'],
 b6_1:['magic','Hình nhân mang mặt ta bén lửa.'],
 b7_0:['line','Ba cái mõm cùng chực ngoạm lấy cổ ta.'],
 b7_1:['wave','Một tràng tru gọi cả đàn xông tới.'],
 b8_0:['line','Kim dịch nhỏ thành dòng theo mũi đao.'],
 b8_1:['magic','Lửa lò quấn lấy từng khớp giáp.'],
 b9_0:['wave','Đuôi rồng quét vỡ đê. Sóng đục ập xuống.'],
 b9_1:['magic','Vảy rồng mở ra, hút ngược cả dòng triều.'],
 b10_0:['magic','Ngón tay khô gõ lên từng cỗ quan tài.'],
 b11_0:['magic','Huyết khí quanh Cừu Liệt đảo ngược, bắt theo nhịp thở của ta.'],
 b11_1:['magic','Đao khí Cừu Liệt khóa chặt cả hai đường sinh tử trước mặt ta.'],
 b12_0:['line','Một mũi độc châm nhô lên khỏi bóng tối.'],
 b12_1:['magic','Dưới đáy giếng có tiếng gọi hồn.'],
 b13_0:['line','Một cạnh ngọc chĩa vào cổ tay ta.'],
 b13_1:['wave','Vụn ngọc bắn ra như mưa.'],
 b14_0:['magic','Mật ong đông cứng quanh các khớp tay.'],
 b15_0:['wave','Hai vách đá ép dần vào nhau.'],
 b16_0:['line','Một đôi nanh trắng lao thẳng xuống gáy.'],
 b17_0:['magic','Tiếng ru len vào từng hơi thở.'],
 b18_0:['line','Mỏ cú bổ xuống giữa hai mắt ta.'],
 b19_0:['wave','Tơ vàng khép kín mọi đường lui.'],
 b20_0:['magic','Dưới đài, hàng trăm đốt xương ghép lại.'],
 b20_1:['wave','Một tiếng lệnh vang khắp bãi tha ma.'],
 b21_0:['line','Lưỡi đao dừng cách gáy ta một tấc.'],
 b21_1:['line','Đao vừa lướt qua đã lật ngược lưỡi.'],
 b22_0:['magic','Một bóng người tách khỏi thân chủ.'],
 b22_1:['magic','Hồn phách ta bị kéo khỏi thân xác.'],
 b23_0:['line','Một tia điện xanh lần theo gót ta.'],
 b23_1:['wave','Lôi quang bò kín mặt đất.'],
 b24_0:['line','Một chiếc vảy đỏ rực bật khỏi cổ rồng.'],
 b24_1:['wave','Lửa đỏ chụp xuống từ trên không.'],
 b25_0:['magic','Gió tắt. Cả tiếng kiếm cũng biến mất.'],
 b25_1:['wave','Gió đổi chiều, cuốn theo cả ngọn triều.'],
 b26_0:['line','Thanh then sắt giáng thẳng xuống đầu.'],
 b26_1:['wave','Nước phá cửa tràn qua cả hai bờ.'],
 b27_0:['magic','Trên tế thư, tên ta nhạt đi từng nét.'],
 b27_1:['magic','Huyết tuyến từ chín lõi siết lấy tim ta.'],
 b27_2:['wave','Hai cánh Giới Môn khép lại, nghiền nát cả pháp trận.']
}
const movePrice={drain:'mất 15% năng lượng',hex:'bị nguyền 2 lượt',bleed:'trọng thương 2 lượt',poison:'trúng độc',delay:'các chiêu của ta phải đợi thêm 1 lượt',
 mend:'địch hồi 6% máu',armor:'địch dựng khiên máu',burn:'bị bỏng',brood:'gọi hộ vệ',thirst:'mất 25% năng lượng',
 feast:'địch hút máu, tối đa 8%',flood:'mất Chắn đòn và hào quang',mirror:'địch phản đòn lượt sau',sever:'mất toàn bộ năng lượng'}
function registerMove(id,[name,counter,hp,effect]){
 mechs[id]={name,tell:name+' · '+movePrice[effect],answer:moveCounter[counter],counter,hp,effect}
 return id
}
for(const [i,move] of beastMoves.entries())registerMove('pack'+i,move)
for(const m of monsters){
 const id='pack'+m.f
 m.mech.unshift(id)
}
for(const [i,m] of bosses.entries()){
 const move=bossMoves[i]
 m.signature=[move,...move.slice(4)].map((v,j)=>registerMove(m.id+'_'+j,v))
 m.rotation.splice(1,0,m.signature[0])
 m.mech.push(...m.signature)
}

// Màu theo phẩm, chuẩn Diablo 2. colors[r] theo chỉ số phẩm lưu trong save (0..5); itemTones thêm hai phẩm suy ra khi hiển thị:
// grey = đồ thường có lỗ khảm, word = kết ngữ (tên vàng đồng, tên đồ nền xám).
const itemTones={white:'#ffffff',grey:'#a3a3a3',magic:'#6d9bff',rare:'#ffff64',set:'#1fe01f',unique:'#c7b377',craft:'#ffa800',word:'#c7b377'}
const toneNames={white:'Phàm phẩm',grey:'Khai khổng',magic:'Linh phẩm',rare:'Trân phẩm',set:'Bộ trang',unique:'Độc bản',craft:'Thủ công',word:'Bộ ấn'}
// Màu chữ trong bảng chi tiết: dòng thuộc tính, dòng trừ/chưa đủ yêu cầu, thưởng bộ đã đạt/chưa đạt, flavor.
const cardTones={mod:'#6d9bff',bad:'#ff6b6b',setOn:'#1fe01f',setOff:'#5f9460',flavor:'#e6d5a0'}
// Màu cũ của bản trước, để đổi màu các dòng nhật ký đã lưu.
const oldColors=['#fff3df','#699fff','#ffdf49','#6aff66','#ff993e','#ff7870']
const rarity=split('Phàm phẩm|Linh phẩm|Trân phẩm|Bộ trang|Độc bản|Thủ công'),colors=[itemTones.white,itemTones.magic,itemTones.rare,itemTones.set,itemTones.unique,itemTones.craft]
const types=split('Kiếm|Phủ|Chùy|Đoản Đao|Pháp Trượng|Đoản Trượng|Cung|Thương|Giáp|Khôi|Thuẫn|Ngoa|Hộ Thủ|Giới Chỉ|Hạng Liên|Linh Phù')
const gearNames=split('Kiếm|Phủ|Chùy|Đoản Đao|Pháp Trượng|Đoản Trượng|Cung|Thương|Giáp|Khôi|Thuẫn|Ngoa|Hộ Thủ|Giới Chỉ|Hạng Liên|Linh Phù')
const stockNames=split('Thanh Đồng|Thú Giác|San Hô|Thanh Cương|Hắc Thạch|Bạch Ngân|Long Lân|Hồng Ngọc|Thái Dương|Tinh Tú|Thiên Thạch|Vĩnh Hằng')
const bases=seq(192,i=>{let t=i%16,tier=Math.floor(i/16),slot=t<8?0:t-7
return {id:'i'+i,name:stockNames[tier]+' '+gearNames[t],t,tier,slot,lv:1+tier*5,stat:[0,0,0,1,3,3,1,1,0,2,0,1,1,3,3,2][t],req:7+tier*3,w:[1,2,1,1,1,1,2,1,2,2,2,2,2,1,1,1][t],h:t<9?3:t<13?2:1}})
const sets=split('Triều Dực|Hồng Thủy Chi Tử|Sa Vương|Xích Dạ|Đồng Thiên|Kình Ca|Tàn Âm|Lạc Tinh').map((name,i)=>({id:'s'+i,name,parts:[i,8,9,11].map(t=>'i'+(i*16+t))}))
const uniques=seq(66,i=>({id:'u'+i,name:split('Đoạn Kiều|Á Kình|Sa Hậu|Lô Giám|Đê Thần|Thiên Hải')[Math.floor(i/11)]+' '+split('Lệ|Dao Khúc|Thệ Ước|Di Ngôn|Bí Ấn|Di Tích|Linh Âm|Tâm Mạch|Khí Tức|Tàn Hôi|Mộng')[i%11],base:'i'+((i*17)%192),bonus:6+i%9}))
const affixes=split('Dũng Mãnh|Thần Tốc|Bất Khuất|Huyền Bí|Ẩm Huyết|Nguyệt Hoa|Phúc Vận|Trấn Sơn').map((name,i)=>({name,i,min:1+i%3,max:6+i%4}))
const gems=seq(25,i=>({id:'g'+i,name:split('Hồng Ngọc|Lam Ngọc|Hoàng Ngọc|Lục Ngọc|Kim Cương')[Math.floor(i/5)]+' · '+split('Toái|Thô|Tinh|Minh|Thuần')[i%5]}))

// --- Đồ tay trái theo lớp: pháp khí (Pháp Sư), vật tế (Tử Linh Sư), ống tên (Xạ Thủ, đi cùng cung) ---
// Mỗi món viết riêng: bậc, chỉ số yêu cầu và dòng sẵn [chỉ số, giá trị]. Tên và mô tả lấy nguyên văn từ TAY_TRAI.json, không sửa chữ.
// t: 17 pháp khí, 18 vật tế, 19 ống tên. stat: chỉ số yêu cầu (1 Nhanh, 3 Năng). Số chỉ số theo modNames.
const offhandBases=[
 // Pháp khí: thêm năng lượng và một hệ phép.
 {t:17,tier:0,stat:3,w:1,h:2,name:'Đào Đăng',desc:'Chiếc đèn làm từ bầu sành nung thô. Trong bầu có dầu trẩu, bấc đèn vẫn cháy âm ỉ.',imp:[[35,8],[27,4]]},            // bể năng lượng, lửa
 {t:17,tier:3,stat:3,w:1,h:2,name:'Hàn Thạch Trản',desc:'Chiếc chén được đẽo từ đá suối vùng cao. Mặt chén lạnh đến mức đọng sương khi rót nước vào.',imp:[[35,12],[28,7]]},           // bể năng lượng, băng
 {t:17,tier:6,stat:3,w:1,h:2,name:'Minh Lôi Cầu',desc:'Quả cầu bằng đồng, rỗng ruột và được đánh bóng kỹ. Khi chạm tay vào, nó phát ra tiếng lách tách.',imp:[[36,2],[29,10],[35,10]]},   // hồi năng lượng, sét
 {t:17,tier:9,stat:3,w:1,h:2,name:'Xích Ngọc Liệt Văn',desc:'Viên ngọc đã được cắt thành nhiều mặt. Một đường rạn đỏ sẫm chạy ngang mặt ngọc.',imp:[[35,20],[14,6],[34,-5]]},   // bể lớn, xuyên kháng, đổi lại mất máu
 // Vật tế: đầu lâu, bình hồn.
 {t:18,tier:0,stat:3,w:1,h:2,name:'Khô Nha Cốt',desc:'Chiếc sọ quạ được hong ngoài sương rồi buộc dây gai. Trong hốc mỏ còn mùi nhựa cây độc.',imp:[[30,4],[4,1]]},             // độc, hút máu
 {t:18,tier:3,stat:3,w:1,h:2,name:'Độc Căn Cốt Bình',desc:'Hũ gốm đựng tro xương và rễ cây độc. Miệng hũ được bịt bằng sáp ong.',imp:[[34,6],[30,6]]},            // máu, độc
 {t:18,tier:6,stat:3,w:1,h:2,name:'Hàn Đồng Lư',desc:'Đây là một chiếc lư đồng cũ. Bên trong lòng lư không có tro hương.',imp:[[5,2],[35,12],[42,-6]]},    // hút năng lượng, bể, đổi lại mỏng giáp
 {t:18,tier:9,stat:3,w:1,h:2,name:'Ngân Cốt Tượng',desc:'Bức tượng nhỏ được chạm từ xương thú rồi bọc bạc.',imp:[[41,8],[25,10],[34,-8]]},   // sát thương, cấm hồi, đổi lại mất máu
 // Ống tên: thêm sát thương hoặc hiệu ứng cho mũi tên.
 {t:19,tier:0,stat:1,w:1,h:3,name:'Trúc Tiễn Đồng',desc:'Ống tre hun khói đựng những mũi tên thân gỗ có đầu sắt rèn thô.',imp:[[31,5]]},                   // tên thường: công vật lý
 {t:19,tier:3,stat:1,w:1,h:3,name:'Câu Nha Tiễn Nang',desc:'Chiếc bao da bò đựng tên có ngạnh quặp về phía sau.',imp:[[31,7],[25,8]]},            // tên ngạnh: cấm hồi
 {t:19,tier:6,stat:1,w:1,h:3,name:'Yến Vũ Nang',desc:'Chiếc túi da dê mềm đựng những mũi tên thân mảnh gắn lông én.',imp:[[32,4],[22,5]]},            // tên nhẹ: chí mạng, tốc đánh
 {t:19,tier:9,stat:1,w:1,h:3,name:'Cương Tiễn Đồng Hạp',desc:'Chiếc hộp đồng nặng trĩu vì đựng đầy mũi tên thép đặc.',imp:[[31,12],[14,8],[1,-4]]}     // tên nặng: công, xuyên kháng, đổi lại chậm tay
]

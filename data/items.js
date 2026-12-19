// Màu theo phẩm, chuẩn Diablo 2. colors[r] theo chỉ số phẩm lưu trong save (0..5); itemTones thêm hai phẩm suy ra khi hiển thị:
// grey = đồ thường có lỗ khảm, word = kết ngữ (tên vàng đồng, tên đồ nền xám).
const itemTones={white:'#ffffff',grey:'#a3a3a3',magic:'#6d9bff',rare:'#ffff64',set:'#1fe01f',unique:'#c7b377',craft:'#ffa800',word:'#c7b377'}
const toneNames={white:'Thường',grey:'Thường có lỗ',magic:'Ma thuật',rare:'Hiếm',set:'Bộ',unique:'Độc bản',craft:'Thủ công',word:'Kết ngữ'}
// Màu chữ trong bảng chi tiết: dòng thuộc tính, dòng trừ/chưa đủ yêu cầu, thưởng bộ đã đạt/chưa đạt, flavor.
const cardTones={mod:'#6d9bff',bad:'#ff6b6b',setOn:'#1fe01f',setOff:'#5f9460',flavor:'#e6d5a0'}
// Màu cũ của bản trước, để đổi màu các dòng nhật ký đã lưu.
const oldColors=['#fff3df','#699fff','#ffdf49','#6aff66','#ff993e','#ff7870']
const rarity=split('Thường|Ma thuật|Hiếm|Bộ|Độc bản|Thủ công'),colors=[itemTones.white,itemTones.magic,itemTones.rare,itemTones.set,itemTones.unique,itemTones.craft]
const types=split('Kiếm|Rìu|Chùy|Dao|Trượng|Đũa|Cung|Giáo|Giáp|Mũ|Khiên|Giày|Găng|Nhẫn|Dây chuyền|Bùa')
const gearNames=split('Kiếm|Phủ|Chùy|Đoản Đao|Pháp Trượng|Đoản Trượng|Cung|Thương|Giáp|Khôi|Thuẫn|Ngoa|Hộ Thủ|Giới Chỉ|Hạng Liên|Linh Phù')
const stockNames=split('Thanh Đồng|Thú Giác|San Hô|Thanh Cương|Hắc Thạch|Bạch Ngân|Long Lân|Hồng Ngọc|Thái Dương|Tinh Tú|Thiên Thạch|Vĩnh Hằng')
const bases=seq(192,i=>{let t=i%16,tier=Math.floor(i/16),slot=t<8?0:t-7
return {id:'i'+i,name:stockNames[tier]+' '+gearNames[t],t,tier,slot,lv:1+tier*5,stat:[0,0,0,1,3,3,1,1,0,2,0,1,1,3,3,2][t],req:7+tier*3,w:[1,2,1,1,1,1,2,1,2,2,2,2,2,1,1,1][t],h:t<9?3:t<13?2:1}})
const sets=split('Triều Dực|Hồng Thủy Chi Tử|Sa Vương|Xích Dạ|Đồng Thiên|Kình Ca|Tàn Âm|Lạc Tinh').map((name,i)=>({id:'s'+i,name,parts:[i,8,9,11].map(t=>'i'+(i*16+t))}))
const uniques=seq(66,i=>({id:'u'+i,name:split('Ôn Miên|Á Kình|Sa Hậu|Lô Giám|Đê Thần|Thiên Hải')[Math.floor(i/11)]+' '+split('Lệ|Dao Khúc|Thệ Ước|Di Ngôn|Bí Ấn|Di Tích|Linh Âm|Tâm Mạch|Khí Tức|Tàn Hôi|Mộng')[i%11],base:'i'+((i*17)%192),bonus:6+i%9}))
const affixes=split('Dũng mãnh|Nhanh nhẹn|Bất khuất|Huyền bí|của máu|của trăng|của vận may|của núi').map((name,i)=>({name,i,min:1+i%3,max:6+i%4}))
const gems=seq(25,i=>({id:'g'+i,name:split('Hồng ngọc|Lam ngọc|Hoàng ngọc|Lục ngọc|Kim cương')[Math.floor(i/5)]+' '+split('vỡ|thô|mài|sáng|tinh khiết')[i%5]}))

// --- Đồ tay trái theo lớp: pháp khí (Pháp Sư), vật tế (Tử Linh Sư), ống tên (Xạ Thủ, đi cùng cung) ---
// Mỗi món viết riêng: bậc, chỉ số yêu cầu và dòng sẵn [chỉ số, giá trị]. Tên và mô tả lấy nguyên văn từ TAY_TRAI.json, không sửa chữ.
// t: 17 pháp khí, 18 vật tế, 19 ống tên. stat: chỉ số yêu cầu (1 Nhanh, 3 Năng). Số chỉ số theo modNames.
const offhandBases=[
 // Pháp khí: thêm năng lượng và một hệ phép.
 {t:17,tier:0,stat:3,w:1,h:2,name:'Đèn dầu sành',desc:'Bầu sành nung thô châm đầy dầu trẩu, bấc cháy âm ỉ giúp người cầm dễ nhóm lửa phép.',imp:[[35,8],[27,4]]},            // bể năng lượng, lửa
 {t:17,tier:3,stat:3,w:1,h:2,name:'Chén đá lạnh',desc:'Chiếc chén đẽo từ đá suối vùng cao, nước đổ vào chỉ một lát đã đóng màng sương buốt.',imp:[[35,12],[28,7]]},           // bể năng lượng, băng
 {t:17,tier:6,stat:3,w:1,h:2,name:'Cầu đồng khắc',desc:'Quả cầu đồng rỗng đánh bóng kỹ, chạm ngón tay vào nghe lách tách từng tia điện nhỏ.',imp:[[36,2],[29,10],[35,10]]},   // hồi năng lượng, sét
 {t:17,tier:9,stat:3,w:1,h:2,name:'Ngọc rạn đỏ',desc:'Viên ngọc cắt mặt có vết rạn đỏ thẫm, càng dồn mạnh ngoại lực càng cứa rát lòng bàn tay.',imp:[[35,20],[14,6],[34,-5]]},   // bể lớn, xuyên kháng, đổi lại mất máu
 // Vật tế: đầu lâu, bình hồn.
 {t:18,tier:0,stat:3,w:1,h:2,name:'Sọ quạ khô',desc:'Sọ quạ phơi sương buộc dây gai, hốc mỏ vẫn đọng mùi nhựa độc chua gắt.',imp:[[30,4],[4,1]]},             // độc, hút máu
 {t:18,tier:3,stat:3,w:1,h:2,name:'Hũ tro rễ',desc:'Hũ gốm bịt sáp ong đựng tro xương và rễ cây độc, ôm sát hông thấy hơi ấm lạ.',imp:[[34,6],[30,6]]},            // máu, độc
 {t:18,tier:6,stat:3,w:1,h:2,name:'Lư đồng lạnh',desc:'Chiếc lư đồng cũ không đốt hương mà cứ rút ngược luồng khí quanh người cầm.',imp:[[5,2],[35,12],[42,-6]]},    // hút năng lượng, bể, đổi lại mỏng giáp
 {t:18,tier:9,stat:3,w:1,h:2,name:'Tượng xương bạc',desc:'Bức tượng nhỏ chạm từ xương thú bọc bạc, vết cắt do nó gợi ra khó mà khép miệng.',imp:[[41,8],[25,10],[34,-8]]},   // sát thương, cấm hồi, đổi lại mất máu
 // Ống tên: thêm sát thương hoặc hiệu ứng cho mũi tên.
 {t:19,tier:0,stat:1,w:1,h:3,name:'Ống tre mũi sắt',desc:'Ống tre hun khói cắm đầy tên gỗ gắn đầu sắt rèn thô, nặng vừa tay bắn gần.',imp:[[31,5]]},                   // tên thường: công vật lý
 {t:19,tier:3,stat:1,w:1,h:3,name:'Bao da tên ngạnh',desc:'Bao da bò đựng mũi tên có ngạnh quặp ngược, cắm vào thịt rút ra là rách toạc.',imp:[[31,7],[25,8]]},            // tên ngạnh: cấm hồi
 {t:19,tier:6,stat:1,w:1,h:3,name:'Túi lông én',desc:'Túi da dê mềm cắm toàn tên thân mảnh gắn lông én, rút khỏi túi nhẹ bẫng mà bay cực hiểm.',imp:[[32,4],[22,5]]},            // tên nhẹ: chí mạng, tốc đánh
 {t:19,tier:9,stat:1,w:1,h:3,name:'Hộp đồng tên thép',desc:'Hộp đồng nặng trĩu chứa toàn mũi tên thép đặc, giương dây mất sức nhưng xuyên thủng cả giáp dày.',imp:[[31,12],[14,8],[1,-4]]}     // tên nặng: công, xuyên kháng, đổi lại chậm tay
]

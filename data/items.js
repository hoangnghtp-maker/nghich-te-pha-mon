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

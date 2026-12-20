const clues=[
 'Bên Liễu Bi, một ống đồng gọi người bằng giọng thân quen. Vệt sáng dưới bia chảy về bãi sắt.',
 'Lệnh áp giải người tới Thiết Miêu Than có hình đầu trâu. Danh sách ghi tên từng đôi một.',
 'Lõi đầu đã vỡ. Cạnh tên Túc là một ô trống đề hai chữ “đứa em”.',
 'Ống dưới đầm dẫn tiếng người đến những chiếc thuyền trống. Một bé gái đã cào chữ “cứu” vào mạn thuyền.',
 'Lõi thứ hai tắt. Dấu cơm cháy trên thuyền dẫn tới Triều Khẩu.',
 'Lõi thứ ba vỡ. Xe đưa A Lý, đứa bé lĩnh cơm, đã đi Thái Dương Thị.',
 'Trên cát chỉ có dấu chân người đi tới giếng. Vết bánh xe từ giếng đi ra lại lún sâu hơn.',
 'Lính săn người thả ống gọi xuống Khô Tỉnh. Có người nghe con mình khóc dưới đáy.',
 'Lõi thứ tư ngừng nuôi ổ trứng. A Lý từng bị áp giải qua đây, cổ đeo ống ghi tên Túc.',
 'Sau cờ săn người là một hàng móc treo ống, mỗi móc ghi tên một người đã chết.',
 'Lõi thứ năm vỡ. Kỵ sĩ dùng tiếng người thân để dụ dân tự chui vào xe.',
 'Lõi thứ sáu đã tắt. Một giọng nói có thể sao ra nhiều ống từ cùng một khuôn ở Vân Lô.',
 'Khói lò phụ có mùi sáp đen. Trong sáp có vết hằn như những đường chỉ tay.',
 'Một chuyến quặng từ Hắc Thán Quật đã được đóng dấu “giữ tiếng”.',
 'Xích Chú Sư dùng đá ngậm ngoại lực để giữ lại từng mẩu ký ức của người chết.',
 'Thợ trốn ở Hỏa Uyên nhận ra giọng Túc. Họ từng đúc một ống như thế cho Ôn Trầm.',
 'Bản vẽ cửa sau giúp Dị Quân chiếm xưởng có chữ của Ôn Lam.',
 'Lõi thứ bảy vỡ. Ôn Lam thú nhận đã đưa cha bản vẽ vì ông hứa cứu chị Miên.',
 'Thẻ của A Lý dạt vào Tinh Sa Than. Dưới lớp bùn còn vết giày dẫn ra Diêm Kiều.',
 'Đội canh đã rút. Trấn Đê Long còn bám dưới nhịp cầu gãy.',
 'Diêm Kiều thông đường. Người dưới hầm gõ vào ống dẫn để cầu cứu.',
 'A Lý ở trong lồng sát cửa nước. Nước đang dâng.',
 'Lõi thứ tám vỡ. A Lý bị ép dùng giọng Túc dụ ngươi vào tròng. Em chia cơm cho cả lồng, chỉ giữ lại miếng cháy cho ngươi.',
 'Ôn Trầm chết bên lõi thứ chín. Dị Quân mượn giọng Ôn Miên để lừa ông giữ cổng. Khe nứt vẫn mở.',
 'Tấm vé của Độ Phu còn nguyên. Có người thấy lão ở cọc ngoài dòng.',
 'Cuối tờ lệnh có chữ ký Ôn Trầm.',
 'Bức thư ghi đường áp tải dân ra khỏi đầm.',
 'Lối sang miền cát đi qua trạm nước.',
 'Đoàn áp tải lĩnh nước hai lượt, lấy cả phần của dân.',
 'Tên Ôn Lam có trong sổ giao hàng.',
 'Quân canh nhận tiền cho xe qua đèo mà không khám.',
 'Ôn Trầm đứng tên đặt những bộ phận này.',
 'Giấy Tín Sứ mang theo ghi rõ người ký lệnh ở xưởng.',
 'Đá dẫn ngoại lực được lấy từ sâu trong mỏ.',
 'Ôn Miên viết bức thư này trước khi mất, từ đợt khe nứt đầu tiên.',
 'Sơ đồ có cả ống dẫn và khớp nối lõi.',
 'Chìa khóa mở được cửa phụ cho dân chạy khỏi đê.',
 'Trên thẻ còn tên mấy nhà Tạ Hải đang tìm.',
 'Ôn Miên từng viết thư khuyên cha dừng lại.',
 'Khớp nối yếu nhất nằm dưới chân bệ lõi.'
]
const choices=[
 ['Thuê đò cứu Độ Phu','Giữ bạc mua thuốc','Lão Độ Phu chống sào trở lại, đón từng nhà qua đê.','Bến vắng người chèo. Dân chờ đò phải đi vòng đường bộ.'],
 ['Chia nước','Bán nước','Đoàn xe quay lại, trên xe đầy lương.','Giếng trơ đáy. Đoàn xe mỗi người một ngả.'],
 ['Để Tín Sứ làm chứng','Tịch thu tiền công','Tín Sứ đứng ra làm chứng cho Ôn Lam.','Ôn Lam kể hết, người nghe vẫn lắc đầu.'],
 ['Mở cửa đê miễn phí','Thu phí qua đê','Đèn lại sáng dưới từng mái ngói.','Nhà không đủ bạc phải căng lều ngủ trên mặt đê.']
]
const dilemmas=[
 'Tử Vân trải tấm vé ướt bên túi bạc. “Có người thấy lão Độ Phu bám cọc ngoài dòng. Bạc thuê đò cứu lão là tiền thuốc tuần này. Nếu giữ lại, tiền công hộ tống thuốc thuộc về tiền bối.”',
 'Ngọc Tàm dốc vò nước cuối cùng vào chum. “Chia đều, đoàn xe còn đi được tới trạm. Bán đi, ta đủ tiền mua khiên và trả công cho khách. Mấy nhà tay trắng kia sẽ phải quay về.”',
 'Tín Sứ xin giữ tiền công nuôi mẹ, đổi lại hắn sẽ ra làm chứng. Xích Đồng đặt túi bạc lên bàn. “Tịch thu thì có tiền trả người gác xưởng, cả phần của các hạ. Nhưng hắn sẽ câm như hến.”',
 'Văn Sử tra chìa vào ổ. “Thu phí thì đủ tiền mua cọc chống đê và trả công cho các hạ. Mà trời sắp mưa to, mấy nhà đứng ngoài kia lấy đâu ra tiền?”'
]
function choiceNote(i){
 if(i===0)return leadOf(p)?.note||''
 const a=(i-24)/4,v=p.choices[a]
 return Number.isInteger(a)&&a>=0&&v!=null?choices[a][v]+' • '+choices[a][v+2]:''
}
const evidence=split('Vé đò của Độ Phu|Lệnh thu vật liệu|Thư của dân bị bắt|Bản đồ tuyến xe|Sổ chia nước|Dấu giao hàng của Ôn Lam|Chứng từ mua chuộc lính|Đơn đặt hàng của Ôn Trầm|Lời khai của Tín Sứ|Mẫu đá trong mỏ|Thư cũ của Ôn Miên|Bản vẽ ống dẫn|Chìa khóa cửa phụ|Thẻ của dân bị bắt|Thư gửi cha|Bản vẽ lõi cuối')
const questTitles=[
 'Liễu Bi Dạ Ngữ','Lô Lâm Truy Tích','Đồng Ngưu Trấn Than','Tang Trạch Không Chu','Ngư Lão Dẫn Hồn','Triều Khẩu Tuyệt Lộ',
 'Hoang Doanh Xa Tích','Hoàng Sa Liệp Trận','Khô Tỉnh Trùng Sào','Vong Giả Kỳ','Manh Kỵ Thính Phong','Sa Điện Dư Âm',
 'Hắc Lạp Chỉ Ngân','Mật Vận','Tàng Thanh Thạch','Hỏa Uyên Cố Âm','Tam Khuyển Thủ Quan','Thiên Công Tội Thư',
 'Tinh Sa Mộc Bài','Diêm Kiều Thất Thủ','Trấn Đê Long','Địa Cung Tù Lung','Điểm Thi Đài','Phụ Nữ Quyết Biệt',
 'Thất Tung Độ Phu','Thu Thiết Lệnh','Tù Nhân Gia Thư','Mật Đạo Đồ',
 'Phân Thủy Lục','Ôn Lam Thủ Ấn','Thủ Quan Hối Chứng','Mật Lệnh Vân Lô',
 'Tín Sứ Chứng Ngôn','Hắc Thán Khoáng Thạch','Ôn Miên Di Thư','Dẫn Khí Đồ',
 'Thủy Quan Mật Thược','Lưu Dân Danh Tịch','Ký Phụ Thư','Chung Hạch Đồ'
]
const quests=seq(40,i=>{
 const side=i>=24,a=side?Math.floor((i-24)/4):Math.floor(i/6),j=side?i%4:i%6,z=side?j+1:[1,1,2,3,3,4][j],m=a*5+z
 const task=side?'rương':['tìm','săn','trùm','tìm','trùm','trùm'][j]
 const place=maps[m],objective=side?'Mở hòm ở '+place.name+' • '+evidence[i-24]:
  task==='tìm'?'Khảo sát '+place.point+' ở '+place.name:task==='săn'?'Dẹp lính tại '+place.name:'Hạ '+foes[place.boss].name+' ở '+place.name
 return {id:'q'+i,i,a,m,side,task,npc:'n'+(a*8+(side?7:0)),pre:side?(a?a*6-1:null):i?i-1:null,name:questTitles[i],objective,text:clues[i],xp:35+maps[m].level*8,gold:45+5*z}
})

const dockJobs={
 2:'Ta nhìn sót một dòng trên tờ lệnh. Ngươi có muốn xem tên ai được viết cạnh tên anh Túc không?',
 3:'Đầm Tang Trạch vừa dạt về ba chiếc thuyền trống. Ngồi tận bờ vẫn nghe tiếng người trong khoang.',
 4:'Mấy chiếc thuyền đó chung một sợi dây. Đầu kia nằm trong tay Hư Linh Ngư Lão.',
 5:'Có người thấy bọn áp giải đẩy một đứa bé lên xe ở Triều Khẩu. Chúng sắp rời bến rồi.',
 25:'Trong lệnh thu sắt có một chữ ký tiểu đệ nhìn quen lắm. Phải lấy được bản gốc mới dám nói.',
 26:'Bác ấy đứng ngoài hiên từ sáng để đợi thư con trai ở Tang Trạch. Tiền bối qua đó được không?',
 27:'Bản đồ đường qua trạm nước rách mất một góc. Tiểu đệ muốn xin tiền bối tìm một bản khác ở Triều Khẩu.'
}

const clues=[
 'Ta thấy xác dân bị kéo vào lau. Độc Giác xé toán lính cạnh Liễu Bi; ta phải lẩn xuống bùn.',
 'Ta dẹp đàn quái chặn lối dân chạy. Dưới chân chúng là dấu móng từ bãi sắt.',
 'Ta phá lõi thứ nhất dưới chân Đồng Ngưu. Cả ba phe kéo tới đòi lõi.',
 'Ta thấy thuyền chạy nạn bị đục đáy. Đỉnh Vũ nấp dưới khoang, lính Liệp Hồn Đường đang lùng hắn.',
 'Ta phá lõi thứ hai. Về bến, ta thấy thương hội mang giấy nợ gạo đến đòi kho thuốc.',
 'Ta phá lõi thứ ba. Khi ta còn chưa đứng dậy nổi, lính Liệp Hồn Đường đã áp sát.',
 'Ta tìm thấy doanh trại sập. Những xe nước còn nguyên phải qua hõm cát phía đông.',
 'Ta dẹp toán phục kích của Liệp Hồn Đường. Bánh xe nước sượt qua tên cắm trên cát.',
 'Ta phá lõi thứ tư trong ổ trứng. Về thành, ta nhận hai lời mời: một bàn hàng, một bàn rượu.',
 'Ta gặp Thanh Liên dưới toa xe lật. Vết sừng cày nát mui chỉ có thể là của Độc Giác.',
 'Ta phá lõi thứ năm. Cát bắt đầu lấp những vết vó của Manh Kỵ Sĩ.',
 'Ta phá lõi thứ sáu dưới ngai. Đao Liệp Hồn Đường va vào khiên thương hội ngay trước mặt ta.',
 'Ta lội qua sườn Hôi Khâu, thấy tro mới phủ lên xe quặng bỏ dở.',
 'Ta dọn lối kéo quặng. Trong tro còn dấu chân dẫn về Hắc Thán Quật.',
 'Ta hạ Xích Chú Sư. Người thợ cuối cùng thoát ra khi đá trên trần bắt đầu rơi.',
 'Ta tìm thấy toán thợ nấp dưới dốc Hỏa Uyên. Họ nghe quân Thiết Lang đi về phố rèn.',
 'Ta vừa hạ Tam Ngạc Khuyển thì thấy cờ Thiết Lang trên mái Vân Lô.',
 'Ta phá lõi thứ bảy. Trên đe còn thần binh Phá Môn đang rèn dở.',
 'Ta hạ Độc Giác. Trong bùn lộ ra chiếc sừng anh Túc từng chém gãy; ta đem nó theo.',
 'Ta mở đường qua bãi lầy. Trấn Đê Long vẫn quấn mình dưới nhịp cầu gãy.',
 'Ta hạ Trấn Đê Long. Bên kia cầu, nước đã tràn qua bậc thang xuống Địa Cung.',
 'Ta nghe người bị bắt đập xích vào song sát cửa nước. Nước đã ngập cổ chân họ.',
 'Ta phá lõi thứ tám. Đê vỡ; Vân Đằng ở lại giữ đường. Ta chỉ mang được kiếm ông về.',
 'Ta hạ Cừu Liệt và phá lõi thứ chín. Dưới cổng còn Dị Quân Sứ Giả.',
 'Ta nhặt được vé đò còn nguyên. Có người thấy Độ Phu bám cọc neo ngoài dòng.',
 'Ta lấy được lệnh trưng lúa mang dấu riêng của Sát Bá.',
 'Ta tìm được thư của người bị bắt làm phu. Cuối thư hắn dặn nhà đừng ra bến đón.',
 'Ta tìm được tuyến chở hàng của thương hội. Đường qua miền cát có một trạm nước.',
 'Ta thấy sổ nước chỉ còn đủ chia cho đoàn xe đi một chiều.',
 'Ta lấy được thẻ thế chân mà thương hội phát cho người chở nước.',
 'Ta tìm thấy khoản bạc trả lính đèo để xe qua mà không bị khám.',
 'Ta lấy được khế mua nước ghi tên từng xe, kể cả xe chạy ban đêm.',
 'Ta gặp người thợ bỏ thương hội. Hắn sẽ khai chuyện bán đao nếu được giữ tiền nuôi mẹ.',
 'Ta mang về mẫu quặng từ vỉa sâu trong Hắc Thán Quật.',
 'Ta tìm được biên nhận lô đao cuối cùng chuyển qua Hỏa Uyên.',
 'Ta lấy được bản vẽ cửa xưởng. Cửa hậu mở thẳng ra đường chở than.',
 'Ta tìm được chìa khóa cửa phụ để đưa dân qua đê.',
 'Ta nhặt được thẻ của mấy nhà Tạ Hải đang tìm.',
 'Ta tìm được thư báo nước dâng, viết vội trên mặt sau phiếu lương.',
 'Ta xem bản vẽ bệ lõi. Khớp yếu nhất nằm sát chân bệ.'
]
const choices=[
 ['Thuê đò cứu Độ Phu','Giữ bạc mua thuốc','Ta thấy lão Độ Phu trở lại chống sào, đón từng nhà qua đê.','Ta thấy dân chờ đò phải đi vòng đường bộ.'],
 ['Chia nước','Bán nước','Ta đón đoàn xe trở về, trên xe đầy lương.','Ta nhìn đoàn xe tản đi. Giếng đã trơ đáy.'],
 ['Để người thợ làm chứng','Tịch thu tiền công','Ta nghe người thợ khai rõ ngày thương hội giao đao.','Ta thấy hắn bỏ phố; không còn ai chịu khai về lô đao.'],
 ['Mở cửa đê miễn phí','Thu phí qua đê','Ta thấy đèn lại sáng dưới từng mái ngói.','Ta gặp mấy nhà không đủ bạc căng lều trên mặt đê.']
]
const dilemmas=[
 'Ta thấy Tử Vân trải vé đò ướt bên túi bạc. “Có người thấy lão Độ Phu bám cọc ngoài dòng. Bạc thuê đò là tiền thuốc tuần này. Nếu giữ bạc, tiền công hộ tống thuốc thuộc về tiền bối.”',
 'Ta nhìn Ngọc Tàm dốc vò nước cuối cùng vào chum. “Chia đều, đoàn xe đi được tới trạm. Bán thì đủ tiền mua khiên và trả công cho khách. Mấy nhà tay trắng sẽ phải quay về.”',
 'Ta nghe người thợ xin giữ tiền công nuôi mẹ, đổi lại hắn sẽ khai chuyện thương hội bán đao cho Liệp Hồn Đường. Xích Đồng đặt túi bạc lên bàn. “Tịch thu thì đủ trả người gác xưởng, cả phần của các hạ. Nhưng hắn sẽ không khai.”',
 'Ta nghe ổ khóa cựa khi Văn Sử tra chìa. “Thu phí thì đủ tiền mua cọc chống đê và trả công cho các hạ. Mà trời sắp mưa to, mấy nhà ngoài kia lấy đâu ra tiền?”'
]
function choiceNote(i){
 if(i===0)return leadOf(p)?.note||''
 const a=(i-24)/4,v=p.choices[a]
 return Number.isInteger(a)&&a>=0&&v!=null?choices[a][v]+' • '+choices[a][v+2]:''
}
const evidence=split('Vé đò của Độ Phu|Lệnh trưng lúa|Thư của dân bị bắt|Bản đồ tuyến xe|Sổ chia nước|Thẻ chở nước|Chứng từ mua chuộc lính|Khế mua nước|Lời khai của thợ rèn|Mẫu đá trong mỏ|Biên nhận lô đao|Bản vẽ cửa xưởng|Chìa khóa cửa phụ|Thẻ của dân bị bắt|Thư báo nước dâng|Bản vẽ lõi cuối')
const questTitles=[
 'Liễu Bi Huyết Tích',
 'Lô Lâm Tiễu Quái',
 'Đồng Ngưu Trấn Than',
 'Tang Trạch Phúc Chu',
 'Ngư Lão Trấn Trạch',
 'Triều Khẩu Đoạt Hạch',
 'Hoang Doanh Thủy Vận',
 'Hoàng Sa Phục Kích',
 'Khô Tỉnh Trùng Sào',
 'Cẩm Lĩnh Phúc Xa',
 'Manh Kỵ Thính Phong',
 'Sa Điện Tranh Hạch',
 'Hôi Khâu Khoáng Tích',
 'Khai Sơn Lộ',
 'Hắc Thán Xích Chú',
 'Hỏa Uyên Tầm Công',
 'Tam Khuyển Thủ Quan',
 'Thiên Công Phá Môn',
 'Tinh Sa Độc Giác',
 'Diêm Kiều Thất Thủ',
 'Trấn Đê Long',
 'Địa Cung Tù Lung',
 'Điểm Thi Đài',
 'Khai Môn Quyết Chiến',
 'Thất Tung Độ Phu',
 'Trưng Lương Lệnh',
 'Phu Dịch Gia Thư',
 'Thương Lộ Đồ',
 'Phân Thủy Lục',
 'Thủy Vận Bài',
 'Thủ Quan Hối Chứng',
 'Thủy Vận Khế',
 'Ly Hội Chứng Ngôn',
 'Hắc Thán Khoáng Thạch',
 'Hỏa Uyên Binh Khế',
 'Hậu Môn Đồ',
 'Thủy Quan Mật Thược',
 'Lưu Dân Danh Tịch',
 'Thủy Hoạn Thư',
 'Chung Hạch Đồ'
]
const quests=seq(40,i=>{
 const side=i>=24,a=side?Math.floor((i-24)/4):Math.floor(i/6),j=side?i%4:i%6,z=side?j+1:[1,1,2,3,3,4][j],m=a*5+z
 const task=side?'rương':['tìm','săn','trùm','tìm','trùm','trùm'][j]
 const place=maps[m],objective=side?'Mở hòm ở '+place.name+' • '+evidence[i-24]:
  task==='tìm'?'Khảo sát '+place.point+' ở '+place.name:task==='săn'?(i===7?'Dẹp toán phục kích tại ':'Dẹp quái tại ')+place.name:'Hạ '+foes[place.boss].name+' ở '+place.name
 return {id:'q'+i,i,a,m,side,task,npc:'n'+(a*8+(side?7:0)),pre:side?(a?a*6-1:null):i?i-1:null,name:questTitles[i],objective,text:clues[i],xp:35+maps[m].level*8,gold:45+5*z}
})

const dockJobs={
 2:'Ở bãi sắt có con trâu giáp đồng. Ta thấy cả đàn quái dạt ra khi nó cúi sừng, để lộ chân tháp.',
 3:'Ta vừa đếm được ba mũi thuyền chìm ngoài Tang Trạch. Chúng chở dân rời bến sáng nay.',
 4:'Ta theo dây neo của chiếc thuyền cuối tới một vũng sâu. Hư Linh Ngư Lão giữ lối xuống chân tháp.',
 5:'Ta thấy Á Kình quẫy đuôi ngoài cồn Triều Khẩu. Đừng để nước ép ngươi tới sát cọc neo.',
 25:'Tiểu đệ muốn tìm bản lệnh Sát Bá đem ra trước cửa kho lúa. Có giấy trong tay, người giữ kho mới dám khai.',
 26:'Bác ấy đứng ngoài hiên từ sáng để đợi thư con trai ở Tang Trạch. Tiền bối qua đó được không?',
 27:'Bản đồ đường qua trạm nước rách mất một góc. Tiểu đệ muốn xin tiền bối tìm một bản khác ở Triều Khẩu.'
}

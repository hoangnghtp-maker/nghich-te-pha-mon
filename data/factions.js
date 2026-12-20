const factionHouses={
 minh:{name:'Đồng Tế Minh',leader:'Vân Đằng',color:'#7fbd93',shop:'Thiện Tế Quán',rates:[1,.9,.8],ranks:['Tân binh','Hương binh','Đội trưởng']},
 liep:{name:'Liệp Hồn Đường',leader:'Cừu Liệt',color:'#d67f72',shop:'Liệp Hồn Thị',rates:[1.4,1.25,1.1],ranks:['Lâu la','Đao thủ','Đầu mục']},
 kim:{name:'Kim Hành Thương Hội',leader:'Kim Bát Nương',color:'#d5ae5e',shop:'Kim Hành Các',rates:[1.3,1,.85],ranks:['Phu xe','Tiêu sư','Tiêu đầu']}
}
const factionRelations=['Thù','Lạnh','Thường','Thân','Đồng minh']
const factionStanding=[
 ['minh','liep','Liệp Hồn Đường cướp lương của Đồng Tế Minh.'],
 ['minh','kim','Đồng Tế Minh mua thép chịu của Kim Hành Thương Hội.'],
 ['liep','kim','Thương hội mua lõi từ Liệp Hồn Đường, không hỏi nguồn.']
]
const factionEvents=[
 null,
 ['Đầu cầu','Nước đã đỏ khi ta chạy tới cầu. Anh Túc chém gãy một sừng con quái đầu đàn trước khi nó húc anh xuống sông. Ta vớt anh ở bãi lau; tay anh vẫn nắm chặt chuôi đao. Từ đó ta gọi nó là Độc Giác.'],
 ['Kho lúa','Ngày thứ năm, ba xe lúa lăn khỏi kho chung. Đao thủ Liệp Hồn Đường đi hai bên xe. Vân Đằng đặt tay lên chuôi kiếm rồi buông; người giữ kho chỉ còn một cánh tay lành.'],
 ['Vết sừng gãy','Ở Lô Hoa Lâm, một toán lính ngã rạp giữa lau. Con quái ngoảnh lại. Chỗ sừng gãy còn trắng, nhưng cổ nó đã dày gấp đôi đêm ở đầu cầu.'],
 ['Lõi đầu tiên','Dưới chân tháp gãy, ta nhấc lõi còn ấm khỏi bụi vôi. Người của ba phe cùng tới. Một bên mang gạo cứu dân, một bên đặt đao lên đá, bên còn lại mở hòm bạc. Cả ba đều mời ta về dưới cờ họ.'],
 ['Món nợ gạo','Lúc ta đem lõi thứ hai về, người đòi nợ đã niêm cửa kho thuốc. Ôn Lam xếp những bọc thuốc còn sót lên thềm. Chừng ấy chỉ đủ phát hết buổi sáng.'],
 ['Kẻ bỏ phe','Đỉnh Vũ bò lên từ mạn thuyền lật, áo dính máu ở sườn. Hắn bẻ thẻ Liệp Hồn Đường làm đôi. Tiếng gọi bắt người vọng qua bãi sình.'],
 ['Trận kiệt sức','Á Kình vừa chìm, ta còn chống vũ khí để đứng. Một hàng đao thủ đã chặn lối về. Mũi đao đầu hàng chỉ thẳng vào lõi trong tay ta.'],
 ['Giá nước','Ở Thái Dương Thị, gàu nước phải đi qua cân đồng. Người giữ cân xem thẻ của ta rồi mới đọc giá. Ngoài hàng, một bà lão dốc cả túi vẫn không đủ tiền mua nửa gàu.'],
 ['Đoàn nước','Bánh xe chở nước lún tới trục ở Hổ Phách Khâu. Lúc ta xuống đẩy, giẻ đỏ nhô lên sau triền cát. Đám phục kích chĩa tên vào chum, không chĩa vào người.'],
 ['Ghế khách khanh','Kim Bát Nương dành cho ta chiếc ghế bên sổ hàng. Mụ lật trang có dấu triện đỏ, đẩy sang một vận đơn. Hàng đến nơi thì kho hiếm mở cửa.'],
 ['Rượu của Cừu Liệt','Cừu Liệt rót hai chén, kê bản đồ dưới vò rượu. Ngón tay hắn đè lên đường vào Hoàng Sa Điện. Một kiện binh khí đã để sẵn cạnh ghế trống.'],
 ['Khách điếm nửa đêm','Ta giật mình vì tiếng then gỗ rơi. Giáp còn vắt trên vách, túi thuốc dưới gối. Ba lưỡi dao đã ló qua màn.'],
 ['Vết thương','Ôn Lam thay băng cho ta dưới ngọn đèn cạn dầu. Nàng kể nhà mình từng phơi lá thuốc trên mái thấp. Đêm nước lên, nàng chỉ kịp vơ một nắm hạt giống.'],
 ['Đoàn xe mất tích','Nước trong chum cuối cùng đã rỉ hết. Ta thấy Thanh Liên kẹt dưới càng xe, một tay vẫn ôm vận đơn. Độc Giác đang lật từng cỗ xe ở phía trước.'],
 ['Nữ Đế sụp ngai','Ngai đá đổ xuống bậc cuối. Qua lớp bụi, ta thấy giáp đỏ Liệp Hồn Đường ép sát đoàn tiêu sư. Ghế trống chưa nguội, họ đã đánh nhau vì lõi.'],
 ['Lò của Lục Dung','Ở Vân Lô, lò đỏ suốt một dãy phố. Lục Dung chống kìm bên cửa, không nhận lõi của khách lạ. Qua vai hắn, ta thấy thợ cả đang tôi những thanh thép mua bằng bạc thương hội.'],
 ['Vân Lô thất thủ','Ta vừa rời Hỏa Uyên thì tro từ phố rèn đã tạt tới mặt. Thiết Lang đạp cửa lò. Tần Sa giữ ngõ với vài hương binh; lính thương hội kéo then, bỏ mặc hắn ngoài phố.'],
 ['Phá Môn','Trong Thiên Công Phường, ta tìm thấy một thần binh rèn dở. Phôi lấy từ lõi tháp; nắm lên vừa tay ta. Khi cửa lò bật mở, ta nghe tiếng ba toán người tới giành nó.'],
 ['Chính tay hắn','Vết chém bổ đôi cái đe. Ta lùi một bước mới thấy Cừu Liệt ở cửa lò. Hắn không đem theo quân.'],
 ['Lời hẹn bên lò','Ôn Lam hong dải băng trên miệng lò đã tắt. Nàng hỏi ta sau trận cuối có về bến cùng nàng không. Ngoài cửa, trời vừa đủ sáng để thấy tro rơi.'],
 ['Ngang tay','Vân Đằng tháo bao vải khỏi kiếm, vạch một đường ngang nền gạch. Ông đặt mũi kiếm qua vạch và chờ ta đứng đối diện. Đây không phải trận lấy mạng.'],
 ['Sừng gãy','Trên Tinh Sa Than, Độc Giác cúi đầu lấy đà. Ta nhận ra ngay vết đao của anh Túc. Lần này ta bước tới trước khi nó kịp lao.'],
 ['Đê vỡ','Vân Đằng giúi kiếm vào tay ta rồi ôm dây kéo cửa chắn. Nước cuốn cả lan can; ông vẫn ghì dây cho tới khi dân qua hết. Lúc Tạ Hải kéo ta lên bờ, chỗ ông đứng chỉ còn bọt trắng.'],
 ['Cừu Liệt bán đứng loài người','Trước Khai Môn Đài, ta thấy Cừu Liệt chỉ đường cho quân giữ cổng. Dị Quân để riêng cho hắn một bệ đặt lõi. Hắn quay lại, chừa một chỗ bên bệ.'],
 ['Khai Môn Đài','Cừu Liệt tuốt đao trước bậc đá cuối. Sau lưng hắn, khe nứt đã rộng bằng một cánh cổng. Muốn tới lõi, ta phải bước qua chỗ hắn đứng.'],
 ['Dị Quân Sứ Giả','Lõi thứ chín đã vỡ. Ta vừa rời đống đá thì Dị Quân Sứ Giả chen nửa thân qua cổng, móng cào bật từng viên đá lát. Ta quay lại.'],
 ['Kết','Cổng khép, quái trên đài thôi cựa. Lúc ta quay đi, một bàn tay lớn vẫn thò qua khe nứt, cào một rãnh sâu rồi mới rút. Dưới chân đài, người sống đã bắt đầu cắm cờ.'],
 ['Cứu người bị bắt','Ta lần theo vết xe đến chỗ địch giam người. Dây trói còn ướt. Đổi ca gác xong, chúng sẽ đưa tù đi.'],
 ['Di vật','Ta nhặt phần binh khí còn nguyên dưới bùn. Thép không nứt. Một người thợ có thể rèn lại nó.'],
 ['Người kế tục','Một người tìm tới lúc ta đang lau di vật. Kẻ đó đặt vũ khí xuống, đứng đợi ta nhìn lên rồi xin đi cùng.'],
 ['Nợ máu','Ta tìm được dấu giày cũ in trên đất mới. Kẻ đã ra tay vẫn còn qua đường này. Lần này ta sẽ đợi hắn.'],
 ['Kẻ đào ngũ','Ba người đến cửa trại lúc đổi gác. Họ tháo thẻ cũ, đặt xuống cạnh đống than, rồi xin một chỗ bên lò.']
]
const factionEndings={
 minh:'Đồng Tế Minh mở lại đường về bến. Ta thấy dân gánh gạo qua cầu mới; ngoài hai đầu cầu, lính phe khác đã dựng trạm.',
 liep:'Cờ Liệp Hồn Đường phủ kín các lối qua đê. Cừu Liệt đã chết, nhưng những đầu mục còn sống bắt đầu chia phần bằng đao.',
 kim:'Kim Hành Thương Hội mở kho và thuê người dựng chợ. Ta đi ngang ba cột thu phí mới trên con đường vừa sạch quái.',
 self:'Ta đưa người về doanh trại, dựng cổng bằng gỗ vớt dưới đê. Bên ngoài, sứ giả của ba phe đến gần như cùng lúc.'
}
const factionCast={
 n0:{name:'Ôn Lam',heir:'Bạch Chỉ',relic:'Tế Sinh Trâm'},
 n2:{name:'Đỉnh Vũ',heir:'Đỉnh Hành',relic:'Đoạn Nhạc Phủ'},
 n3:{name:'Thanh Liên',heir:'Liên Chi',relic:'Thanh Cương Kiếm'},
 n5:{name:'Huyền Mặc',heir:'Mặc Nghiễn',relic:'Huyền Tẫn Trượng'}
}
const factionWeapons=[
 ['u90','Phá Môn Chiến Phủ',1,'Hai má phủ ôm lõi tháp; lưỡi thép còn vệt búa ngang.'],
 ['u91','Phá Môn Pháp Trượng',4,'Lõi tháp nằm giữa hai ngàm đồng, giữ sáng tới cuối đêm.'],
 ['u92','Phá Môn Minh Trượng',5,'Một mảnh lõi đen lắp chìm vào đầu trượng, lạnh cả khi để cạnh lò.'],
 ['u93','Phá Môn Trọng Kiếm',0,'Sống kiếm còn nguyên đường gân của lõi, từ chuôi tới tận mũi.'],
 ['u94','Phá Môn Huyền Cung',6,'Hai cánh cung ghép từ thép mỏng, chốt dây đúc bằng lõi tháp.']
]
const factionKeepsakes=[
 ['u95','Vân Đằng Kiếm',0,'Nước sông rửa sạch vết máu trên chuôi kiếm. Vết mẻ ở đầu lưỡi vẫn còn.'],
 ['u96','Độc Giác Nha',3,'Ta mài phần sừng anh Túc chém gãy thành một lưỡi ngắn.'],
 ['u97','Tế Sinh Trâm',5,'Ôn Lam từng dùng cây trâm ghim các gói thuốc trên áo.'],
 ['u98','Đoạn Nhạc Phủ',1,'Đỉnh Vũ đã giũa dấu Liệp Hồn Đường khỏi má phủ.'],
 ['u99','Thanh Cương Kiếm',0,'Thanh Liên khắc chữ tín ở mặt trong của vành chắn tay.'],
 ['u100','Huyền Tẫn Trượng',4,'Mặt gỗ bị bào lõm ở đúng chỗ Huyền Mặc thường đặt tay.']
]
shelves[0][1]=uniques.slice()
for(const [id,name,t,flavor] of [...factionWeapons,...factionKeepsakes]){
 const sacred=factionWeapons.some(a=>a[0]===id)
 const base={...bases[176+t],id:'i'+bases.length,tier:12,lv:sacred?16:1,req:0,imp:[]}
 bases.push(base)
 const plus=sacred?[[41,48],[34,15],[35,15]]:[[41,10],[34,8]]
 uniques.push({id,name,base:base.id,flavor,plus,bonus:sacred?16:2,when:-1,reward:-1,
  rule:plus.map(([stat,value])=>modNames[stat]+' +'+value).join(' • ')})
}
// Giữ nguyên mã và hình của trùm cũ để bản lưu và dữ liệu rơi đồ tiếp tục dùng được.
foes.b11.name='Cừu Liệt'
const factionFoes={}
for(const [house,a] of Object.entries(factionHouses)){
 for(const [rank,name] of a.ranks.entries()){
  const id=house+rank
  factionFoes[id]={house,rank,art:['e4','e12','e20'][rank]}
  foes[id]={...monsters[[4,12,20][rank]],id,name,brain:0}
 }
}
for(const [id,name,house,art,rank] of [
 ['thiet_lang','Thiết Lang','liep','b21',3],
 ['sat_ba','Sát Bá','liep','e28',3],
 ['anh_that','Ảnh Thất','liep','e36',3],
 ['hac_tieu','Hắc Tiêu','kim','e44',3],
 ['van_dang','Vân Đằng','minh','n6',3],
 ['doc_giac','Độc Giác',null,'e1',4],
 ['b11','Cừu Liệt','liep','b11',4]
]){
 factionFoes[id]={house,rank,art}
 if(id!=='b11')foes[id]={...monsters[id==='doc_giac'?1:20],id,name,brain:0}
}

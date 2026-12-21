const factionHouses={
 minh:{name:'Đồng Tế Minh',leader:'Vân Đằng',color:'#7fbd93',shop:'Thiện Tế Quán',rates:[1,.9,.8],ranks:['Tân binh','Hương binh','Đội trưởng']},
 liep:{name:'Liệp Hồn Đường',leader:'Cừu Liệt',color:'#d67f72',shop:'Liệp Hồn Thị',rates:[1.4,1.25,1.1],ranks:['Lâu la','Đao thủ','Đầu mục']},
 kim:{name:'Kim Hành Thương Hội',leader:'Kim Bát Nương',color:'#d5ae5e',shop:'Kim Hành Các',rates:[1.3,1,.85],ranks:['Phu xe','Tiêu sư','Tiêu đầu']}
}
const factionRelations=['Thù địch','Không ưa','Bình thường','Thân thiện','Đồng minh']
const factionStanding=[
 ['minh','liep','Liệp Hồn Đường cướp lương của Đồng Tế Minh.'],
 ['minh','kim','Đồng Tế Minh mua thép của Kim Hành Thương Hội nhưng chưa trả tiền.'],
 ['liep','kim','Thương hội mua lõi của Liệp Hồn Đường mà không hỏi chúng lấy ở đâu.']
]
const factionEvents=[
 null,
 ['Đầu cầu','Nước đã đỏ khi ta chạy tới cầu. Anh Túc chém gãy một sừng con quái đầu đàn trước khi nó húc anh xuống sông. Ta vớt anh ở bãi lau; tay anh vẫn nắm chặt chuôi đao. Từ đó ta gọi nó là Độc Giác.'],
 ['Kho lúa','Ba xe lúa đã qua cổng kho. Chiếc xe cuối có một bánh bị lún ở dốc. Sát Bá nhảy xuống, chĩa đao về phía ta và đám phu ngừng đẩy xe.'],
 ['Vết sừng gãy','Ở Lô Hoa Lâm, ta thấy cả toán lính nằm giữa rừng lau. Con quái ngoảnh lại. Ta nhận ra cái sừng bị chém gãy ở đầu cầu, nhưng cổ nó giờ to gấp đôi.'],
 ['Lõi đầu tiên','Ta nhặt cái lõi còn ấm dưới chân tháp đổ. Người của ba phe cùng tới. Đồng Tế Minh mang gạo cứu dân, Liệp Hồn Đường đặt đao lên đá, còn Kim Hành Thương Hội mở hòm bạc. Cả ba đều mời ta gia nhập phe mình.'],
 ['Món nợ gạo','Lúc ta đem lõi thứ hai về, người của thương hội đã dán giấy niêm phong cửa kho thuốc để đòi nợ gạo. Ôn Lam xếp những bọc thuốc còn sót lên thềm. Số thuốc đó chỉ đủ phát trong buổi sáng.'],
 ['Kẻ bỏ phe','Đỉnh Vũ bò lên từ mạn thuyền lật, áo dính máu ở sườn. Hắn bẻ thẻ Liệp Hồn Đường làm đôi. Ta nghe lính gọi nhau đi bắt hắn bên kia bãi bùn.'],
 ['Trận kiệt sức','Á Kình vừa chìm, ta phải chống vũ khí mới đứng được. Lính Liệp Hồn Đường đã chặn lối về. Tên đứng đầu chĩa đao vào cái lõi trong tay ta.'],
 ['Giá nước','Ở Thái Dương Thị, người bán cân từng gàu nước bằng cân đồng. Người giữ cân xem thẻ của ta rồi mới báo giá. Một bà lão đứng chờ dốc cả túi tiền mà vẫn không mua nổi nửa gàu.'],
 ['Đoàn nước','Bánh xe chở nước lún tới trục ở Hổ Phách Khâu. Lúc ta xuống đẩy xe, ta thấy mấy tên quấn khăn đỏ ngóc đầu sau đồi cát. Bọn chúng nhắm bắn vào chum nước chứ không nhắm vào người.'],
 ['Lời mời của Kim Bát Nương','Kim Bát Nương mời ta vào làm khách khanh cho hội, tức là người ngoài được hội trả tiền thuê đánh giúp. Bà ta mở sổ rồi đưa ta giấy giao hàng có đóng dấu đỏ. Nếu ta đưa hàng tới nơi, bà ta sẽ cho ta mua đồ hiếm trong kho.'],
 ['Rượu của Cừu Liệt','Cừu Liệt rót hai chén rồi lấy vò rượu chặn góc bản đồ. Hắn đặt tay lên lối vào Hoàng Sa Điện. Hắn đã để sẵn một kiện vũ khí cạnh ghế cho ta.'],
 ['Khách điếm nửa đêm','Ta giật mình vì tiếng then cửa rơi xuống đất. Ta còn chưa kịp lấy giáp trên vách hay túi thuốc dưới gối. Ba tên cầm dao đã vén màn giường.'],
 ['Vết thương','Ôn Lam thay băng cho ta bên ngọn đèn sắp tắt. Nàng kể người nhà thường phơi lá thuốc trên mái. Đêm quái tràn vào bến, nàng chỉ kịp vơ một nắm hạt giống.'],
 ['Đoàn xe mất tích','Nước trong chum cuối cùng đã rỉ hết. Ta thấy Thanh Liên kẹt dưới càng xe, một tay vẫn ôm giấy giao hàng. Độc Giác đang lật từng cỗ xe ở phía trước.'],
 ['Nữ Đế ngã khỏi ngai','Ngai đá đổ xuống bậc cuối. Qua lớp bụi, ta thấy lính Liệp Hồn Đường mặc giáp đỏ dồn người của thương hội vào một góc. Hoàng Sa Nữ Đế vừa ngã xuống mà bọn họ đã đánh nhau để giành lõi.'],
 ['Lò của Lục Dung','Ở Vân Lô, lò đỏ suốt một dãy phố. Lục Dung đặt mảnh lõi xuống và bảo phải có người của hội đứng ra bảo đảm thì nàng mới rèn. Sau lưng nàng, ta thấy thợ cả đang tôi những thanh thép mua bằng tiền của thương hội.'],
 ['Vân Lô thất thủ','Ta vừa đưa cáng Tần Sa qua cửa sau thì Thiết Lang kéo lính xuống phố. Vài hương binh vẫn kẹt bên lò. Lính thương hội đã khóa cửa kho nên ta phải giữ con ngõ để đưa người ra.'],
 ['Phá Môn','Lõi thứ bảy đã vỡ. Ta vừa nhấc Phá Môn khỏi đe thì Hắc Tiêu đứng chắn cửa lò. Hắn nhìn xuống tay ta và đưa tay ra hiệu cho lính chặn lối xe than.'],
 ['Cừu Liệt tự ra tay','Một nhát đao chém đôi cái đe. Ta lùi một bước mới thấy Cừu Liệt ở cửa lò. Hắn không đem theo quân.'],
 ['Lời hẹn bên lò','Ôn Lam hong dải băng trên miệng lò đã tắt. Nàng hỏi ta sau trận cuối có về bến cùng nàng không. Trời vừa sáng, ta đã thấy tro rơi ngoài cửa.'],
 ['Tỷ thí với Vân Đằng','Vân Đằng tháo bao vải khỏi kiếm rồi vạch một đường trên nền gạch. Ông đưa mũi kiếm qua vạch và đợi ta đứng đối diện. Ông chỉ muốn thử sức ta, không định giết ta.'],
 ['Sừng gãy','Trên Tinh Sa Than, Độc Giác cúi đầu lấy đà húc ta. Ta nhận ra ngay chỗ anh Túc chém gãy sừng nó. Lần này ta bước tới trước khi nó kịp lao.'],
 ['Đê vỡ','Tạ Hải gọi ta lên mặt đê. Dưới chỗ vỡ, nước đã phủ kín bậc đá nơi Vân Đằng ở lại. Ta lau bùn trên thanh kiếm ông ném sang rồi tra nó vào vỏ.'],
 ['Cừu Liệt bán đứng loài người','Trước Khai Môn Đài, ta thấy Cừu Liệt chỉ đường cho quân giữ cổng. Dị Quân đã dành cho hắn một bệ để đặt lõi tháp. Hắn quay lại rồi nhích sang một bên, ra hiệu cho ta đứng cạnh bệ.'],
 ['Khai Môn Đài','Cừu Liệt tuốt đao trước bậc đá cuối. Sau lưng hắn, khe nứt đã rộng bằng một cánh cổng. Muốn tới lõi, ta phải bước qua chỗ hắn đứng.'],
 ['Dị Quân Sứ Giả','Lõi thứ chín đã vỡ. Dị Quân Sứ Giả đứng ngay trước khe nứt. Sau lưng hắn, bàn tay khổng lồ siết lấy mép khe, làm những viên đá lát bật lên.'],
 ['Kết','Cổng Tinh Không đã mở và đứng yên trên đài. Ta bước qua mấy vết móng cào sâu trên đá. Dưới chân đài, những người sống sót đã bắt đầu cắm cờ.'],
 ['Cứu người bị bắt','Ta lần theo vết xe đến chỗ địch giam người. Ta thấy dây trói trên tay họ vẫn còn ướt. Đổi ca gác xong, chúng sẽ đưa tù đi.'],
 ['Di vật','Ta nhặt được một mảnh vũ khí còn nguyên dưới bùn. Miếng thép không bị nứt. Thợ rèn có thể dùng nó để rèn lại món vũ khí.'],
 ['Người kế tục','Một người tìm tới lúc ta đang lau di vật. Kẻ đó đặt vũ khí xuống, đứng đợi ta nhìn lên rồi xin đi cùng.'],
 ['Nợ máu','Ta thấy trên đất mềm có vết đế giày giống vết ta từng thấy ở chỗ đánh nhau. Kẻ đã ra tay vẫn còn qua đường này. Lần này ta sẽ đợi hắn.'],
 ['Kẻ đào ngũ','Ba người đến cửa trại lúc đổi gác. Họ tháo thẻ cũ, đặt xuống cạnh đống than, rồi xin một chỗ bên lò.']
]
const factionEndings={
 minh:'Đồng Tế Minh mở lại đường về bến. Ta thấy dân gánh gạo qua cầu mới; ngoài hai đầu cầu, lính phe khác đã dựng trạm.',
 liep:'Ta thấy Liệp Hồn Đường cắm cờ ở mọi lối qua đê. Cừu Liệt đã chết, nhưng những đầu mục còn sống đã rút đao đánh nhau để giành đất.',
 kim:'Kim Hành Thương Hội mở kho và thuê người dựng chợ. Ta đi qua ba chỗ thu phí mới trên con đường vừa dẹp hết quái.',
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
 const base={...bases[176+t],id:'i'+bases.length,tier:sacred?1:2,lv:sacred?16:1,req:0,imp:[],eventOnly:true}
 bases.push(base)
 const plus=sacred?[[41,15]]:[[41,10],[34,8]]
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

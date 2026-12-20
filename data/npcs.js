const jobs=split('Ủy Thác Sứ|Chưởng Quỹ|Thiết Tượng|Y Sư|Huyền Thương|Khố Quan|Đội Trưởng|Ký Sử Quan')
const npcs=split('Ôn Lam|Bắc Thần|Đỉnh Vũ|Thanh Liên|Tiêu Dật|Huyền Mặc|Vân Đằng|Tử Vân|Tần Sa|Nguyệt Quế|Đinh Cương|Thanh Trúc|Kha Lăng|Cẩm La|Hàn Đao|Ngọc Tàm|Lục Dung|Tán Diệp|Viêm Phong|Tử Y|Đào Quân|Mặc Nê|Lôi Chấn|Xích Đồng|Tạ Hải|Minh Châu|Thiết Sơn|Tố Nhu|Bạch Hạc|Thu Diệp|Vũ Hùng|Văn Sử').map((name,i)=>({id:'n'+i,i,name,act:Math.floor(i/8),job:jobs[i%8],look:split('tóc tết|mắt vàng|sẹo dài|mặt xăm|má hóp|tóc bạc|tai khuyết|da đồng')[i%8]+', '+split('khăn chàm|áo vàng|giáp son|áo tím')[Math.floor(i/8)],voice:split('Nói khẽ thôi.|Có lời thì kể.|Hỏi nhanh đi!|Bình tĩnh nào.|Đừng tin ai cả.|Ta nhớ từng nét.|Đứng thẳng lên.|Ngồi xuống đây.|Coi chừng cát lấp.|Trà còn nóng đấy.|Gõ một cái coi.|Nhấp từng ngụm.|Đoán giá đi.|Thắt lại cho chặt.|Theo vết chân ta.|Còn thiếu một phần.|Khói đổi mùi rồi.|Cân thử đã.|Đợi sắt ửng đào.|Chớ bóc vảy.|Cược một ván chăng?|Phủ vải lên.|Lùi khỏi miệng lò!|Chừa ta mẩu giấy.|Nước sát gối rồi.|Cứ ghi nợ.|Cọc còn chắc đấy.|Đưa tay chị xem.|Tùy duyên vậy.|Ai còn giữ thẻ?|Nhường đường trẻ nhỏ!|Đọc lại một lần.')[i]}))

const townAllegiances={
 n0:'Đồng Tế Minh',n6:'Đồng Tế Minh',n8:'Đồng Tế Minh',n11:'Đồng Tế Minh',
 n14:'Đồng Tế Minh',n22:'Đồng Tế Minh',n24:'Đồng Tế Minh',n27:'Đồng Tế Minh',n30:'Đồng Tế Minh',
 n1:'Kim Hành Thương Hội',n3:'Kim Hành Thương Hội',n4:'Kim Hành Thương Hội',n9:'Kim Hành Thương Hội',
 n12:'Kim Hành Thương Hội',n16:'Kim Hành Thương Hội',n17:'Kim Hành Thương Hội',n20:'Kim Hành Thương Hội',
 n25:'Kim Hành Thương Hội',n28:'Kim Hành Thương Hội'
}

function dockRelief(id,v){return id==='n6'&&v.quests[22]===3}
const dockReliefName='Lính giữ bến'
const dockReliefStory='Ta thấy một người lính giữ bến đứng cạnh giá giáo. Chiếc móc treo kiếm của Vân Đằng vẫn để trống.'

// Chuyện trong trấn trước và sau chặng chính, lời riêng khi hỏi thêm và khi đã tìm được chứng vật.
const townWords=[
 ['Ta mất cả nhà ở bến. Người còn sống thì đang đợi thuốc.','Đò cuối đã qua cửa sông. Ta còn phải đếm người xuống đò.','Thấy ai mắc lại trong lau thì gọi ta, đừng tự kéo họ qua bùn.','Người giữ kho nhận ra dấu Sát Bá. Cứ để ta đem lệnh sang đội canh.'],
 ['Muối bên hội phải cân từng nhúm. Ta bán hết cân này mới được lĩnh cân khác.','Có thuyền muối mới vào bến, lần này phu thuyền tự chọn giá công.','Cần dầu đèn thì cứ lấy, đừng mò mẫm trong tối.','Lệnh ấy có dấu móng sói của Sát Bá. Hắn ký nhận mà không trả bạc.'],
 ['Ta từng theo Liệp Hồn Đường. Chớ đứng gần cửa lúc ta nói chuyện đó.','Ta bắt đầu rèn lại lưỡi cày rồi.','Có người giấu thư trong cán dao. Đừng quẳng vào lò.','Thư này của một phu đắp trại. Bọn ta từng gác những người như hắn.'],
 ['Chuyến trước hội trả công áp tải bằng vải băng. Ta dùng hết từ đêm ở bến.','Ta vừa tháo băng cho người gác cuối cùng.','Đừng đổ nước bẩn vào thùng thuốc.','Bản đồ tuyến xe có đánh dấu giếng sạch. Ta biết chỗ lấy nước cho thuốc.'],
 ['Hội mua cả đai lưng người chết. Ta chỉ hỏi khóa còn lành không.','Sáng nay có người hỏi mua lược. Món ấy lâu rồi không ai cần.','Ngoài bãi có người vớt được sào gãy.','Tấm vé in bằng mực tàu, ngâm nước vẫn đọc được.'],
 ['Cửa kho đóng khi mặt trời lặn.','Còn hai người chưa đến nhận đồ.','Đừng đưa thẻ kho cho người lạ.','Ta nhận ra dấu Sát Bá. Hắn từng đóng dấu lên cả cửa kho.'],
 ['Đồng Tế Minh còn mười một tay cầm giáo. Ta không đem họ đổi lấy ba xe lúa.','Ta cắt một nửa đội gác sang hộ tống người về làng.','Ở đầu cầu có một bậc đá bị mẻ. Ra đêm thì tránh nó.','Có cả thư từ trại phu rồi ư? Ta cử người hỏi nhà hắn.'],
 ['Tiểu đệ chép đủ người ra cửa, thiếu mỗi người chịu báo lúc về.','Ta ghi nơi từng nhà dọn về ở sau trang người mất.','Tấm vé tháng này nhuộm xanh. Tìm được thì giữ sạch mặt vé.','Có chữ của lão Độ Phu rồi. Để tiểu đệ tìm người biết luồng.'],
 ['Ta đưa người Đồng Tế Minh đến giữ xe nước, không phải giữ sổ của hội.','Xe đã tới trạm. Ta đợi họ dỡ xong mới tháo giáp.','Qua hõm cát thì giãn hàng, chớ để tên xuyên hai người.','Sổ chỉ còn một lượt nước. Ta cho lính uống sau dân.'],
 ['Ta pha một ấm cho mười hai người. Tiền giếng còn đắt hơn tiền trà.','Thương hội hạ giá một gàu. Ta nấu được thêm ấm thứ hai.','Nước mới kéo lên còn cát. Khách đợi lá chìm hãy uống.','Thẻ xe nước đổi được một vò nhỏ. Khách cầm chắc, gió giật mất đấy.'],
 ['Rèn xong lấy gì tôi thép? Ta đổi cả bộ đục lấy nửa thùng nước.','Mẻ đầu có nước ta làm kéo. Cả phố mượn chung một cái cùn quá.','Cậu lính đèo vừa đặt bộ khóa đắt bằng năm tiền công.','Khó trách lính đèo vung tiền. Chìa ta rèn, ta nhớ từng cái.'],
 ['Đừng ngửa cổ uống một hơi. Người khát quá dễ nôn mất cả ngụm.','Ta có nước rửa băng rồi. Trẻ con được dùng trước người lớn.','Người thương hội hỏi mua thuốc rồi mới chịu bán nước cho ta.','Khế ghi đúng số vò. Ngươi nhớ đếm cả vò niêm kín ở đáy xe.'],
 ['Năm ngoái ta bán gương. Giờ món chạy nhất là nút vò.','Hội kéo ta sang chợ khác, nhưng ở đây còn người nợ tiền vò.','Ai bán nước mà không chịu uống trước, khách cứ đi thẳng.','Sổ này ghi đủ cả gàu thứ hai. Hiếm có người bán nước nào chịu tính như thế.'],
 ['Kho này không chứa người. Thấy kiện nào động đậy thì mở ngay.','Mấy nhà tới lấy đồ, nhường cả xe cho người chậm chân.','Dây chàm buộc hàng đã cân; dây đỏ là hàng chưa trả bạc.','Thẻ này thuộc xe mất ở Cẩm Lĩnh. Ta trả cọc cho nhà phu xe.'],
 ['Lính của minh gác đoàn nước. Tự ý thu của dân một đồng, ta cắt dây đai.','Ta cho dỡ chốt đèo. Một cậu lính ở lại tìm em, ta cho nó mượn ngựa.','Lính ta chỉ phát dây gai, không phát dây lụa.','Ta đọc danh sách rồi. Tự tay tháo phù hiệu mấy đứa mình dạy, khó thật.'],
 ['Sổ nước của ta thiếu hai trang. Dấu ta thì đóng đầy chợ.','Ta định nghỉ một ngày, ra giếng chờ một gàu cho riêng mình.','Khế phải đóng dấu từng vò. Một xe không thể ghi bằng một gạch.','Xe chạy đêm cũng có tên trong khế. Thế là tìm ra chỗ hụt nước.'],
 ['Lò này của hội. Đưa lõi sang thì phải có người bảo chứng.','Học việc đã về. Ta dạy nó dập lò trước khi dạy nhóm.','Có người bỏ việc ngay sau chuyến đao đi Hỏa Uyên.','Hắn khai đủ số đao. Sổ xưởng sẽ phải chép lại.'],
 ['Than phải cân ngay lúc dỡ. Cân muộn, khách lại trả tiền cho tro.','Hàng đầu tiên về là xe nồi thủng. Hội muốn cân bán sắt, ta đem vá.','Quặng Hắc Thán có mặt vỡ sáng bạc. Cầm găng kẻo đứt tay.','Mẫu này lấy ở vỉa sâu. Ta trả tiền người đào, không trả người đứng chỉ.'],
 ['Thợ lành nghề không ai nện mãi một chỗ. Nghe tiếng búa ấy mà ta ê cả tay.','Ta lại nghe búa gõ hụt. Học việc về rồi.','Ta khắc dấu ở chuôi từng thanh đao, không khắc ngoài hòm.','Biên nhận có sáu thanh. Ta đếm được tám dấu đe.'],
 ['Cởi găng ra. Người bỏng nặng đôi khi chẳng thấy đau.','Đủ thuốc rồi, thiếu người chịu ngồi yên cho ta thay băng.','Bị kẹp tay thì mở ngón từ ngoài vào. Chớ giật.','Cửa hậu có đủ rộng bê cáng không? Ta không muốn nghiêng người gãy xương.'],
 ['Làm cho hội, ta chỉ tính đúng giá sắt. Cược thì tính riêng.','Ta mất một mối hàng, được lại hai người ngồi uống cùng. Cũng đáng.','Người thợ ấy nhớ từng số trên biên lai dù không đọc được chữ.','Lời khai ghi giờ nào? Ta còn cả xấp biên lai.'],
 ['Ta phủ kho bằng vải ướt. Tro chui cả đường may.','Sáng nay ta dỡ vải, thấy chim sẻ làm tổ trong nếp gấp.','Quặng ngoài mỏ gửi về để riêng. Chớ đổ vào than.','Bảo thợ đem mẫu đá ra sân tách. Trong kho không có chỗ chạy nếu bụi bén lửa.'],
 ['Minh cử ta gác phố rèn. Đừng bước lên tấm sắt ấy, nó ăn cả đế giày.','Thợ về lấy đồ nghề. Ta mở cửa rồi mà chưa ai bước vào.','Đêm qua có xe đao qua chốt. Họ trả bạc cho người gác trước ta.','Giờ xe qua đúng với lúc ta thấy Thiết Lang ở dốc.'],
 ['Mực ở đây mau khô. Ta viết xong phải lau tro mới đọc được.','Ta chép tên thợ về, may là lần này một trang không đủ.','Thợ vẽ cửa có thói quen đánh dấu bản lề bằng hai nét.','Đúng cửa hậu rồi. Lối xe than đủ rộng để cáng người.'],
 ['Minh dồn người lên hết mặt đê. Ai qua nước thì nắm chắc dây.','Ta vừa cho gỡ dây chắn. Bàn tay vẫn hằn một vòng.','Ngoài cửa phụ có bà cụ chừa chỗ trong hàng cho chồng.','Chìa còn quay được là may. Bản lề dưới gỉ cả rồi.'],
 ['Nồi đầu nấu cho người vừa lên bờ. Khách chờ ta nhóm nồi thứ hai.','Hội tính sổ muối rồi. Chỗ muối ta cho bọn trẻ, cứ trừ vào tiền công.','Nghe gõ bát ngoài hiên thì gọi ta. Có người ngại xin cơm.','Thẻ nhà nào thì đọc cho ta, ta tính sẵn gạo cho họ.'],
 ['Chân cầu nứt dài. Nghe nước luồn vào đá ta không ngủ được.','Viên đá đầu tiên có người đặt lại rồi. Nó còn nhỏ hơn cái đục của ta.','Ta đóng thùng đinh đem ra đê, để ngoài cổng chứ chưa dỡ.','Thư báo nước dâng viết lúc còn đếm được bậc đá. Giờ mất dấu hết rồi.'],
 ['Người vừa vớt lên cứ gọi tên thật to. Để họ biết còn ở bên này.','Hôm nay ta băng tay người vá đê. May là toàn dằm gỗ.','Ta cần thêm băng ở chân bệ, người minh bị đá cứa nhiều quá.','Dưới chân bệ à? Ta dặn thợ lót da vào găng.'],
 ['Ta bán hết dây rồi, đến thắt lưng của phu hội cũng đem tết lại.','Chuyến sau ta chở vải khô. Trước lúc đi muốn ngồi nghe nước một lát.','Người có bạc cứ chen lên. Mưa có chừa nhà nào đâu.','Cửa ấy mở nặng như đẩy cả mặt đê. Tính công thì đếm người, đừng đếm lượt mở.'],
 ['Thẻ thất lạc treo bên trái, đồ người nhà gửi treo bên phải.','Còn đôi giày nhỏ. Đứa nhận lại lớn nhanh, xỏ chẳng vừa.','Nhặt được thẻ khoan rửa. Có khi tên viết bằng than.','Để ta luồn dây mới. Có người run tay lắm, cầm thẻ sẽ đánh rơi.'],
 ['Minh giữ hai mép đê. Ai bế trẻ nhỏ thì đi giữa hàng.','Bọn nhỏ chạy ngược lại cảm ơn, lính ta phải đuổi theo mãi.','Tuần đê nhặt được thư trong cống. Lần sau phát thư, ta cử người đi cùng.','Báo nước lên đúng một canh trước khi bậc cuối chìm. Ta chép lại giờ.'],
 ['Trẻ dưới đê đếm giỏi. Đêm nào cũng đếm số người còn thiếu trong nhà.','Đêm qua lão ngủ quên, đến sáng vẫn cầm bút.','Xây đê phải biết chỗ đặt viên đá đầu. Phá một thứ cũng vậy.','Hai nửa giấy khớp rồi. Lão cứ lo cả đoạn đê mọc trên nền rỗng.']
]
const remembered=[
 ['Lão Độ Phu đã chèo được ba chuyến. Chuyến nào lão cũng hỏi tiền bối về chưa.','Thuốc mua bằng bạc thuê đò đã hạ được cơn sốt. Tấm vé của lão Độ Phu, tiểu đệ vẫn giữ.'],
 ['Đoàn xe được chia nước đã trở lại. Nghe tiếng bao gạo rơi xuống sàn mà lòng ta nhẹ hẳn.','Bạc bán nước đổi được mấy tấm khiên. Người mẹ ở cuối hàng vẫn ngồi chờ mưa.'],
 ['Người thợ giữ lời. Hắn kể trước cả xưởng giờ giao đao và tên người nhận hàng.','Mất tiền công, người thợ bỏ phố. Mẹ hắn tới tìm, ta không biết chỉ bà đi đâu.'],
 ['Đêm mở cửa miễn phí, bà cụ cuối hàng vào được tận nhà con gái. Bà nhờ lão cảm ơn.','Hai hàng cọc chịu được đợt nước. Nhưng đêm thu phí, mấy nhà trên đê phải ngủ dưới bạt.']
]
function dockMemory(id){
 const lead=leadOf(p)
 if(lead&&p.quests[22]===3){
  if(id==='n7'&&p.choices[0]==null)return 'Bà Cúc đòi tiểu đệ ghi cả tên người bà dìu qua đê. Bà sợ nhà họ tới tìm mà không có trong sổ.'
 }
 if(dockRelief(id,p)){
  if(!lead)return 'Ta vừa thay phiên gác. Đội canh đang đếm người từ đê về để dọn chỗ ngủ trong kho.'
  return p.lead==='cart'?'Bà Cúc tự tay gạch tên mình khỏi sổ mất tích. Ta vừa xem lại sổ lúc đổi gác.':'Bà Cúc mặc áo lính cũ ra đê. Đội canh chúng ta còn tưởng bà đi thay phiên gác.'
 }
 if(id==='n7')return remembered[0][p.choices[0]]||lead?.scribe
 if(id==='n0'){
  if(p.quests[23]>=2)return 'Ta còn một túi băng khô. Trận này ngươi cứ mang hết theo.'
  if(p.quests[17]===3)return 'Sau trận ngoài lò, cậu đừng tự buộc băng nữa. Chỗ rách ở lưng, tay cậu không với tới.'
  if(p.quests[5]===3)return 'Cậu đi miền cát nhớ bọc thuốc hai lượt vải. Ta đã thấy cát lọt cả vào bình nút kín.'
  if(p.quests[0]===3&&lead)return p.lead==='cart'?'Ta đã dặn đội canh chừa một chỗ cho bà Cúc trên đò.':'Bà Cúc gửi ngươi nắm cơm. Bà dặn ăn đi cho nóng.'
 }
 if(id==='n6'&&lead)return p.lead==='cart'?'Sáu người ra khỏi bãi xe nhờ mấy dấu rạch của ngươi. Ta còn nợ ngươi một người.':'Bà Cúc vẫn nhớ lối qua doi bùn. Bà vẽ cho đội canh một đường tránh chỗ quái tụ.'
 if(id==='n3'&&p.choices[0]===1)return 'Chỗ thuốc mua bằng tiền thuê đò đã cứu cả dãy hiên. Ta vẫn để dành một gói cho lão Độ Phu.'
 if(id==='n5'&&p.quests[25]>=2)return 'Sát Bá đóng dấu lên lệnh trưng lúa. Ta đối được với dấu trên cửa kho rồi.'
}
function townLine(n,branch,done,found){
 if(dockRelief(n.id,p))return dockMemory(n.id)
 const t=townWords[n.i],lead=leadOf(p)
 if(branch===1)return t[Number(!!done)]
 if(branch===2)return found?t[3]:t[2]
 const memory=n.act===0?dockMemory(n.id):n.i%8===7?remembered[n.act][p.choices[n.act]]:null
 if(memory)return memory
 if(!done&&lead){
  if(n.i===8)return lead.sand
  if(n.i===16)return lead.forge
  if(n.i===24&&p.quests[22]!==3)return lead.levee
 }
 if(done)return t[1]
 return n.voice+' '+t[0]
}

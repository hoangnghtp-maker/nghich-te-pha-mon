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
 ['Hội bắt cân cả những nhúm muối nhỏ. Ta bán hết cân này mới được lấy cân khác.','Có thuyền chở muối mới vào bến, lần này phu thuyền tự quyết tiền công.','Cần dầu đèn thì cứ lấy, đừng mò mẫm trong tối.','Lệnh ấy có dấu móng sói của Sát Bá. Hắn ký nhận mà không trả bạc.'],
 ['Ta từng theo Liệp Hồn Đường. Ngươi tránh xa cửa ra, ta không muốn người ngoài nghe chuyện này.','Ta bắt đầu rèn lại lưỡi cày rồi.','Có người giấu thư trong cán dao. Đừng quẳng con dao vào lò.','Thư này của một người bị bắt đi đắp trại. Hồi trước bọn ta từng canh những người như hắn.'],
 ['Chuyến trước hội trả công hộ tống bằng vải băng. Đêm quái vào bến, ta đã dùng hết chỗ vải đó.','Ta vừa tháo băng cho người gác cuối cùng.','Đừng đổ nước bẩn vào thùng thuốc.','Bản đồ đường xe đi có đánh dấu giếng sạch. Giờ ta biết lấy nước sắc thuốc ở đâu rồi.'],
 ['Hội mua cả đai lưng người chết. Ta chỉ hỏi khóa còn lành không.','Sáng nay có người hỏi mua lược. Món ấy lâu rồi không ai cần.','Ngoài bãi có người vớt được sào gãy.','Tấm vé in bằng mực tàu, ngâm nước vẫn đọc được.'],
 ['Cửa kho đóng khi mặt trời lặn.','Còn hai người chưa đến nhận đồ.','Đừng đưa thẻ kho cho người lạ.','Ta nhận ra dấu Sát Bá. Hắn từng đóng dấu lên cả cửa kho.'],
 ['Đồng Tế Minh chỉ còn mười một lính cầm giáo. Ta không để họ chết vì ba xe lúa.','Ta cử một nửa đội gác đi hộ tống dân về làng.','Ở đầu cầu có một bậc đá bị mẻ. Ra đêm thì tránh nó.','Có cả thư từ trại phu rồi ư? Ta cử người hỏi nhà hắn.'],
 ['Ai ra khỏi cổng tiểu đệ cũng ghi tên, vậy mà lúc về chẳng ai báo cho tiểu đệ biết.','Ta ghi chỗ từng nhà dọn đến ở ngay sau trang ghi tên người mất.','Tháng này vé đò màu xanh. Tiền bối tìm được thì giữ cho mặt vé khỏi bẩn.','Đúng là chữ của lão Độ Phu rồi. Để tiểu đệ tìm người biết đường chèo qua khúc sông đó.'],
 ['Ta đưa người Đồng Tế Minh tới bảo vệ xe chở nước, không phải tới giữ sổ hàng cho hội.','Xe đã tới trạm. Ta đợi họ dỡ xong mới tháo giáp.','Qua chỗ trũng thì đi cách nhau ra, kẻo một mũi tên trúng cả hai người.','Sổ ghi nước còn đủ cho một lượt xe. Ta cho lính uống sau dân.'],
 ['Ta pha một ấm cho mười hai người. Nước giếng còn đắt hơn trà.','Thương hội hạ giá nước. Ta pha được thêm một ấm trà.','Nước mới kéo lên còn cát. Khách đợi lá trà lắng xuống rồi hãy uống.','Thẻ xe nước đổi được một vò nhỏ. Khách cầm chắc, gió giật mất đấy.'],
 ['Rèn xong lấy gì tôi thép? Ta đổi cả bộ đục lấy nửa thùng nước.','Có nước là ta rèn kéo trước. Cái kéo cả phố dùng chung cùn quá rồi.','Cậu lính gác đèo vừa đặt bộ khóa giá bằng năm ngày công.','Hèn gì lính ở đèo tiêu nhiều bạc thế. Chìa khóa do ta rèn nên ta nhớ từng cái.'],
 ['Đừng ngửa cổ uống một hơi. Người khát quá dễ nôn mất cả ngụm.','Ta có nước rửa băng rồi. Trẻ con được dùng trước người lớn.','Người thương hội hỏi mua thuốc rồi mới chịu bán nước cho ta.','Khế ghi đúng số vò. Ngươi nhớ đếm cả vò niêm kín ở đáy xe.'],
 ['Năm ngoái ta bán gương. Giờ món bán chạy nhất là nút vò.','Hội muốn ta sang chợ khác, nhưng ở đây vẫn có người chưa trả tiền mua vò.','Ai bán nước mà không chịu uống trước, khách cứ đi thẳng.','Sổ này ghi đủ cả gàu thứ hai. Hiếm có người bán nước nào chịu tính như thế.'],
 ['Kho này không được nhốt người. Thấy kiện nào động đậy thì mở ngay.','Mấy nhà tới lấy đồ đã nhường cả xe cho người đi không nổi.','Ta buộc dây chàm vào hàng đã cân, dây đỏ vào hàng chưa trả tiền.','Thẻ này của chiếc xe mất ở Cẩm Lĩnh. Ta sẽ trả tiền cọc cho nhà người đánh xe.'],
 ['Lính Đồng Tế Minh gác đoàn xe nước. Ai tự ý lấy của dân một đồng, ta đuổi khỏi đội.','Ta cho dỡ chốt đèo. Một cậu lính ở lại tìm em, ta cho nó mượn ngựa.','Ta chỉ phát dây gai cho lính, không phát dây lụa.','Ta đọc danh sách rồi. Tự tay tháo phù hiệu của mấy đứa do mình dạy khó thật.'],
 ['Sổ nước của ta mất hai trang. Vậy mà ta thấy giấy có dấu của mình ở khắp chợ.','Ta định nghỉ một ngày, ra giếng chờ mua một gàu nước cho riêng mình.','Từng vò nước phải có dấu trên giấy mua. Không thể ghi cả xe bằng một gạch được.','Giấy mua nước có cả tên mấy xe chạy đêm. Vậy là ta biết nước thiếu ở đâu rồi.'],
 ['Lò này của hội. Muốn ta rèn lõi thì phải có người trong hội đứng ra bảo đảm cho ngươi.','Thằng nhỏ học việc đã về. Ta dạy nó dập lửa trong lò trước khi dạy nhóm lửa.','Có người bỏ việc ngay sau chuyến chở đao đi Hỏa Uyên.','Hắn khai đủ số đao. Sổ xưởng sẽ phải chép lại.'],
 ['Than phải cân ngay lúc dỡ. Cân muộn thì khách lại phải trả tiền cho cả chỗ tro lẫn vào.','Xe hàng đầu tiên chở toàn nồi thủng. Hội định cân bán sắt vụn nhưng ta đem nồi đi vá.','Chỗ quặng Hắc Thán mới vỡ sẽ có màu sáng bạc. Đeo găng vào kẻo đứt tay.','Mẫu này lấy ở sâu trong mỏ. Ta trả tiền cho người đào, không trả cho người đứng chỉ tay.'],
 ['Thợ lành nghề không ai nện mãi một chỗ. Nghe tiếng búa ấy mà ta ê cả tay.','Ta lại nghe tiếng búa gõ hụt. Thằng nhỏ học việc về rồi.','Ta khắc dấu ở chuôi từng thanh đao, không khắc ngoài hòm.','Biên nhận ghi sáu thanh đao. Ta đếm được dấu rèn của tám thanh.'],
 ['Cởi găng ra. Người bỏng nặng đôi khi chẳng thấy đau.','Thuốc đủ rồi, chỉ thiếu người chịu ngồi yên cho ta thay băng.','Bị kẹp tay thì gỡ từng ngón từ ngoài vào. Đừng giật tay ra.','Cửa sau có đủ rộng để khiêng cáng không? Ta không muốn phải nghiêng cáng của người bị gãy xương.'],
 ['Làm cho hội, ta chỉ tính đúng giá sắt. Cược thì tính riêng.','Ta mất một mối hàng, được lại hai người ngồi uống cùng. Cũng đáng.','Người thợ ấy nhớ từng số trên biên lai dù không đọc được chữ.','Lời khai ghi giờ nào? Ta còn cả xấp biên lai.'],
 ['Ta phủ kho bằng vải ướt. Thế mà tro vẫn lọt qua đường may.','Sáng nay ta dỡ vải, thấy chim sẻ làm tổ trong nếp gấp.','Quặng ngoài mỏ gửi về thì để riêng ra. Đừng đổ chung với than.','Bảo thợ đem mẫu đá ra sân đập. Trong kho không có chỗ chạy nếu bụi bén lửa.'],
 ['Đồng Tế Minh cử ta gác phố rèn. Đừng bước lên tấm sắt ấy, nó còn nóng đến cháy đế giày.','Thợ về lấy đồ nghề. Ta mở cửa rồi mà chưa ai bước vào.','Đêm qua có xe chở đao qua chốt. Họ trả bạc cho lính gác ca trước ta.','Xe qua đúng lúc ta thấy Thiết Lang ở dốc.'],
 ['Mực ở đây mau khô. Ta viết xong phải lau tro mới đọc được.','Ta chép tên những người thợ đã về, may là lần này nhiều người đến mức một trang không đủ.','Thợ vẽ cửa có thói quen đánh dấu bản lề bằng hai nét.','Đúng là cửa sau rồi. Đường xe than đủ rộng để khiêng người bị thương.'],
 ['Đồng Tế Minh đã đưa mọi người lên mặt đê. Ai phải lội qua nước thì nắm chắc dây.','Ta vừa gỡ dây chắn. Dây vẫn hằn một vòng trên tay ta.','Ngoài cửa phụ có bà cụ chừa chỗ trong hàng cho chồng.','Chìa còn quay được là may. Bản lề dưới gỉ cả rồi.'],
 ['Ta nấu nồi đầu cho người vừa lên bờ. Khách đợi ta bắc nồi thứ hai lên nhé.','Hội tính tiền muối rồi. Chỗ muối ta cho bọn trẻ, cứ trừ vào tiền công của ta.','Nghe gõ bát ngoài hiên thì gọi ta. Có người ngại xin cơm.','Khách đọc tên trên thẻ cho ta, ta sẽ đong sẵn gạo cho nhà đó.'],
 ['Chân cầu có vết nứt dài. Ta nghe nước chảy vào khe đá mà không ngủ được.','Viên đá đầu tiên có người đặt lại rồi. Nó còn nhỏ hơn cái đục của ta.','Ta đóng thùng đinh đem ra đê, để ngoài cổng chứ chưa dỡ.','Người ta viết thư báo nước dâng khi các bậc đá vẫn còn nhìn thấy được. Giờ chúng chìm hết rồi.'],
 ['Cứ gọi thật to tên người vừa được vớt lên. Họ nghe thấy thì biết mình đã được cứu.','Hôm nay ta băng tay cho người vá đê. May là họ chỉ bị dằm gỗ đâm.','Ta cần thêm băng ở chân bệ, nhiều người của Đồng Tế Minh bị đá cứa vào tay quá.','Dưới chân bệ à? Ta dặn thợ lót da vào găng.'],
 ['Ta bán hết dây rồi, đến thắt lưng của phu hội cũng đem tết lại.','Chuyến sau ta chở vải khô. Trước lúc đi ta muốn ngồi nghe nước chảy một lát.','Người có bạc cứ chen lên. Mưa có chừa nhà nào đâu.','Cửa ấy nặng lắm, phải mấy người mới đẩy nổi. Tính tiền công thì tính số người đẩy, đừng tính số lần mở.'],
 ['Thẻ thất lạc treo bên trái, đồ người nhà gửi treo bên phải.','Còn đôi giày nhỏ. Đứa nhận lại lớn nhanh, xỏ chẳng vừa.','Nhặt được thẻ khoan rửa. Có khi tên viết bằng than.','Để ta luồn dây mới. Có người run tay lắm, cầm thẻ sẽ đánh rơi.'],
 ['Đồng Tế Minh đang giữ hai mép đê. Ai bế trẻ nhỏ thì đi giữa hàng.','Bọn nhỏ chạy ngược lại cảm ơn, lính ta phải đuổi theo mãi.','Đội đi tuần trên đê nhặt được lá thư trong cống. Lần sau phát thư, ta cử người đi cùng.','Có người báo nước dâng đúng một canh trước khi bậc đá cuối cùng chìm. Ta chép lại giờ.'],
 ['Bọn trẻ dưới đê đếm giỏi lắm. Đêm nào chúng cũng đếm xem nhà mình còn thiếu mấy người.','Đêm qua lão ngủ quên, đến sáng vẫn cầm bút.','Xây đê phải biết viên đá đầu tiên đặt ở đâu. Muốn phá một cái bệ thì cũng phải xem nó đặt trên nền gì.','Hai nửa bản vẽ khớp rồi. Lão cứ lo dưới đoạn đê đó có một khoảng rỗng.']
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
  if(p.quests[23]>=2)return 'Ta còn một túi băng khô. Trận này cậu cứ mang hết theo.'
  if(p.quests[17]===3)return 'Sau trận ngoài lò, cậu đừng tự buộc băng nữa. Chỗ rách ở lưng, tay cậu không với tới.'
  if(p.quests[5]===3)return 'Cậu đi miền cát nhớ bọc thuốc hai lượt vải. Ta đã thấy cát lọt cả vào bình nút kín.'
  if(p.quests[0]===3&&lead)return p.lead==='cart'?'Ta đã dặn đội canh chừa một chỗ cho bà Cúc trên đò.':'Bà Cúc gửi cậu nắm cơm. Bà dặn ăn đi cho nóng.'
 }
 if(id==='n6'&&lead)return p.lead==='cart'?'Nhờ dấu ngươi rạch trên cây, ta đã tìm được đường cứu sáu người khỏi bãi xe. Ta vẫn chưa cứu được bà Cúc.':'Bà Cúc vẫn nhớ lối qua doi bùn. Bà vẽ cho đội canh một đường tránh chỗ quái tụ.'
 if(id==='n3'&&p.choices[0]===1)return 'Chỗ thuốc mua bằng tiền thuê đò đã cứu cả dãy hiên. Ta vẫn để dành một gói cho lão Độ Phu.'
 if(id==='n5'&&p.quests[25]>=2)return 'Sát Bá đóng dấu lên lệnh trưng lúa. Ta so rồi, đúng là dấu hắn đóng trên cửa kho.'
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

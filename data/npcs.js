const jobs=split('Ủy Thác Sứ|Chưởng Quỹ|Thiết Tượng|Y Sư|Huyền Thương|Khố Quan|Đội Trưởng|Ký Sử Quan')
const npcs=split('Ôn Lam|Bắc Thần|Đỉnh Vũ|Thanh Liên|Tiêu Dật|Huyền Mặc|Vân Đằng|Tử Vân|Tần Sa|Nguyệt Quế|Đinh Cương|Thanh Trúc|Kha Lăng|Cẩm La|Hàn Đao|Ngọc Tàm|Lục Dung|Tán Diệp|Viêm Phong|Tử Y|Đào Quân|Mặc Nê|Lôi Chấn|Xích Đồng|Tạ Hải|Minh Châu|Thiết Sơn|Tố Nhu|Bạch Hạc|Thu Diệp|Vũ Hùng|Văn Sử').map((name,i)=>({id:'n'+i,i,name,act:Math.floor(i/8),job:jobs[i%8],look:split('tóc tết|mắt vàng|sẹo dài|mặt xăm|má hóp|tóc bạc|tai khuyết|da đồng')[i%8]+', '+split('khăn chàm|áo vàng|giáp son|áo tím')[Math.floor(i/8)],voice:split('Nói khẽ thôi.|Có lời thì kể.|Hỏi nhanh đi!|Bình tĩnh nào.|Đừng tin ai cả.|Ta nhớ từng nét.|Đứng thẳng lên.|Ngồi xuống đây.|Coi chừng cát lấp.|Trà còn nóng đấy.|Gõ một cái coi.|Nhấp từng ngụm.|Đoán giá đi.|Thắt lại cho chặt.|Theo vết chân ta.|Còn thiếu một phần.|Khói đổi mùi rồi.|Cân thử đã.|Đợi sắt ửng đào.|Chớ bóc vảy.|Cược một ván chăng?|Phủ vải lên.|Lùi khỏi miệng lò!|Chừa ta mẩu giấy.|Nước sát gối rồi.|Cứ ghi nợ.|Cọc còn chắc đấy.|Đưa tay chị xem.|Tùy duyên vậy.|Ai còn giữ thẻ?|Nhường đường trẻ nhỏ!|Đọc lại một lần.')[i]}))

// Chuyện trong trấn trước và sau chặng chính, lời riêng khi hỏi thêm và khi đã tìm được chứng vật.
const townWords=[
 ['Cha ta đi trước lúc mặt trời lên.','Đò cuối vừa qua cửa sông.','Nghe tiếng gọi cứ nhìn người trước đã.','Ta nợ người lái đò chuyến ấy một lời cảm ơn.'],
 ['Muối khan đến mức phải cân từng nhúm.','Người đi chợ đã chịu bỏ tay khỏi túi tiền.','Cần dầu đèn thì cứ lấy, đừng mò mẫm trong tối.','Dấu ấy của người từng lấy cả sắt vụn trong kho.'],
 ['Lò ta bên kia đầm, giờ chỉ còn đống gạch.','Ta bắt đầu rèn lại lưỡi cày rồi.','Có người giấu thư trong cán dao. Đừng quẳng vào lò.','Đọc được thư là may. Giấy ngâm nước hay dính vào nhau lắm.'],
 ['Ta hết vải sạch từ đêm qua.','Ta vừa tháo băng cho người gác cuối cùng.','Đừng đổ nước bẩn vào thùng thuốc.','Đánh dấu cả giếng sạch trên bản đồ nhé.'],
 ['Lúc này người ta đổi đồ lấy tin nhiều hơn lấy bạc.','Sáng nay đã có người hỏi mua lược.','Ngoài bãi có người vớt được sào gãy.','Tấm vé in bằng mực tàu, ngâm nước vẫn đọc được.'],
 ['Cửa kho đóng khi mặt trời lặn.','Còn hai người chưa đến nhận đồ.','Đừng đưa thẻ kho cho người lạ.','Ta nhận ra chữ ký. Cần đối chiếu cứ tới kho.'],
 ['Ta đã cấm đi gác một mình.','Lính gác đêm nay được ngủ thêm một canh.','Từ đây nhìn ra đầm chỉ thấy đầu sào.','Đọc xong nhớ chuyển cho người nhà.'],
 ['Tiểu đệ đếm được nhiều tên hơn số người.','Có người về tìm lại tên mình trong sổ.','Tiền bối đọc giúp một chữ được không?','Có đường rồi, giờ chỉ thiếu người dẫn.'],

 ['Tối qua một bà mẹ ôm vò nước ngủ đến sáng. Mở tay ra, trên má còn hằn miệng vò.','Người ta lại cãi nhau xem nước giếng nào ngọt hơn. Lâu lắm rồi ta mới nghe họ cãi chuyện ấy.','Ta lớn lên ở trạm nước. Nghe tiếng gáo chạm đáy thôi cũng biết hôm ấy có đủ cho đoàn sau không.','Ta sai người canh bên chum. Mỗi nhà một lượt, kể cả nhà ta.'],
 ['Hôm qua ta pha một ấm trà, mười hai người uống. Chẳng ai nỡ uống trước.','Nước mới kéo lên vẫn lẫn cát. Khách cứ ngồi, chờ lá trà chìm hẳn hãy uống.','Một cô gái bên bến từng ngồi đúng ghế ấy, cứ thấp thỏm nhìn bọc giấy trên đùi.','Ôn Lam à? Cô ấy gọi trà cho hai người. Ta đợi đến tối cũng chỉ thấy mỗi cô ấy.'],
 ['Rèn xong lấy gì tôi thép? Sáng nay ta đem đổi cả bộ đục lấy nửa thùng nước.','Lại có nước tôi dao rồi. Mẻ đầu ta làm kéo, cả phố mượn chung một cái cùn quá.','Cậu lính gác đèo vừa đặt bộ khóa đắt bằng cả năm tiền công.','Thảo nào lính đèo vung tiền như cát. Chìa ta rèn cho họ, ta nhớ từng cái.'],
 ['Đừng ngửa cổ uống một hơi. Hôm kia có người khát quá, uống xong nôn ra hết.','Mấy đứa bé chịu ngủ rồi. Đêm qua dưới giếng im, tôi cũng chợp mắt được.','Tôi từng băng cổ cho một đứa bé. Miếng đồng siết chặt quá, kéo chẳng luồn vào được.','Đơn đặt ống ấy có ghi cả cỡ cổ đứa trẻ không?'],
 ['Năm ngoái ta bán gương. Giờ thứ bán chạy nhất là giẻ bịt tai.','Mấy cái vò cũ bị đập vỡ cả rồi. Ta tính lên núi buôn chum.','Ai bán nước mà không chịu uống trước, khách cứ đi thẳng.','Hai lượt nước cho một chuyến xe. Chà, có người tính giá còn giỏi hơn ta.'],
 ['Ta đã mở hết những kiện có lỗ thở. Vẫn cứ nghe ai gõ từ bên trong.','Kho rộng hẳn. Mấy nhà đến lấy đồ, nhường cả xe cho người chậm chân.','Dây chàm cột giấy giao từ bến, dây đỏ cột đồ gửi lên xưởng.','Ngươi giữ lấy miếng sáp. Chỉ nhìn nét chữ, người ta còn chối được.'],
 ['Mỗi lần đổi gác ta hỏi một câu khác. Chỉ người sống mới biết hôm qua ăn gì.','Ta đã cho dỡ chốt ở đèo. Một cậu lính xin ở lại tìm em, ta cho nó mượn ngựa.','Lính đeo dây lụa thì tránh xa. Quân ta chỉ phát dây gai.','Ta đọc hết danh sách rồi. Phải tự tay tháo phù hiệu của mấy đứa mình dạy, khó thật.'],
 ['Chưa ai lại trả sổ lĩnh nước. Vậy mà dấu của ta đóng đầy cả chợ.','Ta định xin nghỉ một ngày. Ra giếng ngồi chờ một gàu nước cho riêng mình.','Đặt mua cả trăm ống, vậy mà trong sổ xưởng chẳng có lấy một chữ về giá tiền.','Đơn của Ôn Trầm viết trên giấy trấn cấp cho thợ sửa máng. Ta đã tìm ra chỗ thất thoát.'],

 ['Lò tắt, thợ nghỉ. Còn đám bễ trên núi tự thở bằng gì, ta không muốn đoán.','Sáng nay có người đến xin học nghề. Ta bắt đầu bằng cách dạy nó dập lò.','Có tay đưa thư từng đi cửa sau xưởng. Hắn sợ thợ ta hơn sợ lính.','Giao thư đâu phải tội. Biết trong thư có gì mà vẫn đi, mới khổ.'],
 ['Cân than thì dễ. Cân xong rồi trong than có tiếng trẻ khóc, ta trả tiền cho ai?','Hàng đầu tiên về sau hôm xưởng ngừng là một xe nồi thủng. Khách toàn hỏi có vá được không.','Quặng ở Hắc Thán Quật bọc vải mấy lần cũng nghe tiếng lách tách.','Chớ bỏ mẫu đá vào túi áo. Đeo sát tai một đêm, sáng chẳng nhớ giọng mình.'],
 ['Ta nghe tiếng búa lạ. Thợ lành nghề không ai nện mãi vào một chỗ.','Ta lại nghe tiếng búa gõ hụt. Đám học việc về rồi.','Miên tập viết ngay trên đe nhà ta, lấy than viết, rồi tự lấy tay áo lau.','Chữ con bé hồi nhỏ nghiêng trái. Bức thư ấy nghiêng như thế à?'],
 ['Cởi găng ra. Người bỏng nặng đôi khi còn chẳng thấy đau.','Đủ thuốc rồi, giờ chỉ thiếu người chịu ngồi im cho ta thay băng.','Ống nóng chạm vào đâu da tím đến đó. Ta không dám dùng tay gỡ.','Cho ta nhìn chỗ nối ống. Lần tới có người bị kẹp, ta biết phải cạy ở đâu.'],
 ['Thợ ở đây đi ngủ còn nắm chìa khóa. Ai cũng sợ đêm đến có kẻ mở cửa lò.','Ta mất một mối hàng lớn, được lại hai người ngồi uống rượu cùng. Thôi, cũng đáng.','Đừng cược với Tín Sứ. Hắn nhớ từng con số trên giấy dù không biết đọc chữ.','Lời khai có ghi giờ chuyển hàng không? Ta còn cả xấp biên lai.'],
 ['Ta phủ kho bằng vải ướt. Tro chui vào đường may, cầm cái áo lên đã thấy nặng hơn.','Sáng nay ta dỡ vải. Một con chim sẻ đã làm tổ trong nếp gấp.','Đồ từ mỏ gửi lên ta để bên ngoài. Có lần kho trống mà vẫn nghe tiếng cuốc cả đêm.','Bảo họ chôn mẫu đá sâu xuống. Ta không muốn nghe tiếng người đào mỏ nữa.'],
 ['Đừng bước lên tấm sắt ấy. Hôm qua một anh lính dính luôn đế giày ở đấy.','Đám thợ xin về lấy đồ nghề. Ta mở cửa rồi mà chẳng ai dám vào trước.','Ta từng đưa hai chị em họ Ôn lên Hỏa Uyên. Đứa lớn cõng đứa bé cả đoạn dốc.','Trong thư có nhắc con Lam không? Con bé ở lại còn phải nghe lắm lời khó chịu.'],
 ['Mực ở đây mau khô. Ta viết xong một dòng phải lấy tay áo lau tro mới đọc lại được.','Bắt đầu chép tên thợ về đoàn tụ. Thật may, lần này một trang giấy không đủ.','Ta biết thợ nào vẽ từng nét trên ống. Chỗ khó là biết người nào đã sửa bản vẽ sau cùng.','Đường chì này hằn cả mặt sau. Người vẽ đã cố tình nhấn thật mạnh.'],

 ['Dân đến nhận dây cứu hộ đông đến nỗi ta phải tháo cả võng ngủ.','Ta vừa cho gỡ dây chắn. Chỗ buộc dây trên tay ta vẫn hằn một vòng.','Ngoài cửa phụ có bà cụ vẫn chừa một chỗ trong hàng cho chồng.','Chìa còn quay được là may. Bản lề phía dưới gỉ cả rồi.'],
 ['Nồi cháo đầu tiên để cho người vừa lên bờ. Khách ăn nồi thứ hai nhé.','Đám nhỏ xin thêm muối. Có đứa ăn hết hai bát vẫn còn liếm thìa.','Nghe tiếng bát gõ ngoài hiên thì gọi ta. Có người ngại xin cơm, chỉ dám gõ nhẹ.','Thấy thẻ của nhà nào thì nói ta. Ta tính sẵn gạo cho họ.'],
 ['Chân cầu nứt một vệt dài. Cứ nghe tiếng nước luồn vào đá là ta mất ngủ.','Ta biết sẽ có người đặt lại viên đá đầu tiên. Chỉ không ngờ là một đứa bé.','Cả nhà họ Ôn từng đến đây trú mưa. Con gái lớn cứ thích ngồi bên thùng đinh.','Ta từng đóng giúp nó một hộp đựng thư. Chắc giờ hộp ấy mục rồi.'],
 ['Người vừa vớt lên thì cứ gọi tên thật to. Để họ biết mình còn ở bên này.','Hôm nay ta băng tay cho mấy người vá đê. Mừng vì toàn vết dằm gỗ.','Vết tím từ bệ đá lan nhanh lắm. Chạm phải thì cho ta xem ngay.','Dưới chân bệ à? Ta sẽ dặn thợ lót da vào găng.'],
 ['Ta bán hết dây thừng rồi. Giờ lấy cả thắt lưng tết lại, có người cũng chịu mua.','Chuyến sau ta chở vải khô. Trước khi đi ta muốn ngồi nghe nước chảy một lúc.','Mấy người có tiền cứ chen lên trước. Mưa thì có chừa nhà nào đâu.','Cánh cửa ấy mỗi lần mở nghe nặng như đẩy cả mặt đê.'],
 ['Thẻ thất lạc treo ở vách bên trái. Bên phải là đồ người nhà gửi.','Ta còn một đôi giày nhỏ. Đứa nhận lại lớn nhanh quá, xỏ chẳng vừa.','Nhặt được thẻ thì khoan rửa. Có khi tên viết bằng than.','Để ta luồn dây mới. Có người run tay lắm, cầm thẻ không lại đánh rơi.'],
 ['Ai bế trẻ nhỏ đi giữa hàng. Hai bên để lính đứng.','Mấy đứa trẻ cứ chạy ngược lại cảm ơn làm lính ta phải đuổi theo mãi.','Đội tuần nhặt được thư trong cống. Lần sau ai đi phát thư, ta cử người đi kèm.','Chữ con gái gửi cha đọc đau lòng lắm. Ta xin phép không xem.'],
 ['Trẻ con dưới đê đếm giỏi lắm. Đêm nào cũng đếm số người còn thiếu trong nhà.','Đêm qua lão ngủ quên, đến sáng mới hay mình vẫn cầm bút.','Xây đê phải biết chỗ đặt viên đá đầu. Phá một thứ cũng vậy.','Hai nửa giấy khớp rồi. Lão cứ lo cả đoạn đê mọc trên nền rỗng.']
]
const remembered=[
 ['Lão Độ Phu đã chèo được ba chuyến. Chuyến nào lão cũng hỏi tiền bối về chưa.','Thuốc mua bằng bạc thuê đò đã hạ được cơn sốt. Tấm vé của lão Độ Phu, tiểu đệ vẫn giữ.'],
 ['Đoàn xe được chia nước đã trở lại. Nghe tiếng bao gạo rơi xuống sàn mà lòng ta nhẹ hẳn.','Bạc bán nước đổi được mấy tấm khiên. Người mẹ ở cuối hàng vẫn ngồi chờ mưa.'],
 ['Tín Sứ giữ lời. Trước cả xưởng hắn kể rõ người ta đã gạt Ôn Lam ra sao.','Từ lúc mất túi tiền công, Tín Sứ tránh mặt thợ xưởng. Chẳng còn ai đứng ra nói giúp Ôn Lam.'],
 ['Đêm mở cửa miễn phí, bà cụ cuối hàng vào được tận nhà con gái. Bà nhờ lão cảm ơn.','Hai hàng cọc chịu được đợt nước. Nhưng đêm thu phí, mấy nhà trên đê phải ngủ dưới bạt.']
]
function dockMemory(id){
 const lead=leadOf(p)
 if(lead&&p.quests[22]===3){
  if(id==='n6')return p.lead==='cart'?'Bảy người rồi. Bà Cúc vừa qua đây, mắng ta đếm thiếu bà.':'Nhờ bà Cúc, dọc đường ra bãi chẳng còn cái bẫy nào. Sáng nay bà dắt A Lý đi hái lau.'
  if(id==='n7'&&p.choices[0]==null)return 'Bà Cúc tự tay ghi tên A Lý vào sổ người về. Con bé cứ đòi cầm bút viết thêm tên bà.'
 }
 if(id==='n7')return remembered[0][p.choices[0]]||lead?.scribe
 if(id==='n0'){
  if(p.quests[23]>=2)return 'Ta xin giữ lại hai cánh én của cha. Hồi nhỏ, chị dạy ông gấp mãi mới được.'
  if(p.quests[17]===3)return 'Ta cứ nghĩ đến những người đứng sau cánh cửa xưởng hôm ấy. Có lẽ ta phải tự đi xin lỗi từng nhà.'
  if(p.quests[5]===3)return 'Dì bán cơm đã hỏi tên con bé rồi. Dì bảo bữa nào A Lý về, cứ dẫn nó đến ăn.'
  if(p.quests[0]===3&&lead)return p.lead==='cart'?'Ta đã dặn đội canh chừa một chỗ cho bà Cúc trên đò.':'Bà Cúc gửi ngươi nắm cơm. Bà dặn ăn đi cho nóng.'
 }
 if(id==='n6'&&lead)return p.lead==='cart'?'Sáu người ra khỏi bãi xe nhờ mấy dấu rạch của ngươi. Ta còn nợ ngươi một người.':'Bà Cúc nhận ra cái ống rồi. Giờ bà dẫn đội canh đi tìm bẫy khắp bờ sông.'
 if(id==='n3'&&p.choices[0]===1)return 'Chỗ thuốc mua bằng tiền thuê đò đã cứu cả dãy hiên. Ta vẫn để dành một gói cho lão Độ Phu.'
 if(id==='n5'&&p.quests[25]>=2)return 'Ôn Trầm ký lệnh thu sắt. Ta thấy rồi. Cứ để ta nói với Lam.'
}
function townLine(n,branch,done,found){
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

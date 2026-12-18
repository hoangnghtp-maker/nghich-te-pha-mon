const jobs=split('Ủy Thác Sứ|Chưởng Quỹ|Thiết Tượng|Y Sư|Huyền Thương|Khố Quan|Đội Trưởng|Ký Sử Quan')
const npcs=split('Ôn Lam|Bắc Thần|Đỉnh Vũ|Thanh Liên|Tiêu Dật|Huyền Mặc|Vân Đằng|Tử Vân|Tần Sa|Nguyệt Quế|Đinh Cương|Thanh Trúc|Kha Lăng|Cẩm La|Hàn Đao|Ngọc Tàm|Lục Dung|Tán Diệp|Viêm Phong|Tử Y|Đào Quân|Mặc Nê|Lôi Chấn|Xích Đồng|Tạ Hải|Minh Châu|Thiết Sơn|Tố Nhu|Bạch Hạc|Thu Diệp|Vũ Hùng|Văn Sử').map((name,i)=>({id:'n'+i,i,name,act:Math.floor(i/8),job:jobs[i%8],look:split('tóc tết|mắt vàng|sẹo dài|mặt xăm|má hóp|tóc bạc|tai khuyết|da đồng')[i%8]+', '+split('khăn chàm|áo vàng|giáp son|áo tím')[Math.floor(i/8)],voice:split('Nói khẽ thôi.|Có lời thì kể.|Hỏi nhanh đi!|Bình tĩnh nào.|Đừng tin ai cả.|Ta nhớ từng nét.|Đứng thẳng lên.|Ngồi xuống đây.|Coi chừng cát lấp.|Trà còn nóng đấy.|Gõ một cái coi.|Nhấp từng ngụm.|Đoán giá đi.|Thắt lại cho chặt.|Theo vết chân ta.|Còn thiếu một phần.|Khói đổi mùi rồi.|Cân thử đã.|Đợi sắt ửng đào.|Chớ bóc vảy.|Cược một ván chăng?|Phủ vải lên.|Lùi khỏi miệng lò!|Chừa ta mẩu giấy.|Nước sát gối rồi.|Cứ ghi nợ.|Cọc còn chắc đấy.|Đưa tay chị xem.|Tùy duyên vậy.|Ai còn giữ thẻ?|Nhường đường trẻ nhỏ!|Đọc lại một lần.')[i]}))

const townWords=[
 [
  "Nghe dưới ván không?",
  "Bến im quá…",
  "Chợ đông ngần ấy mà nắng lọt qua từng người.",
  "Ta nhận ra chữ chị trên phiếu.",
  "Nhờ người ngó hộ",
  "Chuyện chuyến đò cuối… ta nghe rồi."
 ],
 [
  "Ta nghe cả tiếng đất cựa.",
  "Chuông nghỉ, ta mới dám mở hàng.",
  "Chẳng ai chịu mua muối. Ngoài rừng tha hồ nhặt.",
  "Phiếu chở chuông tính cước tận bên sa mạc.",
  "Tiện mua bán thì tìm",
  "Sổ muối ấy, ta cũng bị trưng một phần."
 ],
 [
  "Đe đang rung kia!",
  "Im rồi, đưa dao đây.",
  "Móng Đồng Ngưu đúc liền khối. Ai khắc được dấu vào?",
  "Lấy được giấy trong bụng cá mà còn nguyên mực, giỏi!",
  "Bẩy nắp",
  "Thư kể đúng cái đêm lò ta tắt."
 ],
 [
  "Đặt tay xuống, đất còn rung.",
  "Giờ nghe mạch được rồi.",
  "Bóng mất mà mạch người vẫn đập. Kỳ quá.",
  "Mực chưa nhòe… nhẹ tay kẻo rách phiếu.",
  "Lúc qua nhớ coi",
  "Xương bọc địa đồ, bên trong còn khô chứ?"
 ],
 [
  "Kể cả tiếng dưới đất.",
  "Im tiếng chưa chắc đã đi xa.",
  "Lão mặc áo phồng kia giấu của khéo hơn ta.",
  "Có người đem cả triện người chết ra dùng.",
  "Thử vận ở",
  "Tấm vé ấy đáng hơn bạc đấy."
 ],
 [
  "Nền kho vừa xê một phân.",
  "Sổ kho thôi rung rồi.",
  "Dấu dưới móng trâu ắt còn in đâu đó.",
  "Ta từng cất giấy có nét chữ ấy.",
  "Tìm lại",
  "Chữ Ôn Trầm trên lệnh ấy, ta nhớ."
 ],
 [
  "Nghe chân địch dưới ván!",
  "Thôi gác một canh.",
  "Gặp lính chặn bãi, nhìn kỹ ngực áo chúng.",
  "Đường qua cát phải mang đủ nước.",
  "Lục",
  "Năm ấy ta cũng gác đê. Thư viết sao?"
 ],
 [
  "Sát đây nghe rõ hơn.",
  "Chén trà yên mặt rồi.",
  "Thuở dựng bến, tên người giữ đò đều lên bia.",
  "Người mất đã lâu, nay có phiếu mang tên…",
  "Chịu khó xem",
  "Địa đồ ấy ta xin sao một bản."
 ],
 [
  "Dưới đế giày có tiếng.",
  "Gió đã xuôi rồi.",
  "Thử đi ngược gió xem còn mấy dấu giày.",
  "Tiếng gọi em đi theo đường ống lên núi.",
  "Bới cát tìm",
  "Sổ nước giao cho Ngọc Tàm rồi chứ?"
 ],
 [
  "Chén trà rung mãi.",
  "Khách dùng trà nguội vậy.",
  "Xe đi cả đêm mà người áp tải chẳng ghé uống trà.",
  "Sau ngai có tiếng con gái, thiếp nghe mà đổ cả trà.",
  "Nếu rảnh tìm",
  "Vết sáp dính vào tay khó gỡ lắm."
 ],
 [
  "Nghe như đe chôn dưới cát.",
  "Yên tai rồi, tiểu tử.",
  "Giáp con trùng dày hơn vách lò.",
  "Ống đồng chạy lên tận núi, tốn đồng lắm.",
  "Tiện đập chốt",
  "Tiền lụa lại đi mua lính à!"
 ],
 [
  "Nước trong vò đang lay.",
  "Huynh ngồi thở đi.",
  "Qua đèo gió ngược, nhớ bịt miệng.",
  "Có giọng gọi em trong ống, khàn lắm.",
  "Qua đèo nhớ tìm",
  "Đơn đặt ống ấy có ghi ngày chứ?"
 ],
 [
  "Có ai gõ dưới chân.",
  "Mỗ nghe rõ bạc rơi rồi.",
  "Nửa bản dập mỗ mua, đủ hai nửa thì thôi.",
  "Nữ Đế cũng chẳng giữ được giấy.",
  "Thử mở",
  "Sổ nước còn thiếu tên mỗ."
 ],
 [
  "Cát chui qua nền đấy.",
  "Dây kho hết căng rồi.",
  "Trên cờ có lụa chàm của người miền nước.",
  "Nàng giữ giấy thì thiếp cho mượn dải buộc.",
  "Xin tháo dây",
  "Sáp vỡ còn nguyên dấu, lạ thay."
 ],
 [
  "Đất rung. Dừng bước.",
  "Giải tán hàng sau.",
  "Kỵ sĩ nghe tiếng giày. Bỏ giày ra.",
  "Men ống lên núi, giữ khoảng cách.",
  "Soát",
  "Kẻ cầm tiền lụa không thuộc quân ta."
 ],
 [
  "Đong nước cũng nghe nền động.",
  "Đậy vò được rồi.",
  "Chưa có bản dập đủ đôi, khoan vẽ đường lên núi.",
  "Khách qua núi nhớ ghi chiều dài ống.",
  "Đối sổ cần",
  "Ngày đặt ống trước ngày xe đến, ta đã đối kỹ."
 ],
 [
  "Đất nóng dần dưới chân.",
  "Lò tắt rồi…",
  "Than không cho tro nhẹ thế đâu.",
  "Ôn Lam có đưa tay gõ nhịp cho các hạ chăng?",
  "Lấy giúp ta",
  "Thư ấy đừng giao lại cho lính lò."
 ],
 [
  "Đòn cân chao mãi kìa.",
  "Đòn cân nằm ngang rồi.",
  "Lính gùi bao nhẹ tênh, lại khai là quặng.",
  "Khuôn nặng vậy, sao giọng bên trong nhẹ tênh?",
  "Nhớ cân đồ trong",
  "Hòn than lẫn tro giấy nhẹ hơn một đồng."
 ],
 [
  "Chân đe rung khác thường.",
  "Lửa tàn rồi huynh ạ.",
  "Găng đỏ chịu nhiệt, mặt trong thì chưa chắc.",
  "Đúc đồng nửa đời, lần đầu ta nghe khuôn xin ngủ.",
  "Huynh coi thử",
  "Mảnh cháy ấy đừng đưa gần lửa nữa."
 ],
 [
  "Dưới này còn than âm.",
  "Đỡ nóng rồi, để ta thay băng.",
  "Vết tay trên đe nhỏ hơn tay thợ nhiều.",
  "Cô bé muốn ngủ… để yên cho nó.",
  "Tránh lửa mà mở",
  "Nhịp tay này chậm hơn mạch người."
 ],
 [
  "Nền nhà cũng biết gieo xúc xắc.",
  "Ván này im tiếng.",
  "Ta cược hàm chó còn giữ được thư.",
  "Cha hứa một lời mà mua được lối vào lò.",
  "Thử đỏ đen với",
  "Người cầm thư được trả bao nhiêu?"
 ],
 [
  "Bụi từ kẽ gạch đang phun.",
  "Mở vải được rồi.",
  "Tro sổ tên không được lẫn vào than.",
  "Khuôn nguội mới được nhập kho.",
  "Phủi sạch",
  "Ta để riêng than ấy ra rồi."
 ],
 [
  "Nền sắp bục!",
  "Đội sau hạ giáo!",
  "Giữ lính mỏ, đừng để chúng đổ bao!",
  "Nhịp cuối phải truyền tới tận đê!",
  "Kiểm",
  "Đưa trang sổ cho người giữ lò xem!"
 ],
 [
  "Mực loang vì bàn rung.",
  "Ta lại cầm bút được rồi.",
  "Da găng giữ tro kỹ hơn giấy.",
  "Chữ giả. Ta đang chép lời Ôn Lam nhận tội.",
  "Lục trong",
  "Bản nhịp gõ đã hong khô."
 ],
 [
  "Đê đang rền đấy.",
  "Nước qua khỏi bậc rồi.",
  "Cầu mất bóng người gác từ sáng.",
  "Dùi rơi rồi ta mới nghe tiếng dân.",
  "Lội ra tìm",
  "Có chìa phụ, thêm được một đường sống."
 ],
 [
  "Sạp hàng nảy lên rồi!",
  "Mở hàng lại thôi.",
  "Bà con chờ qua cầu đã hết gạo.",
  "Dưới mái ướt cũng có người nhen bếp.",
  "Bà con gửi",
  "Thẻ tên còn thì ta vẫn cho chịu."
 ],
 [
  "Còn tiếng ấy là cọc chưa yên.",
  "Cọc đã thôi lay.",
  "Vảy rồng giữ tiếng lâu hơn sắt.",
  "Đóng lại chân đê trước khi về nhà.",
  "Dò cạnh",
  "Đọc thư cho lão nghe với."
 ],
 [
  "Nền đất đang rùng mình.",
  "Đưa trẻ về được rồi.",
  "Đừng để trẻ nhỏ đứng sát huyệt trống.",
  "Có tiếng cha con gọi nhau dưới bãi.",
  "Chị nhờ tìm",
  "Bản khắc rạn như xương gãy vậy."
 ],
 [
  "Đất cũng biết thở dài.",
  "Chuông đã thôi gọi.",
  "Sao dưới bãi viết chữ, bần đạo đọc không xuôi.",
  "Tên vừa hiện lại, sóng cũng lui.",
  "Có duyên thử",
  "Cửa phụ vừa lối một người qua."
 ],
 [
  "Thẻ rung lách cách kìa.",
  "Có thể lĩnh đồ rồi.",
  "Sổ bên huyệt có cả người đang lĩnh phần ở kho.",
  "Ta trả lại thẻ theo từng tên sáng trên chuông.",
  "Nhớ nhận đồ từ",
  "Thẻ ấy còn đọc được tên, may quá."
 ],
 [
  "Bám cọc, đê đang rung!",
  "Thả dây cho người dưới bãi!",
  "Qua Diêm Kiều nhớ đếm đủ quân.",
  "Đội canh nghe gọi tên đã quay về.",
  "Cử người lục",
  "Di ngôn ấy phải đọc cho lính nghe."
 ],
 [
  "Bàn đá cũng rung theo.",
  "Giờ thì nghe được rồi.",
  "Lão phu chưa từng ghi tên người sống vào sổ tang.",
  "Tiếng cuối người con gái ấy gọi là cha.",
  "Nhờ các hạ xét",
  "Dưới quai chuông, lão phu đã ghi kỹ."
 ]
]
function townLine(n,branch,done,found){
 const t=townWords[n.i],a=n.act
 const hint=t[4]+' rương ở '+maps[a*5+1+n.i%4].name+' • '+npcs[a*8+7].name
 return n.voice+' '+(branch===1?t[2+Number(!!done)]:branch===2?(found?t[5]:hint):t[Number(!!done)])
}

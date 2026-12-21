// Thoại trận của 28 trùm (b0–b27) và 12 NPC mạnh ba phe + hàm chọn câu theo tình huống & quan hệ.
// Lời kể giữ ngôi thứ nhất "ta"; thoại nói ra trong ngoặc kép dùng xưng hô theo nhân vật.

const thoaiTrum={
 b0:{
  ten:'Đồng Ngưu',noi:'Thiết Miêu Than',tinhCach:'Thú đồng rỗng nặng nề, canh bãi neo gãy, đáp bằng tiếng đồng và đất nứt.',
  loi:{
   mo:[
    'Đồng Ngưu bước ra bãi bùn, bốn cái móng đồng lún sâu xuống. Trong bụng nó có tiếng ầm ầm, nghe như cái chuông bị nứt.',
    'Đồng Ngưu kéo lê sợi xích neo đứt sau chân. Nó cúi đầu chĩa sừng về phía ta, hơi nóng phả ra từ hai lỗ mũi đồng.'
   ],
   trung:[
    'Ta đánh trúng nó, tiếng đồng nứt vang đến tận bờ bên kia.',
    'Một mảng gỉ xanh bật khỏi vai nó. Đồng Ngưu lắc đầu, cặp sừng kêu ken két.'
   ],
   ne:[
    'Đồng Ngưu nghiêng đầu tránh đòn, một bên sừng hất bùn lên.',
    'Nó xoay mình, đòn của ta trượt qua lớp đồng dày.'
   ],
   taThap:[
    'Đồng Ngưu cào móng xuống bùn, nước đục dội tới chân ta đang run.',
    'Tiếng ầm ầm trong bụng nó to hơn. Nó cúi đầu chĩa sừng về phía ta, chờ ta khuỵu gối.'
   ],
   duoi50:[
    'Ngực Đồng Ngưu nứt dọc, ta thấy nước đồng đỏ sôi bên trong.',
    'Nó rống to đến mức mặt nước Thiết Miêu Than nổi sóng.'
   ],
   duoi20:[
    'Một bên sừng Đồng Ngưu đã gãy mất nửa, nhưng nó vẫn đứng im cả bốn chân trong bùn.',
    'Tiếng ầm ầm trong bụng nó lúc to lúc nhỏ, mỗi lần nó lao tới lại có mấy mảnh đồng rơi xuống bùn.'
   ],
   thang:[
    'Cặp sừng đồng hất ta văng xuống mép nước. Tiếng móng nó giẫm lên xích neo xa dần rồi tắt.',
    'Đồng Ngưu vẫn đứng chắn lối ở Thiết Miêu Than, ta nghe nó thở và ngửi thấy mùi bùn lẫn máu.'
   ],
   chet:[
    'Đồng Ngưu ngã quỵ xuống bùn. Tiếng ầm ầm trong bụng nó nhỏ dần rồi tắt hẳn.',
    'Nó đổ ập xuống bãi lầy, bùn bắn tung tóe. Tiếng ầm ầm trong bụng nó tắt ngay.'
   ],
   gapLaiThang:[
    'Đồng Ngưu đứng ngay chỗ cũ bên neo gãy. Vệt máu khô từ lần trước vẫn còn đóng vảy trên mũi sừng nó.',
    'Vừa thấy ta bước ra bãi bùn, nó giậm móng ba cái, chắc nó nhận ra ta từ lần trước.'
   ],
   gapLaiThua:[
    'Trên vai Đồng Ngưu có nhiều miếng đồng mới vá. Nó gầm nhỏ hơn lần trước và nhìn chằm chằm vào ta.',
    'Đồng Ngưu không lao bừa như lần đầu, nó đứng yên trong bùn Thiết Miêu Than và dõi theo từng bước của ta.'
   ]
  }
 },
 b1:{
  ten:'Hư Linh Ngư Lão',noi:'Tang Trạch',tinhCach:'Lão câu cá chết đuối, cay nghiệt, gọi ta là tiểu tử, xưng lão phu.',
  loi:{
   mo:[
    '“Lại có kẻ tự mò đến đầm Tang Trạch. Lại gần đây, tiểu tử, để lão phu móc câu kéo ngươi xuống!”',
    '“Nước đầm này lạnh lắm. Ngươi đứng trên bờ làm gì, xuống dưới với lão phu cho có bạn!”'
   ],
   trung:[
    '“Tiểu tử! Ngươi dám đánh lão phu bị thương à!”',
    '“Hừ, tiểu tử như ngươi mà đánh đau lão phu đến thế này sao?”'
   ],
   ne:[
    '“Ha ha! Đến vạt áo lão phu ngươi còn chẳng chạm được!”',
    '“Ngươi đánh trượt rồi, tiểu tử! Lão phu câu cá ở đầm này bao năm, tay nhanh hơn ngươi nhiều!”'
   ],
   taThap:[
    '“Ngươi thở không ra hơi rồi kìa! Giống hệt mấy đứa chìm thuyền đêm ấy!”',
    '“Cứ vùng vẫy đi, tiểu tử. Ngươi càng mệt thì lão phu càng dễ kéo ngươi xuống nước!”'
   ],
   duoi50:[
    '“Khá lắm… Lâu rồi mới có kẻ kéo căng được dây câu của lão phu đến thế!”',
    '“Đừng tưởng chém rách áo tơi là thắng được lão phu! Ngươi đang đứng giữa đầm, chạy đi đâu được!”'
   ],
   duoi20:[
    '“Khốn kiếp… Tay lão phu cứng lại rồi! Nước đầm sao hôm nay lạnh thế này!”',
    '“Tiểu tử, ngươi muốn chặt đứt cần câu của lão phu thật sao?”'
   ],
   thang:[
    '“Xuống đáy đầm đi, tiểu tử! Ở dưới đó không còn gió lạnh nữa đâu!”',
    '“Lão phu đã bảo rồi, tiểu tử như ngươi đừng có mò vào Tang Trạch!”'
   ],
   chet:[
    '“Kéo lão phu lên với… Dưới này lạnh lắm.”',
    '“Cần câu của lão phu gãy rồi… Hôm nay không câu được gì nữa…”'
   ],
   gapLaiThang:[
    '“Ồ, tiểu tử thoát được hôm trước lại quay về nộp mạng à?”',
    '“Lần trước ngươi uống no nước Tang Trạch chưa, tiểu tử? Hôm nay lão phu cho uống thêm!”'
   ],
   gapLaiThua:[
    '“Lại là ngươi! Lần trước ngươi chặt đứt dây câu, hôm nay lão phu dùng dây xích!”',
    '“Mặt ngươi lão phu nhớ kỹ lắm. Tiểu tử, đừng hòng thoát khỏi đầm lần thứ hai!”'
   ]
  }
 },
 b2:{
  ten:'Á Kình',noi:'Triều Khẩu',tinhCach:'Kình ma khổng lồ ở cửa sông Triều Khẩu, nuốt thuyền dân chạy nạn, tàn bạo lặng lẽ.',
  loi:{
   mo:[
    'Mặt nước Triều Khẩu dâng lên rồi tạt sang hai bên. Á Kình trồi cái lưng đen đầy sẹo lên chắn kín cửa sông.',
    'Sóng ập vào bãi Ngư Cốt, nước bốc mùi tanh. Á Kình há miệng, giữa hai cái răng còn mắc một mảnh ván thuyền.'
   ],
   trung:[
    'Một vòi máu đen phun lên từ lưng Á Kình.',
    'Nó quẫy mạnh làm sóng đục dội lên bờ, nước quanh vết chém sủi bọt đỏ sẫm.'
   ],
   ne:[
    'Á Kình lặn xuống trước khi ta đánh trúng lưng nó.',
    'Á Kình lượn một vòng dưới dòng nước xiết, ta chỉ chém trúng bọt nước.'
   ],
   taThap:[
    'Á Kình lượn sát dần vào bãi cạn, ta thấy vây nó rẽ nước ngay chỗ ta sắp hụt chân.',
    'Nó áp sát, phả hơi tanh vào mặt ta và làm nước xoáy ngay dưới chân ta.'
   ],
   duoi50:[
    'Á Kình đập đuôi xuống cửa sông, từng đợt sóng đen tràn qua bãi Ngư Cốt, dâng ngập mắt cá chân ta.',
    'Nó quay đôi mắt đục ngầu về phía ta và rít to đến mức mặt nước rung lên.'
   ],
   duoi20:[
    'Máu đen loang kín một góc Triều Khẩu. Á Kình nổi nghiêng một bên nhưng vẫn há miệng lao tới cắn ta.',
    'Nó thở khò khè, mỗi lần quật đuôi lại yếu hơn lần trước.'
   ],
   thang:[
    'Cái đuôi khổng lồ quật ta chìm xuống dòng nước đục. Trên đầu, bóng Á Kình lướt qua che kín mặt trời.',
    'Mặt nước Triều Khẩu lặng lại. Á Kình lặn xuống, kéo theo một mảnh đồ vỡ.'
   ],
   chet:[
    'Á Kình dạt vào bờ. Một chiếc hài thêu trôi ra khỏi miệng nó.',
    'Á Kình mắc cạn trên bãi Ngư Cốt, nó thở ra lần cuối, bọt nước trào khỏi miệng rồi tan hết.'
   ],
   gapLaiThang:[
    'Á Kình trồi lên từ đúng xoáy nước cũ, chiếc vây lưng quét qua chỗ ta từng bị nó hất xuống sông.',
    'Mặt nước Triều Khẩu sủi bọt. Á Kình quay về phía ta, há miệng lao thẳng vào bờ.'
   ],
   gapLaiThua:[
    'Dọc sống lưng Á Kình vẫn còn vệt sẹo dài từ trận trước. Nó không nổi hẳn lên mà rình sát mép sóng.',
    'Á Kình gầm một tiếng trầm dưới đáy sông, dòng nước Triều Khẩu lập tức cuộn xiết hơn hẳn lần đầu.'
   ]
  }
 },
 b3:{
  ten:'Trùng Hậu',noi:'Khô Tỉnh',tinhCach:'Chúa trùng dưới đáy giếng khô, hung hãn khi bảo vệ ổ trứng và bầy con.',
  loi:{
   mo:[
    'Đáy Khô Tỉnh rung lên. Trùng Hậu bò ra khỏi hốc đá ẩm, dưới cái bụng phình to của nó có hàng trăm con trùng đang rít.',
    'Mùi chua gắt bốc lên từ miệng giếng khô. Trùng Hậu dựng hai càng trước, che kín đám trứng trắng đục sau lưng.'
   ],
   trung:[
    'Trùng Hậu rít lên khi trúng đòn, hàng trăm con trùng nhỏ rít theo.',
    'Vỏ cứng trên lưng nó nứt toác, nước vàng chảy xuống nền đá.'
   ],
   ne:[
    'Trùng Hậu co bụng, giấu bầy con vào kẽ đá.',
    'Nó dùng cả tám chân bám lên vách giếng để tránh đòn rồi nhảy xuống ngay.'
   ],
   taThap:[
    'Đám trùng con bò kín quanh mũi giày ta, còn Trùng Hậu chĩa thẳng chiếc ngòi cong xuống ngực ta.',
    'Máu ta vừa rỉ ra, nó đã rít to dưới đáy giếng và bò sát lại từng bước.'
   ],
   duoi50:[
    'Trùng Hậu rít chói tai, bầy trùng con bò ra đầy các kẽ đá quanh Khô Tỉnh.',
    'Nó đập cái bụng căng phồng xuống nền đá, làm cả miệng giếng rung lên.'
   ],
   duoi20:[
    'Nửa số chân bên trái của nó đã gãy, nhưng Trùng Hậu vẫn lê thân chắn trước ổ trứng không chịu lùi.',
    'Nước vàng chảy thành vũng quanh nó, hai càng run bần bật mà nó vẫn cố giơ lên.'
   ],
   thang:[
    'Nó đâm ngòi độc vào người ta, chân tay ta cứng đờ. Dưới đáy Khô Tỉnh tối om, ta nghe bầy trùng bò tới.',
    'Trùng Hậu kéo ta về phía hốc đá sâu, đám trứng dưới bụng nó khẽ rung lên.'
   ],
   chet:[
    'Trùng Hậu cuộn mình quanh ổ. Nó nằm im trên đám trứng.',
    'Hai càng nó rơi xuống nền đá Khô Tỉnh. Bầy trùng nhỏ bò tản ra rồi không còn rít nữa.'
   ],
   gapLaiThang:[
    'Trùng Hậu ló đầu ra khỏi hốc đá, hai cái râu rung lên khi nó quay về phía ta.',
    'Đám trùng quanh ổ rít lên. Trùng Hậu bò thẳng tới chỗ ta như lần trước.'
   ],
   gapLaiThua:[
    'Ổ trứng mới nằm sâu hơn trong vách đá Khô Tỉnh. Vừa thấy ta, Trùng Hậu giơ ngòi lên để đỡ đòn.',
    'Trên mai nó còn vết nứt cũ. Lần này nó không để ta áp sát dễ dàng nữa.'
   ]
  }
 },
 b4:{
  ten:'Manh Kỵ Sĩ',noi:'Cẩm Lĩnh',tinhCach:'Kiếm sĩ mù canh đèo cát Cẩm Lĩnh, nghe tiếng bước chân mà chém, kiêu hãnh và cô độc.',
  loi:{
   mo:[
    '“Ta nghe tiếng chân nặng, tiếng thở gấp. Kẻ nào dám đi qua chỗ ta canh ở Cẩm Lĩnh?”',
    '“Rút vũ khí đi. Để xem ngươi có đỡ nổi kiếm của ta không.”'
   ],
   trung:[
    '“Hay! Cuối cùng cũng có kẻ buộc ta phải rút kiếm!”',
    '“Ngươi đánh gọn đấy! Ta cứ tưởng ngươi chỉ biết chạy loanh quanh trên cát!”'
   ],
   ne:[
    '“Hừ, chân trái giẫm cát ầm ầm, còn muốn đánh lén ta?”',
    '“Ta nghe tiếng áo ngươi sột soạt trước khi ngươi kịp đánh rồi!”'
   ],
   taThap:[
    '“Tiếng tim ngươi đập loạn lắm rồi. Thêm một kiếm nữa là xong.”',
    '“Ta nghe cả tiếng máu ngươi nhỏ xuống cát. Ngươi còn đứng nổi bao lâu nữa?”'
   ],
   duoi50:[
    '“Tốt! Đã bao năm trên đèo này chưa ai ép ta phải nghe kỹ từng nhịp thở như thế!”',
    '“Ta bắt đầu thấy trận này đáng đánh rồi. Đừng để ta thất vọng, kẻ lạ mặt!”'
   ],
   duoi20:[
    '“Khá lắm… Tai ta ù đi rồi, nhưng ta vẫn nghe đủ rõ để đâm trúng ngực ngươi!”',
    '“Nếu hôm nay ta ngã trên Cẩm Lĩnh, ít nhất cũng là dưới tay một kẻ biết đánh!”'
   ],
   thang:[
    '“Ngươi im rồi. Lại chỉ còn tiếng gió trên đèo.”',
    '“Bước chân ngươi dừng hẳn rồi à? Đáng tiếc, ta tưởng ngươi cầm cự được lâu hơn.”'
   ],
   chet:[
    '“Cho ta hỏi… ngoài kia đã sáng chưa?”',
    '“Kiếm ta gãy rồi… Ta cũng không còn nghe tiếng gió nữa. Tốt…”'
   ],
   gapLaiThang:[
    '“Ta nhớ tiếng bước chân này. Ta đánh bại ngươi lần trước, sao ngươi còn dám quay lại Cẩm Lĩnh?”',
    '“Vẫn là ngươi, nhưng hôm nay ngươi thở đều hơn lần trước. Nào, thử lại xem!”'
   ],
   gapLaiThua:[
    '“Ngươi quay lại rồi. Ta vẫn nhớ tiếng vũ khí ngươi vung lên.”',
    '“Lần trước ta bước hụt trên cát nên thua ngươi. Hôm nay rút vũ khí ra đánh lại đi!”'
   ]
  }
 },
 b5:{
  ten:'Hoàng Sa Nữ Đế',noi:'Hoàng Sa Điện',tinhCach:'Nữ đế sa mạc ngạo mạn, xưng trẫm, gọi ta là phản tặc; sâu bên trong vẫn vương vấn chuyện giếng nước cho dân.',
  loi:{
   mo:[
    '“Kẻ hèn mọn nào dám mang giày dính bụi bước lên bậc đá Hoàng Sa Điện của trẫm?”',
    '“Quỳ xuống trước ngai của trẫm! Ngoài trẫm ra, không ai có quyền chia nước ở sa mạc này!”'
   ],
   trung:[
    '“Phản tặc! Ngươi dám làm trẫm chảy máu, không sợ mất đầu à?”',
    '“To gan! Dám chém vào long bào của trẫm ngay trong chính điện!”'
   ],
   ne:[
    '“Ngươi vừa đặt chân lên cát là trẫm đã biết ngươi đứng ở đâu!”',
    '“Võ nghệ tầm thường thế mà cũng đòi đánh trúng trẫm sao?”'
   ],
   taThap:[
    '“Đầu gối ngươi sắp chạm đất rồi kìa. Cứ quỳ xuống, trẫm ban cho ngươi một cái chết gọn!”',
    '“Khát rồi phải không? Chết trên cát nóng chính là kết cục của kẻ chống lại trẫm!”'
   ],
   duoi50:[
    '“Đủ rồi! Trẫm cho cả Hoàng Sa Điện này chôn vùi ngươi cùng với cát nóng!”',
    '“Phản tặc, ngươi thật sự chọc giận trẫm rồi đấy!”'
   ],
   duoi20:[
    '“Không thể nào… Một tên vô danh như ngươi mà cũng đòi lấy cả ngai lẫn giếng nước của trẫm!”',
    '“Sao trẫm không điều khiển được cát nữa? Đừng hòng cướp ngai của trẫm!”'
   ],
   thang:[
    '“Quét xác kẻ phản nghịch này ra ngoài điện. Đừng làm bẩn bậc đá của trẫm.”',
    '“Trẫm bắt cả sa mạc này phải quỳ. Phản tặc như ngươi cũng phải quỳ.”'
   ],
   chet:[
    '“Mở giếng đi. Để bọn trẻ uống trước.”',
    '“Ngai lạnh quá… Ngoài kia có mưa rồi sao?”'
   ],
   gapLaiThang:[
    '“Phản tặc chưa chết hẳn à? Còn dám bò lại Hoàng Sa Điện để trẫm giết lần nữa?”',
    '“Lần trước cát chưa lấp kín mặt ngươi sao? Tốt, lần này trẫm tự tay chôn!”'
   ],
   gapLaiThua:[
    '“Ngươi… chính ngươi đã xô đổ ngai của trẫm! Hôm nay trẫm lấy mạng ngươi để rửa nhục!”',
    '“Trẫm nhận ra dấu giày của ngươi ngay khi ngươi bước vào điện. Lần này ngươi đừng hòng bước ra nguyên vẹn!”'
   ]
  }
 },
 b6:{
  ten:'Xích Chú Sư',noi:'Hắc Thán Quật',tinhCach:'Thầy bùa điên cuồng trong hầm than, mê họa phù bằng máu, khâu miệng, dùng thế thân.',
  loi:{
   mo:[
    '“Ngươi vào Hắc Thán Quật mà chưa bị ai khâu miệng à? Để ta khâu cho!”',
    '“Ta vừa hết mực chu sa. May quá, lấy máu ngươi vẽ bùa cũng được!”'
   ],
   trung:[
    '“Cứ đánh đi! Ta đang thiếu máu để vẽ bùa đây!”',
    '“Đau thật đấy! Màu máu này mà vẽ lên bùa thì linh phải biết!”'
   ],
   ne:[
    '“Đồ ngu! Thứ ngươi vừa đánh là thế thân của ta!”',
    '“Chém trúng cái hình nhân giấy mà cũng hí hửng thế à? Ta đứng ngay sau lưng ngươi đây này!”'
   ],
   taThap:[
    '“Đừng ngã vội! Máu ngươi chảy thêm chút nữa mới đủ vẽ xong lá bùa này!”',
    '“Mặt ngươi trắng bệch rồi kìa! Đem ngươi làm hình nhân thế mạng thì khỏi phải tô mặt!”'
   ],
   duoi50:[
    '“Khá đấy! Để ta đốt hết đống bùa trong hầm than này cho ngươi chết cháy!”',
    '“Cười lên đi! Ta sắp đốt lá bùa này ngay sát cổ ngươi rồi!”'
   ],
   duoi20:[
    '“Không xong… Chỉ khâu đứt hết rồi… Ta không ngẩng đầu nổi nữa!”',
    '“Dừng tay! Ngươi mà chém rách lá bùa trên trán ta, cả hầm này sập mất!”'
   ],
   thang:[
    '“Ta có hình nhân mới rồi! Ta sẽ khâu mắt ngươi lại thật ngay ngắn.”',
    '“Hết giãy rồi à? Thế mới ngoan chứ!”'
   ],
   chet:[
    '“Lau hộ ta vết mực trên trán. Ta mỏi quá rồi.”',
    '“Chỉ khâu đứt hết rồi… Cuối cùng ta cũng được nghỉ…”'
   ],
   gapLaiThang:[
    '“Ơ kìa, hôm trước ngươi chạy thoát rồi mà còn mò về Hắc Thán Quật làm gì?”',
    '“Ta vẽ mặt ngươi lên hình nhân từ lần trước đây. Đứng im để ta vẽ nốt!”'
   ],
   gapLaiThua:[
    '“Ngươi dám quay lại hầm này à? Lần này ta làm hẳn ba hình nhân để ngươi tha hồ chém nhầm!”',
    '“Vết chém lần trước còn rát lắm. Đổi lại, hôm nay ta lấy gấp đôi máu ngươi!”'
   ]
  }
 },
 b7:{
  ten:'Tam Ngạc Khuyển',noi:'Hỏa Uyên',tinhCach:'Chó ba đầu hung dữ ở Hỏa Uyên, ba cái đầu hay cắn nhau giành thịt nhưng cùng lao vào xé mồi.',
  loi:{
   mo:[
    'Ba cái mõm cùng nhô ra khỏi khe lửa Hỏa Uyên, nước dãi nóng rỏ xuống đá nghe xèo xèo.',
    'Hai cái đầu hai bên gầm gừ giành lối đi, cái đầu giữa nhìn chằm chằm vào cổ ta.'
   ],
   trung:[
    'Một cái đầu tru lên. Hai cái kia ngoạm lấy nó.',
    'Lông nó cháy khét sau đòn của ta, cả ba cái đầu cùng quay lại nhe răng.'
   ],
   ne:[
    'Nó rụt cả ba cái đầu tránh đòn rồi nhe răng.',
    'Con chó ba đầu bật nhảy qua rãnh than đỏ, tránh gọn đường đánh của ta rồi lại chồm lên.'
   ],
   taThap:[
    'Ba cái đầu quay ra ba hướng, cái nào cũng thè lưỡi nhỏ dãi khi máu ta chảy xuống.',
    'Nó tru vang khắp Hỏa Uyên, cả ba cái đầu chực lao vào cắn ta.'
   ],
   duoi50:[
    'Cả ba cái đầu cùng ngửa cổ tru một tràng dài, tro lửa quanh Hỏa Uyên bốc lên mù mịt.',
    'Cái đầu giữa táp vào tai hai cái bên cạnh rồi cả con chó lao tới.'
   ],
   duoi20:[
    'Một cái đầu đã rũ xuống, máu chảy ròng ròng, nhưng hai cái còn lại vẫn cố rướn tới cắn ta.',
    'Bốn chân nó run trên nền đá nóng, nó không còn đủ hơi để gầm liền một tiếng.'
   ],
   thang:[
    'Nó chồm lên đè ta xuống nền tro nóng ở Hỏa Uyên, cả ba cái mõm áp sát mặt ta.',
    'Ta nghe ba cái đầu gầm gừ giành nhau ngay trên đầu rồi không còn thấy gì nữa.'
   ],
   chet:[
    'Cả ba cái đầu rúc vào nhau. Tiếng rên sau cùng nhỏ như tiếng chó con.',
    'Tam Ngạc Khuyển ngã vật bên khe lửa, ta đến gần không còn thấy hơi nóng từ người nó nữa.'
   ],
   gapLaiThang:[
    'Cả ba cái đầu cùng hít mũi, rồi nó vẫy đuôi và lao thẳng về phía ta.',
    'Nó lao ra khỏi khe Hỏa Uyên nhanh hơn lần trước, ba hàm răng va vào nhau lách cách.'
   ],
   gapLaiThua:[
    'Vết sẹo ngang mõm giữa vẫn chưa lành. Ba cái đầu không cắn nhau nữa mà cùng nhìn về phía ta.',
    'Tam Ngạc Khuyển hạ bụng sát đất và gầm nhỏ, nó không dám xông lên ngay như trận trước.'
   ]
  }
 },
 b8:{
  ten:'Lô Giám',noi:'Thiên Công Phường',tinhCach:'Quản lò đúc huyền thiết kiêu hãnh, nóng nảy, coi đối thủ như phôi sắt; vẫn canh cánh đám thợ trong lò.',
  loi:{
   mo:[
    '“Thiên Công Phường đang đúc mẻ lớn! Kẻ nào không biết cầm búa thì cút khỏi miệng lò!”',
    '“Tới tranh lõi trong lò của ta à? Đứng lại để ta thử xem xương ngươi có cứng bằng huyền thiết không!”'
   ],
   trung:[
    '“Ha! Ngươi tưởng thân thể ta dễ đập nát hơn huyền thiết sao?”',
    '“Ngươi đánh mạnh đấy! Nhưng muốn hạ được Lô Giám này thì còn phải đánh mạnh hơn nữa!”'
   ],
   ne:[
    '“Tay ngươi chậm thế thì chỉ có đứng quạt lò cho ta thôi!”',
    '“Ta đứng yên mà ngươi còn đánh hụt, thế mà cũng đòi vào Thiên Công Phường à?”'
   ],
   taThap:[
    '“Ngươi đứng không vững nữa rồi! Ta nện thêm một búa là ngươi nằm bẹp ngay!”',
    '“Hơi nóng trong xưởng làm ngươi lả rồi à? Đứng không vững thì nằm xuống đi!”'
   ],
   duoi50:[
    '“Được! Ngươi chịu nóng giỏi đấy! Ta kéo bễ cho lò nóng hết mức xem ngươi chịu nổi không!”',
    '“Lâu lắm rồi Thiên Công Phường mới nóng thế này! Lần này ta nện búa hết sức, đỡ lấy!”'
   ],
   duoi20:[
    '“Tay cầm búa của ta… sao lại run thế này? Lò sắp nguội rồi ư?”',
    '“Đừng đập hỏng khuôn đúc… Mẻ này còn chưa kịp ra lò!”'
   ],
   thang:[
    '“Ném hắn ra ngoài cửa xưởng. Đừng để máu hắn chảy dưới chân đe của ta.”',
    '“Ta đã bảo rồi, không chịu nổi nóng thì đừng bước vào Thiên Công Phường!”'
   ],
   chet:[
    '“Tắt lò… Thợ của ta còn ở trong!”',
    '“Búa nặng quá… Cho ta nghỉ một canh thôi…”'
   ],
   gapLaiThang:[
    '“Lần trước ta nện cho ngươi nằm bẹp mà ngươi còn dám vác mặt về lò à? Để ta nện lại từ đầu!”',
    '“Lần trước một búa đã gục, hôm nay ngươi định chịu được mấy búa?”'
   ],
   gapLaiThua:[
    '“Kẻ từng đập nứt giáp lò của ta lại tới rồi! Tốt, ta vừa tôi xong cây búa mới!”',
    '“Lần trước ngươi thắng nhờ lò nguội. Hôm nay lửa đang đỏ, vào đây!”'
   ]
  }
 },
 b9:{
  ten:'Trấn Đê Long',noi:'Diêm Kiều',tinhCach:'Giao long cổ quấn dưới chân đê Diêm Kiều, trầm nặng như nước lũ, không nói tiếng người.',
  loi:{
   mo:[
    'Mặt nước dưới chân cầu Diêm Kiều sủi bọt trắng. Trấn Đê Long trườn lên, cả nhịp cầu rung dưới sức nặng của nó.',
    'Gió tạt qua Diêm Kiều, ta ngửi thấy mùi tanh. Trấn Đê Long ngẩng đầu, hai cái râu quất nước bắn tung tóe.'
   ],
   trung:[
    'Một mảng vảy tróc ra. Ta thấy nước rỉ qua vết nứt trên da nó.',
    'Con rồng gầm lên, sóng dội mạnh vào mố cầu Diêm Kiều.'
   ],
   ne:[
    'Con rồng lặn xuống chân đê để tránh đòn của ta.',
    'Nó uốn mình lặn đi, ta chỉ đánh trúng bọt nước.'
   ],
   taThap:[
    'Nước đục tràn qua mắt cá chân ta, Trấn Đê Long hạ đầu xuống ngang ngực ta.',
    'Nó vòng đuôi ra sau, chặn đường ta lùi trên cầu Diêm Kiều.'
   ],
   duoi50:[
    'Trấn Đê Long ngửa cổ rống dài, nước sông dâng thêm một thước và đập ầm ầm vào đê.',
    'Vảy trên mình nó dựng đứng, nước lạnh phun mạnh ra từ các kẽ vảy.'
   ],
   duoi20:[
    'Móng nó tuột khỏi mố cầu, máu chảy xuống dòng nước lũ dưới đê.',
    'Nó cố quấn chặt lấy trụ Diêm Kiều, vừa thở khò khè vừa phun nước ra.'
   ],
   thang:[
    'Đuôi rồng quét ngang, hất ta khỏi mặt cầu Diêm Kiều xuống dòng nước xiết.',
    'Trấn Đê Long cuộn mình dưới chân đê, nước lại dâng lên.'
   ],
   chet:[
    'Trấn Đê Long buông móng khỏi mố cầu. Nước đã dâng suốt mấy đêm, giờ mới dừng lại.',
    'Đầu nó trượt khỏi mố cầu rồi chìm dần xuống sông, mặt nước cũng lặng lại.'
   ],
   gapLaiThang:[
    'Ta vừa bước lên cầu Diêm Kiều thì nước đã cuộn lên. Trấn Đê Long trườn thẳng về phía ta.',
    'Nó quất đuôi đúng chỗ ta từng ngã, bọt nước mặn bắn rát mặt.'
   ],
   gapLaiThua:[
    'Chỗ vảy tróc từ trận trước vẫn còn sẹo trắng. Con rồng gầm nhỏ và rụt cổ để ta không đánh tới.',
    'Trấn Đê Long quẫy cho sóng dâng cao hơn trước, nó vẫn không rời chân đê Diêm Kiều.'
   ]
  }
 },
 b10:{
  ten:'Điểm Thi Sứ',noi:'Thủy Táng Địa Cung',tinhCach:'Kẻ cầm bút đồng điểm danh quan tài trong địa cung, ám ảnh con số và sổ tử, xưng bản sứ.',
  loi:{
   mo:[
    '“Một, hai, ba… Ồ, ngươi còn sống mà đã tự mò vào Thủy Táng Địa Cung à! Đứng vào hàng đi!”',
    '“Bản sứ còn thiếu đúng một người nữa là đủ một trăm cái quan tài. Ngươi tới thật đúng lúc!”'
   ],
   trung:[
    '“Khốn kiếp! Ngươi làm bản sứ đếm nhầm rồi!”',
    '“Ngươi làm đổ hết mực của bản sứ rồi! Ngươi có biết phải đếm lại từ đầu phiền thế nào không?”'
   ],
   ne:[
    '“Bản sứ đếm được chín mươi chín cái xác! Ha ha, vừa khéo còn thiếu ngươi!”',
    '“Đừng nhúc nhích! Thi thể mà cứ nhảy qua nhảy lại thì làm sao bản sứ ghi sổ?”'
   ],
   taThap:[
    '“Ngươi sắp gục rồi kìa! Để bản sứ đánh dấu bên cạnh tên ngươi trước!”',
    '“Đừng cố thở nữa. Nằm xuống cạnh chín mươi chín cái xác kia đi!”'
   ],
   duoi50:[
    '“Ồn ào quá! Im hết cho bản sứ đếm!”',
    '“Ngươi không chịu vào quan tài thì bản sứ gọi cả chín mươi chín cỗ dậy kéo ngươi xuống!”'
   ],
   duoi20:[
    '“Chín mươi tám… chín mươi chín… Không, sao bản sứ không đọc nổi sổ nữa rồi?”',
    '“Bút gãy rồi… Bản sứ cũng không cầm nổi bút nữa…”'
   ],
   thang:[
    '“Bản sứ đếm đủ một trăm rồi! Thủy Táng Địa Cung có đủ xác rồi đấy.”',
    '“Nằm yên nhé. Bản sứ sẽ đóng nắp quan tài thật khít cho ngươi.”'
   ],
   chet:[
    '“Đủ một trăm rồi. Lần này bản sứ tính cả mình.”',
    '“Một trăm… Bản sứ đếm đủ rồi… Không cần đếm nữa…”'
   ],
   gapLaiThang:[
    '“Lạ thật! Bản sứ đã tưởng ngươi chết rồi, sao còn bò được ra khỏi quan tài?”',
    '“Chạy khỏi hàng là phạm quy đấy! Mau nằm lại chỗ cũ cho bản sứ!”'
   ],
   gapLaiThua:[
    '“Ngươi là kẻ phá sổ lần trước! Hôm nay bản sứ mang bút mới để ghi tên ngươi vào sổ người chết!”',
    '“Ngươi làm loạn cả hàng quan tài trong địa cung. Hôm nay phải đền bằng chính xác ngươi!”'
   ]
  }
 },
 b11:{
  ten:'Cừu Liệt',noi:'Khai Môn Đài',tinhCach:'Đường chủ Liệp Hồn Đường, kẻ bắt tay Dị Quân giữ lõi thứ chín; tàn nhẫn, thực dụng, ngạo mạn.',
  loi:{
   mo:[
    '“Cuối cùng ngươi cũng bò được lên tới Khai Môn Đài. Lõi thứ chín này là phần của Liệp Hồn Đường, đừng giơ tay bẩn vào.”',
    '“Vân Đằng chết ngoài đê rồi, một mình ngươi còn định cứu tất cả mọi người sao? Ngươi tự tin quá đấy.”'
   ],
   trung:[
    '“Hừ! Ngươi đánh yếu thế mà cũng dám lên Khai Môn Đài đòi mạng ta?”',
    '“Ngươi đánh khá hơn hồi ở bến Vô Ảnh Tân nhiều đấy. Nhưng ngươi vẫn chưa chạm được vào cổ ta!”'
   ],
   ne:[
    '“Ngươi chậm quá! Đánh kiểu này mà ngươi vẫn sống được tới hôm nay à?”',
    '“Ngươi vẫn vung đao bừa bãi như trước. Mấy lần phải bỏ chạy mà vẫn không chừa à?”'
   ],
   taThap:[
    '“Hết hơi rồi à? Quỳ xuống giao đồ ra, ta cho ngươi chết nhanh hơn lũ lính Đồng Tế Minh!”',
    '“Nhìn máu dưới chân ngươi kìa. Đánh không lại mà còn cố bảo vệ người khác thì chỉ có chết!”'
   ],
   duoi50:[
    '“Tốt! Ngươi đánh được đến thế thì Cừu Liệt ta phải đánh hết sức rồi!”',
    '“Ngươi tưởng Dị Quân sẽ thua lũ người rách rưới dưới đê kia sao? Ta chỉ chọn đứng về bên sẽ thắng!”'
   ],
   duoi20:[
    '“Khốn kiếp… Ta lại sắp thua một thằng vô danh từ bến đò sao?!”',
    '“Cổng trên Khai Môn Đài sắp mở rồi! Ngươi giết ta thì Dị Quân và lũ quái cũng tràn sang thôi!”'
   ],
   thang:[
    '“Ngươi hết đường sống rồi. Ta vứt xác ngươi xuống chân đài để lấy thêm máu cho Huyết Tế.”',
    '“Thấy chưa? Kẻ biết tính toán mới sống được tới ngày cổng mở, không phải lũ anh hùng rơm!”'
   ],
   chet:[
    '“Hừ… Ta thua rồi thì Dị Quân chẳng giữ lời với ta đâu…”',
    'Cừu Liệt chống vũ khí xuống nền đá Khai Môn Đài rồi ngã vật xuống, mắt vẫn nhìn trừng trừng về phía lõi thứ chín.'
   ],
   gapLaiThang:[
    '“Lại bò lên đây nữa à? Lần trước ta đánh ngươi chưa đủ đau hay ngươi quên đường chạy rồi?”',
    '“Ngươi sống dai thật đấy. Nhưng lần này lên Khai Môn Đài, ngươi sẽ chết và máu ngươi sẽ nuôi Huyết Tế!”'
   ],
   gapLaiThua:[
    '“Ngươi lại tìm tới ta? Tốt, lần trước ngươi đánh ta thua trên đài này, hôm nay Cừu Liệt ta sẽ đánh cho ngươi đau gấp đôi!”',
    '“Đừng tưởng thắng được ta một lần là coi thường Liệp Hồn Đường. Lần này ta không giữ tay đâu!”'
   ]
  }
 },
 b12:{
  ten:'Tảo Bà',noi:'Hải Tảo Cung',tinhCach:'Bà lão ma tóc rong dưới cung nước, xưng bà, lúc ghê rợn lúc lẫn lộn chuyện bếp núc.',
  loi:{
   mo:[
    '“Ai lội xuống Hải Tảo Cung làm đục nước gội đầu của bà thế kia?”',
    '“Khách quý tới thăm bà à? Lại gần đây, bà lấy rong quấn cho ấm!”'
   ],
   trung:[
    '“Đồ mất dạy! Ngươi dám xé áo liệm của bà à!”',
    '“Á! Đồ mất dạy, dám cắt tóc của bà ngay trong nhà bà!”'
   ],
   ne:[
    '“Lại đây, bà chải tóc cho. Xuống âm phủ cũng phải cho tươm tất chứ!”',
    '“Con đánh hụt rồi! Bà già rồi mà dưới nước vẫn bơi nhanh hơn con đấy!”'
   ],
   taThap:[
    '“Mặt mũi tái mét rồi kìa. Nằm xuống đây, bà ru cho một giấc!”',
    '“Máu chảy ướt áo rồi! Để bà lấy rong bọc lại cho khỏi lạnh nhé!”'
   ],
   duoi50:[
    '“Ngươi càng đánh càng hỗn! Để bà gọi lũ dưới đáy giếng lên dạy ngươi một bài học!”',
    '“Ngươi xé áo liệm của bà tơi tả rồi! Hôm nay bà bắt ngươi ở lại vá cho xong!”'
   ],
   duoi20:[
    '“Đừng đánh nữa… Lưng bà đau lắm rồi… Nước lạnh buốt tận xương…”',
    '“Tóc bà rụng hết rồi… Mai lấy gì chải đây…”'
   ],
   thang:[
    '“Ngoan nào, ở lại Hải Tảo Cung với bà. Trên bờ ồn ào lắm.”',
    '“Nằm im đi con, bà phủ rong lên cho ấm.”'
   ],
   chet:[
    '“Cháo trên bếp… nhớ bắc xuống con nhé.”',
    '“Tối rồi… Đóng cửa giếng lại đi kẻo gió lùa…”'
   ],
   gapLaiThang:[
    '“Ơ, đứa trẻ hôm trước lại xuống thăm bà đấy à? Lần này ở hẳn đây nhé!”',
    '“Lược bà vẫn để sẵn bên thành giếng đây, lại đây bà chải nốt cho!”'
   ],
   gapLaiThua:[
    '“Lại là cái đứa xé áo bà hôm trước! Hôm nay bà không nhẹ tay nữa đâu!”',
    '“Mày dám xuống Hải Tảo Cung lần nữa à? Rong dưới này mọc dài hơn rồi đấy!”'
   ]
  }
 },
 b13:{
  ten:'Ngọc Sư',noi:'Ngọc Lăng',tinhCach:'Kẻ cuồng ngọc trong lăng cổ, tàn độc, thích khảm xương mắt người vào ngọc.',
  loi:{
   mo:[
    '“Vào Ngọc Lăng thì đừng đụng bừa, ngươi làm xước viên ngọc nào là ta lột da ngươi!”',
    '“Đôi mắt ngươi sáng đấy… Ta gắn vào hai hốc mắt bức tượng kia là vừa!”'
   ],
   trung:[
    '“Đánh hỏng viên ngọc này, ta lấy đôi mắt ngươi mà khảm vào!”',
    '“Đồ thô lỗ! Ngươi biết ta phải mài miếng ngọc đó bao nhiêu năm không?!”'
   ],
   ne:[
    '“Ngươi ngắm đủ chưa? Đến lượt ta rút đao!”',
    '“Ngươi vung thứ vũ khí nặng chịch ấy thì làm sao đánh trúng ta?”'
   ],
   taThap:[
    '“Đừng ngã úp mặt! Ngươi mà làm trầy mắt thì ta còn lấy gì gắn lên tượng!”',
    '“Máu đỏ nhỏ lên ngọc trắng đẹp thật đấy… Thêm chút nữa đi!”'
   ],
   duoi50:[
    '“Ngươi dám làm nứt áo ngọc của ta! Ta sẽ lấy từng đốt xương của ngươi ra mà mài!”',
    '“Được lắm! Để ta lấy đao khắc ngọc rạch da ngươi!”'
   ],
   duoi20:[
    '“Ngọc vỡ hết rồi… Từng mảnh rơi xuống nền lăng… Ta không vá lại được nữa!”',
    '“Đừng đập nữa! Viên cuối cùng trong ngực ta còn chưa mài xong!”'
   ],
   thang:[
    '“Đứng im nào… Ta sẽ lấy đôi mắt trước, rồi tới đốt ngón tay.”',
    '“Ngọc Lăng lại có thêm một món trưng bày mới.”'
   ],
   chet:[
    '“Viên ngọc trong túi áo ta… trả lại cho chủ cũ.”',
    '“Vết nứt này… rốt cuộc cũng không mài mất được…”'
   ],
   gapLaiThang:[
    '“Ồ, ngươi lại tự mò tới Ngọc Lăng à? Lần này ta sẽ giữ ngươi lại để khắc cho xong!”',
    '“Đôi mắt ngươi vẫn còn nguyên kia kìa. Tốt lắm, đỡ công ta đi tìm!”'
   ],
   gapLaiThua:[
    '“Chính ngươi đã đập vỡ bộ sưu tập của ta! Hôm nay ta lấy xương ngươi làm đồ thay thế!”',
    '“Vết nứt ngươi để lại lần trước, ta vẫn chưa mài hết. Vào đây!”'
   ]
  }
 },
 b14:{
  ten:'Hổ Phách Phong',noi:'Mật Phong Sào',tinhCach:'Ong chúa hổ phách trong tổ mật cổ, nhanh và sắc, không nói tiếng người.',
  loi:{
   mo:[
    'Tiếng vo ve vang khắp Mật Phong Sào. Hổ Phách Phong đáp xuống một mảng nhựa vàng, cái ngòi đen của nó khẽ rung.',
    'Phấn vàng rơi từ nóc tổ xuống. Nó vỗ đôi cánh trong suốt rồi lao thẳng về phía ta.'
   ],
   trung:[
    'Cánh ong quạt tung bụi phấn vàng.',
    'Vỏ bụng màu hổ phách của nó nứt ra, nhựa đặc nhỏ xuống nền tổ.'
   ],
   ne:[
    'Hổ Phách Phong tránh đòn, bay sượt qua đầu ta.',
    'Nó lách sang một bên, ta nghe tiếng cánh đập ngay sát tai.'
   ],
   taThap:[
    'Hổ Phách Phong lượn vòng trên đầu ta, mỗi lượt sà xuống lại rải thêm lớp mật dính đặc quanh chân.',
    'Ta nghe tiếng vo ve sát gáy, nó đã bay ra sau để chích vào cổ ta.'
   ],
   duoi50:[
    'Nó vỗ cánh mạnh đến mức từng tảng sáp vàng rơi khỏi nóc Mật Phong Sào.',
    'Hổ Phách Phong rít chói tai và vỗ cánh nhanh đến mức ta không nhìn rõ cánh nó nữa.'
   ],
   duoi20:[
    'Một bên cánh đã rách mất nửa, nó bay loạng choạng mà vẫn cố chích ta.',
    'Lớp nhựa hổ phách bọc ngực nó vỡ vụn, nó bay sát đất mà vẫn bám quanh tổ.'
   ],
   thang:[
    'Lớp mật vàng đặc nhanh chóng đông cứng quanh tay chân ta. Tiếng vo ve xa dần trong vòm tổ.',
    'Hổ Phách Phong đáp xuống cạnh ta và phủ thêm một lớp nhựa lên người ta.'
   ],
   chet:[
    'Hai cánh nó dính chặt vào vũng mật, nó không cất lên nổi nữa.',
    'Hổ Phách Phong rơi xuống nền sáp vỡ, tiếng vo ve trong Mật Phong Sào lặng hẳn.'
   ],
   gapLaiThang:[
    'Hổ Phách Phong vừa thấy ta đã sà xuống ngay, giống hệt lần trước nó dùng mật trói ta.',
    'Nó đập cánh làm nóc tổ rung lên rồi phun mật bịt kín lối ra.'
   ],
   gapLaiThua:[
    'Cánh mới của nó còn vệt sẹo sẫm. Lần này nó bay cao hơn, tránh tầm với của ta trước khi lao xuống.',
    'Tiếng vo ve trong Mật Phong Sào to hơn trước, nó bay vòng quanh chứ không lao vào ta ngay.'
   ]
  }
 },
 b15:{
  ten:'Hôi Thạch Cự Nhân',noi:'Tàn Hôi Quật',tinhCach:'Người đá ghép từ đá vụn và tro cốt trong hang tro, chậm mà nặng kinh hồn.',
  loi:{
   mo:[
    'Đống đá giữa Tàn Hôi Quật đứng dậy, tro trắng rơi đầy xuống từ kẽ vai nó.',
    'Ta nghe hai tảng đá cọ vào nhau. Hôi Thạch Cự Nhân giơ bàn tay đá chắn kín cửa hang.'
   ],
   trung:[
    'Đá rơi lộp bộp. Một bàn tay nhỏ thò ra khỏi khe đá rồi rụt vào ngay.',
    'Mảng đá trên vai nó vỡ rụng, để lộ lớp tro nóng hổi đang bốc khói bên trong.'
   ],
   ne:[
    'Nó rụt đầu vào giữa hai vai để né đòn.',
    'Nó đưa hai tay đá lên đỡ trước ngực, vũ khí của ta chỉ làm mặt đá tóe lửa.'
   ],
   taThap:[
    'Nó tiến đến gần, che hết ánh sáng trước mặt ta và làm nền Tàn Hôi Quật rung lên.',
    'Tro rơi đầy mắt ta, khi nhìn lại ta đã thấy nó giơ nắm đấm đá lên quá đầu.'
   ],
   duoi50:[
    'Đá rời dưới nền hang lăn về phía nó rồi lấp vào các vết nứt trên người nó.',
    'Hôi Thạch Cự Nhân đập hai nắm tay vào nhau làm tro nóng bay mù cả hang.'
   ],
   duoi20:[
    'Nửa thân trên của nó nghiêng hẳn sang một bên, mỗi lần nó lê chân là đá vụn lại rơi xuống.',
    'Tro đỏ trong vết nứt giữa ngực nó đã gần tắt.'
   ],
   thang:[
    'Nó nện nắm tay đá xuống, nền hang lún dưới lưng ta. Tro trắng rơi dần xuống mặt ta.',
    'Hôi Thạch Cự Nhân ngồi xuống giữa Tàn Hôi Quật và không nhúc nhích nữa.'
   ],
   chet:[
    'Từng tảng đá rơi khỏi người nó. Đống tro còn in chỗ nó vừa nằm.',
    'Nó đổ xuống thành một đống đá vụn, chỉ còn ít khói bay lên trần hang.'
   ],
   gapLaiThang:[
    'Nó đứng dậy nhanh hơn trước, trên mu bàn tay đá vẫn còn vết máu khô từ trận cũ.',
    'Hôi Thạch Cự Nhân chắn cửa Tàn Hôi Quật và khom vai, chuẩn bị lao vào ta lần nữa.'
   ],
   gapLaiThua:[
    'Thân nó ghép lại từ nhiều tảng đá sắc cạnh hơn. Nó giơ tay che kỹ vết nứt giữa ngực ngay từ đầu.',
    'Tiếng đá cọ nhau trong Tàn Hôi Quật to hơn trước, lần này nó cử động nhanh hơn.'
   ]
  }
 },
 b16:{
  ten:'Nhật Bức',noi:'Nhật Thực Đàn',tinhCach:'Dơi quỷ trên đàn nhật thực, khát tủy sống, thích lao từ bóng tối trên cao.',
  loi:{
   mo:[
    'Ánh sáng trên Nhật Thực Đàn bỗng tối sầm. Nhật Bức treo ngược trên mái đàn, xòe cánh đen và nhe nanh.',
    'Ta nghe một tiếng rít chói tai. Nhật Bức buông móng, lao thẳng xuống chỗ ta.'
   ],
   trung:[
    'Đôi cánh bị đánh thủng bốc mùi khét như tóc cháy.',
    'Nó rít ré lên, máu đen nhỏ từng giọt xuống nền đá Nhật Thực Đàn.'
   ],
   ne:[
    'Nhật Bức lộn ngược, sượt qua tai ta.',
    'Nó gập cánh tránh đòn rồi bay lên mái đàn, ngoài tầm đánh của ta.'
   ],
   taThap:[
    'Nhật Bức bay vòng ngay trên đầu ta, nước dãi nhỏ xuống từ hai cái nanh trắng.',
    'Nó rít liên tục làm tai ta ù đi, đôi cánh đen đã sà xuống ngay trước mắt ta.'
   ],
   duoi50:[
    'Nó xòe cánh che hết ánh sáng, cả Nhật Thực Đàn tối om.',
    'Nhật Bức cào móng vào đá và rít dài, gió lạnh từ cánh nó tạt ngang mặt đàn.'
   ],
   duoi20:[
    'Cánh nó thủng nhiều chỗ nên không bay cao nổi, nó bò trên đá, nhe nanh lao về phía ta.',
    'Nó thở khò khè, miệng bắn ra vài đốm lửa đen khi cố lao xuống lần nữa.'
   ],
   thang:[
    'Đôi nanh lạnh buốt cắm vào gáy ta. Cả Nhật Thực Đàn tối đen không còn một tia sáng.',
    'Nhật Bức cuốn đôi cánh quanh mình, treo ngược trở lại mái đàn.'
   ],
   chet:[
    'Nó cố bám lấy mái hiên thêm một lần rồi rơi hẳn.',
    'Nó nằm gập cánh trên nền đá, nắng lại chiếu vào Nhật Thực Đàn.'
   ],
   gapLaiThang:[
    'Nó nghe tiếng ta bước lên bậc đàn thì lao xuống ngay, không chờ ta đến gần.',
    'Nó bay một vòng ngay trên đầu ta, há miệng nhe nanh.'
   ],
   gapLaiThua:[
    'Cánh nó còn vết rách từ trận trước. Lần này Nhật Bức nép dưới mái tối để ta khó nhìn thấy.',
    'Nó rít to hơn trước và nhìn chằm chằm vào tay cầm vũ khí của ta.'
   ]
  }
 },
 b17:{
  ten:'Miên Ảnh',noi:'Miên Các',tinhCach:'Bóng ma ru ngủ trong Miên Các, ám ảnh giấc mộng, nổi điên khi bị đánh thức.',
  loi:{
   mo:[
    '“Suỵt… Đi khẽ thôi. Ai bước vào Miên Các cũng phải nhắm mắt lại.”',
    '“Ngươi thức lâu quá rồi. Để ta hát một khúc ru ngươi ngủ yên trong các này nhé?”'
   ],
   trung:[
    '“Câm miệng! Ngươi còn làm ồn nữa thì ta cho cả nhà ngươi ngủ mãi!”',
    '“Ồn ào quá! Ngươi đánh thế này thì ta ngủ làm sao được?!”'
   ],
   ne:[
    '“Ha ha, ngươi cứ việc giết ta trong mộng đi!”',
    '“Ngươi chém vào chỗ trống rồi! Mắt ngươi díu lại rồi kìa!”'
   ],
   taThap:[
    '“Mí mắt nặng rồi phải không? Ngả xuống đi, trong mộng không đau đâu.”',
    '“Thêm một nhịp thở nữa thôi… Ngươi sẽ quên hết chuyện ngoài kia.”'
   ],
   duoi50:[
    '“Đủ rồi! Ngươi không chịu ngủ thì ta nhốt ngươi luôn trong Miên Các!”',
    '“Tiếng vũ khí của ngươi chói tai quá! Ta phải đóng hết cửa Miên Các lại!”'
   ],
   duoi20:[
    '“Trời sắp sáng rồi sao? Không… Đừng kéo rèm lên! Ta chưa muốn tỉnh!”',
    '“Ta không hát ru nổi nữa rồi… Sao ngươi vẫn còn mở mắt thế?!”'
   ],
   thang:[
    '“Ngủ đi. Trong Miên Các này, không ai gọi ngươi dậy nữa đâu.”',
    '“Ngươi im rồi… Để ta kéo rèm cho ngươi ngủ.”'
   ],
   chet:[
    '“Đừng đánh thức ta nữa.”',
    '“Cuối cùng… cũng không còn phải mơ thấy gì nữa…”'
   ],
   gapLaiThang:[
    '“Lại mộng du quay về Miên Các à? Lần này ngủ sâu hơn một chút nhé.”',
    '“Giấc ngủ trước chưa đủ hay sao mà ngươi lại tìm tới ta?”'
   ],
   gapLaiThua:[
    '“Kẻ đánh thức ta lần trước… Ngươi không để ta yên được một đêm sao?!”',
    '“Ngươi lại mang cái áo phơi nắng vào đây rồi. Lần này ngươi ở lại đây luôn đi!”'
   ]
  }
 },
 b18:{
  ten:'Thủ Tháp Kiêu',noi:'Thí Luyện Tháp · Tầng 10',tinhCach:'Cú quỷ canh tầng 10 Thí Luyện Tháp, mắt vàng lạnh, săn mồi từ trên cao.',
  loi:{
   mo:[
    'Ta thấy hai mắt vàng mở ra trên xà gỗ tối ở tầng 10. Thủ Tháp Kiêu quay đầu nhìn ta rồi dang cánh.',
    'Một tiếng kêu rợn gáy vang trên đỉnh tháp. Móng vuốt sắc của nó cào rít trên lan can đá.'
   ],
   trung:[
    'Một chiếc lông đen rơi xuống cạnh chân ta khi ta đánh trúng nó.',
    'Nó vỗ cánh loạn xạ, một chùm lông đen rụng lả tả quanh nền tháp.'
   ],
   ne:[
    'Nó bay lên cao tránh đòn, đôi mắt vàng vẫn dõi theo ta.',
    'Không một tiếng động, con cú đã đáp sang cột đá phía đối diện.'
   ],
   taThap:[
    'Thủ Tháp Kiêu liếm mỏ, ta vừa lảo đảo là nó sà xuống.',
    'Nó đậu im trên xà, ta thấy bóng nó phủ xuống vai ta.'
   ],
   duoi50:[
    'Nó kêu lên một tràng chói tai, quạt cánh cuốn bụi mù kín cả mặt sàn tầng 10.',
    'Ta thấy đôi mắt vàng của nó trong bóng tối, nó đã bắt đầu sà xuống nhanh hơn và khó tránh hơn.'
   ],
   duoi20:[
    'Một cánh xệ xuống quệt sàn đá, nhưng chiếc mỏ cong vẫn chĩa thẳng về phía mắt ta.',
    'Nó cố bật lên xà cao mà trượt móng, đành lao thẳng vào ta ở tầm thấp.'
   ],
   thang:[
    'Nó dùng móng ghì chặt vai ta xuống sàn đá. Nó nhìn ta không chớp mắt.',
    'Thủ Tháp Kiêu bay trở lại lên xà, tầng 10 lại im ắng.'
   ],
   chet:[
    'Con cú gập cánh. Ta không còn nghe tiếng móng nó cào trên đá.',
    'Nó từ từ nhắm mắt rồi ngã nghiêng bên chân cột.'
   ],
   gapLaiThang:[
    'Thủ Tháp Kiêu quay đầu nhìn ta bước lên tầng 10, móng nó gõ lộc cộc trên xà gỗ.',
    'Nó lao xuống không cần thăm dò, nhắm thẳng vào chỗ ta từng sơ hở.'
   ],
   gapLaiThua:[
    'Trên cánh nó còn một chỗ trụi lông từ trận trước. Con cú bay cao ngoài tầm đánh và nhìn chằm chằm vào ta.',
    'Nó rít trầm cảnh báo ngay khi ta vừa đặt chân lên sàn tầng 10.'
   ]
  }
 },
 b19:{
  ten:'Kim Chu',noi:'Thí Luyện Tháp · Tầng 20',tinhCach:'Nhện tơ vàng giăng kén khắp tầng 20, kiên nhẫn và hiểm độc.',
  loi:{
   mo:[
    'Tơ vàng giăng kín trần tầng 20. Kim Chu tụt từ trần xuống, ta thấy rõ cả tám con mắt đen của nó.',
    'Mũi giày ta vừa chạm một sợi tơ thì cả tấm lưới rung lên, Kim Chu lập tức bò ra khỏi kẽ tường.'
   ],
   trung:[
    'Nó giãy cái chân vừa gãy làm cả tấm lưới rung lên.',
    'Dịch xanh bắn ra từ khớp chân nó, làm đứt mấy sợi tơ vàng gần đó.'
   ],
   ne:[
    'Nó bám tơ kéo mình lên cao để tránh đòn.',
    'Nó chạy bằng cả tám chân trên lưới mà không gây tiếng động, nhát đánh của ta không trúng.'
   ],
   taThap:[
    'Tơ vàng đã quấn quá cổ chân ta, Kim Chu từ từ bò xuống, nước độc nhỏ ra từ hai cái nanh.',
    'Mỗi bước ta lùi lại dính thêm một lớp lưới mới. Nó đang thong thả chờ ta kiệt sức.'
   ],
   duoi50:[
    'Kim Chu phun liền mấy chùm tơ vàng che kín lối thoát tầng 20, ép ta vào giữa lưới.',
    'Tám chân nó gõ dồn dập trên nền đá, nó bò vòng quanh ta nhanh hơn hẳn.'
   ],
   duoi20:[
    'Nửa số chân nó đã gãy, Kim Chu vẫn cố nhả thêm một sợi tơ quấn lấy cổ tay ta.',
    'Tấm lưới vàng rách tả tơi, nó co mình run rẩy nhưng vẫn nhe nanh về phía ta.'
   ],
   thang:[
    'Tơ vàng quấn kín từ vai xuống chân ta. Giờ ta cũng bị treo giữa tầng 20 như những cái kén kia.',
    'Kim Chu bò chậm rãi quanh cái kén mới rồi rút lên góc tối trên trần.'
   ],
   chet:[
    'Kim Chu rơi xuống, chân co dần. Trong mấy cái kén, ta thấy những con mồi còn sống cựa quậy.',
    'Tám mắt nó không còn sáng nữa. Tơ vàng quanh phòng chùng xuống rồi rơi xuống nền đá.'
   ],
   gapLaiThang:[
    'Tấm lưới tầng 20 giăng dày hơn lần trước. Vừa thấy ta, Kim Chu tụt xuống ngay trước mặt.',
    'Tơ nó nhả ra nhắm thẳng vào cổ chân ta, đúng nơi lần trước ta bị trói.'
   ],
   gapLaiThua:[
    'Kim Chu bám chặt ở góc trần tầng 20, vừa nghe tiếng chân ta đã kéo căng lưới.',
    'Mấy cái chân mới mọc còn nhỏ hơn trước, nó không lao xuống ngay mà chờ ta dính tơ.'
   ]
  }
 },
 b20:{
  ten:'Cốt Vương',noi:'Thí Luyện Tháp · Tầng 30',tinhCach:'Vua xương bãi tha ma tầng 30, xưng bản vương, điên cuồng bảo vệ đống hài cốt.',
  loi:{
   mo:[
    '“Ai dám giẫm lên xương dân của bản vương? Quỳ xuống ngay trên tầng 30 mà nhận tội!”',
    '“Ngai của bản vương vừa thiếu một cái sọ nguyên vẹn. Ngươi đến đúng lúc lắm, bản vương sẽ lấy đầu ngươi thay vào!”'
   ],
   trung:[
    '“Ngươi dám phá hài cốt của con ta! Bản vương sẽ bắt ngươi đền bằng xương của chính ngươi!”',
    '“Khốn kiếp! Ngươi vừa đập vỡ xương sườn của đại tướng bản vương đấy!”'
   ],
   ne:[
    '“Mỗi bộ xương ngươi phá, bản vương sẽ lấy một mạng người. Ngươi có mấy mạng mà đền?”',
    '“Chém vào không khí mà cũng đòi làm gãy xương bản vương sao?”'
   ],
   taThap:[
    '“Máu thịt rồi cũng thối hết. Để bản vương lột sạch thịt ngươi cho còn trơ xương!”',
    '“Ngươi ngã đi! Bản vương chỉ còn thiếu một bộ xương nữa là đủ quân!”'
   ],
   duoi50:[
    '“Đứng dậy hết đi! Lũ xương ở tầng 30, xông vào xé xác nó cho bản vương!”',
    '“Ngươi đập vỡ bao nhiêu, bản vương ghép lại bấy nhiêu!”'
   ],
   duoi20:[
    '“Xương sống của bản vương gãy rồi… Không, đừng để vương miện rơi xuống đất!”',
    '“Đừng đạp lên chúng… Chúng còn chưa kịp yên nghỉ…”'
   ],
   thang:[
    '“Nằm xuống đi. Bản vương sẽ xếp bộ xương của ngươi vào hàng lính dưới đài.”',
    '“Tầng 30 lại yên ắng. Chỉ còn tiếng xương va vào nhau.”'
   ],
   chet:[
    '“Đừng chôn chung. Chúng nó không ưa nhau.”',
    '“Ngai sụp rồi… Để bọn ta nằm yên một chỗ đi…”'
   ],
   gapLaiThang:[
    '“Lần trước ngươi suýt chết đấy! Bản vương đã chừa sẵn chỗ trên ngai cho cái sọ của ngươi!”',
    '“Còn dám quay lại tầng 30? Lần này ta rút từng đốt xương sống ngươi ra!”'
   ],
   gapLaiThua:[
    '“Ngươi lại tới phá bãi xương của bản vương à? Lần này ta ghép giáp bằng xương cứng nhất!”',
    '“Hôm trước ngươi đập nát ngai của bản vương, hôm nay ngươi phải đền mạng!”'
   ]
  }
 },
 b21:{
  ten:'Đao Phủ',noi:'Thí Luyện Tháp · Tầng 40',tinhCach:'Đao phủ khát máu ở tầng 40, xưng lão tử/ta, khoái trá khi chém nhưng ngầm mong được kết liễu gọn.',
  loi:{
   mo:[
    '“Lên tới tầng 40 rồi à? Rửa cổ sạch chưa, để lão tử thử lưỡi đao mới mài!”',
    '“Lại có đứa chìa cổ ra cho lão tử chém! Đừng chạy, đứng yên để lão tử thử đao!”'
   ],
   trung:[
    '“Ngươi chém khá đấy! Giết ngươi xong, lão tử giữ đao của ngươi!”',
    '“Chém sâu đấy! Cuối cùng cũng có đứa làm lão tử đổ máu thật!”'
   ],
   ne:[
    '“Ha ha! Cổ ta ở trên vai, ngươi chém vào đâu đấy?”',
    '“Lệch cả thước! Với tay nghề này thì làm sao chặt đầu lão tử được?”'
   ],
   taThap:[
    '“Đưa cổ ra đi! Lão tử hứa chém một nhát là đứt, ngươi không phải đau lâu đâu!”',
    '“Run tay rồi à? Thế thì để lão tử kết thúc hộ ngươi!”'
   ],
   duoi50:[
    '“Sướng thật! Lâu lắm rồi lão tử mới gặp kẻ đủ sức lấy mạng mình ngay trên pháp trường!”',
    '“Lưỡi đao lão tử nóng rực rồi! Để xem lần này có chặt đứt cổ ngươi không!”'
   ],
   duoi20:[
    '“Tốt… Tốt lắm… Nhắm thẳng vào cổ ta đây này, đừng có run tay!”',
    '“Lão tử chém hàng trăm cái đầu rồi, giờ mới gặp được kẻ đủ sức chém lại mình!”'
   ],
   thang:[
    '“Một nhát là xong! Nhưng mà chán thật… Lại phải ngồi mài đao chờ đứa sau.”',
    '“Cổ ngươi mềm hơn lão tử tưởng. Thôi, nằm đó đi.”'
   ],
   chet:[
    '“Một nhát thôi… Ta xin ngươi.”',
    '“Ngươi chém gọn lắm… Cuối cùng cũng tới lượt lão tử được nghỉ…”'
   ],
   gapLaiThang:[
    '“Ơ, hôm trước lão tử chém rụng đầu ngươi rồi mà ngươi vẫn leo lại được lên tầng 40 à? Để lão tử chém lại!”',
    '“Lần trước một nhát chưa đủ nhớ sao? Bước lên thớt đi!”'
   ],
   gapLaiThua:[
    '“Ngươi quay lại thăm lão tử à? Tốt, lần này xem ai hạ đao nhanh hơn!”',
    '“Vết chém trên cổ ta vẫn còn đây. Nào, thử lại tay nghề xem!”'
   ]
  }
 },
 b22:{
  ten:'Tử Quỷ',noi:'Thí Luyện Tháp · Tầng 50',tinhCach:'Quỷ chết đi sống lại tầng 50, điên dại, khoái cảm giác đau đớn vì chứng minh mình còn tồn tại.',
  loi:{
   mo:[
    '“Tầng 50 lạnh quá, ta sắp quên mất cảm giác bị chém rồi! Nhanh lên, đánh ta đi!”',
    '“Ngươi còn sống à? Lại gần cho ta sưởi tay, hay rút vũ khí chém ta một nhát thật đau đi!”'
   ],
   trung:[
    '“Đau! Ha ha ha, ta còn biết đau! Đánh nữa đi!”',
    '“Đúng rồi! Mạnh nữa lên! Chém rách ngực ta ra xem còn tim không!”'
   ],
   ne:[
    '“Muốn giết ta lần thứ hai? Đến đây!”',
    '“Chém hụt rồi! Thế thì làm sao ta thấy đau được chứ?!”'
   ],
   taThap:[
    '“Đừng chết trước ta chứ! Ngươi mà gục thì lấy ai đánh ta nữa?!”',
    '“Máu ngươi nóng thật đấy… Ta ghen tị lắm đấy biết không!”'
   ],
   duoi50:[
    '“Ha ha ha! Đã lâu lắm rồi thân xác chết tiệt này mới rách toác ra thế này!”',
    '“Đánh nữa đi! Để ta tách hồn khỏi xác xem ngươi còn chém trúng ta được không!”'
   ],
   duoi20:[
    '“Lạ thật… Lần này đau đến mức ta không cười nổi nữa… Ta sắp chết thật rồi sao?”',
    '“Đánh nốt đi! Đừng để ta chết dở dang ở tầng 50 này!”'
   ],
   thang:[
    '“Ngươi chết mất rồi à? Chán quá… Tầng 50 lại còn mỗi mình ta.”',
    '“Người ngươi vẫn còn ấm. Cho ta ngồi cạnh một chút nhé!”'
   ],
   chet:[
    '“Giờ thì… chẳng còn thấy gì nữa.”',
    '“Hết đau rồi… Hóa ra chết thật lại nhẹ thế này…”'
   ],
   gapLaiThang:[
    '“Ha ha, ngươi sống lại giống ta rồi à? Tốt quá, đánh nhau tiếp đi!”',
    '“Lần trước ngươi gục nhanh quá, hôm nay nhớ đánh ta đau hơn đấy!”'
   ],
   gapLaiThua:[
    '“Chính ngươi đã giết ta lần trước! Nhanh lên, đánh lại nhát đó đi!”',
    '“Ta nhớ rõ nhát ngươi đánh trúng ta lần trước. Hôm nay ta không dễ thua thế đâu!”'
   ]
  }
 },
 b23:{
  ten:'Lôi Thú',noi:'Thí Luyện Tháp · Tầng 60',tinhCach:'Thú sấm sét tầng 60, hung mãnh và chớp nhoáng, không nói tiếng người.',
  loi:{
   mo:[
    'Tầng 60 có mùi khét. Lôi Thú bước ra giữa những tia điện xanh, lông gáy nó dựng đứng, điện nổ lách tách.',
    'Sấm nổ ngay trên đầu ta, Lôi Thú đã ghì cả bốn chân đang tóe điện xuống sàn đá.'
   ],
   trung:[
    'Tia lửa xanh nổ lách tách trong kẽ răng nó.',
    'Đòn của ta làm tia điện trên lưng nó tóe loạn, cả cánh tay ta tê rần theo.'
   ],
   ne:[
    'Một tiếng sét đánh xuống sau lưng ta.',
    'Nó lách sang bên nhanh đến mức ta chỉ thấy một vệt điện xanh.'
   ],
   taThap:[
    'Tia điện chạy khắp nền đá quanh chân ta, Lôi Thú hạ mình xuống, cả hàm răng sáng trắng.',
    'Tóc trên gáy ta dựng cả lên. Con thú dồn điện vào hai chân trước rồi chồm về phía ta.'
   ],
   duoi50:[
    'Lôi Thú ngửa cổ gầm, tiếng nổ to như sấm, từ vách tầng 60 phóng ra những tia chớp dài.',
    'Lông nó bùng sáng xanh lòa, mỗi bước chạy đều để lại vệt cháy xém trên đá.'
   ],
   duoi20:[
    'Tia điện quanh mình nó lúc tắt lúc sáng, nhưng nó vẫn lao tới, móng vuốt tóe điện.',
    'Lôi Thú thở hổn hển, khói xanh phả ra khi nó cố phóng thêm một tia sét.'
   ],
   thang:[
    'Một luồng sét trắng đánh trúng ngực làm ta ngã vật xuống sàn tầng 60, khắp người tê cứng.',
    'Lôi Thú bước qua thân ta, tia lửa xanh tắt dần trong bóng tối.'
   ],
   chet:[
    'Lôi Thú nằm im. Một lúc sau ta mới nghe tiếng sấm cuối cùng.',
    'Từng đốm điện trên lông nó tắt dần, trên sàn đá chỉ còn mùi khét.'
   ],
   gapLaiThang:[
    'Lôi Thú vừa thấy ta đã dựng lông, gầm to rồi phóng điện như lần trước.',
    'Một tia sét đánh ngay trước mũi giày ta, đúng chỗ ta ngã lần trước.'
   ],
   gapLaiThua:[
    'Trên vai nó vẫn còn vết sẹo cháy. Con thú đi vòng quanh ta, điện trên lông nó càng lúc càng sáng trước khi nó vồ tới.',
    'Lôi Thú gầm to hơn lần trước, tiếng sấm trong cổ nó nghe rõ mồn một.'
   ]
  }
 },
 b24:{
  ten:'Hỏa Long',noi:'Thí Luyện Tháp · Tầng 70',tinhCach:'Rồng lửa tầng 70, kiêu hãnh và thiêu đốt mọi thứ, không nói tiếng người.',
  loi:{
   mo:[
    'Nền đá tầng 70 nóng đỏ và nứt ra. Hỏa Long dang hai cánh đang cháy và phun ra một cột than hồng.',
    'Ta ngửi thấy mùi lưu huỳnh nồng đến nghẹt thở. Hỏa Long hạ đầu xuống, để lộ đôi mắt vàng sáng rực.'
   ],
   trung:[
    'Lửa lọt qua vết rách dưới cánh rồng.',
    'Một mảnh vảy đỏ rực bật ra, rơi xuống sàn đá cháy xèo xèo.'
   ],
   ne:[
    'Hỏa Long quét đuôi khi tránh đòn, than đỏ rơi thành một vệt trên sàn.',
    'Hỏa Long vỗ cánh bay lên, ta chỉ đánh trúng khói đen ở chỗ nó vừa đứng.'
   ],
   taThap:[
    'Ta hít vào thấy nóng rát, trong họng Hỏa Long đã sáng lên, nó sắp phun lửa.',
    'Hỏa Long dang cánh che kín sàn tầng 70, ta không tìm được chỗ nào tránh hơi nóng.'
   ],
   duoi50:[
    'Hỏa Long gầm lên rồi phun lửa khắp tầng 70.',
    'Vảy dọc cổ nó dựng đứng, lửa chảy xuống từng dòng.'
   ],
   duoi20:[
    'Cánh nó cháy xém đến mức không cất lên nổi, nhưng nó vẫn há miệng phun từng đợt than hồng.',
    'Hỏa Long thở khò khè, miệng phả ra tro đen mà mắt vẫn nhìn chằm chằm vào ta.'
   ],
   thang:[
    'Lửa ập xuống, ta không còn nhìn thấy gì. Má ta đập xuống nền đá nóng rẫy.',
    'Hỏa Long cuộn mình trở lại đống than hồng giữa tầng 70.'
   ],
   chet:[
    'Hỏa Long úp mõm xuống đất. Hơi thở sau cùng chỉ còn khói.',
    'Lớp vảy đỏ của nó nguội dần rồi ngả xám, lúc đó ta mới thấy tầng 70 bớt nóng.'
   ],
   gapLaiThang:[
    'Ta vừa lên bậc thang, Hỏa Long đã phun lửa ngay chỗ ta từng ngã.',
    'Hơi nóng tạt vào mặt ta, con rồng vỗ cánh lao thẳng xuống.'
   ],
   gapLaiThua:[
    'Dưới cánh nó vẫn còn vết sẹo sẫm từ trận trước. Hỏa Long gầm dài và phun lửa ngay khi thấy ta.',
    'Con rồng không hạ đầu thấp như trước nữa, cảnh giác trước từng nhát đánh của ta.'
   ]
  }
 },
 b25:{
  ten:'Phong Nhãn',noi:'Thí Luyện Tháp · Tầng 80',tinhCach:'Mắt bão tầng 80 cuốn theo tiếng người chết, lạnh lẽo và quái dị, không nói tiếng người.',
  loi:{
   mo:[
    'Cửa tầng 80 vừa mở, gió đã giật áo ta ra sau. Cơn lốc Phong Nhãn đang xoay giữa phòng.',
    'Gió rít qua cửa. Phong Nhãn cuốn một luồng gió lạnh buốt về phía ta.'
   ],
   trung:[
    'Gió ngừng bặt. Ta nghe rõ tim mình đập.',
    'Một đoạn vòng xoáy bị đánh tan, gió rít lên qua khe hở.'
   ],
   ne:[
    'Phong Nhãn tránh đòn, gió rít lên bên cạnh ta.',
    'Ta đánh vào chỗ trống, luồng gió đã lách ra sau lưng ta.'
   ],
   taThap:[
    'Gió ép vào ngực làm ta khó thở, đá vụn bay vèo qua tai.',
    'Gió xoáy siết lại quanh ta, đá vụn bay theo gió cứa rách mặt ta.'
   ],
   duoi50:[
    'Mắt bão đổi chiều quay, gió tạt mạnh đến mức mỗi lần ta hít vào đều thấy đau rát.',
    'Gió rít to hơn và cuốn tung đá vụn trên sàn tầng 80.'
   ],
   duoi20:[
    'Vòng xoáy không còn đều, gió ngắt quãng và đá vụn rơi lộp bộp xuống sàn.',
    'Mắt bão nhỏ lại nhưng gió vẫn lạnh buốt, nó cố xoáy thêm một đợt về phía ta.'
   ],
   thang:[
    'Cơn lốc nhấc bổng ta lên rồi ném mạnh xuống nền đá tầng 80. Ta chỉ còn nghe tiếng gió.',
    'Phong Nhãn cuộn lại giữa phòng, chỉ còn ít bụi xoay sát mặt sàn.'
   ],
   chet:[
    'Gió tan. Mưa và đá vụn rơi xuống nền.',
    'Tầng 80 lặng hẳn, ta không còn thấy lạnh nữa.'
   ],
   gapLaiThang:[
    'Phong Nhãn lại dồn gió lạnh vào chỗ ta ngã ở trận trước.',
    'Ta vừa bước vào tầng 80 thì gió đã giật cửa đóng sầm sau lưng.'
   ],
   gapLaiThua:[
    'Gió xoáy mạnh hơn trước, ta không còn lúc nào để áp sát.',
    'Phong Nhãn rít lên khi ta giơ vũ khí từng đánh tan nó lần trước.'
   ]
  }
 },
 b26:{
  ten:'Đê Thần',noi:'Thí Luyện Tháp · Tầng 90',tinhCach:'Thần giữ cửa nước bằng sắt đá, cứng nhắc và lạnh lùng với mạng sống bách tính, xưng ta.',
  loi:{
   mo:[
    '“Ta không mở cửa nước tầng 90 cho người thường! Lùi lại, không thì ta lấy thanh then sắt này đè chết ngươi!”',
    '“Trăm năm giữ đê, nước lũ còn không khiến ta lùi bước, huống chi là ngươi!”'
   ],
   trung:[
    '“Ngươi cứ phá đi! Đê vỡ thì dân của ngươi chết trước đấy!”',
    '“Ngươi chỉ làm xước được một vết, còn lâu mới phá nổi đê của ta!”'
   ],
   ne:[
    '“Buồn cười thật! Ngươi định lấy tay không chặn nước lũ à?”',
    '“Ngươi không nhấc nổi then sắt đâu. Nhìn tay ngươi kìa, sắp hết sức rồi!”'
   ],
   taThap:[
    '“Ngươi không đứng vững nữa rồi! Dân dưới đê lại trông cậy vào một kẻ yếu như ngươi sao?”',
    '“Bỏ cuộc đi! Nước dâng tới cổ ngươi rồi!”'
   ],
   duoi50:[
    '“Ngươi thật sự định đánh sập cả cửa nước à? Tốt, vậy ta mở van cho lũ cuốn sạch!”',
    '“Lâu lắm rồi mới có kẻ làm rung được móng đê này. Để xem ngươi có đứng vững khi ta xả lũ không!”'
   ],
   duoi20:[
    '“Móng đê nứt rồi… Không được! Nếu ta chết, ai giữ cửa nước đêm nay?!”',
    '“Thanh then sắt này nặng quá… Ta sắp không nâng nổi nữa rồi…”'
   ],
   thang:[
    '“Cửa nước vẫn đóng chặt. Nước đã cuốn kẻ cản đường ta đi rồi.”',
    '“Đê vẫn đứng vững. Còn ngươi thì đã gục rồi.”'
   ],
   chet:[
    '“Đêm nay… ai đi tuần đê?”',
    '“Cửa nước… nhớ đóng trước khi triều lên…”'
   ],
   gapLaiThang:[
    '“Lại tới đập cửa nước à? Lần trước bị nước cuốn mà ngươi vẫn không chừa sao?”',
    '“Then sắt vẫn còn nguyên đây. Lên mà thử sức lần nữa đi!”'
   ],
   gapLaiThua:[
    '“Chính ngươi đã làm nứt đê của ta! Hôm nay ta đắp lại rồi, ngươi đừng hòng qua!”',
    '“Lần trước cửa bị rò nước. Lần này ta đã gài chặt then, vào đây!”'
   ]
  }
 },
 b27:{
  ten:'Dị Quân Sứ Giả',noi:'Khai Môn Đài',tinhCach:'Sứ giả Dị Quân ngạo mạn tuyệt đối, coi loài người là tế phẩm và kiến cỏ, xưng bản quân.',
  loi:{
   mo:[
    '“Chín lõi tháp vỡ rồi mà ngươi vẫn đứng trước Giới Môn sao? Một kẻ yếu như ngươi mà dám chống lại bản quân, cũng đáng khen đấy!”',
    '“Bản quân tự đến Khai Môn Đài gặp ngươi, cả đời ngươi chưa được ai coi trọng đến thế đâu!”'
   ],
   trung:[
    '“Nhân loại! Ngươi dám khiến bản quân đổ máu?”',
    '“Một vết rách nhỏ… Vậy mà cũng khiến ngươi thấy tự hào sao?”'
   ],
   ne:[
    '“Bản quân đã tránh sang bên rồi mà ngươi vẫn đánh vào chỗ cũ à?”',
    '“Mắt ngươi chậm thật. Ngươi chém vào chỗ bản quân vừa rời đi!”'
   ],
   taThap:[
    '“Quỳ xuống trước Giới Môn đi! Bản quân sẽ lấy máu ngươi, kẻ mạnh nhất loài người, để góp vào Huyết Tế!”',
    '“Ngươi sắp tắt thở rồi kìa! Để bản quân giết ngươi cho xong!”'
   ],
   duoi50:[
    '“Khá hơn bản quân dự tính đấy! Nhưng chỉ một mình ngươi thì giữ sao nổi cánh cổng này?!”',
    '“Được! Bản quân sẽ đánh hết sức. Để xem ngươi có chịu nổi sức mạnh của Dị Quân không!”'
   ],
   duoi20:[
    '“Không thể nào… Phàm nhân các ngươi… sao vẫn chưa gục ngã?!”',
    '“Ngươi giết được bản quân thì khe nứt vẫn còn đó! Còn cả một đội quân đang chờ tràn qua!”'
   ],
   thang:[
    '“Ngươi thua rồi. Loài người chẳng còn ai cản được bản quân nữa. Mở rộng Giới Môn ra!”',
    '“Ngươi đã cố hết sức rồi. Tiếc là ngươi vẫn không chặn được bọn ta.”'
   ],
   chet:[
    'Sứ giả cúi nhìn vết thương. Lần đầu tiên, hắn thôi cười.',
    '“Chưa xong đâu… Ngươi mở được cổng thì cứ bước qua đi. Chủ nhân ta đang chờ ngươi ở bên đó…”'
   ],
   gapLaiThang:[
    '“Ồ, ngươi thua bản quân rồi mà vẫn bò lên Khai Môn Đài à? Lì thật!”',
    '“Lần trước ngươi gục quá nhanh. Hôm nay bản quân sẽ cho ngươi thấy ngươi còn kém xa đến đâu!”'
   ],
   gapLaiThua:[
    '“Lại là ngươi! Chính ngươi đã đánh bản quân bị thương lần trước! Hôm nay bản quân không coi thường ngươi nữa!”',
    '“Đừng tưởng thắng được một trận là đóng được Giới Môn mãi mãi. Chịu chết đi, nhân loại!”'
   ]
  }
 }
}

// ───────── 12 NPC mạnh ba phe & kẻ bỏ phe ─────────
// Tình huống: tucGian, xemThuong, chocTuc, hoiHan, ngacNhien, mo, biThuong, sapThua, thang, thua.
// Quan hệ phe: thu (Thù), lanh (Lạnh), thuong (Thường), than (Thân), dongMinh (Đồng minh).
// Chế độ: that (đánh thật) | thachDau (thách đấu / thử sức, vd Vân Đằng ở sự kiện 21).

const thoaiPheAlias={
 b11:'cuu_liet',
 n6:'van_dang',
 n14:'han_dao',
 n22:'loi_chan',
 n24:'ta_hai',
 n30:'vu_hung',
 n2:'dinh_vu'
}

const thoaiPhe={
 cuu_liet:{
  ma:'cuu_liet',maGoc:'b11',ten:'Cừu Liệt',phe:'liep_hon',
  tinhCach:'Đường chủ Liệp Hồn Đường. Tàn nhẫn, thực dụng, ngạo mạn, coi người yếu là vật tư.',
  that:{
   mo:{
    thu:'“Ta đã định cho ngươi chết trong khách điếm từ lâu. Tự vác xác tới đây thì đỡ công ta sai người.”',
    lanh:'“Ngươi cứ thích chõ mũi vào chuyện của Liệp Hồn Đường. Hôm nay ta tự tay giết ngươi.”',
    thuong:'“Ta mời rượu, ngươi không uống. Vậy hôm nay ngươi uống máu của chính mình đi.”',
    than:'“Ta từng định chia cho ngươi một phần lõi. Tiếc là ngươi lại đứng về phía chống ta.”',
    dongMinh:'“Quay giáo với ta ngay lúc này? Hay lắm, để ta xem ngươi học được mấy phần bản lĩnh của Liệp Hồn Đường!”'
   },
   tucGian:{
    thu:'“Thằng nhãi ranh từ bến Vô Ảnh Tân! Ngươi phá đủ chuyện của ta rồi đấy!”',
    lanh:'“Đừng chọc giận ta nữa! Nói thêm một câu, ta lột da ngươi treo trước trại!”',
    thuong:'“Cút khỏi tầm mắt ta hoặc rút vũ khí ra! Ta không rảnh nghe lũ yếu giảng đạo lý!”',
    than:'“Ta nể mặt ngươi mới nói chuyện tử tế. Đừng tưởng thế là ta không dám chém ngươi!”',
    dongMinh:'“Ta giao cho ngươi cả một cánh quân, vậy mà giờ ngươi dám chĩa vũ khí vào ta?!”'
   },
   xemThuong:{
    thu:'“Nhìn bộ dạng ngươi xem. Giống hệt lũ dân bến đò quỳ lạy xin từng đấu lúa.”',
    lanh:'“Ngươi tưởng phá được vài cái tháp là ngang hàng với ta sao? Nực cười.”',
    thuong:'“Vũ khí của ngươi thì được, nhưng ngươi còn cầm không chắc. Thế mà cũng đòi đánh với ta.”',
    than:'“Ta khen ngươi có chí, không có nghĩa ngươi đủ sức đấu tay đôi với Cừu Liệt này.”',
    dongMinh:'“Cầm đồ của Liệp Hồn Đường, ăn cơm của Liệp Hồn Đường, mà giờ ngươi đánh được có thế này thôi à?”'
   },
   chocTuc:{
    thu:'“Hôm ta kéo ba xe lúa khỏi Vô Ảnh Tân, Vân Đằng đứng trơ ra nhìn. Hôm nay ngươi định đứng nhìn nữa không?”',
    lanh:'“Cố đánh mạnh lên xem nào! Hay ngươi định bỏ chạy rồi vứt lại thêm một đồng đội nữa?”',
    thuong:'“Người sống sót duy nhất trong nhà ngươi mà đánh dè dặt thế này sao? Chán thật.”',
    than:'“Ngươi tiếc tình cũ với lũ Đồng Tế Minh à? Lúc bọn chúng đói, có ai chia gạo cho ngươi không?”',
    dongMinh:'“Đâm sau lưng ta đi! Để xem giữa ngươi với ta, ai mới là kẻ tàn nhẫn hơn!”'
   },
   hoiHan:{
    thu:'“Hừ… Đáng lẽ hôm ở Thái Dương Thị ta phải tự đi giết ngươi, không nên giao cho bọn thích khách vô dụng.”',
    lanh:'“Ta đã coi thường một thằng nhãi từ bến nhỏ. Chỉ vì thế mà hỏng hết việc của ta.”',
    thuong:'“Biết ngươi cứng đầu thế này, ta đã giết ngươi ngay khi ngươi phá lõi đầu tiên.”',
    than:'“Phí thật. Ta từng muốn giao hết việc lớn cho ngươi, đâu phải giết ngươi ngay dưới chân ta.”',
    dongMinh:'“Ta đã chia cho ngươi quá nhiều tin mật… Đời này Cừu Liệt ta hối hận nhất là tin nhầm một người.”'
   },
   ngacNhien:{
    thu:'“Ồ… Ngươi đỡ được đòn vừa rồi mà không gãy tay? Coi bộ ta nhìn nhầm rồi.”',
    lanh:'“Khá đấy! Ngươi tiến bộ nhanh hơn bất cứ đầu mục nào ta từng gặp.”',
    thuong:'“Không ngờ một kẻ tự mò đường từ bến đò lại có thể ép ta lùi nửa bước.”',
    than:'“Ta biết ngươi mạnh, nhưng không ngờ ngươi giấu kỹ tới mức này.”',
    dongMinh:'“Chiêu ấy ngươi luyện từ bao giờ?! Ngay cả ta cũng suýt không kịp nhìn ra ngươi định đánh vào đâu!”'
   },
   biThuong:{
    thu:'“Chết tiệt! Dám rạch vào mặt ta à? Ta xé xác ngươi ra làm trăm mảnh!”',
    lanh:'“Một vết thương nhỏ mà ngươi đã cười rồi sao? Trận mới bắt đầu thôi!”',
    thuong:'“Đau đấy. Đã lâu lắm rồi không ai làm đường chủ Liệp Hồn Đường phải đổ máu.”',
    than:'“Ra tay không chút nương tình… Tốt, thế mới đúng kiểu người ta từng coi trọng!”',
    dongMinh:'“Ngươi nhớ rõ chỗ ta sơ hở đến thế sao? Đáng lẽ ta không nên giữ ngươi bên mình!”'
   },
   sapThua:{
    thu:'“Không thể nào… Cừu Liệt ta tính toán cả đời, lại ngã dưới tay một thằng từ Vô Ảnh Tân sao?!”',
    lanh:'“Tay ta nặng quá… Khốn kiếp, ngươi lấy sức đâu ra mà đánh mãi không cạn?!”',
    thuong:'“Ta sắp thua rồi… Nếu ta chết ở đây, Liệp Hồn Đường cũng tan theo.”',
    than:'“Ngươi thắng được ta rồi… Nhưng không có Liệp Hồn Đường, hai phe kia cũng sẽ diệt ngươi thôi!”',
    dongMinh:'“Đừng dừng tay! Đã phản ta thì chém cho gọn, đừng làm vẻ thương hại!”'
   },
   thang:{
    thu:'“Ta giết được nó rồi. Lột hết đồ trên người nó mang về trại.”',
    lanh:'“Ta biết ngươi sẽ thua mà. Kẻ yếu đừng mơ giữ lõi tháp.”',
    thuong:'“Tạm biệt. Lẽ ra ngươi nên nhận chén rượu hôm ấy.”',
    than:'“Ngươi tự chọn con đường này. Đừng trách ta nặng tay.”',
    dongMinh:'“Kẻ phản bội Cừu Liệt này phải chết. Tiếc cho một tay kiếm giỏi.”'
   },
   thua:{
    thu:'“Ngươi cứ cười đi… Hôm nay ngươi thắng ta, nhưng loài người các ngươi chưa chắc thắng nổi Dị Quân đâu!”',
    lanh:'“Khá lắm… Liệp Hồn Đường thua dưới tay ngươi, ta nhận.”',
    thuong:'“Đời này mạnh được yếu thua. Ngươi mạnh hơn ta, cứ lấy những gì ngươi muốn.”',
    than:'“Nếu ngay từ đầu ta chịu chia đều lõi với ngươi… có lẽ hôm nay ta đã không nằm đây.”',
    dongMinh:'“Ha… Người duy nhất ta từng tin lại là kẻ kết liễu ta. Đáng đời Cừu Liệt.”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn thử sức với đường chủ Liệp Hồn Đường à? Được, ta nhường ngươi ba chiêu đầu.”',
    '“Đừng dùng vũ khí cùn. Đã lên đài thử tay với ta thì đánh cho ra hồn!”'
   ],
   tucGian:[
    '“Thử sức kiểu gì mà đánh như muốn lấy mạng nhau thế? Được, ta chiều!”',
    '“Ngươi tưởng đây là đấu tập nên ta không dám bẻ gãy tay ngươi sao?”'
   ],
   xemThuong:[
    '“Đánh thế này mà cũng đòi hẹn đấu với ta? Về tập thêm nửa mùa nữa đi.”',
    '“Tất cả bản lĩnh của ngươi chỉ có vậy thôi à? Ta còn chưa nóng tay.”'
   ],
   chocTuc:[
    '“Sao ngươi chưa đánh hết sức? Sợ ta biết hết các chiêu của ngươi à?”',
    '“Lùi nữa là ra khỏi vòng rồi đấy! Hay ngươi quen thói bỏ chạy rồi?”'
   ],
   hoiHan:[
    '“Hừ, lẽ ra ta không nên nhường ngươi chiêu đầu.”',
    '“Đánh thử với ngươi mà lại tốn sức thế này, thật mất mặt đường chủ.”'
   ],
   ngacNhien:[
    '“Ồ! Đòn vừa rồi không tệ chút nào. Ngươi giấu nghề kỹ thật đấy!”',
    '“Không ngờ ngươi đỡ được nhát đao này. Vậy ta đánh hết sức cho ngươi xem!”'
   ],
   biThuong:[
    '“Trúng rồi đấy. Nhanh tay hơn ta nghĩ, nhưng chưa đủ khiến ta chịu thua đâu.”',
    '“Ngươi làm ta xước da rồi đấy. Giờ tới lượt ta đánh trả!”'
   ],
   sapThua:[
    '“Khoan… Chỉ đấu thử mà ngươi đã ép ta phải đánh hết sức thế này sao?!”',
    '“Ta thở không đều nữa rồi. Cứ đánh tiếp, đừng dừng giữa chừng!”'
   ],
   thang:[
    '“Đủ rồi. Ngươi còn kém ta một bậc, nhưng đã hơn khối kẻ tự xưng cao thủ.”',
    '“Cất vũ khí đi. Hôm nay ta chỉ cho ngươi thua mất mặt một chút thôi.”'
   ],
   thua:[
    '“Hừ… Ta thua. Nói thẳng ra, ta không thích cảm giác này, nhưng ngươi xứng đáng.”',
    '“Được lắm. Lần sau gặp trên chiến trường thật, ta sẽ không để ngươi dễ thở thế này đâu.”'
   ]
  }
 },

 sat_ba:{
  ma:'sat_ba',maGoc:null,ten:'Sát Bá',phe:'liep_hon',
  tinhCach:'Đầu mục cướp lúa ở hồi I. Thô lỗ, cục súc, khoái ỷ đông hiếp yếu, ăn nói sỗ sàng.',
  that:{
   mo:{
    thu:'“Lại là thằng ranh phá đám ở bến đò! Hôm nay tao băm mày ra cho cá ăn!”',
    lanh:'“Đứng lại! Đi qua địa bàn của Sát Bá này mà không nộp phí à?”',
    thuong:'“Khôn hồn thì vứt túi đồ xuống đất rồi cút! Đừng để tao phải rút đao!”',
    than:'“Ơ kìa, mày quen đường chủ mà lại chặn đường tao cướp hàng à?”',
    dongMinh:'“Mày điên rồi à?! Người một nhà mà dám chặn xe lúa của Sát Bá này?!”'
   },
   tucGian:{
    thu:'“Mẹ kiếp! Mày chọc điên tao rồi đấy, thằng nhãi!”',
    lanh:'“Mày cứng đầu à?! Để tao đập vỡ sọ xem bên trong có gì!”',
    thuong:'“Láo toét! Ở bến Vô Ảnh Tân chưa đứa nào dám nhìn thẳng mặt tao thế đâu!”',
    than:'“Đừng có lấy danh khách của đường chủ ra dọa tao! Chọc vào tao là tao chém tuốt!”',
    dongMinh:'“Mày phản Liệp Hồn Đường thật rồi hả?! Tao mà sống về báo đường chủ thì mày không yên thân đâu!”'
   },
   xemThuong:{
    thu:'“Mày gầy thế mà cũng đòi giữ kho lúa? Tao tát một cái là mày nằm thẳng cẳng!”',
    lanh:'“Nhìn bộ đồ rách của mày kìa! Cướp xong cũng chẳng đáng hai đồng bạc!”',
    thuong:'“Mới cầm vũ khí được mấy hôm mà dám đứng trước mặt đầu mục Liệp Hồn Đường?”',
    than:'“Đường chủ khen mày thế nào tao mặc kệ, với tao mày vẫn chỉ là thằng nhãi thôi!”',
    dongMinh:'“Tao tưởng người cùng phe thì đánh đấm khá hơn chứ, hóa ra mày yếu thế này à?”'
   },
   chocTuc:{
    thu:'“Hôm tao cướp ba xe gạo, sao mày không giỏi xông ra đi? Giờ mới dám sủa à?”',
    lanh:'“Chạy đi! Quăng cái túi tiền lại rồi chạy như chó cụp đuôi đi!”',
    thuong:'“Có ngon thì đứng im đỡ một búa của tao xem nào, nhảy nhót như khỉ thế!”',
    than:'“Mày làm ra vẻ quân tử cho ai xem? Theo Liệp Hồn Đường rồi thì tay đứa nào chả dính máu!”',
    dongMinh:'“Đánh với tao làm gì? Xuống âm phủ mà chia gạo với lũ Đồng Tế Minh đi!”'
   },
   hoiHan:{
    thu:'“Chết tiệt… Đáng ra hôm ở kho lúa tao phải giết phắt mày cho xong chuyện!”',
    lanh:'“Khốn nạn… Hôm nay sao tao lại dẫn ít lính thế này chứ!”',
    thuong:'“Biết mày đánh đau thế này, tao đã kéo cả đội phục kích từ đầu!”',
    than:'“Tao lỡ mồm rồi… Đường chủ mà biết tao đánh khách của ngài thì tao chết chắc!”',
    dongMinh:'“Khoan đã! Tao tưởng mày chỉ dọa chơi thôi, sao mày chém thật thế?!”'
   },
   ngacNhien:{
    thu:'“Á à! Hôm trước mày đánh yếu xìu, nay đánh đau thế cơ à?!”',
    lanh:'“Quái thật, sức ở đâu ra mà mày đỡ nổi cú bổ của tao?!”',
    thuong:'“Ối giời, suýt nữa đứt ngón tay! Mày học chiêu này ở đâu thế?!”',
    than:'“Hèn gì đường chủ để mắt tới mày… Mày đánh mạnh hơn tao tưởng nhiều!”',
    dongMinh:'“Chết mẹ, bình thường mày giấu nghề với anh em đấy à?!”'
   },
   biThuong:{
    thu:'“Á! Máu chảy vào mắt tao rồi! Hôm nay tao lột xác mày!”',
    lanh:'“Đau đấy thằng ranh! Nhưng tao còn khỏe chán!”',
    thuong:'“Dám chém rách giáp tao à? Mày biết cái giáp này tao cướp vất vả lắm không?!”',
    than:'“Mày đánh thật không nể nang gì luôn à?! Được, tao cũng khỏi nể!”',
    dongMinh:'“Mày chém đồng đội mạnh tay hơn cả chém quái thế hả?!”'
   },
   sapThua:{
    thu:'“Khốn kiếp… Tao sắp đứng không nổi nữa rồi… Lũ lâu la kia chết đâu hết rồi?!”',
    lanh:'“Tha… khoan đã! Nói chuyện đàng hoàng được không, tao trả lại hàng!”',
    thuong:'“Thở không nổi nữa… Mày là người hay quái thế hả?!”',
    than:'“Dừng tay đi! Mình cùng bên Liệp Hồn Đường cả mà, đánh chết tao đường chủ không vui đâu!”',
    dongMinh:'“Đừng giết tao! Tao nhường hết chỗ hàng này cho mày!”'
   },
   thang:{
    thu:'“Ha ha ha! Nó nằm bẹp rồi! Anh em lột sạch đồ nó mang đi!”',
    lanh:'“Đã bảo nộp tiền cho nhanh mà không nghe! Ngu thì chịu!”',
    thuong:'“Tưởng thế nào, cũng chỉ chịu được vài búa của Sát Bá này!”',
    than:'“Đường chủ hỏi thì tao bảo mày tự vấp ngã nhé, ha ha!”',
    dongMinh:'“Đấy, lần sau bớt làm bộ làm tịch với anh em đi!”'
   },
   thua:{
    thu:'“Mẹ nó… Tao không phục… Đường chủ sẽ không tha cho mày đâu…”',
    lanh:'“Hự… Thôi, hàng đấy, mày lấy hết đi…”',
    thuong:'“Tao xui thật… Không ngờ mày đánh mạnh thế…”',
    than:'“Cứu… nói với đường chủ tao không cố ý chọc mày…”',
    dongMinh:'“Đồ phản bội… Mày cứ chờ Liệp Hồn Đường tính sổ…”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn so sức với Sát Bá à? Được, tao không đánh hết sức kẻo gãy xương mày!”',
    '“Lên đi! Đánh thắng tao thì chỗ rượu trong trại tao bao hết!”'
   ],
   tucGian:[
    '“Này! Đấu chơi thôi mà mày nhằm mặt tao mà phang thế à?!”',
    '“Mày làm tao nổi nóng rồi đấy! Đừng trách tao đánh mạnh tay!”'
   ],
   xemThuong:[
    '“Mày đánh nhẹ hều thế này thì bao giờ mới làm tao ngã?”',
    '“Đứng cho vững vào! Gió thổi một cái là mày ngã bây giờ!”'
   ],
   chocTuc:[
    '“Mạnh lên nữa xem nào! Hay mày sợ làm đau đầu mục này?”',
    '“Cứ chạy vòng vòng thế, mày thi chạy hay thi đánh đấy?”'
   ],
   hoiHan:[
    '“Chết cha, biết mày khỏe thế này tao đã chẳng nhận kèo rượu!”',
    '“Đấu vui mà ê ẩm hết cả vai thế này, lỗ to rồi!”'
   ],
   ngacNhien:[
    '“Ối! Quả vừa rồi nặng phết đấy! Tao suýt ngồi bệt xuống đất!”',
    '“Mày ăn gì mà tay khỏe như trâu thế hả?!”'
   ],
   biThuong:[
    '“Bầm tím chỗ này rồi! Tới lượt tao trả một đòn cho công bằng!”',
    '“Ui da! Đánh đau thật đấy, không đùa được với mày đâu!”'
   ],
   sapThua:[
    '“Khoan… cho tao thở cái… Tay tao tê cứng hết rồi!”',
    '“Đánh nốt chiêu này nữa tao nằm luôn bây giờ!”'
   ],
   thang:[
    '“Ha ha! Thua rồi nhé! Nhớ trả chầu rượu cho anh em đấy!”',
    '“Thấy chưa, mày còn non lắm! Luyện thêm đi rồi đánh lại!”'
   ],
   thua:[
    '“Thôi thôi, tao chịu thua! Mày đánh đau quá, tao còn phải lành lặn để đi cướp hàng!”',
    '“Khá đấy! Lần này tao thua tâm phục khẩu phục, rượu tao trả!”'
   ]
  }
 },

 anh_that:{
  ma:'anh_that',maGoc:null,ten:'Ảnh Thất',phe:'liep_hon',
  tinhCach:'Thích khách Liệp Hồn Đường hồi II. Lạnh lùng, ít lời, ghét ồn ào, coi giết người là công việc.',
  that:{
   mo:{
    thu:'“Cừu Liệt sai ta lấy đầu ngươi trước khi trời sáng.”',
    lanh:'“Đừng kêu to. Ngươi cứ nằm yên mà chết, đỡ đau hơn nhiều.”',
    thuong:'“Ta với ngươi không thù không oán. Cừu Liệt dùng tiền mua mạng của ngươi, đừng oán trách ta, chỉ là việc phải làm.”',
    than:'“Lệnh vừa xuống, ta xin lỗi. Người ta trả cho cái mạng của ngươi nhiều bạc quá, tình quen biết không giữ nổi ta đâu.”',
    dongMinh:'“Ta cũng bất ngờ khi thấy tên ngươi trên thẻ lệnh. Nhưng lệnh là lệnh.”'
   },
   tucGian:{
    thu:'“Ngươi phiền quá. Chết nhanh cho ta còn về.”',
    lanh:'“Ngươi nói nhiều quá. Đỡ dao đi.”',
    thuong:'“Ngươi làm mẻ dao của ta rồi. Con dao này ta mài cả tháng, ngươi lấy máu ra mà đền.”',
    than:'“Đừng nhắc chuyện cũ. Nó chỉ làm ta mất tập trung.”',
    dongMinh:'“Đủ rồi. Đừng gọi tên ta như thể ta còn là đồng đội của ngươi.”'
   },
   xemThuong:{
    thu:'“Ngươi để hở đủ chỗ. Sao ngươi sống nổi tới bây giờ vậy?”',
    lanh:'“Ngươi chậm hơn ta nửa nhịp. Chừng đó đủ cho ta cắt cổ ngươi hai lần rồi.”',
    thuong:'“Vũ khí thì nặng, bước chân thì ồn. Ngươi định đánh chỗ nào, ta nhìn là biết.”',
    than:'“Ngươi quen đánh với quái chậm chạp rồi. Đánh với người, ngươi còn non lắm.”',
    dongMinh:'“Ta từng xem ngươi đánh nhiều lần. Ta tưởng ngươi đã biết che sườn trái rồi chứ.”'
   },
   chocTuc:{
    thu:'“Đêm ở khách điếm ngươi còn không kịp mặc giáp. Hôm nay có kịp không?”',
    lanh:'“Nhìn sau lưng kìa. À không, lần này ta ở bên phải.”',
    thuong:'“Đoán thử xem nhát dao tiếp theo ta nhắm vào cổ hay vào tim ngươi?”',
    than:'“Ngươi tưởng giữ được mạng tới Thái Dương Thị là nhờ thực lực sao?”',
    dongMinh:'“Vẫn tin vào lời hứa của phe nào à? Kẻ nào trả bạc, ta giết kẻ kia.”'
   },
   hoiHan:{
    thu:'“Hừ… Đáng lẽ ta phải tẩm thêm lớp độc thứ hai.”',
    lanh:'“Lẽ ra ta không nên nhận tiền để đánh thẳng mặt ngươi thế này.”',
    thuong:'“Ta tính sai tầm vũ khí của ngươi. Lỗi ngớ ngẩn như kẻ mới vào nghề.”',
    than:'“Giá mà ta từ chối giết ngươi… Giờ thì muộn rồi.”',
    dongMinh:'“Ta nhận tiền giết cả người từng đánh bên cạnh mình… Chưa có việc nào ta nhận mà tệ đến thế.”'
   },
   ngacNhien:{
    thu:'“Ngươi theo kịp ta à? Không tệ.”',
    lanh:'“Phản xạ nhanh đấy. Ít người né được đường dao vừa rồi.”',
    thuong:'“Ngươi đánh khá đấy. Người của Cừu Liệt không báo cho ta biết chuyện này.”',
    than:'“Ngươi đã đổi cách di chuyển từ bao giờ? Suýt nữa ta hụt thật.”',
    dongMinh:'“Sườn bên đó… ngươi cố tình để hở để dụ ta vào sao?”'
   },
   biThuong:{
    thu:'“Rát thật… Dao ngươi bén đấy.”',
    lanh:'“Máu ta nhỏ xuống sàn rồi. Giờ ngươi cứ nhìn vết máu là biết ta ở đâu.”',
    thuong:'“Ngươi đâm trúng vai ta rồi. Không sao, ta vẫn cầm dao chắc tay.”',
    than:'“Ngươi ra tay không hề do dự. Tốt.”',
    dongMinh:'“Ta từng chỉ ngươi cách né chiêu này… giờ ngươi lại dùng nó để đánh ta.”'
   },
   sapThua:{
    thu:'“Mất quá nhiều máu… Hôm nay không hoàn thành lệnh được rồi.”',
    lanh:'“Lối lui bị chặn rồi… Ta tính sai cả rồi.”',
    thuong:'“Tay run rồi. Một thích khách mà run tay thì coi như xong.”',
    than:'“Đủ rồi… Ngươi thắng. Muốn hỏi ai thuê ta thì khỏi, ngươi biết thừa.”',
    dongMinh:'“Cắt cổ cho gọn đi. Đừng để ta nằm đây chờ Liệp Hồn Đường tới xử.”'
   },
   thang:{
    thu:'“Ta làm xong rồi. Giờ về báo lại với Cừu Liệt.”',
    lanh:'“Xong nhanh hơn ta tưởng. Ngươi còn chưa kịp la.”',
    thuong:'“Đừng trách ta. Ngươi đã chọc giận người có tiền thuê ta.”',
    than:'“Ta sẽ không lấy đồ kỷ niệm trên người ngươi. Coi như ta còn chút tình với ngươi.”',
    dongMinh:'“Xin lỗi. Nếu có kiếp sau, đừng theo Liệp Hồn Đường nữa.”'
   },
   thua:{
    thu:'“Hừ… Coi như ta trả lại mạng cho ngươi. Ta không còn nợ gì ngươi nữa.”',
    lanh:'“Ngươi đánh giỏi đấy. Ta thua không oan.”',
    thuong:'“Đây là lần đầu ta không giết được người ta nhận tiền giết… cũng là lần cuối.”',
    than:'“Cẩn thận Cừu Liệt. Hắn không chỉ cử mỗi mình ta đâu.”',
    dongMinh:'“Ít nhất… chết dưới tay ngươi còn hơn chết vì độc của đường chủ.”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn xem ai nhanh hơn à? Được. Ta bọc vải mũi dao rồi, nhưng đâm trúng chỗ hiểm vẫn đau đấy.”',
    '“Đừng chớp mắt. Ta không báo trước khi ra tay đâu.”'
   ],
   tucGian:[
    '“Đừng đánh vào mắt. Đây là thử sức, không phải ám sát.”',
    '“Ngươi đánh nặng tay quá rồi đấy. Ta cũng tăng tốc đây.”'
   ],
   xemThuong:[
    '“Ngươi quay đầu chậm quá. Nếu là dao thật, ngươi đã nằm xuống rồi.”',
    '“Ta vẫn nghe tiếng chân ngươi. Thế thì khó bắt kịp ta lắm.”'
   ],
   chocTuc:[
    '“Ta ở ngay sau vai trái ngươi. Đoán đúng được bao nhiêu lần?”',
    '“Cứ thủ thế mãi thế à? Không đánh thì không chạm nổi vào ta đâu.”'
   ],
   hoiHan:[
    '“Biết ngươi đánh rát thế này, ta đã chẳng nhận lời đấu tập.”',
    '“Phiền thật… Tốn sức hơn cả làm một phi vụ thật.”'
   ],
   ngacNhien:[
    '“Ồ… Ngươi đoán được hướng lùi của ta?”',
    '“Ngươi nhanh đấy. Lần đầu có người bắt ta phải chạy hết sức trong một trận đấu tập.”'
   ],
   biThuong:[
    '“Ngươi đánh trúng sườn ta rồi. Đấu thử mà đau thật đấy.”',
    '“Một điểm cho ngươi. Lần tới ta không để hở nữa.”'
   ],
   sapThua:[
    '“Ta hết chỗ né rồi… Ngươi dồn ta vào góc giỏi đấy.”',
    '“Ta thở không đều nữa rồi. Thêm một đòn nữa là ta nhận thua.”'
   ],
   thang:[
    '“Xong rồi. Ngươi vẫn để hở sườn trái một chút, nhớ sửa đi.”',
    '“Trận thử kết thúc. Ngươi tiến bộ hơn trước, nhưng chưa đủ nhanh.”'
   ],
   thua:[
    '“Ta nhận thua. Nghe tiếng chân là ngươi biết ta sẽ bước đi đâu rồi.”',
    '“Khá lắm. Nếu có ngày ta nhận lệnh giết ngươi, ta sẽ đòi đường chủ tăng gấp đôi giá.”'
   ]
  }
 },

 thiet_lang:{
  ma:'thiet_lang',maGoc:null,ten:'Thiết Lang',phe:'liep_hon',
  tinhCach:'Đầu mục đánh chiếm Vân Lô hồi III. Cuồng chiến, máu lửa, tôn trọng kẻ đánh đau, khinh kẻ hèn.',
  that:{
   mo:{
    thu:'“Phố rèn Vân Lô hôm nay thuộc về Liệp Hồn Đường! Ngươi dám chắn trước mặt Thiết Lang ta thì bước lên!”',
    lanh:'“Lại thêm một kẻ muốn làm anh hùng ở Vân Lô à? Tốt, rút vũ khí ra, ta đang muốn đánh nhau đây!”',
    thuong:'“Tránh ra khỏi phố rèn hoặc đánh với ta một trận ra trò! Chọn nhanh!”',
    than:'“Ta nghe danh ngươi lâu rồi! Tiếc là hôm nay ngươi lại đứng về phía chống ta!”',
    dongMinh:'“Ngươi thật sự đứng về phía đám thợ rèn kia để đánh lại ta sao?! Được, ta tiếp!”'
   },
   tucGian:{
    thu:'“Đồ ranh con! Dám chặn quân ta ngay trước cửa lò Vân Lô?!”',
    lanh:'“Đánh đấm kiểu lén lút gì thế?! Đứng lại, đánh thẳng vào ta xem nào!”',
    thuong:'“Chọc vào Thiết Lang này rồi thì đừng mơ bước ra khỏi Vân Lô lành lặn!”',
    than:'“Bỏ cái kiểu nói chuyện mềm mỏng đi! Đã rút vũ khí là phải đổ máu!”',
    dongMinh:'“Ngươi đã chống lại anh em thì cứ nhận đi! Ta ghét nhất kẻ đánh mà còn do dự!”'
   },
   xemThuong:{
    thu:'“Lũ Đồng Tế Minh hết người rồi sao mà cử mỗi mình ngươi ra giữ Vân Lô?”',
    lanh:'“Nhát đánh yếu như gõ búa đồ chơi! Thợ học việc ở đây còn đánh mạnh hơn ngươi!”',
    thuong:'“Ngươi đánh nhẹ quá! Muốn cản Thiết Lang này thì phải mang vũ khí tốt hơn ra đây!”',
    than:'“Ta cứ tưởng ngươi đánh dữ dội lắm. Hóa ra lời đồn cũng chỉ là lời đồn!”',
    dongMinh:'“Cùng uống rượu với anh em ta bao lần, sao hôm nay ngươi đánh yếu thế?”'
   },
   chocTuc:{
    thu:'“Nhìn phố rèn cháy sau lưng ngươi kìa! Còn sức cứu ai nữa không?!”',
    lanh:'“Chạy đi! Chạy như hồi Vân Đằng đứng nhìn ở Vô Ảnh Tân ấy!”',
    thuong:'“Đánh mạnh vào ngực ta đây này! Sợ gãy vũ khí à?!”',
    than:'“Nếu ngươi nhường Vân Lô cho ta, ta để ngươi đi nguyên vẹn! Hay ngươi thích làm bia tập đao?”',
    dongMinh:'“Đường chủ mà thấy ngươi đánh thế này chắc cười chết mất! Dốc hết sức ra đi!”'
   },
   hoiHan:{
    thu:'“Khốn kiếp… Ta mải đốt xưởng mà để lọt một kẻ cứng đầu thế này vào giữa trận!”',
    lanh:'“Đáng lẽ ta nên dẹp ngươi trước khi chia quân đánh phố rèn!”',
    thuong:'“Ta đã coi thường bọn ngươi… Cứ tưởng ở Vân Lô chỉ toàn đám thợ cầm búa!”',
    than:'“Phí quá! Hiếm ai đánh ngang sức với ta như ngươi mà hôm nay ta lại phải giết!”',
    dongMinh:'“Biết ngươi coi trọng phố rèn này thế, ta đã tự đi xin đường chủ đổi kế hoạch!”'
   },
   ngacNhien:{
    thu:'“Ha! Ta chém hết sức mà ngươi đỡ được, còn không lùi một bước à?! Được đấy!”',
    lanh:'“Khá! Ngươi đỡ cú đó mà tay vẫn không run!”',
    thuong:'“Ta bắt đầu thấy hứng rồi! Lâu lắm mới có người đánh mạnh ngang ta!”',
    than:'“Ngươi đánh giỏi đúng như lời đồn! Đánh với ngươi mới đáng công ta lên Vân Lô!”',
    dongMinh:'“Ngươi mạnh lên từ lúc nào thế?! Hồi trước ngươi đâu có đòn nặng cỡ này!”'
   },
   biThuong:{
    thu:'“Ha ha! Rách giáp rồi! Máu nóng chảy ra mới thấy sướng!”',
    lanh:'“Đau đấy! Càng đau, Thiết Lang ta chém càng hăng!”',
    thuong:'“Ngươi chém ta sâu đấy! Đổi lại, ngươi cũng ăn của ta một đao đi!”',
    than:'“Tốt! Đánh hết sức thế mới xứng mặt hảo hán!”',
    dongMinh:'“Nhát vừa rồi hiểm thật! Ngươi muốn lấy mạng ta thật đấy à?!”'
   },
   sapThua:{
    thu:'“Gừ… Ta sắp đứng không vững nữa rồi… Không thể ngã ngay giữa Vân Lô được!”',
    lanh:'“Hộc… Đánh thêm một hiệp nữa đi! Ta chưa chịu gục đâu!”',
    thuong:'“Ngươi đánh mạnh thật… Ta sắp không nhấc nổi đao nữa rồi!”',
    than:'“Ha… Nếu hôm nay ta ngã ở đây, ít nhất cũng là thua trong một trận ra trò!”',
    dongMinh:'“Được lắm… Chém nốt đi! Đừng để Thiết Lang ta phải quỳ!”'
   },
   thang:{
    thu:'“Vân Lô là của Liệp Hồn Đường! Còn ngươi, nằm đó mà nghe tiếng lửa cháy!”',
    lanh:'“Ngươi gục rồi à? Cũng lì đấy, nhưng vẫn chưa đánh lại Thiết Lang ta!”',
    thuong:'“Ngươi đánh khá đấy! Tiếc là ta vẫn đánh mạnh hơn ngươi.”',
    than:'“Ta sẽ chôn ngươi tử tế cạnh lò rèn. Ngươi đánh giỏi, ta nể ngươi.”',
    dongMinh:'“Tỉnh lại rồi thì về với anh em trong Liệp Hồn Đường đi. Lần này ta không lấy mạng ngươi.”'
   },
   thua:{
    thu:'“Khụ… Ngươi giữ được Vân Lô hôm nay… Nhưng Liệp Hồn Đường còn đông lắm…”',
    lanh:'“Ha ha… Đau thật… Chết dưới đao của kẻ mạnh không có gì phải nhục…”',
    thuong:'“Ngươi thắng rồi… Nhớ giữ lấy thanh vũ khí ấy, nó hợp với ngươi lắm…”',
    than:'“Đây là trận hay nhất đời ta… Tiếc là ta không còn dịp uống thêm một vò với ngươi…”',
    dongMinh:'“Cừu Liệt… chắc cũng không ngờ ngươi mạnh tới mức này…”'
   }
  },
  thachDau:{
   mo:[
    '“Lên đi! Chỉ đọ sức thôi, không chơi bẩn, xem ai ngã trước!”',
    '“Ta ngứa tay từ sáng tới giờ! Đỡ đao của Thiết Lang đi!”'
   ],
   tucGian:[
    '“Này! Đánh hết sức đi, ngươi cứ nương tay là ta bực đấy!”',
    '“Né mãi thế?! Đứng lại mà ăn miếng trả miếng với ta!”'
   ],
   xemThuong:[
    '“Ngươi đánh thế này sao phá nổi lõi tháp? Dùng vai đẩy mạnh lên!”',
    '“Mới vài chiêu đã thở dốc rồi à? Yếu quá đấy!”'
   ],
   chocTuc:[
    '“Nào! Đánh trúng ngực ta đi, ta cho ngươi đánh trước một cái!”',
    '“Đừng làm mất hứng! Dồn hết sức vào xem ta có lùi không!”'
   ],
   hoiHan:[
    '“Ái chà, đáng lẽ ta phải mang giáp nặng hơn vào trận đấu tập này!”',
    '“Ta hăng quá quên đỡ, giờ sườn đau điếng!”'
   ],
   ngacNhien:[
    '“Ha ha! Đòn này nặng thật! Suýt nữa bay luôn đao khỏi tay ta!”',
    '“Khá lắm! Ngươi giấu sức ghê thật đấy!”'
   ],
   biThuong:[
    '“Đã tay quá! Chỗ này ngày mai chắc tím ngắt!”',
    '“Ngươi đánh hay đấy! Tới lượt ta đánh trả mạnh gấp đôi!”'
   ],
   sapThua:[
    '“Khụ… Tay ta mỏi rã rời rồi! Ta còn đánh được một đòn nữa, tới đây!”',
    '“Mày định đập bẹp ta thật trong trận thử sức hả?!”'
   ],
   thang:[
    '“Ha ha! Ta thắng! Đứng dậy đi, ra quán làm vài chén rồi hôm khác đánh tiếp!”',
    '“Ngươi đánh tốt lắm, nhưng về sức thì vẫn thua Thiết Lang này!”'
   ],
   thua:[
    '“Ta thua rồi! Ha ha, lâu lắm mới có người đánh ta ngã mà ta vẫn thấy vui thế này!”',
    '“Ngươi thắng đẹp! Lần sau rảnh nhớ tìm ta đánh lại!”'
   ]
  }
 },

 kim_bat_nuong:{
  ma:'kim_bat_nuong',maGoc:null,ten:'Kim Bát Nương',phe:'kim_hanh',
  tinhCach:'Thủ lĩnh Kim Hành Thương Hội. Không biết võ nhưng sắc sảo, tính toán từng đồng, cười mà lạnh, điều hộ vệ trong trận.',
  that:{
   mo:{
    thu:'“Ngươi phá không ít mối làm ăn của Kim Hành Thương Hội rồi đấy. Hôm nay ta bắt ngươi đền hết.”',
    lanh:'“Trả bạc mà ngươi không nghe, vậy để hộ vệ của ta nói chuyện với ngươi.”',
    thuong:'“Khách quan đánh nhau trên đất của thương hội thì làm hỏng gì phải tự bỏ tiền ra đền đấy. Lên đi, các ngươi!”',
    than:'“Ta từng coi ngươi là khách quý. Đáng tiếc, món lời này ta không nhường được.”',
    dongMinh:'“Ta thuê ngươi làm khách khanh mà ngươi lại chĩa vũ khí vào ta à? Xem ra ta đã bỏ tiền thuê nhầm người rồi.”'
   },
   tucGian:{
    thu:'“Đập nát hàng của ta thì ngươi bán cả mạng đi cũng không đủ đền!”',
    lanh:'“Mất dạy! Ta tốn công giữ giếng, giữ đèo, để kẻ như ngươi vào phá sao?!”',
    thuong:'“Hộ vệ đâu?! Giữ chặt lấy kẻ này, đừng để nó làm xước thêm một thùng hàng nào!”',
    than:'“Ta giảm giá cho ngươi bao nhiêu chuyến, vậy mà ngươi trả ơn bằng lưỡi đao à?!”',
    dongMinh:'“Ngươi nuốt lời với Kim Hành Thương Hội thì đừng mong mua được thép của bọn ta nữa, hiểu không?!”'
   },
   xemThuong:{
    thu:'“Đánh nhau giỏi mà túi rỗng tuếch thì cũng chỉ là tên phu khuân vác biết múa đao thôi.”',
    lanh:'“Ngươi tưởng sức người đọ được với tiền bạc sao? Ta thuê mười cao thủ vẫn rẻ hơn một lõi tháp.”',
    thuong:'“Ngoài kia có thể có người sợ ngươi, nhưng số bạc thuê người đánh giỏi như ngươi chẳng đáng là bao.”',
    than:'“Ta quý ngươi thật, nhưng đầu óc làm ăn của ngươi đúng là ngây thơ quá.”',
    dongMinh:'“Không có xưởng rèn với đá khảm của thương hội, ngươi tưởng mình lên tới đây bằng gì?”'
   },
   chocTuc:{
    thu:'“Đồng Tế Minh nợ gạo ta còn chưa trả nổi, ngươi đứng ra bênh họ thì lấy gì trả thay?”',
    lanh:'“Cứ đánh đi! Hộ vệ đánh càng lâu thì tiền công càng cao, nhưng ta thừa sức trả!”',
    thuong:'“Này, đánh xong nhớ đền tiền cái bàn gỗ nhé. Nó đắt hơn thanh vũ khí trên tay ngươi đấy.”',
    than:'“Hạ vũ khí xuống bây giờ, ta chỉ tính ngươi lãi một phần thôi. Nghĩ kỹ đi!”',
    dongMinh:'“Ta biết rõ trên người ngươi đang mặc món gì. Toàn đồ từ kho của ta cả đấy!”'
   },
   hoiHan:{
    thu:'“Chết tiệt… Đáng ra ta phải nâng giá thuê gấp đôi để mời thêm tiêu đầu!”',
    lanh:'“Ta tính sai rồi… Không ngờ đòi món nợ này lại khiến nhiều người bị thương đến thế.”',
    thuong:'“Vụ làm ăn này lỗ nặng rồi… Biết thế ta đã nhượng lại lõi kia từ đầu!”',
    than:'“Thật đáng tiếc. Mất một khách sộp như ngươi, thương hội thiệt không ít.”',
    dongMinh:'“Cả đời Kim Bát Nương ta ít khi lỗ vốn. Chưa lần nào ta tin nhầm người mà thiệt hại nhiều như lần này.”'
   },
   ngacNhien:{
    thu:'“Ồ… Hộ vệ hạng nhất của ta mà cũng không cản nổi ngươi à?”',
    lanh:'“Xem ra ta trả hơi ít bạc cho người đi giết ngươi rồi đấy.”',
    thuong:'“Khá lắm! Với bản lĩnh này, lẽ ra ngươi phải đòi ta thêm ba phần hoa hồng.”',
    than:'“Ta biết ngươi giỏi, nhưng không ngờ một mình ngươi phá nổi cả đội hình hộ vệ!”',
    dongMinh:'“Đồ ta bán cho ngươi đánh mạnh đến thế sao? Ta vừa mừng vừa sợ đấy.”'
   },
   biThuong:{
    thu:'“Á! Rách tay áo gấm của ta rồi! Bọn vô dụng kia, chắn lên mau!”',
    lanh:'“Ngươi dám động vào người không biết võ như ta à? Thật chẳng biết xấu hổ!”',
    thuong:'“Bàn tính gãy rồi… Ngươi vừa làm ta nổi giận thật sự đấy!”',
    than:'“Tay ngươi nặng thế… Đừng có nhằm vào mặt ta!”',
    dongMinh:'“Đến cả bà già làm ăn như ta mà ngươi cũng không tha sao?!”'
   },
   sapThua:{
    thu:'“Khoan đã! Nói giá đi! Ngươi muốn bao nhiêu vàng, bao nhiêu thép, ta ký giấy ngay!”',
    lanh:'“Dừng tay! Giết ta thì ai mở kho Vân Lô, ai bán thuốc cho ngươi nữa?!”',
    thuong:'“Đủ rồi! Thương hội nhận thua vụ này, hàng cứ để ngươi lấy!”',
    than:'“Ta chịu lỗ rồi đấy! Hạ vũ khí xuống, chúng ta vẫn còn làm ăn được mà!”',
    dongMinh:'“Nể tình mấy chuyến hàng ta từng giao cho ngươi… cho ta rời khỏi đây đi!”'
   },
   thang:{
    thu:'“Trói nó lại, lấy hết đồ quý trên người nó. Chừng đó đủ bù chỗ hàng hỏng hôm nay rồi.”',
    lanh:'“Thấy chưa? Ta có tiền thuê người đánh, ngươi một mình làm sao thắng nổi!”',
    thuong:'“Ta chỉ lấy lại hàng của thương hội thôi. Còn mạng ngươi thì ta chẳng cần.”',
    than:'“Đáng tiếc thật. Khi nào khỏe lại, nếu muốn làm ăn tiếp thì cứ tìm ta.”',
    dongMinh:'“Coi như một bài học đắt giá. Đừng bao giờ xé hợp đồng với Kim Bát Nương.”'
   },
   thua:{
    thu:'“Hừ… Hôm nay ta thua sạch. Nhưng ngươi còn nợ Kim Hành Thương Hội, ta không quên đâu.”',
    lanh:'“Ngươi thắng rồi… Cầm lấy chìa khoá kho đi, đừng làm hỏng hàng.”',
    thuong:'“Ta lỗ lớn rồi… Đúng là gặp phải người không dễ bắt nạt.”',
    than:'“Thôi được… Ta chịu thua ngươi. Lần sau ta không dám ép giá ngươi nữa đâu.”',
    dongMinh:'“Mất cả vốn lẫn người… Đời buôn bán của ta coi như chấm hết ở đây.”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn kiểm tra tay nghề hộ vệ của thương hội ta à? Cứ tự nhiên, làm hỏng đồ không phải đền.”',
    '“Để ta ngồi đây bấm bàn tính xem ngươi chịu được mấy lượt của đội ta nhé!”'
   ],
   tucGian:[
    '“Này! Đánh hộ vệ thôi, đừng có vung vũ khí sát bàn trà của ta!”',
    '“Trận thử thôi mà ngươi đánh rách hết giáp của lính ta rồi đấy!”'
   ],
   xemThuong:[
    '“Đánh kiểu này thì đi áp tải hàng sao nổi? Cố lên chút nữa đi!”',
    '“Ngươi đánh thế này thì ta chỉ trả được nửa tiền công của khách khanh thôi đấy.”'
   ],
   chocTuc:[
    '“Nếu ngươi thắng nhanh trong năm lượt, ta giảm giá đá khảm cho ngươi một phần!”',
    '“Chậm quá là ta tính thêm tiền trà nước đấy nhé!”'
   ],
   hoiHan:[
    '“Chà, hứa giảm giá hơi sớm rồi… Hộ vệ của ta sắp không đỡ nổi rồi kìa!”',
    '“Biết thế ta đã không lấy đội tinh nhuệ ra thử, giờ tốn tiền thuốc quá!”'
   ],
   ngacNhien:[
    '“Ôi chao! Ngươi ra đòn gọn thật! Thuê ngươi đánh đúng là đáng tiền!”',
    '“Không ngờ ngươi đánh tan hàng hộ vệ của ta nhanh đến thế!”'
   ],
   biThuong:[
    '“Ấy chết, mảnh gỗ văng trúng vai ta rồi! Cẩn thận chút nào!”',
    '“Trận thử mà bụi bay mù cả sổ sách của ta!”'
   ],
   sapThua:[
    '“Khoan khoan, đội của ta sắp gục hết rồi! Coi như ngươi đạt yêu cầu!”',
    '“Dừng được rồi đấy, thêm một đòn nữa là tiền thuốc men tốn hơn cả tiền công!”'
   ],
   thang:[
    '“Hì, hộ vệ của Kim Hành Thương Hội đâu phải hạng xoàng! Trà nguội rồi, ngồi nghỉ đi.”',
    '“Thấy ta bỏ tiền thuê hộ vệ giỏi có đáng không? Luyện thêm đi rồi quay lại, lúc đó ta tính giá khác!”'
   ],
   thua:[
    '“Ngươi thắng đẹp! Ta đã hứa rồi, từ nay cứ ghé cửa hàng ta bất cứ lúc nào.”',
    '“Đáng nể thật! Hợp đồng khách khanh này, ta ký với ngươi không chút đắn đo.”'
   ]
  }
 },

 hac_tieu:{
  ma:'hac_tieu',maGoc:null,ten:'Hắc Tiêu',phe:'kim_hanh',
  tinhCach:'Hộ vệ thân cận của Kim Bát Nương. Trầm lặng, chuyên nghiệp, làm theo hợp đồng, ra tay gọn, không thù riêng.',
  that:{
   mo:{
    thu:'“Bà chủ ra lệnh chặn ngươi. Bước qua vạch này là ta ra tay.”',
    lanh:'“Ta được thuê để bảo vệ hàng và bà chủ. Mời ngươi lui lại.”',
    thuong:'“Ta không có thù với ngươi. Nhưng ngươi đang đứng chắn đường xe của thương hội.”',
    than:'“Kim Bát Nương đã ra lệnh cho ta. Ta rất tiếc phải rút vũ khí trước người quen.”',
    dongMinh:'“Ngươi là khách khanh, nhưng lương của ta do bà chủ trả. Xin lỗi, ta phải chặn ngươi.”'
   },
   tucGian:{
    thu:'“Ngươi vừa chạm tới bà chủ. Từ giờ ta không giữ tay nữa.”',
    lanh:'“Đừng coi thường quy củ của tiêu cục. Lùi lại!”',
    thuong:'“Ngươi không được đụng vào hàng của thương hội. Ta phải hạ ngươi ngay tại đây.”',
    than:'“Đừng ép ta phải giết người mình từng tôn trọng!”',
    dongMinh:'“Ngươi phá vỡ cam kết trước. Đừng trách Hắc Tiêu này vô tình.”'
   },
   xemThuong:{
    thu:'“Ngươi đánh mà để hở nhiều quá. Cứ thế này ngươi không qua nổi ba hiệp.”',
    lanh:'“Ngươi đánh như thế chưa đủ mạnh để phá thế thủ của ta.”',
    thuong:'“Ta đã hộ tống hàng qua đủ mọi đèo núi. Loại đòn này ta thấy trăm lần rồi.”',
    than:'“Hôm nay tay ngươi hơi nặng nề. Có chuyện gì làm phân tâm à?”',
    dongMinh:'“Ngươi biết rõ cách ta đánh mà vẫn để hở chỗ đó à?”'
   },
   chocTuc:{
    thu:'“Ngươi chỉ có bấy nhiêu sức thôi sao? Thế thì không đủ đòi nợ thương hội đâu.”',
    lanh:'“Đánh không qua nổi ta thì đừng mơ nói chuyện với Kim Bát Nương.”',
    thuong:'“Bỏ vũ khí xuống, nộp tiền bồi thường, vẫn còn kịp giữ mạng.”',
    than:'“Ta biết ngươi không muốn chết vì chuyện này. Lui lại đi.”',
    dongMinh:'“Thử phá thế phòng ngự của ta đi. Nếu qua được, ta để ngươi gặp bà chủ.”'
   },
   hoiHan:{
    thu:'“Ta đã đánh giá thấp sức bền của ngươi.”',
    lanh:'“Đáng lẽ ta nên báo bà chủ rút lui sớm hơn.”',
    thuong:'“Hợp đồng này khó hơn ta nghĩ. Ta phải đánh hết sức thôi.”',
    than:'“Giá mà hôm nay ta không trực phiên hộ tống này…”',
    dongMinh:'“Đánh thật với người từng sát cánh… đúng là điều ta ghét nhất.”'
   },
   ngacNhien:{
    thu:'“Nhát vừa rồi ngươi đánh rất chuẩn. Ta đã coi thường ngươi.”',
    lanh:'“Ngươi phá được thế thủ của ta trong hai nhịp à? Ít ai làm được thế.”',
    thuong:'“Ngươi đánh hay đấy. Nếu ngươi dẫn đội hộ tống, thương hội sẽ trả công hậu hĩnh.”',
    than:'“Ngươi tiến bộ nhanh quá. Chỉ mấy hôm không gặp mà đã khác hẳn.”',
    dongMinh:'“Ta tưởng đã biết hết các chiêu của ngươi rồi… Hóa ra ngươi còn chiêu chưa cho ta thấy.”'
   },
   biThuong:{
    thu:'“Ngươi đánh trúng vai ta rồi. Ta vẫn cầm được vũ khí.”',
    lanh:'“Ngươi đánh gọn đấy. Nhưng ta chưa lùi đâu.”',
    thuong:'“Đau đấy. Ta sẽ che chỗ đó kỹ hơn.”',
    than:'“Ngươi ra tay rất dứt khoát. Ta ít khi gặp người đánh giỏi như ngươi.”',
    dongMinh:'“Ngươi đánh đúng vết thương cũ của ta. Rất thông minh.”'
   },
   sapThua:{
    thu:'“Bà chủ… mau rút trước đi… Ta cản không nổi nữa rồi…”',
    lanh:'“Sức ta sắp cạn… Nhưng ta chưa ngã thì ngươi chưa bước qua được.”',
    thuong:'“Ta đã nhận bảo vệ bà chủ… e là ta không làm tròn việc được rồi.”',
    than:'“Ngươi thắng rồi… Hãy để bà chủ đi, có nợ gì thì cứ tính với ta.”',
    dongMinh:'“Đủ rồi… Ta không còn sức đánh nữa. Xin giữ lời hứa không hại dân buôn.”'
   },
   thang:{
    thu:'“Ta đã chặn được ngươi rồi. Mời ngươi rời khỏi đất của thương hội.”',
    lanh:'“Hàng còn nguyên. Ta không cần lấy mạng ngươi.”',
    thuong:'“Ta đã làm xong việc được thuê. Lần sau xin đừng cản đoàn xe.”',
    than:'“Ta chỉ đánh ngươi ngất thôi. Tỉnh dậy rồi hãy nói chuyện phải trái với bà chủ.”',
    dongMinh:'“Xin lỗi. Ta chỉ làm đúng bổn phận hộ vệ.”'
   },
   thua:{
    thu:'“Ta thua. Bà chủ đã đi xa rồi… nhiệm vụ của ta coi như xong.”',
    lanh:'“Bản lĩnh của ngươi xứng đáng với tiền thưởng cao nhất…”',
    thuong:'“Ngươi thắng đàng hoàng. Ta không oán trách.”',
    than:'“Ngươi thật sự đã mạnh hơn ta nhiều rồi…”',
    dongMinh:'“Ít nhất… đến lúc chết ta vẫn giữ lời với bà chủ.”'
   }
  },
  thachDau:{
   mo:[
    '“Ngươi muốn đấu tập à? Được. Mời ngươi đánh trước.”',
    '“Ta quen đánh phòng ngự. Ngươi cứ dốc hết sức tấn công đi.”'
   ],
   tucGian:[
    '“Đòn vừa rồi hơi mạnh đối với một trận đấu tập. Xin cẩn thận hơn.”',
    '“Nếu ngươi muốn đánh rát hơn, ta cũng sẵn sàng đáp lại.”'
   ],
   xemThuong:[
    '“Ngươi cứ đánh đều đều, ta đoán được ngươi sẽ đánh vào đâu.”',
    '“Sức này chưa đủ xuyên qua lớp giáp tiêu sư đâu.”'
   ],
   chocTuc:[
    '“Ngươi đang thăm dò à? Đánh thật mạnh vào, ta đỡ được.”',
    '“Ta che kín chỗ đó rồi. Tìm chỗ khác mà đánh đi.”'
   ],
   hoiHan:[
    '“Ta lùi chậm mất nửa bước. Lỗi của ta.”',
    '“Chủ quan trong trận đấu thử là thói quen xấu.”'
   ],
   ngacNhien:[
    '“Tốt lắm! Đòn chuyển hướng vừa rồi rất khó đỡ.”',
    '“Ngươi đánh xuyên cả giáp. Ta phải học cách đánh đó mới được.”'
   ],
   biThuong:[
    '“Ngươi đánh trúng rồi. Tay ta tê cả rồi.”',
    '“Ngươi tìm được khe hở rồi đấy. Ta phải đổi thế.”'
   ],
   sapThua:[
    '“Thế thủ của ta vỡ rồi. Thêm một chiêu nữa là ta chịu thua.”',
    '“Khá lắm… Ta không còn đủ sức giữ thế lâu hơn.”'
   ],
   thang:[
    '“Đủ rồi. Đòn của ngươi rất mạnh, chỉ cần kiên nhẫn hơn khi gặp người đỡ đòn giỏi.”',
    '“Ta thắng sát nút thôi. Hôm nào rảnh lại mời ngươi đấu tập.”'
   ],
   thua:[
    '“Ta nhận thua. Đánh với ngươi vui thật.”',
    '“Cảm ơn đã nương tay ở đòn cuối. Ngươi xứng danh cao thủ.”'
   ]
  }
 },

 van_dang:{
  ma:'van_dang',maGoc:'n6',ten:'Vân Đằng',phe:'dong_te',
  tinhCach:'Thủ lĩnh Đồng Tế Minh. Điềm đạm, từng trải, nặng gánh bảo vệ dân, từng nhịn nhục ở kho lúa để giữ mạng người.',
  that:{
   mo:{
    thu:'“Ta đã nhịn Liệp Hồn Đường một lần ở bến Vô Ảnh Tân. Hôm nay, trước kẻ hại dân như ngươi, ta sẽ rút kiếm.”',
    lanh:'“Ngươi đứng về phía cướp lương thì đừng trách Đồng Tế Minh không nể tình người cũ ở bến.”',
    thuong:'“Cất vũ khí đi. Ta không muốn đánh người cùng quê đến đổ máu, nhưng ta cũng không để ngươi đi qua.”',
    than:'“Ta không ngờ có ngày hai ta lại rút vũ khí đánh nhau. Nói ta nghe, vì sao?”',
    dongMinh:'“Ngươi từng cùng Đồng Tế Minh lo cho dân. Nếu giờ ngươi muốn quay lưng với bọn ta thì rút vũ khí ra.”'
   },
   tucGian:{
    thu:'“Dân bến đò vừa mất nhà vì quái, giờ lại mất cơm vì ngươi! Đỡ kiếm!”',
    lanh:'“Đừng đem mạng người thường ra đổi lấy vài lõi tháp! Ta không dung thứ chuyện đó!”',
    thuong:'“Bao người đã chịu chết để giữ bến, giờ ngươi định phá hết những gì họ giữ được sao?!”',
    than:'“Đủ rồi! Đừng ép ta phải coi ngươi như kẻ thù của Đồng Tế Minh!”',
    dongMinh:'“Ta từng tin ngươi sẽ bảo vệ ta trong trận, giờ ngươi quay sang làm hại dân chúng sao?!”'
   },
   xemThuong:{
    thu:'“Học được vài chiêu của Liệp Hồn Đường mà tưởng mình là cao thủ thiên hạ rồi sao?”',
    lanh:'“Ngươi cứ nhắm chỗ hiểm mà chém nhưng chân đứng chưa vững. Đánh như thế thì sớm muộn cũng ngã thôi.”',
    thuong:'“Ngươi đánh nhanh hơn hồi rời bến đấy, nhưng vẫn còn vội quá.”',
    than:'“Ngươi đánh mạnh đấy, nhưng đừng tưởng thế là đủ để ta nhượng bộ.”',
    dongMinh:'“Ta dạy ngươi cách giữ thế đứng từ ngày đầu. Đừng dùng đúng thế đó mà để hở sườn.”'
   },
   chocTuc:{
    thu:'“Anh trai ngươi chết ở đầu cầu để cứu dân chạy. Còn ngươi bây giờ đang đứng về phía ai?”',
    lanh:'“Nhìn lại xem còn ai đứng về phía ngươi không, hay ngươi chỉ còn mỗi đống vàng?”',
    thuong:'“Đánh hết sức đi. Nếu ngươi chỉ có chừng ấy thì đừng mơ cướp lõi khỏi tay ta.”',
    than:'“Đánh đi, đừng do dự. Đã đứng hai phe khác nhau rồi thì nương tay chỉ hại cả hai.”',
    dongMinh:'“Lẽ nào những lời ngươi hứa với dân bến Vô Ảnh Tân đều là nói cho vui miệng?”'
   },
   hoiHan:{
    thu:'“Đáng lẽ ngày rời bến ta phải giữ ngươi lại, không để ngươi theo phe hại dân đến mức này.”',
    lanh:'“Ta đã mềm lòng quá lâu… Để chuyện đi tới bước này, lỗi một phần ở ta.”',
    thuong:'“Ta chưa từng muốn chĩa kiếm vào người còn sống sót ở Vô Ảnh Tân.”',
    than:'“Nếu hôm ấy ta nói rõ chuyện nào ta không thể bỏ qua, hôm nay hai ta đã không phải đổ máu.”',
    dongMinh:'“Mất ngươi… Đồng Tế Minh chưa từng mất ai mà ta tiếc đến thế.”'
   },
   ngacNhien:{
    thu:'“Khá lắm… Ngày còn ở bến đò, cậu đâu đánh mạnh được như thế.”',
    lanh:'“Ngươi đỡ được thế kiếm giữ cầu của ta? Không đơn giản chút nào.”',
    thuong:'“Ngươi đánh nhanh và chắc hơn ta tưởng nhiều. Chắc ngươi đã nhiều lần suýt chết trong trận.”',
    than:'“Ngươi thật sự đã trưởng thành tới mức ép ta phải lùi bước rồi sao?”',
    dongMinh:'“Chiêu ấy… ta không ngờ ngươi lại đánh giỏi đến thế.”'
   },
   biThuong:{
    thu:'“Ngươi chém sâu đấy. Nhưng chừng nào ta còn đứng, dân sau lưng ta còn đường chạy.”',
    lanh:'“Đau đấy. Nhưng ta đã quen chịu đòn để giữ người rồi.”',
    thuong:'“Tay ngươi vững hơn trước nhiều. Tới lượt ta nghiêm túc.”',
    than:'“Ngươi đánh thật rồi… Được, ta cũng không nương tay vì tình cũ nữa.”',
    dongMinh:'“Ngươi đánh đúng chỗ ta hay để hở… Quả nhiên người hiểu ta nhất vẫn là ngươi.”'
   },
   sapThua:{
    thu:'“Khụ… Kiếm ta nặng quá rồi… Nhưng ta không quỳ trước kẻ bán đứng dân bến đò!”',
    lanh:'“Sức già không theo kịp ngươi nữa rồi… Các anh em, đưa dân rút trước đi!”',
    thuong:'“Ta không giữ kiếm vững được nữa… Có lẽ ta sắp hết sức đánh rồi.”',
    than:'“Ngươi thắng rồi… Nếu còn chút tình cũ, xin đừng làm hại người trong đội canh.”',
    dongMinh:'“Đủ rồi… Ta thua. Chỉ mong ngươi nhớ vì sao mình cầm vũ khí rời bến ngày ấy.”'
   },
   thang:{
    thu:'“Bỏ vũ khí xuống. Ta không giết ngươi, nhưng đừng bao giờ bước chân về bến nữa.”',
    lanh:'“Ngươi đứng còn không vững thì chưa thắng được ta đâu. Đi đi, rồi nghĩ lại xem mình đang theo ai.”',
    thuong:'“Dừng ở đây thôi. Ta không muốn thêm nấm mộ nào nữa.”',
    than:'“Nghỉ đi. Khi nào ngươi tỉnh táo lại, cửa Đồng Tế Minh vẫn để ngỏ.”',
    dongMinh:'“Cầm lấy thuốc mà băng bó. Dù thế nào, ta cũng không giết đồng đội cũ.”'
   },
   thua:{
    thu:'“Khụ… Ta thua rồi… Chỉ tiếc không giữ nổi bến trước những kẻ như ngươi…”',
    lanh:'“Ngươi mạnh hơn ta… Nhưng nếu không có ai chịu đứng cùng, sớm muộn gì ngươi cũng thua…”',
    thuong:'“Ta không cầm kiếm nổi nữa rồi… Chuyện sau này, ngươi tự lo lấy đi…”',
    than:'“Ngươi vượt qua ta thật rồi… Đừng để Đồng Tế Minh tan rã…”',
    dongMinh:'“Ta yên tâm rồi… Có kẻ mạnh hơn ta ở lại, dân trên đê sẽ còn đường sống…”'
   }
  },
  thachDau:{
   // Sự kiện 21 (Ngang tay): Vân Đằng thách đấu thử sức, không phải để giết.
   mo:{
    thu:'“Ta không ưa cách ngươi làm việc, nhưng muốn xem kẻ ngang ngửa với ta rốt cuộc có bản lĩnh gì. Rút vũ khí đi!”',
    lanh:'“Đứng vào khoảng trống này. Trận này chỉ thử sức, không lấy mạng. Để ta xem ngươi đã tiến bộ đến đâu.”',
    thuong:'“Lâu rồi ta chưa đấu với người ngang sức. Hôm nay ta với ngươi đấu một trận sòng phẳng, không giữ tay.”',
    than:'“Nghe tin cậu phá tới lõi thứ bảy, ta mừng lắm. Nào, cho lão già này thử xem giờ cậu đánh mạnh đến đâu!”',
    dongMinh:'“Cậu đã đuổi kịp ta rồi đấy. Đừng nể ta lớn tuổi hơn, hôm nay hai ta đánh một trận thật đã tay!”'
   },
   tucGian:[
    '“Đừng có nương tay với ta! Coi thường một lão già như thế là thất lễ đấy!”',
    '“Ta bảo đánh hết sức mà! Dùng nửa lực thế này thì thử được cái gì?!”'
   ],
   xemThuong:[
    '“Thế đứng còn hơi cao. Gặp Cừu Liệt mà đứng thế này là ăn đòn ngay.”',
    '“Nhát vừa rồi ngươi đánh nhanh nhưng chưa đủ sâu. Xoay hông mạnh hơn khi đánh!”'
   ],
   chocTuc:[
    '“Nào, bước lên đi! Sợ làm xước thanh kiếm cũ của ta sao?”',
    '“Ta đứng yên đây này. Nếu ngươi đẩy nổi ta lùi một bước, ta nhận thua luôn!”'
   ],
   hoiHan:[
    '“Chà, nói mạnh miệng quá… Suýt chút nữa ta phải lùi hai bước thật!”',
    '“Ta già rồi mà còn ham đọ sức với người trẻ, khớp vai ta kêu răng rắc rồi đây này.”'
   ],
   ngacNhien:[
    '“Hay lắm! Nhát vừa rồi ngươi đánh nhanh và hiểm hơn ta tưởng nhiều!”',
    '“Ồ! Ngươi đã biết cách đỡ thế kiếm ta dùng để giữ cầu rồi sao? Ta mừng lắm!”'
   ],
   biThuong:[
    '“Ngươi đánh trúng vai ta rồi! Đau điếng đấy, nhưng ta thích cách ngươi ra tay không do dự!”',
    '“Ha ha, lâu lắm rồi mới có người đánh rách tay áo ta trong trận thử sức!”'
   ],
   sapThua:[
    '“Ta bắt đầu hụt hơi rồi… Xem ra hôm nay ta không còn đánh hơn được ngươi nữa.”',
    '“Thêm một chiêu nữa đi! Cho ta xem khi đánh hết sức thì ngươi làm được gì!”'
   ],
   thang:[
    '“Đủ rồi, dừng kiếm! Ngươi đánh gần ngang ta rồi, chỉ cần bình tĩnh thêm chút ở đòn cuối.”',
    '“Hôm nay ta còn thắng được. Nhưng ngươi tập thêm một thời gian nữa thì chắc ta không đỡ nổi đâu.”'
   ],
   thua:[
    '“Ta thua rồi. Cất kiếm đi, từ hôm nay ngươi không phải theo sau ta nữa, ngươi đánh ngang ta rồi.”',
    '“Tốt lắm! Thua dưới tay ngươi là chuyện khiến ta nhẹ lòng nhất từ lúc quái tràn vào bến tới giờ.”'
   ]
  }
 },

 han_dao:{
  ma:'han_dao',maGoc:'n14',ten:'Hàn Đao',phe:'dong_te',
  tinhCach:'Cao thủ giữ đèo ở Thái Dương Thị (Đồng Tế Minh). Lạnh lẽo, kỷ luật quân ngũ, ít nói thừa, sắc như đao.',
  that:{
   mo:{
    thu:'“Ngươi là kẻ địch của Đồng Tế Minh. Không cần nói nhiều, rút đao đi.”',
    lanh:'“Ngươi không có giấy thông hành của trạm đèo. Lui lại, không thì đánh với ta.”',
    thuong:'“Ta giữ đèo này theo lệnh Vân Đằng. Ai trái luật của trạm gác thì ta rút đao chặn lại.”',
    than:'“Ta từng coi ngươi là chiến hữu. Nếu ngươi bước tiếp một bước, ta coi đó là tuyên chiến.”',
    dongMinh:'“Quân lệnh không chừa người quen. Nếu ngươi thật sự đánh lại Đồng Tế Minh, ta buộc phải ra tay.”'
   },
   tucGian:{
    thu:'“Ngươi phá chốt đèo thì quái tràn vào chỗ dân đang chạy. Ngươi đáng chết!”',
    lanh:'“Câm miệng và đỡ đao! Ta không nghe lời biện hộ của kẻ gây rối.”',
    thuong:'“Ngươi vừa làm bị thương lính gác của ta. Ta bắt ngươi trả giá ngay tại đây.”',
    than:'“Đừng nhắc tình cũ để xin ta nương tay khi ngươi còn cầm vũ khí!”',
    dongMinh:'“Phản bội quân mình ngay trên đèo là tội nặng nhất. Đừng mong ta đánh nhẹ tay!”'
   },
   xemThuong:{
    thu:'“Ngươi đánh loạn xạ, chẳng theo thế nào cả. Gặp đội tuần của ta thì ngươi gục lâu rồi.”',
    lanh:'“Ngươi chậm quá. Một lính mới trên đèo còn thu đao nhanh hơn ngươi.”',
    thuong:'“Ngươi đánh có sức, nhưng bước nhiều quá mà chẳng để làm gì.”',
    than:'“Ngươi quên cách giữ khoảng cách rồi sao? Đánh thế này rất dễ chết.”',
    dongMinh:'“Cùng luyện một bài với ta mà giờ ngươi đánh cẩu thả thế này à?”'
   },
   chocTuc:{
    thu:'“Chạy về phía Liệp Hồn Đường đi, ở đây không có chỗ cho ngươi.”',
    lanh:'“Gió đèo lạnh lắm, đừng để máu ngươi chảy uổng ở đây.”',
    thuong:'“Tiến lên đi. Đứng xa thế thì làm sao qua được chốt?”',
    than:'“Nếu còn do dự thì hạ vũ khí xuống. Ta không muốn chém người chưa sẵn sàng.”',
    dongMinh:'“Đánh hết sức đi, đừng để ta mất mặt vì có đồng minh đánh yếu như ngươi.”'
   },
   hoiHan:{
    thu:'“Đáng lẽ ta nên khóa cổng đèo sớm hơn.”',
    lanh:'“Ta đánh giá sai sức ngươi. Ta đã sơ suất.”',
    thuong:'“Ta đã coi nhẹ một kẻ đi một mình.”',
    than:'“Lẽ ra hai ta… không nên đánh nhau thế này.”',
    dongMinh:'“Phải rút đao với đồng đội cũ… ta chưa từng nhận lệnh nào khó làm hơn thế.”'
   },
   ngacNhien:{
    thu:'“Ngươi đỡ được nhát đao của ta à? Khá đấy.”',
    lanh:'“Ngươi đánh xong rút vũ khí về nhanh thật. Ta không thể coi thường ngươi.”',
    thuong:'“Chiêu vừa rồi của ngươi khó đỡ lắm. Ta phải đánh hết sức.”',
    than:'“Ngươi đã sửa được hết điểm yếu trước kia rồi sao? Tốt.”',
    dongMinh:'“Đòn ấy quá hiểm. Nếu không quen lối đánh của ngươi, ta đã trúng nặng.”'
   },
   biThuong:{
    thu:'“Ngươi chỉ làm ta rách da thôi. Chốt đèo vẫn chưa mở.”',
    lanh:'“Ngươi đánh đau đấy. Nhưng tay cầm đao của ta không run.”',
    thuong:'“Ngươi đánh trúng sườn ta rồi. Ngươi đánh rất chuẩn.”',
    than:'“Ngươi không nương tay. Tốt, ta cũng vậy.”',
    dongMinh:'“Cả hai ta đều bị thương rồi. Không thể coi như chưa có chuyện gì được.”'
   },
   sapThua:{
    thu:'“Khụ… Lính gác, đóng cổng đèo lại! Mặc kệ ta!”',
    lanh:'“Tay ta tê cứng rồi… Nhưng ta chưa lùi khỏi vạch này.”',
    thuong:'“Ta hết sức rồi. Ngươi quả thật mạnh hơn ta.”',
    than:'“Đủ rồi… Ta không còn giữ nổi đao nữa. Xin đừng hại lính trên đèo.”',
    dongMinh:'“Ngươi thắng… Hãy thay ta giữ an toàn cho đoàn dân qua đèo.”'
   },
   thang:{
    thu:'“Trói lại, giải ra khỏi địa phận Thái Dương Thị.”',
    lanh:'“Ta vẫn giữ được đèo. Đừng quay lại gây chuyện.”',
    thuong:'“Trận đánh xong rồi. Đưa người này đi băng bó rồi đuổi khỏi trạm.”',
    than:'“Ngươi thua rồi. Nghỉ ngơi đi, rồi nói chuyện như người lớn.”',
    dongMinh:'“Ta chỉ đánh rơi vũ khí của ngươi. Hy vọng lần sau ta đứng cùng một phía.”'
   },
   thua:{
    thu:'“Hừ… Chốt đèo vỡ rồi… Lỗi của Hàn Đao này…”',
    lanh:'“Đao của ngươi nhanh hơn ta nửa nhịp. Ta nhận thua.”',
    thuong:'“Ngươi mạnh hơn ta. Đi đi.”',
    than:'“Nhờ ngươi… báo cho Tần Sa biết đèo này cần thêm người…”',
    dongMinh:'“Thua một người đánh giỏi như ngươi… ta không có gì phải tiếc.”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn tập đao à? Tốt. Đứng cho vững, ta cứ nhắm thẳng mà đánh đấy.”',
    '“Đứng vào thế đi. Để ta xem có gió đèo thế này thì ngươi đỡ đòn nhanh đến đâu.”'
   ],
   tucGian:[
    '“Tập trung vào! Lơ đễnh trên chiến trường là mất mạng đấy!”',
    '“Đừng đánh bừa bãi! Giữ đúng nhịp thở và khoảng cách!”'
   ],
   xemThuong:[
    '“Chân sau của ngươi trụ không chắc. Gặp đòn nặng là ngã ngửa ngay.”',
    '“Ngươi ra đòn sớm quá, ta nhìn là biết ngươi định đánh vào đâu.”'
   ],
   chocTuc:[
    '“Mới thế đã lùi rồi à? Tiến lên dồn ta vào góc xem nào.”',
    '“Đao ta đang để hở bên phải. Có dám đánh vào không?”'
   ],
   hoiHan:[
    '“Ta đoán sai hướng ngươi bước. Đáng lẽ ta phải nhìn kỹ hơn.”',
    '“Ta vừa lơ là một nhịp đã không còn đứng vững rồi.”'
   ],
   ngacNhien:[
    '“Tốt! Ngươi đánh đúng lúc ta hở.”',
    '“Khá lắm, ngươi thoát được khi ta dồn vào góc rồi.”'
   ],
   biThuong:[
    '“Ngươi đánh trúng vai ta rồi. Đấu tập mà ngươi đánh mạnh thật đấy.”',
    '“Tốt, vết bầm này đáng để ta nhớ.”'
   ],
   sapThua:[
    '“Ta không còn cách đỡ nữa rồi. Ngươi không chừa cho ta chỗ lùi.”',
    '“Thêm một đòn nữa là ta hạ đao.”'
   ],
   thang:[
    '“Dừng lại. Ngươi đánh khá hơn trước, nhưng lúc rút đao về vẫn chậm nửa nhịp.”',
    '“Hôm nay tới đây thôi. Nghỉ rồi mai tập tiếp.”'
   ],
   thua:[
    '“Ta thua. Giờ ngươi đã dùng đao giỏi hơn ta rồi.”',
    '“Tốt lắm. Có ngươi ở đây, tuyến đèo này đỡ lo nhiều.”'
   ]
  }
 },

 loi_chan:{
  ma:'loi_chan',maGoc:'n22',ten:'Lôi Chấn',phe:'dong_te',
  tinhCach:'Cao thủ giữ Vân Lô (Đồng Tế Minh). Nóng tính, bộc trực, giọng sang sảng như sấm, cực ghét kẻ phản trắc.',
  that:{
   mo:{
    thu:'“Đồ khốn! Dám vác mặt tới Vân Lô sau những gì ngươi làm à?! Ăn một chùy của Lôi Chấn ta đi!”',
    lanh:'“Này! Đứng yên đó! Ta chưa biết ngươi theo phe nào thì ngươi đừng hòng vào xưởng của Đồng Tế Minh!”',
    thuong:'“Ai cho ngươi tự tiện xông vào đây?! Rút vũ khí ra mà đánh!”',
    than:'“Khoan đã… Ngươi nói thật đấy à?! Ta coi ngươi như anh em mà giờ ngươi đánh ta?!”',
    dongMinh:'“Mẹ kiếp, ta không tin nổi mắt mình nữa! Ngươi là đồng minh mà lại quay sang đánh bọn ta à?!”'
   },
   tucGian:{
    thu:'“Hôm nay ta không đập gãy xương ngươi thì ta không mang họ Lôi!”',
    lanh:'“Láo xược! Giọng điệu ấy về mà nói với bọn Liệp Hồn Đường!”',
    thuong:'“Chọc điên ta rồi đấy! Đừng trách Lôi Chấn này nặng tay!”',
    than:'“Câm miệng! Đừng có giải thích dài dòng nữa, đánh thẳng mặt ta đây này!”',
    dongMinh:'“Ta ghét nhất trên đời là kẻ hai mặt! Lên đây cho ta nện một trận!”'
   },
   xemThuong:{
    thu:'“Đánh như muỗi đốt! Thứ như ngươi mà cũng dám tới phá Vân Lô à?!”',
    lanh:'“Hừ! Mấy chiêu vặt vãnh ấy không làm sứt nổi tấm giáp của ta đâu!”',
    thuong:'“Sức tay có vậy thôi sao? Về cầm búa rèn thêm vài tháng đi!”',
    than:'“Bình thường ta thấy ngươi hăng lắm mà, sao hôm nay đánh rụt rè thế?!”',
    dongMinh:'“Làm phản mà tay run thế kia à? Thật mất mặt!”'
   },
   chocTuc:{
    thu:'“Nào, xông thẳng vào đây! Đứng ngoài hò hét thì ai chẳng làm được!”',
    lanh:'“Sợ rồi à? Sợ thì cút khỏi Vân Lô cho khuất mắt ta!”',
    thuong:'“Đánh mạnh vào! Ngươi đang gõ cửa hay đang đánh nhau đấy?!”',
    than:'“Nếu thấy mình đúng thì đánh ngã ta đi! Đừng có vừa đánh vừa né!”',
    dongMinh:'“Bán đứng anh em được bao nhiêu vàng? Nói xem có đáng bằng cái mạng của ngươi không?!”'
   },
   hoiHan:{
    thu:'“Chết tiệt… Ta nóng đầu xông lên trước nên dính bẫy của ngươi rồi!”',
    lanh:'“Khốn nạn… Ta quên mất giữ thế thủ!”',
    thuong:'“Ta xông lên vội quá… Đáng lẽ phải nghe Tạ Hải dặn mà đánh chậm lại!”',
    than:'“Mẹ nó… Ta thật sự không muốn đánh nhau với ngươi chút nào!”',
    dongMinh:'“Biết có ngày này, hôm uống rượu ở Vân Lô ta đã chẳng rót cho ngươi chén nào!”'
   },
   ngacNhien:{
    thu:'“Ối! Khỏe thế hả?! Suýt nữa bay cả vũ khí của ta!”',
    lanh:'“Chà! Nhìn nhỏ con mà đòn nặng như búa tạ đấy!”',
    thuong:'“Hay! Lâu lắm rồi mới gặp kẻ chịu nổi cú đập thẳng mặt của Lôi Chấn này!”',
    than:'“Mạnh thật đấy! Ngươi giấu sức kỹ quá!”',
    dongMinh:'“Trời đất, ngươi luyện kiểu gì mà lực đánh tăng gấp đôi thế kia?!”'
   },
   biThuong:{
    thu:'“Á! Máu chảy rồi! Càng tốt, ta đánh càng máu!”',
    lanh:'“Ngươi đánh đau thật đấy! Nhưng Lôi Chấn này không dễ gục đâu!”',
    thuong:'“Ngươi chém sâu đấy! Chuẩn bị đỡ đòn của ta đi!”',
    than:'“Mày đánh thật luôn hả?! Được, đừng trách tao không nể nữa!”',
    dongMinh:'“Vết chém đau thật… Nhưng tao đau hơn vì chính mày bán đứng anh em!”'
   },
   sapThua:{
    thu:'“Hộc… Không thể thua tên này giữa Vân Lô được… Đứng dậy nào chân ơi!”',
    lanh:'“Mẹ kiếp… Mắt ta hoa cả lên rồi… Nhưng ta còn chưa ngã!”',
    thuong:'“Ngươi khỏe thật… Ta hết sức nhấc tay lên rồi!”',
    than:'“Thôi… Ngươi thắng rồi… Đừng đốt xưởng của đám thợ là được…”',
    dongMinh:'“Ta thua… Muốn giết thì giết nhanh đi, đừng nhìn ta bằng ánh mắt đó!”'
   },
   thang:{
    thu:'“Đấy! Cho chừa cái thói tới Vân Lô quậy phá! Lôi nó ra ngoài!”',
    lanh:'“Thấy sức của Lôi Chấn này chưa? Lần sau liệu hồn!”',
    thuong:'“Nằm đó mà suy nghĩ lại đi! Đánh không lại thì đừng có gây sự!”',
    than:'“Hừ! Ta đánh cho ngươi tỉnh ra thôi! Khi nào nghĩ lại thì quay về uống rượu với ta!”',
    dongMinh:'“Ta không giết ngươi đâu, nhưng đừng vác mặt tới trước mắt ta nữa!”'
   },
   thua:{
    thu:'“Khụ… Đau quá… Nhưng Đồng Tế Minh không chỉ có mình ta đâu…”',
    lanh:'“Được… Ta nhận thua… Đòn cuối của ngươi nặng thật…”',
    thuong:'“Mạnh đấy… Lôi Chấn ta thua không oan…”',
    than:'“Này… hứa với ta một câu, đừng để dân Vân Lô chết đói…”',
    dongMinh:'“Ha… Thua dưới tay người mình từng coi là anh em… cay thật…”'
   }
  },
  thachDau:{
   mo:[
    '“Ha ha! Muốn đọ sức với Lôi Chấn ta à? Vào đây, không được chạy vòng vòng nhé!”',
    '“Lâu rồi ta chưa được đánh một trận ra trò! Vào đây đánh cho ra mồ hôi nào!”'
   ],
   tucGian:[
    '“Này! Đánh thật mạnh vào chứ, đánh nhè nhẹ như gãi thế ta phát bực!”',
    '“Đừng có né mãi! Đứng lại đỡ thẳng một cú xem nào!”'
   ],
   xemThuong:[
    '“Yếu xìu! Thế này mà đòi đọ sức với dân Vân Lô à?!”',
    '“Đứng cho chắc chân vào! Vừa chạm nhẹ đã lùi cả bước rồi!”'
   ],
   chocTuc:[
    '“Hết hơi rồi à? Ta mới đánh có ba phần sức thôi đấy!”',
    '“Cố lên! Ai ngã trước tối nay phải trả tiền rượu cho cả đội canh!”'
   ],
   hoiHan:[
    '“Ối giời, mải cười mà ăn ngay một cú vào bụng, đau điếng!”',
    '“Ta sơ hở quá… Quên mất ngươi đánh nhanh hơn ta!”'
   ],
   ngacNhien:[
    '“Chà! Quả vừa rồi nghe tiếng nổ luôn đấy! Khỏe thật!”',
    '“Ha ha! Suýt nữa ngã ngửa! Ngươi tiến bộ kinh người!”'
   ],
   biThuong:[
    '“Ui da! Sưng vù lên rồi đây này! Tới lượt ta đánh lại!”',
    '“Ngươi đánh đau thật! Ta thích thế!”'
   ],
   sapThua:[
    '“Hộc… Hộc… Khoan đã, ngươi định nện ta gục thật trong trận tập à?!”',
    '“Tay ta tê rần rồi! Một cú cuối xem ai trụ được!”'
   ],
   thang:[
    '“Ha ha ha! Ta thắng nhé! Tối nay nhớ trả chầu rượu đấy!”',
    '“Đứng dậy nào! Đánh với ngươi sướng hơn đánh quái nhiều!”'
   ],
   thua:[
    '“Thôi chịu thua! Đánh nữa gãy xương mất! Rượu tối nay ta bao!”',
    '“Khá lắm! Ở Vân Lô này, ngươi là người đầu tiên ép ta nằm đất đấy!”'
   ]
  }
 },

 ta_hai:{
  ma:'ta_hai',maGoc:'n24',ten:'Tạ Hải',phe:'dong_te',
  tinhCach:'Người giữ Mạt Thế Đê, gánh vác Đồng Tế Minh sau Vân Đằng. Điềm tĩnh, kiên định, luôn nghĩ tới mạng dân trên đê.',
  that:{
   mo:{
    thu:'“Hàng trăm người đang trú trên con đê này. Ngươi muốn tới chỗ họ thì phải giết ta trước.”',
    lanh:'“Ta không cho kẻ gây loạn vào Mạt Thế Đê. Xin mời quay lại.”',
    thuong:'“Ta không thích đánh nhau với người sống khi quái còn đầy ngoài kia. Nhưng ngươi ép ta phải ra tay.”',
    than:'“Ta biết ngươi có lý do riêng. Nhưng ta phải giữ đê, xin lỗi, ta không để ngươi qua đâu.”',
    dongMinh:'“Hai ta đã cùng nhau giữ Mạt Thế Đê lâu như vậy… giờ ngươi thật sự muốn đánh ta sao?”'
   },
   tucGian:{
    thu:'“Ngươi đang mở cửa đê cho lũ quái tràn vào đấy! Ta không bao giờ tha thứ!”',
    lanh:'“Dân chúng đã quá khổ rồi, đừng đổ thêm máu ở đây nữa!”',
    thuong:'“Đừng chạm vào cửa nước! Bước thêm một bước là ta giết ngươi thật!”',
    than:'“Dừng lại đi! Ngươi có thấy trẻ con đang nấp sau mấy tấm bạt kia không?!”',
    dongMinh:'“Vân Đằng tin tưởng ngươi đến phút cuối, vậy mà ngươi đối xử với người trên đê thế này sao?!”'
   },
   xemThuong:{
    thu:'“Ngươi chỉ biết phá, chẳng biết giữ thứ gì. Nhìn cái cách ngươi vung vũ khí bừa bãi là biết.”',
    lanh:'“Ngươi có khỏe đến mấy mà không biết đứng vững thì gặp sóng lớn cũng ngã thôi.”',
    thuong:'“Ngươi đánh vội quá. Giữ đê phải đánh được lâu, chứ không phải đánh vài nhát rồi hết hơi.”',
    than:'“Ngươi mệt rồi. Đừng cố gồng nữa, hãy hạ vũ khí xuống.”',
    dongMinh:'“Ngươi đang rối nên đánh nhát nào cũng lệch thế kia.”'
   },
   chocTuc:{
    thu:'“Ngươi định cướp hết cả chỗ gạo cuối cùng trên đê à? Vào đây mà lấy!”',
    lanh:'“Nếu ngươi muốn mang danh kẻ phá Mạt Thế Đê, cứ đánh tiếp đi.”',
    thuong:'“Ta đứng đây cả đêm cũng được. Còn ngươi cầm cự được bao lâu?”',
    than:'“Nhìn thẳng vào mắt ta rồi đánh xem tay ngươi có vững không.”',
    dongMinh:'“Hạ ta rồi, ngươi định nói gì với bà con Đồng Tế Minh?”'
   },
   hoiHan:{
    thu:'“Ta đã tin lời hứa của ngươi nên không cho người canh kỹ.”',
    lanh:'“Đáng lẽ ta nên bố trí thêm người canh cửa đê từ sớm.”',
    thuong:'“Người với người đánh nhau, máu đổ ra cũng chỉ nuôi thêm Huyết Tế… Uổng quá.”',
    than:'“Giá mà ta nói chuyện rõ ràng với ngươi sớm hơn một ngày…”',
    dongMinh:'“Ta thay Vân Đằng giữ đê, vậy mà lại không giữ được người ông ấy tin nhất ở bên mình…”'
   },
   ngacNhien:{
    thu:'“Ngươi đánh mạnh thật… Ta không thể coi thường ngươi nữa.”',
    lanh:'“Ngươi trụ chân chắc thật. Hiếm ai đứng vững trên mặt đê trơn thế này.”',
    thuong:'“Ngươi đánh hay đấy. Người ta khen ngươi từ hồi ở bến, hóa ra không quá lời.”',
    than:'“Ngươi đã mạnh tới mức này rồi sao… Nếu đứng cùng phía thì tốt biết mấy.”',
    dongMinh:'“Ta từng thấy Vân Đằng đánh, đòn vừa rồi của ngươi mạnh chẳng kém ông ấy.”'
   },
   biThuong:{
    thu:'“Ngươi chỉ làm ta bị thương nhẹ. Đê chưa vỡ thì ta chưa lùi.”',
    lanh:'“Đau đấy, nhưng ta vẫn đứng vững.”',
    thuong:'“Ngươi chém gọn đấy. Ta phải che chỗ đó kỹ hơn.”',
    than:'“Ngươi đánh không chút ngập ngừng… Được, ta biết ngươi đã quyết đánh thật rồi.”',
    dongMinh:'“Ta lại bị thương trên đê… lần này là do chính người ta từng tin ra tay.”'
   },
   sapThua:{
    thu:'“Khụ… Đóng cửa phụ lại… Đừng để dân bị thương vì trận này…”',
    lanh:'“Sức ta sắp hết rồi… Nhưng ta không giao chìa khóa đê đâu!”',
    thuong:'“Ta không cầm cự thêm được nữa… Ngươi mạnh hơn ta nhiều.”',
    than:'“Ngươi thắng rồi… Xin giữ lại lương thực cho đám trẻ trên đê.”',
    dongMinh:'“Ta giao lại con đê này… Xin đừng phụ lòng những người đã chết vì nó.”'
   },
   thang:{
    thu:'“Đưa kẻ này rời khỏi Mạt Thế Đê. Cấm bén mảng tới gần cửa nước.”',
    lanh:'“Con đê vẫn an toàn. Đi đi, đừng quay lại gây họa nữa.”',
    thuong:'“Dừng ở đây. Ta sẽ cử người băng vết thương cho ngươi.”',
    than:'“Ngươi thua rồi. Ngồi xuống nghỉ đi, rồi chúng ta nói chuyện tử tế.”',
    dongMinh:'“Xin lỗi vì phải ra tay. Khi nào bình tĩnh lại, ta vẫn coi ngươi là người một nhà.”'
   },
   thua:{
    thu:'“Ta thua rồi… Chỉ mong trời còn thương dân trên con đê này…”',
    lanh:'“Ngươi thắng… Làm ơn đừng mở cửa đê lúc nước đang lên…”',
    thuong:'“Ta hết sức rồi… Giờ có để cho dân được yên hay không thì tùy ngươi…”',
    than:'“Chăm sóc cho bà con giúp ta… Vân Đằng đã tin ngươi…”',
    dongMinh:'“Nếu có một người đủ sức thay ta giữ đê… có lẽ chính là ngươi…”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn tập đỡ đòn trước khi lên Khai Môn Đài à? Được, cứ đánh vào ta.”',
    '“Mặt đê trơn lắm, cẩn thận bước chân. Nào, mời ngươi đánh trước.”'
   ],
   tucGian:[
    '“Cẩn thận chút! Chỗ này gần dây cứu hộ của dân, đừng đánh văng đồ ra đó!”',
    '“Ngươi hơi quá tay rồi đấy! Ta sẽ đánh chậm lại một chút!”'
   ],
   xemThuong:[
    '“Đòn này ta vẫn đỡ được. Đánh mạnh thêm chút nữa đi.”',
    '“Ngươi thở hơi gấp, đánh lâu thế này sẽ đuối đấy.”'
   ],
   chocTuc:[
    '“Gió trên đê mạnh thế này, ngươi có giữ nổi thăng bằng không?”',
    '“Tới đi! Xem ngươi đẩy nổi ta lùi khỏi vạch đá này không!”'
   ],
   hoiHan:[
    '“Ta tính sai hướng gió nên trượt chân nửa bước. Hay lắm.”',
    '“Chậm một nhịp là bị ngươi ép sát ngay. Ta bất cẩn rồi.”'
   ],
   ngacNhien:[
    '“Vững thật! Ngươi đứng trên mặt đê ướt mà chẳng hề chao đảo.”',
    '“Ngươi đánh mạnh thật. Lên Khai Môn Đài chắc chắn sẽ cần đánh được như vậy.”'
   ],
   biThuong:[
    '“Ngươi đánh trúng vai ta rồi! Đau ra phết, lần sau ta phải che chỗ đó kỹ hơn.”',
    '“Đòn vừa rồi ta đỡ không nổi. Khá lắm!”'
   ],
   sapThua:[
    '“Tay ta mỏi rồi… Thêm một đợt nữa là ta chịu thua đấy.”',
    '“Ngươi ép sát quá, ta không còn chỗ xoay người nữa.”'
   ],
   thang:[
    '“Đủ rồi. Ngươi đánh rất tốt, chỉ cần giữ sức cho những trận kéo dài hơn.”',
    '“Ta thắng nhờ quen mặt đê thôi. Nghỉ uống bát nước nóng đã.”'
   ],
   thua:[
    '“Ta nhận thua. Ngươi đã đủ sức đánh trận lớn trên Khai Môn Đài rồi.”',
    '“Khá lắm! Thấy ngươi đánh được thế này, ta yên tâm hơn nhiều.”'
   ]
  }
 },

 vu_hung:{
  ma:'vu_hung',maGoc:'n30',ten:'Vũ Hùng',phe:'dong_te',
  tinhCach:'Cao thủ giữ đê của Đồng Tế Minh. Vạm vỡ, hào sảng, trọng nghĩa khí, che chở trẻ nhỏ và dân thường.',
  that:{
   mo:{
    thu:'“Đứng sau lưng ta đi, mấy đứa nhỏ! Còn ngươi, muốn hại dân lành thì bước lên đánh với Vũ Hùng này!”',
    lanh:'“Này! Chỗ này toàn đàn bà trẻ con lánh nạn. Muốn đánh nhau thì ra đây đánh với ta!”',
    thuong:'“Ta không rõ ngươi có chuyện gì, nhưng cầm vũ khí xông vào khu dân cư là sai rồi. Dừng tay lại!”',
    than:'“Cậu làm gì thế hả?! Có chuyện gì thì ngồi xuống nói, sao lại rút vũ khí ở đây?!”',
    dongMinh:'“Này anh bạn! Đừng làm ta thất vọng chứ! Nếu cậu thật sự theo phe chống bọn ta, ta không nhường đâu!”'
   },
   tucGian:{
    thu:'“Dám dọa trẻ con trên đê à?! Ta đập cho ngươi nhớ đời!”',
    lanh:'“Hèn hạ! Có giỏi thì nhằm vào ngực Vũ Hùng ta mà đánh!”',
    thuong:'“Đừng có làm càn nữa! Ở Mạt Thế Đê này ta không để ngươi làm hại ai đâu!”',
    than:'“Ta bắt đầu nổi nóng rồi đấy! Đừng vì một phút bực mình mà quay sang đánh anh em!”',
    dongMinh:'“Cậu quên hồi ngoài bãi cát hai ta đỡ đòn cho nhau rồi sao?!”'
   },
   xemThuong:{
    thu:'“Người thì nhỏ thó mà hung hăng quá nhỉ! Đánh thế này còn chẳng làm ta đau!”',
    lanh:'“Nhát đánh yếu ớt thế kia mà đòi dọa ai? Về ăn thêm cơm đi!”',
    thuong:'“Cố lên chút nữa! Đánh nhẹ thế này thì ta đỡ bằng một tay cũng được!”',
    than:'“Hôm nay cậu đánh nhẹ tay lắm. Chắc chính cậu cũng biết mình đang làm chuyện sai!”',
    dongMinh:'“Cậu không muốn đánh thật thì cất vũ khí đi! Đừng đánh nửa vời thế!”'
   },
   chocTuc:{
    thu:'“Tới đây! Một mình Vũ Hùng ta đủ chắn hết đòn của ngươi!”',
    lanh:'“Đừng có lấm lét nhìn sang phía dân thường! Đối thủ của ngươi đứng ngay đây!”',
    thuong:'“Nào, thử xem ngươi có đẩy được ta lùi một bước không!”',
    than:'“Đánh đi! Đánh xong một trận cho tỉnh cái đầu ra!”',
    dongMinh:'“Hồi trước cậu đánh quái oai phong lắm mà, sao giờ quay sang bắt nạt người nhà?!”'
   },
   hoiHan:{
    thu:'“Chà… Ta mải che cho đám nhỏ mà quên che sườn!”',
    lanh:'“Bất cẩn quá… Ta không ngờ ngươi ra đòn hiểm đến thế!”',
    thuong:'“Ta lớn xác nên xoay trở chậm một nhịp. Đáng đời!”',
    than:'“Đau lòng thật… Ta chưa bao giờ muốn đánh nhau với cậu.”',
    dongMinh:'“Giá mà ta cản cậu lại từ trước khi chuyện đi xa thế này…”'
   },
   ngacNhien:{
    thu:'“Ối! Khỏe gớm! Đẩy được ta lùi nửa bước luôn à?!”',
    lanh:'“Chà, ngươi đánh mạnh đấy! Ta phải đứng vững hơn mới đỡ được!”',
    thuong:'“Hay lắm! Cú vừa rồi đập trúng ngực làm ta suýt hụt hơi!”',
    than:'“Cậu mạnh lên nhiều quá! Hồi mới gặp đâu có nặng tay thế này!”',
    dongMinh:'“Ta nhớ cậu đánh thế này hồi hai ta còn đánh chung! Đòn vẫn hiểm như trước!”'
   },
   biThuong:{
    thu:'“Hừ! Chảy chút máu chẳng nhằm nhò gì! Ta vẫn chắn kín lối này!”',
    lanh:'“Đau thật đấy! Nhưng ngươi đừng mơ qua được Vũ Hùng này!”',
    thuong:'“Trúng rồi! Khá đau, nhưng ta chịu được!”',
    than:'“Rát quá cậu ơi… Đánh thật không nể nang chút nào luôn à!”',
    dongMinh:'“Cậu chém sâu đấy… Nhưng ta buồn hơn vì chính cậu ra tay.”'
   },
   sapThua:{
    thu:'“Khụ… Ta sắp không đứng nổi rồi… Mấy đứa nhỏ, chạy về phía Tạ Hải mau!”',
    lanh:'“Hộc… Ta sắp hết hơi rồi… Nhưng ta không ngã trước mặt bà con đâu!”',
    thuong:'“Ngươi đánh mạnh quá… Ta hết sức nâng khiên rồi!”',
    than:'“Dừng được rồi cậu ơi… Ta thua rồi, đừng làm hại ai ở đây nhé…”',
    dongMinh:'“Cậu thắng rồi… Làm ơn nhớ lấy lời thề bảo vệ dân thường…”'
   },
   thang:{
    thu:'“Xong! Cút khỏi khu dân cư ngay, lần sau ta không nương tay đâu!”',
    lanh:'“Thấy chưa? Đừng có tới Mạt Thế Đê gây chuyện!”',
    thuong:'“Đứng dậy đi, ta kéo lên. Lần sau nói chuyện đàng hoàng, đừng động thủ.”',
    than:'“Thôi, nằm nghỉ một lát cho hạ hỏa đi. Lát nữa ra ăn bát cháo nóng với anh em.”',
    dongMinh:'“Ta chỉ giữ cậu lại thôi. Quên chuyện hôm nay đi, anh em mình vẫn là anh em.”'
   },
   thua:{
    thu:'“Khụ… Ta không giữ nổi nữa… Mọi người… mau chạy đi…”',
    lanh:'“Mạnh thật… Vũ Hùng ta nhận thua…”',
    thuong:'“Ngươi thắng rồi… Xin đừng động vào đám trẻ…”',
    than:'“Cậu… mạnh hơn ta nhiều rồi… Nhớ lo cho bà con nhé…”',
    dongMinh:'“Ha… Cậu thắng đàng hoàng… Ta chỉ tiếc đây không phải trận đấu tập…”'
   }
  },
  thachDau:{
   mo:[
    '“Ha ha! Muốn đọ sức với Vũ Hùng này à? Nhào vô, ta không chạy đâu!”',
    '“Đánh thoải mái đi! Trẻ con đang đứng xem kia kìa, đừng làm mất mặt nhau nhé!”'
   ],
   tucGian:[
    '“Này! Đánh thật lực vào! Cậu nương tay thế kia bọn nhỏ cười cho đấy!”',
    '“Ối, đánh vào ống chân à?! Chơi hiểm thế thì ta cũng hết nể nhé!”'
   ],
   xemThuong:[
    '“Ha ha, cậu đẩy mà ta vẫn đứng nguyên chỗ cũ này! Đẩy mạnh nữa xem nào!”',
    '“Chưa xi nhê gì đâu! Gồng vai lên mà đánh!”'
   ],
   chocTuc:[
    '“Lùi nữa là chạm hàng rào rồi đấy! Xông lên đây!”',
    '“Thở dốc rồi à? Ta còn chưa đổ giọt mồ hôi nào đây này!”'
   ],
   hoiHan:[
    '“Ui chao, mải khoe sức nên ăn ngay một cú vào sườn!”',
    '“Ta quên mất cậu nhanh chân hơn ta! Thế là ta ăn đòn rồi!”'
   ],
   ngacNhien:[
    '“Ối giời ơi! Cú vừa rồi làm ta lùi hẳn hai bước! Khỏe thật!”',
    '“Hoan hô! Đòn đẹp quá, cả bọn nhỏ cũng vỗ tay kia kìa!”'
   ],
   biThuong:[
    '“Cậu đánh mạnh quá! Đỏ ửng cả vai ta rồi đây này!”',
    '“Đánh đau phết đấy! Tới lượt ta nhé!”'
   ],
   sapThua:[
    '“Hộc… Hộc… Khỏe như trâu ấy! Ta sắp hết hơi thật rồi!”',
    '“Một chiêu cuối đi! Ta gồng hết sức đón đấy!”'
   ],
   thang:[
    '“Ha ha ha! Ta vẫn còn khỏe lắm! Lại đây, ta đãi bát cháo thịt cho lại sức!”',
    '“Đánh vui quá! Hôm nào rảnh lại ra đê đấu tiếp nhé!”'
   ],
   thua:[
    '“Thôi ta giơ tay chịu thua! Cậu đánh giỏi thật, ta thích trận này lắm!”',
    '“Ha ha, thua rồi! Tối nay ta đãi cậu một bữa no nê!”'
   ]
  }
 },

 dinh_vu:{
  ma:'dinh_vu',maGoc:'n2',ten:'Đỉnh Vũ',phe:'tu_do',
  tinhCach:'Kẻ bỏ Liệp Hồn Đường. Lỳ lợm, đa nghi, ăn nói cộc lốc, biết rõ thủ đoạn phe cũ, ghét mắc nợ ai.',
  that:{
   mo:{
    thu:'“Mày dẫn người của Liệp Hồn Đường tới à? Tốt, tao kéo mày xuống mồ cùng luôn!”',
    lanh:'“Đừng tới gần! Tao không biết mày thuộc phe nào, rút vũ khí là tao chém trước!”',
    thuong:'“Tránh đường đi. Tao không thích đánh nhau vô cớ, nhưng chặn lối thì đừng trách.”',
    than:'“Tao tưởng mày khác đám kia… Hóa ra cuối cùng mày cũng quay sang đánh tao à?”',
    dongMinh:'“Hồi ở Tang Trạch tao tin mày sẽ không bỏ tao lại. Giờ mày lại bán đứng tao sao?!”'
   },
   tucGian:{
    thu:'“Đồ chó săn của Cừu Liệt! Tao thà chết chứ không về lại Liệp Hồn Đường!”',
    lanh:'“Cút ra! Đừng có nhìn tao như nhìn món tiền thưởng!”',
    thuong:'“Mày thích kiếm chuyện lắm à?! Được, tao cho mày xem hồi ở Liệp Hồn Đường tao đánh thế nào!”',
    than:'“Im đi! Đừng có nói hai chữ ‘bất đắc dĩ’ trước mặt tao!”',
    dongMinh:'“Tao hận nhất trên đời là bị người mình tin bán đứng! Lên đây!”'
   },
   xemThuong:{
    thu:'“Đánh kiểu này mà đòi đi săn kẻ đào ngũ à? Liệp Hồn Đường hết người rồi sao?”',
    lanh:'“Mày vung vũ khí lên là ai cũng biết mày định đánh đâu. Ở trại cũ, đánh thế này là chết từ đêm đầu.”',
    thuong:'“Mày đánh chậm quá! Tao quen né đòn của lũ thích khách rồi, mấy nhát này ăn thua gì.”',
    than:'“Hồi trước mày đánh gọn hơn nhiều. Hôm nay chột dạ nên không dám đánh mạnh à?”',
    dongMinh:'“Tao biết hết thói quen ra đòn của mày. Đừng hòng đánh lén được tao.”'
   },
   chocTuc:{
    thu:'“Cừu Liệt treo thưởng mấy trăm vàng cho cái đầu tao? Đủ mua quan tài cho mày không?”',
    lanh:'“Lại đây! Coi chừng dưới chân, tao quen đánh bẩn kiểu Liệp Hồn Đường đấy!”',
    thuong:'“Chỉ có thế thôi à? Thế thì để tao đi cho đỡ mất thời gian.”',
    than:'“Mày cứ việc giao tao ra lấy tiền thưởng. Nhưng trước hết lấy được mạng tao đã!”',
    dongMinh:'“Đánh mạnh vào! Mày đừng có nương tay rồi bắt tao mang ơn!”'
   },
   hoiHan:{
    thu:'“Chết tiệt… Đáng lẽ đêm qua tao phải dời chỗ trốn sớm hơn.”',
    lanh:'“Tao sơ suất rồi… Mày dồn tao vào góc không còn lối chạy nữa.”',
    thuong:'“Đánh một trận chẳng được xu nào mà lại dính đòn… Ngu thật.”',
    than:'“Biết thế ngày ở Tang Trạch tao đã tự chạy một mình, khỏi nhờ vả ai.”',
    dongMinh:'“Tao thề không tin ai nữa sau khi bỏ Liệp Hồn Đường… Vậy mà lại tin mày.”'
   },
   ngacNhien:{
    thu:'“Khá đấy… Mày không phải lính quèn!”',
    lanh:'“Né được cú đánh hiểm đó? Mày cũng từng lăn lộn không ít nhỉ.”',
    thuong:'“Ồ! Mày đánh giỏi hơn tao tưởng. Lần này tao khó thoát rồi.”',
    than:'“Mày mạnh lên nhanh thật… Khác hẳn hồi mới gặp ở đầm.”',
    dongMinh:'“Đòn ấy… mày tự nghĩ ra để chặn cách đánh của tao à? Ghê thật.”'
   },
   biThuong:{
    thu:'“Hừ! Sẹo trên người tao đếm không xuể rồi, thêm một vết có sá gì!”',
    lanh:'“Rát đấy! Nhưng mày chưa hạ nổi tao đâu!”',
    thuong:'“Mày đánh trúng rồi… Cũng đau phết.”',
    than:'“Máu tao đổ rồi đấy, vừa lòng mày chưa?!”',
    dongMinh:'“Đau thật… Nhát này tao trả lại mày đủ!”'
   },
   sapThua:{
    thu:'“Khụ… Đừng hòng bắt sống tao về nộp cho Cừu Liệt! Giết luôn đi!”',
    lanh:'“Tao hết đường chạy rồi… Nhưng tao còn đánh được một đòn nữa!”',
    thuong:'“Thôi… Mệt rồi… Mày muốn gì thì nói nhanh lên.”',
    than:'“Mày thắng rồi… Coi như tao trả xong món nợ cũ ở Tang Trạch.”',
    dongMinh:'“Chém nốt đi… Ít ra chết ở đây còn hơn bị lôi về trại.”'
   },
   thang:{
    thu:'“Nằm yên đấy! Về nhắn Cừu Liệt là đầu Đỉnh Vũ này không dễ lấy đâu!”',
    lanh:'“Tao đi đây. Đừng có bám theo nữa, lần sau tao không chừa mạng đâu.”',
    thuong:'“Xong. Tao không lấy đồ của mày, chỉ cần mày tránh đường.”',
    than:'“Coi như huề. Từ giờ đường ai nấy đi, không ai nợ ai.”',
    dongMinh:'“Tao không giết mày. Nhưng đừng bao giờ xuất hiện trước mặt tao nữa.”'
   },
   thua:{
    thu:'“Hừ… Cuối cùng vẫn không thoát nổi… Chết nhanh thế này cũng được…”',
    lanh:'“Tao thua… Muốn giết thì cứ giết đi…”',
    thuong:'“Đen thật… Trốn được cả Liệp Hồn Đường mà lại gục ở đây…”',
    than:'“Mày… coi chừng Cừu Liệt… Hắn không tha cho ai biết chuyện của Liệp Hồn Đường đâu…”',
    dongMinh:'“Hóa ra… tao cứ đi một mình thì đã không bị ai bán đứng…”'
   }
  },
  thachDau:{
   mo:[
    '“Tập đánh với kẻ từng ở Liệp Hồn Đường à? Được, tao không đánh kiểu quân tử đâu, liệu mà đỡ.”',
    '“Muốn học cách né mấy đòn bẩn của Liệp Hồn Đường thì đứng vào đây.”'
   ],
   tucGian:[
    '“Này! Đấu tập thôi mà mày bổ mạnh thế, định cho tao gãy tay à?!”',
    '“Bớt hăng lại chút! Tao cũng đánh thật tay bây giờ!”'
   ],
   xemThuong:[
    '“Hở sườn rồi! Gặp thích khách Liệp Hồn Đường là mày ăn một dao vào đó ngay.”',
    '“Đòn thẳng quá, dễ bị gạt lắm.”'
   ],
   chocTuc:[
    '“Nhanh lên chút nữa! Đứng ỳ ra thế thì trốn thế quái nào được khi bị vây?”',
    '“Tao giả vờ trượt chân đấy, thế mà mày cũng mắc lừa!”'
   ],
   hoiHan:[
    '“Chết cha, tao lại dùng mẹo cũ nên mày đoán được rồi!”',
    '“Tao quen lùi xa quá nên đứng không vững rồi.”'
   ],
   ngacNhien:[
    '“Ồ! Bắt được đòn đánh lén của tao rồi à? Khá đấy!”',
    '“Phản xạ nhanh thật! Kiểu này bọn Ảnh Thất gặp mày cũng phải ngán.”'
   ],
   biThuong:[
    '“Ui da! Trúng ngay cẳng tay, tê rần luôn!”',
    '“Đau phết đấy! Mày không biết nương tay là gì à?”'
   ],
   sapThua:[
    '“Thôi thôi, hết mẹo rồi! Thêm cú nữa là tao nằm đất!”',
    '“Mày ép sát quá, tao không kịp trở tay nữa rồi!”'
   ],
   thang:[
    '“Đấy, thấy chiêu bẩn lợi hại chưa? Lần sau gặp Liệp Hồn Đường nhớ che sườn trái cho kỹ.”',
    '“Tao thắng nhé. Coi như tao trả bớt một phần công mày cứu tao.”'
   ],
   thua:[
    '“Tao chịu thua! Mày đánh rát quá, mấy chiêu vặt của tao vô dụng rồi.”',
    '“Khá lắm. Mày mạnh thế này, tao đi chung cũng đỡ lo mất mạng.”'
   ]
  }
 }
}

// ───────── Hàm tra cứu & chọn thoại (giao diện công khai cho trận đấu và hệ ba phe) ─────────
const thoaiQuanHeMap={
 thu:'thu','thù':'thu','thù địch':'thu',
 lanh:'lanh','lạnh':'lanh','không ưa':'lanh',
 thuong:'thuong','thường':'thuong','bình thường':'thuong',
 than:'than','thân':'than','thân thiện':'than',
 dongminh:'dongMinh','đồng minh':'dongMinh','dong_minh':'dongMinh'
}
const thoaiQuanHeThuTu=['thu','lanh','thuong','than','dongMinh']

function chuanHoaMaNpc(ma){
 if(!ma)return ''
 const k=String(ma).trim()
 return thoaiPhe[k]?k:(thoaiPheAlias[k]||k)
}

function chuanHoaQuanHe(quanHe){
 if(typeof quanHe==='number'&&Number.isFinite(quanHe)){
  const i=quanHe<0?Math.max(0,Math.min(4,Math.round(quanHe)+2)):Math.max(0,Math.min(4,Math.round(quanHe)))
  return thoaiQuanHeThuTu[i]
 }
 if(!quanHe)return 'thuong'
 const k=String(quanHe).trim().toLowerCase()
 return thoaiQuanHeMap[k]||'thuong'
}

function _chonTrongRo(ro,tuyChon){
 if(!Array.isArray(ro)||!ro.length)return ''
 const daDung=tuyChon?.daDung
 const rng=tuyChon?.ngauNhien||Math.random
 const con=daDung?ro.filter(c=>Array.isArray(daDung)?!daDung.includes(c):daDung instanceof Set?!daDung.has(c):!daDung[c]):ro
 const ds=con.length?con:ro
 const chon=tuyChon?.uuTienDau?ds[0]:ds[Math.floor(rng()*ds.length)]
 if(daDung&&chon){
  if(Array.isArray(daDung))daDung.push(chon)
  else if(daDung instanceof Set)daDung.add(chon)
  else daDung[chon]=true
 }
 return chon
}

/**
 * Chọn câu thoại cho trùm (b0–b27) theo tình huống.
 * @param {string} id - Mã trùm ('b0'..'b27')
 * @param {string} tinhHuong - 'mo'|'trung'|'ne'|'taThap'|'duoi50'|'duoi20'|'thang'|'chet'|'gapLaiThang'|'gapLaiThua'
 * @param {object} [tuyChon] - { daDung?: Object|Set|Array, ngauNhien?: ()=>number, uuTienDau?: boolean }
 * @returns {string}
 */
function chonThoaiTrum(id,tuyChonHoacTinhHuong,tuyChon){
 const tinhHuong=tuyChonHoacTinhHuong
 const bo=thoaiTrum[id]?.loi
 if(!bo)return ''
 const ro=bo[tinhHuong]
 return _chonTrongRo(ro,tuyChon)
}

/**
 * Chọn câu thoại trận cho 12 NPC mạnh ba phe & Đỉnh Vũ.
 * @param {string} maNpc - Mã NPC ('cuu_liet','sat_ba','anh_that','thiet_lang','kim_bat_nuong','hac_tieu','van_dang','han_dao','loi_chan','ta_hai','vu_hung','dinh_vu') hoặc mã gốc ('b11','n6','n14','n22','n24','n30','n2')
 * @param {string} tinhHuong - 'tucGian'|'xemThuong'|'chocTuc'|'hoiHan'|'ngacNhien'|'mo'|'biThuong'|'sapThua'|'thang'|'thua'
 * @param {string|number} [quanHe='thuong'] - 'thu'|'lanh'|'thuong'|'than'|'dongMinh' (hoặc 'Thù'|'Lạnh'|'Thường'|'Thân'|'Đồng minh' hoặc số 0..4 / -2..2)
 * @param {object} [tuyChon] - { cheDo?: 'that'|'thachDau', daDung?: Object|Set|Array, ngauNhien?: ()=>number, uuTienDau?: boolean }
 * @returns {string}
 */
function chonThoaiPhe(maNpc,tinhHuong,quanHe='thuong',tuyChon={}){
 const ma=chuanHoaMaNpc(maNpc)
 const npc=thoaiPhe[ma]
 if(!npc)return ''
 const cheDo=tuyChon?.cheDo==='thachDau'?'thachDau':'that'
 const qh=chuanHoaQuanHe(quanHe)
 const kho=npc[cheDo]||npc.that
 const muc=kho?.[tinhHuong]??npc.that?.[tinhHuong]
 if(!muc)return ''
 if(Array.isArray(muc))return _chonTrongRo(muc,tuyChon)
 if(typeof muc==='string')return _chonTrongRo([muc],tuyChon)
 if(typeof muc==='object'){
  const giaTri=muc[qh]??muc.thuong
  const ro=Array.isArray(giaTri)?giaTri:(giaTri?[giaTri]:[])
  return _chonTrongRo(ro,tuyChon)
 }
 return ''
}


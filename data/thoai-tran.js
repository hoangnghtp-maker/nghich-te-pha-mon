// Thoại trận của 28 trùm (b0–b27) và 12 NPC mạnh ba phe + hàm chọn câu theo tình huống & quan hệ.
// Lời kể giữ ngôi thứ nhất "ta"; thoại nói ra trong ngoặc kép dùng xưng hô theo nhân vật.

const thoaiTrum={
 b0:{
  ten:'Đồng Ngưu',noi:'Thiết Miêu Than',tinhCach:'Thú đồng rỗng nặng nề, canh bãi neo gãy, đáp bằng tiếng đồng và đất nứt.',
  loi:{
   mo:[
    'Bốn móng đồng giẫm lún bờ bùn Thiết Miêu Than. Bụng Đồng Ngưu rền lên một hồi trầm đục như chuông gãy.',
    'Sợi xích neo đứt lê dài sau chân Đồng Ngưu. Nó hạ sừng, hơi nóng phả ra từ hai lỗ mũi đồng.'
   ],
   trung:[
    'Tiếng đồng rạn vang cả hai bờ.',
    'Mảng rỉ xanh bật tung khỏi vai nó. Đồng Ngưu lắc đầu, cặp sừng rung lên ken két.'
   ],
   ne:[
    'Một bên sừng hất tung bùn đất.',
    'Nó nghiêng khối thân nặng như neo thuyền, đòn của ta chỉ trượt trên lớp đồng dày.'
   ],
   taThap:[
    'Đồng Ngưu cào móng xuống bùn, từng vòng sóng đục dồn về phía đôi chân đang run của ta.',
    'Tiếng gõ trong bụng nó dồn dập hơn. Nó hạ đầu thấp hẳn xuống, chờ ta khuỵu gối.'
   ],
   duoi50:[
    'Vết nứt chạy dọc ngực Đồng Ngưu, để lộ thứ ánh đỏ đục đang sôi bên trong.',
    'Nó rống một tiếng rỗng tuếch làm mặt nước Thiết Miêu Than dậy sóng.'
   ],
   duoi20:[
    'Một bên sừng Đồng Ngưu đã gãy nửa, nhưng bốn chân nó vẫn ghì chặt bãi bùn không lùi một tấc.',
    'Tiếng gõ trong bụng nó loạn nhịp, mỗi bước húc tới đều rải lại những mảnh đồng vụn.'
   ],
   thang:[
    'Cặp sừng đồng hất ta văng xuống mép nước. Tiếng móng nó giẫm lên xích neo xa dần rồi tắt.',
    'Đồng Ngưu đứng chắn trên bãi Thiết Miêu Than, hít một hơi dài giữa mùi bùn và máu.'
   ],
   chet:[
    'Đồng Ngưu quỵ xuống. Trong bụng nó, tiếng gõ cửa vẫn còn.',
    'Khối đồng đổ ập xuống bãi lầy, bùn bắn tung tóe. Cái chuông rỗng trong ngực nó im bặt.'
   ],
   gapLaiThang:[
    'Đồng Ngưu đứng ngay chỗ cũ bên neo gãy. Vệt máu khô từ lần trước vẫn còn đóng vảy trên mũi sừng nó.',
    'Vừa thấy ta bước ra bãi bùn, nó lập tức giậm móng ba cái như nhận ra kẻ từng ngã dưới chân mình.'
   ],
   gapLaiThua:[
    'Lớp đồng mới vá chằng chịt trên vai Đồng Ngưu. Nó gầm thấp hơn trước, mắt đỏ găm thẳng vào ta.',
    'Đồng Ngưu không lao bừa như lần đầu; nó ghì chặt móng xuống bùn Thiết Miêu Than, đề phòng từng bước của ta.'
   ]
  }
 },
 b1:{
  ten:'Hư Linh Ngư Lão',noi:'Tang Trạch',tinhCach:'Lão câu cá chết đuối, cay nghiệt, gọi ta là tiểu tử, xưng lão phu.',
  loi:{
   mo:[
    '“Lại thêm một con cá tự bơi vào đầm Tang Trạch. Tiểu tử, cắn câu của lão phu đi!”',
    '“Nước đầm này lạnh lắm. Ngươi đứng trên bờ làm gì, xuống dưới với lão phu cho có bạn!”'
   ],
   trung:[
    '“Tiểu tử! Dám đả thương lão phu!”',
    '“Hừ, vảy cá chưa sạch mà dám đánh đau lão phu thế này sao?”'
   ],
   ne:[
    '“Ha ha! Đến vạt áo lão phu ngươi còn chẳng chạm được!”',
    '“Trượt rồi, tiểu tử! Câu cá trên đầm này, lão phu nhanh tay hơn ngươi nhiều!”'
   ],
   taThap:[
    '“Thở không ra hơi rồi kìa! Giống hệt mấy đứa chìm thuyền đêm ấy!”',
    '“Cứ vùng vẫy đi, tiểu tử. Cá càng mệt, lão phu kéo lên càng nhàn!”'
   ],
   duoi50:[
    '“Khá lắm… Lâu rồi mới có con cá kéo căng dây câu của lão phu đến thế!”',
    '“Đừng tưởng chém rách áo tơi là thắng được lão phu! Cả cái đầm này là lưới của ta!”'
   ],
   duoi20:[
    '“Khốn kiếp… Tay lão phu cứng lại rồi! Nước đầm sao hôm nay lạnh thế này!”',
    '“Tiểu tử, ngươi muốn chặt đứt cần câu của lão phu thật sao?”'
   ],
   thang:[
    '“Xuống đáy đầm đi, tiểu tử! Ở dưới đó không còn gió lạnh nữa đâu!”',
    '“Lão phu đã bảo mà, cá non đừng có bơi vào Tang Trạch!”'
   ],
   chet:[
    '“Kéo ta lên với… Dưới này lạnh lắm.”',
    '“Cần gãy rồi… Hôm nay không câu được gì nữa…”'
   ],
   gapLaiThang:[
    '“Ồ, con cá sổng lưới hôm trước lại quay về nộp mạng à?”',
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
    'Mặt nước Triều Khẩu phồng lên rồi tách đôi. Cái lưng đen bóng đầy sẹo neo của Á Kình trồi lên chắn kín cửa sông.',
    'Một đợt sóng tanh ập vào bãi Ngư Cốt. Á Kình há rộng hàm, giữa kẽ răng còn mắc mảnh ván thuyền vỡ.'
   ],
   trung:[
    'Một vòi máu đen phun lên từ lưng Á Kình.',
    'Con kình quẫy mạnh làm sóng đục dội ngược lên bờ, chỗ bị chém sủi bọt đỏ sẫm.'
   ],
   ne:[
    'Mặt nước khép lại trên cái lưng khổng lồ.',
    'Á Kình lượn một vòng dưới dòng xiết, đòn của ta chỉ chém vào bọt sóng trắng xóa.'
   ],
   taThap:[
    'Á Kình lượn vòng hẹp dần quanh bãi cạn, chiếc vây lưng xẻ nước như lưỡi đao chờ khoảnh khắc ta hụt chân.',
    'Hơi thở tanh nồng từ miệng nó phả thẳng vào mặt ta, kéo theo dòng nước xoáy dưới gót chân.'
   ],
   duoi50:[
    'Á Kình đập đuôi xuống cửa sông, từng đợt sóng đen tràn qua bãi Ngư Cốt, dâng ngập mắt cá chân ta.',
    'Hai mắt đục ngầu của nó xoay hẳn về phía ta, tiếng rít trầm rung cả mặt nước.'
   ],
   duoi20:[
    'Máu đen loang kín một góc Triều Khẩu. Á Kình lảo đảo nổi nghiêng nhưng vẫn lao hàm tới cắn xé.',
    'Hơi thở của nó khò khè như gió lùa qua khoang thuyền vỡ, mỗi cú quật đuôi đều như dốc nốt sức tàn.'
   ],
   thang:[
    'Cái đuôi khổng lồ quật ta chìm xuống dòng nước đục. Trên đầu, bóng Á Kình lướt qua che kín mặt trời.',
    'Nước Triều Khẩu khép lại. Con kình lặn xuống đáy sâu, mang theo thêm một mảnh đồ vỡ.'
   ],
   chet:[
    'Á Kình dạt vào bờ. Từ miệng nó trôi ra một chiếc hài thêu.',
    'Cái thân đồ sộ mắc cạn trên bãi Ngư Cốt, hơi thở cuối cùng đẩy lên một cột bọt đục rồi tan hẳn.'
   ],
   gapLaiThang:[
    'Á Kình trồi lên từ đúng xoáy nước cũ, chiếc vây lưng quét qua chỗ ta từng bị nó hất xuống sông.',
    'Mặt nước Triều Khẩu sủi bọt. Con kình nhận ra mùi máu quen, há hàm lao thẳng vào bờ.'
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
    'Đáy Khô Tỉnh rung lên. Trùng Hậu bò ra khỏi hốc đá ẩm, cái bụng phồng lớn kéo theo hàng trăm tiếng rít li ti.',
    'Mùi chua gắt bốc lên từ miệng giếng khô. Trùng Hậu dựng hai càng trước, che kín đám trứng trắng đục sau lưng.'
   ],
   trung:[
    'Hàng trăm tiếng rít nhỏ đáp lại tiếng rít của mẹ.',
    'Vỏ giáp trên lưng nó nứt toác, dịch vàng rỉ ra nóng rát trên nền đá.'
   ],
   ne:[
    'Trùng Hậu co bụng, giấu bầy con vào kẽ đá.',
    'Tám chân nó bám ngược lên vách giếng, né gọn nhát đánh của ta rồi lại sà xuống.'
   ],
   taThap:[
    'Đám trùng con bò kín quanh mũi giày ta, còn Trùng Hậu chĩa thẳng chiếc ngòi cong xuống ngực ta.',
    'Tiếng rít dưới đáy giếng vang dội, nó cảm được mùi máu ta đang rỉ và ép sát hơn từng bước.'
   ],
   duoi50:[
    'Trùng Hậu gào lên một tiếng chói tai; từ các kẽ nứt quanh Khô Tỉnh, bầy trùng nhỏ túa ra dày đặc.',
    'Cái bụng căng phồng của nó đập mạnh xuống nền đá, làm rung chuyển cả miệng giếng.'
   ],
   duoi20:[
    'Nửa số chân bên trái của nó đã gãy, nhưng Trùng Hậu vẫn lê thân chắn trước ổ trứng không chịu lùi.',
    'Dịch vàng chảy thành vũng quanh nó, hai càng run bần bật mà vẫn giơ cao giữ thế.'
   ],
   thang:[
    'Ngòi độc ghim xuống, chân tay ta cứng đờ. Trong bóng tối Khô Tỉnh, tiếng bò lổm ngổm tràn lại gần.',
    'Trùng Hậu kéo ta về phía hốc đá sâu, đám trứng dưới bụng nó khẽ rung lên.'
   ],
   chet:[
    'Trùng Hậu cuộn mình quanh ổ. Đám trứng dưới bụng nó nguội dần.',
    'Hai càng nó buông thõng trên nền đá Khô Tỉnh. Bầy trùng nhỏ tản loạn rồi im bặt.'
   ],
   gapLaiThang:[
    'Trùng Hậu nhô đầu khỏi miệng hốc, hai râu dài rung lên khi đánh hơi thấy kẻ từng gục dưới đáy giếng.',
    'Đám trùng quanh ổ rít rộ lên. Con mẹ bò thẳng tới, tự tin như đón mồi cũ quay về.'
   ],
   gapLaiThua:[
    'Ổ trứng mới được giấu sâu hơn vào vách đá Khô Tỉnh. Vừa thấy ta, Trùng Hậu lập tức dựng ngòi thủ thế.',
    'Trên mai nó còn vết nứt cũ. Lần này nó không để ta áp sát dễ dàng nữa.'
   ]
  }
 },
 b4:{
  ten:'Manh Kỵ Sĩ',noi:'Cẩm Lĩnh',tinhCach:'Kiếm sĩ mù canh đèo cát Cẩm Lĩnh, nghe tiếng bước chân mà chém, kiêu hãnh và cô độc.',
  loi:{
   mo:[
    '“Bước chân nặng, hơi thở gấp… Kẻ nào dám đi ngang kỳ trụ Cẩm Lĩnh của ta?”',
    '“Rút vũ khí đi. Để ta nghe xem thép của ngươi có xứng chạm vào kiếm ta không.”'
   ],
   trung:[
    '“Hay! Cuối cùng cũng có kẻ buộc ta phải rút kiếm!”',
    '“Đường đánh gọn đấy! Ngươi không chỉ biết chạy loanh quanh trên cát!”'
   ],
   ne:[
    '“Hừ, chân trái giẫm cát ầm ầm, còn muốn đánh lén ta?”',
    '“Gió Cẩm Lĩnh mang tiếng áo ngươi tới tai ta từ nửa nhịp trước rồi!”'
   ],
   taThap:[
    '“Tiếng tim ngươi đập loạn lắm rồi. Thêm một kiếm nữa là xong.”',
    '“Máu nhỏ xuống cát nghe rõ mồn một. Ngươi còn đứng nổi mấy nhịp?”'
   ],
   duoi50:[
    '“Tốt! Đã bao năm trên đèo này chưa ai ép ta phải nghe kỹ từng nhịp thở như thế!”',
    '“Lưỡi kiếm ta nóng lên rồi. Đừng để ta thất vọng, kẻ lạ mặt!”'
   ],
   duoi20:[
    '“Khá lắm… Tai ta ù đi rồi, nhưng mũi kiếm này vẫn còn tìm được ngực ngươi!”',
    '“Nếu hôm nay ta ngã trên Cẩm Lĩnh, ít nhất cũng là dưới tay một kẻ biết đánh!”'
   ],
   thang:[
    '“Yên lặng rồi. Lại chỉ còn tiếng gió cát trên đèo.”',
    '“Bước chân ngươi dừng hẳn rồi à? Đáng tiếc, ta tưởng ngươi cầm cự được lâu hơn.”'
   ],
   chet:[
    '“Cho ta hỏi… ngoài kia đã sáng chưa?”',
    '“Kiếm gãy… tai cũng hết nghe tiếng gió rồi. Tốt…”'
   ],
   gapLaiThang:[
    '“Tiếng bước chân này ta nhớ. Kẻ bại trận lần trước, ngươi lại mang cổ tới đèo Cẩm Lĩnh à?”',
    '“Vẫn là nhịp thở ấy, nhưng vững hơn trước một chút. Nào, thử lại xem!”'
   ],
   gapLaiThua:[
    '“Ngươi quay lại rồi. Tiếng vũ khí của ngươi, ta chưa từng quên một âm nào.”',
    '“Lần trước ta thua nửa bước trên cát. Hôm nay, hãy để kiếm ta trả lời lại!”'
   ]
  }
 },
 b5:{
  ten:'Hoàng Sa Nữ Đế',noi:'Hoàng Sa Điện',tinhCach:'Nữ đế sa mạc ngạo mạn, xưng trẫm, gọi ta là phản tặc; sâu bên trong vẫn vương vấn chuyện giếng nước cho dân.',
  loi:{
   mo:[
    '“Kẻ hèn mọn nào dám mang giày dính bụi bước lên bậc đá Hoàng Sa Điện của trẫm?”',
    '“Quỳ xuống trước thạch tọa! Ngoài trẫm ra, không ai có quyền định đoạt một giọt nước ở sa mạc này!”'
   ],
   trung:[
    '“Phản tặc! Một giọt máu của trẫm, ngươi đem mấy cái đầu ra đền?”',
    '“To gan! Dám chém vào long bào của trẫm ngay trong chính điện!”'
   ],
   ne:[
    '“Cát vàng vạn dặm đều là tai mắt của trẫm!”',
    '“Chút võ nghệ tầm thường ấy cũng đòi chạm tới long thể sao?”'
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
    '“Không thể nào… Vương triều của trẫm… giếng nước của trẫm không thể cạn trước mặt một tên vô danh!”',
    '“Cát không còn nghe lệnh trẫm nữa sao? Đừng hòng cướp ngai của ta!”'
   ],
   thang:[
    '“Quét xác kẻ phản nghịch này ra ngoài điện. Đừng làm bẩn bậc đá của trẫm.”',
    '“Cả sa mạc này đều phải cúi đầu. Ngươi cũng không ngoại lệ.”'
   ],
   chet:[
    '“Mở giếng đi. Để bọn trẻ uống trước.”',
    '“Thạch tọa lạnh quá… Sa mạc cuối cùng cũng có mưa rồi sao?”'
   ],
   gapLaiThang:[
    '“Phản tặc chưa chết hẳn à? Còn dám bò lại Hoàng Sa Điện để trẫm ban chết lần nữa?”',
    '“Lần trước cát chưa lấp kín mặt ngươi sao? Tốt, lần này trẫm tự tay chôn!”'
   ],
   gapLaiThua:[
    '“Ngươi… kẻ từng xô đổ thạch tọa của trẫm! Hôm nay trẫm đòi lại thể diện bằng máu ngươi!”',
    '“Cát trong điện vẫn còn nhớ dấu chân ngươi. Lần này ngươi đừng hòng bước ra nguyên vẹn!”'
   ]
  }
 },
 b6:{
  ten:'Xích Chú Sư',noi:'Hắc Thán Quật',tinhCach:'Thầy bùa điên cuồng trong hầm than, mê họa phù bằng máu, khâu miệng, dùng thế thân.',
  loi:{
   mo:[
    '“Vào Hắc Thán Quật mà còn giữ nguyên cái miệng lành lặn à? Để ta khâu lại cho gọn!”',
    '“Mực chu sa trong hầm vừa hết. Vừa khéo có kẻ tự mang máu tươi tới nộp!”'
   ],
   trung:[
    '“Cứ đánh đi! Ta đang thiếu máu để họa phù đây!”',
    '“Đau thật đấy! Màu máu này mà vẽ lên bùa thì linh phải biết!”'
   ],
   ne:[
    '“Đồ ngu! Thứ ngươi vừa đánh là thế thân của ta!”',
    '“Chém vào giấy rơm mà cũng hí hửng thế à? Ta đứng ngay sau lưng ngươi đây này!”'
   ],
   taThap:[
    '“Đừng ngã vội! Máu ngươi chảy thêm chút nữa mới đủ vẽ xong lá bùa này!”',
    '“Sắc mặt trắng bệch rồi kìa! Hợp làm hình nhân thế mạng lắm đấy!”'
   ],
   duoi50:[
    '“Khá đấy! Để ta đốt hết đống bùa dự trữ trong hầm than này lên cùng ngươi!”',
    '“Cười lên đi! Lá bùa khắc tên ngươi sắp cháy tới cổ rồi!”'
   ],
   duoi20:[
    '“Không xong… chỉ đen đứt hết rồi… Đầu ta nặng quá!”',
    '“Dừng tay! Ngươi mà chém rách lá bùa trên trán ta, cả hầm này sập mất!”'
   ],
   thang:[
    '“Xong một hình nhân mới! Ta sẽ khâu mắt ngươi lại thật ngay ngắn.”',
    '“Hết giãy rồi à? Thế mới ngoan chứ!”'
   ],
   chet:[
    '“Xóa hộ ta chữ trên trán. Ta mỏi quá rồi.”',
    '“Chỉ đứt hết rồi… Cuối cùng cũng được ngậm miệng mà nghỉ…”'
   ],
   gapLaiThang:[
    '“Ơ kìa, con rối hôm trước chạy đâu mất mà giờ lại tự bò về Hắc Thán Quật thế này?”',
    '“Hình nhân lần trước vẫn còn giữ mặt ngươi đây. Đứng im để ta vẽ nốt!”'
   ],
   gapLaiThua:[
    '“Ngươi dám quay lại hầm này à? Lần này ta chuẩn bị hẳn ba lớp thế thân cho ngươi!”',
    '“Vết chém lần trước còn rát lắm. Đổi lại, hôm nay ta lấy gấp đôi máu ngươi!”'
   ]
  }
 },
 b7:{
  ten:'Tam Ngạc Khuyển',noi:'Hỏa Uyên',tinhCach:'Chó ba đầu hung dữ ở Hỏa Uyên, ba cái đầu hay cắn nhau giành thịt nhưng cùng lao vào xé mồi.',
  loi:{
   mo:[
    'Ba cái mõm cùng nhô ra khỏi khe lửa Hỏa Uyên, nước dãi nóng rỏ xuống đá nghe xèo xèo.',
    'Hai cái đầu ngoài gầm gừ giành nhau lối đi, cái đầu giữa đã ghìm mắt đỏ rực vào cổ ta.'
   ],
   trung:[
    'Một cái đầu tru lên. Hai cái kia ngoạm lấy nó.',
    'Lông cháy khét lẹt sau đòn của ta; cả ba cái cổ cùng vặn lại, nhe hàng nanh đầy tro.'
   ],
   ne:[
    'Ba cái mõm cùng nhe răng.',
    'Con chó ba đầu bật nhảy qua rãnh than đỏ, tránh gọn đường đánh của ta rồi lại chồm lên.'
   ],
   taThap:[
    'Ba cái đầu xé lẻ ra ba hướng, lưỡi thè dài nhỏ dãi trước vết thương đang rỉ máu của ta.',
    'Tiếng tru trầm dội khắp Hỏa Uyên; cả ba mõm đều chực nhào vào cắn xé.'
   ],
   duoi50:[
    'Cả ba cái đầu cùng ngửa cổ tru một tràng dài, tro lửa quanh Hỏa Uyên bốc lên mù mịt.',
    'Cái đầu giữa táp một phát vào tai hai cái đầu bên cạnh, ép cả thân mình lao điên cuồng hơn.'
   ],
   duoi20:[
    'Một cái đầu đã rũ xuống chảy máu, nhưng hai cái còn lại vẫn gầm gừ gượng dậy ngoạm về phía ta.',
    'Bốn chân nó run rẩy trên nền đá nóng, tiếng gầm đứt quãng như sắp tắt hơi.'
   ],
   thang:[
    'Ba cái mõm cùng đè xuống, sức nặng nóng rực ấn ta xuống nền tro Hỏa Uyên.',
    'Tiếng gầm giành mồi vang lên ngay trên đầu ta trước khi mọi thứ tối sầm.'
   ],
   chet:[
    'Cả ba cái đầu rúc vào nhau. Tiếng rên sau cùng nhỏ như tiếng chó con.',
    'Tam Ngạc Khuyển đổ vật bên miệng khe lửa, hơi nóng quanh mình nó nguội dần.'
   ],
   gapLaiThang:[
    'Cả ba cái đầu cùng hít mạnh mùi trên người ta rồi vẫy đuôi hung tợn như gặp lại miếng thịt cũ.',
    'Nó lao ra khỏi khe Hỏa Uyên nhanh hơn lần trước, ba hàm răng va vào nhau lách cách.'
   ],
   gapLaiThua:[
    'Vết sẹo ngang mõm giữa vẫn chưa lành. Ba cái đầu không cắn nhau nữa mà cùng dồn mắt vào ta.',
    'Tam Ngạc Khuyển gầm thấp, ép sát bụng xuống nền đá, tỏ rõ sự dè chừng với kẻ từng hạ nó.'
   ]
  }
 },
 b8:{
  ten:'Lô Giám',noi:'Thiên Công Phường',tinhCach:'Quản lò đúc huyền thiết kiêu hãnh, nóng nảy, coi đối thủ như phôi sắt; vẫn canh cánh đám thợ trong lò.',
  loi:{
   mo:[
    '“Thiên Công Phường đang đúc mẻ lớn! Kẻ nào không biết cầm búa thì cút khỏi miệng lò!”',
    '“Tới tranh lõi trong lò của ta à? Đứng lại để ta thử xem xương ngươi cứng hơn huyền thiết bao nhiêu!”'
   ],
   trung:[
    '“Ha! Ngươi tưởng thân thể ta dễ đập nát hơn huyền thiết sao?”',
    '“Đánh có lực đấy! Nhưng muốn rèn gãy Lô Giám này thì còn phải nung thêm chục lửa!”'
   ],
   ne:[
    '“Chậm như thế thì chỉ xứng quạt lò cho ta!”',
    '“Đánh hụt cả cái đe đứng yên thế này mà cũng đòi vào Thiên Công Phường?”'
   ],
   taThap:[
    '“Sắt mềm rồi! Thêm một búa nữa là ngươi dẹt lép như mảnh phế liệu!”',
    '“Hơi nóng trong xưởng làm ngươi lả rồi à? Đứng không vững thì nằm xuống đi!”'
   ],
   duoi50:[
    '“Được! Phôi này chịu lửa đấy! Ta tăng bễ lên hết cỡ cho ngươi nếm!”',
    '“Lâu lắm rồi Thiên Công Phường mới nóng thế này! Đỡ búa thật của ta đi!”'
   ],
   duoi20:[
    '“Tay cầm búa của ta… sao lại run thế này? Lò sắp nguội rồi ư?”',
    '“Đừng đập hỏng khuôn đúc… Mẻ này còn chưa kịp ra lò!”'
   ],
   thang:[
    '“Ném mảnh sắt vụn này ra ngoài cửa xưởng. Đừng làm bẩn nền đe của ta.”',
    '“Đã bảo mà, chưa đủ lửa thì đừng bước vào Thiên Công Phường!”'
   ],
   chet:[
    '“Tắt lò… Thợ của ta còn ở trong!”',
    '“Búa nặng quá… Cho ta nghỉ một canh thôi…”'
   ],
   gapLaiThang:[
    '“Mẻ phế liệu hôm trước còn dám vác mặt về lò à? Để ta nện lại từ đầu!”',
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
    'Mặt nước dưới chân cầu Diêm Kiều sủi trắng. Thân rồng phủ đầy vảy xanh rêu trườn lên, đè rung cả nhịp cầu.',
    'Một luồng gió tanh mặn quét ngang Diêm Kiều. Trấn Đê Long ngẩng đầu, hai râu dài quất tóe nước đục.'
   ],
   trung:[
    'Một mảng vảy tróc ra. Nước rịn qua kẽ nứt.',
    'Con rồng gầm trầm một tiếng, sóng lớn dội mạnh vào mố cầu Diêm Kiều.'
   ],
   ne:[
    'Con rồng trườn đi dưới mặt đê.',
    'Thân nó uốn mượt như dòng nước xiết, lưỡi vũ khí của ta chỉ chém vào bọt sóng.'
   ],
   taThap:[
    'Sóng đục tràn qua mắt cá chân ta, còn cặp mắt vàng lạnh của Trấn Đê Long đã hạ xuống ngay tầm ngực.',
    'Cái đuôi khổng lồ vòng lại phía sau, cắt đứt lối lùi trên mặt cầu Diêm Kiều.'
   ],
   duoi50:[
    'Trấn Đê Long ngửa cổ rống dài; nước sông dâng cao thêm một thước, đập ầm ầm vào thân đê.',
    'Toàn thân nó dựng vảy, từng tia nước lạnh bắn ra sắc như mảnh đá.'
   ],
   duoi20:[
    'Mấy móng rồng trượt khỏi mố cầu, máu sẫm hòa vào dòng nước lũ dưới chân đê.',
    'Nó cố quấn chặt lấy trụ Diêm Kiều, hơi thở khò khè phun ra từng cột sương mặn.'
   ],
   thang:[
    'Đuôi rồng quét ngang, hất ta khỏi mặt cầu Diêm Kiều xuống dòng nước xiết.',
    'Trấn Đê Long cuộn mình trở lại chân đê, mực nước lại dâng cao thêm một nấc.'
   ],
   chet:[
    'Trấn Đê Long buông móng. Nước thôi dâng lần đầu sau bao đêm.',
    'Cái đầu rồng nặng nề trượt khỏi mố cầu, chìm dần xuống lòng sông vừa lắng sóng.'
   ],
   gapLaiThang:[
    'Mặt nước Diêm Kiều vừa thấy bóng ta đã cuộn lên. Trấn Đê Long trườn thẳng lên cầu như đón kẻ cũ.',
    'Nó quất đuôi đúng chỗ ta từng ngã, bọt nước mặn bắn rát mặt.'
   ],
   gapLaiThua:[
    'Chỗ vảy tróc từ trận trước vẫn hằn vệt sẹo trắng. Con rồng gầm dè chừng, không để lộ cổ dưới tầm đánh của ta.',
    'Trấn Đê Long dâng sóng cao hơn trước, quyết giữ chân đê Diêm Kiều tới cùng.'
   ]
  }
 },
 b10:{
  ten:'Điểm Thi Sứ',noi:'Thủy Táng Địa Cung',tinhCach:'Kẻ cầm bút đồng điểm danh quan tài trong địa cung, ám ảnh con số và sổ tử, xưng bản sứ.',
  loi:{
   mo:[
    '“Một, hai, ba… Ồ, có một cỗ còn biết tự đi bộ vào Thủy Táng Địa Cung! Đứng vào hàng đi!”',
    '“Bản sứ còn thiếu đúng một người nữa cho đủ trăm cỗ. Ngươi tới thật đúng lúc!”'
   ],
   trung:[
    '“Khốn kiếp! Ngươi làm bản sứ đếm nhầm rồi!”',
    '“Bẩn hết mực đồng của ta! Ngươi có biết phải đếm lại từ đầu phiền thế nào không?”'
   ],
   ne:[
    '“Chín mươi chín cỗ thi thể! Ha ha, vừa khéo còn thiếu ngươi!”',
    '“Đừng nhúc nhích! Thi thể mà cứ nhảy qua nhảy lại thì làm sao bản sứ ghi sổ?”'
   ],
   taThap:[
    '“Sắp đứng yên rồi kìa! Để bản sứ chấm sẵn một nét đỏ bên cạnh tên ngươi!”',
    '“Đừng cố thở nữa. Nằm xuống đi cho khớp với chín mươi chín cỗ kia!”'
   ],
   duoi50:[
    '“Ồn ào quá! Cả địa cung này đều phải nghe tiếng bút đồng của bản sứ!”',
    '“Ngươi không chịu vào quan tài thì bản sứ gọi cả chín mươi chín cỗ dậy kéo ngươi xuống!”'
   ],
   duoi20:[
    '“Chín mươi tám… chín mươi chín… Không, sao sổ của bản sứ lại mờ hết mực rồi?”',
    '“Bút gãy rồi… Tay bản sứ không cầm nổi nữa…”'
   ],
   thang:[
    '“Đủ một trăm cỗ! Cuối cùng sổ của Thủy Táng Địa Cung cũng tròn số.”',
    '“Nằm yên nhé. Bản sứ sẽ đóng nắp quan tài thật khít cho ngươi.”'
   ],
   chet:[
    '“Đủ rồi. Lần này tính cả ta.”',
    '“Một trăm… Tròn số rồi… Không cần đếm nữa…”'
   ],
   gapLaiThang:[
    '“Lạ thật! Bản sứ rõ ràng đã gạch tên ngươi rồi mà, sao lại tự mở nắp quan tài bò ra thế này?”',
    '“Chạy khỏi hàng là phạm quy đấy! Mau nằm lại chỗ cũ cho bản sứ!”'
   ],
   gapLaiThua:[
    '“Kẻ phá sổ lần trước! Lần này bản sứ mang bút mới, nhất định ghi chết tên ngươi!”',
    '“Ngươi làm loạn cả hàng quan tài trong địa cung. Hôm nay phải đền bằng chính xác ngươi!”'
   ]
  }
 },
 b11:{
  ten:'Cừu Liệt',noi:'Khai Môn Đài',tinhCach:'Đường chủ Liệp Hồn Đường, kẻ bắt tay Dị Quân giữ lõi thứ chín; tàn nhẫn, thực dụng, ngạo mạn.',
  loi:{
   mo:[
    '“Cuối cùng ngươi cũng bò được lên tới Khai Môn Đài. Lõi thứ chín này là phần của Liệp Hồn Đường, đừng giơ tay bẩn vào.”',
    '“Vân Đằng chết ngoài đê rồi, còn mình ngươi định giữ cả thiên hạ sao? Nực cười.”'
   ],
   trung:[
    '“Hừ! Chút lực ấy cũng dám mang lên Khai Môn Đài đòi mạng ta?”',
    '“Khá hơn hồi ở bến Vô Ảnh Tân nhiều đấy. Nhưng vẫn chưa đủ chạm vào cổ ta!”'
   ],
   ne:[
    '“Chậm quá! Ngươi đánh kiểu này mà cũng sống tới được hồi cuối sao?”',
    '“Vẫn cái thói vung đao theo cảm tính. Ngươi không học được gì từ mấy lần bỏ chạy à?”'
   ],
   taThap:[
    '“Hết hơi rồi à? Quỳ xuống giao đồ ra, ta cho ngươi chết nhẹ hơn lũ lính Đồng Tế Minh!”',
    '“Nhìn máu dưới chân ngươi kìa. Kẻ yếu mà cứ thích nói chuyện đại nghĩa thì kết cục đều như nhau!”'
   ],
   duoi50:[
    '“Tốt! Đánh tới mức này mới đáng để đường chủ Liệp Hồn Đường ta ra tay thật!”',
    '“Ngươi tưởng Dị Quân sẽ thua lũ người rách rưới dưới đê kia sao? Ta chỉ chọn đứng về bên sẽ thắng!”'
   ],
   duoi20:[
    '“Khốn kiếp… Một thằng vô danh từ bến đò lại ép ta tới đường này sao?!”',
    '“Cổng trên Khai Môn Đài sắp mở rồi! Ngươi giết ta thì bọn chúng cũng tràn sang thôi!”'
   ],
   thang:[
    '“Hết chuyện. Xác ngươi vứt xuống chân đài cho Huyết Tế đầy thêm một nấc.”',
    '“Thấy chưa? Kẻ biết tính toán mới sống được tới ngày cổng mở, không phải lũ anh hùng rơm!”'
   ],
   chet:[
    '“Hừ… Dị Quân… chẳng giữ lời hẹn với kẻ bại trận đâu… Ngươi cứ chờ mà xem…”',
    'Cừu Liệt chống vũ khí xuống nền đá Khai Môn Đài rồi đổ sập, mắt vẫn mở trừng nhìn về phía lõi thứ chín.'
   ],
   gapLaiThang:[
    '“Lại bò lên đây nữa à? Lần trước ta đánh ngươi chưa đủ đau hay ngươi quên đường chạy rồi?”',
    '“Sống dai thật đấy. Nhưng trên Khai Môn Đài này, ngươi có lên trăm lần cũng chỉ là xác thêm cho Huyết Tế!”'
   ],
   gapLaiThua:[
    '“Ngươi lại tìm tới ta? Tốt, món nợ lần trước trên đài này, hôm nay Cừu Liệt ta tính đủ cả gốc lẫn lãi!”',
    '“Đừng tưởng thắng được ta một lần là coi thường Liệp Hồn Đường. Lần này ta không giữ tay đâu!”'
   ]
  }
 },
 b12:{
  ten:'Tảo Bà',noi:'Hải Tảo Cung',tinhCach:'Bà lão ma tóc rong dưới cung nước, xưng bà, lúc ghê rợn lúc lẫn lộn chuyện bếp núc.',
  loi:{
   mo:[
    '“Ai lội xuống Hải Tảo Cung làm đục nước gội đầu của bà thế kia?”',
    '“Khách quý tới thăm bà à? Lại gần đây, tóc rong của bà quấn ấm lắm!”'
   ],
   trung:[
    '“Nghiệt chướng! Dám làm rách áo liệm của bà!”',
    '“Á! Đồ mất dạy, dám cắt tóc của bà ngay trong nhà bà!”'
   ],
   ne:[
    '“Lại đây, bà chải tóc cho. Xuống âm phủ cũng phải cho tươm tất chứ!”',
    '“Đánh hụt rồi con ơi! Người già dưới nước nhẹ như rong ấy!”'
   ],
   taThap:[
    '“Mặt mũi tái mét rồi kìa. Nằm xuống đây, bà ru cho một giấc!”',
    '“Máu chảy ướt áo rồi! Để bà lấy rong bọc lại cho khỏi lạnh nhé!”'
   ],
   duoi50:[
    '“Càng đánh càng hỗn! Để bà gọi cả lũ dưới đáy giếng lên dạy lại ngươi!”',
    '“Áo liệm rách tơi bời rồi! Hôm nay bà bắt ngươi ở lại vá cho xong!”'
   ],
   duoi20:[
    '“Đừng đánh nữa… Lưng bà đau lắm rồi… Nước lạnh buốt tận xương…”',
    '“Tóc rụng hết rồi… Mai lấy gì chải đây…”'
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
    '“Bước vào Ngọc Lăng mà không biết giữ tay giữ chân, làm xước một vết là ta lấy da ngươi bọc lại!”',
    '“Đôi mắt ngươi sáng đấy… Rất hợp để khảm vào hốc trống trên bức tượng kia!”'
   ],
   trung:[
    '“Đánh hỏng viên ngọc này, ta lấy đôi mắt ngươi mà khảm vào!”',
    '“Đồ thô lỗ! Ngươi biết ta phải mài miếng ngọc đó bao nhiêu năm không?!”'
   ],
   ne:[
    '“Ngắm đủ chưa? Đến lượt ta trổ đao!”',
    '“Thứ vũ khí thô kệch ấy sao chạm nổi vào thân ngọc của ta?”'
   ],
   taThap:[
    '“Đừng ngã úp mặt! Làm trầy mắt thì hỏng mất cặp ngọc sống của ta!”',
    '“Máu đỏ nhỏ lên ngọc trắng đẹp thật đấy… Thêm chút nữa đi!”'
   ],
   duoi50:[
    '“Ngươi dám làm rạn cả lớp áo ngọc! Ta sẽ gọt từng đốt xương ngươi ra mà mài!”',
    '“Được lắm! Để ta cho ngươi nếm mùi đao khắc ngọc đi thẳng vào thịt!”'
   ],
   duoi20:[
    '“Vỡ hết rồi… Từng mảnh một rơi xuống nền lăng… Không thể vá lại được nữa!”',
    '“Đừng đập nữa! Viên cuối cùng trong ngực ta còn chưa mài xong!”'
   ],
   thang:[
    '“Đứng im nào… Ta sẽ lấy đôi mắt trước, rồi tới đốt ngón tay.”',
    '“Ngọc Lăng lại có thêm một món trưng bày mới.”'
   ],
   chet:[
    '“Viên trong túi áo… trả lại cho chủ cũ.”',
    '“Vết nứt này… rốt cuộc cũng không mài mất được…”'
   ],
   gapLaiThang:[
    '“Ồ, khối ngọc thô hôm trước lại tự mang thân tới Ngọc Lăng à? Lần này ta khắc kỹ hơn!”',
    '“Đôi mắt ngươi vẫn còn nguyên kia kìa. Tốt lắm, đỡ công ta đi tìm!”'
   ],
   gapLaiThua:[
    '“Kẻ đập vỡ bộ sưu tập của ta! Hôm nay ta lấy chính xương ngươi mà đền!”',
    '“Vết nứt lần trước ngươi để lại, ta vẫn nhớ từng đường. Vào đây!”'
   ]
  }
 },
 b14:{
  ten:'Hổ Phách Phong',noi:'Mật Phong Sào',tinhCach:'Ong chúa hổ phách trong tổ mật cổ, nhanh và sắc, không nói tiếng người.',
  loi:{
   mo:[
    'Tiếng vo ve trầm nặng dội khắp Mật Phong Sào. Hổ Phách Phong đáp xuống giọt nhựa vàng óng, cái ngòi đen bóng rung khẽ.',
    'Bụi phấn vàng rơi lả tả từ vòm tổ. Đôi cánh trong suốt của nó khẽ rung, lập tức cắt gió lao tới.'
   ],
   trung:[
    'Cánh ong quạt tung bụi phấn vàng.',
    'Vỏ bụng ánh hổ phách của nó nứt một vệt, nhựa đặc sệt nhỏ xuống nền tổ.'
   ],
   ne:[
    'Một bóng vàng rẽ qua tóc ta.',
    'Tiếng cánh đập vụt tắt ngay trước mũi ta, rồi vang lên sát bên mang tai.'
   ],
   taThap:[
    'Hổ Phách Phong lượn vòng trên đầu ta, mỗi lượt sà xuống lại rải thêm lớp mật dính đặc quanh chân.',
    'Tiếng vo ve réo sát gáy, ngòi độc của nó đã chĩa thẳng xuống khoảng hở trên cổ ta.'
   ],
   duoi50:[
    'Nó rung cánh dữ dội làm cả Mật Phong Sào đổ xuống từng tảng sáp vàng đặc quánh.',
    'Hổ Phách Phong rít lên một âm thanh sắc lẹm, tốc độ đảo cánh nhanh đến mờ mắt.'
   ],
   duoi20:[
    'Một bên cánh đã rách nửa, đường bay loạng choạng nhưng ngòi độc vẫn cắm điên cuồng về phía ta.',
    'Giọt nhựa hổ phách quanh ngực nó vỡ vụn, nó sà sát đất mà vẫn không chịu rời tổ.'
   ],
   thang:[
    'Lớp mật vàng đặc nhanh chóng đông cứng quanh tay chân ta. Tiếng vo ve xa dần trong vòm tổ.',
    'Hổ Phách Phong đáp xuống cạnh ta, bọc thêm một lớp nhựa nữa như cất giữ con mồi.'
   ],
   chet:[
    'Hai cánh dính chặt vào giọt mật cuối cùng.',
    'Hổ Phách Phong rơi xuống nền sáp vỡ, tiếng vo ve trong Mật Phong Sào lặng hẳn.'
   ],
   gapLaiThang:[
    'Hổ Phách Phong vừa thấy bóng ta đã sà xuống ngay, như nhớ rõ mùi kẻ từng bị nó trói trong mật.',
    'Vòm tổ rung lên theo tiếng cánh đập gấp gáp; nó lập tức bọc kín đường lui của ta.'
   ],
   gapLaiThua:[
    'Cánh mới của nó còn vệt sẹo sẫm. Lần này nó bay cao hơn, tránh tầm với của ta trước khi lao xuống.',
    'Tiếng vo ve trong Mật Phong Sào gắt hơn trước hẳn, đầy cảnh giác.'
   ]
  }
 },
 b15:{
  ten:'Hôi Thạch Cự Nhân',noi:'Tàn Hôi Quật',tinhCach:'Người đá ghép từ đá vụn và tro cốt trong hang tro, chậm mà nặng kinh hồn.',
  loi:{
   mo:[
    'Đống đá giữa Tàn Hôi Quật cựa mình rồi đứng dậy, tro trắng tuôn rào rào qua kẽ vai khổng lồ.',
    'Hai khối đá nặng nghiến vào nhau thành tiếng rền trầm. Hôi Thạch Cự Nhân giơ bàn tay bằng phiến đá chắn kín cửa hang.'
   ],
   trung:[
    'Đá rơi lộp bộp. Một bàn tay nhỏ thò ra rồi thụt vào.',
    'Mảng đá trên vai nó vỡ rụng, để lộ lớp tro nóng hổi đang bốc khói bên trong.'
   ],
   ne:[
    'Đầu đá rụt sâu giữa hai vai.',
    'Nó khép hai cánh tay đá trước ngực, đòn của ta chỉ tóe lửa trên mặt đá cứng.'
   ],
   taThap:[
    'Bóng khối đá khổng lồ phủ kín người ta. Hai chân nó bước tới làm cả nền Tàn Hôi Quật rung chuyển.',
    'Tro bụi rơi đầy mắt ta; nắm đấm đá của nó đã giơ quá đầu, sẵn sàng nghiền nát.'
   ],
   duoi50:[
    'Từng tảng đá rời dưới nền hang tự lăn lại, bám chặt vào vết nứt trên thân nó.',
    'Hôi Thạch Cự Nhân đập hai nắm tay vào nhau, tro nóng bung mù kín cả hang.'
   ],
   duoi20:[
    'Nửa thân trên của nó nghiêng hẳn sang một bên, đá vụn rơi lộp bộp sau mỗi bước lê nặng nhọc.',
    'Trong kẽ nứt giữa ngực nó, lớp tro đỏ lừ đã gần tắt hẳn.'
   ],
   thang:[
    'Một nắm tay đá giáng xuống, nền hang vỡ lún dưới lưng ta. Tro trắng phủ dần lên mặt.',
    'Hôi Thạch Cự Nhân ngồi thu mình lại giữa Tàn Hôi Quật, im lìm như một nấm mồ đá.'
   ],
   chet:[
    'Từng tảng đá rời nhau. Giữa đống tro còn hằn một dấu người nằm.',
    'Khối đá đồ sộ sụp xuống thành gò vụn, chỉ còn một làn khói mỏng bay lên trần hang.'
   ],
   gapLaiThang:[
    'Đống đá đứng bật dậy nhanh hơn trước, trên mu bàn tay đá vẫn còn vết máu khô từ trận cũ.',
    'Hôi Thạch Cự Nhân chặn ngay cửa Tàn Hôi Quật, hai vai đá ép sát như muốn nghiền ta lần nữa.'
   ],
   gapLaiThua:[
    'Thân nó ghép lại từ nhiều tảng đá sắc cạnh hơn. Nó giơ tay che kỹ vết nứt giữa ngực ngay từ đầu.',
    'Tiếng đá nghiến trong Tàn Hôi Quật nặng nề hơn, như dồn hết sức vào lần chạm mặt này.'
   ]
  }
 },
 b16:{
  ten:'Nhật Bức',noi:'Nhật Thực Đàn',tinhCach:'Dơi quỷ trên đàn nhật thực, khát tủy sống, thích lao từ bóng tối trên cao.',
  loi:{
   mo:[
    'Ánh sáng trên Nhật Thực Đàn bỗng tối sầm. Một đôi cánh da đen xòe rộng, Nhật Bức treo ngược trên mái đàn, nanh trắng lóe lên.',
    'Tiếng rít chói tai rạch ngang trời tối. Nhật Bức buông móng, lao thẳng xuống như mũi tên đen.'
   ],
   trung:[
    'Mùi tóc cháy xộc ra từ đôi cánh thủng.',
    'Nó rít ré lên, máu đen nhỏ từng giọt xuống nền đá Nhật Thực Đàn.'
   ],
   ne:[
    'Nhật Bức lộn ngược, sượt qua tai ta.',
    'Đôi cánh đen gập lại trong chớp mắt, nó vụt lên mái đàn ngoài tầm vũ khí của ta.'
   ],
   taThap:[
    'Nhật Bức đảo vòng ngay trên đầu ta, đôi nanh trắng nhỏ dãi trước mùi máu tươi.',
    'Tiếng rít dồn dập làm tai ta ù đi; bóng cánh đen sắp chụp kín tầm nhìn.'
   ],
   duoi50:[
    'Nó xòe rộng đôi cánh che khuất vầng sáng yếu ớt, cả Nhật Thực Đàn chìm vào bóng tối đặc quánh.',
    'Nhật Bức cào mạnh móng vào đá, tiếng rít kéo dài gọi gió lạnh quét ngang mặt đàn.'
   ],
   duoi20:[
    'Hai cánh thủng lỗ chỗ không còn giữ nổi độ cao; nó phải bò lổm ngổm trên đá mà vẫn nhe nanh lao tới.',
    'Hơi thở khò khè kéo theo tia lửa đen, nó liều mạng bổ xuống một lần nữa.'
   ],
   thang:[
    'Đôi nanh lạnh buốt cắm vào gáy ta. Cả Nhật Thực Đàn tối đen không còn một tia sáng.',
    'Nhật Bức cuốn đôi cánh quanh mình, treo ngược trở lại mái đàn.'
   ],
   chet:[
    'Nó cố bám lấy mái hiên thêm một lần rồi rơi hẳn.',
    'Đôi cánh đen khép lại trên nền đá lạnh, nắng yếu ớt lọt trở lại Nhật Thực Đàn.'
   ],
   gapLaiThang:[
    'Vừa nghe tiếng chân ta lên bậc đàn, Nhật Bức lập tức lao xuống như đã quen mùi máu này.',
    'Nó đảo một vòng khiêu khích ngay trên đầu ta, nanh trắng chực sẵn.'
   ],
   gapLaiThua:[
    'Trên cánh nó còn vệt rách cũ chưa liền hẳn. Lần này Nhật Bức bám sát bóng tối, không dễ lộ mình.',
    'Tiếng rít của nó gắt và dè chừng hơn, đôi mắt đỏ không rời tay cầm vũ khí của ta.'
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
    '“Câm miệng! Ngươi mà đánh thức nó, ta cho cả nhà ngươi ngủ mãi!”',
    '“Ồn ào quá! Sao ngươi cứ làm rách màn mộng của ta thế?!”'
   ],
   ne:[
    '“Ha ha, ngươi cứ việc giết ta trong mộng đi!”',
    '“Bóng tối có thịt xương đâu mà chém? Mắt ngươi díu lại rồi kìa!”'
   ],
   taThap:[
    '“Mí mắt nặng rồi phải không? Ngả xuống đi, trong mộng không đau đâu.”',
    '“Thêm một nhịp thở nữa thôi… Ngươi sẽ quên hết chuyện ngoài kia.”'
   ],
   duoi50:[
    '“Đủ rồi! Đã không chịu ngủ ngoan thì ta kéo cả bóng của ngươi vào Miên Các!”',
    '“Tiếng vũ khí của ngươi chói tai quá! Ta phải bịt kín cả căn các này lại!”'
   ],
   duoi20:[
    '“Trời sắp sáng rồi sao? Không… Đừng kéo rèm lên! Ta chưa muốn tỉnh!”',
    '“Giọng ru của ta đứt mất rồi… Sao ngươi vẫn còn mở mắt thế?!”'
   ],
   thang:[
    '“Ngủ đi. Trong Miên Các này, không ai gọi ngươi dậy nữa đâu.”',
    '“Yên tĩnh lại rồi… Để ta đắp bóng tối lên cho ngươi.”'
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
    '“Mùi nắng ngoài kia trên áo ngươi làm ta phát điên. Lần này ngươi ở lại đây luôn đi!”'
   ]
  }
 },
 b18:{
  ten:'Thủ Tháp Kiêu',noi:'Thí Luyện Tháp · Tầng 10',tinhCach:'Cú quỷ canh tầng 10 Thí Luyện Tháp, mắt vàng lạnh, săn mồi từ trên cao.',
  loi:{
   mo:[
    'Đôi mắt vàng mở ra giữa xà gỗ tối tầng 10. Thủ Tháp Kiêu xoay ngược đầu nhìn ta rồi dang cánh.',
    'Một tiếng kêu rợn gáy vang trên đỉnh tháp. Móng vuốt sắc của nó cào rít trên lan can đá.'
   ],
   trung:[
    'Một chiếc lông đen ghim xuống chân ta.',
    'Nó vỗ cánh loạn xạ, một chùm lông đen rụng lả tả quanh nền tháp.'
   ],
   ne:[
    'Đôi mắt vàng vẫn nhìn ta từ trên cao.',
    'Không một tiếng động, con cú đã đáp sang cột đá phía đối diện.'
   ],
   taThap:[
    'Thủ Tháp Kiêu rỉa khẽ chiếc mỏ cong, chờ ta lảo đảo thêm bước nữa là bổ xuống.',
    'Từ xà cao, bóng nó đổ trùm xuống vai ta, lạnh lẽo và kiên nhẫn.'
   ],
   duoi50:[
    'Nó kêu lên một tràng chói tai, quạt cánh cuốn bụi mù kín cả mặt sàn tầng 10.',
    'Đôi mắt vàng rực sáng trong bóng tối; những cú bổ của nó bắt đầu nhanh và hiểm hơn.'
   ],
   duoi20:[
    'Một cánh xệ xuống quệt sàn đá, nhưng chiếc mỏ cong vẫn chĩa thẳng về phía mắt ta.',
    'Nó cố bật lên xà cao mà trượt móng, đành lao thẳng vào ta ở tầm thấp.'
   ],
   thang:[
    'Móng vuốt ghim chặt vai ta xuống sàn đá lạnh. Đôi mắt vàng nhìn xuống không chớp.',
    'Thủ Tháp Kiêu vỗ cánh bay lại lên xà, để tầng 10 trở về yên lặng.'
   ],
   chet:[
    'Con cú gập cánh. Trên tháp không còn tiếng cào cửa.',
    'Đôi mắt vàng khép lại từ từ, thân chim đen lạnh đổ nghiêng bên chân cột.'
   ],
   gapLaiThang:[
    'Thủ Tháp Kiêu xoay cổ nhìn ta bước lên bậc thang tầng 10, móng vuốt gõ nhịp trên gỗ như đã chờ sẵn.',
    'Nó lao xuống không cần thăm dò, nhắm thẳng vào chỗ ta từng sơ hở.'
   ],
   gapLaiThua:[
    'Trên cánh nó còn khoảng trụi lông từ trận trước. Con cú giữ khoảng cách trên cao, mắt vàng gắt gỏng.',
    'Nó rít trầm cảnh báo ngay khi ta vừa đặt chân lên sàn tầng 10.'
   ]
  }
 },
 b19:{
  ten:'Kim Chu',noi:'Thí Luyện Tháp · Tầng 20',tinhCach:'Nhện tơ vàng giăng kén khắp tầng 20, kiên nhẫn và hiểm độc.',
  loi:{
   mo:[
    'Tơ vàng giăng kín vòm tầng 20 ánh lên như lưới đồng. Kim Chu tụt xuống từ giữa trần, tám mắt đen lấp lánh.',
    'Mũi giày ta vừa chạm một sợi tơ mảnh, cả tấm lưới rung lên; Kim Chu lập tức bò ra khỏi kẽ tường.'
   ],
   trung:[
    'Cả tấm lưới rung lên theo cái chân vừa gãy.',
    'Dịch xanh bắn ra từ khớp chân nó, làm đứt mấy sợi tơ vàng gần đó.'
   ],
   ne:[
    'Sợi tơ kéo nó vụt lên cao.',
    'Tám chân nó lướt trên lưới không hề phát tiếng, tránh gọn nhát đánh của ta.'
   ],
   taThap:[
    'Tơ vàng đã quấn quá cổ chân ta; Kim Chu từ từ bò xuống, cặp nanh rỉ nhựa độc.',
    'Mỗi bước ta lùi lại dính thêm một lớp lưới mới. Nó đang thong thả chờ ta kiệt sức.'
   ],
   duoi50:[
    'Kim Chu phun liền mấy chùm tơ vàng che kín lối thoát tầng 20, ép ta vào giữa lưới.',
    'Tám chân nó gõ rào rào trên nền đá, tốc độ vây ép tăng gấp bội.'
   ],
   duoi20:[
    'Nửa số chân đã gãy gập, Kim Chu vẫn cố nhả sợi tơ cuối cùng kéo lấy cổ tay ta.',
    'Tấm lưới vàng rách tả tơi; nó co mình run rẩy nhưng cặp nanh vẫn chĩa ra trước.'
   ],
   thang:[
    'Tơ vàng quấn kín từ vai xuống chân ta. Giữa tầng 20, lại thêm một cái kén treo lơ lửng.',
    'Kim Chu bò chậm rãi quanh cái kén mới rồi rút lên góc tối trên trần.'
   ],
   chet:[
    'Kim Chu rơi xuống, chân co dần. Những cái kén bắt đầu động đậy.',
    'Tám mắt đen tắt hẳn ánh sáng. Tơ vàng quanh phòng mất lực, rũ xuống nền đá.'
   ],
   gapLaiThang:[
    'Tấm lưới tầng 20 giăng dày hơn lần trước. Kim Chu tụt xuống ngay trước mặt ta như gặp mồi cũ.',
    'Tơ nó nhả ra nhắm thẳng vào cổ chân ta, đúng nơi lần trước ta bị trói.'
   ],
   gapLaiThua:[
    'Kim Chu bám chặt góc trần tầng 20, kéo căng mọi sợi tơ ngay khi nghe tiếng bước ta.',
    'Vài chân mọc lại còn mảnh hơn trước; nó không lao xuống ẩu mà giăng bẫy từ xa.'
   ]
  }
 },
 b20:{
  ten:'Cốt Vương',noi:'Thí Luyện Tháp · Tầng 30',tinhCach:'Vua xương bãi tha ma tầng 30, xưng bản vương, điên cuồng bảo vệ đống hài cốt.',
  loi:{
   mo:[
    '“Ai dám bước giày lên xương cốt của thần dân bản vương? Quỳ xuống tầng 30 mà tạ tội!”',
    '“Ngai xương vừa thiếu một cái sọ lành lặn. Ngươi mang đầu tới đúng lúc lắm!”'
   ],
   trung:[
    '“Dám phá hài cốt của con ta! Bản vương bắt ngươi đền từng đốt một!”',
    '“Khốn kiếp! Ngươi vừa đập vỡ xương sườn của đại tướng bản vương đấy!”'
   ],
   ne:[
    '“Một bộ xương đổi một mạng người. Ngươi có bao nhiêu mạng?”',
    '“Chém vào không khí mà cũng đòi làm gãy xương bản vương sao?”'
   ],
   taThap:[
    '“Máu thịt rồi cũng rữa hết. Để bản vương lột sạch cho ngươi thành bộ xương đẹp!”',
    '“Gục đi! Thêm một bộ xương nữa là đội quân của bản vương đủ hàng!”'
   ],
   duoi50:[
    '“Đứng dậy hết đi! Cả bãi xương tầng 30 này, xé xác kẻ xâm phạm cho bản vương!”',
    '“Ngươi đập vỡ bao nhiêu, bản vương ghép lại bấy nhiêu!”'
   ],
   duoi20:[
    '“Xương sống của ta… Không, vương miện xương không được rơi xuống đất!”',
    '“Đừng đạp lên chúng… Chúng còn chưa kịp yên nghỉ…”'
   ],
   thang:[
    '“Nằm xuống đi. Rồi xương ngươi cũng sẽ đứng vào hàng dưới đài của bản vương.”',
    '“Tầng 30 lại yên ắng. Chỉ còn tiếng xương va vào nhau.”'
   ],
   chet:[
    '“Đừng chôn chung. Chúng nó không ưa nhau.”',
    '“Ngai sụp rồi… Để bọn ta nằm yên một chỗ đi…”'
   ],
   gapLaiThang:[
    '“Kẻ chết hụt lần trước! Bản vương đã chừa sẵn chỗ trên ngai xương cho cái sọ của ngươi!”',
    '“Còn dám quay lại tầng 30? Lần này ta rút từng đốt xương sống ngươi ra!”'
   ],
   gapLaiThua:[
    '“Ngươi lại tới phá bãi xương của bản vương à? Lần này ta ghép giáp bằng xương cứng nhất!”',
    '“Món nợ đập nát ngai đài hôm trước, hôm nay bản vương đòi đủ!”'
   ]
  }
 },
 b21:{
  ten:'Đao Phủ',noi:'Thí Luyện Tháp · Tầng 40',tinhCach:'Đao phủ khát máu ở tầng 40, xưng lão tử/ta, khoái trá khi chém nhưng ngầm mong được kết liễu gọn.',
  loi:{
   mo:[
    '“Lên tới tầng 40 rồi à? Rửa cổ sạch chưa, để lão tử thử lưỡi đao mới mài!”',
    '“Lại thêm một cái cổ cứng! Đừng chạy, đứng yên cho lão tử đo một nhát!”'
   ],
   trung:[
    '“Khá lắm! Giết ngươi rồi, đao này lão tử giữ lại!”',
    '“Chém sâu đấy! Cuối cùng cũng có đứa làm lão tử đổ máu thật!”'
   ],
   ne:[
    '“Ha ha! Cổ ta ở trên vai, ngươi chém vào đâu đấy?”',
    '“Lệch cả thước! Với tay nghề này thì làm sao chặt đầu lão tử được?”'
   ],
   taThap:[
    '“Đưa cổ ra đi! Lão tử hứa chém một nhát ngọt lịm, không để ngươi đau lâu!”',
    '“Run tay rồi à? Thế thì để lão tử kết thúc hộ ngươi!”'
   ],
   duoi50:[
    '“Sướng thật! Đánh kiểu này mới đáng gọi là đổi mạng trên pháp trường!”',
    '“Lưỡi đao lão tử nóng rực rồi! Xem cổ ngươi hay đao ta cứng hơn!”'
   ],
   duoi20:[
    '“Tốt… Tốt lắm… Nhắm thẳng vào cổ ta đây này, đừng có run tay!”',
    '“Lão tử chém hàng trăm cái đầu rồi, giờ mới gặp được kẻ đủ sức chém lại mình!”'
   ],
   thang:[
    '“Gọn gàng! Nhưng mà chán thật… Lại phải ngồi mài đao chờ đứa sau.”',
    '“Cổ ngươi mềm hơn lão tử tưởng. Thôi, nằm đó đi.”'
   ],
   chet:[
    '“Một nhát thôi… Ta xin ngươi.”',
    '“Ngọt lắm… Cuối cùng cũng tới lượt lão tử được nghỉ…”'
   ],
   gapLaiThang:[
    '“Ơ, cái đầu hôm trước rơi rồi mà vẫn gắn lại leo lên tầng 40 được à? Để lão tử chém lại!”',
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
    '“Người sống à? Cho ta mượn chút hơi ấm… hay cho ta nếm thử một nhát đau thấu xương đi!”'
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
    '“Nữa đi! Để ta tách hồn ra chơi với ngươi cho vui!”'
   ],
   duoi20:[
    '“Lạ thật… Lần này đau mà không còn cười nổi nữa… Sắp tắt hẳn rồi sao?”',
    '“Đánh nốt đi! Đừng để ta chết dở dang ở tầng 50 này!”'
   ],
   thang:[
    '“Chết mất rồi à? Chán quá… Lại còn mình ta ở tầng 50.”',
    '“Hồn ngươi ấm lắm. Cho ta giữ lại một chút nhé!”'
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
    '“Kẻ từng giết ta một lần! Nhanh lên, làm lại nhát đó đi!”',
    '“Ta nhớ rõ cảm giác lưỡi vũ khí của ngươi. Hôm nay ta không dễ thua thế đâu!”'
   ]
  }
 },
 b23:{
  ten:'Lôi Thú',noi:'Thí Luyện Tháp · Tầng 60',tinhCach:'Thú sấm sét tầng 60, hung mãnh và chớp nhoáng, không nói tiếng người.',
  loi:{
   mo:[
    'Không khí tầng 60 khét mùi sét. Lôi Thú bước ra khỏi màn tia xanh, lông gáy dựng đứng nổ lách tách.',
    'Một tiếng sấm cụt nổ ngay trên đầu ta; Lôi Thú đã ghìm bốn móng sáng lòa xuống sàn đá.'
   ],
   trung:[
    'Tia lửa xanh nổ lách tách trong kẽ răng nó.',
    'Đòn của ta làm tia điện trên lưng nó tóe loạn, cả cánh tay ta tê rần theo.'
   ],
   ne:[
    'Một tiếng sét đánh xuống sau lưng ta.',
    'Thân nó hóa thành một vệt chớp xanh, lách sang bên nhanh hơn cái chớp mắt.'
   ],
   taThap:[
    'Điện quang bò kín nền đá quanh chân ta; Lôi Thú hạ thấp thân, cả hàm răng sáng trắng.',
    'Tóc trên gáy ta dựng cả lên. Con thú đã dồn đủ sét cho cú vồ kết liễu.'
   ],
   duoi50:[
    'Lôi Thú ngửa cổ gầm một tiếng nổ như trời giáng; khắp vách tầng 60 phóng ra những tia chớp dài.',
    'Lông nó bùng sáng xanh lòa, mỗi bước chạy đều để lại vệt cháy xém trên đá.'
   ],
   duoi20:[
    'Tia điện quanh mình nó chập chờn lúc tắt lúc sáng, nhưng móng vuốt vẫn giật liên hồi lao tới.',
    'Lôi Thú thở hổn hển ra khói xanh, gượng tung nốt luồng sét cuối cùng.'
   ],
   thang:[
    'Một luồng sét trắng đánh trúng ngực làm ta ngã vật xuống sàn tầng 60, khắp người tê cứng.',
    'Lôi Thú bước qua thân ta, tia lửa xanh tắt dần trong bóng tối.'
   ],
   chet:[
    'Lôi Thú nằm im. Một lúc lâu sau mới nghe tiếng sấm cuối.',
    'Ánh điện trên bộ lông nó lụi tắt từng đốm một, chỉ còn mùi khét vương trên sàn đá.'
   ],
   gapLaiThang:[
    'Lôi Thú vừa thấy ta đã dựng lông phóng điện, tiếng gầm vang rền như nhận ra con mồi cũ.',
    'Một tia sét xé ngang ngay trước mũi giày ta, đánh dấu sự trở lại của kẻ bại trận.'
   ],
   gapLaiThua:[
    'Vệt sẹo cháy trên vai nó vẫn còn hằn rõ. Con thú đi vòng chậm rãi, tích điện dày hơn trước khi vồ.',
    'Tiếng sấm trong cổ họng Lôi Thú trầm và gắt hơn hẳn lần chạm mặt trước.'
   ]
  }
 },
 b24:{
  ten:'Hỏa Long',noi:'Thí Luyện Tháp · Tầng 70',tinhCach:'Rồng lửa tầng 70, kiêu hãnh và thiêu đốt mọi thứ, không nói tiếng người.',
  loi:{
   mo:[
    'Nền đá tầng 70 nứt đỏ dưới sức nóng. Hỏa Long giang đôi cánh cháy rực, hơi thở phun ra một cột than hồng.',
    'Mùi lưu huỳnh ập tới nghẹt thở. Hỏa Long hạ cái đầu đầy vảy đỏ xuống, hai mắt vàng rực như lò nung.'
   ],
   trung:[
    'Lửa lọt qua vết rách dưới cánh rồng.',
    'Một mảnh vảy đỏ rực bật ra, rơi xuống sàn đá cháy xèo xèo.'
   ],
   ne:[
    'Đuôi rồng quét qua, để lại một đường than đỏ.',
    'Hỏa Long vỗ cánh bốc lên trên luồng khí nóng, đòn của ta chỉ chém trúng khói đen.'
   ],
   taThap:[
    'Không khí quanh ta nóng tới bỏng phổi; cổ họng Hỏa Long đã sáng rực lên, chực phun lửa.',
    'Bóng cánh rồng phủ kín sàn tầng 70, không chừa lấy một khoảng mát để ta thở.'
   ],
   duoi50:[
    'Hỏa Long gầm vang làm cả tầng 70 hóa thành biển lửa đỏ quạch.',
    'Vảy dọc cổ nó dựng đứng, từng dòng lửa đặc chảy xuống như nham thạch.'
   ],
   duoi20:[
    'Cánh rồng cháy xém không còn nâng nổi thân mình, nhưng hàm nó vẫn phun ra từng đợt than rực.',
    'Hơi thở của Hỏa Long khò khè lẫn tro đen, đôi mắt đỏ vẫn găm chặt vào ta.'
   ],
   thang:[
    'Luồng lửa đỏ chụp xuống nhấn chìm tầm mắt ta. Nền đá nóng rẫy áp sát vào má.',
    'Hỏa Long cuộn mình trở lại đống than hồng giữa tầng 70.'
   ],
   chet:[
    'Hỏa Long úp mõm xuống đất. Hơi thở sau cùng chỉ còn khói.',
    'Ánh đỏ dưới lớp vảy nó nguội dần thành màu tro xám, tầng 70 lần đầu dịu nóng.'
   ],
   gapLaiThang:[
    'Hỏa Long phun một luồng lửa cảnh cáo ngay bậc thang, như khinh thường kẻ từng bị thiêu gục.',
    'Sức nóng ập tới tức thì; con rồng vỗ cánh lao thẳng xuống chỗ ta.'
   ],
   gapLaiThua:[
    'Dưới cánh nó vẫn còn vết sẹo sẫm từ trận trước. Hỏa Long gầm dài, phun lửa dày đặc ngay từ nhịp đầu.',
    'Con rồng không hạ đầu thấp như trước nữa, cảnh giác trước từng nhát đánh của ta.'
   ]
  }
 },
 b25:{
  ten:'Phong Nhãn',noi:'Thí Luyện Tháp · Tầng 80',tinhCach:'Mắt bão tầng 80 cuốn theo tiếng người chết, lạnh lẽo và quái dị, không nói tiếng người.',
  loi:{
   mo:[
    'Cửa tầng 80 vừa mở, gió lốc đã giật ngược áo ta ra sau. Giữa phòng, một con mắt bão lặng ngắt đang xoay tròn.',
    'Hàng chục tiếng thì thầm vỡ vụn cuốn theo luồng gió xoáy; Phong Nhãn chĩa thẳng áp suất lạnh buốt về phía ta.'
   ],
   trung:[
    'Gió ngừng bặt. Ta nghe rõ tim mình đập.',
    'Vòng xoáy rách ra một khe hở, hàng loạt tiếng rít chói tai thoát ra tứ phía.'
   ],
   ne:[
    'Tiếng cười của chính ta vọng ra từ mắt bão.',
    'Đòn của ta xuyên qua khoảng không rỗng tuếch; luồng gió đã chuyển sang ngay sau lưng ta.'
   ],
   taThap:[
    'Áp suất trong phòng ép chặt lấy lồng ngực ta, tiếng kêu cứu cũ kỹ từ mắt bão vọng sát bên tai.',
    'Gió xoáy khép vòng hẹp dần, kéo theo từng mảnh đá sắc cào rách mặt ta.'
   ],
   duoi50:[
    'Mắt bão đổi chiều quay, hút sạch không khí khiến mỗi hơi thở của ta đều đau rát.',
    'Gió gào lên như trăm người cùng la hét, cuốn tung mọi mảnh vụn trên sàn tầng 80.'
   ],
   duoi20:[
    'Vòng gió loạng choạng vỡ từng mảng, những tiếng vọng bị giam bên trong bắt đầu rụng xuống rời rạc.',
    'Mắt bão thu nhỏ lại nhưng sắc lạnh hơn, dốc nốt sức xoáy cắt về phía ta.'
   ],
   thang:[
    'Cơn lốc nhấc bổng ta lên rồi ném mạnh xuống nền đá tầng 80. Tiếng gió nuốt chửng mọi âm thanh.',
    'Phong Nhãn khép lại yên ắng, chỉ còn vương thêm một tiếng thở dài vừa bị cuốn vào.'
   ],
   chet:[
    'Gió tan. Những tiếng kêu cứu bị cuốn đi năm nào rơi xuống cùng mưa.',
    'Khoảng không giữa tầng 80 lặng hẳn, không khí ấm dần trở lại quanh vai ta.'
   ],
   gapLaiThang:[
    'Từ trong mắt bão vọng ra đúng tiếng ta thở dốc ở trận trước, lạnh đến sởn gáy.',
    'Gió tầng 80 lập tức khóa kín cửa sau lưng ta ngay khi ta vừa bước vào.'
   ],
   gapLaiThua:[
    'Vòng gió xoay gắt và dữ hơn trước, không còn khoảng lặng cho ta dễ dàng áp sát.',
    'Phong Nhãn rít lên một âm thanh sắc lẻm như ghi nhớ lưỡi vũ khí từng chém tan nó.'
   ]
  }
 },
 b26:{
  ten:'Đê Thần',noi:'Thí Luyện Tháp · Tầng 90',tinhCach:'Thần giữ cửa nước bằng sắt đá, cứng nhắc và lạnh lùng với mạng sống bách tính, xưng ta.',
  loi:{
   mo:[
    '“Cửa nước tầng 90 không mở cho kẻ phàm tục! Lui lại, hoặc bị nghiền dưới thanh then sắt này!”',
    '“Trăm năm giữ đê, ta chưa từng nhượng bộ nước lũ, càng không nhượng bộ một kẻ như ngươi!”'
   ],
   trung:[
    '“Ngươi cứ phá! Đê vỡ thì kẻ chết trước là bách tính của ngươi!”',
    '“Chút vết xước ấy không làm sứt nổi một tấc thân đê của ta đâu!”'
   ],
   ne:[
    '“Nực cười! Ngươi định dùng tay không mà ngăn đại hồng thủy sao?”',
    '“Then sắt không lay chuyển. Chỉ có sức ngươi đang cạn dần thôi!”'
   ],
   taThap:[
    '“Đứng không vững nữa rồi! Bách tính dưới đê trông cậy vào một kẻ yếu ớt thế này sao?”',
    '“Bỏ cuộc đi! Nước dâng tới cổ ngươi rồi!”'
   ],
   duoi50:[
    '“Ngươi thật sự định đánh sập cả cửa nước à? Tốt, vậy ta mở van cho lũ cuốn sạch!”',
    '“Đã lâu không ai lay được móng đê này. Đỡ lấy cơn giận của nước lớn đi!”'
   ],
   duoi20:[
    '“Móng đê nứt rồi… Không được! Nếu ta đổ, ai sẽ giữ cửa nước đêm nay?!”',
    '“Thanh then sắt này nặng quá… Ta sắp không nâng nổi nữa rồi…”'
   ],
   thang:[
    '“Cửa nước vẫn đóng chặt. Kẻ cản đường đã bị dòng chảy cuốn đi.”',
    '“Đê không vỡ. Ngươi mới là kẻ vỡ trước.”'
   ],
   chet:[
    '“Đêm nay… ai đi tuần đê?”',
    '“Cửa nước… nhớ đóng trước khi triều lên…”'
   ],
   gapLaiThang:[
    '“Lại tới đập cửa nước à? Lần trước dòng lũ chưa dạy ngươi biết điều sao?”',
    '“Then sắt vẫn còn nguyên đây. Lên mà thử sức lần nữa đi!”'
   ],
   gapLaiThua:[
    '“Kẻ từng làm rạn thân đê của ta! Hôm nay ta gia cố lại rồi, ngươi đừng hòng qua!”',
    '“Lần trước ta để lọt nước. Lần này cửa đóng chết, vào đây!”'
   ]
  }
 },
 b27:{
  ten:'Dị Quân Sứ Giả',noi:'Khai Môn Đài',tinhCach:'Sứ giả Dị Quân ngạo mạn tuyệt đối, coi loài người là tế phẩm và kiến cỏ, xưng bản quân.',
  loi:{
   mo:[
    '“Chín lõi tháp vỡ rồi mà ngươi vẫn đứng trước Giới Môn sao? Đáng khen cho một con kiến biết cắn!”',
    '“Bản quân đích thân hạ xuống Khai Môn Đài là vinh dự lớn nhất đời ngươi rồi đấy, nhân loại!”'
   ],
   trung:[
    '“Nhân loại! Ngươi dám khiến bản quân đổ máu?”',
    '“Một vết rách nhỏ… Vậy mà cũng khiến ngươi thấy tự hào sao?”'
   ],
   ne:[
    '“Đánh cái bóng của bản quân cũng nhọc nhằn đến thế sao?”',
    '“Tầm nhìn của phàm nhân ngắn ngủi thật. Ngươi chém vào nơi bản quân đứng từ nửa nhịp trước rồi!”'
   ],
   taThap:[
    '“Quỳ xuống trước Giới Môn đi! Máu của kẻ mạnh nhất nhân loại sẽ là giọt Huyết Tế ngọt nhất!”',
    '“Hơi thở tàn rồi kìa! Để bản quân gạch nốt tên ngươi khỏi thế gian này!”'
   ],
   duoi50:[
    '“Khá hơn bản quân dự tính đấy! Nhưng chỉ một mình ngươi thì giữ sao nổi cánh cổng này?!”',
    '“Được! Bản quân sẽ không dùng nửa sức nữa. Nếm thử uy thế thật sự của Dị Quân đi!”'
   ],
   duoi20:[
    '“Không thể nào… Phàm nhân các ngươi… sao vẫn chưa gục ngã?!”',
    '“Ngươi có giết được bản quân thì khe nứt vẫn còn đó! Sau lưng ta còn vô số chiến quân!”'
   ],
   thang:[
    '“Hết rồi. Nhân loại cuối cùng cũng chẳng có gì đáng ngại. Mở rộng Giới Môn ra!”',
    '“Ngươi đã cố hết sức của một con kiến. Đáng tiếc, như thế vẫn chẳng thay đổi được gì.”'
   ],
   chet:[
    'Sứ giả cúi nhìn vết thương. Lần đầu tiên, hắn thôi cười.',
    '“Chưa kết thúc đâu… Huyết Tế đã đủ để bọn ta nhìn thấy thế giới này rồi…”'
   ],
   gapLaiThang:[
    '“Ồ, con kiến từng bị bản quân nghiền nát lại bò lên Khai Môn Đài à? Ngoan cố thật!”',
    '“Lần trước ngươi chết quá nhanh. Hôm nay bản quân sẽ cho ngươi thấy khoảng cách lớn đến mức nào!”'
   ],
   gapLaiThua:[
    '“Lại là ngươi! Kẻ từng làm tổn hại hóa thân của bản quân! Hôm nay ta sẽ không khinh suất nữa!”',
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
    lanh:'“Ngươi cứ thích chõ mũi vào chuyện của Liệp Hồn Đường. Hôm nay ta tự tay dọn.”',
    thuong:'“Không biết điều. Đã từ chối rượu của ta thì chỉ còn cách uống máu của chính mình.”',
    than:'“Ta từng định chia cho ngươi một phần lõi. Tiếc là ngươi lại chọn đứng sai chỗ.”',
    dongMinh:'“Quay giáo với ta ngay lúc này? Hay lắm, để ta xem ngươi học được mấy phần bản lĩnh của Liệp Hồn Đường!”'
   },
   tucGian:{
    thu:'“Thằng nhãi ranh từ bến Vô Ảnh Tân! Ngươi phá đủ chuyện của ta rồi đấy!”',
    lanh:'“Đừng thử giới hạn của ta! Một câu nữa thôi, ta lột sạch da ngươi treo trước trại!”',
    thuong:'“Cút khỏi tầm mắt ta hoặc rút vũ khí ra! Ta không rảnh nghe lũ yếu giảng đạo lý!”',
    than:'“Ta nể mặt ngươi mới nói chuyện tử tế. Đừng tưởng thế là ta không dám chém ngươi!”',
    dongMinh:'“Ta tin ngươi cầm đầu một cánh quân, vậy mà ngươi dám chĩa lưỡi về phía đường chủ này?!”'
   },
   xemThuong:{
    thu:'“Nhìn bộ dạng ngươi xem. Giống hệt lũ dân bến đò quỳ lạy xin từng đấu lúa.”',
    lanh:'“Ngươi tưởng phá được vài cái tháp là ngang hàng với ta sao? Nực cười.”',
    thuong:'“Vũ khí thì tạm được, nhưng tay cầm còn mềm lắm. Không đủ tư cách đứng trước mặt ta.”',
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
    lanh:'“Ta đã coi nhẹ một thằng nhãi từ bến nhỏ. Sai một bước, hỏng cả kế hoạch.”',
    thuong:'“Biết ngươi cứng đầu thế này, ta đã đập nát từ hồi ngươi mới phá lõi đầu tiên.”',
    than:'“Phí thật. Đáng lẽ ngươi phải là cánh tay phải của ta, không phải cái xác dưới chân ta.”',
    dongMinh:'“Ta đã chia cho ngươi quá nhiều tin mật… Đời này Cừu Liệt ta hối hận nhất là tin nhầm một người.”'
   },
   ngacNhien:{
    thu:'“Ồ… Ngươi đỡ được đòn vừa rồi mà không gãy tay? Coi bộ ta nhìn nhầm rồi.”',
    lanh:'“Khá đấy! Đà phát triển của ngươi nhanh hơn bất cứ đầu mục nào ta từng gặp.”',
    thuong:'“Không ngờ một kẻ tự mò đường từ bến đò lại có thể ép ta lùi nửa bước.”',
    than:'“Ta biết ngươi mạnh, nhưng không ngờ ngươi giấu kỹ tới mức này.”',
    dongMinh:'“Chiêu ấy ngươi luyện từ bao giờ?! Ngay cả ta cũng suýt không kịp đọc ra!”'
   },
   biThuong:{
    thu:'“Chết tiệt! Dám rạch vào mặt ta à? Ta xé xác ngươi ra làm trăm mảnh!”',
    lanh:'“Một vết thương nhỏ mà ngươi đã cười rồi sao? Trận mới bắt đầu thôi!”',
    thuong:'“Đau đấy. Đã lâu lắm rồi không ai làm đường chủ Liệp Hồn Đường phải đổ máu.”',
    than:'“Ra tay không chút nương tình… Tốt, thế mới đúng kiểu người ta từng coi trọng!”',
    dongMinh:'“Ngươi nhớ rõ điểm yếu trong thế đánh của ta đến thế sao? Đúng là nuôi ong tay áo!”'
   },
   sapThua:{
    thu:'“Không thể nào… Cừu Liệt ta tính toán cả đời, lại ngã dưới tay một thằng từ Vô Ảnh Tân sao?!”',
    lanh:'“Tay ta nặng quá… Khốn kiếp, ngươi lấy sức đâu ra mà đánh mãi không cạn?!”',
    thuong:'“Thế cục đổi rồi… Nếu ta chết ở đây, Liệp Hồn Đường cũng tan theo.”',
    than:'“Ngươi thắng được ta rồi… Nhưng không có Liệp Hồn Đường, hai phe kia cũng nuốt chửng ngươi thôi!”',
    dongMinh:'“Đừng dừng tay! Đã phản ta thì chém cho gọn, đừng làm vẻ thương hại!”'
   },
   thang:{
    thu:'“Xong một cái gai trong mắt. Lột hết đồ trên người nó mang về trại.”',
    lanh:'“Kết cục đoán trước được rồi. Kẻ yếu đừng mơ giữ lõi tháp.”',
    thuong:'“Tạm biệt. Lẽ ra ngươi nên nhận chén rượu hôm ấy.”',
    than:'“Ngươi tự chọn con đường này. Đừng trách ta nặng tay.”',
    dongMinh:'“Phản bội Cừu Liệt này chỉ có một giá. Tiếc cho một tay kiếm giỏi.”'
   },
   thua:{
    thu:'“Cười đi… Ngươi thắng ta hôm nay, nhưng kẻ cười cuối cùng chưa chắc là loài người đâu!”',
    lanh:'“Khá lắm… Liệp Hồn Đường thua dưới tay ngươi, ta nhận.”',
    thuong:'“Đời này mạnh được yếu thua. Ngươi mạnh hơn ta, cứ lấy những gì ngươi muốn.”',
    than:'“Nếu ngay từ đầu ta chịu chia ngang với ngươi… có lẽ hôm nay ta đã không nằm đây.”',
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
    '“Đánh thế này mà cũng đòi hẹn ta giao thủ? Về luyện thêm nửa mùa nữa đi.”',
    '“Tất cả bản lĩnh của ngươi chỉ có vậy thôi à? Ta còn chưa nóng tay.”'
   ],
   chocTuc:[
    '“Sao còn giữ lực? Sợ đánh thật sẽ lộ hết bài trước mặt ta à?”',
    '“Lùi nữa là ra khỏi vòng rồi đấy! Hay ngươi quen thói bỏ chạy rồi?”'
   ],
   hoiHan:[
    '“Hừ, lẽ ra ta không nên nhường ngươi chiêu đầu.”',
    '“Đánh thử với ngươi mà lại tốn sức thế này, thật mất mặt đường chủ.”'
   ],
   ngacNhien:[
    '“Ồ! Đòn vừa rồi không tệ chút nào. Ngươi giấu nghề kỹ thật đấy!”',
    '“Không ngờ ngươi đón được thế đao này. Đáng để ta đánh nghiêm túc một phen!”'
   ],
   biThuong:[
    '“Trúng rồi đấy. Nhanh tay hơn ta nghĩ, nhưng chưa đủ khiến ta chịu thua đâu.”',
    '“Một vết xước đẹp đấy. Giờ tới lượt ta trả lễ!”'
   ],
   sapThua:[
    '“Khoan… Ngươi thật sự ép được ta tới bước này trong một trận thử sức sao?!”',
    '“Hơi thở ta loạn rồi. Cứ đánh tiếp, đừng dừng giữa chừng!”'
   ],
   thang:[
    '“Đủ rồi. Ngươi còn kém ta một bậc, nhưng đã hơn khối kẻ tự xưng cao thủ.”',
    '“Thu vũ khí đi. Hôm nay ta chỉ lấy của ngươi chút thể diện thôi.”'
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
    thu:'“Lại là thằng ranh phá đám ở bến đò! Hôm nay ông băm mày ra cho cá ăn!”',
    lanh:'“Đứng lại! Đi qua địa bàn của Sát Bá này mà không nộp phí à?”',
    thuong:'“Khôn hồn thì vứt túi đồ xuống đất rồi cút! Đừng để ông phải động đao!”',
    than:'“Ơ kìa, người quen của đường chủ sao lại đứng chắn đường cướp hàng của tao thế này?”',
    dongMinh:'“Mày điên rồi à?! Người một nhà mà dám chặn xe lúa của Sát Bá này?!”'
   },
   tucGian:{
    thu:'“Mẹ kiếp! Mày chọc điên ông rồi đấy thằng nhãi!”',
    lanh:'“Cứng cổ à?! Để ông đập vỡ sọ xem bên trong có gì!”',
    thuong:'“Láo toét! Ở bến Vô Ảnh Tân chưa đứa nào dám nhìn thẳng mặt tao thế đâu!”',
    than:'“Đừng có lấy danh khách của đường chủ ra dọa tao! Chọc vào tao là tao chém tuốt!”',
    dongMinh:'“Mày phản đường thật rồi hả?! Tao mà sống về báo đường chủ, mày không yên thân đâu!”'
   },
   xemThuong:{
    thu:'“Gầy như que củi mà cũng đòi giữ kho lúa? Một tát của ông là mày nằm thẳng cẳng!”',
    lanh:'“Nhìn bộ đồ rách của mày kìa! Cướp xong cũng chẳng đáng hai đồng bạc!”',
    thuong:'“Mới cầm vũ khí được mấy hôm mà dám đứng trước mặt đầu mục Liệp Hồn Đường?”',
    than:'“Đường chủ khen mày thế nào tao mặc kệ, với tao mày vẫn chỉ là thằng nhãi thôi!”',
    dongMinh:'“Tưởng đồng minh thế nào, hóa ra đánh đấm cũng mềm oặt thế này à?”'
   },
   chocTuc:{
    thu:'“Hôm tao cướp ba xe gạo, sao mày không giỏi xông ra đi? Giờ mới dám sủa à?”',
    lanh:'“Chạy đi! Quăng cái túi tiền lại rồi chạy như chó cụp đuôi đi!”',
    thuong:'“Có ngon thì đứng im đỡ một búa của tao xem nào, nhảy nhót như khỉ thế!”',
    than:'“Mày làm ra vẻ quân tử cho ai xem? Theo Liệp Hồn Đường rồi thì tay đứa nào chả dính máu!”',
    dongMinh:'“Đánh nhau với tao làm gì? Xuống dưới mà chia gạo với lũ Đồng Tế Minh đi!”'
   },
   hoiHan:{
    thu:'“Chết tiệt… Đáng ra hôm ở kho lúa tao phải giết phắt mày cho xong chuyện!”',
    lanh:'“Khốn nạn… Hôm nay sao tao lại dẫn ít lính thế này chứ!”',
    thuong:'“Biết mày đánh đau thế này, tao đã kéo cả đội phục kích từ đầu!”',
    than:'“Tao lỡ mồm rồi… Đường chủ mà biết tao đánh khách của ngài thì tao chết chắc!”',
    dongMinh:'“Khoan đã! Tao tưởng mày chỉ dọa chơi thôi, sao mày chém thật thế?!”'
   },
   ngacNhien:{
    thu:'“Á à! Thằng nhãi hôm trước nay đánh rát tay thế cơ à?!”',
    lanh:'“Quái thật, sức ở đâu ra mà mày đỡ nổi cú bổ của tao?!”',
    thuong:'“Ối giời, suýt nữa đứt ngón tay! Mày học chiêu này ở đâu thế?!”',
    than:'“Hèn gì đường chủ để mắt tới mày… Tay mày cứng hơn tao tưởng nhiều!”',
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
    thu:'“Khốn kiếp… Đầu gối tao mềm rồi… Lũ lâu la kia chết đâu hết rồi?!”',
    lanh:'“Tha… khoan đã! Nói chuyện đàng hoàng được không, tao trả lại hàng!”',
    thuong:'“Thở không nổi nữa… Mày là người hay quái thế hả?!”',
    than:'“Dừng tay đi! Mình cùng bên Liệp Hồn Đường cả mà, đánh chết tao đường chủ không vui đâu!”',
    dongMinh:'“Đừng giết tao! Tao nhường hết chỗ hàng này cho mày!”'
   },
   thang:{
    thu:'“Ha ha ha! Cuối cùng cũng nằm bẹp! Lột sạch đồ nó mang đi anh em!”',
    lanh:'“Đã bảo nộp tiền cho nhanh mà không nghe! Ngu thì chịu!”',
    thuong:'“Tưởng thế nào, cũng chỉ chịu được vài búa của Sát Bá này!”',
    than:'“Đường chủ hỏi thì tao bảo mày tự vấp ngã nhé, ha ha!”',
    dongMinh:'“Đấy, lần sau bớt làm bộ làm tịch với anh em đi!”'
   },
   thua:{
    thu:'“Mẹ nó… Tao không phục… Đường chủ sẽ không tha cho mày đâu…”',
    lanh:'“Hự… Thôi, hàng đấy, mày lấy hết đi…”',
    thuong:'“Đen thật… Đụng đúng thứ dữ…”',
    than:'“Cứu… nói với đường chủ tao không cố ý chọc mày…”',
    dongMinh:'“Đồ phản bội… Mày cứ chờ Liệp Hồn Đường tính sổ…”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn so sức với Sát Bá à? Được, tao không dùng hết lực kẻo gãy xương mày!”',
    '“Lên đi! Đánh thắng tao thì chỗ rượu trong trại tao bao hết!”'
   ],
   tucGian:[
    '“Này! Đấu chơi thôi mà mày nhằm mặt tao mà phang thế à?!”',
    '“Máu nóng tao lên rồi đấy! Đừng trách tao vung nặng tay!”'
   ],
   xemThuong:[
    '“Đánh kiểu gãi ngứa thế này thì bao giờ mới lay nổi tao?”',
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
    '“Thấy chưa, gừng càng già càng cay! Luyện thêm đi rồi đánh lại!”'
   ],
   thua:[
    '“Thôi thôi, tao chịu thua! Mày đánh rát quá, tao giữ xương còn đi cướp hàng!”',
    '“Khá đấy! Lần này tao thua tâm phục khẩu phục, rượu tao trả!”'
   ]
  }
 },

 anh_that:{
  ma:'anh_that',maGoc:null,ten:'Ảnh Thất',phe:'liep_hon',
  tinhCach:'Thích khách Liệp Hồn Đường hồi II. Lạnh lùng, ít lời, ghét ồn ào, coi giết người là công việc.',
  that:{
   mo:{
    thu:'“Lệnh trên ghi rõ: lấy đầu ngươi trước khi trời sáng.”',
    lanh:'“Đừng kêu to. Chết trong im lặng dễ chịu hơn.”',
    thuong:'“Không thù không oán. Đường chủ trả giá, ta làm việc.”',
    than:'“Lệnh mới vừa xuống. Xin lỗi, giá mạng ngươi hôm nay cao hơn tình quen biết.”',
    dongMinh:'“Ta cũng bất ngờ khi thấy tên ngươi trên thẻ lệnh. Nhưng lệnh là lệnh.”'
   },
   tucGian:{
    thu:'“Phiền phức. Chết cho gọn đi.”',
    lanh:'“Ngươi nói nhiều quá. Đỡ dao đi.”',
    thuong:'“Làm hỏng mũi dao của ta rồi. Ngươi phải trả bằng máu.”',
    than:'“Đừng nhắc chuyện cũ. Nó chỉ làm ta mất tập trung.”',
    dongMinh:'“Đủ rồi. Đừng gọi tên ta như thể ta còn là đồng đội của ngươi.”'
   },
   xemThuong:{
    thu:'“Sơ hở khắp người. Sao ngươi sống nổi qua hồi I vậy?”',
    lanh:'“Chậm nửa nhịp. Đủ để ta cắt cổ ngươi hai lần.”',
    thuong:'“Vũ khí nặng nề, bước chân lộ liễu. Quá dễ đọc.”',
    than:'“Ngươi quen đánh với quái chậm chạp rồi. Đánh với người, ngươi còn non lắm.”',
    dongMinh:'“Ta từng xem ngươi đánh nhiều lần. Tưởng ngươi đã sửa được góc chết bên trái rồi chứ.”'
   },
   chocTuc:{
    thu:'“Đêm ở khách điếm ngươi còn không kịp mặc giáp. Hôm nay có kịp không?”',
    lanh:'“Nhìn sau lưng kìa. À không, lần này ta ở bên phải.”',
    thuong:'“Đoán thử xem mũi tiếp theo nhắm vào cổ hay vào tim?”',
    than:'“Ngươi tưởng giữ được mạng tới Thái Dương Thị là nhờ thực lực sao?”',
    dongMinh:'“Vẫn tin vào lời hứa của phe nào à? Kẻ nào trả bạc, ta giết kẻ kia.”'
   },
   hoiHan:{
    thu:'“Hừ… Đáng lẽ ta phải tẩm thêm lớp độc thứ hai.”',
    lanh:'“Lẽ ra không nên nhận hợp đồng đánh trực diện thế này.”',
    thuong:'“Tính sai tầm vũ khí của ngươi rồi. Sai lầm nghiệp dư.”',
    than:'“Giá mà ta từ chối thẻ lệnh này… Giờ thì muộn rồi.”',
    dongMinh:'“Nhận lệnh giết người từng kề vai với mình… Đúng là phi vụ dở nhất đời ta.”'
   },
   ngacNhien:{
    thu:'“Ngươi bắt kịp bóng ta? Không tệ.”',
    lanh:'“Phản xạ nhanh đấy. Ít người né được đường dao vừa rồi.”',
    thuong:'“Thú vị. Tin tình báo của đường chủ viết thiếu về ngươi rồi.”',
    than:'“Ngươi đã đổi cách di chuyển từ bao giờ? Suýt nữa ta hụt thật.”',
    dongMinh:'“Góc chết đó… ngươi cố tình để hở để bẫy ta sao?”'
   },
   biThuong:{
    thu:'“Rát thật… Dao của ngươi cũng không cùn.”',
    lanh:'“Máu rơi xuống sàn rồi. Mất dấu ẩn thân.”',
    thuong:'“Trúng vai. Không sao, tay cầm dao vẫn vững.”',
    than:'“Ngươi thật sự không do dự lấy nửa nhịp. Tốt.”',
    dongMinh:'“Chiêu này ta từng chỉ ngươi cách né… giờ ngươi dùng ngược lại lên ta.”'
   },
   sapThua:{
    thu:'“Mất quá nhiều máu… Hôm nay không hoàn thành lệnh được rồi.”',
    lanh:'“Đường rút bị chặn… Ta tính sai hoàn toàn.”',
    thuong:'“Tay run rồi. Một thích khách mà run tay thì coi như xong.”',
    than:'“Đủ rồi… Ngươi thắng. Muốn hỏi ai thuê ta thì khỏi, ngươi biết thừa.”',
    dongMinh:'“Cắt cổ cho gọn đi. Đừng để ta nằm đây chờ Liệp Hồn Đường tới xử.”'
   },
   thang:{
    thu:'“Xong việc. Về nộp thẻ lệnh.”',
    lanh:'“Gọn gàng. Không có tiếng la nào.”',
    thuong:'“Đừng trách ta. Là do ngươi đắc tội sai người.”',
    than:'“Ta sẽ không lấy đồ kỷ niệm trên người ngươi. Coi như chút nể nang cuối.”',
    dongMinh:'“Xin lỗi. Nếu có kiếp sau, đừng đứng chung đường với Liệp Hồn Đường.”'
   },
   thua:{
    thu:'“Hừ… Mạng này trả lại ngươi. Nợ coi như xóa.”',
    lanh:'“Kỹ thuật tốt. Ta thua không oan.”',
    thuong:'“Thất thủ lần đầu… cũng là lần cuối.”',
    than:'“Cẩn thận Cừu Liệt. Hắn không chỉ cử mỗi mình ta đâu.”',
    dongMinh:'“Ít nhất… chết dưới tay ngươi còn hơn chết vì độc của đường chủ.”'
   }
  },
  thachDau:{
   mo:[
    '“Thử tốc độ à? Được. Mũi dao ta đã bọc vải, nhưng đánh vào huyệt vẫn đau đấy.”',
    '“Đừng chớp mắt. Ta không báo trước khi ra tay đâu.”'
   ],
   tucGian:[
    '“Đừng đánh vào mắt. Đây là thử sức, không phải ám sát.”',
    '“Ngươi đánh nặng tay quá rồi đấy. Ta cũng tăng tốc đây.”'
   ],
   xemThuong:[
    '“Ngươi quay đầu chậm quá. Nếu là dao thật, ngươi đã nằm xuống rồi.”',
    '“Bước chân vẫn còn tiếng. Thế thì khó bắt kịp ta lắm.”'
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
    '“Nhanh đấy. Lần đầu có người ép ta phải dùng hết bước chạy trong trận thử.”'
   ],
   biThuong:[
    '“Trúng sườn. Đau thật đấy, dù là đấu thử.”',
    '“Một điểm cho ngươi. Lần tới ta không để hở nữa.”'
   ],
   sapThua:[
    '“Hết chỗ né rồi… Ngươi khép góc giỏi đấy.”',
    '“Hơi thở loạn rồi. Thêm một nhịp nữa là ta nhận thua.”'
   ],
   thang:[
    '“Xong. Góc trái của ngươi vẫn hở nửa tấc, nhớ sửa đi.”',
    '“Trận thử kết thúc. Ngươi tiến bộ hơn trước, nhưng chưa đủ nhanh.”'
   ],
   thua:[
    '“Ta nhận thua. Ngươi đọc được bước chân ta rồi.”',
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
    lanh:'“Lại thêm một kẻ muốn làm anh hùng ở Vân Lô à? Tốt, lưỡi đao ta đang khát!”',
    thuong:'“Tránh ra khỏi phố rèn hoặc đánh với ta một trận ra trò! Chọn nhanh!”',
    than:'“Ta nghe danh ngươi lâu rồi! Tiếc là hôm nay hai bên lại khác chiến tuyến!”',
    dongMinh:'“Ngươi thật sự đứng về phía đám thợ rèn kia để đánh lại ta sao?! Được, ta tiếp!”'
   },
   tucGian:{
    thu:'“Đồ ranh con! Dám chặn quân ta ngay trước cửa lò Vân Lô?!”',
    lanh:'“Đánh đấm kiểu lén lút gì thế?! Đứng thẳng lên mà đấu lực với ta!”',
    thuong:'“Chọc vào Thiết Lang này rồi thì đừng mơ bước ra khỏi Vân Lô lành lặn!”',
    than:'“Bỏ cái kiểu nói chuyện mềm mỏng đi! Đã rút vũ khí là phải đổ máu!”',
    dongMinh:'“Phản quân thì cứ nhận là phản quân! Ta ghét nhất kẻ đánh mà còn do dự!”'
   },
   xemThuong:{
    thu:'“Lũ Đồng Tế Minh hết người rồi sao mà cử mỗi mình ngươi ra giữ Vân Lô?”',
    lanh:'“Nhát đánh yếu như gõ búa đồ chơi! Thợ học việc ở đây còn đánh mạnh hơn ngươi!”',
    thuong:'“Chưa đủ nặng! Muốn cản Thiết Lang này thì phải mang thép thật ra đây!”',
    than:'“Ta cứ tưởng ngươi đánh dữ dội lắm. Hóa ra lời đồn cũng chỉ là lời đồn!”',
    dongMinh:'“Cùng uống rượu với anh em ta bao lần mà sức tay ngươi giờ kém thế này à?”'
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
    thuong:'“Ta khinh địch quá rồi… Cứ tưởng ở Vân Lô chỉ toàn đám thợ cầm búa!”',
    than:'“Phí quá! Kẻ đánh sướng tay thế này mà lại phải giết ở đây!”',
    dongMinh:'“Biết ngươi coi trọng phố rèn này thế, ta đã tự đi xin đường chủ đổi kế hoạch!”'
   },
   ngacNhien:{
    thu:'“Ha! Đỡ nổi cú bổ toàn lực của Thiết Lang ta mà không lùi?! Được đấy!”',
    lanh:'“Khá! Tay ngươi cứng hơn cả đe thép ở Vân Lô!”',
    thuong:'“Máu ta sôi lên rồi! Lâu lắm rồi mới gặp kẻ đánh ngang lực với ta!”',
    than:'“Đúng là danh bất hư truyền! Đánh với ngươi mới đáng công ta lên Vân Lô!”',
    dongMinh:'“Ngươi mạnh lên từ lúc nào thế?! Hồi trước ngươi đâu có đòn nặng cỡ này!”'
   },
   biThuong:{
    thu:'“Ha ha! Rách giáp rồi! Máu nóng chảy ra mới thấy sướng!”',
    lanh:'“Đau đấy! Càng đau, Thiết Lang ta chém càng hăng!”',
    thuong:'“Một vết sâu lắm! Đổi lại, ngươi cũng ăn của ta một đao đi!”',
    than:'“Tốt! Đánh hết sức thế mới xứng mặt hảo hán!”',
    dongMinh:'“Nhát vừa rồi hiểm thật! Ngươi muốn lấy mạng ta thật đấy à?!”'
   },
   sapThua:{
    thu:'“Grrr… Hai chân ta không nghe lời nữa… Không thể ngã ngay giữa Vân Lô được!”',
    lanh:'“Hộc… Đánh thêm một hiệp nữa đi! Ta chưa chịu gục đâu!”',
    thuong:'“Sức ngươi như trâu điên vậy… Đao của ta sắp không nâng nổi rồi!”',
    than:'“Ha… Nếu hôm nay ta ngã ở đây, ít nhất cũng là thua trong một trận ra trò!”',
    dongMinh:'“Được lắm… Chém nốt đi! Đừng để Thiết Lang ta phải quỳ!”'
   },
   thang:{
    thu:'“Vân Lô là của Liệp Hồn Đường! Còn ngươi, nằm đó mà nghe tiếng lửa cháy!”',
    lanh:'“Gục rồi à? Cũng cứng cổ đấy, nhưng vẫn kém Thiết Lang ta một bậc!”',
    thuong:'“Trận đánh khá đấy! Tiếc là kẻ mạnh hơn mới được đứng lại.”',
    than:'“Ta sẽ chôn ngươi tử tế cạnh lò rèn. Coi như kính trọng một đối thủ.”',
    dongMinh:'“Tỉnh lại đi rồi quay về đường. Lần này ta không lấy mạng ngươi.”'
   },
   thua:{
    thu:'“Khụ… Ngươi giữ được Vân Lô hôm nay… Nhưng Liệp Hồn Đường còn đông lắm…”',
    lanh:'“Ha ha… Đau thật… Chết dưới đao của kẻ mạnh không có gì phải nhục…”',
    thuong:'“Ngươi thắng rồi… Nhớ giữ lấy thanh vũ khí ấy, nó hợp với ngươi lắm…”',
    than:'“Trận hay nhất đời ta… Đáng tiếc không được uống với ngươi thêm một vò…”',
    dongMinh:'“Cừu Liệt… chắc cũng không ngờ ngươi mạnh tới mức này…”'
   }
  },
  thachDau:{
   mo:[
    '“Lên đi! Đấu sức thuần túy, không chơi bẩn, xem ai ngã trước!”',
    '“Ta ngứa tay từ sáng tới giờ! Đỡ đao của Thiết Lang đi!”'
   ],
   tucGian:[
    '“Này! Đánh thật tay vào, đừng có nương lực làm ta bực mình!”',
    '“Né mãi thế?! Đứng lại mà ăn miếng trả miếng với ta!”'
   ],
   xemThuong:[
    '“Lực thế này sao phá nổi lõi tháp? Đẩy vai mạnh lên!”',
    '“Mới vài chiêu đã thở dốc rồi à? Yếu quá đấy!”'
   ],
   chocTuc:[
    '“Nào! Đánh trúng ngực ta đi, ta cho ngươi đánh trước một cái!”',
    '“Đừng làm mất hứng! Dồn hết sức vào xem ta có lùi không!”'
   ],
   hoiHan:[
    '“Ái chà, đáng lẽ ta phải mang giáp nặng hơn vào trận đấu tập này!”',
    '“Hăng quá quên thủ, ăn ngay một cú ê cả sườn!”'
   ],
   ngacNhien:[
    '“Ha ha! Đòn này nặng thật! Suýt nữa bay luôn đao khỏi tay ta!”',
    '“Khá lắm! Ngươi giấu sức ghê thật đấy!”'
   ],
   biThuong:[
    '“Đã tay quá! Chỗ này ngày mai chắc tím ngắt!”',
    '“Đánh hay! Tới lượt ta trả lễ gấp đôi!”'
   ],
   sapThua:[
    '“Khụ… Tay ta mỏi rã rời rồi! Còn một hơi cuối, tới đây!”',
    '“Mày định đập bẹp ta thật trong trận thử sức hả?!”'
   ],
   thang:[
    '“Ha ha! Ta thắng! Đứng dậy đi, ra quán làm vài chén rồi hôm khác đánh tiếp!”',
    '“Ngươi đánh tốt lắm, nhưng về sức trâu thì vẫn thua Thiết Lang này!”'
   ],
   thua:[
    '“Thua rồi! Ha ha, lâu lắm mới có người ép ta nằm đo đất sướng thế này!”',
    '“Ngươi thắng đẹp! Lần sau rảnh nhớ tìm ta đánh lại!”'
   ]
  }
 },

 kim_bat_nuong:{
  ma:'kim_bat_nuong',maGoc:null,ten:'Kim Bát Nương',phe:'kim_hanh',
  tinhCach:'Thủ lĩnh Kim Hành Thương Hội. Không biết võ nhưng sắc sảo, tính toán từng đồng, cười mà lạnh, điều hộ vệ trong trận.',
  that:{
   mo:{
    thu:'“Ngươi phá không ít mối làm ăn của Kim Hành Thương Hội rồi đấy. Hôm nay ta tính sổ một lượt.”',
    lanh:'“Nói chuyện bằng bạc không xong thì đành nói chuyện bằng hộ vệ của ta vậy.”',
    thuong:'“Khách quan động thủ trong đất của thương hội là tự bỏ tiền túi ra đền đấy. Lên đi, các ngươi!”',
    than:'“Ta từng coi ngươi là khách quý. Đáng tiếc, món lời này ta không nhường được.”',
    dongMinh:'“Khách khanh của ta mà lại chĩa vũ khí vào chủ hội? Xem ra ta đã đầu tư nhầm người rồi.”'
   },
   tucGian:{
    thu:'“Đập nát hàng của ta thì ngươi bán cả mạng đi cũng không đủ đền!”',
    lanh:'“Mất dạy! Ta tốn công giữ giếng, giữ đèo, để kẻ như ngươi vào phá sao?!”',
    thuong:'“Hộ vệ đâu?! Giữ chặt lấy kẻ này, đừng để nó làm xước thêm một thùng hàng nào!”',
    than:'“Ta giảm giá cho ngươi bao nhiêu chuyến, vậy mà ngươi trả ơn bằng lưỡi đao à?!”',
    dongMinh:'“Bội ước với Kim Hành Thương Hội là tự cắt hết đường mua thép của mình đấy, ngươi hiểu không?!”'
   },
   xemThuong:{
    thu:'“Đánh nhau giỏi mà túi rỗng tuếch thì cũng chỉ là tên phu khuân vác biết múa đao thôi.”',
    lanh:'“Ngươi tưởng sức người đọ được với tiền bạc sao? Ta thuê mười cao thủ vẫn rẻ hơn một lõi tháp.”',
    thuong:'“Chút võ nghệ ấy ở ngoài bãi thì ghê, chứ trước bàn tính của ta chẳng đáng mấy nén bạc.”',
    than:'“Ta quý ngươi thật, nhưng đầu óc làm ăn của ngươi đúng là ngây thơ quá.”',
    dongMinh:'“Không có xưởng rèn với đá khảm của thương hội, ngươi tưởng mình lên tới đây bằng gì?”'
   },
   chocTuc:{
    thu:'“Đồng Tế Minh nợ gạo ta còn chưa trả nổi, ngươi đứng ra bênh họ thì lấy gì trả thay?”',
    lanh:'“Cứ đánh đi! Mỗi giọt máu ngươi đổ là tiền công hộ vệ ta tăng thêm, nhưng ta thừa sức trả!”',
    thuong:'“Này, đánh xong nhớ đền tiền cái bàn gỗ nhé. Nó đắt hơn thanh vũ khí trên tay ngươi đấy.”',
    than:'“Hạ vũ khí xuống bây giờ, ta chỉ tính ngươi lãi một phần thôi. Nghĩ kỹ đi!”',
    dongMinh:'“Ta biết rõ trên người ngươi đang mặc món gì. Toàn đồ từ kho của ta cả đấy!”'
   },
   hoiHan:{
    thu:'“Chết tiệt… Đáng ra ta phải nâng giá thuê gấp đôi để mời thêm tiêu đầu!”',
    lanh:'“Tính sai rồi… Không ngờ món nợ này lại tốn máu đến thế.”',
    thuong:'“Vụ làm ăn này lỗ nặng rồi… Biết thế ta đã nhượng lại lõi kia từ đầu!”',
    than:'“Thật đáng tiếc. Mất một khách sộp như ngươi, thương hội thiệt không ít.”',
    dongMinh:'“Cả đời Kim Bát Nương ta ít khi lỗ vốn. Đặt cược vào ngươi là lần lỗ đau nhất.”'
   },
   ngacNhien:{
    thu:'“Ồ… Hộ vệ hạng nhất của ta mà cũng không cản nổi ngươi à?”',
    lanh:'“Xem ra ta định giá mạng ngươi hơi thấp rồi đấy.”',
    thuong:'“Khá lắm! Với bản lĩnh này, lẽ ra ngươi phải đòi ta thêm ba phần hoa hồng.”',
    than:'“Ta biết ngươi giỏi, nhưng không ngờ một mình ngươi phá nổi cả đội hình hộ vệ!”',
    dongMinh:'“Đồ ta bán cho ngươi phát huy uy lực tới mức này sao? Thật là… vừa mừng vừa sợ.”'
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
    dongMinh:'“Nể tình những chuyến hàng trước… tha cho ta một đường lui đi!”'
   },
   thang:{
    thu:'“Trói lại, tịch thu hết đồ quý. Đủ bù tiền thiệt hại hôm nay rồi.”',
    lanh:'“Thấy chưa? Ở đời này, kẻ có tiền thuê người đánh mới là kẻ cười sau cùng.”',
    thuong:'“Lấy lại phần của thương hội thôi. Còn mạng ngươi thì ta chẳng cần.”',
    than:'“Đáng tiếc thật. Hồi sức rồi nếu muốn làm ăn lại thì cứ tới gõ cửa.”',
    dongMinh:'“Coi như một bài học đắt giá. Đừng bao giờ xé hợp đồng với Kim Bát Nương.”'
   },
   thua:{
    thu:'“Hừ… Hôm nay ta thua trắng. Nhưng sổ nợ của Kim Hành Thương Hội chưa bao giờ xóa tên ai đâu.”',
    lanh:'“Ngươi thắng rồi… Cầm lấy chìa khoá kho đi, đừng làm hỏng hàng.”',
    thuong:'“Lỗ một ván lớn… Đúng là gặp phải khách cứng.”',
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
    '“Với sức này, ta chỉ trả được nửa giá công khách khanh thôi đấy.”'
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
    '“Ôi chao! Đường đánh gọn gàng thật! Đáng đồng tiền bát gạo!”',
    '“Không ngờ ngươi phá trận hộ vệ nhanh đến thế!”'
   ],
   biThuong:[
    '“Ấy chết, mảnh gỗ văng trúng vai ta rồi! Cẩn thận chút nào!”',
    '“Trận thử mà bụi bay mù cả sổ sách của ta!”'
   ],
   sapThua:[
    '“Khoan khoan, đội của ta sắp gục hết rồi! Coi như ngươi đạt yêu cầu!”',
    '“Dừng được rồi đấy, thêm một đòn nữa là ta mất trắng tiền thuốc men!”'
   ],
   thang:[
    '“Hì, hộ vệ của Kim Hành Thương Hội đâu phải hạng xoàng! Trà nguội rồi, ngồi nghỉ đi.”',
    '“Thấy giá trị của tiền bạc chưa? Luyện thêm đi rồi quay lại thử giá mới!”'
   ],
   thua:[
    '“Ngươi thắng đẹp! Nói lời giữ lời, cửa hàng của ta mở rộng cửa đón ngươi.”',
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
    lanh:'“Hợp đồng của ta là bảo vệ hàng và chủ. Mời ngươi lui lại.”',
    thuong:'“Ta không có thù với ngươi. Nhưng ngươi đang đứng chắn đường xe của thương hội.”',
    than:'“Lệnh của Kim Bát Nương. Ta rất tiếc phải rút vũ khí trước người quen.”',
    dongMinh:'“Ngươi là khách khanh, nhưng lương của ta do bà chủ trả. Đành đắc tội.”'
   },
   tucGian:{
    thu:'“Ngươi vừa chạm tới bà chủ. Từ giờ ta không giữ tay nữa.”',
    lanh:'“Đừng coi thường quy củ của tiêu cục. Lùi lại!”',
    thuong:'“Đánh vào hàng hóa là phá luật. Ta phải hạ ngươi ngay tại đây.”',
    than:'“Đừng ép ta phải giết người mình từng tôn trọng!”',
    dongMinh:'“Ngươi phá vỡ cam kết trước. Đừng trách Hắc Tiêu này vô tình.”'
   },
   xemThuong:{
    thu:'“Đòn đánh đầy sơ hở. Cứ thế này ngươi không qua nổi ba hiệp.”',
    lanh:'“Chưa đủ lực phá thế thủ của ta.”',
    thuong:'“Ta đã hộ tống hàng qua đủ mọi đèo núi. Loại đòn này ta thấy trăm lần rồi.”',
    than:'“Hôm nay tay ngươi hơi nặng nề. Có chuyện gì làm phân tâm à?”',
    dongMinh:'“Ngươi biết rõ lối đánh của ta, mà vẫn để lộ khoảng trống thế này sao?”'
   },
   chocTuc:{
    thu:'“Ngươi chỉ có bấy nhiêu sức thôi sao? Thế thì không đủ đòi nợ thương hội đâu.”',
    lanh:'“Đánh không qua nổi ta thì đừng mơ nói chuyện với Kim Bát Nương.”',
    thuong:'“Bỏ vũ khí xuống, nộp tiền bồi thường, vẫn còn kịp giữ mạng.”',
    than:'“Ta biết ngươi không muốn chết vì chuyện này. Lui một bước đi.”',
    dongMinh:'“Thử phá thế phòng ngự của ta đi. Nếu qua được, ta để ngươi gặp bà chủ.”'
   },
   hoiHan:{
    thu:'“Ta đã đánh giá thấp sức bền của ngươi.”',
    lanh:'“Đáng lẽ ta nên báo bà chủ rút lui sớm hơn.”',
    thuong:'“Hợp đồng này khó hơn ta dự tính. Phải dốc toàn lực thôi.”',
    than:'“Giá mà hôm nay ta không trực phiên hộ tống này…”',
    dongMinh:'“Đánh thật với người từng sát cánh… đúng là điều ta ghét nhất.”'
   },
   ngacNhien:{
    thu:'“Thế đánh vừa rồi… rất chuẩn. Ngươi không phải kẻ tầm thường.”',
    lanh:'“Phá được thế thủ của ta trong hai nhịp? Hiếm gặp lắm.”',
    thuong:'“Đòn hay. Nếu ngươi vào làm tiêu đầu, thương hội trả giá không nhỏ đâu.”',
    than:'“Ngươi tiến bộ nhanh quá. Chỉ mấy hôm không gặp mà đã khác hẳn.”',
    dongMinh:'“Ta tưởng mình đã thuộc hết chiêu của ngươi rồi… Hóa ra vẫn còn bài giấu.”'
   },
   biThuong:{
    thu:'“Trúng vai. Không ảnh hưởng tay cầm vũ khí.”',
    lanh:'“Một nhát gọn. Nhưng ta chưa lùi đâu.”',
    thuong:'“Khá đau đấy. Ta sẽ siết chặt thế thủ hơn.”',
    than:'“Ra tay rất dứt khoát. Đúng phong thái cao thủ.”',
    dongMinh:'“Ngươi đánh đúng vết thương cũ của ta. Rất thông minh.”'
   },
   sapThua:{
    thu:'“Bà chủ… mau rút trước đi… Ta cản không nổi nữa rồi…”',
    lanh:'“Sức ta sắp cạn… Nhưng ta chưa ngã thì ngươi chưa bước qua được.”',
    thuong:'“Hợp đồng này… e là ta không giữ trọn được rồi.”',
    than:'“Ngươi thắng rồi… Hãy để bà chủ đi, món nợ tính lên đầu ta.”',
    dongMinh:'“Đủ rồi… Ta mất sức chiến đấu. Xin giữ lời hứa không hại dân buôn.”'
   },
   thang:{
    thu:'“Xong nhiệm vụ. Mời ngươi rời khỏi đất của thương hội.”',
    lanh:'“Hàng còn nguyên. Ta không cần lấy mạng ngươi.”',
    thuong:'“Hợp đồng hoàn tất. Lần sau xin đừng cản đoàn xe.”',
    than:'“Ta chỉ đánh ngất. Tỉnh dậy rồi hãy nói chuyện phải trái với bà chủ.”',
    dongMinh:'“Xin lỗi. Ta chỉ làm đúng bổn phận hộ vệ.”'
   },
   thua:{
    thu:'“Ta thua. Bà chủ đã đi xa rồi… nhiệm vụ của ta coi như xong.”',
    lanh:'“Bản lĩnh của ngươi xứng đáng với tiền thưởng cao nhất…”',
    thuong:'“Một trận thua sạch sẽ. Ta không oán trách.”',
    than:'“Ngươi thật sự đã mạnh hơn ta nhiều rồi…”',
    dongMinh:'“Ít nhất… ta đã giữ trọn chữ tín tới hơi thở cuối.”'
   }
  },
  thachDau:{
   mo:[
    '“Giao thủ để rèn tay? Ta nhận. Mời ngươi ra chiêu trước.”',
    '“Ta quen đánh phòng ngự. Ngươi cứ dốc hết sức tấn công đi.”'
   ],
   tucGian:[
    '“Đòn vừa rồi hơi quá giới hạn đấu thử. Xin cẩn thận hơn.”',
    '“Nếu ngươi muốn đánh rát hơn, ta cũng sẵn sàng đáp lại.”'
   ],
   xemThuong:[
    '“Nhịp đánh còn đều quá, rất dễ đoán hướng.”',
    '“Sức này chưa đủ xuyên qua lớp giáp tiêu sư đâu.”'
   ],
   chocTuc:[
    '“Ngươi đang thăm dò à? Đánh thật mạnh vào, ta đỡ được.”',
    '“Góc đó ta đóng kín rồi. Tìm đường khác đi.”'
   ],
   hoiHan:[
    '“Ta lùi hơi muộn nửa bước. Lỗi của ta.”',
    '“Chủ quan trong trận đấu thử là thói quen xấu.”'
   ],
   ngacNhien:[
    '“Tốt lắm! Đòn chuyển hướng vừa rồi rất khó đỡ.”',
    '“Lực xuyên giáp mạnh thật. Đáng để học hỏi.”'
   ],
   biThuong:[
    '“Trúng rõ ràng. Tay ta tê cả rồi.”',
    '“Ngươi tìm được khe hở rồi đấy. Ta phải đổi thế.”'
   ],
   sapThua:[
    '“Thế thủ của ta vỡ rồi. Thêm một chiêu nữa là ta chịu thua.”',
    '“Khá lắm… Ta không còn đủ sức giữ thế lâu hơn.”'
   ],
   thang:[
    '“Đủ rồi. Đòn của ngươi rất mạnh, chỉ cần thêm chút kiên nhẫn khi gặp đối thủ thủ chắc.”',
    '“Ta thắng nửa chiêu. Hôm nào rảnh lại mời ngươi chỉ giáo.”'
   ],
   thua:[
    '“Ta nhận thua. Trận giao thủ rất sảng khoái.”',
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
    thuong:'“Cất vũ khí đi. Ta không muốn đổ máu với người cùng quê, nhưng ta cũng không để ngươi đi qua.”',
    than:'“Ta không ngờ có ngày hai ta lại rút vũ khí thật trước mặt nhau. Nói ta nghe, vì sao?”',
    dongMinh:'“Ngươi từng gánh chung gánh nặng với Đồng Tế Minh. Nếu thật sự muốn cắt đứt, vậy dùng kiếm mà nói.”'
   },
   tucGian:{
    thu:'“Dân bến đò vừa mất nhà vì quái, giờ lại mất cơm vì ngươi! Đỡ kiếm!”',
    lanh:'“Đừng đem mạng người thường ra đổi lấy vài lõi tháp! Ta không dung thứ chuyện đó!”',
    thuong:'“Ngươi đang đạp lên công sức của biết bao người giữ bến đấy, có biết không?!”',
    than:'“Đủ rồi! Đừng ép ta phải coi ngươi như kẻ thù của Đồng Tế Minh!”',
    dongMinh:'“Ta tin giao lưng cho ngươi, giờ ngươi quay sang làm hại dân chúng sao?!”'
   },
   xemThuong:{
    thu:'“Học được vài chiêu của Liệp Hồn Đường mà tưởng mình là cao thủ thiên hạ rồi sao?”',
    lanh:'“Đường đánh của ngươi đầy sát khí nhưng thiếu gốc rễ. Kiếm như thế không giữ được gì lâu đâu.”',
    thuong:'“Nhanh hơn hồi rời bến đấy, nhưng tâm còn vội quá.”',
    than:'“Ngươi đánh mạnh đấy, nhưng đừng tưởng thế là đủ để ta nhượng bộ.”',
    dongMinh:'“Ta dạy ngươi cách giữ thế đứng từ ngày đầu. Đừng dùng đúng thế đó mà để hở sườn.”'
   },
   chocTuc:{
    thu:'“Anh trai ngươi chết ở đầu cầu để cứu dân chạy. Còn ngươi bây giờ đang đứng về phía ai?”',
    lanh:'“Nhìn lại xem sau lưng ngươi còn ai đứng cùng không, hay chỉ còn đống vàng lạnh ngắt?”',
    thuong:'“Rút hết sức ra đi. Nếu ngươi chỉ có chừng ấy thì đừng mơ cướp lõi khỏi tay ta.”',
    than:'“Đánh đi, đừng do dự. Đã đứng khác bờ rồi thì nương tay chỉ hại cả hai.”',
    dongMinh:'“Lẽ nào những lời ngươi hứa với dân bến Vô Ảnh Tân đều là nói cho vui miệng?”'
   },
   hoiHan:{
    thu:'“Đáng lẽ ngày rời bến ta phải giữ ngươi lại, không để ngươi đi lạc tới mức này.”',
    lanh:'“Ta đã mềm lòng quá lâu… Để chuyện đi tới bước này, lỗi một phần ở ta.”',
    thuong:'“Ta chưa từng muốn chĩa kiếm vào người còn sống sót ở Vô Ảnh Tân.”',
    than:'“Nếu hôm ấy ta chia rõ ranh giới từ sớm, hôm nay hai ta đã không phải đổ máu.”',
    dongMinh:'“Mất đi một người như ngươi… là vết đau lớn nhất của Đồng Tế Minh.”'
   },
   ngacNhien:{
    thu:'“Khá lắm… Sức kiếm này không còn là cậu thanh niên ở bến đò năm nào nữa.”',
    lanh:'“Ngươi đỡ được thế kiếm giữ cầu của ta? Không đơn giản chút nào.”',
    thuong:'“Nhanh và chắc hơn ta tưởng nhiều. Ngươi đã đi qua không ít trận sinh tử.”',
    than:'“Ngươi thật sự đã trưởng thành tới mức ép ta phải lùi bước rồi sao?”',
    dongMinh:'“Chiêu ấy… ngươi đã vượt qua cả điều ta từng hình dung về ngươi.”'
   },
   biThuong:{
    thu:'“Một vết chém sâu đấy. Nhưng chừng nào ta còn đứng, dân sau lưng ta còn đường chạy.”',
    lanh:'“Đau đấy. Nhưng ta đã quen chịu đòn để giữ người rồi.”',
    thuong:'“Tay ngươi vững hơn trước nhiều. Tới lượt ta nghiêm túc.”',
    than:'“Ngươi thật sự hạ thủ… Được, ta không giữ tình cũ nữa.”',
    dongMinh:'“Trúng đúng chỗ ta hay hở… Quả nhiên người hiểu ta nhất vẫn là ngươi.”'
   },
   sapThua:{
    thu:'“Khụ… Kiếm ta nặng quá rồi… Nhưng ta không quỳ trước kẻ bán đứng dân bến đò!”',
    lanh:'“Sức già không theo kịp ngươi nữa rồi… Các anh em, đưa dân rút trước đi!”',
    thuong:'“Thế kiếm ta đã loạn… Có lẽ thời của ta thật sự sắp hết rồi.”',
    than:'“Ngươi thắng rồi… Nếu còn chút tình cũ, xin đừng làm hại người trong đội canh.”',
    dongMinh:'“Đủ rồi… Ta thua. Chỉ mong ngươi nhớ vì sao mình cầm vũ khí rời bến ngày ấy.”'
   },
   thang:{
    thu:'“Bỏ vũ khí xuống. Ta không giết ngươi, nhưng đừng bao giờ bước chân về bến nữa.”',
    lanh:'“Ngươi còn thiếu một cái gốc để thắng ta. Đi đi, và nghĩ lại con đường mình chọn.”',
    thuong:'“Dừng ở đây thôi. Ta không muốn thêm nấm mộ nào nữa.”',
    than:'“Nghỉ đi. Khi nào ngươi tỉnh táo lại, cửa Đồng Tế Minh vẫn để ngỏ.”',
    dongMinh:'“Cầm lấy thuốc mà băng bó. Dù thế nào, ta cũng không hạ sát đồng đội cũ.”'
   },
   thua:{
    thu:'“Khụ… Ta thua rồi… Chỉ tiếc không giữ nổi bến trước những kẻ như ngươi…”',
    lanh:'“Ngươi mạnh hơn ta… Nhưng sức mạnh không có người đi cùng rồi cũng sẽ gãy…”',
    thuong:'“Kiếm của ta dừng ở đây… Phần đường phía trước, ngươi tự gánh lấy đi…”',
    than:'“Ngươi vượt qua ta thật rồi… Đừng để Đồng Tế Minh tan rã…”',
    dongMinh:'“Ta yên tâm rồi… Có kẻ mạnh hơn ta ở lại, dân trên đê sẽ còn đường sống…”'
   }
  },
  thachDau:{
   // Sự kiện 21 (Ngang tay): Vân Đằng thách đấu thử sức, không phải để giết.
   mo:{
    thu:'“Ta không ưa cách ngươi làm việc, nhưng muốn xem kẻ ngang ngửa với ta rốt cuộc có bản lĩnh gì. Rút vũ khí đi!”',
    lanh:'“Đứng vào khoảng trống này. Trận này chỉ thử sức, không lấy mạng. Để ta xem ngươi đi xa tới đâu rồi.”',
    thuong:'“Lâu rồi ta chưa rút kiếm trước người cùng hàng. Hôm nay ta với ngươi đấu một trận sòng phẳng, không giữ tay.”',
    than:'“Nghe tin ngươi phá tới lõi thứ bảy, ta mừng lắm. Nào, cho lão già này thử xem tay cậu nay nặng cỡ nào!”',
    dongMinh:'“Cậu đã đuổi kịp ta rồi đấy. Đừng nể mặt tiền bối, hôm nay hai ta đánh một trận thật đã tay!”'
   },
   tucGian:[
    '“Đừng có nương tay với ta! Coi thường một lão già như thế là thất lễ đấy!”',
    '“Ta bảo đánh hết sức mà! Dùng nửa lực thế này thì thử được cái gì?!”'
   ],
   xemThuong:[
    '“Thế đứng còn hơi cao. Gặp Cừu Liệt mà đứng thế này là ăn đòn ngay.”',
    '“Nhát vừa rồi nhanh nhưng nông. Dồn lực từ hông lên đi!”'
   ],
   chocTuc:[
    '“Nào, bước lên đi! Sợ làm xước thanh kiếm cũ của ta sao?”',
    '“Ta đứng yên đây này. Nếu ngươi đẩy nổi ta lùi một bước, ta nhận thua luôn!”'
   ],
   hoiHan:[
    '“Chà, nói mạnh miệng quá… Suýt chút nữa ta phải lùi hai bước thật!”',
    '“Già rồi mà còn ham đấu lực với người trẻ, khớp vai ta kêu răng rắc rồi đây này.”'
   ],
   ngacNhien:[
    '“Hay lắm! Đường đánh vừa rồi sắc hơn ta tưởng rất nhiều!”',
    '“Ồ! Ngươi hóa giải được kiếm thế giữ cầu của ta rồi sao? Thật đáng mừng!”'
   ],
   biThuong:[
    '“Trúng vai rồi! Đau điếng đấy, nhưng ta thích sự dứt khoát này!”',
    '“Ha ha, lâu lắm rồi mới có người đánh rách tay áo ta trong trận thử sức!”'
   ],
   sapThua:[
    '“Hơi thở ta ngắn lại rồi… Xem ra hôm nay ta thật sự không giữ nổi thế thượng phong nữa.”',
    '“Thêm một chiêu nữa đi! Cho ta thấy trọn vẹn bản lĩnh của ngươi!”'
   ],
   thang:[
    '“Đủ rồi, dừng kiếm! Ngươi gần ngang tay ta rồi, chỉ thiếu thêm chút bình tĩnh ở nhịp cuối.”',
    '“Hôm nay ta còn giữ được mặt mũi. Nhưng độ nửa hồi nữa, chắc ta không đỡ nổi ngươi đâu.”'
   ],
   thua:[
    '“Ta thua rồi. Thu kiếm đi — từ hôm nay, ngươi đứng cùng hàng với ta, không còn là kẻ đi sau nữa.”',
    '“Tốt lắm! Thua dưới tay ngươi là chuyện khiến ta nhẹ lòng nhất từ lúc quái tràn vào bến tới giờ.”'
   ]
  }
 },

 han_dao:{
  ma:'han_dao',maGoc:'n14',ten:'Hàn Đao',phe:'dong_te',
  tinhCach:'Cao thủ giữ đèo ở Thái Dương Thị (Đồng Tế Minh). Lạnh lẽo, kỷ luật quân ngũ, ít nói thừa, sắc như đao.',
  that:{
   mo:{
    thu:'“Kẻ địch của Đồng Tế Minh. Không cần nói nhiều, rút đao đi.”',
    lanh:'“Ngươi không có giấy thông hành của trạm đèo. Lui lại hoặc đánh.”',
    thuong:'“Ta giữ đèo này theo lệnh Vân Đằng. Ai phá quy củ đều phải qua lưỡi đao của ta.”',
    than:'“Ta từng coi ngươi là chiến hữu. Nếu ngươi bước tiếp một bước, ta coi đó là tuyên chiến.”',
    dongMinh:'“Quân lệnh không chừa người quen. Nếu ngươi thật sự đối đầu Đồng Tế Minh, ta buộc phải ra tay.”'
   },
   tucGian:{
    thu:'“Phá chốt đèo là đẩy dân vào miệng quái. Đáng chết!”',
    lanh:'“Câm miệng và đỡ đao! Ta không nghe lời biện hộ của kẻ gây rối.”',
    thuong:'“Ngươi vừa làm bị thương lính gác của ta. Món này tính ngay tại chỗ.”',
    than:'“Đừng đem tình cũ ra mặc cả khi tay ngươi đang cầm vũ khí!”',
    dongMinh:'“Phản quân trên đèo là tội nặng nhất. Đừng mong ta hạ đao nhẹ!”'
   },
   xemThuong:{
    thu:'“Đánh loạn xạ, không có hàng ngũ. Thứ này gặp đội tuần của ta cũng đủ gục.”',
    lanh:'“Chậm. Một lính mới trên đèo còn thu đao nhanh hơn ngươi.”',
    thuong:'“Lực có, nhưng bước chân thừa quá nhiều.”',
    than:'“Ngươi quên cách giữ khoảng cách rồi sao? Đánh thế này rất dễ chết.”',
    dongMinh:'“Cùng luyện một bài với ta mà giờ ngươi đánh cẩu thả thế này à?”'
   },
   chocTuc:{
    thu:'“Chạy về phía Liệp Hồn Đường đi, ở đây không có chỗ cho ngươi.”',
    lanh:'“Gió đèo lạnh lắm, đừng để máu ngươi chảy uổng ở đây.”',
    thuong:'“Tiến lên đi. Đứng xa thế thì làm sao qua được chốt?”',
    than:'“Nếu còn do dự thì hạ vũ khí xuống. Ta không muốn chém người chưa sẵn sàng.”',
    dongMinh:'“Dốc hết bản lĩnh ra xem nào, đừng làm mất mặt danh hiệu đồng minh.”'
   },
   hoiHan:{
    thu:'“Đáng lẽ ta nên khóa cổng đèo sớm hơn.”',
    lanh:'“Tính sai lực đánh của đối phương. Sơ suất.”',
    thuong:'“Ta đã coi nhẹ một kẻ đi một mình.”',
    than:'“Trận này… lẽ ra không bao giờ nên xảy ra.”',
    dongMinh:'“Phải rút đao với đồng đội cũ… là lệnh khó thi hành nhất đời ta.”'
   },
   ngacNhien:{
    thu:'“Đỡ được đao lạnh của ta? Khá đấy.”',
    lanh:'“Tốc độ thu đòn rất gọn. Không phải hạng tầm thường.”',
    thuong:'“Chiêu vừa rồi sắc lắm. Ta phải dùng toàn lực.”',
    than:'“Ngươi đã sửa được hết điểm yếu trước kia rồi sao? Tốt.”',
    dongMinh:'“Đòn ấy quá hiểm. Nếu không quen lối đánh của ngươi, ta đã trúng nặng.”'
   },
   biThuong:{
    thu:'“Chỉ là vết rách ngoài da. Chốt đèo vẫn chưa mở.”',
    lanh:'“Khá đau. Nhưng tay cầm đao của ta không run.”',
    thuong:'“Trúng sườn. Ngươi đánh rất chuẩn.”',
    than:'“Ngươi không nương tay. Tốt, ta cũng vậy.”',
    dongMinh:'“Máu của cả hai đều đổ rồi. Không còn đường quay lại.”'
   },
   sapThua:{
    thu:'“Khụ… Lính gác, đóng cổng đèo lại! Mặc kệ ta!”',
    lanh:'“Tay ta tê cứng rồi… Nhưng ta chưa lùi khỏi vạch này.”',
    thuong:'“Sức ta đã cạn. Ngươi quả thật mạnh hơn.”',
    than:'“Đủ rồi… Ta không còn giữ nổi đao nữa. Xin đừng hại lính trên đèo.”',
    dongMinh:'“Ngươi thắng… Hãy thay ta giữ an toàn cho đoàn dân qua đèo.”'
   },
   thang:{
    thu:'“Trói lại, giải ra khỏi địa phận Thái Dương Thị.”',
    lanh:'“Đèo vẫn giữ vững. Đừng quay lại gây chuyện.”',
    thuong:'“Xong trận. Đưa người này đi băng bó rồi đuổi khỏi trạm.”',
    than:'“Ngươi thua rồi. Nghỉ ngơi đi, rồi nói chuyện như người lớn.”',
    dongMinh:'“Ta chỉ đánh rơi vũ khí của ngươi. Hy vọng lần sau ta đứng cùng một phía.”'
   },
   thua:{
    thu:'“Hừ… Chốt đèo vỡ rồi… Lỗi của Hàn Đao này…”',
    lanh:'“Đao của ngươi nhanh hơn ta nửa nhịp. Ta nhận thua.”',
    thuong:'“Ngươi mạnh hơn ta. Đi đi.”',
    than:'“Nhờ ngươi… báo cho Tần Sa biết đèo này cần thêm người…”',
    dongMinh:'“Được thua dưới tay một chiến binh như ngươi… ta không hối tiếc.”'
   }
  },
  thachDau:{
   mo:[
    '“Tập đao à? Tốt. Đứng vững, ta không đánh kiểu hoa mỹ.”',
    '“Vào thế đi. Để ta xem phản xạ của ngươi dưới gió đèo thế nào.”'
   ],
   tucGian:[
    '“Tập trung vào! Lơ đễnh trên chiến trường là mất mạng đấy!”',
    '“Đừng đánh bừa bãi! Giữ đúng nhịp thở và khoảng cách!”'
   ],
   xemThuong:[
    '“Chân sau còn yếu. Gặp đòn nặng là bật ngửa ngay.”',
    '“Ra đòn quá sớm, để lộ hết ý định.”'
   ],
   chocTuc:[
    '“Mới thế đã lùi rồi à? Tiến lên ép góc ta xem nào.”',
    '“Đao ta đang để hở bên phải. Có dám đánh vào không?”'
   ],
   hoiHan:[
    '“Ta đọc nhầm bước chân ngươi. Một lỗi đáng chê.”',
    '“Chủ quan một nhịp là mất thế ngay.”'
   ],
   ngacNhien:[
    '“Gọn! Đòn vừa rồi rất đúng thời điểm.”',
    '“Khá lắm, ngươi phá được thế ép của ta rồi.”'
   ],
   biThuong:[
    '“Trúng vai. Đòn tập mà lực thật đấy.”',
    '“Tốt, vết bầm này đáng để ta nhớ.”'
   ],
   sapThua:[
    '“Hết thế đỡ rồi. Ngươi ép rất chặt.”',
    '“Thêm một đòn nữa là ta hạ đao.”'
   ],
   thang:[
    '“Dừng. Ngươi đánh tiến bộ hơn trước, nhưng góc thu đao vẫn chậm nửa nhịp.”',
    '“Hôm nay tới đây thôi. Nghỉ rồi mai tập tiếp.”'
   ],
   thua:[
    '“Ta thua. Tay đao của ngươi đã cứng hơn ta rồi.”',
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
    lanh:'“Này! Đứng yên đó! Kẻ không rõ trắng đen thì đừng hòng bước vào xưởng của Đồng Tế Minh!”',
    thuong:'“Ai cho ngươi tự tiện xông vào đây?! Rút vũ khí ra, nói chuyện bằng nắm đấm!”',
    than:'“Khoan đã… Ngươi nói thật đấy à?! Ta coi ngươi như anh em mà giờ ngươi đánh ta?!”',
    dongMinh:'“Mẹ kiếp, ta không tin nổi mắt mình nữa! Đồng minh kiểu gì mà quay đầu cắn lại thế hả?!”'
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
    thu:'“Chết tiệt… Nóng đầu xông lên trước nên dính bẫy của nó rồi!”',
    lanh:'“Khốn nạn… Ta quên mất giữ thế thủ!”',
    thuong:'“Hăng quá hóa dở… Đáng lẽ phải nghe Tạ Hải dặn mà đánh chậm lại!”',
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
    lanh:'“Đau ra trò đấy! Nhưng Lôi Chấn này không dễ gục đâu!”',
    thuong:'“Một vết sâu lắm! Chuẩn bị ăn đòn trả lại đi!”',
    than:'“Mày đánh thật luôn hả?! Được, đừng trách tao không nể nữa!”',
    dongMinh:'“Rát thật… Cả vết chém này lẫn chuyện mày phản bội đều rát như nhau!”'
   },
   sapThua:{
    thu:'“Hộc… Không thể thua tên này giữa Vân Lô được… Đứng dậy nào chân ơi!”',
    lanh:'“Mẹ kiếp… Mắt ta hoa cả lên rồi… Nhưng ta còn chưa ngã!”',
    thuong:'“Khỏe như quái vật… Tay ta hết nhấc nổi rồi!”',
    than:'“Thôi… Ngươi thắng rồi… Đừng đốt xưởng của đám thợ là được…”',
    dongMinh:'“Ta thua… Muốn giết thì giết nhanh đi, đừng nhìn ta bằng ánh mắt đó!”'
   },
   thang:{
    thu:'“Đấy! Cho chừa cái thói tới Vân Lô quậy phá! Lôi nó ra ngoài!”',
    lanh:'“Thấy sức của Lôi Chấn này chưa? Lần sau liệu hồn!”',
    thuong:'“Nằm đó mà suy nghĩ lại đi! Đánh không lại thì đừng có gây sự!”',
    than:'“Hừ! Ta đánh cho tỉnh ra thôi! Khi nào thông suốt thì quay lại uống rượu!”',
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
    '“Ha ha! Muốn đấu lực với Lôi Chấn ta à? Vào đây, không được chạy vòng vòng nhé!”',
    '“Lâu rồi xương cốt mốc meo hết cả! Đánh một trận cho ra mồ hôi nào!”'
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
    '“Hớ hênh quá… Quên mất ngươi đánh nhanh hơn ta!”'
   ],
   ngacNhien:[
    '“Chà! Quả vừa rồi nghe tiếng nổ luôn đấy! Khỏe thật!”',
    '“Ha ha! Suýt nữa ngã ngửa! Ngươi tiến bộ kinh người!”'
   ],
   biThuong:[
    '“Ui da! Sưng vù lên rồi đây này! Tới lượt ta trả lễ!”',
    '“Đánh rát tay thật! Sướng quá!”'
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
    thu:'“Trên con đê này có hàng trăm mạng dân đang trú. Ngươi muốn bước qua thì phải bước qua xác ta trước.”',
    lanh:'“Mạt Thế Đê không chào đón kẻ gây loạn. Xin mời quay gót.”',
    thuong:'“Ta không thích đánh nhau với người sống khi quái còn đầy ngoài kia. Nhưng ngươi ép ta phải ra tay.”',
    than:'“Ta biết ngươi có lý do riêng. Nhưng nhiệm vụ của ta là giữ con đê này, đành xin lỗi.”',
    dongMinh:'“Sau tất cả những gì chúng ta cùng giữ ở Mạt Thế Đê… ngươi thật sự muốn đối đầu với ta sao?”'
   },
   tucGian:{
    thu:'“Ngươi đang mở cửa đê cho lũ quái tràn vào đấy! Ta không bao giờ tha thứ!”',
    lanh:'“Dân chúng đã quá khổ rồi, đừng đổ thêm máu ở đây nữa!”',
    thuong:'“Đừng chạm vào cửa nước! Bước thêm một bước là ta hạ sát thật!”',
    than:'“Dừng lại đi! Ngươi có thấy trẻ con đang nấp sau mấy tấm bạt kia không?!”',
    dongMinh:'“Vân Đằng tin tưởng ngươi đến phút cuối, vậy mà ngươi đối xử với người trên đê thế này sao?!”'
   },
   xemThuong:{
    thu:'“Ngươi chỉ biết phá, chẳng biết giữ thứ gì. Đòn đánh cũng nông cạn như vậy.”',
    lanh:'“Mạnh mà không có kỷ luật thì đứng trước sóng lớn cũng đổ thôi.”',
    thuong:'“Đòn đánh của ngươi vội quá. Giữ đê cần sức bền, không phải vài nhát bốc đồng.”',
    than:'“Ngươi mệt rồi. Đừng cố gồng nữa, hãy hạ vũ khí xuống.”',
    dongMinh:'“Lòng ngươi đang loạn nên đường đánh mới rời rạc thế kia.”'
   },
   chocTuc:{
    thu:'“Ngươi định cướp hết cả chỗ gạo cuối cùng trên đê à? Vào đây mà lấy!”',
    lanh:'“Nếu ngươi muốn mang danh kẻ phá Mạt Thế Đê, cứ đánh tiếp đi.”',
    thuong:'“Ta đứng đây cả đêm cũng được. Còn ngươi cầm cự được bao lâu?”',
    than:'“Nhìn thẳng vào mắt ta rồi đánh xem tay ngươi có vững không.”',
    dongMinh:'“Hạ ta rồi, ngươi định nói gì với bà con Đồng Tế Minh?”'
   },
   hoiHan:{
    thu:'“Ta đã quá tin vào thỏa thuận ngoài mặt mà lơ là phòng bị.”',
    lanh:'“Đáng lẽ ta nên bố trí thêm người canh cửa đê từ sớm.”',
    thuong:'“Mỗi giọt máu đổ giữa người với người đều là thêm một phần sức cho Huyết Tế… thật uổng phí.”',
    than:'“Giá mà ta nói chuyện rõ ràng với ngươi sớm hơn một ngày…”',
    dongMinh:'“Ta gánh thay Vân Đằng, lại không giữ nổi người đồng hành tốt nhất của ông ấy…”'
   },
   ngacNhien:{
    thu:'“Sức đánh này… Ngươi thật sự không phải kẻ tầm thường.”',
    lanh:'“Thế đánh rất chắc. Hiếm ai đứng vững trên mặt đê trơn thế này.”',
    thuong:'“Đòn hay đấy. Quả nhiên tin đồn về ngươi từ ba hồi trước không hề quá lời.”',
    than:'“Ngươi đã mạnh tới mức này rồi sao… Nếu đứng cùng phía thì tốt biết mấy.”',
    dongMinh:'“Ta từng thấy Vân Đằng đánh, nay thấy bóng dáng sức mạnh đó ở ngươi.”'
   },
   biThuong:{
    thu:'“Vết thương nhỏ. Đê chưa vỡ thì ta chưa lùi.”',
    lanh:'“Đau đấy, nhưng ta vẫn đứng vững.”',
    thuong:'“Nhát chém gọn. Ta phải giữ thế chặt hơn.”',
    than:'“Ngươi đánh không chút ngập ngừng… Được, ta hiểu quyết tâm của ngươi rồi.”',
    dongMinh:'“Máu trên đê lại chảy… lần này lại từ tay người mình từng tin.”'
   },
   sapThua:{
    thu:'“Khụ… Đóng cửa phụ lại… Đừng để dân bị liên lụy…”',
    lanh:'“Sức ta sắp hết rồi… Nhưng ta không giao chìa khóa đê đâu!”',
    thuong:'“Ta cầm cự tới giới hạn rồi… Ngươi mạnh hơn ta nhiều.”',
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
    thuong:'“Sức ta chỉ tới đây… Phần sau tùy lương tâm ngươi…”',
    than:'“Chăm sóc cho bà con giúp ta… Vân Đằng đã tin ngươi…”',
    dongMinh:'“Nếu có một người đủ sức thay ta giữ đê… có lẽ chính là ngươi…”'
   }
  },
  thachDau:{
   mo:[
    '“Muốn kiểm tra thế thủ trước khi lên Khai Môn Đài à? Được, để ta làm bia đỡ cho ngươi.”',
    '“Mặt đê trơn lắm, cẩn thận bước chân. Nào, mời ngươi đánh trước.”'
   ],
   tucGian:[
    '“Cẩn thận chút! Chỗ này gần dây cứu hộ của dân, đừng đánh văng đồ ra đó!”',
    '“Hơi quá tay rồi đấy! Để ta siết lại nhịp trận này!”'
   ],
   xemThuong:[
    '“Đòn này chưa đủ phá lớp phòng ngự của ta đâu. Dồn lực thêm đi.”',
    '“Nhịp thở của ngươi hơi gấp, đánh dài hơi sẽ đuối đấy.”'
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
    '“Lực đánh rất sâu. Lên Khai Môn Đài chắc chắn sẽ có ích lớn.”'
   ],
   biThuong:[
    '“Trúng vai rồi! Đau ra phết, coi như ta học thêm một bài.”',
    '“Đòn vừa rồi xuyên qua thế thủ của ta luôn. Khá lắm!”'
   ],
   sapThua:[
    '“Tay ta mỏi rồi… Thêm một đợt nữa là ta chịu thua đấy.”',
    '“Ngươi ép sát quá, ta không còn chỗ xoay người nữa.”'
   ],
   thang:[
    '“Đủ rồi. Đánh rất tốt, chỉ cần giữ sức cho những trận kéo dài hơn.”',
    '“Ta thắng nhờ quen mặt đê thôi. Nghỉ uống bát nước nóng đã.”'
   ],
   thua:[
    '“Ta nhận thua. Ngươi đã đủ sức gánh trận lớn trên Khai Môn Đài rồi.”',
    '“Khá lắm! Nhìn ngươi đánh thế này, lòng ta vững hơn nhiều.”'
   ]
  }
 },

 vu_hung:{
  ma:'vu_hung',maGoc:'n30',ten:'Vũ Hùng',phe:'dong_te',
  tinhCach:'Cao thủ giữ đê của Đồng Tế Minh. Vạm vỡ, hào sảng, trọng nghĩa khí, che chở trẻ nhỏ và dân thường.',
  that:{
   mo:{
    thu:'“Đứng sau lưng ta đi mấy đứa nhỏ! Còn ngươi, kẻ chuyên hại dân lành — bước lên gặp Vũ Hùng này!”',
    lanh:'“Này! Chỗ này toàn đàn bà trẻ con lánh nạn. Muốn đánh nhau thì ra đây đánh với ta!”',
    thuong:'“Ta không rõ ngươi có chuyện gì, nhưng cầm vũ khí xông vào khu dân cư là sai rồi. Dừng tay lại!”',
    than:'“Cậu làm gì thế hả?! Có chuyện gì thì ngồi xuống nói, sao lại rút vũ khí ở đây?!”',
    dongMinh:'“Này anh bạn! Đừng làm ta thất vọng chứ! Nếu cậu thật sự đứng bên kia, ta không nhường đâu!”'
   },
   tucGian:{
    thu:'“Dám dọa trẻ con trên đê à?! Ta đập cho ngươi nhớ đời!”',
    lanh:'“Hèn hạ! Có giỏi thì nhằm vào ngực Vũ Hùng ta mà đánh!”',
    thuong:'“Bớt lộng hành lại đi! Ở Mạt Thế Đê này chưa tới lượt ngươi làm càn!”',
    than:'“Ta nóng máu rồi đấy! Đừng để tình nghĩa bấy lâu tan tành vì một phút hồ đồ!”',
    dongMinh:'“Cậu quên mất ai từng che lưng cho nhau ngoài bãi cát rồi sao?!”'
   },
   xemThuong:{
    thu:'“Thân hình nhỏ thó mà hung hăng quá nhỉ! Đòn thế này chẳng đủ gãi ngứa cho ta!”',
    lanh:'“Nhát đánh yếu ớt thế kia mà đòi dọa ai? Về ăn thêm cơm đi!”',
    thuong:'“Cố lên chút nữa! Đánh thế này không qua nổi cánh tay ta đâu!”',
    than:'“Hôm nay cậu đánh thiếu lực lắm. Chắc chính cậu cũng biết mình đang làm chuyện sai!”',
    dongMinh:'“Cậu không muốn đánh thật thì cất vũ khí đi! Đừng đánh nửa vời thế!”'
   },
   chocTuc:{
    thu:'“Tới đây! Một mình Vũ Hùng ta đủ chắn hết đòn của ngươi!”',
    lanh:'“Đừng có lấm lét nhìn sang phía dân thường! Đối thủ của ngươi đứng ngay đây!”',
    thuong:'“Nào, thử xem ngươi có xô nổi tảng đá này không!”',
    than:'“Đánh đi! Đánh xong một trận cho tỉnh cái đầu ra!”',
    dongMinh:'“Hồi trước cậu đánh quái oai phong lắm mà, sao giờ quay sang bắt nạt người nhà?!”'
   },
   hoiHan:{
    thu:'“Chà… Mải che cho đám nhỏ mà để hở nguyên mạng sườn!”',
    lanh:'“Bất cẩn quá… Ta không ngờ ngươi ra đòn hiểm đến thế!”',
    thuong:'“Ta lớn xác nên xoay trở chậm một nhịp. Đáng đời!”',
    than:'“Đau lòng thật… Ta chưa bao giờ muốn giơ nắm đấm với cậu.”',
    dongMinh:'“Giá mà ta cản cậu lại từ trước khi chuyện đi xa thế này…”'
   },
   ngacNhien:{
    thu:'“Ối! Khỏe gớm! Đẩy được ta lùi nửa bước luôn à?!”',
    lanh:'“Chà, lực tay không đùa được đâu! Ta phải đứng tấn cho kỹ!”',
    thuong:'“Hay lắm! Cú vừa rồi nghe vang cả ngực!”',
    than:'“Cậu mạnh lên nhiều quá! Hồi mới gặp đâu có nặng tay thế này!”',
    dongMinh:'“Quả nhiên là người từng sát cánh với ta! Đòn đánh vẫn sắc bén như thế!”'
   },
   biThuong:{
    thu:'“Hừ! Chảy chút máu chẳng nhằm nhò gì! Ta vẫn chắn kín lối này!”',
    lanh:'“Đau thật đấy! Nhưng ngươi đừng mơ qua được Vũ Hùng này!”',
    thuong:'“Trúng rồi! Khá đau, nhưng ta chịu được!”',
    than:'“Rát quá cậu ơi… Đánh thật không nể nang chút nào luôn à!”',
    dongMinh:'“Vết này sâu đấy… Nhưng lòng ta còn đau hơn nhiều.”'
   },
   sapThua:{
    thu:'“Khụ… Hai chân ta nặng như chì… Mấy đứa nhỏ, chạy về phía Tạ Hải mau!”',
    lanh:'“Hộc… Ta sắp hết hơi rồi… Nhưng ta không ngã trước mặt bà con đâu!”',
    thuong:'“Sức ngươi dữ quá… Cánh tay ta hết nâng nổi khiên rồi!”',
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
    dongMinh:'“Ha… Được thua một trận sòng phẳng với cậu… chỉ tiếc là không phải đấu tập…”'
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
    '“Ha ha, như đẩy vào tường gạch ấy nhỉ! Thêm lực nữa xem nào!”',
    '“Chưa xi nhê gì đâu! Gồng vai lên mà đánh!”'
   ],
   chocTuc:[
    '“Lùi nữa là chạm hàng rào rồi đấy! Xông lên đây!”',
    '“Thở dốc rồi à? Ta còn chưa đổ giọt mồ hôi nào đây này!”'
   ],
   hoiHan:[
    '“Ui chao, mải khoe sức nên ăn ngay một cú vào sườn!”',
    '“Quên mất cậu nhanh chân hơn ta! Lỗ rồi!”'
   ],
   ngacNhien:[
    '“Ối giời ơi! Cú vừa rồi làm ta lùi hẳn hai bước! Khỏe thật!”',
    '“Hoan hô! Đòn đẹp quá, cả bọn nhỏ cũng vỗ tay kia kìa!”'
   ],
   biThuong:[
    '“Chát quá! Đỏ ửng cả vai rồi đây này!”',
    '“Đánh đau phết đấy! Tới lượt ta nhé!”'
   ],
   sapThua:[
    '“Hộc… Hộc… Khỏe như trâu ấy! Ta sắp hết hơi thật rồi!”',
    '“Một chiêu cuối đi! Ta gồng hết sức đón đấy!”'
   ],
   thang:[
    '“Ha ha ha! Ta vẫn còn gân lắm! Lại đây, ta đãi bát cháo thịt cho lại sức!”',
    '“Đánh vui quá! Hôm nào rảnh lại ra đê đấu tiếp nhé!”'
   ],
   thua:[
    '“Thôi ta giơ tay chịu thua! Cậu đánh sướng tay thật đấy!”',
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
    than:'“Tao tưởng mày khác đám kia… Hóa ra cuối cùng mày cũng quay lại cắn tao à?”',
    dongMinh:'“Tao từng tin mày che lưng cho tao ở Tang Trạch. Giờ mày tự tay bán tao sao?!”'
   },
   tucGian:{
    thu:'“Đồ chó săn của Cừu Liệt! Tao thà chết chứ không về lại Liệp Hồn Đường!”',
    lanh:'“Cút ra! Đừng có nhìn tao như nhìn món tiền thưởng!”',
    thuong:'“Mày thích kiếm chuyện lắm à?! Được, tao cho mày nếm mùi đao đường cũ!”',
    than:'“Im đi! Đừng có nói hai chữ ‘bất đắc dĩ’ trước mặt tao!”',
    dongMinh:'“Tao hận nhất trên đời là bị người mình tin bán đứng! Lên đây!”'
   },
   xemThuong:{
    thu:'“Đánh kiểu này mà đòi đi săn kẻ đào ngũ à? Liệp Hồn Đường hết người rồi sao?”',
    lanh:'“Vung vũ khí lộ liễu quá. Ở trại cũ, đánh thế này chết từ đêm đầu.”',
    thuong:'“Chậm! Tao quen né đòn của lũ thích khách rồi, mấy nhát này ăn thua gì.”',
    than:'“Hồi trước mày đánh gọn hơn nhiều. Hôm nay chột dạ nên tay mềm à?”',
    dongMinh:'“Tao biết hết thói quen ra đòn của mày. Đừng hòng đánh lén được tao.”'
   },
   chocTuc:{
    thu:'“Cừu Liệt treo đầu tao mấy trăm vàng? Đủ mua quan tài cho mày không?”',
    lanh:'“Lại đây! Coi chừng dưới chân, tao quen đánh bẩn kiểu Liệp Hồn Đường đấy!”',
    thuong:'“Chỉ có thế thôi à? Thế thì để tao đi cho đỡ mất thời gian.”',
    than:'“Mày cứ việc giao tao ra lấy tiền thưởng. Nhưng trước hết lấy được mạng tao đã!”',
    dongMinh:'“Đánh mạnh vào! Tao không muốn nợ mày một cái chết nhẹ nhàng đâu!”'
   },
   hoiHan:{
    thu:'“Chết tiệt… Đáng lẽ đêm qua tao phải dời chỗ trốn sớm hơn.”',
    lanh:'“Sơ suất rồi… Bị dồn vào góc cụt thế này thì dở thật.”',
    thuong:'“Đánh một trận chẳng được xu nào mà lại dính đòn… Ngu thật.”',
    than:'“Biết thế ngày ở Tang Trạch tao đã tự chạy một mình, khỏi nhờ vả ai.”',
    dongMinh:'“Tao tự thề không bao giờ tin ai nữa sau khi bỏ đường… Vậy mà lại tin mày.”'
   },
   ngacNhien:{
    thu:'“Khá đấy… Mày không phải lính quèn!”',
    lanh:'“Né được cú đánh hiểm đó? Mày cũng từng lăn lộn không ít nhỉ.”',
    thuong:'“Ồ! Tay nghề cứng hơn tao tưởng. Không dễ chuồn rồi.”',
    than:'“Mày mạnh lên nhanh thật… Khác hẳn hồi mới gặp ở đầm.”',
    dongMinh:'“Đòn ấy… mày tự nghĩ ra để khắc chế lối đánh của tao à? Ghê thật.”'
   },
   biThuong:{
    thu:'“Hừ! Sẹo trên người tao đếm không xuể rồi, thêm một vết có sá gì!”',
    lanh:'“Rát đấy! Nhưng mày chưa hạ nổi tao đâu!”',
    thuong:'“Trúng rồi… Đánh cũng rát tay phết.”',
    than:'“Máu tao đổ rồi đấy, vừa lòng mày chưa?!”',
    dongMinh:'“Đau thật… Nhát này tao trả lại mày đủ!”'
   },
   sapThua:{
    thu:'“Khụ… Đừng hòng bắt sống tao về nộp cho Cừu Liệt! Giết luôn đi!”',
    lanh:'“Hết đường chạy rồi… Nhưng tao còn cắn được một miếng nữa!”',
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
    thu:'“Hừ… Cuối cùng vẫn không thoát nổi… Chết sạch sẽ thế này cũng được…”',
    lanh:'“Tao thua… Mạng này mày cầm đi…”',
    thuong:'“Đen thật… Trốn được cả Liệp Hồn Đường mà lại gục ở đây…”',
    than:'“Mày… cẩn thận sau lưng… Cừu Liệt không tha cho ai biết quá nhiều đâu…”',
    dongMinh:'“Hóa ra… sống một mình vẫn đỡ đau hơn…”'
   }
  },
  thachDau:{
   mo:[
    '“Tập đánh với kẻ từng ở Liệp Hồn Đường à? Được, tao không đánh kiểu quân tử đâu, liệu mà đỡ.”',
    '“Muốn học cách né đòn bẩn của bọn đường cũ thì đứng vào đây.”'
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
    '“Chết cha, dùng mẹo cũ bị mày bắt bài mất rồi!”',
    '“Quen tay lùi hơi sâu, mất thế ngay.”'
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
    '“Đấy, thấy chiêu bẩn lợi hại chưa? Lần sau gặp Liệp Hồn Đường nhớ giữ góc trái cho kỹ.”',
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



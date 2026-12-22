// Mùa 1 • Độ khó, build, combo, cơ chế, đồ. Mọi hệ số của các hệ này nằm ở đây.
// Tỉ lệ ghi dạng thập phân (0.4 = 40%), kháng và % trên đồ ghi dạng điểm %, thời hạn tính theo lượt.
const BB={
 // Mật lục: chỉ học sức đánh vượt mốc khởi hành. Trần tính bằng điểm %.
 intelBase:20,intelCap:{evade:6,armor:8,res:10},
 // Hiệu ứng combat (ms, px): chớp ~120ms; đẩy lùi [thường, chí mạng] px rồi về trong knockMs; rung màn khi chí mạng; số sát thương bay numMs;
 // ảnh kỹ năng hiện skillMs; mỗi sự kiện cách nhau gap ms nhưng cả lượt không quá budget ms; tối đa max sự kiện mỗi lượt (điện thoại không giật).
 fx:{flash:120,knock:[6,10],knockMs:200,shakeMs:180,numMs:900,skillMs:500,gap:90,budget:600,max:24},
 // === A. COMBO VÀ NĂNG LƯỢNG ===
 // Phí năng lượng của kỹ năng thứ j trong nhánh, tính theo phần của bể năng lượng gốc (chưa cộng % từ đồ).
 costShare:[.07,.08,.10,.11,.13,.15,.17,.19,.22],
 // Kỹ năng nhánh ẩn: phí gốc (4–24) nhân hệ số này thành phần của bể năng lượng gốc.
 secretShare:.009,
 // Phụ phí của bước 1,2,3,4 trong chuỗi combo (đòn sau +40%, +60%, +80%).
 comboCost:[0,.4,.6,.8],
 // Số lượt dư ngoài số bước để hoàn tất chuỗi. Quá hạn là đứt chuỗi.
 comboSlack:2,
 // Hệ số sát thương của đòn kết theo độ dài chuỗi 2/3/4 bước.
 comboFinish:{2:1.7,3:2.2,4:2.7},
 // Hiệu ứng đòn kết: cấm hồi (lượt), giảm kháng (lượt, hệ số), hồi máu, hồi năng lượng, hộ thân (lượt, hệ số), khóa (lượt).
 comboWound:4,comboShred:3,shred:1.3,comboHeal:.18,comboMana:.3,comboWard:2,ward:.55,comboLock:1,
 // Kết liễu: +% theo mỗi trạng thái hại trên mục tiêu. Phá khiên: hệ số vào khiên.
 execute:.35,breaker:3,
 // Hồi năng lượng mỗi lượt (phần bể), khi thủ thế, khi đánh thường. Phí ấn hệ (phần bể gốc).
 manaTurn:.03,manaGuard:.08,manaHit:.03,sealShare:.04,
 // Trần: giảm tiêu hao %, sát thương combo %, giảm phí combo %, hồi năng lượng %/lượt, lượt giữ combo.
 costCap:45,comboCap:120,comboCostCap:60,regenCap:8,holdCap:3,
 // === B. BUILD ===
 // Trần hút máu % và phần máu tối đa hồi được mỗi lượt nhờ hút máu; hút năng lượng tương tự.
 leechCap:12,leechTurn:.12,manaLeechCap:6,manaLeechTurn:.05,
 // Mỗi điểm "Hồi máu" hồi phần này của máu tối đa mỗi lượt, trần mỗi lượt.
 regenUnit:.001,regenTurn:.05,
 // Trần % máu, năng lượng, sát thương, giáp từ đồ. Hồi máu khi kết combo (trần %).
 lifeCap:80,poolCap:120,damageCap:70,armorCap:80,comboHealCap:10,
 // Số bình uống được trong một trận. Bình máu hồi phần này của máu tối đa.
 // Phản thế: thủ đúng lượt địch đã báo chiêu thì đòn đánh kế tiếp nhân riposte và hồi guardHeal máu tối đa.
 riposte:1.9,guardHeal:.05, // đòn kết combo không cộng dồn với phản thế

 potFight:4,potHeal:.55,
 // Dòng hút máu/hút năng lượng cũ: giá trị tối đa mỗi món sau chuyển đổi bản lưu.
 leechItem:3,
 // Điểm trừ của độc bản cũ (điểm %).
 relicTax:8,
 // === C. CẤP ===
 // Khi hơn cấp quái, chỉ số theo cấp được đồng bộ về cấp quái; lợi thế còn lại do BT.above quyết định (tổng 10%).
 sync:true,
 // Cấp địch tối đa (bằng cấp tối đa của người chơi) để vùng cao không thua chỉ vì thiếu cấp.
 foeCap:60,
 // === D. KHÁNG VÀ CƠ CHẾ ===
 // Kháng âm làm tăng sát thương hệ theo tỉ lệ này mỗi điểm, tối đa negCap.
 neg:.0025,negCap:.25,
 // Chu kỳ chiêu đặc biệt theo bậc địch [thường, tinh anh, trùm, trùm mạnh]; quái thường/tinh anh báo chiêu đầu sau 0..jitter lượt, trùm báo ngay.
 period:[3,3,2,2],jitter:1,
 forestLife:74,forestChip:.46,forestSpread:.4,
 bullLife:755, bullAttack:25, bullBreath:.64,
 // Đòn lớn: phần máu tối đa mất khi không thủ [thường, tinh anh, trùm, trùm mạnh]; sàn/trần sau kháng là BT.minHeavy/BT.maxHeavy.
 heavy:[.78,.72,.7,.75],
 // Thị huyết: đòn lớn trúng khi không thủ thì địch hồi phần máu tối đa này (vết thương cấm hồi chặn được) [thường, tinh anh, trùm, mạnh].
 feed:[.3,.3,.22,.3],
 // Trọng thương: đòn lớn trúng khi không thủ gây mất phần máu tối đa này mỗi lượt trong maimTurns lượt; thủ thế hoặc bình máu thì hết.
 maim:[.08,.08,.12,.14],maimTurns:3,
 // Phản kích: phần máu tối đa mất khi đánh vào địch đang phản kích [thường, tinh anh, trùm, mạnh].
 reflect:[.42,.45,.38,.42],
 // Tích lực: số tầng tối đa trước khi bạo phát; mỗi tầng +% sát thương dùng BT.stack.
 stackMax:3,
 // Hút sinh lực: phần máu tối đa người chơi mất, phần máu tối đa địch hồi [thường, tinh anh, trùm, mạnh].
 siphon:[.26,.34,.2,.24],siphonHeal:[.15,.18,.06,.08],
 // Nguyên thuẫn: lượt sau vẫn còn khiên thì nổ, mất phần máu tối đa này.
 blast:[.5,.52,.5,.55],
 // Huyết thuẫn (trùm kiểm tra dồn sát thương): bể khiên theo máu tối đa của địch [thường, tinh anh, trùm, mạnh], số lượt để phá, sát thương nổ.
 bulwark:[.1,.1,.2,.21],bulwarkCombo:2.2,
 bulwarkTurns:3,bulwarkBlast:.72,
 // Hấp năng: lượng bị rút tính theo bể GỐC (chưa cộng đồ) nên bể lớn nhờ đồ mới chịu nổi; thiếu thì phản phệ tối đa phần máu này.
 drain:[.4,.45,1.05,1.06],drainLow:.72,drainFull:45,
 backlash:[.6,.62,.66,.7],
 // Hơi thở hệ (trùm kiểm tra kháng): phần máu tối đa trước kháng; thủ thế chỉ giảm còn tỉ lệ này.
 breath:.78,breathGuard:.42,
 // Dốc đầu game: các cơ chế KIỂM TRA ĐỒ (hơi thở, hệ khí, huyết chú, huyết thuẫn, bạo nộ) khởi từ early[0] ở cấp 1 và đủ 100% ở cấp early[1],
 // vì nhân vật mới chưa thể có đồ kháng/hút máu. Đòn lớn, phản kích, khiên hệ (kiểm tra CÁCH ĐÁNH) không được giảm.
 early:[.45,20],
 // Hệ khí (trùm kiểm tra kháng): mỗi lượt mất phần máu tối đa này, nhân theo kháng hệ của trùm.
 aura:.045,
 // Huyết chú (trùm kiểm tra hồi phục): mỗi lượt mất phần máu tối đa; bình máu chỉ còn hiệu lực phần này.
 curse:.048,cursePotion:.68,
 // Hút máu và hồi máu hoá giải Huyết chú: mỗi 1% hút máu giảm curseLeech%, mỗi 1% máu tối đa hồi mỗi lượt giảm curseRegen%, tối đa curseCut%.
 curseLeech:5,curseRegen:14,curseCut:78,
 // Cuồng nộ (trùm kiểm tra nhịp): mỗi lượt +1 tầng, mỗi tầng +% sát thương; đòn trúng có xác suất theo tốc đánh (shed) xóa sạch tầng; đủ frenzyMax tầng thì lượt sau bạo nộ mất frenzyBurst máu tối đa (thủ thế còn frenzyGuard).
 frenzy:.15,frenzyMax:4,frenzyBurst:1,frenzyGuard:.32,
 // Mốc tốc đánh để chắc chắn xoá tầng cuồng nộ = shed[0] + shed[1] × cấp trận.
 shed:[9,.5],
 // Giai đoạn 2: quái con hồi cho trùm phần máu tối đa mỗi lượt; máu quái con theo máu trùm.
 addHeal:.015,addLife:.04,
 // Sau khi bị choáng/đóng băng, trùm kháng khống chế số lượt này.
 resolve:3,
 // Trùm vào trận đã có kháng khống chế số lượt này (không ngắt được chiêu mở màn).
 openResolve:3,
 // Lộ hệ: ấn trúng điểm yếu (mọi địch) hoặc đòn kết combo (địch miễn hệ) khiến địch mất cả miễn hệ lẫn kháng hệ trong số lượt này. Mọi class đều có combo nên đều xử lý được quái miễn hệ.
 bare:7,bareBonus:25,
 // Dòng kháng hệ trên đồ rơi ở [Thường, Ác Mộng, Địa Ngục] được cộng thêm, bù mức phạt kháng của độ khó.
 rollRes:[0,10,24],
 // Đòn đầu đánh vào địch chậm, không cộng dồn với chí mạng.
 deadly:1.35,
 // Một đòn không lấy quá phần máu tối đa này của trùm [trùm, trùm mạnh] (chống hạ trùm bằng một cú may mắn).
 hitCap:[.34,.3],
 // Tỉ lệ trúng của người chơi: sàn và trần (%).
 hitFloor:82,hitCeil:97,
 // === Chỉ số địch theo cấp ===
 // Sát thương chuẩn mỗi lượt của người chơi cùng cấp: (a+b·L)·(c+d·min(L,dCap)).
 refAtk:[26,5],refMult:[2.8,.034,60],
 // Máu chuẩn của người chơi cùng cấp: a+b·L.
 refLife:[127,14],
 // Số lượt chuẩn để hạ [thường, tinh anh, trùm, trùm mạnh] và đòn thường theo phần máu chuẩn.
 turns:[.67,3.75,6.55,6.7],chip:[.44,.36,.09,.085],
 mobGrowth:.018,mobSpread:.56,
 // Lực đòn thường của trùm theo kiểu kiểm tra [kháng, hồi, phá khiên, mana, nhịp]: trùm kiểm tra bằng chỉ số bền thì đòn thường nặng hơn, để mặc đúng build vẫn phải đánh cẩn thận.
 checkForce:[1.82,1.64,1.76,2.12,1.38],
 // Đòn diện rộng: hệ số sát thương mỗi mục tiêu khi còn 1/2/3/4 địch.
 splash:[1,.78,.64,.55],
 // Nhóm 1/2/3/4 quái: hệ số máu và công mỗi con.
 pack:[1,.62,.47,.4],packAtk:[1,.66,.5,.42],
 // Dao động đòn thường của địch (±) và tỉ lệ đòn hiểm, hệ số đòn hiểm.
 swing:.3,foeCrit:10,foeCritMult:1.6,
 // Tháp: từ tầng này quái là tinh anh / trấn tháp (trùm mạnh). Giới từ bậc này là trùm mạnh.
 towerElite:25,towerStrong:75,realmStrong:12,
 // === E. ĐỒ ===
 // Tỉ lệ rơi nền chuyên biệt thay cho nền cũ (%).
 craftedBase:45,
 // Bảng rơi riêng của trùm: % độc bản, % bộ, % tinh hồn (trùm tự do); cộng thêm mỗi độ khó và theo Huyết Tế (×hệ số nguy hiểm).
 dropUnique:7,dropSet:10,dropEssence:35,dropDiff:4,dropBlood:40,
 // Độ khó cao: cộng vào giá trị dòng khi rơi (mỗi độ khó).
 rollDiff:1,
 // Ngọc hệ gắn vũ khí: % sát thương hệ mỗi bậc ngọc. Gắn giáp: kháng như cũ.
 gemDamage:4
}
// Ô hệ số chỉnh riêng từng lớp gốc (sát thương kỹ năng) để chênh lệch giữa các lớp nhỏ.
BB.classPower=[1.3,1.14,.93,1.38,1.11]
// === KỸ NĂNG THƯỜNG VÀ TAY TRÁI ===
// Khống chế cứng (choáng, đóng băng) lên trùm chỉ còn phần này của tỉ lệ ghi trên chiêu.
BB.hardBoss=.4
// Làm chậm: % địch không kịp ra đòn thường. Vỡ giáp: số tầng tối đa. Đẩy lùi: số lượt địch không bị đẩy tiếp. Khóa từ chiêu thường (lượt).
BB.slowMiss=30;BB.rendMax=5;BB.pushRest=3;BB.skillLock=2
// Ngưỡng máu: kết liễu (exec) địch dưới execLife, đòn mở đầu (first) địch từ firstLife, nội tại máu thấp dưới lowLife.
BB.execLife=.35;BB.firstLife=.9;BB.lowLife=.35
// Song thủ: [% ra đòn tay trái sau đòn thường hoặc chiêu vật lý một đòn, phần sát thương của đòn tay trái so với đòn tay phải].
BB.offhand=[35,.5]
// Tương tự cho 4 nhánh ẩn: Đoạn Mạch, Huyết Giáp, Dẫn Linh, Chiết Quang.
BB.branchPower=[1.02,1.12,.87,1.07]
Object.freeze(BB)
// --- Tên nhóm build và kiểu kiểm tra của trùm ---
const buildNames=split('Sát thương|Năng lượng|Sinh lực và giáp|Kháng hệ|Tốc và chí mạng|Hút máu')
const checkNames=split('Đủ kháng một hệ|Hút máu hoặc hồi phục|Dồn sát thương phá khiên|Dư năng lượng khi bị hút|Canh nhịp khi phản đòn')
const checkIds=split('res|sustain|burst|mana|tempo')
// --- Cơ chế ---
const mechs={
 heavy:{name:'Đòn nặng',tell:'Sắp tung đòn lớn',answer:'Phòng thủ hoặc ngắt'},
 reflect:{name:'Phản kích',tell:'Sắp dựng thế phản kích',answer:'Đừng đánh lượt tới: phòng thủ hoặc uống thuốc'},
 stack:{name:'Tích lực',tell:'Sắp bạo phát',answer:'Phòng thủ để xóa tầng'},
 heal:{name:'Hút máu',tell:'Sắp hút sinh lực',answer:'Gây vết thương chặn hồi máu hoặc khóa'},
 shield:{name:'Dựng khiên',tell:'Sắp dựng khiên',answer:'Phá bằng ấn đúng điểm yếu trước khi nổ'},
 drain:{name:'Hút năng lượng',tell:'Sắp hút năng lượng',answer:'Giữ đủ năng lượng'},
 breath:{name:'Phun hơi thở',tell:'Sắp phun hơi thở',answer:'Cần kháng đúng hệ'},
 bulwark:{name:'Khiên máu',tell:'Sắp dựng khiên máu',answer:'Dồn sát thương phá khiên'},
 aura:{name:'Hào quang nguyên tố',tell:'',answer:'Cần kháng đúng hệ',passive:true},
 curse:{name:'Nguyền máu',tell:'',answer:'Cần hút máu hoặc hồi máu',passive:true},
 frenzy:{name:'Cuồng nộ',tell:'',answer:'Đánh kép giúp xóa tầng',passive:true},
 phase:{name:'Biến thể',tell:'Sắp đổi hệ và gọi hộ vệ',answer:'Hạ hộ vệ trước',passive:true}
}
// Ứng chiêu: phí theo năng lượng cơ bản, xác suất trước khi cộng chỉ số và trang bị.
// Đặc tính khi đỡ chiêu đã báo, tách khỏi các dòng chỉ số thường trực.
const responseGear={
 i10:{text:'Hồi 3 Năng lượng',mana:3},
 i26:{text:'Húc trả 35% công',hit:35},
 i42:{text:'Giải độc',clean:'độc'},
 i58:{text:'Đánh trả cho đòn kế',riposte:true},
 i74:{text:'Chắn đòn 1 lượt',ward:1},
 i90:{text:'Giải nguyền',clean:'nguyền'},
 i106:{text:'Thiêu địch 2 lượt',status:'cháy',turns:2},
 i122:{text:'Hồi 4% máu',heal:4},
 i138:{text:'Xóa cháy, hồi 2% máu',clean:'cháy',heal:2},
 i154:{text:'Giảm hồi chiêu 1 lượt',cool:1},
 i170:{text:'Dội trả 65% công',hit:65},
 i186:{text:'Chắn đòn 2 lượt',ward:2},
 i224:{text:'Làm chậm 1 lượt',status:'chậm',turns:1},
 i225:{text:'Hồi 6 Năng lượng',mana:6},
 i258:{text:'Chặn hồi máu 2 lượt',status:'wound',turns:2},
 i259:{text:'Hồi 4 Năng lượng, giải độc',mana:4,clean:'độc'},
 i292:{text:'Phá thế, địch chịu thêm 30% sát thương trực tiếp 1 lượt',status:'shred',turns:1},
 i293:{text:'Yếu hệ 2 lượt',status:'bare',turns:2},
 w10:{text:'Hồi 5% máu',heal:5},
 w24:{text:'Chắn đòn 1 lượt, giải cháy',ward:1,clean:'cháy'},
 u10:{text:'Dội trả 80% công',hit:80},
 u26:{text:'Hồi '+BT.charge+' Năng lượng ngay thay vì chờ đòn sau',mana:BT.charge},
 u42:{text:'Dập lửa, thiêu địch 2 lượt',clean:'cháy',status:'cháy',turns:2},
 u58:{text:'Giảm hồi chiêu 1 lượt',cool:1},
 u69:{text:'Chắn đòn 1 lượt, hồi 3% máu',ward:1,heal:3},
 u78:{text:'Chặn hồi máu 3 lượt',status:'wound',turns:3}
}
const focusResponses=[
 {text:'Thiêu địch 1 lượt',status:'cháy',turns:1},
 {text:'Làm chậm 2 lượt',status:'chậm',turns:2},
 {text:'Giảm hồi chiêu 1 lượt',cool:1},
 {text:'Yếu hệ 2 lượt',status:'bare',turns:2}
]
const offeringResponses=[
 {text:'Gieo độc 1 lượt',status:'độc',turns:1},
 {text:'Hồi 3% máu',heal:3},
 {text:'Hồi 8 Năng lượng',mana:8},
 {text:'Chặn hồi máu 3 lượt',status:'wound',turns:3}
]
const quiverResponses=[
 {text:'Bắn bồi 25% công',hit:25},
 {text:'Chặn hồi máu 2 lượt',status:'wound',turns:2},
 {text:'Giảm hồi chiêu 1 lượt',cool:1},
 {text:'Bắn bồi 55% công',hit:55}
]
const classResponses=[
 {id:'parry',name:'Nghịch Trảm',cost:.12,line:67,wave:36,magic:20,
  hint:'Phản 120% công',desc:'Gạt đòn rồi phản kích ngay bằng 120% công vật lý. Sức và song thủ giúp gạt trúng.',
  pose:'Ta áp sát, đợi đúng lúc đối thủ dồn hết sức vào đòn đánh.',win:'Phản kích',miss:'Gạt hụt'},
 {id:'barrier',name:'Kết giới',cost:.18,line:40,wave:60,magic:78,failScale:.7,
  hint:'Vỡ vẫn giảm 30%',desc:'Dựng màn chắn phép. Linh lực càng cao, kết giới càng vững. Dù vỡ vẫn giảm 30% sát thương của chiêu.',
  pose:'Ta kết ấn. Một màn sáng mỏng dựng lên trước mặt.',win:'Kết giới chặn đứng',miss:'Kết giới vỡ'},
 {id:'revenant',name:'Oan Hồn',cost:.16,line:37,wave:61,magic:63,
  hint:'Gọi hồn 3 lượt',desc:'Oan hồn đỡ thay rồi đánh phụ 30% công trong 3 lượt. Có linh thú: +12% cơ hội, giữ con mạnh hơn.',
  pose:'Ta gọi khẽ một cái tên. Một bàn tay lạnh ngắt đặt lên vai ta.',win:'Oan hồn thế mạng · triệu hồi 3 lượt',miss:'Hồn phách tan tác'},
 {id:'sanctuary',name:'Thánh Hộ',cost:.16,line:60,wave:66,magic:42,failScale:.65,
  hint:'Chắn đòn lượt sau',desc:'Chặn chiêu, giảm 45% sát thương trực tiếp lượt sau. Thất bại vẫn giảm 35% sát thương của chiêu.',
  pose:'Ta trụ vững hai chân. Ánh vàng từ ngực áo lan dọc hai cánh tay.',win:'Thánh ấn trụ vững · Chắn đòn 1 lượt',miss:'Thánh ấn rạn nứt'},
 {id:'pin',name:'Phá Huyệt',cost:.12,line:65,wave:31,magic:48,
  hint:'+30% trong 2 lượt',desc:'Ngắt chiêu. Đòn trực tiếp vào mục tiêu mạnh thêm 30% trong 2 lượt. Nhanh nhẹn, cung và thương giúp nhắm trúng.',
  pose:'Ta đợi đối thủ dồn sức, để lộ chỗ hiểm.',win:'Trúng huyệt · +30% sát thương trực tiếp trong 2 lượt',miss:'Đánh trượt chỗ hiểm'}
]
const hiddenResponses=[
 {id:'disrupt',name:'Triệt Khí',cost:.14,line:45,wave:39,magic:76,
  hint:'Hồi 20% năng lượng',desc:'Cắt luồng linh lực của địch, hồi 20% năng lượng tối đa.',
  pose:'Ta chạm hai ngón tay vào chỗ linh lực vừa tụ lại.',win:'Mạch địch đứt · hồi khí',miss:'Khí mạch tuột khỏi tay'},
 {id:'blood',name:'Hoàn Huyết',cost:.17,line:64,wave:57,magic:38,
  hint:'Hồi 8% máu',desc:'Hóa lực đánh thành khí huyết, hồi 8% máu tối đa.',
  pose:'Máu rịn qua kẽ giáp, kết thành từng vảy đỏ sẫm.',win:'Huyết giáp hấp lực · hồi máu',miss:'Vảy máu vỡ vụn'},
 {id:'soul',name:'Tiếp Dẫn',cost:.13,line:40,wave:58,magic:69,
  hint:'Thu 1 hồn',desc:'Đưa một linh hồn qua đòn đánh, thu thêm 1 hồn trong 3 lượt, tối đa 3 hồn.',
  pose:'Ta hé cửa âm quan, đưa tay đón kẻ đang gõ cửa bên kia.',win:'Linh hồn nhập trận',miss:'Âm quan khép sớm'},
 {id:'mirror',name:'Huyễn Ảnh',cost:.15,line:73,wave:34,magic:55,
  hint:'Chí mạng kế tiếp',desc:'Để địch đánh vào ảnh giả. Đòn đánh trúng tiếp theo sẽ chí mạng.',
  pose:'Ánh sáng gãy đôi. Bóng ta trên mặt đất chậm mất nửa nhịp.',win:'Địch đánh nhầm ảnh · tích chí mạng',miss:'Địch nhận ra chân thân'}
]
const normalMechs=split('heavy|reflect|stack|heal|shield|drain')
const eliteMechs={'Hấp năng':'drain','Phản chấn':'reflect','Huyết thực':'heal','Tụ lực':'stack'}
eliteNames.push('Phản chấn','Huyết thực','Tụ lực')
for(const m of monsters){m.mech=[normalMechs[(+m.id.slice(1)+Math.floor(+m.id.slice(1)/8))%6]]}
for(const [i,m] of bosses.entries()){
 m.check=i%5
 const main=['breath','heal','bulwark','drain','reflect'][m.check],extra=['phase','stack','shield','heal'][Math.floor(i/5)%4]
 // Vòng chiêu: đòn lớn, kiểm tra build, đòn lớn, chiêu phụ. Trùm báo chiêu đầu ngay khi vào trận.
 m.rotation=['heavy',main,'heavy',extra==='phase'||extra===main?main:extra]
 m.passive=[m.check===0?'aura':m.check===1?'curse':m.check===4?'frenzy':null,'phase'].filter(Boolean)
 m.mech=[...new Set([...m.rotation,...m.passive])]
 m.summon=[5,8,11].includes(i)||extra==='phase'||m.check===2
 if(m.id==='b0'){
  m.rotation=['heavy','breath']
  m.passive=['phase']
  m.mech=[...m.rotation,...m.passive]
  m.summon=false
 }
}
// --- Trạng thái hiển thị dưới thanh máu ---
// key: khóa trong engine. tag: 1–2 chữ viết tắt khi thiếu ảnh. color: màu ô dự phòng.
const statuses=[
 ['choang','choáng','Choáng','CN','#d9c15a'],['chay_mau','chảy máu','Chảy máu','XH','#b8323a'],['doc','độc','Trúng độc','Đ','#58a83c'],
 ['bong','cháy','Bỏng','TT','#e2702a'],['dong_bang','đóng băng','Đóng băng','BP','#6cc5e8'],['khoa','lock','Khóa chiêu','PK','#8a6fd1'],
 ['ho_the','hộ thể','Phòng thủ','HT','#c9a24a'],['hao_quang','hào quang','Hào quang','HQ','#f1df8a'],['khien','shield','Khiên','KH','#4a8fd9'],
 ['khien_huyet','bulwark','Khiên máu','KX','#a0304a'],['giam_khang','shred','Giảm kháng','GK','#c06ad0'],['tang_suc','force','Tăng công','CL','#e0553a'],
 ['tich_tang','stacks','Tích lực','TT','#e09a2a'],['phan_don','reflect','Phản kích','PK','#d94a8a'],['vet_thuong','wound','Chặn hồi máu','CH','#7a1f2a'],
 ['nguyen','nguyền','Nguyền','TC','#6a3fa0'],['suy_yeu','weaken','Suy yếu','SN','#7a8a90'],['lac_huong','decoy','Mồi nhử','LH','#5aa0a0'],
 ['khang_khoa','resolve','Kháng khống chế','KK','#9aa0b0'],['huyet_chu','curse','Nguyền máu','HC','#8a1030'],['cuong_no','frenzy','Cuồng nộ','CN','#ff5a2a'],
 ['bao_don','warn','Đòn nặng','!','#ff3030'],['trieu_hoi','triệu hồi','Triệu hồi','TH','#4ab08a'],['binh_khang','flask','Kháng thuốc','KD','#3a9ad0'],
 ['combo','combo','Liên chiêu','LC','#ffd24a'],['ho_than','ward','Chắn đòn','HN','#b0c8e0'],['mien_he','immune','Miễn hệ','MH','#e8e8e8'],
 ['ket_tinh','crystal','Máu dày','KT','#9ad8e8'],['tang_toc','haste','Tăng tốc','TC','#f0c040'],['hut_nang','drainer','Hút năng lượng','HL','#3a60d0'],
 ['trong_thuong','maim','Trọng thương','TR','#b02020'],['phan_the','riposte','Đánh trả','PT','#ffe08a'],['lo_he','bare','Yếu hệ','LO','#f0f0a0'],['he_khi','aura','Hào quang nguyên tố','HK','#e08a4a'],
 ['cham','chậm','Chậm','TH','#8fb4c8'],['vo_giap','rend','Phá giáp','PG','#b08a5a'],['day_lui','pushed','Đẩy lùi','KT','#a0a0a0']
].map(([id,key,name,tag,color])=>({id,key,name,tag,color,desc:pendingText}))
const statusByKey=Object.fromEntries(statuses.map(s=>[s.key,s]))
// Mô tả ngắn hiện khi chạm biểu tượng (luật chơi, không phải lời văn).
const statusHints={choang:'Mất lượt.',chay_mau:'Mất máu mỗi lượt.',doc:'Mất máu mỗi lượt.',bong:'Mất máu mỗi lượt.',dong_bang:'Mất lượt.',khoa:'Không dùng được chiêu đặc biệt.',
 ho_the:'Giảm sát thương nhận.',hao_quang:'Tăng công, giảm sát thương nhận.',khien:'Chỉ đòn đúng điểm yếu mới xuyên. Để lâu sẽ nổ.',khien_huyet:'Phải dồn sát thương phá trước khi nổ.',
 giam_khang:'Nhận thêm sát thương.',tang_suc:'Công tăng.',tich_tang:'Mỗi tầng tăng sát thương. Phòng thủ để xóa.',phan_don:'Đánh vào sẽ bị phản lại.',vet_thuong:'Không hồi máu được.',
 nguyen:'Nhận thêm sát thương.',suy_yeu:'Công giảm.',lac_huong:'Đòn đánh lệch sang kẻ khác.',khang_khoa:'Tạm miễn khống chế.',huyet_chu:'Mất máu mỗi lượt, thuốc máu yếu đi.',
 cuong_no:'Mỗi tầng tăng công. Đánh kép cao dễ xóa tầng.',trong_thuong:'Mất máu mỗi lượt. Phòng thủ hoặc uống thuốc để dứt.',phan_the:'Phòng thủ đúng nhịp: đòn kế mạnh hơn.',lo_he:'Mất miễn hệ và kháng hệ.',he_khi:'Mỗi lượt gây sát thương hệ. Cần kháng.',bao_don:'Lượt tới tung đòn lớn. Phòng thủ hoặc ngắt.',trieu_hoi:'Linh thú cùng đánh.',binh_khang:'Tăng kháng bốn hệ.',
 combo:'Đang trong chuỗi liên chiêu.',ho_than:'Giảm sát thương nhận.',mien_he:'Miễn một hệ.',ket_tinh:'Máu tăng.',tang_toc:'Đòn đánh nặng hơn.',hut_nang:'Rút năng lượng theo nhịp.',
 cham:'Có lúc không kịp ra đòn thường.',vo_giap:'Mỗi tầng nhận thêm sát thương.',day_lui:'Chưa thể bị đẩy lùi tiếp.'}
for(const s of statuses)s.hint=statusHints[s.id]
// --- Combo: [tên, hiệu ứng, [[nhánh trong lớp 0..2, kỹ năng 0..8]…]] ---
// Hiệu ứng: execute kết liễu theo trạng thái hại, wound cấm hồi, break phá khiên, lock ngắt/khóa, mana hồi năng lượng,
// ward hộ thân, shred giảm kháng, heal hồi máu.
const comboEffects={execute:'Kết liễu theo trạng thái hại',wound:'Chặn hồi máu '+BB.comboWound+' lượt',break:'Phá khiên',lock:'Ngắt và khóa '+BB.comboLock+' lượt',
 mana:'Hồi '+BB.comboMana*100+'% năng lượng',ward:'Chắn đòn '+BB.comboWard+' lượt',shred:'Giảm kháng '+BB.comboShred+' lượt',heal:'Hồi '+BB.comboHeal*100+'% máu'}
const comboTable=[
 [['Phá Giáp Đoạn Hồn','execute',[[0,0],[0,1]]],['Chấn Hồn Liên Trảm','lock',[[1,0],[1,2],[0,0]]],['Thiết Huyết Cuồng Vũ','heal',[[2,1],[1,1],[0,6]]]],
 [['Băng Hỏa Tương Kích','shred',[[0,0],[1,0]]],['Tam Tượng Luân Chuyển','break',[[0,1],[1,1],[2,2]]],['Thiên Kiếp Phần Thiên','mana',[[2,0],[2,6],[1,8]]]],
 [['Trớ Chú Cốt Thích','wound',[[1,0],[2,0]]],['Vong Linh Thực Cốt','execute',[[0,1],[1,1],[2,1]]],['Tuyệt Mệnh Tế Lễ','heal',[[1,1],[0,0],[1,8]]]],
 [['Thánh Quang Phán Quyết','lock',[[0,0],[2,0]]],['Hộ Pháp Trấn Ma','ward',[[1,1],[2,1],[2,2]]],['Thiên Môn Thánh Phạt','break',[[1,3],[1,7],[0,8]]]],
 [['Truy Phong Xuyên Giáp','wound',[[0,0],[1,0]]],['Liên Xạ Độc Long','execute',[[0,2],[1,1],[1,5]]],['Bách Thú Vạn Tiễn','mana',[[2,1],[2,8],[0,2]]]]
]
// Nhánh ẩn: chỉ số kỹ năng 0..5 trong nhánh.
const secretCombos=[
 [['Đoạn Mạch Phong Ấn','lock',[0,3]],['Phần Mạch Đoạn Khí','mana',[1,0,3]],['Tuyệt Mạch Tịch Âm','break',[2,3,5]]],
 [['Huyết Giáp Phản Thệ','heal',[0,1]],['Huyết Ngân Bạo Liệt','execute',[3,0,1]],['Huyết Trái Hoàn Thường','ward',[2,3,5]]],
 [['Dẫn Linh Bạo Hồn','shred',[0,1]],['Phược Linh Tế Hồn','wound',[3,0,1]],['Cự Linh Giáng Thế','heal',[0,3,5]]],
 [['Chiết Quang Tán Xạ','break',[0,1]],['Huyễn Ảnh Truy Quang','lock',[3,0,1]],['Kính Tượng Vô Tung','mana',[2,3,5]]]
]
const combos=[]
for(const [c,list] of comboTable.entries())for(const [n,[name,effect,seq]] of list.entries())
 combos.push({id:'cb_'+c+'_'+n,name,effect,cls:c,secret:null,seq:seq.map(([t,j])=>(c*3+t)*9+j),desc:pendingText})
for(const [h,list] of secretCombos.entries())for(const [n,[name,effect,seq]] of list.entries())
 combos.push({id:'cb_an'+h+'_'+n,name,effect,cls:null,secret:h,seq:seq.map(j=>secretStart+h*6+j),desc:pendingText})
// --- Dòng thuộc tính mới (nối sau 34 chỉ số cũ, không dịch mã cũ) ---
modNames.push('Sinh lực tối đa %','Năng lượng tối đa %','Hồi năng lượng %','Giảm tiêu hao %','Sát thương liên chiêu %','Giảm phí liên chiêu %','Thời hạn liên chiêu','Sát thương %','Giáp %','Hồi máu khi kết liên chiêu %')
const M={life:34,pool:35,regen:36,cost:37,combo:38,comboCost:39,hold:40,damage:41,armor:42,comboHeal:43}
// [gốc tên, chỉ số, tối thiểu bậc Thường, bước mỗi bậc, biên độ]
const newRoots=[['Hậu Thổ',34,6,4,4],['Linh Hải',35,10,8,6],['Tụ Linh',36,1,0,1],['Tiết Linh',37,4,3,3],['Liên Hoàn',38,8,6,6],
 ['Thuận Mạch',39,6,4,4],['Trì Thế',40,1,0,0],['Phá Quân',41,4,2,2],['Huyền Giáp',42,8,6,6],['Dưỡng Khí',43,1,1,1]]
const oldAffixCount=affixes.length
for(const g of [0,1,2])for(const [j,[root,stat,min,step,span]] of newRoots.entries())
 affixes.push({i:affixes.length,stat,grade:g,lv:g*BT.tiers*5+1,side:j%2,name:['Hạ','Trung','Thượng'][g]+' '+root,min:min+step*g,max:min+step*g+span})
// Kháng đơn hệ: nâng khoảng giá trị để gom đủ kháng là khả thi ở mọi độ khó.
for(const a of affixes)if(a.i>=8&&a.stat>=8&&a.stat<=11){a.min=17+a.grade*7;a.max=a.min+5}
// Hút máu, hút năng lượng: giá trị nhỏ, không cộng theo bậc nền.
for(const i of [4,5]){affixes[i].min=1;affixes[i].max=BB.leechItem;affixes[i].flat=true}
for(const g of [0,1,2])for(const side of [0,1])modPools[g][side]=affixes.filter(a=>a.side===side&&(a.i<8||a.grade===g))
// Nhóm build của từng chỉ số (để chế tác định hướng và để bot chọn đồ).
const buildStats=[[41,27,28,29,30,31,14,15,38,0,3],[35,36,37,39,5,40],[34,42,7,2,23,33],[8,9,10,11,12],[22,32,1,13,26],[4,33,43,25]]
// --- Đồ nền chuyên biệt: 17 loại × 3 bậc × 2 biến thể = 102, ID nối sau i203 ---
const baseWords=split('Sát|Linh|Trấn|Hộ|Tật|Huyết')
// Dòng gốc của nền: [chỉ số, giá trị bậc Thường, bước mỗi bậc]. Dòng đầu cộng, dòng sau trừ.
const baseLines=[[[41,3,2],[34,-4,-2]],[[35,10,8],[41,-3,-2]],[[34,6,4],[32,-2,-1]],[[12,4,4],[41,-3,-2]],[[32,2,2],[22,2,2],[34,-3,-2]],[[4,1,1],[35,-8,-4]]]
const firstCrafted=bases.length
for(const g of [0,1,2])for(let t=0;t<17;t++)for(const v of [0,1]){
 const old=bases[t<16?t:192],group=(t+v*3)%6,tier=g*BT.tiers+v*2
 bases.push({...old,id:'i'+bases.length,name:['Phàm','Tinh','Thượng'][g]+' '+baseWords[group]+' '+gearNames[t],t,tier,grade:g,lv:1+tier*5,req:7+tier*3,
  build:group,imp:baseLines[group].map(([stat,a,b])=>[stat,a+b*g])})
}
// Đồ tay trái theo lớp (data/items.js): nối sau cùng để không đổi id cũ.
const firstOffhand=bases.length
types[17]='Pháp khí';types[18]='Tế khí';types[19]='Tiễn Nang'
for(const b of offhandBases)bases.push({...b,id:'i'+bases.length,slot:3,grade:Math.floor(b.tier/BT.tiers),lv:1+b.tier*5,req:7+b.tier*3,build:b.t===19?0:1})
// Tên đã duyệt (data/text-items.js). Giữ tên cũ để đổi tên đồ trong save cũ.
for(const b of bases)if(itemText.names[b.id]){b.oldName=b.name;b.name=itemText.names[b.id]}
const basesByTier=seq(12,t=>bases.filter(b=>b.tier===t&&b.imp))
// --- Điểm trừ cho 66 độc bản cũ: mỗi món trừ một nhóm khác với phần thưởng của nó ---
const taxStats=[34,35,12,41,32,42]
for(const [i,u] of uniques.entries()){u.minus=[[taxStats[i%6],-BB.relicTax]];u.rule+=' • '+modNames[taxStats[i%6]]+' −'+BB.relicTax}
// --- 24 độc bản mới: mở combo, đổi hiệu ứng combo, định hình build ---
// plus/minus: [chỉ số, giá trị]. open: mở combo mới. alter: đổi hiệu ứng combo sẵn có. hidden: dành cho nhánh ẩn.
const craftedOf=(t,g,v)=>'i'+(firstCrafted+g*34+t*2+v)
const relicData=[
 ['Dị Quân Trảm Ấn',craftedOf(0,1,0),[[41,25]],[[34,-15]],{open:['Dị Quân Tam Trảm','execute',[[0,1],[2,6],[0,0]],0]}],
 ['Tam Tài Pháp Luân',craftedOf(4,1,0),[[35,30]],[[42,-25]],{open:['Tam Tài Quy Nhất','shred',[[0,0],[2,0],[1,1]],1]}],
 ['Vong Linh Triệu Thiếp',craftedOf(5,1,1),[[38,30]],[[12,-12]],{open:['Vạn Linh Triều Bái','wound',[[0,0],[2,3],[0,8]],2]}],
 ['Thánh Dụ Tàn Quyển',craftedOf(10,1,0),[[34,25]],[[41,-15]],{open:['Thánh Dụ Trấn Thế','ward',[[1,1],[0,1],[2,0]],3]}],
 ['Truy Hồn Tiễn Phổ',craftedOf(6,1,0),[[32,12]],[[35,-25]],{open:['Truy Hồn Đoạt Phách','lock',[[0,1],[2,1],[0,2]],4]}],
 ['Đoạn Mạch Thủ Sáo',craftedOf(12,1,0),[[37,20]],[[34,-15]],{open:['Đoạn Mạch Tuyệt Khí','wound',[3,1],null,0]}],
 ['Huyết Giáp Tâm Kính',craftedOf(8,1,0),[[34,30]],[[35,-25]],{open:['Huyết Giáp Bất Diệt','ward',[2,0,1],null,1]}],
 ['Dẫn Linh Cốt Địch',craftedOf(14,1,0),[[35,30]],[[42,-25]],{open:['Dẫn Linh Vạn Hồn','execute',[0,3,1],null,2]}],
 ['Chiết Quang Lăng Kính',craftedOf(13,1,0),[[32,12]],[[34,-15]],{open:['Chiết Quang Thiên Ảnh','shred',[3,1],null,3]}],
 ['Cuồng Hồn Huyết Thệ',craftedOf(1,2,0),[[4,4]],[[12,-15]],{alter:['cb_0_0','heal']}],
 ['Băng Hỏa Đồng Lô',craftedOf(4,2,1),[[38,35]],[[37,-15]],{alter:['cb_1_0','break']}],
 ['U Minh Trái Khoán',craftedOf(3,2,0),[[41,20]],[[34,-20]],{alter:['cb_2_0','mana']}],
 ['Thánh Ấn Phản Chiếu',craftedOf(10,2,1),[[42,40]],[[32,-8]],{alter:['cb_3_0','wound']}],
 ['Ưng Nhãn Tuyệt Tức',craftedOf(6,2,1),[[32,14]],[[42,-30]],{alter:['cb_4_0','execute']}],
 ['Đoạn Mạch Dư Chấn',craftedOf(11,2,0),[[38,35]],[[35,-20]],{alter:['cb_an0_0','shred']}],
 ['Huyết Giáp Phản Phệ',craftedOf(9,2,0),[[41,22]],[[34,-20]],{alter:['cb_an1_0','execute']}],
 ['Dẫn Linh Tế Đàn',craftedOf(16,2,0),[[36,3]],[[41,-15]],{alter:['cb_an2_0','mana']}],
 ['Chiết Quang Song Ảnh',craftedOf(13,2,1),[[22,15]],[[34,-20]],{alter:['cb_an3_0','wound']}],
 ['Ngoại Lực Phá Giới',craftedOf(2,2,0),[[41,45]],[[12,-25],[34,-15]],null],
 ['Thức Tỉnh Linh Hải',craftedOf(14,2,1),[[35,60],[36,3]],[[41,-20]],null],
 ['Bất Diệt Thạch Tâm',craftedOf(8,2,1),[[34,40],[42,30]],[[22,-10],[32,-10]],null],
 ['Tứ Tượng Trấn Phù',craftedOf(15,2,0),[[12,30]],[[41,-18]],null],
 ['Tật Ảnh Vô Tung',craftedOf(11,2,1),[[22,18],[32,10]],[[34,-25]],null],
 ['Huyết Thực Ma Nha',craftedOf(3,2,1),[[4,6],[33,20]],[[35,-30]],null]
]
const firstRelic=uniques.length
for(const [n,[name,base,plus,minus,hook]] of relicData.entries()){
 const u={id:'u'+uniques.length,name,base,bonus:0,plus,minus,when:-1,reward:-1,flavor:pendingText}
 if(hook?.open){
  const [cname,effect,seq,c,h]=hook.open,secret=c==null
  const combo={id:'cb_'+u.id,name:cname,effect,cls:secret?null:c,secret:secret?h:null,relic:u.id,desc:pendingText,
   seq:secret?seq.map(j=>secretStart+h*6+j):seq.map(([t,j])=>(c*3+t)*9+j)}
  combos.push(combo);u.open=combo.id;if(secret)u.hidden=h
 }
 if(hook?.alter){u.alter=hook.alter;const c=combos.find(x=>x.id===hook.alter[0]);if(c.secret!=null)u.hidden=c.secret}
 const text=a=>a.map(([s,v])=>modNames[s]+' '+(v>0?'+':'−')+Math.abs(v)).join(' • ')
 const chain=combos.find(c=>c.id===u.open)
 u.rule=text(plus)+' • '+text(minus)+(chain?' • '+chain.seq.map(i=>skills[i].name).join(' → ')+': '+comboEffects[chain.effect]:'')+(u.alter?' • '+combos.find(c=>c.id===u.alter[0]).name+' → '+comboEffects[u.alter[1]]:'')
 uniques.push(u)
}
// Tên và câu flavor đã duyệt. ID giữ nguyên; tên cũ giữ ở oldName.
for(const u of uniques){if(itemText.names[u.id]){u.oldName=u.name;u.name=itemText.names[u.id]}u.flavor=itemText.flavor[u.id]??pendingText}
const comboById=Object.fromEntries(combos.map(c=>[c.id,c]))
// --- Bộ đồ: 8 bộ cũ thêm mốc 3 món; 8 bộ mới 3–5 món, thưởng 2/3/đủ ---
// Thưởng: [chỉ số, giá trị]…; power cộng công và máu như bản cũ.
// 8 bộ cũ: mỗi bộ một bảng thưởng riêng, viết theo câu "lối build" và lai lịch đã duyệt của chính bộ đó.
// Mốc 3 món giữ nguyên giá trị bản trước (câu lối build được viết dựa trên nó); mốc 2 và mốc đủ bộ thay cho "cường hoá" dùng chung.
const oldSetBonus=[
 // s0 Triều Dực – đồ thanh đồng của đội tuần sông, cho người mới: Thể trước, rồi máu, đủ bộ thì nâng đều ba chỉ số còn lại.
 {2:[[2,6]],3:[[34,10]],4:[[0,6],[1,6],[3,6]]},
 // s1 Hồng Thủy Chi Tử – đồ thợ săn Lô Hoa Lâm, dùng kỹ năng sớm: lấy lại lực từ con mồi, bể năng lượng, đủ bộ +1 cấp kỹ năng.
 {2:[[5,2]],3:[[35,10]],4:[[16,1]]},
 // s2 Sa Vương – san hô cứng chịu gió nóng và độc đầm: kháng lửa + độc trước, rồi tứ hệ, đủ bộ thêm lớp vỏ cứng.
 {2:[[8,15],[11,15]],3:[[12,10]],4:[[42,15],[12,8]]},
 // s3 Xích Dạ – trinh sát phục kích, hạ nhanh từng mục tiêu: công vật lý, sát thương, đủ bộ xuyên kháng.
 {2:[[31,10]],3:[[41,10]],4:[[14,10],[41,12]]},
 // s4 Đồng Thiên – dồn ngoại lực vào một đòn kết liễu: xuyên kháng, chí mạng, đủ bộ tăng đòn kết combo.
 {2:[[14,8]],3:[[32,10]],4:[[38,20],[32,4]]},
 // s5 Kình Ca – đội hộ tống xe thuốc đứng tuyến đầu: giáp phẳng, giáp %, đủ bộ chặn đòn và tự hồi.
 {2:[[7,10]],3:[[42,10]],4:[[23,8],[33,8]]},
 // s6 Tàn Âm – xạ thủ giữ đê vỡ, vừa bắn vừa trụ: nhanh nhẹn, máu, đủ bộ sát thương kèm thêm máu.
 {2:[[1,8]],3:[[34,10]],4:[[41,14],[34,6]]},
 // s7 Lạc Tinh – thưởng Thí Luyện Tháp, xoay vòng kỹ năng: giảm tiêu hao, bể năng lượng, đủ bộ rút hồi chiêu và hồi lực.
 {2:[[37,8]],3:[[35,10]],4:[[13,1],[36,2]]}
]
for(const [i,s] of sets.entries()){s.bonus={};for(const [k,mods] of Object.entries(oldSetBonus[i]))s.bonus[k]={mods}}
const setData=[
 ['Phá Môn Sát Trận',[0,12,9,16],0,{2:[[41,12]],3:[[31,15],[27,15]],4:[[41,25],[38,25]]}],
 ['Linh Hải Triều Sinh',[4,14,13],1,{2:[[35,25]],3:[[36,3],[37,15]]}],
 ['Thiết Bích Trấn Quan',[8,9,10,11,16],2,{2:[[34,12]],3:[[42,25]],5:[[34,25],[23,15]]}],
 ['Tứ Tượng Hộ Giới',[8,9,13,14],0,{2:[[12,10]],3:[[12,12]],4:[[12,18],[34,10]]}],
 ['Tật Phong Truy Ảnh',[6,12,11],1,{2:[[32,6]],3:[[22,12],[32,8]]}],
 ['Huyết Thệ Tà Dương',[1,12,13,16],2,{2:[[4,3]],3:[[33,15]],4:[[4,5],[43,4]]}],
 ['Liên Hoàn Thức Tỉnh',[5,9,12,14,16],1,{2:[[38,15]],3:[[39,20]],5:[[38,40],[40,1]]}],
 ['Dị Quân Di Giáp',[8,10,11],2,{2:[[42,20]],3:[[34,15],[12,10]]}]
]
// Nhóm build mà loại đồ t có biến thể phù hợp: (t+v*3)%6.
for(const [n,[name,ts,g,bonus]] of setData.entries()){
 const s={id:'s'+sets.length,name,parts:ts.map(t=>craftedOf(t,g,n%2)),bonus:{}}
 for(const [k,mods] of Object.entries(bonus))s.bonus[k]={mods}
 sets.push(s)
 shelves[1][1].push(...s.parts.map(id=>({id:s.id+'_'+id,name:s.name+' • '+bases[+id.slice(1)].name})))
}
const setById=Object.fromEntries(sets.map(s=>[s.id,s]))
// --- Kết ngữ: 14 cũ và 18 mới đều có dòng riêng ---
// 14 kết ngữ cũ trước đây cùng một dòng "Kháng tứ hệ +18" (BT.wordRes, nay không dùng). Mỗi cái nay có hai dòng viết theo
// loại đồ và câu lai lịch đã duyệt của nó. Điểm cường hoá (w.power) giữ nguyên vì đã lưu trên từng món trong save.
const oldWordMods=[
 [[9,20],[31,8]],   // w0 Thần Sương (kiếm) – giữ tay vững trong sương lạnh: kháng băng, nhát chém đều tay.
 [[15,12],[22,8]],  // w1 Tân Nguyệt (rìu) – mở đường qua bãi lau: phá thế, vung nhanh.
 [[26,8],[34,8]],   // w2 Phong Ba (chùy) – chịu va đập giữa nước xiết: cú va làm choáng, thân bền.
 [[32,6],[25,15]],  // w3 Xích Triều (đoản đao) – trinh sát bám đuôi: đâm hiểm, vết đâm khó lành.
 [[11,25],[37,8]],  // w4 Thạch Tâm (trượng) – giữ luồng lực ổn định giữa đất nhiễm độc: kháng độc, đỡ hao lực.
 [[19,1],[5,2]],    // w5 Ám Lưu (đũa) – Tử Linh Sư Tang Trạch dẫn lực êm: +1 cấp Tử Linh Sư, hút năng lượng.
 [[22,10],[1,6]],   // w6 Dạ Liệp (cung) – gọn, không vướng dây: tốc đánh, nhanh nhẹn.
 [[24,10],[38,12]], // w7 Vũ Điệu (giáo) – giữ đà khi xoay giữa vòng vây: phản đòn, sát thương combo.
 [[42,18],[8,15]],  // w8 Thành Trì (giáp) – đứng vững trước gió cát nóng: giáp %, kháng lửa.
 [[3,8],[35,12]],   // w9 Minh Triết (mũ) – giữ đầu tỉnh táo khi ngoại lực dâng: Năng, bể năng lượng.
 [[23,8],[33,8]],   // w10 Thiên Thuẫn (khiên) – theo Thanh Liên hộ tống xe thuốc: chặn đòn, hồi máu.
 [[2,8],[6,4]],     // w11 Vạn Lý (giày) – đội đưa tin chạy ba miền: dai sức, đi nhiều nhặt được nhiều.
 [[0,8],[32,5]],    // w12 Thần Thủ (găng) – giữ chặt cán vũ khí: Sức, đánh trúng chỗ hiểm.
 [[41,18],[42,-12]] // w13 Mạt Thế (kiếm) – khắc vội trong đêm nước tràn: đánh rất mạnh, không kịp khắc phần hộ thân.
]
for(const [i,w] of words.entries())w.mods=oldWordMods[i]
const wordData=[['Phá Môn',[[41,18],[14,10]]],['Nghịch Tế',[[38,25],[39,15]]],['Thức Tỉnh',[[35,30],[36,2]]],['Dị Quân',[[34,18],[42,20]]],['Ngoại Lực',[[31,20],[32,6]]],
 ['Linh Triều',[[37,18],[5,3]]],['Huyết Thệ',[[4,4],[33,12]]],['Trấn Giới',[[12,15],[34,8]]],['Tật Ảnh',[[22,12],[32,8]]],['Liên Hoàn',[[38,20],[40,1]]],
 ['Tứ Tượng',[[8,25],[10,25]]],['Bất Diệt',[[34,22],[33,10]]],['Vô Tận',[[36,3],[5,2]]]/* trước là hồi + bể năng lượng, trùng cặp chỉ số với Thức Tỉnh; đổi bể thành hút năng lượng cho trận kéo dài */,['Thiên Khải',[[41,12],[35,15]]],['U Tịch',[[9,25],[11,25]]],
 ['Hồng Hoang',[[27,20],[29,20]]],['Quy Nguyên',[[43,4],[37,10]]],['Tịch Diệt',[[28,20],[30,20]]]]
for(const [n,[name,mods]] of wordData.entries()){
 const rs=[19-n,(n*7+3)%20];if(n%2)rs.push((n*5+1)%20)
 words.push({id:'w'+words.length,name,t:n%13,runes:rs.map(r=>'r'+r),power:10+n%6,mods})
}
for(const x of [...sets,...words])x.flavor=itemText.flavor[x.id]??pendingText
for(const x of sets)x.build=itemText.build[x.id]??pendingText
// --- Tinh hồn: nguyên liệu của trùm tự do, dùng để chế đồ theo hướng build ---
const essences=buildNames.map((name,i)=>({id:'tinh_'+i,name:baseWords[i]+' Hồn Tinh',build:i,cost:10,use:'Ghép với một trang bị Linh phẩm/Trân phẩm: đổi một dòng thành dòng nhóm '+name,motif:'Tinh thể Dị Quân • '+name}))
for(const x of essences){materials[x.id]=x;specialItems.push(x)}
const essenceBosses=[...freeBosses,'b27']
// --- Bảng rơi riêng cho cả 28 trùm ---
for(const [i,b] of bosses.entries()){
 const e=essenceBosses.indexOf(b.id)
 b.table={unique:[uniques[firstRelic+i%24].id,uniques[firstRelic+(i+11)%24].id,uniques[(i*7)%60].id],set:sets[8+i%8].id,essence:e<0?null:essences[(e+b.check)%6].id,runes:[runes[(i*3)%20].id,runes[(i*3+7)%20].id]}
}

// Máu, sức đánh thường và phần máu mất khi bị đỡ/phản đòn thành công.
const bossProfiles={
 b2:{life:1.13,force:0.9,counter:0.105,sanctuary:.075},
 b3:{life:1.35,force:0.92,counter:0.06,guard:0.128,barrier:.005,revenant:.025,pin:.01,sanctuary:0.15,parry:0.11},
 b4:{life:0.75,force:0.48,counter:0.19,sanctuary:0.25,guard:0.18,barrier:0.06},
 b5:{life:1,force:0.71,counter:0.135,revenant:.115},
 b6:{life:.97,force:.88,counter:.055},
 b7:{life:0.97,force:0.77,counter:0.112},
 b8:{life:1.33,force:0.62,counter:0.14,guard:0.244,parry:0.25,barrier:0,revenant:0.2,sanctuary:0.13,pin:0.075},
 b9:{life:1.15,force:0.61,counter:0.13},
 b10:{life:1.77,force:0.92,counter:0.18,parry:0.015,revenant:0.23,guard:0.24,sanctuary:0.25,barrier:0.26,pin:0.13},
 b11:{life:1.4,force:0.65,counter:0.17,pin:0.05,parry:.14,sanctuary:.15},
 b12:{life:0.94,force:0.77,counter:0.09},
 b13:{life:1.29,force:1.13,counter:0.01},
 b27:{life:0.97,force:0.64,counter:0.139,sanctuary:0.07,barrier:0.075},
 rematch:{life:1.19,force:0.8,counter:0.115}
}
function bossProfile(id,kind){
 if(kind==='đỉnh'&&id==='b11')return bossProfiles.rematch
 if(['trùm','hầm','q41'].includes(kind))return bossProfiles[id]
}

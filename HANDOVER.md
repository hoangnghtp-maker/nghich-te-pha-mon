# Bàn giao hình ảnh Vọng Triều

Ảnh do ChatGPT làm theo ASSET_MANIFEST.md, người dùng tự thả vào assets/

- Xem từng đợt theo hồi và vùng trong [ASSET_MANIFEST.md](ASSET_MANIFEST.md). [ASSET_MANIFEST.json](ASSET_MANIFEST.json) chứa cùng danh sách để xử lý tự động.
- Giữ nguyên thư mục, ID viết thường và dùng một đuôi tệp cho mỗi ID. Ví dụ, Ôn Lam dùng `assets/npcs/n0.png`, Đồng Ngưu dùng `assets/bosses/b0.webp`. Thứ tự ưu tiên là PNG → WebP → JPG. JPEG không hỗ trợ nền trong suốt.
- Nền vùng, hầm và tháp nằm ở backgrounds. Quái thường ở monsters. Trùm ở bosses. Chân dung ở npcs và classes. Đồ và huy hiệu bộ ở items. Kỹ năng và đặc tính ở skills. Cảnh và minh họa nhiệm vụ ở events.
- Khung trang trí trong ui cần nền trong suốt ở giữa. Viền chức năng, bảng, đai thuốc và hai quả cầu vẫn dùng CSS khi chưa có ảnh.
- Khi đang chơi, bấm F2 để tô đỏ ô thiếu và dò lại những ảnh chưa có. Bấm lần nữa để tắt. Nếu thay một ảnh đã nạp, hãy tải lại trang. Trình duyệt có thể ghi thông báo thiếu tệp trong công cụ phát triển khi dò ảnh.
- Chạy `node tools/check-assets.js` để liệt kê thiếu, sai định dạng, sai kích thước, thừa và trùng tệp. Công cụ đọc tiêu đề nhị phân và kích thước, không đánh giá nội dung mỹ thuật hoặc giải mã toàn bộ ảnh. Chỉ thiếu tệp sẽ không làm lệnh thất bại.
- Sau khi đổi dữ liệu, chạy `node tools/manifest.js` để xuất lại hai danh mục. Chạy `node tests/validate.js` để kiểm tra độc lập và `node tests/simulate.js` để thử tiến trình. Không cần chạy những lệnh này khi chỉ thêm ảnh.

## Giọng văn và chân dung

Giữ nguyên [quy chuẩn giọng văn](voice/GIONG_VAN.md). Chạy [voice-lint](tests/voice-lint.js) và tests/dialogue.js. Bản cũ ở archive/comics.js chỉ làm đối chứng. Bản đang chạy ở data/dialogue.js với 179 đoạn, 553 câu, giữ ID, điều kiện, người nói và loại bóng. engine/reader.js điều khiển lượt đọc, ui/reader.js hiển thị. Không dùng ảnh ô truyện. Người kể là lời dẫn, người chơi dùng bóng lưng. Bấm để chọn tại q24, q28, q32, q36.

844 ảnh gồm 818 ảnh cũ ngoài truyện, 5 bóng lưng assets/classes/c0_lung.png đến c4_lung.png, 6 toàn cảnh assets/events/canh_lon_ với hậu tố khai, hoi1, hoi2, hoi3, hoi4, ket và 15 biểu tượng assets/items/ gồm ban_do, hoi_chuong, ngoc_che_0 đến ngoc_che_7 và bau_0 đến bau_4. Không chèn chữ vào ảnh.

## Trạng thái

engine/bell.js ghi ba ô và kho chung cùng một giá trị vongtrieu.1.chuong. Trước lần ghi đầu tiên, đọc ba khóa 0–2 và kho cũ. Bản trước nâng cấp nhận mốc tại vị trí hiện tại, bỏ giao tranh dở, đưa trang bị còn ở xác cũ vào rương riêng. Không đồng bộ lưu qua mạng. Cài đặt lưu riêng. Không chạy lại kiểm tra toàn vẹn pixel như một kiểm tra game hiện tại vì nó so với ảnh chụp phiên bản trước biên tập.

data/season.js khai báo phân vai, vật phẩm, luật và nhóm sưu tầm. engine/season.js xử lý phần thưởng và giới. Cờ mua2 mặc định tắt. Xem design/BOSS_ROLES.md và design/REVIEW.md.

## Bước 2 xong • Hồi 0 và câu nối

Đã khôi phục 120/120 ô Hồi 1 theo bản ChatGPT và nạp 34 ô cho Hồi 0 cùng hai trang nối kết. Toàn bộ 179 trang, 553 ô hiện nằm trong data/dialogue.js. data/dialogue-bridges.js chỉ còn chọn nhóm trang, đăng ký người nói và hỗ trợ giao diện. Hai nguồn và bản trước khi đổi nằm tại archive/truoc-khoi-phuc/.

Các trang mở đầu có act = -1 để thư viện hiển thị Hồi 0 theo act + 1. Hai trang cuối có act = 3 (Hồi 4). Giá trị null vẫn dành cho Tháp. Không đưa -1 vào bản đồ hay enterAct. Tiến trình dùng bản đồ và nhiệm vụ, không dùng số hồi trên trang thoại.

data/dialogue-limits.js giữ mức hét 125, nói / thì thầm / nghĩ 180, lời dẫn 220 ký tự kể cả khoảng trắng. Codex không đụng chữ. Không còn ô chờ. Hai ô tra_q5_o2 và tra_q24_o2 đã cập nhật nguyên văn theo duyệt.

- Khi tạo nhân vật, phát `hoi0_truoc` → `hoi0_bien` → `hoi0_chuong` → `hoi0_thuc` → `hoi_a0` → đoạn riêng của lớp. Nút Bỏ qua mở đầu đi thẳng tới Hồi 1. Bản lưu cũ mở lại Hồi 0 từ Thư viện hoặc Nhật ký thoại.
- Sau `ha_b11`, phát `noi_hoi4_ket` → `ket_giai_phong` rồi tới màn kết. Trang sau dùng `canh_lon_ket`.
- `data/dialogue-limits.js` quy định 3–8 ô mỗi trang, hô/hét tối đa 125 ký tự, thoại 180, dẫn 220, tính cả khoảng trắng.
- Chạy `node tests/voice-lint.js` và `node tests/dialogue.js` khi biên soạn. Trước khi phát hành, cả `node tests/voice-lint.js --release` và `node tests/dialogue.js --release` phải trả về mã 0. Mỗi trang còn [CHỜ CHATGPT] bị báo một lần trong mỗi lệnh.
- Codex không sửa chữ, không cắt lời vượt hạn. Chỉ báo ID ô và độ dài. Bản đối chiếu tám tệp nằm trong `archive/truoc-buoc2/`. Bản đối chiếu này có trước khi khôi phục Hồi 1.

Bước 3 tiếp theo là đổi sang pixel art.

## Nghịch Tế Phá Môn – hệ thống mới

Mục này thay thế các mốc cũ phía trên về tên, kết mùa, số ảnh và trang hoạt động. Bản nguồn là Playcheck có SHA-256 5e7ff6c0e8d62ccc30144c0982b4400a20a7d557ef80197c32760b94fa0b6ab9. Bản sao của data, engine và ui nằm trong archive/truoc-nghich-te. Chạy sha256sum -c SHA256SUMS ở thư mục bản sao.

- Có ba vùng, bốn trấn. Các chỉ số nội bộ 0, 1, 2, 3 giữ nguyên để bảo toàn 20 bản đồ. Hai chỉ số cuối thuộc Vùng III. Bốn tiêu đề vùng lấy từ bảng đổi tên khi hiển thị.
- Hạ b0, b1, b2, b3, b4, b5, b8, b10, b11 theo thứ tự chiến dịch rồi bấm Phá lõi tháp và thắng một đợt. Các trận săn lại không mở lõi. Sau khi nộp q23, đánh q41 tại điểm lưu Mạt Thế Đê hoặc Khai Môn Đài. Chỉ trận q41 đóng cổng. Tháp thử luyện và công thức năm tín vật giữ bản sao b27.
- data/balance-nghichte.js chứa hệ số, danh mục q40–q51 và 24 kỹ năng. engine/nghichte.js quản lý tiến độ, ui/nghichte.js quản lý nút và trạng thái. engine/combat.js, engine/world.js và engine/season.js nối hành động với kết quả.
- Huyết Tế dùng đơn vị 1/6000 điểm. Mỗi giây hoạt động cộng 100 đơn vị trừ 8 cho mỗi lõi, tối thiểu 20. Sau chín lõi còn 28%. Chỉ sự kiện giết dân ven sông đã ghi trong dàn ý được gắn vào lần chạm trùm q2 đầu tiên, cộng 5. Sự kiện khác cần ID riêng khi có kịch bản. Mỗi 10 điểm cộng 0,5% máu và công, trần 60%. Tương ứng có xác suất nhận thêm một lượt rơi đồ, trần 30%. Không đếm lúc tạm dừng, ẩn trang, trong bảng, hội thoại, Giới hay trận Tháp. Sau q41 điểm dừng tăng.
- Vào Đồng hành ở trấn để chọn q40. Dùng túi nhân vật làm trung gian khi đổi đồ từ kho chung. Mỗi người có 8 ô và sử dụng bình máu ô đầu. q50 tính theo trận thắng. Chữa tại điểm lưu. Khi trọng thương, nhặt dấu tại bản đồ đã ngã xuống rồi dùng ba vật liệu từ năm trùm tự do ở điểm lưu. Trong phụ bản tạm, dấu có thể thu ở bản đồ cửa vào sau khi rời phụ bản. Sinh tử mất đồng hành vĩnh viễn.
- Các ngưỡng chưa có con số trong lore được đặt để thử. Cấp trùm cao từ 12, mốc tháp 50, trùm cơ động b1/b5/b9/b13. Để đồng hành đánh một mình, cho lính nghỉ và chỉ thủ thế hoặc dùng thuốc. Để tự đánh một mình, cho cả hai nghỉ. Thành tích xét riêng. Số lần thử tăng sau nhiệm vụ hoàn tất. q42–q45, q46–q49, rồi q52–q55 và các nhóm bốn tiếp theo. Mỗi thử thách yêu cầu thắng trong giới hạn lượt, hộ tống còn cần thủ thế. Đổi hẳn hoàn điểm đã học và thay bộ chiêu, giữ mã lớp xuất thân cho chân dung và trang bị. MERGE mở thêm nhánh dùng chung năng lượng.
- engine/save.js và engine/bell.js giữ định dạng phiên bản 1, khóa vongtrieu.1.*. initNT mở rộng 40 trạng thái thành 52, suy ra lõi đã phá từ nhiệm vụ cũ xong, giữ nội dung đã mở và cho đánh q41. Nhật ký riêng vongtrieu.1.nt.* lưu mức tích lũy, các vụ đã tính, lõi, lần thử ẩn và mất đồng hành Sinh tử để nạp lại mốc không đảo ngược chúng. Chỉ có hiệu lực khi còn bộ nhớ trình duyệt của nhân vật. Bản sao JSON xuất từ game lấy cả mốc tích lũy. Dữ liệu ngoại tuyến có thể bị sửa hoặc xóa bên ngoài game.
- Giữ 179 trang, 553 ô. Tắt hoi0_bien, hoi0_chuong và ket_q23_0/1/2. Bản kiểm tra ảnh có 868 mục. Bước tiếp theo là ChatGPT viết lại thoại theo design/DAN_Y_MUA1.md và design/LORE_MUA1_v2.md. Xem design/CHO_CHATGPT.md và design/CON_SOT_TEN.md. Chỉ sử dụng tên đã duyệt trong design/DOI_TEN.csv và bổ sung của chủ dự án.
- Kiểm tra bằng node tests/nghichte.js, tests/simulate.js, tests/playcheck.js và tests/balance-nt.js. Bảng hồi quy riêng trong design/PLAYCHECK_REGRESSION.md. Bảng 6.000 lượt trong design/PLAYCHECK_NGHICHTE.md. node tools/audit-nghichte.js tái tạo hai danh sách biên tập.

## Kỹ năng ẩn • Mùa 1

Bản gốc 8a80081271b066f73f823784e2ea1ae488d9355329e487a1e859bbbebd6d9109. Giữ vị trí và ID an_0_0 đến an_3_5, khóa vongtrieu.1.* và điểm đã học. Nếu chiêu ghim trở thành nội tại, chọn lại chiêu chủ động đã học. Tên và mô tả trong game vẫn là [CHỜ CHATGPT]. Đối chiếu design/CHO_CHATGPT.md trước khi biên tập. Không sửa lời thoại hay nhiệm vụ.

- data/balance-nghichte.js định nghĩa sáu vai trò cho mỗi nhánh. engine/secret.js xử lý trạng thái theo người thi triển. engine/combat.js xử lý đòn đánh, năng lượng địch, ngắt chiêu và hết lượt. engine/nghichte.js điều khiển đồng hành. MERGE dùng chung năng lượng với lớp gốc. Đồng hành dùng năng lượng riêng và 45% hệ số đòn trực tiếp.
- Sau khóa có 3 lượt kháng. Sau khi bị ngắt, trùm được bảo vệ ở lần báo đòn kế. Hộ thể và bất tử có hạn. Tối đa 3 linh thể nhỏ và 1 lớn, mỗi loại tồn tại 4 lượt nếu không gọi lại. Né mới tích chí mạng, chặn khiên không tính.
- Chạy node tests/nghichte.js để kiểm hiệu ứng và bản lưu cũ trong tests/fixtures. Chạy node tests/balance-nt.js để tái tạo design/BALANCE_SKILLS.md. Chạy node tools/audit-nghichte.js để tạo lại bảng biên tập.
- Mô phỏng 200 hạt giống mỗi cấu hình, cùng nền Cuồng Chiến cho hai hướng. Bậc 8 gần đạt trần. Tại Huyết Tế 600 bậc 16, Dẫn Linh MERGE thắng 77% so với 89,5% khi đổi hẳn. Chuyển 10 điểm sang nhánh ẩn và ưu tiên chiêu gốc mỗi 6 lượt nâng lên 85,5%. Không suy rộng sang mọi cách phân điểm hoặc mọi lớp gốc.

## Chiến thuật và trang bị • Mùa 1

Nguồn Nghich-Te-Pha-Mon-Mua-1-Ky-Nang-An.zip, SHA-256 c2da92694d042a981cd48616e60dfc632774aa56166fba38793f0d7eacd03bfb. Giữ vongtrieu.1.*, dữ liệu thoại và nhiệm vụ. engine/save.js chấp nhận cả 8 và 86 phần tử thuộc tính. Không viết lại bản lưu. Khi tính chỉ số, 8 vị trí đầu vẫn dùng nghĩa cũ. Độc bản và kết ngữ cũ nhận hiệu ứng theo ID. Bản lưu vẫn cần nhập JSON nếu chuyển miền lưu trữ.

### Cách chơi

- data/balance-tactics.js chứa hệ số mới, phân bậc, dòng thuộc tính và đặc tính kẻ địch. engine/tactics.js xử lý chiến đấu cùng engine/combat.js. Mức thưởng chênh cấp tối đa chia 4% công, 3% giảm xác suất trúng của địch, 3% giảm sát thương. Khóa phần công, giáp và chính xác tự tăng theo cấp ở cấp địch. Chỉ số đã phân, cấp kỹ năng và trang bị vẫn có tác dụng. Dưới cấp giảm công, tăng khả năng địch đánh trúng và sát thương nhận 8% mỗi cấp, tối đa 60%. Hơn từ 6 cấp chỉ nhận 15% kinh nghiệm trận.
- Cấp vùng giữ theo bản đồ và độ khó. Giới tính 12 + bậc + 18 × chỉ số độ khó. Vùng tính kháng trong Giới lấy từ bản đồ đã sinh. Tháp thử luyện và q41 lấy mốc cuối 20/40/60 tương ứng ba độ khó. Cùng độ khó, Sứ giả thật mạnh hơn bản sao. Trận năm tín vật giữ cấp 65.
- Kháng trần 75. Phạt 0/40/100, thêm 0/10/20 theo vùng, thêm 3 mỗi bậc sau 8 trong Giới, có thể cộng luật riêng. Ô thuốc thứ tư thêm 45 kháng trong 4 lượt kể cả lượt uống. Mỗi kết ngữ hoàn tất thêm 18 kháng bốn hệ. Kháng địch thường là 55% ở một hệ, miễn nhiễm chặn hoàn toàn hệ đó kể cả xuyên kháng. Mỗi lớp có bốn ấn, mỗi lần tốn 3 năng lượng. Đúng hệ yếu phá khiên và gây cấm hồi trong 3 lượt. Kỹ năng chuyển hệ trên độc bản không đổi hệ ấn.
- Xem dự báo ở từng mục tiêu. Theo nhịp 3 lượt, quái hồi 9% máu, dựng khiên một lần, phản kích 9% máu tối đa của người đánh hoặc tích 12% công mỗi tầng đến 5 tầng. Thủ thế xóa tầng. Trùm đổi hệ dưới nửa máu. Đòn lớn gây 50–80% máu tối đa trước thủ thế và kỹ năng bảo vệ. Tinh anh có 1–3 tính chất kể cả thuộc tính săn cũ.
- 204 nền gồm 12 đai mới i192–i203, đai dùng ô 8 của người chơi. Đồng hành giữ 8 ô. 86 biến thể thuộc tính quy về 34 chỉ số. Tốc đánh cho xác suất đánh kép, giảm hồi tối đa 2 lượt và vẫn chờ tối thiểu 1 lượt cho chiêu có hồi. 66 độc bản dùng 11 tình huống × 6 kết quả, bốn món còn chuyển hệ. Lời dài chờ ChatGPT. Chạy node tools/gear-review.js tạo design/TEN_DO_MOI.md. Manifest hiện có 880 mục, không vẽ ảnh mới.

### Kiểm thử

Chạy node tests/tactics.js và node tests/strategy.js. Xem design/CHIEN_THUAT.md. tests/respond.js là hàm chọn hành động cho mô phỏng. tests/simulate.js mua thuốc, dùng vàng rèn đồ và chạy thêm trùm trước q41 Địa Ngục. tests/playcheck.js và tests/balance-nt.js tái tạo các bảng định lượng. Tám món theo cấu hình kiểm thử cũ, không tự tối ưu đai hay kháng. Đối chiếu các cờ trong design/PLAYCHECK_REGRESSION.md. Kết quả kỹ năng ẩn ở mục bàn giao trước thuộc phiên bản cũ, số liệu mới nằm trong design/BALANCE_SKILLS.md.

## Độ khó, build, đồ, hiệu ứng combat

Nguồn Nghich-Te-Pha-Mon-Mua-1-Chien-Thuat.zip, SHA-256 99a042386f6846264c6e174a0f5d9183c6cf769684494d78491ab527f3f98d00. Giữ khoá vongtrieu.1.*, mọi ID cũ, data/dialogue.js, data/quests.js và art_pixel/ không đổi.

### Tệp mới

- data/balance-build.js: mọi hệ số của bản này (combo, năng lượng, build, cấp, cơ chế địch, chỉ số địch theo cấp, rơi đồ, hiệu ứng) kèm chú thích; cũng sinh đồ nền theo hướng build, dòng thuộc tính, độc bản, bộ đồ, kết ngữ, combo, tinh thể, bảng rơi trùm, danh mục trạng thái.
- engine/build.js: combo, phí năng lượng, cơ chế địch, dự báo, kiểu kiểm tra build, hàng đợi hiệu ứng fxq.
- ui/fx.js: chớp, đẩy lùi, rung màn, số sát thương, ảnh kỹ năng, biểu tượng trạng thái, khung combo.
- tests/bots.js (3 bot), tests/difficulty.js, tests/items.js, tests/fx.js, tests/flow.js (bọc cho phép thử luồng cũ).
- tools/export-design.js: xuất design/FX_LIST.md, design/STATUS_LIST.md, phần "Bản Build" của design/TEN_DO_MOI.md. Chạy lại sau khi đổi dữ liệu.

### Cách chơi

- Combo: mỗi lớp (5 gốc + 4 nhánh ẩn) có 3 combo gốc 2–4 bước, thêm 1 combo do độc bản mở. Đúng thứ tự trong số bước + 2 lượt thì đòn kết nhân 1,7/2,2/2,7 và kích hiệu ứng (cấm hồi, giảm kháng, phá khiên, kết liễu, hồi máu, hồi năng lượng, hộ thân, khoá). Bước 2/3/4 tốn thêm 40/60/80% năng lượng; thiếu năng lượng, sai thứ tự hoặc quá hạn thì đứt. Khung combo trong trận hiện bước hiện tại và năng lượng cho bước kế.
- Build: 6 nhóm chỉ số cạnh tranh trên số ô và số dòng có hạn. Đồ nền theo hướng build có một dòng ẩn mạnh kèm một dòng trừ; độc bản mới có dòng cộng kèm dòng trừ. Mỗi trùm kiểm tra một trong năm kiểu (kháng / hồi / phá khiên / năng lượng / nhịp), ghi ở trường check và hiện trong Bách Khoa sau lần gặp đầu.
- Cấp: hơn cấp lợi tối đa +10%, thấp hơn −8%/cấp đến −60%; kinh nghiệm giảm mạnh khi địch thấp hơn từ 6 cấp.
- Cơ chế địch: 12 loại, xem design/DIFFICULTY.md. Mọi cơ chế báo trước 1 lượt ở dòng "Lượt tới". Địch miễn một hệ: dùng ấn hệ khác, kỹ năng vật lý hoặc combo giảm kháng để xử lý.
- Đồ: 306 nền, 116 dòng, 90 độc bản, 16 bộ (3–5 món, thưởng 2/3/đủ), 32 kết ngữ, ngọc hệ (gắn vũ khí cộng sát thương hệ), tinh thể rơi từ trùm tự do để chế theo hướng, mỗi trùm có bảng rơi riêng, độ khó cao và Huyết Tế tăng tỉ lệ và giá trị dòng.
- Hiệu ứng: engine đẩy sự kiện vào fxq, ui/fx.js phát sau mỗi lần vẽ, tổng không quá 600 ms mỗi lượt, tối đa 24 sự kiện. Ảnh kỹ năng assets/fx/<ID>.png → ảnh hệ assets/fx/_<hệ>.png → khối màu. Biểu tượng assets/status/<ID>.png → ô màu + chữ tắt. Cài Đặt có "Rung màn" và "Giảm chớp sáng".
- Bản lưu: engine/save.js nhận mảng thuộc tính 8, 86 hoặc 116 phần tử; đồ cũ giữ ID và chỉ số, thuộc tính mới mặc định 0. Không viết lại bản lưu cũ khi nạp.

### Kiểm thử

Chạy mọi tệp trong tests/ bằng Node 22 hoặc 24; tất cả exit 0. node tests/difficulty.js mất khoảng 75–90 giây (TRIALS=200 mặc định). tests/validate.js đạt 20/20 lần liên tiếp trên cả hai bản Node. Kết quả và ghi chú trong design/DIFFICULTY.md.

### Việc còn lại cho phiên khác

- Phiên ẢNH: vẽ theo design/FX_LIST.md và design/STATUS_LIST.md; hiện chưa có ảnh nào nên game dùng khối màu và ô chữ tắt.
- Phiên CHỮ: điền các ô "[CHỜ CHATGPT]" liệt kê trong design/CHO_CHATGPT.md mục "Bản Build"; tên ngắn nằm trong design/TEN_DO_MOI.md.

## Nạp chữ và ảnh đã duyệt (bản Chơi)

Nạp lô ảnh sau (Lo6, Lo7, Lo8) bằng 1 lệnh, lô sau đè lô trước:
1. Để `Anh-Pixel-LoN.zip.b64.txt` (hoặc `.zip`) cạnh file `Anh-Pixel-LoN.sha256.txt` trong cùng thư mục.
2. Chạy `node tools/import-art.js đường/dẫn/Anh-Pixel-Lo6.zip.b64.txt đường/dẫn/Anh-Pixel-Lo7.zip.b64.txt đường/dẫn/Anh-Pixel-Lo8.zip.b64.txt`.
3. Công cụ kiểm SHA-256, chép `out/assets/*` vào `assets/`, chạy `tools/check-assets.js`, in số ảnh còn thiếu theo loại và ghi `design/ANH_CON_THIEU.md`; SHA lệch hoặc có tệp sai kích thước/thừa thì exit ≠ 0.

Chữ: bỏ file mới vào `design/chu/` rồi chạy `node tools/import-text.js`. Thứ tự đè DOT1 → DOT2 → DOT3 (tên file ở đầu công cụ). Công cụ không sửa chữ; ô sai ID/vượt giới hạn giữ bản cũ và ghi vào `design/NAP_CHU_LOI.md`. Tên/mô tả q40–q51 và 24 kỹ năng ẩn nằm ở `data/text-nghichte.js` (file sinh ra, đừng sửa tay).

- Người nói `dong_hanh`: `spoken()` trong `engine/reader.js` chọn biến thể theo `p.nt.partner.id` (n0/n2/n3/n5). Không có đồng hành, đồng hành trọng thương hoặc đang được điều đi thì bỏ lời đó. Thư Viện dùng đồng hành hiện tại khi xem lại.
- 30 trang sự kiện (`trigger.type==='nt'`) phát qua `ntEvent(id)` trong `engine/nghichte.js`: lần đầu vào hàng chờ đọc, các lần sau chỉ ghi nhật ký (không phát lại khi sang độ khó mới). Tiêu đề trang do công cụ ghép, liệt kê trong `design/NAP_CHU_LOI.md`.
- Ô đã duyệt nhưng chạm luật giọng văn được miễn đích danh ở `design/chu/NGOAI_LE_GIONG_VAN.json` (khớp nguyên văn).
- Test mới: `tests/story-flow.js` (5 mạch truyện), `tests/text-source.js` (so từng ô với file DOT), `tests/old-save.js` (3 bản lưu tạo bằng mã bản Build).
- `node tools/export-items.js` xuất `design/DANH_SACH_DO.json` (độc bản, bộ đồ, kết ngữ) cho phiên chữ.

## Đồ đạc chuẩn Diablo 2 (Ban-Choi-v2)

- **Màu phẩm** nằm ở `data/items.js`: `itemTones` (8 khoá: white, grey, magic, rare, set, unique, craft, word), `colors[r]` theo chỉ số phẩm lưu trong save, `cardTones` cho chữ trong bảng chi tiết. Phẩm hiển thị suy ra bằng `toneOf(x)` trong `engine/items.js`: đồ thường có lỗ → xám; món có `x.word` → kết ngữ (tên vàng đồng, tên đồ nền xám) dù `x.r` vẫn là 5 như save cũ; `x.r===5` không có `word` → thủ công (cam).
- **Bảng chi tiết** là `itemCard(x)` trong `ui/panels.js`; mọi nơi hiện đồ đi qua `item(x)`, `itemIcon(x)`, `itemColor(x)` hoặc `title(x)`. Thưởng bộ in bằng `setLines`, kết ngữ bằng `wordLines`, độc bản bằng `uniqueLines`, đều đọc thẳng từ dữ liệu mà `calc()` dùng.
- **Thưởng bộ và kết ngữ** ở `data/balance-build.js`: `oldSetBonus` (s0–s7), `setData` (s8–s15), `oldWordMods` (w0–w13), `wordData` (w14–w31). Mỗi mục có chú thích lý do riêng. `BT.wordRes` không còn dùng.
- **Tên và flavor**: nguồn đã duyệt lưu ở `design/chu/TEN_DO_DOC_BAN_v2.json` và `design/chu/MO_TA_DO_v2.json`. Nạp lại bằng `node tools/import-item-text.js` (sinh `data/text-items.js`, ghi lỗi vào `design/NAP_TEN_DO_LOI.md`), rồi chạy `node tools/manifest.js && node tools/export-design.js && node tools/export-items.js`.
- **Save cũ**: `renameItem` (gọi trong `decodeSave`) đổi tên lưu trên món đồ theo dữ liệu hiện tại; màu nhật ký cũ đổi qua `oldColors`. ID, dòng thuộc tính, điểm cường hoá giữ nguyên.

## Bản web và Ban-Choi-v3

- **Link chơi**: https://hoangnghtp-maker.github.io/nghich-te-pha-mon/ • repo `hoangnghtp-maker/nghich-te-pha-mon`, GitHub Pages từ nhánh `main` (thư mục gốc).
- **Đăng lại bản mới (1 lệnh)**: `node tools/deploy-web.js "Bản Chơi v4"`. Lệnh này dừng nếu `check-assets` còn thiếu ảnh, ghi `data/version.js`, chép đúng file chạy game (`index.html`, `data/`, `engine/`, `ui/`, `art/loader.js`, `assets/`, thêm `.nojekyll`) đè toàn bộ nội dung cũ của repo web rồi push `main`. Không đưa `tests/`, `tools/`, `archive/`, `design/`, `art_pixel/`, `voice/`, file `.md`.
- **Kiểm bản công khai**: `node tools/check-web.js https://hoangnghtp-maker.github.io/nghich-te-pha-mon/` (Chrome headless 390px + 1366px: tạo nhân vật, mở đầu, trận có ảnh hiệu ứng + biểu tượng trạng thái, túi đồ, Điểm lưu → tải lại → Tiếp Tục; chụp 6 ảnh vào `design/ban-choi-v3/`). Không có URL thì kiểm bản trong máy.
- **Số bản + SHA** ở màn hình chính đọc từ `data/version.js` (`buildInfo`), do `tools/build-version.js` sinh: SHA = 7 ký tự đầu SHA-256 của mọi file chạy game. `node tools/build-version.js --check` báo lệch khi file chạy game đã đổi mà chưa ghi lại. Bản lưu nằm ở localStorage của trình duyệt theo từng địa chỉ web; đăng bản mới không xoá bản lưu.
- **Một chỉ số một dòng**: `itemMods(x)` trong `engine/items.js` gộp dòng đồ nền + dòng thuộc tính + độc bản + kết ngữ + ngọc/ấn khảm theo chỉ số, đúng bằng phần `calc()` cộng cho món đó; `itemCard` chỉ in từ đây. Dòng "Giáp +" của giáp nhập vào số "Giáp:" gốc. Dòng riêng của độc bản (điều kiện → kết quả, chuyển hệ, combo) lấy bằng `uniqueSpecial(u)`. Thưởng bộ vẫn in theo từng mốc (2/3/đủ) vì phụ thuộc số món đang mặc.
- **Bố cục bảng chi tiết**: nút hành động của món đang chọn nằm trong `.acts`, ngay dưới lưới túi và trên bảng chi tiết. Khung `khung_bang.png` và `khung_thanh.png` vẽ bằng `border-image` (chỉ viền), không còn là ảnh phủ lên nội dung.
- **Test mới**: `tests/items.js` thêm 6 mục (không món nào 2 dòng cùng chỉ số, tổng hiển thị = tổng `calc()`); `tests/layout.js` (Chrome headless, cần Chrome; đặt `CHROME=<đường dẫn>` nếu không tự dò được) kiểm nút nhìn thấy, không bị che và bấm thật có tác dụng ở mọi màn có bảng chi tiết đồ; `tests/browser.js` là thư viện phụ.
- **Ảnh**: đã nạp Lo6, Lo7, Lo8; `tools/check-assets.js` báo 0 ảnh thiếu.

## Bản thử giao diện (thu-nghiem/)
- Link riêng: https://hoangnghtp-maker.github.io/nghich-te-pha-mon/thu-nghiem/ — không thay bản chính. Mô tả và quy tắc: BAN_THU_GIAO_DIEN.md.
- Đăng lại: `node tools/deploy-thu.js` (chỉ chép thu-nghiem/). `node tools/deploy-web.js` giữ nguyên thư mục thu-nghiem/ trên web.
- Kiểm: `node tests/no-scroll.js [URL] [--shots design/ban-thu-2]` (390×844, 360×740, 1366×768; một khung, không cuộn). `tools/check-thu.js` là bản kiểm của giao diện thử lần đầu, không còn khớp.

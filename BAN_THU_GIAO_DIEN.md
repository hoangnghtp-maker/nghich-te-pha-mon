# BẢN THỬ GIAO DIỆN — Nghịch Tế Phá Môn

Link bản thử: https://hoangnghtp-maker.github.io/nghich-te-pha-mon/thu-nghiem/
Link chính (không đổi): https://hoangnghtp-maker.github.io/nghich-te-pha-mon/

Phạm vi: tạo nhân vật → trấn Vô Ảnh Tân → Lô Hoa Lâm → một trận → về trấn. Hết phạm vi (bản đồ khác, hầm, tháp, Giới Vô Tận) game tự trở về giao diện cũ.

## 0. Lần sửa thứ hai: MỘT KHUNG, KHÔNG CUỘN

Mục này thay cho mọi chỗ ở dưới nói khác đi (nút "Mở bảng", nút cao 48px, chữ to, bảng cũ, `tools/check-thu.js`).

### Luật

1. **Một khung.** Trang cao đúng `100dvh`. Không cuộn trang, không cuộn trong bảng, không cuộn danh sách. `thu.css` không có `overflow:auto` hay `overflow:scroll`.
2. **Bốn vùng, không đổi chỗ giữa các màn** (cao cố định 38px • phần còn lại • 126px • 112px):
   - Thanh trên: tên nơi • cấp • vàng. Trong trận: tên nơi • lượt.
   - Vùng chính: cảnh + đoạn kể, hoặc bảng đang mở. Bảng THAY vào vùng này, không đè, không mở trang mới.
   - Vùng lựa chọn: nhiều nhất 6 nút, xếp 2 cột × 3 hàng. Hơn 6 thì nút cuối là "Thêm ›" / "‹ Trang đầu".
   - Thanh dưới: quả cầu máu, 4 bình thuốc, quả cầu năng lượng; dưới là 6 tab Túi • Nhân vật • Kỹ năng • Nhiệm vụ • Bản đồ • Nhật ký. Bấm lại tab đang mở thì đóng.
3. **Dài hơn chỗ trống thì lật trang.** Đoạn kể tự chia trang theo chiều cao thật của vùng chính; lưới và danh sách có nút ‹ 1/3 ›. Số món mỗi trang đo theo chỗ trống, không đặt cứng.
4. **Cỡ chữ ở 390px:** thân chữ 14,5px (360px: 14px; rộng hơn 400px: 15px); chữ phụ 12px; tiêu đề 16–17px; nút cao 36px, chữ trong nút 13,5px (360px: 13px); chữ 6 tab ở thanh dưới 11,5px.
5. **Ô chi tiết cố định.** Bảng nào có thứ để chọn thì có đúng MỘT ô chi tiết, luôn ở cùng chỗ. Bấm một món thì chữ trong ô đó đổi ngay; nút việc làm được với món ấy hiện ở vùng lựa chọn. Không bung bảng, không che lưới.
6. **Chữ luật chơi nằm trong ô chi tiết**, không nằm trong lời kể. Trong trận, bấm vào quái mới thấy máu, kháng, yếu, đòn sắp tới và cách đỡ.

### Từng bảng

| Bảng | Bố cục |
|---|---|
| Túi | Tab con Túi • Kho • Rương. Trái là 9 ô đồ đang mặc, phải là lưới túi (lật trang), dưới là ô chi tiết. Nút: Trang bị / Tháo, Bán (chỉ khi đang ở trấn), Gửi kho / Lấy về, Khảm. Viền ô theo màu phẩm. |
| Kỹ năng | Tab con mỗi nhánh. Lưới 9 kỹ năng, ô chi tiết bên dưới. Nút: Học / Nâng, Gán phím (đưa lên đầu hàng nút trong trận). |
| Nhân vật | Tab con Chỉ số • Chiến đấu • Đặc tính • Huyết Tế. Bấm một chỉ số thì ô chi tiết giải thích nó. Số Huyết Tế và tiến độ chưa lưu chỉ có ở đây. |
| Nhiệm vụ | Danh sách việc (lật trang) + ô chi tiết: việc cần làm, người nhờ, thưởng. |
| Bản đồ | Danh sách vùng + ô chi tiết; nút đi đò chỉ hiện khi đang ở cầu đò hoặc bãi đò. |
| Nhật ký | Tab con Ghi chép • Tuỳ chọn; ghi chép lật trang. |
| Quầy hàng, lò rèn, kho | Cùng khuôn: lưới + ô chi tiết + nút ở vùng lựa chọn. |

### Trận đánh

- Trên xuống: thẻ quái (hình, thanh máu, biểu tượng trạng thái) • thanh máu và năng lượng của phe mình • ô lời kể • 6 nút • thanh dưới.
- Chỉ hiện thứ đã có: kỹ năng đã học; ấn và bom từ cấp 3. Cấp 1 có 4 nút: Đòn thường, Thủ thế, kỹ năng đầu (khi đã học), Bỏ chạy.
- Lời kể mỗi lượt nhiều nhất 2 câu: việc ngươi làm, việc quái làm. Đòn lớn báo trước một lượt bằng một câu tả hành động con quái (màu cam), không có chữ hệ thống.
- Bấm thẻ quái: ô chi tiết thay ô lời kể; bấm lại để về lời kể.

### Lỗi a–g đã sửa

| | Lỗi | Sửa |
|---|---|---|
| a | Nhận việc xong, khung thoại cũ kể lại | Lời giao việc chỉ còn bản mới; trang thoại cũ của việc đó được đánh dấu đã xem, không phát. |
| b | "Trước mùa nước • Trái Đất", "Vô Ảnh Tân bến", "Vô Ảnh Tân • Vô Ảnh Tân" | "Ngày khe nứt mở", "Quán bỏ hoang ven đường", "Bến Vô Ảnh Tân". Trang đọc truyện giờ cũng nằm trong khung 4 vùng, lật trang. |
| c | Trận đầu ra 3 quái có tính chất | Ở Lô Hoa Lâm, cấp 1–2: mỗi trận đúng 1 quái thường, không tinh anh, không tính chất ngẫu nhiên. Từ cấp 3: 1 hoặc 2 quái. Báo đòn giữ nguyên. Chỉ áp trong bản thử (`thu.js`); `engine/` không đổi. |
| d | Gục ngã không một lời | Màn "Ngươi gục ngã": một câu theo loại quái hạ ngươi, một câu tỉnh lại ở cọc mốc đã buộc vải, một câu kể rõ mất gì (số trận, vàng, cấp, món nhặt). |
| e | Câu đòn lặp | `thu-loi.js`: mỗi lớp 12 câu đòn thường trúng (2 cho mỗi loại quái xác/quỷ/thú/người + 4 câu chung), 2 câu hụt, 2 câu chí mạng; mỗi kỹ năng trong phạm vi 2–3 câu. Không lặp liền hai lượt. |
| f | Lời kể lòi chữ hệ thống | Mọi báo đòn là câu tả con quái. Luật chơi ở ô chi tiết quái. |
| g | Đỉnh Vũ bị gọi "Ông" | Hình là người đàn ông trung niên; lời tả gọi "anh". Đỉnh Vũ xưng "ta". |

### Cách kiểm

`node tests/no-scroll.js [URL] [--shots <thư mục>]` mở Chrome headless ở 390×844, 360×740 và 1366×768, đi qua tạo nhân vật, mở đầu, bến sáng và tối, từng chỗ NPC, quầy, lò, kho, cầu đò, từng tab và tab con, Lô Hoa Lâm, trận (cấp 1 và cấp 3), gục ngã, về trấn trả việc; lật hết mọi trang của từng màn. Mỗi màn/trang kiểm:
- `document.scrollingElement.scrollHeight ≤ innerHeight`, không tràn ngang;
- không phần tử nào có `scrollHeight > clientHeight` hay `scrollWidth > clientWidth`; không phần tử nào mang `overflow:auto/scroll`;
- 4 vùng đúng vị trí; vùng lựa chọn ≤ 6 nút; mọi nút nằm trọn trong vùng và không bị che;
- thân chữ ≤ 15px, chữ trong nút 13–14px, nút cao ≥ 36px;
- bấm một món trong túi: ô chi tiết giữ nguyên toạ độ, chữ đổi, số bảng không tăng;
- không chữ cấm, không chữ hệ thống trong lời kể.

Có lỗi thì exit 1. Ảnh 390×844: `design/ban-thu-2/`. Đăng: `node tools/deploy-thu.js` (chép `index.html`, `thu.js`, `thu-loi.js`, `thu.css`).

### Còn chưa đạt sau lần sửa này

- Ngoài phạm vi (bản đồ khác, hầm, tháp) game vẫn về giao diện cũ, có cuộn.
- Câu kể trận chỉ viết cho 5 loại quái của Lô Hoa Lâm và các kỹ năng mở được ở cấp 1–3; thứ khác dùng câu chung.
- Luật quái vùng đầu (mục c) chỉ có trong bản thử; link chính vẫn theo engine cũ.
- Ảnh nền trấn chưa đổi theo giờ.

## 1. Cách dựng

Bản thử là MỘT lớp phủ, nạp sau mọi tệp của game:

| Tệp | Việc |
|---|---|
| `thu-nghiem/index.html` | bản sao `index.html`, thêm `<base href="../">` và nạp `thu.css`, `thu.js` |
| `thu-nghiem/thu.js` | thay cách TRÌNH BÀY: `rootMenu`, `creation`, `game`, và bọc `turn`, `log` |
| `thu-nghiem/thu.css` | kiểu chữ, bố cục cho các màn mới |
| `tools/check-thu.js` | đi cả chuỗi trong Chrome 390px, chụp ảnh, quét chữ cấm |

Không sửa `data/`, `engine/`, `ui/`, `assets/`, `art_pixel/`. Không thêm trường nào vào bản lưu; khóa `vongtrieu.1.*` giữ nguyên, nên bản lưu của link chính mở được ở bản thử và ngược lại. Mọi hành động vẫn gọi hàm engine cũ (`create`, `save`, `travel`, `quest`, `field`, `explore`, `turn`, `potion`); cân bằng không đổi.

## 2. Đã đổi gì

| Vấn đề chủ dự án nêu | Bản thử |
|---|---|
| Trấn là lưới 8 thẻ NPC | Một đoạn tả bến 3–5 câu + 5 lựa chọn: Lại chỗ Ôn Lam, Ghé lò rèn, Vào quán thuốc, Đi dọc dãy chợ, Ra cầu đò |
| "Huyết Tế 0.30 • 100% • 0/9", "Tiến độ chưa lưu: 0 trận / 0 phút" | Bỏ khỏi màn chính. Huyết Tế qua mỗi nấc 10 điểm thành một câu kể trong đoạn tả; con số nằm ở bảng Nhân vật |
| Cảnh báo chưa lưu | Một câu nhắc khi xuống đò mà chưa buộc dấu, và khi đã vào sâu rừng lau từ 2 trận |
| Lore cũ ở trấn (chuông, biển treo trời) | Không hiện. Chữ trấn viết mới theo LORE_MUA1_v2; dòng nhật ký mang lore cũ bị chặn trong bản thử |
| Ghi chú vẽ dưới tên NPC | Bỏ. Thay bằng 1–2 câu tả việc người đó đang làm, có bản ngày và bản đêm |
| Thoại dính đuôi "• Tử Vân" | Bản thử dùng lời riêng cho từng người, không lấy bảng `townWords` |
| Thanh Liên ghi "Y Sư" | Ghi "Hiệp Sĩ Thánh" |
| Màn chọn lớp dùng hình đầu tròn | Dùng `assets/classes/c0_lung…c4_lung.png`; mỗi lớp 1–2 câu tả, chỉ số chữ nhỏ bên dưới; xuất thân và đặc tính gấp lại, đã chọn sẵn |
| Nút bày khắp nơi | Thanh trên: tên nơi, cấp, vàng. Hai quả cầu. Một nút "Mở bảng" gom Túi, Nhân vật, Kỹ năng, Nhiệm vụ, Bản đồ, Nhật ký, bình thuốc |
| Lô Hoa Lâm | Đoạn tả + Lần theo vết kéo / Tìm tới bia Liễu Bi / Lục bụi lau / Quay về bến |
| Trận đánh | Giữ thanh máu, nút đòn, ấn, bình thuốc, hiệu ứng, biểu tượng trạng thái. Thêm ô câu kể ngay trên nút đòn |

Trong trận ở 390px còn hai sửa bố cục: hai quả cầu xuống cùng hàng với bình thuốc (trước đó đè lên nút Thủ thế), và bỏ ba dòng số liệu (máu/năng lượng người đi cùng đã có thẻ riêng, "Địch cấp… Kháng bị trừ…", dòng giảng giải về ấn).

## 3. Quy tắc trình bày mới (để áp cho cả game)

1. **Một màn = một đoạn tả + lựa chọn.** Đoạn tả 3–5 câu, nằm giữa, chữ to. Dưới nó 3–5 lựa chọn, mỗi lựa chọn là một hành động ("Ghé lò rèn"), không phải tên bảng.
2. **Lựa chọn nên làm tiếp được tô đỏ.** Mỗi màn nhiều nhất một nút đỏ, đổi theo chặng nhiệm vụ. Nút lùi luôn nằm cuối, nhạt màu.
3. **Người chỉ hiện khi tới chỗ họ.** Tới nơi mới thấy chân dung, 1–2 câu tả việc đang làm, rồi lời nói. Không dùng trường `look` (ghi chú vẽ) và `job` cũ để hiển thị.
4. **Đoạn tả ghép từ các câu viết tay theo trạng thái thật:** giờ (sáng, trưa, chiều, tối), chặng nhiệm vụ, nấc Huyết Tế. Mỗi câu viết riêng cho đúng một tình huống; không ghép chữ theo khuôn.
5. **Con số chỉ hiện khi cần ra quyết định.** Thanh trên: nơi, cấp, vàng. Máu và năng lượng: hai quả cầu. Số còn lại vào bảng.
6. **Hệ thống nói bằng lời kể.** Huyết Tế qua mốc, chưa lưu, hết thể lực, hết năng lượng, thiếu vàng: mỗi thứ một câu kể. Việc lưu gọi là "buộc dải vải vào cọc mốc".
7. **Trận đánh:** mỗi lượt một ô kể tối đa 2 câu, ngay trên nút đòn. Câu đầu là việc ngươi vừa làm, câu sau là việc địch sắp làm. Đòn lớn được báo trước một lượt bằng câu màu cam, kèm cách đỡ.
8. **Giọng văn:** ngôi "ngươi"; câu dài nối dấu phẩy xen câu ngắn; tả cái thấy, nghe, ngửi; cảm xúc qua cơ thể. Cấm: khẩu hiệu ba nhịp, "như một…", triết lý, "người chơi", lore cũ.
9. **Thoại NPC:** ngắn, đời thường, có thứ bậc xưng hô (Ôn Lam và Thanh Liên "ta – ngươi", Đỉnh Vũ gọi "nhóc", Bắc Thần gọi "khách", Tiêu Dật gọi "tiểu hữu", Vân Đằng gọi "tân binh", Tử Vân xưng "tiểu đệ" gọi "tiền bối"), có lúc trêu.
10. **390px trước:** nút cao tối thiểu 48px, không có gì đè lên nút, không tràn ngang.

## 4. Cách kiểm

`node tools/check-thu.js [URL]` đi cả chuỗi ở 390px và kiểm 30 mục, trong đó:
- quét 40 màn (mọi chữ hiện ra, kể cả các bảng mở từ nút gom) tìm: chuông, biển treo, khắc tên, người chơi, ghi chú vẽ, đuôi "• tên NPC", "Y Sư", "Huyết Tế <số>", "Tiến độ chưa lưu" → 0;
- trấn có 3–5 lựa chọn, đoạn tả 3–5 câu, thanh trên đúng ba thứ;
- câu kể nằm trên nút đòn; báo đòn lớn trước một lượt; hết năng lượng thì kể;
- lưu → tải lại → Tiếp Tục còn nguyên; console 0 lỗi.

Ảnh chụp và toàn bộ chữ đã quét: `design/ban-thu/` (`chu_hien_thi.txt`).

## 5. Còn ngoài phạm vi / chưa làm

- Trang đọc truyện (mở đầu, thoại nhiệm vụ) vẫn là giao diện và chữ cũ đã duyệt; bản thử không sửa.
- `data/npcs.js` vẫn chứa `look`, `job: "Y Sư"`, `townWords` có lore cũ. Bản thử chỉ không hiển thị chúng; link chính vẫn hiện. Áp cho cả game thì phải sửa dữ liệu gốc.
- Bảng Túi, Kỹ năng, Bản đồ, cửa hàng, lò rèn mở ra vẫn là bảng cũ.
- Thẻ địch trong trận còn dòng "Lượt tới • … • Kháng 55% Sét • Yếu Độc" và chữ "ĐÒN MẠNH SẮP TỚI" của giao diện cũ, trùng ý với câu kể.
- Ảnh nền trấn không đổi theo giờ: đoạn tả nói "trời tối hẳn" nhưng nền vẫn là cảnh ngày.
- Câu kể trận viết riêng cho 5 loại quái của Lô Hoa Lâm (e0–e4) và 5 lớp nhân vật. Quái khác rơi về câu chung.
- Giờ trong ngày suy ra từ thời gian chơi và số trận, chưa phải hệ thống thật của engine.
- Sáu NPC còn lại của trấn (Bắc Thần, Tiêu Dật, Huyền Mặc, Vân Đằng, Tử Vân, và phần việc phụ) có lời tả và lời chào, nhưng nhiệm vụ của họ ngoài q0–q1 vẫn mở bằng bảng Nhiệm vụ cũ.

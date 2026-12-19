# BẢN THỬ GIAO DIỆN — Nghịch Tế Phá Môn

Link bản thử: https://hoangnghtp-maker.github.io/nghich-te-pha-mon/thu-nghiem/
Link chính (không đổi): https://hoangnghtp-maker.github.io/nghich-te-pha-mon/

Phạm vi: tạo nhân vật → trấn Vô Ảnh Tân → Lô Hoa Lâm → một trận → về trấn. Hết phạm vi (bản đồ khác, hầm, tháp, Giới Vô Tận) game tự trở về giao diện cũ.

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

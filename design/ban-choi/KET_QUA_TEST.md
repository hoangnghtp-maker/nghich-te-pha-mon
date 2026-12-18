# Kết quả test • bản Chơi

Lệnh: mọi file trong tests/ (trừ file dùng chung load.js, bots.js, flow.js), voice-lint và dialogue chạy kèm --release.

```
v22.24.0 tests/assets.js  exit 0
v22.24.0 tests/balance-nt.js  exit 0
v22.24.0 tests/dialogue.js --release exit 0
v22.24.0 tests/difficulty.js  exit 0
v22.24.0 tests/fx.js  exit 0
v22.24.0 tests/items.js  exit 0
v22.24.0 tests/nghichte.js  exit 0
v22.24.0 tests/pending.js  exit 0
v22.24.0 tests/playcheck.js  exit 0
v22.24.0 tests/respond.js  exit 0
v22.24.0 tests/season.js  exit 0
v22.24.0 tests/simulate.js  exit 0
v22.24.0 tests/story-flow.js  exit 0
v22.24.0 tests/strategy.js  exit 0
v22.24.0 tests/tactics.js  exit 0
v22.24.0 tests/validate.js  exit 0
v22.24.0 tests/voice-lint.js --release exit 0
v24.22.3 tests/assets.js  exit 0
v24.22.3 tests/balance-nt.js  exit 0
v24.22.3 tests/dialogue.js --release exit 0
v24.22.3 tests/difficulty.js  exit 0
v24.22.3 tests/fx.js  exit 0
v24.22.3 tests/items.js  exit 0
v24.22.3 tests/nghichte.js  exit 0
v24.22.3 tests/pending.js  exit 0
v24.22.3 tests/playcheck.js  exit 0
v24.22.3 tests/respond.js  exit 0
v24.22.3 tests/season.js  exit 0
v24.22.3 tests/simulate.js  exit 0
v24.22.3 tests/story-flow.js  exit 0
v24.22.3 tests/strategy.js  exit 0
v24.22.3 tests/tactics.js  exit 0
v24.22.3 tests/validate.js  exit 0
v24.22.3 tests/voice-lint.js --release exit 0
v22.24.0 tests/old-save.js  exit 0
v22.24.0 tests/text-source.js  exit 0
v24.22.3 tests/old-save.js  exit 0
v24.22.3 tests/text-source.js  exit 0
```

## tests/story-flow.js
```
Ôn Lam           |  87 trang, mỗi trang 1 lần | 12 lời đồng hành đúng biến thể | 9 lõi, Sứ giả, kết mùa
Đỉnh Vũ          |  87 trang, mỗi trang 1 lần | 12 lời đồng hành đúng biến thể | 9 lõi, Sứ giả, kết mùa
Thanh Liên       |  87 trang, mỗi trang 1 lần | 12 lời đồng hành đúng biến thể | 9 lõi, Sứ giả, kết mùa
Huyền Mặc        |  87 trang, mỗi trang 1 lần | 12 lời đồng hành đúng biến thể | 9 lõi, Sứ giả, kết mùa
Không đồng hành  |  86 trang, mỗi trang 1 lần | 12 lời đồng hành bị bỏ | 9 lõi, Sứ giả, kết mùa
ĐẠT: 5 mạch truyện • 87 trang khác nhau đã phát • 117 trang thuộc nhánh khác (lớp khác, 16 nhiệm vụ phụ, hầm, tháp thử luyện, trùm tự do, thử thách ẩn, sinh tử đồng hành; kiểm ở tests/dialogue.js).
```
## tests/text-source.js
```
Khớp nguồn: 174 trang, 805 lời, 48 biến thể đồng hành, 12 nhiệm vụ, 24 kỹ năng ẩn. Không ô nào bị sửa.
```
## tests/old-save.js
```
Đạt: 3 bản lưu của bản Build nạp được, lưu lại và nạp lại khớp.
```
## tests/voice-lint.js
```
NGOẠI LỆ ĐÃ DUYỆT (chữ DOT giữ nguyên, xem design/NAP_CHU_LOI.md): 11
Đạt 209 trang, 903 ô, 192 nhánh, 52 nhiệm vụ. Không phát hiện lỗi giọng văn.
```
## tests/dialogue.js
```
204 trang đã kích hoạt, 903 ô, 49 thành tựu.
Tự Chạy hoàn thành toàn bộ hội thoại.
```
## tests/pending.js
```
Đã kiểm 209 trang, không còn ô chờ.
```
## tests/assets.js
```
Kiểm tra định dạng, kích thước, ảnh thiếu, thừa và trùng đạt.
```
## tests/items.js
```
Combo gốc • Dẫn Linh                         | ≥2       |       3 | ĐẠT • thêm 1 combo do độc bản mở
Combo gốc • Chiết Quang                      | ≥2       |       3 | ĐẠT • thêm 1 combo do độc bản mở
Combo dài 2–4 bước                           | có       |      có | ĐẠT
Bước sau tốn thêm 40–80% năng lượng          | có       |      có | ĐẠT
Tên ≤30 ký tự                                | có       |      có | ĐẠT
ID không trùng                               | có       |      có | ĐẠT

ĐẠT: đồ nền 306, dòng 116, độc bản 90, bộ 16, kết ngữ 32, combo 36.
```
## tests/fx.js
```
Chí mạng rung màn; tắt được                                    | ĐẠT • 128 lần
Giảm chớp: không đổi độ sáng                                   | ĐẠT
Số theo màu hệ                                                 | ĐẠT • #e9e2ff #8dffb0 #6fdc4a #ffffff #ffe14a #ff7a3a #7fd4ff
Có "Né" / "Chặn"                                               | ĐẠT
Ảnh kỹ năng đè lên mục tiêu khi tung chiêu                     | ĐẠT • 121 lần tung chiêu
Mở 27 trận, console không lỗi                                  | ĐẠT

ĐẠT: 32 mục • 427 đòn trúng (128 chí mạng) • 121 chiêu • 34 trạng thái • 163 ID hiệu ứng.
```
## tests/difficulty.js (phần cuối, không đổi so với bản Build)
```
  Quái thường • NGU + đồng hành              | ≤65%      |  37.6% | ĐẠT
  Tinh anh • NGU + đồng hành                 | ≤45%      |  16.3% | ĐẠT
  Trùm chiến dịch & hầm • NGU + đồng hành    | ≤10%      |   0.0% | ĐẠT
  Trùm mạnh • NGU + đồng hành                | ≤6%       |   0.4% | ĐẠT

Số lượt trung bình mỗi trận thắng của KHÔN:
  Quái thường             7.0 lượt
  Tinh anh                9.6 lượt
  Trùm chiến dịch & hầm   15.2 lượt
  Trùm mạnh               20.7 lượt

ĐẠT TẤT CẢ NGƯỠNG • 109 giây
```

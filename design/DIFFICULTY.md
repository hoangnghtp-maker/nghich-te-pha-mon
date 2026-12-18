# Độ khó • Bản Build

Mọi hệ số nằm trong `data/balance-build.js` (có chú thích từng dòng). Logic ở `engine/build.js` và `engine/combat.js`. Đo bằng `node tests/difficulty.js` (exit ≠ 0 khi lệch ngưỡng).

## Nguyên tắc

- Cấp không thay được build: hơn cấp địch lợi tối đa +10% tổng (bão hoà từ chênh 5 cấp); thấp hơn −8%/cấp, tối đa −60%. Kinh nghiệm giảm mạnh khi địch thấp hơn từ 6 cấp.
- Chỉ số địch tính từ "người chơi chuẩn cùng cấp" (`refAtk`, `refLife`, `turns`, `chip`), nên địch theo cấp vùng/bậc ở mọi độ khó.
- Kháng trần 75%. Phạt kháng: Ác Mộng −40, Địa Ngục −100, mỗi vùng sau −10, Giới bậc cao trừ thêm.
- Mọi cơ chế báo trước 1 lượt ở dòng "Lượt tới" của từng địch; Bách Khoa ghi điểm yếu, kháng, cơ chế sau lần gặp đầu.
- Dốc đầu game (`early`): cơ chế kiểm tra ĐỒ khởi từ 45% ở cấp 1, đủ 100% ở cấp 20. Cơ chế kiểm tra CÁCH ĐÁNH không giảm.

## Cơ chế địch

| Khoá | Tên | Báo trước | Cách đáp |
|---|---|---|---|
| heavy | Đòn lớn | Sắp tung đòn lớn | Thủ thế hoặc ngắt |
| reflect | Phản kích | Sắp dựng thế phản kích | Đừng đánh lượt tới: thủ hoặc uống thuốc |
| stack | Tích lực | Sắp bạo phát | Thủ thế để xóa tầng |
| heal | Hút sinh lực | Sắp hút sinh lực | Gây vết thương cấm hồi hoặc khóa |
| shield | Khiên hệ | Sắp dựng khiên | Phá bằng ấn đúng điểm yếu trước khi nổ |
| drain | Hút năng lượng | Sắp hút năng lượng | Giữ đủ năng lượng |
| breath | Hơi thở hệ | Sắp phun hơi thở | Cần kháng đúng hệ |
| bulwark | Khiên huyết | Sắp dựng khiên huyết | Dồn sát thương phá khiên |
| aura | Hệ khí | (thụ động, luôn hiện) | Cần kháng đúng hệ |
| curse | Huyết chú | (thụ động, luôn hiện) | Cần hút máu hoặc hồi máu |
| frenzy | Cuồng nộ | (thụ động, luôn hiện) | Cần tốc đánh để xoá tầng |
| phase | Chuyển giai đoạn | Sắp đổi hệ và gọi hộ vệ | Hạ hộ vệ trước |

Quái thường có 1 cơ chế, tinh anh có 1–3 tính chất ngẫu nhiên (Cường lực, Tăng tốc, Miễn hệ, Kết tinh, Hút năng lượng, Phản chấn, Huyết thực, Tụ lực), trùm có từ 2 cơ chế.

## Năm kiểu kiểm tra build của trùm

| Kiểu | Trùm kiểm tra | Mặc sai thì |
|---|---|---|
| res | Đủ kháng một hệ | Hơi thở và hệ khí theo hệ của trùm bào máu nhanh hơn hồi |
| sustain | Hút máu hoặc hồi phục | Huyết chú bào máu mỗi lượt, bình bị giảm hiệu lực |
| burst | Dồn sát thương phá khiên | Không phá kịp khiên huyết, khiên nổ |
| mana | Dư năng lượng khi bị hút | Cạn năng lượng, đứt combo, bị phản phệ |
| tempo | Canh nhịp khi phản đòn | Đánh vào lượt phản kích/bạo nộ tự chuốc sát thương |

Không bộ đồ nào qua cả năm kiểu: KHÔN mặc SAI build ở trùm mạnh chỉ thắng 18,2% (ngưỡng ≤30%).

## 28 trùm

| ID | Tên | Kiểu kiểm tra | Cơ chế | Kháng | Yếu | Miễn | Rơi riêng (độc bản / bộ / tinh thể) |
|---|---|---|---|---|---|---|---|
| b0 | Đồng Ngưu | Đủ kháng một hệ | Đòn lớn, Hơi thở hệ, Hệ khí, Chuyển giai đoạn | Lửa | Sét | — | Dị Quân Trảm Ấn, U Minh Trái Khoán, Ôn Miên Lệ / Phá Môn Sát Trận / — |
| b1 | Hư Linh Ngư Lão | Hút máu hoặc hồi phục | Đòn lớn, Hút sinh lực, Huyết chú, Chuyển giai đoạn | Băng | Độc | — | Tam Tài Pháp Luân, Thánh Ấn Phản Chiếu, Ôn Miên Tâm Mạch / Linh Hải Triều Sinh / — |
| b2 | Á Kình | Dồn sát thương phá khiên | Đòn lớn, Khiên huyết, Chuyển giai đoạn | Sét | Lửa | — | Vong Linh Triệu Thiếp, Ưng Nhãn Tuyệt Tức, Á Kình Di Ngôn / Thiết Bích Trấn Quan / — |
| b3 | Trùng Hậu | Dư năng lượng khi bị hút | Đòn lớn, Hút năng lượng, Chuyển giai đoạn | Độc | Băng | — | Thánh Dụ Tàn Quyển, Đoạn Mạch Dư Chấn, Á Kình Mộng / Tứ Tượng Hộ Giới / — |
| b4 | Manh Kỵ Sĩ | Canh nhịp khi phản đòn | Đòn lớn, Phản kích, Cuồng nộ, Chuyển giai đoạn | Lửa | Sét | — | Truy Hồn Tiễn Phổ, Huyết Giáp Phản Phệ, Sa Hậu Linh Âm / Tật Phong Truy Ảnh / — |
| b5 | Hoàng Sa Nữ Đế | Đủ kháng một hệ | Đòn lớn, Hơi thở hệ, Tích lực, Hệ khí, Chuyển giai đoạn | Băng | Độc | — | Đoạn Mạch Thủ Sáo, Dẫn Linh Tế Đàn, Lô Giám Thệ Ước / Huyết Thệ Tà Dương / — |
| b6 | Xích Chú Sư | Hút máu hoặc hồi phục | Đòn lớn, Hút sinh lực, Tích lực, Huyết chú, Chuyển giai đoạn | Sét | Lửa | Sét | Huyết Giáp Tâm Kính, Chiết Quang Song Ảnh, Lô Giám Tàn Hôi / Liên Hoàn Thức Tỉnh / Linh Hồn Tinh |
| b7 | Tam Ngạc Khuyển | Dồn sát thương phá khiên | Đòn lớn, Khiên huyết, Tích lực, Chuyển giai đoạn | Độc | Băng | — | Dẫn Linh Cốt Địch, Ngoại Lực Phá Giới, Đê Thần Di Tích / Dị Quân Di Giáp / Hộ Hồn Tinh |
| b8 | Lô Giám | Dư năng lượng khi bị hút | Đòn lớn, Hút năng lượng, Tích lực, Chuyển giai đoạn | Lửa | Sét | — | Chiết Quang Lăng Kính, Thức Tỉnh Linh Hải, Thiên Hải Dao Khúc / Phá Môn Sát Trận / — |
| b9 | Trấn Đê Long | Canh nhịp khi phản đòn | Đòn lớn, Phản kích, Tích lực, Cuồng nộ, Chuyển giai đoạn | Băng | Độc | — | Cuồng Hồn Huyết Thệ, Bất Diệt Thạch Tâm, Ôn Miên Di Ngôn / Linh Hải Triều Sinh / Sát Hồn Tinh |
| b10 | Điểm Thi Sứ | Đủ kháng một hệ | Đòn lớn, Hơi thở hệ, Khiên hệ, Hệ khí, Chuyển giai đoạn | Sét | Lửa | — | Băng Hỏa Đồng Lô, Tứ Tượng Trấn Phù, Ôn Miên Mộng / Thiết Bích Trấn Quan / — |
| b11 | Ôn Trầm | Hút máu hoặc hồi phục | Đòn lớn, Hút sinh lực, Khiên hệ, Huyết chú, Chuyển giai đoạn | Độc | Băng | — | U Minh Trái Khoán, Tật Ảnh Vô Tung, Á Kình Linh Âm / Tứ Tượng Hộ Giới / — |
| b12 | Tảo Bà | Dồn sát thương phá khiên | Đòn lớn, Khiên huyết, Khiên hệ, Chuyển giai đoạn | Lửa | Sét | — | Thánh Ấn Phản Chiếu, Huyết Thực Ma Nha, Sa Hậu Thệ Ước / Tật Phong Truy Ảnh / Huyết Hồn Tinh |
| b13 | Ngọc Sư | Dư năng lượng khi bị hút | Đòn lớn, Hút năng lượng, Khiên hệ, Chuyển giai đoạn | Băng | Độc | Băng | Ưng Nhãn Tuyệt Tức, Dị Quân Trảm Ấn, Sa Hậu Tàn Hôi / Huyết Thệ Tà Dương / Linh Hồn Tinh |
| b14 | Hổ Phách Phong | Canh nhịp khi phản đòn | Đòn lớn, Phản kích, Khiên hệ, Cuồng nộ, Chuyển giai đoạn | Sét | Lửa | — | Đoạn Mạch Dư Chấn, Tam Tài Pháp Luân, Lô Giám Di Tích / Liên Hoàn Thức Tỉnh / — |
| b15 | Hôi Thạch Cự Nhân | Đủ kháng một hệ | Đòn lớn, Hơi thở hệ, Hút sinh lực, Hệ khí, Chuyển giai đoạn | Độc | Băng | — | Huyết Giáp Phản Phệ, Vong Linh Triệu Thiếp, Đê Thần Dao Khúc / Dị Quân Di Giáp / — |
| b16 | Nhật Bức | Hút máu hoặc hồi phục | Đòn lớn, Hút sinh lực, Huyết chú, Chuyển giai đoạn | Lửa | Sét | — | Dẫn Linh Tế Đàn, Thánh Dụ Tàn Quyển, Đê Thần Khí Tức / Phá Môn Sát Trận / — |
| b17 | Miên Ảnh | Dồn sát thương phá khiên | Đòn lớn, Khiên huyết, Hút sinh lực, Chuyển giai đoạn | Băng | Độc | — | Chiết Quang Song Ảnh, Truy Hồn Tiễn Phổ, Thiên Hải Bí Ấn / Linh Hải Triều Sinh / — |
| b18 | Thủ Tháp Kiêu | Dư năng lượng khi bị hút | Đòn lớn, Hút năng lượng, Hút sinh lực, Chuyển giai đoạn | Sét | Lửa | — | Ngoại Lực Phá Giới, Đoạn Mạch Thủ Sáo, Ôn Miên Linh Âm / Thiết Bích Trấn Quan / — |
| b19 | Kim Chu | Canh nhịp khi phản đòn | Đòn lớn, Phản kích, Hút sinh lực, Cuồng nộ, Chuyển giai đoạn | Độc | Băng | — | Thức Tỉnh Linh Hải, Huyết Giáp Tâm Kính, Á Kình Thệ Ước / Tứ Tượng Hộ Giới / — |
| b20 | Cốt Vương | Đủ kháng một hệ | Đòn lớn, Hơi thở hệ, Hệ khí, Chuyển giai đoạn | Lửa | Sét | Lửa | Bất Diệt Thạch Tâm, Dẫn Linh Cốt Địch, Á Kình Tàn Hôi / Tật Phong Truy Ảnh / — |
| b21 | Đao Phủ | Hút máu hoặc hồi phục | Đòn lớn, Hút sinh lực, Huyết chú, Chuyển giai đoạn | Băng | Độc | — | Tứ Tượng Trấn Phù, Chiết Quang Lăng Kính, Sa Hậu Di Tích / Huyết Thệ Tà Dương / — |
| b22 | Tử Quỷ | Dồn sát thương phá khiên | Đòn lớn, Khiên huyết, Chuyển giai đoạn | Sét | Lửa | — | Tật Ảnh Vô Tung, Cuồng Hồn Huyết Thệ, Lô Giám Dao Khúc / Liên Hoàn Thức Tỉnh / — |
| b23 | Lôi Thú | Dư năng lượng khi bị hút | Đòn lớn, Hút năng lượng, Chuyển giai đoạn | Độc | Băng | — | Huyết Thực Ma Nha, Băng Hỏa Đồng Lô, Lô Giám Khí Tức / Dị Quân Di Giáp / — |
| b24 | Hỏa Long | Canh nhịp khi phản đòn | Đòn lớn, Phản kích, Cuồng nộ, Chuyển giai đoạn | Lửa | Sét | — | Dị Quân Trảm Ấn, U Minh Trái Khoán, Đê Thần Bí Ấn / Phá Môn Sát Trận / — |
| b25 | Phong Nhãn | Đủ kháng một hệ | Đòn lớn, Hơi thở hệ, Tích lực, Hệ khí, Chuyển giai đoạn | Băng | Độc | — | Tam Tài Pháp Luân, Thánh Ấn Phản Chiếu, Thiên Hải Lệ / Linh Hải Triều Sinh / — |
| b26 | Đê Thần | Hút máu hoặc hồi phục | Đòn lớn, Hút sinh lực, Tích lực, Huyết chú, Chuyển giai đoạn | Sét | Lửa | — | Vong Linh Triệu Thiếp, Ưng Nhãn Tuyệt Tức, Ôn Miên Thệ Ước / Thiết Bích Trấn Quan / — |
| b27 | Sứ giả Dị Quân | Dồn sát thương phá khiên | Đòn lớn, Khiên huyết, Tích lực, Chuyển giai đoạn | Độc | Băng | Độc | Thánh Dụ Tàn Quyển, Đoạn Mạch Dư Chấn, Ôn Miên Tàn Hôi / Tứ Tượng Hộ Giới / Linh Hồn Tinh |

## Ba bot đo

Cùng cấp, cùng số lượng và bậc đồ (Ma thuật, cùng cấp vật phẩm); chỉ khác hành vi và cách chọn dòng.

- NGU: spam đòn mạnh nhất, không thủ/ngắt, không combo, mọi món dồn sát thương.
- NGU +10: như trên, hơn địch 10 cấp.
- KHÔN: chọn dòng theo kiểu kiểm tra ghi trong Bách Khoa, ra combo đúng thứ tự, thủ/ngắt khi có báo, dọn quái con, uống bình đúng lúc. Chỉ đọc thông tin giao diện cho thấy; không biết trước số ngẫu nhiên.

Phạm vi: 9 lớp × 3 độ khó × 38 nội dung (quái thường, tinh anh, 28 trùm, Giới 4/8/12/16, tháp 25/50/75/100) = 1026 ô × 200 lượt, hạt cố định 20261218.
Trùm mạnh = trùm tự do, tháp ≥75, Giới 12–16, Sứ giả.

## Kết quả (Node 24, 200 lượt/ô)

```
Lượt mỗi ô: 200 • hạt 20261218 • 1026 ô (9 lớp × 3 độ khó × 38 nội dung) • 874800 trận

NỘI DUNG • BOT                               | MỤC TIÊU  | THỰC TẾ | ĐẠT/KHÔNG
Quái thường • NGU                            | 40–60%    |  51.1% | ĐẠT
Quái thường • NGU +10                        | ≤75%      |  52.8% | ĐẠT
Quái thường • KHÔN                           | ≥90%      |  97.7% | ĐẠT
Tinh anh • NGU                               | 20–40%    |  24.1% | ĐẠT
Tinh anh • NGU +10                           | ≤55%      |  21.8% | ĐẠT
Tinh anh • KHÔN                              | 85–95%    |  92.9% | ĐẠT
Trùm chiến dịch & hầm • NGU                  | ≤5%       |   0.1% | ĐẠT
Trùm chiến dịch & hầm • NGU +10              | ≤10%      |   0.3% | ĐẠT
Trùm chiến dịch & hầm • KHÔN                 | 75–90%    |  87.4% | ĐẠT
Trùm mạnh • NGU                              | ≤1%       |   0.3% | ĐẠT
Trùm mạnh • NGU +10                          | ≤5%       |   0.5% | ĐẠT
Trùm mạnh • KHÔN                             | 60–80%    |  77.6% | ĐẠT

Theo độ khó (thông tin thêm, cùng ngưỡng):
  Thường   Quái thường             NGU  40.4%  NGU +10  43.2%  KHÔN  97.2%
  Thường   Tinh anh                NGU  20.2%  NGU +10  13.6%  KHÔN  94.4%
  Thường   Trùm chiến dịch & hầm   NGU   0.0%  NGU +10   0.1%  KHÔN  86.8%
  Thường   Trùm mạnh               NGU   0.1%  NGU +10   0.0%  KHÔN  73.5%
  Ác Mộng  Quái thường             NGU  56.1%  NGU +10  55.1%  KHÔN  97.6%
  Ác Mộng  Tinh anh                NGU  23.6%  NGU +10  24.2%  KHÔN  94.7%
  Ác Mộng  Trùm chiến dịch & hầm   NGU   0.3%  NGU +10   0.4%  KHÔN  88.1%
  Ác Mộng  Trùm mạnh               NGU   0.1%  NGU +10   0.7%  KHÔN  78.1%
  Địa Ngục Quái thường             NGU  56.9%  NGU +10  60.1%  KHÔN  98.4%
  Địa Ngục Tinh anh                NGU  28.6%  NGU +10  27.5%  KHÔN  89.7%
  Địa Ngục Trùm chiến dịch & hầm   NGU   0.2%  NGU +10   0.3%  KHÔN  87.5%
  Địa Ngục Trùm mạnh               NGU   0.6%  NGU +10   0.6%  KHÔN  81.1%

KHÔN mặc SAI build • Trùm mạnh               | ≤30%      |  18.2% | ĐẠT

KHÔN theo lớp (trung bình mọi nội dung  84.9%):
  Cuồng Chiến lệch trung bình                | ≤10 điểm  |  87.5% (+2.6) | ĐẠT
  Pháp Sư lệch trung bình                    | ≤10 điểm  |  79.9% (-5.0) | ĐẠT
  Tử Linh Sư lệch trung bình                 | ≤10 điểm  |  78.6% (-6.3) | ĐẠT
  Hiệp Sĩ Thánh lệch trung bình              | ≤10 điểm  |  88.6% (+3.8) | ĐẠT
  Xạ Thủ lệch trung bình                     | ≤10 điểm  |  83.5% (-1.3) | ĐẠT
  Đoạn Mạch lệch trung bình                  | ≤10 điểm  |  86.5% (+1.6) | ĐẠT
  Huyết Giáp lệch trung bình                 | ≤10 điểm  |  88.7% (+3.9) | ĐẠT
  Dẫn Linh lệch trung bình                   | ≤10 điểm  |  83.9% (-0.9) | ĐẠT
  Chiết Quang lệch trung bình                | ≤10 điểm  |  86.6% (+1.7) | ĐẠT

Đồng hành đi cùng NGU (không được vượt trần của NGU quá 5 điểm):
  Quái thường • NGU + đồng hành              | ≤65%      |  37.6% | ĐẠT
  Tinh anh • NGU + đồng hành                 | ≤45%      |  16.3% | ĐẠT
  Trùm chiến dịch & hầm • NGU + đồng hành    | ≤10%      |   0.0% | ĐẠT
  Trùm mạnh • NGU + đồng hành                | ≤6%       |   0.4% | ĐẠT

Số lượt trung bình mỗi trận thắng của KHÔN:
  Quái thường             7.0 lượt
  Tinh anh                9.6 lượt
  Trùm chiến dịch & hầm   15.2 lượt
  Trùm mạnh               20.7 lượt

ĐẠT TẤT CẢ NGƯỠNG • 72 giây
```

## Ghi chú trung thực

- Tinh anh • NGU đạt sát sàn (24,1% trong khoảng 20–40%); riêng độ khó Thường là 20,2%.
- NGU +10 ở tinh anh (21,8%) không cao hơn NGU (24,1%). Suy đoán: +10 cấp chỉ cho +10% còn tính chất tinh anh là ngẫu nhiên; chưa kiểm chứng riêng nguyên nhân này.
- Pháp Sư và Tử Linh Sư thấp hơn trung bình 5–6 điểm, vẫn trong ngưỡng ±10.
- `tests/flow.js` làm yếu địch cho các phép thử LUỒNG cũ (simulate, playcheck, balance-nt). Các phép thử đó không đo độ khó; `tests/difficulty.js` luôn dùng địch nguyên bản.

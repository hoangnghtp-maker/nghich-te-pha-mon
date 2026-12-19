# Nghịch Tế Phá Môn • Kiểm tra chơi thử

Chuông Lưu tại vùng 1 khôi phục nguyên trạng sau 5 trận và sự kiện chết. Nạp lại không phát Hồi 0. Sinh tử xóa ô và giữ kho. Màu HUD đổi đúng trận 5 hoặc giây 600. Dùng die() để kích hoạt xử lý chết, kiểm tra cả chết trong chiến đấu khi đo giới.

## Lựa chọn

Mỗi lượt dựng sẵn các Hồi trước đã xong, nhận nhiệm vụ, mở rương và trả nhiệm vụ. Đã kiểm cả trang trả, trang nhánh, thưởng chung và chống nhận lặp. Kiểm tra màn kết hiển thị đúng hậu quả và loại trừ nhánh còn lại.

| Mã | Chọn | Trang | Thêm | Hậu quả |
|---|---|---|---|---|
| q24 | Cứu Độ Phu | chon_q24_0 | +4 Sức | Lão Độ Phu chống sào trở lại, đón từng nhà qua đê. |
| q24 | Giữ bạc cứu tế | chon_q24_1 | 180 vàng | Không còn đò ghé bến. Bạc chìm vào bùn lạnh. |
| q28 | Chia nước | chon_q28_0 | +4 Nhanh | Đoàn xe quay lại, trên xe chở đầy lương. |
| q28 | Bán nước | chon_q28_1 | 180 vàng | Giếng trơ đáy. Đoàn xe mỗi người một ngả. |
| q32 | Tha Tín Sứ | chon_q32_0 | +4 Thể | Chỉ Tín Sứ chịu đứng ra làm chứng cho Ôn Lam. |
| q32 | Tịch thu tiền công | chon_q32_1 | 180 vàng | Ôn Lam kể hết, người nghe vẫn lắc đầu. |
| q36 | Mở cửa đê | chon_q36_0 | +4 Năng | Đèn lại sáng dưới từng mái ngói. |
| q36 | Thu phí qua đê | chon_q36_1 | 180 vàng | Nhà không đủ bạc phải căng lều ngủ trên mặt đê. |

## Bàn Mở Giới

Không có ngưỡng cấp riêng theo bậc. Dựng nhân vật cấp 60 Địa Ngục đã thắng mùa, có lính không đồ, 3 kỹ năng đầu cấp 20, thủ khi báo đòn, dùng ấn phá khiên và cấm hồi, uống máu dưới 40%. Mỗi lượt có 3 bình máu. Tám món hợp lệ qua equip, yếu là Thường bậc nền 7, vừa là Ma Thuật bậc 10, tốt là Hiếm bậc 11 (chỉ số nền từ 0). Thuộc tính ngẫu nhiên từng lượt.

200 hạt giống mỗi ô. Thắng khi qua cả 4 trận. Lượt đánh trung bình tính cả lần thua. Tỉ lệ rơi tính số lần vào giới có ít nhất một món chia cho 200, tính cả đồ rơi trước khi chết và bản đồ thưởng. Cột phụ loại bản đồ thưởng chắc chắn. Cảnh báo nếu tốt <30% hoặc yếu >95%.

| Lớp | Bậc | Đồ | Thắng | Lượt | Ngọc | Bản đồ | Bản đồ ngoài thưởng | Cờ |
|---|---|---|---:|---:|---:|---:|---:|---|
| Cuồng Chiến | 4 | Yếu | 100% | 28.79 | 66.5% | 100% | 61.5% | Cảnh báo |
| Cuồng Chiến | 4 | Vừa | 100% | 26.64 | 69% | 100% | 64.5% |  |
| Cuồng Chiến | 4 | Tốt | 100% | 26.70 | 69.5% | 100% | 64.5% |  |
| Cuồng Chiến | 8 | Yếu | 99.5% | 32.01 | 64.5% | 99.5% | 66% | Cảnh báo |
| Cuồng Chiến | 8 | Vừa | 99.5% | 28.61 | 72% | 99.5% | 59.5% |  |
| Cuồng Chiến | 8 | Tốt | 100% | 28.59 | 74% | 100% | 58.5% |  |
| Cuồng Chiến | 12 | Yếu | 98% | 34.95 | 71.5% | 99.5% | 65.5% | Cảnh báo |
| Cuồng Chiến | 12 | Vừa | 99.5% | 31.50 | 74% | 100% | 68% |  |
| Cuồng Chiến | 12 | Tốt | 99.5% | 31.30 | 72.5% | 100% | 69.5% |  |
| Cuồng Chiến | 16 | Yếu | 99.5% | 33.61 | 79% | 99.5% | 69% | Cảnh báo |
| Cuồng Chiến | 16 | Vừa | 99.5% | 30.62 | 78% | 99.5% | 68.5% |  |
| Cuồng Chiến | 16 | Tốt | 100% | 30.64 | 81.5% | 100% | 69.5% |  |
| Pháp Sư | 4 | Yếu | 100% | 30.26 | 66.5% | 100% | 63.5% | Cảnh báo |
| Pháp Sư | 4 | Vừa | 100% | 28.16 | 62.5% | 100% | 63% |  |
| Pháp Sư | 4 | Tốt | 100% | 28.16 | 63% | 100% | 60.5% |  |
| Pháp Sư | 8 | Yếu | 97.5% | 31.27 | 73% | 97.5% | 62% | Cảnh báo |
| Pháp Sư | 8 | Vừa | 99.5% | 29.64 | 70% | 99.5% | 61.5% |  |
| Pháp Sư | 8 | Tốt | 99.5% | 29.33 | 73.5% | 99.5% | 61.5% |  |
| Pháp Sư | 12 | Yếu | 99% | 35.47 | 75.5% | 99% | 66.5% | Cảnh báo |
| Pháp Sư | 12 | Vừa | 100% | 32.41 | 69.5% | 100% | 69.5% |  |
| Pháp Sư | 12 | Tốt | 100% | 32.45 | 69% | 100% | 67% |  |
| Pháp Sư | 16 | Yếu | 98.5% | 33.88 | 71.5% | 99% | 73% | Cảnh báo |
| Pháp Sư | 16 | Vừa | 99.5% | 31.91 | 79% | 99.5% | 66% |  |
| Pháp Sư | 16 | Tốt | 99% | 31.63 | 75% | 99% | 63% |  |
| Tử Linh Sư | 4 | Yếu | 100% | 31.71 | 68.5% | 100% | 64.5% | Cảnh báo |
| Tử Linh Sư | 4 | Vừa | 100% | 29.64 | 66.5% | 100% | 61% |  |
| Tử Linh Sư | 4 | Tốt | 100% | 29.23 | 65% | 100% | 58% |  |
| Tử Linh Sư | 8 | Yếu | 99% | 34.31 | 70% | 99% | 65.5% | Cảnh báo |
| Tử Linh Sư | 8 | Vừa | 98.5% | 30.86 | 75% | 99% | 63.5% |  |
| Tử Linh Sư | 8 | Tốt | 99.5% | 30.76 | 76% | 99.5% | 65.5% |  |
| Tử Linh Sư | 12 | Yếu | 97.5% | 40.03 | 76.5% | 97.5% | 73% | Cảnh báo |
| Tử Linh Sư | 12 | Vừa | 99.5% | 34.88 | 70.5% | 100% | 71% |  |
| Tử Linh Sư | 12 | Tốt | 99.5% | 34.57 | 71.5% | 100% | 71.5% |  |
| Tử Linh Sư | 16 | Yếu | 99% | 37.23 | 73% | 99.5% | 67.5% | Cảnh báo |
| Tử Linh Sư | 16 | Vừa | 99% | 34.07 | 70.5% | 99.5% | 68% |  |
| Tử Linh Sư | 16 | Tốt | 99% | 34.02 | 76% | 99.5% | 66.5% |  |
| Hiệp Sĩ Thánh | 4 | Yếu | 100% | 36.71 | 65% | 100% | 61% | Cảnh báo |
| Hiệp Sĩ Thánh | 4 | Vừa | 100% | 34.02 | 63% | 100% | 57.5% |  |
| Hiệp Sĩ Thánh | 4 | Tốt | 100% | 33.48 | 63% | 100% | 60.5% |  |
| Hiệp Sĩ Thánh | 8 | Yếu | 100% | 39.51 | 66% | 100% | 74% | Cảnh báo |
| Hiệp Sĩ Thánh | 8 | Vừa | 100% | 35.83 | 75% | 100% | 68.5% |  |
| Hiệp Sĩ Thánh | 8 | Tốt | 99.5% | 35.47 | 74.5% | 100% | 68.5% |  |
| Hiệp Sĩ Thánh | 12 | Yếu | 100% | 43.32 | 70.5% | 100% | 68% | Cảnh báo |
| Hiệp Sĩ Thánh | 12 | Vừa | 100% | 39.49 | 73.5% | 100% | 62% |  |
| Hiệp Sĩ Thánh | 12 | Tốt | 100% | 38.91 | 76.5% | 100% | 67% |  |
| Hiệp Sĩ Thánh | 16 | Yếu | 100% | 43.23 | 75% | 100% | 71.5% | Cảnh báo |
| Hiệp Sĩ Thánh | 16 | Vừa | 100% | 39.95 | 78% | 100% | 72% |  |
| Hiệp Sĩ Thánh | 16 | Tốt | 100% | 39.51 | 78% | 100% | 70.5% |  |
| Xạ Thủ | 4 | Yếu | 100% | 18.77 | 68.5% | 100% | 63.5% | Cảnh báo |
| Xạ Thủ | 4 | Vừa | 100% | 17.92 | 70% | 100% | 63.5% |  |
| Xạ Thủ | 4 | Tốt | 100% | 17.68 | 69.5% | 100% | 60% |  |
| Xạ Thủ | 8 | Yếu | 99% | 20.54 | 66% | 99% | 65.5% | Cảnh báo |
| Xạ Thủ | 8 | Vừa | 99.5% | 19.13 | 73% | 99.5% | 61% |  |
| Xạ Thủ | 8 | Tốt | 100% | 19.09 | 73.5% | 100% | 59% |  |
| Xạ Thủ | 12 | Yếu | 99.5% | 21.61 | 72.5% | 99.5% | 66.5% | Cảnh báo |
| Xạ Thủ | 12 | Vừa | 100% | 20.64 | 73.5% | 100% | 65.5% |  |
| Xạ Thủ | 12 | Tốt | 99.5% | 20.41 | 75% | 99.5% | 68.5% |  |
| Xạ Thủ | 16 | Yếu | 99.5% | 22.31 | 77% | 99.5% | 68.5% | Cảnh báo |
| Xạ Thủ | 16 | Vừa | 100% | 21.00 | 76.5% | 100% | 62.5% |  |
| Xạ Thủ | 16 | Tốt | 100% | 20.84 | 75.5% | 100% | 63% |  |

## Nghi lễ Vọng Âm

500 đợt độc lập, xoay vòng 10 trùm theo thứ tự dữ liệu. Dùng cùng cấu hình Cuồng Chiến tốt ở mỗi trận để loại trừ hao mòn và chi phí. Chỉ giữ di vật khác mã sau trận thắng, giả định lưu sau mỗi trận. Thất bại vẫn tính vào số lượt.

| Trung bình | Trung vị | Tối đa | Tổng trận | Thua |
|---:|---:|---:|---:|---:|
| 94.248 | 85 | 349 | 47124 | 2 |

Số lần gặp từng trùm theo thứ tự b0 (4945), b1 (4865), b3 (4865), b4 (4777), b6 (4777), b7 (4668), b9 (4668), b10 (4557), b12 (4557), b13 (4445).

Hai lần hạ b27 bằng công thức năm di vật. Có danh hiệu Bậc thầy thử luyện. Tìm đồ tăng 15 điểm phần trăm lần đầu và 0 lần sau.

## Điểm cần xem xét

Có 20 trên 60 ô vượt ngưỡng, xem cột Cờ. Đây là kết quả của một cách phân điểm và ưu tiên chiêu, không đại diện cho mọi cách chơi. Tỉ lệ bản đồ gồm cả phần thưởng luôn ít nhất bằng tỉ lệ thắng. 

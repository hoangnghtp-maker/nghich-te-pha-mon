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
| Cuồng Chiến | 4 | Yếu | 99.5% | 29.18 | 69.5% | 99.5% | 61% | Cảnh báo |
| Cuồng Chiến | 4 | Vừa | 99.5% | 27.29 | 64% | 99.5% | 65% |  |
| Cuồng Chiến | 4 | Tốt | 99.5% | 27.25 | 65.5% | 99.5% | 64% |  |
| Cuồng Chiến | 8 | Yếu | 97.5% | 32.98 | 68.5% | 97.5% | 59% | Cảnh báo |
| Cuồng Chiến | 8 | Vừa | 99% | 29.79 | 64% | 99.5% | 68% |  |
| Cuồng Chiến | 8 | Tốt | 99.5% | 29.65 | 66.5% | 99.5% | 71.5% |  |
| Cuồng Chiến | 12 | Yếu | 97.5% | 36.76 | 69% | 98% | 65% | Cảnh báo |
| Cuồng Chiến | 12 | Vừa | 100% | 33.28 | 80.5% | 100% | 67% |  |
| Cuồng Chiến | 12 | Tốt | 100% | 33.01 | 78.5% | 100% | 69.5% |  |
| Cuồng Chiến | 16 | Yếu | 99% | 34.91 | 76.5% | 99% | 70.5% | Cảnh báo |
| Cuồng Chiến | 16 | Vừa | 98.5% | 32.09 | 72.5% | 98.5% | 72% |  |
| Cuồng Chiến | 16 | Tốt | 100% | 32.07 | 71% | 100% | 70% |  |
| Pháp Sư | 4 | Yếu | 99.5% | 27.46 | 66% | 99.5% | 66.5% | Cảnh báo |
| Pháp Sư | 4 | Vừa | 100% | 23.98 | 71.5% | 100% | 55.5% |  |
| Pháp Sư | 4 | Tốt | 99.5% | 23.91 | 74% | 99.5% | 56% |  |
| Pháp Sư | 8 | Yếu | 98% | 28.26 | 70% | 99% | 61% | Cảnh báo |
| Pháp Sư | 8 | Vừa | 99.5% | 25.23 | 71% | 99.5% | 66.5% |  |
| Pháp Sư | 8 | Tốt | 99.5% | 24.77 | 69% | 99.5% | 67.5% |  |
| Pháp Sư | 12 | Yếu | 99.5% | 32.17 | 70.5% | 99.5% | 68.5% | Cảnh báo |
| Pháp Sư | 12 | Vừa | 100% | 26.75 | 74.5% | 100% | 66.5% |  |
| Pháp Sư | 12 | Tốt | 99.5% | 26.36 | 73% | 99.5% | 66.5% |  |
| Pháp Sư | 16 | Yếu | 99.5% | 29.25 | 79% | 99.5% | 70.5% | Cảnh báo |
| Pháp Sư | 16 | Vừa | 100% | 25.41 | 75% | 100% | 75.5% |  |
| Pháp Sư | 16 | Tốt | 100% | 25.11 | 73% | 100% | 77% |  |
| Tử Linh Sư | 4 | Yếu | 98.5% | 56.55 | 60% | 99% | 59% | Cảnh báo |
| Tử Linh Sư | 4 | Vừa | 98% | 50.30 | 68.5% | 98% | 58.5% |  |
| Tử Linh Sư | 4 | Tốt | 97% | 49.48 | 67% | 97% | 57.5% |  |
| Tử Linh Sư | 8 | Yếu | 92.5% | 62.34 | 61.5% | 93% | 62.5% |  |
| Tử Linh Sư | 8 | Vừa | 95.5% | 57.91 | 71% | 97% | 63% |  |
| Tử Linh Sư | 8 | Tốt | 97% | 56.48 | 68.5% | 97% | 64% |  |
| Tử Linh Sư | 12 | Yếu | 87.5% | 73.43 | 64% | 88.5% | 60% |  |
| Tử Linh Sư | 12 | Vừa | 95.5% | 67.35 | 71% | 98% | 68.5% |  |
| Tử Linh Sư | 12 | Tốt | 96.5% | 67.06 | 71.5% | 97.5% | 61% |  |
| Tử Linh Sư | 16 | Yếu | 88.5% | 69.21 | 69% | 91% | 64% |  |
| Tử Linh Sư | 16 | Vừa | 95.5% | 61.23 | 72% | 96.5% | 71% |  |
| Tử Linh Sư | 16 | Tốt | 93% | 61.33 | 68.5% | 95% | 69% |  |
| Hiệp Sĩ Thánh | 4 | Yếu | 97.5% | 54.92 | 67% | 97.5% | 58.5% | Cảnh báo |
| Hiệp Sĩ Thánh | 4 | Vừa | 98.5% | 49.58 | 68% | 99% | 60% |  |
| Hiệp Sĩ Thánh | 4 | Tốt | 98.5% | 49.82 | 62.5% | 98.5% | 59.5% |  |
| Hiệp Sĩ Thánh | 8 | Yếu | 90.5% | 63.11 | 66% | 92% | 53.5% |  |
| Hiệp Sĩ Thánh | 8 | Vừa | 98% | 57.48 | 66% | 99% | 66.5% |  |
| Hiệp Sĩ Thánh | 8 | Tốt | 96.5% | 56.09 | 66% | 98% | 64.5% |  |
| Hiệp Sĩ Thánh | 12 | Yếu | 89% | 73.31 | 71% | 91.5% | 64% |  |
| Hiệp Sĩ Thánh | 12 | Vừa | 94.5% | 67.06 | 73% | 95.5% | 58% |  |
| Hiệp Sĩ Thánh | 12 | Tốt | 97.5% | 66.50 | 70.5% | 98% | 66.5% |  |
| Hiệp Sĩ Thánh | 16 | Yếu | 91% | 68.84 | 69% | 93% | 64% |  |
| Hiệp Sĩ Thánh | 16 | Vừa | 96% | 62.09 | 72.5% | 96.5% | 68.5% |  |
| Hiệp Sĩ Thánh | 16 | Tốt | 95.5% | 61.16 | 75% | 96.5% | 67.5% |  |
| Xạ Thủ | 4 | Yếu | 100% | 23.51 | 62% | 100% | 57% | Cảnh báo |
| Xạ Thủ | 4 | Vừa | 100% | 20.70 | 67% | 100% | 61% |  |
| Xạ Thủ | 4 | Tốt | 100% | 20.32 | 63.5% | 100% | 57% |  |
| Xạ Thủ | 8 | Yếu | 99.5% | 26.14 | 68.5% | 99.5% | 67% | Cảnh báo |
| Xạ Thủ | 8 | Vừa | 100% | 23.07 | 65% | 100% | 64% |  |
| Xạ Thủ | 8 | Tốt | 100% | 22.49 | 67.5% | 100% | 62% |  |
| Xạ Thủ | 12 | Yếu | 99.5% | 27.87 | 70.5% | 99.5% | 67.5% | Cảnh báo |
| Xạ Thủ | 12 | Vừa | 100% | 23.80 | 76% | 100% | 70.5% |  |
| Xạ Thủ | 12 | Tốt | 99% | 23.42 | 71.5% | 99.5% | 67.5% |  |
| Xạ Thủ | 16 | Yếu | 99% | 27.81 | 75.5% | 99% | 71% | Cảnh báo |
| Xạ Thủ | 16 | Vừa | 100% | 24.38 | 77% | 100% | 61.5% |  |
| Xạ Thủ | 16 | Tốt | 100% | 24.07 | 77% | 100% | 62.5% |  |

## Nghi lễ Vọng Âm

500 đợt độc lập, xoay vòng 10 trùm theo thứ tự dữ liệu. Dùng cùng cấu hình Cuồng Chiến tốt ở mỗi trận để loại trừ hao mòn và chi phí. Chỉ giữ di vật khác mã sau trận thắng, giả định lưu sau mỗi trận. Thất bại vẫn tính vào số lượt.

| Trung bình | Trung vị | Tối đa | Tổng trận | Thua |
|---:|---:|---:|---:|---:|
| 92.64 | 83 | 323 | 46320 | 13 |

Số lần gặp từng trùm theo thứ tự b0 (4871), b1 (4774), b3 (4774), b4 (4685), b6 (4685), b7 (4594), b9 (4594), b10 (4486), b12 (4486), b13 (4371).

Hai lần hạ b27 bằng công thức năm di vật. Có danh hiệu Bậc thầy thử luyện. Tìm đồ tăng 15 điểm phần trăm lần đầu và 0 lần sau.

## Điểm cần xem xét

Có 14 trên 60 ô vượt ngưỡng, xem cột Cờ. Đây là kết quả của một cách phân điểm và ưu tiên chiêu, không đại diện cho mọi cách chơi. Tỉ lệ bản đồ gồm cả phần thưởng luôn ít nhất bằng tỉ lệ thắng. 

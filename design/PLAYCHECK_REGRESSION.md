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
| Cuồng Chiến | 4 | Yếu | 100% | 20.36 | 67% | 100% | 62.5% | Cảnh báo |
| Cuồng Chiến | 4 | Vừa | 100% | 15.17 | 64% | 100% | 62% |  |
| Cuồng Chiến | 4 | Tốt | 100% | 14.70 | 65% | 100% | 61.5% |  |
| Cuồng Chiến | 8 | Yếu | 98.5% | 23.16 | 68% | 99% | 64% | Cảnh báo |
| Cuồng Chiến | 8 | Vừa | 100% | 16.91 | 68.5% | 100% | 64% |  |
| Cuồng Chiến | 8 | Tốt | 99.5% | 16.14 | 70% | 99.5% | 65.5% |  |
| Cuồng Chiến | 12 | Yếu | 81.5% | 26.28 | 67% | 85% | 57.5% |  |
| Cuồng Chiến | 12 | Vừa | 98% | 19.64 | 73.5% | 99.5% | 72.5% |  |
| Cuồng Chiến | 12 | Tốt | 97.5% | 19.20 | 77% | 99% | 75% |  |
| Cuồng Chiến | 16 | Yếu | 3% | 15.09 | 17.5% | 12.5% | 11.5% |  |
| Cuồng Chiến | 16 | Vừa | 41.5% | 22.70 | 46.5% | 50.5% | 36% |  |
| Cuồng Chiến | 16 | Tốt | 46.5% | 23.34 | 44% | 58% | 40% |  |
| Pháp Sư | 4 | Yếu | 92% | 24.39 | 62% | 94% | 54% |  |
| Pháp Sư | 4 | Vừa | 99% | 18.11 | 60% | 99% | 61% |  |
| Pháp Sư | 4 | Tốt | 99.5% | 18.02 | 61.5% | 99.5% | 59% |  |
| Pháp Sư | 8 | Yếu | 84% | 24.36 | 66% | 88% | 58% |  |
| Pháp Sư | 8 | Vừa | 97.5% | 18.45 | 65% | 97.5% | 61.5% |  |
| Pháp Sư | 8 | Tốt | 98% | 17.95 | 65% | 98% | 61% |  |
| Pháp Sư | 12 | Yếu | 72.5% | 27.57 | 61.5% | 77.5% | 50% |  |
| Pháp Sư | 12 | Vừa | 98% | 21.95 | 77.5% | 98% | 68.5% |  |
| Pháp Sư | 12 | Tốt | 97% | 21.24 | 76% | 97.5% | 65% |  |
| Pháp Sư | 16 | Yếu | 1.5% | 14.93 | 16.5% | 19% | 18.5% |  |
| Pháp Sư | 16 | Vừa | 37% | 22.73 | 38% | 47% | 32.5% |  |
| Pháp Sư | 16 | Tốt | 39.5% | 21.91 | 41% | 50% | 36.5% |  |
| Tử Linh Sư | 4 | Yếu | 96% | 21.33 | 61% | 97% | 59% | Cảnh báo |
| Tử Linh Sư | 4 | Vừa | 100% | 17.09 | 65.5% | 100% | 66.5% |  |
| Tử Linh Sư | 4 | Tốt | 100% | 16.86 | 71.5% | 100% | 63.5% |  |
| Tử Linh Sư | 8 | Yếu | 95% | 21.89 | 61.5% | 95.5% | 59.5% |  |
| Tử Linh Sư | 8 | Vừa | 99.5% | 16.80 | 73% | 99.5% | 67% |  |
| Tử Linh Sư | 8 | Tốt | 100% | 16.26 | 75% | 100% | 64.5% |  |
| Tử Linh Sư | 12 | Yếu | 58.5% | 23.95 | 49% | 69.5% | 52% |  |
| Tử Linh Sư | 12 | Vừa | 97% | 21.18 | 70.5% | 98% | 59.5% |  |
| Tử Linh Sư | 12 | Tốt | 97% | 20.66 | 72% | 98% | 64% |  |
| Tử Linh Sư | 16 | Yếu | 1% | 11.53 | 14% | 13% | 12.5% |  |
| Tử Linh Sư | 16 | Vừa | 39% | 18.36 | 41% | 47.5% | 36.5% |  |
| Tử Linh Sư | 16 | Tốt | 39.5% | 18.88 | 42.5% | 49% | 39.5% |  |
| Hiệp Sĩ Thánh | 4 | Yếu | 99.5% | 22.89 | 68.5% | 99.5% | 66% | Cảnh báo |
| Hiệp Sĩ Thánh | 4 | Vừa | 100% | 16.59 | 68.5% | 100% | 60% |  |
| Hiệp Sĩ Thánh | 4 | Tốt | 100% | 16.30 | 69% | 100% | 60% |  |
| Hiệp Sĩ Thánh | 8 | Yếu | 96.5% | 23.94 | 69% | 97% | 58.5% | Cảnh báo |
| Hiệp Sĩ Thánh | 8 | Vừa | 100% | 19.00 | 64.5% | 100% | 67.5% |  |
| Hiệp Sĩ Thánh | 8 | Tốt | 100% | 18.50 | 68.5% | 100% | 64.5% |  |
| Hiệp Sĩ Thánh | 12 | Yếu | 76% | 26.79 | 62% | 78.5% | 60% |  |
| Hiệp Sĩ Thánh | 12 | Vừa | 95% | 22.43 | 66% | 96% | 70% |  |
| Hiệp Sĩ Thánh | 12 | Tốt | 95% | 21.50 | 65% | 95.5% | 67.5% |  |
| Hiệp Sĩ Thánh | 16 | Yếu | 10.5% | 15.64 | 12.5% | 19% | 16.5% |  |
| Hiệp Sĩ Thánh | 16 | Vừa | 46.5% | 26.00 | 39% | 54% | 40.5% |  |
| Hiệp Sĩ Thánh | 16 | Tốt | 47.5% | 26.18 | 39% | 55.5% | 40.5% |  |
| Xạ Thủ | 4 | Yếu | 99.5% | 13.70 | 70% | 99.5% | 64.5% | Cảnh báo |
| Xạ Thủ | 4 | Vừa | 100% | 11.16 | 61% | 100% | 59% |  |
| Xạ Thủ | 4 | Tốt | 100% | 10.91 | 64.5% | 100% | 59.5% |  |
| Xạ Thủ | 8 | Yếu | 100% | 16.30 | 67% | 100% | 64.5% | Cảnh báo |
| Xạ Thủ | 8 | Vừa | 100% | 12.50 | 70.5% | 100% | 68% |  |
| Xạ Thủ | 8 | Tốt | 100% | 12.18 | 71.5% | 100% | 65.5% |  |
| Xạ Thủ | 12 | Yếu | 91% | 19.14 | 60.5% | 94% | 61% |  |
| Xạ Thủ | 12 | Vừa | 99.5% | 14.96 | 72.5% | 99.5% | 63.5% |  |
| Xạ Thủ | 12 | Tốt | 99.5% | 14.47 | 68% | 99.5% | 64% |  |
| Xạ Thủ | 16 | Yếu | 7.5% | 15.37 | 22% | 25% | 23% |  |
| Xạ Thủ | 16 | Vừa | 64% | 20.32 | 53.5% | 72.5% | 49.5% |  |
| Xạ Thủ | 16 | Tốt | 66.5% | 20.01 | 61.5% | 72.5% | 50.5% |  |

## Nghi lễ Vọng Âm

500 đợt độc lập, xoay vòng 10 trùm theo thứ tự dữ liệu. Dùng cùng cấu hình Cuồng Chiến tốt ở mỗi trận để loại trừ hao mòn và chi phí. Chỉ giữ di vật khác mã sau trận thắng, giả định lưu sau mỗi trận. Thất bại vẫn tính vào số lượt.

| Trung bình | Trung vị | Tối đa | Tổng trận | Thua |
|---:|---:|---:|---:|---:|
| 93.168 | 85 | 361 | 46584 | 2 |

Số lần gặp từng trùm theo thứ tự b0 (4908), b1 (4813), b3 (4813), b4 (4723), b6 (4723), b7 (4595), b9 (4595), b10 (4503), b12 (4503), b13 (4408).

Hai lần hạ b27 bằng công thức năm di vật. Có danh hiệu Bậc thầy thử luyện. Tìm đồ tăng 15 điểm phần trăm lần đầu và 0 lần sau.

## Điểm cần xem xét

Có 7 trên 60 ô vượt ngưỡng, xem cột Cờ. Đây là kết quả của một cách phân điểm và ưu tiên chiêu, không đại diện cho mọi cách chơi. Tỉ lệ bản đồ gồm cả phần thưởng luôn ít nhất bằng tỉ lệ thắng. 

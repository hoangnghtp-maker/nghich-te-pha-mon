# Vọng Triều • Kiểm tra chơi thử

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

Không có ngưỡng cấp riêng theo bậc. Dựng nhân vật cấp 60 Địa Ngục đã thắng mùa, có lính không đồ, 3 kỹ năng đầu cấp 20, thủ khi báo đòn, uống máu dưới 40%. Mỗi lượt có 3 bình máu. Tám món hợp lệ qua equip, yếu là Thường bậc nền 7, vừa là Ma Thuật bậc 10, tốt là Hiếm bậc 11 (chỉ số nền từ 0). Thuộc tính ngẫu nhiên từng lượt.

200 hạt giống mỗi ô. Thắng khi qua cả 4 trận. Lượt đánh trung bình tính cả lần thua. Tỉ lệ rơi tính số lần vào giới có ít nhất một món chia cho 200, tính cả đồ rơi trước khi chết và bản đồ thưởng. Cột phụ loại bản đồ thưởng chắc chắn. Cảnh báo nếu tốt <30% hoặc yếu >95%.

| Lớp | Bậc | Đồ | Thắng | Lượt | Ngọc | Bản đồ | Bản đồ ngoài thưởng | Cờ |
|---|---|---|---:|---:|---:|---:|---:|---|
| Cuồng Chiến | 4 | Yếu | 100% | 22.11 | 73% | 100% | 59.5% | Cảnh báo |
| Cuồng Chiến | 4 | Vừa | 100% | 17.90 | 64.5% | 100% | 59.5% |  |
| Cuồng Chiến | 4 | Tốt | 100% | 17.14 | 69% | 100% | 61% |  |
| Cuồng Chiến | 8 | Yếu | 93.5% | 29.36 | 71% | 94% | 56% |  |
| Cuồng Chiến | 8 | Vừa | 100% | 23.77 | 60.5% | 100% | 63.5% |  |
| Cuồng Chiến | 8 | Tốt | 100% | 22.32 | 69.5% | 100% | 64% |  |
| Cuồng Chiến | 12 | Yếu | 33.5% | 30.16 | 43% | 52.5% | 39.5% |  |
| Cuồng Chiến | 12 | Vừa | 99.5% | 30.25 | 73.5% | 100% | 68.5% |  |
| Cuồng Chiến | 12 | Tốt | 100% | 28.18 | 71% | 100% | 63% |  |
| Cuồng Chiến | 16 | Yếu | 6% | 24.88 | 24% | 21.5% | 20% |  |
| Cuồng Chiến | 16 | Vừa | 94.5% | 37.45 | 76% | 95% | 69% |  |
| Cuồng Chiến | 16 | Tốt | 96.5% | 35.49 | 78.5% | 97.5% | 68% |  |
| Pháp Sư | 4 | Yếu | 100% | 24.43 | 69.5% | 100% | 60% | Cảnh báo |
| Pháp Sư | 4 | Vừa | 100% | 19.55 | 68% | 100% | 63.5% |  |
| Pháp Sư | 4 | Tốt | 100% | 18.20 | 67% | 100% | 57% |  |
| Pháp Sư | 8 | Yếu | 88.5% | 31.32 | 64% | 91% | 63% |  |
| Pháp Sư | 8 | Vừa | 100% | 23.59 | 71% | 100% | 69% |  |
| Pháp Sư | 8 | Tốt | 100% | 22.91 | 75.5% | 100% | 72% |  |
| Pháp Sư | 12 | Yếu | 37% | 31.87 | 48.5% | 49.5% | 38.5% |  |
| Pháp Sư | 12 | Vừa | 99.5% | 32.41 | 74.5% | 99.5% | 66.5% |  |
| Pháp Sư | 12 | Tốt | 100% | 30.25 | 70% | 100% | 64.5% |  |
| Pháp Sư | 16 | Yếu | 9% | 26.00 | 30.5% | 29.5% | 25.5% |  |
| Pháp Sư | 16 | Vừa | 93% | 35.91 | 73% | 93.5% | 63.5% |  |
| Pháp Sư | 16 | Tốt | 96.5% | 34.87 | 81% | 98% | 67% |  |
| Tử Linh Sư | 4 | Yếu | 99% | 20.85 | 63.5% | 100% | 61% | Cảnh báo |
| Tử Linh Sư | 4 | Vừa | 100% | 16.67 | 66% | 100% | 59.5% |  |
| Tử Linh Sư | 4 | Tốt | 100% | 15.94 | 67.5% | 100% | 65.5% |  |
| Tử Linh Sư | 8 | Yếu | 84.5% | 26.57 | 66% | 88% | 61.5% |  |
| Tử Linh Sư | 8 | Vừa | 99.5% | 22.15 | 73.5% | 99.5% | 63.5% |  |
| Tử Linh Sư | 8 | Tốt | 100% | 20.80 | 65.5% | 100% | 63.5% |  |
| Tử Linh Sư | 12 | Yếu | 22.5% | 26.92 | 38% | 38% | 28% |  |
| Tử Linh Sư | 12 | Vừa | 95% | 29.87 | 69% | 96% | 65% |  |
| Tử Linh Sư | 12 | Tốt | 99% | 28.66 | 76.5% | 99.5% | 60% |  |
| Tử Linh Sư | 16 | Yếu | 5% | 19.29 | 19.5% | 20% | 19% |  |
| Tử Linh Sư | 16 | Vừa | 86.5% | 33.23 | 65.5% | 90% | 70.5% |  |
| Tử Linh Sư | 16 | Tốt | 92% | 32.10 | 73% | 94% | 69% |  |
| Hiệp Sĩ Thánh | 4 | Yếu | 100% | 23.34 | 64.5% | 100% | 63% | Cảnh báo |
| Hiệp Sĩ Thánh | 4 | Vừa | 100% | 19.31 | 67% | 100% | 66% |  |
| Hiệp Sĩ Thánh | 4 | Tốt | 100% | 18.25 | 68.5% | 100% | 63% |  |
| Hiệp Sĩ Thánh | 8 | Yếu | 100% | 30.93 | 72.5% | 100% | 67% | Cảnh báo |
| Hiệp Sĩ Thánh | 8 | Vừa | 100% | 24.18 | 75.5% | 100% | 64% |  |
| Hiệp Sĩ Thánh | 8 | Tốt | 100% | 23.50 | 71% | 100% | 63% |  |
| Hiệp Sĩ Thánh | 12 | Yếu | 99% | 43.85 | 69.5% | 99% | 69% | Cảnh báo |
| Hiệp Sĩ Thánh | 12 | Vừa | 100% | 33.16 | 77.5% | 100% | 67.5% |  |
| Hiệp Sĩ Thánh | 12 | Tốt | 100% | 31.41 | 69.5% | 100% | 71.5% |  |
| Hiệp Sĩ Thánh | 16 | Yếu | 65.5% | 48.38 | 49% | 71% | 46.5% |  |
| Hiệp Sĩ Thánh | 16 | Vừa | 97.5% | 44.28 | 70.5% | 98% | 66% |  |
| Hiệp Sĩ Thánh | 16 | Tốt | 98.5% | 41.27 | 76% | 99% | 69% |  |
| Xạ Thủ | 4 | Yếu | 100% | 15.56 | 76% | 100% | 57% | Cảnh báo |
| Xạ Thủ | 4 | Vừa | 100% | 13.43 | 71.5% | 100% | 65% |  |
| Xạ Thủ | 4 | Tốt | 100% | 12.91 | 65% | 100% | 65.5% |  |
| Xạ Thủ | 8 | Yếu | 100% | 21.43 | 71.5% | 100% | 67% | Cảnh báo |
| Xạ Thủ | 8 | Vừa | 100% | 18.20 | 68.5% | 100% | 65.5% |  |
| Xạ Thủ | 8 | Tốt | 100% | 17.51 | 71.5% | 100% | 68% |  |
| Xạ Thủ | 12 | Yếu | 67% | 26.61 | 63% | 77% | 55.5% |  |
| Xạ Thủ | 12 | Vừa | 99.5% | 23.48 | 69% | 99.5% | 67.5% |  |
| Xạ Thủ | 12 | Tốt | 100% | 22.50 | 71% | 100% | 65.5% |  |
| Xạ Thủ | 16 | Yếu | 23.5% | 23.98 | 42% | 43% | 36.5% |  |
| Xạ Thủ | 16 | Vừa | 93.5% | 27.23 | 74.5% | 96.5% | 67% |  |
| Xạ Thủ | 16 | Tốt | 95.5% | 26.33 | 80% | 96.5% | 65.5% |  |

## Nghi lễ Vọng Âm

500 đợt độc lập, xoay vòng 10 trùm theo thứ tự dữ liệu. Dùng cùng cấu hình Cuồng Chiến tốt ở mỗi trận để loại trừ hao mòn và chi phí. Chỉ giữ di vật khác mã sau trận thắng, giả định lưu sau mỗi trận. Thất bại vẫn tính vào số lượt.

| Trung bình | Trung vị | Tối đa | Tổng trận | Thua |
|---:|---:|---:|---:|---:|
| 93.276 | 83 | 313 | 46638 | 0 |

Số lần gặp từng trùm theo thứ tự b0 (4906), b1 (4810), b3 (4810), b4 (4721), b6 (4721), b7 (4616), b9 (4616), b10 (4516), b12 (4516), b13 (4406).

Hai lần hạ b27 bằng công thức năm di vật. Có danh hiệu Vạn Chung Chi Chủ. Tìm đồ tăng 15 điểm phần trăm lần đầu và 0 lần sau.

## Điểm cần xem xét

Có 8 trên 60 ô vượt ngưỡng, xem cột Cờ. Đây là kết quả của một cách phân điểm và ưu tiên chiêu, không đại diện cho mọi cách chơi. Tỉ lệ bản đồ gồm cả phần thưởng luôn ít nhất bằng tỉ lệ thắng. Không thay đổi cân bằng.

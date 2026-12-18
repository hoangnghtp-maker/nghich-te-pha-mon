# Mùa 1 • Mười điểm kiểm tra

1. **Lách điểm lưu.** Bỏ ghi lúc vẽ, hẹn giờ và thoát. Xuất lấy ô đã ghi. tests/season.js thử lưu trong hàng thoại, khi nói chuyện, trong cảnh và sau mở rương. tests/simulate.js thử trong trận và giữa giới.
2. **Mất cả kho hoặc nhân đôi đồ.** Ghi ba ô cùng kho chung trong một lần ghi. Đọc kho mới nhất khi đổi ô. Kiểm tra chuyển đồ qua hai ô và từ chối phiên bản ghi cũ. Dùng một thẻ để tránh hai lần ghi đồng thời.
3. **Mất quá nhiều hoặc quá ít sau khi chết.** Đối chiếu toàn trạng thái, kể cả thời gian, sau hai trận và ba phút trên năm lớp. Có chuông ngay trước bốn trùm. HUD cảnh báo sau năm trận hoặc mười phút. Sinh tử có bài thử xóa riêng.
4. **Bản cũ kẹt ở xác hoặc trùm đã đánh sớm.** Chuyển đồ ở xác về rương riêng và bỏ dấu đã hạ trùm nếu chưa hoàn tất việc tương ứng. Kiểm tra mẫu bản cũ không có trường mùa. Bản ngoại tuyến đã xuất trước khi chết có thể được nhập lại bằng tay.
5. **Trùm khó hoặc dễ quá.** Trận cày tăng theo cấp và độ khó. Khóa nhóm sau theo độ khó, thử cả mười đường vào. Đã sửa cờ báo đòn của trùm chết khiến nhân vật tiếp tục thủ khi chỉ còn lính. Mô phỏng không đo cảm nhận của người chơi.
6. **Vỡ cân bằng giới.** Bài thử đầu cho thấy đàn đông ở bậc thấp gây quá nhiều sát thương. Hạ công đàn bốn và tăng dần theo bậc. Đã chạy ba giới đầu mỗi lớp, kiểm tra sinh 160 giới ở đủ 16 bậc và giới hạn hệ số. Chưa mô phỏng mọi tổ hợp trang bị ở bậc cao.
7. **Tạo lại bản đồ miễn phí.** Vật phẩm giữ hạt giống và bậc. Trừ ngay khi mở. Lưu tại cổng giữ trạng thái đã trừ. Chết sau cổng phục hồi cùng một giới nếu đã ghi cổng. Rời giới đóng đường quay lại bằng cuộn.
8. **Ngọc phá công thức.** Chỉ khảm ngọc thường và ấn. Tách công thức năm vật báu, từ chối chỉ số nguyên liệu trùng và kiểm tra xem trước không tiêu hao. Thử đủ tám ngọc kể cả dòng khóa, chất lượng, nhận diện.
9. **Phần thưởng lặp.** Thư viện tính theo ID, từng mảnh bộ riêng biệt. Vàng theo cặp vòng và độ khó. Khởi đầu vòng cộng tiêu thụ quyền mở vòng mới. Thử lặp chuyển độ khó và lặp vòng, kiểm tra giới hạn kho.
10. **Kẹt thoại và chọn thay người chơi.** Đối chiếu 519 câu với bản cũ, duyệt từng đoạn với giới hạn bước, thử hai nhánh của bốn lựa chọn. Kiểm tra giao diện Chromium qua máy chủ cục bộ ở 360 × 740 với tự chạy, quay lại ô, chết ngoài vùng và chết trong giới.

# Nghịch Tế Phá Môn – Mùa 1

## Đối chiếu với Playcheck

a. So từng byte data/quests.js. Với data/dialogue.js, chỉ loại năm trường disabled mới khi so. Cả hai khớp. Không sửa tên hay chữ trong các ô gốc. Nhãn vùng trong trình đọc được ánh xạ khi hiển thị. Xem design/CON_SOT_TEN.md cho phần chưa có tên thay thế. Tệp này ghi cả những từ trùng nghĩa khác như kho chung.

b. tests/nghichte.js nạp mã Playcheck trong máy ảo Node, tạo bản lưu có kho và 24 nhiệm vụ chính xong, rồi đối chiếu các trường sau chuyển đổi. Mảng cũ giữ 40 giá trị đầu, thêm q40–q51. Các trang tắt không tự phát. Phiên bản lưu vẫn là 1. Chưa có bản lưu cá nhân của người chơi để thử mọi tổ hợp lịch sử.

c. Điểm Huyết Tế nằm trong bản lưu và nhật ký theo mã nhân vật. Đã kiểm tăng theo giây, sự kiện duy nhất, nhập lại bản cũ, chết, tải lại, không tăng trong Giới và trận thử luyện, giảm tốc theo lõi, chốt sau q41. Sàn 20% là giới hạn bảo vệ, chín lõi thực tế đạt 28%. Không chống được việc xóa localStorage, sửa JSON thủ công hoặc nhập bản cũ trên thiết bị khác chưa có nhật ký.

d. Đối chiếu 15 cặp cùng cấu hình trong design/PLAYCHECK_NGHICHTE.md. Ở 0/300/600 điểm, tỉ lệ thắng lần lượt từ 91,3/83,6/70,7% lên 94,6/88,4/76,2%. Có đồng hành giúp tăng trung bình 4,53 điểm phần trăm. Mức tăng lớn nhất 9 điểm ở Cuồng Chiến 600. Không thấy đồng hành thay người chơi trong phép thử này. Chưa kết luận cho ba NPC khác, nhánh ẩn và bộ đồ tối ưu.

e. Các kiểm tra trạng thái có dùng victory() để cô lập điều kiện. Riêng simulate.js đánh theo lượt thật qua đủ năm lớp và ba độ khó, qua chín lõi, q41, sáu hầm, 100 tầng. playcheck.js và balance-nt.js đều gọi turn(). Phép thử nhánh ẩn đo 2.000 lần rút ngẫu nhiên có hạt giống, không phải 2.000 lượt chơi hết mùa. Kết quả 520/2.000, tức 26%. Đã phát hiện và sửa lỗi lên cấp hồi máu trước khi xét điều kiện Huyết Giáp. Kiểm tra JSON phát hiện cờ đánh một mình có lúc bị mất vì undefined. Đã chuyển về boolean và thử lại.

## Kiểm thử

- tests/load.js, pending.js, validate.js, dialogue.js, season.js, simulate.js, assets.js, voice-lint.js, nghichte.js, playcheck.js, balance-nt.js đều trả mã 0. Hai lệnh dialogue và voice-lint với --release cũng trả mã 0. Cảnh báo 66 ID chờ biên tập và 868 ảnh thiếu. Hai bảng kết quả giữ riêng để so với PLAYCHECK.md cũ.
- Thử Chromium ngoại tuyến bằng bộ nạp tệp cục bộ ở 390 và 1366 px, tạo nhân vật, bỏ qua mở đầu, chọn Ôn Lam, lưu và nạp lại. Môi trường kiểm thử chặn đường dẫn file trực tiếp nên đã dùng ánh xạ yêu cầu sang tệp cùng thư mục, không triển khai lên web.
- Bản này dùng ba tài liệu đã duyệt trong design. Các mô tả và câu chuyện gốc còn nhắc tới chuông. Bước tới cần biên tập nội dung trước khi phát hành.

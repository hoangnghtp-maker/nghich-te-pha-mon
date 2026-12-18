# Nạp chữ • ô không nạp được

Sinh bởi `node tools/import-text.js`. Nguồn: DOT1_trang_v3.json → DOT2_trang_v2.json → DOT3_trang_v2.json, DOT1_cho.json, KY_NANG_AN.json. Công cụ không sửa chữ; ô lỗi giữ bản cũ (nếu có) và nằm trong bảng dưới.

| Nguồn | ID | Lý do |
|---|---|---|
| — | — | Không có ô lỗi |

## Số liệu

- Trang trong 3 file DOT (sau khi đè): 174 • trong đó trang sự kiện mới: 30
- Ô lấy từ DOT: 793 • ô lỗi giữ chữ cũ: 0 • tổng trang trong game: 209 • tổng ô: 903
- gap_su_gia lấy từ: DOT2_trang_v2.json
- Nhiệm vụ q40–q51 có chữ: 12/12 • kỹ năng ẩn có chữ: 24/24

## Ô đã nạp NGUYÊN VĂN nhưng chạm luật giọng văn (tests/voice-lint.js)

Chữ giữ đúng file DOT. Các mục dưới được miễn trong voice-lint qua design/chu/NGOAI_LE_GIONG_VAN.json (khớp nguyên văn). Nếu biên tập sửa chữ thì xoá mục tương ứng. Tạo lại danh sách: node tests/voice-lint.js --write-exceptions.

| Ô / khoá | Chi tiết |
|---|---|
| tra_q2_o5 | từ kiêng ("hãy"): Ta sẽ bảo họ mở đường cho dân. Ngươi nghỉ một lát rồi hãy sang đầm. |
| tra_q8_o3 | câu "Tốt" đã có ở người nói khác (n0 → n8) |
| tra_q14_o3 | câu "Tốt" đã có ở người nói khác (n8 → n16) |
| chon_q24_1_o3 | câu "Ta hiểu" đã có ở người nói khác (nguoi_choi → n7) |
| chon_q28_0_o3 | câu "Được" đã có ở người nói khác (nguoi_choi → n15) |
| hoi0_thuc_o1 | lời dẫn quá 2 câu: Mưa vừa tạnh. Dưới mái quán bỏ hoang, nước nhỏ xuống cạnh bàn tay người vừa tỉnh dậy. Ngoài đường có tiếng móng cào trên đá. |
| nhan_q41_o5 | câu "Coi chừng" đã có ở người nói khác (nguoi_choi → n0) |
| dong_hanh_di_o2 | câu "Đi cẩn thận" đã có ở người nói khác (dong_hanh → nguoi_choi) |
| n7 | câu "Ngồi xuống đây" đã có ở người nói khác (nguoi_choi → n7) |
| dialogue.js | từ kiêng ("hãy"): Ta sẽ bảo họ mở đường cho dân. Ngươi nghỉ một lát rồi hãy sang đầm. |
| ngoài cửa | cụm nối lặp 5 lần (trần 3) |

## Trang trong game không có trong file DOT (giữ chữ cũ)

gap_b18, ha_b18, gap_b19, ha_b19, gap_b20, ha_b20, gap_b21, ha_b21, gap_b22, ha_b22, gap_b23, ha_b23, gap_b24, ha_b24, gap_b25, ha_b25, gap_b26, ha_b26, gap_b27, ha_b27, thap_f10, thap_f20, thap_f30, thap_f40, thap_f50, thap_f60, thap_f70, thap_f80, thap_f90, thap_f100, ket_q23_0 (đã tắt), ket_q23_1 (đã tắt), ket_q23_2 (đã tắt), hoi0_bien (đã tắt), hoi0_chuong (đã tắt)

## Nhãn do code ghép (không phải lời truyện, chờ duyệt nếu muốn đổi)

Trang mới trong file DOT không có tiêu đề. Tiêu đề hiện trong Thư Viện ghép từ tên nhiệm vụ (DOT1_cho.json), tên trùm và nhãn giao diện sẵn có:

- chon_dong_hanh: Chọn người đồng hành
- gap_su_gia: Đối mặt • Sứ giả Dị Quân
- ha_su_gia: Sau trận • Sứ giả Dị Quân
- nhan_q41: Nhận việc • Đóng cánh cổng
- tra_q41: Trở về • Đóng cánh cổng
- nhan_q42: Nhận việc • Thử sức ngắt phép
- tra_q42: Trở về • Thử sức ngắt phép
- nhan_q43: Nhận việc • Giữ người qua nạn
- tra_q43: Trở về • Giữ người qua nạn
- nhan_q44: Nhận việc • Thu hồi sức mạnh
- tra_q44: Trở về • Thu hồi sức mạnh
- nhan_q45: Nhận việc • Đuổi bắt ma vật
- tra_q45: Trở về • Đuổi bắt ma vật
- nhan_q46: Nhận việc • Thử lại ngắt phép
- tra_q46: Trở về • Thử lại ngắt phép
- nhan_q47: Nhận việc • Thử lại hộ tống
- tra_q47: Trở về • Thử lại hộ tống
- nhan_q48: Nhận việc • Thử lại gọi hồn
- tra_q48: Trở về • Thử lại gọi hồn
- nhan_q49: Nhận việc • Thử lại bẻ hướng
- tra_q49: Trở về • Thử lại bẻ hướng
- roll_trung: Roll • Trúng
- roll_truot: Roll • Trượt
- chon_merge: MERGE
- chon_doi_class: ĐỔI HẲN
- dong_hanh_di: Đồng hành • Điều đi
- dong_hanh_ve: Đồng hành • Trở về
- dong_hanh_bi_thuong: Đồng hành • Bị thương
- dong_hanh_chet: Đồng hành • Trọng thương
- dong_hanh_hoi_sinh: Đồng hành • Hồi sinh

Địa danh của các trang này lấy theo bản đồ đang đứng. Người nói "dong_hanh" hiện tên đồng hành đang đi cùng.

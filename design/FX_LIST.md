# Danh sách ảnh hiệu ứng kỹ năng

Ảnh TĨNH, nền trong suốt, đặt tại `assets/fx/<ID>.png`. Game phủ ảnh lên mục tiêu (hoặc cả nhóm nếu diện rộng) trong 500 ms rồi mờ đi.
Thiếu ảnh riêng thì game dùng ảnh dự phòng theo hệ; thiếu cả ảnh dự phòng thì vẽ một khối màu theo hệ. Không bao giờ báo lỗi.

## Ảnh dự phòng theo hệ (nên vẽ trước)

| Tệp | Dùng cho | Màu khối khi thiếu |
|---|---|---|
| assets/fx/_lua.png | Hệ Lửa | đỏ cam |
| assets/fx/_bang.png | Hệ Băng | xanh lạnh |
| assets/fx/_set.png | Hệ Sét | vàng |
| assets/fx/_doc.png | Hệ Độc | xanh lá |
| assets/fx/_vatly.png | Vật lý | trắng |
| assets/fx/_hoi.png | Hồi phục | xanh ngọc |

## Kỹ năng (159 ID)

Kiểu: đơn = một mục tiêu; diện rộng = phủ cả nhóm địch; buff = phủ lên người dùng; hồi = phủ lên người được hồi.

| ID (tên tệp) | Tên | Lớp | Hệ | Kiểu | Dự phòng |
|---|---|---|---|---|---|
| k0 | Khai Sơn | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k1 | Đoạn Thủy | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k2 | Liên Hoàn Trảm | Cuồng Chiến | Vật lý | diện rộng | _vatly.png |
| k3 | Hồi Phong | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k4 | Toái Giáp | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k5 | Hoành Tảo | Cuồng Chiến | Vật lý | diện rộng | _vatly.png |
| k6 | Song Đao Vũ | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k7 | Bạo Vũ Đao | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k8 | Loạn Nhận Trận | Cuồng Chiến | Vật lý | diện rộng | _vatly.png |
| k9 | Hổ Hống | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k10 | Long Ngâm | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k11 | Chấn Âm | Cuồng Chiến | Vật lý | diện rộng | _vatly.png |
| k12 | Hồi Thanh | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k13 | Phá Địch | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k14 | Kinh Hồn Hống | Cuồng Chiến | Vật lý | diện rộng | _vatly.png |
| k15 | Cuồng Khiếu | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k16 | Thiên Lôi Hống | Cuồng Chiến | Vật lý | đơn | _vatly.png |
| k17 | Vạn Quân Nộ | Cuồng Chiến | Vật lý | diện rộng | _vatly.png |
| k18 | Đồng Bì | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k19 | Thiết Cân | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k20 | Cương Cốt | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k21 | Nhiệt Huyết | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k22 | Định Tâm | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k23 | Hộ Thân Giáp | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k24 | Thiết Quyền | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k25 | Bất Động Thân | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k26 | Chiến Hồn | Cuồng Chiến | Vật lý | buff | _vatly.png |
| k27 | Băng Châm | Pháp Sư | Băng | đơn | _bang.png |
| k28 | Hàn Châu | Pháp Sư | Băng | đơn | _bang.png |
| k29 | Sương Nhận | Pháp Sư | Băng | diện rộng | _bang.png |
| k30 | Băng Bích | Pháp Sư | Băng | đơn | _bang.png |
| k31 | Hàn Thương | Pháp Sư | Băng | đơn | _bang.png |
| k32 | Băng Vũ | Pháp Sư | Băng | diện rộng | _bang.png |
| k33 | Huyền Băng Ấn | Pháp Sư | Băng | đơn | _bang.png |
| k34 | Phong Tuyết | Pháp Sư | Băng | đơn | _bang.png |
| k35 | Cực Hàn Ngục | Pháp Sư | Băng | diện rộng | _bang.png |
| k36 | Hỏa Tiễn | Pháp Sư | Lửa | đơn | _lua.png |
| k37 | Hỏa Cầu | Pháp Sư | Lửa | đơn | _lua.png |
| k38 | Viêm Nhận | Pháp Sư | Lửa | diện rộng | _lua.png |
| k39 | Hỏa Trụ | Pháp Sư | Lửa | đơn | _lua.png |
| k40 | Xích Diễm Luân | Pháp Sư | Lửa | đơn | _lua.png |
| k41 | Lưu Tinh Hỏa Vũ | Pháp Sư | Lửa | diện rộng | _lua.png |
| k42 | Viêm Ấn | Pháp Sư | Lửa | đơn | _lua.png |
| k43 | Hỏa Long Quyển | Pháp Sư | Lửa | đơn | _lua.png |
| k44 | Phần Thiên Hỏa Hải | Pháp Sư | Lửa | diện rộng | _lua.png |
| k45 | Điện Hồ | Pháp Sư | Sét | đơn | _set.png |
| k46 | Lôi Châu | Pháp Sư | Sét | đơn | _set.png |
| k47 | Liên Hoàn Điện | Pháp Sư | Sét | diện rộng | _set.png |
| k48 | Tử Điện Thương | Pháp Sư | Sét | đơn | _set.png |
| k49 | Lôi Luân | Pháp Sư | Sét | đơn | _set.png |
| k50 | Lôi Vũ | Pháp Sư | Sét | diện rộng | _set.png |
| k51 | Lôi Đình Ấn | Pháp Sư | Sét | đơn | _set.png |
| k52 | Cuồng Lôi | Pháp Sư | Sét | đơn | _set.png |
| k53 | Thiên Kiếp | Pháp Sư | Sét | diện rộng | _set.png |
| k54 | Âm Binh | Tử Linh Sư | Độc | buff | _doc.png |
| k55 | Minh Khuyển | Tử Linh Sư | Độc | buff | _doc.png |
| k56 | Hắc Nha | Tử Linh Sư | Độc | buff | _doc.png |
| k57 | U Minh Kỵ Sĩ | Tử Linh Sư | Độc | buff | _doc.png |
| k58 | Cốt Đế | Tử Linh Sư | Độc | buff | _doc.png |
| k59 | Âm Xà | Tử Linh Sư | Độc | buff | _doc.png |
| k60 | Quỷ Chu | Tử Linh Sư | Độc | buff | _doc.png |
| k61 | Minh Long | Tử Linh Sư | Độc | buff | _doc.png |
| k62 | Vạn Linh Quân | Tử Linh Sư | Độc | buff | _doc.png |
| k63 | Suy Nhược Ấn | Tử Linh Sư | Độc | đơn | _doc.png |
| k64 | Tử Luân | Tử Linh Sư | Độc | đơn | _doc.png |
| k65 | Huyết Ngân | Tử Linh Sư | Độc | diện rộng | _doc.png |
| k66 | Quỷ Nhãn | Tử Linh Sư | Độc | đơn | _doc.png |
| k67 | Đoạt Phách Chú | Tử Linh Sư | Độc | đơn | _doc.png |
| k68 | Hắc Mạc | Tử Linh Sư | Độc | diện rộng | _doc.png |
| k69 | Độc Vụ | Tử Linh Sư | Độc | đơn | _doc.png |
| k70 | Tỏa Hồn | Tử Linh Sư | Độc | đơn | _doc.png |
| k71 | Tuyệt Mệnh Chú | Tử Linh Sư | Độc | diện rộng | _doc.png |
| k72 | Cốt Thích | Tử Linh Sư | Độc | đơn | _doc.png |
| k73 | Cốt Mâu | Tử Linh Sư | Độc | đơn | _doc.png |
| k74 | Cốt Cung | Tử Linh Sư | Độc | diện rộng | _doc.png |
| k75 | Cốt Bích | Tử Linh Sư | Độc | đơn | _doc.png |
| k76 | Bạch Cốt Trụ | Tử Linh Sư | Độc | đơn | _doc.png |
| k77 | Cốt Chùy | Tử Linh Sư | Độc | diện rộng | _doc.png |
| k78 | Cốt Vũ | Tử Linh Sư | Độc | đơn | _doc.png |
| k79 | Cốt Phong | Tử Linh Sư | Độc | đơn | _doc.png |
| k80 | Bạch Cốt Tháp | Tử Linh Sư | Độc | diện rộng | _doc.png |
| k81 | Thánh Quang Tiễn | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k82 | Thần Quang | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k83 | Thánh Thuẫn | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k84 | Quang Trụ | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k85 | Thánh Kiếm | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k86 | Liên Đài | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k87 | Quang Ba | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k88 | Thiên Khung | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k89 | Vô Lượng Quang | Hiệp Sĩ Thánh | Lửa | hồi | _hoi.png |
| k90 | Hộ Mệnh Quang | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k91 | Thánh Nguyện | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k92 | Thiên Dực | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k93 | Kim Quang Thuẫn | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k94 | Tịnh Hóa | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k95 | Nhật Luân | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k96 | Thánh Ấn | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k97 | Thiên Môn | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k98 | Hộ Pháp Đại Trận | Hiệp Sĩ Thánh | Sét | buff | _set.png |
| k99 | Thẩm Phán Chùy | Hiệp Sĩ Thánh | Sét | đơn | _set.png |
| k100 | Phán Quyết Kiếm | Hiệp Sĩ Thánh | Sét | đơn | _set.png |
| k101 | Trấn Ma Chùy | Hiệp Sĩ Thánh | Sét | diện rộng | _set.png |
| k102 | Thánh Lệnh | Hiệp Sĩ Thánh | Sét | đơn | _set.png |
| k103 | Thiên Kích | Hiệp Sĩ Thánh | Sét | đơn | _set.png |
| k104 | Thiểm Quang | Hiệp Sĩ Thánh | Sét | diện rộng | _set.png |
| k105 | Thánh Hỏa | Hiệp Sĩ Thánh | Sét | đơn | _set.png |
| k106 | Thần Lôi | Hiệp Sĩ Thánh | Sét | đơn | _set.png |
| k107 | Thiên Phạt | Hiệp Sĩ Thánh | Sét | diện rộng | _set.png |
| k108 | Truy Phong Tiễn | Xạ Thủ | Vật lý | đơn | _vatly.png |
| k109 | Quang Tiễn | Xạ Thủ | Vật lý | đơn | _vatly.png |
| k110 | Liên Xạ | Xạ Thủ | Vật lý | diện rộng | _vatly.png |
| k111 | Tán Xạ | Xạ Thủ | Vật lý | đơn | _vatly.png |
| k112 | Tiễn Vũ | Xạ Thủ | Vật lý | đơn | _vatly.png |
| k113 | Huyền Cung | Xạ Thủ | Vật lý | diện rộng | _vatly.png |
| k114 | Thiên Tiễn Trận | Xạ Thủ | Vật lý | đơn | _vatly.png |
| k115 | Bạo Phong Tiễn | Xạ Thủ | Vật lý | đơn | _vatly.png |
| k116 | Vạn Tiễn Xuyên Tâm | Xạ Thủ | Vật lý | diện rộng | _vatly.png |
| k117 | Đột Thứ | Xạ Thủ | Độc | đơn | _doc.png |
| k118 | Phi Mâu | Xạ Thủ | Độc | đơn | _doc.png |
| k119 | Xuyên Giáp | Xạ Thủ | Độc | diện rộng | _doc.png |
| k120 | Hoành Thương | Xạ Thủ | Độc | đơn | _doc.png |
| k121 | Độc Long Thương | Xạ Thủ | Độc | đơn | _doc.png |
| k122 | Hồi Mã Thương | Xạ Thủ | Độc | diện rộng | _doc.png |
| k123 | Toàn Phong | Xạ Thủ | Độc | đơn | _doc.png |
| k124 | Thương Vũ | Xạ Thủ | Độc | đơn | _doc.png |
| k125 | Vạn Độc Trận | Xạ Thủ | Độc | diện rộng | _doc.png |
| k126 | Thú Phục | Xạ Thủ | Vật lý | buff | _vatly.png |
| k127 | Thiên La | Xạ Thủ | Vật lý | buff | _vatly.png |
| k128 | Lang Nha | Xạ Thủ | Vật lý | buff | _vatly.png |
| k129 | Ưng Trảo | Xạ Thủ | Vật lý | buff | _vatly.png |
| k130 | Hổ Trảo | Xạ Thủ | Vật lý | buff | _vatly.png |
| k131 | Dẫn Thú | Xạ Thủ | Vật lý | buff | _vatly.png |
| k132 | Linh Thú Hô | Xạ Thủ | Vật lý | buff | _vatly.png |
| k133 | Mãnh Thú Kích | Xạ Thủ | Vật lý | buff | _vatly.png |
| k134 | Bách Thú Triều | Xạ Thủ | Vật lý | buff | _vatly.png |
| an_0_0 | (Đoạn Mạch • Đơn mục tiêu) | Đoạn Mạch | Vật lý | đơn | _vatly.png |
| an_0_1 | (Đoạn Mạch • Diện rộng) | Đoạn Mạch | Vật lý | diện rộng | _vatly.png |
| an_0_2 | (Đoạn Mạch • Sinh tồn) | Đoạn Mạch | Vật lý | buff | _vatly.png |
| an_0_3 | (Đoạn Mạch • Khống chế) | Đoạn Mạch | Vật lý | đơn | _vatly.png |
| an_0_5 | (Đoạn Mạch • Tuyệt kỹ) | Đoạn Mạch | Vật lý | diện rộng | _vatly.png |
| an_1_0 | (Huyết Giáp • Đơn mục tiêu) | Huyết Giáp | Vật lý | đơn | _vatly.png |
| an_1_1 | (Huyết Giáp • Diện rộng) | Huyết Giáp | Vật lý | diện rộng | _vatly.png |
| an_1_2 | (Huyết Giáp • Sinh tồn) | Huyết Giáp | Vật lý | buff | _vatly.png |
| an_1_3 | (Huyết Giáp • Khống chế) | Huyết Giáp | Vật lý | đơn | _vatly.png |
| an_1_5 | (Huyết Giáp • Tuyệt kỹ) | Huyết Giáp | Vật lý | buff | _vatly.png |
| an_2_0 | (Dẫn Linh • Đơn mục tiêu) | Dẫn Linh | Vật lý | buff | _vatly.png |
| an_2_1 | (Dẫn Linh • Diện rộng) | Dẫn Linh | Vật lý | diện rộng | _vatly.png |
| an_2_2 | (Dẫn Linh • Sinh tồn) | Dẫn Linh | Vật lý | hồi | _hoi.png |
| an_2_3 | (Dẫn Linh • Khống chế) | Dẫn Linh | Vật lý | đơn | _vatly.png |
| an_2_5 | (Dẫn Linh • Tuyệt kỹ) | Dẫn Linh | Vật lý | diện rộng | _vatly.png |
| an_3_0 | (Chiết Quang • Đơn mục tiêu) | Chiết Quang | Vật lý | đơn | _vatly.png |
| an_3_1 | (Chiết Quang • Diện rộng) | Chiết Quang | Vật lý | diện rộng | _vatly.png |
| an_3_2 | (Chiết Quang • Sinh tồn) | Chiết Quang | Vật lý | buff | _vatly.png |
| an_3_3 | (Chiết Quang • Khống chế) | Chiết Quang | Vật lý | đơn | _vatly.png |
| an_3_5 | (Chiết Quang • Tuyệt kỹ) | Chiết Quang | Vật lý | buff | _vatly.png |
| an_he_0 | Ấn Lửa | Mọi lớp | Lửa | đơn | _lua.png |
| an_he_1 | Ấn Băng | Mọi lớp | Băng | đơn | _bang.png |
| an_he_2 | Ấn Sét | Mọi lớp | Sét | đơn | _set.png |
| an_he_3 | Ấn Độc | Mọi lớp | Độc | đơn | _doc.png |

## Kỹ năng bị động (không cần ảnh)

an_0_4, an_1_4, an_2_4, an_3_4

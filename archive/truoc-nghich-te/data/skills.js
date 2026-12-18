const trees=split('Song Đao|Chiến Hống|Thiết Thể|Hàn Băng|Liệt Hỏa|Lôi Đình|Chiêu Hồn|Trớ Chú|Bạch Cốt|Thánh Quang|Hào Quang|Phán Quyết|Cung Thuật|Thương Thuật|Ngự Thú')
const skillNames=[
 'Khai Sơn|Đoạn Thủy|Liên Hoàn Trảm|Hồi Phong|Toái Giáp|Hoành Tảo|Song Đao Vũ|Bạo Vũ Đao|Loạn Nhận Trận',
 'Hổ Hống|Long Ngâm|Chấn Âm|Hồi Thanh|Phá Địch|Kinh Hồn Hống|Cuồng Khiếu|Thiên Lôi Hống|Vạn Quân Nộ',
 'Đồng Bì|Thiết Cân|Cương Cốt|Nhiệt Huyết|Định Tâm|Hộ Thân Giáp|Thiết Quyền|Bất Động Thân|Chiến Hồn',
 'Băng Châm|Hàn Châu|Sương Nhận|Băng Bích|Hàn Thương|Băng Vũ|Huyền Băng Ấn|Phong Tuyết|Cực Hàn Ngục',
 'Hỏa Tiễn|Hỏa Cầu|Viêm Nhận|Hỏa Trụ|Xích Diễm Luân|Lưu Tinh Hỏa Vũ|Viêm Ấn|Hỏa Long Quyển|Phần Thiên Hỏa Hải',
 'Điện Hồ|Lôi Châu|Liên Hoàn Điện|Tử Điện Thương|Lôi Luân|Lôi Vũ|Lôi Đình Ấn|Cuồng Lôi|Thiên Kiếp',
 'Âm Binh|Minh Khuyển|Hắc Nha|U Minh Kỵ Sĩ|Cốt Đế|Âm Xà|Quỷ Chu|Minh Long|Vạn Linh Quân',
 'Suy Nhược Ấn|Tử Luân|Huyết Ngân|Quỷ Nhãn|Đoạt Phách Chú|Hắc Mạc|Độc Vụ|Tỏa Hồn|Tuyệt Mệnh Chú',
 'Cốt Thích|Cốt Mâu|Cốt Cung|Cốt Bích|Bạch Cốt Trụ|Cốt Chùy|Cốt Vũ|Cốt Phong|Bạch Cốt Tháp',
 'Thánh Quang Tiễn|Thần Quang|Thánh Thuẫn|Quang Trụ|Thánh Kiếm|Liên Đài|Quang Ba|Thiên Khung|Vô Lượng Quang',
 'Hộ Mệnh Quang|Thánh Nguyện|Thiên Dực|Kim Quang Thuẫn|Tịnh Hóa|Nhật Luân|Thánh Ấn|Thiên Môn|Hộ Pháp Đại Trận',
 'Thẩm Phán Chùy|Phán Quyết Kiếm|Trấn Ma Chùy|Thánh Lệnh|Thiên Kích|Thiểm Quang|Thánh Hỏa|Thần Lôi|Thiên Phạt',
 'Truy Phong Tiễn|Quang Tiễn|Liên Xạ|Tán Xạ|Tiễn Vũ|Huyền Cung|Thiên Tiễn Trận|Bạo Phong Tiễn|Vạn Tiễn Xuyên Tâm',
 'Đột Thứ|Phi Mâu|Xuyên Giáp|Hoành Thương|Độc Long Thương|Hồi Mã Thương|Toàn Phong|Thương Vũ|Vạn Độc Trận',
 'Thú Phục|Thiên La|Lang Nha|Ưng Trảo|Hổ Trảo|Dẫn Thú|Linh Thú Hô|Mãnh Thú Kích|Bách Thú Triều'
]
const skills=trees.flatMap((tree,t)=>split(skillNames[t]).map((v,j)=>{
let i=t*9+j,mode=['choáng','nguyền','hộ thể','đóng băng','cháy','choáng','triệu hồi','nguyền','độc','hồi phục','hào quang','choáng','chảy máu','độc','triệu hồi'][t]
return {id:'k'+i,i,name:v,tree,mode,el:[-1,-1,-1,1,0,2,3,3,3,0,2,2,-1,3,-1][t],level:[1,2,4,6,9,12,16,21,27][j],pre:j?i-1:null,syn:j?i-1:i+1,cost:4+j*2,cd:1+j%3,all:j%3===2}
}))

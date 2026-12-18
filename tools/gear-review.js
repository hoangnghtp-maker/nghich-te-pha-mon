require('../tests/load')
const lines=['# Tên đồ mới • Mùa 1','','Tên giữ nguyên dấu. Bậc nền gồm Thường, Tinh và Thượng. Mỗi nhóm chứa bốn biến thể. Tên ghép dài hơn 30 ký tự dùng tên nền hoặc tên độc bản, các dòng riêng vẫn hiện ở phần thuộc tính.','','## Đai','','| ID | Tên | Bậc | Cấp |','|---|---|---|---:|']
for(const b of bases.slice(192))lines.push('| '+[b.id,b.name,grades[b.grade],b.lv].join(' | ')+' |')
lines.push('','## Tiền tố và hậu tố','','Mã dòng 0–7 của bản cũ giữ nguyên. Mỗi dòng sau xuất hiện trên đồ cùng bậc. Số cuối là khoảng chỉ số trước giới hạn cộng dồn.','','| Mã | Tên | Vị trí | Bậc | Thuộc tính | Khoảng |','|---|---|---|---|---|---|')
for(const a of affixes.slice(8))lines.push('| '+[a.i,a.name,a.side?'Hậu tố':'Tiền tố',grades[a.grade],modNames[a.stat],a.min+'–'+a.max].join(' | ')+' |')
lines.push('','## Dòng đặc biệt của độc bản','','Giữ tên và ID cũ. Tác dụng tính trên đòn trực tiếp trúng đích. Cùng kết quả chỉ kích hoạt một lần trong lượt, kể cả đánh nhóm. Một ấn chủ động luôn giữ hệ đã chọn. Tên bộ và kết ngữ cũ giữ nguyên.','','| ID | Tên cũ | Tác dụng | Lời mô tả |','|---|---|---|---|')
for(const u of uniques)lines.push('| '+[u.id,u.name,u.rule,u.flavor].join(' | ')+' |')
lines.push('','## Nhãn liên quan','','Ấn Lửa, Ấn Băng, Ấn Sét, Ấn Độc. Ô thuốc 4 dùng nhãn “Giải độc, hồi sức và kháng hệ”.','')
fs.writeFileSync('design/TEN_DO_MOI.md',lines.join('\n'))

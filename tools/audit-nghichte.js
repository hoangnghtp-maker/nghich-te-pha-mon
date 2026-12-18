require('../tests/load')
const lines=['# Nghịch Tế Phá Môn • Tên còn sót','','Quét mã đang dùng, công cụ và kiểm thử. Loại trừ data/dialogue.js, data/quests.js, bản sao archive, thử nghiệm pixel độc lập và tài liệu sinh ra. Mỗi dòng dưới đây giữ nguyên cả chuỗi nguồn để kiểm tra ngữ cảnh. Giữ âm thanh chuông trong ui/reader.js.','','~~~']
const files=['index.html',...['data','engine','ui','art','tools','tests'].flatMap(d=>fs.readdirSync(d).filter(f=>/\.(js|css|html)$/.test(f)).map(f=>d+'/'+f))]
for(const f of files.sort()){
 if(['data/dialogue.js','data/quests.js'].includes(f))continue
 fs.readFileSync(f,'utf8').split('\n').forEach((line,i)=>{
  if(/chuông|Chung|Vọng Âm|Vọng Triều|Thủ Chung|hồi chuông/iu.test(line))lines.push(f+':'+(i+1)+' '+line)
 })
}
console.log(lines.length-5,'dòng khớp')
fs.writeFileSync('design/CON_SOT_TEN.md',[...lines,'~~~',''].join('\n'))
const pending=['# Hàng chờ biên tập','','Nguồn trong data/balance-nghichte.js. Các ID móc sự kiện dùng nhật ký, chưa phải trang thoại. Các lần thử q52 trở đi dùng mẫu q46–q49 cùng nhánh.','','| ID | Chữ cần điền |','|---|---|']
for(const q of ntTasks)if(q.name===pendingText||q.text===pendingText)pending.push('| '+q.id+' | Tên và mô tả nhiệm vụ |')
const editorial={
 "cut": "Chém một địch. Nếu địch đang báo đòn, hủy chiêu và làm choáng 1 lượt khi khóa thành công.",
 "burn": "Đánh cả nhóm, đốt 60–100 năng lượng mỗi địch. Cạn năng lượng gây khóa 1 lượt nếu không kháng.",
 "siphon": "Rút tối đa 60 năng lượng từ mục tiêu làm lá chắn 2 lượt. Đủ 60 thì chắn 8–18% máu tối đa, thiếu thì giảm theo tỷ lệ.",
 "seal": "Đánh một địch và khóa kỹ năng 2 lượt, từ cấp 12 khóa 3 lượt. Địch vẫn có thể đánh thường.",
 "fracture": "Tăng 20–50% sát thương trực tiếp lên địch đang bị khóa, kể cả đòn vừa khóa thành công.",
 "silence": "Đánh và cắt mạch toàn bộ địch đang hiện diện trong 2 lượt, từ cấp 12 là 3. Tôn trọng kháng khóa.",
 "leech": "Đánh một địch và hút 4–10% sát thương gây ra để hồi máu.",
 "nova": "Đánh cả nhóm. Sát thương tăng theo tỷ lệ máu đã mất, tối đa thêm 45%.",
 "shell": "Trả 10% máu tối đa, phải còn sống sau khi trả. Trong 3 lượt, giảm 40–60% sát thương đòn tới và phản 50% lượng trước giảm.",
 "bleed": "Đánh một địch, gây chảy máu trong 3 lượt và giảm 30% sát thương đòn của nó trong 2 lượt.",
 "rage": "Máu càng thấp càng tăng công trực tiếp, tối đa thêm 25–65% theo cấp nội tại.",
 "debt": "Trong 2 lượt, từ cấp 15 là 3, không mất máu vì sát thương. Hết hạn trả 100% số đã chặn cho địch còn sống đầu tiên.",
 "raise": "Đánh một địch và gọi thêm 1 linh thể nhỏ, tối đa 3. Làm mới thời gian tồn tại 4 lượt. Mỗi linh thể đánh 22% công mỗi lượt.",
 "burst": "Đánh cả nhóm và tiêu hết linh thể nhỏ. Mỗi linh thể cộng 35–65% công vào đòn đánh trên từng mục tiêu.",
 "offering": "Hiến toàn bộ linh thể nhỏ, mỗi con hồi 8–14% máu tối đa. Cần ít nhất một con, không tiêu linh thể lớn.",
 "bind": "Nguyền một địch 3 lượt theo luật nguyền hiện có. Tăng 50% sát thương của cả linh thể nhỏ và lớn trong 3 lượt.",
 "ward": "Mỗi khi trúng đòn, tiêu 1 linh thể nhỏ để chặn 35–65% sát thương. Hết linh thể thì hết chắn.",
 "giant": "Đánh cả nhóm, gọi một linh thể lớn tồn tại 4 lượt, mỗi lượt đánh một địch với 70–125% công. Không bị hiến tế.",
 "ray": "Đánh một địch, thêm một lần xét né 15% trên từng đòn nhằm vào mình trong lượt đó.",
 "split": "Đánh cả nhóm. Trong lượt đó phản 20–50% sát thương mỗi đòn trúng, bản thân vẫn chịu đòn.",
 "step": "Trong 2 lượt, thêm một lần xét né 50–80% trên từng đòn. Không cộng dồn với né từ đòn chính.",
 "decoy": "Đánh lạc hướng 2 lượt, với trùm là 1. Địch đánh nhầm đồng đội, nếu đứng một mình thì tự nhận 50% sát thương đòn đó.",
 "focus": "Sau khi né thành công, lần đánh trúng kế tiếp chắc chắn chí mạng theo hệ số 1,65. Không tích trữ nhiều lần, chặn bằng khiên không tính.",
 "mirror": "Trong 1 lượt, trả 100% mọi đòn trực tiếp nhắm vào mình cho kẻ đánh và không mất máu từ những đòn đó. Không phản độc hoặc cháy đã có."
}
const skillRows=['','## 24 kỹ năng ẩn','','Chỉ dùng để đặt tên và viết mô tả. Trong game hai trường vẫn để [CHỜ CHATGPT]. Sát thương là phần trăm công gốc ở cấp 1 và 20, trước chí mạng và các hiệu ứng khác. Hồi chiêu tính số lượt phải đợi sau khi thi triển. Thời hạn hiệu ứng tính cả lượt dùng. Nội tại tự kích hoạt.','','| ID | Nhánh | Vai trò | Công | Năng lượng | Hồi | Tác dụng thực tế |','|---|---|---|---|---:|---:|---|']
for(const k of skills.filter(k=>k.secret!=null)){
 assert(editorial[k.effect],k.id)
 const power=k.max?Math.round(k.min*100)+'–'+Math.round(k.max*100)+'%':'—'
 skillRows.push('| '+[k.id,k.tree,k.role,power,k.cost,k.cd,editorial[k.effect]].join(' | ')+' |')
}
skillRows.push('','Địch có 100 năng lượng, hồi 20 mỗi lượt. Dưới 40 thì chỉ đánh thường khi không kháng khóa. Sau khóa có 3 lượt kháng khóa. Trùm vừa bị ngắt có quyền tung chiêu báo tiếp theo mà không bị cắt mạch lần nữa. Hiệu ứng thi triển như khóa hay triệu hồi không phụ thuộc vào việc phần sát thương có đánh trúng hay không. Đồng hành dùng chung cơ chế với hệ số đòn trực tiếp riêng bằng 45% hệ số trong bảng.')
for(const id of Object.keys(ntHooks))if(ntHooks[id]===pendingText)pending.push('| '+id+' | Lời dẫn hoặc thoại sự kiện |')
fs.writeFileSync('design/CHO_CHATGPT.md',[...pending,...skillRows].join('\n')+'\n')

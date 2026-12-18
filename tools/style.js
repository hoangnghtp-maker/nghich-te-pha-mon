const heroLooks=split('Tóc đen buộc thấp bằng dây đỏ, hàm vuông có sẹo trái, vai rộng, áo da đỏ son viền đồng, song phủ chéo lưng|Tóc bạc dài búi cao, mặt trái xoan mắt ngọc, áo lam đậm tay rộng thêu tia sét trắng, trượng đầu pha lê|Tóc tro tết sát gáy, gò má cao hốc mắt sâu, áo choàng tím mận với cổ xương trắng, trượng cong|Tóc nâu cắt ngắn, gương mặt góc cạnh mắt hổ phách, giáp vàng sẫm, áo choàng trắng có huy hiệu chuông, khiên bầu dục|Tóc đen đuôi ngựa quấn chỉ xanh, cằm nhọn mắt nâu, giáp da lục bảo, bao tên bên phải, trường cung bên trái')
const hair=split('tóc đen tết một bím|tóc nâu búi thấp|tóc muối tiêu ngắn|tóc đen thẳng ngang vai|tóc đỏ buộc cao|tóc bạc vấn sau gáy|tóc đen húi sát|tóc nâu xoăn')
const faces=split('mặt trái xoan, mày dài|mặt tròn, mắt vàng|hàm vuông, sẹo má trái|mặt thanh, xăm trăng ở thái dương|má hóp, môi mỏng|gò má cao, mắt xám|tai phải khuyết, mày rậm|da đồng, mũi thẳng')
const gear=split('ấn đồng đeo ngang ngực|đai da có bàn tính|tạp dề da cháy cạnh|túi thuốc vải trắng|khăn che nửa mặt dưới|chùm chìa khóa bạc|giáp vai hình sóng|ống thẻ tre bên hông')
const looks={
 ngu_thuong:'Tóc bạc búi thấp, má rám nắng, áo chàm, tạp dề xanh rêu, giỏ cá tre.',
 do_phu:'Tóc bạc thưa, trán cao, áo nâu đất ướt, đai thừng gai, mái chèo gãy.',
 tin_su:'Tóc đen buộc gọn, mặt dài, áo xám tím, túi thư đỏ sẫm đeo chéo.',
 nan_dan:'Đoàn dân sơ tán, tóc sẫm, má hốc hác, áo nâu chàm, mang tay nải vải thô.',
 mien:'Tóc đen dài thả tự do, mặt trái xoan giống Ôn Lam, hai mắt khép, áo lụa xanh ngọc nhạt viền bạc, trâm hoa lau. Chỉ xuất hiện trong hồi ức hoặc dưới dạng linh ảnh.',
 ...Object.fromEntries(classes.map((x,i)=>[x.id,heroLooks[i]])),
 ...Object.fromEntries(npcs.map((x,i)=>[x.id,[hair[i%8],faces[i%8],split('áo xanh biển với khăn chàm|áo vàng nghệ thắt đai lam|giáp son lót đen|áo tím thẫm viền bạc')[x.act],gear[i%8],split('cài ngọc|cài đồng|cài sắt|cài bạc')[x.act]].join(', ')]))
}
const masks=split('Mặt trâu, sừng đồng lệch, bờm đen, thân đồng xanh|Không đầu, không tóc, nón lá rách, áo lưới chàm|Da lam thẫm, mắt vàng, hàm khâu kín, yên đồng|Mặt tam giác, hai râu dài, giáp hổ phách|Tóc trắng, băng đen che mắt, giáp lam|Tóc đen búi cao, mặt góc cạnh, áo vàng cát|Đầu trọc, sẹo bỏng nửa mặt, tạp dề đỏ|Lông xám than, ba hàm đỏ nung, vòng cổ sắt|Tóc ngắn đỏ sẫm, mặt nạ đồng, giáp da đen|Râu bạc, sừng lục, vảy tím|Tóc rụng từng mảng, mắt sâu, áo quan tím|Tóc bạc búi cao, râu chẻ đôi, gò má cao, quan bào tím có viền đồng đỏ|Tóc rong dài, da nhăn, áo tảo lục|Bờm ngọc bích, mắt đá trắng, nanh dài|Mắt kép, cánh vàng trong, bụng đen|Mặt đá nứt, sọ nhẵn, thân đỏ xỉ|Tai dài, màng cánh màu hỏa hoàng, nanh bạc|Dáng Ôn Miên, tóc xõa, mặt mờ, áo lụa xanh ngọc|Đĩa mặt trắng, lông cổ xanh, mắt cam|Tám mắt hồng, chân kim bạc, giáp đen|Sọ rỗng, miện ngà, áo tím rách|Tóc và mặt giấu dưới mũ trùm đỏ, giáp da đen|Sừng tím, đầu trọc, môi xanh, giáp thạch anh|Bờm dựng lam, mắt trắng, vuốt bạc|Đầu rồng, sừng lửa, vảy đỏ đồng|Đồng tử vàng khổng lồ, vành mây tím|Tóc rêu, mặt nứt như đá, giáp thành lũy|Không tóc, mặt nạ chuông vàng, thân là các vòng sáng chàm')
function styleBible(bossLooks,palette){
 bosses.forEach((b,i)=>looks[b.id]=masks[i]+', '+bossLooks[i])
 let out='# Nghịch Tế Phá Môn • Quy chuẩn mỹ thuật\n\nSơn dầu kỳ ảo u tối, nét cọ có thớ, tương phản sáng tối mạnh. Giữ đúng tỷ lệ cơ thể, chất liệu, tóc, khuôn mặt, phục trang và dấu hiệu nhận diện theo ID ở mọi lần xuất hiện. Không lật trái phải các đặc điểm bất đối xứng. Sinh vật không mặc phục trang hoặc không có tóc nếu mô tả chỉ nêu lớp vỏ, lông vũ hay vảy.\n\nTrong hội thoại, Thức tỉnh giả dùng bóng lưng theo lớp, tuyệt đối không lộ mặt, kể cả bóng phản chiếu. Đặt chủ thể trong 70% trung tâm, chừa khoảng cho lời dẫn phía dưới. KHÔNG có chữ, KHÔNG có bóng thoại, KHÔNG có logo trong ảnh.\n\n## Bảng màu\n\n'
 palette.forEach((v,i)=>out+='- Vùng '+region(i)+' • '+maps[i*5].name+' • '+v+' • '+['#007C79 / #ECAC43 / #132440','#FF9518 / #252277 / #CD5922','#F03817 / #451338 / #FFB628','#842DF6 / #162277 / #30CDEC'][i]+'\n')
 out+='\nTháp thử luyện luân chuyển bảng màu theo từng chặng mười tầng. Bí cảnh theo hồi chứa cửa vào.\n'
 for(const [title,group] of [['Thức tỉnh giả',classes],['Linh ảnh',[{id:'mien',name:'Ôn Miên'}]],['Nhân vật phụ',supportingCast],['Nhân vật',npcs],['Thủ lĩnh',bosses]]){
  out+='\n## '+title+'\n'
  for(const a of group)out+='\n- **'+a.id+' • '+a.name+'** '+(a.job?a.job+' tại '+maps[a.act*5].name+'. ':'')+looks[a.id]+'.\n'
 }
 return out
}
module.exports={styleBible,looks}

const comics=[],comicImages=[]
const narr='nguoi_ke',heroId='nguoi_choi'
const supportingCast=[{id:'ngu_thuong',name:'Ngư Thương'},{id:'do_phu',name:'Độ Phu'},{id:'tin_su',name:'Tín Sứ'},{id:'nan_dan',name:'Nạn dân'}]
const actorNames=Object.fromEntries([...classes,...npcs,...bosses,...supportingCast,{id:'mien',name:'Ôn Miên'}].map(x=>[x.id,x.name]))
const compositions=[
 [[0,0,100,45,-.3],[0,45,59,55,.3],[57,45,43,55,-.4]],
 [[0,0,56,100,-.4],[54,0,46,43,.5],[54,43,46,57,-.3]],
 [[0,0,39,49,.4],[37,0,63,49,-.4],[0,49,100,51,.2]]
]
function castFor(type,key,i,speakerId){
 const q=quests.find(q=>q.id===key)
 const ids=speakerId===narr?[]:[speakerId]
 if(type==='hoi'&&key==='a0'&&!i)ids.push('ngu_thuong')
 if(type==='gap'&&key==='b2'&&i===1)ids.push(key)
 if(type==='ha'&&i===1&&['b0','b1','b3','b4','b6','b7','b17'].includes(key))ids.push(key)
 if(type==='chon'&&i===0){
  const guest={q24:'do_phu',q32:'tin_su',q36:'nan_dan'}[key.split('_')[0]]
  if(guest)ids.push(guest)
 }
 if(type==='nhan'&&i===0)ids.push(q.npc)
 if(type==='tra'&&i===0)ids.push(q.npc,heroId)
 if(type==='gap'&&!i)ids.push(key)
 if(type==='ha'&&!i)ids.push(key,heroId)
 if(type==='ha'&&i===1&&key==='b11')ids.push('b11')
 if(type==='ham'&&i===2)ids.push(dungeons.find(d=>d.id===key).boss)
 if(type==='lat'&&i===2)ids.push(heroId)
 if(type==='ket'&&key==='q23_2'&&i===2)ids.push('n0')
 return ids
}
function panelImage(o,c){return o.variants?.[c]||o.imageId}
function page(type,key,title,act,place,lines,conditions={}){
 const id=type+'_'+key
 const pattern=comics.length%3
 const panels=lines.map(([speakerId,text,bubble,shot],i)=>{
  const [x,y,w,h,tilt]=compositions[pattern][i]
  const layout={x,y,w,h,tilt,pattern}
  if(speakerId.startsWith('n')&&speakerId!==narr)text=text.replace(/\bbạn\b/g,'các hạ').replace(/Bạn/g,'Các hạ')
  const voice=speakerId===narr?'lời dẫn':bubble||'nói'
  const cast=castFor(type,key,i,speakerId),player=cast.includes(heroId)
  const variants={},stem=id+'_'+(i+1)
  const sizes=w/h>1.65?[1600,800]:w/h<.7?[800,1100]:w/h>1.1?[1200,800]:[960,960]
  const cameraAngle=['Toàn cảnh từ trên cao','Trung cảnh ngang tầm mắt','Góc thấp nhìn lên'][i]
  const indexes=player?(conditions.class==null?classes.map((_,j)=>j):[conditions.class]):[null]
  for(const c of indexes){
   const imageId=stem+(player?'_'+classes[c].id:'')
   if(player)variants[c]=imageId
   const characters=cast.map(a=>a===heroId?classes[c].id:a)
   const focus=player?'Thủ Chung Nhân • '+classes[c].name+' nhìn từ sau lưng. ':''
   comicImages.push({id:imageId,name:title+' • Ô '+(i+1)+(player?' • '+classes[c].name:''),act,place,shot:focus+shot,speakerId,characters,player,width:sizes[0],height:sizes[1],cameraAngle,pageId:id,panel:i+1})
  }
  const sfx=voice==='hét'?'sấm':i?'nhịp':'chuông'
  return {id:id+'_o'+(i+1),imageId:player?variants[indexes[0]]:stem,variants,player,layout,camera:voice==='hét'?'rung':i?'zoom':'lia',sfx,
   lettering:voice==='hét'?'ẦM!':!i?'BOONG…':type==='ha'?'RẮC!':type==='ham'?'KÉT…':i===1?'THỊCH…':'VÙ…',
   dialogue:[{speakerId,type:voice,text,position:{x:i===2?8:5,y:i===1?6:64}}]}
 })
 comics.push({id,trigger:{type,id:key},title,act,place,conditions,panels})
}
page("nghe","c0","Cuồng Chiến • Khi bóng biến mất",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Thuở biển còn ở trên trời, bốn làng đúc bốn chuông gọi đất lên. Một tên khắc vào đồng giữ nổi một tấc đất.",null,"Bốn quả chuông đồng nâng đất khỏi biển trời"],
 ["nguoi_choi","Một nhát bổ đôi cây sồi… sao dưới nước mất lưỡi rìu rồi?","nghĩ","Cuồng Chiến với Rìu soi xuống nước"],
 ["n0","Còn nghe ta không? Ôn Lam đây, cứ theo tiếng chèo.","thì thầm","Ôn Lam vẫy tay từ thuyền qua màn sương"],
],{"class":0})
page("nghe","c1","Pháp Sư • Khi bóng biến mất",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Ngày xưa, bốn làng gióng bốn chuông, đất mới nhô khỏi biển trời. Thêm một tên vào đồng là giữ được một tấc.",null,"Bốn quả chuông đồng nâng đất khỏi biển trời"],
 ["nguoi_choi","Lửa xanh cháy trên băng mà băng chẳng tan… Bóng cả hai đâu rồi?","nghĩ","Pháp Sư với Trượng soi xuống nước"],
 ["n0","Nhìn sang đây. Ta là Ôn Lam, nghe chèo khua thì bước tới.","thì thầm","Ôn Lam vẫy tay từ thuyền qua màn sương"],
],{"class":1})
page("nghe","c2","Tử Linh Sư • Khi bóng biến mất",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Biển thuở ấy treo trên cao, bốn chuông của bốn làng gọi đất từ sâu thẳm. Trong chuông, mỗi tên người níu một tấc đất.",null,"Bốn quả chuông đồng nâng đất khỏi biển trời"],
 ["nguoi_choi","Nước lên, người chết lại gọi… Đêm nay toàn tên người sống!","nghĩ","Tử Linh Sư với Đũa soi xuống nước"],
 ["n0","Đừng nghe họ. Theo mái chèo của ta, ta là Ôn Lam.","thì thầm","Ôn Lam vẫy tay từ thuyền qua màn sương"],
],{"class":2})
page("nghe","c3","Hiệp Sĩ Thánh • Khi bóng biến mất",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Bốn làng từng đúc chuông dưới biển trời, mỗi làng một quả. Đất theo tiếng đồng nổi lên, một tấc nhờ một tên người.",null,"Bốn quả chuông đồng nâng đất khỏi biển trời"],
 ["nguoi_choi","Ta vừa thề giữ bến… tên sư phụ trên khiên đã nhạt mất rồi.","nghĩ","Hiệp Sĩ Thánh với Kiếm soi xuống nước"],
 ["n0","Ôn Lam ở bên thuyền này. Các hạ nghe tiếng chèo chứ?","thì thầm","Ôn Lam vẫy tay từ thuyền qua màn sương"],
],{"class":3})
page("nghe","c4","Xạ Thủ • Khi bóng biến mất",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Đất nổi từ thuở bốn làng đánh bốn quả chuông dưới vòm biển. Một tấc đất buộc vào một tên người khắc trong đồng.",null,"Bốn quả chuông đồng nâng đất khỏi biển trời"],
 ["nguoi_choi","Tên ghim trúng cọc. Sao nước chỉ in mỗi bóng cọc thôi?","nghĩ","Xạ Thủ với Cung soi xuống nước"],
 ["n0","Ta là Ôn Lam. Sương dày, cứ men theo tiếng mái chèo của ta.","thì thầm","Ôn Lam vẫy tay từ thuyền qua màn sương"],
],{"class":4})
page("hoi","a0","Hồi 1 • Vô Ảnh Tân",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Sương tan đến đâu, ván bến hiện ra đến đấy. Riêng bóng Ngư Thương thì mất.",null,"Sương rút khỏi bến. Dưới chân Ngư Thương chỉ còn ván trống."],
 ["n0","Hôm qua một người, nay mất cả dãy chợ. Muối kéo vệt vào rừng kìa.","nói","Người dẫn đường chỉ vào dấu tích trên đất"],
 ["nguoi_choi","Ôn Lam, ghé thuyền sát bờ. Ta theo dấu muối.","nói","Thủ Chung Nhân nhìn về Lô Hoa Lâm"],
],{})
page("hoi","a1","Hồi 2 • Thái Dương Thị",1,"Thái Dương Thị",[
 ["nguoi_ke","Cát vùi nửa bánh xe, trên trục vẫn rõ dấu triện lấy từ bụng Á Kình.",null,"Cát lấp chân đoàn xe. Trên mỗi trục bánh là dấu triện vừa thấy trong bụng Á Kình."],
 ["n8","Tần Sa này từng gặp giấy giả. Vết xe sâu thế, ai làm giả nổi?","nói","Người dẫn đường chỉ vào dấu tích trên đất"],
 ["nguoi_choi","Cho ta xem chỗ xe ngoặt.","nói","Thủ Chung Nhân nhìn về Hổ Phách Khâu"],
],{})
page("hoi","a2","Hồi 3 • Vân Lô",2,"Vân Lô",[
 ["nguoi_ke","Rời Thái Dương Thị, tiếng người cứ rung trong ống suốt con đường lên núi.",null,"Từ Thái Dương Thị, đường ống rung tiếng người chạy suốt lên núi."],
 ["n16","Ta là Lục Dung. Nhìn tro dưới chân đi, họ đốt giấy trong lò đồng.","nói","Người dẫn đường chỉ vào dấu tích trên đất"],
 ["nguoi_choi","Còn sót nửa nét chữ cũng được. Ta lên núi.","nói","Thủ Chung Nhân nhìn về Hôi Khâu"],
],{})
page("hoi","a3","Hồi 4 • Mạt Thế Đê",3,"Mạt Thế Đê",[
 ["nguoi_ke","Nước đã ngang trời sao. Trên cổ tay người đến đê, nhịp gõ Ôn Lam truyền vẫn còn ấm.",null,"Nước lũ tràn sát đỉnh Mạt Thế Đê, phản chiếu các vì sao."],
 ["n24","Tạ Hải giữ đê bao năm… Chuông cứ đánh ngược thế, đất đâu mà giữ?","nói","Người dẫn đường chỉ vào dấu tích trên đất"],
 ["nguoi_choi","Còn kịp. Chỉ cần ta với tới dùi chuông…","nói","Thủ Chung Nhân nhìn về Tinh Sa Than"],
],{})
page("nhan","q0","Nhận việc • Khảo sát Liễu Bi • Lô Hoa Lâm",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Muối đọng bên chân Ôn Lam.",null,"Góc phố ở Vô Ảnh Tân, tóc tết, khăn chàm"],
 ["n0","Liễu Bi ghi tên người giữ bến. Ai vừa chùi đi mất?","thì thầm","Ôn Lam chỉ lối đi Lô Hoa Lâm"],
 ["nguoi_choi","Để ta sờ thử những chỗ lõm.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q0","Trở về • Khảo sát Liễu Bi • Lô Hoa Lâm",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Bùn còn nhỏ từ gấu áo xuống ván cầu.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Mé bia ướt cả tay ta. Nếm thử, mặn lắm.","nói","Giơ chứng vật từ Lô Hoa Lâm cho người đối diện ngoài khung hình. Mép bia còn ướt muối."],
 ["n0","Muối chưa khô… kẻ ấy còn quanh quẩn đâu đây.","nói","Ôn Lam lắng nghe và trao phần thưởng"],
],{})
page("nhan","q1","Nhận việc • Dẹp lính tại Lô Hoa Lâm",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Ôn Lam nép sau tấm phên chợ.",null,"Góc phố ở Vô Ảnh Tân, tóc tết, khăn chàm"],
 ["n0","Bọn lính án lối ra bãi cứ giấu tay vào ngực áo.","thì thầm","Ôn Lam chỉ lối đi Lô Hoa Lâm"],
 ["nguoi_choi","Ta dẹp chúng rồi xem bên trong giấu gì.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q1","Trở về • Dẹp lính tại Lô Hoa Lâm",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Vạt áo lấm bùn quệt ngang phên trúc.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Lính gác bến mang triện Ôn Miên. Cô biết người này chứ?","nói","Giơ chứng vật từ Lô Hoa Lâm cho người đối diện ngoài khung hình. Đám canh bến mang triện Ôn Miên."],
 ["n0","Chị ta… mất từ bận vỡ đê kia mà.","nói","Ôn Lam lắng nghe và trao phần thưởng"],
],{})
page("nhan","q2","Nhận việc • Hạ Đồng Ngưu • Thiết Miêu Than",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Một góc khăn chàm lay bên cọc bến.",null,"Góc phố ở Vô Ảnh Tân, tóc tết, khăn chàm"],
 ["n0","Đồng Ngưu cứ giẫm theo chân người. Xem kỹ móng nó giùm ta.","thì thầm","Ôn Lam chỉ lối đi Thiết Miêu Than"],
 ["nguoi_choi","Ta tới Thiết Miêu Than. Cô chớ theo.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q2","Trở về • Hạ Đồng Ngưu • Thiết Miêu Than",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Ôn Lam cúi nhìn đôi hài bê bết bùn.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Móng trâu đúc bằng đồng. Dấu triện in ở mặt dưới.","nói","Giơ chứng vật từ Thiết Miêu Than cho người đối diện ngoài khung hình. Dưới móng đồng là một dấu triện."],
 ["n0","Khắc sâu ngần ấy… định đóng triện cả bến hay sao?","nói","Ôn Lam lắng nghe và trao phần thưởng"],
],{})
page("nhan","q3","Nhận việc • Khảo sát Phúc Chu • Tang Trạch",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Sương lùa qua chỗ Ôn Lam đứng đợi.",null,"Góc phố ở Vô Ảnh Tân, tóc tết, khăn chàm"],
 ["n0","Có chuyến đò trôi vào đầm, chẳng thấy ai chèo.","thì thầm","Ôn Lam chỉ lối đi Tang Trạch"],
 ["nguoi_choi","Phúc Chu còn nổi, ta lên xem đò chở gì.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q3","Trở về • Khảo sát Phúc Chu • Tang Trạch",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Bùn đầm vấy đen một bên tay áo.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Chỉ có một quả chuông trên đò. Ruột rỗng.","nói","Giơ chứng vật từ Tang Trạch cho người đối diện ngoài khung hình. Chiếc thuyền chở một quả chuông rỗng."],
 ["n0","Thì ra họ chở nó đi đường thủy.","nói","Ôn Lam lắng nghe và trao phần thưởng"],
],{})
page("nhan","q4","Nhận việc • Hạ Hư Linh Ngư Lão • Tang Trạch",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Gió đã lặng, tua khăn Ôn Lam rủ xuống.",null,"Góc phố ở Vô Ảnh Tân, tóc tết, khăn chàm"],
 ["n0","Không gió mà áo Hư Linh Ngư Lão vẫn phồng. Có đường khâu lạ.","thì thầm","Ôn Lam chỉ lối đi Tang Trạch"],
 ["nguoi_choi","Vậy ta đến Tang Trạch mượn lão chiếc áo.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q4","Trở về • Hạ Hư Linh Ngư Lão • Tang Trạch",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Hai hàng dấu bùn dừng nơi đầu ngõ.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Cô nhìn xem, triện trên áo lão giống hệt dấu dưới móng trâu.","nói","Giơ chứng vật từ Tang Trạch cho người đối diện ngoài khung hình. Áo Hư Linh Ngư Lão có cùng dấu triện."],
 ["n0","Lão cũng ăn cơm nhà ấy… Ta biết rồi.","nói","Ôn Lam lắng nghe và trao phần thưởng"],
],{})
page("nhan","q5","Nhận việc • Hạ Á Kình • Triều Khẩu",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Nơi cuối chợ, Ôn Lam nghiêng tai về phía biển.",null,"Góc phố ở Vô Ảnh Tân, tóc tết, khăn chàm"],
 ["n0","Chuông tắt ngay họng Á Kình. Vật nó nuốt… còn lấy lại được chứ?","thì thầm","Ôn Lam chỉ lối đi Triều Khẩu"],
 ["nguoi_choi","Đợi ta ở bến. Triều Khẩu sắp rút nước rồi.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q5","Trở về • Hạ Á Kình • Triều Khẩu",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Ôn Lam đón người về ở chỗ bùn ngập mắt cá.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Mực trên phiếu chở chuông còn rõ… Ôn Lam, lối này ra chợ ư?","nói","Giơ chứng vật từ Triều Khẩu cho người đối diện ngoài khung hình. Phiếu vận chuyển chỉ về chợ."],
 ["n0","Triện của chị Miên… Cả nét hất đuôi cũng là chữ chị.","nói","Ôn Lam lắng nghe và trao phần thưởng"],
],{})
page("nhan","q6","Nhận việc • Khảo sát Hoang Doanh • Hổ Phách Khâu",1,"Thái Dương Thị",[
 ["nguoi_ke","Tần Sa đưa mu bàn tay che cát.",null,"Góc phố ở Thái Dương Thị, tóc tết, áo vàng"],
 ["n8","Xe qua cồn chưa lâu. Gió sắp lấp vết rồi.","thì thầm","Tần Sa chỉ lối đi Hổ Phách Khâu"],
 ["nguoi_choi","Ta sẽ lần từ mép Hoang Doanh.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q6","Trở về • Khảo sát Hoang Doanh • Hổ Phách Khâu",1,"Thái Dương Thị",[
 ["nguoi_ke","Cát bám thành vảy trên vết bùn khô.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Hai rãnh bánh xe cứ ngược gió mà lên.","nói","Giơ chứng vật từ Hổ Phách Khâu cho người đối diện ngoài khung hình. Vết bánh xe đi ngược gió."],
 ["n8","Khôn đấy. Cát đuổi sau lưng, xóa sạch đường về.","nói","Tần Sa lắng nghe và trao phần thưởng"],
],{})
page("nhan","q7","Nhận việc • Dẹp lính tại Hổ Phách Khâu",1,"Thái Dương Thị",[
 ["nguoi_ke","Trong bóng hiên, Tần Sa phủi bụi ở vai.",null,"Góc phố ở Thái Dương Thị, tóc tết, áo vàng"],
 ["n8","Người áp tải về tay không. Khách thử bám theo một đoạn.","thì thầm","Tần Sa chỉ lối đi Hổ Phách Khâu"],
 ["nguoi_choi","Nếu họ quay lại lấy hàng, ta chặn ngay trên khâu.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q7","Trở về • Dẹp lính tại Hổ Phách Khâu",1,"Thái Dương Thị",[
 ["nguoi_ke","Gót giày khô, riêng gấu áo còn một vệt lầy.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Họ thả giấy xuống giếng. Ta đã lấy được.","nói","Giơ chứng vật từ Hổ Phách Khâu cho người đối diện ngoài khung hình. Người áp tải giấu giấy dưới giếng."],
 ["n8","Giếng cạn bỏ từ thuở nào, nay lại thành kho.","nói","Tần Sa lắng nghe và trao phần thưởng"],
],{})
page("nhan","q8","Nhận việc • Hạ Trùng Hậu • Khô Tỉnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Tần Sa vén tấm rèm thô lên một tấc.",null,"Góc phố ở Thái Dương Thị, tóc tết, áo vàng"],
 ["n8","Dưới giáp Trùng Hậu có ép giấy. Đừng để rách.","thì thầm","Tần Sa chỉ lối đi Khô Tỉnh"],
 ["nguoi_choi","Ta lách mũi binh khí theo mép giáp vậy.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q8","Trở về • Hạ Trùng Hậu • Khô Tỉnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Bùn giếng kéo một vệt dài vào chợ.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Mới được nửa bản dập. Góc này trông như núi.","nói","Giơ chứng vật từ Khô Tỉnh cho người đối diện ngoài khung hình. Nửa bản dập mang hình ngọn núi."],
 ["n8","Đỉnh ấy ở khuất sau đèo. Cất giấy vào đi.","nói","Tần Sa lắng nghe và trao phần thưởng"],
],{})
page("nhan","q9","Nhận việc • Khảo sát Kỳ Trụ • Cẩm Lĩnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Nắng xiên ngang má Tần Sa.",null,"Góc phố ở Thái Dương Thị, tóc tết, áo vàng"],
 ["n8","Cờ trên đèo bay ngược gió. Khách xem hộ ta nút buộc.","thì thầm","Tần Sa chỉ lối đi Cẩm Lĩnh"],
 ["nguoi_choi","Kỳ Trụ cao mấy ta cũng trèo được.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q9","Trở về • Khảo sát Kỳ Trụ • Cẩm Lĩnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Vết đất đỏ trên áo chưa kịp khô.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Lụa buộc cờ là khăn Ôn Lam thường quàng.","nói","Giơ chứng vật từ Cẩm Lĩnh cho người đối diện ngoài khung hình. Lụa buộc trên cờ là khăn của Ôn Lam."],
 ["n8","Khăn của nàng ư… Khoan cho ai hay.","nói","Tần Sa lắng nghe và trao phần thưởng"],
],{})
page("nhan","q10","Nhận việc • Hạ Manh Kỵ Sĩ • Cẩm Lĩnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Cát trên mái rơi lộp bộp trước ủng Tần Sa.",null,"Góc phố ở Thái Dương Thị, tóc tết, áo vàng"],
 ["n8","Manh Kỵ Sĩ mù mà canh lối rất tài. Nửa giấy kia ở tay hắn.","thì thầm","Tần Sa chỉ lối đi Cẩm Lĩnh"],
 ["nguoi_choi","Ta sẽ đi chân đất.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q10","Trở về • Hạ Manh Kỵ Sĩ • Cẩm Lĩnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Tần Sa tránh sang bên cho người lấm bùn qua.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Nửa thứ hai đây. Thấp thoáng một miệng lò.","nói","Giơ chứng vật từ Cẩm Lĩnh cho người đối diện ngoài khung hình. Nửa còn lại vẽ một lò đúc."],
 ["n8","Khít rồi! Lò khắc tên nằm đúng dưới chân núi.","nói","Tần Sa lắng nghe và trao phần thưởng"],
],{})
page("nhan","q11","Nhận việc • Hạ Hoàng Sa Nữ Đế • Hoàng Sa Điện",1,"Thái Dương Thị",[
 ["nguoi_ke","Bóng Tần Sa vừa khuất nửa bậc thềm.",null,"Góc phố ở Thái Dương Thị, tóc tết, áo vàng"],
 ["n8","Trước ngai mới ghép được giấy. Nữ Đế đâu chịu đứng nhìn.","thì thầm","Tần Sa chỉ lối đi Hoàng Sa Điện"],
 ["nguoi_choi","Ta sẽ xin Hoàng Sa Nữ Đế nhường một bước.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q11","Trở về • Hạ Hoàng Sa Nữ Đế • Hoàng Sa Điện",1,"Thái Dương Thị",[
 ["nguoi_ke","Bụi điện vàng lẫn bùn nơi cổ áo.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Từ ống đồng sau ngai có tiếng gọi em… nghe rất gần.","nói","Giơ chứng vật từ Hoàng Sa Điện cho người đối diện ngoài khung hình. Ống đồng rung tiếng gọi em."],
 ["n8","Ôn Lam xin giữ bản dập. Khách cứ men theo ống mà lên núi.","nói","Tần Sa lắng nghe và trao phần thưởng"],
],{})
page("nhan","q12","Nhận việc • Khảo sát Yên Đồng • Hôi Khâu",2,"Vân Lô",[
 ["nguoi_ke","Lục Dung ngửa bàn tay hứng bụi bay.",null,"Góc phố ở Vân Lô, tóc tết, giáp son"],
 ["n16","Dưới đồi có dòng đen. Lò vừa nhóm lại chăng?","thì thầm","Lục Dung chỉ lối đi Hôi Khâu"],
 ["nguoi_choi","Để ta khơi lớp mặt ở Yên Đồng.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q12","Trở về • Khảo sát Yên Đồng • Hôi Khâu",2,"Vân Lô",[
 ["nguoi_ke","Bùn dưới đồi khô nẻ trên áo người về.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Xỉ bỏng tay, lò vẫn đỏ đấy.","nói","Giơ chứng vật từ Hôi Khâu cho người đối diện ngoài khung hình. Xỉ còn nóng, lò vẫn đỏ."],
 ["n16","Thế thì gấp rồi. Còn được mấy khắc đâu.","nói","Lục Dung lắng nghe và trao phần thưởng"],
],{})
page("nhan","q13","Nhận việc • Dẹp lính tại Hôi Khâu",2,"Vân Lô",[
 ["nguoi_ke","Một hạt than nổ lép bép bên giày Lục Dung.",null,"Góc phố ở Vân Lô, tóc tết, giáp son"],
 ["n16","Lính mỏ vác bao đi đâu mà rắc trắng cả đường?","thì thầm","Lục Dung chỉ lối đi Hôi Khâu"],
 ["nguoi_choi","Ta sẽ giữ một tên lại, mở bao ra xem.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q13","Trở về • Dẹp lính tại Hôi Khâu",2,"Vân Lô",[
 ["nguoi_ke","Lục Dung lấy tay áo che luồng bụi từ đường về.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Nhìn thứ trong bao lính gác này. Tro giấy.","nói","Giơ chứng vật từ Hôi Khâu cho người đối diện ngoài khung hình. Lính gác mang tro giấy."],
 ["n16","Ừ, nhẹ quá. Than cháy nào bay xa đến thế.","nói","Lục Dung lắng nghe và trao phần thưởng"],
],{})
page("nhan","q14","Nhận việc • Hạ Xích Chú Sư • Hắc Thán Quật",2,"Vân Lô",[
 ["nguoi_ke","Lục Dung đưa ngón tay quệt vệt đen trên má.",null,"Góc phố ở Vân Lô, tóc tết, giáp son"],
 ["n16","Xích Chú Sư đeo găng đỏ. Tìm vết sổ tên cháy trên đôi găng ấy.","thì thầm","Lục Dung chỉ lối đi Hắc Thán Quật"],
 ["nguoi_choi","Ta sẽ buộc y tháo găng.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q14","Trở về • Hạ Xích Chú Sư • Hắc Thán Quật",2,"Vân Lô",[
 ["nguoi_ke","Tro bám chặt vào đường bùn trên vạt áo.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Sổ tên cháy sạch rồi. Ta chỉ gỡ được chút tro.","nói","Giơ chứng vật từ Hắc Thán Quật cho người đối diện ngoài khung hình. Sổ tên đã bị đốt."],
 ["n16","Xóa chữ chưa đủ, họ còn sợ có kẻ đọc lại.","nói","Lục Dung lắng nghe và trao phần thưởng"],
],{})
page("nhan","q15","Nhận việc • Khảo sát Thiết Châm • Hỏa Uyên",2,"Vân Lô",[
 ["nguoi_ke","Dưới hiên ám khói, Lục Dung chìa bàn tay ra đo.",null,"Góc phố ở Vân Lô, tóc tết, giáp son"],
 ["n16","Có kẻ vừa sờ khuôn. Nham đỏ sắp tràn qua đe rồi!","thì thầm","Lục Dung chỉ lối đi Hỏa Uyên"],
 ["nguoi_choi","Để ta tới Thiết Châm in dấu về.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q15","Trở về • Khảo sát Thiết Châm • Hỏa Uyên",2,"Vân Lô",[
 ["nguoi_ke","Áo lấm bùn hong bên lò bốc hơi nghi ngút.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Mặt đe in một bàn tay… nhỏ ngần này thôi.","nói","Giơ chứng vật từ Hỏa Uyên cho người đối diện ngoài khung hình. Mặt đe in một bàn tay nhỏ."],
 ["n16","Tay thợ nào nhỏ vậy? Còn người khác vào lò.","nói","Lục Dung lắng nghe và trao phần thưởng"],
],{})
page("nhan","q16","Nhận việc • Hạ Tam Ngạc Khuyển • Hỏa Uyên",2,"Vân Lô",[
 ["nguoi_ke","Lục Dung ngoảnh lại phía đường đưa thư.",null,"Góc phố ở Vân Lô, tóc tết, giáp son"],
 ["n16","Tam Ngạc Khuyển ngoạm thư rồi! Còn mảnh nào cứu mảnh ấy.","thì thầm","Lục Dung chỉ lối đi Hỏa Uyên"],
 ["nguoi_choi","Mong sao nó chưa nuốt.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q16","Trở về • Hạ Tam Ngạc Khuyển • Hỏa Uyên",2,"Vân Lô",[
 ["nguoi_ke","Lục Dung nhận ra người về qua lớp bùn xám.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Mảnh thư mắc giữa răng chó có lời bán đường vào lò.","nói","Giơ chứng vật từ Hỏa Uyên cho người đối diện ngoài khung hình. Trong hàm chó còn mảnh thư bán đường."],
 ["n16","Đổi lấy một lời hứa… Phải hỏi Ôn Lam mới rõ.","nói","Lục Dung lắng nghe và trao phần thưởng"],
],{})
page("nhan","q17","Nhận việc • Hạ Lô Giám • Thiên Công Phường",2,"Vân Lô",[
 ["nguoi_ke","Ánh lò nhuộm đỏ nửa vạt áo Lục Dung.",null,"Góc phố ở Vân Lô, tóc tết, giáp son"],
 ["n16","Lô Giám giữ khuôn cuối. Ghé tai vào khuôn hộ ta.","thì thầm","Lục Dung chỉ lối đi Thiên Công Phường"],
 ["nguoi_choi","Ta sẽ giành lấy khuôn trước khi đồng nguội.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q17","Trở về • Hạ Lô Giám • Thiên Công Phường",2,"Vân Lô",[
 ["nguoi_ke","Bùn đen đóng cứng ở đầu gối người trở lại.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Ôn Lam nhận cả rồi. Còn trong khuôn… có người xin ngủ.","nói","Giơ chứng vật từ Thiên Công Phường cho người đối diện ngoài khung hình. Ôn Lam thú nhận tất cả."],
 ["n16","Đồng nguội rồi. Nàng còn đợi, các hạ nghe nàng nói đi.","nói","Lục Dung lắng nghe và trao phần thưởng"],
],{})
page("nhan","q18","Nhận việc • Khảo sát Thiên Trì • Tinh Sa Than",3,"Mạt Thế Đê",[
 ["nguoi_ke","Tạ Hải đã vén áo hai lần. Gấu áo lại ướt.",null,"Góc phố ở Mạt Thế Đê, tóc tết, áo tím"],
 ["n24","Mỗi đợt sóng, sao dưới bãi lại xê đi. Người đọc được chăng?","thì thầm","Tạ Hải chỉ lối đi Tinh Sa Than"],
 ["nguoi_choi","Ta xuống Thiên Trì đợi lúc sóng nghỉ.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q18","Trở về • Khảo sát Thiên Trì • Tinh Sa Than",3,"Mạt Thế Đê",[
 ["nguoi_ke","Tạ Hải đỡ lấy khuỷu tay áo lấm bùn.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Những chấm sao dưới nước ghép thành tên người.","nói","Giơ chứng vật từ Tinh Sa Than cho người đối diện ngoài khung hình. Sao phản chiếu thành tên người."],
 ["n24","Tên bà con giữ đê đấy. Nước đọc ngược rồi!","nói","Tạ Hải lắng nghe và trao phần thưởng"],
],{})
page("nhan","q19","Nhận việc • Dẹp lính tại Tinh Sa Than",3,"Mạt Thế Đê",[
 ["nguoi_ke","Trên mặt đê hẹp, Tạ Hải nhón chân nhìn xa.",null,"Góc phố ở Mạt Thế Đê, tóc tết, áo tím"],
 ["n24","Quân canh chặn cả cầu. Nhìn dưới chân họ giùm ta.","thì thầm","Tạ Hải chỉ lối đi Tinh Sa Than"],
 ["nguoi_choi","Để ta mở lối. Lúc qua sẽ xem bóng họ.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q19","Trở về • Dẹp lính tại Tinh Sa Than",3,"Mạt Thế Đê",[
 ["nguoi_ke","Bùn bãi ướt đến tận thắt lưng.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Nắng xuyên qua hàng lính. Không một chiếc bóng.","nói","Giơ chứng vật từ Tinh Sa Than cho người đối diện ngoài khung hình. Đội canh đê đã mất bóng."],
 ["n24","Y hệt chuyện ở bến… Đã tới tận đê rồi ư?","nói","Tạ Hải lắng nghe và trao phần thưởng"],
],{})
page("nhan","q20","Nhận việc • Hạ Trấn Đê Long • Diêm Kiều",3,"Mạt Thế Đê",[
 ["nguoi_ke","Gió lật tung vạt áo Tạ Hải.",null,"Góc phố ở Mạt Thế Đê, tóc tết, áo tím"],
 ["n24","Gió át nhịp Ôn Lam mất rồi. Vảy rồng còn giữ tiếng.","thì thầm","Tạ Hải chỉ lối đi Diêm Kiều"],
 ["nguoi_choi","Ta đi tìm Trấn Đê Long.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q20","Trở về • Hạ Trấn Đê Long • Diêm Kiều",3,"Mạt Thế Đê",[
 ["nguoi_ke","Dấu chân bùn quanh Tạ Hải vừa in đã đầy nước.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Trong vảy còn ngân một nhịp chuông. Nghe được không?","nói","Giơ chứng vật từ Diêm Kiều cho người đối diện ngoài khung hình. Vảy rồng giữ một nhịp chuông."],
 ["n24","Áp sát tai hơn chút. Cứ tiếng ấy mà qua huyệt.","nói","Tạ Hải lắng nghe và trao phần thưởng"],
],{})
page("nhan","q21","Nhận việc • Khảo sát Khai Huyệt • Thủy Táng Địa Cung",3,"Mạt Thế Đê",[
 ["nguoi_ke","Nước lùa qua hai ống quần Tạ Hải, cuốn mất chiếc lá sau cùng.",null,"Góc phố ở Mạt Thế Đê, tóc tết, áo tím"],
 ["n24","Nhà chưa treo tang mà huyệt đã đào sẵn. Lạ lắm.","thì thầm","Tạ Hải chỉ lối đi Thủy Táng Địa Cung"],
 ["nguoi_choi","Ta xuống Khai Huyệt tìm thử.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q21","Trở về • Khảo sát Khai Huyệt • Thủy Táng Địa Cung",3,"Mạt Thế Đê",[
 ["nguoi_ke","Đất huyệt màu son vương trên áo người về.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Dưới huyệt trống trơn, chẳng có lấy một thi hài.","nói","Giơ chứng vật từ Thủy Táng Địa Cung cho người đối diện ngoài khung hình. Dưới huyệt không có thi hài."],
 ["n24","Vậy người có tên trong sổ vẫn sống kia mà!","nói","Tạ Hải lắng nghe và trao phần thưởng"],
],{})
page("nhan","q22","Nhận việc • Hạ Điểm Thi Sứ • Thủy Táng Địa Cung",3,"Mạt Thế Đê",[
 ["nguoi_ke","Tạ Hải vẫy gấp bên thềm ngập nước.",null,"Góc phố ở Mạt Thế Đê, tóc tết, áo tím"],
 ["n24","Dân vẫn thở mà Điểm Thi Sứ đã khóa sổ. Đoạt lại mau!","thì thầm","Tạ Hải chỉ lối đi Thủy Táng Địa Cung"],
 ["nguoi_choi","Ta sẽ mang cả cuốn về.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q22","Trở về • Hạ Điểm Thi Sứ • Thủy Táng Địa Cung",3,"Mạt Thế Đê",[
 ["nguoi_ke","Tạ Hải chưa đợi người về giũ bùn đã bước tới.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Sổ đếm xác ghi cả người sống. Dòng này…","nói","Giơ chứng vật từ Thủy Táng Địa Cung cho người đối diện ngoài khung hình. Sổ xác ghi tên cả người sống."],
 ["n24","Tên ta! Chạy tới Chung Lâu đi, còn kịp!","nói","Tạ Hải lắng nghe và trao phần thưởng"],
],{})
page("nhan","q23","Nhận việc • Hạ Ôn Trầm • Chung Lâu",3,"Mạt Thế Đê",[
 ["nguoi_ke","Nước tràn qua mũi hài Tạ Hải.",null,"Góc phố ở Mạt Thế Đê, tóc tết, áo tím"],
 ["n24","Ôn Trầm đổi bốn làng lấy một ngày trước lũ. Nhớ nhịp nàng trao!","thì thầm","Tạ Hải chỉ lối đi Chung Lâu"],
 ["nguoi_choi","Cổ tay ta còn nhớ. Xin giữ đê thêm một khắc.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q23","Trở về • Hạ Ôn Trầm • Chung Lâu",3,"Mạt Thế Đê",[
 ["nguoi_ke","Bùn rơi từng mảng trên con đê vừa lộ mặt.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Dùi đã rơi khỏi tay ông ấy.","nói","Giơ chứng vật từ Chung Lâu cho người đối diện ngoài khung hình. Dùi chuông rơi xuống."],
 ["n24","Im rồi… Khoan, nghe kìa. Họ gọi nhau dưới đê.","nói","Tạ Hải lắng nghe và trao phần thưởng"],
],{})
page("nhan","q24","Nhận việc • Tìm trong rương tại Lô Hoa Lâm",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Tử Vân ngồi đếm những chuyến đò hụt.",null,"Góc phố ở Vô Ảnh Tân, da đồng, khăn chàm"],
 ["n7","Cuống vé chuyến chót, tìm trong rương ngoài rừng giúp ta.","thì thầm","Tử Vân chỉ lối đi Lô Hoa Lâm"],
 ["nguoi_choi","Ta mang vé về, ông giữ chỗ ngồi này nhé.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q24","Trở về • Tìm trong rương tại Lô Hoa Lâm",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Tử Vân gạt bùn khỏi bậc ngồi.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Vé của Độ Phu ghi rõ giờ chuông rời bến.","nói","Giơ chứng vật từ Lô Hoa Lâm cho người đối diện ngoài khung hình. Tấm vé của Độ Phu chứng minh chuông đã rời bến."],
 ["n7","Cuống chưa xé. Lão còn chưa lĩnh bạc… kịp đấy!","nói","Tử Vân lắng nghe và trao phần thưởng"],
],{})
page("nhan","q25","Nhận việc • Tìm trong rương tại Thiết Miêu Than",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Tử Vân lật ngửa hai bàn tay chai muối.",null,"Góc phố ở Vô Ảnh Tân, da đồng, khăn chàm"],
 ["n7","Lệnh thu muối cất trong rương ở than. Người lấy về được chứ?","thì thầm","Tử Vân chỉ lối đi Thiết Miêu Than"],
 ["nguoi_choi","Ta ra Thiết Miêu Than ngay.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q25","Trở về • Tìm trong rương tại Thiết Miêu Than",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Vết bùn mặn trắng dần bên gấu áo.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Cuối lệnh trưng muối là chữ ký Ôn Trầm.","nói","Giơ chứng vật từ Thiết Miêu Than cho người đối diện ngoài khung hình. Lệnh trưng thu muối có chữ ký Ôn Trầm."],
 ["n7","Từng sọt muối ta còn nhớ. Nay đã rõ phải đòi ai.","nói","Tử Vân lắng nghe và trao phần thưởng"],
],{})
page("nhan","q26","Nhận việc • Tìm trong rương tại Tang Trạch",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Tử Vân tránh giọt mưa xuyên mái.",null,"Góc phố ở Vô Ảnh Tân, da đồng, khăn chàm"],
 ["n7","Người sống qua trận lũ có gửi thư. Rương ấy trôi về đầm.","thì thầm","Tử Vân chỉ lối đi Tang Trạch"],
 ["nguoi_choi","Để ta mở rương trước khi thư ngấm nước.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q26","Trở về • Tìm trong rương tại Tang Trạch",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Một vệt bùn đầm in ngang tay nải.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Thư kể chuyện nước phá đê năm ấy. Ông đọc nổi chăng?","nói","Giơ chứng vật từ Tang Trạch cho người đối diện ngoài khung hình. Bức thư kể về trận lũ năm xưa."],
 ["n7","Mười bảy năm, mực vẫn đen. Ta đọc cho con cháu họ nghe.","nói","Tử Vân lắng nghe và trao phần thưởng"],
],{})
page("nhan","q27","Nhận việc • Tìm trong rương tại Triều Khẩu",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Tử Vân lần ngón tay dọc mép bàn.",null,"Góc phố ở Vô Ảnh Tân, da đồng, khăn chàm"],
 ["n7","Trong rương ở cửa triều có khúc xương bọc địa đồ.","thì thầm","Tử Vân chỉ lối đi Triều Khẩu"],
 ["nguoi_choi","Ta lấy cả xương về cho ông.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q27","Trở về • Tìm trong rương tại Triều Khẩu",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Bùn cửa triều theo bước chân tới tận bàn.",null,"Đường vào Vô Ảnh Tân với dấu bùn trên áo người về"],
 ["nguoi_choi","Tách xương ra mới thấy đường qua cát.","nói","Giơ chứng vật từ Triều Khẩu cho người đối diện ngoài khung hình. Bản đồ giấu trong xương chỉ lối qua cát."],
 ["n7","Chấm đầu tiên ở dưới hàm Á Kình. Sát đây thôi.","nói","Tử Vân lắng nghe và trao phần thưởng"],
],{})
page("nhan","q28","Nhận việc • Tìm trong rương tại Hổ Phách Khâu",1,"Thái Dương Thị",[
 ["nguoi_ke","Ngọc Tàm ngồi trước dãy bát sứ khô.",null,"Góc phố ở Thái Dương Thị, da đồng, áo vàng"],
 ["n15","Sổ chia nước lạc trong rương trên khâu. Khách tìm hộ ta.","thì thầm","Ngọc Tàm chỉ lối đi Hổ Phách Khâu"],
 ["nguoi_choi","Ta đi. Khoan úp bát.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q28","Trở về • Tìm trong rương tại Hổ Phách Khâu",1,"Thái Dương Thị",[
 ["nguoi_ke","Bùn khô rơi quanh những chiếc bát không.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Đoàn xe vừa lĩnh nước ở dòng trên. Sao dưới này lại có tên?","nói","Giơ chứng vật từ Hổ Phách Khâu cho người đối diện ngoài khung hình. Danh sách chia nước ghi tên đoàn xe."],
 ["n15","Dân chợ chưa được giọt nào… Chum còn lại chia sao?","nói","Ngọc Tàm lắng nghe và trao phần thưởng"],
],{})
page("nhan","q29","Nhận việc • Tìm trong rương tại Khô Tỉnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Ngọc Tàm hạ thấp ngọn đèn.",null,"Góc phố ở Thái Dương Thị, da đồng, áo vàng"],
 ["n15","Mảnh sáp niêm ở rương bên giếng còn dấu tay chăng?","thì thầm","Ngọc Tàm chỉ lối đi Khô Tỉnh"],
 ["nguoi_choi","Ta sẽ gói sáp vào khăn ướt.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q29","Trở về • Tìm trong rương tại Khô Tỉnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Ngọc Tàm nghiêng đèn soi tay áo dính bùn.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Dấu tay Ôn Lam còn hằn trên sáp.","nói","Giơ chứng vật từ Khô Tỉnh cho người đối diện ngoài khung hình. Một mảnh sáp giữ dấu tay Ôn Lam."],
 ["n15","Thấy cả sẹo nhỏ. Chừng ấy chưa thể định tội nàng.","nói","Ngọc Tàm lắng nghe và trao phần thưởng"],
],{})
page("nhan","q30","Nhận việc • Tìm trong rương tại Cẩm Lĩnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Một dải lụa cũ buộc ngang án Ngọc Tàm.",null,"Góc phố ở Thái Dương Thị, da đồng, áo vàng"],
 ["n15","Tiền lụa đi đâu mất? Trong rương trên đèo ắt còn bản kê.","thì thầm","Ngọc Tàm chỉ lối đi Cẩm Lĩnh"],
 ["nguoi_choi","Ta đem bản kê xuống cho người so.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q30","Trở về • Tìm trong rương tại Cẩm Lĩnh",1,"Thái Dương Thị",[
 ["nguoi_ke","Bùn trên áo suýt chạm dải lụa.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Họ lấy tiền mua lụa đút lót quân canh.","nói","Giơ chứng vật từ Cẩm Lĩnh cho người đối diện ngoài khung hình. Bản kê lụa ghi tiền mua chuộc lính."],
 ["n15","Nuôi đủ cả đội gác kia đấy. Để ta dò từng tên.","nói","Ngọc Tàm lắng nghe và trao phần thưởng"],
],{})
page("nhan","q31","Nhận việc • Tìm trong rương tại Hoàng Sa Điện",1,"Thái Dương Thị",[
 ["nguoi_ke","Ngọc Tàm nghiêng đầu nghe ống rung.",null,"Góc phố ở Thái Dương Thị, da đồng, áo vàng"],
 ["n15","Rương trong điện cất đơn đặt ống đồng. Ta cần ngày tháng.","thì thầm","Ngọc Tàm chỉ lối đi Hoàng Sa Điện"],
 ["nguoi_choi","Ta gấp theo nếp cũ, khỏi phạm vào con dấu.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q31","Trở về • Tìm trong rương tại Hoàng Sa Điện",1,"Thái Dương Thị",[
 ["nguoi_ke","Ngọc Tàm đợi bên lối vào đầy bùn.",null,"Đường vào Thái Dương Thị với dấu bùn trên áo người về"],
 ["nguoi_choi","Người đứng đặt ống là Ôn Trầm.","nói","Giơ chứng vật từ Hoàng Sa Điện cho người đối diện ngoài khung hình. Đường ống đồng do chính Ôn Trầm đặt làm."],
 ["n15","Ngày ghi còn sớm hơn chuyến xe… Ông ta tính từ bao giờ!","nói","Ngọc Tàm lắng nghe và trao phần thưởng"],
],{})
page("nhan","q32","Nhận việc • Tìm trong rương tại Hôi Khâu",2,"Vân Lô",[
 ["nguoi_ke","Xích Đồng cúi nhặt giấy vụn.",null,"Góc phố ở Vân Lô, da đồng, giáp son"],
 ["n23","Có thư hẹn giao chìa trong rương ở đồi. Xin lấy hộ.","thì thầm","Xích Đồng chỉ lối đi Hôi Khâu"],
 ["nguoi_choi","Ta sẽ mang thư về, còn người đưa thư thì sao?","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q32","Trở về • Tìm trong rương tại Hôi Khâu",2,"Vân Lô",[
 ["nguoi_ke","Bùn lấm từ vai xuống tận khuỷu tay.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Ôn Lam tự tay viết giờ giao chìa khóa.","nói","Giơ chứng vật từ Hôi Khâu cho người đối diện ngoài khung hình. Thư của Ôn Lam hẹn giao chìa khóa."],
 ["n23","Người đưa thư chỉ qua đèo thôi. Xử trí sao tùy các hạ.","nói","Xích Đồng lắng nghe và trao phần thưởng"],
],{})
page("nhan","q33","Nhận việc • Tìm trong rương tại Hắc Thán Quật",2,"Vân Lô",[
 ["nguoi_ke","Khói tạt vào án chép của Xích Đồng.",null,"Góc phố ở Vân Lô, da đồng, giáp son"],
 ["n23","Rương dưới mỏ đựng than lò cũ. Cho ta xin một hòn.","thì thầm","Xích Đồng chỉ lối đi Hắc Thán Quật"],
 ["nguoi_choi","Ta lựa hòn còn nguyên mặt cắt.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q33","Trở về • Tìm trong rương tại Hắc Thán Quật",2,"Vân Lô",[
 ["nguoi_ke","Xích Đồng chìa tay đón khách áo bùn.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Trong than có tro giấy. Lò này từng đốt giấy.","nói","Giơ chứng vật từ Hắc Thán Quật cho người đối diện ngoài khung hình. Mẫu than cho thấy lò đã đốt giấy."],
 ["n23","Đốm trắng còn nguyên. Ta giữ cho mấy nhà mất sổ.","nói","Xích Đồng lắng nghe và trao phần thưởng"],
],{})
page("nhan","q34","Nhận việc • Tìm trong rương tại Hỏa Uyên",2,"Vân Lô",[
 ["nguoi_ke","Xích Đồng che tàn lửa bằng tay áo.",null,"Góc phố ở Vân Lô, da đồng, giáp son"],
 ["n23","Có trang sổ cháy dở ai nhặt cất vào rương ở vực.","thì thầm","Xích Đồng chỉ lối đi Hỏa Uyên"],
 ["nguoi_choi","Ta sẽ lót vải đem về.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q34","Trở về • Tìm trong rương tại Hỏa Uyên",2,"Vân Lô",[
 ["nguoi_ke","Vạt áo vấy bùn được vén khỏi mặt án.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Hai chữ Ôn Miên còn sót ở lề cháy.","nói","Giơ chứng vật từ Hỏa Uyên cho người đối diện ngoài khung hình. Mảnh sổ cháy dở còn tên Ôn Miên."],
 ["n23","Vậy trong chuông từng khắc tên nàng. Hai chữ cũng đủ.","nói","Xích Đồng lắng nghe và trao phần thưởng"],
],{})
page("nhan","q35","Nhận việc • Tìm trong rương tại Thiên Công Phường",2,"Vân Lô",[
 ["nguoi_ke","Đốt ngón tay Xích Đồng gõ nhè nhẹ.",null,"Góc phố ở Vân Lô, da đồng, giáp son"],
 ["n23","Trong rương ở phường đúc còn bản chép nhịp chuông.","thì thầm","Xích Đồng chỉ lối đi Thiên Công Phường"],
 ["nguoi_choi","Để ta tìm bản chép tay ấy.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q35","Trở về • Tìm trong rương tại Thiên Công Phường",2,"Vân Lô",[
 ["nguoi_ke","Xích Đồng chờ bên vết giày bùn vừa ráo.",null,"Đường vào Vân Lô với dấu bùn trên áo người về"],
 ["nguoi_choi","Nhịp chép trên giấy khớp từng tiếng.","nói","Giơ chứng vật từ Thiên Công Phường cho người đối diện ngoài khung hình. Nốt nhạc chép tay xác nhận nhịp gõ."],
 ["n23","Gõ trên gỗ thử xem… Phải, ngay chỗ ngừng ấy.","nói","Xích Đồng lắng nghe và trao phần thưởng"],
],{})
page("nhan","q36","Nhận việc • Tìm trong rương tại Tinh Sa Than",3,"Mạt Thế Đê",[
 ["nguoi_ke","Văn Sử chừa một khe hở bên cửa.",null,"Góc phố ở Mạt Thế Đê, da đồng, áo tím"],
 ["n31","Chìa cửa phụ nằm trong rương ngoài bãi. Phiền các hạ.","thì thầm","Văn Sử chỉ lối đi Tinh Sa Than"],
 ["nguoi_choi","Ta sẽ lấy về mở đường cho dân.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q36","Trở về • Tìm trong rương tại Tinh Sa Than",3,"Mạt Thế Đê",[
 ["nguoi_ke","Văn Sử bước ra đón giữa đường lầy.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Chìa này mở được lối đưa người khỏi đê.","nói","Giơ chứng vật từ Tinh Sa Than cho người đối diện ngoài khung hình. Chìa phụ mở lối sơ tán."],
 ["n31","Vừa ổ rồi. Lũ trẻ đang đợi phía bên kia!","nói","Văn Sử lắng nghe và trao phần thưởng"],
],{})
page("nhan","q37","Nhận việc • Tìm trong rương tại Diêm Kiều",3,"Mạt Thế Đê",[
 ["nguoi_ke","Văn Sử dừng bút trên một khoảng trống.",null,"Góc phố ở Mạt Thế Đê, da đồng, áo tím"],
 ["n31","Có thẻ tên thất lạc trong rương dưới cầu.","thì thầm","Văn Sử chỉ lối đi Diêm Kiều"],
 ["nguoi_choi","Ta sẽ tìm chủ thẻ qua nét khắc.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q37","Trở về • Tìm trong rương tại Diêm Kiều",3,"Mạt Thế Đê",[
 ["nguoi_ke","Một giọt bùn từ áo rơi xuống thềm.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Thẻ dân đê còn tên. Nước chưa xóa được.","nói","Giơ chứng vật từ Diêm Kiều cho người đối diện ngoài khung hình. Tấm thẻ của dân đê vẫn còn tên."],
 ["n31","Lão phu khắc lại lên trụ đá, cho chắc.","nói","Văn Sử lắng nghe và trao phần thưởng"],
],{})
page("nhan","q38","Nhận việc • Tìm trong rương tại Thủy Táng Địa Cung",3,"Mạt Thế Đê",[
 ["nguoi_ke","Văn Sử nhích gần về phía đèn.",null,"Góc phố ở Mạt Thế Đê, da đồng, áo tím"],
 ["n31","Rương trong địa cung giữ di ngôn Ôn Miên. Xin mang lên.","thì thầm","Văn Sử chỉ lối đi Thủy Táng Địa Cung"],
 ["nguoi_choi","Để ta xuống. Xin chừa đèn.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q38","Trở về • Tìm trong rương tại Thủy Táng Địa Cung",3,"Mạt Thế Đê",[
 ["nguoi_ke","Văn Sử run tay đón người từ đường bùn.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Lời cuối của nàng… xin cha dừng tay.","nói","Giơ chứng vật từ Thủy Táng Địa Cung cho người đối diện ngoài khung hình. Lời trăn trối của Ôn Miên xin cha dừng tay."],
 ["n31","Xin đọc chậm, người ngoài hiên cũng muốn nghe.","nói","Văn Sử lắng nghe và trao phần thưởng"],
],{})
page("nhan","q39","Nhận việc • Tìm trong rương tại Chung Lâu",3,"Mạt Thế Đê",[
 ["nguoi_ke","Văn Sử lấy ngón tay vẽ một vòng.",null,"Góc phố ở Mạt Thế Đê, da đồng, áo tím"],
 ["n31","Bản khắc thân chuông ở rương trên lầu. Cần lắm.","thì thầm","Văn Sử chỉ lối đi Chung Lâu"],
 ["nguoi_choi","Ta lấy về cho lão trượng xem chỗ rạn.","nói","Thủ Chung Nhân sửa lại hành trang trước lối ra"],
],{})
page("tra","q39","Trở về • Tìm trong rương tại Chung Lâu",3,"Mạt Thế Đê",[
 ["nguoi_ke","Đường bùn trên áo đã se mặt.",null,"Đường vào Mạt Thế Đê với dấu bùn trên áo người về"],
 ["nguoi_choi","Bản khắc chỉ chỗ yếu nhất thân chuông. Ngay dưới quai.","nói","Giơ chứng vật từ Chung Lâu cho người đối diện ngoài khung hình. Bản khắc chỉ chỗ chuông yếu nhất."],
 ["n31","Dùi chạm chỗ rạn ấy, tiếng ngân ắt đổi chiều.","nói","Văn Sử lắng nghe và trao phần thưởng"],
],{})
page("gap","b0","Đối mặt • Đồng Ngưu",0,"Thiết Miêu Than",[
 ["nguoi_ke","Bãi Thiết Miêu Than đầy vết móng, cái sau đè khít cái trước.",null,"Toàn cảnh Thiết Miêu Than và bóng Đồng Ngưu"],
 ["b0","Nhấc chân lên! Còn thiếu dấu của ta.","hét","Đồng Ngưu chuẩn bị tung đòn"],
 ["nguoi_choi","Móng đồng chạm nước… dẫn Sét xuống đó.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Đồng Ngưu"],
],{})
page("ha","b0","Sau trận • Đồng Ngưu",0,"Thiết Miêu Than",[
 ["nguoi_ke","Đồng Ngưu khuỵu hai chân trước. Binh khí cũng hạ theo.",null,"Thủ Chung Nhân hạ vũ khí trước Đồng Ngưu vừa thất thế"],
 ["nguoi_ke","Gỉ xanh bong dưới móng, lộ một dấu triện.",null,"Dưới móng trâu, một dấu triện hiện lên giữa gỉ xanh."],
 ["nguoi_choi","Phải đem dấu này về bến cho Ôn Lam nhìn.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b1","Đối mặt • Hư Linh Ngư Lão",0,"Tang Trạch",[
 ["nguoi_ke","Giữa Tang Trạch có chiếc áo phồng căng, bên dưới chẳng gợn một vòng nước.",null,"Toàn cảnh Tang Trạch và bóng Hư Linh Ngư Lão"],
 ["b1","Áo rỗng thế này… khách định bắt ai?","hét","Hư Linh Ngư Lão chuẩn bị tung đòn"],
 ["nguoi_choi","Độc theo hơi vào được kẽ áo kia.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Hư Linh Ngư Lão"],
],{})
page("ha","b1","Sau trận • Hư Linh Ngư Lão",0,"Tang Trạch",[
 ["nguoi_ke","Hư Linh Ngư Lão co lại trong nếp áo xẹp lép.",null,"Thủ Chung Nhân hạ vũ khí trước Hư Linh Ngư Lão vừa thất thế"],
 ["nguoi_ke","Chỉ bục từng mũi một, dấu triện cũ ló ra.",null,"Đường chỉ trên áo bục ra, để lộ dấu triện quen thuộc."],
 ["nguoi_choi","Lại triện ấy… Ôn Lam còn ở bến chứ?","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b2","Đối mặt • Á Kình",0,"Triều Khẩu",[
 ["nguoi_ke","Một sống lưng đen nhô lên chắn ngang Triều Khẩu.",null,"Toàn cảnh Triều Khẩu và bóng Á Kình"],
 ["nguoi_ke","Á Kình mở miệng nuốt sóng. Mặt biển từ đó câm bặt.",null,"Á Kình há miệng nuốt sóng"],
 ["nguoi_choi","Miệng nó đã mở. Thử đưa Lửa vào.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Á Kình"],
],{})
page("ha","b2","Sau trận • Á Kình",0,"Triều Khẩu",[
 ["nguoi_ke","Binh khí rời khỏi hàm Á Kình, sóng mới dám vỗ bờ.",null,"Thủ Chung Nhân hạ vũ khí trước Á Kình vừa thất thế"],
 ["nguoi_ke","Tờ phiếu nổi lềnh bềnh, nét mực vẫn sắc.",null,"Một tờ phiếu trôi lên. Mực chưa nhòe."],
 ["nguoi_choi","Chữ nhỏ quá. Về Vô Ảnh Tân soi đèn mới đọc nổi.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b3","Đối mặt • Trùng Hậu",1,"Khô Tỉnh",[
 ["nguoi_ke","Đá quanh Khô Tỉnh nhấp nhô theo hơi thở Trùng Hậu.",null,"Toàn cảnh Khô Tỉnh và bóng Trùng Hậu"],
 ["b3","Cạy đi! Nửa núi này cũng chỉ là vỏ của bổn hậu.","hét","Trùng Hậu chuẩn bị tung đòn"],
 ["nguoi_choi","Khe giáp ướt. Dùng Băng nêm chặt lại.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Trùng Hậu"],
],{})
page("ha","b3","Sau trận • Trùng Hậu",1,"Khô Tỉnh",[
 ["nguoi_ke","Trùng Hậu ép bụng xuống đất, cả vách giếng im theo.",null,"Thủ Chung Nhân hạ vũ khí trước Trùng Hậu vừa thất thế"],
 ["nguoi_ke","Từ dưới giáp tuột ra mảnh giấy in nửa ngọn núi.",null,"Nửa ngọn núi in trên giấy thoát khỏi lớp giáp."],
 ["nguoi_choi","Tần Sa quen đường núi, ắt nhận ra.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b4","Đối mặt • Manh Kỵ Sĩ",1,"Cẩm Lĩnh",[
 ["nguoi_ke","Cẩm Lĩnh im phăng phắc. Kỵ sĩ mù đã xoay người về phía tiếng cát lăn.",null,"Toàn cảnh Cẩm Lĩnh và bóng Manh Kỵ Sĩ"],
 ["b4","Hạt cát trong giày ngươi vừa lăn sang trái.","hét","Manh Kỵ Sĩ chuẩn bị tung đòn"],
 ["nguoi_choi","Bao tay sắt kia ngại Sét.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Manh Kỵ Sĩ"],
],{})
page("ha","b4","Sau trận • Manh Kỵ Sĩ",1,"Cẩm Lĩnh",[
 ["nguoi_ke","Manh Kỵ Sĩ cúi đầu sát đất mà chẳng nghe thêm bước nào.",null,"Thủ Chung Nhân hạ vũ khí trước Manh Kỵ Sĩ vừa thất thế"],
 ["nguoi_ke","Nửa bản dập rơi khỏi tay sắt, lật ngửa.",null,"Một nửa bản dập trượt khỏi bao tay sắt."],
 ["nguoi_choi","Ta ghép thử ở chợ đã.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b5","Đối mặt • Hoàng Sa Nữ Đế",1,"Hoàng Sa Điện",[
 ["nguoi_ke","Bóng Hoàng Sa Nữ Đế đổ từ bậc ngai xuống tận cửa điện.",null,"Toàn cảnh Hoàng Sa Điện và bóng Hoàng Sa Nữ Đế"],
 ["b5","Kẻ nào dám ghép bản dập trước ngai trẫm?","hét","Hoàng Sa Nữ Đế chuẩn bị tung đòn"],
 ["nguoi_choi","Mùi hương nồng thế, dễ giấu Độc.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Hoàng Sa Nữ Đế"],
],{})
page("ha","b5","Sau trận • Hoàng Sa Nữ Đế",1,"Hoàng Sa Điện",[
 ["nguoi_ke","Dưới chân ngai, Nữ Đế thôi giơ tay cản lối.",null,"Thủ Chung Nhân hạ vũ khí trước Hoàng Sa Nữ Đế vừa thất thế"],
 ["nguoi_ke","Một tiếng gọi em theo ống đồng sau ngai vọng lên núi. Giọng Ôn Miên.",null,"Sau ngai, tiếng Ôn Miên vọng qua đường ống đồng dẫn lên núi."],
 ["nguoi_choi","Ta phải về Thái Dương Thị báo cho nàng.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b6","Đối mặt • Xích Chú Sư",2,"Hắc Thán Quật",[
 ["nguoi_ke","Hơi nóng Hắc Thán Quật bẻ cong cả bóng đôi găng đỏ.",null,"Toàn cảnh Hắc Thán Quật và bóng Xích Chú Sư"],
 ["b6","Tên ngươi bén lửa nhanh hơn da thịt đấy.","hét","Xích Chú Sư chuẩn bị tung đòn"],
 ["nguoi_choi","Găng chịu được than. Còn Lửa bén vào cổ tay thì sao?","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Xích Chú Sư"],
],{})
page("ha","b6","Sau trận • Xích Chú Sư",2,"Hắc Thán Quật",[
 ["nguoi_ke","Xích Chú Sư úp đôi găng xuống đất. Muộn mất rồi.",null,"Thủ Chung Nhân hạ vũ khí trước Xích Chú Sư vừa thất thế"],
 ["nguoi_ke","Tro sổ tên bết vào da găng, rũ mãi chẳng rời.",null,"Tro sổ tên dính trên găng đỏ."],
 ["nguoi_choi","Đem chỗ tro này về Vân Lô vậy.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b7","Đối mặt • Tam Ngạc Khuyển",2,"Hỏa Uyên",[
 ["nguoi_ke","Ba cái mõm cùng ngửi gió trên bờ Hỏa Uyên.",null,"Toàn cảnh Hỏa Uyên và bóng Tam Ngạc Khuyển"],
 ["b7","Một cái cổ… chia sao cho đủ ba hàm?","hét","Tam Ngạc Khuyển chuẩn bị tung đòn"],
 ["nguoi_choi","Dùng Băng khóa hàm trước khi nó nuốt.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Tam Ngạc Khuyển"],
],{})
page("ha","b7","Sau trận • Tam Ngạc Khuyển",2,"Hỏa Uyên",[
 ["nguoi_ke","Ba cái đầu nằm nghiêng, hơi thở cuối khẽ lay bụi đỏ.",null,"Thủ Chung Nhân hạ vũ khí trước Tam Ngạc Khuyển vừa thất thế"],
 ["nguoi_ke","Một góc thư trắng mắc giữa hai răng nanh.",null,"Mảnh thư còn mắc trong kẽ răng."],
 ["nguoi_choi","Còn đọc được! Lục Dung phải xem tận mắt.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b8","Đối mặt • Lô Giám",2,"Thiên Công Phường",[
 ["nguoi_ke","Trong Thiên Công Phường, Lô Giám đứng sát khuôn như sợ ai nghe trộm.",null,"Toàn cảnh Thiên Công Phường và bóng Lô Giám"],
 ["b8","Bịt tai lại! Tiếng trong khuôn dành riêng cho chủ lò.","hét","Lô Giám chuẩn bị tung đòn"],
 ["nguoi_choi","Sét đánh vào đồng, y phải buông khuôn.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Lô Giám"],
],{})
page("ha","b8","Sau trận • Lô Giám",2,"Thiên Công Phường",[
 ["nguoi_ke","Tay Lô Giám trượt khỏi khuôn đồng. Mũi binh khí dừng lại.",null,"Thủ Chung Nhân hạ vũ khí trước Lô Giám vừa thất thế"],
 ["nguoi_ke","Khuôn đã lặng từ lâu mới có tiếng con gái khe khẽ xin ngủ.",null,"Khuôn chuông nằm im. Một giọng con gái từ trong đồng xin được ngủ."],
 ["nguoi_choi","Là tiếng nàng… Ôn Lam ở đâu rồi?","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b9","Đối mặt • Trấn Đê Long",3,"Diêm Kiều",[
 ["nguoi_ke","Diêm Kiều chùng xuống một đoạn dưới bụng Trấn Đê Long.",null,"Toàn cảnh Diêm Kiều và bóng Trấn Đê Long"],
 ["b9","Thử gõ đi, xem ngươi át nổi nước triều chăng!","hét","Trấn Đê Long chuẩn bị tung đòn"],
 ["nguoi_choi","Vảy hở phía mang. Đưa Độc vào đó.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Trấn Đê Long"],
],{})
page("ha","b9","Sau trận • Trấn Đê Long",3,"Diêm Kiều",[
 ["nguoi_ke","Thân rồng thôi cuốn cầu. Dưới chân người thắng trận, dây cầu còn nảy.",null,"Thủ Chung Nhân hạ vũ khí trước Trấn Đê Long vừa thất thế"],
 ["nguoi_ke","Chiếc vảy rơi leng keng trên đá, vừa khéo nhịp Ôn Lam truyền.",null,"Vảy rồng chạm đá, ngân đúng nhịp Ôn Lam từng gõ."],
 ["nguoi_choi","Về đê thôi, kẻo Tạ Hải chờ.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b10","Đối mặt • Điểm Thi Sứ",3,"Thủy Táng Địa Cung",[
 ["nguoi_ke","Huyệt trống mà Điểm Thi Sứ vẫn cặm cụi đếm.",null,"Toàn cảnh Thủy Táng Địa Cung và bóng Điểm Thi Sứ"],
 ["b10","Đứng yên. Ta đếm sót một người.","hét","Điểm Thi Sứ chuẩn bị tung đòn"],
 ["nguoi_choi","Y né đèn. Châm Lửa lên.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Điểm Thi Sứ"],
],{})
page("ha","b10","Sau trận • Điểm Thi Sứ",3,"Thủy Táng Địa Cung",[
 ["nguoi_ke","Điểm Thi Sứ gục ngang lối huyệt, tay vẫn giữ trang đang đếm.",null,"Thủ Chung Nhân hạ vũ khí trước Điểm Thi Sứ vừa thất thế"],
 ["nguoi_ke","Sổ người chết dày cộp những tên còn sống.",null,"Trong sổ là tên những người còn sống."],
 ["nguoi_choi","Phải cho dân trên đê biết ngay.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b11","Đối mặt • Ôn Trầm",3,"Chung Lâu",[
 ["nguoi_ke","Nước tràn vào Chung Lâu. Ôn Trầm vẫn đứng nguyên chỗ cũ.",null,"Toàn cảnh Chung Lâu và bóng Ôn Trầm"],
 ["b11","Cho ta một ngày thôi… Ta còn kịp vớt Miên lên!","hét","Ôn Trầm chuẩn bị tung đòn"],
 ["nguoi_choi","Phải dùng Băng níu tay ông ấy lại!","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Ôn Trầm"],
],{})
page("ha","b11","Sau trận • Ôn Trầm",3,"Chung Lâu",[
 ["nguoi_ke","Trước mặt Ôn Trầm, Thủ Chung Nhân từ từ hạ binh khí.",null,"Thủ Chung Nhân hạ vũ khí trước Ôn Trầm vừa thất thế"],
 ["nguoi_ke","Dùi rời tay ông. Từ ruột chuông có tiếng Ôn Miên gọi cha lần cuối.",null,"Ôn Trầm buông dùi. Từ lòng đồng, Ôn Miên gọi cha lần cuối."],
 ["nguoi_choi","Nàng đã kịp chào cha.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b12","Đối mặt • Tảo Bà",0,"Hải Tảo Cung",[
 ["nguoi_ke","Rong trong Hải Tảo Cung rẽ đôi, nhường chỗ cho Tảo Bà.",null,"Toàn cảnh Hải Tảo Cung và bóng Tảo Bà"],
 ["b12","Nôi của con… bà đem xuống đáy biển rồi.","hét","Tảo Bà chuẩn bị tung đòn"],
 ["nguoi_choi","Rong ướt đến tận rễ, Sét sẽ lan nhanh.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Tảo Bà"],
],{})
page("ha","b12","Sau trận • Tảo Bà",0,"Hải Tảo Cung",[
 ["nguoi_ke","Tảo Bà rũ xuống bên mớ rong nhàu.",null,"Thủ Chung Nhân hạ vũ khí trước Tảo Bà vừa thất thế"],
 ["nguoi_ke","Rong tuột dần khỏi nôi. Bên trong trống trơn.",null,"Rong rời khỏi chiếc nôi trống."],
 ["nguoi_choi","Ta mang báu vật đi… còn nôi cứ để lại.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b13","Đối mặt • Ngọc Sư",0,"Ngọc Lăng",[
 ["nguoi_ke","Ngọc Lăng hắt ra trăm vệt xanh từ một bóng Ngọc Sư.",null,"Toàn cảnh Ngọc Lăng và bóng Ngọc Sư"],
 ["b13","Thép ấy chỉ xứng mài ngọc cho ta!","hét","Ngọc Sư chuẩn bị tung đòn"],
 ["nguoi_choi","Độc thấm được theo vân ngọc chăng?","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Ngọc Sư"],
],{})
page("ha","b13","Sau trận • Ngọc Sư",0,"Ngọc Lăng",[
 ["nguoi_ke","Ngọc Sư đổ nghiêng. Muôn vệt xanh vỡ vụn.",null,"Thủ Chung Nhân hạ vũ khí trước Ngọc Sư vừa thất thế"],
 ["nguoi_ke","Ngọc vỡ mịn như cát. Trong kẽ đá, vài hạt còn lấp lánh.",null,"Lớp ngọc vỡ thành cát lấp lánh."],
 ["nguoi_choi","Gói kỹ vật này mới ra khỏi lăng được.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b14","Đối mặt • Hổ Phách Phong",1,"Mật Phong Sào",[
 ["nguoi_ke","Tổ mật đương yên chợt rền lên dưới cánh Hổ Phách Phong.",null,"Toàn cảnh Mật Phong Sào và bóng Hổ Phách Phong"],
 ["b14","Chạm tổ nữa đi. Mật vừa đủ ngập đầu mi.","hét","Hổ Phách Phong chuẩn bị tung đòn"],
 ["nguoi_choi","Lửa vừa bén sáp, cánh nó đã run.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Hổ Phách Phong"],
],{})
page("ha","b14","Sau trận • Hổ Phách Phong",1,"Mật Phong Sào",[
 ["nguoi_ke","Cánh ong chạm đất, tiếng rền cũng tắt theo.",null,"Thủ Chung Nhân hạ vũ khí trước Hổ Phách Phong vừa thất thế"],
 ["nguoi_ke","Sáp còn nóng rỏ tong tong xuống bậc đá.",null,"Sáp nóng nhỏ xuống thềm đá."],
 ["nguoi_choi","Bảo vật dính đầy mật… cứ đem ra trước.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b15","Đối mặt • Hôi Thạch Cự Nhân",2,"Tàn Hôi Quật",[
 ["nguoi_ke","Ở Tàn Hôi Quật, đống xỉ cao quá đầu người chậm chạp đứng lên.",null,"Toàn cảnh Tàn Hôi Quật và bóng Hôi Thạch Cự Nhân"],
 ["b15","Xỉ chưa nguội đâu. Thử nhúng một đốt xương xem!","hét","Hôi Thạch Cự Nhân chuẩn bị tung đòn"],
 ["nguoi_choi","Lấy Băng chặn dòng xỉ dưới chân nó.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Hôi Thạch Cự Nhân"],
],{})
page("ha","b15","Sau trận • Hôi Thạch Cự Nhân",2,"Tàn Hôi Quật",[
 ["nguoi_ke","Hôi Thạch Cự Nhân quỳ xuống, tro trùm kín hai vai.",null,"Thủ Chung Nhân hạ vũ khí trước Hôi Thạch Cự Nhân vừa thất thế"],
 ["nguoi_ke","Dòng xỉ chảy được nửa gang thì cứng lại.",null,"Dòng xỉ đông cứng dưới chân."],
 ["nguoi_choi","Ta lấy vật này, ra khỏi hang rồi tính.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b16","Đối mặt • Nhật Bức",2,"Nhật Thực Đàn",[
 ["nguoi_ke","Giữa ban ngày, Nhật Thực Đàn tối sầm dưới đôi cánh.",null,"Toàn cảnh Nhật Thực Đàn và bóng Nhật Bức"],
 ["b16","Tìm mặt trời ư? Ở sau cánh ta!","hét","Nhật Bức chuẩn bị tung đòn"],
 ["nguoi_choi","Khi nó giương hết cánh mới gọi Sét.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Nhật Bức"],
],{})
page("ha","b16","Sau trận • Nhật Bức",2,"Nhật Thực Đàn",[
 ["nguoi_ke","Nhật Bức rơi gãy cánh, bóng đen co về một góc.",null,"Thủ Chung Nhân hạ vũ khí trước Nhật Bức vừa thất thế"],
 ["nguoi_ke","Nắng xuyên qua hai chỗ rách, in xuống nền đàn.",null,"Ánh nắng lọt qua hai cánh rách."],
 ["nguoi_choi","Sáng rồi. Ta đem báu vật xuống thôi.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b17","Đối mặt • Miên Ảnh",3,"Miên Các",[
 ["nguoi_ke","Miên Các có bóng người. Lại gần, bóng vẫn xa như cũ.",null,"Toàn cảnh Miên Các và bóng Miên Ảnh"],
 ["b17","Người tìm ta… hay tìm tiếng ai trong ấy?","thì thầm","Miên Ảnh chuẩn bị tung đòn"],
 ["nguoi_choi","Có khí tụ thành hình… Độc tán được chăng?","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Miên Ảnh"],
],{})
page("ha","b17","Sau trận • Miên Ảnh",3,"Miên Các",[
 ["nguoi_ke","Thủ Chung Nhân hạ binh khí trước một bóng đang nhòa.",null,"Thủ Chung Nhân hạ vũ khí trước Miên Ảnh vừa thất thế"],
 ["nguoi_ke","Tiếng vọng vừa dứt thì bóng tan. Căn phòng vốn chẳng có người sống.",null,"Cái bóng tan đi như tiếng vọng. Trong phòng chưa từng có người sống."],
 ["nguoi_choi","Vật này còn cầm được… mang theo vậy.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b18","Đối mặt • Thủ Tháp Kiêu",null,"Vọng Âm Tháp tầng 10",[
 ["nguoi_ke","Trên bậc thứ mười, hai con mắt mở trừng trừng.",null,"Toàn cảnh Vọng Âm Tháp tầng 10 và bóng Thủ Tháp Kiêu"],
 ["b18","Chuông còn ngân, mắt ta còn mở!","hét","Thủ Tháp Kiêu chuẩn bị tung đòn"],
 ["nguoi_choi","Lửa soi thẳng mắt nó thử xem.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Thủ Tháp Kiêu"],
],{})
page("ha","b18","Sau trận • Thủ Tháp Kiêu",null,"Vọng Âm Tháp tầng 10",[
 ["nguoi_ke","Thủ Tháp Kiêu rũ cánh bên thành giếng.",null,"Thủ Chung Nhân hạ vũ khí trước Thủ Tháp Kiêu vừa thất thế"],
 ["nguoi_ke","Đôi mắt thức suốt bao canh sau cùng cũng khép.",null,"Đôi mắt khép lại."],
 ["nguoi_choi","Khắc một nét ở đây, lần sau dễ nhận.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b19","Đối mặt • Kim Chu",null,"Vọng Âm Tháp tầng 20",[
 ["nguoi_ke","Tơ giăng ngang bậc hai mươi, một đầu còn động.",null,"Toàn cảnh Vọng Âm Tháp tầng 20 và bóng Kim Chu"],
 ["b19","Bước nữa đi. Ta khâu nốt mũi này.","hét","Kim Chu chuẩn bị tung đòn"],
 ["nguoi_choi","Dùng Băng cho sợi tơ giòn đi.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Kim Chu"],
],{})
page("ha","b19","Sau trận • Kim Chu",null,"Vọng Âm Tháp tầng 20",[
 ["nguoi_ke","Kim Chu buông chân, lưới chùng xuống quá gối.",null,"Thủ Chung Nhân hạ vũ khí trước Kim Chu vừa thất thế"],
 ["nguoi_ke","Phựt! Sợi cuối cũng đứt.",null,"Sợi chỉ cuối cùng đứt phựt."],
 ["nguoi_choi","Ta rạch dấu dưới mối tơ này.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b20","Đối mặt • Cốt Vương",null,"Vọng Âm Tháp tầng 30",[
 ["nguoi_ke","Cốt Vương ngự giữa đường lên, dưới ngai toàn xương trắng.",null,"Toàn cảnh Vọng Âm Tháp tầng 30 và bóng Cốt Vương"],
 ["b20","Trước ngai xương, đầu gối ngươi cứng lắm sao?","hét","Cốt Vương chuẩn bị tung đòn"],
 ["nguoi_choi","Dẫn Sét qua những đốt xương kia.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Cốt Vương"],
],{})
page("ha","b20","Sau trận • Cốt Vương",null,"Vọng Âm Tháp tầng 30",[
 ["nguoi_ke","Cốt Vương đổ sấp dưới ngai. Chiếc mão lăn đến bậc ba mươi.",null,"Thủ Chung Nhân hạ vũ khí trước Cốt Vương vừa thất thế"],
 ["nguoi_ke","Ngai xương rã ra từng đốt.",null,"Ngai xương sụp xuống."],
 ["nguoi_choi","Mượn tạm đốt xương này khắc dấu vậy.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b21","Đối mặt • Đao Phủ",null,"Vọng Âm Tháp tầng 40",[
 ["nguoi_ke","Lưỡi đao trên bậc bốn mươi đã giơ quá đầu.",null,"Toàn cảnh Vọng Âm Tháp tầng 40 và bóng Đao Phủ"],
 ["b21","Án đã định. Cúi xuống!","hét","Đao Phủ chuẩn bị tung đòn"],
 ["nguoi_choi","Chờ y vung đao mới rắc Độc.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Đao Phủ"],
],{})
page("ha","b21","Sau trận • Đao Phủ",null,"Vọng Âm Tháp tầng 40",[
 ["nguoi_ke","Đao Phủ ngã quỵ theo thế chém hụt.",null,"Thủ Chung Nhân hạ vũ khí trước Đao Phủ vừa thất thế"],
 ["nguoi_ke","Đao lún vào đá, sống đao rung bần bật.",null,"Lưỡi đao cắm vào đá."],
 ["nguoi_choi","Ta ghi dấu cạnh vết đao.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b22","Đối mặt • Tử Quỷ",null,"Vọng Âm Tháp tầng 50",[
 ["nguoi_ke","Một làn tím cuộn lên, vừa đủ che kín nửa tháp.",null,"Toàn cảnh Vọng Âm Tháp tầng 50 và bóng Tử Quỷ"],
 ["b22","Sương tím ngọt đấy… hít sâu thêm chút nữa.","hét","Tử Quỷ chuẩn bị tung đòn"],
 ["nguoi_choi","Khói gặp Lửa sẽ tản.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Tử Quỷ"],
],{})
page("ha","b22","Sau trận • Tử Quỷ",null,"Vọng Âm Tháp tầng 50",[
 ["nguoi_ke","Tử Quỷ ngửa mặt, chẳng hít nổi một hơi.",null,"Thủ Chung Nhân hạ vũ khí trước Tử Quỷ vừa thất thế"],
 ["nguoi_ke","Sương tím rỉ ngược xuống kẽ gạch.",null,"Sương tím rút vào khe gạch."],
 ["nguoi_choi","Đi nửa đường rồi. Khắc sâu chút vậy.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b23","Đối mặt • Lôi Thú",null,"Vọng Âm Tháp tầng 60",[
 ["nguoi_ke","Tiếng chân Lôi Thú nện rền bên trên bậc sáu mươi.",null,"Toàn cảnh Vọng Âm Tháp tầng 60 và bóng Lôi Thú"],
 ["b23","Chạy đi! Sét nhớ dấu chân mi rồi.","hét","Lôi Thú chuẩn bị tung đòn"],
 ["nguoi_choi","Phủ Băng lên bậc đá xem nó bám vào đâu.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Lôi Thú"],
],{})
page("ha","b23","Sau trận • Lôi Thú",null,"Vọng Âm Tháp tầng 60",[
 ["nguoi_ke","Lôi Thú trượt dài, bốn móng cào hụt.",null,"Thủ Chung Nhân hạ vũ khí trước Lôi Thú vừa thất thế"],
 ["nguoi_ke","Dọc tay vịn, một đốm lửa chạy vụt qua.",null,"Một tia lửa chạy dọc lan can."],
 ["nguoi_choi","Trên đá còn ấm, dễ khắc hơn.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b24","Đối mặt • Hỏa Long",null,"Vọng Âm Tháp tầng 70",[
 ["nguoi_ke","Hỏa Long cuộn quanh bậc đá đã nung đỏ.",null,"Toàn cảnh Vọng Âm Tháp tầng 70 và bóng Hỏa Long"],
 ["b24","Còn mấy bậc cho ngươi đứng khi lửa bò lên?","hét","Hỏa Long chuẩn bị tung đòn"],
 ["nguoi_choi","Đợi Sét rạch ngang luồng lửa ấy.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Hỏa Long"],
],{})
page("ha","b24","Sau trận • Hỏa Long",null,"Vọng Âm Tháp tầng 70",[
 ["nguoi_ke","Hỏa Long duỗi mình lần cuối, đuôi còn vắt ngang thềm.",null,"Thủ Chung Nhân hạ vũ khí trước Hỏa Long vừa thất thế"],
 ["nguoi_ke","Sắc đỏ trên bậc đá nguội dần thành màu gạch cũ.",null,"Bậc thang đỏ lửa dần nguội."],
 ["nguoi_choi","Đủ nguội rồi. Ta lưu một dấu.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b25","Đối mặt • Phong Nhãn",null,"Vọng Âm Tháp tầng 80",[
 ["nguoi_ke","Bậc tám mươi trống trải, riêng giữa xoáy có một con mắt.",null,"Toàn cảnh Vọng Âm Tháp tầng 80 và bóng Phong Nhãn"],
 ["b25","Vào gần nữa! Giữa xoáy gió mới có nanh.","hét","Phong Nhãn chuẩn bị tung đòn"],
 ["nguoi_choi","Thả Độc ở đầu gió, nó sẽ tự cuốn vào.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Phong Nhãn"],
],{})
page("ha","b25","Sau trận • Phong Nhãn",null,"Vọng Âm Tháp tầng 80",[
 ["nguoi_ke","Phong Nhãn khép mi. Tà áo đang bay rơi thẳng xuống.",null,"Thủ Chung Nhân hạ vũ khí trước Phong Nhãn vừa thất thế"],
 ["nguoi_ke","Gió quay thêm nửa vòng thì dừng hẳn.",null,"Gió ngừng xoáy."],
 ["nguoi_choi","Giờ mới giữ tay khắc cho thẳng được.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b26","Đối mặt • Đê Thần",null,"Vọng Âm Tháp tầng 90",[
 ["nguoi_ke","Cửa đê nằm ngang trong tháp, Đê Thần choán cả ngưỡng.",null,"Toàn cảnh Vọng Âm Tháp tầng 90 và bóng Đê Thần"],
 ["b26","Bao giờ ta ngã, cửa đê mới mở!","hét","Đê Thần chuẩn bị tung đòn"],
 ["nguoi_choi","Dùng Lửa bức y rời cửa.","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Đê Thần"],
],{})
page("ha","b26","Sau trận • Đê Thần",null,"Vọng Âm Tháp tầng 90",[
 ["nguoi_ke","Đê Thần khuỵu gối ngay nơi đã thề trấn giữ.",null,"Thủ Chung Nhân hạ vũ khí trước Đê Thần vừa thất thế"],
 ["nguoi_ke","Cánh cửa nặng nhọc mở ra một khe hẹp.",null,"Cửa đê trong tháp hé mở."],
 ["nguoi_choi","Chừa dấu bên ngưỡng cho người sau.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("gap","b27","Đối mặt • Vọng Âm",null,"Vọng Âm Tháp tầng 100",[
 ["nguoi_ke","Tới đỉnh tháp, có kẻ đã đứng chờ, ngay cả dáng đứng cũng quen.",null,"Toàn cảnh Vọng Âm Tháp tầng 100 và bóng Vọng Âm"],
 ["b27","Trăm tầng rồi… ngươi còn nhận ra tiếng mình chứ?","hét","Vọng Âm chuẩn bị tung đòn"],
 ["nguoi_choi","Tiếng vang chậm mất một nhịp. Thừa lúc ấy dùng Băng!","nghĩ","Thủ Chung Nhân quan sát điểm yếu của Vọng Âm"],
],{})
page("ha","b27","Sau trận • Vọng Âm",null,"Vọng Âm Tháp tầng 100",[
 ["nguoi_ke","Vọng Âm lặng đi khi người đối diện hạ tay.",null,"Thủ Chung Nhân hạ vũ khí trước Vọng Âm vừa thất thế"],
 ["nguoi_ke","Trên đỉnh tháp có tiếng người đáp lại. Nghe kỹ, vẫn là giọng mình.",null,"Tiếng của bạn trở về từ đỉnh tháp."],
 ["nguoi_choi","Nét cuối này… giống hệt nét đầu tiên.","thì thầm","Thủ Chung Nhân nhìn lại chiến trường"],
],{})
page("chon","q24_0","Cứu Độ Phu",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Độ Phu còn bấu được mấy đầu ngón vào cọc gãy.",null,"Độ Phu bám vào cọc gãy."],
 ["nguoi_choi","Cầm bạc đi thuê đò! Cứu được lão còn có người chèo giúp dân.","nói","Thủ Chung Nhân quyết định Cứu Độ Phu"],
 ["n7","Ta ghi tên lão vào chuyến về.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[0,0]})
page("chon","q24_1","Giữ bạc cứu tế",0,"Vô Ảnh Tân",[
 ["nguoi_ke","Nước qua cằm Độ Phu, tay lão vẫn ghì mảnh cọc.",null,"Độ Phu bám vào cọc gãy."],
 ["nguoi_choi","Bạc ta giữ lại. Lão đành tự bơi vào vậy.","nói","Thủ Chung Nhân quyết định Giữ bạc cứu tế"],
 ["n7","Trong sổ còn bạc. Chỗ tên lão… ta để trống.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[0,1]})
page("chon","q28_0","Chia nước",1,"Thái Dương Thị",[
 ["nguoi_ke","Soi vào chum cuối, chỉ còn lưng chừng nước.",null,"Chiếc chum cuối cùng chỉ còn nửa nước."],
 ["nguoi_choi","Mỗi người một bát, chừa phần cho cả người đi chót.","nói","Thủ Chung Nhân quyết định Chia nước"],
 ["n15","Ta đếm đến tận cuối đoàn.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[1,0]})
page("chon","q28_1","Bán nước",1,"Thái Dương Thị",[
 ["nguoi_ke","Vệt nước trong chiếc chum độc nhất nằm đúng giữa thân chum.",null,"Chiếc chum cuối cùng chỉ còn nửa nước."],
 ["nguoi_choi","Đậy chum lại. Có bạc mới được múc.","nói","Thủ Chung Nhân quyết định Bán nước"],
 ["n15","Ta ghi cả những bát không ai mua nổi.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[1,1]})
page("chon","q32_0","Tha Tín Sứ",2,"Vân Lô",[
 ["nguoi_ke","Tín Sứ đứng đợi đã lâu, vẫn chưa nghe lời định đoạt.",null,"Tín Sứ đứng chờ phán quyết."],
 ["nguoi_choi","Huynh đi đi. Mai sau có ai hỏi, cứ kể điều mắt thấy.","nói","Thủ Chung Nhân quyết định Tha Tín Sứ"],
 ["n23","Xin để ta chép nguyên lời người làm chứng.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[2,0]})
page("chon","q32_1","Tịch thu tiền công",2,"Vân Lô",[
 ["nguoi_ke","Tới lượt định tội, Tín Sứ đứng im chịu xét.",null,"Tín Sứ đứng chờ phán quyết."],
 ["nguoi_choi","Tiền công ấy sung vào việc canh lò. Ngươi đi được rồi.","nói","Thủ Chung Nhân quyết định Tịch thu tiền công"],
 ["n23","Ta chép rõ số bạc bị thu, đến đồng cuối.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[2,1]})
page("chon","q36_0","Mở cửa đê",3,"Mạt Thế Đê",[
 ["nguoi_ke","Người chen tới chân cửa đê, hàng sau còn lẫn trong mưa.",null,"Dòng người dồn trước cửa đê."],
 ["nguoi_choi","Mở cửa phụ! Ai mất thẻ cũng cho qua.","nói","Thủ Chung Nhân quyết định Mở cửa đê"],
 ["n31","Lão phu đợi người cuối qua rồi mới khép sổ.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[3,0]})
page("chon","q36_1","Thu phí qua đê",3,"Mạt Thế Đê",[
 ["nguoi_ke","Cửa đê vẫn đóng, người dồn tới mỗi lúc một đông.",null,"Dòng người dồn trước cửa đê."],
 ["nguoi_choi","Thu tiền qua cửa. Còn phải nuôi quân giữ đê.","nói","Thủ Chung Nhân quyết định Thu phí qua đê"],
 ["n31","Xin ghi bên lề cả số người phải quay về.","thì thầm","Ký Sử Quan khép sổ"],
],{"choice":[3,1]})
page("ham","d0","Mở cửa • Hải Tảo Cung",0,"Hải Tảo Cung",[
 ["nguoi_ke","Giữa lau Lô Hoa Lâm, răng chìa lọt vừa khe đá.",null,"Ở Lô Hoa Lâm, chìa khóa khớp vào một khe đá."],
 ["nguoi_choi","Hải Tảo Cung… có thứ gì bị kéo lê qua bụi này.","thì thầm","Chìa khóa xoay trong ổ khóa"],
 ["nguoi_ke","Cuối hành lang, một mớ rong trỗi dậy theo tiếng động.",null,"Bóng Tảo Bà ở cuối hầm"],
],{})
page("ham","d1","Mở cửa • Ngọc Lăng",0,"Ngọc Lăng",[
 ["nguoi_ke","Đá Triều Khẩu mòn nhẵn, chỉ khe tra chìa còn sắc cạnh.",null,"Ở Triều Khẩu, chìa khóa khớp vào một khe đá."],
 ["nguoi_choi","Ngọc Lăng ở sau cửa. Vệt dài trên bụi còn mới.","thì thầm","Chìa khóa xoay trong ổ khóa"],
 ["nguoi_ke","Nghe ổ khóa chuyển, Ngọc Sư trở mình trong bóng ngọc.",null,"Bóng Ngọc Sư ở cuối hầm"],
],{})
page("ham","d2","Mở cửa • Mật Phong Sào",1,"Mật Phong Sào",[
 ["nguoi_ke","Tận đáy Khô Tỉnh, chìa ăn khớp với vết nứt trên vách.",null,"Ở Khô Tỉnh, chìa khóa khớp vào một khe đá."],
 ["nguoi_choi","Vết kéo lê chạy mãi vào Mật Phong Sào…","thì thầm","Chìa khóa xoay trong ổ khóa"],
 ["nguoi_ke","Từ cuối lối đi, cánh ong đáp lại một tiếng rè rè.",null,"Bóng Hổ Phách Phong ở cuối hầm"],
],{})
page("ham","d3","Mở cửa • Tàn Hôi Quật",2,"Tàn Hôi Quật",[
 ["nguoi_ke","Tro Hôi Khâu phủ kín cả ổ khóa đá, tra chìa vào mới rơi.",null,"Ở Hôi Khâu, chìa khóa khớp vào một khe đá."],
 ["nguoi_choi","Tàn Hôi Quật có người kéo vật nặng qua. Tro hằn sâu quá.","thì thầm","Chìa khóa xoay trong ổ khóa"],
 ["nguoi_ke","Đá chạm đá, vọng đến đâu gã khổng lồ thức đến đấy.",null,"Bóng Hôi Thạch Cự Nhân ở cuối hầm"],
],{})
page("ham","d4","Mở cửa • Nhật Thực Đàn",2,"Nhật Thực Đàn",[
 ["nguoi_ke","Lửa Hỏa Uyên hắt lên chiếc chìa vừa ngập trong khe.",null,"Ở Hỏa Uyên, chìa khóa khớp vào một khe đá."],
 ["nguoi_choi","Cửa Nhật Thực Đàn mở rồi… ai kéo lê thứ gì qua đây?","thì thầm","Chìa khóa xoay trong ổ khóa"],
 ["nguoi_ke","Một tiếng cạch rất khẽ cũng đủ đánh thức Nhật Bức.",null,"Bóng Nhật Bức ở cuối hầm"],
],{})
page("ham","d5","Mở cửa • Miên Các",3,"Miên Các",[
 ["nguoi_ke","Dưới Diêm Kiều, chìa xoay nửa vòng trong phiến đá.",null,"Ở Diêm Kiều, chìa khóa khớp vào một khe đá."],
 ["nguoi_choi","Bụi trong Miên Các có vết kéo dài. Tới đây thì mất.","thì thầm","Chìa khóa xoay trong ổ khóa"],
 ["nguoi_ke","Tiếng khóa lách cách tan dần. Tận cuối hành lang một chiếc bóng lay động.",null,"Bóng Miên Ảnh ở cuối hầm"],
],{})
page("thap","f10","Mốc tháp • 10",null,"Vọng Âm Tháp tầng 10",[
 ["nguoi_ke","Thủ Tháp Kiêu vừa gục, ánh đồng men theo bậc thứ mười.",null,"Sau trận với Thủ Tháp Kiêu, bậc thứ 10 sáng lên."],
 ["nguoi_choi","Mười tầng. Nhìn xuống vẫn còn thấy đáy.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Một hộc đá trượt ra, cầu thang phía trên khuất trong màu mực.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f20","Mốc tháp • 20",null,"Vọng Âm Tháp tầng 20",[
 ["nguoi_ke","Ánh tơ vụt tắt theo Kim Chu, bậc hai mươi sáng bừng.",null,"Sau trận với Kim Chu, bậc thứ 20 sáng lên."],
 ["nguoi_choi","Còn tám mươi… đừng nhìn lâu xuống giếng.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Từ vách nhô ra một ngăn nhỏ. Bên kia, thang đi vào khoảng đen.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f30","Mốc tháp • 30",null,"Vọng Âm Tháp tầng 30",[
 ["nguoi_ke","Cốt Vương đã đổ, ánh trắng bò lên bậc ba mươi.",null,"Sau trận với Cốt Vương, bậc thứ 30 sáng lên."],
 ["nguoi_choi","Ba mươi tầng rồi, tiếng chân vẫn còn vọng.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Nắp hộc đá kêu khô khốc, đường lên mất hút sau chỗ ngoặt.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f40","Mốc tháp • 40",null,"Vọng Âm Tháp tầng 40",[
 ["nguoi_ke","Khi Đao Phủ thất thế, bậc bốn mươi hắt một vầng đỏ.",null,"Sau trận với Đao Phủ, bậc thứ 40 sáng lên."],
 ["nguoi_choi","Sáu mươi tầng nữa… chân trái còn chịu được.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Một kẽ sáng tách đôi vách đá, để lộ ngăn kín dưới chân thang tối.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f50","Mốc tháp • 50",null,"Vọng Âm Tháp tầng 50",[
 ["nguoi_ke","Tử Quỷ vừa tan, bậc năm mươi hiện rõ từng thớ đá sáng.",null,"Sau trận với Tử Quỷ, bậc thứ 50 sáng lên."],
 ["nguoi_choi","Nửa tháp dưới chân ta. Sâu đến thế rồi ư?","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Ngăn đá bật ra nửa chừng. Phía trên còn những bậc thang mờ mịt.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f60","Mốc tháp • 60",null,"Vọng Âm Tháp tầng 60",[
 ["nguoi_ke","Sau lưng Lôi Thú bại trận, bậc sáu mươi lóe xanh.",null,"Sau trận với Lôi Thú, bậc thứ 60 sáng lên."],
 ["nguoi_choi","Từ đây còn bốn mươi. Đáy giếng mất rồi.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Tiếng mở hộc dội lên cầu thang, càng xa càng nhỏ.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f70","Mốc tháp • 70",null,"Vọng Âm Tháp tầng 70",[
 ["nguoi_ke","Hỏa Long nằm im, ánh lửa tụ lại trên bậc bảy mươi.",null,"Sau trận với Hỏa Long, bậc thứ 70 sáng lên."],
 ["nguoi_choi","Ba mươi tầng nữa… tiếng dưới ấy sao xa quá.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Bên đầu thang khuất sáng, một hộc đá mở toang.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f80","Mốc tháp • 80",null,"Vọng Âm Tháp tầng 80",[
 ["nguoi_ke","Phong Nhãn tan rồi, bậc tám mươi mới thôi chập chờn mà sáng hẳn.",null,"Sau trận với Phong Nhãn, bậc thứ 80 sáng lên."],
 ["nguoi_choi","Tám mươi tầng gió. Đứng yên mà áo còn lay.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Đá lùi vào vách để lộ ngăn thưởng, còn lối lên thì tối om.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f90","Mốc tháp • 90",null,"Vọng Âm Tháp tầng 90",[
 ["nguoi_ke","Đê Thần rời ngưỡng, bậc chín mươi ánh lên như có nước.",null,"Sau trận với Đê Thần, bậc thứ 90 sáng lên."],
 ["nguoi_choi","Mười tầng cuối… dưới kia còn ai nghe ta gọi không?","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Ngăn trong đá mở đánh cạch. Qua đó, cầu thang hút vào đêm.",null,"Một ngăn đá bật mở. Xa hơn, cầu thang nối vào bóng tối."],
],{})
page("thap","f100","Mốc tháp • 100",null,"Vọng Âm Tháp tầng 100",[
 ["nguoi_ke","Vọng Âm im bặt. Bậc thứ một trăm đón lấy ánh trời.",null,"Sau trận với Vọng Âm, bậc thứ 100 sáng lên."],
 ["nguoi_choi","Bên dưới trăm tầng, trên đầu ta chỉ còn trời.","nghĩ","Thủ Chung Nhân đứng nhìn xuống giếng tháp"],
 ["nguoi_ke","Trăm tiếng chuông nhập một, nắp rương cuối cùng thong thả nâng lên.",null,"Trăm tiếng chuông hòa thành một. Rương cuối mở ra."],
],{})
page("lat","q17","Lời thú nhận của Ôn Lam",2,"Vân Lô",[
 ["n0","Ta mạo chữ chị Miên, bán lối vào lò cho cha… Ôn Trầm hứa trả chị.","thì thầm","Ôn Lam mở bàn tay dính mực"],
 ["nguoi_choi","Cô nghe rõ chứ? Chị cô chỉ xin ngủ thôi.","nói","Thủ Chung Nhân chỉ khuôn đồng đang nguội"],
 ["n0","Ừ. Nhớ nhịp cuối này… Lên đê, dẫu cha van cũng cứ gõ.","nói","Ôn Lam gõ nhịp lên cổ tay Thủ Chung Nhân"],
],{})
page("ket","q23_0","Nước rút",3,"Mạt Thế Đê",[
 ["nguoi_ke","Nước rời diềm mái, từng nét tên lại hiện lên trong chuông.",null,"Tên người trở lại trong đồng. Biển rút dần khỏi mái nhà."],
 ["n0","Chị à, em nhớ giọng chị rồi. Thôi, chuông đừng gọi nữa.","thì thầm","Ôn Lam cúi đầu bên mép nước"],
 ["nguoi_ke","Sâu dưới chân đê còn một tiếng ngân chưa dứt.",null,"Dưới đê, một tiếng vọng khác vẫn còn."],
],{"difficulty":0})
page("ket","q23_1","Tiếng vọng thứ hai",3,"Mạt Thế Đê",[
 ["nguoi_ke","Tên cũ trở về trên vách đồng. Biển rút để trơ hàng ngói ướt.",null,"Tên người trở lại trong đồng. Biển rút dần khỏi mái nhà."],
 ["n0","Chị Miên, em nhớ ra rồi… Tiếng chị đâu cần mượn chuông.","thì thầm","Ôn Lam cúi đầu bên mép nước"],
 ["nguoi_ke","Vọng đến lần thứ hai, thân chuông rạn một đường dài.",null,"Sau hai lần vọng, một vết nứt chạy dọc thân chuông."],
],{"difficulty":1})
page("ket","q23_2","Ngày mưa",3,"Mạt Thế Đê",[
 ["nguoi_ke","Nét tên cuối vừa sáng thì nước cũng rời mái nhà sau chót.",null,"Tên người trở lại trong đồng. Biển rút dần khỏi mái nhà."],
 ["n0","Chị ơi… thuyền sẵn rồi. Em đưa chị đi một quãng.","thì thầm","Ôn Lam cúi đầu bên mép nước"],
 ["nguoi_ke","Lần vọng thứ ba chẻ đôi chuông, Ôn Lam thả con thuyền khắc tên chị. Suốt mười bảy năm, nay người dưới đê mới ngồi yên nghe mưa.",null,"Qua ba lần vọng, chiếc chuông cuối cùng nứt đôi. Ôn Lam khắc tên chị lên một con thuyền rồi thả đi. Lần đầu tiên sau mười bảy năm, người ta nghe tiếng mưa mà không chạy."],
],{"difficulty":2})
const comicById=Object.fromEntries(comics.map(x=>[x.id,x]))

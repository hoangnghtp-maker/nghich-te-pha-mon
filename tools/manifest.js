require('../tests/load')
const palette=[
 'xanh cổ vịt, vàng đồng và ánh trăng lạnh xuyên sương muối',
 'cam hổ phách, lam chàm và nắng xiên qua bụi cát',
 'đỏ son, tím than và lửa lò hắt sáng từ dưới',
 'tím điện, xanh thẳm và ánh sao phản chiếu trên nước lũ'
]
const bossLooks=split('trâu đúc đồng, triện chìm dưới móng|áo chài trống rỗng, lưới quấn mái chèo|cá kình mất tiếng mang chuông trong lồng ngực|Trùng Hậu bọc giáp cát, càng giữ bản dập|kỵ sĩ bịt mắt với giáo dài|nữ vương đội miện cát và lụa|thợ đúc vai cháy, kìm và đe|chó giữ lò ba hàm răng, miệng ngậm thư|giám lò mang mặt nạ thép và khuôn chuông|rồng biển quấn cọc đê|người cầm sổ xác và dây đếm|người cha già mặc quan phục, siết dùi chuông, đau đớn|mụ già quấn rong và vỏ ốc|sư tử bằng ngọc nứt|ong khổng lồ có cánh hổ phách|người đá xỉ nóng chảy|dơi lửa dang cánh che mặt trời|bóng cô gái trong sương đồng|cú mắt lửa khoác áo canh tháp|nhện chân kim khâu|bộ xương đội vương miện|người trùm đầu vác đại đao|quỷ hai sừng thạch anh tím|dã thú bờm điện|rồng lửa sải cánh|con mắt giữa xoáy gió|thần mang đê đá trên vai|linh thể hợp từ những vòng sóng âm')
const motifs=split('lưỡi đôi đan chéo|sóng âm từ miệng chiến binh|giáp ghép lớp|tinh thể băng sáu nhánh|lưỡi lửa cuộn|tia điện chẻ nhánh|linh hồn trồi khỏi đất|ấn chú rạn nứt|xương trắng sắc nhọn|tia nắng xuyên mây|quầng sáng che chắn|búa trừng phạt|mũi tên xé gió|mũi giáo tẩm độc|bẫy và dấu chân thú')
const gcd=(a,b)=>b?gcd(b,a%b):a
const {styleBible,looks}=require('./style')
const style=styleBible(bossLooks,palette)
function entry({type,x,path}){
 const {id,name}=x,n=Number(id.slice(1)),kind=x.motif||type==='ui'?'':id[0]
 let m,den,floor,subject=name,group='Dùng chung',act=null
 if(kind==='m')m=x
 if(kind==='n')m=maps[x.act*5]
 if(kind==='e')m=maps.find(v=>v.z&&v.mobs.includes(id))
 if(kind==='b'){
  m=maps.find(v=>v.boss===id)
  den=dungeons.find(d=>d.boss===id)
  if(n>=18)floor=(n-17)*10
 }
 if(kind==='q')m=maps[x.m]
 if(kind==='d')den=x
 if(kind==='f')floor=n
 if(kind==='u')den=dungeons.find(d=>d.reward===id)
 if(kind==='v'&&n>=7&&n<=11)m=maps[Math.min(3,n-7)*5+4]
 if(den)m=maps[quests[den.key].m]
 if(m){act=Math.min(3,m.act+1);group='Vùng '+region(m.act)+' • '+m.name+(den?' • '+den.name:'')}
 else if(floor)group='Tháp thử luyện • Tầng '+(Math.floor((floor-1)/10)*10+1)+'–'+Math.ceil(floor/10)*10
 else group+=' • '+({classes:'Nghề',skills:'Kỹ năng và đặc tính',items:'Vật phẩm',events:'Sự kiện',ui:'Giao diện'})[type]
 let [width,height]=({backgrounds:[1920,1080],events:[1920,1080],classes:[512,768],npcs:[512,768],items:[128,128],skills:[96,96],ui:[x.width,x.height]})[type]||[768,768]
 let transparent=!['events','backgrounds'].includes(type)
 if(x.motif)subject+=', '+x.motif+(x.id.endsWith('_lung')?' '+looks[x.id.slice(0,-5)]:'')
 if(kind==='m')subject+=', '+(x.z?'đường mòn dẫn đến '+x.point:'thị trấn có chợ và lò rèn quanh '+x.point)+', tiền cảnh có đá khắc tên, xa là Khai Môn Đài'
 if(kind==='d')subject+=', cửa hầm bí mật khắc ba dấu gỗ, nước và lửa, bóng của '+foes[x.boss].name+' bên rương'
 if(kind==='f')subject+=', cầu thang xoắn quanh quả chuông nứt, '+(n%10?'hành lang có '+(n%7+1)+' đèn đồng, vòm đá cao':'đấu trường của '+foes[floorData(n,1).mobs[0]].name)
 if(kind==='n')subject+=', '+x.job+', '+x.look+', nét mặt gợi câu nói “'+x.voice+'”, cầm dụng cụ nghề nghiệp, góc ba phần tư'
 if(kind==='c')subject+=', chiến binh mang '+x.fav.map(i=>types[i]).join(' và ')+', dáng sẵn sàng chiến đấu, phục sức theo '+trees.slice(n*3,n*3+3).join(', ')
 if(type==='bosses'||type==='monsters')subject+=', '+(x.boss?bossLooks[n]:families[x.f]+', tư thế '+ai[x.brain].toLowerCase())+', dấu hiệu kháng '+elements[x.res]+' trên thân, toàn thân, viền sáng tách bóng'
 if(kind==='k')subject+=', '+classes[Math.floor(n/27)].name+', nhánh '+x.tree+', '+motifs[Math.floor(n/9)]+', hiệu ứng '+x.mode+', '+(n%9+1)+' điểm sáng'
 if(kind==='t')subject+=', huy hiệu tượng trưng cho '+stats[x.up]+', một vết khuyết biểu thị mất '+stats[x.down]
 if(type==='items'&&!x.motif){
  let b=x.base?baseOf({id:x.base}):x
  subject+=', '+(kind==='s'?'huy hiệu bốn mảnh ghép bằng đồng':kind==='g'?'đá quý cắt cạnh phản sáng':kind==='r'?'phiến đá khắc ấn có rãnh sáng':types[b.t]+(b.tier!=null?', bậc '+(b.tier+1):'') )
  subject+=', đặt chéo nhẹ, chất liệu rõ, nét viền sắc, một vật duy nhất'
 }
 if(kind==='q')subject+=', '+x.text+' Người giao việc là '+npcs.find(a=>a.id===x.npc).name
 if(kind==='v')subject+=', '+(n===6?bible.origin:n===11?bible.ending:m?bible.acts[m.act][2]:split('dân tránh lũ ôm túi bạc|nước xanh phun lên từ bia|bóng địch giữa lau|gai đồng dưới nền sập|ba biểu tượng gỗ nước lửa|nắp rương bật mở dưới vải dầu')[n]||'bậc đá xoáy quanh chuông')
 if(type==='ui')subject+=', sắt rèn, da chạm vân sóng, viền vàng cổ mảnh, để trống hoàn toàn phần giữa'
 if(looks[id])subject+=". "+looks[id]
 const color=palette[m?.act??(Number.isFinite(n)?n%4:0)]
 const description=subject+'. '+(m?'Bối cảnh '+m.name+'. ':floor?'Bên trong Tháp thử luyện. ':'Thế giới Nghịch Tế Phá Môn. ')+'Sơn dầu dark fantasy, màu bão hòa, '+color+'. '+(transparent?'Nền trong suốt, không cắt mép.':'Bố cục ngang nhiều lớp, trọng tâm ở giữa để cắt dọc trên điện thoại.')+' Không chữ.'
 const g=gcd(width,height)
 return {type,id,name,act,region:m?.name||null,group,path:path+'.png',width,height,ratio:width/g+':'+height/g,transparent,description}
}
const rows=Object.values(artIndex).map(entry).sort((a,b)=>a.group.localeCompare(b.group,'vi',{numeric:true})||a.type.localeCompare(b.type))
function markdown(list){
 let md='# Danh mục ảnh Nghịch Tế Phá Môn\n\n'+list.length+' ảnh. Có thể thay đuôi .png bằng .webp hoặc .jpg. Dùng PNG hoặc WebP cho nền trong suốt.\n',group
 for(const r of list){
  if(group!==r.group){
   group=r.group
   md+='\n## '+group+'\n\n| Loại | ID | Tên | Tệp | Kích thước | Mô tả |\n|---|---|---|---|---|---|\n'
  }
  md+='| '+[r.type,r.id,r.name,r.path,r.width+'×'+r.height+' • '+r.ratio,r.description].join(' | ')+' |\n'
 }
 return md
}
if(require.main===module){
 fs.writeFileSync('STYLE_BIBLE.md',style)
 fs.writeFileSync('ASSET_MANIFEST.json',JSON.stringify(rows,null,2)+'\n')
 fs.writeFileSync('ASSET_MANIFEST.md',markdown(rows))
 console.log('Đã xuất '+rows.length+' ảnh.')
}
module.exports={rows,markdown,style}

// Chín tháp truyện: mỗi tháp một môi trường, quái riêng theo môi trường, ba toán canh rồi mới tới trùm.
const TW=Object.freeze({
 guards:3,      // số toán canh phải hạ trước khi gặp trùm tháp
 perCore:.03,   // mỗi tháp đã phá làm máu và công của tháp chưa phá tăng thêm
 wait:10,       // số trận phải đánh thêm (ở đâu cũng được) trước khi vào lại tháp đã quét
 chest:2,       // vàng trong hòm cuối tháp, tính theo số trận (hạ từ 3 để tháp chỉ lời hơn đi săn khoảng 20–25%)
 jackpot:1,     // phần nghìn rơi báu vật Tinh Không mỗi lần quét xong tháp
 cycle:20,      // cứ sau số trận này, tháp có hòm thưởng gấp đôi đổi sang tháp khác
 near:5         // ưu tiên món đồ tháp không cao hơn ta quá số cấp này
})
// [môi trường, các họ quái (chỉ số trong families), câu tả khi đứng trước tháp]
const towerEnv=[
 ['Bãi bùn ven sông',[2,1],'Bãi bùn Thiết Miêu Than lổn nhổn neo sắt gãy, nước sông liếm tới tận chân tháp. Bầy sói và quỷ sừng chạy thành đàn trên bãi.'],
 ['Đầm lầy',[0,3],'Nước đầm đen và hôi. Xác trôi và bọ cạp độc nằm lẫn dưới lớp bùn quanh tháp.'],
 ['Cửa sông',[6,5],'Sông đổ ra biển ở đây, sóng đánh vào chân tháp. Giao long và tinh linh nước bơi vòng quanh, chờ người xuống thuyền.'],
 ['Giếng khô',[5,0],'Gió cát cuộn thành một màn bụi đục quanh miệng giếng cạn, ta không thấy nổi mũi giày mình. Trong bụi có tiếng chân kéo lê.'],
 ['Đèo cát',[3,2],'Đường đèo hẹp giữa những cột đá đỏ. Bọ cạp bám trên vách đá, sói nằm phục sau các tảng đá.'],
 ['Sa mạc',[7,3],'Cát nóng bỏng chân. Những bộ giáp sắt không người đứng canh giữa các cồn cát, dọc bậc đá dẫn lên điện.'],
 ['Lò rèn',[1,5],'Lò trong xưởng vẫn đỏ rực, xỉ sắt chảy thành rãnh dưới chân. Quỷ sừng lội qua dòng xỉ nóng như lội suối.'],
 ['Địa cung ngập nước',[5,6],'Nước dưới đê rỉ vào từng gian mộ, lạnh buốt tới xương. Bóng giao long lượn dưới mặt nước đen.'],
 ['Đài cổng',[4,7],'Lính Liệp Hồn Đường đóng chốt quanh chân đài. Chúng đã bỏ loài người, theo Dị Quân để đổi lấy sức mạnh.']
]
const towers=coreQuests.map((q,i)=>{
 const m=maps[quests[q].m],row=Math.min(9,Math.floor(+m.mobs[0].slice(1)/8))
 return {i,q,m:m.i,env:towerEnv[i][0],text:towerEnv[i][2],mobs:towerEnv[i][1].map(f=>'e'+(row*8+f))}
})
const towerByMap=Object.fromEntries(towers.map(t=>[t.m,t]))
// --- Đồ tháp: mỗi món chỉ rơi một lần. Ba nhóm: quần áo 6 món, trang sức 3 món, vũ khí 2 món theo nghề. ---
types[20]='Quần';types[21]='Áo choàng'
const towerBases=[],towerSets=[]
function towerBase(name,t,tier,slot,like,pic){
 const old=like??bases[tier*16+t]
 const b={...old,id:'i'+bases.length,name,t,tier,slot,lv:1+tier*5,req:7+tier*3,grade:0,imp:old.imp?old.imp:[],eventOnly:true,tower:true,art:old.id,pic}
 bases.push(b);towerBases.push(b);return b.id
}
function towerSet(name,group,parts,bonus,flavor,build,c=null){
 const s={id:'s'+sets.length,name,parts,bonus:{},flavor,build,tower:group,c}
 for(const [k,mods] of Object.entries(bonus))s.bonus[k]={mods}
 sets.push(s);setById[s.id]=s;towerSets.push(s)
 shelves[1][1].push(...parts.map(id=>({id:s.id+'_'+id,name:s.name+' • '+bases[+id.slice(1)].name})))
}
const towerClothes=(tier,pic)=>[towerBase('Mũ',9,tier,2),towerBase('Áo giáp',8,tier,1),towerBase('Áo choàng',21,tier,10,bases[tier*16+8],'thap_choang_'+pic),
 towerBase('Giáp tay',12,tier,5),towerBase('Quần',20,tier,9,bases[tier*16+11],'thap_quan_'+pic),towerBase('Giày',11,tier,4)]
const towerJewels=tier=>[towerBase('Nhẫn trái',13,tier,6),towerBase('Nhẫn phải',13,tier,6),towerBase('Vòng cổ',14,tier,7)]
towerSet('Du Mục','quần áo',towerClothes(1,'du_muc'),{2:[[34,8]],4:[[42,12],[1,6]],6:[[41,12],[34,12]]},
 'Dân chăn ngựa trên thảo nguyên may bộ đồ da này để cưỡi ngựa cả ngày mà không mỏi.','Hợp người mới đi tháp, cần thêm máu, giáp và một ít sát thương.')
towerSet('Trấn Lâm','quần áo',towerClothes(2,'tran_lam'),{2:[[42,12]],4:[[34,15],[12,10]],6:[[23,10],[33,8],[34,10]]},
 'Đội giữ rừng bện vỏ cây với lá đồng thành bộ giáp này. Nó nặng nhưng rất khó chém thủng.','Hợp người đánh lâu, muốn nhiều máu, kháng bốn hệ và chặn được đòn.')
towerSet('Viêm Băng','quần áo',towerClothes(3,'viem_bang'),{2:[[35,20]],4:[[41,12],[37,10]],6:[[38,25],[32,6],[41,10]]},
 'Bộ đồ được nung trong dung nham rồi vùi xuống băng. Mặc vào thấy nửa người nóng, nửa người lạnh.','Hợp người hay dùng chiêu và nối chuỗi, muốn nhiều năng lượng và sát thương.')
towerSet('Vụ Ảnh','trang sức',towerJewels(1),{2:[[32,5]],3:[[41,10],[6,15]]},
 'Ba món bạc này mờ như phủ sương. Người đeo nó đi trong sương mù không bị lạc.','Hợp người muốn thêm chí mạng, sát thương và tỉ lệ rơi đồ.')
towerSet('Phản Thành','trang sức',towerJewels(3),{2:[[4,2]],3:[[41,15],[12,10]]},
 'Ba món này lấy từ tay một kẻ đã bỏ loài người để theo quỷ. Trên mặt nhẫn vẫn còn dấu của thành cũ.','Hợp người muốn hút máu khi đánh, thêm sát thương và kháng bốn hệ.')
// Vũ khí và món tay trái theo nghề: [loại vũ khí, loại tay trái].
const towerArms=[[1,10],[5,17],[5,18],[0,10],[6,19]]
for(const [c,[w,o]] of towerArms.entries()){
 const side=o===10?bases[3*16+10]:bases.find(b=>b.t===o&&b.tier===3)
 towerSet('Phá Tháp','vũ khí',[towerBase(types[w],w,3,0),towerBase(o===10?'Khiên':side.name,o,3,3,side)],{2:[[41,15],[32,5]]},
  'Thợ rèn đúc cặp này từ mảnh vỡ của chính tòa tháp. Cầm đủ cả hai thì đánh quái trong tháp rất ngọt tay.','Hợp '+classes[c].name+'. Cầm đủ hai món thì thêm sát thương và chí mạng.',c)
}
towerSet('Hải Sa','quần áo',towerClothes(4,'hai_sa'),{2:[[5,2]],4:[[34,15],[4,2]],6:[[41,15],[32,6],[6,20]]},
 'Dân đi biển dệt bộ đồ này bằng sợi rong phơi trên cát nóng. Nó nhẹ, mau khô và không bị muối ăn mòn.','Hợp người đánh nhanh, muốn hút máu, hút năng lượng, thêm chí mạng và tỉ lệ rơi đồ.')
// Báu vật Tinh Không: mạnh nhất Mùa 1, tỉ lệ rơi rất nhỏ khi quét xong tháp.
const towerRelics=[]
for(const [name,t,like,plus,flavor,pic] of [
 ['Tinh Không Giới',13,bases[3*16+13],[[41,25],[34,20],[32,8]],'Mặt nhẫn đen như trời đêm, bên trong có những chấm sáng chuyển động chậm.','thap_tk_gioi'],
 ['Tinh Không Liên',14,bases[3*16+14],[[35,40],[38,30],[12,15]],'Sợi dây chuyền lạnh như nước giếng. Đeo vào, ta nghe tim mình đập chậm lại.','thap_tk_lien'],
 ['Tinh Không Bào',21,bases[3*16+8],[[34,30],[42,30],[12,20]],'Tấm áo choàng nhẹ như không có gì. Dao chém vào nó trượt đi như chém vào nước.','thap_tk_bao']
]){
 const base=towerBase(t===21?'Áo choàng':types[t]==='Giới Chỉ'?'Nhẫn':'Vòng cổ',t,3,t===21?10:t===13?6:7,like)
 const relicPic=pic
 const u={id:'u'+uniques.length,name,base,flavor,plus,bonus:20,when:-1,reward:-1,rule:plus.map(([stat,value])=>modNames[stat]+' +'+value).join(' • '),pic:relicPic}
 uniques.push(u);towerRelics.push(u);shelves[0][1].push(u)
}
// --- Đồ tay trái theo nghề bù cho cấp 11 và 21: trước đây pháp khí, tế khí và ống tên nhảy thẳng từ cấp 1 lên 16 rồi 31. ---
// Nối sau cùng để không đổi id cũ. Mỗi món viết riêng; hình tạm dùng lại hình món cùng loại gần cấp nhất (art).
const offhandMore=[
 {t:17,tier:2,stat:3,w:1,h:2,like:0,name:'Trúc Phong Linh',desc:'Chiếc chuông gió làm từ mấy ống trúc già buộc dây gai. Gió thổi qua thì các ống gõ vào nhau.',imp:[[35,10],[29,5]]},   // bể năng lượng, sét
 {t:17,tier:4,stat:3,w:1,h:2,like:1,name:'Hỏa Sa Bình',desc:'Chiếc bình gốm nhỏ đựng cát lấy từ miệng núi lửa. Cầm lâu thì lòng bàn tay ấm lên.',imp:[[35,14],[27,8]]},                // bể năng lượng, lửa
 {t:18,tier:2,stat:3,w:1,h:2,like:4,name:'Xà Cốt Hoàn',desc:'Chiếc vòng xâu từ các đốt xương sống rắn hổ. Thầy cúng vùng đầm lầy đeo nó khi làm lễ.',imp:[[30,5],[4,1],[34,4]]},      // độc, hút máu, máu
 {t:18,tier:4,stat:3,w:1,h:2,like:5,name:'Hắc Đào Hồn Bình',desc:'Chiếc bình sành đen, miệng bịt vải đỏ. Người ta dùng nó đựng tro của những kẻ chết trận.',imp:[[35,10],[30,8],[5,1]]}, // bể, độc, hút năng lượng
 {t:19,tier:2,stat:1,w:1,h:3,like:8,name:'Lang Bì Tiễn Nang',desc:'Chiếc bao tên may từ da sói thảo nguyên. Mũi tên bên trong có đầu sắt mài ba cạnh.',imp:[[31,6],[32,2]]},           // công vật lý, chí mạng
 {t:19,tier:4,stat:1,w:1,h:3,like:9,name:'Thiết Mộc Tiễn Đồng',desc:'Ống tên đục từ gỗ lim nên rất nặng tay. Mũi tên đầu thép trong ống dài hơn tên thường một gang.',imp:[[31,9],[14,4]]} // công, xuyên kháng
].map(({like,...b})=>{
 const x={...b,id:'i'+bases.length,slot:3,grade:Math.floor(b.tier/BT.tiers),lv:1+b.tier*5,req:7+b.tier*3,build:b.t===19?0:1,art:bases[firstOffhand+like].id}
 bases.push(x);basesByTier[b.tier].push(x);return x
})

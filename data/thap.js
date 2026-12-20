// Chín tháp truyện: mỗi tháp một môi trường, quái riêng theo môi trường, ba toán canh rồi mới tới trùm.
const TW=Object.freeze({
 guards:3,      // số toán canh phải hạ trước khi gặp trùm tháp
 perCore:.03,   // mỗi tháp đã phá làm máu và công của tháp chưa phá tăng thêm
 wait:10,       // số trận phải đánh thêm (ở đâu cũng được) trước khi vào lại tháp đã quét
 chest:3,       // vàng trong hòm cuối tháp, tính theo số trận
 jackpot:1,     // phần nghìn rơi báu vật Tinh Không mỗi lần quét xong tháp
 cycle:20,      // cứ sau số trận này, tháp có hòm thưởng gấp đôi đổi sang tháp khác
 near:5         // ưu tiên món đồ tháp không cao hơn ta quá số cấp này
})
// [môi trường, các họ quái (chỉ số trong families), câu tả khi đứng trước tháp]
const towerEnv=[
 ['Thảo nguyên',[2,1],'Cỏ ở đây cao ngang ngực. Bầy sói và quỷ sừng chạy thành đàn quanh chân tháp.'],
 ['Đầm lầy',[0,3],'Nước đầm đen và hôi. Xác trôi và bọ cạp độc nằm lẫn dưới lớp bùn quanh tháp.'],
 ['Biển',[6,5],'Sóng đánh vào chân tháp. Giao long và tinh linh nước bơi vòng quanh, chờ người xuống thuyền.'],
 ['Sương mù',[5,0],'Sương dày tới mức ta không thấy mũi giày của mình. Trong sương có tiếng chân kéo lê.'],
 ['Rừng rậm',[3,2],'Cây che kín trời. Bọ cạp bám trên thân cây, sói nằm phục dưới các bụi rậm.'],
 ['Sa mạc',[7,3],'Cát nóng bỏng chân. Những bộ giáp sắt không người đứng canh giữa các cồn cát.'],
 ['Dung nham',[1,5],'Đá dưới chân đỏ rực. Quỷ sừng lội qua dòng dung nham như lội suối.'],
 ['Băng tuyết',[5,6],'Hơi thở của ta đóng thành sương. Mặt nước quanh tháp đã đông cứng, bên dưới có bóng giao long.'],
 ['Thành thị',[4,7],'Đây từng là phố của người. Những kẻ sống trong này đã bỏ loài người, theo quỷ để đổi lấy sức mạnh.']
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

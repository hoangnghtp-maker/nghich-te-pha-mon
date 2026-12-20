// Đơn vị thời gian là giây hoạt động. Điểm tích lũy theo phần trăm phút.
const NT=Object.freeze({
 minute:60,base:100,perCore:8,floor:20,death:5,step:10,perStep:.005,maxPower:.60,maxDrop:.30,
 // Mốc đề xuất cho điều kiện trong lore. Bậc địch tính cả độ khó.
 high:12,highFloor:50,critical:.1,soloCores:3,traces:3,roll:.25,mobile:['b1','b5','b9','b13'],
 // Độ dài nhiệm vụ, chiến lợi phẩm và xác suất.
 minTrip:3,maxTrip:6,wound:.25,penalty:.30,rare:.15,need:3,rewardGold:12,
 // Chỉ số đồng hành, năng lượng, kỹ năng, chia sát thương.
 hp:65,hpLevel:9,armor:3,mana:30,regen:3,cost:12,attack:.4,skill:1.5,focus:.03,
 healAt:.35,heal:.55,levelXP:60,levelStep:20,cap:60,tripXP:40,
 // Sứ giả thật và thử thách.
 escortTurns:3,escortLives:2,trialSize:[1,2,3,1],xpPerLevel:2,gateLevel:60,gateHp:1.05,gateAtk:1.05,challengeMin:10,trialTurns:[12,16,20,10],
 bloodCost:.05,barrier:.45,counter:.5,spirit:.6,redirect:.12
})
const coreQuests=[2,4,5,8,10,11,17,22,23]
const freeBosses=['b6','b7','b9','b12','b13']
const allies=[[0,4],[2,0],[3,3],[5,2]]
const secretNames=['Đoạn Mạch','Huyết Giáp','Dẫn Linh','Chiết Quang']
const ntTasks=seq(12,i=>({id:'q'+(40+i),i:40+i,side:i!==1,name:ntText.tasks['q'+(40+i)]?.name??pendingText,text:ntText.tasks['q'+(40+i)]?.desc??pendingText}))
const region=a=>['I','II','III','III'][a]
const secretStart=skills.length
const secretRoles=['Đơn mục tiêu','Diện rộng','Sinh tồn','Khống chế','Nội tại','Tuyệt kỹ']
// Mã hiệu ứng, năng lượng, số lượt phải đợi, hệ số công ở cấp 1 và 20.
const secretKit=[
 [['cut',5,0,1.7,4.7],['burn',10,2,1.6,4.6],['siphon',8,5,0,0],['seal',9,5,1.4,3.8],['fracture',0,0,0,0],['silence',22,12,1.9,4.9]],
 [['leech',4,0,1.8,4.9],['nova',8,2,1.8,5],['shell',6,6,0,0],['bleed',8,4,1.6,4],['rage',0,0,0,0],['debt',24,13,0,0]],
 [['raise',6,0,1.7,4.6],['burst',10,2,1.55,4.45],['offering',7,5,0,0],['bind',8,4,1.4,3.9],['ward',0,0,0,0],['giant',22,11,1.6,4.6]],
 [['ray',5,0,1.8,4.9],['split',10,2,1.65,4.7],['step',7,5,0,0],['decoy',9,4,1.4,3.8],['focus',0,0,0,0],['mirror',20,10,0,0]]
]
for(const [h,kit] of secretKit.entries())for(const [j,[effect,cost,cd,min,max]] of kit.entries()){
 const i=skills.length
 skills.push({i,id:'an_'+h+'_'+j,tree:secretNames[h],name:ntText.skills['an_'+h+'_'+j]?.name??pendingText,description:ntText.skills['an_'+h+'_'+j]?.desc??pendingText,level:[1,2,4,6,9,12][j],
  secret:h,role:secretRoles[j],mode:secretRoles[j],passive:j===4,all:j===1||['silence','giant'].includes(effect),
  el:-1,effect,cost,cd,min,max,cap:['focus','mirror'].includes(effect)?1:20})
}
// Nhóm cũ có NPC, bản đồ và tranh riêng. Nhóm hệ thống xử lý theo hành động.
const campaignQuests=quests.slice()
quests.push(...ntTasks)
const ntHooks=Object.fromEntries([
 'chon_dong_hanh','gap_su_gia','ha_su_gia','nhan_q41','tra_q41',
 ...seq(8,i=>['nhan_q'+(42+i),'tra_q'+(42+i)]).flat(),
 'roll_trung','roll_truot','chon_merge','chon_doi_class',
 ...['di','ve','bi_thuong','chet','hoi_sinh'].map(k=>'dong_hanh_'+k)
].map(id=>[id,dialogueById[id]?.title??pendingText]))

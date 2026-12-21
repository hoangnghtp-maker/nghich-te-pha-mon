function log(s,color='#ffe1ad'){p.log.unshift([s,color]);p.log.length=Math.min(60,p.log.length)}
function create(c,name,traits,hc=false){
p={c,name,traits,hc,lv:1,xp:0,ap:0,kp:1,tp:0,stats:classes[c].base.slice(),learn:{},map:0,way:[0],portal:null,quests:quests.map(()=>0),choices:[],keys:[],gold:180,bag:[{id:'g0'},{id:'r0'}],box:[],eq:{0:make(bases[classes[c].fav[0]])},belt:[3,3,3,3],scroll:4,bombs:3,merc:null,diff:0,unlock:0,cycle:0,floor:0,best:0,seed:roll(99999),log:[],fight:null,room:0,den:null,scene:null,dead:false,clear:[],kills:0}
p.mastery={}
historyFor(p);seasonInit(p);initNT(p,true);for(const id of openingIds)trigger('hoi0',dialogueById[id].trigger.id)
factionInit(p,false);factionLock()
enterAct(0);trigger("nghe",classes[c].id);refresh();rest();log(bible.origin);log(bible.acts[0][1]);return p
}
function rest(){let s=calc();p.hp=s.hp;p.mp=s.mp;p.sp=s.sp;if(p.merc?.hp>0)p.merc.hp=mercMax()}
function mercMax(){return Math.ceil((65+p.lv*9+Object.values(p.merc.eq).reduce((n,x)=>n+10+baseOf(x).tier*4+x.r*4,0))*(p.c===1?HO_PHAP.life:1))}
function needed(){return 70+p.lv*24+Math.round(1*Math.max(0,p.lv-10)**2)}
function xp(n){if(p.lv===60)return
p.xp+=n
while(p.xp>=needed()&&p.lv<60){p.xp-=needed();p.lv++;p.kp++;p.ap+=5;rest();log('Lên cấp '+p.lv+' • Nhận 5 điểm chỉ số và 1 điểm kỹ năng.','#fff461');sound('level')}
if(p.lv===60)p.xp=0}
function available(q){return q.pre===null||p.quests[q.pre]===3}
function mark(task){for(let q of quests)if(p.quests[q.i]===1&&q.m===p.map&&q.task===task){p.quests[q.i]=2;log('Hoàn tất • '+q.name+' • Về gặp '+npcs.find(n=>n.id===q.npc).name,'#8effad')}}
function quest(i,ch){
if(i>=40)return
let q=quests[i],a=q.a
if(p.realm||p.fight||p.den!==null||p.map!==a*5||!available(q))return
if(!p.quests[i]){
 if(!canGo(q.m))return
 p.quests[i]=q.task==='rương'&&chestOpened(q.m)?2:1
 discover(q.npc);trigger("nhan",q.id);log(q.name);return
}
if(p.quests[i]!==2)return
if(q.side&&i%4===0&&ch==null){p.pendingChoice=i;return}
p.quests[i]=3;trigger("tra",q.id);if(i===17)trigger("lat",q.id);if(i===23){p.quests[41]=1;ntEvent('nhan_q41');trigger("noi","hoi4_ket")}xp(q.xp*(p.diff+1));p.gold+=q.gold;p.tp++;log(q.text)
if(q.side){p.ap+=2;foundItem({id:pick(gems).id})
if(i%4===0){p.choices[a]=ch;trigger("chon",q.id+"_"+ch);if(ch)p.gold+=fights(6,maps[q.m].level);else p.stats[a]+=4}}
else{
p.kp++;foundItem(loot(3,50))
let d=dungeons.find(d=>d.key===i)
if(d){p.keys.push(d.i);log('Nhận chìa khóa '+d.name+' • Mở bằng bản đồ.')}
if(i%6===5){
if(a<3)p.scene=7+a;log(bible.acts[a][2])
if(a<3){p.way.push(a*5+5);log(bible.acts[a+1][1])}
}}
}
function restart(diff,plus=false){
if(!inTown()||!p.nt.closed||diff>p.unlock||plus&&!p.plus)return
if(plus){p.cycle++;p.plus=false}
if(!p.starts)p.starts=[]
const id=p.cycle+'-'+diff
p.nt.closed=false
if(!p.starts.includes(id)){p.gold+=150*complete(2)+80*complete(5);p.starts.push(id)}
delete p.lead
Object.assign(p,{diff,at:"trạm",map:0,way:[0],clear:[],quests:[...campaignQuests.map(()=>0),...p.quests.slice(40)],keys:[],choices:[],ending:false,portal:null,scene:null,den:null,room:0,acts:[],queue:[]});p.nt.guard=null;p.quests[41]=0;enterAct(0);rest();log(bible.acts[0][1])
}
function canGo(i){let m=maps[i];return p.way.includes(i)||m.z&&p.way.includes(i-m.z)&&(m.z===1||p.quests[m.act*6+[0,0,1,2,4][m.z]]===3)}
function travel(i){
if(p.fight||p.realm||!canGo(i))return
if(p.at==='đường'||p.den!==null)walk()
p.at='trạm'
p.den=null;p.room=0;p.map=i;if(!p.way.includes(i))p.way.push(i)
let m=maps[i];enterAct(m.act);factionLock();log(m.name+' • '+(m.z?'Cỏ rạp theo gió, để lộ dấu chân đi về phía '+m.point+'.':bible.acts[m.act][1]))
}
function portal(){if(p.fight||p.realm)return;if(p.at==='đường'||p.den!==null)walk();if(maps[p.map].z){p.portal=p.map;travel(p.map-maps[p.map].z)}else if(p.portal!==null)travel(p.portal)}
function chestOpened(map=p.map){return !!p.opened?.includes(map)}
function explore(chest){
let m=maps[p.map]
if(chest&&chestOpened())return log('Hòm đã mở, chỉ còn lớp vải dầu.')
if(p.sp<3)return log('Cạn sức. Mau về trấn nghỉ.')
p.at='đường';p.sp-=3;mark(chest?'rương':'tìm')
if(chest){(p.opened??=[]).push(p.map);extraDrop(false,true);foundItem(loot(m.level+3));foundItem({id:pick([...gems,...runes]).id});p.scene=5;log('Chốt đồng kêu tách. Vén lớp vải dầu lên, sáp niêm vẫn đỏ.');return}
p.scene=roll(3)
if(!p.scene&&p.aided?.includes(p.map))p.scene=1
if(!p.scene)(p.aided??=[]).push(p.map)
if(!p.scene){log('Một người chạy lũ níu tay áo ta, dúi túi bạc vào tay rồi trỏ về con đường tắc nghẽn.');p.gold+=25}
else if(p.scene===1){const hurt=p.hp<calc().hp;rest();log(hurt?'Nước suối ngấm qua lớp băng. Gỡ vải ra đã thấy liền da.':'Ta vốc nước rửa mặt rồi ngồi nghỉ dưới bóng cây.')}
else{log('Sau gáy có tiếng giẫm lá khô. Sậy tách đôi!');field(false)}
}
function bloodText(){return 'Huyết Tế '+Math.floor(blood())+' • Máu và công địch +'+Number((danger()*100).toFixed(1))+'%'}
function die(){
 if(p.dead||loss)return
 const defeat=p.fight
 const factionOutcome=factionDefeat(defeat)
 if(factionOutcome===false)return
 if(!p.nt.closed){
  p.nt.blood+=NT.death*NT.base*NT.minute
  ntRemember()
 }
 rollback(factionOutcome)
 if(!p.dead&&defeat?.report)shareReport(defeat)
}
function room(choice){
let d=dungeons[p.den]
if(p.room===0)start([pick(maps[p.map].mobs)],'phòng')
else if(p.room===1){if(choice)p.hp=Math.max(1,p.hp-Math.ceil(calc().hp*.22));else p.sp=Math.max(0,p.sp-15);p.room++;p.scene=4;log('Ba dấu khắc từ từ hửng sáng. '+d.riddle)}
else if(p.room===2){if(choice===d.answer){p.room++;p.scene=5;log('Đá nghiến trên nền, hé lộ rương giữa phòng. Dấu niêm chưa vỡ.')}else{p.hp=Math.max(1,p.hp-10);log('Vừa đáp sai một tiếng, gai đồng đã rạch ngang tay.')}}else if(p.room===3){extraDrop(false,true);foundItem(loot(20,100));p.room++}
else start([d.boss],'hầm',Math.max(maps[p.map].level,1+d.key*.7))}
function canLearn(i){
 return !p.fight&&Number.isInteger(i)&&allowedSkill(i)&&p.kp>0&&p.lv>=skills[i].level&&(p.learn[i]||0)<(skills[i].cap||20)&&masteryReady(i)
}
function learn(i){
 if(!canLearn(i))return
 p.kp--
 p.learn[i]=(p.learn[i]||0)+1
 delete p.mastery[i]
 if(p.learn[i]===1&&!skills[i].passive&&p.loadout.length<skillSlots)slotSkill(i)
}
function slotSkill(i,slot=p.loadout.length){
 if(p.fight||!Number.isInteger(slot)||slot<0||slot>p.loadout.length||slot>=skillSlots)return
 const ids=p.loadout.slice()
 if(i==null)ids.splice(slot,1)
 else{
  if(!allowedSkill(i)||skills[i].passive||!p.learn[i])return
  const old=ids.indexOf(i)
  if(old>=0)ids[old]=ids[slot]
  ids[slot]=i
 }
 setLoadout(ids)
}
function refundSkill(i){
 if(!atBell()||!allowedSkill(i)||!p.learn[i])return
 if(fusionOf(i)&&p.learn[i]===1)return
 delete p.mastery[i]
 if(fusionOf(i)){p.kp+=p.learn[i]-1;p.learn[i]=1}
 else{p.kp+=p.learn[i];delete p.learn[i]}
 setLoadout(p.loadout)
 const s=calc()
 p.hp=Math.min(p.hp,s.hp);p.mp=Math.min(p.mp,s.mp)
}
function train(i){let t=traits[i];if(p.tp&&traitGate(t)&&(!t.parent||p.traits.includes(t.parent))&&!p.traits.includes(i)){p.tp--;p.traits.push(i)}}

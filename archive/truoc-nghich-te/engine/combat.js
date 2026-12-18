let sound=()=>{},float=()=>{}
function enemy(id,L,aff=''){
let e=foes[id],max=Math.ceil((22+L*10+L*L*.24)*(e.boss?3.4:aff==='Cường tráng'?2:aff?1.42:1)*(1+.12*p.cycle))
return {id,max,hp:max,aff,atk:Math.ceil((3+L*1.65)*(e.boss?1.6:1)*(1+p.cycle*.12)),fx:{},phase:1,warn:false}
}
function start(ids,kind,l=maps[p.map].level){
p.battles++
if(maps[p.map].z||p.realm)p.at='đường'
let L=Math.ceil(l)+(kind==='tháp'?0:p.diff*18),elite=kind==='săn'&&roll(4)===0
p.fight={kind,L,turn:0,target:0,fx:{},cd:{},pet:0,guard:0,es:ids.map((id,i)=>enemy(id,L,elite&&!i?pick(['Nhanh','Cường tráng','Nguyền băng']):''))}
for(let id of ids){discover(id);if(foes[id].boss&&!['giới','cày','tối thượng'].includes(kind))trigger("gap",id)}
for(const [i,x] of p.fight.es.entries()){
 if(kind==='giới')x.atk=Math.ceil(x.atk*(.63+.026*p.realm.token.tier)*(ids.length===4?.8:1))
 if(law(3)&&i<2&&!foes[x.id].boss){x.grade='Tinh anh';x.atk=Math.ceil(x.atk*1.15);x.max=Math.ceil(x.max*1.35)}
 if(law(5))x.max=Math.ceil(x.max*1.25)
 if(kind==='tối thượng'){x.max*=2;x.atk=Math.ceil(x.atk*1.2)}
 x.hp=x.max
}
let e=foes[ids[0]]
let leader=p.fight.es[0]
leader.grade=leader.grade||(elite?pick(['Tinh anh','Độc tôn']):'')
if(leader.grade==='Độc tôn'){leader.max=leader.hp=Math.ceil(leader.max*1.3);leader.atk=Math.ceil(leader.atk*1.15)}
log((elite?leader.grade+' • ':'')+['Đất mồ ẩm sực lên mùi tanh.','Lửa diêm sinh bò sát gấu áo.','Cành khô rụng rào rào theo tiếng gầm.','Từng đốt giáp cọ nhau nghe rợn cả răng.','Chưa thấy mặt đã nghe tiếng rút đao.','Một quầng sáng đốt lóa mắt người.','Vảy cứng quệt vào đá tóe lửa.','Xương vụn rơi lạo xạo dưới bánh răng.'][e.f]+' '+e.name+' chặn đường.','#ffb375')
}
function field(boss){let m=maps[p.map]
if(p.realm||p.fight||!m.z)return
if(boss&&foes[m.boss]?.role==='truyện'){
 if(p.clear.includes(p.map)||p.quests[m.act*6+5]!==1)return
 if(p.at!=='trước'){p.at='trước';return}
}
start(boss?[m.boss]:seq(roll(4)?1:2+roll(2),()=>pick(m.mobs)),boss?'trùm':'săn')}
function tower(){if(p.floor<100){let f=floorData(p.floor+1,p.seed);start(f.mobs,'tháp',f.level)}}
function victory(){
let f=p.fight,b=f.es.some(x=>foes[x.id].boss),L=f.L
for(let x of f.es)if(foes[x.id].boss){addOnce(p.slain,x.id);if(!['giới','cày','tối thượng'].includes(f.kind))trigger("ha",x.id)}
p.fight=null;p.kills+=f.es.length;log('Binh khí hạ xuống, dư âm chuông cũng xa dần.','#9affbd')
p.gold+=15+L*4+(b?40:0);xp((30+L*7)*(b?2:1)+f.es.length*6)
foundItem(loot(foes[f.es[0].id].tc,(p.realm?Math.floor((currentRealm().mult-1)*45):0)+(b?140:f.es[0].grade==='Độc tôn'?115:f.es[0].aff?90:0)))
if(b||!roll(3))foundItem({id:pick([...gems,...runes]).id})
if(!roll(3))p.scroll++
if(f.kind==='tháp'){p.floor++;p.best=Math.max(p.floor,p.best);if(p.floor%10===0){trigger("thap","f"+p.floor);p.tp++;p.gold+=p.floor*10;foundItem(unique(pick(uniques.slice(0,60))))}}
else if(f.kind==='hầm'){foundItem(unique(uniques.find(x=>x.id===dungeons[p.den].reward)));p.den=null;p.room=0}
else if(f.kind==='phòng'){p.room++;p.scene=3}
else if(!['giới','cày','tối thượng'].includes(f.kind)){mark(f.kind);if(b&&!p.clear.includes(p.map))p.clear.push(p.map)}
bonusVictory(f,b);sound('loot')
}
function potion(i){
if(!p.belt[i])return false
let s=calc();p.belt[i]--
if(i===0||i===2)p.hp=Math.min(s.hp,p.hp+Math.ceil(s.hp*.55))
if(i===1||i===2)p.mp=Math.min(s.mp,p.mp+Math.ceil(s.mp*.6))
if(i===3){p.sp=s.sp;if(p.fight)p.fight.fx={}}
return true
}
function tick(fx){for(let k in fx)if(--fx[k]<=0)delete fx[k]}
function turn(action='hit',i){
let f=p.fight
if(!f){if(action==='pot')potion(i);return}
let s=calc(),L=f.L,E=f.es,e=E[f.target],k=action==='skill'?skills[i]:null,rank=p.learn[i]||0,fx=f.fx,guard=false
if(action==='run'){if(p.sp>=5){p.sp-=5;p.fight=null;return log('Bạn thoát thân.')}return log('Cần 5 thể lực. Dùng thuốc ô 4 hoặc thủ thế.')}
if(action!=='guard'&&action!=='pot'&&(fx['choáng']||fx['đóng băng']))log('Tê cứng, mất lượt.')
else if(action==='pot'){if(!potion(i))return}
else if(action==='bomb'){if(!p.bombs)return;p.bombs--;E.forEach(x=>x.hp-=25+p.lv*5);log('Bom đồng nổ tung.')}
else if(action==='guard'){guard=true;p.sp+=10;p.mp+=8;log('Thu mình sau vũ khí.')}
else{
if(k){
if(!rank||p.mp<k.cost||f.cd[i])return log('Thiếu năng lượng hoặc đang hồi chiêu.')
p.mp-=k.cost;f.cd[i]=k.cd+1
let v=3+Math.floor(rank/4)+i%3
if(k.mode==='triệu hồi'){f.pet=rank*3+s.atk*.55+i%9;fx[k.mode]=v}
if(['hào quang','hộ thể'].includes(k.mode))fx[k.mode]=v
if(k.mode==='hồi phục')p.hp+=s.atk+rank*3
}else p.mp+=4
sound('hit')
for(let x of k?.all?E:[e]){
if(x.hp<=0)continue
let m=foes[x.id],hit=clamp(110*s.ar/(s.ar+L*5+10)+(k?12:0),25,97)
if(roll(100)>=hit){log('Đánh hụt.');continue}
let crit=roll(100)<s.crit,deadly=roll(100)<8,el=k?.el??-1
let dmg=Math.ceil(s.atk*(k?1.22+rank*.12+(i%9)*.11+(p.learn[k.syn]||0)*.05:1)*(crit?1.65:1)*(deadly?2:1)*(x.fx['nguyền']?1.4:1)*(fx['hào quang']?1.3:1)*(el===m.weak?1.5:el===m.res?.65:1))
x.hp-=dmg;p.hp+=Math.floor(dmg*s.life/100);p.mp+=Math.floor(dmg*s.mana/100)
float(dmg,crit);log((k?k.name:'Đòn thường')+' −'+dmg+(crit?' chí mạng':'')+(deadly?' hiểm':'')+(el===m.weak?' • trúng điểm yếu':''),'#ffdb61')
if(k&&!['triệu hồi','hồi phục','hộ thể','hào quang'].includes(k.mode)&&(!['đóng băng','choáng'].includes(k.mode)||roll(100)<(m.boss?24:65)))x.fx[k.mode]=['đóng băng','choáng'].includes(k.mode)?1:3
}
}
f.turn++;tick(f.cd)
if(fx['triệu hồi'])e.hp-=Math.ceil(f.pet)
if(p.merc?.hp>0)e.hp-=5+p.lv*2+Object.values(p.merc.eq).reduce((n,x)=>n+2+baseOf(x).tier+x.r,0)
p.hp=Math.min(s.hp,p.hp+s.regen);p.mp=Math.min(s.mp,p.mp+2);p.sp=Math.min(s.sp,p.sp+1)
for(let key of ['độc','cháy'])if(fx[key])p.hp-=2+L
tick(fx)
for(let x of E.slice()){
let m=foes[x.id],stun=x.fx['choáng']||x.fx['đóng băng']
for(let key of ['cháy','độc','chảy máu'])if(x.fx[key])x.hp-=Math.ceil(s.atk*.36)
tick(x.fx);if(x.hp<=0){x.warn=false;continue}if(stun)continue
if(law(4))x.hp=Math.min(x.max,x.hp+Math.ceil(x.max*.01))
if(law(0)&&f.turn%3===0)p.hp-=Math.ceil(x.atk*(guard?.04:.23))
x.phase=m.boss?(x.hp<x.max*.33?3:x.hp<x.max*.68?2:1):1
let big=x.warn,brain=m.boss?(m.brain+x.phase-1)%5:m.brain,ally=E.find(y=>y!==x&&y.hp>0&&y.hp<y.max)
if(m.boss&&!big&&f.turn%(5-x.phase)===0){x.warn=true;log('Đỏ rực rồi! Lượt sau mau thủ thế.','#ff5353');continue}
x.warn=false
if(m.boss&&x.phase===3&&!big&&brain===4&&!ally){brain=1;fx['nguyền']=2}
if(!big&&brain===4&&ally){ally.hp=Math.min(ally.max,ally.hp+2*x.atk);log('Địch chữa thương cho đồng đội.');continue}
if(!big&&brain===3&&E.length<4&&f.turn%3===1){E.push(enemy('e'+m.f,L));log('Địch gọi viện binh.');continue}
if(!big&&brain===5&&f.turn===1){log('Thân địch căng phồng, sắp nổ! Thủ thế!');continue}
let el=brain===1||big?m.res:-1,boom=brain===5
if(boom)x.hp=0
if(!big&&!boom&&(roll(100)<s.block||roll(100)>clamp(115*(60+L*6)/(60+L*6+s.def)+(brain===2?15:0),35,95))){log('Né hoặc chặn thành công.');continue}
let dmg=Math.ceil(x.atk*(big?2.8:boom?2:x.aff==='Nhanh'?1.5:1)*(guard?.18:1)*(fx['hộ thể']||fx['hào quang']?.62:1)*(fx['nguyền']?1.35:1)*(el<0?1:1-s.res[el]/100))
if(p.merc?.hp>0&&!big&&roll(3)===0){p.merc.hp=Math.max(0,p.merc.hp-dmg);log('Lính nhận thay '+dmg+' sát thương.')}
else{p.hp-=dmg;log(m.name+' gây '+dmg+' sát thương.','#ff8774');sound('hurt')
if(!guard&&(x.aff==='Nguyền băng'||roll(100)<18)){let k=x.aff==='Nguyền băng'?'đóng băng':['cháy','đóng băng','choáng','độc','nguyền'][m.f%5];fx[k]=['choáng','đóng băng'].includes(k)?1:2}}
}
for(let x of Object.values(p.eq))if(x.dur&&roll(5)===0&&!--x.dur)log(x.name+' đã hỏng!')
if(p.hp<=0)return die()
if(!E.some(x=>x.hp>0))return victory()
if(e.hp<=0)f.target=E.findIndex(x=>x.hp>0)
}

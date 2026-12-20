// Chiêu mở chỉ hỗ trợ chiêu cao hơn cùng nhánh. Mỗi lần mở thế dùng được một lần.
const skillLinks=[
 {from:0,to:[1,6],tag:'Truy Kích',text:'Nhát đầu chắc trúng.',first:true},
 {from:9,to:[10,11],tag:'Dư Âm',text:'Gỡ độc và cháy, hồi 4% máu.',clean:true,heal:4},
 {from:19,to:[23,24],tag:'Bất Động',text:'Chắn đòn thêm 1 lượt.',ward:1},
 {from:27,to:[28,35],tag:'Ngưng Sương',text:'Làm chậm mục tiêu trúng đòn 2 lượt.',slow:2},
 {from:36,to:[37,44],tag:'Tàn Viêm',text:'Chặn hồi máu 2 lượt khi đánh trúng.',wound:2},
 {from:45,to:[47,51],tag:'Tích Điện',text:'Giảm 1 lượt hồi chiêu.',cd:1},
 {from:54,to:[55,62],tag:'Quần Linh',text:'Vật triệu hồi ở lại thêm 2 lượt.',pet:2},
 {from:63,to:[64,71],tag:'Ám Nhãn',text:'Đòn trúng làm địch suy yếu 2 lượt.',weak:2},
 {from:72,to:[73,75],tag:'Tủy Giáp',text:'Chắn đòn 1 lượt ngay khi dùng.',ward:1},
 {from:81,to:[82,89],tag:'Hồi Quang',text:'Hồi thêm 5% máu.',heal:5},
 {from:91,to:[93,97],tag:'Gia Hộ',text:'Hào quang kéo dài thêm 1 lượt.',aura:1},
 {from:99,to:[100,101],tag:'Định Tội',text:'Khi đánh trúng, ngắt chiêu đang gồng nếu địch không kháng khóa.',cut:true},
 {from:108,to:[109,110],tag:'Tỏa Mục',text:'Mọi mũi tên chắc trúng.',sure:true},
 {from:117,to:[118,122],tag:'Hồi Khí',text:'Hồi 8% năng lượng.',mana:8},
 {from:127,to:[128,134],tag:'Hợp Liệp',text:'Thú ở lại thêm 1 lượt, hồi 4% năng lượng.',pet:1,mana:4}
]
function linkReady(f,i){
 const link=f?.link
 if(link&&link.until>=f.turn)return skillLinks.find(l=>l.from===link.from&&l.to.includes(i))
}
function openLink(f,k){
 const l=skillLinks.find(l=>l.from===k.i)
 if(l&&l.to.some(equippedSkill))f.link={from:k.i,until:f.turn+2}
}
function useLink(f,l,s){
 delete f.link
 if(l.heal)p.hp=Math.min(s.hp,p.hp+Math.ceil(s.hp*l.heal/100))
 if(l.mana)p.mp=Math.min(s.mp,p.mp+Math.ceil(s.mp*l.mana/100))
 if(l.clean){delete f.fx['độc'];delete f.fx['cháy']}
 if(l.ward)f.guardWard=(f.guardWard||0)+l.ward
 if(l.aura)f.fx['hào quang']=(f.fx['hào quang']||0)+l.aura
 if(l.pet)f.fx['triệu hồi']+=l.pet
 log(l.tag+' • '+l.text,'#9affbd')
}
function linkHit(l,x){
 if(l.slow)x.fx['chậm']=Math.max(x.fx['chậm']||0,l.slow)
 if(l.wound)x.fx.wound=Math.max(x.fx.wound||0,l.wound)
 if(l.weak)x.fx.weaken=Math.max(x.fx.weaken||0,l.weak)
 if(l.cut&&x.tell&&tryLock(x,1))x.tell=null
}

const fusionLevel=12,fusionRank=5
const fusionForms=[
 {title:'Đoạn',text:'Đòn trúng ngắt chiêu đang gồng nếu địch không kháng khóa.'},
 {title:'Huyết',text:'Cú trúng đầu hồi 8% sát thương, tối đa 6% máu.'},
 {title:'Linh',text:'Gọi một linh thể đánh 22% công mỗi lượt trong 3 lượt.'},
 {title:'Ảnh',text:'Thêm một lần xét né 25% trước mỗi đòn thường trong lượt.'}
]
function fusionOf(i,v=p){
 const b=v.nt.record.branch
 return b?.fusion?.i===i?b.fusion:null
}
function skillName(i){
 const b=p.nt.record.branch
 return (fusionOf(i)?fusionForms[b.h].title+' · ':'')+skills[i].name
}
function fusionSource(v=p){
 const r=v.nt.record
 if(r.branch)return r.branch.replace||r.branch.fusion?null:r.branch.h
 return r.pending
}
function validFusionBase(i,c){
 const k=skills[i]
 return Number.isInteger(i)&&Math.floor(i/27)===c&&!!k?.pow&&!k.retired&&!k.passive
}
function canFuse(i){
 return fusionSource()!=null&&atBell()&&p.lv>=fusionLevel&&validFusionBase(i,p.c)&&p.learn[i]>=fusionRank
}
function fusionRefund(i){
 const hidden=Object.keys(p.learn).filter(j=>skills[j].secret!=null).reduce((n,j)=>n+p.learn[j],0)
 // Song song đã tặng một bậc, kể cả khi người chơi đã hoàn bậc đó tại cọc.
 return p.learn[i]+hidden-Number(!!p.nt.record.branch)
}
function fuseSkill(i){
 if(!canFuse(i))return
 const r=p.nt.record,h=fusionSource(),refund=fusionRefund(i)
 for(const key of Object.keys(p.learn))if(skills[key].secret!=null){delete p.learn[key];delete p.mastery[key]}
 r.branch={h,replace:false,fusion:{i}};r.pending=null
 delete p.mastery[i]
 p.learn[i]=1;p.kp+=refund
 setLoadout([i,...p.loadout])
 const s=calc()
 p.hp=Math.min(p.hp,s.hp);p.mp=Math.min(p.mp,s.mp)
 log(skillName(i)+' • Hợp chiêu thành công. Hoàn '+refund+' điểm.','#ffdb61')
}
function masteryNeed(rank){return 10+4*(rank-1)}
function masteryReady(i){
 const n=p.learn[i]
 return !n||(p.mastery[i]||0)>=masteryNeed(n)
}
function masteryText(i){
 const n=p.learn[i]
 return n>=(skills[i].cap||20)?'Tối đa':(p.mastery[i]||0)+'/'+masteryNeed(n)+' EXP'
}
function practice(i,f){
 const n=p.learn[i]
 if(!n||n>=(skills[i].cap||20)||masteryReady(i))return
 const gain=f.es.some(x=>foes[x.id].boss)?20:10,before=p.mastery[i]||0
 p.mastery[i]=Math.min(masteryNeed(n),before+gain)
 if(!skills[i].passive)f.practice='+'+(p.mastery[i]-before)+' EXP · '+skillName(i)
 if(masteryReady(i))log('Kinh nghiệm chiêu '+skillName(i)+' • Đủ điểm lên bậc '+(n+1),'#9affbd')
}
function practicePassives(f){
 for(const key in p.learn){
  const k=skills[key]
  if(!k.passive||!skillGear(k)||!allowedSkill(k.i))continue
  const triggered=k.secret!=null?f.trigger.hidden:k.mods?f.trigger[k.mods[0][0]]:f.trigger[k.hook[0]]
  if(triggered)practice(k.i,f)
 }
}
function fusionPower(k,r){
 return fusionOf(k.i) ? .8+.02*(r-1) : 1
}
function fusionHit(f,x,dmg,s){
 const h=p.nt.record.branch.h
 if(h===0&&x.tell&&tryLock(x,1))x.tell=null
 if(h===1)p.hp=Math.min(s.hp,p.hp+Math.min(Math.ceil(s.hp*.06),Math.ceil(dmg*.08)))
 if(h===2){const z=arc(f,p);z.souls=1;z.atk=s.atk;z.time.souls=3}
 if(h===3){const z=arc(f,p);z.time.glint=1;z.glint=.25}
}

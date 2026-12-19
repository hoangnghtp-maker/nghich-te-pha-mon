// Bot dùng chung cho tests/difficulty.js. Ba bot cùng cấp, cùng số món, cùng bậc đồ; chỉ khác cách chọn dòng và cách đánh.
require('./load')
const hiddenBase=[4,0,2,1]
const mainStat=c=>[0,3,3,0,1][c]
const className=c9=>c9<5?classes[c9].name:secretNames[c9-5]
// Dòng thuộc tính tốt nhất của một phía cho một chỉ số ở bậc g.
function affixFor(stat,g,side){return affixes.find(a=>a.stat===stat&&a.side===side&&(a.i<8||a.grade===g))}
function gear(slot,c,L,pre,suf,group){
 // Tay phải: vũ khí một tay quen dùng (Xạ Thủ: cung). Tay trái: Cuồng Chiến cầm rìu thứ hai (song thủ), Xạ Thủ cầm ống tên, ba lớp còn lại cầm khiên.
 const tier=clamp(Math.floor((L-1)/5),0,11),g=Math.floor(tier/BT.tiers),t=slot?slot===8?16:slot===3&&c===0?1:slot+7:[1,5,5,0,6][c]
 let b=t<16?bases[tier*16+t]:bases[192+tier]
 if(slot===3&&c===4)b=bases.slice(firstOffhand).filter(v=>v.t===19&&v.tier<=tier).pop()
 if(group!=null&&!(slot===3&&c===4)){const v=[0,1].find(v=>(t+v*3)%6===group);if(v!=null)b=bases[+craftedOf(t,g,v).slice(1)]}
 const x=make(b,2)
 x.mods=x.mods.map(()=>0);x.known=true
 for(const [stat,side] of [[pre,0],[suf,1]]){
  const a=affixFor(stat,g,side)
  if(a)x.mods[a.i]=modMin(a,b,2)+Math.floor((a.max-a.min)/2)
 }
 return x
}
// plan: 9 phần tử [tiền tố, hậu tố, nhóm nền]
function dress(c,L,plan){p.eq={};plan.forEach(([pre,suf,group],slot)=>p.eq[slot]=gear(slot,c,L,pre,suf,group))}
function setup(c9,L,diff,plan,gearLevel=L){
 const c=c9<5?c9:hiddenBase[c9-5]
 create(c,'Bot',[0,4,6]);p.scene=null;p.queue=[];p.diff=diff;p.lv=L
 let ap=5*(L-1);const m=mainStat(c)
 p.stats[m]+=Math.floor(ap*.45);p.stats[2]+=Math.floor(ap*.35);p.stats[3]+=ap-Math.floor(ap*.45)-Math.floor(ap*.35)
 p.kp=L+2
 if(c9>=5){const h=c9-5;p.nt.record.branch={h,replace:true};p.learn={};p.hot=secretStart+h*6}
 const mine=combos.filter(x=>!x.relic&&(c9<5?x.cls===c9:x.secret===c9-5)).sort((a,b)=>a.seq.length-b.seq.length)
 const want=id=>{const k=skills[id];if(k.pre!=null&&!p.learn[k.pre])want(k.pre);if(!p.learn[id]&&p.kp&&p.lv>=k.level)learn(id)}
 for(const x of mine)if(x.seq.every(i=>skills[i].level<=L))for(const i of x.seq)want(i)
 // Điểm còn lại: dồn vào các kỹ năng đã học, mạnh nhất trước.
 for(let guard=0;p.kp&&guard<400;guard++){
  const own=Object.keys(p.learn).map(Number).filter(i=>p.learn[i]<20&&!skills[i].passive).sort((a,b)=>b-a)
  if(!own.length){const first=c9<5?c*27:secretStart+(c9-5)*6;learn(first);if(!p.learn[first])break;continue}
  const before=p.kp;learn(own[guard%Math.min(3,own.length)]);if(p.kp===before&&own.every(i=>{const b=p.kp;learn(i);return p.kp===b}))break
 }
 p.belt=[4,4,4,4];p.bombs=0;p.merc=null
 dress(c,gearLevel,plan)
 rest()
 return c
}
// Kỹ năng gây sát thương mạnh nhất đang dùng được.
function usable(i,f,s){const k=skills[i];return !k.passive&&p.learn[i]&&!f.cd[i]&&p.mp>=manaCost(k,f,s)&&(k.secret==null||arcReady(p,f,k))&&(!k.dual||s.dual)}
function power(i){const k=skills[i];return k.secret!=null?scaleRank(k.min,k.max,Math.min(20,p.learn[i])):skillPower(k,p.learn[i])}
function strongest(f,s,filter=()=>true){
 const own=Object.keys(p.learn).map(Number).filter(i=>usable(i,f,s)&&power(i)>0&&filter(skills[i]))
 return own.sort((a,b)=>power(b)-power(a))[0]
}
// NGU: chỉ spam đòn mạnh nhất. Không thủ, không ngắt, không combo có chủ đích, không dùng bình.
function dumb(f){
 const s=calc()
 const i=strongest(f,s,k=>!(comboAfter(f,s,k)?.at>0))
 return i!=null?turn('skill',i):turn()
}
// KHÔN: chỉ dùng thông tin giao diện đã hiện (incoming, trạng thái, máu), không biết trước số ngẫu nhiên.
function smart(f){
 const s=calc(),E=f.es,alive=E.filter(x=>x.hp>0)
 // Dọn quái con (hộ vệ hồi máu, kẻ chữa trị) trước.
 const add=E.findIndex(x=>x.hp>0&&x.healer!=null),healer=E.findIndex(x=>x.hp>0&&!foes[x.id].boss&&foes[x.id].brain===4&&alive.length>1)
 const lowest=E.reduce((b,x,i)=>x.hp>0&&(b<0||x.hp<E[b].hp)?i:b,-1)
 f.target=add>=0?add:healer>=0?healer:E[f.target]?.hp>0&&foes[E[f.target].id].boss?f.target:lowest
 const x=E[f.target],m=foes[x.id]
 const tells=alive.flatMap(y=>incoming(y,f).map(id=>[id,y]))
 const has=id=>tells.find(t=>t[0]===id)
 const potOK=i=>p.belt[i]&&f.pots<BB.potFight
 const seal=(y)=>{if(p.mp>=sealCost(s)){f.target=E.indexOf(y);turn('seal',foes[y.id].weak);return true}return false}
 const need=Math.max(0,...alive.map(y=>incoming(y,f).includes('drain')?drainNeed(y,s):0))
 // 1. Đòn chí tử báo trước: thủ.
 if(has('heavy')||has('stack')&&has('stack')[1].stacks||has('boom')||has('frenzyBurst')&&(tells.length>1||shedChance(s,f)<.6)||has('bulwarkBlast')&&has('bulwarkBlast')[1].bulwark>s.atk*4*(1+s.mods[M.combo]/100*BB.bulwarkCombo))return turn('guard')
 if(has('bulwark'))return turn('guard')
 if(has('blast')){if(seal(has('blast')[1]))return;return turn('guard')}
 // 2. Khiên hệ: phá bằng ấn.
 const sh=alive.find(y=>y.shield);if(sh&&seal(sh))return
 // 3. Hơi thở: thuốc kháng rồi thủ.
 if(has('breath')){if(!f.flask&&potOK(3)&&s.res[foes[has('breath')[1].id].res]<60)return turn('pot',3);return turn('guard')}
 // 4. Hút sinh lực: gây vết thương trước, không được thì thủ.
 if(has('heal')){const y=has('heal')[1];if(!y.fx.wound&&seal(y))return;if(!y.fx.wound)return turn('guard')}
 // 5. Hút năng lượng: giữ đủ năng lượng.
 if(need&&p.mp<need){if(potOK(1)&&p.mp+s.mp*.6>=need)return turn('pot',1);return turn('guard')}
 // 6. Phản kích: không đánh.
 if(has('reflect')){
  if(p.hp<s.hp*.6&&potOK(0))return turn('pot',0)
  return turn('guard')
 }
 // 7. Máu thấp: uống.
 if(p.hp<s.hp*.45&&potOK(0))return turn('pot',0)
 if(p.hp<s.hp*.3&&!potOK(0)&&alive.some(y=>y.atk>p.hp))return turn('guard')
 // Địch miễn hệ mà mình có chiêu hệ đó: ấn điểm yếu cho lộ hệ trước.
 const mine=Object.keys(p.learn).filter(i=>!skills[i].passive),imm=!x.fx.bare&&((m.immune||x.elite?.includes('Miễn hệ'))?mine.some(i=>skills[i].el===m.res):foes[x.id].boss&&mine.filter(i=>skills[i].el===m.res).length*2>mine.length)
 if(imm&&!comboView(f,s).some(v=>v.on)&&p.mp-sealCost(s)>=need&&seal(x))return
 // 8. Combo: tiếp chuỗi đang chạy, không thì mở chuỗi dài nhất đủ năng lượng (trừ phần phải giữ).
 const view=comboView(f,s),budget=p.mp-need
 const going=view.filter(v=>v.on).sort((a,b)=>b.seq.length-a.seq.length)[0]
 if(going&&usable(going.next,f,s)&&going.cost<=budget)return turn('skill',going.next)
 const open=view.filter(v=>!v.on&&usable(v.seq[0],f,s)&&v.seq.every(i=>(f.cd[i]||0)<=1)&&totalCost(v,s)<=budget).sort((a,b)=>b.seq.length-a.seq.length)[0]
 if(open&&!going)return turn('skill',open.seq[0])
 // Địch miễn hệ và chưa lộ hệ: không phí chiêu cùng hệ; dùng ấn điểm yếu hoặc đòn thường.
 const immune=(m.immune||x.elite?.includes('Miễn hệ'))&&!x.fx.bare
 const i=strongest(f,s,k=>manaCost(k,f,s)<=budget&&!(immune&&k.el===m.res))
 if(i!=null)return turn('skill',i)
 if(immune&&p.mp-sealCost(s)>=need&&p.mp>=sealCost(s))return turn('seal',m.weak)
 return turn()
}
function totalCost(v,s){return v.seq.reduce((n,i,j)=>n+Math.ceil(s.mpBase*skillShare(skills[i])*(1+BB.comboCost[j])*(1-clamp(s.mods[M.cost],-50,BB.costCap)/100)),0)}
// Chạy một trận tới khi xong. Trả về {win, turns}.
function play(bot,limit=150){
 let turns=0
 const before=p.fight
 while(p.fight===before&&before&&!p.dead&&turns<limit){bot(before);turns++;p.log.length=0;fxq.length=0;p.queue.length=0}
 return {win:p.fight!==before&&!lost,turns}
}
let lost=false
// Đấu trường mô phỏng: thua thì chỉ ghi nhận, không nạp lại bản lưu. Phép thử luồng (flow.js) không gọi hàm này nên giữ die() thật.
function arena(){die=()=>{lost=true;p.fight=null}}
// Trước mỗi trận bot về thị trấn sửa đồ (độ bền đầy) như người chơi thật; nếu không, đồ mòn dần làm lệch kết quả giữa các lượt.
function fresh(){lost=false;for(const x of Object.values(p.eq))if(x&&x.dur!=null)x.dur=x.maxDur??40}
// Cách chọn đồ. NGU: mọi món đều dồn sát thương. KHÔN: theo kiểu kiểm tra của trùm (đọc trong Bách Khoa).
function plans(){
 const dmg=[32,41,0],dmg2=[22,41,0]
 const ngu=seq(9,i=>i%2?dmg2:dmg)
 const resLine=el=>el%2?[34,9+el-1,3]:[8+el,41,3]
 const build={
  base:[dmg,dmg2,[34,41,2],dmg,[34,35,2],dmg2,[36,41,1],[12,41,3],dmg],
  res:m=>[dmg,resLine(m.res),resLine(m.res),resLine(m.res),resLine(m.weak),resLine(m.weak),resLine(m.res),[12,41,3],dmg2],
  sustain:()=>[dmg,[34,4,5],[34,4,5],[34,4,5],[34,4,5],[34,33,2],dmg2,[34,33,2],dmg],
  burst:()=>[[38,41,0],[38,41,0],[34,41,2],[38,41,0],dmg,[34,41,2],dmg2,[36,41,1],dmg],
  mana:()=>[dmg,[36,35,1],[36,35,1],[36,35,1],[34,35,1],dmg2,[34,41,2],dmg,dmg2],
  tempo:()=>[dmg,dmg2,[34,41,2],dmg,dmg2,[34,41,2],dmg,dmg2,[34,41,2]]
 }
 return {ngu,build}
}
module.exports={arena,plans,setup,dress,dumb,smart,play,fresh,className,hiddenBase,mainStat,gear}

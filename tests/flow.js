// Dùng chung cho các phép thử LUỒNG (simulate, playcheck, balance-nt): chúng kiểm tra đường đi của trò chơi
// (nhiệm vụ, lưu/nạp, hầm, tháp, Giới, đồng hành), KHÔNG đo độ khó. Độ khó do tests/difficulty.js đo với địch nguyên bản.
// Vì vậy ở đây địch bị làm yếu (EASE) và người thử đánh bằng bot KHÔN, để một lượt chạy dài không bị ngắt bởi một trận thua.
const B=require('./bots')
const EASE={hp:+process.env.EASE_HP||.3,atk:+process.env.EASE_ATK||.4}
// Cơ chế tính theo % máu người chơi cũng nhẹ đi cùng tỉ lệ, chỉ trong tiến trình của phép thử luồng: các mảng theo bậc và hệ số dốc đầu game.
for(const k of ['heavy','maim','reflect','siphon','blast','backlash','drain'])BB[k].forEach((v,i)=>BB[k][i]=v*EASE.atk)
BB.early[0]=EASE.atk;BB.early[1]=1e9
const {build}=B.plans(),kinds=['res','sustain','burst','mana','tempo']
const real=start
start=function(...args){
 // Người thử luôn mang đủ bốn loại bình (máu, năng lượng, thể lực, kháng) như người chơi đã ghé tiệm; 
 p.belt=p.belt.map(n=>Math.max(n,4))
 // Gặp trùm thì mặc đúng build mà Bách Khoa chỉ ra (đồ Ma thuật cùng cấp nhân vật), như người chơi đã chuẩn bị.
 const boss=args[0].map(id=>foes[id]).find(m=>m.boss)
 if(boss){const old=p.eq;B.dress(p.c,p.lv,build[kinds[boss.check]](boss));for(const k in p.eq)if(old[k])p.eq[k].power=Math.max(p.eq[k].power,old[k].power||0)}
 const out=real(...args)
 // Thấp cấp bị phạt 8%/cấp nên người chơi thật sẽ cày cho đủ cấp vùng trước khi vào; người thử được cấp thẳng số kinh nghiệm ấy.
 if(p.fight)for(let n=0;p.lv<Math.min(60,p.fight.L)&&n<1e5;n++)xp(20+p.lv*10)
 if(p.fight)for(const e of p.fight.es){e.max=e.hp=Math.max(1,Math.ceil(e.max*EASE.hp));e.atk=Math.max(1,Math.ceil(e.atk*EASE.atk))}
 return out
}
// Một hành động của bot KHÔN trên trận đang mở.
// Thận trọng hơn bot đo độ khó: không đánh cược xoá tầng cuồng nộ, cứ báo Bạo nộ là thủ.
function act(f){
 if(f.es.some(x=>x.hp>0&&incoming(x,f).includes('frenzyBurst')))return turn('guard')
 B.smart(f)
}
module.exports={act,EASE}

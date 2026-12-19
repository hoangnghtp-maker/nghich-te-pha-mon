// So sánh theo cặp. Chỉ đổi lựa chọn trong trận, giữ cả thuốc lẫn chỉ số.
require('./load')
const reply=require('./respond')
global.localStorage={getItem:()=>null,setItem:()=>{}}
const rows=[]
for(let c=0;c<5;c++){
 let wins=[0,0],guards=0,sealsUsed=0
 for(let seed=0;seed<100;seed++){
  Math.random=seeded(9271+seed)
  create(c,'An',[0,4,6]);p.queue=[];p.scene=null;xp(1e6)
  p.diff=2;p.map=15
  for(let i=0;i<4;i++)while(p.stats[i]<40){p.stats[i]++;p.ap--}
  while(p.ap>0){p.stats[p.ap%2?2:[0,3,3,0,1][c]]++;p.ap--}
  for(let i=0;i<3;i++)for(let j=0;j<20;j++)learn(c*27+i)
  for(const t of [classes[c].fav[0],8,9,10,11,12,13,14]){
   const item=make(bases[160+t],1);item.known=true;p.bag=[item];equip(0)
  }
  p.bag=[];rest()
  const copy=JSON.stringify(p)
  for(let smart=0;smart<=1;smart++){
   p=JSON.parse(copy);Math.random=seeded(80533+seed)
   start(['b'+(seed%28)],'tháp',60)
   let n=0
   while(p.fight){
    assert(++n<300)
    const f=p.fight,k=[2,1,0].map(i=>c*27+i).find(i=>skills[i].pow&&!f.cd[i]&&p.mp>=manaCost(skills[i],f,calc()))
    if(smart&&f.es.some(x=>x.warn)){turn('guard');guards++}
    else if(p.hp<.45*calc().hp&&p.belt[0])turn('pot',0)
    else if(smart&&reply(f))sealsUsed++
    else if(k!=null)turn('skill',k)
    else turn()
   }
   if(!p.dead)wins[smart]++
  }
 }
 assert(guards&&sealsUsed)
 rows.push('| '+[classes[c].name,wins[0]+'%',wins[1]+'%',wins[1]-wins[0]].join(' | ')+' |')
}
console.log(rows)
fs.writeFileSync('design/CHIEN_THUAT.md',['# Đối chiếu chiến thuật','','Mỗi lớp đánh 100 cặp trận trùm cấp 60, luân phiên b0–b27 trong khung chiến đấu tháp. Cùng hạt giống ban đầu, trang bị Ma thuật bậc nền 10, Địa Ngục, nhân vật cấp 60, không lính hay đồng hành. Cả hai dùng ba chiêu đầu cấp 20 và uống máu dưới 45%. Cột sau thêm thủ khi báo đòn, dùng ấn phá khiên, xử lý miễn nhiễm và cấm hồi. Tỉ lệ tính trên cả 100 trận. Đổi hành động có thể làm lệch chuỗi ngẫu nhiên sau lượt đầu.','','| Lớp | Ưu tiên công | Đọc dấu hiệu | Chênh điểm % |','|---|---:|---:|---:|',...rows,''].join('\n'))

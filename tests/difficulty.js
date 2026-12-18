// Đo độ khó: 3 bot cùng cấp, cùng số món và bậc đồ. Hạt ngẫu nhiên cố định. Thoát khác 0 khi lệch ngưỡng.
// Chạy: node tests/difficulty.js   (TRIALS=n để đổi số lượt mỗi ô, mặc định 200)
const {fork}=require('node:child_process')
const TRIALS=+process.env.TRIALS||200,SEED=20261218
const CATS=['Quái thường','Tinh anh','Trùm chiến dịch & hầm','Trùm mạnh']
// [tối thiểu, tối đa] theo % cho NGU, NGU +10, KHÔN.
const TARGET=[[[40,60],[0,75],[90,100]],[[20,40],[0,55],[85,95]],[[0,5],[0,10],[75,90]],[[0,1],[0,5],[60,80]]]
const BOTS=['NGU','NGU +10','KHÔN']
if(process.argv[2]==='worker')worker(+process.argv[3])
else master()

function worker(c9){
 const B=require('./bots');B.arena()
 const {ngu,build}=B.plans()
 Math.random=seeded(SEED+c9*101)
 const out=[]
 const zones=maps.filter(m=>m.z)
 // Mỗi ô: hàm mở trận cho lượt n. Trả về false nếu cần thử lại (vd chưa ra tinh anh).
 const cells=[]
 cells.push({name:'Quái thường',cat:0,level:n=>zones[n%zones.length].level,open:n=>{p.map=zones[n%zones.length].i;const m=maps[p.map];start(seq(1+n%3,()=>pick(m.mobs)),'phòng')}})
 cells.push({name:'Tinh anh',cat:1,level:n=>zones[n%zones.length].level,open:n=>{p.map=zones[n%zones.length].i;const m=maps[p.map];for(;;){start(seq(1+n%2,()=>pick(m.mobs)),'săn');if(p.fight.es[0].grade)break}}})
 for(const b of bosses){
  const i=+b.id.slice(1),strong=freeBosses.includes(b.id)
  if(i<12){const m=maps.find(m=>m.boss===b.id);cells.push({name:b.name,boss:b,cat:strong?3:2,level:()=>m.level,open:()=>{p.map=m.i;p.at='trước';start([b.id],'trùm')}})}
  else if(i<18){const d=dungeons[i-12],m=maps[quests[d.key].m],l=Math.max(m.level,1+d.key*.7);cells.push({name:b.name,boss:b,cat:strong?3:2,level:()=>l,open:()=>{p.map=m.i;p.den=d.i;start([b.id],'hầm',l)}})}
  else if(i<27){const n=(i-17)*10;cells.push({name:b.name+' (tháp '+n+')',boss:b,cat:n>=BB.towerStrong?3:2,tower:n,open:()=>{p.floor=n-1;tower()}})}
  else cells.push({name:b.name+' (tối thượng)',boss:b,cat:3,fixed:60,open:()=>start([b.id],'tối thượng',65)})
 }
 for(const tier of [4,8,12,16])cells.push({name:'Giới '+tier,cat:tier>=BB.realmStrong?3:2,realm:tier,level:()=>BT.realmBase+BT.realmStep*tier,open:n=>{p.realm={token:mapToken(tier,1000+n),step:3,town:0};p.map=0;realmFight()}})
 for(const n of [25,50,75,100])cells.push({name:'Tháp '+n,cat:n>=BB.towerStrong?3:n%10?1:2,tower:n,open:()=>{p.floor=n-1;tower()}})
 const levelOf=(cell,diff,n)=>Math.min(BB.foeCap,cell.fixed||(cell.tower?Math.ceil(Math.ceil(cell.tower*.6)*BT.trialCap[diff]/NT.gateLevel):Math.ceil(cell.level(n))+diff*BT.areaStep))
 const bossOf=cell=>cell.boss||(cell.realm||cell.tower&&cell.tower%10===0?null:null)
 function runCell(cell,diff,mode,trials,opt={}){
  let wins=0,turns=0
  const cache={}
  for(let n=0;n<trials;n++){
   const L=levelOf(cell,diff,n),lv=Math.min(60,L+(mode===1?10:0))
   // Bot KHÔN xem Bách Khoa trước trận: biết trùm kiểm tra gì. Ô giới: trùm đổi theo hạt nên dựng lại mỗi lượt.
   let m=cell.boss
   if(cell.realm)m=foes[generateRealm(mapToken(cell.realm,1000+n)).waves[3][0]]
   if(cell.tower&&!cell.boss&&cell.tower%10===0)m=foes['b'+(17+cell.tower/10)]
   // SAI build: lần lượt mặc cả 4 bộ dành cho kiểu kiểm tra khác.
   const kind=mode<2?'ngu':m?checkIds[opt.wrong?(m.check+1+n%4)%5:m.check]:'base'
   const key=lv+'|'+L+'|'+kind+'|'+(m&&kind==='res'?m.id:'')
   const plan=mode<2?ngu:kind==='base'?build.base:build[kind](m)
   if(cache.key!==key){B.setup(c9,lv,diff,plan,Math.min(60,L));cache.key=key;if(opt.ally){recruit(0);const a=activePartner();if(a){a.lv=lv;a.hp=maxAlly(a)}}}
   p.realm=null;p.den=null;p.floor=0;p.belt=[4,4,4,4];p.dead=false;p.fight=null;p.lv=lv;p.xp=0;p.bag=[];p.box=[];p.log=[]
   if(opt.ally){const a=activePartner();if(a){a.wound=false;a.hp=maxAlly(a);a.mp=NT.mana}}
   rest();B.fresh()
   cell.open(n)
   rest()
   const r=B.play(mode===2?B.smart:B.dumb)
   if(r.win){wins++;turns+=r.turns}
   p.fight=null;p.realm=null
  }
  return {wins,turns}
 }
 for(let diff=0;diff<3;diff++)for(const [ci,cell] of cells.entries()){
  const row={c9,diff,ci,name:cell.name,cat:cell.cat,n:TRIALS,r:[0,1,2].map(mode=>runCell(cell,diff,mode,TRIALS))}
  if(cell.cat===3&&(cell.boss||cell.realm))row.wrong=runCell(cell,diff,2,TRIALS,{wrong:true})
  // Đồng hành: đo trên quái thường, tinh anh và mọi ô trùm ở độ khó này với bot NGU.
  row.ally=runCell(cell,diff,0,TRIALS,{ally:true})
  out.push(row)
 }
 process.send(out)
}
function master(){
 const rows=[];let left=9,t0=Date.now()
 for(let c=0;c<9;c++)fork(__filename,['worker',c],{stdio:['ignore','ignore','inherit','ipc']}).on('message',m=>{rows.push(...m)}).on('exit',code=>{if(code)process.exitCode=1;if(!--left)report(rows,t0)})
}
function report(rows,t0){
 if(process.env.DUMP)require('node:fs').writeFileSync(process.env.DUMP,JSON.stringify(rows))
 const B=require('./bots')
 const pct=(w,n)=>n?100*w/n:0,f1=x=>x.toFixed(1).padStart(5)+'%'
 const sum=(filter,get)=>{let w=0,n=0,t=0;for(const r of rows)if(filter(r)){const x=get(r);if(!x)continue;w+=x.wins;n+=r.n;t+=x.turns}return {w,n,t,p:pct(w,n)}}
 let fail=0
 const line=(label,target,actual,ok)=>{if(!ok)fail++;console.log(label.padEnd(44)+' | '+target.padEnd(9)+' | '+actual+' | '+(ok?'ĐẠT':'KHÔNG'))}
 console.log('Lượt mỗi ô: '+TRIALS+' • hạt '+SEED+' • '+rows.length+' ô (9 lớp × 3 độ khó × '+rows.length/27+' nội dung) • '+rows.reduce((n,r)=>n+r.n*(4+(r.wrong?1:0)),0)+' trận')
 console.log('\n'+'NỘI DUNG • BOT'.padEnd(44)+' | MỤC TIÊU  | THỰC TẾ | ĐẠT/KHÔNG')
 for(const [cat,name] of CATS.entries())for(const [b,bot] of BOTS.entries()){
  const [lo,hi]=TARGET[cat][b],s=sum(r=>r.cat===cat,r=>r.r[b])
  line(name+' • '+bot,lo===0?'≤'+hi+'%':hi===100?'≥'+lo+'%':lo+'–'+hi+'%',f1(s.p),s.p>=lo&&s.p<=hi)
 }
 console.log('\nTheo độ khó (thông tin thêm, cùng ngưỡng):')
 for(let d=0;d<3;d++)for(const [cat,name] of CATS.entries())console.log('  '+['Thường','Ác Mộng','Địa Ngục'][d].padEnd(9)+name.padEnd(24)+BOTS.map((bot,b)=>bot+' '+f1(sum(r=>r.cat===cat&&r.diff===d,r=>r.r[b]).p)).join('  '))
 const wrong=sum(r=>r.wrong,r=>r.wrong)
 console.log()
 line('KHÔN mặc SAI build • Trùm mạnh','≤30%',f1(wrong.p),wrong.p<=30)
 const smartAll=sum(()=>true,r=>r.r[2]).p
 console.log('\nKHÔN theo lớp (trung bình mọi nội dung '+f1(smartAll)+'):')
 for(let c=0;c<9;c++){const s=sum(r=>r.c9===c,r=>r.r[2]);line('  '+B.className(c)+' lệch trung bình','≤10 điểm',f1(s.p)+' ('+(s.p-smartAll>=0?'+':'')+(s.p-smartAll).toFixed(1)+')',Math.abs(s.p-smartAll)<=10)}
 console.log('\nĐồng hành đi cùng NGU (không được vượt trần của NGU quá 5 điểm):')
 for(const [cat,name] of CATS.entries()){const s=sum(r=>r.cat===cat,r=>r.ally),hi=TARGET[cat][0][1];line('  '+name+' • NGU + đồng hành','≤'+(hi+5)+'%',f1(s.p),s.p<=hi+5)}
 console.log('\nSố lượt trung bình mỗi trận thắng của KHÔN:')
 for(const [cat,name] of CATS.entries()){const s=sum(r=>r.cat===cat,r=>r.r[2]);console.log('  '+name.padEnd(24)+(s.w?(s.t/s.w).toFixed(1):'-')+' lượt')}
 if(process.env.CELLS){console.log('\nTừng ô (NGU / NGU+10 / KHÔN / sai build), gộp 9 lớp:');const names=[...new Set(rows.map(r=>r.name))];for(let d=0;d<3;d++)for(const name of names){const g=b=>f1(sum(r=>r.name===name&&r.diff===d,r=>r.r[b]).p);const w=sum(r=>r.name===name&&r.diff===d&&r.wrong,r=>r.wrong);console.log('  '+d+' '+name.padEnd(30)+g(0)+g(1)+g(2)+(w.n?f1(w.p):''))}}
 console.log('\n'+(fail?'KHÔNG ĐẠT: '+fail+' dòng lệch ngưỡng':'ĐẠT TẤT CẢ NGƯỠNG')+' • '+((Date.now()-t0)/1000).toFixed(0)+' giây')
 process.exit(fail||process.exitCode?1:0)
}

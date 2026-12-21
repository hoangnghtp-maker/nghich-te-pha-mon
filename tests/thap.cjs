const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',store=new Map(),noop=()=>{}
const node={classList:{toggle:noop,add:noop,remove:noop},style:{setProperty:noop},addEventListener:noop}
const document={...node,documentElement:node,body:node,querySelectorAll:()=>[],querySelector:q=>q.startsWith('#')?node:null}
const ctx=vm.createContext({console,assert,fs,root,document,Image:class{},clearInterval:noop,clearTimeout:noop,setTimeout:noop,setInterval:noop,
 addEventListener:noop,scrollTo:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
ctx.window=ctx
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
function thapTests(){
 function fresh(c=0){resume(0,null);create(c,'An',[0,4,5]);p.queue=[];p.scene=null;p.at='trạm';screen='';p.lv=30;p.stats=p.stats.map(()=>200);rest()}
 function win(){assert(p.fight);victory();p.queue=[];p.scene=null;p.at='trạm'}
 function go(t){p.map=t.m;p.at='trạm';p.den=null}
 // Dữ liệu: 9 tháp, 9 môi trường khác nhau, quái theo họ của môi trường.
 assert.equal(towers.length,9)
 assert.equal(new Set(towers.map(t=>t.env)).size,9)
 for(const t of towers){assert(t.mobs.every(id=>foes[id]&&!foes[id].boss),t.env);assert(foes[maps[t.m].boss].boss)}
 // Đồ tháp: 3 bộ quần áo 6 món, 2 bộ trang sức 3 món, mỗi nghề 1 bộ vũ khí 2 món.
 const clothes=towerSets.filter(s=>s.tower==='quần áo'),jewels=towerSets.filter(s=>s.tower==='trang sức'),arms=towerSets.filter(s=>s.tower==='vũ khí')
 assert.deepEqual(clothes.map(s=>s.parts.length),[6,6,6,6])
 for(const s of clothes)assert.deepEqual(s.parts.map(id=>baseOf({id}).slot).sort((a,b)=>a-b),[1,2,4,5,9,10])
 assert.deepEqual(jewels.map(s=>s.parts.map(id=>baseOf({id}).slot)),[[6,6,7],[6,6,7]])
 assert.equal(arms.length,classes.length)
 for(const s of arms)assert.deepEqual(s.parts.map(id=>baseOf({id}).slot),[0,3])
 for(const s of towerSets){assert(s.flavor&&s.build&&s.flavor!==pendingText);for(const id of s.parts)assert(artIndex[id].path!=='assets/items/'+id,id)}
 for(const b of towerBases.filter(b=>b.slot===9||b.slot===10))assert(fs.existsSync(root+artIndex[b.id].path+'.png'),b.name)
 for(const u of towerRelics)assert(fs.existsSync(root+artIndex[u.id].path+'.png'),u.name)
 assert(dialogueById.ha_su_gia.lines.some(x=>x.dialogue[0].text.includes('Cổng đã mở')))
 for(const s of towerSets)assert(artIndex[s.id].path!=='assets/items/'+s.id,s.id)
 // Đồ tháp và báu vật Tinh Không không rơi ngoài tháp.
 fresh()
 for(let i=0;i<3000;i++){const x=loot(30,200);assert(!baseOf(x).tower,x.name)}
 // Tháp chưa phá: phải hạ đủ 3 toán canh mới gặp trùm.
 const t0=towers[0]
 go(t0);p.quests[t0.q]=1
 field(true);assert(!p.fight)
 for(let k=0;k<TW.guards;k++){
  assert(towerCanGuard());towerGuard()
  assert.equal(p.fight.kind,'canh');assert.equal(p.fight.es[0].grade,'Tinh anh')
  assert(p.fight.es.every(x=>t0.mobs.includes(x.id)))
  win();assert.equal(towerKeys(t0),k+1)
 }
 assert(!towerCanGuard())
 field(true);assert.equal(p.fight.kind,'trùm');assert.equal(p.fight.es[0].id,maps[t0.m].boss);win()
 assert(coreHere());assert(!towerText(t0).includes('đang chờ'));assert(towerText(t0).includes('đã bị hạ'))
 const gold=p.gold,found=p.found
 breakCore();win()
 assert(towerBroken(t0));assert.equal(towerKeys(t0),0)
 assert(p.gold>gold+fights(TW.chest,maps[t0.m].level)-1);assert(p.found>=found+2)
 assert.equal(towerState().got.length,1)
 // Tháp đã phá: quét xong phải chờ đủ số trận mới vào lại.
 assert.equal(towerWait(t0),TW.wait);assert(!towerCanGuard());towerBoss();assert(!p.fight)
 assert(towerText(t0).includes('đánh thêm '+TW.wait+' trận'))
 p.battles+=TW.wait
 assert.equal(towerWait(t0),0);field(true);assert(!p.fight)
 for(let k=0;k<TW.guards;k++){towerGuard();win()}
 field(true);assert.equal(p.fight.kind,'đỉnh');win()
 assert.equal(towerState().got.length,2);assert.equal(towerWait(t0),TW.wait)
 // Chơi lại từ đầu khi tháp đã phá: đánh trùm tháp vẫn tính cho nhiệm vụ.
 p.battles+=TW.wait;p.quests[t0.q]=1;p.clear=[]
 for(let k=0;k<TW.guards;k++){towerGuard();win()}
 field(true);assert.equal(p.fight.kind,'đỉnh');win();assert.equal(p.quests[t0.q],2);assert(p.clear.includes(t0.m))
 // Tháp đã phá làm tháp chưa phá mạnh lên, tháp đã phá thì không.
 const t1=towers[1]
 const rnd=Math.random;Math.random=()=>.5
 go(t1);towerGuard();const strong=p.fight.es[0].max;p.fight=null
 const cores=p.nt.cores;p.nt.cores=[];towerGuard();const base=p.fight.es[0].max;p.fight=null;p.nt.cores=cores
 Math.random=rnd
 assert(strong>base,strong+' > '+base);assert.equal(towerPower('săn'),1)
 // Món đã rơi thì không rơi lại; gom đủ thì hòm ra đồ thường.
 const total=towerSets.filter(s=>s.c==null||s.c===p.c).reduce((n,s)=>n+s.parts.length,0)
 assert.equal(total,32)
 while(towerLeft())towerClear(t0,10)
 assert.equal(new Set(towerState().got).size,total);assert.equal(towerState().got.length,total)
 assert.equal(towerPiece(),null);towerClear(t0,10)
 // Tỉ lệ báu vật Tinh Không là 1 phần nghìn.
 assert.equal(TW.jackpot,1);assert.equal(towerRelics.length,3)
 const random=Math.random
 try{
  Math.random=()=>0;let n=p.bag.length+p.box.length;p.bag=[];p.box=[];towerClear(t0,10)
  assert([...p.bag,...p.box].some(x=>towerRelics.some(u=>u.id===x.unique)))
  Math.random=()=>.5;p.bag=[];p.box=[];towerClear(t0,10)
  assert(![...p.bag,...p.box].some(x=>towerRelics.some(u=>u.id===x.unique)))
 }finally{Math.random=random}
 // Hòm thưởng gấp đôi đổi tháp theo từng đợt trận.
 p.bag=[];p.box=[];const hot=towerHot();let g=p.gold;towerClear(hot,10,true);const twice=p.gold-g
 const cold=towers.find(t=>t!==hot);g=p.gold;towerClear(cold,10,true);assert.equal(twice,2*(p.gold-g))
 assert.equal(new Set(seq(40,i=>{p.battles=i*TW.cycle;return towerHot().i})).size,9)
 // Đủ 9 tháp: mọi tháp ngang cấp nhau.
 p.nt.cores=coreQuests.slice()
 assert.equal(new Set(towers.map(towerLevel)).size,1);assert.equal(towerLevel(t0),maps[19].level)
 // Ô mới: quần, áo choàng, nhẫn thứ hai. Mặc đủ 6 món thì nhận đủ thưởng bộ.
 fresh();p.bag=[]
 const s=clothes[0],before=calc()
 for(const id of s.parts){const x=make(baseOf({id}),3,s);x.known=true;p.bag=[x];equip(0)}
 assert.deepEqual(Object.keys(p.eq).map(Number).filter(i=>p.eq[i].set===s.id).sort((a,b)=>a-b),[1,2,4,5,9,10])
 assert(calc().def>before.def)
 const j=jewels[0]
 for(const id of j.parts){const x=make(baseOf({id}),3,j);x.known=true;p.bag=[x];equip(0)}
 assert(p.eq[6]&&p.eq[11]&&p.eq[7]);assert.notEqual(p.eq[6].id,p.eq[11].id)
 unequip(11);assert(!p.eq[11]);assert.equal(p.bag.length,1)
 // Lưu và tải lại giữ nguyên tiến độ tháp và đồ ở ô mới.
 p.bag=[];go(towers[2]);towerState().keys[2]=2;towerState().got.push(s.parts[0])
 const back=decodeSave(JSON.stringify({version:1,p:JSON.parse(JSON.stringify(p)),stash:[]}))
 assert.deepEqual(back.p.tw,JSON.parse(JSON.stringify(p.tw)));assert.equal(Object.keys(back.p.eq).length,Object.keys(p.eq).length)
 for(const bad of [{keys:null,wait:{},got:[]},{keys:{},wait:{0:null},got:[]},{keys:{},wait:{},got:[1]}])
  assert.throws(()=>decodeSave(JSON.stringify({version:1,p:{...JSON.parse(JSON.stringify(p)),tw:bad},stash:[]})))
 // Bản lưu cũ chưa có dữ liệu tháp vẫn tải được.
 const old=JSON.parse(JSON.stringify(p));delete old.tw;for(const i of [9,10,11])delete old.eq[i]
 const moved=decodeSave(JSON.stringify({version:1,p:old,stash:[]}))
 resume(0,moved.p);assert.equal(towerKeys(towers[2]),0);assert.equal(towerLeft(),32)
 console.log('OK: 9 towers, guard gate, loot reruns with wait, one-time tower sets, Tinh Không odds, equal level, new slots')
}
vm.runInContext('('+thapTests+')()',ctx)

// Hình nhân vật theo đồ đang mặc, viền tia chớp của đồ Độc bản, hiệu ứng đủ bộ, cảnh cao trào
{
 const hinh=vm.runInContext(`(()=>{
  resume(0,null);create(0,'An',[0,4,5]);const tran=thuHinh()
  const S=sets.find(s=>s.name==='Viêm Băng');let n=0
  for(const id of S.parts){const x=make(baseOf({id}),3,S);x.known=true;const sl=baseOf(x).slot;p.eq[sl===21?10:sl===20?9:sl]=x;if(++n===5)break}
  const thieu=thuHinh()+thuBoTen()
  for(const id of S.parts){const x=make(baseOf({id}),3,S);x.known=true;const sl=baseOf(x).slot;p.eq[sl===21?10:sl===20?9:sl]=x}
  const u=unique(uniques.find(u=>baseOf({id:u.base}).slot===0));u.known=true;p.eq[0]=u
  const r=unique(towerRelics[0]);r.known=true;p.eq[6]=r
  const du=thuHinh()+thuBoTen();p.eq[1].dur=0;const hong=thuHinh()+thuBoTen();p.eq[1].dur=40
  return {tran,thieu,du,hong,relic:new Set(towerRelics.map(v=>thuHao({r:4,unique:v.id}).join())).size,u:thuHao(u),r:thuHao(r),thuong:thuHao(p.eq[1]),uid:u.unique,rid:r.unique,
   khac:new Set(uniques.map(v=>thuHao({r:4,unique:v.id}).join())).size,tong:uniques.length,
   fx:sets.filter(s=>s.tower).every(s=>thuBoFx[s.name]),canh:[thuCanhFx('gap_su_gia')[1],thuCanhFx('ha_su_gia')[1],thuCanhFx('nhan_q1')[1]]}
 })()`,ctx)
 assert.doesNotMatch(hinh.thieu,/boFx|Đủ bộ/)
 assert.doesNotMatch(hinh.hong,/boFx|Đủ bộ/,'món trong bộ bị hỏng thì mất hiệu ứng đủ bộ')
 assert.equal(hinh.relic,3,'ba báu vật Tinh Không mỗi món một màu và nhịp riêng')
 assert.match(hinh.du,/boFx fx-viem/);assert.match(hinh.du,/Đủ bộ Viêm Băng/)
 assert.match(hinh.du,new RegExp('data-art="'+hinh.uid+'"[^>]*class="art hao'))
 assert.match(hinh.du,new RegExp('data-art="'+hinh.rid+'"[^>]*class="art hao haoSao'))
 assert.match(hinh.u[1],/--tia:url\(#tia[0-3]\)/);assert.match(hinh.r[0],/haoSao/);assert.equal(hinh.thuong[0],'')
 assert(hinh.khac>=hinh.tong*.9,hinh.khac+'/'+hinh.tong)
 assert(hinh.fx);assert.match(hinh.canh[0],/cf-giang/);assert.match(hinh.canh[1],/cf-sao/);assert.equal(hinh.canh[2],'')
}

// Màn 360: số ô hành trang "40/40 ô" không được xuống dòng khi rương riêng có số ba chữ số trở lên.
{
 const css=fs.readFileSync(root+'thu-nghiem/thu.css','utf8')
 assert.match(css,/\.chonKho>small\{[^}]*white-space:nowrap/)
 assert.match(css,/\.chonKho \.tabCon\{[^}]*min-width:0/)
}

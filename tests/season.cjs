// Render the public entry point against an isolated, in-memory save.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',storage=new Map(),noop=()=>{}
const node={classList:{toggle:noop,add:noop,remove:noop},style:{setProperty:noop},addEventListener:noop}
const document={...node,documentElement:node,body:node,querySelectorAll:()=>[],querySelector:q=>q.startsWith('#')?node:null}
const ctx=vm.createContext({assert,console,document,Image:class{},clearInterval:noop,clearTimeout:noop,setTimeout:noop,setInterval:noop,
 addEventListener:noop,scrollTo:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
ctx.window=ctx
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
function run(fn){vm.runInContext(`(${fn})()`,ctx)}
run(()=>{
 Math.random=seeded(919)
 assert.deepEqual(thuCau('Tăng 0.5%. “Đứng dậy!”'),['Tăng 0.5%.',' “Đứng dậy!”'])
 const show=()=>{
  actions.length=0
  const text=route()
  assert(!/undefined|NaN/.test(text),text.match(/.{0,70}(undefined|NaN).{0,70}/)?.[0])
  return text
 }
 for(screen of ['Khởi Hành','Tải Bản Lưu','Hướng Dẫn','Cài Đặt'])show()
 screen=''
 slot=0
 create(0,'Thử',[0,4,5])
 p.queue=[]
 p.scene=null
 assert.match(thuGap('n3','ben','Về').chinh,/Y Sư Hộ Tống • Kim Hành Thương Hội/)
 const click=(html,label)=>{
  const button=html.match(/<button [^>]+>[\s\S]*?<\/button>/g)?.find(b=>b.includes(label))
  assert(button,label)
  actions[+button.match(/data-n="(\d+)"/)[1]]()
 }
 const price0=sellPrice(p.bag[0]),gold=p.gold
 click(show(),'aria-label="Tạm dừng"')
 assert.equal(screen,'Tạm dừng')
 goBack()
 click(show(),'>Hành trang<')
 const bagView=show()
 assert.equal((bagView.match(/class="viTri"/g)||[]).length,12)
 assert.equal((bagView.match(/grid-area:/g)||[]).length,p.bag.length)
 assert.match(bagView,/\/40 ô/)
 assert.match(bagView,/Tay phải · Phủ/)
 assert.match(bagView,/Tay trái/)
 assert.doesNotMatch(bagView,/class="oChiTiet"/)
 click(bagView,'grid-area:')
 assert.match(show(),/class="monDaChon"/)
 click(show(),'Quay lại')
 const savedItem=p.bag[0]
 click(show(),'grid-area:')
 click(show(),'Gửi vào kho chung')
 click(show(),'>Kho chung ')
 click(show(),'aria-label="'+esc(itemName(savedItem))+'"')
 click(show(),'Lấy về hành trang')
 assert.equal(p.bag.at(-1),savedItem)
 click(show(),'>Hành trang ')
 thuSel={k:'tui',i:p.bag.length-1}
 click(show(),'Bán <small>'+price0+' vàng')
 assert.equal(p.gold,gold+price0)
 assert.equal(p.bag.length,1)
 const originalBag=p.bag,weapon=p.eq[0]
 const piece=setPiece(sets[0]);piece.known=true
 p.bag=[piece];thuSel={k:'tui',i:0}
 assert.match(show(),/huyHieu/)
 assert(show().includes(sets[0].name))
 p.bag=[{id:'g0'},{id:'g0'},{id:'g0'}];thuSel=null
 assert(detail(p.bag[0]).includes(modText(...socketMod(bases[0],'g0'))))
 assert(detail(p.bag[0]).includes(modText(...socketMod(bases[8],'g0'))))
 openPanel('Chế tác')
 click(show(),'>Bộ ấn<')
 assert(words.every(w=>show().includes(w.name)))
 click(show(),'>Công thức<')
 assert.match(show(),/Đục lỗ/)
 click(show(),'>Chế tác<')
 for(let j=0;j<3;j++)click(show(),'class="vatLieu"')
 click(show(),'Ghép (3)')
 assert.deepEqual(p.bag,[{id:'g1'}])
 openPanel('Hành trang')
 // Túi mới dùng nửa số ô thì món to vẫn phải có chỗ: xếp lại chứ không báo đầy.
 p.bag=[{id:'r0'},make(bases[310]),make(bases[1]),{id:'g11'},make(bases[0]),make(bases[2]),make(bases[27])]
 assert.equal(layout(p.bag).reduce((n,t)=>n+t.w*t.h,0),20)
 assert(fitsBag(make(bases[24])))
 const full=layout([...p.bag,make(bases[24])])
 assert(full.every(t=>t.k%10+t.w<=10&&Math.floor(t.k/10)+t.h<=4))
 assert.equal(new Set(full.flatMap(t=>seq(t.w*t.h,n=>t.k+n%t.w+10*Math.floor(n/t.w)))).size,26)
 p.bag=Array.from({length:20},()=>make(bases[13]))
 assert(fitsBag(weapon))
 p.bag=Array.from({length:38},()=>make(bases[13]))
 assert(!fitsBag(weapon))
 thuSel={k:'mac',i:0}
 click(show(),'Tháo ra')
 assert.equal(p.box.at(-1),weapon)
 assert.match(show(),/Không đủ ô liền.*Rương riêng/)
 thuTab.tui='ruong';thuTin=[];thuSel={k:'ruong',i:p.box.length-1}
 click(show(),'Lấy về hành trang')
 assert.match(show(),/vẫn ở Rương riêng/)
 assert.equal(p.box.at(-1),weapon)
 p.bag=originalBag;p.eq[0]=p.box.pop();thuTab.tui='tui';thuSel=null
 panel=''
 for(let i=0;i<4;i++){
  recruit(i);p.queue=[]
  if(i===2)assert.match(thuGap('n3','ben','Về').chinh,/Cô học việc/)
  for(thuNoi of Object.keys(thuTenNoi))show()
  for(panel of [...thuTabs,'Đường xa','Hầm','Thí Luyện Tháp','Hành trình','Đồng hành','Chế tác'])show()
  panel='Nhân vật'
  for(thuTab.nv of ['cs','cd','dt','ht','dc'])show()
  panel='Hành trang'
  give(make(bases[10]));thuSel={k:'tui',i:p.bag.length-1};show()
  p.nt.partner=null;p.quests[40]=0;panel='';thuNoi='ben'
 }
 for(const a of dialogues.filter(x=>!x.disabled)){
  assert.doesNotMatch(JSON.stringify(a),/chuông|biển treo|khắc tên|Vọng Âm|Chung Lâu|mùa nước/i)
  p.queue=[a.id]
  for(const at of a.lines.keys()){
   p.reading={id:a.id,at,done:false}
   assert(!dialogueView(a).includes('undefined'),a.id)
  }
 }
 delete p.reading;p.queue=[]
 for(const m of maps){
  p.map=m.i
  show()
  if(!m.z)for(person=m.act*8;person<m.act*8+8;person++){panel='Đối thoại';show();panel=''}
 }
 recruit(0)
 for(const b of bosses){
  start([b.id],'trùm',12);p.queue=[]
  thuAction='vp'
  assert.match(show(),/Giải độc ×3<small>Hồi sức • Kháng \+\d+%/)
  thuAction=''
  for(const tell of b.rotation){
   p.fight.es[0].tell=tell
   show()
  }
  p.fight=null
 }
 p.map=15;p.quests[41]=1;p.nt.cores=coreQuests.slice()
 p.at='trạm';p.queue=[];thuTin=[]
 realGate()
 assert.equal(p.fight.es[0].id,'b27')
 p.queue=[]
 p.fight.es[0].hp=1
 p.lv=20;rest()
 turn('seal',foes.b27.weak)
 assert(p.nt.closed)
 assert(p.queue.includes('ha_su_gia'))
 while(p.queue.length){
  show()
  if(p.queue[0]==='ha_su_gia')thuDocTiep()
  else endReading(p)
 }
 const finale=show().replace(/<[^>]+>/g,'').replace(/\s+/g,' ')
 assert.match(finale,/kinh nghiệm • \d+ vàng/)
 assert.match(finale,/Nhận /)
 assert.match(finale,/Giờ tới lượt ta sang bên đó tìm Dị Quân\./)
 assert(finale.includes(factionEndings[factionEnding()]))
 assert.doesNotMatch(finale,/chuông|nước biển|khắc tên/i)
 click(show(),'Tiếp tục')
 assert(!p.finale&&atBell())
 for(panel of ['Đường xa','Thí Luyện Tháp','Khai Giới Đài','Liệp Vương','Chế tác','Đồng hành','Thư Viện Báu Vật'])show()
 for(const [name,xs] of shelves){
  click(show(),name+' • ')
  assert(show().includes(esc(xs.at(-1).name)))
  click(show(),'‹ Các kệ')
 }
 for(let c=0;c<5;c++){
  create(c,'Thử',[0,4,5]);p.queue=[];p.scene=null;p.lv=40;p.kp=60
  panel='Kỹ năng'
  for(const [tab] of skillTabs()){
   thuTab.kn=tab;branch=tab
   assert.doesNotMatch(skillPanel(),/undefined|\bNaN\b|cộng hưởng/i)
   for(const k of branchSkills(tab)){
    thuSel={k:'kn',i:k.i}
    assert(show().includes(k.name))
   }
  }
  p.nt.record.pending=c%4;chooseHidden(false,false);p.queue=[]
  thuTab.kn=3
  for(const k of branchSkills(3)){
   thuSel={k:'kn',i:k.i}
   assert(show().includes(k.description))
  }
  rest();start(['b0'],'trùm',40)
  const f=p.fight
  for(const k of skills.filter(k=>allowedSkill(k.i)&&!k.passive)){
   p.learn[k.i]=1;setLoadout([k.i])
   const hint=thuGoiYChieu(k,f.es[0],f,calc())
   assert(hint&&!/undefined|NaN/.test(hint),k.name)
   thuAction='kn'
   const text=thuTranDanh().chon.join('')
   assert(text.includes(k.name))
   assert.doesNotMatch(text,/undefined|NaN/)
  }
  p.fight=null;thuAction=''
 }
 create(0,'Thử',[0,4,5]);p.queue=[];p.scene=null
 thuTab.kn=0;thuSel=null
 click(show(),'Học · 1 điểm')
 assert.deepEqual(p.loadout,[0])
 assert.match(show(),/0\/10 EXP.*<progress/)
 assert.doesNotMatch(show(),/Nâng lên 2/)
 p.lv=25;p.kp=20;rest()
 learn(1);learn(9);learn(19)
 click(show(),'>Thiết Thể<')
 click(show(),'>Thiết Cân<')
 click(show(),'>Thay chiêu<')
 click(show(),'Thay Đoạn Thủy')
 assert.deepEqual(p.loadout,[0,19,9])
 click(show(),'>Hoàn điểm<')
 click(show(),'Quên Thiết Cân')
 assert.deepEqual(p.loadout,[0,9])
 learn(24);learn(3);p.gold=fights(2);buyOffhand(1)
 assert.match(thuSoSanh(make(bases[10])),/Mất Hồi Phong/)
 const axe=make(bases[1]);axe.power=20
 assert.match(thuSoSanh(axe),/Khai Sơn \(đòn đầu\)/)
 panel='Hành trang';p.bag.push(axe);thuSel={k:'tui',i:p.bag.length-1}
 assert.match(show(),/Tay phải · Thay/)
 click(show(),'So tay trái')
 assert.match(show(),/Tay trái · Thay/)
 click(show(),'Cầm tay trái')
 assert.equal(p.eq[3],axe)
 for(const m of [...monsters,...bosses]){
  assert(thuKetTran(m))
  assert.equal(new Set([0,1,2].map(event=>thuDap(m,event))).size,3)
 }
 panel='';start(['b0'],'trùm',25);p.queue=[]
 thuAction='kn'
 const bar=thuTranDanh().chon.filter(Boolean).join('')
 for(const i of p.loadout)assert(bar.includes(skills[i].name))
 assert.doesNotMatch(bar,/Đoạn Thủy|Hồi Phong|Thiết Cân/)
 assert.match(bar,/Ấn hệ/)
 click(bar,'Ấn hệ')
 assert(elements.every(el=>thuTranDanh().chon.join('').includes('Ấn '+el)))
 thuAction='kn'
 click(thuTranDanh().chon.join(''),'Khai Sơn')
 assert.equal(p.fight.turn,1)
 thuAction='kn'
 assert.match(thuTranDanh().chon.join(''),/Chờ 1 lượt/)
 click(thuTranDanh().chon.join(''),'Quay lại')
 const enemy0=p.fight.es[0]
 enemy0.tell='heavy'
 assert.match(thuTranDanh().chinh,/class="duBao">Đồng Ngưu hạ sừng/)
 enemy0.tell='b0_0';enemy0.warn=false
 assert.equal(thuBao(p.fight),'')
 assert.match(thuTranDanh().chinh,/Đồng Ngưu sắp tung Liệt Địa: phòng thủ để phá/)
 click(thuTranDanh().chon.join(''),'Chống đòn')
 const options=thuTranDanh().chon.join('')
 for(const name of ['Đỡ','Né','Nghịch Trảm'])assert.match(options,new RegExp(name+' [1-9][0-9]%'))
 assert.doesNotMatch(options,/Kết giới/)
 Math.random=()=>0
 click(options,'Đỡ')
 assert(thuKe.some(line=>line.t.includes('Liệt Địa bị phá')))
 assert(thoaiTrum.b0.loi.ne.some(line=>thuDoiDap({turn:1},enemy0,false,true,false).includes(line)))
 const talk={turn:0},lines=[]
 for(talk.turn=1;talk.turn<=15;talk.turn++){
  const response=thuDoiDap(talk,enemy0,true,false,true)
  if(response)lines.push(response)
 }
 assert.equal(lines.length,4)
 assert.equal(new Set(lines).size,lines.length)
 p.fight=null;thuKe=[];thuAction='';p.nt.intel=[{id:'b0',weapon:1,actions:['hit','hit'],strikes:[{el:-1,power:30}]}]
 start(['b1'],'cày',3)
 assert.match(thuTranDanh().chinh,/kể cho lão phu nghe ngươi đánh thế nào/)
 thuXem=true
 assert.match(thuTranDanh().chinh,/Mưu Trí 3 • Tin về ta từ Đồng Ngưu/)
 assert.match(thuTranDanh().chinh,/Phủ → Giảm sát thương vật lý \+2%/)
 p.fight=null;thuKe=[];thuXem=false;p.lv=25;rest()
 p.nt.intel=['b10','b11'].map(id=>({id,weapon:4,actions:['skill'],strikes:[{el:1,spell:27,power:50}]}))
 start(['b27'],'cày',25)
 const gate=p.fight,sender=gate.es[0]
 sender.tell='b27_0'
 assert.match(thuTranDanh().chinh,/Loài người các ngươi yếu thật/)
 assert.match(thuTranDanh().chinh,/Dị Quân Sứ Giả sắp tung Đoạt Danh: đánh thường trúng nó để phá/)
 thuXem=true
 assert.match(thuTranDanh().chinh,/Kháng Băng \+6%/)
 click(thuTranDanh().chon.join(''),'Chống đòn')
 click(thuTranDanh().chon.join(''),'Nghịch Trảm')
 assert(thuKe.some(o=>o.t.includes('Phản kích')))
 for(const [i,tech] of classResponses.entries()){
  create(i,'Thử',[0,4,5]);p.lv=20;rest();thuKe=[];thuAction=''
  start(['b5'],'cày',20)
  const f=p.fight
  f.es[0].tell='b5_0'
  click(thuTranDanh().chon.join(''),'Chống đòn')
  const ui=thuTranDanh(),buttons=ui.chon.join('')
  assert(ui.chinh.replace(/<[^>]*>/g,'').includes(tech.desc),tech.name)
  assert(buttons.includes(tech.name+' '+defenseOdds('b5_0',f,calc()).react+'%'))
  assert.equal(buttons.includes('Kết giới'),i===1)
  click(buttons,tech.name)
  assert(thuKe.some(o=>o.t.includes(tech.win)))
  assert(fxPaths[fxResponse[tech.id][0]])
 }
 create(3,'Thử',[0,4,5]);p.lv=20;rest();thuKe=[];thuAction=''
 p.eq[3]=make(bases[26]);p.learn={83:1,85:1}
 assert(itemCard(p.eq[3]).includes('Húc trả 35% công'))
 start(['b0'],'cày',20);p.fight.es[0].tell='heavy'
 click(thuTranDanh().chon.join(''),'Chống đòn')
 const defense=thuTranDanh()
 assert.match(defense.chinh,/Đánh thẳng/)
 assert.match(defense.chinh,/Thú Giác Thuẫn · Húc trả 35% công · Thánh Thuẫn .*Thánh Kiếm/)
 assert.match(defense.chon.join(''),/Đỡ bằng khiên/)
 p.eq[3].dur=0
 assert.doesNotMatch(thuTranDanh().chinh,/Thú Giác Thuẫn|Thánh Kiếm/)
 assert.doesNotMatch(thuTranDanh().chon.join(''),/Đỡ bằng khiên/)
 const labels=[]
 window.innerWidth=360
 fxRect.p={x:38,y:229,t:200,w:38,h:58}
 fxLayer={isConnected:true,append:n=>labels.push(n),querySelectorAll:()=>labels.filter(n=>n.dataset.label==='p')}
 document.createElement=()=>({style:{},dataset:{},offsetHeight:21})
 fxText('p','Phòng thủ')
 fxText('p','Độc −17')
 fxNumber('p',15,-1,false)
 const rows=labels.map(n=>parseFloat(n.style.top))
 assert.equal(rows.length,3)
 assert(rows[2]+11<fxRect.p.t)
 assert(rows[0]+21<rows[1]&&rows[1]+21<rows[2])
 p.fight=null;thuKe=[];thuAction='';thuXem=false
 const counterEnemy=monsters.find(m=>m.mech.includes('pack4'))
 start([counterEnemy.id],'counter',25)
 const counterUnit=p.fight.es[0]
 counterUnit.tell='pack4'
 thuVaoTran()
 assert.equal(thuBao(p.fight),'')
 assert(!thuKe.some(line=>line.t.includes('sắp tung Đoạt Thế')))
 const counterWarning=thuTranDanh().chinh
 assert(counterWarning.includes(thuTenQuai(counterUnit)+' sắp tung Đoạt Thế: đánh thường trúng nó để phá'))
 assert.match(counterWarning,/Nếu không phá được: ta mất \d+ máu \(\d+ nếu đang phòng thủ\), các chiêu của ta phải đợi thêm 1 lượt\.<\/div>/)
 create(0,'Thử',[0,4,5]);p.queue=[];p.scene=null;refresh()
 p.gold=0;thuNoi='bacthan';thuDv='hang';thuSel=null;panel='';thuNhac='';thuLoi=''
 const bag0=JSON.stringify(p.bag),potions0=p.belt[0]
 actions.length=0
 let store=thuBang()
 click(store.chon.join(''),'Mua <small>')
 assert.equal(p.gold,0)
 assert.equal(JSON.stringify(p.bag),bag0)
 assert.equal(p.belt[0],potions0)
 store=thuBang()
 assert(store.chinh.includes('Ta dốc túi ra đếm, không đủ vàng.'))
 thuNoi='lo';thuDv='lo';thuSel=null;p.eq[0].dur=0;p.eq[0].power=0
 actions.length=0
 let forge=thuBang()
 click(forge.chon.join(''),'Sửa hết đồ đang mặc')
 assert.equal(p.eq[0].dur,0)
 assert(thuBang().chinh.includes('Ta dốc túi ra đếm, không đủ vàng.'))
 actions.length=0
 forge=thuBang()
 click(forge.chon.join(''),'Rèn +1 công')
 assert.equal(p.eq[0].power,0)
 assert(thuBang().chinh.includes('Ta dốc túi ra đếm, không đủ vàng.'))
 actions.length=0
 forge=thuBang()
 click(forge.chon.join(''),'Tay trái • Phủ')
 assert.equal(p.eq[3],undefined)
 assert(thuBang().chinh.includes('Ta dốc túi ra đếm, không đủ vàng.'))
 for(const label of ['Tay trái • Phủ','Khiên'])
  assert(forge.chon.join('').includes(label+' • '+fights(2)+' vàng</button>'))
 p.merc={eq:{},hp:0};thuNoi='ben'
 actions.length=0
 let merc=thuGap('n6','ben','Về')
 assert.match(service(npcs.find(n=>n.id==='n6')), /Mua thuốc cứu lính • \d+<\/button>/)
 thuTin=[]
 click(merc.chon.join(''),'Mua thuốc cứu lính')
 assert.equal(p.merc.hp,0)
 assert(thuGap('n6','ben','Về').chinh.includes('Ta dốc túi ra đếm, không đủ vàng.'))
 assert.equal(thuGap('n6','ben','Về').chinh.split('Ta dốc túi ra đếm, không đủ vàng.').length-1,1)
 assert.equal(p.log[0][0],'Thiếu vàng.')
 assert.equal(p.gold,0)
 assert.equal(JSON.stringify(p.bag),bag0)
 p.merc=null;actions.length=0
 merc=thuGap('n6','ben','Về')
 click(merc.chon.join(''),'Mượn một lính')
 assert.equal(p.merc,null)
 assert(thuGap('n6','ben','Về').chinh.includes('Vân Đằng nhìn túi tiền của ta, lắc đầu.'))
 console.log('Rendered menus, towns, dialogues, equipment and boss rotations')
})

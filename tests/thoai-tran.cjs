const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../'

const FORBIDDEN=['ống đồng','a lý','ôn miên','ôn trầm','lưu âm thạch','khuôn đúc giọng','sáp đen']
for(const file of ['data/thoai-tran.js','data/foe-skills.js','thu-nghiem/thu-loi.js']){
 const src=fs.readFileSync(root+file,'utf8')
 const lower=src.toLowerCase()
 for(const w of FORBIDDEN)assert(!lower.includes(w),`${file} chứa từ cấm: ${w}`)
 const noQuotes=src.replace(/“[^”]*”/g,'')
 for(const line of noQuotes.split('\n')){
  assert(!/\bngươi\b/i.test(line),`${file} còn 'ngươi' ngoài lời thoại: ${line.trim()}`)
 }
}

const storage=new Map(),noop=()=>{}
const node={classList:{toggle:noop,add:noop,remove:noop},style:{setProperty:noop},addEventListener:noop}
const document={...node,documentElement:node,body:node,querySelectorAll:()=>[],querySelector:q=>q.startsWith('#')?node:null}
const ctx=vm.createContext({assert,console,document,Image:class{},clearInterval:noop,clearTimeout:noop,setTimeout:noop,setInterval:noop,
 addEventListener:noop,scrollTo:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
ctx.window=ctx
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
vm.runInContext(`(()=>{
 assert.equal(thuGanTen('Đồng Ngưu','Đồng Ngưu kéo lê sợi xích neo đứt sau chân.'),'Đồng Ngưu kéo lê sợi xích neo đứt sau chân.')
 assert.equal(thuGanTen('Đồng Ngưu','“Ta đã chờ ngươi.”'),'Đồng Ngưu · “Ta đã chờ ngươi.”')
 const bossSit=['mo','trung','ne','taThap','duoi50','duoi20','thang','chet','gapLaiThang','gapLaiThua']
 for(let i=0;i<28;i++){
  const id='b'+i
  assert(thoaiTrum[id],'Thiếu trùm '+id)
  for(const s of bossSit){
   const arr=thoaiTrum[id].loi[s]
   assert(Array.isArray(arr)&&arr.length>=2,'Thiếu câu cho '+id+'.'+s)
   assert.equal(new Set(arr).size,arr.length,'Câu trùng ở '+id+'.'+s)
   assert(chonThoaiTrum(id,s).length>0,'chonThoaiTrum rỗng ở '+id+'.'+s)
  }
 }

 const npcIds=['cuu_liet','sat_ba','anh_that','thiet_lang','kim_bat_nuong','hac_tieu','van_dang','han_dao','loi_chan','ta_hai','vu_hung','dinh_vu']
 const npcSit=['tucGian','xemThuong','chocTuc','hoiHan','ngacNhien','mo','biThuong','sapThua','thang','thua']
 const qhLabels=['Thù','Lạnh','Thường','Thân','Đồng minh']
 for(const id of npcIds){
  assert(thoaiPhe[id],'Thiếu NPC '+id)
  for(const s of npcSit){
   for(const qh of qhLabels){
    const line=chonThoaiPhe(id,s,qh,{cheDo:'that'})
    assert(line.length>0,'Thiếu thoại thật cho '+id+'.'+s+'.'+qh)
    const spar=chonThoaiPhe(id,s,qh,{cheDo:'thachDau'})
    assert(spar.length>0,'Thiếu thoại thách đấu cho '+id+'.'+s+'.'+qh)
   }
  }
 }
 // Kiểm tra alias mã NPC và quan hệ Vân Đằng thử sức (sự kiện 21)
 assert.equal(chuanHoaMaNpc('b11'),'cuu_liet')
 assert.equal(chuanHoaMaNpc('n6'),'van_dang')
 assert.equal(chuanHoaMaNpc('n2'),'dinh_vu')
 assert.notEqual(
  chonThoaiPhe('n6','mo','Thù',{cheDo:'that',uuTienDau:true}),
  chonThoaiPhe('n6','mo','Đồng minh',{cheDo:'that',uuTienDau:true})
 )
 assert.notEqual(
  chonThoaiPhe('n6','mo','Thường',{cheDo:'that',uuTienDau:true}),
  chonThoaiPhe('n6','mo','Thường',{cheDo:'thachDau',uuTienDau:true})
 )

 // Tích hợp thực tế trong thu-nghiem/thu.js + tương thích bản lưu cũ
 slot=0
 create(0,'Thử',[0,4,5])
 p.lv=12;rest()
 const oldSaveRaw=JSON.stringify({version:1,p,stash:[]})
 const decoded=decodeSave(oldSaveRaw)
 assert.equal(decoded.p.name,'Thử')

 // Lời nhắc khi gặp lại và dự báo đòn lớn: chỉ lời nói có nhãn.
 start(['b4','e0'],'trùm',12)
 const batAm=p.fight.es[0]
 batAm.intel={}
 thuVaoTran()
 const tenBatAm=thuTenQuai(batAm)
 assert.equal(thuKe[0].t,tenBatAm+' · '+thuMuu(batAm))
 batAm.tell='heavy'
 assert.equal(thuDauHieu(batAm,'heavy'),tenBatAm+' · '+thuTrongKich.b4)
 assert.match(thuTranDanh().chinh,new RegExp('class="duBao">'+tenBatAm+' · “[^”]+” Hắn đã rút kiếm'))
 assert.equal(thuDauHieu({id:'b0'},'heavy'),thuTrongKich.b0)
 p.fight=null
 start(['b0'],'trùm',12)
 p.fight.es[0].intel={}
 thuVaoTran()
 assert.equal(thuKe[0].t,thuThuTin.b0)
 p.fight=null

 // b11 hiển thị Cừu Liệt + mở trận theo lần đầu / từng thua / từng thắng
 start(['b11'],'trùm',12)
 thuVaoTran()
 assert.equal(thuTenQuai(p.fight.es[0]),'Cừu Liệt')
 assert(thuKe.some(l=>l.t.includes('Cừu Liệt · ')))
 assert(thoaiTrum.b11.loi.mo.some(c=>thuKe.some(l=>l.t.includes(c))))

 // Từng thắng ta -> gapLaiThang
 thuTrumThangTa.add('b11')
 thuVaoTran()
 assert(thoaiTrum.b11.loi.gapLaiThang.some(c=>thuKe.some(l=>l.t.includes(c))))

 // Từng thua ta (kể cả khi đã có báo cáo intel từ trận thắng) -> gapLaiThua
 thuTrumThangTa.delete('b11')
 p.nt.intel=[{id:'b11',weapon:1,actions:['hit'],strikes:[{el:-1,power:30}]}]
 p.slain.push('b11')
 thuVaoTran()
 assert(thoaiTrum.b11.loi.gapLaiThua.some(c=>thuKe.some(l=>l.t.includes(c))))

 // Phản ứng giữa trận: duoi50, duoi20, taThap, chet, thang
 const b=p.fight.es[0],f=p.fight
 b.hp=Math.floor(b.max*0.45);f.turn=1;f.voices={}
 const r50=thuDoiDap(f,b,true,false,false)
 assert(thoaiTrum.b11.loi.duoi50.some(c=>r50.includes(c)))
 b.hp=Math.floor(b.max*0.15);f.turn=3
 const r20=thuDoiDap(f,b,true,false,false)
 assert(thoaiTrum.b11.loi.duoi20.some(c=>r20.includes(c)))
 p.hp=Math.max(1,Math.floor(calc().hp*0.2));f.turn=5
 const rLow=thuDoiDap(f,b,false,false,true)
 assert(thoaiTrum.b11.loi.taThap.some(c=>rLow.includes(c)))
 const rDie=thuKetTran(b)
 assert(thoaiTrum.b11.loi.chet.some(c=>rDie.includes(c)))
 const rWin=thuTrumHaTa(b)
 assert(thoaiTrum.b11.loi.thang.some(c=>rWin.includes(c)))

 // Đổi nhân vật / bản lưu khác không mang theo vết thua trùm từ bản lưu cũ
 thuTrumThangTa.add('b11')
 slot=1
 create(1,'Nhân Vật Hai',[0,4,5])
 p.lv=12;rest()
 start(['b11'],'trùm',12)
 thuVaoTran()
 assert(thoaiTrum.b11.loi.mo.some(c=>thuKe.some(l=>l.t.includes(c))))

 for(const id of ['b8','liep0']){
  assert.equal(thuLoai[id],undefined)
  for(let c=0;c<thuDon.length;c++)
   assert.deepEqual(thuDonQuai(thuLoai[id],thuDon[c]),thuDon[c].chung,id+' lớp '+c)
 }
})()`,ctx)
console.log('OK: 28 bosses, 12 faction NPCs, first-person narration, old save compatibility')

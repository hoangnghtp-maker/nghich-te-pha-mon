// Đi một vòng game trong Chrome headless ở 390px và 1366px, chụp 6 ảnh và kiểm bản lưu sau khi tải lại trang.
// Dùng: node tools/check-web.js [URL] [thư mục ảnh]
//   URL mặc định là index.html trong máy; đưa link GitHub Pages để kiểm bản công khai.
// Các bước (bấm nút thật như người chơi): màn hình chính có số bản + SHA → tạo nhân vật → mở đầu (ảnh 1) →
// một trận dùng kỹ năng tới khi thấy ảnh hiệu ứng và biểu tượng trạng thái (ảnh 2) → mở túi thấy ảnh đồ (ảnh 3) →
// bấm Điểm lưu → tải lại trang → Tiếp Tục → nhân vật còn nguyên. Thoát mã ≠ 0 khi có mục không đạt.
const path=require('node:path'),fs=require('node:fs'),{withChrome}=require('../tests/browser.js')
const url=process.argv[2]||'file://'+path.join(__dirname,'..','index.html').replaceAll('\\','/')
const dir=path.resolve(process.argv[3]||path.join(__dirname,'..','design','ban-choi-v3'))
fs.mkdirSync(dir,{recursive:true})
const rows=[],bad=[]
const check=(name,ok,note='')=>{rows.push([name,ok?'ĐẠT':'KHÔNG',note]);if(!ok)bad.push(name)}
// Ảnh trên màn: số thẻ <img> đã nạp xong và số thẻ hỏng; còn chữ "THIẾU ẢNH" hay không.
const images=`(()=>{const a=[...document.images];return JSON.stringify({n:a.length,ok:a.filter(i=>i.complete&&i.naturalWidth>0).length,hong:a.filter(i=>i.complete&&!i.naturalWidth).map(i=>i.getAttribute('src')).slice(0,5),thieu:document.body.innerText.includes('THIẾU ẢNH')})})()`
const center=sel=>`(()=>{const b=${sel};if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return JSON.stringify({x:r.left+r.width/2,y:r.top+r.height/2})})()`
const byText=t=>`[...document.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith(${JSON.stringify(t)}))`
withChrome(async open=>{
 for(const [w,h] of [[390,844],[1366,900]]){
  const pg=await open(url,w,h),tag=w+'px • ',shot=name=>pg.shot(path.join(dir,name+'_'+w+'.png'))
  const tap=async sel=>{const at=JSON.parse(await pg.ev(center(sel))||'null');if(!at)return false;await pg.tap(at.x,at.y);return true}
  await pg.ev('localStorage.clear();1');await pg.reload()
  // 1. Màn hình chính: số phiên bản + SHA rút gọn.
  const ver=await pg.ev("document.querySelector('.ver')?.textContent||''")
  check(tag+'màn hình chính hiện số bản + SHA',/ • [0-9a-f]{7}$/.test(ver),ver)
  // 2. Tạo nhân vật bằng nút thật.
  for(const b of ['Game Mới','Tạo nhân vật','Pháp Sư','Lữ Khách','Minh Mẫn','Tĩnh Tâm','Lưu tại Chuông']){if(!await tap(byText(b)))check(tag+'bấm "'+b+'"',false,'không thấy nút');await pg.sleep(150)}
  await pg.sleep(1800)
  const made=JSON.parse(await pg.ev("JSON.stringify({co:!!p,lop:p&&classes[p.c].name,cho:p?p.queue.length:0,o:slot})"))
  check(tag+'tạo nhân vật',made.co&&made.lop==='Pháp Sư',made.lop+' • ô '+(made.o+1))
  // 3. Mở đầu: có trang thoại đang đọc và ảnh hiện.
  let im=JSON.parse(await pg.ev(images))
  check(tag+'mở đầu: đang đọc truyện, ảnh hiện',made.cho>0&&im.ok>0&&!im.hong.length&&!im.thieu,made.cho+' trang chờ • '+im.ok+'/'+im.n+' ảnh'+(im.thieu?' • còn THIẾU ẢNH':''))
  await shot('1_mo_dau')
  // Đọc hết mở đầu bằng nút "Tiếp tục" của trình đọc.
  for(let i=0;i<400&&await pg.ev('p.queue.length>0||p.scene!==null');i++){if(!await pg.click('Tiếp tục')&&!await pg.click('Bỏ qua mở đầu'))break;await pg.sleep(30)}
  check(tag+'đọc hết mở đầu, về trấn',await pg.ev('p.queue.length===0&&p.scene===null&&atBell()'))
  // 4. Một trận: quái thường của vùng đầu, bấm thật nút kỹ năng tới khi cùng lúc thấy ảnh hiệu ứng và biểu tượng trạng thái.
  await pg.ev("start(['e3','e4'],'săn',p.lv);render();1");await pg.sleep(300)
  for(let i=0;i<200&&await pg.ev('p.queue.length>0');i++){await pg.click('Tiếp tục');await pg.sleep(30)}
  let seen=null
  for(let turn=0;turn<25&&!seen&&await pg.ev('!!p.fight');turn++){
   const skill=['Ấn Lửa','Ấn Độc','Ấn Băng','Ấn Sét'][turn%4]
   if(!await tap(byText(skill)))await tap(byText('Đòn thường'))
   for(let k=0;k<6&&!seen;k++){
    const s=JSON.parse(await pg.ev(`(()=>{const f=[...document.querySelectorAll('#fxLayer .fxSkill')].map(n=>(n.querySelector('img')?.getAttribute('src'))||getComputedStyle(n).backgroundImage).filter(s=>/assets\\/fx\\//.test(s));const st=[...document.querySelectorAll('.st')].filter(n=>n.getBoundingClientRect().width>0);const sti=st.filter(n=>/assets\\/status\\//.test(n.outerHTML+getComputedStyle(n).backgroundImage));return JSON.stringify({fx:f.slice(0,2),st:st.length,sti:sti.length,id:st[0]?.dataset.st})})()`))
    if(s.fx.length&&s.st&&s.sti)seen={...s,turn:turn+1,skill};else await pg.sleep(40)
   }
  }
  if(seen)await shot('2_tran_ky_nang_trang_thai')
  check(tag+'trận: thấy ảnh hiệu ứng kỹ năng + biểu tượng trạng thái',!!seen,seen?seen.skill+' lượt '+seen.turn+' • '+seen.fx[0].replace(/^.*assets/,'assets').replace(/["')]+$/,'')+' • '+seen.st+' biểu tượng ('+seen.id+')':'không bắt được')
  // Chạm biểu tượng trạng thái: hiện tên + mô tả.
  await pg.sleep(700)
  if(await pg.ev("!!document.querySelector('.st')")){await pg.ev("document.querySelector('.st').click();1");await pg.sleep(150)
   const tip=await pg.ev("(document.querySelector('#stTip')||{}).textContent||''");check(tag+'chạm biểu tượng hiện tên trạng thái',tip.length>3,tip.slice(0,60));await pg.ev("document.querySelector('#stTip')?.remove();1")}
  // Kết thúc trận (không cần thắng): rời trận, hồi sức, về trấn.
  await pg.ev("p.fight=null;p.dead=false;loss='';p.scene=null;while(p.queue.length)endReading(p);rest();panel='';render();1");await pg.sleep(300)
  // 5. Túi đồ: thêm vài món mẫu đủ phẩm rồi mở bằng nút thật; ảnh đồ phải hiện.
  await pg.ev(`(()=>{const u=unique(uniques[0]);u.known=true;const S=sets[0],s=make(baseOf({id:S.parts[0]}),3,S);s.known=true;const r=make(bases[41],2);r.known=true;const m=make(bases[20],1);m.known=true
   const W=words[0],wb=make(bases.find(b=>b.t===W.t));wb.sockets=W.runes.slice();wb.word=W.id;wb.power=W.power;wb.r=5;wb.known=true;renameItem(wb)
   for(const x of [u,s,r,m,wb,{id:'g3'},{id:'r5'}])give(x);render()})()`)
  await tap(byText('Túi'));await pg.sleep(500)
  await pg.ev("sel=p.bag.findIndex(x=>x.unique);render();1");await pg.sleep(900)
  const bag=JSON.parse(await pg.ev(`(()=>{const a=[...document.querySelectorAll('aside .bag img')];return JSON.stringify({o:document.querySelectorAll('aside .bag button').length,anh:a.filter(i=>i.complete&&i.naturalWidth>0).length,thieu:document.querySelector('aside').innerText.includes('THIẾU ẢNH')})})()`))
  check(tag+'túi đồ: ô nào cũng có ảnh đồ',bag.o>0&&bag.anh===bag.o&&!bag.thieu,bag.anh+'/'+bag.o+' ô có ảnh')
  await pg.ev("document.querySelector('aside').scrollTop=0;1");await shot('3_tui_do')
  await pg.click('Đóng ×');await pg.ev("panel='';render();1");await pg.sleep(200)
  // 6. Lưu ở điểm lưu → tải lại trang → Tiếp Tục → nhân vật còn.
  const before=JSON.parse(await pg.ev("JSON.stringify({ten:p.name,lv:p.lv,tui:p.bag.length,vang:p.gold})"))
  await pg.ev("window.alert=m=>{window.__alert=m};1")
  const tapped=await tap(byText('Điểm lưu'));await pg.sleep(300)
  const said=await pg.ev("window.__alert||''")
  check(tag+'bấm Điểm lưu',tapped&&said.startsWith('Đã lưu'),said)
  await pg.reload()
  const raw=await pg.ev("(localStorage.getItem('vongtrieu.1.chuong')||'').length")
  check(tag+'tải lại trang: khoá vongtrieu.1.chuong còn',raw>100,raw+' ký tự')
  await tap(byText('Tiếp Tục'));await pg.sleep(900)
  const after=JSON.parse(await pg.ev("JSON.stringify(p?{ten:p.name,lv:p.lv,tui:p.bag.length,vang:p.gold}:null)"))
  check(tag+'Tiếp Tục: nhân vật và túi đồ còn nguyên',JSON.stringify(after)===JSON.stringify(before),JSON.stringify(after))
  im=JSON.parse(await pg.ev(images))
  check(tag+'sau tải lại: ảnh hiện, không ảnh hỏng',im.ok>0&&!im.hong.length&&!im.thieu,im.ok+'/'+im.n+' ảnh')
  check(tag+'không tràn ngang',await pg.ev('document.documentElement.scrollWidth-innerWidth')<=0)
  check(tag+'không file nào tải lỗi (HTTP ≥ 400)',!pg.failed.length,pg.failed.slice(0,3).join(' | '))
  check(tag+'console không lỗi',!pg.errs.length,pg.errs.slice(0,2).join(' | '))
  pg.close()
 }
 console.log('Địa chỉ: '+url+'\nẢnh chụp: '+dir)
 const wide=Math.max(...rows.map(r=>r[0].length))
 for(const r of rows)console.log(r[0].padEnd(wide)+' | '+r[1]+(r[2]?' • '+r[2]:''))
 if(bad.length){console.log('\nKHÔNG ĐẠT: '+bad.join('; '));process.exitCode=1}else console.log('\nĐẠT: '+rows.length+' mục.')
}).catch(e=>{console.error('LỖI: '+e.message);process.exit(1)})

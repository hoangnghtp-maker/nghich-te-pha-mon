// Kiểm BẢN THỬ GIAO DIỆN: MỘT KHUNG, KHÔNG CUỘN.
// Mở Chrome headless ở 390×844, 360×740, 1366×768; đi qua mọi màn trong phạm vi bản thử và mọi trang lật của từng màn.
// Mỗi màn kiểm: trang không cao/rộng hơn màn hình; không phần tử nào tràn/cắt; không overflow:auto/scroll; mọi nút nằm trong
// vùng của nó; vùng lựa chọn ≤ 6 nút; 4 vùng không đổi vị trí; cỡ chữ đúng luật; không chữ cấm.
// Dùng: node tests/no-scroll.js [URL] [--shots <thư mục>]   (ảnh chỉ chụp ở 390×844). Có lỗi thì exit 1.
const path=require('node:path'),fs=require('node:fs'),{withChrome}=require('./browser.js')
const args=process.argv.slice(2),si=args.indexOf('--shots'),dir=si<0?null:path.resolve(args[si+1])
const url=args.find((a,i)=>!a.startsWith('--')&&i!==si+1)||'file://'+path.join(__dirname,'..','thu-nghiem','index.html').replaceAll('\\','/')
if(dir)fs.mkdirSync(dir,{recursive:true})
const rows=[],bad=[];let buoc=''
const check=(name,ok,note='')=>{rows.push((ok?'ĐẠT  ':'KHÔNG')+' • '+name+(note?' • '+note:''));if(!ok)bad.push(name+(note?' • '+note:''))}
const NPC='Ôn Lam|Bắc Thần|Đỉnh Vũ|Thanh Liên|Tiêu Dật|Huyền Mặc|Vân Đằng|Tử Vân'
const cam=[/chuông/i,/biển treo/i,/khắc tên/i,/người chơi/i,/mặt xăm|khăn chàm|tóc tết|mắt vàng|sẹo dài|má hóp|tóc bạc|tai khuyết|da đồng/i,new RegExp('•\\s*('+NPC+')\\s*($|\\n)','m'),/Y Sư/,/Trước mùa nước|Trái Đất/,/Vô Ảnh Tân bến|Vô Ảnh Tân • Vô Ảnh Tân/]
// Chữ hệ thống không được nằm trong LỜI KỂ của trận (chỉ được nằm trong ô chi tiết quái).
const heThong=/sắp hút sinh lực|cấm hồi|hoặc khóa|ĐÒN MẠNH|Lượt tới|Kháng \d|→/i
// Chạy trong trang: đo một màn.
const DO=`(()=>{
 const out=[],W=innerWidth,H=innerHeight,k=document.querySelector('.thuKhung')
 if(!k)return {out:['không có khung .thuKhung']}
 const se=document.scrollingElement
 if(se.scrollHeight>H)out.push('trang cao '+se.scrollHeight+' > '+H)
 if(se.scrollWidth>W)out.push('trang rộng '+se.scrollWidth+' > '+W)
 if(scrollY||scrollX)out.push('trang đã bị cuộn '+scrollX+','+scrollY)
 const kr=k.getBoundingClientRect()
 if(Math.abs(kr.height-H)>1||kr.top)out.push('khung cao '+kr.height+' ở y='+kr.top+', màn '+H)
 const ten=e=>e.tagName.toLowerCase()+(e.className&&e.className.baseVal==null?'.'+String(e.className).trim().replace(/\\s+/g,'.'):'')+(e.tagName==='BUTTON'?'«'+e.textContent.trim().slice(0,18)+'»':'')
 const vung=[...k.children].map(e=>{const r=e.getBoundingClientRect();return [Math.round(r.top),Math.round(r.height)]})
 if(k.children.length!==4)out.push('khung có '+k.children.length+' vùng')
 const nut=k.querySelectorAll('.thuChon button').length,o=k.querySelectorAll('.thuChon>*').length
 if(o>6)out.push('vùng lựa chọn có '+o+' ô')
 for(const e of [k,...k.querySelectorAll('*')]){
  const cs=getComputedStyle(e)
  if(cs.display==='none'||cs.display==='inline'||cs.display==='contents'||e.closest('[hidden]'))continue
  for(const p of ['overflowX','overflowY'])if(cs[p]==='auto'||cs[p]==='scroll')out.push(p+':'+cs[p]+' ở '+ten(e))
  if(!e.clientHeight||!e.clientWidth)continue
  if(e.closest('.art')||e.closest('.st')||e.closest('.cau'))continue
  if(e.scrollHeight>e.clientHeight+1)out.push('tràn dọc '+e.scrollHeight+'>'+e.clientHeight+' ở '+ten(e))
  if(e.scrollWidth>e.clientWidth+1)out.push('tràn ngang '+e.scrollWidth+'>'+e.clientWidth+' ở '+ten(e))
  if(e.scrollTop||e.scrollLeft)out.push('đã cuộn bên trong '+ten(e))
 }
 // Mọi nút, ô chữ nằm trọn trong vùng chứa nó và trong màn hình.
 for(const e of k.querySelectorAll('button,input,[data-o],.thuTop b,.thuTop span')){
  if(e.closest('[hidden]'))continue
  const r=e.getBoundingClientRect();if(!r.width&&!r.height)continue
  const v=e.closest('.thuTop,.thuChinh,.thuChon,.thuDay').getBoundingClientRect()
  if(r.top<v.top-1||r.bottom>v.bottom+1||r.left<v.left-1||r.right>v.right+1||r.bottom>H+1||r.right>W+1)out.push('nằm ngoài vùng: '+ten(e)+' '+Math.round(r.top)+'–'+Math.round(r.bottom)+' / vùng '+Math.round(v.top)+'–'+Math.round(v.bottom))
  if(e.tagName==='BUTTON'&&!e.closest('.khoa')){ // bấm được: điểm giữa nút không bị thứ khác che
   const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)
   if(t&&!e.contains(t)&&!t.closest('#fxLayer'))out.push('nút bị che: '+ten(e)+' bởi '+ten(t))
   if(e.closest('.thuChon,.thuDay')&&r.height<35.5)out.push('nút thấp '+r.height+' : '+ten(e))
  }
 }
 // Cỡ chữ
 const fs=e=>parseFloat(getComputedStyle(e).fontSize)
 const than=[...k.querySelectorAll('.van .cau,.van p,.chiTiet span:not(.nm),.dongs p,.van.ct span:not(.nm),.nhan,.chiSo')].filter(e=>!e.closest('[hidden]')).map(fs)
 const tdBang=[...k.querySelectorAll('.nm,.tabCon>b,.gap .ten b')].map(fs)
 const nutFs=[...k.querySelectorAll('.thuChon button')].map(fs)
 const td=[...k.querySelectorAll('.thuTop b')].map(fs).concat(tdBang)
 const lat={};for(const b of k.querySelectorAll('[data-lat]'))lat[b.dataset.lat]=thuSoTr[b.dataset.lat]||1
 return {out:[...new Set(out)],vung,nut,than:than.length?[Math.min(...than),Math.max(...than)]:[0,0],nutFs:nutFs.length?[Math.min(...nutFs),Math.max(...nutFs)]:[0,0],td,lat,chu:k.innerText,ke:[...k.querySelectorAll('.van.ke')].map(e=>e.innerText).join(' '),aside:document.querySelectorAll('aside').length}
})()`
async function walk(open,W,H){
 const pg=await open(url,W,H),ev0=pg.ev;pg.ev=e=>Promise.race([(process.env.NS_LOG==='2'&&console.error('  ev',e.slice(0,90).replace(/\n/g,' ')),ev0(e)),new Promise((_,r)=>setTimeout(()=>r(new Error('trang treo quá 20 giây ở: '+e.slice(0,120))),20000))])
 const tag=W+'×'+H,mobile=W<600,chup=dir&&W===390
 let vung0=null,soMan=0,soAnh=0,maxThan=0
 const click=async t=>{const ok=await pg.click(t);await pg.sleep(90);return ok}
 const must=async t=>{if(!await click(t))check(tag+' • bấm "'+t+'"',false,'không thấy nút')}
 const js=async e=>{const v=await pg.ev('(()=>{'+e+';render();return 1})()');await pg.sleep(90);return v}
 // Đo màn hiện tại và MỌI trang lật của nó.
 const man=async(name,o={})=>{
  await pg.sleep(o.cho||60)
  let d=await pg.ev(DO);const keys=Object.keys(d.lat||{})
  const mot=async(d,sub)=>{
   const n=tag+' • '+name+sub;soMan++;buoc=name+sub
   if(process.env.NS_LOG)console.error(n)
   if(d.out.length){check(n,false,d.out.slice(0,4).join(' ; '));return}
   if(o.tran!==false){if(!vung0)vung0=d.vung;else if(JSON.stringify(vung0)!==JSON.stringify(d.vung))check(n+' • 4 vùng đổi vị trí',false,JSON.stringify(d.vung)+' ≠ '+JSON.stringify(vung0))}
   if(d.than[1]>maxThan)maxThan=d.than[1]
   if(mobile&&d.than[1]>15)check(n+' • thân chữ '+d.than[1]+'px > 15px',false)
   if(d.than[0]&&d.than[0]<11.5)check(n+' • chữ nhỏ quá '+d.than[0]+'px',false)
   if(d.nut&&(d.nutFs[0]<13||d.nutFs[1]>14))check(n+' • chữ nút '+d.nutFs.join('–')+'px ngoài 13–14px',false)
   if(d.td.some(v=>v<16||v>18))check(n+' • tiêu đề '+d.td+'px ngoài 16–18px',false)
   if(d.aside)check(n+' • có bảng đè (aside)',false)
   for(const r of cam){const m=d.chu.match(r);if(m)check(n+' • chữ cấm',false,String(r)+' → '+d.chu.slice(Math.max(0,m.index-30),m.index+40).replace(/\n/g,' '))}
   const m=d.ke.match(heThong);if(m)check(n+' • lời kể lòi chữ hệ thống',false,d.ke.slice(Math.max(0,m.index-30),m.index+40))
  }
  await mot(d,'')
  if(chup&&o.anh!==false){soAnh++;await pg.shot(path.join(dir,String(soAnh).padStart(2,'0')+'_'+name.replace(/[^\p{L}\p{N}]+/gu,'_')+'.png'))}
  for(const key of keys)for(let i=1;i<d.lat[key];i++){
   await pg.ev(`(()=>{thuLatToi(${JSON.stringify(key)},1);render();return 1})()`);await pg.sleep(50)
   const e=await pg.ev(DO);await mot(e,' • trang '+(i+1)+'/'+d.lat[key]+' của '+key)
   if(chup&&o.anhTrang&&i===1){soAnh++;await pg.shot(path.join(dir,String(soAnh).padStart(2,'0')+'_'+name.replace(/[^\p{L}\p{N}]+/gu,'_')+'_trang2.png'))}
  }
  for(const key of keys)if(d.lat[key]>1)await pg.ev(`(()=>{thuTrang[${JSON.stringify(key)}]=0;render();return 1})()`)
  return d
 }
 // Bảo đảm đang trong một trận ở Lô Hoa Lâm, hai bên đầy máu (để các bước kiểm sau không phụ thuộc may rủi).
 const coTran=()=>js(`p.queue=[];if(loss){loss='';thuNga=null}if(!p.fight){if(p.map!==1){thuVe('ben');travel(1)}p.at='';field(false);thuKe=[]}p.hp=calc().hp;p.mp=calc().mp;p.fight.cd={};p.fight.fx={};p.fight.es.forEach(x=>x.hp=x.max)`)
 const tab=async v=>js(`if(panel!==${JSON.stringify(v)})thuMoBang(${JSON.stringify(v)})`)

 // ── Tạo nhân vật ──
 await pg.ev('localStorage.clear();1');await pg.reload() // mỗi khung nhìn bắt đầu từ máy trống, khỏi gặp hộp hỏi ghi đè ô lưu
 if(process.env.NS_LOG)console.error(tag,'đã mở trang',await pg.ev('document.querySelector("#app").innerText.slice(0,80)'))
 await must('Game Mới');await must('Tạo nhân vật');await pg.sleep(500)
 if(process.env.NS_LOG)console.error(tag,await pg.ev("document.querySelector(\"#app\").innerText.slice(0,80)"))
 for(let c=0;c<5;c++){await js('thuTao=0;chosen='+c);await man('tạo nhân vật • lớp '+c,{anh:c===0})}
 await js('thuTao=1');await man('tạo nhân vật • xuất thân',{anh:false})
 await js('thuTao=2');await man('tạo nhân vật • đặc tính',{anh:false})
 await js('thuTao=0;chosen=0');await must('Lên đường');await pg.sleep(300)
 // ── Mở đầu: đọc hết từng trang ──
 let d=await man('mở đầu • trang 1')
 check(tag+' • tiêu đề mở đầu theo lore mới',/Ngày khe nứt mở/.test(d.chu||''),(d.chu||'').slice(0,40))
 for(let i=0;i<120&&await pg.ev('p.queue.length>0');i++){await click('Tiếp tục');await man('đọc truyện '+await pg.ev('p.queue[0]||"hết"')+' • '+i,{anh:false})}
 // ── Trấn ──
 d=await man('bến Vô Ảnh Tân (sáng)')
 check(tag+' • thanh trên ghi "Bến Vô Ảnh Tân"',d.chu.startsWith('Bến Vô Ảnh Tân'),d.chu.slice(0,30))
 await js('p.seconds=3*180');await man('bến Vô Ảnh Tân (tối)');await js('p.seconds=0')
 // a) Nhận việc ở Ôn Lam: lời giao việc chỉ hiện một lần, không bật trang thoại cũ.
 await must('Lại chỗ Ôn Lam');d=await man('chỗ Ôn Lam • lời mời')
 const moi='Liễu Bi là tấm bia đá'
 check(tag+' • lời giao việc hiện theo kiểu mới',d.chu.includes(moi))
 await must('Nhận lời ra Liễu Bi');d=await man('chỗ Ôn Lam • vừa nhận việc')
 check(tag+' • nhận việc xong không bật trang thoại cũ',await pg.ev('p.queue.length===0&&p.quests[0]===1&&!document.querySelector(".reader")'),await pg.ev('p.queue.join()'))
 check(tag+' • lời giao việc không lặp lại',!d.chu.includes(moi)&&!/Khảo sát Liễu Bi[\s\S]*Khảo sát Liễu Bi/.test(d.chu))
 for(let i=0;i<3;i++){await must('Hỏi chuyện');await man('chỗ Ôn Lam • hỏi chuyện '+i,{anh:false})}
 await must('Rủ một người đi cùng');await man('chỗ Ôn Lam • rủ người');await must('Thôi, để sau')
 await must('Quay ra bến')
 // Từng chỗ NPC (ngày và đêm)
 const noi=[['Ghé lò rèn','lò rèn • Đỉnh Vũ','Rời lò rèn'],['Vào quán thuốc','quán thuốc • Thanh Liên','Rời quán thuốc']]
 for(const [vao,ten,ra] of noi){
  await must(vao);d=await man(ten)
  if(ten.includes('Đỉnh Vũ'))check(tag+' • Đỉnh Vũ không bị gọi "ông"',!/(^|[\s“"(])[Ôô]ng(?=[\s,.!?])/.test(d.chu)&&!/Nhóc/.test(d.chu))
  await js('p.seconds=3*180');await man(ten+' (tối)',{anh:false});await js('p.seconds=0')
  for(let i=0;i<2;i++){await must('Hỏi chuyện');await man(ten+' • hỏi chuyện '+i,{anh:false})}
  if(vao==='Ghé lò rèn'){await must('Nhờ sửa và rèn đồ');await man('lò rèn • sửa đồ');await must('Thôi không sửa nữa')}
  else{await must('Nhờ chữa thương');await man(ten+' • chữa thương',{anh:false})}
  await must(ra)
 }
 await must('Đi dọc dãy chợ');await man('dãy chợ')
 for(const [vao,ten] of [['Tới quầy Bắc Thần','quầy Bắc Thần'],['Xem hàng của Tiêu Dật','Tiêu Dật'],['Vào kho gặp Huyền Mặc','kho • Huyền Mặc'],['Lại hiên chỗ Tử Vân','Tử Vân']]){
  await must(vao);await man(ten,{anh:ten!=='Tiêu Dật'})
  await must('Hỏi chuyện');await man(ten+' • hỏi chuyện',{anh:false})
  if(ten==='quầy Bắc Thần'){await must('Xem hàng');await man('quầy Bắc Thần • xem hàng',{anhTrang:false});await js('thuSel={k:"hang",i:8}');await man('quầy Bắc Thần • chọn một món',{anh:false});await must('Mua');await man('quầy Bắc Thần • vừa mua',{anh:false});await must('Thôi không mua nữa')}
  if(ten==='Tiêu Dật'){await must('Mua một cái bọc');await man('Tiêu Dật • mua bọc',{anh:false})}
  if(ten==='Tử Vân'){await must('Nhận lời tìm hòm');await man('Tử Vân • nhận việc',{anh:false});check(tag+' • nhận việc Tử Vân không bật trang thoại cũ',await pg.ev('p.queue.length===0'),await pg.ev('p.queue.join()'))}
  if(ten==='kho • Huyền Mặc'){await must('Mở kho gửi đồ');await man('kho chung mở từ Huyền Mặc',{anh:false});await must('Đóng bảng')}
  await must('Quay ra dãy chợ')
 }
 await must('Quay ra bến');await must('Ra cầu đò');await man('cầu đò')
 await must('Lại nói với Vân Đằng');await man('Vân Đằng',{anh:false});await must('Hỏi chuyện');await man('Vân Đằng • hỏi chuyện',{anh:false});await must('Quay lại cầu đò')
 await js('p.battles++') // đã có việc chưa được giữ lại → người lái đò nhắc
 await must('Xuống đò đi Lô Hoa Lâm');await man('cầu đò • nhắc buộc vải',{anh:false});await must('Thôi, quay lại')
 await must('Buộc vải vào cọc mốc');await man('cầu đò • đã buộc vải',{anh:false})
 // ── Các tab ──
 // Túi: nhồi đủ loại đồ để có nhiều trang.
 await js(`for(let i=0;i<34;i++)give(make(rollBase(0),i%3));const u=make(baseOf({id:uniques[0].base}),4,uniques[0]);u.known=true;give(u);for(const x of p.bag)x.known=true;give({id:gems[0].id});give({id:runes[0].id})`)
 await tab('Túi');await js(`thuTab.tui='tui';thuSel=null`);const t0=await man('Túi • chưa chọn')
 const ct0=await pg.ev(`(()=>{const r=document.querySelector('.oChiTiet').getBoundingClientRect();return [r.top,r.left,r.width,r.height,document.querySelector('.chiTiet').innerText,document.querySelectorAll('.thuKhung,.oChiTiet,aside,.bang').length].join('|')})()`)
 await pg.ev(`(()=>{document.querySelectorAll('.luoi button.o')[p.bag.findIndex(x=>isGear(x)&&baseOf(x).t!==15)].click();return 1})()`);await pg.sleep(120)
 d=await man('Túi • đang chọn một món')
 const ct1=await pg.ev(`(()=>{const r=document.querySelector('.oChiTiet').getBoundingClientRect();return [r.top,r.left,r.width,r.height,document.querySelector('.chiTiet').innerText,document.querySelectorAll('.thuKhung,.oChiTiet,aside,.bang').length].join('|')})()`)
 const a=ct0.split('|'),b=ct1.split('|')
 check(tag+' • bấm món đồ: ô chi tiết ở nguyên chỗ',a.slice(0,4).join()===b.slice(0,4).join(),a.slice(0,4)+' → '+b.slice(0,4))
 check(tag+' • bấm món đồ: mô tả hiện ngay trong ô chi tiết',a[4]!==b[4]&&b[4].length>10&&!b[4].includes('Chạm vào một món'))
 check(tag+' • bấm món đồ: không có bảng mới',a[5]===b[5]&&b[5]==='3',a[5]+' → '+b[5])
 check(tag+' • nút Trang bị / Bán / Gửi kho hiện kèm',['Trang bị','Bán','Gửi kho'].every(s=>d.chu.includes(s)))
 await js(`thuSel={k:'tui',i:p.bag.length-3}`);await man('Túi • món đồ bộ (mô tả dài)',{anhTrang:true})
 await js(`thuSel={k:'tui',i:p.bag.findIndex(x=>isGear(x)&&x.sockets.includes(null))}`);d=await man('Túi • món có lỗ',{anh:false})
 if(await pg.ev(`p.bag.some(x=>isGear(x)&&x.sockets.includes(null))`)){check(tag+' • nút Khảm hiện ở món có lỗ',d.chu.includes('Khảm'));await must('Khảm');await man('Túi • chọn ngọc để khảm',{anh:false});await must('Thôi không khảm')}
 await js(`thuSel={k:'tui',i:p.bag.findIndex(x=>isGear(x)&&baseOf(x).t!==15)}`);await must('Trang bị');await man('Túi • vừa trang bị',{anh:false})
 await js(`thuSel={k:'tui',i:0}`);await must('Gửi kho');await js(`thuSel={k:'tui',i:0}`);await must('Gửi kho')
 await js(`thuTab.tui='kho';thuSel=null`);await man('Kho chung');await js(`thuSel={k:'kho',i:0}`);await man('Kho chung • chọn một món',{anh:false})
 await js(`thuTab.tui='ruong';thuSel=null`);await man('Rương riêng',{anh:false})
 await js(`thuTab.tui='tui';thuSel={k:'mac',i:Object.keys(p.eq)[0]}`);await man('Túi • chọn món đang mặc',{anh:false})
 await tab('Nhân vật')
 for(const [id,ten] of [['cs','Chỉ số'],['cd','Chiến đấu'],['dt','Đặc tính'],['ht','Huyết Tế']]){await js(`thuTab.nv='${id}';thuSel=null`);await man('Nhân vật • '+ten,{anh:id==='cs'||id==='ht'})}
 await tab('Kỹ năng')
 for(let i=0;i<3;i++){await js(`thuTab.kn=${i};thuSel=null`);await man('Kỹ năng • nhánh '+(i+1),{anh:i===0})}
 await js(`thuTab.kn=0;thuSel=null`);d=await man('Kỹ năng • trước khi học',{anh:false})
 await must('Học');d=await man('Kỹ năng • vừa học');check(tag+' • Kỹ năng có nút Nâng/Gán phím sau khi học',/Gán phím/.test(d.chu)||await pg.ev('p.hot===skills[p.c*27].i'))
 // Màn Kỹ năng mới: đo cả 135 kỹ năng (mọi lớp, mọi nhánh, mọi trang lật của ô chi tiết); mô tả phải đọc từ dữ liệu.
 const lop0=await pg.ev('p.c'),hoc0=await pg.ev('JSON.stringify(p.learn)')
 for(let i=0;i<135;i++){
  await js(`p.c=${Math.floor(i/27)};p.learn={${i}:3,${i-i%9}:5,${i-i%9+1}:5,${i-i%9+2}:5};thuTab.kn=${Math.floor(i%27/9)};thuSel={k:'kn',i:${i}}`)
  d=await man('Kỹ năng • k'+i,{anh:[6,35,66,99,112].includes(i),anhTrang:true})
  // Gom chữ của mọi trang lật trong ô chi tiết rồi so với dữ liệu.
  let chu=d.chu
  for(const key of Object.keys(d.lat||{}))for(let j=1;j<d.lat[key];j++){await pg.ev(`(()=>{thuLatToi(${JSON.stringify(key)},1);render();return 1})()`);await pg.sleep(40);chu+=' '+await pg.ev('document.querySelector(".thuKhung").innerText')}
  d.chu=chu
  const t=JSON.parse(await pg.ev(`JSON.stringify(skillLines(skills[${i}],p.learn[${i}]+rankExtra(calc(),skills[${i}])))`)),thay=d.chu.replace(/\s+/g,' ')
  if(/\{|undefined|NaN|cộng thêm 5% sát thương cho chiêu này/.test(d.chu))check(tag+' • Kỹ năng k'+i+' • mô tả còn khuôn cũ hoặc ô chưa điền',false)
  for(const [ten,dong] of [['phần chính',t.main],['hiệu ứng phụ',t.sub],...t.res.map(r=>['cộng hưởng',r])])if(!thay.includes(dong.replace(/\s+/g,' ')))check(tag+' • Kỹ năng k'+i+' • không thấy '+ten+' đọc từ dữ liệu',false,dong.slice(0,50))
 }
 await js(`p.c=${lop0};p.learn=${hoc0};thuTab.kn=0;thuSel=null`)
 // Màn Túi mới: ô Tay trái. Món cầm được/không cầm được ghi rõ; lắp sai thì món ở nguyên và có câu báo ngắn.
 await tab('Túi')
 await js(`p.c=0;p.lv=30;p.stats=[90,90,90,90];if(p.eq[3]){p.box.push(p.eq[3]);delete p.eq[3]}for(const t of [1,7,10,0]){const x=make(bases[t],0);x.known=true;p.bag.push(x)}p.bag.push(Object.assign(make(bases.find(b=>b.t===17),0),{known:true}));thuTab.tui='tui';thuSel={k:'tui',i:p.bag.length-5}`)
 await must('Trang bị')
 await js(`thuSel={k:'tui',i:p.bag.findIndex(x=>x.id==='i7')}`);d=await man('Túi • thương hai tay');check(tag+' • Túi ghi rõ vũ khí hai tay',d.chu.includes('Vũ khí hai tay • khóa tay trái'))
 await must('Cầm tay trái');d=await man('Túi • lắp sai tay trái');check(tag+' • lắp sai: có câu báo, món ở nguyên',d.chu.includes('Vũ khí hai tay không cầm được ở tay trái.')&&await pg.ev(`p.bag.some(x=>x.id==='i7')&&!p.eq[3]`))
 await js(`thuSel={k:'tui',i:p.bag.findIndex(x=>x.id===bases.find(b=>b.t===17).id)}`);d=await man('Túi • pháp khí sai lớp',{anh:false});check(tag+' • Túi ghi món không cầm được tay trái',/Tay trái: không/.test(d.chu))
 await must('Trang bị');d=await man('Túi • pháp khí sai lớp • sau khi bấm',{anh:false});check(tag+' • sai lớp: có câu báo, món ở nguyên',d.chu.includes('Cuồng Chiến không cầm pháp khí ở tay trái.')&&await pg.ev(`!p.eq[3]`))
 await js(`thuSel={k:'tui',i:p.bag.findIndex(x=>x.id==='i0')}`);d=await man('Túi • kiếm cầm được tay trái',{anh:false});check(tag+' • Túi ghi món cầm được tay trái',d.chu.includes('Tay trái: cầm được'))
 await must('Cầm tay trái');d=await man('Túi • song thủ');check(tag+' • song thủ: kiếm vào ô Tay trái',await pg.ev(`p.eq[3]?.id==='i0'&&calc().dual`))
 await js(`delete p.eq[3];p.bag=p.bag.filter(x=>!['i0','i7','i10',bases.find(b=>b.t===17).id].includes(x.id));p.lv=1;thuSel=null`)
 await tab('Nhiệm vụ');await man('Nhiệm vụ')
 await tab('Bản đồ');await man('Bản đồ');await js(`thuSel={k:'bd',i:1}`);await man('Bản đồ • chọn Lô Hoa Lâm',{anh:false})
 await tab('Nhật ký');await js(`for(let i=0;i<40;i++)log('Dòng ghi chép thử số '+i+' để kiểm lật trang.')`);await man('Nhật ký');await js(`thuTab.nk='tc'`);await man('Nhật ký • tuỳ chọn',{anh:false});await js(`thuTab.nk='ghi';panel=''`)
 // ── Lô Hoa Lâm ──
 await js(`thuVe('ben');travel(1)`);d=await man('Lô Hoa Lâm')
 await must('Lục bụi lau');await man('Lô Hoa Lâm • lục bụi lau',{anh:false})
 // c) Trước cấp 3: 60 trận thử, trận nào cũng 1 quái thường.
 const dau=await pg.ev(`(()=>{const bad=[];for(let i=0;i<60;i++){field(false);const f=p.fight;if(f.es.length!==1||f.es[0].aff||f.es[0].grade||f.es[0].tier>0||f.es[0].elite)bad.push(f.es.map(x=>x.id+(x.aff||'')+(x.grade||'')).join('+'));if(!incoming)bad.push('?');p.fight=null}return bad.join(' ')})()`)
 check(tag+' • cấp 1: 60 trận đều 1 quái thường, không tinh anh',dau==='',dau)
 await must('Lần theo vết kéo');d=await man('trận • mở đầu')
 check(tag+' • cấp 1 không hiện ấn và bom',!/Ấn |bom/i.test(await pg.ev(`document.querySelector('.thuChon').innerText`)),await pg.ev(`document.querySelector('.thuChon').innerText.replace(/\\n/g,' | ')`))
 check(tag+' • trận ≤ 6 nút hành động',d.nut<=6,String(d.nut))
 // Bấm vào quái: ô chi tiết luật chơi, rồi quay lại lời kể.
 await pg.ev(`(()=>{document.querySelector('.dich button').click();return 1})()`);await pg.sleep(100);d=await man('trận • ô chi tiết quái')
 check(tag+' • luật chơi nằm trong ô chi tiết quái',/Lượt tới:/.test(d.chu)&&/Chiêu riêng:/.test(d.chu))
 await pg.ev(`(()=>{document.querySelector('.dich button').click();return 1})()`);await pg.sleep(100)
 // Đánh tới khi có báo đòn (hồi máu hai bên để trận không kết thúc sớm).
 let coBao=false,lanTruoc='',lap=0,cau=new Set
 for(let i=0;i<24&&await pg.ev('!!p.fight');i++){
  await js(`p.hp=calc().hp;p.fight.es.forEach(x=>x.hp=x.max)`)
  const bao=await pg.ev(`!!document.querySelector('.van.ke .bao')`)
  if(bao&&!coBao){coBao=true;await man('trận • báo đòn lớn');await must('Thủ thế');await man('trận • thủ thế đúng lúc',{cho:1100})}
  else{await must('Đòn thường');const k=await pg.ev(`thuKe[0]?.t||''`);if(k===lanTruoc)lap++;lanTruoc=k;cau.add(k);await man('trận • lượt '+i,{anh:i===0,cho:i===0?1100:60})}
 }
 check(tag+' • có báo đòn lớn bằng câu kể',coBao)
 check(tag+' • câu kể đòn không lặp liền hai lượt',lap===0,lap+' lần lặp')
 check(tag+' • câu kể đòn đa dạng (≥5 câu khác nhau trong một trận)',cau.size>=5,cau.size+' câu khác nhau')
 // Hết năng lượng: kể, không chỉ báo.
 await js(`p.mp=0;p.hp=calc().hp;p.fight.cd={};p.fight.fx={}`);await pg.ev(`(()=>{turn('skill',skills[p.c*27].i);render();return 1})()`);await pg.sleep(80);d=await man('trận • hết năng lượng')
 check(tag+' • hết năng lượng được kể bằng lời',/cạn|trống rỗng/.test(d.ke),d.ke.slice(0,80))
 await tab('Túi');await man('trận • mở Túi giữa trận',{anh:false});await tab('Kỹ năng');await man('trận • mở Kỹ năng giữa trận',{anh:false});await js(`panel=''`)
 // Thắng trận
 await js(`p.hp=calc().hp;p.fight.es.forEach(x=>x.hp=1)`);await must('Đòn thường');await pg.sleep(200)
 for(let i=0;i<40&&await pg.ev('p.queue.length>0');i++){await man('đọc truyện sau trận • '+i,{anh:false});await click('Tiếp tục')}
 await man('Lô Hoa Lâm • sau khi thắng',{cho:900})
 // Cấp 3: có ấn, bom, 3 kỹ năng → hơn 6 nút → nút "Thêm"; có thể 2 quái.
 await js(`p.lv=3;p.kp=3;for(const i of [1,2,9])p.learn[p.c*27+i]=1;p.bombs=2;p.mp=calc().mp;for(let i=0;i<200;i++){field(false);if(p.fight.es.length===2)break;p.fight=null}thuKe=[];1`)
 await pg.sleep(100);d=await man('trận cấp 3 • hai quái, trang 1')
 check(tag+' • cấp 3: nhiều hơn 6 hành động thì có nút "Thêm"',d.nut===6&&/Thêm ›/.test(await pg.ev(`document.querySelector('.thuChon').innerText`)),String(d.nut))
 check(tag+' • cấp 3 tối đa 2 quái',await pg.ev(`(()=>{const f=p.fight;let m=0;p.fight=null;for(let i=0;i<200;i++){field(false);m=Math.max(m,p.fight.es.length);p.fight=null}p.fight=f;return m})()`)<=2)
 for(let i=0;i<3;i++){if(!await click('Thêm ›'))await must('‹ Trang đầu');await man('trận cấp 3 • trang hành động '+(i+2),{anh:i===0})}
 await coTran();await js(`thuTrChon=0;p.fight.es.forEach(x=>{x.fx.burn=3;x.fx.chill=2});p.fight.fx['hộ thể']=3`);await pg.ev(`(()=>{turn('seal',0);render();return 1})()`);await man('trận cấp 3 • kết ấn + trạng thái',{cho:1100})
 await coTran();await pg.ev(`(()=>{turn('skill',skills[p.c*27+1].i);render();return 1})()`);await man('trận cấp 3 • dùng chiêu',{anh:false})
 // ── Gục ngã ──
 for(let i=0;i<40&&await pg.ev('p.queue.length>0');i++)await click('Tiếp tục')
 await coTran();await js(`p.hp=1;p.fight.es.forEach(x=>{x.atk*=50;x.hp=x.max})`)
 for(let i=0;i<6&&await pg.ev('!loss&&!!p.fight');i++)await pg.ev(`(()=>{p.hp=1;turn();render();return 1})()`)
 await pg.sleep(150);d=await man('gục ngã')
 check(tag+' • màn gục ngã có lời kể (gục, tỉnh ở cọc mốc, mất gì)',/cọc mốc/.test(d.chu)&&/dải vải/.test(d.chu)&&/(không còn|y nguyên)/.test(d.chu),d.chu.slice(0,120).replace(/\n/g,' '))
 await must('Chống tay đứng dậy');d=await man('sau khi đứng dậy');check(tag+' • đứng dậy ở cầu đò, nơi buộc vải',/Cầu đò/.test(d.chu.slice(0,20)),d.chu.slice(0,20))
 // ── Về trấn báo việc ──
 await js(`p.quests[0]=2;thuVe('onlam')`);await man('về trấn • báo việc cho Ôn Lam');await must('Kể chuyện tấm bia');await pg.sleep(150)
 for(let i=0;i<60&&await pg.ev('p.queue.length>0');i++){await man('đọc truyện trả việc • '+i,{anh:i===0});await click('Tiếp tục')}
 await man('về trấn • sau khi báo việc')
 await js(`p.quests[24]=2;thuVe('tuvan')`);await must('Báo đã mở được hòm');await pg.sleep(120)
 for(let i=0;i<40&&await pg.ev('p.queue.length>0&&!p.pendingChoice');i++){await man('đọc truyện Tử Vân • '+i,{anh:false});await click('Tiếp tục')}
 if(await pg.ev('p.pendingChoice!=null')){await man('chọn nhánh việc Tử Vân');await pg.ev(`(()=>{document.querySelector('.thuChon button').click();return 1})()`);await pg.sleep(120)}
 for(let i=0;i<40&&await pg.ev('p.queue.length>0');i++){await man('đọc truyện sau chọn nhánh • '+i,{anh:false});await click('Tiếp tục')}
 await man('Tử Vân • sau khi báo việc',{anh:false})
 check(tag+' • cỡ chữ thân lớn nhất '+maxThan+'px'+(mobile?' ≤ 15px':''),!mobile||maxThan<=15)
 check(tag+' • console không lỗi',pg.errs.length===0,pg.errs.slice(0,2).join(' | ').slice(0,300))
 rows.push('       '+tag+': đã đo '+soMan+' màn/trang'+(chup?', chụp '+soAnh+' ảnh':''))
 pg.close()
}
withChrome(async open=>{
 for(const [w,h] of [[390,844],[360,740],[1366,768]]){
  try{await walk(open,w,h)}catch(e){if(process.env.NS_LOG)console.error(e);check(w+'×'+h+' • chạy hết chuỗi',false,'sau màn "'+buoc+'": '+(String(e.message||e).match(/"description":"([^"]*)/)?.[1]||String(e.message||e)).slice(0,300))}
 }
}).then(()=>{
 console.log(rows.filter(r=>!r.startsWith('ĐẠT')||!/ • (đọc truyện|.* • hỏi chuyện)/.test(r)).join('\n'))
 console.log(bad.length?'\nKHÔNG ĐẠT: '+bad.length+' mục':'\nĐẠT tất cả '+rows.filter(r=>r.startsWith('ĐẠT')).length+' mục, không màn nào cuộn hay tràn.')
 process.exit(bad.length?1:0)
}).catch(e=>{console.error(e);process.exit(1)})

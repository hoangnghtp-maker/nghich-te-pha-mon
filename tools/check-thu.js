// Kiểm BẢN THỬ GIAO DIỆN trong Chrome headless 390px: đi chuỗi tạo nhân vật → trấn → Lô Hoa Lâm → một trận → về trấn,
// chụp ảnh từng màn, quét chữ cấm trong MỌI chữ hiện ra, kiểm tràn ngang và lỗi console.
// Dùng: node tools/check-thu.js [URL] [thư mục ảnh]
const path=require('node:path'),fs=require('node:fs'),{withChrome}=require('../tests/browser.js')
const url=process.argv[2]||'file://'+path.join(__dirname,'..','thu-nghiem','index.html').replaceAll('\\','/')
const dir=path.resolve(process.argv[3]||path.join(__dirname,'..','design','ban-thu'))
fs.mkdirSync(dir,{recursive:true})
const rows=[],bad=[],seen=[]
const check=(name,ok,note='')=>{rows.push((ok?'ĐẠT  ':'KHÔNG')+' • '+name+(note?' • '+note:''));if(!ok)bad.push(name)}
// Chữ cấm: lore cũ, ghi chú vẽ, "người chơi", đuôi "• tên NPC".
const NPC='Ôn Lam|Bắc Thần|Đỉnh Vũ|Thanh Liên|Tiêu Dật|Huyền Mặc|Vân Đằng|Tử Vân'
const cam=[/chuông/i,/biển treo/i,/khắc tên/i,/người chơi/i,/mặt xăm|khăn chàm|tóc tết|mắt vàng|sẹo dài|má hóp|tóc bạc|tai khuyết|da đồng/i,new RegExp('•\\s*('+NPC+')\\s*($|\\n)','m'),/Y Sư/,/Huyết Tế \d|Tiến độ chưa lưu/]
withChrome(async open=>{
 const pg=await open(url,390,844)
 const text=()=>pg.ev("document.querySelector('#app').innerText")
 const scan=async name=>{const t=await text();seen.push('=== '+name+' ===\n'+t);for(const r of cam){const m=t.match(r);if(m)check('chữ cấm ở "'+name+'"',false,String(r)+' → '+t.slice(Math.max(0,m.index-30),m.index+40).replace(/\n/g,' '))}
  const w=await pg.ev('document.documentElement.scrollWidth');if(w>390)check('tràn ngang ở "'+name+'"',false,w+'px')}
 const shot=async name=>{await scan(name);await pg.shot(path.join(dir,name+'.png'))}
 const click=async t=>{const ok=await pg.click(t);await pg.sleep(120);return ok}
 const must=async t=>{if(!await click(t))check('bấm "'+t+'"',false,'không thấy nút')}
 const readAll=async()=>{for(let i=0;i<600&&await pg.ev('!!p&&(p.queue.length>0||p.scene!==null||!!p.pendingChoice)');i++){if(!await pg.click('Tiếp tục')&&!await pg.click('Bỏ qua'))break;await pg.sleep(25)}}
 await pg.ev('localStorage.clear();1');await pg.reload()
 await scan('màn hình chính')
 await must('Game Mới');await scan('chọn ô');await must('Tạo nhân vật');await pg.sleep(600)
 await shot('1_tao_nhan_vat')
 const old=await pg.ev("[...document.images].map(i=>i.getAttribute('src')).join(' ')")
 check('tạo nhân vật dùng hình bóng lưng',/c0_lung/.test(old)&&!/classes\/c\d\.png/.test(old),old)
 await must('Xạ Thủ');await pg.sleep(400);await shot('1b_tao_nhan_vat_xa_thu')
 await must('Cuồng Chiến');await must('Lên đường');await pg.sleep(800)
 check('tạo xong nhân vật',await pg.ev('!!p&&p.c===0'))
 await scan('mở đầu');await readAll();await pg.sleep(300)
 check('về tới trấn',await pg.ev('p.map===0&&!p.fight&&p.queue.length===0'))
 await pg.sleep(500);await shot('2_tran_sang')
 const town=await text()
 check('trấn: không còn lưới 8 thẻ NPC, không số Huyết Tế',await pg.ev("!document.querySelector('.town')&&!document.querySelector('#progress')"))
 check('trấn: 3–5 lựa chọn',await pg.ev("(n=>n>=3&&n<=5)(document.querySelectorAll('.chon button').length)"),await pg.ev("[...document.querySelectorAll('.chon button')].map(b=>b.textContent).join(' | ')"))
 check('trấn: đoạn tả 3–5 câu',(n=>n>=3&&n<=5)((await pg.ev("document.querySelector('.ta').innerText")).split(/[.!?](?:\s|$)/).filter(Boolean).length))
 check('thanh trên chỉ có nơi, cấp, vàng',/^Vô Ảnh Tân\s*bến\s*Cấp 1\s*180 vàng$/.test((await pg.ev("document.querySelector('header').innerText")).replace(/\n/g,' ').trim()),await pg.ev("document.querySelector('header').innerText"))
 // Trấn ban đêm
 await pg.ev('p.seconds+=180*3;render();1');await pg.sleep(300);await shot('3_tran_toi')
 check('đoạn tả đổi theo giờ',town!==await text())
 await pg.ev('p.seconds-=180*3;render();1')
 // Huyết Tế qua mốc: một câu kể
 await pg.ev('p.nt.blood+=NT.step*NT.base*NT.minute;render();1');await pg.sleep(200);await shot('3b_tran_huyet_te_qua_moc')
 check('Huyết Tế qua mốc hiện một câu kể',(await text()).includes('con đò trôi về bến không người lái'))
 // Ôn Lam
 await must('Lại chỗ Ôn Lam');await pg.sleep(500);await shot('4_on_lam')
 check('chỉ một chân dung ở chỗ Ôn Lam',await pg.ev("document.querySelectorAll('.chanDung').length===1"))
 await must('Rủ một người đi cùng');await pg.sleep(200);await shot('4b_ru_nguoi_di_cung')
 await must('Thanh Liên');await readAll();await pg.sleep(200)
 check('rủ được người đi cùng',await pg.ev("companion()?.id==='n3'"))
 await must('Nhận lời ra Liễu Bi');await readAll();await pg.sleep(200)
 check('nhận việc q0',await pg.ev('p.quests[0]===1'))
 await must('Hỏi chuyện');await pg.sleep(200);await shot('4c_on_lam_hoi_chuyen')
 await must('Quay ra bến')
 // Lò rèn, quán thuốc, dãy chợ
 await must('Ghé lò rèn');await pg.sleep(500);await must('Hỏi chuyện');await shot('5_lo_ren')
 await must('Nhờ sửa và rèn đồ');await pg.sleep(200);await shot('5b_lo_ren_sua_do');await must('Rời lò rèn')
 await must('Vào quán thuốc');await pg.sleep(500);await shot('5c_quan_thuoc')
 check('Thanh Liên ghi Hiệp Sĩ Thánh',(await text()).includes('Hiệp Sĩ Thánh'))
 await must('Nhờ chữa thương');await scan('quán thuốc sau chữa');await must('Rời quán thuốc')
 await must('Đi dọc dãy chợ');await pg.sleep(300);await shot('5d_day_cho')
 for(const [a,b] of [['Tới quầy Bắc Thần','Xem hàng'],['Cúi xem tấm vải dầu','Hỏi giá'],['Vào kho gặp','Mở kho'],['Lại hiên chỗ Tử Vân','Hỏi chuyện']]){await must(a);await pg.sleep(300);await must('Hỏi chuyện');await must(b);await scan(a);await must('Quay ra dãy chợ')}
 await must('Quay ra bến')
 // Cầu đò: nhắc buộc dấu, lưu, sang Lô Hoa Lâm
 await must('Ra cầu đò');await pg.sleep(200);await must('Lại nói với Vân Đằng');await pg.sleep(300);await must('Hỏi mượn một lính');await scan('Vân Đằng');await must('Quay lại cầu đò')
 await pg.ev('p.battles++;render();1');await must('Xuống đò sang Lô Hoa Lâm');await pg.sleep(200);await shot('6a_cau_do_nhac_buoc_dau');await pg.ev('p.battles--;1')
 check('đi xa điểm lưu: nhắc bằng câu kể',(await text()).includes('Chưa buộc dấu mà đi'))
 await must('Buộc dấu rồi xuống đò');await pg.sleep(600)
 check('đã lưu rồi sang Lô Hoa Lâm',await pg.ev('p.map===1&&!!checkpoint&&elapsed()[0]===0'))
 await shot('6_lo_hoa_lam')
 await must('Tìm tới bia Liễu Bi');await readAll();await pg.sleep(300)
 if(await pg.ev('!!p.fight'))await pg.ev("p.fight=null;thuKe=[];thuSau={ke:'(trận phục kích bỏ qua khi kiểm)'};render();1")
 await shot('6b_lo_hoa_lam_sau_khi_tim_bia')
 check('q0 xong sau khi tới bia',await pg.ev('p.quests[0]===2'))
 // Trận: dựng trận tất định với con lang để chụp câu kể và báo đòn
 await pg.ev("thuSau=null;start(['e2'],'săn');thuVaoTran();render();1");await readAll();await pg.sleep(500)
 await shot('7_tran_mo_dau')
 let ke=0,bao=false,thieu=false
 await must('Đòn thường');await pg.sleep(900);await readAll()
 if(await pg.ev('!!p.fight')){await shot('7b_tran_luot_co_cau_ke');ke=await pg.ev("document.querySelector('.ke').innerText.length")}
 check('mỗi lượt có câu kể ngay trên nút đòn',ke>20&&await pg.ev("(()=>{const k=document.querySelector('.ke'),b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()==='Đòn thường');return !!(k.compareDocumentPosition(b)&4)})()"))
 // Hết năng lượng
 await pg.ev('p.mp=0;render();1');await must('Ấn Lửa');await pg.sleep(300)
 thieu=(await pg.ev("document.querySelector('.ke')?.innerText||''")).includes('trong ngực trống rỗng');if(thieu)await shot('7c_tran_het_nang_luong')
 check('hết năng lượng thì kể',thieu);await pg.ev('rest();render();1')
 for(let i=0;i<30&&!bao&&await pg.ev('!!p.fight');i++){
  await pg.ev('p.hp=calc().hp;p.fight.es.forEach(x=>x.hp=x.max);1')
  await must('Thủ thế');await pg.sleep(500);await readAll()
  bao=await pg.ev("!!document.querySelector('.ke .bao')")
 }
 if(bao){await pg.sleep(600);await shot('8_tran_bao_don_lon')}
 check('báo đòn lớn bằng câu kể trước một lượt',bao,await pg.ev("document.querySelector('.ke')?.innerText||''"))
 check('trận còn thanh máu, nút kỹ năng, bình thuốc, biểu tượng trạng thái',await pg.ev("!!document.querySelector('.battle meter')&&!!document.querySelector('.party .hpbar')&&document.querySelectorAll('.vial').length===4&&!![...document.querySelectorAll('button')].find(b=>b.textContent.startsWith('Ấn Lửa'))"))
 await must('Bảng');await pg.sleep(300);await shot('8b_tran_bang_gom');await must('Đóng ×')
 // Hạ quái bằng đòn thật
 for(let i=0;i<80&&await pg.ev('!!p.fight');i++){await pg.ev('p.hp=calc().hp;p.fight.es.forEach(x=>x.hp=Math.min(x.hp,3));1');await click('Đòn thường');await pg.sleep(80);await readAll()}
 await pg.sleep(500);await shot('9_sau_tran')
 check('thắng trận, về lại màn rừng lau',await pg.ev('!p.fight&&p.map===1&&!p.dead'))
 // Túi mở từ nút gom
 await must('Mở bảng');await pg.sleep(300);await shot('10_nut_gom_bang')
 check('một nút mở bảng gom đủ 6 mục',await pg.ev("['Túi','Nhân vật','Kỹ năng','Nhiệm vụ','Bản đồ','Nhật ký'].every(t=>[...document.querySelectorAll('.thuBang button')].some(b=>b.textContent===t))&&document.querySelectorAll('footer .bar button').length===1"))
 await must('Túi');await pg.sleep(600);await shot('11_tui_do_tu_nut_gom')
 check('túi mở được từ nút gom',await pg.ev("!!document.querySelector('aside .bag')"))
 await must('Đóng ×')
 for(const t of ['Nhân vật','Kỹ năng','Nhiệm vụ','Bản đồ','Nhật ký']){await must('Mở bảng');await must(t);await pg.sleep(250);await scan('bảng '+t);if(t==='Nhiệm vụ')await pg.shot(path.join(dir,'11b_bang_nhiem_vu.png'));if(t==='Nhân vật')check('số Huyết Tế nằm trong bảng Nhân vật',(await text()).includes('Mức đã tích'));await must('Đóng ×')}
 // Về trấn, trả việc
 await must('Quay về bến');await pg.sleep(500);await shot('12_ve_tran')
 check('về trấn',await pg.ev('p.map===0'))
 await must('Lại chỗ Ôn Lam');await pg.sleep(300);await must('Kể chuyện tấm bia');await readAll();await pg.sleep(300);await shot('12b_tra_viec')
 check('trả việc q0',await pg.ev('p.quests[0]===3'))
 // Lưu → tải lại → còn
 await must('Quay ra bến');await must('Ra cầu đò');await must('Buộc dải vải');await pg.sleep(200)
 const lv=await pg.ev('p.gold');await pg.reload();await must('Tiếp Tục');await pg.sleep(500)
 check('lưu → tải lại → Tiếp Tục còn nguyên',await pg.ev('!!p&&p.quests[0]===3&&p.gold==='+lv));await scan('sau khi tải lại')
 check('console 0 lỗi',!pg.errs.length,pg.errs.slice(0,3).join(' / '));check('HTTP 0 lỗi',!pg.failed.length,pg.failed.slice(0,3).join(' / '))
 fs.writeFileSync(path.join(dir,'chu_hien_thi.txt'),seen.join('\n\n'))
 check('quét chữ cấm trên '+seen.length+' màn',!bad.some(b=>b.startsWith('chữ cấm')))
 console.log(rows.join('\n'));console.log(bad.length?'\nKHÔNG ĐẠT: '+bad.length+' mục':'\nĐẠT: '+rows.length+' mục')
 process.exitCode=bad.length?1:0
}).catch(e=>{console.error(e);process.exit(1)})

// Nạp chữ đã duyệt vào game. Không sửa chữ: ô nào không hợp lệ thì giữ bản cũ và ghi vào design/NAP_CHU_LOI.md.
// Dùng: node tools/import-text.js [thư mục chứa DOT*.json, DOT1_cho.json, KY_NANG_AN.json] (mặc định design/chu)
require('../tests/load')
const dir=process.argv[2]||'design/chu'
// Thứ tự đè: file sau đè file trước ở các trang trùng.
const order=['DOT1_trang_v3.json','DOT2_trang_v2.json','DOT3_trang_v2.json']
const allyKey='dong_hanh',allyIds=allies.map(([n])=>'n'+n)
const issues=[],note=(src,id,why)=>issues.push([src,id,why])
const read=f=>JSON.parse(fs.readFileSync(dir+'/'+f,'utf8'))
const merged=new Map(),from={}
for(const f of order)for(const page of read(f)){
 if(merged.has(page.id))merged.delete(page.id)
 merged.set(page.id,page);from[page.id]=f
}
// Nhãn trang mới ghép từ tên nhiệm vụ, tên trùm và nhãn giao diện đã có. Không phải lời truyện.
const tasks=read('DOT1_cho.json'),hidden=read('KY_NANG_AN.json')
const gate=bosses.find(b=>b.id==='b27').name
const label={chon_dong_hanh:tasks.q40?.name,gap_su_gia:'Đối mặt • '+gate,ha_su_gia:'Sau trận • '+gate,
 roll_trung:'Roll • Trúng',roll_truot:'Roll • Trượt',chon_merge:'MERGE',chon_doi_class:'ĐỔI HẲN',
 dong_hanh_di:'Đồng hành • Điều đi',dong_hanh_ve:'Đồng hành • Trở về',dong_hanh_bi_thuong:'Đồng hành • Bị thương',
 dong_hanh_chet:'Đồng hành • Trọng thương',dong_hanh_hoi_sinh:'Đồng hành • Hồi sinh'}
function titleOf(id){
 const m=id.match(/^(nhan|tra)_(q\d+)$/)
 return m?tasks[m[2]]?.name&&(m[1]==='nhan'?'Nhận việc • ':'Trở về • ')+tasks[m[2]].name:label[id]
}
function speech(src,oid,d){
 const cap=speechCaps[d.type],ally=d.speakerId===allyKey
 if(!Object.hasOwn(actorNames,d.speakerId))return note(src,oid,'speakerId lạ: '+d.speakerId)
 if(!Number.isInteger(cap))return note(src,oid,'loại bóng lạ: '+d.type)
 if(typeof d.text!=='string'||!d.text.trim())return note(src,oid,'thiếu chữ')
 if(d.text.includes(pendingText))return note(src,oid,'còn '+pendingText)
 if(speechLength(d.text)>cap)return note(src,oid,'vượt giới hạn '+speechLength(d.text)+'/'+cap)
 const out={speakerId:d.speakerId,type:d.type,text:d.text}
 if(!ally){
  if(d.variants||d.optional)return note(src,oid,'biến thể/optional ở người nói không phải đồng hành')
  return out
 }
 if(!d.optional)return note(src,oid,'ô đồng hành thiếu optional')
 const keys=Object.keys(d.variants||{})
 if(keys.length!==allyIds.length||allyIds.some(id=>!keys.includes(id)))return note(src,oid,'biến thể đồng hành không đủ '+allyIds.join('/'))
 for(const id of allyIds){
  const t=d.variants[id]
  if(typeof t!=='string'||!t.trim()||speechLength(t)>cap)return note(src,oid,'biến thể '+id+' không hợp lệ')
 }
 out.variants=Object.fromEntries(allyIds.map(id=>[id,d.variants[id]]));out.optional=true
 return out
}
let pagesNew=0,cells=0,cellsNew=0,kept=0
const seenCell=new Set(dialogues.filter(a=>!merged.has(a.id)).flatMap(a=>a.lines.map(o=>o.id)))
for(const [id,page] of merged){
 const src=from[id]
 let a=dialogueById[id]
 if(!a){
  if(!Object.hasOwn(ntHooks,id)){note(src,id,'trang mới không có móc sự kiện trong engine');continue}
  const title=titleOf(id)
  if(!title){note(src,id,'không ghép được nhãn trang');continue}
  a={id,trigger:{type:'nt',id},title,act:/q41|su_gia/.test(id)?3:null,place:null,conditions:{},lines:[]}
 }
 if(!Array.isArray(page.lines)||page.lines.length<speechRules.minLines||page.lines.length>speechRules.maxLines){note(src,id,'số ô '+page.lines?.length+' ngoài '+speechRules.minLines+'–'+speechRules.maxLines);continue}
 const old=Object.fromEntries(a.lines.map(o=>[o.id,o])),lines=[]
 let bad=false
 for(const [i,o] of page.lines.entries()){
  let fail=!o.id?.startsWith(id+'_o')||seenCell.has(o.id)?'ID ô sai hoặc trùng':!Array.isArray(o.dialogue)||!o.dialogue.length?'ô rỗng':''
  if(fail)note(src,o.id||id,fail)
  const dialogue=fail?[]:o.dialogue.map(d=>speech(src,o.id,d))
  if(!fail&&dialogue.some(d=>!d))fail='x'
  if(!fail&&dialogue.every(d=>d.optional)){note(src,o.id,'ô chỉ có lời đồng hành');fail='x'}
  if(fail){
   // Ô cũ hỏng thì giữ chữ cũ. Ô mới hỏng thì bỏ.
   if(old[o.id]){lines.push(old[o.id]);kept++}
   continue
  }
  seenCell.add(o.id)
  cells++;if(!old[o.id])cellsNew++
  lines.push({id:o.id,sfx:old[o.id]?.sfx||(i?'nhịp':'chuông'),dialogue})
 }
 if(lines.length<speechRules.minLines){note(src,id,'sau khi loại ô lỗi còn '+lines.length+' ô, giữ trang cũ');bad=true}
 if(bad)continue
 a.lines=lines
 if(!dialogueById[id]){dialogues.push(a);dialogueById[id]=a;pagesNew++}
}
const text={tasks:{},skills:{}}
for(const [id,x] of Object.entries(tasks)){
 if(!ntTasks.some(q=>q.id===id))note('DOT1_cho.json',id,'không có nhiệm vụ này')
 else if(!x.name?.trim()||!x.desc?.trim()||x.name.includes(pendingText)||x.desc.includes(pendingText))note('DOT1_cho.json',id,'thiếu tên hoặc mô tả')
 else text.tasks[id]={name:x.name,desc:x.desc}
}
for(const [id,x] of Object.entries(hidden)){
 if(!skills.some(k=>k.id===id&&k.secret!=null))note('KY_NANG_AN.json',id,'không có kỹ năng ẩn này')
 else if(!x.name?.trim()||!x.desc?.trim()||speechLength(x.name)>30)note('KY_NANG_AN.json',id,'thiếu tên/mô tả hoặc tên quá 30 ký tự')
 else text.skills[id]={name:x.name,desc:x.desc}
}
for(const q of ntTasks)if(!text.tasks[q.id])note('DOT1_cho.json',q.id,'chưa có chữ, còn '+pendingText)
for(const k of skills)if(k.secret!=null&&!text.skills[k.id])note('KY_NANG_AN.json',k.id,'chưa có chữ, còn '+pendingText)
for(const id of Object.keys(ntHooks))if(!dialogueById[id])note('—',id,'móc sự kiện chưa có trang')
const src=fs.readFileSync('data/dialogue.js','utf8'),a=src.indexOf('const dialogues=['),b=src.indexOf('\n]',a)
fs.writeFileSync('data/dialogue.js',src.slice(0,a)+'const dialogues=[\n'+dialogues.map(x=>JSON.stringify(x)).join(',\n')+src.slice(b))
fs.writeFileSync('data/text-nghichte.js','// Sinh bởi tools/import-text.js từ '+dir+'. Không sửa tay.\nconst ntText='+JSON.stringify(text,null,1)+'\n')
const notInDot=dialogues.filter(x=>!merged.has(x.id))
fs.writeFileSync('design/NAP_CHU_LOI.md',['# Nạp chữ • ô không nạp được','',
 'Sinh bởi `node tools/import-text.js`. Nguồn: '+order.join(' → ')+', DOT1_cho.json, KY_NANG_AN.json. Công cụ không sửa chữ; ô lỗi giữ bản cũ (nếu có) và nằm trong bảng dưới.','',
 '| Nguồn | ID | Lý do |','|---|---|---|',...(issues.length?issues.map(r=>'| '+r.join(' | ')+' |'):['| — | — | Không có ô lỗi |']),'',
 '## Số liệu','',
 '- Trang trong 3 file DOT (sau khi đè): '+merged.size+' • trong đó trang sự kiện mới: '+dialogues.filter(x=>x.trigger.type==='nt').length,
 '- Ô lấy từ DOT: '+cells+' • ô lỗi giữ chữ cũ: '+kept+' • tổng trang trong game: '+dialogues.length+' • tổng ô: '+dialogues.flatMap(x=>x.lines).length,
 '- gap_su_gia lấy từ: '+from.gap_su_gia,
 '- Nhiệm vụ q40–q51 có chữ: '+Object.keys(text.tasks).length+'/'+ntTasks.length+' • kỹ năng ẩn có chữ: '+Object.keys(text.skills).length+'/'+skills.filter(k=>k.secret!=null).length,'',
 '## Ô đã nạp NGUYÊN VĂN nhưng chạm luật giọng văn (tests/voice-lint.js)','',
 'Chữ giữ đúng file DOT. Các mục dưới được miễn trong voice-lint qua design/chu/NGOAI_LE_GIONG_VAN.json (khớp nguyên văn). Nếu biên tập sửa chữ thì xoá mục tương ứng. Tạo lại danh sách: node tests/voice-lint.js --write-exceptions.','',
 '| Ô / khoá | Chi tiết |','|---|---|',
 ...(fs.existsSync(dir+'/NGOAI_LE_GIONG_VAN.json')?read('NGOAI_LE_GIONG_VAN.json'):[]).map(([id,...rest])=>'| '+id+' | '+(
  rest.length===3?'câu "'+rest[2]+'" đã có ở người nói khác ('+rest[1]+' → '+rest[0]+')':
  typeof rest[0]==='number'&&rest.length===2?'lời dẫn quá 2 câu: '+rest[1]:
  typeof rest[0]==='number'?'cụm nối lặp '+rest[0]+' lần (trần 3)':'từ kiêng ("hãy"): '+rest[0])+' |'),'',
 '## Trang trong game không có trong file DOT (giữ chữ cũ)','',
 notInDot.map(x=>x.id+(x.disabled?' (đã tắt)':'')).join(', ')||'Không có.','',
 '## Nhãn do code ghép (không phải lời truyện, chờ duyệt nếu muốn đổi)','',
 'Trang mới trong file DOT không có tiêu đề. Tiêu đề hiện trong Thư Viện ghép từ tên nhiệm vụ (DOT1_cho.json), tên trùm và nhãn giao diện sẵn có:','',
 ...Object.keys(ntHooks).filter(id=>dialogueById[id]).map(id=>'- '+id+': '+dialogueById[id].title),'',
 'Địa danh của các trang này lấy theo bản đồ đang đứng. Người nói "dong_hanh" hiện tên đồng hành đang đi cùng.',''].join('\n'))
console.log('Trang DOT',merged.size,'• trang mới',pagesNew,'• ô nạp',cells,'• ô mới',cellsNew,'• lỗi',issues.length,'→ design/NAP_CHU_LOI.md')

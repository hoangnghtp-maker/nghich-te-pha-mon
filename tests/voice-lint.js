require('./load')
const issues=[],seen=new Map(),links=new Map(),starts=new Map()
const tidy=s=>s.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const banned=/(?:^|[^\p{L}])(?:không chỉ.{0,100}mà còn|định mệnh|hành trình|ánh sáng hy vọng|bóng tối bao trùm|hãy|chúng ta cùng|đây là|lúc này đây|thật sự|dường như|điện thoại|wifi|internet|tivi|camera|ô tô|máy tính|máy bay|tin nhắn|online|ok|check in|công nghệ|báo cáo tiến độ|email|video|sếp|nhân viên|dự án|cập nhật|dữ liệu|hệ thống|quy trình|thông số|xác nhận danh tính|tâm lý|kinh tế thị trường)(?!\p{L})/iu
// Chỉ đọc phần Kiêng. Các chỉ dẫn về cấu trúc câu được kiểm riêng.
const guide=fs.readFileSync('voice/GIONG_VAN.md','utf8')
const forbidden=(guide.match(/^## Kiêng\s*\n(.+)$/m)?.[1]||'').split(',').map(tidy)
 .filter(t=>t&&!/^(không chỉ|ba vế|kết đối|hỏi tu từ|ah hoặc|tiếng hiện đại|tự giảng)/.test(t))
function check(id,text,story=false){
 const s=text.normalize('NFC').replace(/\s+/g,' ').trim()
 const canonical=' '+tidy(s)+' '
 if(forbidden.some(t=>canonical.includes(' '+t+' '))||/không chỉ.*mà còn/iu.test(s)||banned.test(s)||/^(?:ah|ồ)(?!\p{L})|[?？][^.!]{1,80}[?？]|(?:ta|tôi|hắn|nàng|anh ta) cảm thấy|(?:ta|tôi) (?:rất|vô cùng) (?:buồn|sợ|lo lắng)/iu.test(s))issues.push([id,s])
 if(!story)return
 const t=tidy(s)
 for(let k of ['chỉ thấy','bỗng','hồi lâu sau','trong lòng','ngoài cửa']){
  const n=(' '+t+' ').split(' '+k+' ').length-1
  if(n)links.set(k,(links.get(k)||0)+n)
 }
 const parts=s.split(/[,;.!?]/).map(tidy).filter(Boolean)
 for(let i=2;i<parts.length;i++){
  const chunk=parts.slice(i-2,i+1).map(x=>x.split(' '))
  if(chunk.every(x=>x.length>=2&&x.length===chunk[0].length&&x[0]===chunk[0][0]))issues.push([id,'ba vế',s])
 }
 if(/(.{4,}) thì (.{4,}), \2 thì \1/iu.test(s))issues.push([id,'đối xứng',s])
}
function bubble(id,who,text,max=speechRules.spoken){
 check(id,text,true)
 const lead=who===narr
 if(speechLength(text)>max||!text.trim()||lead&&(text.match(/[.!?]+/g)||[]).length>2)issues.push([id,speechLength(text),text])
 if(lead){
 const prefix=tidy(text).split(' ').slice(0,4).join(' ')
 starts.set(prefix,(starts.get(prefix)||0)+1)
 }else for(let sentence of text.split(/[.!?]+/)){
 const key=tidy(sentence)
 if(!key)continue
 if(seen.has(key)&&seen.get(key)!==who)issues.push([id,who,seen.get(key),sentence])
 seen.set(key,who)
 }
}
const ids=new Set()
function register(id){
 if(!id||ids.has(id))issues.push([id,'ID thiếu hoặc trùng'])
 ids.add(id)
}
require('./pending')(dialogues)
const waiting=[...skills,...ntTasks,...Object.entries(ntHooks).map(([id,text])=>({id,text}))].filter(x=>x.name===pendingText||x.text===pendingText);if(waiting.length)console.warn('CẢNH BÁO',pendingText,waiting.length,waiting.map(x=>x.id).join(', '))
for(const a of dialogues){
 register(a.id)
 if(a.lines.length<speechRules.minLines||a.lines.length>speechRules.maxLines)issues.push([a.id,'Số ô',a.lines.length])
 for(const o of a.lines){
  register(o.id)
  if(!o.dialogue.length)issues.push([o.id,'Thiếu lời'])
  for(const d of o.dialogue){
   if(!Object.hasOwn(actorNames,d.speakerId))issues.push([o.id,'Người nói',d.speakerId])
   if(!Object.hasOwn(speechCaps,d.type))issues.push([o.id,'Loại bóng',d.type])
   if(typeof d.text!=='string'){issues.push([o.id,'Thiếu chữ']);continue}
   if(d.text!==pendingText)bubble(o.id,d.speakerId,d.text,speechCaps[d.type])
   else if(speechLength(d.text)>speechCaps[d.type])issues.push([o.id,'Vượt giới hạn'])
  }
 }
}
for(let n of npcs){
 bubble(n.id,n.id,n.voice)
 for(let i=0;i<6;i++)bubble(n.id+i,n.id,townLine(n,i>>1,i%2,i%2).slice(n.voice.length+1),speechRules.spoken-speechLength(n.voice)-1)
}
for(let q of quests)check(q.id,q.text)
for(let x of [bible.origin,bible.enemy,bible.ending,...bible.acts.flat(),...choices.flat(),...dungeons.map(x=>x.riddle)])check('truyện',x,true)
// Quét cả lời tĩnh, nhật ký, menu và nhãn. Ba tham chiếu khóa bảng điều hướng không được hiển thị.
for(let dir of ['data','art','engine','ui'])for(let file of fs.readdirSync(dir).filter(x=>x.endsWith('.js'))){
 let src=fs.readFileSync(dir+'/'+file,'utf8').replace(/openPanel\('Hành trình'\)|'Hành trình':options|'Nhật ký','Hành trình','Nhiệm vụ'/g,'')
 for(let m of src.matchAll(/(['"\x60])((?:\\.|(?!\1)[^\n\\])*)\1/g)){
 const isEvent=['world.js','combat.js','main.js'].includes(file)
 for(const fragment of m[2].split('|'))check(file,fragment,isEvent)
 }
}
check('index',fs.readFileSync('index.html','utf8').replace(/<[^>]+>/g,' '))
for(const [s,n] of [...links,...starts])if(n>3)issues.push([s,n])
// Chữ đã duyệt không được tự sửa. Ô đã duyệt mà chạm luật giọng văn thì nằm trong danh sách ngoại lệ (khớp nguyên văn từng mục),
// in ra ở đây và ghi trong design/NAP_CHU_LOI.md để người biên tập quyết định.
const allowFile='design/chu/NGOAI_LE_GIONG_VAN.json'
if(process.argv.includes('--write-exceptions'))fs.writeFileSync(allowFile,JSON.stringify(issues,null,1)+'\n')
const allowed=new Set(JSON.parse(fs.readFileSync(allowFile,'utf8')).map(x=>JSON.stringify(x)))
const waived=issues.filter(x=>allowed.has(JSON.stringify(x)))
for(const x of waived)issues.splice(issues.indexOf(x),1)
if(waived.length)console.warn('NGOẠI LỆ ĐÃ DUYỆT (chữ DOT giữ nguyên, xem design/NAP_CHU_LOI.md):',waived.length)
if(issues.length){console.error(issues);process.exitCode=1}
else if(!process.exitCode)console.log('Đạt',dialogues.length,'trang,',dialogues.flatMap(a=>a.lines).length,'ô,',npcs.length*6,'nhánh,',quests.length,'nhiệm vụ. Không phát hiện lỗi giọng văn.')


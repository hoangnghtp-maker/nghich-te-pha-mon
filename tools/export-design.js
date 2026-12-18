// Xuất danh sách cho phiên ẢNH và phiên CHỮ: design/FX_LIST.md, design/STATUS_LIST.md, design/TEN_DO_MOI.md.
// Chạy: node tools/export-design.js
require('../tests/load')
const elName=el=>el>=0?elements[el]:'Vật lý'
const fb=(el,kind)=>'_'+(kind==='hồi'?'hoi':['lua','bang','set','doc'][el]||'vatly')+'.png'
// --- FX_LIST ---
let fx=['# Danh sách ảnh hiệu ứng kỹ năng','','Ảnh TĨNH, nền trong suốt, đặt tại `assets/fx/<ID>.png`. Game phủ ảnh lên mục tiêu (hoặc cả nhóm nếu diện rộng) trong '+BB.fx.skillMs+' ms rồi mờ đi.',
 'Thiếu ảnh riêng thì game dùng ảnh dự phòng theo hệ; thiếu cả ảnh dự phòng thì vẽ một khối màu theo hệ. Không bao giờ báo lỗi.','',
 '## Ảnh dự phòng theo hệ (nên vẽ trước)','','| Tệp | Dùng cho | Màu khối khi thiếu |','|---|---|---|',
 '| assets/fx/_lua.png | Hệ Lửa | đỏ cam |','| assets/fx/_bang.png | Hệ Băng | xanh lạnh |','| assets/fx/_set.png | Hệ Sét | vàng |','| assets/fx/_doc.png | Hệ Độc | xanh lá |','| assets/fx/_vatly.png | Vật lý | trắng |','| assets/fx/_hoi.png | Hồi phục | xanh ngọc |','']
const rows=skills.filter(k=>!k.passive).map(k=>[k.id,k.name===pendingText?'('+k.tree+' • '+k.role+')':k.name,k.secret!=null?secretNames[k.secret]:classes[Math.floor(k.i/27)].name,elName(k.el),skillKind(k),fb(k.el,skillKind(k))])
for(let i=0;i<4;i++)rows.push(['an_he_'+i,'Ấn '+elements[i],'Mọi lớp',elements[i],'đơn',fb(i,'đơn')])
fx.push('## Kỹ năng ('+rows.length+' ID)','','Kiểu: đơn = một mục tiêu; diện rộng = phủ cả nhóm địch; buff = phủ lên người dùng; hồi = phủ lên người được hồi.','','| ID (tên tệp) | Tên | Lớp | Hệ | Kiểu | Dự phòng |','|---|---|---|---|---|---|',...rows.map(r=>'| '+r.join(' | ')+' |'),'')
const passive=skills.filter(k=>k.passive)
if(passive.length)fx.push('## Kỹ năng bị động (không cần ảnh)','',passive.map(k=>k.id).join(', '),'')
fs.writeFileSync('design/FX_LIST.md',fx.join('\n'))
// --- STATUS_LIST ---
const st=['# Danh sách biểu tượng trạng thái','','Ảnh vuông (gợi ý 32×32, nền trong suốt) đặt tại `assets/status/<ID>.png`. Thiếu ảnh thì game vẽ ô màu kèm 1–2 chữ viết tắt.',
 'Biểu tượng nằm dưới thanh máu của người chơi, đồng hành và từng địch, kèm số lượt còn lại. Chạm vào hiện tên + mô tả ngắn.','',
 '| ID (tên tệp) | Tên | Chữ tắt | Màu ô dự phòng | Luật (hiện khi chạm) | Mô tả văn |','|---|---|---|---|---|---|',
 ...statuses.map(s=>'| '+[s.id,s.name,s.tag,s.color,s.hint||'',s.desc].join(' | ')+' |'),'']
fs.writeFileSync('design/STATUS_LIST.md',st.join('\n'))
// --- TEN_DO_MOI: giữ phần cũ, thay phần "Bản Build" ---
const mark='\n# Bản Build • tên mới\n'
let old=fs.readFileSync('design/TEN_DO_MOI.md','utf8');if(old.includes(mark))old=old.slice(0,old.indexOf(mark))
const grade=['Thường','Tinh','Thượng'],T=(head,list)=>['| '+head.join(' | ')+' |','|'+head.map(()=>'---').join('|')+'|',...list.map(r=>'| '+r.join(' | ')+' |'),'']
const mods=list=>(list||[]).map(([i,v])=>modNames[i]+' '+(v>0?'+':'')+v).join(' • ')
const out=[mark,'Mọi tên ≤30 ký tự. Mô tả dài để "'+pendingText+'" cho phiên chữ. ID là khoá cố định, không đổi.','',
 '## Đồ nền theo hướng build ('+(bases.length-firstCrafted)+')','','Mỗi ô trang bị × 3 bậc × 2 biến thể. Mỗi món có một dòng ẩn mạnh kèm một dòng trừ.','',
 ...T(['ID','Tên','Ô','Bậc','Cấp','Dòng ẩn'],bases.slice(firstCrafted).map(b=>[b.id,b.name,types[b.t],grade[b.grade],b.lv,mods(b.imp)])),
 '## Dòng thuộc tính mới ('+(affixes.length-oldAffixCount)+')','',...T(['Số','Tên','Chỉ số','Phía','Bậc','Khoảng'],affixes.slice(oldAffixCount).map(a=>[a.i,a.name,modNames[a.stat],a.side?'Hậu tố':'Tiền tố',grade[a.grade],a.min+'–'+a.max])),
 '## Độc bản mới ('+(uniques.length-firstRelic)+')','',...T(['ID','Tên','Nền','Luật','Lời'],uniques.slice(firstRelic).map(u=>[u.id,u.name,bases[+u.base.slice(1)].name,u.rule,u.flavor])),
 '## Bộ đồ ('+sets.length+')','',...T(['ID','Tên','Món','Thưởng 2 / 3 / đủ'],sets.map(s=>[s.id,s.name,s.parts.map(id=>bases[+id.slice(1)].name).join(', '),s.bonus?Object.entries(s.bonus).map(([n,v])=>n+': '+(v.power?'Cường hoá +'+v.power:mods(v.mods))).join(' / '):'(bộ cũ) +8% / +16% / +27% sức mạnh'])),
 '## Kết ngữ ('+words.length+')','',...T(['ID','Tên','Ô','Phù văn','Thưởng'],words.map(w=>[w.id,w.name,types[w.t],w.runes.map(id=>materials[id].name).join(' + '),'Cường hoá +'+w.power+(w.mods?' • '+mods(w.mods):'')])),
 '## Combo ('+combos.length+')','',...T(['ID','Tên','Lớp','Chuỗi','Thưởng khi đủ','Mở bởi','Mô tả'],combos.map(c=>[c.id,c.name,c.secret!=null?secretNames[c.secret]:classes[c.cls].name,c.seq.map(i=>skills[i].name===pendingText?skills[i].id:skills[i].name).join(' → '),comboEffects[c.effect],c.relic?uniques.find(u=>u.id===c.relic).name:'—',c.desc])),
 '## Tinh thể chế đồ ('+essences.length+')','',...T(['ID','Tên','Công dụng'],essences.map(e=>[e.id,e.name,e.use])),
 '## Cơ chế địch ('+Object.keys(mechs).length+')','',...T(['Khoá','Tên','Báo trước','Cách đáp'],Object.entries(mechs).map(([k,m])=>[k,m.name,m.tell||'(thụ động, luôn hiện)',m.answer])),
 '## Tính chất tinh anh','',eliteNames.join(' • '),'',
 '## Trạng thái ('+statuses.length+')','','Xem design/STATUS_LIST.md.','']
fs.writeFileSync('design/TEN_DO_MOI.md',old.replace(/\n+$/,'\n')+out.join('\n'))
const long=[...bases,...affixes,...uniques,...sets,...words,...combos,...essences,...statuses,...Object.values(mechs)].filter(x=>[...x.name].length>30)
if(long.length){console.error('Tên quá 30 ký tự: '+long.map(x=>x.name).join(', '));process.exit(1)}
console.log('Đã xuất FX_LIST ('+rows.length+' ID), STATUS_LIST ('+statuses.length+'), TEN_DO_MOI.')

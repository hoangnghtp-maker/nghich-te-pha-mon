// Nạp tên độc bản (TEN_DO_DOC_BAN_v2.json, trường "moi") và flavor (MO_TA_DO_v2.json) vào data/text-items.js.
// Không sửa chữ. Ô không nạp được (sai ID, rỗng, quá dài, trùng) ghi vào design/NAP_TEN_DO_LOI.md.
require('../tests/load')
const read=f=>JSON.parse(fs.readFileSync('design/chu/'+f,'utf8'))
const names=read('TEN_DO_DOC_BAN_v2.json'),text=read('MO_TA_DO_v2.json')
const errors=[],out={names:{},old:{},flavor:{},build:{}}
const note=(src,id,why)=>errors.push('| '+src+' | '+id+' | '+why+' |')
const target=id=>/^u\d+$/.test(id)?uniques[+id.slice(1)]:/^i\d+$/.test(id)?bases[+id.slice(1)]:/^s\d+$/.test(id)?sets[+id.slice(1)]:/^w\d+$/.test(id)?words[+id.slice(1)]:null
const seen=new Map
for(const [id,v] of Object.entries(names)){
 const x=target(id),src='TEN_DO_DOC_BAN_v2.json'
 if(!x||id[0]==='s'||id[0]==='w'){note(src,id,'ID không có trong game');continue}
 if(typeof v.moi!=='string'||!v.moi.trim()){note(src,id,'thiếu trường "moi"');continue}
 if(v.moi.length>30){note(src,id,'tên dài '+v.moi.length+' > 30 ký tự');continue}
 if(seen.has(v.moi)){note(src,id,'trùng tên với '+seen.get(v.moi));continue}
 // Tên cũ trong file phải khớp tên đang có trong game (hoặc game đã mang tên mới), nếu không thì file viết cho bản khác.
 const now=x.oldName??x.name
 if(v.cu!==now&&v.moi!==x.name){note(src,id,'trường "cu" là "'+v.cu+'" nhưng game đang có "'+now+'"');continue}
 seen.set(v.moi,id);out.names[id]=v.moi;out.old[id]=v.cu
}
const limits={u:140,s:160,w:120}
for(const [id,v] of Object.entries(text)){
 const x=target(id),src='MO_TA_DO_v2.json'
 if(!x||id[0]==='i'){note(src,id,'ID không có trong game');continue}
 if(typeof v.flavor!=='string'||!v.flavor.trim()){note(src,id,'thiếu flavor');continue}
 if(v.flavor.length>limits[id[0]]){note(src,id,'flavor dài '+v.flavor.length+' > '+limits[id[0]]);continue}
 out.flavor[id]=v.flavor
 if(id[0]==='s'){if(typeof v.build==='string'&&v.build.trim()&&v.build.length<=80)out.build[id]=v.build;else note(src,id,'thiếu hoặc quá dài trường "build"')}
}
const missing=[...uniques.filter(u=>!out.names[u.id]).map(u=>u.id+' (tên)'),...[...uniques,...sets,...words].filter(x=>!out.flavor[x.id]).map(x=>x.id+' (flavor)')]
fs.writeFileSync('data/text-items.js','// Sinh bởi tools/import-item-text.js từ design/chu/TEN_DO_DOC_BAN_v2.json và MO_TA_DO_v2.json. Không sửa tay.\nconst itemText='+JSON.stringify(out,null,1)+'\n')
fs.writeFileSync('design/NAP_TEN_DO_LOI.md',['# Nạp tên và mô tả đồ','',
 '- Nguồn tên: `TEN_DO_DOC_BAN_v2.json` (trường "moi"). Không dùng `TEN_DO_DOC_BAN_MOI.json`.',
 '- Nguồn flavor: `MO_TA_DO_v2.json` (trên Drive không có `MO_TA_DO_v3.json`; file tự kiểm của phiên chữ ghi rõ v3 không phát sinh).',
 '- Đã nạp: '+Object.keys(out.names).filter(k=>k[0]==='u').length+'/90 tên độc bản, '+Object.keys(out.names).filter(k=>k[0]==='i').length+'/3 tên đồ nền, '+
  Object.keys(out.flavor).filter(k=>k[0]==='u').length+'/90 flavor độc bản, '+Object.keys(out.flavor).filter(k=>k[0]==='s').length+'/16 flavor bộ, '+Object.keys(out.build).length+'/16 câu lối build của bộ, '+Object.keys(out.flavor).filter(k=>k[0]==='w').length+'/32 flavor kết ngữ.',
 '- Ô còn thiếu sau khi nạp: '+(missing.length?missing.join(', '):'không'),'',
 '## Ô không nạp được ('+errors.length+')','',...(errors.length?['| File | ID | Lý do |','|---|---|---|',...errors]:['Không có.']),''].join('\n'))
console.log('Tên '+Object.keys(out.names).length+' • flavor '+Object.keys(out.flavor).length+' • lỗi '+errors.length+' • thiếu '+missing.length)

const fs=require('node:fs'),path=require('node:path')
const {rows}=require('./manifest')
function dimensions(b){
 const size=(type,w,h)=>{if(!w||!h)throw Error();return {type,w,h}}
 if(b.subarray(0,8).toString('hex')==='89504e470d0a1a0a'&&b.toString('ascii',12,16)==='IHDR'&&b.includes('IDAT')&&b.includes('IEND'))
  return size('png',b.readUInt32BE(16),b.readUInt32BE(20))
 if(b.toString('ascii',0,4)==='RIFF'&&b.toString('ascii',8,12)==='WEBP'&&b.readUInt32LE(4)+8<=b.length){
  const kind=b.toString('ascii',12,16)
  if(kind==='VP8X')return size('webp',1+b.readUIntLE(24,3),1+b.readUIntLE(27,3))
  if(kind==='VP8L'&&b[20]===47){let v=b.readUInt32LE(21);return size('webp',1+(v&16383),1+((v>>>14)&16383))}
  if(kind==='VP8 '&&b.readUIntLE(23,3)===0x2a019d)return size('webp',b.readUInt16LE(26)&16383,b.readUInt16LE(28)&16383)
 }
 if(b.readUInt16BE(0)===0xffd8&&b.lastIndexOf(Buffer.from([255,217]))>2){
  let i=2
  while(i<b.length&&b[i]===255){
   while(b[i]===255)i++
   let marker=b[i++],len=b.readUInt16BE(i)
   if(len<2||i+len>b.length)break
   if([192,193,194,195,197,198,199,201,202,203,205,206,207].includes(marker))
    return size('jpg',b.readUInt16BE(i+5),b.readUInt16BE(i+3))
   i+=len
  }
 }
 throw Error('Không đọc được định dạng')
}
// Ảnh hiệu ứng combat không nằm trong manifest (game tự rơi về ảnh dự phòng/khối màu khi thiếu):
// assets/fx/<ID kỹ năng chủ động | an_he_0..3 | _lua,_bang,_set,_doc,_vatly,_hoi>.png và assets/status/<ID trạng thái>.png.
// Tệp đúng ID thì hợp lệ (chỉ cần là PNG đọc được); sai ID vẫn tính là tệp thừa.
const optional=new Set([...skills.filter(k=>!k.passive).map(k=>'fx/'+k.id),...[0,1,2,3].map(i=>'fx/an_he_'+i),
 ...['lua','bang','set','doc','vatly','hoi'].map(n=>'fx/_'+n),...statuses.map(v=>'status/'+v.id)])
const retired=new Set(skills.filter(k=>k.passive).map(k=>'fx/'+k.id))
function check(root='assets'){
 const errors={missing:[],invalid:[],wrongSize:[],extra:[],duplicates:[],effects:[],effectsMissing:[]}
 const expected=new Map(rows.map(r=>[r.type+'/'+r.id,r])),found=new Map()
 function visit(dir){
  for(const f of fs.readdirSync(dir,{withFileTypes:true})){
   const file=path.join(dir,f.name)
   if(f.isDirectory()){visit(file);continue}
   if(f.name==='.gitkeep')continue
   const rel=path.relative(root,file).split(path.sep).join('/'),ext=path.extname(rel)
   const key=rel.slice(0,rel.length-ext.length),r=expected.get(key)
   if(!r&&optional.has(key)){
    try{if(ext!=='.png'||dimensions(fs.readFileSync(file)).type!=='png')throw Error();errors.effects.push(key)}catch{errors.invalid.push(file)}
    continue
   }
   // Ảnh hiệu ứng vẽ từ trước cho chiêu nay đã thành nội tại: giữ lại, không tính thừa, không tính thiếu.
   if(!r&&retired.has(key))continue
   if(!r){errors.extra.push(file);continue}
   try{
    if(!formats.includes(ext.slice(1)))throw Error()
    let {type,w,h}=dimensions(fs.readFileSync(file))
    if('.'+type!==ext)throw Error()
    if(found.has(key))errors.duplicates.push(file+' / '+found.get(key))
    found.set(key,file)
    if(w!==r.width||h!==r.height)errors.wrongSize.push(file+' • '+w+'×'+h+' → '+r.width+'×'+r.height)
   }catch{errors.invalid.push(file)}
  }
 }
 visit(root)
 for(const [key,r] of expected)if(!found.has(key))errors.missing.push(r.path)
 for(const key of optional)if(!errors.effects.includes(key))errors.effectsMissing.push('assets/'+key+'.png')
 return errors
}
if(require.main===module){
 const result=check()
 const labels={missing:'Chưa có tệp hợp lệ',invalid:'Sai định dạng hoặc không đọc được',wrongSize:'Sai kích thước',extra:'Tệp thừa',duplicates:'Nhiều tệp cho cùng ID'}
 for(let k in labels)console.log('\n'+labels[k]+' ('+result[k].length+')\n'+result[k].join('\n'))
 console.log('\nẢnh hiệu ứng/trạng thái (ngoài manifest, có dự phòng): '+result.effects.length+'/'+optional.size+' • chưa có ('+result.effectsMissing.length+')\n'+result.effectsMissing.join('\n'))
 console.log('\nẢnh còn thiếu: '+(result.missing.length+result.effectsMissing.length))
 if(result.missing.length||result.effectsMissing.length||result.invalid.length||result.wrongSize.length||result.extra.length||result.duplicates.length)process.exitCode=1
}
module.exports={check,dimensions}

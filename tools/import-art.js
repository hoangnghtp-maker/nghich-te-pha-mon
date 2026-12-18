// Nạp lô ảnh đã duyệt vào assets/. Không sửa ảnh, không đụng art_pixel/.
// Dùng: node tools/import-art.js <lô.zip.b64.txt | lô.zip> [lô khác…]   (nạp theo thứ tự ghi, lô sau đè lô trước)
// SHA-256 đọc từ file <tên lô>.sha256.txt nằm cạnh file lô; thiếu hoặc lệch thì dừng, chưa chép gì của lô đó.
const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib'),crypto=require('node:crypto')
const root=path.join(__dirname,'..'),marker='out/assets/'
// Đọc ZIP bằng bảng mục lục cuối file (stored hoặc deflate), không cần thư viện ngoài.
function unzip(b){
 let e=b.length-22
 while(e>=0&&b.readUInt32LE(e)!==0x06054b50)e--
 if(e<0)throw Error('không phải ZIP')
 const files=[]
 for(let n=b.readUInt16LE(e+10),i=b.readUInt32LE(e+16);n--;){
  if(b.readUInt32LE(i)!==0x02014b50)throw Error('mục lục ZIP hỏng')
  const method=b.readUInt16LE(i+10),crc=b.readUInt32LE(i+16),size=b.readUInt32LE(i+20),len=b.readUInt32LE(i+24)
  const nameLen=b.readUInt16LE(i+28),at=b.readUInt32LE(i+42),name=b.toString('utf8',i+46,i+46+nameLen)
  i+=46+nameLen+b.readUInt16LE(i+30)+b.readUInt16LE(i+32)
  if(name.endsWith('/'))continue
  const start=at+30+b.readUInt16LE(at+26)+b.readUInt16LE(at+28),raw=b.subarray(start,start+size)
  if(method!==0&&method!==8)throw Error('kiểu nén lạ ở '+name)
  const data=method?zlib.inflateRawSync(raw):raw
  if(data.length!==len||zlib.crc32(data)!==crc)throw Error('CRC lệch ở '+name)
  files.push({name,data})
 }
 return files
}
function importLot(file){
 const base=file.replace(/\.zip(\.b64\.txt)?$/,'')
 if(base===file)throw Error('cần file .zip hoặc .zip.b64.txt')
 const shaFile=base+'.sha256.txt'
 if(!fs.existsSync(shaFile))throw Error('thiếu '+path.basename(shaFile))
 const want=fs.readFileSync(shaFile,'utf8').match(/[0-9a-f]{64}/i)?.[0].toLowerCase()
 if(!want)throw Error(path.basename(shaFile)+' không có mã SHA-256')
 const zip=file.endsWith('.txt')?Buffer.from(fs.readFileSync(file,'utf8').replace(/\s+/g,''),'base64'):fs.readFileSync(file)
 const got=crypto.createHash('sha256').update(zip).digest('hex')
 if(got!==want)throw Error('SHA-256 lệch: '+got+' ≠ '+want)
 // Giải nén xong toàn bộ rồi mới chép, để lô hỏng không chép dở.
 const list=unzip(zip).filter(f=>f.name.includes(marker)).map(f=>({rel:f.name.slice(f.name.indexOf(marker)+marker.length),data:f.data}))
 if(!list.length)throw Error('không có '+marker)
 let fresh=0,changed=0,same=0
 for(const {rel,data} of list){
  if(rel.split('/').includes('..')||path.isAbsolute(rel))throw Error('đường dẫn lạ: '+rel)
  const to=path.join(root,'assets',rel)
  if(!fs.existsSync(to))fresh++
  else if(fs.readFileSync(to).equals(data))same++
  else changed++
  fs.mkdirSync(path.dirname(to),{recursive:true});fs.writeFileSync(to,data)
 }
 console.log(path.basename(base)+' • SHA-256 khớp • '+list.length+' ảnh (mới '+fresh+', đè '+changed+', giống cũ '+same+')')
}
const lots=process.argv.slice(2)
if(!lots.length){console.error('Dùng: node tools/import-art.js <lô.zip.b64.txt | lô.zip> [lô khác…]');process.exit(2)}
for(const file of lots){
 try{importLot(file)}catch(e){console.error('DỪNG • '+path.basename(file)+' • '+e.message);process.exit(1)}
}
process.chdir(root)
const result=require('./check-assets').check(),byType={}
for(const p of result.missing){const t=p.split('/')[1];byType[t]=(byType[t]||0)+1}
console.log('\nẢnh còn thiếu: '+result.missing.length+(result.missing.length?' ('+Object.entries(byType).map(([t,n])=>t+' '+n).join(', ')+')':''))
fs.mkdirSync('design',{recursive:true})
fs.writeFileSync('design/ANH_CON_THIEU.md','# Ảnh còn thiếu\n\nSinh bởi `node tools/import-art.js`. Tổng: '+result.missing.length+'\n\n'+
 Object.entries(byType).map(([t,n])=>'- '+t+': '+n).join('\n')+'\n\n'+result.missing.join('\n')+'\n')
const bad=[['Sai định dạng',result.invalid],['Sai kích thước',result.wrongSize],['Tệp thừa (không có trong manifest)',result.extra],['Trùng ID',result.duplicates]]
for(const [label,list] of bad)if(list.length)console.log(label+': '+list.length+'\n '+list.slice(0,20).join('\n ')+(list.length>20?'\n …':''))
console.log('Danh sách đầy đủ: design/ANH_CON_THIEU.md')
if(bad.some(([,list])=>list.length))process.exitCode=1

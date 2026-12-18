// Ghi data/version.js: tên bản + SHA rút gọn của toàn bộ file chạy game (index.html, data, engine, ui, art/loader.js, assets).
// SHA = 7 ký tự đầu SHA-256 của (đường dẫn + nội dung) từng file theo thứ tự tên, không tính chính data/version.js.
// Dùng: node tools/build-version.js [tên bản]   • kiểm lại mà không ghi: node tools/build-version.js --check
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const root=path.join(__dirname,'..'),out=path.join(root,'data/version.js')
const runtime=['index.html','data','engine','ui','art/loader.js','assets']
function walk(rel){const full=path.join(root,rel);if(!fs.existsSync(full))return [];if(fs.statSync(full).isFile())return [rel];return fs.readdirSync(full).sort().flatMap(n=>walk(rel+'/'+n))}
function files(){return runtime.flatMap(walk).filter(f=>f!=='data/version.js').sort()}
function digest(){const h=crypto.createHash('sha256');for(const f of files()){h.update(f+'\0');h.update(fs.readFileSync(path.join(root,f)));h.update('\0')}return h.digest('hex')}
module.exports={runtime,files,digest}
if(require.main===module){
 const sha=digest().slice(0,7),old=fs.existsSync(out)?fs.readFileSync(out,'utf8'):''
 if(process.argv[2]==='--check'){const ok=old.includes("sha:'"+sha+"'");console.log((ok?'Khớp':'LỆCH')+' • SHA file chạy game '+sha);process.exit(ok?0:1)}
 const name=process.argv[2]||/name:'([^']+)'/.exec(old)?.[1]||'Bản Chơi'
 fs.writeFileSync(out,"// Tự sinh bởi tools/build-version.js — không sửa tay.\nconst buildInfo={name:'"+name.replaceAll("'",'')+"',sha:'"+sha+"'}\n")
 console.log(name+' • '+sha+' • '+files().length+' file')
}

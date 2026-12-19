// Đăng bản chơi lên GitHub Pages bằng 1 lệnh:  node tools/deploy-web.js ["Tên bản"]
// Việc làm: (1) check-assets phải báo 0 ảnh thiếu; (2) ghi data/version.js (tên bản + SHA rút gọn);
// (3) chép ĐÚNG các file chạy game (index.html, data, engine, ui, art/loader.js, assets) vào bản sao repo web, thay toàn bộ nội dung cũ;
// (4) commit + push nhánh main. Không đưa tests/, tools/, archive/, design/, art_pixel/, voice/, file .md.
// Cần: git đã đăng nhập được vào repo. Đổi repo bằng biến môi trường WEB_REPO.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process')
const {files,digest}=require('./build-version.js')
const root=path.join(__dirname,'..'),repo=process.env.WEB_REPO||'https://github.com/hoangnghtp-maker/nghich-te-pha-mon.git'
const run=(cmd,args,cwd=root,quiet=false)=>execFileSync(cmd,args,{cwd,encoding:'utf8',stdio:quiet?'pipe':['ignore','pipe','inherit']})
const art=require('./check-assets').check(path.join(root,'assets')),lack=art.missing.length+art.effectsMissing.length
if(lack||art.invalid.length||art.wrongSize.length||art.extra.length||art.duplicates.length){console.error('DỪNG: check-assets báo còn thiếu '+lack+' ảnh hoặc có tệp sai/thừa. Chạy node tools/check-assets.js để xem.');process.exit(1)}
console.log(run(process.execPath,['tools/build-version.js',...process.argv.slice(2,3)]).trim())
const sha=digest().slice(0,7),name=/name:'([^']+)'/.exec(fs.readFileSync(path.join(root,'data/version.js'),'utf8'))[1]
const work=fs.mkdtempSync(path.join(os.tmpdir(),'ntpm-web-'))
try{
 run('git',['clone','--quiet',repo,work],root)
 try{run('git',['checkout','--quiet','main'],work,true)}catch{run('git',['checkout','--quiet','--orphan','main'],work)}
 // Xoá sạch nội dung cũ (trừ .git) để file đã bỏ không còn sót trên web.
 for(const n of fs.readdirSync(work))if(n!=='.git'&&n!=='thu-nghiem')fs.rmSync(path.join(work,n),{recursive:true,force:true})
 const list=[...files(),'data/version.js']
 for(const f of list){const to=path.join(work,f);fs.mkdirSync(path.dirname(to),{recursive:true});fs.copyFileSync(path.join(root,f),to)}
 // .nojekyll: GitHub Pages mặc định bỏ file bắt đầu bằng "_" (assets/fx/_lua.png…); file này tắt việc đó.
 fs.writeFileSync(path.join(work,'.nojekyll'),'')
 const banned=fs.readdirSync(work).filter(n=>!['.git','.nojekyll','index.html','data','engine','ui','art','assets','thu-nghiem'].includes(n))
 if(banned.length||fs.readdirSync(path.join(work,'art')).join()!=='loader.js'){console.error('DỪNG: có file ngoài danh sách chạy game: '+banned.join(', '));process.exit(1)}
 run('git',['add','-A'],work)
 if(!run('git',['status','--porcelain'],work).trim()){console.log('Web đã là bản '+name+' • '+sha+', không có gì để đăng.')}
 else{
  run('git',['commit','--quiet','-m',name+' • '+sha],work)
  run('git',['push','--quiet','origin','main'],work)
  console.log('Đã đăng '+list.length+' file • '+name+' • '+sha+' • commit '+run('git',['rev-parse','--short','HEAD'],work).trim())
 }
 const m=/github\.com[:/]([^/]+)\/([^/.]+)/.exec(repo)
 if(m)console.log('Link: https://'+m[1]+'.github.io/'+m[2]+'/  (GitHub cần 1–2 phút để cập nhật)\nKiểm: node tools/check-web.js https://'+m[1]+'.github.io/'+m[2]+'/')
}finally{fs.rmSync(work,{recursive:true,force:true})}

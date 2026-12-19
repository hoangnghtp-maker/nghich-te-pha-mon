// Đăng BẢN THỬ GIAO DIỆN vào thư mục thu-nghiem/ của repo web:  node tools/deploy-thu.js
// Chỉ chép 4 tệp thu-nghiem/{index.html,thu.js,thu-loi.js,thu.css}; KHÔNG đụng tệp nào ở gốc (bản chính).
// Bản thử dùng chung data/, engine/, ui/, assets/ của bản chính qua <base href="../">.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{execFileSync}=require('node:child_process')
const root=path.join(__dirname,'..'),repo=process.env.WEB_REPO||'https://github.com/hoangnghtp-maker/nghich-te-pha-mon.git'
const run=(args,cwd)=>execFileSync('git',args,{cwd,encoding:'utf8'})
const work=fs.mkdtempSync(path.join(os.tmpdir(),'ntpm-thu-'))
try{
 run(['clone','--quiet',repo,work],root);run(['checkout','--quiet','main'],work)
 fs.rmSync(path.join(work,'thu-nghiem'),{recursive:true,force:true});fs.mkdirSync(path.join(work,'thu-nghiem'))
 for(const f of ['index.html','thu.js','thu-loi.js','thu.css'])fs.copyFileSync(path.join(root,'thu-nghiem',f),path.join(work,'thu-nghiem',f))
 run(['add','-A','thu-nghiem'],work)
 const changed=run(['status','--porcelain'],work).trim().split('\n').filter(Boolean)
 if(changed.some(l=>!l.slice(3).startsWith('thu-nghiem/'))){console.error('DỪNG: có thay đổi ngoài thu-nghiem/: '+changed.join(', '));process.exit(1)}
 if(!changed.length)console.log('Bản thử trên web đã là bản mới nhất.')
 else{run(['commit','--quiet','-m','Bản thử giao diện (thu-nghiem/)'],work);run(['push','--quiet','origin','main'],work);console.log('Đã đăng thu-nghiem/ • commit '+run(['rev-parse','--short','HEAD'],work).trim())}
 const m=/github\.com[:/]([^/]+)\/([^/.]+)/.exec(repo)
 if(m)console.log('Link: https://'+m[1]+'.github.io/'+m[2]+'/thu-nghiem/')
}finally{fs.rmSync(work,{recursive:true,force:true})}

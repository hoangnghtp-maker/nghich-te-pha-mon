const {execFileSync}=require('node:child_process')
const path=require('node:path')
const N=Number(process.env.N||100)
if(!Number.isSafeInteger(N)||N<1)throw Error('N')
let failed=0
function measure(file,smart=true,partner=-1){
 const env={...process.env,N,SMART:Number(smart),PARTNER:partner,BOSS_ROWS:1}
 for(const key of ['MERC','EXTRA','MAPS','BR','XACK'])delete env[key]
 const output=execFileSync(process.execPath,[path.join(__dirname,'mo-phong',file+'.cjs')],{env,encoding:'utf8'})
 const rows=output.split(/\r?\n/).filter(line=>line.startsWith('[')).map(line=>JSON.parse(line))
 const expected={'trum-thap':90,'trum-cuoi':55,'tran-dau':10}
 if(rows.length!==expected[file])throw Error('Thiếu ô '+file)
 return rows
}
function check(name,actual,min,max){
 const bad=!(actual>=min&&actual<=max)
 if(bad)failed++
 console.log(name+' | '+min+'–'+max+'% | '+Number(actual.toFixed(3))+'% '+(bad?'LỆCH':''))
}
console.log('Trận | Lớp | Lối đánh | Mục tiêu | Thực tế')
const before=[82,100,68,100,45,99.5,60,100,73.5,100]
for(const [i,[c,style,value]] of measure('tran-dau').entries()){
 const ref=before[i]
 check('Lô Hoa Lâm N=200 trước '+ref+'% | '+c+' | '+style,value,ref-5,Math.min(100,ref+5))
}
// Hải Tảo Cung cấp 1 và Ngọc Lăng cấp 4 dùng 10 ô hợp lệ.
// Quần và áo choàng từ cấp 6 chỉ đo tham khảo trong PR.
const solo=new Map()
const key=(boss,extra,c)=>[boss,extra,c].join('/')
console.log('N='+N)
for(const smart of [true,false]){
 const style=smart?'khôn':'ẩu'
 for(const [boss,extra,c,w] of measure('trum-thap',smart)){
  const rate=w*100/N
  if(smart)solo.set(key(boss,extra,c),rate)
  const grade=!extra&&!['Đồng Ngưu','Hư Linh Ngư Lão'].includes(boss)&&smart
  check(boss+' +'+extra+' | '+c+' | '+style,rate,grade?75:0,grade?90:!extra&&!smart?5:100)
 }
 for(const [name,,c,w,slots] of measure('trum-cuoi',smart)){
  const boss=name.startsWith('Trùm tháp')?'Cừu Liệt':name.split(' (')[0]
  const tower=solo.get(key(boss,0,c))
  const gate=name.startsWith('Sứ Giả')
  const min=smart?tower??75:0
  const max=smart?97:gate?0:tower===undefined?2:5
  check(name+' '+slots+' ô | '+c+' | '+style,w*100/N,min,max)
 }
}
for(let partner=0;partner<4;partner++){
 for(const [boss,extra,c,w] of measure('trum-thap',true,partner)){
  check(boss+' +'+extra+' | '+c+' | khôn bạn '+partner,w*100/N,solo.get(key(boss,extra,c)),100)
 }
}
console.log(failed+' ô LỆCH')
if(failed)process.exitCode=1

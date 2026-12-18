// Bố cục bảng chi tiết đồ trong trình duyệt thật (Chrome headless), ở 390px và 1366px.
// Đạt khi: ở mọi màn có bảng chi tiết đồ, mọi nút hành động đều nhìn thấy, không bị bảng chi tiết hay khung che, và bấm thật thì có tác dụng.
// Thoát mã ≠ 0 khi không đạt. Cần Chrome (biến CHROME nếu không tự dò được).
const path=require('node:path'),{withChrome}=require('./browser.js')
const url='file://'+path.join(__dirname,'..','index.html').replaceAll('\\','/')
const rows=[],bad=[]
const check=(name,ok,note='')=>{rows.push([name,ok?'ĐẠT':'KHÔNG',note]);if(!ok)bad.push(name)}
// Dựng nhân vật ở trấn với túi có đủ loại bảng chi tiết dài: độc bản, món của bộ (mặc 2 món), kết ngữ, hiếm có lỗ đã khảm, ma thuật chưa nhận diện.
const setup=`(()=>{localStorage.clear();create(0,'Kiểm',[]);while(p.queue&&p.queue.length)endReading(p);p.scene=null;p.lv=60;p.stats=[200,200,200,200];p.gold=5000;p.scroll=3
 const S=sets[3],sp=S.parts.map(id=>{const x=make(baseOf({id}),3,S);x.known=true;return x})
 const u=unique(uniques[66]);u.known=true
 const W=words[8],wb=make(bases.find(b=>b.t===W.t&&b.tier===2));wb.sockets=W.runes.slice();wb.word=W.id;wb.power=W.power;wb.r=5;renameItem(wb)
 const rare=make(bases[41],2);rare.known=true;rare.sockets=['g3',null]
 const raw=make(bases[20],1);raw.known=false
 p.eq={};p.eq[baseOf(sp[0]).slot]=sp[0];p.eq[baseOf(sp[1]).slot]=sp[1]
 p.bag=[u,sp[2],wb,rare,raw,{id:'g7'},{id:'r5'}];p.box=[];stash.length=0
 const u2=unique(uniques[12]);u2.known=true;stash.push(u2);const s2=make(baseOf({id:S.parts[3]||S.parts[0]}),3,S);s2.known=true;p.box.push(s2)
 window.T={inTown:inTown()};return JSON.stringify(window.T)})()`
// Đo mọi nút trong bảng: cuộn nút vào giữa khung nhìn rồi kiểm (1) nằm trọn trong khung nhìn, (2) điểm giữa nút thuộc về chính nút, (3) không giao với bảng chi tiết nào.
const measure=`(()=>{const side=document.querySelector('aside');if(!side)return JSON.stringify({none:true})
 const out=[];for(const b of side.querySelectorAll('button')){if(b.closest('.bag')||b.closest('.close'))continue // ô lưới túi và thanh Đóng dính đầu bảng không phải nút hành động
  b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,top=document.elementFromPoint(cx,cy)
  const cover=[...side.querySelectorAll('.card')].some(c=>{if(b.contains(c))return false;const q=c.getBoundingClientRect();return q.left<r.right-1&&q.right>r.left+1&&q.top<r.bottom-1&&q.bottom>r.top+1})
  out.push({t:b.textContent.trim().slice(0,24),x:Math.round(cx),y:Math.round(cy),inView:r.width>20&&r.height>20&&r.left>=0&&r.right<=innerWidth+.5&&r.top>=0&&r.bottom<=innerHeight+.5,onTop:!!top&&(top===b||b.contains(top)),cover})}
 return JSON.stringify({out,over:document.documentElement.scrollWidth-innerWidth,sideOver:side.scrollWidth-side.clientWidth})})()`
const point=text=>`(()=>{const b=[...document.querySelectorAll('aside button')].find(b=>b.textContent.trim().startsWith(${JSON.stringify(text)}));if(!b)return null;b.scrollIntoView({block:'center'});const r=b.getBoundingClientRect();return JSON.stringify({x:r.left+r.width/2,y:r.top+r.height/2})})()`
withChrome(async open=>{
 for(const [w,h] of [[390,844],[1366,900]]){
  const pg=await open(url,w,h),tag=w+'px • '
  const info=JSON.parse(await pg.ev(setup));check(tag+'nhân vật đứng trong trấn',info.inTown)
  const screen=async(name,js,minButtons,needs=[])=>{
   await pg.ev(js+';render();1');await pg.sleep(350)
   const m=JSON.parse(await pg.ev(measure)),list=m.out||[],wrong=list.filter(b=>!b.inView||!b.onTop||b.cover)
   const missing=needs.filter(n=>!list.some(b=>b.t.startsWith(n)))
   check(tag+name+': '+list.length+' nút nhìn thấy, không bị che',list.length>=minButtons&&!wrong.length&&!missing.length,wrong.length?wrong.slice(0,3).map(b=>b.t+(b.inView?'':' ngoài khung')+(b.onTop?'':' bị đè')+(b.cover?' giao bảng chi tiết':'')).join('; '):missing.length?'thiếu nút '+missing.join(', '):'')
   check(tag+name+': không tràn ngang',m.over<=0&&m.sideOver<=0,'trang '+m.over+' • bảng '+m.sideOver)
  }
  const acts=['Trang bị','Bán','Gửi kho chung','Cất rương riêng']
  await screen('túi • độc bản',"panel='Túi';sel=0",4,acts)
  await screen('túi • món của bộ',"panel='Túi';sel=1",4,acts)
  await screen('túi • kết ngữ',"panel='Túi';sel=2",4,acts)
  await screen('túi • hiếm có lỗ (thêm nút khảm)',"panel='Túi';sel=3",6,[...acts,'Tàn'].slice(0,4))
  await screen('túi • chưa nhận diện',"panel='Túi';sel=4",3,['Nhận diện','Bán','Gửi kho chung'])
  await screen('túi • đang mặc (nút Tháo)',"panel='Túi';sel=-1",2,['Tháo'])
  await screen('kho đồ (nút Lấy)',"panel='Kho đồ';sel=-1",3,['Lấy'])
  await screen('tiệm buôn (nút Mua)',"person=npcs.find(n=>n.i%8===1&&n.act===maps[p.map].act).i;dialog=0;panel='Đối thoại'",4,['Mua'])
  await screen('thợ rèn (nút Rèn)',"person=npcs.find(n=>n.i%8===2&&n.act===maps[p.map].act).i;dialog=0;panel='Đối thoại'",3,['Rèn'])
  await screen('lò chế tác',"panel='Chế tác';sel=-1",1)
  // Thanh dưới: khung ảnh không được cắt ngang nút (không còn thẻ ảnh phủ lên thanh), nút nào cũng nằm trên cùng.
  await pg.ev("panel='';render();1");await pg.sleep(300)
  const bar=JSON.parse(await pg.ev(`(()=>{const img=document.querySelector('.bar .frame img'),bs=[...document.querySelectorAll('.bar button')];return JSON.stringify({img:!!img&&getComputedStyle(img).display!=='none',n:bs.length,bad:bs.filter(b=>{const r=b.getBoundingClientRect(),t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return !(t===b||b.contains(t))||r.left<0||r.right>innerWidth+.5}).map(b=>b.textContent.trim())})})()`))
  check(tag+'thanh dưới: '+bar.n+' nút không bị khung cắt ngang',bar.n>=6&&!bar.img&&!bar.bad.length,bar.bad.join(', '))
  // Bấm thật từng nút hành động của túi và kiểm tác dụng.
  const press=async(text,sel,after)=>{await pg.ev("panel='Túi';sel="+sel+";render();1");await pg.sleep(300)
   const at=JSON.parse(await pg.ev(point(text))||'null');if(!at)return check(tag+'bấm "'+text+'"',false,'không thấy nút')
   await pg.tap(at.x,at.y);const ok=await pg.ev(after);check(tag+'bấm thật "'+text+'" có tác dụng',ok===true,String(ok))}
  await press('Trang bị',0,"Object.values(p.eq).some(x=>x.unique==='u66')&&!p.bag.some(x=>x.unique==='u66')")
  await press('Gửi kho chung',0,"stash.length===2&&stash[1].set===sets[3].id")
  await press('Bán',0,"p.gold>5000&&!p.bag.some(x=>x.word)")
  await press('Cất rương riêng',0,"p.box.length===2&&p.box[1].id===bases[41].id")
  await press('Nhận diện',0,"p.bag[0].known===true&&p.scroll===2")
  check(tag+'console không lỗi',!pg.errs.length,pg.errs.slice(0,2).join(' | '))
  pg.close()
 }
 const wide=Math.max(...rows.map(r=>r[0].length))
 for(const r of rows)console.log(r[0].padEnd(wide)+' | '+r[1]+(r[2]?' • '+r[2]:''))
 if(bad.length){console.log('\nKHÔNG ĐẠT: '+bad.join('; '));process.exitCode=1}else console.log('\nĐẠT: '+rows.length+' mục • nút hành động của mọi màn có bảng chi tiết đồ đều thấy và bấm được ở 390px và 1366px.')
}).catch(e=>{console.error('LỖI: '+e.message);process.exit(1)})

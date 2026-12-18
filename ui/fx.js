// Hiệu ứng combat: chớp, đẩy lùi, số sát thương, ảnh kỹ năng, biểu tượng trạng thái. Hệ số thời gian nằm ở BB.fx (data/balance-build.js).
const fxElement=[['lua','#ff7a3a'],['bang','#7fd4ff'],['set','#ffe14a'],['doc','#6fdc4a']],fxPhysical=['vatly','#ffffff'],fxHeal=['hoi','#8dffb0']
const fxProbe=new Map(),fxRect={}
let fxLayer=null,fxBusy=0
function fxTone(el,kind){return kind==='hồi'?fxHeal:fxElement[el]||fxPhysical}
// Thứ tự tìm ảnh: theo ID kỹ năng → theo hệ (hoặc _hoi) → khối màu (không cần file).
function fxSources(ev){return ['assets/fx/'+ev.id+'.png','assets/fx/_'+fxTone(ev.el,ev.kind)[0]+'.png']}
function statusSource(id){return 'assets/status/'+id+'.png'}
// Thử nạp ảnh một lần cho mỗi đường dẫn; hỏng thì thử đường kế, hết thì trả null. Không bao giờ ném lỗi.
function fxLoad(list,done,i=0){
 if(i>=list.length)return done(null)
 const url=list[i],known=fxProbe.get(url)
 if(known===true)return done(url)
 if(known===false)return fxLoad(list,done,i+1)
 let img
 try{img=new Image()}catch{fxProbe.set(url,false);return fxLoad(list,done,i+1)}
 img.onload=()=>{fxProbe.set(url,true);done(url)}
 img.onerror=()=>{fxProbe.set(url,false);fxLoad(list,done,i+1)}
 img.src=url
}
function fxCalm(){return !!cfg.calm}
function fxNode(unit){return document.querySelector('[data-unit="'+unit+'"]')}
function fxBox(unit){
 const n=fxNode(unit)
 if(n){const r=n.getBoundingClientRect();if(r.width)fxRect[unit]={x:r.left+r.width/2,y:r.top+r.height*.35,w:r.width,h:r.height,l:r.left,t:r.top}}
 return fxRect[unit]||{x:innerWidth/2,y:innerHeight*.4,w:120,h:120,l:innerWidth/2-60,t:innerHeight*.4-60}
}
function fxHost(){
 if(!fxLayer||!fxLayer.isConnected){fxLayer=document.createElement('div');fxLayer.id='fxLayer';document.body.append(fxLayer)}
 return fxLayer
}
function fxDrop(html,cl,box,ms){
 const b=document.createElement('div');b.className=cl;b.innerHTML=html
 b.style.left=box.x+'px';b.style.top=box.y+'px'
 fxHost().append(b);fxBusy++
 setTimeout(()=>{b.remove();fxBusy--},ms)
 return b
}
// Chớp: trắng khi trúng thường, đỏ khi chí mạng. Bật "Giảm chớp" thì chỉ đổi viền, không đổi độ sáng.
function fxFlash(node,crit){
 if(!node?.animate)return
 const t=BB.fx.flash
 if(fxCalm())node.animate([{outline:'2px solid '+(crit?'#ff5a4a':'#fff')},{outline:'2px solid transparent'}],t*2)
 else node.animate([{filter:crit?'brightness(1.5) sepia(1) saturate(7) hue-rotate(-28deg)':'brightness(3) saturate(0)'},{filter:'none'}],t)
}
// Đẩy lùi rồi về chỗ. dir: 1 = địch lùi lên trên/ra xa, -1 = phe ta lùi xuống.
function fxKnock(node,dir,crit){
 if(!node?.animate)return
 const d=(crit?BB.fx.knock[1]:BB.fx.knock[0])*dir
 node.animate([{transform:'translate(0,0)'},{transform:'translate('+d*.4+'px,'+-d+'px)',offset:.3},{transform:'translate(0,0)'}],{duration:BB.fx.knockMs,easing:'ease-out'})
}
function fxShake(){
 if(!cfg.shake||fxCalm())return
 document.querySelector('#app')?.animate?.([{transform:'translateX(4px)'},{transform:'translateX(-4px)'},{transform:'translateX(2px)'},{transform:'none'}],BB.fx.shakeMs)
}
function fxNumber(unit,n,el,crit){
 const [,color]=fxElement[el]||fxPhysical
 const b=fxDrop('−'+n,'fxNum'+(crit?' crit':''),fxBox(unit),BB.fx.numMs)
 b.style.color=color;b.style.marginLeft=(Math.random()*40-20|0)+'px'
}
function fxText(unit,text,color='#e9e2ff'){fxDrop(esc(text),'fxNum word',fxBox(unit),BB.fx.numMs).style.color=color}
// Ảnh tĩnh đè lên mục tiêu ~BB.fx.skillMs rồi mờ đi. Chưa có ảnh thì là khối màu theo hệ.
function fxSkill(ev){
 const [,color]=fxTone(ev.el,ev.kind),units=ev.kind==='buff'||ev.kind==='hồi'?['p']:ev.units
 for(const unit of units){
  const box=fxBox(unit),side=Math.max(72,Math.min(box.w,box.h,220))
  const b=fxDrop('','fxSkill'+(fxCalm()?' calm':''),{x:box.l+box.w/2,y:box.t+box.h/2},BB.fx.skillMs)
  b.style.width=b.style.height=side+'px';b.style.setProperty('--fx',color);b.style.animationDuration=BB.fx.skillMs+'ms'
  fxLoad(fxSources(ev),url=>{if(url){b.style.backgroundImage='url("'+url+'")';b.classList.add('img')}})
 }
}
function fxPlay(ev){
 if(ev.t==='skill')return fxSkill(ev)
 if(ev.t==='text')return fxText(ev.unit,ev.text)
 if(ev.t==='heal')return fxText(ev.unit,'Hồi',fxHeal[1])
 if(ev.t==='hit'){
  const node=fxNode(ev.unit),friend=ev.unit==='p'||ev.unit==='a'
  fxBox(ev.unit);fxFlash(node,ev.crit);fxKnock(node,friend?-1:1,ev.crit);fxNumber(ev.unit,ev.n,ev.el,ev.crit)
  if(ev.crit)fxShake()
 }
}
// Gọi sau mỗi lần vẽ lại: phát hết hàng đợi, giãn mỗi sự kiện BB.fx.gap ms, tổng không quá BB.fx.budget ms để không làm chậm lượt.
function fxFlush(){
 for(const n of document.querySelectorAll('[data-unit]'))fxBox(n.dataset.unit)
 if(!fxq.length)return
 const list=fxq.splice(0).slice(-BB.fx.max),gap=Math.min(BB.fx.gap,BB.fx.budget/list.length)
 list.forEach((ev,i)=>i?setTimeout(()=>fxSafe(ev),i*gap):fxSafe(ev))
}
function fxSafe(ev){try{fxPlay(ev)}catch(e){console.warn('fx',e)}}
// --- Biểu tượng trạng thái ---
function statusIcon(s,n){
 const meta=statuses.find(v=>v.id===s)
 return '<i class="st" data-st="'+meta.id+'" style="--st:'+meta.color+'" title="'+esc(meta.name)+'"><u>'+meta.tag+'</u>'+(n===''||n==null?'':'<sub>'+n+'</sub>')+'</i>'
}
function statusRow(who,f){return '<span class="sts">'+statusList(who,f).map(v=>statusIcon(v.id,v.n)).join('')+'</span>'}
function statusArt(){
 for(const n of document.querySelectorAll('.st:not(.img)'))fxLoad([statusSource(n.dataset.st)],url=>{if(url&&n.isConnected){n.style.backgroundImage='url("'+url+'")';n.classList.add('img')}})
}
function statusTip(node){
 document.querySelector('#stTip')?.remove()
 if(!node)return
 const meta=statuses.find(v=>v.id===node.dataset.st),r=node.getBoundingClientRect(),tip=document.createElement('div')
 tip.id='stTip';tip.innerHTML='<b>'+esc(meta.name)+'</b><br>'+esc(meta.hint||meta.desc)
 document.body.append(tip)
 tip.style.left=Math.max(6,Math.min(innerWidth-tip.offsetWidth-6,r.left))+'px';tip.style.top=Math.max(6,r.top-tip.offsetHeight-6)+'px'
}
// --- Khung phe ta và dòng combo trong trận ---
function partyView(f,s){
 const bar=(v,max,cl)=>'<span class="hpbar '+cl+'"><span style="width:'+clamp(v/max*100,0,100)+'%"></span></span>'
 const a=typeof activePartner==='function'?activePartner():null
 return '<div class="party"><div class="unit" data-unit="p"><b>'+esc(p.name)+'</b> '+Math.max(0,p.hp)+'/'+s.hp+bar(p.hp,s.hp,'hp')+bar(p.mp,s.mp,'mp')+statusRow('p',f)+'</div>'+
 (a?'<div class="unit" data-unit="a"><b>'+esc(actorNames[a.id])+'</b> '+Math.max(0,a.hp)+'/'+maxAlly(a)+bar(a.hp,maxAlly(a),'hp')+statusRow('a',f)+'</div>':'')+'</div>'
}
function comboBar(f,s){
 const list=comboView(f,s);if(!list.length)return ''
 return '<div class="combos">'+list.map(c=>{
  const k=skills[c.next],ok=p.mp>=c.cost&&!f.cd[k.i]
  return '<div class="combo'+(c.on?' on':'')+'"><b>'+esc(c.name)+'</b> <em>'+esc(c.effect.name||c.effect)+'</em><br>'+
  c.seq.map((id,i)=>'<span class="'+(i<c.step?'done':i===c.step?'next':'')+'">'+esc(skills[id].name)+'</span>').join(' → ')+
  '<br>Bước '+(c.step+1)+'/'+c.seq.length+(c.on?' • còn '+c.left+' lượt':'')+' • kế: '+c.cost+' năng lượng'+(ok?'':' <strong class="lack">'+(p.mp<c.cost?'thiếu năng lượng':'đang hồi chiêu')+'</strong>')+
  (p.learn[k.i]?B(esc(k.name)+' • '+c.cost,()=>turn('skill',k.i),c.on?'main':''):'')+'</div>'}).join('')+'</div>'
}
float=()=>{}
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{
  const st=e.target.closest?.('[data-st]')
  if(st){e.stopPropagation();e.preventDefault();statusTip(st)}else statusTip(null)
 },true)
 const draw=render
 render=function(){draw();statusArt();fxFlush()}
}

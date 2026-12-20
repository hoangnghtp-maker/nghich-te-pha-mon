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
function fxCalm(){return !!cfg.calm||!!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches}
function fxNode(unit){
 const node=document.querySelector('[data-unit="'+unit+'"]')
 return node?.querySelector('.art')||node
}
function fxBox(unit){
 const n=fxNode(unit)
 if(n){const r=n.getBoundingClientRect();if(r.width)fxRect[unit]={x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height,l:r.left,t:r.top}}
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
 if(!node?.animate||fxCalm())return
 const d=(crit?BB.fx.knock[1]:BB.fx.knock[0])*dir
 node.animate([{transform:'translate(0,0)'},{transform:'translate('+d*.4+'px,'+-d+'px)',offset:.3},{transform:'translate(0,0)'}],{duration:BB.fx.knockMs,easing:'ease-out'})
}
function fxShake(){
 if(!cfg.shake||fxCalm())return
 document.querySelector('#app')?.animate?.([{transform:'translateX(4px)'},{transform:'translateX(-4px)'},{transform:'translateX(2px)'},{transform:'none'}],BB.fx.shakeMs)
}
function fxLabel(unit,text,style,color){
 const box=fxBox(unit),friend=unit==='p'||unit==='a'
 const point={x:clamp(box.x,54,innerWidth-54),y:friend?box.t-17:box.y}
 const b=fxDrop(esc(text),'fxNum'+style+(friend?' partyLabel':''),point,BB.fx.numMs)
 b.dataset.label=unit;b.style.color=color
 if(fxCalm())b.style.animationName='fxFade'
 const labels=[...fxLayer.querySelectorAll('[data-label="'+unit+'"]')].reverse()
 let top=point.y+b.offsetHeight/2
 for(const [i,label] of labels.entries()){
  top-=label.offsetHeight
  if(i>=3||top<4){label.remove();continue}
  label.style.top=top+label.offsetHeight/2+'px'
  top-=5
 }
}
function fxNumber(unit,n,el,crit){
 const [,color]=fxElement[el]||fxPhysical
 fxLabel(unit,'−'+n,crit?' crit':'',crit?'#ffdf70':color)
}
function fxText(unit,text,color='#e9e2ff'){
 fxLabel(unit,text,' word',color)
}
const fxPaths={
 barrier:'M5 84C4 2 96 2 95 84L88 72C79 12 21 12 12 72ZM47 40L55 50L50 72L44 51ZM20 61L33 43L31 62ZM80 61L67 43L69 62Z',
 revenant:'M49 95C45 66 6 71 23 32C30 17 43 11 53 6Q46 15 63 22C87 33 88 56 66 70Q54 76 49 95ZM32 39Q34 58 47 53ZM69 39Q66 58 54 53Z',
 sanctuary:'M12 28L50 8L88 28L79 66L50 94L21 66ZM45 24H55V37H72V47H55V77H45V47H28V37H45Z',
 pin:'M5 92L60 37L52 30L94 6L71 48L64 41ZM17 24L43 32L34 39ZM78 84L61 66L70 59Z',
 slash:'M6 82Q31 40 93 11Q41 47 23 80L25 68Z',
 axe:'M12 8Q74 23 87 91Q68 61 44 56L53 48Q42 26 12 8Z',
 thrust:'M8 88L66 28L63 20L95 5L79 38L73 33Z',
 frost:'M46 92L34 51L51 7L59 46ZM62 83L69 49L88 29ZM32 74L14 42L29 50Z',
 storm:'M65 4L22 55L47 50L32 96L82 36L55 41Z',
 fire:'M31 88Q9 64 29 38Q25 58 44 60Q33 37 62 5Q50 32 72 46Q96 69 63 91Q75 65 54 53Q58 70 31 88Z',
 poison:'M50 8C47 30 26 48 30 62C35 85 68 82 70 62C74 45 53 28 50 8ZM15 51Q1 76 16 76Q29 74 15 51ZM84 23Q69 46 83 47Q96 45 84 23Z',
 shield:'M50 9L83 22L78 61Q72 78 50 92Q28 78 22 61L17 22ZM50 17L50 82Q70 67 70 55L74 28Z',
 evade:'M2 42L84 31L64 40ZM14 56L98 47L77 55ZM5 70L70 61L56 68Z',
 heal:'M45 18H55V45H82V55H55V82H45V55H18V45H45Z'
}
const fxResponse={
 parry:['slash','#ffac6f',true],barrier:['barrier','#84d9ff'],revenant:['revenant','#92ecbc'],
 sanctuary:['sanctuary','#ffe688'],pin:['pin','#f8d9a1',true],disrupt:['storm','#cdadff',true],
 blood:['poison','#ff7474'],soul:['revenant','#c3a7ff'],mirror:['evade','#9feaff']
}
function fxMark(unit,key,color){
 const box=fxBox(unit),size=Math.min(box.w,clamp(box.h,44,104))
 const b=fxDrop('<svg viewBox="0 0 100 100"><path fill-rule="evenodd" d="'+fxPaths[key]+'"/></svg>','fxMark',box,350)
 b.style.width=size+'px';b.style.color=color
 if(!fxCalm())b.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:.4},{transform:'translate(-50%,-50%) scale(1.08)',opacity:1,offset:.26},{transform:'translate(-50%,-50%) scale(1)',opacity:0}],340)
}
function fxDefense(unit,text){
 const dodge=text==='Né',node=fxNode(unit),color=dodge?'#9edfff':'#ffcd6c'
 fxMark(unit,dodge?'evade':'shield',color)
 if(!fxCalm()&&node?.animate){
  const shift=dodge?(unit==='p'?16:-16):0
  node.animate([{transform:'none'},{transform:`translateX(${shift}px) skewX(${dodge?-9:0}deg) scale(${dodge?1:.88})`,offset:.3},{transform:'none'}],260)
 }
 fxText(unit,text,color)
}
function fxSkill(ev){
 const [,color]=fxTone(ev.el,ev.kind),units=ev.kind==='buff'||ev.kind==='hồi'?['p']:ev.units
 for(const unit of units){
  const box=fxBox(unit),side=Math.min(box.w,clamp(box.h,50,104))
  const b=fxDrop('','fxSkill'+(fxCalm()?' calm':''),box,BB.fx.skillMs)
  b.style.width=b.style.height=side+'px';b.style.setProperty('--fx',color);b.style.animationDuration=BB.fx.skillMs+'ms'
  const mark=ev.kind==='hồi'?'heal':ev.kind==='buff'?'shield':['fire','frost','storm','poison'][ev.el]||([6,7].includes(ev.weapon)?'thrust':ev.weapon===1?'axe':'slash')
  const seq=fxSequence
  setTimeout(()=>{if(b.isConnected&&seq===fxSequence)fxMark(unit,mark,color)},BB.fx.gap)
  fxLoad(fxSources(ev),url=>{if(url){b.style.backgroundImage='url("'+url+'")';b.classList.add('img')}})
 }
}
function fxPlay(ev){
 if(ev.t==='skill')return fxSkill(ev)
 if(ev.t==='response'){
  const [mark,color,attack]=fxResponse[ev.id]
  fxMark(attack?ev.target:ev.unit,mark,color)
  return fxText(ev.unit,ev.text,color)
 }
 if(ev.t==='tick'){
  const color=ev.key==='độc'?'#97ed57':ev.key==='cháy'?'#ff9044':'#ff6a6a'
  fxMark(ev.unit,ev.key==='cháy'?'fire':'poison',color)
  return fxText(ev.unit,({độc:'Độc',cháy:'Hỏa','chảy máu':'Chảy máu'})[ev.key]+' −'+ev.n,color)
 }
 if(ev.t==='text'&&['Phòng thủ','Chặn','Né'].includes(ev.text))return fxDefense(ev.unit,ev.text)
 if(ev.t==='text')return fxText(ev.unit,ev.text)
 if(ev.t==='heal')return fxText(ev.unit,ev.n?'+'+ev.n:'Hồi',fxHeal[1])
 if(ev.t==='hit'){
  const node=fxNode(ev.unit),friend=ev.unit==='p'||ev.unit==='a'
  fxBox(ev.unit);fxFlash(node,ev.crit);fxKnock(node,friend?-1:1,ev.crit);fxNumber(ev.unit,ev.n,ev.el,ev.crit)
  if(ev.crit&&friend)fxShake()
 }
}
// Gọi sau mỗi lần vẽ lại: phát hết hàng đợi, giãn mỗi sự kiện BB.fx.gap ms, tổng không quá BB.fx.budget ms để không làm chậm lượt.
let fxSequence=0
function fxFinish(events){
 fxq.length=0
 const last=events.filter(e=>['hit','tick'].includes(e.t)).at(-1)
 if(!last)return
 const layer=fxHost(),box=fxBox(last.unit),image=fxNode(last.unit)?.querySelector('img')
 layer.classList.add('finish')
 if(image){
  const ghost=fxDrop('','fxGhost',box,440)
  ghost.style.width=box.w+'px'
  ghost.append(image.cloneNode())
 }
 const skill=events.find(e=>e.t==='skill'||e.t==='response')
 fxPlayList(skill?[skill,last]:[last])
 const seq=fxSequence
 setTimeout(()=>{if(seq===fxSequence)layer.classList.remove('finish')},650)
}
function fxPlayList(list){
 const seq=++fxSequence,gap=Math.min(BB.fx.gap,BB.fx.budget/list.length)
 list.forEach((ev,i)=>i?setTimeout(()=>{if(seq===fxSequence)fxSafe(ev)},i*gap):fxSafe(ev))
}
function fxFlush(){
 for(const n of document.querySelectorAll('[data-unit]'))fxBox(n.dataset.unit)
 if(!fxq.length)return
 fxLayer?.classList.remove('finish')
 fxPlayList(fxq.splice(0).slice(-BB.fx.max))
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

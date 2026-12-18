// Kiểm hiệu ứng combat bằng DOM giả: hàm chớp/đẩy lùi/số sát thương, ảnh kỹ năng rơi về dự phòng, biểu tượng trạng thái, lỗi console khi mở trận.
const fs0=require('node:fs'),path0=require('node:path'),root=path0.join(__dirname,'..')
const errors=[],bad=[],rows=[]
const check=(name,ok,note='')=>{rows.push([name,ok?'ĐẠT':'KHÔNG',note]);if(!ok)bad.push(name)}
for(const k of ['error','warn']){const old=console[k];console[k]=(...a)=>{if(!String(a[0]).includes('Cảnh báo'))errors.push(a.map(String).join(' '));if(process.env.VERBOSE)old(...a)}}
// --- DOM giả tối thiểu ---
const made=[],animated=[],timers=[]
class Node{
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.className='';this.isConnected=true;this.innerHTML='';this.textContent='';this.offsetWidth=80;this.offsetHeight=30;this.scrollTop=0
  const props={};this.style=new Proxy(props,{get:(o,k)=>k==='setProperty'?(n,v)=>{o[n]=v}:o[k],set:(o,k,v)=>{o[k]=v;return true}})
  const self=this;this.classList={add:c=>{self.className+=' '+c},remove(){},toggle(){},contains:c=>self.className.split(' ').includes(c)}}
 append(...n){this.children.push(...n)}
 remove(){this.isConnected=false}
 animate(frames,opt){animated.push({node:this,frames,opt});return {}}
 getBoundingClientRect(){return {left:10,top:20,width:120,height:160}}
 closest(){return null}
 querySelector(){return null}
 querySelectorAll(){return []}
 addEventListener(){}
}
const app=new Node('main'),bodyNode=new Node('body')
// Tìm phần tử theo data-unit / data-st trong HTML vừa vẽ.
function unitsOf(html){return [...html.matchAll(/data-unit="([^"]+)"/g)].map(m=>m[1])}
const unitNodes={}
global.document={body:bodyNode,documentElement:new Node('html'),createElement:t=>{const n=new Node(t);made.push(n);return n},addEventListener(){},
 querySelector(s){const u=/data-unit="([^"]+)"/.exec(s);if(u)return unitsOf(app.innerHTML).includes(u[1])?unitNodes[u[1]]||=Object.assign(new Node(),{dataset:{unit:u[1]}}):null;return s==='#app'?app:s==='#sky'||s==='#spark'?new Node():null},
 querySelectorAll(s){if(s==='[data-unit]')return unitsOf(app.innerHTML).map(u=>unitNodes[u]||=Object.assign(new Node(),{dataset:{unit:u}}));if(s.startsWith('.st'))return [...app.innerHTML.matchAll(/data-st="([^"]+)"/g)].map(m=>Object.assign(new Node('i'),{dataset:{st:m[1]}}));return []}}
global.innerWidth=390;global.innerHeight=844
global.localStorage={m:{},getItem(k){return this.m[k]??null},setItem(k,v){this.m[k]=String(v)},removeItem(k){delete this.m[k]}}
global.confirm=()=>true;global.alert=()=>{}
const tried=[]
global.Image=class{set src(v){this._s=v;tried.push(v);const ok=fs0.existsSync(path0.join(root,v));setTimeout(()=>ok?this.onload?.():this.onerror?.(),0)}get src(){return this._s}getAttribute(){return this._s}}
const realTimeout=setTimeout;global.setInterval=()=>0
require('./load.js')
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/script src="(ui\/[^"]+)"/g))run(file)
const css=fs.readFileSync('ui/game.css','utf8')
// 1. Hàm bắt buộc
for(const name of ['fxFlash','fxKnock','fxNumber','fxShake','fxText','fxSkill','fxSources','fxFlush','statusRow','statusIcon','statusTip'])check('Có hàm '+name,eval('typeof '+name)==='function')
for(const cl of ['.fxNum','.fxNum.crit','.fxSkill','.st','#fxLayer','.sts'])check('Có CSS '+cl,css.includes(cl+'{'))
check('Chớp ~120ms, đẩy lùi 6–10px, về chỗ ~200ms, ảnh kỹ năng ~500ms',BB.fx.flash===120&&BB.fx.knock[0]>=6&&BB.fx.knock[1]<=10&&BB.fx.knockMs===200&&BB.fx.skillMs===500)
check('Cài đặt có tắt rung màn và giảm chớp',/'shake'/.test(fs.readFileSync('ui/menu.js','utf8'))&&/'calm'/.test(fs.readFileSync('ui/menu.js','utf8'))&&'calm' in cfg&&'shake' in cfg)
const wait=ms=>new Promise(r=>realTimeout(r,ms))
;(async()=>{
 // 2. Mọi kỹ năng: ảnh riêng → ảnh hệ → khối màu
 const kinds={own:0,element:0,block:0},list=[...skills.map(k=>({id:k.id,el:k.el,kind:skillKind(k),name:k.name})),...elements.map((e,i)=>({id:'an_he_'+i,el:i,kind:'đơn',name:'Ấn '+e}))]
 const noFallback=[]
 for(const ev of list){
  const src=fxSources(ev),tone=fxTone(ev.el,ev.kind)
  if(src.length<2||!src[0].endsWith('/'+ev.id+'.png')||!/\/_(lua|bang|set|doc|vatly|hoi)\.png$/.test(src[1])||!/^#[0-9a-f]{6}$/i.test(tone[1])){noFallback.push(ev.id);continue}
  const url=await new Promise(done=>fxLoad(src,done))
  if(url&&!fs.existsSync(url))noFallback.push(ev.id)
  kinds[url===src[0]?'own':url?'element':'block']++
  const before=made.length
  try{fxSkill({t:'skill',...ev,all:false,units:[0]})}catch(e){noFallback.push(ev.id+' ném lỗi '+e.message)}
  const node=made[before]
  if(!node||!node.style['--fx']||!node.className.includes('fxSkill'))noFallback.push(ev.id+' không có khối màu')
 }
 await wait(5)
 check('Mọi kỹ năng có ảnh hoặc rơi về dự phòng ('+list.length+' ID)',!noFallback.length,noFallback.length?noFallback.slice(0,5).join(', '):'ảnh riêng '+kinds.own+' • ảnh hệ '+kinds.element+' • khối màu '+kinds.block)
 check('Hệ dự phòng: _lua _bang _set _doc _vatly _hoi',['lua','bang','set','doc'].every((n,i)=>fxTone(i,'đơn')[0]===n)&&fxTone(-1,'đơn')[0]==='vatly'&&fxTone(0,'hồi')[0]==='hoi')
 // 3. Trạng thái
 const noIcon=statuses.filter(s=>{const h=statusIcon(s.id,3);return !h.includes('data-st="'+s.id+'"')||!h.includes(s.tag)||!h.includes(s.color)||!h.includes('<sub>3</sub>')||!s.name||[...s.tag].length>2||!(s.hint||s.desc)})
 check('Mọi trạng thái có biểu tượng + chữ tắt + mô tả ('+statuses.length+')',!noIcon.length,noIcon.map(s=>s.id).join(', '))
 // 4. Mở trận thật cho 9 lớp: vẽ, đánh, phát hiệu ứng; gom khóa trạng thái engine sinh ra.
 const {setup,smart,plans,fresh,arena}=require('./bots.js'),{build}=plans();arena()
 const seen=new Set(),unknown=new Set(),shown=new Set()
 let hits=0,crits=0,casts=0,words=0,fights=0
 const scan=f=>{for(const k of Object.keys(f.fx))(statusByKey[k]?seen:unknown).add(k);for(const x of f.es)for(const k of Object.keys(x.fx))(statusByKey[k]?seen:unknown).add(k)}
 let seed=20261218;Math.random=()=>{seed=seed*1664525+1013904223>>>0;return seed/4294967296}
 for(let c=0;c<9;c++)for(const id of ['b7','b10','b27']){
  setup(c,30,1,build[checkIds[foes[id].check]](foes[id]));fresh();p.scene=null;p.dead=false;p.belt=[4,4,4,4];panel='';rest();start([id],'trùm',30);rest();fights++
  for(let n=0;n<40&&p.fight&&!p.dead;n++){
   const f=p.fight;scan(f)
   const html=combat();app.innerHTML=html
   for(const m of html.matchAll(/data-st="([^"]+)"/g))shown.add(m[1])
   for(const who of ['p',...f.es.map((x,i)=>i)])for(const v of statusList(who,f))if(!html.includes('data-st="'+v.id+'"')&&(who==='p'||f.es[who].hp>0))unknown.add('không vẽ '+v.id)
   if(!html.includes('data-unit="p"')||!f.es.some(x=>x.hp>0&&html.includes('data-unit="'+x.uid+'"')))unknown.add('thiếu data-unit')
   if(comboView(f,calc()).length&&!html.includes('class="combo'))unknown.add('thiếu dòng combo')
   smart(f);p.queue.length=0
   for(const ev of fxq){if(ev.t==='hit'){hits++;if(ev.crit)crits++}if(ev.t==='skill')casts++;if(ev.t==='text')words++}
   statusArt();fxFlush();await wait(1)
  }
 }
 await wait(700)
 check('Trạng thái engine sinh ra đều có biểu tượng',!unknown.size,[...unknown].join(', ')||'gặp '+seen.size+' khóa hiệu ứng • vẽ '+shown.size+' loại biểu tượng')
 const flash=animated.filter(a=>a.frames[0].filter||a.frames[0].outline).length,knock=animated.filter(a=>String(a.frames[1]?.transform).startsWith('translate(')&&a.opt?.duration===BB.fx.knockMs).length
 const nums=made.filter(n=>n.className.includes('fxNum')),critNums=nums.filter(n=>n.className.includes('crit')),shake=animated.filter(a=>a.node===app).length
 check('Trúng đòn có chớp',flash>0,flash+' lần')
 check('Trúng đòn có đẩy lùi rồi về chỗ',knock>0&&animated.filter(a=>a.opt?.duration===BB.fx.knockMs).every(a=>a.frames.at(-1).transform==='translate(0,0)'),knock+' lần')
 check('Số sát thương bật lên, chí mạng to hơn',nums.length>0&&critNums.length>0&&/\.fxNum\.crit\{font-size:42px/.test(css),nums.length+' số • '+critNums.length+' chí mạng')
 check('Chí mạng rung màn; tắt được',shake>0&&(()=>{const n=animated.length;cfg.shake=false;fxShake();cfg.shake=true;cfg.calm=true;fxShake();cfg.calm=false;return animated.length===n})(),shake+' lần')
 check('Giảm chớp: không đổi độ sáng',(()=>{cfg.calm=true;const n=animated.length;fxFlash(new Node(),true);cfg.calm=false;return animated.length===n+1&&!animated[n].frames[0].filter})())
 check('Số theo màu hệ',new Set(nums.map(n=>n.style.color)).size>=2,[...new Set(nums.map(n=>n.style.color))].join(' '))
 check('Có "Né" / "Chặn"',made.some(n=>n.innerHTML==='Né')&&fs.readFileSync('engine/combat.js','utf8').includes("'Chặn'"))
 check('Ảnh kỹ năng đè lên mục tiêu khi tung chiêu',casts>0&&made.some(n=>n.className.includes('fxSkill')),casts+' lần tung chiêu')
 check('Mở '+fights+' trận, console không lỗi',!errors.length,errors.slice(0,3).join(' | '))
 console.log('KIỂM TRA'.padEnd(62)+' | KẾT QUẢ')
 for(const [a,b,c] of rows)console.log(a.padEnd(62)+' | '+b+(c?' • '+c:''))
 if(bad.length){console.error('\nKHÔNG ĐẠT: '+bad.join('; '));process.exit(1)}
 console.log('\nĐẠT: '+rows.length+' mục • '+hits+' đòn trúng ('+crits+' chí mạng) • '+casts+' chiêu • '+statuses.length+' trạng thái • '+list.length+' ID hiệu ứng.')
 process.exit(0)
})().catch(e=>{console.error(e);process.exit(1)})

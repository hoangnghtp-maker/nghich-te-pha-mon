// Đếm nội dung đồ và combo. Thoát mã ≠ 0 khi dưới mức tối thiểu.
require('./load.js')
const rows=[],bad=[]
function need(name,value,min,note=''){const ok=value>=min;rows.push([name,'≥'+min,value,ok?'ĐẠT':'KHÔNG',note]);if(!ok)bad.push(name)}
function must(name,ok,note=''){rows.push([name,'có',ok?'có':'thiếu',ok?'ĐẠT':'KHÔNG',note]);if(!ok)bad.push(name)}
const className=c=>c<5?classes[c].name:secretNames[c-5]
need('Đồ nền',bases.length,90)
const slotIds=[...new Set(bases.map(b=>b.slot))].sort((a,b)=>a-b)
for(const slot of slotIds)for(let g=0;g<3;g++)need('  ô '+slot+' • bậc '+['thường','tinh','thượng'][g],bases.filter(b=>b.slot===slot&&b.grade===g).length,1)
need('Dòng thuộc tính',affixes.length,80)
need('  dòng phục vụ combo/năng lượng',affixes.filter(a=>[M.pool,M.regen,M.cost,M.combo,M.comboCost,M.hold,M.comboHeal].includes(a.stat)).length,8)
need('Độc bản',uniques.length,40)
need('  độc bản mới có dòng mạnh kèm dòng trừ',uniques.slice(firstRelic).filter(u=>u.plus?.length&&u.minus?.length).length,uniques.length-firstRelic)
need('  độc bản đổi/mở combo',uniques.filter(u=>u.open||u.alter).length,4)
for(let h=0;h<4;h++)need('  độc bản cho '+secretNames[h],uniques.filter(u=>u.hidden===h).length,1)
need('Bộ đồ',sets.length,8)
must('  mỗi bộ 3–5 món, thưởng 2/3/đủ',sets.every(s=>s.parts.length>=3&&s.parts.length<=5&&s.bonus[2]&&s.bonus[3]&&s.bonus[s.parts.length]))
need('Kết ngữ',words.length,30)
for(let e=0;e<4;e++)need('Ngọc khảm hệ '+elements[e],gems.filter((g,i)=>Math.floor(i/5)===e).length,1)
need('Công thức chế theo hướng (hồn tinh)',essences.length,6)
must('  hồn tinh chỉ rơi từ trùm tự do',essences.length>0&&essenceBosses.every(id=>foes[id].boss))
need('Trùm có bảng rơi riêng',bosses.filter(b=>b.table?.unique?.length&&b.table.set).length,bosses.length)
for(let c=0;c<9;c++){const all=combos.filter(x=>c<5?x.cls===c&&x.secret==null:x.secret===c-5),n=all.filter(x=>!x.relic).length;need('Combo gốc • '+className(c),n,2,'thêm '+(all.length-n)+' combo do độc bản mở');if(n>3)bad.push('combo gốc >3 • '+className(c))}
must('Combo dài 2–4 bước',combos.every(c=>c.seq.length>=2&&c.seq.length<=4))
must('Bước sau tốn thêm 40–80% năng lượng',BB.comboCost.slice(1).every(v=>v>=.4&&v<=.8))
const names=[...bases,...affixes,...uniques,...sets,...words,...gems,...combos,...statuses,...essences].map(x=>x.name).filter(Boolean)
must('Tên ≤30 ký tự',names.every(n=>[...n].length<=30),names.filter(n=>[...n].length>30).slice(0,3).join(', '))
const ids=[...bases,...uniques,...sets,...words,...gems].map(x=>x.id)
must('ID không trùng',new Set(ids).size===ids.length)
// --- Bản v2: thưởng bộ, hiệu ứng kết ngữ, tên/flavor đã duyệt, màu phẩm ---
const pairs=(xs,key)=>{const out=[];for(let i=0;i<xs.length;i++)for(let j=i+1;j<xs.length;j++)if(key(xs[i])===key(xs[j]))out.push(xs[i].id+'='+xs[j].id);return out}
const setKey=s=>JSON.stringify(Object.entries(s.bonus).map(([k,v])=>[k,v.power||0,v.mods||[]]))
const statKey=mods=>mods.map(m=>m[0]).sort((a,b)=>a-b).join(',')
const setStats=s=>statKey(Object.values(s.bonus).flatMap(v=>v.mods||[]))
let dup=pairs(sets,setKey);must('16 bộ: bảng thưởng khác nhau từng đôi',sets.length===16&&!dup.length,dup.join(' '))
dup=pairs(sets,setStats);must('  16 bộ: tổ hợp chỉ số được thưởng khác nhau từng đôi',!dup.length,dup.join(' '))
dup=pairs(sets,s=>JSON.stringify(s.bonus[s.parts.length]));must('  16 bộ: thưởng đủ bộ khác nhau từng đôi',!dup.length,dup.join(' '))
must('  thưởng bộ chỉ gồm dòng thật (không còn cường hoá dùng chung)',sets.every(s=>Object.values(s.bonus).every(v=>!v.power&&v.mods?.length&&v.mods.every(([a,n])=>modNames[a]&&n))))
dup=pairs(words,w=>JSON.stringify(w.mods));must('32 kết ngữ: hiệu ứng khác nhau từng đôi',words.length===32&&!dup.length,dup.join(' '))
dup=pairs(words,w=>statKey(w.mods));must('  32 kết ngữ: cặp chỉ số khác nhau từng đôi',!dup.length,dup.join(' '))
must('  kết ngữ nào cũng có dòng thật',words.every(w=>w.mods?.length>=2&&w.mods.every(([a,n])=>modNames[a]&&n)))
// Bộ và kết ngữ phải thật sự đổi chỉ số nhân vật, không chỉ đổi chữ hiển thị.
{
 create(0,'Kiểm',[]);p.lv=60;p.stats=[200,200,200,200]
 const stat=()=>JSON.stringify(calc()),sigs=new Map
 for(const s of sets){
  p.eq={};const base=stat()
  for(const id of s.parts){const x=make(baseOf({id}),3,s);x.mods=x.mods.map(()=>0);p.eq[100+Object.keys(p.eq).length]=x}
  const full=stat();for(const x of Object.values(p.eq))x.set=null
  const bare=stat();if(full===bare)bad.push('bộ '+s.id+' không đổi chỉ số')
 }
 let same=0
 for(const w of words){p.eq={};const x=make(bases.find(b=>b.t===w.t));x.word=w.id;x.r=5;p.eq[0]=x;const a=stat();x.word=null;if(a===stat())same++}
 must('  bộ và kết ngữ đổi chỉ số thật trong calc()',!same,same+' kết ngữ không đổi')
}
const srcNames=JSON.parse(fs.readFileSync('design/chu/TEN_DO_DOC_BAN_v2.json','utf8')),srcText=JSON.parse(fs.readFileSync('design/chu/MO_TA_DO_v2.json','utf8'))
must('90 độc bản mang đúng tên bản v2',uniques.length===90&&uniques.every(u=>u.name===srcNames[u.id]?.moi),uniques.filter(u=>u.name!==srcNames[u.id]?.moi).map(u=>u.id).slice(0,5).join(' '))
must('  i229/i263/i297 mang đúng tên bản v2',[229,263,297].every(i=>bases[i].name===srcNames['i'+i].moi))
must('  không còn tên cũ nào',[...uniques,...bases].every(x=>!Object.values(srcNames).some(v=>v.cu===x.name&&v.cu!==v.moi)))
for(const [label,list] of [['90 độc bản',uniques],['16 bộ',sets],['32 kết ngữ',words]])must(label+' có flavor đúng nguyên văn đã duyệt',list.every(x=>x.flavor&&x.flavor!==pendingText&&x.flavor===srcText[x.id]?.flavor),list.filter(x=>x.flavor!==srcText[x.id]?.flavor).map(x=>x.id).slice(0,5).join(' '))
// Màu theo phẩm.
const wantTone={white:'#ffffff',grey:'#a3a3a3',magic:'#6d9bff',rare:'#ffff64',set:'#1fe01f',unique:'#c7b377',craft:'#ffa800',word:'#c7b377'}
must('Màu 7 phẩm đúng bảng (độc bản #c7b377, thủ công cam)',JSON.stringify(itemTones)===JSON.stringify(wantTone)&&JSON.stringify(colors)===JSON.stringify(['#ffffff','#6d9bff','#ffff64','#1fe01f','#c7b377','#ffa800']))
{
 const b=bases[0],plain=make(b),holed=make(b);holed.sockets=[null]
 const word=make(b);word.word='w0';word.r=5
 const got=[plain,holed,make(b,1),make(b,2),make(baseOf({id:sets[0].parts[0]}),3,sets[0]),unique(uniques[0]),make(bases[15],5),word].map(toneOf).join(',')
 must('  mỗi món nhận đúng phẩm hiển thị',got==='white,grey,magic,rare,set,unique,craft,word',got)
 must('  kết ngữ: tên vàng đồng, đồ nền xám',itemColor(word)===wantTone.unique&&itemName(word)===words[0].name&&title(word)===words[0].name+' • '+b.name)
 // Tương phản WCAG trên nền bảng chi tiết (#07030d) và nền ô túi (#100819): tối thiểu 4,5.
 const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
 const ratio=(a,b)=>{const [x,y]=[lum(a),lum(b)].sort((m,n)=>n-m);return (x+.05)/(y+.05)}
 const low=[...Object.entries(itemTones),...Object.entries(cardTones)].flatMap(([k,c])=>['#07030d','#100819','#311323'].map(bg=>[k,ratio(c,bg)])).filter(([k,r])=>r<4.5)
 const min=Math.min(...[...Object.values(itemTones),...Object.values(cardTones)].map(c=>ratio(c,'#311323')))
 must('  tương phản màu chữ trên nền tối ≥4,5',!low.length,low.length?low.map(([k,r])=>k+' '+r.toFixed(1)).join(' '):'thấp nhất '+min.toFixed(1))
}
// Không file giao diện nào còn in dòng dùng chung hay màu cũ.
{
 const ui=fs.readdirSync('ui').filter(f=>f.endsWith('.js')).map(f=>fs.readFileSync('ui/'+f,'utf8')).join('\n')+fs.readFileSync('engine/items.js','utf8')
 must('  giao diện không còn dòng chung của bộ/kết ngữ',!/8\/35 công|Kháng tứ hệ \+'\+BT\.wordRes|colors\[x\.r|colors\[a\.r/.test(ui))
 must('  không còn màu phẩm cũ trong mã',!oldColors.some(c=>(ui+fs.readFileSync('ui/game.css','utf8')).includes(c)))
}
// --- Bản v3: mỗi chỉ số một dòng, và tổng hiển thị đúng bằng tổng calc() cộng ---
{
 global.esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
 global.B=()=>'';run('ui/panels.js')
 create(0,'Kiểm',[]);p.lv=60;p.stats=[200,200,200,200];p.traits=[]
 const zero=x=>{x.mods=x.mods.map(()=>0);x.known=true;return x}
 const affixOf=stat=>affixes.find(a=>a.stat===stat)
 const items=[]
 // 90 độc bản (kèm hai dòng thuộc tính ngẫu nhiên như khi rơi), và bản ép trùng: dòng thuộc tính cùng chỉ số với dòng cộng/trừ của độc bản.
 for(const u of uniques){
  const x=unique(u);x.known=true;items.push(['độc bản '+u.id,x])
  const y=zero(unique(u));for(const [stat] of [...u.plus||[],...u.minus||[]]){const a=affixOf(stat);if(a)y.mods[a.i]=a.min+1}
  items.push(['độc bản '+u.id+' ép trùng',y])
 }
 // Mọi món của 16 bộ.
 for(const s of sets)for(const id of s.parts){const x=make(baseOf({id}),3,s);x.known=true;items.push(['bộ '+s.id+' '+id,x])}
 // 32 kết ngữ trên đồ nền đúng loại, đã khảm đủ ấn; thêm bản có đồ nền mang sẵn dòng trùng với dòng kết ngữ nếu có.
 for(const w of words)for(const b of bases.filter(b=>b.t===w.t&&(b.tier%4===1||b.imp?.some(([s])=>w.mods.some(m=>m[0]===s))))){
  const x=make(b);x.sockets=w.runes.slice();x.word=w.id;x.r=5;x.power=w.power;items.push(['kết ngữ '+w.id+' '+b.id,x])
 }
 // Ma thuật và hiếm: mỗi đồ nền có dòng sẵn được ép một dòng thuộc tính cùng chỉ số; cộng 300 món rơi ngẫu nhiên.
 for(const b of bases.filter(b=>b.imp?.length))for(const [stat] of b.imp){const a=affixOf(stat);if(a){const x=zero(make(b,2));x.mods[a.i]=a.max;items.push(['hiếm ép trùng '+b.id,x])}}
 // Hai dòng thuộc tính khác nhau nhưng cùng một chỉ số trên cùng một món.
 {const seen={};for(const a of affixes)(seen[a.stat]||=[]).push(a)
  for(const list of Object.values(seen))if(list.length>1){const x=zero(make(bases[40],2));x.mods[list[0].i]=list[0].max;x.mods[list[1].i]=list[1].max;items.push(['hai dòng cùng chỉ số '+list[0].stat,x])}}
 for(let i=0;i<300;i++){const x=make(bases[(i*37)%bases.length],1+i%2);x.known=true;items.push(['rơi ngẫu nhiên '+i,x])}
 // Ngọc và ấn khảm: trên vũ khí, giáp; trùng hệ với dòng sẵn có; ba viên cùng loại.
 for(const b of [bases[0],bases[8],bases[24],bases[41]])for(const sk of [['g0','g1','g2'],['g7','g7','g7'],['g12','g18','g22'],['r0','r8','r16'],['r5','r13','g3'],['r6','r7','r14']]){
  const x=zero(make(b,2));x.sockets=sk;const a=affixOf(8)||affixOf(12);if(a)x.mods[a.i]=a.min;const a2=affixOf(0);if(a2)x.mods[a2.i]=a2.min;items.push(['khảm '+b.id+' '+sk.join('+'),x])
 }
 const dupData=[],dupCard=[],wrong=[],strip=h=>h.replace(/<[^>]+>/g,'')
 for(const [label,x] of items){
  const list=itemMods(x),stats=list.map(m=>m[0])
  if(new Set(stats).size!==stats.length)dupData.push(label)
  // Bảng chi tiết: lấy từng dòng, bỏ dòng thưởng bộ theo mốc (thưởng có điều kiện, in riêng từng mốc kiểu Diablo 2).
  const lines=[...itemCard(x).matchAll(/<span class="([^"]*)"[^>]*>(.*?)<\/span>/g)].filter(m=>!/^(on|off|sh|fl|sk|nm|bs|ty|co|no)$/.test(m[1])).map(m=>strip(m[2]).replace(' (đã khóa)',''))
  const shown=lines.map(t=>modLineRe.exec(t)).filter(m=>m&&modNames.includes(m[1])).map(m=>m[1])
  if(new Set(shown).size!==shown.length)dupCard.push(label+': '+shown.filter((n,i)=>shown.indexOf(n)!==i)[0])
  // Giáp: dòng "Giáp +" nhập vào số giáp gốc ở dòng 'co'.
  const b0=baseOf(x),isArmor=b0.slot!==0&&(b0.t<13||b0.t===16),rest=list.filter(([a])=>!(isArmor&&a===7)),flat7=isArmor?2*(list.find(m=>m[0]===7)?.[1]||0):0
  const coreLine=strip(/<span class="co"[^>]*>(.*?)<\/span>/.exec(itemCard(x))?.[1]||'')
  if(isArmor&&coreLine!=='Giáp: '+(5+3*b0.tier+flat7))wrong.push(label+' (giáp gốc hiện '+coreLine+')')
  if(shown.length!==rest.length||rest.some(([a,n])=>!lines.includes(modText(a,n))))wrong.push(label+' (dòng hiện khác itemMods: '+shown.join(',')+' / '+rest.map(m=>modNames[m[0]]).join(',')+')')
  // calc(): mặc riêng món này so với cùng món đã gỡ hết dòng. Hiệu số phải đúng bằng tổng đã gộp.
  const bare=JSON.parse(JSON.stringify(x));bare.mods=bare.mods.map(()=>0);bare.sockets=[];bare.unique=null;bare.word=null;bare.set=null
  const saveImp=baseOf(x).imp;p.eq={0:bare};baseOf(x).imp=[];const A=calc();baseOf(x).imp=saveImp
  const worn=JSON.parse(JSON.stringify(x));worn.set=null;p.eq={0:worn};const Z=calc()
  const want=seq(modNames.length,()=>0);for(const [a,n] of list)want[a]+=n
  // calc() giữ ngọc hệ ở res/gemDamage và ngọc giáp ở def; quy về cùng chỉ số để so.
  const got=Z.mods.map((v,i)=>v-A.mods[i])
  // Kháng: calc() chặn res ở trần BT.cap nên không lấy hiệu số res làm chỉ số được (món cộng vượt trần sẽ lệch).
  // So hai bước: phần ngọc kháng trên giáp tính riêng theo lỗ khảm; res cuối phải bằng min(trần, gốc + kháng hệ + kháng tứ hệ).
  for(let j=0;j<4;j++){
   got[27+j]+=Z.gemDamage[j]-A.gemDamage[j]
   if(b0.slot!==0)for(const id of x.sockets||[])if(id&&id[0]==='g'&&Math.floor(+id.slice(1)/5)===j)got[8+j]+=5*(1+ +id.slice(1)%5)
   const expectRes=Math.min(BT.cap,A.res[j]+want[8+j]+want[12])
   if(Z.res[j]!==expectRes)wrong.push(label+' • '+modNames[8+j]+' res calc '+Z.res[j]+' ≠ '+expectRes)
  }
  const flatDef=want[7]*2,rawA=A.def-(A.a[1]-0)+0
  for(let i=0;i<want.length;i++)if(i!==7&&got[i]!==want[i])wrong.push(label+' • '+modNames[i]+' calc '+got[i]+' ≠ hiện '+want[i])
  // Giáp: def = ceil((giáp gốc + Nhanh + cấp×2 + Giáp×2) × (1 + Giáp %)). Nhanh thay đổi theo chỉ số 1.
  const expectDef=Math.max(0,Math.ceil((A.def+want[1]+flatDef)*(1+clamp(want[42],-60,BB.armorCap)/100)))
  if(Z.def!==expectDef)wrong.push(label+' • Giáp calc '+Z.def+' ≠ '+expectDef)
 }
 must('Không món nào có 2 dòng cùng chỉ số (dữ liệu gộp)',!dupData.length,dupData.length?dupData.slice(0,3).join('; '):items.length+' món')
 must('  bảng chi tiết: không 2 dòng cùng chỉ số',!dupCard.length,dupCard.length?dupCard.slice(0,3).join('; '):items.length+' món')
 must('  tổng hiển thị = tổng calc() cộng',!wrong.length,wrong.length?wrong.length+' lỗi: '+wrong.slice(0,3).join('; '):items.length+' món')
 // Dòng luật của độc bản: phần chỉ số bị rút ra khỏi dòng riêng phải đúng bằng plus + minus.
 const lost=uniques.filter(u=>{const t={};for(const part of u.rule.split(' • ')){const m=modLineRe.exec(part);if(m&&modNames.includes(m[1]))t[m[1]]=(t[m[1]]||0)+(m[2]==='−'?-1:1)*+m[3]}
  const w={};for(const [a,n] of [...u.plus||[],...u.minus||[]])w[modNames[a]]=(w[modNames[a]]||0)+n
  return JSON.stringify(Object.entries(t).sort())!==JSON.stringify(Object.entries(w).sort())}).map(u=>u.id)
 must('  độc bản: dòng chỉ số trong luật khớp plus/minus',!lost.length,lost.slice(0,6).join(' '))
 // Thưởng bộ: trong một mốc không lặp chỉ số. Bách Khoa: dòng độc bản và kết ngữ đã gộp.
 must('  thưởng bộ: mỗi mốc không lặp chỉ số',sets.every(s=>Object.values(s.bonus).every(v=>new Set(v.mods.map(m=>m[0])).size===v.mods.length)))
 const bookDup=[...uniques.map(u=>[u.id,uniqueLines(u)]),...words.map(w=>[w.id,wordLines(w)])].filter(([id,h])=>{const n=[...h.matchAll(/>([^<]+)</g)].map(m=>modLineRe.exec(m[1])).filter(m=>m&&modNames.includes(m[1])).map(m=>m[1]);return new Set(n).size!==n.length}).map(a=>a[0])
 must('  Bách Khoa: độc bản/kết ngữ không 2 dòng cùng chỉ số',!bookDup.length,bookDup.slice(0,6).join(' '))
}
console.log('NỘI DUNG'.padEnd(44)+' | MỤC TIÊU | THỰC TẾ | ĐẠT/KHÔNG')
for(const [a,b,c,d,e] of rows)console.log(a.padEnd(44)+' | '+String(b).padEnd(8)+' | '+String(c).padStart(7)+' | '+d+(e?' • '+e:''))
if(bad.length){console.error('\nKHÔNG ĐẠT: '+bad.join('; '));process.exit(1)}
console.log('\nĐẠT: đồ nền '+bases.length+', dòng '+affixes.length+', độc bản '+uniques.length+', bộ '+sets.length+', kết ngữ '+words.length+', combo '+combos.length+'.')

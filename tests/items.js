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
console.log('NỘI DUNG'.padEnd(44)+' | MỤC TIÊU | THỰC TẾ | ĐẠT/KHÔNG')
for(const [a,b,c,d,e] of rows)console.log(a.padEnd(44)+' | '+String(b).padEnd(8)+' | '+String(c).padStart(7)+' | '+d+(e?' • '+e:''))
if(bad.length){console.error('\nKHÔNG ĐẠT: '+bad.join('; '));process.exit(1)}
console.log('\nĐẠT: đồ nền '+bases.length+', dòng '+affixes.length+', độc bản '+uniques.length+', bộ '+sets.length+', kết ngữ '+words.length+', combo '+combos.length+'.')

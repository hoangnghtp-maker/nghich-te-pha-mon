// So từng ô trong game với file chữ đã duyệt (design/chu). Trả về bảng trang lấy từ DOT.
module.exports=function checkSource(){
 const dir='design/chu/',merged={}
 for(const f of ['DOT1_trang_v3.json','DOT2_trang_v2.json','DOT3_trang_v2.json'])for(const a of JSON.parse(fs.readFileSync(dir+f,'utf8')))merged[a.id]={f,a}
 assert.equal(merged.gap_su_gia.f,'DOT2_trang_v2.json')
 let cells=0,variants=0
 for(const [id,{a}] of Object.entries(merged)){
  const page=dialogueById[id]
  assert(page&&!page.disabled,id)
  assert.deepEqual(page.lines.map(o=>o.id),a.lines.map(o=>o.id),id)
  for(const [i,o] of a.lines.entries()){
   const mine=page.lines[i].dialogue
   assert.equal(mine.length,o.dialogue.length,o.id)
   for(const [j,d] of o.dialogue.entries()){
    assert.deepEqual({...mine[j]},{...d},o.id)
    cells++
    if(d.variants)variants+=Object.keys(d.variants).length
   }
  }
 }
 const tasks=JSON.parse(fs.readFileSync(dir+'DOT1_cho.json','utf8')),hidden=JSON.parse(fs.readFileSync(dir+'KY_NANG_AN.json','utf8'))
 assert.equal(Object.keys(tasks).length,12);assert.equal(Object.keys(hidden).length,24)
 for(const q of ntTasks){assert.equal(q.name,tasks[q.id].name);assert.equal(q.text,tasks[q.id].desc)}
 for(const k of skills.filter(k=>k.secret!=null)){assert.equal(k.name,hidden[k.id].name);assert.equal(k.description,hidden[k.id].desc)}
 for(const [id,title] of Object.entries(ntHooks)){assert(dialogueById[id],id);assert.equal(title,dialogueById[id].title);assert(title!==pendingText)}
 return {merged,cells,variants}
}
if(require.main===module){
 require('./load')
 const r=module.exports()
 console.log('Khớp nguồn:',Object.keys(r.merged).length,'trang,',r.cells,'lời,',r.variants,'biến thể đồng hành, 12 nhiệm vụ, 24 kỹ năng ẩn. Không ô nào bị sửa.')
}

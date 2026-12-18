module.exports=function checkPending(pages){
 const ids=new Set()
 for(const p of pages)if(p.lines.some(o=>o.dialogue.some(d=>typeof d.text==='string'&&d.text.includes(pendingText))))ids.add(p.id)
 if(ids.size){
  const strict=process.argv.includes('--release')
  console.error(strict?'LỖI':'CẢNH BÁO',pendingText,ids.size,'trang:',[...ids].join(', '))
  if(strict)process.exitCode=1
 }
 return ids
}
if(require.main===module){
 require('./load')
 assert.equal(module.exports(dialogues).size,0)
 console.log('Đã kiểm',dialogues.length,'trang, không còn ô chờ.')
}

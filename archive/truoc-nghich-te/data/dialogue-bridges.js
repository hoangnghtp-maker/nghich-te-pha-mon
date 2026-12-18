const bridges=dialogues.filter(a=>['hoi0','noi'].includes(a.trigger.type)||a.id==='ket_giai_phong')
Object.assign(actorNames,{[narr]:'Lời dẫn',[heroId]:'Thủ Chung Nhân'})
const openingIds=bridges.filter(a=>a.trigger.type==='hoi0').map(a=>a.id)
function skipOpening(v){
 while(openingIds.includes(v.queue[0]))endReading(v)
}
function libraryAct(a){
 return a.act===null?'Tháp':'Hồi '+(a.act+1)
}

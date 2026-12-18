const bridges=dialogues.filter(a=>['hoi0','noi'].includes(a.trigger.type)||a.id==='ket_giai_phong')
Object.assign(actorNames,{[narr]:'Lời dẫn',[heroId]:'Thức tỉnh giả',[allyId]:'Đồng hành'})
const openingIds=bridges.filter(a=>a.trigger.type==='hoi0'&&!a.disabled).map(a=>a.id)
function skipOpening(v){
 while(openingIds.includes(v.queue[0]))endReading(v)
}
function libraryAct(a){
 return a.trigger.type==='nt'&&a.act===null?'Sự kiện':a.act===null?'Tháp':'Vùng '+(region(a.act)||0)
}

const regionTitles=['Vùng I • Vô Ảnh Tân', 'Vùng II • Thái Dương Thị', 'Vùng III • Vân Lô', 'Vùng III • Mạt Thế Đê']
function pageTitle(a){return a.trigger.type==='hoi'?regionTitles[a.act]:a.title}

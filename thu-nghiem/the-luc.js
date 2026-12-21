let thuPheMo='',thuPheKet=null
for(const [id,,t] of [...factionWeapons,...factionKeepsakes]){
 const u=uniques[+id.slice(1)],path=artIndex['i'+t].path
 artIndex[id].path=artIndex[u.base].path=path
}
function thuPheDanh(){
 const n=factionInit()
 const sections=factionKeys.filter(id=>n.known.includes(id)).map(id=>{
  const a=factionHouses[id],leader=id==='minh'&&n.vanDead?'Tạ Hải':id==='liep'&&(n.cores[23]||n.events[25]==='thắng')?'Các đầu mục':a.leader
  const land=Object.entries(n.regions).filter(([i,x])=>x===id&&p.way.includes(+i)).map(([i])=>maps[i].name)
  return '<section data-o><h3 style="color:'+a.color+'">'+a.name+'</h3>'+line('Thủ lĩnh: '+leader+' · Với ta: '+factionRelations[n.rel[id]])+
   line(land.length?land.join(' · '):'Chưa rõ vùng kiểm soát.')+'</section>'
 })
 const row=t=>'<div data-o>'+line(t)+'</div>'
 const known=factionStanding.filter(([a,b])=>n.known.includes(a)&&n.known.includes(b)).map(([, ,t])=>row(t)).join('')
 const camp=n.camp?row('Doanh trại · Bậc '+n.camp+' · '+factionCount('self')+' lõi'):''
 const allies=Object.entries(n.allies).map(([id,a])=>row(factionCast[id].name+' · '+a.status+(a.successor?' · '+factionCast[id].heir+' kế tục':''))).join('')
 return {chinh:thuTrangDai('the-luc',(sections.join('')||row('Ta chưa gặp người của phe nào.'))+known+camp+allies),khoa:'the-luc',chon:[thuDong1()]}
}
function thuPheCore(q){
 return {noi:'Giao lõi tháp',cl:'coBang',khoa:'loi'+q,
  chinh:thuVan('loi'+q,['Ta giữ lõi của '+maps[quests[q].m].name+' trong tay. Ai nhận lõi sẽ giữ vùng quanh tháp.',
   'Đồng Tế Minh sẽ đưa dân về. Liệp Hồn Đường sẽ trả vàng và đồ cho ta. Kim Hành Thương Hội sẽ bán thêm đồ hiếm cho ta. Ta cũng có thể giữ lõi để dựng doanh trại.']),
  chon:[...factionKeys.map(id=>B(factionHouses[id].name,()=>{factionAssign(q,id);thuPheMo=''})),B('Tự giữ',()=>{factionAssign(q,'self');thuPheMo=''},'main')]}
}
function thuPheEvent(event){
 const {id,ally}=event,n=factionInit(),[title,body]=factionEvents[id]
 const toggle=(label,value='ok',cl='')=>B(label,()=>{
  const result=factionChoose(event,value)
  if(result===false)return
  thuPheMo=''
  if(factionLastScene){thuPheKet={noi:title,ke:factionLastScene};factionLastScene=null}
  if(p.fight){thuAction='';thuVaoTran(body)}
 },cl)
 const fight=(label='Vào trận',v='fight')=>toggle(label,v,'main')
 const parts=[body]
 let choices
 switch(id){
 case 2:choices=[fight('Đuổi theo xe lúa'),toggle('Để xe đi','pass')];break
 case 3:choices=[factionPower('doc_giac')>=factionPace()+2?toggle('Lùi vào bãi lau','ok','main'):fight('Đối mặt')];break
 case 19:choices=[fight('Đối mặt')];break
 case 5:{const cost=fights(3);choices=[p.gold>=cost?toggle('Trả thay · '+cost+' vàng','pay'):'<button disabled>Trả thay · Thiếu vàng</button>',toggle('Đứng ra làm chứng','witness'),toggle('Mặc kệ','pass')];break}
 case 6:choices=[fight('Che cho Đỉnh Vũ'),toggle('Giao Đỉnh Vũ cho họ','hand')];break
 case 7:choices=[fight('Đánh tiếp'),toggle('Giao lõi','cede'),p.hp*2>=calc().hp?toggle('Mang lõi bỏ chạy','escape'):'<button disabled>Mang lõi bỏ chạy<small>Cần ít nhất 50% máu</small></button>'];break
 case 8:parts.push('Giá nước: '+factionShopPrice(12,'kim')+' vàng.');choices=[toggle('Qua giếng')];break
 case 9:choices=[fight('Hộ tống đoàn nước'),toggle('Không hộ tống','pass')];break
 case 10:choices=[fight('Nhận chuyến hàng'),toggle('Không nhận','pass')];break
 case 11:choices=[toggle('Nhận chén rượu','drink'),toggle(n.refusals===1?'Từ chối lần nữa':'Từ chối','pass')];break
 case 12:choices=[fight('Vớ lấy vũ khí'),p.hp*2>=calc().hp?toggle('Bỏ trốn','escape'):'<button disabled>Bỏ trốn<small>Cần ít nhất 50% máu</small></button>'];break
 case 14:choices=[fight('Kéo Thanh Liên ra','rescue'),toggle('Lùi khỏi đoàn xe','pass')];break
 case 15:choices=[toggle('Giúp Kim Hành Thương Hội','kim'),toggle('Giúp Liệp Hồn Đường','liep'),toggle('Mang lõi ra khỏi điện','self')];break
 case 17:choices=[fight('Đến giúp Đồng Tế Minh','minh'),toggle('Theo Liệp Hồn Đường','liep'),toggle('Không tham gia','pass')];break
 case 18:{
  const [,name]=factionWeapons[p.c]
  parts.push({t:name,cl:'tin',mau:'#e0ba77'})
  choices=[fight('Đánh Hắc Tiêu'),factionCount('self')?toggle('Đem một lõi ra đổi','trade'):null,n.camp>=2?toggle('Tự rèn Phá Môn','forge'):null]
  break
 }
 case 20:choices=[toggle('Hứa trở về bến','promise'),toggle('Không hứa','pass')];break
 case 21:choices=[fight('Tỷ thí'),toggle('Hạ vũ khí','pass')];break
 case 22:case 25:case 26:choices=[fight()];break
 case 23:choices=[toggle('Nhận kiếm'),n.camp?toggle('Đón người vào doanh trại','join'):null];break
 case 24:choices=[n.rel.liep>=3?toggle('Nhận lời chia lõi','accept'):null,toggle(n.rel.liep>=3?'Trở mặt với Cừu Liệt':'Chặn Cừu Liệt','fight')];break
 case 28:parts.push('Người bị bắt: '+factionCast[ally].name+'.');choices=[fight('Phá trại cứu người'),toggle('Rút lui','pass')];break
 case 29:parts.push(factionCast[ally].relic);choices=[toggle('Rèn di vật')];break
 case 30:parts.push(factionCast[ally].heir+' đem theo vũ khí cùng loại với '+factionCast[ally].name+'.');choices=[toggle('Nhận người kế tục','accept'),toggle('Từ chối','pass')];break
 case 31:choices=[fight('Đánh kẻ đã giết đồng đội'),toggle('Bỏ qua','pass')];break
 default:choices=[toggle('Tiếp tục')]
 }
 return {noi:title,cl:'coBang',khoa:'phe'+id,chinh:thuVan('phe'+id,parts),chon:choices}
}
function thuPheOpening(o){
 if(thuPheKet)return {noi:thuPheKet.noi,cl:'coBang',khoa:'pheket',chinh:thuVan('pheket',[thuPheKet.ke]),chon:[B('Tiếp tục',()=>thuPheKet=null,'main')]}
 const next=factionNext()
 if(!next)return o
 const key=next.core!=null?'loi'+next.core:'phe'+next.id
 const target=next.core!=null?quests[next.core].m:({4:2,5:3,7:4,15:9,18:14,19:14,23:18})[next.id]
 if(thuPheMo===key||target===p.map||[19,22,24,25].includes(next.id)&&!p.scene&&p.at!=='đường'){
  return next.core!=null?thuPheCore(next.core):thuPheEvent(next)
 }
 const name=next.core!=null?'Giao lõi tháp':factionEvents[next.id][0]
 o.chon.unshift(B(name,()=>thuPheMo=key,'main'))
 return o
}
function thuPheBoTron(f){
 if(!factionCanEscape(f))return f.faction?null:B('Bỏ chạy',()=>turn('run'),'lui')
 if(p.hp*2<calc().hp)return '<button disabled class="lui">Bỏ trốn<small>Cần ít nhất 50% máu</small></button>'
 return B('Bỏ trốn',()=>thuAction='phe-tron','lui')
}
function thuPheGia(){
 const flee=(label,cost,where,i)=>B(label,()=>{
  if(factionEscape(cost,where,i)){
   thuAction='';thuKe=[]
   thuSau={ke:cost==='wound'?'Ta thoát được. Số vàng mang theo rơi hết lúc chạy, vết thương vẫn còn chảy máu.':cost==='ally'?'Ta nghe tiếng đánh nhau phía sau rồi im hẳn.':'Ta để món đồ lại và rời khỏi trận.'}
  }
 },'lui')
 const a=activePartner()
 return [...factionEscapeOptions().map(({x,i,where})=>flee('Bỏ '+thuTenDo(x)+(where==='eq'?'<small>Đang mặc</small>':''),'gear',where,i)),
  a?flee('Để '+esc(factionAllyName(a.id))+' ở lại','ally'):null,
  flee('Chịu trọng thương<small>−40% máu tối đa · mất '+p.gold+' vàng</small>','wound')]
}
function thuPheArt(x){
 const a=factionFoes[x.id]
 if(!a||['b11','doc_giac'].includes(x.id))return art(a?.art||x.id,'quai')
 if(a.rank<3){
  const arms=['M20 72 36 18l4 2-13 54z','M64 14h6l-3 65h-5z','M64 12l6 7-4 49-6 7-4-8z'][a.rank]
  const robe=['M34 38h18l10 35H25z','M31 37h23l12 13-9 10 4 19H25l4-19-7-10z','M28 37h29l12 8-9 13 4 24H22l5-24-9-13z'][a.rank]
  return '<svg width="82" height="92" viewBox="0 0 84 92" aria-hidden="true"><path fill="#907851" d="'+arms+'"/><path fill="'+factionHouses[a.house].color+'" d="'+robe+'"/><path fill="#282932" d="M31 35v-9l4-7h16l6 7v9l-8 6H38z M26 62h33v5H26z M31 76h9l-3 12H26z M46 76h9l8 12H51z"/><path fill="#d4aa83" d="M35 30h17l-5 9h-7z"/></svg>'
 }
 return '<span aria-hidden="true" style="display:inline-block;border:2px solid '+factionHouses[a.house].color+';border-radius:4px">'+art(a.art,'quai')+'</span>'
}
function thuPheFinale(){
 const n=factionInit()
 if(!n.ending){n.ending=factionEnding();factionFinish(27)}
 return [factionEvents[27][1],factionEndings[n.ending],n.promise&&companion()?.id==='n0'?'Ôn Lam đợi ta dưới bậc đá. Ta đưa nàng về bến như đã hứa.':null]
}

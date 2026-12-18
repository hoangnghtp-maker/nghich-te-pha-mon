function loadLines(a,c){
 if(!a||!Array.isArray(a.lines)||a.lines.length<speechRules.minLines||a.lines.length>speechRules.maxLines)throw Error('Sai số câu')
 for(const o of a.lines){
  if(!o.dialogue?.length)throw Error('Thiếu câu thoại')
  for(const d of o.dialogue){
   const limit=speechCaps[d.type]
   if(!Number.isInteger(limit)||!d.text?.trim()||speechLength(d.text)>limit)throw Error('Lời thoại không hợp lệ')
   if(!Object.hasOwn(actorNames,d.speakerId))throw Error('Không rõ nhân vật')
  }
 }
 return a.lines
}
// Đồng hành đang đi cùng (không trọng thương, không đang được điều đi). Thư viện dùng bản chụp v.partner.
function partnerOf(v){
 const a=v.nt?.partner
 return a?(!a.dead&&!a.trip?a.id:null):v.partner||null
}
// Lời của một ô sau khi chọn biến thể đồng hành. Không có đồng hành thì bỏ lời đó.
function spoken(o,v){
 return o.dialogue.flatMap(d=>{
  if(d.speakerId!==allyId)return [d]
  const id=partnerOf(v),text=id&&d.variants?.[id]
  return text?[{speakerId:id,type:d.type,text}]:[]
 })
}
function startReading(v,id){
 const a=dialogueById[id],panels=loadLines(a,v.c)
 if(v.reading?.id!==id||!Number.isInteger(v.reading.at)||!panels[v.reading.at])v.reading={id,at:0,done:false}
 return v.reading
}
function finishSpeech(v){
 const r=v.reading
 if(r.done)return
 r.done=true
 v.dialogLog??=[]
 v.dialogLog.push([r.id,r.at])
 if(v.dialogLog.length>600)v.dialogLog.shift()
}
function nextBeat(v){
 const r=v.reading
 if(!r.done){finishSpeech(v);return 'thoại'}
 if(r.at+1<dialogueById[r.id].lines.length){r.at++;r.done=false;return 'câu'}
 return 'trang'
}
function endReading(v,seen=true){
 const id=v.queue.shift()
 if(seen)addOnce(v.seen,id)
 delete v.reading
}
function panoramaFor(a){
 const {type,id}=a.trigger
 if(type==='hoi0')return 'canh_lon_khai'
 if(type==='noi')return 'canh_lon_hoi4'
 return type==='nghe'?'canh_lon_khai':type==='hoi'?'canh_lon_hoi'+(+id.slice(1)+1):type==='ket'?'canh_lon_ket':null
}
function portraitFor(a){
 let {type,id}=a.trigger
 if(['ha','gap'].includes(type))return id
 if(type==='ham')return dungeons.find(d=>d.id===id).boss
 if(type==='thap')return floorData(+id.slice(1),1).mobs[0]
 return a.lines.flatMap(l=>l.dialogue).find(d=>!([narr,heroId,allyId].includes(d.speakerId))&&artIndex[d.speakerId])?.speakerId
}
function speechDelay(config){return clamp(+config.delay||3,1,10)*1000}

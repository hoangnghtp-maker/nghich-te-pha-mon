const gallery={
 backgrounds:[...maps,...dungeons,...seq(100,i=>floorData(i+1,1))],
 npcs,monsters,bosses,classes:[...classes,...backs],
 items:[...bases,...uniques,...sets,...gems,...runes,...words,...specialItems],
 skills:[...skills,...traits],events:[...scenes,...campaignQuests,...panoramas],ui:frames
}
const artIndex=Object.fromEntries(Object.entries(gallery).flatMap(([type,list])=>
 list.map(x=>[x.id,{type,x,path:'assets/'+type+'/'+x.id}])))
const formats=['png','webp','jpg']
const artState=new Map()
function artContent(id){
 const name=esc(artIndex[id].x.shot||artIndex[id].x.name),url=artState.get(id)
 return url?'<img src="'+url+'" alt="'+name+'">':url===false?'<span class="missingTitle">'+name+'</span>':''
}
function requestArt(id){
 if(artState.has(id))return
 artState.set(id,null)
 const probe=new Image()
 let index=0
 function next(){
  if(index<formats.length)probe.src=artIndex[id].path+'.'+formats[index++]
  else{
   artState.set(id,false)
   document.querySelectorAll('[data-art="'+id+'"]').forEach(node=>node.innerHTML=artContent(id))
  }
 }
 probe.onload=()=>{
  artState.set(id,probe.getAttribute('src'))
  document.querySelectorAll('[data-art="'+id+'"]').forEach(node=>{
   node.classList.remove('missing')
   node.innerHTML=artContent(id)
  })
 }
 probe.onerror=next
 next()
}
function art(id,cl='icon'){
 requestArt(id)
 const entry=artIndex[id]
 return '<span data-art="'+id+'" title="'+esc(entry.x.name)+'" class="art '+entry.type+' '+cl+(artState.get(id)?'':' missing')+'">'+artContent(id)+'</span>'
}
if(typeof document!=='undefined')document.addEventListener('keydown',e=>{
 if(e.key!=='F2'||e.repeat)return
 e.preventDefault()
 document.body.classList.toggle('debugArt')
 for(const [id,state] of [...artState])if(state===false){
  artState.delete(id)
  requestArt(id)
 }
})

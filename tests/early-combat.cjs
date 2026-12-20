const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',storage=new Map(),noop=()=>{}
const node={classList:{toggle:noop,add:noop,remove:noop},style:{setProperty:noop},addEventListener:noop}
const document={...node,documentElement:node,body:node,querySelectorAll:()=>[],querySelector:q=>q.startsWith('#')?node:null}
const ctx=vm.createContext({assert,console,document,Image:class{},clearInterval:noop,clearTimeout:noop,setTimeout:noop,setInterval:noop,
 addEventListener:noop,scrollTo:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)}})
ctx.window=ctx
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}

vm.runInContext(`(()=>{
 const setup=(map,id='e0',kind='săn')=>{
  Math.random=seeded(24)
  create(0,'Thử',[0,4,5])
  p.map=map
  thuTin=[]
  start([id],kind)
  Math.random=()=>.5
  return p.fight.es[0]
 }
 const heavy=(map,id,action='hit')=>{
  const x=setup(map,id,id==='b0'?'trùm':'săn'),f=p.fight,s=calc()
  x.tell='heavy'
  const expected=incomingHit(x,f,s,foes[x.id].res,true,action==='guard',0)
  turn(action)
  return {damage:s.hp-p.hp,expected,cap:Math.floor(s.hp*.4)}
 }
 for(const map of [0,1]){
  const {damage,expected,cap}=heavy(map,'e0')
  assert(expected>cap)
  assert.equal(damage,cap)
 }
 const guarded=heavy(1,'e0','guard')
 assert(guarded.expected<guarded.cap)
 assert.equal(guarded.damage,guarded.expected)
 for(const uncapped of [heavy(2,'e5'),heavy(1,'b0')]){
  assert(uncapped.expected>uncapped.cap)
  assert.equal(uncapped.damage,uncapped.expected)
 }

 const win=(map,id,missing,kind)=>{
  const x=setup(map,id,kind),s=calc()
  p.hp=s.hp-missing
  x.tell=null
  x.hp=1
  turn()
  assert.equal(p.fight,null)
  return {max:s.hp,missing:Math.max(0,missing-s.regen),lines:p.log.map(([s])=>s).filter(s=>s.startsWith('Thắng trận, ta '))}
 }
 for(const map of [0,1]){
  const {max,missing,lines}=win(map,'e0',60)
  const amount=Math.floor(max*.15),line='Thắng trận, ta nghỉ lấy sức, hồi '+amount+' máu.'
  assert.equal(p.hp,max-missing+amount)
  assert.deepEqual(lines,[line])
  assert.equal(thuSau.loot.filter(x=>x.t===line).length,1)
 }
 const nearlyFull=win(1,'e0',5)
 assert.equal(p.hp,nearlyFull.max)
 assert.deepEqual(nearlyFull.lines,['Thắng trận, ta nghỉ lấy sức, hồi '+nearlyFull.missing+' máu.'])
 const full=win(1,'e0',0)
 assert.equal(p.hp,full.max)
 assert.deepEqual(full.lines,['Thắng trận, ta vẫn còn đầy máu.'])
 for(const [map,id,kind] of [[2,'e5','săn'],[1,'b0','trùm'],[1,'e0','tháp']]){
  const {max,missing,lines}=win(map,id,60,kind)
  assert.equal(p.hp,max-missing)
  assert.deepEqual(lines,[])
 }
})()`,ctx)
console.log('OK: early normal monster hit cap, guard order, boss and later-map exclusions, and victory healing and log')

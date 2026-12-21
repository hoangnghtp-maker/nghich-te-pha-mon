// Thang cấp Mùa 1: vùng tăng dần tới 48, Sứ Giả cấp 50, và đi một mạch không cày thì thiếu cấp ở hồi cuối.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',store=new Map()
const ctx=vm.createContext({console,assert,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 if(file.startsWith('ui/'))break
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
vm.runInContext('('+(()=>{
 const zones=maps.filter(m=>m.z).map(m=>m.level)
 assert.equal(zones[0],1);assert.equal(zones.at(-1),48)
 for(let i=1;i<zones.length;i++)assert(zones[i]>zones[i-1]&&zones[i]-zones[i-1]<=4,'vùng '+i+' nhảy cấp quá xa')
 assert.equal(Math.ceil(NT.gateLevel*BT.trialCap[0]/NT.gateLevel),50)
 assert(BT.trialCap.every(l=>l<=BB.foeCap)&&zones.at(-1)+2*BT.areaStep<=BB.foeCap)
 // Kinh nghiệm cần để lên cấp tăng nhanh dần: tới cấp 50 cần gấp hơn 3 lần tới cấp 30.
 const sum=to=>{let s=0;for(p={lv:1};p.lv<to;p.lv++)s+=needed();return s}
 assert(sum(50)>3*sum(30)&&sum(10)===seq(9,i=>70+(i+1)*24).reduce((a,b)=>a+b,0))
}).toString()+')()',ctx)
console.log('cap-do: đạt')

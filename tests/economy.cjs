const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',store=new Map(),noop=()=>{}
const node={classList:{toggle:noop,add:noop,remove:noop},style:{setProperty:noop},addEventListener:noop}
const document={...node,documentElement:node,body:node,querySelectorAll:()=>[],querySelector:q=>q.startsWith('#')?node:null}
for(const page of ['index.html','thu-nghiem/index.html']){
 const scripts=[...fs.readFileSync(root+page,'utf8').matchAll(/<script src="([^"]+)"/g)].map(([,file])=>file)
 const economy=scripts.indexOf('data/economy.js'),quests=scripts.indexOf('data/quests.js')
 assert(economy>=0&&economy<quests,page)
}
const ctx=vm.createContext({console,assert,document,Image:class{},clearInterval:noop,clearTimeout:noop,setTimeout:noop,setInterval:noop,
 addEventListener:noop,scrollTo:noop,requestAnimationFrame:noop,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
ctx.window=ctx
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
const run=code=>vm.runInContext(code,ctx)

assert.equal(run('goldUnit(1)'),19)
assert.equal(run('goldUnit(40)'),175)
assert.equal(run(`price(make(bases[8],3,sets[0]))`),152)
assert.equal(run(`sellPrice(make(bases[8],3,sets[0]))`),45)
assert.equal(run(`(()=>{const old=bases[0].lv;bases[0].lv=40;const value=sellPrice(unique(uniques[0]));bases[0].lv=old;return value})()`),630)
run(`(()=>{for(const b of bases)for(let r=0;r<=5;r++){const x={id:b.id,r};assert(sellPrice(x)<Math.ceil(price(x)*.8),b.id+' r'+r)}})()`)
assert.equal(run(`(()=>{const x=make(bases[8],3,sets[0]);x.dur=0;return repairPrice([x])})()`),76)
run(`create(0,'Thử nghiệm kinh tế',[])`)
assert.equal(run(`forgePrice(make(bases[8],3,sets[0]))`),run(`goldUnit(p.lv)*2`))
assert.equal(run(`price({id:'g0'})`),29)
assert.equal(run(`price({id:'r0'})`),29)
assert.equal(run(`price({id:'ngoc_che_3'})`),228)
assert.equal(run(`price({id:'tinh_0'})`),190)
assert.equal(run('potionPrice()'),8)
run('p.lv=40')
assert.equal(run('potionPrice()'),70)
run('p.lv=20')
assert.equal(run(`forgePrice(make(bases.find(b=>b.lv===1)))`),run('goldUnit(20)*2'))
assert.equal(run(`forgePrice(make(bases.find(b=>b.lv>1)))`),run('goldUnit(20)*2'))
assert.equal(run(`(()=>{const x=make(bases.find(b=>b.lv===1));x.power=3;return forgePrice(x)})()`),run('goldUnit(20)*3'))
assert.equal(run(`(()=>{const q=quests[0],z=q.m%5;return q.gold-Math.round(goldUnit(maps[q.m].level)*(1+.25*z))})()`),0)
run(`assert(quests.slice(0,40).every(q=>q.gold<=2*goldUnit(maps[q.m].level)))`)
assert.equal(run(`quests.slice(0,40).reduce((sum,q)=>sum+q.gold,0)`),run(`quests.slice(0,40).reduce((sum,q)=>sum+Math.round(goldUnit(maps[q.m].level)*(1+.25*(q.m%5))),0)`))
const choiceReward=run(`(()=>{create(0,'Thử nghiệm kinh tế',[]);const q=quests[24];p.map=q.a*5;p.quests[q.i]=2;p.xp=needed()-q.xp+1;p.gold=0;quest(q.i,1);assert(p.lv>1);return p.gold-q.gold})()`)
assert.equal(choiceReward,run(`fights(6,maps[quests[24].m].level)`))

function awardedGold(id,level){
 return run(`(()=>{create(0,'Thử nghiệm kinh tế',[]);p.lv=${level};p.gold=0;battleLoot=()=>{};bonusVictory=()=>{};shareReport=()=>{};factionAfterVictory=()=>{};trigger=()=>{};start([${JSON.stringify(id)}],'phe',${level});p.gold=0;victory();return p.gold})()`)
}
const normalId=run(`Object.values(foes).find(x=>!x.boss).id`)
const bossId=run(`Object.values(foes).find(x=>x.boss).id`)
for(const level of [1,10,20,40]){
 assert.equal(awardedGold(normalId,level),run(`goldUnit(${level})`))
 assert.equal(awardedGold(bossId,level),run(`3*goldUnit(${level})`))
}

console.log('OK: level-scaled income, gear/material prices, services, quest gold, repair/forge and no buy/sell profit')

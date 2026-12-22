const assert=require('node:assert/strict')
const run=require('./mo-phong/duel.cjs')
const fight=run(`(mode=>{
 begin(701,0,mode==='solo'?-1:0)
 const a=companion()
 if(mode==='trip'||mode==='return'){
  dispatch()
  if(mode==='return')a.trip=1
 }
 if(mode==='dead')hurtAlly(a,a.hp)
 if(mode==='level'){p.xp=needed()-1;a.xp=NT.levelXP+a.lv*NT.levelStep-1}
 start(['e0'],'cày',1)
 const f=p.fight
 if(mode==='fallen')hurtAlly(a,a.hp)
 victory()
 return [f.earnedXP,p.lv,p.xp,a?.lv,a?.xp,p.log.find(([t])=>t.startsWith('Thắng trận •'))[0]]
})`)
// 43 XP. Làm tròn phần bạn trước, phần còn lại thuộc về nhân vật chính.
for(const [mode,player,buddy] of [
 ['solo',43,undefined],['present',30,13],['trip',43,0],['return',43,40],
 ['dead',43,0],['fallen',43,0],['level',29,12]
]){
 const [total,lv,xp,allyLevel,allyXP,message]=fight(mode)
 assert.equal(total,43,mode)
 assert.equal(lv,mode==='level'?2:1,mode)
 assert.equal(xp,player,mode)
 assert.equal(allyXP,buddy,mode)
 if(buddy!==undefined)assert.equal(allyLevel,mode==='level'?2:1,mode)
 const sharing=mode==='present'||mode==='level'
 assert.ok(message.includes(sharing?'Kinh nghiệm +30 (Ôn Lam nhận 13)':'Kinh nghiệm +43 •'),message)
}
console.log('Chia XP: 7 trường hợp qua')

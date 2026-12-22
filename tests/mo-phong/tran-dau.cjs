// Trận săn đầu tiên ở Lô Hoa Lâm, 200 hạt cho từng lớp và lối đánh.
const run=require('./duel.cjs')
run(`(()=>{
 for(let c=0;c<5;c++)for(const smart of [false,true]){
  let wins=0
  for(let i=0;i<200;i++){
   begin(500+i*13+c,c)
   p.map=1
   field(false)
   if(p.lv!==1||p.fight?.kind!=='săn')throw Error('Lô Hoa Lâm')
   wins+=Number(duel(smart))
  }
  console.log(JSON.stringify([classes[c].name,smart?'khôn':'ẩu',wins/2]))
 }
})()`)

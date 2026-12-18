require('./load')
Math.random=seeded(196)
create(0,'An',[0,4,6]);p.scene=null
assert.equal(bases.length,204);assert.equal(affixes.length,86)
for(let t=0;t<types.length;t++)for(let grade=0;grade<3;grade++)assert.equal(bases.filter(b=>b.t===t&&b.grade===grade).length,4)
for(const a of affixes){
 assert(a.name.length<=30&&modPools[a.grade][a.side].includes(a))
 const x=make(bases[16*BT.tiers*a.grade],2)
 assert.equal(x.mods.filter(Boolean).length,2)
}
assert.equal(new Set(uniques.map(u=>u.rule)).size,66)
for(const u of uniques){
 const item=unique(u);item.known=true
 p.eq={};p.bag=[]
 if(baseOf(item).t===15)p.bag=[item];else p.eq[baseOf(item).slot]=item
 const s=calc();assert.equal(s.relics[0],u)
 const x=enemy('e0',1);x.hp=1;x.fx['nguyền']=1;x.warn=true
 const f={cd:{1:2},proc:{},turn:2,previous:u.when===9?'pot':'guard'}
 p.hp=p.mp=1
 const gain=gearTrigger(f,s,x,u.when===0?null:skills[0],foes.e0.weak,true)
 assert([gain>1,p.hp>1,p.mp>1,f.ward,x.fx.wound,f.cd[1]===1][u.reward],u.id)
 assert.equal(gearTrigger(f,s,x,skills[0],foes.e0.weak,true),1)
}
create(0,'An',[0,4,6]);p.scene=null
p.lv=30
assert.deepEqual(gapEffects(25),{attack:1.04,avoid:.03,incoming:.97,xp:1})
assert.equal(gapEffects(24).xp,.15);assert.equal(gapEffects(1).attack,1.04)
assert.equal(gapEffects(31).attack,.92);assert.equal(gapEffects(45).attack,.4)
for(const [i,n] of [0,40,100].entries()){p.diff=i;assert.equal(resistanceTax(),n)}
p.map=19;assert.equal(resistanceTax(),120);p.realm={token:mapToken(16,4)};assert.equal(maps[currentRealm().map].act,0);assert.equal(resistanceTax(),124)
p.realm=null;p.map=p.diff=0
const x=make(bases[8]);x.sockets=['g4','g4','g4'];p.eq[1]=x
start(['e1'],'tháp',30);potion(3);assert.equal(calc().res[0],75);assert.equal(calc().res[1],45)
for(const m of [...monsters,...bosses]){
 const y=enemy(m.id,30),s=calc(),f={turn:2,es:[y],gap:gapEffects(30),proc:{}}
 assert(intent(y,f).includes(tacticsNames[m.pattern]))
 if(m.boss){
  const big=incomingHit(y,f,s,m.res,true,false,1)
  assert(big>=s.hp*.5&&big<=Math.ceil(s.hp*.8))
  assert(incomingHit(y,f,s,m.res,true,true,1)<big)
 }
 if(m.immune)assert.equal(strikeScale(f,s,y,null,m.res,false),0)
 y.shield=true;assert.equal(strikeScale(f,s,y,null,-1,false),0);assert(y.shield)
 assert(strikeScale(f,s,y,null,m.weak,false)>0&&!y.shield)
 eliteRoll(y);assert(y.elite.length>=1&&y.elite.length<=3&&new Set(y.elite).size===y.elite.length)
}
for(let j=0;j<4;j++){
 const y=enemy('e'+j,30),f={turn:3};y.hp=1;y.struck=true;rest();const hp=p.hp
 pulse(y,f,false,false);assert([y.hp>1,y.shield,p.hp<hp,y.stacks===1][j])
 if(j===0){y.hp=1;y.fx.wound=2;pulse(y,f,false,false);assert.equal(y.hp,1)}
 if(j===3){pulse(y,f,false,true);assert.equal(y.stacks,0)}
}
console.log('204 nền, 86 dòng, 66 độc bản, 108 địch, cấp và kháng đạt')
for(const u of uniques.filter(u=>u.convert!=null)){
 const f={previous:u.when===4?'guard':'pot'}
 assert.equal(converted(f,{relics:[u]},u.when===1?skills[0]:null,-1),u.convert)
}
for(const b of bases)for(const r of [0,1,2,5])assert(make(b,r).name.length<=30)
for(const c of classes){
 create(+c.id.slice(1),'An',[0,4,6]);p.scene=null
 start(['e1'],'săn thử',1)
 const y=p.fight.es[0];y.shield=true;y.max=y.hp=999
 turn('seal',foes.e1.res);assert.equal(y.hp,999);assert(y.shield)
 turn('seal',foes.e1.weak);assert(!y.shield&&y.hp<999&&y.fx.wound)
}
console.log('Chuyển hệ, độ dài tên, phá khiên qua turn của 5 lớp đạt')

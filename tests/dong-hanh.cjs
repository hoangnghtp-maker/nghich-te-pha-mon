// Pháp Sư đứng sau lính; Tử Linh Sư giữ xác để gọi lên, dùng xác người thì Đồng Tế Minh ghét và chặn đánh.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const root=__dirname+'/../',store=new Map()
const ctx=vm.createContext({console,assert,localStorage:{getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)}})
for(const [,file] of fs.readFileSync(root+'index.html','utf8').matchAll(/<script src="([^"]+)"/g)){
 if(file.startsWith('ui/'))break
 vm.runInContext(fs.readFileSync(root+file,'utf8'),ctx,{filename:file})
}
vm.runInContext('('+(()=>{
 const fresh=c=>{resume(0,null);create(c,'An',[0,4,5]);p.queue=[];p.scene=null;p.at='trạm';screen=''}
 fresh(0);p.merc={eq:{},hp:1};const base=mercMax()
 fresh(1);p.merc={eq:{},hp:1};assert.equal(mercMax(),Math.ceil(base*HO_PHAP.life))
 fresh(2);p.lv=10
 const fight=(ids,L)=>({es:ids.map(id=>({id,tier:0})),L,fx:{}})
 xacSauTran(fight(['e0'],10));assert.equal(p.xac.k,XAC.grade[0]);assert(!p.xac.human)
 xacSauTran(fight(['b0'],10));assert.equal(p.xac.k,XAC.grade[2])
 xacSauTran(fight(['e1'],10));assert.equal(p.xac.k,XAC.grade[2],'xác yếu hơn không được thay xác mạnh')
 xacSauTran(fight(['minh0'],10));assert(!p.xacNguoi,'xác lính thường yếu hơn xác trùm');
 xacSauTran(fight(['sat_ba'],10));assert(p.xacNguoi&&!p.xac.human,'xác người phải tự chọn mới lấy')
 p.xacNguoi=null;xacSauTran(fight(['doc_giac'],10));assert(!p.xacNguoi,'Độc Giác là quái');xacSauTran({...fight(['van_dang'],10),faction:{duel:true}});assert(!p.xacNguoi,'tỷ thí không ai chết')
 xacSauTran(fight(['sat_ba'],10))
 const rel=factionInit().rel.minh
 xacLay();assert(p.xac.human);assert.equal(xacSuc(),XAC.human[1])
 for(let i=0;i<XAC.uses;i++)assert.equal(xacDung({}),XAC.human[1])
 assert.equal(factionInit().rel.minh,rel-1)
 const f={};xacDung(f);xacDung(f);assert.equal(factionInit().xac,XAC.uses+1,'một trận chỉ tính một lần')
 p.lv=p.xac.lv+XAC.stale+1;assert.equal(xacSuc(),XAC.human[1]*XAC.old)
 const v=JSON.parse(JSON.stringify(p));assert.deepEqual(v.xac,p.xac)
 p.lv=10;assert(save());assert.deepEqual(read(0).xac,p.xac)
 factionInit().rel.minh=0;p.map=6;p.at='đường'
 let met=false;for(let i=0;i<200&&!met;i++){met=xacBiSan();}
 assert(met&&p.fight.es.every(x=>factionFoes[x.id].house==='minh')&&factionCanEscape())
 fresh(0);p.xac={name:'x',lv:1,human:true,k:2};assert.equal(xacDung({}),1);assert(!xacBiSan())
}).toString()+')()',ctx)
console.log('dong-hanh: đạt')
// Phe giữ lõi tháp thì mạnh dần nhưng vẫn dưới sức tháp.
vm.runInContext('('+(()=>{
 const go=()=>{resume(0,null);create(0,'An',[0,4,5]);p.queue=[];p.scene=null;p.at='trạm';screen='';p.map=6}
 const hp=n=>{go();const v=factionInit();for(let i=0;i<n;i++)v.cores[i]='liep';factionStart(0,['liep1']);return p.fight.es[0].max}
 const rnd=Math.random;Math.random=()=>.5
 const a=hp(0),b=hp(9);go();start(['liep1'],'phe',factionPower('liep1'));const full=p.fight.es[0].max;Math.random=rnd
 assert(a<b&&b<full,'phe phải mạnh dần theo lõi nhưng dưới sức tháp: '+[a,b,full])
 assert(FACTION_VS_TOWER*(1+9*FACTION_PER_CORE)<1)
}).toString()+')()',ctx)
console.log('phe-loi: đạt')
// Đồng hành đang đi vắng thì không bị bắt khi ta thua trận phe.
vm.runInContext('('+(()=>{
 resume(0,null);create(0,'An',[0,4,5]);p.queue=[];p.scene=null;p.at='trạm';screen='';p.map=6
 const [id,c]=allies[1],a=p.nt.partner={id:'n'+id,c,lv:p.lv,xp:0,eq:{},mp:NT.mana,trip:2,record:recordNT()};a.hp=maxAlly(a)
 factionStart(0,['minh2','minh1'],{escape:true});const r=factionDefeat(p.fight)
 if(typeof r==='function')r(p)
 assert(companion()?.id===a.id&&factionInit().allies[a.id]?.status!=='bị bắt','đồng hành đi vắng không được bị bắt')
}).toString()+')()',ctx)
console.log('vang-mat: đạt')

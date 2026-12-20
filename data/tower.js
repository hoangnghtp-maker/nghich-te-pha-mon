const seeded=s=>()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)
function floorData(n,seed){let r=seeded(seed+n*7937);return {id:'f'+n,name:'Thí Luyện Tháp • Tầng '+n,level:Math.ceil(n*.6),mobs:n%10?seq(1+Math.floor(r()*3),()=>monsters[Math.floor(r()*80)].id):['b'+(17+n/10)]}}

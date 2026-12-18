// Đáp lại dấu hiệu trên HUD bằng hành động hợp lệ, không sửa trạng thái.
module.exports=function respond(f){
 const x=f.es[f.target],m=foes[x.id]
 if(x.shield){if(p.mp>=sealCost(calc()))turn('seal',m.weak);else turn('guard');return true}
 if(((m.immune||x.elite?.includes('Miễn hệ'))&&skills[p.c*27].el===m.res||!x.fx.wound&&(m.pattern===0||f.es.some(y=>y.hp>0&&foes[y.id].brain===4)))&&p.mp>=sealCost(calc())){turn('seal',m.weak);return true}
 return false
}

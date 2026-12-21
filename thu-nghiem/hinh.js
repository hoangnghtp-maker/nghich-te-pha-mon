// Hình nhân vật ghép từ đồ đang mặc, quầng sáng của đồ Độc bản và hiệu ứng khi mặc đủ bộ.
// Mỗi dòng: [ô trang bị, x, y, rộng, lớp, lật ngang] trên khung 100×150.
const thuHinhO=[
 [10,50,70,96,1],[9,50,103,52,3],[4,38,138,30,4],[4,62,138,30,4,1],[1,50,57,56,5],[8,50,81,30,6],
 [5,20,87,21,7],[5,80,87,21,7,1],[2,50,15,40,8],[7,50,35,15,9],[6,22,86,8,9],[11,78,86,8,9],[0,21,63,56,10,1],[3,81,71,42,10]
]
const thuMauNghe=['#9a4a35','#2f7f9c','#6a45a0','#b79a5c','#3a8a55']
const thuBoFx={
 'Du Mục':['gio','gió thảo nguyên thổi quanh người'],
 'Trấn Lâm':['la','lá rừng bay quanh người'],
 'Viêm Băng':['viem','lửa bốc bên trái, băng rơi bên phải'],
 'Hải Sa':['hai','sóng biển lan dưới chân, cát vàng bay lên'],
 'Vụ Ảnh':['vu','sương mù trôi quanh người'],
 'Phản Thành':['phan','tàn lửa đỏ bốc lên từ dưới chân'],
 'Phá Tháp':['pha','tia vàng tóe ra từ vũ khí']
}
function thuBam(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return h}
// Đồ Độc bản và báu vật Tinh Không: mỗi món một màu và một kiểu sáng riêng, tính từ mã món.
function thuHao(x){
 if(!x||x.r!==4)return ['','']
 const k=towerRelics.findIndex(u=>u.id===x.unique),sao=k>=0,h=thuBam(x.unique||x.name),hue=sao?[218,268,186][k%3]:h%360
 return ['hao hao'+(sao?'Sao':h%4),'--tia:url(#tia'+(sao?[4,1,2][k%3]:h%4)+');--h1:hsl('+hue+' 95% 68%);--h2:hsl('+(hue+(sao?45:70+h%110))%360+' 95% 74%);',sao?17+k%3*4:13+(h>>3)%5*3,sao?k%3:h%3]
}
function thuArtDo(x,cl,style=''){
 const [c,s,tg,kieu]=thuHao(x)
 return art(x.unique||x.word||x.id,cl).replace('class="art',(s||style?'style="'+style+s+'" ':'')+(c?'data-tg="'+tg+'" data-kieu="'+kieu+'" ':'')+'class="art'+(c?' '+c:''))
}
function thuBoDu(eq=p.eq){
 const n={}
 for(const x of Object.values(eq))if(x.set&&x.dur)n[x.set]=(n[x.set]||0)+1
 return sets.filter(s=>n[s.id]>=Math.max(...Object.keys(s.bonus).map(Number)))
}
function thuBoTen(){
 const du=thuBoDu()
 return join(du,s=>'<div class="boTen'+(du.length===1?' mot':'')+'"><b>Đủ bộ '+esc(s.name)+'</b>'+(du.length===1?' '+(thuBoFx[s.name]?.[1]||'vòng sáng xoay quanh người'):'')+'</div>')
}
function thuHinhGiua(){
 const n=thuBoDu().length
 return '<div class="giua" style="--bo:'+(n===1?3:n)+'">'+thuHinh()+thuBoTen()+'</div>'
}
function thuHinh(cl=''){
 const hai=!!p.eq[0]&&isTwoHand(baseOf(p.eq[0]))
 const manh=join(hai?thuHinhO.map(t=>t[0]===11?[11,39,71,8,11]:t[0]?t:[0,27,60,76,10,1]):thuHinhO,([o,x,y,w,z,lat])=>p.eq[o]?thuArtDo(p.eq[o],'manh','left:'+x+'%;top:'+(y/1.5).toFixed(1)+'%;width:'+w+'%;z-index:'+z+';'+(lat?'--lat:-1;':'')).replace(/ (title|alt)="[^"]*"/g,m=>m.startsWith(' alt')?' alt=""':''):'')
 const fx=join(thuBoDu(),s=>'<span class="boFx fx-'+(thuBoFx[s.name]?.[0]||'vong')+'" style="--bo:hsl('+thuBam(s.id)*47%360+' 90% 66%)">'+join(seq(10,i=>i),i=>'<i style="--i:'+i+'"></i>')+'</span>')
 const than='<svg class="than" viewBox="0 0 100 150" aria-hidden="true"><g fill="#333c48" stroke="#0c1015" stroke-width="1.5" stroke-linejoin="round">'+
  '<path d="M34 33 22 40l-4 45h8l5-36z'+(hai?'':'M66 33l12 7 4 45h-8l-5-36z')+'M32 78h17l-2 57H35zM51 78h17l-3 57H53zM30 135h17v8H28zM53 135h17l2 8H53z"/>'+
  '<path fill="'+thuMauNghe[p.c]+'" d="M34 32h32l4 47H30z"/><path fill="#c9966b" d="M46 23h8v9h-8z"/><circle fill="#c9966b" cx="50" cy="16" r="9"/>'+(hai?'<path d="M66 33l10 9-6 22-30 12-4-7 25-12 3-16z"/>':'')+'</g></svg>'
 const mac=thuHinhO.filter(([o],i,a)=>p.eq[o]&&a.findIndex(t=>t[0]===o)===i).map(([o])=>itemName(p.eq[o]))
 return '<div class="hinhNguoi '+cl+'" role="img" aria-label="'+esc(p.name)+(cl?'':mac.length?' đang mặc: '+esc([...new Set(mac)].join(', ')):' chưa mặc gì')+'">'+fx+than+manh+'</div>'
}

// Viền tia chớp: lấy đúng mép hình món đồ, bẻ gãy bằng nhiễu rồi cho nhiễu đổi liên tục.
const thuTia=[[.11,7,2.4],[.07,10,3.2],[.16,5,2],[.05,13,3.6],[.09,8,2.8]]
if(typeof document!=='undefined'&&document.getElementById&&document.documentElement.insertAdjacentHTML&&!document.getElementById('thuTia'))document.documentElement.insertAdjacentHTML('beforeend',
 '<svg id="thuTia" width="0" height="0" style="position:absolute" aria-hidden="true">'+thuTia.map(([f,sc,d],i)=>
 '<filter id="tia'+i+'" x="-35%" y="-35%" width="170%" height="170%" color-interpolation-filters="sRGB">'+
 '<feTurbulence type="fractalNoise" baseFrequency="'+f+'" numOctaves="1" seed="'+(i+1)+'" result="n"></feTurbulence>'+
 '<feMorphology in="SourceAlpha" operator="dilate" radius="1.6" result="d"/>'+
 '<feDisplacementMap in="d" in2="n" scale="'+sc+'" xChannelSelector="R" yChannelSelector="G" result="j"/>'+
 '<feMorphology in="j" operator="erode" radius="1" result="je"/>'+
 '<feComposite in="j" in2="je" operator="out" result="vien"/>'+
 '<feDisplacementMap in="d" in2="n" scale="'+sc*1.9+'" xChannelSelector="G" yChannelSelector="B" result="k"/>'+
 '<feMorphology in="k" operator="erode" radius=".8" result="ke"/>'+
 '<feComposite in="k" in2="ke" operator="out" result="gai"/>'+
 '<feMerge result="tia"><feMergeNode in="vien"/><feMergeNode in="gai"/></feMerge>'+
 '<feComposite in="tia" in2="SourceAlpha" operator="out" result="ngoai"/>'+
 '<feFlood flood-color="#fff"/><feComposite in2="ngoai" operator="in" result="sang"/>'+
 '<feMerge><feMergeNode in="sang"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sang"/></feMerge></filter>').join('')+'</svg>')
// Đổi nhiễu và cho lóe theo nhịp thưa (khoảng 5 lần mỗi giây) để máy yếu không giật. Bật giảm chớp sáng thì viền đứng yên.
const thuKieuLoe=[[0,2],[0,3,4],[0,1,6]]
let thuNhip=0
function thuTiaNhip(){
 const hs=document.querySelectorAll('.art.hao'),tinh=typeof fxCalm==='function'&&fxCalm()
 document.documentElement.classList.toggle('tiaTinh',tinh)
 if(!hs.length||tinh)return hs.forEach(e=>e.classList.remove('loe'))
 thuNhip++
 document.querySelectorAll('#thuTia feTurbulence').forEach((t,i)=>t.setAttribute('seed',(thuNhip*7+i*3)%97+1))
 hs.forEach(e=>e.classList.toggle('loe',thuKieuLoe[+e.dataset.kieu||0].includes((thuNhip+e.dataset.kieu*5)%(+e.dataset.tg||15))))
}
if(typeof document!=='undefined'&&document.getElementById&&document.documentElement.insertAdjacentHTML&&typeof setInterval==='function')setInterval(thuTiaNhip,200)

// Cảnh cao trào: ảnh nền vẫn tĩnh, code thêm chuyển động phủ lên trên.
const thuCanhDong=[[/^gap_su_gia$/,'giang'],[/^ha_su_gia$/,'sao'],[/^gap_b\d+$/,'ap'],[/^ha_b\d+$/,'tan']]
function thuCanhFx(id){
 const k=thuCanhDong.find(([r])=>r.test(id||''))
 return k?['canhDong','<div class="canhFx cf-'+k[1]+'" aria-hidden="true"><div>'+join(seq(12,i=>i),i=>'<i style="--i:'+i+'"></i>')+'</div></div>']:['','']
}

// Xuất design/DANH_SACH_DO.json cho phiên CHỮ: mọi độc bản, bộ đồ, kết ngữ với chỉ số/hiệu ứng thật lấy thẳng từ dữ liệu game.
// Chạy: node tools/export-items.js
require('../tests/load')
const sign=v=>(v>0?'+':'−')+Math.abs(v)
const stat=([i,v])=>({chi_so:modNames[i],gia_tri:v,chu:modNames[i]+' '+sign(v)})
// Lối build suy từ nhóm chỉ số (cùng 6 nhóm cạnh tranh của bản Build). Một món có thể thuộc nhiều nhóm; nhóm đứng đầu là nhóm có tổng giá trị dương lớn nhất.
const groups=[
 ['Dồn sát thương',[0,14,15,16,17,18,19,20,21,27,28,29,30,31,41]],
 ['Combo',[38,39,40,43]],
 ['Năng lượng (mana)',[3,5,13,35,36,37]],
 ['Máu và giáp',[2,7,23,24,34,42]],
 ['Kháng hệ',[8,9,10,11,12]],
 ['Tốc đánh và chí mạng',[1,22,26,32]],
 ['Hút máu và hồi phục',[4,25,33]]]
const groupOf=i=>groups.find(([,ids])=>ids.includes(i))?.[0]??'Khác'
const rewardBuild=['Dồn sát thương','Hút máu và hồi phục','Năng lượng (mana)','Máu và giáp','Khoá hồi máu địch','Khoá hồi máu địch']
function builds(list,extra=[]){
 const score={}
 for(const [i,v] of list)if(v>0&&i!==6)score[groupOf(i)]=(score[groupOf(i)]||0)+v
 return [...new Set([...extra,...Object.keys(score).sort((a,b)=>score[b]-score[a])])]
}
const tradeoff=list=>[...new Set(list.filter(([,v])=>v<0).map(([i])=>groupOf(i)))]
const baseInfo=id=>{const b=bases[+id.slice(1)];return {id:b.id,ten:b.name,loai:types[b.t],cap:b.lv,dong_an:(b.imp||[]).map(stat)}}
const lop=b=>b.stat==null?null:['Sức','Nhanh','Thể','Năng'][b.stat]
const dropBy=key=>id=>bosses.filter(b=>[].concat(b.drop?.[key]??[]).includes(id)).map(b=>({id:b.id,ten:b.name}))
const comboRow=c=>c&&{id:c.id,ten:c.name,lop:c.secret!=null?secretNames[c.secret]:classes[c.cls].name,chuoi:c.seq.map(i=>skills[i].name),hieu_ung:c.effect}
const out={
 ghi_chu:['Sinh bởi tools/export-items.js từ dữ liệu game; số là số thật trong trận.',
  'Trường "loi_build" suy tự động từ nhóm chỉ số dương và hiệu ứng (nhóm mạnh nhất đứng đầu); "danh_doi" là nhóm chỉ số bị trừ.',
  '"Cường hoá +N": mỗi điểm cho +1 công, +2 máu gốc và +1 kháng mỗi hệ cho mỗi 3 điểm (engine/items.js).',
  'Trường "luat" là dòng luật game tự hiện, không cần viết lại. "mo_ta" là câu flavor đã duyệt (MO_TA_DO_v2.json).'],
 doc_ban:uniques.map(u=>{
  const b=bases[+u.base.slice(1)],plus=u.plus||[],minus=u.minus||[],combo=u.open&&combos.find(c=>c.id===u.open)
  const extra=[...(u.reward>=0?[rewardBuild[u.reward]]:[]),...(combo||u.alter?['Combo']:[])]
  return {id:u.id,ten:u.name,loai:'Độc bản • '+types[b.t],nen:baseInfo(u.base),
   chi_so:[...(u.bonus?[{chi_so:'Cường hoá',gia_tri:u.bonus,chu:'Cường hoá +'+u.bonus}]:[]),...plus.map(stat),...minus.map(stat)],
   hieu_ung:{dieu_kien:u.when>=0?conditionsGear[u.when]:null,thuong:u.reward>=0?rewardsGear[u.reward]:null,
    chuyen_he:u.convert!=null?elements[u.convert]:null,mo_combo:comboRow(combo)||null,
    doi_combo:u.alter?{combo:u.alter[0],ten:combos.find(c=>c.id===u.alter[0])?.name,hieu_ung_moi:u.alter[1]}:null,
    nhanh_an:u.hidden!=null?secretNames[u.hidden]:null},
   luat:u.rule,loi_build:builds([...plus,...(b.imp||[])],extra),danh_doi:tradeoff([...minus,...(b.imp||[])]),
   roi_tu:dropBy('unique')(u.id),mo_ta:u.flavor}
 }),
 bo_do:sets.map(s=>{
  const all=s.bonus?Object.values(s.bonus).flatMap(v=>v.mods||[]):[]
  return {id:s.id,ten:s.name,loai:'Bộ đồ • '+s.parts.length+' món',mon:s.parts.map(baseInfo),
   thuong:s.bonus?Object.entries(s.bonus).map(([n,v])=>({so_mon:+n,cuong_hoa:v.power||0,chi_so:(v.mods||[]).map(stat)}))
    :[[2,8],[3,16],[s.parts.length,27]].map(([n,v])=>({so_mon:n,suc_manh_phan_tram:v,chi_so:[]})),
   loi_build:builds([...all,...s.parts.flatMap(id=>bases[+id.slice(1)].imp||[])],all.length?[]:['Dồn sát thương']),danh_doi:tradeoff(all),
   roi_tu:dropBy('set')(s.id),mo_ta:s.flavor,loi_build_da_duyet:s.build}
 }),
 ket_ngu:words.map(w=>({id:w.id,ten:w.name,loai:'Kết ngữ • '+types[w.t],phu_van:w.runes.map(id=>({id,ten:materials[id].name})),
  chi_so:[{chi_so:'Cường hoá',gia_tri:w.power,chu:'Cường hoá +'+w.power},...(w.mods||[]).map(stat)],
  loi_build:builds(w.mods||[],w.mods?.length?[]:['Dồn sát thương']),danh_doi:tradeoff(w.mods||[]),mo_ta:w.flavor}))
}
out.tong={doc_ban:out.doc_ban.length,bo_do:out.bo_do.length,ket_ngu:out.ket_ngu.length}
fs.writeFileSync('design/DANH_SACH_DO.json',JSON.stringify(out,null,1)+'\n')
console.log('Đã xuất design/DANH_SACH_DO.json •',JSON.stringify(out.tong))

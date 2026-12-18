const season={name:'Mùa 1 • Giải Phóng Trái Đất',next:'mua2',ultimate:'b27'}
const backs=classes.map(c=>({id:c.id+'_lung',name:c.name+' • Bóng lưng',motif:'Nhìn từ sau, chỉ thấy gáy, không lộ mặt. '+c.name}))
const panoramas=['khai','hoi1','hoi2','hoi3','hoi4','ket'].map((s,i)=>({id:'canh_lon_'+s,name:['Khai thiên',...bible.acts.map(a=>a[0]),'Trái Đất được giải phóng'][i],motif:[bible.origin,...bible.acts.map(a=>a[1]),bible.acts[3][2]][i]}))
const jewels=[
 ['Hoán Văn',120,32,'Đổi một dòng ngẫu nhiên'],
 ['Tẩy Văn',260,16,'Đổi mọi dòng chưa khóa'],
 ['Khai Linh',90,35,'Thường lên Ma Thuật'],
 ['Thăng Phẩm',460,7,'Ma Thuật lên Hiếm'],
 ['Xuyên Khổng',350,9,'Thêm một lỗ, tối đa ba'],
 ['Định Văn',550,5,'Giữ dòng chọn qua các lần đổi'],
 ['Tinh Luyện',220,20,'Sửa bền, tăng chất lượng tối đa ba bậc'],
 ['Tịnh Tâm',80,40,'Nhận diện hoặc làm sạch hư hại']
].map(([name,cost,weight,use],i)=>({id:'ngoc_che_'+i,name:'Ngọc '+name,cost,weight,use,motif:'Tinh thạch khắc '+['vòng xoay','dòng nước','tia sao','bậc vàng','lỗ xuyên','ổ khóa','lò lửa','giọt sương'][i]}))
const seals=split('Ngưu Giác|Giáp Phiến|Tàn Chỉ|Long Lân|Mộc Nôi').map((name,i)=>({id:'bau_'+i,name,motif:'Tín vật tế chuông • '+name}))
const specialItems=[...jewels,...seals,{id:'ban_do',name:'Bản Đồ',motif:'Địa đồ cuộn mở với xoáy sao'},{id:'hoi_chuong',name:'Cuộn Hồi Chuông',motif:'Cuộn lụa niêm chuông đồng'}]
for(const x of specialItems)materials[x.id]=x
const rules=[['Tật Phong','Quái đánh thêm mỗi ba lượt',3],['Hàn Sương','Mất 20 kháng',2],['Quần Yêu','Thêm hai quái hộ vệ',3],['Tinh Tú','Hai quái tinh anh',2],['Hồi Xuân','Quái hồi 1% máu mỗi lượt',1],['Thiết Bì','Máu địch tăng 25%',2]].map(([name,desc,risk],i)=>({id:'luat_'+i,name,desc,risk}))
const runners=[0,1,3,4,6,7,9,10,12,13].map(i=>bosses[i])
for(const [i,b] of bosses.entries()){
 let j=runners.indexOf(b)
 b.role=[2,5,8,11].includes(i)?'truyện':j>=0?'cày':'phụ'
 if(j>=0)b.drop={min:j<6?0:j<9?1:2,unique:uniques.slice(j*6,j*6+6).map(x=>x.id),set:sets[j%sets.length].id,runes:runes.slice(j,j+10).map(x=>x.id),gems:gems.slice(j*2,j*2+6).map(x=>x.id),map:1+j,seal:j%2===0?seals[j/2].id:null}
}
const shelves=[
 ['Duy Nhất',uniques,'+10% tìm đồ'],['Bộ',sets.flatMap(s=>s.parts.map(id=>({id:s.id+'_'+id,name:s.name+' • '+bases[+id.slice(1)].name}))),'+12 ô kho chung'],
 ['Ấn ngữ',words,'+150 vàng khi bắt đầu vòng'],['Ấn',runes,'+8% tìm đồ'],['Ngọc',gems,'+8 ô kho chung'],['Ngọc chế',jewels,'+80 vàng khi bắt đầu vòng']
]

// Tỉ lệ dạng thập phân, kháng và xác suất dạng điểm %, thời hạn tính theo lượt.
const BT=Object.freeze({
 // Phân bổ 10% lợi thế giữa công, né và giảm đòn. Phạt từng chỉ số khi dưới cấp.
 gap:5,above:[.04,.03,.03],below:.08,penalty:.6,fade:6,lowXP:.15,
 trialCap:[20,40,60],areaStep:18,realmBase:12,realmStep:1,runnerBase:17,
 // Kháng, giáp và thuốc. Ngưỡng bậc giới tính từ bậc 9.
 cap:75,difficulty:[0,40,100],region:10,high:8,realmRes:3,law:20,
 flask:45,duration:4,armor:.35,armorScale:5,weak:1.5,resist:55,immuneEvery:7,
 // Đòn báo theo % sinh lực, đổi hệ dưới nửa máu, các nhịp đặc biệt.
 heavy:.65,minHeavy:.50,maxHeavy:.80,guard:.18,phase:.5,
 pulse:3,heal:.09,retaliate:.09,stack:.12,maxStacks:5,
 eliteMax:3,force:1.22,speed:1.2,drain:6,crystal:1.3,
 // Dòng đồ, ngưỡng xác suất và hiệu ứng độc bản.
 tiers:4,beltChance:17,rollBonus:3,rankCap:4,blockCap:65,echoCap:35,stunCap:25,
 reflectCap:60,pierceCap:60,cdCap:2,wound:3,bonusCap:75,sealCost:3,
 low:.5,burst:1.45,restore:.06,charge:9,ward:.65,repeat:3,extra:1,
 wordRes:18,
 // Lần lượt gắn chuyển hệ với đòn thường, kỹ năng, sau thủ và sau thuốc.
 conversion:[0,1,4,9]
})
// Bổ sung đai ở cuối, không dịch các ID i0..i191.
types.push('Đai');gearNames.push('Đai')
for(let t=0;t<stockNames.length;t++)bases.push({...bases[t*16+12],id:'i'+bases.length,name:stockNames[t]+' Đai',t:16,slot:8,stat:2,w:2,h:1})
const grades=split('Phàm|Tinh|Thượng')
for(const b of bases)b.grade=Math.floor(b.tier/BT.tiers)
const modNames=split('Sức|Nhanh nhẹn|Thể chất|Linh lực|Hút máu %|Hút năng lượng %|Tỉ lệ rơi đồ %|Giáp|Kháng hỏa|Kháng băng|Kháng lôi|Kháng độc|Kháng tứ hệ|Giảm hồi chiêu|Xuyên kháng %|Sát thương lên địch đang gồng đòn lớn %|Cấp kỹ năng|Cấp Cuồng Chiến|Cấp Pháp Sư|Cấp Tử Linh Sư|Cấp Thánh Kỵ Sĩ|Cấp Xạ Thủ|Đánh kép %|Phòng ngự %|Phản kích %|Chặn hồi máu %|Gây choáng %|Sát thương hỏa %|Sát thương băng %|Sát thương lôi %|Sát thương độc %|Công vật lý %|Chí mạng %|Hồi máu')
const roots=split('Viêm Chướng|Hàn Chướng|Lôi Chướng|Độc Chướng|Tứ Tượng|Hồi Luân|Xuyên Mạch|Phá Thế|Thức Tỉnh|Cuồng Hồn|Pháp Ấn|U Minh|Thánh Ấn|Ưng Nhãn|Tật Phong|Kiên Bích|Kinh Cức|Tuyệt Sinh|Chấn Hồn|Viêm Tâm|Băng Phách|Lôi Tâm|Độc Nha|Võ Cốt|Sát Tâm|Sinh Cơ')
for(const a of affixes)Object.assign(a,{stat:a.i,side:a.i<4?0:1,grade:0,lv:1})
for(const g of [0,1,2])for(const [j,root] of roots.entries()){
 const stat=j+8,unit=stat===13||stat>=16&&stat<=21
 const min=unit?1:stat<=11?8+g*10:3+g*4
 affixes.push({i:affixes.length,stat,grade:g,lv:g*BT.tiers*5+1,side:j%2,
 name:['Hạ','Trung','Thượng'][g]+' '+root,min,max:min+(unit?1:5)})
}
const modPools=grades.map((_,g)=>[0,1].map(side=>affixes.filter(a=>a.side===side&&(a.i<8||a.grade===g))))
// 11 tình huống × 6 kết quả. Mỗi kết quả chỉ kích hoạt một lần mỗi lượt.
const conditionsGear=split('Đòn thường|Kỹ năng|Trúng điểm yếu|Địch báo đòn|Sau phòng thủ|Máu dưới 50%|Địch dưới 50% máu|Địch bị nguyền|Đòn chí mạng|Sau dùng thuốc|Mỗi lượt thứ ba')
const rewardsGear=['Công +45%','Hồi 6% máu','Hồi 9 năng lượng','Giảm đòn tới 35%','Chặn hồi máu 3 lượt','Giảm hồi 1 lượt']
for(const [i,u] of uniques.entries()){
 u.when=i%conditionsGear.length;u.reward=Math.floor(i/conditionsGear.length)
 u.rule=conditionsGear[u.when]+' → '+rewardsGear[u.reward];u.flavor=pendingText
 const el=BT.conversion.indexOf(i)
 if(el>=0){u.convert=el;u.rule+=' • Chuyển '+elements[el]}
}
const tacticsNames=split('Hồi sinh lực|Nguyên thuẫn|Phản kích|Tích lực')
const eliteNames=split('Cường lực|Tăng tốc|Miễn hệ|Kết tinh|Hấp năng')
for(const m of Object.values(foes)){
 const n=+m.id.slice(1)
 m.immune=n%BT.immuneEvery===BT.immuneEvery-1
 m.pattern=n%tacticsNames.length
}

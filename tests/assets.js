require('./load')
const {check,dimensions}=require('../tools/check-assets')
const path=require('node:path')
const root=fs.mkdtempSync(path.join(require('node:os').tmpdir(),'vongtrieu-'))
try{
 // Header fixtures only. No artwork is written to the game.
 const fixtures=path.join(root,'items')
 fs.mkdirSync(fixtures)
 const png=Buffer.from('89504e470d0a1a0a0000000d4948445200000080000000804944415449454e44','hex')
 const jpg=Buffer.from('ffd8ffc0000b080300020001011100ffd9','hex')
 const webp=Buffer.from('5249464612000000574542505650384c050000002f7fc01f0000','hex')
 assert.deepEqual(dimensions(jpg),{type:'jpg',w:512,h:768})
 assert.deepEqual(dimensions(webp),{type:'webp',w:128,h:128})
 for(const [name,bytes] of Object.entries({'i0.png':png,'i1.jpg':jpg,'i2.png':jpg,'i0.webp':webp,'i3.gif':'bad','extra.png':png})){
  fs.writeFileSync(path.join(fixtures,name),bytes)
 }
 const result=check(root)
 assert.equal(result.wrongSize.length,1)
 assert.equal(result.extra.length,1)
 assert.equal(result.duplicates.length,1)
 assert.equal(result.invalid.length,2)
 assert.equal(result.missing.length,Object.keys(artIndex).length-2)
 console.log('Kiểm tra định dạng, kích thước, ảnh thiếu, thừa và trùng đạt.')
}finally{fs.rmSync(root,{recursive:true,force:true})}

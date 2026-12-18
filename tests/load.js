const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path')
process.chdir(path.join(__dirname,'..'))
global.assert=require('node:assert/strict')
global.fs=fs
global.run=file=>vm.runInThisContext(fs.readFileSync(file,'utf8'),{filename:file})
for(const [,file] of fs.readFileSync('index.html','utf8').matchAll(/script src="([^"]+)"/g))if(!file.startsWith('ui/'))run(file)

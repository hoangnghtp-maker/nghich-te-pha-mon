// Thư viện phụ: mở Chrome headless qua CDP (không cần gói ngoài). Dùng cho tests/layout.js và tools/check-web.js.
// Đường dẫn Chrome: biến môi trường CHROME, hoặc tự dò các vị trí quen thuộc.
const {spawn}=require('node:child_process'),fs=require('node:fs'),os=require('node:os'),path=require('node:path')
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
function findChrome(){
 const list=[process.env.CHROME,os.homedir()+'/.local/bin/google-chrome','/usr/bin/google-chrome','/usr/bin/chromium','/usr/bin/chromium-browser','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','C:/Program Files/Google/Chrome/Application/chrome.exe']
 return list.find(f=>f&&fs.existsSync(f))
}
async function withChrome(fn){
 const exe=findChrome();if(!exe)throw new Error('Không tìm thấy Chrome. Đặt biến môi trường CHROME=<đường dẫn chrome>.')
 const port=9300+Math.floor(Math.random()*500),dir=fs.mkdtempSync(path.join(os.tmpdir(),'ntpm-chrome-'))
 const ch=spawn(exe,['--headless=new','--remote-debugging-port='+port,'--user-data-dir='+dir,'--no-sandbox','--allow-file-access-from-files','--hide-scrollbars','about:blank'],{stdio:'ignore'})
 try{
  for(let i=0;;i++){try{await fetch('http://127.0.0.1:'+port+'/json/version');break}catch(e){if(i>60)throw new Error('Chrome không mở được cổng gỡ lỗi');await sleep(250)}}
  // Mở một trang với khung nhìn w×h; trả về bộ lệnh điều khiển.
  const open=async(url,w,h,mobile=w<600)=>{
   const t=await (await fetch('http://127.0.0.1:'+port+'/json/new?about:blank',{method:'PUT'})).json()
   const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r)
   let id=0;const wait={},errs=[],failed=[]
   ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&wait[d.id]){wait[d.id](d);delete wait[d.id]}
    if(d.method==='Runtime.exceptionThrown')errs.push(d.params.exceptionDetails.exception?.description||d.params.exceptionDetails.text)
    if(d.method==='Runtime.consoleAPICalled'&&d.params.type==='error')errs.push(d.params.args.map(a=>a.value||a.description).join(' '))
    if(d.method==='Network.responseReceived'&&d.params.response.status>=400)failed.push(d.params.response.status+' '+d.params.response.url)}
   const send=(method,params={})=>new Promise(r=>{wait[++id]=r;ws.send(JSON.stringify({id,method,params}))})
   const ev=async e=>{const r=await send('Runtime.evaluate',{expression:e,awaitPromise:true,returnByValue:true});if(r.result.exceptionDetails)throw new Error(JSON.stringify(r.result.exceptionDetails).slice(-900));return r.result.result.value}
   await send('Runtime.enable');await send('Page.enable');await send('Network.enable')
   await send('Emulation.setDeviceMetricsOverride',{width:w,height:h,deviceScaleFactor:mobile?2:1,mobile})
   if(mobile)await send('Emulation.setTouchEmulationEnabled',{enabled:true})
   const go=async u=>{await send('Page.navigate',{url:u});for(let i=0;i<80;i++){await sleep(250);try{if(await ev('document.readyState==="complete"&&!!document.querySelector("#app")?.innerHTML'))break}catch(e){}}await sleep(400)}
   await go(url)
   return {w,h,ev,send,sleep,errs,failed,go,
    reload:()=>go(url),
    shot:async file=>{const r=await send('Page.captureScreenshot',{format:'png'});fs.writeFileSync(file,Buffer.from(r.result.data,'base64'))},
    // Bấm nút theo chữ bằng lệnh JS (để đi nhanh qua các bước dựng cảnh).
    click:text=>ev(`(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.textContent.trim()===${JSON.stringify(text)})||[...document.querySelectorAll('button')].find(b=>b.textContent.trim().startsWith(${JSON.stringify(text)}));if(!b)return false;b.click();return true})()`),
    // Bấm THẬT tại toạ độ (chuột hoặc chạm), như người chơi: nếu có gì che nút thì cú bấm sẽ không tới nút.
    tap:async(x,y)=>{if(mobile){await send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})}
     else{await send('Input.dispatchMouseEvent',{type:'mousePressed',x,y,button:'left',clickCount:1});await send('Input.dispatchMouseEvent',{type:'mouseReleased',x,y,button:'left',clickCount:1})}
     await sleep(250)},
    close:()=>ws.close()}
  }
  return await fn(open)
 }finally{ch.kill();await sleep(200);try{fs.rmSync(dir,{recursive:true,force:true})}catch(e){}}
}
module.exports={withChrome,sleep,findChrome}

import {spawn} from "node:child_process";
import {mkdtemp,readFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve,sep} from "node:path";
import {createServer} from "node:http";
import assert from "node:assert/strict";
const browserPath=process.env.CHROMIUM_BIN||"chromium";
const root=resolve("."),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(join(tmpdir(),"moonkiln-browser-"));
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,"http://localhost").pathname;
  let path=resolve(root,"."+decodeURIComponent(pathname)+(pathname.endsWith("/")?"index.html":""));
  if(!path.startsWith(root+sep))return res.writeHead(403).end();
  const body=await readFile(path);
  const types={html:"text/html",css:"text/css",js:"text/javascript"};
  res.writeHead(200,{"Content-Type":types[path.split(".").pop()]||"text/plain"}).end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browser=spawn(browserPath,[
 "--no-sandbox","--headless","--disable-gpu","--disable-dev-shm-usage",
 "--no-first-run","--no-default-browser-check","--user-data-dir="+dir,
 "--remote-debugging-port=0","about:blank"
],{stdio:["ignore","ignore","pipe"]});
let stderr="",spawnError;
browser.stderr.on("data",chunk=>{stderr=(stderr+String(chunk)).slice(-6000)});
browser.on("error",error=>{spawnError=error});
let socket,seq=0;const slots=new Map(),errors=[];
try{
 const port=await (async()=>{
  const deadline=Date.now()+30000;
  while(Date.now()<deadline){
   if(spawnError)throw Error("Cannot launch "+browserPath,{cause:spawnError});
   if(browser.exitCode!==null||browser.signalCode!==null)break;
   const info=await readFile(join(dir,"DevToolsActivePort"),"utf8").catch(()=>null);
   const port=info?.split("\n")[0];
   if(port&&/^\d+$/.test(port))return port;
   await sleep(100);
  }
  throw Error("Chromium did not start (exit "+browser.exitCode+", signal "+browser.signalCode+")\n"+stderr);
 })();
 const [tab]=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 socket=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener("open",ok,{once:true});socket.addEventListener("error",fail,{once:true})});
 socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);if(slots.has(m.id)){const [ok,fail]=slots.get(m.id);slots.delete(m.id);m.error?fail(Error(m.error.message)):ok(m.result)}});
 const cdp=(method,params={})=>new Promise((ok,fail)=>{const id=++seq;slots.set(id,[ok,fail]);socket.send(JSON.stringify({id,method,params}))});
 const expr=async expression=>{const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 const go=async (route,tag)=>{await cdp("Page.navigate",{url:base+route});for(let j=0;j<100;j++){try{if(await expr("location.pathname==="+JSON.stringify(route)+" && !!customElements.get("+JSON.stringify(tag)+") && !!document.querySelector("+JSON.stringify(tag)+")?.shadowRoot"))return}catch{}await sleep(40)}throw Error("Route not ready: "+route)};
 const key=async(key,code=key,v=0)=>{for(const type of ["rawKeyDown","keyUp"])await cdp("Input.dispatchKeyEvent",{type,key,code,windowsVirtualKeyCode:v,nativeVirtualKeyCode:v})};
 const tags=["glaze-pull","kiln-damper","moon-press","ink-rinse"];
 const inspect=(m,source)=>expr("(()=>{const element=document.querySelector('moonkiln-"+m+"');const root=element.shadowRoot;const control=root.querySelector('input,button');return "+source+"})()");
 const setup=m=>inspect(m,"(window.events=[],element.addEventListener('moonkiln-change',event=>events.push([event.detail,event.bubbles,event.composed])),control.focus(),root.activeElement===control)");
 await cdp("Runtime.enable");
 await cdp("Page.bringToFront");
 await cdp("Emulation.setFocusEmulationEnabled",{enabled:true});
 await cdp("Emulation.setDeviceMetricsOverride",{width:1160,height:850,deviceScaleFactor:1,mobile:false});
 await go("/","moonkiln-glaze-pull");
 assert.deepEqual(await expr(JSON.stringify(tags)+".map(name=>!!customElements.get('moonkiln-'+name))"),[true,true,true,true]);
 assert.equal(await setup("glaze-pull"),true);
 await key("End","End",35);
 assert.equal(await inspect("glaze-pull","element.value"),100);
 assert.deepEqual(await expr("events"),[[{value:100},true,true]]);
 await sleep(1300);
 assert.equal(await inspect("glaze-pull","root.querySelector('figure').style.getPropertyValue('--pool')"),"1.22");

 await go("/glaze-pull/","moonkiln-glaze-pull");
 await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
 await cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
 await setup("glaze-pull");
 const [x,y]=await inspect("glaze-pull","(()=>{const grab=root.querySelector('.grab');grab.scrollIntoView({block:'center'});const b=grab.getBoundingClientRect();return [b.x+b.width*.5,b.y+b.height*.5]})()");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x,y}]});
 await cdp("Input.dispatchTouchEvent",{type:"touchMove",touchPoints:[{x:x+65,y}]});
 assert.ok((await inspect("glaze-pull","element.value"))>40);
 await cdp("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});
 assert.equal(await inspect("glaze-pull","element.value"),40);
 assert.deepEqual(await expr("events"),[]);
 assert.equal(await inspect("glaze-pull","root.querySelector('figure').style.getPropertyValue('--pool')"),String(.08+.4*1.14));
 for(const m of tags.slice(1)){
  await go("/"+m+"/","moonkiln-"+m);
  assert.equal(await expr("document.documentElement.scrollWidth<=innerWidth"),true,m);
  assert.deepEqual(await expr(JSON.stringify(tags)+".filter(name=>customElements.get('moonkiln-'+name))"),[m]);
  assert.equal(await setup(m),true);
  await key(" ","Space",32);
  const detail=m==="kiln-damper"?{open:true}:m==="moon-press"?{count:1}:{inked:true};
  assert.deepEqual(await expr("events"),[[detail,true,true]],m);
  assert.equal(await inspect(m,m==="moon-press"?"root.querySelector('[role=status]').textContent.includes('1 time')":"control.getAttribute('aria-pressed')==='true'"),true,m);
  assert.equal(await inspect(m,"root.querySelector('figure').getAnimations({subtree:true}).length"),0,m);
 }
 assert.deepEqual(errors,[]);
 console.log("Chromium: four standalone modules, desktop keyboard, mobile layout, touch cancellation, reduced-motion settling and composed events verified.");
}finally{
 socket?.close();browser.kill();server.close();await sleep(200);await rm(dir,{recursive:true,force:true,maxRetries:3});
}

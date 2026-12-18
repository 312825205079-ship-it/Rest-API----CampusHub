import test from 'node:test';import assert from 'node:assert/strict';import {spawn} from 'node:child_process';
test('REST task lifecycle',async()=>{const port=43000+Math.floor(Math.random()*1000),p=spawn(process.execPath,['server.js'],{env:{...process.env,PORT:String(port)},stdio:'ignore'}),base='http://127.0.0.1:'+port;
 try{let ready=false;for(let i=0;i<60;i++){try{await fetch(base);ready=true;break}catch{await new Promise(r=>setTimeout(r,100))}}assert.ok(ready);
 const call=(method,data)=>fetch(base+'/api/tasks',{method,headers:{'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined});
 const created=await call('POST',{title:'Read'});assert.equal(created.status,201);const t=await created.json();await call('PATCH',{id:t.id,done:true});assert.equal((await (await call('GET')).json())[0].done,true);
 }finally{p.kill()}});

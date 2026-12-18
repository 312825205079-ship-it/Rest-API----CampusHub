import {serve,json,body} from './lib/http.js';
const tasks=[];let id=0;
await serve(async(req,res,url)=>{
 if(url.pathname!=='/api/tasks')return false;
 if(req.method==='GET'){json(res,200,tasks);return true}
 if(req.method==='POST'){const d=await body(req);if(typeof d.title!=='string'||!d.title.trim()){json(res,400,{error:'Title required'});return true}const t={id:++id,title:d.title.trim(),done:false};tasks.push(t);json(res,201,t);return true}
 if(req.method==='PATCH'){const d=await body(req),t=tasks.find(x=>x.id===d.id);if(!t){json(res,404,{error:'Task not found'});return true}t.done=Boolean(d.done);json(res,200,t);return true}
 json(res,405,{error:'Method not allowed'});return true;
});

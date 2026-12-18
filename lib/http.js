import http from 'node:http';
import {readFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../'+(process.argv.includes('--production')?'dist':'public')+'/',import.meta.url));
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json'};
export function json(res,status,data){res.writeHead(status,{'Content-Type':'application/json'});res.end(JSON.stringify(data))}
export async function body(req){let s='';for await(const chunk of req){s+=chunk;if(s.length>100000)throw new Error('Request too large')}return JSON.parse(s||'{}')}
export async function serve(route=async()=>false){
 const files=new Set(await readdir(root));
 const server=http.createServer(async(req,res)=>{try{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname.startsWith('/api/')){if(await route(req,res,url))return;return json(res,404,{error:'Not found'})}
  const name=url.pathname==='/'?'index.html':url.pathname.slice(1);
  if(!files.has(name)){res.writeHead(404);return res.end('Not found')}
  const data=await readFile(path.join(root,name));res.writeHead(200,{'Content-Type':types[path.extname(name)]||'application/octet-stream'});res.end(data);
 }catch(e){if(!res.headersSent)json(res,400,{error:e.message});else res.end()}});
 const port=Number(process.env.PORT||3000);server.listen(port,'0.0.0.0',()=>console.log('CampusHub demo: http://localhost:'+port));return server;
}

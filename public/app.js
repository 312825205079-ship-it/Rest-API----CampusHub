import {screen,root,card,el,field} from './shared.js';
let busy=false;
screen('REST task feed','The browser reads and updates tasks through the Node.js API.');
const c=card('Shared tasks'),status=el('p','','status'),list=el('div'),f=el('form'),[w,n]=field('Task title');f.append(w,el('button','Add via API'));c.append(f,status,list);root.append(c);
async function request(method='GET',data){const r=await fetch('/api/tasks',{method,headers:{'Content-Type':'application/json'},body:data?JSON.stringify(data):undefined});const j=await r.json();if(!r.ok)throw Error(j.error||'Request failed');return j}
async function refresh(){if(busy)return;busy=true;status.textContent='Loading…';try{const tasks=await request();list.replaceChildren();for(const t of tasks){const l=el('label'),b=el('input');b.type='checkbox';b.checked=t.done;b.style.width='auto';b.onchange=async()=>{try{await request('PATCH',{id:t.id,done:b.checked});await refresh()}catch(x){status.textContent=x.message}};l.append(b,' '+t.title);list.append(l)}status.textContent=tasks.length?'Updated':'No tasks yet.'}catch(x){status.textContent='Could not load: '+x.message}finally{busy=false}}
f.onsubmit=async e=>{e.preventDefault();try{await request('POST',{title:n.value});n.value='';await refresh()}catch(x){status.textContent=x.message}};
refresh();setInterval(refresh,5000);

export const root=document.querySelector('main');
export function el(tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n}
export function card(title){const n=el('section',undefined,'card');if(title)n.append(el('h2',title));return n}
export function button(text,fn){const n=el('button',text);n.type='button';n.onclick=fn;return n}
export function field(label,type='text'){const wrap=el('div'),id='field-'+Math.random().toString(36).slice(2),l=el('label',label),n=el('input');l.htmlFor=id;n.id=id;n.type=type;wrap.append(l,n);return [wrap,n]}
export function screen(title,description){root.replaceChildren(el('div','CAMPUSHUB WORKSPACE','tag'),el('h1',title),el('p',description));root.classList.remove('enter');void root.offsetWidth;root.classList.add('enter')}
export function steps(names,render){let i=0;function show(n){if(n<0||n>=names.length)return;i=n;root.replaceChildren();root.classList.remove('enter');void root.offsetWidth;root.classList.add('enter');render(i,root);const bar=el('nav',undefined,'stepper');bar.setAttribute('aria-label','Page navigation');const a=button('← Previous',()=>show(i-1)),b=button('Next →',()=>show(i+1));a.disabled=i===0;b.disabled=i===names.length-1;bar.append(a,el('small',(i+1)+' / '+names.length),b);root.append(bar);window.scrollTo(0,0)}show(0)}

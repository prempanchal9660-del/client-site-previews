{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const top=$('.top'),m=$('.menu'),nav=$('#nav'),mega=$('.top details');
const solid=()=>top.classList.toggle('solid',scrollY>40);addEventListener('scroll',solid,{passive:true});solid();
const shut=()=>{nav.classList.remove('open');mega.open=false;m.setAttribute('aria-expanded',false);m.textContent='Menu'};
m.addEventListener('click',()=>{const o=nav.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'});
nav.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))shut()});document.addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
// enquiry form: prepares the message. Connect it to the company inbox before launch.
const f=$('#enquiry');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
  const t=[['Product','product'],['Quantity','quantity'],['Name','name'],['Company','company'],['Email or phone','reach'],['Delivery location','place'],['Details','details']].filter(([,k])=>d.get(k)).map(([l,k])=>l+': '+d.get(k)).join('\n');
  const o=$('.done');o.hidden=false;$('pre',o).textContent=t;o.focus()});
const c=$('#copy');
if(c)c.addEventListener('click',async()=>{const p=$('.done pre');try{await navigator.clipboard.writeText(p.textContent);c.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent='Selected. Press Ctrl+C'}});
// product showcase: opening a product changes the photograph
$$('.show').forEach(w=>{const L=$$('.pick li',w),I=$$('.shots img',w);
  const open=k=>{L.forEach((l,i)=>{l.classList.toggle('on',i===k);$('button',l).setAttribute('aria-expanded',i===k)});I.forEach((m,i)=>m.classList.toggle('on',i===k))};
  L.forEach((l,i)=>$('button',l).addEventListener('click',()=>open(i)))});
// 3D process flow: fetched as soon as the page has settled, so it is ready before the visitor reaches it
const fl=$$('.flow');if(fl.length){let done=0;const get=()=>{if(done++)return;const j=document.createElement('script');j.src='assets/flow.js?v=39978eaa';j.onerror=()=>fl.forEach(e=>e.classList.add('no3d'));document.body.append(j)};
  const idle=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(get);document.readyState==='complete'?idle():addEventListener('load',idle);
  const o=new IntersectionObserver(x=>{if(x.some(e=>e.isIntersecting)){o.disconnect();get()}},{rootMargin:'900px'});fl.forEach(e=>o.observe(e))}
}

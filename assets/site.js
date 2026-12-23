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
// 3D process flow: loaded only when a visitor scrolls near it
const fl=$$('.flow');if(fl.length){const o=new IntersectionObserver(x=>{if(x.some(e=>e.isIntersecting)){o.disconnect();const j=document.createElement('script');j.src='assets/flow.js';j.onerror=()=>fl.forEach(e=>e.classList.add('no3d'));document.body.append(j)}},{rootMargin:'900px'});fl.forEach(e=>o.observe(e))}
}

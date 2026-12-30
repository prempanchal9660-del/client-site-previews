{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const m=$('.menu'),nav=$('#nav'),D=$$('.top details');
const shut=()=>{nav.classList.remove('open');D.forEach(d=>d.open=false);m.setAttribute('aria-expanded',false);m.textContent='Menu'};
m.addEventListener('click',()=>{const o=nav.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'});
D.forEach(d=>d.addEventListener('toggle',()=>{if(d.open)D.forEach(e=>{if(e!==d)e.open=false})}));
nav.addEventListener('click',e=>{if(e.target.closest('a'))shut()});
document.addEventListener('click',e=>{if(!e.target.closest('.top'))shut()});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const d=D.find(d=>d.open);shut();if(d)$('summary',d).focus()});
// homepage highlights: three stories, seven seconds each, with a pause button
const H=$('.hero');
if(H){const S=$$('.st',H),I=$$('.cut img',H),B=$$('[data-g]',H),P=$('.hold',H);let k=0,t=0;
  const show=n=>{k=(n+S.length)%S.length;S.forEach((s,i)=>s.hidden=i!==k);I.forEach((g,i)=>g.classList.toggle('on',i===k));B.forEach((b,i)=>b.setAttribute('aria-pressed',i===k));$('.s3',H).s3?.go(k)};
  const run=v=>{clearInterval(t);H.classList.toggle('run',v);P.textContent=v?'Pause':'Play';if(v)t=setInterval(()=>{if(!document.hidden)show(k+1)},7000)};
  B.forEach((b,i)=>b.addEventListener('click',()=>{run(false);show(i)}));P.addEventListener('click',()=>run(!H.classList.contains('run')));
  $('.tx',H).addEventListener('focusin',e=>{if(e.target.closest('.st'))run(false)});
  run(!matchMedia('(prefers-reduced-motion:reduce)').matches)}
// product stage: choosing a product turns the 3D set and changes the details
$$('.trio').forEach(f=>{const B=$$('.pick button',f);B.forEach((b,i)=>b.addEventListener('click',()=>{B.forEach(x=>x.setAttribute('aria-pressed',x===b));$$('.hd',f).forEach(d=>d.hidden=d.dataset.d!==b.dataset.p);$('.s3',f).s3?.go(i)}));$('.s3',f).addEventListener('s3',()=>$('.s3',f).s3?.go(B.findIndex(b=>b.getAttribute('aria-pressed')==='true')))});
// enquiry form: prepares the message. Connect it to the company inbox before launch.
const f=$('#enquiry');
if(f)f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
  const t=[['Product','product'],['Quantity','quantity'],['Name','name'],['Company','company'],['Email or phone','reach'],['Delivery location','place'],['Details','details']].filter(([,k])=>d.get(k)).map(([l,k])=>l+': '+d.get(k)).join('\n');
  const o=$('.done');o.hidden=false;$('pre',o).textContent=t;o.focus()});
const c=$('#copy');
if(c)c.addEventListener('click',async()=>{const p=$('.done pre');try{await navigator.clipboard.writeText(p.textContent);c.textContent='Copied'}catch{const r=document.createRange();r.selectNodeContents(p);const s=getSelection();s.removeAllRanges();s.addRange(r);c.textContent='Selected. Press Ctrl+C'}});
// 3D: fetched as soon as the page has settled, so it is ready before the visitor reaches it
const fl=$$('.flow,.s3');if(fl.length){let done=0;const get=()=>{if(done++)return;const j=document.createElement('script');j.src='assets/flow.js?v=8a2d1b20';j.onerror=()=>fl.forEach(e=>e.classList.add('no3d'));document.body.append(j)};
  const idle=()=>(window.requestIdleCallback||(f=>setTimeout(f,300)))(get);document.readyState==='complete'?idle():addEventListener('load',idle);
  const o=new IntersectionObserver(x=>{if(x.some(e=>e.isIntersecting)){o.disconnect();get()}},{rootMargin:'900px'});fl.forEach(e=>o.observe(e))}
}

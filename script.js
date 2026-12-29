document.documentElement.classList.add('js');
const h=document.querySelector('h1');if(h)h.innerHTML=[...'Aravind'].map((c,i)=>`<span style="--i:${i}" aria-hidden="true">${c}</span>`).join('');
const m=document.getElementById('m');if(m)m.textContent='Investigate. Break. Understand. Write it down. '.repeat(12);
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('in')));
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const dot=document.getElementById('dot');
if(matchMedia('(hover:hover) and (pointer:fine)').matches)addEventListener('mousemove',e=>{
  dot.style.display='block';dot.style.left=e.clientX+'px';dot.style.top=e.clientY+'px';
  dot.classList.toggle('big',!!e.target.closest('a,.row,h1'));
});

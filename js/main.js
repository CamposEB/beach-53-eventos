const h=document.getElementById('topo');let y=scrollY;
addEventListener('scroll',()=>{h.classList.toggle('hide',scrollY>y&&scrollY>140);y=scrollY},{passive:true});
const b=document.getElementById('burger'),n=document.getElementById('menu');
b.onclick=()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)};
n.addEventListener('click',()=>n.classList.remove('open'));
const lb=document.getElementById('lightbox'),li=lb.querySelector('img'),fe=document.getElementById('fechar');let last;
document.querySelectorAll('.galeria button').forEach(x=>x.onclick=()=>{last=x;li.src=x.dataset.full;lb.hidden=false;fe.focus()});
const close=()=>{lb.hidden=true;li.removeAttribute('src');last&&last.focus()};
fe.onclick=close;lb.onclick=e=>{if(e.target===lb)close()};addEventListener('keydown',e=>{if(e.key==='Escape'&&!lb.hidden)close()});
const d=document.querySelector('input[name=data]');d.min=new Date().toISOString().slice(0,10);
document.getElementById('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);
const data=new Date(f.get('data')+'T12:00').toLocaleDateString('pt-BR');
const msg=`Olá! Sou ${f.get('nome')}. Quero um orçamento do Beach 53 para ${f.get('tipo').toLowerCase()} no dia ${data}${f.get('convidados')?`, para cerca de ${f.get('convidados')} convidados`:''}.`;
open('https://wa.me/5521974997913?text='+encodeURIComponent(msg),'_blank','noopener')};

const flutuante=document.querySelector('.float');
new IntersectionObserver(es=>es.forEach(en=>flutuante.classList.toggle('oculto',en.isIntersecting)),{threshold:.12}).observe(document.getElementById('orcamento'));

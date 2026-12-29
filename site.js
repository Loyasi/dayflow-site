const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');
const closeMenu=()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'};
menu.onclick=()=>{
 if(nav.classList.contains('open'))return closeMenu();
 nav.classList.add('open');menu.setAttribute('aria-expanded','true');menu.textContent='×';
};
document.addEventListener('click',e=>{if(!menu.contains(e.target))closeMenu()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});
const shot=document.querySelector('#shot'),viewer=document.querySelector('#viewer');
document.querySelectorAll('[data-shot]').forEach(b=>b.onclick=()=>{
 document.querySelector('[data-shot][aria-pressed=true]').setAttribute('aria-pressed','false');
 b.setAttribute('aria-pressed','true');
 shot.src='assets/'+b.dataset.shot+'.png';shot.alt=b.querySelector('b').textContent;
});
document.querySelector('.screen').onclick=()=>{
 const img=viewer.querySelector('img');
 img.src=shot.src;img.alt=shot.alt;viewer.showModal();viewer.scrollLeft=0;
};
viewer.onclick=e=>{if(e.target.tagName!=='IMG')viewer.close()};

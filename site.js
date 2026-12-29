const menu=document.querySelector('.menu');
const nav=document.querySelector('nav');
function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open',open);
  if(open) nav.querySelector('a').focus({preventScroll:true});
}
window.matchMedia('(max-width: 760px)').addEventListener('change',()=>toggleNav(false));
menu.addEventListener('click',()=>toggleNav(!nav.classList.contains('open')));
document.addEventListener('click',e=>{if (!menu.contains(e.target)) toggleNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){toggleNav(false);menu.focus()}
});
document.addEventListener('focusin',e=>{
  if(!e.target.closest('header')) toggleNav(false);
});
const sections=[...document.querySelectorAll('main section')];
const links=[...nav.querySelectorAll('a')];
function updateNav() {
  const last=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3;
  const current=last ? sections.at(-1) : sections.filter(s=>s.getBoundingClientRect().top<=innerHeight*.32).at(-1)||sections[0];
  for(const link of links){
    if (link.hash==='#'+current.id) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll',updateNav,{passive:true});
window.addEventListener('resize',updateNav);
updateNav();
document.querySelectorAll('a[href^="https"]').forEach(a=>{
  a.target='_blank'; a.rel='noopener noreferrer';
});
let timer;
document.querySelector('#copy-email').addEventListener('click',async()=>{
  const email=document.querySelector('#email');
  const feedback=document.querySelector('#feedback');
  try {
    await navigator.clipboard.writeText(email.textContent);
    feedback.textContent='Email copied';
  } catch {
    const range=document.createRange();
    range.selectNodeContents(email);
    const selection=window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent='Email selected. Use your device’s copy command.';
  }
  clearTimeout(timer);
  timer=setTimeout(()=>feedback.textContent='',3200);
});


document.querySelectorAll('[data-menu-toggle]').forEach(button=>{
  button.addEventListener('click',()=>{
    const menu=document.querySelector('#main-navigation');
    if(!menu)return;
    const expanded=button.getAttribute('aria-expanded')==='true';
    button.setAttribute('aria-expanded',String(!expanded));
    menu.classList.toggle('is-open',!expanded);
  });
});
document.querySelectorAll('.site-nav a').forEach(a=>a.addEventListener('click',()=>{
  const menu=document.querySelector('#main-navigation');
  const toggle=document.querySelector('[data-menu-toggle]');
  menu?.classList.remove('is-open'); toggle?.setAttribute('aria-expanded','false');
}));
document.querySelectorAll('[data-year]').forEach(x=>x.textContent=new Date().getFullYear());

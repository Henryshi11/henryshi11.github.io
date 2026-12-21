(() => {
  const $ = s => document.querySelector(s);
  const projects = window.portfolioCatalog.projects;
  const lookup = Object.fromEntries(projects.map(p=>[p.id,p]));
  const cards = ['calgary-city','teris','snowboard','livingpond','photon-maze','qingming-scroll','aurelride','milkfrog-ai'];
  const rail = $('#home-rail');
  rail.innerHTML=cards.map(id=>window.projectCards.card(lookup[id],true)).join('');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const previous = $('#prev-card'), next = $('#next-card');
  function position(){
    previous.disabled=rail.scrollLeft<2;
    next.disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-2;
    $('.shelf-controls').hidden=rail.scrollWidth<=rail.clientWidth+1;
  }
  function slide(dir){
    const step=rail.children[1].offsetLeft-rail.children[0].offsetLeft;
    rail.scrollBy({left:dir*step*Math.max(1,Math.floor(rail.clientWidth/step)-1),behavior:reduce.matches?'instant':'smooth'});
  }
  previous.onclick=()=>slide(-1);
  next.onclick=()=>slide(1);
  rail.addEventListener('scroll',position,{passive:true});
  rail.addEventListener('keydown',e=>{
    if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
    e.preventDefault();
    (e.key==='ArrowRight'?e.target.nextElementSibling:e.target.previousElementSibling)?.focus();
  });
  new ResizeObserver(position).observe(rail);
  position();
  const featured=[
    ['aurelride','./assets/covers/aurelride-wide.webp','50% 50%'],
    ['calgary-city','./games/calgary-city/downtown.webp','50% 58%'],
    ['snowboard','./assets/work/snowboard.webp?v=boreal-air','50% 51%'],
    ['qingming-scroll','./games/qingming-scroll/assets/bridge-d27becdc96a9.webp','50% 46%'],
    ['livingpond','./assets/covers/livingpond.webp','50% 45%'],
    ['photon-maze','./assets/work/photon-maze.webp','50% 48%']
  ];
  let selected=0, request=0;
  async function feature(dir){
    const token=++request;
    selected=(selected+dir+featured.length)%featured.length;
    const [id,url,pos]=featured[selected];
    const img=new Image();
    img.src=url; img.alt=''; img.id='scene-art'; img.style.objectPosition=pos;
    try {await img.decode()} catch {return}
    if(request!==token)return;
    $('#scene-art').replaceWith(img);
    $('#scene-link span').textContent=lookup[id].title;
    $('#scene-link').href=lookup[id].link;
    if(!reduce.matches)img.animate([{opacity:.3,transform:'scale(1.025)'},{opacity:1,transform:'none'}],{duration:440,easing:'ease-out'});
  }
  $('#scene-prev').onclick=()=>feature(-1);
  $('#scene-next').onclick=()=>feature(1);
  const menu=$('#menu-button'), nav=$('#primary'), dialog=$('#search-dialog');
  function expand(value){
    menu.setAttribute('aria-expanded',String(value));
    nav.classList.toggle('expanded',value);
  }
  menu.onclick=()=>expand(!nav.classList.contains('expanded'));
  document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
  function search(){
    if(!dialog.open)dialog.showModal();
    $('#quick-find-query').focus();
  }
  $('#show-search').onclick=search;
  $('#search-dialog button').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{const r=dialog.getBoundingClientRect();if(e.target.closest('a') || e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)dialog.close()});
  window.addEventListener('hashchange',()=>{dialog.close();expand(false)});
  window.addEventListener('keydown',e=>{
    if(e.key==='Escape' && nav.classList.contains('expanded')){expand(false);menu.focus()}
    if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.target.matches('input,textarea,[contenteditable]')){e.preventDefault();search()}
  });
})();

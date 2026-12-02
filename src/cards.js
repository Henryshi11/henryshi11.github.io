(() => {
  "use strict";
  const esc = value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  function front(p, eager=false) {
    const art='<img class="card-art" src="'+esc(p.cover)+'" alt="" decoding="async" loading="'+(eager?'eager':'lazy')+'">';
    const open='<span class="card-open art-button" aria-hidden="true">Open <span>&#8594;</span></span>';
    return '<span class="card-metal">'+art+'<span class="card-title">'+esc(p.title)+'</span><span class="card-frame" aria-hidden="true"></span><span class="card-shine" aria-hidden="true"></span>'+open+'</span>';
  }
  function card(p,eager=false) {
    return '<a class="project-card" href="#project/'+esc(p.id)+'" aria-label="Open '+esc(p.title)+'" data-project="'+esc(p.id)+'">'+front(p,eager===true)+'</a>';
  }
  let transition = null;
  function dismiss() {
    if (!transition) return;
    const {layer, animation, source} = transition;
    transition = null;
    animation.cancel();
    layer.remove();
    source.classList.remove("card-in-transit");
  }
  function turn(source, p) {
    if (transition) return;
    const href = source.hash;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !Element.prototype.animate) {
      location.hash=href;
      return;
    }
    const rect = source.getBoundingClientRect();
    const vw=document.documentElement.clientWidth, vh=window.innerHeight;
    const scale=Math.min(vw*.79/rect.width, vh*.77/rect.height, 410/rect.width);
    const dx = vw/2 - (rect.left+rect.width/2);
    const dy = vh/2 - (rect.top+rect.height/2);
    const layer=document.createElement("div");
    layer.className="turn-stage";
    layer.setAttribute("aria-hidden","true");
    layer.innerHTML='<div class="turn-veil"></div><div class="turn-object"><span class="turn-front project-card">'+front(p,true)+'</span><span class="turn-back"></span></div>';
    layer.querySelector(".turn-front").dataset.project=p.id;
    const item=layer.querySelector(".turn-object");
    Object.assign(item.style,{left:rect.left+"px",top:rect.top+"px",width:rect.width+"px",height:rect.height+"px"});
    document.body.append(layer);
    source.classList.add("card-in-transit");
    const animation=item.animate([
      {transform:"perspective(1100px) translate(0,0) scale(1) rotateY(0) rotateZ(0)",offset:0},
      {transform:`perspective(1100px) translate(${dx*.52}px,${dy*.53}px) scale(${1+(scale-1)*.58}) rotateY(-38deg) rotateZ(-3deg)`,offset:.36},
      {transform:`perspective(1100px) translate(${dx*.90}px,${dy*.92}px) scale(${scale}) rotateY(-121deg) rotateZ(1.5deg)`,offset:.65},
      {transform:`perspective(1100px) translate(${dx}px,${dy}px) scale(${scale}) rotateY(-180deg) rotateZ(0)`,offset:1}
    ],{duration:800,easing:"cubic-bezier(.36,.02,.19,1)",fill:"forwards"});
    const token={source,layer,animation,href};
    transition=token;
    animation.finished.then(()=>{if(transition===token)location.hash=href;}).catch(()=>{});
  }
  function onRoute() {
    if (!transition) return;
    if (location.hash!==transition.href) {dismiss();return;}
    const token=transition;
    const fade=token.layer.animate([{opacity:1},{opacity:0}],{duration:210,fill:"forwards"});
    fade.finished.then(()=>{if(transition===token)dismiss();}).catch(()=>{});
  }
  const canHover=matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
  function bind(container,lookup) {
    container.addEventListener("click",ev=>{
      const source=ev.target.closest("a[data-project]");
      if (!source || ev.defaultPrevented || ev.button!==0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      const p=lookup.get(source.dataset.project);
      if(!p)return;
      history.replaceState({...history.state,cardReturn:{route:location.hash,project:p.id,y:window.scrollY}},"");
      if(!source.classList.contains("project-card"))return;
      ev.preventDefault();turn(source,p);
    });
    document.addEventListener("keydown",ev=>{if(ev.key==="Escape"&&transition)dismiss();});
    container.addEventListener("pointermove",ev=>{
      if(!canHover.matches || transition)return;
      const el=ev.target.closest("a.project-card");if(!el)return;
      const r=el.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;
      el.style.setProperty("--light-x",Math.round(x*100)+"%");
      el.style.setProperty("--rx",((.5-y)*5)+"deg");el.style.setProperty("--ry",((x-.5)*7)+"deg");
    });
    container.addEventListener("pointerout",ev=>{
      const el=ev.target.closest("a.project-card");if(!el||el.contains(ev.relatedTarget))return;
      ["--rx","--ry","--light-x"].forEach(key=>el.style.removeProperty(key));
    });
  }
  window.projectCards = {card,bind,onRoute};
})();

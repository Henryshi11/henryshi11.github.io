(() => {
  "use strict";
  const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);

  const frames = new Set(["chonky-hop", "snowboard", "chalkboard-runner", "pocket-aquarium", "photon-maze"]);
  function preview(p) {
    if (frames.has(p.id)) return "./gameplay-" + p.id + ".webp";
    return p.image || "";
  }
  function emblem(id) {
    return `<svg class="mint-mark" aria-hidden="true" focusable="false" viewBox="0 0 32 32"><use href="./gold-emblems.svg#${esc(id)}"></use></svg>`;
  }
  function front(p, eager=false) {
    const img=preview(p);
    const suit=p.categories[0];
    const mark=p.id==="teris" ? "games" : p.id;
    const art=img
      ? `<span class="card-window"><img src="${esc(img)}" alt="" loading="${eager ? "eager" : "lazy"}" decoding="async"></span>`
      : `<span class="coin-field" aria-hidden="true"><span class="coin-rays"></span><span class="coin-center">${emblem(mark)}</span></span>`;
    return `<span class="mint-face suit-${esc(suit)}">${art}<span class="cartouche"><strong>${esc(p.title)}</strong></span><span class="mint-frame" aria-hidden="true"></span><span class="mint-glint" aria-hidden="true"></span></span>`;
  }
  function card(p) {
    return `<a class="project-card" data-project="${esc(p.id)}" href="#project/${esc(p.id)}" aria-label="Open ${esc(p.title)}">${front(p)}</a>`;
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
    history.replaceState({...history.state,cardReturn:{route:location.hash,project:p.id,y:window.scrollY}},"");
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
      const source=ev.target.closest("a.project-card[data-project]");
      if (!source || ev.defaultPrevented || ev.button!==0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      const p=lookup.get(source.dataset.project);
      if(!p)return;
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
  window.projectCards = {card,emblem,bind,onRoute};
})();

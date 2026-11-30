(() => {
  "use strict";
  const finishes = {
    aurelride:["Cycling world","#edb9a2"], "photon-maze":["Optical puzzle","#93c8ff"], teris:["iPhone tower defense","#ffca72"],
    "chonky-hop":["Arcade game","#f9a57e"], snowboard:["Snowboard descent","#98e1f0"], livingpond:["Interactive pond","#dec380"],
    "chalkboard-runner":["One-button runner","#9fe6c6"], "pocket-aquarium":["Aquarium simulation","#9adce3"],
    "snow-visit":["Field records","#abd4e2"], "market-margin":["Market calculator","#f6be81"], "permit-watch":["Permit explorer","#98ccd2"],
    "demo-recap":["Sampling report","#eda97d"], "contractor-renewals":["Renewal tracker","#d6c48a"],
    "cleaning-handover":["Inspection report","#91dcba"], "bid-packet":["Bid checklist","#d7a993"],
    "label-review":["Packaging review","#c5d795"], "supplier-quotes":["Quote comparison","#e7b078"],
    "property-handover":["Property record","#ead49f"], "invoice-match":["Invoice review","#a6b5da"],
    "asmr-maker":["Sound studio","#c7a9f4"], "data-impact":["Chart animation","#fea781"], "prompt-catalog":["Prompt library","#dec290"],
    "retail-photo-brief":["Photography prompt","#f9bf93"], "comic-storyboards":["Storyboard studio","#b5abf4"],
    "quiz-engine":["Quiz builder","#b9b0fa"], "study-practice":["Math notebook","#93d7d1"], "conversation-companion":["Conversation prototype","#ecb3ce"]
  };
  const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const finish = p => finishes[p.id] || ["Project","#d9bf83"];
  const cover = p => p.id==="livingpond" ? "./foil-livingpond.webp" : "./cover-"+p.id+".webp";
  function front(p, eager=false) {
    return `<span class="card-image"><img src="${cover(p)}" loading="${eager ? 'eager' : 'lazy'}" width="480" height="680" decoding="async" alt=""></span>
      <span class="engraving" aria-hidden="true"></span><span class="foil-light" aria-hidden="true"></span>
      <span class="card-type">${esc(finish(p)[0])}</span>
      <span class="card-title"><strong>${esc(p.title)}</strong><i aria-hidden="true">↗</i></span>`;
  }
  function card(p) {
    return `<a class="project-card" data-project="${esc(p.id)}" href="#project/${esc(p.id)}" style="--edge:${finish(p)[1]}" aria-label="Open ${esc(p.title)}">${front(p)}</a>`;
  }
  function reverse(p) {
    return `<span class="back-pattern" aria-hidden="true"></span><span class="back-title"><small>${esc(finish(p)[0])}</small><strong>${esc(p.title)}</strong></span>`;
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
    layer.innerHTML='<div class="turn-veil"></div><div class="turn-object"><span class="turn-front project-card">'+front(p,true)+'</span><span class="turn-back">'+reverse(p)+'</span></div>';
    const item=layer.querySelector(".turn-object");
    Object.assign(item.style,{left:rect.left+"px",top:rect.top+"px",width:rect.width+"px",height:rect.height+"px"});
    item.style.setProperty("--edge",finish(p)[1]);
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
  window.projectCards = {card,cover,finish,bind,onRoute};
})();
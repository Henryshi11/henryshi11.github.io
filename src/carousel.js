(() => {
  "use strict";
  if (new URLSearchParams(location.search).get("preview") !== "carousel") return;

  const host = document.getElementById("display");
  const catalogue = new Map(window.portfolioCatalog.projects.map(p => [p.id, p]));
  const selection = ["aurelride", "snowboard", "chonky-hop", "photon-maze", "pocket-aquarium", "chalkboard-runner", "livingpond"];
  const works = selection.map(id => catalogue.get(id)).filter(p => p && p.image);
  if (works.length < 3) return;

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const count = works.length;
  const wrap = i => ((i % count) + count) % count;
  const remembered = history.state?.cardReturn?.project;
  let current = Math.max(0, works.findIndex(p => p.id === remembered));
  let angle = current, target = current, anim = 0, clock = 0;
  let playing = !reduced.matches, hovering = false, visible = false, inFocus = false;
  let gesture = null, ignoreClickUntil = 0;

  host.classList.add("carousel");
  host.setAttribute("aria-roledescription", "carousel");
  host.innerHTML = '<div class="orbit-stage"></div><div class="orbit-controls"><button type="button" class="orbit-prev" aria-label="Previous project"><i></i></button><output class="orbit-count" aria-hidden="true"></output><button type="button" class="orbit-next" aria-label="Next project"><i></i></button><span class="orbit-divider" aria-hidden="true"></span><button type="button" class="orbit-play"><i></i></button></div><p class="sr orbit-status" aria-live="polite" aria-atomic="true"></p>';
  const stage = host.querySelector(".orbit-stage"), play = host.querySelector(".orbit-play");
  const status = host.querySelector(".orbit-status"), counter = host.querySelector(".orbit-count");
  stage.innerHTML = works.map(p => '<div class="orbit-slot">'+window.projectCards.card(p,true)+'</div>').join("");
  const slots = Array.from(stage.children);
  const links = slots.map(slot => slot.querySelector("a"));
  links.forEach(link => link.draggable = false);

  function distance(index, centre) {
    return wrap(index - centre + count / 2) - count / 2;
  }
  function paint() {
    for (let i = 0; i < count; i++) {
      const slot = slots[i], d = distance(i, angle), depth = Math.min(1, Math.abs(d) / 2);
      const phase = d * Math.PI * 2 / count;
      const opacity = Math.min(1, Math.max(0, (1.85 - Math.abs(d)) / .83));
      slot.style.opacity = opacity.toFixed(3);
      slot.style.visibility = opacity > 0 ? "visible" : "hidden";
      slot.style.zIndex = String(Math.round(100 - Math.abs(d)*20));
      slot.style.transform = "translate(-50%,-50%) translateX(" + (Math.sin(phase)*89).toFixed(2) +
        "%) translateY(" + (-9*depth).toFixed(2) + "%) perspective(800px) rotateY(" +
        (-Math.sin(phase)*47).toFixed(2) + "deg) scale(" + (1-.43*depth).toFixed(3) + ")";
    }
  }
  function labels(manual) {
    links.forEach((link,i) => {
      const offset = Math.abs(distance(i,current));
      slots[i].style.pointerEvents = offset <= 1 ? "auto" : "none";
      link.tabIndex = i === current ? 0 : -1;
      if (i === current) link.removeAttribute("aria-hidden");
      else link.setAttribute("aria-hidden","true");
    });
    counter.textContent = String(current+1).padStart(2,"0")+" / "+String(count).padStart(2,"0");
    if (manual) status.textContent = works[current].title + ", " + (current+1) + " of " + count;
  }
  function select(index, manual=false) {
    const focused = stage.contains(document.activeElement);
    current = wrap(index);
    target += distance(current,wrap(target));
    const start = angle, end = target, begin = performance.now();
    cancelAnimationFrame(anim);
    if (focused && manual) links[current].focus({preventScroll:true});
    labels(manual);
    function draw(now) {
      const t = reduced.matches ? 1 : Math.min(1,(now-begin)/640);
      angle = start + (end-start)*(t*t*(3-2*t));
      paint();
      if(t < 1) anim = requestAnimationFrame(draw);
      else { anim=0; angle=target=current; }
    }
    draw(begin);
    schedule();
  }
  function schedule() {
    clearTimeout(clock);
    if(playing && visible && !document.hidden && !hovering && !inFocus && document.body.classList.contains("at-home"))
      clock=setTimeout(()=>select(current+1),5400);
  }
  function playback() {
    play.classList.toggle("running",playing);
    play.setAttribute("aria-label",playing?"Pause rotation":"Play rotation");
    schedule();
  }
  host.querySelector(".orbit-prev").onclick=()=>select(current-1,true);
  host.querySelector(".orbit-next").onclick=()=>select(current+1,true);
  play.onclick=()=>{playing=!playing;playback();};
  host.addEventListener("keydown",e=>{
    if(e.altKey||e.ctrlKey||e.metaKey)return;
    const dest={ArrowLeft:current-1,ArrowRight:current+1,Home:0,End:count-1}[e.key];
    if(dest!==undefined){e.preventDefault();select(dest,true);}
  });
  stage.addEventListener("click",e=>{
    const link=e.target.closest("a[data-project]");
    if(!link || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
    if(performance.now()<ignoreClickUntil){e.preventDefault();e.stopPropagation();return;}
    const i=links.indexOf(link);
    if(i!==current){e.preventDefault();e.stopPropagation();select(i,true);}
    else {clearTimeout(clock);}
  });
  stage.addEventListener("pointerdown",e=>{
    if(e.button!==0||!e.isPrimary)return;
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY};
  });
  stage.addEventListener("pointermove",e=>{
    if(gesture?.id!==e.pointerId||stage.hasPointerCapture(e.pointerId))return;
    const dx=Math.abs(e.clientX-gesture.x),dy=Math.abs(e.clientY-gesture.y);
    if(dx>11 && dx>dy*1.3) stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener("pointerup",e=>{
    if(gesture?.id!==e.pointerId)return;
    const dx=e.clientX-gesture.x,dy=e.clientY-gesture.y;
    gesture=null;
    if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)*1.3){
      ignoreClickUntil=performance.now()+450; select(current+(dx<0?1:-1),true);
    }
  });
  stage.addEventListener("pointercancel",()=>{gesture=null;});
  stage.addEventListener("dragstart",e=>e.preventDefault());
  host.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){hovering=true;schedule();}});
  host.addEventListener("pointerleave",()=>{hovering=false;schedule();});
  host.addEventListener("focusin",e=>{inFocus=e.target!==play;schedule();});
  host.addEventListener("focusout",e=>{inFocus=host.contains(e.relatedTarget)&&e.relatedTarget!==play;schedule();});
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();},{threshold:.25}).observe(stage);
  document.addEventListener("visibilitychange",schedule);
  window.addEventListener("hashchange",schedule);
  reduced.addEventListener("change",()=>{if(reduced.matches){playing=false;select(current);}playback();});
  paint();labels(false);playback();
})();

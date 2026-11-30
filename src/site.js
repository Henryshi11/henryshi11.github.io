(() => {
  "use strict";
  const {categories, projects} = window.portfolioCatalog;
  const byId=new Map(projects.map(p=>[p.id,p]));
  const sections=new Map(categories.map(s=>[s.id,s]));
  const aliases={pilots:"calgary",collection:"prompts",creative:"prompts",tools:"software",top:"home",contact:"services",workflow:"project/invoice-match"};
  const order=["aurelride","snowboard","livingpond","photon-maze","data-impact","asmr-maker","market-margin","permit-watch","teris","chonky-hop","chalkboard-runner"];
  const rank=p=>order.includes(p.id)?order.indexOf(p.id):order.length;
  const sorted=[...projects].sort((a,b)=>rank(a)-rank(b));
  const home=document.querySelector("#home"),view=document.querySelector("#route-view");
  const inquiry="https://docs.google.com/forms/d/e/1FAIpQLSf6fE7ewIV0V7RTPpSQfI7HcpCGQrVLHRB1SHDPEezyTbsoKw/viewform";
  const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const queries=new Map();
  let previous=null,observer=null;
  const card=p=>window.projectCards.card(p);
  function nav(id){
    return '<nav class="collections" aria-label="Collections">'+[{id:"projects",title:"All work"},...categories].map(c=>'<a href="#'+c.id+'" '+(c.id===id?'aria-current="page"':'')+'>'+c.title+'</a>').join("")+'</nav>';
  }
  function entry(p){
    return '<a class="software-row" href="#project/'+p.id+'"><span class="row-name">'+escape(p.title)+'</span><span class="row-desc">'+escape(p.summary)+'</span><span aria-hidden="true">↗</span></a>';
  }
  function worlds(items){
    return '<div class="worlds">'+items.map(p=>'<a class="panorama" href="#project/'+p.id+'"><img src="'+p.image+'" alt="" loading="lazy"><span>'+escape(p.title)+' <i aria-hidden="true">↗</i></span></a>').join("")+'</div>';
  }
  function list(group,items){
    if(!items.length)return "";
    if(group==="games")return '<div class="card-grid">'+items.map(card).join("")+'</div>';
    if(group==="worlds")return worlds(items);
    return '<div class="software-index">'+items.map(entry).join("")+'</div>';
  }
  function heading(t){return '<h1 id="page-title" tabindex="-1">'+escape(t)+'</h1>';}
  function directory(section,part){
    const id=section.id,active=id==="calgary"?"software":id;
    view.innerHTML='<section class="directory"><header class="directory-head">'+heading(section.title)+(id!=="prompts"?'<label class="search"><span class="sr">Search projects</span><input type="search" placeholder="Search" autocomplete="off"></label>':'')+'</header>'+nav(active)+'<div id="results"></div></section>';
    const results=view.querySelector("#results");
    if(id==="prompts"){
      window.promptGallery.render(results,part,escape);
      const extra=sorted.filter(p=>p.categories[0]==="prompts");
      results.insertAdjacentHTML("beforeend",'<details class="more"><summary>More prompt tools</summary>'+list("software",extra)+'</details>');return;
    }
    const input=view.querySelector("input");
    if(id==="software"||id==="calgary") results.insertAdjacentHTML("beforebegin",'<nav class="study-tabs" aria-label="Software filter"><a href="#software" '+(id==="software"?'aria-current="page"':'')+'>All software</a><a href="#calgary" '+(id==="calgary"?'aria-current="page"':'')+'>Calgary Local</a></nav>');
    function update(){
      const terms=input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const found=sorted.filter(p=>(id==="projects"||(id==="plans"&&(p.sample||p.test))||(id==="calgary"&&p.local)||p.categories[0]===id)&&terms.every(t=>[p.title,p.summary,sections.get(p.categories[0]).title,p.local?"Calgary Local":""].join(" ").toLowerCase().includes(t)));
      if(!found.length){results.innerHTML='<p role="status" class="empty">No matching projects.</p>';return;}
      if(id==="projects"){
        results.innerHTML=categories.map(s=>{const items=found.filter(p=>p.categories[0]===s.id);if(!items.length)return "";
          if(s.id==="prompts"&&!terms.length)return '<section class="archive-section"><h2><a href="#prompts">Prompt Gallery ↗</a></h2><a class="collection-print" href="#prompts/comics"><img src="./assets/prompts/rain-gouache.webp" alt=""><img src="./assets/prompts/rain-screentone.webp" alt=""><img src="./assets/prompts/rain-webtoon.webp" alt=""><strong>Comic Styles ↗</strong></a></section>';
          const selected=terms.length?items:items.slice(0,s.id==="games"?4:3);
          return '<section class="archive-section"><h2><a href="#'+s.id+'">'+s.title+' <span aria-hidden="true">↗</span></a></h2>'+list(s.id,selected)+(selected.length<items.length?'<a class="sub-link" href="#'+s.id+'">View all '+items.length+' →</a>':'')+'</section>';
        }).join("");
      }else results.innerHTML=list(id,found);
    }
    input.value=queries.get(id)||"";input.oninput=()=>{queries.set(id,input.value);update();};update();
  }
  function projectUrl(value) {
    const url = new URL(value, location.href);
    if (["localhost", "127.0.0.1"].includes(location.hostname) && url.hostname === "henryshi11.github.io") {
      return new URL(url.pathname + url.search + url.hash, location.origin);
    }
    return url;
  }
  function workspaceUrl(p,mode){
    const url=projectUrl(p.link);
    if(p.bundle||p.id==="demo-recap"){url.searchParams.set(mode,"1");url.searchParams.set("v","alpine1");}
    return url.href;
  }
  function detail(p){
    const group=sections.get(p.categories[0]);
    const hdr='<nav class="crumb" aria-label="Breadcrumb"><a href="#projects">Work</a> / <a href="#'+group.id+'">'+group.title+'</a></nav>';
    const embed=p.link&&!p.link.startsWith("https://apps.apple.com/");
    const sample=p.sample?'<div class="sample"><pre>'+escape(p.sample)+'</pre><button class="action" id="copy-sample">'+escape(p.sampleTitle||"Copy prompt")+'</button> <span role="status"></span></div>':'';
    let live='';
    if(embed)live='<div class="live '+(p.bundle||p.id==="demo-recap"?'tool-live':'')+'"><iframe title="'+escape(p.title)+'" allow="autoplay; fullscreen" allowfullscreen></iframe></div>';
    else if(p.link)live='<div class="external"><p>'+escape(p.summary)+'</p><a class="action" href="'+escape(p.link)+'">'+escape(p.action)+' ↗</a></div>';
    else live=sample;
    view.innerHTML=hdr+'<article><header class="detail-head">'+heading(p.title)+(embed?'<a class="text-link" href="'+escape(workspaceUrl(p,"standalone"))+'" target="_blank" rel="noopener">Open separately ↗</a>':'')+'</header>'+live+
      '<details class="more"><summary>Project notes</summary><p>'+escape(p.deliverable)+'</p>'+(p.link?sample:'')+(p.video?'<video controls playsinline preload="none" poster="'+p.image+'" src="'+escape(projectUrl(p.video).href)+'"></video>':'')+(p.download?'<a class="sub-link" href="'+escape(projectUrl(p.download).href)+'">Download project ZIP ↓</a>':'')+'</details></article>';
    if(embed){
      const frame=view.querySelector("iframe");
      if(p.bundle||p.id==="demo-recap"||p.id==="photon-maze")frame.addEventListener("load",()=>{
        let el;try{el=frame.contentDocument?.querySelector(".bench-main, .recap-main, #board");}catch{return;}
        if(!el||!frame.isConnected||!window.ResizeObserver)return;
        const resize=()=>{const h=el.getBoundingClientRect().height;if(h>0&&frame.isConnected)frame.style.height=Math.ceil(h+18)+"px";};
        observer=new ResizeObserver(resize);observer.observe(el);resize();
      },{once:true});
      frame.src=workspaceUrl(p,"embed");
    }
    const copy=view.querySelector("#copy-sample");
    if(copy)copy.onclick=async()=>{const s=copy.nextElementSibling;try{await navigator.clipboard.writeText(p.sample);s.textContent="Copied.";}catch{const range=document.createRange();range.selectNodeContents(copy.previousElementSibling);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);s.textContent="Select Copy on your device.";}};  
    const video=view.querySelector("video");if(video)video.closest("details").ontoggle=e=>{if(!e.currentTarget.open)video.pause();};
  }
  function profile(id){
    view.innerHTML='<article class="profile">'+heading(id==="about"?"I’m Henry.":"Get in touch.")+'<p>'+(id==="about"?'I’m a software developer in Calgary. I build browser games, interactive worlds and tools for everyday work.':'I design, build and deploy custom websites and software. I’m also open to software development opportunities in Calgary.')+'</p><a class="action" href="'+(id==="about"?'#services':inquiry)+'">'+(id==="about"?'Contact me':'Contact form')+' ↗</a></article>';
  }
  function route(){
    observer?.disconnect();observer=null;
    document.querySelector("dialog[open]")?.close();
    window.projectCards.onRoute();
    const raw=location.hash.slice(1)||"home";
    const path=aliases[raw]||raw;
    const [id,part]=path.split("/");
    const isHome=id==="home",p=id==="project"?byId.get(part):null;
    home.hidden=!isHome;view.hidden=isHome;
    document.body.classList.toggle("at-home",isHome);
    let title="Henry Shi";
    if(isHome)view.replaceChildren();
    else if(p){detail(p);title=p.title;}
    else if(id==="about"||id==="services"){profile(id);title=id==="about"?"About":"Contact";}
    else{
      const s=sections.get(id)||({projects:{id,title:"All work"},plans:{id,title:"Project briefs"},calgary:{id,title:"Calgary Local"}})[id];
      if(s){directory(s,part);title=s.title;}
      else{view.innerHTML=heading("Page not found")+'<a class="sub-link" href="#projects">Browse work →</a>';title="Page not found";}
    }
    document.title=isHome?"Henry Shi · Developer portfolio":title+" · Henry Shi";
    document.querySelectorAll(".masthead nav a").forEach(a=>{const active=a.hash==="#"+id||a.hash==="#projects"&&!isHome&&id!=="about"&&id!=="services";if(active)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
    if(previous!==null&&previous!==path){
      const back=history.state?.cardReturn;
      const candidate=previous.startsWith("project/")&&back?.route===location.hash?[...(isHome?home:view).querySelectorAll("a[data-project]")].find(a=>a.dataset.project===back.project):null;
      if(candidate){candidate.focus({preventScroll:true});window.scrollTo(0,back.y);}
      else{(isHome?document.querySelector("#home-name"):view.querySelector("h1"))?.focus({preventScroll:true});window.scrollTo(0,0);}
    }previous=path;
  }
  document.querySelector("#display").innerHTML=["aurelride","livingpond"].map(id=>window.projectCards.card(byId.get(id),true)).join("");
  window.projectCards.bind(document.querySelector("main"),byId);
  document.querySelector(".skip").onclick=e=>{e.preventDefault();document.getElementById("main").focus();};
  window.addEventListener("hashchange",route);route();
})();
